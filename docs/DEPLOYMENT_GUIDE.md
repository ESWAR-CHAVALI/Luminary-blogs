# Luminary Blogs — Deployment Guide

## 1. Frontend Deployment (Vercel / Netlify)

1. Connect your GitHub repository to **Vercel** (`https://vercel.com`).
2. Configure project directory:
   - Root Directory: `frontend`
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Set Environment Variables:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
4. Click **Deploy**.

---

## 2. Backend Deployment (Render / Railway)

1. Create a Web Service on **Render** (`https://render.com`).
2. Connect repository and configure:
   - Root Directory: `backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `node index.js`
3. Environment Variables:
   - `PORT=5000`
   - `JWT_SECRET=your_production_secret_key`
   - `JWT_EXPIRES_IN=7d`
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY`
4. Trigger manual deploy or auto-deploy on push.

---

## 3. Firebase Console Configuration

1. Go to [Firebase Console](https://console.firebase.google.com).
2. Create project `luminary-blogs-app`.
3. Enable **Authentication** -> Email/Password & Google Provider.
4. Enable **Firestore Database** -> Start in Production Mode.
5. Download Service Account JSON key from Project Settings -> Service accounts and paste key credentials into `backend/.env`.
