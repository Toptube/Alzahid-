import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(({command}) => {
  const rawBase = (process.env.VITE_BASE_PATH || '/').trim();
  const basePath = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const appBuildId = (process.env.VITE_APP_BUILD_ID || process.env.GITHUB_SHA || `local-${Date.now()}`).trim();
  const appBuiltAt = new Date().toISOString();

  return {
    base: basePath,
    define: {
      __APP_BUILD_ID__: JSON.stringify(appBuildId),
      __APP_BUILT_AT__: JSON.stringify(appBuiltAt),
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        registerType: 'autoUpdate',
        includeAssets: [
          'manifest.json',
          'favicon.ico',
          'favicon-32x32.png',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'icon-512-maskable.png',
          'og-image.jpg',
        ],
        // Use public/manifest.json linked in index.html as the single authoritative manifest
        manifest: false,
        injectManifest: {
          maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
          globPatterns: [
            'index.html',
            'manifest.json',
            '*.{ico,png,svg}',
            'assets/brand/*.{webp,png,svg}',
          ],
          globIgnores: ['**/vendor-xlsx-*.js'],
        },
        devOptions: {
          enabled: false,
        },
      }),
      // Syncs Firebase SW config from firebase-applet-config.json, generates dist/404.html SPA fallback, and stamps dist/version.json.
      {
        name: 'alzahid-build-artifacts',
        apply: 'build',
        async buildStart(): Promise<void> {
          try {
            const { syncFirebaseMessagingSwConfig } = await import('./scripts/sync-firebase-sw.mjs');
            syncFirebaseMessagingSwConfig();
          } catch {
            // Non-fatal if script is unavailable in isolated build environments
          }
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const distIndex = path.resolve(distDir, 'index.html');
          const dist404 = path.resolve(distDir, '404.html');
          if (fs.existsSync(distIndex)) {
            fs.copyFileSync(distIndex, dist404);
          }
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(
              path.resolve(distDir, 'version.json'),
              JSON.stringify({ buildId: appBuildId, builtAt: appBuiltAt }, null, 2),
              'utf8'
            );
          }
        },
      },
    ],
    build: {
      sourcemap: false,
      modulePreload: {
        resolveDependencies(_filename, deps) {
          return deps.filter((d) =>
            /vendor-react|vendor-icons|rolldown-runtime|preload-helper|index-.*\.css/.test(d)
          );
        },
      },
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('node_modules/xlsx') || id.includes('node_modules/codepage')) {
              return 'vendor-xlsx';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('node_modules/react')) {
              return 'vendor-react';
            }
            if (id.includes('/src/data/encyclopedias')) {
              return 'data-encyclopedias';
            }
            if (
              id.includes('scholarsSummary') ||
              id.includes('scholarsHelpers') ||
              id.includes('scholarsUiI18n')
            ) {
              return 'scholars-lite';
            }
            if (id.includes('/src/data/scholars') || id.includes('/src/data/scholar13_')) {
              return 'data-scholars';
            }
            if (id.includes('/src/data/yaqeen')) {
              return 'data-yaqeen';
            }
            if (id.includes('/src/yaqeen-atlas/data/visualDebates')) {
              return 'data-yaqeen-debates';
            }
            if (id.includes('/src/yaqeen-atlas/data/azharEncyclopedias')) {
              return 'data-yaqeen-library';
            }
            if (id.includes('/src/data/buds')) {
              return 'data-buds';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
        'firebase/app': '@firebase/app',
        'firebase/auth': '@firebase/auth',
        'firebase/firestore': '@firebase/firestore',
        'firebase/messaging': '@firebase/messaging',
        'firebase/storage': '@firebase/storage',
      },
    },
    server: {
      // Allow AI Studio preview and reverse-proxy Host headers (Vite 8 blocks non-localhost hosts by default)
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      fs: {
        deny: [
          '.env',
          '.env.*',
          '.zahed-*',
          'server',
          'server/**',
          'server*.ts',
          'firestore.rules',
          'firebase-blueprint.json',
          '*.pem',
          '*.key',
        ],
      },
    },
  };
});
