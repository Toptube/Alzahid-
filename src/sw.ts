/// <reference lib="webworker" />

interface PrecacheManifestItem {
  url: string;
  revision?: string | null;
}

type SwGlobal = ServiceWorkerGlobalScope & {
  __WB_MANIFEST?: Array<string | PrecacheManifestItem>;
};

declare const self: SwGlobal;

const sw = self;

const CACHE_VERSION = 11;
const SHELL_CACHE = `zahed-app-shell-v${CACHE_VERSION}`;
const CHUNKS_CACHE = `zahed-route-chunks-v${CACHE_VERSION}`;
const DEV_MODULES_CACHE = `zahed-dev-modules-v${CACHE_VERSION}`;
const MEDIA_CACHE = `zahed-media-cache-v${CACHE_VERSION}`;
const GOOGLE_FONTS_CACHE = 'google-fonts-cache';
const GSTATIC_FONTS_CACHE = 'gstatic-fonts-cache';
const QURAN_API_CACHE = 'zahed-quran-api-v1';
const QURAN_AUDIO_CACHE = 'zahed-quran-audio-v1';
const ADHAN_AUDIO_CACHE = 'zahed-adhan-audio-v1';
const PRAYER_SCHEDULE_CACHE = 'zahed-prayer-schedule-v1';
const PRAYER_SCHEDULE_KEY = '/__zahed_prayer_schedule_v1.json';
const PRAYER_FIRED_KEY = '/__zahed_prayer_fired_v1.json';

interface SwPrayerEvent {
  id: string;
  fireAtMs: number;
  prayerKey: string;
  title: string;
  body: string;
}

interface SwPrayerSchedulePayload {
  updatedAt: number;
  adhanEnabled: boolean;
  events: SwPrayerEvent[];
}

async function checkCachedPrayerScheduleAndNotify(): Promise<void> {
  try {
    const cache = await caches.open(PRAYER_SCHEDULE_CACHE);
    const schedRes = await cache.match(PRAYER_SCHEDULE_KEY);
    if (!schedRes) return;
    const payload = (await schedRes.json()) as SwPrayerSchedulePayload;
    if (!payload?.adhanEnabled || !Array.isArray(payload.events)) return;

    const firedRes = await cache.match(PRAYER_FIRED_KEY);
    const firedIds = new Set<string>(
      firedRes ? (((await firedRes.json()) as string[]) || []) : []
    );

    const now = Date.now();
    // Notify for any prayer that entered within the last 12 minutes (handles OS periodicSync drift cleanly)
    const CATCHUP_WINDOW_MS = 12 * 60 * 1000;
    let changed = false;

    for (const ev of payload.events) {
      if (!ev?.id || firedIds.has(ev.id)) continue;
      const elapsed = now - ev.fireAtMs;
      if (elapsed >= -30_000 && elapsed <= CATCHUP_WINDOW_MS) {
        firedIds.add(ev.id);
        changed = true;
        await sw.registration.showNotification(ev.title, {
          body: ev.body,
          icon: toScopeUrl('pwa-192x192.png'),
          badge: toScopeUrl('pwa-192x192.png'),
          tag: `zahed-prayer-${ev.id}`,
          dir: 'rtl',
          lang: 'ar',
          requireInteraction: true,
          vibrate: [220, 100, 220, 100, 320],
          data: {
            url: `/adhkar/prayer?triggerAdhan=${encodeURIComponent(ev.prayerKey || 'fajr')}`,
            prayerKey: ev.prayerKey || 'fajr',
          },
          actions: [
            { action: 'play-adhan', title: 'تشغيل الأذان الآن' },
            { action: 'open-prayers', title: 'مواقيت الصلاة' },
          ],
        } as NotificationOptions);
      }
    }

    if (changed) {
      const trimmed = Array.from(firedIds).slice(-250);
      await cache.put(
        PRAYER_FIRED_KEY,
        new Response(JSON.stringify(trimmed), {
          headers: { 'content-type': 'application/json; charset=utf-8' },
        })
      );
    }
  } catch {
    // ignore storage/notification errors
  }
}

const OBSOLETE_SHELL_PREFIXES = [
  'zahed-app-shell-',
  'zahed-route-chunks-',
  'zahed-dev-modules-',
  'zahed-media-cache-',
];
const CURRENT_SHELL_CACHES = new Set([SHELL_CACHE, CHUNKS_CACHE, DEV_MODULES_CACHE, MEDIA_CACHE]);

