import {
  getMessaging,
  getToken,
  isSupported,
  onMessage,
  type MessagePayload,
  type Messaging,
} from 'firebase/messaging';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, firebaseApp, handleFirestoreError, OperationType } from './firebase';
import { ensureActiveWebPushSubscription } from './offlinePrayerScheduleSync';

const STORAGE_FCM_TOKEN_KEY = 'zahed_fcm_token_v1';
const STORAGE_FCM_SYNCED_SIG_KEY = 'zahed_fcm_synced_sig_v1';
const STORAGE_FCM_PROMPT_DISMISSED_KEY = 'zahed_fcm_prompt_dismissed_v1';

export type FcmPlatform = 'android' | 'ios' | 'desktop' | 'web';

export interface ForegroundFcmMessage {
  id: string;
  title: string;
  body: string;
  url: string;
  prayerKey?: string;
  receivedAt: number;
}

export interface FcmSyncResult {
  ok: boolean;
  permission: NotificationPermission | 'unsupported';
  token: string | null;
  savedToCloud: boolean;
  transport: 'fcm' | 'web_push' | 'none';
  reason?:
    | 'synced_to_cloud'
    | 'granted_local_only'
    | 'permission_denied'
    | 'unsupported'
    | 'token_error';
}

let cachedMessagingPromise: Promise<Messaging | null> | null = null;

export function getFcmVapidKey(): string {
  const raw = (import.meta.env.VITE_FIREBASE_VAPID_KEY as string | undefined) || '';
  return raw.trim();
}

