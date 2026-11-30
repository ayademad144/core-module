import os from 'os';
function systemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(systemInfo());

