const fs = require('fs');

async function testUploadAndFetch() {
  try {
    // 1. Create a dummy PDF file
    fs.writeFileSync('test_upload.pdf', 'Dummy PDF file content');
    
    // 2. Upload the file
    const formData = new FormData();
    const fileBlob = new Blob([fs.readFileSync('test_upload.pdf')], { type: 'application/pdf' });
    formData.append('file', fileBlob, 'test_upload.pdf');
    formData.append('subjectName', 'Test Automation Subject');
    formData.append('year', '2024');
    formData.append('course', 'B.Tech CSE');
    formData.append('description', 'This is a test upload from Antigravity');
    formData.append('uploaderName', 'Antigravity Agent');

    console.log('Uploading file...');
    const uploadRes = await fetch('http://localhost:3001/api/upload', {
      method: 'POST',
      body: formData,
    });
    
    const uploadData = await uploadRes.json();
    console.log('Upload Response:', uploadData);

    if (!uploadRes.ok) {
      console.error('Upload failed!');
      return;
    }

    // 3. Fetch resources
    console.log('\nFetching resources...');
    const fetchRes = await fetch('http://localhost:3001/api/resources');
    const fetchData = await fetchRes.json();
    
    console.log(`Fetched ${fetchData.resources?.length || 0} resources.`);
    
    if (fetchData.resources && fetchData.resources.length > 0) {
      console.log('Most recent resource:', fetchData.resources[0]);
    }

    // Cleanup
    fs.unlinkSync('test_upload.pdf');
    
  } catch (err) {
    console.error('Test script error:', err);
  }
}

testUploadAndFetch();
