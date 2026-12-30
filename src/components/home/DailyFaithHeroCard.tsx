import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  Headphones,
  HeartPulse,
  History,
  MoonStar,
  Pause,
  Play,
  Radio,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBackgroundAudio } from '../../context/BackgroundAudioContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import { ALL_STATIONS } from '../../data/radio/stations';
import { formatDigits } from '../../lib/arabicDigits';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';
import {
  calculatePrayerTimesOffline,
  formatPrayerHour,
  getDatePartsInOffset,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
} from '../../lib/prayerTimesService';
import {
  subscribeReadingProgress,
  type ReadingProgressItem,
} from '../../lib/readingProgressService';
import {
  startBackgroundAdhkarPlaylist,
  subscribeWorshipAudioState,
  togglePauseWorshipAudio,
  unlockWorshipBackgroundAudio,
  type WorshipAudioUiState,
} from '../../lib/worshipAudioEngine';
import {
  DHIKR_CHALLENGES_UPDATED_EVENT,
  loadDhikrChallenges,
  type DhikrChallenge,
} from '../../lib/dhikrChallengeEngine';
import { CompactChallengeRow } from '../worship/DhikrChallengesCard';

const MUSHAF_KHATMAH_KEY = 'zahid_mushaf_khatmah_v1';
const MUSHAF_PAGE_KEY = 'zahid_mushaf_page_v1';

export const OPEN_DAILY_FAITH_EVENT = 'zahed:open-daily-faith';

export function openDailyFaithModal(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_DAILY_FAITH_EVENT));
  }
}

interface DailyWirdSnapshot {
  pagesReadToday: number;
  dailyGoalPages: number;
  lastPage: number;
}

function readDailyWirdSnapshot(): DailyWirdSnapshot {
  const today = new Date().toISOString().slice(0, 10);
  let lastPage = 1;
  try {
    const parsedPage = Number(localStorage.getItem(MUSHAF_PAGE_KEY));
    if (Number.isFinite(parsedPage) && parsedPage >= 1 && parsedPage <= 604) {
      lastPage = parsedPage;
    }
  } catch {
    // ignore
  }

  try {
    const raw = localStorage.getItem(MUSHAF_KHATMAH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<{
        todayDate: string;
        pagesReadToday: number;
        dailyGoalPages: number;
        lastPage: number;
      }>;
      const isNewDay = Boolean(parsed.todayDate && parsed.todayDate !== today);
      return {
        pagesReadToday: isNewDay ? 0 : Math.max(0, Number(parsed.pagesReadToday) || 0),
        dailyGoalPages: Math.max(1, Number(parsed.dailyGoalPages) || 20),
        lastPage:
          Number.isFinite(parsed.lastPage) && (parsed.lastPage || 0) >= 1
            ? Number(parsed.lastPage)
            : lastPage,
      };
    }
  } catch {
    // ignore
  }

  return { pagesReadToday: 0, dailyGoalPages: 20, lastPage };
}

const TASBIH_WIRD_KEY = 'zahed_tasbih_wird_v3';
const MINI_TASBIH_KEY = 'zahed_mini_tasbih_v1';

interface DailyTasbihSnapshot {
  todayTotal: number;
  dailyGoal: number;
  floatingTotal: number;
}

function readDailyTasbihSnapshot(): DailyTasbihSnapshot {
  const today = new Date().toISOString().slice(0, 10);
  let mainToday = 0;
  let floatingTotal = 0;
  try {
    const raw = localStorage.getItem(TASBIH_WIRD_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<{ day: string; todayTotal: number }>;
      if (!parsed.day || parsed.day === today) {
        mainToday = Math.max(0, Number(parsed.todayTotal) || 0);
      }
    }
  } catch {
    // ignore
  }
  try {
    const rawMini = localStorage.getItem(MINI_TASBIH_KEY);
    if (rawMini) {
      const parsedMini = JSON.parse(rawMini) as Partial<{ total: number }>;
      floatingTotal = Math.max(0, Number(parsedMini.total) || 0);
    }
  } catch {
    // ignore
  }
  const combinedToday = mainToday > 0 ? mainToday : floatingTotal;
  return {
    todayTotal: combinedToday,
    dailyGoal: 100,
    floatingTotal,
  };
}

