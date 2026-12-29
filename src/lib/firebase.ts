import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  indexedDBLocalPersistence,
  initializeAuth,
  setPersistence,
  type Auth,
} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  persistentSingleTabManager,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const SUPER_ADMIN_EMAILS = [
  'hmb.top.tube@gmail.com',
  'sambasuony@gmail.com',
] as const;

export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
export const FIREBASE_API_KEY = firebaseConfig.apiKey;
export const FIREBASE_STORAGE_BUCKET = firebaseConfig.storageBucket;

export const firebaseApp = initializeApp(firebaseConfig);
// CRITICAL: Pass firestoreDatabaseId for AI Studio Firestore Enterprise Edition.
// Prioritize IndexedDB disk persistence (multi-tab first, single-tab disk fallback second)
// so offline reads work across app restarts; experimentalForceLongPolling keeps WebChannel
// reliable behind proxies/firewalls/WebViews without interfering with disk cache.
function createPersistentFirestore(): Firestore {
  try {
    return initializeFirestore(
      firebaseApp,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
        experimentalForceLongPolling: true,
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    try {
      return initializeFirestore(
        firebaseApp,
        {
          localCache: persistentLocalCache({
            tabManager: persistentSingleTabManager({ forceOwnership: false }),
          }),
          experimentalForceLongPolling: true,
        },
        firebaseConfig.firestoreDatabaseId
      );
    } catch {
      return getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
    }
  }
}

function createReliableAuth(): Auth {
  try {
    // Do NOT attach popupRedirectResolver eagerly here: on mobile/Safari/preview iframes
    // Firebase proactively opens a cross-origin gapi iframe (/__/auth/iframe) and throws
    // auth/network-request-failed when its 5s ping times out. Instead, pass
    // browserPopupRedirectResolver explicitly only when invoking signInWithPopup/Redirect.
    return initializeAuth(firebaseApp, {
      persistence: [browserLocalPersistence, indexedDBLocalPersistence],
    });
  } catch {
    const fallbackAuth = getAuth(firebaseApp);
    setPersistence(fallbackAuth, browserLocalPersistence).catch(() => {
      // Fallback safely if browser storage is restricted
    });
    return fallbackAuth;
  }
}

export const db = createPersistentFirestore();
export const auth = createReliableAuth();

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let inFlightConnectionTest: Promise<'connected' | 'offline'> | null = null;

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function testFirestoreConnection(): Promise<'connected' | 'offline'> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return 'offline';
  }
  if (inFlightConnectionTest) {
    return inFlightConnectionTest;
  }

  inFlightConnectionTest = (async (): Promise<'connected' | 'offline'> => {
    const backoffDelays = [0, 1500, 3500];
    try {
      for (let attempt = 0; attempt < backoffDelays.length; attempt++) {
        if (backoffDelays[attempt] > 0) {
          await waitMs(backoffDelays[attempt]);
        }
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          return 'offline';
        }
        try {
          await getDocFromServer(doc(db, 'test', 'connection'));
          return 'connected';
        } catch (error) {
          const isOfflineErr =
            error instanceof Error && error.message.includes('the client is offline');
          if (!isOfflineErr) {
            // A missing document or permission notice still means the server responded
            return 'connected';
          }
          if (attempt === backoffDelays.length - 1) {
            if (typeof navigator === 'undefined' || navigator.onLine !== false) {
              console.error('Please check your Firebase configuration.');
            }
            return 'offline';
          }
        }
      }
      return 'offline';
    } finally {
      inFlightConnectionTest = null;
    }
  })();

  return inFlightConnectionTest;
}

export function isBootstrappedSuperAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return (SUPER_ADMIN_EMAILS as readonly string[]).includes(email.trim().toLowerCase());
}
