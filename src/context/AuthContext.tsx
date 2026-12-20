import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isBootstrappedSuperAdminEmail,
  OperationType,
  testFirestoreConnection,
} from '../lib/firebase';
import { compressAndUploadAvatar, type CompressedImageResult } from '../lib/imageCompressor';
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
  signInWithGoogle: () => Promise<void>;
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
        return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
      case 'auth/email-already-in-use':
        return 'هذا البريد الإلكتروني مسجّل بالفعل. يمكنك تسجيل الدخول أو استعادة كلمة المرور.';
      case 'auth/weak-password':
        return 'كلمة المرور ضعيفة؛ يرجى اختيار ٦ أحرف على الأقل.';
      case 'auth/invalid-email':
        return 'صيغة البريد الإلكتروني غير صحيحة.';
      case 'auth/popup-closed-by-user':
        return 'تم إغلاق نافذة تسجيل الدخول بـ Google قبل إتمام العملية.';
      case 'auth/popup-blocked':
        return 'المتصفح منع النافذة المنبثقة. يرجى السماح بالنوافذ المنبثقة لهذا الموقع والمحاولة مجدداً.';
      case 'auth/too-many-requests':
        return 'محاولات كثيرة متتالية؛ يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.';
      case 'auth/operation-not-allowed':
        return 'خيار الدخول بالبريد وكلمة المرور لم يُفعّل بعد من لوحة تحكم Firebase. يمكنك الدخول بحساب Google مباشرة الآن، أو تفعيل Email/Password من Authentication > Sign-in method.';
      default:
        return 'تعذّر إتمام العملية حالياً. يرجى التحقق من الاتصال والمحاولة مجدداً.';
    }
  }

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email address or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in or resetting your password.';
    case 'auth/weak-password':
      return 'Password is too weak. Please choose at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in popup. Please allow popups and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not yet enabled in Firebase Console. You can sign in with Google right now, or enable Email/Password under Authentication > Sign-in method.';
    default:
      return 'Could not complete the request. Please check your connection and try again.';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseStatus, setFirebaseStatus] = useState<'checking' | 'connected' | 'offline'>('checking');
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [role, setRole] = useState<UserRole>('guest');

  // Startup Firestore connection check
  useEffect(() => {
    let active = true;
    testFirestoreConnection().then((status) => {
      if (active) setFirebaseStatus(status);
    });
    return () => {
      active = false;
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
        // A missing role document or strict read simply defaults to member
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

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          await hydrateMemberData(firebaseUser);
        } catch (err) {
          console.error('Error hydrating member data:', err);
        }
      } else {
        setProfile(null);
        setRole('guest');
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [hydrateMemberData]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }, []);

  const signUpWithEmail = useCallback(
    async (displayName: string, email: string, password: string) => {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const cleanName = displayName.trim().slice(0, 100);
      if (cleanName) {
        await updateProfile(cred.user, { displayName: cleanName });
      }
      await sendEmailVerification(cred.user);
    },
    []
  );

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const resendVerification = useCallback(async () => {
    if (!auth.currentUser) return;
    await sendEmailVerification(auth.currentUser);
  }, []);

  const refreshVerification = useCallback(async () => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    if (refreshed.emailVerified) {
      setUser(refreshed);
      await hydrateMemberData(refreshed);
      return true;
    }
    return false;
  }, [hydrateMemberData]);

  const updateUserProfileDetails = useCallback(async (patch: ProfileDetailsPatch) => {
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
  }, []);

  const uploadUserAvatar = useCallback(
    async (file: File): Promise<{ url: string; stats: CompressedImageResult }> => {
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
    []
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
    []
  );

  const writeAuditLog = useCallback(
    async (params: {
      action: string;
      targetCollection: string;
      targetId: string;
      summary: string;
    }) => {
      const current = auth.currentUser;
      if (!current || !current.emailVerified || !current.email) return;
      if (
        role !== 'super_admin' &&
        role !== 'editor' &&
        role !== 'reviewer' &&
        role !== 'moderator'
      ) {
        return;
      }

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
      signInWithGoogle,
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
      signInWithGoogle,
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
