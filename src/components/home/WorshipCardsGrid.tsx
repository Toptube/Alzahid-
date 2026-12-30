import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  MoonStar,
  Sun,
  Trophy,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCountDigits } from '../../data/dailyTasbihWirdData';
import { formatDigits } from '../../lib/arabicDigits';
import { getTodayKey } from '../../lib/dailyTasksService';
import {
  DHIKR_CHALLENGES_UPDATED_EVENT,
  getChallengeBadges,
  loadDhikrChallenges,
  updateDhikrChallenge,
  type DhikrChallenge,
} from '../../lib/dhikrChallengeEngine';
import { scheduleUnifiedPrefsNativeSync } from '../../lib/unifiedPrefsMap';
import type { AppRoute } from '../../types/zahed';
import { ChallengeBadgeRow } from '../worship/DhikrChallengesCard';
import type { WirdItemId, WirdItemOption } from './DailyWirdStrip';
import { WorshipQuickSheet } from './WorshipQuickSheet';

type WorshipCardId = 'wird' | 'challenge' | 'tasbih' | 'adhkar' | 'prayer' | 'quran';

export interface WorshipCardsGridProps {
  isAr: boolean;
  wirdItems: WirdItemOption[];
  doneMap: Record<string, boolean>;
  completedCount: number;
  totalCount: number;
  toggleItem: (id: WirdItemId) => void;
  navigate: (route: AppRoute) => void;
}

function readTodayTasbihCount(): number | null {
  try {
    const raw = localStorage.getItem('zahed_tasbih_wird_v3');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { day?: string; todayTotal?: unknown };
    if (parsed.day === getTodayKey() && typeof parsed.todayTotal === 'number' && parsed.todayTotal > 0) {
      return Math.floor(parsed.todayTotal);
    }
  } catch {
    // ignore storage read issues
  }
  return null;
}

const CARD_BASE_CLASS =
  'rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] aspect-square relative overflow-hidden flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors hover:border-[var(--zahed-gold)]';

const BADGE_CLASS =
  'absolute top-1 end-1 text-[9px] leading-none px-1.5 py-0.5 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] tabular-nums';

