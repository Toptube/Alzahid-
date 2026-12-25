import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ListMusic,
  Loader2,
  Moon,
  Palette,
  Pause,
  Play,
  Plus,
  Radio,
  Repeat,
  Search,
  SkipBack,
  SkipForward,
  Star,
  UserCheck,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getRareConcertStreamUrl,
  RARE_CONCERT_TRACKS,
  RARE_MASTER_PROFILES,
  type RareConcertTrack,
  type RareMasterId,
  type RareMasterProfile,
} from '../../data/rareConcertsArchive';
import { matchesArabicNameSmart } from '../../lib/arabicSearch';
import { isAutoCacheAudioEnabled } from '../../lib/audioAutoCacheService';
import {
  loadAudioPlaylist,
  toggleAudioPlaylistItem,
  type CustomPlaylistItem,
} from '../../lib/audioPlaylistService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { DrivingAudioModeModal } from './DrivingAudioModeModal';

const RARE_CACHE_NAME = 'zahed-rare-concerts-v1';

interface LiveArchiveApiTrack {
  id: string;
  archiveId: string;
  fileName: string;
  titleAr: string;
  duration: string;
  streamUrl: string;
}

interface RareMasterCacheEntry {
  tracks: RareConcertTrack[];
  page: number;
  hasMore: boolean;
  totalAvailable: number;
}

const CLIENT_RARE_ARCHIVE_CACHE = new Map<string, RareMasterCacheEntry>();

const RARE_COPY: Record<
  AppLocale,
  {
    badge: string;
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    filterInsideMaster: string;
    backToAllMasters: string;
    openFullArchive: string;
    loadingArchive: string;
    loadMore: string;
    autoSaveNote: string;
    sleepTimer: string;
    designCard: string;
    saved: string;
    saveOffline: string;
    errorPlayback: string;
    noMatches: string;
    nowPlayingMini: string;
    countLabel: (n: number) => string;
  }
