import fs from 'fs';
import path from 'path';

const root = process.cwd();
const targets = ['dist', 'dev-dist'];

for (const rel of targets) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    fs.rmSync(full, { recursive: true, force: true });
    console.log(`[clean] Removed ${rel}/`);
  }
}
