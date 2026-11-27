import { spawn } from 'node:child_process';

const isWin = process.platform === 'win32';
const viteBin = isWin ? 'npx.cmd' : 'npx';

const api = spawn(process.execPath, ['server/index.mjs'], {
  stdio: 'inherit',
  env: { ...process.env, PORT: '3001' },
});

const vite = spawn(viteBin, ['vite', '--port', '5173'], {
  stdio: 'inherit',
  shell: isWin,
});

function shutdown() {
  api.kill();
  vite.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
api.on('exit', (code) => {
  if (code && code !== 0) process.exit(code);
});
