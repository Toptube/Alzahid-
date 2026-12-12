import type { AppLocale } from '../i18n/languages';
import type { QuranVerseRef } from '../lib/humanAdhkarAudioService';

export type ProphetEraId =
  | 'primordial'
  | 'arab_ancient'
  | 'abrahamic_roots'
  | 'israelite_moses'
  | 'israelite_kingdom'
  | 'late_prophets'
  | 'seal_prophethood';

export type ProphetTreeBranch =
  | 'roots'
  | 'arab_ancient'
  | 'abraham_core'
  | 'ishmael_line'
  | 'isaac_line'
  | 'levant_arabia';

export interface ProphetQuranVerse {
  surah: number;
  fromAyah: number;
  toAyah?: number;
  arabicText: string;
  referenceAr: string;
  referenceEn: string;
  translationEn: string;
}

export interface ProphetEntry {
  id: string;
  order: number;
  isUlulAzm: boolean;
  era: ProphetEraId;
  treeBranch: ProphetTreeBranch;
  treeParentId: string | null;
  /** Non-overlapping coordinates inside the 1080x1180 interactive SVG genealogy canvas */
  treeX: number;
  treeY: number;
  nameAr: string;
  nameEn: string;
  honorificAr: string;
  honorificEn: string;
  titleAr: string;
  titleEn: string;
  lineageAr: string;
  lineageEn: string;
  nationAr: string;
  nationEn: string;
  regionAr: string;
  regionEn: string;
  mentionsInQuran: number;
  revealedBookAr?: string;
  revealedBookEn?: string;
  summaryAr: string;
  summaryEn: string;
  biographyAr: string[];
  biographyEn: string[];
  miraclesAr: string[];
  miraclesEn: string[];
  lessonsAr: string[];
  lessonsEn: string[];
  quranVerse: ProphetQuranVerse;
  classicalSourceAr: string;
  classicalSourceEn: string;
  keywords: string[];
}

export interface ProphetsUiCopy {
  kicker: string;
  heading: string;
  subtitle: string;
  tabTree: string;
  tabUlulAzm: string;
  tabAll: string;
  tabMiracles: string;
  searchPlaceholder: string;
  treeGuideTitle: string;
  treeGuideHint: string;
  legendUlulAzm: string;
  legendIshmael: string;
  legendIsaac: string;
  legendRoots: string;
  lineageLabel: string;
  nationLabel: string;
  regionLabel: string;
  mentionsLabel: string;
  bookLabel: string;
  miraclesHeading: string;
  biographyHeading: string;
  lessonsHeading: string;
  verseHeading: string;
  sourceLabel: string;
  listenBio: string;
  listenVerse: string;
  copyLabel: string;
  copiedLabel: string;
  studioCardLabel: string;
  ululAzmBadge: string;
  ululAzmIntro: string;
  miraclesIntro: string;
  prevProphet: string;
  nextProphet: string;
  openProfile: string;
  allEras: string;
  countSuffix: string;
  emptySearch: string;
}

export const PROPHETS_UI_I18N: Record<AppLocale, ProphetsUiCopy> = {
  ar: {
    kicker: 'موسوعة الأنبياء والرسل الكرام · ٢٥ نبياً ورسولاً مذكوراً في القرآن الكريم',
    heading: 'موسوعة الأنبياء والرسل وشجرة النبوة التفاعلية',
    subtitle:
      'رحلة معرفية وإيمانية موثّقة من آدم عليه السلام حتى خاتم النبيين محمد ﷺ، بشجرة نسب تفاعلية وتوثيق من القرآن الكريم وكتب الإمام ابن كثير والطبري وتلاوة الآيات بصوت الشيخ محمد جبريل.',
    tabTree: 'شجرة النبوة التفاعلية',
    tabUlulAzm: 'أولو العزم الخمسة',
    tabAll: 'الأنبياء الـ ٢٥ بالترتيب',
    tabMiracles: 'المعجزات ومواطن البعثة',
    searchPlaceholder: 'ابحث باسم نبي أو معجزة أو قوم أو مكان (مثال: يوسف، الناقة، مدين، أيوب)...',
    treeGuideTitle: 'شجرة النبوة الموثّقة — اضغط على أي نبي لفتح سيرته وآياته',
    treeGuideHint:
      'توضح الشجرة تسلسل النبوة منذ آدم ونوح حتى المحور الإبراهيمي وتفرّع فرعي إسماعيل وإسحاق عليهم السلام ختاماً بسيدنا محمد ﷺ.',
    legendUlulAzm: 'أولو العزم من الرسل',
    legendIshmael: 'الفرع الإسماعيلي إلى خاتم النبيين ﷺ',
    legendIsaac: 'الفرع الإسحاقي وأنبياء بني إسرائيل',
    legendRoots: 'أصول النبوة والأنبياء العرب القدماء',
    lineageLabel: 'النسب المبارك',
    nationLabel: 'القوم المبعوث إليهم',
    regionLabel: 'موطن البعثة التاريخي',
    mentionsLabel: 'ذكره في القرآن الكريم',
    bookLabel: 'الكتاب أو الصحف المنزلة',
    miraclesHeading: 'المعجزات والآيات البينات',
    biographyHeading: 'السيرة والدعوة والمواقف الكبرى',
    lessonsHeading: 'الدروس والعبر الإيمانية والتربوية',
    verseHeading: 'آية قرآنية في قصته (بصوت الشيخ محمد جبريل)',
    sourceLabel: 'التوثيق والمصدر',
    listenBio: 'استماع للسيرة',
    listenVerse: 'تلاوة الآية (جبريل)',
    copyLabel: 'نسخ السيرة',
    copiedLabel: 'تم النسخ',
    studioCardLabel: 'بطاقة استوديو',
    ululAzmBadge: 'من أولي العزم الخمسة',
    ululAzmIntro:
      'هم صفوة الرسل الذين جمعوا بين عظم الابتلاء وكمال الصبر وثبات العزيمة على تبليغ رسالة الله تعالى، وقد خصّهم الله بالذكر في سورة الأحزاب وسورة الشورى.',
    miraclesIntro:
      'أجرى الله تعالى على أيدي أنبيائه آياتٍ ومعجزاتٍ تناسب أحوال أقوامهم، إقامةً للحجة وتثبيتاً لقلوب المؤمنين.',
    prevProphet: 'النبي السابق',
    nextProphet: 'النبي التالي',
    openProfile: 'افتح الملف الكامل',
    allEras: 'جميع العصور',
    countSuffix: 'نبياً ورسولاً',
    emptySearch: 'لم نعثر على نبي مطابق للبحث؛ جرّب اسماً آخر أو ابحث بمعجزة مثل «العصا» أو «الحوت».',
  },
  en: {
    kicker: 'Encyclopedia of the Noble Prophets · All 25 Prophets Named in the Quran',
    heading: 'Prophets, Messengers & The Interactive Tree of Prophethood',
    subtitle:
      'A verified chronological journey from Adam (peace be upon him) to the Seal of Prophets Muhammad ﷺ, featuring an interactive lineage tree, classical scholarship by Ibn Kathir & Al-Tabari, and Quranic verses recited by Sheikh Muhammad Jibril.',
    tabTree: 'Interactive Prophetic Tree',
    tabUlulAzm: 'The Five Ulul-Azm',
    tabAll: 'All 25 Prophets Chronologically',
    tabMiracles: 'Miracles & Regions',
    searchPlaceholder: 'Search by prophet, miracle, nation, or region (e.g., Yusuf, Ark, Egypt)...',
    treeGuideTitle: 'Interactive Lineage of Prophethood — Select Any Node to Read',
    treeGuideHint:
      'Follow the unbroken chain from Adam and Nuh to Ibrahim (peace be upon them), branching through Ismail to Prophet Muhammad ﷺ and through Ishaq to the Prophets of Bani Israel.',
    legendUlulAzm: 'Ulul-Azm (Messengers of Firm Resolve)',
    legendIshmael: 'Ishmaelite Line to Prophet Muhammad ﷺ',
    legendIsaac: 'Israelite Line (Ishaq & Yaqub)',
    legendRoots: 'Early Roots & Ancient Arabian Prophets',
    lineageLabel: 'Noble Lineage',
    nationLabel: 'Nation Addressed',
    regionLabel: 'Historical Region',
    mentionsLabel: 'Quranic Mentions',
    bookLabel: 'Revealed Scripture',
    miraclesHeading: 'Verified Miracles & Signs',
    biographyHeading: 'Mission, Biography & Defining Moments',
    lessonsHeading: 'Timeless Spiritual & Ethical Lessons',
    verseHeading: 'Quranic Verse (Recited by Sheikh Muhammad Jibril)',
    sourceLabel: 'Scholarly Source',
    listenBio: 'Listen to Biography',
    listenVerse: 'Recite Verse (Jibril)',
    copyLabel: 'Copy Summary',
    copiedLabel: 'Copied',
    studioCardLabel: 'Studio Card',
    ululAzmBadge: 'One of the Five Ulul-Azm',
    ululAzmIntro:
      'The five Messengers of greatest resolve and steadfastness in delivering Allah’s message—honored together in Surah Al-Ahzab (33:7) and Surah Ash-Shura (42:13).',
    miraclesIntro:
      'Allah supported His Messengers with clear signs tailored to the realities of their peoples, establishing truth and strengthening hearts.',
    prevProphet: 'Previous Prophet',
    nextProphet: 'Next Prophet',
    openProfile: 'Open Full Profile',
    allEras: 'All Eras',
    countSuffix: 'Prophets',
    emptySearch: 'No matching prophet found. Try another name, region, or miracle.',
  },
  es: {
    kicker: 'Enciclopedia de los Profetas · Los 25 Profetas mencionados en el Corán',
    heading: 'Los Profetas y el Árbol Interactivo de la Profecía',
    subtitle:
      'Recorrido cronológico documentado desde Adán hasta el Sello de los Profetas Muhammad ﷺ, con árbol genealógico interactivo y recitación del Corán.',
    tabTree: 'Árbol Profético',
    tabUlulAzm: 'Los 5 Ulul-Azm',
    tabAll: 'Los 25 Profetas',
    tabMiracles: 'Milagros y Regiones',
    searchPlaceholder: 'Buscar por profeta, milagro o pueblo...',
    treeGuideTitle: 'Árbol Interactivo de la Profecía — Selecciona un Profeta',
    treeGuideHint:
      'Explora el linaje desde Adán y Noé hasta Abraham y sus ramas hacia Ismael, Isaac y Muhammad ﷺ.',
    legendUlulAzm: 'Los 5 Ulul-Azm',
    legendIshmael: 'Rama de Ismael hasta Muhammad ﷺ',
    legendIsaac: 'Rama de Isaac y Jacob',
    legendRoots: 'Raíces y Profetas antiguos',
    lineageLabel: 'Linaje',
    nationLabel: 'Pueblo',
    regionLabel: 'Región histórica',
    mentionsLabel: 'Menciones en el Corán',
    bookLabel: 'Escritura revelada',
    miraclesHeading: 'Milagros y Signos',
    biographyHeading: 'Biografía y Misión',
    lessonsHeading: 'Lecciones Espirituales',
    verseHeading: 'Versículo Coránico (Sheikh Muhammad Jibril)',
    sourceLabel: 'Fuente clásica',
    listenBio: 'Escuchar biografía',
    listenVerse: 'Escuchar versículo',
    copyLabel: 'Copiar',
    copiedLabel: 'Copiado',
    studioCardLabel: 'Tarjeta Studio',
    ululAzmBadge: 'Uno de los 5 Ulul-Azm',
    ululAzmIntro: 'Los cinco Mensajeros de mayor firmeza y paciencia destacados en el Corán.',
    miraclesIntro: 'Signos claros concedidos por Dios a Sus Mensajeros a lo largo de la historia.',
    prevProphet: 'Anterior',
    nextProphet: 'Siguiente',
    openProfile: 'Ver perfil',
    allEras: 'Todas las eras',
    countSuffix: 'Profetas',
    emptySearch: 'No se encontraron resultados.',
  },
  fr: {
    kicker: 'Encyclopédie des Prophètes · Les 25 Prophètes cités dans le Coran',
    heading: 'Les Prophètes et l’Arbre Interactif de la Prophétie',
    subtitle:
      'Parcours chronologique authentifié d’Adam au Sceau des Prophètes Muhammad ﷺ, avec arbre généalogique interactif et récitation coranique.',
    tabTree: 'Arbre Prophétique',
    tabUlulAzm: 'Les 5 Ulul-Azm',
    tabAll: 'Les 25 Prophètes',
    tabMiracles: 'Miracles & Régions',
    searchPlaceholder: 'Rechercher un prophète, un miracle ou un peuple...',
    treeGuideTitle: 'Arbre Interactif de la Prophétie — Cliquez sur un Prophète',
    treeGuideHint:
      'Suivez la lignée depuis Adam et Noé jusqu’à Abraham, puis les branches d’Ismaël et d’Isaac jusqu’à Muhammad ﷺ.',
    legendUlulAzm: 'Les 5 Ulul-Azm',
    legendIshmael: 'Branche d’Ismaël vers Muhammad ﷺ',
    legendIsaac: 'Branche d’Isaac et Jacob',
    legendRoots: 'Origines et Prophètes anciens',
    lineageLabel: 'Lignée',
    nationLabel: 'Peuple',
    regionLabel: 'Région historique',
    mentionsLabel: 'Mentions coraniques',
    bookLabel: 'Livre révélé',
    miraclesHeading: 'Miracles et Signes',
    biographyHeading: 'Biographie et Mission',
    lessonsHeading: 'Leçons Spirituelles',
    verseHeading: 'Verset Coranique (Cheikh Muhammad Jibril)',
    sourceLabel: 'Source classique',
    listenBio: 'Écouter la biographie',
    listenVerse: 'Réciter le verset',
    copyLabel: 'Copier',
    copiedLabel: 'Copié',
    studioCardLabel: 'Carte Studio',
    ululAzmBadge: 'Parmi les 5 Ulul-Azm',
    ululAzmIntro: 'Les cinq Messagers doués d’une résolution ferme honorés dans le Coran.',
    miraclesIntro: 'Les signes évidents accordés par Allah à Ses Messagers.',
    prevProphet: 'Précédent',
    nextProphet: 'Suivant',
    openProfile: 'Ouvrir le profil',
    allEras: 'Toutes les époques',
    countSuffix: 'Prophètes',
    emptySearch: 'Aucun prophète trouvé.',
  },
  nl: {
    kicker: 'Encyclopedie van de Profeten · Alle 25 Profeten in de Koran',
    heading: 'De Profeten & Interactieve Stamboom van het Profeetschap',
    subtitle:
      'Een chronologische reis van Adam tot Profeet Mohammed ﷺ met interactieve stamboom, klassieke bronnen en Koranrecitatie.',
    tabTree: 'Profetenstamboom',
    tabUlulAzm: 'De 5 Ulul-Azm',
    tabAll: 'Alle 25 Profeten',
    tabMiracles: 'Wonderen & Regio’s',
    searchPlaceholder: 'Zoek op profeet, wonder of volk...',
    treeGuideTitle: 'Interactieve Stamboom — Klik op een Profeet',
    treeGuideHint:
      'Ontdek de lijn van Adam en Nuh tot Ibrahim en zijn takken via Ismail en Ishaq tot Mohammed ﷺ.',
    legendUlulAzm: 'De 5 Ulul-Azm',
    legendIshmael: 'Lijn van Ismail tot Mohammed ﷺ',
    legendIsaac: 'Lijn van Ishaq & Yaqub',
    legendRoots: 'Vroege wortels',
    lineageLabel: 'Afstamming',
    nationLabel: 'Volk',
    regionLabel: 'Historische regio',
    mentionsLabel: 'Koranvermeldingen',
    bookLabel: 'Geopenbaard boek',
    miraclesHeading: 'Wonderen en Tekenen',
    biographyHeading: 'Levensloop en Missie',
    lessonsHeading: 'Spirituele Lessen',
    verseHeading: 'Koranvers (Sheikh Muhammad Jibril)',
    sourceLabel: 'Klassieke bron',
    listenBio: 'Luister biografie',
    listenVerse: 'Reciteer vers',
    copyLabel: 'Kopiëren',
    copiedLabel: 'Gekopieerd',
    studioCardLabel: 'Studio Kaart',
    ululAzmBadge: 'Een van de 5 Ulul-Azm',
    ululAzmIntro: 'De vijf Boodschappers van standvastige vastberadenheid.',
    miraclesIntro: 'Duidelijke tekenen geschonken aan de Boodschappers van Allah.',
    prevProphet: 'Vorige',
    nextProphet: 'Volgende',
    openProfile: 'Profiel openen',
    allEras: 'Alle tijdperken',
    countSuffix: 'Profeten',
    emptySearch: 'Geen profeet gevonden.',
  },
  de: {
    kicker: 'Enzyklopädie der Propheten · Alle 25 Propheten im Koran',
    heading: 'Propheten, Gesandte & Der Interaktive Stammbaum',
    subtitle:
      'Eine dokumentierte Reise von Adam bis zum Siegel der Propheten Muhammad ﷺ mit interaktivem Stammbaum und Koranrezitation.',
    tabTree: 'Prophetenstammbaum',
    tabUlulAzm: 'Die 5 Ulul-Azm',
    tabAll: 'Alle 25 Propheten',
    tabMiracles: 'Wunder & Regionen',
    searchPlaceholder: 'Nach Prophet, Wunder oder Volk suchen...',
    treeGuideTitle: 'Interaktiver Stammbaum — Propheten auswählen',
    treeGuideHint:
      'Verfolgen Sie die Linie von Adam und Nuh über Ibrahim zu Ismail, Ishaq und Muhammad ﷺ.',
    legendUlulAzm: 'Die 5 Ulul-Azm',
    legendIshmael: 'Ismail-Linie bis Muhammad ﷺ',
    legendIsaac: 'Ishaq- & Yaqub-Linie',
    legendRoots: 'Frühe Wurzeln',
    lineageLabel: 'Abstammung',
    nationLabel: 'Volk',
    regionLabel: 'Historische Region',
    mentionsLabel: 'Erwähnungen im Koran',
    bookLabel: 'Offenbarte Schrift',
    miraclesHeading: 'Wunder und Zeichen',
    biographyHeading: 'Biographie und Botschaft',
    lessonsHeading: 'Spirituelle Lehren',
    verseHeading: 'Koranvers (Scheich Muhammad Jibril)',
    sourceLabel: 'Klassische Quelle',
    listenBio: 'Biographie anhören',
    listenVerse: 'Vers rezitieren',
    copyLabel: 'Kopieren',
    copiedLabel: 'Kopiert',
    studioCardLabel: 'Studio-Karte',
    ululAzmBadge: 'Einer der 5 Ulul-Azm',
    ululAzmIntro: 'Die fünf Gesandten größter Standhaftigkeit im Koran.',
    miraclesIntro: 'Klare Zeichen, mit denen Allah Seine Gesandten stärkte.',
    prevProphet: 'Vorheriger',
    nextProphet: 'Nächster',
    openProfile: 'Profil öffnen',
    allEras: 'Alle Epochen',
    countSuffix: 'Propheten',
    emptySearch: 'Kein Prophet gefunden.',
  },
  tr: {
    kicker: 'Peygamberler Ansiklopedisi · Kur’an’da Adı Geçen 25 Peygamber',
    heading: 'Peygamberler Tarihi ve İnteraktif Nübüvvet Şeceresi',
    subtitle:
      'Hz. Âdem’den Hatemü’l-Enbiyâ Hz. Muhammed’e ﷺ kadar 25 peygamberin şeceresi, kıssaları, mucizeleri ve Kur’an ayetleri.',
    tabTree: 'Nübüvvet Şeceresi',
    tabUlulAzm: 'Beş Ülü’l-Azm',
    tabAll: '25 Peygamber',
    tabMiracles: 'Mucizeler ve Bölgeler',
    searchPlaceholder: 'Peygamber, mucize veya kavim ara...',
    treeGuideTitle: 'İnteraktif Nübüvvet Şeceresi — Detay için tıklayın',
    treeGuideHint:
      'Hz. Âdem ve Nuh’tan Hz. İbrahim’e, oradan Hz. İsmail ve Hz. İshak kollarına uzanan mübarek silsile.',
    legendUlulAzm: 'Ülü’l-Azm Peygamberler',
    legendIshmael: 'Hz. İsmail Kolu (Hz. Muhammed ﷺ)',
    legendIsaac: 'Hz. İshak ve İsrailoğulları Kolu',
    legendRoots: 'İlk Peygamberler',
    lineageLabel: 'Mübarek Nesep',
    nationLabel: 'Gönderildiği Kavim',
    regionLabel: 'Tarihi Bölge',
    mentionsLabel: 'Kur’an’da Geçiş Sayısı',
    bookLabel: 'İndirilen Kitap / Suhuf',
    miraclesHeading: 'Mucizeler ve Ayetler',
    biographyHeading: 'Hayatı ve Daveti',
    lessonsHeading: 'İbretler ve Dersler',
    verseHeading: 'İlgili Kur’an Ayeti (Şeyh Muhammed Cibril)',
    sourceLabel: 'Klasik Kaynak',
    listenBio: 'Hayatını Dinle',
    listenVerse: 'Ayeti Dinle',
    copyLabel: 'Kopyala',
    copiedLabel: 'Kopyalandı',
    studioCardLabel: 'Stüdyo Kartı',
    ululAzmBadge: 'Ülü’l-Azm Peygamberlerden',
    ululAzmIntro: 'Sabır ve azimleriyle Kur’an’da öne çıkarılan beş büyük peygamber.',
    miraclesIntro: 'Allah’ın peygamberlerine verdiği açık mucizeler ve ibretler.',
    prevProphet: 'Önceki',
    nextProphet: 'Sonraki',
    openProfile: 'Profili Aç',
    allEras: 'Tüm Dönemler',
    countSuffix: 'Peygamber',
    emptySearch: 'Eşleşen peygamber bulunamadı.',
  },
  id: {
    kicker: 'Ensiklopedia Para Nabi · 25 Nabi & Rasul dalam Al-Qur’an',
    heading: 'Kisah Para Nabi & Silsilah Kenabian Interaktif',
    subtitle:
      'Perjalanan kronologis dari Nabi Adam AS hingga Nabi Muhammad ﷺ dilengkapi pohon silsilah interaktif, rujukan Ibnu Katsir, dan tilawah Al-Qur’an.',
    tabTree: 'Pohon Silsilah Nabi',
    tabUlulAzm: '5 Rasul Ulul Azmi',
    tabAll: '25 Nabi Berurutan',
    tabMiracles: 'Mukjizat & Wilayah',
    searchPlaceholder: 'Cari nama nabi, mukjizat, atau kaum...',
    treeGuideTitle: 'Pohon Silsilah Kenabian — Ketuk Nabi untuk Membaca',
    treeGuideHint:
      'Ikuti garis kenabian dari Adam dan Nuh menuju Ibrahim, bercabang ke Ismail (Nabi Muhammad ﷺ) dan Ishaq.',
    legendUlulAzm: 'Rasul Ulul Azmi',
    legendIshmael: 'Jalur Ismail hingga Nabi Muhammad ﷺ',
    legendIsaac: 'Jalur Ishaq & Bani Israil',
    legendRoots: 'Akar Kenabian & Nabi Arab Kuno',
    lineageLabel: 'Nasab Mulia',
    nationLabel: 'Kaum Tujuan',
    regionLabel: 'Wilayah Sejarah',
    mentionsLabel: 'Penyebutan di Al-Qur’an',
    bookLabel: 'Kitab / Suhuf',
    miraclesHeading: 'Mukjizat dan Tanda Kebesaran',
    biographyHeading: 'Kisah Dakwah dan Perjuangan',
    lessonsHeading: 'Hikmah dan Pelajaran',
    verseHeading: 'Ayat Al-Qur’an (Syekh Muhammad Jibril)',
    sourceLabel: 'Sumber Klasik',
    listenBio: 'Dengar Kisah',
    listenVerse: 'Tilawah Ayat',
    copyLabel: 'Salin',
    copiedLabel: 'Tersalin',
    studioCardLabel: 'Kartu Studio',
    ululAzmBadge: 'Rasul Ulul Azmi',
    ululAzmIntro: 'Lima Rasul dengan keteguhan dan kesabaran agung dalam Al-Qur’an.',
    miraclesIntro: 'Bukti kenabian nyata yang Allah anugerahkan kepada para Rasul-Nya.',
    prevProphet: 'Sebelumnya',
    nextProphet: 'Berikutnya',
    openProfile: 'Buka Profil',
    allEras: 'Semua Zaman',
    countSuffix: 'Nabi',
    emptySearch: 'Nabi tidak ditemukan.',
  },
  it: {
    kicker: 'Enciclopedia dei Profeti · Tutti i 25 Profeti nel Corano',
    heading: 'I Profeti e l’Albero Interattivo della Profezia',
    subtitle:
      'Un percorso cronologico da Adamo al Sigillo dei Profeti Muhammad ﷺ con albero genealogico interattivo e recitazione coranica.',
    tabTree: 'Albero Profetico',
    tabUlulAzm: 'I 5 Ulul-Azm',
    tabAll: 'Tutti i 25 Profeti',
    tabMiracles: 'Miracoli e Regioni',
    searchPlaceholder: 'Cerca un profeta, un miracolo o un popolo...',
    treeGuideTitle: 'Albero Interattivo della Profezia — Scegli un Profeta',
    treeGuideHint:
      'Segui la linea da Adamo e Noè fino ad Abramo e ai rami di Ismaele e Isacco fino a Muhammad ﷺ.',
    legendUlulAzm: 'I 5 Ulul-Azm',
    legendIshmael: 'Linea di Ismaele fino a Muhammad ﷺ',
    legendIsaac: 'Linea di Isacco e Giacobbe',
    legendRoots: 'Radici e Profeti antichi',
    lineageLabel: 'Lignaggio',
    nationLabel: 'Popolo',
    regionLabel: 'Regione storica',
    mentionsLabel: 'Menzioni nel Corano',
    bookLabel: 'Scrittura rivelata',
    miraclesHeading: 'Miracoli e Segni',
    biographyHeading: 'Biografia e Missione',
    lessonsHeading: 'Lezioni Spirituali',
    verseHeading: 'Versetto Coranico (Sheikh Muhammad Jibril)',
    sourceLabel: 'Fonte classica',
    listenBio: 'Ascolta biografia',
    listenVerse: 'Ascolta versetto',
    copyLabel: 'Copia',
    copiedLabel: 'Copiato',
    studioCardLabel: 'Scheda Studio',
    ululAzmBadge: 'Uno dei 5 Ulul-Azm',
    ululAzmIntro: 'I cinque Messaggeri di suprema fermezza onorati nel Corano.',
    miraclesIntro: 'Segni manifesti concessi da Dio ai Suoi Messaggeri.',
    prevProphet: 'Precedente',
    nextProphet: 'Successivo',
    openProfile: 'Apri profilo',
    allEras: 'Tutte le epoche',
    countSuffix: 'Profeti',
    emptySearch: 'Nessun profeta trovato.',
  },
};

