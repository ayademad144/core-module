import path from 'path';

function joinSegments(folder, subfolder, file) {
  return path.join(folder, subfolder, file);
}

console.log(joinSegments('src', 'components', 'App.js'));