const PRAYER_TITLES: Record<'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha', { ar: string; en: string }> = {
  fajr: { ar: 'الفجر', en: 'Fajr' },
  dhuhr: { ar: 'الظهر', en: 'Dhuhr' },
  asr: { ar: 'العصر', en: 'Asr' },
  maghrib: { ar: 'المغرب', en: 'Maghrib' },
  isha: { ar: 'العشاء', en: 'Isha' },
};

type DailyFaithSectionId = 'prayer' | 'quran' | 'tasbih' | 'challenge' | 'resume';

/**
 * Dismissible «يومك الإيماني» Modal Card — 5 collapsible accordion sections
 * (all start closed, 1 open at a time) + Quick Background Audio footer.
 */
export const DailyFaithModal: React.FC = () => {
  const { lang, theme, navigate, navigateByHref } = useApp();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const {
    track: bgQuranTrack,
    radioTrack: bgRadioTrack,
    isPlaying: bgIsPlaying,
    startTrack,
    startRadioTrack,
    togglePlayPause,
  } = useBackgroundAudio();

  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState<DailyFaithSectionId | null>(null);
  const cardScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(cardScrollRef, open);
  const [nowTick, setNowTick] = useState(() => new Date());
  const [wird, setWird] = useState<DailyWirdSnapshot>(() => readDailyWirdSnapshot());
  const [tasbihStats, setTasbihStats] = useState<DailyTasbihSnapshot>(() =>
    readDailyTasbihSnapshot()
  );
  const [challenges, setChallenges] = useState<DhikrChallenge[]>(() => loadDhikrChallenges());
  const [recentItems, setRecentItems] = useState<ReadingProgressItem[]>([]);
  const [worshipAudio, setWorshipAudio] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });

  useEffect(() => {
    const handleOpen = () => {
      delete (window as unknown as { __zahedPendingDailyFaithOpen?: boolean })
        .__zahedPendingDailyFaithOpen;
      setNowTick(new Date());
      setWird(readDailyWirdSnapshot());
      setTasbihStats(readDailyTasbihSnapshot());
      setChallenges(loadDhikrChallenges());
      setOpenSection(null);
      setOpen(true);
    };
    const win = window as unknown as { __zahedPendingDailyFaithOpen?: boolean };
    if (win.__zahedPendingDailyFaithOpen) {
      handleOpen();
    }
    window.addEventListener(OPEN_DAILY_FAITH_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_DAILY_FAITH_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const unsubProgress = subscribeReadingProgress(setRecentItems);
    const unsubWorship = subscribeWorshipAudioState(setWorshipAudio);
    const syncTasbih = () => setTasbihStats(readDailyTasbihSnapshot());
    const syncChallenges = () => setChallenges(loadDhikrChallenges());
    const timer = window.setInterval(() => setNowTick(new Date()), 30_000);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('zahed-tasbih-updated', syncTasbih);
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, syncChallenges);
    window.addEventListener('storage', syncTasbih);
    window.addEventListener('storage', syncChallenges);
    return () => {
      unsubProgress();
      unsubWorship();
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('zahed-tasbih-updated', syncTasbih);
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, syncChallenges);
      window.removeEventListener('storage', syncTasbih);
      window.removeEventListener('storage', syncChallenges);
    };
  }, [open]);

  const livePrayer = useMemo(() => {
    const loc = loadSavedPrayerLocation();
    const ctx = resolveActivePrayerContext(loc, nowTick);
    const sched = calculatePrayerTimesOffline(
      nowTick,
      ctx.lat,
      ctx.lng,
      ctx.tzOffset,
      ctx.method,
      ctx.asrSchool
    );
    const { hoursFloat } = getDatePartsInOffset(nowTick, ctx.tzOffset);
    const order: Array<'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'> = [
      'fajr',
      'dhuhr',
      'asr',
      'maghrib',
      'isha',
    ];
    let nextKey: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' = 'fajr';
    let diffH = 24 - hoursFloat + sched.fajr;
    for (const k of order) {
      if (sched[k] > hoursFloat) {
        nextKey = k;
        diffH = sched[k] - hoursFloat;
        break;
      }
    }
    const remH = Math.floor(diffH);
    const remM = Math.floor((diffH - remH) * 60);
    return {
      cityLabel: isAr ? ctx.cityLabelAr : ctx.cityLabelEn,
      nextName: isAr ? PRAYER_TITLES[nextKey].ar : PRAYER_TITLES[nextKey].en,
      nextTime: formatPrayerHour(sched[nextKey], isAr),
      countdown: isAr
        ? `بعد ${formatDigits(remH, true)} س ${formatDigits(remM, true)} د`
        : `in ${remH}h ${remM}m`,
    };
  }, [nowTick, isAr]);

  const hijri = useMemo(() => getHijriDateInfo(nowTick), [nowTick]);

  if (!open) return null;

  const primaryResume = recentItems[0] || null;
  const wirdPct = Math.min(
    100,
    Math.round((wird.pagesReadToday / Math.max(1, wird.dailyGoalPages)) * 100)
  );
  const tasbihPct = Math.min(
    100,
    Math.round((tasbihStats.todayTotal / Math.max(1, tasbihStats.dailyGoal)) * 100)
  );
  const flagshipChallenges = challenges
    .filter((c) => c.id === 'million-salawat' || c.id === 'million-istighfar')
    .slice(0, 2);
  const totalChallengeStars = flagshipChallenges.reduce(
    (sum, c) => sum + Math.floor(Math.max(0, c.count) / 1000),
    0
  );

  const hourNow = nowTick.getHours();
  const isMorningPeriod = hourNow >= 4 && hourNow < 15;

  const isQuranActive = Boolean(bgQuranTrack && bgIsPlaying);
  const isRadioActive = Boolean(bgRadioTrack && bgIsPlaying);
  const isAdhkarActive = Boolean(
    worshipAudio.activeKind === 'adhkar_bg' && !worshipAudio.isPaused
  );

  const toggleSection = (id: DailyFaithSectionId) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const handleToggleBgQuran = () => {
    unlockWorshipBackgroundAudio();
    if (bgQuranTrack) {
      togglePlayPause();
      return;
    }
    const isFriday = nowTick.getDay() === 5;
    startTrack({
      surahNumber: isFriday ? 18 : 67,
      reciterNameAr: 'الشيخ محمود خليل الحصري',
      reciterNameEn: 'Sheikh Mahmoud Khalil Al-Husary',
      baseServers: [
        'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/',
        'https://server13.mp3quran.net/husr/',
      ],
    });
  };

  const handleToggleBgAdhkar = () => {
    unlockWorshipBackgroundAudio();
    if (worshipAudio.activeKind === 'adhkar_bg') {
      togglePauseWorshipAudio();
      return;
    }
    void startBackgroundAdhkarPlaylist(isMorningPeriod ? 'morning' : 'evening');
  };

  const handleToggleBgRadio = () => {
    unlockWorshipBackgroundAudio();
    if (bgRadioTrack) {
      togglePlayPause();
      return;
    }
    const cairoStation =
      ALL_STATIONS.find((s) => s.id === 'cairo-quran-official') || ALL_STATIONS[0];
    const urls = [cairoStation.url, cairoStation.backupUrl].filter(
      (u): u is string => Boolean(u)
    );
    startRadioTrack({
      stationId: cairoStation.id,
      nameAr: cairoStation.names.ar,
      nameEn: cairoStation.names.en,
      subtitleAr: 'بث إذاعي مباشر في الخلفية',
      subtitleEn: 'Live Quran Radio',
      streamUrls: urls,
      isLive: true,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'بطاقة يومك الإيماني' : 'Your Daily Faith Card'}
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-black/55 backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[88vh] flex flex-col overflow-hidden rounded-2xl border border-[var(--zahed-gold)]/55 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
      >
        {/* Header */}
        <div className="shrink-0 px-4 sm:px-5 py-3.5 bg-[var(--zahed-petrol)] dark:bg-[#0c2824] text-[var(--zahed-ivory)] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-white leading-tight">
              {isAr ? 'يومك الإيماني' : 'Your Daily Faith'}
            </h2>
            <p className="text-[11px] text-[var(--zahed-gold)] break-words leading-snug mt-0.5">
              {isAr ? hijri.formattedAr : hijri.formattedEn} · {livePrayer.cityLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Collapsible Accordion Rows (all closed by default, 1 open at a time) */}
        <div
          ref={cardScrollRef}
          className="flex-1 overflow-y-auto zahed-scroll-contain divide-y divide-[var(--border-hairline)]"
        >
          {/* 1. Next Prayer */}
          <div>
            <button
              type="button"
              aria-expanded={openSection === 'prayer'}
              onClick={() => toggleSection('prayer')}
              className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--bg-canvas)]/60 transition-colors cursor-pointer"
            >
              <span className="text-xs sm:text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center gap-2 min-w-0">
                <Clock className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span className="truncate">{isAr ? 'الصلاة القادمة' : 'Next Prayer'}</span>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {livePrayer.nextName} {livePrayer.nextTime}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${
                    openSection === 'prayer' ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {openSection === 'prayer' && (
              <div className="px-4 sm:px-5 pb-4 pt-1 flex items-center justify-between gap-3 bg-[var(--bg-canvas)]/45">
                <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                  {livePrayer.countdown}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' });
                  }}
                  className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>{isAr ? 'المواقيت' : 'Prayers'}</span>
                  <DirArrow className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* 2. Daily Quran Wird */}
          <div>
            <button
              type="button"
              aria-expanded={openSection === 'quran'}
              onClick={() => toggleSection('quran')}
              className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--bg-canvas)]/60 transition-colors cursor-pointer"
            >
              <span className="text-xs sm:text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span className="truncate">{isAr ? 'ورد القرآن' : 'Quran Wird'}</span>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {isAr
                    ? `${formatDigits(wird.pagesReadToday, true)} / ${formatDigits(wird.dailyGoalPages, true)} ص`
                    : `${wird.pagesReadToday} / ${wird.dailyGoalPages} p`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${
                    openSection === 'quran' ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {openSection === 'quran' && (
              <div className="px-4 sm:px-5 pb-4 pt-1 space-y-2.5 bg-[var(--bg-canvas)]/45">
                <div className="w-full h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] transition-all duration-300"
                    style={{ width: `${wirdPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-secondary)] tabular-nums">
                    {isAr
                      ? `آخر صفحة: ${formatDigits(wird.lastPage, true)} · المنجز ${formatDigits(wirdPct, true)}٪`
                      : `Last page: ${wird.lastPage} · ${wirdPct}%`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
                    }}
                    className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isAr ? 'افتح المصحف الآن' : 'Open Mushaf'}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3. Daily Tasbih */}
          <div>
            <button
              type="button"
              aria-expanded={openSection === 'tasbih'}
              onClick={() => toggleSection('tasbih')}
              className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--bg-canvas)]/60 transition-colors cursor-pointer"
            >
              <span className="text-xs sm:text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center gap-2 min-w-0">
                <HeartPulse className="w-4 h-4 text-[#7A5208] dark:text-[var(--zahed-gold)] shrink-0" />
                <span className="truncate">{isAr ? 'السبحة' : 'Tasbih'}</span>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {isAr
                    ? `${formatDigits(tasbihStats.todayTotal, true)} تسبيحة`
                    : `${tasbihStats.todayTotal}`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${
                    openSection === 'tasbih' ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {openSection === 'tasbih' && (
              <div className="px-4 sm:px-5 pb-4 pt-1 space-y-2.5 bg-[var(--bg-canvas)]/45">
                <div className="w-full h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0F5132] to-[#C8A24A] dark:from-emerald-400 dark:to-[#F0D27A] transition-all duration-300"
                    style={{ width: `${tasbihPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-secondary)] tabular-nums">
                    {isAr
                      ? `المنجز ${formatDigits(tasbihPct, true)}٪${
                          tasbihStats.floatingTotal > 0
                            ? ` · العائمة: ${formatDigits(tasbihStats.floatingTotal, true)}`
                            : ''
                        }`
                      : `${tasbihPct}% completed${
                          tasbihStats.floatingTotal > 0
                            ? ` · Floating: ${tasbihStats.floatingTotal}`
                            : ''
                        }`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
                    }}
                    className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isAr ? 'افتح السبحة' : 'Open Tasbih'}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 4. Million Dhikr Challenge */}
          <div>
            <button
              type="button"
              aria-expanded={openSection === 'challenge'}
              onClick={() => toggleSection('challenge')}
              className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--bg-canvas)]/60 transition-colors cursor-pointer"
            >
              <span className="text-xs sm:text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center gap-2 min-w-0">
                <Trophy className="w-4 h-4 text-[#7A5208] dark:text-[var(--zahed-gold)] shrink-0" />
                <span className="truncate">{isAr ? 'تحدي المليون' : 'Million Challenge'}</span>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {isAr
                    ? `${formatDigits(totalChallengeStars, true)} نجمة`
                    : `${totalChallengeStars} stars`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${
                    openSection === 'challenge' ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {openSection === 'challenge' && (
              <div className="px-4 sm:px-5 pb-4 pt-1 space-y-2.5 bg-[var(--bg-canvas)]/45">
                <div className="space-y-2">
                  {flagshipChallenges.map((ch) => (
                    <CompactChallengeRow
                      key={ch.id}
                      challenge={ch}
                      isAr={isAr}
                      isDark={isDark}
                      onClick={() => {
                        setOpen(false);
                        window.dispatchEvent(new Event('zahed:open-dhikr-challenge'));
                      }}
                    />
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      window.dispatchEvent(new Event('zahed:open-dhikr-challenge'));
                    }}
                    className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isAr ? 'فتح كل التحديات' : 'Open All Challenges'}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 5. Continue Where You Left Off */}
          <div>
            <button
              type="button"
              aria-expanded={openSection === 'resume'}
              onClick={() => toggleSection('resume')}
              className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--bg-canvas)]/60 transition-colors cursor-pointer"
            >
              <span className="text-xs sm:text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center gap-2 min-w-0">
                <History className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span className="truncate">{isAr ? 'أكمل من حيث توقفت' : 'Continue Reading'}</span>
              </span>
              <div className="flex items-center gap-2 shrink-0 max-w-[48%]">
                <span className="text-xs font-bold text-[var(--text-secondary)] truncate">
                  {primaryResume
                    ? isAr
                      ? primaryResume.titleAr
                      : primaryResume.titleEn
                    : isAr
                      ? 'ابدأ القراءة'
                      : 'Start reading'}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                    openSection === 'resume' ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {openSection === 'resume' && (
              <div className="px-4 sm:px-5 pb-4 pt-1 flex items-center justify-between gap-3 bg-[var(--bg-canvas)]/45">
                <div className="text-xs font-semibold text-[var(--text-secondary)] min-w-0 break-words">
                  {primaryResume
                    ? isAr
                      ? primaryResume.titleAr
                      : primaryResume.titleEn
                    : isAr
                      ? 'افتح المصحف الشريف للبدء في القراءة'
                      : 'Open the Mushaf to begin reading'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    if (primaryResume) {
                      navigateByHref(primaryResume.routePath);
                    } else {
                      navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
                    }
                  }}
                  className="min-h-[36px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>{isAr ? 'متابعة' : 'Resume'}</span>
                  <DirArrow className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Pinned Quick Background Audio Strip */}
        <div className="shrink-0 px-4 sm:px-5 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 space-y-2">
          <div className="text-[11px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1.5">
            <Headphones className="w-3.5 h-3.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
            <span>{isAr ? 'استماع سريع في الخلفية:' : 'Quick Background Audio:'}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleToggleBgQuran}
              className={`min-h-[38px] px-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                isQuranActive
                  ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)] text-white dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              {isQuranActive ? (
                <Pause className="w-3.5 h-3.5 fill-current shrink-0" />
              ) : (
                <Play className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-[var(--zahed-gold)]" />
              )}
              <span>{isAr ? 'قرآن' : 'Quran'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleBgAdhkar}
              className={`min-h-[38px] px-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                isAdhkarActive
                  ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)] text-white dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              {isAdhkarActive ? (
                <Pause className="w-3.5 h-3.5 fill-current shrink-0" />
              ) : (
                <MoonStar className="w-3.5 h-3.5 shrink-0 text-teal-600 dark:text-[var(--zahed-gold)]" />
              )}
              <span>{isAr ? 'الأذكار' : 'Adhkar'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleBgRadio}
              className={`min-h-[38px] px-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                isRadioActive
                  ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)] text-white dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              {isRadioActive ? (
                <Pause className="w-3.5 h-3.5 fill-current shrink-0" />
              ) : (
                <Radio className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-[var(--zahed-gold)]" />
              )}
              <span>{isAr ? 'الراديو' : 'Radio'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
