import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildAbsoluteShareUrl, buildCleanPath } from '../lib/cleanRoutes';
import {
  copyPlainText,
  openQuickShareSheet,
} from '../components/common/QuickShareControls';
import type { AppRoute } from '../types/zahed';

type CardFormat = 'square' | 'portrait';
type CardThemeId = 'petrol' | 'parchment' | 'midnight';
type StudioTab = 'single' | 'weekly';

interface PromoSectionPreset {
  id: string;
  labelAr: string;
  labelEn: string;
  kickerAr: string;
  kickerEn: string;
  headlineAr: string;
  headlineEn: string;
  bodyAr: string;
  bodyEn: string;
  ctaAr: string;
  ctaEn: string;
  route: AppRoute;
}

interface WeeklyPromoDayItem {
  id: string;
  dayAr: string;
  dayEn: string;
  themeAr: string;
  themeEn: string;
  kickerAr: string;
  kickerEn: string;
  headlineAr: string;
  headlineEn: string;
  postAr: string;
  postEn: string;
  ctaAr: string;
  ctaEn: string;
  cardTheme: CardThemeId;
  route: AppRoute;
}

const PROMO_PRESETS: PromoSectionPreset[] = [
  {
    id: 'quran',
    labelAr: 'المصحف الشريف',
    labelEn: 'Holy Mushaf',
    kickerAr: 'موسوعة القرآن الكريم · الزاهد',
    kickerEn: 'Al-Zahid · Holy Quran',
    headlineAr: 'اقرأ واستمع وتدبّر كتاب الله بصفاء',
    headlineEn: 'Read, Listen & Reflect Upon the Holy Quran',
    bodyAr: 'المصحف بالرسم العثماني مع التفسير الميسّر، خواطر الشعراوي، خطة الختمة، والتحميل أوفلاين.',
    bodyEn: 'Uthmani Mushaf script with verified Tafsir, Khatmah planner, and offline listening.',
    ctaAr: 'افتح المصحف مباشرة',
    ctaEn: 'Open the Mushaf Directly',
    route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
  },
  {
    id: 'group_khatmah',
    labelAr: 'الختمة الجماعية بالرابط',
    labelEn: 'Group Khatmah by Link',
    kickerAr: 'موسوعة القرآن الكريم · تحديث لحظي',
    kickerEn: 'Al-Zahid · Live 30-Juz Group Khatmah',
    headlineAr: 'اجمع أهلك وأصدقاءك على ختمة قرآن برابط واحد',
    headlineEn: 'Complete the Quran Together With One Live Link',
    bodyAr: 'أنشئ ختمة لأسرتك أو صدقة جارية وشارك الرابط على واتساب ليحجز كل مشارك جزءه ويدخل المصحف مباشرة.',
    bodyEn: 'Create a 30-Juz Group Khatmah with an optional dedication and sync Juz claims live.',
    ctaAr: 'أنشئ ختمتك الجماعية الآن',
    ctaEn: 'Create Your Group Khatmah',
    route: { view: 'group_khatmah' },
  },
  {
    id: 'inheritance',
    labelAr: 'حاسبة المواريث',
    labelEn: 'Inheritance Calculator',
    kickerAr: 'الفقه والشريعة · أداة شرعية دقيقة',
    kickerEn: 'Al-Zahid · Islamic Inheritance',
    headlineAr: 'احسب المواريث الشرعية بدقة وشرح واضح',
    headlineEn: 'Calculate Islamic Inheritance with Clarity',
    bodyAr: 'حساب فوري للأنصبة والتركة وفق الضوابط الشرعية المعتمدة مع بيان دليل كل وارث وحالات الحجب والعول.',
    bodyEn: 'Accurate Shariah inheritance calculation with clear heir shares and scholarly explanation.',
    ctaAr: 'جرّب حاسبة المواريث مجاناً',
    ctaEn: 'Try the Calculator Free',
    route: { view: 'inheritance' },
  },
  {
    id: 'zakah',
    labelAr: 'حاسبة الزكاة',
    labelEn: 'Zakah Calculator',
    kickerAr: 'الفقه والشريعة · حساب النصاب',
    kickerEn: 'Al-Zahid · Zakah Calculator',
    headlineAr: 'احسب زكاة مالك والذهب والمدخرات في ثوانٍ',
    headlineEn: 'Calculate Your Zakah Accurately in Seconds',
    bodyAr: 'حاسبة ميسّرة لنصاب الذهب والفضة والأموال والأسهم والزروع مع إرشاد فقهي مبسّط.',
    bodyEn: 'Simple Nisab & Zakah calculator for savings, gold, stocks, and business assets.',
    ctaAr: 'احسب زكاتك الآن',
    ctaEn: 'Calculate Your Zakah Now',
    route: { view: 'zakah' },
  },
  {
    id: 'radio',
    labelAr: 'الراديو الإسلامي المباشر',
    labelEn: 'Live Islamic Radio',
    kickerAr: 'بث مباشر متواصل · +١٥٣ محطة موثّقة',
    kickerEn: 'Al-Zahid · 153+ Verified Live Stations',
    headlineAr: 'إذاعة القرآن الكريم وأجمل الإذاعات الإسلامية',
    headlineEn: 'Live Quran & Islamic Radio Worldwide',
    bodyAr: 'استمع لأكثر من ١٥٣ إذاعة موثّقة من مصر ومكة والمدينة مع إمكانية تسجيل المقاطع والتفريغ النصي المباشر.',
    bodyEn: '153+ verified live Quran stations with instant audio recording and live transcription.',
    ctaAr: 'استمع للبث المباشر الآن',
    ctaEn: 'Listen Live Now',
    route: { view: 'radio' },
  },
  {
    id: 'memorization',
    labelAr: 'مدرّب الحفظ والتسميع',
    labelEn: 'Quran Memorization Trainer',
    kickerAr: 'موسوعة القرآن الكريم · تسميع ذكي ومجاني',
    kickerEn: 'Al-Zahid · Hifz & Recitation Trainer',
    headlineAr: 'احفظ القرآن وسمّع بصوتك مجاناً وبدقة فورية',
    headlineEn: 'Memorize & Test Your Recitation Free',
    bodyAr: 'تكرار الآيات، إخفاء الكلمات التدريجي، التسميع الصوتي المباشر، وجدول المراجعة المتباعدة.',
    bodyEn: 'Verse repeat loops, progressive word-hide, live voice check, and spaced repetition.',
    ctaAr: 'ابدأ التسميع الآن',
    ctaEn: 'Start Practicing Now',
    route: { view: 'memorization' },
  },
  {
    id: 'yalla',
    labelAr: 'براعم الزاهد — يلا نلعب',
    labelEn: 'Al-Zahid Buds — Let’s Play',
    kickerAr: 'عالم آمن وهادف لأطفالنا',
    kickerEn: 'Al-Zahid Buds · Safe Islamic Games',
    headlineAr: 'ألعاب إسلامية تفاعلية تعلّم طفلك بحب',
    headlineEn: 'Joyful Islamic Learning Games for Kids',
    bodyAr: 'مراحل متدرّجة، ١٠ مستويات وأوسمة إنجاز، ربط بسور الحفظ، وقصص الأنبياء مع شهادة بطل للأطفال.',
    bodyEn: 'Progressive stages, 10 XP levels, badges, Prophet stories, and a printable Kid Hero Certificate.',
    ctaAr: 'افتح عالم براعم الزاهد',
    ctaEn: 'Open Al-Zahid Buds',
    route: { view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' },
  },
  {
    id: 'scholars',
    labelAr: 'مكتبة كبار العلماء',
    labelEn: 'Grand Scholars Library',
    kickerAr: '١٣ موسوعة علمية · منهج الأزهر الوسطي',
    kickerEn: 'Al-Zahid · 13 Grand Scholars Encyclopedias',
    headlineAr: 'كنوز كبار علماء الأزهر والأمة في مكان واحد',
    headlineEn: 'Treasures of 13 Grand Islamic Scholars',
    bodyAr: 'الشعراوي، مصطفى محمود، الإمام الطيب، النووي، الغزالي، شلتوت، وسيد سابق مع أداة المقارنة العلمية.',
    bodyEn: 'Explore Al-Shaarawi, Mustafa Mahmoud, Al-Tayeb, An-Nawawi, Al-Ghazali, and side-by-side comparison.',
    ctaAr: 'تصفّح مكتبة كبار العلماء',
    ctaEn: 'Explore the Scholars Library',
    route: { view: 'encyclopedia', slug: 'library' },
  },
  {
    id: 'companion',
    labelAr: 'رفيق الصباح والنوم',
    labelEn: 'Morning & Sleep Companion',
    kickerAr: 'أذكار وسكينة بضغطة واحدة',
    kickerEn: 'Al-Zahid · Daily Serenity',
    headlineAr: 'أذكار الصباح والنوم مع سورة الملك ويس',
    headlineEn: 'Morning & Sleep Adhkar with Smart Sleep Timer',
    bodyAr: 'تجميعة هادئة للأذكار المأثورة مع تلاوة خاشعة ومؤقّت نوم ذكي يغلق الصوت تلقائياً برفق.',
    bodyEn: 'Essential authentic Adhkar paired with soothing Quran recitation and a gentle fade-out timer.',
    ctaAr: 'افتح رفيق الصباح والنوم',
    ctaEn: 'Open Companion Mode',
    route: { view: 'companion' },
  },
  {
    id: 'family',
    labelAr: 'تحدّي الأسرة الأسبوعي',
    labelEn: 'Weekly Family Challenge',
    kickerAr: 'حلقة الأسرة والقرآن',
    kickerEn: 'Al-Zahid · Family Circle',
    headlineAr: 'اجمع أسرتك كل أسبوع على مسابقة وورد قرآني',
    headlineEn: 'Bring Your Family Together Every Week',
    bodyAr: 'مسابقة عائلية موثّقة، ورد أسبوعي مشترك، وشهادة تقدير أنيقة باسم الأسرة جاهزة للمشاركة.',
    bodyEn: 'Verified weekly family quiz, shared worship goals, and a downloadable Family Certificate.',
    ctaAr: 'ابدأ تحدّي أسرتك اليوم',
    ctaEn: 'Start Your Family Challenge',
    route: { view: 'family_challenge' },
  },
  {
    id: 'home',
    labelAr: 'منصة الزاهد الشاملة',
    labelEn: 'Al-Zahid Complete Platform',
    kickerAr: 'موسوعة إسلامية متكاملة بـ ٩ لغات · مجانية بالكامل',
    kickerEn: 'Complete Islamic Platform · 9 Languages · Free',
    headlineAr: 'الزاهد — موسوعة المعرفة الإسلامية المتكاملة',
    headlineEn: 'Al-Zahid — The Complete Islamic Knowledge Platform',
    bodyAr: 'القرآن الكريم، الختمة الجماعية، السنة، الفقه والمواريث والزكاة، الراديو الإسلامي، براعم الزاهد، ومكتبة كبار العلماء.',
    bodyEn: 'Quran, Group Khatmah, Hadith, Fiqh, Inheritance & Zakah calculators, Live Radio, Buds, and Grand Scholars.',
    ctaAr: 'اكتشف منصة الزاهد الآن',
    ctaEn: 'Explore Al-Zahid Now',
    route: { view: 'home' },
  },
];

const WEEKLY_FAITH_BUNDLE: WeeklyPromoDayItem[] = [
  {
    id: 'sat-khatmah',
    dayAr: 'اليوم ١ · السبت',
    dayEn: 'Day 1 · Saturday',
    themeAr: 'بداية الأسبوع مع القرآن والختمة الجماعية',
    themeEn: 'Start the Week with Quran & Group Khatmah',
    kickerAr: 'باقة الأسبوع الإيماني · السبت',
    kickerEn: 'Weekly Faith Plan · Saturday',
    headlineAr: 'ابدأ أسبوعك بختمة جماعية مع أهلك برابط واحد',
    headlineEn: 'Start Your Week With a Family Group Khatmah',
    postAr:
      '📖 ابدأ أسبوعك ببركة كتاب الله!\nفي «الزاهد» يمكنك الآن إنشاء ختمة جماعية للقرآن الكريم (لأسرتك أو أصدقائك أو صدقة جارية عن روح غالٍ) ومشاركة الرابط على واتساب، ليحجز كل فرد جزءه باسمه ويدخل للمصحف مباشرة مع تحديث لحظي لنسبة الإنجاز (٣٠/٣٠ جزءاً).\n\nمجاني تماماً وبدون إعلانات!',
    postEn:
      '📖 Start your week with the blessing of the Quran! Create a live 30-Juz Group Khatmah on Al-Zahid and share one link with family & friends to reserve and complete Juz together in real time.',
    ctaAr: 'أنشئ ختمة جماعية الآن',
    ctaEn: 'Start a Group Khatmah',
    cardTheme: 'petrol',
    route: { view: 'group_khatmah' },
  },
  {
    id: 'sun-inheritance',
    dayAr: 'اليوم ٢ · الأحد',
    dayEn: 'Day 2 · Sunday',
    themeAr: 'علم الفرائض وحاسبة المواريث الشرعية',
    themeEn: 'Shariah Inheritance Calculator',
    kickerAr: 'باقة الأسبوع الإيماني · الأحد',
    kickerEn: 'Weekly Faith Plan · Sunday',
    headlineAr: 'احسب المواريث الشرعية بدقة وشرح فقهي واضح',
    headlineEn: 'Calculate Islamic Inheritance with Scholarly Clarity',
    postAr:
      '⚖️ هل تحتاج لمعرفة الأنصبة الشرعية للورثة بدقة واطمئنان؟\nجرّب «حاسبة المواريث الشرعية» في موسوعة الزاهد — تحسب الفروض والتعصيب وحالات الحجب والعول والرد والمسألة العمرية في ثوانٍ، مع شرح واضح لدليل كل وارث.\n\nشاركها لتعمّ الفائدة والوعي الشرعي!',
    postEn:
      '⚖️ Calculate exact Quranic inheritance shares including Hijab, Awl, and Radd in seconds with clear scholarly explanations on Al-Zahid.',
    ctaAr: 'افتح حاسبة المواريث مباشرة',
    ctaEn: 'Open Inheritance Calculator',
    cardTheme: 'parchment',
    route: { view: 'inheritance' },
  },
  {
    id: 'mon-radio',
    dayAr: 'اليوم ٣ · الاثنين',
    dayEn: 'Day 3 · Monday',
    themeAr: 'الراديو الإسلامي المباشر (+١٥٣ محطة)',
    themeEn: 'Live Islamic Radio (153+ Stations)',
    kickerAr: 'باقة الأسبوع الإيماني · الاثنين',
    kickerEn: 'Weekly Faith Plan · Monday',
    headlineAr: 'إذاعة القرآن الكريم وأكثر من ١٥٣ إذاعة إسلامية حية',
    headlineEn: '153+ Verified Live Islamic Radio Stations',
    postAr:
      '📻 عطّر بيتك وسيارتك ويومك بالقرآن الكريم!\nاستمع مجاناً لأكثر من ١٥٣ إذاعة إسلامية موثّقة من مصر ومكة والمدينة والعالم الإسلامي عبر «الراديو الإسلامي» في الزاهد — مع ميزة التسجيل الصوتي المباشر للمقاطع والتفريغ النصي الفوري ومؤقت النوم.',
    postEn:
      '📻 Listen live to 153+ verified Quran and Islamic radio stations from Cairo, Makkah, and Madinah — complete with instant recording and sleep timer.',
    ctaAr: 'شغّل البث المباشر الآن',
    ctaEn: 'Listen Live Now',
    cardTheme: 'midnight',
    route: { view: 'radio' },
  },
  {
    id: 'tue-buds',
    dayAr: 'اليوم ٤ · الثلاثاء',
    dayEn: 'Day 4 · Tuesday',
    themeAr: 'براعم الزاهد — «يلا نلعب» وتربية الأبناء',
    themeEn: 'Al-Zahid Buds — Safe Islamic Kids Games',
    kickerAr: 'باقة الأسبوع الإيماني · الثلاثاء',
    kickerEn: 'Weekly Faith Plan · Tuesday',
    headlineAr: 'عالم ألعاب إسلامي آمن وممتع لأطفالك بدون إعلانات',
    headlineEn: 'Safe, Ad-Free Islamic Learning Games for Kids',
    postAr:
      '🌟 بديل تربوي آمن وممتع لأطفالنا!\nفي «براعم الزاهد — يلا نلعب» يجمع طفلك النقاط والأوسمة عبر مراحل متدرّجة وألعاب إسلامية هادفة مرتبطة بسور الحفظ وقصص الأنبياء، بالإضافة إلى «الإذاعة المدرسية» الكاملة وشهادة بطل قابلة للطباعة باسم طفلك!',
    postEn:
      '🌟 Give your children a joyful, ad-free Islamic playground with progressive levels, Prophet stories, Quran memory games, and a printable Kid Hero Certificate.',
    ctaAr: 'افتح عالم براعم الزاهد',
    ctaEn: 'Open Al-Zahid Buds',
    cardTheme: 'petrol',
    route: { view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' },
  },
  {
    id: 'wed-scholars',
    dayAr: 'اليوم ٥ · الأربعاء',
    dayEn: 'Day 5 · Wednesday',
    themeAr: 'مكتبة كبار العلماء (١٣ موسوعة + المقارنة المنهجية)',
    themeEn: '13 Grand Scholars & Side-by-Side Comparison',
    kickerAr: 'باقة الأسبوع الإيماني · الأربعاء',
    kickerEn: 'Weekly Faith Plan · Wednesday',
    headlineAr: 'كنوز ١٣ عالماً من كبار علماء الأزهر والأمة في مكان واحد',
    headlineEn: 'Explore & Compare 13 Grand Islamic Scholars',
    postAr:
      '📚 رحلة علمية رصينة بروح الأزهر الوسطي!\nتصفّح موسوعات ١٣ عالماً جليلاً (الشعراوي، مصطفى محمود، الإمام أحمد الطيب، الغزالي، النووي، شلتوت، سيد سابق وغيرهم) مع أداة «المقارنة المنهجية بين العلماء» وبطاقات الاقتباس الموثّقة.',
    postEn:
      '📚 Study 13 Grand Scholars (Al-Shaarawi, Mustafa Mahmoud, Al-Tayeb, Al-Ghazali, An-Nawawi & more) with side-by-side methodology comparison on Al-Zahid.',
    ctaAr: 'قارن وتصفّح كبار العلماء',
    ctaEn: 'Compare Grand Scholars',
    cardTheme: 'parchment',
    route: { view: 'encyclopedia', slug: 'library', branchId: 'compare' },
  },
  {
    id: 'thu-zakah',
    dayAr: 'اليوم ٦ · الخميس',
    dayEn: 'Day 6 · Thursday',
    themeAr: 'حاسبة الزكاة الشرعية حسب نصاب بلدك',
    themeEn: 'Localized Zakah Calculator',
    kickerAr: 'باقة الأسبوع الإيماني · الخميس',
    kickerEn: 'Weekly Faith Plan · Thursday',
    headlineAr: 'احسب زكاة مالك والذهب والمدخرات وفق نصاب بلدك',
    headlineEn: 'Calculate Cash, Gold & Savings Zakah in Seconds',
    postAr:
      '🪙 «خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا»\nاحسب زكاة المال والذهب والمدخرات وعروض التجارة بسهولة ودقة حسب عملة ونصاب بلدك والجهة الإفتائية المعتمدة عبر «حاسبة الزكاة» المجانية في موسوعة الزاهد.',
    postEn:
      '🪙 Calculate your exact Zakah on cash, gold, savings, and business assets synced to your country’s Nisab standard in seconds.',
    ctaAr: 'احسب زكاتك الآن',
    ctaEn: 'Calculate Zakah Now',
    cardTheme: 'petrol',
    route: { view: 'zakah' },
  },
  {
    id: 'fri-companion',
    dayAr: 'اليوم ٧ · الجمعة',
    dayEn: 'Day 7 · Friday',
    themeAr: 'سورة الكهف + رفيق الصباح والنوم + تحدّي الأسرة',
    themeEn: 'Friday Serenity, Adhkar & Family Circle',
    kickerAr: 'باقة الأسبوع الإيماني · الجمعة المباركة',
    kickerEn: 'Weekly Faith Plan · Blessed Friday',
    headlineAr: 'جمعة مباركة — أذكار وسكينة وتحدّي الأسرة الأسبوعي',
    headlineEn: 'Blessed Friday — Adhkar, Recitation & Family Quiz',
    postAr:
      '🕌 جمعة مباركة عامرة بذكر الله والصلاة على النبي ﷺ!\nلا تنسَ ورد سورة الكهف، واستمتع بسكينة «رفيق الصباح والنوم» مع الأذكار وتلاوة سورة الملك ومؤقّت النوم الذكي، واجمع أسرتك مساءً على «تحدّي الأسرة الأسبوعي» بشهادة تقدير باسم عائلتك!',
    postEn:
      '🕌 Blessed Friday! Pair authentic Morning & Sleep Adhkar with soothing Quran recitation and a gentle fade-out timer, then gather your family for the Weekly Family Challenge.',
    ctaAr: 'افتح رفيق الصباح والنوم',
    ctaEn: 'Open Morning & Sleep Companion',
    cardTheme: 'midnight',
    route: { view: 'companion' },
  },
];

const CARD_THEMES: Record<
  CardThemeId,
  {
    labelAr: string;
    labelEn: string;
    bgTop: string;
    bgBottom: string;
    border: string;
    accent: string;
    title: string;
    body: string;
    muted: string;
    ctaBg: string;
    ctaText: string;
  }
> = {
  petrol: {
    labelAr: 'بترولي وذهبي',
    labelEn: 'Petrol & Gold',
    bgTop: '#0d2f3b',
    bgBottom: '#082029',
    border: '#c7a45c',
    accent: '#dfc180',
    title: '#fbf8f1',
    body: '#d8e3e6',
    muted: '#9ab4bc',
    ctaBg: '#c7a45c',
    ctaText: '#091f28',
  },
  parchment: {
    labelAr: 'ورقي دافئ',
    labelEn: 'Archival Cream',
    bgTop: '#f8f4ec',
    bgBottom: '#efe8da',
    border: '#b58f47',
    accent: '#8f6c28',
    title: '#0d2f3b',
    body: '#37474d',
    muted: '#64747a',
    ctaBg: '#0d2f3b',
    ctaText: '#fbf8f1',
  },
  midnight: {
    labelAr: 'ليلي هادئ',
    labelEn: 'Midnight Slate',
    bgTop: '#141d24',
    bgBottom: '#0b1116',
    border: '#b89650',
    accent: '#d8b770',
    title: '#f5f4ef',
    body: '#cbd5dc',
    muted: '#8b9ba6',
    ctaBg: '#d8b770',
    ctaText: '#0d151b',
  },
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let line = words[0];
  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${line} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      lines.push(line);
      line = words[i];
    }
  }
  lines.push(line);
  return lines;
}

