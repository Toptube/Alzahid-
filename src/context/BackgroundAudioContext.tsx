import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AUDIO_CONFLICT_EVENT,
  notifyExternalAudioStarted,
} from '../lib/offlineSpeechService';
import {
  claimExclusiveAudio,
  releaseAudioOwner,
} from '../lib/globalAudioCoordinator';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { isDataSaverEnabled } from '../lib/dataSaverService';
import { scheduleUnifiedPrefsNativeSync } from '../lib/unifiedPrefsMap';
import {
  addNativeMediaCommandListener,
  ensureNativeBatteryExemptionOnce,
  isNativeAndroidApk,
  setNativeBackgroundAudioService,
} from '../lib/nativeAndroidAdhanBridge';

export interface BackgroundQuranTrack {
  surahNumber: number;
  reciterNameAr: string;
  reciterNameEn: string;
  /** Ordered list of base URLs (without 001.mp3) so next/prev Surah auto-advance uses the exact same reciter */
  baseServers: string[];
  /** Optional explicit Surah list recorded by this reciter (e.g., partial MP3Quran reciters) */
  availableSurahs?: number[];
}

export interface BackgroundRadioTrack {
  stationId: string;
  nameAr: string;
  nameEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  streamUrls: string[];
  isLive?: boolean;
  /** Called automatically when a non-live track finishes (Rare Recitations / Adhkar auto-advance) */
  onTrackEnded?: () => void;
  /** Optional OS MediaSession next/prev track handlers */
  onNextTrack?: () => void;
  onPrevTrack?: () => void;
}

export type SleepTimerMode = 'off' | '15' | '30' | '45' | '60' | 'end_of_surah';
export type QuranRepeatMode = 'continuous' | 'repeat_surah';

interface BackgroundAudioContextValue {
  track: BackgroundQuranTrack | null;
  radioTrack: BackgroundRadioTrack | null;
  isPlaying: boolean;
  isLoading: boolean;
  autoContinue: boolean;
  repeatMode: QuranRepeatMode;
  currentTime: number;
  duration: number;
  errorMsg: string | null;
  sleepTimerMode: SleepTimerMode;
  sleepRemainingSec: number | null;
  setSleepTimer: (mode: SleepTimerMode) => void;
  setAutoContinue: (next: boolean) => void;
  setRepeatMode: (mode: QuranRepeatMode) => void;
  toggleRepeatMode: () => void;
  startTrack: (track: BackgroundQuranTrack) => void;
  startRadioTrack: (radio: BackgroundRadioTrack) => void;
  togglePlayPause: () => void;
  playNextSurah: () => void;
  playPrevSurah: () => void;
  seekTo: (seconds: number) => void;
  stopAndClose: () => void;
}

const BackgroundAudioContext = createContext<BackgroundAudioContextValue | null>(null);

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

function normalizeServerBase(url: string): string {
  return url.endsWith('/') ? url : `${url}/`;
}

function buildCandidatesForSurah(track: BackgroundQuranTrack): string[] {
  const file = `${pad3(track.surahNumber)}.mp3`;
  const list: string[] = [];
  for (const base of track.baseServers) {
    if (!base) continue;
    const clean = normalizeServerBase(base);
    list.push(`${clean}${file}`);
  }
  // Reliable Al-Husary fallback so background recitation never dies silently
  list.push(`https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/${file}`);
  return Array.from(new Set(list));
}

function buildCandidatesForRadio(radio: BackgroundRadioTrack): string[] {
  const list: string[] = [];
  const canUseProxy =
    typeof window !== 'undefined' && !window.location.hostname.endsWith('github.io');
  for (const raw of radio.streamUrls) {
    const clean = raw?.trim();
    if (!clean) continue;
    list.push(clean);
    if (canUseProxy && /^https?:\/\//i.test(clean)) {
      list.push(`/api/stream-proxy?url=${encodeURIComponent(clean)}`);
    }
  }
  return Array.from(new Set(list));
}