function getScopeBasePath(): string {
  try {
    const scopeUrl = new URL(sw.registration?.scope || '/', sw.location.origin);
    return scopeUrl.pathname.endsWith('/') ? scopeUrl.pathname : `${scopeUrl.pathname}/`;
  } catch {
    return '/';
  }
}

function toScopeUrl(relativePath: string): string {
  const base = getScopeBasePath();
  const clean = relativePath.replace(/^\/+/, '');
  return `${sw.location.origin}${base}${clean}`;
}

// Referenced so vite-plugin-pwa injectManifest cleanly injects the lightweight shell manifest.
const _SW_SHELL_MANIFEST: Array<string | PrecacheManifestItem> = self.__WB_MANIFEST || [];
void _SW_SHELL_MANIFEST;

const CORE_STATIC_RELATIVE = [
  'manifest.json',
  'favicon.ico',
  'favicon-32x32.png',
  'apple-touch-icon.png',
  'pwa-192x192.png',
  'pwa-512x512.png',
  'icon-512-maskable.png',
  'assets/brand/logo-ar.webp',
  'assets/brand/logo-en.webp',
];

function isValidAppHtml(res: Response, bodyText: string): boolean {
  if (!res || !res.ok || res.status !== 200) return false;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (!ct.includes('text/html')) return false;
  return bodyText.includes('id="root"') || bodyText.includes("id='root'");
}

function isHtmlResponse(res: Response | undefined): boolean {
  if (!res) return false;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  return ct.includes('text/html');
}

/**
 * Creates a clean, non-redirected 200 OK HTML Response so Chrome NEVER rejects
 * an offline navigation response with ERR_FAILED due to `response.redirected === true`.
 */
function buildCleanHtmlResponse(htmlText: string, sourceRes?: Response): Response {
  const headers = new Headers();
  if (sourceRes) {
    sourceRes.headers.forEach((val, key) => {
      const lower = key.toLowerCase();
      if (lower !== 'content-length' && lower !== 'content-encoding' && lower !== 'transfer-encoding') {
        headers.set(key, val);
      }
    });
  }
  headers.set('content-type', 'text/html; charset=utf-8');
  return new Response(htmlText, {
    status: 200,
    statusText: 'OK',
    headers,
  });
}

function extractEntryAssetUrlsFromHtml(html: string): string[] {
  const urls = new Set<string>();
  const baseHref = toScopeUrl('');
  const regex = /(?:src|href)=["']((?:\.?\/|\/[^"'?#]*\/)?(?:assets|fonts|src)\/[^"'?#]+(?:\?[^"']*)?)["']/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    if (match[1]) {
      try {
        urls.add(new URL(match[1], baseHref).href);
      } catch {
        // ignore invalid URL
      }
    }
  }
  return Array.from(urls);
}

