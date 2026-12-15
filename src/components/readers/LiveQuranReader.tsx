import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  Feather,
  Film,
  Globe,
  GraduationCap,
  Headphones,
  History,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  Moon,
  Palette,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Repeat,
  Search,
  Share2,
  Trash2,
  Video,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBackgroundAudio, type SleepTimerMode } from '../../context/BackgroundAudioContext';
import { useContent } from '../../context/ContentContext';
import { QuickTadabburDrawer } from '../library/QuickTadabburDrawer';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import { LOCALE_MAP, type AppLocale } from '../../i18n/languages';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';
import { matchesArabicNameSmart, normalizeArabicText } from '../../lib/arabicSearch';
import { getPublicSiteOrigin } from '../../lib/cleanRoutes';
import {
  ARABIC_ALPHABET_LETTERS,
  classifyMp3Reciter,
  filterAndSortReciters,
  RECITER_SCHOOL_TABS,
  type Mp3QuranReciterItem,
  type ReciterSchoolId,
  type ReciterSortId,
} from '../../lib/reciterDirectoryService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { searchAllQuranAyahs, type QuranSearchHit } from '../../lib/quranSearchService';
import {
  cacheAudioUrlInBackground,
  clearOfflineQuranCache,
  getCachedAudioObjectUrl,
  getCachedJson,
  getSurahOfflineCacheKey,
  loadLastQuranPosition,
  loadOfflineStats,
  loadQuranBookmarks,
  loadQuranScriptPref,
  loadReaderPaperTone,
  OFFLINE_RECITERS,
  putCachedJson,
  QURAN_SCRIPT_OPTIONS,
  refreshOfflineAudioCount,
  removeQuranBookmark,
  saveLastQuranPosition,
  saveQuranScriptPref,
  saveReaderPaperTone,
  toggleQuranBookmark,
  updateQuranMediaSession,
  type OfflineCacheStats,
  type QuranBookmarkItem,
  type QuranLastPosition,
  type QuranScriptId,
  type ReaderPaperTone,
} from '../../lib/quranOfflineService';
import { fetchShaarawyWrittenTafsir } from '../../lib/shaarawyService';
import { MushafPageModal } from './MushafPageModal';
import { InlineMushafBookView } from './InlineMushafBookView';
import { QuranOfflineDownloadModal } from './QuranOfflineDownloadModal';
import { ShaarawyInAppPlayer } from './ShaarawyInAppPlayer';
import { QuranMemorizationTrainer } from '../quran/QuranMemorizationTrainer';
import { PageBriefTipCard } from '../common/PageBriefTipCard';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import {
  AUDIO_CONFLICT_EVENT,
  notifyExternalAudioStarted,
} from '../../lib/offlineSpeechService';
import { requireSignedInForFeature } from '../../lib/guestAuthGate';
import islamicSciencesBannerImg from '../../assets/images/zahed_islamic_sciences_banner_1796695457997.jpg';
import sanctuaryBannerImg from '../../assets/images/zahed_library_sanctuary_banner_1796695457708.jpg';

interface LiveQuranReaderProps {
  mode: 'mushaf' | 'tafsir' | 'audio';
  initialSchool?: ReciterSchoolId;
  initialSurah?: number;
  initialAyah?: number;
  initialOpenHifz?: boolean;
  initialLaunchMode?: 'read_only' | 'read_and_listen';
}

type TafsirBookId =
  | 'muyassar'
  | 'jalalayn'
  | 'waseet'
  | 'ibn_kathir'
  | 'saadi'
  | 'qurtubi'
  | 'shaarawy';

interface AyahItem {
  number: number; // global ayah number 1..6236
  numberInSurah: number;
  text: string;
  juz: number;
  page: number;
  tafsirMuyassar: string;
  tafsirJalalayn: string;
  tafsirWaseet: string;
  translationEn: string;
}

interface VerseReciterOption {
  id: string;
  bitrate: 64 | 128;
  everyAyahFolder: string;
  quranicAudioFolder?: string;
  nameAr: string;
  nameEn: string;
  schoolAr: string;
  schoolEn: string;
  surahUrl: string;
}

/**
 * 15 Verified Verse-by-Verse & Full-Surah Reciters
 * Primary CDNs are Google Cloud Storage (everyayah.com & download.quranicaudio.com — HTTP 200, full CORS, Range 206)
 * with secondary failover to mp3quran.net & cdn.islamic.network.
 */
const VERSE_RECITERS: VerseReciterOption[] = [
  {
    id: 'ar.husary',
    bitrate: 128,
    everyAyahFolder: 'Husary_128kbps',
    quranicAudioFolder: 'mahmood_khaleel_al-husaree',
    nameAr: 'الشيخ محمود خليل الحصري (مرتّل)',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary (Murattal)',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1',
  },
  {
    id: 'ar.husarymujawwad',
    bitrate: 128,
    everyAyahFolder: 'Husary_Mujawwad_64kbps',
    quranicAudioFolder: 'mahmood_khaleel_al-husaree_iza3a',
    nameAr: 'الشيخ محمود خليل الحصري (مجوّد)',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary (Mujawwad)',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r2',
  },
  {
    id: 'ar.abdulsamad',
    bitrate: 128,
    everyAyahFolder: 'Abdul_Basit_Mujawwad_128kbps',
    quranicAudioFolder: 'abdulbaset_mujawwad',
    nameAr: 'الشيخ عبد الباسط عبد الصمد (مجوّد)',
    nameEn: 'Sheikh Abdul Basit Abdus Samad (Mujawwad)',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1',
  },
  {
    id: 'ar.abdulbasitmurattal',
    bitrate: 128,
    everyAyahFolder: 'Abdul_Basit_Murattal_192kbps',
    quranicAudioFolder: 'abdul_baset',
    nameAr: 'الشيخ عبد الباسط عبد الصمد (مرتّل)',
    nameEn: 'Sheikh Abdul Basit Abdus Samad (Murattal)',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3',
  },
  {
    id: 'ar.muhammadjibreel',
    bitrate: 128,
    everyAyahFolder: 'Muhammad_Jibreel_128kbps',
    quranicAudioFolder: 'muhammad_jibreel/complete',
    nameAr: 'الشيخ محمد جبريل',
    nameEn: 'Sheikh Muhammad Jibreel',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1',
  },
  {
    id: 'ar.alafasy',
    bitrate: 128,
    everyAyahFolder: 'Alafasy_128kbps',
    quranicAudioFolder: 'mishaari_raashid_al_3afaasee',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameEn: 'Sheikh Mishary Rashid Alafasy',
    schoolAr: 'حفص عن عاصم',
    schoolEn: 'Hafs an Asim',
    surahUrl: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1',
  },
  {
    id: 'ar.mahermuaiqly',
    bitrate: 128,
    everyAyahFolder: 'MaherAlMuaiqly128kbps',
    quranicAudioFolder: 'maher_256',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    schoolAr: 'الحرم المكي',
    schoolEn: 'Masjid Al-Haram',
    surahUrl: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r3',
  },
  {
    id: 'ar.abdurrahmaansudais',
    bitrate: 64,
    everyAyahFolder: 'Abdurrahmaan_As-Sudais_192kbps',
    quranicAudioFolder: 'abdurrahmaan_as-sudays',
    nameAr: 'الشيخ عبد الرحمن السديس',
    nameEn: 'Sheikh Abdur-Rahman As-Sudais',
    schoolAr: 'الحرم المكي',
    schoolEn: 'Masjid Al-Haram',
    surahUrl: 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1',
  },
  {
    id: 'ar.saoodshuraym',
    bitrate: 64,
    everyAyahFolder: 'Saood_ash-Shuraym_128kbps',
    quranicAudioFolder: 'sa3ood_al-shuraym',
    nameAr: 'الشيخ سعود الشريم',
    nameEn: 'Sheikh Saud Al-Shuraim',
    schoolAr: 'الحرم المكي',
    schoolEn: 'Masjid Al-Haram',
    surahUrl: 'https://cdn.mp3quran.net/audio/saud-shuraim/r1',
  },
  {
    id: 'ar.hudhaify',
    bitrate: 128,
    everyAyahFolder: 'Hudhaify_128kbps',
    quranicAudioFolder: 'huthayfi',
    nameAr: 'الشيخ علي بن عبد الرحمن الحذيفي',
    nameEn: 'Sheikh Ali Al-Hudhaify',
    schoolAr: 'المسجد النبوي',
    schoolEn: 'Masjid An-Nabawi',
    surahUrl: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r1',
  },
  {
    id: 'ar.muhammadayyoub',
    bitrate: 128,
    everyAyahFolder: 'Muhammad_Ayyoub_128kbps',
    quranicAudioFolder: 'muhammad_ayyoob',
    nameAr: 'الشيخ محمد أيوب',
    nameEn: 'Sheikh Muhammad Ayyub',
    schoolAr: 'المسجد النبوي',
    schoolEn: 'Masjid An-Nabawi',
    surahUrl: 'https://cdn.mp3quran.net/audio/muhammad-ayyub/r2',
  },
  {
    id: 'ar.aymanswoaid',
    bitrate: 64,
    everyAyahFolder: 'Ayman_Sowaid_64kbps',
    nameAr: 'الشيخ أيمن رشدي سويد',
    nameEn: 'Sheikh Ayman Suwaid',
    schoolAr: 'التلاوة التعليمية والتجويد',
    schoolEn: 'Tajweed & Teaching',
    surahUrl: 'https://server15.mp3quran.net/a-rushdi/Almusshaf-Al-Mo-lim',
  },
  {
    id: 'ar.shaatree',
    bitrate: 128,
    everyAyahFolder: 'Abu_Bakr_Ash-Shaatree_128kbps',
    quranicAudioFolder: 'abu_bakr_ash-shaatree',
    nameAr: 'الشيخ أبو بكر الشاطري',
    nameEn: 'Sheikh Abu Bakr Al-Shatri',
    schoolAr: 'حفص عن عاصم',
    schoolEn: 'Hafs an Asim',
    surahUrl: 'https://cdn.mp3quran.net/audio/abubakr-shatri/r1',
  },
  {
    id: 'ar.ahmedajamy',
    bitrate: 128,
    everyAyahFolder: 'ahmed_ibn_ali_al_ajamy_128kbps',
    quranicAudioFolder: 'ahmed_ibn_3ali_al-3ajamy',
    nameAr: 'الشيخ أحمد بن علي العجمي',
    nameEn: 'Sheikh Ahmed Al-Ajamy',
    schoolAr: 'حفص عن عاصم',
    schoolEn: 'Hafs an Asim',
    surahUrl: 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1',
  },
  {
    id: 'ar.hanirifai',
    bitrate: 64,
    everyAyahFolder: 'Hani_Rifai_192kbps',
    quranicAudioFolder: 'rifai',
    nameAr: 'الشيخ هاني الرفاعي',
    nameEn: 'Sheikh Hani Ar-Rifai',
    schoolAr: 'حفص عن عاصم',
    schoolEn: 'Hafs an Asim',
    surahUrl: 'https://cdn.mp3quran.net/audio/hani-rifai/r1',
  },
  {
    id: 'ar.abdullahbasfar',
    bitrate: 64,
    everyAyahFolder: 'Abdullah_Basfar_192kbps',
    quranicAudioFolder: 'abdullaah_basfar',
    nameAr: 'الشيخ عبد الله بصفر',
    nameEn: 'Sheikh Abdullah Basfar',
    schoolAr: 'حفص عن عاصم',
    schoolEn: 'Hafs an Asim',
    surahUrl: 'https://cdn.mp3quran.net/audio/abdullah-basfar/r1',
  },
  {
    id: 'ar.minshawi',
    bitrate: 128,
    everyAyahFolder: 'Minshawy_Murattal_128kbps',
    quranicAudioFolder: 'muhammad_siddeeq_al-minshaawee',
    nameAr: 'الشيخ محمد صديق المنشاوي (مرتّل)',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi (Murattal)',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1',
  },
  {
    id: 'ar.minshawimujawwad',
    bitrate: 128,
    everyAyahFolder: 'Minshawy_Mujawwad_192kbps',
    quranicAudioFolder: 'minshawi_mujawwad',
    nameAr: 'الشيخ محمد صديق المنشاوي (مجوّد)',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi (Mujawwad)',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r2',
  },
  {
    id: 'ar.mahmoudbanna',
    bitrate: 64,
    everyAyahFolder: 'mahmoud_ali_al_banna_32kbps',
    nameAr: 'الشيخ محمود علي البنا',
    nameEn: 'Sheikh Mahmoud Ali Al-Banna',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/mahmoud-banna/r1',
  },
  {
    id: 'ar.mustafaismail',
    bitrate: 64,
    everyAyahFolder: 'Mustafa_Ismail_48kbps',
    nameAr: 'الشيخ مصطفى إسماعيل',
    nameEn: 'Sheikh Mustafa Ismail',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/mustafa-ismail/r1',
  },
  {
    id: 'ar.tablawi',
    bitrate: 128,
    everyAyahFolder: 'Mohammad_al_Tablaway_128kbps',
    nameAr: 'الشيخ محمد محمود الطبلاوي',
    nameEn: 'Sheikh Muhammad Mahmoud Al-Tablawi',
    schoolAr: 'المدرسة المصرية',
    schoolEn: 'Egyptian School',
    surahUrl: 'https://cdn.mp3quran.net/audio/muhammad-tablawi/r1',
  },
  {
    id: 'ar.husarymuallim',
    bitrate: 128,
    everyAyahFolder: 'Husary_Muallim_128kbps',
    nameAr: 'الشيخ محمود خليل الحصري (المعلم)',
    nameEn: 'Sheikh Al-Husary (Muallim / Teaching)',
    schoolAr: 'المصحف المعلم · المدرسة المصرية',
    schoolEn: 'Teaching (Muallim) · Egyptian',
    surahUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1',
  },
  {
    id: 'ar.yasserdosari',
    bitrate: 128,
    everyAyahFolder: 'Yasser_Ad-Dussary_128kbps',
    nameAr: 'الشيخ ياسر الدوسري',
    nameEn: 'Sheikh Yasser Al-Dosari',
    schoolAr: 'الحرم المكي',
    schoolEn: 'Masjid Al-Haram',
    surahUrl: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1',
  },
  {
    id: 'ar.nasserqatami',
    bitrate: 128,
    everyAyahFolder: 'Nasser_Alqatami_128kbps',
    nameAr: 'الشيخ ناصر القطامي',
    nameEn: 'Sheikh Nasser Al-Qatami',
    schoolAr: 'السعودية',
    schoolEn: 'Saudi School',
    surahUrl: 'https://cdn.mp3quran.net/audio/nasser-qatami/r1',
  },
  {
    id: 'ar.saadghamdi',
    bitrate: 64,
    everyAyahFolder: 'Ghamadi_40kbps',
    quranicAudioFolder: 'sa3d_al-ghaamidi/complete',
    nameAr: 'الشيخ سعد الغامدي',
    nameEn: 'Sheikh Saad Al-Ghamdi',
    schoolAr: 'السعودية',
    schoolEn: 'Saudi School',
    surahUrl: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1',
  },
  {
    id: 'ar.faresabbad',
    bitrate: 64,
    everyAyahFolder: 'Fares_Abbad_64kbps',
    quranicAudioFolder: 'fares',
    nameAr: 'الشيخ فارس عباد',
    nameEn: 'Sheikh Fares Abbad',
    schoolAr: 'المدرسة الخليجية',
    schoolEn: 'Gulf School',
    surahUrl: 'https://cdn.mp3quran.net/audio/fares-abbad/r1',
  },
  {
    id: 'ar.abdullahmatroud',
    bitrate: 128,
    everyAyahFolder: 'Abdullah_Matroud_128kbps',
    nameAr: 'الشيخ عبد الله مطرود',
    nameEn: 'Sheikh Abdullah Matroud',
    schoolAr: 'السعودية',
    schoolEn: 'Saudi School',
    surahUrl: 'https://cdn.mp3quran.net/audio/abdullah-matrood/r1',
  },
];

const TAFSIR_BOOKS: Array<{
  id: TafsirBookId;
  ar: string;
  en: string;
  sourceAr: string;
}> = [
  {
    id: 'muyassar',
    ar: 'التفسير الميسّر (مجمع الملك فهد)',
    en: 'Al-Muyassar Tafsir',
    sourceAr: 'التفسير الميسّر — مجمع الملك فهد لطباعة المصحف الشريف',
  },
  {
    id: 'jalalayn',
    ar: 'تفسير الجلالين',
    en: 'Tafsir Al-Jalalayn',
    sourceAr: 'تفسير الجلالين — الإمامان جلال الدين المحلي وجلال الدين السيوطي',
  },
  {
    id: 'waseet',
    ar: 'التفسير الوسيط — الشيخ محمد سيد طنطاوي (شيخ الأزهر)',
    en: 'Al-Wasit (Sheikh Tantawy, Al-Azhar)',
    sourceAr: 'التفسير الوسيط للقرآن الكريم — الإمام الأكبر الشيخ محمد سيد طنطاوي',
  },
  {
    id: 'ibn_kathir',
    ar: 'تفسير ابن كثير',
    en: 'Tafsir Ibn Kathir',
    sourceAr: 'تفسير القرآن العظيم — الحافظ عماد الدين ابن كثير',
  },
  {
    id: 'saadi',
    ar: 'تفسير السعدي',
    en: 'Tafsir Al-Saadi',
    sourceAr: 'تيسير الكريم الرحمن في تفسير كلام المنان — العلامة السعدي',
  },
  {
    id: 'qurtubi',
    ar: 'تفسير القرطبي',
    en: 'Tafsir Al-Qurtubi',
    sourceAr: 'الجامع لأحكام القرآن — الإمام القرطبي',
  },
  {
    id: 'shaarawy',
    ar: 'خواطر الشيخ محمد متولي الشعراوي',
    en: 'Sheikh Al-Shaarawy Reflections',
    sourceAr: 'خواطر فضيلة الشيخ محمد متولي الشعراوي حول القرآن الكريم',
  },
];

function padSurah(num: number): string {
  return String(num).padStart(3, '0');
}

