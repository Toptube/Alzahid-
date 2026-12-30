import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BellRing,
  Check,
  Copy,
  Download,
  Headphones,
  Heart,
  HeartHandshake,
  HelpCircle,
  Home,
  Loader2,
  Mic,
  Moon,
  Music2,
  Pause,
  Play,
  Radio,
  Search,
  Settings,
  Share2,
  SkipBack,
  SkipForward,
  Sliders,
  Square,
  Subtitles,
  Sun,
  Timer,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBackgroundAudio } from '../../context/BackgroundAudioContext';
import type { AppLocale } from '../../i18n/languages';
import { ALL_STATIONS, type RadioStation } from '../../data/radio/stations';
import hisnAzkarTexts from '../../data/radio/hisnAzkarTexts.json';
import {
  TRANSLATIONS as RADIO_TRANSLATIONS,
  type LangCode,
  type OriginSchool,
  type StationCategory,
} from '../../data/radio/radioTranslations';
import {
  getRareConcertStreamUrl,
  RARE_CONCERT_TRACKS,
  RARE_MASTER_PROFILES,
  type RareConcertTrack,
  type RareMasterId,
} from '../../data/rareConcertsArchive';
import {
  getIbtihalStreamUrl,
  IBTIHALAT_TRACKS,
  MUNSHID_PROFILES,
  type IbtihalTrack,
  type MunshidId,
} from '../../data/ibtihalatArchive';
import {
  QURANIC_DUAS_LIST,
  SUNNAH_AND_SHAARAWI_DUAS_LIST,
  type HisnAdhkarItem,
} from '../../data/dailyAdhkarData';
import { buildAbsoluteShareUrl } from '../../lib/cleanRoutes';
import { transcribeBase64WavWithClientWhisper } from '../../lib/clientWhisperFallback';
import { matchesArabicNameSmart } from '../../lib/arabicSearch';
import {
  acquireMediaWakeLock,
  enableBackgroundWorkerAndNotifications,
  getBackgroundWorkerStatus,
  type BackgroundWorkerStatus,
} from '../../lib/backgroundWorkerService';
import {
  OrnateSanctuaryCartouche,
  SanctuaryBackgroundDecor,
} from '../worship/WorshipSanctuaryShell';

export type VintageRadioTab = 'radio' | 'rare' | 'ibtihalat' | 'duas';

export interface VintageIslamicRadioSanctuaryProps {
  initialTab?: VintageRadioTab;
  initialStationId?: string;
  initialMasterId?: string;
  initialMunshidId?: string;
}

type WoodFinishId =
  | 'walnut'
  | 'oak_beige'
  | 'mahogany'
  | 'olive_wood'
  | 'rosewood'
  | 'golden_cedar';

type DuaGroupId = 'quran' | 'jibril_khatm' | 'shaarawi';

interface WoodFinishPreset {
  id: WoodFinishId;
  nameAr: string;
  nameEn: string;
  cabinetBg: string;
  deckBg: string;
  outerEdge: string;
  metalOuter: string;
  metalInner: string;
  beadBg: string;
  footColor: string;
  grainStroke: string;
}

const STORAGE_WOOD_FINISH = 'zahed_vintage_radio_wood_v1';
const STORAGE_RADIO_FAVS = 'zahed_islamic_radio_favs_v1';
const STORAGE_AUDIO_FAVS = 'zahed_vintage_audio_favs_v1';
const STORAGE_PINNED_STATIONS = 'zahed_radio_dial_stations_v1';
const STORAGE_PINNED_RARE = 'zahed_radio_dial_rare_v1';
const STORAGE_PINNED_IBTIHALAT = 'zahed_radio_dial_ibtihalat_v1';
const STORAGE_PINNED_DUAS = 'zahed_radio_dial_duas_v1';
const STORAGE_FIRST_GUIDE_SEEN = 'zahed_radio_first_guide_v2';
const OFFLINE_CACHE_NAME = 'zahed-vintage-radio-offline-v1';

const WOOD_FINISHES: WoodFinishPreset[] = [
  {
    id: 'walnut',
    nameAr: 'جوزي عتيق',
    nameEn: 'Classic Walnut',
    cabinetBg:
      'linear-gradient(160deg, #7e4b28 0%, #5b3117 34%, #42210d 72%, #2c1407 100%)',
    deckBg:
      'linear-gradient(180deg, #522b14 0%, #3d1f0d 55%, #291307 100%)',
    outerEdge: '#9e663e',
    metalOuter: 'linear-gradient(135deg, #f3e6c8 0%, #a58f65 32%, #efe3c4 62%, #756241 100%)',
    metalInner: '#d8b058',
    beadBg:
      'repeating-linear-gradient(28deg, rgba(255,220,175,0.18) 0px, rgba(255,220,175,0.18) 2px, transparent 2px, transparent 5px), radial-gradient(circle at 32% 28%, #9d6038, #572e16 62%, #2b1407 100%)',
    footColor: '#241005',
    grainStroke: 'rgba(255, 214, 165, 0.12)',
  },
  {
    id: 'oak_beige',
    nameAr: 'بيج خشبي',
    nameEn: 'Warm Oak Beige',
    cabinetBg:
      'linear-gradient(160deg, #cfb082 0%, #ad8b5c 38%, #87673d 75%, #694e2c 100%)',
    deckBg:
      'linear-gradient(180deg, #4b351b 0%, #372512 55%, #24170a 100%)',
    outerEdge: '#e6cba0',
    metalOuter: 'linear-gradient(135deg, #ffffff 0%, #b7b9bc 35%, #f2f2f2 65%, #77797d 100%)',
    metalInner: '#d2aa52',
    beadBg:
      'repeating-linear-gradient(28deg, rgba(95,62,25,0.2) 0px, rgba(95,62,25,0.2) 2px, transparent 2px, transparent 5px), radial-gradient(circle at 32% 28%, #e4caa0, #ac8a5c 62%, #6d502e 100%)',
    footColor: '#543c1f',
    grainStroke: 'rgba(82, 48, 16, 0.14)',
  },
  {
    id: 'mahogany',
    nameAr: 'بني ماهوجني',
    nameEn: 'Deep Mahogany',
    cabinetBg:
      'linear-gradient(160deg, #5c2d22 0%, #3d1a12 42%, #280f0a 78%, #180805 100%)',
    deckBg:
      'linear-gradient(180deg, #3a1912 0%, #28100b 55%, #190805 100%)',
    outerEdge: '#854a3b',
    metalOuter: 'linear-gradient(135deg, #f5e2b5 0%, #9b7a38 35%, #f1d99f 65%, #684f1d 100%)',
    metalInner: '#dfba65',
    beadBg:
      'repeating-linear-gradient(28deg, rgba(255,195,165,0.16) 0px, rgba(255,195,165,0.16) 2px, transparent 2px, transparent 5px), radial-gradient(circle at 32% 28%, #773d2f, #3e1b13 62%, #1d0a07 100%)',
    footColor: '#160704',
    grainStroke: 'rgba(255, 195, 162, 0.1)',
  },
  {
    id: 'olive_wood',
    nameAr: 'زيتوني خشبي',
    nameEn: 'Antique Olive Wood',
    cabinetBg:
      'linear-gradient(160deg, #62613b 0%, #464628 40%, #31311a 76%, #1f200f 100%)',
    deckBg:
      'linear-gradient(180deg, #434326 0%, #31311a 55%, #202110 100%)',
    outerEdge: '#898758',
    metalOuter: 'linear-gradient(135deg, #eef0e6 0%, #a0a695 35%, #e6ead9 65%, #6c7262 100%)',
    metalInner: '#d8b45c',
    beadBg:
      'repeating-linear-gradient(28deg, rgba(235,230,175,0.17) 0px, rgba(235,230,175,0.17) 2px, transparent 2px, transparent 5px), radial-gradient(circle at 32% 28%, #7d7b4f, #464728 62%, #232413 100%)',
    footColor: '#1b1c0d',
    grainStroke: 'rgba(236, 230, 170, 0.11)',
  },
  {
    id: 'rosewood',
    nameAr: 'نبيتي خشبي',
    nameEn: 'Burgundy Rosewood',
    cabinetBg:
      'linear-gradient(160deg, #742b34 0%, #521a21 40%, #380e14 76%, #24070b 100%)',
    deckBg:
      'linear-gradient(180deg, #4f1a21 0%, #391016 55%, #25080c 100%)',
    outerEdge: '#a04b56',
    metalOuter: 'linear-gradient(135deg, #f7ebcf 0%, #b59352 35%, #f3e2bb 65%, #7a5d29 100%)',
    metalInner: '#e1bc68',
    beadBg:
      'repeating-linear-gradient(28deg, rgba(255,195,205,0.16) 0px, rgba(255,195,205,0.16) 2px, transparent 2px, transparent 5px), radial-gradient(circle at 32% 28%, #963f4a, #531a22 62%, #28090d 100%)',
    footColor: '#1f070a',
    grainStroke: 'rgba(255, 192, 202, 0.1)',
  },
  {
    id: 'golden_cedar',
    nameAr: 'أرز ذهبي',
    nameEn: 'Golden Cedar',
    cabinetBg:
      'linear-gradient(160deg, #9d6229 0%, #774417 40%, #562f0d 76%, #3b1e07 100%)',
    deckBg:
      'linear-gradient(180deg, #522d0e 0%, #3d2008 55%, #291404 100%)',
    outerEdge: '#ca8948',
    metalOuter: 'linear-gradient(135deg, #ffffff 0%, #c6c7ca 35%, #f4f4f6 65%, #7e8085 100%)',
    metalInner: '#e7c36f',
    beadBg:
      'repeating-linear-gradient(28deg, rgba(255,225,165,0.2) 0px, rgba(255,225,165,0.2) 2px, transparent 2px, transparent 5px), radial-gradient(circle at 32% 28%, #c6833c, #794618 62%, #3f2109 100%)',
    footColor: '#331a06',
    grainStroke: 'rgba(255, 224, 160, 0.13)',
  },
];

interface HisnAzkarEntry {
  arTitle: string;
  enTitle: string;
  items: { ar: string; en: string; count: number }[];
}

const HISN_TEXT_MAP = hisnAzkarTexts as Record<string, HisnAzkarEntry>;

interface LiveArchiveApiTrack {
  id: string;
  archiveId: string;
  fileName: string;
  titleAr: string;
  duration: string;
  streamUrl: string;
}

interface UnifiedAudioTrack {
  id: string;
  tab: Exclude<VintageRadioTab, 'radio'>;
  masterKey?: string;
  titleAr: string;
  shortTitleAr: string;
  titleEn: string;
  shortTitleEn: string;
  performerAr: string;
  performerEn: string;
  subtitleAr: string;
  subtitleEn: string;
  duration: string;
  urls: string[];
  duaGroup?: DuaGroupId;
}

const KNOWN_SURAHS_AR = [
  'الفاتحة', 'البقرة', 'آل عمران', 'النساء', 'المائدة', 'الأنعام', 'الأعراف', 'الأنفال', 'التوبة', 'يونس',
  'هود', 'يوسف', 'الرعد', 'إبراهيم', 'الحجر', 'النحل', 'الإسراء', 'الكهف', 'مريم', 'طه',
  'الأنبياء', 'الحج', 'المؤمنون', 'النور', 'الفرقان', 'الشعراء', 'النمل', 'القصص', 'العنكبوت', 'الروم',
  'لقمان', 'السجدة', 'الأحزاب', 'سبأ', 'فاطر', 'يس', 'ياسين', 'الصافات', 'ص', 'الزمر',
  'غافر', 'فصلت', 'الشورى', 'الزخرف', 'الدخان', 'الجاثية', 'الأحقاف', 'محمد', 'الفتح', 'الحجرات',
  'ق', 'الذاريات', 'الطور', 'النجم', 'القمر', 'الرحمن', 'الواقعة', 'الحديد', 'المجادلة', 'الحشر',
  'الممتحنة', 'الصف', 'الجمعة', 'المنافقون', 'التغابن', 'الطلاق', 'التحريم', 'الملك', 'القلم', 'الحاقة',
  'المعارج', 'نوح', 'الجن', 'المزمل', 'المدثر', 'القيامة', 'الإنسان', 'المرسلات', 'النبأ', 'النازعات',
  'عبس', 'التكوير', 'الانفطار', 'المطففين', 'الانشقاق', 'البروج', 'الطارق', 'الأعلى', 'الغاشية', 'الفجر',
  'البلد', 'الشمس', 'الليل', 'الضحى', 'الشرح', 'التين', 'العلق', 'القدر', 'البينة', 'الزلزلة',
  'العاديات', 'القارعة', 'التكاثر', 'العصر', 'الهمزة', 'الفيل', 'قريش', 'الماعون', 'الكوثر', 'الكافرون',
  'النصر', 'المسد', 'الإخلاص', 'الفلق', 'الناس',
];

const PERSON_NAME_SURAHS = new Set([
  'محمد',
  'إبراهيم',
  'ابراهيم',
  'يوسف',
  'نوح',
  'لقمان',
  'مريم',
  'طه',
  'هود',
  'يونس',
]);

/**
 * Extracts crisp ultra-short Surah or concise track label for the vintage radio dial
 * WITHOUT ever misreading a reciter's own name (e.g. "الشيخ محمد رفعت") as Surah "محمد"!
 */
function shortenTrackTitleAr(raw: string | undefined | null): string {
  const cleaned = String(raw ?? '').trim();
  if (!cleaned) return '';

  // 1. Explicit "سورة <name>" / "سورتا <name>" ALWAYS wins immediately
  for (const surah of KNOWN_SURAHS_AR) {
    if (
      cleaned.includes(`سورة ${surah}`) ||
      cleaned.includes(`سوره ${surah}`) ||
      cleaned.includes(`سورتا ${surah}`) ||
      cleaned.includes(`سورتى ${surah}`) ||
      cleaned.includes(`سورتي ${surah}`)
    ) {
      return surah === 'ياسين' ? 'يس' : surah;
    }
  }

  // 2. Strip reciter full names & boilerplate BEFORE fallback Surah search
  const withoutReciter = cleaned
    .replace(
      /(?:فضيلة\s+)?(?:القارئ\s+|القاري\s+)?(?:الكبير\s+|الجليل\s+)?(?:الشيخ\s+)?(?:محمد\s+رفعت|محمد\s+صديق\s+المنشاوي|مصطفى\s+[إا]سماعيل|عبد\s*الباسط\s*(?:محمد\s*)?عبد\s*الصمد|محمود\s+خليل\s+الحصري|محمود\s+علي\s+البنا|محمد\s+محمود\s+الطبلاوي|الشحات\s+محمد\s+[أا]نور|محمد\s+الليثي|محمد\s+عمران|طه\s+الفشني|كامل\s+يوسف\s+البهتيمي|سيد\s+النقشبندي|شعبان\s+الصياد|حمدي\s+الزامل|راغب\s+مصطفى\s+غلوش|[أا]حمد\s+نعينع|[أا]بو\s+العينين\s+شعيشع|محمد\s+جبريل)/gi,
      ' '
    )
    .replace(/\b(?:الشيخ|القارئ|القاري|رحمه\s+الله|صوتي|mp3|مصحف\s+مجود|للقارئ)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // 3. Fallback Surah match ONLY for non-person-name Surahs (never match bare "محمد" from reciter names!)
  for (const surah of KNOWN_SURAHS_AR) {
    if (surah.length >= 3 && !PERSON_NAME_SURAHS.has(surah) && withoutReciter.includes(surah)) {
      return surah === 'ياسين' ? 'يس' : surah;
    }
  }

  const stripped = (withoutReciter || cleaned)
    .replace(/^(مقطع|تلاوة|حفلة|ابتهال|توشيح|دعاء|ما\s+تيسر\s+من)\s+/g, '')
    .replace(/\s*[—–-]\s*$/g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/^\d+\s*[-_.]?\s*/g, '')
    .trim();
  if (stripped.length <= 24) return stripped || cleaned.slice(0, 24);
  return `${stripped.slice(0, 22)}…`;
}

function shortenTrackTitleEn(raw: string | undefined | null): string {
  const safe = String(raw ?? '').trim();
  if (!safe) return '';
  const surahMatch = safe.match(/Surah\s+([A-Za-z'’-]+(?:\s+[A-Za-z'’-]+)?)/i);
  if (surahMatch?.[1]) return surahMatch[1];
  const base = safe.split(/[—–-]/)[0]?.trim() || safe;
  return base.length <= 20 ? base : `${base.slice(0, 18)}…`;
}

function shortenPersonName(name: string | undefined | null): string {
  return String(name ?? '')
    .replace(/^الشيخ\s+/g, '')
    .replace(/^الإمام\s+/g, '')
    .replace(/^Sheikh\s+/i, '')
    .replace(/\s*\(.*?\)/g, '')
    .trim();
}

function shortenStationDialLabel(st: RadioStation, lang: LangCode): string {
  const full = String(st?.names?.[lang] || st?.names?.ar || '').trim();
  if (!full) return '';
  if (lang === 'ar') {
    if (full.includes('القاهرة')) return 'القاهرة';
    if (full.includes('الحرمين') || full.includes('مكة')) return 'الحرمين';
    if (full.includes('المدينة')) return 'المدينة';
    const clean = full
      .replace(/^إذاعة\s+/g, '')
      .replace(/^القرآن الكريم\s*[-–—]?\s*/g, '')
      .replace(/^الشيخ\s+/g, '')
      .replace(/\s*\(.*?\)/g, '')
      .trim();
    const words = clean.split(/\s+/).slice(0, 2).join(' ');
    return words.length <= 14 ? words : `${words.slice(0, 12)}…`;
  }
  const cleanEn = full
    .replace(/^Quran Radio\s*[-–—]?\s*/i, '')
    .replace(/^Sheikh\s+/i, '')
    .trim();
  return cleanEn.length <= 14 ? cleanEn : `${cleanEn.slice(0, 12)}…`;
}

function loadJsonIds(key: string, fallback: string[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // ignore
  }
  return fallback;
}

interface SanctuaryStrings {
  tabs: Record<VintageRadioTab, string>;
  titles: Record<VintageRadioTab, string>;
  liveLabel: string;
  bufferingBadge: string;
  nowPlaying: string;
  volume: string;
  band: string;
  dial: string;
  magicEye: string;
  recordBroadcast: string;
  saveOffline: string;
  savedOffline: string;
  searchPlaceholder: Record<VintageRadioTab, string>;
  allFilter: string;
  favoritesOnly: string;
  captions: string;
  settings: string;
  customizeTitle: Record<VintageRadioTab, string>;
  customizeHint: Record<VintageRadioTab, string>;
  sleepTimer: string;
  sleepOff: string;
  woodFinish: string;
  themeLabel: string;
  backgroundTitle: string;
  backgroundBtn: string;
  backgroundActive: string;
  showGuideAgain: string;
  loadMore: string;
  loadingArchive: string;
  noResults: string;
  shareCopied: string;
  textCopied: string;
  streamError: string;
  stationsCount: (n: number) => string;
  duaGroups: Record<'all' | DuaGroupId, string>;
}

