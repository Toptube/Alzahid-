/* eslint-disable no-undef */
/**
 * Firebase Cloud Messaging Background Service Worker — Al-Zahid Islamic Encyclopedia
 * -----------------------------------------------------------------------------------
 * Receives FCM background push notifications when the app is closed or backgrounded,
 * displays dignified RTL Arabic notifications with vibration & custom click actions,
 * and focuses/navigates directly to the target route on click.
 */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

try {
  firebase.initializeApp({
    apiKey: 'AIzaSyDqM5WFexz6PUgV6c38qDYDYHTYhZEX9tI',
    authDomain: 'surface-n3kqt.firebaseapp.com',
    projectId: 'secure-surface-n3kqt',
    storageBucket: 'secure-surface-n3kqt.firebasestorage.app',
    messagingSenderId: '1022309194309',
    appId: '1:1022309194309:web:1a6f7e559d04127b7be12c',
  });

  const messaging = firebase.messaging();

  messaging.onBackgroundMessage((payload) => {
    const title =
      payload?.notification?.title ||
      payload?.data?.title ||
      'موسوعة الزاهد الإسلامية الشاملة';
    const body =
      payload?.notification?.body ||
      payload?.data?.body ||
      'تنبيه جديد من موسوعة الزاهد الإسلامية';
    const targetUrl = payload?.data?.url || payload?.fcmOptions?.link || '/';
    const prayerKey = payload?.data?.prayerKey || '';
    const tag = payload?.data?.tag || 'zahed-fcm-notification';
    const icon = payload?.notification?.icon || '/pwa-192x192.png';

    const options = {
      body,
      icon,
      badge: '/pwa-192x192.png',
      tag,
      renotify: true,
      requireInteraction: true,
      vibrate: [200, 100, 200, 100, 280],
      dir: 'rtl',
      lang: 'ar',
      data: {
        url: targetUrl,
        prayerKey,
      },
    };

    return self.registration.showNotification(title, options);
  });
} catch {
  // Graceful fallback if Firebase compat CDN is unavailable offline
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = (event.notification && event.notification.data) || {};
  const rawUrl = typeof data.url === 'string' && data.url ? data.url : '/';
  const prayerKey = typeof data.prayerKey === 'string' ? data.prayerKey : '';

  event.waitUntil(
    (async () => {
      const targetUrl = new URL(rawUrl, self.location.origin).href;
      const clientsList = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });
      for (const client of clientsList) {
        if ('focus' in client) {
          await client.focus();
          if (prayerKey) {
            try {
              client.postMessage({ type: 'TRIGGER_ADHAN_NOW', prayerKey });
            } catch {
              // ignore postMessage restrictions
            }
          }
          if ('navigate' in client && client.url !== targetUrl) {
            try {
              await client.navigate(targetUrl);
            } catch {
              // ignore cross-origin or browser navigation restrictions
            }
          }
          return;
        }
      }
      if (self.clients.openWindow) {
        await self.clients.openWindow(targetUrl);
      }
    })()
  );
});