export const PROPHET_ERAS: Array<{
  id: ProphetEraId | 'all';
  ar: string;
  en: string;
}> = [
  { id: 'all', ar: 'جميع العصور (٢٥)', en: 'All Eras (25)' },
  { id: 'primordial', ar: 'بداية الخلق والطوفان', en: 'Beginnings & The Flood' },
  { id: 'arab_ancient', ar: 'العرب البائدة (عاد وثمود)', en: 'Ancient Arabia (Ad & Thamud)' },
  { id: 'abrahamic_roots', ar: 'العهد الإبراهيمي وأبناؤه', en: 'Abrahamic Era & Sons' },
  { id: 'israelite_moses', ar: 'عصر الكليم موسى والأنبياء حوله', en: 'Era of Musa & Contemporaries' },
  { id: 'israelite_kingdom', ar: 'الملك النبوي (داود وسليمان)', en: 'Prophetic Kingdom (Dawud & Sulayman)' },
  { id: 'late_prophets', ar: 'أنبياء الشام ونينوى وعيسى', en: 'Prophets of Sham, Nineveh & Isa' },
  { id: 'seal_prophethood', ar: 'خاتم الأنبياء والمرسلين ﷺ', en: 'Seal of Prophethood ﷺ' },
];

export const QURANIC_PROPHETS: ProphetEntry[] = [
  {
    id: 'adam',
    order: 1,
    isUlulAzm: false,
    era: 'primordial',
    treeBranch: 'roots',
    treeParentId: null,
    treeX: 540,
    treeY: 66,
    nameAr: 'آدم',
    nameEn: 'Adam',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'أبو البشر وأول الأنبياء',
    titleEn: 'Father of Humanity & First Prophet',
    lineageAr: 'خلقه الله بيديه من طين ونفخ فيه من روحه',
    lineageEn: 'Created directly by Allah from clay and honored with His spirit',
    nationAr: 'ذريته وبنو البشر الأوائل',
    nationEn: 'His children and early humankind',
    regionAr: 'هبط إلى الأرض وابتدأت عمارة البشرية، والتقى بحواء في عرفات على المشهور',
    regionEn: 'Descended to Earth to establish human stewardship; classically associated with Makkah & Arafat',
    mentionsInQuran: 25,
    summaryAr:
      'أول إنسان وأول نبيّ مكلَّم، كرّمه الله بتعليم الأسماء كلها وإسجاد الملائكة له، وعلّم البشرية باب التوبة والرجوع إلى الله.',
    summaryEn:
      'The first human and first Prophet, honored with knowledge of all names and the angels’ prostration, teaching humanity sincere repentance.',
    biographyAr: [
      'اصطفى الله تعالى آدم عليه السلام فخلقه بيديه ونفخ فيه من روحه وعلّمه الأسماء كلها، فظهر شرف العلم على الملائكة وسجدوا له تكريماً إلا إبليس الذي أبى واستكبر، فبدأت منذ تلك اللحظة معركة الهدى والوسوسة.',
      'أسكنه الله وزوجه حواء الجنة، ولما زلّا بالأكل من الشجرة لم يُكابرا كإبليس، بل بادرا بالاعتراف والندم وتلقّى آدم من ربه كلمات التوبة: ﴿رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ﴾ فتاب الله عليه وهداه.',
      'هبط إلى الأرض خليفةً يعمّرها بالعدل والتوحيد، وربّى أبناءه على توحيد الله وحفظ الفطرة، وظلت البشرية على التوحيد عشرة قرون بعده كما ثبت عن ابن عباس رضي الله عنهما.'
    ],
    biographyEn: [
      'Allah honored Adam by creating him with His own hands, breathing His spirit into him, and teaching him the names of all things—demonstrating the nobility of knowledge before the angels.',
      'When Adam and Hawwa slipped after Satan’s temptation, they did not respond with arrogance; they turned in humble repentance with words taught by Allah Himself, receiving complete forgiveness.',
      'Descending to Earth as custodian, Adam established monotheism, taught his children righteous living, and humanity remained upon pure Tawhid for ten generations after him.'
    ],
    miraclesAr: [
      'خلقه الله بيديه بلا أب ولا أم ونفخ فيه من روحه.',
      'تعليمه الأسماء كلها وإظهار فضله بالعلم أمام الملائكة.',
      'إسجاد الملائكة الكرام له سجود تكريم وتعظيم لأمر الله.'
    ],
    miraclesEn: [
      'Created directly by Allah without father or mother.',
      'Taught the names and realities of all creation.',
      'Honored by the prostration of the angels by Allah’s command.'
    ],
    lessonsAr: [
      'الكرامة الإنسانية الحقيقية قائمة على العلم والتقوى والخلافة الصالحة في الأرض.',
      'الفرق بين ذنب المؤمن وذنب المستكبر: الاعتراف السريع والتوبة النصوح لا التبرير والمكابرة.',
      'عداوة الشيطان للإنسان قديمة؛ والوقاية منها بالاستعاذة والوعي بمكائده.'
    ],
    lessonsEn: [
      'Human dignity is rooted in sacred knowledge, moral responsibility, and stewardship.',
      'True nobility lies in immediate, humble repentance rather than arrogance.',
      'Vigilance against temptation begins with remembering Allah and guarding boundaries.'
    ],
    quranVerse: {
      surah: 2,
      fromAyah: 37,
      arabicText: 'فَتَلَقَّىٰ آدَمُ مِن رَّبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ',
      referenceAr: 'سورة البقرة · الآية ٣٧',
      referenceEn: 'Surah Al-Baqarah · Ayah 37',
      translationEn: 'Then Adam received words from his Lord, and He accepted his repentance. Indeed, He is the Accepting of Repentance, the Most Merciful.',
    },
    classicalSourceAr: 'قصص الأنبياء والبداية والنهاية للحافظ ابن كثير · ج١',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya & Al-Bidayah wan-Nihayah, Vol. 1',
    keywords: ['آدم', 'ادم', 'أبو البشر', 'حواء', 'ابو البشر', 'التوبة', 'adam', 'eve'],
  },
  {
    id: 'idris',
    order: 2,
    isUlulAzm: false,
    era: 'primordial',
    treeBranch: 'roots',
    treeParentId: 'adam',
    treeX: 540,
    treeY: 162,
    nameAr: 'إدريس',
    nameEn: 'Idris',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'الصديق النبي وأول من خطّ بالقلم',
    titleEn: 'The Truthful Prophet & Pioneer of the Pen',
    lineageAr: 'إدريس (أخنوخ) بن يرد بن مهلائيل من ذرية شيث بن آدم عليهما السلام',
    lineageEn: 'Idris (Enoch), son of Jared, from the righteous lineage of Seth son of Adam',
    nationAr: 'بنو آدم الأوائل الذين حادوا عن الفطرة',
    nationEn: 'Early human communities drifting from righteousness',
    regionAr: 'العراق القديم (بابل) وقيل مصر القديمة، وعمّر الأرض بالعلم والعمل',
    regionEn: 'Ancient Mesopotamia (Babylon) and classically linked by some historians to ancient Egypt',
    mentionsInQuran: 2,
    revealedBookAr: 'صحف إدريس عليه السلام (ثلاثون صحيفة كما روي في الآثار)',
    revealedBookEn: 'Scrolls revealed to Prophet Idris',
    summaryAr:
      'نبيّ صدّيق وصفه الله بالصبر والرفعة والمكانة العلية، واشتهر بأنه أول من خطّ بالقلم وخاط الثياب وعلّم الناس الحساب والعمارة.',
    summaryEn:
      'A truthful, patient Prophet whom Allah raised to an exalted station; renowned in classical history as the first to write with a pen and tailor garments.',
    biographyAr: [
      'أثنى الله تعالى على نبيه إدريس عليه السلام بالنبوة والصديقية والصبر والرحمة، فقال سبحانه: ﴿وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا * وَرَفَعْنَاهُ مَكَانًا عَلِيًّا﴾.',
      'جمع عليه السلام بين العبادة الصادقة والعمران النافع؛ فذكرت كتب التراث أنه أول من خطّ بالقلم وخاط الثياب وعلّم الناس ضبط الموازين والنجوم، ودعا قومه إلى توحيد الله وترك الفساد.',
      'وفي ليلة الإسراء والمعراج التقى به النبي محمد ﷺ في السماء الرابعة، فرحّب به قائلاً: «مرحباً بالأخ الصالح والنبي الصالح».'
    ],
    biographyEn: [
      'Allah praised Idris in the Quran for his truthfulness, prophethood, patience, and entry into divine mercy, elevating him to a lofty station.',
      'Classical scholars note that he united devotion with civilizational learning—being the first to write with the pen, sew garments, and teach orderly crafts while calling his people to pure monotheism.',
      'During the Night Journey (Al-Mi‘raj), Prophet Muhammad ﷺ met Prophet Idris in the Fourth Heaven, where he warmly welcomed him.'
    ],
    miraclesAr: [
      'رفعه الله مكاناً عليّاً كما نص القرآن الكريم وثبت في حديث المعراج بالسماء الرابعة.',
      'سبقُه إلى الكتابة بالقلم وتعليم العلوم النافعة والصناعات الأولى بإلهام الله.'
    ],
    miraclesEn: [
      'Elevated by Allah to a lofty heavenly station (Fourth Heaven in authentic Hadith).',
      'Divinely guided pioneer of writing with the pen and beneficial human crafts.'
    ],
    lessonsAr: [
      'الإسلام يجمع بين صدق العبادة وبناء الحضارة والعلم والكتابة والإتقان.',
      'الصدق والصبر هما الطريق الأسمى لرفعة الدرجة عند الله تعالى.'
    ],
    lessonsEn: [
      'Faith and civilization walk together: worship flourishes alongside literacy, craft, and learning.',
      'Truthfulness and patient perseverance elevate a believer to the highest ranks.'
    ],
    quranVerse: {
      surah: 19,
      fromAyah: 56,
      toAyah: 57,
      arabicText: 'وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ ۚ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا ۝ وَرَفَعْنَاهُ مَكَانًا عَلِيًّا',
      referenceAr: 'سورة مريم · الآيتان ٥٦–٥٧',
      referenceEn: 'Surah Maryam · Ayat 56–57',
      translationEn: 'And mention in the Book, Idris. Indeed, he was a man of truth and a prophet. And We raised him to a high station.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · وتفسير الطبري (سورة مريم)',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Tafsir al-Tabari (Surah Maryam)',
    keywords: ['إدريس', 'ادريس', 'القلم', 'مكانا عليا', 'السماء الرابعة', 'idris', 'enoch'],
  },
  {
    id: 'nuh',
    order: 3,
    isUlulAzm: true,
    era: 'primordial',
    treeBranch: 'roots',
    treeParentId: 'idris',
    treeX: 540,
    treeY: 264,
    nameAr: 'نوح',
    nameEn: 'Nuh (Noah)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'شيخ المرسلين وأول أولي العزم',
    titleEn: 'First Messenger to Humanity & First of Ulul-Azm',
    lineageAr: 'نوح بن لامك بن متوشلخ بن إدريس عليهما السلام · الأب الثاني للبشرية',
    lineageEn: 'Nuh son of Lamech, descendant of Idris; second father of humanity after the Flood',
    nationAr: 'قوم نوح (عبدة ودّ وسواع ويغوث ويعوق ونسر)',
    nationEn: 'The people of Nuh who fell into idol worship',
    regionAr: 'بلاد الرافدين (جنوب العراق) واستوت السفينة على جبل الجودي',
    regionEn: 'Mesopotamia (Iraq); the Ark came to rest upon Mount Al-Judi',
    mentionsInQuran: 43,
    summaryAr:
      'أول رسول بعثه الله إلى أهل الأرض بعد ظهور الشرك، لبث في قومه ألف سنة إلا خمسين عاماً يدعوهم ليلاً ونهاراً، فنجّاه الله ومن آمن معه في السفينة.',
    summaryEn:
      'The first Messenger sent after idolatry appeared on Earth. He called his people tirelessly for 950 years until Allah saved him and the believers aboard the Ark.',
    biographyAr: [
      'لما طال الأمد على البشرية وغلَوا في صور الصالحين (ودّ وسواع ويغوث ويعوق ونسر) حتى عبدوهم من دون الله، بعث الله نبيه نوحاً عليه السلام أول رسول إلى أهل الأرض ليعيدهم إلى توحيد الله.',
      'صبر نوح عليه السلام صبراً يضرب به المثل: دعا قومه تسعمائة وخمسين عاماً سراً وجهاراً، ليلاً ونهاراً، بالترغيب في الاستغفار ونعيم المطر والرزق وبالتذكير بآيات الكون، فلم يؤمن معه إلا قليل.',
      'أمره الله ببناء السفينة العظيمة بأعين الله ووحيه فصمد أمام سخرية قومه، حتى جاء أمر الله وفار التنور، فحمل فيها من كل زوجين اثنين ومن آمن معه، وابتلي بغرق ابنه الذي رفض الإيمان ليعلم الناس أن الصلة الكبرى هي صلة العقيدة، ثم استوت السفينة على الجودي وبارك الله في ذرية نوح فصاروا أصل البشرية الباقية.'
    ],
    biographyEn: [
      'When veneration of righteous ancestors gradually turned into idol worship, Allah sent Nuh as the very first Messenger to restore pure monotheism.',
      'For 950 years, Nuh invited his people night and day, privately and publicly, appealing to reason, gratitude, and the wonders of creation—yet only a humble few believed.',
      'Commanded to build the Ark far from the sea amid mockery, Nuh obeyed with unwavering faith. When the Great Flood rose, Allah saved the believers and paired creatures, resting the Ark on Mount Al-Judi and blessing humanity anew through Nuh’s descendants.'
    ],
    miraclesAr: [
      'صناعة السفينة العظيمة بوحي الله ونجاتها وسط أمواج كالجبال.',
      'طول عمره وصبره الاستثنائي في الدعوة ٩٥٠ عاماً دون ملل ولا يأس.',
      'فوران التنور وهطول السماء بالماء المنهمر ثم غيض الماء بأمر الله.'
    ],
    miraclesEn: [
      'Constructing the Ark under divine guidance and surviving waves like mountains.',
      'Extraordinary longevity and 950 years of unbroken patience in calling to Allah.',
      'The miraculous outbreak and receding of the Great Flood by Allah’s command.'
    ],
    lessonsAr: [
      'الداعية الصادق لا يقيس نجاحه بعدد الأتباع بل بثباته على الحق وصدق البلاغ.',
      'الاستغفار مفتاح البركة والرزق والغيث والذرية كما علّمنا نوح في سورته.',
      'لا يغني النسب عند الله دون إيمان وعمل صالح.'
    ],
    lessonsEn: [
      'Success in faith is measured by fidelity and perseverance, not applause or numbers.',
      'Seeking forgiveness (Istighfar) unlocks mercy, provision, and renewal.',
      'Spiritual kinship in truth outweighs blood ties without faith.'
    ],
    quranVerse: {
      surah: 71,
      fromAyah: 10,
      toAyah: 11,
      arabicText: 'فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا',
      referenceAr: 'سورة نوح · الآيتان ١٠–١١',
      referenceEn: 'Surah Nuh · Ayat 10–11',
      translationEn: 'And said: Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain from the sky upon you in continuing showers.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة هود وسورة نوح',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Hud & Surah Nuh',
    keywords: ['نوح', 'السفينة', 'الطوفان', 'الجودي', 'اولو العزم', 'أولو العزم', 'nuh', 'noah', 'ark'],
  },
  {
    id: 'hud',
    order: 4,
    isUlulAzm: false,
    era: 'arab_ancient',
    treeBranch: 'arab_ancient',
    treeParentId: 'nuh',
    treeX: 165,
    treeY: 368,
    nameAr: 'هود',
    nameEn: 'Hud',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'نبي قوم عاد بالأحقاف',
    titleEn: 'Prophet to the People of ‘Ad',
    lineageAr: 'هود بن شالخ بن أرفخشذ بن سام بن نوح عليه السلام',
    lineageEn: 'Hud, descendant of Sam (Shem), son of Prophet Nuh',
    nationAr: 'قوم عاد الأولى (إرم ذات العماد)',
    nationEn: 'The mighty people of ‘Ad (Iram of the lofty pillars)',
    regionAr: 'الأحقاف بين عُمان وحضرموت بجنوب الجزيرة العربية',
    regionEn: 'Al-Ahqaf (winding sand dunes between Oman and Hadramawt in Southern Arabia)',
    mentionsInQuran: 7,
    summaryAr:
      'نبيّ عربي كريم بُعث إلى قوم عاد الذين اغترّوا بقوة أجسادهم وعمارتهم وقالوا: من أشدّ منا قوة؟ فواجه طغيانهم بالتوكل التام على الله.',
    summaryEn:
      'An Arabian Prophet sent to the powerful people of ‘Ad who boasted of unmatched strength; he stood alone with absolute reliance on Allah.',
    biographyAr: [
      'أعطى الله قوم عاد بسطة في الأجسام وبراعة في العمران والقصور والمصانع بالأحقاف، لكنهم جحدوا النعمة وعبدوا الأوثان وتجبّروا في الأرض.',
      'فبعث الله إليهم أخاهم هوداً عليه السلام يدعوهم بالحكمة والرفق إلى شكر النعمة وعبادة الله وحده، ويذكّرهم أن الله هو الذي خلقهم وهو أشدّ منهم قوة.',
      'أعلن هود ثباته وتحدّيه السلمي المطمئن: ﴿إِنِّي تَوَكَّلْتُ عَلَى اللَّهِ رَبِّي وَرَبِّكُم﴾، ولما أصرّوا على الكبر والاستعجال أرسل الله عليهم ريحاً صرصراً عاتية سبع ليالٍ وثمانية أيام حسوماً، ونجّى هوداً والمؤمنين برحمته.'
    ],
    biographyEn: [
      'Blessed with towering architecture and physical might in Al-Ahqaf, the people of ‘Ad grew arrogant, oppressed others, and asked: “Who is mightier than us in strength?”',
      'Allah sent their noble brother Hud to call them to gratitude, humility, and pure Tawhid, reminding them that their Creator is far mightier than they.',
      'When they persisted in pride, Hud placed full trust in Allah. A fierce, freezing wind raged for seven nights and eight days, sweeping away their tyranny while Allah saved Hud and the believers.'
    ],
    miraclesAr: [
      'ثباته الفردي المعجز أمام أمة جبارة وعجزهم عن إيذائه بحفظ الله له.',
      'نجاته ومن آمن معه من الريح الصرصر العاتية التي اقتلعت عاداً من جذورها.'
    ],
    miraclesEn: [
      'Divinely protected while standing steadfast alone against a tyrannical empire.',
      'Miraculous rescue of Hud and the believers from the devastating gale.'
    ],
    lessonsAr: [
      'القوة المادية والحضارية بلا إيمان ولا أخلاق تنقلب وبالاً على أصحابها.',
      'التوكل الحقيقي على الله يمنح المؤمن شجاعةً لا تهتز أمام أي جبروت.'
    ],
    lessonsEn: [
      'Material power without humility and justice collapses from within.',
      'Sincere reliance on Allah (Tawakkul) frees the heart from all worldly fear.'
    ],
    quranVerse: {
      surah: 11,
      fromAyah: 56,
      arabicText: 'إِنِّي تَوَكَّلْتُ عَلَى اللَّهِ رَبِّي وَرَبِّكُم ۚ مَّا مِن دَابَّةٍ إِلَّا هُوَ آخِذٌ بِنَاصِيَتِهَا ۚ إِنَّ رَبِّي عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ',
      referenceAr: 'سورة هود · الآية ٥٦',
      referenceEn: 'Surah Hud · Ayah 56',
      translationEn: 'Indeed, I have relied upon Allah, my Lord and your Lord. There is no creature except that He holds its forelock. Indeed, my Lord is on a straight path.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة هود والأحقاف',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Hud & Al-Ahqaf',
    keywords: ['هود', 'عاد', 'الاحقاف', 'الأحقاف', 'ارم', 'الريح', 'hud', 'ad', 'ahqaf'],
  },
  {
    id: 'salih',
    order: 5,
    isUlulAzm: false,
    era: 'arab_ancient',
    treeBranch: 'arab_ancient',
    treeParentId: 'hud',
    treeX: 165,
    treeY: 472,
    nameAr: 'صالح',
    nameEn: 'Salih',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'نبي قوم ثمود وصاحب آية الناقة',
    titleEn: 'Prophet to Thamud & Sign of the She-Camel',
    lineageAr: 'صالح بن عبيد بن ماسح من ذرية سام بن نوح عليه السلام',
    lineageEn: 'Salih, from the ancient Arabian lineage of Sam son of Nuh',
    nationAr: 'قوم ثمود (أصحاب الحِجر)',
    nationEn: 'The people of Thamud (dwellers of Al-Hijr)',
    regionAr: 'الحِجر (مدائن صالح) بين الحجاز وتبوك شمال غرب الجزيرة العربية',
    regionEn: 'Al-Hijr (Mada’in Salih) in northwestern Arabia between Madinah and Tabuk',
    mentionsInQuran: 9,
    summaryAr:
      'نبيّ عربي بُعث إلى ثمود الذين كانوا ينحتون من الجبال بيوتاً، فأيّده الله بمعجزة الناقة التي خرجت من الصخرة الصماء حجةً قاطعة.',
    summaryEn:
      'An Arabian Prophet sent to Thamud, skilled carvers of mountain homes; Allah confirmed his message with the miraculous She-Camel emerging from solid rock.',
    biographyAr: [
      'أخلف الله ثمود من بعد عاد، فنبغوا في نحت القصور والبيوت في قلب الجبال الصخرية بالحِجر، لكنهم انحرفوا عن التوحيد، فبعث الله إليهم أخاهم صالحاً عليه السلام وكان فيهم مرجوّاً لعقله وحكمته.',
      'طلب قومه آيةً حسّية تعجز البشر، فدعا صالح ربه فأخرج الله لهم من صخرة صماء ناقةً عشراء مباركة، وجعل لها شِرب يوم ولهم شِرب يوم معلوم، وحذّرهم من مسّها بسوء.',
      'لكن تسعة رهط مفسدين تآمروا وعقروا الناقة استكباراً، فأنذرهم صالح بتمتّع ثلاثة أيام ثم جاءتهم الصيحة والرجفة، ونجّى الله صالحاً ومن آمن معه برحمته.'
    ],
    biographyEn: [
      'Succeeding ‘Ad, the people of Thamud carved grand residences into the rocky cliffs of Al-Hijr. Allah sent their respected kinsman Salih to call them back to worship Him alone.',
      'Demanding a decisive miracle, they witnessed a blessed she-camel emerge from solid rock—assigned alternate days to drink from their well as a test of reverence and justice.',
      'Nine corrupt conspirators hamstrung the she-camel in defiance. After three days of warning, a mighty blast overtook the wrongdoers while Allah saved Salih and the believers.'
    ],
    miraclesAr: [
      'إخراج ناقة الله العشراء العظيمة من صخرة صماء بقدرة الله تعالى.',
      'إدرارها لبناً وفيراً يكفي أهل القرية في يوم شِربها.',
      'صدق إنذاره بإمهالهم ثلاثة أيام ثم وقوع العذاب في الموعد المحدد.'
    ],
    miraclesEn: [
      'The miraculous emergence of a living she-camel from solid mountain rock.',
      'Abundant milk sustaining the community alongside her allotted drinking day.',
      'Exact fulfillment of the three-day warning and divine deliverance of the faithful.'
    ],
    lessonsAr: [
      'طلب المعجزات لا ينفع قلباً مغلقاً بالكبر؛ إنما ينفع الصدق في طلب الهداية.',
      'فساد القلة المترفة إذا سكت عنه المجتمع يجرّ الهلاك على الجميع.'
    ],
    lessonsEn: [
      'Miracles do not guide an arrogant heart; sincerity opens the eye to truth.',
      'Silently tolerating a corrupt faction imperils the moral fabric of an entire society.'
    ],
    quranVerse: {
      surah: 11,
      fromAyah: 61,
      arabicText: 'هُوَ أَنشَأَكُم مِّنَ الْأَرْضِ وَاسْتَعْمَرَكُمْ فِيهَا فَاسْتَغْفِرُوهُ ثُمَّ تُوبُوا إِلَيْهِ ۚ إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ',
      referenceAr: 'سورة هود · الآية ٦١',
      referenceEn: 'Surah Hud · Ayah 61',
      translationEn: 'He has produced you from the earth and settled you in it, so ask forgiveness of Him and then repent to Him. Indeed, my Lord is near and responsive.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة الأعراف وهود والشعراء',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Al-A‘raf, Hud & Ash-Shu‘ara',
    keywords: ['صالح', 'ثمود', 'الناقة', 'مدائن صالح', 'الحجر', 'salih', 'thamud', 'camel'],
  },
  {
    id: 'ibrahim',
    order: 6,
    isUlulAzm: true,
    era: 'abrahamic_roots',
    treeBranch: 'abraham_core',
    treeParentId: 'nuh',
    treeX: 540,
    treeY: 382,
    nameAr: 'إبراهيم',
    nameEn: 'Ibrahim (Abraham)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'خليل الله وأبو الأنبياء وثاني أولي العزم',
    titleEn: 'Friend of Allah (Khalil), Father of Prophets & Ulul-Azm',
    lineageAr: 'إبراهيم بن تارخ (آزر) من ذرية سام بن نوح عليه السلام',
    lineageEn: 'Ibrahim, descendant of Sam son of Nuh; patriarch of both Ishmaelite & Israelite prophetic lines',
    nationAr: 'قوم بابل (النمرود) وأهل حران والشام ومصر ومكة',
    nationEn: 'People of Babylon (Nimrod), Harran, Levant, Egypt & Makkah',
    regionAr: 'بابل بالعراق، ثم هاجر إلى الشام وفلسطين ومصر ومكة المكرمة حيث رفع قواعد الكعبة',
    regionEn: 'Born in Babylon (Iraq), migrated through Syria, Palestine, Egypt, and Makkah where he raised the Ka‘bah',
    mentionsInQuran: 69,
    revealedBookAr: 'صحف إبراهيم عليه السلام',
    revealedBookEn: 'Scrolls of Ibrahim (Suhuf Ibrahim)',
    summaryAr:
      'خليل الرحمن وأبو الأنبياء وإمام الحنفاء؛ حطّم الأصنام بالحجة والبرهان، ونجّاه الله من النار، ورفع قواعد البيت الحرام مع ابنه إسماعيل.',
    summaryEn:
      'Khalilullah (Intimate Friend of Allah) and Father of Prophets; championed pure monotheism with serene logic, was saved from the fire, and built the Ka‘bah with Ismail.',
    biographyAr: [
      'نشأ إبراهيم عليه السلام في بيئة غارقة في عبادة الكواكب والأصنام ببابل، لكنه أوتي رشده من قبلُ؛ فناظر قومه وأباه بأرقّ أدب وأقوى حجة، وحاجّ النمرود الذي ادّعى الربوبية فأفحمه بحجة الشمس والمشرق.',
      'لما ألقاه قومه في نار عظيمة أوقدوها أياماً، ثبت على التوكل وقال: «حسبنا الله ونعم الوكيل»، فأمر الله النار: ﴿يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ﴾، فخرج سالماً لم يمسّه أذى.',
      'هاجر إلى ربه فطاف بالشام وفلسطين ومصر، ورزقه الله على الكبر إسماعيل وإسحاق، وابتُلي في قلبه بترك هاجر وإسماعيل بوادٍ غير ذي زرع ثم برؤيا الذبح فسلّم لأمر الله ففداه الله بذبح عظيم، ورفع مع ابنه إسماعيل قواعد الكعبة المشرفة ودعا ببعثة خاتم النبيين محمد ﷺ.'
    ],
    biographyEn: [
      'Growing up in Babylon amid idol and star worship, Ibrahim used clear reason and gentle compassion to debate his father, his people, and the tyrant Nimrod—exposing the helplessness of false gods.',
      'Cast into a towering bonfire, Ibrahim declared “Sufficient for us is Allah,” and Allah commanded the fire to become coolness and safety for him.',
      'Migrating for Allah’s sake across the Levant, Egypt, and Makkah, he passed supreme tests of devotion, was blessed in old age with Ismail and Ishaq, built the Sacred Ka‘bah, and prayed for the final Messenger ﷺ to arise from his descendants.'
    ],
    miraclesAr: [
      'جعل الله النار العظيمة برداً وسلاماً عليه دون أن تحرق منه شعرة.',
      'إحياء الطيور الأربعة المقطّعة على رؤوس الجبال أمام عينيه ليطمئن قلبه.',
      'تفجّر بئر زمزم لولده إسماعيل وأمه هاجر ببركة دعائه وتوكله.'
    ],
    miraclesEn: [
      'The roaring furnace transformed into coolness and peace around him.',
      'The four birds miraculously revived and flew back to him by Allah’s command.',
      'The miraculous spring of Zamzam emerging in the barren valley of Makkah.'
    ],
    lessonsAr: [
      'التوحيد يقوم على البرهان العقلي والأدب الرفيع مع المخالفين ولو كانوا أقرب الناس.',
      'التسليم الكامل لأمر الله يورث أعظم العطاء والبركة والذكر الحسن إلى يوم القيامة.',
      'إبراهيم عليه السلام أمة وحده في الكرم والرحمة والأوبة والتوكل.'
    ],
    lessonsEn: [
      'True faith unites luminous intellect, courtesy in dialogue, and courageous conviction.',
      'Wholehearted surrender to Allah turns the hardest trials into lasting legacy.',
      'Hospitality, mercy, and gratitude are the hallmarks of a prophetic heart.'
    ],
    quranVerse: {
      surah: 21,
      fromAyah: 69,
      arabicText: 'قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ',
      referenceAr: 'سورة الأنبياء · الآية ٦٩',
      referenceEn: 'Surah Al-Anbiya · Ayah 69',
      translationEn: 'We said: O fire, be coolness and safety upon Ibrahim.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة البقرة وإبراهيم والأنبياء والصافات',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Al-Baqarah, Ibrahim & Al-Anbiya',
    keywords: ['إبراهيم', 'ابراهيم', 'خليل الله', 'أبو الأنبياء', 'النار', 'الكعبة', 'النمرود', 'اولو العزم', 'ibrahim', 'abraham'],
  },
  {
    id: 'lut',
    order: 7,
    isUlulAzm: false,
    era: 'abrahamic_roots',
    treeBranch: 'levant_arabia',
    treeParentId: 'ibrahim',
    treeX: 255,
    treeY: 576,
    nameAr: 'لوط',
    nameEn: 'Lut (Lot)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'نبي العفة والفطرة السليمة',
    titleEn: 'Prophet of Moral Purity & Human Nature',
    lineageAr: 'لوط بن هاران بن تارخ (ابن أخي نبي الله إبراهيم عليه السلام)',
    lineageEn: 'Lut son of Haran, nephew and devoted companion of Prophet Ibrahim',
    nationAr: 'أهل سدوم وعمورة (قرى الغور)',
    nationEn: 'The people of Sodom and the cities of the plain',
    regionAr: 'منطقة البحر الميت (غور الأردن وفلسطين)',
    regionEn: 'The Dead Sea basin (Jordan Valley / Palestine)',
    mentionsInQuran: 27,
    summaryAr:
      'ابن أخي إبراهيم وأول من آمن له من الرجال؛ بعثه الله إلى قرى سدوم للدفاع عن الفطرة السليمة والأخلاق والطهارة.',
    summaryEn:
      'Nephew of Ibrahim and first man to believe in him; sent to the cities of Sodom to defend human dignity, moral purity, and natural righteousness.',
    biographyAr: [
      'آمن لوط عليه السلام لعمّه إبراهيم وهاجر معه إلى بلاد الشام، فاصطفاه الله بالنبوة والرسالة وأرسله إلى أهل سدوم وقرى الغور التي انتشرت فيها فاحشة لم يسبقهم بها أحد من العالمين مع قطع السبيل وظلم الضيفان.',
      'صبر لوط على أذى قومه وتهديدهم بإخراجه لأنهم أناس يتطهرون، وظل يدعوهم إلى الطهارة والعفة والزواج السليم.',
      'زاره الملائكة الكرام في صورة ضيوف حسان الوجوه، فأمروا لوطاً أن يسري بأهله بقطع من الليل، وجعل الله عالي تلك القرى سافلها وأمطر عليها حجارة من سجيل، ونجّى لوطاً وأهله المؤمنين.'
    ],
    biographyEn: [
      'Believing in his uncle Ibrahim and migrating with him to the Levant, Lut was appointed Prophet to the towns of Sodom where unprecedented immorality and highway cruelty prevailed.',
      'Despite ridicule and threats of expulsion solely because he and his followers sought purity, Lut persistently called them back to clean family life and respect for travelers.',
      'Angels visited him in human form, guided him to depart with the believers by night, and overturned the corrupt towns as a lasting moral warning.'
    ],
    miraclesAr: [
      'طمس الله أعين المعتدين على بيته وضيفانه من الملائكة.',
      'نجاته وأهله المؤمنين قبل قلب القرى وإمطارها بحجارة من سجيل.'
    ],
    miraclesEn: [
      'The aggressors outside his home were miraculously blinded.',
      'Safe midnight deliverance of Lut and the believers before the cities’ overthrow.'
    ],
    lessonsAr: [
      'حماية الفطرة والأخلاق والأسرة السليمة مسؤولية جماعية لا يصح التهاون فيها.',
      'كرم الضيافة والغيرة على العرض والشرف من أصول شرائع الأنبياء جميعاً.'
    ],
    lessonsEn: [
      'Preserving moral purity and healthy family foundations protects societies from decay.',
      'Honoring guests and standing firm for decency are timeless prophetic values.'
    ],
    quranVerse: {
      surah: 21,
      fromAyah: 74,
      arabicText: 'وَلُوطًا آتَيْنَاهُ حُكْمًا وَعِلْمًا وَنَجَّيْنَاهُ مِنَ الْقَرْيَةِ الَّتِي كَانَت تَّعْمَلُ الْخَبَائِثَ',
      referenceAr: 'سورة الأنبياء · الآية ٧٤',
      referenceEn: 'Surah Al-Anbiya · Ayah 74',
      translationEn: 'And to Lut We gave judgment and knowledge, and We saved him from the city that was committing wicked deeds.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة هود والحجر والشعراء',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Hud, Al-Hijr & Ash-Shu‘ara',
    keywords: ['لوط', 'سدوم', 'البحر الميت', 'العفة', 'lut', 'lot', 'sodom'],
  },
  {
    id: 'ismail',
    order: 8,
    isUlulAzm: false,
    era: 'abrahamic_roots',
    treeBranch: 'ishmael_line',
    treeParentId: 'ibrahim',
    treeX: 880,
    treeY: 505,
    nameAr: 'إسماعيل',
    nameEn: 'Ismail (Ishmael)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'الذبيح وصادق الوعد وشريك بناء الكعبة',
    titleEn: 'The Patient Son, Keeper of Promise & Co-Builder of the Ka‘bah',
    lineageAr: 'إسماعيل بن إبراهيم الخليل وأمه السيدة هاجر المصرية · جد النبي محمد ﷺ',
    lineageEn: 'Firstborn son of Prophet Ibrahim and Hajar of Egypt; direct forefather of Prophet Muhammad ﷺ',
    nationAr: 'قبيلة جرهم وأهل مكة واليمن وجزيرة العرب',
    nationEn: 'Tribe of Jurhum, people of Makkah, and southern Arabia',
    regionAr: 'مكة المكرمة والحجاز حيث عمّر البيت الحرام',
    regionEn: 'Makkah al-Mukarramah and the Hijaz',
    mentionsInQuran: 12,
    summaryAr:
      'الابن البكر لإبراهيم عليه السلام؛ برّ أباه في أعظم ابتلاء، وتفجّرت تحت قدميه زمزم، ورفع مع أبيه قواعد الكعبة، ومن نسله أشرق نور خاتم الأنبياء محمد ﷺ.',
    summaryEn:
      'Firstborn of Ibrahim; showed extraordinary filial obedience and patience, blessed with the Zamzam spring, co-built the Ka‘bah, and fathered the lineage culminating in Prophet Muhammad ﷺ.',
    biographyAr: [
      'بشّر الله إبراهيم بإسماعيل غلاماً حليماً من السيدة هاجر، وأمره أن يسكنهما بمكة عند البيت المحرم قبل أن يكون فيها زرع ولا ماء، ففجّر الله لهما بئر زمزم استجابةً لتوكل هاجر وسعيها بين الصفا والمروة.',
      'ولما بلغ معه السعي رأى إبراهيم رؤيا الذبح، فاستجاب إسماعيل بأسمى آيات البرّ والتسليم: ﴿يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّابِرِينَ﴾، ففداه الله بذبح عظيم وصارت سنة الأضحية خالدة في الأمة.',
      'تعلّم العربية الفصحى من قبيلة جرهم، وشارك والده في بناء الكعبة المشرفة وهو يدعو: ﴿رَبَّنَا تَقَبَّلْ مِنَّا﴾، ووصفه الله بأنه كان صادق الوعد وكان يأمر أهله بالصلاة والزكاة وكان عند ربه مرضياً.'
    ],
    biographyEn: [
      'Born to Ibrahim and Hajar, young Ismail was settled in the barren valley of Makkah where Allah caused the blessed spring of Zamzam to gush forth after Hajar’s faithful striving between Safa and Marwah.',
      'When Ibrahim shared his dream of sacrifice, Ismail answered with sublime composure and filial devotion: “O my father, do as you are commanded; you will find me, Allah willing, among the steadfast”—whereupon Allah ransomed him with a great sacrifice.',
      'Fluent in classical Arabic, Ismail assisted his father in raising the foundations of the Ka‘bah, honored every promise he made, and guided his household in prayer and charity.'
    ],
    miraclesAr: [
      'تفجّر عين زمزم المباركة تحت قدميه بإذن الله ودوامها إلى يوم القيامة.',
      'فداؤه بكبش عظيم من السماء بعد تمام التسليم والصدق في الابتلاء.'
    ],
    miraclesEn: [
      'The miraculous spring of Zamzam emerging at his heels and flowing ever since.',
      'Divine ransom after his and Ibrahim’s complete submission to Allah’s test.'
    ],
    lessonsAr: [
      'برّ الوالدين والوفاء بالوعد من أعظم صفات أهل الصلاح والنبوة.',
      'بناء الأسرة الصالحة على الصلاة والزكاة يثمر بركة تمتد لأجيال وقرون.'
    ],
    lessonsEn: [
      'Filial devotion and keeping one’s word are pillars of prophetic character.',
      'Nurturing a household upon prayer and charity creates blessings that span centuries.'
    ],
    quranVerse: {
      surah: 19,
      fromAyah: 54,
      toAyah: 55,
      arabicText: 'وَاذْكُرْ فِي الْكِتَابِ إِسْمَاعِيلَ ۚ إِنَّهُ كَانَ صَادِقَ الْوَعْدِ وَكَانَ رَسُولًا نَّبِيًّا ۝ وَكَانَ يَأْمُرُ أَهْلَهُ بِالصَّلَاةِ وَالزَّكَاةِ وَكَانَ عِندَ رَبِّهِ مَرْضِيًّا',
      referenceAr: 'سورة مريم · الآيتان ٥٤–٥٥',
      referenceEn: 'Surah Maryam · Ayat 54–55',
      translationEn: 'And mention in the Book, Ismail. Indeed, he was true to his promise, and he was a messenger and a prophet. And he used to enjoin on his people prayer and zakah and was to his Lord pleasing.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · صحيح البخاري (قصة هاجر وإسماعيل)',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Sahih al-Bukhari',
    keywords: ['إسماعيل', 'اسماعيل', 'زمزم', 'هاجر', 'الذبيح', 'الكعبة', 'صادق الوعد', 'ismail', 'ishmael', 'zamzam'],
  },
  {
    id: 'ishaq',
    order: 9,
    isUlulAzm: false,
    era: 'abrahamic_roots',
    treeBranch: 'isaac_line',
    treeParentId: 'ibrahim',
    treeX: 540,
    treeY: 496,
    nameAr: 'إسحاق',
    nameEn: 'Ishaq (Isaac)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'الغلام العليم وأصل أنبياء بني إسرائيل',
    titleEn: 'The Knowledgeable Son & Patriarch of Bani Israel',
    lineageAr: 'إسحاق بن إبراهيم الخليل وأمه السيدة سارة عليها السلام',
    lineageEn: 'Son of Prophet Ibrahim and Sarah; father of Prophet Yaqub',
    nationAr: 'أهل الشام وفلسطين (كنعان)',
    nationEn: 'Inhabitants of Palestine and Greater Syria (Canaan)',
    regionAr: 'فلسطين (الخليل وبئر السبع والشام)',
    regionEn: 'Palestine (Hebron / Al-Khalil and the Levant)',
    mentionsInQuran: 17,
    summaryAr:
      'الغلام العليم الذي بشّرت به الملائكة إبراهيم وسارة على الكبر، بارك الله فيه وفي ذريته فكان من نسله سلسلة أنبياء بني إسرائيل الكرام.',
    summaryEn:
      'The wise son announced by angels to Ibrahim and Sarah in their old age; blessed by Allah as the patriarch through whom the Israelite Prophets arose.',
    biographyAr: [
      'بشّرت الملائكة إبراهيم وزوجه سارة بإسحاق عليه السلام وهو غلام عليم، ومن وراء إسحاق يعقوب، فكانت ولادته آيةً باهرة في قدرة الله تعالى ورحمته بالصابرين.',
      'نشأ إسحاق في بيت النبوة الخليلية على التوحيد والخشية وإقام الصلاة وإيتاء الزكاة، وحمل رسالة أبيه في بلاد الشام وفلسطين يدعو الناس إلى الهداية وفعل الخيرات.',
      'بارك الله في ذريته فأخرج منهم الأنبياء الصالحين ابتداءً بابنه يعقوب وحفيده يوسف عليهما السلام، وأثنى الله عليهم في القرآن أنهم أولو الأيدي والأبصار.'
    ],
    biographyEn: [
      'Announced by angelic guests to elderly Ibrahim and Sarah, Ishaq’s very birth was a living sign of divine mercy and power.',
      'Raised in Ibrahim’s household of hospitality and devotion, Ishaq carried the message of pure monotheism across Palestine and the Levant.',
      'Allah blessed his lineage with generations of Prophets beginning with his son Yaqub and grandson Yusuf, praising them for strength in worship and clarity of vision.'
    ],
    miraclesAr: [
      'ولادته المعجزة من أب شيخ كبير وأم عجوز عقيم ببشارة الملائكة.',
      'البركة الممتدة في عقبه بسلسلة أنبياء بني إسرائيل.'
    ],
    miraclesEn: [
      'Miraculous birth to elderly parents previously unable to bear children.',
      'Lasting prophetic blessing granted across his righteous descendants.'
    ],
    lessonsAr: [
      'لا يأس من رحمة الله مهما تأخرت الأسباب؛ فالله يهب على الكبر ما تعجز عنه الموازين.',
      'الإمامة في الدين تُنال بالصبر واليقين والسبق إلى الخيرات.'
    ],
    lessonsEn: [
      'Never despair of Allah’s mercy regardless of age or worldly impossibility.',
      'Spiritual leadership is earned through patience, certainty, and service.'
    ],
    quranVerse: {
      surah: 21,
      fromAyah: 72,
      toAyah: 73,
      arabicText: 'وَوَهَبْنَا لَهُ إِسْحَاقَ وَيَعْقُوبَ نَافِلَةً ۖ وَكُلًّا جَعَلْنَا صَالِحِينَ ۝ وَجَعَلْنَاهُمْ أَئِمَّةً يَهْدُونَ بِأَمْرِنَا',
      referenceAr: 'سورة الأنبياء · الآيتان ٧٢–٧٣',
      referenceEn: 'Surah Al-Anbiya · Ayat 72–73',
      translationEn: 'And We gave him Ishaq and Yaqub in addition, and all of them We made righteous. And We made them leaders guiding by Our command.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة هود والصافات والأنبياء',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Hud & Al-Anbiya',
    keywords: ['إسحاق', 'اسحاق', 'سارة', 'الخليل', 'بني اسرائيل', 'ishaq', 'isaac'],
  },
  {
    id: 'yaqub',
    order: 10,
    isUlulAzm: false,
    era: 'abrahamic_roots',
    treeBranch: 'isaac_line',
    treeParentId: 'ishaq',
    treeX: 540,
    treeY: 590,
    nameAr: 'يعقوب',
    nameEn: 'Yaqub (Jacob)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'إسرائيل (عبد الله) وصاحب الصبر الجميل',
    titleEn: 'Israel (Servant of Allah) & Exemplar of Beautiful Patience',
    lineageAr: 'يعقوب بن إسحاق بن إبراهيم عليهم السلام',
    lineageEn: 'Son of Prophet Ishaq, grandson of Prophet Ibrahim; father of the Twelve Tribes',
    nationAr: 'بنو إسرائيل وأهل الشام ثم مصر',
    nationEn: 'His descendants (Bani Israel) in the Levant and later Egypt',
    regionAr: 'فلسطين (أرض كنعان) ثم انتقل في آخر حياته إلى مصر بضيافة ابنه يوسف',
    regionEn: 'Palestine (Canaan) and later reunited with his family in Egypt',
    mentionsInQuran: 16,
    summaryAr:
      'النبي الكريم ابن الكريم، لُقّب بإسرائيل (أي عبد الله)، ضرب أروع الأمثلة في الصبر الجميل وحسن الظن بالله رغم فقد يوسف عشرات السنين.',
    summaryEn:
      'Noble son of Prophets, titled Israel (Servant of Allah); modeled “beautiful patience” and unbroken hope in Allah through decades of separation from Yusuf.',
    biographyAr: [
      'نشأ يعقوب عليه السلام في بيت جده إبراهيم وأبيه إسحاق، ورزقه الله اثني عشر ولداً هم الأسباط، وكان أحبهم إليه يوسف وأخوه الشقيق لما رآه فيهما من سيما الصلاح والنبوة.',
      'ابتلي بفراق يوسف دهراً طويلاً حتى ابيضّت عيناه من الحزن وهو كظيم، ومع ذلك لم يشْكُ إلا إلى الله قائلاً: ﴿إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ﴾، وظل يزرع الأمل في قلوب بنيه: ﴿وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ﴾.',
      'كافأ الله صبره الجميل فردّ إليه بصره بقميص يوسف وجمع شمله بأسرته في مصر، وأوصى بنيه عند وفاته بوصية التوحيد الخالدة: ﴿مَا تَعْبُدُونَ مِن بَعْدِي﴾.'
    ],
    biographyEn: [
      'Raised in the prophetic household of Ishaq and Ibrahim, Yaqub was blessed with twelve sons, sensing early the spiritual light within Yusuf.',
      'Tested by decades of grief over Yusuf until his eyes turned white with sorrow, he complained only to Allah and taught his sons never to despair of Allah’s soothing mercy.',
      'Allah rewarded his patience by restoring his sight via Yusuf’s shirt and reuniting the entire family in Egypt, where Yaqub’s final dying counsel anchored his children firmly in Islam.'
    ],
    miraclesAr: [
      'إحساسه بريح يوسف من مسافة بعيدة قبل وصول البشير.',
      'ارتداد بصره سليماً فور إلقاء قميص يوسف على وجهه بإذن الله.'
    ],
    miraclesEn: [
      'Perceiving the scent of Yusuf from afar before the caravan arrived.',
      'Complete restoration of his eyesight when Yusuf’s shirt touched his face.'
    ],
    lessonsAr: [
      'الصبر الجميل لا ينافي الحزن البشري، بل يعني ألا يخرج اللسان بسخط وأن تُرفع الشكوى إلى الله وحده.',
      'أعظم ما يورّثه الأب لأبنائه عند الموت هو التثبيت على العقيدة والتوحيد.'
    ],
    lessonsEn: [
      'Beautiful patience allows sincere human tears while keeping the heart anchored in trust.',
      'A parent’s greatest legacy is anchoring their children in faith and devotion.'
    ],
    quranVerse: {
      surah: 12,
      fromAyah: 86,
      arabicText: 'قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ',
      referenceAr: 'سورة يوسف · الآية ٨٦',
      referenceEn: 'Surah Yusuf · Ayah 86',
      translationEn: 'He said: I only complain of my suffering and my grief to Allah, and I know from Allah that which you do not know.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة يوسف وسورة البقرة',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Yusuf & Al-Baqarah',
    keywords: ['يعقوب', 'اسرائيل', 'إسرائيل', 'الصبر الجميل', 'الأسباط', 'yaqub', 'jacob'],
  },
  {
    id: 'yusuf',
    order: 11,
    isUlulAzm: false,
    era: 'abrahamic_roots',
    treeBranch: 'isaac_line',
    treeParentId: 'yaqub',
    treeX: 695,
    treeY: 676,
    nameAr: 'يوسف',
    nameEn: 'Yusuf (Joseph)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'الصدّيق والكريم ابن الكريم',
    titleEn: 'The Truthful & Noble Son of Noble Prophets',
    lineageAr: 'يوسف بن يعقوب بن إسحاق بن إبراهيم عليهم السلام',
    lineageEn: 'Yusuf son of Yaqub, son of Ishaq, son of Ibrahim',
    nationAr: 'أهل مصر وإخوته وبنو إسرائيل',
    nationEn: 'People of Egypt and the household of Yaqub',
    regionAr: 'وُلد بفلسطين ونشأ وولي خزائن الأرض في مصر المباركة',
    regionEn: 'Born in Palestine; rose from trial to administer the treasuries of Egypt',
    mentionsInQuran: 27,
    summaryAr:
      'صاحب «أحسن القصص» في القرآن؛ ارتقى بعفته وأمانته وحكمته من غيابت الجب وظلمة السجن إلى خزائن مصر، وعفا عن إخوته عفو الكرام.',
    summaryEn:
      'Subject of “the finest of narratives” in the Quran; rose through chastity, wisdom, and integrity from the pit and prison to stewardship over Egypt, forgiving his brothers with unmatched grace.',
    biographyAr: [
      'أكرمه الله بالرؤيا الصادقة صغيراً (أحد عشر كوكباً والشمس والقمر له ساجدين)، فابتُلي بغيابت الجب ثم الرق في مصر، لكنه أقام على الإحسان والعفة.',
      'لما راودته امرأة العزيز عن نفسه وتهيّأت كل أسباب الفتنة، اعتصم بالله قائلاً: ﴿مَعَاذَ اللَّهِ﴾، وآثر السجن على المعصية، فحوّل السجن إلى منبر للدعوة إلى التوحيد وتأويل الأحاديث بالحق.',
      'أظهر الله براءته وعلمه بتعبير رؤيا الملك عن السنين السبع، فاستأمنه الملك على خزائن الأرض فأنقذ مصر وجوارها من المجاعة بتخطيط اقتصادي رشيد، ثم جمع شمل والديه وإخوته وعفا عنهم بقوله الخالد: ﴿لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ يَغْفِرُ اللَّهُ لَكُمْ﴾.'
    ],
    biographyEn: [
      'Blessed with a prophetic childhood dream, Yusuf endured betrayal into a well and enslavement in Egypt, yet remained steadfast in excellence (Ihsan).',
      'Faced with intense temptation, he sought refuge in Allah and chose prison over sin—turning his prison cell into a sanctuary of compassion, monotheism, and dream interpretation.',
      'Vindicated openly, Yusuf devised a visionary seven-year agricultural plan that saved Egypt and neighboring lands from famine, eventually welcoming his parents and forgiving his brothers without reproach.'
    ],
    miraclesAr: [
      'تأويل الأحاديث وتعبير الرؤى بدقة وإلهام رباني.',
      'ردّ الله بصر أبيه يعقوب ببركة قميصه.',
      'إنقاذ أمة كاملة من سبع سنوات عجاف بحكمة وإدارة مباركة.'
    ],
    miraclesEn: [
      'Divinely inspired interpretation of dreams.',
      'Restoration of his father Yaqub’s sight through his shirt.',
      'Rescuing Egypt and surrounding lands from seven years of severe famine.'
    ],
    lessonsAr: [
      'العفة والأمانة في الخلوات هما مفتاح التمكين الحقيقي والبركة في الدنيا والآخرة.',
      'العفو عند المقدرة شيمة الأنبياء والكرام: ﴿إِنَّهُ مَن يَتَّقِ وَيَصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ﴾.',
      'التخطيط العلمي الرشيد والأمانة الإدارية عبادة تنقذ الأوطان.'
    ],
    lessonsEn: [
      'Chastity and integrity in private unlock honor and leadership in public.',
      'Forgiving when holding power heals broken hearts and families.',
      'Wise planning and trustworthy governance are forms of righteous service.'
    ],
    quranVerse: {
      surah: 12,
      fromAyah: 90,
      arabicText: 'إِنَّهُ مَن يَتَّقِ وَيَصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',
      referenceAr: 'سورة يوسف · الآية ٩٠',
      referenceEn: 'Surah Yusuf · Ayah 90',
      translationEn: 'Indeed, he who fears Allah and is patient—then indeed, Allah does not allow to be lost the reward of those who do good.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة يوسف الكاملة',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Yusuf',
    keywords: ['يوسف', 'مصر', 'الصديق', 'الجب', 'السجن', 'العفة', 'أحسن القصص', 'yusuf', 'joseph', 'egypt'],
  },
  {
    id: 'ayyub',
    order: 12,
    isUlulAzm: false,
    era: 'israelite_moses',
    treeBranch: 'levant_arabia',
    treeParentId: 'ishaq',
    treeX: 255,
    treeY: 676,
    nameAr: 'أيوب',
    nameEn: 'Ayyub (Job)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'إمام الصابرين والعبد الأوّاب',
    titleEn: 'Exemplar of Steadfast Patience',
    lineageAr: 'أيوب بن موص من ذرية العيص بن إسحاق بن إبراهيم عليهم السلام',
    lineageEn: 'Ayyub, descendant of Prophet Ishaq son of Prophet Ibrahim',
    nationAr: 'أهل حوران وبلاد الشام',
    nationEn: 'Inhabitants of Hauran in Greater Syria',
    regionAr: 'حوران ببلاد الشام (جنوب سوريا وشمال الأردن)',
    regionEn: 'Hauran region in the Levant (southern Syria / northern Jordan)',
    mentionsInQuran: 4,
    summaryAr:
      'ضرب أعظم مثل في الصبر والرضا وحسن الأدب مع الله عند فقد المال والولد والصحة، فأثنى الله عليه بقوله: ﴿إِنَّا وَجَدْنَاهُ صَابِرًا نِّعْمَ الْعَبْدُ إِنَّهُ أَوَّابٌ﴾.',
    summaryEn:
      'The supreme model of serene patience and etiquette with Allah through loss of wealth, children, and health—praised by Allah as “an excellent servant, ever turning back.”',
    biographyAr: [
      'كان أيوب عليه السلام ذا مال وفير وأهل وأولاد، كثير الشكر والإحسان للفقراء والأرامل والأيتام، فابتلاه الله بذهاب ماله وولده وبمرض شديد دام ثماني عشرة سنة، فلم يزده البلاء إلا حمداً وصبراً وذكراً.',
      'صبرت معه زوجه الصالحة تخدمه بوفاء نادر، وحين مسّه الضرّ نادَى ربه بأرقّ أدب الدعاء دون اعتراض: ﴿أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ﴾.',
      'فاستجاب الله له وأمره أن يضرب الأرض برجله فنبعت عين ماء بارد فاغتسل وشرب فذهب كل ما به من مرض، وردّ الله له أهله ومثلهم معهم وأمطر عليه جراداً من ذهب رحمةً وذكرى للعابدين.'
    ],
    biographyEn: [
      'Blessed with wealth, family, and generous charity toward the poor, Ayyub was tested with the loss of his possessions, children, and health for eighteen years—yet his tongue never ceased praising Allah.',
      'Supported by his faithful wife, he finally called upon Allah with matchless humility: “Indeed, adversity has touched me, and You are the Most Merciful of the merciful.”',
      'Allah answered immediately, commanding him to strike the earth so a cool healing spring gushed forth. His health, family, and blessings were restored twofold as a lasting mercy for all who remember.'
    ],
    miraclesAr: [
      'تفجّر عين الماء البارد الشافي بضربته الأرض برجله بإذن الله.',
      'شفاء جسده الكامل وعودة شبابه ومضاعفة أهله ورزقه.'
    ],
    miraclesEn: [
      'A miraculous cool spring gushing from the earth to heal him inside and out.',
      'Complete restoration of his health, family, and abundant blessings.'
    ],
    lessonsAr: [
      'الأدب مع الله في الدعاء عند الشدة سببٌ لتعجيل الفرج والرحمة.',
      'وفاء الزوجة الصالحة عند الابتلاء من أعظم نعم الدنيا.',
      'الابتلاء قد يكون لرفع الدرجات لا للعقوبة، وعاقبة الصبر فرجٌ مضاعف.'
    ],
    lessonsEn: [
      'Gentle humility in supplication opens the doors of relief.',
      'Loyal companionship during hardship is among life’s greatest blessings.',
      'Trials often elevate spiritual rank, and steadfast patience brings multiplied renewal.'
    ],
    quranVerse: {
      surah: 21,
      fromAyah: 83,
      toAyah: 84,
      arabicText: 'وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ ۝ فَاسْتَجَبْنَا لَهُ فَكَشَفْنَا مَا بِهِ مِن ضُرٍّ',
      referenceAr: 'سورة الأنبياء · الآيتان ٨٣–٨٤',
      referenceEn: 'Surah Al-Anbiya · Ayat 83–84',
      translationEn: 'And remember Ayyub when he called to his Lord: Indeed, adversity has touched me, and You are the Most Merciful of the merciful. So We responded to him and removed what afflicted him.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة الأنبياء وسورة ص',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Al-Anbiya & Sad',
    keywords: ['أيوب', 'ايوب', 'الصبر', 'الشفاء', 'الابتلاء', 'الضر', 'ayyub', 'job', 'patience'],
  },
  {
    id: 'shuayb',
    order: 13,
    isUlulAzm: false,
    era: 'israelite_moses',
    treeBranch: 'levant_arabia',
    treeParentId: 'ibrahim',
    treeX: 115,
    treeY: 676,
    nameAr: 'شعيب',
    nameEn: 'Shu‘ayb',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'خطيب الأنبياء ونبي العدالة الاقتصادية',
    titleEn: 'Orator of the Prophets & Champion of Fair Trade',
    lineageAr: 'شعيب بن ميكيل من ذرية مدين بن إبراهيم الخليل عليه السلام',
    lineageEn: 'Shu‘ayb, descendant of Midian son of Prophet Ibrahim',
    nationAr: 'أهل مدين وأصحاب الأيكة',
    nationEn: 'The people of Midian and dwellers of the Wood (Al-Aykah)',
    regionAr: 'مدين (شمال غرب الحجاز وجنوب الأردن قرب خليج العقبة)',
    regionEn: 'Midian (northwestern Hijaz and southern Jordan near the Gulf of Aqaba)',
    mentionsInQuran: 11,
    summaryAr:
      'خطيب الأنبياء لبلاغته وفصاحته؛ واجه الغشّ التجاري وتطفيف المكيال والميزان، وأسّس مبدأ الإصلاح الاقتصادي المرتبط بالتوحيد والأخلاق.',
    summaryEn:
      'Known as the Orator of the Prophets for his eloquence; confronted commercial fraud and dishonest weights, demonstrating that faith governs markets and economic justice.',
    biographyAr: [
      'بُعث شعيب عليه السلام إلى أهل مدين وأصحاب الأيكة الذين جمعوا بين الشرك والفساد المالي؛ إذ كانوا ينقصون المكيال والميزان ويبخسون الناس أشياءهم ويقعدون بكل صراط يهدّدون المارة.',
      'ناظرهم شعيب بلغة بليغة رحيمة، وربط بين الصلاة والإيمان وبين النزاهة المالية، فاستغربوا قائلين: ﴿أَصَلَاتُكَ تَأْمُرُكَ أَن نَّتْرُكَ مَا يَعْبُدُ آبَاؤُنَا أَوْ أَن نَّفْعَلَ فِي أَمْوَالِنَا مَا نَشَاءُ﴾.',
      'أعلن شعيب شعار المصلحين الخالد: ﴿إِنْ أُرِيدُ إِلَّا الْإِصْلَاحَ مَا اسْتَطَعْتُ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ﴾، ولما أصرّوا على الفساد أخذتهم الرجفة وعذاب يوم الظلة، ونجّى الله شعيباً والمؤمنين.'
    ],
    biographyEn: [
      'Sent to the commercial hubs of Midian and Al-Aykah, Shu‘ayb challenged both idolatry and systemic market fraud—cheating scales, undervaluing goods, and intimidating travelers.',
      'With stirring eloquence, he showed that true prayer and worship demand honesty in trade, prompting his people to marvel that his faith challenged their claim to do whatever they pleased with wealth.',
      'Declaring “I only intend reform as much as I am able, and my success is only through Allah,” he was saved with the believers when divine retribution overtook the defiant.'
    ],
    miraclesAr: [
      'بلاغته وفصاحته الباهرة التي لُقّب بها «خطيب الأنبياء».',
      'نجاته ومن معه من الرجفة وعذاب يوم الظلة التي أحرقت المكذبين.'
    ],
    miraclesEn: [
      'Extraordinary rhetorical clarity earning him the title “Orator of the Prophets.”',
      'Deliverance of Shu‘ayb and the believers from the quake and Day of the Shadow.'
    ],
    lessonsAr: [
      'الدين ليس معزولاً عن السوق والعمل؛ الأمانة في البيع والشراء والوزن أصلٌ من أصول الإيمان.',
      'الحلال القليل المبارك خير وأبقى من الكسب الحرام الوفير: ﴿بَقِيَّتُ اللَّهِ خَيْرٌ لَّكُمْ﴾.'
    ],
    lessonsEn: [
      'Faith and marketplace ethics are inseparable; fair weights and honesty are acts of worship.',
      'Blessed lawful earnings outlast every dishonest fortune.'
    ],
    quranVerse: {
      surah: 11,
      fromAyah: 88,
      arabicText: 'إِنْ أُرِيدُ إِلَّا الْإِصْلَاحَ مَا اسْتَطَعْتُ ۚ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ',
      referenceAr: 'سورة هود · الآية ٨٨',
      referenceEn: 'Surah Hud · Ayah 88',
      translationEn: 'I only intend reform as much as I am able. And my success is not but through Allah. Upon Him I have relied, and to Him I return.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة هود والأعراف والشعراء',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Hud, Al-A‘raf & Ash-Shu‘ara',
    keywords: ['شعيب', 'مدين', 'الأيكة', 'خطيب الأنبياء', 'الميزان', 'الإصلاح', 'shuayb', 'midian'],
  },
  {
    id: 'musa',
    order: 14,
    isUlulAzm: true,
    era: 'israelite_moses',
    treeBranch: 'isaac_line',
    treeParentId: 'yaqub',
    treeX: 540,
    treeY: 744,
    nameAr: 'موسى',
    nameEn: 'Musa (Moses)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'كليم الله وثالث أولي العزم',
    titleEn: 'Spoken to Directly by Allah (Kalimullah) & Ulul-Azm',
    lineageAr: 'موسى بن عمران من ذرية لاوي بن يعقوب بن إسحاق بن إبراهيم عليهم السلام',
    lineageEn: 'Musa son of ‘Imran, from the tribe of Levi son of Yaqub',
    nationAr: 'فرعون وملؤه وبنو إسرائيل',
    nationEn: 'Pharaoh, his court, and the Children of Israel',
    regionAr: 'مصر وسيناء المباركة (الطور والوادي المقدس طوى) ومدين',
    regionEn: 'Egypt, Midian, and blessed Sinai (Mount Tur & Sacred Valley of Tuwa)',
    mentionsInQuran: 136,
    revealedBookAr: 'التوراة والألواح',
    revealedBookEn: 'The Torah (Tawrah) & Tablets',
    summaryAr:
      'أكثر الأنبياء ذكراً في القرآن الكريم (١٣٦ مرة)؛ كلّمه الله تكليماً بسيناء، وأيّده بتسع آيات بينات، وواجه طغيان فرعون ففلق الله له البحر.',
    summaryEn:
      'The most frequently mentioned Prophet in the Quran (136 times); spoken to directly by Allah in Sinai, supported with nine clear signs, and delivered his people through the parted sea.',
    biographyAr: [
      'وُلد موسى عليه السلام في عام قتل فرعون لأبناء بني إسرائيل، فحفظه الله وألقى عليه محبته فتربّى في قصر فرعون نفسه وردّه الله إلى أمه كي تقرّ عينها، ثم هاجر إلى مدين عشر سنين في كنف الرجل الصالح.',
      'عند جبل الطور بالوادي المقدس طوى بسيناء، اصطفاه الله برسالته وكلّمه تكليماً وأيّده بمعجزتي العصا واليد البيضاء، وأشرك معه أخاه هارون، وأمرهما أن يأتيا فرعون ويقولا له قولاً ليناً.',
      'أظهر الله على يديه تسع آيات بينات، فآمن السحرة لما أدركوا الحق، وخرج موسى ببني إسرائيل ليلاً فلما تراءى الجمعان قال بثقة راسخة: ﴿كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ﴾، فانفلق البحر وغرق فرعون، وأنزل الله عليه التوراة هدىً ونوراً.'
    ],
    biographyEn: [
      'Born under Pharaoh’s decree against Israelite boys, infant Musa was miraculously preserved and raised inside Pharaoh’s own palace, then reunited with his mother before spending ten years in Midian.',
      'In the Sacred Valley of Tuwa in Sinai, Allah spoke directly to Musa, bestowed the miracles of the staff and radiant hand, appointed Harun as his partner, and instructed them to address Pharaoh with gentle speech.',
      'After nine manifest signs and the magicians’ conversion, Musa led the Israelites out of Egypt. Trapped before the sea, he declared “Never! Indeed, with me is my Lord; He will guide me”—the sea parted, Pharaoh perished, and the Torah was revealed.'
    ],
    miraclesAr: [
      'انقلاب العصا حيةً تسعى وابتلاعها سحر السحرة.',
      'خروج يده بيضاء من غير سوء آيةً للناظرين.',
      'انفلاق البحر اثني عشر طريقاً يبساً كالطود العظيم.',
      'تفجّر اثنتي عشرة عيناً من الحجر وظل الغمام والمن والسلوى.'
    ],
    miraclesEn: [
      'His staff transforming into a living serpent swallowing the magicians’ illusions.',
      'His hand emerging radiantly white without any harm.',
      'Parting the sea into dry paths towering like mountains.',
      'Twelve springs gushing from solid stone and shade of clouds in the desert.'
    ],
    lessonsAr: [
      'معية الله ويقين القلب («إن معي ربي سيهدين») يفتحان مخرجاً حين تُغلق كل الأسباب.',
      'تواضع العالم لطلب المزيد من العلم كما فعل موسى في رحلته مع الخضر عليه السلام.',
      'الدعوة تبدأ بالقول اللين والحجة الواضحة حتى مع أعتى الطغاة.'
    ],
    lessonsEn: [
      'Unwavering certainty in Allah’s companionship creates a path where none exists.',
      'True greatness stays humble in seeking deeper knowledge, as Musa showed with Al-Khidr.',
      'Truthful advocacy begins with gentle clarity even before tyrants.'
    ],
    quranVerse: {
      surah: 26,
      fromAyah: 62,
      arabicText: 'قَالَ كَلَّا ۖ إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ',
      referenceAr: 'سورة الشعراء · الآية ٦٢',
      referenceEn: 'Surah Ash-Shu‘ara · Ayah 62',
      translationEn: 'Musa said: No! Indeed, with me is my Lord; He will guide me.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة طه والقصص والأعراف والشعراء',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Ta-Ha, Al-Qasas & Al-A‘raf',
    keywords: ['موسى', 'موسي', 'كليم الله', 'فرعون', 'سيناء', 'الطور', 'العصا', 'التوراة', 'البحر', 'اولو العزم', 'musa', 'moses'],
  },
  {
    id: 'harun',
    order: 15,
    isUlulAzm: false,
    era: 'israelite_moses',
    treeBranch: 'isaac_line',
    treeParentId: 'musa',
    treeX: 385,
    treeY: 790,
    nameAr: 'هارون',
    nameEn: 'Harun (Aaron)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'الوزير الفصيح وشريك موسى في الرسالة',
    titleEn: 'The Eloquent Partner & Minister of Musa',
    lineageAr: 'هارون بن عمران (الشقيق الأكبر لنبي الله موسى عليه السلام)',
    lineageEn: 'Harun son of ‘Imran, elder brother of Prophet Musa',
    nationAr: 'فرعون وملؤه وبنو إسرائيل',
    nationEn: 'Pharaoh’s court and the Children of Israel',
    regionAr: 'مصر وسيناء المباركة',
    regionEn: 'Egypt and the Sinai Peninsula',
    mentionsInQuran: 20,
    summaryAr:
      'وهبه الله لموسى نبياً وزيراً فصيح اللسان رقيق القلب، حريصاً على وحدة الصف وجمع كلمة المؤمنين وتبليغ الرسالة بالرفق والحكمة.',
    summaryEn:
      'Granted to Musa as a prophet and eloquent minister; known for his gentle heart, clear speech, and deep concern for preserving unity among the believers.',
    biographyAr: [
      'لما أُرسل موسى عليه السلام دعا ربه أن يشدّ أزره بأخيه هارون لأنه أفصح منه لساناً، فوهب الله له النبوة إكراماً لأخيه، وكان هارون نعم السند والرفيق في مواجهة فرعون وتربية بني إسرائيل.',
      'استخلفه موسى في قومه عند ذهابه لميقات ربه أربعين ليلة، فلما فتن السامري بعضهم بعبادة العجل، قام هارون فيهم ناصحاً ومحذّراً بلطف وحزم: ﴿يَا قَوْمِ إِنَّمَا فُتِنتُم بِهِ وَإِنَّ رَبَّكُمُ الرَّحْمَٰنُ فَاتَّبِعُونِي وَأَطِيعُوا أَمْرِي﴾.',
      'ضرب أروع مثل في تقديم وحدة الأمة وتجنب الفتنة حتى عودة أخيه، فدعا موسى لهما معاً: ﴿رَبِّ اغْفِرْ لِي وَلِأَخِي وَأَدْخِلْنَا فِي رَحْمَتِكَ﴾.'
    ],
    biographyEn: [
      'When Musa asked Allah to strengthen him with his eloquent brother Harun, Allah bestowed prophethood upon Harun—making them an extraordinary team in confronting tyranny.',
      'Left in charge during Musa’s forty-night retreat on Mount Sinai, Harun firmly warned the people against the golden calf while wisely avoiding civil bloodshed until Musa returned.',
      'Musa prayed for Allah’s forgiveness and mercy upon them both, honoring Harun’s sincerity and devotion to unity.'
    ],
    miraclesAr: [
      'استجابة دعاء موسى بنبوته ومشاركته آيات الرسالة أمام فرعون.',
      'فصاحته البالغة ولين جانبه في قيادة القوم.'
    ],
    miraclesEn: [
      'Bestowed prophethood in direct response to Musa’s supplication.',
      'Remarkable eloquence and unifying calm in times of crisis.'
    ],
    lessonsAr: [
      'العمل الجماعي وتكامل المواهب (قوة موسى وفصاحة هارون) سنةٌ نبوية في النجاح.',
      'الأخوّة الصادقة أن تدعو لأخيك بالخير والرفعة وأن تشدّ أزره في المهام الجسيمة.'
    ],
    lessonsEn: [
      'Complementary teamwork multiplies impact more than solitary effort.',
      'True brotherhood desires honor and success for one’s sibling.'
    ],
    quranVerse: {
      surah: 28,
      fromAyah: 34,
      toAyah: 35,
      arabicText: 'وَأَخِي هَارُونُ هُوَ أَفْصَحُ مِنِّي لِسَانًا فَأَرْسِلْهُ مَعِيَ رِدْءًا يُصَدِّقُنِي ۖ إِنِّي أَخَافُ أَن يُكَذِّبُونِ ۝ قَالَ سَنَشُدُّ عَضُدَكَ بِأَخِيكَ',
      referenceAr: 'سورة القصص · الآيتان ٣٤–٣٥',
      referenceEn: 'Surah Al-Qasas · Ayat 34–35',
      translationEn: 'And my brother Harun is more fluent than me in tongue, so send him with me as support to confirm me. Allah said: We will strengthen your arm through your brother.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة طه والقصص والأعراف',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Ta-Ha & Al-Qasas',
    keywords: ['هارون', 'أخو موسى', 'الفصاحة', 'السامري', 'harun', 'aaron'],
  },
  {
    id: 'dhul-kifl',
    order: 16,
    isUlulAzm: false,
    era: 'israelite_moses',
    treeBranch: 'levant_arabia',
    treeParentId: 'ayyub',
    treeX: 255,
    treeY: 790,
    nameAr: 'ذو الكفل',
    nameEn: 'Dhul-Kifl',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'نبي الوفاء بالعهد والصبر وضبط الغضب',
    titleEn: 'Prophet of Kept Vows & Self-Mastery',
    lineageAr: 'قيل هو بِشر بن أيوب عليه السلام، وقيل من صالحي أنبياء بني إسرائيل بالشام',
    lineageEn: 'Classically identified by many historians as Bishr son of Prophet Ayyub in the Levant',
    nationAr: 'أهل الشام وبنو إسرائيل',
    nationEn: 'Inhabitants of the Levant and Bani Israel',
    regionAr: 'بلاد الشام (قرب دمشق وفلسطين)',
    regionEn: 'Greater Syria (Sham)',
    mentionsInQuran: 2,
    summaryAr:
      'نبيّ من الصابرين الأخيار، سُمّي بذي الكفل لأنه تكفّل لقومه بالعدل والقضاء وصيام النهار وقيام الليل وألا يغضب، فأوفى بعهده كاملاً.',
    summaryEn:
      'Praised in the Quran among the steadfast and righteous; titled Dhul-Kifl (“Possessor of the Pledge”) for faithfully fulfilling his vow of justice, devotion, and complete restraint of anger.',
    biographyAr: [
      'قرن الله تعالى ذكر ذي الكفل عليه السلام بإسماعيل وإدريس وإلياس واليسع في مواضع الثناء العظيم بالصبر والصلاح والخيرية في سورتي الأنبياء وص.',
      'ذكرت كتب التفسير وتاريخ الأنبياء أنه سُمّي «ذا الكفل» لأنه تكفّل بمسؤولية القضاء والعدل بين الناس على شروط شاقة: أن يصوم النهار ويقوم الليل ولا يغضب في الحكم، فصبر على ذلك ووفّى به أتم وفاء رغم محاولات الاستفزاز.',
      'أثبت بذلك أن القيادة والولاية أمانة ثقيلة لا يستحقها إلا صاحب الحلم والصدق وضبط النفس.'
    ],
    biographyEn: [
      'Mentioned alongside Ismail, Idris, and Al-Yasa‘ in the Quran as one of the patient, righteous, and chosen ones entered into Allah’s mercy.',
      'Classical exegetes explain his title “Dhul-Kifl” from his solemn pledge to judge justly among the people while fasting by day, praying by night, and never losing his temper—honoring every word despite relentless provocation.',
      'His example stands as a model of public integrity, emotional discipline, and keeping promises.'
    ],
    miraclesAr: [
      'ثباته الباهر في الحلم والعدل والوفاء بالعهد في أصعب مواقف الاستفزاز.',
      'شهادة القرآن الكريم له بالصبر وإدخاله في رحمة الله وفي زمرة الأخيار.'
    ],
    miraclesEn: [
      'Extraordinary self-restraint and unwavering justice under intense provocation.',
      'Explicit Quranic testimony to his patience, righteousness, and divine mercy.'
    ],
    lessonsAr: [
      'ضبط الغضب والوفاء بالعهود من أعظم صفات المؤمنين والقادة الصالحين.',
      'المسؤولية العامة تكليفٌ بالعدل والصبر وليست تشريفاً ولا امتيازاً.'
    ],
    lessonsEn: [
      'Mastering anger and honoring commitments are cornerstones of noble character.',
      'Leadership is a sacred trust of justice and patience, never personal privilege.'
    ],
    quranVerse: {
      surah: 21,
      fromAyah: 85,
      toAyah: 86,
      arabicText: 'وَإِسْمَاعِيلَ وَإِدْرِيسَ وَذَا الْكِفْلِ ۖ كُلٌّ مِّنَ الصَّابِرِينَ ۝ وَأَدْخَلْنَاهُمْ فِي رَحْمَتِنَا ۖ إِنَّهُم مِّنَ الصَّالِحِينَ',
      referenceAr: 'سورة الأنبياء · الآيتان ٨٥–٨٦',
      referenceEn: 'Surah Al-Anbiya · Ayat 85–86',
      translationEn: 'And remember Ismail and Idris and Dhul-Kifl; all were of the patient. And We admitted them into Our mercy; indeed, they were of the righteous.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · تفسير الطبري (سورة الأنبياء وص)',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Tafsir al-Tabari',
    keywords: ['ذو الكفل', 'الكفل', 'الصبر', 'الغضب', 'العهد', 'dhul-kifl', 'ezekiel'],
  },
  {
    id: 'dawud',
    order: 17,
    isUlulAzm: false,
    era: 'israelite_kingdom',
    treeBranch: 'isaac_line',
    treeParentId: 'musa',
    treeX: 540,
    treeY: 848,
    nameAr: 'داود',
    nameEn: 'Dawud (David)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'النبي الملك وصاحب الزبور والصوت الندي',
    titleEn: 'Prophet-King, Recipient of the Zabur & Devoted Worshipper',
    lineageAr: 'داود بن إيشا من سبط يهوذا بن يعقوب بن إسحاق عليهم السلام',
    lineageEn: 'Dawud son of Jesse, from the tribe of Judah son of Yaqub',
    nationAr: 'بنو إسرائيل وأهل بيت المقدس',
    nationEn: 'The Children of Israel in Jerusalem and surrounding lands',
    regionAr: 'فلسطين (بيت المقدس والخليل وبيت لحم)',
    regionEn: 'Palestine (Jerusalem / Bayt al-Maqdis and Bethlehem)',
    mentionsInQuran: 16,
    revealedBookAr: 'الزبور',
    revealedBookEn: 'The Psalms (Zabur)',
    summaryAr:
      'جمع الله له بين النبوة والملك والحكمة وفصل الخطاب، وأنزل عليه الزبور، وسخّر معه الجبال والطير يسبحن، وكان يأكل من عمل يده ويصوم يوماً ويفطر يوماً.',
    summaryEn:
      'Granted both prophethood and righteous kingship along with the Zabur; mountains and birds echoed his glorification of Allah, yet he earned his own livelihood by hand.',
    biographyAr: [
      'برزت شجاعة داود عليه السلام فتىً مؤمناً في جيش طالوت حين قتل جالوت الجبار بإذن الله، فآتاه الله الملك والحكمة وعلّمه مما يشاء وأنزل عليه كتاب الزبور.',
      'أعطاه الله صوتاً شجيّاً عذباً في التسبيح حتى كانت الجبال والطير تردّد معه بالعشيّ والإشراق، وألان الله له الحديد في يده كالشمع فصنع منه الدروع السابغات، وكان مع ملكه العظيم لا يأكل إلا من كسب يده.',
      'أثنى عليه النبي محمد ﷺ فقال إن أحب الصيام إلى الله صيام داود (يصوم يوماً ويفطر يوماً) وأحب القيام قيام داود (ينام نصف الليل ويقوم ثلثه وينام سدسه)، وكان حكماً عادلاً أوّاباً إلى الله.'
    ],
    biographyEn: [
      'As a courageous young believer in Talut’s army, Dawud defeated the giant tyrant Jalut by Allah’s permission; Allah then granted him kingship, wisdom, and the scripture of Zabur.',
      'His melodious glorification of Allah caused mountains and birds to echo in praise alongside him. Allah softened iron in his hands to craft chainmail, and despite ruling a kingdom he lived solely from his own manual labor.',
      'Prophet Muhammad ﷺ praised Dawud’s balanced devotion—fasting every alternate day and praying a third of the night—as the most beloved rhythm of voluntary worship to Allah.'
    ],
    miraclesAr: [
      'تسبيح الجبال والطير معه بالعشي والإشراق.',
      'إلانة الحديد في يده بلا نار ولا مطرقة لصناعة الدروع.',
      'قتله لجالوت الجبار وهو فتىً مؤمن بالمقلاع بإذن الله.'
    ],
    miraclesEn: [
      'Mountains and birds harmonizing in praise of Allah with him morning and evening.',
      'Iron made soft and pliable in his bare hands.',
      'Defeating the mighty tyrant Jalut through faith.'
    ],
    lessonsAr: [
      'شرف العمل باليد والاستغناء عن مال الناس من سنن الأنبياء والملوك الصالحين.',
      'العدل في الحكم، والتوازن في العبادة بلا إفراط ولا تفريط، هما سرّ الاستقامة.'
    ],
    lessonsEn: [
      'Honest manual work carries the highest dignity even for a ruler.',
      'Balanced, sustainable devotion and impartial justice build a blessed life.'
    ],
    quranVerse: {
      surah: 38,
      fromAyah: 17,
      toAyah: 19,
      arabicText: 'وَاذْكُرْ عَبْدَنَا دَاوُودَ ذَا الْأَيْدِ ۖ إِنَّهُ أَوَّابٌ ۝ إِنَّا سَخَّرْنَا الْجِبَالَ مَعَهُ يُسَبِّحْنَ بِالْعَشِيِّ وَالْإِشْرَاقِ ۝ وَالطَّيْرَ مَحْشُورَةً ۖ كُلٌّ لَّهُ أَوَّابٌ',
      referenceAr: 'سورة ص · الآيات ١٧–١٩',
      referenceEn: 'Surah Sad · Ayat 17–19',
      translationEn: 'And remember Our servant Dawud, the possessor of strength; indeed, he was one who repeatedly turned back to Allah. Indeed, We subjected the mountains to exalt with him in the evening and sunrise, and the birds were assembled.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · صحيح البخاري (صيام داود وكسب يده)',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Sahih al-Bukhari',
    keywords: ['داود', 'داوود', 'الزبور', 'جالوت', 'الحديد', 'صيام داود', 'dawud', 'david', 'psalms'],
  },
  {
    id: 'sulayman',
    order: 18,
    isUlulAzm: false,
    era: 'israelite_kingdom',
    treeBranch: 'isaac_line',
    treeParentId: 'dawud',
    treeX: 695,
    treeY: 884,
    nameAr: 'سليمان',
    nameEn: 'Sulayman (Solomon)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'النبي الحكيم وصاحب الملك المسخَّر',
    titleEn: 'The Wise Prophet-King Granted Unique Dominion',
    lineageAr: 'سليمان بن داود عليهما السلام',
    lineageEn: 'Sulayman son of Prophet Dawud',
    nationAr: 'بنو إسرائيل وأمم الشام وسبأ (اليمن)',
    nationEn: 'Bani Israel, the Levant, and the Queen & people of Sheba (Yemen)',
    regionAr: 'بيت المقدس وفلسطين وامتد نفوذه وعدله حتى سبأ باليمن',
    regionEn: 'Jerusalem (Bayt al-Maqdis) with diplomatic reach extending to Sheba in Yemen',
    mentionsInQuran: 17,
    summaryAr:
      'ورث داود في النبوة والملك والحكمة، علّمه الله منطق الطير وسخّر له الريح والجن وأسال له عين القطر، وظل شاكراً متواضعاً يتبسّم لقول نملة.',
    summaryEn:
      'Inherited prophethood and wisdom from Dawud; taught the speech of birds and granted command over wind and jinn—yet stayed deeply grateful and smiled with mercy upon a tiny ant.',
    biographyAr: [
      'آتى الله سليمان عليه السلام الفهم والحكمة منذ صغره، ووهبه ملكاً لا ينبغي لأحد من بعده؛ فسخّر له الريح تجري بأمره غدوها شهر ورواحها شهر، وسخّر له الجن يعملون في العمران والبناء تحت إشرافه، وأسال له عين القطر (النحاس المذاب).',
      'مع عظمة ملكه بقي قلبه متعلقاً بشكر الله؛ فحين سمع نملةً تحذّر قومها من جيشه تبسّم ضاحكاً من قولها ودعا الدعاء الجامع: ﴿رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ﴾.',
      'ودعا ملكة سبأ (بلقيس) وقومها بالحكمة والبرهان إلى الإسلام والتوحيد بعد خبر الهدهد، فأسلمت مع سليمان لله رب العالمين، وجدّد بناء المسجد الأقصى المبارك ودعا لمن أتى يصلي فيه أن يخرج من ذنوبه كيوم ولدته أمه.'
    ],
    biographyEn: [
      'Gifted with keen judicial insight from youth, Sulayman was granted an extraordinary kingdom—command of the wind, molten copper, and jinn builders—while attributing every blessing strictly to Allah’s grace.',
      'Marching with vast armies, he heard a single ant warning its colony, smiled with tenderness, and turned immediately to Allah in humble gratitude.',
      'Through the hoopoe’s report and a dignified diplomatic letter, he invited the Queen of Sheba to pure monotheism until she embraced Islam willingly, and he renewed the Sacred Mosque of Al-Aqsa.'
    ],
    miraclesAr: [
      'تعليمه منطق الطير وفهم لغة النمل وسائر الدواب.',
      'تسخير الريح العاصفة والرخاء تجري بأمره حيث أصاب.',
      'تسخير الجن وإسالة عين القطر، وإحضار عرش بلقيس قبل ارتداد الطرف.'
    ],
    miraclesEn: [
      'Understanding the speech of birds and ants.',
      'Command of the winds carrying him vast distances.',
      'Subjugation of jinn builders and the instantaneous transport of Sheba’s throne.'
    ],
    lessonsAr: [
      'الشكر عند النعمة والتفكّر في أن الملك ابتلاء (﴿هَٰذَا مِن فَضْلِ رَبِّي لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ﴾).',
      'الرحمة بأضعف مخلوقات الله وحسن إدارة الموارد والانضباط القيادي.'
    ],
    lessonsEn: [
      'True greatness recognizes every achievement as a test of gratitude.',
      'Mercy toward the smallest creature reflects the highest spiritual rank.'
    ],
    quranVerse: {
      surah: 27,
      fromAyah: 19,
      arabicText: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ',
      referenceAr: 'سورة النمل · الآية ١٩',
      referenceEn: 'Surah An-Naml · Ayah 19',
      translationEn: 'My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents, and to do righteousness of which You approve.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة النمل وسبأ وص',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah An-Naml, Saba & Sad',
    keywords: ['سليمان', 'النملة', 'الهدهد', 'بلقيس', 'سبأ', 'منطق الطير', 'الجن', 'sulayman', 'solomon'],
  },
  {
    id: 'ilyas',
    order: 19,
    isUlulAzm: false,
    era: 'late_prophets',
    treeBranch: 'isaac_line',
    treeParentId: 'harun',
    treeX: 385,
    treeY: 910,
    nameAr: 'إلياس',
    nameEn: 'Ilyas (Elijah)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'نبي أهل بعلبك والمجاهد للتوحيد',
    titleEn: 'Prophet to Baalbek & Defender of Tawhid',
    lineageAr: 'إلياس بن ياسين من ذرية نبي الله هارون بن عمران عليهما السلام',
    lineageEn: 'Ilyas, from the priestly lineage of Prophet Harun son of ‘Imran',
    nationAr: 'أهل بعلبك (عبدة الصنم بعل من بني إسرائيل)',
    nationEn: 'People of Baalbek who worshipped the idol Ba‘l',
    regionAr: 'بعلبك بلبنان وشمال الشام',
    regionEn: 'Baalbek (Lebanon) and the northern Levant',
    mentionsInQuran: 3,
    summaryAr:
      'نبيّ من ذرية هارون أرسله الله إلى قوم اتخذوا صنماً يُدعى «بعلاً»، فدعاهم بعزة التوحيد إلى أحسن الخالقين فترك الله عليه السلام والثناء في الآخرين.',
    summaryEn:
      'A Prophet from Harun’s lineage sent to people worshipping the idol Ba‘l; he boldly called them back to the Best of Creators and earned eternal peace from Allah.',
    biographyAr: [
      'بعد انقسام مملكة بني إسرائيل وفشو عبادة الصنم «بعل» في بعلبك وما حولها، بعث الله نبيه إلياس عليه السلام يوقظ ضمائرهم بالسؤال الفطري الصادق: ﴿أَتَدْعُونَ بَعْلًا وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ * اللَّهَ رَبَّكُمْ وَرَبَّ آبَائِكُمُ الْأَوَّلِينَ﴾.',
      'صبر إلياس على تكذيب ملكهم ومطاردته، ودعا الله فأمسك عنهم المطر ثلاث سنين حتى أدركوا عجز أصنامهم، ثم علّم وربّى تلميذه وخليفته في النبوة اليسع عليه السلام.',
      'خلّد الله ذكره بالسلام والثناء في كتابه العزيز: ﴿سَلَامٌ عَلَىٰ إِلْ يَاسِينَ * إِنَّا كَذَٰلِكَ نَجْزِي الْمُحْسِنِينَ﴾.'
    ],
    biographyEn: [
      'When idolatry spread in Baalbek around the false deity Ba‘l, Allah sent Prophet Ilyas to awaken his people with a direct appeal to reason: “Do you call upon Ba‘l and leave the Best of Creators?”',
      'Enduring persecution with quiet dignity, he trained his righteous successor Prophet Al-Yasa‘, and Allah preserved his honored greeting in the Quran across all generations.'
    ],
    miraclesAr: [
      'استجابة الله لدعائه في القحط ثم الغيث إقامةً للحجة على عبّاد الصنم بعل.',
      'حفظ الله له من بطش الملك الظالم وإبقاء ذكره بالسلام في الآخرين.'
    ],
    miraclesEn: [
      'Divine response to his prayers for drought and rain proving the helplessness of idols.',
      'Protected from royal persecution and honored with lasting peace in scripture.'
    ],
    lessonsAr: [
      'إعداد جيل صالح يحمل أمانة الهداية من بعدك (مثل تربية إلياس لليسع) من أعظم أعمال الأنبياء.',
      'عزة التوحيد ترفض المساومة على عبادة الله وحده مهما انتشر الباطل.'
    ],
    lessonsEn: [
      'Mentoring a faithful next generation ensures truth endures beyond a single lifetime.',
      'Pure monotheism never compromises even when falsehood appears dominant.'
    ],
    quranVerse: {
      surah: 37,
      fromAyah: 125,
      toAyah: 126,
      arabicText: 'أَتَدْعُونَ بَعْلًا وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ ۝ اللَّهَ رَبَّكُمْ وَرَبَّ آبَائِكُمُ الْأَوَّلِينَ',
      referenceAr: 'سورة الصافات · الآيتان ١٢٥–١٢٦',
      referenceEn: 'Surah As-Saffat · Ayat 125–126',
      translationEn: 'Do you call upon Ba‘l and leave the Best of Creators—Allah, your Lord and the Lord of your first forefathers?',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة الصافات والأنعام',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah As-Saffat & Al-An‘am',
    keywords: ['إلياس', 'الياس', 'بعلبك', 'بعل', 'ال ياسين', 'ilyas', 'elijah'],
  },
  {
    id: 'alyasa',
    order: 20,
    isUlulAzm: false,
    era: 'late_prophets',
    treeBranch: 'isaac_line',
    treeParentId: 'ilyas',
    treeX: 255,
    treeY: 985,
    nameAr: 'اليسع',
    nameEn: 'Al-Yasa‘ (Elisha)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'خليفة إلياس ومن المصطفين الأخيار',
    titleEn: 'Successor to Ilyas & Among the Chosen Righteous',
    lineageAr: 'اليسع بن أخطوب من ذرية أفرايم بن يوسف بن يعقوب عليهم السلام',
    lineageEn: 'Al-Yasa‘ son of Akhtub, descendant of Prophet Yusuf son of Yaqub',
    nationAr: 'بنو إسرائيل في الشام وبانياس',
    nationEn: 'The Children of Israel in the Levant',
    regionAr: 'بلاد الشام وفلسطين (بانياس وما حولها)',
    regionEn: 'Greater Syria and northern Palestine (Baniyas region)',
    mentionsInQuran: 2,
    summaryAr:
      'تلميذ إلياس ورفيقه في الدعوة، حمل راية التوحيد من بعده في بني إسرائيل فأصلح بينهم، وفضّله الله على العالمين وعدّه من الأخيار.',
    summaryEn:
      'Devoted student and successor of Prophet Ilyas; continued guiding Bani Israel to Tawhid and righteousness, honored in the Quran among the chosen best.',
    biographyAr: [
      'صحب اليسع عليه السلام نبي الله إلياس وتعلّم منه الثبات والورع، فلما رفعه الله أوحى إلى اليسع بالنبوة ليواصل دعوة بني إسرائيل إلى شريعة التوراة وتوحيد الله.',
      'قام في قومه بالدعوة والإصلاح والرفق وإقامة العدل، فاستجاب له كثيرون واستقام أمرهم مدة حياته.',
      'أثنى الله عليه في القرآن الكريم مرتين في سياق الصفوة المختارة فقال: ﴿وَكُلًّا فَضَّلْنَا عَلَى الْعَالَمِينَ﴾ وقال: ﴿وَاذْكُرْ إِسْمَاعِيلَ وَالْيَسَعَ وَذَا الْكِفْلِ وَكُلٌّ مِّنَ الْأَخْيَارِ﴾.'
    ],
    biographyEn: [
      'Accompanying Prophet Ilyas as a faithful disciple, Al-Yasa‘ received prophethood after him to continue calling Bani Israel back to the Torah and pure worship.',
      'Through steady guidance and compassion, he inspired a revival of uprightness during his lifetime, earning Allah’s praise in the Quran as one favored above the worlds and numbered among the finest.'
    ],
    miraclesAr: [
      'تأييد الله له في إصلاح القوم وجمعهم على التوحيد بعد فتنة الأوثان.',
      'ذكرت كتب التاريخ كرامات ومعجزات في شفاء المرضى والبركة في الطعام بإذن الله.'
    ],
    miraclesEn: [
      'Divinely assisted in reviving monotheism and social reform.',
      'Classical histories recount miracles of healing and blessed provision by Allah’s leave.'
    ],
    lessonsAr: [
      'أدب التلمذة وصحبة الصالحين يورّثان الحكمة وحمل الرسالة بإخلاص.',
      'الاستمرار الهادئ في الإصلاح لا يقل شرفاً عن لحظات البداية الكبرى.'
    ],
    lessonsEn: [
      'Humble apprenticeship under righteous teachers prepares wise leaders.',
      'Quiet, faithful continuity of reform is deeply cherished by Allah.'
    ],
    quranVerse: {
      surah: 38,
      fromAyah: 48,
      arabicText: 'وَاذْكُرْ إِسْمَاعِيلَ وَالْيَسَعَ وَذَا الْكِفْلِ ۖ وَكُلٌّ مِّنَ الْأَخْيَارِ',
      referenceAr: 'سورة ص · الآية ٤٨',
      referenceEn: 'Surah Sad · Ayah 48',
      translationEn: 'And remember Ismail, Al-Yasa‘, and Dhul-Kifl, and all are among the outstanding.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة الأنعام وسورة ص',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Al-An‘am & Sad',
    keywords: ['اليسع', 'يسع', 'بانياس', 'الأخيار', 'alyasa', 'elisha'],
  },
  {
    id: 'yunus',
    order: 21,
    isUlulAzm: false,
    era: 'late_prophets',
    treeBranch: 'levant_arabia',
    treeParentId: 'yaqub',
    treeX: 115,
    treeY: 910,
    nameAr: 'يونس',
    nameEn: 'Yunus (Jonah)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'ذو النون وصاحب التسبيحة المنجّية',
    titleEn: 'Companion of the Whale & Caller of the Saving Prayer',
    lineageAr: 'يونس بن متى من سبط بنيامين بن يعقوب عليهما السلام',
    lineageEn: 'Yunus son of Matta, from the lineage of Prophet Yaqub',
    nationAr: 'أهل نينوى (أكثر من مائة ألف آمنوا جميعاً)',
    nationEn: 'The people of Nineveh (over 100,000 who all repented and believed)',
    regionAr: 'نينوى (الموصل بشمال العراق)',
    regionEn: 'Nineveh (modern-day Mosul, northern Iraq)',
    mentionsInQuran: 4,
    summaryAr:
      'نبيّ أهل نينوى الذين آمنوا جميعاً فكشف الله عنهم العذاب، وعلّم البشرية دعوة الفرج العظمى في الظلمات: ﴿لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾.',
    summaryEn:
      'Prophet to Nineveh—the only nation in history to repent collectively and have punishment lifted—and teacher of the supreme prayer of relief from the depths of darkness.',
    biographyAr: [
      'أرسل الله يونس بن متى عليه السلام إلى أهل نينوى بأرض الموصل وكانوا مائة ألف أو يزيدون، فدعاهم فأصرّوا أولاً على التكذيب فخرج مغاضباً قبل أن يُؤذن له.',
      'أما قومه فلما رأوا أمارات العذاب خرجوا بأطفالهم ونسائهم إلى الصحراء يتضرّعون ويبكون ويتوبون إلى الله، فرحمهم الله وكشف عنهم العذاب ومتّعهم إلى حين.',
      'وأما يونس فركب السفينة فاقترع أهلها حين اضطرب البحر فأصابت القرعة يونس فالتقمه الحوت العظيم دون أن يخدش له عظماً أو يأكل له لحماً، فنادى في الظلمات الثلاث بالتسبيح والتوحيد والاعتراف، فنجّاه الله وأنبت عليه شجرة من يقطين، وعاد لقومه فوجدهم مؤمنين.'
    ],
    biographyEn: [
      'Sent to more than 100,000 residents of Nineveh, Yunus departed in frustration after initial rejection before receiving divine permission.',
      'Seeing signs of impending punishment, the entire city of Nineveh—men, women, and children—repented earnestly in tears, so Allah mercifully lifted the punishment from them.',
      'Meanwhile, cast from a storm-tossed ship and swallowed unharmed by a great whale, Yunus called out from three layers of darkness: “There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.” Allah rescued him, shaded him with a gourd plant, and returned him to a believing nation.'
    ],
    miraclesAr: [
      'بقاؤه حيّاً سليماً في بطن الحوت وسط ظلمات البحر والليل.',
      'إنبات شجرة اليقطين المباركة بسرعة لتظلّه وتداوي جسده.',
      'إيمان أمة نينوى كلها (مائة ألف أو يزيدون) ورفع العذاب عنهم.'
    ],
    miraclesEn: [
      'Surviving completely unharmed inside the belly of the whale.',
      'Miraculous growth of a healing, shading gourd plant upon the shore.',
      'Collective repentance of over 100,000 people of Nineveh.'
    ],
    lessonsAr: [
      'التسبيح والذكر في الرخاء ينجّي صاحبه في أحلك لحظات الكرب والضيق.',
      'دعوة ذي النون من أعظم أسباب تفريج الكروب كما أخبر النبي ﷺ.',
      'لا تيأس من هداية الناس أبداً؛ فقد ينفتح القلب بعد طول عناد.'
    ],
    lessonsEn: [
      'Remembering Allah in ease becomes one’s lifeline in the darkest crisis.',
      'The prayer of Dhul-Nun is a timeless key to divine relief.',
      'Never give up on people’s capacity to repent and transform.'
    ],
    quranVerse: {
      surah: 21,
      fromAyah: 87,
      toAyah: 88,
      arabicText: 'فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ۝ فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ ۚ وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ',
      referenceAr: 'سورة الأنبياء · الآيتان ٨٧–٨٨',
      referenceEn: 'Surah Al-Anbiya · Ayat 87–88',
      translationEn: 'He called out within the darknesses: There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers. So We responded to him and saved him from distress. And thus do We save the believers.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة يونس والأنبياء والصافات',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Yunus, Al-Anbiya & As-Saffat',
    keywords: ['يونس', 'ذو النون', 'الحوت', 'نينوى', 'الموصل', 'الظلمات', 'اليقطين', 'yunus', 'jonah', 'whale'],
  },
  {
    id: 'zakariyya',
    order: 22,
    isUlulAzm: false,
    era: 'late_prophets',
    treeBranch: 'isaac_line',
    treeParentId: 'sulayman',
    treeX: 540,
    treeY: 960,
    nameAr: 'زكريا',
    nameEn: 'Zakariyya (Zechariah)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'كافل مريم وصاحب النداء الخفي في المحراب',
    titleEn: 'Guardian of Maryam & Caller of the Whispered Prayer',
    lineageAr: 'زكريا بن برخيا من ذرية سليمان بن داود عليهما السلام',
    lineageEn: 'Zakariyya, from the noble lineage of Prophet Sulayman son of Dawud',
    nationAr: 'بنو إسرائيل وأهل بيت المقدس',
    nationEn: 'Bani Israel in Jerusalem',
    regionAr: 'بيت المقدس (فلسطين)',
    regionEn: 'Jerusalem (Bayt al-Maqdis, Palestine)',
    mentionsInQuran: 7,
    summaryAr:
      'نبيّ نجّار عابد كفل السيدة مريم عليها السلام، وحين رأى رزق الله يغدو عليها في المحراب، نادى ربه نداءً خفياً فرزقه الله يحيى على الكبر.',
    summaryEn:
      'A devout Prophet and carpenter who cared for Maryam; inspired by Allah’s miraculous provision for her, he whispered a heartfelt prayer in old age and was blessed with Yahya.',
    biographyAr: [
      'كان زكريا عليه السلام إمام أهل بيت المقدس ونبيهم، وكان مع شرفه يعمل نجاراً يأكل من كسب يده كما صح في صحيح مسلم، وتولّى كفالة السيدة مريم بنت عمران بعد أن وقعت القرعة عليه.',
      'كلما دخل عليها المحراب وجد عندها فاكهة الشتاء في الصيف وفاكهة الصيف في الشتاء، فتسألها فتقول: «هو من عند الله»، فاهتز قلبه باليقين ونادى ربه نداءً خفياً رغم وهن العظم واشتعال الرأس شيباً وعقم زوجه.',
      'فنادته الملائكة وهو قائم يصلي في المحراب بالبشارة العظمى: ﴿أَنَّ اللَّهَ يُبَشِّرُكَ بِيَحْيَىٰ﴾، وأصلح الله له زوجه فوهب له ولداً زكيّاً يحمل راية العلم والنبوة.'
    ],
    biographyEn: [
      'Serving as Prophet and sanctuary elder in Jerusalem while earning his own living as a carpenter, Zakariyya was chosen to be the guardian of Maryam.',
      'Witnessing out-of-season fruit miraculously provided in her chamber stirred his faith; despite advanced age and his wife’s barrenness, he whispered a tender prayer for a righteous heir.',
      'While standing in prayer, angels brought him glad tidings of a pure son named Yahya—proving that Allah’s generosity transcends every earthly limit.'
    ],
    miraclesAr: [
      'إنجابه يحيى عليه السلام في الكبر الشديد وإصلاح الله لزوجه العاقر.',
      'آية صمته ثلاثة أيام سوياً دون علّة إلا بالإشارة والذكر بالغدو والعشي.'
    ],
    miraclesEn: [
      'Blessed with a son in deep old age as Allah healed his wife’s barrenness.',
      'The miraculous sign of three days unable to speak to people while fully healthy.'
    ],
    lessonsAr: [
      'الدعاء الخفي الصادق مع حسن الظن بالله («ولم أكن بدعائك رب شقيا») يفتح أبواب المستحيل.',
      'المسارعة في الخيرات والدعاء رغباً ورهباً هما سبب صلاح البيت والذرية.'
    ],
    lessonsEn: [
      'Quiet, trusting supplication breaks through every apparent impossibility.',
      'Rushing toward good deeds and humility in prayer bring divine blessing to a family.'
    ],
    quranVerse: {
      surah: 19,
      fromAyah: 4,
      arabicText: 'قَالَ رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي وَاشْتَعَلَ الرَّأْسُ شَيْبًا وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا',
      referenceAr: 'سورة مريم · الآية ٤',
      referenceEn: 'Surah Maryam · Ayah 4',
      translationEn: 'He said: My Lord, indeed my bones have weakened, and my head has filled with white, and never have I been in my supplication to You, my Lord, unhappy.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · صحيح مسلم (كان زكريا نجاراً)',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Sahih Muslim',
    keywords: ['زكريا', 'مريم', 'المحراب', 'الذرية', 'يحيى', 'النجار', 'zakariyya', 'zechariah'],
  },
  {
    id: 'yahya',
    order: 23,
    isUlulAzm: false,
    era: 'late_prophets',
    treeBranch: 'isaac_line',
    treeParentId: 'zakariyya',
    treeX: 440,
    treeY: 1082,
    nameAr: 'يحيى',
    nameEn: 'Yahya (John)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'السيد والحصور وأول من سُمّي يحيى',
    titleEn: 'The Pure, Noble & Compassionate Prophet',
    lineageAr: 'يحيى بن زكريا عليهما السلام (ابن خالة السيدة مريم وقريب عيسى عليه السلام)',
    lineageEn: 'Yahya son of Prophet Zakariyya; close kinsman and contemporary of Prophet Isa',
    nationAr: 'بنو إسرائيل في فلسطين والشام',
    nationEn: 'The Children of Israel in Palestine and the Levant',
    regionAr: 'فلسطين والأردن والشام (بيت المقدس ودمشق)',
    regionEn: 'Palestine, Jordan, and Damascus (Levant)',
    mentionsInQuran: 5,
    summaryAr:
      'سمّاه الله «يحيى» ولم يجعل له من قبل سميّاً، وآتاه الحكم صبيّاً وحناناً وزكاةً وبراً بوالديه، وكان مصدّقاً بعيسى عليه السلام وممهّداً لدعوته.',
    summaryEn:
      'Named directly by Allah—the first ever to bear the name Yahya—granted wisdom in childhood, tenderness, purity, and filial kindness, confirming the mission of Prophet Isa.',
    biographyAr: [
      'أكرم الله يحيى عليه السلام منذ نعومة أظفاره؛ فسمّاه الله بنفسه، وآتاه الفهم والحكمة والورع صبيّاً، وجعله حناناً ورحمةً وزكاةً وتقيّاً وبراً بوالديه ولم يكن جبّاراً عصيّاً.',
      'أمره الله تعالى: ﴿يَا يَحْيَىٰ خُذِ الْكِتَابَ بِقُوَّةٍ﴾، فكان كثير البكاء من خشية الله، زاهداً في متاع الدنيا، شجاعاً في قول الحق لا يخشى في الله لومة لائم.',
      'أمر بني إسرائيل بخمس كلمات عظيمة في حديث النبي ﷺ (التوحيد، الصلاة، الصيام، الصدقة، والذكر)، وكان مصدّقاً بكلمة من الله (عيسى عليه السلام)، وخصّه الله بالسلام في المواطن الثلاثة: يوم وُلد ويوم يموت ويوم يبعث حياً.'
    ],
    biographyEn: [
      'Uniquely named by Allah Himself, Yahya received deep spiritual wisdom as a boy, adorned with tenderness of heart, purity, devotion, and utmost kindness to his parents.',
      'Commanded to “hold the Scripture with strength,” he lived simply in awe of Allah and spoke truth courageously without fearing earthly rulers.',
      'In an authentic Hadith, Prophet Muhammad ﷺ recounted five timeless teachings Yahya delivered on monotheism, prayer, fasting, charity, and remembrance of Allah—and Allah granted him peace on the day of his birth, death, and resurrection.'
    ],
    miraclesAr: [
      'تسميته من الله تعالى بـ«يحيى» قبل ولادته ولم يُسمَّ به أحد قبله.',
      'إيتاؤه الحكم والفقه والورع وهو صبي صغير.'
    ],
    miraclesEn: [
      'Uniquely named by Allah before his miraculous birth.',
      'Endowed with mature prophetic wisdom and scripture mastery in childhood.'
    ],
    lessonsAr: [
      'الشباب والفتوّة في طاعة الله وحمل الكتاب بقوة يصنعان أعظم أثر في الأمة.',
      'الحنان والرحمة وبر الوالدين زينة العالم والداعية الصادق.'
    ],
    lessonsEn: [
      'Youth dedicated to knowledge and sincerity leaves an enduring spiritual legacy.',
      'Compassion and kindness to parents are inseparable from true piety.'
    ],
    quranVerse: {
      surah: 19,
      fromAyah: 12,
      toAyah: 15,
      arabicText: 'يَا يَحْيَىٰ خُذِ الْكِتَابَ بِقُوَّةٍ ۖ وَآتَيْنَاهُ الْحُكْمَ صَبِيًّا ۝ وَحَنَانًا مِّن لَّدُنَّا وَزَكَاةً ۖ وَكَانَ تَقِيًّا ۝ وَبَرًّا بِوَالِدَيْهِ وَلَمْ يَكُن جَبَّارًا عَصِيًّا ۝ وَسَلَامٌ عَلَيْهِ يَوْمَ وُلِدَ وَيَوْمَ يَمُوتُ وَيَوْمَ يُبْعَثُ حَيًّا',
      referenceAr: 'سورة مريم · الآيات ١٢–١٥',
      referenceEn: 'Surah Maryam · Ayat 12–15',
      translationEn: 'O Yahya, take the Scripture with determination. And We gave him judgment while yet a boy, and affection from Us and purity, and he was fearing of Allah, and dutiful to his parents.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سنن الترمذي (حديث الخمس كلمات)',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Jami‘ al-Tirmidhi',
    keywords: ['يحيى', 'يحيي', 'الحصور', 'الحكم صبيا', 'بر الوالدين', 'yahya', 'john'],
  },
  {
    id: 'isa',
    order: 24,
    isUlulAzm: true,
    era: 'late_prophets',
    treeBranch: 'isaac_line',
    treeParentId: 'zakariyya',
    treeX: 650,
    treeY: 1082,
    nameAr: 'عيسى',
    nameEn: 'Isa (Jesus)',
    honorificAr: 'عليه السلام',
    honorificEn: 'Peace be upon him',
    titleAr: 'المسيح روح الله وكلمته ورابع أولي العزم',
    titleEn: 'Al-Masih, Word & Spirit from Allah, Fourth of Ulul-Azm',
    lineageAr: 'عيسى ابن مريم البتول الطاهرة الصديقة بنت عمران من ذرية داود عليهما السلام',
    lineageEn: 'Isa son of the pure Virgin Maryam, from the noble lineage of Prophet Dawud',
    nationAr: 'بنو إسرائيل',
    nationEn: 'The Children of Israel',
    regionAr: 'فلسطين المباركة (بيت لحم والناصرة وبيت المقدس)',
    regionEn: 'Blessed Palestine (Bethlehem, Nazareth, and Jerusalem)',
    mentionsInQuran: 25,
    revealedBookAr: 'الإنجيل',
    revealedBookEn: 'The Gospel (Injil)',
    summaryAr:
      'عبد الله ورسوله وكلمته ألقاها إلى مريم وروح منه؛ تكلّم في المهد، وأجرى الله على يديه شفاء الأكمه والأبرص وإحياء الموتى بإذن الله، وبشّر برسول يأتي من بعده اسمه أحمد ﷺ.',
    summaryEn:
      'Servant and Messenger of Allah, born miraculously to the Virgin Maryam; spoke from the cradle, healed the blind and leprous and raised the dead by Allah’s permission, and foretold the coming of Prophet Ahmad ﷺ.',
    biographyAr: [
      'اصطفى الله السيدة مريم عليها السلام وطهّرها واصطفاها على نساء العالمين، فأرسل إليها جبريل عليه السلام يبشّرها بغلام زكي هو المسيح عيسى ابن مريم، خلقه الله بكلمة «كن» من غير أب كخلق آدم من تراب.',
      'أول ما أنطق الله عيسى رضيعاً في المهد لتبرئة أمه الصديقة قال: ﴿إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا * وَجَعَلَنِي مُبَارَكًا أَيْنَ مَا كُنتُ﴾، فكانت رسالته كلها رحمةً وزهداً وصدقاً وتجديداً لروح التوحيد.',
      'آتاه الله الإنجيل وأيّده بمعجزات باهرة بإذن الله، وأخلص له الحواريون، وبشّر قومه ببشارة عظيمة برسول يأتي من بعده اسمه أحمد ﷺ، وحين مكر المكذبون لقتله نجّاه الله ورفعه إليه حياً مكرّماً: ﴿وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ * بَل رَّفَعَهُ اللَّهُ إِلَيْهِ﴾.'
    ],
    biographyEn: [
      'Honoring Maryam above all women, Allah sent Angel Jibril with glad tidings of a pure son—Al-Masih Isa—created miraculously without a father by Allah’s command “Be,” just as Adam was created from clay.',
      'Speaking miraculously as a newborn in the cradle to vindicate his mother, Isa declared himself the servant and Prophet of Allah, blessed wherever he walked, filled with compassion and devotion.',
      'Given the Injil and accompanied by the faithful Disciples (Hawariyyun), he healed the sick and raised the dead strictly by Allah’s leave, foretold the final Messenger Ahmad ﷺ, and was rescued and raised alive to Allah away from those who plotted against him.'
    ],
    miraclesAr: [
      'ولادته المعجزة من السيدة مريم البتول من غير أب بكلمة الله «كن».',
      'كلامه في المهد رضيعاً وتبرئته لأمه الطاهرة.',
      'إبراء الأكمه والأبرص وإحياء الموتى ونفخه في كهيئة الطير بإذن الله.',
      'نزول المائدة من السماء ورفعه إلى السماء حياً مكرّماً.'
    ],
    miraclesEn: [
      'Miraculous virgin birth to Maryam by Allah’s word.',
      'Speaking clearly from the cradle as an infant.',
      'Healing the congenital blind and lepers and reviving the dead by Allah’s leave.',
      'The Table Spread from heaven and his miraculous elevation alive by Allah.'
    ],
    lessonsAr: [
      'التوقير العظيم في الإسلام للمسيح عيسى وأمه الصديقة مريم عليهما السلام.',
      'الأنبياء إخوة لعلات دينهم واحد هو التوحيد، وقد بشّر عيسى بأخيه خاتم النبيين محمد ﷺ.',
      'البرّ بالأم والرحمة والزهد والبركة في النفع حيثما حلّ المؤمن.'
    ],
    lessonsEn: [
      'Islam deeply honors Prophet Isa and his pure mother Maryam (peace be upon them).',
      'All Prophets are brothers in one timeless message of pure monotheism.',
      'Kindness to one’s mother and being a source of blessing wherever one goes.'
    ],
    quranVerse: {
      surah: 19,
      fromAyah: 30,
      toAyah: 32,
      arabicText: 'قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا ۝ وَجَعَلَنِي مُبَارَكًا أَيْنَ مَا كُنتُ وَأَوْصَانِي بِالصَّلَاةِ وَالزَّكَاةِ مَا دُمْتُ حَيًّا ۝ وَبَرًّا بِوَالِدَتِي وَلَمْ يَجْعَلْنِي جَبَّارًا شَقِيًّا',
      referenceAr: 'سورة مريم · الآيات ٣٠–٣٢',
      referenceEn: 'Surah Maryam · Ayat 30–32',
      translationEn: 'He said: Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet. And He has made me blessed wherever I am and has enjoined upon me prayer and zakah as long as I remain alive, and made me dutiful to my mother.',
    },
    classicalSourceAr: 'قصص الأنبياء لابن كثير · سورة آل عمران ومريم والمائدة والصف',
    classicalSourceEn: 'Ibn Kathir, Qisas al-Anbiya; Surah Al ‘Imran, Maryam & As-Saff',
    keywords: ['عيسى', 'عيسي', 'المسيح', 'مريم', 'الإنجيل', 'الحواريون', 'المهد', 'اولو العزم', 'isa', 'jesus', 'maryam'],
  },
  {
    id: 'muhammad',
    order: 25,
    isUlulAzm: true,
    era: 'seal_prophethood',
    treeBranch: 'ishmael_line',
    treeParentId: 'ismail',
    treeX: 880,
    treeY: 960,
    nameAr: 'محمد',
    nameEn: 'Muhammad',
    honorificAr: 'ﷺ',
    honorificEn: 'Peace & blessings be upon him',
    titleAr: 'خاتم الأنبياء والمرسلين وسيد أولي العزم',
    titleEn: 'Seal of all Prophets, Mercy to the Worlds & Leader of Ulul-Azm',
    lineageAr: 'محمد بن عبد الله بن عبد المطلب القرشي الهاشمي من ذرية إسماعيل بن إبراهيم عليهما السلام',
    lineageEn: 'Muhammad son of ‘Abdullah of Banu Hashim, Quraysh, direct descendant of Ismail son of Ibrahim',
    nationAr: 'الناس كافة (الإنس والجن إلى قيام الساعة)',
    nationEn: 'All of humanity universally until the Day of Judgment',
    regionAr: 'مكة المكرمة والمدينة المنورة ومنهما أشرق نور الإسلام للعالمين',
    regionEn: 'Makkah al-Mukarramah and Al-Madinah al-Munawwarah, radiating mercy across the world',
    mentionsInQuran: 5,
    revealedBookAr: 'القرآن الكريم (المعجزة الخالدة المحفوظة إلى يوم القيامة)',
    revealedBookEn: 'The Noble Quran (The Eternal, Preserved Miracle)',
    summaryAr:
      'خاتم النبيين وإمام المرسلين والرحمة المهداة للعالمين؛ جمع الله به شمل النبوة وأتمّ به مكارم الأخلاق وأنزل عليه القرآن الكريم معجزةً باقية إلى يوم الدين.',
    summaryEn:
      'The Final Messenger and Mercy to all worlds; completed the edifice of prophethood, perfected noble character, and received the Noble Quran as humanity’s eternal, preserved miracle.',
    biographyAr: [
      'وُلد سيدنا محمد ﷺ بمكة المكرمة عام الفيل يتيماً، فنشأ على أكمل الأخلاق حتى لقّبه قومه قبل البعثة بـ«الصادق الأمين»، فلما بلغ الأربعين نزل عليه الوحي في غار حراء بكلمة ﴿اقْرَأْ﴾ ليفتتح عصر العلم والتوحيد والرحمة.',
      'صبر في مكة ثلاثة عشر عاماً على الأذى والحصار فربّى جيلاً قرآنياً فريداً، وأكرمه الله بالإسراء والمعراج حيث أمّ الأنبياء جميعاً في المسجد الأقصى المبارك إيذاناً بخاتمية رسالته ووحدة طريق الأنبياء.',
      'هاجر إلى المدينة المنورة فأسّس مجتمع الإخاء والعدل والوثيقة الدستورية، وفتح مكة عفواً وصفحاً قائلاً: «اذهبوا فأنتم الطلقاء»، وأتمّ الله به الدين في حجة الوداع وترك للأمة المحجة البيضاء: كتاب الله وسنته الشريفة.'
    ],
    biographyEn: [
      'Born an orphan in Makkah and renowned for forty years as Al-Sadiq Al-Amin (The Truthful, The Trustworthy), Prophet Muhammad ﷺ received the first revelation “Read!” in Cave Hira, inaugurating a universal mission of mercy, learning, and monotheism.',
      'After thirteen years of patient resilience in Makkah, Allah honored him with the Night Journey (Al-Isra’ wal-Mi‘raj), where he led all earlier Prophets in prayer at Al-Aqsa Mosque—symbolizing the unity and culmination of prophethood.',
      'Establishing a compassionate, just society in Madinah, he peacefully returned to Makkah granting sweeping amnesty, completed the message in the Farewell Pilgrimage, and left humanity the preserved Quran and his living Sunnah.'
    ],
    miraclesAr: [
      'القرآن الكريم: المعجزة العقلية والبيانية الخالدة المحفوظة إلى يوم القيامة.',
      'الإسراء والمعراج وإمامته بجميع الأنبياء في المسجد الأقصى.',
      'انشقاق القمر، ونبع الماء من بين أصابعه الشريفة، وحنين الجذع، وتكثير الطعام.'
    ],
    miraclesEn: [
      'The Noble Quran—the eternal, miraculously preserved scripture.',
      'The Night Journey and Ascension (Al-Isra’ wal-Mi‘raj), leading all Prophets in prayer.',
      'Splitting of the moon, water flowing from his fingers, and abundant blessings.'
    ],
    lessonsAr: [
      'الرحمة والخلق العظيم والصدق والأمانة هي لبّ الرسالة الخاتمة: ﴿وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ﴾.',
      'وحدة رسالة الأنبياء جميعاً، والتأسي به ﷺ في البيت والعمل والقيادة والعفو.',
      'التمسك بالقرآن الكريم والسنة الصحيحة عصمة للأمة ومنهج لحياة راقية.'
    ],
    lessonsEn: [
      'Mercy, integrity, and sublime character lie at the heart of the final message.',
      'All Prophets form one unified brotherhood culminating in the Seal of Messengers ﷺ.',
      'Holding fast to the Quran and authentic Sunnah illuminates every sphere of life.'
    ],
    quranVerse: {
      surah: 21,
      fromAyah: 107,
      arabicText: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
      referenceAr: 'سورة الأنبياء · الآية ١٠٧',
      referenceEn: 'Surah Al-Anbiya · Ayah 107',
      translationEn: 'And We have not sent you, [O Muhammad], except as a mercy to the worlds.',
    },
    classicalSourceAr: 'السيرة النبوية لابن هشام · الرحيق المختوم · الصحيحان البخاري ومسلم',
    classicalSourceEn: 'Ibn Hisham, Al-Sirah al-Nabawiyyah; Sahih al-Bukhari & Sahih Muslim',
    keywords: ['محمد', 'خاتم الأنبياء', 'الرسول', 'النبي', 'أحمد', 'احمد', 'القرآن', 'الاسراء', 'اولو العزم', 'muhammad', 'prophet'],
  },
];

export const ULUL_AZM_PROPHETS = QURANIC_PROPHETS.filter((p) => p.isUlulAzm);

export function getProphetQuranRef(prophet: ProphetEntry): QuranVerseRef {
  return {
    surah: prophet.quranVerse.surah,
    fromAyah: prophet.quranVerse.fromAyah,
    toAyah: prophet.quranVerse.toAyah,
  };
}