export const WorshipCardsGrid: React.FC<WorshipCardsGridProps> = ({
  isAr,
  wirdItems,
  doneMap,
  completedCount,
  totalCount,
  toggleItem,
  navigate,
}) => {
  const { theme } = useApp();
  const isDark = theme === 'dark';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const [activeSheet, setActiveSheet] = useState<WorshipCardId | null>(null);
  const [challenges, setChallenges] = useState<DhikrChallenge[]>(() => loadDhikrChallenges());
  const [expandedChallengeId, setExpandedChallengeId] = useState<string | null>(null);
  const [todayTasbihCount, setTodayTasbihCount] = useState<number | null>(() => readTodayTasbihCount());

  useEffect(() => {
    const sync = () => {
      setChallenges(loadDhikrChallenges());
      setTodayTasbihCount(readTodayTasbihCount());
    };
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
    window.addEventListener('zahed:unified-prefs-hydrated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
      window.removeEventListener('zahed:unified-prefs-hydrated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const orderedChallenges = useMemo(() => {
    const salawat = challenges.find((c) => c.id === 'million-salawat');
    const istighfar = challenges.find((c) => c.id === 'million-istighfar');
    const flagships = [salawat, istighfar].filter(Boolean) as DhikrChallenge[];
    const others = challenges.filter(
      (c) => c.id !== 'million-salawat' && c.id !== 'million-istighfar'
    );
    return [...flagships, ...others];
  }, [challenges]);

  const nearestRemainingToStar = useMemo(() => {
    const pool = orderedChallenges.filter((c) => c.active);
    const list = pool.length > 0 ? pool : orderedChallenges;
    if (list.length === 0) return null;
    let best = Number.POSITIVE_INFINITY;
    for (const ch of list) {
      const starBadge = getChallengeBadges(ch.count)[0];
      const rem = Math.max(1, 1000 - (starBadge?.remainder ?? 0));
      if (rem < best) best = rem;
    }
    return Number.isFinite(best) ? best : null;
  }, [orderedChallenges]);

  const morningDone = Boolean(doneMap.morning_adhkar);
  const eveningDone = Boolean(doneMap.evening_adhkar);
  const adhkarDoneCount = (morningDone ? 1 : 0) + (eveningDone ? 1 : 0);
  const quranDone = Boolean(doneMap.quran_wird);
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const closeSheet = () => {
    setActiveSheet(null);
    setExpandedChallengeId(null);
  };

  const handleStartChallengeCounting = (ch: DhikrChallenge) => {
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
    closeSheet();
    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('zahed:tasbih-enter-challenge', {
          detail: { challengeId: ch.id },
        })
      );
    }, 60);
  };

  const wirdBadgeText = isAr
    ? `${formatDigits(completedCount, true)}/${formatDigits(totalCount, true)}`
    : `${completedCount}/${totalCount}`;

  const challengeBadgeText =
    nearestRemainingToStar !== null
      ? formatDigits(nearestRemainingToStar, isAr)
      : null;

  const tasbihBadgeText =
    todayTasbihCount !== null && todayTasbihCount > 0
      ? formatDigits(todayTasbihCount, isAr)
      : null;

  const adhkarBadgeText =
    adhkarDoneCount === 2
      ? '✓'
      : isAr
        ? `${formatDigits(adhkarDoneCount, true)}/${formatDigits(2, true)}`
        : `${adhkarDoneCount}/2`;

  const quranBadgeText = quranDone ? '✓' : null;

  const cards: Array<{
    id: WorshipCardId;
    labelAr: string;
    labelEn: string;
    badge: string | null;
    icon: React.ReactNode;
  }> = [
    {
      id: 'wird',
      labelAr: 'الورد اليومي',
      labelEn: 'Daily Wird',
      badge: wirdBadgeText,
      icon: <Check className="w-5 h-5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />,
    },
    {
      id: 'challenge',
      labelAr: 'التحدي',
      labelEn: 'Challenge',
      badge: challengeBadgeText,
      icon: <Trophy className="w-5 h-5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />,
    },
    {
      id: 'tasbih',
      labelAr: 'السبحة',
      labelEn: 'Tasbih',
      badge: tasbihBadgeText,
      icon: <MoonStar className="w-5 h-5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />,
    },
    {
      id: 'adhkar',
      labelAr: 'أذكار الصباح والمساء',
      labelEn: 'Daily Adhkar',
      badge: adhkarBadgeText,
      icon: <Sun className="w-5 h-5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />,
    },
    {
      id: 'prayer',
      labelAr: 'مواقيت الصلاة',
      labelEn: 'Prayer Times',
      badge: null,
      icon: <Clock className="w-5 h-5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />,
    },
    {
      id: 'quran',
      labelAr: 'ورد القرآن',
      labelEn: 'Quran Wird',
      badge: quranBadgeText,
      icon: <BookOpen className="w-5 h-5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />,
    },
  ];

  const adhkarItems = useMemo(
    () => wirdItems.filter((item) => item.id === 'morning_adhkar' || item.id === 'evening_adhkar'),
    [wirdItems]
  );

  const quranItem = useMemo(
    () => wirdItems.find((item) => item.id === 'quran_wird') || null,
    [wirdItems]
  );

  const rowClass = (checked: boolean) =>
    `w-full min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-[13px] font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
      checked
        ? isDark
          ? 'border-[#E5C169] bg-[#C8A24A]/20 text-[#FCF3D8]'
          : 'border-emerald-700 bg-emerald-700 text-white'
        : isDark
          ? 'border-[#C8A24A]/28 bg-[#09271E]/85 text-[#FAF4E4] hover:border-[#E5C169]/60'
          : 'border-[#C8A24A]/35 bg-[#FFFCF4] text-[#0F3D2E] hover:border-[#C8A24A]'
    }`;

  return (
    <>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => {
              setTodayTasbihCount(readTodayTasbihCount());
              setChallenges(loadDhikrChallenges());
              setActiveSheet(card.id);
            }}
            className={CARD_BASE_CLASS}
          >
            {card.badge !== null && <span className={BADGE_CLASS}>{card.badge}</span>}
            {card.icon}
            <span className="text-[10.5px] sm:text-[11px] font-bold text-center leading-tight line-clamp-2 px-1 text-[var(--text-primary)]">
              {isAr ? card.labelAr : card.labelEn}
            </span>
          </button>
        ))}
      </div>

      {/* 1. Daily Wird Sheet */}
      <WorshipQuickSheet
        open={activeSheet === 'wird'}
        onClose={closeSheet}
        icon={<Check className="w-5 h-5" />}
        titleAr="الورد اليومي"
        titleEn="Daily Wird"
        explainAr="علّم على ما أنجزته اليوم من صلواتك وأذكارك وورد القرآن."
        explainEn="Mark each daily prayer, adhkar, and Quran wird you completed today."
        statusLine={
          isAr
            ? `أنجزت ${formatDigits(completedCount, true)} من ${formatDigits(totalCount, true)} (${formatDigits(pct, true)}٪)`
            : `Completed ${completedCount} of ${totalCount} (${pct}%)`
        }
        ctaLabelAr="افتح الورد في السبحة"
        ctaLabelEn="Open Wird in Tasbih"
        onCta={() => {
          closeSheet();
          navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
        }}
        secondaryCtaLabelAr="تحدي المليون"
        secondaryCtaLabelEn="Million Challenge"
        onSecondaryCta={() => {
          closeSheet();
          window.dispatchEvent(new Event('zahed:open-dhikr-challenge'));
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {wirdItems.map((item) => {
            const checked = Boolean(doneMap[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleItem(item.id)}
                className={rowClass(checked)}
              >
                <span className="min-w-0 break-words text-start">
                  {isAr ? item.ar : item.en}
                </span>
                <span
                  className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                    checked
                      ? isDark
                        ? 'bg-[#E5C169] text-[#08221A]'
                        : 'bg-white/25 text-white'
                      : isDark
                        ? 'border border-[#C8A24A]/45 text-transparent'
                        : 'border border-[#0F3D2E]/35 text-transparent'
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              </button>
            );
          })}
        </div>
      </WorshipQuickSheet>

      {/* 2. Million Challenge Sheet */}
      <WorshipQuickSheet
        open={activeSheet === 'challenge'}
        onClose={closeSheet}
        icon={<Trophy className="w-5 h-5" />}
        titleAr="تحدي المليون"
        titleEn="Million Challenge"
        explainAr="كل ١٠٠٠ ذكر = نجمة، ٥ نجوم = قمر، ٥ أقمار = تاج، ٤ تيجان = شمس."
        explainEn="Every 1,000 dhikr = 1 Star, 5 Stars = 1 Moon, 5 Moons = 1 Crown, 4 Crowns = 1 Sun."
        statusLine={
          nearestRemainingToStar !== null
            ? isAr
              ? `باقي ${formatCountDigits(nearestRemainingToStar, true)} لأقرب نجمة جديدة`
              : `${nearestRemainingToStar.toLocaleString()} left for the nearest star`
            : undefined
        }
        ctaLabelAr="افتح صفحة التحدي"
        ctaLabelEn="Open Challenge Page"
        onCta={() => {
          closeSheet();
          window.dispatchEvent(new Event('zahed:open-dhikr-challenge'));
        }}
      >
        <div className="space-y-2">
          {orderedChallenges.map((ch) => {
            const expanded = expandedChallengeId === ch.id;
            const chPct = Math.min(
              100,
              ch.target > 0 ? Math.round((ch.count / ch.target) * 1000) / 10 : 0
            );
            const starBadge = getChallengeBadges(ch.count)[0];
            const remToStar = Math.max(1, 1000 - (starBadge?.remainder ?? 0));

            return (
              <div
                key={ch.id}
                className={`rounded-2xl border overflow-hidden transition-colors ${
                  isDark
                    ? 'bg-[#09271E]/90 border-[#C8A24A]/35'
                    : 'bg-[#FFFCF4] border-[#C8A24A]/45'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpandedChallengeId(expanded ? null : ch.id)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer text-start"
                >
                  <div className="min-w-0">
                    <div
                      className={`text-xs sm:text-[13px] font-extrabold leading-snug break-words ${
                        isDark ? 'text-[#FCF2D4]' : 'text-[#0F3D2E]'
                      }`}
                    >
                      {isAr ? ch.titleAr : ch.titleEn}
                    </div>
                    <div
                      className={`text-[11px] font-bold tabular-nums ${
                        isDark ? 'text-[#DFC27A]' : 'text-[#7A5714]'
                      }`}
                    >
                      {isAr
                        ? `${formatCountDigits(ch.count, true)} / ${formatCountDigits(ch.target, true)} · باقي ${formatCountDigits(remToStar, true)} للنجمة`
                        : `${ch.count.toLocaleString()} / ${ch.target.toLocaleString()} · ${remToStar.toLocaleString()} to star`}
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      expanded ? 'rotate-180' : ''
                    } ${isDark ? 'text-[#E7C877]' : 'text-[#0F3D2E]'}`}
                  />
                </button>

                {expanded && (
                  <div
                    className={`px-3.5 pb-3 pt-1 border-t space-y-2.5 ${
                      isDark ? 'border-[#C8A24A]/20' : 'border-[#C8A24A]/25'
                    }`}
                  >
                    <ChallengeBadgeRow
                      challengeId={ch.id}
                      count={ch.count}
                      isAr={isAr}
                      isDark={isDark}
                      compact
                    />

                    <div className="space-y-1">
                      <div
                        className={`w-full h-2 rounded-full overflow-hidden border ${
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
                          style={{ width: `${Math.max(ch.count > 0 ? 2 : 0, Math.min(100, chPct))}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-bold tabular-nums">
                        <span className={isDark ? 'text-[#F8E2A2]' : 'text-[#0F3D2E]'}>
                          {formatCountDigits(ch.count, isAr)} / {formatCountDigits(ch.target, isAr)}
                        </span>
                        <span className={isDark ? 'text-[#E7C877]' : 'text-[#845F17]'}>
                          {isAr ? `${formatCountDigits(Math.round(chPct), true)}٪` : `${Math.round(chPct)}%`}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartChallengeCounting(ch)}
                      className={`w-full min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-transform active:scale-[0.98] ${
                        isDark
                          ? 'bg-gradient-to-b from-[#E5C169] to-[#BE9135] text-[#08221A]'
                          : 'bg-[#0F3D2E] text-[#FAF3DD] hover:bg-[#15523D]'
                      }`}
                    >
                      <span>{isAr ? 'ابدأ العد' : 'Start Counting'}</span>
                      <DirArrow className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </WorshipQuickSheet>

      {/* 3. Tasbih Sheet */}
      <WorshipQuickSheet
        open={activeSheet === 'tasbih'}
        onClose={closeSheet}
        icon={<MoonStar className="w-5 h-5" />}
        titleAr="السبحة الإلكترونية"
        titleEn="Electronic Tasbih"
        explainAr="سبّح واذكر الله مع عدّاد السبحة والورد اليومي بصوت هادئ أو صامت."
        explainEn="Count your daily tasbih and adhkar with the interactive counter."
        statusLine={
          todayTasbihCount !== null && todayTasbihCount > 0
            ? isAr
              ? `مجموع تسبيح اليوم: ${formatCountDigits(todayTasbihCount, true)}`
              : `Today's Tasbih count: ${todayTasbihCount.toLocaleString()}`
            : undefined
        }
        ctaLabelAr="افتح السبحة"
        ctaLabelEn="Open Tasbih"
        onCta={() => {
          closeSheet();
          navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
        }}
      />

      {/* 4. Morning & Evening Adhkar Sheet */}
      <WorshipQuickSheet
        open={activeSheet === 'adhkar'}
        onClose={closeSheet}
        icon={<Sun className="w-5 h-5" />}
        titleAr="أذكار الصباح والمساء"
        titleEn="Morning & Evening Adhkar"
        explainAr="حصنك اليومي من الأذكار النبوية الصحيحة في الصباح والمساء."
        explainEn="Your daily fortress of authentic Morning and Evening Adhkar."
        statusLine={
          isAr
            ? `أنجزت ${formatDigits(adhkarDoneCount, true)} من ${formatDigits(2, true)} اليوم`
            : `Completed ${adhkarDoneCount} of 2 today`
        }
        ctaLabelAr="افتح الأذكار اليومية"
        ctaLabelEn="Open Daily Adhkar"
        onCta={() => {
          closeSheet();
          navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
        }}
      >
        <div className="space-y-2">
          {adhkarItems.map((item) => {
            const checked = Boolean(doneMap[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleItem(item.id)}
                className={rowClass(checked)}
              >
                <span>{isAr ? item.ar : item.en}</span>
                <span
                  className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                    checked
                      ? isDark
                        ? 'bg-[#E5C169] text-[#08221A]'
                        : 'bg-white/25 text-white'
                      : isDark
                        ? 'border border-[#C8A24A]/45 text-transparent'
                        : 'border border-[#0F3D2E]/35 text-transparent'
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              </button>
            );
          })}
        </div>
      </WorshipQuickSheet>

      {/* 5. Prayer Times Sheet */}
      <WorshipQuickSheet
        open={activeSheet === 'prayer'}
        onClose={closeSheet}
        icon={<Clock className="w-5 h-5" />}
        titleAr="مواقيت الصلاة"
        titleEn="Prayer Times"
        explainAr="تعرّف على مواقيت الصلوات الخمس واتجاه القبلة حسب موقعك."
        explainEn="Check the five daily prayer times and Qibla direction for your location."
        ctaLabelAr="افتح المواقيت"
        ctaLabelEn="Open Prayer Times"
        onCta={() => {
          closeSheet();
          navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' });
        }}
      />

      {/* 6. Quran Wird Sheet */}
      <WorshipQuickSheet
        open={activeSheet === 'quran'}
        onClose={closeSheet}
        icon={<BookOpen className="w-5 h-5" />}
        titleAr="ورد القرآن"
        titleEn="Quran Wird"
        explainAr="تلاوتك اليومية من المصحف الشريف مع التفسير والاستماع."
        explainEn="Read your daily portion from the Noble Quran with Tafsir and audio."
        statusLine={
          quranDone
            ? isAr
              ? 'أتممت ورد القرآن اليوم ✓'
              : 'Quran Wird completed today ✓'
            : undefined
        }
        ctaLabelAr="افتح المصحف"
        ctaLabelEn="Open Mushaf"
        onCta={() => {
          closeSheet();
          navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
        }}
      >
        {quranItem && (
          <button
            type="button"
            role="checkbox"
            aria-checked={quranDone}
            onClick={() => toggleItem(quranItem.id)}
            className={rowClass(quranDone)}
          >
            <span>{isAr ? quranItem.ar : quranItem.en}</span>
            <span
              className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                quranDone
                  ? isDark
                    ? 'bg-[#E5C169] text-[#08221A]'
                    : 'bg-white/25 text-white'
                  : isDark
                    ? 'border border-[#C8A24A]/45 text-transparent'
                    : 'border border-[#0F3D2E]/35 text-transparent'
              }`}
            >
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
          </button>
        )}
      </WorshipQuickSheet>
    </>
  );
};
