import type { AppLocale } from '../i18n/languages';
import { MIRACLES_ARTICLES_PART2 } from './scientificMiraclesDataPart2';
import { MIRACLES_ARTICLES_PART3 } from './scientificMiraclesDataPart3';

export type MiraclesPillarId =
  | 'miracles-human'
  | 'miracles-cosmos'
  | 'miracles-earth'
  | 'miracles-history'
  | 'miracles-numbers-ethics'
  | 'miracles-sunnah'
  | 'miracles-quran-engineering';

export interface MiraclesPillar {
  id: MiraclesPillarId;
  order: number;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
}

export interface MiracleArticle {
  id: string;
  pillarId: MiraclesPillarId;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  surahNumber: number;
  ayahNumber: number;
  quranVerse: {
    arabicText: string;
    translationEn: string;
    referenceAr: string;
    referenceEn: string;
  };
  scientificFactAr: string;
  scientificFactEn: string;
  reflectionParagraphsAr: string[];
  reflectionParagraphsEn: string[];
  azharRuleNoteAr: string;
  azharRuleNoteEn: string;
  sourcesAr: string[];
  sourcesEn: string[];
  keywords: string[];
}

export interface MiraclesUiStrings {
  badge: string;
  hubTitle: string;
  hubSubtitle: string;
  methodologyBannerTitle: string;
  methodologyBannerBody: string;
  homeLabel: string;
  backToHub: string;
  backToPillar: string;
  explorePillar: string;
  readArticle: string;
  articlesCount: string;
  scientificFactHeading: string;
  azharNoteHeading: string;
  sourcesHeading: string;
  openInMushaf: string;
  studioCard: string;
  searchPlaceholder: string;
}

