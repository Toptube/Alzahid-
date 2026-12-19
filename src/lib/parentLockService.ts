/**
 * Al-Zahid Parent PIN Lock for "براعم الزاهد" (Al-Zahid Buds)
 * -----------------------------------------------------------
 * Lets parents lock the screen inside "براعم الزاهد" with a quick 4-digit PIN
 * so young children stay safely inside the kids world and cannot accidentally
 * wander into settings or adult sections. Includes an adult math recovery fallback.
 */

export const PARENT_LOCK_STORAGE_KEY = 'zahed_buds_parent_lock_v1';
export const PARENT_LOCK_EVENT = 'zahed:parent-lock-changed';

export interface ParentLockState {
  hasPin: boolean;
  locked: boolean;
  pinHash?: string;
  lockedAt?: number;
}

function hashPin4(pin: string): string {
  // Lightweight deterministic local obfuscation for 4-digit parent PIN
  const salted = `zhd_pl_v1:${pin.trim()}:alzahid`;
  let h = 2166136261;
  for (let i = 0; i < salted.length; i += 1) {
    h ^= salted.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `p_${(h >>> 0).toString(36)}`;
}

export function loadParentLockState(): ParentLockState {
  if (typeof localStorage === 'undefined') {
    return { hasPin: false, locked: false };
  }
  try {
    const raw = localStorage.getItem(PARENT_LOCK_STORAGE_KEY);
    if (!raw) return { hasPin: false, locked: false };
    const parsed = JSON.parse(raw) as Partial<ParentLockState>;
    const hasPin = typeof parsed.pinHash === 'string' && parsed.pinHash.length > 2;
    return {
      hasPin,
      locked: Boolean(parsed.locked && hasPin),
      pinHash: hasPin ? parsed.pinHash : undefined,
      lockedAt: typeof parsed.lockedAt === 'number' ? parsed.lockedAt : undefined,
    };
  } catch {
    return { hasPin: false, locked: false };
  }
}

function saveParentLockState(state: ParentLockState): ParentLockState {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(PARENT_LOCK_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PARENT_LOCK_EVENT, { detail: state }));
  }
  return state;
}

export function isValidFourDigitPin(pin: string): boolean {
  return /^\d{4}$/.test(pin.trim());
}

export function setParentPinAndLock(pin: string, lockImmediately = true): ParentLockState {
  const clean = pin.trim();
  if (!isValidFourDigitPin(clean)) return loadParentLockState();
  return saveParentLockState({
    hasPin: true,
    locked: lockImmediately,
    pinHash: hashPin4(clean),
    lockedAt: lockImmediately ? Date.now() : undefined,
  });
}

export function activateParentLock(): ParentLockState {
  const curr = loadParentLockState();
  if (!curr.hasPin) return curr;
  return saveParentLockState({
    ...curr,
    locked: true,
    lockedAt: Date.now(),
  });
}

export function verifyParentPinAndUnlock(pin: string): { ok: boolean; state: ParentLockState } {
  const curr = loadParentLockState();
  if (!curr.hasPin || !curr.pinHash) {
    return { ok: true, state: saveParentLockState({ hasPin: false, locked: false }) };
  }
  if (hashPin4(pin) === curr.pinHash) {
    const next = saveParentLockState({
      ...curr,
      locked: false,
      lockedAt: undefined,
    });
    return { ok: true, state: next };
  }
  return { ok: false, state: curr };
}

export function forceResetParentLock(): ParentLockState {
  return saveParentLockState({ hasPin: false, locked: false });
}

export function subscribeParentLock(cb: (state: ParentLockState) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb(loadParentLockState());
  window.addEventListener(PARENT_LOCK_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(PARENT_LOCK_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

export interface ParentMathChallenge {
  a: number;
  b: number;
  answer: number;
}

export function generateParentMathChallenge(): ParentMathChallenge {
  const a = 13 + Math.floor(Math.random() * 14);
  const b = 6 + Math.floor(Math.random() * 9);
  return { a, b, answer: a + b };
}
