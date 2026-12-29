import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import type { Timestamp } from 'firebase/firestore';
import {
  FIREBASE_API_KEY,
  hasAuthSessionHint,
  isBootstrappedSuperAdminEmail,
  isFirebaseCoreLoaded,
  isImmediateAuthRoute,
  loadFirebaseAuth,
  loadFirebaseCore,
  loadFirebaseFirestore,
  markAuthSessionActive,
  OperationType,
} from '../lib/firebaseLazy';
import { isNativeAndroidApk, loadNativeAndroidBridge } from '../lib/nativeAndroidRuntime';
import { setGuestAuthSignedIn } from '../lib/guestAuthGate';
import type { CompressedImageResult } from '../lib/imageCompressor';
import type {
  AssignableRole,
  Gender,
  Language,
  ReadingScale,
  ThemeMode,
  UserProfileRecord,
  UserRole,
} from '../types/zahed';

export interface ProfileDetailsPatch {
  displayName: string;
  birthDate?: string;
  gender?: Gender;
  country?: string;
  bio?: string;
  photoURL?: string;
}

interface AuthContextValue {
  authReady: boolean;
  firebaseStatus: 'checking' | 'connected' | 'offline';
  user: User | null;
  profile: UserProfileRecord | null;
  role: UserRole;
  isVerified: boolean;
  isSuperAdmin: boolean;
  isStaff: boolean;
  ensureAuthStarted: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithNativeBridgeCode: (rawCode: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (displayName: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  refreshVerification: () => Promise<boolean>;
  updateUserDisplayName: (displayName: string) => Promise<void>;
  updateUserProfileDetails: (patch: ProfileDetailsPatch) => Promise<void>;
  uploadUserAvatar: (file: File) => Promise<{ url: string; stats: CompressedImageResult }>;
  syncProfilePreferences: (prefs: {
    preferredLang: Language;
    preferredTheme: ThemeMode;
    readingScale: ReadingScale;
  }) => Promise<void>;
  writeAuditLog: (params: {
    action: string;
    targetCollection: string;
    targetId: string;
    summary: string;
  }) => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function formatTs(value: unknown): string {
  if (!value) return new Date().toISOString();
  if (typeof value === 'string') return value;
  const ts = value as Timestamp;
  if (typeof ts.toDate === 'function') {
    return ts.toDate().toISOString();
  }
  return new Date().toISOString();
}

const NATIVE_GOOGLE_AUTH_BRIDGE_ORIGIN = 'https://alzahed.ai.studio';
const NATIVE_AUTH_NONCE_KEY = 'zahed_native_google_nonce_v1';

interface DesktopBridgeWindow extends Window {
  __ZAHED_DESKTOP__?: {
    isDesktopApp?: boolean;
    platform?: string;
    getLocalPort?: () => Promise<number>;
    openExternalAuth?: (url: string) => Promise<boolean>;
    onNativeAuthCallback?: (cb: (callbackUrl: string) => void) => () => void;
  };
}

function getDesktopBridge() {
  if (typeof window === 'undefined') return null;
  const w = window as DesktopBridgeWindow;
  return w.__ZAHED_DESKTOP__?.isDesktopApp ? w.__ZAHED_DESKTOP__ : null;
}

export function isNativeAppShell(): boolean {
  return isNativeAndroidApk() || Boolean(getDesktopBridge());
}

function normalizeEmailInput(raw: string): string {
  return raw
    .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF\s]/g, '')
    .toLowerCase();
}

function createAuthNonce(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID().replace(/-/g, '');
    }
  } catch {
    // ignore
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

interface StoredNonceEntry {
  nonce: string;
  expiresAt: number;
}

function readStoredNonceEntries(): StoredNonceEntry[] {
  try {
    const raw =
      localStorage.getItem(NATIVE_AUTH_NONCE_KEY) ||
      sessionStorage.getItem(NATIVE_AUTH_NONCE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    const now = Date.now();
    if (Array.isArray(parsed)) {
      return (parsed as StoredNonceEntry[]).filter(
        (item) =>
          item &&
          typeof item.nonce === 'string' &&
          typeof item.expiresAt === 'number' &&
          item.expiresAt > now
      );
    }
    const single = parsed as Partial<StoredNonceEntry>;
    if (single?.nonce && typeof single.expiresAt === 'number' && single.expiresAt > now) {
      return [{ nonce: single.nonce, expiresAt: single.expiresAt }];
    }
    return [];
  } catch {
    return [];
  }
}

function savePendingNativeNonce(nonce: string): void {
  try {
    const existing = readStoredNonceEntries().filter((e) => e.nonce !== nonce);
    const next = [...existing.slice(-4), { nonce, expiresAt: Date.now() + 15 * 60 * 1000 }];
    const payload = JSON.stringify(next);
    sessionStorage.setItem(NATIVE_AUTH_NONCE_KEY, payload);
    localStorage.setItem(NATIVE_AUTH_NONCE_KEY, payload);
  } catch {
    // ignore
  }
}

function readAndVerifyNativeNonce(receivedNonce: string): boolean {
  const entries = readStoredNonceEntries();
  return entries.some((e) => e.nonce === receivedNonce);
}

function clearPendingNativeNonce(): void {
  try {
    sessionStorage.removeItem(NATIVE_AUTH_NONCE_KEY);
    localStorage.removeItem(NATIVE_AUTH_NONCE_KEY);
  } catch {
    // ignore
  }
}

let activeNativeCallbackExchange: Promise<boolean> | null = null;
let activeInteractiveNativeSignIn = false;

function extractParamsFromCallbackUrl(rawUrl: string): URLSearchParams {
  const merged = new URLSearchParams();
  const qIdx = rawUrl.indexOf('?');
  const hIdx = rawUrl.indexOf('#');

  if (qIdx >= 0) {
    const qEnd = hIdx > qIdx ? hIdx : rawUrl.length;
    const qParams = new URLSearchParams(rawUrl.slice(qIdx + 1, qEnd));
    qParams.forEach((v, k) => merged.set(k, v));
  }
  if (hIdx >= 0) {
    const hParams = new URLSearchParams(rawUrl.slice(hIdx + 1));
    hParams.forEach((v, k) => {
      if (!merged.has(k)) merged.set(k, v);
    });
  }
  return merged;
}

async function clearStaleFirebaseIndexedDbBestEffort(): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  await new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, 350);
    try {
      const req = indexedDB.deleteDatabase('firebaseLocalStorageDb');
      req.onsuccess = () => {
        window.clearTimeout(timer);
        resolve();
      };
      req.onerror = () => {
        window.clearTimeout(timer);
        resolve();
      };
      req.onblocked = () => {
        window.clearTimeout(timer);
        resolve();
      };
    } catch {
      window.clearTimeout(timer);
      resolve();
    }
  });
}

