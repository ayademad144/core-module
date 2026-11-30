import path from 'node:path';

function currentPath(file) {
  console.log({
    File: file,
    Dir: path.dirname(file)
  });
}

currentPath('E:/assignments/Part1/Q1/index.js');