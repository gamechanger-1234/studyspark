fetch('https://res.cloudinary.com/dcwwvsemf/raw/upload/v1777571588/resources/4f166a48-e67c-42d0-85c7-49aa213d8343-dummy.pdf')
  .then(res => {
    if (res.ok) {
      res.arrayBuffer().then(buffer => console.log('Success! File size:', buffer.byteLength));
    } else {
      res.text().then(text => console.log('Failed! Status:', res.status, 'Body:', text));
    }
  });
