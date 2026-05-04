const ab = new ArrayBuffer(10);
const buf1 = Buffer.from(ab);
const buf2 = Buffer.from(new Uint8Array(ab));
console.log('buf1 length:', buf1.length, 'buf2 length:', buf2.length);
