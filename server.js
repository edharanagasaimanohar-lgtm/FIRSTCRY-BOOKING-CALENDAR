import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import admin from 'firebase-admin';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5177;
const JWT_SECRET = process.env.AUTH_JWT_SECRET || 'change_this_in_production';

app.use(helmet());
app.use(express.json());

// Configure CORS: allow configured origin in production, otherwise allow localhost for dev
const NODE_ENV = process.env.NODE_ENV || 'development';
const allowedOrigin = process.env.VITE_FRONTEND_URL || process.env.VITE_API_BASE_URL || 'http://localhost:5176';

if (NODE_ENV === 'development') {
  // Allow all origins in development
  app.use(cors());
} else {
  // Strict CORS in production
  app.use(cors({
    origin: (origin, callback) => {
      if (!origin || origin === allowedOrigin || origin?.includes('vercel.app')) {
        return callback(null, true);
      }
      return callback(new Error('CORS policy: This origin is not allowed'));
    }
  }));
}

// Initialize Firebase Admin SDK
let db;
try {
  if (process.env.FIREBASE_CONFIG) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_CONFIG);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: serviceAccount.project_id
    });
  } else {
    // For local development, use default credentials (requires gcloud auth)
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID || 'centre-tour-booking'
    });
  }
  db = admin.firestore();
  console.log('Firebase Firestore initialized');
} catch (err) {
  console.warn('Firebase initialization failed:', err.message);
  console.log('Running in offline mode - users will not persist');
  db = null;
}

// In-memory fallback for local development
let usersMemory = [];

// Helpers
const sanitizeUsername = (u) => (u || '').trim().toLowerCase();

app.post(
  '/auth/signup',
  body('username').isLength({ min: 3 }).trim().escape(),
  body('name').isLength({ min: 2 }).trim().escape(),
  body('phone').isMobilePhone('any'),
  body('email').isEmail().normalizeEmail(),
  body('address').isLength({ min: 3 }).trim().escape(),
  body('password').isLength({ min: 8 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
    }

    const { username, name, phone, email, address, password } = req.body;
    const normalizedUsername = sanitizeUsername(username);
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPhone = phone.trim();

    try {
      let existingUser = null;
      
      if (db) {
        // Check in Firestore
        const snapshot = await db.collection('users').where('username', '==', normalizedUsername).get();
        if (!snapshot.empty) {
          return res.status(409).json({ message: 'Username already taken.' });
        }
        const emailSnapshot = await db.collection('users').where('email', '==', normalizedEmail).get();
        if (!emailSnapshot.empty) {
          return res.status(409).json({ message: 'Email already registered.' });
        }
        const phoneSnapshot = await db.collection('users').where('phone', '==', normalizedPhone).get();
        if (!phoneSnapshot.empty) {
          return res.status(409).json({ message: 'Phone number already registered.' });
        }
      } else {
        // Fallback to memory
        existingUser = usersMemory.find(
          (u) => u.username === normalizedUsername || u.email === normalizedEmail || u.phone === normalizedPhone
        );
        if (existingUser) {
          return res.status(409).json({ message: 'An account with the same username, email, or phone already exists.' });
        }
      }

      const hashed = await bcrypt.hash(password, 10);
      const userId = db ? undefined : `u_${Date.now()}`;
      
      const newUser = {
        username: normalizedUsername,
        name: name.trim(),
        phone: normalizedPhone,
        email: normalizedEmail,
        address: address.trim(),
        password: hashed,
        createdAt: new Date().toISOString()
      };

      if (db) {
        const docRef = await db.collection('users').add(newUser);
        newUser.id = docRef.id;
      } else {
        newUser.id = userId;
        usersMemory.push(newUser);
      }

      const { password: _, ...userWithoutPassword } = newUser;
      const token = jwt.sign({ id: newUser.id, username: newUser.username, email: newUser.email }, JWT_SECRET, {
        expiresIn: '7d'
      });

      return res.status(201).json({ user: userWithoutPassword, token });
    } catch (err) {
      console.error('Signup error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
);

app.post(
  '/auth/login',
  body('username').isLength({ min: 1 }).trim(),
  body('password').isLength({ min: 1 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
    }

    const { username, password } = req.body;
    const normalizedUsername = sanitizeUsername(username);

    try {
      let user = null;

      if (db) {
        const snapshot = await db.collection('users').where('username', '==', normalizedUsername).get();
        if (!snapshot.empty) {
          const doc = snapshot.docs[0];
          user = { id: doc.id, ...doc.data() };
        }
      } else {
        user = usersMemory.find((item) => item.username === normalizedUsername);
      }

      if (!user) {
        return res.status(404).json({ message: 'Username not found. Please sign up first.' });
      }

      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return res.status(401).json({ message: 'Incorrect password. Please try again.' });
      }

      const { password: _, ...userWithoutPassword } = user;
      const token = jwt.sign({ id: user.id, username: user.username, email: user.email }, JWT_SECRET, {
        expiresIn: '7d'
      });

      return res.status(200).json({ user: userWithoutPassword, token });
    } catch (err) {
      console.error('Login error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Protected endpoint to get current user by token
app.get('/auth/me', async (req, res) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, JWT_SECRET);
    
    let user = null;
    
    if (db) {
      const doc = await db.collection('users').doc(payload.id).get();
      if (doc.exists) {
        user = { id: doc.id, ...doc.data() };
      }
    } else {
      user = usersMemory.find((u) => u.id === payload.id);
    }

    if (!user) return res.status(404).json({ message: 'User not found' });
    const { password: _, ...userWithoutPassword } = user;
    return res.status(200).json({ user: userWithoutPassword });
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
});

app.get('/', (req, res) => {
  res.send(`Authentication backend running. Use /auth/signup and /auth/login on http://localhost:${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Authentication backend running at http://localhost:${PORT}`);
});