interface SecureTokenResponse {
  id_token?: string;
  refresh_token?: string;
  expires_in?: string | number;
  user_id?: string;
}

interface AccountLookupUser {
  localId?: string;
  email?: string;
  emailVerified?: boolean;
  displayName?: string;
  photoUrl?: string;
  phoneNumber?: string;
  createdAt?: string | number;
  lastLoginAt?: string | number;
  providerUserInfo?: Array<{
    providerId?: string;
    rawId?: string;
    displayName?: string;
    email?: string;
    phoneNumber?: string;
    photoUrl?: string;
  }>;
}

/**
 * Exchanges an official Firebase Auth refresh token obtained on the authorized web bridge
 * (`https://alzahed.ai.studio`) for a fresh JWT ID token + verified account profile via
 * Google's public `securetoken.googleapis.com` and `identitytoolkit.googleapis.com/v1/accounts:lookup`
 * endpoints (both 100% authorized from `https://localhost` & `http://127.0.0.1`), writes the exact
 * `UserImpl._fromJSON`-validated session into `browserLocalPersistence`, and reloads cleanly.
 */
async function hydrateSessionFromFirebaseRefreshToken(rawToken: string): Promise<void> {
  const cleaned = rawToken.trim().replace(/^ZAHED-AUTH:/i, '').trim();
  if (!cleaned || cleaned.length < 20) {
    const err = new Error('auth/native-bridge-invalid-code') as Error & { code?: string };
    err.code = 'auth/native-bridge-invalid-code';
    throw err;
  }

  let tokenRes: Response;
  try {
    tokenRes = await fetch(
      `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(FIREBASE_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(cleaned)}`,
      }
    );
  } catch {
    const err = new Error('auth/network-request-failed') as Error & { code?: string };
    err.code = 'auth/network-request-failed';
    throw err;
  }

  if (!tokenRes.ok) {
    const err = new Error('auth/native-bridge-invalid-code') as Error & { code?: string };
    err.code = 'auth/native-bridge-invalid-code';
    throw err;
  }

  const tokenData = (await tokenRes.json()) as SecureTokenResponse;
  const idToken = typeof tokenData.id_token === 'string' ? tokenData.id_token : '';
  const nextRefreshToken =
    typeof tokenData.refresh_token === 'string' && tokenData.refresh_token
      ? tokenData.refresh_token
      : cleaned;
  const expiresInSec = Math.max(60, Number(tokenData.expires_in) || 3600);

  if (!idToken) {
    const err = new Error('auth/native-session-exchange-failed') as Error & { code?: string };
    err.code = 'auth/native-session-exchange-failed';
    throw err;
  }

  let lookupRes: Response;
  try {
    lookupRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
  } catch {
    const err = new Error('auth/network-request-failed') as Error & { code?: string };
    err.code = 'auth/network-request-failed';
    throw err;
  }

  if (!lookupRes.ok) {
    const err = new Error('auth/native-session-exchange-failed') as Error & { code?: string };
    err.code = 'auth/native-session-exchange-failed';
    throw err;
  }

  const lookupJson = (await lookupRes.json()) as { users?: AccountLookupUser[] };
  const coreAccount = lookupJson.users?.[0];
  const uid = String(coreAccount?.localId || tokenData.user_id || '').trim();
  if (!uid) {
    const err = new Error('auth/native-session-exchange-failed') as Error & { code?: string };
    err.code = 'auth/native-session-exchange-failed';
    throw err;
  }

  const providerData = Array.isArray(coreAccount?.providerUserInfo)
    ? coreAccount.providerUserInfo.map((p) => ({
        providerId: String(p.providerId || 'google.com'),
        uid: String(p.rawId || uid),
        displayName: p.displayName ? String(p.displayName) : null,
        email: p.email ? String(p.email) : null,
        phoneNumber: p.phoneNumber ? String(p.phoneNumber) : null,
        photoURL: p.photoUrl ? String(p.photoUrl) : null,
      }))
    : [];

  const userJson: Record<string, unknown> = {
    uid,
    emailVerified: Boolean(coreAccount?.emailVerified),
    isAnonymous: false,
    providerData,
    stsTokenManager: {
      refreshToken: nextRefreshToken,
      accessToken: idToken,
      expirationTime: Date.now() + expiresInSec * 1000,
    },
    apiKey: FIREBASE_API_KEY,
    appName: '[DEFAULT]',
  };

  if (coreAccount?.email) userJson.email = String(coreAccount.email);
  if (coreAccount?.displayName) userJson.displayName = String(coreAccount.displayName);
  if (coreAccount?.photoUrl) userJson.photoURL = String(coreAccount.photoUrl);
  if (coreAccount?.phoneNumber) userJson.phoneNumber = String(coreAccount.phoneNumber);
  if (coreAccount?.createdAt !== undefined && coreAccount?.createdAt !== null) {
    userJson.createdAt = String(coreAccount.createdAt);
  }
  if (coreAccount?.lastLoginAt !== undefined && coreAccount?.lastLoginAt !== null) {
    userJson.lastLoginAt = String(coreAccount.lastLoginAt);
  }

  const persistenceKey = `firebase:authUser:${FIREBASE_API_KEY}:[DEFAULT]`;
  localStorage.setItem(persistenceKey, JSON.stringify(userJson));
  clearPendingNativeNonce();
  await clearStaleFirebaseIndexedDbBestEffort();

  // Clean reload lets Firebase Auth & Firestore both boot cleanly with the verified JWT session
  window.location.reload();
}

