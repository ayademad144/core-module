import path from 'node:path';
import { readFileSync } from 'fs';
const file = './notes.txt';
console.log(readFileSync(file, 'utf8'));

