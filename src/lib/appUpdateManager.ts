/**
 * PWA & Browser Cache Auto-Update + One-Tap Hard Refresh Manager
 *
 * - Automatically checks for new Service Worker builds on app launch,
 *   when returning from background (visibilitychange / focus), and on reconnect.
 * - Seamlessly reloads once when a new Service Worker takes control so installed
 *   PWAs pick up updates immediately without closing and reopening 4-5 times.
 * - Provides `forceRefreshAndClearAppCache()` for the top-bar refresh icon:
 *   clears stale app-shell / Workbox caches & unregisters old SWs while
 *   PRESERVING user data (localStorage, IndexedDB) and downloaded Quran/Adhan audio.
 */

const RELOAD_GUARD_KEY = 'zahed_sw_auto_reloaded_at';
const REFRESH_PARAM = '_refresh';
const MIN_CHECK_INTERVAL_MS = 45_000;

// Caches that store user-downloaded audio media and must NOT be wiped on app refresh
const PRESERVED_CACHE_NAMES = new Set<string>([
  'zahid-mushaf-audio-v1',
  'zahed-adhan-audio-v1',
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

  // Check on startup shortly after first paint
  window.setTimeout(() => {
    void checkForServiceWorkerUpdate(true);
  }, 1500);

  // Check whenever user resumes the installed PWA from background or regains connectivity
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkForServiceWorkerUpdate(false);
    }
  });

  window.addEventListener('focus', () => {
    void checkForServiceWorkerUpdate(false);
  });

  window.addEventListener('online', () => {
    void checkForServiceWorkerUpdate(true);
  });
}

/**
 * Clears stale app-shell / Workbox caches and unregisters outdated Service Workers
 * while keeping user settings, bookmarks, Khatmah progress, and downloaded Quran audio intact,
 * then performs a cache-busting reload to fetch the latest version immediately.
 */
export async function forceRefreshAndClearAppCache(): Promise<void> {
  if (typeof window === 'undefined') return;

  try {
    // 1. Delete stale Cache Storage buckets (app shell, Workbox precache, old JS/CSS/HTML)
    //    while preserving downloaded offline Quran & Adhan audio caches
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !PRESERVED_CACHE_NAMES.has(key))
          .map((key) => caches.delete(key).catch(() => false)),
      );
    }
  } catch {
    // ignore cache deletion errors
  }

  try {
    // 2. Unregister existing Service Workers so the browser fetches fresh HTML & SW on reload
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((reg) => reg.unregister().catch(() => false)));
    }
  } catch {
    // ignore SW unregister errors
  }

  try {
    // 3. Prime the browser HTTP cache with a forced network revalidation of the document root
    await fetch(window.location.pathname || '/', {
      cache: 'reload',
      credentials: 'same-origin',
    }).catch(() => {});
  } catch {
    // ignore network errors (e.g. if offline)
  }

  // 4. Reload cleanly with a one-time cache-busting query param (auto-cleaned on startup)
  try {
    const url = new URL(window.location.href);
    url.searchParams.set(REFRESH_PARAM, String(Date.now()));
    window.location.replace(url.toString());
  } catch {
    window.location.reload();
  }
}