export function isFcmPromptDismissed(): boolean {
  try {
    return localStorage.getItem(STORAGE_FCM_PROMPT_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function setFcmPromptDismissed(dismissed: boolean): void {
  try {
    if (dismissed) {
      localStorage.setItem(STORAGE_FCM_PROMPT_DISMISSED_KEY, '1');
    } else {
      localStorage.removeItem(STORAGE_FCM_PROMPT_DISMISSED_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getCachedFcmToken(): string | null {
  try {
    const val = localStorage.getItem(STORAGE_FCM_TOKEN_KEY);
    return val && val.trim().length >= 20 ? val.trim() : null;
  } catch {
    return null;
  }
}

function detectPlatform(): FcmPlatform {
  if (typeof navigator === 'undefined') return 'web';
  const ua = navigator.userAgent.toLowerCase();
  if (/android/.test(ua)) return 'android';
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/windows|macintosh|linux/.test(ua)) return 'desktop';
  return 'web';
}

function buildShortUserAgent(): string {
  if (typeof navigator === 'undefined') return 'unknown';
  return (navigator.userAgent || 'unknown').slice(0, 120);
}

async function hashTokenHex(input: string): Promise<string> {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(input);
      const digest = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // fallback below
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (ch + i), 0x01000193) >>> 0;
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}

async function buildFcmDocId(uid: string, token: string): Promise<string> {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 28) || 'usr';
  const hex = await hashTokenHex(token);
  return `fcm_${safeUid}_${hex.slice(0, 24)}`;
}

async function getSafeMessaging(): Promise<Messaging | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('Notification' in window)) {
    return null;
  }
  if (!cachedMessagingPromise) {
    cachedMessagingPromise = (async () => {
      try {
        const supported = await isSupported();
        if (!supported) return null;
        return getMessaging(firebaseApp);
      } catch {
        return null;
      }
    })();
  }
  return cachedMessagingPromise;
}

async function ensureFcmServiceWorkerRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return null;
  try {
    const rawBase = import.meta.env.BASE_URL || '/';
    const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    const reg = await navigator.serviceWorker.register(`${base}firebase-messaging-sw.js`, {
      scope: `${base}firebase-cloud-messaging-push-scope`,
    });
    if (reg.installing) {
      await new Promise<void>((resolve) => {
        const worker = reg.installing;
        if (!worker) {
          resolve();
          return;
        }
        const timer = window.setTimeout(resolve, 3500);
        worker.addEventListener('statechange', () => {
          if (worker.state === 'activated' || worker.state === 'redundant') {
            window.clearTimeout(timer);
            resolve();
          }
        });
      });
    }
    return reg;
  } catch {
    return null;
  }
}

export async function saveFcmTokenToFirestore(
  rawToken: string,
  locale: string
): Promise<{ savedToCloud: boolean; docId?: string }> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.uid || !currentUser.emailVerified) {
    return { savedToCloud: false };
  }

  const token = rawToken.trim().slice(0, 512);
  if (token.length < 20) {
    return { savedToCloud: false };
  }

  const safeLocale = (locale || 'ar').trim().slice(0, 10) || 'ar';
  const platform = detectPlatform();
  const userAgentShort = buildShortUserAgent();
  const syncSignature = `${currentUser.uid}:${token}:${safeLocale}:${platform}`;

  try {
    if (sessionStorage.getItem(STORAGE_FCM_SYNCED_SIG_KEY) === syncSignature) {
      return { savedToCloud: true };
    }
  } catch {
    // ignore sessionStorage restrictions
  }

  const docId = await buildFcmDocId(currentUser.uid, token);
  const path = `fcm_tokens/${docId}`;
  const docRef = doc(db, 'fcm_tokens', docId);

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      const existingData = existingSnap.data();
      if (
        existingData.token !== token ||
        existingData.locale !== safeLocale ||
        existingData.platform !== platform
      ) {
        await updateDoc(docRef, {
          token,
          platform,
          locale: safeLocale,
          userAgentShort,
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      await setDoc(docRef, {
        id: docId,
        userId: currentUser.uid,
        token,
        platform,
        locale: safeLocale,
        userAgentShort,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    try {
      sessionStorage.setItem(STORAGE_FCM_SYNCED_SIG_KEY, syncSignature);
    } catch {
      // ignore
    }
    return { savedToCloud: true, docId };
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.WRITE, path);
    } catch {
      // Structured Firestore error logged cleanly without crashing UI
    }
    return { savedToCloud: false };
  }
}

/**
 * Registers device with our built-in RFC 8291 W3C Web Push (VAPID) server engine —
 * works out-of-the-box on Android Chrome, Desktop, and iOS 16.4+ PWA WITHOUT needing
 * a paid/upgraded Firebase Blaze Web Push certificate.
 */
async function registerStandardWebPushFallback(locale: string): Promise<FcmSyncResult> {
  const ensured = await ensureActiveWebPushSubscription();
  if (!ensured.ok || !ensured.subscription) {
    return {
      ok: false,
      permission: 'Notification' in window ? Notification.permission : 'unsupported',
      token: null,
      savedToCloud: false,
      transport: 'none',
      reason:
        ensured.reason === 'permission_denied'
          ? 'permission_denied'
          : ensured.reason === 'unsupported'
            ? 'unsupported'
            : 'token_error',
    };
  }

  const subJson = ensured.subscription.toJSON();
  try {
    await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscription: subJson }),
    });
  } catch {
    // Non-fatal if temporarily offline
  }

  const endpointToken = (subJson.endpoint || '').trim().slice(0, 512);
  if (endpointToken.length >= 20) {
    try {
      localStorage.setItem(STORAGE_FCM_TOKEN_KEY, endpointToken);
    } catch {
      // ignore
    }
    const syncRes = await saveFcmTokenToFirestore(endpointToken, locale);
    return {
      ok: true,
      permission: 'granted',
      token: endpointToken,
      savedToCloud: syncRes.savedToCloud,
      transport: 'web_push',
      reason: syncRes.savedToCloud ? 'synced_to_cloud' : 'granted_local_only',
    };
  }

  return {
    ok: true,
    permission: 'granted',
    token: null,
    savedToCloud: false,
    transport: 'web_push',
    reason: 'granted_local_only',
  };
}

/**
 * Invoked ONLY from an explicit user click/tap.
 * Uses Firebase FCM when `VITE_FIREBASE_VAPID_KEY` is provided, and seamlessly activates
 * our built-in W3C Web Push (RFC 8291 VAPID) engine automatically on AI Studio Starter projects.
 */
