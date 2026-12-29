import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  browserPopupRedirectResolver,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  type User,
} from 'firebase/auth';
import { Check, CheckCircle2, Copy, ExternalLink, Loader2, ShieldCheck } from 'lucide-react';
import { auth, googleProvider } from '../../lib/firebase';

const BRIDGE_STORAGE_KEY = 'zahed_native_auth_bridge_params_v3';
const BRIDGE_TTL_MS = 5 * 60 * 1000;

interface BridgeParams {
  platform: 'android' | 'desktop';
  nonce: string;
  port?: number;
}

interface StoredBridgeState extends BridgeParams {
  redirectPending?: boolean;
  savedAt: number;
}

export function getNativeAuthBridgeParams(): BridgeParams | null {
  if (typeof window === 'undefined') return null;
  try {
    const search = new URLSearchParams(window.location.search);
    const platform = search.get('native_auth');
    if (platform === 'android' || platform === 'desktop') {
      const nonce = (search.get('nonce') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
      const rawPort = Number(search.get('port') || '0');
      const port =
        platform === 'desktop' && Number.isInteger(rawPort) && rawPort >= 1024 && rawPort <= 65535
          ? rawPort
          : undefined;
      return { platform, nonce, port };
    }

    // ONLY resume from sessionStorage if signInWithRedirect was explicitly triggered moments ago
    // (never hijack normal browser visits to alzahed.ai.studio!)
    const saved = sessionStorage.getItem(BRIDGE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<StoredBridgeState>;
      const fresh =
        typeof parsed.savedAt === 'number' && Date.now() - parsed.savedAt < BRIDGE_TTL_MS;
      if (
        fresh &&
        parsed.redirectPending === true &&
        (parsed.platform === 'android' || parsed.platform === 'desktop')
      ) {
        return {
          platform: parsed.platform,
          nonce: typeof parsed.nonce === 'string' ? parsed.nonce : '',
          port:
            typeof parsed.port === 'number' && parsed.port >= 1024 && parsed.port <= 65535
              ? parsed.port
              : undefined,
        };
      }
      sessionStorage.removeItem(BRIDGE_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function buildDirectAppReturnUrl(params: BridgeParams, refreshToken: string): string {
  const qs = new URLSearchParams();
  qs.set('rt', refreshToken);
  if (params.nonce) qs.set('n', params.nonce);

  if (params.platform === 'desktop' && params.port) {
    return `http://127.0.0.1:${params.port}/__native_auth_callback?${qs.toString()}`;
  }

  // Samsung Internet & standard Android browsers prefer direct scheme URL; Chrome prefers intent://
  const schemeUrl = `alzahid://auth-callback?${qs.toString()}`;
  const isAndroidChrome =
    typeof navigator !== 'undefined' &&
    /Android/i.test(navigator.userAgent) &&
    /Chrome/i.test(navigator.userAgent) &&
    !/SamsungBrowser/i.test(navigator.userAgent);

  if (isAndroidChrome) {
    return `intent://auth-callback?${qs.toString()}#Intent;scheme=alzahid;package=com.alzahid.encyclopedia;end`;
  }
  return schemeUrl;
}

export const NativeAuthBridgePage: React.FC<{ params: BridgeParams }> = ({ params }) => {
  const [busy, setBusy] = useState(false);
  const [checkingExisting, setCheckingExisting] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [returnUrl, setReturnUrl] = useState<string | null>(null);
  const [quickCode, setQuickCode] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [accountLabel, setAccountLabel] = useState<string>('');
  const [handedOff, setHandedOff] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!returnUrl) return;
    const handleVisibility = () => {
      if (document.hidden) {
        setHandedOff(true);
      }
    };
    const handlePageHide = () => {
      setHandedOff(true);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [returnUrl]);

  const completeWithFirebaseUser = useCallback(
    async (firebaseUser: User) => {
      if (completedRef.current) return;
      completedRef.current = true;
      setErrorMsg(null);
      setBusy(true);
      try {
        await firebaseUser.getIdToken(false);
        const refreshToken = (firebaseUser.refreshToken || '').trim();
        if (!refreshToken) {
          completedRef.current = false;
          setErrorMsg('تعذّر قراءة جلسة الحساب. يرجى المحاولة مرة أخرى.');
          setBusy(false);
          return;
        }
        try {
          sessionStorage.removeItem(BRIDGE_STORAGE_KEY);
        } catch {
          // ignore
        }

        const directUrl = buildDirectAppReturnUrl(params, refreshToken);
        setAccountLabel(firebaseUser.displayName || firebaseUser.email || '');
        setQuickCode(`ZAHED-AUTH:${refreshToken}`);
        setReturnUrl(directUrl);
        setBusy(false);

        // Attempt automatic handoff back to Al-Zahid app.
        // CRITICAL: NEVER call window.close() on Android!
        // Mobile Chrome & Samsung Internet sometimes block automatic custom-scheme redirects
        // without a direct tap — calling window.close() would destroy the tab BEFORE the user
        // taps «العودة إلى تطبيق الزاهد الآن» and kick them back to the app empty-handed!
        try {
          window.location.href = directUrl;
        } catch {
          // User can tap the single gold return button below (100% genuine user gesture)
        }

        if (params.platform === 'desktop') {
          window.setTimeout(() => {
            try {
              window.close();
            } catch {
              // ignore
            }
          }, 1200);
        }
      } catch {
        completedRef.current = false;
        setErrorMsg('انتهت صلاحية الجلسة السابقة. اضغط بالأسفل لتسجيل الدخول بحساب جوجل.');
        setBusy(false);
      }
    },
    [params]
  );

  // Auto-detect existing browser session OR redirect result and hand off immediately
  useEffect(() => {
    let active = true;

    const unsub = onAuthStateChanged(auth, (u) => {
      if (!active) return;
      setCheckingExisting(false);
      if (u && !completedRef.current) {
        void completeWithFirebaseUser(u);
      }
    });

    let hasPendingRedirect = false;
    try {
      const saved = sessionStorage.getItem(BRIDGE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoredBridgeState>;
        hasPendingRedirect = parsed.redirectPending === true;
      }
    } catch {
      hasPendingRedirect = false;
    }

    if (hasPendingRedirect) {
      getRedirectResult(auth, browserPopupRedirectResolver)
        .then((result) => {
          if (!active) return;
          try {
            sessionStorage.removeItem(BRIDGE_STORAGE_KEY);
          } catch {
            // ignore
          }
          if (result?.user && !completedRef.current) {
            void completeWithFirebaseUser(result.user);
          }
        })
        .catch(() => {
          // ignore if no redirect was pending
        });
    }

    return () => {
      active = false;
      unsub();
    };
  }, [completeWithFirebaseUser]);

  const handleStartGoogleSignIn = async () => {
    setErrorMsg(null);
    setBusy(true);
    try {
      const result = await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
      await completeWithFirebaseUser(result.user);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code || '')
          : '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/cancelled-popup-request'
      ) {
        try {
          const state: StoredBridgeState = {
            ...params,
            redirectPending: true,
            savedAt: Date.now(),
          };
          sessionStorage.setItem(BRIDGE_STORAGE_KEY, JSON.stringify(state));
          await signInWithRedirect(auth, googleProvider, browserPopupRedirectResolver);
          return;
        } catch {
          try {
            sessionStorage.removeItem(BRIDGE_STORAGE_KEY);
          } catch {
            // ignore
          }
          setErrorMsg('تعذّر فتح نافذة تسجيل الدخول. يرجى المحاولة مرة أخرى.');
        }
      } else if (code === 'auth/popup-closed-by-user') {
        setErrorMsg('تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية. يمكنك المحاولة مرة أخرى.');
      } else {
        setErrorMsg('تعذّر إتمام تسجيل الدخول حالياً. يرجى التأكد من الاتصال والمحاولة مجدداً.');
      }
      setBusy(false);
    }
  };

  const handleCopyQuickCode = async () => {
    if (!quickCode) return;
    try {
      await navigator.clipboard.writeText(quickCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 3000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center p-4 bg-[#071E22] text-[#F5EFE2]"
    >
      <div className="w-full max-w-sm rounded-3xl border border-[#C89B3C]/40 bg-[#0B2C2D] p-6 sm:p-8 shadow-2xl space-y-5 text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl border border-[#C89B3C]/60 bg-[#071E22] flex items-center justify-center shadow-lg">
          {returnUrl ? (
            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
          ) : (
            <ShieldCheck className="w-7 h-7 text-[#C89B3C]" />
          )}
        </div>

        <div className="space-y-1.5">
          <h1 className="text-xl font-extrabold text-[#F5EFE2]">
            {returnUrl
              ? handedOff
                ? 'تم تحويل تسجيل الدخول إلى التطبيق'
                : 'تم التحقق بحساب جوجل بنجاح'
              : checkingExisting || busy
                ? 'جارٍ إتمام الدخول...'
                : 'تسجيل الدخول إلى تطبيق الزاهد'}
          </h1>
          <p className="text-xs sm:text-sm text-[#D9CEB8] leading-relaxed">
            {returnUrl
              ? handedOff
                ? 'تم إرسال تسجيل الدخول إلى تطبيق الزاهد بنجاح. يمكنك إغلاق هذه الصفحة، أو الضغط بالأسفل للعودة للتطبيق مجدداً.'
                : accountLabel
                  ? `تم تأكيد حسابك (${accountLabel}). إذا لم يعد التطبيق تلقائياً، اضغط الزر بالأسفل للعودة فوراً.`
                  : 'تم التحقق بنجاح. إذا لم يعد التطبيق تلقائياً، اضغط الزر بالأسفل للعودة فوراً.'
              : checkingExisting || busy
                ? 'يرجى الانتظار لحظة واحدة...'
                : 'اضغط بالأسفل لاختيار حسابك في جوجل والعودة مباشرة إلى التطبيق.'}
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/40 bg-rose-950/50 px-4 py-3 text-xs text-rose-200 leading-relaxed"
          >
            {errorMsg}
          </div>
        )}

        {returnUrl ? (
          <div className="space-y-2.5">
            <a
              href={returnUrl}
              className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#C89B3C] text-[#071E22] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg hover:opacity-95 transition-opacity"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>العودة إلى تطبيق الزاهد الآن</span>
            </a>

            {quickCode && (
              <button
                type="button"
                onClick={handleCopyQuickCode}
                className="w-full min-h-[42px] px-4 py-2 rounded-xl border border-[#C89B3C]/30 bg-[#071E22]/60 text-[#D9CEB8] text-xs font-semibold inline-flex items-center justify-center gap-2 hover:border-[#C89B3C]/60 transition-colors cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-emerald-300">تم نسخ الرمز — الصقه داخل التطبيق</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 shrink-0" />
                    <span>نسخ رمز الدخول السريع (عند تعذّر العودة)</span>
                  </>
                )}
              </button>
            )}
          </div>
        ) : checkingExisting ? (
          <div className="py-3 inline-flex items-center justify-center gap-2 text-sm text-[#D9CEB8]">
            <Loader2 className="w-5 h-5 animate-spin text-[#C89B3C]" />
          </div>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={handleStartGoogleSignIn}
            className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#C89B3C] text-[#071E22] font-extrabold text-sm inline-flex items-center justify-center gap-2.5 shadow-lg hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
          >
            {busy ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
            )}
            <span>{busy ? 'جارٍ المتابعة...' : 'المتابعة بحساب جوجل'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
