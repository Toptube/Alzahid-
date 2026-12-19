/**
 * PWA & Browser Cache Auto-Update + Safe Connectivity-Verified Refresh Manager
 *
 * - Automatically checks for new Service Worker builds when online (launch, resume, reconnect).
 * - Preserves ALL user offline caches (Quran text/tafsir/audio, Mushaf, Adhan, Ibtihalat,
 *   Rare Concerts, Story TTS narration, Media, Fonts) so users NEVER re-download on mobile data.
 * - `forceRefreshAndClearAppCache()` ALWAYS verifies real server connectivity FIRST before
 *   clearing any app-shell cache, so weak or dropped internet NEVER wipes the open page!
 */

const RELOAD_GUARD_KEY = 'zahed_sw_auto_reloaded_at';
const REFRESH_PARAM = '_refresh';
const MIN_CHECK_INTERVAL_MS = 60_000;

// Caches that store user/content offline assets and must NEVER be wiped on app refresh
const PRESERVED_CACHE_NAMES = new Set<string>([
  'zahid-mushaf-audio-v1',
  'zahed-adhan-audio-v1',
  'zahed-quran-data-v1',
  'zahed-quran-api-v1',
  'zahed-quran-audio-v1',
  'zahed-auto-audio-v1',
  'zahed-ibtihalat-audio-v1',
  'zahed-rare-concerts-v1',
  'zahed-tts-audio-v1',
  'zahed-media-cache-v1',
  'google-fonts-cache',
  'gstatic-fonts-cache',
]);

let updaterInitialized = false;
let lastUpdateCheckAt = 0;
let updateAvailable = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    try {
      listener();
    } catch {
      // ignore listener errors
    }
  }
}

export function subscribeAppUpdateAvailable(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getAppUpdateAvailable(): boolean {
  return updateAvailable;
}

function cleanRefreshQueryParam() {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has(REFRESH_PARAM)) {
      url.searchParams.delete(REFRESH_PARAM);
      const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState(window.history.state, '', cleanUrl || '/');
    }
  } catch {
    // ignore URL errors
  }
}

function safeReloadOnce() {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;
  try {
    const now = Date.now();
    const lastStr = sessionStorage.getItem(RELOAD_GUARD_KEY);
    const last = lastStr ? Number(lastStr) : 0;
    if (last && now - last < 15_000) {
      return;
    }
    sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
  } catch {
    // ignore storage errors
  }
  window.location.reload();
}

async function checkForServiceWorkerUpdate(force = false): Promise<void> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  if (!navigator.onLine) return;

  const now = Date.now();
  if (!force && now - lastUpdateCheckAt < MIN_CHECK_INTERVAL_MS) return;
  lastUpdateCheckAt = now;

  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    for (const reg of regs) {
      if (reg.waiting) {
        updateAvailable = true;
        notifyListeners();
        try {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        } catch {
          // ignore
        }
      }
      await reg.update().catch(() => {});
      if (reg.waiting) {
        updateAvailable = true;
        notifyListeners();
        try {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // ignore update check failures
  }
}

export function initAutoAppUpdater(): void {
  if (typeof window === 'undefined' || updaterInitialized) return;
  updaterInitialized = true;

  cleanRefreshQueryParam();

  if (!('serviceWorker' in navigator)) return;

  const hadInitialController = Boolean(navigator.serviceWorker.controller);

  // When a newly installed Service Worker activates & claims this client, reload seamlessly once
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadInitialController) return;
    safeReloadOnce();
  });

  // Watch active registration for newly discovered updates
  navigator.serviceWorker
    .getRegistration()
    .then((reg) => {
      if (!reg) return;
      const trackInstalling = (worker: ServiceWorker | null) => {
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            updateAvailable = true;
            notifyListeners();
            try {
              worker.postMessage({ type: 'SKIP_WAITING' });
            } catch {
              // ignore
            }
          }
        });
      };

      if (reg.installing) trackInstalling(reg.installing);
      if (reg.waiting) {
        updateAvailable = true;
        notifyListeners();
        try {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        } catch {
          // ignore
        }
      }

      reg.addEventListener('updatefound', () => {
        trackInstalling(reg.installing);
      });
    })
    .catch(() => {});

  // Check once on startup shortly after first paint (only when online)
  window.setTimeout(() => {
    void checkForServiceWorkerUpdate(true);
  }, 2000);

  // Check whenever user resumes the installed PWA from background or regains connectivity
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && navigator.onLine) {
      void checkForServiceWorkerUpdate(false);
    }
  });

  window.addEventListener('online', () => {
    void checkForServiceWorkerUpdate(true);
  });
}

/**
 * Verifies real live server reachability before risking a cache clear or reload.
 * Only called on explicit user Refresh tap — zero background data polling.
 */
async function verifyLiveServerConnectivity(timeoutMs = 4500): Promise<boolean> {
  if (typeof window === 'undefined' || !navigator.onLine) return false;
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const probeUrl = `/?_ping=${Date.now()}`;
    const res = await fetch(probeUrl, {
      method: 'GET',
      cache: 'no-store',
      credentials: 'same-origin',
      signal: ctrl.signal,
    });
    if (!res.ok) return false;
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('text/html')) {
      const sample = await res.text();
      return sample.includes('<div id="root"') || sample.includes('<!doctype') || sample.includes('<html');
    }
    return true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

export type SafeRefreshResult = 'reloading' | 'offline' | 'weak_network';

/**
 * Connectivity-verified safe refresh:
 * 1. Immediately aborts if offline so the user's open offline page is NEVER lost.
 * 2. Verifies a live server HTML response BEFORE deleting any cache or unregistering SWs.
 * 3. Preserves all offline Quran, Mushaf, Adhan, Story TTS, Media & Font caches so mobile
 *    data is never wasted re-downloading content.
 */
export async function forceRefreshAndClearAppCache(): Promise<SafeRefreshResult> {
  if (typeof window === 'undefined') return 'offline';
  if (!navigator.onLine) return 'offline';

  // Step 1: Confirm real server connectivity BEFORE clearing anything!
  const reachable = await verifyLiveServerConnectivity(4500);
  if (!reachable) {
    return 'weak_network';
  }

  // Step 2: Clear ONLY stale app-shell / Workbox precache / route-chunk caches,
  //         preserving all downloaded offline audio, TTS narration, Quran data, media, and fonts.
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !PRESERVED_CACHE_NAMES.has(key))
          .map((key) => caches.delete(key).catch(() => false))
      );
    }
  } catch {
    // ignore cache deletion errors
  }

  // Step 3: Trigger Service Worker update cleanly (prefer updating over blindly unregistering)
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const reg of regs) {
        try {
          await reg.update();
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // ignore SW update errors
  }

  // Step 4: Reload cleanly with a one-time cache-busting query param (auto-cleaned on startup)
  try {
    const url = new URL(window.location.href);
    url.searchParams.set(REFRESH_PARAM, String(Date.now()));
    window.location.replace(url.toString());
  } catch {
    window.location.reload();
  }
  return 'reloading';
}
