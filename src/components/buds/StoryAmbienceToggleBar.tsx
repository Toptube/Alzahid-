import React, { useEffect, useState } from 'react';
import { Bird, MoonStar, Volume2, VolumeX, Waves } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getStoryAmbienceState,
  setStoryAmbienceVolume,
  startStoryAmbience,
  stopStoryAmbience,
  subscribeStoryAmbience,
  type StoryAmbienceMode,
} from '../../lib/storyAmbienceEngine';

/**
 * Compact, zero-music natural soundscape selector for Al-Zahid Buds stories.
 * Automatically stops when the reader unmounts so audio never lingers.
 */
export const StoryAmbienceToggleBar: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [ambience, setAmbience] = useState(() => getStoryAmbienceState());

  useEffect(() => {
    const unsub = subscribeStoryAmbience(setAmbience);
    return () => {
      unsub();
      stopStoryAmbience();
    };
  }, []);

  const presets: Array<{
    id: Exclude<StoryAmbienceMode, 'off'>;
    labelAr: string;
    labelEn: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'birds', labelAr: 'عصافير الحديقة', labelEn: 'Garden Birds', icon: Bird },
    { id: 'waves', labelAr: 'موج البحر', labelEn: 'Calm Waves', icon: Waves },
    { id: 'night', labelAr: 'سكون الليل', labelEn: 'Night Breeze', icon: MoonStar },
  ];

  const handleToggle = (id: Exclude<StoryAmbienceMode, 'off'>) => {
    if (ambience.mode === id) {
      stopStoryAmbience();
    } else {
      startStoryAmbience(id);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
          {ambience.mode === 'off' ? (
            <VolumeX className="w-3.5 h-3.5 opacity-75 shrink-0" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 shrink-0 animate-pulse" />
          )}
          <span>{isAr ? 'همس الطبيعة الهادئ (بدون موسيقى):' : 'Soft Nature Ambience (No Music):'}</span>
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {presets.map(({ id, labelAr, labelEn, icon: Icon }) => {
            const active = ambience.mode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleToggle(id)}
                className={`min-h-[32px] px-2.5 py-1 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#2D5A27] bg-[#2D5A27] text-white dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? labelAr : labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {ambience.mode !== 'off' && (
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="zahed-ambience-vol">
            {isAr ? 'مستوى صوت الطبيعة' : 'Nature ambience volume'}
          </label>
          <input
            id="zahed-ambience-vol"
            type="range"
            min={0.08}
            max={0.55}
            step={0.03}
            value={ambience.volume}
            onChange={(e) => setStoryAmbienceVolume(Number(e.target.value))}
            className="w-20 sm:w-24 accent-[#2D5A27] dark:accent-[#C9A24B] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => stopStoryAmbience()}
            className="min-h-[28px] px-2 py-0.5 rounded-lg border border-[var(--border-hairline)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isAr ? 'إيقاف' : 'Off'}
          </button>
        </div>
      )}
    </div>
  );
};