> = {
  ar: {
    badge: 'التلاوات النادرة (مجود ومرتّل) · أسطوانات وحفلات ١٩٣٠–١٩٩٩',
    heading: 'اختر القارئ لعرض أرشيفه الكامل من التلاوات النادرة',
    subtitle: 'عشرون علَماً من عباقرة التلاوة — اضغط على اسم أي شيخ لفتح عشرات الحفلات والتلاوات النادرة (مجود ومرتّل) منفصلة تماماً عن المصحف المعروض في القسم الأول.',
    searchPlaceholder: 'ابحث باسم الشيخ أو السورة أو المحفل (عبد الباسط، رفعت، مصطفى إسماعيل، الطبلاوي، غلوش، البهتيمي...)',
    filterInsideMaster: 'ابحث داخل تلاوات هذا الشيخ...',
    backToAllMasters: 'العودة لقائمة القرّاء',
    openFullArchive: 'عرض التلاوات النادرة',
    loadingArchive: 'جارٍ جلب أرشيف التلاوات النادرة للشيخ...',
    loadMore: 'تحميل المزيد من تلاوات الشيخ',
    autoSaveNote: 'يُحفظ تلقائياً أوفلاين عند الاستماع',
    sleepTimer: 'مؤقت النوم',
    designCard: 'بطاقة',
    saved: 'محفوظ',
    saveOffline: 'حفظ بدون إنترنت',
    errorPlayback: 'تعذّر بدء التشغيل الآن — اضغط تشغيل مجدداً أو اختر تلاوة أخرى.',
    noMatches: 'لا توجد تلاوات مطابقة لهذا البحث.',
    nowPlayingMini: 'يعمل الآن',
    countLabel: (n) => `${n} تلاوة نادرة`,
  },
  en: {
    badge: 'Rare Recitations (Mujawwad & Murattal) · Vintage Records 1930–1999',
    heading: 'Choose a Master to Open Their Full Rare Recitations Archive',
    subtitle: 'Twenty Golden-Age masters — click any Sheikh to browse dozens of rare Mujawwad & Murattal live concerts completely separate from the standard Mushaf.',
    searchPlaceholder: 'Search by master or surah (Abdul Basit, Rifaat, Mustafa Ismail, Tablawi, Gholosh, Bahtimi...)',
    filterInsideMaster: 'Filter recitations by this master...',
    backToAllMasters: 'Back to All Masters',
    openFullArchive: 'Open Rare Archive',
    loadingArchive: 'Loading rare live recordings archive...',
    loadMore: 'Load More Recitations',
    autoSaveNote: 'Auto-saves offline as you listen',
    sleepTimer: 'Sleep Timer',
    designCard: 'Card',
    saved: 'Saved',
    saveOffline: 'Save offline',
    errorPlayback: 'Could not start playback right now — tap Play again or choose another track.',
    noMatches: 'No matching recitations found.',
    nowPlayingMini: 'Now Playing',
    countLabel: (n) => `${n} Rare Recordings`,
  },
  es: {
    badge: 'Conciertos Raros y Archivos Históricos · 1930–1999',
    heading: 'Elige un Maestro para Abrir su Archivo de Recitaciones Raras',
    subtitle: 'Veinte grandes maestros de la época dorada — haz clic en cualquier nombre para abrir sus grabaciones raras.',
    searchPlaceholder: 'Buscar por recitador o sura (Abdul Basit, Rifaat, Mustafa Ismail, Tablawi...)',
    filterInsideMaster: 'Filtrar recitaciones de este maestro...',
    backToAllMasters: 'Volver a Todos los Maestros',
    openFullArchive: 'Abrir archivo raro',
    loadingArchive: 'Cargando archivo histórico...',
    loadMore: 'Cargar más recitaciones',
    autoSaveNote: 'Se guarda automáticamente sin conexión',
    sleepTimer: 'Temporizador',
    designCard: 'Tarjeta',
    saved: 'Guardado',
    saveOffline: 'Guardar sin conexión',
    errorPlayback: 'No se pudo iniciar la reproducción ahora.',
    noMatches: 'No se encontraron recitaciones.',
    nowPlayingMini: 'Reproduciendo',
    countLabel: (n) => `${n} grabaciones raras`,
  },
  fr: {
    badge: 'Concerts Rares & Archives Historiques · 1930–1999',
    heading: 'Choisissez un Maître pour Ouvrir ses Récitations Rares',
    subtitle: 'Vingt grands maîtres de l’âge d’or — cliquez sur un maître pour découvrir des dizaines d’enregistrements rares.',
    searchPlaceholder: 'Rechercher un maître ou une sourate...',
    filterInsideMaster: 'Filtrer les récitations de ce maître...',
    backToAllMasters: 'Retour à Tous les Maîtres',
    openFullArchive: 'Ouvrir les archives',
    loadingArchive: 'Chargement des archives rares...',
    loadMore: 'Charger plus de récitations',
    autoSaveNote: 'Enregistrement hors ligne automatique',
    sleepTimer: 'Minuteur',
    designCard: 'Carte',
    saved: 'Enregistré',
    saveOffline: 'Enregistrer hors ligne',
    errorPlayback: 'Impossible de démarrer la lecture maintenant.',
    noMatches: 'Aucune récitation trouvée.',
    nowPlayingMini: 'En cours',
    countLabel: (n) => `${n} enregistrements rares`,
  },
  nl: {
    badge: 'Zeldzame Concerten & Historisch Archief',
    heading: 'Kies een Meester voor zijn Zeldzame Recitaties',
    subtitle: 'Twintig meesters uit de gouden eeuw — klik op een naam om het volledige archief te openen.',
    searchPlaceholder: 'Zoek op reciteur of soera...',
    filterInsideMaster: 'Filter recitaties van deze meester...',
    backToAllMasters: 'Terug naar Alle Meesters',
    openFullArchive: 'Open archief',
    loadingArchive: 'Archief wordt geladen...',
    loadMore: 'Meer recitaties laden',
    autoSaveNote: 'Automatisch offline opgeslagen',
    sleepTimer: 'Slaaptimer',
    designCard: 'Kaart',
    saved: 'Opgeslagen',
    saveOffline: 'Offline opslaan',
    errorPlayback: 'Afspelen kon niet worden gestart.',
    noMatches: 'Geen resultaten gevonden.',
    nowPlayingMini: 'Nu aan het spelen',
    countLabel: (n) => `${n} zeldzame opnames`,
  },
  de: {
    badge: 'Seltene Konzerte & Historische Aufnahmen',
    heading: 'Wählen Sie einen Meister für seine seltenen Rezitationen',
    subtitle: 'Zwanzig Meister der goldenen Ära — klicken Sie auf einen Namen, um das gesamte Archiv zu öffnen.',
    searchPlaceholder: 'Nach Rezitator oder Sure suchen...',
    filterInsideMaster: 'Aufnahmen dieses Meisters filtern...',
    backToAllMasters: 'Zurück zu allen Meistern',
    openFullArchive: 'Archiv öffnen',
    loadingArchive: 'Archiv wird geladen...',
    loadMore: 'Weitere Rezitationen laden',
    autoSaveNote: 'Speichert automatisch offline',
    sleepTimer: 'Schlaftimer',
    designCard: 'Karte',
    saved: 'Gespeichert',
    saveOffline: 'Offline speichern',
    errorPlayback: 'Wiedergabe konnte nicht gestartet werden.',
    noMatches: 'Keine Rezitationen gefunden.',
    nowPlayingMini: 'Läuft gerade',
    countLabel: (n) => `${n} seltene Aufnahmen`,
  },
  tr: {
    badge: 'Nadir Konserler & Tarihi Kayıtlar',
    heading: 'Nadir Tilavet Arşivini Açmak İçin Bir Kari Seçin',
    subtitle: 'Altın çağın yirmi büyük hafızı — onlarca nadir canlı kaydı açmak için bir üstat adına tıklayın.',
    searchPlaceholder: 'Kari veya sure ara...',
    filterInsideMaster: 'Bu karinin kayıtlarında ara...',
    backToAllMasters: 'Tüm Karilere Dön',
    openFullArchive: 'Arşivi Aç',
    loadingArchive: 'Nadir tilavet arşivi yükleniyor...',
    loadMore: 'Daha Fazla Tilavet Yükle',
    autoSaveNote: 'Dinlerken otomatik kaydedilir',
    sleepTimer: 'Uyku Zamanlayıcı',
    designCard: 'Kart',
    saved: 'Kaydedildi',
    saveOffline: 'Çevrimdışı kaydet',
    errorPlayback: 'Oynatma başlatılamadı.',
    noMatches: 'Eşleşen kayıt bulunamadı.',
    nowPlayingMini: 'Şimdi Çalıyor',
    countLabel: (n) => `${n} nadir kayıt`,
  },
  id: {
    badge: 'Rekaman Langka & Konser Bersejarah',
    heading: 'Pilih Qari untuk Membuka Arsip Tilawah Langka',
    subtitle: 'Dua puluh qari legendaris era emas — klik nama qari untuk membuka puluhan rekaman langka.',
    searchPlaceholder: 'Cari qari atau surah...',
    filterInsideMaster: 'Cari tilawah qari ini...',
    backToAllMasters: 'Kembali ke Semua Qari',
    openFullArchive: 'Buka Arsip Langka',
    loadingArchive: 'Memuat arsip tilawah langka...',
    loadMore: 'Muat Lebih Banyak Tilawah',
    autoSaveNote: 'Tersimpan otomatis saat diputar',
    sleepTimer: 'Timer Tidur',
    designCard: 'Kartu',
    saved: 'Tersimpan',
    saveOffline: 'Simpan offline',
    errorPlayback: 'Gagal memulai pemutaran saat ini.',
    noMatches: 'Tidak ada tilawah yang cocok.',
    nowPlayingMini: 'Sedang Diputar',
    countLabel: (n) => `${n} rekaman langka`,
  },
  it: {
    badge: 'Concerti Rari & Archivi Storici',
    heading: 'Scegli un Maestro per le sue Recitazioni Rare',
    subtitle: 'Venti grandi maestri dell’età d’oro — clicca su un maestro per aprire decine di registrazioni rare.',
    searchPlaceholder: 'Cerca maestro o sura...',
    filterInsideMaster: 'Filtra le recitazioni di questo maestro...',
    backToAllMasters: 'Torna a Tutti i Maestri',
    openFullArchive: 'Apri archivio raro',
    loadingArchive: 'Caricamento archivio raro...',
    loadMore: 'Carica altre recitazioni',
    autoSaveNote: 'Salvataggio offline automatico',
    sleepTimer: 'Timer sonno',
    designCard: 'Scheda',
    saved: 'Salvato',
    saveOffline: 'Salva offline',
    errorPlayback: 'Impossibile avviare la riproduzione ora.',
    noMatches: 'Nessuna registrazione trovata.',
    nowPlayingMini: 'In riproduzione',
    countLabel: (n) => `${n} registrazioni rare`,
  },
};

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function mapLiveApiTracksToRare(
  master: RareMasterProfile,
  apiTracks: LiveArchiveApiTrack[]
): RareConcertTrack[] {
  return apiTracks.map((t) => ({
    id: t.id,
    masterId: master.id,
    masterAr: master.ar,
    masterEn: master.en,
    titleAr: t.titleAr,
    titleEn: `${t.titleAr} — ${master.en}`,
    eraVenueAr: 'أرشيف التلاوات النادرة والمحافل التاريخية',
    eraVenueEn: 'Golden-Age Rare Live Archive',
    duration: t.duration || '—',
    highlightAr: `تسجيل نادر موثّق بصوت ${master.ar} — ${t.titleAr}.`,
    archiveId: t.archiveId,
    fileName: t.fileName,
  }));
}

