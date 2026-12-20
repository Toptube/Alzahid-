import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import {initAutoAppUpdater} from './lib/appUpdateManager';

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

createRoot(document.getElementById('root')!).render(<App />);
