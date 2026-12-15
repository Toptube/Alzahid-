import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe,
  Headphones,
  Loader2,
  Moon,
  Palette,
  Pause,
  Play,
  Plus,
  Search,
  SkipBack,
  SkipForward,
  Star,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getIbtihalStreamUrl,
  getTrackStanzasAr,
  IBTIHALAT_TRACKS,
  MUNSHID_PROFILES,
  type IbtihalKind,
  type IbtihalTrack,
  type MunshidEra,
  type MunshidId,
  type MunshidProfile,
} from '../../data/ibtihalatArchive';
import { matchesArabicNameSmart } from '../../lib/arabicSearch';
import { isAutoCacheAudioEnabled } from '../../lib/audioAutoCacheService';
import {
  loadAudioPlaylist,
  toggleAudioPlaylistItem,
} from '../../lib/audioPlaylistService';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { DrivingAudioModeModal } from './DrivingAudioModeModal';

const IBTIHAL_CACHE_NAME = 'zahed-ibtihalat-audio-v1';

interface LiveArchiveApiTrack {
  id: string;
  archiveId: string;
  fileName: string;
  titleAr: string;
  duration: string;
  streamUrl: string;
}

interface MasterArchiveCacheState {
  tracks: IbtihalTrack[];
  page: number;
  hasMore: boolean;
  totalAvailable: number;
}

const CLIENT_MASTER_ARCHIVE_CACHE = new Map<string, MasterArchiveCacheState>();

interface StudioCopy {
  allMasters: string;
  pioneers: string;
  goldenRadio: string;
  fajrMasters: string;
  contemporaryShami: string;
  duas: string;
  ramadan: string;
  searchPlaceholder: string;
  filterInsideMaster: string;
  chooseMasterTitle: string;
  chooseMasterHint: string;
  backToAllMasters: string;
  openFullArchive: string;
  tracksCount: (n: number) => string;
  loadingArchive: string;
  loadMore: string;
  autoSavedHint: string;
  altVoiceOn: string;
  altVoiceOff: string;
  altVoiceDesc: string;
  speakingTranslation: string;
  skipToSheikh: string;
  listenMeaning: string;
  stopMeaning: string;
  textAndTranslation: string;
  autoTranslatedNote: string;
  noMatches: string;
  nowPlayingMini: string;
}

