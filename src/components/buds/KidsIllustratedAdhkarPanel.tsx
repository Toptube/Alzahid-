import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  KIDS_ILLUSTRATED_ADHKAR,
  type KidsDhikrSceneId,
} from '../../data/budsKidsAdhkarData';
import { formatDigits } from '../../lib/arabicDigits';
import { scopedBudsKey, useBudsChildProfiles } from '../../lib/budsProfileService';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import { stopOfflineSpeech } from '../../lib/offlineSpeechService';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

const KIDS_ADHKAR_DONE_BASE = 'zahed_buds_kids_adhkar_done_v1';

function todayDateKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadTodayDone(childId?: string | null): string[] {
  try {
    const raw = localStorage.getItem(scopedBudsKey(KIDS_ADHKAR_DONE_BASE, childId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { date?: string; ids?: unknown };
    if (parsed.date !== todayDateKey() || !Array.isArray(parsed.ids)) return [];
    return parsed.ids.filter((x): x is string => typeof x === 'string');
  } catch {
    return [];
  }
}

/** Crisp bespoke inline SVG scenes for each child dhikr (zero broken images, emerald/gold palette) */
const KidsDhikrSceneIllustration: React.FC<{ scene: KidsDhikrSceneId }> = ({ scene }) => {
  switch (scene) {
    case 'sleep':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-full block" aria-hidden="true">
          <defs>
            <linearGradient id="dhikr-sleep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D2826" />
              <stop offset="100%" stopColor="#1D4B43" />
            </linearGradient>
          </defs>
          <rect width="240" height="110" fill="url(#dhikr-sleep)" />
          <circle cx="188" cy="34" r="17" fill="#F5DFAA" />
          <circle cx="195" cy="30" r="14" fill="#0F2D2A" />
          <circle cx="52" cy="26" r="2.2" fill="#F5DFAA" />
          <circle cx="94" cy="18" r="1.8" fill="#F5DFAA" />
          <circle cx="136" cy="32" r="2.4" fill="#F5DFAA" />
          <circle cx="72" cy="46" r="1.5" fill="#F5DFAA" />
          <rect x="34" y="72" width="172" height="24" rx="10" fill="#2D5A27" />
          <rect x="44" y="62" width="44" height="14" rx="7" fill="#FAF4E6" />
          <path d="M96 72 Q145 58 196 72 L196 86 L96 86 Z" fill="#C9A24B" opacity="0.88" />
        </svg>
      );
    case 'wake':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-full block" aria-hidden="true">
          <defs>
            <linearGradient id="dhikr-wake" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B7A75" />
              <stop offset="100%" stopColor="#F2D184" />
            </linearGradient>
          </defs>
          <rect width="240" height="110" fill="url(#dhikr-wake)" />
          <circle cx="120" cy="72" r="28" fill="#FFF3C4" />
          <path d="M0 84 Q60 66 120 78 Q180 90 240 74 L240 110 L0 110 Z" fill="#2D5A27" />
          <path d="M0 95 Q80 84 160 94 Q200 98 240 90 L240 110 L0 110 Z" fill="#1D4221" />
        </svg>
      );
    case 'eat_before':
    case 'eat_after':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-full block" aria-hidden="true">
          <rect width="240" height="110" fill={scene === 'eat_before' ? '#1A4034' : '#244A34'} />
          <ellipse cx="120" cy="84" rx="88" ry="18" fill="#122B23" />
          <ellipse cx="120" cy="68" rx="54" ry="22" fill="#FAF4E6" stroke="#C9A24B" strokeWidth="3" />
          <ellipse cx="120" cy="68" rx="38" ry="14" fill="#EFE4CC" />
          <circle cx="108" cy="66" r="6" fill="#C9A24B" />
          <circle cx="122" cy="63" r="6" fill="#3C7A47" />
          <circle cx="134" cy="68" r="5.5" fill="#D97736" />
          <rect x="46" y="42" width="6" height="40" rx="3" fill="#E8C87A" />
          <rect x="188" y="42" width="6" height="40" rx="3" fill="#E8C87A" />
        </svg>
      );
    case 'home_exit':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-full block" aria-hidden="true">
          <rect width="240" height="110" fill="#173D38" />
          <path d="M0 88 L240 88 L240 110 L0 110 Z" fill="#2D5A27" />
          <polygon points="120,18 68,54 172,54" fill="#C9A24B" />
          <rect x="78" y="54" width="84" height="36" rx="4" fill="#FAF4E6" />
          <path d="M108 90 L108 66 Q120 56 132 66 L132 90 Z" fill="#1F4D3A" />
          <circle cx="126" cy="78" r="2" fill="#F2D184" />
        </svg>
      );
    case 'car_travel':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-full block" aria-hidden="true">
          <rect width="240" height="110" fill="#153540" />
          <rect x="0" y="84" width="240" height="26" fill="#23373D" />
          <line x1="16" y1="97" x2="224" y2="97" stroke="#F2D184" strokeWidth="2.5" strokeDasharray="16 14" />
          <path d="M68 74 L84 48 L154 48 L174 74 Z" fill="#2D5A27" stroke="#F2D184" strokeWidth="2" />
          <rect x="54" y="68" width="132" height="18" rx="7" fill="#1E4B3A" stroke="#F2D184" strokeWidth="2" />
          <circle cx="84" cy="86" r="10" fill="#0F1F1D" stroke="#FAF4E6" strokeWidth="2.5" />
          <circle cx="156" cy="86" r="10" fill="#0F1F1D" stroke="#FAF4E6" strokeWidth="2.5" />
        </svg>
      );
    case 'study':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-full block" aria-hidden="true">
          <rect width="240" height="110" fill="#14372E" />
          <path d="M48 78 Q84 62 120 76 Q156 62 192 78 L192 36 Q156 22 120 36 Q84 22 48 36 Z" fill="#FAF4E6" stroke="#C9A24B" strokeWidth="2.5" />
          <line x1="120" y1="36" x2="120" y2="76" stroke="#C9A24B" strokeWidth="2" />
          <circle cx="120" cy="20" r="7" fill="#F2D184" />
        </svg>
      );
    case 'parents_dua':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-full block" aria-hidden="true">
          <rect width="240" height="110" fill="#1B3E31" />
          <path
            d="M120 84 C92 64 74 50 74 36 C74 25 83 18 94 18 C104 18 113 24 120 34 C127 24 136 18 146 18 C157 18 166 25 166 36 C166 50 148 64 120 84 Z"
            fill="#C9A24B"
          />
          <circle cx="62" cy="36" r="3" fill="#F5DFAA" opacity="0.7" />
          <circle cx="178" cy="36" r="3" fill="#F5DFAA" opacity="0.7" />
        </svg>
      );
  }
};

