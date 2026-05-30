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
const JWT_SECRET = process.env.AUTH_JWT_SECRET || 'change_this_in_production';

app.use(helmet());
app.use(express.json());

// Configure CORS
const allowedOrigin = process.env.VITE_FRONTEND_URL || process.env.VITE_API_BASE_URL || 'http://localhost:5176';
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin === allowedOrigin || origin?.startsWith('http://localhost') || origin?.includes('vercel.app')) {
      return callback(null, true);
    }
    return callback(new Error('CORS policy: This origin is not allowed'));
  }
}));

// Initialize Firebase
let db;
try {
  if (process.env.FIREBASE_CONFIG && !admin.apps.length) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_CONFIG);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: serviceAccount.project_id
    });
  }
  db = admin.firestore();
} catch (err) {
  console.warn('Firebase init warning:', err.message);
}

const sanitizeUsername = (u) => (u || '').trim().toLowerCase();

// Auth Routes
app.post(
  '/api/auth/signup',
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
      if (!db) {
        return res.status(500).json({ message: 'Database unavailable' });
      }

      const userSnapshot = await db.collection('users').where('username', '==', normalizedUsername).get();
      if (!userSnapshot.empty) {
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

      const hashed = await bcrypt.hash(password, 10);
      const docRef = await db.collection('users').add({
        username: normalizedUsername,
        name: name.trim(),
        phone: normalizedPhone,
        email: normalizedEmail,
        address: address.trim(),
        password: hashed,
        createdAt: new Date().toISOString()
      });

      const newUser = {
        id: docRef.id,
        username: normalizedUsername,
        name: name.trim(),
        phone: normalizedPhone,
        email: normalizedEmail,
        address: address.trim()
      };

      const token = jwt.sign({ id: docRef.id, username: normalizedUsername, email: normalizedEmail }, JWT_SECRET, {
        expiresIn: '7d'
      });

      return res.status(201).json({ user: newUser, token });
    } catch (err) {
      console.error('Signup error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
);

app.post(
  '/api/auth/login',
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
      if (!db) {
        return res.status(500).json({ message: 'Database unavailable' });
      }

      const snapshot = await db.collection('users').where('username', '==', normalizedUsername).get();
      if (snapshot.empty) {
        return res.status(404).json({ message: 'Username not found. Please sign up first.' });
      }

      const doc = snapshot.docs[0];
      const user = { id: doc.id, ...doc.data() };

      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return res.status(401).json({ message: 'Incorrect password. Please try again.' });
      }

      const userWithoutPassword = { id: user.id, username: user.username, name: user.name, phone: user.phone, email: user.email, address: user.address };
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

app.get('/api/auth/me', async (req, res) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Missing token' });
    }

    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, JWT_SECRET);

    if (!db) {
      return res.status(500).json({ message: 'Database unavailable' });
    }

    const doc = await db.collection('users').doc(payload.id).get();
    if (!doc.exists) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = { id: doc.id, ...doc.data() };
    const userWithoutPassword = { id: user.id, username: user.username, name: user.name, phone: user.phone, email: user.email, address: user.address };

    return res.status(200).json({ user: userWithoutPassword });
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'Authentication API running on Vercel' });
});

export default app;
