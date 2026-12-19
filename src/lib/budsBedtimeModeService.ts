/**
 * Al-Zahid Buds — Warm Bedtime Night-Reading Mode
 * -----------------------------------------------
 * Automatically suggests/activates warm low-blue-light sepia parchment styling
 * after 8:00 PM (20:00–05:00) or whenever toggled manually by a parent/child.
 */

export type BedtimeLightingPref = 'auto' | 'on' | 'off';

const PREF_KEY = 'zahed_buds_bedtime_lighting_v1';
const CHANGE_EVENT = 'zahed:buds-bedtime-lighting-changed';

export function isEveningBedtimeHour(now: Date = new Date()): boolean {
  const h = now.getHours();
  return h >= 20 || h < 5;
}

export function loadBedtimeLightingPref(): BedtimeLightingPref {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (raw === 'on' || raw === 'off' || raw === 'auto') return raw;
  } catch {
    // ignore
  }
  return 'auto';
}

export function saveBedtimeLightingPref(pref: BedtimeLightingPref): void {
  try {
    localStorage.setItem(PREF_KEY, pref);
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: pref }));
  } catch {
    // ignore
  }
}

export function isWarmBedtimeModeActive(
  pref: BedtimeLightingPref = loadBedtimeLightingPref(),
  now: Date = new Date()
): boolean {
  if (pref === 'on') return true;
  if (pref === 'off') return false;
  return isEveningBedtimeHour(now);
}

export function subscribeBedtimeLighting(cb: (pref: BedtimeLightingPref) => void): () => void {
  const onEvt = () => cb(loadBedtimeLightingPref());
  window.addEventListener(CHANGE_EVENT, onEvt);
  window.addEventListener('storage', onEvt);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onEvt);
    window.removeEventListener('storage', onEvt);
  };
}