export const MIRACLES_UI_9: Record<AppLocale, MiraclesUiStrings> = {
  ar: {
    badge: 'موسوعة الإعجاز العلمي في القرآن والسنة · بالمنهج الأزهري المنضبط',
    hubTitle: 'موسوعة الإعجاز العلمي والكوني في القرآن الكريم والسنة النبوية',
    hubSubtitle:
      'أبواب علمية ومرجعية موثّقة تجمع بين الآيات القرآنية والأحاديث الصحيحة وبين الحقائق العلمية القطعية الثابتة في الإنسان والكون والأرض والتاريخ وهندسة وإحكام القرآن والسنة النبوية — من أمهات الكتب والمجلدات وبضوابط الأزهر الشريف.',
    methodologyBannerTitle: 'ضابط المنهج الأزهري المعتمد في هذه الموسوعة',
    methodologyBannerBody:
      'القرآن والسنة الصحيحة وحيٌ ثابت للهداية، والنظريات العلمية تتبدّل؛ لذا لا نربط النصوص إلا بالحقائق العلمية القطعية الثابتة وبأمهات كتب النظم والبيان والتفسير الموثّقة، ونبتعد تماماً عن التكلّف في الحسابات الرقمية التي تحوم حولها الشبهات.',
    homeLabel: 'الإعجاز العلمي في القرآن والسنة',
    backToHub: 'بوابة الإعجاز العلمي',
    backToPillar: 'العودة لقائمة الباب',
    explorePillar: 'تصفح ملفات الباب',
    readArticle: 'اقرأ الملف العلمي كاملاً',
    articlesCount: 'ملفات موثّقة',
    scientificFactHeading: 'الحقيقة العلمية القطعية الثابتة',
    azharNoteHeading: 'الضابط الأزهري والتأمل الإيماني',
    sourcesHeading: 'المراجع العلمية والتفسيرية',
    openInMushaf: 'افتح الآية في المصحف',
    studioCard: 'بطاقة في الاستوديو',
    searchPlaceholder: 'ابحث مثل: أطوار الجنين، آية الكرسي، النبأ العظيم، الجرجاني، البقاعي، السنة والعام، إنزال الحديد...',
  },
  en: {
    badge: 'Scientific & Cosmic Signs in Quran & Sunnah · Al-Azhar Standard',
    hubTitle: 'Encyclopedia of Scientific & Cosmic Signs in the Quran & Sunnah',
    hubSubtitle:
      'Verified scholarly pillars connecting Quranic verses and authentic Sahih Sunnah with settled scientific facts, Quranic structural architecture, and classical coherence monographs—drawing on authoritative Azhari and classical volumes.',
    methodologyBannerTitle: 'Our Mainstream Scholarly Discipline',
    methodologyBannerBody:
      'Revelation is timeless guidance while scientific theories evolve. We link verses and authentic Hadiths strictly to settled, empirically established facts—rejecting speculative leaps and forced numerology.',
    homeLabel: 'Scientific Miracles (Quran & Sunnah)',
    backToHub: 'Miracles Gateway',
    backToPillar: 'Back to Pillar List',
    explorePillar: 'Explore Pillar Dossiers',
    readArticle: 'Read Full Dossier',
    articlesCount: 'verified dossiers',
    scientificFactHeading: 'Established Scientific Fact',
    azharNoteHeading: 'Scholarly Balance & Reflection',
    sourcesHeading: 'Scientific & Exegetical Sources',
    openInMushaf: 'Open Verse in Mushaf',
    studioCard: 'Studio Card',
    searchPlaceholder: 'Search: embryology, expanding universe, fingerprints, mountains, Pharaoh...',
  },
  es: {
    badge: 'Milagros Científicos y Cósmicos · Rigor Académico',
    hubTitle: 'Enciclopedia de Signos Científicos y Cósmicos',
    hubSubtitle:
      'Cinco pilares verificados sobre biología humana, cosmología, tierra y mares, precisión histórica y ética numérica.',
    methodologyBannerTitle: 'Disciplina Metodológica',
    methodologyBannerBody:
      'Vinculamos las aleyas únicamente con hechos científicos establecidos, evitando teorías especulativas o numerología forzada.',
    homeLabel: 'Milagros Científicos',
    backToHub: 'Portal de Milagros',
    backToPillar: 'Volver al pilar',
    explorePillar: 'Explorar dossiers',
    readArticle: 'Leer dossier completo',
    articlesCount: 'dossiers verificados',
    scientificFactHeading: 'Hecho Científico Establecido',
    azharNoteHeading: 'Equilibrio Académico y Reflexión',
    sourcesHeading: 'Fuentes Verificadas',
    openInMushaf: 'Abrir en el Mushaf',
    studioCard: 'Tarjeta Studio',
    searchPlaceholder: 'Buscar: embriología, expansión del universo, huellas...',
  },
  fr: {
    badge: 'Signes Scientifiques & Cosmiques · Rigueur d’Al-Azhar',
    hubTitle: 'Encyclopédie des Signes Scientifiques et Cosmiques',
    hubSubtitle:
      'Cinq piliers rigoureux reliant les versets aux faits scientifiques établis : corps humain, cosmos, terre, histoire et éthique numérique.',
    methodologyBannerTitle: 'Notre Rigueur Méthodologique',
    methodologyBannerBody:
      'Nous relions les versets uniquement aux faits scientifiques avérés, en écartant les théories spéculatives et la numérologie forcée.',
    homeLabel: 'Signes Scientifiques',
    backToHub: 'Portail Scientifique',
    backToPillar: 'Retour au pilier',
    explorePillar: 'Explorer le pilier',
    readArticle: 'Lire le dossier complet',
    articlesCount: 'dossiers vérifiés',
    scientificFactHeading: 'Fait Scientifique Établi',
    azharNoteHeading: 'Discipline Savante & Méditation',
    sourcesHeading: 'Sources Vérifiées',
    openInMushaf: 'Ouvrir dans le Moushaf',
    studioCard: 'Carte Studio',
    searchPlaceholder: 'Rechercher : embryologie, expansion cosmique, empreintes...',
  },
  nl: {
    badge: 'Wetenschappelijke & Kosmische Tekenen · Al-Azhar Standaard',
    hubTitle: 'Encyclopedie van Wetenschappelijke & Kosmische Tekenen',
    hubSubtitle:
      'Vijf wetenschappelijke pijlers over mens, kosmos, aarde & zeeën, historische precisie en evenwichtige getallenethiek.',
    methodologyBannerTitle: 'Onze Wetenschappelijke Discipline',
    methodologyBannerBody:
      'Wij verbinden verzen uitsluitend met vastgestelde wetenschappelijke feiten, zonder speculatie of geforceerde numerologie.',
    homeLabel: 'Wetenschappelijke Tekenen',
    backToHub: 'Hoofdportaal',
    backToPillar: 'Terug naar pijler',
    explorePillar: 'Bekijk dossiers',
    readArticle: 'Lees volledig dossier',
    articlesCount: 'geverifieerde dossiers',
    scientificFactHeading: 'Vastgesteld Wetenschappelijk Feit',
    azharNoteHeading: 'Geleerde Balans & Reflectie',
    sourcesHeading: 'Bronnen',
    openInMushaf: 'Open in Mushaf',
    studioCard: 'Studio Kaart',
    searchPlaceholder: 'Zoek: embryologie, uitdijend heelal, vingerafdrukken...',
  },
  de: {
    badge: 'Wissenschaftliche & Kosmische Zeichen · Al-Azhar-Standard',
    hubTitle: 'Enzyklopädie der Wissenschaftlichen & Kosmischen Zeichen',
    hubSubtitle:
      'Fünf geprüfte Säulen über Mensch, Kosmos, Erde & Meere, historische Präzision und seriöse Zahlenethik.',
    methodologyBannerTitle: 'Unsere Wissenschaftliche Disziplin',
    methodologyBannerBody:
      'Wir verknüpfen Verse ausschließlich mit gesicherten wissenschaftlichen Fakten und lehnen spekulative Numerologie ab.',
    homeLabel: 'Wissenschaftliche Zeichen',
    backToHub: 'Hauptportal',
    backToPillar: 'Zurück zur Säule',
    explorePillar: 'Dossiers erkunden',
    readArticle: 'Vollständiges Dossier lesen',
    articlesCount: 'geprüfte Dossiers',
    scientificFactHeading: 'Gesicherter Wissenschaftlicher Fakt',
    azharNoteHeading: 'Gelehrte Einordnung & Reflexion',
    sourcesHeading: 'Geprüfte Quellen',
    openInMushaf: 'Im Mushaf öffnen',
    studioCard: 'Studio-Karte',
    searchPlaceholder: 'Suchen: Embryologie, Expansion des Universums, Fingerabdruck...',
  },
  tr: {
    badge: 'Bilimsel ve Kevnî İ’caz · Ezher Metodolojisi',
    hubTitle: 'Kur’an’da Bilimsel ve Kevnî İ’caz Ansiklopedisi',
    hubSubtitle:
      'İnsan, kâinat, yeryüzü ve denizler, tarihî-beyanî doğruluk ve dengeli sayısal yaklaşım üzerine 5 güvenilir bölüm.',
    methodologyBannerTitle: 'Bilimsel ve İlmî Disiplinimiz',
    methodologyBannerBody:
      'Ayetleri yalnızca kesinleşmiş bilimsel hakikatlerle ele alır; varsayımlardan ve zorlama sayısal yorumlardan uzak dururuz.',
    homeLabel: 'Bilimsel İ’caz',
    backToHub: 'İ’caz Kapısı',
    backToPillar: 'Bölüme Dön',
    explorePillar: 'Dosyaları İncele',
    readArticle: 'Tam Dosyayı Oku',
    articlesCount: 'doğrulanmış dosya',
    scientificFactHeading: 'Kesinleşmiş Bilimsel Hakikat',
    azharNoteHeading: 'İlmî Denge ve Tefekkür',
    sourcesHeading: 'Bilimsel ve Tefsir Kaynakları',
    openInMushaf: 'Ayeti Mushaf’ta Aç',
    studioCard: 'Stüdyo Kartı',
    searchPlaceholder: 'Ara: embriyoloji, evrenin genişlemesi, parmak izi...',
  },
  id: {
    badge: 'Mukjizat Ilmiah & Kosmik · Standar Al-Azhar',
    hubTitle: 'Ensiklopedia Mukjizat Ilmiah & Kosmik Al-Qur’an',
    hubSubtitle:
      'Lima pilar terverifikasi: manusia & kedokteran, kosmos, bumi & lautan, ketepatan sejarah, dan etika keseimbangan angka.',
    methodologyBannerTitle: 'Prinsip Metodologi Ilmiah Kami',
    methodologyBannerBody:
      'Kami hanya menghubungkan ayat dengan fakta ilmiah yang mapan dan menjauhi spekulasi maupun numerologi yang dipaksakan.',
    homeLabel: 'Mukjizat Ilmiah',
    backToHub: 'Gerbang Mukjizat',
    backToPillar: 'Kembali ke Pilar',
    explorePillar: 'Jelajahi Pilar',
    readArticle: 'Baca Kajian Lengkap',
    articlesCount: 'kajian terverifikasi',
    scientificFactHeading: 'Fakta Ilmiah yang Mapan',
    azharNoteHeading: 'Keseimbangan Ilmiah & Tadabbur',
    sourcesHeading: 'Sumber Ilmiah & Tafsir',
    openInMushaf: 'Buka di Mushaf',
    studioCard: 'Kartu Studio',
    searchPlaceholder: 'Cari: embriologi, perluasan alam semesta, sidik jari...',
  },
  it: {
    badge: 'Segni Scientifici e Cosmici · Rigore di Al-Azhar',
    hubTitle: 'Enciclopedia dei Segni Scientifici e Cosmici',
    hubSubtitle:
      'Cinque pilastri verificati su biologia umana, cosmo, terra e mari, precisione storica ed etica numerica equilibrata.',
    methodologyBannerTitle: 'La Nostra Disciplina Metodologica',
    methodologyBannerBody:
      'Colleghiamo i versetti solo a fatti scientifici accertati, evitando speculazioni e numerologia forzata.',
    homeLabel: 'Segni Scientifici',
    backToHub: 'Portale Scientifico',
    backToPillar: 'Torna al pilastro',
    explorePillar: 'Esplora i dossier',
    readArticle: 'Leggi dossier completo',
    articlesCount: 'dossier verificati',
    scientificFactHeading: 'Fatto Scientifico Accertato',
    azharNoteHeading: 'Equilibrio Accademico e Riflessione',
    sourcesHeading: 'Fonti Verificate',
    openInMushaf: 'Apri nel Mushaf',
    studioCard: 'Scheda Studio',
    searchPlaceholder: 'Cerca: embriologia, espansione universale, impronte...',
  },
};

