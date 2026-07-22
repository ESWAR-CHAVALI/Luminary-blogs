# Luminary Blogs — Environment Variables Guide

## Backend (`backend/.env`)

| Variable Name | Description | Default / Example Value |
| :--- | :--- | :--- |
| `PORT` | Server listening port | `5000` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `luminary_super_secret_jwt_key_2026` |
| `JWT_EXPIRES_IN` | JWT token validity timeframe | `7d` |
| `FIREBASE_PROJECT_ID` | Firebase Project ID | `luminary-blogs-app` |
| `FIREBASE_CLIENT_EMAIL` | Firebase Admin Service Account Email | `firebase-adminsdk@...iam.gserviceaccount.com` |
| `FIREBASE_PRIVATE_KEY` | Firebase Admin Service Account Private Key | `"-----BEGIN PRIVATE KEY-----\n..."` |
| `FIREBASE_STORAGE_BUCKET` | Firebase Cloud Storage Bucket URL | `luminary-blogs-app.appspot.com` |

---

## Frontend (`frontend/.env`)

| Variable Name | Description | Example Value |
| :--- | :--- | :--- |
| `VITE_FIREBASE_API_KEY` | Firebase Web Client API Key | `AIzaSyDummyApiKeyForLocalDevelopment2026` |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Web Auth Domain | `luminary-blogs.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID | `luminary-blogs` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Storage Bucket URL | `luminary-blogs.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID | `123456789012` |
| `VITE_FIREBASE_APP_ID` | Firebase Web App ID | `1:123456789012:web:abc123def456` |
