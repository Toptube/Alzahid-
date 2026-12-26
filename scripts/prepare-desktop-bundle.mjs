import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const DESKTOP_DIR = path.join(ROOT, 'desktop');
const DESKTOP_WWW = path.join(DESKTOP_DIR, 'www');
const DESKTOP_BUILD = path.join(DESKTOP_DIR, 'build');
const ICON_SRC = path.join(ROOT, 'public', 'pwa-512x512.png');

if (!fs.existsSync(DIST_DIR)) {
  console.error('[Al-Zahid Desktop] dist/ directory not found. Run "VITE_BASE_PATH=./ npx vite build" first.');
  process.exit(1);
}

if (fs.existsSync(DESKTOP_WWW)) {
  fs.rmSync(DESKTOP_WWW, { recursive: true, force: true });
}
fs.mkdirSync(DESKTOP_WWW, { recursive: true });
fs.cpSync(DIST_DIR, DESKTOP_WWW, { recursive: true });

fs.mkdirSync(DESKTOP_BUILD, { recursive: true });
if (fs.existsSync(ICON_SRC)) {
  fs.copyFileSync(ICON_SRC, path.join(DESKTOP_BUILD, 'icon.png'));
} else {
  console.error('[Al-Zahid Desktop] public/pwa-512x512.png not found!');
  process.exit(1);
}

console.log('[Al-Zahid Desktop] Prepared desktop/www and desktop/build/icon.png successfully.');
