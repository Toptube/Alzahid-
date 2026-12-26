import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MoonStar, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  GENTLE_SCREEN_ADHKAR,
  loadGentleScreenDhikrPrefs,
  subscribeGentleScreenDhikrPrefs,
  subscribeGentleScreenDhikrPreview,
  type GentleDhikrPhrase,
  type GentleScreenDhikrPrefs,
} from '../lib/gentleScreenDhikrService';

/**
 * «أذكار الشاشة الهادئة» — Gentle Screen Adhkar Ribbon
 * Glides softly at the top of the viewport at the user's preferred interval
 * (15m / 30m / 60m) for 6.5 seconds without blocking navigation or reading.
 * Tapping anywhere on the ribbon dismisses it immediately.
 */
export const GentleScreenDhikrBanner: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [prefs, setPrefs] = useState<GentleScreenDhikrPrefs>(() => loadGentleScreenDhikrPrefs());
  const [activePhrase, setActivePhrase] = useState<GentleDhikrPhrase | null>(null);
  const cursorRef = useRef<number>(Math.floor(Math.random() * GENTLE_SCREEN_ADHKAR.length));
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return subscribeGentleScreenDhikrPrefs(setPrefs);
  }, []);

  const dismiss = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setActivePhrase(null);
  }, []);

  const showNextPhrase = useCallback((ignoreModalGuard = false) => {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    if (!ignoreModalGuard && typeof document !== 'undefined') {
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
    }

    const next = GENTLE_SCREEN_ADHKAR[cursorRef.current % GENTLE_SCREEN_ADHKAR.length];
    cursorRef.current = (cursorRef.current + 1) % GENTLE_SCREEN_ADHKAR.length;
    setActivePhrase(next);

    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setActivePhrase(null);
      hideTimerRef.current = null;
    }, 6500);
  }, []);

  useEffect(() => {
    return subscribeGentleScreenDhikrPreview(() => {
      showNextPhrase(true);
    });
  }, [showNextPhrase]);

  useEffect(() => {
    if (!prefs.enabled) {
      dismiss();
      return;
    }
    const intervalMs = Math.max(5, prefs.intervalMinutes) * 60_000;
    const id = window.setInterval(() => {
      showNextPhrase(false);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [prefs.enabled, prefs.intervalMinutes, dismiss, showNextPhrase]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  if (!activePhrase) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-[calc(var(--header-height,60px)+0.55rem)] inset-x-3 z-[85] flex justify-center pointer-events-none"
    >
      <div
        onClick={dismiss}
        className="pointer-events-auto max-w-md w-full rounded-2xl border border-[#d4af37]/75 bg-[linear-gradient(135deg,rgba(13,59,50,0.95),rgba(7,35,30,0.95))] text-[#faf6ee] shadow-[0_14px_34px_rgba(0,0,0,0.38)] backdrop-blur-md px-4 py-2.5 flex items-center gap-3 cursor-pointer transition-all duration-300"
      >
        <span className="w-8 h-8 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/60 flex items-center justify-center shrink-0">
          <MoonStar className="w-4 h-4 text-[#f2d68a]" />
        </span>
        <div className="min-w-0 flex-1 text-start">
          <div className="text-[10px] font-bold text-[#f2d68a] leading-tight">
            {isAr ? 'أذكار الزاهد الهادئة' : 'Al-Zahid Gentle Remembrance'}
          </div>
          <p className="text-xs sm:text-sm font-bold leading-relaxed mt-0.5">
            {isAr ? activePhrase.ar : activePhrase.en}
          </p>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dismiss();
          }}
          aria-label={isAr ? 'إغلاق' : 'Dismiss'}
          className="w-7 h-7 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-[#f2d68a]/85 shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
