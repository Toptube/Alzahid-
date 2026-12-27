import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Eye,
  EyeOff,
  Fingerprint,
  Loader2,
  LogIn,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { isNativeAppShell, mapAuthErrorMessage, useAuth } from '../../context/AuthContext';
import {
  BIOMETRIC_STATE_CHANGED_EVENT,
  getBiometricWantedPreference,
  isBiometricSupported,
  loadBiometricProfile,
  registerBiometricForAccount,
  verifyBiometricLogin,
  type BiometricDeviceProfile,
} from '../../lib/biometricAuthService';

import type { AppLocale } from '../../i18n/languages';

export const OPEN_WELCOME_AUTH_EVENT = 'zahed:open-welcome-auth';
export const FOUNDER_MODAL_CLOSED_EVENT = 'zahed:founder-modal-closed';

const GUEST_DISMISSED_KEY = 'zahed_welcome_auth_dismissed_v1';
const FIRST_REMINDER_MS = 150_000; // 2.5 minutes
const REPEAT_REMINDER_MS = 180_000; // 3 minutes after dismissal

const GUEST_REMINDER_COPY_9: Record<
  AppLocale,
  { title: string; body: string; cta: string; later: string }
> = {
  ar: {
    title: 'احفظ رحلتك الإيمانية ومكتبتك في «الزاهد»',
    body: 'سجّل دخولك مجاناً لحفظ «مكتبتي» والمفضلة، ومواصلة التلاوة والحفظ وحواديت الأطفال من حيث توقفت عبر جميع أجهزتك.',
    cta: 'تسجيل الدخول',
    later: 'لاحقاً',
  },
  en: {
    title: 'Save Your Library & Progress in Al-Zahid',
    body: 'Sign in free to save bookmarks, resume Quran reading, memorization & bedtime stories where you left off, and sync across devices.',
    cta: 'Sign In',
    later: 'Later',
  },
  es: {
    title: 'Guarda tu biblioteca y progreso en Al-Zahid',
    body: 'Inicia sesión gratis para guardar favoritos, continuar tu lectura del Corán y cuentos infantiles desde donde los dejaste.',
    cta: 'Iniciar sesión',
    later: 'Luego',
  },
  fr: {
    title: 'Sauvegardez votre bibliothèque dans Al-Zahid',
    body: 'Connectez-vous gratuitement pour enregistrer vos favoris et reprendre la lecture du Coran et les histoires du soir là où vous vous êtes arrêté.',
    cta: 'Se connecter',
    later: 'Plus tard',
  },
  nl: {
    title: 'Bewaar je bibliotheek en voortgang in Al-Zahid',
    body: 'Log gratis in om bladwijzers op te slaan en direct verder te gaan met Koranlezen, memorisatie en bedtijdverhalen op al je apparaten.',
    cta: 'Inloggen',
    later: 'Later',
  },
  de: {
    title: 'Speichere deine Bibliothek & Fortschritte in Al-Zahid',
    body: 'Melde dich kostenlos an, um Lesezeichen zu speichern und Koranlesen sowie Gute-Nacht-Geschichten genau dort fortzusetzen.',
    cta: 'Anmelden',
    later: 'Später',
  },
  tr: {
    title: 'Kütüphaneni ve İlerlemeni Al-Zahid’de Kaydet',
    body: 'Yer imlerini kaydetmek, Kur’an tilavetine, ezbere ve çocuk masallarına kaldığın yerden devam etmek için ücretsiz giriş yap.',
    cta: 'Giriş Yap',
    later: 'Sonra',
  },
  id: {
    title: 'Simpan Perpustakaan & Progresmu di Al-Zahid',
    body: 'Masuk gratis untuk menyimpan bookmark serta melanjutkan bacaan Al-Qur’an, hafalan, dan dongeng anak dari bagian terakhir.',
    cta: 'Masuk',
    later: 'Nanti',
  },
  it: {
    title: 'Salva la tua libreria e i progressi in Al-Zahid',
    body: 'Accedi gratis per salvare i segnalibri e riprendere la lettura del Corano e le fiabe della buonanotte da dove avevi lasciato.',
    cta: 'Accedi',
    later: 'Più tardi',
  },
};