async function completeNativeGoogleCallbackUrl(rawUrl: string): Promise<boolean> {
  if (
    !rawUrl ||
    (!rawUrl.includes('auth-callback') && !rawUrl.includes('__native_auth_callback'))
  ) {
    return false;
  }

  // Single-flight mutex prevents appUrlOpen + appStateChange + polling from racing on the same nonce!
  if (activeNativeCallbackExchange) {
    return activeNativeCallbackExchange;
  }

  const run = async (): Promise<boolean> => {
    const params = extractParamsFromCallbackUrl(rawUrl);
    const errorParam = params.get('error');
    if (errorParam) {
      clearPendingNativeNonce();
      const err = new Error(errorParam) as Error & { code?: string };
      err.code = errorParam;
      throw err;
    }

    const refreshToken = params.get('rt') || params.get('refresh_token') || '';
    const accessToken = params.get('at') || params.get('access_token') || '';
    const idToken = params.get('it') || params.get('id_token') || '';
    const nonce = params.get('n') || params.get('nonce') || '';

    if (!refreshToken && !accessToken && !idToken) {
      return false;
    }

    if (nonce && !readAndVerifyNativeNonce(nonce)) {
      const { auth } = await loadFirebaseCore();
      if (auth.currentUser) {
        clearPendingNativeNonce();
        return true;
      }
      clearPendingNativeNonce();
      const err = new Error('auth/native-nonce-mismatch') as Error & { code?: string };
      err.code = 'auth/native-nonce-mismatch';
      throw err;
    }

    // Primary path (v2.10+): Official Firebase Refresh Token Session Hydration (0 nonce/domain/scope failures!)
    if (refreshToken) {
      markAuthSessionActive(true);
      await hydrateSessionFromFirebaseRefreshToken(refreshToken);
      clearPendingNativeNonce();
      return true;
    }

    clearPendingNativeNonce();

    // Legacy fallback if an older cached bridge page returned OAuth tokens
    const [{ auth }, { GoogleAuthProvider, signInWithCredential }] = await Promise.all([
      loadFirebaseCore(),
      loadFirebaseAuth(),
    ]);
    let lastErr: unknown = null;
    if (accessToken) {
      try {
        const accessCred = GoogleAuthProvider.credential(null, accessToken);
        await signInWithCredential(auth, accessCred);
        markAuthSessionActive(true);
        return true;
      } catch (err) {
        lastErr = err;
      }
    }

    if (idToken) {
      try {
        const idCred = GoogleAuthProvider.credential(idToken);
        await signInWithCredential(auth, idCred);
        markAuthSessionActive(true);
        return true;
      } catch (err) {
        lastErr = err;
      }
    }

    if (lastErr) throw lastErr;
    return false;
  };

  activeNativeCallbackExchange = run().finally(() => {
    activeNativeCallbackExchange = null;
  });

  return activeNativeCallbackExchange;
}