const STUDIO_COPY: Record<AppLocale, StudioCopy> = {
  ar: {
    allMasters: 'كل الأعلام',
    pioneers: 'الرواد والكلاسيك',
    goldenRadio: 'عمالقة الإذاعة',
    fajrMasters: 'ابتهالات الفجر',
    contemporaryShami: 'المعاصرون والشام',
    duas: 'أدعية الختم وجبريل',
    ramadan: '٣٠ ليالي رمضان',
    searchPlaceholder: 'ابحث باسم المبتهل أو الابتهال (النقشبندي، طوبار، دويدار، حسام صقر، المراغي، التهامي...)',
    filterInsideMaster: 'ابحث داخل تسجيلات هذا الشيخ...',
    chooseMasterTitle: 'اختر المبتهل أو المنشد لعرض أرشيفه الكامل',
    chooseMasterHint: 'اضغط على أي اسم لفتح عشرات الابتهالات والتواشيح الموثّقة بصوته — بواجهة هادئة ومنظّمة.',
    backToAllMasters: 'العودة لقائمة المشايخ',
    openFullArchive: 'عرض الأرشيف الكامل',
    tracksCount: (n) => `${n} تسجيلاً`,
    loadingArchive: 'جارٍ جلب الأرشيف الكامل للشيخ...',
    loadMore: 'تحميل المزيد من تسجيلات الشيخ',
    autoSavedHint: 'يُحفظ تلقائياً أوفلاين عند الاستماع',
    altVoiceOn: 'الترجمة الصوتية المتناوبة: مفعّلة',
    altVoiceOff: 'الترجمة الصوتية المتناوبة: متوقفة',
    altVoiceDesc: 'عند اختيار لغة أجنبية يقف صوت الشيخ تلقائياً ليُقرأ المعنى بصوت المترجم ثم يُكمل الشيخ.',
    speakingTranslation: 'جارٍ قراءة المعنى المترجم بالصوت...',
    skipToSheikh: 'استكمال صوت الشيخ',
    listenMeaning: 'استمع للمعنى بالصوت',
    stopMeaning: 'إيقاف القراءة',
    textAndTranslation: 'كلمات ومعنى الابتهال',
    autoTranslatedNote: 'الترجمة المكتوبة تعمل تلقائياً بجميع اللغات التسع',
    noMatches: 'لا توجد نتائج مطابقة لهذا البحث — جرّب اسماً آخر.',
    nowPlayingMini: 'يعمل الآن',
  },
  en: {
    allMasters: 'All Masters',
    pioneers: 'Classic Pioneers',
    goldenRadio: 'Golden Radio',
    fajrMasters: 'Fajr Masters',
    contemporaryShami: 'Modern & Levantine',
    duas: 'Jibril & Khatm Duas',
    ramadan: '30 Ramadan Nights',
    searchPlaceholder: 'Search by master or Ibtihal (Naqshabandi, Tobar, Duwaidar, Hossam Saqr, Tohamy...)',
    filterInsideMaster: 'Filter recordings by this master...',
    chooseMasterTitle: 'Choose a Mubtahil or Munshid to Open Their Full Archive',
    chooseMasterHint: 'Click any master to browse dozens of verified Ibtihalat & Tawashih recordings without clutter.',
    backToAllMasters: 'Back to All Masters',
    openFullArchive: 'Open Full Archive',
    tracksCount: (n) => `${n} recordings`,
    loadingArchive: 'Loading full verified archive...',
    loadMore: 'Load More Recordings',
    autoSavedHint: 'Auto-saves offline as you listen',
    altVoiceOn: 'Alternating Voice Translation: ON',
    altVoiceOff: 'Alternating Voice Translation: OFF',
    altVoiceDesc: 'Plays a verse in the Sheikh’s voice, pauses cleanly to narrate its meaning in English, then resumes.',
    speakingTranslation: 'Speaking translated meaning...',
    skipToSheikh: 'Resume Sheikh',
    listenMeaning: 'Listen to Meaning',
    stopMeaning: 'Stop Narration',
    textAndTranslation: 'Lyrics & Live Translation',
    autoTranslatedNote: 'Automatic written translation in English',
    noMatches: 'No matching recordings found — try another name.',
    nowPlayingMini: 'Now Playing',
  },
  es: {
    allMasters: 'Todos los Maestros',
    pioneers: 'Pioneros Clásicos',
    goldenRadio: 'Radio Dorada',
    fajrMasters: 'Maestros del Fajr',
    contemporaryShami: 'Modernos y Siria',
    duas: 'Duas Jibril y Khatm',
    ramadan: '30 Noches Ramadán',
    searchPlaceholder: 'Buscar maestro o Ibtihal (Naqshabandi, Tobar, Duwaidar, Tohamy...)',
    filterInsideMaster: 'Filtrar grabaciones de este maestro...',
    chooseMasterTitle: 'Elige un Maestro para Abrir su Archivo Completo',
    chooseMasterHint: 'Haz clic en cualquier nombre para abrir sus grabaciones completas sin saturar la pantalla.',
    backToAllMasters: 'Volver a Todos los Maestros',
    openFullArchive: 'Abrir archivo completo',
    tracksCount: (n) => `${n} grabaciones`,
    loadingArchive: 'Cargando archivo completo...',
    loadMore: 'Cargar más grabaciones',
    autoSavedHint: 'Se guarda automáticamente sin conexión',
    altVoiceOn: 'Traducción de Voz Alternada: ACTIVA',
    altVoiceOff: 'Traducción de Voz Alternada: INACTIVA',
    altVoiceDesc: 'El jeque canta un fragmento, pausa suavemente para narrar el significado en español y luego continúa.',
    speakingTranslation: 'Narrando el significado en español...',
    skipToSheikh: 'Reanudar Jeque',
    listenMeaning: 'Escuchar significado',
    stopMeaning: 'Detener voz',
    textAndTranslation: 'Texto y Traducción Automática',
    autoTranslatedNote: 'Traducción escrita automática al español',
    noMatches: 'No se encontraron grabaciones.',
    nowPlayingMini: 'Reproduciendo',
  },
  fr: {
    allMasters: 'Tous les Maîtres',
    pioneers: 'Pionniers Classiques',
    goldenRadio: 'Âge d’Or Radio',
    fajrMasters: 'Maîtres du Fajr',
    contemporaryShami: 'Modernes & Cham',
    duas: 'Douas Jibril & Khatm',
    ramadan: '30 Nuits Ramadan',
    searchPlaceholder: 'Rechercher un maître ou Ibtihal (Naqshabandi, Tobar, Duwaidar...)',
    filterInsideMaster: 'Filtrer les pistes de ce maître...',
    chooseMasterTitle: 'Choisissez un Maître pour Ouvrir ses Archives Complètes',
    chooseMasterHint: 'Cliquez sur un maître pour découvrir des dizaines d’enregistrements authentiques.',
    backToAllMasters: 'Retour à Tous les Maîtres',
    openFullArchive: 'Ouvrir les archives',
    tracksCount: (n) => `${n} pistes`,
    loadingArchive: 'Chargement des archives complètes...',
    loadMore: 'Charger plus d’enregistrements',
    autoSavedHint: 'Enregistrement hors ligne auto',
    altVoiceOn: 'Traduction Vocale Alternée : ACTIVE',
    altVoiceOff: 'Traduction Vocale Alternée : INACTIVE',
    altVoiceDesc: 'Le Cheikh chante un passage, marque une pause pour la traduction vocale en français, puis reprend.',
    speakingTranslation: 'Lecture de la traduction en français...',
    skipToSheikh: 'Reprendre le Cheikh',
    listenMeaning: 'Écouter le sens',
    stopMeaning: 'Arrêter',
    textAndTranslation: 'Paroles & Traduction Automatique',
    autoTranslatedNote: 'Traduction écrite automatique en français',
    noMatches: 'Aucun enregistrement trouvé.',
    nowPlayingMini: 'En cours',
  },
  nl: {
    allMasters: 'Alle Meesters',
    pioneers: 'Klassieke Pioniers',
    goldenRadio: 'Gouden Radio',
    fajrMasters: 'Fajr Meesters',
    contemporaryShami: 'Modern & Levant',
    duas: 'Jibril & Khatm Dua',
    ramadan: '30 Ramadannachten',
    searchPlaceholder: 'Zoek meester of Ibtihal (Naqshabandi, Tobar, Ali Mahmoud...)',
    filterInsideMaster: 'Filter opnames van deze meester...',
    chooseMasterTitle: 'Kies een Mubtahil om het Volledige Archief te Openen',
    chooseMasterHint: 'Klik op een naam om tientallen authentieke opnames te openen.',
    backToAllMasters: 'Terug naar Alle Meesters',
    openFullArchive: 'Volledig archief',
    tracksCount: (n) => `${n} opnames`,
    loadingArchive: 'Volledig archief laden...',
    loadMore: 'Meer opnames laden',
    autoSavedHint: 'Automatisch offline opgeslagen',
    altVoiceOn: 'Afwisselende Spraakvertaling: AAN',
    altVoiceOff: 'Afwisselende Spraakvertaling: UIT',
    altVoiceDesc: 'De sjeik zingt een deel, pauzeert voor de Nederlandse vertaling en gaat daarna verder.',
    speakingTranslation: 'Vertaling wordt voorgelezen...',
    skipToSheikh: 'Hervat Sjeik',
    listenMeaning: 'Luister naar betekenis',
    stopMeaning: 'Stoppen',
    textAndTranslation: 'Tekst & Automatische Vertaling',
    autoTranslatedNote: 'Automatische Nederlandse vertaling',
    noMatches: 'Geen resultaten gevonden.',
    nowPlayingMini: 'Nu aan het spelen',
  },
  de: {
    allMasters: 'Alle Meister',
    pioneers: 'Klassische Pioniere',
    goldenRadio: 'Goldenes Radio',
    fajrMasters: 'Fajr-Meister',
    contemporaryShami: 'Modern & Levante',
    duas: 'Jibril & Khatm Dua',
    ramadan: '30 Ramadan-Nächte',
    searchPlaceholder: 'Nach Meister oder Ibtihal suchen (Naqshabandi, Tobar, Ali Mahmoud...)',
    filterInsideMaster: 'Aufnahmen dieses Meisters filtern...',
    chooseMasterTitle: 'Wählen Sie einen Mubtahil für sein vollständiges Archiv',
    chooseMasterHint: 'Klicken Sie auf einen Meister, um Dutzende authentische Aufnahmen zu öffnen.',
    backToAllMasters: 'Zurück zu allen Meistern',
    openFullArchive: 'Archiv öffnen',
    tracksCount: (n) => `${n} Aufnahmen`,
    loadingArchive: 'Vollständiges Archiv wird geladen...',
    loadMore: 'Weitere Aufnahmen laden',
    autoSavedHint: 'Speichert automatisch offline',
    altVoiceOn: 'Wechselnde Sprachübersetzung: AN',
    altVoiceOff: 'Wechselnde Sprachübersetzung: AUS',
    altVoiceDesc: 'Der Scheich trägt einen Abschnitt vor, pausiert für die deutsche Übersetzung und fährt dann fort.',
    speakingTranslation: 'Deutsche Übersetzung wird vorgelesen...',
    skipToSheikh: 'Scheich fortsetzen',
    listenMeaning: 'Bedeutung anhören',
    stopMeaning: 'Stoppen',
    textAndTranslation: 'Text & Automatische Übersetzung',
    autoTranslatedNote: 'Automatische deutsche Textübersetzung',
    noMatches: 'Keine passenden Aufnahmen gefunden.',
    nowPlayingMini: 'Läuft gerade',
  },
  tr: {
    allMasters: 'Tüm Üstatlar',
    pioneers: 'Klasik Öncüler',
    goldenRadio: 'Altın Radyo',
    fajrMasters: 'Fecr Üstatları',
    contemporaryShami: 'Çağdaş & Şam',
    duas: 'Cibril & Hatim Duaları',
    ramadan: '30 Ramazan Gecesi',
    searchPlaceholder: 'Üstat veya İbtihal ara (Nakşibendi, Tubar, Ali Mahmud, Said Hafız...)',
    filterInsideMaster: 'Bu üstadın kayıtlarında ara...',
    chooseMasterTitle: 'Tam Arşivini Açmak İçin Bir Mübtahil Seçin',
    chooseMasterHint: 'Onlarca doğrulanmış İbtihal ve Tevşih kaydını açmak için bir üstat adına tıklayın.',
    backToAllMasters: 'Tüm Üstatlara Dön',
    openFullArchive: 'Tam Arşivi Aç',
    tracksCount: (n) => `${n} kayıt`,
    loadingArchive: 'Tam arşiv yükleniyor...',
    loadMore: 'Daha Fazla Kayıt Yükle',
    autoSavedHint: 'Dinlerken otomatik kaydedilir',
    altVoiceOn: 'Sıralı Sesli Çeviri: AÇIK',
    altVoiceOff: 'Sıralı Sesli Çeviri: KAPALI',
    altVoiceDesc: 'Şeyh bir bölüm okur, durur, Türkçe anlamı seslendirilir ve ardından Şeyh devam eder.',
    speakingTranslation: 'Türkçe anlamı seslendiriliyor...',
    skipToSheikh: 'Şeyhe Devam Et',
    listenMeaning: 'Anlamını Dinle',
    stopMeaning: 'Durdur',
    textAndTranslation: 'Metin ve Otomatik Çeviri',
    autoTranslatedNote: 'Otomatik Türkçe yazılı çeviri',
    noMatches: 'Eşleşen kayıt bulunamadı.',
    nowPlayingMini: 'Şimdi Çalıyor',
  },
  id: {
    allMasters: 'Semua Maestro',
    pioneers: 'Perintis Klasik',
    goldenRadio: 'Era Emas Radio',
    fajrMasters: 'Maestro Subuh',
    contemporaryShami: 'Modern & Syam',
    duas: 'Doa Jibril & Khatam',
    ramadan: '30 Malam Ramadan',
    searchPlaceholder: 'Cari Syekh atau Ibtihal (Naqshabandi, Tobar, Ali Mahmoud, Mostafa Atef...)',
    filterInsideMaster: 'Cari rekaman Syekh ini...',
    chooseMasterTitle: 'Pilih Mubtahil / Munsyid untuk Membuka Arsip Lengkap',
    chooseMasterHint: 'Klik nama maestro mana saja untuk membuka puluhan rekaman asli tanpa tampilan penuh sesak.',
    backToAllMasters: 'Kembali ke Semua Maestro',
    openFullArchive: 'Buka Arsip Lengkap',
    tracksCount: (n) => `${n} rekaman`,
    loadingArchive: 'Memuat arsip lengkap...',
    loadMore: 'Muat Lebih Banyak Rekaman',
    autoSavedHint: 'Tersimpan otomatis saat diputar',
    altVoiceOn: 'Terjemahan Suara Bergantian: AKTIF',
    altVoiceOff: 'Terjemahan Suara Bergantian: NONAKTIF',
    altVoiceDesc: 'Syekh melantunkan bagian, jeda sejenak untuk suara terjemahan Bahasa Indonesia, lalu berlanjut.',
    speakingTranslation: 'Membacakan arti dalam Bahasa Indonesia...',
    skipToSheikh: 'Lanjutkan Syekh',
    listenMeaning: 'Dengarkan Arti',
    stopMeaning: 'Hentikan',
    textAndTranslation: 'Teks & Terjemahan Otomatis',
    autoTranslatedNote: 'Terjemahan tertulis otomatis Bahasa Indonesia',
    noMatches: 'Tidak ada rekaman yang cocok.',
    nowPlayingMini: 'Sedang Diputar',
  },
  it: {
    allMasters: 'Tutti i Maestri',
    pioneers: 'Pionieri Classici',
    goldenRadio: 'Radio d’Oro',
    fajrMasters: 'Maestri del Fajr',
    contemporaryShami: 'Moderni & Levante',
    duas: 'Dua Jibril & Khatm',
    ramadan: '30 Notti Ramadan',
    searchPlaceholder: 'Cerca maestro o Ibtihal (Naqshabandi, Tobar, Ali Mahmoud...)',
    filterInsideMaster: 'Filtra le registrazioni di questo maestro...',
    chooseMasterTitle: 'Scegli un Maestro per Aprire il suo Archivio Completo',
    chooseMasterHint: 'Clicca su un maestro per esplorare decine di registrazioni autentiche.',
    backToAllMasters: 'Torna a Tutti i Maestri',
    openFullArchive: 'Apri archivio completo',
    tracksCount: (n) => `${n} brani`,
    loadingArchive: 'Caricamento archivio completo...',
    loadMore: 'Carica altre registrazioni',
    autoSavedHint: 'Salvataggio offline automatico',
    altVoiceOn: 'Traduzione Vocale Alternata: ATTIVA',
    altVoiceOff: 'Traduzione Vocale Alternata: SPENTA',
    altVoiceDesc: 'Lo sceicco recita un passaggio, si ferma per la traduzione vocale in italiano, poi riprende.',
    speakingTranslation: 'Lettura della traduzione in italiano...',
    skipToSheikh: 'Riprendi Sceicco',
    listenMeaning: 'Ascolta significato',
    stopMeaning: 'Ferma',
    textAndTranslation: 'Testo e Traduzione Automatica',
    autoTranslatedNote: 'Traduzione scritta automatica in italiano',
    noMatches: 'Nessuna registrazione trovata.',
    nowPlayingMini: 'In riproduzione',
  },
};

function formatAudioSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function parseDurationToSeconds(dur: string): number {
  const parts = dur.split(':').map((n) => Number(n));
  if (parts.length === 2 && parts.every(Number.isFinite)) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3 && parts.every(Number.isFinite)) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 180;
}

function mapLiveApiTracksToIbtihal(
  master: MunshidProfile,
  apiTracks: LiveArchiveApiTrack[]
): IbtihalTrack[] {
  const defaultKind: IbtihalKind =
    master.id === 'jibril'
      ? 'jibril_dua'
      : master.id === 'khatm_duas'
        ? 'khatm_dua'
        : master.era === 'contemporary_shami'
          ? 'tawshih'
          : 'ibtihal';
  return apiTracks.map((t) => ({
    id: t.id,
    munshidId: master.id,
    munshidAr: master.ar,
    munshidEn: master.en,
    titleAr: t.titleAr,
    titleEn: `${t.titleAr} — ${master.en}`,
    kind: defaultKind,
    duration: t.duration || '—',
    excerptAr: `مناجاةٌ وابتهالٌ روحاني خاشع بصوت ${master.ar} — ${t.titleAr}.`,
    archiveId: t.archiveId,
    fileName: t.fileName,
  }));
}

export interface IbtihalatTawashihStudioProps {
  initialMunshidId?: MunshidId;
}

