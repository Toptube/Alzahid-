import React, { useEffect, useState } from 'react';
import { Bird, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getStoryAmbienceSnapshot,
  setStoryAmbienceVolume,
  stopStoryAmbience,
  subscribeStoryAmbience,
  toggleGardenAmbience,
  type StoryAmbienceSnapshot,
} from '../../lib/storyAmbienceEngine';

interface StoryAmbienceToggleBarProps {
  /** Compact inline pill designed to sit right beside the Listen button on a single row */
  compact?: boolean;
  /** Optional className override */
  className?: string;
}

export const StoryAmbienceToggleBar: React.FC<StoryAmbienceToggleBarProps> = ({
  compact = true,
  className = '',
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [snap, setSnap] = useState<StoryAmbienceSnapshot>(() => getStoryAmbienceSnapshot());

  useEffect(() => {
    const unsub = subscribeStoryAmbience(setSnap);
    return () => {
      unsub();
      stopStoryAmbience();
    };
  }, []);

  const isOn = snap.mode === 'garden';

  return (
    <div
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-label={isAr ? 'صوت خلفية الحديقة' : 'Garden background sound'}
    >
      <button
        type="button"
        onClick={toggleGardenAmbience}
        aria-pressed={isOn}
        title={
          isAr
            ? 'صوت خلفية هادئ: بلابل وعصافير وحفيف أوراق الشجر'
            : 'Peaceful garden soundscape: nightingales, sparrows & rustling leaves'
        }
        className={`${
          compact ? 'min-h-[36px] px-3 py-1.5 text-xs' : 'min-h-[40px] px-3.5 py-2 text-xs sm:text-sm'
        } rounded-xl border font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 ${
          isOn
            ? 'bg-[#2D5A27] border-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:border-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
            : 'border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
        }`}
      >
        <Bird className={`w-3.5 h-3.5 shrink-0 ${isOn ? 'animate-pulse' : ''}`} />
        <span>{isAr ? 'صوت خلفية' : 'Garden Sound'}</span>
        {isOn ? (
          <Volume2 className="w-3.5 h-3.5 shrink-0 opacity-90" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 shrink-0 opacity-55" />
        )}
      </button>

      {isOn && (
        <label className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90">
          <span className="sr-only">{isAr ? 'مستوى صوت الخلفية' : 'Background volume'}</span>
          <input
            type="range"
            min={0.1}
            max={0.9}
            step={0.05}
            value={snap.volume}
            onChange={(e) => setStoryAmbienceVolume(Number(e.target.value))}
            aria-label={isAr ? 'مستوى صوت الخلفية' : 'Background sound volume'}
            className="w-16 accent-[#2D5A27] dark:accent-[#C9A24B] cursor-pointer"
          />
        </label>
      )}
    </div>
  );
};
