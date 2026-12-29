/**
 * PWA & Browser Cache Auto-Update + Safe Connectivity-Verified Refresh Manager
 *
 * - Automatically checks for new Service Worker builds when online (launch, resume, reconnect).
 * - Preserves ALL user offline caches (Quran text/tafsir/audio, Mushaf, Adhan, Ibtihalat,
 *   Rare Concerts, Story TTS narration, Media, Fonts) so users NEVER re-download on mobile data.
 * - `forceRefreshAndClearAppCache()` ALWAYS verifies real server connectivity FIRST before
 *   clearing any app-shell cache, so weak or dropped internet NEVER wipes the open page!
 */

import {
  isNativeAndroidApk,
  loadNativeAndroidBridge,
} from './nativeAndroidRuntime';

declare const __APP_BUILD_ID__: string | undefined;

const RELOAD_GUARD_KEY = 'zahed_sw_auto_reloaded_at';
const REFRESH_PARAM = '_refresh';
const MIN_CHECK_INTERVAL_MS = 60_000;
const ANDROID_OTA_MANIFEST_URL = 'https://toptube.github.io/Alzahid-/ota/ota-manifest.json';

function getCurrentEmbeddedBuildId(): string {
  try {
    return typeof __APP_BUILD_ID__ === 'string' ? __APP_BUILD_ID__.trim() : '';
  } catch {
    return '';
  }
}

// Caches that store app-shell, route chunks & user offline assets — NEVER wiped on refresh!
const PRESERVED_CACHE_NAMES = new Set<string>([
  'zahed-app-shell-v10',
  'zahed-route-chunks-v8',
  'zahed-app-shell-v9',
  'zahed-route-chunks-v7',
  'zahed-dev-modules-v7',
  'zahed-app-shell-v4',
  'zahed-route-chunks-v3',
  'zahed-dev-modules-v3',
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

async function sendLoadedResourcesToServiceWorker(): Promise<void> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !navigator.onLine) {
    return;
  }
  try {
    const reg = await navigator.serviceWorker.ready;
    const worker = reg.active || navigator.serviceWorker.controller;
    if (!worker) return;

    const origin = window.location.origin;
    const rawBase = import.meta.env.BASE_URL || '/';
    const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    const urls = new Set<string>([
      `${origin}${base}`,
      `${origin}${base}manifest.webmanifest`,
      `${origin}${base}assets/brand/logo-ar.webp`,
      `${origin}${base}assets/brand/logo-en.webp`,
      `${origin}${base}pwa-192x192.png`,
      `${origin}${base}pwa-512x512.png`,
    ]);

    if (typeof performance !== 'undefined' && typeof performance.getEntriesByType === 'function') {
      const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      for (const entry of entries) {
        if (entry.name && entry.name.startsWith(origin)) {
          const parsed = new URL(entry.name);
          if (!parsed.pathname.startsWith('/api/') && !parsed.pathname.startsWith('/__/')) {
            urls.add(entry.name);
          }
        }
      }
    }

    worker.postMessage({ type: 'WARM_URLS', urls: Array.from(urls) });
  } catch {
    // ignore warming errors
  }
}

let updaterInitialized = false;
let lastUpdateCheckAt = 0;
let updateAvailable = false;
let pendingNativeOta: { buildId: string; bundleUrl: string } | null = null;
let pendingNativeApkUpdate: {
  minNativeVersionCode: number;
  latestNativeVersionName: string;
  apkUrl: string;
} | null = null;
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

export function getPendingNativeApkUpdate(): {
  minNativeVersionCode: number;
  latestNativeVersionName: string;
  apkUrl: string;
} | null {
  return pendingNativeApkUpdate;
}

