import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Car,
  CheckCircle2,
  Download,
  Loader2,
  Moon,
  Palette,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Star,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getIbtihalStreamUrl,
  IBTIHALAT_TRACKS,
  MUNSHID_FILTERS,
  type IbtihalKind,
  type IbtihalTrack,
  type MunshidId,
} from '../../data/ibtihalatArchive';
import { matchesArabicNameSmart } from '../../lib/arabicSearch';
import { isAutoCacheAudioEnabled } from '../../lib/audioAutoCacheService';
import {
  loadAudioPlaylist,
  toggleAudioPlaylistItem,
} from '../../lib/audioPlaylistService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { DrivingAudioModeModal } from './DrivingAudioModeModal';

const IBTIHAL_CACHE_NAME = 'zahed-ibtihalat-audio-v1';

const CATEGORY_TABS: Record<
  AppLocale,
  {
    all: string;
    ramadan: string;
    jibril: string;
    khatm: string;
    tawshih: string;
    autoSavedHint: string;
  }
> = {
  ar: {
    all: 'الكل',
    ramadan: '٣٠ ليالي رمضان',
    jibril: 'أدعية محمد جبريل',
    khatm: 'ختم القرآن',
    tawshih: 'تواشيح وابتهالات',
    autoSavedHint: 'يُحفظ تلقائياً أوفلاين عند الاستماع',
  },
  en: {
    all: 'All',
    ramadan: '30 Ramadan Nights',
    jibril: 'Muhammad Jibril Duas',
    khatm: 'Khatm al-Quran',
    tawshih: 'Tawashih & Ibtihalat',
    autoSavedHint: 'Auto-saves offline as you listen',
  },
  es: {
    all: 'Todos',
    ramadan: '30 Noches Ramadán',
    jibril: 'Duas M. Jibril',
    khatm: 'Khatm del Corán',
    tawshih: 'Tawashih e Ibtihalat',
    autoSavedHint: 'Se guarda automáticamente sin conexión',
  },
  fr: {
    all: 'Tout',
    ramadan: '30 Nuits Ramadan',
    jibril: 'Douas M. Jibril',
    khatm: 'Khatm al-Quran',
    tawshih: 'Tawashih',
    autoSavedHint: 'Enregistrement hors ligne auto',
  },
  nl: {
    all: 'Alles',
    ramadan: '30 Ramadannachten',
    jibril: 'M. Jibril Smeekbeden',
    khatm: 'Khatm al-Quran',
    tawshih: 'Tawashih',
    autoSavedHint: 'Automatisch offline opgeslagen',
  },
  de: {
    all: 'Alle',
    ramadan: '30 Ramadan-Nächte',
    jibril: 'M. Jibril Bittgebete',
    khatm: 'Khatm al-Quran',
    tawshih: 'Tawashih',
    autoSavedHint: 'Speichert automatisch offline',
  },
  tr: {
    all: 'Tümü',
    ramadan: '30 Ramazan Gecesi',
    jibril: 'M. Cibril Duaları',
    khatm: 'Hatim Duaları',
    tawshih: 'İbtihal & Tevşih',
    autoSavedHint: 'Dinlerken otomatik kaydedilir',
  },
  id: {
    all: 'Semua',
    ramadan: '30 Malam Ramadan',
    jibril: 'Doa M. Jibril',
    khatm: 'Doa Khatam',
    tawshih: 'Ibtihal & Tawashih',
    autoSavedHint: 'Tersimpan otomatis saat diputar',
  },
  it: {
    all: 'Tutti',
    ramadan: '30 Notti Ramadan',
    jibril: 'Dua M. Jibril',
    khatm: 'Khatm al-Quran',
    tawshih: 'Tawashih',
    autoSavedHint: 'Salvataggio offline automatico',
  },
};

function formatAudioSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const IbtihalatTawashihStudio: React.FC = () => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const labels = CATEGORY_TABS[locale] || CATEGORY_TABS.en;

  const [selectedMunshid, setSelectedMunshid] = useState<MunshidId>('all');
  const [selectedKind, setSelectedKind] = useState<'all' | IbtihalKind | 'tawshih_group'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTrack, setActiveTrack] = useState<IbtihalTrack>(IBTIHALAT_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [cachedIds, setCachedIds] = useState<Set<string>>(new Set());
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [playlistIds, setPlaylistIds] = useState<Set<string>>(
    () => new Set(loadAudioPlaylist().map((i) => i.id))
  );
  const [drivingOpen, setDrivingOpen] = useState(false);
  const [drivingSource, setDrivingSource] = useState<'playlist' | 'concerts' | 'ibtihalat'>('ibtihalat');

  useEffect(() => {
    const sync = () => setPlaylistIds(new Set(loadAudioPlaylist().map((i) => i.id)));
    window.addEventListener('zahed:playlist-updated', sync);
    return () => window.removeEventListener('zahed:playlist-updated', sync);
  }, []);

  const handleTogglePlaylist = (track: IbtihalTrack, e: React.MouseEvent) => {
    e.stopPropagation();
    const res = toggleAudioPlaylistItem({
      id: track.id,
      kind: track.kind === 'jibril_dua' || track.kind === 'khatm_dua' ? 'dua' : 'ibtihal',
      titleAr: track.titleAr,
      titleEn: track.titleEn,
      artistAr: track.munshidAr,
      artistEn: track.munshidEn,
      url: getIbtihalStreamUrl(track),
      duration: track.duration,
    });
    setPlaylistIds(new Set(res.items.map((i) => i.id)));
  };

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const filteredTracks = useMemo(() => {
    const list = IBTIHALAT_TRACKS.filter((track) => {
      if (selectedMunshid !== 'all' && track.munshidId !== selectedMunshid) return false;
      if (selectedKind === 'tawshih_group') {
        if (track.kind !== 'tawshih' && track.kind !== 'ibtihal' && track.kind !== 'rare_radio') {
          return false;
        }
      } else if (selectedKind !== 'all' && track.kind !== selectedKind) {
        return false;
      }
      if (searchQuery.trim()) {
        return matchesArabicNameSmart(
          searchQuery,
          `${track.titleAr} ${track.titleEn} ${track.munshidAr} ${track.munshidEn} ${track.excerptAr}`
        );
      }
      return true;
    });
    if (selectedKind === 'ramadan') {
      return [...list].sort((a, b) => (a.ramadanNight || 99) - (b.ramadanNight || 99));
    }
    return list;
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

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const cacheTrackSilently = async (track: IbtihalTrack) => {
    if (typeof window === 'undefined' || !('caches' in window)) return;
    if (!isAutoCacheAudioEnabled()) return;
    if (cachedIds.has(track.id)) return;
    try {
      const url = getIbtihalStreamUrl(track);
      const cache = await caches.open(IBTIHAL_CACHE_NAME);
      const existing = await cache.match(url);
      if (existing) {
        setCachedIds((prev) => new Set(prev).add(track.id));
        return;
      }
      const res = await fetch(url);
      if (!res.ok) return;
      await cache.put(url, res);
      setCachedIds((prev) => new Set(prev).add(track.id));
    } catch {
      // silent best-effort background save
    }
  };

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
      // Automatically cache on listen if user has auto-save audio enabled in Profile
      void cacheTrackSilently(track);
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
        kicker: isAr ? 'من روائع الابتهالات والأدعية الخاشعة' : 'Classic Spiritual Ibtihal & Dua',
        mainText: track.excerptAr,
        source: `${track.munshidAr} — ${track.titleAr}`,
        isQuranText: false,
      },
      navigate
    );
  };

  const kindLabel = (kind: IbtihalKind) => {
    if (kind === 'ramadan') return labels.ramadan;
    if (kind === 'jibril_dua') return labels.jibril;
    if (kind === 'khatm_dua') return labels.khatm;
    if (kind === 'tawshih') return isAr ? 'تواشيح' : 'Tawshih';
    if (kind === 'rare_radio') return isAr ? 'تلاوة إذاعية نادرة' : 'Rare Radio';
    return isAr ? 'ابتهال' : 'Ibtihal';
  };

  const ramadanCount = IBTIHALAT_TRACKS.filter((t) => t.kind === 'ramadan').length;
  const jibrilCount = IBTIHALAT_TRACKS.filter((t) => t.kind === 'jibril_dua').length;
  const khatmCount = IBTIHALAT_TRACKS.filter((t) => t.kind === 'khatm_dua').length;

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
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
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="text-[11px] font-bold text-[var(--zahed-gold)] flex flex-wrap items-center gap-1.5">
              <span>{isAr ? activeTrack.munshidAr : activeTrack.munshidEn}</span>
              <span>·</span>
              <span>{kindLabel(activeTrack.kind)}</span>
            </div>
            <h2 className="font-editorial text-lg sm:text-2xl font-bold leading-snug">
              {isAr ? activeTrack.titleAr : activeTrack.titleEn}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed">
              «{activeTrack.excerptAr}»
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0 self-start">
            <button
              type="button"
              onClick={() => {
                audioRef.current?.pause();
                setDrivingSource('ibtihalat');
                setDrivingOpen(true);
              }}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--zahed-gold)]/70 bg-white/12 hover:bg-white/20 text-[var(--zahed-gold)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Car className="w-3.5 h-3.5" />
              <span>{isAr ? 'وضع السيارة' : 'Driving Mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioRef.current?.pause();
                setDrivingSource(playlistIds.size > 0 ? 'playlist' : 'ibtihalat');
                setDrivingOpen(true);
              }}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Star className="w-3.5 h-3.5 fill-current text-[var(--zahed-gold)]" />
              <span>{isAr ? `قائمتي (${playlistIds.size})` : `Playlist (${playlistIds.size})`}</span>
            </button>

            <button
              type="button"
              onClick={() => handleDesignCard(activeTrack)}
              className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{isAr ? 'بطاقة' : 'Card'}</span>
            </button>
          </div>
        </div>

        {/* Scrubber & Transport */}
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
            <span className="inline-flex items-center gap-1 text-[var(--zahed-gold)]/90">
              <Moon className="w-3 h-3" />
              <span>{labels.autoSavedHint}</span>
            </span>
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

      {/* Category Switcher + Search + Playlist */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all' as const, label: `${labels.all} (${IBTIHALAT_TRACKS.length})` },
            { id: 'ramadan' as const, label: `${labels.ramadan} (${ramadanCount})` },
            { id: 'jibril_dua' as const, label: `${labels.jibril} (${jibrilCount})` },
            { id: 'khatm_dua' as const, label: `${labels.khatm} (${khatmCount})` },
            { id: 'tawshih_group' as const, label: labels.tawshih },
          ].map((cat) => {
            const active = selectedKind === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedKind(cat.id);
                  if (cat.id === 'jibril_dua') setSelectedMunshid('all');
                  if (cat.id === 'khatm_dua') setSelectedMunshid('all');
                }}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث في ٣٠ ليالي رمضان، محمد جبريل، ختم القرآن، النقشبندي، طوبار...'
                  : 'Search Ramadan nights, Muhammad Jibril, Khatm Duas, Naqshabandi...'
              }
              className="w-full h-10 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <select
            value={selectedMunshid}
            onChange={(e) => setSelectedMunshid(e.target.value as MunshidId)}
            aria-label={isAr ? 'المبتهل أو القارئ' : 'Master / Reciter'}
            className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)]"
          >
            {MUNSHID_FILTERS.map((m) => (
              <option key={m.id} value={m.id}>
                {isAr ? m.ar : m.en}
              </option>
            ))}
          </select>
        </div>

        {/* Clean Playlist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[500px] overflow-y-auto pe-1">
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
                  <div className="text-sm font-bold leading-snug">
                    {isAr ? track.titleAr : track.titleEn}
                  </div>
                  <div
                    className={`text-[11px] leading-snug ${
                      isCurrent ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? track.munshidAr : track.munshidEn} · {track.duration}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => handleTogglePlaylist(track, e)}
                    aria-label={isAr ? 'أضف لقائمتي المفضّلة' : 'Add to My Playlist'}
                    title={isAr ? 'أضف لقائمتي المفضّلة' : 'Add to My Playlist'}
                    className={`w-8 h-8 rounded-lg inline-flex items-center justify-center cursor-pointer transition-colors ${
                      playlistIds.has(track.id)
                        ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : isCurrent
                          ? 'bg-white/15 text-white/80 hover:bg-white/25'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--zahed-gold)]'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${playlistIds.has(track.id) ? 'fill-current' : ''}`} />
                  </button>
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
                        <span className="hidden sm:inline">{isAr ? 'محفوظ' : 'Saved'}</span>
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
      <DrivingAudioModeModal
        open={drivingOpen}
        initialSource={drivingSource}
        onClose={() => setDrivingOpen(false)}
      />
    </section>
  );
};
