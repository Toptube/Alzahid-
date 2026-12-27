import fs from 'fs';
import path from 'path';

const root = process.cwd();
const configPath = path.join(root, 'firebase-applet-config.json');
const swPath = path.join(root, 'public', 'firebase-messaging-sw.js');

export function syncFirebaseMessagingSwConfig() {
  if (!fs.existsSync(configPath) || !fs.existsSync(swPath)) {
    return false;
  }

  const rawConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const clientConfig = {
    apiKey: rawConfig.apiKey || '',
    authDomain: rawConfig.authDomain || '',
    projectId: rawConfig.projectId || '',
    storageBucket: rawConfig.storageBucket || '',
    messagingSenderId: rawConfig.messagingSenderId || '',
    appId: rawConfig.appId || '',
  };

  const swContent = fs.readFileSync(swPath, 'utf8');
  const startMarker = '// @firebase-config-start';
  const endMarker = '// @firebase-config-end';
  const startIdx = swContent.indexOf(startMarker);
  const endIdx = swContent.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    console.warn('[sync-firebase-sw] Markers not found in public/firebase-messaging-sw.js');
    return false;
  }

  const replacement = `${startMarker}\nconst FIREBASE_CONFIG = ${JSON.stringify(clientConfig, null, 2)};\n${endMarker}`;
  const updated =
    swContent.slice(0, startIdx) + replacement + swContent.slice(endIdx + endMarker.length);

  if (updated !== swContent) {
    fs.writeFileSync(swPath, updated, 'utf8');
    console.log('[sync-firebase-sw] Synced public/firebase-messaging-sw.js from firebase-applet-config.json');
  }
  return true;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  syncFirebaseMessagingSwConfig();
}
