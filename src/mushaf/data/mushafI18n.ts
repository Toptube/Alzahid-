import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { toArabicIndicDigits } from './quranFallback';

export interface MushafTourStep {
  id: string;
  badge: string;
  title: string;
  desc: string;
  gestureHint: string;
}

export interface MushafStrings {
  appTitle: string;
  backToEncyclopedia: string;
  showTour: string;
  tourBannerText: string;
  offlineBanner: string;
  loadingPage: string;
  retry: string;
  close: string;
  next: string;
  prev: string;
  skip: string;
  startReading: string;
  surahPrefix: string;
  juzPrefix: string;
  pageLabel: string;
  ayahLabel: string;
  ayahsCount: string;
  makki: string;
  madani: string;
  // Long-press / Ayah popover & study actions
  popoverPlay: string;
  popoverTafsir: string;
  popoverImlaei: string;
  popoverWordInspector: string;
  popoverMutashabihat: string;
  popoverStudio: string;
  popoverBookmarkAdd: string;
  popoverBookmarkRemove: string;
  popoverCopy: string;
  popoverCopied: string;
  popoverHifzKhatmah: string;
  popoverTajweedRules: string;
  imlaeiModalTitle: string;
  // Tafsir sheet
  tafsirTitle: string;
  tafsirMuyassar: string;
  tafsirJalalayn: string;
  tafsirBaghawi: string;
  tafsirQurtubiAsbab: string;
  tafsirWaseet: string;
  tafsirIrab: string;
  tafsirLoading: string;
  tafsirTranslating: string;
  tafsirShare: string;
  tafsirCopied: string;
  tafsirListen: string;
  tafsirStopListen: string;
  tafsirTranslationHeader: string;
  tafsirFontSizeTip: string;
  // Audio bar
  audioClose: string;
  audioSpeedTip: string;
  audioPrevPage: string;
  audioNextPage: string;
  audioPrevAyah: string;
  audioNextAyah: string;
  audioRepeatOn: string;
  audioRepeatOff: string;
  audioLoopPrefix: string;
  audioLoopOpen: string;
  audioStudioTip: string;
  audioHifzTip: string;
  audioSettingsTip: string;
  // Frame tooltips
  frameSearchTip: string;
  frameMenuTip: string;
  frameFocusTip: string;
  frameAutoScrollTip: string;
  frameZoomInTip: string;
  frameZoomOutTip: string;
  frameStudioTip: string;
  // Word inspector
  wordInspectorTitle: string;
  wordImlaeiLabel: string;
  wordRootLabel: string;
  wordMeaningSection: string;
  wordMuyassarSection: string;
  wordOccurrencesSection: string;
  wordLoadingMeaning: string;
  wordLoadingOccurrences: string;
  wordNoOccurrences: string;
  wordJumpBtn: string;
  // Mutashabihat
  mutashabihatTitle: string;
  mutashabihatEmpty: string;
  mutashabihatJump: string;
  // Tajweed modal
  tajweedModalTitle: string;
  tajweedTabRules: string;
  tajweedTabWaqf: string;
  tajweedTabSajdah: string;
  // Index & Search
  indexTitle: string;
  indexTabSurahs: string;
  indexTabJuz: string;
  indexTabPages: string;
  indexTabSearch: string;
  indexTabBookmarks: string;
  indexSearchPlaceholder: string;
  indexFilterSurahPlaceholder: string;
  indexGoToPagePlaceholder: string;
  indexGoBtn: string;
  indexNoBookmarks: string;
  indexSearching: string;
  indexNoResults: string;
  // Hifz & Khatmah
  hifzModalTitle: string;
  hifzTabHifz: string;
  hifzTabLoop: string;
  hifzTabKhatmah: string;
  hifzModeOff: string;
  hifzModeHideWords: string;
  hifzModeFirstWord: string;
  hifzModeBlurAll: string;
  hifzDisableBanner: string;
  // Theme lab & Offline
  settingsTitle: string;
  settingsTabAppearance: string;
  settingsTabReciters: string;
  settingsTabOffline: string;
  viewMode2D: string;
  viewModeStudy: string;
  viewMode3D: string;
  autoScrollTitle: string;
  autoScrollOff: string;
  autoScroll1: string;
  autoScroll2: string;
  autoScroll3: string;
  autoScroll4: string;
  recitersSectionTitle: string;
  offlineOnlineStatus: string;
  offlineOfflineStatus: string;
  offlineDownloadSurah: string;
  offlineDownloadFull: string;
  offlineDownloadJuz: string;
  offlineCompactAudio: string;
  offlineStandardAudio: string;
  // Verse Studio
  studioTitle: string;
  studioTabImage: string;
  studioTabVideo: string;
  studioDownloadImage: string;
  studioDownloadVideo: string;
  studioPreviewPlay: string;
  studioPreviewStop: string;
  studioExporting: string;
  studioReciterLabel: string;
  // Guided Tour
  tourTitle: string;
  tourStepCounter: string;
  tourSteps: MushafTourStep[];
}

