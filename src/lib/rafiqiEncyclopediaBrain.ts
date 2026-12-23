import { ENCYCLOPEDIAS } from '../data/encyclopedias';
import { FIQH_SUNNAH_BOOKS } from '../data/fiqhSunnahData';
import { AUTHENTIC_HADITH_QUDSI } from '../data/hadithQudsiData';
import { COMPREHENSIVE_VERIFIED_DUAS } from '../data/comprehensiveDuasData';
import { ALL_DAILY_ADHKAR_FOR_SEARCH } from '../data/dailyAdhkarData';
import { SHAARAWI_DUAS } from '../data/shaarawiDuasData';
import {
  ALL_SIGNS_EPISODES,
  SIGNS_MYTHS_ENTRIES,
  SIGNS_TIMELINE_NODES,
  getSignsScholarById,
} from '../data/signsOfHourData';
import {
  MOTHER_DUAS,
  MOTHER_STUDIES,
  getMotherPillarById,
} from '../data/motherEncyclopediaData';
import { VERIFIED_FATWAS } from '../data/verifiedFatwasData';
import {
  PROPHETIC_GHAZAWAT,
  PROPHETIC_SHAMAIL,
  SEERAH_BIOGRAPHIES,
  getCompanionIdentityCard,
} from '../data/seerahComprehensiveData';
import { SEERAH_MILESTONES } from '../data/seerahTimelineData';
import { QURANIC_PROPHETS } from '../data/prophetsEncyclopediaData';
import { PROPHETS_DEEP_RECORDS } from '../data/prophetsDeepNarrativesPart2';
import { NAWAWI_FORTY_EXPLAINED } from '../data/nawawiFortyData';
import { RIYAD_SALIHIN_BOOKS, RIYAD_SALIHIN_HADITHS } from '../data/riyadSalihinData';
import { HADITH_SCIENCES_CHAPTERS } from '../data/hadithSciencesData';
import { TAFSIR_SCIENCES_CHAPTERS } from '../data/tafsirSciencesData';
import { QURAN_LATAIF_FACTS } from '../data/quranLataifData';
import { QURAN_STORIES } from '../data/quranStoriesData';
import { KIDS_ILLUSTRATED_QURAN_STORIES } from '../data/budsQuranIllustratedStories';
import { QURAN_CINEMA_EPISODES } from '../data/budsQuranCinemaData';
import { BEDTIME_TALES } from '../data/budsBedtimeTalesData';
import { BRAAEM_GRANDPA_STORIES } from '../data/braaemAlZahidStories';
import { KIDS_ILLUSTRATED_ADHKAR } from '../data/budsKidsAdhkarData';
import {
  KIDS_HADITH_MISSIONS,
  KIDS_HERO_MANNERS,
  KIDS_IMAN_PILLARS,
  KIDS_ISLAM_PILLARS,
  KIDS_PRAYER_STEPS,
  KIDS_WUDU_STEPS,
} from '../data/budsDeenAcademyData';
import { PROPHETIC_ADAB_QUIZ_QUESTIONS } from '../data/propheticAdabQuizData';
import { MIRACLES_ARTICLES, MIRACLES_PILLARS } from '../data/scientificMiraclesData';
import { QURAN_ENGINEERING_TREATISES } from '../data/quranEngineeringData';
import {
  ALL_HUMAN_SUITE_CHAPTERS,
  WOMAN_PIONEER_PROFILES,
} from '../data/womanYouthRelationsSuiteData';
import { WOMAN_STATUS_MANIFESTO_CHAPTERS } from '../data/womanStatusManifestoData';
import {
  KITAB_AL_UMM_CHAPTERS,
  KITAB_AL_UMM_VOLUMES,
} from '../data/kitabAlUmmData';
import {
  GHAZALI_COMPLETE_CHAPTERS,
  GHAZALI_COMPLETE_VOLUMES,
} from '../data/ghazaliCompleteEncyclopediaData';
import { AQIDAH_CHAPTERS } from '../data/aqidahEncyclopediaData';
import { ASMA_UL_HUSNA } from '../data/asmaUlHusnaData';
import { getAsmaDeepProfile } from '../data/asmaUlHusnaDeepData';
import {
  ASMA_PAIRED_DOSSIERS,
  getAsmaHeartImpact,
  parseAsmaQuranRef,
} from '../data/asmaUlHusnaExpansionData';
import { FIQH_DAILY_CHAPTERS } from '../data/fiqhDailyEncyclopediaData';
import { PATH_TO_ALLAH_STATIONS } from '../data/pathToAllahData';
import { PROPHETIC_ADAB_CHAPTERS } from '../data/propheticAdabData';
import {
  getDailyWisdomSaying,
  getWisdomChapterById,
  searchWisdomSayings,
  WISDOM_CHAPTERS,
  WISDOM_SAYINGS,
} from '../data/wisdomSayingsData';
import { pickLoc8 } from '../data/scholarsHelpers';
import { SCHOLARS_ENCYCLOPEDIAS } from '../data/scholarsRegistry';
import { SCHOLARS_UI_I18N } from '../data/scholarsUiI18n';
import { ALL_YAQEEN_ARTICLES, YAQEEN_DEEP_MODULES } from '../data/yaqeenDeepExpansion';
import { YAQEEN_CHAPTERS } from '../data/yaqeenEncyclopediaData';
import {
  AZHAR_BOOKS,
  AZHAR_ENCYCLOPEDIAS,
} from '../yaqeen-atlas/data/azharEncyclopedias';
import type { AppLocale } from '../i18n/languages';
import {
  damerauLevenshtein,
  normalizeArabicText,
  scoreDocumentAgainstQuery,
} from './arabicSearch';
import type { ChatbotEngineReply, ChatbotFindingItem } from './zahedChatbotEngine';
import { queryRafiqiAudioDirectory } from './rafiqiAudioDirectory';
import { expandRafiqiSemanticQuery } from './rafiqiSemanticThesaurus';
import type { Language } from '../types/zahed';

interface ScholarAliasEntry {
  scholarId: string;
  aliases: string[];
}

const SCHOLAR_ALIASES: ScholarAliasEntry[] = [
  {
    scholarId: 'ahmed-el-tayeb',
    aliases: [
      'احمد الطيب', 'أحمد الطيب', 'الامام الطيب', 'الامام الاكبر', 'شيخ الازهر', 'دكتور احمد الطيب',
      'الطيب', 'وثيقة الاخوة الانسانية', 'القول الطيب', 'التراث والتجديد',
      'ahmed al-tayeb', 'ahmed el-tayeb', 'grand imam', 'al-tayeb', 'tayeb', 'tayyib', 'sheikh al-azhar',
    ],
  },
  {
    scholarId: 'shaarawi',
    aliases: [
      'الشعراوي', 'الشعراوى', 'شعراوي', 'شعراوى', 'متولي الشعراوي', 'الشيخ الشعراوي', 'خواطر الشعراوي',
      'shaarawi', 'shaarawy', 'sharawi', 'mutawalli', 'khawatir',
    ],
  },
  {
    scholarId: 'mustafa-mahmoud',
    aliases: [
      'مصطفى محمود', 'مصطفي محمود', 'دكتور مصطفى محمود', 'رحلتي من الشك الى الايمان', 'حوار مع صديقي الملحد', 'العلم والايمان',
      'mustafa mahmoud', 'mostafa mahmoud', 'mustapha mahmoud', 'mustafa mahmud',
    ],
  },
  {
    scholarId: 'sayyid-sabiq',
    aliases: [
      'سيد سابق', 'السيد سابق', 'الشيخ سيد سابق', 'مؤلف فقه السنة',
      'sayyid sabiq', 'sayed sabiq', 'sabiq', 'fiqh al-sunnah', 'fiqh us-sunnah',
    ],
  },
  {
    scholarId: 'shaltout',
    aliases: [
      'محمود شلتوت', 'الامام شلتوت', 'شلتوت', 'الاسلام عقيدة وشريعة', 'فتاوى شلتوت',
      'shaltout', 'shaltut', 'mahmoud shaltout', 'mahmud shaltut',
    ],
  },
  {
    scholarId: 'abu-zahra',
    aliases: [
      'ابو زهرة', 'أبو زهرة', 'محمد ابو زهرة', 'اصول الفقه ابو زهرة', 'خاتم النبيين ابو زهرة',
      'abu zahra', 'abu zahrah', 'abou zahra',
    ],
  },
  {
    scholarId: 'abdel-halim-mahmoud',
    aliases: [
      'عبد الحليم محمود', 'عبدالحليم محمود', 'الامام عبد الحليم محمود', 'العارف بالله عبد الحليم',
      'abdel-halim mahmoud', 'abdul halim mahmoud', 'abdel halim mahmud',
    ],
  },
  {
    scholarId: 'tantawi',
    aliases: [
      'سيد طنطاوي', 'محمد سيد طنطاوي', 'طنطاوي', 'طنطاوى', 'التفسير الوسيط',
      'tantawi', 'tantawy', 'tafsir wasit',
    ],
  },
  {
    scholarId: 'draz',
    aliases: [
      'عبد الله دراز', 'عبدالله دراز', 'محمد عبد الله دراز', 'دراز', 'النبأ العظيم', 'دستور الاخلاق في القران',
      'draz', 'abdullah draz', 'naba azim',
    ],
  },
  {
    scholarId: 'nawawi',
    aliases: [
      'النووي', 'النووى', 'الامام النووي', 'رياض الصالحين', 'الاربعون النووية', 'الاذكار للنووي', 'المجموع شرح المهذب',
      'nawawi', 'an-nawawi', 'riyad al-salihin', 'forty hadith',
    ],
  },
  {
    scholarId: 'abu-hamid-ghazali',
    aliases: [
      'ابو حامد الغزالي', 'أبو حامد الغزالي', 'حجة الاسلام الغزالي',
      'احياء علوم الدين', 'إحياء علوم الدين', 'الاحياء', 'الإحياء',
      'ربع العبادات', 'ربع العادات', 'ربع المهلكات', 'ربع المنجيات', 'كتاب المحبة والشوق',
      'المنقذ من الضلال', 'المستصفى',
      'abu hamid al-ghazali', 'imam al-ghazali', 'ihya ulum', 'ihya ulum al-din', 'ihya ulum al din', 'ihya', 'ghazali classical',
    ],
  },
  {
    scholarId: 'muhammad-al-ghazali',
    aliases: [
      'محمد الغزالي', 'الشيخ محمد الغزالي', 'جدد حياتك', 'خلق المسلم', 'فقه السيرة الغزالي', 'السنة النبوية بين اهل الفقه',
      'muhammad al-ghazali', 'sheikh mohammed al-ghazali', 'renew your life',
    ],
  },
  {
    scholarId: 'zaghloul-naggar',
    aliases: [
      'زغلول النجار', 'ذغلول النجار', 'زغلول', 'النجار', 'دكتور زغلول النجار', 'الاعجاز العلمي زغلول',
      'zaghloul', 'el-naggar', 'naggar', 'an-najjar', 'zaghlul',
    ],
  },
  {
    scholarId: 'ratib-nabulsi',
    aliases: [
      'راتب النابلسي', 'محمد راتب النابلسي', 'النابلسي', 'دكتور راتب النابلسي', 'د راتب النابلسي', 'موسوعة النابلسي',
      'موسوعة اسماء الله الحسنى النابلسي', 'النابلسي اسماء الله',
      'ratib al-nabulsi', 'ratib nabulsi', 'nabulsi', 'al-nabulsi', 'an-nabulsi', 'nabulsi asma',
    ],
  },
  {
    scholarId: 'fadel-samarrai',
    aliases: [
      'فاضل السامرائي', 'فاضل صالح السامرائي', 'السامرائي', 'دكتور فاضل السامرائي', 'التعبير القراني', 'لمسات بيانية', 'بلاغة الكلمة',
      'fadel al-samarrai', 'fadel samarrai', 'samarrai', 'al-samarrai', 'fadhil samarra',
    ],
  },
  {
    scholarId: 'ibn-qayyim',
    aliases: [
      'ابن القيم', 'ابن قيم الجوزية', 'الامام ابن القيم', 'الإمام ابن القيم',
      'مدارج السالكين', 'طريق الهجرتين', 'الداء والدواء', 'الجواب الكافي', 'زاد المعاد', 'الطب النبوي',
      'ibn al-qayyim', 'ibn al qayyim', 'ibn qayyim', 'madarij al-salikin', 'madarij',
      'tariq al-hijratayn', 'tariq al hijratayn', 'al-daa wa al-dawaa', 'daa wa dawaa', 'zad al-maad', 'zad al maad', 'prophetic medicine',
    ],
  },
  {
    scholarId: 'qadi-iyad-tirmidhi',
    aliases: [
      'الشفا', 'الشفا بتعريف حقوق المصطفى', 'القاضي عياض', 'حقوق المصطفى', 'الامام الترمذي الشمائل',
      'al-shifa', 'al shifa', 'qadi iyad', 'rights of the prophet',
    ],
  },
  {
    scholarId: 'nadrat-al-naim',
    aliases: [
      'نضرة النعيم', 'موسوعة نضرة النعيم', 'مكارم اخلاق الرسول', 'مكارم أخلاق الرسول',
      'nadrat al-naim', 'nadrat al naim',
    ],
  },
];

const LIBRARY_DIRECTORY_TRIGGERS = [
  'مكتبة كبار العلماء', 'كبار العلماء', 'العلماء الكبار', 'موسوعات العلماء', 'موسوعات كبار العلماء',
  'المكتبة الاسلامية', 'العلماء الازهر', 'علماء الازهر', 'كم عالم', 'مين العلماء', 'قائمة العلماء',
  'grand scholars', 'scholars library', 'grands savants', 'grote geleerden', 'grosse gelehrte',
  'buyuk alimler', 'ulama besar', 'grandi sapienti',
];

const FIQH_BROAD_TRIGGERS = [
  'فقه السنة', 'فقه السنه', 'فقة السنه', 'موسوعة فقه السنة', 'كتاب فقه السنة',
  'fiqh al-sunnah', 'fiqh sunnah', 'fiqh us-sunnah', 'fiqh de la sunna', 'fikih sunnah',
];

const COLLOQUIAL_FIQH_ALIASES: Array<{ patterns: string[]; searchTerms: string[] }> = [
  { patterns: ['اتوضا', 'اتوضأ', 'الوضوء', 'نواقض الوضوء', 'ازاي اتوضا', 'طريقة الوضوء', 'wudu', 'ablution', 'abdest'], searchTerms: ['الوضوء', 'الطهارة', 'wudu'] },
  { patterns: ['تيمم', 'التيمم', 'مافيش ميه', 'مفيش مية', 'tayammum'], searchTerms: ['التيمم', 'tayammum'] },
  { patterns: ['المسح على الخفين', 'المسح على الشراب', 'امسح على الشراب', 'الشراب في الوضوء', 'wiping socks', 'khuff'], searchTerms: ['المسح على الخفين', 'socks'] },
  { patterns: ['الغسل', 'الجنابة', 'طريقة الغسل', 'ghusl'], searchTerms: ['الغسل', 'ghusl'] },
  { patterns: ['صلاة المسافر', 'قصر الصلاة', 'جمع الصلاة', 'انا مسافر اصلي ازاي', 'traveler prayer', 'qasr'], searchTerms: ['صلاة المسافر', 'القصر', 'traveler'] },
  { patterns: ['صلاة الجماعة', 'الجمعة', 'صلاة الجمعة', 'صلاة الوتر', 'قيام الليل', 'التراويح', 'friday prayer', 'witr'], searchTerms: ['الصلاة', 'الجمعة', 'الجماعة', 'الوتر'] },
  { patterns: ['زكاة الذهب', 'زكاة المال', 'نصاب الزكاة', 'زكاة الفطر', 'ازاي احسب الزكاة', 'zakah', 'zakat'], searchTerms: ['الزكاة', 'نصاب', 'zakah'] },
  { patterns: ['مبطلات الصيام', 'الصيام', 'يفطر الصائم', 'قضاء رمضان', 'الكفارة', 'fasting', 'ramadan', 'oruç', 'puasa'], searchTerms: ['الصيام', 'رمضان', 'fasting'] },
  { patterns: ['مناسك الحج', 'العمرة', 'الاحرام', 'الطواف', 'السعي', 'الميقات', 'hajj', 'umrah'], searchTerms: ['الحج', 'العمرة', 'hajj'] },
  { patterns: ['الطلاق', 'العدة', 'الخلع', 'الزواج', 'النكاح', 'المهر', 'النفقة', 'الرضاع', 'marriage', 'divorce', 'nikah', 'iddah'], searchTerms: ['الزواج', 'الطلاق', 'العدة', 'الأسرة'] },
  { patterns: ['البيع والشراء', 'الربا', 'القرض', 'التجارة الحلال', 'البيوع', 'المعاملات', 'riba', 'trade', 'halal business'], searchTerms: ['البيوع', 'المعاملات', 'الربا'] },
  { patterns: ['الحلف بالله', 'اليمين', 'كفارة اليمين', 'النذر', 'الاطعمة', 'الذبح', 'oath', 'kaffarah', 'halal food'], searchTerms: ['الأيمان', 'النذور', 'الأطعمة'] },
];

const LOCALIZED_REPLIES: Record<
  AppLocale,
  {
    libraryIntro: string;
    scholarIntro: (name: string) => string;
    scholarChapterIntro: (name: string) => string;
    fiqhIntro: string;
    yaqeenQaIntro: string;
    scholarSection: string;
    fiqhSection: string;
    yaqeenSection: string;
    librarySection: string;
    volumesWords: (v: number, c: number) => string;
  }
> = {
  ar: {
    libraryIntro: 'تضم «مكتبة كبار العلماء» ١٥ موسوعة علمية كاملة بالمجلدات والأدلة المعتمدة من الأزهر الشريف (تبدأ بفضيلة الإمام الأكبر أ.د. أحمد الطيب، والإمام الشعراوي، ود. مصطفى محمود، والشيخ سيد سابق، ود. زغلول النجار، ود. محمد راتب النابلسي، وأ.د. فاضل السامرائي وغيرهم). افتحها مباشرة:',
    scholarIntro: (name) => `إليك موسوعة ${name} الكاملة بالمجلدات والأبواب والأدلة الموثّقة على منهج الأزهر الشريف:`,
    scholarChapterIntro: (name) => `إليك ما ورد في موسوعة ${name} حول سؤالك مع الدليل والمصدر الموثّق:`,
    fiqhIntro: 'إليك الحكم الشرعي والأدلة الموثّقة من موسوعة «فقه السنّة» (وفق منهج الأزهر الشريف ودار الإفتاء):',
    yaqeenQaIntro: 'سؤال وجيه جداً! إليك الإجابة العلمية الموثّقة مباشرةً من موسوعة «اليقين والبراهين»:',
    scholarSection: 'مكتبة كبار العلماء',
    fiqhSection: 'فقه السنّة الموثّق',
    yaqeenSection: 'اليقين والبراهين (س وج)',
    librarySection: '١٥ موسوعة · الأزهر الشريف',
    volumesWords: (v, c) => `${v} مجلدات · ${c} أبواب موثّقة`,
  },
  en: {
    libraryIntro: 'Our Grand Scholars Library unites 15 complete Al-Azhar verified encyclopedias—led by Grand Imam Prof. Dr. Ahmed Al-Tayeb, Imam Al-Shaarawi, Dr. Mustafa Mahmoud, Sayyid Sabiq, Dr. Zaghloul El-Naggar, Dr. Muhammad Ratib al-Nabulsi, Dr. Fadel Al-Samarrai, and more:',
    scholarIntro: (name) => `Here is the complete multi-volume encyclopedia of ${name} verified by Al-Azhar standards:`,
    scholarChapterIntro: (name) => `Here is the verified chapter from ${name}’s encyclopedia answering your question:`,
    fiqhIntro: 'Here is the verified ruling and evidence from our Fiqh al-Sunnah Encyclopedia (Al-Azhar standard):',
    yaqeenQaIntro: 'Great question! Here is the direct rational and scriptural answer from Certainty & Proofs:',
    scholarSection: 'Grand Scholars Library',
    fiqhSection: 'Fiqh al-Sunnah',
    yaqeenSection: 'Certainty & Proofs (Q&A)',
    librarySection: '15 Encyclopedias · Al-Azhar',
    volumesWords: (v, c) => `${v} volumes · ${c} verified chapters`,
  },
  es: {
    libraryIntro: 'Nuestra Biblioteca de Grandes Sabios reúne 15 enciclopedias verificadas por Al-Azhar (Gran Imán Ahmed Al-Tayeb, Imam Al-Shaarawi, Dr. Mustafa Mahmoud, Sayyid Sabiq, Dr. Zaghloul El-Naggar, Dr. Ratib al-Nabulsi, Dr. Fadel Al-Samarrai y más):',
    scholarIntro: (name) => `Aquí tienes la enciclopedia completa de ${name} verificada según el método de Al-Azhar:`,
    scholarChapterIntro: (name) => `Aquí tienes el capítulo verificado de la enciclopedia de ${name} que responde a tu pregunta:`,
    fiqhIntro: 'Aquí tienes el dictamen y las pruebas de nuestra enciclopedia Fiqh al-Sunnah (estándar Al-Azhar):',
    yaqeenQaIntro: '¡Excelente pregunta! Aquí tienes la respuesta racional y documentada de Certeza y Pruebas:',
    scholarSection: 'Biblioteca de Grandes Sabios',
    fiqhSection: 'Fiqh al-Sunnah',
    yaqeenSection: 'Certeza y Pruebas (P y R)',
    librarySection: '15 Enciclopedias · Al-Azhar',
    volumesWords: (v, c) => `${v} volúmenes · ${c} capítulos verificados`,
  },
  fr: {
    libraryIntro: 'La Bibliothèque des Grands Savants réunit 15 encyclopédies complètes selon Al-Azhar (Grand Imam Ahmed Al-Tayeb, Imam Al-Shaarawi, Dr Mustafa Mahmoud, Dr Zaghloul El-Naggar, Dr Ratib al-Nabulsi, Dr Fadel Al-Samarrai...) :',
    scholarIntro: (name) => `Voici l’encyclopédie complète de ${name} vérifiée selon Al-Azhar :`,
    scholarChapterIntro: (name) => `Voici le chapitre vérifié issu de l’encyclopédie de ${name} :`,
    fiqhIntro: 'Voici l’avis juridique et ses preuves tirés de l’encyclopédie Fiqh de la Sunna :',
    yaqeenQaIntro: 'Excellente question ! Voici la réponse directe de l’encyclopédie Certitude & Preuves :',
    scholarSection: 'Bibliothèque des Grands Savants',
    fiqhSection: 'Fiqh de la Sunna',
    yaqeenSection: 'Certitude & Preuves (Q&R)',
    librarySection: '15 Encyclopédies · Al-Azhar',
    volumesWords: (v, c) => `${v} volumes · ${c} chapitres`,
  },
  nl: {
    libraryIntro: 'De Bibliotheek van Grote Geleerden bevat 15 volledige encyclopedieën (Grootimam Ahmed Al-Tayeb, Imam Al-Shaarawi, Dr. Mustafa Mahmoud, Dr. Zaghloul El-Naggar, Dr. Ratib al-Nabulsi, Dr. Fadel Al-Samarrai e.a.):',
    scholarIntro: (name) => `Hier is de volledige encyclopedie van ${name} (Al-Azhar-standaard):`,
    scholarChapterIntro: (name) => `Hier is het relevante hoofdstuk uit de encyclopedie van ${name}:`,
    fiqhIntro: 'Hier is de onderbouwde samenvatting uit de Fiqh al-Sunnah Encyclopedie:',
    yaqeenQaIntro: 'Een sterke vraag! Hier is het directe antwoord uit Zekerheid & Bewijzen:',
    scholarSection: 'Bibliotheek Grote Geleerden',
    fiqhSection: 'Fiqh al-Sunnah',
    yaqeenSection: 'Zekerheid & Bewijzen (V&A)',
    librarySection: '15 Encyclopedieën · Al-Azhar',
    volumesWords: (v, c) => `${v} delen · ${c} hoofdstukken`,
  },
  de: {
    libraryIntro: 'Die Bibliothek Großer Gelehrter umfasst 15 vollständige Enzyklopädien nach Al-Azhar-Standard (Großimam Ahmed Al-Tayeb, Imam Al-Shaarawi, Dr. Mustafa Mahmoud, Dr. Zaghloul El-Naggar, Dr. Ratib al-Nabulsi, Dr. Fadel Al-Samarrai u. a.):',
    scholarIntro: (name) => `Hier ist die vollständige Enzyklopädie von ${name}:`,
    scholarChapterIntro: (name) => `Hier ist das passende Kapitel aus der Enzyklopädie von ${name}:`,
    fiqhIntro: 'Hier ist die belegte Antwort aus der Fiqh-as-Sunna-Enzyklopädie:',
    yaqeenQaIntro: 'Eine wichtige Frage! Hier ist die fundierte Antwort aus Gewissheit & Beweise:',
    scholarSection: 'Bibliothek Großer Gelehrter',
    fiqhSection: 'Fiqh as-Sunna',
    yaqeenSection: 'Gewissheit & Beweise (F&A)',
    librarySection: '15 Enzyklopädien · Al-Azhar',
    volumesWords: (v, c) => `${v} Bände · ${c} Kapitel`,
  },
  tr: {
    libraryIntro: 'Büyük Âlimler Kütüphanesi, El-Ezher standardında 15 tam ansiklopediyi bir araya getirir (Büyük İmam Ahmed et-Tayyib, İmam Şa‘râvî, Dr. Mustafa Mahmud, Prof. Dr. Zağlul en-Neccar, Prof. Dr. Ratib en-Nablusi, Prof. Dr. Fâdıl es-Sâmerrâî vd.):',
    scholarIntro: (name) => `${name} için eksiksiz ansiklopedi sayfası:`,
    scholarChapterIntro: (name) => `${name} ansiklopedisinden sorunuzun delilli cevabı:`,
    fiqhIntro: 'Fıkhü’s-Sünne Ansiklopedisi’nden delilli fıkıh özeti:',
    yaqeenQaIntro: 'Çok yerinde bir soru! Yakîn ve Deliller ansiklopedisinden doğrudan cevap:',
    scholarSection: 'Büyük Âlimler Kütüphanesi',
    fiqhSection: 'Fıkhü’s-Sünne',
    yaqeenSection: 'Yakîn ve Deliller (S&C)',
    librarySection: '15 Ansiklopedi · El-Ezher',
    volumesWords: (v, c) => `${v} cilt · ${c} bölüm`,
  },
  id: {
    libraryIntro: 'Perpustakaan Ulama Besar menghimpun 15 ensiklopedia lengkap berstandar Al-Azhar (Imam Besar Ahmad Ath-Thayyib, Imam Asy-Sya’rawi, Dr. Musthafa Mahmud, Prof. Dr. Zaghlul An-Najjar, Prof. Dr. Ratib An-Nabulsi, Prof. Dr. Fadhil As-Samarra’i, dll.):',
    scholarIntro: (name) => `Berikut ensiklopedia lengkap ${name} berstandar Al-Azhar:`,
    scholarChapterIntro: (name) => `Berikut bab sahih dari ensiklopedia ${name} untuk pertanyaan Anda:`,
    fiqhIntro: 'Berikut ringkasan hukum dan dalil dari Ensiklopedia Fikih Sunnah:',
    yaqeenQaIntro: 'Pertanyaan yang sangat baik! Berikut jawaban langsung dari Keyakinan & Bukti:',
    scholarSection: 'Perpustakaan Ulama Besar',
    fiqhSection: 'Fikih Sunnah',
    yaqeenSection: 'Keyakinan & Bukti (Tanya Jawab)',
    librarySection: '15 Ensiklopedia · Al-Azhar',
    volumesWords: (v, c) => `${v} jilid · ${c} bab`,
  },
  it: {
    libraryIntro: 'La Biblioteca dei Grandi Sapienti raccoglie 15 enciclopedie complete secondo Al-Azhar (Grande Imam Ahmed Al-Tayeb, Imam Al-Shaarawi, Dr. Mustafa Mahmoud, Dr. Zaghloul El-Naggar, Dr. Ratib al-Nabulsi, Dr. Fadel Al-Samarrai e altri):',
    scholarIntro: (name) => `Ecco l’enciclopedia completa di ${name} verificata secondo Al-Azhar:`,
    scholarChapterIntro: (name) => `Ecco il capitolo pertinente dall’enciclopedia di ${name}:`,
    fiqhIntro: 'Ecco il chiarimento giuridico con prove da Fiqh della Sunna:',
    yaqeenQaIntro: 'Ottima domanda! Ecco la risposta documentata da Certezza e Prove:',
    scholarSection: 'Biblioteca dei Grandi Sapienti',
    fiqhSection: 'Fiqh della Sunna',
    yaqeenSection: 'Certezza e Prove (D&R)',
    librarySection: '15 Enciclopedie · Al-Azhar',
    volumesWords: (v, c) => `${v} volumi · ${c} capitoli`,
  },
};

function fuzzyContainsPhrase(normalizedText: string, phrase: string): boolean {
  const normPhrase = normalizeArabicText(phrase);
  if (normPhrase.length < 3) return false;
  if (normalizedText.includes(normPhrase)) return true;

  // Typo-tolerant token comparison (Damerau-Levenshtein <= 1 for 4-6 chars, <= 2 for 7+ chars)
  const queryWords = normalizedText.split(' ').filter((w) => w.length >= 3);
  const phraseWords = normPhrase.split(' ').filter((w) => w.length >= 3);
  if (phraseWords.length === 0 || queryWords.length === 0) return false;

  return phraseWords.every((pw) => {
    const maxDist = pw.length >= 7 ? 2 : pw.length >= 4 ? 1 : 0;
    return queryWords.some((qw) => {
      if (qw === pw || qw.includes(pw) || pw.includes(qw)) return true;
      if (maxDist === 0 || Math.abs(qw.length - pw.length) > maxDist) return false;
      return damerauLevenshtein(qw, pw) <= maxDist;
    });
  });
}

