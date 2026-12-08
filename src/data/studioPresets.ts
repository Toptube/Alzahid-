export type StudioFormatId = 'square' | 'story' | 'portrait' | 'landscape';
export type StudioThemeId =
  | 'petrol_gold'
  | 'parchment_royal'
  | 'emerald_rawda'
  | 'midnight_haram'
  | 'ivory_editorial'
  | 'warm_sand'
  | 'andalus_lapis';
export type StudioFontId = 'amiri' | 'scheherazade' | 'ruqaa' | 'plex';
export type StudioFrameId = 'geometric' | 'double' | 'mihrab' | 'minimal';
export type StudioQuoteCategory = 'quran' | 'hadith' | 'adhkar';

export interface StudioFormatOption {
  id: StudioFormatId;
  labelAr: string;
  labelEn: string;
  useAr: string;
  useEn: string;
  width: number;
  height: number;
  ratioLabel: string;
}

export interface StudioThemeOption {
  id: StudioThemeId;
  nameAr: string;
  nameEn: string;
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  patternColor: string;
  isLight: boolean;
}

export interface StudioFontOption {
  id: StudioFontId;
  nameAr: string;
  nameEn: string;
  fontFamily: string;
  lineHeightMultiplier: number;
}

export interface StudioFrameOption {
  id: StudioFrameId;
  nameAr: string;
  nameEn: string;
}

export interface StudioVerifiedQuote {
  id: string;
  category: StudioQuoteCategory;
  kickerAr: string;
  kickerEn: string;
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
  isQuran?: boolean;
}

export interface StudioCardConfig {
  kicker: string;
  mainText: string;
  source: string;
  isQuranText: boolean;
  formatId: StudioFormatId;
  themeId: StudioThemeId;
  fontId: StudioFontId;
  frameId: StudioFrameId;
  fontSize: number; // 32..68 in canvas px baseline (at 1080px width)
  align: 'center' | 'right' | 'left';
  showBrandFooter: boolean;
  showPattern: boolean;
  customBgScrim: number; // 0..85 (%)
}

export interface SavedStudioDesign {
  id: string;
  title: string;
  savedAt: number;
  config: StudioCardConfig;
}

export const STUDIO_FORMATS: StudioFormatOption[] = [
  {
    id: 'square',
    labelAr: 'مربع',
    labelEn: 'Square',
    useAr: 'انستغرام · فيسبوك · واتساب',
    useEn: 'Instagram · Facebook · WhatsApp',
    width: 1080,
    height: 1080,
    ratioLabel: '1:1',
  },
  {
    id: 'story',
    labelAr: 'ستوري / حالات',
    labelEn: 'Story / Status',
    useAr: 'حالات واتساب · ستوري · ريلز',
    useEn: 'WhatsApp Status · Stories',
    width: 1080,
    height: 1920,
    ratioLabel: '9:16',
  },
  {
    id: 'portrait',
    labelAr: 'منشور عمودي',
    labelEn: 'Editorial Post',
    useAr: 'تليجرام · انستغرام عمودي',
    useEn: 'Telegram · Vertical Feed',
    width: 1080,
    height: 1350,
    ratioLabel: '4:5',
  },
  {
    id: 'landscape',
    labelAr: 'أفقي عريض',
    labelEn: 'Widescreen',
    useAr: 'إكس · يوتيوب · شاشات العرض',
    useEn: 'X · YouTube · Presentations',
    width: 1920,
    height: 1080,
    ratioLabel: '16:9',
  },
];

