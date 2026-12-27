'use strict';

const fs = require('fs');
const path = require('path');

const requiredFiles = [
  { rel: 'www/index.html', desc: 'built web application bundle' },
  { rel: 'build/icon.png', desc: 'desktop application icon' },
  { rel: 'config.json', desc: 'desktop runtime config' },
];

const missing = requiredFiles.filter((f) => !fs.existsSync(path.resolve(__dirname, f.rel)));

if (missing.length > 0) {
  console.error('\n[Al-Zahid Desktop] Cannot package desktop app — missing prepared assets:');
  for (const item of missing) {
    console.error(`  - desktop/${item.rel} (${item.desc})`);
  }
  console.error('\nRun "npm run desktop:prepare" from the repository root first, then retry.\n');
  process.exit(1);
}

console.log('[Al-Zahid Desktop] Pre-package bundle check passed (www/, build/icon.png, config.json).');
