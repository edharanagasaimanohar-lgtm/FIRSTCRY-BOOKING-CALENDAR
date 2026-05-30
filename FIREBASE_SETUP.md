# Firebase Setup Guide

This project uses Firebase Firestore for user authentication data storage. Follow these steps to configure it:

## 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "centre-tour-booking")
4. Click "Create project"
5. Wait for project creation to complete

## 2. Create a Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose location and security rules (Start in test mode for development)
4. Click "Enable"

## 3. Create a Service Account

1. Go to Project Settings (gear icon) → Service Accounts
2. Click "Generate New Private Key"
3. A JSON file will download
4. Keep this file secure - it contains your credentials

## 4. Set Environment Variables

### For Local Development

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and fill in:
- `FIREBASE_PROJECT_ID`: Your Firebase project ID
- `FIREBASE_CONFIG`: The entire service account JSON (minified to one line)

Or use gcloud:
```bash
gcloud auth application-default login
```

### For Vercel Deployment

1. Go to Vercel Project Settings → Environment Variables
2. Add each Firebase variable:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CONFIG` (paste the service account JSON)

## 5. Create Firestore Collections

The application will auto-create the `users` collection on first signup. Each user document will have:
- `username` (string)
- `email` (string)
- `phone` (string)
- `name` (string)
- `address` (string)
- `password` (hashed bcrypt)
- `createdAt` (timestamp)

## 6. Security Rules (Optional)

For production, update Firestore security rules in Firebase Console:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Testing

Start the backend:
```bash
npm run backend
```

You should see:
```
Authentication backend running at http://localhost:5177
Firebase Firestore initialized
```

If Firebase is not configured, it will run in offline mode using in-memory storage.
