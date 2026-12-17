import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Film,
  Hand,
  Settings,
  Volume2,
  X,
} from 'lucide-react';
import { useMushafI18n } from '../data/mushafI18n';
import { MushafTheme } from '../types/mushaf';

interface MushafGuidedTourModalProps {
  open: boolean;
  theme: MushafTheme;
  onClose: () => void;
}

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const STEP_ICONS = [
  BookOpen,
  Volume2,
  Hand,
  ArrowDown,
  Film,
  Settings,
];

const STEP_TARGETS: Array<{
  selector: string;
  fallbackSelector?: string;
  pad: number;
  demoType: 'pointer' | 'double-tap' | 'long-press';
}> = [
  {
    selector: '[data-tour-id="mushaf-search-btn"]',
    fallbackSelector: '[data-tour-id="mushaf-back-btn"]',
    pad: 8,
    demoType: 'pointer',
  },
  {
    selector: '[data-tour-id="mushaf-verse-target"]',
    pad: 10,
    demoType: 'double-tap',
  },
  {
    selector: '[data-tour-id="mushaf-verse-target"]',
    pad: 10,
    demoType: 'long-press',
  },
  {
    selector: '[data-tour-id="mushaf-autoscroll-btn"]',
    pad: 8,
    demoType: 'pointer',
  },
  {
    selector: '[data-tour-id="mushaf-studio-btn"]',
    pad: 8,
    demoType: 'pointer',
  },
  {
    selector: '[data-tour-id="mushaf-menu-btn"]',
    fallbackSelector: '[data-tour-id="mushaf-search-btn"]',
    pad: 8,
    demoType: 'pointer',
  },
];