export function openWelcomeAuthModal(mode: 'login' | 'signup' = 'login'): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_WELCOME_AUTH_EVENT, { detail: { mode } }));
  }
}

export const WelcomeAuthModal: React.FC = () => {
  const { lang, locale, route } = useApp();
  const {
    authReady,
    user,
    signInWithGoogle,
    signInWithNativeBridgeCode,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
  } = useAuth();
  const isAr = lang === 'ar';
  const isNativeShell = isNativeAppShell();
  const reminderCopy = GUEST_REMINDER_COPY_9[locale] || GUEST_REMINDER_COPY_9.en;

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bioLoading, setBioLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showQuickCodeBox, setShowQuickCodeBox] = useState(false);
  const [quickCodeInput, setQuickCodeInput] = useState('');

  // Device biometric status & simple grey-to-green opt-in toggle
  const [bioSupported, setBioSupported] = useState(false);
  const [bioProfile, setBioProfile] = useState<BiometricDeviceProfile | null>(() =>
    loadBiometricProfile()
  );
  const [enableBioOnAuth, setEnableBioOnAuth] = useState<boolean>(() =>
    getBiometricWantedPreference()
  );

  // 2-minute guest browsing reminder banner
  const [guestTimerArmed, setGuestTimerArmed] = useState(false);
  const [showGuestReminder, setShowGuestReminder] = useState(false);

  const syncBiometricState = useCallback(() => {
    setBioProfile(loadBiometricProfile());
    if (getBiometricWantedPreference()) {
      setEnableBioOnAuth(true);
    }
  }, []);

  useEffect(() => {
    void isBiometricSupported().then(setBioSupported);
    window.addEventListener(BIOMETRIC_STATE_CHANGED_EVENT, syncBiometricState);
    return () => {
      window.removeEventListener(BIOMETRIC_STATE_CHANGED_EVENT, syncBiometricState);
    };
  }, [syncBiometricState]);

  // Close modal and hide reminder immediately once signed in
  useEffect(() => {
    if (user) {
      setOpen(false);
      setShowGuestReminder(false);
      setGuestTimerArmed(false);
      setError(null);
    }
  }, [user]);

  // Open automatically right after FounderMessageModal closes (only for guests)
  useEffect(() => {
    let delayTimer: number | undefined;
    const onFounderClosed = () => {
      if (!authReady || user) return;
      try {
        if (sessionStorage.getItem(GUEST_DISMISSED_KEY) === '1') {
          setGuestTimerArmed(true);
          return;
        }
      } catch {
        // ignore
      }
      delayTimer = window.setTimeout(() => {
        setError(null);
        setOpen(true);
      }, 180);
    };

    const onOpenManual = (ev: Event) => {
      const custom = ev as CustomEvent<{ mode?: 'login' | 'signup' }>;
      if (custom.detail?.mode) setMode(custom.detail.mode);
      setError(null);
      setShowGuestReminder(false);
      setOpen(true);
    };

    window.addEventListener(FOUNDER_MODAL_CLOSED_EVENT, onFounderClosed);
    window.addEventListener(OPEN_WELCOME_AUTH_EVENT, onOpenManual);
    return () => {
      if (delayTimer) window.clearTimeout(delayTimer);
      window.removeEventListener(FOUNDER_MODAL_CLOSED_EVENT, onFounderClosed);
      window.removeEventListener(OPEN_WELCOME_AUTH_EVENT, onOpenManual);
    };
  }, [authReady, user]);

  // If guest landed on a deep route (no FounderMessageModal), arm the 2-minute reminder automatically
  useEffect(() => {
    if (!authReady || user) return;
    try {
      const isEmbed =
        new URLSearchParams(window.location.search).get('embed') === '1' ||
        new URLSearchParams(window.location.search).get('embed') === 'true';
      if (isEmbed) return;
      const pathname = window.location.pathname || '/';
      const founderSeen =
        localStorage.getItem('zahed_founder_letter_seen_v3') === '1' ||
        sessionStorage.getItem('zahed_founder_letter_seen_v2') === '1' ||
        sessionStorage.getItem('zahed_founder_letter_seen_v1') === '1';
      if (pathname !== '/' || founderSeen) {
        setGuestTimerArmed(true);
      }
    } catch {
      // ignore
    }
  }, [authReady, user]);

  // Polite periodic guest sign-in reminder (first after 2.5 min, repeats every 3 min if dismissed)
  const [reminderCycle, setReminderCycle] = useState(0);

  useEffect(() => {
    if (!guestTimerArmed || !authReady || user || open || showGuestReminder || route.view === 'account') {
      return;
    }
    const delayMs = reminderCycle === 0 ? FIRST_REMINDER_MS : REPEAT_REMINDER_MS;
    const timer = window.setTimeout(() => {
      setShowGuestReminder(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [guestTimerArmed, authReady, user, open, showGuestReminder, reminderCycle, route.view]);

  const handleContinueAsGuest = () => {
    setOpen(false);
    setError(null);
    try {
      sessionStorage.setItem(GUEST_DISMISSED_KEY, '1');
    } catch {
      // ignore
    }
    setGuestTimerArmed(true);
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithGoogle();
      if (enableBioOnAuth && bioSupported) {
        // Register biometric link right after Google sign-in succeeds
        const { auth } = await import('../../lib/firebase');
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
      setOpen(false);
    } catch (err) {
      setError(mapAuthErrorMessage(err, lang));
    } finally {
      setLoading(false);
    }
  };

  const handleQuickCodeSubmit = async () => {
    const cleaned = quickCodeInput.trim();
    if (!cleaned) {
      setError(isAr ? 'يرجى لصق رمز الدخول السريع أولاً.' : 'Please paste your quick sign-in code first.');
      return;
    }
    setError(null);
    setSuccessMsg(null);
    setLoading(true);
    try {
      await signInWithNativeBridgeCode(cleaned);
    } catch (err) {
      setError(mapAuthErrorMessage(err, lang));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    const trimmedEmail = email.replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF\s]/g, '');
    if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح بدون مسافات.'
          : 'Please enter a valid email address without spaces.'
      );
      return;
    }
    if (mode === 'reset') {
      setLoading(true);
      try {
        await resetPassword(trimmedEmail);
        setSuccessMsg(
          isAr
            ? 'تم إرسال رابط تعيين أو استعادة كلمة المرور إلى بريدك الإلكتروني. افحص البريد الوارد أو الرسائل غير المرغوب فيها.'
            : 'A password reset link has been sent to your email. Please check your inbox or spam folder.'
        );
      } catch (err) {
        setError(mapAuthErrorMessage(err, lang));
      } finally {
        setLoading(false);
      }
      return;
    }
    if (password.length < 6) {
      setError(
        isAr
          ? 'يرجى إدخال البريد الإلكتروني وكلمة مرور من ٦ أحرف على الأقل.'
          : 'Please enter your email and a password of at least 6 characters.'
      );
      return;
    }
    if (mode === 'signup' && !fullName.trim()) {
      setError(isAr ? 'يرجى كتابة الاسم.' : 'Please enter your name.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        await signUpWithEmail(fullName.trim(), trimmedEmail, password);
      } else {
        await signInWithEmail(trimmedEmail, password);
      }

      if (enableBioOnAuth && bioSupported) {
        await registerBiometricForAccount({
          email: trimmedEmail,
          displayName: fullName.trim() || trimmedEmail,
          provider: 'password',
          password,
        });
      }
      setOpen(false);
    } catch (err) {
      setError(mapAuthErrorMessage(err, lang));
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricSignIn = async () => {
    setError(null);
    setBioLoading(true);
    try {
      const verified = await verifyBiometricLogin();
      if (!verified.ok) {
        if (!verified.cancelled) {
          setError(isAr ? verified.messageAr : verified.messageEn);
        }
        return;
      }

      if (verified.provider === 'password' && verified.email && verified.password) {
        await signInWithEmail(verified.email, verified.password);
        setOpen(false);
      } else if (verified.provider === 'google' && verified.refreshToken) {
        try {
          await signInWithNativeBridgeCode(verified.refreshToken);
          setOpen(false);
        } catch {
          await signInWithGoogle();
          setOpen(false);
        }
      } else if (verified.provider === 'google') {
        await signInWithGoogle();
        setOpen(false);
      } else {
        setError(
          isAr
            ? 'سجّل دخولك مرة واحدة ثم فعّل البصمة لربط حسابك.'
            : 'Sign in once and enable biometrics to link your account.'
        );
      }
    } catch (err) {
      setError(mapAuthErrorMessage(err, lang));
    } finally {
      setBioLoading(false);
    }
  };

  return (
    <>
      {/* Polite Periodic Guest Sign-In Reminder (Every 2.5–3 min when not signed in) */}
      {showGuestReminder && !user && !open && route.view !== 'account' && (
        <div
          role="region"
          aria-label={reminderCopy.title}
          className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:start-1/2 sm:-translate-x-1/2 z-[85] max-w-lg w-auto sm:w-full animate-fadeIn"
        >
          <div className="rounded-2xl border border-[var(--zahed-gold)]/70 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] shadow-2xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/40 flex items-center justify-center shrink-0 mt-0.5">
                <BookOpen className="w-4 h-4 text-[var(--zahed-gold)]" />
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="text-xs sm:text-[13px] font-bold text-[var(--zahed-gold)] leading-snug">
                  {reminderCopy.title}
                </p>
                <p className="text-[11px] sm:text-xs text-white/90 leading-relaxed">
                  {reminderCopy.body}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowGuestReminder(false);
                  setOpen(true);
                }}
                className="min-h-[34px] px-3.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-extrabold cursor-pointer hover:opacity-95 whitespace-nowrap"
              >
                {reminderCopy.cta}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowGuestReminder(false);
                  setReminderCycle((c) => c + 1);
                }}
                className="min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold text-white/80 hover:bg-white/10 cursor-pointer whitespace-nowrap"
              >
                {reminderCopy.later}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowGuestReminder(false);
                  setReminderCycle((c) => c + 1);
                }}
                aria-label={reminderCopy.later}
                className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--zahed-ivory)]/75 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sleek Post-Dedication Welcome Sign-In Modal */}
      {open && !user && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-auth-title"
          className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-5 bg-[var(--zahed-midnight)]/75 backdrop-blur-sm animate-fadeIn"
        >
          <div className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl">
            {/* Compact Warm Header */}
            <div className="px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-start justify-between gap-3">
              <div>
                <h2
                  id="welcome-auth-title"
                  className="font-editorial text-lg sm:text-xl font-bold leading-snug"
                >
                  {isAr ? 'مرحباً بك في عائلة الزاهد' : 'Welcome to Al-Zahid Family'}
                </h2>
                <p className="text-xs text-[var(--zahed-ivory)]/80 mt-0.5">
                  {isAr
                    ? 'سجّل دخولك لحفظ مصحفك وأورادك ومزامنة حسابك'
                    : 'Sign in to save your Quran progress & sync across devices'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleContinueAsGuest}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--zahed-ivory)]/80 hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4">
              {/* One-Tap Biometric Quick Sign-In (when enabled on this device) */}
              {bioProfile?.enabled && bioSupported && (
                <button
                  type="button"
                  disabled={bioLoading || loading}
                  onClick={handleBiometricSignIn}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2.5 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {bioLoading ? (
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

              {/* Google Sign-In */}
              <button
                type="button"
                disabled={loading || bioLoading}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-sm font-semibold text-[var(--text-primary)] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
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
                <span>{isAr ? 'المتابعة بحساب Google' : 'Continue with Google'}</span>
              </button>

              {isNativeShell && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setShowQuickCodeBox((prev) => !prev)}
                    className="w-full text-center text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--zahed-gold)] underline underline-offset-4 cursor-pointer"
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
                        className="flex-1 h-10 px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)] focus:border-[var(--zahed-gold)] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={loading}
                        onClick={handleQuickCodeSubmit}
                        className="px-3.5 h-10 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-bold text-xs shrink-0 cursor-pointer disabled:opacity-60"
                      >
                        {isAr ? 'تفعيل' : 'Apply'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Compact Mode Switcher */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className={`h-9 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'دخول' : 'Sign In'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className={`h-9 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'حساب جديد' : 'Sign Up'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('reset');
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className={`h-9 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    mode === 'reset'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{isAr ? 'نسيت الكلمة؟' : 'Reset'}</span>
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[var(--status-alert)]/40 bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--status-alert)] leading-relaxed"
                >
                  {error}
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--status-approved)] leading-relaxed"
                >
                  {successMsg}
                </div>
              )}

              {/* Compact Email & Password Form */}
              <form noValidate onSubmit={handleEmailSubmit} className="space-y-3">
                {mode === 'signup' && (
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={isAr ? 'الاسم الكامل' : 'Full Name'}
                    className="w-full h-11 px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--zahed-gold)] focus:outline-none"
                  />
                )}

                <input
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
                  className="w-full h-11 px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--zahed-gold)] focus:outline-none text-start"
                />

                {mode !== 'reset' && (
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isAr ? 'كلمة المرور' : 'Password'}
                      className="w-full h-11 ps-3.5 pe-11 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--zahed-gold)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide' : 'Show'}
                      className="w-9 h-9 absolute top-1/2 -translate-y-1/2 end-1 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                )}

                {/* Simple Grey-to-Green Biometric Toggle Switch */}
                {bioSupported && mode !== 'reset' && (
                  <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                      <Fingerprint
                        className={`w-4 h-4 shrink-0 ${
                          enableBioOnAuth ? 'text-emerald-600' : 'text-[var(--text-muted)]'
                        }`}
                      />
                      <span>{isAr ? 'تفعيل الدخول بالبصمة' : 'Enable Biometric Sign-In'}</span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enableBioOnAuth}
                      onClick={() => setEnableBioOnAuth((prev) => !prev)}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        enableBioOnAuth ? 'bg-emerald-600' : 'bg-zinc-400/70 dark:bg-zinc-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform ${
                          enableBioOnAuth
                            ? isAr
                              ? '-translate-x-5.5'
                              : 'translate-x-5.5'
                            : isAr
                              ? '-translate-x-1'
                              : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || bioLoading}
                  className="w-full h-11 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 disabled:opacity-60"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {mode === 'signup'
                      ? isAr
                        ? 'إنشاء الحساب'
                        : 'Create Account'
                      : mode === 'reset'
                        ? isAr
                          ? 'إرسال رابط تعيين كلمة المرور'
                          : 'Send Password Reset Link'
                        : isAr
                          ? 'دخول'
                          : 'Sign In'}
                  </span>
                </button>
              </form>

              {/* Quiet Secondary Option: Continue as Guest */}
              <div className="pt-1 border-t border-[var(--border-hairline)] text-center">
                <button
                  type="button"
                  onClick={handleContinueAsGuest}
                  className="w-full h-10 rounded-xl text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors cursor-pointer"
                >
                  {isAr ? 'الدخول كزائر' : 'Continue as Guest'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
