# Vercel Deployment Guide

This project can be deployed to Vercel with both frontend and backend on the same platform.

## Prerequisites

1. GitHub account (code must be on GitHub)
2. Vercel account (free at [vercel.com](https://vercel.com))
3. Firebase project configured (see FIREBASE_SETUP.md)

## Deployment Steps

### 1. Push Code to GitHub

```bash
git push origin master
```

### 2. Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Select your GitHub repository
4. Click "Import"

### 3. Configure Environment Variables

In Vercel Project Settings → Environment Variables, add:

| Variable | Value |
|----------|-------|
| `VITE_API_BASE_URL` | `https://your-project.vercel.app/api` |
| `VITE_FRONTEND_URL` | `https://your-project.vercel.app` |
| `AUTH_JWT_SECRET` | A strong random string (use `openssl rand -base64 32`) |
| `FIREBASE_PROJECT_ID` | Your Firebase project ID |
| `FIREBASE_CONFIG` | Service account JSON (minified) |

### 4. Update API Endpoints

The application will automatically use Vercel's serverless functions. API calls will go to `/api/auth/` routes.

**For local development**, update `.env`:
```
VITE_API_BASE_URL=http://localhost:5177
```

**For production**, Vercel automatically sets:
```
VITE_API_BASE_URL=https://your-project.vercel.app/api
```

### 5. Deploy

1. Click "Deploy" in Vercel
2. Wait for build to complete
3. Your app will be live at `https://your-project.vercel.app`

## Troubleshooting

### API calls returning 404

Make sure `VITE_API_BASE_URL` is set correctly in environment variables.

### Firebase authentication failing

1. Check that `FIREBASE_CONFIG` is valid JSON
2. Verify Firestore database exists in Firebase Console
3. Check Firestore rules allow the operation

### Build failing

```bash
# Test locally first
npm run build
npm run backend  # in another terminal
npm run dev      # in another terminal
```

## Architecture

- **Frontend**: Deployed as static site at `/`
- **Backend**: Serverless functions at `/api/*`
- **Database**: Firebase Firestore (external)

## Custom Domain

1. In Vercel Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed by Vercel
4. Update `VITE_FRONTEND_URL` and `VITE_API_BASE_URL` accordingly

## Environment-Specific Configuration

The application supports different configurations for dev/staging/production:

```javascript
// Frontend automatically detects environment
const apiUrl = import.meta.env.VITE_API_BASE_URL
```

For preview deployments, use preview environment variables in Vercel.
