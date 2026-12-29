import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Film,
  Image as ImageIcon,
  Loader2,
  Pause,
  Play,
  Search,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  SHAARAWI_DUAS,
  SHAARAWI_UI,
  type ShaarawiDuaCategory,
  type ShaarawiDuaEntry,
} from '../../data/shaarawiDuasData';
import { formatDigits } from '../../lib/arabicDigits';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
} from '../../lib/offlineSpeechService';
import {
  claimExclusiveAudio,
  releaseAudioOwner,
} from '../../lib/globalAudioCoordinator';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

interface ShaarawiDuasViewProps {
  /** Optional deep-linked Dua ID (e.g. from Search or Rafiqi) to highlight and scroll to */
  focusDuaId?: string;
}

function formatSec(sec: number, isAr: boolean): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  const raw = `${m}:${String(s).padStart(2, '0')}`;
  return isAr ? formatDigits(raw, true) : raw;
}

export const ShaarawiDuasView: React.FC<ShaarawiDuasViewProps> = ({ focusDuaId }) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = SHAARAWI_UI[locale] || SHAARAWI_UI.en;

  const [category, setCategory] = useState<ShaarawiDuaCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Single shared audio element for Sheikh Al-Shaarawi's authentic recordings
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioErrorId, setAudioErrorId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Localized TTS playback state when user selects any of the 8 non-Arabic languages
  const [speakingLocaleDuaId, setSpeakingLocaleDuaId] = useState<string | null>(null);

  // Batch-translate titles, English translations, and contexts for the 7 non-AR/EN locales
  const needsLiveTr = locale !== 'ar' && locale !== 'en';
  const batchInputs = useMemo(() => {
    const out: string[] = [];
    for (const d of SHAARAWI_DUAS) {
      out.push(d.titleEn, d.textEn, d.contextEn);
    }
    return out;
  }, []);
  const batchTranslated = useLiveTranslatedBatch(batchInputs, locale, !needsLiveTr);

  const translatedByIndex = useMemo(() => {
    const map = new Map<string, { title: string; text: string; context: string }>();
    SHAARAWI_DUAS.forEach((d, idx) => {
      const base = idx * 3;
      map.set(d.id, {
        title: isAr ? d.titleAr : batchTranslated[base] || d.titleEn,
        text: isAr ? d.textAr : batchTranslated[base + 1] || d.textEn,
        context: isAr ? d.contextAr : batchTranslated[base + 2] || d.contextEn,
      });
    });
    return map;
  }, [batchTranslated, isAr]);

  // Sync localized TTS active state with offlineSpeechService
  useEffect(() => {
    return subscribeOfflineSpeech((snap) => {
      if (snap.speakingId && snap.speakingId.startsWith('shaarawi-dua-tr:')) {
        setSpeakingLocaleDuaId(snap.speakingId.replace('shaarawi-dua-tr:', ''));
      } else {
        setSpeakingLocaleDuaId(null);
      }
    });
  }, []);

  // Clean up audio & TTS on unmount or locale change
  useEffect(() => {
    return () => {
      releaseAudioOwner('shaarawi-duas-audio');
      stopOfflineSpeech();
      const el = audioRef.current;
      if (el) {
        el.pause();
        el.removeAttribute('src');
        el.load();
      }
    };
  }, []);

  useEffect(() => {
    stopOfflineSpeech();
    setSpeakingLocaleDuaId(null);
  }, [locale]);

  // Scroll to deep-linked Dua if provided
  useEffect(() => {
    if (!focusDuaId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`dua-card-${focusDuaId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [focusDuaId]);

  const stopActiveAudio = () => {
    releaseAudioOwner('shaarawi-duas-audio');
    stopOfflineSpeech();
    setSpeakingLocaleDuaId(null);
    const el = audioRef.current;
    if (el) {
      el.pause();
    }
    setIsPlaying(false);
    setIsLoadingAudio(false);
  };

  /**
   * Plays the translated supplication aloud in the user's currently selected non-Arabic language
   * (en, es, fr, de, nl, tr, id, it).
   */
  const playTranslatedLocaleVoice = (dua: ShaarawiDuaEntry) => {
    // Stop original Sheikh audio if running
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      setIsLoadingAudio(false);
    }

    const ttsKey = `shaarawi-dua-tr:${dua.id}`;
    if (speakingLocaleDuaId === dua.id) {
      stopOfflineSpeech();
      setSpeakingLocaleDuaId(null);
      return;
    }

    const tr = translatedByIndex.get(dua.id);
    const spoken = `${tr?.title || dua.titleEn}. ${tr?.text || dua.textEn}`;
    toggleSpeakArabicOffline(ttsKey, spoken, {
      lang: locale,
      voiceStyle: 'dua',
      startFromBeginning: true,
    });
  };

  /**
   * Plays Sheikh Muhammad Metwalli Al-Shaarawi's authentic original voice recording.
   */
  const playOriginalShaarawiVoice = async (dua: ShaarawiDuaEntry) => {
    stopOfflineSpeech();
    setSpeakingLocaleDuaId(null);
    setAudioErrorId(null);

    // Toggle pause/resume if clicking the currently loaded Dua
    if (activeId === dua.id && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        releaseAudioOwner('shaarawi-duas-audio');
        setIsPlaying(false);
      } else {
        try {
          claimExclusiveAudio('shaarawi-duas-audio', stopActiveAudio, {
            keepAcrossRoutes: false,
            element: audioRef.current,
          });
          setIsLoadingAudio(true);
          await audioRef.current.play();
          setIsPlaying(true);
          setIsLoadingAudio(false);
        } catch {
          setIsLoadingAudio(false);
          setAudioErrorId(dua.id);
        }
      }
      return;
    }

    // Load new track with reliable same-origin proxy + dual Archive.org mirror fallback chain:
    const candidates = [
      `/api/stream-proxy?url=${encodeURIComponent(dua.audioUrl)}`,
      `/api/stream-proxy?url=${encodeURIComponent(dua.fallbackAudioUrl)}`,
      dua.audioUrl,
      dua.fallbackAudioUrl,
    ];

    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
    }
    const audio = audioRef.current;
    audio.pause();
    claimExclusiveAudio('shaarawi-duas-audio', stopActiveAudio, {
      keepAcrossRoutes: false,
      element: audio,
    });
    setActiveId(dua.id);
    setCurrentTime(0);
    setDuration(dua.durationSec);
    setIsPlaying(false);
    setIsLoadingAudio(true);

    let candidateIdx = 0;

    const attachHandlers = () => {
      audio.onloadedmetadata = () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setDuration(audio.duration);
        }
      };
      audio.ontimeupdate = () => {
        setCurrentTime(audio.currentTime || 0);
      };
      audio.onplaying = () => {
        setIsLoadingAudio(false);
        setIsPlaying(true);
        setAudioErrorId(null);
      };
      audio.onpause = () => {
        setIsPlaying(false);
      };
      audio.onended = () => {
        releaseAudioOwner('shaarawi-duas-audio');
        setIsPlaying(false);
        setCurrentTime(0);
      };
      audio.onerror = () => {
        candidateIdx += 1;
        if (candidateIdx < candidates.length) {
          audio.src = candidates[candidateIdx];
          audio.load();
          void audio.play().catch(() => {});
        } else {
          setIsLoadingAudio(false);
          setIsPlaying(false);
          setAudioErrorId(dua.id);
        }
      };
    };

    attachHandlers();
    audio.src = candidates[0];
    audio.load();
    try {
      await audio.play();
    } catch {
      if (candidateIdx >= candidates.length - 1) {
        setIsLoadingAudio(false);
      }
    }
  };

  /**
   * Primary Play action:
   * - In Arabic -> plays Sheikh Al-Shaarawi's real voice directly.
   * - In other 8 languages -> reads the translated Dua aloud in the selected language.
   */
  const handlePrimaryPlay = (dua: ShaarawiDuaEntry) => {
    if (isAr) {
      void playOriginalShaarawiVoice(dua);
    } else {
      playTranslatedLocaleVoice(dua);
    }
  };

  const handleSeek = (nextSec: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = nextSec;
    setCurrentTime(nextSec);
  };

  const handleCopy = async (dua: ShaarawiDuaEntry) => {
    const tr = translatedByIndex.get(dua.id);
    const content = isAr
      ? `${dua.titleAr}\n\n${dua.textAr}\n\n— فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله\nموسوعة الزاهد`
      : `${tr?.title || dua.titleEn}\n\n${tr?.text || dua.textEn}\n\n${dua.textAr}\n\n— Imam Muhammad Metwalli Al-Shaarawi\nAl-Zahid Encyclopedia`;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(dua.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === dua.id ? null : cur)), 1800);
    } catch {
      // ignore
    }
  };

  const sendToStudio = (dua: ShaarawiDuaEntry, mode: 'image' | 'video') => {
    stopActiveAudio();
    const tr = translatedByIndex.get(dua.id);
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'أدعية الشيخ الشعراوي' : ui.sectionTitle,
        mainText: isAr ? dua.textAr : tr?.text || dua.textEn,
        source: isAr
          ? 'فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله'
          : 'Imam Muhammad Metwalli Al-Shaarawi',
        isQuranText: false,
        lockedContent: true,
        audioUrl: dua.audioUrl,
        fallbackAudioUrl: dua.fallbackAudioUrl,
        audioLabelAr: `بصوت الشيخ الشعراوي · ${dua.titleAr}`,
        audioLabelEn: `Sheikh Al-Shaarawi · ${tr?.title || dua.titleEn}`,
        audioDurationSec: dua.durationSec,
        preferVideoMode: mode === 'video',
      },
      navigate
    );
  };

  const filteredDuas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHAARAWI_DUAS.filter((d) => {
      if (category !== 'all' && d.category !== category) return false;
      if (!q) return true;
      const tr = translatedByIndex.get(d.id);
      return [d.titleAr, d.textAr, d.contextAr, d.titleEn, d.textEn, tr?.title || '', tr?.text || '']
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [category, searchQuery, translatedByIndex]);

  const activeDua = useMemo(
    () => (activeId ? SHAARAWI_DUAS.find((d) => d.id === activeId) || null : null),
    [activeId]
  );

  const categoryTabs: Array<{ id: ShaarawiDuaCategory; label: string }> = [
    { id: 'all', label: ui.allCategories },
    { id: 'mercy_forgiveness', label: ui.catMercy },
    { id: 'protection_strength', label: ui.catStrength },
    { id: 'tawhid_praise', label: ui.catTawhid },
    { id: 'quranic_munajat', label: ui.catQuranic },
  ];

  return (
    <div className="space-y-5">
      {/* Editorial Header */}
      <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-8 space-y-4">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5 fill-current shrink-0" />
            <span>
              {formatDigits(SHAARAWI_DUAS.length, isAr)} {ui.totalCountLabel}
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
            {ui.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
            {ui.sectionSubtitle}
          </p>
        </div>

        {/* Sticky Now-Playing Bar when a Sheikh Al-Shaarawi recording is active */}
        {activeDua && (
          <div className="rounded-2xl border border-[var(--zahed-gold)]/40 bg-black/25 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <button
                type="button"
                onClick={() => void playOriginalShaarawiVoice(activeDua)}
                aria-label={isPlaying ? ui.pauseVoice : ui.playVoice}
                className="w-10 h-10 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-95"
              >
                {isLoadingAudio ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-current ms-0.5" />
                )}
              </button>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                  {ui.nowPlayingLabel}
                </div>
                <div className="text-xs sm:text-sm font-bold text-[var(--zahed-ivory)] break-words leading-snug">
                  {translatedByIndex.get(activeDua.id)?.title || activeDua.titleAr}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:w-64">
              <span className="text-[11px] font-mono tabular-nums text-[var(--zahed-ivory)]/80 shrink-0">
                {formatSec(currentTime, isAr)}
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(1, Math.floor(duration || activeDua.durationSec))}
                value={Math.min(
                  Math.floor(currentTime),
                  Math.floor(duration || activeDua.durationSec)
                )}
                onChange={(e) => handleSeek(Number(e.target.value))}
                aria-label="Audio progress"
                className="w-full accent-[var(--zahed-gold)] cursor-pointer"
              />
              <span className="text-[11px] font-mono tabular-nums text-[var(--zahed-ivory)]/80 shrink-0">
                {formatSec(duration || activeDua.durationSec, isAr)}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Search + Category Filter Strip */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {categoryTabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[38px] ps-9 pe-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>
      </section>

      {/* Supplications List */}
      {filteredDuas.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-3">
          <p className="text-sm text-[var(--text-secondary)]">{ui.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategory('all');
            }}
            className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
          >
            {ui.resetFilter}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDuas.map((dua) => {
            const tr = translatedByIndex.get(dua.id);
            const isThisActive = activeId === dua.id;
            const isThisPlaying = isThisActive && isPlaying;
            const isThisLoading = isThisActive && isLoadingAudio;
            const isLocaleSpeaking = speakingLocaleDuaId === dua.id;
            const isPrimaryPlaying = isAr ? isThisPlaying : isLocaleSpeaking;
            const isFocused = focusDuaId === dua.id;

            return (
              <article
                key={dua.id}
                id={`dua-card-${dua.id}`}
                className={`rounded-3xl border bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4 transition-colors ${
                  isThisActive || isLocaleSpeaking || isFocused
                    ? 'border-[var(--zahed-gold)] ring-1 ring-[var(--zahed-gold)]/35'
                    : 'border-[var(--border-hairline)] hover:border-[var(--accent-gold-line)]'
                }`}
              >
                {/* Top Row: Number, Title & Clear Play Icon Button */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--accent-secondary)] font-bold">
                      <span className="tabular-nums">#{formatDigits(dua.order, isAr)}</span>
                      <span>·</span>
                      <span>{ui.voiceLabel}</span>
                      <span>·</span>
                      <span className="tabular-nums text-[var(--text-muted)]">
                        {formatSec(dua.durationSec, isAr)}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
                      {tr?.title || dua.titleAr}
                    </h3>
                  </div>

                  {/* Crisp Play Button (Original Shaarawi Voice in AR; Selected Language Voice in non-AR + Original Voice toggle) */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {!isAr && (
                      <button
                        type="button"
                        onClick={() => void playOriginalShaarawiVoice(dua)}
                        aria-label={ui.voiceLabel}
                        title={ui.voiceLabel}
                        className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all ${
                          isThisPlaying
                            ? 'bg-[var(--zahed-gold)] border-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                            : 'border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]'
                        }`}
                      >
                        {isThisLoading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : isThisPlaying ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handlePrimaryPlay(dua)}
                      aria-label={isPrimaryPlaying ? ui.pauseVoice : ui.playVoice}
                      title={isPrimaryPlaying ? ui.pauseVoice : ui.playVoice}
                      className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                        isPrimaryPlaying
                          ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] shadow-sm'
                          : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95'
                      }`}
                    >
                      {isAr && isThisLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : isPrimaryPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ms-0.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Inline Progress Bar when Sheikh Al-Shaarawi's original recording is active */}
                {isThisActive && (
                  <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-3.5 py-2.5 flex items-center gap-3">
                    <span className="text-[11px] font-mono tabular-nums text-[var(--text-secondary)] shrink-0">
                      {formatSec(currentTime, isAr)}
                    </span>
                    <div className="flex-1 flex items-center">
                      <input
                        type="range"
                        min={0}
                        max={Math.max(1, Math.floor(duration || dua.durationSec))}
                        value={Math.min(
                          Math.floor(currentTime),
                          Math.floor(duration || dua.durationSec)
                        )}
                        onChange={(e) => handleSeek(Number(e.target.value))}
                        aria-label="Seek audio"
                        className="w-full accent-[var(--zahed-gold)] cursor-pointer"
                      />
                    </div>
                    <span className="text-[11px] font-mono tabular-nums text-[var(--text-secondary)] shrink-0">
                      {formatSec(duration || dua.durationSec, isAr)}
                    </span>
                  </div>
                )}

                {audioErrorId === dua.id && (
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                    {ui.audioErrorRetry}
                  </p>
                )}

                {/* Authentic Supplication Text */}
                <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3">
                  {isAr ? (
                    <p
                      dir="rtl"
                      className="font-scripture text-lg sm:text-xl leading-[2.15] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold whitespace-pre-line"
                    >
                      {dua.textAr}
                    </p>
                  ) : (
                    <>
                      <p className="text-base sm:text-lg leading-relaxed text-[var(--text-primary)] font-semibold whitespace-pre-line">
                        {tr?.text || dua.textEn}
                      </p>
                      <p
                        dir="rtl"
                        className="font-scripture text-sm sm:text-base leading-[2] text-[var(--text-secondary)] border-t border-[var(--border-hairline)] pt-2.5 whitespace-pre-line"
                      >
                        {dua.textAr}
                      </p>
                    </>
                  )}
                </div>

                {/* Context + Compact Single-Row Icon-Only Action Dock (Copy · Image · Video) */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed min-w-0 flex-1">
                    {tr?.context || dua.contextAr}
                  </p>

                  <div className="inline-flex items-center gap-1.5 flex-nowrap shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleCopy(dua)}
                      aria-label={copiedId === dua.id ? ui.copiedBtn : ui.copyBtn}
                      title={copiedId === dua.id ? ui.copiedBtn : ui.copyBtn}
                      className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition-colors"
                    >
                      {copiedId === dua.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-[var(--accent-secondary)]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => sendToStudio(dua, 'image')}
                      aria-label={ui.studioCardBtn}
                      title={ui.studioCardBtn}
                      className="w-9 h-9 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => sendToStudio(dua, 'video')}
                      aria-label={ui.studioVideoBtn}
                      title={ui.studioVideoBtn}
                      className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] inline-flex items-center justify-center cursor-pointer hover:opacity-95 transition-opacity"
                    >
                      <Film className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
