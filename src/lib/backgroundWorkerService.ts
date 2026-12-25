/**
 * Background Execution, MediaSession Keep-Alive, PWA Service Worker & Firebase Worker Bridge
 * ------------------------------------------------------------------------------------------
 * Coordinates:
 * 1) Active PWA Service Worker registration + Periodic Background Sync (when supported by Chromium).
 * 2) Firebase Cloud Messaging (FCM) background worker registration (`/firebase-messaging-sw.js`).
 * 3) Browser Notification permissions for background Prayer / Radio alerts.
 * 4) Screen Wake Lock & MediaSession background playback continuity.
 */

const STORAGE_BG_ENABLED = 'zahed_background_worker_enabled_v1';

export interface BackgroundWorkerStatus {
  enabled: boolean;
  swActive: boolean;
  fcmWorkerRegistered: boolean;
  notificationPermission: NotificationPermission | 'unsupported';
  periodicSyncSupported: boolean;
  noteAr: string;
  noteEn: string;
}

export function isBackgroundModePreferred(): boolean {
  try {
    return localStorage.getItem(STORAGE_BG_ENABLED) !== 'false';
  } catch {
    return true;
  }
}

export function setBackgroundModePreferred(enabled: boolean): void {
  try {
    localStorage.setItem(STORAGE_BG_ENABLED, enabled ? 'true' : 'false');
  } catch {
    // ignore
  }
}

export async function getBackgroundWorkerStatus(): Promise<BackgroundWorkerStatus> {
  const enabled = isBackgroundModePreferred();
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return {
      enabled,
      swActive: false,
      fcmWorkerRegistered: false,
      notificationPermission: 'unsupported',
      periodicSyncSupported: false,
      noteAr: 'المتصفح الحالي لا يدعم العمل عبر Service Worker.',
      noteEn: 'This browser does not support Service Workers.',
    };
  }

  let swActive = false;
  let fcmWorkerRegistered = false;
  let periodicSyncSupported = false;

  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    swActive = regs.some((r) => Boolean(r.active));
    fcmWorkerRegistered = regs.some((r) =>
      (r.active?.scriptURL || r.installing?.scriptURL || '').includes('firebase-messaging-sw.js')
    );
    const mainReg = await navigator.serviceWorker.ready.catch(() => null);
    if (mainReg) {
      swActive = true;
      periodicSyncSupported = 'periodicSync' in mainReg;
    }
  } catch {
    // ignore
  }

  const notificationPermission: NotificationPermission | 'unsupported' =
    'Notification' in window ? Notification.permission : 'unsupported';

  return {
    enabled,
    swActive,
    fcmWorkerRegistered,
    notificationPermission,
    periodicSyncSupported,
    noteAr: swActive
      ? 'العمل في الخلفية مفعّل: الصوت يعمل مع قفل الشاشة، وService Worker نشط للإشعارات والتشغيل أوفلاين.'
      : 'فعّل وضع الخلفية للسماح باستمرار الراديو والتلاوات عند إغلاق الشاشة واستقبال تنبيهات الصلاة.',
    noteEn: swActive
      ? 'Background worker active: audio continues on lock screen with Service Worker & offline support.'
      : 'Enable background mode to keep radio playing on lock screen and receive prayer alerts.',
  };
}

/**
 * Registers Firebase background messaging worker (`/firebase-messaging-sw.js`),
 * requests notification permission, and registers Periodic Background Sync on Chromium PWA.
 */
export async function enableBackgroundWorkerAndNotifications(): Promise<BackgroundWorkerStatus> {
  setBackgroundModePreferred(true);

  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return getBackgroundWorkerStatus();
  }

  // 1) Request notification permission so background prayer / FCM alerts can display
  if ('Notification' in window && Notification.permission === 'default') {
    try {
      await Notification.requestPermission();
    } catch {
      // ignore
    }
  }

  // 2) Register dedicated Firebase Cloud Messaging background worker on its own clean scope
  try {
    const rawBase = import.meta.env.BASE_URL || '/';
    const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    await navigator.serviceWorker.register(`${base}firebase-messaging-sw.js`, {
      scope: `${base}firebase-cloud-messaging-push-scope`,
    });
  } catch {
    // ignore in restricted environments
  }

  // 3) Register Periodic Background Sync (Chromium Android PWA installed to home screen)
  try {
    const mainReg = await navigator.serviceWorker.ready;
    const regWithPeriodic = mainReg as ServiceWorkerRegistration & {
      periodicSync?: {
        register: (tag: string, opts: { minInterval: number }) => Promise<void>;
      };
    };
    if (regWithPeriodic.periodicSync) {
      await regWithPeriodic.periodicSync.register('zahed-prayer-sync', {
        minInterval: 6 * 60 * 60 * 1000, // every 6 hours
      });
    }
    // Ping main SW to keep prayer/audio caches warm
    mainReg.active?.postMessage({ type: 'BACKGROUND_KEEPALIVE_SYNC' });
  } catch {
    // Periodic sync requires installed PWA + site engagement — graceful fallback
  }

  return getBackgroundWorkerStatus();
}

/**
 * Keeps audio playing smoothly even on mobile screen-lock by requesting Screen Wake Lock
 * (when available) and cleanly releasing it when paused.
 */
export async function acquireMediaWakeLock(): Promise<{ release: () => Promise<void> } | null> {
  try {
    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
    };
    if (nav.wakeLock) {
      return await nav.wakeLock.request('screen');
    }
  } catch {
    // ignore wake lock restrictions
  }
  return null;
}

/**
 * Silent boot-time helper: ensures `/firebase-messaging-sw.js` and periodic sync
 * remain active whenever the user has previously enabled background mode.
 */
export function initBackgroundWorkersOnBoot(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  if (!isBackgroundModePreferred()) return;
  window.setTimeout(() => {
    const rawBase = import.meta.env.BASE_URL || '/';
    const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    void navigator.serviceWorker
      .register(`${base}firebase-messaging-sw.js`, {
        scope: `${base}firebase-cloud-messaging-push-scope`,
      })
      .catch(() => {});
  }, 4500);
}

