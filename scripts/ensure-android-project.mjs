import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const androidDir = path.join(root, 'android');

if (!fs.existsSync(androidDir)) {
  console.log('[Al-Zahid Android] android/ folder not found — initializing with `npx cap add android`...');
  const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const res = spawnSync(npxBin, ['cap', 'add', 'android'], {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}
