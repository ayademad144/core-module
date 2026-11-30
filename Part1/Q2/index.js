import path from 'path';

function fileName(file) {
  return path.basename(file);
}

console.log(fileName('/user/files/report.pdf'));

