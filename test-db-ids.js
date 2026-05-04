const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

const envFile = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf-8');
const env = {};
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    let val = match[2];
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    env[match[1]] = val;
  }
});

const cert = {
  projectId: env.FIREBASE_PROJECT_ID,
  clientEmail: env.FIREBASE_CLIENT_EMAIL,
  privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
};

async function testDatabaseId(dbId) {
  console.log(`\nTesting Database ID: "${dbId}"...`);
  
  try {
    const app = admin.initializeApp({ credential: admin.credential.cert(cert) }, dbId || 'default_app');
    const db = app.firestore();
    
    await db.collection('test').limit(1).get();
    console.log(`✅ SUCCESS: Database ID "${dbId}" exists and is accessible!`);
    return true;
  } catch (error) {
    console.error(`❌ FAILED for "${dbId}":`, error.message);
    return false;
  }
}

async function runAll() {
  const idsToTest = ['(default)', 'websick-2ecfe', 'websick', 'test'];
  
  for (const id of idsToTest) {
    await testDatabaseId(id);
  }
  process.exit(0);
}

runAll();
