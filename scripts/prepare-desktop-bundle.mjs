import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const DESKTOP_DIR = path.join(ROOT, 'desktop');
const DESKTOP_WWW = path.join(DESKTOP_DIR, 'www');
const DESKTOP_BUILD = path.join(DESKTOP_DIR, 'build');
const DESKTOP_CONFIG = path.join(DESKTOP_DIR, 'config.json');
const ICON_SRC = path.join(ROOT, 'public', 'pwa-512x512.png');

function sanitizeHttpsUrl(raw) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    if (u.protocol !== 'https:') return '';
    return `${u.origin}${u.pathname.replace(/\/+$/, '')}`;
  } catch {
    return '';
  }
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('[Al-Zahid Desktop] dist/ directory not found. Run "npm run build:relative" first.');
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

const liveAppUrl = sanitizeHttpsUrl(process.env.LIVE_APP_URL || '');
const apiBaseUrl = sanitizeHttpsUrl(process.env.ALZAHID_API_BASE_URL || '') || liveAppUrl;

fs.writeFileSync(
  DESKTOP_CONFIG,
  `${JSON.stringify({ liveAppUrl, apiBaseUrl }, null, 2)}\n`,
  'utf8'
);

if (!apiBaseUrl) {
  console.warn(
    '::warning::[Al-Zahid Desktop] Neither ALZAHID_API_BASE_URL nor LIVE_APP_URL is configured. This desktop build will run in OFFLINE-ONLY mode (Rafiqi AI, TTS, and transcription will fall back to the local library).'
  );
}

console.log(
  `[Al-Zahid Desktop] Prepared desktop/www, desktop/build/icon.png, and desktop/config.json (liveAppUrl=${liveAppUrl || 'offline-www'}, apiBaseUrl=${apiBaseUrl || 'offline-local'}).`
);
