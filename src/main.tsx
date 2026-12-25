import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import {initAutoAppUpdater} from './lib/appUpdateManager';
import {initBackgroundWorkersOnBoot} from './lib/backgroundWorkerService';

(window as unknown as { __ZAHED_BOOTED__?: boolean }).__ZAHED_BOOTED__ = true;
createRoot(document.getElementById('root')!).render(<App />);

// Register Service Worker & background helpers AFTER first paint so startup is instant
const bootBackgroundServices = () => {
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
  initAutoAppUpdater();
  initBackgroundWorkersOnBoot();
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
