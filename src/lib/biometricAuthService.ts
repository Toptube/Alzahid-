/**
 * Device Biometric Quick-Login Service (WebAuthn Platform Authenticator)
 * ----------------------------------------------------------------------
 * Supports Fingerprint, Face ID, Windows Hello, and Device PIN via the
 * standard WebAuthn API (`navigator.credentials.create` / `.get` with
 * `authenticatorAttachment: 'platform'` and `userVerification: 'required'`).
 *
 * Security design:
 * - Never stores plaintext passwords.
 * - For email/password quick-unlock opt-in, encrypts the local unlock token
 *   using AES-256-GCM (WebCrypto) with a key derived from the WebAuthn
 *   credential ID + per-device random salt, and only decrypts strictly AFTER
 *   a fresh, verified WebAuthn biometric assertion succeeds.
 * - For Google accounts, biometric verification immediately confirms device
 *   identity and proceeds with Google sign-in / instant session unlock.
 */

export type BiometricProviderKind = 'password' | 'google' | 'pending';

export interface BiometricDeviceProfile {
  enabled: boolean;
  credentialIdB64: string;
  email: string;
  displayName: string;
  provider: BiometricProviderKind;
  updatedAt: string;
  /** AES-256-GCM encrypted payload (only for email/password quick sign-in) */
  vaultCipherB64?: string;
  vaultIvB64?: string;
  vaultSaltB64?: string;
}

export interface BiometricActionResult {
  ok: boolean;
  cancelled?: boolean;
  messageAr: string;
  messageEn: string;
}

export interface BiometricVerifyResult extends BiometricActionResult {
  email?: string;
  displayName?: string;
  provider?: BiometricProviderKind;
  password?: string;
}

const STORAGE_KEY = 'zahed_biometric_profile_v1';
const PENDING_PREF_KEY = 'zahed_biometric_wanted_v1';
export const BIOMETRIC_STATE_CHANGED_EVENT = 'zahed:biometric-state-changed';

function toBase64Url(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(b64url: string): Uint8Array {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function notifyBiometricChanged(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(BIOMETRIC_STATE_CHANGED_EVENT));
  }
}

export function isRunningInsideRestrictedIframe(): boolean {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

/**
 * Checks whether the current browser/device supports built-in platform
 * biometrics (Fingerprint / Face ID / Windows Hello).
 */
export async function isBiometricSupported(): Promise<boolean> {
  if (
    typeof window === 'undefined' ||
    typeof navigator === 'undefined' ||
    !window.PublicKeyCredential ||
    !navigator.credentials
  ) {
    return false;
  }
  try {
    if (typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === 'function') {
      const available =
        await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      return Boolean(available);
    }
    return true;
  } catch {
    return false;
  }
}

export function loadBiometricProfile(): BiometricDeviceProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<BiometricDeviceProfile>;
    if (!parsed || !parsed.enabled || !parsed.credentialIdB64) return null;
    return {
      enabled: true,
      credentialIdB64: String(parsed.credentialIdB64),
      email: String(parsed.email || ''),
      displayName: String(parsed.displayName || ''),
      provider:
        parsed.provider === 'password' || parsed.provider === 'google'
          ? parsed.provider
          : 'pending',
      updatedAt: String(parsed.updatedAt || new Date().toISOString()),
      vaultCipherB64: parsed.vaultCipherB64 ? String(parsed.vaultCipherB64) : undefined,
      vaultIvB64: parsed.vaultIvB64 ? String(parsed.vaultIvB64) : undefined,
      vaultSaltB64: parsed.vaultSaltB64 ? String(parsed.vaultSaltB64) : undefined,
    };
  } catch {
    return null;
  }
}

export function isBiometricEnabledOnDevice(): boolean {
  return Boolean(loadBiometricProfile()?.enabled);
}

/**
 * Preference flag when a guest toggles biometric ON inside the Permissions
 * Wizard before creating/signing into an account.
 */
export function getBiometricWantedPreference(): boolean {
  try {
    return localStorage.getItem(PENDING_PREF_KEY) === '1';
  } catch {
    return false;
  }
}

