import path from 'path';

function extension(file) {
  return path.extname(file);
}

console.log(extension('/docs/readme.md'));

