import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Car,
  CheckCircle2,
  Download,
  Loader2,
  Moon,
  Palette,
  Pause,
  Play,
  Radio,
  Search,
  SkipBack,
  SkipForward,
  Star,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getRareConcertStreamUrl,
  RARE_CONCERT_TRACKS,
  RARE_MASTER_FILTERS,
  type RareConcertTrack,
  type RareMasterId,
} from '../../data/rareConcertsArchive';
import { matchesArabicNameSmart } from '../../lib/arabicSearch';
import { isAutoCacheAudioEnabled } from '../../lib/audioAutoCacheService';
import {
  loadAudioPlaylist,
  toggleAudioPlaylistItem,
} from '../../lib/audioPlaylistService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { DrivingAudioModeModal } from './DrivingAudioModeModal';

const RARE_CACHE_NAME = 'zahed-rare-concerts-v1';

const RARE_COPY: Record<
  AppLocale,
  {
    badge: string;
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    autoSaveNote: string;
    sleepTimer: string;
    sleepOff: string;
    designCard: string;
    saved: string;
    saveOffline: string;
    errorPlayback: string;
    countLabel: (n: number) => string;
  }
> = {
  ar: {
    badge: 'نوادر الحفلات والأسطوانات التاريخية · ١٩٣٠–١٩٩٩',
    heading: 'مكتبة التلاوات النادرة والحفلات الخارجية',
    subtitle: 'تسجيلات حية نادرة وأسطوانات الزمن الجميل لعباقرة التلاوة — منفصلة تماماً عن المصحف الإذاعي العادي.',
    searchPlaceholder: 'ابحث باسم الشيخ أو السورة أو المحفل (عبد الباسط، رفعت، مصطفى إسماعيل، شعيشع، نعينع)...',
    autoSaveNote: 'يُحفظ تلقائياً أوفلاين عند الاستماع',
    sleepTimer: 'مؤقت النوم',
    sleepOff: 'إيقاف',
    designCard: 'بطاقة',
    saved: 'محفوظ',
    saveOffline: 'حفظ بدون إنترنت',
    errorPlayback: 'تعذّر بدء التشغيل الآن — اضغط تشغيل مجدداً أو تحقق من الاتصال.',
    countLabel: (n) => `${n} تسجيلاً نادراً`,
  },
  en: {
    badge: 'Historic Rare Concerts & Vintage Records · 1930–1999',
    heading: 'Rare Live Recitations & Vintage Archive',
    subtitle: 'Authentic live concerts and vintage broadcasts of Egypt’s Golden-Age masters — separate from the standard Mushaf.',
    searchPlaceholder: 'Search by master, surah, or venue (Abdul Basit, Rifaat, Mustafa Ismail, Shuaisha)...',
    autoSaveNote: 'Auto-saves offline as you listen',
    sleepTimer: 'Sleep Timer',
    sleepOff: 'Off',
    designCard: 'Card',
    saved: 'Saved',
    saveOffline: 'Save offline',
    errorPlayback: 'Could not start playback right now — tap Play again or check your connection.',
    countLabel: (n) => `${n} Rare Recordings`,
  },
  es: {
    badge: 'Conciertos Raros y Archivos Históricos · 1930–1999',
    heading: 'Recitaciones Raras y Conciertos en Vivo',
    subtitle: 'Grabaciones históricas auténticas de los grandes maestros egipcios — separadas del Mushaf estándar.',
    searchPlaceholder: 'Buscar por recitador, sura o lugar (Abdul Basit, Rifaat, Mustafa Ismail)...',
    autoSaveNote: 'Se guarda automáticamente sin conexión',
    sleepTimer: 'Temporizador',
    sleepOff: 'Apagado',
    designCard: 'Tarjeta',
    saved: 'Guardado',
    saveOffline: 'Guardar sin conexión',
    errorPlayback: 'No se pudo iniciar la reproducción ahora — intenta nuevamente.',
    countLabel: (n) => `${n} grabaciones raras`,
  },
  fr: {
    badge: 'Concerts Rares & Archives Historiques · 1930–1999',
    heading: 'Récitations Rares & Concerts en Direct',
    subtitle: 'Enregistrements historiques authentiques des grands maîtres égyptiens.',
    searchPlaceholder: 'Rechercher un maître ou une sourate...',
    autoSaveNote: 'Enregistrement hors ligne automatique',
    sleepTimer: 'Minuteur',
    sleepOff: 'Arrêt',
    designCard: 'Carte',
    saved: 'Enregistré',
    saveOffline: 'Enregistrer hors ligne',
    errorPlayback: 'Impossible de démarrer la lecture maintenant.',
    countLabel: (n) => `${n} enregistrements rares`,
  },
  nl: {
    badge: 'Zeldzame Concerten & Historisch Archief',
    heading: 'Zeldzame Live Recitaties',
    subtitle: 'Authentieke historische opnames van de gouden eeuw — apart van de standaard Mushaf.',
    searchPlaceholder: 'Zoek op reciteur of soera...',
    autoSaveNote: 'Automatisch offline opgeslagen',
    sleepTimer: 'Slaaptimer',
    sleepOff: 'Uit',
    designCard: 'Kaart',
    saved: 'Opgeslagen',
    saveOffline: 'Offline opslaan',
    errorPlayback: 'Afspelen kon niet worden gestart.',
    countLabel: (n) => `${n} zeldzame opnames`,
  },
  de: {
    badge: 'Seltene Konzerte & Historische Aufnahmen',
    heading: 'Seltene Live-Rezitationen',
    subtitle: 'Authentische historische Aufnahmen der großen ägyptischen Rezitatoren.',
    searchPlaceholder: 'Nach Rezitator oder Sure suchen...',
    autoSaveNote: 'Speichert automatisch offline',
    sleepTimer: 'Schlaftimer',
    sleepOff: 'Aus',
    designCard: 'Karte',
    saved: 'Gespeichert',
    saveOffline: 'Offline speichern',
    errorPlayback: 'Wiedergabe konnte nicht gestartet werden.',
    countLabel: (n) => `${n} seltene Aufnahmen`,
  },
  tr: {
    badge: 'Nadir Konserler & Tarihi Kayıtlar',
    heading: 'Nadir Canlı Tilavetler Arşivi',
    subtitle: 'Altın çağın büyük hafızlarından gerçek tarihi canlı kayıtlar ve plaklar.',
    searchPlaceholder: 'Kari veya sure ara...',
    autoSaveNote: 'Dinlerken otomatik kaydedilir',
    sleepTimer: 'Uyku Zamanlayıcı',
    sleepOff: 'Kapalı',
    designCard: 'Kart',
    saved: 'Kaydedildi',
    saveOffline: 'Çevrimdışı kaydet',
    errorPlayback: 'Oynatma başlatılamadı.',
    countLabel: (n) => `${n} nadir kayıt`,
  },
  id: {
    badge: 'Rekaman Langka & Konser Bersejarah',
    heading: 'Arsip Tilawah Langka & Klasik',
    subtitle: 'Rekaman panggung dan radio bersejarah dari para qari legendaris Mesir.',
    searchPlaceholder: 'Cari qari atau surah...',
    autoSaveNote: 'Tersimpan otomatis saat diputar',
    sleepTimer: 'Timer Tidur',
    sleepOff: 'Mati',
    designCard: 'Kartu',
    saved: 'Tersimpan',
    saveOffline: 'Simpan offline',
    errorPlayback: 'Gagal memulai pemutaran saat ini.',
    countLabel: (n) => `${n} rekaman langka`,
  },
  it: {
    badge: 'Concerti Rari & Archivi Storici',
    heading: 'Recitazioni Rare dal Vivo',
    subtitle: 'Registrazioni storiche autentiche dei grandi maestri egiziani.',
    searchPlaceholder: 'Cerca maestro o sura...',
    autoSaveNote: 'Salvataggio offline automatico',
    sleepTimer: 'Timer sonno',
    sleepOff: 'Spento',
    designCard: 'Scheda',
    saved: 'Salvato',
    saveOffline: 'Salva offline',
    errorPlayback: 'Impossibile avviare la riproduzione ora.',
    countLabel: (n) => `${n} registrazioni rare`,
  },
};

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const RareConcertsWorkspace: React.FC = () => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = RARE_COPY[locale] || RARE_COPY.en;

  const [selectedMaster, setSelectedMaster] = useState<RareMasterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTrack, setActiveTrack] = useState<RareConcertTrack>(RARE_CONCERT_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [cachedIds, setCachedIds] = useState<Set<string>>(new Set());
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [sleepMinutes, setSleepMinutes] = useState<number>(0);
  const [playlistIds, setPlaylistIds] = useState<Set<string>>(
    () => new Set(loadAudioPlaylist().map((i) => i.id))
  );
  const [drivingOpen, setDrivingOpen] = useState(false);
  const [drivingSource, setDrivingSource] = useState<'playlist' | 'concerts' | 'ibtihalat'>('concerts');

  useEffect(() => {
    const sync = () => setPlaylistIds(new Set(loadAudioPlaylist().map((i) => i.id)));
    window.addEventListener('zahed:playlist-updated', sync);
    return () => window.removeEventListener('zahed:playlist-updated', sync);
  }, []);

  const handleTogglePlaylist = (track: RareConcertTrack, e: React.MouseEvent) => {
    e.stopPropagation();
    const res = toggleAudioPlaylistItem({
      id: track.id,
      kind: 'rare_concert',
      titleAr: track.titleAr,
      titleEn: track.titleEn,
      artistAr: track.masterAr,
      artistEn: track.masterEn,
      url: getRareConcertStreamUrl(track),
      duration: track.duration,
    });
    setPlaylistIds(new Set(res.items.map((i) => i.id)));
  };

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const sleepTimeoutRef = useRef<number | null>(null);

  const filteredTracks = useMemo(() => {
    return RARE_CONCERT_TRACKS.filter((track) => {
      if (selectedMaster !== 'all' && track.masterId !== selectedMaster) return false;
      if (searchQuery.trim()) {
        return matchesArabicNameSmart(
          searchQuery,
          `${track.titleAr} ${track.titleEn} ${track.masterAr} ${track.masterEn} ${track.eraVenueAr} ${track.highlightAr}`
        );
      }
      return true;
    });
  }, [selectedMaster, searchQuery]);

  // Check cached rare concerts
  useEffect(() => {
    let mounted = true;
    if (typeof window === 'undefined' || !('caches' in window)) return;
    caches
      .open(RARE_CACHE_NAME)
      .then((cache) => cache.keys())
      .then((keys) => {
        if (!mounted) return;
        const urlSet = new Set(keys.map((k) => k.url));
        const found = new Set<string>();
        for (const t of RARE_CONCERT_TRACKS) {
          if (urlSet.has(getRareConcertStreamUrl(t))) found.add(t.id);
        }
        setCachedIds(found);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      if (sleepTimeoutRef.current) window.clearTimeout(sleepTimeoutRef.current);
    };
  }, []);

  const cycleSleepTimer = () => {
    const next = sleepMinutes === 0 ? 15 : sleepMinutes === 15 ? 30 : sleepMinutes === 30 ? 60 : 0;
    setSleepMinutes(next);
    if (sleepTimeoutRef.current) {
      window.clearTimeout(sleepTimeoutRef.current);
      sleepTimeoutRef.current = null;
    }
    if (next > 0) {
      sleepTimeoutRef.current = window.setTimeout(() => {
        if (audioRef.current) audioRef.current.pause();
        setIsPlaying(false);
        setSleepMinutes(0);
      }, next * 60 * 1000);
    }
  };

  const cacheTrackSilently = async (track: RareConcertTrack) => {
    if (typeof window === 'undefined' || !('caches' in window)) return;
    if (!isAutoCacheAudioEnabled()) return;
    if (cachedIds.has(track.id)) return;
    try {
      const url = getRareConcertStreamUrl(track);
      const cache = await caches.open(RARE_CACHE_NAME);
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
      // silent best-effort
    }
  };

  const resolveSrc = async (track: RareConcertTrack): Promise<string> => {
    const url = getRareConcertStreamUrl(track);
    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        const cache = await caches.open(RARE_CACHE_NAME);
        const match = await cache.match(url);
        if (match) {
          const blob = await match.blob();
          if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
          const obj = URL.createObjectURL(blob);
          objectUrlRef.current = obj;
          return obj;
        }
      } catch {
        // fallback to stream
      }
    }
    return url;
  };

  const playTrack = async (track: RareConcertTrack) => {
    setActiveTrack(track);
    setAudioError(null);
    setIsLoading(true);
    setCurrentTime(0);

    const el = audioRef.current;
    if (!el) return;

    try {
      const src = await resolveSrc(track);
      el.src = src;
      el.load();
      await el.play();
      setIsPlaying(true);
      void cacheTrackSilently(track);
    } catch {
      setIsPlaying(false);
      setAudioError(copy.errorPlayback);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlay = async () => {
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
    const list = filteredTracks.length > 0 ? filteredTracks : RARE_CONCERT_TRACKS;
    const idx = list.findIndex((t) => t.id === activeTrack.id);
    const nextIdx = idx < 0 ? 0 : (idx + delta + list.length) % list.length;
    void playTrack(list[nextIdx]);
  };

  const handleManualDownload = async (track: RareConcertTrack, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === 'undefined' || !('caches' in window)) return;
    setDownloadingId(track.id);
    try {
      const url = getRareConcertStreamUrl(track);
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed');
      const cache = await caches.open(RARE_CACHE_NAME);
      await cache.put(url, res);
      setCachedIds((prev) => new Set(prev).add(track.id));
    } catch {
      setAudioError(copy.errorPlayback);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDesignCard = (track: RareConcertTrack) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'من نوادر التلاوات والحفلات التاريخية' : 'Golden-Age Rare Recitation',
        mainText: track.highlightAr,
        source: `${track.masterAr} — ${track.titleAr}`,
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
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
          setIsLoading(false);
          setIsPlaying(false);
        }}
      />

      {/* Golden-Age Heritage Concert Deck */}
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--zahed-gold)]">
              <Radio className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.badge}</span>
            </div>
            <h2 className="font-editorial text-lg sm:text-2xl font-bold leading-snug">
              {isAr ? activeTrack.titleAr : activeTrack.titleEn}
            </h2>
            <p className="text-xs font-bold text-[var(--zahed-gold)]">
              {isAr ? activeTrack.masterAr : activeTrack.masterEn} ·{' '}
              {isAr ? activeTrack.eraVenueAr : activeTrack.eraVenueEn}
            </p>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed">
              {activeTrack.highlightAr}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0 self-start">
            <button
              type="button"
              onClick={() => {
                audioRef.current?.pause();
                setDrivingSource('concerts');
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
                setDrivingSource(playlistIds.size > 0 ? 'playlist' : 'concerts');
                setDrivingOpen(true);
              }}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Star className="w-3.5 h-3.5 fill-current text-[var(--zahed-gold)]" />
              <span>{isAr ? `قائمتي (${playlistIds.size})` : `Playlist (${playlistIds.size})`}</span>
            </button>

            <button
              type="button"
              onClick={cycleSleepTimer}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                sleepMinutes > 0
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'border-white/20 bg-white/10 text-[var(--zahed-ivory)] hover:bg-white/20'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{sleepMinutes > 0 ? `${sleepMinutes}m` : copy.sleepTimer}</span>
            </button>

            <button
              type="button"
              onClick={() => handleDesignCard(activeTrack)}
              className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{copy.designCard}</span>
            </button>
          </div>
        </div>

        {/* Scrubber */}
        <div className="space-y-1.5">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={Math.min(currentTime, duration || 100)}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (audioRef.current) audioRef.current.currentTime = val;
              setCurrentTime(val);
            }}
            aria-label={isAr ? 'شريط التقديم' : 'Seek'}
            className="w-full accent-[var(--zahed-gold)] cursor-pointer"
          />
          <div className="flex items-center justify-between text-[11px] text-[var(--zahed-ivory)]/75 tabular-nums">
            <span>{formatSeconds(currentTime)}</span>
            <span className="inline-flex items-center gap-1 text-[var(--zahed-gold)]/90">
              <Award className="w-3 h-3" />
              <span>{copy.autoSaveNote}</span>
            </span>
            <span>{duration > 0 ? formatSeconds(duration) : activeTrack.duration}</span>
          </div>
        </div>

        {/* Transport */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => playStep(-1)}
            aria-label={isAr ? 'التسجيل السابق' : 'Previous concert'}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => void togglePlay()}
            aria-label={isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : isAr ? 'تشغيل' : 'Play'}
            className="w-12 h-12 rounded-2xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 inline-flex items-center justify-center shadow-lg cursor-pointer"
          >
            {isLoading ? (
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
            aria-label={isAr ? 'التسجيل التالي' : 'Next concert'}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
        </div>

        {audioError && <p className="text-center text-xs text-amber-300 font-medium">{audioError}</p>}
      </div>

      {/* Filters & Concert Catalog */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
              {copy.heading}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">{copy.subtitle}</p>
          </div>
          <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
            {copy.countLabel(filteredTracks.length)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full h-10 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <select
            value={selectedMaster}
            onChange={(e) => setSelectedMaster(e.target.value as RareMasterId)}
            aria-label={isAr ? 'اختر الشيخ' : 'Choose Master'}
            className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)]"
          >
            {RARE_MASTER_FILTERS.map((m) => (
              <option key={m.id} value={m.id}>
                {isAr ? m.ar : m.en}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Master Filter Chips */}
        <div className="flex flex-wrap gap-1.5">
          {RARE_MASTER_FILTERS.slice(0, 8).map((m) => {
            const active = selectedMaster === m.id;
            const shortAr = m.id === 'all' ? 'الكل' : m.ar.replace(/^الشيخ\s+/, '').replace(/\s*\(.*\)$/, '');
            const shortEn = m.id === 'all' ? 'All' : m.en.replace(/^Sheikh\s+/, '').replace(/\s*\(.*\)$/, '');
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMaster(m.id)}
                className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isAr ? shortAr : shortEn}
              </button>
            );
          })}
        </div>

        {/* Concert List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[520px] overflow-y-auto pe-1">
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
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-bold leading-snug">
                    {isAr ? track.titleAr : track.titleEn}
                  </div>
                  <div
                    className={`text-[11px] font-semibold leading-snug ${
                      isCurrent ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? track.masterAr : track.masterEn} · {track.duration}
                  </div>
                  <div
                    className={`text-[10px] leading-snug ${
                      isCurrent ? 'text-white/75' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {isAr ? track.eraVenueAr : track.eraVenueEn}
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
                    onClick={(e) => void handleManualDownload(track, e)}
                    aria-label={isCached ? copy.saved : copy.saveOffline}
                    title={isCached ? copy.saved : copy.saveOffline}
                    className={`h-8 px-2 rounded-lg inline-flex items-center justify-center gap-1 text-[10px] font-bold cursor-pointer ${
                      isCached
                        ? 'bg-emerald-600 text-white border border-emerald-500'
                        : isCurrent
                          ? 'bg-white/15 text-[var(--zahed-ivory)] hover:bg-white/25'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {isDownloading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : isCached ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{copy.saved}</span>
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
