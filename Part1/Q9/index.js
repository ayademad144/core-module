import path from 'path';

function joinPaths(first, second) {
  return path.join(first, second);
}

console.log(joinPaths('/folder1', 'folder2/file.txt'));

