import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Headphones,
  History,
  MoonStar,
  Pause,
  Play,
  Radio,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBackgroundAudio } from '../../context/BackgroundAudioContext';
import { ALL_STATIONS } from '../../data/radio/stations';
import { formatDigits } from '../../lib/arabicDigits';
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

const MUSHAF_KHATMAH_KEY = 'zahid_mushaf_khatmah_v1';
const MUSHAF_PAGE_KEY = 'zahid_mushaf_page_v1';

interface DailyWirdSnapshot {
  pagesReadToday: number;
  dailyGoalPages: number;
  lastPage: number;
  streakDays: number;
}

function readDailyWirdSnapshot(): DailyWirdSnapshot {
  const today = new Date().toISOString().slice(0, 10);
  let lastPage = 1;
  try {
    const rawPage = localStorage.getItem(MUSHAF_PAGE_KEY);
    const parsedPage = Number(rawPage);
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
        streakDays: number;
      }>;
      const isNewDay = Boolean(parsed.todayDate && parsed.todayDate !== today);
      const goal = Math.max(1, Number(parsed.dailyGoalPages) || 20);
      const readToday = isNewDay ? 0 : Math.max(0, Number(parsed.pagesReadToday) || 0);
      const savedPage =
        Number.isFinite(parsed.lastPage) && (parsed.lastPage || 0) >= 1
          ? Number(parsed.lastPage)
          : lastPage;
      const streak =
        isNewDay && (parsed.pagesReadToday || 0) === 0
          ? 0
          : Math.max(0, Number(parsed.streakDays) || 0);
      return {
        pagesReadToday: readToday,
        dailyGoalPages: goal,
        lastPage: savedPage,
        streakDays: streak,
      };
    }
  } catch {
    // ignore
  }

  return {
    pagesReadToday: 0,
    dailyGoalPages: 20,
    lastPage,
    streakDays: 0,
  };
}

export interface DailyFaithHeroCardProps {
  livePrayer: {
    cityLabel: string;
    nextName: string;
    nextTime: string;
    countdown: string;
  };
  hijriFormatted: string;
}

