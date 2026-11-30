import path from 'path';
import { createReadStream, createWriteStream } from 'fs';
import { createGzip } from 'zlib';
import { pipeline } from 'stream/promises';
async function compressFile() {
  await pipeline(createReadStream('./data.txt'), createGzip(),createWriteStream('./data.txt.gz'));
  
}

compressFile().catch(console.error);