export const IbtihalatTawashihStudio: React.FC<IbtihalatTawashihStudioProps> = ({
  initialMunshidId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = STUDIO_COPY[locale] || STUDIO_COPY.en;

  const [selectedEra, setSelectedEra] = useState<'all' | MunshidEra | 'ramadan'>('all');
  const [selectedMunshid, setSelectedMunshid] = useState<MunshidId>(initialMunshidId || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [masterFilterQuery, setMasterFilterQuery] = useState('');
  const [activeTrack, setActiveTrack] = useState<IbtihalTrack>(() => {
    if (initialMunshidId && initialMunshidId !== 'all') {
      const first = IBTIHALAT_TRACKS.find((t) => t.munshidId === initialMunshidId);
      if (first) return first;
    }
    return IBTIHALAT_TRACKS.find((t) => t.munshidId === 'naqshabandi') || IBTIHALAT_TRACKS[0];
  });

  // Live full-catalog expansion state for the currently opened Sheikh
  const [liveMasterTracks, setLiveMasterTracks] = useState<IbtihalTrack[]>([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveLoadingMore, setLiveLoadingMore] = useState(false);
  const [livePage, setLivePage] = useState(1);
  const [liveHasMore, setLiveHasMore] = useState(false);
  const [liveTotalAvailable, setLiveTotalAvailable] = useState(0);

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

  // Sequential Voice-Alternating Translation Mode (default ON when viewing in non-Arabic language)
  const [alternatingVoiceMode, setAlternatingVoiceMode] = useState<boolean>(locale !== 'ar');
  const [translationPhase, setTranslationPhase] = useState<'idle' | 'sheikh' | 'speaking'>('idle');
  const [activeStanzaIdx, setActiveStanzaIdx] = useState<number>(-1);
  const [isReadingMeaningOnly, setIsReadingMeaningOnly] = useState(false);
  const [ttsLoading, setTtsLoading] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ttsAudioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const ttsCacheRef = useRef<Map<string, string>>(new Map());
  const nextStanzaCursorRef = useRef<number>(0);
  const alternatingSessionActiveRef = useRef<boolean>(false);
  const ttsAbortRef = useRef<AbortController | null>(null);
  const isPlayingRef = useRef(false);
  isPlayingRef.current = isPlaying;

  // Sync deep-link from Rafiqi or sidebar
  useEffect(() => {
    if (initialMunshidId && initialMunshidId !== 'all') {
      setSelectedEra('all');
      setSelectedMunshid(initialMunshidId);
      setMasterFilterQuery('');
      const first = IBTIHALAT_TRACKS.find((t) => t.munshidId === initialMunshidId);
      if (first && !isPlayingRef.current) setActiveTrack(first);
    }
  }, [initialMunshidId]);

  const activeMasterProfile: MunshidProfile | undefined = useMemo(
    () =>
      selectedMunshid !== 'all'
        ? MUNSHID_PROFILES.find((m) => m.id === selectedMunshid)
        : undefined,
    [selectedMunshid]
  );

  // Load full live Archive.org catalog whenever a specific Sheikh is opened
  useEffect(() => {
    if (selectedMunshid === 'all' || !activeMasterProfile) {
      setLiveMasterTracks([]);
      setLiveHasMore(false);
      setLivePage(1);
      setLiveTotalAvailable(0);
      setLiveLoading(false);
      return;
    }

    const masterId = activeMasterProfile.id;
    const cached = CLIENT_MASTER_ARCHIVE_CACHE.get(masterId);
    if (cached) {
      setLiveMasterTracks(cached.tracks);
      setLivePage(cached.page);
      setLiveHasMore(cached.hasMore);
      setLiveTotalAvailable(cached.totalAvailable);
      setLiveLoading(false);
      if (!isPlayingRef.current && cached.tracks.length > 0) {
        const hasStatic = IBTIHALAT_TRACKS.some((t) => t.munshidId === masterId);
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

    fetch(`/api/audio/master-archive?kind=ibtihal&masterId=${encodeURIComponent(masterId)}&page=1&limit=40`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tracks?: LiveArchiveApiTrack[]; hasMore?: boolean; totalAvailable?: number } | null) => {
        if (cancelled || !data) return;
        const mapped = mapLiveApiTracksToIbtihal(activeMasterProfile, data.tracks || []);
        const total = Number(data.totalAvailable || mapped.length);
        const hasMore = Boolean(data.hasMore);
        CLIENT_MASTER_ARCHIVE_CACHE.set(masterId, {
          tracks: mapped,
          page: 1,
          hasMore,
          totalAvailable: total,
        });
        setLiveMasterTracks(mapped);
        setLiveHasMore(hasMore);
        setLiveTotalAvailable(total);
        if (!isPlayingRef.current && mapped.length > 0) {
          const hasStatic = IBTIHALAT_TRACKS.some((t) => t.munshidId === masterId);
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
  }, [selectedMunshid, activeMasterProfile]);

  const handleLoadMoreForMaster = async () => {
    if (!activeMasterProfile || liveLoadingMore || !liveHasMore) return;
    const nextPage = livePage + 1;
    setLiveLoadingMore(true);
    try {
      const res = await fetch(
        `/api/audio/master-archive?kind=ibtihal&masterId=${encodeURIComponent(
          activeMasterProfile.id
        )}&page=${nextPage}&limit=40`
      );
      if (!res.ok) return;
      const data = (await res.json()) as {
        tracks?: LiveArchiveApiTrack[];
        hasMore?: boolean;
        totalAvailable?: number;
      };
      const incoming = mapLiveApiTracksToIbtihal(activeMasterProfile, data.tracks || []);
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
        CLIENT_MASTER_ARCHIVE_CACHE.set(activeMasterProfile.id, {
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

  // Auto-enable alternating voice translation when user switches into any foreign language
  useEffect(() => {
    setAlternatingVoiceMode(locale !== 'ar');
    stopAllTranslationVoice();
    nextStanzaCursorRef.current = 0;
    setActiveStanzaIdx(-1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  useEffect(() => {
    const sync = () => setPlaylistIds(new Set(loadAudioPlaylist().map((i) => i.id)));
    window.addEventListener('zahed:playlist-updated', sync);
    return () => window.removeEventListener('zahed:playlist-updated', sync);
  }, []);

  // Live 9-language automatic written translation for active track title & stanzas
  const rawStanzasAr = useMemo(() => getTrackStanzasAr(activeTrack), [activeTrack]);
  const liveBatchInput = useMemo(
    () => [activeTrack.titleAr, activeTrack.munshidAr, ...rawStanzasAr],
    [activeTrack.titleAr, activeTrack.munshidAr, rawStanzasAr]
  );
  const liveTranslated = useLiveTranslatedBatch(liveBatchInput, locale, locale === 'ar');

  const displayTrackTitle =
    locale === 'ar'
      ? activeTrack.titleAr
      : locale === 'en'
        ? activeTrack.titleEn
        : liveTranslated[0] || activeTrack.titleEn;

  const displayTrackMunshid =
    locale === 'ar'
      ? activeTrack.munshidAr
      : locale === 'en'
        ? activeTrack.munshidEn
        : liveTranslated[1] || activeTrack.munshidEn;

  const displayStanzas = useMemo(() => {
    if (locale === 'ar') return rawStanzasAr;
    return rawStanzasAr.map((ar, idx) => liveTranslated[idx + 2] || ar);
  }, [locale, rawStanzasAr, liveTranslated]);

  // ALL 43 Masters visible (NEVER hide masters with 0 static tracks — they load live full catalogs!)
  const visibleMasters = useMemo(() => {
    return MUNSHID_PROFILES.filter((m) => {
      if (selectedEra !== 'all' && selectedEra !== 'ramadan' && m.era !== selectedEra) {
        return false;
      }
      if (selectedEra === 'ramadan') {
        const hasRamadan = IBTIHALAT_TRACKS.some(
          (t) => t.munshidId === m.id && t.kind === 'ramadan'
        );
        if (!hasRamadan) return false;
      }
      if (searchQuery.trim()) {
        const hay = `${m.ar} ${m.en} ${m.epithetAr} ${m.epithetEn} ${m.aliases.join(' ')}`;
        const matchesSelf = matchesArabicNameSmart(searchQuery, hay);
        const matchesTrack = IBTIHALAT_TRACKS.some(
          (t) =>
            t.munshidId === m.id &&
            matchesArabicNameSmart(
              searchQuery,
              `${t.titleAr} ${t.titleEn} ${t.excerptAr}`
            )
        );
        return matchesSelf || matchesTrack;
      }
      return true;
    });
  }, [selectedEra, searchQuery]);

  // Progressive disclosure: ONLY display track lists when a Sheikh is clicked, Ramadan Nights is chosen, or user searches!
  const showTracksView =
    selectedMunshid !== 'all' || selectedEra === 'ramadan' || searchQuery.trim().length > 0;

  // Merge curated flagship tracks + live Archive.org tracks cleanly with zero duplicates
  const filteredTracks = useMemo(() => {
    if (selectedMunshid !== 'all') {
      const curated = IBTIHALAT_TRACKS.filter((t) => t.munshidId === selectedMunshid);
      const seenKeys = new Set<string>();
      const seenTitles = new Set<string>();
      const merged: IbtihalTrack[] = [];

      const pushIfUnique = (t: IbtihalTrack) => {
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
          matchesArabicNameSmart(masterFilterQuery, `${t.titleAr} ${t.titleEn} ${t.excerptAr}`)
        );
      }
      return merged;
    }

    if (selectedEra === 'ramadan') {
      return IBTIHALAT_TRACKS.filter((t) => t.kind === 'ramadan').sort(
        (a, b) => (a.ramadanNight || 99) - (b.ramadanNight || 99)
      );
    }

    if (searchQuery.trim()) {
      return IBTIHALAT_TRACKS.filter((track) => {
        const profile = MUNSHID_PROFILES.find((p) => p.id === track.munshidId);
        return matchesArabicNameSmart(
          searchQuery,
          `${track.titleAr} ${track.titleEn} ${track.munshidAr} ${track.munshidEn} ${track.excerptAr} ${profile?.aliases.join(' ') || ''}`
        );
      });
    }

    return [];
  }, [selectedMunshid, selectedEra, searchQuery, liveMasterTracks, masterFilterQuery]);

  // Stop any playing translated TTS audio cleanly (zero overlap!)
  const stopAllTranslationVoice = useCallback(() => {
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort();
      ttsAbortRef.current = null;
    }
    if (ttsAudioRef.current) {
      ttsAudioRef.current.onended = null;
      ttsAudioRef.current.onerror = null;
      ttsAudioRef.current.pause();
      ttsAudioRef.current.removeAttribute('src');
    }
    setTtsLoading(false);
    setIsReadingMeaningOnly(false);
    setTranslationPhase((prev) => (prev === 'speaking' ? 'idle' : prev));
  }, []);

  // Fetch dignified male voice MP3 from /api/tts in active locale with client caching
  const fetchTtsBlobUrl = useCallback(
    async (text: string, targetLocale: AppLocale, signal: AbortSignal): Promise<string | null> => {
      const clean = text.trim();
      if (!clean) return null;
      const cacheKey = `${targetLocale}|${clean}`;
      const cached = ttsCacheRef.current.get(cacheKey);
      if (cached) return cached;

      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: clean,
            lang: targetLocale,
            style: 'dignified',
            speed: 0.96,
          }),
          signal,
        });
        if (!res.ok) return null;
        const buf = await res.arrayBuffer();
        if (!buf || buf.byteLength < 256) return null;
        const blobUrl = URL.createObjectURL(
          new Blob([buf], { type: res.headers.get('content-type') || 'audio/mpeg' })
        );
        ttsCacheRef.current.set(cacheKey, blobUrl);
        return blobUrl;
      } catch {
        return null;
      }
    },
    []
  );

  // Compute stanza cue checkpoints cleanly based on track duration
  const stanzaCuePoints = useMemo(() => {
    const count = Math.max(1, rawStanzasAr.length);
    const estTotal =
      duration > 15 ? duration : Math.max(45, parseDurationToSeconds(activeTrack.duration));
    const gap = Math.min(20, Math.max(11, Math.floor((estTotal * 0.72) / count)));
    const first = Math.min(15, Math.max(9, Math.floor(gap * 0.85)));
    return rawStanzasAr.map((_, i) => first + i * gap);
  }, [rawStanzasAr, duration, activeTrack.duration]);

  // Speak one stanza in active language while Sheikh audio is PAUSED, then seamlessly resume Sheikh!
  const triggerSequentialStanzaVoice = useCallback(
    async (stanzaIndex: number) => {
      const sheikhEl = audioRef.current;
      const textToSpeak = displayStanzas[stanzaIndex];
      if (!sheikhEl || !textToSpeak) return;

      sheikhEl.pause();
      setIsPlaying(false);
      setTranslationPhase('speaking');
      setActiveStanzaIdx(stanzaIndex);
      setTtsLoading(true);

      if (ttsAbortRef.current) ttsAbortRef.current.abort();
      const ctrl = new AbortController();
      ttsAbortRef.current = ctrl;

      const blobUrl = await fetchTtsBlobUrl(textToSpeak, locale, ctrl.signal);
      if (ctrl.signal.aborted) {
        setTtsLoading(false);
        return;
      }
      setTtsLoading(false);

      const resumeSheikh = () => {
        if (!alternatingSessionActiveRef.current) {
          setTranslationPhase('idle');
          return;
        }
        setTranslationPhase('sheikh');
        if (audioRef.current) {
          audioRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
      };

      if (!blobUrl) {
        resumeSheikh();
        return;
      }

      if (!ttsAudioRef.current) {
        ttsAudioRef.current = new Audio();
      }
      const ttsEl = ttsAudioRef.current;
      ttsEl.pause();
      ttsEl.src = blobUrl;
      ttsEl.onended = () => {
        resumeSheikh();
      };
      ttsEl.onerror = () => {
        resumeSheikh();
      };
      try {
        await ttsEl.play();
      } catch {
        resumeSheikh();
      }
    },
    [displayStanzas, fetchTtsBlobUrl, locale]
  );

  // Standalone "Listen to Meaning Aloud" (pauses Sheikh strictly — zero overlap!)
  const handleReadMeaningAloud = async () => {
    if (isReadingMeaningOnly) {
      stopAllTranslationVoice();
      return;
    }
    alternatingSessionActiveRef.current = false;
    audioRef.current?.pause();
    setIsPlaying(false);
    stopAllTranslationVoice();

    const fullMeaningText = displayStanzas.join(' ');
    if (!fullMeaningText.trim()) return;

    setIsReadingMeaningOnly(true);
    setTranslationPhase('speaking');
    setActiveStanzaIdx(0);
    setTtsLoading(true);

    const ctrl = new AbortController();
    ttsAbortRef.current = ctrl;
    const blobUrl = await fetchTtsBlobUrl(fullMeaningText, locale, ctrl.signal);
    if (ctrl.signal.aborted) {
      setTtsLoading(false);
      setIsReadingMeaningOnly(false);
      return;
    }
    setTtsLoading(false);
    if (!blobUrl) {
      setIsReadingMeaningOnly(false);
      setTranslationPhase('idle');
      return;
    }

    if (!ttsAudioRef.current) {
      ttsAudioRef.current = new Audio();
    }
    const ttsEl = ttsAudioRef.current;
    ttsEl.src = blobUrl;
    ttsEl.onended = () => {
      setIsReadingMeaningOnly(false);
      setTranslationPhase('idle');
      setActiveStanzaIdx(-1);
    };
    ttsEl.onerror = () => {
      setIsReadingMeaningOnly(false);
      setTranslationPhase('idle');
    };
    try {
      await ttsEl.play();
    } catch {
      setIsReadingMeaningOnly(false);
      setTranslationPhase('idle');
    }
  };

  const handleSkipTranslationToSheikh = () => {
    stopAllTranslationVoice();
    if (audioRef.current) {
      alternatingSessionActiveRef.current = true;
      setTranslationPhase('sheikh');
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    const cacheMap = ttsCacheRef.current;
    return () => {
      if (ttsAbortRef.current) ttsAbortRef.current.abort();
      if (ttsAudioRef.current) {
        ttsAudioRef.current.pause();
        ttsAudioRef.current.removeAttribute('src');
      }
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      for (const u of cacheMap.values()) {
        URL.revokeObjectURL(u);
      }
      cacheMap.clear();
    };
  }, []);

  // Check cached offline tracks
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
        for (const t of [...IBTIHALAT_TRACKS, ...liveMasterTracks]) {
          if (urlSet.has(getIbtihalStreamUrl(t))) found.add(t.id);
        }
        setCachedIds(found);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [liveMasterTracks]);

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
      // silent best-effort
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
        // fallback to stream
      }
    }
    return streamUrl;
  };

  const playTrack = async (track: IbtihalTrack) => {
    stopAllTranslationVoice();
    nextStanzaCursorRef.current = 0;
    setActiveStanzaIdx(-1);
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
      alternatingSessionActiveRef.current = true;
      setTranslationPhase('sheikh');
      setIsPlaying(true);
      void cacheTrackSilently(track);
    } catch {
      alternatingSessionActiveRef.current = false;
      setTranslationPhase('idle');
      setIsPlaying(false);
      setAudioError(
        isAr
          ? 'تعذّر بدء الصوت الآن — جرّب الضغط على تشغيل مجدداً أو اختيار تسجيل آخر.'
          : 'Unable to start playback right now — tap Play again or try another recording.'
      );
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const togglePlayPause = async () => {
    const el = audioRef.current;
    if (!el) return;

    if (isPlaying || translationPhase === 'speaking') {
      alternatingSessionActiveRef.current = false;
      stopAllTranslationVoice();
      el.pause();
      setIsPlaying(false);
      setTranslationPhase('idle');
      return;
    }

    stopAllTranslationVoice();
    if (!el.src) {
      await playTrack(activeTrack);
      return;
    }
    try {
      await el.play();
      alternatingSessionActiveRef.current = true;
      setTranslationPhase('sheikh');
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
        kicker: isAr ? 'من روائع الابتهالات والتواشيح الخاشعة' : 'Classic Spiritual Ibtihal & Tawshih',
        mainText: track.excerptAr,
        source: `${track.munshidAr} — ${track.titleAr}`,
        isQuranText: false,
      },
      navigate
    );
  };

  const kindLabel = (kind: IbtihalKind) => {
    if (kind === 'ramadan') return copy.ramadan;
    if (kind === 'jibril_dua') return isAr ? 'دعاء ليلة القدر' : 'Qunoot Dua';
    if (kind === 'khatm_dua') return isAr ? 'دعاء ختم القرآن' : 'Khatm Dua';
    if (kind === 'tawshih') return isAr ? 'تواشيح ومدائح' : 'Tawshih';
    if (kind === 'rare_radio') return isAr ? 'تراث إذاعي نادر' : 'Rare Radio';
    return isAr ? 'ابتهال' : 'Ibtihal';
  };

  const handleTimeUpdate = () => {
    const el = audioRef.current;
    if (!el) return;
    const now = el.currentTime || 0;
    setCurrentTime(now);

    if (
      locale !== 'ar' &&
      alternatingVoiceMode &&
      alternatingSessionActiveRef.current &&
      translationPhase === 'sheikh' &&
      !el.paused
    ) {
      const cursor = nextStanzaCursorRef.current;
      if (cursor < stanzaCuePoints.length && now >= stanzaCuePoints[cursor]) {
        nextStanzaCursorRef.current = cursor + 1;
        void triggerSequentialStanzaVoice(cursor);
      }
    }
  };

  const handleOpenMaster = (masterId: MunshidId) => {
    setSelectedMunshid(masterId);
    setMasterFilterQuery('');
    if (masterId !== 'all') {
      const firstOfMaster = IBTIHALAT_TRACKS.find((t) => t.munshidId === masterId);
      if (firstOfMaster && firstOfMaster.id !== activeTrack.id && !isPlaying) {
        setActiveTrack(firstOfMaster);
      }
    }
  };

  const handleBackToDirectory = () => {
    setSelectedMunshid('all');
    setMasterFilterQuery('');
    if (selectedEra === 'ramadan') setSelectedEra('all');
  };

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const ForwardChevron = isAr ? ChevronLeft : ChevronRight;

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      {/* Persistent audio element so playback never cuts off when switching back to the Master Grid */}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration || 0);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setTranslationPhase('idle');
          playStep(1);
        }}
        onPause={() => {
          if (translationPhase !== 'speaking') {
            setIsPlaying(false);
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setIsLoadingAudio(false);
          setIsPlaying(false);
          setTranslationPhase('idle');
        }}
      />

      {/* Slim Now-Playing Mini-Bar ONLY when browsing the Master Grid while audio is playing */}
      {!showTracksView && (isPlaying || translationPhase === 'speaking') && (
        <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
          <div className="min-w-0 flex items-center gap-3">
            <button
              type="button"
              onClick={() => void togglePlayPause()}
              aria-label={isAr ? 'إيقاف مؤقت' : 'Pause'}
              className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Pause className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                {copy.nowPlayingMini} · {displayTrackMunshid}
              </div>
              <div className="text-sm font-bold truncate">{displayTrackTitle}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleOpenMaster(activeTrack.munshidId)}
            className="px-3 py-1.5 rounded-xl border border-[var(--zahed-gold)]/70 bg-white/10 hover:bg-white/20 text-[var(--zahed-gold)] text-xs font-bold cursor-pointer"
          >
            {copy.openFullArchive}
          </button>
        </div>
      )}

      {/* =====================================================================
          VIEW 1: SPACIOUS 43-MASTER DIRECTORY GRID (NO TRACK WALL CLUTTER!)
         ===================================================================== */}
      {!showTracksView ? (
        <div className="p-4 sm:p-6 space-y-5">
          {/* Header & Quick Driving/Playlist Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Headphones className="w-5 h-5 text-[var(--accent-gold)] shrink-0" />
                <span>{copy.chooseMasterTitle}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {copy.chooseMasterHint}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  stopAllTranslationVoice();
                  audioRef.current?.pause();
                  setDrivingSource('ibtihalat');
                  setDrivingOpen(true);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Car className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span>{isAr ? 'وضع السيارة' : 'Driving Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  stopAllTranslationVoice();
                  audioRef.current?.pause();
                  setDrivingSource(playlistIds.size > 0 ? 'playlist' : 'ibtihalat');
                  setDrivingOpen(true);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 fill-current text-[var(--zahed-gold)]" />
                <span>{isAr ? `قائمتي (${playlistIds.size})` : `Playlist (${playlistIds.size})`}</span>
              </button>
            </div>
          </div>

          {/* Era / School Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `${copy.allMasters} (${MUNSHID_PROFILES.length})` },
                { id: 'pioneers', label: copy.pioneers },
                { id: 'golden_radio', label: copy.goldenRadio },
                { id: 'fajr_masters', label: copy.fajrMasters },
                { id: 'contemporary_shami', label: copy.contemporaryShami },
                { id: 'duas', label: copy.duas },
                { id: 'ramadan', label: copy.ramadan },
              ] as Array<{ id: 'all' | MunshidEra | 'ramadan'; label: string }>
            ).map((tab) => {
              const active = selectedEra === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedEra(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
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

          {/* LARGE, SPACIOUS, UNCLIPPED 43-MASTER DIRECTORY GRID */}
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
                    {isAr ? master.countryAr : master.countryEn}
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
           VIEW 2: OPENED SHEIKH WORKSPACE (PLAYER + FULL LIVE ARCHIVE TRACKS)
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
                {copy.backToAllMasters} ({MUNSHID_PROFILES.length})
              </span>
            </button>

            {activeMasterProfile ? (
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span>{isAr ? activeMasterProfile.ar : activeMasterProfile.en}</span>
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="font-bold text-[var(--accent-primary)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {liveLoading && filteredTracks.length === 0
                    ? copy.loadingArchive
                    : copy.tracksCount(Math.max(filteredTracks.length, liveTotalAvailable))}
                </span>
              </div>
            ) : (
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                {selectedEra === 'ramadan'
                  ? copy.ramadan
                  : `${copy.tracksCount(filteredTracks.length)}`}
              </div>
            )}
          </div>

          {/* Active Now-Playing Sanctuary Card */}
          <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="text-[11px] font-bold text-[var(--zahed-gold)] flex flex-wrap items-center gap-1.5">
                  <span>{displayTrackMunshid}</span>
                  <span>·</span>
                  <span>{kindLabel(activeTrack.kind)}</span>
                </div>
                <h2 className="font-editorial text-lg sm:text-2xl font-bold leading-snug">
                  {displayTrackTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed">
                  «{locale === 'ar' ? activeTrack.excerptAr : displayStanzas[0] || activeTrack.excerptAr}»
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0 self-start">
                <button
                  type="button"
                  onClick={() => {
                    stopAllTranslationVoice();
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
                    stopAllTranslationVoice();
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

            {/* Sequential Voice Translation Active Banner */}
            {translationPhase === 'speaking' && (
              <div className="rounded-xl border border-[var(--zahed-gold)]/60 bg-white/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--zahed-gold)]">
                  {ttsLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : (
                    <Volume2 className="w-4 h-4 shrink-0" />
                  )}
                  <span>{copy.speakingTranslation}</span>
                </div>
                {!isReadingMeaningOnly && (
                  <button
                    type="button"
                    onClick={handleSkipTranslationToSheikh}
                    className="px-2.5 py-1 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer hover:opacity-95"
                  >
                    {copy.skipToSheikh}
                  </button>
                )}
              </div>
            )}

            {/* Scrubber & Transport */}
            <div className="space-y-2">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={Math.min(currentTime, duration || 100)}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (audioRef.current) audioRef.current.currentTime = val;
                  setCurrentTime(val);
                  const nextIdx = stanzaCuePoints.findIndex((sec) => sec > val + 2);
                  nextStanzaCursorRef.current = nextIdx < 0 ? stanzaCuePoints.length : nextIdx;
                }}
                aria-label={isAr ? 'شريط التقديم' : 'Seek audio'}
                className="w-full accent-[var(--zahed-gold)] cursor-pointer"
              />
              <div className="flex items-center justify-between text-[11px] text-[var(--zahed-ivory)]/75 tabular-nums">
                <span>{formatAudioSeconds(currentTime)}</span>
                <span className="inline-flex items-center gap-1 text-[var(--zahed-gold)]/90">
                  <Moon className="w-3 h-3" />
                  <span>{copy.autoSavedHint}</span>
                </span>
                <span>{duration > 0 ? formatAudioSeconds(duration) : activeTrack.duration}</span>
              </div>
            </div>

            {/* Transport + Voice Translation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 mx-auto sm:mx-0">
                <button
                  type="button"
                  onClick={() => playStep(-1)}
                  aria-label={isAr ? 'السابق' : 'Previous'}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => void togglePlayPause()}
                  aria-label={isPlaying || translationPhase === 'speaking' ? (isAr ? 'إيقاف مؤقت' : 'Pause') : isAr ? 'تشغيل' : 'Play'}
                  className="w-12 h-12 rounded-2xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 inline-flex items-center justify-center shadow-lg cursor-pointer"
                >
                  {isLoadingAudio ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : isPlaying || translationPhase === 'speaking' ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => playStep(1)}
                  aria-label={isAr ? 'التالي' : 'Next'}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 w-full sm:w-auto">
                {locale !== 'ar' && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = !alternatingVoiceMode;
                      setAlternatingVoiceMode(next);
                      if (!next && translationPhase === 'speaking' && !isReadingMeaningOnly) {
                        handleSkipTranslationToSheikh();
                      }
                    }}
                    title={copy.altVoiceDesc}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      alternatingVoiceMode
                        ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : 'border border-white/25 bg-white/10 text-[var(--zahed-ivory)] hover:bg-white/20'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span>{alternatingVoiceMode ? copy.altVoiceOn : copy.altVoiceOff}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void handleReadMeaningAloud()}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    isReadingMeaningOnly
                      ? 'bg-amber-400 text-[var(--zahed-midnight)]'
                      : 'border border-white/25 bg-white/10 text-[var(--zahed-ivory)] hover:bg-white/20'
                  }`}
                >
                  {isReadingMeaningOnly ? (
                    <VolumeX className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{isReadingMeaningOnly ? copy.stopMeaning : copy.listenMeaning}</span>
                </button>
              </div>
            </div>

            {audioError && (
              <p className="text-center text-xs text-amber-300 font-medium">{audioError}</p>
            )}

            {/* Automatic Written Lyrics & 9-Language Translation Panel */}
            <div className="rounded-xl border border-white/15 bg-black/20 p-3.5 sm:p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-gold)]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{copy.textAndTranslation}</span>
                </span>
                <span className="text-[var(--zahed-ivory)]/70">{copy.autoTranslatedNote}</span>
              </div>

              <div className="space-y-2">
                {rawStanzasAr.map((arLine, idx) => {
                  const isHighlighted = activeStanzaIdx === idx && translationPhase === 'speaking';
                  const translatedLine = displayStanzas[idx];
                  return (
                    <div
                      key={`${activeTrack.id}-stanza-${idx}`}
                      className={`rounded-lg px-3 py-2 transition-colors ${
                        isHighlighted
                          ? 'bg-[var(--zahed-gold)]/25 border border-[var(--zahed-gold)]/80'
                          : 'bg-white/5 border border-white/10'
                      }`}
                    >
                      <p
                        dir="rtl"
                        className="font-editorial text-sm sm:text-base text-[var(--zahed-ivory)] leading-relaxed"
                      >
                        {arLine}
                      </p>
                      {locale !== 'ar' && translatedLine && translatedLine !== arLine && (
                        <p className="mt-1 text-xs sm:text-sm text-[var(--zahed-gold)]/95 leading-relaxed">
                          {translatedLine}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sheikh's Full Recordings List */}
          <div className="p-4 sm:p-6 space-y-4">
            {/* Sheikh Bio + In-Sheikh Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {activeMasterProfile ? (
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
                  {selectedEra === 'ramadan' ? copy.ramadan : searchQuery}
                </h3>
              )}

              <div className="relative w-full sm:w-72 shrink-0">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="search"
                  value={selectedMunshid !== 'all' ? masterFilterQuery : searchQuery}
                  onChange={(e) =>
                    selectedMunshid !== 'all'
                      ? setMasterFilterQuery(e.target.value)
                      : setSearchQuery(e.target.value)
                  }
                  placeholder={
                    selectedMunshid !== 'all' ? copy.filterInsideMaster : copy.searchPlaceholder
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
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 p-6 text-center text-sm text-[var(--text-secondary)]">
                {copy.noMatches}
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
                            className={`text-[11px] leading-snug ${
                              isCurrent ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {isAr ? track.munshidAr : track.munshidEn} · {track.duration}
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
                          <Star
                            className={`w-3.5 h-3.5 ${playlistIds.has(track.id) ? 'fill-current' : ''}`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => void handleDownloadOffline(track, e)}
                          aria-label={isCached ? (isAr ? 'تم الحفظ أوفلاين' : 'Saved') : isAr ? 'حفظ بدون إنترنت' : 'Save offline'}
                          title={isCached ? (isAr ? 'تم الحفظ أوفلاين' : 'Saved') : isAr ? 'حفظ بدون إنترنت' : 'Save offline'}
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
                          {isCurrent && (isPlaying || translationPhase === 'speaking') ? (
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

            {/* Load More Recordings Button for 100+ Archive Expansion */}
            {selectedMunshid !== 'all' && liveHasMore && (
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  disabled={liveLoadingMore}
                  onClick={() => void handleLoadMoreForMaster()}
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