export const BackgroundAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [track, setTrack] = useState<BackgroundQuranTrack | null>(null);
  const [radioTrack, setRadioTrack] = useState<BackgroundRadioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [autoContinue, setAutoContinue] = useState(true);
  const [repeatMode, setRepeatModeState] = useState<QuranRepeatMode>('continuous');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sleepTimerMode, setSleepTimerMode] = useState<SleepTimerMode>('off');
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);

  const trackRef = useRef<BackgroundQuranTrack | null>(null);
  const radioTrackRef = useRef<BackgroundRadioTrack | null>(null);
  const autoContinueRef = useRef<boolean>(true);
  const repeatModeRef = useRef<QuranRepeatMode>('continuous');
  const sleepModeRef = useRef<SleepTimerMode>('off');
  const candidatesRef = useRef<string[]>([]);
  const candidateIdxRef = useRef<number>(0);
  const nativeStopTimerRef = useRef<number | null>(null);

  const syncNativeBgAudio = useCallback(
    (active: boolean, meta?: { title?: string; body?: string }) => {
      if (!isNativeAndroidApk()) return;
      if (nativeStopTimerRef.current !== null) {
        window.clearTimeout(nativeStopTimerRef.current);
        nativeStopTimerRef.current = null;
      }
      if (active) {
        let resolvedMeta = meta;
        if (!resolvedMeta) {
          if (trackRef.current) {
            const s = QURAN_SURAHS.find((x) => x.number === trackRef.current?.surahNumber);
            resolvedMeta = {
              title: s ? `سورة ${s.nameAr}` : 'القرآن الكريم — موسوعة الزاهد',
              body: trackRef.current.reciterNameAr,
            };
          } else if (radioTrackRef.current) {
            resolvedMeta = {
              title: radioTrackRef.current.nameAr,
              body: radioTrackRef.current.subtitleAr || 'راديو الزاهد الإسلامي',
            };
          }
        }
        void setNativeBackgroundAudioService(true, resolvedMeta);
        void ensureNativeBatteryExemptionOnce();
      } else {
        // Short debounce avoids tearing down FGS/WakeLock during Surah-to-Surah auto-advance
        nativeStopTimerRef.current = window.setTimeout(() => {
          nativeStopTimerRef.current = null;
          const el = audioRef.current;
          if (!el || el.paused) {
            void setNativeBackgroundAudioService(false);
          }
        }, 650);
      }
    },
    []
  );

  useEffect(() => {
    trackRef.current = track;
    if (track?.surahNumber) {
      scheduleUnifiedPrefsNativeSync({ mushafSurah: track.surahNumber });
    }
  }, [track]);

  useEffect(() => {
    radioTrackRef.current = radioTrack;
    if (radioTrack?.stationId) {
      scheduleUnifiedPrefsNativeSync({ radioStationId: radioTrack.stationId });
    }
  }, [radioTrack]);

  useEffect(() => {
    autoContinueRef.current = autoContinue;
  }, [autoContinue]);

  const setRepeatMode = useCallback((mode: QuranRepeatMode) => {
    setRepeatModeState(mode);
    repeatModeRef.current = mode;
  }, []);

  const toggleRepeatMode = useCallback(() => {
    setRepeatModeState((prev) => {
      const next: QuranRepeatMode = prev === 'repeat_surah' ? 'continuous' : 'repeat_surah';
      repeatModeRef.current = next;
      return next;
    });
  }, []);

  useEffect(() => {
    sleepModeRef.current = sleepTimerMode;
  }, [sleepTimerMode]);

  const setSleepTimer = useCallback((mode: SleepTimerMode) => {
    setSleepTimerMode(mode);
    sleepModeRef.current = mode;
    if (audioRef.current) {
      audioRef.current.volume = 1;
    }
    if (mode === 'off' || mode === 'end_of_surah') {
      setSleepRemainingSec(null);
    } else {
      setSleepRemainingSec(Number(mode) * 60);
    }
  }, []);

  // Countdown tick & gentle 10-second fade-out before pausing for Sleep Timer
  useEffect(() => {
    if (sleepRemainingSec === null) return;
    if (sleepRemainingSec <= 0) {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.volume = 1;
      }
      setIsPlaying(false);
      setSleepTimerMode('off');
      sleepModeRef.current = 'off';
      setSleepRemainingSec(null);
      return;
    }

    const timer = window.setTimeout(() => {
      const nextSec = Math.max(0, sleepRemainingSec - 1);
      const audio = audioRef.current;
      if (audio && nextSec <= 10 && nextSec > 0) {
        // Gentle linear fade-out over the last 10 seconds
        audio.volume = Math.max(0.05, nextSec / 10);
      }
      setSleepRemainingSec(nextSec);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [sleepRemainingSec]);

  const loadAndPlayTrack = useCallback(async (nextTrack: BackgroundQuranTrack) => {
    const audio = audioRef.current;
    if (!audio) return;

    setRadioTrack(null);
    radioTrackRef.current = null;
    setTrack(nextTrack);
    trackRef.current = nextTrack;
    setErrorMsg(null);
    setIsLoading(true);
    setCurrentTime(0);
    setDuration(0);

    const candidates = buildCandidatesForSurah(nextTrack);
    candidatesRef.current = candidates;
    candidateIdxRef.current = 0;

    const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
    let srcToPlay = candidates[0];
    let matchedUrl = candidates[0];

    if (isOffline) {
      const { getCachedAudioObjectUrl } = await import('../lib/quranOfflineService');
      let cachedBlob: string | null = null;
      for (const candidateUrl of candidates) {
        const hit = await getCachedAudioObjectUrl(candidateUrl);
        if (hit) {
          cachedBlob = hit;
          matchedUrl = candidateUrl;
          break;
        }
      }
      if (!cachedBlob) {
        setIsPlaying(false);
        setIsLoading(false);
        setErrorMsg(
          'هذه السورة غير محفوظة أوفلاين بعد — شغّلها مرة واحدة أثناء الاتصال أو حمّلها للاستماع بدون إنترنت.'
        );
        return;
      }
      srcToPlay = cachedBlob;
    }

    audio.src = srcToPlay;
    audio.load();

    try {
      await audio.play();
      setIsPlaying(true);
      setIsLoading(false);
      const sMeta = QURAN_SURAHS.find((s) => s.number === nextTrack.surahNumber);
      syncNativeBgAudio(true, {
        title: sMeta ? `سورة ${sMeta.nameAr}` : 'القرآن الكريم — موسوعة الزاهد',
        body: nextTrack.reciterNameAr,
      });
      if (!isOffline && !isDataSaverEnabled()) {
        void import('../lib/quranOfflineService').then((m) =>
          m.cacheAudioUrlInBackground(matchedUrl)
        );
      }
    } catch {
      // Fallback to next candidate if primary fails (only when online)
      if (!isOffline && candidateIdxRef.current + 1 < candidates.length) {
        candidateIdxRef.current += 1;
        const fallbackUrl = candidates[candidateIdxRef.current];
        audio.src = fallbackUrl;
        audio.load();
        try {
          await audio.play();
          setIsPlaying(true);
          setIsLoading(false);
          const sMeta = QURAN_SURAHS.find((s) => s.number === nextTrack.surahNumber);
          syncNativeBgAudio(true, {
            title: sMeta ? `سورة ${sMeta.nameAr}` : 'القرآن الكريم — موسوعة الزاهد',
            body: nextTrack.reciterNameAr,
          });
          return;
        } catch {
          // ignore
        }
      }
      setIsPlaying(false);
      setIsLoading(false);
      syncNativeBgAudio(false);
    }
  }, [syncNativeBgAudio]);

  const loadAndPlayRadio = useCallback(async (nextRadio: BackgroundRadioTrack) => {
    const audio = audioRef.current;
    if (!audio) return;

    setTrack(null);
    trackRef.current = null;
    setRadioTrack(nextRadio);
    radioTrackRef.current = nextRadio;
    setErrorMsg(null);
    setIsLoading(true);
    setCurrentTime(0);
    setDuration(0);

    const candidates = buildCandidatesForRadio(nextRadio);
    candidatesRef.current = candidates;
    candidateIdxRef.current = 0;

    if (candidates.length === 0) {
      setIsPlaying(false);
      setIsLoading(false);
      setErrorMsg('رابط البث غير متوفر حالياً.');
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsPlaying(false);
      setIsLoading(false);
      setErrorMsg('البث المباشر يتطلب اتصالاً بالإنترنت.');
      return;
    }

    audio.src = candidates[0];
    audio.load();
    try {
      await audio.play();
      setIsPlaying(true);
      setIsLoading(false);
      syncNativeBgAudio(true, {
        title: nextRadio.nameAr,
        body: nextRadio.subtitleAr || 'إذاعة القرآن المباشرة · الزاهد',
      });
    } catch {
      if (candidateIdxRef.current + 1 < candidates.length) {
        candidateIdxRef.current += 1;
        audio.src = candidates[candidateIdxRef.current];
        audio.load();
        try {
          await audio.play();
          setIsPlaying(true);
          setIsLoading(false);
          syncNativeBgAudio(true, {
            title: nextRadio.nameAr,
            body: nextRadio.subtitleAr || 'إذاعة القرآن المباشرة · الزاهد',
          });
          return;
        } catch {
          // ignore
        }
      }
      setIsPlaying(false);
      setIsLoading(false);
      syncNativeBgAudio(false);
    }
  }, [syncNativeBgAudio]);

  const stepSurah = useCallback(
    (delta: 1 | -1) => {
      const current = trackRef.current;
      if (!current) return;
      let nextNum = current.surahNumber + delta;
      if (current.availableSurahs && current.availableSurahs.length > 0) {
        const sorted = [...current.availableSurahs].sort((a, b) => a - b);
        const pos = sorted.indexOf(current.surahNumber);
        const nextPos = pos >= 0 ? (pos + delta + sorted.length) % sorted.length : 0;
        nextNum = sorted[nextPos];
      } else {
        if (nextNum > 114) nextNum = 1;
        if (nextNum < 1) nextNum = 114;
      }
      void loadAndPlayTrack({
        ...current,
        surahNumber: nextNum,
      });
    },
    [loadAndPlayTrack]
  );

  const playNextSurah = useCallback(() => stepSurah(1), [stepSurah]);
  const playPrevSurah = useCallback(() => stepSurah(-1), [stepSurah]);

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || (!trackRef.current && !radioTrackRef.current)) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setErrorMsg(null);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  const seekTo = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration || seconds, seconds));
    setCurrentTime(audio.currentTime);
  }, []);

  const stopAndClose = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.volume = 1;
      audio.removeAttribute('src');
      audio.load();
    }
    setTrack(null);
    trackRef.current = null;
    setRadioTrack(null);
    radioTrackRef.current = null;
    setIsPlaying(false);
    setIsLoading(false);
    setCurrentTime(0);
    setDuration(0);
    setErrorMsg(null);
    setSleepTimerMode('off');
    sleepModeRef.current = 'off';
    setSleepRemainingSec(null);
    syncNativeBgAudio(false);
    void import('../lib/quranOfflineService').then((m) =>
      m.updateQuranMediaSession({
        title: 'الزاهد | القرآن الكريم',
        artist: 'موسوعة الزاهد',
        album: 'المصحف الصوتي',
        playbackState: 'none',
      })
    );
  }, [syncNativeBgAudio]);

  // Keep OS Lock-Screen & Notification Center Media Session in sync!
  useEffect(() => {
    if (track) {
      const surahMeta = QURAN_SURAHS.find((s) => s.number === track.surahNumber) || QURAN_SURAHS[0];
      void import('../lib/quranOfflineService').then((m) =>
        m.updateQuranMediaSession({
          title: `سورة ${surahMeta.nameAr} — Surah ${surahMeta.nameEn}`,
          artist: track.reciterNameAr,
          album: 'المصحف الصوتي المتواصل · الزاهد',
          playbackState: isPlaying ? 'playing' : 'paused',
          onPlay: () => {
            const audio = audioRef.current;
            if (audio) {
              audio.play().then(() => setIsPlaying(true)).catch(() => {});
            }
          },
          onPause: () => {
            audioRef.current?.pause();
            setIsPlaying(false);
          },
          onStop: stopAndClose,
          onPreviousTrack: playPrevSurah,
          onNextTrack: playNextSurah,
        })
      );
      return;
    }
    if (radioTrack) {
      void import('../lib/quranOfflineService').then((m) =>
        m.updateQuranMediaSession({
          title: radioTrack.nameAr,
          artist: radioTrack.subtitleAr || 'إذاعة القرآن المباشرة · الزاهد',
          album: 'راديو الزاهد الإسلامي',
          playbackState: isPlaying ? 'playing' : 'paused',
          onPlay: () => {
            const audio = audioRef.current;
            if (audio) {
              audio.play().then(() => setIsPlaying(true)).catch(() => {});
            }
          },
          onPause: () => {
            audioRef.current?.pause();
            setIsPlaying(false);
          },
          onStop: stopAndClose,
          onPreviousTrack: radioTrack.onPrevTrack,
          onNextTrack: radioTrack.onNextTrack,
        })
      );
    }
  }, [track, radioTrack, isPlaying, playNextSurah, playPrevSurah, stopAndClose]);

  // Pause background audio automatically if ANY other audio starts (zero overlapping voices)
  useEffect(() => {
    const onAudioConflict = (ev: Event) => {
      const detail = (ev as CustomEvent<{ source?: string }>).detail;
      if (detail?.source && detail.source !== 'quran' && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
        releaseAudioOwner('bg-quran-audio');
      }
    };
    window.addEventListener(AUDIO_CONFLICT_EVENT, onAudioConflict);
    return () => window.removeEventListener(AUDIO_CONFLICT_EVENT, onAudioConflict);
  }, []);

  // Respond to Android Lock-Screen MediaStyle notification Play/Pause/Stop buttons
  useEffect(() => {
    if (!isNativeAndroidApk()) return;
    let cleanup: (() => void) | null = null;
    void addNativeMediaCommandListener((command) => {
      const audio = audioRef.current;
      if (!audio || (!trackRef.current && !radioTrackRef.current)) return;
      if (command === 'stop') {
        stopAndClose();
      } else if (command === 'pause') {
        if (!audio.paused) {
          audio.pause();
          setIsPlaying(false);
        }
      } else if (command === 'play') {
        if (audio.paused) {
          audio.play().then(() => setIsPlaying(true)).catch(() => {});
        }
      } else if (command === 'toggle') {
        togglePlayPause();
      }
    }).then((unsub) => {
      cleanup = unsub;
    });
    return () => {
      cleanup?.();
      if (nativeStopTimerRef.current !== null) {
        window.clearTimeout(nativeStopTimerRef.current);
        nativeStopTimerRef.current = null;
      }
    };
  }, [stopAndClose, togglePlayPause]);

  return (
    <BackgroundAudioContext.Provider
      value={{
        track,
        radioTrack,
        isPlaying,
        isLoading,
        autoContinue,
        repeatMode,
        currentTime,
        duration,
        errorMsg,
        sleepTimerMode,
        sleepRemainingSec,
        setSleepTimer,
        setAutoContinue,
        setRepeatMode,
        toggleRepeatMode,
        startTrack: (t) => void loadAndPlayTrack(t),
        startRadioTrack: (r) => void loadAndPlayRadio(r),
        togglePlayPause,
        playNextSurah,
        playPrevSurah,
        seekTo,
        stopAndClose,
      }}
    >
      {children}
      {/* Always-mounted background audio element so navigation & screen lock NEVER kill playback */}
      <audio
        ref={audioRef}
        data-zahed-bg-audio="true"
        playsInline
        preload="metadata"
        className="sr-only"
        onPlaying={() => {
          claimExclusiveAudio(
            'bg-quran-audio',
            () => {
              audioRef.current?.pause();
              setIsPlaying(false);
            },
            { keepAcrossRoutes: true, element: audioRef.current }
          );
          notifyExternalAudioStarted('quran');
          setIsPlaying(true);
          setIsLoading(false);
          setErrorMsg(null);
          syncNativeBgAudio(true);
        }}
        onPause={() => {
          setIsPlaying(false);
          releaseAudioOwner('bg-quran-audio');
          syncNativeBgAudio(false);
        }}
        onWaiting={() => setIsLoading(true)}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          setCurrentTime(el.currentTime || 0);
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        }}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        }}
        onEnded={() => {
          if (sleepModeRef.current === 'end_of_surah') {
            setIsPlaying(false);
            setSleepTimerMode('off');
            sleepModeRef.current = 'off';
            setSleepRemainingSec(null);
            if (audioRef.current) audioRef.current.volume = 1;
            return;
          }
          if (radioTrackRef.current && !radioTrackRef.current.isLive && radioTrackRef.current.onTrackEnded) {
            radioTrackRef.current.onTrackEnded();
            return;
          }
          if (trackRef.current && repeatModeRef.current === 'repeat_surah' && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
            return;
          }
          if (autoContinueRef.current && trackRef.current) {
            stepSurah(1);
          } else {
            setIsPlaying(false);
          }
        }}
        onError={() => {
          const candidates = candidatesRef.current;
          if (candidateIdxRef.current + 1 < candidates.length && audioRef.current) {
            candidateIdxRef.current += 1;
            const nextUrl = candidates[candidateIdxRef.current];
            audioRef.current.src = nextUrl;
            audioRef.current.load();
            audioRef.current.play().catch(() => {});
          } else {
            setIsPlaying(false);
            setIsLoading(false);
            setErrorMsg('تعذّر تحميل الصوت، جرّب السورة التالية أو قارئاً آخر.');
          }
        }}
      />
    </BackgroundAudioContext.Provider>
  );
};

export function useBackgroundAudio(): BackgroundAudioContextValue {
  const ctx = useContext(BackgroundAudioContext);
  if (!ctx) {
    throw new Error('useBackgroundAudio must be used inside BackgroundAudioProvider');
  }
  return ctx;
}
