import { requireSignedInForFeature } from './guestAuthGate';

const PENDING_STUDIO_CARD_KEY = 'zahed_studio_pending_card_v1';

export interface StudioCardTransferPayload {
  kicker: string;
  mainText: string;
  source: string;
  isQuranText?: boolean;
  /** Protects verified Quranic verses, Hadiths, and Prophet identity cards from text edits in Studio */
  lockedContent?: boolean;
  /** Optional authentic audio track (e.g. Sheikh Al-Shaarawi's real voice) for Studio Video export */
  audioUrl?: string;
  /** Optional fallback mirror URL for the audio track */
  fallbackAudioUrl?: string;
  /** Display label for the attached audio track */
  audioLabelAr?: string;
  audioLabelEn?: string;
  /** Approximate audio duration in seconds */
  audioDurationSec?: number;
  /** Hint to Studio that the user clicked Video export directly */
  preferVideoMode?: boolean;
}

let lastQueuedCard: { payload: StudioCardTransferPayload; queuedAt: number } | null = null;

export function queueStudioCardAndNavigate(
  payload: StudioCardTransferPayload,
  navigate: (route: { view: 'encyclopedia'; slug: string }) => void
): void {
  if (!requireSignedInForFeature('studio')) return;
  lastQueuedCard = { payload, queuedAt: Date.now() };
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

export function peekPendingStudioCard(): StudioCardTransferPayload | null {
  if (lastQueuedCard && Date.now() - lastQueuedCard.queuedAt < 15000) {
    return lastQueuedCard.payload;
  }
  try {
    const raw = sessionStorage.getItem(PENDING_STUDIO_CARD_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudioCardTransferPayload;
    if (parsed && typeof parsed.mainText === 'string' && parsed.mainText.trim()) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

export function consumePendingStudioCard(): StudioCardTransferPayload | null {
  const found = peekPendingStudioCard();
  if (found) {
    try {
      sessionStorage.removeItem(PENDING_STUDIO_CARD_KEY);
    } catch {
      // ignore
    }
    return found;
  }
  return null;
}

export function clearLastQueuedStudioCard(): void {
  lastQueuedCard = null;
  try {
    sessionStorage.removeItem(PENDING_STUDIO_CARD_KEY);
  } catch {
    // ignore
  }
}