const AR: MushafStrings = {
  appTitle: 'مصحف الزاهد الميسر',
  backToEncyclopedia: 'رجوع للموسوعة',
  showTour: 'عرض الجولة التعريفية',
  tourBannerText: 'هل تريد جولة سريعة للتعرّف على مزايا المصحف؟',
  offlineBanner: 'وضع عدم الاتصال (أوفلاين) · يتم العرض من الذاكرة المحفوظة',
  loadingPage: 'جاري تحميل صفحة',
  retry: 'إعادة المحاولة',
  close: 'إغلاق',
  next: 'التالي',
  prev: 'السابق',
  skip: 'تخطي',
  startReading: 'ابدأ القراءة الآن',
  surahPrefix: 'سُورَةُ',
  juzPrefix: 'الجزء',
  pageLabel: 'صفحة',
  ayahLabel: 'آية',
  ayahsCount: 'آية',
  makki: 'مكية',
  madani: 'مدنية',
  popoverPlay: 'تلاوة الآية',
  popoverTafsir: 'التفسير وأسباب النزول والإعراب',
  popoverImlaei: 'عرض بالرسم الإملائي',
  popoverWordInspector: 'غريب الكلمة ومواضعها',
  popoverMutashabihat: 'المتشابهات القرآنية',
  popoverStudio: 'تصميم ومشاركة الآية (الأستوديو)',
  popoverBookmarkAdd: 'حفظ علامة التوقف',
  popoverBookmarkRemove: 'إزالة علامة التوقف',
  popoverCopy: 'نسخ الآية',
  popoverCopied: 'تم النسخ',
  popoverHifzKhatmah: 'التحفيظ والورد اليومي',
  popoverTajweedRules: 'أحكام التجويد والوقف',
  imlaeiModalTitle: 'عرض الآية بالرسم الإملائي الميسر',
  tafsirTitle: 'التفسير والبيان',
  tafsirMuyassar: 'الميسر',
  tafsirJalalayn: 'الجلالين',
  tafsirBaghawi: 'البغوي',
  tafsirQurtubiAsbab: 'أسباب النزول والقرطبي',
  tafsirWaseet: 'الوسيط',
  tafsirIrab: 'الإعراب والبيان',
  tafsirLoading: 'جاري تحميل التفسير...',
  tafsirTranslating: 'جاري تجهيز الترجمة...',
  tafsirShare: 'مشاركة التفسير',
  tafsirCopied: 'تم النسخ',
  tafsirListen: 'استمع للتفسير',
  tafsirStopListen: 'إيقاف القراءة',
  tafsirTranslationHeader: 'معنى الآية',
  tafsirFontSizeTip: 'تغيير حجم خط التفسير',
  audioClose: 'إغلاق مشغل التلاوة',
  audioSpeedTip: 'سرعة التلاوة',
  audioPrevPage: 'الصفحة السابقة',
  audioNextPage: 'الصفحة التالية',
  audioPrevAyah: 'الآية السابقة',
  audioNextAyah: 'الآية التالية',
  audioRepeatOn: 'إيقاف التكرار',
  audioRepeatOff: 'تكرار الآية',
  audioLoopPrefix: 'تكرار المقطع',
  audioLoopOpen: 'مفتوح ∞',
  audioStudioTip: 'أستوديو الزاهد',
  audioHifzTip: 'التحفيظ وتكرار المقطع والختمة',
  audioSettingsTip: 'الإعدادات والسمات والقراء',
  frameSearchTip: 'بحث وفهرس السور',
  frameMenuTip: 'الإعدادات والمظهر والقراء',
  frameFocusTip: 'وضع التركيز الصافي',
  frameAutoScrollTip: 'التمرير التلقائي السلس أثناء القراءة',
  frameZoomInTip: 'تكبير الصفحة',
  frameZoomOutTip: 'تصغير الصفحة',
  frameStudioTip: 'أستوديو الآيات',
  wordInspectorTitle: 'غريب الكلمة وإعرابها ومواضعها',
  wordImlaeiLabel: 'الرسم الإملائي',
  wordRootLabel: 'المادة اللغوية',
  wordMeaningSection: 'بيان الكلمة وإعرابها (الوسيط)',
  wordMuyassarSection: 'سياق الآية (الميسر)',
  wordOccurrencesSection: 'مواضع ورودها في القرآن الكريم',
  wordLoadingMeaning: 'جاري تحميل البيان...',
  wordLoadingOccurrences: 'جاري البحث عن المواضع...',
  wordNoOccurrences: 'لم يُعثر على مواضع إضافية حالياً.',
  wordJumpBtn: 'انتقال',
  mutashabihatTitle: 'الآيات المتشابهة في القرآن الكريم',
  mutashabihatEmpty: 'لا توجد متشابهات مسجلة لهذه الآية حالياً.',
  mutashabihatJump: 'انتقال للآية',
  tajweedModalTitle: 'أحكام التجويد وعلامات الوقف والسجدات',
  tajweedTabRules: 'أحكام التجويد',
  tajweedTabWaqf: 'علامات الوقف',
  tajweedTabSajdah: 'سجدات التلاوة',
  indexTitle: 'الفهرس والبحث والعلامات',
  indexTabSurahs: 'السور',
  indexTabJuz: 'الأجزاء',
  indexTabPages: 'الصفحات',
  indexTabSearch: 'بحث',
  indexTabBookmarks: 'العلامات',
  indexSearchPlaceholder: 'ابحث عن كلمة أو آية...',
  indexFilterSurahPlaceholder: 'ابحث عن سورة...',
  indexGoToPagePlaceholder: 'رقم الصفحة (١ - ٦٠٤)',
  indexGoBtn: 'انتقال',
  indexNoBookmarks: 'لا توجد علامات محفوظة بعد.',
  indexSearching: 'جاري البحث...',
  indexNoResults: 'لم يتم العثور على نتائج.',
  hifzModalTitle: 'التحفيظ وتكرار المقطع والختمة',
  hifzTabHifz: 'إخفاء للحفظ',
  hifzTabLoop: 'تكرار مقطع',
  hifzTabKhatmah: 'الختمة والورد',
  hifzModeOff: 'إيقاف الإخفاء',
  hifzModeHideWords: 'إخفاء الكلمات',
  hifzModeFirstWord: 'إظهار أول كلمة فقط',
  hifzModeBlurAll: 'تغبيش الآيات للمراجعة',
  hifzDisableBanner: 'إيقاف وضع الحفظ',
  settingsTitle: 'الإعدادات والمظهر والقراء',
  settingsTabAppearance: 'المظهر والخط',
  settingsTabReciters: 'القراء',
  settingsTabOffline: 'الأوفلاين',
  viewMode2D: 'مصحف صفحة واحدة',
  viewModeStudy: 'وضع التدبر والدراسة',
  viewMode3D: 'التقليب ثلاثي الأبعاد',
  autoScrollTitle: 'التمرير التلقائي السلس أثناء القراءة',
  autoScrollOff: 'إيقاف',
  autoScroll1: '١× هادئ',
  autoScroll2: '٢× مريح',
  autoScroll3: '٣× متوسط',
  autoScroll4: '٤× سريع',
  recitersSectionTitle: 'قائمة القراء (٣٠ قارئاً بتحميل مضغوط)',
  offlineOnlineStatus: 'متصل بالإنترنت',
  offlineOfflineStatus: 'وضع عدم الاتصال (أوفلاين)',
  offlineDownloadSurah: 'تحميل السورة الحالية',
  offlineDownloadFull: 'تحميل المصحف كاملاً',
  offlineDownloadJuz: 'تحميل الجزء',
  offlineCompactAudio: 'مضغوط (توفير ٦٠٪)',
  offlineStandardAudio: 'قياسي (١٢٨ ك/ث)',
  studioTitle: 'أستوديو الزاهد لتصميم الآيات',
  studioTabImage: 'تصميم صورة',
  studioTabVideo: 'تصميم فيديو بالتلاوة',
  studioDownloadImage: 'حفظ الصورة',
  studioDownloadVideo: 'تصدير الفيديو',
  studioPreviewPlay: 'معاينة التلاوة',
  studioPreviewStop: 'إيقاف المعاينة',
  studioExporting: 'جاري التجهيز...',
  studioReciterLabel: 'القارئ',
  tourTitle: 'جولة سريعة في مصحف الزاهد الميسر',
  tourStepCounter: 'الخطوة',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'مرحباً بك',
      title: 'مصحف الزاهد الميسر بملء الشاشة',
      desc: 'اقرأ القرآن الكريم بالرسم العثماني الأصيل مع تقليب واقعي ثلاثي الأبعاد (3D) أو عرض الصفحة الواحدة ووضع التدبر.',
      gestureHint: 'اسحب يميناً أو يساراً لتقليب الصفحات بسلاسة',
    },
    {
      id: 'double-tap',
      badge: 'التلاوة الفورية',
      title: 'اضغط مرتين على أي آية لتشغيل التلاوة',
      desc: 'بضغطتين سريعتين على أي آية تبدأ التلاوة فوراً مع تظليل الكلمات وتقليب الصفحات تلقائياً، وبأصوات ٣٠ قارئاً من كبار القراء.',
      gestureHint: 'نقر مزدوج (Double-Tap) = تشغيل فوري للتلاوة',
    },
    {
      id: 'long-press',
      badge: 'التفسير والإعراب',
      title: 'ضغطة مطوّلة للتفسير وأسباب النزول والإعراب',
      desc: 'اضغط ضغطة مطوّلة على أي آية لفتح قائمتها: التفسير (الميسر، الجلالين، البغوي، القرطبي وأسباب النزول، الوسيط، الإعراب) مع زر الاستماع الصوتي للتفسير وغريب الكلمات والمتشابهات.',
      gestureHint: 'ضغطة مطوّلة (Long-Press) = قائمة الآية والتفسير',
    },
    {
      id: 'autoscroll',
      badge: 'القراءة المريحة',
      title: 'التمرير التلقائي السلس (٤ سرعات)',
      desc: 'اضغط على زر السهم (↓) أسفل الصفحة لتشغيل التمرير الهادئ بـ ٤ سرعات تدريجية (١× إلى ٤×)، وعند نهاية كل صفحة ينتقل المصحف تلقائياً للصفحة التالية.',
      gestureHint: 'زر ↓ أسفل الصفحة = ١× هادئ · ٢× · ٣× · ٤×',
    },
    {
      id: 'studio',
      badge: 'الأستوديو',
      title: 'أستوديو تصميم ومشاركة الآيات',
      desc: 'اضغط على أيقونة الفيلم (🎬) لتحويل أي آية أو مقطع إلى بطاقة مصورة فاخرة أو فيديو قصير بصوت قارئك المفضل جاهز للمشاركة.',
      gestureHint: 'أيقونة 🎬 = تصميم صور وفيديوهات قرآنية',
    },
    {
      id: 'settings',
      badge: 'الإعدادات والقراء',
      title: 'السمات والخطوط والقراء والأوفلاين',
      desc: 'من أيقونة الترس يمكنك تغيير ألوان الورق والإطارات والخطوط، واختيار القارئ المفضل من بين ٣٠ قارئاً، وتحميل السور والأجزاء للعمل أوفلاين.',
      gestureHint: 'يمكنك إعادة فتح هذه الجولة في أي وقت من الأعلى',
    },
  ],
};

