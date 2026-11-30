import path from 'path';

function isAbsolute(file) {
  return path.isAbsolute(file);
}

console.log(isAbsolute('/home/user/file.txt'));

