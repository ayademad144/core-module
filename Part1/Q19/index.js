import path from 'path';
import { createReadStream, createWriteStream } from 'fs';
import { pipeline } from 'stream/promises';
async function copyFile() {
  await pipeline(createReadStream('./source.txt'),createWriteStream('./dest.txt'));
  console.log('File copied using streams');
  
}

copyFile().catch(console.error);