const EN: MushafStrings = {
  appTitle: 'Al-Zahid Accessible Mushaf',
  backToEncyclopedia: 'Back to Encyclopedia',
  showTour: 'Show Guided Tour',
  tourBannerText: 'Want a quick guided tour of the Mushaf features?',
  offlineBanner: 'Offline Mode · Displaying from local saved storage',
  loadingPage: 'Loading page',
  retry: 'Retry',
  close: 'Close',
  next: 'Next',
  prev: 'Previous',
  skip: 'Skip',
  startReading: 'Start Reading',
  surahPrefix: 'Surah',
  juzPrefix: 'Juz',
  pageLabel: 'Page',
  ayahLabel: 'Ayah',
  ayahsCount: 'Ayahs',
  makki: 'Meccan',
  madani: 'Medinan',
  popoverPlay: 'Play Recitation',
  popoverTafsir: 'Tafsir, Asbab al-Nuzul & Grammar',
  popoverImlaei: 'View Simple Script',
  popoverWordInspector: 'Word Meaning & Occurrences',
  popoverMutashabihat: 'Similar Verses (Mutashabihat)',
  popoverStudio: 'Design & Share Ayah (Studio)',
  popoverBookmarkAdd: 'Save Bookmark',
  popoverBookmarkRemove: 'Remove Bookmark',
  popoverCopy: 'Copy Verse',
  popoverCopied: 'Copied',
  popoverHifzKhatmah: 'Hifz & Daily Wird',
  popoverTajweedRules: 'Tajweed & Stop Rules',
  imlaeiModalTitle: 'Simple Vocalized Script',
  tafsirTitle: 'Tafsir & Explanation',
  tafsirMuyassar: 'Al-Muyassar',
  tafsirJalalayn: 'Al-Jalalayn',
  tafsirBaghawi: 'Al-Baghawi',
  tafsirQurtubiAsbab: 'Asbab al-Nuzul & Qurtubi',
  tafsirWaseet: 'Al-Waseet',
  tafsirIrab: "Grammar (I'rab)",
  tafsirLoading: 'Loading Tafsir...',
  tafsirTranslating: 'Preparing translation...',
  tafsirShare: 'Share Tafsir',
  tafsirCopied: 'Copied',
  tafsirListen: 'Listen to Tafsir',
  tafsirStopListen: 'Stop Audio',
  tafsirTranslationHeader: 'Verse Meaning',
  tafsirFontSizeTip: 'Change Tafsir font size',
  audioClose: 'Close Recitation Player',
  audioSpeedTip: 'Recitation speed',
  audioPrevPage: 'Previous Page',
  audioNextPage: 'Next Page',
  audioPrevAyah: 'Previous Ayah',
  audioNextAyah: 'Next Ayah',
  audioRepeatOn: 'Stop Repeat',
  audioRepeatOff: 'Repeat Ayah',
  audioLoopPrefix: 'Range Loop',
  audioLoopOpen: 'Continuous ∞',
  audioStudioTip: 'Al-Zahid Studio',
  audioHifzTip: 'Hifz, Range Loop & Khatmah',
  audioSettingsTip: 'Settings, Themes & Reciters',
  frameSearchTip: 'Search & Surah Index',
  frameMenuTip: 'Settings, Appearance & Reciters',
  frameFocusTip: 'Pure Focus Mode',
  frameAutoScrollTip: 'Smooth Auto-Scroll',
  frameZoomInTip: 'Zoom In',
  frameZoomOutTip: 'Zoom Out',
  frameStudioTip: 'Verse Studio',
  wordInspectorTitle: "Word Meaning, I'rab & Occurrences",
  wordImlaeiLabel: 'Simple Script',
  wordRootLabel: 'Lexical Form',
  wordMeaningSection: "Word Explanation & Grammar (Al-Waseet)",
  wordMuyassarSection: 'Verse Context (Al-Muyassar)',
  wordOccurrencesSection: 'Occurrences in the Holy Quran',
  wordLoadingMeaning: 'Loading explanation...',
  wordLoadingOccurrences: 'Searching occurrences...',
  wordNoOccurrences: 'No additional occurrences found right now.',
  wordJumpBtn: 'Go',
  mutashabihatTitle: 'Similar Verses in the Holy Quran',
  mutashabihatEmpty: 'No recorded similar verses for this ayah.',
  mutashabihatJump: 'Go to Verse',
  tajweedModalTitle: 'Tajweed Rules, Stop Signs & Sajdah',
  tajweedTabRules: 'Tajweed Rules',
  tajweedTabWaqf: 'Stop Signs',
  tajweedTabSajdah: 'Sajdah Verses',
  indexTitle: 'Index, Search & Bookmarks',
  indexTabSurahs: 'Surahs',
  indexTabJuz: 'Juz',
  indexTabPages: 'Pages',
  indexTabSearch: 'Search',
  indexTabBookmarks: 'Bookmarks',
  indexSearchPlaceholder: 'Search a word or verse...',
  indexFilterSurahPlaceholder: 'Filter Surahs...',
  indexGoToPagePlaceholder: 'Page number (1 - 604)',
  indexGoBtn: 'Go',
  indexNoBookmarks: 'No bookmarks saved yet.',
  indexSearching: 'Searching...',
  indexNoResults: 'No matching results found.',
  hifzModalTitle: 'Hifz, Range Loop & Khatmah',
  hifzTabHifz: 'Hifz Masking',
  hifzTabLoop: 'Range Loop',
  hifzTabKhatmah: 'Khatmah & Wird',
  hifzModeOff: 'Masking Off',
  hifzModeHideWords: 'Hide Words',
  hifzModeFirstWord: 'First Word Only',
  hifzModeBlurAll: 'Blur Verses for Review',
  hifzDisableBanner: 'Exit Hifz Mode',
  settingsTitle: 'Settings, Themes & Reciters',
  settingsTabAppearance: 'Appearance',
  settingsTabReciters: 'Reciters',
  settingsTabOffline: 'Offline',
  viewMode2D: 'Single Page Mushaf',
  viewModeStudy: 'Study & Tadabbur View',
  viewMode3D: '3D Flip Book',
  autoScrollTitle: 'Smooth Auto-Scroll While Reading',
  autoScrollOff: 'Off',
  autoScroll1: '1x Calm',
  autoScroll2: '2x Easy',
  autoScroll3: '3x Mid',
  autoScroll4: '4x Fast',
  recitersSectionTitle: 'Reciters (30 Reciters · Compact Audio)',
  offlineOnlineStatus: 'Online',
  offlineOfflineStatus: 'Offline Mode',
  offlineDownloadSurah: 'Download Current Surah',
  offlineDownloadFull: 'Download Full Mushaf',
  offlineDownloadJuz: 'Download Juz',
  offlineCompactAudio: 'Compact (Save 60%)',
  offlineStandardAudio: 'Standard (128 kbps)',
  studioTitle: 'Al-Zahid Verse Studio',
  studioTabImage: 'Image Card',
  studioTabVideo: 'Recited Video',
  studioDownloadImage: 'Save Image',
  studioDownloadVideo: 'Export Video',
  studioPreviewPlay: 'Preview Audio',
  studioPreviewStop: 'Stop Preview',
  studioExporting: 'Preparing...',
  studioReciterLabel: 'Reciter',
  tourTitle: 'Quick Tour of Al-Zahid Accessible Mushaf',
  tourStepCounter: 'Step',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Welcome',
      title: 'Full-Screen Al-Zahid Accessible Mushaf',
      desc: 'Read the Holy Quran in authentic Uthmani script with realistic 3D page-turning, single-page Mushaf, and Study mode.',
      gestureHint: 'Swipe left or right to turn pages smoothly',
    },
    {
      id: 'double-tap',
      badge: 'Instant Recitation',
      title: 'Double-Tap Any Verse to Listen',
      desc: 'Double-tap any verse to start recitation immediately with live word highlighting, automatic page-turning, and 30 renowned reciters.',
      gestureHint: 'Double-Tap any verse = Play recitation immediately',
    },
    {
      id: 'long-press',
      badge: 'Tafsir & Grammar',
      title: 'Long-Press for Tafsir, Asbab al-Nuzul & Grammar',
      desc: "Long-press any verse to open its menu: translated Tafsir books, Asbab al-Nuzul, Grammar (I'rab) with audio playback, Word Inspector, and Similar Verses.",
      gestureHint: 'Long-Press any verse = Open Tafsir & Verse Menu',
    },
    {
      id: 'autoscroll',
      badge: 'Hands-Free Reading',
      title: 'Smooth Auto-Scroll (4 Gentle Speeds)',
      desc: 'Tap the bottom arrow button (↓) to cycle 4 calm reading speeds (1x to 4x). When a page finishes, the Mushaf automatically turns to the next page.',
      gestureHint: 'Bottom ↓ button = 1x Calm · 2x · 3x · 4x + Auto Page Turn',
    },
    {
      id: 'studio',
      badge: 'Verse Studio',
      title: 'Design & Share Verse Cards & Videos',
      desc: 'Tap the Studio icon (🎬) to turn any verse or range into a high-resolution image or recited short video ready for sharing.',
      gestureHint: '🎬 Icon = Create Ayah Images & Recited Videos',
    },
    {
      id: 'settings',
      badge: 'Settings & Reciters',
      title: 'Themes, Fonts, Reciters & Offline',
      desc: 'Tap the gear icon to customize paper themes, borders, Quranic fonts, choose from 30 reciters, and manage offline downloads.',
      gestureHint: 'You can reopen this guided tour anytime from the top bar',
    },
  ],
};

