import fs from 'fs';

fs.writeFile('./async.txt', 'Async save', 'utf8', (err) => {
  if (err) return console.log(err);
  console.log('File saved');
});
