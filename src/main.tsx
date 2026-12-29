import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import {initAutoAppUpdater} from './lib/appUpdateManager';
import {initBackgroundWorkersOnBoot} from './lib/backgroundWorkerService';
import {requestPersistentOfflineStorageOnce} from './lib/offlineStoragePersistence';
import {applyZoomStep, loadZoomStep} from './lib/zoomPreference';

const win = window as unknown as {
  __ZAHED_BOOTED__?: boolean;
  __ZAHED_REVEAL_BOOT_RECOVERY__?: (ar: string, en: string) => void;
};

try {
  const rootEl = document.getElementById('root');
  if (!rootEl) {
    throw new Error('Missing #root container');
  }
  applyZoomStep(loadZoomStep());
  createRoot(rootEl).render(<App />);
  window.requestAnimationFrame(() => {
    win.__ZAHED_BOOTED__ = true;
  });
} catch (err) {
  console.error('[Al-Zahid] Boot mount failed:', err);
  win.__ZAHED_REVEAL_BOOT_RECOVERY__?.(
    'تعذّر تشغيل التطبيق — اضغط لإعادة المحاولة أو مسح الذاكرة المؤقتة',
    'App startup failed — tap to retry or clear cache'
  );
}

// Register Service Worker & background helpers AFTER first paint so startup is instant
const bootBackgroundServices = () => {
  if (import.meta.env.PROD) {
    try {
      registerSW({
        immediate: true,
        onRegisteredSW(_swUrl, registration) {
          if (registration && typeof navigator !== 'undefined' && navigator.onLine) {
            void registration.update().catch(() => {});
          }
        },
      });
    } catch {
      // Gracefully ignore in restricted contexts without Service Worker support
    }
  } else if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    // Clean up any stale dev-mode Service Worker from earlier sessions so Vite preview loads fresh modules instantly
    void navigator.serviceWorker
      .getRegistrations()
      .then((regs) =>
        Promise.all(
          regs
            .filter((r) => {
              const url = r.active?.scriptURL || r.installing?.scriptURL || r.waiting?.scriptURL || '';
              return url.includes('dev-sw') || url.includes('/sw.js');
            })
            .map((r) => r.unregister().catch(() => false))
        )
      )
      .catch(() => {});
    if ('caches' in window) {
      void caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((k) => k.startsWith('zahed-dev-modules-') || k.startsWith('zahed-app-shell-'))
              .map((k) => caches.delete(k).catch(() => false))
          )
        )
        .catch(() => {});
    }
  }
  initAutoAppUpdater();
  initBackgroundWorkersOnBoot();
  void requestPersistentOfflineStorageOnce();
};

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') {
    window.setTimeout(bootBackgroundServices, 400);
  } else {
    window.addEventListener(
      'load',
      () => {
        window.setTimeout(bootBackgroundServices, 400);
      },
      { once: true }
    );
  }
}
