const admin = require('firebase-admin');
const serviceAccount = require('./src/lib/serviceAccountKey.json'); // assuming this exists, or use default

async function getLatest() {
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  }
  const db = admin.firestore();
  const snapshot = await db.collection('resources').orderBy('createdAt', 'desc').limit(1).get();
  snapshot.forEach(doc => {
    console.log(doc.data().pdfUrl);
  });
}
getLatest();