function drawPromoCanvas(
  canvas: HTMLCanvasElement,
  opts: {
    format: CardFormat;
    themeId: CardThemeId;
    isAr: boolean;
    kicker: string;
    headline: string;
    body: string;
    cta: string;
    cleanPath: string;
  }
) {
  const W = 1080;
  const H = opts.format === 'square' ? 1080 : 1350;
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const th = CARD_THEMES[opts.themeId];

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, th.bgTop);
  grad.addColorStop(1, th.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = th.border;
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, W - 84, H - 84);
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(58, 58, W - 116, H - 116);
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.fillStyle = th.accent;
  ctx.font = '700 34px "Amiri", "IBM Plex Sans Arabic", serif';
  ctx.fillText(opts.isAr ? 'الزاهد · Al-Zahid' : 'Al-Zahid · الزاهد', W / 2, 134);

  ctx.strokeStyle = th.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 110, 162);
  ctx.lineTo(W / 2 + 110, 162);
  ctx.stroke();

  ctx.fillStyle = th.muted;
  ctx.font = '600 28px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.kicker, W / 2, opts.format === 'square' ? 245 : 295);

  ctx.fillStyle = th.title;
  ctx.font = '700 66px "Amiri", "IBM Plex Sans Arabic", serif';
  const headlineLines = wrapCanvasText(ctx, opts.headline, W - 180);
  let y = opts.format === 'square' ? 355 : 430;
  for (const line of headlineLines.slice(0, 3)) {
    ctx.fillText(line, W / 2, y);
    y += 88;
  }

  ctx.fillStyle = th.body;
  ctx.font = '500 34px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif';
  const bodyLines = wrapCanvasText(ctx, opts.body.replace(/\n+/g, ' '), W - 200);
  y += 28;
  for (const line of bodyLines.slice(0, 4)) {
    ctx.fillText(line, W / 2, y);
    y += 54;
  }

  const btnW = 540;
  const btnH = 84;
  const btnX = (W - btnW) / 2;
  const btnY = H - (opts.format === 'square' ? 255 : 295);
  ctx.fillStyle = th.ctaBg;
  ctx.beginPath();
  ctx.roundRect(btnX, btnY, btnW, btnH, 16);
  ctx.fill();

  ctx.fillStyle = th.ctaText;
  ctx.font = '700 32px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.cta, W / 2, btnY + 53);

  ctx.fillStyle = th.muted;
  ctx.font = '600 26px "Plus Jakarta Sans", monospace';
  ctx.fillText(
    opts.cleanPath === '/' ? 'al-zahid' : `al-zahid${opts.cleanPath}`,
    W / 2,
    H - 110
  );
}

