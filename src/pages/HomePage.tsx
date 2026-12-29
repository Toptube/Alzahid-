import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Film,
  Headphones,
  Library,
  MessageSquareQuote,
  Palette,
  RotateCcw,
  Scale,
  ScrollText,
  Share2,
  ShieldCheck,
  Smartphone,
  Sun,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCms } from '../context/CmsContext';
import { getAsmaOfTheDay } from '../data/asmaUlHusnaData';
import { ENCYCLOPEDIAS } from '../data/encyclopedias';
import { getHadithOfTheDay } from '../data/hadithCuratedData';
import { pickScholarLoc8, SCHOLARS_SUMMARIES } from '../data/scholarsSummary';
import { SCHOLARS_UI_I18N } from '../data/scholarsUiI18n';
import { CATALOG_STATS } from '../data/catalogStats';
import type { EncyclopediaGroupId, KnowledgeLayerId } from '../types/zahed';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';
import { CmsActionButton, CmsBlocksRenderer } from '../components/CmsBlocksRenderer';
import { AlZahidInteractiveHero } from '../components/home/AlZahidInteractiveHero';
import { DailyWirdStrip } from '../components/home/DailyWirdStrip';
import { ContinueReadingBanner } from '../components/common/ContinueReadingBanner';
import { SpeakArabicButton } from '../components/common/SpeakArabicButton';
import { formatDigits } from '../lib/arabicDigits';
import { getTodayKey, loadDailyTasksState } from '../lib/dailyTasksService';
import {
  getTotalFastingDaysCount,
  loadFastingTrackerState,
} from '../lib/fastingTrackerService';
import { getHijriDateInfo } from '../lib/hijriCalendarService';
import {
  calculatePrayerTimesOffline,
  formatPrayerHour,
  getDatePartsInOffset,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
} from '../lib/prayerTimesService';
import { renderDailyGreetingCardPng } from '../lib/dailyCardExporter';
import { queueStudioCardAndNavigate } from '../lib/studioBridge';
import type { WisdomSaying } from '../data/wisdomSayingsData';
import {
  loadWorshipPrefs,
  playCompletionChime,
  playMisbahaBeadClack,
  triggerGentleVibration,
  unlockAudioContext,
} from '../lib/worshipAudioEngine';
import {
  loadActiveChildMode,
  type ActiveChildModeState,
} from '../lib/familyTreeService';
import { resolvePublicAssetUrl } from '../lib/publicAssetUrl';

const LAYER_IDS: KnowledgeLayerId[] = [
  'scripture',
  'tafsir_commentary',
  'fiqh_opinion',
  'editorial_summary',
  'human_sciences',
];

const QUICK_TASBIH_PHRASES = [
  { id: 'subhan', ar: 'سبحان الله', en: 'SubhanAllah' },
  { id: 'hamd', ar: 'الحمد لله', en: 'Alhamdulillah' },
  { id: 'akbar', ar: 'الله أكبر', en: 'Allahu Akbar' },
  { id: 'istighfar', ar: 'أستغفر الله العظيم', en: 'Astaghfirullah' },
];

const PRAYER_NAMES: Record<
  'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha',
  { ar: string; en: string }
> = {
  fajr: { ar: 'الفجر', en: 'Fajr' },
  sunrise: { ar: 'الشروق', en: 'Sunrise' },
  dhuhr: { ar: 'الظهر', en: 'Dhuhr' },
  asr: { ar: 'العصر', en: 'Asr' },
  maghrib: { ar: 'المغرب', en: 'Maghrib' },
  isha: { ar: 'العشاء', en: 'Isha' },
};

function readQuickProgress() {
  const today = getTodayKey();
  let khatmahJuz = 0;
  let tasbihToday = 0;
  try {
    const rawK = localStorage.getItem('zahed_khatmah_plan_v1');
    if (rawK) {
      const parsed = JSON.parse(rawK) as { completedJuz?: number[] };
      if (Array.isArray(parsed.completedJuz)) khatmahJuz = parsed.completedJuz.length;
    }
  } catch {
    // ignore
  }
  try {
    const rawT = localStorage.getItem('zahed_tasbih_daily_v2');
    if (rawT) {
      const parsed = JSON.parse(rawT) as { day?: string; todayTotal?: number };
      if (parsed.day === today) tasbihToday = Number(parsed.todayTotal || 0);
    }
  } catch {
    // ignore
  }
  const tasks = loadDailyTasksState();
  const tasksDone = tasks.tasks.filter((x) => x.done).length;
  const fasting = loadFastingTrackerState();

  return {
    khatmahJuz,
    tasbihToday,
    tasksDone,
    tasksTotal: tasks.tasks.length,
    fastingTotal: getTotalFastingDaysCount(fasting),
  };
}

function incrementSharedTasbihToday(): number {
  const today = getTodayKey();
  let nextTotal = 1;
  try {
    const raw = localStorage.getItem('zahed_tasbih_daily_v2');
    let parsed: Record<string, unknown> = {};
    if (raw) parsed = JSON.parse(raw) as Record<string, unknown>;
    const prevTotal = parsed.day === today ? Number(parsed.todayTotal || 0) : 0;
    const prevCurrent = parsed.day === today ? Number(parsed.current || 0) : 0;
    nextTotal = prevTotal + 1;
    localStorage.setItem(
      'zahed_tasbih_daily_v2',
      JSON.stringify({
        ...parsed,
        day: today,
        current: prevCurrent + 1,
        todayTotal: nextTotal,
      })
    );
  } catch {
    // ignore
  }
  return nextTotal;
}