function makeLocaleStrings(
  overrides: Partial<MushafStrings> & { tourSteps: MushafTourStep[] },
): MushafStrings {
  return { ...EN, ...overrides };
}

const FR = makeLocaleStrings({
  appTitle: 'Mushaf Al-Zahid Accessible',
  backToEncyclopedia: "Retour à l'Encyclopédie",
  showTour: 'Voir la visite guidée',
  tourBannerText: 'Souhaitez-vous une visite guidée rapide du Mushaf ?',
  offlineBanner: 'Mode hors ligne · Affichage depuis le stockage local',
  loadingPage: 'Chargement de la page',
  retry: 'Réessayer',
  close: 'Fermer',
  next: 'Suivant',
  prev: 'Précédent',
  skip: 'Passer',
  startReading: 'Commencer la lecture',
  surahPrefix: 'Sourate',
  juzPrefix: 'Juz',
  pageLabel: 'Page',
  ayahLabel: 'Verset',
  ayahsCount: 'Versets',
  makki: 'Mecquoise',
  madani: 'Médinoise',
  popoverPlay: 'Écouter la récitation',
  popoverTafsir: 'Tafsir, Causes de révélation & Grammaire',
  popoverImlaei: 'Écriture simplifiée',
  popoverWordInspector: 'Sens du mot et occurrences',
  popoverMutashabihat: 'Versets similaires',
  popoverStudio: 'Créer et partager le verset (Studio)',
  popoverBookmarkAdd: 'Enregistrer un marque-page',
  popoverBookmarkRemove: 'Retirer le marque-page',
  popoverCopy: 'Copier le verset',
  popoverCopied: 'Copié',
  popoverHifzKhatmah: 'Mémorisation & Khatmah',
  popoverTajweedRules: 'Règles de Tajwid',
  imlaeiModalTitle: 'Écriture arabe simplifiée',
  tafsirTitle: 'Tafsir et Explication',
  tafsirMuyassar: 'Al-Muyassar',
  tafsirJalalayn: 'Al-Jalalayn',
  tafsirBaghawi: 'Al-Baghawi',
  tafsirQurtubiAsbab: 'Asbab al-Nuzul & Qurtubi',
  tafsirWaseet: 'Al-Waseet',
  tafsirIrab: "Grammaire (I'rab)",
  tafsirLoading: 'Chargement du Tafsir...',
  tafsirTranslating: 'Traduction en cours...',
  tafsirShare: 'Partager le Tafsir',
  tafsirCopied: 'Copié',
  tafsirListen: 'Écouter le Tafsir',
  tafsirStopListen: 'Arrêter la lecture',
  tafsirTranslationHeader: 'Traduction du verset',
  wordInspectorTitle: 'Sens du mot, Grammaire & Occurrences',
  wordMeaningSection: 'Explication et grammaire (Al-Waseet)',
  wordMuyassarSection: 'Contexte du verset (Al-Muyassar)',
  wordOccurrencesSection: 'Occurrences dans le Saint Coran',
  wordJumpBtn: 'Aller',
  mutashabihatTitle: 'Versets similaires dans le Saint Coran',
  mutashabihatJump: 'Aller au verset',
  tajweedModalTitle: 'Tajwid, Signes de pause & Sajdah',
  indexTitle: 'Index, Recherche & Marque-pages',
  indexTabSurahs: 'Sourates',
  indexTabPages: 'Pages',
  indexTabSearch: 'Recherche',
  indexTabBookmarks: 'Marque-pages',
  indexSearchPlaceholder: 'Rechercher un mot ou un verset...',
  hifzModalTitle: 'Mémorisation, Répétition & Khatmah',
  settingsTitle: 'Paramètres, Thèmes & Récitateurs',
  settingsTabAppearance: 'Apparence',
  settingsTabReciters: 'Récitateurs',
  settingsTabOffline: 'Hors ligne',
  autoScrollTitle: 'Défilement automatique fluide',
  autoScrollOff: 'Arrêt',
  autoScroll1: '1x Doux',
  autoScroll2: '2x Calme',
  autoScroll3: '3x Moyen',
  autoScroll4: '4x Rapide',
  recitersSectionTitle: 'Récitateurs (30 voix · Audio compressé)',
  studioTitle: 'Studio de versets Al-Zahid',
  studioTabImage: 'Carte Image',
  studioTabVideo: 'Vidéo récitée',
  studioDownloadImage: "Enregistrer l'image",
  studioDownloadVideo: 'Exporter la vidéo',
  studioReciterLabel: 'Récitateur',
  tourTitle: 'Visite rapide du Mushaf Al-Zahid',
  tourStepCounter: 'Étape',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Bienvenue',
      title: 'Mushaf Al-Zahid en plein écran',
      desc: 'Lisez le Saint Coran en calligraphie Uthmani authentique avec feuilletage 3D réaliste ou mode étude.',
      gestureHint: 'Glissez à gauche ou à droite pour tourner les pages',
    },
    {
      id: 'double-tap',
      badge: 'Récitation',
      title: 'Double-cliquez sur un verset pour écouter',
      desc: 'Un double-clic lance aussitôt la récitation avec suivi mot à mot, passage automatique de page et 30 récitateurs.',
      gestureHint: 'Double-clic = Lancer la récitation',
    },
    {
      id: 'long-press',
      badge: 'Tafsir & Grammaire',
      title: 'Appui long pour le Tafsir, les causes de révélation et la grammaire',
      desc: "Maintenez l'appui sur un verset pour ouvrir le Tafsir traduit avec lecture audio, les causes de révélation et l'analyse des mots.",
      gestureHint: 'Appui long = Menu du verset & Tafsir audio',
    },
    {
      id: 'autoscroll',
      badge: 'Défilement',
      title: 'Défilement automatique (4 vitesses douces)',
      desc: 'Appuyez sur ↓ en bas de la page pour choisir 1x à 4x ; le Mushaf tourne automatiquement la page à la fin.',
      gestureHint: 'Bouton ↓ = 1x Doux · 2x · 3x · 4x',
    },
    {
      id: 'studio',
      badge: 'Studio',
      title: 'Studio de création de versets',
      desc: 'Touchez 🎬 pour créer des images HD ou des vidéos récitées prêtes à partager.',
      gestureHint: 'Icône 🎬 = Images et vidéos de versets',
    },
    {
      id: 'settings',
      badge: 'Paramètres & Récitateurs',
      title: 'Thèmes, polices, récitateurs et hors ligne',
      desc: 'Personnalisez les bordures, les polices, choisissez parmi 30 récitateurs et gérez les téléchargements hors ligne.',
      gestureHint: 'Vous pouvez rouvrir cette visite à tout moment en haut',
    },
  ],
});

