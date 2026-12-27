import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const mode = (process.argv[2] || 'web').trim().toLowerCase();
const baseMap = {
  web: '/',
  pages: '/Alzahid-/',
  relative: './',
};

const basePath = process.env.VITE_BASE_PATH || baseMap[mode] || '/';
const root = process.cwd();

for (const rel of ['dist', 'dev-dist']) {
  const target = path.join(root, rel);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

const viteBin = path.join(
  root,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'vite.cmd' : 'vite'
);

const env = {
  ...process.env,
  VITE_BASE_PATH: basePath,
  NODE_OPTIONS: process.env.NODE_OPTIONS || '--max-old-space-size=4096',
};

console.log(`[Al-Zahid build] mode=${mode} VITE_BASE_PATH=${basePath}`);

const res = spawnSync(viteBin, ['build'], {
  cwd: root,
  env,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

process.exit(res.status ?? 1);
