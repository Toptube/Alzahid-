import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Loader2,
  Palette,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getIbtihalStreamUrl,
  IBTIHALAT_TRACKS,
  MUNSHID_FILTERS,
  type IbtihalKind,
  type IbtihalTrack,
  type MunshidId,
} from '../../data/ibtihalatArchive';
import { matchesArabicNameSmart } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

const IBTIHAL_CACHE_NAME = 'zahed-ibtihalat-audio-v1';

function formatAudioSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const IbtihalatTawashihStudio: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [selectedMunshid, setSelectedMunshid] = useState<MunshidId>('all');
  const [selectedKind, setSelectedKind] = useState<'all' | IbtihalKind>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTrack, setActiveTrack] = useState<IbtihalTrack>(IBTIHALAT_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [cachedIds, setCachedIds] = useState<Set<string>>(new Set());
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const filteredTracks = useMemo(() => {
    return IBTIHALAT_TRACKS.filter((track) => {
      if (selectedMunshid !== 'all' && track.munshidId !== selectedMunshid) return false;
      if (selectedKind !== 'all' && track.kind !== selectedKind) return false;
      if (searchQuery.trim()) {
        return matchesArabicNameSmart(
          searchQuery,
          `${track.titleAr} ${track.titleEn} ${track.munshidAr} ${track.munshidEn} ${track.excerptAr}`
        );
      }
      return true;
    });
  }, [selectedMunshid, selectedKind, searchQuery]);

  // Check which tracks are already saved offline in Cache API
  useEffect(() => {
    let mounted = true;
    if (typeof window === 'undefined' || !('caches' in window)) return;
    caches
      .open(IBTIHAL_CACHE_NAME)
      .then((cache) => cache.keys())
      .then((keys) => {
        if (!mounted) return;
        const urlSet = new Set(keys.map((k) => k.url));
        const found = new Set<string>();
        for (const t of IBTIHALAT_TRACKS) {
          if (urlSet.has(getIbtihalStreamUrl(t))) found.add(t.id);
        }
        setCachedIds(found);
      })
      .catch(() => {
        // ignore cache errors
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Cleanup object URL on unmount
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const resolveTrackSrc = async (track: IbtihalTrack): Promise<string> => {
    const streamUrl = getIbtihalStreamUrl(track);
    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        const cache = await caches.open(IBTIHAL_CACHE_NAME);
        const match = await cache.match(streamUrl);
        if (match) {
          const blob = await match.blob();
          if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
          const objUrl = URL.createObjectURL(blob);
          objectUrlRef.current = objUrl;
          return objUrl;
        }
      } catch {
        // fallback to live stream
      }
    }
    return streamUrl;
  };

  const playTrack = async (track: IbtihalTrack) => {
    setActiveTrack(track);
    setAudioError(null);
    setIsLoadingAudio(true);
    setCurrentTime(0);

    const el = audioRef.current;
    if (!el) return;

    try {
      const src = await resolveTrackSrc(track);
      el.src = src;
      el.load();
      await el.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError(
        isAr
          ? 'تعذّر بدء الصوت الآن — جرّب الضغط على تشغيل مجدداً أو تحقق من الاتصال.'
          : 'Unable to start playback right now — tap Play again or check your connection.'
      );
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const togglePlayPause = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }
    if (!el.src) {
      await playTrack(activeTrack);
      return;
    }
    try {
      await el.play();
      setIsPlaying(true);
      setAudioError(null);
    } catch {
      await playTrack(activeTrack);
    }
  };

  const playStep = (delta: number) => {
    const list = filteredTracks.length > 0 ? filteredTracks : IBTIHALAT_TRACKS;
    const idx = list.findIndex((t) => t.id === activeTrack.id);
    const nextIdx = idx < 0 ? 0 : (idx + delta + list.length) % list.length;
    void playTrack(list[nextIdx]);
  };

  const handleDownloadOffline = async (track: IbtihalTrack, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === 'undefined' || !('caches' in window)) return;
    setDownloadingId(track.id);
    try {
      const url = getIbtihalStreamUrl(track);
      const res = await fetch(url);
      if (!res.ok) throw new Error('Download failed');
      const cache = await caches.open(IBTIHAL_CACHE_NAME);
      await cache.put(url, res);
      setCachedIds((prev) => new Set(prev).add(track.id));
    } catch {
      setAudioError(
        isAr
          ? 'تعذّر الحفظ بدون إنترنت الآن، حاول مرة أخرى.'
          : 'Offline save failed right now. Please try again.'
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDesignCard = (track: IbtihalTrack) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'من روائع الابتهالات والتواشيح' : 'Classic Spiritual Ibtihal',
        mainText: track.excerptAr,
        source: `${track.munshidAr} — ${track.titleAr}`,
        isQuranText: false,
      },
      navigate
    );
  };

  const kindLabel = (kind: IbtihalKind) => {
    if (kind === 'ibtihal') return isAr ? 'ابتهال' : 'Ibtihal';
    if (kind === 'tawshih') return isAr ? 'تواشيح' : 'Tawshih';
    return isAr ? 'تلاوة إذاعية نادرة' : 'Rare Radio';
  };

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime || 0);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration || 0);
        }}
        onEnded={() => {
          setIsPlaying(false);
          playStep(1);
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setIsLoadingAudio(false);
          setIsPlaying(false);
        }}
      />

      {/* Active Now-Playing Sanctuary Card */}
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
              {isAr ? activeTrack.munshidAr : activeTrack.munshidEn} · {kindLabel(activeTrack.kind)}
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
              {isAr ? activeTrack.titleAr : activeTrack.titleEn}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed">
              «{activeTrack.excerptAr}»
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleDesignCard(activeTrack)}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start"
          >
            <Palette className="w-3.5 h-3.5" />
            <span>{isAr ? 'صمّم كبطاقة' : 'Design Card'}</span>
          </button>
        </div>

        {/* Scrubber & Clean Icon Transport */}
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={Math.min(currentTime, duration || 100)}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (audioRef.current) {
                audioRef.current.currentTime = val;
              }
              setCurrentTime(val);
            }}
            aria-label={isAr ? 'شريط التقديم' : 'Seek audio'}
            className="w-full accent-[var(--zahed-gold)] cursor-pointer"
          />
          <div className="flex items-center justify-between text-[11px] text-[var(--zahed-ivory)]/75 tabular-nums">
            <span>{formatAudioSeconds(currentTime)}</span>
            <span>{duration > 0 ? formatAudioSeconds(duration) : activeTrack.duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => playStep(-1)}
            aria-label={isAr ? 'السابق' : 'Previous'}
            title={isAr ? 'السابق' : 'Previous'}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => void togglePlayPause()}
            aria-label={isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : isAr ? 'تشغيل' : 'Play'}
            className="w-12 h-12 rounded-2xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 inline-flex items-center justify-center shadow-lg cursor-pointer"
          >
            {isLoadingAudio ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => playStep(1)}
            aria-label={isAr ? 'التالي' : 'Next'}
            title={isAr ? 'التالي' : 'Next'}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
        </div>

        {audioError && (
          <p className="text-center text-xs text-amber-300 font-medium">{audioError}</p>
        )}
      </div>

      {/* Compact Dropdown Filter Row & Playlist */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث في الابتهالات والتواشيح (مولاي، النقشبندي، طوبار، عمران، الفشني)...'
                  : 'Search Ibtihalat & Tawashih...'
              }
              className="w-full h-10 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select
              value={selectedMunshid}
              onChange={(e) => setSelectedMunshid(e.target.value as MunshidId)}
              aria-label={isAr ? 'المبتهل' : 'Munshid'}
              className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
            >
              {MUNSHID_FILTERS.map((m) => (
                <option key={m.id} value={m.id}>
                  {isAr ? m.ar : m.en}
                </option>
              ))}
            </select>

            <select
              value={selectedKind}
              onChange={(e) => setSelectedKind(e.target.value as 'all' | IbtihalKind)}
              aria-label={isAr ? 'النوع' : 'Category'}
              className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
            >
              <option value="all">
                {isAr ? `الكل (${IBTIHALAT_TRACKS.length})` : `All (${IBTIHALAT_TRACKS.length})`}
              </option>
              <option value="ibtihal">{isAr ? 'ابتهالات دينية' : 'Ibtihalat'}</option>
              <option value="tawshih">{isAr ? 'تواشيح وقصائد' : 'Tawashih'}</option>
              <option value="rare_radio">
                {isAr ? 'تلاوات إذاعية نادرة' : 'Rare Radio Recitations'}
              </option>
            </select>
          </div>
        </div>

        {/* Clean Playlist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pe-1">
          {filteredTracks.map((track) => {
            const isCurrent = track.id === activeTrack.id;
            const isCached = cachedIds.has(track.id);
            const isDownloading = downloadingId === track.id;

            return (
              <div
                key={track.id}
                onClick={() => void playTrack(track)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    void playTrack(track);
                  }
                }}
                className={`p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  isCurrent
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold)] text-[var(--text-primary)]'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-sm font-bold truncate">
                    {isAr ? track.titleAr : track.titleEn}
                  </div>
                  <div
                    className={`text-[11px] truncate ${
                      isCurrent ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? track.munshidAr : track.munshidEn} · {track.duration}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => void handleDownloadOffline(track, e)}
                    aria-label={isCached ? (isAr ? 'تم الحفظ أوفلاين ✓' : 'Saved ✓') : isAr ? 'حفظ بدون إنترنت' : 'Save offline'}
                    title={isCached ? (isAr ? 'تم الحفظ أوفلاين ✓' : 'Saved ✓') : isAr ? 'حفظ بدون إنترنت' : 'Save offline'}
                    className={`h-8 px-2 rounded-lg inline-flex items-center justify-center gap-1 text-[10px] font-bold cursor-pointer transition-all duration-200 ${
                      isCached
                        ? 'bg-emerald-600 text-white border border-emerald-500 shadow-sm'
                        : isCurrent
                          ? 'bg-white/15 text-[var(--zahed-ivory)] hover:bg-white/25'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isDownloading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : isCached ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{isAr ? 'تم الحفظ' : 'Saved'}</span>
                      </>
                    ) : (
                      <Download className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <span
                    className={`w-8 h-8 rounded-lg inline-flex items-center justify-center ${
                      isCurrent
                        ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : 'bg-[var(--zahed-petrol)]/10 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    }`}
                  >
                    {isCurrent && isPlaying ? (
                      <Volume2 className="w-4 h-4" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
