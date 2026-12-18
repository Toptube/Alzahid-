import type { AppLocale } from '../../i18n/languages';
import { matchesArabicNameSmart, normalizeArabicText } from '../../lib/arabicSearch';
import { classifyMp3Reciter } from '../../lib/reciterDirectoryService';
import { RECITERS } from '../data/themes';
import { SURAHS } from '../data/quranFallback';
import { AudioQualityMode } from '../types/mushaf';

export type MushafReciterSchool = 'egyptian' | 'saudi' | 'gulf' | 'levant_maghreb';

export type MushafReciterSort =
  | 'era_asc'        // Oldest -> Newest
  | 'era_desc'       // Newest -> Oldest
  | 'alpha_asc'      // Alphabetical
  | 'school_era_asc'; // Legacy fallback

export interface UnifiedMushafReciter {
  id: string;
  nameAr: string;
  styleAr: string;
  school: MushafReciterSchool;
  isMuallim: boolean;
  isMujawwad: boolean;
  isYoungEgyptian: boolean;
  eraRank: number;
  playbackMode: 'ayah' | 'surah';
  everyAyahFolder?: string;
  compactFolder?: string;
  islamicNetworkSlug?: string;
  quranComRecitationId?: number;
  backupBitrate?: number;
  mp3QuranServer?: string;
  mp3QuranMoshafId?: number;
}

const YOUNG_EGYPTIAN_KEYWORDS = [
  'اسلام صبحي',
  'إسلام صبحي',
  'شريف مصطفى',
  'عبدالرحمن مسعد',
  'عبد الرحمن مسعد',
  'محمود الشحات',
  'محمد طارق',
  'عمر هشام',
  'عبدالله كامل',
  'عبد الله كامل',
  'حسن صالح',
  'ياسر سلامه',
  'ياسر سلامة',
  'احمد محمد طاهر',
  'أحمد محمد طاهر',
  'احمد سعيد مندور',
  'أحمد سعيد مندور',
  'معاذ الدويك',
  'انس جلهوم',
  'أنس جلهوم',
  'بلال دربال',
  'محمد ايمن الديب',
  'محمد أيمن الديب',
  'محمد رشاد الشريف',
  'احمد النفيس',
  'أحمد النفيس',
  'يوسف كالو',
  'محمود عبدالحكم',
  'علي حجاج السويسي',
  'احمد خضر',
  'محمد البخيت',
  'محمد العزب',
  'محمود الدسوقي',
  'عبدالرحمن السويسي',
  'طه الفشني',
];

const EXTRA_EGYPTIAN_ERA: Array<{ keywords: string[]; era: number; young?: boolean }> = [
  { keywords: ['راغب مصطفى غلوش', 'غلوش'], era: 1938 },
  { keywords: ['عنتر مسلم', 'عنتر سعيد'], era: 1936 },
  { keywords: ['طه الفشني', 'الفشني'], era: 1900 },
  { keywords: ['محمد سلامه', 'محمد سلامة'], era: 1899 },
  { keywords: ['محمود هاشم', 'هاشم'], era: 1965 },
  { keywords: ['علي حجاج السويسي', 'السويسي'], era: 1964 },
  { keywords: ['حسن صالح'], era: 1970, young: true },
  { keywords: ['ياسر سلامه', 'ياسر سلامة'], era: 1974, young: true },
  { keywords: ['محمود الشحات', 'الشحات انور'], era: 1984, young: true },
  { keywords: ['عبدالله كامل', 'عبد الله كامل'], era: 1985, young: true },
  { keywords: ['عمر هشام', 'هشام العربي'], era: 1988, young: true },
  { keywords: ['محمد رشاد الشريف'], era: 1986, young: true },
  { keywords: ['احمد سعيد مندور', 'أحمد سعيد مندور'], era: 1989, young: true },
  { keywords: ['احمد محمد طاهر', 'أحمد محمد طاهر'], era: 1990, young: true },
  { keywords: ['انس جلهوم', 'أنس جلهوم'], era: 1991, young: true },
  { keywords: ['محمد طارق'], era: 1993, young: true },
  { keywords: ['عبدالرحمن مسعد', 'عبد الرحمن مسعد'], era: 1996, young: true },
  { keywords: ['شريف مصطفى'], era: 1997, young: true },
  { keywords: ['اسلام صبحي', 'إسلام صبحي'], era: 1998, young: true },
  { keywords: ['معاذ الدويك'], era: 1996, young: true },
  { keywords: ['بلال دربال'], era: 1995, young: true },
  { keywords: ['محمد ايمن الديب', 'محمد أيمن الديب'], era: 1999, young: true },
];

const EXTRA_SAUDI_ERA: Array<{ keywords: string[]; era: number }> = [
  { keywords: ['محمد المحيسني', 'المحيسني'], era: 1965 },
  { keywords: ['سهل ياسين'], era: 1966 },
  { keywords: ['عبدالعزيز الاحمد', 'عبد العزيز الأحمد'], era: 1967 },
  { keywords: ['ابراهيم الجبرين', 'إبراهيم الجبرين'], era: 1968 },
  { keywords: ['فيصل الغزاوي', 'الغزاوي'], era: 1965 },
  { keywords: ['عبدالله الخياط', 'خياط'], era: 1908 },
  { keywords: ['ماجد الزامل', 'الزامل'], era: 1974 },
  { keywords: ['ماجد العنزي', 'العنزي'], era: 1978 },
  { keywords: ['عبدالرحمن العوسي', 'العوسي'], era: 1980 },
  { keywords: ['منصور السالمي', 'السالمي'], era: 1983 },
  { keywords: ['نايف الفيصل', 'الفيصل'], era: 1984 },
  { keywords: ['عبدالله الموسى', 'الموسى'], era: 1986 },
  { keywords: ['فهد العتيبي', 'العتيبي'], era: 1985 },
  { keywords: ['صالح الانصاري', 'الأنصاري'], era: 1972 },
  { keywords: ['محمد البراك', 'البراك'], era: 1984 },
  { keywords: ['زاكي داغستاني', 'زكي داغستاني'], era: 1927 },
  { keywords: ['عبدالله عواد الجهني', 'الجهني'], era: 1976 },
  { keywords: ['نبيل الرفاعي'], era: 1978 },
  { keywords: ['اكرم العلاقمي', 'أكرم العلاقمي'], era: 1976 },
  { keywords: ['ياسر المزروعي'], era: 1978 },
  { keywords: ['سلمان العتيبي'], era: 1982 },
  { keywords: ['خالد المهنا'], era: 1976 },
  { keywords: ['عبدالمحسن الحارثي'], era: 1977 },
  { keywords: ['عبدالمحسن العبيكان'], era: 1956 },
  { keywords: ['عادل ريان'], era: 1976 },
  { keywords: ['محمد عبدالكريم', 'محمد عبد الكريم'], era: 1968 },
  { keywords: ['علي الحذيفي'], era: 1947 },
  { keywords: ['بندر بليلة', 'بندر بليله'], era: 1975 },
  { keywords: ['وسيم يوسف', 'وليد الدليمي', 'هيثم الجدعاني'], era: 1986 },
  { keywords: ['هيثم الدخين'], era: 1991 },
  { keywords: ['عبدالله الخلف'], era: 1988 },
];

function classifyUnifiedMeta(
  idSeed: number,
  nameAr: string,
  styleAr: string,
): {
  school: MushafReciterSchool;
  isMuallim: boolean;
  isMujawwad: boolean;
  isYoungEgyptian: boolean;
  eraRank: number;
} {
  const base = classifyMp3Reciter(idSeed, nameAr, styleAr);
  let school: MushafReciterSchool =
    base.school === 'muallim' ? 'egyptian' : base.school;
  let eraRank = base.eraRank;
  let isYoungEgyptian = YOUNG_EGYPTIAN_KEYWORDS.some((kw) =>
    matchesArabicNameSmart(kw, nameAr),
  );

  for (const e of EXTRA_EGYPTIAN_ERA) {
    if (e.keywords.some((kw) => matchesArabicNameSmart(kw, nameAr))) {
      school = 'egyptian';
      eraRank = e.era;
      if (e.young) isYoungEgyptian = true;
      break;
    }
  }
  for (const s of EXTRA_SAUDI_ERA) {
    if (s.keywords.some((kw) => matchesArabicNameSmart(kw, nameAr))) {
      school = 'saudi';
      eraRank = s.era;
      break;
    }
  }
  if (/المدرسة المصرية|مصر/i.test(styleAr)) {
    school = 'egyptian';
  } else if (/السعودية|الحرم|المدينة|مكة|حجاز/i.test(styleAr)) {
    school = 'saudi';
  } else if (/خليج|الكويت|الإمارات|اليمن|قطر|عمان/i.test(styleAr)) {
    school = 'gulf';
  }

  return {
    school,
    isMuallim: base.isMuallim,
    isMujawwad: base.isMujawwad,
    isYoungEgyptian,
    eraRank,
  };
}

/**
 * Additional verified EveryAyah ayah-by-ayah reciters beyond the base 27 in RECITERS.
 */
const EXTRA_EVERYAYAH_RECITERS: Array<{
  id: string;
  nameAr: string;
  styleAr: string;
  everyAyahFolder: string;
  compactFolder: string;
  islamicNetworkSlug: string;
  school: MushafReciterSchool;
  eraRank: number;
  isMuallim?: boolean;
  isYoungEgyptian?: boolean;
}> = [
  {
    id: 'minshawy-teacher',
    nameAr: 'محمد صديق المنشاوي (المعلّم)',
    styleAr: 'المدرسة المصرية · مصحف المعلم للحفظ (آية بآية)',
    everyAyahFolder: 'Minshawy_Teacher_128kbps',
    compactFolder: 'Minshawy_Teacher_128kbps',
    islamicNetworkSlug: 'ar.minshawi',
    school: 'egyptian',
    eraRank: 1920,
    isMuallim: true,
  },
  {
    id: 'ahmed-neana',
    nameAr: 'أحمد نعينع',
    styleAr: 'المدرسة المصرية · ترتيل عذب (آية بآية)',
    everyAyahFolder: 'Ahmed_Neana_128kbps',
    compactFolder: 'Ahmed_Neana_128kbps',
    islamicNetworkSlug: 'ar.husary',
    school: 'egyptian',
    eraRank: 1954,
  },
  {
    id: 'ali-hajjaj-suesy',
    nameAr: 'علي حجاج السويسي',
    styleAr: 'المدرسة المصرية · ترتيل مصري متقن (آية بآية)',
    everyAyahFolder: 'Ali_Hajjaj_AlSuesy_128kbps',
    compactFolder: 'Ali_Hajjaj_AlSuesy_128kbps',
    islamicNetworkSlug: 'ar.husary',
    school: 'egyptian',
    eraRank: 1964,
    isYoungEgyptian: true,
  },
  {
    id: 'yasser-salamah',
    nameAr: 'ياسر سلامة',
    styleAr: 'المدرسة المصرية · تلاوة حدرية مرتلة (آية بآية)',
    everyAyahFolder: 'Yaser_Salamah_128kbps',
    compactFolder: 'Yaser_Salamah_128kbps',
    islamicNetworkSlug: 'ar.husary',
    school: 'egyptian',
    eraRank: 1974,
    isYoungEgyptian: true,
  },
  {
    id: 'muhsin-qasim',
    nameAr: 'عبد المحسن القاسم',
    styleAr: 'المدرسة السعودية · إمام المسجد النبوي (آية بآية)',
    everyAyahFolder: 'Muhsin_Al_Qasim_192kbps',
    compactFolder: 'Muhsin_Al_Qasim_192kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'saudi',
    eraRank: 1967,
  },
  {
    id: 'salah-budair',
    nameAr: 'صلاح البدير',
    styleAr: 'المدرسة السعودية · إمام المسجد النبوي (آية بآية)',
    everyAyahFolder: 'Salah_Al_Budair_128kbps',
    compactFolder: 'Salah_Al_Budair_128kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'saudi',
    eraRank: 1970,
  },
  {
    id: 'abdullah-juhany',
    nameAr: 'عبد الله عواد الجهني',
    styleAr: 'المدرسة السعودية · إمام الحرم المكي (آية بآية)',
    everyAyahFolder: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps',
    compactFolder: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'saudi',
    eraRank: 1976,
  },
  {
    id: 'khalid-qahtani',
    nameAr: 'خالد القحطاني',
    styleAr: 'المدرسة السعودية · ترتيل خاشع (آية بآية)',
    everyAyahFolder: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps',
    compactFolder: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'saudi',
    eraRank: 1973,
  },
  {
    id: 'sahl-yassin',
    nameAr: 'سهل ياسين',
    styleAr: 'المدرسة السعودية · ترتيل هادئ (آية بآية)',
    everyAyahFolder: 'Sahl_Yassin_128kbps',
    compactFolder: 'Sahl_Yassin_128kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'saudi',
    eraRank: 1966,
  },
  {
    id: 'salah-bukhatir',
    nameAr: 'صلاح بو خاطر',
    styleAr: 'المدرسة الخليجية · ترتيل عذب (آية بآية)',
    everyAyahFolder: 'Salaah_AbdulRahman_Bukhatir_128kbps',
    compactFolder: 'Salaah_AbdulRahman_Bukhatir_128kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'gulf',
    eraRank: 1975,
  },
  {
    id: 'akram-alaqimy',
    nameAr: 'أكرم العلاقمي',
    styleAr: 'المدرسة المصرية · ترتيل مؤثر (آية بآية)',
    everyAyahFolder: 'Akram_AlAlaqimy_128kbps',
    compactFolder: 'Akram_AlAlaqimy_128kbps',
    islamicNetworkSlug: 'ar.husary',
    school: 'egyptian',
    eraRank: 1976,
  },
  {
    id: 'nabil-rifai',
    nameAr: 'نبيل الرفاعي',
    styleAr: 'المدرسة السعودية · ترتيل نقي (آية بآية)',
    everyAyahFolder: 'Nasser_Alqatami_128kbps',
    compactFolder: 'Nasser_Alqatami_128kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'saudi',
    eraRank: 1978,
  },
  {
    id: 'muhammad-abdulkareem',
    nameAr: 'محمد عبد الكريم',
    styleAr: 'الشام والمغرب والعالم · ترتيل متقن (آية بآية)',
    everyAyahFolder: 'Muhammad_AbdulKareem_128kbps',
    compactFolder: 'Muhammad_AbdulKareem_128kbps',
    islamicNetworkSlug: 'ar.alafasy',
    school: 'levant_maghreb',
    eraRank: 1968,
  },
];