const ES = makeLocaleStrings({
  appTitle: 'Mushaf Al-Zahid Accesible',
  backToEncyclopedia: 'Volver a la Enciclopedia',
  showTour: 'Ver visita guiada',
  tourBannerText: '¿Quieres una visita rápida por las funciones del Mushaf?',
  offlineBanner: 'Modo sin conexión · Mostrando desde memoria local',
  loadingPage: 'Cargando página',
  retry: 'Reintentar',
  close: 'Cerrar',
  next: 'Siguiente',
  prev: 'Anterior',
  skip: 'Omitir',
  startReading: 'Empezar a leer',
  surahPrefix: 'Sura',
  juzPrefix: 'Yuz',
  pageLabel: 'Página',
  ayahLabel: 'Aleya',
  ayahsCount: 'Aleyas',
  makki: 'Mequí',
  madani: 'Medinés',
  popoverPlay: 'Escuchar recitación',
  popoverTafsir: 'Tafsir, Motivos de revelación y Gramática',
  popoverImlaei: 'Escritura simplificada',
  popoverWordInspector: 'Significado de la palabra y apariciones',
  popoverMutashabihat: 'Aleyas similares',
  popoverStudio: 'Diseñar y compartir aleya (Estudio)',
  popoverBookmarkAdd: 'Guardar marcador',
  popoverBookmarkRemove: 'Quitar marcador',
  popoverCopy: 'Copiar aleya',
  popoverCopied: 'Copiado',
  popoverHifzKhatmah: 'Memorización y Jatmah',
  popoverTajweedRules: 'Reglas de Taywid',
  tafsirTitle: 'Tafsir y Explicación',
  tafsirQurtubiAsbab: 'Asbab al-Nuzul y Qurtubi',
  tafsirIrab: "Gramática (I'rab)",
  tafsirLoading: 'Cargando Tafsir...',
  tafsirTranslating: 'Traduciendo...',
  tafsirShare: 'Compartir Tafsir',
  tafsirCopied: 'Copiado',
  tafsirListen: 'Escuchar Tafsir',
  tafsirStopListen: 'Detener audio',
  tafsirTranslationHeader: 'Significado de la aleya',
  wordInspectorTitle: 'Significado, Gramática y Apariciones',
  wordOccurrencesSection: 'Apariciones en el Sagrado Corán',
  wordJumpBtn: 'Ir',
  mutashabihatTitle: 'Aleyas similares en el Sagrado Corán',
  indexTitle: 'Índice, Búsqueda y Marcadores',
  indexTabSurahs: 'Suras',
  indexTabPages: 'Páginas',
  indexTabSearch: 'Buscar',
  indexTabBookmarks: 'Marcadores',
  settingsTitle: 'Ajustes, Temas y Recitadores',
  settingsTabAppearance: 'Apariencia',
  settingsTabReciters: 'Recitadores',
  settingsTabOffline: 'Sin conexión',
  autoScrollTitle: 'Desplazamiento automático suave',
  autoScrollOff: 'Apagado',
  autoScroll1: '1x Suave',
  autoScroll2: '2x Lento',
  autoScroll3: '3x Medio',
  autoScroll4: '4x Rápido',
  studioTitle: 'Estudio de Aleyas Al-Zahid',
  studioTabImage: 'Imagen',
  studioTabVideo: 'Video con recitación',
  studioDownloadImage: 'Guardar imagen',
  studioDownloadVideo: 'Exportar video',
  studioReciterLabel: 'Recitador',
  tourTitle: 'Visita guiada del Mushaf Al-Zahid',
  tourStepCounter: 'Paso',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Bienvenido',
      title: 'Mushaf Al-Zahid a pantalla completa',
      desc: 'Lee el Sagrado Corán en caligrafía Uthmani auténtica con paso de página 3D realista o modo estudio.',
      gestureHint: 'Desliza a izquierda o derecha para pasar de página',
    },
    {
      id: 'double-tap',
      badge: 'Recitación',
      title: 'Doble toque en cualquier aleya para escuchar',
      desc: 'Un doble toque inicia la recitación al instante con resaltado palabra por palabra y 30 recitadores.',
      gestureHint: 'Doble toque = Reproducir recitación',
    },
    {
      id: 'long-press',
      badge: 'Tafsir y Gramática',
      title: 'Pulsación larga para Tafsir, Asbab al-Nuzul y Gramática',
      desc: 'Mantén pulsada una aleya para abrir el Tafsir traducido con audio, motivos de revelación e inspector de palabras.',
      gestureHint: 'Pulsación larga = Menú de aleya y Tafsir con audio',
    },
    {
      id: 'autoscroll',
      badge: 'Desplazamiento',
      title: 'Desplazamiento automático (4 velocidades)',
      desc: 'Pulsa ↓ abajo para elegir de 1x a 4x; al terminar la página pasa automáticamente a la siguiente.',
      gestureHint: 'Botón ↓ = 1x Suave · 2x · 3x · 4x',
    },
    {
      id: 'studio',
      badge: 'Estudio',
      title: 'Estudio para diseñar y compartir aleyas',
      desc: 'Pulsa 🎬 para crear tarjetas de imagen HD o videos recitados listos para compartir.',
      gestureHint: 'Icono 🎬 = Tarjetas y videos coránicos',
    },
    {
      id: 'settings',
      badge: 'Ajustes y Recitadores',
      title: 'Temas, fuentes, recitadores y sin conexión',
      desc: 'Personaliza colores, marcos y fuentes, elige entre 30 recitadores y descarga suras o juz para leer sin conexión.',
      gestureHint: 'Puedes volver a abrir esta guía arriba cuando quieras',
    },
  ],
});

