import React, { useCallback, useEffect, useState } from 'react';
import {
  getRedirectResult,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  type UserCredential,
} from 'firebase/auth';
import { CheckCircle2, ExternalLink, Loader2, ShieldCheck } from 'lucide-react';
import { auth } from '../../lib/firebase';

const BRIDGE_STORAGE_KEY = 'zahed_native_auth_bridge_params_v2';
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

/**
 * Dedicated GoogleAuthProvider for the Native Auth Bridge.
 * Adding explicit `email` + `profile` scopes switches Firebase's OAuth flow from
 * `response_type=id_token` (which embeds an internal Firebase-only `nonce` that cannot
 * be replayed via `signInWithCredential`) to `response_type=code`, returning BOTH a
 * verifiable Google `oauthAccessToken` (zero nonce!) AND a nonce-free `oauthIdToken`.
 */
function createBridgeGoogleProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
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

function extractGoogleTokens(result: UserCredential): {
  accessToken?: string;
  idToken?: string;
} {
  const cred = GoogleAuthProvider.credentialFromResult(result);
  const rawTokenResp = (
    result as unknown as {
      _tokenResponse?: { oauthAccessToken?: string; oauthIdToken?: string };
    }
  )?._tokenResponse;

  const accessToken = cred?.accessToken || rawTokenResp?.oauthAccessToken || undefined;
  const idToken = cred?.idToken || rawTokenResp?.oauthIdToken || undefined;
  return { accessToken, idToken };
}

function buildSafeCallbackUrls(
  params: BridgeParams,
  tokens: { idToken?: string; accessToken?: string; error?: string }
): { primaryUrl: string; fallbackUrl: string } {
  const qs = new URLSearchParams();
  if (tokens.accessToken) qs.set('at', tokens.accessToken);
  if (tokens.idToken) qs.set('it', tokens.idToken);
  if (tokens.error) qs.set('error', tokens.error);
  if (params.nonce) qs.set('n', params.nonce);

  if (params.platform === 'desktop' && params.port) {
    const desktopUrl = `http://127.0.0.1:${params.port}/__native_auth_callback?${qs.toString()}`;
    return { primaryUrl: desktopUrl, fallbackUrl: desktopUrl };
  }

  // Query parameters on local custom-scheme OS intents are NEVER stripped by Samsung Internet or Chrome
  // (unlike #fragments), and never leave the device!
  const schemeUrl = `alzahid://auth-callback?${qs.toString()}`;
  const isAndroidChrome =
    typeof navigator !== 'undefined' &&
    /Android/i.test(navigator.userAgent) &&
    /Chrome/i.test(navigator.userAgent) &&
    !/SamsungBrowser/i.test(navigator.userAgent);

  const intentUrl = `intent://auth-callback?${qs.toString()}#Intent;scheme=alzahid;package=com.alzahid.encyclopedia;end`;
  return {
    primaryUrl: isAndroidChrome ? intentUrl : schemeUrl,
    fallbackUrl: schemeUrl,
  };
}

export const NativeAuthBridgePage: React.FC<{ params: BridgeParams }> = ({ params }) => {
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [callbacks, setCallbacks] = useState<{ primaryUrl: string; fallbackUrl: string } | null>(
    null
  );

  const finishWithTokens = useCallback(
    (tokens: { idToken?: string; accessToken?: string }) => {
      if (!tokens.accessToken && !tokens.idToken) {
        setErrorMsg('تعذّر استلام رمز التحقق من جوجل. يرجى المحاولة مجدداً.');
        setBusy(false);
        return;
      }
      try {
        sessionStorage.removeItem(BRIDGE_STORAGE_KEY);
      } catch {
        // ignore
      }
      const urls = buildSafeCallbackUrls(params, tokens);
      setCallbacks(urls);
      setBusy(false);

      // Immediately hand control back to the Al-Zahid Android / Desktop app
      try {
        window.location.href = urls.primaryUrl;
      } catch {
        // User can also tap the prominent button below
      }
    },
    [params]
  );

  // Check if mobile browser just returned from signInWithRedirect
  useEffect(() => {
    let active = true;
    setBusy(true);
    getRedirectResult(auth)
      .then((result) => {
        if (!active) return;
        try {
          sessionStorage.removeItem(BRIDGE_STORAGE_KEY);
        } catch {
          // ignore
        }
        if (result) {
          finishWithTokens(extractGoogleTokens(result));
          return;
        }
        setBusy(false);
      })
      .catch(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, [finishWithTokens]);

  const handleStartGoogleSignIn = async () => {
    setErrorMsg(null);
    setBusy(true);
    const bridgeProvider = createBridgeGoogleProvider();
    try {
      const result = await signInWithPopup(auth, bridgeProvider);
      finishWithTokens(extractGoogleTokens(result));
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
          await signInWithRedirect(auth, bridgeProvider);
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

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center p-4 bg-[#071E22] text-[#F5EFE2]"
    >
      <div className="w-full max-w-md rounded-3xl border border-[#C89B3C]/40 bg-[#0B2C2D] p-6 sm:p-8 shadow-2xl space-y-6 text-center">
        <div className="mx-auto w-16 h-16 rounded-2xl border border-[#C89B3C]/60 bg-[#071E22] flex items-center justify-center shadow-lg">
          {callbacks ? (
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          ) : (
            <ShieldCheck className="w-8 h-8 text-[#C89B3C]" />
          )}
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-[#F5EFE2]">
            {callbacks ? 'تم التحقق بحساب جوجل بنجاح' : 'تسجيل الدخول إلى تطبيق الزاهد'}
          </h1>
          <p className="text-sm text-[#D9CEB8] leading-relaxed">
            {callbacks
              ? 'اضغط على الزر بالأسفل للعودة فوراً إلى تطبيق الزاهد وإتمام الدخول تلقائياً.'
              : 'اختر حسابك في جوجل لإتمام تسجيل الدخول الآمن والعودة فوراً إلى التطبيق.'}
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/40 bg-rose-950/50 px-4 py-3 text-xs sm:text-sm text-rose-200 leading-relaxed"
          >
            {errorMsg}
          </div>
        )}

        {callbacks ? (
          <div className="space-y-3">
            <a
              href={callbacks.primaryUrl}
              className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#C89B3C] text-[#071E22] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg hover:opacity-95 transition-opacity"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>العودة إلى تطبيق الزاهد الآن</span>
            </a>
            {callbacks.fallbackUrl !== callbacks.primaryUrl && (
              <a
                href={callbacks.fallbackUrl}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#C89B3C]/40 text-[#F5EFE2] font-bold text-xs inline-flex items-center justify-center hover:bg-white/5 transition-colors"
              >
                فتح تطبيق الزاهد بالرابط المباشر
              </a>
            )}
          </div>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={handleStartGoogleSignIn}
            className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#C89B3C] text-[#071E22] font-extrabold text-sm inline-flex items-center justify-center gap-2.5 shadow-lg hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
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

        <div className="pt-2 border-t border-white/10">
          <a
            href="/"
            onClick={() => {
              try {
                sessionStorage.removeItem(BRIDGE_STORAGE_KEY);
              } catch {
                // ignore
              }
            }}
            className="text-xs text-[#D9CEB8]/80 hover:text-[#F5EFE2] underline underline-offset-4"
          >
            فتح موسوعة الزاهد في المتصفح
          </a>
        </div>
      </div>
    </div>
  );
};