export function mapAuthErrorMessage(error: unknown, lang: Language): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: string }).code || '')
      : '';

  if (lang === 'ar') {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'البريد الإلكتروني أو كلمة المرور غير صحيحة. إذا كنت قد سجّلت مسبقاً بحساب جوجل، اضغط على «المتابعة بحساب جوجل» أو اختر «نسيت كلمة المرور» لتعيين كلمة مرور جديدة.';
      case 'auth/email-already-in-use':
        return 'هذا البريد الإلكتروني مسجّل بالفعل. يمكنك تسجيل الدخول بحساب جوجل أو استعادة كلمة المرور.';
      case 'auth/weak-password':
        return 'كلمة المرور ضعيفة؛ يرجى اختيار ٦ أحرف على الأقل.';
      case 'auth/invalid-email':
        return 'صيغة البريد الإلكتروني غير صحيحة. يرجى التأكد من عدم وجود مسافات أو أحرف غير صالحة.';
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return 'تم إغلاق نافذة تسجيل الدخول بحساب جوجل قبل إتمام العملية.';
      case 'auth/popup-blocked':
        return 'المتصفح منع النافذة المنبثقة. يرجى السماح بالنوافذ المنبثقة والمحاولة مجدداً.';
      case 'auth/unauthorized-domain':
        return 'يتطلب الدخول بحساب جوجل إتمام التحقق عبر المتصفح الآمن. يرجى تحديث التطبيق أو المحاولة مجدداً.';
      case 'auth/account-exists-with-different-credential':
        return 'يوجد حساب مسجّل بهذا البريد بطريقة دخول أخرى. يرجى الدخول بحساب جوجل أو استعادة كلمة المرور.';
      case 'auth/network-request-failed':
        return 'تعذّر الاتصال بالإنترنت. يرجى التحقق من الشبكة والمحاولة مرة أخرى.';
      case 'auth/user-disabled':
        return 'تم إيقاف هذا الحساب مؤقتاً. يرجى التواصل مع الإدارة.';
      case 'auth/too-many-requests':
        return 'محاولات كثيرة متتالية؛ يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.';
      case 'auth/operation-not-allowed':
        return 'طريقة الدخول هذه غير مفعّلة حالياً. يمكنك الدخول بحساب جوجل مباشرة.';
      case 'auth/native-auth-cancelled':
        return 'لم يكتمل تسجيل الدخول عبر المتصفح. يمكنك الضغط مجدداً لإتمام الدخول بحساب جوجل.';
      case 'auth/native-nonce-mismatch':
        return 'انتهت مهلة جلسة التحقق. يرجى الضغط على «المتابعة بحساب جوجل» مجدداً.';
      case 'auth/native-bridge-invalid-code':
        return 'رمز الدخول السريع غير صالح أو منتهي الصلاحية. يرجى نسخه مرة أخرى من المتصفح.';
      case 'auth/native-session-exchange-failed':
        return 'تعذّر إتمام ربط الجلسة مع الخادم. يرجى التأكد من الاتصال بالإنترنت والمحاولة مجدداً.';
      default:
        return 'تعذّر إتمام تسجيل الدخول حالياً. يرجى التحقق من الاتصال والمحاولة مجدداً.';
    }
  }

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. If you originally signed up with Google, tap "Continue with Google" or use "Reset Password" to set a password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in with Google or resetting your password.';
    case 'auth/weak-password':
      return 'Password is too weak. Please choose at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address without spaces.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in popup. Please allow popups and try again.';
    case 'auth/unauthorized-domain':
      return 'Google sign-in requires completing verification in the secure browser. Please try again.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is currently unavailable. Please continue with Google.';
    case 'auth/native-auth-cancelled':
      return 'Browser sign-in was not completed. Please try again.';
    case 'auth/native-nonce-mismatch':
      return 'Verification session expired. Please tap "Continue with Google" again.';
    case 'auth/native-bridge-invalid-code':
      return 'The quick sign-in code is invalid or expired. Please copy it again from your browser.';
    case 'auth/native-session-exchange-failed':
      return 'Could not link your session with the server. Please check your internet connection and try again.';
    default:
      return 'Could not complete sign-in right now. Please check your connection and try again.';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const immediateAuth = useMemo(() => isImmediateAuthRoute(), []);
  const [authReady, setAuthReady] = useState(!immediateAuth);
  const [firebaseStatus, setFirebaseStatus] = useState<'checking' | 'connected' | 'offline'>(
    immediateAuth ? 'checking' : 'connected'
  );
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [role, setRole] = useState<UserRole>('guest');
  const authUnsubRef = useRef<(() => void) | null>(null);
  const authBootPromiseRef = useRef<Promise<void> | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (authUnsubRef.current) {
        try {
          authUnsubRef.current();
        } catch {
          // ignore
        }
        authUnsubRef.current = null;
      }
    };
  }, []);

  const hydrateMemberData = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified) {
      setRole('member');
      setProfile({
        uid: firebaseUser.uid,
        displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Member',
        email: firebaseUser.email || '',
        photoURL: firebaseUser.photoURL || undefined,
        preferredLang: (localStorage.getItem('zahed_lang') === 'en' ? 'en' : 'ar') as Language,
        preferredTheme: (localStorage.getItem('zahed_theme_v3') === 'light' ? 'light' : 'dark') as ThemeMode,
        readingScale: (
          localStorage.getItem('zahed_reading_scale') === 'senior'
            ? 'senior'
            : localStorage.getItem('zahed_reading_scale') === 'large'
              ? 'large'
              : 'normal'
        ) as ReadingScale,
      });
      return;
    }

    const [{ db, handleFirestoreError }, { doc, getDoc, serverTimestamp, setDoc }] =
      await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);

    // 1. Resolve RBAC role
    let resolvedRole: AssignableRole = 'member';
    if (isBootstrappedSuperAdminEmail(firebaseUser.email)) {
      resolvedRole = 'super_admin';
    } else {
      const rolePath = `roles/${firebaseUser.uid}`;
      try {
        const roleSnap = await getDoc(doc(db, 'roles', firebaseUser.uid));
        if (roleSnap.exists()) {
          const data = roleSnap.data();
          if (
            data.role === 'super_admin' ||
            data.role === 'editor' ||
            data.role === 'reviewer' ||
            data.role === 'moderator' ||
            data.role === 'member'
          ) {
            resolvedRole = data.role;
          }
        }
      } catch (err) {
        console.warn('Role lookup fallback to member:', rolePath, err);
      }
    }
    setRole(resolvedRole);

    // 2. Load or bootstrap private user profile
    const userPath = `users/${firebaseUser.uid}`;
    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const d = userSnap.data();
        setProfile({
          uid: firebaseUser.uid,
          displayName: String(d.displayName || firebaseUser.displayName || 'Member'),
          email: String(d.email || firebaseUser.email || ''),
          photoURL: d.photoURL ? String(d.photoURL) : undefined,
          birthDate: d.birthDate ? String(d.birthDate) : undefined,
          gender:
            d.gender === 'male' || d.gender === 'female' || d.gender === 'prefer_not_to_say'
              ? d.gender
              : undefined,
          country: d.country ? String(d.country) : undefined,
          bio: d.bio ? String(d.bio) : undefined,
          preferredLang: d.preferredLang === 'en' ? 'en' : 'ar',
          preferredTheme: d.preferredTheme === 'light' ? 'light' : 'dark',
          readingScale:
            d.readingScale === 'senior'
              ? 'senior'
              : d.readingScale === 'large'
                ? 'large'
                : 'normal',
          createdAt: formatTs(d.createdAt),
          updatedAt: formatTs(d.updatedAt),
        });
      } else {
        const preferredLang: Language =
          localStorage.getItem('zahed_lang') === 'en' ? 'en' : 'ar';
        const preferredTheme: ThemeMode =
          localStorage.getItem('zahed_theme_v3') === 'light' ? 'light' : 'dark';
        const rawScale = localStorage.getItem('zahed_reading_scale');
        const readingScale: ReadingScale =
          rawScale === 'senior' ? 'senior' : rawScale === 'large' ? 'large' : 'normal';
        const safeName = (
          firebaseUser.displayName ||
          firebaseUser.email?.split('@')[0] ||
          'Member'
        )
          .trim()
          .slice(0, 100);

        const payload: Record<string, unknown> = {
          uid: firebaseUser.uid,
          displayName: safeName,
          email: (firebaseUser.email || '').trim().toLowerCase().slice(0, 254),
          preferredLang,
          preferredTheme,
          readingScale,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (firebaseUser.photoURL) {
          payload.photoURL = firebaseUser.photoURL.slice(0, 500);
        }

        await setDoc(userRef, payload);
        setProfile({
          uid: firebaseUser.uid,
          displayName: safeName,
          email: (firebaseUser.email || '').trim().toLowerCase(),
          photoURL: firebaseUser.photoURL || undefined,
          preferredLang,
          preferredTheme,
          readingScale,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, userPath);
    }
  }, []);

  const ensureAuthStarted = useCallback(async () => {
    if (authBootPromiseRef.current) {
      await authBootPromiseRef.current;
      return;
    }
    const boot = (async () => {
      const [{ auth, testFirestoreConnection }, { onAuthStateChanged }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseAuth()]);

      void testFirestoreConnection().then((status) => {
        if (mountedRef.current) setFirebaseStatus(status);
      });

      await new Promise<void>((resolveInitial) => {
        let resolved = false;
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
          if (!mountedRef.current) return;
          setUser(firebaseUser);
          setGuestAuthSignedIn(Boolean(firebaseUser));
          if (firebaseUser) {
            markAuthSessionActive(true);
            try {
              await hydrateMemberData(firebaseUser);
            } catch (err) {
              console.error('Error hydrating member data:', err);
            }
          } else {
            markAuthSessionActive(false);
            setProfile(null);
            setRole('guest');
          }
          setAuthReady(true);
          if (!resolved) {
            resolved = true;
            resolveInitial();
          }
        });
        authUnsubRef.current = unsubscribe;
      });
    })();
    authBootPromiseRef.current = boot;
    await boot;
  }, [hydrateMemberData]);

  useEffect(() => {
    let idleTimer: number | null = null;
    let idleCallbackId: number | null = null;
    let loadHandler: (() => void) | null = null;

    // 1. Immediate init ONLY on explicit auth/admin routes (/account, /admin, OAuth/email callbacks).
    // 2. For returning users on Home/content routes, NEVER load Firebase during initial paint/LCP:
    //    wait until window load + >=2.5s idle before dynamically importing the SDK & attaching onAuthStateChanged.
    if (isImmediateAuthRoute()) {
      void ensureAuthStarted();
    } else if (hasAuthSessionHint()) {
      const scheduleAfterIdle = () => {
        if (!mountedRef.current || idleTimer !== null) return;
        idleTimer = window.setTimeout(() => {
          idleTimer = null;
          if (!mountedRef.current) return;
          const ric = (
            window as unknown as {
              requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
            }
          ).requestIdleCallback;
          if (typeof ric === 'function') {
            idleCallbackId = ric(
              () => {
                idleCallbackId = null;
                if (mountedRef.current) void ensureAuthStarted();
              },
              { timeout: 2500 }
            );
          } else {
            void ensureAuthStarted();
          }
        }, 2500);
      };

      if (document.readyState === 'complete') {
        scheduleAfterIdle();
      } else {
        loadHandler = () => {
          scheduleAfterIdle();
        };
        window.addEventListener('load', loadHandler, { once: true });
      }
    }

    // Handle any pending or late-arriving Android deep-link Google OAuth callback ONLY inside native Android APK
    const nativeCleanups: Array<() => void> = [];
    if (isNativeAndroidApk()) {
      void loadNativeAndroidBridge().then((bridge) => {
        if (!bridge || !mountedRef.current) return;
        const checkPendingAndroidAuth = (explicitUrl?: string) => {
          if (activeInteractiveNativeSignIn) return;
          const loader = explicitUrl
            ? Promise.resolve(explicitUrl)
            : bridge.consumePendingNativeAuthCallback();
          void loader
            .then((url) => {
              if (!url || activeInteractiveNativeSignIn) return false;
              if (explicitUrl) {
                void bridge.consumePendingNativeAuthCallback().catch(() => '');
              }
              return completeNativeGoogleCallbackUrl(url);
            })
            .catch(() => {
              // ignore stale callbacks outside active sign-in
            });
        };

        checkPendingAndroidAuth();

        void bridge
          .addNativeAuthCallbackListener((url) => {
            if (!activeInteractiveNativeSignIn && url.startsWith('alzahid://auth-callback')) {
              checkPendingAndroidAuth(url);
            }
          })
          .then((unsubNative) => {
            nativeCleanups.push(unsubNative);
          });

        void import('@capacitor/app')
          .then(async ({ App }) => {
            const urlHandle = await App.addListener('appUrlOpen', ({ url }) => {
              if (!activeInteractiveNativeSignIn && url && url.startsWith('alzahid://auth-callback')) {
                checkPendingAndroidAuth(url);
              }
            });
            const stateHandle = await App.addListener('appStateChange', ({ isActive }) => {
              if (isActive && !activeInteractiveNativeSignIn) {
                checkPendingAndroidAuth();
              }
            });
            nativeCleanups.push(() => {
              void urlHandle.remove();
              void stateHandle.remove();
            });
          })
          .catch(() => {
            // ignore if Capacitor App plugin is unavailable
          });
      });
    }

    return () => {
      if (loadHandler) {
        window.removeEventListener('load', loadHandler);
      }
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
      }
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (idleCallbackId !== null && typeof cic === 'function') {
        cic(idleCallbackId);
      }
      for (const fn of nativeCleanups) {
        try {
          fn();
        } catch {
          // ignore
        }
      }
    };
  }, [ensureAuthStarted]);

  useEffect(() => {
    if (firebaseStatus !== 'offline') return;
    const handleOnline = () => {
      if (!isFirebaseCoreLoaded()) return;
      void loadFirebaseCore()
        .then(({ testFirestoreConnection }) => testFirestoreConnection())
        .then((status) => {
          if (mountedRef.current) setFirebaseStatus(status);
        })
        .catch(() => {
          // keep offline status if server is still unreachable
        });
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [firebaseStatus]);

  const signInWithGoogle = useCallback(async () => {
    await ensureAuthStarted();

    // 1. Native Android APK: run real Google OAuth in user's browser -> return verified Firebase refresh token via alzahid://auth-callback
    if (isNativeAndroidApk()) {
      const bridge = await loadNativeAndroidBridge();
      if (!bridge) {
        const err = new Error('auth/popup-blocked') as Error & { code?: string };
        err.code = 'auth/popup-blocked';
        throw err;
      }
      await bridge.consumePendingNativeAuthCallback().catch(() => '');

      const nonce = createAuthNonce();
      savePendingNativeNonce(nonce);
      const bridgeUrl = `${NATIVE_GOOGLE_AUTH_BRIDGE_ORIGIN}/?native_auth=android&nonce=${encodeURIComponent(nonce)}&v=3`;
      const opened = await bridge.openNativeExternalAuthUrl(bridgeUrl);
      if (!opened) {
        clearPendingNativeNonce();
        const err = new Error('auth/popup-blocked') as Error & { code?: string };
        err.code = 'auth/popup-blocked';
        throw err;
      }

      const { auth } = await loadFirebaseCore();
      activeInteractiveNativeSignIn = true;
      try {
        await new Promise<void>((resolve, reject) => {
          let settled = false;
          let checking = false;
          let leftApp = false;
          let resumeGraceTimer: number | null = null;
          const cleanups: Array<() => void> = [];

          const finish = (err?: unknown) => {
            if (settled) return;
            settled = true;
            if (resumeGraceTimer !== null) {
              window.clearTimeout(resumeGraceTimer);
              resumeGraceTimer = null;
            }
            for (const fn of cleanups) {
              try {
                fn();
              } catch {
                // ignore
              }
            }
            if (err) reject(err);
            else resolve();
          };

          const tryConsumeCallback = async (explicitUrl?: string) => {
            if (settled) return;
            if (checking && !explicitUrl) return;
            checking = true;
            try {
              const url = explicitUrl || (await bridge.consumePendingNativeAuthCallback());
              if (!url) return;
              if (explicitUrl) {
                void bridge.consumePendingNativeAuthCallback().catch(() => '');
              }
              if (resumeGraceTimer !== null) {
                window.clearTimeout(resumeGraceTimer);
                resumeGraceTimer = null;
              }
              const handled = await completeNativeGoogleCallbackUrl(url);
              if (handled) finish();
            } catch (err) {
              finish(err);
            } finally {
              checking = false;
            }
          };

          const timeoutId = window.setTimeout(() => {
            const err = new Error('auth/native-auth-cancelled') as Error & { code?: string };
            err.code = 'auth/native-auth-cancelled';
            finish(err);
          }, 5 * 60 * 1000);
          cleanups.push(() => window.clearTimeout(timeoutId));

          const pollId = window.setInterval(() => {
            void tryConsumeCallback();
          }, 500);
          cleanups.push(() => window.clearInterval(pollId));

          void bridge
            .addNativeAuthCallbackListener((url) => {
              if (url.startsWith('alzahid://auth-callback')) {
                void tryConsumeCallback(url);
              }
            })
            .then((unsubNative) => {
              if (settled) unsubNative();
              else cleanups.push(unsubNative);
            });

          void import('@capacitor/app')
            .then(async ({ App }) => {
              if (settled) return;
              const urlHandle = await App.addListener('appUrlOpen', ({ url }) => {
                if (url && url.startsWith('alzahid://auth-callback')) {
                  void tryConsumeCallback(url);
                }
              });
              const stateHandle = await App.addListener('appStateChange', ({ isActive }) => {
                if (!isActive) {
                  leftApp = true;
                  return;
                }
                void tryConsumeCallback();
                const t1 = window.setTimeout(() => void tryConsumeCallback(), 250);
                const t2 = window.setTimeout(() => void tryConsumeCallback(), 900);
                const t3 = window.setTimeout(() => void tryConsumeCallback(), 2000);
                cleanups.push(() => {
                  window.clearTimeout(t1);
                  window.clearTimeout(t2);
                  window.clearTimeout(t3);
                });
                if (leftApp && resumeGraceTimer === null) {
                  resumeGraceTimer = window.setTimeout(() => {
                    if (!settled && !checking && !activeNativeCallbackExchange && !auth.currentUser) {
                      const err = new Error('auth/native-auth-cancelled') as Error & {
                        code?: string;
                      };
                      err.code = 'auth/native-auth-cancelled';
                      finish(err);
                    }
                  }, 7000);
                }
              });
              cleanups.push(() => {
                void urlHandle.remove();
                void stateHandle.remove();
              });
            })
            .catch(() => {
              // Direct plugin event + polling fallback remain active
            });
        });
      } finally {
        activeInteractiveNativeSignIn = false;
      }
      return;
    }

    // 2. Desktop Electron App running on 127.0.0.1
    const desktop = getDesktopBridge();
    if (
      desktop &&
      typeof desktop.getLocalPort === 'function' &&
      typeof desktop.openExternalAuth === 'function' &&
      typeof desktop.onNativeAuthCallback === 'function' &&
      (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')
    ) {
      const port = await desktop.getLocalPort();
      const nonce = createAuthNonce();
      savePendingNativeNonce(nonce);
      const bridgeUrl = `${NATIVE_GOOGLE_AUTH_BRIDGE_ORIGIN}/?native_auth=desktop&port=${encodeURIComponent(String(port))}&nonce=${encodeURIComponent(nonce)}&v=3`;
      await new Promise<void>((resolve, reject) => {
        let settled = false;
        let unsub: (() => void) | null = null;
        const finish = (err?: unknown) => {
          if (settled) return;
          settled = true;
          if (unsub) {
            try {
              unsub();
            } catch {
              // ignore
            }
          }
          window.clearTimeout(timeoutId);
          if (err) reject(err);
          else resolve();
        };

        const timeoutId = window.setTimeout(() => {
          const err = new Error('auth/native-auth-cancelled') as Error & { code?: string };
          err.code = 'auth/native-auth-cancelled';
          finish(err);
        }, 5 * 60 * 1000);

        unsub = desktop.onNativeAuthCallback!((callbackUrl) => {
          void completeNativeGoogleCallbackUrl(callbackUrl)
            .then((ok) => {
              if (ok) finish();
            })
            .catch((err) => finish(err));
        });

        void desktop.openExternalAuth!(bridgeUrl).catch((err) => finish(err));
      });
      return;
    }

    // 3. Standard Web Browser (authorized domains): direct Firebase Google Popup
    const [{ auth, googleProvider }, { signInWithPopup, browserPopupRedirectResolver }] =
      await Promise.all([loadFirebaseCore(), loadFirebaseAuth()]);
    await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
    markAuthSessionActive(true);
  }, [ensureAuthStarted]);

  const signInWithNativeBridgeCode = useCallback(async (rawCode: string) => {
    clearPendingNativeNonce();
    markAuthSessionActive(true);
    await hydrateSessionFromFirebaseRefreshToken(rawCode);
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      await ensureAuthStarted();
      const [{ auth }, { signInWithEmailAndPassword }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseAuth(),
      ]);
      await signInWithEmailAndPassword(auth, normalizeEmailInput(email), password);
      markAuthSessionActive(true);
    },
    [ensureAuthStarted]
  );

  const signUpWithEmail = useCallback(
    async (displayName: string, email: string, password: string) => {
      await ensureAuthStarted();
      const [{ auth }, { createUserWithEmailAndPassword, sendEmailVerification, updateProfile }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseAuth()]);
      const cred = await createUserWithEmailAndPassword(auth, normalizeEmailInput(email), password);
      markAuthSessionActive(true);
      const cleanName = displayName.trim().slice(0, 100);
      if (cleanName) {
        await updateProfile(cred.user, { displayName: cleanName });
      }
      await sendEmailVerification(cred.user);
    },
    [ensureAuthStarted]
  );

  const resetPassword = useCallback(
    async (email: string) => {
      await ensureAuthStarted();
      const [{ auth }, { sendPasswordResetEmail }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseAuth(),
      ]);
      await sendPasswordResetEmail(auth, normalizeEmailInput(email));
    },
    [ensureAuthStarted]
  );

  const resendVerification = useCallback(async () => {
    await ensureAuthStarted();
    const [{ auth }, { sendEmailVerification }] = await Promise.all([
      loadFirebaseCore(),
      loadFirebaseAuth(),
    ]);
    if (!auth.currentUser) return;
    await sendEmailVerification(auth.currentUser);
  }, [ensureAuthStarted]);

  const refreshVerification = useCallback(async () => {
    await ensureAuthStarted();
    const { auth } = await loadFirebaseCore();
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    if (refreshed.emailVerified) {
      setUser(refreshed);
      await hydrateMemberData(refreshed);
      return true;
    }
    return false;
  }, [ensureAuthStarted, hydrateMemberData]);

  const updateUserProfileDetails = useCallback(
    async (patch: ProfileDetailsPatch) => {
      await ensureAuthStarted();
      const [{ auth, db, handleFirestoreError }, { updateProfile }, { doc, serverTimestamp, updateDoc }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseAuth(), loadFirebaseFirestore()]);
      const current = auth.currentUser;
      if (!current) return;
      const cleanName = patch.displayName.trim().slice(0, 100);
      if (!cleanName) return;

      const cleanBirthDate = (patch.birthDate || '').trim().slice(0, 16);
      const cleanCountry = (patch.country || '').trim().slice(0, 80);
      const cleanBio = (patch.bio || '').trim().slice(0, 400);
      const cleanPhoto = patch.photoURL ? patch.photoURL.slice(0, 59500) : undefined;
      const cleanGender: Gender | undefined =
        patch.gender === 'male' ||
        patch.gender === 'female' ||
        patch.gender === 'prefer_not_to_say'
          ? patch.gender
          : undefined;

      await updateProfile(current, {
        displayName: cleanName,
        ...(cleanPhoto && /^https?:\/\//i.test(cleanPhoto) ? { photoURL: cleanPhoto } : {}),
      });

      if (current.emailVerified) {
        const userPath = `users/${current.uid}`;
        const updatePayload: Record<string, unknown> = {
          displayName: cleanName,
          birthDate: cleanBirthDate,
          country: cleanCountry,
          bio: cleanBio,
          updatedAt: serverTimestamp(),
        };
        if (cleanGender) updatePayload.gender = cleanGender;
        if (cleanPhoto !== undefined) updatePayload.photoURL = cleanPhoto;

        try {
          await updateDoc(doc(db, 'users', current.uid), updatePayload);
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, userPath);
        }
      }

      setProfile((prev) =>
        prev
          ? {
              ...prev,
              displayName: cleanName,
              birthDate: cleanBirthDate || undefined,
              gender: cleanGender ?? prev.gender,
              country: cleanCountry || undefined,
              bio: cleanBio || undefined,
              photoURL: cleanPhoto !== undefined ? cleanPhoto : prev.photoURL,
              updatedAt: new Date().toISOString(),
            }
          : prev
      );
    },
    [ensureAuthStarted]
  );

  const uploadUserAvatar = useCallback(
    async (file: File): Promise<{ url: string; stats: CompressedImageResult }> => {
      await ensureAuthStarted();
      const [
        { auth, db, handleFirestoreError },
        { updateProfile },
        { doc, serverTimestamp, updateDoc },
        { compressAndUploadAvatar },
      ] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseAuth(),
        loadFirebaseFirestore(),
        import('../lib/imageCompressor'),
      ]);
      const current = auth.currentUser;
      if (!current) {
        throw new Error('Must be signed in to upload avatar');
      }
      const { url, stats } = await compressAndUploadAvatar(file, current.uid);
      const safeUrl = url.slice(0, 59500);

      if (/^https?:\/\//i.test(safeUrl)) {
        await updateProfile(current, { photoURL: safeUrl });
      }

      if (current.emailVerified) {
        const userPath = `users/${current.uid}`;
        try {
          await updateDoc(doc(db, 'users', current.uid), {
            photoURL: safeUrl,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, userPath);
        }
      }

      setProfile((prev) =>
        prev ? { ...prev, photoURL: safeUrl, updatedAt: new Date().toISOString() } : prev
      );
      return { url: safeUrl, stats };
    },
    [ensureAuthStarted]
  );

  const updateUserDisplayName = useCallback(
    async (displayName: string) => {
      await updateUserProfileDetails({ displayName });
    },
    [updateUserProfileDetails]
  );

  const syncProfilePreferences = useCallback(
    async (prefs: {
      preferredLang: Language;
      preferredTheme: ThemeMode;
      readingScale: ReadingScale;
    }) => {
      if (!user || !user.emailVerified) return;
      const [{ auth, db }, { doc, serverTimestamp, updateDoc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      const current = auth.currentUser;
      if (!current || !current.emailVerified) return;
      const userPath = `users/${current.uid}`;
      try {
        await updateDoc(doc(db, 'users', current.uid), {
          preferredLang: prefs.preferredLang,
          preferredTheme: prefs.preferredTheme,
          readingScale: prefs.readingScale,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        console.warn('Skipping preference cloud sync:', userPath, err);
      }
    },
    [user]
  );

  const writeAuditLog = useCallback(
    async (params: {
      action: string;
      targetCollection: string;
      targetId: string;
      summary: string;
    }) => {
      if (
        role !== 'super_admin' &&
        role !== 'editor' &&
        role !== 'reviewer' &&
        role !== 'moderator'
      ) {
        return;
      }
      const [{ auth, db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
      const current = auth.currentUser;
      if (!current || !current.emailVerified || !current.email) return;

      const logId = `log_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const logPath = `audit_logs/${logId}`;
      try {
        await setDoc(doc(db, 'audit_logs', logId), {
          id: logId,
          actorUid: current.uid,
          actorEmail: current.email.trim().toLowerCase().slice(0, 254),
          actorRole: role,
          action: params.action.slice(0, 80),
          targetCollection: params.targetCollection.slice(0, 64),
          targetId: params.targetId.slice(0, 128),
          summary: params.summary.slice(0, 400),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, logPath);
      }
    },
    [role]
  );

  const signOutUser = useCallback(async () => {
    clearPendingNativeNonce();
    markAuthSessionActive(false);
    setGuestAuthSignedIn(false);
    const [{ auth }, { signOut }] = await Promise.all([loadFirebaseCore(), loadFirebaseAuth()]);
    await signOut(auth);
  }, []);

  const isVerified = Boolean(user?.emailVerified);
  const isSuperAdmin = isVerified && role === 'super_admin';
  const isStaff =
    isVerified &&
    (role === 'super_admin' ||
      role === 'editor' ||
      role === 'reviewer' ||
      role === 'moderator');

  const value = useMemo<AuthContextValue>(
    () => ({
      authReady,
      firebaseStatus,
      user,
      profile,
      role,
      isVerified,
      isSuperAdmin,
      isStaff,
      ensureAuthStarted,
      signInWithGoogle,
      signInWithNativeBridgeCode,
      signInWithEmail,
      signUpWithEmail,
      resetPassword,
      resendVerification,
      refreshVerification,
      updateUserDisplayName,
      updateUserProfileDetails,
      uploadUserAvatar,
      syncProfilePreferences,
      writeAuditLog,
      signOutUser,
    }),
    [
      authReady,
      firebaseStatus,
      user,
      profile,
      role,
      isVerified,
      isSuperAdmin,
      isStaff,
      ensureAuthStarted,
      signInWithGoogle,
      signInWithNativeBridgeCode,
      signInWithEmail,
      signUpWithEmail,
      resetPassword,
      resendVerification,
      refreshVerification,
      updateUserDisplayName,
      updateUserProfileDetails,
      uploadUserAvatar,
      syncProfilePreferences,
      writeAuditLog,
      signOutUser,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
