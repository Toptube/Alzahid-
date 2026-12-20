import React, { useEffect, useState } from 'react';
import { Mic2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  ARABIC_NARRATOR_VOICE_OPTIONS,
  getPreferredArabicVoice,
  setPreferredArabicVoice,
  subscribeOfflineSpeech,
  type ArabicNarratorVoiceId,
} from '../../lib/offlineSpeechService';

/**
 * Compact Arabic Narrator Voice Selector
 * Lets users switch between free verified neural Arabic voices (Egyptian Shakir,
 * Egyptian Soft Salma, Warm Laith, Gentle Rami, Classic Hamed) directly inside the reader.
 */
export const StoryVoiceSelectControl: React.FC = () => {
  const { locale } = useApp();
  const [voiceId, setVoiceId] = useState<ArabicNarratorVoiceId>(() => getPreferredArabicVoice());

  useEffect(() => {
    return subscribeOfflineSpeech(() => {
      setVoiceId(getPreferredArabicVoice());
    });
  }, []);

  if (locale !== 'ar') return null;

  return (
    <label className="min-h-[32px] px-2 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-secondary)] shrink-0">
      <Mic2 className="w-3.5 h-3.5 text-[#2D5A27] dark:text-[#F0CB75] shrink-0" />
      <span className="sr-only">صوت الراوي</span>
      <select
        value={voiceId}
        onChange={(e) => {
          const next = e.target.value as ArabicNarratorVoiceId;
          setVoiceId(next);
          setPreferredArabicVoice(next);
        }}
        aria-label="اختيار صوت الراوي"
        className="bg-transparent text-[11px] font-bold text-[var(--text-primary)] focus:outline-none cursor-pointer"
      >
        {ARABIC_NARRATOR_VOICE_OPTIONS.map((opt) => (
          <option key={opt.id} value={opt.id} className="bg-[var(--bg-canvas)] text-[var(--text-primary)]">
            {opt.labelAr}
          </option>
        ))}
      </select>
    </label>
  );
};
