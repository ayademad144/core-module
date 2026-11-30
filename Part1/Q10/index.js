import { rm } from 'fs/promises';
import path from 'path';

async function deleteFile(file) {
  await rm(file);
  console.log(`The ${path.basename(file)} is deleted.`);
}

deleteFile('./file.txt').catch(err => console.log(err.message));