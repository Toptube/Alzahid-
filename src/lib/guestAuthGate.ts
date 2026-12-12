import { auth } from './firebase';

export type GuestFeatureKind = 'share' | 'studio' | 'bookmark' | 'save';

export interface GuestAuthGatePayload {
  feature: GuestFeatureKind;
  customMessageAr?: string;
  customMessageEn?: string;
}

export const OPEN_GUEST_AUTH_GATE_EVENT = 'zahed:open-guest-auth-gate';

export function isCurrentlySignedIn(): boolean {
  try {
    return Boolean(auth.currentUser);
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