export const STUDIO_THEMES: StudioThemeOption[] = [
  {
    id: 'petrol_gold',
    nameAr: 'البترولي الذهبي',
    nameEn: 'Al-Zahid Petrol',
    bgStart: '#143b4a',
    bgMid: '#0d2b37',
    bgEnd: '#071b24',
    textColor: '#f8f5ee',
    mutedColor: '#d7c8a6',
    accentColor: '#d2b26e',
    patternColor: 'rgba(210, 178, 110, 0.085)',
    isLight: false,
  },
  {
    id: 'parchment_royal',
    nameAr: 'الرقّ العثماني',
    nameEn: 'Ottoman Parchment',
    bgStart: '#fbf7ee',
    bgMid: '#f4ecdc',
    bgEnd: '#e8dcc3',
    textColor: '#1a2c35',
    mutedColor: '#5c5243',
    accentColor: '#9e7b38',
    patternColor: 'rgba(158, 123, 56, 0.08)',
    isLight: true,
  },
  {
    id: 'emerald_rawda',
    nameAr: 'الزمردي الملكي',
    nameEn: 'Rawda Emerald',
    bgStart: '#124034',
    bgMid: '#0b2d24',
    bgEnd: '#061c16',
    textColor: '#f6f5ef',
    mutedColor: '#cfe0d6',
    accentColor: '#d4b46a',
    patternColor: 'rgba(212, 180, 106, 0.08)',
    isLight: false,
  },
  {
    id: 'midnight_haram',
    nameAr: 'ليل الحرم',
    nameEn: 'Midnight Sanctuary',
    bgStart: '#141c2c',
    bgMid: '#0c121e',
    bgEnd: '#060911',
    textColor: '#f7f4ec',
    mutedColor: '#b9c4d6',
    accentColor: '#d8b76c',
    patternColor: 'rgba(216, 183, 108, 0.075)',
    isLight: false,
  },
  {
    id: 'ivory_editorial',
    nameAr: 'العاجي الصافي',
    nameEn: 'Gallery Ivory',
    bgStart: '#ffffff',
    bgMid: '#faf8f4',
    bgEnd: '#f1ece2',
    textColor: '#132630',
    mutedColor: '#5b666d',
    accentColor: '#154454',
    patternColor: 'rgba(21, 68, 84, 0.055)',
    isLight: true,
  },
  {
    id: 'warm_sand',
    nameAr: 'البني التراثي',
    nameEn: 'Heritage Bronze',
    bgStart: '#3a2a1d',
    bgMid: '#281c13',
    bgEnd: '#19110b',
    textColor: '#fbf6ee',
    mutedColor: '#dcc8af',
    accentColor: '#d4ab68',
    patternColor: 'rgba(212, 171, 104, 0.085)',
    isLight: false,
  },
  {
    id: 'andalus_lapis',
    nameAr: 'اللازوردي الأندلسي',
    nameEn: 'Andalusian Lapis',
    bgStart: '#193256',
    bgMid: '#10223d',
    bgEnd: '#091529',
    textColor: '#f8f6f0',
    mutedColor: '#c3d2e6',
    accentColor: '#d8b974',
    patternColor: 'rgba(216, 185, 116, 0.08)',
    isLight: false,
  },
];

export const STUDIO_FONTS: StudioFontOption[] = [
  {
    id: 'amiri',
    nameAr: 'خط النسخ الأميري (كلاسيكي)',
    nameEn: 'Amiri Classic Naskh',
    fontFamily: '"Amiri", serif',
    lineHeightMultiplier: 1.72,
  },
  {
    id: 'scheherazade',
    nameAr: 'الخط العثماني المصحفي',
    nameEn: 'Scheherazade Mushaf',
    fontFamily: '"Scheherazade New", "Amiri", serif',
    lineHeightMultiplier: 1.82,
  },
  {
    id: 'ruqaa',
    nameAr: 'خط الرقعة العربي الأصيل',
    nameEn: 'Aref Ruqaa Calligraphy',
    fontFamily: '"Aref Ruqaa", "Amiri", serif',
    lineHeightMultiplier: 1.78,
  },
  {
    id: 'plex',
    nameAr: 'الخط التحريري العصري',
    nameEn: 'IBM Plex Sans Arabic',
    fontFamily: '"IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif',
    lineHeightMultiplier: 1.62,
  },
];

