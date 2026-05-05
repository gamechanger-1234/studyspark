import * as admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';

// Handle both escaped \n (from .env.local) and real newlines (from Vercel dashboard)
const rawKey = process.env.FIREBASE_PRIVATE_KEY ?? '';
const privateKey = rawKey.includes('\\n')
  ? rawKey.replace(/\\n/g, '\n')
  : rawKey;

if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !privateKey) {
  console.error('Missing Firebase environment variables!', {
    projectId: !!process.env.FIREBASE_PROJECT_ID,
    clientEmail: !!process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: !!privateKey,
  });
}

// Initialize Firebase Admin App if it hasn't been initialized yet
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey,
    }),
  });
}

// Use getFirestore with the initialized app and custom database ID "default"
export const db = getFirestore(admin.app(), 'default');

export { admin };