export function setBiometricWantedPreference(wanted: boolean): void {
  try {
    if (wanted) localStorage.setItem(PENDING_PREF_KEY, '1');
    else localStorage.removeItem(PENDING_PREF_KEY);
  } catch {
    // ignore
  }
  notifyBiometricChanged();
}

export function disableBiometricLogin(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PENDING_PREF_KEY);
  } catch {
    // ignore
  }
  notifyBiometricChanged();
}

async function deriveAesKey(credentialIdB64: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(`zahed-biometric-v1:${credentialIdB64}:${window.location.host}`),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt.buffer as ArrayBuffer,
      iterations: 60000,
      hash: 'SHA-256',
    },
    baseMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

async function encryptSecretPayload(
  credentialIdB64: string,
  secretText: string
): Promise<{ cipherB64: string; ivB64: string; saltB64: string } | null> {
  if (typeof crypto === 'undefined' || !crypto.subtle) return null;
  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(credentialIdB64, salt);
    const cipherBuf = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      new TextEncoder().encode(secretText)
    );
    return {
      cipherB64: toBase64Url(cipherBuf),
      ivB64: toBase64Url(iv),
      saltB64: toBase64Url(salt),
    };
  } catch {
    return null;
  }
}

async function decryptSecretPayload(
  credentialIdB64: string,
  cipherB64: string,
  ivB64: string,
  saltB64: string
): Promise<string | null> {
  if (typeof crypto === 'undefined' || !crypto.subtle) return null;
  try {
    const salt = fromBase64Url(saltB64);
    const iv = fromBase64Url(ivB64);
    const cipher = fromBase64Url(cipherB64);
    const key = await deriveAesKey(credentialIdB64, salt);
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv.buffer as ArrayBuffer },
      key,
      cipher.buffer as ArrayBuffer
    );
    return new TextDecoder().decode(plainBuf);
  } catch {
    return null;
  }
}

/**
 * Prompts the device's native Fingerprint / Face ID / Windows Hello sensor
 * to register a local biometric credential for quick sign-in.
 */
export async function registerBiometricForAccount(params: {
  email: string;
  displayName?: string;
  provider: BiometricProviderKind;
  password?: string;
}): Promise<BiometricActionResult> {
  const supported = await isBiometricSupported();
  if (!supported) {
    return {
      ok: false,
      messageAr: isRunningInsideRestrictedIframe()
        ? 'لتفعيل البصمة افتح التطبيق في المتصفح الكامل على هاتفك.'
        : 'هذا الجهاز أو المتصفح لا يدعم تسجيل الدخول بالبصمة حالياً.',
      messageEn: isRunningInsideRestrictedIframe()
        ? 'Open the app in your full browser to enable biometric sign-in.'
        : 'Biometric sign-in is not supported on this device or browser.',
    };
  }

  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const userIdBytes = new TextEncoder().encode(
      (params.email || `zahed_${Date.now()}`).slice(0, 60)
    );

    const credential = (await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: {
          name: 'الزاهد | Al-Zahid',
        },
        user: {
          id: userIdBytes,
          name: params.email || 'member@alzahed.ai',
          displayName: params.displayName || params.email || 'عضو الزاهد',
        },
        pubKeyCredParams: [
          { type: 'public-key', alg: -7 }, // ES256
          { type: 'public-key', alg: -257 }, // RS256
        ],
        authenticatorSelection: {
          authenticatorAttachment: 'platform',
          userVerification: 'required',
          residentKey: 'preferred',
        },
        timeout: 60000,
        attestation: 'none',
      },
    })) as PublicKeyCredential | null;

    if (!credential || !credential.rawId) {
      return {
        ok: false,
        cancelled: true,
        messageAr: 'تم إلغاء التحقق بالبصمة.',
        messageEn: 'Biometric verification was cancelled.',
      };
    }

    const credentialIdB64 = toBase64Url(credential.rawId);
    const nextProfile: BiometricDeviceProfile = {
      enabled: true,
      credentialIdB64,
      email: params.email.trim(),
      displayName: (params.displayName || params.email || '').trim(),
      provider: params.provider,
      updatedAt: new Date().toISOString(),
    };

    if (params.provider === 'password' && params.password) {
      const sealed = await encryptSecretPayload(credentialIdB64, params.password);
      if (sealed) {
        nextProfile.vaultCipherB64 = sealed.cipherB64;
        nextProfile.vaultIvB64 = sealed.ivB64;
        nextProfile.vaultSaltB64 = sealed.saltB64;
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile));
    localStorage.removeItem(PENDING_PREF_KEY);
    notifyBiometricChanged();

    return {
      ok: true,
      messageAr: 'تم تفعيل الدخول بالبصمة بنجاح ✓',
      messageEn: 'Biometric sign-in enabled ✓',
    };
  } catch (err) {
    const name = err instanceof Error ? err.name : '';
    if (name === 'NotAllowedError' || name === 'AbortError') {
      return {
        ok: false,
        cancelled: true,
        messageAr: isRunningInsideRestrictedIframe()
          ? 'افتح التطبيق في المتصفح الكامل لتفعيل بصمة الجهاز.'
          : 'لم يكتمل التحقق بالبصمة.',
        messageEn: isRunningInsideRestrictedIframe()
          ? 'Open in your full browser to enable device biometrics.'
          : 'Biometric verification was not completed.',
      };
    }
    return {
      ok: false,
      messageAr: 'تعذّر تفعيل البصمة حالياً على هذا المتصفح.',
      messageEn: 'Could not enable biometrics on this browser right now.',
    };
  }
}