function trimClean(text: string, max = 230): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trim()}…`;
}

/**
 * Supercharged 8-language knowledge brain for Rafiqi:
 * Covers all 13 Grand Scholars (39 volumes / 78 chapters), full Fiqh al-Sunnah (12 books),
 * and all 17 Deep Yaqeen articles + their follow-up Q&A objections with typo tolerance.
 */
export function searchRafiqiEncyclopediaBrain(params: {
  userMessage: string;
  replyLocale: AppLocale;
  replyLang: Language;
  mode: 'high_priority' | 'deep_rescue';
}): ChatbotEngineReply | null {
  const { userMessage, replyLocale, replyLang, mode } = params;
  const normRaw = normalizeArabicText(userMessage);
  const rawLower = userMessage.trim().toLowerCase();
  if (normRaw.length < 2) return null;

  const isAr = replyLang === 'ar';
  const copy = LOCALIZED_REPLIES[replyLocale] || LOCALIZED_REPLIES.en;
  const scholarsUi = SCHOLARS_UI_I18N[replyLocale] || SCHOLARS_UI_I18N.en;
  const semanticExp = expandRafiqiSemanticQuery(userMessage);

  // 0. Newly Added Core Encyclopedias (Hadith Qudsi, Verified Duas, Verified Fatwas, Seerah & Companions, Nawawi 40, Path to Allah, 99 Names)
  const newEncHits: Array<ChatbotFindingItem & { score: number; introAr: string; introEn: string; isFatwa?: boolean }> = [];

  // 0a. Authentic Hadith Qudsi (Sahih al-Bukhari & Muslim)
  const asksQudsiBroad =
    fuzzyContainsPhrase(normRaw, 'الاحاديث القدسية') ||
    fuzzyContainsPhrase(normRaw, 'حديث قدسي') ||
    rawLower.includes('hadith qudsi') ||
    rawLower.includes('sacred hadith');
  for (const hq of AUTHENTIC_HADITH_QUDSI) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${hq.titleAr} ${hq.titleEn}`,
      subtitle: `${hq.narratorAr} ${hq.sourceAr}`,
      body: `${hq.textAr} ${hq.textEn} ${hq.insightAr} ${hq.insightEn}`,
    });
    const sc = (m?.score || 0) + (asksQudsiBroad ? 32 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:qudsi:${hq.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'الأحاديث القدسية الصحيحة' : 'Authentic Hadith Qudsi',
        reference: `${isAr ? hq.titleAr : hq.titleEn} · ${isAr ? hq.sourceAr : hq.sourceEn}`,
        snippet: trimClean(
          `${isAr ? hq.textAr : hq.textEn} — ${isAr ? hq.insightAr : hq.insightEn}`,
          280
        ),
        route: { view: 'encyclopedia', slug: 'hadith', branchId: 'qudsi' },
        score: sc + 6,
        introAr: 'إليك من «الأحاديث القدسية الصحيحة» الموثّقة في الصحيحين (البخاري ومسلم):',
        introEn: 'Here from our Verified Hadith Qudsi (Sahih al-Bukhari & Muslim):',
      });
    }
  }

  // 0b. Comprehensive Verified Duas (Quran & Sahih Sunnah — with Quranic Surah/Ayah ref for Sheikh Jibril audio!)
  const asksDuaBroad =
    fuzzyContainsPhrase(normRaw, 'الدعاء المستجاب') ||
    fuzzyContainsPhrase(normRaw, 'اوقات الدعاء') ||
    fuzzyContainsPhrase(normRaw, 'ساعة الجمعة') ||
    fuzzyContainsPhrase(normRaw, 'الاسم الاعظم') ||
    fuzzyContainsPhrase(normRaw, 'اسم الله الاعظم') ||
    fuzzyContainsPhrase(normRaw, 'الرقية الشرعية') ||
    fuzzyContainsPhrase(normRaw, 'رقية العين') ||
    fuzzyContainsPhrase(normRaw, 'رقية الحسد') ||
    fuzzyContainsPhrase(normRaw, 'دعاء السفر') ||
    fuzzyContainsPhrase(normRaw, 'دعاء المطر') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الزواج') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الذرية') ||
    fuzzyContainsPhrase(normRaw, 'عيادة المريض') ||
    fuzzyContainsPhrase(normRaw, 'الصلاة الابراهيمية') ||
    fuzzyContainsPhrase(normRaw, 'صيغ الصلاة على النبي') ||
    fuzzyContainsPhrase(normRaw, 'جوامع الدعاء') ||
    fuzzyContainsPhrase(normRaw, 'دعاء القنوت') ||
    fuzzyContainsPhrase(normRaw, 'قنوت الوتر') ||
    fuzzyContainsPhrase(normRaw, 'دعاء المتوفى') ||
    fuzzyContainsPhrase(normRaw, 'دعاء للميت') ||
    fuzzyContainsPhrase(normRaw, 'صلاة الجنازة') ||
    fuzzyContainsPhrase(normRaw, 'فوق القبر') ||
    fuzzyContainsPhrase(normRaw, 'زيارة القبور') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الرزق') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الشفاء') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الكرب') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الهم') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الاستخارة') ||
    rawLower.includes('authentic dua') ||
    rawLower.includes('greatest name') ||
    rawLower.includes('ruqyah') ||
    rawLower.includes('travel dua') ||
    rawLower.includes('marriage dua') ||
    rawLower.includes('visiting sick') ||
    rawLower.includes('ibrahimi') ||
    rawLower.includes('salawat') ||
    rawLower.includes('qunut') ||
    rawLower.includes('deceased') ||
    rawLower.includes('janazah') ||
    rawLower.includes('answered dua');

  const asksQunut =
    fuzzyContainsPhrase(normRaw, 'قنوت') ||
    fuzzyContainsPhrase(normRaw, 'الوتر') ||
    rawLower.includes('qunut');
  const asksDeceased =
    fuzzyContainsPhrase(normRaw, 'متوفى') ||
    fuzzyContainsPhrase(normRaw, 'الميت') ||
    fuzzyContainsPhrase(normRaw, 'القبر') ||
    fuzzyContainsPhrase(normRaw, 'الجنازة') ||
    fuzzyContainsPhrase(normRaw, 'الدفن') ||
    rawLower.includes('deceased') ||
    rawLower.includes('grave') ||
    rawLower.includes('janazah');
  const asksAnsweredTimes =
    fuzzyContainsPhrase(normRaw, 'اوقات الدعاء') ||
    fuzzyContainsPhrase(normRaw, 'ابواب الدعاء') ||
    fuzzyContainsPhrase(normRaw, 'الدعاء المستجاب') ||
    fuzzyContainsPhrase(normRaw, 'ساعة الجمعة') ||
    fuzzyContainsPhrase(normRaw, 'الثلث الاخير') ||
    rawLower.includes('answered dua');
  const asksGreatestName =
    fuzzyContainsPhrase(normRaw, 'الاسم الاعظم') ||
    fuzzyContainsPhrase(normRaw, 'اسم الله الاعظم') ||
    fuzzyContainsPhrase(normRaw, 'حديث بريدة') ||
    fuzzyContainsPhrase(normRaw, 'دعوة ذي النون') ||
    fuzzyContainsPhrase(normRaw, 'الحي القيوم') ||
    rawLower.includes('greatest name') ||
    rawLower.includes('ism al-azam');
  const asksRuqyah =
    fuzzyContainsPhrase(normRaw, 'الرقية') ||
    fuzzyContainsPhrase(normRaw, 'رقية شرعية') ||
    fuzzyContainsPhrase(normRaw, 'رقية العين') ||
    fuzzyContainsPhrase(normRaw, 'الحسد') ||
    fuzzyContainsPhrase(normRaw, 'باسم الله ارقيك') ||
    rawLower.includes('ruqyah') ||
    rawLower.includes('evil eye');
  const asksTravelWeather =
    fuzzyContainsPhrase(normRaw, 'دعاء السفر') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الركوب') ||
    fuzzyContainsPhrase(normRaw, 'دعاء المطر') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الرعد') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الريح') ||
    fuzzyContainsPhrase(normRaw, 'دخول البيت') ||
    fuzzyContainsPhrase(normRaw, 'الخروج من البيت') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الهلال') ||
    fuzzyContainsPhrase(normRaw, 'الكسوف') ||
    rawLower.includes('travel dua') ||
    rawLower.includes('rain dua');
  const asksMarriageOffspring =
    fuzzyContainsPhrase(normRaw, 'دعاء الزواج') ||
    fuzzyContainsPhrase(normRaw, 'بارك الله لك') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الذرية') ||
    fuzzyContainsPhrase(normRaw, 'الذرية الصالحة') ||
    fuzzyContainsPhrase(normRaw, 'المولود') ||
    fuzzyContainsPhrase(normRaw, 'قرة اعين') ||
    rawLower.includes('marriage dua') ||
    rawLower.includes('offspring');
  const asksVisitingSick =
    fuzzyContainsPhrase(normRaw, 'عيادة المريض') ||
    fuzzyContainsPhrase(normRaw, 'زيارة المريض') ||
    fuzzyContainsPhrase(normRaw, 'لا بأس طهور') ||
    fuzzyContainsPhrase(normRaw, 'الاحتضار') ||
    fuzzyContainsPhrase(normRaw, 'تلقين المحتضر') ||
    rawLower.includes('visiting sick') ||
    rawLower.includes('visit the sick');
  const asksSalawat =
    fuzzyContainsPhrase(normRaw, 'الصلاة الابراهيمية') ||
    fuzzyContainsPhrase(normRaw, 'صيغ الصلاة على النبي') ||
    fuzzyContainsPhrase(normRaw, 'الصلاة على النبي') ||
    rawLower.includes('salawat') ||
    rawLower.includes('ibrahimi');
  const asksPropheticJawami =
    fuzzyContainsPhrase(normRaw, 'جوامع الدعاء') ||
    fuzzyContainsPhrase(normRaw, 'الدعاء النبوي') ||
    rawLower.includes('jawami');
  const asksFutuhatRabbaniyyah =
    fuzzyContainsPhrase(normRaw, 'الفتوحات الربانية') ||
    fuzzyContainsPhrase(normRaw, 'فتوحات ربانية') ||
    fuzzyContainsPhrase(normRaw, 'ابن علان') ||
    fuzzyContainsPhrase(normRaw, 'الاذكار النووية') ||
    fuzzyContainsPhrase(normRaw, 'شرح الاذكار') ||
    rawLower.includes('futuhat rabbaniyyah') ||
    rawLower.includes('ibn allan');

  for (const d of COMPREHENSIVE_VERIFIED_DUAS) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${d.titleAr} ${d.titleEn}`,
      subtitle: `${d.sourceAr} ${d.sourceEn}`,
      body: `${d.textAr} ${d.textEn} ${d.noteAr} ${d.noteEn}`,
    });
    const volBoost =
      (asksQunut && d.volume === 'qunut' ? 32 : 0) +
      (asksDeceased && d.volume === 'deceased_janazah_grave' ? 32 : 0) +
      (asksAnsweredTimes && d.volume === 'answered_dua_times' ? 32 : 0) +
      (asksGreatestName && d.volume === 'greatest_name' ? 36 : 0) +
      (asksFutuhatRabbaniyyah && d.volume === 'futuhat_rabbaniyyah' ? 38 : 0) +
      (asksRuqyah && d.volume === 'ruqyah_shariyyah' ? 36 : 0) +
      (asksTravelWeather && d.volume === 'travel_home_weather' ? 34 : 0) +
      (asksMarriageOffspring && d.volume === 'marriage_offspring' ? 34 : 0) +
      (asksVisitingSick && d.volume === 'visiting_sick' ? 34 : 0) +
      (asksSalawat && d.volume === 'salawat' ? 34 : 0) +
      (asksPropheticJawami && d.volume === 'prophetic_jawami' ? 28 : 0);
    const sc = (m?.score || 0) + (asksDuaBroad ? 22 : 0) + volBoost;
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:dua:${d.id}`,
        kind: d.quranRef ? 'quran' : 'entry',
        surahNumber: d.quranRef?.surah,
        ayahNumber: d.quranRef?.fromAyah,
        sectionLabel: isAr ? 'موسوعة الأدعية والأذكار الجامعة' : 'Verified Duas & Adhkar Encyclopedia',
        reference: `${isAr ? d.titleAr : d.titleEn} · ${isAr ? d.sourceAr : d.sourceEn}`,
        snippet: trimClean(`${isAr ? d.textAr : d.textEn} — ${isAr ? d.noteAr : d.noteEn}`, 280),
        route: { view: 'encyclopedia', slug: 'adhkar', branchId: d.id },
        score: sc + 6,
        introAr: 'إليك من «موسوعة الأدعية والأذكار الجامعة» الصحيحة من القرآن والسنة النبوية:',
        introEn: 'Here from our Verified Quran & Sunnah Duas Encyclopedia:',
      });
    }
  }

  // 0b1. Daily Hisn al-Muslim Adhkar, Morning/Evening/Sleep/Post-Prayer, Khatm al-Quran & Surah Yasin
  for (const item of ALL_DAILY_ADHKAR_FOR_SEARCH) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${item.title} ${item.titleEn}`,
      subtitle: `${item.virtueAndSource} ${item.virtueAndSourceEn}`,
      body: `${item.arabicText} ${item.textEn}`,
    });
    const sc = (m?.score || 0) + (asksDuaBroad ? 14 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 20)) {
      newEncHits.push({
        id: `tool:hisn-daily:${item.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'الأذكار اليومية وحصن المسلم' : 'Daily Adhkar & Hisn al-Muslim',
        reference: `${isAr ? item.title : item.titleEn} · ${isAr ? item.virtueAndSource : item.virtueAndSourceEn}`,
        snippet: trimClean(isAr ? item.arabicText : item.textEn || item.arabicText, 260),
        route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' },
        score: sc + 4,
        introAr: 'إليك من قسم «الأذكار اليومية وحصن المسلم» مع الاستماع الصوتي:',
        introEn: 'Here from the Daily Adhkar & Hisn al-Muslim section with audio recitation:',
      });
    }
  }

  // 0b2. Sheikh Muhammad Metwalli Al-Shaarawi Authentic Voice & Text Supplications (24 recorded Duas)
  const asksShaarawiDua =
    fuzzyContainsPhrase(normRaw, 'ادعية الشعراوي') ||
    fuzzyContainsPhrase(normRaw, 'ادعية الشيخ الشعراوي') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الشعراوي') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الشيخ الشعراوي') ||
    fuzzyContainsPhrase(normRaw, 'مناجاة الشعراوي') ||
    ((fuzzyContainsPhrase(normRaw, 'الشعراوي') || rawLower.includes('shaarawi') || rawLower.includes('shaarawy')) &&
      (asksDuaBroad ||
        fuzzyContainsPhrase(normRaw, 'عرفات') ||
        fuzzyContainsPhrase(normRaw, 'عاصيك') ||
        fuzzyContainsPhrase(normRaw, 'نخلو عن نظرك') ||
        fuzzyContainsPhrase(normRaw, 'سترك لعيوبنا') ||
        fuzzyContainsPhrase(normRaw, 'تبسط لساني')));

  for (const sd of SHAARAWI_DUAS) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${sd.titleAr} ${sd.titleEn} أدعية الشيخ الشعراوي`,
      subtitle: `${sd.contextAr} ${sd.contextEn}`,
      body: `${sd.textAr} ${sd.textEn}`,
    });
    const sc = (m?.score || 0) + (asksShaarawiDua ? 42 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      newEncHits.push({
        id: `tool:shaarawi-dua:${sd.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'أدعية الشيخ الشعراوي (صوت ونص)' : 'Sheikh Al-Shaarawi Duas (Voice & Text)',
        reference: isAr
          ? `${sd.titleAr} · الإمام محمد متولي الشعراوي`
          : `${sd.titleEn} · Imam Muhammad Metwalli Al-Shaarawi`,
        snippet: trimClean(
          isAr ? `${sd.textAr} — ${sd.contextAr}` : `${sd.textEn} — ${sd.contextEn}`,
          320
        ),
        route: { view: 'encyclopedia', slug: 'adhkar', branchId: sd.id },
        score: sc + (asksShaarawiDua ? 18 : 8),
        introAr: 'إليك من باب «أدعية الشيخ الشعراوي» بصوت فضيلة الإمام محمد متولي الشعراوي ونصها الكامل:',
        introEn: 'Here from “Sheikh Al-Shaarawi Duas” with authentic voice recording and full text:',
      });
    }
  }

  // 0c. Verified Fatwas (104 Fatwas: Grand Imam Ahmed el-Tayeb, Dar al-Ifta, Al-Azhar, OIC Fiqh Academy, Abroad Councils, Senior Scholars)
  const asksTayebFatwa =
    fuzzyContainsPhrase(normRaw, 'احمد الطيب') ||
    fuzzyContainsPhrase(normRaw, 'الامام الاكبر') ||
    fuzzyContainsPhrase(normRaw, 'شيخ الازهر') ||
    fuzzyContainsPhrase(normRaw, 'الكد والسعاية') ||
    rawLower.includes('tayeb');
  const asksAbroadFatwa =
    fuzzyContainsPhrase(normRaw, 'فقه المغتربين') ||
    fuzzyContainsPhrase(normRaw, 'المغتربين') ||
    fuzzyContainsPhrase(normRaw, 'الاقليات') ||
    fuzzyContainsPhrase(normRaw, 'المجلس الاوروبي') ||
    fuzzyContainsPhrase(normRaw, 'لحم حلال') ||
    fuzzyContainsPhrase(normRaw, 'الجيلاتين') ||
    fuzzyContainsPhrase(normRaw, 'التمويل العقاري') ||
    fuzzyContainsPhrase(normRaw, 'الصيام في اوروبا') ||
    rawLower.includes('halal meat') ||
    rawLower.includes('mortgage') ||
    rawLower.includes('muslims abroad');
  const asksFatwaBroad =
    asksTayebFatwa ||
    asksAbroadFatwa ||
    fuzzyContainsPhrase(normRaw, 'الفتاوى') ||
    fuzzyContainsPhrase(normRaw, 'دار الافتاء') ||
    fuzzyContainsPhrase(normRaw, 'مجمع الفقه') ||
    fuzzyContainsPhrase(normRaw, 'كفارة اليمين') ||
    fuzzyContainsPhrase(normRaw, 'الحلف بالطلاق') ||
    fuzzyContainsPhrase(normRaw, 'صك الاضحية') ||
    fuzzyContainsPhrase(normRaw, 'الوصية الواجبة') ||
    fuzzyContainsPhrase(normRaw, 'العقيقة') ||
    fuzzyContainsPhrase(normRaw, 'صلاة الاستخارة') ||
    fuzzyContainsPhrase(normRaw, 'سجدة التلاوة') ||
    fuzzyContainsPhrase(normRaw, 'المراهنات الالكترونية') ||
    fuzzyContainsPhrase(normRaw, 'فقه الصيام') ||
    fuzzyContainsPhrase(normRaw, 'الاعتكاف') ||
    rawLower.includes('fatwa') ||
    rawLower.includes('kaffarah') ||
    rawLower.includes('udhiyah') ||
    rawLower.includes('sukuk');
  for (const fw of VERIFIED_FATWAS) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${fw.questionAr} ${fw.questionEn}`,
      subtitle: `${fw.rulingSummaryAr} ${fw.rulingSummaryEn} ${fw.sourceRefAr}`,
      body: `${fw.detailsAr} ${fw.detailsEn} ${fw.evidenceAr} ${fw.sourceRefEn}`,
    });
    const authBoost =
      (asksTayebFatwa && fw.authority === 'grand_imam_tayeb' ? 22 : 0) +
      (asksAbroadFatwa && fw.authority === 'abroad_minorities' ? 22 : 0);
    const sc = (m?.score || 0) + (asksFatwaBroad ? 22 : 0) + authBoost;
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:fatwa:${fw.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'موسوعة الفتاوى والأحكام الكبرى' : 'Grand Verified Fatwas Encyclopedia',
        reference: `${isAr ? fw.questionAr : fw.questionEn} (${isAr ? fw.sourceRefAr : fw.sourceRefEn})`,
        snippet: trimClean(
          `${isAr ? fw.rulingSummaryAr : fw.rulingSummaryEn} — ${isAr ? fw.detailsAr : fw.detailsEn}`,
          280
        ),
        route: { view: 'encyclopedia', slug: 'fiqh', branchId: fw.id },
        score: sc + 8,
        introAr:
          'إليك الإجابة الشرعية الموثّقة من «موسوعة الفتاوى والأحكام الكبرى» (الإمام الأكبر أ.د. أحمد الطيب ودار الإفتاء والأزهر ومجمع الفقه الدولي وفقه المغتربين):',
        introEn:
          'Here is the verified ruling from our Grand Fatwas Encyclopedia (Grand Imam Dr. Ahmed el-Tayeb, Dar al-Ifta, Al-Azhar, OIC Fiqh Academy & Muslims Abroad Councils):',
        isFatwa: true,
      });
    }
  }

  // 0d. Prophetic Shama'il (Al-Tirmidhi, Qadi Iyad's Al-Shifa, Nadrat al-Na'im & Zad al-Ma'ad), Ghazawat, Sahabah, Khulafa, Mothers of the Believers
  const asksShamail =
    fuzzyContainsPhrase(normRaw, 'الشمائل المحمدية') ||
    fuzzyContainsPhrase(normRaw, 'الشمائل') ||
    fuzzyContainsPhrase(normRaw, 'وصف الرسول') ||
    fuzzyContainsPhrase(normRaw, 'وصف النبي') ||
    fuzzyContainsPhrase(normRaw, 'صفة النبي') ||
    fuzzyContainsPhrase(normRaw, 'حب الرسول') ||
    fuzzyContainsPhrase(normRaw, 'حب رسول الله') ||
    fuzzyContainsPhrase(normRaw, 'حب النبي') ||
    fuzzyContainsPhrase(normRaw, 'في حب رسول الله') ||
    fuzzyContainsPhrase(normRaw, 'طباع الرسول') ||
    fuzzyContainsPhrase(normRaw, 'ابتسامة النبي') ||
    rawLower.includes('shamail') ||
    rawLower.includes('love of the prophet') ||
    rawLower.includes('prophet character');
  for (const sh of PROPHETIC_SHAMAIL) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${sh.titleAr} ${sh.titleEn}`,
      subtitle: `${sh.sourceAr} ${sh.sourceEn}`,
      body: `${sh.summaryAr} ${sh.summaryEn} ${sh.evidenceAr} ${sh.evidenceEn}`,
    });
    const sc = (m?.score || 0) + (asksShamail ? 58 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:shamail:${sh.id}`,
        kind: sh.quranRef ? 'quran' : 'entry',
        surahNumber: sh.quranRef?.surah,
        ayahNumber: sh.quranRef?.ayah,
        sectionLabel: isAr
          ? 'السيرة · الشمائل المحمدية وحبّ رسول الله ﷺ'
          : 'Seerah · Al-Shama’il & Love of the Prophet ﷺ',
        reference: isAr ? sh.titleAr : sh.titleEn,
        snippet: trimClean(`${isAr ? sh.summaryAr : sh.summaryEn} · ${isAr ? sh.evidenceAr : sh.evidenceEn}`, 280),
        route: { view: 'encyclopedia', slug: 'seerah', branchId: sh.id },
        score: sc + 8,
        introAr:
          'إليك من باب «الشمائل المحمدية وحبّ رسول الله ﷺ» الموسّع (١٦ باباً — الترمذي والقاضي عياض ونضرة النعيم وزاد المعاد):',
        introEn:
          'Here from the expanded Al-Shama’il & Love of the Prophet ﷺ encyclopedia (16 verified chapters — Al-Tirmidhi, Qadi Iyad, Nadrat al-Na’im & Zad al-Ma’ad):',
      });
    }
  }

  const asksGhazawat =
    fuzzyContainsPhrase(normRaw, 'غزوات الرسول') ||
    fuzzyContainsPhrase(normRaw, 'غزوة') ||
    fuzzyContainsPhrase(normRaw, 'فتح مكة') ||
    rawLower.includes('ghazwah') ||
    rawLower.includes('battle of badr');
  for (const gz of PROPHETIC_GHAZAWAT) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${gz.nameAr} ${gz.nameEn}`,
      subtitle: `${gz.yearAr} ${gz.locationAr}`,
      body: `${gz.summaryAr} ${gz.summaryEn} ${gz.lessonsAr.join(' ')}`,
    });
    const sc = (m?.score || 0) + (asksGhazawat ? 24 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:ghazwah:${gz.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'غزوات الرسول ﷺ والفتوحات' : 'Prophetic Ghazawat & Conquests',
        reference: `${isAr ? gz.nameAr : gz.nameEn} (${isAr ? gz.yearAr : gz.yearEn})`,
        snippet: trimClean(isAr ? gz.summaryAr : gz.summaryEn, 280),
        route: { view: 'encyclopedia', slug: 'seerah', branchId: gz.id },
        score: sc + 6,
        introAr: 'إليك من موسوعة «السيرة النبوية والغزوات والمشاهد الكبرى» الموثّقة:',
        introEn: 'Here from our Verified Prophetic Seerah & Major Ghazawat:',
      });
    }
  }

  // 0d-bis. Full 63-Year Chronological Seerah Book (20 Chapters — Sahihayn, Ibn Hisham & Al-Raheeq Al-Makhtoum)
  const asksSeerahTimeline =
    fuzzyContainsPhrase(normRaw, 'السيرة النبوية') ||
    fuzzyContainsPhrase(normRaw, 'الرحيق المختوم') ||
    fuzzyContainsPhrase(normRaw, 'مولد النبي') ||
    fuzzyContainsPhrase(normRaw, 'رضاعة النبي') ||
    fuzzyContainsPhrase(normRaw, 'ثويبة') ||
    fuzzyContainsPhrase(normRaw, 'حليمة السعدية') ||
    fuzzyContainsPhrase(normRaw, 'شق الصدر') ||
    fuzzyContainsPhrase(normRaw, 'عام الحزن') ||
    fuzzyContainsPhrase(normRaw, 'شعب ابي طالب') ||
    fuzzyContainsPhrase(normRaw, 'بيعة العقبة') ||
    fuzzyContainsPhrase(normRaw, 'صحيفة المدينة') ||
    fuzzyContainsPhrase(normRaw, 'رسائل النبي للملوك') ||
    fuzzyContainsPhrase(normRaw, 'حجة الوداع') ||
    rawLower.includes('seerah') ||
    rawLower.includes('raheeq') ||
    rawLower.includes('thuwaybah') ||
    rawLower.includes('halimah');
  for (const ms of SEERAH_MILESTONES) {
    const factsText = (ms.dossierFacts || [])
      .map((f) => `${f.labelAr} ${f.valueAr} ${f.labelEn} ${f.valueEn}`)
      .join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ms.titleAr} ${ms.titleEn} ${ms.yearLabelAr} ${ms.yearLabelEn}`,
      subtitle: `${ms.locationAr} ${ms.locationEn} ${ms.keywords.join(' ')}`,
      body: `${ms.summaryAr} ${ms.summaryEn} ${factsText} ${ms.lessonsAr.join(' ')}`,
    });
    const kwHit = ms.keywords.some((kw) => fuzzyContainsPhrase(normRaw, normalizeArabicText(kw)));
    const sc = (m?.score || 0) + (kwHit ? 22 : 0) + (asksSeerahTimeline ? 14 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:seerah-ch:${ms.id}`,
        kind: ms.quranVerse ? 'quran' : 'entry',
        surahNumber: ms.quranVerse?.surah,
        ayahNumber: ms.quranVerse?.fromAyah,
        sectionLabel: isAr ? 'السيرة النبوية (الرحيق المختوم والصحيحين)' : 'Chronological Seerah (63 Years)',
        reference: `${isAr ? ms.titleAr : ms.titleEn} · ${isAr ? ms.yearLabelAr : ms.yearLabelEn}`,
        snippet: trimClean(
          isAr
            ? `${ms.summaryAr.replace(/\n+/g, ' ')} — المصدر: ${ms.sourceAr}`
            : `${ms.summaryEn} — Source: ${ms.sourceEn}`,
          310
        ),
        route: { view: 'encyclopedia', slug: 'seerah', branchId: ms.id },
        score: sc + 8,
        introAr: 'إليك من فصول «موسوعة السيرة النبوية الكاملة» الموثّقة من الصحيحين وسيرة ابن هشام والرحيق المختوم:',
        introEn: 'Here from our Complete 63-Year Chronological Seerah (Sahihayn, Ibn Hisham & Al-Raheeq Al-Makhtoum):',
      });
    }
  }

  const asksProphets =
    fuzzyContainsPhrase(normRaw, 'شجرة النبوة') ||
    fuzzyContainsPhrase(normRaw, 'شجرة الانبياء') ||
    fuzzyContainsPhrase(normRaw, 'قصص الانبياء') ||
    fuzzyContainsPhrase(normRaw, 'موسوعة الانبياء') ||
    fuzzyContainsPhrase(normRaw, 'بطاقة تعريفية') ||
    fuzzyContainsPhrase(normRaw, 'اولو العزم') ||
    fuzzyContainsPhrase(normRaw, 'أولو العزم') ||
    rawLower.includes('prophets tree') ||
    rawLower.includes('ulul azm') ||
    rawLower.includes('25 prophets');
  const asksProphetIdentityDetails =
    fuzzyContainsPhrase(normRaw, 'ابو') ||
    fuzzyContainsPhrase(normRaw, 'والد') ||
    fuzzyContainsPhrase(normRaw, 'ام ') ||
    fuzzyContainsPhrase(normRaw, 'والدة') ||
    fuzzyContainsPhrase(normRaw, 'زوجة') ||
    fuzzyContainsPhrase(normRaw, 'زوجات') ||
    fuzzyContainsPhrase(normRaw, 'ابناء') ||
    fuzzyContainsPhrase(normRaw, 'اولاد') ||
    fuzzyContainsPhrase(normRaw, 'نسب') ||
    fuzzyContainsPhrase(normRaw, 'دفن') ||
    fuzzyContainsPhrase(normRaw, 'قبر') ||
    fuzzyContainsPhrase(normRaw, 'ولد') ||
    fuzzyContainsPhrase(normRaw, 'مات') ||
    fuzzyContainsPhrase(normRaw, 'عمر') ||
    rawLower.includes('father') ||
    rawLower.includes('mother') ||
    rawLower.includes('wife') ||
    rawLower.includes('children') ||
    rawLower.includes('buried') ||
    rawLower.includes('born');

  for (const pr of QURANIC_PROPHETS) {
    const deep = PROPHETS_DEEP_RECORDS[pr.id];
    const idRec = deep?.identity;
    const identityIndexText = idRec
      ? `${idRec.fullNameAr} ${idRec.fatherAr} ${idRec.motherAr} ${idRec.tribeOrLineageAr} ${idRec.spousesAr} ${idRec.childrenAr} ${idRec.birthPlaceAr} ${idRec.lifespanOrMissionAr} ${idRec.deathPlaceAr} ${idRec.fullNameEn} ${idRec.fatherEn} ${idRec.motherEn} ${idRec.spousesEn} ${idRec.childrenEn} ${idRec.birthPlaceEn} ${idRec.deathPlaceEn}`
      : '';
    const chaptersIndexText = deep
      ? deep.chapters
          .map((c) => `${c.headingAr} ${c.paragraphsAr.join(' ')} ${c.headingEn} ${c.paragraphsEn.join(' ')}`)
          .join(' ')
      : '';
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${pr.nameAr} ${pr.nameEn} ${pr.titleAr} ${pr.titleEn}`,
      subtitle: `${pr.nationAr} ${pr.regionAr} ${pr.lineageAr} ${pr.keywords.join(' ')}`,
      body: `${pr.summaryAr} ${pr.summaryEn} ${identityIndexText} ${chaptersIndexText} ${pr.biographyAr.join(' ')} ${pr.miraclesAr.join(' ')}`,
    });
    const kwHit = pr.keywords.some((kw) => fuzzyContainsPhrase(normRaw, normalizeArabicText(kw)));
    const nameDirectHit =
      fuzzyContainsPhrase(normRaw, normalizeArabicText(pr.nameAr)) ||
      rawLower.includes(pr.nameEn.toLowerCase());
    const sc =
      (m?.score || 0) +
      (kwHit ? 20 : 0) +
      (nameDirectHit ? 18 : 0) +
      (asksProphets && pr.isUlulAzm ? 18 : 0);

    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      const identityBriefAr =
        idRec && asksProphetIdentityDetails
          ? `النسب: ${idRec.tribeOrLineageAr} · الأب: ${idRec.fatherAr} · الأم: ${idRec.motherAr} · الزوجة/الزوجات: ${idRec.spousesAr} · الأبناء: ${idRec.childrenAr} · المولد: ${idRec.birthPlaceAr} · الوفاة/المدفن: ${idRec.deathPlaceAr}.`
          : `${pr.summaryAr} — ﴿${pr.quranVerse.arabicText}﴾ (${pr.quranVerse.referenceAr})`;
      const identityBriefEn =
        idRec && asksProphetIdentityDetails
          ? `Lineage: ${idRec.tribeOrLineageEn} · Father: ${idRec.fatherEn} · Mother: ${idRec.motherEn} · Spouses: ${idRec.spousesEn} · Children: ${idRec.childrenEn} · Birthplace: ${idRec.birthPlaceEn} · Passing: ${idRec.deathPlaceEn}.`
          : `${pr.summaryEn} — "${pr.quranVerse.translationEn}" (${pr.quranVerse.referenceEn})`;

      newEncHits.push({
        id: `tool:prophet:${pr.id}`,
        kind: 'quran',
        surahNumber: pr.quranVerse.surah,
        ayahNumber: pr.quranVerse.fromAyah,
        sectionLabel: isAr ? 'موسوعة الأنبياء وقصص القرآن' : 'Prophets & Quranic Stories',
        reference: isAr
          ? `نبي الله ${pr.nameAr} ${pr.honorificAr} · ${pr.titleAr}`
          : `Prophet ${pr.nameEn} · ${pr.titleEn}`,
        snippet: trimClean(isAr ? identityBriefAr : identityBriefEn, 340),
        route: {
          view: 'encyclopedia',
          slug: 'prophets',
          branchId: nameDirectHit
            ? `prophet:${pr.id}`
            : pr.isUlulAzm && asksProphets
              ? 'ulul-azm'
              : 'tree',
        },
        score: sc + (nameDirectHit ? 22 : 9),
        introAr: 'إليك من «موسوعة الأنبياء وقصص القرآن وشجرة النبوة» وبطاقاتها التعريفية الموثّقة:',
        introEn: 'Here from Al-Zahid’s Verified Encyclopedia of Prophets & Quranic Stories:',
      });
    }
  }

  // 0d1. Quranic Facts & Lataif (90 Verified Q&A — fixes voice/dialect typos like "صورة" for "سورة" & "بسملتين")
  const lataifNormalizedMsg = userMessage
    .replace(/\bالصورة\b|\bالصوره\b/g, 'السورة')
    .replace(/\bصورة\b|\bصوره\b/g, 'سورة')
    .replace(/\bمفيهاش\b|\bمافيهاش\b/g, 'بدون بلا لا تبدأ')
    .replace(/\bبسملتين\b/g, 'بسملتين بسملتان البسملة مرتين');
  const normLataifRaw = normalizeArabicText(lataifNormalizedMsg);
  const asksLataifBroad =
    fuzzyContainsPhrase(normLataifRaw, 'لطائف القران') ||
    fuzzyContainsPhrase(normLataifRaw, 'حقائق القران') ||
    fuzzyContainsPhrase(normLataifRaw, 'معلومات قرانية') ||
    rawLower.includes('quran facts') ||
    rawLower.includes('quran trivia');

  for (const lf of QURAN_LATAIF_FACTS) {
    const m = scoreDocumentAgainstQuery(lataifNormalizedMsg, {
      title: `${lf.questionAr} ${lf.questionEn} ${lf.answerAr} ${lf.answerEn}`,
      subtitle: lf.keywords.join(' '),
      body: `${lf.detailAr} ${lf.detailEn} ${lf.verseRefAr || ''}`,
    });
    const exactKwHit = lf.keywords.some((kw) => {
      const nkw = normalizeArabicText(kw);
      return nkw.length >= 4 && (normLataifRaw.includes(nkw) || fuzzyContainsPhrase(normLataifRaw, nkw));
    });
    const sc = (m?.score || 0) + (exactKwHit ? 48 : 0) + (asksLataifBroad ? 18 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      newEncHits.push({
        id: `tool:lataif:${lf.id}`,
        kind: lf.surahNumber ? 'quran' : 'entry',
        surahNumber: lf.surahNumber,
        ayahNumber: lf.ayahNumber,
        sectionLabel: isAr ? 'لطائف وحقائق القرآن الكريم (سؤال وجواب)' : 'Quranic Facts & Lataif (Q&A)',
        reference: isAr ? `${lf.questionAr}` : `${lf.questionEn}`,
        snippet: trimClean(
          isAr
            ? `الجواب الموثّق: ${lf.answerAr}. ${lf.detailAr}`
            : `Verified Answer: ${lf.answerEn}. ${lf.detailEn}`,
          360
        ),
        route: { view: 'encyclopedia', slug: 'tafsir', branchId: 'tafsir-lataif' },
        score: sc + (exactKwHit ? 28 : 10),
        introAr: 'إليك الإجابة الموثّقة مباشرةً من باب «لطائف وحقائق القرآن الكريم» في التفسير وعلوم القرآن:',
        introEn: 'Here is the verified answer from Al-Zahid’s Quranic Facts & Lataif:',
      });
    }
  }

  // 0d2. 24 Verified Non-Prophet Quranic Stories (Al-Kahf, Dhul-Qarnayn, Luqman, Maryam, Asiyah, Bilqis, Uzair, Khawlah, etc.)
  const asksKidsIntent =
    fuzzyContainsPhrase(normRaw, 'اطفال') ||
    fuzzyContainsPhrase(normRaw, 'للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'طفل') ||
    fuzzyContainsPhrase(normRaw, 'براعم') ||
    fuzzyContainsPhrase(normRaw, 'مصورة') ||
    fuzzyContainsPhrase(normRaw, 'مصوره') ||
    rawLower.includes('for kids') ||
    rawLower.includes('children') ||
    rawLower.includes('picture book') ||
    rawLower.includes('illustrated');

  const asksCartoonCinemaIntent =
    fuzzyContainsPhrase(normRaw, 'كرتون') ||
    fuzzyContainsPhrase(normRaw, 'رسوم متحركة') ||
    fuzzyContainsPhrase(normRaw, 'رسوم متحركه') ||
    fuzzyContainsPhrase(normRaw, 'مسلسل') ||
    fuzzyContainsPhrase(normRaw, 'صلصال') ||
    fuzzyContainsPhrase(normRaw, 'الصلصال') ||
    fuzzyContainsPhrase(normRaw, 'زينب زمزم') ||
    fuzzyContainsPhrase(normRaw, 'المبشرون بالجنة') ||
    fuzzyContainsPhrase(normRaw, 'المبشرين بالجنة') ||
    fuzzyContainsPhrase(normRaw, 'حبيب الله') ||
    fuzzyContainsPhrase(normRaw, 'كليم الله') ||
    fuzzyContainsPhrase(normRaw, 'خليل الله') ||
    fuzzyContainsPhrase(normRaw, 'المسلم الصغير') ||
    fuzzyContainsPhrase(normRaw, 'علماء المسلمين') ||
    fuzzyContainsPhrase(normRaw, 'ابن الهيثم') ||
    fuzzyContainsPhrase(normRaw, 'الخوارزمي') ||
    fuzzyContainsPhrase(normRaw, 'ابن سينا') ||
    fuzzyContainsPhrase(normRaw, 'ابن النفيس') ||
    fuzzyContainsPhrase(normRaw, 'جابر بن حيان') ||
    fuzzyContainsPhrase(normRaw, 'يحيى الفخراني') ||
    fuzzyContainsPhrase(normRaw, 'يحيي الفخراني') ||
    fuzzyContainsPhrase(normRaw, 'سينما قصص القران') ||
    fuzzyContainsPhrase(normRaw, 'قصص الحيوان في القران') ||
    fuzzyContainsPhrase(normRaw, 'قصص الانسان في القران') ||
    fuzzyContainsPhrase(normRaw, 'قصص النساء في القران') ||
    fuzzyContainsPhrase(normRaw, 'قصص العجائب في القران') ||
    fuzzyContainsPhrase(normRaw, 'قصص العجايب في القران') ||
    rawLower.includes('cartoon') ||
    rawLower.includes('animated') ||
    rawLower.includes('animation') ||
    rawLower.includes('claymation') ||
    rawLower.includes('habib allah') ||
    rawLower.includes('kaleem allah') ||
    rawLower.includes('khaleel allah') ||
    rawLower.includes('muslim scholars') ||
    rawLower.includes('wonders in the quran') ||
    rawLower.includes('ramadan cinema');

  const asksQuranStoriesBroad =
    fuzzyContainsPhrase(normRaw, 'قصص القران') ||
    fuzzyContainsPhrase(normRaw, 'قصص قرانية') ||
    rawLower.includes('quran stories') ||
    rawLower.includes('quranic stories');
  const asksStoryNarrative =
    fuzzyContainsPhrase(normRaw, 'قصة') ||
    fuzzyContainsPhrase(normRaw, 'قصص') ||
    fuzzyContainsPhrase(normRaw, 'احكي') ||
    fuzzyContainsPhrase(normRaw, 'احكيلي') ||
    fuzzyContainsPhrase(normRaw, 'حكاية') ||
    rawLower.includes('story of') ||
    rawLower.includes('story');

  for (const st of QURAN_STORIES) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${st.titleAr} ${st.titleEn}`,
      subtitle: `${st.subtitleAr} ${st.subtitleEn} ${st.surahRefAr} ${st.keywords.join(' ')}`,
      body: `${st.summaryAr} ${st.summaryEn} ${st.narrativeParagraphsAr.join(' ')} ${st.lessonsAr.join(' ')}`,
    });
    const kwHit = st.keywords.some((kw) => fuzzyContainsPhrase(normRaw, normalizeArabicText(kw)));
    const titleHit =
      fuzzyContainsPhrase(normRaw, normalizeArabicText(st.titleAr)) ||
      rawLower.includes(st.titleEn.toLowerCase());
    const sc =
      (m?.score || 0) +
      (kwHit ? 42 : 0) +
      (titleHit ? 26 : 0) +
      (asksQuranStoriesBroad && !asksKidsIntent && !asksCartoonCinemaIntent ? 22 : 0) +
      (asksStoryNarrative && (kwHit || titleHit) && !asksKidsIntent && !asksCartoonCinemaIntent ? 48 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      newEncHits.push({
        id: `tool:qstory:${st.id}`,
        kind: 'quran',
        surahNumber: st.surahNumber,
        ayahNumber: st.ayahNumber,
        sectionLabel: isAr ? 'موسوعة قصص القرآن الكريم (٢٤ قصة موثّقة)' : 'Verified Quranic Stories (24 Narratives)',
        reference: `${isAr ? st.titleAr : st.titleEn} · ${isAr ? st.surahRefAr : st.surahRefEn}`,
        snippet: trimClean(
          isAr
            ? `${st.summaryAr} — ﴿${st.quranVerse.arabicText}﴾`
            : `${st.summaryEn} — "${st.quranVerse.translationEn}"`,
          340
        ),
        route: { view: 'encyclopedia', slug: 'prophets', branchId: `story:${st.id}` },
        score: sc + (kwHit ? 22 : 8),
        introAr: 'إليك هذه القصة الموثّقة من موسوعة «قصص القرآن الكريم» (٢٤ قصة موثّقة):',
        introEn: 'Here is this verified narrative from Al-Zahid’s 24-story Quranic Stories encyclopedia:',
      });
    }
  }

  // 0d2b. Kids Illustrated Quran Stories (20 Picture-Book Stories inside Buds)
  if (asksKidsIntent && (asksQuranStoriesBroad || asksStoryNarrative || fuzzyContainsPhrase(normRaw, 'مصورة') || fuzzyContainsPhrase(normRaw, 'مصوره') || rawLower.includes('illustrated'))) {
    newEncHits.push({
      id: 'tool:buds:quran-stories:hub',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'براعم الزاهد · قصص القرآن المصوّرة للأطفال' : 'Al-Zahid Buds · Illustrated Quran Stories',
      reference: isAr ? '٢٠ قصة قرآنية مصوّرة بالصفحات والصوت والتلاوة واختبار النجوم' : '20 Illustrated Picture-Book Quran Stories with Audio & Star Quizzes',
      snippet: isAr
        ? 'مكتبة مصوّرة خاصة بالأطفال تضم ٢٠ قصة قرآنية (كلب أهل الكهف، الفيل والأبابيل، نملة وهدهد سليمان، النحلة والعنكبوت، السيدة آسيا وبلقيس وهاجر وزمزم، بقرة بني إسرائيل، صاحب الجنتين وجنتا سبأ، حوت يونس، ذو القرنين، لقمان) بالصوت وتلاوة الشيخ محمد جبريل والتفسير ومهمة البطل اليومية.'
        : 'A picture-book Quran library for kids with 20 illustrated stories, voice read-aloud, Sheikh Muhammad Jibril recitation, Tafsir, daily hero missions, and star quizzes across 9 languages.',
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'quran-stories' },
      score: 185,
      introAr: 'إليك مكتبة «قصص القرآن المصوّرة للأطفال» (٢٠ قصة مصوّرة) داخل براعم الزاهد بجميع اللغات التسع:',
      introEn: 'Here is the Kids Illustrated Quran Stories library (20 picture books) inside Al-Zahid Buds:',
    });
  }

  for (const ks of KIDS_ILLUSTRATED_QURAN_STORIES) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ks.title.ar} ${ks.title.en}`,
      subtitle: `${ks.taglineAr} ${ks.taglineEn} ${ks.keywords.join(' ')}`,
      body: `${ks.moralAr} ${ks.moralEn} ${ks.heroMissionAr}`,
    });
    const kwHit = ks.keywords.some((kw) => {
      const nkw = normalizeArabicText(kw);
      return nkw.length >= 3 && !['اطفال', 'للاطفال', 'مصورة', 'قصص القران'].includes(nkw) && fuzzyContainsPhrase(normRaw, nkw);
    });
    const titleHit =
      fuzzyContainsPhrase(normRaw, normalizeArabicText(ks.title.ar)) ||
      rawLower.includes(ks.title.en.toLowerCase());
    if (asksKidsIntent && (kwHit || titleHit || (m?.score || 0) >= 24)) {
      const sc = (m?.score || 0) + (kwHit ? 115 : 0) + (titleHit ? 95 : 0) + 90;
      newEncHits.push({
        id: `tool:buds:qstory:${ks.id}`,
        kind: 'quran',
        surahNumber: ks.surah,
        ayahNumber: ks.ayah,
        sectionLabel: isAr ? 'براعم الزاهد · قصة قرآنية مصوّرة للأطفال' : 'Al-Zahid Buds · Illustrated Quran Story',
        reference: `${isAr ? ks.title.ar : ks.title.en} · ${isAr ? ks.surahNameAr : ks.surahNameEn}`,
        snippet: trimClean(
          isAr
            ? `${ks.taglineAr} — العبرة: ${ks.moralAr} — ﴿${ks.verseAr}﴾`
            : `${ks.taglineEn} — Lesson: ${ks.moralEn}`,
          320
        ),
        route: { view: 'encyclopedia', slug: 'buds', branchId: `quran-stories:${ks.id}` },
        score: sc,
        introAr: 'إليك هذه القصة المصوّرة للأطفال من قسم «قصص القرآن المصوّرة» في براعم الزاهد:',
        introEn: 'Here is this illustrated Quran picture-book story in Al-Zahid Buds:',
      });
    }
  }

  // 0d2c. Ramadan Animated Quran Cinema (69 Official Al-Azhar Reviewed Episodes across 10 Series inside Buds)
  if (asksCartoonCinemaIntent) {
    const asksAnimals = fuzzyContainsPhrase(normRaw, 'الحيوان');
    const asksHumans = fuzzyContainsPhrase(normRaw, 'الانسان');
    const asksWomen = fuzzyContainsPhrase(normRaw, 'النساء');
    const asksWonders =
      fuzzyContainsPhrase(normRaw, 'العجائب') ||
      fuzzyContainsPhrase(normRaw, 'عجائب') ||
      fuzzyContainsPhrase(normRaw, 'العجايب') ||
      rawLower.includes('wonders');
    const asksClayProphets =
      (fuzzyContainsPhrase(normRaw, 'صلصال') ||
        fuzzyContainsPhrase(normRaw, 'زينب زمزم') ||
        rawLower.includes('claymation')) &&
      !fuzzyContainsPhrase(normRaw, 'الصحابة') &&
      !fuzzyContainsPhrase(normRaw, 'المبشرون');
    const asksClaySahaba =
      fuzzyContainsPhrase(normRaw, 'المبشرون بالجنة') ||
      fuzzyContainsPhrase(normRaw, 'المبشرين بالجنة') ||
      (fuzzyContainsPhrase(normRaw, 'صلصال') && fuzzyContainsPhrase(normRaw, 'الصحابة'));
    const asksHabibAllah =
      fuzzyContainsPhrase(normRaw, 'حبيب الله') || rawLower.includes('habib allah');
    const asksKaleemKhaleel =
      fuzzyContainsPhrase(normRaw, 'كليم الله') ||
      fuzzyContainsPhrase(normRaw, 'خليل الله') ||
      rawLower.includes('kaleem') ||
      rawLower.includes('khaleel');
    const asksLittleMuslim =
      fuzzyContainsPhrase(normRaw, 'المسلم الصغير') || rawLower.includes('little muslim');
    const asksScholars =
      fuzzyContainsPhrase(normRaw, 'علماء المسلمين') ||
      fuzzyContainsPhrase(normRaw, 'ابن الهيثم') ||
      fuzzyContainsPhrase(normRaw, 'الخوارزمي') ||
      fuzzyContainsPhrase(normRaw, 'ابن سينا') ||
      fuzzyContainsPhrase(normRaw, 'ابن النفيس') ||
      fuzzyContainsPhrase(normRaw, 'جابر بن حيان') ||
      rawLower.includes('muslim scholars');

    newEncHits.push({
      id: 'tool:buds:quran-cinema:hub',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'براعم الزاهد · حلقات الزمن الجميل (كلاسيكيات رمضان)' : 'Al-Zahid Buds · Ramadan Classics',
      reference: isAr
        ? '٦٩ حلقة رسمية في ١٠ سلاسل رمضانية (كرتون وصلصال د. زينب زمزم وحبيب الله وكليم وخليل الله وعلماء المسلمين)'
        : '69 Official Ramadan Animated & Claymation Episodes across 10 Series with 9-Language Scripts',
      snippet: isAr
        ? '١٠ سلاسل رمضانية وكلاسيكية خالدة (قصص الحيوان والإنسان والنساء والعجائب، وصلصال د. زينب زمزم للأنبياء والمبشّرين بالجنة، وحبيب الله للسيرة، وكليم وخليل الله، وآداب المسلم الصغير، وعلماء المسلمين — مراجعة الأزهر الشريف) تعمل مباشرة مع نصّ مترجم بـ ٩ لغات.'
        : '10 beloved Ramadan animated & claymation series (Quran Animals, People, Women & Wonders, Clay Prophets & Companions, Habib Allah, Kaleem & Khaleel Allah, Little Muslim Manners, and Great Muslim Scholars — Al-Azhar reviewed) streaming inline with 9-language scripts.',
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'quran-cinema' },
      score:
        265 +
        (asksAnimals ||
        asksHumans ||
        asksWomen ||
        asksWonders ||
        asksClayProphets ||
        asksClaySahaba ||
        asksHabibAllah ||
        asksKaleemKhaleel ||
        asksLittleMuslim ||
        asksScholars
          ? 25
          : 0),
      introAr: 'إليك «حلقات الزمن الجميل — كلاسيكيات رمضان» (٦٩ حلقة رسمية في ١٠ سلاسل تعمل مباشرة داخل التطبيق مع النصّ المترجم):',
      introEn: 'Here are Classic Ramadan Animated & Claymation Series (69 official episodes across 10 series with 9-language scripts):',
    });

    for (const ep of QURAN_CINEMA_EPISODES) {
      const m = scoreDocumentAgainstQuery(userMessage, {
        title: `${ep.title.ar} ${ep.title.en}`,
        subtitle: `${ep.synopsisAr} ${ep.synopsisEn} ${ep.keywords.join(' ')}`,
        body: `${ep.moralAr} ${ep.moralEn}`,
      });
      const kwHit = ep.keywords.some((kw) => {
        const nkw = normalizeArabicText(kw);
        return (
          nkw.length >= 3 &&
          !['كرتون', 'الحيوان في القران', 'النساء في القران', 'الانسان في القران', 'العجائب في القران'].includes(nkw) &&
          fuzzyContainsPhrase(normRaw, nkw)
        );
      });
      const titleHit =
        fuzzyContainsPhrase(normRaw, normalizeArabicText(ep.title.ar)) ||
        rawLower.includes(ep.title.en.toLowerCase());
      const seriesMatch =
        (asksAnimals && ep.series === 'animals') ||
        (asksHumans && ep.series === 'humans') ||
        (asksWomen && ep.series === 'women') ||
        (asksWonders && ep.series === 'wonders') ||
        (asksClayProphets && ep.series === 'clay_prophets') ||
        (asksClaySahaba && ep.series === 'clay_sahaba') ||
        (asksHabibAllah && ep.series === 'habib_allah') ||
        (asksKaleemKhaleel && ep.series === 'kaleem_khaleel') ||
        (asksLittleMuslim && ep.series === 'little_muslim') ||
        (asksScholars && ep.series === 'muslim_scholars');
      if (kwHit || titleHit || (m?.score || 0) >= 24 || seriesMatch) {
        const sc =
          (m?.score || 0) +
          (kwHit ? 145 : 0) +
          (titleHit ? 120 : 0) +
          (seriesMatch ? 45 : 0) +
          165;
        newEncHits.push({
          id: `tool:buds:qcinema:${ep.id}`,
          kind: 'quran',
          surahNumber: ep.surah,
          ayahNumber: ep.ayah,
          sectionLabel: isAr ? 'حلقات الزمن الجميل · كلاسيكيات رمضان' : 'Ramadan Classics',
          reference: `${isAr ? ep.title.ar : ep.title.en} · ${isAr ? ep.surahNameAr : ep.surahNameEn}`,
          snippet: trimClean(
            isAr
              ? `${ep.synopsisAr} — العبرة: ${ep.moralAr}`
              : `${ep.synopsisEn} — Lesson: ${ep.moralEn}`,
            300
          ),
          route: { view: 'encyclopedia', slug: 'buds', branchId: `quran-cinema:${ep.id}` },
          score: sc,
          introAr: 'إليك هذه الحلقة الرسمية من «حلقات الزمن الجميل — كلاسيكيات رمضان» مع نصّها المكتوب والمترجم:',
          introEn: 'Here is this official episode from Ramadan Classics with its written translated script:',
        });
      }
    }
  }

  // 0d2e-bis. Mushaf Al-Zahid Full Feature Guide (604 pages, 30 Reciters, 5 Riwayat, Tajweed, Tahajjud, 8 Tafsirs + Shaarawi, Offline, Fullscreen, Auto-Scroll)
  const asksMushafFeatures =
    fuzzyContainsPhrase(normRaw, 'مصحف الزاهد') ||
    fuzzyContainsPhrase(normRaw, 'مصحف التهجد') ||
    fuzzyContainsPhrase(normRaw, 'قيام الليل') ||
    fuzzyContainsPhrase(normRaw, 'مصحف التجويد') ||
    fuzzyContainsPhrase(normRaw, 'المصحف الملون') ||
    fuzzyContainsPhrase(normRaw, 'رواية ورش') ||
    fuzzyContainsPhrase(normRaw, 'رواية قالون') ||
    fuzzyContainsPhrase(normRaw, 'رواية شعبة') ||
    fuzzyContainsPhrase(normRaw, 'رواية الدوري') ||
    fuzzyContainsPhrase(normRaw, 'الروايات') ||
    fuzzyContainsPhrase(normRaw, 'تحميل المصحف') ||
    fuzzyContainsPhrase(normRaw, 'اوفلاين') ||
    fuzzyContainsPhrase(normRaw, 'المتشابهات') ||
    fuzzyContainsPhrase(normRaw, 'سجدات التلاوة') ||
    fuzzyContainsPhrase(normRaw, 'احكام التلاوة') ||
    rawLower.includes('tahajjud') ||
    rawLower.includes('tajweed') ||
    rawLower.includes('warsh') ||
    rawLower.includes('qaloon') ||
    rawLower.includes('mushaf al-zahid');

  if (asksMushafFeatures) {
    newEncHits.push({
      id: 'tool:quran:mushaf-zahid-guide',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'مصحف الزاهد الميسر · الدليل الكامل' : 'Al-Zahid Easy Mushaf · Complete Guide',
      reference: isAr
        ? '٦٠٤ صفحة · ٣٠ قارئاً · ٥ روايات · التجويد الملون · وضع التهجد · ٨ تفاسير والشعراوي بـ ٩ لغات'
        : '604 Pages · 30 Reciters · 5 Riwayat · Tajweed Colors · Tahajjud Mode · 8 Tafsirs + Shaarawy in 9 Languages',
      snippet: isAr
        ? 'يضم مصحف الزاهد الميسر: ٣٠ قارئاً (يتصدرهم قراء مصر الكبار مثل المنشاوي ومحمد جبريل والحصري وعبد الباسط)، و٥ روايات (حفص، ورش، قالون، شعبة، الدوري) مع تلوين أحكام التجويد في جميع الروايات، ووضع مصحف التهجد لقيام الليل بخط كبير ومنع إطفاء الشاشة، والتمرير التلقائي بـ ٤ سرعات، والتكبير لملء الشاشة، والمتشابهات القرآنية وسجدات التلاوة، و٨ كتب تفسير مع خواطر الشعراوي مترجمة لـ ٩ لغات، والتحميل للعمل بدون إنترنت.'
        : 'Al-Zahid Easy Mushaf features 604 pages, 30 reciters, 5 authentic Riwayat (Hafs, Warsh, Qaloon, Shu’bah, Ad-Duri) with Tajweed color-coding across all Riwayat, Tahajjud night-prayer mode with Screen Wake Lock, 4-speed smooth auto-scroll, fullscreen reading, Mutashabihat & Sajdah markers, 8 Tafsir books + Sheikh Al-Shaarawy reflections in 9 languages, and full offline download.',
      route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
      score: 295,
      introAr: 'إليك «مصحف الزاهد الميسر» بكل مميزاته الجديدة والمتكاملة:',
      introEn: 'Here is Al-Zahid Easy Mushaf with all its complete interactive features:',
    });
  }

  // 0d2e-ter. Grandpa Hussam Al-Zahid's Official Illustrated Storybooks (براعم الزاهد — سلسلة عالم الحيوان في القرآن: نمولة وتوتو، النحلة عسولة، الهدهد الشجاع)
  const asksGrandpaStoriesIntent =
    fuzzyContainsPhrase(normRaw, 'جدو حسام') ||
    fuzzyContainsPhrase(normRaw, 'حسام الزاهد') ||
    fuzzyContainsPhrase(normRaw, 'حواديت جدو') ||
    fuzzyContainsPhrase(normRaw, 'حواديت براعم') ||
    fuzzyContainsPhrase(normRaw, 'نمولة') ||
    fuzzyContainsPhrase(normRaw, 'نمولة وتوتو') ||
    fuzzyContainsPhrase(normRaw, 'توتو') ||
    fuzzyContainsPhrase(normRaw, 'عسولة') ||
    fuzzyContainsPhrase(normRaw, 'النحلة عسولة') ||
    fuzzyContainsPhrase(normRaw, 'الهدهد الشجاع') ||
    fuzzyContainsPhrase(normRaw, 'الجن') ||
    fuzzyContainsPhrase(normRaw, 'سليمان') ||
    fuzzyContainsPhrase(normRaw, 'الحوت') ||
    fuzzyContainsPhrase(normRaw, 'الفيل محمود') ||
    fuzzyContainsPhrase(normRaw, 'البقرة الصفراء') ||
    fuzzyContainsPhrase(normRaw, 'ناقة صالح') ||
    fuzzyContainsPhrase(normRaw, 'الغراب المعلم') ||
    fuzzyContainsPhrase(normRaw, 'قطمير') ||
    fuzzyContainsPhrase(normRaw, 'الذئب البريء') ||
    fuzzyContainsPhrase(normRaw, 'عنكبوت الغار') ||
    fuzzyContainsPhrase(normRaw, 'عصا موسى') ||
    fuzzyContainsPhrase(normRaw, 'موسى والحية') ||
    fuzzyContainsPhrase(normRaw, 'الحمار اللي نام') ||
    fuzzyContainsPhrase(normRaw, 'نام مية سنة') ||
    fuzzyContainsPhrase(normRaw, 'البعوضة الصغيرة') ||
    fuzzyContainsPhrase(normRaw, 'البعوضة') ||
    fuzzyContainsPhrase(normRaw, 'الذبابة الصغيرة') ||
    fuzzyContainsPhrase(normRaw, 'الذبابة') ||
    fuzzyContainsPhrase(normRaw, 'الجمل سفينة الصحرا') ||
    fuzzyContainsPhrase(normRaw, 'سفينة الصحراء') ||
    fuzzyContainsPhrase(normRaw, 'الكبش العظيم') ||
    fuzzyContainsPhrase(normRaw, 'عالم الحيوان في القران') ||
    fuzzyContainsPhrase(normRaw, 'نكبر بالعلم ونحلو بالاخلاق') ||
    fuzzyContainsPhrase(normRaw, 'ديدو') ||
    fuzzyContainsPhrase(normRaw, 'لولو') ||
    fuzzyContainsPhrase(normRaw, 'ايمي') ||
    fuzzyContainsPhrase(normRaw, 'نانا') ||
    fuzzyContainsPhrase(normRaw, 'ميمو') ||
    fuzzyContainsPhrase(normRaw, 'ميرا') ||
    rawLower.includes('namoula') ||
    rawLower.includes('asoula') ||
    rawLower.includes('hudhud') ||
    rawLower.includes('qitmir') ||
    rawLower.includes('yellow cow') ||
    rawLower.includes('innocent wolf') ||
    rawLower.includes('cave spider') ||
    rawLower.includes('moses staff') ||
    rawLower.includes('donkey 100 years') ||
    rawLower.includes('little mosquito') ||
    rawLower.includes('little fly') ||
    rawLower.includes('ship of the desert') ||
    rawLower.includes('great ram') ||
    rawLower.includes('grandpa hussam');

  if (asksGrandpaStoriesIntent) {
    newEncHits.push({
      id: 'tool:buds:grandpa-stories:hub',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'براعم الزاهد · عالم الحكايات' : 'Al-Zahid Buds · World of Tales',
      reference: isAr
        ? 'عالم الحكايات مع جدو حسام الزاهد (سلسلة عالم الحيوان في القرآن وحواديت قبل النوم)'
        : 'World of Tales with Grandpa Hussam Al-Zahid (Animals in the Quran & Bedtime Tales)',
      snippet: isAr
        ? 'عالم الحكايات المصوّر في براعم الزاهد مع جدو حسام الزاهد وأحفاده الستة (ديدو، لولو، إيمي، نانا، ميمو، ميرا) تحت شعار «نكبر بالعلم ونحلو بالأخلاق»، يضم نمولة وتوتو، النحلة عسولة، الهدهد الشجاع، الجن وسليمان، الحوت، الفيل محمود، البقرة الصفراء، ناقة صالح، الغراب المعلم، قطمير، الذئب البريء، عنكبوت الغار، عصا سيدنا موسى والحية، الحمار اللي نام مية سنة، البعوضة الصغيرة، الذبابة الصغيرة، الجمل سفينة الصحرا، والكبش العظيم.'
        : 'Al-Zahid Buds World of Tales with Grandpa Hussam Al-Zahid and his 6 grandkids (Dido, Lolo, Emy, Nana, Mimo, Mira): Namoula & Toto, Asoula the Bee, Brave Hoopoe, Jinn & Sulayman, The Whale, Elephant Mahmoud, The Yellow Cow, Salih’s Camel, The Crow Teacher, Qitmir, The Innocent Wolf, The Cave Spider, Prophet Musa’s Staff & the Serpent, The Donkey That Slept 100 Years, The Little Mosquito, The Little Fly, The Camel Ship of the Desert, and The Great Ram.',
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'bedtime' },
      score: 315,
      introAr: 'إليك «عالم الحكايات» المصوّر في براعم الزاهد مع جدو حسام الزاهد (نكبر بالعلم ونحلو بالأخلاق):',
      introEn: 'Here is the illustrated World of Tales in Al-Zahid Buds with Grandpa Hussam Al-Zahid:',
    });
  }

  // 0d2e-bis. Kids Illustrated Adhkar inside Al-Zahid Buds
  const asksKidsAdhkarIntent =
    fuzzyContainsPhrase(normRaw, 'اذكار الصغار') ||
    fuzzyContainsPhrase(normRaw, 'اذكار الاطفال') ||
    fuzzyContainsPhrase(normRaw, 'ادعية الاطفال') ||
    fuzzyContainsPhrase(normRaw, 'ادعيه الاطفال') ||
    fuzzyContainsPhrase(normRaw, 'دعاء النوم للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'دعاء الاكل للاطفال') ||
    rawLower.includes('kids adhkar') ||
    rawLower.includes('children dua') ||
    rawLower.includes('kids dua');

  if (asksKidsAdhkarIntent) {
    newEncHits.push({
      id: 'tool:buds:kids-adhkar:hub',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'براعم الزاهد · أذكار الصغار المصوّرة' : 'Al-Zahid Buds · Kids Illustrated Adhkar',
      reference: isAr
        ? 'أذكار الصغار المصوّرة (النوم · الاستيقاظ · الطعام · الخروج · السيارة · المذاكرة · دعاء الوالدين)'
        : 'Kids Illustrated Daily Adhkar (Sleep, Waking, Meals, Leaving Home, Travel, Study & Parents)',
      snippet: isAr
        ? KIDS_ILLUSTRATED_ADHKAR.map((d) => `${d.titleAr}: ${d.arabicText}`).slice(0, 4).join(' — ')
        : KIDS_ILLUSTRATED_ADHKAR.map((d) => `${d.titleEn}: ${d.englishText}`).slice(0, 4).join(' — '),
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'kids-adhkar' },
      score: 310,
      introAr: 'إليك قسم «أذكار الصغار المصوّرة» في براعم الزاهد بالصوت الهادئ والنجوم التشجيعية:',
      introEn: 'Here is the Illustrated Daily Adhkar for Kids section in Al-Zahid Buds:',
    });
  }

  const normTokensSet = new Set(normRaw.split(/\s+/).filter(Boolean));
  const isSeriousScholarlyOrCorrectionQuery =
    /(اعجاز|الاعجاز|عقلي|نقلي|وجود الله|القلب|المخ|الدماغ|خاطئه|خاطئة|غلط|الاجابه|الاجابة|فقه|فتوى|تفسير|حديث|عقيده|عقيدة|يقين|ملخص|تقرير)/i.test(
      normRaw
    );

  for (const gs of BRAAEM_GRANDPA_STORIES) {
    if (isSeriousScholarlyOrCorrectionQuery && !asksGrandpaStoriesIntent) {
      continue;
    }
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${gs.title.ar} ${gs.title.en}`,
      subtitle: `${gs.subtitleAr} ${gs.subtitleEn} ${gs.keywords.join(' ')}`,
      body: `${gs.moralAr} ${gs.moralEn} ${gs.surahNameAr}`,
    });
    const normStoryTitle = normalizeArabicText(gs.title.ar);
    const titleHit =
      (normStoryTitle.length >= 4 && normRaw.includes(normStoryTitle)) ||
      (gs.title.en.length >= 4 && rawLower.includes(gs.title.en.toLowerCase()));
    const kwHit = gs.keywords.some((kw) => {
      const nkw = normalizeArabicText(kw);
      if (
        nkw.length < 4 ||
        ['براعم الزاهد', 'جدو حسام', 'عالم الحيوان في القران', 'القران', 'القصة', 'قصه', 'قصة'].includes(nkw)
      ) {
        return false;
      }
      // Require exact whole-word or exact multi-word phrase inclusion — never loose edit-distance fuzzy match!
      return nkw.includes(' ') ? normRaw.includes(nkw) : normTokensSet.has(nkw);
    });
    if (titleHit || (asksGrandpaStoriesIntent && (kwHit || (m?.score || 0) >= 18)) || (kwHit && (m?.score || 0) >= 24)) {
      newEncHits.push({
        id: `tool:buds:grandpa:${gs.id}`,
        kind: 'quran',
        surahNumber: gs.surah,
        ayahNumber: gs.ayah,
        sectionLabel: isAr ? 'براعم الزاهد · عالم الحكايات' : 'Al-Zahid Buds · World of Tales',
        reference: `${isAr ? gs.title.ar : gs.title.en} · ${isAr ? gs.surahNameAr : gs.surahNameEn}`,
        snippet: trimClean(
          isAr
            ? `${gs.subtitleAr} — رسالة جدو حسام: ${gs.moralAr} — ﴿${gs.verseAr}﴾`
            : `${gs.subtitleEn} — Moral: ${gs.moralEn}`,
          320
        ),
        route: { view: 'encyclopedia', slug: 'buds', branchId: `bedtime:${gs.id}` },
        score: (m?.score || 0) + (titleHit ? 140 : 0) + (kwHit ? 85 : 0) + (asksGrandpaStoriesIntent ? 110 : 35),
        introAr: `إليك «${gs.title.ar}» المصوّرة كاملة من عالم الحكايات مع جدو حسام الزاهد:`,
        introEn: `Here is "${gs.title.en}" from World of Tales with Grandpa Hussam Al-Zahid:`,
      });
    }
  }

  // 0d2f. Bedtime Tales & Illustrated Children's Story Encyclopedia (36 Full 5-Chapter Song-Free Tales)
  const asksBedtimeIntent =
    fuzzyContainsPhrase(normRaw, 'عالم الحكايات') ||
    fuzzyContainsPhrase(normRaw, 'عالم حكايات') ||
    fuzzyContainsPhrase(normRaw, 'حواديت قبل النوم') ||
    fuzzyContainsPhrase(normRaw, 'حدوتة قبل النوم') ||
    fuzzyContainsPhrase(normRaw, 'حدوته قبل النوم') ||
    fuzzyContainsPhrase(normRaw, 'قصص قبل النوم') ||
    fuzzyContainsPhrase(normRaw, 'حكايات قبل النوم') ||
    fuzzyContainsPhrase(normRaw, 'حواديت الاذاعة') ||
    fuzzyContainsPhrase(normRaw, 'حواديت الاذاعه') ||
    fuzzyContainsPhrase(normRaw, 'موسوعة قصص الاطفال') ||
    fuzzyContainsPhrase(normRaw, 'قصص اطفال مصورة') ||
    fuzzyContainsPhrase(normRaw, 'قصص مصورة للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'حواديت') ||
    fuzzyContainsPhrase(normRaw, 'حدوتة') ||
    fuzzyContainsPhrase(normRaw, 'حدوته') ||
    fuzzyContainsPhrase(normRaw, 'الجد الحكيم') ||
    fuzzyContainsPhrase(normRaw, 'فارس وسلمى') ||
    fuzzyContainsPhrase(normRaw, 'فارس وسلمي') ||
    fuzzyContainsPhrase(normRaw, 'بائعة اللبن') ||
    fuzzyContainsPhrase(normRaw, 'اصحاب الغار') ||
    fuzzyContainsPhrase(normRaw, 'السحابة التي امطرت') ||
    rawLower.includes('world of tales') ||
    rawLower.includes('bedtime') ||
    rawLower.includes('illustrated children stories') ||
    rawLower.includes('faris and salma');

  if (asksBedtimeIntent) {
    newEncHits.push({
      id: 'tool:buds:bedtime:hub',
      kind: 'encyclopedia',
      sectionLabel: isAr
        ? 'براعم الزاهد · عالم الحكايات المصوّرة للأطفال'
        : 'Al-Zahid Buds · World of Tales',
      reference: isAr
        ? 'عالم الحكايات وحواديت قبل النوم المصوّرة'
        : 'World of Tales & Illustrated Bedtime Stories',
      snippet: isAr
        ? 'حكايات مصوّرة مكتملة الأركان مع جدو حسام الزاهد وحواديت قبل النوم بالصوت الدافئ والتقليب التلقائي للصفحات وبلا أغانٍ.'
        : 'Complete illustrated stories with Grandpa Hussam Al-Zahid and peaceful bedtime tales with warm narration and auto-page-turning.',
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'bedtime' },
      score: 285,
      introAr:
        'إليك «عالم الحكايات» وحواديت قبل النوم في براعم الزاهد:',
      introEn:
        'Here is World of Tales & Bedtime Stories inside Al-Zahid Buds:',
    });

    for (const tale of BEDTIME_TALES) {
      const m = scoreDocumentAgainstQuery(userMessage, {
        title: `${tale.title.ar} ${tale.title.en}`,
        subtitle: `${tale.teaserAr} ${tale.teaserEn} ${tale.valueBadgeAr} ${tale.keywords.join(' ')}`,
        body: `${tale.heartSparkAr} ${tale.grandpaQuestionAr}`,
      });
      const kwHit = tale.keywords.some((kw) => {
        const nkw = normalizeArabicText(kw);
        return (
          nkw.length >= 3 &&
          !['bedtime', 'حواديت'].includes(nkw) &&
          fuzzyContainsPhrase(normRaw, nkw)
        );
      });
      if (kwHit || (m?.score || 0) >= 22) {
        newEncHits.push({
          id: `tool:buds:bedtime:${tale.id}`,
          kind: 'encyclopedia',
          sectionLabel: isAr
            ? 'عالم الحكايات · براعم الزاهد'
            : 'World of Tales · Al-Zahid Buds',
          reference: `${isAr ? tale.title.ar : tale.title.en} · ${isAr ? tale.valueBadgeAr : tale.valueBadgeEn}`,
          snippet: trimClean(
            isAr
              ? `${tale.teaserAr} — ${tale.heartSparkAr}`
              : `${tale.teaserEn} — ${tale.heartSparkEn}`,
            300
          ),
          route: { view: 'encyclopedia', slug: 'buds', branchId: `bedtime:${tale.id}` },
          score: (m?.score || 0) + (kwHit ? 140 : 0) + 175,
          introAr:
            'إليك هذه الحكاية المصوّرة الكاملة (٥ صفحات دافئة مع تقليب تلقائي) من «عالم الحكايات» في براعم الزاهد:',
          introEn:
            'Here is this complete 5-page illustrated story inside World of Tales (Al-Zahid Buds):',
        });
      }
    }
  }

  // 0d2d. Buds Faith Academy (Pillars of Islam & Iman, Step-by-Step Wudu & Prayer, 25 Short Hadith Hero Missions, 12 Hero Manners)
  const asksKidsFoundations =
    (asksKidsIntent &&
      (fuzzyContainsPhrase(normRaw, 'اركان الاسلام') ||
        fuzzyContainsPhrase(normRaw, 'اركان الايمان') ||
        fuzzyContainsPhrase(normRaw, 'الوضوء') ||
        fuzzyContainsPhrase(normRaw, 'وضوء') ||
        fuzzyContainsPhrase(normRaw, 'الصلاة') ||
        fuzzyContainsPhrase(normRaw, 'صلاة') ||
        fuzzyContainsPhrase(normRaw, 'قواعد ديني') ||
        rawLower.includes('pillars') ||
        rawLower.includes('wudu') ||
        rawLower.includes('prayer'))) ||
    fuzzyContainsPhrase(normRaw, 'تعليم الوضوء للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'تعليم الصلاة للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'اركان الاسلام للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'اركان الايمان للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'اكاديمية براعم');

  const asksKidsHadithMissions =
    (asksKidsIntent &&
      (fuzzyContainsPhrase(normRaw, 'احاديث') ||
        fuzzyContainsPhrase(normRaw, 'حديث') ||
        fuzzyContainsPhrase(normRaw, 'مهام') ||
        fuzzyContainsPhrase(normRaw, 'اوسمة') ||
        rawLower.includes('hadith') ||
        rawLower.includes('mission'))) ||
    fuzzyContainsPhrase(normRaw, 'احاديث قصيرة للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'احاديث للاطفال') ||
    fuzzyContainsPhrase(normRaw, 'مهام البطل الصغير') ||
    rawLower.includes('short hadiths for kids');

  const asksKidsMannersCards =
    (asksKidsIntent &&
      (fuzzyContainsPhrase(normRaw, 'اداب') ||
        fuzzyContainsPhrase(normRaw, 'اخلاق') ||
        rawLower.includes('manners') ||
        rawLower.includes('etiquette'))) ||
    fuzzyContainsPhrase(normRaw, 'اداب الطفل المسلم') ||
    fuzzyContainsPhrase(normRaw, 'اخلاق الطفل المسلم');

  if (asksKidsFoundations) {
    const pillarsSummary = KIDS_ISLAM_PILLARS.map((p) => (isAr ? p.title.ar : p.title.en)).join(' · ');
    newEncHits.push({
      id: 'tool:buds:academy:foundations',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'براعم الزاهد · أكاديمية قواعد ديني' : 'Al-Zahid Buds · Faith Foundations Academy',
      reference: isAr
        ? `أركان الإسلام (${KIDS_ISLAM_PILLARS.length}) والإيمان (${KIDS_IMAN_PILLARS.length}) والوضوء (${KIDS_WUDU_STEPS.length} خطوات) والصلاة (${KIDS_PRAYER_STEPS.length} خطوات)`
        : `5 Pillars of Islam, 6 of Iman, ${KIDS_WUDU_STEPS.length} Wudu & ${KIDS_PRAYER_STEPS.length} Prayer Steps`,
      snippet: isAr
        ? `دليل عملي مصوّر وتفاعلي للأطفال لتعلّم أركان الإسلام (${pillarsSummary}) وأركان الإيمان الستة، وتطبيق خطوات الوضوء والصلاة خطوةً بخطوة بالصوت وتلاوة الشيخ محمد جبريل والتفسير بـ ٩ لغات.`
        : `Interactive step-by-step kids guide to the Pillars of Islam (${pillarsSummary}), 6 Pillars of Iman, Wudu, and Prayer with audio, Sheikh Muhammad Jibril recitation, and star rewards in 9 languages.`,
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'academy:foundations' },
      score: 295,
      introAr: 'إليك «أكاديمية براعم الزاهد — قواعد ديني» لتعليم الأركان والوضوء والصلاة خطوةً بخطوة:',
      introEn: 'Here is Al-Zahid Buds Faith Foundations Academy (Pillars, Wudu & Prayer step by step):',
    });
  }

  if (asksKidsHadithMissions) {
    const sampleHadiths = KIDS_HADITH_MISSIONS.slice(0, 3)
      .map((h) => (isAr ? `«${h.arabicText}»` : `"${h.englishText}"`))
      .join(' · ');
    newEncHits.push({
      id: 'tool:buds:academy:missions',
      kind: 'hadith',
      sectionLabel: isAr ? 'براعم الزاهد · مهام الأحاديث النبوية الصغيرة' : 'Al-Zahid Buds · 25 Short Hadith Hero Missions',
      reference: isAr
        ? `${KIDS_HADITH_MISSIONS.length} حديثاً نبوياً قصيراً صحيحاً تتحوّل لمهام عملية بـ ٦ أوسمة ذهبية`
        : `${KIDS_HADITH_MISSIONS.length} Short Sahih Hadiths Turned into Daily Hero Missions & 6 Golden Medals`,
      snippet: trimClean(
        isAr
          ? `مكتبة تفاعلية من ٢٥ حديثاً قصيراً سهل الحفظ للأطفال مثل: ${sampleHadiths} — مع شرح مبسّط ومهمة يومية عملية و٦ أوسمة ذهبية وشهادة بطل بـ ٩ لغات.`
          : `25 easy-to-memorize authentic short Hadiths for kids such as ${sampleHadiths} — each paired with a daily practical hero mission, 6 golden medals, and printable certificates.`,
        340
      ),
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'academy:missions' },
      score: 300,
      introAr: 'إليك ركن «مهام الأحاديث النبوية الصغيرة (٢٥ حديثاً)» في أكاديمية براعم الزاهد:',
      introEn: 'Here are the 25 Short Sahih Hadith Daily Hero Missions in Al-Zahid Buds Academy:',
    });
  }

  if (asksKidsMannersCards) {
    const sampleManners = KIDS_HERO_MANNERS.slice(0, 4)
      .map((c) => (isAr ? c.title.ar : c.title.en))
      .join(' · ');
    newEncHits.push({
      id: 'tool:buds:academy:manners',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'براعم الزاهد · بطاقات آداب البطل الصغير' : 'Al-Zahid Buds · 12 Little Hero Manners Cards',
      reference: isAr
        ? `${KIDS_HERO_MANNERS.length} بطاقة عملية لآداب الطفل المسلم في البيت والمدرسة والمسجد والطريق`
        : `${KIDS_HERO_MANNERS.length} Practical Little Hero Manners Cards for Home, School & Mosque`,
      snippet: isAr
        ? `بطاقات تربوية مشوّقة للأطفال تشمل: ${sampleManners} وغيرها — بخطوات يومية واضحة ودليل قرآني أو نبوي وقراءة صوتية للأطفال.`
        : `Engaging manners cards for kids covering ${sampleManners} and more — with 3 actionable daily steps, Quran/Hadith evidence, and voice read-aloud.`,
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'academy:manners' },
      score: 275,
      introAr: 'إليك «بطاقات آداب وحِكم البطل الصغير (١٢ بطاقة)» في أكاديمية براعم الزاهد:',
      introEn: 'Here are the 12 Little Hero Manners Cards in Al-Zahid Buds Academy:',
    });
  }

  // 0d2e. Interactive Prophetic Etiquette & Character Quiz (20 Real-Life Scenarios)
  const asksAdabQuizIntent =
    ((fuzzyContainsPhrase(normRaw, 'اختبار') ||
      fuzzyContainsPhrase(normRaw, 'امتحان') ||
      fuzzyContainsPhrase(normRaw, 'مسابقة') ||
      rawLower.includes('quiz') ||
      rawLower.includes('test')) &&
      (fuzzyContainsPhrase(normRaw, 'اداب') ||
        fuzzyContainsPhrase(normRaw, 'الاداب') ||
        fuzzyContainsPhrase(normRaw, 'اخلاق') ||
        fuzzyContainsPhrase(normRaw, 'الاخلاق') ||
        rawLower.includes('adab') ||
        rawLower.includes('etiquette') ||
        rawLower.includes('manners') ||
        rawLower.includes('character'))) ||
    fuzzyContainsPhrase(normRaw, 'اختبار الاداب النبوية') ||
    fuzzyContainsPhrase(normRaw, 'اختبار الاخلاق النبوية');

  if (asksAdabQuizIntent) {
    newEncHits.push({
      id: 'tool:tazkiyah:prophetic-adab-quiz',
      kind: 'encyclopedia',
      sectionLabel: isAr ? 'موسوعة الآداب والأخلاق النبوية · اختبار تفاعلي' : 'Prophetic Adab Encyclopedia · Interactive Quiz',
      reference: isAr
        ? `اختبار الآداب والأخلاق النبوية التفاعلي (${PROPHETIC_ADAB_QUIZ_QUESTIONS.length} موقفاً حقيقياً بالحديث الصحيح وشهادة تقدير)`
        : `Interactive Prophetic Etiquette Quiz (${PROPHETIC_ADAB_QUIZ_QUESTIONS.length} Real-Life Scenarios & Certificate)`,
      snippet: isAr
        ? '٢٠ موقفاً عملياً من البيت والمدرسة والطعام والعمل والشارع والتواصل الرقمي — للبراعم والأسرة (١٠ مواقف) والشباب والمجتمع (١٠ مواقف) — مع تصحيح فوري بالحديث الصحيح ورتبة أخلاقية وشهادة تقدير بـ ٩ لغات.'
        : '20 real-life scenarios across home, school, dining, road, work, and digital conduct (10 Buds & Family + 10 Youth & Society) with instant authentic Hadith proofs, rank, and certificate in 9 languages.',
      route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'prophetic-adab:quiz' },
      score: 310,
      introAr: 'إليك «اختبار الآداب والأخلاق النبوية التفاعلي» (٢٠ موقفاً يومياً موثّقاً بالحديث الصحيح):',
      introEn: 'Here is the Interactive Prophetic Etiquette & Character Quiz (20 real-life scenarios):',
    });
  }

  // 0d2f. Wisdom & Memorable Sayings (8 Chapters · 165 Verified Sayings + Daily Wisdom)
  const asksDailyWisdomIntent =
    fuzzyContainsPhrase(normRaw, 'حكمة اليوم') ||
    fuzzyContainsPhrase(normRaw, 'قول اليوم') ||
    fuzzyContainsPhrase(normRaw, 'مقولة اليوم') ||
    rawLower.includes('wisdom of the day') ||
    rawLower.includes('daily wisdom') ||
    rawLower.includes('quote of the day');

  const wisdomTokens = normRaw.split(/\s+/).filter(Boolean);
  const asksWisdomIntent =
    asksDailyWisdomIntent ||
    wisdomTokens.some((tk) =>
      [
        'حكمه',
        'حكمة',
        'حكم',
        'الحكم',
        'مقوله',
        'مقولة',
        'مقولات',
        'اقوال',
        'الاقوال',
        'ماثور',
        'ماثورة',
        'ماثوره',
        'مأثور',
        'مأثورة',
      ].includes(tk)
    ) ||
    fuzzyContainsPhrase(normRaw, 'قول ماثور') ||
    fuzzyContainsPhrase(normRaw, 'اقوال ماثورة') ||
    fuzzyContainsPhrase(normRaw, 'حكم واقوال') ||
    fuzzyContainsPhrase(normRaw, 'جواهر الشعراوي') ||
    rawLower.includes('wisdom') ||
    rawLower.includes('saying') ||
    rawLower.includes('aphorism') ||
    rawLower.includes('proverb') ||
    rawLower.includes('quote');

  if (asksWisdomIntent) {
    const dailyW = getDailyWisdomSaying();
    const dailyCh = getWisdomChapterById(dailyW.chapterId);

    if (asksDailyWisdomIntent) {
      newEncHits.push({
        id: `tool:wisdom:daily:${dailyW.id}`,
        kind: 'entry',
        sectionLabel: isAr
          ? `حِكَم وأقوال مأثورة · حكمة اليوم (${dailyCh.title.ar})`
          : `Wisdom & Sayings · Daily Wisdom (${dailyCh.title.en})`,
        reference: isAr ? dailyW.authorAr : dailyW.authorEn,
        snippet: isAr
          ? `«${dailyW.textAr}» — ${dailyW.authorAr} (${dailyW.sourceAr}). إضاءة عملية: ${dailyW.reflectionAr}`
          : `“${dailyW.textEn}” — ${dailyW.authorEn} (${dailyW.sourceEn}). Insight: ${dailyW.reflectionEn}`,
        route: {
          view: 'encyclopedia',
          slug: 'tazkiyah',
          branchId: `wisdom-sayings:quote:${dailyW.id}`,
        },
        score: 345,
        introAr: 'إليك «حكمة اليوم» من قسم حِكَم وأقوال مأثورة:',
        introEn: 'Here is today’s Wisdom of the Day from our curated collection:',
      });
    } else {
      // Strip generic request words (Unicode/Arabic safe token filter) to isolate the topic or scholar requested
      const WISDOM_STOP_WORDS = new Set([
        'قول', 'قلي', 'قولي', 'لي', 'هات', 'اعطني', 'اعطيني', 'اديني', 'ابحث', 'عن', 'في', 'من', 'على',
        'افتح', 'قسم', 'باب', 'حكمه', 'حكمة', 'حكم', 'الحكم', 'الحكمه', 'مقوله', 'مقولة', 'مقولات',
        'اقوال', 'الاقوال', 'ماثور', 'ماثورة', 'ماثوره', 'مأثور', 'مأثورة', 'جميله', 'جميلة', 'قصيرة',
        'قصيره', 'مؤثرة', 'مؤثره', 'حلوه', 'حلوة', 'ممكن', 'عايز', 'اريد', 'لو', 'سمحت',
        'give', 'me', 'tell', 'show', 'open', 'a', 'an', 'the', 'wisdom', 'quote', 'quotes',
        'saying', 'sayings', 'aphorism', 'proverb', 'about', 'on', 'by', 'from', 'of', 'for',
      ]);
      const cleanedTopic = wisdomTokens
        .filter((w) => w.length >= 2 && !WISDOM_STOP_WORDS.has(w))
        .join(' ')
        .trim();

      const matchedSayings = cleanedTopic.length >= 2 ? searchWisdomSayings(cleanedTopic, 4) : [];

      if (matchedSayings.length > 0) {
        matchedSayings.slice(0, 3).forEach((ws, idx) => {
          const ch = getWisdomChapterById(ws.chapterId);
          newEncHits.push({
            id: `tool:wisdom:match:${ws.id}`,
            kind: 'entry',
            sectionLabel: isAr
              ? `حِكَم وأقوال مأثورة · ${ch.title.ar}`
              : `Wisdom & Sayings · ${ch.title.en}`,
            reference: isAr ? ws.authorAr : ws.authorEn,
            snippet: isAr
              ? `«${ws.textAr}» — ${ws.authorAr} (${ws.sourceAr}). إضاءة: ${ws.reflectionAr}`
              : `“${ws.textEn}” — ${ws.authorEn} (${ws.sourceEn}). Insight: ${ws.reflectionEn}`,
            route: {
              view: 'encyclopedia',
              slug: 'tazkiyah',
              branchId: `wisdom-sayings:quote:${ws.id}`,
            },
            score: 340 - idx * 4,
            introAr:
              'إليك باقة مختارة من قسم «حِكَم وأقوال مأثورة» تطابق سؤالك تماماً (يمكنك فتحها للاستماع أو حفظ البطاقة أو التصميم في الاستوديو):',
            introEn:
              'Here are verified sayings from Wisdom & Memorable Sayings matching your request:',
          });
        });
      } else {
        // Broad request ("قول لي حكمة", "أقوال مأثورة", "افتح قسم الحكم")
        const shaarawiPick =
          WISDOM_SAYINGS.find((s) => s.id === 'w-shaarawi-01') || WISDOM_SAYINGS[0];
        const zuhdPick =
          WISDOM_SAYINGS.find((s) => s.id === 'w-zuhd-01') || WISDOM_SAYINGS[0];

        const broadIntroAr =
          'إليك قسم «حِكَم وأقوال مأثورة» الكامل ومعه حكمة اليوم ومختارات:';
        const broadIntroEn =
          'Here is the Wisdom & Memorable Sayings section with today’s wisdom:';

        newEncHits.push(
          {
            id: 'tool:wisdom:hub',
            kind: 'encyclopedia',
            sectionLabel: isAr
              ? 'موسوعة التزكية · حِكَم وأقوال مأثورة'
              : 'Tazkiyah · Wisdom & Memorable Sayings',
            reference: isAr
              ? 'حِكَم وأقوال مأثورة — الزهد، الرضا، الرزق، الدنيا، الأخلاق، الصبر، العلم، وجواهر الشيخ الشعراوي'
              : 'Wisdom & Memorable Sayings — Curated Verified Aphorisms',
            snippet: isAr
              ? `حكمة اليوم: «${dailyW.textAr}» — ${dailyW.authorAr}. تصفّح أبواب الحكم والمقولات الموثّقة بالاستماع الهادئ وحفظ البطاقة والمشاركة والربط المباشر بالاستوديو.`
              : `Daily Wisdom: “${dailyW.textEn}” — ${dailyW.authorEn}. Explore verified sayings with audio, HD card saving, sharing, and Studio.`,
            route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'wisdom-sayings' },
            score: 342,
            introAr: broadIntroAr,
            introEn: broadIntroEn,
          },
          {
            id: `tool:wisdom:pick:${zuhdPick.id}`,
            kind: 'entry',
            sectionLabel: isAr ? 'حِكَم وأقوال مأثورة · الزهد والرقائق' : 'Wisdom · Zuhd & Heart Softeners',
            reference: isAr ? zuhdPick.authorAr : zuhdPick.authorEn,
            snippet: isAr
              ? `«${zuhdPick.textAr}» — ${zuhdPick.authorAr} (${zuhdPick.sourceAr}).`
              : `“${zuhdPick.textEn}” — ${zuhdPick.authorEn} (${zuhdPick.sourceEn}).`,
            route: {
              view: 'encyclopedia',
              slug: 'tazkiyah',
              branchId: `wisdom-sayings:quote:${zuhdPick.id}`,
            },
            score: 332,
            introAr: broadIntroAr,
            introEn: broadIntroEn,
          },
          {
            id: `tool:wisdom:pick:${shaarawiPick.id}`,
            kind: 'entry',
            sectionLabel: isAr
              ? 'حِكَم وأقوال مأثورة · جواهر الشيخ الشعراوي'
              : 'Wisdom · Gems of Sheikh Al-Shaarawi',
            reference: isAr ? shaarawiPick.authorAr : shaarawiPick.authorEn,
            snippet: isAr
              ? `«${shaarawiPick.textAr}» — ${shaarawiPick.authorAr} (${shaarawiPick.sourceAr}).`
              : `“${shaarawiPick.textEn}” — ${shaarawiPick.authorEn} (${shaarawiPick.sourceEn}).`,
            route: {
              view: 'encyclopedia',
              slug: 'tazkiyah',
              branchId: `wisdom-sayings:quote:${shaarawiPick.id}`,
            },
            score: 328,
            introAr: broadIntroAr,
            introEn: broadIntroEn,
          }
        );
      }
    }
  }

  // 0d3. Scientific & Cosmic Miracles Encyclopedia in Quran & Sunnah (Disciplined Al-Azhar Standard)
  const asksMiraclesBroad =
    fuzzyContainsPhrase(normRaw, 'الاعجاز العلمي') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز العلمي في السنة') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز في السنة') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز الكوني') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز الرقمي') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز العددي') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز التاريخي') ||
    fuzzyContainsPhrase(normRaw, 'موريس بوكاي') ||
    rawLower.includes('scientific miracle') ||
    rawLower.includes('quran and science') ||
    rawLower.includes('sunnah and science') ||
    rawLower.includes('maurice bucaille') ||
    rawLower.includes('numerology');
  for (const ma of MIRACLES_ARTICLES) {
    const pillar = MIRACLES_PILLARS.find((p) => p.id === ma.pillarId);
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ma.titleAr} ${ma.titleEn} ${pillar?.titleAr || ''}`,
      subtitle: `${ma.subtitleAr} ${ma.subtitleEn} ${ma.keywords.join(' ')}`,
      body: `${ma.scientificFactAr} ${ma.scientificFactEn} ${ma.reflectionParagraphsAr.join(' ')} ${ma.azharRuleNoteAr}`,
    });
    const kwHit = ma.keywords.some((kw) => fuzzyContainsPhrase(normRaw, normalizeArabicText(kw)));
    const sc = (m?.score || 0) + (kwHit ? 38 : 0) + (asksMiraclesBroad ? 24 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      const isHadithDossier = ma.surahNumber === 0;
      newEncHits.push({
        id: `tool:miracle:${ma.id}`,
        kind: isHadithDossier ? 'hadith' : 'quran',
        ...(isHadithDossier ? {} : { surahNumber: ma.surahNumber, ayahNumber: ma.ayahNumber }),
        sectionLabel: isAr ? 'موسوعة الإعجاز العلمي في القرآن والسنّة' : 'Scientific Miracles in Quran & Sunnah',
        reference: `${isAr ? ma.titleAr : ma.titleEn} · ${isAr ? ma.quranVerse.referenceAr : ma.quranVerse.referenceEn}`,
        snippet: trimClean(
          isAr
            ? `${ma.scientificFactAr} — الضابط الأزهري: ${ma.azharRuleNoteAr}`
            : `${ma.scientificFactEn} — ${ma.azharRuleNoteEn}`,
          340
        ),
        route: { view: 'encyclopedia', slug: 'miracles', branchId: ma.id },
        score: sc + (kwHit ? 18 : 10),
        introAr: 'إليك من «موسوعة الإعجاز العلمي في القرآن الكريم والسنّة النبوية» بالمنهج الأزهري المنضبط:',
        introEn: 'Here from Al-Zahid’s Scientific Miracles in Quran & Sunnah Encyclopedia (Al-Azhar Standard):',
      });
    }
  }

  // Quran Architecture & Precision Monographs (هندسة وإحكام القرآن الكريم — 7 book-anchored volumes inside Miracles)
  const asksQuranEngineering =
    fuzzyContainsPhrase(normRaw, 'هندسة القران') ||
    fuzzyContainsPhrase(normRaw, 'احكام القران') ||
    fuzzyContainsPhrase(normRaw, 'هندسة واحكام') ||
    fuzzyContainsPhrase(normRaw, 'الوحدة العضوية') ||
    fuzzyContainsPhrase(normRaw, 'علم المناسبات') ||
    fuzzyContainsPhrase(normRaw, 'نظم الدرر') ||
    fuzzyContainsPhrase(normRaw, 'البقاعي') ||
    fuzzyContainsPhrase(normRaw, 'دلائل الاعجاز') ||
    fuzzyContainsPhrase(normRaw, 'الجرجاني') ||
    fuzzyContainsPhrase(normRaw, 'عبد الله دراز') ||
    fuzzyContainsPhrase(normRaw, 'النبأ العظيم') ||
    fuzzyContainsPhrase(normRaw, 'المتشابه اللفظي') ||
    fuzzyContainsPhrase(normRaw, 'البنية الحلقية') ||
    fuzzyContainsPhrase(normRaw, 'الاطناب والايجاز') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز الصوتي') ||
    fuzzyContainsPhrase(normRaw, 'الفواصل القرانية') ||
    rawLower.includes('quran engineering') ||
    rawLower.includes('architecture of the quran') ||
    rawLower.includes('ring structure') ||
    rawLower.includes('munasabat') ||
    rawLower.includes('al-nazm');

  for (const tr of QURAN_ENGINEERING_TREATISES) {
    const chapterTitles = tr.chapters.map((c) => `${c.titleAr} ${c.titleEn}`).join(' ');
    const chapterBody = tr.chapters
      .map((c) => `${c.paragraphsAr.join(' ')} ${c.paragraphsEn.join(' ')}`)
      .join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${tr.titleAr} ${tr.titleEn} ${tr.bookProvenance.bookTitleAr} ${tr.bookProvenance.authorAr}`,
      subtitle: `${tr.subtitleAr} ${tr.subtitleEn} ${chapterTitles}`,
      body: `${tr.executiveSummaryAr} ${tr.executiveSummaryEn} ${tr.establishedLawsAr.join(' ')} ${chapterBody.slice(0, 1800)}`,
    });
    const sc = (m?.score || 0) + (asksQuranEngineering ? 38 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      const firstVerse = tr.chapters.find((c) => c.verses && c.verses.length > 0)?.verses?.[0];
      newEncHits.push({
        id: `tool:quran-engineering:${tr.id}`,
        kind: 'quran',
        ...(firstVerse
          ? { surahNumber: firstVerse.surahNumber, ayahNumber: firstVerse.ayahNumber }
          : {}),
        sectionLabel: isAr
          ? 'هندسة وإحكام القرآن الكريم · الإعجاز العلمي والكوني'
          : 'Architecture & Precision of the Quran · Scientific & Cosmic Signs',
        reference: isAr
          ? `${tr.titleAr} · ${tr.bookProvenance.bookTitleAr} (${tr.bookProvenance.authorAr})`
          : `${tr.titleEn} · ${tr.bookProvenance.bookTitleEn} (${tr.bookProvenance.authorEn})`,
        snippet: trimClean(
          isAr
            ? `${tr.executiveSummaryAr} — من القواعد: ${tr.establishedLawsAr[0] || ''}`
            : `${tr.executiveSummaryEn} — Principle: ${tr.establishedLawsEn[0] || ''}`,
          340
        ),
        route: { view: 'encyclopedia', slug: 'miracles', branchId: tr.id },
        score: sc + (asksQuranEngineering ? 18 : 10),
        introAr: 'إليك من باب «هندسة وإحكام القرآن الكريم» الموثّق بأمهات كتب النظم والبيان والمناسبات:',
        introEn: 'Here from “Architecture & Precision of the Holy Quran” anchored to classical & Al-Azhar reference volumes:',
      });
    }
  }

  const asksSignsOfHour =
    fuzzyContainsPhrase(normRaw, 'علامات الساعة') ||
    fuzzyContainsPhrase(normRaw, 'علامات يوم القيامة') ||
    fuzzyContainsPhrase(normRaw, 'اشراط الساعة') ||
    fuzzyContainsPhrase(normRaw, 'احداث النهاية') ||
    fuzzyContainsPhrase(normRaw, 'الوعد الحق') ||
    fuzzyContainsPhrase(normRaw, 'الدار الاخرة') ||
    fuzzyContainsPhrase(normRaw, 'المسيح الدجال') ||
    fuzzyContainsPhrase(normRaw, 'يأجوج ومأجوج') ||
    fuzzyContainsPhrase(normRaw, 'ياجوج وماجوج') ||
    fuzzyContainsPhrase(normRaw, 'نزول عيسى') ||
    fuzzyContainsPhrase(normRaw, 'طلوع الشمس من مغربها') ||
    fuzzyContainsPhrase(normRaw, 'محمد حسان') ||
    fuzzyContainsPhrase(normRaw, 'عمر عبد الكافي') ||
    rawLower.includes('signs of the hour') ||
    rawLower.includes('judgment day') ||
    rawLower.includes('dajjal') ||
    rawLower.includes('gog and magog');

  for (const ep of ALL_SIGNS_EPISODES) {
    const scholar = getSignsScholarById(ep.scholarId);
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ep.titleAr} ${ep.titleEn} ${scholar?.nameAr || ''} ${scholar?.nameEn || ''}`,
      subtitle: `${ep.subtitleAr} ${ep.subtitleEn} ${ep.sourceNoteAr}`,
      body: `${ep.writtenParagraphsAr.join(' ')} ${ep.summaryEn} ${ep.keywords.join(' ')}`,
    });
    const sc = (m?.score || 0) + (asksSignsOfHour ? 24 : 0);
    if (sc >= (mode === 'high_priority' ? 34 : 24)) {
      const firstVerse = ep.quranRefs[0];
      newEncHits.push({
        id: `tool:signs-of-hour:${ep.id}`,
        kind: 'entry',
        ...(firstVerse
          ? { surahNumber: firstVerse.surahNumber, ayahNumber: firstVerse.ayahNumber }
          : {}),
        sectionLabel: isAr
          ? `موسوعة علامات يوم القيامة · ${scholar?.nameAr || ''}`
          : `Signs of the Hour · ${scholar?.nameEn || ''}`,
        reference: isAr ? `${ep.titleAr} (${ep.sourceNoteAr})` : `${ep.titleEn} (${scholar?.nameEn || ''})`,
        snippet: trimClean(
          isAr ? ep.writtenParagraphsAr[0] || ep.subtitleAr : ep.summaryEn,
          320
        ),
        route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: ep.id },
        score: sc + (asksSignsOfHour ? 16 : 8),
        introAr: 'إليك من «موسوعة علامات يوم القيامة الكبرى والصغرى» بالصوت الحقيقي والنص الموثّق:',
        introEn: 'Here from the “Major & Minor Signs of the Hour Encyclopedia” (Verified Voice & Text):',
      });
    }
  }

  for (const node of SIGNS_TIMELINE_NODES) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${node.titleAr} ${node.titleEn}`,
      subtitle: `${node.shortDescAr} ${node.shortDescEn}`,
      body: `${node.detailedExplanationAr.join(' ')} ${node.detailedExplanationEn} ${node.keywords.join(' ')}`,
    });
    const sc = (m?.score || 0) + (asksSignsOfHour ? 22 : 0);
    if (sc >= (mode === 'high_priority' ? 34 : 24)) {
      newEncHits.push({
        id: `tool:signs-timeline:${node.id}`,
        kind: 'entry',
        ...(node.quranRef
          ? { surahNumber: node.quranRef.surahNumber, ayahNumber: node.quranRef.ayahNumber }
          : {}),
        sectionLabel: isAr
          ? 'الخريطة الزمنية لعلامات يوم القيامة'
          : 'Signs of the Hour · Visual Timeline',
        reference: isAr ? `${node.titleAr} (${node.hadithRef.sourceAr})` : `${node.titleEn} (${node.hadithRef.sourceEn})`,
        snippet: trimClean(isAr ? node.detailedExplanationAr[0] || node.shortDescAr : node.detailedExplanationEn, 320),
        route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'timeline' },
        score: sc + (asksSignsOfHour ? 15 : 8),
        introAr: 'إليك من «الخريطة الزمنية التفاعلية لعلامات يوم القيامة»:',
        introEn: 'Here from the Interactive Visual Timeline of the Signs of the Hour:',
      });
    }
  }

  for (const myth of SIGNS_MYTHS_ENTRIES) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${myth.claimAr} ${myth.claimEn}`,
      subtitle: `${myth.verdictLabelAr} ${myth.scholarRulingAr}`,
      body: `${myth.truthAr.join(' ')} ${myth.truthEn} ${myth.keywords.join(' ')}`,
    });
    const sc = (m?.score || 0) + (asksSignsOfHour ? 20 : 0);
    if (sc >= (mode === 'high_priority' ? 34 : 24)) {
      newEncHits.push({
        id: `tool:signs-myth:${myth.id}`,
        kind: 'entry',
        sectionLabel: isAr
          ? 'صحيح أم شائعة؟ في علامات الساعة'
          : 'Authentic or Myth? · Signs of the Hour',
        reference: isAr ? `${myth.claimAr} — ${myth.verdictLabelAr}` : `${myth.claimEn} — ${myth.verdictLabelEn}`,
        snippet: trimClean(isAr ? `${myth.scholarRulingAr} ${myth.truthAr[0] || ''}` : `${myth.scholarRulingEn} ${myth.truthEn}`, 320),
        route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'myths' },
        score: sc + (asksSignsOfHour ? 16 : 9),
        introAr: 'إليك التحقيق العلمي من موسوعة «صحيح أم شائعة؟» في علامات الساعة:',
        introEn: 'Here from the “Authentic or Myth?” fact-check dossier on the Signs of the Hour:',
      });
    }
  }

  // Feed complete «مكانة الأم وبرّ الوالدين» (14 verified studies + 12 Duas) into Rafiqi's memory
  const asksMotherEnc =
    fuzzyContainsPhrase(normRaw, 'مكانه الام') ||
    fuzzyContainsPhrase(normRaw, 'موسوعه الام') ||
    fuzzyContainsPhrase(normRaw, 'بر الام') ||
    fuzzyContainsPhrase(normRaw, 'بر الوالده') ||
    fuzzyContainsPhrase(normRaw, 'بر الوالدين') ||
    fuzzyContainsPhrase(normRaw, 'حق الام') ||
    fuzzyContainsPhrase(normRaw, 'امك ثم امك') ||
    fuzzyContainsPhrase(normRaw, 'دعاء للام') ||
    fuzzyContainsPhrase(normRaw, 'ادعيه للام') ||
    fuzzyContainsPhrase(normRaw, 'الام المتوفاه') ||
    fuzzyContainsPhrase(normRaw, 'عقوق الامهات') ||
    fuzzyContainsPhrase(normRaw, 'اويس القرني') ||
    rawLower.includes('status of mothers') ||
    rawLower.includes('filial piety') ||
    rawLower.includes('mother encyclopedia') ||
    rawLower.includes('honoring mother') ||
    rawLower.includes('dua for mother');

  for (const st of MOTHER_STUDIES) {
    const pillar = getMotherPillarById(st.pillarId);
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${st.titleAr} ${st.titleEn} ${pillar?.titleAr || ''}`,
      subtitle: `${st.subtitleAr} ${st.subtitleEn} ${st.sourceNoteAr}`,
      body: `${st.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.bodyEn}`).join(' ')} ${st.keywords.join(' ')}`,
    });
    const sc = (m?.score || 0) + (asksMotherEnc ? 22 : 0);
    if (sc >= (mode === 'high_priority' ? 34 : 24)) {
      const firstVerse = st.quranEvidence[0];
      newEncHits.push({
        id: `tool:mother-study:${st.id}`,
        kind: 'entry',
        ...(firstVerse
          ? { surahNumber: firstVerse.surahNumber, ayahNumber: firstVerse.ayahNumber }
          : {}),
        sectionLabel: isAr
          ? `مكانة الأم وبرّ الوالدين · ${pillar?.titleAr || ''}`
          : `Status of Mothers & Filial Piety · ${pillar?.titleEn || ''}`,
        reference: isAr ? `${st.titleAr} (${st.sourceNoteAr})` : `${st.titleEn} (${st.sourceNoteEn})`,
        snippet: trimClean(
          isAr ? st.sections[0]?.bodyAr || st.subtitleAr : st.sections[0]?.bodyEn || st.subtitleEn,
          320
        ),
        route: { view: 'encyclopedia', slug: 'mother', branchId: st.id },
        score: sc + (asksMotherEnc ? 16 : 9),
        introAr: 'إليك من قسم «مكانة الأم وبرّ الوالدين» الموثّق على المنهج الأزهري الوسطي:',
        introEn: 'Here from the verified “Status of Mothers & Filial Piety” section:',
      });
    }
  }

  for (const dua of MOTHER_DUAS) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${dua.titleAr} ${dua.titleEn}`,
      subtitle: `${dua.referenceAr} ${dua.referenceEn}`,
      body: `${dua.textAr} ${dua.textEn}`,
    });
    const sc = (m?.score || 0) + (asksMotherEnc ? 18 : 0);
    if (sc >= (mode === 'high_priority' ? 34 : 24)) {
      newEncHits.push({
        id: `tool:mother-dua:${dua.id}`,
        kind: 'entry',
        sectionLabel: isAr
          ? 'مكانة الأم وبرّ الوالدين · أدعية للأم'
          : 'Status of Mothers & Filial Piety · Duas',
        reference: isAr ? `${dua.titleAr} (${dua.referenceAr})` : `${dua.titleEn} (${dua.referenceEn})`,
        snippet: trimClean(isAr ? dua.textAr : dua.textEn, 300),
        route: { view: 'encyclopedia', slug: 'mother', branchId: 'mother-duas' },
        score: sc + (asksMotherEnc ? 15 : 8),
        introAr: 'إليك هذا الدعاء الجامع للأم من قسم «مكانة الأم وبرّ الوالدين»:',
        introEn: 'Here is a verified supplication for the mother from “Status of Mothers & Filial Piety”:',
      });
    }
  }

  const asksMothers =
    fuzzyContainsPhrase(normRaw, 'امهات المؤمنين') ||
    fuzzyContainsPhrase(normRaw, 'زوجات النبي') ||
    fuzzyContainsPhrase(normRaw, 'الصحابيات') ||
    fuzzyContainsPhrase(normRaw, 'فاطمة الزهراء') ||
    fuzzyContainsPhrase(normRaw, 'ذات النطاقين') ||
    rawLower.includes('mothers of the believers') ||
    rawLower.includes('sahabiyyat');
  const asksKhulafa =
    fuzzyContainsPhrase(normRaw, 'الخلفاء الراشدين') ||
    fuzzyContainsPhrase(normRaw, 'الخلفاء الراشدون') ||
    fuzzyContainsPhrase(normRaw, 'عمر بن عبد العزيز') ||
    rawLower.includes('rightly guided caliphs') ||
    rawLower.includes('umar ibn abd al-aziz');
  const asksTenPromised =
    fuzzyContainsPhrase(normRaw, 'العشرة المبشرين') ||
    fuzzyContainsPhrase(normRaw, 'العشرة المبشرون') ||
    fuzzyContainsPhrase(normRaw, 'المبشرين بالجنة') ||
    rawLower.includes('ten promised paradise');
  const asksSahabah =
    fuzzyContainsPhrase(normRaw, 'الصحابة') ||
    fuzzyContainsPhrase(normRaw, 'سير الصحابة') ||
    fuzzyContainsPhrase(normRaw, 'ابو ذر') ||
    fuzzyContainsPhrase(normRaw, 'ابي ذر') ||
    rawLower.includes('companions') ||
    rawLower.includes('abu dharr');
  const asksBioIdentity =
    fuzzyContainsPhrase(normRaw, 'بطاقة') ||
    fuzzyContainsPhrase(normRaw, 'نسب') ||
    fuzzyContainsPhrase(normRaw, 'كنية') ||
    fuzzyContainsPhrase(normRaw, 'لقب') ||
    fuzzyContainsPhrase(normRaw, 'ولد') ||
    fuzzyContainsPhrase(normRaw, 'توفي') ||
    rawLower.includes('identity') ||
    rawLower.includes('dossier') ||
    rawLower.includes('lineage');

  const TEN_PROMISED_SET = new Set([
    'abu-bakr',
    'umar-ibn-khattab',
    'uthman-ibn-affan',
    'ali-ibn-abi-talib',
    'abu-ubaydah',
    'talhah-ibn-ubaydullah',
    'zubayr-ibn-awwam',
    'abdurrahman-ibn-awf',
    'saad-ibn-abi-waqqas',
    'said-ibn-zayd',
  ]);

  for (const bio of SEERAH_BIOGRAPHIES) {
    const idCard = getCompanionIdentityCard(bio);
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${bio.nameAr} ${bio.nameEn} ${bio.epithetAr} ${bio.epithetEn} ${idCard.kunyahAndTitleAr} ${idCard.kunyahAndTitleEn}`,
      subtitle: `${bio.summaryAr} ${bio.summaryEn} ${idCard.fullNameAr} ${idCard.fullNameEn}`,
      body: `${bio.biographyAr} ${bio.biographyEn} ${idCard.birthDeathAr} ${idCard.islamMilestoneAr} ${idCard.majorRoleAr} ${idCard.prophetTestimonyAr} ${bio.quoteOrVirtueAr}`,
    });
    const cleanNameAr = normalizeArabicText(
      bio.nameAr
        .replace(/رضي الله عن[هما]+/g, '')
        .replace(/رحمه الله/g, '')
        .replace(/أم المؤمنين/g, '')
        .replace(/السيدة/g, '')
        .trim()
    );
    const directNameHit =
      (cleanNameAr.length >= 4 && fuzzyContainsPhrase(normRaw, cleanNameAr)) ||
      (bio.nameEn.length >= 4 && rawLower.includes(bio.nameEn.toLowerCase()));
    const groupBonus =
      (bio.group === 'mothers' && asksMothers) ||
      (bio.group === 'khulafa' && asksKhulafa) ||
      (bio.group === 'sahabah' && asksSahabah) ||
      (asksTenPromised && TEN_PROMISED_SET.has(bio.id))
        ? 28
        : 0;
    const sc = (m?.score || 0) + groupBonus + (directNameHit ? 26 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      const secAr =
        bio.group === 'mothers'
          ? bio.id.startsWith('sahabiyyah-')
            ? 'الصحابيات الجليلات رضي الله عنهن'
            : 'أمهات المؤمنين رضي الله عنهن'
          : bio.group === 'khulafa'
            ? 'الخلفاء الراشدون رضي الله عنهم'
            : 'الصحابة الكرام رضي الله عنهم';
      const secEn =
        bio.group === 'mothers'
          ? bio.id.startsWith('sahabiyyah-')
            ? 'Noble Sahabiyyat'
            : 'Mothers of the Believers'
          : bio.group === 'khulafa'
            ? 'Rightly-Guided Caliphs'
            : 'Noble Companions';
      const snippetText = asksBioIdentity || directNameHit
        ? isAr
          ? `الاسم والنسب: ${idCard.fullNameAr} · الكنية واللقب: ${idCard.kunyahAndTitleAr} · المولد والوفاة: ${idCard.birthDeathAr} · ${bio.summaryAr}`
          : `Full Name: ${idCard.fullNameEn} · Title: ${idCard.kunyahAndTitleEn} · Era: ${idCard.birthDeathEn} · ${bio.summaryEn}`
        : `${isAr ? bio.summaryAr : bio.summaryEn} · ${isAr ? bio.quoteOrVirtueAr : bio.quoteOrVirtueEn}`;
      newEncHits.push({
        id: `tool:bio:${bio.id}`,
        kind: 'entry',
        sectionLabel: isAr ? secAr : secEn,
        reference: `${isAr ? bio.nameAr : bio.nameEn} — ${isAr ? bio.epithetAr : bio.epithetEn}`,
        snippet: trimClean(snippetText, 320),
        route: { view: 'encyclopedia', slug: 'seerah', branchId: bio.id },
        score: sc + 8,
        introAr: `إليك السيرة والبطاقة التعريفية الرسمية من قسم «${secAr}» في موسوعة السيرة والصحابة:`,
        introEn: `Here is the verified biography and Official Identity Card from ${secEn}:`,
      });
    }
  }

  // 0e. Al-Nawawi's Forty Hadith Explained
  const asksNawawi =
    fuzzyContainsPhrase(normRaw, 'الاربعون النووية') ||
    fuzzyContainsPhrase(normRaw, 'الاربعين النووية') ||
    rawLower.includes('forty hadith') ||
    rawLower.includes('nawawi forty');
  for (const nh of NAWAWI_FORTY_EXPLAINED) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${nh.titleAr} ${nh.titleEn}`,
      subtitle: `${nh.narratorAr} ${nh.sourceAr}`,
      body: `${nh.textAr} ${nh.textEn} ${nh.explanationAr} ${nh.explanationEn}`,
    });
    const sc = (m?.score || 0) + (asksNawawi ? 30 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:nawawi:${nh.number}`,
        kind: 'entry',
        sectionLabel: isAr ? 'الأربعون النووية مشروحة' : 'Al-Nawawi’s Forty Hadith',
        reference: `${isAr ? `الحديث (${nh.number}): ${nh.titleAr}` : `Hadith #${nh.number}: ${nh.titleEn}`} · ${nh.sourceAr}`,
        snippet: trimClean(
          `${isAr ? nh.textAr : nh.textEn} — ${isAr ? nh.explanationAr : nh.explanationEn}`,
          280
        ),
        route: { view: 'encyclopedia', slug: 'hadith', branchId: 'nawawi' },
        score: sc + 6,
        introAr: 'إليك من «الأربعين النووية المشروحة» للإمام النووي رحمه الله:',
        introEn: 'Here from Imam al-Nawawi’s Explained Forty Hadith:',
      });
    }
  }

  // 0e2. Riyad as-Salihin (Imam al-Nawawi) — 10 thematic chapters with verified explanations & audio
  const asksRiyad =
    fuzzyContainsPhrase(normRaw, 'رياض الصالحين') ||
    rawLower.includes('riyad') ||
    rawLower.includes('riyadh as-salihin') ||
    rawLower.includes('gardens of the righteous');
  for (const rh of RIYAD_SALIHIN_HADITHS) {
    const bookMeta = RIYAD_SALIHIN_BOOKS.find((b) => b.id === rh.bookId);
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${rh.titleAr} ${rh.titleEn} ${bookMeta?.titleAr || ''} ${bookMeta?.titleEn || ''}`,
      subtitle: `${rh.narratorAr} ${rh.narratorEn} ${rh.sourceAr} ${rh.sourceEn}`,
      body: `${rh.textAr} ${rh.textEn} ${rh.explanationAr} ${rh.explanationEn} ${rh.benefitsAr.join(' ')}`,
    });
    const sc = (m?.score || 0) + (asksRiyad ? 32 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      newEncHits.push({
        id: `tool:riyad:${rh.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'رياض الصالحين · الإمام النووي' : 'Riyad as-Salihin · Imam al-Nawawi',
        reference: `${isAr ? rh.titleAr : rh.titleEn} · ${isAr ? rh.sourceAr : rh.sourceEn}`,
        snippet: trimClean(
          `${isAr ? rh.textAr : rh.textEn} — ${isAr ? rh.explanationAr : rh.explanationEn}`,
          300
        ),
        route: { view: 'encyclopedia', slug: 'hadith', branchId: 'riyad' },
        score: sc + 7,
        introAr: 'إليك حديثاً موثّقاً من كتاب «رياض الصالحين» للإمام النووي رحمه الله:',
        introEn: 'Here is a verified narration from Imam al-Nawawi’s Riyad as-Salihin:',
      });
    }
  }

  // 0e3. Canonical Hadith Books Direct Routing (Bukhari, Muslim, Tirmidhi, Ibn Majah, Abu Dawud, Nasa'i, Malik)
  const canonicalHadithMatchers: Array<{
    id: string;
    branchId: string;
    patternsAr: string[];
    patternsEn: string[];
    titleAr: string;
    titleEn: string;
    snippetAr: string;
    snippetEn: string;
  }> = [
    {
      id: 'bukhari',
      branchId: 'bukhari',
      patternsAr: ['صحيح البخاري', 'البخاري'],
      patternsEn: ['sahih al-bukhari', 'sahih bukhari', 'bukhari'],
      titleAr: 'صحيح الإمام البخاري',
      titleEn: 'Sahih al-Bukhari',
      snippetAr:
        'الجامع المسند الصحيح المختصر للإمام محمد بن إسماعيل البخاري — أصحّ كتب السنة النبوية، متاح للبحث والقراءة والاستماع الموثّق في موسوعة الحديث.',
      snippetEn:
        'Imam al-Bukhari’s authentic collection — browse, search, and listen to verified narrations in the Hadith Encyclopedia.',
    },
    {
      id: 'muslim',
      branchId: 'muslim',
      patternsAr: ['صحيح مسلم', 'الامام مسلم'],
      patternsEn: ['sahih muslim', 'imam muslim'],
      titleAr: 'صحيح الإمام مسلم',
      titleEn: 'Sahih Muslim',
      snippetAr:
        'المسند الصحيح المختصر للإمام مسلم بن الحجاج النيسابوري — أجمع الكتب ترتيباً للأبواب والأسانيد، متاح للتصفح والاستماع في موسوعة الحديث.',
      snippetEn:
        'Imam Muslim’s renowned collection arranged by thematic chapters with full Arabic text, translation, and male voice narration.',
    },
    {
      id: 'tirmidhi',
      branchId: 'tirmidhi',
      patternsAr: ['جامع الترمذي', 'سنن الترمذي', 'الترمذي'],
      patternsEn: ['jami at-tirmidhi', 'sunan tirmidhi', 'tirmidhi'],
      titleAr: 'جامع الإمام الترمذي',
      titleEn: 'Jami‘ at-Tirmidhi',
      snippetAr:
        'جامع الإمام أبي عيسى الترمذي المشهور ببيان درجات الأحاديث ومذاهب الفقهاء، متاح مباشرة في موسوعة الحديث الشريف.',
      snippetEn:
        'Imam at-Tirmidhi’s collection noting Hadith grades and juristic rulings, available directly inside the Hadith Encyclopedia.',
    },
    {
      id: 'ibnmajah',
      branchId: 'ibnmajah',
      patternsAr: ['سنن ابن ماجه', 'ابن ماجه'],
      patternsEn: ['sunan ibn majah', 'ibn majah'],
      titleAr: 'سنن الإمام ابن ماجه',
      titleEn: 'Sunan Ibn Majah',
      snippetAr:
        'سنن الإمام ابن ماجه القزويني سادس الكتب الستة بحُسن تبويبه الفقهي، متاح للبحث والاستماع مباشرة في موسوعة الحديث.',
      snippetEn:
        'Sunan Ibn Majah, sixth of the canonical collections, available to read and listen to inside the Hadith Encyclopedia.',
    },
    {
      id: 'sunan-others',
      branchId: 'sunan-others',
      patternsAr: ['سنن ابي داود', 'ابو داود', 'ابي داود', 'سنن النسائي', 'النسائي', 'موطا مالك', 'الموطا'],
      patternsEn: ['abu dawud', 'abi dawud', 'nasai', "nasa'i", 'muwatta', 'imam malik'],
      titleAr: 'سنن أبي داود والنسائي وموطأ مالك',
      titleEn: 'Sunan Abi Dawud, An-Nasa’i & Muwatta Malik',
      snippetAr:
        'أمهات كتب السنن والأحكام (سنن أبي داود، سنن النسائي، وموطأ الإمام مالك) متاحة بتصفح مباشر واستماع صوتي داخل موسوعة الحديث.',
      snippetEn:
        'Sunan Abi Dawud, Sunan an-Nasa’i, and Imam Malik’s Muwatta are ready to browse and listen to inside the Hadith Encyclopedia.',
    },
  ];
  for (const cm of canonicalHadithMatchers) {
    const matched =
      cm.patternsAr.some((p) => fuzzyContainsPhrase(normRaw, normalizeArabicText(p))) ||
      cm.patternsEn.some((p) => rawLower.includes(p));
    if (matched) {
      newEncHits.push({
        id: `tool:hadith-book:${cm.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'موسوعة الحديث الشريف · الكتب الستة' : 'Hadith Encyclopedia · Canonical Books',
        reference: isAr ? cm.titleAr : cm.titleEn,
        snippet: isAr ? cm.snippetAr : cm.snippetEn,
        route: { view: 'encyclopedia', slug: 'hadith', branchId: cm.branchId },
        score: 48,
        introAr: `يمكنك فتح «${cm.titleAr}» مباشرةً من موسوعة الحديث الشريف للقراءة والبحث والاستماع:`,
        introEn: `You can open ${cm.titleEn} directly inside the Hadith Encyclopedia to browse, search, and listen:`,
      });
    }
  }

  // 0e4. Hadith Sciences & Terminology (HADITH_SCIENCES_CHAPTERS)
  const asksHadithSciences =
    fuzzyContainsPhrase(normRaw, 'علوم الحديث') ||
    fuzzyContainsPhrase(normRaw, 'مصطلح الحديث') ||
    fuzzyContainsPhrase(normRaw, 'الاسناد') ||
    fuzzyContainsPhrase(normRaw, 'شروط الحديث الصحيح') ||
    fuzzyContainsPhrase(normRaw, 'الجرح والتعديل') ||
    fuzzyContainsPhrase(normRaw, 'الكتب الستة') ||
    rawLower.includes('hadith science') ||
    rawLower.includes('isnad') ||
    rawLower.includes('mustalah') ||
    rawLower.includes('six canonical');
  for (const ch of HADITH_SCIENCES_CHAPTERS) {
    const secBody = ch.sections
      .map((s) => `${s.headingAr} ${s.headingEn} ${s.bodyAr} ${s.bodyEn}`)
      .join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.titleAr} ${ch.titleEn} ${ch.kickerAr} ${ch.kickerEn}`,
      subtitle: `${ch.subtitleAr} ${ch.subtitleEn} ${ch.sourcesAr.join(' ')}`,
      body: secBody,
    });
    const sc = (m?.score || 0) + (asksHadithSciences ? 26 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      const firstSec = ch.sections[0];
      newEncHits.push({
        id: `tool:hadith-science:${ch.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'علوم الحديث والمصطلح' : 'Hadith Sciences & Terminology',
        reference: isAr ? ch.titleAr : ch.titleEn,
        snippet: trimClean(
          `${isAr ? ch.subtitleAr : ch.subtitleEn}${firstSec ? ` — ${isAr ? firstSec.bodyAr : firstSec.bodyEn}` : ''}`,
          300
        ),
        route: { view: 'encyclopedia', slug: 'hadith', branchId: ch.id },
        score: sc + 6,
        introAr: 'إليك من باب «علوم الحديث ومصطلحه» في موسوعة الحديث الشريف:',
        introEn: 'Here from the Hadith Sciences & Terminology chapter:',
      });
    }
  }

  // 0e5. Tafsir & Quranic Sciences (TAFSIR_SCIENCES_CHAPTERS + Comparative Tafsir)
  const asksTafsirSciences =
    fuzzyContainsPhrase(normRaw, 'علوم القران') ||
    fuzzyContainsPhrase(normRaw, 'اسباب النزول') ||
    fuzzyContainsPhrase(normRaw, 'المكي والمدني') ||
    fuzzyContainsPhrase(normRaw, 'المحكم والمتشابه') ||
    fuzzyContainsPhrase(normRaw, 'جمع القران') ||
    fuzzyContainsPhrase(normRaw, 'الاعجاز البياني') ||
    fuzzyContainsPhrase(normRaw, 'قواعد التفسير') ||
    rawLower.includes('quranic science') ||
    rawLower.includes('asbab al-nuzul') ||
    rawLower.includes('makki') ||
    rawLower.includes('muhkam');
  for (const ch of TAFSIR_SCIENCES_CHAPTERS) {
    const secBody = ch.sections
      .map((s) => `${s.headingAr} ${s.headingEn} ${s.bodyAr} ${s.bodyEn}`)
      .join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.title.ar} ${ch.title.en} ${ch.kickerAr} ${ch.kickerEn}`,
      subtitle: `${ch.subtitle.ar} ${ch.subtitle.en} ${ch.sourcesAr.join(' ')}`,
      body: secBody,
    });
    const sc = (m?.score || 0) + (asksTafsirSciences ? 26 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      const firstSec = ch.sections[0];
      newEncHits.push({
        id: `tool:tafsir-science:${ch.id}`,
        kind: 'entry',
        sectionLabel: isAr ? 'التفسير وعلوم القرآن' : 'Tafsir & Quranic Sciences',
        reference: isAr ? ch.title.ar : ch.title.en,
        snippet: trimClean(
          `${isAr ? ch.subtitle.ar : ch.subtitle.en}${firstSec ? ` — ${isAr ? firstSec.bodyAr : firstSec.bodyEn}` : ''}`,
          300
        ),
        route: { view: 'encyclopedia', slug: 'tafsir', branchId: ch.id },
        score: sc + 6,
        introAr: 'إليك من باب «علوم القرآن وأسباب النزول» في موسوعة التفسير:',
        introEn: 'Here from Quranic Sciences & Asbab al-Nuzul in the Tafsir Encyclopedia:',
      });
    }
  }
  if (
    fuzzyContainsPhrase(normRaw, 'مقارنة التفاسير') ||
    rawLower.includes('compare tafsir') ||
    rawLower.includes('comparative tafsir')
  ) {
    newEncHits.push({
      id: 'tool:tafsir-compare',
      kind: 'entry',
      sectionLabel: isAr ? 'موسوعة التفسير · مقارنة التفاسير' : 'Tafsir Encyclopedia · Comparative Studio',
      reference: isAr ? 'مقارنة التفاسير آيةً بآية' : 'Comparative Tafsir Studio',
      snippet: isAr
        ? 'قارن أقوال المفسرين (الميسّر، ابن كثير، السعدي، الوسيط، الجلالين، والقرطبي) جنباً إلى جنب لكل آية مع التلاوة والقراءة الصوتية.'
        : 'Compare classical exegetes side by side on any Ayah with Quran recitation and narrated audio.',
      route: { view: 'encyclopedia', slug: 'tafsir', branchId: 'tafsir-compare' },
      score: 52,
      introAr: 'يمكنك فتح «مقارنة التفاسير» مباشرةً لاختيار أي آية والمقارنة بين أمهات كتب التفسير:',
      introEn: 'You can open the Comparative Tafsir Studio directly to compare classical exegetes side by side:',
    });
  }

  // 0e6. Human & Family 5-Encyclopedia Suite (Family, Status of Women, Manhood & Qiwamah, Youth, Human Relations + Pioneer Profiles)
  const suiteSectionNames: Record<string, { ar: string; en: string }> = {
    family: { ar: 'موسوعة الأسرة والحياة', en: 'Family & Life Encyclopedia' },
    woman: { ar: 'مكانة المرأة في الإسلام', en: 'Status of Women in Islam' },
    manhood: { ar: 'موسوعة الرجل والمروءة', en: 'Manhood & Chivalry' },
    youth: { ar: 'شباب الزاهد', en: 'Al-Zahid Youth' },
    'human-relations': { ar: 'موسوعة الإنسان والعلاقات', en: 'Human Nature & Relationships' },
  };

  // 0e6-a. Foundational 8-Chapter Treatise: «مكانة المرأة في الإسلام»
  const asksWomanStatus =
    fuzzyContainsPhrase(normRaw, 'مكانه المراه') ||
    fuzzyContainsPhrase(normRaw, 'تكريم المراه') ||
    fuzzyContainsPhrase(normRaw, 'حكمه الحجاب') ||
    fuzzyContainsPhrase(normRaw, 'الحجاب') ||
    fuzzyContainsPhrase(normRaw, 'الخمار') ||
    fuzzyContainsPhrase(normRaw, 'الملابس الفضفاضه') ||
    fuzzyContainsPhrase(normRaw, 'المجتمع الذكوري') ||
    fuzzyContainsPhrase(normRaw, 'رفقا بالقوارير') ||
    fuzzyContainsPhrase(normRaw, 'استوصوا بالنساء') ||
    fuzzyContainsPhrase(normRaw, 'الجوهره المصونه') ||
    fuzzyContainsPhrase(normRaw, 'شقائق الرجال') ||
    rawLower.includes('status of women') ||
    rawLower.includes('hijab wisdom') ||
    rawLower.includes('modesty in islam') ||
    rawLower.includes('patriarchal');

  for (const ch of WOMAN_STATUS_MANIFESTO_CHAPTERS) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.titleAr} ${ch.titleEn} ${ch.kickerAr} ${ch.kickerEn}`,
      subtitle: `${ch.subtitleAr} ${ch.subtitleEn} ${ch.pullQuoteAr} ${ch.pullQuoteEn}`,
      body: `${ch.paragraphsAr.join(' ')} ${ch.paragraphsEn.join(' ')} ${ch.verses.map((v) => v.textAr).join(' ')} ${ch.hadiths.map((h) => `${h.textAr} ${h.textEn}`).join(' ')} ${ch.keywords.join(' ')}`,
    });
    const kwHit = ch.keywords.some((kw) => {
      const nkw = normalizeArabicText(kw);
      return (nkw && fuzzyContainsPhrase(normRaw, nkw)) || rawLower.includes(kw.toLowerCase());
    });
    const sc = (m?.score || 0) + (kwHit ? 24 : 0) + (asksWomanStatus ? 18 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      const firstVerse = ch.verses[0];
      newEncHits.push({
        id: `tool:woman-manifesto:${ch.id}`,
        kind: 'entry',
        ...(firstVerse
          ? { surahNumber: firstVerse.surah, ayahNumber: firstVerse.ayah }
          : {}),
        sectionLabel: isAr
          ? 'مكانة المرأة في الإسلام · الرسالة التأسيسية'
          : 'Status of Women in Islam · Foundational Treatise',
        reference: isAr
          ? `${ch.titleAr} (${ch.sourcesAr[0] || 'منهج الأزهر الشريف'})`
          : `${ch.titleEn} (${ch.sourcesEn[0] || 'Al-Azhar Methodology'})`,
        snippet: trimClean(
          isAr ? ch.paragraphsAr[0] || ch.pullQuoteAr : ch.paragraphsEn[0] || ch.pullQuoteEn,
          330
        ),
        route: { view: 'encyclopedia', slug: 'woman', branchId: ch.id },
        score: sc + (asksWomanStatus ? 14 : 9),
        introAr: 'إليك من الرسالة التأسيسية في «مكانة المرأة في الإسلام» على منهج الأزهر الوسطي:',
        introEn: 'Here from the foundational treatise in “Status of Women in Islam”:',
      });
    }
  }

  // Feed Rafiqi Brain: «كتاب الأم» للإمام الشافعي (8 Volumes · 24 Chapters)
  const asksKitabUmm =
    fuzzyContainsPhrase(normRaw, 'كتاب الام') ||
    fuzzyContainsPhrase(normRaw, 'الامام الشافعي') ||
    fuzzyContainsPhrase(normRaw, 'الرسالة للشافعي') ||
    fuzzyContainsPhrase(normRaw, 'القديم والجديد') ||
    fuzzyContainsPhrase(normRaw, 'المذهب الشافعي') ||
    rawLower.includes('kitab al-umm') ||
    rawLower.includes('al-umm') ||
    rawLower.includes('imam shafii') ||
    rawLower.includes('al-risalah');

  const ummVolMap = new Map(KITAB_AL_UMM_VOLUMES.map((v) => [v.id, v]));
  for (const ch of KITAB_AL_UMM_CHAPTERS) {
    const vol = ummVolMap.get(ch.volumeId);
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.title.ar} ${ch.title.en} كتاب الأم الإمام الشافعي`,
      subtitle: `${ch.subtitle.ar} ${ch.subtitle.en} ${vol?.title.ar || ''} ${vol?.title.en || ''}`,
      body: `${ch.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.headingEn} ${s.bodyEn}`).join(' ')} ${ch.rulingsAr.join(' ')} ${ch.rulingsEn.join(' ')} ${ch.keywords.join(' ')}`,
    });
    const kwHit = ch.keywords.some((kw) => {
      const nkw = normalizeArabicText(kw);
      return (nkw && fuzzyContainsPhrase(normRaw, nkw)) || rawLower.includes(kw.toLowerCase());
    });
    const sc = (m?.score || 0) + (kwHit ? 24 : 0) + (asksKitabUmm ? 20 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      const firstQ = ch.quranEvidence[0];
      newEncHits.push({
        id: `tool:kitab-al-umm:${ch.id}`,
        kind: 'entry',
        ...(firstQ ? { surahNumber: firstQ.surah, ayahNumber: firstQ.ayah } : {}),
        sectionLabel: isAr
          ? 'الفقه الإسلامي · كتاب الأم للإمام الشافعي'
          : 'Islamic Fiqh · Kitab al-Umm (Imam al-Shafi‘i)',
        reference: isAr
          ? `${ch.title.ar} (${ch.sourceCitationAr})`
          : `${ch.title.en} (${ch.sourceCitationEn})`,
        snippet: trimClean(
          isAr ? ch.sections[0]?.bodyAr || ch.subtitle.ar : ch.sections[0]?.bodyEn || ch.subtitle.en,
          340
        ),
        route: { view: 'encyclopedia', slug: 'fiqh', branchId: ch.id },
        score: sc + (asksKitabUmm ? 14 : 9),
        introAr: 'إليك من موسوعة «كتاب الأم» للإمام محمد بن إدريس الشافعي رحمه الله:',
        introEn: 'Here from Imam Muhammad ibn Idris al-Shafi‘i’s “Kitab al-Umm”:',
      });
    }
  }

  // Feed Rafiqi Brain: «إحياء علوم الدين» و«البسيط والوسيط والوجيز» للإمام الغزالي (8 Volumes · 24 Chapters)
  const asksGhazaliComplete =
    fuzzyContainsPhrase(normRaw, 'احياء علوم الدين') ||
    fuzzyContainsPhrase(normRaw, 'البسيط والوسيط والوجيز') ||
    fuzzyContainsPhrase(normRaw, 'الوجيز للغزالي') ||
    fuzzyContainsPhrase(normRaw, 'الوسيط للغزالي') ||
    fuzzyContainsPhrase(normRaw, 'البسيط للغزالي') ||
    fuzzyContainsPhrase(normRaw, 'المستصفى') ||
    fuzzyContainsPhrase(normRaw, 'ربع المهلكات') ||
    fuzzyContainsPhrase(normRaw, 'ربع المنجيات') ||
    fuzzyContainsPhrase(normRaw, 'ربع العادات') ||
    fuzzyContainsPhrase(normRaw, 'ربع العبادات') ||
    fuzzyContainsPhrase(normRaw, 'ابو حامد الغزالي') ||
    rawLower.includes('ihya ulum') ||
    rawLower.includes('al-basit') ||
    rawLower.includes('al-wasit') ||
    rawLower.includes('al-wajiz') ||
    rawLower.includes('al-mustasfa') ||
    rawLower.includes('ghazali');

  const ghazaliVolMap = new Map(GHAZALI_COMPLETE_VOLUMES.map((v) => [v.id, v]));
  for (const ch of GHAZALI_COMPLETE_CHAPTERS) {
    const vol = ghazaliVolMap.get(ch.volumeId);
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.title.ar} ${ch.title.en} إحياء علوم الدين البسيط والوسيط والوجيز الغزالي`,
      subtitle: `${ch.subtitle.ar} ${ch.subtitle.en} ${vol?.title.ar || ''} ${vol?.title.en || ''}`,
      body: `${ch.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.headingEn} ${s.bodyEn}`).join(' ')} ${ch.rulingsAr.join(' ')} ${ch.rulingsEn.join(' ')} ${ch.keywords.join(' ')}`,
    });
    const kwHit = ch.keywords.some((kw) => {
      const nkw = normalizeArabicText(kw);
      return (nkw && fuzzyContainsPhrase(normRaw, nkw)) || rawLower.includes(kw.toLowerCase());
    });
    const sc = (m?.score || 0) + (kwHit ? 24 : 0) + (asksGhazaliComplete ? 20 : 0);
    if (sc >= (mode === 'high_priority' ? 30 : 20)) {
      const firstQ = ch.quranEvidence[0];
      newEncHits.push({
        id: `tool:ghazali-complete:${ch.id}`,
        kind: 'entry',
        ...(firstQ ? { surahNumber: firstQ.surah, ayahNumber: firstQ.ayah } : {}),
        sectionLabel: isAr
          ? 'الإمام الغزالي · إحياء علوم الدين والبسيط والوسيط والوجيز'
          : 'Imam al-Ghazali · Ihya’ Ulum al-Din & Shafi‘i Fiqh Trilogy',
        reference: isAr
          ? `${ch.title.ar} (${ch.sourceCitationAr})`
          : `${ch.title.en} (${ch.sourceCitationEn})`,
        snippet: trimClean(
          isAr ? ch.sections[0]?.bodyAr || ch.subtitle.ar : ch.sections[0]?.bodyEn || ch.subtitle.en,
          340
        ),
        route: { view: 'encyclopedia', slug: 'fiqh', branchId: ch.id },
        score: sc + (asksGhazaliComplete ? 14 : 9),
        introAr: 'إليك من موسوعة الإمام أبي حامد الغزالي (إحياء علوم الدين وثلاثية البسيط والوسيط والوجيز):',
        introEn: 'Here from Imam Abu Hamid al-Ghazali’s Ihya’ Ulum al-Din & Shafi‘i Fiqh Trilogy:',
      });
    }
  }

  for (const ch of ALL_HUMAN_SUITE_CHAPTERS) {
    const secBody = [
      ...ch.scholarlySections.map((s) => `${s.headingAr} ${s.headingEn} ${s.bodyAr} ${s.bodyEn}`),
      ...ch.humanScienceInsights.map((s) => `${s.headingAr} ${s.headingEn} ${s.bodyAr} ${s.bodyEn}`),
      ch.hadith.textAr,
      ch.hadith.textEn,
      ch.scenario.situationAr,
      ch.scenario.wisePathAr,
    ].join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.titleAr} ${ch.titleEn} ${ch.kickerAr} ${ch.kickerEn}`,
      subtitle: `${ch.subtitleAr} ${ch.subtitleEn} ${ch.keywords.join(' ')}`,
      body: secBody,
    });
    const kwHit = ch.keywords.some((kw) => {
      const nkw = normalizeArabicText(kw);
      return (nkw && fuzzyContainsPhrase(normRaw, nkw)) || rawLower.includes(kw.toLowerCase());
    });
    const sc = (m?.score || 0) + (kwHit ? 26 : 0);
    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      const secMeta = suiteSectionNames[ch.encyclopediaSlug] || suiteSectionNames.family;
      const firstScholarly = ch.scholarlySections[0];
      newEncHits.push({
        id: `tool:human:${ch.id}`,
        kind: 'entry',
        sectionLabel: isAr ? secMeta.ar : secMeta.en,
        reference: isAr ? ch.titleAr : ch.titleEn,
        snippet: trimClean(
          `${isAr ? ch.subtitleAr : ch.subtitleEn}${firstScholarly ? ` — ${isAr ? firstScholarly.bodyAr : firstScholarly.bodyEn}` : ''}`,
          320
        ),
        route: { view: 'encyclopedia', slug: ch.encyclopediaSlug, branchId: ch.id },
        score: sc + 7,
        introAr: `إليك من «${secMeta.ar}» بالتأصيل الشرعي والرؤية التربوية والموقف العملي:`,
        introEn: `Here from ${secMeta.en} with verified scriptural, scholarly, and practical insight:`,
      });
    }
  }
  for (const pioneer of WOMAN_PIONEER_PROFILES) {
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${pioneer.nameAr} ${pioneer.nameEn} ${pioneer.titleAr} ${pioneer.titleEn}`,
      subtitle: `${pioneer.eraAr} ${pioneer.eraEn}`,
      body: `${pioneer.summaryAr} ${pioneer.summaryEn} ${pioneer.impactAr} ${pioneer.impactEn}`,
    });
    const sc = m?.score || 0;
    if (sc >= (mode === 'high_priority' ? 28 : 20)) {
      newEncHits.push({
        id: `tool:woman-pioneer:${pioneer.id}`,
        kind: 'entry',
        sectionLabel: isAr
          ? 'مكانة المرأة في الإسلام · رائدات التاريخ الإسلامي'
          : 'Status of Women in Islam · Pioneers',
        reference: `${isAr ? pioneer.nameAr : pioneer.nameEn} — ${isAr ? pioneer.titleAr : pioneer.titleEn}`,
        snippet: trimClean(
          `${isAr ? pioneer.summaryAr : pioneer.summaryEn} · ${isAr ? pioneer.impactAr : pioneer.impactEn}`,
          320
        ),
        route: { view: 'encyclopedia', slug: 'woman', branchId: 'woman-pioneers' },
        score: sc + 8,
        introAr: 'إليك البطاقة التعريفية الموثّقة من قسم «رائدات التاريخ الإسلامي» في مكانة المرأة في الإسلام:',
        introEn: 'Here is the documented profile from Pioneering Women in Islamic History:',
      });
    }
  }

  // 0f. Al-Azhar Balanced Creed Encyclopedia (16 full chapters: Six Pillars, Al-Azhar Creed Texts, Destiny/Trials/Love)
  const asksAqidahBroad =
    fuzzyContainsPhrase(normRaw, 'اركان الايمان') ||
    fuzzyContainsPhrase(normRaw, 'العقيدة الطحاوية') ||
    fuzzyContainsPhrase(normRaw, 'جوهرة التوحيد') ||
    fuzzyContainsPhrase(normRaw, 'حاشية الباجوري') ||
    fuzzyContainsPhrase(normRaw, 'قواعد العقائد') ||
    fuzzyContainsPhrase(normRaw, 'عقيدة المسلم') ||
    fuzzyContainsPhrase(normRaw, 'حكمة الابتلاء') ||
    fuzzyContainsPhrase(normRaw, 'مسير ام مخير') ||
    fuzzyContainsPhrase(normRaw, 'الانس بالله') ||
    fuzzyContainsPhrase(normRaw, 'رفض التكفير') ||
    fuzzyContainsPhrase(normRaw, 'ضوابط الوسطية') ||
    fuzzyContainsPhrase(normRaw, 'مراتب القدر') ||
    rawLower.includes('pillars of iman') ||
    rawLower.includes('tahawiyyah') ||
    rawLower.includes('jawharat') ||
    rawLower.includes('al-azhar creed') ||
    rawLower.includes('qadar') ||
    rawLower.includes('free will');

  for (const ch of AQIDAH_CHAPTERS) {
    const refsText = ch.references
      .map((r) => `${r.bookAr} ${r.authorAr} ${r.bookEn} ${r.authorEn}`)
      .join(' ');
    const quranText = ch.quranEvidences
      .map((q) => `${q.surahNameAr} ${q.arabicText} ${q.translationEn}`)
      .join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.title.ar} ${ch.title[replyLocale] || ch.title.en} ${ch.subtitleAr} ${ch.subtitleEn}`,
      subtitle: `${ch.rationalProofTitleAr} ${refsText} ${ch.keywords.join(' ')}`,
      body: `${quranText} ${ch.hadithEvidence.arabicText} ${ch.rationalProofParagraphsAr.join(' ')} ${ch.editorialSummaryAr} ${ch.editorialSummaryEn} ${ch.spiritualFruitsAr.join(' ')}`,
    });
    const kwHit = ch.keywords.some((kw) => fuzzyContainsPhrase(normRaw, normalizeArabicText(kw)));
    const sc = (m?.score || 0) + (kwHit ? 24 : 0) + (asksAqidahBroad ? 16 : 0);

    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      const firstQ = ch.quranEvidences[0];
      const firstRef = ch.references[0];
      const localizedTitle = ch.title[replyLocale] || (isAr ? ch.title.ar : ch.title.en);
      const moduleLabelAr =
        ch.moduleId === 'pillars'
          ? 'العقيدة الوسطية · أركان الإيمان الستة'
          : ch.moduleId === 'texts'
            ? 'العقيدة الوسطية · متون الأزهر'
            : 'العقيدة الوسطية · القدر والابتلاء والأنس بالله';
      const moduleLabelEn =
        ch.moduleId === 'pillars'
          ? 'Al-Azhar Creed · Six Pillars of Iman'
          : ch.moduleId === 'texts'
            ? 'Al-Azhar Creed · Foundational Texts'
            : 'Al-Azhar Creed · Destiny, Trials & Nearness';

      newEncHits.push({
        id: `tool:aqidah:${ch.id}`,
        kind: firstQ ? 'quran' : 'entry',
        surahNumber: firstQ?.surah,
        ayahNumber: firstQ?.ayah,
        sectionLabel: isAr ? moduleLabelAr : moduleLabelEn,
        reference: `${localizedTitle} · ${isAr ? firstRef.bookAr : firstRef.bookEn}`,
        snippet: trimClean(
          isAr
            ? `${ch.editorialSummaryAr} — ﴿${firstQ.arabicText}﴾ (${firstQ.surahNameAr}: ${firstQ.ayah}${firstQ.endAyah ? `-${firstQ.endAyah}` : ''})`
            : `${ch.editorialSummaryEn} — "${firstQ.translationEn}" (${firstQ.surahNameEn} ${firstQ.surah}:${firstQ.ayah}${firstQ.endAyah ? `-${firstQ.endAyah}` : ''})`,
          310
        ),
        route: { view: 'encyclopedia', slug: 'aqidah', branchId: ch.id },
        score: sc + 9,
        introAr:
          'إليك التأصيل العقدي الموثّق من موسوعة «العقيدة الوسطية وأركان الإيمان» على منهج الأزهر الشريف (مع فصل الدليل النقلي الأصلي عن الدليل العقلي والتبسيط التحريري):',
        introEn:
          'Here is the verified Al-Azhar balanced creed study (separating primary Quran & Sahih Sunnah evidences, rational proofs, and editorial summary):',
      });
    }
  }

  // Feed ALL Daily Muslim Fiqh, Ghusl, Janazah, and Family/Trade chapters into Rafiqi
  const asksDailyFiqhBroad =
    fuzzyContainsPhrase(normRaw, 'فقه المسلم') ||
    fuzzyContainsPhrase(normRaw, 'الاغتسال') ||
    fuzzyContainsPhrase(normRaw, 'الغسل من الجنابة') ||
    fuzzyContainsPhrase(normRaw, 'فقه الجنائز') ||
    fuzzyContainsPhrase(normRaw, 'تغسيل الميت') ||
    fuzzyContainsPhrase(normRaw, 'تكفين الميت') ||
    fuzzyContainsPhrase(normRaw, 'صلاة الجنازة') ||
    fuzzyContainsPhrase(normRaw, 'التكبيرات الاربع') ||
    fuzzyContainsPhrase(normRaw, 'سجود السهو') ||
    fuzzyContainsPhrase(normRaw, 'المسح على الخفين') ||
    fuzzyContainsPhrase(normRaw, 'التيمم') ||
    fuzzyContainsPhrase(normRaw, 'الصدقة الجارية للميت') ||
    rawLower.includes('ghusl') ||
    rawLower.includes('janazah') ||
    rawLower.includes('tayammum') ||
    rawLower.includes('sujud al-sahw') ||
    rawLower.includes('daily muslim fiqh');

  const asksFinanceBroad =
    fuzzyContainsPhrase(normRaw, 'المعاملات المالية') ||
    fuzzyContainsPhrase(normRaw, 'فوائد البنوك') ||
    fuzzyContainsPhrase(normRaw, 'شهادات الادخار') ||
    fuzzyContainsPhrase(normRaw, 'الشهادات البنكية') ||
    fuzzyContainsPhrase(normRaw, 'البيع بالتقسيط') ||
    fuzzyContainsPhrase(normRaw, 'المرابحة') ||
    fuzzyContainsPhrase(normRaw, 'التجارة الالكترونية') ||
    fuzzyContainsPhrase(normRaw, 'الدروبشيبينغ') ||
    fuzzyContainsPhrase(normRaw, 'التسويق بالعمولة') ||
    fuzzyContainsPhrase(normRaw, 'بطاقة الائتمان') ||
    fuzzyContainsPhrase(normRaw, 'الكريدت كارد') ||
    fuzzyContainsPhrase(normRaw, 'العملات الرقمية') ||
    fuzzyContainsPhrase(normRaw, 'البيتكوين') ||
    fuzzyContainsPhrase(normRaw, 'الكريبتو') ||
    fuzzyContainsPhrase(normRaw, 'الفوركس') ||
    fuzzyContainsPhrase(normRaw, 'سبائك الذهب') ||
    fuzzyContainsPhrase(normRaw, 'استبدال الذهب') ||
    fuzzyContainsPhrase(normRaw, 'الجمعية الشهرية') ||
    fuzzyContainsPhrase(normRaw, 'التأمين الصحي') ||
    fuzzyContainsPhrase(normRaw, 'زكاة الشهادات') ||
    fuzzyContainsPhrase(normRaw, 'الملكية الفكرية') ||
    rawLower.includes('islamic finance') ||
    rawLower.includes('murabaha') ||
    rawLower.includes('dropshipping') ||
    rawLower.includes('credit card') ||
    rawLower.includes('crypto') ||
    rawLower.includes('forex');

  const asksMedicalFiqhBroad =
    fuzzyContainsPhrase(normRaw, 'الفقه الطبي') ||
    fuzzyContainsPhrase(normRaw, 'فقه المريض') ||
    fuzzyContainsPhrase(normRaw, 'صلاة المريض') ||
    fuzzyContainsPhrase(normRaw, 'الجبيرة') ||
    fuzzyContainsPhrase(normRaw, 'القسطرة') ||
    fuzzyContainsPhrase(normRaw, 'المفطرات الطبية') ||
    fuzzyContainsPhrase(normRaw, 'بخاخ الربو') ||
    fuzzyContainsPhrase(normRaw, 'الانسولين') ||
    fuzzyContainsPhrase(normRaw, 'الغسيل الكلوي') ||
    fuzzyContainsPhrase(normRaw, 'التبرع بالدم') ||
    fuzzyContainsPhrase(normRaw, 'زراعة الاعضاء') ||
    fuzzyContainsPhrase(normRaw, 'نقل الاعضاء') ||
    fuzzyContainsPhrase(normRaw, 'عمليات التجميل') ||
    fuzzyContainsPhrase(normRaw, 'تقويم الاسنان') ||
    fuzzyContainsPhrase(normRaw, 'الطب النفسي') ||
    fuzzyContainsPhrase(normRaw, 'الوسواس القهري') ||
    fuzzyContainsPhrase(normRaw, 'الاكتئاب') ||
    fuzzyContainsPhrase(normRaw, 'تنظيم الاسرة') ||
    fuzzyContainsPhrase(normRaw, 'الحقن المجهري') ||
    fuzzyContainsPhrase(normRaw, 'اطفال الانابيب') ||
    fuzzyContainsPhrase(normRaw, 'الاجهاض') ||
    fuzzyContainsPhrase(normRaw, 'موت الدماغ') ||
    fuzzyContainsPhrase(normRaw, 'رفع الاجهزة') ||
    fuzzyContainsPhrase(normRaw, 'القتل الرحيم') ||
    fuzzyContainsPhrase(normRaw, 'اللقاحات') ||
    fuzzyContainsPhrase(normRaw, 'التداوي') ||
    rawLower.includes('medical fiqh') ||
    rawLower.includes('organ donation') ||
    rawLower.includes('blood donation') ||
    rawLower.includes('cosmetic surgery') ||
    rawLower.includes('psychiatry') ||
    rawLower.includes('mental health') ||
    rawLower.includes('ivf') ||
    rawLower.includes('brain death') ||
    rawLower.includes('dialysis');

  for (const ch of FIQH_DAILY_CHAPTERS) {
    const stepsText = ch.steps.map((s) => `${s.titleAr} ${s.detailAr} ${s.titleEn} ${s.detailEn}`).join(' ');
    const quranText = ch.quranEvidences
      .map((q) => `${q.surahNameAr} ${q.arabicText} ${q.translationEn}`)
      .join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.title.ar} ${ch.title[replyLocale] || ch.title.en} ${ch.subtitleAr} ${ch.subtitleEn}`,
      subtitle: `${ch.rulingTitleAr} ${ch.keywords.join(' ')}`,
      body: `${quranText} ${ch.hadithEvidence.arabicText} ${stepsText} ${ch.editorialSummaryAr} ${ch.editorialSummaryEn}`,
    });
    const kwHit = ch.keywords.some((kw) => fuzzyContainsPhrase(normRaw, normalizeArabicText(kw)));
    const finBoost = asksFinanceBroad && ch.moduleId === 'contemporary_finance' ? 24 : 0;
    const medBoost = asksMedicalFiqhBroad && ch.moduleId === 'contemporary_medical' ? 26 : 0;
    const sc = (m?.score || 0) + (kwHit ? 26 : 0) + (asksDailyFiqhBroad ? 14 : 0) + finBoost + medBoost;

    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      const firstQ = ch.quranEvidences[0];
      const firstRef = ch.references[0];
      const localizedTitle = ch.title[replyLocale] || (isAr ? ch.title.ar : ch.title.en);
      const modLabelAr =
        ch.moduleId === 'daily'
          ? 'الفقه والشريعة · فقه المسلم اليومي'
          : ch.moduleId === 'janazah'
            ? 'الفقه والشريعة · فقه الجنائز'
            : ch.moduleId === 'contemporary_finance'
              ? 'الفقه والشريعة · المعاملات المالية المعاصرة'
              : ch.moduleId === 'contemporary_medical'
                ? 'الفقه والشريعة · الفقه الطبي المعاصر'
                : 'الفقه والشريعة · الأسرة والمعاملات';
      const modLabelEn =
        ch.moduleId === 'daily'
          ? 'Fiqh & Shariah · Daily Muslim Guide'
          : ch.moduleId === 'janazah'
            ? 'Fiqh & Shariah · Funeral Fiqh'
            : ch.moduleId === 'contemporary_finance'
              ? 'Fiqh & Shariah · Contemporary Financial Fiqh'
              : ch.moduleId === 'contemporary_medical'
                ? 'Fiqh & Shariah · Contemporary Medical Fiqh'
                : 'Fiqh & Shariah · Family & Halal Trade';

      newEncHits.push({
        id: `tool:fiqh_daily:${ch.id}`,
        kind: firstQ ? 'quran' : 'entry',
        surahNumber: firstQ?.surah,
        ayahNumber: firstQ?.ayah,
        sectionLabel: isAr ? modLabelAr : modLabelEn,
        reference: `${localizedTitle} · ${isAr ? firstRef.bookAr : firstRef.bookEn}`,
        snippet: trimClean(
          isAr
            ? `${ch.editorialSummaryAr} — ﴿${firstQ.arabicText}﴾ (${firstQ.surahNameAr}: ${firstQ.ayah}${firstQ.endAyah ? `-${firstQ.endAyah}` : ''})`
            : `${ch.editorialSummaryEn} — "${firstQ.translationEn}" (${firstQ.surahNameEn} ${firstQ.surah}:${firstQ.ayah}${firstQ.endAyah ? `-${firstQ.endAyah}` : ''})`,
          310
        ),
        route: { view: 'encyclopedia', slug: 'fiqh', branchId: ch.id },
        score: sc + 10,
        isFatwa: true,
        introAr:
          'إليك البيان الفقهي الموثّق خطوة بخطوة من موسوعة «الفقه والشريعة وفقه المسلم اليومي» (على هدي الكتاب والسنّة ومنهج المذاهب الأربعة والأزهر الشريف):',
        introEn:
          'Here is the verified step-by-step guidance from the Fiqh & Daily Muslim Encyclopedia (grounded in Quran, Sahih Sunnah, and mainstream Sunni scholarship):',
      });
    }
  }

  // 0e-bis. Prophetic Adab & Everyday Ethics Encyclopedia (10 chapters, 9 languages, Tazkiyah hub)
  const asksPropheticAdabBroad =
    fuzzyContainsPhrase(normRaw, 'اداب الطعام') ||
    fuzzyContainsPhrase(normRaw, 'اداب الشراب') ||
    fuzzyContainsPhrase(normRaw, 'اداب المائده') ||
    fuzzyContainsPhrase(normRaw, 'اداب السلام') ||
    fuzzyContainsPhrase(normRaw, 'اداب الاستئذان') ||
    fuzzyContainsPhrase(normRaw, 'الاستئذان') ||
    fuzzyContainsPhrase(normRaw, 'دخول البيوت') ||
    fuzzyContainsPhrase(normRaw, 'اداب المجالس') ||
    fuzzyContainsPhrase(normRaw, 'اداب الحديث') ||
    fuzzyContainsPhrase(normRaw, 'كفاره المجلس') ||
    fuzzyContainsPhrase(normRaw, 'حقوق الجار') ||
    fuzzyContainsPhrase(normRaw, 'اكرام الضيف') ||
    fuzzyContainsPhrase(normRaw, 'اداب الجوار') ||
    fuzzyContainsPhrase(normRaw, 'اداب الطريق') ||
    fuzzyContainsPhrase(normRaw, 'اماطه الاذي') ||
    fuzzyContainsPhrase(normRaw, 'اداب القياده') ||
    fuzzyContainsPhrase(normRaw, 'اتقان العمل') ||
    fuzzyContainsPhrase(normRaw, 'الوفاء بالمواعيد') ||
    fuzzyContainsPhrase(normRaw, 'اداب العمل') ||
    fuzzyContainsPhrase(normRaw, 'اداب البيت') ||
    fuzzyContainsPhrase(normRaw, 'توقير الكبير') ||
    fuzzyContainsPhrase(normRaw, 'عياده المريض') ||
    fuzzyContainsPhrase(normRaw, 'جبر الخواطر') ||
    fuzzyContainsPhrase(normRaw, 'اداب التعزيه') ||
    fuzzyContainsPhrase(normRaw, 'الرحمه بالحيوان') ||
    fuzzyContainsPhrase(normRaw, 'الرفق بالحيوان') ||
    fuzzyContainsPhrase(normRaw, 'الرفق بالبيئه') ||
    fuzzyContainsPhrase(normRaw, 'التواصل الرقمي') ||
    fuzzyContainsPhrase(normRaw, 'اداب الهاتف') ||
    fuzzyContainsPhrase(normRaw, 'السوشيال ميديا') ||
    fuzzyContainsPhrase(normRaw, 'الاداب النبويه') ||
    fuzzyContainsPhrase(normRaw, 'الاخلاق النبويه') ||
    rawLower.includes('prophetic etiquette') ||
    rawLower.includes('prophetic adab') ||
    rawLower.includes('table manners') ||
    rawLower.includes('digital etiquette') ||
    rawLower.includes('visiting the sick') ||
    rawLower.includes('mercy to animals') ||
    rawLower.includes('rights of the road') ||
    rawLower.includes('work mastery');

  for (const ch of PROPHETIC_ADAB_CHAPTERS) {
    const etiquettesText = ch.etiquettes
      .map((e) => `${e.titleAr} ${e.detailAr} ${e.titleEn} ${e.detailEn}`)
      .join(' ');
    const hadithText = ch.hadithEvidences
      .map((h) => `${h.arabicText} ${h.translationEn} ${h.sourceAr} ${h.sourceEn}`)
      .join(' ');
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${ch.title.ar} ${ch.title[replyLocale] || ch.title.en} ${ch.goldenRuleAr} ${ch.goldenRuleEn}`,
      subtitle: `${ch.summaryByLocale.ar} ${ch.summaryByLocale[replyLocale] || ch.summaryByLocale.en} ${ch.keywords.join(' ')}`,
      body: `${ch.quranEvidence.surahNameAr} ${ch.quranEvidence.arabicText} ${ch.quranEvidence.translationEn} ${hadithText} ${etiquettesText} ${ch.everydaySummaryAr} ${ch.everydaySummaryEn}`,
    });
    const kwHit = ch.keywords.some((kw) => fuzzyContainsPhrase(normRaw, normalizeArabicText(kw)));
    const sc = (m?.score || 0) + (kwHit ? 28 : 0) + (asksPropheticAdabBroad ? 18 : 0);

    if (sc >= (mode === 'high_priority' ? 28 : 18)) {
      const qEv = ch.quranEvidence;
      const firstRef = ch.references[0];
      const localizedTitle = ch.title[replyLocale] || (isAr ? ch.title.ar : ch.title.en);
      const localizedSummary =
        ch.summaryByLocale[replyLocale] || (isAr ? ch.summaryByLocale.ar : ch.summaryByLocale.en);

      newEncHits.push({
        id: `tool:prophetic_adab:${ch.id}`,
        kind: 'quran',
        surahNumber: qEv.surah,
        ayahNumber: qEv.ayah,
        sectionLabel: isAr
          ? 'التزكية والأخلاق · موسوعة الآداب النبوية اليومية'
          : 'Tazkiyah & Ethics · Prophetic Etiquette Encyclopedia',
        reference: `${localizedTitle} · ${isAr ? firstRef.bookAr : firstRef.bookEn}`,
        snippet: trimClean(
          isAr
            ? `${ch.goldenRuleAr} — ${ch.everydaySummaryAr} ﴿${qEv.arabicText}﴾ (${qEv.surahNameAr}: ${qEv.ayah}${qEv.endAyah ? `-${qEv.endAyah}` : ''})`
            : `${ch.goldenRuleEn} — ${localizedSummary} "${qEv.translationEn}" (${qEv.surahNameEn} ${qEv.surah}:${qEv.ayah}${qEv.endAyah ? `-${qEv.endAyah}` : ''})`,
          310
        ),
        route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: ch.id },
        score: sc + 12,
        isFatwa: false,
        introAr:
          'إليك الهدي النبوي الموثّق من «موسوعة الآداب والأخلاق النبوية اليومية» (على هدي القرآن الكريم والأدب المفرد ورياض الصالحين والسنّة الصحيحة):',
        introEn:
          'Here is the verified Prophetic guidance from the Encyclopedia of Prophetic Etiquette & Everyday Ethics (grounded in the Quran, Al-Adab al-Mufrad, Riyad as-Salihin, and Sahih Sunnah):',
      });
    }
  }

  // 0e-ter. 99 Beautiful Names of Allah + 10 Quranic Paired Names Dossiers (direct asma:<num> routing)
  const asksAsmaBroad =
    fuzzyContainsPhrase(normRaw, 'اسماء الله') ||
    fuzzyContainsPhrase(normRaw, 'الاسماء الحسني') ||
    fuzzyContainsPhrase(normRaw, 'اسم الله') ||
    fuzzyContainsPhrase(normRaw, 'معني اسم') ||
    fuzzyContainsPhrase(normRaw, 'شرح اسم') ||
    fuzzyContainsPhrase(normRaw, 'ادعو باسم') ||
    fuzzyContainsPhrase(normRaw, 'باي اسم ادعو') ||
    fuzzyContainsPhrase(normRaw, 'مقترنات') ||
    fuzzyContainsPhrase(normRaw, 'اقتران') ||
    fuzzyContainsPhrase(normRaw, 'احصاء الاسماء') ||
    rawLower.includes('names of allah') ||
    rawLower.includes('99 names') ||
    rawLower.includes('asma ul husna') ||
    rawLower.includes('asma al husna') ||
    rawLower.includes('paired names');

  const asksPairExplicit =
    fuzzyContainsPhrase(normRaw, 'مقترنات') ||
    fuzzyContainsPhrase(normRaw, 'اقتران') ||
    rawLower.includes('paired names') ||
    rawLower.includes('pairing');

  for (const pair of ASMA_PAIRED_DOSSIERS) {
    const pairNormTitle = normalizeArabicText(pair.pairTitleAr.split('—')[0].trim());
    const exactPairHit =
      fuzzyContainsPhrase(normRaw, pairNormTitle) ||
      pair.keywords.some((kw) => {
        const nkw = normalizeArabicText(kw);
        return nkw.split(/\s+/).length >= 2 && fuzzyContainsPhrase(normRaw, nkw);
      });
    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${pair.pairTitleAr} ${pair.pairTitleEn}`,
      subtitle: pair.keywords.join(' '),
      body: `${pair.verseAr} ${pair.secretAr} ${pair.secretEn} ${pair.heartFruitAr} ${pair.heartFruitEn}`,
    });
    const sc =
      (m?.score || 0) +
      (exactPairHit && asksPairExplicit ? 140 : exactPairHit ? 52 : 0) +
      (asksPairExplicit ? 24 : asksAsmaBroad ? 10 : 0);
    if (sc >= (mode === 'high_priority' ? 36 : 24) && (exactPairHit || asksPairExplicit)) {
      newEncHits.push({
        id: `tool:asma_pair:${pair.id}`,
        kind: 'quran',
        surahNumber: pair.surah,
        ayahNumber: pair.ayah,
        sectionLabel: isAr
          ? 'العقيدة · مقترنات أسماء الله الحسنى'
          : 'Creed · Quranic Pairings of the 99 Names',
        reference: isAr ? pair.pairTitleAr : pair.pairTitleEn,
        snippet: trimClean(
          isAr
            ? `${pair.secretAr} — أثره في القلب: ${pair.heartFruitAr} ﴿${pair.verseAr}﴾ (${pair.surahNameAr}: ${pair.ayah})`
            : `${pair.secretEn} — Heart fruit: ${pair.heartFruitEn} "${pair.verseEn}" (${pair.surahNameEn} ${pair.surah}:${pair.ayah})`,
          310
        ),
        route: { view: 'encyclopedia', slug: 'aqidah', branchId: 'aqidah-asma:pairings' },
        score: sc + 16,
        isFatwa: false,
        introAr:
          'إليك سرّ اقتران هذين الاسمين الجليلين من «موسوعة أسماء الله الحسنى الـ ٩٩» (وفق الأزهر الشريف والمقصد الأسنى ومنهج ابن القيم):',
        introEn:
          'Here is the Quranic wisdom behind this Divine Name pairing from the 99 Beautiful Names Encyclopedia:',
      });
    }
  }

  for (const item of ASMA_UL_HUSNA) {
    const normNameAr = normalizeArabicText(item.arabic);
    const bareNameAr = normNameAr.replace(/^ال/, '');
    const lowTranslit = item.transliteration.toLowerCase();
    const cleanTranslit = lowTranslit.replace(/[’'`]/g, '').replace(/-/g, ' ');
    const cleanRawEn = rawLower.replace(/[’'`]/g, '').replace(/-/g, ' ');
    const bareTranslit = cleanTranslit.replace(/^(al|ar|as|ash|at|az|ad|an)\s+/, '');

    const exactNameArHit =
      (normNameAr.length >= 4 && fuzzyContainsPhrase(normRaw, normNameAr)) ||
      (asksAsmaBroad && bareNameAr.length >= 3 && fuzzyContainsPhrase(normRaw, bareNameAr));
    const exactTranslitHit =
      rawLower.includes(lowTranslit) ||
      cleanRawEn.includes(cleanTranslit) ||
      (asksAsmaBroad && bareTranslit.length >= 4 && cleanRawEn.includes(bareTranslit));

    if (!exactNameArHit && !exactTranslitHit && !asksAsmaBroad) continue;

    const profile = getAsmaDeepProfile(item);
    const heart = getAsmaHeartImpact(item.number);
    const parsedQ = parseAsmaQuranRef(item.quranRefAr);

    const m = scoreDocumentAgainstQuery(userMessage, {
      title: `${item.arabic} ${item.transliteration} ${cleanTranslit} ${item.meaningAr} ${item.meaningEn}`,
      subtitle: `${profile.whenToInvokeAr} ${profile.whenToInvokeEn}`,
      body: `${profile.linguisticsAndFaithAr} ${heart.heartImpactAr} ${profile.servantShareAr} ${profile.expandedDuaAr} ${profile.linguisticsAndFaithEn} ${heart.heartImpactEn}`,
    });

    const explicitSingleName = asksAsmaBroad && (exactNameArHit || exactTranslitHit) && !asksPairExplicit;
    const sc =
      (m?.score || 0) +
      (explicitSingleName ? 175 : exactTranslitHit ? 95 : exactNameArHit ? 48 : 0) +
      (asksAsmaBroad ? 18 : 0);

    if (sc >= (mode === 'high_priority' ? 38 : 26)) {
      newEncHits.push({
        id: `tool:asma:${item.number}`,
        kind: parsedQ ? 'quran' : 'entry',
        surahNumber: parsedQ?.surah,
        ayahNumber: parsedQ?.ayah,
        sectionLabel: isAr
          ? 'العقيدة · موسوعة أسماء الله الحسنى الـ ٩٩'
          : 'Creed · 99 Beautiful Names of Allah',
        reference: isAr
          ? `${item.arabic} (#${item.number}/٩٩) — ${item.meaningAr}`
          : `${item.arabic} (${item.transliteration}, #${item.number}/99) — ${item.meaningEn}`,
        snippet: trimClean(
          isAr
            ? `${profile.linguisticsAndFaithAr} — أثره في القلب: ${heart.heartImpactAr} — الدعاء: «${profile.expandedDuaAr}»`
            : `${profile.linguisticsAndFaithEn} — Heart impact: ${heart.heartImpactEn} — Dua: "${profile.expandedDuaEn}"`,
          310
        ),
        route: { view: 'encyclopedia', slug: 'aqidah', branchId: `asma:${item.number}` },
        score: sc + 14,
        isFatwa: false,
        introAr:
          'إليك التدبّر الموثّق من «موسوعة أسماء الله الحسنى الـ ٩٩» (الشرح اللغوي والإيماني، أثر الاسم في القلب ومحبة الله، حظّ العبد، والدعاء به):',
        introEn:
          'Here is the verified reflection from the 99 Beautiful Names of Allah Encyclopedia (meaning, heart impact, daily ethics, and devotional Dua):',
      });
    }
  }

  // 0e-quater. «موسوعة الطريق إلى الله وحبّ الله» (10 Stations — Loving Allah for Himself, Tawbah, Uns, Shawq, Rida, Ikhlas, Tawakkul, Shukr/Sabr, Haya/Khushu, Istiqamah)
  const asksProphetLoveSpecifically =
    fuzzyContainsPhrase(normRaw, 'حب رسول الله') ||
    fuzzyContainsPhrase(normRaw, 'حب الرسول') ||
    fuzzyContainsPhrase(normRaw, 'حب النبي') ||
    fuzzyContainsPhrase(normRaw, 'محبة النبي') ||
    fuzzyContainsPhrase(normRaw, 'محبة الرسول') ||
    rawLower.includes('love of the prophet') ||
    rawLower.includes('loving the prophet');

  const asksPathToAllahBroad =
    !asksProphetLoveSpecifically &&
    (fuzzyContainsPhrase(normRaw, 'الطريق الى الله') ||
      fuzzyContainsPhrase(normRaw, 'الطريق إلى الله') ||
      fuzzyContainsPhrase(normRaw, 'حب الله') ||
      fuzzyContainsPhrase(normRaw, 'محبة الله') ||
      fuzzyContainsPhrase(normRaw, 'احب ربنا') ||
      fuzzyContainsPhrase(normRaw, 'أحب ربنا') ||
      fuzzyContainsPhrase(normRaw, 'لذاته') ||
      fuzzyContainsPhrase(normRaw, 'الانس بالله') ||
      fuzzyContainsPhrase(normRaw, 'الشوق الى الله') ||
      fuzzyContainsPhrase(normRaw, 'الرضا عن الله') ||
      fuzzyContainsPhrase(normRaw, 'لأنك الله') ||
      fuzzyContainsPhrase(normRaw, 'لانك الله') ||
      fuzzyContainsPhrase(normRaw, 'كيف نعامل الله') ||
      fuzzyContainsPhrase(normRaw, 'منجيات القلوب') ||
      rawLower.includes('path to allah') ||
      rawLower.includes('love of allah') ||
      rawLower.includes('love allah') ||
      rawLower.includes('loving allah') ||
      rawLower.includes('intimacy with allah') ||
      rawLower.includes('longing for allah'));

  const pathConceptIds = new Set([
    'love_of_allah',
    'intimacy_loneliness',
    'longing_hope',
    'contentment_rida',
    'tawbah_repentance',
    'tawakkul_sustenance',
    'sincerity_khushu',
    'patience_gratitude',
  ]);
  const hasPathSemanticCluster =
    !asksProphetLoveSpecifically && semanticExp.matchedConcepts.some((c) => pathConceptIds.has(c.id));
  const normRawTokens = normRaw.split(/\s+/).filter(Boolean);

  for (const st of PATH_TO_ALLAH_STATIONS) {
    const stTitleLoc = st.title[replyLocale] || st.title.en;
    const doc = {
      title: `${st.title.ar} ${st.title.en} ${stTitleLoc}`,
      subtitle: `${st.subtitleAr} ${st.subtitleEn} ${st.sourceBooksAr} ${st.sourceBooksEn}`,
      body: `${st.goldenRuleAr} ${st.goldenRuleEn} ${st.deepExpositionAr} ${st.deepExpositionEn} ${st.dailyHeartExerciseAr} ${st.propheticDuaAr}`,
      tags: st.keywords,
    };
    const mDirect = scoreDocumentAgainstQuery(userMessage, doc);
    const mSemantic =
      hasPathSemanticCluster && !asksAsmaBroad && !asksPairExplicit
        ? scoreDocumentAgainstQuery(isAr ? semanticExp.expandedQueryAr : semanticExp.expandedQueryEn, doc)
        : null;
    const directKwHit =
      !asksProphetLoveSpecifically &&
      st.keywords.some((kw) => {
        const nkw = normalizeArabicText(kw);
        if (!nkw) return false;
        if (nkw.includes(' ')) {
          return normRaw.includes(nkw) || rawLower.includes(kw.toLowerCase());
        }
        return (
          normRaw === nkw ||
          normRawTokens.includes(nkw) ||
          normRawTokens.includes(`ال${nkw}`) ||
          (nkw.startsWith('ال') && normRawTokens.includes(nkw.slice(2))) ||
          (kw.length >= 4 && rawLower.includes(kw.toLowerCase()))
        );
      });
    const baseScore = Math.max(mDirect?.score || 0, Math.round((mSemantic?.score || 0) * 0.78));
    const sc =
      baseScore +
      (asksPathToAllahBroad ? 38 : 0) +
      (directKwHit && !asksAsmaBroad ? 34 : 0) +
      (hasPathSemanticCluster && semanticExp.isShortWordQuery && !asksAsmaBroad ? 18 : 0);

    if (sc >= (mode === 'high_priority' ? 34 : 22) && !asksProphetLoveSpecifically) {
      newEncHits.push({
        id: `tool:path-allah:${st.id}`,
        kind: 'quran',
        surahNumber: st.quranEvidence.surah,
        ayahNumber: st.quranEvidence.ayah,
        sectionLabel: isAr
          ? 'التزكية · موسوعة الطريق إلى الله وحبّ الله'
          : 'Tazkiyah · Path & Love of Allah Encyclopedia',
        reference: isAr ? `${st.title.ar} — ${st.subtitleAr}` : `${stTitleLoc} — ${st.subtitleEn}`,
        snippet: trimClean(
          isAr
            ? `${st.goldenRuleAr} — التدريب اليومي: ${st.dailyHeartExerciseAr} ﴿${st.quranEvidence.verseTextAr}﴾ (${st.quranEvidence.surahNameAr}: ${st.quranEvidence.ayah})`
            : `${st.goldenRuleEn} — Daily practice: ${st.dailyHeartExerciseEn} "${st.quranEvidence.translationEn}" (${st.quranEvidence.surahNameEn} ${st.quranEvidence.surah}:${st.quranEvidence.ayah})`,
          310
        ),
        route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `path-allah:${st.id}` },
        score: sc + 12,
        isFatwa: false,
        introAr:
          'إليك من «موسوعة الطريق إلى الله وحبّ الله» (١٠ منازل قلبية موثّقة بالكتاب والسنّة ومنهج الأزهر، تجمع روح مدارج السالكين وطريق الهجرتين والإحياء المنقّح):',
        introEn:
          'Here from the Path & Love of Allah Encyclopedia (10 verified heart stations grounded in Quran, Sahih Sunnah & Al-Azhar balance):',
      });
    }
  }

  // 0e-quinquies. Direct Landmark Classical Volume Boost (Ihya 4 Quarters, Ibn al-Qayyim's 4 Volumes, Al-Shifa, Nadrat al-Na'im)
  const LANDMARK_CLASSICAL_BOOKS: Array<{
    scholarId: string;
    volumeId?: string;
    triggers: string[];
  }> = [
    {
      scholarId: 'abu-hamid-ghazali',
      volumeId: 'ghazali-hujjat-v4-ihya-ibadat',
      triggers: ['ربع العبادات', 'اسرار الصلاة الغزالي', 'اسرار الصوم الغزالي'],
    },
    {
      scholarId: 'abu-hamid-ghazali',
      volumeId: 'ghazali-hujjat-v5-ihya-adat',
      triggers: ['ربع العادات', 'اداب الكسب والمعاش', 'اداب الصحبة والاخوة'],
    },
    {
      scholarId: 'abu-hamid-ghazali',
      volumeId: 'ghazali-hujjat-v6-ihya-muhlikat',
      triggers: ['ربع المهلكات', 'عجائب القلب', 'افات اللسان الغزالي'],
    },
    {
      scholarId: 'abu-hamid-ghazali',
      volumeId: 'ghazali-hujjat-v7-ihya-munjiyat',
      triggers: ['احياء علوم الدين', 'إحياء علوم الدين', 'ربع المنجيات', 'كتاب المحبة والشوق', 'ihya ulum al din', 'ihya ulum al-din', 'ihya ulum'],
    },
    {
      scholarId: 'ibn-qayyim',
      volumeId: 'ibn-qayyim-v1-madarij',
      triggers: ['مدارج السالكين', 'اياك نعبد واياك نستعين ابن القيم', 'madarij al-salikin', 'madarij'],
    },
    {
      scholarId: 'ibn-qayyim',
      volumeId: 'ibn-qayyim-v2-hijratayn',
      triggers: ['طريق الهجرتين', 'باب السعادتين', 'tariq al-hijratayn', 'tariq al hijratayn'],
    },
    {
      scholarId: 'ibn-qayyim',
      volumeId: 'ibn-qayyim-v3-daa-dawaa',
      triggers: ['الداء والدواء', 'الجواب الكافي', 'al-daa wa al-dawaa', 'daa wa dawaa'],
    },
    {
      scholarId: 'ibn-qayyim',
      volumeId: 'ibn-qayyim-v4-zad-maad',
      triggers: ['زاد المعاد', 'الطب النبوي', 'zad al-maad', 'zad al maad', 'prophetic medicine'],
    },
    {
      scholarId: 'qadi-iyad-tirmidhi',
      volumeId: 'shamail-shifa-v3',
      triggers: ['الشفا', 'الشفا بتعريف حقوق المصطفى', 'القاضي عياض', 'حقوق المصطفى', 'al-shifa', 'al shifa', 'qadi iyad'],
    },
    {
      scholarId: 'nadrat-al-naim',
      volumeId: 'nadrat-v1-allah',
      triggers: ['نضرة النعيم', 'مكارم اخلاق الرسول', 'مكارم أخلاق الرسول', 'nadrat al-naim', 'nadrat al naim'],
    },
  ];

  for (const lb of LANDMARK_CLASSICAL_BOOKS) {
    const matchedBook = lb.triggers.some((t) => {
      const nt = normalizeArabicText(t);
      return (nt.length >= 4 && (normRaw.includes(nt) || fuzzyContainsPhrase(normRaw, nt))) || rawLower.includes(t.toLowerCase());
    });
    if (!matchedBook) continue;
    const scholar = SCHOLARS_ENCYCLOPEDIAS.find((s) => s.id === lb.scholarId);
    if (!scholar) continue;
    const vol = scholar.volumes.find((v) => v.id === lb.volumeId) || scholar.volumes[0];
    const ch = vol?.chapters[0];
    if (!vol || !ch) continue;
    const sName = pickLoc8(scholar.name, replyLocale);
    const vTitle = pickLoc8(vol.title, replyLocale);
    const chTitle = pickLoc8(ch.title, replyLocale);
    newEncHits.push({
      id: `tool:classical-vol:${scholar.id}:${vol.id}`,
      kind: 'entry',
      sectionLabel: `${sName} · ${vTitle}`,
      reference: chTitle,
      snippet: trimClean(isAr ? ch.bodyAr : ch.bodyEn, 280),
      route: {
        view: 'scholar',
        scholarId: scholar.id,
        volumeId: vol.id,
        chapterId: ch.id,
      },
      score: 650,
      isFatwa: false,
      introAr: `إليك المجلد الكامل المنقّح من «مكتبة كبار العلماء» — ${sName} (${vTitle}):`,
      introEn: `Here is the complete vetted classical volume from the Grand Scholars Library — ${sName} (${vTitle}):`,
    });
  }

  newEncHits.sort((a, b) => b.score - a.score);
  if (newEncHits.length > 0 && newEncHits[0].score >= (mode === 'high_priority' ? 32 : 20)) {
    const topNew = newEncHits[0];
    return {
      replyLang,
      replyLocale,
      text: isAr ? topNew.introAr : topNew.introEn,
      findings: newEncHits.slice(0, 3).map(({ score: _s, introAr: _ia, introEn: _ie, isFatwa: _if, ...item }) => item),
      sources: [],
      isUnanswered: false,
      expandedTerms: semanticExp.matchedConcepts.length > 0 ? semanticExp.allExpandedTerms.slice(0, 6) : [],
      fatwaDisclaimer: Boolean(topNew.isFatwa),
      distressSupportNote: false,
    };
  }

  // 0f. All 34 Mubtahilin & Tawashih Masters, 145+ Ibtihalat tracks, Rare Concert Masters & Quran Reciters (9 languages)
  const audioDirReply = queryRafiqiAudioDirectory(userMessage, replyLang, replyLocale);
  if (audioDirReply) {
    return audioDirReply;
  }

  // 1. Direct Grand Scholars Library directory inquiry ("مكتبة كبار العلماء", "مين العلماء", etc.)
  if (
    mode === 'high_priority' &&
    LIBRARY_DIRECTORY_TRIGGERS.some((p) => fuzzyContainsPhrase(normRaw, p) || rawLower.includes(p))
  ) {
    const featured = SCHOLARS_ENCYCLOPEDIAS.slice(0, 4);
    const findings: ChatbotFindingItem[] = [
      {
        id: 'tool:grand-scholars-library',
        kind: 'encyclopedia',
        sectionLabel: copy.librarySection,
        reference: scholarsUi.sectionTitle,
        snippet: scholarsUi.sectionSubtitle,
        route: { view: 'encyclopedia', slug: 'library' },
      },
      ...featured.map((s) => ({
        id: `tool:scholar:${s.id}`,
        kind: 'entry' as const,
        sectionLabel: copy.scholarSection,
        reference: pickLoc8(s.name, replyLocale),
        snippet: `${pickLoc8(s.epithet, replyLocale)} — ${copy.volumesWords(
          s.volumes.length,
          s.volumes.reduce((sum, v) => sum + v.chapters.length, 0)
        )}`,
        route: { view: 'scholar' as const, scholarId: s.id },
      })),
    ];

    return {
      replyLang,
      replyLocale,
      text: copy.libraryIntro,
      findings,
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 2. Direct Grand Scholar match (by name, honorific, landmark book, or typo-tolerant alias!)
  let matchedScholarId: string | null = null;
  let bestScholarAliasScore = 0;

  for (const entry of SCHOLAR_ALIASES) {
    for (const alias of entry.aliases) {
      const normAlias = normalizeArabicText(alias);
      if (normRaw.includes(normAlias) || rawLower.includes(alias.toLowerCase())) {
        const sScore = normAlias.includes(' ') ? 48 : 34;
        if (sScore > bestScholarAliasScore) {
          bestScholarAliasScore = sScore;
          matchedScholarId = entry.scholarId;
        }
      } else if (normAlias.length >= 4 && fuzzyContainsPhrase(normRaw, alias)) {
        const sScore = normAlias.includes(' ') ? 36 : 26;
        if (sScore > bestScholarAliasScore) {
          bestScholarAliasScore = sScore;
          matchedScholarId = entry.scholarId;
        }
      }
    }
  }

  if (matchedScholarId) {
    const scholar = SCHOLARS_ENCYCLOPEDIAS.find((s) => s.id === matchedScholarId);
    if (scholar) {
      const scholarName = pickLoc8(scholar.name, replyLocale);
      // Also check if user asked about a specific chapter inside that scholar's encyclopedia
      const scoredChapters = scholar.volumes
        .flatMap((v) =>
          v.chapters.map((ch) => {
            const match = scoreDocumentAgainstQuery(userMessage, {
              title: `${ch.title.ar} ${pickLoc8(ch.title, replyLocale)}`,
              subtitle: `${ch.summary.ar} ${pickLoc8(ch.summary, replyLocale)}`,
              body: isAr ? ch.bodyAr : ch.bodyEn,
              tags: ch.keywords,
            });
            return { vol: v, ch, score: match?.score || 0 };
          })
        )
        .sort((a, b) => b.score - a.score);

      const topCh = scoredChapters[0];
      const findings: ChatbotFindingItem[] = [];

      if (topCh && topCh.score >= 16) {
        findings.push({
          id: `tool:scholar:${scholar.id}:${topCh.ch.id}`,
          kind: 'entry',
          sectionLabel: `${scholarName} · ${pickLoc8(topCh.vol.title, replyLocale)}`,
          reference: pickLoc8(topCh.ch.title, replyLocale),
          snippet: trimClean(isAr ? topCh.ch.bodyAr : topCh.ch.bodyEn, 250),
          route: {
            view: 'scholar',
            scholarId: scholar.id,
            volumeId: topCh.vol.id,
            chapterId: topCh.ch.id,
          },
        });
      }

      findings.push({
        id: `tool:scholar:${scholar.id}`,
        kind: 'encyclopedia',
        sectionLabel: copy.scholarSection,
        reference: scholarName,
        snippet: `${pickLoc8(scholar.biography, replyLocale)} (${copy.volumesWords(
          scholar.volumes.length,
          scholar.volumes.reduce((sum, v) => sum + v.chapters.length, 0)
        )})`,
        route: { view: 'scholar', scholarId: scholar.id },
      });

      // Add up to 2 chapter shortcuts from this scholar
      for (const item of scoredChapters.slice(topCh && topCh.score >= 16 ? 1 : 0, 3)) {
        findings.push({
          id: `tool:scholar-ch:${item.ch.id}`,
          kind: 'entry',
          sectionLabel: pickLoc8(item.vol.title, replyLocale),
          reference: pickLoc8(item.ch.title, replyLocale),
          snippet: trimClean(pickLoc8(item.ch.summary, replyLocale), 180),
          route: {
            view: 'scholar',
            scholarId: scholar.id,
            volumeId: item.vol.id,
            chapterId: item.ch.id,
          },
        });
      }

      return {
        replyLang,
        replyLocale,
        text: topCh && topCh.score >= 16 ? copy.scholarChapterIntro(scholarName) : copy.scholarIntro(scholarName),
        findings,
        sources: [],
        isUnanswered: false,
        expandedTerms: [],
        fatwaDisclaimer: scholar.primaryCategory === 'fiqh',
        distressSupportNote: false,
      };
    }
  }

  // 3. Direct Yaqeen Follow-Up Sub-Objections Q&A Match ("من خلق الله", "مسير ام مخير", "انتشار الاسلام بالسيف", etc.)
  const yaqeenQaMatches: Array<{
    articleId: string;
    articleTitle: string;
    chapterTitle: string;
    q: string;
    a: string;
    score: number;
  }> = [];

  for (const art of ALL_YAQEEN_ARTICLES) {
    const deep = YAQEEN_DEEP_MODULES[art.id];
    if (!deep) continue;
    const chapter = YAQEEN_CHAPTERS.find((c) => c.id === art.chapterId);
    for (const qa of deep.subObjections) {
      const m = scoreDocumentAgainstQuery(userMessage, {
        title: `${qa.qAr} ${qa.qEn}`,
        body: `${qa.aAr} ${qa.aEn}`,
        tags: [...art.keywordsAr, ...art.keywordsEn],
      });
      const directHit =
        fuzzyContainsPhrase(normRaw, qa.qAr) ||
        rawLower.includes(qa.qEn.toLowerCase().replace('?', ''));
      const score = (m?.score || 0) + (directHit ? 42 : 0);
      if (score >= 28) {
        yaqeenQaMatches.push({
          articleId: art.id,
          articleTitle: art.title[replyLocale] || art.title.ar,
          chapterTitle: chapter ? chapter.title[replyLocale] || chapter.title.ar : copy.yaqeenSection,
          q: isAr ? qa.qAr : qa.qEn,
          a: isAr ? qa.aAr : qa.aEn,
          score,
        });
      }
    }
  }

  yaqeenQaMatches.sort((a, b) => b.score - a.score);
  if (yaqeenQaMatches.length > 0 && yaqeenQaMatches[0].score >= (mode === 'high_priority' ? 36 : 28)) {
    const topQa = yaqeenQaMatches[0];
    return {
      replyLang,
      replyLocale,
      text: copy.yaqeenQaIntro,
      findings: [
        {
          id: `tool:yaqeen-qa:${topQa.articleId}`,
          kind: 'entry',
          sectionLabel: copy.yaqeenSection,
          reference: topQa.q,
          snippet: trimClean(topQa.a, 290),
          route: { view: 'encyclopedia', slug: 'yaqeen', branchId: topQa.articleId },
        },
        {
          id: `tool:yaqeen-full:${topQa.articleId}`,
          kind: 'encyclopedia',
          sectionLabel: topQa.chapterTitle,
          reference: topQa.articleTitle,
          snippet: isAr
            ? 'افتح المقال الموسوعي الكامل بالأدلة القرآنية والنبوية وأقوال كبار العلماء.'
            : 'Open the full encyclopedic article with Quranic, Hadith, and Al-Azhar proofs.',
          route: { view: 'encyclopedia', slug: 'yaqeen', branchId: topQa.articleId },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 4. Fiqh al-Sunnah Deep Search (all 12 books & chapters + Egyptian colloquial aliases + typo tolerance)
  const asksBroadFiqhSunnah = FIQH_BROAD_TRIGGERS.some(
    (p) => fuzzyContainsPhrase(normRaw, p) || rawLower.includes(p)
  );
  const expandedFiqhTerms: string[] = [];
  for (const alias of COLLOQUIAL_FIQH_ALIASES) {
    if (alias.patterns.some((p) => fuzzyContainsPhrase(normRaw, p) || rawLower.includes(p))) {
      expandedFiqhTerms.push(...alias.searchTerms);
    }
  }

  const effectiveFiqhQuery =
    expandedFiqhTerms.length > 0 ? `${userMessage} ${expandedFiqhTerms.join(' ')}` : userMessage;

  const fiqhHits: Array<{
    bookTitle: string;
    chapterId: string;
    title: string;
    summary: string;
    firstRuling: string;
    evidenceText?: string;
    score: number;
  }> = [];

  for (const book of FIQH_SUNNAH_BOOKS) {
    for (const ch of book.chapters) {
      let score = 0;
      const m = scoreDocumentAgainstQuery(effectiveFiqhQuery, {
        title: `${ch.titleAr} ${ch.titleEn} ${book.titleAr} ${book.titleEn}`,
        subtitle: `${ch.summaryAr} ${ch.summaryEn}`,
        tags: ch.keywords,
      });
      if (m) score += m.score;
      for (const kw of ch.keywords) {
        if (fuzzyContainsPhrase(normRaw, kw)) score += 16;
      }
      if (score >= 22) {
        const firstEv = ch.evidences[0];
        fiqhHits.push({
          bookTitle: isAr ? book.titleAr : book.titleEn,
          chapterId: ch.id,
          title: isAr ? ch.titleAr : ch.titleEn,
          summary: isAr ? ch.summaryAr : ch.summaryEn,
          firstRuling: isAr ? ch.rulingsAr[0] || '' : ch.rulingsEn[0] || '',
          evidenceText: firstEv
            ? `${isAr ? firstEv.textAr : firstEv.textEn} (${isAr ? firstEv.sourceAr : firstEv.sourceEn})`
            : undefined,
          score,
        });
      }
    }
  }

  fiqhHits.sort((a, b) => b.score - a.score);

  const fiqhThreshold = mode === 'high_priority' ? 30 : 22;
  if (asksBroadFiqhSunnah || (fiqhHits.length > 0 && fiqhHits[0].score >= fiqhThreshold)) {
    const topFiqh = fiqhHits.slice(0, 3);
    const findings: ChatbotFindingItem[] = topFiqh.map((hit) => ({
      id: `tool:fiqh-sunnah:${hit.chapterId}`,
      kind: 'entry',
      sectionLabel: `${copy.fiqhSection} · ${hit.bookTitle}`,
      reference: hit.title,
      snippet: trimClean(
        `${hit.summary}${hit.firstRuling ? ` — ${hit.firstRuling}` : ''}${hit.evidenceText ? ` · ${hit.evidenceText}` : ''}`,
        270
      ),
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' },
    }));

    if (findings.length === 0) {
      findings.push({
        id: 'tool:fiqh-sunnah:directory',
        kind: 'encyclopedia',
        sectionLabel: copy.fiqhSection,
        reference: isAr ? 'موسوعة فقه السنّة الكاملة (٣ مجلدات · ١٢ كتاباً)' : 'Complete Fiqh al-Sunnah Encyclopedia (3 Volumes · 12 Books)',
        snippet: isAr
          ? 'الطهارة، الصلاة، الزكاة، الصيام، الحج، الأسرة، المعاملات والبيوع بالأدلة الصحيحة ومنهج الأزهر.'
          : 'Purification, Prayer, Zakah, Fasting, Hajj, Family Law, and Transactions with verified evidences.',
        route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' },
      });
    }

    return {
      replyLang,
      replyLocale,
      text: copy.fiqhIntro,
      findings,
      sources: [],
      isUnanswered: false,
      expandedTerms: expandedFiqhTerms,
      fatwaDisclaimer: true,
      distressSupportNote: false,
    };
  }

  // 5. Universal Word & Semantic-Meaning Deep Rescue across ALL Encyclopedias (18 Grand Scholars, Path to Allah, Prophetic Adab, 99 Names, Shama'il & all 22 Core Living Encyclopedias)
  if (mode === 'deep_rescue') {
    const rescueQuery =
      semanticExp.matchedConcepts.length > 0
        ? isAr
          ? semanticExp.expandedQueryAr
          : semanticExp.expandedQueryEn
        : userMessage;

    const combinedHits: Array<{
      id: string;
      kind: 'entry' | 'encyclopedia' | 'quran';
      surahNumber?: number;
      ayahNumber?: number;
      sectionLabel: string;
      reference: string;
      snippet: string;
      route: ChatbotFindingItem['route'];
      sourceTitle: string;
      score: number;
    }> = [];

    const scoreBest = (doc: { title: string; subtitle?: string; body?: string; tags?: string[] }) => {
      const m1 = scoreDocumentAgainstQuery(userMessage, doc)?.score || 0;
      const m2 =
        rescueQuery !== userMessage
          ? Math.round((scoreDocumentAgainstQuery(rescueQuery, doc)?.score || 0) * 0.82)
          : 0;
      return Math.max(m1, m2);
    };

    // 5a. All 18 Grand Scholars (every volume & chapter including Ihya 4 Quarters, Ibn al-Qayyim, Al-Shifa & Nadrat al-Na'im)
    for (const scholar of SCHOLARS_ENCYCLOPEDIAS) {
      const sName = pickLoc8(scholar.name, replyLocale);
      for (const vol of scholar.volumes) {
        const vTitle = pickLoc8(vol.title, replyLocale);
        for (const ch of vol.chapters) {
          const sc = scoreBest({
            title: `${ch.title.ar} ${pickLoc8(ch.title, replyLocale)}`,
            subtitle: `${ch.summary.ar} ${pickLoc8(ch.summary, replyLocale)}`,
            body: isAr ? ch.bodyAr : ch.bodyEn,
            tags: ch.keywords,
          });
          if (sc >= 14) {
            combinedHits.push({
              id: `tool:scholar-rescue:${ch.id}`,
              kind: 'entry',
              sectionLabel: `${sName} · ${vTitle}`,
              reference: pickLoc8(ch.title, replyLocale),
              snippet: trimClean(isAr ? ch.bodyAr : ch.bodyEn, 230),
              route: {
                view: 'scholar',
                scholarId: scholar.id,
                volumeId: vol.id,
                chapterId: ch.id,
              },
              sourceTitle: sName,
              score: sc,
            });
          }
        }
      }
    }

    // 5b. Path & Love of Allah Encyclopedia (10 stations)
    for (const st of PATH_TO_ALLAH_STATIONS) {
      const stTitleLoc = st.title[replyLocale] || st.title.en;
      const sc = scoreBest({
        title: `${st.title.ar} ${st.title.en} ${stTitleLoc}`,
        subtitle: `${st.subtitleAr} ${st.subtitleEn}`,
        body: `${st.goldenRuleAr} ${st.deepExpositionAr} ${st.dailyHeartExerciseAr} ${st.goldenRuleEn} ${st.deepExpositionEn}`,
        tags: st.keywords,
      });
      if (sc >= 14) {
        combinedHits.push({
          id: `tool:path-rescue:${st.id}`,
          kind: 'quran',
          surahNumber: st.quranEvidence.surah,
          ayahNumber: st.quranEvidence.ayah,
          sectionLabel: isAr ? 'التزكية · موسوعة الطريق إلى الله وحبّ الله' : 'Tazkiyah · Path & Love of Allah',
          reference: isAr ? st.title.ar : stTitleLoc,
          snippet: trimClean(isAr ? st.goldenRuleAr : st.goldenRuleEn, 230),
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `path-allah:${st.id}` },
          sourceTitle: isAr ? 'موسوعة الطريق إلى الله وحبّ الله' : 'Path & Love of Allah Encyclopedia',
          score: sc + 5,
        });
      }
    }

    // 5c. Everyday Prophetic Adab (10 chapters)
    for (const adab of PROPHETIC_ADAB_CHAPTERS) {
      const adabTitleLoc = adab.title[replyLocale] || adab.title.en;
      const adabSummaryLoc = adab.summaryByLocale[replyLocale] || adab.summaryByLocale.en;
      const sc = scoreBest({
        title: `${adab.title.ar} ${adab.title.en} ${adabTitleLoc}`,
        subtitle: `${adab.subtitleAr} ${adab.subtitleEn}`,
        body: `${adab.goldenRuleAr} ${adab.goldenRuleEn} ${adab.everydaySummaryAr} ${adab.everydaySummaryEn} ${adab.etiquettes.map((p) => `${p.titleAr} ${p.detailAr} ${p.titleEn}`).join(' ')}`,
        tags: adab.keywords,
      });
      if (sc >= 14) {
        combinedHits.push({
          id: `tool:adab-rescue:${adab.id}`,
          kind: 'entry',
          sectionLabel: isAr ? 'التزكية · موسوعة الآداب والأخلاق النبوية' : 'Tazkiyah · Prophetic Adab Encyclopedia',
          reference: isAr ? adab.title.ar : adabTitleLoc,
          snippet: trimClean(isAr ? adab.everydaySummaryAr : adabSummaryLoc, 230),
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `prophetic-adab:${adab.id}` },
          sourceTitle: isAr ? 'موسوعة الآداب والأخلاق النبوية' : 'Prophetic Adab Encyclopedia',
          score: sc + 4,
        });
      }
    }

    // 5c2. Wisdom & Memorable Sayings (8 chapters · 165 sayings)
    for (const wch of WISDOM_CHAPTERS) {
      const wchTitle = wch.title[replyLocale] || wch.title.en;
      const sc = scoreBest({
        title: `${wch.title.ar} ${wch.title.en} ${wchTitle} حكم واقوال ماثورة`,
        subtitle: `${wch.subtitleAr} ${wch.subtitleEn}`,
        tags: [...wch.keywords, 'حكمة', 'حكم', 'أقوال مأثورة', 'wisdom'],
      });
      if (sc >= 16) {
        combinedHits.push({
          id: `tool:wisdom-ch-rescue:${wch.id}`,
          kind: 'entry',
          sectionLabel: isAr ? 'التزكية · حِكَم وأقوال مأثورة' : 'Tazkiyah · Wisdom & Sayings',
          reference: isAr ? wch.title.ar : wchTitle,
          snippet: trimClean(isAr ? wch.subtitleAr : wch.subtitleEn, 230),
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `wisdom-sayings:${wch.id}` },
          sourceTitle: isAr ? 'حِكَم وأقوال مأثورة' : 'Wisdom & Memorable Sayings',
          score: sc + 5,
        });
      }
    }

    for (const ws of WISDOM_SAYINGS) {
      const wch = getWisdomChapterById(ws.chapterId);
      const sc = scoreBest({
        title: `${ws.textAr} ${ws.authorAr} ${ws.authorEn}`,
        subtitle: `${wch.title.ar} ${ws.sourceAr}`,
        body: `${ws.textEn} ${ws.reflectionAr} ${ws.reflectionEn}`,
        tags: ws.keywords,
      });
      if (sc >= 18) {
        combinedHits.push({
          id: `tool:wisdom-quote-rescue:${ws.id}`,
          kind: 'entry',
          sectionLabel: isAr
            ? `حِكَم وأقوال مأثورة · ${wch.title.ar}`
            : `Wisdom & Sayings · ${wch.title.en}`,
          reference: isAr ? ws.authorAr : ws.authorEn,
          snippet: trimClean(
            isAr
              ? `«${ws.textAr}» — ${ws.authorAr} (${ws.sourceAr})`
              : `“${ws.textEn}” — ${ws.authorEn} (${ws.sourceEn})`,
            240
          ),
          route: {
            view: 'encyclopedia',
            slug: 'tazkiyah',
            branchId: `wisdom-sayings:quote:${ws.id}`,
          },
          sourceTitle: isAr ? 'حِكَم وأقوال مأثورة' : 'Wisdom & Memorable Sayings',
          score: sc + 5,
        });
      }
    }

    // 5d. All 22 Core Living Encyclopedias & Every Branch/Topic Inside Them
    for (const enc of ENCYCLOPEDIAS) {
      const encTitle = isAr ? enc.title.ar : enc.title.en;
      const encSc = scoreBest({
        title: `${enc.title.ar} ${enc.title.en} ${enc.shortTitle.ar} ${enc.shortTitle.en}`,
        subtitle: `${enc.subtitle.ar} ${enc.subtitle.en}`,
        body: `${enc.mission.ar} ${enc.mission.en} ${enc.whatYouWillFind.ar.join(' ')} ${enc.whatYouWillFind.en.join(' ')}`,
      });
      if (encSc >= 16) {
        combinedHits.push({
          id: `tool:enc-rescue:${enc.id}`,
          kind: 'encyclopedia',
          sectionLabel: isAr ? `موسوعة ${encTitle}` : `${encTitle} Encyclopedia`,
          reference: isAr ? enc.subtitle.ar : enc.subtitle.en,
          snippet: trimClean(isAr ? enc.mission.ar : enc.mission.en, 230),
          route: { view: 'encyclopedia', slug: enc.id },
          sourceTitle: encTitle,
          score: encSc,
        });
      }

      for (const branch of enc.branches) {
        const bTitle = isAr ? branch.title.ar : branch.title.en;
        const bSc = scoreBest({
          title: `${branch.title.ar} ${branch.title.en}`,
          subtitle: `${branch.summary.ar} ${branch.summary.en}`,
          tags: [...branch.focusTopics.ar, ...branch.focusTopics.en],
        });
        if (bSc >= 15) {
          combinedHits.push({
            id: `tool:enc-branch-rescue:${enc.id}:${branch.id}`,
            kind: 'entry',
            sectionLabel: isAr ? `${encTitle} · فرع موثّق` : `${encTitle} · Verified Branch`,
            reference: bTitle,
            snippet: trimClean(
              `${isAr ? branch.summary.ar : branch.summary.en} — ${(isAr ? branch.focusTopics.ar : branch.focusTopics.en).slice(0, 3).join(' · ')}`,
              230
            ),
            route: { view: 'encyclopedia', slug: enc.id, branchId: branch.id },
            sourceTitle: encTitle,
            score: bSc + 4,
          });
        }
      }
    }

    // 5g. All 62 Al-Azhar & Yaqeen Encyclopedias + 85 Full Books (so Rafiqi knows every new title & author!)
    for (const azEnc of AZHAR_ENCYCLOPEDIAS) {
      const tAr = azEnc.titleByLang.ar || '';
      const tEn = azEnc.titleByLang.en || tAr;
      const aAr = azEnc.authorByLang.ar || '';
      const aEn = azEnc.authorByLang.en || aAr;
      const sumAr = azEnc.ideaSummaryByLang.ar || '';
      const sumEn = azEnc.ideaSummaryByLang.en || sumAr;
      const sc = scoreBest({
        title: `${tAr} ${tEn}`,
        subtitle: `${aAr} ${aEn}`,
        body: `${sumAr} ${sumEn}`,
      });
      if (sc >= 16) {
        const firstVolId = azEnc.volumeIds[0];
        combinedHits.push({
          id: `tool:azhar-enc:${azEnc.id}`,
          kind: 'encyclopedia',
          sectionLabel: isAr ? 'اليقين والبراهين · الموسوعات الأزهرية' : 'Certainty & Proofs · Al-Azhar Encyclopedias',
          reference: isAr ? tAr : tEn,
          snippet: trimClean(
            `${isAr ? aAr : aEn} — ${isAr ? sumAr : sumEn}`,
            230
          ),
          route: {
            view: 'encyclopedia',
            slug: 'yaqeen',
            branchId: firstVolId ? `book:${firstVolId}:0` : 'encyclopedias',
          },
          sourceTitle: isAr ? tAr : tEn,
          score: sc + 6,
        });
      }
    }

    for (const book of AZHAR_BOOKS) {
      const tAr = book.titleByLang.ar || '';
      const tEn = book.titleByLang.en || tAr;
      const aAr = book.authorByLang.ar || '';
      const aEn = book.authorByLang.en || aAr;
      const descAr = book.descriptionByLang.ar || book.subtitleByLang.ar || '';
      const descEn = book.descriptionByLang.en || book.subtitleByLang.en || descAr;
      const sc = scoreBest({
        title: `${tAr} ${tEn} ${book.shortVolumeTitleAr}`,
        subtitle: `${aAr} ${aEn}`,
        body: `${descAr} ${descEn}`,
      });
      if (sc >= 18) {
        combinedHits.push({
          id: `tool:azhar-book:${book.id}`,
          kind: 'entry',
          sectionLabel: isAr ? 'كتب اليقين والأزهر الكاملة' : 'Al-Azhar & Yaqeen Full Books',
          reference: isAr ? tAr : tEn,
          snippet: trimClean(`${isAr ? aAr : aEn} — ${isAr ? descAr : descEn}`, 230),
          route: {
            view: 'encyclopedia',
            slug: 'yaqeen',
            branchId: `book:${book.id}:0`,
          },
          sourceTitle: isAr ? tAr : tEn,
          score: sc + 5,
        });
      }
    }

    combinedHits.sort((a, b) => b.score - a.score);
    const seenIds = new Set<string>();
    const deduped = combinedHits.filter((h) => {
      if (seenIds.has(h.id)) return false;
      seenIds.add(h.id);
      return true;
    });

    if (deduped.length > 0) {
      const top = deduped[0];
      const conceptLabel = semanticExp.matchedConcepts[0]
        ? isAr
          ? semanticExp.matchedConcepts[0].labelAr
          : semanticExp.matchedConcepts[0].labelEn
        : '';
      const semanticIntro = conceptLabel
        ? isAr
          ? `فهمتُ مقصودك الدلالي («${conceptLabel}»)، وهذه أقرب المراجع الموثّقة في موسوعات «الزاهد»:`
          : `I matched the closest meaning ("${conceptLabel}") across Al-Zahid's verified encyclopedias:`
        : copy.scholarChapterIntro(top.sourceTitle);

      return {
        replyLang,
        replyLocale,
        text: semanticIntro,
        findings: deduped.slice(0, 4).map((hit) => ({
          id: hit.id,
          kind: hit.kind,
          surahNumber: hit.surahNumber,
          ayahNumber: hit.ayahNumber,
          sectionLabel: hit.sectionLabel,
          reference: hit.reference,
          snippet: hit.snippet,
          route: hit.route,
        })),
        sources: [],
        isUnanswered: false,
        expandedTerms: semanticExp.matchedConcepts.length > 0 ? semanticExp.allExpandedTerms.slice(0, 6) : [],
        fatwaDisclaimer: false,
        distressSupportNote: false,
      };
    }
  }

  return null;
}