export const HomePage: React.FC = () => {
  const { lang, locale, uiStrings, t, navigate, theme } = useApp();
  const isDark = theme === 'dark';
  const { settings, getPublishedHomePage } = useCms();
  const isAr = lang === 'ar';

  const [searchInput, setSearchInput] = useState('');
  const [activeGroup, setActiveGroup] = useState<'all' | EncyclopediaGroupId>('all');
  const [dailyCardTab, setDailyCardTab] = useState<'hadith' | 'asma' | 'wisdom'>('hadith');
  const [todayWisdomState, setTodayWisdomState] = useState<{
    saying: WisdomSaying;
    chapterAr: string;
    chapterEn: string;
  }>(() => ({
    saying: {
      id: 'default_daily_wisdom',
      chapterId: 'zuhd-raqaiq',
      textAr: 'مَن أصلح ما بينه وبين الله أصلح الله ما بينه وبين الناس، ومن أصلح سريرته أصلح الله علانيته.',
      textEn: 'Whoever rectifies what is between himself and Allah, Allah will rectify what is between him and people; and whoever purifies his inner life, Allah will refine his outer life.',
      authorAr: 'الإمام سفيان الثوري رحمه الله',
      authorEn: 'Imam Sufyan al-Thawri',
      authorGroup: 'imams',
      sourceAr: 'حلية الأولياء لأبي نعيم',
      sourceEn: 'Hilyat al-Awliya',
      reflectionAr: 'صلاح القلب وإخلاص النية هما مفتاح البركة والتوفيق في كل شؤون الحياة.',
      reflectionEn: 'Sincerity of heart is the foundation of blessing and harmony in all affairs of life.',
      keywords: ['إصلاح القلب', 'السريرة', 'الإخلاص', 'التزكية'],
    },
    chapterAr: 'التزكية وإصلاح القلوب',
    chapterEn: 'Purification of the Heart',
  }));

  useEffect(() => {
    if (dailyCardTab !== 'wisdom') return;
    let active = true;
    import('../data/wisdomSayingsData')
      .then((mod) => {
        if (!active) return;
        const saying = mod.getDailyWisdomSaying();
        const ch = mod.getWisdomChapterById(saying.chapterId);
        setTodayWisdomState({
          saying,
          chapterAr: ch.title.ar,
          chapterEn: ch.title.en,
        });
      })
      .catch(() => {
        // Keep clean instant fallback offline
      });
    return () => {
      active = false;
    };
  }, [dailyCardTab]);

  const todayWisdom = todayWisdomState.saying;
  const todayWisdomChapter = {
    ar: todayWisdomState.chapterAr,
    en: todayWisdomState.chapterEn,
  };
  const [tasbihIdx, setTasbihIdx] = useState<number>(0);
  const [miniCount, setMiniCount] = useState<number>(0);
  const [progress, setProgress] = useState(() => readQuickProgress());
  const [nowTick, setNowTick] = useState<Date>(() => new Date());
  const [activeChildMode, setActiveChildMode] = useState<ActiveChildModeState | null>(() =>
    loadActiveChildMode()
  );
  const [dailyShareBusy, setDailyShareBusy] = useState(false);
  const [dailyShareDone, setDailyShareDone] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNowTick(new Date()), 30000);
    const onRefresh = () => {
      setProgress(readQuickProgress());
      setActiveChildMode(loadActiveChildMode());
    };
    window.addEventListener('zahed:fasting-changed', onRefresh);
    window.addEventListener('zahed:child-mode-changed', onRefresh);
    window.addEventListener('zahed:backup-restored', onRefresh);
    window.addEventListener('storage', onRefresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('zahed:fasting-changed', onRefresh);
      window.removeEventListener('zahed:child-mode-changed', onRefresh);
      window.removeEventListener('zahed:backup-restored', onRefresh);
      window.removeEventListener('storage', onRefresh);
    };
  }, []);

  const cmsHome = getPublishedHomePage();
  const heroGlobalButtons = useMemo(
    () => settings.globalButtons.filter((b) => !b.placement || b.placement === 'hero'),
    [settings.globalButtons]
  );

  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const hijri = useMemo(() => getHijriDateInfo(nowTick), [nowTick]);
  const todayHadith = useMemo(() => getHadithOfTheDay(nowTick), [nowTick]);
  const todayAsma = useMemo(() => getAsmaOfTheDay(nowTick), [nowTick]);

  const handleShareDailyBrandedCard = async () => {
    if (dailyShareBusy) return;
    setDailyShareBusy(true);
    try {
      const gregStr = new Intl.DateTimeFormat(isAr ? 'ar-EG' : 'en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(nowTick);
      const hijriStr = isAr ? hijri.formattedAr : hijri.formattedEn;
      const dateRibbon = `${hijriStr}  ·  ${gregStr}`;

      const blob = await renderDailyGreetingCardPng(
        dailyCardTab === 'hadith'
          ? {
              isAr,
              dateRibbon,
              kicker: isAr ? 'حديث اليوم' : 'Hadith of the Day',
              headline: isAr ? todayHadith.titleAr : todayHadith.titleEn,
              mainText: isAr ? `«${todayHadith.textAr}»` : `"${todayHadith.textEn}"`,
              source: isAr ? todayHadith.sourceAr : todayHadith.sourceEn,
            }
          : dailyCardTab === 'wisdom'
            ? {
                isAr,
                dateRibbon,
                kicker: isAr
                  ? `حكمة اليوم · ${todayWisdomChapter.ar}`
                  : `Wisdom of the Day · ${todayWisdomChapter.en}`,
                headline: isAr ? todayWisdom.authorAr : todayWisdom.authorEn,
                mainText: isAr ? `«${todayWisdom.textAr}»` : `"${todayWisdom.textEn}"`,
                subText: isAr ? todayWisdom.reflectionAr : todayWisdom.reflectionEn,
                source: isAr
                  ? `${todayWisdom.sourceAr} · موسوعة الزاهد`
                  : `${todayWisdom.sourceEn} · Alzahed`,
              }
            : {
                isAr,
                dateRibbon,
                kicker: isAr ? 'من أسماء الله الحسنى للتدبّر' : 'Name of Allah to Reflect Upon',
                headline: isAr
                  ? todayAsma.arabic
                  : `${todayAsma.arabic} — ${todayAsma.transliteration}`,
                mainText: isAr ? todayAsma.meaningAr : todayAsma.meaningEn,
                subText: isAr ? todayAsma.duaAr : todayAsma.duaEn,
                source: isAr ? 'موسوعة أسماء الله الحسنى · الزاهد' : '99 Names of Allah · Alzahed',
              }
      );
      if (!blob) return;

      const fileName = 'al-zahid-daily-card.png';
      const file = new File([blob], fileName, { type: 'image/png' });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: isAr ? 'بطاقة اليوم من عالم الزاهد' : 'Daily Card from Alzahed',
          });
          setDailyShareDone(true);
          window.setTimeout(() => setDailyShareDone(false), 2600);
          return;
        } catch {
          // Fall back to direct PNG download
        }
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      setDailyShareDone(true);
      window.setTimeout(() => setDailyShareDone(false), 2600);
    } finally {
      setDailyShareBusy(false);
    }
  };

  // Live Next Prayer Pulse
  const livePrayer = useMemo(() => {
    const loc = loadSavedPrayerLocation();
    const ctx = resolveActivePrayerContext(loc, nowTick);
    const schedule = calculatePrayerTimesOffline(
      nowTick,
      ctx.lat,
      ctx.lng,
      ctx.tzOffset,
      ctx.method,
      ctx.asrSchool
    );
    const { hoursFloat: nowH } = getDatePartsInOffset(nowTick, ctx.tzOffset);
    const order: Array<'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'> = [
      'fajr',
      'dhuhr',
      'asr',
      'maghrib',
      'isha',
    ];
    let nextKey: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' = 'fajr';
    let diffH = 24 - nowH + schedule.fajr;
    for (const k of order) {
      if (schedule[k] > nowH) {
        nextKey = k;
        diffH = schedule[k] - nowH;
        break;
      }
    }
    const remH = Math.floor(diffH);
    const remM = Math.floor((diffH - remH) * 60);
    const allKeys: Array<'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'> = [
      'fajr',
      'sunrise',
      'dhuhr',
      'asr',
      'maghrib',
      'isha',
    ];
    return {
      cityLabel: isAr ? ctx.cityLabelAr : ctx.cityLabelEn,
      nextKey,
      nextName: isAr ? PRAYER_NAMES[nextKey].ar : PRAYER_NAMES[nextKey].en,
      nextTime: formatPrayerHour(schedule[nextKey], isAr),
      countdown: isAr ? `بعد ${remH} س ${remM} د` : `in ${remH}h ${remM}m`,
      times: allKeys.map((k) => ({
        key: k,
        labelAr: PRAYER_NAMES[k].ar,
        labelEn: PRAYER_NAMES[k].en,
        formatted: formatPrayerHour(schedule[k], isAr),
      })),
    };
  }, [nowTick, isAr]);

  const visibleGroups = useMemo(() => {
    const orderMap = new Map(settings.menu.encyclopediaOrder.map((id, idx) => [id, idx]));
    const hiddenSet = new Set(settings.menu.hiddenEncyclopediaIds);
    const childAllowed =
      activeChildMode && activeChildMode.tier !== 'adult'
        ? new Set(activeChildMode.allowedSlugs)
        : null;
    const orderedAll = [...ENCYCLOPEDIAS]
      .filter((e) => !hiddenSet.has(e.id) && (!childAllowed || childAllowed.has(e.id)))
      .sort(
        (a, b) => (orderMap.get(a.id) ?? a.order + 100) - (orderMap.get(b.id) ?? b.order + 100)
      );

    const groupsToShow = activeGroup === 'all' ? settings.menu.groupOrder : [activeGroup];
    return groupsToShow
      .map((groupId) => ({
        id: groupId,
        meta: t.groups[groupId],
        items: orderedAll.filter((enc) => enc.group === groupId),
      }))
      .filter((g) => g.items.length > 0);
  }, [activeGroup, t, settings.menu, activeChildMode]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ view: 'search', query: searchInput.trim() });
  };

  const handleMiniTasbihTap = () => {
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    const nextMini = miniCount + 1;
    setMiniCount(nextMini);
    const nextTotal = incrementSharedTasbihToday();
    setProgress((p) => ({ ...p, tasbihToday: nextTotal }));
    if (nextMini % 33 === 0) {
      if (prefs.soundEnabled) playCompletionChime();
      triggerGentleVibration(prefs.vibrateEnabled, [25, 45, 25]);
    } else {
      if (prefs.soundEnabled) playMisbahaBeadClack(nextMini);
      triggerGentleVibration(prefs.vibrateEnabled, 10);
    }
  };

  const activeTasbih = QUICK_TASBIH_PHRASES[tasbihIdx];

  return (
    <div className="max-w-5xl mx-auto space-y-10 sm:space-y-14">
      {/* =====================================================================
          1. INTERACTIVE STORYTELLING HERO — Warm Welcome + 5-Stop Guided Tour
          ===================================================================== */}
      <AlZahidInteractiveHero
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        onSearchSubmit={handleSearchSubmit}
        searchPlaceholder={t.home.searchPlaceholder}
        searchButtonLabel={t.home.searchButton}
        livePrayer={livePrayer}
        hijriFormatted={isAr ? hijri.formattedAr : hijri.formattedEn}
        dateInfo={{
          weekdayAr: hijri.weekdayAr,
          weekdayEn: hijri.weekdayEn,
          hijriDay: hijri.day,
          hijriMonthAr: hijri.monthNameAr,
          hijriMonthEn: hijri.monthNameEn,
          hijriYear: hijri.year,
          nowDate: nowTick,
        }}
        extraHeroButtons={
          heroGlobalButtons.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {heroGlobalButtons.map((btn) => (
                <CmsActionButton key={btn.id} btn={btn} />
              ))}
            </div>
          ) : undefined
        }
      />

      {/* =====================================================================
          1B. CLOUD-SYNCED "CONTINUE WHERE YOU LEFT OFF" RESUME BAR
          ===================================================================== */}
      <ContinueReadingBanner maxRecent={4} />

      {/* =====================================================================
          1C. DAILY WIRD CHECKLIST & 1-TAP SHAREABLE DAILY CARD
          ===================================================================== */}
      <DailyWirdStrip />

      {/* =====================================================================
          2. INTERACTIVE DAILY SANCTUARY («وردك التفاعلي اليوم»)
          ===================================================================== */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {isAr ? 'وردك التفاعلي اليوم' : 'Your Interactive Daily Sanctuary'}
          </h2>
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'my-library' })}
            className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{isAr ? 'لوحة إنجازاتي وحصاد الأسبوع' : 'My Achievements & Weekly Harvest'}</span>
            <DirArrow className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Interactive Card A: Theme-Aware 33-Bead Misbaha & Worship Sanctuary Card */}
          <div className="lg:col-span-4 rounded-2xl border-2 border-[#C8A24A]/65 bg-[#F7F2E4] text-[#1F3A2E] dark:border-[#cfa958]/55 dark:bg-[#0A2B22] dark:bg-[radial-gradient(ellipse_at_top,_#164b3a_0%,_#0a2b22_62%,_#061a14_100%)] dark:text-[#f5ecd6] p-5 flex flex-col justify-between gap-3.5 shadow-sm dark:shadow-[0_14px_32px_rgba(0,0,0,0.28)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#7A5208] dark:text-[#f3d485] inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>{isAr ? 'ورد التسابيح والسبحة' : 'Daily Tasbih & Misbaha'}</span>
              </span>
              <span className="text-[11px] font-bold text-[#1F3A2E] dark:text-[#e5d8b8]/90 tabular-nums">
                {isAr
                  ? `اليوم: ${formatDigits(progress.tasbihToday, true)}`
                  : `Today: ${progress.tasbihToday}`}
              </span>
            </div>

            {/* Miniature 33-Bead Emerald & Pearl Ring */}
            <div className="flex flex-col items-center text-center gap-2.5">
              <button
                type="button"
                data-no-global-tick="true"
                onClick={handleMiniTasbihTap}
                className="relative w-36 h-36 flex items-center justify-center cursor-pointer select-none active:scale-[0.97] transition-transform focus:outline-none"
                aria-label={isAr ? activeTasbih.ar : activeTasbih.en}
              >
                <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]">
                  <defs>
                    <radialGradient id="home-bead-em" cx="35%" cy="30%" r="68%">
                      <stop offset="0%" stopColor="#56c78d" />
                      <stop offset="55%" stopColor="#176e4b" />
                      <stop offset="100%" stopColor="#082d20" />
                    </radialGradient>
                    <radialGradient id="home-bead-pearl" cx="35%" cy="30%" r="68%">
                      <stop offset="0%" stopColor="#fffef8" />
                      <stop offset="65%" stopColor="#eddcb7" />
                      <stop offset="100%" stopColor="#b89347" />
                    </radialGradient>
                  </defs>
                  <circle cx="80" cy="80" r="66" fill="none" stroke={isDark ? 'rgba(229,193,106,0.35)' : 'rgba(156,121,56,0.45)'} strokeWidth="1.2" />
                  <circle cx="80" cy="80" r="48" fill={isDark ? '#08261e' : '#FAF7F0'} stroke={isDark ? '#d8b464' : '#9C7938'} strokeWidth="2" />
                  {Array.from({ length: 33 }).map((_, idx) => {
                    const ang = ((idx / 33) * 360 - 90) * (Math.PI / 180);
                    const cx = 80 + 66 * Math.cos(ang);
                    const cy = 80 + 66 * Math.sin(ang);
                    const activeBeads = miniCount % 33 === 0 && miniCount > 0 ? 33 : miniCount % 33;
                    const isLit = idx < activeBeads;
                    return (
                      <circle
                        key={idx}
                        cx={cx}
                        cy={cy}
                        r={isLit ? 5.1 : 4.4}
                        fill={isLit ? 'url(#home-bead-pearl)' : 'url(#home-bead-em)'}
                        stroke={isLit ? '#fff7d6' : 'rgba(218,185,107,0.45)'}
                        strokeWidth="0.7"
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4">
                  <span className="font-editorial text-3xl font-extrabold tabular-nums text-[#1F3A2E] dark:text-[#f7e1a0] leading-none">
                    {formatDigits(miniCount, isAr)}
                  </span>
                  <span className="text-[11px] font-bold text-[#1F3A2E] dark:text-[#e9dec2] mt-1 leading-tight text-center break-words">
                    {isAr ? activeTasbih.ar : activeTasbih.en}
                  </span>
                </div>
              </button>

              <div className="flex items-center gap-1 flex-wrap justify-center">
                {QUICK_TASBIH_PHRASES.map((phrase, idx) => (
                  <button
                    key={phrase.id}
                    type="button"
                    onClick={() => {
                      setTasbihIdx(idx);
                      setMiniCount(0);
                    }}
                    className={`min-h-[28px] px-2 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                      tasbihIdx === idx
                        ? 'bg-[#1F3A2E] text-[#F7F2E4] dark:bg-gradient-to-b dark:from-[#eed186] dark:to-[#be9238] dark:text-[#0c2b21]'
                        : 'bg-[#EFE7D3] border border-[#C8A24A]/50 text-[#1F3A2E] hover:border-[#7A5208] dark:bg-[#0f392d] dark:border-[#cfa958]/25 dark:text-[#e6dcc4] dark:hover:border-[#cfa958]/60'
                    }`}
                  >
                    {isAr ? phrase.ar : phrase.en}
                  </button>
                ))}
              </div>
            </div>

            {/* 6 One-Word Quick Links to the Complete Emerald-Gold Worship Sanctuary */}
            <div className="grid grid-cols-3 gap-1 pt-1">
              {(
                [
                  { branch: 'prayer', ar: 'المواقيت', en: 'Prayers' },
                  { branch: 'tasbih', ar: 'السبحة', en: 'Tasbih' },
                  { branch: 'adhkar-daily', ar: 'الأذكار', en: 'Adhkar' },
                  { branch: 'monthly-schedule', ar: 'الشهر', en: 'Month' },
                  { branch: 'qibla', ar: 'القبلة', en: 'Qibla' },
                  { branch: 'saved-worship', ar: 'المحفوظات', en: 'Saved' },
                ] as const
              ).map((item) => (
                <button
                  key={item.branch}
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: item.branch })}
                  className="py-1.5 px-1.5 rounded-xl border border-[#C8A24A]/55 bg-[#EFE7D3] hover:bg-[#E5D9BD] text-[#1F3A2E] dark:border-[#cfa958]/35 dark:bg-[#0f392d]/90 dark:hover:bg-[#17503e] dark:text-[#f5dfa0] text-[11px] font-extrabold text-center cursor-pointer transition-colors"
                >
                  {isAr ? item.ar : item.en}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#C8A24A]/35 dark:border-[#cfa958]/25 text-xs">
              <button
                type="button"
                onClick={() => setMiniCount(0)}
                className="inline-flex items-center gap-1 text-[#354E43] hover:text-[#1F3A2E] dark:text-[#dfd4b8]/85 dark:hover:text-[#f7e1a0] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'تصفير' : 'Reset'}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' })}
                className="inline-flex items-center gap-1 font-extrabold text-[#7A5208] dark:text-[#f3d485] hover:underline cursor-pointer"
              >
                <span>{isAr ? 'افتح السبحة الكاملة' : 'Open Full Misbaha'}</span>
                <DirArrow className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Card B: Hadith of the Day / Name of Allah Switcher with Offline Voice & Studio Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => setDailyCardTab('hadith')}
                  className={`min-h-[38px] px-2 rounded-lg text-[11px] sm:text-xs font-bold cursor-pointer transition-colors ${
                    dailyCardTab === 'hadith'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isAr ? 'حديث اليوم' : 'Hadith'}
                </button>
                <button
                  type="button"
                  onClick={() => setDailyCardTab('wisdom')}
                  className={`min-h-[38px] px-2 rounded-lg text-[11px] sm:text-xs font-bold cursor-pointer transition-colors ${
                    dailyCardTab === 'wisdom'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isAr ? 'حكمة اليوم' : 'Daily Wisdom'}
                </button>
                <button
                  type="button"
                  onClick={() => setDailyCardTab('asma')}
                  className={`min-h-[38px] px-2 rounded-lg text-[11px] sm:text-xs font-bold cursor-pointer transition-colors ${
                    dailyCardTab === 'asma'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isAr ? 'اسم الله' : 'Allah Name'}
                </button>
              </div>

              {dailyCardTab === 'hadith' ? (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {isAr ? todayHadith.titleAr : todayHadith.titleEn}
                  </div>
                  <p className="font-scripture text-lg text-[var(--text-primary)] leading-[2.05]" dir="rtl">
                    «{todayHadith.textAr}»
                  </p>
                  {!isAr && (
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {todayHadith.textEn}
                    </p>
                  )}
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {isAr ? todayHadith.sourceAr : todayHadith.sourceEn}
                  </p>
                </div>
              ) : dailyCardTab === 'wisdom' ? (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {isAr
                      ? `حِكَم وأقوال مأثورة · ${todayWisdomChapter.ar}`
                      : `Wisdom & Sayings · ${todayWisdomChapter.en}`}
                  </div>
                  <p className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-relaxed" dir={isAr ? 'rtl' : 'ltr'}>
                    «{isAr ? todayWisdom.textAr : todayWisdom.textEn}»
                  </p>
                  <p className="text-xs font-semibold text-[var(--accent-secondary)]">
                    — {isAr ? todayWisdom.authorAr : todayWisdom.authorEn}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                    {isAr ? todayWisdom.reflectionAr : todayWisdom.reflectionEn}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-scripture text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      {todayAsma.arabic}
                    </span>
                    <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums">
                      #{todayAsma.number} / 99
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                    {isAr ? todayAsma.meaningAr : todayAsma.meaningEn}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isAr ? todayAsma.duaAr : todayAsma.duaEn}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
              <div className="flex items-center gap-2">
                <SpeakArabicButton
                  id={
                    dailyCardTab === 'hadith'
                      ? 'home_daily_hadith'
                      : dailyCardTab === 'wisdom'
                        ? `home_daily_wisdom_${todayWisdom.id}`
                        : 'home_daily_asma'
                  }
                  textAr={
                    dailyCardTab === 'hadith'
                      ? todayHadith.textAr
                      : dailyCardTab === 'wisdom'
                        ? `${todayWisdom.textAr} . ${todayWisdom.authorAr}`
                        : `${todayAsma.arabic}. ${todayAsma.meaningAr}. ${todayAsma.duaAr}`
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    queueStudioCardAndNavigate(
                      dailyCardTab === 'hadith'
                        ? {
                            kicker: isAr ? 'حديث اليوم · الزاهد' : 'Hadith of the Day · Al-Zahid',
                            mainText: isAr ? `«${todayHadith.textAr}»` : `"${todayHadith.textEn}"`,
                            source: isAr ? todayHadith.sourceAr : todayHadith.sourceEn,
                            isQuranText: false,
                          }
                        : dailyCardTab === 'wisdom'
                          ? {
                              kicker: isAr
                                ? `حِكَم وأقوال مأثورة · ${todayWisdomChapter.ar}`
                                : `Wisdom & Sayings · ${todayWisdomChapter.en}`,
                              mainText: isAr ? todayWisdom.textAr : todayWisdom.textEn,
                              source: isAr
                                ? `${todayWisdom.authorAr} · ${todayWisdom.sourceAr}`
                                : `${todayWisdom.authorEn} · ${todayWisdom.sourceEn}`,
                              isQuranText: false,
                              lockedContent: false,
                            }
                          : {
                              kicker: isAr ? 'من أسماء الله الحسنى' : 'Names of Allah',
                              mainText: isAr
                                ? `${todayAsma.arabic}\n${todayAsma.meaningAr}\n${todayAsma.duaAr}`
                                : `${todayAsma.arabic} (${todayAsma.transliteration})\n${todayAsma.meaningEn}`,
                              source: isAr ? 'موسوعة أسماء الله الحسنى · الزاهد' : '99 Names · Al-Zahid',
                              isQuranText: false,
                            },
                      navigate
                    )
                  }
                  className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  <span>{isAr ? 'صمّم كبطاقة' : 'Design Card'}</span>
                </button>
                <button
                  type="button"
                  disabled={dailyShareBusy}
                  onClick={handleShareDailyBrandedCard}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-60 transition-opacity"
                >
                  <Share2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {dailyShareDone
                      ? isAr
                        ? 'تم حفظ البطاقة ✓'
                        : 'Card Saved ✓'
                      : dailyShareBusy
                        ? isAr
                          ? 'جارٍ التجهيز'
                          : 'Preparing'
                        : isAr
                          ? 'شارك بطاقة اليوم'
                          : 'Share Daily Card'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'studio' })}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-emerald-700 dark:text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'حالة واتساب 9:16' : '9:16 Status'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  dailyCardTab === 'wisdom'
                    ? navigate({
                        view: 'encyclopedia',
                        slug: 'tazkiyah',
                        branchId: 'wisdom-sayings',
                      })
                    : navigate({
                        view: 'encyclopedia',
                        slug: dailyCardTab === 'hadith' ? 'hadith' : 'aqidah',
                      })
                }
                className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>
                  {dailyCardTab === 'wisdom'
                    ? isAr
                      ? 'كل الحِكم والأقوال المأثورة'
                      : 'All Wisdom & Sayings'
                    : isAr
                      ? 'استكشف المزيد'
                      : 'Explore More'}
                </span>
                <DirArrow className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Card C: Live Personal Worship Resume & Quick Launch (Clean Hairline Rows, Zero Box-in-Box) */}
          <div className="lg:col-span-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr ? 'واصل إنجازك الآن' : 'Continue Your Worship'}
              </div>

              <div className="divide-y divide-[var(--border-hairline)] text-xs">
                <button
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'khatmah' })}
                  className="w-full py-2.5 hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                >
                  <span className="font-bold text-[var(--text-primary)]">{isAr ? 'ختمة القرآن' : 'Quran Khatmah'}</span>
                  <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                    {progress.khatmahJuz}/30
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasks' })}
                  className="w-full py-2.5 hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                >
                  <span className="font-bold text-[var(--text-primary)]">{isAr ? 'مهام اليوم' : 'Daily Tasks'}</span>
                  <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                    {progress.tasksDone}/{progress.tasksTotal}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'monthly-schedule' })}
                  className="w-full py-2.5 hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                >
                  <span className="font-bold text-[var(--text-primary)]">{isAr ? 'سجل الصيام' : 'Fasting Log'}</span>
                  <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                    {progress.fastingTotal}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'hajj-umrah' })}
              className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'دليل الحج والعمرة أوفلاين' : 'Offline Hajj & Umrah Guide'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. DIRECT QUICK-LAUNCH BAR — JUMP STRAIGHT INTO LIVING CONTENT
          ===================================================================== */}
      <section className="space-y-3">
        <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
          {isAr ? 'ابدأ القراءة والاستماع والمشاهدة مباشرة' : 'Start Reading, Listening & Watching Immediately'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {(() => {
            const rawQuickItems = [
              {
                key: 'quran',
                slug: 'quran',
                icon: <BookOpen className="w-5 h-5" />,
                ar: 'المصحف وفهرس السور',
                arSub: '١١٤ سورة ومدرّب الحفظ والختمة',
                en: 'Holy Quran & 114 Surahs',
                enSub: 'Mushaf, index, Hifz & Khatmah',
              },
              {
                key: 'tafsir',
                slug: 'tafsir',
                icon: <BookOpen className="w-5 h-5" />,
                ar: 'التفسير والـ ٩ لغات',
                arSub: '٦ تفاسير معتمدة وترجمات حية',
                en: 'Tafsir & 9 Languages',
                enSub: '6 authentic Tafsirs live',
              },
              {
                key: 'hadith',
                slug: 'hadith',
                icon: <ScrollText className="w-5 h-5" />,
                ar: 'الحديث والسنة',
                arSub: 'البخاري ومسلم والنووية',
                en: 'Hadith & Sunnah',
                enSub: 'Bukhari, Muslim & Nawawi',
              },
              {
                key: 'fiqh',
                slug: 'fiqh',
                icon: <Scale className="w-5 h-5" />,
                ar: 'فقه السنّة والحاسبات',
                arSub: `${formatDigits(CATALOG_STATS.fiqhBooks, true)} كتاباً والزكاة والمواريث`,
                en: 'Fiqh al-Sunnah & Tools',
                enSub: `${CATALOG_STATS.fiqhBooks} books, Zakah & Inheritance`,
              },
              {
                key: 'library',
                slug: 'library',
                icon: <Library className="w-5 h-5" />,
                ar: 'مكتبة كبار العلماء',
                arSub: `${formatDigits(CATALOG_STATS.scholarEncyclopedias, true)} موسوعة أزهرية كاملة`,
                en: 'Grand Scholars Library',
                enSub: `${CATALOG_STATS.scholarEncyclopedias} complete Al-Azhar encyclopedias`,
              },
              {
                key: 'audio',
                slug: 'audio',
                icon: <Headphones className="w-5 h-5" />,
                ar: 'تلاوات نادرة وابتهالات وراديو',
                arSub: 'الراديو المباشر ونوادر القراء والابتهالات وأدعية القرآن',
                en: 'Rare Recitations, Ibtihalat & Radio',
                enSub: 'Live Radio, Rare Recitations, Ibtihalat & Audio Duas',
              },
              {
                key: 'community',
                slug: 'community',
                icon: <Users className="w-5 h-5" />,
                ar: 'الأسرة والمجتمع',
                arSub: 'شجرة العائلة والختمة والتكافل',
                en: 'Family & Community',
                enSub: 'Family tree, Khatmah & solidarity',
              },
              {
                key: 'yaqeen',
                slug: 'yaqeen',
                icon: <ShieldCheck className="w-5 h-5" />,
                ar: 'اليقين والشهادات',
                arSub: '١٧ مقالاً موسوعياً وشهادة إتمام',
                en: 'Yaqeen & Certificates',
                enSub: '17 deep articles & completion certificate',
              },
              {
                key: 'buds-videos',
                slug: 'buds',
                branchId: 'videos',
                icon: <Film className="w-5 h-5" />,
                ar: 'سينما براعم الزاهد',
                arSub: '٢٣ حلقة مرئية لقصص الأنبياء',
                en: 'Al-Zahid Buds Cinema',
                enSub: '23 claymation Prophet episodes',
              },
              {
                key: 'buds-yalla-nalab',
                slug: 'buds',
                branchId: 'yalla-nalab',
                icon: <span className="text-xl leading-none inline-block animate-bounce" aria-hidden="true">🎮</span>,
                ar: 'يلا نلعب',
                arSub: 'مراحل · نجوم · أوسمة إنجاز للأطفال',
                en:
                  locale === 'es'
                    ? '¡A Jugar!'
                    : locale === 'fr'
                      ? 'Jouons !'
                      : locale === 'nl'
                        ? 'Spelen!'
                        : locale === 'de'
                          ? 'Spielen!'
                          : locale === 'tr'
                            ? 'Oynayalım!'
                            : locale === 'id'
                              ? 'Ayo Main!'
                              : locale === 'it'
                                ? 'Giochiamo!'
                                : "Let's Play",
                enSub:
                  locale === 'es'
                    ? 'Niveles · Estrellas · Medallas'
                    : locale === 'fr'
                      ? 'Niveaux · Étoiles · Badges'
                      : locale === 'nl'
                        ? 'Levels · Sterren · Badges'
                        : locale === 'de'
                          ? 'Level · Sterne · Abzeichen'
                          : locale === 'tr'
                            ? 'Seviye · Yıldız · Rozetler'
                            : locale === 'id'
                              ? 'Level · Bintang · Lencana'
                              : locale === 'it'
                                ? 'Livelli · Stelle · Medaglie'
                                : 'Levels · 3 Stages · Kids Badges',
              },
              {
                key: 'school-radio',
                slug: 'buds',
                openSchoolRadio: true,
                icon: <span className="text-xl leading-none inline-block" aria-hidden="true">🎙️</span>,
                ar: 'الإذاعة المدرسية',
                arSub: 'مقترح يومي متجدد · نسخ وPDF وJPG',
                en:
                  locale === 'es'
                    ? 'Radio Escolar'
                    : locale === 'fr'
                      ? 'Radio Scolaire'
                      : locale === 'nl'
                        ? 'Schoolradio'
                        : locale === 'de'
                          ? 'Schulradio'
                          : locale === 'tr'
                            ? 'Okul Radyosu'
                            : locale === 'id'
                              ? 'Radio Sekolah'
                              : locale === 'it'
                                ? 'Radio Scolastica'
                                : 'School Radio',
                enSub:
                  locale === 'es'
                    ? 'Guion diario · Copiar, PDF y JPG'
                    : locale === 'fr'
                      ? 'Programme du jour · Copier, PDF & JPG'
                      : locale === 'nl'
                        ? 'Dagelijks programma · PDF & JPG'
                        : locale === 'de'
                          ? 'Tägliches Programm · PDF & JPG'
                          : locale === 'tr'
                            ? 'Günlük program · Kopyala, PDF & JPG'
                            : locale === 'id'
                              ? 'Naskah harian · Salin, PDF & JPG'
                              : locale === 'it'
                                ? 'Programma del giorno · PDF e JPG'
                                : 'Fresh daily script · Copy, PDF & JPG',
              },
            ];

            const hiddenQuick = new Set(settings.menu.hiddenQuickLaunchIds || []);
            const quickOrder = settings.menu.quickLaunchOrder;
            const rankMap = new Map<string, number>();
            if (Array.isArray(quickOrder) && quickOrder.length > 0) {
              quickOrder.forEach((id, i) => rankMap.set(id, i));
            }
            const quickItems = rawQuickItems
              .filter((item) => !hiddenQuick.has(item.key))
              .sort((a, b) => {
                const ra = rankMap.has(a.key) ? rankMap.get(a.key)! : 999;
                const rb = rankMap.has(b.key) ? rankMap.get(b.key)! : 999;
                return ra - rb;
              });

            return quickItems.map((item) => {
              const labelOverride = settings.menu.quickLaunchLabels?.[item.key];
              const resolvedTitle = isAr
                ? labelOverride?.ar?.trim() || item.ar
                : labelOverride?.en?.trim() || item.en;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    if ('openSchoolRadio' in item && item.openSchoolRadio) {
                      window.dispatchEvent(new CustomEvent('zahed:open-rafiqi-school-radio'));
                      return;
                    }
                    navigate({
                      view: 'encyclopedia',
                      slug: item.slug,
                      ...('branchId' in item && item.branchId ? { branchId: item.branchId } : {}),
                    });
                  }}
                  className="text-start p-3.5 sm:p-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] transition-colors cursor-pointer space-y-2"
                >
                  <div className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-editorial text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
                      {resolvedTitle}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
                      {isAr ? item.arSub : item.enSub}
                    </div>
                  </div>
                </button>
              );
            });
          })()}
        </div>
      </section>

      {cmsHome && cmsHome.blocks.length > 0 && <CmsBlocksRenderer blocks={cmsHome.blocks} />}

      {/* =====================================================================
          3.5. GRAND SCHOLARS' LIBRARY GATEWAY (13 AL-AZHAR VERIFIED SCHOLARS)
          ===================================================================== */}
      {(() => {
        const sui = SCHOLARS_UI_I18N[locale] || SCHOLARS_UI_I18N.ar;
        return (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 border-b border-[var(--border-hairline)] pb-3.5">
              <div className="space-y-1 min-w-0">
                <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{sui.sectionKicker}</span>
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {sui.homeSectionTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {sui.homeSectionSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'encyclopedia', slug: 'library' })}
                className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer hover:opacity-95"
              >
                <span>{sui.viewAllScholarsBtn}</span>
                <DirArrow className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
              {SCHOLARS_SUMMARIES.map((scholar, idx) => {
                const rawName = pickScholarLoc8(scholar.shortName, locale);
                const displayName = isAr
                  ? scholar.id === 'imam-al-nawawi' ||
                    scholar.id === 'abu-hamid-al-ghazali' ||
                    rawName.startsWith('فضيلة')
                    ? rawName
                    : `فضيلة ${rawName}`
                  : rawName;

                return (
                  <button
                    key={scholar.id}
                    type="button"
                    onClick={() => navigate({ view: 'scholar', scholarId: scholar.id })}
                    className="group text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-3 flex flex-col justify-between gap-2 cursor-pointer transition-all shadow-xs"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-gold-soft)] border border-[var(--zahed-gold)]/35 flex items-center justify-center font-bold text-sm shrink-0">
                        {isAr ? scholar.monogramAr : scholar.monogramLatin}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#7A5208] dark:text-[#e5c47a]">
                          {String(idx + 1).padStart(2, '0')} · {sui.categories[scholar.primaryCategory]}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors break-words">
                          {displayName}
                        </div>
                      </div>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-1">
                      <span className="break-words leading-snug">
                        {scholar.volumesCount} {sui.volumesLabel} ·{' '}
                        {scholar.chaptersCount} {sui.chaptersLabel}
                      </span>
                      <DirArrow className="w-3 h-3 text-[#7A5208] dark:text-[#e5c47a] shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* =====================================================================
          4. 21 ENCYCLOPEDIAS GATEWAY — Clean Typographic Headers (No Mid-Page Banner Clutter)
          ===================================================================== */}
      <section id="encyclopedias-gateway" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              {isAr
                ? `${formatDigits(CATALOG_STATS.totalEncyclopedias, true)} موسوعة و${formatDigits(CATALOG_STATS.totalBooks, true)}+ كتاب (${formatDigits(CATALOG_STATS.coreEncyclopedias, true)} رئيسية · ${formatDigits(CATALOG_STATS.scholarEncyclopedias, true)} لكبار العلماء · ${formatDigits(CATALOG_STATS.azharYaqeenEncyclopedias, true)} أزهرية ويقينية)`
                : `${CATALOG_STATS.totalEncyclopedias} Encyclopedias & ${CATALOG_STATS.totalBooks}+ Books (${CATALOG_STATS.coreEncyclopedias} Core · ${CATALOG_STATS.scholarEncyclopedias} Grand Scholars · ${CATALOG_STATS.azharYaqeenEncyclopedias} Al-Azhar & Yaqeen)`}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {t.home.gatewaysTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t.home.gatewaysSubtitle}
            </p>
          </div>

          {/* Interactive Group Filter Controls */}
          <div
            role="tablist"
            aria-label={t.home.gatewaysTitle}
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'all'}
              onClick={() => setActiveGroup('all')}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGroup === 'all'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.search.allGroups}
            </button>
            {settings.menu.groupOrder.map((gid) => (
              <button
                key={gid}
                type="button"
                role="tab"
                aria-selected={activeGroup === gid}
                onClick={() => setActiveGroup(gid)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeGroup === gid
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.groups[gid].countLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {visibleGroups.map((group) => (
            <div key={group.id} className="space-y-4">
              {/* Clean Editorial Group Header (Zero distracting mid-page banner photos) */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[var(--accent-gold-line)]">
                <div className="space-y-1 max-w-2xl">
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {group.meta.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {group.meta.description}
                  </p>
                </div>
                <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums shrink-0">
                  {group.meta.countLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {group.items.map((enc) => (
                  <button
                    key={enc.id}
                    type="button"
                    onClick={() => navigate({ view: 'encyclopedia', slug: enc.id })}
                    className="group text-start flex flex-col justify-between p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors duration-150 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] mb-3">
                        <span className="inline-flex items-center gap-2">
                          <EncyclopediaIcon
                            iconKey={enc.iconKey}
                            className="w-4 h-4 text-[var(--accent-secondary)]"
                          />
                          <span className="tabular-nums">
                            {String(enc.order).padStart(2, '0')}
                          </span>
                        </span>
                        <span className="tabular-nums">
                          {enc.branches.length} {t.home.branchesCount}
                        </span>
                      </div>

                      <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors">
                        {(isAr
                          ? settings.menu.encyclopediaLabels?.[enc.id]?.ar?.trim()
                          : settings.menu.encyclopediaLabels?.[enc.id]?.en?.trim()) ||
                          uiStrings.encyclopediaTitles[enc.id] ||
                          enc.title[lang]}
                      </h4>

                      <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words">
                        {enc.subtitle[lang]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span>{t.home.enterEncyclopedia}</span>
                      <DirArrow className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          5. FIVE-LAYER SCHOLARLY INTEGRITY OVERVIEW (Open Canvas — Zero Nested Box)
          ===================================================================== */}
      <section className="pt-8 border-t border-[var(--border-hairline)] space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {t.home.integrityTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">{t.home.integritySubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'methodology', tab: 'layers' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>{t.home.integrityCta}</span>
            <DirArrow className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-1">
          {LAYER_IDS.map((layerId) => (
            <div
              key={layerId}
              className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-1.5"
            >
              <h3 className="text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {t.layers[layerId].title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {t.layers[layerId].desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          6. AL-ZAHID COMPANION («رفيقي») INTERACTIVE QUICK-START + READER PROMISE
          ===================================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold)]">
              <MessageSquareQuote className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'رفيقك المعرفي المباشر' : 'Your Verified Study Guide'}</span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-ivory)]">
              {t.home.companionTitle}
            </h2>
            <p className="text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
              {t.home.companionLead}
            </p>

            {/* Quick Interactive Shortcut Buttons */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                {
                  ar: 'حاسبة الزكاة',
                  en: 'Zakah Calculator',
                  route: { view: 'encyclopedia' as const, slug: 'fiqh', branchId: 'zakah-calc' },
                },
                {
                  ar: 'دليل العمرة والحج',
                  en: 'Umrah & Hajj Guide',
                  route: { view: 'encyclopedia' as const, slug: 'fiqh', branchId: 'hajj-umrah' },
                },
                {
                  ar: 'خطة ختم القرآن',
                  en: 'Quran Khatmah Plan',
                  route: { view: 'encyclopedia' as const, slug: 'quran', branchId: 'khatmah' },
                },
                {
                  ar: 'متابع الصيام ورمضان',
                  en: 'Fasting Tracker',
                  route: { view: 'encyclopedia' as const, slug: 'adhkar', branchId: 'fasting' },
                },
              ].map((shortcut) => (
                <button
                  key={shortcut.ar}
                  type="button"
                  onClick={() => navigate(shortcut.route)}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer transition-colors"
                >
                  {isAr ? shortcut.ar : shortcut.en}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('zahed:open-assistant'))}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-90 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{t.home.companionCta}</span>
              <DirArrow className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'companion' })}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--zahed-ivory)]/30 text-[var(--zahed-ivory)] hover:bg-white/10 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {isAr ? 'عن رفيقي' : 'About Rafiqi'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-2.5">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {t.home.stageNoticeTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {t.home.stageNoticeBody}
            </p>
          </div>

          <ul className="space-y-2 pt-3 border-t border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--text-secondary)]">
            {t.home.stageNoticeItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[var(--zahed-gold)] font-bold">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =====================================================================
          7. ABOUT THE AUTHOR («عن المؤلف»)
          ===================================================================== */}
      <section
        aria-labelledby="about-author-heading"
        className="pt-8 border-t border-[var(--border-hairline)]"
      >
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-5 bg-[#0a3f4a]">
            <img
              src={resolvePublicAssetUrl('og-image.jpg')}
              alt={isAr ? 'موسوعة الزاهد الإسلامية — عن المؤلف' : 'Al-Zahid Islamic Encyclopedia — About the Author'}
              width={1200}
              height={630}
              loading="lazy"
              className="w-full h-full object-cover aspect-[1200/630]"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-7 space-y-2.5">
            <h2
              id="about-author-heading"
              className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
            >
              {isAr ? 'عن المؤلف' : 'About the Author'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {isAr
                ? 'أعدّها وطوّرها المهندس حسام بسيوني — مؤسس موسوعة الزاهد الإسلامية — لتكون مرجعاً معرفياً إسلامياً موثّقاً يجمع بين القرآن والسنة والعلوم الشرعية بتجربة رقمية هادئة وميسّرة.'
                : 'Founded and developed by Engineer Hossam Bassiouni as a verified Islamic knowledge encyclopedia uniting the Holy Quran, Sunnah, and classical scholarship in a serene, accessible digital experience.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