export const MIRACLES_PILLARS: MiraclesPillar[] = [
  {
    id: 'miracles-human',
    order: 1,
    titleAr: '١. الإعجاز في الإنسان والطب والأجنّة',
    titleEn: '1. Human Biology, Medicine & Embryology',
    summaryAr:
      'أطوار خلق الجنين، بصمة البنان، مراكز الألم في الجلد، الناصية والفص الجبهي، سبق السمع للبصر، والعسل فيه شفاء.',
    summaryEn:
      'Embryonic stages, unique fingerprints, skin pain receptors, the prefrontal cortex, hearing before sight, and the healing properties of honey.',
  },
  {
    id: 'miracles-cosmos',
    order: 2,
    titleAr: '٢. الإعجاز في الكون والفلك والسماء',
    titleEn: '2. Cosmology, Astronomy & the Heavens',
    summaryAr:
      'الرتق والفتق وبداية الكون، توسّع الكون «وإنا لموسعون»، مدارات الشمس والقمر، السماء السقف المحفوظ، والنجم الطارق.',
    summaryEn:
      'Cosmic origin (Ratq & Fatq), the expanding universe, solar and lunar orbits, Earth’s protective atmosphere, and pulsing stars.',
  },
  {
    id: 'miracles-earth',
    order: 3,
    titleAr: '٣. الإعجاز في الأرض والبحار والطبيعة',
    titleEn: '3. Earth Sciences, Oceans & Living Nature',
    summaryAr:
      'الجبال أوتاداً، البرزخ بين البحرين، الظلمات والأمواج الداخلية في أعماق البحار، الرياح اللواقح ودورة الماء، وعالم النحل والنمل.',
    summaryEn:
      'Mountain roots as pegs, oceanic barriers, deep-sea internal waves & darkness, pollinating winds, and the communities of bees and ants.',
  },
  {
    id: 'miracles-history',
    order: 4,
    titleAr: '٤. الإعجاز التاريخي والغيبي والبياني',
    titleEn: '4. Historical, Prophetic & Linguistic Precision',
    summaryAr:
      'نجاة بدن فرعون، غلبة الروم في أدنى الأرض، التفريق التاريخي الدقيق بين «الملك» و«فرعون»، ودقة الألفاظ بين المطر والغيث والسنة والعام.',
    summaryEn:
      'Preservation of Pharaoh’s body, Roman victory at the lowest land, exact historical distinction between "King" and "Pharaoh", and unmatched Arabic precision.',
  },
  {
    id: 'miracles-numbers-ethics',
    order: 5,
    titleAr: '٥. الإعجاز البياني والتناسق القرآني (دراز والسامرائي وضوابط الأرقام)',
    titleEn: '5. Rhetorical Harmony (Draz & Al-Samarrai) & Numerical Ethics',
    summaryAr:
      'موقف الأزهر الشريف الوسطي: إثبات الإعجاز البياني والتناسق البنائي الثابت («النبأ العظيم» و«التعبير القرآني»)، مع التحذير العلمي الواضح من تكلّف الأرقام والشبهات.',
    summaryEn:
      'Al-Azhar’s balanced stance: showcasing enduring rhetorical and structural harmony (Draz & Al-Samarrai) while warning firmly against speculative numerology.',
  },
  {
    id: 'miracles-sunnah',
    order: 6,
    titleAr: '٦. الإعجاز العلمي والطبي والكوني في السنة النبوية الشريفة',
    titleEn: '6. Scientific, Medical & Cosmic Signs in the Authentic Sunnah',
    summaryAr:
      'مباحث موثّقة من الصحيحين فقط: مفاصل الإنسان الـ ٣٦٠، سبق الحجر الصحي، السواك والأراك، عجب الذنب، عودة أرض العرب مروجاً وأنهاراً، والطب الوقائي بضوابط الأزهر.',
    summaryEn:
      'Strictly Sahih Bukhari & Muslim dossiers: the 360 human joints, epidemic quarantine, Miswak oral health, embryonic primitive node, Green Arabia paleoclimate, and preventive nutrition.',
  },
  {
    id: 'miracles-quran-engineering',
    order: 7,
    titleAr: '٧. هندسة وإحكام القرآن الكريم',
    titleEn: '7. Architecture & Precision of the Holy Quran',
    summaryAr:
      'مجلدات مرجعية مؤصّلة من أمهات كتب النظم والمناسبات والبيان: «النبأ العظيم» لدراز، «نظم الدرر» للبقاعي، «دلائل الإعجاز» للجرجاني، «درة التنزيل» للإسكافي، «الفروق» و«المفردات»، «الخصائص» و«البرهان»، و«الإتقان» وضوابط الأزهر.',
    summaryEn:
      'Book-anchored scholarly monographs from foundational classics of Quranic coherence, rhetoric, ring symmetry, lexical precision, and Al-Azhar verification standards.',
  },
];

