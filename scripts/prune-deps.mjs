import fs from 'fs';
import path from 'path';

const nm = path.resolve(process.cwd(), 'node_modules');
if (!fs.existsSync(nm)) process.exit(0);

function rmSafe(relPath) {
  const target = path.join(nm, relPath);
  try {
    if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
    }
  } catch {
    // Ignore permission or busy errors
  }
}

function stripMapsAndPatterns(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      stripMapsAndPatterns(full);
    } else if (entry.isFile() && entry.name.endsWith('.map')) {
      try {
        fs.unlinkSync(full);
      } catch {
        // Ignore
      }
    }
  }
}

// 1. Remove all source map files in node_modules (not needed for build or runtime)
stripMapsAndPatterns(nm);

// 2. Remove unused UMD/CJS bundles from lucide-react (Vite uses dist/esm, TS uses dist/*.d.ts)
rmSafe('lucide-react/dist/umd');
rmSafe('lucide-react/dist/cjs');

// 3. Remove unused non-browser target bundles from @firebase/firestore, @firebase/auth, @firebase/storage
rmSafe('@firebase/firestore/dist/intermediate');
rmSafe('@firebase/firestore/dist/lite');
const firestoreDist = path.join(nm, '@firebase/firestore/dist');
if (fs.existsSync(firestoreDist)) {
  for (const name of fs.readdirSync(firestoreDist)) {
    if (
      /\.node\.(?:cjs\.js|mjs)$/.test(name) ||
      /\.rn\.js$/.test(name) ||
      /^common-.*\.cjs\.js$/.test(name)
    ) {
      rmSafe(`@firebase/firestore/dist/${name}`);
    }
  }
}

for (const sub of [
  'web-extension-cjs',
  'web-extension-esm',
  'cordova',
  'rn',
  'browser-cjs',
  'node',
  'node-esm',
  'src',
  'test',
  'index.webworker.js',
]) {
  rmSafe(`@firebase/auth/dist/${sub}`);
}

for (const sub of ['node', 'node-esm', 'rn', 'browser-cjs', 'index.node.cjs.js', 'index.node.mjs']) {
  rmSafe(`@firebase/storage/dist/${sub}`);
}

// 4. Remove WASM fallback when native Linux x64 Tailwind oxide binary is installed
if (fs.existsSync(path.join(nm, '@tailwindcss/oxide-linux-x64-gnu'))) {
  rmSafe('@tailwindcss/oxide-wasm32-wasi');
}

// 5. Remove duplicate prebuilt browser/extendscript bundles from xlsx (Vite bundles xlsx.mjs)
for (const file of [
  'xlsx.extendscript.js',
  'xlsx.full.min.js',
  'xlsx.core.min.js',
  'xlsx.mini.min.js',
]) {
  rmSafe(`xlsx/dist/${file}`);
}

// 6. Remove unused non-English TypeScript compiler localization folders & unused duplicate icon d.ts files
for (const loc of ['cs', 'de', 'es', 'fr', 'it', 'ja', 'ko', 'pl', 'pt-br', 'ru', 'tr', 'zh-cn', 'zh-tw']) {
  rmSafe(`typescript/lib/${loc}`);
}
rmSafe('lucide-react/dist/lucide-react.prefixed.d.ts');
rmSafe('lucide-react/dist/lucide-react.suffixed.d.ts');
rmSafe('lucide-react/dynamic.d.ts');
rmSafe('lucide-react/dynamicIconImports.d.ts');