const DE = makeLocaleStrings({
  appTitle: 'Al-Zahid Zugänglicher Mushaf',
  backToEncyclopedia: 'Zurück zur Enzyklopädie',
  showTour: 'Geführte Tour anzeigen',
  tourBannerText: 'Möchten Sie eine kurze Einführung in den Mushaf sehen?',
  offlineBanner: 'Offline-Modus · Anzeige aus lokalem Speicher',
  loadingPage: 'Seite wird geladen',
  retry: 'Erneut versuchen',
  close: 'Schließen',
  next: 'Weiter',
  prev: 'Zurück',
  skip: 'Überspringen',
  startReading: 'Jetzt lesen',
  surahPrefix: 'Sure',
  juzPrefix: 'Dschuz',
  pageLabel: 'Seite',
  ayahLabel: 'Vers',
  ayahsCount: 'Verse',
  popoverPlay: 'Rezitation abspielen',
  popoverTafsir: 'Tafsir, Offenbarungsgründe & Grammatik',
  popoverImlaei: 'Einfache Schrift anzeigen',
  popoverWordInspector: 'Wortbedeutung & Vorkommen',
  popoverMutashabihat: 'Ähnliche Verse',
  popoverStudio: 'Vers gestalten & teilen (Studio)',
  popoverBookmarkAdd: 'Lesezeichen setzen',
  popoverBookmarkRemove: 'Lesezeichen entfernen',
  popoverCopy: 'Vers kopieren',
  popoverCopied: 'Kopiert',
  tafsirTitle: 'Tafsir & Erklärung',
  tafsirQurtubiAsbab: 'Asbab al-Nuzul & Qurtubi',
  tafsirIrab: "Grammatik (I'rab)",
  tafsirLoading: 'Tafsir wird geladen...',
  tafsirTranslating: 'Übersetzung wird erstellt...',
  tafsirShare: 'Tafsir teilen',
  tafsirListen: 'Tafsir anhören',
  tafsirStopListen: 'Audio stoppen',
  tafsirTranslationHeader: 'Versbedeutung',
  wordInspectorTitle: 'Wortbedeutung, Grammatik & Vorkommen',
  settingsTitle: 'Einstellungen, Themen & Rezitatoren',
  settingsTabAppearance: 'Design',
  settingsTabReciters: 'Rezitatoren',
  settingsTabOffline: 'Offline',
  autoScrollTitle: 'Sanftes automatisches Scrollen',
  autoScrollOff: 'Aus',
  autoScroll1: '1x Ruhig',
  autoScroll2: '2x Sanft',
  autoScroll3: '3x Mittel',
  autoScroll4: '4x Schnell',
  studioTitle: 'Al-Zahid Vers-Studio',
  studioTabImage: 'Bildkarte',
  studioTabVideo: 'Rezitations-Video',
  tourTitle: 'Kurze Tour durch den Al-Zahid Mushaf',
  tourStepCounter: 'Schritt',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Willkommen',
      title: 'Al-Zahid Mushaf im Vollbild',
      desc: 'Lesen Sie den Heiligen Koran in authentischer Uthmani-Schrift mit 3D-Blättern oder Studienmodus.',
      gestureHint: 'Wischen Sie links oder rechts zum Umblättern',
    },
    {
      id: 'double-tap',
      badge: 'Rezitation',
      title: 'Doppeltippen für sofortige Rezitation',
      desc: 'Tippen Sie doppelt auf einen Vers für Live-Worthervorhebung, automatisches Umblättern und 30 Rezitatoren.',
      gestureHint: 'Doppeltippen = Rezitation starten',
    },
    {
      id: 'long-press',
      badge: 'Tafsir & Grammatik',
      title: 'Langes Drücken für Tafsir, Asbab al-Nuzul & Grammatik',
      desc: 'Halten Sie einen Vers gedrückt für übersetzten Tafsir mit Vorlesefunktion, Offenbarungsgründe und Wortanalyse.',
      gestureHint: 'Langes Drücken = Versmenü & Audio-Tafsir',
    },
    {
      id: 'autoscroll',
      badge: 'Auto-Scroll',
      title: 'Sanftes Auto-Scrollen (4 Geschwindigkeiten)',
      desc: 'Tippen Sie unten auf ↓ für 1x bis 4x; am Seitenende wird automatisch umgeblättert.',
      gestureHint: 'Button ↓ = 1x Ruhig · 2x · 3x · 4x',
    },
    {
      id: 'studio',
      badge: 'Studio',
      title: 'Vers-Studio zum Gestalten & Teilen',
      desc: 'Tippen Sie auf 🎬, um HD-Versbilder oder rezitierte Kurzvideos zu erstellen.',
      gestureHint: 'Symbol 🎬 = Versbilder & Videos',
    },
    {
      id: 'settings',
      badge: 'Einstellungen & Rezitatoren',
      title: 'Designs, Schriften, Rezitatoren & Offline',
      desc: 'Passen Sie Farben, Rahmen und Schriften an, wählen Sie aus 30 Rezitatoren und verwalten Sie Offline-Downloads.',
      gestureHint: 'Sie können diese Tour jederzeit oben erneut öffnen',
    },
  ],
});

const NL = makeLocaleStrings({
  appTitle: 'Al-Zahid Toegankelijke Mushaf',
  backToEncyclopedia: 'Terug naar Encyclopedie',
  showTour: 'Rondleiding tonen',
  tourBannerText: 'Wil je een korte rondleiding door de Mushaf?',
  offlineBanner: 'Offline modus · Weergave uit lokale opslag',
  loadingPage: 'Pagina laden',
  retry: 'Opnieuw proberen',
  close: 'Sluiten',
  next: 'Volgende',
  prev: 'Vorige',
  skip: 'Overslaan',
  startReading: 'Begin met lezen',
  surahPrefix: 'Soera',
  juzPrefix: 'Djoez',
  pageLabel: 'Pagina',
  ayahLabel: 'Vers',
  ayahsCount: 'Verzen',
  popoverPlay: 'Recitatie afspelen',
  popoverTafsir: 'Tafsir, Openbaringsredenen & Grammatica',
  popoverImlaei: 'Eenvoudig schrift',
  popoverWordInspector: 'Woordbetekenis & vindplaatsen',
  popoverMutashabihat: 'Vergelijkbare verzen',
  popoverStudio: 'Vers ontwerpen & delen (Studio)',
  popoverBookmarkAdd: 'Bladwijzer opslaan',
  popoverBookmarkRemove: 'Bladwijzer verwijderen',
  popoverCopy: 'Vers kopiëren',
  popoverCopied: 'Gekopieerd',
  tafsirTitle: 'Tafsir & Uitleg',
  tafsirQurtubiAsbab: 'Asbab al-Nuzul & Qurtubi',
  tafsirIrab: "Grammatica (I'rab)",
  tafsirLoading: 'Tafsir laden...',
  tafsirTranslating: 'Vertaling laden...',
  tafsirShare: 'Tafsir delen',
  tafsirListen: 'Luister naar Tafsir',
  tafsirStopListen: 'Audio stoppen',
  tafsirTranslationHeader: 'Betekenis van het vers',
  settingsTitle: 'Instellingen, Thema’s & Reciteurs',
  settingsTabAppearance: 'Weergave',
  settingsTabReciters: 'Reciteurs',
  settingsTabOffline: 'Offline',
  autoScrollTitle: 'Soepele automatische scroll',
  autoScrollOff: 'Uit',
  autoScroll1: '1x Rustig',
  autoScroll2: '2x Zacht',
  autoScroll3: '3x Middel',
  autoScroll4: '4x Snel',
  studioTitle: 'Al-Zahid Vers Studio',
  tourTitle: 'Snelle rondleiding door Al-Zahid Mushaf',
  tourStepCounter: 'Stap',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Welkom',
      title: 'Al-Zahid Mushaf op volledig scherm',
      desc: 'Lees de Heilige Koran in authentiek Uthmani-schrift met realistisch 3D-bladeren of studiemodus.',
      gestureHint: 'Veeg links of rechts om te bladeren',
    },
    {
      id: 'double-tap',
      badge: 'Recitatie',
      title: 'Dubbeltik op een vers om te luisteren',
      desc: 'Dubbeltik op een vers voor directe recitatie met woordmarkering, automatisch bladeren en 30 reciteurs.',
      gestureHint: 'Dubbeltik = Recitatie starten',
    },
    {
      id: 'long-press',
      badge: 'Tafsir & Grammatica',
      title: 'Lang indrukken voor Tafsir, Asbab al-Nuzul & Grammatica',
      desc: 'Houd een vers ingedrukt voor vertaalde Tafsir met audio, openbaringsredenen en woorduitleg.',
      gestureHint: 'Lang indrukken = Versmenu & Audio-Tafsir',
    },
    {
      id: 'autoscroll',
      badge: 'Auto-scroll',
      title: 'Automatisch scrollen (4 rustige snelheden)',
      desc: 'Tik onderaan op ↓ voor 1x tot 4x; aan het einde van de pagina wordt automatisch omgeslagen.',
      gestureHint: 'Knop ↓ = 1x Rustig · 2x · 3x · 4x',
    },
    {
      id: 'studio',
      badge: 'Studio',
      title: 'Vers Studio om te ontwerpen en delen',
      desc: 'Tik op 🎬 om HD-afbeeldingen of gereciteerde video’s te maken en delen.',
      gestureHint: 'Icoon 🎬 = Afbeeldingen en video’s',
    },
    {
      id: 'settings',
      badge: 'Instellingen & Reciteurs',
      title: 'Thema’s, lettertypen, reciteurs en offline',
      desc: 'Pas thema’s, kaders en lettertypen aan, kies uit 30 reciteurs en beheer offline downloads.',
      gestureHint: 'Je kunt deze rondleiding altijd bovenaan heropenen',
    },
  ],
});

