import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Compass,
  ExternalLink,
  Headphones,
  Home,
  Loader2,
  MoonStar,
  Pause,
  Play,
  Radio,
  SkipBack,
  SkipForward,
  Timer,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  useBackgroundAudio,
  type SleepTimerMode,
} from '../context/BackgroundAudioContext';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { ALL_STATIONS } from '../data/radio/stations';
import {
  skipWorshipAudioNext,
  skipWorshipAudioPrev,
  startBackgroundAdhkarPlaylist,
  stopAdhanAudio,
  subscribeWorshipAudioState,
  togglePauseWorshipAudio,
  unlockWorshipBackgroundAudio,
  type WorshipAudioUiState,
} from '../lib/worshipAudioEngine';

function formatAudioClock(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

const SLEEP_OPTIONS: { mode: SleepTimerMode; ar: string; en: string }[] = [
  { mode: 'off', ar: 'إيقاف', en: 'Off' },
  { mode: '15', ar: '15 د', en: '15m' },
  { mode: '30', ar: '30 د', en: '30m' },
  { mode: 'end_of_surah', ar: 'نهاية السورة', en: 'End Surah' },
];

export const FloatingQuickDock: React.FC = () => {
  const { lang, route, navigate } = useApp();
  const isAr = lang === 'ar';

  const {
    track,
    radioTrack,
    isPlaying: bgIsPlaying,
    isLoading: bgIsLoading,
    currentTime,
    duration,
    errorMsg,
    sleepTimerMode,
    sleepRemainingSec,
    setSleepTimer,
    startTrack,
    startRadioTrack,
    togglePlayPause,
    playNextSurah,
    playPrevSurah,
    seekTo,
    stopAndClose,
  } = useBackgroundAudio();

  const [worshipState, setWorshipState] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });
  const [expanded, setExpanded] = useState(false);
  const [showSleepRow, setShowSleepRow] = useState(false);

  useEffect(() => {
    return subscribeWorshipAudioState(setWorshipState);
  }, []);

  // Close expanded dock smoothly whenever route changes
  useEffect(() => {
    setExpanded(false);
    setShowSleepRow(false);
  }, [route.view, route.view === 'encyclopedia' ? route.slug : '', route.view === 'encyclopedia' ? route.branchId : '']);

  // Determine unified active background media mode
  const activeMode = useMemo<'quran' | 'radio' | 'adhkar' | null>(() => {
    if (track) return 'quran';
    if (radioTrack) return 'radio';
    if (worshipState.activeKind || worshipState.loadingKind) return 'adhkar';
    return null;
  }, [track, radioTrack, worshipState.activeKind, worshipState.loadingKind]);

  const surahMeta = useMemo(() => {
    if (!track) return null;
    return QURAN_SURAHS.find((s) => s.number === track.surahNumber) || QURAN_SURAHS[0];
  }, [track]);

  const isAnyPlaying =
    activeMode === 'adhkar'
      ? Boolean(worshipState.activeKind && !worshipState.isPaused)
      : bgIsPlaying;

  const isAnyLoading =
    activeMode === 'adhkar'
      ? Boolean(worshipState.loadingKind && !worshipState.activeKind)
      : bgIsLoading;

  const activeTitle = useMemo(() => {
    if (activeMode === 'quran' && surahMeta) {
      return isAr ? `سورة ${surahMeta.nameAr}` : `Surah ${surahMeta.nameEn}`;
    }
    if (activeMode === 'radio' && radioTrack) {
      return isAr ? radioTrack.nameAr : radioTrack.nameEn;
    }
    if (activeMode === 'adhkar') {
      return worshipState.title || (isAr ? 'الأذكار اليومية' : 'Daily Adhkar');
    }
    return '';
  }, [activeMode, surahMeta, radioTrack, worshipState.title, isAr]);

  const activeSubtitle = useMemo(() => {
    if (activeMode === 'quran' && track) {
      return isAr ? track.reciterNameAr : track.reciterNameEn;
    }
    if (activeMode === 'radio' && radioTrack) {
      return isAr
        ? radioTrack.subtitleAr || 'بث إذاعي مباشر'
        : radioTrack.subtitleEn || 'Live Islamic Radio';
    }
    if (activeMode === 'adhkar') {
      return worshipState.subtitle || (isAr ? 'تشغيل صوتي في الخلفية' : 'Playing in background');
    }
    return '';
  }, [activeMode, track, radioTrack, worshipState.subtitle, isAr]);

  const activeKindLabel = useMemo(() => {
    if (activeMode === 'quran') return isAr ? 'المصحف الصوتي' : 'Background Quran';
    if (activeMode === 'radio') return isAr ? 'الراديو المباشر' : 'Live Radio';
    if (activeMode === 'adhkar') return isAr ? 'الأذكار والعبادات' : 'Adhkar Audio';
    return '';
  }, [activeMode, isAr]);

  // Quick 1-tap background audio launchers (browse any page while listening!)
  const handleQuickStartQuran = () => {
    unlockWorshipBackgroundAudio();
    const isFriday = new Date().getDay() === 5;
    startTrack({
      surahNumber: isFriday ? 18 : 67, // Al-Kahf on Friday, Al-Mulk on other days
      reciterNameAr: 'الشيخ محمود خليل الحصري',
      reciterNameEn: 'Sheikh Mahmoud Khalil Al-Husary',
      baseServers: [
        'https://server13.mp3quran.net/husr/',
        'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/',
      ],
    });
  };

  const handleQuickStartAdhkar = () => {
    unlockWorshipBackgroundAudio();
    const hour = new Date().getHours();
    const period: 'morning' | 'evening' = hour >= 4 && hour < 15 ? 'morning' : 'evening';
    void startBackgroundAdhkarPlaylist(period);
  };

  const handleQuickStartRadio = () => {
    unlockWorshipBackgroundAudio();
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

  const handlePrimaryPlayToggle = () => {
    if (activeMode === 'adhkar') {
      togglePauseWorshipAudio();
    } else {
      togglePlayPause();
    }
  };

  const handleStopActiveAudio = () => {
    if (activeMode === 'adhkar') {
      stopAdhanAudio();
    } else {
      stopAndClose();
    }
    setShowSleepRow(false);
  };

  const handleOpenSourceScreen = () => {
    setExpanded(false);
    if (activeMode === 'quran') {
      navigate({ view: 'encyclopedia', slug: 'quran' });
    } else if (activeMode === 'radio') {
      navigate({ view: 'encyclopedia', slug: 'audio' });
    } else if (activeMode === 'adhkar') {
      navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
    }
  };

  // Hide idle dock inside full-screen Mushaf so reading stays distraction-free;
  // ALWAYS show when background audio is active so user has full control anywhere!
  const isInsideQuranMushaf = route.view === 'encyclopedia' && route.slug === 'quran';
  if (isInsideQuranMushaf && !activeMode) {
    return null;
  }

  // Lift cleanly above WorshipBottomNavBar when inside Adhkar/Worship mobile routes
  const isInsideWorship = route.view === 'encyclopedia' && route.slug === 'adhkar';
  const anchorBottomClass = isInsideWorship
    ? 'bottom-[76px] sm:bottom-5'
    : 'bottom-3 sm:bottom-5';

  const navStations = [
    {
      id: 'home',
      label: isAr ? 'الرئيسية' : 'Home',
      icon: Home,
      active: route.view === 'home',
      onClick: () => {
        setExpanded(false);
        navigate({ view: 'home' });
      },
    },
    {
      id: 'quran',
      label: isAr ? 'المصحف' : 'Mushaf',
      icon: BookOpen,
      active: route.view === 'encyclopedia' && route.slug === 'quran',
      onClick: () => {
        setExpanded(false);
        navigate({ view: 'encyclopedia', slug: 'quran' });
      },
    },
    {
      id: 'adhkar',
      label: isAr ? 'الأذكار' : 'Adhkar',
      icon: MoonStar,
      active:
        route.view === 'encyclopedia' &&
        route.slug === 'adhkar' &&
        route.branchId !== 'tasbih',
      onClick: () => {
        setExpanded(false);
        navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
      },
    },
    {
      id: 'tasbih',
      label: isAr ? 'السبحة' : 'Tasbih',
      icon: CircleDot,
      active:
        route.view === 'encyclopedia' &&
        route.slug === 'adhkar' &&
        route.branchId === 'tasbih',
      onClick: () => {
        setExpanded(false);
        navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
      },
    },
    {
      id: 'radio',
      label: isAr ? 'الراديو' : 'Radio',
      icon: Radio,
      active: route.view === 'encyclopedia' && route.slug === 'audio',
      onClick: () => {
        setExpanded(false);
        navigate({ view: 'encyclopedia', slug: 'audio' });
      },
    },
  ];

  const progressPct =
    activeMode === 'quran' && duration > 0
      ? Math.min(100, (currentTime / duration) * 100)
      : 0;

  return (
    <>
      {/* Subtle tap-outside layer when expanded */}
      {expanded && (
        <div
          aria-hidden="true"
          onClick={() => {
            setExpanded(false);
            setShowSleepRow(false);
          }}
          className="fixed inset-0 z-40 bg-black/15 backdrop-blur-[1px]"
        />
      )}

      <div
        className={`fixed ${anchorBottomClass} start-3 sm:start-5 z-50 flex flex-col items-start gap-2.5`}
      >
        {/* ================================================================
            EXPANDED FLOATING QUICK-DOCK & AUDIO CONTROLLER PANEL
           ================================================================ */}
        {expanded && (
          <div
            role="dialog"
            aria-label={isAr ? 'شريط التنقل السريع والصوتيات' : 'Quick Dock & Audio Player'}
            className="w-[min(calc(100vw-1.5rem),352px)] rounded-2xl border border-[var(--zahed-gold)]/55 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_18px_44px_rgba(0,0,0,0.28)] overflow-hidden"
          >
            {/* PART 1: Active Background Audio Controller OR Quick Audio-Only Launchers */}
            {activeMode ? (
              <div className="bg-[var(--zahed-petrol)] dark:bg-[#0c2724] text-[var(--zahed-ivory)] p-3.5 space-y-2.5">
                {/* Header: Source + Title + Open Page + Stop */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="text-[10.5px] font-bold text-[var(--zahed-gold)] flex items-center gap-1.5">
                      {activeMode === 'quran' ? (
                        <BookOpen className="w-3 h-3 shrink-0" />
                      ) : activeMode === 'radio' ? (
                        <Radio className="w-3 h-3 shrink-0" />
                      ) : (
                        <MoonStar className="w-3 h-3 shrink-0" />
                      )}
                      <span>{activeKindLabel}</span>
                      {sleepRemainingSec !== null && (
                        <span className="tabular-nums opacity-90" dir="ltr">
                          · {formatAudioClock(sleepRemainingSec)}
                        </span>
                      )}
                    </div>
                    <div className="font-editorial text-sm sm:text-base font-bold text-white truncate mt-0.5">
                      {activeTitle}
                    </div>
                    <div className="text-[11px] text-white/75 truncate">
                      {activeSubtitle}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={handleOpenSourceScreen}
                      title={isAr ? 'فتح الصفحة' : 'Open page'}
                      aria-label={isAr ? 'فتح الصفحة' : 'Open page'}
                      className="w-8 h-8 rounded-lg border border-white/15 bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleStopActiveAudio}
                      title={isAr ? 'إيقاف الصوت وإغلاق المشغّل' : 'Stop audio'}
                      aria-label={isAr ? 'إيقاف الصوت' : 'Stop audio'}
                      className="w-8 h-8 rounded-lg border border-rose-300/30 bg-rose-500/20 hover:bg-rose-500/35 text-rose-100 inline-flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Quran Seekable Timeline */}
                {activeMode === 'quran' && (
                  <div className="space-y-1">
                    <input
                      type="range"
                      min={0}
                      max={duration || 100}
                      value={currentTime}
                      onChange={(e) => seekTo(Number(e.target.value))}
                      aria-label={isAr ? 'تقديم أو تأخير التلاوة' : 'Seek recitation'}
                      className="w-full h-1.5 rounded-full accent-[var(--zahed-gold)] cursor-pointer bg-white/20"
                      style={{
                        background: `linear-gradient(to right, #d4af37 ${progressPct}%, rgba(255,255,255,0.2) ${progressPct}%)`,
                      }}
                    />
                    <div
                      dir="ltr"
                      className="flex items-center justify-between text-[10px] font-semibold text-white/70 tabular-nums"
                    >
                      <span>{formatAudioClock(currentTime)}</span>
                      <span>{formatAudioClock(duration)}</span>
                    </div>
                  </div>
                )}

                {errorMsg && activeMode !== 'adhkar' && (
                  <p className="text-[11px] text-amber-200 leading-snug">{errorMsg}</p>
                )}

                {/* Transport Controls Row */}
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <div className="flex items-center gap-1.5">
                    {(activeMode === 'quran' || activeMode === 'adhkar') && (
                      <button
                        type="button"
                        onClick={
                          activeMode === 'quran' ? playPrevSurah : skipWorshipAudioPrev
                        }
                        aria-label={isAr ? 'السابق' : 'Previous'}
                        className="w-9 h-9 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <SkipForward className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handlePrimaryPlayToggle}
                      aria-label={
                        isAnyPlaying
                          ? isAr
                            ? 'إيقاف مؤقت'
                            : 'Pause'
                          : isAr
                            ? 'تشغيل'
                            : 'Play'
                      }
                      className="w-11 h-11 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:brightness-105 inline-flex items-center justify-center cursor-pointer shadow-sm transition-transform active:scale-95"
                    >
                      {isAnyLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : isAnyPlaying ? (
                        <Pause className="w-5 h-5 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current" />
                      )}
                    </button>

                    {(activeMode === 'quran' || activeMode === 'adhkar') && (
                      <button
                        type="button"
                        onClick={
                          activeMode === 'quran' ? playNextSurah : skipWorshipAudioNext
                        }
                        aria-label={isAr ? 'التالي' : 'Next'}
                        className="w-9 h-9 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <SkipBack className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Sleep timer toggle (for Quran & Radio) */}
                  {activeMode !== 'adhkar' && (
                    <button
                      type="button"
                      onClick={() => setShowSleepRow((v) => !v)}
                      className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        sleepTimerMode !== 'off'
                          ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/20 text-[var(--zahed-gold)]'
                          : 'border-white/20 bg-white/5 text-white/85 hover:bg-white/15'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      <span>{isAr ? 'مؤقت النوم' : 'Timer'}</span>
                    </button>
                  )}
                </div>

                {showSleepRow && activeMode !== 'adhkar' && (
                  <div className="grid grid-cols-4 gap-1 pt-1.5 border-t border-white/15">
                    {SLEEP_OPTIONS.map((opt) => (
                      <button
                        key={opt.mode}
                        type="button"
                        onClick={() => {
                          setSleepTimer(opt.mode);
                          setShowSleepRow(false);
                        }}
                        className={`min-h-[30px] px-1.5 rounded-lg text-[10.5px] font-bold cursor-pointer transition-colors ${
                          sleepTimerMode === opt.mode
                            ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
                        }`}
                      >
                        {isAr ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Quick 1-Tap Audio-Only Background Launchers */
              <div className="p-3 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                    <Headphones className="w-3.5 h-3.5" />
                    <span>
                      {isAr
                        ? 'استماع في الخلفية أثناء التصفح'
                        : 'Listen in Background'}
                    </span>
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={handleQuickStartQuran}
                    className="min-h-[40px] px-2 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />
                    <span className="whitespace-nowrap">
                      {isAr ? 'تلاوة قرآن' : 'Quran'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQuickStartAdhkar}
                    className="min-h-[40px] px-2 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <MoonStar className="w-3.5 h-3.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />
                    <span className="whitespace-nowrap">
                      {isAr ? 'أذكار اليوم' : 'Adhkar'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQuickStartRadio}
                    className="min-h-[40px] px-2 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Radio className="w-3.5 h-3.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />
                    <span className="whitespace-nowrap">
                      {isAr ? 'راديو القرآن' : 'Radio'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* PART 2: 5 Quick-Nav Stations (Zero truncation, crisp 44px+ touch targets) */}
            <div className="p-2.5">
              <div className="grid grid-cols-5 gap-1">
                {navStations.map((st) => {
                  const Icon = st.icon;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={st.onClick}
                      className={`min-h-[54px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
                        st.active
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="text-[10.5px] font-bold leading-none whitespace-nowrap">
                        {st.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            COLLAPSED FLOATING ORB (Idle) OR COMPACT AUDIO CAPSULE (Active)
           ================================================================ */}
        {activeMode ? (
          <div className="flex items-center gap-1.5 h-12 px-1.5 rounded-full border border-[var(--zahed-gold)]/70 bg-[var(--zahed-petrol)] dark:bg-[#0d2c28] text-[var(--zahed-ivory)] shadow-[0_10px_26px_rgba(0,0,0,0.32)] max-w-[min(calc(100vw-6.5rem),270px)]">
            <button
              type="button"
              onClick={handlePrimaryPlayToggle}
              aria-label={
                isAnyPlaying
                  ? isAr
                    ? 'إيقاف مؤقت'
                    : 'Pause'
                  : isAr
                    ? 'تشغيل'
                    : 'Play'
              }
              className="w-9 h-9 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:brightness-105 inline-flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95"
            >
              {isAnyLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isAnyPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="min-w-0 flex-1 flex items-center gap-2 pe-1.5 text-start cursor-pointer focus:outline-none"
            >
              <div className="min-w-0 flex-1 leading-tight">
                <div className="text-xs font-bold text-white truncate">
                  {activeTitle}
                </div>
                <div className="text-[10px] text-[var(--zahed-gold)] truncate">
                  {activeKindLabel}
                </div>
              </div>
              {expanded ? (
                <ChevronDown className="w-4 h-4 text-white/80 shrink-0" />
              ) : (
                <ChevronUp className="w-4 h-4 text-white/80 shrink-0" />
              )}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={
              isAr ? 'التنقل السريع والاستماع في الخلفية' : 'Quick navigation and background audio'
            }
            title={
              isAr ? 'التنقل السريع والاستماع في الخلفية' : 'Quick navigation & audio'
            }
            className="w-12 h-12 rounded-full border border-[var(--zahed-gold)]/70 bg-[var(--zahed-petrol)] dark:bg-[#0f332e] text-[var(--zahed-gold)] hover:brightness-110 shadow-[0_10px_24px_rgba(0,0,0,0.28)] inline-flex items-center justify-center cursor-pointer transition-transform active:scale-95"
          >
            {expanded ? (
              <X className="w-5 h-5 text-[var(--zahed-ivory)]" />
            ) : (
              <Compass className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </>
  );
};