export interface RareConcertsWorkspaceProps {
  initialMasterId?: RareMasterId;
}

export const RareConcertsWorkspace: React.FC<RareConcertsWorkspaceProps> = ({
  initialMasterId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = RARE_COPY[locale] || RARE_COPY.en;

  const [selectedMaster, setSelectedMaster] = useState<RareMasterId>(initialMasterId || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [masterFilterQuery, setMasterFilterQuery] = useState('');
  const [activeTrack, setActiveTrack] = useState<RareConcertTrack>(() => {
    if (initialMasterId && initialMasterId !== 'all') {
      const first = RARE_CONCERT_TRACKS.find((t) => t.masterId === initialMasterId);
      if (first) return first;
    }
    return RARE_CONCERT_TRACKS[0];
  });

  // Live Archive.org full-catalog expansion state
  const [liveMasterTracks, setLiveMasterTracks] = useState<RareConcertTrack[]>([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveLoadingMore, setLiveLoadingMore] = useState(false);
  const [livePage, setLivePage] = useState(1);
  const [liveHasMore, setLiveHasMore] = useState(false);
  const [liveTotalAvailable, setLiveTotalAvailable] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [cachedIds, setCachedIds] = useState<Set<string>>(new Set());
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [sleepMinutes, setSleepMinutes] = useState<number>(0);
  const [playlistItems, setPlaylistItems] = useState<CustomPlaylistItem[]>(() =>
    loadAudioPlaylist()
  );
  const playlistIds = useMemo(() => new Set(playlistItems.map((i) => i.id)), [playlistItems]);
  const [favoritesQueueMode, setFavoritesQueueMode] = useState(false);
  const [autoAdvanceContinuous, setAutoAdvanceContinuous] = useState(true);
  const [drivingOpen, setDrivingOpen] = useState(false);
  const [drivingSource, setDrivingSource] = useState<'playlist' | 'concerts' | 'ibtihalat'>('concerts');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const sleepTimeoutRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  isPlayingRef.current = isPlaying;

  // Sync deep-link from Rafiqi or sidebar
  useEffect(() => {
    if (initialMasterId && initialMasterId !== 'all') {
      setSelectedMaster(initialMasterId);
      setMasterFilterQuery('');
      const first = RARE_CONCERT_TRACKS.find((t) => t.masterId === initialMasterId);
      if (first && !isPlayingRef.current) setActiveTrack(first);
    }
  }, [initialMasterId]);

  useEffect(() => {
    const sync = () => setPlaylistItems(loadAudioPlaylist());
    window.addEventListener('zahed:playlist-updated', sync);
    return () => window.removeEventListener('zahed:playlist-updated', sync);
  }, []);

  const favoriteRareTracks: RareConcertTrack[] = useMemo(() => {
    return playlistItems
      .filter((item) => item.kind === 'rare_concert')
      .map((item) => {
        const staticMatch = RARE_CONCERT_TRACKS.find((t) => t.id === item.id);
        if (staticMatch) return staticMatch;
        return {
          id: item.id,
          masterId: 'ramadan_maghrib' as const,
          masterAr: item.artistAr,
          masterEn: item.artistEn,
          titleAr: item.titleAr,
          titleEn: item.titleEn,
          eraVenueAr: 'قائمة التشغيل المتواصلة المفضّلة',
          eraVenueEn: 'My Continuous Favorites Queue',
          duration: item.duration || '—',
          highlightAr: `${item.titleAr} — ${item.artistAr}`,
          archiveId: '__direct_url__',
          fileName: item.url,
        };
      });
  }, [playlistItems]);

  const activeMasterProfile: RareMasterProfile | undefined = useMemo(
    () =>
      selectedMaster !== 'all'
        ? RARE_MASTER_PROFILES.find((m) => m.id === selectedMaster)
        : undefined,
    [selectedMaster]
  );

  // Fetch full live rare recitations archive whenever a Sheikh is clicked
  useEffect(() => {
    if (selectedMaster === 'all' || !activeMasterProfile) {
      setLiveMasterTracks([]);
      setLivePage(1);
      setLiveHasMore(false);
      setLiveTotalAvailable(0);
      setLiveLoading(false);
      return;
    }

    const masterId = activeMasterProfile.id;
    const cached = CLIENT_RARE_ARCHIVE_CACHE.get(masterId);
    if (cached) {
      setLiveMasterTracks(cached.tracks);
      setLivePage(cached.page);
      setLiveHasMore(cached.hasMore);
      setLiveTotalAvailable(cached.totalAvailable);
      setLiveLoading(false);
      if (!isPlayingRef.current && cached.tracks.length > 0) {
        const hasStatic = RARE_CONCERT_TRACKS.some((t) => t.masterId === masterId);
        if (!hasStatic) setActiveTrack(cached.tracks[0]);
      }
      return;
    }

    let cancelled = false;
    setLiveMasterTracks([]);
    setLivePage(1);
    setLiveHasMore(false);
    setLiveTotalAvailable(0);
    setLiveLoading(true);

    fetch(`/api/audio/master-archive?kind=rare&masterId=${encodeURIComponent(masterId)}&page=1&limit=40`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tracks?: LiveArchiveApiTrack[]; hasMore?: boolean; totalAvailable?: number } | null) => {
        if (cancelled || !data) return;
        const mapped = mapLiveApiTracksToRare(activeMasterProfile, data.tracks || []);
        const total = Number(data.totalAvailable || mapped.length);
        const hasMore = Boolean(data.hasMore);
        CLIENT_RARE_ARCHIVE_CACHE.set(masterId, {
          tracks: mapped,
          page: 1,
          hasMore,
          totalAvailable: total,
        });
        setLiveMasterTracks(mapped);
        setLiveHasMore(hasMore);
        setLiveTotalAvailable(total);
        if (!isPlayingRef.current && mapped.length > 0) {
          const hasStatic = RARE_CONCERT_TRACKS.some((t) => t.masterId === masterId);
          if (!hasStatic) setActiveTrack(mapped[0]);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLiveLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedMaster, activeMasterProfile]);

  const handleLoadMore = async () => {
    if (!activeMasterProfile || liveLoadingMore || !liveHasMore) return;
    const nextPage = livePage + 1;
    setLiveLoadingMore(true);
    try {
      const res = await fetch(
        `/api/audio/master-archive?kind=rare&masterId=${encodeURIComponent(
          activeMasterProfile.id
        )}&page=${nextPage}&limit=40`
      );
      if (!res.ok) return;
      const data = (await res.json()) as {
        tracks?: LiveArchiveApiTrack[];
        hasMore?: boolean;
        totalAvailable?: number;
      };
      const incoming = mapLiveApiTracksToRare(activeMasterProfile, data.tracks || []);
      setLiveMasterTracks((prev) => {
        const seen = new Set(prev.map((x) => `${x.archiveId}/${x.fileName}`));
        const merged = [...prev];
        for (const item of incoming) {
          const key = `${item.archiveId}/${item.fileName}`;
          if (!seen.has(key)) {
            seen.add(key);
            merged.push(item);
          }
        }
        CLIENT_RARE_ARCHIVE_CACHE.set(activeMasterProfile.id, {
          tracks: merged,
          page: nextPage,
          hasMore: Boolean(data.hasMore),
          totalAvailable: Math.max(merged.length, Number(data.totalAvailable || 0)),
        });
        return merged;
      });
      setLivePage(nextPage);
      setLiveHasMore(Boolean(data.hasMore));
      if (data.totalAvailable) setLiveTotalAvailable(Number(data.totalAvailable));
    } catch {
      // ignore transient error
    } finally {
      setLiveLoadingMore(false);
    }
  };

  // Progressive disclosure: hide track list until a Sheikh is clicked, Favorites Queue is opened, or user searches
  const showTracksView = favoritesQueueMode || selectedMaster !== 'all' || searchQuery.trim().length > 0;

  const visibleMasters = useMemo(() => {
    if (!searchQuery.trim()) return RARE_MASTER_PROFILES;
    return RARE_MASTER_PROFILES.filter((m) =>
      matchesArabicNameSmart(searchQuery, `${m.ar} ${m.en} ${m.epithetAr} ${m.epithetEn}`)
    );
  }, [searchQuery]);

  const filteredTracks = useMemo(() => {
    if (favoritesQueueMode) {
      if (masterFilterQuery.trim()) {
        return favoriteRareTracks.filter((t) =>
          matchesArabicNameSmart(masterFilterQuery, `${t.titleAr} ${t.titleEn} ${t.masterAr}`)
        );
      }
      return favoriteRareTracks;
    }

    if (selectedMaster !== 'all') {
      const curated = RARE_CONCERT_TRACKS.filter((t) => t.masterId === selectedMaster);
      const seenKeys = new Set<string>();
      const seenTitles = new Set<string>();
      const merged: RareConcertTrack[] = [];

      const pushIfUnique = (t: RareConcertTrack) => {
        const key = `${t.archiveId}/${t.fileName}`;
        const normTitle = t.titleAr.replace(/\s+/g, ' ').trim().toLowerCase();
        if (seenKeys.has(key)) return;
        if (normTitle.length > 8 && seenTitles.has(normTitle)) return;
        seenKeys.add(key);
        seenTitles.add(normTitle);
        merged.push(t);
      };

      for (const t of curated) pushIfUnique(t);
      for (const t of liveMasterTracks) pushIfUnique(t);

      if (masterFilterQuery.trim()) {
        return merged.filter((t) =>
          matchesArabicNameSmart(masterFilterQuery, `${t.titleAr} ${t.titleEn} ${t.highlightAr}`)
        );
      }
      return merged;
    }

    if (searchQuery.trim()) {
      return RARE_CONCERT_TRACKS.filter((track) =>
        matchesArabicNameSmart(
          searchQuery,
          `${track.titleAr} ${track.titleEn} ${track.masterAr} ${track.masterEn} ${track.eraVenueAr} ${track.highlightAr}`
        )
      );
    }
    return [];
  }, [favoritesQueueMode, favoriteRareTracks, selectedMaster, searchQuery, liveMasterTracks, masterFilterQuery]);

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
        for (const t of [...RARE_CONCERT_TRACKS, ...liveMasterTracks]) {
          if (urlSet.has(getRareConcertStreamUrl(t))) found.add(t.id);
        }
        setCachedIds(found);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [liveMasterTracks]);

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
      const url = track.archiveId === '__direct_url__' ? track.fileName : getRareConcertStreamUrl(track);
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
    const url = track.archiveId === '__direct_url__' ? track.fileName : getRareConcertStreamUrl(track);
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
        // fallback to live stream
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

  const handleTogglePlaylist = (track: RareConcertTrack, e: React.MouseEvent) => {
    e.stopPropagation();
    const streamUrl =
      track.archiveId === '__direct_url__' ? track.fileName : getRareConcertStreamUrl(track);
    const res = toggleAudioPlaylistItem({
      id: track.id,
      kind: 'rare_concert',
      titleAr: track.titleAr,
      titleEn: track.titleEn,
      artistAr: track.masterAr,
      artistEn: track.masterEn,
      url: streamUrl,
      duration: track.duration,
    });
    setPlaylistItems(res.items);
  };

  const handleManualDownload = async (track: RareConcertTrack, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === 'undefined' || !('caches' in window)) return;
    setDownloadingId(track.id);
    try {
      const url = track.archiveId === '__direct_url__' ? track.fileName : getRareConcertStreamUrl(track);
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

  const handleOpenMaster = (masterId: RareMasterId) => {
    setFavoritesQueueMode(false);
    setSelectedMaster(masterId);
    setMasterFilterQuery('');
    if (masterId !== 'all') {
      const first = RARE_CONCERT_TRACKS.find((t) => t.masterId === masterId);
      if (first && first.id !== activeTrack.id && !isPlaying) {
        setActiveTrack(first);
      }
    }
  };

  const handleOpenFavoritesQueue = (autoStart = false) => {
    setFavoritesQueueMode(true);
    setSelectedMaster('all');
    setMasterFilterQuery('');
    if (favoriteRareTracks.length > 0) {
      if (autoStart) {
        setAutoAdvanceContinuous(true);
        void playTrack(favoriteRareTracks[0]);
      } else if (!isPlaying) {
        setActiveTrack(favoriteRareTracks[0]);
      }
    }
  };

  const handleBackToDirectory = () => {
    setFavoritesQueueMode(false);
    setSelectedMaster('all');
    setMasterFilterQuery('');
    setSearchQuery('');
  };

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const ForwardChevron = isAr ? ChevronLeft : ChevronRight;

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      {/* Persistent audio element so playback never cuts off when going back to the Master Directory */}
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
          if (autoAdvanceContinuous) {
            playStep(1);
          }
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
        }}
      />

      {/* Slim Now-Playing Mini-Bar ONLY when browsing the 20-Master Grid while audio is playing */}
      {!showTracksView && isPlaying && (
        <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
          <div className="min-w-0 flex items-center gap-3">
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={isAr ? 'إيقاف مؤقت' : 'Pause'}
              className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Pause className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                {copy.nowPlayingMini} · {isAr ? activeTrack.masterAr : activeTrack.masterEn}
              </div>
              <div className="text-sm font-bold truncate">
                {isAr ? activeTrack.titleAr : activeTrack.titleEn}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleOpenMaster(activeTrack.masterId)}
            className="px-3 py-1.5 rounded-xl border border-[var(--zahed-gold)]/70 bg-white/10 hover:bg-white/20 text-[var(--zahed-gold)] text-xs font-bold cursor-pointer"
          >
            {copy.openFullArchive}
          </button>
        </div>
      )}

      {/* =====================================================================
          VIEW 1: SPACIOUS 20-MASTER GOLDEN-AGE DIRECTORY GRID (ZERO CLUTTER!)
         ===================================================================== */}
      {!showTracksView ? (
        <div className="p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-gold)]">
                <Radio className="w-4 h-4 shrink-0" />
                <span>{copy.badge}</span>
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {copy.heading}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {copy.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  audioRef.current?.pause();
                  setDrivingSource('concerts');
                  setDrivingOpen(true);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Car className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span>{isAr ? 'وضع السيارة' : 'Driving Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenFavoritesQueue(favoriteRareTracks.length > 0)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--accent-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] hover:opacity-95 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ListMusic className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? `قائمة التشغيل المتواصلة (${favoriteRareTracks.length})`
                    : `Favorites Queue (${favoriteRareTracks.length})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioRef.current?.pause();
                  setDrivingSource(playlistIds.size > 0 ? 'playlist' : 'concerts');
                  setDrivingOpen(true);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 fill-current text-[var(--zahed-gold)]" />
                <span>{isAr ? `وضع القيادة (${playlistIds.size})` : `Car Playlist (${playlistIds.size})`}</span>
              </button>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full h-12 ps-10 pe-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm sm:text-base text-[var(--text-primary)]"
            />
          </div>

          {/* LARGE, SPACIOUS, UNCLIPPED 20-MASTER GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {visibleMasters.map((master) => (
              <button
                key={master.id}
                type="button"
                onClick={() => handleOpenMaster(master.id)}
                className="group p-4 sm:p-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-start transition-all cursor-pointer flex flex-col justify-between gap-3 shadow-xs hover:shadow-md"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                      {isAr ? master.ar : master.en}
                    </h3>
                    <span className="w-8 h-8 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] group-hover:bg-[var(--zahed-petrol)] group-hover:text-[var(--zahed-ivory)] dark:group-hover:bg-[var(--zahed-gold)] dark:group-hover:text-[var(--zahed-midnight)] inline-flex items-center justify-center shrink-0 transition-colors">
                      <ForwardChevron className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {isAr ? master.epithetAr : master.epithetEn}
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--text-muted)] font-semibold">
                    {isAr ? 'مجود ومرتّل · نوادر' : 'Rare Live Archive'}
                  </span>
                  <span className="font-bold text-[var(--accent-primary)] dark:text-[var(--zahed-gold)]">
                    {copy.openFullArchive}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* =====================================================================
           VIEW 2: OPENED MASTER WORKSPACE (PLAYER + FULL LIVE RARE ARCHIVE)
           ===================================================================== */
        <div>
          {/* Back to All Masters Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBackToDirectory}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-95"
            >
              <BackIcon className="w-4 h-4" />
              <span>
                {copy.backToAllMasters} ({RARE_MASTER_PROFILES.length})
              </span>
            </button>

            {favoritesQueueMode ? (
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                  <ListMusic className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span>
                    {isAr
                      ? 'قائمة التشغيل المتواصلة المفضّلة (للسفر وقرآن ما قبل المغرب)'
                      : 'My Continuous Favorites Queue'}
                  </span>
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="font-bold text-[var(--accent-primary)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {copy.countLabel(favoriteRareTracks.length)}
                </span>
              </div>
            ) : activeMasterProfile ? (
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span>{isAr ? activeMasterProfile.ar : activeMasterProfile.en}</span>
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="font-bold text-[var(--accent-primary)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {liveLoading && filteredTracks.length === 0
                    ? copy.loadingArchive
                    : copy.countLabel(Math.max(filteredTracks.length, liveTotalAvailable))}
                </span>
              </div>
            ) : (
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                {copy.countLabel(filteredTracks.length)}
              </div>
            )}
          </div>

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

            {/* Transport + Continuous Auto-Advance Toggle */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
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

              <button
                type="button"
                onClick={() => setAutoAdvanceContinuous((v) => !v)}
                className={`h-10 px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  autoAdvanceContinuous
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/20 text-[var(--zahed-gold)]'
                    : 'border-white/20 bg-white/10 text-[var(--zahed-ivory)]/75 hover:bg-white/20'
                }`}
              >
                <Repeat className="w-3.5 h-3.5" />
                <span>{isAr ? 'تشغيل متواصل تلقائي' : 'Continuous Queue'}</span>
              </button>
            </div>

            {audioError && <p className="text-center text-xs text-amber-300 font-medium">{audioError}</p>}
          </div>

          {/* Sheikh's Full Rare Recordings Catalog */}
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {favoritesQueueMode ? (
                <div className="space-y-0.5 min-w-0">
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                    {isAr ? 'قائمتي المفضّلة للتشغيل المتواصل' : 'My Continuous Favorites Queue'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {isAr
                      ? 'تعمل التلاوات متتالية تلقائياً دون انقطاع — كما تُستخدم مباشرةً في قرآن ما قبل المغرب برمضان وأيام الصيام.'
                      : 'Recitations play continuously one after another — and also power your Auto 10-Min Pre-Maghrib Quran.'}
                  </p>
                </div>
              ) : activeMasterProfile ? (
                <div className="space-y-0.5 min-w-0">
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                    {isAr ? activeMasterProfile.ar : activeMasterProfile.en}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {isAr ? activeMasterProfile.epithetAr : activeMasterProfile.epithetEn}
                  </p>
                </div>
              ) : (
                <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                  {searchQuery}
                </h3>
              )}

              <div className="relative w-full sm:w-72 shrink-0">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="search"
                  value={selectedMaster !== 'all' ? masterFilterQuery : searchQuery}
                  onChange={(e) =>
                    selectedMaster !== 'all'
                      ? setMasterFilterQuery(e.target.value)
                      : setSearchQuery(e.target.value)
                  }
                  placeholder={
                    selectedMaster !== 'all' ? copy.filterInsideMaster : copy.searchPlaceholder
                  }
                  className="w-full h-10 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>

            {liveLoading && (
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-gold)] shrink-0" />
                <span>{copy.loadingArchive}</span>
              </div>
            )}

            {filteredTracks.length === 0 && !liveLoading ? (
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 p-6 text-center space-y-2 text-sm text-[var(--text-secondary)]">
                <p>
                  {favoritesQueueMode
                    ? isAr
                      ? 'قائمتك المفضّلة فارغة حالياً — اضغط على أيقونة النجمة ★ بجانب أي تلاوة نادرة لإضافتها إلى قائمة التشغيل المتواصلة.'
                      : 'Your favorites queue is empty — tap the ★ star on any rare recitation to add it here.'
                    : copy.noMatches}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredTracks.map((track, idx) => {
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
                      className={`p-3.5 sm:p-4 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        isCurrent
                          ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/65 hover:border-[var(--accent-gold)] text-[var(--text-primary)]'
                      }`}
                    >
                      <div className="min-w-0 flex items-start gap-2.5">
                        <span
                          className={`text-xs font-bold tabular-nums mt-0.5 shrink-0 ${
                            isCurrent ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {idx + 1}.
                        </span>
                        <div className="min-w-0 space-y-0.5">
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
            )}

            {/* Load More Recitations Button for 100+ Archive Expansion */}
            {selectedMaster !== 'all' && liveHasMore && (
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  disabled={liveLoadingMore}
                  onClick={() => void handleLoadMore()}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-95 disabled:opacity-60"
                >
                  {liveLoadingMore ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>{copy.loadMore}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <DrivingAudioModeModal
        open={drivingOpen}
        initialSource={drivingSource}
        onClose={() => setDrivingOpen(false)}
      />
    </section>
  );
};
