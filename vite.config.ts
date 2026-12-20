import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(({command}) => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.ico',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'الزاهد — موسوعة المعرفة الإسلامية',
          short_name: 'الزاهد',
          description: 'القرآن الكريم والتفاسير والسنة النبوية والأذكار ومواقيت الصلاة أوفلاين.',
          theme_color: '#0d2331',
          background_color: '#102a3a',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          lang: 'ar',
          dir: 'rtl',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
          maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
          navigateFallback: command === 'build' ? '/index.html' : undefined,
          navigateFallbackDenylist: [/^\/api\//, /^\/__\//, /[?&]_ping=/],
          ignoreURLParametersMatching: [/^_refresh$/, /^_ping$/, /^utm_/, /^fbclid$/],
          globPatterns: [
            'index.html',
            'manifest.webmanifest',
            '*.{ico,png,svg}',
            'assets/*.{js,css}',
            'assets/brand/*.{webp,png,svg}',
            'fonts/*.{woff,woff2}',
          ],
          globIgnores: ['**/vendor-xlsx-*.js'],
          runtimeCaching: [
            ...(command !== 'build'
              ? [
                  {
                    urlPattern: ({request}: {request: Request}) => request.mode === 'navigate',
                    handler: 'NetworkFirst' as const,
                    options: {
                      cacheName: 'zahed-dev-pages-v1',
                      networkTimeoutSeconds: 3,
                      expiration: {
                        maxEntries: 30,
                        maxAgeSeconds: 60 * 60 * 24 * 7,
                      },
                      cacheableResponse: {
                        statuses: [0, 200],
                      },
                    },
                  },
                  {
                    urlPattern: /\/(?:src|node_modules\/\.vite|@id|@react-refresh)\/.*/i,
                    handler: 'NetworkFirst' as const,
                    options: {
                      cacheName: 'zahed-dev-modules-v1',
                      networkTimeoutSeconds: 3,
                      expiration: {
                        maxEntries: 400,
                        maxAgeSeconds: 60 * 60 * 24 * 7,
                      },
                      cacheableResponse: {
                        statuses: [0, 200],
                      },
                    },
                  },
                ]
              : []),
            {
              // Vite hashed JS & CSS chunks are immutable — CacheFirst ensures 0 bytes re-downloaded!
              urlPattern: /\/assets\/.*\.(?:js|css)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'zahed-route-chunks-v2',
                expiration: {
                  maxEntries: 250,
                  maxAgeSeconds: 60 * 60 * 24 * 90,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/(?:assets|src\/assets|og|fonts)\/.*\.(?:jpg|jpeg|png|webp|svg|woff2?|ttf)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'zahed-media-cache-v1',
                expiration: {
                  maxEntries: 500,
                  maxAgeSeconds: 60 * 60 * 24 * 90,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 24,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 120,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/(?:api\.alquran\.cloud|api\.quran\.com)\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'zahed-quran-api-v1',
                expiration: {
                  maxEntries: 300,
                  maxAgeSeconds: 60 * 60 * 24 * 180,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/(?:everyayah\.com|verses\.quran\.foundation|cdn\.islamic\.network)\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'zahed-quran-audio-v1',
                expiration: {
                  maxEntries: 400,
                  maxAgeSeconds: 60 * 60 * 24 * 180,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/cdn\.aladhan\.com\/audio\/adhans\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'zahed-adhan-audio-v1',
                expiration: {
                  maxEntries: 8,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
          navigateFallback: 'index.html',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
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
        '@': path.resolve(__dirname, '.'),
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
