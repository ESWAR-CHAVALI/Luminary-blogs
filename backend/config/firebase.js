import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

let db = null;
let isFirebaseConnected = false;

try {
  if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      }),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET
    });
    db = admin.firestore();
    isFirebaseConnected = true;
    console.log('🔥 Firebase Admin SDK initialized successfully.');
  } else {
    console.log('⚡ Firebase credentials missing. Operating in hybrid persistent Data Engine mode.');
  }
} catch (error) {
  console.warn('⚠️ Firebase Admin SDK initialization fallback:', error.message);
}

export { admin, db, isFirebaseConnected };
