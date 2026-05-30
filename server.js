import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5177;
const JWT_SECRET = process.env.AUTH_JWT_SECRET || 'change_this_in_production';
const DATA_FILE = path.resolve('./data.users.json');

app.use(helmet());
app.use(express.json());

// Configure CORS: allow configured origin in production, otherwise allow localhost for dev
const allowedOrigin = process.env.VITE_FRONTEND_URL || process.env.VITE_API_BASE_URL || 'http://localhost:5176';
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin === allowedOrigin || origin?.startsWith('http://localhost')) {
      return callback(null, true);
    }
    return callback(new Error('CORS policy: This origin is not allowed'));
  }
}));

// Simple file-backed users store so data persists across restarts (not a replacement for a DB)
let users = [];
try {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    users = JSON.parse(raw || '[]');
  }
} catch (err) {
  console.error('Failed to read users data file:', err.message);
  users = [];
}

const persistUsers = () => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist users file:', err.message);
  }
};

// Helpers
const sanitizeUsername = (u) => (u || '').trim().toLowerCase();

app.post(
  '/auth/signup',
  // Validation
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

    const existingUser = users.find(
      (u) => u.username === normalizedUsername || u.email === normalizedEmail || u.phone === normalizedPhone
    );
    if (existingUser) {
      return res.status(409).json({ message: 'An account with the same username, email, or phone already exists.' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const newUser = {
      id: `u_${Date.now()}`,
      username: normalizedUsername,
      name: name.trim(),
      phone: normalizedPhone,
      email: normalizedEmail,
      address: address.trim(),
      password: hashed,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    persistUsers();

    const { password: _, ...userWithoutPassword } = newUser;
    const token = jwt.sign({ id: newUser.id, username: newUser.username, email: newUser.email }, JWT_SECRET, {
      expiresIn: '7d'
    });

    return res.status(201).json({ user: userWithoutPassword, token });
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

    const user = users.find((item) => item.username === normalizedUsername);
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
  }
);

// Protected endpoint to get current user by token
app.get('/auth/me', (req, res) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, JWT_SECRET);
    const user = users.find((u) => u.id === payload.id);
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
