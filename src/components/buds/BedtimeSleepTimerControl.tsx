import React, { useEffect, useRef, useState } from 'react';
import { Check, MoonStar, Timer } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDigits } from '../../lib/arabicDigits';
import {
  getOfflineSpeechSnapshot,
  setSpeechSleepTimer,
  subscribeOfflineSpeech,
  type OfflineSpeechSnapshot,
  type SpeechSleepTimerMode,
} from '../../lib/offlineSpeechService';

const SLEEP_OPTIONS: Array<{
  mode: SpeechSleepTimerMode;
  labelAr: string;
  labelEn: string;
}> = [
  { mode: 'off', labelAr: 'إيقاف المؤقّت', labelEn: 'Timer Off' },
  { mode: 'end_of_story', labelAr: 'عند نهاية الحدوتة', labelEn: 'End of Story' },
  { mode: '10', labelAr: 'بعد ١٠ دقائق', labelEn: '10 Minutes' },
  { mode: '20', labelAr: 'بعد ٢٠ دقيقة', labelEn: '20 Minutes' },
  { mode: '30', labelAr: 'بعد ٣٠ دقيقة', labelEn: '30 Minutes' },
];

function formatCountdown(sec: number, isAr: boolean): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return formatDigits(`${mm}:${ss}`, isAr);
}

export const BedtimeSleepTimerControl: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [open, setOpen] = useState(false);
  const [snap, setSnap] = useState<OfflineSpeechSnapshot>(() => getOfflineSpeechSnapshot());
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeOfflineSpeech((next) => setSnap(next));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const isActive = snap.sleepTimerMode !== 'off';

  const activeBadge =
    snap.sleepTimerMode === 'end_of_story'
      ? isAr
        ? 'نهاية الحدوتة'
        : 'End'
      : snap.sleepRemainingSec !== null
        ? formatCountdown(snap.sleepRemainingSec, isAr)
        : null;

  return (
    <div ref={containerRef} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        title={isAr ? 'مؤقّت النوم لحواديت قبل النوم' : 'Bedtime Story Sleep Timer'}
        className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
          isActive
            ? 'border-[#c9a34e] bg-[#0d3b38] text-[#faf6ec] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
        }`}
      >
        {isActive ? (
          <MoonStar className="w-3.5 h-3.5 text-[#f4d78b] dark:text-[var(--zahed-midnight)] shrink-0" />
        ) : (
          <Timer className="w-3.5 h-3.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />
        )}
        <span>{isAr ? 'مؤقّت النوم' : 'Sleep Timer'}</span>
        {activeBadge && (
          <span className="px-1.5 py-0.5 rounded-md bg-white/15 dark:bg-black/15 text-[11px] font-extrabold tabular-nums">
            {activeBadge}
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute end-0 top-full mt-2 w-56 rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-xl p-1.5 z-40 space-y-0.5"
        >
          <div className="px-2.5 py-1.5 border-b border-[var(--border-hairline)] flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <MoonStar className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'إيقاف هادئ قبل النوم' : 'Gentle Bedtime Stop'}</span>
            </span>
          </div>

          {SLEEP_OPTIONS.map((opt) => {
            const selected = snap.sleepTimerMode === opt.mode;
            return (
              <button
                key={opt.mode}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => {
                  setSpeechSleepTimer(opt.mode);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#13534a] text-[#faf6ec] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]'
                }`}
              >
                <span>{isAr ? opt.labelAr : opt.labelEn}</span>
                {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}

          <p className="px-2.5 pt-1 pb-1 text-[10px] text-[var(--text-muted)] leading-snug">
            {isAr
              ? 'ينخفض الصوت تدريجياً بلطف قبل الإيقاف حتى ينام الطفل بهدوء.'
              : 'Voice gently fades out before stopping so your child drifts off peacefully.'}
          </p>
        </div>
      )}
    </div>
  );
};