const UI_STRINGS: Record<AppLocale, SanctuaryStrings> = {
  ar: {
    tabs: {
      radio: 'الراديو',
      rare: 'تلاوات نادرة',
      ibtihalat: 'ابتهالات',
      duas: 'أدعية القرآن',
    },
    titles: {
      radio: 'راديو الزاهد',
      rare: 'التلاوات النادرة',
      ibtihalat: 'ابتهالات وتواشيح',
      duas: 'أدعية القرآن',
    },
    liveLabel: 'البث المباشر',
    bufferingBadge: 'جارٍ الاتصال...',
    nowPlaying: 'يُذاع الآن',
    volume: 'الصوت',
    band: 'الموجة',
    dial: 'المؤشر / المحطات',
    magicEye: 'العين السحرية',
    recordBroadcast: 'تسجيل البث',
    saveOffline: 'حفظ أوفلاين',
    savedOffline: 'محفوظ ✓',
    searchPlaceholder: {
      radio: 'ابحث في المحطات (القاهرة، الحرمين، المنشاوي، الحصري...)',
      rare: 'ابحث باسم الشيخ أو السورة (يس، البقرة، النور...)',
      ibtihalat: 'ابحث باسم المبتهل أو الابتهال (النقشبندي، طوبار، الفشني...)',
      duas: 'ابحث في أدعية القرآن أو محمد جبريل أو الشعراوي...',
    },
    allFilter: 'الكل',
    favoritesOnly: 'المفضلة',
    captions: 'التفريغ النصي',
    settings: 'الإعدادات والتخصيص',
    customizeTitle: {
      radio: 'تخصيص محطات شاشة الراديو',
      rare: 'اختيار قرّاء التلاوات النادرة',
      ibtihalat: 'اختيار مشايخ الابتهالات والتواشيح',
      duas: 'اختيار أصوات الأدعية القرآنية',
    },
    customizeHint: {
      radio: 'علّم على الإذاعات التي تفضّلها (مصر، السعودية، القرآن...) لتظهر على شاشة الراديو وتتنقّل بينها ببكرة الموجة.',
      rare: 'اختر الشيوخ المفضّلين لديك ليظهروا على شاشة الراديو وتتنقّل بين سورهم النادرة بسهولة.',
      ibtihalat: 'اختر المبتهلين المفضّلين (النقشبندي، طوبار، الفشني...) ليظهروا مباشرة على شاشة الراديو.',
      duas: 'اختر مصادر الأدعية الصوتية التي تفضّل ظهورها على شاشة الراديو.',
    },
    sleepTimer: 'مؤقت النوم',
    sleepOff: 'إيقاف',
    woodFinish: 'لون خشب الراديو',
    themeLabel: 'المظهر',
    backgroundTitle: 'التشغيل في الخلفية وإشعارات الفايربيز',
    backgroundBtn: 'تفعيل العمل في الخلفية',
    backgroundActive: 'العمل في الخلفية مفعّل ✓',
    showGuideAgain: 'عرض دليل الاستخدام السريع',
    loadMore: 'تحميل المزيد من الأرشيف',
    loadingArchive: 'جارٍ جلب تسجيلات الشيخ...',
    noResults: 'لا توجد نتائج مطابقة لهذا البحث.',
    shareCopied: 'تم نسخ رابط المحطة للمشاركة',
    textCopied: 'تم نسخ نص التفريغ',
    streamError: 'تعذّر الاتصال بالمصدر الآن — جرّب محطة أو تلاوة أخرى.',
    stationsCount: (n) => `${n} إذاعة مباشرة`,
    duaGroups: {
      all: 'كل الأدعية',
      quran: 'أدعية القرآن',
      jibril_khatm: 'جبريل والختم',
      shaarawi: 'الشعراوي',
    },
  },
  en: {
    tabs: {
      radio: 'Radio',
      rare: 'Rare Recitations',
      ibtihalat: 'Ibtihalat',
      duas: 'Quran Duas',
    },
    titles: {
      radio: 'Al-Zahid Radio',
      rare: 'Rare Recitations',
      ibtihalat: 'Ibtihalat & Tawashih',
      duas: 'Quranic Duas',
    },
    liveLabel: 'LIVE ON AIR',
    bufferingBadge: 'Tuning...',
    nowPlaying: 'Now Playing',
    volume: 'Volume',
    band: 'Wave',
    dial: 'Dial / Channels',
    magicEye: 'Magic Eye',
    recordBroadcast: 'Record',
    saveOffline: 'Save Offline',
    savedOffline: 'Saved ✓',
    searchPlaceholder: {
      radio: 'Search stations (Cairo, Haramain, Minshawi, Husary...)',
      rare: 'Search reciter or surah (Ya-Sin, Al-Baqarah, An-Nur...)',
      ibtihalat: 'Search mubtahil or ibtihal (Naqshabandi, Tobar...)',
      duas: 'Search Quranic, Jibril, or Shaarawi audio duas...',
    },
    allFilter: 'All',
    favoritesOnly: 'Favorites',
    captions: 'Live Text',
    settings: 'Customize & Settings',
    customizeTitle: {
      radio: 'Customize Your Radio Dial Stations',
      rare: 'Choose Your Rare Recitation Masters',
      ibtihalat: 'Choose Your Ibtihalat Masters',
      duas: 'Choose Your Audio Dua Voices',
    },
    customizeHint: {
      radio: 'Check your favorite stations (Egypt, Saudi, Quran...) to place them directly on the radio glass dial.',
      rare: 'Check your favorite reciters so you can tune across their concise Surahs with the rotary Wave knob.',
      ibtihalat: 'Check your favorite Mubtahilin to place them on the radio dial.',
      duas: 'Choose which real-voice Dua collections appear on the radio dial.',
    },
    sleepTimer: 'Sleep Timer',
    sleepOff: 'Off',
    woodFinish: 'Wood Finish',
    themeLabel: 'Theme',
    backgroundTitle: 'Background Playback & Firebase Worker',
    backgroundBtn: 'Enable Background Mode',
    backgroundActive: 'Background Active ✓',
    showGuideAgain: 'Show Quick Radio Guide',
    loadMore: 'Load More Recordings',
    loadingArchive: 'Loading archival recordings...',
    noResults: 'No matching stations or recordings found.',
    shareCopied: 'Link copied for sharing',
    textCopied: 'Caption copied',
    streamError: 'Unable to connect right now — try another station or track.',
    stationsCount: (n) => `${n} Live Stations`,
    duaGroups: {
      all: 'All Duas',
      quran: 'Quranic Duas',
      jibril_khatm: 'Jibril & Khatm',
      shaarawi: 'Al-Shaarawi',
    },
  },
  fr: {
    tabs: { radio: 'Radio', rare: 'Récitations', ibtihalat: 'Ibtihalat', duas: 'Invocations' },
    titles: {
      radio: 'Radio Al-Zahid',
      rare: 'Récitations Rares',
      ibtihalat: 'Ibtihalat & Tawashih',
      duas: 'Invocations du Coran',
    },
    liveLabel: 'EN DIRECT',
    bufferingBadge: 'Connexion...',
    nowPlaying: 'En cours',
    volume: 'Volume',
    band: 'Onde',
    dial: 'Cadran / Stations',
    magicEye: 'Œil Magique',
    recordBroadcast: 'Enregistrer',
    saveOffline: 'Hors ligne',
    savedOffline: 'Enregistré ✓',
    searchPlaceholder: {
      radio: 'Rechercher une station...',
      rare: 'Rechercher un maître ou sourate...',
      ibtihalat: 'Rechercher un ibtihal...',
      duas: 'Rechercher une invocation audio...',
    },
    allFilter: 'Tous',
    favoritesOnly: 'Favoris',
    captions: 'Texte en direct',
    settings: 'Personnaliser & Paramètres',
    customizeTitle: {
      radio: 'Personnaliser les stations du cadran',
      rare: 'Choisir vos maîtres de récitation',
      ibtihalat: 'Choisir vos maîtres Ibtihalat',
      duas: 'Choisir vos invocations audio',
    },
    customizeHint: {
      radio: 'Cochez vos stations préférées pour les afficher directement sur le cadran.',
      rare: 'Cochez vos récitateurs préférés pour naviguer avec le bouton Onde.',
      ibtihalat: 'Cochez vos maîtres préférés pour les placer sur le cadran.',
      duas: 'Sélectionnez les collections d’invocations audio.',
    },
    sleepTimer: 'Minuteur',
    sleepOff: 'Arrêt',
    woodFinish: 'Finition Bois',
    themeLabel: 'Thème',
    backgroundTitle: 'Lecture en arrière-plan & Worker Firebase',
    backgroundBtn: 'Activer l’arrière-plan',
    backgroundActive: 'Arrière-plan actif ✓',
    showGuideAgain: 'Afficher le guide rapide',
    loadMore: 'Charger plus',
    loadingArchive: 'Chargement...',
    noResults: 'Aucun résultat trouvé.',
    shareCopied: 'Lien copié',
    textCopied: 'Texte copié',
    streamError: 'Connexion impossible — essayez une autre station.',
    stationsCount: (n) => `${n} Stations en direct`,
    duaGroups: { all: 'Toutes', quran: 'Coran', jibril_khatm: 'Jibril & Khatm', shaarawi: 'Al-Chaarawi' },
  },
  es: {
    tabs: { radio: 'Radio', rare: 'Recitaciones', ibtihalat: 'Ibtihalat', duas: 'Súplicas' },
    titles: {
      radio: 'Radio Al-Zahid',
      rare: 'Recitaciones Raras',
      ibtihalat: 'Ibtihalat y Tawashih',
      duas: 'Súplicas del Corán',
    },
    liveLabel: 'EN VIVO',
    bufferingBadge: 'Conectando...',
    nowPlaying: 'Sonando',
    volume: 'Volumen',
    band: 'Onda',
    dial: 'Dial / Emisoras',
    magicEye: 'Ojo Mágico',
    recordBroadcast: 'Grabar',
    saveOffline: 'Sin conexión',
    savedOffline: 'Guardado ✓',
    searchPlaceholder: {
      radio: 'Buscar emisora...',
      rare: 'Buscar maestro o sura...',
      ibtihalat: 'Buscar ibtihal...',
      duas: 'Buscar súplica en audio...',
    },
    allFilter: 'Todos',
    favoritesOnly: 'Favoritos',
    captions: 'Texto en vivo',
    settings: 'Personalizar y Ajustes',
    customizeTitle: {
      radio: 'Personalizar emisoras del dial',
      rare: 'Elegir maestros de recitación',
      ibtihalat: 'Elegir maestros de Ibtihalat',
      duas: 'Elegir voces de súplicas',
    },
    customizeHint: {
      radio: 'Marca tus emisoras favoritas para verlas en el dial.',
      rare: 'Marca tus recitadores favoritos para sintonizarlos con la perilla.',
      ibtihalat: 'Marca tus maestros favoritos.',
      duas: 'Elige las colecciones de súplicas en audio.',
    },
    sleepTimer: 'Temporizador',
    sleepOff: 'Apagado',
    woodFinish: 'Madera de la Radio',
    themeLabel: 'Tema',
    backgroundTitle: 'Reproducción en segundo plano y Worker Firebase',
    backgroundBtn: 'Activar segundo plano',
    backgroundActive: 'Segundo plano activo ✓',
    showGuideAgain: 'Ver guía rápida',
    loadMore: 'Cargar más',
    loadingArchive: 'Cargando archivo...',
    noResults: 'Sin resultados.',
    shareCopied: 'Enlace copiado',
    textCopied: 'Texto copiado',
    streamError: 'Error de conexión — prueba otra emisora.',
    stationsCount: (n) => `${n} Emisoras en vivo`,
    duaGroups: { all: 'Todas', quran: 'Corán', jibril_khatm: 'Jibril y Khatm', shaarawi: 'Al-Shaarawi' },
  },
  de: {
    tabs: { radio: 'Radio', rare: 'Rezitationen', ibtihalat: 'Ibtihalat', duas: 'Bittgebete' },
    titles: {
      radio: 'Al-Zahid Radio',
      rare: 'Seltene Rezitationen',
      ibtihalat: 'Ibtihalat & Tawashih',
      duas: 'Koran-Bittgebete',
    },
    liveLabel: 'LIVE',
    bufferingBadge: 'Verbinde...',
    nowPlaying: 'Läuft jetzt',
    volume: 'Lautstärke',
    band: 'Welle',
    dial: 'Skala / Sender',
    magicEye: 'Magisches Auge',
    recordBroadcast: 'Aufnehmen',
    saveOffline: 'Offline',
    savedOffline: 'Gespeichert ✓',
    searchPlaceholder: {
      radio: 'Sender suchen...',
      rare: 'Rezitator oder Sure suchen...',
      ibtihalat: 'Ibtihal suchen...',
      duas: 'Audio-Bittgebet suchen...',
    },
    allFilter: 'Alle',
    favoritesOnly: 'Favoriten',
    captions: 'Live-Text',
    settings: 'Anpassen & Einstellungen',
    customizeTitle: {
      radio: 'Skala-Sender anpassen',
      rare: 'Meister-Rezitatoren wählen',
      ibtihalat: 'Ibtihalat-Meister wählen',
      duas: 'Audio-Bittgebete wählen',
    },
    customizeHint: {
      radio: 'Wähle deine Lieblingssender für die Radioskala.',
      rare: 'Wähle deine Lieblings-Rezitatoren für die Welle.',
      ibtihalat: 'Wähle deine Lieblings-Meister.',
      duas: 'Wähle Audio-Bittgebet-Sammlungen.',
    },
    sleepTimer: 'Schlaf-Timer',
    sleepOff: 'Aus',
    woodFinish: 'Holz-Design',
    themeLabel: 'Design',
    backgroundTitle: 'Hintergrund-Wiedergabe & Firebase Worker',
    backgroundBtn: 'Hintergrund aktivieren',
    backgroundActive: 'Hintergrund aktiv ✓',
    showGuideAgain: 'Kurzanleitung zeigen',
    loadMore: 'Mehr laden',
    loadingArchive: 'Lade Archiv...',
    noResults: 'Keine Treffer gefunden.',
    shareCopied: 'Link kopiert',
    textCopied: 'Text kopiert',
    streamError: 'Verbindung fehlgeschlagen — anderen Sender wählen.',
    stationsCount: (n) => `${n} Live-Sender`,
    duaGroups: { all: 'Alle', quran: 'Koran', jibril_khatm: 'Jibril & Khatm', shaarawi: 'Al-Schaarawi' },
  },
  tr: {
    tabs: { radio: 'Radyo', rare: 'Nadir Tilavet', ibtihalat: 'İbtihal', duas: 'Dualar' },
    titles: {
      radio: 'Ez-Zahid Radyo',
      rare: 'Nadir Tilavetler',
      ibtihalat: 'İbtihal ve Tevşih',
      duas: 'Kur’an Duaları',
    },
    liveLabel: 'CANLI YAYIN',
    bufferingBadge: 'Bağlanıyor...',
    nowPlaying: 'Şimdi Çalıyor',
    volume: 'Ses',
    band: 'Dalga',
    dial: 'Frekans / Kanallar',
    magicEye: 'Sihirli Göz',
    recordBroadcast: 'Kaydet',
    saveOffline: 'Çevrimdışı',
    savedOffline: 'Kaydedildi ✓',
    searchPlaceholder: {
      radio: 'Radyo istasyonu ara...',
      rare: 'Kari veya sure ara...',
      ibtihalat: 'İbtihal veya münşid ara...',
      duas: 'Sesli dua ara...',
    },
    allFilter: 'Tümü',
    favoritesOnly: 'Favoriler',
    captions: 'Canlı Metin',
    settings: 'Özelleştir ve Ayarlar',
    customizeTitle: {
      radio: 'Radyo Ekranı Kanallarını Seç',
      rare: 'Nadir Tilavet Karilerini Seç',
      ibtihalat: 'İbtihal Üstatlarını Seç',
      duas: 'Sesli Dua Kaynaklarını Seç',
    },
    customizeHint: {
      radio: 'Favori kanallarınızı işaretleyin, radyo ekranında görünsün.',
      rare: 'Sevdiğiniz karileri seçin ve Dalga düğmesiyle geçiş yapın.',
      ibtihalat: 'Favori üstatlarınızı seçin.',
      duas: 'Sesli dua kaynaklarını seçin.',
    },
    sleepTimer: 'Uyku Zamanlayıcı',
    sleepOff: 'Kapalı',
    woodFinish: 'Ahşap Görünüm',
    themeLabel: 'Tema',
    backgroundTitle: 'Arka Plan Çalma & Firebase Worker',
    backgroundBtn: 'Arka Planı Etkinleştir',
    backgroundActive: 'Arka Plan Aktif ✓',
    showGuideAgain: 'Hızlı Rehberi Göster',
    loadMore: 'Daha Fazla Yükle',
    loadingArchive: 'Arşiv yükleniyor...',
    noResults: 'Sonuç bulunamadı.',
    shareCopied: 'Bağlantı kopyalandı',
    textCopied: 'Metin kopyalandı',
    streamError: 'Bağlantı kurulamadı — başka bir istasyon deneyin.',
    stationsCount: (n) => `${n} Canlı Kanal`,
    duaGroups: { all: 'Tümü', quran: 'Kur’an', jibril_khatm: 'Cibril & Hatim', shaarawi: 'Şa’râvî' },
  },
  id: {
    tabs: { radio: 'Radio', rare: 'Tilawah Langka', ibtihalat: 'Ibtihal', duas: 'Doa Al-Qur’an' },
    titles: {
      radio: 'Radio Al-Zahid',
      rare: 'Tilawah Langka',
      ibtihalat: 'Ibtihal & Tawasyih',
      duas: 'Doa Al-Qur’an',
    },
    liveLabel: 'SIARAN LANGSUNG',
    bufferingBadge: 'Menghubungkan...',
    nowPlaying: 'Sedang Diputar',
    volume: 'Volume',
    band: 'Gelombang',
    dial: 'Frekuensi / Stasiun',
    magicEye: 'Lampu Indikator',
    recordBroadcast: 'Rekam',
    saveOffline: 'Simpan Offline',
    savedOffline: 'Tersimpan ✓',
    searchPlaceholder: {
      radio: 'Cari stasiun radio...',
      rare: 'Cari qari atau surah...',
      ibtihalat: 'Cari ibtihal...',
      duas: 'Cari doa audio...',
    },
    allFilter: 'Semua',
    favoritesOnly: 'Favorit',
    captions: 'Teks Langsung',
    settings: 'Atur & Pengaturan',
    customizeTitle: {
      radio: 'Pilih Stasiun di Layar Radio',
      rare: 'Pilih Qari Tilawah Langka',
      ibtihalat: 'Pilih Pelantun Ibtihal',
      duas: 'Pilih Suara Doa Audio',
    },
    customizeHint: {
      radio: 'Centang stasiun favorit agar tampil di layar radio.',
      rare: 'Centang qari favorit untuk pindah dengan tombol Gelombang.',
      ibtihalat: 'Centang pelantun favorit Anda.',
      duas: 'Pilih koleksi doa audio.',
    },
    sleepTimer: 'Pengatur Waktu',
    sleepOff: 'Mati',
    woodFinish: 'Warna Kayu Radio',
    themeLabel: 'Tema',
    backgroundTitle: 'Putar Latar Belakang & Firebase Worker',
    backgroundBtn: 'Aktifkan Latar Belakang',
    backgroundActive: 'Latar Belakang Aktif ✓',
    showGuideAgain: 'Tampilkan Panduan Cepat',
    loadMore: 'Muat Lebih Banyak',
    loadingArchive: 'Memuat arsip...',
    noResults: 'Tidak ada hasil ditemukan.',
    shareCopied: 'Tautan disalin',
    textCopied: 'Teks disalin',
    streamError: 'Gagal menghubungkan — coba stasiun lain.',
    stationsCount: (n) => `${n} Stasiun Langsung`,
    duaGroups: { all: 'Semua Doa', quran: 'Doa Al-Qur’an', jibril_khatm: 'Jibril & Khatam', shaarawi: 'Al-Sya’rawi' },
  },
  it: {
    tabs: { radio: 'Radio', rare: 'Recitazioni', ibtihalat: 'Ibtihalat', duas: 'Suppliche' },
    titles: {
      radio: 'Radio Al-Zahid',
      rare: 'Recitazioni Rare',
      ibtihalat: 'Ibtihalat e Tawashih',
      duas: 'Suppliche del Corano',
    },
    liveLabel: 'IN DIRETTA',
    bufferingBadge: 'Connessione...',
    nowPlaying: 'In onda',
    volume: 'Volume',
    band: 'Onda',
    dial: 'Scala / Stazioni',
    magicEye: 'Occhio Magico',
    recordBroadcast: 'Registra',
    saveOffline: 'Offline',
    savedOffline: 'Salvato ✓',
    searchPlaceholder: {
      radio: 'Cerca stazione...',
      rare: 'Cerca recitatore o sura...',
      ibtihalat: 'Cerca ibtihal...',
      duas: 'Cerca supplica audio...',
    },
    allFilter: 'Tutti',
    favoritesOnly: 'Preferiti',
    captions: 'Testo live',
    settings: 'Personalizza e Impostazioni',
    customizeTitle: {
      radio: 'Personalizza le stazioni sul quadrante',
      rare: 'Scegli i maestri di recitazione',
      ibtihalat: 'Scegli i maestri Ibtihalat',
      duas: 'Scegli le voci delle suppliche',
    },
    customizeHint: {
      radio: 'Seleziona le tue stazioni preferite per il quadrante.',
      rare: 'Seleziona i recitatori preferiti da sfogliare con la manopola.',
      ibtihalat: 'Seleziona i maestri preferiti.',
      duas: 'Scegli le raccolte audio.',
    },
    sleepTimer: 'Timer',
    sleepOff: 'Off',
    woodFinish: 'Finitura Legno',
    themeLabel: 'Tema',
    backgroundTitle: 'Riproduzione in background e Worker Firebase',
    backgroundBtn: 'Attiva background',
    backgroundActive: 'Background attivo ✓',
    showGuideAgain: 'Mostra guida rapida',
    loadMore: 'Carica altro',
    loadingArchive: 'Caricamento archivio...',
    noResults: 'Nessun risultato trovato.',
    shareCopied: 'Link copiato',
    textCopied: 'Testo copiato',
    streamError: 'Connessione non riuscita — prova un’altra stazione.',
    stationsCount: (n) => `${n} Stazioni in diretta`,
    duaGroups: { all: 'Tutte', quran: 'Corano', jibril_khatm: 'Jibril & Khatm', shaarawi: 'Al-Shaarawi' },
  },
  nl: {
    tabs: { radio: 'Radio', rare: 'Recitaties', ibtihalat: 'Ibtihalat', duas: 'Smeekbeden' },
    titles: {
      radio: 'Al-Zahid Radio',
      rare: 'Zeldzame Recitaties',
      ibtihalat: 'Ibtihalat & Tawashih',
      duas: 'Koran-smeekbeden',
    },
    liveLabel: 'LIVE',
    bufferingBadge: 'Verbinden...',
    nowPlaying: 'Nu op de radio',
    volume: 'Volume',
    band: 'Golf',
    dial: 'Schaal / Zenders',
    magicEye: 'Magisch Oog',
    recordBroadcast: 'Opnemen',
    saveOffline: 'Offline',
    savedOffline: 'Opgeslagen ✓',
    searchPlaceholder: {
      radio: 'Zoek radiozender...',
      rare: 'Zoek reciteerder of soera...',
      ibtihalat: 'Zoek ibtihal...',
      duas: 'Zoek audio-smeekbede...',
    },
    allFilter: 'Alles',
    favoritesOnly: 'Favorieten',
    captions: 'Live Tekst',
    settings: 'Aanpassen & Instellingen',
    customizeTitle: {
      radio: 'Kies zenders op het radioscherm',
      rare: 'Kies reciteerders voor de schaal',
      ibtihalat: 'Kies Ibtihalat-meesters',
      duas: 'Kies audio-smeekbeden',
    },
    customizeHint: {
      radio: 'Vink favoriete zenders aan voor het radioscherm.',
      rare: 'Vink favoriete reciteerders aan voor de draaiknop.',
      ibtihalat: 'Vink favoriete meesters aan.',
      duas: 'Kies audio-smeekbedecollecties.',
    },
    sleepTimer: 'Slaaptimer',
    sleepOff: 'Uit',
    woodFinish: 'Houtafwerking',
    themeLabel: 'Thema',
    backgroundTitle: 'Achtergrondweergave & Firebase Worker',
    backgroundBtn: 'Achtergrond inschakelen',
    backgroundActive: 'Achtergrond actief ✓',
    showGuideAgain: 'Toon snelle handleiding',
    loadMore: 'Meer laden',
    loadingArchive: 'Archief laden...',
    noResults: 'Geen resultaten gevonden.',
    shareCopied: 'Link gekopieerd',
    textCopied: 'Tekst gekopieerd',
    streamError: 'Verbinding mislukt — probeer een andere zender.',
    stationsCount: (n) => `${n} Live Zenders`,
    duaGroups: { all: 'Alle', quran: 'Koran', jibril_khatm: 'Jibril & Khatm', shaarawi: 'Al-Shaarawi' },
  },
};