async function fetchWithTimeout(req: Request | string, timeoutMs = 3000): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(req, { signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function cacheUrlsInBatches(
  cacheName: string,
  urls: string[],
  batchSize = 6,
  skipExisting = true
): Promise<void> {
  if (urls.length === 0) return;
  const cache = await caches.open(cacheName);
  const unique = Array.from(new Set(urls.filter(Boolean)));
  for (let i = 0; i < unique.length; i += batchSize) {
    const batch = unique.slice(i, i + batchSize);
    await Promise.allSettled(
      batch.map(async (rawUrl) => {
        try {
          const fullUrl = new URL(rawUrl, sw.location.origin);
          if (fullUrl.origin !== sw.location.origin) return;
          if (skipExisting) {
            const existing = await cache.match(fullUrl.href);
            if (existing && existing.ok) return;
          }
          const res = await fetch(fullUrl.href, { credentials: 'same-origin' });
          if (res && res.ok && res.status === 200) {
            await cache.put(fullUrl.href, res.clone());
          }
        } catch {
          // Ignore individual asset failure so install never aborts
        }
      })
    );
  }
}

/**
 * Fetches live `/` HTML, verifies it is real Al-Zahid app HTML (not a proxy error/redirect),
 * stores clean non-redirected copies under `/` and `/index.html`, and caches all entry boot assets.
 */
async function warmAppShellAndBootAssets(): Promise<void> {
  const shellCache = await caches.open(SHELL_CACHE);
  const scopeRoot = toScopeUrl('');
  const scopeIndex = toScopeUrl('index.html');
  const coreStaticUrls = CORE_STATIC_RELATIVE.map(toScopeUrl);
  let htmlText = '';
  let sourceRes: Response | undefined;

  for (const candidate of [scopeRoot, scopeIndex]) {
    try {
      const res = await fetch(candidate, { credentials: 'same-origin', cache: 'no-cache' });
      const text = await res.clone().text();
      if (isValidAppHtml(res, text)) {
        htmlText = text;
        sourceRes = res;
        break;
      }
    } catch {
      // Try next candidate
    }
  }

  if (htmlText) {
    const cleanRootRes = buildCleanHtmlResponse(htmlText, sourceRes);
    await Promise.allSettled([
      shellCache.put(scopeRoot, cleanRootRes.clone()),
      shellCache.put(scopeIndex, cleanRootRes.clone()),
    ]);

    const entryAssets = extractEntryAssetUrlsFromHtml(htmlText);
    const prodChunks = entryAssets.filter((u) => /\/assets\/.*\.(?:js|css)$/i.test(u));
    const devAssets = entryAssets.filter((u) => u.includes('/src/'));
    const otherAssets = entryAssets.filter(
      (u) => !prodChunks.includes(u) && !devAssets.includes(u)
    );

    await Promise.allSettled([
      cacheUrlsInBatches(CHUNKS_CACHE, prodChunks, 6, true),
      cacheUrlsInBatches(DEV_MODULES_CACHE, devAssets, 6, false),
      cacheUrlsInBatches(MEDIA_CACHE, [...coreStaticUrls, ...otherAssets], 6, true),
    ]);
  } else {
    await cacheUrlsInBatches(MEDIA_CACHE, coreStaticUrls, 6, true);
  }
}

sw.addEventListener('install', (event) => {
  sw.skipWaiting();
  event.waitUntil(warmAppShellAndBootAssets());
});

sw.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Remove ONLY obsolete app-shell / dev-module cache generations — NEVER touch user offline Quran/Audio/Media caches!
      try {
        const keys = await caches.keys();
        await Promise.allSettled(
          keys
            .filter(
              (key) =>
                !CURRENT_SHELL_CACHES.has(key) &&
                OBSOLETE_SHELL_PREFIXES.some((prefix) => key.startsWith(prefix))
            )
            .map((key) => caches.delete(key))
        );
      } catch {
        // ignore cleanup errors
      }
      await sw.clients.claim();
    })()
  );
});

sw.addEventListener('message', (event) => {
  const data = event.data as {
    type?: string;
    urls?: string[];
    payload?: SwPrayerSchedulePayload;
  } | null;
  if (!data || !data.type) return;

  if (data.type === 'SKIP_WAITING') {
    sw.skipWaiting();
    return;
  }

  if (data.type === 'WARM_SHELL') {
    event.waitUntil(warmAppShellAndBootAssets());
    return;
  }

  if (data.type === 'SYNC_PRAYER_SCHEDULE' && data.payload) {
    const payload = data.payload;
    event.waitUntil(
      (async () => {
        try {
          const cache = await caches.open(PRAYER_SCHEDULE_CACHE);
          await cache.put(
            PRAYER_SCHEDULE_KEY,
            new Response(JSON.stringify(payload), {
              headers: { 'content-type': 'application/json; charset=utf-8' },
            })
          );
        } catch {
          // ignore
        }
      })()
    );
    return;
  }

  if (data.type === 'BACKGROUND_KEEPALIVE_SYNC' || data.type === 'CHECK_PRAYER_SCHEDULE_NOW') {
    event.waitUntil(checkCachedPrayerScheduleAndNotify());
    return;
  }

  if (data.type === 'WARM_URLS' && Array.isArray(data.urls)) {
    const urlsToWarm = data.urls;
    event.waitUntil(
      (async () => {
        const chunkUrls: string[] = [];
        const devUrls: string[] = [];
        const mediaUrls: string[] = [];

        for (const raw of urlsToWarm) {
          if (typeof raw !== 'string' || !raw) continue;
          let parsed: URL;
          try {
            parsed = new URL(raw, sw.location.origin);
          } catch {
            continue;
          }
          if (parsed.origin !== sw.location.origin) continue;
          const p = parsed.pathname;
          if (p.startsWith('/api/') || p.startsWith('/__/')) continue;

          const scopeBase = getScopeBasePath();
          if (/\/assets\/.*\.(?:js|css)$/i.test(p)) {
            chunkUrls.push(parsed.href);
          } else if (
            p.startsWith('/src/') ||
            p.startsWith('/node_modules/') ||
            p.startsWith('/@')
          ) {
            devUrls.push(parsed.href);
          } else if (
            p === '/' ||
            p === '/index.html' ||
            p === scopeBase ||
            p === `${scopeBase}index.html`
          ) {
            await warmAppShellAndBootAssets();
          } else {
            mediaUrls.push(parsed.href);
          }
        }

        await Promise.allSettled([
          cacheUrlsInBatches(CHUNKS_CACHE, chunkUrls, 6, true),
          cacheUrlsInBatches(DEV_MODULES_CACHE, devUrls, 6, true),
          cacheUrlsInBatches(MEDIA_CACHE, mediaUrls, 6, true),
        ]);
      })()
    );
  }
});