export async function requestFcmPermissionAndSyncToken(locale: string): Promise<FcmSyncResult> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return {
      ok: false,
      permission: 'unsupported',
      token: null,
      savedToCloud: false,
      transport: 'none',
      reason: 'unsupported',
    };
  }

  let permission: NotificationPermission = Notification.permission;
  if (permission === 'default') {
    try {
      permission = await Notification.requestPermission();
    } catch {
      permission = 'denied';
    }
  }

  if (permission !== 'granted') {
    return {
      ok: false,
      permission,
      token: null,
      savedToCloud: false,
      transport: 'none',
      reason: 'permission_denied',
    };
  }

  // Always activate our built-in W3C Web Push (VAPID) channel first so closed-app alerts work immediately
  const webPushResult = await registerStandardWebPushFallback(locale);

  const vapidKey = getFcmVapidKey();
  if (!vapidKey) {
    return webPushResult;
  }

  // If custom Firebase FCM VAPID key is ALSO configured, upgrade to FCM token cleanly
  const swReg = await ensureFcmServiceWorkerRegistration();
  const messaging = await getSafeMessaging();
  if (!messaging) {
    return webPushResult;
  }

  try {
    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: swReg || undefined,
    });
    if (!token) {
      return webPushResult;
    }

    try {
      localStorage.setItem(STORAGE_FCM_TOKEN_KEY, token);
    } catch {
      // ignore
    }

    const syncRes = await saveFcmTokenToFirestore(token, locale);
    return {
      ok: true,
      permission,
      token,
      savedToCloud: syncRes.savedToCloud,
      transport: 'fcm',
      reason: syncRes.savedToCloud ? 'synced_to_cloud' : 'granted_local_only',
    };
  } catch {
    return webPushResult;
  }
}

/**
 * Silent sync helper called after user signs in if Notification permission is already granted.
 * Refreshes/upserts the device token in Firestore `fcm_tokens` automatically.
 */
export async function syncExistingFcmTokenIfGranted(locale: string): Promise<void> {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.uid || !currentUser.emailVerified) return;

  const vapidKey = getFcmVapidKey();
  if (!vapidKey) {
    const ensured = await ensureActiveWebPushSubscription();
    const endpoint = ensured.subscription?.endpoint?.trim().slice(0, 512) || getCachedFcmToken();
    if (endpoint && endpoint.length >= 20) {
      await saveFcmTokenToFirestore(endpoint, locale);
    }
    return;
  }

  const messaging = await getSafeMessaging();
  if (!messaging) return;

  try {
    const swReg = await ensureFcmServiceWorkerRegistration();
    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: swReg || undefined,
    });
    if (token) {
      try {
        localStorage.setItem(STORAGE_FCM_TOKEN_KEY, token);
      } catch {
        // ignore
      }
      await saveFcmTokenToFirestore(token, locale);
    }
  } catch {
    // Non-blocking silent refresh
  }
}

/**
 * Subscribes to BOTH foreground FCM messages (`onMessage`) AND Service Worker Web Push
 * messages (`ZAHED_PUSH_RECEIVED`) so an accessible in-app Toast appears for every alert.
 */
export function subscribeForegroundFcmMessages(
  onReceive: (msg: ForegroundFcmMessage) => void
): () => void {
  let cancelled = false;
  let unsubscribeFcm: (() => void) | null = null;

  const onSwMessage = (event: MessageEvent) => {
    const data = event.data as {
      type?: string;
      title?: string;
      body?: string;
      url?: string;
      prayerKey?: string;
    } | null;
    if (!data || data.type !== 'ZAHED_PUSH_RECEIVED') return;
    onReceive({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      title: data.title || 'موسوعة الزاهد الإسلامية الشاملة',
      body: data.body || 'تنبيه جديد من موسوعة الزاهد الإسلامية',
      url: data.url || '',
      prayerKey: data.prayerKey || undefined,
      receivedAt: Date.now(),
    });
  };

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', onSwMessage);
  }

  void getSafeMessaging().then((messaging) => {
    if (cancelled || !messaging) return;
    try {
      unsubscribeFcm = onMessage(messaging, (payload: MessagePayload) => {
        const title =
          payload.notification?.title ||
          payload.data?.title ||
          'موسوعة الزاهد الإسلامية الشاملة';
        const body =
          payload.notification?.body ||
          payload.data?.body ||
          'تنبيه جديد من موسوعة الزاهد الإسلامية';
        const url = payload.data?.url || payload.fcmOptions?.link || '';
        const prayerKey = payload.data?.prayerKey || undefined;
        onReceive({
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          title,
          body,
          url,
          prayerKey,
          receivedAt: Date.now(),
        });
      });
    } catch {
      // ignore if browser blocks messaging channel
    }
  });

  return () => {
    cancelled = true;
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.removeEventListener('message', onSwMessage);
    }
    if (unsubscribeFcm) {
      unsubscribeFcm();
      unsubscribeFcm = null;
    }
  };
}