const MIRACLES_ARTICLES_PART1: MiracleArticle[] = [
  {
    id: 'human-embryology',
    pillarId: 'miracles-human',
    titleAr: 'أطوار خلق الجنين في الظلمات الثلاث',
    titleEn: 'Sequential Stages of Human Embryology',
    subtitleAr: 'وصفٌ قرآني دقيق لتدرّج الخلق: نطفة أمشاج، فعلقة، فمضغة مخلقة وغير مخلقة، فعظام تُكسى لحماً',
    subtitleEn: 'Remarkably ordered Quranic terminology matching modern developmental stages in the womb',
    surahNumber: 23,
    ayahNumber: 14,
    quranVerse: {
      arabicText: 'ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا ثُمَّ أَنشَأْنَاهُ خَلْقًا آخَرَ فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ',
      translationEn: 'Then We made the drop into a clinging clot, and We made the clot into a lump, and We made the lump bones, and We covered the bones with flesh; then We developed him into another creation. So blessed is Allah, the best of creators.',
      referenceAr: 'سورة المؤمنون · الآية ١٤',
      referenceEn: 'Surah Al-Mu’minun 23:14',
    },
    scientificFactAr:
      'أثبت علم الأجنّة الحديث بعد اختراع المجهر بقرون أن الجنين لا يبدأ إنساناً مصغراً كاملاً (كما كان سائداً في الطب القديم)، بل يمرّ بأطوار متعاقبة دقيقة: البويضة المخصبة (النطفة الأمشاج)، ثم مرحلة الانغراس والتعلق بجدار الرحم (العلقة)، ثم الكتلة المجزأة ذات البراعم الفلقية الشبيهة بالمضغة، ثم تكون الغضاريف والعظام يليها إحاطتها بالعضلات، كل ذلك محاطاً بثلاثة أغلفة واقية (جدار البطن، وجدار الرحم، والأغشية الجنينية).',
    scientificFactEn:
      'Modern embryology proved centuries after microscopy that the human embryo does not start as a miniature fully formed person; rather, it progresses through fertilization (mixed drop), implantation clinging to the uterine wall (Alaqah), somite-segmented bud stage (Mudghah), and skeletal formation followed by muscle wrapping—protected within three anatomical layers.',
    reflectionParagraphsAr: [
      'قبل أكثر من ١٤٠٠ عام وفي بيئة لم تعرف المجاهر ولا علم الأنسجة، استعمل القرآن الكريم ألفاظاً عربية مذهلة في دقتها اللغوية والوصفية لتصوير تطور الجنين مرحلةً تلو أخرى باستخدام حرف التعقيب والتراخي (ثُمَّ) و(الفاء).',
      'وقد أدهش هذا التوافق علماء الأجنة المعاصرين، وفي مقدمتهم عالم الأجنة الكندي البروفيسور كيث مور (Keith Moore) صاحب المرجع الطبي العالمي الشهير «The Developing Human»، حين درس النصوص القرآنية المفسّرة بعلم الأجنة.',
    ],
    reflectionParagraphsEn: [
      'Over 1,400 years before microscopes and histology, the Quran described fetal progression using extraordinarily exact Arabic terms connected with sequential particles.',
      'This clarity drew global scholarly admiration from modern embryologists examining the coherence between the Quranic text and observable developmental biology.',
    ],
    azharRuleNoteAr:
      'المقصد الأول للآية هو استشعار عظمة الله وقدرته على البعث بعد الموت، وجاء التوافق العلمي الثابت ليزيد المؤمن يقيناً ﴿فتبارك الله أحسن الخالقين﴾.',
    azharRuleNoteEn:
      'The verse’s primary spiritual aim is awe of Allah’s creative power and certainty in the resurrection; established embryology deepens that gratitude.',
    sourcesAr: [
      'تفسير ابن كثير وتفسير الوسيط للشيخ محمد سيد طنطاوي (سورة المؤمنون ١٢–١٤)',
      'Keith L. Moore, The Developing Human: Clinically Oriented Embryology',
    ],
    sourcesEn: [
      'Tafsir Ibn Kathir & Al-Waseet on Surah Al-Mu’minun 23:12-14',
      'Keith L. Moore, The Developing Human: Clinically Oriented Embryology',
    ],
    keywords: ['خلق الجنين', 'اطوار الجنين', 'العلقة', 'المضغة', 'الظلمات الثلاث', 'embryology'],
  },
  {
    id: 'human-fingerprints',
    pillarId: 'miracles-human',
    titleAr: 'تسوية البنان (تفرد بصمة الأصابع البشرية)',
    titleEn: 'Unique Human Fingerprints (Taswiyat al-Banan)',
    subtitleAr: 'لماذا خصّ القرآن أطراف الأصابع «البنان» بالذكر عند إثبات دقة البعث وإعادة الخلق؟',
    subtitleEn: 'Why the Quran singles out the very fingertips when affirming the precision of human resurrection',
    surahNumber: 75,
    ayahNumber: 4,
    quranVerse: {
      arabicText: 'أَيَحْسَبُ الْإِنسَانُ أَلَّن نَّجْمَعَ عِظَامَهُ ۝ بَلَىٰ قَادِرِينَ عَلَىٰ أَن نُّسَوِّيَ بَنَانَهُ',
      translationEn: 'Does man think that We will not assemble his bones? Yes. [We are] Able [even] to proportion his fingertips.',
      referenceAr: 'سورة القيامة · الآيتان ٣–٤',
      referenceEn: 'Surah Al-Qiyamah 75:3-4',
    },
    scientificFactAr:
      'أثبت الطب الشرعي الحديث منذ أواخر القرن التاسع عشر (أبحاث فرانسيس غالتون ١٨٩٢م) أن الخطوط الحلمية الدقيقة في أطراف أصابع الإنسان (البنان) تتشكل في الشهر الرابع من الحياة الجنينية ولا تتطابق أبداً بين شخصين على وجه الأرض — حتى بين التوأم المتطابق جينياً — وتظل ثابتة طوال عمر الإنسان.',
    scientificFactEn:
      'Modern forensic science (established in the late 19th century) confirmed that epidermal ridge patterns on human fingertips form during fetal development, never duplicate between any two humans—not even identical twins—and remain unchanged for life.',
    reflectionParagraphsAr: [
      'حين استبعد المنكرون قدرة الله على جمع العظام المتفرقة، لم يقل القرآن «قادرين على أن نجمع رأسه أو صدره»، بل اختار أدق تفصيل حيوي يميّز هوية كل إنسان على الإطلاق: أطراف أصابعه (بنانه)!',
      'ولم تعرف البشرية سرّ التفرد الكامل لبصمة الأصابع إلا بعد نزول القرآن بأكثر من اثني عشر قرناً.',
    ],
    reflectionParagraphsEn: [
      'When skeptics questioned reassembling scattered bones, the Quran pointed specifically to the most intricate personal identifier on the human body: the fingertips.',
      'Humanity only uncovered the biometric uniqueness of fingerprints more than twelve centuries after revelation.',
    ],
    azharRuleNoteAr:
      'الآية تدل لغةً على إتقان إعادة أصغر عظام وأطراف الإنسان، وزاد العلم الحديث معناها بهاءً بكشف أن البنان هو توقيع الهوية الفريد لكل إنسان.',
    azharRuleNoteEn:
      'Linguistically affirming Allah’s mastery down to the finest bones and tips, the verse gains added wonder through modern biometric science.',
    sourcesAr: [
      'تفسير القرطبي والشعراوي (سورة القيامة ٣–٤)',
      'موسوعة الطب الشرعي وعلوم البصمات الحيوية',
    ],
    sourcesEn: [
      'Tafsir Al-Qurtubi & Al-Shaarawi on Surah Al-Qiyamah 75:3-4',
      'Modern Forensic Dermatoglyphics References',
    ],
    keywords: ['البنان', 'بصمة الاصابع', 'بصمة الانسان', 'القيامة 4', 'fingerprints'],
  },
  {
    id: 'human-skin-receptors',
    pillarId: 'miracles-human',
    titleAr: 'مراكز الإحساس بالألم في طبقات الجلد',
    titleEn: 'Pain Receptors in the Human Skin',
    subtitleAr: 'الربط الدقيق في سورة النساء (٥٦) بين «الجلد» وتجدد الشعور بالألم',
    subtitleEn: 'Surah An-Nisa 4:56 directly connects intact skin with the sensation of burning pain',
    surahNumber: 4,
    ayahNumber: 56,
    quranVerse: {
      arabicText: 'كُلَّمَا نَضِجَتْ جُلُودُهُم بَدَّلْنَاهُمْ جُلُودًا غَيْرَهَا لِيَذُوقُوا الْعَذَابَ',
      translationEn: 'Every time their skins are roasted through We will replace them with other skins so they may taste the punishment.',
      referenceAr: 'سورة النساء · الآية ٥٦',
      referenceEn: 'Surah An-Nisa 4:56',
    },
    scientificFactAr:
      'اكتشف علم التشريح والأعصاب الحديث أن النهايات العصبية المستقبِلة للألم والحرارة (Nociceptors & Thermoreceptors) تتركز أساساً في طبقات الجلد (البشرة والأدمة)، وأن الحروق العميقة من الدرجة الثالثة حين تُتلف طبقات الجلد بالكامل تفقد معها الأعصاب الحسية فلا يشعر المصاب بألم الحرق في ذلك الموضع إلا إذا تجددت أنسجة الجلد العصبية.',
    scientificFactEn:
      'Modern neuroanatomy established that pain and thermal nerve receptors (nociceptors) reside primarily in the skin layers; full-thickness third-degree burns destroy these nerve endings, eliminating pain sensation unless new skin receptors exist.',
    reflectionParagraphsAr: [
      'كان الشائع قديماً أن الجسم كله يشعر بالألم بالدرجة نفسها حتى العظام والأحشاء العميقة، فجاءت الآية الكريمة ببيان السبب المباشر لتبديل الجلود: ﴿لِيَذُوقُوا الْعَذَابَ﴾.',
      'وهذه إشارة طبية وتشريحية مدهشة تُظهر دقة الوحي الإلهي في التعبير عن حقائق الخلق.',
    ],
    reflectionParagraphsEn: [
      'Long before neuroanatomy mapped sensory nerve endings, the verse explicitly tied replacing burned skin to "so that they may taste the pain."',
      'The precision aligns seamlessly with modern burn-medicine physiology.',
    ],
    azharRuleNoteAr:
      'الآية تحذير عظيم من الكبر وتكذيب الحق، وتتضمن في الوقت ذاته إشارة تشريحية دقيقة مطابقة للحقائق الطبية القطعية.',
    azharRuleNoteEn:
      'A solemn moral warning that incidentally reflects an exact, established anatomical reality.',
    sourcesAr: [
      'تفسير الوسيط ومجمع البحوث الإسلامية (سورة النساء ٥٦)',
      'Gray’s Anatomy — Cutaneous Sensory Receptors',
    ],
    sourcesEn: [
      'Al-Waseet & Al-Azhar Islamic Research Academy (4:56)',
      'Gray’s Anatomy — Cutaneous Sensory Receptors',
    ],
    keywords: ['الجلد والالم', 'نضجت جلودهم', 'الاعصاب الحسية', 'النساء 56', 'pain receptors'],
  },
  {
    id: 'human-prefrontal-nasiyah',
    pillarId: 'miracles-human',
    titleAr: 'الناصية (الفص الجبهي الأمامي) واتخاذ القرار والصدق والكذب',
    titleEn: 'The Forelock (Prefrontal Cortex) & Decision-Making',
    subtitleAr: 'لماذا وصف القرآن مقدمة الرأس «الناصية» بالكذب والخطأ؟',
    subtitleEn: 'Why Surah Al-Alaq attributes lying and error directly to the front region of the head',
    surahNumber: 96,
    ayahNumber: 15,
    quranVerse: {
      arabicText: 'كَلَّا لَئِن لَّمْ يَنتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ ۝ نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ',
      translationEn: 'No! If he does not desist, We will surely drag him by the forelock — a lying, sinning forelock.',
      referenceAr: 'سورة العلق · الآيتان ١٥–١٦',
      referenceEn: 'Surah Al-Alaq 96:15-16',
    },
    scientificFactAr:
      'أثبتت أبحاث علوم الأعصاب والتصوير الدماغي الوظيفي (fMRI) في القرن العشرين أن المنطقة الأمامية العليا من المخ الواقعة خلف الجبهة مباشرةً — قشرة الفص الجبهي الأمامي (Prefrontal Cortex) — هي المركز القيادي المسؤول عن التخطيط واتخاذ القرار، والصدق والكذب، وضبط السلوك الأخلاقي والعدوانية.',
    scientificFactEn:
      'Modern neuroscience and functional brain imaging confirmed that the prefrontal cortex—directly behind the forehead (Nasiyah)—serves as the brain’s executive center governing planning, moral judgment, truthfulness, and deception.',
    reflectionParagraphsAr: [
      'لم يقل النص «رجل كاذب خاطئ» فحسب، بل نسب الكذب والخطأ إلى «الناصية» (مقدمة الرأس)، وهو تعبير يجمع بين البلاغة العربية في المجاز المرسل وبين الدقة العلمية الباهرة في وظيفة الفص الجبهي للمخ.',
    ],
    reflectionParagraphsEn: [
      'Ascribing lying and wrongdoing directly to the forelock unites classical Arabic eloquence with a stunning anatomical reality uncovered by modern brain science.',
    ],
    azharRuleNoteAr:
      'أشار المفسرون إلى دلالة التعبير البلاغية في إذلال المستكبر، وكشف علم الأعصاب المعاصر توافقاً لطيفاً مع مركز القرار الأخلاقي في الدماغ.',
    azharRuleNoteEn:
      'Classical rhetoric and modern cognitive neuroscience harmonize effortlessly here.',
    sourcesAr: [
      'تفسير ابن كثير (سورة العلق ١٥–١٦)',
      'Kandel et al., Principles of Neural Science (Prefrontal Cortex)',
    ],
    sourcesEn: [
      'Tafsir Ibn Kathir on Surah Al-Alaq 96:15-16',
      'Kandel et al., Principles of Neural Science',
    ],
    keywords: ['الناصية', 'الفص الجبهي', 'ناصية كاذبة خاطئة', 'العلق 15', 'prefrontal cortex'],
  },
  {
    id: 'human-hearing-before-sight',
    pillarId: 'miracles-human',
    titleAr: 'تقديم «السمع» على «البصر» وإفراد السمع وجمع الأبصار',
    titleEn: 'Hearing Preceding Sight in Embryology & Neuroscience',
    subtitleAr: 'لطيفة علمية ولغوية مطّردة في القرآن الكريم توافق تطور الحواس الجنينية',
    subtitleEn: 'A consistent Quranic pattern matching fetal sensory development and neurological architecture',
    surahNumber: 16,
    ayahNumber: 78,
    quranVerse: {
      arabicText: 'وَاللَّهُ أَخْرَجَكُم مِّن بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ لَعَلَّكُمْ تَشْكُرُونَ',
      translationEn: 'And Allah has extracted you from the wombs of your mothers not knowing a thing, and He made for you hearing and vision and hearts that perhaps you would be grateful.',
      referenceAr: 'سورة النحل · الآية ٧٨',
      referenceEn: 'Surah An-Nahl 16:78',
    },
    scientificFactAr:
      'أثبت علم الأجنة والطب الحديث أن حاسة السمع تنضج وتعمل أولاً في الجنين وهو داخل رحم أمه (حول الأسبوع ١٨–٢٤)، بينما تتأخر حاسة الإبصار الكامل إلى ما بعد الولادة حيث تتطور تدريجياً خلال الأشهر الأولى؛ كما أن السمع يظل يقظاً حتى في النوم وهو أول حاسة تعمل وآخر حاسة تتوقف.',
    scientificFactEn:
      'Medical embryology confirms that fetal hearing matures and functions in the womb months before birth, whereas clear focused vision develops progressively after birth; hearing is also the first sense to activate and the last to diminish.',
    reflectionParagraphsAr: [
      'في كل موضع يذكر فيه القرآن نشأة الحواس وترتيبها يقدّم «السمع» على «الأبصار» ثم «الأفئدة» (النحل ٧٨، السجدة ٩، الملك ٢٣، المؤمنون ٧٨)، في توافق مطّرد مع التدرج التكويني للحواس ثم الإدراك العقلي والقلبي.',
    ],
    reflectionParagraphsEn: [
      'Across multiple Surahs (16:78, 32:9, 67:23, 23:78), the Quran consistently orders hearing first, vision second, and cognitive/heart comprehension third—mirroring human neurodevelopment.',
    ],
    azharRuleNoteAr:
      'توافق بديع بين نظام البلاغة القرآنية والترتيب الفطري لنمو الحواس، يورث الشكر لله على نعمه الظاهرة والباطنة.',
    azharRuleNoteEn:
      'A harmonious convergence of linguistic beauty and developmental physiology inspiring gratitude.',
    sourcesAr: [
      'تفسير التحرير والتنوير لابن عاشور (النحل ٧٨)',
      'مراجع طب الأجنة ونمو الحواس الجنينية',
    ],
    sourcesEn: [
      'Ibn Ashur, At-Tahrir wat-Tanwir (16:78)',
      'Fetal Sensory Development Clinical Studies',
    ],
    keywords: ['السمع والابصار', 'تقديم السمع على البصر', 'النحل 78', 'hearing before sight'],
  },
  {
    id: 'cosmos-big-bang-ratq-fatq',
    pillarId: 'miracles-cosmos',
    titleAr: 'الرتق والفتق (بداية الكون الواحدة)',
    titleEn: 'Cosmic Origin: Joined Together Then Separated (Ratq & Fatq)',
    subtitleAr: 'إشارة سورة الأنبياء (٣٠) إلى نشأة السماوات والأرض من وحدة كونية ثم الفتق والماء أصل الحياة',
    subtitleEn: 'Surah Al-Anbiya 21:30 points to a unified cosmic origin and water as the foundation of all life',
    surahNumber: 21,
    ayahNumber: 30,
    quranVerse: {
      arabicText: 'أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا ۖ وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ ۖ أَفَلَا يُؤْمِنُونَ',
      translationEn: 'Have those who disbelieved not considered that the heavens and the earth were a joined entity, and We separated them and made from water every living thing? Then will they not believe?',
      referenceAr: 'سورة الأنبياء · الآية ٣٠',
      referenceEn: 'Surah Al-Anbiya 21:30',
    },
    scientificFactAr:
      'أجمعت الفيزياء الفلكية الحديثة (بعد رصد إشعاع الخلفية الكونية الميكروي وتمدد المجرات) على أن الكون لم يكن أزلياً ساكناً، بل بدأ من حالة عالية الكثافة والاندماج (الرتق) ثم انفصل وتمدّد (الفتق) لتتشكل منه المجرات والنجوم والكواكب، كما أثبتت البيولوجيا الحديثة أن الماء مكوّن أساسي لا غنى عنه لكل كائن حي على الأرض (يمثل ٦٠–٩٠٪ من الخلايا الحية).',
    scientificFactEn:
      'Modern astrophysics established through cosmic microwave background radiation that the universe had a definite beginning from an intensely unified state before separating into cosmic structures—while modern biology confirms that liquid water is indispensable to every known living organism.',
    reflectionParagraphsAr: [
      'أبطلت الفيزياء الكونية الحديثة الفكرة الفلسفية القديمة بأزلية الكون، وأثبتت أن للكون بداية زمنية محددة، وهو ما يلتقي بوضوح مع تقرير القرآن أن السماوات والأرض كانتا رتقاً ففتقهما الخالق سبحانه.',
      'وتجمع الآية في سطر واحد بين حقيقتين كونيتين كبريين: وحدة أصل الكون، والماء أساس كل حياة.',
    ],
    reflectionParagraphsEn: [
      'Modern cosmology overturned ancient assumptions of an eternal static cosmos, affirming a definite beginning—resonating powerfully with Surah Al-Anbiya 21:30.',
      'In one concise verse, the Quran pairs the unified origin of the cosmos with water as the universal cradle of life.',
    ],
    azharRuleNoteAr:
      'نؤكد هنا على الحقيقة القطعية (بداية الكون ووحدة نشأته وأصل الحياة من الماء) دون تقييد النص القرآني بتفاصيل نماذج فيزيائية قد تتطور مستقبلاً.',
    azharRuleNoteEn:
      'We focus on settled cosmic realities (a definite unified origin and water as life’s basis) without tying revelation to evolving sub-theories.',
    sourcesAr: [
      'تفسير الطبري وابن كثير والوسيط (الأنبياء ٣٠)',
      'أبحاث الفيزياء الفلكية المرصودة (إشعاع الخلفية الكونية)',
    ],
    sourcesEn: [
      'Tafsir Al-Tabari, Ibn Kathir & Al-Waseet (21:30)',
      'Observational Cosmology & Astrobiology Foundations',
    ],
    keywords: ['الرتق والفتق', 'الانفجار العظيم', 'بداية الكون', 'وجعلنا من الماء كل شيء حي', 'big bang'],
  },
  {
    id: 'cosmos-expansion',
    pillarId: 'miracles-cosmos',
    titleAr: 'توسّع الكون المستمر ﴿وَإِنَّا لَمُوسِعُونَ﴾',
    titleEn: 'The Expanding Universe (Wa Inna la-Musi’un)',
    subtitleAr: 'حقيقة تمدد الفضاء وتباعد المجرات التي رصدها الفلك الحديث في القرن العشرين',
    subtitleEn: 'The continuous expansion of space observed by 20th-century astronomy',
    surahNumber: 51,
    ayahNumber: 47,
    quranVerse: {
      arabicText: 'وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ',
      translationEn: 'And the heaven We constructed with strength, and indeed, We are [its] expander.',
      referenceAr: 'سورة الذاريات · الآية ٤٧',
      referenceEn: 'Surah Adh-Dhariyat 51:47',
    },
    scientificFactAr:
      'في عام ١٩٢٩م رصد عالم الفلك إدوين هابل تباعد المجرات عن بعضها بانتظام (الانزياح نحو الأحمر)، مما أثبت بشكل قاطع ومرصود أن الكون في حالة توسّع مستمر ومتسارع وليس ساكناً ثابت الأبعاد كما اعتقدت البشرية لآلاف السنين.',
    scientificFactEn:
      'In 1929, Edwin Hubble’s redshift observations proved definitively that galaxies are receding from one another—showing that the fabric of the universe is continually expanding rather than static.',
    reflectionParagraphsAr: [
      'جاءت صيغة اسم الفاعل ﴿لَمُوسِعُونَ﴾ في اللغة العربية لتفيد الاستمرار والتجدد مع سعة القدرة والرزق، ففي الوقت الذي ظن فيه العلم القديم أن السماء قبة ثابتة لا تتغير، أخبر القرآن عن بناء السماء بقوة وتوسعتها المستمرة.',
    ],
    reflectionParagraphsEn: [
      'The Arabic active participle "la-Musi’un" conveys ongoing, continuous expansion—uttered fourteen centuries before telescopes revealed cosmic expansion.',
    ],
    azharRuleNoteAr:
      'يجمع التعبير القرآني بين سعة قدرة الله وغناه وبين الحقيقة المرصودة لتوسع الفضاء الكوني، وكلاهما يورث تعظيم الخالق جل جلاله.',
    azharRuleNoteEn:
      'The verse encompasses both Allah’s boundless power and the observed expansion of the cosmos.',
    sourcesAr: [
      'تفسير الشعراوي والتفسير الوسيط (الذاريات ٤٧)',
      'أرصاد هابل وتلسكوب جيمس ويب في تمدد الكون',
    ],
    sourcesEn: [
      'Tafsir Al-Shaarawi & Al-Waseet (51:47)',
      'Hubble & Modern Observational Cosmology',
    ],
    keywords: ['توسع الكون', 'وانا لموسعون', 'الذاريات 47', 'تمدد الكون', 'expanding universe'],
  },
  {
    id: 'cosmos-orbits',
    pillarId: 'miracles-cosmos',
    titleAr: 'مدارات الشمس والقمر وحركة الأجرام في الفلك',
    titleEn: 'Precision Orbits of the Sun, Moon & Celestial Bodies',
    subtitleAr: '﴿وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ﴾: لا سكون مطلق في الكون، فحتى الشمس تجري في مدارها',
    subtitleEn: 'Every celestial body—including the Sun itself—glides along its own precisely calculated orbit',
    surahNumber: 36,
    ayahNumber: 40,
    quranVerse: {
      arabicText: 'وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ ۝ ... لَا الشَّمْسُ يَنبَغِي لَهَا أَن تُدْرِكَ الْقَمَرَ وَلَا اللَّيْلُ سَابِقُ النَّهَارِ ۚ وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ',
      translationEn: 'And the sun runs [on course] toward its stopping point... It is not allowable for the sun to reach the moon, nor does the night overtake the day, but each, in an orbit, is swimming.',
      referenceAr: 'سورة يس · الآيات ٣٨–٤٠',
      referenceEn: 'Surah Ya-Sin 36:38-40',
    },
    scientificFactAr:
      'ظنّ الفلك في مرحلة ما أن الشمس ثابتة تماماً في مركز الكون، ثم أثبت علم الفلك الحديث أن الشمس نفسها تتحرك وتجري مع مجموعتها الشمسية في مدار هائل حول مركز مجرة درب التبانة بسرعة تفوق ٢٠٠ كيلومتر في الثانية، بينما يدور القمر حول الأرض وتدور الأرض حول الشمس في توازن جاذبي مذهل.',
    scientificFactEn:
      'Modern astronomy confirmed that the Sun is not stationary; it orbits the center of the Milky Way galaxy at over 200 km/s alongside its planets, while the Moon orbits Earth and Earth orbits the Sun in exquisitely balanced gravitational paths.',
    reflectionParagraphsAr: [
      'لفظ ﴿يَسْبَحُونَ﴾ في العربية أدق من مجرد «يمشون»؛ لأن السباحة تعني الحركة الانسيابية الذاتية داخل وسطٍ محيطٍ مع الدوران، وهو وصفٌ فلكي معجز لحركة الكواكب والنجوم في الفضاء.',
      'كما أن التفريق القرآني بين الشمس («ضياءً وسراجاً» أي مصدر ضوء ذاتي) والقمر («نوراً» أي عاكس للضوء) في سورة يونس (٥) والفرقان (٦١) يطابق الحقيقة الفلكية بدقة تامة.',
    ],
    reflectionParagraphsEn: [
      'The verb "yasbahun" (gliding/swimming smoothly in motion) captures effortless orbital rotation in space—alongside the Quran’s consistent distinction between the Sun as a self-luminous lamp (Siraj/Diya) and the Moon as reflected light (Nur).',
    ],
    azharRuleNoteAr:
      'دعوة قرآنية دائمة للتفكر في دقة النظام الكوني التي تشهد بعلم وحكمة العزيز العليم.',
    azharRuleNoteEn:
      'A timeless invitation to reflect upon the mathematical harmony designed by the All-Knowing Creator.',
    sourcesAr: [
      'تفسير ابن كثير والشعراوي (يس ٣٨–٤٠، يونس ٥)',
      'أساسيات الفيزياء الفلكية وحركة المجموعة الشمسية',
    ],
    sourcesEn: [
      'Tafsir Ibn Kathir & Al-Shaarawi (36:38-40, 10:5)',
      'Astrophysics of Galactic & Planetary Orbits',
    ],
    keywords: ['مدارات الكواكب', 'كل في فلك يسبحون', 'الشمس تجري لمستقر لها', 'ضياء ونور', 'orbits'],
  },
  {
    id: 'cosmos-protective-canopy',
    pillarId: 'miracles-cosmos',
    titleAr: 'السماء السقف المحفوظ (درع الغلاف الجوي والمجال المغناطيسي)',
    titleEn: 'The Sky as a Protected Canopy (Atmosphere & Magnetosphere)',
    subtitleAr: 'كيف تحمي السماء الحياة على الأرض من الإشعاعات الكونية القاتلة والنيازك؟',
    subtitleEn: 'How Earth’s atmospheric and magnetic shields safeguard life from cosmic radiation and meteors',
    surahNumber: 21,
    ayahNumber: 32,
    quranVerse: {
      arabicText: 'وَجَعَلْنَا السَّمَاءَ سَقْفًا مَّحْفُوظًا ۖ وَهُمْ عَنْ آيَاتِهَا مُعْرِضُونَ',
      translationEn: 'And We made the sky a protected ceiling, but they, from its signs, are turning away.',
      referenceAr: 'سورة الأنبياء · الآية ٣٢',
      referenceEn: 'Surah Al-Anbiya 21:32',
    },
    scientificFactAr:
      'كشفت علوم الفضاء والغلاف الجوي أن الغلاف الجوي للأرض (وطبقة الأوزون) والغلاف المغناطيسي (أحزمة فان ألن) يعملان كسقفٍ واقٍ يحرق ملايين الشهب والنيازك يومياً قبل وصولها للأرض، ويصدّ الرياح الشمسية والأشعة فوق البنفسجية والكونية المدمّرة، ويحافظ على دفء الأرض وتوازن الأكسجين.',
    scientificFactEn:
      'Atmospheric and space sciences revealed that Earth’s atmosphere, ozone layer, and magnetosphere function as a protective ceiling—burning up millions of meteoroids daily, deflecting lethal solar radiation, and stabilizing life-sustaining temperatures.',
    reflectionParagraphsAr: [
      'بدون هذا «السقف المحفوظ» الذي نعيش تحته آمنين دون أن نشعر به، لا استحالت الحياة على كوكب الأرض في لحظات، ولتحول سطحه إلى صحراء قاحلة مثقبة بالنيازك كسطح القمر!',
    ],
    reflectionParagraphsEn: [
      'Without this invisible protective canopy, Earth’s surface would be bombarded by meteors and deadly radiation like the barren Moon.',
    ],
    azharRuleNoteAr:
      'نعمة الحفظ الكوني تستوجب التأمل والشكر وعدم الإعراض عن آيات الله في السماء.',
    azharRuleNoteEn:
      'Cosmic protection invites awe and gratitude rather than heedlessness.',
    sourcesAr: [
      'تفسير الوسيط (الأنبياء ٣٢)',
      'NASA Atmospheric & Magnetospheric Science Overview',
    ],
    sourcesEn: [
      'Al-Waseet Commentary (21:32)',
      'NASA Earth Atmosphere & Magnetosphere Overview',
    ],
    keywords: ['السقف المحفوظ', 'الغلاف الجوي', 'الاوزون', 'الأنبياء 32', 'protective canopy'],
  },
];

export const MIRACLES_ARTICLES: MiracleArticle[] = [
  ...MIRACLES_ARTICLES_PART1,
  ...MIRACLES_ARTICLES_PART2,
  ...MIRACLES_ARTICLES_PART3,
];
