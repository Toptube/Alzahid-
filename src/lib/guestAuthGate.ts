import { FIREBASE_API_KEY } from './firebaseLazy';

export type GuestFeatureKind = 'share' | 'studio' | 'bookmark' | 'save';

export interface GuestAuthGatePayload {
  feature: GuestFeatureKind;
  customMessageAr?: string;
  customMessageEn?: string;
}

export const OPEN_GUEST_AUTH_GATE_EVENT = 'zahed:open-guest-auth-gate';

let signedInSnapshot = false;

export function setGuestAuthSignedIn(signedIn: boolean): void {
  signedInSnapshot = signedIn;
}

export function isCurrentlySignedIn(): boolean {
  if (signedInSnapshot) return true;
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(`firebase:authUser:${FIREBASE_API_KEY}:[DEFAULT]`);
    return Boolean(raw && raw.length > 20);
  } catch {
    return false;
  }
}

/**
 * Returns true if the user is signed in and can proceed immediately.
 * If the user is browsing as a guest, opens a gentle, dignified free sign-in modal
 * and returns false so the protected action waits for sign-in.
 */
export function requireSignedInForFeature(
  feature: GuestFeatureKind,
  customMessageAr?: string,
  customMessageEn?: string
): boolean {
  if (isCurrentlySignedIn()) return true;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<GuestAuthGatePayload>(OPEN_GUEST_AUTH_GATE_EVENT, {
        detail: { feature, customMessageAr, customMessageEn },
      })
    );
  }
  return false;
}