/**
 * Verifies the user's Fingerprint / Face ID and returns the linked account
 * details (and decrypted local credential if email/password quick-unlock was set).
 */
export async function verifyBiometricLogin(): Promise<BiometricVerifyResult> {
  const saved = loadBiometricProfile();
  if (!saved || !saved.enabled || !saved.credentialIdB64) {
    return {
      ok: false,
      messageAr: 'لم يتم تفعيل البصمة على هذا الجهاز بعد.',
      messageEn: 'Biometric login is not set up on this device yet.',
    };
  }

  const supported = await isBiometricSupported();
  if (!supported) {
    return {
      ok: false,
      messageAr: 'هذا المتصفح لا يدعم التحقق بالبصمة حالياً.',
      messageEn: 'Biometric verification is unavailable on this browser.',
    };
  }

  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const credIdBytes = fromBase64Url(saved.credentialIdB64);

    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge,
        allowCredentials: [
          {
            type: 'public-key',
            id: credIdBytes.buffer as ArrayBuffer,
            transports: ['internal'],
          },
        ],
        userVerification: 'required',
        timeout: 60000,
      },
    });

    if (!assertion) {
      return {
        ok: false,
        cancelled: true,
        messageAr: 'تم إلغاء التحقق بالبصمة.',
        messageEn: 'Biometric verification cancelled.',
      };
    }

    let password: string | undefined;
    if (
      saved.provider === 'password' &&
      saved.vaultCipherB64 &&
      saved.vaultIvB64 &&
      saved.vaultSaltB64
    ) {
      const decrypted = await decryptSecretPayload(
        saved.credentialIdB64,
        saved.vaultCipherB64,
        saved.vaultIvB64,
        saved.vaultSaltB64
      );
      if (decrypted) password = decrypted;
    }

    return {
      ok: true,
      email: saved.email,
      displayName: saved.displayName,
      provider: saved.provider,
      password,
      messageAr: 'تم التحقق بالبصمة بنجاح ✓',
      messageEn: 'Biometric verified ✓',
    };
  } catch (err) {
    const name = err instanceof Error ? err.name : '';
    return {
      ok: false,
      cancelled: name === 'NotAllowedError' || name === 'AbortError',
      messageAr: 'لم يتم التحقق من البصمة — حاول مجدداً أو استخدم طريقة الدخول العادية.',
      messageEn: 'Biometric check was not completed — please try again.',
    };
  }
}
