import path from 'path';

function buildPath(parts) {
  return path.format(parts);
}

console.log(buildPath({ dir: '/folder', name: 'app', ext: '.js' }));