export const LiveQuranReader: React.FC<LiveQuranReaderProps> = ({
  mode,
  initialSchool,
  initialSurah,
  initialAyah,
  initialOpenHifz = false,
  initialLaunchMode,
}) => {
  const { lang, locale, navigate } = useApp();
  const { publishedEntries } = useContent();
  const {
    startTrack: startBgQuranTrack,
    track: activeBgTrack,
    isPlaying: isBgPlaying,
    sleepTimerMode,
    setSleepTimer,
  } = useBackgroundAudio();
  const isAr = lang === 'ar';

  // Translation & Tafsir language syncs automatically with the global app language (top Globe menu or Account/Library)
  const translationLocale: AppLocale = locale;
  const activeLocaleDef = LOCALE_MAP[translationLocale];

  // Core Surah & Ayah state
  const [selectedSurah, setSelectedSurah] = useState<number>(initialSurah || 1);
  const [activeAyahIndex, setActiveAyahIndex] = useState<number>(0);
  const [pendingTargetAyah, setPendingTargetAyah] = useState<number | null>(initialAyah || null);
  const [surahSearch, setSurahSearch] = useState('');

  // Clean Collapsible Accordion Drawers (no infinite vertical scroll walls!)
  const [indexDrawerOpen, setIndexDrawerOpen] = useState<boolean>(false);
  const [indexDrawerTab, setIndexDrawerTab] = useState<'ayahs' | 'surahs'>('ayahs');
  const [tafsirDrawerOpen, setTafsirDrawerOpen] = useState<boolean>(true);
  const [fullSurahDrawerOpen, setFullSurahDrawerOpen] = useState<boolean>(false);
  const [hifzTrainerOpen, setHifzTrainerOpen] = useState<boolean>(initialOpenHifz);
  const [tadabburOpen, setTadabburOpen] = useState<boolean>(false);

  useEffect(() => {
    if (initialOpenHifz) setHifzTrainerOpen(true);
  }, [initialOpenHifz]);

  // Smart All-Quran Search state (by word, typo-tolerant, or Surah:Ayah)
  const [globalQuery, setGlobalQuery] = useState('');
  const [globalHits, setGlobalHits] = useState<QuranSearchHit[]>([]);
  const [searchingGlobal, setSearchingGlobal] = useState(false);
  const [globalSearchDone, setGlobalSearchDone] = useState(false);

  // Reciters & Tafsir state
  const [verseReciterId, setVerseReciterId] = useState<string>('ar.husary');
  const [tafsirBook, setTafsirBook] = useState<TafsirBookId>('muyassar');
  const [autoContinueSurah, setAutoContinueSurah] = useState<boolean>(true);

  // Cinema "مشاهدة واستماع" Synchronized Stage Mode
  const [cinemaOpen, setCinemaOpen] = useState<boolean>(false);
  const [cinemaExpanded, setCinemaExpanded] = useState<boolean>(false);
  const [cinemaShowTafsirDrawer, setCinemaShowTafsirDrawer] = useState<boolean>(false);
  const [cinemaBackdrop, setCinemaBackdrop] = useState<'sanctuary' | 'emerald' | 'parchment' | 'midnight'>('sanctuary');
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);
  const [repeatAyah, setRepeatAyah] = useState<boolean>(false);
  const [wirdReadOnlyMode, setWirdReadOnlyMode] = useState<boolean>(
    initialLaunchMode === 'read_only'
  );
  const [echoPauseEnabled, setEchoPauseEnabled] = useState<boolean>(
    initialLaunchMode === 'read_and_listen'
  );
  const [echoCountdownSec, setEchoCountdownSec] = useState<number | null>(null);
  const [cinemaFontScale, setCinemaFontScale] = useState<'md' | 'lg' | 'xl'>('lg');
  const [shareMenuOpen, setShareMenuOpen] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);
  const [shaarawyPlayerOpen, setShaarawyPlayerOpen] = useState<boolean>(false);
  const [mushafOpen, setMushafOpen] = useState<boolean>(false);
  const [offlineModalOpen, setOfflineModalOpen] = useState<boolean>(false);
  const [quranScript, setQuranScript] = useState<QuranScriptId>(() => loadQuranScriptPref());
  const [readerPaperTone, setReaderPaperTone] = useState<ReaderPaperTone>(() => loadReaderPaperTone());

  useEffect(() => {
    const onToneChange = () => setReaderPaperTone(loadReaderPaperTone());
    window.addEventListener('zahed:paper-tone-changed', onToneChange);
    return () => window.removeEventListener('zahed:paper-tone-changed', onToneChange);
  }, []);

  // Offline Cache, Auto-Resume Last Position & Custom Stopping Bookmarks
  const [resumeBannerPos, setResumeBannerPos] = useState<QuranLastPosition | null>(() =>
    loadLastQuranPosition()
  );
  const [resumeDismissed, setResumeDismissed] = useState<boolean>(false);
  const [bookmarks, setBookmarks] = useState<QuranBookmarkItem[]>(() => loadQuranBookmarks());
  const [bookmarksDrawerOpen, setBookmarksDrawerOpen] = useState<boolean>(false);
  const [offlineStats, setOfflineStats] = useState<OfflineCacheStats>(() => loadOfflineStats());
  const [cachingSurahOffline, setCachingSurahOffline] = useState<boolean>(false);
  const [offlineFeedback, setOfflineFeedback] = useState<string | null>(null);
  const [resolvedSurahAudioSrc, setResolvedSurahAudioSrc] = useState<string | null>(null);

  // Verses, Extended Tafsir, Certified Multi-Locale Translations & Written Sheikh Al-Shaarawy caches
  const [ayahs, setAyahs] = useState<AyahItem[]>([]);
  const [localeTranslationMap, setLocaleTranslationMap] = useState<Record<string, Record<number, string>>>({});
  const [localeTafsirMap, setLocaleTafsirMap] = useState<Record<string, Record<number, string>>>({});
  const [localeTransLoading, setLocaleTransLoading] = useState<boolean>(false);
  const [extraTafsirMap, setExtraTafsirMap] = useState<Record<string, Record<number, string>>>({});
  const [extraTafsirLoading, setExtraTafsirLoading] = useState<boolean>(false);
  const [shaarawyWrittenMap, setShaarawyWrittenMap] = useState<Record<string, string>>({});
  const [shaarawyLoadingKey, setShaarawyLoadingKey] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Audio playback state
  const [playingAyahGlobal, setPlayingAyahGlobal] = useState<number | null>(null);
  const [ayahAudioStatus, setAyahAudioStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const [isSurahPlaying, setIsSurahPlaying] = useState<boolean>(false);
  const [surahSrcIndex, setSurahSrcIndex] = useState<number>(0);
  const [surahAudioError, setSurahAudioError] = useState<string | null>(null);

  // Audio Studio & Global Reciter Directory: 250+ Verified Reciters (including Al-Mushaf Al-Muallim)
  const [mp3Reciters, setMp3Reciters] = useState<Mp3QuranReciterItem[]>([]);
  const [mp3Loading, setMp3Loading] = useState<boolean>(false);
  const [mp3Search, setMp3Search] = useState<string>('');
  const [mp3School, setMp3School] = useState<ReciterSchoolId>(initialSchool || 'all');
  const [mp3Sort, setMp3Sort] = useState<ReciterSortId>('school_era_asc');
  const [mp3Letter, setMp3Letter] = useState<string>('');
  const [reciterSwitchNote, setReciterSwitchNote] = useState<string | null>(null);
  const [reciterPickerOpen, setReciterPickerOpen] = useState<boolean>(false);
  const [reciterPickerTab, setReciterPickerTab] = useState<'all244' | 'verse'>('all244');
  const [customSurahReciter, setCustomSurahReciter] = useState<Mp3QuranReciterItem | null>(null);
  const [selectedMp3Reciter, setSelectedMp3Reciter] = useState<Mp3QuranReciterItem>({
    id: 118,
    uid: '118_primary',
    name: isAr ? 'محمود خليل الحصري (مرتّل)' : 'Mahmoud Khalil Al-Husary (Murattal)',
    server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/',
    rewaya: isAr ? 'حفص عن عاصم - مرتل' : 'Hafs An Asim - Murattal',
    surahSet: new Set(Array.from({ length: 114 }, (_, i) => i + 1)),
    school: 'egyptian',
    isMuallim: false,
    isMujawwad: false,
    isRare: true,
    eraRank: 1917,
    firstLetter: 'م',
  });

  useEffect(() => {
    if (initialSchool) {
      setMp3School(initialSchool);
    }
  }, [initialSchool]);

  useEffect(() => {
    if (initialSurah && initialSurah >= 1 && initialSurah <= 114) {
      setSelectedSurah(initialSurah);
      setPendingTargetAyah(initialAyah || 1);
    }
  }, [initialSurah, initialAyah]);

  const surahAudioRef = useRef<HTMLAudioElement | null>(null);
  const ayahAudioRef = useRef<HTMLAudioElement | null>(null);
  const playSessionIdRef = useRef<number>(0);
  const wantSurahPlayRef = useRef<boolean>(false);
  const cinemaStageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const autoAdvanceRef = useRef(autoAdvance);
  const repeatAyahRef = useRef(repeatAyah);
  const echoPauseEnabledRef = useRef(echoPauseEnabled);
  const echoTimerRef = useRef<number | null>(null);
  const ayahsRef = useRef(ayahs);
  const selectedSurahRef = useRef(selectedSurah);
  const verseReciterRef = useRef(verseReciterId);
  const positionDirtyRef = useRef<boolean>(false);
  const cachedAudioUrlsRef = useRef<Map<string, string>>(new Map());

  autoAdvanceRef.current = autoAdvance;
  repeatAyahRef.current = repeatAyah;
  echoPauseEnabledRef.current = echoPauseEnabled;
  ayahsRef.current = ayahs;
  selectedSurahRef.current = selectedSurah;
  verseReciterRef.current = verseReciterId;

  const currentSurahMeta = useMemo(
    () => QURAN_SURAHS.find((s) => s.number === selectedSurah) || QURAN_SURAHS[0],
    [selectedSurah]
  );

  const currentVerseReciter = useMemo(
    () => VERSE_RECITERS.find((r) => r.id === verseReciterId) || VERSE_RECITERS[0],
    [verseReciterId]
  );

  const activeAyah = ayahs[activeAyahIndex] || ayahs[0] || null;

  // 1. Load ALL 244+ verified reciters + ALL distinct recitation styles (Murattal, Mujawwad, Muallim, Historic Rare)
  useEffect(() => {
    let mounted = true;
    const apiLang = isAr ? 'ar' : 'eng';
    const cacheKey = `zahed_mp3quran_reciters_v3_${apiLang}`;

    try {
      const cachedRaw = localStorage.getItem(cacheKey);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as Array<{
          id: number;
          uid: string;
          name: string;
          server: string;
          rewaya: string;
          surahs: number[];
        }>;
        if (Array.isArray(parsed) && parsed.length > 50) {
          setMp3Reciters(
            parsed.map((item) => {
              const meta = classifyMp3Reciter(item.id, item.name, item.rewaya);
              return {
                id: item.id,
                uid: item.uid || `${item.id}_p`,
                name: item.name,
                server: item.server,
                rewaya: item.rewaya,
                surahSet: new Set(item.surahs),
                ...meta,
              };
            })
          );
        }
      }
    } catch {
      // ignore cache errors
    }

    setMp3Loading(true);
    fetch(`https://www.mp3quran.net/api/v3/reciters?language=${apiLang}`)
      .then((r) => r.json())
      .then((json) => {
        if (!mounted) return;
        const rawList = Array.isArray(json?.reciters) ? json.reciters : [];
        const mapped: Mp3QuranReciterItem[] = [];
        const seenServers = new Set<string>();

        const pushEntry = (
          id: number,
          uid: string,
          name: string,
          serverRaw: string,
          rewaya: string,
          surahListRaw: string
        ) => {
          const cleanServer = serverRaw.endsWith('/') ? serverRaw : `${serverRaw}/`;
          if (!cleanServer.startsWith('http') || seenServers.has(cleanServer)) return;
          seenServers.add(cleanServer);
          const nums = String(surahListRaw || '')
            .split(',')
            .map((x) => Number(x.trim()))
            .filter((n) => n >= 1 && n <= 114);
          const meta = classifyMp3Reciter(id, name, rewaya);
          mapped.push({
            id,
            uid,
            name: name.trim(),
            server: cleanServer,
            rewaya: rewaya.trim(),
            surahSet: new Set(nums.length > 0 ? nums : Array.from({ length: 114 }, (_, i) => i + 1)),
            ...meta,
          });
        };

        const buildStyleSuffix = (moshafName: string, multipleStyles: boolean): string => {
          if (/1387|1967/i.test(moshafName)) {
            return isAr ? ' (تسجيل ١٩٦٧م النادر)' : ' (Rare 1967 Recording)';
          }
          if (/معلم|المعلم|تعليم|muallim|teacher/i.test(moshafName)) {
            return isAr ? ' (المصحف المعلم)' : ' (Teaching Mushaf)';
          }
          if (/مجود|المجود|تجويد|mujawwad/i.test(moshafName)) {
            return isAr ? ' (المصحف المجوّد)' : ' (Mujawwad)';
          }
          if (/ورش|warsh/i.test(moshafName)) {
            return isAr ? ' (رواية ورش)' : ' (Warsh)';
          }
          if (/قالون|qaloon/i.test(moshafName)) {
            return isAr ? ' (رواية قالون)' : ' (Qaloon)';
          }
          if (/الدوري|dori/i.test(moshafName)) {
            return isAr ? ' (رواية الدوري)' : ' (Al-Douri)';
          }
          if (multipleStyles && /مرتل|murattal/i.test(moshafName)) {
            return isAr ? ' (مرتّل)' : ' (Murattal)';
          }
          return '';
        };

        for (const rec of rawList) {
          const moshafs = Array.isArray(rec.moshaf) ? rec.moshaf : [];
          if (moshafs.length === 0) continue;
          const baseName = String(rec.name || '').trim();
          const hasMultiple = moshafs.length > 1;

          // Primary recitation (prefer complete 114-surah Murattal/Hafs)
          const best =
            moshafs.find(
              (m: { surah_total?: number; name?: string }) =>
                Number(m.surah_total) === 114 &&
                !/معلم|المعلم|مجود|المجود|1387|1967/i.test(String(m.name || ''))
            ) ||
            moshafs.find((m: { surah_total?: number }) => Number(m.surah_total) === 114) ||
            moshafs[0];

          if (best?.server) {
            const mName = String(best.name || '');
            pushEntry(
              Number(rec.id),
              `${rec.id}_${best.id || 'main'}`,
              `${baseName}${buildStyleSuffix(mName, hasMultiple)}`,
              String(best.server),
              mName,
              String(best.surah_list || '')
            );
          }

          // Preserve ALL distinct recitation styles (المجود + المعلم + التسجيلات النادرة + الروايات الشهيرة)
          for (const m of moshafs) {
            if (!m?.server || m.server === best?.server) continue;
            const mName = String(m.name || '');
            const isSpecialStyle =
              /معلم|المعلم|تعليم|مجود|المجود|تجويد|1387|1967|نادر|ورش|قالون|الدوري|muallim|mujawwad|teacher|warsh|qaloon/i.test(
                mName
              );
            if (!isSpecialStyle) continue;

            const suffix = buildStyleSuffix(mName, true) || (isAr ? ` (${mName})` : ` (${mName})`);
            pushEntry(
              Number(rec.id),
              `${rec.id}_style_${m.id || mapped.length}`,
              `${baseName}${suffix}`,
              String(m.server),
              mName,
              String(m.surah_list || '')
            );
          }
        }

        // Guarantee historic Sheikh Muhammad Refaat rare recordings are always present
        pushEntry(
          241,
          '241_rare_refaat',
          isAr ? 'الشيخ محمد رفعت (تلاوات تاريخية نادرة)' : 'Sheikh Muhammad Refaat (Rare Historic)',
          'https://cdn.mp3quran.net/audio/muhammad-refaat/r1/',
          isAr ? 'تلاوات إذاعية نادرة — حفص عن عاصم' : 'Rare Radio Recordings — Hafs',
          '1,10,11,12,17,18,19,20,21,23,28,31,32,36,41,50,53,54,55,56,73,75,78,79,81,82,83,85,87,93,97'
        );

        if (mapped.length > 0) {
          setMp3Reciters(mapped);
          try {
            localStorage.setItem(
              cacheKey,
              JSON.stringify(
                mapped.map((m) => ({
                  id: m.id,
                  uid: m.uid,
                  name: m.name,
                  server: m.server,
                  rewaya: m.rewaya,
                  surahs: Array.from(m.surahSet),
                }))
              )
            );
          } catch {
            // ignore quota errors
          }
        }
      })
      .catch(() => {
        // gracefully keep cached or default reciter
      })
      .finally(() => {
        if (mounted) setMp3Loading(false);
      });
    return () => {
      mounted = false;
    };
  }, [isAr]);

  const filteredMp3Reciters = useMemo(
    () =>
      filterAndSortReciters(mp3Reciters, {
        search: mp3Search,
        school: mp3School,
        letter: mp3Letter,
        sort: mp3Sort,
      }),
    [mp3Reciters, mp3Search, mp3School, mp3Letter, mp3Sort]
  );

  const filteredVerseReciters = useMemo(() => {
    if (!mp3Search.trim()) return VERSE_RECITERS;
    return VERSE_RECITERS.filter((r) =>
      matchesArabicNameSmart(mp3Search, `${r.nameAr} ${r.nameEn} ${r.schoolAr} ${r.schoolEn}`)
    );
  }, [mp3Search]);

  // Select any MP3Quran reciter safely — if they only recorded certain Surahs, jump cleanly to an available Surah so audio NEVER errors!
  const handleSelectMp3ReciterSafe = (rec: Mp3QuranReciterItem, closeModal = false) => {
    setSelectedMp3Reciter(rec);
    if (mode !== 'audio') {
      setCustomSurahReciter(rec);
    }
    stopAyahAudio();
    setIsSurahPlaying(false);
    setSurahSrcIndex(0);
    setSurahAudioError(null);

    if (rec.surahSet.size > 0 && !rec.surahSet.has(selectedSurah)) {
      const sortedSurahs = Array.from(rec.surahSet).sort((a, b) => a - b);
      const firstAvail = sortedSurahs[0] || 1;
      const targetMeta = QURAN_SURAHS.find((s) => s.number === firstAvail);
      setSelectedSurah(firstAvail);
      setReciterSwitchNote(
        isAr
          ? `تم الانتقال تلقائياً لسورة ${targetMeta?.nameAr || firstAvail} لأنها من السور المسجّلة بصوت ${rec.name} (${rec.surahSet.size} سورة متاحة).`
          : `Switched to Surah ${targetMeta?.nameEn || firstAvail} (${rec.surahSet.size} Surahs available for ${rec.name}).`
      );
    } else {
      setReciterSwitchNote(null);
    }

    if (closeModal) {
      setReciterPickerOpen(false);
    }
  };

  // Multi-provider Surah audio candidates (supports all 244+ MP3Quran reciters in ALL modes!)
  const surahAudioCandidates = useMemo(() => {
    const surahFile = `${padSurah(selectedSurah)}.mp3`;
    const list: string[] = [];
    if (mode === 'audio') {
      list.push(`${selectedMp3Reciter.server}${surahFile}`);
      list.push(`https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/${surahFile}`);
    } else if (customSurahReciter) {
      list.push(`${customSurahReciter.server}${surahFile}`);
      list.push(`https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/${surahFile}`);
    } else {
      if (currentVerseReciter.quranicAudioFolder) {
        list.push(`https://download.quranicaudio.com/quran/${currentVerseReciter.quranicAudioFolder}/${surahFile}`);
      }
      if (currentVerseReciter.surahUrl) {
        list.push(`${currentVerseReciter.surahUrl}/${surahFile}`);
      }
      list.push(`https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/${surahFile}`);
    }
    return Array.from(new Set(list));
  }, [mode, selectedSurah, selectedMp3Reciter.server, customSurahReciter, currentVerseReciter]);

  const surahAudioUrl =
    surahAudioCandidates[Math.min(surahSrcIndex, Math.max(0, surahAudioCandidates.length - 1))] ||
    surahAudioCandidates[0];

  // Reset Surah CDN index & error cleanly whenever Surah or Reciter changes, and resolve cached offline Blob URL if available
  useEffect(() => {
    setSurahSrcIndex(0);
    setSurahAudioError(null);
    wantSurahPlayRef.current = false;
    setIsSurahPlaying(false);
  }, [selectedSurah, verseReciterId, selectedMp3Reciter.server, mode]);

  useEffect(() => {
    let mounted = true;
    setResolvedSurahAudioSrc(null);
    getCachedAudioObjectUrl(surahAudioUrl).then((blobUrl) => {
      if (mounted && blobUrl) {
        setResolvedSurahAudioSrc(blobUrl);
      }
    });
    return () => {
      mounted = false;
    };
  }, [surahAudioUrl]);

  // Refresh real offline audio count once on mount + react to updates from Sidebar Download Manager
  useEffect(() => {
    refreshOfflineAudioCount().then(setOfflineStats).catch(() => {});
    const onOfflineUpdated = () => {
      setQuranScript(loadQuranScriptPref());
      refreshOfflineAudioCount().then(setOfflineStats).catch(() => {});
    };
    window.addEventListener('zahed-quran-offline-updated', onOfflineUpdated);
    return () => window.removeEventListener('zahed-quran-offline-updated', onOfflineUpdated);
  }, []);

  const filteredSurahs = useMemo(() => {
    const q = normalizeArabicText(surahSearch);
    if (!q) return QURAN_SURAHS;
    return QURAN_SURAHS.filter((s) =>
      normalizeArabicText(`${s.number} ${s.nameAr} ${s.nameEn}`).includes(q)
    );
  }, [surahSearch]);

  // 2. Load Surah Verses + Core Tafsirs in User's Chosen Quran Script (Reads offline Cache Storage first!)
  const fetchSurahData = useCallback(
    async (surahNum: number) => {
      if (mode === 'audio') return;
      setLoading(true);
      setErrorMsg(null);
      const scriptKey = getSurahOfflineCacheKey(surahNum, quranScript);
      const legacyKey = `https://zahed.local/offline/surah/${surahNum}.json`;
      try {
        const cached =
          (await getCachedJson<AyahItem[]>(scriptKey)) ||
          (quranScript === 'quran-uthmani' ? await getCachedJson<AyahItem[]>(legacyKey) : null);
        if (Array.isArray(cached) && cached.length > 0) {
          setAyahs(cached);
          setLoading(false);
          return;
        }

        const url = `https://api.alquran.cloud/v1/surah/${surahNum}/editions/${quranScript},ar.muyassar,ar.jalalayn,ar.waseet,en.sahih`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Network error');
        const json = await res.json();
        const editions = json?.data;
        if (!Array.isArray(editions) || editions.length < 5) {
          throw new Error('Invalid response');
        }

        const scriptAyahs = editions[0]?.ayahs || [];
        const muyassarAyahs = editions[1]?.ayahs || [];
        const jalalaynAyahs = editions[2]?.ayahs || [];
        const waseetAyahs = editions[3]?.ayahs || [];
        const englishAyahs = editions[4]?.ayahs || [];

        const merged: AyahItem[] = scriptAyahs.map(
          (
            a: { number: number; numberInSurah: number; text: string; juz: number; page: number },
            idx: number
          ) => ({
            number: a.number,
            numberInSurah: a.numberInSurah,
            text: String(a.text || '').replace(/^\uFEFF/, ''),
            juz: a.juz,
            page: a.page,
            tafsirMuyassar: String(muyassarAyahs[idx]?.text || ''),
            tafsirJalalayn: String(jalalaynAyahs[idx]?.text || ''),
            tafsirWaseet: String(waseetAyahs[idx]?.text || ''),
            translationEn: String(englishAyahs[idx]?.text || ''),
          })
        );

        setAyahs(merged);
        void putCachedJson(scriptKey, merged, { surahNumber: surahNum }).then(setOfflineStats);
      } catch {
        setErrorMsg(
          isAr
            ? 'تعذّر تحميل آيات السورة الآن. يرجى التأكد من الاتصال أو قراءة إحدى السور المحفوظة أوفلاين.'
            : 'Could not load this Surah right now. Check connection or open a locally saved Surah.'
        );
      } finally {
        setLoading(false);
      }
    },
    [mode, isAr, quranScript]
  );

  useEffect(() => {
    setPlayingAyahGlobal(null);
    ayahAudioRef.current?.pause();
    if (mode !== 'audio') {
      fetchSurahData(selectedSurah);
    }
  }, [selectedSurah, mode, fetchSurahData]);

  // Apply pending target Ayah in place after Surah finishes loading (ZERO page jump!)
  useEffect(() => {
    if (ayahs.length === 0) return;
    if (pendingTargetAyah !== null) {
      const idx = ayahs.findIndex((a) => a.numberInSurah === pendingTargetAyah);
      setActiveAyahIndex(idx >= 0 ? idx : 0);
      setPendingTargetAyah(null);
    } else {
      setActiveAyahIndex(0);
    }
  }, [ayahs, pendingTargetAyah]);

  // 3. Lazy-load Ibn Kathir / Al-Saadi / Al-Qurtubi with automatic offline caching
  useEffect(() => {
    if (mode === 'audio') return;
    if (tafsirBook !== 'ibn_kathir' && tafsirBook !== 'saadi' && tafsirBook !== 'qurtubi') return;

    const cacheKey = `${tafsirBook}:${selectedSurah}`;
    if (extraTafsirMap[cacheKey]) return;

    const slugMap: Record<'ibn_kathir' | 'saadi' | 'qurtubi', string> = {
      ibn_kathir: 'ar-tafsir-ibn-kathir',
      saadi: 'ar-tafseer-al-saddi',
      qurtubi: 'ar-tafseer-al-qurtubi',
    };
    const offlineKey = `https://zahed.local/offline/tafsir/${tafsirBook}/${selectedSurah}.json`;

    let active = true;
    setExtraTafsirLoading(true);
    (async () => {
      try {
        const cached = await getCachedJson<Record<number, string>>(offlineKey);
        if (active && cached && Object.keys(cached).length > 0) {
          setExtraTafsirMap((prev) => ({ ...prev, [cacheKey]: cached }));
          setExtraTafsirLoading(false);
          return;
        }
        const r = await fetch(
          `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slugMap[tafsirBook]}/${selectedSurah}.json`
        );
        if (!r.ok) return;
        const data = await r.json();
        if (!active || !data) return;
        const arr = Array.isArray(data) ? data : Array.isArray(data.ayahs) ? data.ayahs : [];
        const byAyah: Record<number, string> = {};
        for (const row of arr) {
          const num = Number(row.ayah || row.numberInSurah || row.id);
          if (num >= 1 && typeof row.text === 'string') {
            byAyah[num] = row.text.trim();
          }
        }
        setExtraTafsirMap((prev) => ({ ...prev, [cacheKey]: byAyah }));
        void putCachedJson(offlineKey, byAyah, { isTafsir: true }).then(setOfflineStats);
      } catch {
        // silently fall back
      } finally {
        if (active) setExtraTafsirLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [tafsirBook, selectedSurah, mode, extraTafsirMap]);

  // 3a. Fetch Certified Multi-Language Quran Translation AND Translated Tafsir (EN/FR/NL/DE/TR/ID/IT)
  useEffect(() => {
    if (mode === 'audio' || translationLocale === 'ar') return;
    const editionId = activeLocaleDef.quranEditionId;
    const transCacheKey = `${editionId}:${selectedSurah}`;
    const tafsirSlugKey = activeLocaleDef.tafsirApiSlug
      ? `${activeLocaleDef.tafsirApiSlug}:${selectedSurah}`
      : activeLocaleDef.tafsirEditionId
        ? `${activeLocaleDef.tafsirEditionId}:${selectedSurah}`
        : '';

    const needTrans = translationLocale !== 'en' && !localeTranslationMap[transCacheKey];
    const needTafsir = Boolean(tafsirSlugKey) && !localeTafsirMap[tafsirSlugKey];
    if (!needTrans && !needTafsir) return;

    let active = true;
    setLocaleTransLoading(true);
    const offlineTransKey = `https://zahed.local/offline/translation/${editionId}/${selectedSurah}.json`;
    const offlineTafsirKey = tafsirSlugKey
      ? `https://zahed.local/offline/locale-tafsir/${tafsirSlugKey}.json`
      : '';

    (async () => {
      try {
        const mapByNum = (
          arr: Array<{ numberInSurah?: number; ayah?: number; id?: number; text?: string }>
        ) => {
          const out: Record<number, string> = {};
          for (const row of arr || []) {
            const num = Number(row.numberInSurah || row.ayah || row.id);
            if (num >= 1 && typeof row.text === 'string') {
              out[num] = row.text.trim();
            }
          }
          return out;
        };

        // 1) Fetch certified Quran meaning translation (FR/NL/DE/TR/ID/IT; EN already bundled in fetchSurahData)
        if (needTrans) {
          const cachedTrans = await getCachedJson<Record<number, string>>(offlineTransKey);
          if (active && cachedTrans && Object.keys(cachedTrans).length > 0) {
            setLocaleTranslationMap((prev) => ({ ...prev, [transCacheKey]: cachedTrans }));
          } else {
            const res = await fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}/${editionId}`);
            if (res.ok && active) {
              const json = await res.json();
              const transObj = mapByNum(json?.data?.ayahs || []);
              setLocaleTranslationMap((prev) => ({ ...prev, [transCacheKey]: transObj }));
              void putCachedJson(offlineTransKey, transObj, { isTafsir: true });
            }
          }
        }

        // 2) Fetch verified localized Tafsir (spa5k/tafsir_api Al-Mukhtasar for EN/FR/TR/ID/IT, or scholarly commentary for DE/NL)
        if (needTafsir && tafsirSlugKey) {
          const cachedTaf = await getCachedJson<Record<number, string>>(offlineTafsirKey);
          if (active && cachedTaf && Object.keys(cachedTaf).length > 0) {
            setLocaleTafsirMap((prev) => ({ ...prev, [tafsirSlugKey]: cachedTaf }));
          } else if (activeLocaleDef.tafsirApiSlug) {
            const res = await fetch(
              `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${activeLocaleDef.tafsirApiSlug}/${selectedSurah}.json`
            );
            if (res.ok && active) {
              const json = await res.json();
              const rows = Array.isArray(json)
                ? json
                : Array.isArray(json?.ayahs)
                  ? json.ayahs
                  : [];
              const tafObj = mapByNum(rows);
              if (Object.keys(tafObj).length > 0) {
                setLocaleTafsirMap((prev) => ({ ...prev, [tafsirSlugKey]: tafObj }));
                void putCachedJson(offlineTafsirKey, tafObj, { isTafsir: true });
              }
            }
          } else if (activeLocaleDef.tafsirEditionId) {
            const res = await fetch(
              `https://api.alquran.cloud/v1/surah/${selectedSurah}/${activeLocaleDef.tafsirEditionId}`
            );
            if (res.ok && active) {
              const json = await res.json();
              const tafObj = mapByNum(json?.data?.ayahs || []);
              if (Object.keys(tafObj).length > 0) {
                setLocaleTafsirMap((prev) => ({ ...prev, [tafsirSlugKey]: tafObj }));
                void putCachedJson(offlineTafsirKey, tafObj, { isTafsir: true });
              }
            }
          }
        }
      } catch {
        // gracefully fall back to cached or English if offline
      } finally {
        if (active) setLocaleTransLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [mode, translationLocale, selectedSurah, activeLocaleDef, localeTranslationMap, localeTafsirMap]);

  // 3c. Auto-save user's Last Reading / Listening Position whenever they actively browse or recite
  useEffect(() => {
    if (!positionDirtyRef.current) return;
    if (mode === 'audio') {
      saveLastQuranPosition({
        surahNumber: selectedSurah,
        surahNameAr: currentSurahMeta.nameAr,
        surahNameEn: currentSurahMeta.nameEn,
        ayahIndex: 0,
        ayahNumber: 1,
        reciterId: verseReciterId,
        tafsirBook,
        updatedAt: Date.now(),
      });
      return;
    }
    if (!activeAyah) return;
    saveLastQuranPosition({
      surahNumber: selectedSurah,
      surahNameAr: currentSurahMeta.nameAr,
      surahNameEn: currentSurahMeta.nameEn,
      ayahIndex: activeAyahIndex,
      ayahNumber: activeAyah.numberInSurah,
      pageNumber: activeAyah.page,
      reciterId: verseReciterId,
      tafsirBook,
      updatedAt: Date.now(),
    });
  }, [
    mode,
    selectedSurah,
    currentSurahMeta.nameAr,
    currentSurahMeta.nameEn,
    activeAyahIndex,
    activeAyah,
    verseReciterId,
    tafsirBook,
  ]);

  // 3d. Pre-resolve cached offline Blob URLs (checking BOTH lightweight 64kbps & standard folders!) so playAyahAtIndex stays 100% synchronous on mobile!
  useEffect(() => {
    if (mode === 'audio' || ayahs.length === 0) return;
    const reciter = VERSE_RECITERS.find((r) => r.id === verseReciterId) || VERSE_RECITERS[0];
    const lightRec = OFFLINE_RECITERS.find((r) => r.id === reciter.id);
    const surahPad = padSurah(selectedSurah);
    const slice = ayahs.slice(activeAyahIndex, activeAyahIndex + 3);
    slice.forEach((a) => {
      const ayahPad = padSurah(a.numberInSurah);
      const urls = [
        lightRec ? `https://everyayah.com/data/${lightRec.lightFolder}/${surahPad}${ayahPad}.mp3` : '',
        `https://everyayah.com/data/${reciter.everyAyahFolder}/${surahPad}${ayahPad}.mp3`,
      ].filter(Boolean);
      urls.forEach((u) => {
        if (!cachedAudioUrlsRef.current.has(u)) {
          void getCachedAudioObjectUrl(u).then((blobUrl) => {
            if (blobUrl) cachedAudioUrlsRef.current.set(u, blobUrl);
          });
        }
      });
    });
  }, [mode, ayahs, activeAyahIndex, selectedSurah, verseReciterId]);

  // 3b. Auto-load Written Sheikh Al-Shaarawy Tafsir for active Ayah (and first 3 verses of Surah)
  const loadShaarawyTextForAyah = useCallback(async (surahNum: number, ayahNum: number) => {
    const key = `${surahNum}:${ayahNum}`;
    setShaarawyLoadingKey(key);
    try {
      const txt = await fetchShaarawyWrittenTafsir(surahNum, ayahNum);
      setShaarawyWrittenMap((prev) => ({ ...prev, [key]: txt }));
    } finally {
      setShaarawyLoadingKey((curr) => (curr === key ? null : curr));
    }
  }, []);

  useEffect(() => {
    if (mode === 'audio' || tafsirBook !== 'shaarawy' || !activeAyah) return;
    const key = `${selectedSurah}:${activeAyah.numberInSurah}`;
    if (key in shaarawyWrittenMap) return;
    loadShaarawyTextForAyah(selectedSurah, activeAyah.numberInSurah);
  }, [mode, tafsirBook, selectedSurah, activeAyah, shaarawyWrittenMap, loadShaarawyTextForAyah]);

  // Also pre-load first 3 verses when user picks Shaarawy in the main Surah list
  useEffect(() => {
    if (mode === 'audio' || tafsirBook !== 'shaarawy' || ayahs.length === 0) return;
    const firstFew = ayahs.slice(0, 3);
    firstFew.forEach((a) => {
      const key = `${selectedSurah}:${a.numberInSurah}`;
      if (!(key in shaarawyWrittenMap)) {
        fetchShaarawyWrittenTafsir(selectedSurah, a.numberInSurah).then((txt) => {
          setShaarawyWrittenMap((prev) => (key in prev ? prev : { ...prev, [key]: txt }));
        });
      }
    });
  }, [mode, tafsirBook, selectedSurah, ayahs, shaarawyWrittenMap]);

  const getTafsirTextForAyah = useCallback(
    (ayah: AyahItem): string => {
      if (tafsirBook === 'muyassar') return ayah.tafsirMuyassar;
      if (tafsirBook === 'jalalayn') return ayah.tafsirJalalayn;
      if (tafsirBook === 'waseet') return ayah.tafsirWaseet;
      if (tafsirBook === 'shaarawy') {
        const entry = publishedEntries.find(
          (e) =>
            e.encyclopediaId === 'tafsir' &&
            e.surahNumber === selectedSurah &&
            e.ayahNumber === ayah.numberInSurah &&
            (e.commentatorName?.includes('الشعراوي') || e.titleAr.includes('الشعراوي'))
        );
        if (entry) return entry.bodyAr;
        const key = `${selectedSurah}:${ayah.numberInSurah}`;
        return shaarawyWrittenMap[key] || '';
      }
      const cacheKey = `${tafsirBook}:${selectedSurah}`;
      return extraTafsirMap[cacheKey]?.[ayah.numberInSurah] || '';
    },
    [tafsirBook, selectedSurah, extraTafsirMap, publishedEntries, shaarawyWrittenMap]
  );

  const getLocalizedTranslationForAyah = useCallback(
    (ayah: AyahItem): string => {
      if (translationLocale === 'ar') return '';
      if (translationLocale === 'en') return ayah.translationEn;
      const locKey = `${activeLocaleDef.quranEditionId}:${selectedSurah}`;
      return localeTranslationMap[locKey]?.[ayah.numberInSurah] || ayah.translationEn;
    },
    [translationLocale, activeLocaleDef.quranEditionId, selectedSurah, localeTranslationMap]
  );

  const getLocalizedTafsirForAyah = useCallback(
    (ayah: AyahItem): string => {
      if (translationLocale === 'ar') return getTafsirTextForAyah(ayah);
      const tafKey = activeLocaleDef.tafsirApiSlug
        ? `${activeLocaleDef.tafsirApiSlug}:${selectedSurah}`
        : activeLocaleDef.tafsirEditionId
          ? `${activeLocaleDef.tafsirEditionId}:${selectedSurah}`
          : '';
      return (tafKey && localeTafsirMap[tafKey]?.[ayah.numberInSurah]) || getLocalizedTranslationForAyah(ayah);
    },
    [
      translationLocale,
      activeLocaleDef.tafsirApiSlug,
      activeLocaleDef.tafsirEditionId,
      selectedSurah,
      localeTafsirMap,
      getTafsirTextForAyah,
      getLocalizedTranslationForAyah,
    ]
  );

  // 4. Play specific Ayah by index using Offline Cache first -> Google Cloud Storage primary CDN (everyayah.com) + auto-save locally!
  const playAyahAtIndex = useCallback(
    (idx: number, forcePlay = true) => {
      const list = ayahsRef.current;
      const target = list[idx];
      if (!target) return;

      positionDirtyRef.current = true;
      setActiveAyahIndex(idx);
      wantSurahPlayRef.current = false;
      if (surahAudioRef.current && !surahAudioRef.current.paused) {
        surahAudioRef.current.pause();
      }
      setIsSurahPlaying(false);

      const audio = ayahAudioRef.current;
      if (!audio) return;

      if (!forcePlay && playingAyahGlobal === target.number && !audio.paused) {
        playSessionIdRef.current += 1;
        audio.onended = null;
        audio.onerror = null;
        audio.onplaying = null;
        audio.pause();
        setPlayingAyahGlobal(null);
        setAyahAudioStatus('idle');
        return;
      }

      const sessionId = playSessionIdRef.current + 1;
      playSessionIdRef.current = sessionId;

      const reciter =
        VERSE_RECITERS.find((r) => r.id === verseReciterRef.current) || VERSE_RECITERS[0];
      const lightRec = OFFLINE_RECITERS.find((r) => r.id === reciter.id);
      const surahPad = padSurah(selectedSurahRef.current);
      const ayahPad = padSurah(target.numberInSurah);

      const lightUrl = lightRec
        ? `https://everyayah.com/data/${lightRec.lightFolder}/${surahPad}${ayahPad}.mp3`
        : '';
      const hdUrl = `https://everyayah.com/data/${reciter.everyAyahFolder}/${surahPad}${ayahPad}.mp3`;

      // Prefer lightweight 64kbps first if already cached or to keep mobile bandwidth tiny!
      const candidates = Array.from(
        new Set(
          [
            lightUrl,
            hdUrl,
            `https://cdn.islamic.network/quran/audio/${reciter.bitrate}/${reciter.id}/${target.number}.mp3`,
            `https://everyayah.com/data/Husary_64kbps/${surahPad}${ayahPad}.mp3`,
          ].filter(Boolean)
        )
      );

      const tryCandidate = (cIdx: number) => {
        if (sessionId !== playSessionIdRef.current) return;
        if (cIdx >= candidates.length) {
          // Final offline check across both lightweight & HD URLs in case device is offline
          void (async () => {
            const offlineBlob =
              (lightUrl ? await getCachedAudioObjectUrl(lightUrl) : null) ||
              (await getCachedAudioObjectUrl(hdUrl));
            if (sessionId !== playSessionIdRef.current) return;
            if (offlineBlob) {
              cachedAudioUrlsRef.current.set(candidates[0], offlineBlob);
              audio.src = offlineBlob;
              audio.play().catch(() => {
                if (sessionId === playSessionIdRef.current) {
                  setPlayingAyahGlobal(null);
                  setAyahAudioStatus('error');
                }
              });
            } else {
              setPlayingAyahGlobal(null);
              setAyahAudioStatus('error');
            }
          })();
          return;
        }

        const srcUrl = candidates[cIdx];
        const localBlobUrl = cachedAudioUrlsRef.current.get(srcUrl);
        let failed = false;

        const failAndAdvance = () => {
          if (failed || sessionId !== playSessionIdRef.current) return;
          failed = true;
          tryCandidate(cIdx + 1);
        };

        setAyahAudioStatus('loading');

        audio.onplaying = () => {
          if (sessionId !== playSessionIdRef.current) return;
          setPlayingAyahGlobal(target.number);
          setAyahAudioStatus('playing');
          // Silently save this played verse audio locally (lightweight ~40KB!) so future replays work 100% offline
          if (!localBlobUrl) {
            void cacheAudioUrlInBackground(srcUrl).then((res) => {
              if (res.ok) {
                void refreshOfflineAudioCount().then(setOfflineStats);
              }
            });
          }
          // Pre-cache next verse silently in background for seamless offline continuation
          const nextAyah = ayahsRef.current[idx + 1];
          if (nextAyah) {
            const nextFolder = lightRec ? lightRec.lightFolder : reciter.everyAyahFolder;
            const nextUrl = `https://everyayah.com/data/${nextFolder}/${surahPad}${padSurah(
              nextAyah.numberInSurah
            )}.mp3`;
            void cacheAudioUrlInBackground(nextUrl);
          }
        };

        audio.onerror = () => {
          failAndAdvance();
        };

        audio.onended = () => {
          if (sessionId !== playSessionIdRef.current) return;
          if (repeatAyahRef.current) {
            audio.currentTime = 0;
            audio.play().catch(() => {
              if (sessionId === playSessionIdRef.current) {
                setPlayingAyahGlobal(null);
                setAyahAudioStatus('idle');
              }
            });
            return;
          }
          if (autoAdvanceRef.current) {
            const curList = ayahsRef.current;
            if (idx + 1 < curList.length) {
              if (echoPauseEnabledRef.current) {
                const verseDurSec =
                  Number.isFinite(audio.duration) && audio.duration > 0.8
                    ? Math.min(25, Math.max(1.8, audio.duration))
                    : 3.5;
                const deadline = Date.now() + Math.round(verseDurSec * 1000);
                setEchoCountdownSec(Number(verseDurSec.toFixed(1)));
                if (echoTimerRef.current !== null) {
                  window.clearInterval(echoTimerRef.current);
                }
                echoTimerRef.current = window.setInterval(() => {
                  if (sessionId !== playSessionIdRef.current) {
                    if (echoTimerRef.current !== null) {
                      window.clearInterval(echoTimerRef.current);
                      echoTimerRef.current = null;
                    }
                    setEchoCountdownSec(null);
                    return;
                  }
                  const leftMs = deadline - Date.now();
                  if (leftMs <= 0) {
                    if (echoTimerRef.current !== null) {
                      window.clearInterval(echoTimerRef.current);
                      echoTimerRef.current = null;
                    }
                    setEchoCountdownSec(null);
                    playAyahAtIndex(idx + 1, true);
                  } else {
                    setEchoCountdownSec(Math.max(0.1, Number((leftMs / 1000).toFixed(1))));
                  }
                }, 150);
                return;
              }
              playAyahAtIndex(idx + 1, true);
              return;
            }
          }
          setPlayingAyahGlobal(null);
          setAyahAudioStatus('idle');
        };

        // Assigning src + calling play() synchronously preserves mobile user gesture & plays instant local Blob if cached
        audio.src = localBlobUrl || srcUrl;
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (sessionId !== playSessionIdRef.current) return;
            notifyExternalAudioStarted('quran');
            setPlayingAyahGlobal(target.number);
            setAyahAudioStatus('playing');
          }).catch((err: unknown) => {
            if (sessionId !== playSessionIdRef.current) return;
            const errName = (err as { name?: string })?.name;
            if (errName === 'AbortError') return;
            failAndAdvance();
          });
        }
      };

      tryCandidate(0);
    },
    [playingAyahGlobal]
  );

  const stopAyahAudio = useCallback(() => {
    playSessionIdRef.current += 1;
    if (echoTimerRef.current !== null) {
      window.clearInterval(echoTimerRef.current);
      echoTimerRef.current = null;
    }
    setEchoCountdownSec(null);
    if (ayahAudioRef.current) {
      ayahAudioRef.current.onended = null;
      ayahAudioRef.current.onerror = null;
      ayahAudioRef.current.onplaying = null;
      ayahAudioRef.current.pause();
    }
    setPlayingAyahGlobal(null);
    setAyahAudioStatus('idle');
  }, []);

  useEffect(() => {
    if (initialLaunchMode === 'read_only') {
      stopAyahAudio();
      setWirdReadOnlyMode(true);
    } else if (initialLaunchMode === 'read_and_listen') {
      setWirdReadOnlyMode(false);
      setEchoPauseEnabled(true);
    }
  }, [initialLaunchMode, stopAyahAudio]);

  // Never allow two voices simultaneously: if user taps Listen on written Tafsir, pause Quran recitation cleanly
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onAudioConflict = (ev: Event) => {
      const detail = (ev as CustomEvent<{ source?: string }>).detail;
      if (detail?.source === 'tts' || detail?.source === 'video') {
        stopAyahAudio();
        if (surahAudioRef.current && !surahAudioRef.current.paused) {
          surahAudioRef.current.pause();
        }
      }
    };
    window.addEventListener(AUDIO_CONFLICT_EVENT, onAudioConflict);
    return () => window.removeEventListener(AUDIO_CONFLICT_EVENT, onAudioConflict);
  }, [stopAyahAudio]);

  // Clean, leak-free body scroll lock for ALL modals (ALWAYS restores scrolling when closed!)
  useEffect(() => {
    if (cinemaOpen || shaarawyPlayerOpen || mushafOpen || offlineModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [cinemaOpen, shaarawyPlayerOpen, mushafOpen, offlineModalOpen]);

  // Background & Lock-Screen Media Session API (keeps playback alive when screen locks & supports Bluetooth speakers!)
  useEffect(() => {
    const reciterLabel =
      mode === 'audio'
        ? selectedMp3Reciter.name
        : isAr
          ? currentVerseReciter.nameAr
          : currentVerseReciter.nameEn;

    if (playingAyahGlobal !== null && activeAyah) {
      updateQuranMediaSession({
        title: isAr
          ? `سورة ${currentSurahMeta.nameAr} · الآية ${activeAyah.numberInSurah}`
          : `Surah ${currentSurahMeta.nameEn} · Verse ${activeAyah.numberInSurah}`,
        artist: reciterLabel,
        album: isAr ? 'الزاهد — القرآن الكريم' : 'Al-Zahid — Holy Quran',
        playbackState: 'playing',
        onPlay: () => playAyahAtIndex(activeAyahIndex, true),
        onPause: () => stopAyahAudio(),
        onStop: () => stopAyahAudio(),
        onPreviousTrack:
          activeAyahIndex > 0 ? () => playAyahAtIndex(activeAyahIndex - 1, true) : undefined,
        onNextTrack:
          activeAyahIndex < ayahs.length - 1
            ? () => playAyahAtIndex(activeAyahIndex + 1, true)
            : undefined,
      });
      return;
    }

    if (isSurahPlaying) {
      updateQuranMediaSession({
        title: isAr ? `سورة ${currentSurahMeta.nameAr} كاملة` : `Surah ${currentSurahMeta.nameEn}`,
        artist: reciterLabel,
        album: isAr ? 'الزاهد — تلاوات القرآن الكريم' : 'Al-Zahid — Quran Recitations',
        playbackState: 'playing',
        onPlay: () => {
          surahAudioRef.current?.play().catch(() => {});
        },
        onPause: () => {
          surahAudioRef.current?.pause();
        },
        onStop: () => {
          if (surahAudioRef.current) {
            surahAudioRef.current.pause();
            surahAudioRef.current.currentTime = 0;
          }
        },
        onPreviousTrack:
          selectedSurah > 1
            ? () => {
                positionDirtyRef.current = true;
                setSelectedSurah((n) => Math.max(1, n - 1));
              }
            : undefined,
        onNextTrack:
          selectedSurah < 114
            ? () => {
                positionDirtyRef.current = true;
                setSelectedSurah((n) => Math.min(114, n + 1));
              }
            : undefined,
      });
      return;
    }

    updateQuranMediaSession({
      title: isAr ? `سورة ${currentSurahMeta.nameAr}` : `Surah ${currentSurahMeta.nameEn}`,
      artist: reciterLabel,
      album: isAr ? 'الزاهد — القرآن الكريم' : 'Al-Zahid — Holy Quran',
      playbackState: 'paused',
    });
  }, [
    mode,
    isAr,
    playingAyahGlobal,
    isSurahPlaying,
    activeAyah,
    activeAyahIndex,
    ayahs.length,
    selectedSurah,
    currentSurahMeta.nameAr,
    currentSurahMeta.nameEn,
    currentVerseReciter.nameAr,
    currentVerseReciter.nameEn,
    selectedMp3Reciter.name,
    playAyahAtIndex,
    stopAyahAudio,
  ]);

  // Keyboard arrows inside Cinema Theater
  useEffect(() => {
    if (!cinemaOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopAyahAudio();
        setShareMenuOpen(false);
        setCinemaExpanded(false);
        setCinemaOpen(false);
      } else if (e.key === 'ArrowRight') {
        const delta = isAr ? -1 : 1;
        const next = Math.min(Math.max(0, activeAyahIndex + delta), Math.max(0, ayahsRef.current.length - 1));
        if (next !== activeAyahIndex) {
          if (playingAyahGlobal !== null) playAyahAtIndex(next, true);
          else setActiveAyahIndex(next);
        }
      } else if (e.key === 'ArrowLeft') {
        const delta = isAr ? 1 : -1;
        const next = Math.min(Math.max(0, activeAyahIndex + delta), Math.max(0, ayahsRef.current.length - 1));
        if (next !== activeAyahIndex) {
          if (playingAyahGlobal !== null) playAyahAtIndex(next, true);
          else setActiveAyahIndex(next);
        }
      }
    };

    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setCinemaExpanded(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [cinemaOpen, activeAyahIndex, isAr, playingAyahGlobal, playAyahAtIndex, stopAyahAudio]);

  // Portrait-safe fullscreen: fills 100dvh×100vw edge-to-edge on mobile WITHOUT forcing Android landscape rotation!
  // Still adapts naturally if the user tilts their phone sideways, and upgrades to native Fullscreen on desktop.
  const toggleCinemaFullscreen = async () => {
    const next = !cinemaExpanded;
    setCinemaExpanded(next);
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (!isDesktop) return;
    try {
      if (next && cinemaStageRef.current?.requestFullscreen) {
        await cinemaStageRef.current.requestFullscreen();
      } else if (!next && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Graceful CSS 100dvh full-bleed mode inside sandboxed preview
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      ayahAudioRef.current?.pause();
      surahAudioRef.current?.pause();
    };
  }, []);

  // Auto-resume Surah audio seamlessly if silent CDN failover swapped surahSrcIndex while playing
  useEffect(() => {
    if (!wantSurahPlayRef.current || surahSrcIndex === 0) return;
    const audio = surahAudioRef.current;
    if (!audio) return;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        setIsSurahPlaying(true);
        setSurahAudioError(null);
      }).catch(() => {
        // user can tap native controls play triangle directly
      });
    }
  }, [surahSrcIndex, surahAudioUrl]);

  // Synchronous user-gesture-safe Surah Audio Play/Pause (uses visible mounted <audio controls>)
  const toggleSurahPlay = () => {
    setSurahAudioError(null);
    stopAyahAudio();

    const audio = surahAudioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      wantSurahPlayRef.current = false;
      audio.pause();
      setIsSurahPlaying(false);
      return;
    }

    wantSurahPlayRef.current = true;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsSurahPlaying(true);
          setSurahAudioError(null);
        })
        .catch((err: unknown) => {
          const errName = (err as { name?: string })?.name;
          if (errName === 'AbortError') return;
          if (surahSrcIndex + 1 < surahAudioCandidates.length) {
            setSurahSrcIndex((i) => i + 1);
          } else {
            wantSurahPlayRef.current = false;
            setIsSurahPlaying(false);
            setSurahAudioError(
              isAr
                ? 'اضغط زر التشغيل (▶) في الشريط الصوتي أدناه للبدء.'
                : 'Tap the Play button (▶) on the audio bar below to begin.'
            );
          }
        });
    }
  };

  const launchContinuousBackgroundAudio = () => {
    stopAyahAudio();
    if (surahAudioRef.current && !surahAudioRef.current.paused) {
      surahAudioRef.current.pause();
    }
    setIsSurahPlaying(false);
    wantSurahPlayRef.current = false;

    const baseServers: string[] = [];
    if (mode === 'audio') {
      baseServers.push(selectedMp3Reciter.server);
    } else if (customSurahReciter) {
      baseServers.push(customSurahReciter.server);
    } else {
      if (currentVerseReciter.quranicAudioFolder) {
        baseServers.push(`https://download.quranicaudio.com/quran/${currentVerseReciter.quranicAudioFolder}/`);
      }
      baseServers.push(currentVerseReciter.surahUrl);
    }

    const activeReciterAr =
      mode === 'audio'
        ? selectedMp3Reciter.name
        : customSurahReciter
          ? customSurahReciter.name
          : currentVerseReciter.nameAr;
    const activeReciterEn =
      mode === 'audio'
        ? selectedMp3Reciter.name
        : customSurahReciter
          ? customSurahReciter.name
          : currentVerseReciter.nameEn;

    startBgQuranTrack({
      surahNumber: selectedSurah,
      reciterNameAr: activeReciterAr,
      reciterNameEn: activeReciterEn,
      baseServers,
      availableSurahs:
        mode === 'audio'
          ? selectedMp3Reciter.surahSet.size > 0
            ? Array.from(selectedMp3Reciter.surahSet)
            : undefined
          : customSurahReciter && customSurahReciter.surahSet.size > 0
            ? Array.from(customSurahReciter.surahSet)
            : undefined,
    });
  };

  const buildSharePayload = (ayah: AyahItem) => {
    const surahLabel = isAr ? `سورة ${currentSurahMeta.nameAr}` : `Surah ${currentSurahMeta.nameEn}`;
    const locTrans = getLocalizedTranslationForAyah(ayah);
    const ayahBody =
      translationLocale === 'ar'
        ? `﴿${ayah.text}﴾ [${surahLabel}: ${ayah.numberInSurah}]`
        : `﴿${ayah.text}﴾\n"${locTrans}" [${surahLabel}: ${ayah.numberInSurah}]`;
    const tafsirSnippet = (
      translationLocale === 'ar'
        ? getTafsirTextForAyah(ayah) || ayah.tafsirMuyassar
        : getLocalizedTafsirForAyah(ayah)
    ).slice(0, 260);
    const appLink = `${getPublicSiteOrigin()}/quran`;
    const fullText = isAr
      ? `${ayahBody}\n\n${tafsirSnippet ? `التفسير: ${tafsirSnippet}\n\n` : ''}من موسوعة الزاهد للمعرفة الإسلامية\n${appLink}`
      : `${ayahBody}\n\n${tafsirSnippet ? `${activeLocaleDef.tafsirNameNative}: ${tafsirSnippet}\n\n` : ''}Al-Zahid Islamic Knowledge Encyclopedia\n${appLink}`;
    return { fullText, appLink };
  };

  const handleCopyVerseShare = async (ayah: AyahItem) => {
    const { fullText } = buildSharePayload(ayah);
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      // ignore
    }
  };

  const handleNativeVerseShare = async (ayah: AyahItem) => {
    const { fullText, appLink } = buildSharePayload(ayah);
    if (navigator.share) {
      try {
        await navigator.share({
          title: isAr ? `سورة ${currentSurahMeta.nameAr}` : `Surah ${currentSurahMeta.nameEn}`,
          text: fullText,
          url: appLink,
        });
        return;
      } catch {
        // fall back to copy
      }
    }
    await handleCopyVerseShare(ayah);
  };

  // 5. Smart All-Quran Search handler
  const handleGlobalSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = globalQuery.trim();
    if (!q) {
      setGlobalHits([]);
      setGlobalSearchDone(false);
      return;
    }
    setSearchingGlobal(true);
    try {
      const hits = await searchAllQuranAyahs(q, lang, 30);
      setGlobalHits(hits);
      setGlobalSearchDone(true);
    } finally {
      setSearchingGlobal(false);
    }
  };

  const jumpToSurahAndAyah = useCallback(
    (surahNum: number, ayahNum: number, openIn: 'reader' | 'cinema' | 'mushaf' = 'reader') => {
      positionDirtyRef.current = true;
      setGlobalHits([]);
      setGlobalSearchDone(false);
      if (openIn === 'cinema') setCinemaOpen(true);
      if (openIn === 'mushaf') setMushafOpen(true);

      if (surahNum === selectedSurah) {
        const idx = ayahs.findIndex((a) => a.numberInSurah === ayahNum);
        if (idx >= 0) setActiveAyahIndex(idx);
      } else {
        setPendingTargetAyah(ayahNum);
        setSelectedSurah(surahNum);
      }
    },
    [selectedSurah, ayahs]
  );

  const jumpToHit = (hit: QuranSearchHit, openInCinema = false) => {
    jumpToSurahAndAyah(hit.surahNumber, hit.ayahNumber, openInCinema ? 'cinema' : 'reader');
  };

  // Custom Stopping Bookmark Helpers ("علامات الوقف")
  const isAyahBookmarked = useCallback(
    (surahNum: number, ayahNum: number) =>
      bookmarks.some((b) => b.surahNumber === surahNum && b.ayahNumber === ayahNum),
    [bookmarks]
  );

  const handleToggleAyahBookmark = useCallback(
    (ayah: AyahItem, idx: number) => {
      if (!requireSignedInForFeature('bookmark')) return;
      positionDirtyRef.current = true;
      const res = toggleQuranBookmark({
        surahNumber: selectedSurah,
        surahNameAr: currentSurahMeta.nameAr,
        surahNameEn: currentSurahMeta.nameEn,
        ayahIndex: idx,
        ayahNumber: ayah.numberInSurah,
        pageNumber: ayah.page,
        snippetAr: ayah.text.slice(0, 85),
      });
      setBookmarks(res.items);
    },
    [selectedSurah, currentSurahMeta.nameAr, currentSurahMeta.nameEn]
  );

  const handleResumeSavedPosition = (openInMushaf = false) => {
    if (!resumeBannerPos) return;
    positionDirtyRef.current = true;
    if (resumeBannerPos.reciterId && VERSE_RECITERS.some((r) => r.id === resumeBannerPos.reciterId)) {
      setVerseReciterId(resumeBannerPos.reciterId);
    }
    if (
      resumeBannerPos.tafsirBook &&
      TAFSIR_BOOKS.some((b) => b.id === resumeBannerPos.tafsirBook)
    ) {
      setTafsirBook(resumeBannerPos.tafsirBook as TafsirBookId);
    }
    setResumeDismissed(true);
    jumpToSurahAndAyah(
      resumeBannerPos.surahNumber,
      resumeBannerPos.ayahNumber,
      openInMushaf ? 'mushaf' : 'reader'
    );
  };

  const handleSaveCurrentSurahAudioOffline = async () => {
    setCachingSurahOffline(true);
    setOfflineFeedback(null);
    try {
      const res = await cacheAudioUrlInBackground(surahAudioUrl);
      const updated = await refreshOfflineAudioCount();
      setOfflineStats(updated);
      if (res.ok) {
        const blobUrl = await getCachedAudioObjectUrl(surahAudioUrl);
        if (blobUrl) setResolvedSurahAudioSrc(blobUrl);
        setOfflineFeedback(
          isAr
            ? `تم حفظ تلاوة سورة ${currentSurahMeta.nameAr} على جهازك للاستماع بدون إنترنت.`
            : `Saved Surah ${currentSurahMeta.nameEn} audio locally for offline listening.`
        );
      } else {
        setOfflineFeedback(
          isAr
            ? 'تعذّر حفظ الملف الصوتي الآن — جرّب قارئاً آخر أو تأكد من الاتصال.'
            : 'Could not cache this audio file right now.'
        );
      }
    } finally {
      setCachingSurahOffline(false);
    }
  };

  const handleClearOfflineCache = async () => {
    const empty = await clearOfflineQuranCache();
    cachedAudioUrlsRef.current.clear();
    setResolvedSurahAudioSrc(null);
    setOfflineStats(empty);
    setOfflineFeedback(
      isAr ? 'تم مسح التخزين المحلي المؤقت بنجاح.' : 'Local offline cache cleared.'
    );
  };

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const activeTafsirMeta = TAFSIR_BOOKS.find((b) => b.id === tafsirBook) || TAFSIR_BOOKS[0];

  const backdropStyles: Record<
    'sanctuary' | 'emerald' | 'parchment' | 'midnight',
    {
      labelAr: string;
      labelEn: string;
      shellCls: string;
      headerCls: string;
      verseTextCls: string;
      cardCls: string;
      cardTextCls: string;
      footerCls: string;
      imgSrc?: string;
    }
  > = {
    sanctuary: {
      labelAr: 'سكينة المسجد',
      labelEn: 'Sanctuary',
      shellCls: 'bg-[#0d2331] text-white',
      headerCls: 'bg-[#081721]/90 border-white/15 text-white',
      verseTextCls: 'text-white',
      cardCls: 'bg-[#081620]/85 border-[var(--zahed-gold)]/35',
      cardTextCls: 'text-white/90',
      footerCls: 'bg-[#081620]/95 border-white/15 text-white',
      imgSrc: islamicSciencesBannerImg,
    },
    emerald: {
      labelAr: 'نور المحراب',
      labelEn: 'Emerald Light',
      shellCls: 'bg-[#0b2b26] text-white',
      headerCls: 'bg-[#07201c]/90 border-emerald-200/15 text-white',
      verseTextCls: 'text-[#fdf9f0]',
      cardCls: 'bg-[#061c18]/85 border-[var(--zahed-gold)]/40',
      cardTextCls: 'text-emerald-50/95',
      footerCls: 'bg-[#071f1b]/95 border-emerald-200/15 text-white',
      imgSrc: sanctuaryBannerImg,
    },
    parchment: {
      labelAr: 'مخطوطة نهارية',
      labelEn: 'Parchment',
      shellCls: 'bg-[#f6f1e4] text-[#142c38]',
      headerCls: 'bg-[#efe6d2]/95 border-[#c5a467]/40 text-[#142c38]',
      verseTextCls: 'text-[#102a3a]',
      cardCls: 'bg-white/90 border-[#c5a467]/45',
      cardTextCls: 'text-[#243b4a]',
      footerCls: 'bg-[#efe6d2]/95 border-[#c5a467]/40 text-[#142c38]',
    },
    midnight: {
      labelAr: 'سكينة السحر',
      labelEn: 'Midnight Calm',
      shellCls: 'bg-[#0c1324] text-white',
      headerCls: 'bg-[#080d1a]/95 border-indigo-200/15 text-white',
      verseTextCls: 'text-slate-50',
      cardCls: 'bg-[#090f1d]/85 border-amber-300/30',
      cardTextCls: 'text-slate-200',
      footerCls: 'bg-[#080d1a]/95 border-indigo-200/15 text-white',
    },
  };

  const activeStageTheme = backdropStyles[cinemaBackdrop];
  const isLightStage = cinemaBackdrop === 'parchment';

  return (
    <>
      {mode !== 'audio' && (
        <div className="mb-3">
          <PageBriefTipCard
            pageKey="quran_mushaf"
            titleAr="المصحف التفاعلي والتفسير والترديد"
            titleEn="Interactive Mushaf, Tafsir & Echo Recitation"
            bodyAr="يمكنك تفعيل «الترديد خلف القارئ» ليمنحك المصحف مهلة صمت مساوية لطول كل آية لترديدها، أو استخدام «مدرّب الحفظ» للتسميع الصوتي."
            bodyEn="Enable 'Echo Repeat' for an automatic silent pause matching each verse's duration so you can repeat after the reciter, or launch the Memorization Trainer."
          />
        </div>
      )}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-xs">
        {/* =================================================================
            UNIFIED SINGLE CLEAN CONTROL SCREEN (Listen vs Watch & Listen)
            ================================================================= */}
        <div className="p-4 sm:p-5 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-3.5">
          {/* Row 1: Current Surah Title + Compact Prev/Next Arrows */}
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-tight truncate">
                {isAr ? `سورة ${currentSurahMeta.nameAr}` : `Surah ${currentSurahMeta.nameEn}`}
              </h2>
              <p className="text-[11px] sm:text-xs text-[var(--zahed-ivory)]/75 mt-0.5 tabular-nums">
                {isAr
                  ? `رقم ${currentSurahMeta.number} · ${currentSurahMeta.ayahCount} آية · ${currentSurahMeta.revelationType === 'makki' ? 'مكية' : 'مدنية'}`
                  : `#${currentSurahMeta.number} · ${currentSurahMeta.ayahCount} Verses · ${currentSurahMeta.revelationType === 'makki' ? 'Meccan' : 'Medinan'}`}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setOfflineModalOpen(true)}
                title={isAr ? 'التحميل أوفلاين (المصحف والتلاوات)' : 'Offline Downloads'}
                aria-label={isAr ? 'التحميل أوفلاين' : 'Offline Downloads'}
                className="h-9 px-2.5 rounded-xl border border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/15 hover:bg-[var(--zahed-gold)]/25 text-[var(--zahed-gold)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{isAr ? 'أوفلاين' : 'Offline'}</span>
              </button>
              <button
                type="button"
                disabled={selectedSurah <= 1}
                onClick={() => {
                  positionDirtyRef.current = true;
                  setSelectedSurah((n) => Math.max(1, n - 1));
                }}
                aria-label={isAr ? 'السورة السابقة' : 'Previous Surah'}
                title={isAr ? 'السورة السابقة' : 'Previous Surah'}
                className="h-9 w-9 sm:w-auto sm:px-3 rounded-xl border border-white/25 bg-white/5 hover:bg-white/15 text-xs font-semibold inline-flex items-center justify-center gap-1 disabled:opacity-35 cursor-pointer"
              >
                <PrevIcon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{isAr ? 'السابقة' : 'Prev'}</span>
              </button>
              <button
                type="button"
                disabled={selectedSurah >= 114}
                onClick={() => {
                  positionDirtyRef.current = true;
                  setSelectedSurah((n) => Math.min(114, n + 1));
                }}
                aria-label={isAr ? 'السورة التالية' : 'Next Surah'}
                title={isAr ? 'السورة التالية' : 'Next Surah'}
                className="h-9 w-9 sm:w-auto sm:px-3 rounded-xl border border-white/25 bg-white/5 hover:bg-white/15 text-xs font-semibold inline-flex items-center justify-center gap-1 disabled:opacity-35 cursor-pointer"
              >
                <span className="hidden sm:inline">{isAr ? 'التالية' : 'Next'}</span>
                <NextIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Row 2: Clean 3-Mode Bar (قراءة | استماع | مشاهدة) — Zero Duplication, Unmistakably Distinct */}
          {mode !== 'audio' ? (
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  positionDirtyRef.current = true;
                  stopAyahAudio();
                  setWirdReadOnlyMode(true);
                }}
                aria-pressed={wirdReadOnlyMode}
                className={`min-h-[42px] min-w-0 px-2 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  wirdReadOnlyMode
                    ? 'bg-white text-[var(--zahed-petrol)] shadow-xs'
                    : 'bg-white/15 border border-white/25 text-white hover:bg-white/20'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'قراءة' : 'Read'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  positionDirtyRef.current = true;
                  if (wirdReadOnlyMode) {
                    setWirdReadOnlyMode(false);
                  } else {
                    toggleSurahPlay();
                  }
                }}
                aria-pressed={!wirdReadOnlyMode}
                className={`min-h-[42px] min-w-0 px-2 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  !wirdReadOnlyMode
                    ? 'bg-white text-[var(--zahed-petrol)] shadow-xs'
                    : 'bg-white/15 border border-white/25 text-white hover:bg-white/20'
                }`}
              >
                {!wirdReadOnlyMode && isSurahPlaying ? (
                  <Pause className="w-4 h-4 shrink-0" />
                ) : (
                  <Headphones className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {!wirdReadOnlyMode && isSurahPlaying
                    ? isAr
                      ? 'إيقاف'
                      : 'Pause'
                    : isAr
                      ? 'استماع'
                      : 'Listen'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  positionDirtyRef.current = true;
                  setWirdReadOnlyMode(false);
                  setCinemaOpen(true);
                  if (ayahs.length > 0 && playingAyahGlobal === null) {
                    playAyahAtIndex(activeAyahIndex, true);
                  }
                }}
                className="min-h-[42px] min-w-0 px-2 sm:px-4 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap hover:opacity-95 cursor-pointer shadow-xs"
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>{(NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).watchShort}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  positionDirtyRef.current = true;
                  toggleSurahPlay();
                }}
                className={`min-h-[42px] min-w-0 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  isSurahPlaying
                    ? 'bg-white text-[var(--zahed-petrol)]'
                    : 'bg-white/15 border border-white/25 text-white hover:bg-white/20'
                }`}
              >
                {isSurahPlaying ? <Pause className="w-4 h-4 shrink-0" /> : <Headphones className="w-4 h-4 shrink-0" />}
                <span>
                  {isSurahPlaying
                    ? isAr
                      ? 'إيقاف'
                      : 'Pause'
                    : isAr
                      ? 'استماع'
                      : 'Listen'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
                className="min-h-[42px] px-3 sm:px-4 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'فتح المصحف والتفسير' : 'Open Mushaf & Tafsir'}</span>
              </button>
            </div>
          )}

          {/* Row 3: Selectors (Hidden in Pure Reading Mode so Reading stays 100% calm paper Mushaf) */}
          {(!wirdReadOnlyMode || mode === 'audio') && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {/* Quick Surah Picker */}
            <select
              value={selectedSurah}
              onChange={(e) => {
                positionDirtyRef.current = true;
                setSelectedSurah(Number(e.target.value));
              }}
              aria-label={isAr ? 'اختر السورة' : 'Select Surah'}
              className="w-full h-10 px-3 rounded-xl bg-[#0b202d] border border-white/20 text-xs sm:text-sm text-white font-medium"
            >
              {QURAN_SURAHS.map((s) => (
                <option key={s.number} value={s.number}>
                  {isAr ? `${s.number}. سورة ${s.nameAr}` : `${s.number}. ${s.nameEn}`}
                </option>
              ))}
            </select>

            {/* Searchable 244+ Reciter Picker Trigger (hidden in Pure Reading Wird mode) */}
            {mode !== 'audio' ? (
              !wirdReadOnlyMode && (
                <button
                  type="button"
                  onClick={() => {
                    setMp3Search('');
                    setReciterPickerOpen(true);
                  }}
                  aria-label={isAr ? 'اختر القارئ وابحث بين 244+ قارئ' : 'Search & Select from 244+ Reciters'}
                  className="w-full h-10 px-3 rounded-xl bg-[#0b202d] border border-white/25 hover:border-[var(--zahed-gold)] text-xs sm:text-sm text-white font-medium flex items-center justify-between gap-2 cursor-pointer transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                    <Volume2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                    <span className="truncate">
                      {customSurahReciter
                        ? customSurahReciter.name
                        : isAr
                          ? currentVerseReciter.nameAr
                          : currentVerseReciter.nameEn}
                    </span>
                  </span>
                  <span className="text-[10px] text-[var(--zahed-gold)] shrink-0 inline-flex items-center gap-1 tabular-nums">
                    <Search className="w-3 h-3" />
                    <span>{mp3Reciters.length > 0 ? mp3Reciters.length : 244}+</span>
                  </span>
                </button>
              )
            ) : (
              <div className="h-10 px-3 rounded-xl bg-[#0b202d] border border-white/20 text-xs text-white/95 font-semibold inline-flex items-center gap-2 truncate sm:col-span-2">
                <Volume2 className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                <span className="truncate">{selectedMp3Reciter.name}</span>
              </div>
            )}

            {/* Tafsir Book OR 8-Language Translation & Tafsir Selector (directly accessible!) */}
            {mode !== 'audio' && (
              <div className="flex items-center gap-1.5">
                {translationLocale === 'ar' ? (
                  <select
                    value={tafsirBook}
                    onChange={(e) => {
                      const next = e.target.value as TafsirBookId;
                      setTafsirBook(next);
                      setTafsirDrawerOpen(true);
                    }}
                    aria-label="اختر نوع التفسير"
                    className="w-full h-10 px-2.5 rounded-xl bg-[#0b202d] border border-white/20 text-xs sm:text-sm text-white font-medium min-w-0"
                  >
                    {TAFSIR_BOOKS.map((book) => (
                      <option key={book.id} value={book.id}>
                        {book.ar}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="flex-1 h-10 px-2.5 rounded-xl bg-[#0b202d] border border-white/20 text-xs text-[var(--zahed-gold)] font-semibold inline-flex items-center gap-1.5 truncate">
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{activeLocaleDef.tafsirNameNative}</span>
                  </div>
                )}
              </div>
            )}
          </div>
          )}

          {/* Persistent Audio Elements (NEVER display:none so mobile browsers always allow playback!) */}
          <audio ref={ayahAudioRef} preload="auto" playsInline className="sr-only" />
          <div className={wirdReadOnlyMode && mode !== 'audio' ? 'sr-only' : 'rounded-xl bg-[#0b202d]/90 border border-white/15 px-3 py-2.5 space-y-2'}>
            {/* Row 1: Background Play + Sleep Timer side-by-side cleanly on 1 line */}
            <div className="grid grid-cols-2 gap-2 items-center">
              <button
                type="button"
                onClick={launchContinuousBackgroundAudio}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  activeBgTrack?.surahNumber === selectedSurah && isBgPlaying
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95'
                }`}
              >
                <Radio className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {activeBgTrack?.surahNumber === selectedSurah && isBgPlaying
                    ? (NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).bgPlayingShort
                    : (NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).bgPlayShort}
                </span>
              </button>

              <div className="min-h-[38px] px-2 rounded-lg border border-white/20 bg-[#0d2736] flex items-center gap-1.5">
                <Moon className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                <select
                  value={sleepTimerMode}
                  onChange={(e) => {
                    const nextMode = e.target.value as SleepTimerMode;
                    setSleepTimer(nextMode);
                    if (nextMode !== 'off' && !isBgPlaying) {
                      launchContinuousBackgroundAudio();
                    }
                  }}
                  aria-label={(NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).sleepTimerShort}
                  className="w-full min-w-0 bg-transparent text-xs font-bold text-white cursor-pointer focus:outline-none"
                >
                  <option value="off" className="bg-[#0d2736] text-white">
                    {(NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).sleepOff}
                  </option>
                  <option value="15" className="bg-[#0d2736] text-white">
                    {isAr ? '١٥ دقيقة' : '15 min'}
                  </option>
                  <option value="30" className="bg-[#0d2736] text-white">
                    {isAr ? '٣٠ دقيقة' : '30 min'}
                  </option>
                  <option value="45" className="bg-[#0d2736] text-white">
                    {isAr ? '٤٥ دقيقة' : '45 min'}
                  </option>
                  <option value="60" className="bg-[#0d2736] text-white">
                    {isAr ? '٦٠ دقيقة' : '60 min'}
                  </option>
                  <option value="end_of_surah" className="bg-[#0d2736] text-white">
                    {(NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).sleepEndSurah}
                  </option>
                </select>
              </div>
            </div>

            {/* Row 2: Auto-Next Surah cleanly underneath */}
            <div className="flex items-center justify-start">
              <label className="inline-flex items-center gap-1.5 text-[11px] text-white/85 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoContinueSurah}
                  onChange={(e) => setAutoContinueSurah(e.target.checked)}
                  className="accent-[var(--zahed-gold)] w-3.5 h-3.5 rounded"
                />
                <span>{(NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).autoNextSurah}</span>
              </label>
            </div>

            <audio
              ref={surahAudioRef}
              controls
              playsInline
              preload="metadata"
              src={resolvedSurahAudioSrc || surahAudioUrl}
              onPlay={() => {
                notifyExternalAudioStarted('quran');
                positionDirtyRef.current = true;
                wantSurahPlayRef.current = true;
                setIsSurahPlaying(true);
                setSurahAudioError(null);
                // Auto-save full Surah recitation locally in background so it replays offline!
                if (!resolvedSurahAudioSrc) {
                  void cacheAudioUrlInBackground(surahAudioUrl).then((res) => {
                    if (res.ok) {
                      void refreshOfflineAudioCount().then(setOfflineStats);
                    }
                  });
                }
              }}
              onPause={() => setIsSurahPlaying(false)}
              onEnded={() => {
                if (autoContinueSurah) {
                  const nextSurah = selectedSurah < 114 ? selectedSurah + 1 : 1;
                  wantSurahPlayRef.current = true;
                  setSelectedSurah(nextSurah);
                  setSurahSrcIndex(0);
                  window.setTimeout(() => {
                    surahAudioRef.current?.play().catch(() => {});
                  }, 350);
                } else {
                  wantSurahPlayRef.current = false;
                  setIsSurahPlaying(false);
                }
              }}
              onError={() => {
                // Silently switch to next distinct CDN provider before ever showing an error
                if (surahSrcIndex + 1 < surahAudioCandidates.length) {
                  setSurahSrcIndex((i) => i + 1);
                } else {
                  wantSurahPlayRef.current = false;
                  setIsSurahPlaying(false);
                  setSurahAudioError(
                    isAr
                      ? 'تعذّر تحميل التلاوة الآن — تأكد من الاتصال أو جرّب قارئاً آخر.'
                      : 'Could not load recitation — check connection or select another reciter.'
                  );
                }
              }}
              className="w-full h-9"
            />
            {surahAudioError && (
              <p className="text-[11px] text-[var(--zahed-gold)]">{surahAudioError}</p>
            )}
          </div>

          {/* Compact Smart All-Quran Search Bar (shown in Listen/Study mode) */}
          {mode !== 'audio' && !wirdReadOnlyMode && (
            <form onSubmit={handleGlobalSearch} className="relative">
              <div className="flex gap-2">
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-white/65 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type="search"
                    value={globalQuery}
                    onChange={(e) => setGlobalQuery(e.target.value)}
                    placeholder={
                      isAr
                        ? 'ابحث بكلمة من أي آية أو رقمها (مثل: البقرة ٢٥٥)...'
                        : 'Search any verse or reference (e.g. 2:255)...'
                    }
                    className="w-full h-10 ps-9 pe-3 rounded-xl bg-white/10 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/65 focus:outline-none focus:border-[var(--zahed-gold)]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={searchingGlobal}
                  className="h-10 px-4 rounded-xl bg-white text-[var(--zahed-petrol)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  {searchingGlobal ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                  <span>{isAr ? 'بحث' : 'Search'}</span>
                </button>
              </div>

              {/* Instant Smart Search Results Panel */}
              {globalSearchDone && (
                <div className="mt-2.5 rounded-xl border border-white/20 bg-[#0b202d] p-3 space-y-2 max-h-64 overflow-y-auto">
                  <div className="flex items-center justify-between text-xs text-[var(--zahed-gold)]">
                    <span className="font-semibold">
                      {globalHits.length > 0
                        ? isAr
                          ? `وُجدت ${globalHits.length} آية مطابقة — اضغط للانتقال`
                          : `Found ${globalHits.length} verses — click to open`
                        : isAr
                          ? 'لم تُوجد آيات مطابقة — جرّب كلمة أخرى.'
                          : 'No matching verses found — try another word.'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setGlobalHits([]);
                        setGlobalSearchDone(false);
                      }}
                      className="text-white/70 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {globalHits.map((hit) => (
                    <div
                      key={`${hit.globalNumber}`}
                      className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => jumpToHit(hit, false)}
                        className="text-start flex-1 min-w-0 cursor-pointer space-y-1"
                      >
                        <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                          {isAr
                            ? `سورة ${hit.surahNameAr} · الآية ${hit.ayahNumber}`
                            : `Surah ${hit.surahNameEn} · Verse ${hit.ayahNumber}`}
                        </div>
                        <p className="text-xs sm:text-sm text-white/95 line-clamp-2 leading-relaxed">
                          {hit.text}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => jumpToHit(hit, true)}
                        className="px-3 py-1.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-[11px] font-bold inline-flex items-center gap-1 shrink-0 self-start sm:self-center cursor-pointer"
                      >
                        <Film className="w-3.5 h-3.5" />
                        <span>{isAr ? 'مشاهدة' : 'Watch'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </form>
          )}
        </div>

        {/* =================================================================
            MAIN WORKSPACE:
            - Audio Mode: Searchable 114-Surah Drawer + 244+ Reciters Directory
            - Mushaf & Tafsir Modes: Focused Single-Verse Card + Collapsible Accordion Drawers
              (ZERO 286-verse scroll walls, ZERO page jumping!)
            ================================================================= */}
        {mode === 'audio' ? (
          <div className="p-4 sm:p-6 space-y-4">
            {/* Collapsible 114-Surah Index Accordion for Audio Mode */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 overflow-hidden">
              <button
                type="button"
                onClick={() => setIndexDrawerOpen((v) => !v)}
                aria-expanded={indexDrawerOpen}
                className="w-full px-4 py-3 flex items-center justify-between gap-2 text-start cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--text-primary)] min-w-0">
                  <List className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                  <span className="truncate">
                    {isAr
                      ? `فهرس السور (١١٤) · واقف عند: سورة ${currentSurahMeta.nameAr}`
                      : `114 Surahs · Current: Surah ${currentSurahMeta.nameEn}`}
                  </span>
                </span>
                {indexDrawerOpen ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                )}
              </button>

              {indexDrawerOpen && (
                <div className="p-3.5 border-t border-[var(--border-hairline)] space-y-2.5 bg-[var(--bg-surface)]">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                    <input
                      type="search"
                      value={surahSearch}
                      onChange={(e) => setSurahSearch(e.target.value)}
                      placeholder={isAr ? 'ابحث باسم السورة...' : 'Search Surah...'}
                      className="w-full h-9 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
                    />
                  </div>
                  <div className="max-h-60 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 pe-1">
                    {filteredSurahs.map((s) => {
                      const active = s.number === selectedSurah;
                      return (
                        <button
                          key={s.number}
                          type="button"
                          onClick={() => {
                            setSelectedSurah(s.number);
                            setIndexDrawerOpen(false);
                          }}
                          className={`text-start px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer truncate ${
                            active
                              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold'
                              : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                          }`}
                        >
                          {s.number}. {isAr ? s.nameAr : s.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 244+ Verified Reciters Directory */}
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                      {isAr
                        ? 'مكتبة التلاوات والمصحف المجوّد والنادر'
                        : 'Recitations, Mujawwad & Rare Recordings'}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {isAr
                        ? 'اختر التصنيف أو ابحث بالاسم (المرتل · المجوّد · المعلم · التلاوات النادرة).'
                        : 'Filter by school/style or search any reciter (Murattal, Mujawwad, Teaching, Rare).'}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                    {isAr
                      ? `${filteredMp3Reciters.length} / ${mp3Reciters.length || 300} تلاوة`
                      : `${filteredMp3Reciters.length} / ${mp3Reciters.length || 300} recitations`}
                  </span>
                </div>

                {/* Search Input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type="search"
                    value={mp3Search}
                    onChange={(e) => setMp3Search(e.target.value)}
                    placeholder={
                      isAr
                        ? 'ابحث بالاسم (مثال: عبدالباسط، المنشاوي، رفعت، الحصري)...'
                        : 'Search any reciter or style (e.g., Abdulbasit, Minshawi, Refaat)...'
                    }
                    className="w-full h-10 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                  />
                </div>

                {/* 1 Compact Row of Clean Dropdowns (Replaces Multi-Row Cluttered Buttons & Letter Bar) */}
                <div className={`grid gap-2 ${isAr ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
                  <select
                    value={mp3School}
                    onChange={(e) => setMp3School(e.target.value as ReciterSchoolId)}
                    aria-label={isAr ? 'المدرسة والتصنيف' : 'School & Category'}
                    className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
                  >
                    {RECITER_SCHOOL_TABS.map((tab) => (
                      <option key={tab.id} value={tab.id}>
                        {isAr ? tab.ar : tab.en}
                      </option>
                    ))}
                  </select>

                  <select
                    value={mp3Sort}
                    onChange={(e) => setMp3Sort(e.target.value as ReciterSortId)}
                    aria-label={isAr ? 'الترتيب' : 'Sort'}
                    className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
                  >
                    <option value="school_era_asc">
                      {isAr ? 'المدارس · الأقدم' : 'School · Oldest'}
                    </option>
                    <option value="era_asc">{isAr ? 'الأقدم فالأحدث' : 'Oldest First'}</option>
                    <option value="era_desc">{isAr ? 'الأحدث فالأقدم' : 'Newest First'}</option>
                    <option value="alpha_asc">{isAr ? 'أبجدي (أ – ي)' : 'A – Z'}</option>
                  </select>

                  {isAr && (
                    <select
                      value={mp3Letter}
                      onChange={(e) => setMp3Letter(e.target.value)}
                      aria-label="تصفية بالحرف"
                      className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] col-span-2 sm:col-span-1"
                    >
                      <option value="">كل الحروف</option>
                      {ARABIC_ALPHABET_LETTERS.map((ltr) => (
                        <option key={ltr} value={ltr}>
                          حرف ({ltr})
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {reciterSwitchNote && (
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {reciterSwitchNote}
                  </p>
                )}
              </div>

              {mp3Loading && mp3Reciters.length === 0 ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2 text-sm text-[var(--text-secondary)]">
                  <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-secondary)]" />
                  <span>{isAr ? 'جارٍ تحميل مكتبة القراء (250+ تلاوة)...' : 'Loading 250+ recitations...'}</span>
                </div>
              ) : filteredMp3Reciters.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-secondary)]">
                  {isAr ? 'لا يوجد قارئ مطابق لهذا البحث أو الفلتر.' : 'No reciter matches your filter.'}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pe-1">
                  {filteredMp3Reciters.map((rec) => {
                    const active = rec.uid === selectedMp3Reciter.uid;
                    const hasCurrentSurah = rec.surahSet.has(selectedSurah);
                    return (
                      <button
                        key={rec.uid}
                        type="button"
                        onClick={() => handleSelectMp3ReciterSafe(rec, false)}
                        className={`text-start p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                          active
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold)] text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-editorial text-base font-bold truncate">
                            {rec.name}
                          </span>
                          <Volume2
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-[var(--zahed-gold)]' : 'text-[var(--accent-secondary)]'
                            }`}
                          />
                        </div>
                        <p
                          className={`text-xs truncate ${
                            active ? 'text-[var(--zahed-ivory)]/80' : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {rec.rewaya}
                          {!hasCurrentSurah &&
                            (isAr
                              ? ` · (${rec.surahSet.size} سورة متاحة)`
                              : ` · (${rec.surahSet.size} Surahs)`)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {isAr
                    ? `هل تود مشاهدة آيات سورة ${currentSurahMeta.nameAr} مع التلاوة والتفسير المتزامن؟`
                    : `Watch Surah ${currentSurahMeta.nameEn} verses synchronized with audio & Tafsir`}
                </span>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
                  className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isAr ? 'فتح المصحف ومشاهدة الآيات' : 'Open Quran & Verse Theater'}</span>
                </button>
              </div>
            </div>
          </div>
        ) : wirdReadOnlyMode ? (
          loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-sm text-[var(--text-secondary)]">
              <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-secondary)]" />
              <span>{isAr ? 'جارٍ تحميل صفحات المصحف...' : 'Loading Mushaf pages...'}</span>
            </div>
          ) : errorMsg ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm text-[var(--status-alert)]">{errorMsg}</p>
              <button
                type="button"
                onClick={() => fetchSurahData(selectedSurah)}
                className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
              </button>
            </div>
          ) : (
            <InlineMushafBookView
              surahNumber={selectedSurah}
              surahNameAr={currentSurahMeta.nameAr}
              surahNameEn={currentSurahMeta.nameEn}
              revelationType={currentSurahMeta.revelationType}
              ayahs={ayahs}
              activeAyahIndex={activeAyahIndex}
              onSelectAyah={(idx) => {
                positionDirtyRef.current = true;
                setActiveAyahIndex(idx);
              }}
              isAyahBookmarked={isAyahBookmarked}
              onToggleBookmark={handleToggleAyahBookmark}
              onSelectSurah={(num) => {
                positionDirtyRef.current = true;
                setSelectedSurah(num);
              }}
              onPrevSurah={() => {
                positionDirtyRef.current = true;
                setSelectedSurah((n) => Math.max(1, n - 1));
              }}
              onNextSurah={() => {
                positionDirtyRef.current = true;
                setSelectedSurah((n) => Math.min(114, n + 1));
              }}
              onExpandFullScreen={() => {
                positionDirtyRef.current = true;
                setMushafOpen(true);
              }}
              lang={lang}
            />
          )
        ) : (
          <div className="p-4 sm:p-6 space-y-3.5">
            {loading ? (
              <div className="py-12 flex flex-col items-center justify-center gap-3 text-sm text-[var(--text-secondary)]">
                <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-secondary)]" />
                <span>{isAr ? 'جارٍ تحميل آيات السورة...' : 'Loading Surah verses...'}</span>
              </div>
            ) : errorMsg ? (
              <div className="py-8 text-center space-y-3">
                <p className="text-sm text-[var(--status-alert)]">{errorMsg}</p>
                <button
                  type="button"
                  onClick={() => fetchSurahData(selectedSurah)}
                  className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
                </button>
              </div>
            ) : activeAyah ? (
              <>
                {/* ===========================================================
                    0. AUTO-RESUME LAST READING / RECITATION STRIP (Only when saved spot exists!)
                    =========================================================== */}
                {resumeBannerPos && !resumeDismissed && (
                  <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 text-xs sm:text-sm">
                      <History className="w-4 h-4 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] shrink-0" />
                      <span className="font-semibold text-[var(--text-primary)] truncate">
                        {isAr
                          ? `آخر قراءة: سورة ${resumeBannerPos.surahNameAr} · الآية ${resumeBannerPos.ayahNumber}${
                              resumeBannerPos.pageNumber ? ` (صفحة ${resumeBannerPos.pageNumber})` : ''
                            }`
                          : `Last read: Surah ${resumeBannerPos.surahNameEn} · Verse ${resumeBannerPos.ayahNumber}`}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleResumeSavedPosition(false)}
                        className="h-8 px-3 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
                      >
                        {isAr ? 'متابعة' : 'Resume'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResumeSavedPosition(true)}
                        className="h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                      >
                        {isAr ? 'في المصحف' : 'Mushaf'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setResumeDismissed(true)}
                        aria-label={isAr ? 'إغلاق' : 'Dismiss'}
                        className="w-7 h-7 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* ===========================================================
                    1. FOCUSED SINGLE ACTIVE VERSE CARD (Synced with Audio & Selection — ZERO Scrolling Wall!)
                    =========================================================== */}
                <article
                  className={`rounded-2xl border border-[var(--zahed-gold)]/60 bg-[var(--bg-surface-subtle)] p-4 sm:p-6 space-y-4 transition-colors ${
                    readerPaperTone === 'sepia'
                      ? 'zahed-paper-sepia'
                      : readerPaperTone === 'night'
                        ? 'zahed-paper-night'
                        : ''
                  }`}
                >
                  {/* Top Bar: Current Position + Paper Tone + Bookmark + Listen/Watch Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                        {isAr
                          ? `سورة ${currentSurahMeta.nameAr} · الآية ${activeAyah.numberInSurah}/${ayahs.length} · ص ${activeAyah.page}`
                          : `Surah ${currentSurahMeta.nameEn} · Verse ${activeAyah.numberInSurah}/${ayahs.length} · p.${activeAyah.page}`}
                      </div>
                      {/* Inline Warm Sepia / Calm Night Paper Switcher */}
                      <div
                        role="group"
                        aria-label={isAr ? 'لون ورق المصحف' : 'Mushaf paper tone'}
                        className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                      >
                        {(
                          [
                            { id: 'default' as ReaderPaperTone, ar: 'عادي', en: 'Std' },
                            { id: 'sepia' as ReaderPaperTone, ar: 'ورق دافئ', en: 'Sepia' },
                            { id: 'night' as ReaderPaperTone, ar: 'ليلي هادئ', en: 'Calm' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setReaderPaperTone(opt.id);
                              saveReaderPaperTone(opt.id);
                            }}
                            className={`min-h-[28px] px-2 rounded-md text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                              readerPaperTone === opt.id
                                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {isAr ? opt.ar : opt.en}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleAyahBookmark(activeAyah, activeAyahIndex)}
                        title={isAr ? 'وضع أو إزالة علامة وقف عند هذه الآية' : 'Toggle stopping bookmark'}
                        aria-label={isAr ? 'علامة وقف' : 'Bookmark'}
                        className={`h-8 min-w-[34px] px-2 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer ${
                          isAyahBookmarked(selectedSurah, activeAyah.numberInSurah)
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                        }`}
                      >
                        {isAyahBookmarked(selectedSurah, activeAyah.numberInSurah) ? (
                          <BookmarkCheck className="w-3.5 h-3.5" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" />
                        )}
                        <span className="hidden sm:inline">
                          {isAyahBookmarked(selectedSurah, activeAyah.numberInSurah)
                            ? isAr
                              ? 'محفوظة'
                              : 'Marked'
                            : isAr
                              ? 'علامة وقف'
                              : 'Mark'}
                        </span>
                      </button>

                      {!wirdReadOnlyMode && (
                        <>
                          <button
                            type="button"
                            onClick={() => playAyahAtIndex(activeAyahIndex, false)}
                            aria-label={
                              playingAyahGlobal === activeAyah.number
                                ? isAr
                                  ? 'إيقاف التلاوة'
                                  : 'Pause'
                                : isAr
                                  ? 'تشغيل الآية'
                                  : 'Play verse'
                            }
                            title={
                              playingAyahGlobal === activeAyah.number
                                ? isAr
                                  ? 'إيقاف'
                                  : 'Pause'
                                : isAr
                                  ? 'تشغيل الآية'
                                  : 'Play verse'
                            }
                            className={`w-8 h-8 rounded-lg border text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer ${
                              playingAyahGlobal === activeAyah.number
                                ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                            }`}
                          >
                            {playingAyahGlobal === activeAyah.number ? (
                              <Pause className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEchoPauseEnabled((v) => {
                                const next = !v;
                                if (next) setAutoAdvance(true);
                                return next;
                              });
                            }}
                            title={
                              isAr
                                ? 'تأخير تلقائي بعد كل آية بنفس مدتها لتردّد خلف القارئ'
                                : 'Auto-pause after each verse for the same duration so you can repeat after the reciter'
                            }
                            className={`h-8 px-2 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                              echoPauseEnabled
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                            }`}
                          >
                            <Repeat className="w-3.5 h-3.5 shrink-0" />
                            <span>{isAr ? 'ترديد خلف القارئ' : 'Echo Repeat'}</span>
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          queueStudioCardAndNavigate(
                            {
                              kicker: isAr ? 'من كتاب الله الكريم' : 'From the Noble Quran',
                              mainText:
                                translationLocale === 'ar'
                                  ? activeAyah.text
                                  : `${activeAyah.text}\n\n${getLocalizedTranslationForAyah(activeAyah)}`,
                              source: isAr
                                ? `سورة ${currentSurahMeta.nameAr} — الآية ${activeAyah.numberInSurah}`
                                : `Surah ${currentSurahMeta.nameEn} — Verse ${activeAyah.numberInSurah} (${activeLocaleDef.shortCode})`,
                              isQuranText: translationLocale === 'ar',
                            },
                            navigate
                          )
                        }
                        title={isAr ? 'صمّم هذه الآية كبطاقة في استوديو الزاهد' : 'Design this verse as a card'}
                        className="h-8 min-w-[34px] px-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                        <span className="hidden sm:inline">{isAr ? 'صمّم كبطاقة' : 'Card'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setTadabburOpen((v) => !v)}
                        aria-expanded={tadabburOpen}
                        title={isAr ? 'دوّن خاطرة تدبّر على هذه الآية' : 'Add personal reflection on this verse'}
                        className={`h-8 min-w-[34px] px-2 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                          tadabburOpen
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                        }`}
                      >
                        <Feather className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">{isAr ? 'خاطرة' : 'Reflect'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setHifzTrainerOpen((v) => !v)}
                        aria-expanded={hifzTrainerOpen}
                        className={`h-8 px-2.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                          hifzTrainerOpen
                            ? 'border-emerald-500 bg-emerald-600 text-white'
                            : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]'
                        }`}
                      >
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {locale === 'ar'
                            ? 'المدرّب'
                            : locale === 'fr'
                              ? 'Coach'
                              : locale === 'tr'
                                ? 'Eğitmen'
                                : locale === 'id'
                                  ? 'Pelatih'
                                  : 'Trainer'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          positionDirtyRef.current = true;
                          setMushafOpen(true);
                        }}
                        className="h-8 px-2.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>{(NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar).mushafShort}</span>
                      </button>
                    </div>
                  </div>

                  {/* Live Echo Repeat-After-Reciter Countdown Banner */}
                  {echoCountdownSec !== null && (
                    <div
                      role="status"
                      className="rounded-xl border border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-200"
                    >
                      <span>
                        {isAr
                          ? `ردّد الآية الآن بصوتك خلف القارئ... (${echoCountdownSec.toFixed(1)} ث)`
                          : `Repeat the verse now after the reciter... (${echoCountdownSec.toFixed(1)}s)`}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (echoTimerRef.current !== null) {
                            window.clearInterval(echoTimerRef.current);
                            echoTimerRef.current = null;
                          }
                          setEchoCountdownSec(null);
                          if (activeAyahIndex + 1 < ayahs.length) {
                            playAyahAtIndex(activeAyahIndex + 1, true);
                          }
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[11px] font-bold cursor-pointer shrink-0"
                      >
                        {isAr ? 'الآية التالية الآن' : 'Next Now'}
                      </button>
                    </div>
                  )}

                  {/* Active Verse Script (Arabic Primary + Certified Localized Translation Underneath for Non-Arabic Languages) */}
                  {translationLocale === 'ar' ? (
                    <p
                      dir="rtl"
                      className="font-scripture text-2xl sm:text-3xl text-[var(--text-primary)] leading-[2.25] text-center py-2"
                    >
                      {activeAyah.text}{' '}
                      <span className="text-lg text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] font-sans tabular-nums">
                        ﴿{activeAyah.numberInSurah}﴾
                      </span>
                    </p>
                  ) : (
                    <div className="space-y-3 py-1">
                      <p
                        dir="rtl"
                        className="font-scripture text-xl sm:text-2xl text-[var(--text-primary)] leading-[2.15] text-center pb-2.5 border-b border-[var(--border-hairline)]"
                      >
                        {activeAyah.text}{' '}
                        <span className="text-base text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] font-sans tabular-nums">
                          ﴿{activeAyah.numberInSurah}﴾
                        </span>
                      </p>

                      {(() => {
                        const locKey = `${activeLocaleDef.quranEditionId}:${selectedSurah}`;
                        const translatedText = getLocalizedTranslationForAyah(activeAyah);
                        return (
                          <div className="space-y-2 text-center">
                            {localeTransLoading && translationLocale !== 'en' && !localeTranslationMap[locKey] ? (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Loading {activeLocaleDef.nativeName} certified translation...</span>
                              </span>
                            ) : (
                              <p
                                dir="ltr"
                                className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed"
                              >
                                {translatedText}
                              </p>
                            )}
                            <p className="text-[11px] font-semibold text-[var(--accent-secondary)]">
                              {activeLocaleDef.flag} {activeLocaleDef.quranTranslatorNative} ·{' '}
                              <span className="text-[var(--text-muted)] font-normal">
                                {activeLocaleDef.authorityNative}
                              </span>
                            </p>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* In-Place Ayah Switcher Bar (Prev Ayah | Direct Verse Picker | Next Ayah — ZERO page jumping!) */}
                  <div className="pt-3 border-t border-[var(--border-hairline)] grid grid-cols-3 gap-2 items-center">
                    <button
                      type="button"
                      disabled={activeAyahIndex <= 0}
                      onClick={() => {
                        positionDirtyRef.current = true;
                        const prev = Math.max(0, activeAyahIndex - 1);
                        if (playingAyahGlobal !== null) playAyahAtIndex(prev, true);
                        else setActiveAyahIndex(prev);
                      }}
                      className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 disabled:opacity-35 cursor-pointer"
                    >
                      <PrevIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{isAr ? 'السابقة' : 'Prev'}</span>
                    </button>

                    <select
                      value={activeAyahIndex}
                      onChange={(e) => {
                        positionDirtyRef.current = true;
                        const nextIdx = Number(e.target.value);
                        if (playingAyahGlobal !== null) playAyahAtIndex(nextIdx, true);
                        else setActiveAyahIndex(nextIdx);
                      }}
                      aria-label={isAr ? 'اختر رقم الآية' : 'Select Verse Number'}
                      className="h-9 px-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-center text-[var(--text-primary)] tabular-nums"
                    >
                      {ayahs.map((a, idx) => (
                        <option key={a.number} value={idx}>
                          {isAr ? `الآية ${a.numberInSurah}` : `Verse ${a.numberInSurah}`}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      disabled={activeAyahIndex >= ayahs.length - 1}
                      onClick={() => {
                        positionDirtyRef.current = true;
                        const next = Math.min(ayahs.length - 1, activeAyahIndex + 1);
                        if (playingAyahGlobal !== null) playAyahAtIndex(next, true);
                        else setActiveAyahIndex(next);
                      }}
                      className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 disabled:opacity-35 cursor-pointer"
                    >
                      <span>{isAr ? 'التالية' : 'Next'}</span>
                      <NextIcon className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </article>

                {tadabburOpen && (
                  <QuickTadabburDrawer
                    kind="quran"
                    anchorKey={`quran:${selectedSurah}:${activeAyah.numberInSurah}`}
                    referenceAr={`سورة ${currentSurahMeta.nameAr} · الآية ${activeAyah.numberInSurah}`}
                    referenceEn={`Surah ${currentSurahMeta.nameEn} · Ayah ${activeAyah.numberInSurah}`}
                    excerpt={activeAyah.text}
                    surah={selectedSurah}
                    ayah={activeAyah.numberInSurah}
                    onClose={() => setTadabburOpen(false)}
                  />
                )}

                {hifzTrainerOpen && (
                  <QuranMemorizationTrainer
                    surahNumber={selectedSurah}
                    ayahNumber={activeAyah.numberInSurah}
                    ayahText={activeAyah.text}
                    isAyahPlaying={playingAyahGlobal === activeAyah.number}
                    onPlayActiveAyah={() => playAyahAtIndex(activeAyahIndex, false)}
                    onJumpToAyah={(targetSurah, targetAyah) => {
                      positionDirtyRef.current = true;
                      if (targetSurah === selectedSurah) {
                        const idx = ayahs.findIndex((a) => a.numberInSurah === targetAyah);
                        setActiveAyahIndex(idx >= 0 ? idx : Math.max(0, targetAyah - 1));
                      } else {
                        setPendingTargetAyah(targetAyah);
                        setSelectedSurah(targetSurah);
                      }
                    }}
                  />
                )}

                {/* ===========================================================
                    2. COLLAPSIBLE ACCORDION #1 — TAFSIR IN ALL 8 LANGUAGES FOR THE ACTIVE VERSE
                    =========================================================== */}
                <section
                  className={`rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/60 overflow-hidden transition-colors ${
                    readerPaperTone === 'sepia'
                      ? 'zahed-paper-sepia'
                      : readerPaperTone === 'night'
                        ? 'zahed-paper-night'
                        : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setTafsirDrawerOpen((v) => !v)}
                    aria-expanded={tafsirDrawerOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-start cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] truncate">
                        {translationLocale === 'ar'
                          ? `تفسير الآية ${activeAyah.numberInSurah} من سورة ${currentSurahMeta.nameAr}`
                          : `${activeLocaleDef.flag} Tafsir — Surah ${currentSurahMeta.nameEn}, Verse ${activeAyah.numberInSurah}`}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                        {translationLocale === 'ar'
                          ? activeTafsirMeta.ar
                          : activeLocaleDef.tafsirNameNative}
                      </div>
                    </div>
                    {tafsirDrawerOpen ? (
                      <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}
                  </button>

                  {tafsirDrawerOpen && (
                    <div className="p-4 sm:p-5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-3.5">
                      {/* Quick Tafsir & 8-Language Switcher + Sheikh Al-Shaarawy Video Button */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {translationLocale === 'ar' ? (
                          <select
                            value={tafsirBook}
                            onChange={(e) => setTafsirBook(e.target.value as TafsirBookId)}
                            aria-label="اختر كتاب التفسير"
                            className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] flex-1 min-w-[200px]"
                          >
                            {TAFSIR_BOOKS.map((book) => (
                              <option key={book.id} value={book.id}>
                                {book.ar}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <div className="text-xs font-bold text-[var(--accent-secondary)] flex-1 min-w-[180px]">
                            {activeLocaleDef.tafsirNameNative}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {(() => {
                            const activeSpokenTafsir =
                              translationLocale === 'ar'
                                ? getTafsirTextForAyah(activeAyah) ||
                                  (tafsirBook === 'shaarawy'
                                    ? activeAyah.tafsirWaseet || activeAyah.tafsirMuyassar
                                    : activeAyah.tafsirMuyassar)
                                : getLocalizedTafsirForAyah(activeAyah) || activeAyah.tafsirMuyassar;
                            if (!activeSpokenTafsir) return null;
                            const introPrefix =
                              translationLocale === 'ar'
                                ? `تفسير الآية ${activeAyah.numberInSurah} من سورة ${currentSurahMeta.nameAr}، ${activeTafsirMeta.ar}: `
                                : `Tafsir of Surah ${currentSurahMeta.nameEn}, Verse ${activeAyah.numberInSurah}: `;
                            return (
                              <SpeakArabicButton
                                id={`quran-tafsir-${selectedSurah}-${activeAyah.numberInSurah}-${translationLocale === 'ar' ? tafsirBook : translationLocale}`}
                                textAr={`${introPrefix}${activeSpokenTafsir}`}
                                speechLang={translationLocale}
                                voiceStyle="scholar"
                                compact
                              />
                            );
                          })()}

                          {translationLocale === 'ar' && tafsirBook === 'shaarawy' && (
                            <button
                              type="button"
                              onClick={() => {
                                stopAyahAudio();
                                surahAudioRef.current?.pause();
                                notifyExternalAudioStarted('video');
                                setShaarawyPlayerOpen(true);
                              }}
                              className="h-9 px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                            >
                              <Video className="w-3.5 h-3.5" />
                              <span>مشاهدة الحلقة المرئية</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Bounded Scrollable Tafsir Body for ONLY the Selected Ayah */}
                      {translationLocale === 'ar' ? (
                        <div className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.95] max-h-[380px] overflow-y-auto whitespace-pre-line pe-1">
                          {(() => {
                            const tafsirText = getTafsirTextForAyah(activeAyah);
                            if (tafsirBook === 'shaarawy') {
                              const sKey = `${selectedSurah}:${activeAyah.numberInSurah}`;
                              const isLoadingThis = shaarawyLoadingKey === sKey;
                              if (isLoadingThis) {
                                return (
                                  <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5 py-4">
                                    <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-secondary)]" />
                                    <span>جارٍ تحميل تفسير الشيخ الشعراوي المكتوب للآية {activeAyah.numberInSurah}...</span>
                                  </span>
                                );
                              }
                              if (tafsirText) {
                                return tafsirText;
                              }
                              if (!(sKey in shaarawyWrittenMap)) {
                                return (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      loadShaarawyTextForAyah(selectedSurah, activeAyah.numberInSurah)
                                    }
                                    className="px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
                                  >
                                    تحميل تفسير الشيخ الشعراوي لهذه الآية
                                  </button>
                                );
                              }
                              return (
                                <span className="text-[var(--text-secondary)]">
                                  لم يكتمل التفسير المكتوب للشيخ الشعراوي رحمه الله لهذه الآية قبل وفاته —{' '}
                                  <strong className="text-[var(--text-primary)]">التفسير الوسيط:</strong>{' '}
                                  {activeAyah.tafsirWaseet || activeAyah.tafsirMuyassar}
                                </span>
                              );
                            }

                            if (extraTafsirLoading && !tafsirText) {
                              return (
                                <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>جارٍ تحميل نص التفسير...</span>
                                </span>
                              );
                            }

                            return tafsirText || activeAyah.tafsirMuyassar;
                          })()}
                        </div>
                      ) : (
                        <div className="space-y-3 max-h-[380px] overflow-y-auto pe-1">
                          {localeTransLoading && !getLocalizedTafsirForAyah(activeAyah) ? (
                            <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Loading {activeLocaleDef.nativeName} verified Tafsir...</span>
                            </span>
                          ) : (
                            <p dir="ltr" className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.85] whitespace-pre-line">
                              {getLocalizedTafsirForAyah(activeAyah)}
                            </p>
                          )}
                          <div className="pt-2.5 border-t border-[var(--border-hairline)] space-y-1">
                            <span className="text-[11px] font-bold text-[var(--accent-secondary)] block">
                              التفسير الميسّر (الأصل العربي):
                            </span>
                            <p dir="rtl" className="text-xs sm:text-sm text-[var(--text-secondary)] leading-[1.9]">
                              {activeAyah.tafsirMuyassar}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </section>

                {/* ===========================================================
                    3. COLLAPSIBLE ACCORDION #2 — SURAHS & AYAHS INDEX (Closed by Default!)
                    =========================================================== */}
                <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setIndexDrawerOpen((v) => !v)}
                    aria-expanded={indexDrawerOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-start cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <List className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                          {isAr
                            ? `فهرس السور والآيات · واقف عند: سورة ${currentSurahMeta.nameAr} (الآية ${activeAyah.numberInSurah})`
                            : `Surahs & Verses · At Surah ${currentSurahMeta.nameEn} (Verse ${activeAyah.numberInSurah})`}
                        </div>
                      </div>
                    </div>
                    {indexDrawerOpen ? (
                      <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}
                  </button>

                  {indexDrawerOpen && (
                    <div className="p-3.5 sm:p-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-3">
                      {/* Two Clean Sub-Tabs: Current Surah Verses vs All 114 Surahs */}
                      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
                        <button
                          type="button"
                          onClick={() => setIndexDrawerTab('ayahs')}
                          className={`h-8 rounded-lg text-xs font-bold cursor-pointer ${
                            indexDrawerTab === 'ayahs'
                              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                              : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {isAr
                            ? `آيات سورة ${currentSurahMeta.nameAr} (${ayahs.length})`
                            : `Verses (${ayahs.length})`}
                        </button>
                        <button
                          type="button"
                          onClick={() => setIndexDrawerTab('surahs')}
                          className={`h-8 rounded-lg text-xs font-bold cursor-pointer ${
                            indexDrawerTab === 'surahs'
                              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                              : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {isAr ? 'كل السور (١١٤)' : 'All 114 Surahs'}
                        </button>
                      </div>

                      {indexDrawerTab === 'ayahs' ? (
                        <div className="max-h-60 overflow-y-auto grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1.5 pe-1">
                          {ayahs.map((a, idx) => {
                            const active = idx === activeAyahIndex;
                            return (
                              <button
                                key={a.number}
                                type="button"
                                onClick={() => {
                                  if (playingAyahGlobal !== null) playAyahAtIndex(idx, true);
                                  else setActiveAyahIndex(idx);
                                  setIndexDrawerOpen(false);
                                }}
                                className={`h-9 rounded-lg text-xs font-bold tabular-nums cursor-pointer transition-colors ${
                                  active
                                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                                    : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                                }`}
                              >
                                {a.numberInSurah}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <div className="relative">
                            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                            <input
                              type="search"
                              value={surahSearch}
                              onChange={(e) => setSurahSearch(e.target.value)}
                              placeholder={isAr ? 'ابحث باسم السورة...' : 'Filter 114 Surahs...'}
                              className="w-full h-9 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
                            />
                          </div>
                          <div className="max-h-60 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 pe-1">
                            {filteredSurahs.map((s) => {
                              const active = s.number === selectedSurah;
                              return (
                                <button
                                  key={s.number}
                                  type="button"
                                  onClick={() => {
                                    setSelectedSurah(s.number);
                                    setIndexDrawerOpen(false);
                                  }}
                                  className={`text-start px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer truncate ${
                                    active
                                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold'
                                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                                  }`}
                                >
                                  {s.number}. {isAr ? s.nameAr : s.nameEn}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </section>

                {/* ===========================================================
                    4. COLLAPSIBLE ACCORDION #3 — FULL SURAH MUSHAF READING (Closed by Default!)
                    =========================================================== */}
                <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setFullSurahDrawerOpen((v) => !v)}
                    aria-expanded={fullSurahDrawerOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-start cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--text-primary)] min-w-0">
                      <BookOpen className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                      <span className="truncate">
                        {isAr
                          ? `قراءة سورة ${currentSurahMeta.nameAr} كاملة متتالية (${ayahs.length} آية)`
                          : `Read Full Surah ${currentSurahMeta.nameEn} (${ayahs.length} Verses)`}
                      </span>
                    </span>
                    {fullSurahDrawerOpen ? (
                      <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}
                  </button>

                  {fullSurahDrawerOpen && (
                    <div className="p-4 sm:p-5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2.5 max-h-[440px] overflow-y-auto">
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {isAr
                          ? 'اضغط على أي آية لعرض تفسيرها والاستماع إليها في البطاقة الرئيسية أعلاه.'
                          : 'Tap any verse to focus its audio & Tafsir above.'}
                      </p>
                      {ayahs.map((a, idx) => {
                        const isSelected = idx === activeAyahIndex;
                        return (
                          <button
                            key={a.number}
                            type="button"
                            onClick={() => {
                              setActiveAyahIndex(idx);
                              setFullSurahDrawerOpen(false);
                            }}
                            className={`w-full text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[var(--zahed-gold)] bg-[var(--bg-surface-subtle)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 hover:border-[var(--accent-gold)]'
                            }`}
                          >
                            {translationLocale === 'ar' ? (
                              <p dir="rtl" className="font-scripture text-xl text-[var(--text-primary)] leading-[2.1]">
                                {a.text}{' '}
                                <span className="text-sm text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] font-sans tabular-nums">
                                  ﴿{a.numberInSurah}﴾
                                </span>
                              </p>
                            ) : (
                              <div className="space-y-1.5">
                                <p dir="rtl" className="font-scripture text-lg text-[var(--text-primary)] leading-[2]">
                                  {a.text}{' '}
                                  <span className="text-xs text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] font-sans tabular-nums">
                                    ﴿{a.numberInSurah}﴾
                                  </span>
                                </p>
                                <p dir="ltr" className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                  <strong className="text-[var(--accent-secondary)] me-1.5">{a.numberInSurah}.</strong>
                                  {getLocalizedTranslationForAyah(a)}
                                </p>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* ===========================================================
                    5. COLLAPSIBLE ACCORDION #4 — STOPPING BOOKMARKS & OFFLINE STORAGE (Closed by Default!)
                    =========================================================== */}
                <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setBookmarksDrawerOpen((v) => !v)}
                    aria-expanded={bookmarksDrawerOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-start cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--text-primary)] min-w-0">
                      <Bookmark className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                      <span className="truncate tabular-nums">
                        {isAr
                          ? `علامات الوقف والمحفوظات أوفلاين (${bookmarks.length} علامة · ${offlineStats.surahs.length} سورة · ${offlineStats.audioCount} تلاوة)`
                          : `Bookmarks & Offline Cache (${bookmarks.length} marks · ${offlineStats.surahs.length} Surahs · ${offlineStats.audioCount} audio)`}
                      </span>
                    </span>
                    {bookmarksDrawerOpen ? (
                      <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}
                  </button>

                  {bookmarksDrawerOpen && (
                    <div className="p-4 sm:p-5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
                      {/* Part A: Custom Stopping Bookmarks ("علامات الوقف") */}
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                            {isAr ? 'علامات الوقف المحفوظة' : 'Saved Stopping Bookmarks'}
                          </h4>
                          <button
                            type="button"
                            onClick={() => handleToggleAyahBookmark(activeAyah, activeAyahIndex)}
                            className="h-8 px-3 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {isAyahBookmarked(selectedSurah, activeAyah.numberInSurah) ? (
                              <BookmarkCheck className="w-3.5 h-3.5" />
                            ) : (
                              <Bookmark className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {isAyahBookmarked(selectedSurah, activeAyah.numberInSurah)
                                ? isAr
                                  ? 'إزالة علامة الآية الحالية'
                                  : 'Remove Current Mark'
                                : isAr
                                  ? `حفظ علامة عند الآية ${activeAyah.numberInSurah}`
                                  : `Mark Verse ${activeAyah.numberInSurah}`}
                            </span>
                          </button>
                        </div>

                        {bookmarks.length === 0 ? (
                          <p className="text-xs text-[var(--text-muted)]">
                            {isAr
                              ? 'لا توجد علامات وقف بعد — اضغط على «علامة وقف» عند أي آية أو داخل المصحف للرجوع إليها فوراً.'
                              : 'No stopping bookmarks yet — tap Mark on any verse or inside the Mushaf.'}
                          </p>
                        ) : (
                          <div className="space-y-2 max-h-56 overflow-y-auto pe-1">
                            {bookmarks.map((bm) => (
                              <div
                                key={bm.id}
                                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-2.5 flex flex-wrap items-center justify-between gap-2"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    jumpToSurahAndAyah(bm.surahNumber, bm.ayahNumber, 'reader');
                                    setBookmarksDrawerOpen(false);
                                  }}
                                  className="text-start flex-1 min-w-[170px] cursor-pointer space-y-0.5"
                                >
                                  <div className="text-xs font-bold text-[var(--text-primary)]">
                                    {isAr
                                      ? `سورة ${bm.surahNameAr} · الآية ${bm.ayahNumber}${
                                          bm.pageNumber ? ` (صفحة ${bm.pageNumber})` : ''
                                        }`
                                      : `Surah ${bm.surahNameEn} · Verse ${bm.ayahNumber}`}
                                  </div>
                                  <p className="text-xs text-[var(--text-secondary)] truncate">
                                    {bm.snippetAr}
                                  </p>
                                </button>

                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      jumpToSurahAndAyah(bm.surahNumber, bm.ayahNumber, 'mushaf');
                                      setBookmarksDrawerOpen(false);
                                    }}
                                    className="h-8 px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)] cursor-pointer"
                                  >
                                    {isAr ? 'في المصحف' : 'Mushaf'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setBookmarks(removeQuranBookmark(bm.id))}
                                    aria-label={isAr ? 'حذف العلامة' : 'Remove Bookmark'}
                                    className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--status-alert)] inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Part B: Local Offline Storage ("التخزين المحلي أوفلاين") */}
                      <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                              {isAr ? 'التخزين المحلي للعمل بدون إنترنت' : 'Local Offline Storage'}
                            </h4>
                            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                              {isAr
                                ? 'كل سورة تفتحها أو آية تستمع إليها أو تفسير تقرأه يُحفظ تلقائياً على جهازك للعمل أوفلاين.'
                                : 'Every Surah, verse audio, and Tafsir you open or play is saved automatically on your device.'}
                            </p>
                          </div>
                        </div>

                        {/* Quick Quran Script Switcher + Open Full Offline Download Manager */}
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold text-[var(--text-secondary)] block">
                            {isAr ? 'نوع الرسم القرآني المعروض:' : 'Active Quran Script:'}
                          </label>
                          <select
                            value={quranScript}
                            onChange={(e) => {
                              const nextScript = e.target.value as QuranScriptId;
                              setQuranScript(nextScript);
                              saveQuranScriptPref(nextScript);
                            }}
                            className="w-full h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)]"
                          >
                            {QURAN_SCRIPT_OPTIONS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {isAr ? opt.nameAr : opt.nameEn}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setOfflineModalOpen(true)}
                            className="h-9 px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>
                              {isAr ? 'فتح مركز التحميل أوفلاين (تحديد السور والرسم)' : 'Open Offline Download Manager'}
                            </span>
                          </button>

                          <button
                            type="button"
                            disabled={cachingSurahOffline}
                            onClick={handleSaveCurrentSurahAudioOffline}
                            className="h-9 px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
                          >
                            {cachingSurahOffline ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Download className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {isAr
                                ? `حفظ صوت ${currentSurahMeta.nameAr}`
                                : `Save ${currentSurahMeta.nameEn} Audio`}
                            </span>
                          </button>

                          {(offlineStats.surahs.length > 0 || offlineStats.audioCount > 0) && (
                            <button
                              type="button"
                              onClick={handleClearOfflineCache}
                              className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--status-alert)] inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{isAr ? 'مسح التخزين' : 'Clear Cache'}</span>
                            </button>
                          )}
                        </div>

                        {offlineFeedback && (
                          <p className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                            {offlineFeedback}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </section>

                {/* Quiet Verified Attribution Line */}
                <p className="text-[11px] text-[var(--text-muted)] text-center pt-1">
                  {translationLocale === 'ar'
                    ? 'النص القرآني: الرسم العثماني المعتمد (مجمع الملك فهد لطباعة المصحف الشريف) · الشاشة تبقى مضيئة تلقائياً أثناء القراءة'
                    : `${activeLocaleDef.flag} ${activeLocaleDef.quranTranslatorNative} · ${activeLocaleDef.authorityNative} · King Fahd Complex Uthmani Script`}
                </p>
              </>
            ) : null}
          </div>
        )}
      </section>

      {/* =====================================================================
          CINEMA VERSE THEATER («مشاهدة واستماع — الصوت والآيات والتفسير»)
          TRUE Interactive Fullscreen (100dvh edge-to-edge + Native Fullscreen API + Touch Swipe!)
          ===================================================================== */}
      {cinemaOpen && activeAyah && (
        <div
          ref={cinemaStageRef}
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'مشاهدة واستماع الآيات' : 'Quran Watch & Listen Theater'}
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartXRef.current;
            const endX = e.changedTouches[0]?.clientX ?? null;
            touchStartXRef.current = null;
            if (startX === null || endX === null) return;
            const dx = endX - startX;
            if (Math.abs(dx) < 55) return;
            // Swipe next/prev respecting RTL/LTR direction
            const goNext = isAr ? dx > 0 : dx < 0;
            const targetIdx = goNext
              ? Math.min(ayahs.length - 1, activeAyahIndex + 1)
              : Math.max(0, activeAyahIndex - 1);
            if (targetIdx !== activeAyahIndex) {
              if (playingAyahGlobal !== null) playAyahAtIndex(targetIdx, true);
              else setActiveAyahIndex(targetIdx);
            }
          }}
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#06131c]/95 backdrop-blur-md ${
            cinemaExpanded ? 'p-0' : 'p-0 sm:p-4'
          }`}
        >
          <div
            className={`relative w-full overflow-hidden shadow-2xl flex flex-col border-[var(--zahed-gold)]/45 transition-all ${activeStageTheme.shellCls} ${
              cinemaExpanded
                ? 'h-[100dvh] w-screen max-w-none rounded-none border-0'
                : 'h-[100dvh] sm:h-auto sm:max-h-[94dvh] sm:max-w-4xl rounded-none sm:rounded-3xl sm:border'
            }`}
          >
            {/* Switchable Full-Bleed Serene Backdrop */}
            {activeStageTheme.imgSrc && (
              <img
                src={activeStageTheme.imgSrc}
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity ${
                  cinemaExpanded ? 'opacity-25' : 'opacity-18'
                }`}
              />
            )}

            {/* Header: Ultra-Sleek Translucent Bar in Fullscreen Mode, Clean Standard Header otherwise */}
            <header
              className={`relative z-10 px-3 sm:px-5 border-b flex items-center justify-between gap-2 shrink-0 ${
                cinemaExpanded ? 'py-2 bg-black/35 backdrop-blur-md border-white/10' : `py-3 ${activeStageTheme.headerCls}`
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-editorial text-sm sm:text-lg font-bold leading-tight truncate">
                    {isAr
                      ? `سورة ${currentSurahMeta.nameAr} · الآية ${activeAyah.numberInSurah}/${ayahs.length}`
                      : `Surah ${currentSurahMeta.nameEn} · ${activeAyah.numberInSurah}/${ayahs.length}`}
                  </h3>
                  {!cinemaExpanded && (
                    <p className="text-[11px] opacity-75 truncate">
                      {isAr ? currentVerseReciter.nameAr : currentVerseReciter.nameEn}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                {/* Switch Backdrop Theme */}
                <button
                  type="button"
                  onClick={() => {
                    const order: Array<'sanctuary' | 'emerald' | 'parchment' | 'midnight'> = [
                      'sanctuary',
                      'emerald',
                      'parchment',
                      'midnight',
                    ];
                    const next = order[(order.indexOf(cinemaBackdrop) + 1) % order.length];
                    setCinemaBackdrop(next);
                  }}
                  title={isAr ? `تغيير الخلفية (${activeStageTheme.labelAr})` : `Backdrop: ${activeStageTheme.labelEn}`}
                  aria-label={isAr ? 'تغيير الخلفية' : 'Change Backdrop'}
                  className={`h-8 px-2 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                    isLightStage && !cinemaExpanded
                      ? 'border-[#c5a467]/50 bg-white/80 text-[#142c38]'
                      : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
                  <span className="hidden sm:inline">
                    {isAr ? activeStageTheme.labelAr : activeStageTheme.labelEn}
                  </span>
                </button>

                {/* Font Size Toggle */}
                <button
                  type="button"
                  onClick={() =>
                    setCinemaFontScale((s) => (s === 'md' ? 'lg' : s === 'lg' ? 'xl' : 'md'))
                  }
                  title={isAr ? 'تغيير حجم الخط' : 'Font Size'}
                  aria-label={isAr ? 'تغيير حجم الخط' : 'Font Size'}
                  className={`h-8 px-2 rounded-lg border text-[11px] font-bold cursor-pointer ${
                    isLightStage && !cinemaExpanded
                      ? 'border-[#c5a467]/50 bg-white/80 text-[#142c38]'
                      : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {cinemaFontScale === 'md' ? 'أ' : cinemaFontScale === 'lg' ? 'أ+' : 'أ++'}
                </button>

                {/* Share Verse Button */}
                <button
                  type="button"
                  onClick={() => setShareMenuOpen((v) => !v)}
                  title={isAr ? 'مشاركة الآية' : 'Share Verse'}
                  aria-label={isAr ? 'مشاركة الآية' : 'Share Verse'}
                  className={`w-8 h-8 rounded-lg border inline-flex items-center justify-center cursor-pointer ${
                    shareMenuOpen
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : isLightStage && !cinemaExpanded
                        ? 'border-[#c5a467]/50 bg-white/80 text-[#142c38]'
                        : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>

                {/* TRUE Fullscreen Immersive Toggle */}
                <button
                  type="button"
                  onClick={toggleCinemaFullscreen}
                  title={
                    cinemaExpanded
                      ? isAr
                        ? 'إنهاء ملء الشاشة'
                        : 'Exit Fullscreen'
                      : isAr
                        ? 'وضع ملء الشاشة التفاعلي'
                        : 'Immersive Fullscreen'
                  }
                  aria-label={cinemaExpanded ? 'Exit Fullscreen' : 'Immersive Fullscreen'}
                  className={`h-8 px-2 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                    cinemaExpanded
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : isLightStage
                        ? 'border-[#c5a467]/50 bg-white/80 text-[#142c38]'
                        : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {cinemaExpanded ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden xs:inline">
                    {cinemaExpanded ? (isAr ? 'تصغير' : 'Exit') : (isAr ? 'ملء الشاشة' : 'Full')}
                  </span>
                </button>

                {/* Close */}
                <button
                  type="button"
                  onClick={() => {
                    stopAyahAudio();
                    setShareMenuOpen(false);
                    setCinemaExpanded(false);
                    if (document.fullscreenElement) {
                      document.exitFullscreen().catch(() => {});
                    }
                    setCinemaOpen(false);
                  }}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className={`w-8 h-8 rounded-lg inline-flex items-center justify-center cursor-pointer ${
                    isLightStage && !cinemaExpanded
                      ? 'bg-[#142c38]/10 text-[#142c38] hover:bg-[#142c38]/20'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Clean Share Bar (WhatsApp / Facebook / Copy Post) */}
            {shareMenuOpen && (
              <div
                className={`relative z-10 px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs ${activeStageTheme.headerCls}`}
              >
                <span className="font-bold text-[var(--zahed-gold)]">
                  {isAr ? 'مشاركة الآية والتفسير:' : 'Share this Verse:'}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(buildSharePayload(activeAyah).fullText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:opacity-95"
                  >
                    {isAr ? 'واتساب' : 'WhatsApp'}
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      buildSharePayload(activeAyah).appLink
                    )}&quote=${encodeURIComponent(buildSharePayload(activeAyah).fullText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold hover:opacity-95"
                  >
                    {isAr ? 'فيسبوك' : 'Facebook'}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyVerseShare(activeAyah)}
                    className="px-3 py-1.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedShare ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {copiedShare
                        ? isAr
                          ? 'تم النسخ!'
                          : 'Copied!'
                        : isAr
                          ? 'نسخ كمنشور'
                          : 'Copy Post'}
                    </span>
                  </button>
                  {typeof navigator !== 'undefined' && 'share' in navigator && (
                    <button
                      type="button"
                      onClick={() => handleNativeVerseShare(activeAyah)}
                      className="px-3 py-1.5 rounded-lg border border-current/25 font-bold cursor-pointer"
                    >
                      {isAr ? 'مشاركة سريعة' : 'More'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Center Illuminated Verse + Synchronized Tafsir */}
            <div
              className={`relative z-10 flex-1 overflow-y-auto flex flex-col justify-between gap-4 ${
                cinemaExpanded ? 'px-5 sm:px-14 py-6 sm:py-10' : 'px-4 sm:px-8 py-4 sm:py-6'
              }`}
            >
              {/* The Active Verse on Stage (Dramatically larger in True Fullscreen!) */}
              <div className="my-auto text-center space-y-5 py-2 max-w-5xl mx-auto w-full">
                {translationLocale === 'ar' ? (
                  <p
                    dir="rtl"
                    className={`font-scripture leading-[2.25] ${activeStageTheme.verseTextCls} ${
                      cinemaExpanded
                        ? cinemaFontScale === 'xl'
                          ? 'text-4xl sm:text-6xl'
                          : cinemaFontScale === 'lg'
                            ? 'text-3xl sm:text-5xl'
                            : 'text-2xl sm:text-4xl'
                        : cinemaFontScale === 'xl'
                          ? 'text-3xl sm:text-5xl'
                          : cinemaFontScale === 'lg'
                            ? 'text-2xl sm:text-4xl'
                            : 'text-xl sm:text-3xl'
                    }`}
                  >
                    {activeAyah.text}{' '}
                    <span className="text-[var(--zahed-gold)] font-sans text-lg sm:text-2xl tabular-nums">
                      ﴿{activeAyah.numberInSurah}﴾
                    </span>
                  </p>
                ) : (
                  <div className="space-y-3">
                    <p
                      dir="rtl"
                      className={`font-scripture leading-[2.1] ${activeStageTheme.verseTextCls} ${
                        cinemaExpanded ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {activeAyah.text}{' '}
                      <span className="text-[var(--zahed-gold)] font-sans text-base sm:text-xl tabular-nums">
                        ﴿{activeAyah.numberInSurah}﴾
                      </span>
                    </p>
                    <p
                      dir="ltr"
                      className={`font-editorial leading-relaxed ${activeStageTheme.verseTextCls} ${
                        cinemaExpanded
                          ? 'text-xl sm:text-3xl'
                          : cinemaFontScale === 'xl'
                            ? 'text-xl sm:text-2xl'
                            : cinemaFontScale === 'lg'
                              ? 'text-lg sm:text-xl'
                              : 'text-base sm:text-lg'
                      }`}
                    >
                      {getLocalizedTranslationForAyah(activeAyah)}
                    </p>
                  </div>
                )}

                {/* Audio Status & Progress Bar */}
                <div className="max-w-sm mx-auto space-y-2">
                  <div className="h-1.5 rounded-full bg-current/15 overflow-hidden">
                    <div
                      className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
                      style={{
                        width: `${Math.round(((activeAyahIndex + 1) / Math.max(1, ayahs.length)) * 100)}%`,
                      }}
                    />
                  </div>
                  {ayahAudioStatus === 'loading' && (
                    <p className="text-[11px] text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{isAr ? 'جارٍ تحميل تلاوة الآية...' : 'Loading verse audio...'}</span>
                    </p>
                  )}
                  {ayahAudioStatus === 'error' && (
                    <button
                      type="button"
                      onClick={() => playAyahAtIndex(activeAyahIndex, true)}
                      className="text-[11px] text-[var(--zahed-gold)] underline cursor-pointer"
                    >
                      {isAr
                        ? 'تعذّر تشغيل الصوت — اضغط هنا لإعادة المحاولة'
                        : 'Audio interrupted — tap to retry'}
                    </button>
                  )}
                  {cinemaExpanded && (
                    <p className="text-[11px] opacity-60">
                      {isAr
                        ? 'اسحب يميناً أو يساراً للتنقل بين الآيات'
                        : 'Swipe left or right to move between verses'}
                    </p>
                  )}
                </div>
              </div>

              {/* Synchronized Tafsir Card (Supports all 8 Languages!) */}
              {(!cinemaExpanded || cinemaShowTafsirDrawer) && (
                translationLocale === 'ar' ? (
                  <div className={`rounded-2xl border p-3.5 sm:p-5 space-y-2.5 shrink-0 max-w-4xl mx-auto w-full ${activeStageTheme.cardCls}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--zahed-gold)]">
                        تفسير الآية {activeAyah.numberInSurah}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <select
                          value={tafsirBook}
                          onChange={(e) => setTafsirBook(e.target.value as TafsirBookId)}
                          className={`h-8 px-2.5 rounded-lg border text-xs font-semibold max-w-[230px] ${
                            isLightStage
                              ? 'bg-[#f6f1e4] border-[#c5a467]/50 text-[#142c38]'
                              : 'bg-[#0d2331] border-white/25 text-white'
                          }`}
                        >
                          {TAFSIR_BOOKS.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.ar}
                            </option>
                          ))}
                        </select>
                        {(() => {
                          const cinemaTafsirSpoken =
                            getTafsirTextForAyah(activeAyah) ||
                            activeAyah.tafsirWaseet ||
                            activeAyah.tafsirMuyassar;
                          if (!cinemaTafsirSpoken) return null;
                          return (
                            <SpeakArabicButton
                              id={`quran-cinema-tafsir-${selectedSurah}-${activeAyah.numberInSurah}-${tafsirBook}`}
                              textAr={`تفسير الآية ${activeAyah.numberInSurah} من سورة ${currentSurahMeta.nameAr}: ${cinemaTafsirSpoken}`}
                              speechLang="ar"
                              voiceStyle="scholar"
                              compact
                            />
                          );
                        })()}
                        {tafsirBook === 'shaarawy' && (
                          <button
                            type="button"
                            onClick={() => {
                              stopAyahAudio();
                              notifyExternalAudioStarted('video');
                              setShaarawyPlayerOpen(true);
                            }}
                            className="h-8 px-2.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>فيديو</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div
                      className={`text-sm sm:text-base leading-relaxed max-h-40 sm:max-h-48 overflow-y-auto whitespace-pre-line ${activeStageTheme.cardTextCls}`}
                    >
                      {tafsirBook === 'shaarawy' ? (
                        shaarawyLoadingKey === `${selectedSurah}:${activeAyah.numberInSurah}` ? (
                          <span className="inline-flex items-center gap-1.5 text-xs">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--zahed-gold)]" />
                            <span>جارٍ تحميل تفسير الشيخ الشعراوي المكتوب لهذه الآية...</span>
                          </span>
                        ) : getTafsirTextForAyah(activeAyah) ? (
                          getTafsirTextForAyah(activeAyah)
                        ) : (
                          `لم يكتمل التفسير المكتوب للشيخ الشعراوي رحمه الله لهذه الآية قبل وفاته — التفسير الوسيط: ${
                            activeAyah.tafsirWaseet || activeAyah.tafsirMuyassar
                          }`
                        )
                      ) : extraTafsirLoading && !getTafsirTextForAyah(activeAyah) ? (
                        'جارٍ تحميل التفسير...'
                      ) : (
                        getTafsirTextForAyah(activeAyah) || activeAyah.tafsirMuyassar
                      )}
                    </div>
                  </div>
                ) : (
                  <div className={`rounded-2xl border p-3.5 sm:p-5 space-y-2 max-w-4xl mx-auto w-full ${activeStageTheme.cardCls} ${activeStageTheme.cardTextCls}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--zahed-gold)]">
                      <span>{activeLocaleDef.flag} {activeLocaleDef.tafsirNameNative}</span>
                      <div className="flex items-center gap-2">
                        {getLocalizedTafsirForAyah(activeAyah) && (
                          <SpeakArabicButton
                            id={`quran-cinema-tafsir-${selectedSurah}-${activeAyah.numberInSurah}-${translationLocale}`}
                            textAr={getLocalizedTafsirForAyah(activeAyah)}
                            speechLang={translationLocale}
                            voiceStyle="scholar"
                            compact
                          />
                        )}
                        <span className="text-[10px] opacity-80">{activeLocaleDef.authorityNative}</span>
                      </div>
                    </div>
                    <p dir="ltr" className="text-xs sm:text-sm leading-relaxed max-h-36 overflow-y-auto">
                      {getLocalizedTafsirForAyah(activeAyah)}
                    </p>
                  </div>
                )
              )}
            </div>

            {/* Bottom Transport Dock: Ultra-Clean Floating Strip in Fullscreen, Complete Dock otherwise */}
            <footer
              className={`relative z-10 px-3 sm:px-6 border-t shrink-0 ${
                cinemaExpanded
                  ? 'py-2.5 bg-black/40 backdrop-blur-md border-white/10 space-y-2'
                  : `py-3 space-y-2.5 ${activeStageTheme.footerCls}`
              }`}
            >
              {/* Row A: Reciter + Repeat + Auto-Next (Hidden in immersive fullscreen unless needed) */}
              {!cinemaExpanded ? (
                <div className="flex items-center gap-1.5">
                  <select
                    value={verseReciterId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setVerseReciterId(nextId);
                      verseReciterRef.current = nextId;
                      if (playingAyahGlobal !== null) {
                        playAyahAtIndex(activeAyahIndex, true);
                      }
                    }}
                    aria-label={isAr ? 'القارئ' : 'Reciter'}
                    className={`flex-1 min-w-0 h-9 px-2.5 rounded-xl border text-xs font-medium ${
                      isLightStage
                        ? 'bg-white border-[#c5a467]/50 text-[#142c38]'
                        : 'bg-[#0d2331] border-white/25 text-white'
                    }`}
                  >
                    {VERSE_RECITERS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {isAr ? r.nameAr : r.nameEn}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setRepeatAyah((v) => !v)}
                    className={`h-9 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                      repeatAyah
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : 'border-current/25 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تكرار' : 'Loop'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAutoAdvance((v) => !v)}
                    className={`h-9 px-2.5 rounded-xl border text-xs font-bold shrink-0 cursor-pointer ${
                      autoAdvance
                        ? 'border-[var(--zahed-gold)] text-[var(--zahed-gold)]'
                        : 'border-current/25 opacity-60'
                    }`}
                  >
                    {isAr ? 'تلقائي' : 'Auto'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEchoPauseEnabled((v) => {
                        const next = !v;
                        if (next) setAutoAdvance(true);
                        return next;
                      });
                    }}
                    className={`h-9 px-2.5 rounded-xl border text-xs font-bold shrink-0 cursor-pointer ${
                      echoPauseEnabled
                        ? 'border-emerald-500 bg-emerald-600 text-white'
                        : 'border-current/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    {echoCountdownSec !== null
                      ? isAr
                        ? `ردّد (${echoCountdownSec.toFixed(1)}ث)`
                        : `Repeat (${echoCountdownSec.toFixed(1)}s)`
                      : isAr
                        ? 'ترديد خلف القارئ'
                        : 'Echo Repeat'}
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setCinemaShowTafsirDrawer((v) => !v)}
                    className={`h-8 px-3 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                      cinemaShowTafsirDrawer
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : 'border-white/25 bg-white/10 text-white'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {cinemaShowTafsirDrawer
                        ? isAr
                          ? 'إخفاء التفسير'
                          : 'Hide Tafsir'
                        : isAr
                          ? 'إظهار التفسير'
                          : 'Show Tafsir'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRepeatAyah((v) => !v)}
                    className={`h-8 px-2.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                      repeatAyah
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : 'border-white/25 bg-white/10 text-white'
                    }`}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تكرار' : 'Loop'}</span>
                  </button>
                </div>
              )}

              {/* Row B: Crisp 3-Column Transport Bar (Prev Ayah | Play/Pause | Next Ayah) */}
              <div className="grid grid-cols-3 gap-2 max-w-2xl mx-auto">
                <button
                  type="button"
                  disabled={activeAyahIndex <= 0}
                  onClick={() => {
                    const prev = Math.max(0, activeAyahIndex - 1);
                    if (playingAyahGlobal !== null) playAyahAtIndex(prev, true);
                    else setActiveAyahIndex(prev);
                  }}
                  className="h-11 px-2 rounded-xl border border-current/25 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1 disabled:opacity-35 cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4 shrink-0" />
                  <span>{isAr ? 'السابقة' : 'Prev'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (playingAyahGlobal === activeAyah.number && ayahAudioStatus === 'playing') {
                      stopAyahAudio();
                    } else {
                      playAyahAtIndex(activeAyahIndex, true);
                    }
                  }}
                  className="h-11 px-3 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {ayahAudioStatus === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                      <span>{isAr ? 'تحميل...' : 'Loading'}</span>
                    </>
                  ) : playingAyahGlobal === activeAyah.number ? (
                    <>
                      <Pause className="w-4 h-4 shrink-0" />
                      <span>{isAr ? 'إيقاف' : 'Pause'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 shrink-0" />
                      <span>{isAr ? 'تشغيل' : 'Play'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={activeAyahIndex >= ayahs.length - 1}
                  onClick={() => {
                    const next = Math.min(ayahs.length - 1, activeAyahIndex + 1);
                    if (playingAyahGlobal !== null) playAyahAtIndex(next, true);
                    else setActiveAyahIndex(next);
                  }}
                  className="h-11 px-2 rounded-xl border border-current/25 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1 disabled:opacity-35 cursor-pointer"
                >
                  <span>{isAr ? 'التالية' : 'Next'}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </button>
              </div>

              {/* Row C: Quiet Surah Switch Strip (shown in standard mode) */}
              {!cinemaExpanded && (
                <div className="flex items-center justify-between text-[11px] opacity-80 pt-0.5">
                  <button
                    type="button"
                    disabled={selectedSurah <= 1}
                    onClick={() => {
                      stopAyahAudio();
                      setSelectedSurah((n) => Math.max(1, n - 1));
                    }}
                    className="hover:underline disabled:opacity-35 cursor-pointer inline-flex items-center gap-1"
                  >
                    <PrevIcon className="w-3.5 h-3.5" />
                    <span>{isAr ? 'السورة السابقة' : 'Previous Surah'}</span>
                  </button>
                  <span className="tabular-nums">
                    {isAr ? `الآية ${activeAyah.numberInSurah} من ${ayahs.length}` : `${activeAyah.numberInSurah} / ${ayahs.length}`}
                  </span>
                  <button
                    type="button"
                    disabled={selectedSurah >= 114}
                    onClick={() => {
                      stopAyahAudio();
                      setSelectedSurah((n) => Math.min(114, n + 1));
                    }}
                    className="hover:underline disabled:opacity-35 cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>{isAr ? 'السورة التالية' : 'Next Surah'}</span>
                    <NextIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </footer>
          </div>
        </div>
      )}

      {/* =====================================================================
          FULL-PAGE INTERACTIVE MUSHAF READER («المصحف الشريف»)
          Authentic Madinah Pages · Synced Highlight & Auto Page-Flip · 4 Paper Themes · Bookmarks
          ===================================================================== */}
      {mushafOpen && ayahs.length > 0 && (
        <MushafPageModal
          surahNumber={selectedSurah}
          surahNameAr={currentSurahMeta.nameAr}
          surahNameEn={currentSurahMeta.nameEn}
          revelationType={currentSurahMeta.revelationType}
          ayahs={ayahs}
          activeAyahIndex={activeAyahIndex}
          playingAyahGlobal={playingAyahGlobal}
          ayahAudioStatus={ayahAudioStatus}
          verseReciterId={verseReciterId}
          verseReciters={VERSE_RECITERS}
          onChangeReciter={(nextId) => {
            positionDirtyRef.current = true;
            setVerseReciterId(nextId);
            verseReciterRef.current = nextId;
            if (playingAyahGlobal !== null) {
              playAyahAtIndex(activeAyahIndex, true);
            }
          }}
          tafsirLabelAr={activeTafsirMeta.ar}
          getTafsirTextForAyah={getTafsirTextForAyah}
          onSelectAyah={(idx) => {
            positionDirtyRef.current = true;
            setActiveAyahIndex(idx);
          }}
          onPlayAyah={(idx, forcePlay) => playAyahAtIndex(idx, forcePlay)}
          onStopAudio={stopAyahAudio}
          isAyahBookmarked={isAyahBookmarked}
          onToggleBookmark={handleToggleAyahBookmark}
          onPrevSurah={() => {
            positionDirtyRef.current = true;
            setSelectedSurah((n) => Math.max(1, n - 1));
          }}
          onNextSurah={() => {
            positionDirtyRef.current = true;
            setSelectedSurah((n) => Math.min(114, n + 1));
          }}
          onClose={() => {
            stopAyahAudio();
            setMushafOpen(false);
          }}
          readOnly={wirdReadOnlyMode}
          lang={lang}
        />
      )}

      {/* =====================================================================
          IN-APP SHEIKH AL-SHAARAWY SMART VIDEO PLAYER (NO EXTERNAL REDIRECT!)
          ===================================================================== */}
      {shaarawyPlayerOpen && (
        <ShaarawyInAppPlayer
          surahNumber={selectedSurah}
          surahNameAr={currentSurahMeta.nameAr}
          surahNameEn={currentSurahMeta.nameEn}
          ayahs={ayahs}
          initialAyahIndex={activeAyahIndex}
          lang={lang}
          onClose={() => setShaarawyPlayerOpen(false)}
          onPrevSurah={() => setSelectedSurah((n) => Math.max(1, n - 1))}
          onNextSurah={() => setSelectedSurah((n) => Math.min(114, n + 1))}
        />
      )}

      {/* =====================================================================
          SEARCHABLE 244+ RECITERS PICKER MODAL (FOR MUSHAF & TAFSIR MODES)
          ===================================================================== */}
      {reciterPickerOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-5 bg-[var(--zahed-midnight)]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'مكتبة القراء والتلاوات' : 'Reciters Library'}
          onClick={() => setReciterPickerOpen(false)}
        >
          <div
            className="w-screen h-[100dvh] sm:w-full sm:max-w-2xl sm:h-[85vh] flex flex-col rounded-none sm:rounded-3xl border-0 sm:border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Slim Full-Width Header */}
            <div className="px-4 py-3 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h3 className="font-editorial text-base sm:text-lg font-bold truncate">
                  {isAr
                    ? `مكتبة القراء (${mp3Reciters.length || 300}+ تلاوة)`
                    : `Reciters Library (${mp3Reciters.length || 300}+ Recitations)`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReciterPickerOpen(false)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-white/85 hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Compact 2-Row Filter Bar (Search + 1 Row of Dropdowns -> 75%+ Space for Reciter List!) */}
            <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] space-y-2 bg-[var(--bg-canvas)]/70 shrink-0">
              <div className="flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type="search"
                    value={mp3Search}
                    onChange={(e) => setMp3Search(e.target.value)}
                    placeholder={
                      isAr
                        ? 'ابحث بالاسم (عبدالباسط، المنشاوي، رفعت...)'
                        : 'Search reciter name...'
                    }
                    className="w-full h-9 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm text-[var(--text-primary)]"
                  />
                </div>
                <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setReciterPickerTab('all244')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer tabular-nums ${
                      reciterPickerTab === 'all244'
                        ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? 'كل القراء' : 'All'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReciterPickerTab('verse')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer tabular-nums ${
                      reciterPickerTab === 'verse'
                        ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? `آية بآية (${VERSE_RECITERS.length})` : `Verse (${VERSE_RECITERS.length})`}
                  </button>
                </div>
              </div>

              {reciterPickerTab === 'all244' && (
                <div className={`grid gap-1.5 ${isAr ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  <select
                    value={mp3School}
                    onChange={(e) => setMp3School(e.target.value as ReciterSchoolId)}
                    aria-label={isAr ? 'التصنيف' : 'Category'}
                    className="h-8 px-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)] truncate"
                  >
                    {RECITER_SCHOOL_TABS.map((tab) => (
                      <option key={tab.id} value={tab.id}>
                        {isAr ? tab.ar : tab.en}
                      </option>
                    ))}
                  </select>

                  <select
                    value={mp3Sort}
                    onChange={(e) => setMp3Sort(e.target.value as ReciterSortId)}
                    aria-label={isAr ? 'الترتيب' : 'Sort'}
                    className="h-8 px-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)] truncate"
                  >
                    <option value="school_era_asc">
                      {isAr ? 'المدارس · الأقدم' : 'School · Oldest'}
                    </option>
                    <option value="era_asc">{isAr ? 'الأقدم فالأحدث' : 'Oldest'}</option>
                    <option value="era_desc">{isAr ? 'الأحدث فالأقدم' : 'Newest'}</option>
                    <option value="alpha_asc">{isAr ? 'أبجدي (أ – ي)' : 'A – Z'}</option>
                  </select>

                  {isAr && (
                    <select
                      value={mp3Letter}
                      onChange={(e) => setMp3Letter(e.target.value)}
                      aria-label="الحرف"
                      className="h-8 px-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)]"
                    >
                      <option value="">كل الحروف</option>
                      {ARABIC_ALPHABET_LETTERS.map((ltr) => (
                        <option key={ltr} value={ltr}>
                          حرف ({ltr})
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}
            </div>

            {/* Scrollable Results List (Now Takes 75%+ of the Full Screen!) */}
            <div className="flex-1 overflow-y-auto p-3.5">
              {reciterPickerTab === 'verse' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {filteredVerseReciters.map((r) => {
                    const active = !customSurahReciter && verseReciterId === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setCustomSurahReciter(null);
                          setVerseReciterId(r.id);
                          verseReciterRef.current = r.id;
                          stopAyahAudio();
                          setIsSurahPlaying(false);
                          setSurahSrcIndex(0);
                          setSurahAudioError(null);
                          setReciterPickerOpen(false);
                        }}
                        className={`text-start p-3 rounded-xl border transition-colors cursor-pointer space-y-0.5 ${
                          active
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold)] text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="text-sm font-bold truncate">
                          {isAr ? r.nameAr : r.nameEn}
                        </div>
                        <div
                          className={`text-[11px] truncate ${
                            active ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {isAr ? `${r.schoolAr} · تلاوة آية بآية وسورة كاملة` : `${r.schoolEn} · Verse & Full Surah`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : mp3Loading && mp3Reciters.length === 0 ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2 text-sm text-[var(--text-secondary)]">
                  <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-secondary)]" />
                  <span>{isAr ? 'جارٍ تحميل جميع القراء (250+ تلاوة)...' : 'Loading 250+ recitations...'}</span>
                </div>
              ) : filteredMp3Reciters.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-secondary)]">
                  {isAr ? 'لا يوجد قارئ مطابق لهذا البحث.' : 'No reciter matches your search.'}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {filteredMp3Reciters.map((rec) => {
                    const active = customSurahReciter?.uid === rec.uid;
                    const hasCurrentSurah = rec.surahSet.has(selectedSurah);
                    return (
                      <button
                        key={rec.uid}
                        type="button"
                        onClick={() => handleSelectMp3ReciterSafe(rec, true)}
                        className={`text-start p-3 rounded-xl border transition-colors cursor-pointer space-y-0.5 ${
                          active
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold)] text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold truncate">{rec.name}</span>
                          <Volume2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              active ? 'text-[var(--zahed-gold)]' : 'text-[var(--accent-secondary)]'
                            }`}
                          />
                        </div>
                        <div
                          className={`text-[11px] truncate ${
                            active ? 'text-[var(--zahed-ivory)]/80' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {rec.rewaya}
                          {!hasCurrentSurah &&
                            (isAr ? ` · (${rec.surahSet.size} سورة)` : ` · (${rec.surahSet.size} Surahs)`)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          LIGHTWEIGHT QURAN OFFLINE DOWNLOAD MANAGER (Script + Tafsir + 64kbps Audio)
          ===================================================================== */}
      {offlineModalOpen && (
        <QuranOfflineDownloadModal
          lang={lang}
          initialSurah={selectedSurah}
          initialReciterId={verseReciterId}
          onClose={() => setOfflineModalOpen(false)}
          onOpenQuran={() => {
            setOfflineModalOpen(false);
            setMushafOpen(true);
          }}
        />
      )}
    </>
  );
};
