import path from 'path';

function absolutePath(file) {
  return path.resolve(file);
}

console.log(absolutePath('./index.js'));

