/* eslint-disable no-undef */
/**
 * Firebase Cloud Messaging Background Service Worker for Al-Zahid
 * ----------------------------------------------------------------
 * Handles push notifications delivered via Firebase Cloud Messaging (FCM)
 * when the app is closed or running in the background.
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
      'موسوعة الزاهد الإسلامية';
    const body =
      payload?.notification?.body ||
      payload?.data?.body ||
      'تنبيه جديد من موسوعة الزاهد الإسلامية';
    const targetUrl = payload?.data?.url || '/';

    self.registration.showNotification(title, {
      body,
      icon: '/pwa-192x192.png',
      badge: '/pwa-192x192.png',
      dir: 'rtl',
      lang: 'ar',
      data: { url: targetUrl },
    });
  });
} catch {
  // Graceful fallback if Firebase CDN is unavailable offline
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification?.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsList) => {
      for (const client of clientsList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(url);
      }
      return undefined;
    })
  );
});
