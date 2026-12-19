import React from 'react';
import { Award, Check, Compass, Sparkles, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { BraaemStoryBook } from '../../data/braaemAlZahidStories';
import { formatDigits } from '../../lib/arabicDigits';

interface LittleTravelerJourneyMapProps {
  stories: BraaemStoryBook[];
  doneIds: string[];
  onSelectStory: (story: BraaemStoryBook) => void;
  onOpenCertificate?: () => void;
}

/**
 * «مسار المسافر الصغير» — Interactive Emerald & Gold Story Journey Map
 * Connects every Al-Zahid Buds story as a glowing station along a child-friendly path.
 * Automatically scales as new stories are added to BRAAEM_GRANDPA_STORIES.
 */
export const LittleTravelerJourneyMap: React.FC<LittleTravelerJourneyMapProps> = ({
  stories,
  doneIds,
  onSelectStory,
  onOpenCertificate,
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';

  const doneSet = new Set(doneIds);
  const completedCount = stories.filter((s) => doneSet.has(s.id)).length;
  const pct = stories.length > 0 ? Math.round((completedCount / stories.length) * 100) : 0;

  // Highlight the first unfinished story as "Next Station"
  const nextStationId = stories.find((s) => !doneSet.has(s.id))?.id ?? null;

  return (
    <section className="rounded-2xl border border-[#2D5A27]/30 dark:border-[var(--accent-gold-line)] bg-gradient-to-br from-[#FBF7EC] via-[#F5EEDC] to-[#EFE5CC] dark:from-[#12261E] dark:via-[#152D23] dark:to-[#10201A] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-[#2D5A27] text-[#F5DFAA] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] flex items-center justify-center shrink-0 shadow-xs">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-editorial text-base sm:text-lg font-extrabold text-[#183C2B] dark:text-[#F5E8CC] leading-tight">
              {isAr ? 'مسار المسافر الصغير' : 'Little Traveler Journey Map'}
            </h4>
            <p className="text-[11px] sm:text-xs font-semibold text-[#475B4F] dark:text-[#C5D2C9]">
              {completedCount === stories.length && stories.length > 0
                ? isAr
                  ? 'ما شاء الله! أضأت كل نجوم الرحلة حتى الآن'
                  : 'MashaAllah! You lit up every star on the journey so far'
                : isAr
                  ? 'أكمل كل حدوتة لتضيء نجمتها الذهبية على الخريطة'
                  : 'Finish each story to light up its golden star on the map'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-black/25 border border-[#C9A24B]/45 text-xs font-extrabold text-[#183C2B] dark:text-[#F5DFAA] tabular-nums">
            <Star className="w-4 h-4 text-[#C9A24B] fill-[#C9A24B]" />
            <span>
              {formatDigits(completedCount, isAr)} / {formatDigits(stories.length, isAr)}
            </span>
            <span className="text-[11px] opacity-75">({formatDigits(pct, isAr)}%)</span>
          </div>

          {onOpenCertificate && (
            <button
              type="button"
              onClick={onOpenCertificate}
              className="min-h-[34px] px-3 py-1.5 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'شهادة بطل براعم الزاهد' : 'Hero Certificate'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Horizontal Journey Path with Connected Emerald/Gold Track */}
      <div className="relative overflow-x-auto no-scrollbar pb-1">
        <div className="relative flex items-start justify-between gap-3 min-w-[540px] px-2 pt-2">
          {/* Connecting Golden Dashed Track Behind Stations */}
          <div
            aria-hidden="true"
            className="absolute top-[38px] inset-x-10 h-1 rounded-full bg-[#2D5A27]/18 dark:bg-[#C9A24B]/20 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#2D5A27] via-[#C9A24B] to-[#C9A24B] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>

          {stories.map((story) => {
            const isDone = doneSet.has(story.id);
            const isNext = story.id === nextStationId;
            const title = story.title[locale] || story.title.en;
            const shortTitle =
              title.length > 22 ? `${title.slice(0, 21).trim()}…` : title;

            return (
              <button
                key={story.id}
                type="button"
                onClick={() => onSelectStory(story)}
                className="group relative z-10 flex flex-col items-center gap-1.5 w-[96px] sm:w-[112px] shrink-0 text-center cursor-pointer focus:outline-none"
              >
                {/* Station Thumbnail Medallion */}
                <div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full p-0.5 transition-transform duration-200 group-hover:scale-105 ${
                    isDone
                      ? 'bg-gradient-to-br from-[#C9A24B] via-[#F2D27E] to-[#9A6F1C] shadow-[0_0_16px_rgba(201,162,75,0.45)]'
                      : isNext
                        ? 'bg-gradient-to-br from-[#2D5A27] to-[#C9A24B] ring-4 ring-[#C9A24B]/30'
                        : 'bg-[#2D5A27]/25 dark:bg-white/15'
                  }`}
                >
                  <img
                    src={story.coverImage}
                    alt={title}
                    loading="lazy"
                    className={`w-full h-full rounded-full object-cover border-2 border-[#FFFDF5] dark:border-[#12261E] ${
                      !isDone && !isNext ? 'opacity-80 grayscale-[20%] group-hover:opacity-100 group-hover:grayscale-0' : ''
                    }`}
                  />

                  {/* Corner Star / Order Badge */}
                  <span
                    className={`absolute -top-1 -end-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold border-2 border-[#FFFDF5] dark:border-[#12261E] shadow-xs ${
                      isDone
                        ? 'bg-[#C9A24B] text-[#142D21]'
                        : isNext
                          ? 'bg-[#2D5A27] text-white'
                          : 'bg-[#E5DEC9] dark:bg-[#1E3A2D] text-[#183C2B] dark:text-[#E5DEC9]'
                    }`}
                  >
                    {isDone ? (
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    ) : isNext ? (
                      <Sparkles className="w-3 h-3" />
                    ) : (
                      formatDigits(story.order, isAr)
                    )}
                  </span>
                </div>

                {/* Station Label */}
                <span
                  className={`text-[11px] font-extrabold leading-snug line-clamp-2 ${
                    isDone
                      ? 'text-[#183C2B] dark:text-[#F5DFAA]'
                      : isNext
                        ? 'text-[#2D5A27] dark:text-emerald-300'
                        : 'text-[#55665B] dark:text-[#A9B9B0]'
                  }`}
                >
                  {shortTitle}
                </span>

                {isNext && (
                  <span className="text-[10px] font-extrabold text-[#9A6F1C] dark:text-[#F0CB75]">
                    {isAr ? 'محطتك الآن' : 'Next Stop'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