export const PromoCardsPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [activeTab, setActiveTab] = useState<StudioTab>('single');
  const [presetId, setPresetId] = useState<string>(PROMO_PRESETS[0].id);
  const [format, setFormat] = useState<CardFormat>('square');
  const [themeId, setThemeId] = useState<CardThemeId>('petrol');
  const [customHeadline, setCustomHeadline] = useState<string>('');
  const [customBody, setCustomBody] = useState<string>('');
  const [copiedPost, setCopiedPost] = useState(false);
  const [copiedDayId, setCopiedDayId] = useState<string | null>(null);
  const [copiedFullWeek, setCopiedFullWeek] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const preset = useMemo(
    () => PROMO_PRESETS.find((p) => p.id === presetId) || PROMO_PRESETS[0],
    [presetId]
  );

  const effectiveHeadline = customHeadline.trim() || (isAr ? preset.headlineAr : preset.headlineEn);
  const effectiveBody = customBody.trim() || (isAr ? preset.bodyAr : preset.bodyEn);
  const effectiveKicker = isAr ? preset.kickerAr : preset.kickerEn;
  const effectiveCta = isAr ? preset.ctaAr : preset.ctaEn;
  const cleanPath = buildCleanPath(preset.route);
  const fullUrl = buildAbsoluteShareUrl(preset.route);

  useEffect(() => {
    if (activeTab !== 'single' || !canvasRef.current) return;
    drawPromoCanvas(canvasRef.current, {
      format,
      themeId,
      isAr,
      kicker: effectiveKicker,
      headline: effectiveHeadline,
      body: effectiveBody,
      cta: effectiveCta,
      cleanPath,
    });
  }, [activeTab, format, themeId, isAr, effectiveKicker, effectiveHeadline, effectiveBody, effectiveCta, cleanPath]);

  const handleSelectPreset = (id: string) => {
    setPresetId(id);
    setCustomHeadline('');
    setCustomBody('');
  };

  const handleDownloadPng = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `al-zahid-${preset.id}-${format}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  const handleCopyPostText = async () => {
    const postText = [
      effectiveHeadline,
      '',
      effectiveBody,
      '',
      `${effectiveCta}:`,
      fullUrl,
    ].join('\n');

    const ok = await copyPlainText(postText);
    if (ok) {
      setCopiedPost(true);
      window.setTimeout(() => setCopiedPost(false), 2000);
    }
  };

  const buildDayPostText = (item: WeeklyPromoDayItem) => {
    const url = buildAbsoluteShareUrl(item.route);
    return [
      isAr ? item.postAr : item.postEn,
      '',
      `👇 ${isAr ? item.ctaAr : item.ctaEn}:`,
      url,
      '',
      isAr ? '#الزاهد #موسوعة_الزاهد #الأسبوع_الإيماني' : '#AlZahid #IslamicKnowledge',
    ].join('\n');
  };

  const handleCopyDayPost = async (item: WeeklyPromoDayItem) => {
    const ok = await copyPlainText(buildDayPostText(item));
    if (ok) {
      setCopiedDayId(item.id);
      window.setTimeout(() => setCopiedDayId((cur) => (cur === item.id ? null : cur)), 2000);
    }
  };

  const handleDownloadDayPng = (item: WeeklyPromoDayItem) => {
    const offscreen = document.createElement('canvas');
    drawPromoCanvas(offscreen, {
      format: 'square',
      themeId: item.cardTheme,
      isAr,
      kicker: isAr ? item.kickerAr : item.kickerEn,
      headline: isAr ? item.headlineAr : item.headlineEn,
      body: isAr ? item.postAr : item.postEn,
      cta: isAr ? item.ctaAr : item.ctaEn,
      cleanPath: buildCleanPath(item.route),
    });
    const link = document.createElement('a');
    link.download = `al-zahid-weekly-${item.id}.png`;
    link.href = offscreen.toDataURL('image/png');
    link.click();
  };

  const handleCopyEntireWeekPlan = async () => {
    const header = isAr
      ? '📅 خطة النشر الأسبوعية الجاهزة — «باقة الأسبوع الإيماني» لمنصة الزاهد (٧ منشورات بالروابط المباشرة)\n========================================\n'
      : '📅 Al-Zahid Weekly Faith Promo Bundle (7 Ready-to-Publish Posts)\n========================================\n';

    const sections = WEEKLY_FAITH_BUNDLE.map((item) => {
      const titleLine = `【${isAr ? item.dayAr : item.dayEn} — ${isAr ? item.themeAr : item.themeEn}】`;
      return `${titleLine}\n${buildDayPostText(item)}`;
    });

    const ok = await copyPlainText(`${header}\n${sections.join('\n\n----------------------------------------\n\n')}`);
    if (ok) {
      setCopiedFullWeek(true);
      window.setTimeout(() => setCopiedFullWeek(false), 2600);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-7 pb-10">
      {/* Editorial Header + Mode Switcher */}
      <header className="border-b border-[var(--border-hairline)] pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>{isAr ? 'النشر والتعريف بالمنصة' : 'Social Promotion Studio'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'جاهز لفيسبوك وواتساب' : 'Facebook & WhatsApp Ready'}</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {isAr ? 'بطاقات الدعاية وباقة الأسبوع الإيماني' : 'Promo Cards & Weekly Faith Bundles'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {isAr
              ? 'صمّم بطاقة دعائية لأي قسم بدقة ١٠٨٠ بكسل، أو استخدم باقة «الأسبوع الإيماني» الجاهزة (٧ منشورات يومية بصورها وروابطها المباشرة) لنشر المنصة بانتظام على فيسبوك وواتساب.'
              : 'Generate 1080px social cards for any section or publish the complete 7-day Weekly Faith Promo Bundle with direct links.'}
          </p>
        </div>

        {/* Crisp 2-Tab Switcher */}
        <div className="inline-grid grid-cols-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1 gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('single')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'single'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'بطاقة قسم محدد' : 'Single Card Studio'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('weekly')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'weekly'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <CalendarDays className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'باقة الأسبوع الإيماني (٧ أيام)' : 'Weekly Bundle (7 Days)'}</span>
          </button>
        </div>
      </header>

      {activeTab === 'single' ? (
        /* Balanced 2-Column Editorial Studio */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
            <div className="space-y-2">
              <label
                htmlFor="promo-section-select"
                className="block text-xs font-semibold text-[var(--text-muted)]"
              >
                {isAr ? '١. اختر القسم المراد الترويج له' : '1. Choose Section'}
              </label>
              <select
                id="promo-section-select"
                value={presetId}
                onChange={(e) => handleSelectPreset(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
              >
                {PROMO_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {isAr ? p.labelAr : p.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? '٢. مقاس البطاقة' : '2. Card Size'}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFormat('square')}
                    className={`min-h-[40px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                      format === 'square'
                        ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? 'منشور مربع' : 'Square 1:1'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat('portrait')}
                    className={`min-h-[40px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                      format === 'portrait'
                        ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? 'حالة / عمودي' : 'Portrait 4:5'}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? '٣. الألوان' : '3. Palette'}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(Object.keys(CARD_THEMES) as CardThemeId[]).map((tid) => (
                    <button
                      key={tid}
                      type="button"
                      onClick={() => setThemeId(tid)}
                      className={`min-h-[40px] px-2 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors break-words leading-snug ${
                        themeId === tid
                          ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                          : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {isAr ? CARD_THEMES[tid].labelAr : CARD_THEMES[tid].labelEn}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
              <div className="space-y-1.5">
                <label
                  htmlFor="promo-headline-input"
                  className="block text-xs font-semibold text-[var(--text-muted)]"
                >
                  {isAr ? 'العنوان الرئيسي (يمكنك تعديله)' : 'Headline (editable)'}
                </label>
                <input
                  id="promo-headline-input"
                  type="text"
                  value={customHeadline}
                  onChange={(e) => setCustomHeadline(e.target.value)}
                  placeholder={isAr ? preset.headlineAr : preset.headlineEn}
                  className="w-full min-h-[42px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="promo-body-input"
                  className="block text-xs font-semibold text-[var(--text-muted)]"
                >
                  {isAr ? 'الوصف المختصر (يمكنك تعديله)' : 'Short description (editable)'}
                </label>
                <textarea
                  id="promo-body-input"
                  rows={3}
                  value={customBody}
                  onChange={(e) => setCustomBody(e.target.value)}
                  placeholder={isAr ? preset.bodyAr : preset.bodyEn}
                  className="w-full p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)] resize-none"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-xs">
              <span className="text-[var(--text-muted)] block mb-0.5">
                {isAr ? 'الرابط المباشر المرفق مع البوست:' : 'Direct link attached:'}
              </span>
              <span dir="ltr" className="font-mono text-[var(--accent-primary)] break-all">
                {fullUrl}
              </span>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تحميل الصورة بجودة عالية (PNG)' : 'Download HD Image (PNG)'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyPostText()}
                  className="min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedPost ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>
                    {copiedPost
                      ? isAr
                        ? 'تم نسخ البوست!'
                        : 'Post Copied!'
                      : isAr
                        ? 'نسخ نص البوست والرابط'
                        : 'Copy Post & Link'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openQuickShareSheet({
                      route: preset.route,
                      title: effectiveHeadline,
                      description: effectiveBody,
                    })
                  }
                  className="min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{isAr ? 'مشاركة / تضمين' : 'Share / Embed'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Preview Column */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8">
            <div className="w-full max-w-[480px] rounded-xl overflow-hidden shadow-md border border-[var(--border-hairline)]">
              <canvas
                ref={canvasRef}
                className="w-full h-auto block"
                aria-label={effectiveHeadline}
              />
            </div>
            <p className="mt-4 text-xs text-[var(--text-muted)] text-center">
              {isAr
                ? 'معاينة فورية بدقة ١٠٨٠ بكسل — جاهزة للتحميل والمشاركة المباشرة.'
                : 'Live 1080px preview — ready to download and publish immediately.'}
            </p>
          </div>
        </div>
      ) : (
        /* WEEKLY FAITH PROMO BUNDLE (7 READY-TO-PUBLISH DAYS) */
        <div className="space-y-5">
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-bold text-[var(--zahed-gold)]">
                {isAr ? 'خطة نشر جاهزة لمدة ٧ أيام متتالية (السبت ← الجمعة)' : 'Complete 7-Day Publishing Plan (Sat → Fri)'}
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                {isAr ? 'باقة «الأسبوع الإيماني» الجاهزة للنشر' : 'Weekly Faith Promo Bundle'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed">
                {isAr
                  ? 'كل يوم له منشور مُصاغ بعناية + رابط مباشر يفتح الأداة فوراً + بطاقة PNG عالية الدقة جاهزة للتحميل والنشر على فيسبوك وواتساب.'
                  : 'Each day features a tailored social post, direct tool deep-link, and 1-click 1080px HD PNG card download.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyEntireWeekPlan()}
              className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-colors ${
                copiedFullWeek
                  ? 'bg-emerald-500 text-white'
                  : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95'
              }`}
            >
              {copiedFullWeek ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>
                {copiedFullWeek
                  ? isAr
                    ? 'تم نسخ خطة الأسبوع (٧ منشورات) ✓'
                    : 'All 7 Posts Copied ✓'
                  : isAr
                    ? 'نسخ خطة الأسبوع بالكامل (٧ منشورات)'
                    : 'Copy All 7 Daily Posts'}
              </span>
            </button>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WEEKLY_FAITH_BUNDLE.map((item) => {
              const dayUrl = buildAbsoluteShareUrl(item.route);
              const dayPost = buildDayPostText(item);
              const isCopied = copiedDayId === item.id;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--zahed-gold)] transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]">
                        {isAr ? item.dayAr : item.dayEn}
                      </span>
                      <span dir="ltr" className="text-[11px] font-mono text-[var(--text-muted)]">
                        {buildCleanPath(item.route)}
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {isAr ? item.themeAr : item.themeEn}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-3.5">
                      {isAr ? item.postAr : item.postEn}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopyDayPost(item)}
                        className={`min-h-[38px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          isCopied
                            ? 'border-emerald-500 bg-emerald-600 text-white'
                            : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--text-primary)]'
                        }`}
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>
                          {isCopied
                            ? isAr
                              ? 'تم النسخ ✓'
                              : 'Copied ✓'
                            : isAr
                              ? 'نسخ المنشور'
                              : 'Copy Post'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadDayPng(item)}
                        className="min-h-[38px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:opacity-95 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isAr ? 'تحميل صورة HD' : 'Download PNG'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(dayPost)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[36px] px-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{isAr ? 'نشر واتساب' : 'WhatsApp'}</span>
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(dayUrl)}&quote=${encodeURIComponent(isAr ? item.headlineAr : item.headlineEn)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[36px] px-3 rounded-xl bg-[#1877F2] hover:bg-[#1465d0] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <span className="font-black text-sm leading-none" aria-hidden="true">
                          f
                        </span>
                        <span>{isAr ? 'نشر فيسبوك' : 'Facebook'}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
