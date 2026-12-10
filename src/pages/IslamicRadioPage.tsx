import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Radio, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_STATIONS, type RadioStation } from '../data/radio/stations';
import hisnAzkarTexts from '../data/radio/hisnAzkarTexts.json';
import {
  LANGUAGES,
  TRANSLATIONS as RADIO_TRANSLATIONS,
  type LangCode,
  type OriginSchool,
  type StationCategory,
} from '../data/radio/radioTranslations';
import { buildAbsoluteShareUrl } from '../lib/cleanRoutes';
import { ShareDirectLinkButton } from '../components/common/ShareDirectLinkButton';
import { PageBriefTipCard } from '../components/common/PageBriefTipCard';
import { RadioLiveStage, type RadioActiveTrackInfo } from '../components/radio/RadioLiveStage';
import { RadioStationCard } from '../components/radio/RadioStationCard';
import { RadioPlayerDock } from '../components/radio/RadioPlayerDock';
import { transcribeBase64WavWithClientWhisper } from '../lib/clientWhisperFallback';

const STORAGE_RADIO_FAVS = 'zahed_islamic_radio_favs_v1';

interface HisnAzkarEntry {
  arTitle: string;
  enTitle: string;
  items: { ar: string; en: string; count: number }[];
}

const HISN_TEXT_MAP = hisnAzkarTexts as Record<string, HisnAzkarEntry>;

const RADIO_PAGE_TITLES: Record<LangCode, string> = {
  ar: 'الراديو الإسلامي',
  en: 'Islamic Radio',
  es: 'Radio Islámica',
  fr: 'Radio Islamique',
  nl: 'Islamitische Radio',
  de: 'Islamisches Radio',
  tr: 'İslami Radyo',
  id: 'Radio Islami',
  it: 'Radio Islamica',
};

interface PlayTarget {
  station: RadioStation;
}

interface IslamicRadioPageProps {
  initialStationId?: string;
}

