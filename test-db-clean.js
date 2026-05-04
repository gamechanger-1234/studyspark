const admin = require('firebase-admin');

// Load environment variables manually and strictly strip \r
const fs = require('fs');
const path = require('path');
const envStr = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf-8');
const env = {};
envStr.split(/\r?\n/).forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    let val = match[2];
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    env[match[1]] = val;
  }
});

console.log("Project ID:", `"${env.FIREBASE_PROJECT_ID}"`, "Length:", env.FIREBASE_PROJECT_ID.length);

const cert = {
  projectId: env.FIREBASE_PROJECT_ID,
  clientEmail: env.FIREBASE_CLIENT_EMAIL,
  privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
};

admin.initializeApp({
  credential: admin.credential.cert(cert)
});

async function run() {
  try {
    const { Firestore } = require('@google-cloud/firestore');
    const db = new Firestore({
      projectId: env.FIREBASE_PROJECT_ID,
      credentials: {
        client_email: env.FIREBASE_CLIENT_EMAIL,
        private_key: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      databaseId: 'default'
    });
    
    console.log("Got explicit db. Fetching collections...");
    const collections = await db.listCollections();
    console.log("Collections:", collections.map(c => c.id));
    console.log("✅ SUCCESS!");
    
  } catch (e) {
    console.error("❌ ERROR:", e.message);
  }
  process.exit(0);
}

run();