function cleanRefreshQueryParam() {
  try {
    const url = new URL(window.location.href);
    let dirty = false;
    if (url.searchParams.has(REFRESH_PARAM)) {
      url.searchParams.delete(REFRESH_PARAM);
      dirty = true;
    }
    if (url.searchParams.has('_boot')) {
      url.searchParams.delete('_boot');
      dirty = true;
    }
    if (dirty) {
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

async function checkRemoteManifestUpdate(): Promise<void> {
  if (typeof window === 'undefined' || !navigator.onLine) return;
  const embeddedBuildId = getCurrentEmbeddedBuildId();

  // 1. Native Android APK -> Check live GitHub Pages OTA manifest (distinguishes native APK updates vs live WebView OTA!)
  if (isNativeAndroidApk()) {
    try {
      const ctrl = new AbortController();
      const tmr = window.setTimeout(() => ctrl.abort(), 5000);
      try {
        const res = await fetch(`${ANDROID_OTA_MANIFEST_URL}?_t=${Date.now()}`, {
          cache: 'no-store',
          signal: ctrl.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          buildId?: string;
          bundleUrl?: string;
          minNativeVersionCode?: number;
          latestNativeVersionName?: string;
          apkUrl?: string;
        };
        const remoteId = typeof data?.buildId === 'string' ? data.buildId.trim() : '';
        const bundleUrl = typeof data?.bundleUrl === 'string' ? data.bundleUrl.trim() : '';
        const minNativeVc =
          typeof data?.minNativeVersionCode === 'number' && Number.isFinite(data.minNativeVersionCode)
            ? data.minNativeVersionCode
            : 0;
        const latestNativeVer =
          typeof data?.latestNativeVersionName === 'string' ? data.latestNativeVersionName.trim() : '';
        const apkUrl =
          typeof data?.apkUrl === 'string' && data.apkUrl.startsWith('https://')
            ? data.apkUrl.trim()
            : 'https://github.com/Toptube/Alzahid-/releases/download/android-latest/Al-Zahid-Android.apk';

        const bridge = await loadNativeAndroidBridge();
        const nativeInfo = bridge ? await bridge.getActiveNativeOtaInfo() : null;
        const installedVc = nativeInfo?.nativeVersionCode || 0;

        // If native Java features (e.g. Floating Jewel / Floating Mushaf) require a newer APK,
        // flag a native APK update explicitly instead of silently applying a WebView-only zip!
        // Note: older APKs prior to nativeVersionCode reporting return 0, which also satisfies 0 < minNativeVc.
        if (minNativeVc > 0 && installedVc < minNativeVc) {
          pendingNativeApkUpdate = {
            minNativeVersionCode: minNativeVc,
            latestNativeVersionName: latestNativeVer,
            apkUrl,
          };
          pendingNativeOta = null;
          if (!updateAvailable) {
            updateAvailable = true;
            notifyListeners();
          }
          return;
        }

        pendingNativeApkUpdate = null;
        if (!remoteId || !bundleUrl.startsWith('https://')) return;

        const activeId = (nativeInfo?.buildId || embeddedBuildId || '').trim();
        if (activeId && remoteId !== activeId && !activeId.startsWith('local-')) {
          pendingNativeOta = { buildId: remoteId, bundleUrl };
          if (!updateAvailable) {
            updateAvailable = true;
            notifyListeners();
          }
        }
      } finally {
        window.clearTimeout(tmr);
      }
    } catch {
      // ignore offline/transient manifest check errors
    }
    return;
  }

  // 2. Web / PWA -> Compare live ./version.json buildId against running bundle buildId
  if (!embeddedBuildId || embeddedBuildId.startsWith('local-')) return;
  try {
    const rawBase = import.meta.env.BASE_URL || '/';
    const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    const ctrl = new AbortController();
    const tmr = window.setTimeout(() => ctrl.abort(), 4500);
    try {
      const res = await fetch(`${base}version.json?_t=${Date.now()}`, {
        cache: 'no-store',
        signal: ctrl.signal,
      });
      if (!res.ok) return;
      const data = (await res.json()) as { buildId?: string };
      const remoteId = typeof data?.buildId === 'string' ? data.buildId.trim() : '';
      if (remoteId && remoteId !== embeddedBuildId && !remoteId.startsWith('local-')) {
        if (!updateAvailable) {
          updateAvailable = true;
          notifyListeners();
        }
      }
    } finally {
      window.clearTimeout(tmr);
    }
  } catch {
    // ignore transient network errors
  }
}

async function checkForServiceWorkerUpdate(force = false): Promise<void> {
  if (typeof window === 'undefined' || !navigator.onLine) return;

  const now = Date.now();
  if (!force && now - lastUpdateCheckAt < MIN_CHECK_INTERVAL_MS) return;
  lastUpdateCheckAt = now;

  // Always check live version manifest (both Web & Native Android OTA!)
  void checkRemoteManifestUpdate();

  if (!('serviceWorker' in navigator)) return;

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

  // Check remote OTA manifest on Android APK even when Service Worker isn't active!
  if (isNativeAndroidApk()) {
    window.setTimeout(() => {
      void checkRemoteManifestUpdate();
    }, 2200);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        void checkForServiceWorkerUpdate(false);
      }
    });
    window.addEventListener('online', () => {
      void checkForServiceWorkerUpdate(true);
    });
    return;
  }

  if (!('serviceWorker' in navigator)) return;

  const hadInitialController = Boolean(navigator.serviceWorker.controller);
  const bootStartedAt = Date.now();

  // When a newly installed Service Worker activates & claims this client, only auto-reload
  // if the user was already running an older session (never mid-boot during the first 10s!)
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadInitialController) return;
    if (Date.now() - bootStartedAt < 10_000) return;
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

  // Warm the active Service Worker with every resource loaded during boot (essential on first visit)
  window.setTimeout(() => {
    void sendLoadedResourcesToServiceWorker();
    void checkForServiceWorkerUpdate(true);
  }, 1500);

  // Second pass once lazy Home chunks finish mounting
  window.setTimeout(() => {
    void sendLoadedResourcesToServiceWorker();
  }, 5000);

  // Check whenever user resumes the installed PWA from background or regains connectivity
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && navigator.onLine) {
      void checkForServiceWorkerUpdate(false);
    }
  });

  window.addEventListener('online', () => {
    void sendLoadedResourcesToServiceWorker();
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
    const rawBase = import.meta.env.BASE_URL || '/';
    const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    const probeUrl = `${base}?_ping=${Date.now()}`;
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

export type SafeRefreshResult = 'reloading' | 'offline' | 'weak_network' | 'native_apk_required';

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

  // Native Android APK path -> Check whether a newer native APK is required vs live WebView OTA
  if (isNativeAndroidApk()) {
    if (!pendingNativeOta && !pendingNativeApkUpdate) {
      await checkRemoteManifestUpdate();
    }
    if (pendingNativeApkUpdate) {
      return 'native_apk_required';
    }
    const bridge = await loadNativeAndroidBridge();
    if (pendingNativeOta && bridge) {
      const target = pendingNativeOta;
      const res = await bridge.applyNativeLiveWebUpdate(target.bundleUrl, target.buildId);
      if (res.ok) {
        pendingNativeOta = null;
        updateAvailable = false;
        notifyListeners();
        return 'reloading';
      }
    }
    const restarted = bridge ? await bridge.restartNativeAndroidApp() : false;
    if (restarted) return 'reloading';
    window.location.reload();
    return 'reloading';
  }

  // Step 1: Confirm real server connectivity BEFORE clearing anything!
  const reachable = await verifyLiveServerConnectivity(4500);
  if (!reachable) {
    return 'weak_network';
  }

  // Step 2: Clean ONLY unknown/obsolete legacy caches — NEVER wipe active app-shell,
  //         Workbox precache, route chunks, or user offline content caches!
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter(
            (key) =>
              !PRESERVED_CACHE_NAMES.has(key) &&
              !key.startsWith('workbox-precache-')
          )
          .map((key) => caches.delete(key).catch(() => false))
      );
    }
  } catch {
    // ignore cache deletion errors
  }

  // Step 3: Trigger Service Worker update AND refresh cached app shell while online
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const reg of regs) {
        try {
          await reg.update();
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
          if (reg.active) {
            reg.active.postMessage({ type: 'WARM_SHELL' });
          }
        } catch {
          // ignore
        }
      }
    }
    await sendLoadedResourcesToServiceWorker();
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
