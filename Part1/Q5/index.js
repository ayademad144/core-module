import path from 'path';

function nameAndExtension(file) {
  const { name, ext } = path.parse(file);
  return { Name: name, Ext: ext };
}

console.log(nameAndExtension('/home/app/main.js'));