export const STUDIO_FRAMES: StudioFrameOption[] = [
  { id: 'geometric', nameAr: 'إطار إسلامي مزخرف', nameEn: 'Islamic Filigree' },
  { id: 'mihrab', nameAr: 'قوس محرابي', nameEn: 'Mihrab Arch' },
  { id: 'double', nameAr: 'إطار مزدوج كلاسيكي', nameEn: 'Classic Double' },
  { id: 'minimal', nameAr: 'تحريري بسيط', nameEn: 'Minimal Editorial' },
];

export const VERIFIED_STUDIO_QUOTES: StudioVerifiedQuote[] = [
  {
    id: 'q_raad_28',
    category: 'quran',
    kickerAr: 'آية وطمأنينة',
    kickerEn: 'Quranic Reflection',
    textAr: 'الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    textEn: 'Unquestionably, by the remembrance of Allah hearts are assured.',
    sourceAr: 'سورة الرعد — الآية ٢٨',
    sourceEn: 'Surah Ar-Ra’d — Verse 28',
    isQuran: true,
  },
  {
    id: 'q_sharh_5',
    category: 'quran',
    kickerAr: 'بشرى قرآنية',
    kickerEn: 'Promise of Ease',
    textAr: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    textEn: 'For indeed, with hardship will be ease. Indeed, with hardship will be ease.',
    sourceAr: 'سورة الشرح — الآيتان ٥–٦',
    sourceEn: 'Surah Ash-Sharh — Verses 5–6',
    isQuran: true,
  },
  {
    id: 'q_baqarah_186',
    category: 'quran',
    kickerAr: 'قربُ الله من عباده',
    kickerEn: 'Nearness of Allah',
    textAr: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
    textEn: 'And when My servants ask you concerning Me — indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.',
    sourceAr: 'سورة البقرة — الآية ١٨٦',
    sourceEn: 'Surah Al-Baqarah — Verse 186',
    isQuran: true,
  },
  {
    id: 'q_talaq_2',
    category: 'quran',
    kickerAr: 'التقوى والرزق',
    kickerEn: 'Mindfulness & Provision',
    textAr: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    textEn: 'And whoever fears Allah — He will make for him a way out, and will provide for him from where he does not expect.',
    sourceAr: 'سورة الطلاق — الآيتان ٢–٣',
    sourceEn: 'Surah At-Talaq — Verses 2–3',
    isQuran: true,
  },
  {
    id: 'q_baqarah_286',
    category: 'quran',
    kickerAr: 'رحمة الله بعباده',
    kickerEn: 'Divine Mercy',
    textAr: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    textEn: 'Allah does not charge a soul except with that within its capacity.',
    sourceAr: 'سورة البقرة — الآية ٢٨٦',
    sourceEn: 'Surah Al-Baqarah — Verse 286',
    isQuran: true,
  },
  {
    id: 'q_duha_4',
    category: 'quran',
    kickerAr: 'أمل ويقين',
    kickerEn: 'Hope & Certainty',
    textAr: 'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ ۝ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
    textEn: 'And the Hereafter is better for you than the first life. And your Lord is going to give you, and you will be satisfied.',
    sourceAr: 'سورة الضحى — الآيتان ٤–٥',
    sourceEn: 'Surah Ad-Duhaa — Verses 4–5',
    isQuran: true,
  },
  {
    id: 'h_niyyah',
    category: 'hadith',
    kickerAr: 'حديث شريف · متفق عليه',
    kickerEn: 'Sahih Hadith · Agreed Upon',
    textAr: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    textEn: 'Actions are judged solely by intentions, and every person shall have what they intended.',
    sourceAr: 'رواه البخاري ومسلم',
    sourceEn: 'Narrated by Al-Bukhari & Muslim',
  },
  {
    id: 'h_kalimatan',
    category: 'hadith',
    kickerAr: 'حديث شريف · متفق عليه',
    kickerEn: 'Sahih Hadith · Agreed Upon',
    textAr: 'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي المِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ العَظِيمِ',
    textEn: 'Two phrases are light on the tongue, heavy on the Scale, and beloved to the Most Merciful: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.',
    sourceAr: 'رواه البخاري ومسلم',
    sourceEn: 'Narrated by Al-Bukhari & Muslim',
  },
  {
    id: 'h_khayrukum',
    category: 'hadith',
    kickerAr: 'فضل القرآن الكريم',
    kickerEn: 'Virtue of the Quran',
    textAr: 'خَيْرُكُمْ مَنْ تَعَلَّمَ القُرْآنَ وَعَلَّمَهُ',
    textEn: 'The best among you are those who learn the Quran and teach it.',
    sourceAr: 'رواه البخاري',
    sourceEn: 'Narrated by Al-Bukhari',
  },
  {
    id: 'h_rahma',
    category: 'hadith',
    kickerAr: 'أخلاق النبوة',
    kickerEn: 'Prophetic Mercy',
    textAr: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ',
    textEn: 'The merciful will be shown mercy by the Most Merciful. Be merciful to those on earth, and the One above the heavens will have mercy upon you.',
    sourceAr: 'رواه الترمذي وأبو داود (صحيح)',
    sourceEn: 'Narrated by At-Tirmidhi & Abu Dawud (Sahih)',
  },
  {
    id: 'h_ajaban',
    category: 'hadith',
    kickerAr: 'عجباً لأمر المؤمن',
    kickerEn: 'The Affair of the Believer',
    textAr: 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ؛ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ',
    textEn: 'Wondrous is the affair of the believer, for all of his affair is good: if prosperity touches him he is grateful, and if adversity befalls him he is patient.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Narrated by Muslim',
  },
  {
    id: 'h_yassiru',
    category: 'hadith',
    kickerAr: 'منهج التيسير',
    kickerEn: 'Way of Ease',
    textAr: 'يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا',
    textEn: 'Make things easy and do not make them difficult; give glad tidings and do not drive people away.',
    sourceAr: 'رواه البخاري ومسلم',
    sourceEn: 'Narrated by Al-Bukhari & Muslim',
  },
  {
    id: 'd_sayyid_istighfar',
    category: 'adhkar',
    kickerAr: 'سيد الاستغفار',
    kickerEn: 'Master Supplication of Forgiveness',
    textAr: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ',
    textEn: 'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant as best I can.',
    sourceAr: 'رواه البخاري — أذكار الصباح والمساء',
    sourceEn: 'Sahih Al-Bukhari — Morning & Evening Adhkar',
  },
  {
    id: 'd_rabbi_ishrah',
    category: 'adhkar',
    kickerAr: 'دعاء التوفيق',
    kickerEn: 'Supplication for Clarity',
    textAr: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
    textEn: 'My Lord, expand for me my breast, and ease for me my task, and untie the knot from my tongue that they may understand my speech.',
    sourceAr: 'سورة طه — الآيات ٢٥–٢٨',
    sourceEn: 'Surah Taha — Verses 25–28',
    isQuran: true,
  },
  {
    id: 'd_hayy_qayyum',
    category: 'adhkar',
    kickerAr: 'دعاء الكرب والتفويض',
    kickerEn: 'Supplication of Reliance',
    textAr: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    textEn: 'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify for me all of my affairs and do not leave me to myself even for the blink of an eye.',
    sourceAr: 'حصن المسلم — رواه النسائي والحاكم',
    sourceEn: 'Hisn Al-Muslim — An-Nasa’i & Al-Hakim',
  },
  {
    id: 'd_ilm_nafi',
    category: 'adhkar',
    kickerAr: 'دعاء الصباح',
    kickerEn: 'Morning Supplication',
    textAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    textEn: 'O Allah, I ask You for beneficial knowledge, goodly provision, and acceptable deeds.',
    sourceAr: 'رواه ابن ماجه — بعد صلاة الفجر',
    sourceEn: 'Ibn Majah — After Fajr Prayer',
  },
];

const SAVED_DESIGNS_KEY = 'zahed_studio_saved_designs_v1';

export function loadSavedStudioDesigns(): SavedStudioDesign[] {
  try {
    const raw = localStorage.getItem(SAVED_DESIGNS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStudioDesignsList(items: SavedStudioDesign[]): void {
  try {
    localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(items.slice(0, 24)));
  } catch {
    // ignore quota errors
  }
}