export const MushafGuidedTourModal: React.FC<MushafGuidedTourModalProps> = ({
  open,
  theme,
  onClose,
}) => {
  const { isAr, dir, t, formatNum } = useMushafI18n();
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState<SpotlightRect | null>(null);
  const [vp, setVp] = useState<{ w: number; h: number }>(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1024, h: 768 },
  );

  const steps = t.tourSteps;
  const total = steps.length;
  const safeIdx = Math.min(Math.max(0, stepIdx), total - 1);
  const current = steps[safeIdx];
  const stepCfg = STEP_TARGETS[safeIdx] || STEP_TARGETS[0];
  const StepIcon = STEP_ICONS[safeIdx] || Compass;
  const isFirst = safeIdx === 0;
  const isLast = safeIdx === total - 1;

  const measureTarget = useCallback(() => {
    if (!open || typeof window === 'undefined') return;
    setVp({ w: window.innerWidth, h: window.innerHeight });

    const el =
      (document.querySelector(stepCfg.selector) as HTMLElement | null) ||
      (stepCfg.fallbackSelector
        ? (document.querySelector(stepCfg.fallbackSelector) as HTMLElement | null)
        : null);

    if (!el) {
      setRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) {
      setRect(null);
      return;
    }

    const pad = stepCfg.pad;
    const clampedTop = Math.max(6, r.top - pad);
    const clampedLeft = Math.max(6, r.left - pad);
    const clampedWidth = Math.min(
      window.innerWidth - clampedLeft - 6,
      r.width + pad * 2,
    );
    const clampedHeight = Math.min(
      window.innerHeight - clampedTop - 6,
      Math.max(36, Math.min(r.height + pad * 2, 130)),
    );

    setRect({
      top: clampedTop,
      left: clampedLeft,
      width: clampedWidth,
      height: clampedHeight,
    });
  }, [open, stepCfg.selector, stepCfg.fallbackSelector, stepCfg.pad]);

  useLayoutEffect(() => {
    if (!open) return;
    measureTarget();
    const t1 = window.setTimeout(measureTarget, 120);
    const t2 = window.setTimeout(measureTarget, 380);
    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [open, safeIdx, measureTarget]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStepIdx(0);
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (isAr) setStepIdx((i) => Math.max(0, i - 1));
        else setStepIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        if (isAr) setStepIdx((i) => Math.min(total - 1, i + 1));
        else setStepIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, isAr, total, onClose]);

  if (!open) return null;

  const handleClose = () => {
    setStepIdx(0);
    onClose();
  };

  // Compute smart floating tooltip card placement (strictly inside viewport, never clips on mobile)
  const cardWidth = Math.min(352, vp.w - 24);
  const estimatedCardHeight = 250;
  const gap = 16;

  let placeAbove = false;
  let cardTop = Math.max(16, (vp.h - estimatedCardHeight) / 2);
  let cardLeft = Math.max(12, (vp.w - cardWidth) / 2);
  let caretLeft = cardWidth / 2;

  if (rect) {
    const targetCenterX = rect.left + rect.width / 2;
    const spaceBelow = vp.h - (rect.top + rect.height);
    const spaceAbove = rect.top;

    // Prefer placing below if enough room, otherwise above
    placeAbove = spaceBelow < estimatedCardHeight + gap && spaceAbove > spaceBelow;

    if (placeAbove) {
      cardTop = Math.max(12, rect.top - estimatedCardHeight - gap);
    } else {
      cardTop = Math.min(
        vp.h - estimatedCardHeight - 12,
        rect.top + rect.height + gap,
      );
    }

    cardLeft = Math.max(
      12,
      Math.min(vp.w - cardWidth - 12, targetCenterX - cardWidth / 2),
    );
    caretLeft = Math.max(24, Math.min(cardWidth - 24, targetCenterX - cardLeft));
  }

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-[75] overflow-hidden"
      onClick={handleClose}
    >
      {/* Dimming backdrop fallback when no live element is matched */}
      {!rect && (
        <div
          className="fixed inset-0 transition-opacity duration-300"
          style={{ backgroundColor: 'rgba(8, 12, 10, 0.72)' }}
        />
      )}

      {/* Real Live Spotlight Cutout around the ACTUAL highlighted button or Quran verse */}
      {rect && (
        <div
          className="fixed rounded-2xl pointer-events-none transition-all duration-300 ease-out"
          style={{
            top: `${rect.top}px`,
            left: `${rect.left}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`,
            boxShadow: `0 0 0 9999px rgba(8, 12, 10, 0.72), 0 0 0 3px ${theme.goldAccent}, 0 0 28px ${theme.goldAccent}88`,
          }}
        >
          {/* Live Interactive Gesture Animation: Double-Tap on real highlighted Ayah */}
          {stepCfg.demoType === 'double-tap' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="absolute w-11 h-11 rounded-full animate-ping opacity-60"
                style={{ border: `2.5px solid ${theme.goldAccent}` }}
              />
              <span
                className="relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-lg border"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.pageBg,
                  borderColor: theme.goldAccent,
                }}
              >
                <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                <span>2×</span>
              </span>
            </div>
          )}

          {/* Live Interactive Gesture Animation: Long-Press hold + mini contextual menu preview */}
          {stepCfg.demoType === 'long-press' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="absolute w-12 h-12 rounded-full animate-pulse opacity-70"
                style={{
                  border: `2.5px dashed ${theme.goldAccent}`,
                  backgroundColor: `${theme.goldAccent}22`,
                }}
              />
              <div
                className="relative -translate-y-7 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold shadow-xl border whitespace-nowrap"
                style={{
                  backgroundColor: theme.surfaceBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <Volume2 className="w-3 h-3" />
                  <span>{t.popoverPlay}</span>
                </span>
                <span style={{ color: theme.surfaceBorder }}>·</span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  <span>{t.tafsirTitle}</span>
                </span>
                <span style={{ color: theme.surfaceBorder }}>·</span>
                <span className="inline-flex items-center gap-1">
                  <Copy className="w-3 h-3" />
                  <span>{t.popoverCopy}</span>
                </span>
              </div>
            </div>
          )}

          {/* Live Animated Pointer Indicator on Highlighted Toolbar Buttons */}
          {stepCfg.demoType === 'pointer' && (
            <div
              className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
              style={
                placeAbove
                  ? { top: '-14px' }
                  : { bottom: '-14px' }
              }
            >
              <span
                className="w-2.5 h-2.5 rounded-full animate-ping"
                style={{ backgroundColor: theme.goldAccent }}
              />
            </div>
          )}
        </div>
      )}

      {/* Floating Coachmark Tooltip Card Pointing Directly at Highlighted Element */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed rounded-2xl border-2 shadow-2xl flex flex-col transition-all duration-300 ease-out"
        style={{
          top: `${cardTop}px`,
          left: `${cardLeft}px`,
          width: `${cardWidth}px`,
          backgroundColor: theme.surfaceBg,
          borderColor: theme.goldAccent,
          color: theme.uiText,
        }}
      >
        {/* Directional Pointer Caret */}
        {rect && (
          <div
            className="w-3.5 h-3.5 rotate-45 absolute border-2 pointer-events-none"
            style={{
              left: `${caretLeft - 7}px`,
              backgroundColor: theme.pageBg,
              top: placeAbove ? undefined : '-8px',
              bottom: placeAbove ? '-8px' : undefined,
              borderTopColor: placeAbove ? 'transparent' : theme.goldAccent,
              borderLeftColor: placeAbove ? 'transparent' : theme.goldAccent,
              borderBottomColor: placeAbove ? theme.goldAccent : 'transparent',
              borderRightColor: placeAbove ? theme.goldAccent : 'transparent',
            }}
          />
        )}

        {/* Compact Header */}
        <div
          className="px-3.5 py-2.5 rounded-t-2xl border-b flex items-center justify-between gap-2"
          style={{
            backgroundColor: theme.pageBg,
            borderColor: theme.surfaceBorder,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: theme.ayahHighlight,
                borderColor: theme.goldAccent,
                color: theme.accent,
              }}
            >
              <StepIcon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="text-[11px] font-extrabold truncate"
                  style={{ color: theme.accent }}
                >
                  {current.badge}
                </span>
                <span
                  className="text-[10px] font-bold tabular-nums shrink-0"
                  style={{ color: theme.mutedText }}
                >
                  ({formatNum(safeIdx + 1)} / {formatNum(total)})
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t.close}
            className="w-6 h-6 rounded-full border flex items-center justify-center shrink-0 cursor-pointer"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.surfaceBorder,
              color: theme.uiText,
            }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Crisp Explanation + Action Hint */}
        <div className="px-4 py-3 space-y-2">
          <h3
            className="text-sm sm:text-[15px] font-extrabold leading-snug"
            style={{ color: theme.inkColor }}
          >
            {current.title}
          </h3>
          <p
            className="text-xs leading-relaxed"
            style={{ color: theme.uiText }}
          >
            {current.desc}
          </p>
          <div
            className="px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1.5"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.goldAccent,
              color: theme.accent,
            }}
          >
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>{current.gestureHint}</span>
          </div>
        </div>

        {/* Step Dots + Prev / Next Controls */}
        <div
          className="px-3.5 py-2.5 rounded-b-2xl border-t flex items-center justify-between gap-2"
          style={{
            backgroundColor: theme.pageBg,
            borderColor: theme.surfaceBorder,
          }}
        >
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleClose}
              className="px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer hover:opacity-80"
              style={{ color: theme.mutedText }}
            >
              {t.skip}
            </button>
            <div className="flex items-center gap-1 ms-1">
              {steps.map((st, i) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStepIdx(i)}
                  aria-label={`${t.tourStepCounter} ${i + 1}`}
                  className="h-1.5 rounded-full transition-all cursor-pointer"
                  style={{
                    width: i === safeIdx ? '16px' : '6px',
                    backgroundColor:
                      i === safeIdx ? theme.accent : theme.surfaceBorder,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {!isFirst && (
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold cursor-pointer"
                style={{
                  backgroundColor: theme.surfaceBg,
                  borderColor: theme.surfaceBorder,
                  color: theme.uiText,
                }}
              >
                {isAr ? (
                  <ChevronRight className="w-3.5 h-3.5" />
                ) : (
                  <ChevronLeft className="w-3.5 h-3.5" />
                )}
                <span>{t.prev}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (isLast) {
                  handleClose();
                } else {
                  setStepIdx((i) => Math.min(total - 1, i + 1));
                }
              }}
              className="inline-flex items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold cursor-pointer shadow-sm"
              style={{
                backgroundColor: theme.accent,
                color: theme.pageBg,
              }}
            >
              <span>{isLast ? t.startReading : t.next}</span>
              {!isLast &&
                (isAr ? (
                  <ChevronLeft className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                ))}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