const TR = makeLocaleStrings({
  appTitle: 'El-Zahid Kolay Mushaf',
  backToEncyclopedia: 'Ansiklopediye Dön',
  showTour: 'Rehber Turunu Göster',
  tourBannerText: 'Mushaf özelliklerini görmek için kısa bir tur ister misiniz?',
  offlineBanner: 'Çevrimdışı Mod · Yerel bellekten gösteriliyor',
  loadingPage: 'Sayfa yükleniyor',
  retry: 'Tekrar dene',
  close: 'Kapat',
  next: 'İleri',
  prev: 'Geri',
  skip: 'Atla',
  startReading: 'Okumaya Başla',
  surahPrefix: 'Sure',
  juzPrefix: 'Cüz',
  pageLabel: 'Sayfa',
  ayahLabel: 'Ayet',
  ayahsCount: 'Ayet',
  makki: 'Mekkî',
  madani: 'Medenî',
  popoverPlay: 'Tilaveti Dinle',
  popoverTafsir: 'Tefsir, Nüzul Sebepleri ve İrab',
  popoverImlaei: 'Sade Yazım',
  popoverWordInspector: 'Kelime Anlamı ve Geçtiği Yerler',
  popoverMutashabihat: 'Benzer Ayetler',
  popoverStudio: 'Ayet Tasarla ve Paylaş (Stüdyo)',
  popoverBookmarkAdd: 'Yer İşareti Ekle',
  popoverBookmarkRemove: 'Yer İşaretini Kaldır',
  popoverCopy: 'Ayeti Kopyala',
  popoverCopied: 'Kopyalandı',
  tafsirTitle: 'Tefsir ve Açıklama',
  tafsirQurtubiAsbab: 'Nüzul Sebepleri & Kurtubî',
  tafsirIrab: 'İrab ve Dilbilgisi',
  tafsirLoading: 'Tefsir yükleniyor...',
  tafsirTranslating: 'Çeviri hazırlanıyor...',
  tafsirShare: 'Tefsiri Paylaş',
  tafsirListen: 'Tefsiri Dinle',
  tafsirStopListen: 'Sesi Durdur',
  tafsirTranslationHeader: 'Ayet Meali',
  settingsTitle: 'Ayarlar, Temalar ve Kariler',
  settingsTabAppearance: 'Görünüm',
  settingsTabReciters: 'Kariler',
  settingsTabOffline: 'Çevrimdışı',
  autoScrollTitle: 'Akıcı Otomatik Kaydırma',
  autoScrollOff: 'Kapalı',
  autoScroll1: '1x Yavaş',
  autoScroll2: '2x Rahat',
  autoScroll3: '3x Orta',
  autoScroll4: '4x Hızlı',
  studioTitle: 'El-Zahid Ayet Stüdyosu',
  studioTabImage: 'Görsel Kart',
  studioTabVideo: 'Sesli Video',
  tourTitle: 'El-Zahid Mushaf Hızlı Turu',
  tourStepCounter: 'Adım',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Hoş Geldiniz',
      title: 'Tam Ekran El-Zahid Mushafı',
      desc: 'Kur’an-ı Kerim’i gerçekçi 3D sayfa çevirme veya çalışma moduyla özgün Osmanî hattında okuyun.',
      gestureHint: 'Sayfa çevirmek için sağa veya sola kaydırın',
    },
    {
      id: 'double-tap',
      badge: 'Tilavet',
      title: 'Dinlemek İçin Ayete Çift Dokunun',
      desc: 'Herhangi bir ayete çift dokunarak kelime vurgulu, otomatik sayfa çevirmeli ve 30 karili tilaveti başlatın.',
      gestureHint: 'Çift dokunma = Tilaveti hemen başlatır',
    },
    {
      id: 'long-press',
      badge: 'Tefsir & İrab',
      title: 'Tefsir, Nüzul Sebepleri ve İrab İçin Uzun Basın',
      desc: 'Bir ayete uzun basarak Türkçe tefsir, sesli tefsir dinleme, nüzul sebepleri ve kelime analizine ulaşın.',
      gestureHint: 'Uzun basma = Ayet menüsü ve Sesli Tefsir',
    },
    {
      id: 'autoscroll',
      badge: 'Otomatik Kaydırma',
      title: '4 Kademeli Yavaş Otomatik Kaydırma',
      desc: 'Alttaki ↓ düğmesine basarak 1x–4x arası hız seçin; sayfa bitince otomatik olarak sonraki sayfaya geçer.',
      gestureHint: '↓ Düğmesi = 1x Yavaş · 2x · 3x · 4x',
    },
    {
      id: 'studio',
      badge: 'Stüdyo',
      title: 'Ayet Tasarım ve Paylaşım Stüdyosu',
      desc: '🎬 simgesine dokunarak HD ayet kartları veya tilavetli kısa videolar oluşturun.',
      gestureHint: '🎬 Simgesi = Ayet kartları ve videolar',
    },
    {
      id: 'settings',
      badge: 'Ayarlar ve Kurrâlar',
      title: 'Temalar, Yazı Tipleri, Kurrâlar ve Çevrimdışı',
      desc: 'Sayfa temalarını, çerçeveleri ve yazı tiplerini özelleştirin, 30 kurrâ arasından seçim yapın ve çevrimdışı indirmeleri yönetin.',
      gestureHint: 'Bu turu istediğiniz zaman üst kısımdan tekrar açabilirsiniz',
    },
  ],
});

const ID = makeLocaleStrings({
  appTitle: 'Mushaf Al-Zahid Mudah',
  backToEncyclopedia: 'Kembali ke Ensiklopedia',
  showTour: 'Tampilkan Tur Panduan',
  tourBannerText: 'Ingin tur singkat mengenal fitur-fitur Mushaf?',
  offlineBanner: 'Mode Offline · Menampilkan dari penyimpanan lokal',
  loadingPage: 'Memuat halaman',
  retry: 'Coba lagi',
  close: 'Tutup',
  next: 'Berikutnya',
  prev: 'Sebelumnya',
  skip: 'Lewati',
  startReading: 'Mulai Membaca',
  surahPrefix: 'Surah',
  juzPrefix: 'Juz',
  pageLabel: 'Halaman',
  ayahLabel: 'Ayat',
  ayahsCount: 'Ayat',
  makki: 'Makkiyah',
  madani: 'Madaniyah',
  popoverPlay: 'Putar Tilawah',
  popoverTafsir: 'Tafsir, Asbabun Nuzul & I’rab',
  popoverImlaei: 'Lihat Tulisan Imlai',
  popoverWordInspector: 'Arti Kata & Kemunculan',
  popoverMutashabihat: 'Ayat Serupa',
  popoverStudio: 'Desain & Bagikan Ayat (Studio)',
  popoverBookmarkAdd: 'Simpan Penanda',
  popoverBookmarkRemove: 'Hapus Penanda',
  popoverCopy: 'Salin Ayat',
  popoverCopied: 'Tersalin',
  tafsirTitle: 'Tafsir & Penjelasan',
  tafsirQurtubiAsbab: 'Asbabun Nuzul & Qurtubi',
  tafsirIrab: 'I’rab & Tata Bahasa',
  tafsirLoading: 'Memuat Tafsir...',
  tafsirTranslating: 'Menyiapkan terjemahan...',
  tafsirShare: 'Bagikan Tafsir',
  tafsirListen: 'Dengarkan Tafsir',
  tafsirStopListen: 'Hentikan Audio',
  tafsirTranslationHeader: 'Terjemahan Ayat',
  settingsTitle: 'Pengaturan, Tema & Qari',
  settingsTabAppearance: 'Tampilan',
  settingsTabReciters: 'Qari',
  settingsTabOffline: 'Offline',
  autoScrollTitle: 'Gulir Otomatis Halus',
  autoScrollOff: 'Mati',
  autoScroll1: '1x Tenang',
  autoScroll2: '2x Santai',
  autoScroll3: '3x Sedang',
  autoScroll4: '4x Cepat',
  studioTitle: 'Studio Ayat Al-Zahid',
  studioTabImage: 'Kartu Gambar',
  studioTabVideo: 'Video Tilawah',
  tourTitle: 'Tur Singkat Mushaf Al-Zahid',
  tourStepCounter: 'Langkah',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Selamat Datang',
      title: 'Mushaf Al-Zahid Layar Penuh',
      desc: 'Baca Al-Qur’an dengan khat Utsmani asli, animasi halaman 3D realistis, atau mode tadabbur.',
      gestureHint: 'Geser kiri atau kanan untuk membalik halaman',
    },
    {
      id: 'double-tap',
      badge: 'Tilawah Cepat',
      title: 'Ketuk Dua Kali Ayat untuk Mendengarkan',
      desc: 'Ketuk dua kali ayat mana saja untuk memutar tilawah dengan sorotan kata dan 30 qari pilihan.',
      gestureHint: 'Ketuk dua kali = Putar tilawah langsung',
    },
    {
      id: 'long-press',
      badge: 'Tafsir & I’rab',
      title: 'Tekan Lama untuk Tafsir, Asbabun Nuzul & I’rab',
      desc: 'Tekan lama ayat untuk membuka tafsir berbahasa Indonesia dengan suara audio, asbabun nuzul, dan arti kata.',
      gestureHint: 'Tekan lama = Menu Ayat & Tafsir Audio',
    },
    {
      id: 'autoscroll',
      badge: 'Gulir Otomatis',
      title: 'Gulir Otomatis Halus (4 Kecepatan)',
      desc: 'Ketuk tombol ↓ di bawah untuk kecepatan 1x–4x; halaman otomatis berpindah saat selesai.',
      gestureHint: 'Tombol ↓ = 1x Tenang · 2x · 3x · 4x',
    },
    {
      id: 'studio',
      badge: 'Studio',
      title: 'Studio Desain & Berbagi Ayat',
      desc: 'Ketuk 🎬 untuk membuat kartu gambar HD atau video tilawah siap dibagikan.',
      gestureHint: 'Ikon 🎬 = Gambar & Video Ayat',
    },
    {
      id: 'settings',
      badge: 'Pengaturan & Qari',
      title: 'Tema, Font, Qari & Mode Offline',
      desc: 'Atur tema kertas, bingkai, dan font, pilih dari 30 qari, serta kelola unduhan offline.',
      gestureHint: 'Anda dapat membuka tur ini lagi kapan saja dari bilah atas',
    },
  ],
});

