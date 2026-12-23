import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(({command}) => {
  const rawBase = (process.env.VITE_BASE_PATH || '/').trim();
  const basePath = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const pwaIconPrefix = basePath === './' ? '' : basePath;

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.ico',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: basePath,
          name: 'الزاهد — موسوعة المعرفة الإسلامية',
          short_name: 'الزاهد',
          description: 'القرآن الكريم والتفاسير والسنة النبوية والأذكار ومواقيت الصلاة أوفلاين.',
          theme_color: '#0d2331',
          background_color: '#102a3a',
          display: 'standalone',
          start_url: basePath,
          scope: basePath,
          lang: 'ar',
          dir: 'rtl',
          icons: [
            {
              src: `${pwaIconPrefix}pwa-192x192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${pwaIconPrefix}pwa-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${pwaIconPrefix}pwa-maskable-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        injectManifest: {
          maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
          globPatterns: [
            'index.html',
            'manifest.webmanifest',
            '*.{ico,png,svg}',
            'assets/*.{js,css}',
            'assets/brand/*.{webp,png,svg}',
            'fonts/*.{woff,woff2}',
          ],
          globIgnores: ['**/vendor-xlsx-*.js'],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ and generates dist/404.html SPA fallback for GitHub Pages.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const distIndex = path.resolve(distDir, 'index.html');
          const dist404 = path.resolve(distDir, '404.html');
          if (fs.existsSync(distIndex)) {
            fs.copyFileSync(distIndex, dist404);
          }
        },
      },
    ],
    build: {
      sourcemap: false,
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
            if (
              (id.includes('/src/data/scholars') || id.includes('/src/data/scholar13_')) &&
              !id.includes('scholarsSummary') &&
              !id.includes('scholarsHelpers') &&
              !id.includes('scholarsUiI18n')
            ) {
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
        'firebase/storage': '@firebase/storage',
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
