import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCountDigits } from '../../data/dailyTasbihWirdData';
import {
  DHIKR_CHALLENGES_UPDATED_EVENT,
  getChallengeBadges,
  loadDhikrChallenges,
  updateDhikrChallenge,
  type DhikrChallenge,
} from '../../lib/dhikrChallengeEngine';
import { scheduleUnifiedPrefsNativeSync } from '../../lib/unifiedPrefsMap';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { ChallengeBadgeRow } from './DhikrChallengesCard';

export const OPEN_DHIKR_CHALLENGE_EVENT = 'zahed:open-dhikr-challenge';

export function openDhikrChallengePage(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_DHIKR_CHALLENGE_EVENT));
  }
}

export interface DhikrChallengePageProps {
  open: boolean;
  onClose: () => void;
}

export const DhikrChallengePage: React.FC<DhikrChallengePageProps> = ({ open, onClose }) => {
  const { lang, theme, navigate } = useApp();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const prefersReducedMotion = useReducedMotion();
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const [challenges, setChallenges] = useState<DhikrChallenge[]>(() => loadDhikrChallenges());

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const sync = () => setChallenges(loadDhikrChallenges());
    sync();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
    window.addEventListener('zahed:unified-prefs-hydrated', sync);
    window.addEventListener('storage', sync);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
      window.removeEventListener('zahed:unified-prefs-hydrated', sync);
      window.removeEventListener('storage', sync);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const orderedChallenges = useMemo(() => {
    const salawat = challenges.find((c) => c.id === 'million-salawat');
    const istighfar = challenges.find((c) => c.id === 'million-istighfar');
    const flagships = [salawat, istighfar].filter(Boolean) as DhikrChallenge[];
    const others = challenges.filter(
      (c) => c.id !== 'million-salawat' && c.id !== 'million-istighfar'
    );
    return [...flagships, ...others];
  }, [challenges]);

  const handleStartCounting = (ch: DhikrChallenge) => {
    if (!ch.active) {
      setChallenges(updateDhikrChallenge(ch.id, { active: true }));
      scheduleUnifiedPrefsNativeSync(undefined, 600);
    }
    const win = window as unknown as {
      __zahedPendingTasbihMode?: 'wird' | 'challenge';
      __zahedPendingTasbihChallengeId?: string;
    };
    win.__zahedPendingTasbihMode = 'challenge';
    win.__zahedPendingTasbihChallengeId = ch.id;
    onClose();
    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('zahed:tasbih-enter-challenge', {
          detail: { challengeId: ch.id },
        })
      );
    }, 60);
  };

  const handleTogglePause = (ch: DhikrChallenge) => {
    setChallenges(updateDhikrChallenge(ch.id, { active: !ch.active }));
    scheduleUnifiedPrefsNativeSync(undefined, 600);
  };

  const backdropTransition = prefersReducedMotion ? { duration: 0.01 } : { duration: 0.2 };
  const panelTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 320, damping: 30 };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="dhikr-challenge-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={backdropTransition}
          dir={isAr ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-[85] flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'تحدي المليون' : 'Million Dhikr Challenge'}
          onClick={onClose}
        >
          <motion.div
            key="dhikr-challenge-sheet"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={panelTransition}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-3xl border-0 sm:border overflow-hidden flex flex-col shadow-2xl ${
              isDark
                ? 'bg-gradient-to-b from-[#0A2B22] via-[#072019] to-[#051712] sm:border-[#C8A24A]/55 text-[#FAF4E4]'
                : 'bg-gradient-to-b from-[#FCF9F0] via-[#F7F1E1] to-[#F2E9D3] sm:border-[#C8A24A]/55 text-[#0F3D2E]'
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
                  <Trophy className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-editorial text-lg sm:text-xl font-extrabold text-[#FCF3D8] leading-tight">
                    {isAr ? 'تحدي المليون' : 'Million Dhikr Challenge'}
                  </h2>
                  <p className="text-[11px] sm:text-xs font-medium text-[#DFC484]">
                    {isAr
                      ? 'مسارك المستمر في الصلاة على النبي ﷺ والاستغفار'
                      : 'Your continuous Salawat ﷺ and Istighfar journey'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق تحدي المليون' : 'Close Million Dhikr Challenge'}
                className="w-9 h-9 rounded-xl border border-[#C8A24A]/45 bg-black/20 hover:bg-black/35 text-[#FAF4E4] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-4">
              {/* Badge Ladder Explanation */}
              <div
                className={`rounded-2xl border px-3.5 py-2.5 flex items-start gap-2.5 text-xs sm:text-[13px] font-bold leading-relaxed ${
                  isDark
                    ? 'bg-[#0C3328]/85 border-[#C8A24A]/35 text-[#EED9A4]'
                    : 'bg-[#FAF4E2] border-[#C8A24A]/45 text-[#174A38]'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#C8A24A] shrink-0 mt-0.5" />
                <p>
                  {isAr
                    ? 'كل ١٠٠٠ ذكر = نجمة، ٥ نجوم = قمر، ٥ أقمار = تاج، ٤ تيجان = شمس.'
                    : 'Every 1,000 dhikr = 1 Star, 5 Stars = 1 Moon, 5 Moons = 1 Crown, 4 Crowns = 1 Sun.'}
                </p>
              </div>

              {/* Challenge Cards */}
              <div className="space-y-3.5">
                {orderedChallenges.map((ch) => {
                  const pct = Math.min(
                    100,
                    ch.target > 0 ? Math.round((ch.count / ch.target) * 1000) / 10 : 0
                  );
                  const badges = getChallengeBadges(ch.count);
                  const starBadge = badges[0];
                  const remainingToNextStar = Math.max(1, 1000 - (starBadge?.remainder ?? 0));
                  const isPaused = !ch.active;

                  return (
                    <article
                      key={ch.id}
                      className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 transition-colors ${
                        isDark
                          ? isPaused
                            ? 'bg-[#081F19]/75 border-[#C8A24A]/22 opacity-85'
                            : 'bg-gradient-to-b from-[#0E382C]/92 to-[#09271E]/95 border-[#C8A24A]/45 shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
                          : isPaused
                            ? 'bg-[#F5EEDD]/75 border-[#C8A24A]/28 opacity-85'
                            : 'bg-[#FFFCF4] border-[#C8A24A]/48 shadow-[0_6px_18px_rgba(15,61,46,0.08)]'
                      }`}
                    >
                      {/* Card Title + Status */}
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 space-y-0.5">
                          <h3
                            className={`font-editorial text-base sm:text-lg font-extrabold leading-snug ${
                              isDark ? 'text-[#FCF2D4]' : 'text-[#0F3D2E]'
                            }`}
                          >
                            {isAr ? ch.titleAr : ch.titleEn}
                          </h3>
                          <p
                            className={`text-xs font-bold tabular-nums inline-flex items-center gap-1.5 ${
                              isDark ? 'text-[#DFC27A]' : 'text-[#7A5714]'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5 fill-current text-[#D4A645] shrink-0" />
                            <span>
                              {isAr
                                ? `باقي ${formatCountDigits(remainingToNextStar, true)} للنجمة الجديدة`
                                : `${remainingToNextStar.toLocaleString()} left for next star`}
                            </span>
                          </p>
                        </div>

                        {isPaused && (
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                              isDark
                                ? 'bg-amber-950/60 border-amber-400/40 text-amber-200'
                                : 'bg-amber-100 border-amber-400/50 text-amber-900'
                            }`}
                          >
                            {isAr ? 'متوقف مؤقتاً' : 'Paused'}
                          </span>
                        )}
                      </div>

                      {/* Star / Moon / Crown / Sun Badge Row */}
                      <ChallengeBadgeRow
                        challengeId={ch.id}
                        count={ch.count}
                        isAr={isAr}
                        isDark={isDark}
                      />

                      {/* Numeric Count & Target */}
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm font-extrabold tabular-nums">
                          <span className={isDark ? 'text-[#F8E2A2]' : 'text-[#0F3D2E]'}>
                            {formatCountDigits(ch.count, isAr)}{' '}
                            <span
                              className={`font-bold text-xs ${
                                isDark ? 'text-[#C8B994]' : 'text-[#506B5E]'
                              }`}
                            >
                              / {formatCountDigits(ch.target, isAr)}
                            </span>
                          </span>
                          <span className={isDark ? 'text-[#E7C877]' : 'text-[#845F17]'}>
                            {isAr ? `${formatCountDigits(Math.round(pct), true)}٪` : `${Math.round(pct)}%`}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div
                          className={`w-full h-2.5 rounded-full overflow-hidden border ${
                            isDark
                              ? 'bg-[#061A14] border-[#C8A24A]/35'
                              : 'bg-[#E9DFC6] border-[#C8A24A]/40'
                          }`}
                        >
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isDark
                                ? 'bg-gradient-to-r from-[#B88930] via-[#DFB960] to-[#F9E3A0]'
                                : 'bg-gradient-to-r from-[#144E3A] via-[#226E52] to-[#C8A24A]'
                            }`}
                            style={{ width: `${Math.max(ch.count > 0 ? 2 : 0, Math.min(100, pct))}%` }}
                          />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleStartCounting(ch)}
                          className={`flex-1 min-w-[140px] min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-[0.98] ${
                            isDark
                              ? 'bg-gradient-to-b from-[#E5C169] to-[#BE9135] text-[#08221A] shadow-md hover:brightness-105'
                              : 'bg-[#0F3D2E] text-[#FAF3DD] hover:bg-[#15523D] shadow-sm'
                          }`}
                        >
                          <span>{isAr ? 'ابدأ العد' : 'Start Counting'}</span>
                          <DirArrow className="w-4 h-4 shrink-0" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleTogglePause(ch)}
                          className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                            isDark
                              ? 'bg-[#09261E] border-[#C8A24A]/40 text-[#EED9A4] hover:border-[#F0CF80]'
                              : 'bg-[#F5ECD7] border-[#C8A24A]/45 text-[#144333] hover:bg-[#ECE0C4]'
                          }`}
                        >
                          {isPaused ? (
                            <>
                              <Play className="w-3.5 h-3.5 shrink-0" />
                              <span>{isAr ? 'استئناف' : 'Resume'}</span>
                            </>
                          ) : (
                            <>
                              <Pause className="w-3.5 h-3.5 shrink-0" />
                              <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