const IT = makeLocaleStrings({
  appTitle: 'Mushaf Al-Zahid Accessibile',
  backToEncyclopedia: "Torna all'Enciclopedia",
  showTour: 'Mostra visita guidata',
  tourBannerText: 'Vuoi una breve visita guidata delle funzioni del Mushaf?',
  offlineBanner: 'Modalità offline · Visualizzazione dalla memoria locale',
  loadingPage: 'Caricamento pagina',
  retry: 'Riprova',
  close: 'Chiudi',
  next: 'Avanti',
  prev: 'Indietro',
  skip: 'Salta',
  startReading: 'Inizia a leggere',
  surahPrefix: 'Sura',
  juzPrefix: 'Juz',
  pageLabel: 'Pagina',
  ayahLabel: 'Versetto',
  ayahsCount: 'Versetti',
  popoverPlay: 'Ascolta recitazione',
  popoverTafsir: 'Tafsir, Cause di rivelazione e Grammatica',
  popoverImlaei: 'Scrittura semplificata',
  popoverWordInspector: 'Significato della parola e ricorrenze',
  popoverMutashabihat: 'Versetti simili',
  popoverStudio: 'Crea e condividi versetto (Studio)',
  popoverBookmarkAdd: 'Salva segnalibro',
  popoverBookmarkRemove: 'Rimuovi segnalibro',
  popoverCopy: 'Copia versetto',
  popoverCopied: 'Copiato',
  tafsirTitle: 'Tafsir e Spiegazione',
  tafsirQurtubiAsbab: 'Asbab al-Nuzul e Qurtubi',
  tafsirIrab: "Grammatica (I'rab)",
  tafsirLoading: 'Caricamento Tafsir...',
  tafsirTranslating: 'Traduzione in corso...',
  tafsirShare: 'Condividi Tafsir',
  tafsirListen: 'Ascolta il Tafsir',
  tafsirStopListen: 'Ferma audio',
  tafsirTranslationHeader: 'Traduzione del versetto',
  settingsTitle: 'Impostazioni, Temi e Recitatori',
  settingsTabAppearance: 'Aspetto',
  settingsTabReciters: 'Recitatori',
  settingsTabOffline: 'Offline',
  autoScrollTitle: 'Scorrimento automatico fluido',
  autoScrollOff: 'Spento',
  autoScroll1: '1x Calmo',
  autoScroll2: '2x Lento',
  autoScroll3: '3x Medio',
  autoScroll4: '4x Veloce',
  studioTitle: 'Studio Versetti Al-Zahid',
  studioTabImage: 'Immagine',
  studioTabVideo: 'Video recitato',
  tourTitle: 'Breve guida al Mushaf Al-Zahid',
  tourStepCounter: 'Passo',
  tourSteps: [
    {
      id: 'welcome',
      badge: 'Benvenuto',
      title: 'Mushaf Al-Zahid a schermo intero',
      desc: 'Leggi il Sacro Corano in calligrafia Uthmani autentica con sfoglio 3D realistico o modalità studio.',
      gestureHint: 'Scorri a sinistra o a destra per girare pagina',
    },
    {
      id: 'double-tap',
      badge: 'Recitazione',
      title: 'Doppio tocco su un versetto per ascoltare',
      desc: 'Un doppio tocco avvia subito la recitazione con evidenziazione parola per parola e 30 recitatori.',
      gestureHint: 'Doppio tocco = Avvia recitazione',
    },
    {
      id: 'long-press',
      badge: 'Tafsir & Grammatica',
      title: 'Pressione prolungata per Tafsir, Asbab al-Nuzul e Grammatica',
      desc: 'Tieni premuto un versetto per aprire il Tafsir tradotto con lettura vocale, cause di rivelazione e analisi.',
      gestureHint: 'Pressione prolungata = Menu versetto e Tafsir audio',
    },
    {
      id: 'autoscroll',
      badge: 'Scorrimento',
      title: 'Scorrimento automatico (4 velocità)',
      desc: 'Tocca ↓ in basso per scegliere da 1x a 4x; a fine pagina gira automaticamente alla successiva.',
      gestureHint: 'Tasto ↓ = 1x Calmo · 2x · 3x · 4x',
    },
    {
      id: 'studio',
      badge: 'Studio',
      title: 'Studio per creare e condividere versetti',
      desc: 'Tocca 🎬 per creare schede immagine HD o brevi video recitati pronti da condividere.',
      gestureHint: 'Icona 🎬 = Immagini e video di versetti',
    },
    {
      id: 'settings',
      badge: 'Impostazioni e Recitatori',
      title: 'Temi, caratteri, recitatori e offline',
      desc: 'Personalizza temi, cornici e caratteri, scegli tra 30 recitatori e gestisci i download offline.',
      gestureHint: 'Puoi riaprire questa guida in qualsiasi momento in alto',
    },
  ],
});

export const MUSHAF_STRINGS: Record<AppLocale, MushafStrings> = {
  ar: AR,
  en: EN,
  es: ES,
  fr: FR,
  nl: NL,
  de: DE,
  tr: TR,
  id: ID,
  it: IT,
};

export function getMushafStrings(locale: AppLocale): MushafStrings {
  return MUSHAF_STRINGS[locale] || EN;
}

export function useMushafI18n() {
  const { locale } = useApp();
  const isAr = locale === 'ar';
  const t = getMushafStrings(locale);
  const formatNum = (num: number | string) => {
    if (!isAr) return String(num);
    if (typeof num === 'number') return toArabicIndicDigits(num);
    return num.replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  };
  return {
    locale,
    isAr,
    isRtl: isAr,
    dir: (isAr ? 'rtl' : 'ltr') as 'rtl' | 'ltr',
    t,
    formatNum,
  };
}
