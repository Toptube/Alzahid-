/**
 * Lightweight Firebase config & lazy dynamic loader (~1.2 KB).
 * Prevents `vendor-firebase` (710 KB raw / 211 KB gzip) from downloading during initial guest page paint.
 * Firebase SDK is loaded on-demand when the user signs in, visits /account or /admin,
 * triggers cloud features, or returns with an existing auth session.
 */

import firebaseConfig from '../../firebase-applet-config.json';

export const SUPER_ADMIN_EMAILS = [
  'hmb.top.tube@gmail.com',
  'sambasuony@gmail.com',
] as const;

export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
export const FIREBASE_API_KEY = firebaseConfig.apiKey;
export const FIREBASE_STORAGE_BUCKET = firebaseConfig.storageBucket;
export const FIREBASE_DATABASE_ID = firebaseConfig.firestoreDatabaseId;

export const AUTH_HINT_FLAG_KEY = 'zahed_auth_hint';
export const HAD_AUTH_SESSION_FLAG_KEY = 'zahed_had_auth_session_v1';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export function isBootstrappedSuperAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return (SUPER_ADMIN_EMAILS as readonly string[]).includes(email.trim().toLowerCase());
}

/**
 * Returns true ONLY when the user landed directly on a route that explicitly
 * requires Firebase Auth right away (/account, /admin, or email/OAuth action callbacks).
 */
export function isImmediateAuthRoute(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const p = window.location.pathname || '';
    const s = window.location.search || '';
    return (
      p.startsWith('/account') ||
      p.startsWith('/admin') ||
      s.includes('native_auth=') ||
      s.includes('mode=verifyEmail') ||
      s.includes('mode=resetPassword')
    );
  } catch {
    return false;
  }
}

/**
 * Lightweight localStorage-only check for whether this browser has a saved signed-in hint.
 * Never imports or initializes the Firebase SDK.
 */
export function hasAuthSessionHint(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (
      window.localStorage.getItem(AUTH_HINT_FLAG_KEY) === '1' ||
      window.localStorage.getItem(HAD_AUTH_SESSION_FLAG_KEY) === '1'
    ) {
      return true;
    }
    const persistenceKey = `firebase:authUser:${FIREBASE_API_KEY}:[DEFAULT]`;
    if (window.localStorage.getItem(persistenceKey)) {
      return true;
    }
  } catch {
    // ignore storage restrictions
  }
  return false;
}

/**
 * Fast synchronous check to determine if the current browser likely has an active
 * Firebase user session or is landing directly on an auth/admin route.
 */
export function hasPotentialFirebaseSession(): boolean {
  return isImmediateAuthRoute() || hasAuthSessionHint();
}

export function markAuthSessionActive(active: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (active) {
      window.localStorage.setItem(AUTH_HINT_FLAG_KEY, '1');
      window.localStorage.setItem(HAD_AUTH_SESSION_FLAG_KEY, '1');
    } else {
      window.localStorage.removeItem(AUTH_HINT_FLAG_KEY);
      window.localStorage.removeItem(HAD_AUTH_SESSION_FLAG_KEY);
    }
  } catch {
    // ignore
  }
}

let firebaseCorePromise: Promise<typeof import('./firebase')> | null = null;
let firebaseAuthPromise: Promise<typeof import('firebase/auth')> | null = null;
let firebaseFirestorePromise: Promise<typeof import('firebase/firestore')> | null = null;

export function isFirebaseCoreLoaded(): boolean {
  return firebaseCorePromise !== null;
}

export function loadFirebaseCore(): Promise<typeof import('./firebase')> {
  if (!firebaseCorePromise) {
    firebaseCorePromise = import('./firebase');
  }
  return firebaseCorePromise;
}

export function loadFirebaseAuth(): Promise<typeof import('firebase/auth')> {
  if (!firebaseAuthPromise) {
    firebaseAuthPromise = import('firebase/auth');
  }
  return firebaseAuthPromise;
}

export function loadFirebaseFirestore(): Promise<typeof import('firebase/firestore')> {
  if (!firebaseFirestorePromise) {
    firebaseFirestorePromise = import('firebase/firestore');
  }
  return firebaseFirestorePromise;
}