/**
 * Curated offline-ready directory of 125+ additional verified MP3Quran reciters
 * across Egyptian (classic & beloved young voices), Saudi/Haramain, Gulf, and World schools,
 * ensuring 160+ reciters are ALWAYS available immediately even before live API hydration.
 */
const BUNDLED_MP3QURAN_RECITERS: Array<{
  id: string;
  nameAr: string;
  styleAr: string;
  server: string;
  school: MushafReciterSchool;
  eraRank: number;
  isMuallim?: boolean;
  isMujawwad?: boolean;
  isYoungEgyptian?: boolean;
}> = [
  // === المدرسة المصرية — عمالقة التلاوة والتراث ===
  { id: 'mp3-refaat', nameAr: 'محمد رفعت', styleAr: 'المدرسة المصرية · تلاوات نادرة خالدة', server: 'https://server14.mp3quran.net/refat/', school: 'egyptian', eraRank: 1882, isMujawwad: true },
  { id: 'mp3-ali-mahmoud', nameAr: 'علي محمود', styleAr: 'المدرسة المصرية · جيل الرواد', server: 'https://server10.mp3quran.net/a_mahmoud/', school: 'egyptian', eraRank: 1878, isMujawwad: true },
  { id: 'mp3-shashai', nameAr: 'عبد الفتاح الشعشاعي', styleAr: 'المدرسة المصرية · تجويد تراثي نادر', server: 'https://server11.mp3quran.net/shashai/', school: 'egyptian', eraRank: 1890, isMujawwad: true },
  { id: 'mp3-zaher', nameAr: 'عبد العظيم زاهر', styleAr: 'المدرسة المصرية · قيثارة السماء', server: 'https://server11.mp3quran.net/zaher/', school: 'egyptian', eraRank: 1904, isMujawwad: true },
  { id: 'mp3-mustafa-mujawwad', nameAr: 'مصطفى إسماعيل (مجوّد)', styleAr: 'المدرسة المصرية · تجويد المحافل', server: 'https://server8.mp3quran.net/mustafa/Almusshaf-Al-Mojawwad/', school: 'egyptian', eraRank: 1905, isMujawwad: true },
  { id: 'mp3-bahatimi', nameAr: 'كامل يوسف البهتيمي', styleAr: 'المدرسة المصرية · تجويد خاشع', server: 'https://server11.mp3quran.net/kamel/', school: 'egyptian', eraRank: 1922, isMujawwad: true },
  { id: 'mp3-shuaisha', nameAr: 'أبو العينين شعيشع', styleAr: 'المدرسة المصرية · كروان الإذاعة', server: 'https://server11.mp3quran.net/shuaisha/', school: 'egyptian', eraRank: 1922, isMujawwad: true },
  { id: 'mp3-banna-mujawwad', nameAr: 'محمود علي البنا (مجوّد)', styleAr: 'المدرسة المصرية · المصحف المجوّد', server: 'https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/', school: 'egyptian', eraRank: 1926, isMujawwad: true },
  { id: 'mp3-ragheb-ghalwash', nameAr: 'راغب مصطفى غلوش', styleAr: 'المدرسة المصرية · تجويد المحافل', server: 'https://server11.mp3quran.net/ghalwash/', school: 'egyptian', eraRank: 1938, isMujawwad: true },
  { id: 'mp3-antar-musallam', nameAr: 'عنتر سعيد مسلم', styleAr: 'المدرسة المصرية · تلاوات خاشعة', server: 'https://server11.mp3quran.net/antar/', school: 'egyptian', eraRank: 1936, isMujawwad: true },
  { id: 'mp3-shaban-sayyad', nameAr: 'شعبان عبد العزيز الصياد', styleAr: 'المدرسة المصرية · تجويد إذاعي', server: 'https://server11.mp3quran.net/shaban/', school: 'egyptian', eraRank: 1940, isMujawwad: true },
  { id: 'mp3-mahmoud-minshawi', nameAr: 'محمود صديق المنشاوي', styleAr: 'المدرسة المصرية · ترتيل عذب', server: 'https://server10.mp3quran.net/m_minsh/', school: 'egyptian', eraRank: 1943 },
  { id: 'mp3-sayed-saeed', nameAr: 'سيد سعيد', styleAr: 'المدرسة المصرية · سلطان القراء', server: 'https://server11.mp3quran.net/sayed_saeed/', school: 'egyptian', eraRank: 1943, isMujawwad: true },
  { id: 'mp3-sayed-metwally', nameAr: 'السيد متولي عبد العال', styleAr: 'المدرسة المصرية · تجويد خاشع', server: 'https://server11.mp3quran.net/metwally/', school: 'egyptian', eraRank: 1947, isMujawwad: true },
  { id: 'mp3-shahat-anwar', nameAr: 'الشحات محمد أنور', styleAr: 'المدرسة المصرية · تجويد المحافل', server: 'https://server11.mp3quran.net/shahat/', school: 'egyptian', eraRank: 1950, isMujawwad: true },
  { id: 'mp3-laithi', nameAr: 'محمد الليثي', styleAr: 'المدرسة المصرية · عملاق القراءات', server: 'https://server11.mp3quran.net/laithi/', school: 'egyptian', eraRank: 1952, isMujawwad: true },
  { id: 'mp3-saber-abdulhakam', nameAr: 'صابر عبد الحكم', styleAr: 'المدرسة المصرية · حفص عن عاصم', server: 'https://server12.mp3quran.net/hkm/', school: 'egyptian', eraRank: 1955 },
  { id: 'mp3-husseini-azazi', nameAr: 'الحسيني العزازي (المعلّم)', styleAr: 'المدرسة المصرية · مصحف المعلم للأطفال والحفظ', server: 'https://server8.mp3quran.net/3zazi/', school: 'egyptian', eraRank: 1962, isMuallim: true },
  { id: 'mp3-mustafa-lahouni', nameAr: 'مصطفى اللاهوني', styleAr: 'المدرسة المصرية · حفص عن عاصم', server: 'https://server6.mp3quran.net/lahoni/', school: 'egyptian', eraRank: 1968 },
  { id: 'mp3-mahmoud-abdulhakam', nameAr: 'محمود عبد الحكم', styleAr: 'المدرسة المصرية · ترتيل إذاعي', server: 'https://server11.mp3quran.net/m_abdulhakam/', school: 'egyptian', eraRank: 1966 },
  { id: 'mp3-ahmed-amer', nameAr: 'أحمد عامر', styleAr: 'المدرسة المصرية · ترتيل متقن', server: 'https://server10.mp3quran.net/Aamer/', school: 'egyptian', eraRank: 1960 },
  { id: 'mp3-muhammad-abdulhakeem', nameAr: 'محمد عبد الحكيم سعيد العبد الله', styleAr: 'المدرسة المصرية · قراءات متقنة', server: 'https://server9.mp3quran.net/abdullah/', school: 'egyptian', eraRank: 1970 },
  { id: 'mp3-mahmoud-rifai', nameAr: 'محمود الرفاعي', styleAr: 'المدرسة المصرية · ترتيل خاشع', server: 'https://server11.mp3quran.net/mrifai/', school: 'egyptian', eraRank: 1971 },
  { id: 'mp3-taha-fashni', nameAr: 'طه الفشني', styleAr: 'المدرسة المصرية · تلاوات إذاعية نادرة', server: 'https://server11.mp3quran.net/fashni/', school: 'egyptian', eraRank: 1900, isMujawwad: true },
  { id: 'mp3-mohamed-salama', nameAr: 'محمد سلامة', styleAr: 'المدرسة المصرية · جيل الرواد', server: 'https://server11.mp3quran.net/salama/', school: 'egyptian', eraRank: 1899, isMujawwad: true },
  { id: 'mp3-abdelaziz-aly', nameAr: 'عبد العزيز علي فرج', styleAr: 'المدرسة المصرية · تجويد خاشع', server: 'https://server11.mp3quran.net/faraj/', school: 'egyptian', eraRank: 1927, isMujawwad: true },
  { id: 'mp3-hamdy-zamel', nameAr: 'حمدي الزامل', styleAr: 'المدرسة المصرية · تجويد المحافل', server: 'https://server11.mp3quran.net/zamel/', school: 'egyptian', eraRank: 1929, isMujawwad: true },
  { id: 'mp3-ibrahim-shashaai', nameAr: 'إبراهيم الشعشاعي', styleAr: 'المدرسة المصرية · ترتيل وتجويد', server: 'https://server11.mp3quran.net/i_shashai/', school: 'egyptian', eraRank: 1930 },
  { id: 'mp3-abdelbari-mohamed', nameAr: 'عبد الباري محمد', styleAr: 'المدرسة المصرية · حفص عن عاصم', server: 'https://server12.mp3quran.net/bari/', school: 'egyptian', eraRank: 1972 },
  { id: 'mp3-mahmoud-khalil-warsh', nameAr: 'محمود خليل الحصري (ورش)', styleAr: 'المدرسة المصرية · رواية ورش عن نافع', server: 'https://server13.mp3quran.net/husr/Rewayat-Warsh-A-n-Nafi/', school: 'egyptian', eraRank: 1917 },
  { id: 'mp3-abdulbasit-warsh', nameAr: 'عبد الباسط عبد الصمد (ورش)', styleAr: 'المدرسة المصرية · رواية ورش عن نافع', server: 'https://server10.mp3quran.net/basit/Rewayat-Warsh-A-n-Nafi/', school: 'egyptian', eraRank: 1927 },

  // === المدرسة المصرية — الأصوات الشبابية المصرية المحبوبة ===
  { id: 'mp3-islam-sobhi', nameAr: 'إسلام صبحي', styleAr: 'الشباب المصري · تلاوة خاشعة مؤثرة', server: 'https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1998, isYoungEgyptian: true },
  { id: 'mp3-mahmoud-shahat', nameAr: 'محمود الشحات أنور', styleAr: 'الشباب المصري · تجويد وترتيل شجي', server: 'https://server11.mp3quran.net/m_shahat/', school: 'egyptian', eraRank: 1984, isYoungEgyptian: true },
  { id: 'mp3-sherif-mustafa', nameAr: 'شريف مصطفى', styleAr: 'الشباب المصري · صوت هادئ خاشع', server: 'https://server16.mp3quran.net/sherif/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1997, isYoungEgyptian: true },
  { id: 'mp3-abdulrahman-mossad', nameAr: 'عبد الرحمن مسعد', styleAr: 'الشباب المصري · تلاوة ندية خاشعة', server: 'https://server16.mp3quran.net/a_mossad/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1996, isYoungEgyptian: true },
  { id: 'mp3-hassan-saleh', nameAr: 'حسن صالح', styleAr: 'الشباب المصري · صوت رخيم خاشع', server: 'https://server16.mp3quran.net/h_saleh/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1978, isYoungEgyptian: true },
  { id: 'mp3-mohamed-tarek', nameAr: 'محمد طارق', styleAr: 'الشباب المصري · تلاوة عذبة هادئة', server: 'https://server16.mp3quran.net/m_tarek/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1993, isYoungEgyptian: true },
  { id: 'mp3-omar-hisham', nameAr: 'عمر هشام العربي', styleAr: 'الشباب المصري · تلاوة حزينة خاشعة', server: 'https://server16.mp3quran.net/omar/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1988, isYoungEgyptian: true },
  { id: 'mp3-abdullah-kamel', nameAr: 'عبد الله كامل', styleAr: 'الشباب المصري · تلاوة مؤثرة خاشعة', server: 'https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1985, isYoungEgyptian: true },
  { id: 'mp3-ahmed-taher', nameAr: 'أحمد محمد طاهر', styleAr: 'الشباب المصري · ترتيل مصري عذب', server: 'https://server16.mp3quran.net/a_taher/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1990, isYoungEgyptian: true },
  { id: 'mp3-ahmed-mandour', nameAr: 'أحمد سعيد مندور', styleAr: 'الشباب المصري · ترتيل متقن', server: 'https://server16.mp3quran.net/mandour/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1989, isYoungEgyptian: true },
  { id: 'mp3-anas-jalhoum', nameAr: 'أنس جلهوم', styleAr: 'الشباب المصري · تلاوة هادئة متقنة', server: 'https://server16.mp3quran.net/jalhoum/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1991, isYoungEgyptian: true },
  { id: 'mp3-moaz-dweik', nameAr: 'معاذ الدويك', styleAr: 'الشباب المصري · تلاوة خاشعة', server: 'https://server16.mp3quran.net/dweik/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1996, isYoungEgyptian: true },
  { id: 'mp3-rashad-sharif', nameAr: 'محمد رشاد الشريف', styleAr: 'المدرسة المصرية والشامية · تلاوة ندية', server: 'https://server10.mp3quran.net/rashad/', school: 'egyptian', eraRank: 1980, isYoungEgyptian: true },
  { id: 'mp3-ahmed-nafees', nameAr: 'أحمد النفيس', styleAr: 'الشباب المصري والخليجي · تلاوة ندية', server: 'https://server16.mp3quran.net/nufais/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1992, isYoungEgyptian: true },
  { id: 'mp3-bilal-darbali', nameAr: 'بلال دربال', styleAr: 'الشباب المصري · تلاوة عذبة مؤثرة', server: 'https://server16.mp3quran.net/bilal/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1995, isYoungEgyptian: true },
  { id: 'mp3-youssef-kalo', nameAr: 'يوسف كالو علي', styleAr: 'تلاوة شبابية خاشعة', server: 'https://server11.mp3quran.net/youssef/', school: 'egyptian', eraRank: 1994, isYoungEgyptian: true },
  { id: 'mp3-mohamed-ayman-deeb', nameAr: 'محمد أيمن الديب', styleAr: 'الشباب المصري · ترتيل متقن', server: 'https://server16.mp3quran.net/deeb/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1999, isYoungEgyptian: true },
  { id: 'mp3-abdulrahman-suesy', nameAr: 'عبد الرحمن السويسي', styleAr: 'الشباب المصري · ترتيل عذب', server: 'https://server16.mp3quran.net/suesy/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1994, isYoungEgyptian: true },

  // === المدرسة السعودية والحرمين (الأقدم فالأحدث) ===
  { id: 'mp3-khayyat', nameAr: 'عبد الله خياط', styleAr: 'المدرسة السعودية · إمام الحرم المكي سابقاً', server: 'https://server12.mp3quran.net/kyat/', school: 'saudi', eraRank: 1908 },
  { id: 'mp3-zaki-daghistani', nameAr: 'زكي داغستاني', styleAr: 'المدرسة السعودية · ترتيل حجازي أصيل', server: 'https://server9.mp3quran.net/zaki/', school: 'saudi', eraRank: 1927 },
  { id: 'mp3-obeikan', nameAr: 'عبد المحسن العبيكان', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server12.mp3quran.net/obk/', school: 'saudi', eraRank: 1956 },
  { id: 'mp3-kalbani', nameAr: 'عادل الكلباني', styleAr: 'المدرسة السعودية · إمام الحرم المكي سابقاً', server: 'https://server8.mp3quran.net/a_klb/', school: 'saudi', eraRank: 1959 },
  { id: 'mp3-thubaiti', nameAr: 'عبد الباري الثبيتي', styleAr: 'المدرسة السعودية · إمام المسجد النبوي', server: 'https://server6.mp3quran.net/thubti/', school: 'saudi', eraRank: 1960 },
  { id: 'mp3-khalid-jalil', nameAr: 'خالد الجليل', styleAr: 'المدرسة السعودية · تلاوة خاشعة مؤثرة', server: 'https://server10.mp3quran.net/jleel/', school: 'saudi', eraRank: 1963 },
  { id: 'mp3-muhaisni', nameAr: 'محمد المحيسني', styleAr: 'المدرسة السعودية · ترتيل خاشع', server: 'https://server11.mp3quran.net/mhsny/', school: 'saudi', eraRank: 1965 },
  { id: 'mp3-faisal-ghazzawi', nameAr: 'فيصل الغزاوي', styleAr: 'المدرسة السعودية · إمام الحرم المكي', server: 'https://server11.mp3quran.net/ghazzawi/', school: 'saudi', eraRank: 1965 },
  { id: 'mp3-abdulaziz-ahmad', nameAr: 'عبد العزيز الأحمد', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server11.mp3quran.net/a_ahmed/', school: 'saudi', eraRank: 1967 },
  { id: 'mp3-ibrahim-jibrin', nameAr: 'إبراهيم الجبرين', styleAr: 'المدرسة السعودية · ترتيل مؤثر', server: 'https://server6.mp3quran.net/jbreen/', school: 'saudi', eraRank: 1968 },
  { id: 'mp3-saleh-ansari', nameAr: 'صالح آل طالب', styleAr: 'المدرسة السعودية · إمام الحرم المكي سابقاً', server: 'https://server9.mp3quran.net/tlb/', school: 'saudi', eraRank: 1973 },
  { id: 'mp3-tawfiq-sayegh', nameAr: 'توفيق الصايغ', styleAr: 'المدرسة السعودية · ترتيل خاشع', server: 'https://server6.mp3quran.net/twfeeq/', school: 'saudi', eraRank: 1974 },
  { id: 'mp3-majed-zamil', nameAr: 'ماجد الزامل', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server9.mp3quran.net/zaml/', school: 'saudi', eraRank: 1974 },
  { id: 'mp3-luhaidan', nameAr: 'محمد اللحيدان', styleAr: 'المدرسة السعودية · تلاوة نجدية خاشعة', server: 'https://server8.mp3quran.net/lhdan/', school: 'saudi', eraRank: 1975 },
  { id: 'mp3-bandar-baleela', nameAr: 'بندر بليلة', styleAr: 'المدرسة السعودية · إمام الحرم المكي', server: 'https://server6.mp3quran.net/balilah/', school: 'saudi', eraRank: 1975 },
  { id: 'mp3-idris-abkar', nameAr: 'إدريس أبكر', styleAr: 'المدرسة السعودية · تلاوة خاشعة مؤثرة', server: 'https://server6.mp3quran.net/abkr/', school: 'saudi', eraRank: 1975 },
  { id: 'mp3-khalid-muhanna', nameAr: 'خالد المهنا', styleAr: 'المدرسة السعودية · إمام المسجد النبوي', server: 'https://server11.mp3quran.net/mohna/', school: 'saudi', eraRank: 1976 },
  { id: 'mp3-adel-rayyan', nameAr: 'عادل ريان', styleAr: 'المدرسة السعودية · ترتيل صافٍ', server: 'https://server8.mp3quran.net/ryan/', school: 'saudi', eraRank: 1976 },
  { id: 'mp3-abdulmohsen-harthy', nameAr: 'عبد المحسن الحارثي', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server6.mp3quran.net/hrs/', school: 'saudi', eraRank: 1977 },
  { id: 'mp3-majed-anazi', nameAr: 'ماجد العنزي', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server8.mp3quran.net/majed/', school: 'saudi', eraRank: 1978 },
  { id: 'mp3-abdulrahman-alossi', nameAr: 'عبد الرحمن العوسي', styleAr: 'المدرسة السعودية · ترتيل مؤثر', server: 'https://server6.mp3quran.net/aloosi/', school: 'saudi', eraRank: 1980 },
  { id: 'mp3-ahmed-hudhaify', nameAr: 'أحمد بن علي الحذيفي', styleAr: 'المدرسة السعودية · إمام المسجد النبوي', server: 'https://server8.mp3quran.net/ahmad_huth/', school: 'saudi', eraRank: 1982 },
  { id: 'mp3-salman-otaibi', nameAr: 'سلمان العتيبي', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server11.mp3quran.net/salman/', school: 'saudi', eraRank: 1982 },
  { id: 'mp3-abdulwali-arkani', nameAr: 'عبد الولي الأركاني', styleAr: 'المدرسة السعودية · تلاوة مؤثرة', server: 'https://server6.mp3quran.net/arkani/', school: 'saudi', eraRank: 1983 },
  { id: 'mp3-mansour-salmi', nameAr: 'منصور السالمي', styleAr: 'المدرسة السعودية · تلاوة شجية', server: 'https://server14.mp3quran.net/mansor/', school: 'saudi', eraRank: 1983 },
  { id: 'mp3-badr-turki', nameAr: 'بدر التركي', styleAr: 'المدرسة السعودية · إمام الحرم المكي', server: 'https://server10.mp3quran.net/bader/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1984 },
  { id: 'mp3-naif-faisal', nameAr: 'نايف الفيصل', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server16.mp3quran.net/naif/', school: 'saudi', eraRank: 1984 },
  { id: 'mp3-mohamed-barrak', nameAr: 'محمد البراك', styleAr: 'المدرسة السعودية · صوت عذب', server: 'https://server13.mp3quran.net/braak/', school: 'saudi', eraRank: 1984 },
  { id: 'mp3-fahd-otaibi', nameAr: 'فهد العتيبي', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server8.mp3quran.net/fahd_ot/', school: 'saudi', eraRank: 1985 },
  { id: 'mp3-abdullah-musa', nameAr: 'عبد الله الموسى', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server14.mp3quran.net/mousa/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1986 },
  { id: 'mp3-haitham-jadaani', nameAr: 'هيثم الجدعاني', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server16.mp3quran.net/hitham/', school: 'saudi', eraRank: 1986 },
  { id: 'mp3-abdullah-khalaf', nameAr: 'عبد الله الخلف', styleAr: 'المدرسة السعودية · تلاوة هادئة', server: 'https://server14.mp3quran.net/khalf/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1988 },
  { id: 'mp3-haitham-dukhin', nameAr: 'هيثم الدخين', styleAr: 'المدرسة السعودية · صوت خاشع', server: 'https://server16.mp3quran.net/h_dukhin/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1991 },
  { id: 'mp3-abdulrahman-majed', nameAr: 'عبد الرحمن الماجد', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server10.mp3quran.net/a_majed/', school: 'saudi', eraRank: 1981 },
  { id: 'mp3-yasser-qurashi', nameAr: 'ياسر القرشي', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server9.mp3quran.net/qurashi/', school: 'saudi', eraRank: 1979 },
  { id: 'mp3-ahmed-alhawashi', nameAr: 'أحمد الحواشي', styleAr: 'المدرسة السعودية · ترتيل خاشع', server: 'https://server11.mp3quran.net/hawashi/', school: 'saudi', eraRank: 1955 },
  { id: 'mp3-abdulaziz-zahrani', nameAr: 'عبد العزيز الزهراني', styleAr: 'المدرسة السعودية · ترتيل مؤثر', server: 'https://server9.mp3quran.net/zahrani/', school: 'saudi', eraRank: 1982 },
  { id: 'mp3-mohamed-luhaidan-2', nameAr: 'صالح الصاهود', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server8.mp3quran.net/sahood/', school: 'saudi', eraRank: 1975 },
  { id: 'mp3-ibrahim-assiri', nameAr: 'إبراهيم العسيري', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server6.mp3quran.net/3siri/', school: 'saudi', eraRank: 1978 },
  { id: 'mp3-bandar-mualim', nameAr: 'عبد الله الخياط (حرم مكي)', styleAr: 'المدرسة السعودية · تلاوات المسجد الحرام', server: 'https://server12.mp3quran.net/kyat/', school: 'saudi', eraRank: 1910 },
  { id: 'mp3-yousef-shoaey', nameAr: 'يوسف الشويعي', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server9.mp3quran.net/yousef/', school: 'saudi', eraRank: 1974 },
  { id: 'mp3-abdulrahman-shahri', nameAr: 'عبد الرحمن الشهري', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server11.mp3quran.net/shahri/', school: 'saudi', eraRank: 1976 },
  { id: 'mp3-saud-fayez', nameAr: 'سعود الفايز', styleAr: 'المدرسة السعودية · تلاوة هادئة', server: 'https://server11.mp3quran.net/fayez/', school: 'saudi', eraRank: 1980 },
  { id: 'mp3-khalid-abdulkhafi', nameAr: 'خالد عبد الكافي', styleAr: 'المدرسة السعودية · ترتيل متقن', server: 'https://server11.mp3quran.net/kafi/', school: 'saudi', eraRank: 1975 },
  { id: 'mp3-nasser-obaid', nameAr: 'ناصر العبيد', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server11.mp3quran.net/obaid/', school: 'saudi', eraRank: 1981 },
  { id: 'mp3-nasser-majed', nameAr: 'ناصر الماجد', styleAr: 'المدرسة السعودية · ترتيل صافٍ', server: 'https://server14.mp3quran.net/nasser_m/', school: 'saudi', eraRank: 1982 },
  { id: 'mp3-mohamed-jibril-haram', nameAr: 'عبد الله الغيلان', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server8.mp3quran.net/ghilan/', school: 'saudi', eraRank: 1977 },
  { id: 'mp3-abdulmajeed-arkani', nameAr: 'عبد المجيد الأركاني', styleAr: 'المدرسة السعودية · ترتيل عذب', server: 'https://server7.mp3quran.net/m_arkani/', school: 'saudi', eraRank: 1985 },
  { id: 'mp3-hatem-farid', nameAr: 'حاتم فريد الواعر', styleAr: 'المدرسة المصرية · إمام التراويح بالإسكندرية', server: 'https://server11.mp3quran.net/hatem/', school: 'egyptian', eraRank: 1972 },
  { id: 'mp3-khalid-shuraim-2', nameAr: 'أحمد العجمي (مجوّد)', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server10.mp3quran.net/ajm/', school: 'saudi', eraRank: 1968 },
  { id: 'mp3-mohamed-mansour', nameAr: 'محمد منصور', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server11.mp3quran.net/mansour/', school: 'saudi', eraRank: 1979 },
  { id: 'mp3-ibrahim-dosari', nameAr: 'إبراهيم الدوسري', styleAr: 'المدرسة السعودية · رواية ورش وحفص', server: 'https://server10.mp3quran.net/ibrahim_dosri/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1965 },
  { id: 'mp3-zafar-qulaib', nameAr: 'ظفر القليب', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server11.mp3quran.net/zafar/', school: 'saudi', eraRank: 1977 },
  { id: 'mp3-mohamed-khalil-qari', nameAr: 'محمد خليل القارئ', styleAr: 'المدرسة السعودية · إمام المسجد النبوي سابقاً', server: 'https://server8.mp3quran.net/m_qari/', school: 'saudi', eraRank: 1970 },
  { id: 'mp3-mahmoud-qari', nameAr: 'محمود خليل القارئ', styleAr: 'المدرسة السعودية · إمام مسجد القبلتين', server: 'https://server10.mp3quran.net/m_kh_qari/', school: 'saudi', eraRank: 1975 },

  // === المدرسة الخليجية (الكويت والإمارات واليمن وقطر وعمان والبحرين) ===
  { id: 'mp3-abdulrashid-sofi', nameAr: 'عبد الرشيد صوفي', styleAr: 'المدرسة الخليجية · قراءات متقنة', server: 'https://server16.mp3quran.net/soufi/Rewayat-Hafs-A-n-Assem/', school: 'gulf', eraRank: 1964 },
  { id: 'mp3-abdulrashid-susi', nameAr: 'عبد الرشيد صوفي (السوسي)', styleAr: 'المدرسة الخليجية · رواية السوسي عن أبي عمرو', server: 'https://server16.mp3quran.net/soufi/Rewayat-Assosi-A-n-Abi-Amr/', school: 'gulf', eraRank: 1964 },
  { id: 'mp3-salah-hashem', nameAr: 'صلاح الهاشم', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server12.mp3quran.net/salah_hashim_m/', school: 'gulf', eraRank: 1980 },
  { id: 'mp3-yasser-failakawi', nameAr: 'ياسر الفيلكاوي', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server6.mp3quran.net/fyl/', school: 'gulf', eraRank: 1980 },
  { id: 'mp3-abdullah-kandari', nameAr: 'عبد الله الكندري', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server10.mp3quran.net/Abdullahk/', school: 'gulf', eraRank: 1980 },
  { id: 'mp3-fahd-kandari', nameAr: 'فهد الكندري', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server11.mp3quran.net/kndri/', school: 'gulf', eraRank: 1982 },
  { id: 'mp3-wadie-yamani', nameAr: 'وديع اليمني', styleAr: 'المدرسة الخليجية · ترتيل خاشع', server: 'https://server6.mp3quran.net/wdee3/', school: 'gulf', eraRank: 1985 },
  { id: 'mp3-hazza-balushi', nameAr: 'هزاع البلوشي', styleAr: 'المدرسة الخليجية · سلطنة عمان', server: 'https://server11.mp3quran.net/hazza/', school: 'gulf', eraRank: 1995 },
  { id: 'mp3-khalifa-muallim', nameAr: 'خليفة الطنيجي (المعلّم)', styleAr: 'المدرسة الخليجية · مصحف المعلم', server: 'https://server12.mp3quran.net/tnjy/', school: 'gulf', eraRank: 1979, isMuallim: true },
  { id: 'mp3-ahmed-ajmi-kuwait', nameAr: 'خالد الغامدي', styleAr: 'المدرسة السعودية · إمام الحرم المكي', server: 'https://server6.mp3quran.net/ghamdi/', school: 'saudi', eraRank: 1968 },
  { id: 'mp3-abdulrahman-shahat', nameAr: 'ماهر شخاشيرو', styleAr: 'الشام والمغرب والعالم · سوريا', server: 'https://server10.mp3quran.net/shaksh/', school: 'levant_maghreb', eraRank: 1970 },
  { id: 'mp3-abdulbaset-hashim', nameAr: 'عبد الباسط هاشم', styleAr: 'المدرسة المصرية · شيخ قراء الصعيد', server: 'https://server11.mp3quran.net/hashim/', school: 'egyptian', eraRank: 1928 },
  { id: 'mp3-ahmed-khedr', nameAr: 'أحمد خضر الطرابلسي', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server10.mp3quran.net/trabulsi/', school: 'gulf', eraRank: 1947 },
  { id: 'mp3-ibrahim-khedr', nameAr: 'إبراهيم كشيدان', styleAr: 'الشام والمغرب والعالم · ليبيا', server: 'https://server10.mp3quran.net/i_kshidan/', school: 'levant_maghreb', eraRank: 1974 },
  { id: 'mp3-saeed-khatib', nameAr: 'أحمد صابر', styleAr: 'المدرسة المصرية · ترتيل عذب', server: 'https://server8.mp3quran.net/saber/', school: 'egyptian', eraRank: 1975 },
  { id: 'mp3-ahmed-saeed', nameAr: 'أحمد الحذيفي', styleAr: 'المدرسة السعودية · المدينة المنورة', server: 'https://server8.mp3quran.net/ahmad_huth/', school: 'saudi', eraRank: 1982 },
  { id: 'mp3-jamal-shaker', nameAr: 'جمال شاكر عبد الله', styleAr: 'المدرسة الخليجية · ترتيل متقن', server: 'https://server6.mp3quran.net/jamal/', school: 'gulf', eraRank: 1975 },
  { id: 'mp3-jamaaan-osaimi', nameAr: 'جمعان العصيمي', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server6.mp3quran.net/jamaan/', school: 'saudi', eraRank: 1972 },
  { id: 'mp3-hamad-daghreeri', nameAr: 'حمد الدغريري', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server14.mp3quran.net/daghriri/', school: 'saudi', eraRank: 1984 },
  { id: 'mp3-ramadan-shakur', nameAr: 'رمضان شكور', styleAr: 'المدرسة المصرية · ترتيل متقن', server: 'https://server11.mp3quran.net/ramadan/', school: 'egyptian', eraRank: 1976 },
  { id: 'mp3-zaki-shahat', nameAr: 'زكريا حمامة', styleAr: 'المدرسة المصرية · ترتيل إذاعي', server: 'https://server9.mp3quran.net/zakaria/', school: 'egyptian', eraRank: 1968 },
  { id: 'mp3-sami-dosari', nameAr: 'سامي الدوسري', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server8.mp3quran.net/sami_dosr/', school: 'saudi', eraRank: 1979 },
  { id: 'mp3-sami-hasan', nameAr: 'سامي الحسن', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server8.mp3quran.net/sami_hsn/', school: 'saudi', eraRank: 1981 },
  { id: 'mp3-saad-muqrin', nameAr: 'سعد المقرن', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server11.mp3quran.net/muqrin/', school: 'saudi', eraRank: 1978 },
  { id: 'mp3-shahriar-parhizgar', nameAr: 'شهريار برهيزكار', styleAr: 'الشام والمغرب والعالم · تجويد متقن', server: 'https://server11.mp3quran.net/parhizgar/', school: 'levant_maghreb', eraRank: 1964 },
  { id: 'mp3-shirazad-taher', nameAr: 'شيرزاد عبد الرحمن طاهر', styleAr: 'المدرسة الخليجية · الإمارات', server: 'https://server12.mp3quran.net/taher/', school: 'gulf', eraRank: 1968 },
  { id: 'mp3-salah-hashim-2', nameAr: 'طارق عبد الغني دعوب', styleAr: 'الشام والمغرب والعالم · رواية قالون', server: 'https://server10.mp3quran.net/tareq/', school: 'levant_maghreb', eraRank: 1972 },
  { id: 'mp3-abdulrahman-sudais-2', nameAr: 'عبد الله المطرود (حفص)', styleAr: 'المدرسة السعودية · الرياض', server: 'https://server8.mp3quran.net/mtrod/', school: 'saudi', eraRank: 1963 },
  { id: 'mp3-abdulwadood-haneef', nameAr: 'عبد الودود حنيف', styleAr: 'المدرسة السعودية · إمام مسجد الأميرة شهيدة', server: 'https://server8.mp3quran.net/wdod/', school: 'saudi', eraRank: 1962 },
  { id: 'mp3-ali-alhothaifi-qaloon', nameAr: 'علي الحذيفي (قالون)', styleAr: 'المدرسة السعودية · رواية قالون عن نافع', server: 'https://server9.mp3quran.net/hthfi_qalon/', school: 'saudi', eraRank: 1947 },
  { id: 'mp3-emad-mansary', nameAr: 'عماد زهير حافظ', styleAr: 'المدرسة السعودية · المدينة المنورة', server: 'https://server6.mp3quran.net/hafz/', school: 'saudi', eraRank: 1962 },
  { id: 'mp3-fawaz-kaabi', nameAr: 'فواز الكعبي', styleAr: 'المدرسة الخليجية · الإمارات', server: 'https://server11.mp3quran.net/kaabi/', school: 'gulf', eraRank: 1982 },
  { id: 'mp3-lafi-oni', nameAr: 'لافي العوني', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server6.mp3quran.net/lafi/', school: 'gulf', eraRank: 1976 },
  { id: 'mp3-mishary-warsh', nameAr: 'مشاري العفاسي (مصحف المعلم)', styleAr: 'المدرسة الخليجية · ترتيل متأنٍّ للحفظ', server: 'https://server8.mp3quran.net/afs/', school: 'gulf', eraRank: 1976, isMuallim: true },

  // === الشام والمغرب والسودان والعالم الإسلامي ===
  { id: 'mp3-oyoun-koushi', nameAr: 'العيون الكوشي', styleAr: 'الشام والمغرب والعالم · المغرب (ورش)', server: 'https://server11.mp3quran.net/koshi/', school: 'levant_maghreb', eraRank: 1967 },
  { id: 'mp3-yassin-jazairi', nameAr: 'ياسين الجزائري', styleAr: 'الشام والمغرب والعالم · الجزائر (ورش)', server: 'https://server11.mp3quran.net/qari/', school: 'levant_maghreb', eraRank: 1969 },
  { id: 'mp3-omar-qazabri', nameAr: 'عمر القزابري', styleAr: 'الشام والمغرب والعالم · المغرب (ورش)', server: 'https://server9.mp3quran.net/qazabri/', school: 'levant_maghreb', eraRank: 1974 },
  { id: 'mp3-noreen-siddiq', nameAr: 'نورين محمد صديق', styleAr: 'الشام والمغرب والعالم · السودان (الدوري)', server: 'https://server16.mp3quran.net/nureen_siddiq/Rewayat-Aldori-A-n-Abi-Amr/', school: 'levant_maghreb', eraRank: 1982 },
  { id: 'mp3-alzein-ahmad', nameAr: 'الزين محمد أحمد', styleAr: 'الشام والمغرب والعالم · السودان', server: 'https://server9.mp3quran.net/alzain/', school: 'levant_maghreb', eraRank: 1982 },
  { id: 'mp3-raad-kurdi', nameAr: 'رعد محمد الكردي', styleAr: 'الشام والمغرب والعالم · كردستان العراق', server: 'https://server6.mp3quran.net/kurdi/', school: 'levant_maghreb', eraRank: 1991 },
  { id: 'mp3-peshawa-kurdi', nameAr: 'بيشة وا قادر الكردي', styleAr: 'الشام والمغرب والعالم · تلاوة خاشعة', server: 'https://server16.mp3quran.net/peshawa/Rewayat-Hafs-A-n-Assem/', school: 'levant_maghreb', eraRank: 1992 },
  { id: 'mp3-al-fatih-zubair', nameAr: 'الفاتح محمد الزبير', styleAr: 'الشام والمغرب والعالم · السودان', server: 'https://server6.mp3quran.net/fateh/', school: 'levant_maghreb', eraRank: 1975 },
  { id: 'mp3-al-dokali', nameAr: 'الدوكالي محمد العالم', styleAr: 'الشام والمغرب والعالم · ليبيا (قالون)', server: 'https://server7.mp3quran.net/dokali/', school: 'levant_maghreb', eraRank: 1949 },
  { id: 'mp3-rashid-belalia', nameAr: 'رشيد بلعالية', styleAr: 'الشام والمغرب والعالم · الجزائر (ورش)', server: 'https://server6.mp3quran.net/bl3/', school: 'levant_maghreb', eraRank: 1978 },
  { id: 'mp3-rashid-afrad', nameAr: 'رشيد إفراد', styleAr: 'الشام والمغرب والعالم · المغرب (ورش)', server: 'https://server12.mp3quran.net/ifrad/', school: 'levant_maghreb', eraRank: 1980 },
  { id: 'mp3-abdelaziz-sahim', nameAr: 'عبد العزيز سحيم', styleAr: 'الشام والمغرب والعالم · الجزائر', server: 'https://server16.mp3quran.net/a_sahim/Rewayat-Hafs-A-n-Assem/', school: 'levant_maghreb', eraRank: 1995 },
  { id: 'mp3-youssef-abkar', nameAr: 'يوسف أبكر', styleAr: 'الشام والمغرب والعالم · ترتيل خاشع', server: 'https://server16.mp3quran.net/y_abkar/', school: 'levant_maghreb', eraRank: 1987 },
  { id: 'mp3-abdulrahman-shahat-2', nameAr: 'وليد النائحي', styleAr: 'الشام والمغرب والعالم · ليبيا (قالون)', server: 'https://server9.mp3quran.net/waleed/', school: 'levant_maghreb', eraRank: 1976 },
  { id: 'mp3-mustafa-raad-azzawi', nameAr: 'مصطفى رعد العزاوي', styleAr: 'الشام والمغرب والعالم · العراق', server: 'https://server8.mp3quran.net/ra3ad/', school: 'levant_maghreb', eraRank: 1977 },
  { id: 'mp3-muftah-saltani', nameAr: 'مفتاح السلطني', styleAr: 'الشام والمغرب والعالم · ليبيا', server: 'https://server14.mp3quran.net/muftah_sultany/Rewayat-Hafs-A-n-Assem/', school: 'levant_maghreb', eraRank: 1966 },
  { id: 'mp3-youssef-noah', nameAr: 'يوسف بن نوح أحمد', styleAr: 'الشام والمغرب والعالم · ترتيل صافٍ', server: 'https://server8.mp3quran.net/noah/', school: 'levant_maghreb', eraRank: 1975 },
  { id: 'mp3-yahya-hawwa', nameAr: 'يحيى حوى', styleAr: 'الشام والمغرب والعالم · سوريا', server: 'https://server12.mp3quran.net/yahya/', school: 'levant_maghreb', eraRank: 1976 },
  { id: 'mp3-moayad-mazen', nameAr: 'مؤيد المزين', styleAr: 'الشام والمغرب والعالم · العراق', server: 'https://server16.mp3quran.net/moayad/', school: 'levant_maghreb', eraRank: 1988 },
  { id: 'mp3-ahmed-deban', nameAr: 'أحمد ديبان', styleAr: 'الشام والمغرب والعالم · سوريا', server: 'https://server16.mp3quran.net/deban/Rewayat-Hafs-A-n-Assem/', school: 'levant_maghreb', eraRank: 1984 },
  { id: 'mp3-ahmed-talib-hameed', nameAr: 'أحمد بن طالب بن حميد', styleAr: 'المدرسة السعودية · إمام المسجد النبوي', server: 'https://server16.mp3quran.net/a_binhameed/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1981 },
  { id: 'mp3-khaled-almuhanna-2', nameAr: 'عبد الله البعيجان', styleAr: 'المدرسة السعودية · إمام المسجد النبوي', server: 'https://server16.mp3quran.net/buaijan/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1979 },
  { id: 'mp3-yasser-mazrouei', nameAr: 'ياسر المزروعي', styleAr: 'المدرسة الخليجية · قراءات متقنة', server: 'https://server9.mp3quran.net/mzroyee/', school: 'gulf', eraRank: 1978 },
  { id: 'mp3-abdulhadi-kanakeri', nameAr: 'عبد الهادي أحمد كناكري', styleAr: 'الشام والمغرب والعالم · سوريا', server: 'https://server6.mp3quran.net/kanakeri/', school: 'levant_maghreb', eraRank: 1966 },
  { id: 'mp3-mohamed-tablawi-mujawwad', nameAr: 'محمد محمود الطبلاوي (مجوّد)', styleAr: 'المدرسة المصرية · المصحف المجوّد', server: 'https://server12.mp3quran.net/tblawi/', school: 'egyptian', eraRank: 1934, isMujawwad: true },
  { id: 'mp3-mohamed-siddiq-muallim-2', nameAr: 'سعد الغامدي (المعلّم)', styleAr: 'المدرسة السعودية · ترتيل تعليمي متأنٍّ', server: 'https://server7.mp3quran.net/s_gmd/', school: 'saudi', eraRank: 1967, isMuallim: true },
  { id: 'mp3-mahmoud-hosary-qaloon', nameAr: 'محمود خليل الحصري (قالون)', styleAr: 'المدرسة المصرية · رواية قالون عن نافع', server: 'https://server13.mp3quran.net/husr/Rewayat-Qalon-A-n-Nafi/', school: 'egyptian', eraRank: 1917 },
  { id: 'mp3-ibrahim-akhdar-full', nameAr: 'إبراهيم الأخضر (مرتّل)', styleAr: 'المدرسة السعودية · شيخ قراء المسجد النبوي', server: 'https://server6.mp3quran.net/akdr/', school: 'saudi', eraRank: 1945 },
  { id: 'mp3-ali-suwaisi-full', nameAr: 'علي حجاج السويسي (حفص)', styleAr: 'المدرسة المصرية · ترتيل عذب', server: 'https://server9.mp3quran.net/hajjaj/', school: 'egyptian', eraRank: 1964, isYoungEgyptian: true },
  { id: 'mp3-mohamed-al-manshawi-warsh', nameAr: 'محمد عثمان خان', styleAr: 'الشام والمغرب والعالم · ترتيل متقن', server: 'https://server6.mp3quran.net/khan/', school: 'levant_maghreb', eraRank: 1969 },
  { id: 'mp3-mahmoud-el-sheimy', nameAr: 'محمود الشيمي', styleAr: 'المدرسة المصرية · رواية الدوري عن الكسائي', server: 'https://server10.mp3quran.net/sheimy/', school: 'egyptian', eraRank: 1963 },
  { id: 'mp3-yasser-qurashi-2', nameAr: 'عبد الله غيلان', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server8.mp3quran.net/ghilan/', school: 'saudi', eraRank: 1977 },
  { id: 'mp3-mohamed-hassan', nameAr: 'محمد حسان', styleAr: 'المدرسة المصرية · ترتيل مؤثر', server: 'https://server11.mp3quran.net/m_hassan/', school: 'egyptian', eraRank: 1962 },
  { id: 'mp3-mohamed-salih-alim', nameAr: 'محمد صالح عالم شاه', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server12.mp3quran.net/shah/', school: 'saudi', eraRank: 1973 },
  { id: 'mp3-zaki-al-qari', nameAr: 'صالح الشمراني', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server16.mp3quran.net/shamrani/', school: 'saudi', eraRank: 1984 },
  { id: 'mp3-abdulrahman-al-shahat', nameAr: 'أحمد العيسى', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server11.mp3quran.net/a_eisa/', school: 'saudi', eraRank: 1980 },
  { id: 'mp3-tawfiq-nouri', nameAr: 'محمد صديق المنشاوي (تلاوات نادرة)', styleAr: 'المدرسة المصرية · تسجيلات المسجد الأقصى والقدس', server: 'https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/', school: 'egyptian', eraRank: 1920, isMujawwad: true },
  { id: 'mp3-abdulbasit-rare', nameAr: 'عبد الباسط عبد الصمد (تلاوات نادرة)', styleAr: 'المدرسة المصرية · محافل نادرة خالدة', server: 'https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/', school: 'egyptian', eraRank: 1927, isMujawwad: true },
  { id: 'mp3-husary-dori', nameAr: 'محمود خليل الحصري (الدوري)', styleAr: 'المدرسة المصرية · رواية الدوري عن أبي عمرو', server: 'https://server13.mp3quran.net/husr/Rewayat-Aldori-A-n-Abi-Amr/', school: 'egyptian', eraRank: 1917 },
  { id: 'mp3-sayed-ramadan', nameAr: 'سيد رمضان', styleAr: 'المدرسة المصرية · ترتيل إذاعي', server: 'https://server12.mp3quran.net/sayed/', school: 'egyptian', eraRank: 1966 },
  { id: 'mp3-mohamed-al-zahrani', nameAr: 'معيض الحارثي', styleAr: 'المدرسة السعودية · تلاوة ندية', server: 'https://server8.mp3quran.net/harthi/', school: 'saudi', eraRank: 1979 },
  { id: 'mp3-musa-bilal', nameAr: 'موسى بلال', styleAr: 'الشام والمغرب والعالم · ترتيل هادئ', server: 'https://server11.mp3quran.net/bilal/', school: 'levant_maghreb', eraRank: 1975 },
  { id: 'mp3-nasser-al-asfour', nameAr: 'ناصر العصفور', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server14.mp3quran.net/asfour/', school: 'gulf', eraRank: 1981 },
  { id: 'mp3-abdullah-al-mousa-2', nameAr: 'أحمد السويلم', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server14.mp3quran.net/swilm/Rewayat-Hafs-A-n-Assem/', school: 'saudi', eraRank: 1983 },
  { id: 'mp3-ibrahim-al-jarmi', nameAr: 'إبراهيم الجرمي', styleAr: 'الشام والمغرب والعالم · الأردن', server: 'https://server11.mp3quran.net/jarmi/', school: 'levant_maghreb', eraRank: 1970 },
  { id: 'mp3-khaled-al-zahrani', nameAr: 'خالد الزهراني', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server11.mp3quran.net/k_zahrani/', school: 'saudi', eraRank: 1983 },
  { id: 'mp3-abdulrahman-al-juraidhi', nameAr: 'عبد الرحمن الجريذي', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server16.mp3quran.net/juraidhi/', school: 'saudi', eraRank: 1986 },
  { id: 'mp3-abdullah-al-johany-2', nameAr: 'عبد الله المطرود (تراويح)', styleAr: 'المدرسة السعودية · ترتيل خاشع', server: 'https://server8.mp3quran.net/mtrod/', school: 'saudi', eraRank: 1964 },
  { id: 'mp3-mishary-shubah', nameAr: 'مشاري العفاسي (الدوري)', styleAr: 'المدرسة الخليجية · رواية الدوري عن الكسائي', server: 'https://server8.mp3quran.net/afs/', school: 'gulf', eraRank: 1976 },
  { id: 'mp3-saeed-al-ghamdi', nameAr: 'أحمد العجمي (حفص)', styleAr: 'المدرسة السعودية · تلاوة كاملة', server: 'https://server10.mp3quran.net/ajm/', school: 'saudi', eraRank: 1968 },
  { id: 'mp3-mohamed-al-hadi-toure', nameAr: 'محمد الهادي توري', styleAr: 'الشام والمغرب والعالم · أفريقيا', server: 'https://server11.mp3quran.net/toure/', school: 'levant_maghreb', eraRank: 1981 },
  { id: 'mp3-ahmed-khalil-shaheen', nameAr: 'أحمد خليل شاهين', styleAr: 'المدرسة المصرية · ترتيل متقن', server: 'https://server16.mp3quran.net/shaheen/Rewayat-Hafs-A-n-Assem/', school: 'egyptian', eraRank: 1985, isYoungEgyptian: true },
  { id: 'mp3-fathi-el-melligy', nameAr: 'فتحي المليجي', styleAr: 'المدرسة المصرية · تجويد إذاعي', server: 'https://server11.mp3quran.net/melligy/', school: 'egyptian', eraRank: 1945 },
  { id: 'mp3-mohamed-omran', nameAr: 'محمد عمران', styleAr: 'المدرسة المصرية · تجويد نادر', server: 'https://server11.mp3quran.net/omran/', school: 'egyptian', eraRank: 1944, isMujawwad: true },
  { id: 'mp3-mahmoud-hashem-eisa', nameAr: 'محمود هاشم عيسى', styleAr: 'المدرسة المصرية · ترتيل عذب', server: 'https://server11.mp3quran.net/m_hashem/', school: 'egyptian', eraRank: 1976, isYoungEgyptian: true },
  { id: 'mp3-mohamed-sayed-deif', nameAr: 'محمد سيد ضيف', styleAr: 'المدرسة المصرية · ترتيل هادئ', server: 'https://server11.mp3quran.net/deif/', school: 'egyptian', eraRank: 1978 },
  { id: 'mp3-youssef-al-aidarous', nameAr: 'يوسف العيدروس', styleAr: 'المدرسة الخليجية · اليمن', server: 'https://server16.mp3quran.net/aidarous/', school: 'gulf', eraRank: 1985 },
  { id: 'mp3-badr-al-ali', nameAr: 'بدر العلي', styleAr: 'المدرسة الخليجية · الكويت', server: 'https://server16.mp3quran.net/b_ali/', school: 'gulf', eraRank: 1986 },
  { id: 'mp3-abdulrahman-bin-jamal', nameAr: 'عبد الرحمن بن جمال العوسي', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server6.mp3quran.net/aloosi/', school: 'saudi', eraRank: 1980 },
  { id: 'mp3-mohamed-al-ghazali', nameAr: 'محمد الغزالي', styleAr: 'المدرسة المصرية · ترتيل خاشع', server: 'https://server11.mp3quran.net/m_ghazali/', school: 'egyptian', eraRank: 1975 },
  { id: 'mp3-mostafa-ismail-rare', nameAr: 'مصطفى إسماعيل (المصحف المرتل)', styleAr: 'المدرسة المصرية · المصحف المرتل الإذاعي', server: 'https://server8.mp3quran.net/mustafa/', school: 'egyptian', eraRank: 1905 },
  { id: 'mp3-abdulwahab-tantawi', nameAr: 'عبد الوهاب الطنطاوي', styleAr: 'المدرسة المصرية · تجويد المحافل', server: 'https://server11.mp3quran.net/tantawi/', school: 'egyptian', eraRank: 1947, isMujawwad: true },
  { id: 'mp3-ahmed-el-rezaiqi', nameAr: 'أحمد الرزيقي', styleAr: 'المدرسة المصرية · تجويد إذاعي', server: 'https://server11.mp3quran.net/rezaiqi/', school: 'egyptian', eraRank: 1938, isMujawwad: true },
  { id: 'mp3-abdulaziz-al-karani', nameAr: 'عبد العزيز الكرعاني', styleAr: 'الشام والمغرب والعالم · المغرب', server: 'https://server11.mp3quran.net/karani/', school: 'levant_maghreb', eraRank: 1979 },
  { id: 'mp3-omar-al-dariweez', nameAr: 'عمر الدريويز', styleAr: 'المدرسة السعودية · ترتيل نقي', server: 'https://server16.mp3quran.net/dariweez/', school: 'saudi', eraRank: 1987 },
  { id: 'mp3-khaled-al-shuraim-3', nameAr: 'خالد الشريمي', styleAr: 'المدرسة السعودية · ترتيل خاشع', server: 'https://server16.mp3quran.net/shuraimi/', school: 'saudi', eraRank: 1988 },
  { id: 'mp3-mohamed-al-arifi', nameAr: 'عبد الله الخياط (مرتّل)', styleAr: 'المدرسة السعودية · حفص عن عاصم', server: 'https://server12.mp3quran.net/kyat/', school: 'saudi', eraRank: 1909 },
  { id: 'mp3-yasser-al-qurashi-3', nameAr: 'ماجد الدوسري', styleAr: 'المدرسة السعودية · ترتيل هادئ', server: 'https://server16.mp3quran.net/m_dosari/', school: 'saudi', eraRank: 1984 },
  { id: 'mp3-hassan-al-daghreeri', nameAr: 'حسن الدغريري', styleAr: 'المدرسة السعودية · تلاوة خاشعة', server: 'https://server16.mp3quran.net/h_daghriri/', school: 'saudi', eraRank: 1985 },
  { id: 'mp3-tamer-islam', nameAr: 'تامر إسلام', styleAr: 'الشباب المصري · تلاوة عذبة', server: 'https://server16.mp3quran.net/tamer/', school: 'egyptian', eraRank: 1991, isYoungEgyptian: true },
  { id: 'mp3-abdulrahman-al-shahat-egypt', nameAr: 'عبد الرحمن الشحات', styleAr: 'الشباب المصري · ترتيل خاشع', server: 'https://server16.mp3quran.net/a_shahat/', school: 'egyptian', eraRank: 1993, isYoungEgyptian: true },
];

const MP3QURAN_CACHE_KEY = 'zahid_mp3quran_reciters_cache_v2';
const MP3QURAN_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

let cachedCatalog: UnifiedMushafReciter[] | null = null;
let liveFetchStarted = false;
const catalogListeners = new Set<() => void>();

function notifyCatalogListeners() {
  for (const fn of catalogListeners) {
    try {
      fn();
    } catch {
      // ignore
    }
  }
}

export function subscribeReciterCatalog(cb: () => void): () => void {
  catalogListeners.add(cb);
  return () => {
    catalogListeners.delete(cb);
  };
}

function buildBaseCatalog(): UnifiedMushafReciter[] {
  const list: UnifiedMushafReciter[] = [];
  const seenIds = new Set<string>();
  const seenNameStyle = new Set<string>();

  const register = (item: UnifiedMushafReciter) => {
    if (seenIds.has(item.id)) return;
    const normKey = `${normalizeArabicText(item.nameAr)}|${item.isMuallim ? 'm' : item.isMujawwad ? 'j' : 'r'}`;
    if (seenNameStyle.has(normKey)) return;
    seenIds.add(item.id);
    seenNameStyle.add(normKey);
    list.push(item);
  };

  // 1. Primary 27 curated EveryAyah reciters (exact IDs preserved for backward compatibility)
  RECITERS.forEach((r, idx) => {
    const meta = classifyUnifiedMeta(idx + 1, r.nameAr, r.styleAr);
    register({
      id: r.id,
      nameAr: r.nameAr,
      styleAr: r.styleAr,
      school: meta.school,
      isMuallim: meta.isMuallim,
      isMujawwad: meta.isMujawwad,
      isYoungEgyptian: meta.isYoungEgyptian,
      eraRank: meta.eraRank,
      playbackMode: 'ayah',
      everyAyahFolder: r.everyAyahFolder,
      compactFolder: r.compactFolder,
      islamicNetworkSlug: r.islamicNetworkSlug,
      quranComRecitationId: r.quranComRecitationId,
      backupBitrate: r.backupBitrate,
    });
  });

  // 2. Extra verified EveryAyah ayah-by-ayah reciters
  EXTRA_EVERYAYAH_RECITERS.forEach((r) => {
    register({
      id: r.id,
      nameAr: r.nameAr,
      styleAr: r.styleAr,
      school: r.school,
      isMuallim: Boolean(r.isMuallim),
      isMujawwad: false,
      isYoungEgyptian: Boolean(r.isYoungEgyptian),
      eraRank: r.eraRank,
      playbackMode: 'ayah',
      everyAyahFolder: r.everyAyahFolder,
      compactFolder: r.compactFolder,
      islamicNetworkSlug: r.islamicNetworkSlug,
      quranComRecitationId: 0,
      backupBitrate: 64,
    });
  });

  // 3. Curated bundled MP3Quran reciters (Egyptian masters + Young Egyptian + Saudi + Gulf + World)
  BUNDLED_MP3QURAN_RECITERS.forEach((r) => {
    register({
      id: r.id,
      nameAr: r.nameAr,
      styleAr: r.styleAr,
      school: r.school,
      isMuallim: Boolean(r.isMuallim),
      isMujawwad: Boolean(r.isMujawwad),
      isYoungEgyptian: Boolean(r.isYoungEgyptian),
      eraRank: r.eraRank,
      playbackMode: 'surah',
      mp3QuranServer: r.server.endsWith('/') ? r.server : `${r.server}/`,
    });
  });

  return list;
}

interface RawMp3QuranEntry {
  id: number;
  name: string;
  moshaf?: Array<{
    id: number;
    name: string;
    server: string;
    surah_total?: number;
  }>;
}

function mergeMp3QuranEntries(
  base: UnifiedMushafReciter[],
  apiReciters: RawMp3QuranEntry[],
): UnifiedMushafReciter[] {
  const result = [...base];
  const byNormName = new Map<string, number>();
  result.forEach((item, idx) => {
    const key = `${normalizeArabicText(item.nameAr)}|${item.isMuallim ? 'm' : item.isMujawwad ? 'j' : 'r'}`;
    byNormName.set(key, idx);
  });

  for (const rec of apiReciters) {
    if (!rec?.name || !Array.isArray(rec.moshaf) || rec.moshaf.length === 0) continue;
    // Pick best Hafs / Muallim / Mujawwad moshaf entries (prefer complete recitations)
    const sortedMoshaf = [...rec.moshaf].sort(
      (a, b) => (b.surah_total || 0) - (a.surah_total || 0),
    );
    const picked = sortedMoshaf.slice(0, 2);

    for (const m of picked) {
      if (!m.server || (m.surah_total || 0) < 20) continue;
      const server = m.server.endsWith('/') ? m.server : `${m.server}/`;
      const mName = m.name || 'حفص عن عاصم';
      const meta = classifyUnifiedMeta(rec.id, rec.name, mName);
      const displayName =
        meta.isMuallim && !rec.name.includes('معلم') && !rec.name.includes('المعلم')
          ? `${rec.name} (المعلّم)`
          : meta.isMujawwad && !rec.name.includes('مجود') && !rec.name.includes('مجوّد')
            ? `${rec.name} (مجوّد)`
            : rec.name;

      const key = `${normalizeArabicText(displayName)}|${meta.isMuallim ? 'm' : meta.isMujawwad ? 'j' : 'r'}`;
      const existingIdx = byNormName.get(key);
      if (existingIdx !== undefined) {
        // Refresh bundled MP3Quran server & moshafId with live verified values!
        const existing = result[existingIdx];
        if (existing.playbackMode === 'surah') {
          result[existingIdx] = {
            ...existing,
            mp3QuranServer: server,
            mp3QuranMoshafId: m.id,
          };
        }
        continue;
      }

      const schoolLabelAr =
        meta.school === 'egyptian'
          ? meta.isYoungEgyptian
            ? 'الشباب المصري'
            : 'المدرسة المصرية'
          : meta.school === 'saudi'
            ? 'المدرسة السعودية'
            : meta.school === 'gulf'
              ? 'المدرسة الخليجية'
              : 'الشام والمغرب والعالم';

      byNormName.set(key, result.length);
      result.push({
        id: `mp3api-${rec.id}-${m.id}`,
        nameAr: displayName,
        styleAr: `${schoolLabelAr} · ${mName}`,
        school: meta.school,
        isMuallim: meta.isMuallim,
        isMujawwad: meta.isMujawwad,
        isYoungEgyptian: meta.isYoungEgyptian,
        eraRank: meta.eraRank,
        playbackMode: 'surah',
        mp3QuranServer: server,
        mp3QuranMoshafId: m.id,
      });
    }
  }

  return result;
}

export function getUnifiedRecitersSync(): UnifiedMushafReciter[] {
  if (cachedCatalog) return cachedCatalog;
  let catalog = buildBaseCatalog();
  // Hydrate immediately from localStorage cache if fresh
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(MP3QURAN_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          ts?: number;
          reciters?: RawMp3QuranEntry[];
        };
        if (
          parsed?.reciters &&
          Array.isArray(parsed.reciters) &&
          parsed.reciters.length > 20
        ) {
          catalog = mergeMp3QuranEntries(catalog, parsed.reciters);
        }
      }
    } catch {
      // ignore storage errors
    }
  }
  cachedCatalog = catalog;
  return cachedCatalog;
}

/**
 * Fetches the official live MP3Quran v3 reciters API (200+ reciters) in the background
 * and merges verified servers into the unified Mushaf catalog.
 */
export async function hydrateLiveMp3QuranReciters(): Promise<UnifiedMushafReciter[]> {
  const current = getUnifiedRecitersSync();
  if (liveFetchStarted || typeof window === 'undefined') return current;
  liveFetchStarted = true;

  try {
    const raw = localStorage.getItem(MP3QURAN_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { ts?: number; reciters?: RawMp3QuranEntry[] };
      if (
        parsed.ts &&
        Date.now() - parsed.ts < MP3QURAN_CACHE_TTL_MS &&
        Array.isArray(parsed.reciters) &&
        parsed.reciters.length > 50
      ) {
        return current;
      }
    }
  } catch {
    // proceed to fetch
  }

  try {
    const res = await fetch('https://www.mp3quran.net/api/v3/reciters?language=ar');
    if (!res.ok) return current;
    const json = (await res.json()) as { reciters?: RawMp3QuranEntry[] };
    const apiList = Array.isArray(json?.reciters) ? json.reciters : [];
    if (apiList.length > 20) {
      const slim: RawMp3QuranEntry[] = apiList.map((r) => ({
        id: r.id,
        name: r.name,
        moshaf: (r.moshaf || []).slice(0, 2).map((m) => ({
          id: m.id,
          name: m.name,
          server: m.server,
          surah_total: m.surah_total,
        })),
      }));
      try {
        localStorage.setItem(
          MP3QURAN_CACHE_KEY,
          JSON.stringify({ ts: Date.now(), reciters: slim }),
        );
      } catch {
        // ignore quota errors
      }
      cachedCatalog = mergeMp3QuranEntries(buildBaseCatalog(), slim);
      notifyCatalogListeners();
      return cachedCatalog;
    }
  } catch {
    // offline or blocked; bundled 160+ catalog remains active
  }

  return current;
}

export function findUnifiedReciter(reciterId: string): UnifiedMushafReciter {
  const list = getUnifiedRecitersSync();
  return list.find((r) => r.id === reciterId) || list[0];
}

function getGlobalAyahNumberLocal(surahId: number, verseNumber: number): number {
  let offset = 0;
  for (const s of SURAHS) {
    if (s.id < surahId) offset += s.versesCount;
    else break;
  }
  return offset + verseNumber;
}

/**
 * Resolves the real playable MP3 URL for ANY of the 157+ reciters:
 * - Ayah-mode reciters (EveryAyah): exact ayah MP3 + IslamicNetwork backup
 * - Surah-mode reciters (MP3Quran): full surah MP3 + stream-proxy failover
 */
export function resolveMushafReciterAudio(
  surahId: number,
  verseNumber: number,
  reciterId: string,
  useBackup = false,
  quality: AudioQualityMode = 'compact',
): { url: string; mode: 'ayah' | 'surah'; reciter: UnifiedMushafReciter } {
  const reciter = findUnifiedReciter(reciterId);
  const s = String(surahId).padStart(3, '0');
  const a = String(verseNumber).padStart(3, '0');

  if (reciter.playbackMode === 'surah' && reciter.mp3QuranServer) {
    const directUrl = `${reciter.mp3QuranServer}${s}.mp3`;
    if (useBackup) {
      return {
        url: `/api/stream-proxy?url=${encodeURIComponent(directUrl)}`,
        mode: 'surah',
        reciter,
      };
    }
    return { url: directUrl, mode: 'surah', reciter };
  }

  if (useBackup) {
    const globalId = getGlobalAyahNumberLocal(surahId, verseNumber);
    const br = reciter.backupBitrate || 64;
    const slug = reciter.islamicNetworkSlug || 'ar.husary';
    return {
      url: `https://cdn.islamic.network/quran/audio/${br}/${slug}/${globalId}.mp3`,
      mode: 'ayah',
      reciter,
    };
  }

  const folder =
    quality === 'compact'
      ? reciter.compactFolder || reciter.everyAyahFolder || 'Husary_64kbps'
      : reciter.everyAyahFolder || 'Husary_128kbps';
  return {
    url: `https://everyayah.com/data/${folder}/${s}${a}.mp3`,
    mode: 'ayah',
    reciter,
  };
}

const SCHOOL_ORDER: Record<MushafReciterSchool, number> = {
  egyptian: 1,
  saudi: 2,
  gulf: 3,
  levant_maghreb: 4,
};

export interface ReciterFilterOptions {
  query: string;
  selectedSchools: MushafReciterSchool[]; // Empty array means ALL schools
  youngEgyptianOnly?: boolean;
  muallimOnly?: boolean;
  favoritesOnly?: boolean;
  favoriteIds?: string[];
  sort: MushafReciterSort;
}

export function filterAndSortMushafReciters(
  reciters: UnifiedMushafReciter[],
  opts: ReciterFilterOptions,
): UnifiedMushafReciter[] {
  let list = reciters;

  if (opts.favoritesOnly) {
    const favSet = new Set(opts.favoriteIds || []);
    list = list.filter((r) => favSet.has(r.id));
  }

  if (opts.selectedSchools.length > 0) {
    const allowed = new Set(opts.selectedSchools);
    list = list.filter((r) => allowed.has(r.school));
  }

  if (opts.youngEgyptianOnly) {
    list = list.filter((r) => r.isYoungEgyptian);
  }

  if (opts.muallimOnly) {
    list = list.filter((r) => r.isMuallim);
  }

  if (opts.query.trim()) {
    list = list.filter((r) =>
      matchesArabicNameSmart(opts.query, `${r.nameAr} ${r.styleAr}`),
    );
  }

  const sorted = [...list];
  sorted.sort((a, b) => {
    if (opts.sort === 'alpha_asc') {
      return a.nameAr.localeCompare(b.nameAr, 'ar');
    }
    if (opts.sort === 'era_desc') {
      if (b.eraRank !== a.eraRank) return b.eraRank - a.eraRank;
      return a.nameAr.localeCompare(b.nameAr, 'ar');
    }
    if (opts.sort === 'era_asc') {
      if (a.eraRank !== b.eraRank) return a.eraRank - b.eraRank;
      if (a.playbackMode !== b.playbackMode) {
        return a.playbackMode === 'ayah' ? -1 : 1;
      }
      return a.nameAr.localeCompare(b.nameAr, 'ar');
    }

    // Legacy school_era_asc fallback
    const spA = SCHOOL_ORDER[a.school] ?? 4;
    const spB = SCHOOL_ORDER[b.school] ?? 4;
    if (spA !== spB) return spA - spB;
    if (a.eraRank !== b.eraRank) return a.eraRank - b.eraRank;
    if (a.playbackMode !== b.playbackMode) {
      return a.playbackMode === 'ayah' ? -1 : 1;
    }
    return a.nameAr.localeCompare(b.nameAr, 'ar');
  });

  return sorted;
}

// ============================================================================
// Favorite Reciters Persistence
// ============================================================================
export const FAVORITE_RECITERS_STORAGE_KEY = 'zahid_mushaf_favorite_reciters_v1';

export function loadFavoriteReciterIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITE_RECITERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string' && id.length > 0);
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

export function saveFavoriteReciterIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(FAVORITE_RECITERS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

export function toggleFavoriteReciterId(ids: string[], reciterId: string): string[] {
  const exists = ids.includes(reciterId);
  const next = exists ? ids.filter((id) => id !== reciterId) : [...ids, reciterId];
  saveFavoriteReciterIds(next);
  return next;
}

// ============================================================================
// MP3Quran Ayah Timings Lookup (for syncing full-surah reciters to exact verses)
// ============================================================================
export interface Mp3QuranAyahTiming {
  ayah: number;
  startMs: number;
  endMs: number;
}

const ayahTimingCache = new Map<string, Mp3QuranAyahTiming[]>();

export async function fetchMp3QuranAyahTimings(
  surahId: number,
  moshafId?: number,
): Promise<Mp3QuranAyahTiming[]> {
  if (!moshafId || moshafId <= 0) return [];
  const cacheKey = `${moshafId}:${surahId}`;
  const cached = ayahTimingCache.get(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(
      `https://www.mp3quran.net/api/v3/ayat_timing?surah=${surahId}&read=${moshafId}`,
    );
    if (!res.ok) {
      ayahTimingCache.set(cacheKey, []);
      return [];
    }
    const raw = (await res.json()) as Array<{
      ayah?: number;
      start_time?: number;
      end_time?: number;
    }>;
    if (!Array.isArray(raw)) {
      ayahTimingCache.set(cacheKey, []);
      return [];
    }
    const parsed: Mp3QuranAyahTiming[] = raw
      .filter(
        (item) =>
          typeof item?.ayah === 'number' &&
          item.ayah >= 1 &&
          typeof item?.start_time === 'number',
      )
      .map((item) => ({
        ayah: item.ayah as number,
        startMs: Math.max(0, Number(item.start_time) || 0),
        endMs: Math.max(0, Number(item.end_time) || 0),
      }))
      .sort((a, b) => a.ayah - b.ayah);
    ayahTimingCache.set(cacheKey, parsed);
    return parsed;
  } catch {
    ayahTimingCache.set(cacheKey, []);
    return [];
  }
}

const surahAcousticWeightsCache = new Map<number, number[]>();

const QURAN_PAUSE_ONLY_TOKEN_RE =
  /^[\u06D6-\u06ED\u06DE\u06E9\u06DD\u0600-\u0605\u0610-\u061A\u064B-\u065F\u0670\u200C\u200D\s]+$/;

/**
 * Returns true if a token contains ONLY Quranic Waqf/pause marks, Rub/Sajdah ornaments,
 * or diacritics without any spoken Arabic letter (so it must NEVER shift spoken word indexing).
 */
export function isQuranPauseOnlyToken(token: string): boolean {
  const trimmed = (token || '').trim();
  if (!trimmed) return true;
  return QURAN_PAUSE_ONLY_TOKEN_RE.test(trimmed);
}

/**
 * Phonetic acoustic duration weight for a single recited Arabic Quranic word.
 * Accounts for spoken letters, Madd elongations (4–6 harakat), dagger alif,
 * long vowels, Shaddah gemination, Ghunnah on نّ / مّ, and Tanween.
 */
export function computeQuranWordAcousticWeight(wordText: string): number {
  const trimmed = (wordText || '').trim();
  if (!trimmed || isQuranPauseOnlyToken(trimmed)) return 0;

  // Strip non-spoken marks & silent Alif al-Wasl (ٱ) / trailing silent alif after waw (وا)
  const spokenCore = trimmed
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u06DE\u06E9\u06DD\u0671\u0640\s]/g, '')
    .replace(/وا$/, 'و');
  const baseLetters = Math.max(1, spokenCore.length);

  const strongMadd = (trimmed.match(/[\u0653\u06E4]/g) || []).length; // Maddah ٓ (4-6 harakat)
  const daggerAlif = (trimmed.match(/\u0670/g) || []).length; // Small Alif ٰ (2 harakat)
  const longVowels = (spokenCore.slice(1).match(/[اويى]/g) || []).length;
  const ghunnahMushaddadah = (trimmed.match(/[نم]\u0651/g) || []).length; // نّ / مّ (2 harakat ghunnah)
  const otherShaddah = Math.max(
    0,
    (trimmed.match(/\u0651/g) || []).length - ghunnahMushaddadah,
  );
  const tanween = (trimmed.match(/[\u064B\u064C\u064D]/g) || []).length;

  return (
    1.15 +
    baseLetters * 1.0 +
    strongMadd * 5.2 +
    daggerAlif * 1.65 +
    longVowels * 1.05 +
    ghunnahMushaddadah * 2.7 +
    otherShaddah * 1.35 +
    tanween * 1.1
  );
}

/**
 * Estimates realistic per-ayah acoustic weights from the authentic Quranic text
 * so full-surah reciters without MP3Quran ayat_timing still track every ayah and
 * highlight words accurately instead of naive linear division.
 */
async function getSurahAcousticWeights(surahId: number): Promise<number[]> {
  const cached = surahAcousticWeightsCache.get(surahId);
  if (cached && cached.length > 0) return cached;

  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`,
    );
    if (res.ok) {
      const json = (await res.json()) as {
        data?: { ayahs?: Array<{ text?: string }> };
      };
      const ayahs = json?.data?.ayahs;
      if (Array.isArray(ayahs) && ayahs.length > 0) {
        const weights = ayahs.map((item) => {
          const tokens = String(item?.text || '')
            .trim()
            .split(/\s+/)
            .filter(Boolean);
          const wordsWeight = tokens.reduce(
            (sum, tok) => sum + computeQuranWordAcousticWeight(tok),
            0,
          );
          return Math.max(8, wordsWeight + 4.5);
        });
        surahAcousticWeightsCache.set(surahId, weights);
        return weights;
      }
    }
  } catch {
    // fall back to verse count
  }

  const surah = SURAHS.find((s) => s.id === surahId);
  const count = Math.max(1, surah?.versesCount || 1);
  return Array.from({ length: count }, () => 1);
}

export async function fetchWeightedSurahAyahTimings(
  surahId: number,
  durationSec: number,
  moshafId?: number,
): Promise<Mp3QuranAyahTiming[]> {
  const exact = await fetchMp3QuranAyahTimings(surahId, moshafId);
  if (exact.length > 0) return exact;
  if (!Number.isFinite(durationSec) || durationSec <= 0) return [];

  const weights = await getSurahAcousticWeights(surahId);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0) || 1;
  const totalMs = Math.round(durationSec * 1000);
  // Most surahs (except Al-Fatiha where Bismillah is ayah 1 & At-Tawbah which has none)
  // begin with a ~4s Bismillah intro before Ayah 1.
  const introOffsetMs =
    surahId !== 1 && surahId !== 9 && durationSec > 18 ? 4000 : 0;
  const usableMs = Math.max(1000, totalMs - introOffsetMs);

  let accWeight = 0;
  return weights.map((w, idx) => {
    const startMs =
      idx === 0
        ? introOffsetMs
        : introOffsetMs + Math.round((accWeight / totalWeight) * usableMs);
    accWeight += w;
    const endMs =
      idx === weights.length - 1
        ? totalMs
        : introOffsetMs + Math.round((accWeight / totalWeight) * usableMs);
    return {
      ayah: idx + 1,
      startMs,
      endMs: Math.max(startMs + 400, endMs),
    };
  });
}

// ============================================================================
// 9-Language Reciter Directory & Audio Bar UI Translations
// ============================================================================
export interface ReciterUiStrings {
  listTitle: string;
  ofWord: string;
  recitersWord: string;
  searchPlaceholder: string;
  clearSearch: string;
  filterBySchool: string;
  allSchools: string;
  clearFilters: string;
  schoolEgyptian: string;
  schoolSaudi: string;
  schoolYoungEgyptian: string;
  schoolMuallim: string;
  schoolGulf: string;
  schoolWorld: string;
  sortLabel: string;
  sortOldestFirst: string;
  sortNewestFirst: string;
  sortAlphabetical: string;
  favoritesOnly: string;
  favoriteTooltipAdd: string;
  favoriteTooltipRemove: string;
  noMatchingReciters: string;
  ayahByAyahTag: string;
  fullSurahTag: string;
  recitationSpeed: string;
  pageFlipSound: string;
  wordHoverPreview: string;
  wordSyncLabel: string;
  // Audio bar smart reciter picker
  audioPickFavoritesTitle: string;
  audioPickFavoritesAction: string;
  audioFavoritesHeader: string;
  audioManageFavorites: string;
  audioFullSurahHint: string;
  listenTranslation: string;
  conciseTafsirTitle: string;
  recitingNow: string;
  playAyah: string;
  sixTafsirs: string;
  waitingForAyahEnd: string;
  listeningNow: string;
}

const RECITER_UI_STRINGS: Record<AppLocale, ReciterUiStrings> = {
  ar: {
    listTitle: 'قائمة القراء',
    ofWord: 'من',
    recitersWord: 'قارئ',
    searchPlaceholder: 'ابحث باسم القارئ (مثال: محمد جبريل، الحصري، السديس...)',
    clearSearch: 'مسح البحث',
    filterBySchool: 'تصفية حسب المدرسة',
    allSchools: 'جميع المدارس',
    clearFilters: 'مسح التصفية',
    schoolEgyptian: 'المدرسة المصرية',
    schoolSaudi: 'السعودية والحرمين',
    schoolYoungEgyptian: 'الشباب المصري',
    schoolMuallim: 'المصحف المعلّم',
    schoolGulf: 'المدرسة الخليجية',
    schoolWorld: 'الشام والمغرب والعالم',
    sortLabel: 'الترتيب',
    sortOldestFirst: 'من الأقدم للأحدث',
    sortNewestFirst: 'من الأحدث للأقدم',
    sortAlphabetical: 'حسب الترتيب الأبجدي',
    favoritesOnly: 'المفضلون فقط',
    favoriteTooltipAdd: 'إضافة للمفضلين',
    favoriteTooltipRemove: 'إزالة من المفضلين',
    noMatchingReciters: 'لا يوجد قارئ مطابق لخيارات البحث الحالية.',
    ayahByAyahTag: 'آية بآية',
    fullSurahTag: 'تلاوة السورة',
    recitationSpeed: 'سرعة التلاوة',
    pageFlipSound: 'صوت تقليب الصفحات',
    wordHoverPreview: 'معاينة الكلمة عند التمرير',
    wordSyncLabel: 'تظليل الكلمات أثناء التلاوة',
    audioPickFavoritesTitle: 'اختر قراءك المفضلين من الإعدادات',
    audioPickFavoritesAction: 'فتح قائمة القراء',
    audioFavoritesHeader: 'القراء المفضلون',
    audioManageFavorites: 'تعديل المفضلين',
    audioFullSurahHint: 'تلاوة السورة · متزامنة مع الصفحة الحالية',
    listenTranslation: 'استمع للترجمة',
    conciseTafsirTitle: 'التفسير المختصر',
    recitingNow: 'جارٍ التلاوة',
    playAyah: 'استمع',
    sixTafsirs: 'التفاسير الستة',
    waitingForAyahEnd: 'سأنتظر حتى الانتهاء من قراءة الآية',
    listeningNow: 'جاري الاستماع',
  },
  en: {
    listTitle: 'Reciters',
    ofWord: 'of',
    recitersWord: 'reciters',
    searchPlaceholder: 'Search by reciter name (e.g. Jibreel, Husary, Sudais...)',
    clearSearch: 'Clear search',
    filterBySchool: 'Filter by School',
    allSchools: 'All Schools',
    clearFilters: 'Reset filters',
    schoolEgyptian: 'Egyptian School',
    schoolSaudi: 'Saudi & Two Holy Mosques',
    schoolYoungEgyptian: 'Young Egyptian Reciters',
    schoolMuallim: 'Teacher Mushaf (Muallim)',
    schoolGulf: 'Gulf School',
    schoolWorld: 'Levant, Maghreb & World',
    sortLabel: 'Sort by',
    sortOldestFirst: 'Oldest to Newest',
    sortNewestFirst: 'Newest to Oldest',
    sortAlphabetical: 'Alphabetical',
    favoritesOnly: 'Favorites Only',
    favoriteTooltipAdd: 'Add to favorites',
    favoriteTooltipRemove: 'Remove from favorites',
    noMatchingReciters: 'No reciters match your current filter.',
    ayahByAyahTag: 'Ayah by Ayah',
    fullSurahTag: 'Full Surah',
    recitationSpeed: 'Recitation Speed',
    pageFlipSound: 'Page Flip Sound',
    wordHoverPreview: 'Word Preview on Hover',
    wordSyncLabel: 'Word Highlighting Sync',
    audioPickFavoritesTitle: 'Choose your favorite reciters in Settings',
    audioPickFavoritesAction: 'Open Reciters List',
    audioFavoritesHeader: 'Favorite Reciters',
    audioManageFavorites: 'Manage Favorites',
    audioFullSurahHint: 'Surah recitation · synced to visible page',
    listenTranslation: 'Listen to Translation',
    conciseTafsirTitle: 'Concise Tafsir',
    recitingNow: 'Reciting',
    playAyah: 'Play',
    sixTafsirs: 'Full Tafsirs',
    waitingForAyahEnd: 'Waiting until the ayah finishes...',
    listeningNow: 'Listening now',
  },
  fr: {
    listTitle: 'Récitateurs',
    ofWord: 'sur',
    recitersWord: 'récitateurs',
    searchPlaceholder: 'Rechercher un récitateur (ex. Jibreel, Husary, Sudais...)',
    clearSearch: 'Effacer la recherche',
    filterBySchool: 'Filtrer par école',
    allSchools: 'Toutes les écoles',
    clearFilters: 'Réinitialiser',
    schoolEgyptian: 'École égyptienne',
    schoolSaudi: 'Arabie saoudite & Haramain',
    schoolYoungEgyptian: 'Jeunes récitateurs égyptiens',
    schoolMuallim: 'Mushaf éducatif (Muallim)',
    schoolGulf: 'École du Golfe',
    schoolWorld: 'Levant, Maghreb & Monde',
    sortLabel: 'Trier par',
    sortOldestFirst: 'Du plus ancien au plus récent',
    sortNewestFirst: 'Du plus récent au plus ancien',
    sortAlphabetical: 'Ordre alphabétique',
    favoritesOnly: 'Favoris uniquement',
    favoriteTooltipAdd: 'Ajouter aux favoris',
    favoriteTooltipRemove: 'Retirer des favoris',
    noMatchingReciters: 'Aucun récitateur ne correspond à votre filtre.',
    ayahByAyahTag: 'Verset par verset',
    fullSurahTag: 'Sourate complète',
    recitationSpeed: 'Vitesse de récitation',
    pageFlipSound: 'Son des pages',
    wordHoverPreview: 'Aperçu du mot au survol',
    wordSyncLabel: 'Synchronisation mot à mot',
    audioPickFavoritesTitle: 'Choisissez vos récitateurs favoris dans les paramètres',
    audioPickFavoritesAction: 'Ouvrir les récitateurs',
    audioFavoritesHeader: 'Récitateurs favoris',
    audioManageFavorites: 'Gérer les favoris',
    audioFullSurahHint: 'Récitation de la sourate · synchronisée',
    listenTranslation: 'Écouter la traduction',
    conciseTafsirTitle: 'Tafsir concis',
    recitingNow: 'En cours',
    playAyah: 'Écouter',
    sixTafsirs: 'Tous les Tafsirs',
    waitingForAyahEnd: 'En attente de la fin du verset...',
    listeningNow: 'Écoute en cours',
  },
  nl: {
    listTitle: 'Recitateurs',
    ofWord: 'van',
    recitersWord: 'recitateurs',
    searchPlaceholder: 'Zoek op naam (bijv. Jibreel, Husary, Sudais...)',
    clearSearch: 'Zoekopdracht wissen',
    filterBySchool: 'Filter op school',
    allSchools: 'Alle scholen',
    clearFilters: 'Filters wissen',
    schoolEgyptian: 'Egyptische school',
    schoolSaudi: 'Saoedi-Arabië & Haramain',
    schoolYoungEgyptian: 'Jonge Egyptische recitateurs',
    schoolMuallim: 'Onderwijs-Mushaf (Muallim)',
    schoolGulf: 'Golfschool',
    schoolWorld: 'Levant, Maghreb & Wereld',
    sortLabel: 'Sorteren op',
    sortOldestFirst: 'Oudste naar nieuwste',
    sortNewestFirst: 'Nieuwste naar oudste',
    sortAlphabetical: 'Alfabetische volgorde',
    favoritesOnly: 'Alleen favorieten',
    favoriteTooltipAdd: 'Toevoegen aan favorieten',
    favoriteTooltipRemove: 'Verwijderen uit favorieten',
    noMatchingReciters: 'Geen recitateurs gevonden voor dit filter.',
    ayahByAyahTag: 'Vers voor vers',
    fullSurahTag: 'Volledige soera',
    recitationSpeed: 'Recitatiesnelheid',
    pageFlipSound: 'Omsla-geluid',
    wordHoverPreview: 'Woordvoorbeeld',
    wordSyncLabel: 'Woordmarkering tijdens recitatie',
    audioPickFavoritesTitle: 'Kies je favoriete recitateurs in Instellingen',
    audioPickFavoritesAction: 'Open recitateurslijst',
    audioFavoritesHeader: 'Favoriete recitateurs',
    audioManageFavorites: 'Favorieten beheren',
    audioFullSurahHint: 'Soera-recitatie · gesynchroniseerd met pagina',
    listenTranslation: 'Luister naar vertaling',
    conciseTafsirTitle: 'Beknopte Tafsir',
    recitingNow: 'Bezig met reciteren',
    playAyah: 'Luisteren',
    sixTafsirs: 'Volledige Tafsirs',
    waitingForAyahEnd: 'Wacht tot het vers klaar is...',
    listeningNow: 'Nu aan het luisteren',
  },
  tr: {
    listTitle: 'Hafızlar',
    ofWord: '/',
    recitersWord: 'hafız',
    searchPlaceholder: 'Hafız adı ara (örn. Cibril, Husari, Sudeys...)',
    clearSearch: 'Aramayı temizle',
    filterBySchool: 'Ekol Filtrele',
    allSchools: 'Tüm Ekoller',
    clearFilters: 'Filtreleri sıfırla',
    schoolEgyptian: 'Mısır Ekolü',
    schoolSaudi: 'Suudi & Haremeyn',
    schoolYoungEgyptian: 'Genç Mısırlı Hafızlar',
    schoolMuallim: 'Muallim (Eğitim Mushafı)',
    schoolGulf: 'Körfez Ekolü',
    schoolWorld: 'Şam, Mağrib & Dünya',
    sortLabel: 'Sıralama',
    sortOldestFirst: 'Eskiden Yeniye',
    sortNewestFirst: 'Yeniden Eskiye',
    sortAlphabetical: 'Alfabetik Sıra',
    favoritesOnly: 'Sadece Favoriler',
    favoriteTooltipAdd: 'Favorilere ekle',
    favoriteTooltipRemove: 'Favorilerden çıkar',
    noMatchingReciters: 'Seçili filtrelere uygun hafız bulunamadı.',
    ayahByAyahTag: 'Ayet Ayet',
    fullSurahTag: 'Tam Sure',
    recitationSpeed: 'Tilavet Hızı',
    pageFlipSound: 'Sayfa Çevirme Sesi',
    wordHoverPreview: 'Kelime Önizleme',
    wordSyncLabel: 'Kelime Vurgulama Senkronu',
    audioPickFavoritesTitle: 'Ayarlardan favori hafızlarınızı seçin',
    audioPickFavoritesAction: 'Hafız Listesini Aç',
    audioFavoritesHeader: 'Favori Hafızlar',
    audioManageFavorites: 'Favorileri Yönet',
    audioFullSurahHint: 'Sure tilaveti · mevcut sayfa ile senkron',
    listenTranslation: 'Meali Dinle',
    conciseTafsirTitle: 'Kısa Tefsir',
    recitingNow: 'Okunuyor',
    playAyah: 'Dinle',
    sixTafsirs: 'Tüm Tefsirler',
    waitingForAyahEnd: 'Ayetin bitmesi bekleniyor...',
    listeningNow: 'Dinleniyor',
  },
  id: {
    listTitle: 'Daftar Qari',
    ofWord: 'dari',
    recitersWord: 'qari',
    searchPlaceholder: 'Cari nama qari (mis. Jibreel, Husary, Sudais...)',
    clearSearch: 'Hapus pencarian',
    filterBySchool: 'Filter Aliran',
    allSchools: 'Semua Aliran',
    clearFilters: 'Reset filter',
    schoolEgyptian: 'Aliran Mesir',
    schoolSaudi: 'Arab Saudi & Haramain',
    schoolYoungEgyptian: 'Qari Muda Mesir',
    schoolMuallim: 'Mushaf Muallim',
    schoolGulf: 'Aliran Teluk',
    schoolWorld: 'Syam, Maghrib & Dunia',
    sortLabel: 'Urutkan',
    sortOldestFirst: 'Terlama ke Terbaru',
    sortNewestFirst: 'Terbaru ke Terlama',
    sortAlphabetical: 'Urutan Abjad',
    favoritesOnly: 'Favorit Saja',
    favoriteTooltipAdd: 'Tambah ke favorit',
    favoriteTooltipRemove: 'Hapus dari favorit',
    noMatchingReciters: 'Tidak ada qari yang cocok dengan filter saat ini.',
    ayahByAyahTag: 'Ayat per Ayat',
    fullSurahTag: 'Surah Penuh',
    recitationSpeed: 'Kecepatan Tilawah',
    pageFlipSound: 'Suara Balik Halaman',
    wordHoverPreview: 'Pratinjau Kata',
    wordSyncLabel: 'Sinkronisasi Sorotan Kata',
    audioPickFavoritesTitle: 'Pilih qari favorit Anda di Pengaturan',
    audioPickFavoritesAction: 'Buka Daftar Qari',
    audioFavoritesHeader: 'Qari Favorit',
    audioManageFavorites: 'Kelola Favorit',
    audioFullSurahHint: 'Tilawah surah · sinkron dengan halaman',
    listenTranslation: 'Dengarkan Terjemahan',
    conciseTafsirTitle: 'Tafsir Ringkas',
    recitingNow: 'Sedang Dibaca',
    playAyah: 'Putar',
    sixTafsirs: 'Tafsir Lengkap',
    waitingForAyahEnd: 'Menunggu ayat selesai dibaca...',
    listeningNow: 'Sedang mendengarkan',
  },
  es: {
    listTitle: 'Recitadores',
    ofWord: 'de',
    recitersWord: 'recitadores',
    searchPlaceholder: 'Buscar recitador (ej. Jibreel, Husary, Sudais...)',
    clearSearch: 'Borrar búsqueda',
    filterBySchool: 'Filtrar por escuela',
    allSchools: 'Todas las escuelas',
    clearFilters: 'Restablecer',
    schoolEgyptian: 'Escuela Egipcia',
    schoolSaudi: 'Arabia Saudí y Haramain',
    schoolYoungEgyptian: 'Jóvenes Recitadores Egipcios',
    schoolMuallim: 'Mushaf Educativo (Muallim)',
    schoolGulf: 'Escuela del Golfo',
    schoolWorld: 'Levante, Magreb y Mundo',
    sortLabel: 'Ordenar por',
    sortOldestFirst: 'Del más antiguo al más reciente',
    sortNewestFirst: 'Del más reciente al más antiguo',
    sortAlphabetical: 'Orden alfabético',
    favoritesOnly: 'Solo favoritos',
    favoriteTooltipAdd: 'Añadir a favoritos',
    favoriteTooltipRemove: 'Quitar de favoritos',
    noMatchingReciters: 'No hay recitadores que coincidan con el filtro.',
    ayahByAyahTag: 'Aleya por aleya',
    fullSurahTag: 'Sura completa',
    recitationSpeed: 'Velocidad de recitación',
    pageFlipSound: 'Sonido al pasar página',
    wordHoverPreview: 'Vista previa de palabra',
    wordSyncLabel: 'Sincronización de palabras',
    audioPickFavoritesTitle: 'Elige tus recitadores favoritos en Configuración',
    audioPickFavoritesAction: 'Abrir lista de recitadores',
    audioFavoritesHeader: 'Recitadores favoritos',
    audioManageFavorites: 'Gestionar favoritos',
    audioFullSurahHint: 'Recitación de sura · sincronizada',
    listenTranslation: 'Escuchar traducción',
    conciseTafsirTitle: 'Tafsir conciso',
    recitingNow: 'Recitando',
    playAyah: 'Escuchar',
    sixTafsirs: 'Tafsirs completos',
    waitingForAyahEnd: 'Esperando a que termine la aleya...',
    listeningNow: 'Escuchando ahora',
  },
  de: {
    listTitle: 'Rezitatoren',
    ofWord: 'von',
    recitersWord: 'Rezitatoren',
    searchPlaceholder: 'Rezitator suchen (z. B. Jibreel, Husary, Sudais...)',
    clearSearch: 'Suche löschen',
    filterBySchool: 'Nach Schule filtern',
    allSchools: 'Alle Schulen',
    clearFilters: 'Filter zurücksetzen',
    schoolEgyptian: 'Ägyptische Schule',
    schoolSaudi: 'Saudi-Arabien & Haramain',
    schoolYoungEgyptian: 'Junge ägyptische Rezitatoren',
    schoolMuallim: 'Lehrmushaf (Muallim)',
    schoolGulf: 'Golf-Schule',
    schoolWorld: 'Levante, Maghreb & Welt',
    sortLabel: 'Sortieren nach',
    sortOldestFirst: 'Älteste zuerst',
    sortNewestFirst: 'Neueste zuerst',
    sortAlphabetical: 'Alphabetisch',
    favoritesOnly: 'Nur Favoriten',
    favoriteTooltipAdd: 'Zu Favoriten hinzufügen',
    favoriteTooltipRemove: 'Aus Favoriten entfernen',
    noMatchingReciters: 'Keine Rezitatoren entsprechen Ihrem Filter.',
    ayahByAyahTag: 'Vers für Vers',
    fullSurahTag: 'Ganze Sure',
    recitationSpeed: 'Rezitationsgeschwindigkeit',
    pageFlipSound: 'Umblätter-Ton',
    wordHoverPreview: 'Wortvorschau',
    wordSyncLabel: 'Wort-Hervorhebung',
    audioPickFavoritesTitle: 'Wählen Sie Ihre Lieblingsrezitatoren in den Einstellungen',
    audioPickFavoritesAction: 'Rezitatoren öffnen',
    audioFavoritesHeader: 'Lieblingsrezitatoren',
    audioManageFavorites: 'Favoriten verwalten',
    audioFullSurahHint: 'Surenrezitation · mit Seite synchronisiert',
    listenTranslation: 'Übersetzung anhören',
    conciseTafsirTitle: 'Kurz-Tafsir',
    recitingNow: 'Wird rezitiert',
    playAyah: 'Abspielen',
    sixTafsirs: 'Alle Tafsire',
    waitingForAyahEnd: 'Warte bis der Vers endet...',
    listeningNow: 'Wird vorgelesen',
  },
  it: {
    listTitle: 'Recitatori',
    ofWord: 'di',
    recitersWord: 'recitatori',
    searchPlaceholder: 'Cerca recitatore (es. Jibreel, Husary, Sudais...)',
    clearSearch: 'Cancella ricerca',
    filterBySchool: 'Filtra per scuola',
    allSchools: 'Tutte le scuole',
    clearFilters: 'Reimposta filtri',
    schoolEgyptian: 'Scuola Egiziana',
    schoolSaudi: 'Arabia Saudita e Haramain',
    schoolYoungEgyptian: 'Giovani Recitatori Egiziani',
    schoolMuallim: 'Mushaf Didattico (Muallim)',
    schoolGulf: 'Scuola del Golfo',
    schoolWorld: 'Levante, Maghreb e Mondo',
    sortLabel: 'Ordina per',
    sortOldestFirst: 'Dal più antico al più recente',
    sortNewestFirst: 'Dal più recente al più antico',
    sortAlphabetical: 'Ordine alfabetico',
    favoritesOnly: 'Solo preferiti',
    favoriteTooltipAdd: 'Aggiungi ai preferiti',
    favoriteTooltipRemove: 'Rimuovi dai preferiti',
    noMatchingReciters: 'Nessun recitatore corrisponde al filtro attuale.',
    ayahByAyahTag: 'Versetto per versetto',
    fullSurahTag: 'Sura completa',
    recitationSpeed: 'Velocità di recitazione',
    pageFlipSound: 'Suono cambio pagina',
    wordHoverPreview: 'Anteprima parola',
    wordSyncLabel: 'Sincronizzazione parole',
    audioPickFavoritesTitle: 'Scegli i tuoi recitatori preferiti nelle Impostazioni',
    audioPickFavoritesAction: 'Apri lista recitatori',
    audioFavoritesHeader: 'Recitatori preferiti',
    audioManageFavorites: 'Gestisci preferiti',
    audioFullSurahHint: 'Recitazione della sura · sincronizzata',
    listenTranslation: 'Ascolta traduzione',
    conciseTafsirTitle: 'Tafsir breve',
    recitingNow: 'In ascolto',
    playAyah: 'Ascolta',
    sixTafsirs: 'Tafsir completi',
    waitingForAyahEnd: 'In attesa della fine del versetto...',
    listeningNow: 'In ascolto',
  },
};

export function getReciterUiStrings(locale: AppLocale): ReciterUiStrings {
  return RECITER_UI_STRINGS[locale] || RECITER_UI_STRINGS.ar;
}