const EQ_HEIGHTS = [
  24, 38, 54, 70, 88, 64, 48, 34, 60, 80, 96, 76, 50, 36, 66, 90, 98, 74, 52, 38, 62, 84, 68, 44,
  30, 50, 36, 22,
];

function formatDurationSec(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '00:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function buildDuaAudioUrls(item: HisnAdhkarItem): string[] {
  const candidates = [
    item.audioUrls.jibril,
    item.audioUrls.afasy,
    item.audioUrls.husary,
    item.audioUrls.minshawi,
    item.audioUrls.shaarawy,
    item.audioUrls.hisn,
  ].filter((u): u is string => Boolean(u && u.trim()));
  return Array.from(new Set(candidates));
}

function buildQuranicAudioDuasCatalog(): UnifiedAudioTrack[] {
  const list: UnifiedAudioTrack[] = [];

  for (const item of QURANIC_DUAS_LIST) {
    const urls = buildDuaAudioUrls(item);
    if (urls.length === 0) continue;
    list.push({
      id: `dua-q-${item.id}`,
      tab: 'duas',
      masterKey: 'quran',
      titleAr: item.title,
      shortTitleAr: shortenTrackTitleAr(item.title),
      titleEn: item.titleEn || item.title,
      shortTitleEn: shortenTrackTitleEn(item.titleEn || item.title),
      performerAr: 'أدعية القرآن الكريم',
      performerEn: 'Quranic Duas',
      subtitleAr: item.virtueAndSource,
      subtitleEn: item.virtueAndSourceEn || item.virtueAndSource,
      duration: 'MP3',
      urls,
      duaGroup: 'quran',
    });
  }

  for (const tr of IBTIHALAT_TRACKS) {
    if (tr.munshidId === 'jibril' || tr.munshidId === 'khatm_duas') {
      list.push({
        id: `dua-jk-${tr.id}`,
        tab: 'duas',
        masterKey: 'jibril_khatm',
        titleAr: tr.titleAr,
        shortTitleAr: shortenTrackTitleAr(tr.titleAr),
        titleEn: tr.titleEn,
        shortTitleEn: shortenTrackTitleEn(tr.titleEn),
        performerAr: tr.munshidAr,
        performerEn: tr.munshidEn,
        subtitleAr: tr.excerptAr,
        subtitleEn: tr.munshidEn,
        duration: tr.duration,
        urls: [getIbtihalStreamUrl(tr)],
        duaGroup: 'jibril_khatm',
      });
    }
  }

  for (const item of SUNNAH_AND_SHAARAWI_DUAS_LIST) {
    const urls = buildDuaAudioUrls(item);
    if (urls.length === 0) continue;
    list.push({
      id: `dua-sh-${item.id}`,
      tab: 'duas',
      masterKey: 'shaarawi',
      titleAr: item.title,
      shortTitleAr: shortenTrackTitleAr(item.title),
      titleEn: item.titleEn || item.title,
      shortTitleEn: shortenTrackTitleEn(item.titleEn || item.title),
      performerAr: item.audioUrls.shaarawy ? 'الشيخ الشعراوي' : 'العفاسي / جبريل',
      performerEn: item.audioUrls.shaarawy ? 'Sheikh Al-Shaarawi' : 'Al-Afasy / Jibril',
      subtitleAr: item.virtueAndSource,
      subtitleEn: item.virtueAndSourceEn || item.virtueAndSource,
      duration: 'MP3',
      urls,
      duaGroup: 'shaarawi',
    });
  }

  return list;
}

const CLIENT_ARCHIVE_CACHE = new Map<
  string,
  { tracks: UnifiedAudioTrack[]; page: number; hasMore: boolean }
>();

const DEFAULT_PINNED_STATION_IDS = ALL_STATIONS.slice(0, 5).map((s) => s.id);
const DEFAULT_PINNED_RARE_IDS = ['ramadan_maghrib', 'mustafa', 'rifaat', 'abdulbasit', 'minshawi'];
const DEFAULT_PINNED_IBTIHAL_IDS = ['naqshabandi', 'tobar', 'fashni', 'imran', 'bayumi'];
const DEFAULT_PINNED_DUA_IDS: DuaGroupId[] = ['quran', 'jibril_khatm', 'shaarawi'];

