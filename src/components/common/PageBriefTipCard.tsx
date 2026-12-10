import React, { useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const STORAGE_KEY = 'zahed_page_tip_views_v1';
const MAX_VIEWS_PER_PAGE = 3;

function readTipViews(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, number>;
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // ignore
  }
  return {};
}

function incrementTipView(pageKey: string): number {
  const map = readTipViews();
  const next = (map[pageKey] || 0) + 1;
  map[pageKey] = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
  return next;
}

interface PageBriefTipCardProps {
  /** Unique page identifier (each page shows this brief tip only on first 3 visits) */
  pageKey: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  /** Auto-hide duration in milliseconds (defaults to 3500–5000ms based on text length) */
  durationMs?: number;
}

export const PageBriefTipCard: React.FC<PageBriefTipCardProps> = ({
  pageKey,
  titleAr,
  titleEn,
  bodyAr,
  bodyEn,
  durationMs,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [visible, setVisible] = useState(false);

  const textBody = isAr ? bodyAr : bodyEn;
  const computedDuration =
    durationMs ?? Math.min(5000, Math.max(3200, 2600 + textBody.length * 22));

  useEffect(() => {
    const views = readTipViews();
    if ((views[pageKey] || 0) >= MAX_VIEWS_PER_PAGE) {
      setVisible(false);
      return;
    }
    incrementTipView(pageKey);
    setVisible(true);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, computedDuration);

    return () => window.clearTimeout(timer);
  }, [pageKey, computedDuration]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-gold)]/12 dark:bg-[var(--zahed-gold)]/15 px-3.5 py-2.5 flex items-start justify-between gap-3 animate-fadeIn shadow-xs"
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="w-7 h-7 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-gold-soft)] flex items-center justify-center shrink-0 mt-0.5">
          <Info className="w-4 h-4" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug">
            {isAr ? titleAr : titleEn}
          </div>
          <p className="text-[11px] sm:text-xs text-[var(--text-primary)] leading-relaxed">
            {textBody}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label={isAr ? 'إغلاق البطاقة التعريفية' : 'Dismiss tip'}
        className="w-7 h-7 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
