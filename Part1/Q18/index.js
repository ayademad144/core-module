import fs from 'fs';

const stream = fs.createReadStream('./big.txt', {
  encoding: 'utf8',
  highWaterMark: 16
});

stream.on('data', chunk => console.log(chunk));
stream.on('error', err => console.error(err.message));
