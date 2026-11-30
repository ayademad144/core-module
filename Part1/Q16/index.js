import fs from 'fs';

function directoryExists(location) {
  if (!fs.existsSync(location)) {
    return false;
  }
  return fs.statSync(location).isDirectory();
}

console.log(directoryExists(''));  
console.log(directoryExists('.')); 
console.log(directoryExists("./test.txt"))