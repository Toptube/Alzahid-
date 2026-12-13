import { requireSignedInForFeature } from './guestAuthGate';

const PENDING_STUDIO_CARD_KEY = 'zahed_studio_pending_card_v1';

export interface StudioCardTransferPayload {
  kicker: string;
  mainText: string;
  source: string;
  isQuranText?: boolean;
  /** Protects verified Quranic verses, Hadiths, and Prophet identity cards from text edits in Studio */
  lockedContent?: boolean;
}

export function queueStudioCardAndNavigate(
  payload: StudioCardTransferPayload,
  navigate: (route: { view: 'encyclopedia'; slug: string }) => void
): void {
  if (!requireSignedInForFeature('studio')) return;
  try {
    sessionStorage.setItem(PENDING_STUDIO_CARD_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage limits
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:studio-load-card', { detail: payload }));
  }
  navigate({ view: 'encyclopedia', slug: 'studio' });
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function consumePendingStudioCard(): StudioCardTransferPayload | null {
  try {
    const raw = sessionStorage.getItem(PENDING_STUDIO_CARD_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(PENDING_STUDIO_CARD_KEY);
    const parsed = JSON.parse(raw) as StudioCardTransferPayload;
    if (parsed && typeof parsed.mainText === 'string' && parsed.mainText.trim()) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}
