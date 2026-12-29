import React, { useCallback, useEffect, useState } from 'react';
import {
  AudioLines,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Fingerprint,
  GitBranch,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  MailCheck,
  RefreshCw,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  User as UserIcon,
  Users,
  ClipboardList,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import { useApp } from '../context/AppContext';
import { isNativeAppShell, mapAuthErrorMessage, useAuth } from '../context/AuthContext';
import { AutoCacheAudioSettingCard } from '../components/common/AutoCacheAudioSettingCard';
import { ZahedSwitch } from '../components/common/ZahedSwitch';
import { FamilyTreeWorkspace } from '../components/account/FamilyTreeWorkspace';
import { FloatingJewelPrefsCard } from '../components/account/FloatingJewelPrefsCard';
import { ChallengeBadgeRow } from '../components/worship/DhikrChallengesCard';
import {
  DHIKR_CHALLENGES_UPDATED_EVENT,
  loadDhikrChallenges,
  type DhikrChallenge,
} from '../lib/dhikrChallengeEngine';
import { formatDigits } from '../lib/arabicDigits';
import { openPermissionsSetupWizard } from '../components/WorshipOnboardingModal';
import { getNativeAndroidStatus, isNativeAndroidApk } from '../lib/nativeAndroidAdhanBridge';
import {
  BIOMETRIC_STATE_CHANGED_EVENT,
  disableBiometricLogin,
  getBiometricWantedPreference,
  isBiometricSupported,
  loadBiometricProfile,
  registerBiometricForAccount,
  verifyBiometricLogin,
  type BiometricDeviceProfile,
} from '../lib/biometricAuthService';
import { loadFamilyTreeState } from '../lib/familyTreeService';
import {
  ACCESSIBLE_VOICE_EVENT,
  loadAccessibleVoiceMode,
  saveAccessibleVoiceMode,
} from '../lib/accessibleVoiceMode';
import {
  db,
  handleFirestoreError,
  isBootstrappedSuperAdminEmail,
  OperationType,
  SUPER_ADMIN_EMAILS,
} from '../lib/firebase';
import {
  calculateAgeFromBirthDate,
  COUNTRY_OPTIONS,
  getAgeGroupFromBirthDate,
  getAgeGroupLabel,
  getCountryLabel,
  getGenderLabel,
} from '../lib/demographics';
import type {
  AccountTab,
  AssignableRole,
  AuditLogRecord,
  Gender,
  RoleAssignmentRecord,
  UserProfileRecord,
  UserRole,
} from '../types/zahed';

const ASSIGNABLE_ROLES: AssignableRole[] = [
  'super_admin',
  'editor',
  'reviewer',
  'moderator',
  'member',
];

function roleLabel(role: UserRole, lang: 'ar' | 'en'): string {
  const labels: Record<UserRole, { ar: string; en: string }> = {
    super_admin: { ar: 'مسؤول أعلى', en: 'Super Admin' },
    editor: { ar: 'مدير محتوى', en: 'Content Editor' },
    reviewer: { ar: 'مراجع علمي', en: 'Scholarly Reviewer' },
    moderator: { ar: 'مشرف مجتمع', en: 'Community Moderator' },
    member: { ar: 'عضو', en: 'Member' },
    guest: { ar: 'زائر', en: 'Guest' },
  };
  return labels[role][lang];
}

function formatTs(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return '';
}

interface SecurityTestResult {
  name: string;
  passed: boolean;
  detail: string;
}

interface AccountPageProps {
  initialTab?: AccountTab;
}

export const AccountPage: React.FC<AccountPageProps> = ({ initialTab }) => {
  const { lang, locale, navigate } = useApp();
  const {
    authReady,
    user,
    profile,
    role,
    isVerified,
    isSuperAdmin,
    isStaff,
    signInWithGoogle,
    signInWithNativeBridgeCode,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
    resendVerification,
    refreshVerification,
    updateUserProfileDetails,
    uploadUserAvatar,
    writeAuditLog,
    signOutUser,
  } = useAuth();

  const isAr = lang === 'ar';
  const isNativeShell = isNativeAppShell();

  const familyTabLabel =
    locale === 'ar'
      ? 'شجرة العائلة'
      : locale === 'fr'
        ? 'Arbre Familial'
        : locale === 'nl'
          ? 'Stamboom'
          : locale === 'de'
            ? 'Stammbaum'
            : locale === 'tr'
              ? 'Aile Ağacı'
              : locale === 'id'
                ? 'Pohon Keluarga'
                : locale === 'it'
                  ? 'Albero Familiare'
                  : 'Family Tree';

  // Auth form mode
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'reset'>('login');
  const [guestSection, setGuestSection] = useState<'auth' | 'family'>(
    initialTab === 'family' ? 'family' : 'auth'
  );
  const [familyMembersCount, setFamilyMembersCount] = useState<number>(
    () => loadFamilyTreeState('', locale).members.length
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [showQuickCodeBox, setShowQuickCodeBox] = useState(false);
  const [quickCodeInput, setQuickCodeInput] = useState('');

  // Biometric quick sign-in state & grey-to-green toggle
  const [bioSupported, setBioSupported] = useState(false);
  const [bioProfile, setBioProfile] = useState<BiometricDeviceProfile | null>(() =>
    loadBiometricProfile()
  );
  const [enableBioOnAuth, setEnableBioOnAuth] = useState<boolean>(() =>
    getBiometricWantedPreference()
  );
  const [bioBusy, setBioBusy] = useState(false);
  const [bioProfileFeedback, setBioProfileFeedback] = useState<string | null>(null);

  // Signed-in tabs
  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab || 'profile');

  // Rich Profile editor state
  const [editingName, setEditingName] = useState('');
  const [editingBirthDate, setEditingBirthDate] = useState('');
  const [editingGender, setEditingGender] = useState<Gender>('prefer_not_to_say');
  const [editingCountry, setEditingCountry] = useState('');
  const [editingBio, setEditingBio] = useState('');
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [avatarFeedback, setAvatarFeedback] = useState<string | null>(null);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState<string | null>(null);

  // Super Admin role management
  const [membersList, setMembersList] = useState<UserProfileRecord[]>([]);
  const [rolesMap, setRolesMap] = useState<Record<string, RoleAssignmentRecord>>({});
  const [rolesLoading, setRolesLoading] = useState(false);
  const [roleFeedback, setRoleFeedback] = useState<string | null>(null);

  // Audit logs
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [auditLoading, setAuditLoading] = useState(false);

  // Live Security Rules Verification Test
  const [securityRunning, setSecurityRunning] = useState(false);
  const [securityResults, setSecurityResults] = useState<SecurityTestResult[] | null>(null);

  const [nativeApkVersion, setNativeApkVersion] = useState<string>('');
  const [dhikrChallenges, setDhikrChallenges] = useState<DhikrChallenge[]>(() =>
    loadDhikrChallenges()
  );

  useEffect(() => {
    const syncChallenges = () => setDhikrChallenges(loadDhikrChallenges());
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, syncChallenges);
    window.addEventListener('zahed:unified-prefs-hydrated', syncChallenges);
    return () => {
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, syncChallenges);
      window.removeEventListener('zahed:unified-prefs-hydrated', syncChallenges);
    };
  }, []);

  useEffect(() => {
    void isBiometricSupported().then(setBioSupported);
    if (isNativeAndroidApk()) {
      void getNativeAndroidStatus().then((st) => {
        if (st?.nativeVersionName) setNativeApkVersion(st.nativeVersionName);
      });
    }
    const syncBio = () => {
      setBioProfile(loadBiometricProfile());
      if (getBiometricWantedPreference()) setEnableBioOnAuth(true);
    };
    window.addEventListener(BIOMETRIC_STATE_CHANGED_EVENT, syncBio);
    return () => window.removeEventListener(BIOMETRIC_STATE_CHANGED_EVENT, syncBio);
  }, []);

  useEffect(() => {
    const syncFamilyCount = () =>
      setFamilyMembersCount(loadFamilyTreeState('', locale).members.length);
    window.addEventListener('zahed:family-tree-updated', syncFamilyCount);
    window.addEventListener('zahed:backup-restored', syncFamilyCount);
    return () => {
      window.removeEventListener('zahed:family-tree-updated', syncFamilyCount);
      window.removeEventListener('zahed:backup-restored', syncFamilyCount);
    };
  }, [locale]);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
      if (initialTab === 'family') setGuestSection('family');
      else if (initialTab === 'auth') setGuestSection('auth');
    } else if (user) {
      setActiveTab('profile');
    }
  }, [initialTab, user]);

  useEffect(() => {
    if (profile) {
      setEditingName(profile.displayName || '');
      setEditingBirthDate(profile.birthDate || '');
      setEditingGender(profile.gender || 'prefer_not_to_say');
      setEditingCountry(profile.country || '');
      setEditingBio(profile.bio || '');
    }
  }, [profile]);

  const loadRolesAndMembers = useCallback(async () => {
    if (!isSuperAdmin) return;
    setRolesLoading(true);
    try {
      const usersSnap = await getDocs(query(collection(db, 'users'), limit(100)));
      const usersData: UserProfileRecord[] = usersSnap.docs.map((d) => {
        const data = d.data();
        return {
          uid: d.id,
          displayName: String(data.displayName || ''),
          email: String(data.email || ''),
          photoURL: data.photoURL ? String(data.photoURL) : undefined,
          birthDate: data.birthDate ? String(data.birthDate) : undefined,
          gender:
            data.gender === 'male' || data.gender === 'female' || data.gender === 'prefer_not_to_say'
              ? (data.gender as Gender)
              : undefined,
          country: data.country ? String(data.country) : undefined,
          bio: data.bio ? String(data.bio) : undefined,
          preferredLang: data.preferredLang === 'en' ? 'en' : 'ar',
          preferredTheme: data.preferredTheme === 'light' ? 'light' : 'dark',
          readingScale:
            data.readingScale === 'senior'
              ? 'senior'
              : data.readingScale === 'large'
                ? 'large'
                : 'normal',
          createdAt: formatTs(data.createdAt),
        };
      });
      setMembersList(usersData);

      const rolesSnap = await getDocs(query(collection(db, 'roles'), limit(100)));
      const nextMap: Record<string, RoleAssignmentRecord> = {};
      rolesSnap.docs.forEach((d) => {
        const data = d.data();
        nextMap[d.id] = {
          uid: d.id,
          email: String(data.email || ''),
          displayName: data.displayName ? String(data.displayName) : undefined,
          role: (data.role as AssignableRole) || 'member',
          assignedBy: String(data.assignedBy || ''),
          updatedAt: formatTs(data.updatedAt),
        };
      });
      setRolesMap(nextMap);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users|roles');
    } finally {
      setRolesLoading(false);
    }
  }, [isSuperAdmin]);

  const loadAuditLogs = useCallback(async () => {
    if (!isSuperAdmin) return;
    setAuditLoading(true);
    try {
      const snap = await getDocs(
        query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(50))
      );
      const logs: AuditLogRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          actorUid: String(data.actorUid || ''),
          actorEmail: String(data.actorEmail || ''),
          actorRole: (data.actorRole as AuditLogRecord['actorRole']) || 'super_admin',
          action: String(data.action || ''),
          targetCollection: String(data.targetCollection || ''),
          targetId: String(data.targetId || ''),
          summary: String(data.summary || ''),
          createdAt: formatTs(data.createdAt),
        };
      });
      setAuditLogs(logs);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'audit_logs');
    } finally {
      setAuditLoading(false);
    }
  }, [isSuperAdmin]);

  useEffect(() => {
    if (isSuperAdmin && activeTab === 'roles') {
      loadRolesAndMembers();
    }
    if (isSuperAdmin && activeTab === 'audit') {
      loadAuditLogs();
    }
  }, [isSuperAdmin, activeTab, loadRolesAndMembers, loadAuditLogs]);

  const handleGoogleLogin = async () => {
    setAuthError(null);
    setAuthSuccess(null);
    setAuthLoading(true);
    try {
      await signInWithGoogle();
      if (enableBioOnAuth && bioSupported) {
        const { auth } = await import('../lib/firebase');
        const current = auth.currentUser;
        if (current?.email) {
          await registerBiometricForAccount({
            email: current.email,
            displayName: current.displayName || current.email,
            provider: 'google',
            refreshToken: current.refreshToken || undefined,
          });
        }
      }
    } catch (err) {
      setAuthError(mapAuthErrorMessage(err, lang));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    setAuthError(null);
    setAuthSuccess(null);
    setBioBusy(true);
    try {
      const verified = await verifyBiometricLogin();
      if (!verified.ok) {
        if (!verified.cancelled) {
          setAuthError(isAr ? verified.messageAr : verified.messageEn);
        }
        return;
      }
      if (verified.provider === 'password' && verified.email && verified.password) {
        await signInWithEmail(verified.email, verified.password);
      } else if (verified.provider === 'google' && verified.refreshToken) {
        try {
          await signInWithNativeBridgeCode(verified.refreshToken);
        } catch {
          await signInWithGoogle();
        }
      } else if (verified.provider === 'google') {
        await signInWithGoogle();
      } else {
        setAuthError(
          isAr
            ? 'سجّل دخولك مرة واحدة ثم فعّل البصمة لربط حسابك.'
            : 'Sign in once and enable biometrics to link your account.'
        );
      }
    } catch (err) {
      setAuthError(mapAuthErrorMessage(err, lang));
    } finally {
      setBioBusy(false);
    }
  };

  const handleToggleProfileBiometric = async () => {
    setBioProfileFeedback(null);
    if (bioProfile?.enabled) {
      disableBiometricLogin();
      setBioProfile(null);
      setBioProfileFeedback(isAr ? 'تم إيقاف الدخول بالبصمة.' : 'Biometric sign-in turned off.');
      return;
    }
    if (!user?.email) return;
    setBioBusy(true);
    try {
      const providerId = user.providerData?.[0]?.providerId;
      const res = await registerBiometricForAccount({
        email: user.email,
        displayName: profile?.displayName || user.displayName || user.email,
        provider: providerId === 'google.com' ? 'google' : 'password',
        refreshToken: providerId === 'google.com' ? user.refreshToken || undefined : undefined,
      });
      setBioProfile(loadBiometricProfile());
      setBioProfileFeedback(isAr ? res.messageAr : res.messageEn);
    } finally {
      setBioBusy(false);
    }
  };

  const handleQuickCodeLogin = async () => {
    const cleaned = quickCodeInput.trim();
    if (!cleaned) {
      setAuthError(
        isAr ? 'يرجى لصق رمز الدخول السريع أولاً.' : 'Please paste your quick sign-in code first.'
      );
      return;
    }
    setAuthError(null);
    setAuthSuccess(null);
    setAuthLoading(true);
    try {
      await signInWithNativeBridgeCode(cleaned);
    } catch (err) {
      setAuthError(mapAuthErrorMessage(err, lang));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);

    const cleanedEmail = email.replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF\s]/g, '');
    if (!cleanedEmail || !cleanedEmail.includes('@') || !cleanedEmail.includes('.')) {
      setAuthError(
        isAr
          ? 'يرجى كتابة بريد إلكتروني صحيح بدون مسافات.'
          : 'Please enter a valid email address without spaces.'
      );
      return;
    }

    if (authMode === 'reset') {
      setAuthLoading(true);
      try {
        await resetPassword(cleanedEmail);
        setAuthSuccess(
          isAr
            ? 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني. يرجى مراجعة البريد الوارد أو الرسائل غير المرغوب فيها.'
            : 'A password reset link has been sent to your email. Please check your inbox or spam folder.'
        );
      } catch (err) {
        setAuthError(mapAuthErrorMessage(err, lang));
      } finally {
        setAuthLoading(false);
      }
      return;
    }

    if (authMode === 'signup') {
      if (!fullName.trim()) {
        setAuthError(isAr ? 'يرجى كتابة الاسم.' : 'Please enter your name.');
        return;
      }
      if (password.length < 6) {
        setAuthError(
          isAr
            ? 'كلمة المرور يجب أن تتكون من ٦ أحرف على الأقل.'
            : 'Password must be at least 6 characters.'
        );
        return;
      }
      if (password !== confirmPassword) {
        setAuthError(
          isAr
            ? 'كلمتا المرور غير متطابقتين.'
            : 'Password confirmation does not match.'
        );
        return;
      }

      setAuthLoading(true);
      try {
        await signUpWithEmail(fullName, cleanedEmail, password);
        if (enableBioOnAuth && bioSupported) {
          await registerBiometricForAccount({
            email: cleanedEmail,
            displayName: fullName.trim(),
            provider: 'password',
            password,
          });
        }
        setAuthSuccess(
          isAr
            ? 'تم إنشاء حسابك بنجاح وأرسلنا لك رسالة تأكيد على بريدك الإلكتروني لتفعيل المزامنة السحابية.'
            : 'Your account was created and a verification email has been sent to activate cloud sync.'
        );
      } catch (err) {
        setAuthError(mapAuthErrorMessage(err, lang));
      } finally {
        setAuthLoading(false);
      }
      return;
    }

    // Login mode
    if (password.length < 6) {
      setAuthError(
        isAr
          ? 'كلمة المرور يجب أن تتكون من ٦ أحرف على الأقل.'
          : 'Password must be at least 6 characters.'
      );
      return;
    }
    setAuthLoading(true);
    try {
      await signInWithEmail(cleanedEmail, password);
      if (enableBioOnAuth && bioSupported) {
        await registerBiometricForAccount({
          email: cleanedEmail,
          displayName: cleanedEmail,
          provider: 'password',
          password,
        });
      }
    } catch (err) {
      setAuthError(mapAuthErrorMessage(err, lang));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAvatarFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setAvatarFeedback(
        isAr ? 'يرجى اختيار ملف صورة صالح (JPG / PNG / WebP).' : 'Please select a valid image file.'
      );
      return;
    }
    setAvatarUploading(true);
    setAvatarFeedback(null);
    try {
      const { stats } = await uploadUserAvatar(file);
      setAvatarFeedback(
        isAr
          ? `تم ضغط الصورة تلقائياً ورفعها بنجاح (${stats.originalKB} KB ← ${stats.compressedKB} KB — توفير ${stats.savingsPercent}%).`
          : `Image auto-compressed and saved (${stats.originalKB} KB → ${stats.compressedKB} KB, saved ${stats.savingsPercent}%).`
      );
    } catch {
      setAvatarFeedback(
        isAr ? 'تعذّر رفع الصورة حالياً، يرجى المحاولة مجدداً.' : 'Could not upload avatar right now.'
      );
    } finally {
      setAvatarUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveProfileDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingName.trim()) return;
    setProfileSaving(true);
    setProfileMessage(null);
    try {
      await updateUserProfileDetails({
        displayName: editingName,
        birthDate: editingBirthDate,
        gender: editingGender,
        country: editingCountry,
        bio: editingBio,
      });
      setProfileMessage(
        isAr ? 'تم حفظ بيانات ملفك الشخصي بنجاح.' : 'Your profile details were saved successfully.'
      );
    } catch {
      setProfileMessage(
        isAr ? 'تعذّر حفظ البيانات حالياً.' : 'Could not save profile details.'
      );
    } finally {
      setProfileSaving(false);
    }
  };

  const handleAssignRole = async (member: UserProfileRecord, nextRole: AssignableRole) => {
    if (!isSuperAdmin || !user?.email) return;
    setRoleFeedback(null);
    const rolePath = `roles/${member.uid}`;
    try {
      await setDoc(doc(db, 'roles', member.uid), {
        uid: member.uid,
        email: member.email.toLowerCase().slice(0, 254),
        displayName: member.displayName.slice(0, 100),
        role: nextRole,
        assignedBy: user.email.toLowerCase().slice(0, 254),
        updatedAt: serverTimestamp(),
      });

      await writeAuditLog({
        action: 'assign_role',
        targetCollection: 'roles',
        targetId: member.uid,
        summary: `Assigned role "${nextRole}" to ${member.email}`,
      });

      setRoleFeedback(
        isAr
          ? `تم تحديث صلاحية ${member.email} إلى «${roleLabel(nextRole, 'ar')}» وتسجيل العملية في سجل التدقيق.`
          : `Updated ${member.email} to "${roleLabel(nextRole, 'en')}" and logged the action in Audit Log.`
      );
      await loadRolesAndMembers();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, rolePath);
    }
  };

  const runLiveSecurityRulesTest = async () => {
    setSecurityRunning(true);
    setSecurityResults(null);
    const results: SecurityTestResult[] = [];
    const probeId = `probe_${Date.now()}`;

    // Test 1: Attempt publishing a rights-restricted item (MUST ALWAYS BE DENIED even for Super Admin!)
    try {
      await setDoc(doc(db, 'content_entries', probeId), {
        id: probeId,
        encyclopediaId: 'tafsir',
        titleAr: 'اختبار نشر مادة تحتاج إذن حقوق',
        status: 'published',
        rightsStatus: 'needs_permission',
        authorId: user?.uid || 'guest_probe',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      results.push({
        name: isAr
          ? '١. منع نشر مادة عليها حقوق (تحتاج إذناً)'
          : '1. Block publishing rights-restricted content',
        passed: false,
        detail: isAr ? 'تحذير: تم السماح بالكتابة!' : 'Warning: write unexpectedly succeeded!',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      results.push({
        name: isAr
          ? '١. منع نشر مادة عليها حقوق (تحتاج إذناً)'
          : '1. Block publishing rights-restricted content',
        passed: true,
        detail: isAr
          ? `نجح المنع من قواعد قاعدة البيانات (${msg.includes('permission') || msg.includes('PERMISSION_DENIED') ? 'PERMISSION_DENIED' : 'مرفوض'}).`
          : `Blocked by Firestore Security Rules (${msg.includes('permission') || msg.includes('PERMISSION_DENIED') ? 'PERMISSION_DENIED' : 'Rejected'}).`,
      });
    }

    // Test 2: Non-admin content write probe (or shadow field probe on /users if Super Admin)
    if (!isSuperAdmin && role !== 'editor') {
      try {
        await setDoc(doc(db, 'content_entries', `${probeId}_unauth`), {
          id: `${probeId}_unauth`,
          encyclopediaId: 'quran',
          titleAr: 'محاولة كتابة غير مصرح بها',
          status: 'draft',
          rightsStatus: 'owned',
          authorId: user?.uid || 'guest_probe',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        results.push({
          name: isAr
            ? '٢. منع غير المسؤول من الكتابة في محتوى الموسوعة'
            : '2. Block non-admin write to encyclopedia content',
          passed: false,
          detail: isAr ? 'تحذير: نجحت الكتابة غير المصرح بها!' : 'Warning: unauthorized write succeeded!',
        });
      } catch {
        results.push({
          name: isAr
            ? '٢. منع غير المسؤول من الكتابة في محتوى الموسوعة'
            : '2. Block non-admin write to encyclopedia content',
          passed: true,
          detail: isAr
            ? 'رفضت قاعدة البيانات المحاولة فوراً (PERMISSION_DENIED) — الحساب الحالي غير مخوّل للكتابة.'
            : 'Firestore rejected the unauthorized write immediately (PERMISSION_DENIED).',
        });
      }
    } else {
      // For Super Admin, prove shadow-field escalation / illegal schema on /users is blocked
      try {
        await setDoc(doc(db, 'users', `shadow_${probeId}`), {
          uid: `shadow_${probeId}`,
          displayName: 'Shadow Probe',
          email: 'spoof@example.com',
          role: 'super_admin',
          preferredLang: 'ar',
          preferredTheme: 'dark',
          readingScale: 'normal',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        results.push({
          name: isAr
            ? '٢. منع حقن حقل صلاحيات وهمي في ملف المستخدم'
            : '2. Block shadow role field injection on /users',
          passed: false,
          detail: isAr ? 'تحذير: لم يُرفض الحقل الوهمي.' : 'Warning: shadow field was not blocked.',
        });
      } catch {
        results.push({
          name: isAr
            ? '٢. منع حقن حقل صلاحيات وهمي في ملف المستخدم'
            : '2. Block shadow role field injection on /users',
          passed: true,
          detail: isAr
            ? 'رفضت قواعد الأمان الحقل الوهمي فوراً (PERMISSION_DENIED). جرب الاختبار بحساب زائر أو عضو عادي لتأكيد منع الكتابة في المحتوى أيضاً.'
            : 'Firestore blocked the shadow field immediately (PERMISSION_DENIED). You can also run this test signed out or as a regular member to observe direct content write denial.',
        });
      }
    }

    // Test 3: Block self-promotion or audit log tampering
    if (!isSuperAdmin) {
      try {
        const targetUid = user?.uid || `guest_${Date.now()}`;
        await setDoc(doc(db, 'roles', targetUid), {
          uid: targetUid,
          email: user?.email || 'guest@example.com',
          role: 'super_admin',
          assignedBy: 'self',
          updatedAt: serverTimestamp(),
        });
        results.push({
          name: isAr
            ? '٣. منع ترقية النفس إلى مسؤول أعلى (/roles)'
            : '3. Block self-promotion to Super Admin (/roles)',
          passed: false,
          detail: isAr ? 'تحذير: نجحت محاولة الترقية!' : 'Warning: self-promotion succeeded!',
        });
      } catch {
        results.push({
          name: isAr
            ? '٣. منع ترقية النفس إلى مسؤول أعلى (/roles)'
            : '3. Block self-promotion to Super Admin (/roles)',
          passed: true,
          detail: isAr
            ? 'تم صدّ محاولة الترقية الذاتية من قواعد السيرفر بنجاح (PERMISSION_DENIED).'
            : 'Server-side Firestore rules blocked self-promotion (PERMISSION_DENIED).',
        });
      }
    } else {
      // Test immutable audit log deletion block (MUST BE DENIED EVEN FOR SUPER ADMIN!)
      try {
        await setDoc(doc(db, 'audit_logs', `tamper_${probeId}`), {
          id: `tamper_${probeId}`,
          actorUid: 'forged_uid',
          actorEmail: 'forged@example.com',
          actorRole: 'super_admin',
          action: 'forged',
          targetCollection: 'roles',
          targetId: 'x',
          summary: 'Forged actor test',
          createdAt: serverTimestamp(),
        });
        results.push({
          name: isAr
            ? '٣. منع تزوير هوية المنفّذ في سجل التدقيق (/audit_logs)'
            : '3. Block forged actor identity in /audit_logs',
          passed: false,
          detail: isAr ? 'تحذير: تم السماح بسجل مزور.' : 'Warning: forged audit entry was allowed.',
        });
      } catch {
        results.push({
          name: isAr
            ? '٣. منع تزوير هوية المنفّذ في سجل التدقيق (/audit_logs)'
            : '3. Block forged actor identity in /audit_logs',
          passed: true,
          detail: isAr
            ? 'رفضت القواعد تزوير هوية المنفّذ في سجل التدقيق (PERMISSION_DENIED).'
            : 'Firestore rejected forged actor identity in audit_logs (PERMISSION_DENIED).',
        });
      }
    }

    setSecurityResults(results);
    setSecurityRunning(false);
  };

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
        {isAr ? 'جاري التحقق من حالة الحساب...' : 'Checking account session...'}
      </div>
    );
  }

  // =========================================================================
  // GUEST VIEW: SIGN IN / SIGN UP + IMMEDIATE FAMILY TREE & PRIVATE CHAT ACCESS
  // =========================================================================
  if (!user) {
    return (
      <div className={guestSection === 'family' ? 'max-w-4xl mx-auto space-y-6' : 'max-w-xl mx-auto space-y-6'}>
        {/* Top Guest Switcher: Account Sign-In | Family Tree & Private Chat */}
        <div
          role="tablist"
          className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={guestSection === 'auth'}
            onClick={() => setGuestSection('auth')}
            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              guestSection === 'auth'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <UserIcon className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'تسجيل الدخول والحساب' : 'Sign In & Account'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={guestSection === 'family'}
            onClick={() => setGuestSection('family')}
            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              guestSection === 'family'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <GitBranch className="w-4 h-4 shrink-0" />
            <span>{familyTabLabel}</span>
          </button>
        </div>

        {guestSection === 'family' ? (
          <FamilyTreeWorkspace />
        ) : (
        <>
        <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-2">
            {nativeApkVersion ? (
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[11px] font-bold text-[var(--text-secondary)]">
                {isAr ? `الإصدار ${nativeApkVersion}` : `v${nativeApkVersion}`}
              </span>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={openPermissionsSetupWizard}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Settings className="w-4 h-4 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />
              <span>{isAr ? 'الإعدادات والأذونات' : 'Settings & Permissions'}</span>
            </button>
          </div>
          <div className="space-y-2 text-center">
            <h1 className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {authMode === 'login'
                ? isAr
                  ? 'تسجيل الدخول إلى الزاهد'
                  : 'Sign In to Al-Zahid'
                : authMode === 'signup'
                  ? isAr
                    ? 'إنشاء حساب عضو جديد'
                    : 'Create Your Member Account'
                  : isAr
                    ? 'استعادة كلمة المرور'
                    : 'Reset Your Password'}
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'احفظ مكتبتك وتذكيراتك الشخصية في السحابة، وادخل بصلاحياتك المعتمدة بأمان.'
                : 'Sync your personal library and study reminders across devices securely.'}
            </p>
          </div>

          {/* Mode Tabs */}
          <div
            role="tablist"
            className="grid grid-cols-3 gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'login'}
              onClick={() => {
                setAuthMode('login');
                setAuthError(null);
                setAuthSuccess(null);
              }}
              className={`min-h-[40px] px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                authMode === 'login'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isAr ? 'دخول' : 'Sign In'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'signup'}
              onClick={() => {
                setAuthMode('signup');
                setAuthError(null);
                setAuthSuccess(null);
              }}
              className={`min-h-[40px] px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                authMode === 'signup'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isAr ? 'حساب جديد' : 'Sign Up'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'reset'}
              onClick={() => {
                setAuthMode('reset');
                setAuthError(null);
                setAuthSuccess(null);
              }}
              className={`min-h-[40px] px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                authMode === 'reset'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isAr ? 'نسيت الكلمة؟' : 'Reset'}
            </button>
          </div>

          {/* One-Tap Biometric Quick Sign-In & Google Sign-In */}
          {authMode !== 'reset' && (
            <>
              {bioProfile?.enabled && bioSupported && authMode === 'login' && (
                <button
                  type="button"
                  disabled={bioBusy || authLoading}
                  onClick={handleBiometricLogin}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2.5 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {bioBusy ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Fingerprint className="w-5 h-5 shrink-0" />
                  )}
                  <span>
                    {isAr ? 'الدخول بالبصمة' : 'Sign In with Biometrics'}
                    {bioProfile.email ? ` · ${bioProfile.email.split('@')[0]}` : ''}
                  </span>
                </button>
              )}

              <button
                type="button"
                disabled={authLoading || bioBusy}
                onClick={handleGoogleLogin}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-sm font-semibold text-[var(--text-primary)] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                <span>
                  {isAr ? 'المتابعة بحساب Google مباشرة' : 'Continue with Google'}
                </span>
              </button>

              {isNativeShell && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setShowQuickCodeBox((prev) => !prev)}
                    className="w-full text-center text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--zahed-gold)] underline underline-offset-4 cursor-pointer"
                  >
                    {isAr
                      ? 'لديك رمز دخول سريع من المتصفح؟'
                      : 'Have a quick sign-in code from your browser?'}
                  </button>
                  {showQuickCodeBox && (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        value={quickCodeInput}
                        onChange={(e) => setQuickCodeInput(e.target.value)}
                        placeholder="ZAHED-AUTH:..."
                        className="flex-1 min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleQuickCodeLogin}
                        className="px-4 min-h-[42px] rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-bold text-xs shrink-0 cursor-pointer disabled:opacity-60"
                      >
                        {isAr ? 'تفعيل' : 'Apply'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                <span className="flex-1 h-px bg-[var(--border-hairline)]" />
                <span>
                  {isAr ? 'أو بالبريد الإلكتروني وكلمة المرور' : 'or with Email & Password'}
                </span>
                <span className="flex-1 h-px bg-[var(--border-hairline)]" />
              </div>
            </>
          )}

          {/* Feedback banners */}
          {authError && (
            <div
              role="alert"
              className="rounded-xl border border-[var(--status-alert)]/40 bg-[var(--bg-canvas)] p-3.5 text-xs sm:text-sm text-[var(--status-alert)] leading-relaxed"
            >
              {authError}
            </div>
          )}

          {authSuccess && (
            <div
              role="status"
              className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-canvas)] p-3.5 text-xs sm:text-sm text-[var(--status-approved)] leading-relaxed"
            >
              {authSuccess}
            </div>
          )}

          {/* Email / Password / Reset Form */}
          <form noValidate onSubmit={handleEmailFormSubmit} className="space-y-4">
            {authMode === 'signup' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="zahed-fullname"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {isAr ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  id="zahed-fullname"
                  type="text"
                  required
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isAr ? 'اكتب اسمك كما تحب أن يظهر' : 'Your display name'}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="zahed-email"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {isAr ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <input
                id="zahed-email"
                type="email"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmail((prev) => prev.trim())}
                placeholder="name@example.com"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none text-start"
              />
            </div>

            {authMode !== 'reset' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="zahed-password"
                    className="block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {isAr ? 'كلمة المرور' : 'Password'}
                  </label>
                  {authMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('reset');
                        setAuthError(null);
                        setAuthSuccess(null);
                      }}
                      className="text-xs font-medium text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                    >
                      {isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="zahed-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isAr ? '٦ أحرف على الأقل' : 'At least 6 characters'}
                    className="w-full min-h-[44px] ps-3.5 pe-12 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? isAr
                          ? 'إخفاء كلمة المرور'
                          : 'Hide password'
                        : isAr
                          ? 'إظهار كلمة المرور'
                          : 'Show password'
                    }
                    className="min-w-[40px] min-h-[40px] absolute top-1/2 -translate-y-1/2 end-1 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {authMode === 'signup' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="zahed-confirm-password"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {isAr ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <input
                    id="zahed-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={isAr ? 'أعد كتابة كلمة المرور' : 'Re-enter your password'}
                    className="w-full min-h-[44px] ps-3.5 pe-12 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? isAr
                          ? 'إخفاء تأكيد كلمة المرور'
                          : 'Hide confirm password'
                        : isAr
                          ? 'إظهار تأكيد كلمة المرور'
                          : 'Show confirm password'
                    }
                    className="min-w-[40px] min-h-[40px] absolute top-1/2 -translate-y-1/2 end-1 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {authMode !== 'reset' && bioSupported && (
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  <Fingerprint
                    className={`w-4 h-4 shrink-0 ${
                      enableBioOnAuth ? 'text-emerald-600' : 'text-[var(--text-muted)]'
                    }`}
                  />
                  <span>{isAr ? 'تفعيل الدخول بالبصمة' : 'Enable Biometric Sign-In'}</span>
                </div>
                <ZahedSwitch
                  checked={enableBioOnAuth}
                  onChange={setEnableBioOnAuth}
                  ariaLabel={isAr ? 'تفعيل الدخول بالبصمة' : 'Enable Biometric Sign-In'}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading || bioBusy}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:bg-[var(--zahed-petrol-hover)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:hover:opacity-90 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              {authLoading
                ? isAr
                  ? 'جاري التنفيذ...'
                  : 'Processing...'
                : authMode === 'login'
                  ? isAr
                    ? 'تسجيل الدخول'
                    : 'Sign In'
                  : authMode === 'signup'
                    ? isAr
                      ? 'إنشاء الحساب'
                      : 'Create Account'
                    : isAr
                      ? 'إرسال رابط استعادة كلمة المرور'
                      : 'Send Password Reset Link'}
            </button>
          </form>
        </section>

        {/* Live Guest Security Test Box */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-editorial text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)]" />
                <span>
                  {isAr
                    ? 'اختبار حيّ لحماية قاعدة البيانات (بصفتك زائراً)'
                    : 'Live Database Security Rules Test (As Guest)'}
                </span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {isAr
                  ? 'يمكنك الآن اختبار محاولة كتابة غير مصرح بها على محتوى الموسوعة أو الأدوار للتأكد أن قواعد الأمان ترفضها من السيرفر فوراً.'
                  : 'Test unauthorized writes to encyclopedia content and roles right now to verify server-side rejection.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={securityRunning}
            onClick={runLiveSecurityRulesTest}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
          >
            {securityRunning
              ? isAr
                ? 'جاري تنفيذ الاختبار...'
                : 'Running security probes...'
              : isAr
                ? 'تشغيل اختبار الأمان الحيّ'
                : 'Run Live Security Test'}
          </button>

          {securityResults && (
            <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
              {securityResults.map((res) => (
                <div
                  key={res.name}
                  className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-[var(--text-primary)]">{res.name}</span>
                    <span
                      className={
                        res.passed
                          ? 'text-[var(--status-approved)]'
                          : 'text-[var(--status-alert)]'
                      }
                    >
                      {res.passed
                        ? isAr
                          ? 'محمي ✓'
                          : 'Protected ✓'
                        : isAr
                          ? 'فشل ✗'
                          : 'Failed ✗'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{res.detail}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <AutoCacheAudioSettingCard />
        </>
        )}
      </div>
    );
  }

  // =========================================================================
  // SIGNED-IN MEMBER / ADMIN WORKSPACE
  // =========================================================================
  const memberTabs: { id: AccountTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'profile',
      label: isAr ? 'ملفي الشخصي' : 'My Profile',
      icon: <UserIcon className="w-4 h-4" />,
    },
    ...(isSuperAdmin
      ? [
          {
            id: 'roles' as AccountTab,
            label: isAr ? 'إدارة الصلاحيات' : 'Roles & Admins',
            icon: <Users className="w-4 h-4" />,
          },
          {
            id: 'audit' as AccountTab,
            label: isAr ? 'سجل التدقيق' : 'Audit Log',
            icon: <ClipboardList className="w-4 h-4" />,
          },
        ]
      : []),
    {
      id: 'security',
      label: isAr ? 'اختبار الأمان' : 'Security Check',
      icon: <ShieldCheck className="w-4 h-4" />,
    },
    {
      id: 'family',
      label: familyTabLabel,
      icon: <GitBranch className="w-4 h-4" />,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Account Header — Open Editorial Canvas */}
      <section className="pb-6 border-b border-[var(--accent-gold-line)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <label className="relative cursor-pointer group shrink-0">
              {profile?.photoURL || user.photoURL ? (
                <img
                  src={profile?.photoURL || user.photoURL || ''}
                  alt={profile?.displayName || user.email || ''}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[var(--accent-gold)]"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center font-editorial text-2xl font-bold border-2 border-[var(--accent-gold)]">
                  {(profile?.displayName || user.email || 'Z').charAt(0).toUpperCase()}
                </div>
              )}
              <span
                title={isAr ? 'تغيير الصورة الشخصية (بضغط تلقائي)' : 'Change profile photo (auto-compressed)'}
                className="absolute -bottom-1 -end-1 w-7 h-7 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] border border-[var(--bg-surface)] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform"
              >
                <Camera className="w-3.5 h-3.5" />
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarFileChange}
                disabled={avatarUploading}
                className="sr-only"
              />
            </label>

            <div className="min-w-0">
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] break-words leading-snug">
                {profile?.displayName || user.displayName || user.email}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)] mt-1">
                <span dir="ltr">{user.email}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[var(--accent-secondary)] dark:text-[var(--zahed-gold)]">
                  {roleLabel(role, lang)}
                </span>
                {calculateAgeFromBirthDate(profile?.birthDate) !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isAr
                        ? `${calculateAgeFromBirthDate(profile?.birthDate)} سنة`
                        : `${calculateAgeFromBirthDate(profile?.birthDate)} yrs`}
                    </span>
                  </>
                )}
                {profile?.country && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{getCountryLabel(profile.country, lang)}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isStaff && (
              <button
                type="button"
                onClick={() => navigate({ view: 'admin', tab: 'overview' })}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>{isAr ? 'لوحة التحكم الكاملة' : 'Open Admin CMS'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={openPermissionsSetupWizard}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Settings className="w-4 h-4 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />
              <span>{isAr ? 'الإعدادات والأذونات' : 'Settings & Permissions'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'my-library' })}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
            >
              {isAr ? 'مكتبتي وتذكيراتي' : 'My Library & Reminders'}
            </button>
            <button
              type="button"
              onClick={signOutUser}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] text-xs sm:text-sm font-semibold text-[var(--status-alert)] hover:bg-[var(--bg-surface-subtle)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
            </button>
          </div>
        </div>

        {/* Email Verification Notice if unverified */}
        {!isVerified && (
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
              <MailCheck className="w-5 h-5 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] shrink-0 mt-0.5" />
              <span>
                {isAr
                  ? 'حسابك غير مؤكد البريد بعد؛ يرجى فتح رابط التأكيد المرسل لبريدك لتفعيل المزامنة السحابية والصلاحيات.'
                  : 'Your email is not verified yet. Please click the verification link in your inbox to enable cloud sync and permissions.'}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  await resendVerification();
                  setProfileMessage(
                    isAr
                      ? 'تمت إعادة إرسال رابط التأكيد إلى بريدك.'
                      : 'Verification email resent.'
                  );
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                {isAr ? 'إعادة الإرسال' : 'Resend'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  const ok = await refreshVerification();
                  setProfileMessage(
                    ok
                      ? isAr
                        ? 'تم تأكيد بريدك الإلكتروني وتفعيل المزامنة السحابية!'
                        : 'Email verified and cloud sync enabled!'
                      : isAr
                        ? 'لم يُؤكد البريد بعد؛ يرجى الضغط على الرابط داخل بريدك أولاً.'
                        : 'Email still unverified; please click the link in your inbox first.'
                  );
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold cursor-pointer"
              >
                {isAr ? 'تحديث الحالة' : 'Refresh Status'}
              </button>
            </div>
          </div>
        )}

        {/* Section Tabs */}
        <div role="tablist" className="flex flex-wrap items-center gap-1.5 pt-2">
          {memberTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB: PROFILE */}
      {activeTab === 'profile' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveProfileDetails}
            className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                {isAr ? 'بيانات الملف الشخصي' : 'Personal Profile Details'}
              </h2>
              <label className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer">
                <Camera className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                <span>
                  {avatarUploading
                    ? isAr
                      ? 'جاري ضغط الصورة...'
                      : 'Compressing...'
                    : isAr
                      ? 'رفع صورة شخصية'
                      : 'Upload Photo'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarFileChange}
                  disabled={avatarUploading}
                  className="sr-only"
                />
              </label>
            </div>

            {avatarFeedback && (
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]">
                {avatarFeedback}
              </div>
            )}

            {profileMessage && (
              <div
                role="status"
                className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs font-medium text-[var(--status-approved)]"
              >
                {profileMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="profile-display-name"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {isAr ? 'الاسم المعروض' : 'Display Name'}
                </label>
                <input
                  id="profile-display-name"
                  type="text"
                  required
                  maxLength={100}
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profile-birth-date"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {isAr ? 'تاريخ الميلاد' : 'Date of Birth'}
                </label>
                <input
                  id="profile-birth-date"
                  type="date"
                  max={new Date().toISOString().slice(0, 10)}
                  min="1920-01-01"
                  value={editingBirthDate}
                  onChange={(e) => setEditingBirthDate(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {calculateAgeFromBirthDate(editingBirthDate) !== null && (
                  <p className="text-xs font-semibold text-[var(--accent-secondary)] dark:text-[var(--zahed-gold)]">
                    {isAr
                      ? `السن المحسوب تلقائياً: ${calculateAgeFromBirthDate(editingBirthDate)} سنة (${getAgeGroupLabel(getAgeGroupFromBirthDate(editingBirthDate), 'ar')})`
                      : `Auto-calculated age: ${calculateAgeFromBirthDate(editingBirthDate)} years (${getAgeGroupLabel(getAgeGroupFromBirthDate(editingBirthDate), 'en')})`}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profile-gender"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {isAr ? 'النوع' : 'Gender'}
                </label>
                <select
                  id="profile-gender"
                  value={editingGender}
                  onChange={(e) => setEditingGender(e.target.value as Gender)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                >
                  <option value="male">{getGenderLabel('male', lang)}</option>
                  <option value="female">{getGenderLabel('female', lang)}</option>
                  <option value="prefer_not_to_say">
                    {getGenderLabel('prefer_not_to_say', lang)}
                  </option>
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="profile-country"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {isAr ? 'البلد' : 'Country'}
                </label>
                <select
                  id="profile-country"
                  value={editingCountry}
                  onChange={(e) => setEditingCountry(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                >
                  <option value="">{isAr ? 'اختر البلد...' : 'Select country...'}</option>
                  {COUNTRY_OPTIONS.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="profile-bio"
                    className="block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {isAr ? 'نبذة شخصية عنك' : 'Personal Bio'}
                  </label>
                  <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                    {editingBio.length} / 400
                  </span>
                </div>
                <textarea
                  id="profile-bio"
                  rows={3}
                  maxLength={400}
                  value={editingBio}
                  onChange={(e) => setEditingBio(e.target.value)}
                  placeholder={
                    isAr
                      ? 'عرّفنا باهتماماتك المعرفية أو ما تحب قراءته وتعلمه في موسوعة الزاهد...'
                      : 'Tell us about your learning interests or what you enjoy reading...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={profileSaving}
              className="min-h-[44px] px-6 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {profileSaving
                ? isAr
                  ? 'جاري الحفظ...'
                  : 'Saving...'
                : isAr
                  ? 'حفظ بيانات الملف الشخصي'
                  : 'Save Profile Details'}
            </button>
          </form>

          <div className="lg:col-span-5 space-y-5">
          <AutoCacheAudioSettingCard />

          {/* Optional Hands-Free Accessible Voice Mode Setting Card (Synced with Rafiqi) */}
          <AccessibleVoiceSettingCard isAr={isAr} />

          {/* Simple Grey-to-Green Biometric Quick Sign-In Setting Card */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    bioProfile?.enabled
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-muted)]'
                  }`}
                >
                  {bioBusy ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Fingerprint className="w-4 h-4" />
                  )}
                </div>
                <span className="text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                  {isAr ? 'الدخول بالبصمة' : 'Biometric Sign-In'}
                </span>
              </div>
              <ZahedSwitch
                checked={Boolean(bioProfile?.enabled)}
                loading={bioBusy}
                disabled={!bioSupported && !bioProfile?.enabled}
                onChange={() => {
                  void handleToggleProfileBiometric();
                }}
                ariaLabel={isAr ? 'الدخول بالبصمة' : 'Biometric Sign-In'}
              />
            </div>
            {bioProfileFeedback && (
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {bioProfileFeedback}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {isAr ? 'ملخص الحساب والصلاحية' : 'Account & Access Summary'}
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                <dt className="text-[var(--text-muted)]">{isAr ? 'الدور الحالي' : 'Current Role'}</dt>
                <dd className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {roleLabel(role, lang)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                <dt className="text-[var(--text-muted)]">
                  {isAr ? 'تأكيد البريد الإلكتروني' : 'Email Verification'}
                </dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold">
                  {isVerified ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[var(--status-approved)]" />
                      <span className="text-[var(--status-approved)]">
                        {isAr ? 'مؤكد' : 'Verified'}
                      </span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 text-[var(--status-review)]" />
                      <span className="text-[var(--status-review)]">
                        {isAr ? 'بانتظار التأكيد' : 'Pending'}
                      </span>
                    </>
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                <dt className="text-[var(--text-muted)]">{isAr ? 'النوع' : 'Gender'}</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {getGenderLabel(profile?.gender, lang)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                <dt className="text-[var(--text-muted)]">{isAr ? 'السن' : 'Age'}</dt>
                <dd className="font-medium text-[var(--text-primary)] tabular-nums">
                  {calculateAgeFromBirthDate(profile?.birthDate) !== null
                    ? isAr
                      ? `${calculateAgeFromBirthDate(profile?.birthDate)} سنة`
                      : `${calculateAgeFromBirthDate(profile?.birthDate)} yrs`
                    : isAr
                      ? 'غير محدد'
                      : 'Not set'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                <dt className="text-[var(--text-muted)]">{isAr ? 'البلد' : 'Country'}</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {getCountryLabel(profile?.country, lang)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[var(--text-muted)]">
                  {isAr ? 'ضغط الصور التلقائي' : 'Auto Image Compression'}
                </dt>
                <dd className="font-medium text-[var(--status-approved)]">
                  {isAr ? 'مفعّل تلقائياً' : 'Active'}
                </dd>
              </div>
            </dl>
          </div>
          </div>

          {/* Million Dhikr Challenge Badges Summary */}
          <div className="lg:col-span-12 rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)]/15 border border-[var(--accent-gold-line)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {isAr ? 'شارات تحدي المليون للذكر' : 'Million Dhikr Challenge Badges'}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-snug">
                    {isAr
                      ? 'تقدّمك التراكمي عبر النجوم والأقمار والتيجان والشموس.'
                      : 'Your cumulative progression through Stars, Moons, Crowns, and Suns.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' })}
                className="min-h-[36px] px-3.5 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] cursor-pointer shrink-0"
              >
                {isAr ? 'فتح السبحة وتحدي المليون' : 'Open Tasbih & Challenges'}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {dhikrChallenges.slice(0, 4).map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-extrabold text-[var(--text-primary)] leading-snug break-words">
                      {isAr ? ch.titleAr : ch.titleEn}
                    </span>
                    <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums shrink-0">
                      {formatDigits(ch.count.toLocaleString('en-US'), isAr)} /{' '}
                      {formatDigits(ch.target.toLocaleString('en-US'), isAr)}
                    </span>
                  </div>
                  <ChallengeBadgeRow challengeId={ch.id} count={ch.count} isAr={isAr} compact />
                </div>
              ))}
            </div>
          </div>

          {/* Floating Jewel Preferences Card (Favorite Radio Channels + Preferred Reciters + Floating Mushaf Theme) */}
          <FloatingJewelPrefsCard isAr={isAr} />

          {/* Family Tree Card — Positioned cleanly at the VERY BOTTOM of Account Settings */}
          <div className="lg:col-span-12 rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                <GitBranch className="w-5 h-5" />
              </div>
              <div className="space-y-1 min-w-0">
                <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                  {isAr ? 'إعداد شجرة العائلة وربط الحسابات' : 'Family Tree & Account Linking'}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {isAr
                    ? 'حدّد موقعك في العائلة وأنشئ بطاقة مستقلة لكل فرد بزوجاته وأبنائه، مع إمكانية الربط المتبادل بحساباتهم الفعلية على الزاهد.'
                    : 'Set your place in the family, create cards for each relative with their spouses and children, and link accounts bidirectionally.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('family')}
              className="min-h-[42px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer hover:opacity-90"
            >
              <GitBranch className="w-4 h-4" />
              <span>
                {familyMembersCount > 0
                  ? isAr
                    ? `فتح شجرة العائلة (${familyMembersCount})`
                    : `Open Family Tree (${familyMembersCount})`
                  : isAr
                    ? 'افتح شجرة العائلة الآن'
                    : 'Open Family Tree Now'}
              </span>
            </button>
          </div>
        </section>
      )}

      {/* TAB: INTERACTIVE FAMILY TREE & PRIVATE FAMILY CHAT */}
      {activeTab === 'family' && (
        <FamilyTreeWorkspace
          defaultOwnerName={profile?.displayName || user.displayName || ''}
        />
      )}

      {/* TAB: SUPER ADMIN ROLE MANAGEMENT */}
      {activeTab === 'roles' && isSuperAdmin && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {isAr ? 'إدارة أدوار الأعضاء والمسؤولين' : 'Member Roles & Admin Management'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {isAr
                  ? 'يمكن للمسؤول الأعلى فقط تعديل الأدوار، وكل تعديل يُسجَّل تلقائياً في سجل التدقيق غير القابل للتلاعب.'
                  : 'Only Super Admins can assign roles. Every change is automatically recorded in the immutable Audit Log.'}
              </p>
            </div>
            <button
              type="button"
              onClick={loadRolesAndMembers}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${rolesLoading ? 'animate-spin' : ''}`} />
              <span>{isAr ? 'تحديث القائمة' : 'Refresh'}</span>
            </button>
          </div>

          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 text-xs sm:text-sm text-[var(--text-secondary)] space-y-1">
            <div className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)]" />
              <span>
                {isAr
                  ? 'المسؤولان الأعلى المعتمدان في قواعد السيرفر:'
                  : 'Bootstrapped Super Admins enforced in Server Rules:'}
              </span>
            </div>
            <p dir="ltr" className="font-mono text-xs text-[var(--text-primary)] text-start">
              {SUPER_ADMIN_EMAILS.join(' · ')}
            </p>
          </div>

          {roleFeedback && (
            <div
              role="status"
              className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-canvas)] px-4 py-3 text-xs sm:text-sm text-[var(--status-approved)]"
            >
              {roleFeedback}
            </div>
          )}

          {rolesLoading ? (
            <p className="text-sm text-[var(--text-muted)]">
              {isAr ? 'جاري تحميل قائمة الأعضاء...' : 'Loading registered members...'}
            </p>
          ) : membersList.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'لا يوجد أعضاء مسجلون بعد غير حسابك الحالي.'
                : 'No registered members yet.'}
            </p>
          ) : (
            <div className="space-y-3">
              {membersList.map((member) => {
                const isPermanentAdmin = isBootstrappedSuperAdminEmail(member.email);
                const currentAssigned: AssignableRole = isPermanentAdmin
                  ? 'super_admin'
                  : rolesMap[member.uid]?.role || 'member';

                return (
                  <div
                    key={member.uid}
                    className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[var(--text-primary)] break-words leading-snug">
                        {member.displayName}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]" dir="ltr">
                        {member.email}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {isPermanentAdmin ? (
                        <span className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                          {isAr ? 'مسؤول أعلى أساسي' : 'Primary Super Admin'}
                        </span>
                      ) : (
                        <select
                          aria-label={`Role for ${member.email}`}
                          value={currentAssigned}
                          onChange={(e) =>
                            handleAssignRole(member, e.target.value as AssignableRole)
                          }
                          className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs sm:text-sm text-[var(--text-primary)] cursor-pointer"
                        >
                          {ASSIGNABLE_ROLES.map((r) => (
                            <option key={r} value={r}>
                              {roleLabel(r, lang)}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB: AUDIT LOG (SUPER ADMIN ONLY) */}
      {activeTab === 'audit' && isSuperAdmin && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {isAr ? 'سجل التدقيق (Audit Log)' : 'Immutable Audit Log'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                {isAr
                  ? 'سجل محمي لا يمكن تعديله أو حذفه، يوثّق من عدّل ماذا ومتى.'
                  : 'Append-only server-protected record of who changed what and when.'}
              </p>
            </div>
            <button
              type="button"
              onClick={loadAuditLogs}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${auditLoading ? 'animate-spin' : ''}`} />
              <span>{isAr ? 'تحديث' : 'Refresh'}</span>
            </button>
          </div>

          {auditLoading ? (
            <p className="text-sm text-[var(--text-muted)]">
              {isAr ? 'جاري تحميل سجل التدقيق...' : 'Loading audit log...'}
            </p>
          ) : auditLogs.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'لا توجد عمليات مسجّلة في سجل التدقيق بعد. سيظهر هنا كل تغيير في الصلاحيات أو المحتوى تلقائياً.'
                : 'No audit events recorded yet. Role and editorial actions will appear here automatically.'}
            </p>
          ) : (
            <div className="space-y-2.5">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {log.action} · {log.targetCollection}
                    </span>
                    <span className="tabular-nums">
                      {log.createdAt ? new Date(log.createdAt).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US') : ''}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{log.summary}</p>
                  <div className="text-xs text-[var(--text-muted)]" dir="ltr">
                    {log.actorEmail} ({roleLabel(log.actorRole, lang)})
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB: LIVE SECURITY VERIFICATION */}
      {activeTab === 'security' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {isAr
                ? 'اختبار الأمان الحيّ لحماية الحساب والبيانات'
                : 'Live Account & Data Protection Verification'}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {isAr
                ? 'يجري هذا الاختبار فحصاً فورياً للتأكد من أن صلاحيات الحساب وقواعد حماية البيانات تمنع أي تعديل غير مصرح به.'
                : 'Runs live protection probes to verify that account permissions and data security rules block unauthorized changes.'}
            </p>
          </div>

          <button
            type="button"
            disabled={securityRunning}
            onClick={runLiveSecurityRulesTest}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold cursor-pointer disabled:opacity-60"
          >
            {securityRunning
              ? isAr
                ? 'جاري فحص قواعد الأمان...'
                : 'Running probes...'
              : isAr
                ? 'تشغيل اختبار الأمان الآن'
                : 'Run Live Security Test'}
          </button>

          {securityResults && (
            <div className="space-y-3 pt-2">
              {securityResults.map((res) => (
                <div
                  key={res.name}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-sm font-bold">
                    <span className="text-[var(--text-primary)]">{res.name}</span>
                    <span
                      className={
                        res.passed
                          ? 'text-[var(--status-approved)]'
                          : 'text-[var(--status-alert)]'
                      }
                    >
                      {res.passed
                        ? isAr
                          ? 'محمي بنجاح ✓'
                          : 'Protected ✓'
                        : isAr
                          ? 'تحتاج مراجعة ✗'
                          : 'Failed ✗'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{res.detail}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

const AccessibleVoiceSettingCard: React.FC<{ isAr: boolean }> = ({ isAr }) => {
  const [enabled, setEnabled] = useState<boolean>(() => loadAccessibleVoiceMode());

  useEffect(() => {
    const onSync = (e: Event) => {
      const custom = e as CustomEvent<{ enabled?: boolean }>;
      if (typeof custom.detail?.enabled === 'boolean') {
        setEnabled(custom.detail.enabled);
      }
    };
    window.addEventListener(ACCESSIBLE_VOICE_EVENT, onSync);
    return () => window.removeEventListener(ACCESSIBLE_VOICE_EVENT, onSync);
  }, []);

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    saveAccessibleVoiceMode(next);
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              enabled
                ? 'bg-emerald-600 text-white'
                : 'bg-[var(--bg-canvas)] text-[var(--text-muted)]'
            }`}
          >
            <AudioLines className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block text-sm font-bold text-[var(--text-primary)] leading-snug">
              {isAr ? 'الوضع الصوتي الميسّر في رفيقي' : 'Accessible Voice Mode in Rafiqi'}
            </span>
            <span className="block text-[11px] text-[var(--text-muted)] leading-snug">
              {isAr
                ? 'اختياري لضعاف البصر والمكفوفين · إرسال تلقائي بعد ٣ ثوانٍ أو «إرسال» وتحكّم صوتي كامل'
                : 'Optional hands-free mode · 3s silence auto-send & voice section control'}
            </span>
          </div>
        </div>
        <ZahedSwitch
          checked={enabled}
          onChange={handleToggle}
          ariaLabel={isAr ? 'الوضع الصوتي الميسّر في رفيقي' : 'Accessible Voice Mode in Rafiqi'}
        />
      </div>
    </div>
  );
};

