const fs = require('fs');
const FormData = require('form-data');

async function testUpload() {
  try {
    const form = new FormData();
    form.append('file', fs.createReadStream('../imp/dummy.pdf'));
    form.append('subjectName', 'Test Upload');
    form.append('year', '2023');
    form.append('course', 'BTech');
    form.append('uploaderName', 'Test Agent');

    const fetch = (await import('node-fetch')).default;
    const response = await fetch('http://localhost:3000/api/upload', {
      method: 'POST',
      body: form
    });
    
    const data = await response.json();
    console.log('Upload result:', data);
  } catch (error) {
    console.error('Test failed:', error);
  }
}
testUpload();