async function getCachedShellFallback(): Promise<Response | undefined> {
  const shellCache = await caches.open(SHELL_CACHE);
  const scopeRoot = toScopeUrl('');
  const scopeIndex = toScopeUrl('index.html');

  const fromRoot = await shellCache.match(scopeRoot, { ignoreSearch: true });
  if (fromRoot) return fromRoot;

  const fromIndex = await shellCache.match(scopeIndex, { ignoreSearch: true });
  if (fromIndex) return fromIndex;

  // Fallback check across all caches (e.g. legacy Workbox precache if present)
  const anyIndex = await caches.match(scopeIndex, { ignoreSearch: true });
  if (anyIndex) {
    try {
      const txt = await anyIndex.clone().text();
      if (isValidAppHtml(anyIndex, txt)) {
        return buildCleanHtmlResponse(txt, anyIndex);
      }
    } catch {
      // ignore
    }
  }
  const anyRoot = await caches.match(scopeRoot, { ignoreSearch: true });
  if (anyRoot) {
    try {
      const txt = await anyRoot.clone().text();
      if (isValidAppHtml(anyRoot, txt)) {
        return buildCleanHtmlResponse(txt, anyRoot);
      }
    } catch {
      // ignore
    }
  }
  return undefined;
}

async function handleNavigateRequest(request: Request): Promise<Response> {
  // When genuinely offline, serve the cached shell immediately without waiting for network timeout
  if (typeof sw.navigator !== 'undefined' && sw.navigator.onLine === false) {
    const cached = await getCachedShellFallback();
    if (cached) return cached;
  }

  try {
    const freshNavReq = new Request(request.url, {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-cache',
    });
    const networkRes = await fetchWithTimeout(freshNavReq, 8500);
    const bodyText = await networkRes.clone().text();
    if (isValidAppHtml(networkRes, bodyText)) {
      const cleanRes = buildCleanHtmlResponse(bodyText, networkRes);
      const shellCache = await caches.open(SHELL_CACHE);
      void Promise.allSettled([
        shellCache.put(toScopeUrl(''), cleanRes.clone()),
        shellCache.put(toScopeUrl('index.html'), cleanRes.clone()),
      ]);
      return cleanRes;
    }
    // If server returned a non-app response (e.g. proxy 502/redirect), prefer valid cached shell if available
    const cached = await getCachedShellFallback();
    if (cached) return cached;
    return networkRes;
  } catch {
    const cached = await getCachedShellFallback();
    if (cached) return cached;
    return new Response(
      '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>الزاهد</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#102a3a;color:#f4efe4;font-family:system-ui,sans-serif;text-align:center;padding:24px}</style></head><body><div><h2>تطبيق الزاهد</h2><p>يرجى فتح التطبيق مرة واحدة مع توفر الإنترنت لحفظ الملفات للعمل أوفلاين.</p></div></body></html>',
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
}

async function cacheFirst(
  request: Request,
  cacheName: string,
  rejectHtml = false
): Promise<Response> {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) {
    if (rejectHtml && isHtmlResponse(cached)) {
      void cache.delete(request).catch(() => {});
    } else {
      return cached;
    }
  }

  const networkRes = await fetch(request);
  if (
    networkRes &&
    (networkRes.status === 200 || networkRes.type === 'opaque') &&
    !(rejectHtml && isHtmlResponse(networkRes))
  ) {
    void cache.put(request, networkRes.clone()).catch(() => {});
  }
  return networkRes;
}

async function networkFirst(
  request: Request,
  cacheName: string,
  timeoutMs = 12000,
  allowIgnoreSearchFallback = false
): Promise<Response> {
  const isOffline = typeof sw.navigator !== 'undefined' && sw.navigator.onLine === false;

  if (isOffline) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached && !isHtmlResponse(cached)) return cached;
    if (allowIgnoreSearchFallback) {
      const withoutSearch = await cache.match(request, { ignoreSearch: true });
      if (withoutSearch && !isHtmlResponse(withoutSearch)) return withoutSearch;
    }
  }

  // Start network request IMMEDIATELY without waiting on caches.open() first
  try {
    const networkRes = await fetchWithTimeout(request, timeoutMs);
    if (networkRes && networkRes.ok && networkRes.status === 200 && !isHtmlResponse(networkRes)) {
      const cloned = networkRes.clone();
      void caches
        .open(cacheName)
        .then((cache) => cache.put(request, cloned))
        .catch(() => {});
    }
    return networkRes;
  } catch {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached && !isHtmlResponse(cached)) return cached;
    if (allowIgnoreSearchFallback) {
      const withoutSearch = await cache.match(request, { ignoreSearch: true });
      if (withoutSearch && !isHtmlResponse(withoutSearch)) return withoutSearch;
    }
    throw new Error('Offline cache miss');
  }
}