interface KidsIllustratedAdhkarPanelProps {
  onEarnStars?: (delta: number) => void;
}

export const KidsIllustratedAdhkarPanel: React.FC<KidsIllustratedAdhkarPanelProps> = ({
  onEarnStars,
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const { activeChild, activeChildId } = useBudsChildProfiles();
  const [doneIds, setDoneIds] = useState<string[]>(() => loadTodayDone(activeChildId));

  useEffect(() => {
    setDoneIds(loadTodayDone(activeChildId));
  }, [activeChildId]);

  useEffect(() => {
    return () => {
      stopOfflineSpeech();
    };
  }, []);

  const translatableBatch = useMemo(() => {
    if (locale === 'ar' || locale === 'en') return [];
    return [
      'Illustrated Daily Adhkar for Kids',
      'Gentle daily remembrances with calm audio to memorize sleep, meal, and morning duas',
      'Reset Today',
      'Great job! Said today',
      'I said it (+1 Star)',
      ...KIDS_ILLUSTRATED_ADHKAR.flatMap((d) => [d.titleEn, d.whenEn, d.englishText, d.kidMeaningEn]),
    ];
  }, [locale]);

  const translated = useLiveTranslatedBatch(
    translatableBatch,
    locale,
    locale !== 'ar' && locale !== 'en'
  );
  const locHeaderTitle = isAr
    ? 'أذكار الصغار المصوّرة'
    : locale === 'en'
      ? 'Illustrated Daily Adhkar for Kids'
      : translated[0] || 'Illustrated Daily Adhkar for Kids';
  const locHeaderSub = isAr
    ? activeChild
      ? `ردّد أذكار اليوم مع جدّو يا ${activeChild.name} واجمع نجومك!`
      : 'بطاقات لطيفة بصوت هادئ لحفظ أذكار النوم والاستيقاظ والأكل والخروج من البيت'
    : locale === 'en'
      ? 'Gentle daily remembrances with calm audio to memorize sleep, meal, and morning duas'
      : translated[1] || 'Gentle daily remembrances with calm audio to memorize sleep, meal, and morning duas';
  const locResetLabel = isAr ? 'إعادة لليوم' : locale === 'en' ? 'Reset Today' : translated[2] || 'Reset Today';
  const locDoneLabel = isAr ? 'أحسنت يا بطل! قلته اليوم' : locale === 'en' ? 'Great job! Said today' : translated[3] || 'Great job! Said today';
  const locSayCta = isAr
    ? `قلته اليوم (+${formatDigits(1, true)} نجمة)`
    : locale === 'en'
      ? 'I said it (+1 Star)'
      : translated[4] || 'I said it (+1 Star)';

  const persistDone = (next: string[]) => {
    setDoneIds(next);
    try {
      localStorage.setItem(
        scopedBudsKey(KIDS_ADHKAR_DONE_BASE, activeChildId),
        JSON.stringify({ date: todayDateKey(), ids: next })
      );
    } catch {
      // ignore
    }
  };

  const handleMarkDone = (id: string) => {
    if (doneIds.includes(id)) return;
    persistDone([...doneIds, id]);
    onEarnStars?.(1);
    const prefs = loadWorshipPrefs();
    if (prefs.soundEnabled) playCompletionChime();
  };

  const handleResetToday = () => {
    persistDone([]);
  };

  return (
    <div className="space-y-4">
      {/* Slim Calm Header */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[#0f3528] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <h3 className="font-editorial text-lg sm:text-xl font-extrabold leading-snug">
            {locHeaderTitle}
          </h3>
          <p className="text-xs sm:text-sm text-white/80">
            {locHeaderSub}
          </p>
        </div>

        {doneIds.length > 0 && (
          <button
            type="button"
            onClick={handleResetToday}
            className="min-h-[36px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{locResetLabel}</span>
          </button>
        )}
      </div>

      {/* Responsive Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {KIDS_ILLUSTRATED_ADHKAR.map((item, idx) => {
          const isDone = doneIds.includes(item.id);
          const baseIdx = 5 + idx * 4;
          const cardTitle = isAr ? item.titleAr : locale === 'en' ? item.titleEn : translated[baseIdx] || item.titleEn;
          const cardWhen = isAr ? item.whenAr : locale === 'en' ? item.whenEn : translated[baseIdx + 1] || item.whenEn;
          const cardTrans = locale === 'en' ? item.englishText : translated[baseIdx + 2] || item.englishText;
          const cardMeaning = isAr ? item.kidMeaningAr : locale === 'en' ? item.kidMeaningEn : translated[baseIdx + 3] || item.kidMeaningEn;

          return (
            <article
              key={item.id}
              className={`rounded-2xl border overflow-hidden flex flex-col transition-colors ${
                isDone
                  ? 'border-emerald-600/50 bg-emerald-600/8 dark:bg-emerald-500/10'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
              }`}
            >
              {/* Illustrated Scene Strip */}
              <div className="relative h-24 w-full overflow-hidden">
                <KidsDhikrSceneIllustration scene={item.scene} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent flex items-end justify-between px-3.5 py-2.5">
                  <div className="min-w-0">
                    <h4 className="font-editorial text-sm sm:text-base font-extrabold text-white leading-tight break-words leading-snug">
                      {cardTitle}
                    </h4>
                    <p className="text-[11px] text-white/85 break-words leading-snug">
                      {cardWhen}
                    </p>
                  </div>
                  <div className="shrink-0 ms-2">
                    <SpeakArabicButton
                      id={`kids_dhikr_${item.id}_${locale}`}
                      textAr={item.arabicText}
                      quranRef={item.quranRef}
                      speechLang={item.quranRef ? 'ar' : locale}
                      voiceStyle="dua"
                      compact
                    />
                  </div>
                </div>
              </div>

              {/* Dhikr Text + Simple Meaning + Star Action */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <p
                    className="font-quran text-lg sm:text-xl leading-[2] text-[var(--text-primary)] font-bold"
                    dir="rtl"
                  >
                    {item.arabicText}
                  </p>
                  {!isAr && (
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {cardTrans}
                    </p>
                  )}
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {cardMeaning}
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                  {isDone ? (
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{locDoneLabel}</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMarkDone(item.id)}
                      className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#2D5A27] hover:bg-[#23491E] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Star className="w-3.5 h-3.5 fill-current text-[#F2D58B]" />
                      <span>{locSayCta}</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
