import { mkdirSync } from 'fs';
function createFolder(folder) {
  mkdirSync(folder);
  console.log('Success');
}

createFolder('./practice');