sw.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url: URL;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Never intercept connectivity probes, native auth bridge, backend API calls, SW scripts, or Firebase Auth / Firestore traffic
  if (
    url.searchParams.has('_ping') ||
    url.searchParams.has('native_auth') ||
    url.pathname.endsWith('/sw.js') ||
    url.pathname.endsWith('/dev-sw.js') ||
    url.pathname.endsWith('/firebase-messaging-sw.js') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/__/')
  ) {
    return;
  }

  // 1. Navigation requests (opening PWA from home screen, refreshing, deep-linking)
  if (request.mode === 'navigate') {
    event.respondWith(handleNavigateRequest(request));
    return;
  }

  // 2. Same-origin resources
  if (url.origin === sw.location.origin) {
    // Production immutable hashed JS & CSS bundles -> CacheFirst (subpath-safe for GitHub Pages)
    if (/\/assets\/.*\.(?:js|css)$/i.test(url.pathname)) {
      event.respondWith(cacheFirst(request, CHUNKS_CACHE, true));
      return;
    }

    // Dev-mode source modules & Vite runtime -> NetworkFirst with generous 12s timeout so 110+ modules never abort prematurely
    if (
      url.pathname.startsWith('/src/') ||
      url.pathname.startsWith('/node_modules/') ||
      url.pathname.startsWith('/@')
    ) {
      // Only allow ignoreSearch fallback for non-versioned paths when offline (never mix mismatched Vite ?v= dep hashes!)
      const hasVersionHash = url.searchParams.has('v');
      event.respondWith(networkFirst(request, DEV_MODULES_CACHE, 12000, !hasVersionHash));
      return;
    }

    // Manifest, icons, brand images, story WebPs, fonts -> CacheFirst
    if (
      url.pathname.endsWith('/manifest.json') ||
      url.pathname.endsWith('/manifest.webmanifest') ||
      /\.(?:png|jpg|jpeg|webp|svg|ico|woff2?|ttf|json)$/i.test(url.pathname)
    ) {
      event.respondWith(cacheFirst(request, MEDIA_CACHE));
      return;
    }

    return;
  }

  // 3. External offline-friendly assets (Fonts, Quran API, Quran Audio, Adhan Audio)
  if (url.hostname === 'fonts.googleapis.com') {
    event.respondWith(cacheFirst(request, GOOGLE_FONTS_CACHE));
    return;
  }
  if (url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, GSTATIC_FONTS_CACHE));
    return;
  }
  if (url.hostname === 'api.alquran.cloud' || url.hostname === 'api.quran.com') {
    event.respondWith(cacheFirst(request, QURAN_API_CACHE));
    return;
  }
  if (
    url.hostname === 'everyayah.com' ||
    url.hostname === 'verses.quran.foundation' ||
    url.hostname === 'cdn.islamic.network' ||
    url.hostname === 'server8.mp3quran.net' ||
    url.hostname === 'www.hisnmuslim.com'
  ) {
    event.respondWith(cacheFirst(request, QURAN_AUDIO_CACHE));
    return;
  }
  if (
    (url.hostname === 'cdn.aladhan.com' && url.pathname.startsWith('/audio/adhans/')) ||
    (url.hostname === 'archive.org' && /\.mp3$/i.test(url.pathname))
  ) {
    event.respondWith(cacheFirst(request, ADHAN_AUDIO_CACHE));
    return;
  }
});

