import type { ZoomStep } from '../types/zahed';

export const ZOOM_STEPS: Record<ZoomStep, number> = {
  0: 0.85,
  1: 0.9,
  2: 0.95,
  3: 1.0,
  4: 1.1,
  5: 1.2,
  6: 1.3,
};

export const DEFAULT_ZOOM_STEP: ZoomStep = 3;
export const ZOOM_STORAGE_KEY = 'zahed_zoom_step_v1';
export const ZOOM_CHANGED_EVENT = 'zahed:zoom-changed';

export function clampZoomStep(value: unknown): ZoomStep {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return DEFAULT_ZOOM_STEP;
  const rounded = Math.round(num);
  if (rounded <= 0) return 0;
  if (rounded >= 6) return 6;
  return rounded as ZoomStep;
}

export function loadZoomStep(): ZoomStep {
  if (typeof window === 'undefined') return DEFAULT_ZOOM_STEP;
  try {
    const raw = window.localStorage.getItem(ZOOM_STORAGE_KEY);
    if (raw === null || raw.trim() === '') return DEFAULT_ZOOM_STEP;
    const parsed = Number(raw);
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 6) {
      return DEFAULT_ZOOM_STEP;
    }
    return parsed as ZoomStep;
  } catch {
    return DEFAULT_ZOOM_STEP;
  }
}

export function saveZoomStep(step: ZoomStep): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ZOOM_STORAGE_KEY, String(clampZoomStep(step)));
  } catch {
    // ignore storage quota / private mode errors
  }
}

export function applyZoomStep(step: ZoomStep): ZoomStep {
  const safe = clampZoomStep(step);
  const scale = ZOOM_STEPS[safe];
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.style.setProperty('--zahed-text-scale', String(scale));
    root.dataset.zoomStep = String(safe);
    if ('readingScale' in root.dataset) {
      delete root.dataset.readingScale;
    }
  }
  saveZoomStep(safe);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<{ step: ZoomStep; scale: number }>(ZOOM_CHANGED_EVENT, {
        detail: { step: safe, scale },
      })
    );
  }
  return safe;
}

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function formatZoomPercent(step: ZoomStep, isAr: boolean): string {
  const safe = clampZoomStep(step);
  const pct = Math.round(ZOOM_STEPS[safe] * 100);
  if (!isAr) return `${pct}%`;
  const arDigits = String(pct).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)] ?? d);
  return `${arDigits}٪`;
}