export const IslamicRadioPage: React.FC<IslamicRadioPageProps> = ({ initialStationId }) => {
  const { locale, navigate } = useApp();
  const lang: LangCode = (locale in RADIO_TRANSLATIONS ? locale : 'ar') as LangCode;
  const t = RADIO_TRANSLATIONS[lang];
  const dir = LANGUAGES.find((l) => l.code === lang)?.dir || 'rtl';
  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RADIO_FAVS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [category, setCategory] = useState<StationCategory>('all');
  const [origin, setOrigin] = useState<OriginSchool>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [playTarget, setPlayTarget] = useState<PlayTarget>(() => {
    if (initialStationId) {
      const found = ALL_STATIONS.find((s) => s.id === initialStationId);
      if (found) return { station: found };
    }
    return { station: ALL_STATIONS[0] };
  });

  // Sync if user navigates directly to /radio/:stationId
  useEffect(() => {
    if (!initialStationId) return;
    const found = ALL_STATIONS.find((s) => s.id === initialStationId);
    if (found && found.id !== playTarget.station.id) {
      setPlayTarget({ station: found });
    }
  }, [initialStationId]); // eslint-disable-line react-hooks/exhaustive-deps

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const attemptIdRef = useRef(0);
  const bufferTimeoutRef = useRef<number | null>(null);
  const isSwitchingSourceRef = useRef(false);
  const playbackStartedForAttemptRef = useRef(false);
  const failedDirectHostsRef = useRef<Set<string>>(new Set());
  const fallbackPlanRef = useRef<{
    station: RadioStation;
    urls: string[];
    index: number;
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Live ICY Program Metadata
  const [liveMetaTitle, setLiveMetaTitle] = useState('');
  const [liveMetaNext, setLiveMetaNext] = useState('');

  // Direct Internal MP3 Stream Recording (ZERO microphone)
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);
  const recordAbortRef = useRef<AbortController | null>(null);
  const recordedChunksRef = useRef<Uint8Array[]>([]);
  const recordTargetTitleRef = useRef<string>('recording');

  // Microphone-Free Internal Stream Transcription
  const [captionsActive, setCaptionsActive] = useState(false);
  const [captionsLoading, setCaptionsLoading] = useState(false);
  const [captionHeader, setCaptionHeader] = useState('');
  const [captionText, setCaptionText] = useState('');
  const [captionError, setCaptionError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RADIO_FAVS, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const filteredStations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_STATIONS.filter((st) => {
      if (showFavoritesOnly && !favorites.includes(st.id)) return false;
      if (category !== 'all' && st.category !== category) return false;
      if (origin !== 'all' && st.origin !== origin) return false;
      if (!q) return true;
      const allNames = Object.values(st.names).join(' ').toLowerCase();
      const allSubtitles = Object.values(st.subtitles).join(' ').toLowerCase();
      return allNames.includes(q) || allSubtitles.includes(q);
    });
  }, [showFavoritesOnly, category, origin, searchQuery, favorites]);

  const clearBufferTimeout = useCallback(() => {
    if (bufferTimeoutRef.current !== null) {
      window.clearTimeout(bufferTimeoutRef.current);
      bufferTimeoutRef.current = null;
    }
  }, []);

  const advanceFallbackRef = useRef<((expectedAttempt: number) => void) | null>(null);

  const tryCurrentCandidate = useCallback(
    (myAttempt: number) => {
      if (myAttempt !== attemptIdRef.current) return;
      const plan = fallbackPlanRef.current;
      const audio = audioRef.current;
      if (!audio || !plan || plan.index >= plan.urls.length) {
        clearBufferTimeout();
        isSwitchingSourceRef.current = false;
        setIsBuffering(false);
        setIsPlaying(false);
        setHasError(true);
        return;
      }

      const candidateUrl = plan.urls[plan.index];
      clearBufferTimeout();
      playbackStartedForAttemptRef.current = false;
      isSwitchingSourceRef.current = true;
      setHasError(false);
      setIsBuffering(true);

      bufferTimeoutRef.current = window.setTimeout(() => {
        if (myAttempt === attemptIdRef.current && !playbackStartedForAttemptRef.current) {
          if (!candidateUrl.startsWith('/api/')) {
            try {
              failedDirectHostsRef.current.add(new URL(candidateUrl).host);
            } catch {
              // ignore
            }
          }
          advanceFallbackRef.current?.(myAttempt);
        }
      }, 9000);

      audio.volume = isMutedRef.current ? 0 : volumeRef.current;
      audio.src = candidateUrl;
      audio.load();
      audio.play().catch((err: unknown) => {
        if (myAttempt !== attemptIdRef.current) return;
        const name = (err as { name?: string })?.name || '';
        if (name === 'AbortError') return;
        if (name === 'NotAllowedError') {
          clearBufferTimeout();
          isSwitchingSourceRef.current = false;
          setIsBuffering(false);
          setIsPlaying(false);
          setHasError(false);
          return;
        }
        advanceFallbackRef.current?.(myAttempt);
      });
    },
    [clearBufferTimeout]
  );

  advanceFallbackRef.current = (expectedAttempt: number) => {
    if (expectedAttempt !== attemptIdRef.current) return;
    const plan = fallbackPlanRef.current;
    if (!plan) return;
    const failedUrl = plan.urls[plan.index];
    if (failedUrl && !failedUrl.startsWith('/api/')) {
      try {
        failedDirectHostsRef.current.add(new URL(failedUrl).host);
      } catch {
        // ignore
      }
    }
    if (plan.index + 1 < plan.urls.length) {
      plan.index += 1;
      tryCurrentCandidate(expectedAttempt);
    } else {
      clearBufferTimeout();
      isSwitchingSourceRef.current = false;
      setIsBuffering(false);
      setIsPlaying(false);
      setHasError(true);
    }
  };

  useEffect(() => {
    return () => {
      attemptIdRef.current += 1;
      clearBufferTimeout();
      audioRef.current?.pause();
      recordAbortRef.current?.abort();
    };
  }, [clearBufferTimeout]);

  useEffect(() => {
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const buildCandidateUrls = useCallback((station: RadioStation): string[] => {
    const proxyPrimary = `/api/stream-proxy?url=${encodeURIComponent(station.url)}`;
    const proxyBackup = station.backupUrl
      ? `/api/stream-proxy?url=${encodeURIComponent(station.backupUrl)}`
      : null;

    const shouldPreferProxy = (rawUrl: string): boolean => {
      try {
        const u = new URL(rawUrl);
        if (u.hostname.includes('radiojar.com')) return true;
        if (u.port && u.port !== '443') return true;
        if (failedDirectHostsRef.current.has(u.host)) return true;
        return false;
      } catch {
        return true;
      }
    };

    const list: string[] = [];
    const addUnique = (u: string | null | undefined) => {
      if (u && !list.includes(u)) list.push(u);
    };

    if (shouldPreferProxy(station.url) || !station.supportsCors) {
      addUnique(proxyPrimary);
      if (proxyBackup) addUnique(proxyBackup);
      addUnique(station.url);
      addUnique(station.backupUrl);
    } else {
      addUnique(station.url);
      if (station.backupUrl && !shouldPreferProxy(station.backupUrl)) {
        addUnique(station.backupUrl);
      }
      addUnique(proxyPrimary);
      if (proxyBackup) addUnique(proxyBackup);
    }
    return list;
  }, []);

  const startPlayback = useCallback(
    (target: PlayTarget) => {
      const urls = buildCandidateUrls(target.station);
      setPlayTarget(target);
      fallbackPlanRef.current = {
        station: target.station,
        urls,
        index: 0,
      };
      const myAttempt = ++attemptIdRef.current;
      tryCurrentCandidate(myAttempt);
    },
    [buildCandidateUrls, tryCurrentCandidate]
  );

  // Live ICY Program Metadata
  useEffect(() => {
    const streamUrl = playTarget.station.url;
    let cancelled = false;
    const loadMeta = async () => {
      try {
        const res = await fetch(`/api/stream-meta?url=${encodeURIComponent(streamUrl)}`);
        if (!res.ok) return;
        const data = (await res.json()) as { title?: string; next?: string };
        if (!cancelled) {
          setLiveMetaTitle(data.title || '');
          setLiveMetaNext(data.next || '');
        }
      } catch {
        // silent fallback
      }
    };
    loadMeta();
    const interval = window.setInterval(loadMeta, 30000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [playTarget]);

  // Microphone-Free Internal Audio Stream Transcription Effect
  useEffect(() => {
    if (!captionsActive) return;

    const azkarKey = playTarget.station.azkarTextKey;
    if (azkarKey && HISN_TEXT_MAP[azkarKey]) {
      const entry = HISN_TEXT_MAP[azkarKey];
      setCaptionHeader(t.liveCaptionAzkarSource);
      setCaptionError('');
      setCaptionsLoading(false);
      const formatted = entry.items
        .map((item) => {
          const countTag = item.count > 1 ? ` (×${item.count})` : '';
          const base = `${item.ar}${countTag}`;
          return lang !== 'ar' && item.en ? `${base}\n${item.en}` : base;
        })
        .join('\n\n');
      setCaptionText(formatted);
      return;
    }

    const streamUrl = playTarget.station.url;
    let cancelled = false;
    const ac = new AbortController();
    setCaptionHeader(t.liveCaptionListening);
    setCaptionError('');
    setCaptionText('');

    const runLoop = async () => {
      let rolling = '';
      let failCount = 0;
      while (!cancelled) {
        setCaptionsLoading(true);
        try {
          const offset =
            !playTarget.station.isLive && audioRef.current
              ? Math.floor(audioRef.current.currentTime || 0)
              : 0;
          const res = await fetch(
            `/api/transcribe-stream?url=${encodeURIComponent(streamUrl)}&offset=${offset}`,
            { signal: ac.signal }
          );
          if (!res.ok) throw new Error('Transcribe error');
          const data = (await res.json()) as {
            text?: string;
            silent?: boolean;
            useClientAsr?: boolean;
            wavBase64?: string;
          };
          if (cancelled) break;
          failCount = 0;
          setCaptionError('');
          let piece = (data.text || '').trim();
          if (!piece && data.useClientAsr && data.wavBase64) {
            try {
              piece = await transcribeBase64WavWithClientWhisper(data.wavBase64);
            } catch {
              piece = '';
            }
          }
          if (cancelled) break;
          if (piece) {
            const combined = `${rolling} ${piece}`.trim();
            rolling =
              combined.length > 700
                ? combined.slice(-700).replace(/^\S+\s*/, '')
                : combined;
            setCaptionText(rolling);
          }
        } catch {
          if (cancelled) break;
          failCount += 1;
          if (failCount >= 2 && !rolling) {
            setCaptionError(t.liveCaptionErrorStream);
            break;
          }
        } finally {
          if (!cancelled) setCaptionsLoading(false);
        }
        if (cancelled) break;
        await new Promise((r) => window.setTimeout(r, 1200));
      }
    };

    runLoop();
    return () => {
      cancelled = true;
      ac.abort();
      setCaptionsLoading(false);
    };
  }, [
    captionsActive,
    playTarget,
    lang,
    t.liveCaptionAzkarSource,
    t.liveCaptionListening,
    t.liveCaptionErrorStream,
  ]);

  // MediaSession integration
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const st = playTarget.station;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: st.names[lang] || st.names.ar,
      artist: st.subtitles[lang] || RADIO_PAGE_TITLES[lang],
      album: 'الزاهد | Al-Zahid',
      artwork: [{ src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' }],
    });
  }, [playTarget, lang]);

  // Sleep Timer
  useEffect(() => {
    if (sleepRemainingSec === null) return;
    if (sleepRemainingSec <= 0) {
      attemptIdRef.current += 1;
      clearBufferTimeout();
      audioRef.current?.pause();
      setSleepRemainingSec(null);
      return;
    }
    const timer = window.setInterval(() => {
      setSleepRemainingSec((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sleepRemainingSec, clearBufferTimeout]);

  // Recording Timer
  useEffect(() => {
    if (!isRecording) return;
    const interval = window.setInterval(() => {
      setRecordingSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRecording]);

  const stopAndSaveRecording = useCallback(() => {
    recordAbortRef.current?.abort();
    recordAbortRef.current = null;
    setIsRecording(false);
    const chunks = recordedChunksRef.current;
    recordedChunksRef.current = [];
    setRecordingSec(0);
    if (chunks.length === 0) {
      showToast(t.recordingFailed);
      return;
    }
    const totalLen = chunks.reduce((acc, c) => acc + c.byteLength, 0);
    const merged = new Uint8Array(totalLen);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    const blob = new Blob([merged], { type: 'audio/mpeg' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeTitle = recordTargetTitleRef.current
      .replace(/[^\w\u0600-\u06FF-]+/g, '_')
      .slice(0, 40);
    a.href = url;
    a.download = `alzahed_radio_${safeTitle || 'stream'}.mp3`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast(t.recordingSaved);
  }, [showToast, t.recordingFailed, t.recordingSaved]);

  const handleToggleRecord = useCallback(async () => {
    if (isRecording) {
      stopAndSaveRecording();
      return;
    }
    const streamUrl = playTarget.station.url;
    recordTargetTitleRef.current = playTarget.station.names.en;
    const ac = new AbortController();
    recordAbortRef.current = ac;
    recordedChunksRef.current = [];
    setRecordingSec(0);
    setIsRecording(true);
    try {
      const response = await fetch(
        `/api/record-stream?url=${encodeURIComponent(streamUrl)}`,
        { signal: ac.signal }
      );
      if (!response.ok || !response.body) {
        throw new Error('Stream unavailable');
      }
      const reader = response.body.getReader();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value) recordedChunksRef.current.push(value);
      }
    } catch {
      if (!ac.signal.aborted) {
        setIsRecording(false);
        setRecordingSec(0);
        showToast(t.recordingFailed);
      }
    }
  }, [isRecording, playTarget, stopAndSaveRecording, showToast, t.recordingFailed]);

  const handleToggleCaptions = useCallback(() => {
    setCaptionsActive((prev) => {
      const next = !prev;
      if (next && !isPlaying && !isBuffering) {
        startPlayback(playTarget);
      }
      if (!next) {
        setCaptionError('');
      }
      return next;
    });
  }, [isPlaying, isBuffering, startPlayback, playTarget]);

  const stopPlayback = useCallback(() => {
    attemptIdRef.current += 1;
    clearBufferTimeout();
    isSwitchingSourceRef.current = false;
    playbackStartedForAttemptRef.current = false;
    audioRef.current?.pause();
    setIsPlaying(false);
    setIsBuffering(false);
  }, [clearBufferTimeout]);

  const handleSelectStation = useCallback(
    (station: RadioStation) => {
      if (playTarget.station.id === station.id) {
        if (isPlaying || isBuffering) {
          stopPlayback();
        } else {
          startPlayback({ station });
        }
        return;
      }
      startPlayback({ station });
    },
    [playTarget, isPlaying, isBuffering, startPlayback, stopPlayback]
  );

  const handleTogglePlay = useCallback(() => {
    if (isPlaying || isBuffering) {
      stopPlayback();
    } else {
      startPlayback(playTarget);
    }
  }, [playTarget, isPlaying, isBuffering, startPlayback, stopPlayback]);

  const handlePrevNext = useCallback(
    (delta: number) => {
      const list = filteredStations.length > 0 ? filteredStations : ALL_STATIONS;
      const idx = list.findIndex((s) => s.id === playTarget.station.id);
      const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
      startPlayback({ station: list[nextIdx] });
    },
    [playTarget, filteredStations, startPlayback]
  );

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  // Clean Path URL Sharing (/radio/:stationId — NO '#' and NO '?')
  const handleShare = useCallback(
    async (station?: RadioStation) => {
      const targetStation = station || playTarget.station;
      const shareUrl = buildAbsoluteShareUrl({
        view: 'radio',
        stationId: targetStation.id,
      });
      const shareTitle = `${targetStation.names[lang] || targetStation.names.ar} — ${RADIO_PAGE_TITLES[lang]}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast(t.copiedLink);
      } catch {
        // ignore
      }
      if (navigator.share) {
        try {
          await navigator.share({
            title: shareTitle,
            text: t.brandSubtitle,
            url: shareUrl,
          });
        } catch {
          // clipboard already copied
        }
      }
    },
    [playTarget, lang, t.brandSubtitle, t.copiedLink, showToast]
  );

  const activeTrackInfo: RadioActiveTrackInfo = useMemo(() => {
    const st = playTarget.station;
    return {
      id: st.id,
      title: st.names[lang] || st.names.ar,
      subtitle: st.subtitles[lang] || st.subtitles.ar,
      source: st.source,
      isLive: st.isLive,
      canFavorite: true,
      isFavorite: favorites.includes(st.id),
    };
  }, [playTarget, lang, favorites]);

  const categoryGroups: { id: Exclude<StationCategory, 'all'>; title: string }[] = [
    { id: 'official', title: t.groupOfficial },
    { id: 'adhan', title: t.groupAdhan },
    { id: 'adhkar', title: t.groupAdhkar },
    { id: 'tawasheeh', title: t.groupTawasheeh },
    { id: 'hadith', title: t.groupHadith },
    { id: 'tafsir', title: t.groupTafsir },
    { id: 'seerah', title: t.groupSeerah },
    { id: 'quran', title: t.groupQuran },
  ];

  const categoryOptions: { id: StationCategory; label: string }[] = [
    { id: 'all', label: t.allCategories },
    { id: 'official', label: t.catOfficial },
    { id: 'quran', label: t.catQuran },
    { id: 'adhan', label: t.catAdhan },
    { id: 'adhkar', label: t.catAdhkar },
    { id: 'tawasheeh', label: t.catTawasheeh },
    { id: 'hadith', label: t.catHadith },
    { id: 'tafsir', label: t.catTafsir },
    { id: 'seerah', label: t.catSeerah },
  ];

  const showGroupedByCategory =
    !showFavoritesOnly && category === 'all' && !searchQuery.trim();

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-24">
      {/* Compact Emerald Header Strip Matching Al-Zahid Encyclopedias */}
      <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            aria-label={lang === 'ar' ? 'الرئيسية' : 'Home'}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
          </button>
          <div className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/30 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            <Radio className="w-3.5 h-3.5" />
          </div>
          <h1 className="font-editorial text-sm sm:text-base font-bold text-[var(--zahed-ivory)] leading-tight truncate">
            {RADIO_PAGE_TITLES[lang]}
          </h1>
          <span className="hidden md:inline text-[11px] font-semibold text-[var(--zahed-gold)] tabular-nums shrink-0">
            ({ALL_STATIONS.length} {t.stationsCountLabel})
          </span>
        </div>

        <ShareDirectLinkButton
          route={{ view: 'radio' }}
          title={`${RADIO_PAGE_TITLES[lang]} — الزاهد`}
          description={t.brandSubtitle}
          compact
          variant="onDark"
        />
      </section>

      <PageBriefTipCard
        pageKey="islamic_radio"
        titleAr="الراديو الإسلامي المباشر والتسجيل والتفريغ"
        titleEn="Live Islamic Radio, Recording & Captions"
        bodyAr="استمع لأكثر من ٨٩ إذاعة قرآنية وإسلامية على مدار الساعة، ويمكنك تسجيل البث بصيغة MP3 أو تشغيل التفريغ النصي المباشر بدون ميكروفون."
        bodyEn="Stream 89+ Quran and Islamic stations 24/7, record MP3 directly from the stream, or enable mic-free live transcription."
      />

      {/* Prominent Live Player Stage with Direct MP3 Recording & Mic-Free Internal Stream Transcription */}
      <RadioLiveStage
        track={activeTrackInfo}
        isPlaying={isPlaying}
        isBuffering={isBuffering}
        hasError={hasError}
        isRecording={isRecording}
        recordingSec={recordingSec}
        liveMetaTitle={liveMetaTitle}
        liveMetaNext={liveMetaNext}
        captionsActive={captionsActive}
        captionsLoading={captionsLoading}
        captionHeader={captionHeader}
        captionText={captionText}
        captionError={captionError}
        lang={lang}
        t={t}
        dir={dir}
        totalStations={filteredStations.length}
        onTogglePlay={handleTogglePlay}
        onRetry={() => startPlayback(playTarget)}
        onPrev={() => handlePrevNext(-1)}
        onNext={() => handlePrevNext(1)}
        onToggleRecord={handleToggleRecord}
        onToggleCaptions={handleToggleCaptions}
        onToggleFavorite={() => toggleFavorite(playTarget.station.id)}
        onShare={() => handleShare()}
      />

      {/* Compact Filters Toolbar: Search + Origin (Egypt / Saudi) + Category + Favorites */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full h-10 ps-10 pe-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {(['all', 'egypt', 'saudi'] as OriginSchool[]).map((orig) => {
              const active = origin === orig;
              const label =
                orig === 'all'
                  ? t.originAll
                  : orig === 'egypt'
                    ? t.originEgypt
                    : t.originSaudi;
              return (
                <button
                  key={orig}
                  type="button"
                  onClick={() => setOrigin(orig)}
                  className={`h-10 px-3 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setShowFavoritesOnly((v) => !v)}
              className={`h-10 px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                showFavoritesOnly
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 shrink-0" />
              <span className="tabular-nums">{favorites.length}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {categoryOptions.map((cat) => {
            const active = category === cat.id && !showFavoritesOnly;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setShowFavoritesOnly(false);
                  setCategory(cat.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Stations Grid / Category Sections / Empty States */}
      {showFavoritesOnly && favorites.length === 0 ? (
        <div className="py-14 px-4 text-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-3">
          <Bookmark className="w-8 h-8 mx-auto text-[var(--zahed-gold)]" />
          <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {t.noFavoritesTitle}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {t.noFavoritesDesc}
          </p>
          <button
            type="button"
            onClick={() => setShowFavoritesOnly(false)}
            className="mt-2 px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
          >
            {t.browseStations}
          </button>
        </div>
      ) : filteredStations.length === 0 ? (
        <div className="py-14 px-4 text-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-3">
          <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {t.noResultsTitle}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {t.noResultsDesc}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategory('all');
              setOrigin('all');
              setShowFavoritesOnly(false);
            }}
            className="mt-2 px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
          >
            {t.resetFilters}
          </button>
        </div>
      ) : showGroupedByCategory ? (
        <div className="space-y-7">
          {categoryGroups.map((group) => {
            const items = filteredStations.filter((st) => st.category === group.id);
            if (items.length === 0) return null;
            return (
              <section key={group.id} className="space-y-3">
                <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-2">
                  <h2 className="font-editorial text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {group.title}
                  </h2>
                  <span className="text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                    {items.length} {t.stationsCountLabel}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((station) => (
                    <RadioStationCard
                      key={station.id}
                      station={station}
                      lang={lang}
                      t={t}
                      isCurrent={playTarget.station.id === station.id}
                      isPlaying={isPlaying}
                      isBuffering={isBuffering}
                      isFavorite={favorites.includes(station.id)}
                      onSelect={handleSelectStation}
                      onToggleFavorite={toggleFavorite}
                      onShare={handleShare}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredStations.map((station) => (
            <RadioStationCard
              key={station.id}
              station={station}
              lang={lang}
              t={t}
              isCurrent={playTarget.station.id === station.id}
              isPlaying={isPlaying}
              isBuffering={isBuffering}
              isFavorite={favorites.includes(station.id)}
              onSelect={handleSelectStation}
              onToggleFavorite={toggleFavorite}
              onShare={handleShare}
            />
          ))}
        </section>
      )}

      {/* Toast Feedback */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold shadow-lg whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}

      {/* Floating Compact Player Dock */}
      <RadioPlayerDock
        track={activeTrackInfo}
        isPlaying={isPlaying}
        isBuffering={isBuffering}
        hasError={hasError}
        isRecording={isRecording}
        recordingSec={recordingSec}
        volume={volume}
        isMuted={isMuted}
        sleepRemainingSec={sleepRemainingSec}
        t={t}
        dir={dir}
        onTogglePlay={handleTogglePlay}
        onRetry={() => startPlayback(playTarget)}
        onPrev={() => handlePrevNext(-1)}
        onNext={() => handlePrevNext(1)}
        onToggleRecord={handleToggleRecord}
        onChangeVolume={(v) => {
          setVolume(v);
          if (v > 0 && isMuted) setIsMuted(false);
        }}
        onToggleMute={() => setIsMuted((m) => !m)}
        onToggleFavorite={() => toggleFavorite(playTarget.station.id)}
        onShare={() => handleShare()}
        onSetSleepTimer={(mins) => setSleepRemainingSec(mins === null ? null : mins * 60)}
      />

      {/* Persistent Audio Element */}
      <audio
        ref={audioRef}
        playsInline
        preload="none"
        className="hidden"
        onPlaying={() => {
          clearBufferTimeout();
          isSwitchingSourceRef.current = false;
          playbackStartedForAttemptRef.current = true;
          setIsPlaying(true);
          setIsBuffering(false);
          setHasError(false);
        }}
        onWaiting={() => {
          const audio = audioRef.current;
          if (audio && !audio.paused) setIsBuffering(true);
        }}
        onStalled={() => {
          const audio = audioRef.current;
          if (audio && !audio.paused && playbackStartedForAttemptRef.current) {
            setIsBuffering(true);
          }
        }}
        onPause={() => {
          if (isSwitchingSourceRef.current) return;
          clearBufferTimeout();
          setIsPlaying(false);
          setIsBuffering(false);
        }}
        onEnded={() => {
          clearBufferTimeout();
          isSwitchingSourceRef.current = false;
          setIsPlaying(false);
          setIsBuffering(false);
        }}
        onError={() => {
          clearBufferTimeout();
          advanceFallbackRef.current?.(attemptIdRef.current);
        }}
      />
    </div>
  );
};