export const VintageIslamicRadioSanctuary: React.FC<VintageIslamicRadioSanctuaryProps> = ({
  initialTab = 'radio',
  initialStationId,
  initialMasterId,
  initialMunshidId,
}) => {
  const { locale, theme, toggleTheme, navigate } = useApp();
  const bgAudio = useBackgroundAudio();
  const isDark = theme === 'dark';
  const lang: LangCode = (locale in RADIO_TRANSLATIONS ? locale : 'ar') as LangCode;
  const isRtl = locale === 'ar';
  const tRadio = RADIO_TRANSLATIONS[lang];
  const ui = UI_STRINGS[locale] || UI_STRINGS.en;

  const [activeTab, setActiveTab] = useState<VintageRadioTab>(initialTab);
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // First-time onboarding quick guide (shows ONCE on first open, re-openable via Gear!)
  const [showFirstGuide, setShowFirstGuide] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_FIRST_GUIDE_SEEN) !== '1';
    } catch {
      return false;
    }
  });

  const dismissFirstGuide = useCallback(() => {
    setShowFirstGuide(false);
    try {
      localStorage.setItem(STORAGE_FIRST_GUIDE_SEEN, '1');
    } catch {
      // ignore
    }
  }, []);

  // Wood Finish Bead Theme (persisted)
  const [woodId, setWoodId] = useState<WoodFinishId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WOOD_FINISH) as WoodFinishId | null;
      if (saved && WOOD_FINISHES.some((w) => w.id === saved)) return saved;
    } catch {
      // ignore
    }
    return 'walnut';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WOOD_FINISH, woodId);
    } catch {
      // ignore
    }
  }, [woodId]);

  const activeWood = useMemo(
    () => WOOD_FINISHES.find((w) => w.id === woodId) || WOOD_FINISHES[0],
    [woodId]
  );

  // User-Customized Dial Lists per Tab (selected via Gear ⚙️ icon!)
  const [pinnedStationIds, setPinnedStationIds] = useState<string[]>(() =>
    loadJsonIds(STORAGE_PINNED_STATIONS, DEFAULT_PINNED_STATION_IDS)
  );
  const [pinnedRareIds, setPinnedRareIds] = useState<string[]>(() =>
    loadJsonIds(STORAGE_PINNED_RARE, DEFAULT_PINNED_RARE_IDS)
  );
  const [pinnedIbtihalIds, setPinnedIbtihalIds] = useState<string[]>(() =>
    loadJsonIds(STORAGE_PINNED_IBTIHALAT, DEFAULT_PINNED_IBTIHAL_IDS)
  );
  const [pinnedDuaIds, setPinnedDuaIds] = useState<DuaGroupId[]>(() =>
    loadJsonIds(STORAGE_PINNED_DUAS, DEFAULT_PINNED_DUA_IDS) as DuaGroupId[]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PINNED_STATIONS, JSON.stringify(pinnedStationIds));
    } catch {
      // ignore
    }
  }, [pinnedStationIds]);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PINNED_RARE, JSON.stringify(pinnedRareIds));
    } catch {
      // ignore
    }
  }, [pinnedRareIds]);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PINNED_IBTIHALAT, JSON.stringify(pinnedIbtihalIds));
    } catch {
      // ignore
    }
  }, [pinnedIbtihalIds]);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PINNED_DUAS, JSON.stringify(pinnedDuaIds));
    } catch {
      // ignore
    }
  }, [pinnedDuaIds]);

  // Favorites
  const [radioFavs, setRadioFavs] = useState<string[]>(() => loadJsonIds(STORAGE_RADIO_FAVS, []));
  const [audioFavs, setAudioFavs] = useState<string[]>(() => loadJsonIds(STORAGE_AUDIO_FAVS, []));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RADIO_FAVS, JSON.stringify(radioFavs));
    } catch {
      // ignore
    }
  }, [radioFavs]);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_AUDIO_FAVS, JSON.stringify(audioFavs));
    } catch {
      // ignore
    }
  }, [audioFavs]);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [gearSearch, setGearSearch] = useState('');
  const [gearOriginFilter, setGearOriginFilter] = useState<OriginSchool>('all');
  const [showFavsOnly, setShowFavsOnly] = useState(false);
  const [radioCategory, setRadioCategory] = useState<StationCategory>('all');
  const [selectedRareMaster, setSelectedRareMaster] = useState<RareMasterId>(
    (initialMasterId as RareMasterId) || 'all'
  );
  const [selectedMunshid, setSelectedMunshid] = useState<MunshidId>(
    (initialMunshidId as MunshidId) || 'all'
  );
  const [duaGroupFilter, setDuaGroupFilter] = useState<'all' | DuaGroupId>('all');

  // Dynamic Live Archive State
  const [liveRareTracks, setLiveRareTracks] = useState<UnifiedAudioTrack[]>([]);
  const [liveRarePage, setLiveRarePage] = useState(1);
  const [liveRareHasMore, setLiveRareHasMore] = useState(false);
  const [liveRareLoading, setLiveRareLoading] = useState(false);

  const [liveIbtihalTracks, setLiveIbtihalTracks] = useState<UnifiedAudioTrack[]>([]);
  const [liveIbtihalPage, setLiveIbtihalPage] = useState(1);
  const [liveIbtihalHasMore, setLiveIbtihalHasMore] = useState(false);
  const [liveIbtihalLoading, setLiveIbtihalLoading] = useState(false);

  // Active Media Selection
  const [activeStation, setActiveStation] = useState<RadioStation>(() => {
    if (initialStationId) {
      const found = ALL_STATIONS.find((s) => s.id === initialStationId);
      if (found) return found;
    }
    return ALL_STATIONS[0];
  });

  useEffect(() => {
    if (!initialStationId) return;
    const found = ALL_STATIONS.find((s) => s.id === initialStationId);
    if (found) {
      setActiveTab('radio');
      setActiveStation(found);
    }
  }, [initialStationId]);

  const staticRareTracks = useMemo<UnifiedAudioTrack[]>(
    () =>
      RARE_CONCERT_TRACKS.map((t: RareConcertTrack) => ({
        id: `rare-${t.id}`,
        tab: 'rare',
        masterKey: t.masterId,
        titleAr: t.titleAr,
        shortTitleAr: shortenTrackTitleAr(t.titleAr),
        titleEn: t.titleEn,
        shortTitleEn: shortenTrackTitleEn(t.titleEn),
        performerAr: t.masterAr,
        performerEn: t.masterEn,
        subtitleAr: t.eraVenueAr,
        subtitleEn: t.eraVenueEn,
        duration: t.duration,
        urls: [getRareConcertStreamUrl(t)],
      })),
    []
  );

  const ibtihalatProfiles = useMemo(
    () => MUNSHID_PROFILES.filter((p) => p.id !== 'jibril' && p.id !== 'khatm_duas'),
    []
  );

  const staticIbtihalTracks = useMemo<UnifiedAudioTrack[]>(
    () =>
      IBTIHALAT_TRACKS.filter((t: IbtihalTrack) => t.munshidId !== 'jibril' && t.munshidId !== 'khatm_duas').map(
        (t: IbtihalTrack) => ({
          id: `ibt-${t.id}`,
          tab: 'ibtihalat',
          masterKey: t.munshidId,
          titleAr: t.titleAr,
          shortTitleAr: shortenTrackTitleAr(t.titleAr),
          titleEn: t.titleEn,
          shortTitleEn: shortenTrackTitleEn(t.titleEn),
          performerAr: t.munshidAr,
          performerEn: t.munshidEn,
          subtitleAr: t.excerptAr,
          subtitleEn: t.munshidEn,
          duration: t.duration,
          urls: [getIbtihalStreamUrl(t)],
        })
      ),
    []
  );

  const allAudioDuas = useMemo(() => buildQuranicAudioDuasCatalog(), []);

  const [activeTrack, setActiveTrack] = useState<UnifiedAudioTrack | null>(null);
  const [playingMode, setPlayingMode] = useState<VintageRadioTab>(initialTab);

  // Background Worker Status (PWA SW + Firebase Messaging Worker)
  const [bgStatus, setBgStatus] = useState<BackgroundWorkerStatus | null>(null);
  const [bgBusy, setBgBusy] = useState(false);

  useEffect(() => {
    void getBackgroundWorkerStatus().then(setBgStatus);
  }, []);

  const handleEnableBackgroundMode = async () => {
    setBgBusy(true);
    try {
      const next = await enableBackgroundWorkerAndNotifications();
      setBgStatus(next);
      showToast(isRtl ? next.noteAr : next.noteEn);
    } finally {
      setBgBusy(false);
    }
  };

  // Fetch live /api/audio/master-archive when a Rare Master is selected
  useEffect(() => {
    if (selectedRareMaster === 'all') {
      setLiveRareTracks([]);
      setLiveRareHasMore(false);
      return;
    }
    const profile = RARE_MASTER_PROFILES.find((p) => p.id === selectedRareMaster);
    if (!profile) return;
    const cacheKey = `rare:${selectedRareMaster}`;
    const cached = CLIENT_ARCHIVE_CACHE.get(cacheKey);
    if (cached) {
      setLiveRareTracks(cached.tracks);
      setLiveRarePage(cached.page);
      setLiveRareHasMore(cached.hasMore);
      return;
    }
    let cancelled = false;
    setLiveRareLoading(true);
    fetch(
      `/api/audio/master-archive?kind=rare&masterId=${encodeURIComponent(selectedRareMaster)}&page=1&limit=40`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tracks?: LiveArchiveApiTrack[]; hasMore?: boolean } | null) => {
        if (cancelled || !data) return;
        const mapped: UnifiedAudioTrack[] = (data.tracks || []).map((tr) => ({
          id: `rare-live-${tr.id}`,
          tab: 'rare',
          masterKey: profile.id,
          titleAr: tr.titleAr,
          shortTitleAr: shortenTrackTitleAr(tr.titleAr),
          titleEn: `${profile.en} — ${tr.titleAr}`,
          shortTitleEn: shortenTrackTitleEn(tr.titleAr),
          performerAr: profile.ar,
          performerEn: profile.en,
          subtitleAr: profile.epithetAr,
          subtitleEn: profile.epithetEn,
          duration: tr.duration || 'MP3',
          urls: [tr.streamUrl],
        }));
        CLIENT_ARCHIVE_CACHE.set(cacheKey, {
          tracks: mapped,
          page: 1,
          hasMore: Boolean(data.hasMore),
        });
        setLiveRareTracks(mapped);
        setLiveRarePage(1);
        setLiveRareHasMore(Boolean(data.hasMore));
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLiveRareLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedRareMaster]);

  // Fetch live /api/audio/master-archive when an Ibtihalat Munshid is selected
  useEffect(() => {
    if (selectedMunshid === 'all') {
      setLiveIbtihalTracks([]);
      setLiveIbtihalHasMore(false);
      return;
    }
    const profile = ibtihalatProfiles.find((p) => p.id === selectedMunshid);
    if (!profile) return;
    const cacheKey = `ibtihal:${selectedMunshid}`;
    const cached = CLIENT_ARCHIVE_CACHE.get(cacheKey);
    if (cached) {
      setLiveIbtihalTracks(cached.tracks);
      setLiveIbtihalPage(cached.page);
      setLiveIbtihalHasMore(cached.hasMore);
      return;
    }
    let cancelled = false;
    setLiveIbtihalLoading(true);
    fetch(
      `/api/audio/master-archive?kind=ibtihal&masterId=${encodeURIComponent(selectedMunshid)}&page=1&limit=40`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tracks?: LiveArchiveApiTrack[]; hasMore?: boolean } | null) => {
        if (cancelled || !data) return;
        const mapped: UnifiedAudioTrack[] = (data.tracks || []).map((tr) => ({
          id: `ibt-live-${tr.id}`,
          tab: 'ibtihalat',
          masterKey: profile.id,
          titleAr: tr.titleAr,
          shortTitleAr: shortenTrackTitleAr(tr.titleAr),
          titleEn: `${profile.en} — ${tr.titleAr}`,
          shortTitleEn: shortenTrackTitleEn(tr.titleAr),
          performerAr: profile.ar,
          performerEn: profile.en,
          subtitleAr: profile.epithetAr,
          subtitleEn: profile.epithetEn,
          duration: tr.duration || 'MP3',
          urls: [tr.streamUrl],
        }));
        CLIENT_ARCHIVE_CACHE.set(cacheKey, {
          tracks: mapped,
          page: 1,
          hasMore: Boolean(data.hasMore),
        });
        setLiveIbtihalTracks(mapped);
        setLiveIbtihalPage(1);
        setLiveIbtihalHasMore(Boolean(data.hasMore));
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLiveIbtihalLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedMunshid, ibtihalatProfiles]);

  const handleLoadMoreArchive = async () => {
    if (activeTab === 'rare' && selectedRareMaster !== 'all' && liveRareHasMore && !liveRareLoading) {
      const profile = RARE_MASTER_PROFILES.find((p) => p.id === selectedRareMaster);
      if (!profile) return;
      const nextPage = liveRarePage + 1;
      setLiveRareLoading(true);
      try {
        const res = await fetch(
          `/api/audio/master-archive?kind=rare&masterId=${encodeURIComponent(selectedRareMaster)}&page=${nextPage}&limit=40`
        );
        if (res.ok) {
          const data = (await res.json()) as { tracks?: LiveArchiveApiTrack[]; hasMore?: boolean };
          const incoming: UnifiedAudioTrack[] = (data.tracks || []).map((tr) => ({
            id: `rare-live-${tr.id}`,
            tab: 'rare',
            masterKey: profile.id,
            titleAr: tr.titleAr,
            shortTitleAr: shortenTrackTitleAr(tr.titleAr),
            titleEn: `${profile.en} — ${tr.titleAr}`,
            shortTitleEn: shortenTrackTitleEn(tr.titleAr),
            performerAr: profile.ar,
            performerEn: profile.en,
            subtitleAr: profile.epithetAr,
            subtitleEn: profile.epithetEn,
            duration: tr.duration || 'MP3',
            urls: [tr.streamUrl],
          }));
          setLiveRareTracks((prev) => {
            const seen = new Set(prev.map((x) => x.urls[0]));
            const merged = [...prev, ...incoming.filter((x) => !seen.has(x.urls[0]))];
            CLIENT_ARCHIVE_CACHE.set(`rare:${selectedRareMaster}`, {
              tracks: merged,
              page: nextPage,
              hasMore: Boolean(data.hasMore),
            });
            return merged;
          });
          setLiveRarePage(nextPage);
          setLiveRareHasMore(Boolean(data.hasMore));
        }
      } catch {
        // ignore
      } finally {
        setLiveRareLoading(false);
      }
    } else if (
      activeTab === 'ibtihalat' &&
      selectedMunshid !== 'all' &&
      liveIbtihalHasMore &&
      !liveIbtihalLoading
    ) {
      const profile = ibtihalatProfiles.find((p) => p.id === selectedMunshid);
      if (!profile) return;
      const nextPage = liveIbtihalPage + 1;
      setLiveIbtihalLoading(true);
      try {
        const res = await fetch(
          `/api/audio/master-archive?kind=ibtihal&masterId=${encodeURIComponent(selectedMunshid)}&page=${nextPage}&limit=40`
        );
        if (res.ok) {
          const data = (await res.json()) as { tracks?: LiveArchiveApiTrack[]; hasMore?: boolean };
          const incoming: UnifiedAudioTrack[] = (data.tracks || []).map((tr) => ({
            id: `ibt-live-${tr.id}`,
            tab: 'ibtihalat',
            masterKey: profile.id,
            titleAr: tr.titleAr,
            shortTitleAr: shortenTrackTitleAr(tr.titleAr),
            titleEn: `${profile.en} — ${tr.titleAr}`,
            shortTitleEn: shortenTrackTitleEn(tr.titleAr),
            performerAr: profile.ar,
            performerEn: profile.en,
            subtitleAr: profile.epithetAr,
            subtitleEn: profile.epithetEn,
            duration: tr.duration || 'MP3',
            urls: [tr.streamUrl],
          }));
          setLiveIbtihalTracks((prev) => {
            const seen = new Set(prev.map((x) => x.urls[0]));
            const merged = [...prev, ...incoming.filter((x) => !seen.has(x.urls[0]))];
            CLIENT_ARCHIVE_CACHE.set(`ibtihal:${selectedMunshid}`, {
              tracks: merged,
              page: nextPage,
              hasMore: Boolean(data.hasMore),
            });
            return merged;
          });
          setLiveIbtihalPage(nextPage);
          setLiveIbtihalHasMore(Boolean(data.hasMore));
        }
      } catch {
        // ignore
      } finally {
        setLiveIbtihalLoading(false);
      }
    }
  };

  // Filtered Lists for Each Waveband
  const filteredStations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_STATIONS.filter((st) => {
      if (showFavsOnly && !radioFavs.includes(st.id)) return false;
      if (radioCategory !== 'all' && st.category !== radioCategory) return false;
      if (!q) return true;
      const allText = `${Object.values(st.names).join(' ')} ${Object.values(st.subtitles).join(' ')}`;
      return allText.toLowerCase().includes(q) || matchesArabicNameSmart(allText, q);
    });
  }, [searchQuery, showFavsOnly, radioCategory, radioFavs]);

  const filteredRareTracks = useMemo(() => {
    const baseStatic =
      selectedRareMaster === 'all'
        ? staticRareTracks
        : staticRareTracks.filter((tr) => tr.masterKey === selectedRareMaster);
    const seen = new Set(baseStatic.map((x) => x.urls[0]));
    const merged = [...baseStatic, ...liveRareTracks.filter((x) => !seen.has(x.urls[0]))];
    const q = searchQuery.trim().toLowerCase();
    return merged.filter((tr) => {
      if (showFavsOnly && !audioFavs.includes(tr.id)) return false;
      if (!q) return true;
      const hay = `${tr.titleAr} ${tr.shortTitleAr} ${tr.titleEn} ${tr.performerAr} ${tr.performerEn}`;
      return hay.toLowerCase().includes(q) || matchesArabicNameSmart(hay, q);
    });
  }, [selectedRareMaster, staticRareTracks, liveRareTracks, searchQuery, showFavsOnly, audioFavs]);

  const filteredIbtihalTracks = useMemo(() => {
    const baseStatic =
      selectedMunshid === 'all'
        ? staticIbtihalTracks
        : staticIbtihalTracks.filter((tr) => tr.masterKey === selectedMunshid);
    const seen = new Set(baseStatic.map((x) => x.urls[0]));
    const merged = [...baseStatic, ...liveIbtihalTracks.filter((x) => !seen.has(x.urls[0]))];
    const q = searchQuery.trim().toLowerCase();
    return merged.filter((tr) => {
      if (showFavsOnly && !audioFavs.includes(tr.id)) return false;
      if (!q) return true;
      const hay = `${tr.titleAr} ${tr.shortTitleAr} ${tr.titleEn} ${tr.performerAr} ${tr.performerEn}`;
      return hay.toLowerCase().includes(q) || matchesArabicNameSmart(hay, q);
    });
  }, [selectedMunshid, staticIbtihalTracks, liveIbtihalTracks, searchQuery, showFavsOnly, audioFavs]);

  const filteredDuas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allAudioDuas.filter((tr) => {
      if (showFavsOnly && !audioFavs.includes(tr.id)) return false;
      if (duaGroupFilter !== 'all' && tr.duaGroup !== duaGroupFilter) return false;
      if (!q) return true;
      const hay = `${tr.titleAr} ${tr.titleEn} ${tr.performerAr} ${tr.performerEn} ${tr.subtitleAr}`;
      return hay.toLowerCase().includes(q) || matchesArabicNameSmart(hay, q);
    });
  }, [allAudioDuas, showFavsOnly, audioFavs, duaGroupFilter, searchQuery]);

  // ============================================================================
  // CONTINUOUS FULL-BAND SLIDING RIBBON (Pinned favorites first + ALL stations!)
  // ============================================================================
  const dialStations = useMemo(() => {
    const pinned = pinnedStationIds
      .map((id) => ALL_STATIONS.find((s) => s.id === id))
      .filter((s): s is RadioStation => Boolean(s));
    const pinnedSet = new Set(pinned.map((s) => s.id));
    const rest = ALL_STATIONS.filter((s) => !pinnedSet.has(s.id));
    return [...pinned, ...rest];
  }, [pinnedStationIds]);

  const dialRareMasters = useMemo(() => {
    const pinned = pinnedRareIds
      .map((id) => RARE_MASTER_PROFILES.find((m) => m.id === id))
      .filter((m): m is (typeof RARE_MASTER_PROFILES)[number] => Boolean(m));
    const pinnedSet = new Set(pinned.map((m) => m.id));
    const rest = RARE_MASTER_PROFILES.filter((m) => !pinnedSet.has(m.id));
    return [...pinned, ...rest];
  }, [pinnedRareIds]);

  const dialIbtihalMasters = useMemo(() => {
    const pinned = pinnedIbtihalIds
      .map((id) => ibtihalatProfiles.find((m) => m.id === id))
      .filter((m): m is (typeof ibtihalatProfiles)[number] => Boolean(m));
    const pinnedSet = new Set(pinned.map((m) => m.id));
    const rest = ibtihalatProfiles.filter((m) => !pinnedSet.has(m.id));
    return [...pinned, ...rest];
  }, [pinnedIbtihalIds, ibtihalatProfiles]);

  const dialDuaGroups = useMemo(() => {
    const valid = pinnedDuaIds.filter((g) => g === 'quran' || g === 'jibril_khatm' || g === 'shaarawi');
    return valid.length > 0 ? valid : DEFAULT_PINNED_DUA_IDS;
  }, [pinnedDuaIds]);

  interface DialSlot {
    id: string;
    label: string;
    active: boolean;
    onSelect: () => void;
  }

  // ============================================================================
  // PRESERVED BATTLE-TESTED AUDIO STREAMING ENGINE + FULL MEDIASESSION
  // ============================================================================
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const attemptIdRef = useRef(0);
  const bufferTimeoutRef = useRef<number | null>(null);
  const isSwitchingSourceRef = useRef(false);
  const playbackStartedForAttemptRef = useRef(false);
  const failedDirectHostsRef = useRef<Set<string>>(new Set());
  const fallbackPlanRef = useRef<{ urls: string[]; index: number } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [volume, setVolume] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [offlineSavedIds, setOfflineSavedIds] = useState<Set<string>>(new Set());
  const [savingOfflineId, setSavingOfflineId] = useState<string | null>(null);

  const [liveMetaTitle, setLiveMetaTitle] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);
  const recordAbortRef = useRef<AbortController | null>(null);
  const recordedChunksRef = useRef<Uint8Array[]>([]);
  const recordTargetTitleRef = useRef<string>('recording');

  const [captionsActive, setCaptionsActive] = useState(false);
  const [captionsLoading, setCaptionsLoading] = useState(false);
  const [captionText, setCaptionText] = useState('');
  const [captionError, setCaptionError] = useState('');

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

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
      void wakeLockRef.current?.release().catch(() => {});
    };
  }, [clearBufferTimeout]);

  // Acquire / release wake lock cleanly based on active playback
  useEffect(() => {
    if (isPlaying) {
      void acquireMediaWakeLock().then((wl) => {
        if (wl) wakeLockRef.current = wl;
      });
    } else if (wakeLockRef.current) {
      void wakeLockRef.current.release().catch(() => {});
      wakeLockRef.current = null;
    }
  }, [isPlaying]);

  useEffect(() => {
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const buildStationCandidateUrls = useCallback((station: RadioStation): string[] => {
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

  const playRadioStation = useCallback(
    (station: RadioStation) => {
      const urls = buildStationCandidateUrls(station);
      setPlayingMode('radio');
      setActiveStation(station);
      setCurrentTime(0);
      setDuration(0);
      fallbackPlanRef.current = { urls, index: 0 };
      const myAttempt = ++attemptIdRef.current;
      tryCurrentCandidate(myAttempt);
    },
    [buildStationCandidateUrls, tryCurrentCandidate]
  );

  const playAudioTrack = useCallback(
    async (track: UnifiedAudioTrack) => {
      setPlayingMode(track.tab);
      setActiveTrack(track);
      setCurrentTime(0);
      setDuration(0);

      const candidateList: string[] = [];
      try {
        if ('caches' in window && track.urls[0]) {
          const cache = await caches.open(OFFLINE_CACHE_NAME);
          const match = await cache.match(track.urls[0]);
          if (match) {
            const blob = await match.blob();
            candidateList.push(URL.createObjectURL(blob));
          }
        }
      } catch {
        // ignore
      }
      for (const rawUrl of track.urls) {
        if (!candidateList.includes(rawUrl)) candidateList.push(rawUrl);
        const proxied = `/api/stream-proxy?url=${encodeURIComponent(rawUrl)}`;
        if (!candidateList.includes(proxied)) candidateList.push(proxied);
      }

      fallbackPlanRef.current = { urls: candidateList, index: 0 };
      const myAttempt = ++attemptIdRef.current;
      tryCurrentCandidate(myAttempt);
    },
    [tryCurrentCandidate]
  );

  const stopPlayback = useCallback(() => {
    attemptIdRef.current += 1;
    clearBufferTimeout();
    isSwitchingSourceRef.current = false;
    audioRef.current?.pause();
    setIsPlaying(false);
    setIsBuffering(false);
  }, [clearBufferTimeout]);

  const displayedTrack: UnifiedAudioTrack | null = useMemo(() => {
    if (activeTab === 'radio') return null;
    if (activeTrack && activeTrack.tab === activeTab) return activeTrack;
    if (activeTab === 'rare') return filteredRareTracks[0] || staticRareTracks[0] || null;
    if (activeTab === 'ibtihalat') return filteredIbtihalTracks[0] || staticIbtihalTracks[0] || null;
    return filteredDuas[0] || allAudioDuas[0] || null;
  }, [
    activeTab,
    activeTrack,
    filteredRareTracks,
    staticRareTracks,
    filteredIbtihalTracks,
    staticIbtihalTracks,
    filteredDuas,
    allAudioDuas,
  ]);

  const handleMinimizeToBackground = useCallback(() => {
    // Pause local radio audio element and hand off the active stream to persistent BackgroundAudioContext
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setIsBuffering(false);

    if (activeTab === 'radio') {
      const urls = buildStationCandidateUrls(activeStation).filter(
        (u) => !u.startsWith('/api/stream-proxy')
      );
      bgAudio.startRadioTrack({
        stationId: activeStation.id,
        nameAr: activeStation.names.ar,
        nameEn: activeStation.names.en,
        subtitleAr: 'بث إذاعي مباشر في الخلفية',
        subtitleEn: 'Live radio playing in background',
        streamUrls: urls.length > 0 ? urls : [activeStation.url],
        isLive: true,
      });
    } else {
      const target = displayedTrack;
      if (target && target.urls.length > 0) {
        bgAudio.startRadioTrack({
          stationId: target.id,
          nameAr: target.titleAr,
          nameEn: target.titleEn,
          subtitleAr: target.performerAr || target.subtitleAr,
          subtitleEn: target.performerEn || target.subtitleEn,
          streamUrls: target.urls,
          isLive: false,
        });
      }
    }
    showToast(
      locale === 'ar'
        ? 'يعمل البث الآن في الخلفية — يمكنك تصفح أي صفحة بحرية'
        : 'Playing in background — browse any page freely'
    );
    navigate({ view: 'home' });
  }, [activeTab, activeStation, buildStationCandidateUrls, bgAudio, displayedTrack, showToast, locale, navigate]);

  const handleTogglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (isPlaying || isBuffering) {
      if (playingMode !== activeTab) {
        if (activeTab === 'radio') playRadioStation(activeStation);
        else if (displayedTrack) void playAudioTrack(displayedTrack);
        return;
      }
      stopPlayback();
      return;
    }

    if (activeTab === 'radio') {
      playRadioStation(activeStation);
      return;
    }

    if (displayedTrack) {
      if (audio && audio.src && activeTrack?.id === displayedTrack.id && audio.currentTime > 0 && !hasError) {
        audio.play().catch(() => void playAudioTrack(displayedTrack));
      } else {
        void playAudioTrack(displayedTrack);
      }
    }
  }, [
    isPlaying,
    isBuffering,
    playingMode,
    activeTab,
    activeStation,
    displayedTrack,
    activeTrack,
    hasError,
    playRadioStation,
    playAudioTrack,
    stopPlayback,
  ]);

  const handlePrevNext = useCallback(
    (delta: -1 | 1) => {
      if (activeTab === 'radio') {
        const list = filteredStations.length > 0 ? filteredStations : ALL_STATIONS;
        const idx = list.findIndex((s) => s.id === activeStation.id);
        const nextIdx = (idx === -1 ? 0 : idx + delta + list.length) % list.length;
        playRadioStation(list[nextIdx]);
        return;
      }
      const list =
        activeTab === 'rare'
          ? filteredRareTracks
          : activeTab === 'ibtihalat'
            ? filteredIbtihalTracks
            : filteredDuas;
      if (list.length === 0) return;
      const curId = displayedTrack?.id;
      const idx = list.findIndex((x) => x.id === curId);
      const nextIdx = (idx === -1 ? 0 : idx + delta + list.length) % list.length;
      void playAudioTrack(list[nextIdx]);
    },
    [
      activeTab,
      filteredStations,
      activeStation.id,
      filteredRareTracks,
      filteredIbtihalTracks,
      filteredDuas,
      displayedTrack?.id,
      playRadioStation,
      playAudioTrack,
    ]
  );

  // Build Context-Aware Sliding-Tape Dial Slots (ALWAYS contains the real active item!)
  const dialSlots: DialSlot[] = useMemo(() => {
    if (activeTab === 'radio') {
      const list = dialStations.some((s) => s.id === activeStation.id)
        ? dialStations
        : [activeStation, ...dialStations];
      return list.map((st) => ({
        id: st.id,
        label: shortenStationDialLabel(st, lang),
        active: st.id === activeStation.id,
        onSelect: () => playRadioStation(st),
      }));
    }
    if (activeTab === 'rare') {
      // If a specific Sheikh is chosen, put ALL their Surahs on the sliding glass tape!
      if (selectedRareMaster !== 'all' && filteredRareTracks.length > 0) {
        return filteredRareTracks.map((tr) => ({
          id: tr.id,
          label: isRtl ? tr.shortTitleAr : tr.shortTitleEn,
          active: displayedTrack?.id === tr.id,
          onSelect: () => void playAudioTrack(tr),
        }));
      }
      const activeMasterProfile =
        displayedTrack?.masterKey
          ? RARE_MASTER_PROFILES.find((m) => m.id === displayedTrack.masterKey)
          : null;
      const masters =
        activeMasterProfile && !dialRareMasters.some((m) => m.id === activeMasterProfile.id)
          ? [activeMasterProfile, ...dialRareMasters]
          : dialRareMasters;
      return masters.map((m) => ({
        id: m.id,
        label: shortenPersonName(isRtl ? m.ar : m.en),
        active: displayedTrack?.masterKey === m.id,
        onSelect: () => {
          setSelectedRareMaster(m.id);
          const first = staticRareTracks.find((x) => x.masterKey === m.id);
          if (first) void playAudioTrack(first);
        },
      }));
    }
    if (activeTab === 'ibtihalat') {
      if (selectedMunshid !== 'all' && filteredIbtihalTracks.length > 0) {
        return filteredIbtihalTracks.map((tr) => ({
          id: tr.id,
          label: isRtl ? tr.shortTitleAr : tr.shortTitleEn,
          active: displayedTrack?.id === tr.id,
          onSelect: () => void playAudioTrack(tr),
        }));
      }
      const activeMunshidProfile =
        displayedTrack?.masterKey
          ? ibtihalatProfiles.find((m) => m.id === displayedTrack.masterKey)
          : null;
      const masters =
        activeMunshidProfile && !dialIbtihalMasters.some((m) => m.id === activeMunshidProfile.id)
          ? [activeMunshidProfile, ...dialIbtihalMasters]
          : dialIbtihalMasters;
      return masters.map((m) => ({
        id: m.id,
        label: shortenPersonName(isRtl ? m.ar : m.en),
        active: displayedTrack?.masterKey === m.id,
        onSelect: () => {
          setSelectedMunshid(m.id as MunshidId);
          const first = staticIbtihalTracks.find((x) => x.masterKey === m.id);
          if (first) void playAudioTrack(first);
        },
      }));
    }
    // Duas tab: show the actual concise Audio Duas on the sliding glass tape (filtered by pinned Gear collections)
    const allowedDuas = filteredDuas.filter(
      (d) => !d.duaGroup || dialDuaGroups.includes(d.duaGroup)
    );
    const duaList = allowedDuas.length > 0 ? allowedDuas : filteredDuas;
    if (duaList.length > 0) {
      const list =
        displayedTrack && !duaList.some((d) => d.id === displayedTrack.id)
          ? [displayedTrack, ...duaList]
          : duaList;
      return list.map((tr) => ({
        id: tr.id,
        label: isRtl ? tr.shortTitleAr : tr.shortTitleEn,
        active: displayedTrack?.id === tr.id,
        onSelect: () => void playAudioTrack(tr),
      }));
    }
    return dialDuaGroups.map((grp) => ({
      id: grp,
      label: ui.duaGroups[grp],
      active: duaGroupFilter === grp || displayedTrack?.duaGroup === grp,
      onSelect: () => {
        setDuaGroupFilter(grp);
        const first = allAudioDuas.find((x) => x.duaGroup === grp);
        if (first) void playAudioTrack(first);
      },
    }));
  }, [
    activeTab,
    dialStations,
    lang,
    activeStation,
    playRadioStation,
    selectedRareMaster,
    filteredRareTracks,
    isRtl,
    displayedTrack,
    playAudioTrack,
    dialRareMasters,
    staticRareTracks,
    selectedMunshid,
    filteredIbtihalTracks,
    ibtihalatProfiles,
    dialIbtihalMasters,
    staticIbtihalTracks,
    filteredDuas,
    dialDuaGroups,
    ui.duaGroups,
    duaGroupFilter,
    allAudioDuas,
  ]);

  const activeDialIndex = useMemo(() => {
    const idx = dialSlots.findIndex((s) => s.active);
    return idx >= 0 ? idx : 0;
  }, [dialSlots]);

  // True Continuous Sliding-Ribbon Glass Viewport (smoothly centers & rolls across ALL stations!)
  const VISIBLE_DIAL_SLOTS = 5;
  const visibleDialCount = Math.min(VISIBLE_DIAL_SLOTS, Math.max(1, dialSlots.length));
  const dialWindowStart = useMemo(() => {
    if (dialSlots.length <= VISIBLE_DIAL_SLOTS) return 0;
    const half = Math.floor(VISIBLE_DIAL_SLOTS / 2);
    const desired = activeDialIndex - half;
    return Math.max(0, Math.min(dialSlots.length - VISIBLE_DIAL_SLOTS, desired));
  }, [dialSlots.length, activeDialIndex]);

  const visibleDialSlots = useMemo(
    () => dialSlots.slice(dialWindowStart, dialWindowStart + visibleDialCount),
    [dialSlots, dialWindowStart, visibleDialCount]
  );

  const activeVisibleIndex = Math.max(
    0,
    Math.min(visibleDialCount - 1, activeDialIndex - dialWindowStart)
  );

  // Exact mathematical center of the active column on the glass dial (NEVER moves with playback time!)
  // Arabic RTL: slot 0 is FAR RIGHT -> leftPct = 90%, 70%, 50%, 30%, 10%
  // English LTR: slot 0 is FAR LEFT -> leftPct = 10%, 30%, 50%, 70%, 90%
  const dialNeedleLeftPct = useMemo(() => {
    if (visibleDialCount <= 1) return 50;
    return isRtl
      ? ((visibleDialCount - 1 - activeVisibleIndex + 0.5) / visibleDialCount) * 100
      : ((activeVisibleIndex + 0.5) / visibleDialCount) * 100;
  }, [visibleDialCount, activeVisibleIndex, isRtl]);

  const stepWaveKnob = useCallback(
    (delta: 1 | -1) => {
      if (dialSlots.length === 0) return;
      const nextIdx = (activeDialIndex + delta + dialSlots.length) % dialSlots.length;
      dialSlots[nextIdx]?.onSelect();
    },
    [dialSlots, activeDialIndex]
  );

  // ============================================================================
  // TRUE INTERACTIVE ROTARY KNOB POINTER-DRAG HANDLERS (LEFT VOLUME / RIGHT WAVE)
  // ============================================================================
  const volDragRef = useRef<{ startY: number; startX: number; startVol: number; moved: boolean } | null>(
    null
  );
  const waveDragRef = useRef<{ startX: number; startY: number; moved: boolean; lastStep: number } | null>(
    null
  );

  const stepVolumeLevel = useCallback(() => {
    const cur = isMutedRef.current ? 0 : volumeRef.current;
    let nextVol: number;
    if (cur > 0.87) nextVol = 0.75;
    else if (cur > 0.62) nextVol = 0.5;
    else if (cur > 0.37) nextVol = 0.25;
    else if (cur > 0.12) nextVol = 0;
    else nextVol = 1;
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
  }, []);

  const onVolumePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    volDragRef.current = {
      startY: e.clientY,
      startX: e.clientX,
      startVol: isMuted ? 0 : volume,
      moved: false,
    };
  };

  const onVolumePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = volDragRef.current;
    if (!drag) return;
    const dy = drag.startY - e.clientY;
    const dx = e.clientX - drag.startX;
    const delta = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
    if (Math.abs(delta) > 6) {
      drag.moved = true;
      const next = Math.min(1, Math.max(0, Number((drag.startVol + delta / 110).toFixed(2))));
      setIsMuted(next === 0);
      setVolume(next);
    }
  };

  const onVolumePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = volDragRef.current;
    volDragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    // Tap cycles 4 clear levels + Mute: 100% -> 75% -> 50% -> 25% -> 0% -> 100%
    if (drag && !drag.moved) {
      stepVolumeLevel();
    }
  };

  const onWavePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    waveDragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      lastStep: 0,
    };
  };

  const onWavePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = waveDragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = drag.startY - e.clientY;
    const dist = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
    const step = Math.trunc(dist / 26);
    if (step !== drag.lastStep) {
      drag.moved = true;
      const dir: 1 | -1 = step > drag.lastStep ? 1 : -1;
      drag.lastStep = step;
      stepWaveKnob(dir);
    }
  };

  const onWavePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = waveDragRef.current;
    waveDragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (drag && !drag.moved) {
      stepWaveKnob(1);
    }
  };

  // Live ICY Program Metadata
  useEffect(() => {
    if (activeTab !== 'radio') {
      setLiveMetaTitle('');
      return;
    }
    const streamUrl = activeStation.url;
    let cancelled = false;
    const loadMeta = async () => {
      try {
        const res = await fetch(`/api/stream-meta?url=${encodeURIComponent(streamUrl)}`);
        if (!res.ok) return;
        const data = (await res.json()) as { title?: string };
        if (!cancelled) setLiveMetaTitle(data.title || '');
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
  }, [activeTab, activeStation.url]);

  // Live Stream Captions (Radio tab — preserved verbatim)
  useEffect(() => {
    if (!captionsActive || activeTab !== 'radio') return;
    const azkarKey = activeStation.azkarTextKey;
    if (azkarKey && HISN_TEXT_MAP[azkarKey]) {
      const entry = HISN_TEXT_MAP[azkarKey];
      setCaptionError('');
      setCaptionsLoading(false);
      const formatted = entry.items
        .map((item) => {
          const countTag = item.count > 1 ? ` (×${item.count})` : '';
          return `${item.ar}${countTag}`;
        })
        .join('  •  ');
      setCaptionText(formatted);
      return;
    }

    const streamUrl = activeStation.url;
    let cancelled = false;
    const ac = new AbortController();
    setCaptionError('');
    setCaptionText('');

    const runLoop = async () => {
      let rolling = '';
      let failCount = 0;
      while (!cancelled) {
        setCaptionsLoading(true);
        try {
          const res = await fetch(`/api/transcribe-stream?url=${encodeURIComponent(streamUrl)}&offset=0`, {
            signal: ac.signal,
          });
          if (!res.ok) throw new Error('Transcribe error');
          const data = (await res.json()) as {
            text?: string;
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
            rolling = combined.length > 500 ? combined.slice(-500).replace(/^\S+\s*/, '') : combined;
            setCaptionText(rolling);
          }
        } catch {
          if (cancelled) break;
          failCount += 1;
          if (failCount >= 2 && !rolling) {
            setCaptionError(tRadio.liveCaptionErrorStream);
            break;
          }
        } finally {
          if (!cancelled) setCaptionsLoading(false);
        }
        if (cancelled) break;
        await new Promise((r) => window.setTimeout(r, 1500));
      }
    };

    runLoop();
    return () => {
      cancelled = true;
      ac.abort();
      setCaptionsLoading(false);
    };
  }, [captionsActive, activeTab, activeStation, tRadio.liveCaptionErrorStream]);

  // Sleep Timer countdown
  useEffect(() => {
    if (sleepRemainingSec === null) return;
    if (sleepRemainingSec <= 0) {
      stopPlayback();
      setSleepRemainingSec(null);
      return;
    }
    const timer = window.setInterval(() => {
      setSleepRemainingSec((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sleepRemainingSec, stopPlayback]);

  // Recording Timer
  useEffect(() => {
    if (!isRecording) return;
    const interval = window.setInterval(() => setRecordingSec((s) => s + 1), 1000);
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
      showToast(tRadio.recordingFailed);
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
    const safeTitle = String(recordTargetTitleRef.current || 'stream')
      .replace(/[^\w\u0600-\u06FF-]+/g, '_')
      .slice(0, 40);
    a.href = url;
    a.download = `alzahed_radio_${safeTitle || 'stream'}.mp3`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast(tRadio.recordingSaved);
  }, [showToast, tRadio.recordingFailed, tRadio.recordingSaved]);

  const handleRecordOrOffline = useCallback(async () => {
    if (activeTab === 'radio') {
      if (isRecording) {
        stopAndSaveRecording();
        return;
      }
      const streamUrl = activeStation.url;
      recordTargetTitleRef.current = activeStation.names.en;
      const ac = new AbortController();
      recordAbortRef.current = ac;
      recordedChunksRef.current = [];
      setRecordingSec(0);
      setIsRecording(true);
      try {
        const response = await fetch(`/api/record-stream?url=${encodeURIComponent(streamUrl)}`, {
          signal: ac.signal,
        });
        if (!response.ok || !response.body) throw new Error('Stream unavailable');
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
          showToast(tRadio.recordingFailed);
        }
      }
      return;
    }

    if (!displayedTrack || !displayedTrack.urls[0]) return;
    if (offlineSavedIds.has(displayedTrack.id)) {
      showToast(ui.savedOffline);
      return;
    }
    setSavingOfflineId(displayedTrack.id);
    try {
      if ('caches' in window) {
        const cache = await caches.open(OFFLINE_CACHE_NAME);
        const primaryUrl = displayedTrack.urls[0];
        let res = await fetch(primaryUrl).catch(() => null);
        if (!res || !res.ok) {
          res = await fetch(`/api/stream-proxy?url=${encodeURIComponent(primaryUrl)}`);
        }
        if (res && res.ok) {
          await cache.put(primaryUrl, res.clone());
          setOfflineSavedIds((prev) => new Set(prev).add(displayedTrack.id));
          showToast(ui.savedOffline);
        }
      }
    } catch {
      showToast(ui.streamError);
    } finally {
      setSavingOfflineId(null);
    }
  }, [
    activeTab,
    isRecording,
    stopAndSaveRecording,
    activeStation,
    showToast,
    tRadio.recordingFailed,
    displayedTrack,
    offlineSavedIds,
    ui.savedOffline,
    ui.streamError,
  ]);

  const isCurrentFavorite = useMemo(() => {
    if (activeTab === 'radio') return radioFavs.includes(activeStation.id);
    return displayedTrack ? audioFavs.includes(displayedTrack.id) : false;
  }, [activeTab, radioFavs, activeStation.id, audioFavs, displayedTrack]);

  const handleToggleFavorite = useCallback(() => {
    if (activeTab === 'radio') {
      setRadioFavs((prev) =>
        prev.includes(activeStation.id)
          ? prev.filter((id) => id !== activeStation.id)
          : [...prev, activeStation.id]
      );
      return;
    }
    if (!displayedTrack) return;
    setAudioFavs((prev) =>
      prev.includes(displayedTrack.id)
        ? prev.filter((id) => id !== displayedTrack.id)
        : [...prev, displayedTrack.id]
    );
  }, [activeTab, activeStation.id, displayedTrack]);

  const handleShare = useCallback(async () => {
    const shareUrl =
      activeTab === 'radio'
        ? buildAbsoluteShareUrl({ view: 'radio', stationId: activeStation.id })
        : buildAbsoluteShareUrl({
            view: 'encyclopedia',
            slug: 'audio',
            branchId:
              activeTab === 'rare'
                ? 'audio-recitations'
                : activeTab === 'ibtihalat'
                  ? 'audio-tawashih'
                  : 'audio-duas',
          });
    const shareTitle =
      activeTab === 'radio'
        ? activeStation.names[lang] || activeStation.names.ar
        : isRtl
          ? displayedTrack?.shortTitleAr || ui.titles[activeTab]
          : displayedTrack?.shortTitleEn || ui.titles[activeTab];
    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      showToast(ui.shareCopied);
    } catch {
      // ignore
    }
  }, [activeTab, activeStation, lang, isRtl, displayedTrack, ui.titles, ui.shareCopied, showToast]);

  // FULL MediaSession Metadata + Lock-Screen Action Handlers (Background Playback!)
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const title =
      activeTab === 'radio'
        ? activeStation.names[lang] || activeStation.names.ar
        : isRtl
          ? displayedTrack?.shortTitleAr || ui.titles[activeTab]
          : displayedTrack?.shortTitleEn || ui.titles[activeTab];
    const artist =
      activeTab === 'radio'
        ? activeStation.subtitles[lang] || ui.titles.radio
        : isRtl
          ? displayedTrack?.performerAr || ''
          : displayedTrack?.performerEn || '';

    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist,
      album: 'راديو الزاهد | Al-Zahid Radio',
      artwork: [
        { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
      ],
    });
    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';

    const safeHandler = (action: MediaSessionAction, fn: MediaSessionActionHandler | null) => {
      try {
        navigator.mediaSession.setActionHandler(action, fn);
      } catch {
        // unsupported action in browser
      }
    };

    safeHandler('play', () => handleTogglePlayPause());
    safeHandler('pause', () => stopPlayback());
    safeHandler('stop', () => stopPlayback());
    safeHandler('previoustrack', () => handlePrevNext(-1));
    safeHandler('nexttrack', () => handlePrevNext(1));
    safeHandler('seekto', (details) => {
      if (audioRef.current && typeof details.seekTime === 'number' && activeTab !== 'radio') {
        audioRef.current.currentTime = details.seekTime;
        setCurrentTime(details.seekTime);
      }
    });
  }, [
    activeTab,
    activeStation,
    displayedTrack,
    lang,
    isRtl,
    ui.titles,
    isPlaying,
    handleTogglePlayPause,
    stopPlayback,
    handlePrevNext,
  ]);

  const handleSelectTab = useCallback((nextTab: VintageRadioTab) => {
    setActiveTab(nextTab);
    setSearchQuery('');
    setShowFavsOnly(false);
    setHasError(false);
  }, []);

  // Concise Display Strings for Backlit Vintage Glass
  const radioDisplayTitle =
    activeTab === 'radio'
      ? activeStation.names[lang] || activeStation.names.ar
      : isRtl
        ? displayedTrack?.shortTitleAr || ui.titles[activeTab]
        : displayedTrack?.shortTitleEn || ui.titles[activeTab];

  const radioDisplaySubtitle =
    activeTab === 'radio'
      ? ui.stationsCount(ALL_STATIONS.length)
      : isRtl
        ? displayedTrack?.performerAr || ''
        : displayedTrack?.performerEn || '';

  const radioBottomTicker =
    activeTab === 'radio'
      ? liveMetaTitle || activeStation.subtitles[lang] || activeStation.subtitles.ar
      : isRtl
        ? displayedTrack?.subtitleAr || ''
        : displayedTrack?.subtitleEn || '';

  // Bottom Brass Mechanical Slider Value:
  // - On Track tabs (rare/ibtihalat/duas): TRUE audio playback progress (0% -> 100%, moves Right->Left in Arabic!)
  // - On Live Radio tab: smooth station tuning index across dialSlots (0% -> 100%, moves Right->Left in Arabic!)
  const bottomSliderPercent = useMemo(() => {
    if (activeTab !== 'radio') {
      if (duration > 0 && playingMode === activeTab) {
        return Math.min(100, Math.max(0, (currentTime / duration) * 100));
      }
      return 0;
    }
    if (dialSlots.length <= 1) return 0;
    return Math.min(100, Math.max(0, (activeDialIndex / (dialSlots.length - 1)) * 100));
  }, [activeTab, duration, currentTime, playingMode, dialSlots.length, activeDialIndex]);

  const trackRemainingSec =
    activeTab !== 'radio' && duration > 0 && playingMode === activeTab
      ? Math.max(0, duration - currentTime)
      : 0;

  const handleBottomSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (activeTab !== 'radio') {
      if (audioRef.current && duration > 0 && playingMode === activeTab) {
        const nextTime = (val / 100) * duration;
        audioRef.current.currentTime = nextTime;
        setCurrentTime(nextTime);
      }
      return;
    }
    if (dialSlots.length === 0) return;
    const idx = Math.min(dialSlots.length - 1, Math.max(0, Math.round((val / 100) * (dialSlots.length - 1))));
    if (idx !== activeDialIndex) {
      dialSlots[idx]?.onSelect();
    }
  };

  const volumeKnobDeg = -135 + (isMuted ? 0 : volume) * 270;
  const waveKnobDeg =
    dialSlots.length <= 1 ? 0 : -110 + (activeDialIndex / (dialSlots.length - 1)) * 220;

  const isCurrentTabActivelyPlaying = isPlaying && playingMode === activeTab;
  const isCurrentTabBuffering = isBuffering && playingMode === activeTab;

  // Live 60fps zero-re-render audio-reactive spectrum + vintage dual-vane Magic Eye ("العين السحرية")
  const eqBarRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const magicEyeGlowRef = useRef<HTMLDivElement | null>(null);
  const magicEyeLeftVaneRef = useRef<HTMLSpanElement | null>(null);
  const magicEyeRightVaneRef = useRef<HTMLSpanElement | null>(null);
  const eqLevelsRef = useRef<number[]>(EQ_HEIGHTS.map(() => 0.14));

  useEffect(() => {
    let rafId = 0;
    let phase = 0;
    const levels = eqLevelsRef.current;

    const tick = () => {
      const effectiveGain = isMuted ? 0 : Math.max(0.18, volume);
      const active = isCurrentTabActivelyPlaying && !isMuted;
      const buffering = isCurrentTabBuffering;
      phase += active ? 0.085 : 0.045;

      // Natural Quranic recitation syllable cadence envelope (gentle breathing + phrasing)
      const phraseCadence =
        0.58 +
        0.24 * Math.sin(phase * 0.72) +
        0.18 * Math.sin(phase * 1.93 + 0.8) +
        0.12 * Math.cos(phase * 3.17);

      let totalEnergy = 0;
      const barCount = EQ_HEIGHTS.length;

      for (let i = 0; i < barCount; i++) {
        const norm = i / (barCount - 1);
        // Warm vocal-formant bell curve centered around 0.42–0.58
        const formantWeight = Math.exp(-Math.pow((norm - 0.48) / 0.36, 2));
        let target = 0.12;

        if (active) {
          const waveA = Math.sin(phase * (1.35 + (i % 5) * 0.28) + i * 0.62);
          const waveB = Math.cos(phase * (2.25 + (i % 7) * 0.19) - i * 0.41);
          const waveC = Math.sin(phase * 3.8 + i * 1.13);
          const organic = Math.max(0, 0.5 + 0.28 * waveA + 0.16 * waveB + 0.09 * waveC);
          const baseShape = (EQ_HEIGHTS[i] / 100) * 0.55 + formantWeight * 0.45;
          target = Math.min(1, Math.max(0.16, organic * phraseCadence * baseShape * 1.48 * effectiveGain));
        } else if (buffering) {
          const sweep = Math.sin(phase * 1.6 - i * 0.35);
          target = 0.16 + Math.max(0, sweep) * 0.32;
        }

        // Smooth attack / warm tube decay
        const smoothing = target > levels[i] ? 0.32 : 0.16;
        levels[i] += (target - levels[i]) * smoothing;
        totalEnergy += levels[i];

        const barEl = eqBarRefs.current[i];
        if (barEl) {
          const hPct = Math.round(Math.max(12, Math.min(100, levels[i] * 100)));
          barEl.style.transform = `scaleY(${(hPct / 100).toFixed(3)})`;
          barEl.style.opacity = active ? String((0.72 + levels[i] * 0.28).toFixed(2)) : '0.42';
        }
      }

      const avgEnergy = totalEnergy / barCount;
      const glowEl = magicEyeGlowRef.current;
      if (glowEl) {
        if (active) {
          const glowPx = Math.round(10 + avgEnergy * 16);
          const glowAlpha = (0.52 + avgEnergy * 0.42).toFixed(2);
          glowEl.style.boxShadow = `0 0 ${glowPx}px rgba(77, 224, 136, ${glowAlpha}), inset 0 0 8px rgba(226, 255, 233, 0.55)`;
        } else if (buffering) {
          const pulse = 0.4 + 0.35 * Math.sin(phase * 2.2);
          glowEl.style.boxShadow = `0 0 12px rgba(244, 192, 87, ${pulse.toFixed(2)})`;
        } else {
          glowEl.style.boxShadow = 'none';
        }
      }

      // Authentic dual-vane vintage Magic Eye shadow sector narrowing with signal intensity
      const vaneSpreadDeg = active
        ? Math.max(8, Math.round(44 - avgEnergy * 34))
        : buffering
          ? Math.round(28 + 14 * Math.sin(phase * 2.1))
          : 54;
      if (magicEyeLeftVaneRef.current) {
        magicEyeLeftVaneRef.current.style.transform = `rotate(${-vaneSpreadDeg}deg)`;
      }
      if (magicEyeRightVaneRef.current) {
        magicEyeRightVaneRef.current.style.transform = `rotate(${vaneSpreadDeg}deg)`;
      }

      // Keep animating while active, buffering, or gently settling back to baseline
      const stillSettling = levels.some((lvl) => lvl > 0.145);
      if (active || buffering || stillSettling) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isCurrentTabActivelyPlaying, isCurrentTabBuffering, isMuted, volume]);

  const topBtnSurface = isDark
    ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#144335]'
    : 'bg-[#fcf8ee]/92 border-[#a88233]/35 text-[#144333] hover:bg-[#efe4ca]';

  const radioCategoryOptions: Array<{ id: StationCategory; label: string }> = [
    { id: 'all', label: tRadio.allCategories },
    { id: 'official', label: tRadio.catOfficial },
    { id: 'quran', label: tRadio.catQuran },
    { id: 'tafsir', label: tRadio.catTafsir },
    { id: 'adhkar', label: tRadio.catAdhkar },
    { id: 'tawasheeh', label: tRadio.catTawasheeh },
    { id: 'adhan', label: tRadio.catAdhan },
    { id: 'hadith', label: tRadio.catHadith },
    { id: 'seerah', label: tRadio.catSeerah },
  ];

  // Gear Customizer Toggle Helpers (supports up to 12 pinned items with smooth 5-slot sliding tape!)
  const togglePinnedStation = (id: string) => {
    setPinnedStationIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id].slice(-12)
    );
  };
  const togglePinnedRare = (id: string) => {
    setPinnedRareIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id].slice(-12)
    );
  };
  const togglePinnedIbtihal = (id: string) => {
    setPinnedIbtihalIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id].slice(-12)
    );
  };
  const togglePinnedDua = (id: DuaGroupId) => {
    setPinnedDuaIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const gearFilteredStations = useMemo(() => {
    const q = gearSearch.trim().toLowerCase();
    return ALL_STATIONS.filter((st) => {
      if (gearOriginFilter !== 'all' && st.origin !== gearOriginFilter) return false;
      if (!q) return true;
      const hay = `${Object.values(st.names).join(' ')} ${Object.values(st.subtitles).join(' ')}`;
      return hay.toLowerCase().includes(q) || matchesArabicNameSmart(hay, q);
    });
  }, [gearSearch, gearOriginFilter]);

  const isCurrentTrackSavedOffline = displayedTrack ? offlineSavedIds.has(displayedTrack.id) : false;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`fixed inset-0 z-50 w-screen h-[100dvh] overflow-hidden flex flex-col justify-between transition-colors ${
        isDark
          ? 'bg-[radial-gradient(ellipse_at_top,_#144435_0%,_#092920_48%,_#051914_100%)] text-[#f3ebd7]'
          : 'bg-[radial-gradient(ellipse_at_top,_#fdfaf2_0%,_#f4ebd6_55%,_#e7dac0_100%)] text-[#14372b]'
      }`}
    >
      <SanctuaryBackgroundDecor isDark={isDark} />

      <style>{`
        @keyframes zahedEqBounce {
          0%, 100% { transform: scaleY(0.32); }
          50% { transform: scaleY(1); }
        }
        @keyframes zahedRedLiveBlink {
          0%, 49% { opacity: 1; box-shadow: 0 0 10px #ff3b30, 0 0 4px #ff9b95; }
          50%, 100% { opacity: 0.25; box-shadow: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .zahed-eq-bar, .zahed-red-led { animation: none !important; }
        }
      `}</style>

      {/* Hidden Unified Audio Element — 100% Preserved Failover Engine */}
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => {
          playbackStartedForAttemptRef.current = true;
          isSwitchingSourceRef.current = false;
          clearBufferTimeout();
          setIsPlaying(true);
          setIsBuffering(false);
          setHasError(false);
        }}
        onPause={() => {
          if (!isSwitchingSourceRef.current) setIsPlaying(false);
        }}
        onWaiting={() => {
          if (!hasError) setIsBuffering(true);
        }}
        onCanPlay={() => setIsBuffering(false)}
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (!el) return;
          setCurrentTime(el.currentTime || 0);
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          if (playingMode !== 'radio') {
            handlePrevNext(1);
          }
        }}
        onError={() => {
          const currentAttempt = attemptIdRef.current;
          advanceFallbackRef.current?.(currentAttempt);
        }}
      />

      {/* ===================================================================== */}
      {/* TOP BAR: Home + Ornate Cartouche ("راديو الزاهد") + Context Gear ⚙️    */}
      {/* ===================================================================== */}
      <header className="relative z-10 shrink-0 w-full max-w-4xl mx-auto px-2.5 sm:px-5 pt-1.5 sm:pt-2 pb-0.5">
        <div className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            aria-label={isRtl ? 'الرئيسية' : 'Home'}
            className={`w-10 h-10 rounded-xl border inline-flex items-center justify-center transition-colors cursor-pointer ${topBtnSurface}`}
          >
            <Home className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <OrnateSanctuaryCartouche title={ui.titles[activeTab]} isDark={isDark} />

          <button
            type="button"
            onClick={() => {
              setGearSearch('');
              setSettingsOpen(true);
            }}
            aria-label={ui.settings}
            title={ui.customizeTitle[activeTab]}
            className={`relative w-10 h-10 rounded-xl border inline-flex items-center justify-center transition-colors cursor-pointer ${topBtnSurface}`}
          >
            <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
            {sleepRemainingSec !== null && (
              <span className="absolute -bottom-1 -end-1 px-1 rounded text-[11px] font-bold bg-[#d4a442] text-[#08221a]">
                {Math.ceil(sleepRemainingSec / 60)}m
              </span>
            )}
          </button>
        </div>

        {/* Desktop 4-Tab Bar (replaces mobile bottom bar at >= 1024px) */}
        <nav
          aria-label="Radio Sanctuary Desktop Navigation"
          className="hidden lg:grid max-w-4xl mx-auto mt-1.5 grid-cols-4 gap-1.5"
        >
          {(
            [
              { id: 'radio', icon: Radio, label: ui.tabs.radio },
              { id: 'rare', icon: Headphones, label: ui.tabs.rare },
              { id: 'ibtihalat', icon: Music2, label: ui.tabs.ibtihalat },
              { id: 'duas', icon: HeartHandshake, label: ui.tabs.duas },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={`desktop_${item.id}`}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`min-h-[38px] rounded-xl border flex items-center justify-center gap-2 px-3 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? isDark
                      ? 'border-[#f0cb71]/70 bg-gradient-to-b from-[#17513f] to-[#0d3327] text-[#FFF0C2]'
                      : 'border-[#9e7a2b]/60 bg-gradient-to-b from-[#eedcb4] to-[#e0c68d] text-[#10382a]'
                    : isDark
                      ? 'border-[#cfa958]/25 bg-[#09241b]/80 text-[#d8e6df] hover:text-[#FFF0C2]'
                      : 'border-[#a88233]/25 bg-[#f8f0dc]/80 text-[#1F3A2E] hover:bg-[#efe3c6]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="break-words leading-snug">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* ===================================================================== */}
      {/* MAIN STAGE: WOOD BEADS + MUSEUM-GRADE VINTAGE RADIO + CLEAR BROWSER   */}
      {/* ===================================================================== */}
      <main className="relative z-10 flex-1 min-h-0 w-full max-w-4xl mx-auto px-2.5 sm:px-5 flex flex-col gap-1.5 overflow-hidden">
        {/* 6 Tactile Wood-Grain Finish Beads */}
        <div
          className="shrink-0 flex items-center justify-center gap-2 sm:gap-2.5"
          role="radiogroup"
          aria-label={ui.woodFinish}
        >
          {WOOD_FINISHES.map((preset) => {
            const selected = preset.id === woodId;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={selected}
                title={isRtl ? preset.nameAr : preset.nameEn}
                onClick={() => setWoodId(preset.id)}
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full transition-transform cursor-pointer focus:outline-none ${
                  selected
                    ? 'scale-120 ring-2 ring-[#f1ce78] ring-offset-2 ring-offset-[#092920] shadow-[0_3px_10px_rgba(241,206,120,0.5)]'
                    : 'opacity-85 hover:opacity-100 hover:scale-105 ring-1 ring-black/40'
                }`}
                style={{ background: preset.beadBg }}
              >
                <span className="sr-only">{isRtl ? preset.nameAr : preset.nameEn}</span>
              </button>
            );
          })}
        </div>

        {/* =================================================================== */}
        {/* MUSEUM-GRADE REALISTIC VINTAGE WOODEN RADIO CABINET                 */}
        {/* =================================================================== */}
        <section className="shrink-0 relative mx-auto w-full max-w-[660px]">
          {/* Outer Handcrafted Wooden Chassis with 3D Bevel & Organic Wood Grain */}
          <div
            className="relative rounded-[24px] sm:rounded-[30px] p-[6px] sm:p-[8px] shadow-[0_16px_38px_rgba(0,0,0,0.6),inset_0_2px_3px_rgba(255,235,198,0.28),inset_0_-4px_8px_rgba(0,0,0,0.65)] transition-all duration-300"
            style={{
              background: activeWood.cabinetBg,
              border: `1.5px solid ${activeWood.outerEdge}`,
            }}
          >
            {/* Organic Curved Wood-Grain SVG Overlay */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full rounded-[24px] sm:rounded-[30px] opacity-75"
            >
              <defs>
                <pattern id={`wood-grain-${woodId}`} width="160" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M0 8 Q40 4, 80 9 T160 7 M0 20 Q45 25, 95 18 T160 21 M0 33 Q35 29, 75 34 T160 32"
                    fill="none"
                    stroke={activeWood.grainStroke}
                    strokeWidth="1.4"
                  />
                  <path
                    d="M0 14 Q60 11, 120 15 T160 13 M0 27 Q55 30, 110 25 T160 28"
                    fill="none"
                    stroke="rgba(0,0,0,0.16)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#wood-grain-${woodId})`} />
            </svg>

            {/* Double Metallic Silver / Brushed Gold Outer Rim */}
            <div
              className="relative rounded-[18px] sm:rounded-[23px] p-[2.5px] shadow-[inset_0_2px_5px_rgba(0,0,0,0.75)]"
              style={{ background: activeWood.metalOuter }}
            >
              <div
                className="relative rounded-[16px] sm:rounded-[21px] overflow-hidden"
                style={{ border: `1.5px solid ${activeWood.metalInner}` }}
              >
                {/* UPPER HALF: Authentic 1960s Woven Acoustic Radio Fabric + Recessed Glass Dial */}
                <div
                  className="relative px-2.5 sm:px-4 pt-2 sm:pt-2.5 pb-2 sm:pb-2.5"
                  style={{
                    backgroundColor: '#766146',
                    backgroundImage: `
                      radial-gradient(circle at 50% 50%, rgba(255,232,190,0.12) 0%, rgba(28,18,10,0.52) 100%),
                      repeating-linear-gradient(0deg, rgba(30,20,10,0.44) 0px, rgba(30,20,10,0.44) 1.5px, rgba(226,204,162,0.28) 1.5px, rgba(226,204,162,0.28) 3.5px),
                      repeating-linear-gradient(90deg, rgba(26,17,8,0.4) 0px, rgba(26,17,8,0.4) 1.5px, rgba(242,223,182,0.26) 1.5px, rgba(242,223,182,0.26) 3.5px)
                    `,
                  }}
                >
                  {/* Recessed Smoked Backlit Vintage Glass Dial with Double Bevel */}
                  <div className="relative rounded-[13px] sm:rounded-[16px] border-[2px] border-[#d7b25f] bg-[#0e140f] bg-gradient-to-b from-[#1c231c] via-[#121813] to-[#0a0f0b] px-2.5 sm:px-3.5 py-1.5 sm:py-2 shadow-[inset_0_6px_22px_rgba(0,0,0,0.88),0_3px_12px_rgba(0,0,0,0.6)] overflow-hidden">
                    {/* Curved Glass Specular Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-white/[0.08] to-transparent"
                    />

                    {/* Dial Top Row: Concise Title + High-Contrast "البث المباشر" + Blinking Red Lamp */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h2 className="font-editorial text-[14px] sm:text-[17px] font-extrabold text-[#FFF4CC] leading-tight break-words leading-snug drop-shadow-[0_1px_6px_rgba(244,193,93,0.38)]">
                          {radioDisplayTitle}
                        </h2>
                        <p className="text-[11px] sm:text-xs font-semibold text-[#FCEBB8] break-words leading-snug">
                          {radioDisplaySubtitle}
                        </p>
                      </div>

                      {/* Blinking Red Live Lamp + High-Contrast Emerald Status Badge */}
                      <div className="shrink-0">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] sm:text-xs font-extrabold whitespace-nowrap transition-colors ${
                            isCurrentTabActivelyPlaying || activeTab === 'radio'
                              ? 'border-[#86efac]/50 bg-[#071a11]'
                              : 'border-[#f3d485]/50 bg-[#1f180b]'
                          }`}
                        >
                          <span
                            className={`zahed-red-led w-2 h-2 rounded-full shrink-0 ${
                              isCurrentTabActivelyPlaying
                                ? 'bg-[#ff3b30]'
                                : isCurrentTabBuffering
                                  ? 'bg-[#f4c057]'
                                  : 'bg-[#6b2a27]'
                            }`}
                            style={{
                              animation: isCurrentTabActivelyPlaying
                                ? 'zahedRedLiveBlink 1.1s ease-in-out infinite'
                                : 'none',
                            }}
                          />
                          <span
                            className={
                              isCurrentTabActivelyPlaying || activeTab === 'radio'
                                ? 'text-[#86efac] drop-shadow-[0_0_6px_rgba(134,239,172,0.35)]'
                                : 'text-[#FFF0C2]'
                            }
                          >
                            {isCurrentTabBuffering
                              ? ui.bufferingBadge
                              : activeTab === 'radio'
                                ? ui.liveLabel
                                : ui.tabs[activeTab]}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Live Audio-Reactive Warm Amber Vacuum-Tube Equalizer Spectrum */}
                    <div
                      aria-hidden="true"
                      className="relative z-10 mt-1 h-8 sm:h-10 w-full rounded border border-[#c8a050]/20 bg-black/35 px-1.5 py-0.5 flex items-end justify-between gap-[2px] overflow-hidden"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(212,175,95,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,95,0.07) 1px, transparent 1px)',
                        backgroundSize: '18px 9px',
                      }}
                    >
                      {EQ_HEIGHTS.map((_, i) => (
                        <span
                          key={i}
                          ref={(el) => {
                            eqBarRefs.current[i] = el;
                          }}
                          className="flex-1 h-full rounded-t-[2px] origin-bottom will-change-transform"
                          style={{
                            transform: 'scaleY(0.14)',
                            background:
                              'linear-gradient(to top, #8c480d 0%, #df942e 52%, #ffe9a3 92%, #fff8dc 100%)',
                            boxShadow: isCurrentTabActivelyPlaying
                              ? '0 0 8px rgba(246,192,86,0.45)'
                              : 'none',
                          }}
                        />
                      ))}
                    </div>

                    {/* Dynamic Sliding-Tape Frequency Dial (RTL Right->Left!) + Dead-Center Glowing Needle + Magic Eye */}
                    <div className="relative z-10 mt-1 flex items-center gap-2 sm:gap-3">
                      <div className="flex-1 min-w-0">
                        {/* Equal-Column Sliding 5-Slot Tape (Slot 0 = Far Right in Arabic RTL!) */}
                        <div
                          dir={isRtl ? 'rtl' : 'ltr'}
                          className="grid items-center mb-0.5"
                          style={{
                            gridTemplateColumns: `repeat(${visibleDialCount}, minmax(0, 1fr))`,
                          }}
                        >
                          {visibleDialSlots.map((slot) => (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={slot.onSelect}
                              className={`text-[11px] font-bold break-words leading-snug text-center transition-colors cursor-pointer px-0.5 py-0.5 rounded ${
                                slot.active
                                  ? 'text-[#FFF4CC] bg-[#f4c057]/25 shadow-[0_0_6px_rgba(244,192,87,0.32)]'
                                  : 'text-[#FCEBB8] hover:text-[#FFF4CC]'
                              }`}
                            >
                              {slot.label}
                            </button>
                          ))}
                        </div>

                        {/* Frequency Scale & Dead-Center Orange Tuning Needle (ONLY moves with Wave/Selection!) */}
                        <div dir="ltr" className="relative h-5 flex flex-col justify-center">
                          <div className="h-[1px] w-full bg-[#c6a152]/60" />
                          <div className="flex items-center justify-between text-[11px] font-mono text-[#F7E3AC] select-none px-0.5">
                            <span>
                              {isRtl
                                ? dialWindowStart + visibleDialCount < dialSlots.length
                                  ? '◀'
                                  : 'M2'
                                : dialWindowStart > 0
                                  ? '◀'
                                  : 'M2'}
                            </span>
                            <span>80</span>
                            <span>90</span>
                            <span className="text-[#FFF4CC] bg-[#0b100c] px-1 rounded font-extrabold">
                              {activeDialIndex + 1}/{dialSlots.length}
                            </span>
                            <span>110</span>
                            <span>120</span>
                            <span>140</span>
                            <span>
                              {isRtl
                                ? dialWindowStart > 0
                                  ? '▶'
                                  : 'MHz'
                                : dialWindowStart + visibleDialCount < dialSlots.length
                                  ? '▶'
                                  : 'MHz'}
                            </span>
                          </div>
                          <div className="h-[1px] w-full bg-[#c6a152]/35" />

                          {/* Glowing Amber Tuning Needle — Pixel-Exact Center under Active Slot! */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 bottom-0 w-[3px] rounded-full bg-[#ffae38] shadow-[0_0_10px_#ffae38,0_0_4px_#fff1b8] transition-all duration-300"
                            style={{
                              left: `${dialNeedleLeftPct}%`,
                              transform: 'translateX(-50%)',
                            }}
                          />
                        </div>
                      </div>

                      {/* Beloved Breathing Dual-Vane Emerald Magic Eye (العين السحرية) */}
                      <div className="shrink-0 flex flex-col items-center gap-0.5">
                        <span className="text-[11px] font-semibold text-[#FCEBB8] leading-none whitespace-nowrap">
                          {ui.magicEye}
                        </span>
                        <div
                          aria-hidden="true"
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full p-[2px] bg-gradient-to-br from-[#efd084] via-[#8c6927] to-[#4c3712] shadow-[inset_0_1px_3px_rgba(0,0,0,0.85)]"
                        >
                          <div
                            ref={magicEyeGlowRef}
                            className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center transition-colors duration-300"
                            style={{
                              background: isCurrentTabActivelyPlaying
                                ? 'radial-gradient(circle, #e8ffef 0%, #4ee68c 38%, #0f7640 76%, #052615 100%)'
                                : isCurrentTabBuffering
                                  ? 'radial-gradient(circle, #fff3c7 0%, #e1ab38 45%, #51380c 85%)'
                                  : 'radial-gradient(circle, #5b8268 0%, #1d422d 55%, #091d12 100%)',
                            }}
                          >
                            {/* Vintage Dual Shadow Vanes narrowing dynamically with voice intensity */}
                            <span
                              ref={magicEyeLeftVaneRef}
                              className="pointer-events-none absolute bottom-1/2 left-1/2 w-[3px] h-1/2 origin-bottom bg-[#051a0f]/75 rounded-full"
                              style={{ marginLeft: '-1.5px', transform: 'rotate(-54deg)' }}
                            />
                            <span
                              ref={magicEyeRightVaneRef}
                              className="pointer-events-none absolute bottom-1/2 left-1/2 w-[3px] h-1/2 origin-bottom bg-[#051a0f]/75 rounded-full"
                              style={{ marginLeft: '-1.5px', transform: 'rotate(54deg)' }}
                            />
                            {/* Center dark cathode cap with subtle warm filament highlight */}
                            <span className="relative z-10 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#2a382e] to-[#07150d] border border-[#8cf5b4]/35 shadow-inner" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Now Playing Strip */}
                    <div className="relative z-10 mt-1 pt-1 border-t border-[#c6a152]/25 flex items-center justify-between gap-2 text-[11px] text-[#FFF0C2]">
                      <p className="break-words leading-snug flex-1">
                        <span className="font-bold text-[#FFE28A]">{ui.nowPlaying}: </span>
                        {hasError ? (
                          <span className="text-[#ff9c92]">{ui.streamError}</span>
                        ) : (
                          <span>{radioBottomTicker || radioDisplayTitle}</span>
                        )}
                      </p>
                      {activeTab !== 'radio' && duration > 0 && playingMode === activeTab && (
                        <span className="shrink-0 font-mono text-[11px] text-[#FFF0C2]">
                          {formatDurationSec(currentTime)} / {formatDurationSec(duration)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Brushed Gold-Silver Center Trim Strip */}
                <div className="h-[3px] w-full" style={{ background: activeWood.metalOuter }} />

                {/* =============================================================== */}
                {/* LOWER CARVED WOODEN CONTROL DECK — STRICT LTR MATCHING PHOTO:   */}
                {/* LEFT = ROTARY VOLUME KNOB | CENTER = BRASS BUTTONS | RIGHT = WAVE */}
                {/* =============================================================== */}
                <div
                  dir="ltr"
                  className="relative px-2.5 sm:px-5 py-2 sm:py-2.5 transition-all duration-300"
                  style={{ background: activeWood.deckBg }}
                >
                  <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-4">
                    {/* LEFT: TRUE DRAGGABLE ROTARY VOLUME KNOB (الصوت Min–Max) */}
                    <div className="flex flex-col items-center gap-0.5 select-none">
                      <span className="text-[11px] font-bold text-[#FFF0C2] leading-none">
                        {ui.volume}
                      </span>
                      <div
                        role="slider"
                        tabIndex={0}
                        aria-label={ui.volume}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round((isMuted ? 0 : volume) * 100)}
                        onPointerDown={onVolumePointerDown}
                        onPointerMove={onVolumePointerMove}
                        onPointerUp={onVolumePointerUp}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            stepVolumeLevel();
                          } else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
                            e.preventDefault();
                            setVolume((v) => {
                              const next = Math.min(1, Number((v + 0.25).toFixed(2)));
                              setIsMuted(next === 0);
                              return next;
                            });
                          } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
                            e.preventDefault();
                            setVolume((v) => {
                              const next = Math.max(0, Number((v - 0.25).toFixed(2)));
                              setIsMuted(next === 0);
                              return next;
                            });
                          }
                        }}
                        onWheel={(e) => {
                          e.preventDefault();
                          const delta = e.deltaY < 0 ? 0.08 : -0.08;
                          setVolume((v) => {
                            const next = Math.min(1, Math.max(0, Number((v + delta).toFixed(2))));
                            setIsMuted(next === 0);
                            return next;
                          });
                        }}
                        title={
                          isRtl
                            ? 'اضغط للتنقل بين مستويات الصوت (100% ← 75% ← 50% ← 25% ← كتم) أو اسحب للدوران'
                            : 'Tap to step volume (100/75/50/25/0%) or drag to rotate'
                        }
                        className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full p-[3px] touch-none cursor-grab active:cursor-grabbing shadow-[0_5px_12px_rgba(0,0,0,0.7)]"
                        style={{
                          background: `conic-gradient(from 225deg, #f5d684 0deg ${(isMuted ? 0 : volume) * 270}deg, #3c2b12 ${(isMuted ? 0 : volume) * 270}deg 270deg, transparent 270deg)`,
                        }}
                      >
                        <div
                          className="w-full h-full rounded-full p-[2.5px]"
                          style={{
                            background:
                              'conic-gradient(from 35deg, #98732d, #f5dc95, #735319, #ebd082, #634614, #f5dc95, #98732d)',
                          }}
                        >
                          <div
                            className="relative w-full h-full rounded-full flex items-center justify-center bg-gradient-to-b from-[#4d3819] via-[#2c1f0c] to-[#191005] border border-[#f2d484]/45 transition-transform duration-75"
                            style={{ transform: `rotate(${volumeKnobDeg}deg)` }}
                          >
                            <span className="absolute top-1 w-1 h-2.5 rounded-full bg-[#ffebb0] shadow-[0_0_5px_#ffebb0]" />
                            {isMuted ? (
                              <VolumeX
                                className="w-3.5 h-3.5 text-[#ff9f94]"
                                style={{ transform: `rotate(${-volumeKnobDeg}deg)` }}
                              />
                            ) : (
                              <Volume2
                                className="w-3.5 h-3.5 text-[#FFF0C2]"
                                style={{ transform: `rotate(${-volumeKnobDeg}deg)` }}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="w-full flex items-center justify-between text-[11px] font-mono text-[#FCEBB8] px-0.5">
                        <span>Min</span>
                        <span>{Math.round((isMuted ? 0 : volume) * 100)}%</span>
                        <span>Max</span>
                      </div>
                    </div>

                    {/* CENTER: High-Sensitivity Sculpted Brass Transport Buttons */}
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={handleShare}
                        aria-label="Share"
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#d6ae5a]/65 bg-gradient-to-b from-[#452e16] to-[#24160a] text-[#FFF0C2] hover:brightness-125 active:scale-90 inline-flex items-center justify-center shadow-[0_3px_8px_rgba(0,0,0,0.55)] cursor-pointer transition-transform"
                      >
                        <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleToggleFavorite}
                        aria-label={ui.favoritesOnly}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border inline-flex items-center justify-center shadow-[0_3px_8px_rgba(0,0,0,0.55)] cursor-pointer active:scale-90 transition-all ${
                          isCurrentFavorite
                            ? 'border-[#f0c76b] bg-[#66191e] text-[#ff8b94]'
                            : 'border-[#d6ae5a]/65 bg-gradient-to-b from-[#452e16] to-[#24160a] text-[#FFF0C2] hover:brightness-125'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isCurrentFavorite ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePrevNext(-1)}
                        aria-label="Previous"
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#ebca7a]/85 bg-gradient-to-b from-[#dfb968] via-[#b48935] to-[#77571a] text-[#1e1206] hover:brightness-110 active:scale-90 inline-flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.6)] cursor-pointer transition-transform"
                      >
                        <SkipBack className="w-4 h-4 fill-current" />
                      </button>

                      {/* PROMINENT SCULPTED BRASS CENTER PLAY / PAUSE MEDALLION */}
                      <button
                        type="button"
                        onClick={handleTogglePlayPause}
                        aria-label={isCurrentTabActivelyPlaying ? 'Pause' : 'Play'}
                        className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border-[2px] border-[#fde4a6] bg-gradient-to-b from-[#f8de96] via-[#cc9e42] to-[#87621d] text-[#1a0f05] inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
                          isCurrentTabActivelyPlaying
                            ? 'shadow-[0_0_22px_rgba(248,222,150,0.65),0_6px_14px_rgba(0,0,0,0.7)]'
                            : 'shadow-[0_6px_14px_rgba(0,0,0,0.7)] hover:brightness-105'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[3px] rounded-full border border-[#fff4cf]/55"
                        />
                        {isCurrentTabBuffering ? (
                          <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
                        ) : isCurrentTabActivelyPlaying ? (
                          <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                        ) : (
                          <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePrevNext(1)}
                        aria-label="Next"
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#ebca7a]/85 bg-gradient-to-b from-[#dfb968] via-[#b48935] to-[#77571a] text-[#1e1206] hover:brightness-110 active:scale-90 inline-flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.6)] cursor-pointer transition-transform"
                      >
                        <SkipForward className="w-4 h-4 fill-current" />
                      </button>

                      <button
                        type="button"
                        onClick={handleRecordOrOffline}
                        disabled={savingOfflineId !== null}
                        className={`h-8 sm:h-9 px-2.5 rounded-lg border text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 shadow-[0_3px_8px_rgba(0,0,0,0.55)] cursor-pointer active:scale-95 whitespace-nowrap transition-all ${
                          isRecording
                            ? 'border-[#ff7b70] bg-[#7f1818] text-[#ffe1de]'
                            : isCurrentTrackSavedOffline && activeTab !== 'radio'
                              ? 'border-[#73d49b]/70 bg-[#12462e] text-[#cdfae0]'
                              : 'border-[#d6ae5a]/65 bg-gradient-to-b from-[#452e16] to-[#231509] text-[#FFF0C2] hover:brightness-125'
                        }`}
                      >
                        {activeTab === 'radio' ? (
                          isRecording ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span className="font-mono">{formatDurationSec(recordingSec)}</span>
                            </>
                          ) : (
                            <>
                              <Mic className="w-3.5 h-3.5 text-[#f0c76b]" />
                              <span className="hidden sm:inline">{ui.recordBroadcast}</span>
                            </>
                          )
                        ) : savingOfflineId ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : isCurrentTrackSavedOffline ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>{ui.savedOffline}</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5 text-[#f0c76b]" />
                            <span className="hidden sm:inline">{ui.saveOffline}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleMinimizeToBackground}
                        title={
                          locale === 'ar'
                            ? 'تصغير للاستماع في الخلفية أثناء التصفح'
                            : 'Listen in background while browsing'
                        }
                        aria-label={
                          locale === 'ar'
                            ? 'الاستماع في الخلفية'
                            : 'Listen in background'
                        }
                        className="h-8 sm:h-9 px-2.5 rounded-lg border border-[#73d49b]/60 bg-[#12462e] hover:bg-[#17583a] text-[#cdfae0] text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 shadow-[0_3px_8px_rgba(0,0,0,0.55)] cursor-pointer active:scale-95 whitespace-nowrap transition-all"
                      >
                        <Headphones className="w-3.5 h-3.5 text-[#FFF0C2]" />
                        <span className="hidden sm:inline">
                          {locale === 'ar' ? 'استماع بالخلفية' : 'Background'}
                        </span>
                      </button>
                    </div>

                    {/* RIGHT: TRUE ROTATING WAVE / CHANNEL TUNER KNOB (الموجة — RIGHT SIDE!) */}
                    <div className="flex flex-col items-center gap-0.5 select-none">
                      <span className="text-[11px] font-bold text-[#FFF0C2] leading-none">
                        {ui.band}
                      </span>
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label={ui.band}
                        onPointerDown={onWavePointerDown}
                        onPointerMove={onWavePointerMove}
                        onPointerUp={onWavePointerUp}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            stepWaveKnob(1);
                          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                            e.preventDefault();
                            stepWaveKnob(-1);
                          }
                        }}
                        title={
                          isRtl
                            ? 'لفّ البكرة أو اضغط للتنقل بين المحطات والشيوخ على الشاشة'
                            : 'Rotate or tap to tune between dial channels'
                        }
                        className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full p-[3px] touch-none cursor-grab active:cursor-grabbing shadow-[0_5px_12px_rgba(0,0,0,0.7)]"
                        style={{
                          background:
                            'conic-gradient(from 40deg, #98732d, #f5dc95, #735319, #ebd082, #634614, #f5dc95, #98732d)',
                        }}
                      >
                        <div
                          className="relative w-full h-full rounded-full flex items-center justify-center bg-gradient-to-b from-[#4d3819] via-[#2c1f0c] to-[#191005] border border-[#f2d484]/45 transition-transform duration-200"
                          style={{ transform: `rotate(${waveKnobDeg}deg)` }}
                        >
                          <span className="absolute top-1 w-1 h-3 rounded-full bg-[#ffebb0] shadow-[0_0_6px_#ffebb0]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#e8c670] to-[#7c5a1e]" />
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-[#FCEBB8] break-words leading-snug max-w-[78px] text-center">
                        {dialSlots[activeDialIndex]?.label || ui.band}
                      </span>
                    </div>
                  </div>

                  {/* Calibrated Brass Horizontal Timeline / Tuning Slider (RTL Right->Left + Vintage Lamp Timers!) */}
                  <div
                    dir={isRtl ? 'rtl' : 'ltr'}
                    className="mt-1.5 flex items-center gap-1.5 sm:gap-2"
                  >
                    {/* Start Side (Right in Arabic): Total Duration Lamp Counter (Tracks) OR Dial Label (Radio) */}
                    {activeTab !== 'radio' ? (
                      <div
                        title={isRtl ? 'المدة الإجمالية' : 'Total Duration'}
                        className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-[#d6ae5a]/55 bg-[#121912] shadow-[inset_0_1px_4px_rgba(0,0,0,0.85)]"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isCurrentTabActivelyPlaying
                              ? 'bg-[#ffbe3b] shadow-[0_0_6px_#ffbe3b]'
                              : 'bg-[#7c5b22]'
                          }`}
                        />
                        <span className="font-mono text-[11px] font-bold text-[#FFF0C2] tabular-nums">
                          {duration > 0 && playingMode === activeTab
                            ? formatDurationSec(duration)
                            : displayedTrack?.duration && displayedTrack.duration !== 'MP3'
                              ? displayedTrack.duration
                              : '00:00'}
                        </span>
                      </div>
                    ) : (
                      <span className="hidden sm:inline text-[11px] font-bold text-[#FCEBB8] whitespace-nowrap">
                        {ui.dial}
                      </span>
                    )}

                    {/* Brass Mechanical Track Rail — Moves smoothly RIGHT -> LEFT in Arabic! */}
                    <div className="relative flex-1 h-5 sm:h-6 rounded-full border border-[#dfb864]/75 bg-gradient-to-b from-[#9c7838] via-[#705120] to-[#4b3412] px-2.5 flex items-center shadow-[inset_0_2px_6px_rgba(0,0,0,0.8)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 h-2.5 opacity-60"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(to right, #f9e2a4 0px, #f9e2a4 1px, transparent 1px, transparent 8px)',
                        }}
                      />
                      {/* Glowing Golden Progress Fill from Start Edge (Right in Arabic!) */}
                      {activeTab !== 'radio' && bottomSliderPercent > 0 && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-l from-[#ffe8a3] via-[#f2b84b] to-[#d98a26] shadow-[0_0_8px_rgba(255,220,120,0.6)] transition-all duration-200"
                          style={
                            isRtl
                              ? { right: '10px', width: `calc(${bottomSliderPercent}% * 0.92)` }
                              : { left: '10px', width: `calc(${bottomSliderPercent}% * 0.92)` }
                          }
                        />
                      )}
                      <input
                        type="range"
                        dir={isRtl ? 'rtl' : 'ltr'}
                        min={0}
                        max={100}
                        step={1}
                        value={Math.round(bottomSliderPercent)}
                        onChange={handleBottomSliderChange}
                        aria-label={activeTab !== 'radio' ? (isRtl ? 'شريط وقت التلاوة' : 'Track timeline') : ui.dial}
                        className="relative z-10 w-full h-4 appearance-none bg-transparent cursor-pointer accent-[#f7d889]"
                      />
                    </div>

                    {/* End Side (Left in Arabic): Live Remaining Countdown Lamp Counter (Tracks) OR Dial Counter (Radio) */}
                    {activeTab !== 'radio' ? (
                      <div
                        title={isRtl ? 'الوقت المتبقي (عد تنازلي)' : 'Remaining Countdown'}
                        className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-[#4ade80]/40 bg-[#0b1b13] shadow-[inset_0_1px_4px_rgba(0,0,0,0.85)]"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isCurrentTabActivelyPlaying
                              ? 'bg-[#4ade80] shadow-[0_0_6px_#4ade80]'
                              : 'bg-[#2a5c3d]'
                          }`}
                        />
                        <span dir="ltr" className="font-mono text-[11px] font-bold text-[#9ff7c0] tabular-nums">
                          {duration > 0 && playingMode === activeTab
                            ? `-${formatDurationSec(trackRemainingSec)}`
                            : '-00:00'}
                        </span>
                      </div>
                    ) : (
                      <div
                        title={isRtl ? 'رقم المحطة على الشاشة' : 'Dial Channel'}
                        className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-[#d6ae5a]/45 bg-[#121912] shadow-[inset_0_1px_4px_rgba(0,0,0,0.85)]"
                      >
                        <span className="font-mono text-[11px] font-bold text-[#FFF0C2] tabular-nums">
                          {activeDialIndex + 1}/{dialSlots.length}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sculpted Tapered Wooden Radio Feet */}
          <div aria-hidden="true" className="mx-auto w-[82%] flex items-center justify-between -mt-[1px]">
            <span
              className="w-8 sm:w-11 h-2 rounded-b-md shadow-md"
              style={{ background: activeWood.footColor }}
            />
            <span
              className="w-8 sm:w-11 h-2 rounded-b-md shadow-md"
              style={{ background: activeWood.footColor }}
            />
          </div>
        </section>

        {/* =================================================================== */}
        {/* COMPACT 1-TAP STATION / RECITER QUICK-SWITCHER STRIP                */}
        {/* =================================================================== */}
        {dialSlots.length > 1 && (
          <div
            aria-label={isRtl ? 'التنقل السريع بين المحطات والقراء' : 'Quick Station & Reciter Switcher'}
            className="shrink-0 flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {dialSlots.map((slot) => (
              <button
                key={`quick-${slot.id}`}
                type="button"
                onClick={slot.onSelect}
                className={`zahed-motion-surface shrink-0 px-3 py-1 rounded-full border text-[11px] font-extrabold whitespace-nowrap inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  slot.active
                    ? isDark
                      ? 'bg-[#174d3b] border-[#e8c673] text-[#fae6af] shadow-[0_2px_10px_rgba(232,198,115,0.22)]'
                      : 'bg-[#144333] border-[#c8a24a] text-[#faf3de] shadow-sm'
                    : isDark
                    ? 'bg-[#0a2a20]/80 border-[#cfa958]/28 text-[#d9ceb5] hover:border-[#cfa958]/60'
                    : 'bg-[#fcf8ee]/92 border-[#a88233]/30 text-[#194636] hover:border-[#a88233]/65'
                }`}
              >
                {slot.active && isCurrentTabActivelyPlaying && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]"
                  />
                )}
                <span>{slot.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* =================================================================== */}
        {/* CRYSTAL-CLEAR LIVE TRANSCRIPTION / CAPTIONS READER CARD             */}
        {/* =================================================================== */}
        {captionsActive && activeTab === 'radio' && (
          <div
            className={`shrink-0 rounded-2xl border-2 px-3.5 py-2.5 shadow-lg space-y-1 ${
              isDark
                ? 'bg-[#08261d]/95 border-[#e6c26e]/60 text-[#fdf6e3]'
                : 'bg-[#fffdf6] border-[#b4892f]/60 text-[#102f24]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#e6c26e]">
                <Subtitles className="w-4 h-4" />
                <span>{ui.captions}</span>
              </span>
              <div className="flex items-center gap-1">
                {captionText && (
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(captionText).then(() => showToast(ui.textCopied));
                    }}
                    className="p-1 rounded-lg hover:bg-black/15 cursor-pointer"
                    aria-label="Copy text"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCaptionsActive(false)}
                  className="p-1 rounded-lg hover:bg-black/15 cursor-pointer"
                  aria-label="Close captions"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="max-h-24 overflow-y-auto text-[13.5px] sm:text-[15px] leading-relaxed font-medium">
              {captionsLoading && !captionText ? (
                <span className="inline-flex items-center gap-2 text-[#e6c26e]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {tRadio.liveCaptionListening}
                </span>
              ) : captionError ? (
                <span className="text-rose-400">{captionError}</span>
              ) : (
                <p>{captionText || tRadio.liveCaptionListening}</p>
              )}
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* COMPACT SCROLLABLE STATION / MASTER / TRACK BROWSER BELOW RADIO     */}
        {/* =================================================================== */}
        <section
          className={`flex-1 min-h-0 rounded-t-2xl border-t border-x flex flex-col overflow-hidden ${
            isDark
              ? 'bg-[#08241c]/88 border-[#cfa958]/35'
              : 'bg-[#fffdf6]/92 border-[#b48f3e]/35'
          }`}
        >
          {/* Search + Quick Customize + Favorites + Captions Row */}
          <div className="shrink-0 px-2.5 sm:px-3.5 pt-2 pb-1.5 flex items-center gap-1.5 border-b border-current/10">
            <div className="relative flex-1 min-w-0">
              <Search
                className={`w-3.5 h-3.5 absolute top-1/2 -translate-y-1/2 ${
                  isRtl ? 'right-2.5' : 'left-2.5'
                } opacity-65`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder[activeTab]}
                className={`w-full h-9 rounded-xl border text-xs sm:text-sm focus:outline-none ${
                  isRtl ? 'pr-8 pl-3' : 'pl-8 pr-3'
                } ${
                  isDark
                    ? 'bg-[#0c3127] border-[#cfa958]/30 text-[#f8f1df] placeholder:text-[#a6c4b8]'
                    : 'bg-[#f8f1df] border-[#b48f3e]/35 text-[#14372b] placeholder:text-[#5d756b]'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setGearSearch('');
                setSettingsOpen(true);
              }}
              title={ui.customizeTitle[activeTab]}
              className={`h-9 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                isDark
                  ? 'bg-[#124032] border-[#e6c26e]/40 text-[#f3d485] hover:bg-[#195442]'
                  : 'bg-[#f3e6c8] border-[#b4892f]/40 text-[#143b2c] hover:bg-[#ead8ae]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isRtl ? 'تخصيص' : 'Customize'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowFavsOnly((v) => !v)}
              className={`h-9 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors ${
                showFavsOnly
                  ? 'bg-[#d8ad4e] border-[#f2d382] text-[#09241b]'
                  : isDark
                    ? 'bg-[#0c3127] border-[#cfa958]/25 text-[#ebd08e]'
                    : 'bg-[#f8f1df] border-[#b48f3e]/30 text-[#164232]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${showFavsOnly ? 'fill-current' : ''}`} />
            </button>

            {activeTab === 'radio' && (
              <button
                type="button"
                onClick={() => {
                  setCaptionsActive((prev) => {
                    const next = !prev;
                    if (next && !isPlaying && !isBuffering) playRadioStation(activeStation);
                    return next;
                  });
                }}
                className={`h-9 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                  captionsActive
                    ? 'bg-[#d8ad4e] border-[#f2d382] text-[#09241b]'
                    : isDark
                      ? 'bg-[#0c3127] border-[#cfa958]/25 text-[#ebd08e]'
                      : 'bg-[#f8f1df] border-[#b48f3e]/30 text-[#164232]'
                }`}
              >
                <Subtitles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{ui.captions}</span>
              </button>
            )}
          </div>

          {/* Horizontal Category / Master Filter Chips */}
          <div className="shrink-0 px-2.5 sm:px-3.5 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-current/10">
            {activeTab === 'radio' &&
              radioCategoryOptions.map((cat) => {
                const active = radioCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setRadioCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11.5px] sm:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#d8ad4e] text-[#09241b]'
                        : isDark
                          ? 'bg-[#0d352a] text-[#e4efe7] hover:bg-[#144738]'
                          : 'bg-[#efe4ca] text-[#174333] hover:bg-[#e5d5b3]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}

            {activeTab === 'rare' && (
              <>
                <button
                  type="button"
                  onClick={() => setSelectedRareMaster('all')}
                  className={`px-2.5 py-1 rounded-lg text-[11.5px] sm:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedRareMaster === 'all'
                      ? 'bg-[#d8ad4e] text-[#09241b]'
                      : isDark
                        ? 'bg-[#0d352a] text-[#e4efe7]'
                        : 'bg-[#efe4ca] text-[#174333]'
                  }`}
                >
                  {ui.allFilter}
                </button>
                {RARE_MASTER_PROFILES.map((m) => {
                  const active = selectedRareMaster === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedRareMaster(m.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11.5px] sm:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#d8ad4e] text-[#09241b]'
                          : isDark
                            ? 'bg-[#0d352a] text-[#e4efe7] hover:bg-[#144738]'
                            : 'bg-[#efe4ca] text-[#174333] hover:bg-[#e5d5b3]'
                      }`}
                    >
                      {shortenPersonName(isRtl ? m.ar : m.en)}
                    </button>
                  );
                })}
              </>
            )}

            {activeTab === 'ibtihalat' && (
              <>
                <button
                  type="button"
                  onClick={() => setSelectedMunshid('all')}
                  className={`px-2.5 py-1 rounded-lg text-[11.5px] sm:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedMunshid === 'all'
                      ? 'bg-[#d8ad4e] text-[#09241b]'
                      : isDark
                        ? 'bg-[#0d352a] text-[#e4efe7]'
                        : 'bg-[#efe4ca] text-[#174333]'
                  }`}
                >
                  {ui.allFilter}
                </button>
                {ibtihalatProfiles.map((m) => {
                  const active = selectedMunshid === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMunshid(m.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11.5px] sm:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#d8ad4e] text-[#09241b]'
                          : isDark
                            ? 'bg-[#0d352a] text-[#e4efe7] hover:bg-[#144738]'
                            : 'bg-[#efe4ca] text-[#174333] hover:bg-[#e5d5b3]'
                      }`}
                    >
                      {shortenPersonName(isRtl ? m.ar : m.en)}
                    </button>
                  );
                })}
              </>
            )}

            {activeTab === 'duas' &&
              (['all', 'quran', 'jibril_khatm', 'shaarawi'] as const).map((grp) => {
                const active = duaGroupFilter === grp;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setDuaGroupFilter(grp)}
                    className={`px-2.5 py-1 rounded-lg text-[11.5px] sm:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#d8ad4e] text-[#09241b]'
                        : isDark
                          ? 'bg-[#0d352a] text-[#e4efe7] hover:bg-[#144738]'
                          : 'bg-[#efe4ca] text-[#174333] hover:bg-[#e5d5b3]'
                    }`}
                  >
                    {ui.duaGroups[grp]}
                  </button>
                );
              })}
          </div>

          {/* Scrollable High-Contrast Station / Track List */}
          <div className="flex-1 min-h-0 overflow-y-auto px-2 sm:px-3 py-2 space-y-1.5">
            {activeTab === 'radio' &&
              (filteredStations.length === 0 ? (
                <p className="text-center text-xs opacity-75 py-8">{ui.noResults}</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {filteredStations.map((st) => {
                    const selected = st.id === activeStation.id;
                    const playingThis = selected && isPlaying && playingMode === 'radio';
                    const isFav = radioFavs.includes(st.id);
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => playRadioStation(st)}
                        className={`w-full text-start px-3 py-2 rounded-xl border flex items-center gap-2.5 transition-all cursor-pointer ${
                          selected
                            ? isDark
                              ? 'bg-[#124636] border-[#e6c26e] shadow-[0_0_12px_rgba(230,194,110,0.22)]'
                              : 'bg-[#f2e4c4] border-[#b4892f]'
                            : isDark
                              ? 'bg-[#0b2f24]/90 border-[#cfa958]/22 hover:border-[#cfa958]/50'
                              : 'bg-[#faf3e3] border-[#b48f3e]/25 hover:border-[#b48f3e]/55'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-full shrink-0 inline-flex items-center justify-center ${
                            playingThis
                              ? 'bg-[#e6c26e] text-[#0b271e]'
                              : isDark
                                ? 'bg-[#164a3a] text-[#e6c26e]'
                                : 'bg-[#e8d9b7] text-[#164232]'
                          }`}
                        >
                          {playingThis ? (
                            <Pause className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current ms-0.5" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] sm:text-sm font-bold break-words leading-snug">
                            {st.names[lang] || st.names.ar}
                          </p>
                          <p className="text-[11px] opacity-80 break-words leading-snug">
                            {st.subtitles[lang] || st.subtitles.ar}
                          </p>
                        </div>
                        {isFav && <Heart className="w-3.5 h-3.5 shrink-0 text-[#e86f78] fill-current" />}
                      </button>
                    );
                  })}
                </div>
              ))}

            {activeTab !== 'radio' && (() => {
              const items =
                activeTab === 'rare'
                  ? filteredRareTracks
                  : activeTab === 'ibtihalat'
                    ? filteredIbtihalTracks
                    : filteredDuas;
              const isLoadingLive =
                (activeTab === 'rare' && liveRareLoading) ||
                (activeTab === 'ibtihalat' && liveIbtihalLoading);
              const hasMoreLive =
                (activeTab === 'rare' && liveRareHasMore) ||
                (activeTab === 'ibtihalat' && liveIbtihalHasMore);

              return (
                <>
                  {isLoadingLive && items.length === 0 ? (
                    <div className="py-8 flex items-center justify-center gap-2 text-xs opacity-85">
                      <Loader2 className="w-4 h-4 animate-spin text-[#e6c26e]" />
                      <span>{ui.loadingArchive}</span>
                    </div>
                  ) : items.length === 0 ? (
                    <p className="text-center text-xs opacity-75 py-8">{ui.noResults}</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {items.map((tr) => {
                        const selected = displayedTrack?.id === tr.id;
                        const playingThis = selected && isPlaying && playingMode === activeTab;
                        const isFav = audioFavs.includes(tr.id);
                        return (
                          <button
                            key={tr.id}
                            type="button"
                            onClick={() => void playAudioTrack(tr)}
                            className={`w-full text-start px-3 py-2 rounded-xl border flex items-center gap-2.5 transition-all cursor-pointer ${
                              selected
                                ? isDark
                                  ? 'bg-[#124636] border-[#e6c26e] shadow-[0_0_12px_rgba(230,194,110,0.22)]'
                                  : 'bg-[#f2e4c4] border-[#b4892f]'
                                : isDark
                                  ? 'bg-[#0b2f24]/90 border-[#cfa958]/22 hover:border-[#cfa958]/50'
                                  : 'bg-[#faf3e3] border-[#b48f3e]/25 hover:border-[#b48f3e]/55'
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-full shrink-0 inline-flex items-center justify-center ${
                                playingThis
                                  ? 'bg-[#e6c26e] text-[#0b271e]'
                                  : isDark
                                    ? 'bg-[#164a3a] text-[#e6c26e]'
                                    : 'bg-[#e8d9b7] text-[#164232]'
                              }`}
                            >
                              {playingThis ? (
                                <Pause className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <Play className="w-3.5 h-3.5 fill-current ms-0.5" />
                              )}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[13px] sm:text-sm font-bold break-words leading-snug">
                                {isRtl ? tr.shortTitleAr : tr.shortTitleEn}
                              </p>
                              <p className="text-[11px] opacity-80 break-words leading-snug">
                                {isRtl ? tr.performerAr : tr.performerEn}
                              </p>
                            </div>
                            <span className="shrink-0 text-[11px] font-mono opacity-85">
                              {tr.duration}
                            </span>
                            {isFav && (
                              <Heart className="w-3.5 h-3.5 shrink-0 text-[#e86f78] fill-current" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {hasMoreLive && (
                    <div className="pt-2 pb-1 flex justify-center">
                      <button
                        type="button"
                        onClick={handleLoadMoreArchive}
                        disabled={isLoadingLive}
                        className="px-4 py-2 rounded-xl border border-[#e6c26e]/50 bg-[#124334] text-[#FFF0C2] text-xs font-bold inline-flex items-center gap-2 hover:bg-[#195744] cursor-pointer"
                      >
                        {isLoadingLive && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        <span>{ui.loadMore}</span>
                      </button>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </section>
      </main>

      {/* ===================================================================== */}
      {/* PINNED 4-TAB MOBILE BOTTOM NAVIGATION BAR (hidden on desktop >= 1024px) */}
      {/* ===================================================================== */}
      <nav
        aria-label="Radio Sanctuary Navigation"
        className={`lg:hidden relative z-20 shrink-0 w-full border-t backdrop-blur-md pb-[env(safe-area-inset-bottom)] ${
          isDark
            ? 'bg-[#061c16]/95 border-[#cfa958]/30'
            : 'bg-[#f8f0dc]/96 border-[#a88233]/30'
        }`}
      >
        <div className="max-w-4xl mx-auto grid grid-cols-4 gap-0.5 px-1.5 py-1">
          {(
            [
              { id: 'radio', icon: Radio, label: ui.tabs.radio },
              { id: 'rare', icon: Headphones, label: ui.tabs.rare },
              { id: 'ibtihalat', icon: Music2, label: ui.tabs.ibtihalat },
              { id: 'duas', icon: HeartHandshake, label: ui.tabs.duas },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`relative min-h-[50px] rounded-xl flex flex-col items-center justify-center gap-0.5 px-1 transition-all cursor-pointer ${
                  active
                    ? isDark
                      ? 'bg-gradient-to-b from-[#17513f] to-[#0d3327] text-[#FFF0C2] shadow-[inset_0_1px_0_rgba(246,217,138,0.45)]'
                      : 'bg-gradient-to-b from-[#eedcb4] to-[#e0c68d] text-[#10382a]'
                    : isDark
                      ? 'text-[#c2d8ce] hover:text-[#FFF0C2]'
                      : 'text-[#1F3A2E] hover:text-[#10382a]'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-3 h-[2px] rounded-full bg-[#f0cb71]"
                  />
                )}
                <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap break-words leading-snug max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl border border-[#e6c26e]/55 bg-[#0a2b21]/95 text-[#f6e3b4] text-xs font-bold shadow-xl text-center max-w-[90vw]">
          {toastMsg}
        </div>
      )}

      {/* ===================================================================== */}
      {/* FIRST-TIME GUIDED RADIO TOUR (Shows ONCE on first visit!)             */}
      {/* ===================================================================== */}
      {showFirstGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-hidden"
          onClick={dismissFirstGuide}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md max-h-[90dvh] flex flex-col rounded-2xl border-2 shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#09271f] border-[#e6c26e]/65 text-[#f6efdc]'
                : 'bg-[#fffdf6] border-[#b4892f]/65 text-[#13382a]'
            }`}
          >
            <div className="shrink-0 flex items-center justify-between gap-2 px-5 pt-4 pb-3 border-b border-current/15">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#e6c26e]/20 border border-[#e6c26e]/50 text-[#e6c26e] inline-flex items-center justify-center shrink-0">
                  <Radio className="w-5 h-5" />
                </span>
                <h3 className="font-editorial text-lg font-extrabold text-[#e6c26e]">
                  {isRtl ? 'مرحباً بك في راديو الزاهد' : 'Welcome to Al-Zahid Radio'}
                </h3>
              </div>
              <button
                type="button"
                onClick={dismissFirstGuide}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center hover:bg-black/15 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed">
              <div className="rounded-xl border border-[#e6c26e]/35 bg-[#e6c26e]/10 p-3 flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#e6c26e] text-[#08221a] shrink-0 inline-flex items-center justify-center mt-0.5">
                  <Settings className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-extrabold text-[#e6c26e]">
                    {isRtl ? '١. علامة الترس (الإعدادات والتخصيص)' : '1. Gear Icon (Customize Your Dial)'}
                  </p>
                  <p className="opacity-90 mt-0.5">
                    {isRtl
                      ? 'اضغط على علامة الترس أعلى الشاشة لاختيار محطاتك المفضّلة أو الشيوخ الذين تحبهم ليظهروا مباشرة على شاشة الراديو.'
                      : 'Tap the Gear icon at the top to pick your favorite stations or reciters to place right on the radio glass dial.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-current/15 p-2.5">
                  <p className="font-extrabold text-[#e6c26e]">
                    {isRtl ? '٢. بكرة الموجة (يمين)' : '2. Wave Knob (Right)'}
                  </p>
                  <p className="opacity-85 mt-0.5">
                    {isRtl
                      ? 'لفّ البكرة أو اضغطها للتنقل فوراً بين محطاتك أو شيوخك المختارين.'
                      : 'Rotate or tap to tune between your pinned channels and masters.'}
                  </p>
                </div>
                <div className="rounded-xl border border-current/15 p-2.5">
                  <p className="font-extrabold text-[#e6c26e]">
                    {isRtl ? '٣. بكرة الصوت (يسار)' : '3. Volume Knob (Left)'}
                  </p>
                  <p className="opacity-85 mt-0.5">
                    {isRtl
                      ? 'اسحب البكرة للأعلى والأسفل لتعلية وخفض الصوت، واضغط للكتم.'
                      : 'Drag up/down to smoothly turn volume up or down; tap to mute.'}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-current/15 p-2.5">
                <p className="font-extrabold text-[#e6c26e]">
                  {isRtl ? '٤. ٤ أقسام في شاشة واحدة + ٦ ألوان خشبية' : '4. Four Modes + 6 Vintage Woods'}
                </p>
                <p className="opacity-85 mt-0.5">
                  {isRtl
                    ? 'تنقّل من الشريط السفلي بين الراديو والتلاوات النادرة والابتهالات وأدعية القرآن، وغيّر لون خشب الراديو من الخرزات أعلاه.'
                    : 'Switch between Radio, Rare Recitations, Ibtihalat & Quran Duas below, and switch wood finishes above.'}
                </p>
              </div>
            </div>

            <div className="shrink-0 px-5 py-3 border-t border-current/15">
              <button
                type="button"
                onClick={dismissFirstGuide}
                className="w-full py-2.5 rounded-xl bg-gradient-to-b from-[#f3d485] to-[#c7993f] text-[#0b231b] font-extrabold text-sm shadow-md cursor-pointer hover:brightness-105"
              >
                {isRtl ? 'فهمت، ابدأ الاستماع' : 'Got it, Start Listening'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CONTEXT-AWARE GEAR MODAL (Customizes Active Tab + Background Worker!) */}
      {/* ===================================================================== */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg max-h-[86dvh] rounded-2xl border flex flex-col overflow-hidden shadow-2xl ${
              isDark
                ? 'bg-[#09271f] border-[#cfa958]/45 text-[#f3ebd7]'
                : 'bg-[#fcf7ea] border-[#a88233]/45 text-[#14372b]'
            }`}
          >
            {/* Modal Header */}
            <div className="shrink-0 px-4 py-3 border-b border-current/15 flex items-center justify-between gap-2">
              <h3 className="font-editorial text-base sm:text-lg font-extrabold text-[#e6c26e] break-words leading-snug">
                {ui.customizeTitle[activeTab]}
              </h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center hover:bg-black/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
              {/* SECTION A: CONTEXT-AWARE DIAL CUSTOMIZER */}
              <div className="space-y-2.5">
                <p className="text-xs leading-relaxed opacity-85">{ui.customizeHint[activeTab]}</p>

                {/* RADIO TAB CUSTOMIZER: Filter by Egypt / Saudi / All + Search + Checkboxes */}
                {activeTab === 'radio' && (
                  <>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {(
                        [
                          { id: 'all', label: tRadio.originAll },
                          { id: 'egypt', label: tRadio.originEgypt },
                          { id: 'saudi', label: tRadio.originSaudi },
                        ] as const
                      ).map((orig) => (
                        <button
                          key={orig.id}
                          type="button"
                          onClick={() => setGearOriginFilter(orig.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            gearOriginFilter === orig.id
                              ? 'bg-[#d8ad4e] text-[#09241b]'
                              : 'border border-current/20 hover:border-[#d8ad4e]/60'
                          }`}
                        >
                          {orig.label}
                        </button>
                      ))}
                      <input
                        type="text"
                        value={gearSearch}
                        onChange={(e) => setGearSearch(e.target.value)}
                        placeholder={isRtl ? 'ابحث باسم المحطة...' : 'Filter stations...'}
                        className="flex-1 min-w-[130px] h-8 px-2.5 rounded-lg border border-current/20 bg-black/15 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="max-h-48 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 pr-0.5">
                      {gearFilteredStations.slice(0, 80).map((st) => {
                        const checked = pinnedStationIds.includes(st.id);
                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => togglePinnedStation(st.id)}
                            className={`text-start px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#154b39] border-[#e6c26e] text-[#f9e5ac]'
                                : 'border-current/15 hover:border-[#e6c26e]/50'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded shrink-0 inline-flex items-center justify-center border ${
                                checked
                                  ? 'bg-[#e6c26e] border-[#e6c26e] text-[#09241b]'
                                  : 'border-current/35'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span className="break-words leading-snug">{st.names[lang] || st.names.ar}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* RARE RECITATIONS CUSTOMIZER: Pick Masters for Dial */}
                {activeTab === 'rare' && (
                  <div className="max-h-52 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {RARE_MASTER_PROFILES.map((m) => {
                      const checked = pinnedRareIds.includes(m.id);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => togglePinnedRare(m.id)}
                          className={`text-start px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer ${
                            checked
                              ? 'bg-[#154b39] border-[#e6c26e] text-[#f9e5ac]'
                              : 'border-current/15 hover:border-[#e6c26e]/50'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded shrink-0 inline-flex items-center justify-center border ${
                              checked
                                ? 'bg-[#e6c26e] border-[#e6c26e] text-[#09241b]'
                                : 'border-current/35'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className="break-words leading-snug">{isRtl ? m.ar : m.en}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* IBTIHALAT CUSTOMIZER: Pick Mubtahilin for Dial */}
                {activeTab === 'ibtihalat' && (
                  <div className="max-h-52 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {ibtihalatProfiles.map((m) => {
                      const checked = pinnedIbtihalIds.includes(m.id);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => togglePinnedIbtihal(m.id)}
                          className={`text-start px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer ${
                            checked
                              ? 'bg-[#154b39] border-[#e6c26e] text-[#f9e5ac]'
                              : 'border-current/15 hover:border-[#e6c26e]/50'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded shrink-0 inline-flex items-center justify-center border ${
                              checked
                                ? 'bg-[#e6c26e] border-[#e6c26e] text-[#09241b]'
                                : 'border-current/35'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className="break-words leading-snug">{isRtl ? m.ar : m.en}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* DUAS CUSTOMIZER: Pick Audio Dua Sources */}
                {activeTab === 'duas' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(['quran', 'jibril_khatm', 'shaarawi'] as const).map((grp) => {
                      const checked = pinnedDuaIds.includes(grp);
                      return (
                        <button
                          key={grp}
                          type="button"
                          onClick={() => togglePinnedDua(grp)}
                          className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer ${
                            checked
                              ? 'bg-[#154b39] border-[#e6c26e] text-[#f9e5ac]'
                              : 'border-current/15 hover:border-[#e6c26e]/50'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded shrink-0 inline-flex items-center justify-center border ${
                              checked
                                ? 'bg-[#e6c26e] border-[#e6c26e] text-[#09241b]'
                                : 'border-current/35'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span>{ui.duaGroups[grp]}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* SECTION B: BACKGROUND EXECUTION & FIREBASE WORKER */}
              <div className="pt-3 border-t border-current/15 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <BellRing className="w-4 h-4 text-[#e6c26e]" />
                    <span>{ui.backgroundTitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleEnableBackgroundMode}
                    disabled={bgBusy}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 ${
                      bgStatus?.swActive && bgStatus?.fcmWorkerRegistered
                        ? 'bg-[#144c37] border border-[#4ade80]/50 text-[#a7f3d0]'
                        : 'bg-[#d8ad4e] text-[#09241b]'
                    }`}
                  >
                    {bgBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>
                      {bgStatus?.swActive && bgStatus?.fcmWorkerRegistered
                        ? ui.backgroundActive
                        : ui.backgroundBtn}
                    </span>
                  </button>
                </div>
                {bgStatus && (
                  <p className="text-[11px] opacity-80 leading-relaxed">
                    {isRtl ? bgStatus.noteAr : bgStatus.noteEn}
                  </p>
                )}
              </div>

              {/* SECTION C: SLEEP TIMER */}
              <div className="pt-3 border-t border-current/15 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold opacity-90">
                  <Timer className="w-4 h-4 text-[#e6c26e]" />
                  <span>{ui.sleepTimer}</span>
                  {sleepRemainingSec !== null && (
                    <span className="ms-auto font-mono text-[#e6c26e]">
                      {formatDurationSec(sleepRemainingSec)}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {[0, 15, 30, 45, 60].map((mins) => {
                    const active =
                      (mins === 0 && sleepRemainingSec === null) ||
                      (mins > 0 && sleepRemainingSec !== null && Math.ceil(sleepRemainingSec / 60) === mins);
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setSleepRemainingSec(mins === 0 ? null : mins * 60)}
                        className={`py-2 rounded-lg text-xs font-bold cursor-pointer border ${
                          active
                            ? 'bg-[#d8ad4e] border-[#f2d382] text-[#09241b]'
                            : 'border-current/20 hover:border-[#d8ad4e]/60'
                        }`}
                      >
                        {mins === 0 ? ui.sleepOff : `${mins}m`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION D: WOOD FINISH + THEME + REPLAY QUICK GUIDE */}
              <div className="pt-3 border-t border-current/15 space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {WOOD_FINISHES.map((preset) => {
                    const selected = preset.id === woodId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setWoodId(preset.id)}
                        className={`px-2 py-1.5 rounded-xl border flex items-center gap-2 text-[11px] font-bold cursor-pointer ${
                          selected
                            ? 'border-[#e6c26e] bg-[#144435]/60 text-[#f5d88b]'
                            : 'border-current/15 hover:border-[#e6c26e]/50'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full shrink-0 ring-1 ring-black/40"
                          style={{ background: preset.beadBg }}
                        />
                        <span className="break-words leading-snug">{isRtl ? preset.nameAr : preset.nameEn}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="px-3 py-1.5 rounded-xl border border-[#cfa958]/40 inline-flex items-center gap-2 text-xs font-bold cursor-pointer hover:bg-black/15"
                  >
                    {isDark ? <Sun className="w-4 h-4 text-[#f2ce74]" /> : <Moon className="w-4 h-4" />}
                    <span>
                      {isDark ? (isRtl ? 'الوضع النهاري' : 'Light Mode') : isRtl ? 'الوضع الليلي' : 'Dark Mode'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSettingsOpen(false);
                      setShowFirstGuide(true);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-[#cfa958]/40 inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer hover:bg-black/15"
                  >
                    <HelpCircle className="w-4 h-4 text-[#e6c26e]" />
                    <span>{ui.showGuideAgain}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