export const DailyFaithHeroCard: React.FC<DailyFaithHeroCardProps> = ({
  livePrayer,
  hijriFormatted,
}) => {
  const { lang, navigate, navigateByHref } = useApp();
  const isAr = lang === 'ar';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const {
    track: bgQuranTrack,
    radioTrack: bgRadioTrack,
    isPlaying: bgIsPlaying,
    startTrack,
    startRadioTrack,
    togglePlayPause,
  } = useBackgroundAudio();

  const [wird, setWird] = useState<DailyWirdSnapshot>(() => readDailyWirdSnapshot());
  const [recentItems, setRecentItems] = useState<ReadingProgressItem[]>([]);
  const [worshipAudio, setWorshipAudio] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });

  useEffect(() => {
    const unsubProgress = subscribeReadingProgress(setRecentItems);
    const unsubWorship = subscribeWorshipAudioState(setWorshipAudio);
    const syncWird = () => setWird(readDailyWirdSnapshot());
    window.addEventListener('focus', syncWird);
    window.addEventListener('storage', syncWird);
    return () => {
      unsubProgress();
      unsubWorship();
      window.removeEventListener('focus', syncWird);
      window.removeEventListener('storage', syncWird);
    };
  }, []);

  const primaryResume = recentItems[0] || null;
  const secondaryResume = recentItems.slice(1, 3);

  const wirdPct = Math.min(
    100,
    Math.round((wird.pagesReadToday / Math.max(1, wird.dailyGoalPages)) * 100)
  );

  const isMorningPeriod = (() => {
    const h = new Date().getHours();
    return h >= 4 && h < 15;
  })();

  const isQuranActive = Boolean(bgQuranTrack && bgIsPlaying);
  const isRadioActive = Boolean(bgRadioTrack && bgIsPlaying);
  const isAdhkarActive = Boolean(
    worshipAudio.activeKind === 'adhkar_bg' && !worshipAudio.isPaused
  );

  const handleToggleBgQuran = () => {
    unlockWorshipBackgroundAudio();
    if (bgQuranTrack) {
      togglePlayPause();
      return;
    }
    const isFriday = new Date().getDay() === 5;
    startTrack({
      surahNumber: isFriday ? 18 : 67,
      reciterNameAr: 'الشيخ محمود خليل الحصري',
      reciterNameEn: 'Sheikh Mahmoud Khalil Al-Husary',
      baseServers: [
        'https://server13.mp3quran.net/husr/',
        'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/',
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
      ALL_STATIONS.find((s) => s.id === 'cairo-quran') || ALL_STATIONS[0];
    startRadioTrack({
      stationId: cairoStation.id,
      nameAr: cairoStation.names.ar,
      nameEn: cairoStation.names.en,
      subtitleAr: 'بث إذاعي مباشر في الخلفية',
      subtitleEn: 'Live Quran Radio',
      streamUrls: [cairoStation.url],
      isLive: true,
    });
  };

  return (
    <section
      aria-label={isAr ? 'بطاقة يومك الإيماني' : 'Your Daily Faith Summary'}
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs overflow-hidden"
    >
      {/* Top Editorial Header Strip */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-[var(--border-hairline)] flex flex-wrap items-baseline justify-between gap-2 bg-[var(--bg-canvas)]/55">
        <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          {isAr ? 'يومك الإيماني' : 'Your Daily Faith'}
        </h2>
        <p className="text-xs font-medium text-[var(--text-secondary)]">
          {hijriFormatted}
          <span className="mx-1.5 text-[var(--text-muted)]">·</span>
          <span>{livePrayer.cityLabel}</span>
        </p>
      </div>

      {/* 3-Column Serene Summary Row (Clean Hairline Dividers, Zero Box-in-Box) */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-[var(--border-hairline)]">
        {/* Column 1: Next Prayer & Live Countdown */}
        <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'الصلاة القادمة' : 'Next Prayer'}</span>
            </div>
            <div className="flex items-baseline justify-between gap-2 pt-0.5">
              <span className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {livePrayer.nextName}
              </span>
              <span
                dir="ltr"
                className="font-editorial text-xl sm:text-2xl font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums"
              >
                {livePrayer.nextTime}
              </span>
            </div>
            <p className="text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
              {livePrayer.countdown}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' })
            }
            className="min-h-[36px] self-start text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{isAr ? 'مواقيت الصلاة والأذان' : 'Prayer Times & Adhan'}</span>
            <DirArrow className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Column 2: Today's Quran Wird Progress */}
        <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'وردك القرآني اليوم' : "Today's Quran Wird"}</span>
              </span>
              <span className="text-xs font-bold text-[var(--text-primary)] tabular-nums">
                {isAr
                  ? `${formatDigits(wird.pagesReadToday, true)} / ${formatDigits(wird.dailyGoalPages, true)} ص`
                  : `${wird.pagesReadToday} / ${wird.dailyGoalPages} p`}
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] transition-all duration-300"
                style={{ width: `${wirdPct}%` }}
              />
            </div>

            <p className="text-xs text-[var(--text-secondary)] tabular-nums">
              {wird.pagesReadToday >= wird.dailyGoalPages
                ? isAr
                  ? 'أتممت وردك اليوم — تقبّل الله طاعتك'
                  : 'Daily goal completed — May Allah accept it'
                : isAr
                  ? `آخر صفحة: ${formatDigits(wird.lastPage, true)} · المنجز ${formatDigits(wirdPct, true)}٪`
                  : `Last page: ${wird.lastPage} · ${wirdPct}% complete`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
            className="min-h-[36px] self-start text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>
              {isAr
                ? `افتح المصحف (ص ${formatDigits(wird.lastPage, true)})`
                : `Open Mushaf (p. ${wird.lastPage})`}
            </span>
            <DirArrow className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Column 3: Continue Where You Left Off */}
        <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
          {primaryResume ? (
            <>
              <div className="space-y-1 min-w-0">
                <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'أكمل من حيث توقفت' : 'Continue Reading'}</span>
                </div>
                <div className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] truncate pt-0.5">
                  {isAr ? primaryResume.titleAr : primaryResume.titleEn}
                </div>
                {(isAr ? primaryResume.subtitleAr : primaryResume.subtitleEn) && (
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    {isAr ? primaryResume.subtitleAr : primaryResume.subtitleEn}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => navigateByHref(primaryResume.routePath)}
                  className="min-h-[36px] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isAr ? 'متابعة الآن' : 'Resume Now'}</span>
                  <DirArrow className="w-3.5 h-3.5" />
                </button>

                {secondaryResume.length > 0 && (
                  <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                    {secondaryResume.map((item) => (
                      <button
                        key={item.sectionId}
                        type="button"
                        onClick={() => navigateByHref(item.routePath)}
                        className="hover:text-[var(--text-primary)] hover:underline truncate max-w-[115px] cursor-pointer"
                      >
                        {isAr ? item.titleAr : item.titleEn}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'أكمل من حيث توقفت' : 'Continue Reading'}</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed pt-0.5">
                  {isAr
                    ? 'يُحفظ موضع قراءتك في المصحف والأذكار والمكتبة تلقائياً لتعود إليه بلمسة واحدة.'
                    : 'Your reading spot across Quran, Adhkar, and Library saves automatically.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' })
                }
                className="min-h-[36px] self-start text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>
                  {isAr
                    ? isMorningPeriod
                      ? 'ابدأ أذكار الصباح'
                      : 'ابدأ أذكار المساء'
                    : isMorningPeriod
                      ? 'Start Morning Adhkar'
                      : 'Start Evening Adhkar'}
                </span>
                <DirArrow className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Clean Hairline Footer Strip: 1-Tap Background Audio Launchers */}
      <div className="px-4 sm:px-6 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1.5 shrink-0">
          <Headphones className="w-3.5 h-3.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
          <span>
            {isAr
              ? 'تشغيل صوتي في الخلفية أثناء التصفح:'
              : 'Listen in background while browsing:'}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleBgQuran}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              isQuranActive
                ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            {isQuranActive ? (
              <Pause className="w-3.5 h-3.5 shrink-0 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
            )}
            <span>{isAr ? 'تلاوة قرآن' : 'Quran'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleBgAdhkar}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              isAdhkarActive
                ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            {isAdhkarActive ? (
              <Pause className="w-3.5 h-3.5 shrink-0 fill-current" />
            ) : (
              <MoonStar className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
            )}
            <span>
              {isAr
                ? isMorningPeriod
                  ? 'أذكار الصباح'
                  : 'أذكار المساء'
                : isMorningPeriod
                  ? 'Morning Adhkar'
                  : 'Evening Adhkar'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleToggleBgRadio}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              isRadioActive
                ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            {isRadioActive ? (
              <Pause className="w-3.5 h-3.5 shrink-0 fill-current" />
            ) : (
              <Radio className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
            )}
            <span>{isAr ? 'راديو القرآن' : 'Quran Radio'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