sw.addEventListener('push', (event) => {
  const pushEvent = event as PushEvent;
  let title = 'موسوعة الزاهد الإسلامية';
  let body = 'تنبيه جديد من موسوعة الزاهد الإسلامية';
  let url = '/adhkar/prayer';
  let tag = 'zahed-push-alert';
  let prayerKey = '';
  try {
    const payload = pushEvent.data?.json() as {
      notification?: { title?: string; body?: string };
      data?: { title?: string; body?: string; url?: string; tag?: string; prayerKey?: string };
      title?: string;
      body?: string;
      url?: string;
      tag?: string;
      prayerKey?: string;
    };
    title = payload?.notification?.title || payload?.data?.title || payload?.title || title;
    body = payload?.notification?.body || payload?.data?.body || payload?.body || body;
    url = payload?.data?.url || payload?.url || url;
    tag = payload?.data?.tag || payload?.tag || tag;
    prayerKey = payload?.data?.prayerKey || payload?.prayerKey || '';
  } catch {
    const text = pushEvent.data?.text();
    if (text) body = text;
  }

  const notifOptions: NotificationOptions & {
    vibrate?: number[];
    renotify?: boolean;
    actions?: Array<{ action: string; title: string }>;
  } = {
    body,
    icon: toScopeUrl('pwa-192x192.png'),
    badge: toScopeUrl('pwa-192x192.png'),
    tag,
    dir: 'rtl',
    lang: 'ar',
    requireInteraction: true,
    renotify: true,
    vibrate: [220, 100, 220, 100, 320],
    data: { url, prayerKey },
    ...(prayerKey
      ? {
          actions: [
            { action: 'play-adhan', title: 'تشغيل الأذان الآن' },
            { action: 'open-prayers', title: 'مواقيت الصلاة' },
          ],
        }
      : {}),
  };

  pushEvent.waitUntil(
    (async () => {
      await sw.registration.showNotification(title, notifOptions);
      try {
        const clients = await sw.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const client of clients) {
          client.postMessage({
            type: 'ZAHED_PUSH_RECEIVED',
            title,
            body,
            url,
            prayerKey,
          });
        }
      } catch {
        // ignore client messaging errors
      }
    })()
  );
});

sw.addEventListener('periodicsync', (event) => {
  const syncEvent = event as ExtendableEvent & { tag?: string };
  if (syncEvent.tag === 'zahed-prayer-sync') {
    syncEvent.waitUntil(
      Promise.allSettled([warmAppShellAndBootAssets(), checkCachedPrayerScheduleAndNotify()])
    );
  }
});

sw.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = (event.notification.data || {}) as { url?: string; prayerKey?: string };
  const targetPath = typeof data.url === 'string' && data.url ? data.url : '/adhkar/prayer';
  const prayerKey = typeof data.prayerKey === 'string' ? data.prayerKey : '';

  event.waitUntil(
    (async () => {
      const targetUrl = new URL(targetPath, sw.location.origin).href;
      const allClients = await sw.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of allClients) {
        if ('focus' in client) {
          await client.focus();
          if (prayerKey) {
            try {
              client.postMessage({ type: 'TRIGGER_ADHAN_NOW', prayerKey });
            } catch {
              // ignore
            }
          }
          if ('navigate' in client && client.url !== targetUrl) {
            try {
              await client.navigate(targetUrl);
            } catch {
              // ignore navigation restrictions
            }
          }
          return;
        }
      }
      if (sw.clients.openWindow) {
        await sw.clients.openWindow(targetUrl);
      }
    })()
  );
});


