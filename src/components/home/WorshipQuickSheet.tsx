import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

export interface WorshipQuickSheetProps {
  open: boolean;
  onClose: () => void;
  icon: React.ReactNode;
  titleAr: string;
  titleEn: string;
  explainAr: string;
  explainEn: string;
  statusLine?: string;
  ctaLabelAr: string;
  ctaLabelEn: string;
  onCta: () => void;
  secondaryCtaLabelAr?: string;
  secondaryCtaLabelEn?: string;
  onSecondaryCta?: () => void;
  children?: React.ReactNode;
}

export const WorshipQuickSheet: React.FC<WorshipQuickSheetProps> = ({
  open,
  onClose,
  icon,
  titleAr,
  titleEn,
  explainAr,
  explainEn,
  statusLine,
  ctaLabelAr,
  ctaLabelEn,
  onCta,
  secondaryCtaLabelAr,
  secondaryCtaLabelEn,
  onSecondaryCta,
  children,
}) => {
  const { lang, theme } = useApp();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const prefersReducedMotion = useReducedMotion();
  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useBodyScrollLock(open);
  useContainedScroll(scrollBodyRef, open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onCloseModalEvent = () => {
      onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('zahed:close-active-modal', onCloseModalEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('zahed:close-active-modal', onCloseModalEvent);
    };
  }, [open, onClose]);

  const backdropTransition = prefersReducedMotion ? { duration: 0.01 } : { duration: 0.2 };
  const panelTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 320, damping: 30 };

  const title = isAr ? titleAr : titleEn;
  const explain = isAr ? explainAr : explainEn;
  const ctaLabel = isAr ? ctaLabelAr : ctaLabelEn;
  const secondaryCtaLabel = isAr ? secondaryCtaLabelAr : secondaryCtaLabelEn;
  const trimmedStatus = statusLine?.trim() || '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="worship-quick-sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={backdropTransition}
          dir={isAr ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-[85] flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={onClose}
        >
          <motion.div
            key="worship-quick-sheet-panel"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={panelTransition}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-h-[88vh] sm:h-auto sm:max-h-[90vh] sm:max-w-2xl rounded-t-3xl sm:rounded-3xl border-t sm:border overflow-hidden flex flex-col shadow-2xl ${
              isDark
                ? 'bg-gradient-to-b from-[#0A2B22] via-[#072019] to-[#051712] border-[#C8A24A]/55 text-[#FAF4E4]'
                : 'bg-gradient-to-b from-[#FCF9F0] via-[#F7F1E1] to-[#F2E9D3] border-[#C8A24A]/55 text-[#0F3D2E]'
            }`}
          >
            {/* Header */}
            <header
              className={`shrink-0 px-4 sm:px-6 py-4 border-b flex items-center justify-between gap-3 ${
                isDark
                  ? 'bg-[#08241C]/95 border-[#C8A24A]/28'
                  : 'bg-[#0F3D2E] text-[#FAF4E4] border-[#C8A24A]/45'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-2xl bg-[#C8A24A]/20 border border-[#E5C16A]/50 text-[#F4D688] inline-flex items-center justify-center shrink-0">
                  {icon}
                </span>
                <h2 className="font-editorial text-lg sm:text-xl font-extrabold text-[#FCF3D8] leading-tight min-w-0 break-words">
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-9 h-9 rounded-xl border border-[#C8A24A]/45 bg-black/20 hover:bg-black/35 text-[#FAF4E4] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3.5 zahed-scroll-contain"
            >
              {/* Single-line Explanation */}
              <p
                className={`rounded-2xl border px-3.5 py-2.5 text-xs sm:text-[13px] font-bold leading-relaxed ${
                  isDark
                    ? 'bg-[#0C3328]/85 border-[#C8A24A]/35 text-[#EED9A4]'
                    : 'bg-[#FAF4E2] border-[#C8A24A]/45 text-[#174A38]'
                }`}
              >
                {explain}
              </p>

              {/* Optional Compact Status Line */}
              {trimmedStatus !== '' && (
                <div
                  className={`rounded-xl border px-3.5 py-2 text-xs sm:text-[13px] font-extrabold tabular-nums ${
                    isDark
                      ? 'bg-[#09271E]/90 border-[#C8A24A]/30 text-[#F8E2A2]'
                      : 'bg-[#FFFCF4] border-[#C8A24A]/40 text-[#0F3D2E]'
                  }`}
                >
                  {trimmedStatus}
                </div>
              )}

              {/* Compact Expandable Rows / Custom Content */}
              {children}
            </div>

            {/* Primary CTA Footer */}
            <div
              className={`shrink-0 px-4 sm:px-6 py-3.5 border-t ${
                isDark
                  ? 'bg-[#072019]/95 border-[#C8A24A]/25'
                  : 'bg-[#F4ECDA]/95 border-[#C8A24A]/35'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onCta}
                  className={`flex-1 min-w-[140px] min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-[0.98] ${
                    isDark
                      ? 'bg-gradient-to-b from-[#E5C169] to-[#BE9135] text-[#08221A] shadow-md hover:brightness-105'
                      : 'bg-[#0F3D2E] text-[#FAF3DD] hover:bg-[#15523D] shadow-sm'
                  }`}
                >
                  <span>{ctaLabel}</span>
                  <DirArrow className="w-4 h-4 shrink-0" />
                </button>
                {secondaryCtaLabel && onSecondaryCta && (
                  <button
                    type="button"
                    onClick={onSecondaryCta}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      isDark
                        ? 'bg-[#0E362A] border-[#C8A24A]/55 text-[#F6DF9F] hover:bg-[#144738]'
                        : 'bg-[#FFFDF6] border-[#C8A24A]/65 text-[#0F3D2E] hover:bg-[#EFE4C7]'
                    }`}
                  >
                    <span>{secondaryCtaLabel}</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
