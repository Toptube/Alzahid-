import type { AppLocale } from '../i18n/languages';

export type Localized8 = Record<AppLocale, string>;

export interface YaqeenChapter {
  id: string;
  order: number;
  eraBadge: Localized8;
  title: Localized8;
  subtitle: Localized8;
  keywordsAr: string[];
  keywordsEn: string[];
}

export interface YaqeenArticle {
  id: string;
  chapterId: string;
  order: number;
  title: Localized8;
  question: Localized8;
  doubtOrigin: Localized8;
  dialogueAnswer: Localized8;
  quranVerseAr: string;
  quranRef: Localized8;
  quranMeaning: Localized8;
  scholarlyInsight: Localized8;
  takeaway: Localized8;
  sourceAttribution: Localized8;
  keywordsAr: string[];
  keywordsEn: string[];
}

export const YAQEEN_INTRO_COPY: Record<
  AppLocale,
  {
    title: string;
    subtitle: string;
    manifesto: string;
    authorityNote: string;
    searchPlaceholder: string;
    chaptersHeading: string;
    articlesCount: (n: number) => string;
    openChapter: string;
    backToChapters: string;
    backToList: string;
    homeBtn: string;
    prevArticle: string;
    nextArticle: string;
    questionLabel: string;
    originLabel: string;
    dialogueLabel: string;
    quranLabel: string;
    scholarlyLabel: string;
    takeawayLabel: string;
    sourceLabel: string;
    shareQuoteBtn: string;
    noResults: string;
  }
> = {
  ar: {
    title: 'اليقين والبراهين (الرد على الشبهات)',
    subtitle: 'حوار ناضج بين العقل والإيمان، ونور اليقين، وبيان علمي واضح للشبهات والمتشابهات',
    manifesto:
      'هذه الموسوعة مساحة فكرية راسخة تجمع بين العقل الصريح والنقل الصحيح؛ تبدأ من نشأة الكون ووجود الله سبحانه، مروراً بسيدنا آدم وبناء الكعبة وسيدنا عيسى والسيدة مريم عليهما السلام، وحفظ القرآن والسنّة ومتشابهات الآيات والآيات الكونية، وصولاً إلى الشبهات المعاصرة وبناء المجتمع على الصدق ومكارم الأخلاق — بأسلوب حواري ناضج يفتح باب الفهم ويغرس حب الله في القلوب.',
    authorityNote:
      'المنهج والمصادر: موثّق وفق أصول الأزهر الشريف وهيئة كبار العلماء ودار الإفتاء المصرية وكبار المفسّرين والمفكّرين المعتدلين.',
    searchPlaceholder: 'ابحث عن أي شبهة أو سؤال (مثال: وجود الله، الكعبة، عيسى، شكل الأرض، متشابهات)...',
    chaptersHeading: 'أبواب الموسوعة مرتّبة من البداية إلى العصر الحديث',
    articlesCount: (n) => `${n} مقالات موثّقة`,
    openChapter: 'استعرض الباب',
    backToChapters: 'كل الأبواب',
    backToList: 'رجوع لقائمة المقالات',
    homeBtn: 'الرئيسية',
    prevArticle: 'المقال السابق',
    nextArticle: 'المقال التالي',
    questionLabel: 'السؤال أو الشبهة المتداولة',
    originLabel: 'أصل الإشكال ومنشأ الشبهة',
    dialogueLabel: 'الحوار العقلي والبيان العلمي',
    quranLabel: 'شاهد من القرآن الكريم',
    scholarlyLabel: 'بيان العلماء والمفسّرين',
    takeawayLabel: 'خلاصة اليقين',
    sourceLabel: 'التوثيق العلمي',
    shareQuoteBtn: 'شارك الخلاصة في استوديو الزاهد',
    noResults: 'لم نجد مقالة مطابقة تماماً؛ جرّب كلمة أخرى أو تصفّح الأبواب السبعة بالترتيب.',
  },
  en: {
    title: 'Certainty & Proofs (Answering Doubts)',
    subtitle: 'A mature dialogue between reason and faith, illuminating certainty and clarifying doubts',
    manifesto:
      'This encyclopedia unites sound intellect with authentic revelation—moving chronologically from the origin of the cosmos and the existence of God, through Prophet Adam and the history of the Kaaba, Prophet Isa (Jesus) and Maryam (Mary), the preservation of the Quran and Sunnah, Quranic Mutashabihat and cosmic verses, to contemporary questions and building a society grounded in honesty and noble character.',
    authorityNote:
      'Methodology & Sources: Verified in accordance with Al-Azhar Al-Sharif, Egypt’s Council of Senior Scholars, Dar al-Ifta al-Misriyyah, and balanced classical & modern scholars.',
    searchPlaceholder: 'Search any question or topic (e.g. existence of God, Kaaba, Jesus, Earth, Quran)...',
    chaptersHeading: 'Encyclopedia Chapters — From Origin to Contemporary Questions',
    articlesCount: (n) => `${n} verified articles`,
    openChapter: 'Explore Chapter',
    backToChapters: 'All Chapters',
    backToList: 'Back to Articles',
    homeBtn: 'Home',
    prevArticle: 'Previous',
    nextArticle: 'Next',
    questionLabel: 'The Common Question / Doubt',
    originLabel: 'Where the Confusion Arises',
    dialogueLabel: 'Mature Dialogue & Clear Evidence',
    quranLabel: 'From the Noble Quran',
    scholarlyLabel: 'Scholarly & Exegetical Insight',
    takeawayLabel: 'Anchor of Certainty',
    sourceLabel: 'Verified Source',
    shareQuoteBtn: 'Design Card in Studio',
    noResults: 'No exact match found—try another keyword or browse the 7 chapters.',
  },
  es: {
    title: 'Certeza y Pruebas (Respuestas a Dudas)',
    subtitle: 'Un diálogo maduro entre razón y fe, iluminando la certeza y aclarando dudas',
    manifesto:
      'Esta enciclopedia une el intelecto sano con la revelación auténtica — avanzando desde el origen del cosmos y la existencia de Dios, pasando por el Profeta Adán y la historia de la Kaaba, Jesús y María, la preservación del Corán y la Sunnah, hasta las preguntas contemporáneas y la construcción de una sociedad fundada en la honestidad y la ética, según la metodología de Al-Azhar.',
    authorityNote:
      'Metodología y fuentes: Verificado conforme a Al-Azhar Al-Sharif, el Consejo de Grandes Sabios y Dar al-Ifta de Egipto.',
    searchPlaceholder: 'Busca cualquier pregunta o tema (ej.: existencia de Dios, Kaaba, Jesús, Corán)...',
    chaptersHeading: 'Capítulos de la Enciclopedia — Del origen a la época actual',
    articlesCount: (n) => `${n} artículos verificados`,
    openChapter: 'Explorar capítulo',
    backToChapters: 'Todos los capítulos',
    backToList: 'Volver a los artículos',
    homeBtn: 'Inicio',
    prevArticle: 'Anterior',
    nextArticle: 'Siguiente',
    questionLabel: 'Pregunta o duda común',
    originLabel: 'Origen de la confusión',
    dialogueLabel: 'Diálogo racional y evidencia clara',
    quranLabel: 'Del Noble Corán',
    scholarlyLabel: 'Explicación de los sabios',
    takeawayLabel: 'Síntesis de certeza',
    sourceLabel: 'Fuente verificada',
    shareQuoteBtn: 'Diseñar tarjeta en el Estudio',
    noResults: 'No se encontró coincidencia exacta — prueba otra palabra o explora los capítulos.',
  },
  fr: {
    title: 'Certitude & Preuves (Réponses aux Doutes)',
    subtitle: 'Dialogue mature entre raison et foi, clarté sur les doutes et versets',
    manifesto:
      'Cette encyclopédie unit raison saine et révélation authentique, depuis l’origine du cosmos et l’existence de Dieu, jusqu’à Adam, la Kaaba, Jésus et Marie, la préservation du Coran et les questions contemporaines, selon la méthodologie d’Al-Azhar.',
    authorityNote: 'Sources vérifiées selon Al-Azhar Al-Sharif et Dar al-Ifta d’Égypte.',
    searchPlaceholder: 'Rechercher une question (Dieu, Kaaba, Jésus, Terre, Coran)...',
    chaptersHeading: 'Chapitres classés de l’origine à nos jours',
    articlesCount: (n) => `${n} articles vérifiés`,
    openChapter: 'Ouvrir le chapitre',
    backToChapters: 'Tous les chapitres',
    backToList: 'Retour aux articles',
    homeBtn: 'Accueil',
    prevArticle: 'Précédent',
    nextArticle: 'Suivant',
    questionLabel: 'Question ou doute fréquent',
    originLabel: 'Origine du malentendu',
    dialogueLabel: 'Dialogue raisonné et preuves',
    quranLabel: 'Verset du Noble Coran',
    scholarlyLabel: 'Éclairage des savants',
    takeawayLabel: 'Point de certitude',
    sourceLabel: 'Référence vérifiée',
    shareQuoteBtn: 'Créer une carte dans le Studio',
    noResults: 'Aucun résultat exact — essayez un autre mot-clé.',
  },
  nl: {
    title: 'Zekerheid & Bewijzen (Antwoorden op Twijfels)',
    subtitle: 'Volwassen dialoog tussen rede en geloof, gebaseerd op Al-Azhar bronnen',
    manifesto:
      'Deze encyclopedie verbindt gezond verstand met authentieke openbaring—van het ontstaan van het heelal en het bestaan van God, via Adam en de Kaaba, Jezus en Maria, het behoud van de Koran tot hedendaagse vragen.',
    authorityNote: 'Geverifieerd volgens Al-Azhar Al-Sharif en Dar al-Ifta Egypte.',
    searchPlaceholder: 'Zoek een vraag (God, Kaaba, Jezus, Aarde, Koran)...',
    chaptersHeading: 'Hoofdstukken van oorsprong tot heden',
    articlesCount: (n) => `${n} artikelen`,
    openChapter: 'Open hoofdstuk',
    backToChapters: 'Alle hoofdstukken',
    backToList: 'Terug naar artikelen',
    homeBtn: 'Start',
    prevArticle: 'Vorige',
    nextArticle: 'Volgende',
    questionLabel: 'Veelgestelde vraag of twijfel',
    originLabel: 'Waarom de verwarring ontstaat',
    dialogueLabel: 'Redelijke dialoog en bewijs',
    quranLabel: 'Uit de Edele Koran',
    scholarlyLabel: 'Inzicht van geleerden',
    takeawayLabel: 'Kern van zekerheid',
    sourceLabel: 'Geverifieerde bron',
    shareQuoteBtn: 'Maak kaart in Studio',
    noResults: 'Geen exacte treffer gevonden.',
  },
  de: {
    title: 'Gewissheit & Beweise (Antworten auf Zweifel)',
    subtitle: 'Reifer Dialog zwischen Vernunft und Glauben nach Al-Azhar-Methodik',
    manifesto:
      'Diese Enzyklopädie verbindet klaren Verstand mit authentischer Offenbarung – vom Ursprung des Kosmos über Adam, die Kaaba, Jesus und Maria bis zur Bewahrung des Korans und Gegenwartsfragen.',
    authorityNote: 'Geprüft nach den Grundsätzen von Al-Azhar und Dar al-Ifta Ägypten.',
    searchPlaceholder: 'Frage suchen (Gott, Kaaba, Jesus, Erde, Koran)...',
    chaptersHeading: 'Kapitel vom Ursprung bis zur Gegenwart',
    articlesCount: (n) => `${n} Artikel`,
    openChapter: 'Kapitel öffnen',
    backToChapters: 'Alle Kapitel',
    backToList: 'Zurück zur Liste',
    homeBtn: 'Startseite',
    prevArticle: 'Zurück',
    nextArticle: 'Weiter',
    questionLabel: 'Häufige Frage / Zweifel',
    originLabel: 'Ursprung des Missverständnisses',
    dialogueLabel: 'Vernünftiger Dialog & Beweise',
    quranLabel: 'Aus dem Edlen Koran',
    scholarlyLabel: 'Sicht der Gelehrten',
    takeawayLabel: 'Kern der Gewissheit',
    sourceLabel: 'Geprüfte Quelle',
    shareQuoteBtn: 'Karte im Studio gestalten',
    noResults: 'Kein genauer Treffer gefunden.',
  },
  tr: {
    title: 'Yakin ve Deliller (Şüphelere Cevaplar)',
    subtitle: 'Akıl ve iman arasında olgun diyalog, Ezher kaynaklı kesin cevaplar',
    manifesto:
      'Bu ansiklopedi sahih vahiy ile selim aklı buluşturur: kâinatın yaratılışı ve Allah’ın varlığından Hz. Âdem ve Kâbe tarihine, Hz. İsa ve Meryem’den Kur’an’ın korunmasına ve çağdaş sorulara kadar.',
    authorityNote: 'Kaynaklar: El-Ezher ve Mısır Darü’l-İfta onaylı muteber âlimler.',
    searchPlaceholder: 'Bir soru veya konu ara (Allah, Kâbe, Hz. İsa, Dünya, Kur’an)...',
    chaptersHeading: 'Başlangıçtan Günümüze Bölümler',
    articlesCount: (n) => `${n} doğrulanmış makale`,
    openChapter: 'Bölümü Aç',
    backToChapters: 'Tüm Bölümler',
    backToList: 'Makalelere Dön',
    homeBtn: 'Ana Sayfa',
    prevArticle: 'Önceki',
    nextArticle: 'Sonraki',
    questionLabel: 'Sık Sorulan Soru / Şüphe',
    originLabel: 'Yanılgının Kaynağı',
    dialogueLabel: 'Olgun Diyalog ve Deliller',
    quranLabel: 'Kur’an-ı Kerim’den Delil',
    scholarlyLabel: 'Âlimlerin Açıklaması',
    takeawayLabel: 'Yakin Özeti',
    sourceLabel: 'Bilimsel Kaynak',
    shareQuoteBtn: 'Stüdyoda Kart Tasarla',
    noResults: 'Tam eşleşme bulunamadı.',
  },
  id: {
    title: 'Keyakinan & Dalil (Menjawab Syubhat)',
    subtitle: 'Dialog matang antara akal dan iman berdasarkan rujukan Al-Azhar',
    manifesto:
      'Ensiklopedia ini memadukan akal sehat dan wahyu yang sahih—mulai dari asal mula alam semesta dan wujud Allah, Nabi Adam dan sejarah Ka’bah, Nabi Isa dan Maryam, penjagaan Al-Qur’an hingga isu kontemporer.',
    authorityNote: 'Diverifikasi berdasarkan rujukan Al-Azhar Al-Sharif dan Dar al-Ifta Mesir.',
    searchPlaceholder: 'Cari pertanyaan (wujud Allah, Ka’bah, Nabi Isa, bumi, Al-Qur’an)...',
    chaptersHeading: 'Bab Ensiklopedia — Dari Awal Penciptaan hingga Kini',
    articlesCount: (n) => `${n} artikel terverifikasi`,
    openChapter: 'Buka Bab',
    backToChapters: 'Semua Bab',
    backToList: 'Kembali ke Daftar',
    homeBtn: 'Beranda',
    prevArticle: 'Sebelumnya',
    nextArticle: 'Berikutnya',
    questionLabel: 'Pertanyaan atau Syubhat',
    originLabel: 'Akar Kesalahpahaman',
    dialogueLabel: 'Dialog Matang & Pembuktian',
    quranLabel: 'Dalil dari Al-Qur’an',
    scholarlyLabel: 'Penjelasan Para Ulama',
    takeawayLabel: 'Inti Keyakinan',
    sourceLabel: 'Rujukan Terpercaya',
    shareQuoteBtn: 'Buat Kartu di Studio',
    noResults: 'Tidak ditemukan hasil yang cocok.',
  },
  it: {
    title: 'Certezza e Prove (Risposte ai Dubbi)',
    subtitle: 'Dialogo maturo tra ragione e fede secondo la metodologia di Al-Azhar',
    manifesto:
      'Questa enciclopedia unisce ragione sana e rivelazione autentica: dall’origine del cosmo all’esistenza di Dio, da Adamo e la Kaaba a Gesù e Maria, fino alla preservazione del Corano e alle domande contemporanee.',
    authorityNote: 'Fonti verificate secondo Al-Azhar Al-Sharif e Dar al-Ifta d’Egitto.',
    searchPlaceholder: 'Cerca una domanda (Dio, Kaaba, Gesù, Terra, Corano)...',
    chaptersHeading: 'Capitoli dall’Origine all’Età Contemporanea',
    articlesCount: (n) => `${n} articoli verificati`,
    openChapter: 'Apri Capitolo',
    backToChapters: 'Tutti i Capitoli',
    backToList: 'Torna agli Articoli',
    homeBtn: 'Home',
    prevArticle: 'Precedente',
    nextArticle: 'Successivo',
    questionLabel: 'Domanda o Dubbio Comune',
    originLabel: 'Origine dell’Equivoco',
    dialogueLabel: 'Dialogo Maturo e Prove',
    quranLabel: 'Dal Nobile Corano',
    scholarlyLabel: 'Spiegazione degli Studiosi',
    takeawayLabel: 'Sintesi di Certezza',
    sourceLabel: 'Fonte Verificata',
    shareQuoteBtn: 'Crea Scheda nello Studio',
    noResults: 'Nessun risultato trovato.',
  },
};

function make8(
  ar: string,
  en: string,
  overrides?: Partial<Record<Exclude<AppLocale, 'ar' | 'en'>, string>>
): Localized8 {
  return {
    ar,
    en,
    es: overrides?.es || en,
    fr: overrides?.fr || en,
    nl: overrides?.nl || en,
    de: overrides?.de || en,
    tr: overrides?.tr || en,
    id: overrides?.id || en,
    it: overrides?.it || en,
  };
}

export const YAQEEN_CHAPTERS: YaqeenChapter[] = [
  {
    id: 'origin-cosmos',
    order: 1,
    eraBadge: make8('١ · البداية والوجود', '1 · Origin & Existence', {
      fr: '1 · Origine & Existence',
      nl: '1 · Oorsprong & Bestaan',
      de: '1 · Ursprung & Existenz',
      tr: '1 · Başlangıç ve Varlık',
      id: '1 · Awal & Eksistensi',
      it: '1 · Origine ed Esistenza',
    }),
    title: make8('نشأة الكون ووجود الله — حوار العقل والإيمان', 'Origin of the Cosmos & Existence of God', {
      fr: 'Origine du Cosmos et Existence de Dieu',
      nl: 'Ontstaan van het Heelal & Bestaan van God',
      de: 'Ursprung des Kosmos & Existenz Gottes',
      tr: 'Kâinatın Yaratılışı ve Allah’ın Varlığı',
      id: 'Asal Mula Alam Semesta & Wujud Allah',
      it: 'Origine del Cosmo ed Esistenza di Dio',
    }),
    subtitle: make8(
      'حوار ناضج مع شبهات الإلحاد ومن يسمّون أنفسهم «المتنورين»، وبراهين الخلق والسببية وحكمة الابتلاء.',
      'Mature dialogue answering atheism, causality & fine-tuning proofs, and the wisdom of life’s trials.',
      {
        fr: 'Dialogue mature face à l’athéisme, preuves de causalité et sagesse des épreuves.',
        nl: 'Volwassen dialoog over atheïsme, causaliteit en de wijsheid van beproevingen.',
        de: 'Reifer Dialog über Atheismus, Kausalität, Feinabstimmung und Lebensprüfungen.',
        tr: 'Ateizm iddialarına olgun cevaplar, sebeplilik, düzen delilleri ve imtihan hikmeti.',
        id: 'Dialog matang menjawab ateisme, dalil sebab-akibat, keteraturan alam, dan hikmah ujian.',
        it: 'Dialogo maturo sull’ateismo, prove di causalità e saggezza delle prove della vita.',
      }
    ),
    keywordsAr: ['نشأة الكون', 'وجود الله', 'الالحاد', 'الإلحاد', 'الملحدين', 'المتنورين', 'الصدفة', 'الابتلاء', 'الشر', 'مصطفى محمود', 'العلم والايمان'],
    keywordsEn: ['existence of god', 'atheism', 'big bang', 'cosmos', 'origin', 'chance', 'evil', 'suffering', 'mustafa mahmoud'],
  },
  {
    id: 'adam-kaaba',
    order: 2,
    eraBadge: make8('٢ · فجر الإنسانية', '2 · Dawn of Humanity', {
      fr: '2 · Aube de l’Humanité',
      nl: '2 · Begin van de Mensheid',
      de: '2 · Beginn der Menschheit',
      tr: '2 · İnsanlığın Şafağı',
      id: '2 · Awal Kemanusiaan',
      it: '2 · Alba dell’Umanità',
    }),
    title: make8('سيدنا آدم وبناء الكعبة المشرّفة وتاريخها عبر العصور', 'Prophet Adam & History of Building the Kaaba', {
      fr: 'Le Prophète Adam et l’Histoire de la Kaaba',
      nl: 'Profeet Adam & de Geschiedenis van de Kaaba',
      de: 'Prophet Adam & die Geschichte der Kaaba',
      tr: 'Hz. Âdem ve Kâbe-i Muazzama’nın Tarihi',
      id: 'Nabi Adam & Sejarah Pembangunan Ka’bah',
      it: 'Il Profeta Adamo e la Storia della Kaaba',
    }),
    subtitle: make8(
      'تكريم الإنسان منذ خلق آدم، ومتى أُسّست الكعبة، ومن بناها ورمّمها، وحوادث هدمها وإعادة بنائها عبر التاريخ.',
      'Human dignity since Adam, the foundations of the Kaaba by Ibrahim & Ismail, Quraysh’s rebuilding, and its historical restorations.',
      {
        fr: 'La dignité humaine depuis Adam, la construction de la Kaaba par Ibrahim et ses reconstructions historiques.',
        nl: 'Menselijke waardigheid sinds Adam, de bouw door Ibrahim en de historische herbouw van de Kaaba.',
        de: 'Menschenwürde seit Adam, der Bau der Kaaba durch Ibrahim und ihre historischen Wiederaufbauten.',
        tr: 'Hz. Âdem’den bu yana insan onuru, Hz. İbrahim’in Kâbe’yi inşası ve tarih boyunca onarımları.',
        id: 'Kemuliaan manusia sejak Adam, pembangunan Ka’bah oleh Ibrahim, dan sejarah pemugarannya.',
        it: 'La dignità umana da Adamo, la costruzione della Kaaba da Abramo e i suoi restauri storici.',
      }
    ),
    keywordsAr: ['سيدنا ادم', 'آدم', 'خلق الانسان', 'بناء الكعبة', 'الكعبه', 'تاريخ الكعبة', 'اتهدت الكعبة', 'هدم الكعبة', 'ابراهيم واسماعيل', 'الحجر الاسود'],
    keywordsEn: ['adam', 'kaaba', 'building kaaba', 'kaaba history', 'kaaba rebuilt', 'ibrahim', 'black stone'],
  },
  {
    id: 'isa-maryam',
    order: 3,
    eraBadge: make8('٣ · أنبياء الله المكرّمون', '3 · Honored Prophets', {
      fr: '3 · Prophètes Honorés',
      nl: '3 · Geëerde Profeten',
      de: '3 · Geehrte Propheten',
      tr: '3 · Mükerrem Peygamberler',
      id: '3 · Para Nabi Mulia',
      it: '3 · Profeti Onorati',
    }),
    title: make8('سيدنا عيسى والسيدة مريم عليهما السلام في القرآن', 'Prophet Isa (Jesus) & Maryam in the Quran', {
      fr: 'Jésus (Îssâ) et Marie (Maryam) dans le Coran',
      nl: 'Profeet Isa (Jezus) en Maryam in de Koran',
      de: 'Prophet Isa (Jesus) und Maryam im Koran',
      tr: 'Kur’an’da Hz. İsa ve Hz. Meryem',
      id: 'Nabi Isa dan Maryam dalam Al-Qur’an',
      it: 'Gesù (Isa) e Maria (Maryam) nel Corano',
    }),
    subtitle: make8(
      'منهج القرآن المشرِّف في تكريم عيسى وأمه الصدّيقة، وبيان آية «وما قتلوه وما صلبوه ولكن شُبّه لهم» بالبرهان والاحترام.',
      'How the Quran honors Jesus and Mary, and a respectful, clear explanation of “They neither killed nor crucified him, but it was made to appear so to them.”',
      {
        fr: 'Comment le Coran honore Jésus et Marie, et l’explication claire du verset sur la crucifixion.',
        nl: 'Hoe de Koran Jezus en Maria eert en uitleg van het vers over de kruisiging.',
        de: 'Wie der Koran Jesus und Maria ehrt und eine klare Erklärung des Verses zur Kreuzigung.',
        tr: 'Kur’an’ın Hz. İsa ve Hz. Meryem’e hürmeti ve Nisa 157 ayetinin ilmi açıklaması.',
        id: 'Penghormatan Al-Qur’an kepada Isa dan Maryam serta penjelasan ayat An-Nisa 157.',
        it: 'Come il Corano onora Gesù e Maria e spiegazione chiara del versetto sulla crocifissione.',
      }
    ),
    keywordsAr: ['سيدنا عيسى', 'عيسى', 'المسيح', 'السيدة مريم', 'مريم', 'الصلب', 'صلب المسيح', 'وما قتلوه وما صلبوه', 'شبه لهم', 'رفع عيسى'],
    keywordsEn: ['jesus', 'isa', 'mary', 'maryam', 'crucifixion', 'shubbiha lahum', 'messiah'],
  },
  {
    id: 'quran-sunnah',
    order: 4,
    eraBadge: make8('٤ · توثيق الوحي', '4 · Preservation of Revelation', {
      fr: '4 · Préservation de la Révélation',
      nl: '4 · Behoud van de Openbaring',
      de: '4 · Bewahrung der Offenbarung',
      tr: '4 · Vahyin Korunması',
      id: '4 · Penjagaan Wahyu',
      it: '4 · Preservazione della Rivelazione',
    }),
    title: make8('حفظ القرآن الكريم وتواتره وتوثيق السنّة النبوية', 'Preservation of the Quran & Authentication of Sunnah', {
      fr: 'Préservation du Coran et Authenticité de la Sunna',
      nl: 'Behoud van de Koran & Authenticiteit van de Soenna',
      de: 'Bewahrung des Korans & Authentizität der Sunna',
      tr: 'Kur’an’ın Korunması ve Sünnetin Tevsiki',
      id: 'Penjagaan Al-Qur’an & Otentisitas Sunnah',
      it: 'Preservazione del Corano e Autenticità della Sunnah',
    }),
    subtitle: make8(
      'كيف حُفظ القرآن في الصدور والسطور والمخطوطات المتواترة، ودقة منهج الإسناد والجرح والتعديل في حفظ الحديث.',
      'How the Quran was preserved through mass oral & written transmission, and the unmatched rigor of Hadith isnad criticism.',
      {
        fr: 'Transmission massive orale et écrite du Coran et rigueur scientifique de la chaîne d’isnad.',
        nl: 'Mondelinge en schriftelijke bewaring van de Koran en de wetenschap van Hadith-overlevering.',
        de: 'Mündliche und schriftliche Bewahrung des Korans sowie die Strenge der Hadith-Wissenschaft.',
        tr: 'Kur’an’ın mütevatir korunması ve hadis ilminde senet ile cerh-tadil disiplini.',
        id: 'Penjagaan Al-Qur’an secara mutawatir dan ketelitian ilmu sanad hadis.',
        it: 'Trasmissione orale e scritta del Corano e rigore della scienza degli Hadith.',
      }
    ),
    keywordsAr: ['حفظ القران', 'جمع القران', 'مخطوطات القران', 'تحريف', 'تدوين السنة', 'الحديث النبوي', 'السند', 'البخاري', 'حجية السنة'],
    keywordsEn: ['quran preservation', 'manuscripts', 'hadith compilation', 'isnad', 'sunnah authenticity', 'bukhari'],
  },
  {
    id: 'mutashabihat',
    order: 5,
    eraBadge: make8('٥ · فهم الآيات', '5 · Quranic Coherence', {
      fr: '5 · Cohérence Coranique',
      nl: '5 · Samenhang van de Koran',
      de: '5 · Kohärenz des Korans',
      tr: '5 · Ayetlerin Bütünlüğü',
      id: '5 · Keserasian Ayat',
      it: '5 · Coerenza Coranica',
    }),
    title: make8('متشابهات القرآن الكريم والجمع بين الآيات', 'Quranic Mutashabihat & Harmonizing Verses', {
      fr: 'Versets Mutashabihat et Harmonie du Coran',
      nl: 'Mutashabihat & Harmonie tussen Koranverzen',
      de: 'Mutaschabihat & Harmonie der Koranverse',
      tr: 'Kur’an’ın Müteşabih Ayetleri ve Uzlaştırma',
      id: 'Ayat Mutasyabihat & Memadukan Ayat',
      it: 'Versetti Mutashabihat e Armonia del Corano',
    }),
    subtitle: make8(
      'بيان علمي لآيات يُظن فيها تعارض ظاهري — مثل أيام خلق السماوات والأرض، ومسألة السؤال يوم القيامة، والهداية والاختيار.',
      'Clear scholarly harmonization of verses that appear contrasting at first glance—such as creation days, questioning on Judgment Day, and guidance & free will.',
      {
        fr: 'Harmonisation claire des versets apparemment contrastés : jours de la création, libre arbitre et guidée.',
        nl: 'Heldere uitleg van verzen over scheppingsdagen, vrije wil en leiding.',
        de: 'Klare Harmonisierung von Versen über Schöpfungstage, Verantwortung und freien Willen.',
        tr: 'Yaratılış günleri, kıyamette sorgu ve hidayet-irade gibi konularda ayetlerin bütünlüğü.',
        id: 'Penjelasan ilmiah ayat-ayat yang tampak berbeda: hari penciptaan, hari kiamat, dan hidayah.',
        it: 'Armonizzazione chiara di versetti su giorni della creazione, libero arbitrio e guida.',
      }
    ),
    keywordsAr: ['متشابهات القران', 'تعارض الايات', 'تعارض في القران', 'ايام الخلق', 'ستة ايام', 'الهداية والاختيار', 'المحكم والمتشابه'],
    keywordsEn: ['mutashabihat', 'apparent contradiction', 'creation days', 'free will', 'guidance', 'quran harmony'],
  },
  {
    id: 'cosmic-verses',
    order: 6,
    eraBadge: make8('٦ · العلم والإيمان', '6 · Science & Faith', {
      fr: '6 · Science & Foi',
      nl: '6 · Wetenschap & Geloof',
      de: '6 · Wissenschaft & Glaube',
      tr: '6 · Bilim ve İman',
      id: '6 · Ilmu & Iman',
      it: '6 · Scienza e Fede',
    }),
    title: make8('الآيات الكونية وشبهات الأرض والفلك والخلق', 'Cosmic Verses, Earth Shape & Scientific Reflection', {
      fr: 'Versets Cosmiques, Forme de la Terre et Science',
      nl: 'Kosmische Verzen, Vorm van de Aarde & Wetenschap',
      de: 'Kosmische Verse, Erdgestalt & Wissenschaft',
      tr: 'Kevnî Ayetler, Dünyanın Şekli ve Bilim',
      id: 'Ayat Kauniyah, Bentuk Bumi & Sains',
      it: 'Versetti Cosmici, Forma della Terra e Scienza',
    }),
    subtitle: make8(
      'آيات تكوير الليل والنهار وشكل الأرض واتساع السماء، والتمييز الرصين بين النص القرآني القطعي والتأمل العلمي.',
      'Verses on night-and-day wrapping, classical scholars on the spherical Earth, cosmic expansion, and distinguishing definitive scripture from scientific theories.',
      {
        fr: 'Enroulement du jour et de la nuit, sphéricité de la Terre chez les savants classiques et expansion du ciel.',
        nl: 'Dag en nacht, klassieke geleerden over de bolvorm van de aarde en de uitdijing van het heelal.',
        de: 'Tag-Nacht-Umschlingung, klassische Gelehrte zur Kugelgestalt der Erde und Ausdehnung des Kosmos.',
        tr: 'Gece-gündüzün sarılması, klasik âlimlere göre dünyanın küreselliği ve evrenin genişlemesi.',
        id: 'Pergantian siang-malam, bentuk bumi menurut ulama klasik, dan perluasan alam semesta.',
        it: 'Avvolgimento del giorno e della notte, sfericità della Terra nei dotti classici ed espansione cosmica.',
      }
    ),
    keywordsAr: ['الارض مسطحة', 'كروية الارض', 'شكل الارض', 'يكوّر الليل', 'التكوير', 'الآيات الكونية', 'الاعجاز العلمي', 'اتساع السماء', 'دحاها'],
    keywordsEn: ['flat earth', 'spherical earth', 'earth shape', 'science in quran', 'cosmic verses', 'expanding universe'],
  },
  {
    id: 'ethics-society',
    order: 7,
    eraBadge: make8('٧ · المجتمع والأخلاق', '7 · Society & Ethics', {
      fr: '7 · Société & Éthique',
      nl: '7 · Samenleving & Ethiek',
      de: '7 · Gesellschaft & Ethik',
      tr: '7 · Toplum ve Ahlak',
      id: '7 · Masyarakat & Akhlak',
      it: '7 · Società ed Etica',
    }),
    title: make8('الشبهات المعاصرة وبناء المجتمع على الصدق ومكارم الأخلاق', 'Contemporary Questions, Justice & Building an Ethical Society', {
      fr: 'Questions Contemporaines, Justice et Société Éthique',
      nl: 'Hedendaagse Vragen, Rechtvaardigheid & Ethiek',
      de: 'Gegenwartsfragen, Gerechtigkeit & Ethik',
      tr: 'Çağdaş Şüpheler, Adalet ve Ahlaklı Toplum',
      id: 'Isu Kontemporer, Keadilan & Masyarakat Berakhlak',
      it: 'Domande Contemporanee, Giustizia e Società Etica',
    }),
    subtitle: make8(
      'العدل في ميراث المرأة ومكانتها، والتعايش الكريم والرحمة، ولماذا الصدق ونبذ الكذب هما عماد المجتمع المتماسك.',
      'Justice in women’s inheritance and dignity, peaceful coexistence and mercy, and why truthfulness over falsehood anchors a thriving society.',
      {
        fr: 'Justice de l’héritage des femmes, coexistence pacifique et rôle fondamental de la sincérité.',
        nl: 'Rechtvaardigheid in erfrecht, vreedzaam samenleven en waarom eerlijkheid de samenleving draagt.',
        de: 'Gerechtigkeit im Erbrecht, respektvolles Zusammenleben und Wahrhaftigkeit als Fundament.',
        tr: 'Kadının mirastaki adaleti, merhamet, barış içinde yaşama ve doğruluğun toplumsal temeli.',
        id: 'Keadilan waris perempuan, hidup berdampingan damai, dan kejujuran sebagai fondasi masyarakat.',
        it: 'Giustizia nell’eredità femminile, convivenza pacifica e onestà come pilastro della società.',
      }
    ),
    keywordsAr: ['المرأة', 'الميراث', 'للذكر مثل حظ الانثيين', 'التسامح', 'التعايش', 'الكذب', 'الصدق', 'مكارم الاخلاق', 'الرحمة', 'حقوق الانسان'],
    keywordsEn: ['women in islam', 'inheritance', 'tolerance', 'coexistence', 'honesty', 'lying', 'human rights', 'mercy'],
  },
];

export const YAQEEN_ARTICLES: YaqeenArticle[] = [
  // =========================================================================
  // CHAPTER 1: ORIGIN OF THE COSMOS & EXISTENCE OF GOD
  // =========================================================================
  {
    id: 'cosmos-causality',
    chapterId: 'origin-cosmos',
    order: 1,
    title: make8(
      'هل نشأ الكون بالصدفة أم وراءه خالق عليم حكيم؟',
      'Did the Universe Arise by Chance, or by a Wise Creator?',
      {
        fr: 'L’univers est-il né par hasard ou d’un Créateur sage ?',
        nl: 'Ontstond het heelal bij toeval of door een Wijze Schepper?',
        de: 'Entstand das Universum durch Zufall oder durch einen weisen Schöpfer?',
        tr: 'Kâinat tesadüfen mi oluştu, yoksa hikmetli bir Yaratıcısı mı var?',
        id: 'Apakah Alam Semesta Ada karena Kebetulan atau Diciptakan?',
        it: 'L’universo è nato per caso o da un Creatore saggio?',
      }
    ),
    question: make8(
      'يردّد بعض الملحدين ومن يسمّون أنفسهم «المتنورين» أن الكون وُجد من العدم بالصدفة أو بقوانين الفيزياء وحدها دون حاجة إلى خالق؛ فكيف نرد بعقل ناضج وحجة واضحة؟',
      'Some skeptics claim the universe emerged spontaneously from nothing or through laws of physics alone without needing a Creator. How does reason answer this?',
      {
        fr: 'Certains affirment que l’univers est apparu par hasard ou par les seules lois physiques. Comment répondre par la raison ?',
        nl: 'Sommigen beweren dat het heelal vanzelf ontstond door natuurwetten alleen. Hoe antwoordt het gezond verstand?',
        de: 'Manche behaupten, das Universum sei aus Zufall oder allein durch Naturgesetze entstanden. Wie antwortet die Vernunft?',
        tr: 'Bazı ateistler evrenin tesadüfen veya sadece fizik yasalarıyla oluştuğunu iddia ediyor. Akıl buna nasıl cevap verir?',
        id: 'Sebagian orang mengklaim alam semesta muncul secara kebetulan atau hukum fisika semata. Bagaimana akal menjawabnya?',
        it: 'Alcuni affermano che l’universo sia nato per caso o solo da leggi fisiche. Come risponde la ragione?',
      }
    ),
    doubtOrigin: make8(
      'ينشأ اللبس من الخلط بين «قانون يصف كيف تعمل الأشياء» وبين «الفاعل الذي أوجد الأشياء ووضع القانون». فمعادلات الحساب لا تصنع نقوداً في جيبك، وقوانين الهندسة لا تبني بيتاً بلا مهندس وبنّاء.',
      'The confusion mistakes a descriptive law (“how things behave”) for an active creator (“who brought matter and laws into existence”). Arithmetic laws never create money in a bank account; engineering formulas never build a house without a builder.'
    ),
    dialogueAnswer: make8(
      'دعنا نتحاور بهدوء العقل: كل شيء له بداية لا يمكن أن يكون قد أوجد نفسه من العدم المحض، لأن العدم لا يملك شيئاً ليعطيه؛ وقد أثبت علم الكونيات الحديث أن للكون بداية زمنية محددة، وأن ثوابته الفيزيائية (كقوة الجاذبية وسرعة التمدد وتوازن الذرة) مضبوطة بدقة مذهلة يستحيل أن تصنعها صدفة عمياء. ثم إن الإنسان نفسه يحمل وعياً وأخلاقاً وقدرة على التفكير في المعنى والجمال — فكيف ينتج غيرُ العاقل عقلاً، وغيرُ الحيّ حياةً؟ لذلك وضع القرآن القضية في سؤال عقلي قاطع لا مفر منه: إمّا خُلقوا من لا شيء (وهو محال عقلاً)، أو خلقوا أنفسهم (وهو محال عقلاً)، فلم يبقَ إلا أن لهم خالقاً واجب الوجود أزلياً لا بداية له.',
      'Let us reason together transparently: everything that begins to exist cannot bring itself out of pure nothingness, because nothingness possesses nothing to give. Modern cosmology confirms that the universe had a definite beginning and exhibits breathtaking precision in its fundamental constants (gravity, atomic balance, expansion rate). Moreover, conscious human minds perceive truth, justice, and beauty—how could mindless matter produce mind, or lifeless dust author meaning? The Quran frames this airtight logical trilemma in a single verse: were they created from nothing (impossible), or did they create themselves (impossible)? Only one rational conclusion remains: a necessary, eternal, All-Wise Creator.'
    ),
    quranVerseAr: '﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ بَل لَّا يُوقِنُونَ﴾',
    quranRef: make8('سورة الطور — الآيتان ٣٥–٣٦', 'Surah At-Tur (52:35–36)'),
    quranMeaning: make8(
      'هل أُوجدوا من عدم بلا موجد، أم هم الذين خلقوا أنفسهم؟ بل إن الحق واضح، ولكنهم لا يريدون اليقين.',
      'Were they created by nothing, or were they the creators of themselves? Or did they create the heavens and the earth? Rather, they are not certain.'
    ),
    scholarlyInsight: make8(
      'يقرّر د. مصطفى محمود في تأملاته بـ «العلم والإيمان» أن النظام المحكم في الخلية والكون يستحيل أن يكون وليد عشوائية؛ فكما لا يعقل أن تنفجر مطبعة فتنتج ديوان شعر مترابطاً، فمن باب أولى أن كوناً متقن القوانين يشهد بعظمة صانعه. ويشير الإمام محمد متولي الشعراوي إلى أن الآية في سورة الطور تستنفد كل احتمالات العقل البشري في جملتين.',
      'In his “Science & Faith” reflections, Dr. Mustafa Mahmoud notes that the intricate order of a single living cell or galaxy can no more arise from blind chance than an explosion in a print shop can compose a coherent poem. Sheikh Muhammad Metwalli Al-Shaarawi explains that Surah At-Tur 52:35 exhausts every logical possibility in two concise questions.'
    ),
    takeaway: make8(
      'الإيمان بالله ليس قفزة في الظلام، بل هو النتيجة الطبيعية لأصدق ما في العقل والعلم والفطرة.',
      'Faith in God is not a blind leap; it is the clearest conclusion of sound reason, science, and innate human nature.'
    ),
    sourceAttribution: make8(
      'الأزهر الشريف · خواطر الإمام الشعراوي · تأملات د. مصطفى محمود في «العلم والإيمان»',
      'Al-Azhar Al-Sharif · Sheikh Al-Shaarawi · Dr. Mustafa Mahmoud (Science & Faith)'
    ),
    keywordsAr: ['نشأة الكون', 'وجود الله', 'الصدفة', 'الالحاد', 'الإلحاد', 'الملحدين', 'المتنورين', 'من خلق الله', 'السببية', 'الانفجار العظيم'],
    keywordsEn: ['existence of god', 'atheism', 'chance', 'big bang', 'causality', 'fine tuning'],
  },
  {
    id: 'wisdom-of-trials',
    chapterId: 'origin-cosmos',
    order: 2,
    title: make8(
      'إذا كان الله رحيماً عادلاً، فلماذا يوجد الألم والابتلاء في الدنيا؟',
      'If God Is Merciful and Just, Why Do Pain and Trials Exist?',
      {
        fr: 'Si Dieu est Miséricordieux, pourquoi la souffrance existe-t-elle ?',
        nl: 'Als God Barmhartig is, waarom bestaat er dan leed en beproeving?',
        de: 'Wenn Gott barmherzig ist, warum gibt es Leid und Prüfungen?',
        tr: 'Allah merhametli ise dünyada acı ve imtihan neden var?',
        id: 'Jika Allah Maha Penyayang, Mengapa Ada Ujian dan Penderitaan?',
        it: 'Se Dio è Misericordioso, perché esistono il dolore e le prove?',
      }
    ),
    question: make8(
      'يطرح كثير من الشباب والمشكّكين «معضلة الشر»: كيف يجتمع وجود ألم ومرض وظلم في العالم مع كون الله سبحانه رحيماً عادلاً قديراً؟',
      'Many young people and skeptics raise the “problem of evil”: how do pain, illness, and injustice coexist with an All-Merciful, All-Just, Almighty God?'
    ),
    doubtOrigin: make8(
      'ينبع هذا الإشكال حين ننظر إلى الدنيا وكأنها هي «النهاية الأخيرة» أو «دار الجزاء الكامل»، ونغفل أنها دار اختبار قصيرة، وأن حرية الإنسان في الاختيار هي التي تجعل للخير والصدق والشجاعة قيمة حقيقية.',
      'This struggle arises when we view this brief earthly life as the final destination rather than a testing ground—and forget that moral goodness, honesty, and courage only carry true value when humans have genuine freedom of choice.'
    ),
    dialogueAnswer: make8(
      'تخيّل عالماً يُمنع فيه الإنسان قسراً من الخطأ كما تُبرمج الآلة؛ عندها لن يوجد صبر، ولا شجاعة، ولا صدق يختاره الإنسان بإرادته، ولا إيثار ولا رحمة حقيقية! لقد كرّم الله الإنسان بالحرية والمسؤولية، وجعل الدنيا دار عمل واختبار، وجعل الآخرة دار العدل التام والجزاء الأوفى. فالألم الذي يسببه ظالم ليس من ظلم الله بل من إساءة الإنسان لحريته وسيدفع ثمنه بعدلٍ مطلق، وأما الابتلاءات الطبيعية ففيها تمحيص وتربية للقلوب وتكافل بين الناس ورفعة للدرجات — ولا يظلم ربك أحداً مثقال ذرة.',
      'Imagine a world where humans were forced like robots never to err: there would be no true honesty, courage, compassion, or freely chosen love. God honored humanity with real moral freedom, made this life a chapter of trust and growth, and appointed the Hereafter for absolute, complete justice. Injustice committed by people stems from their misuse of freedom—and will be answered with perfect fairness—while life’s hardships refine character, awaken solidarity, and elevate patience, without a speck of injustice.'
    ),
    quranVerseAr: '﴿الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ﴾',
    quranRef: make8('سورة الملك — آية ٢', 'Surah Al-Mulk (67:2)'),
    quranMeaning: make8(
      'أوجد الموت والحياة ليختبركم فيظهر أيكم أصدق نية وأحسن عملاً، وهو العزيز الغفور.',
      'He who created death and life to test you as to which of you is best in deed—and He is the Exalted in Might, the Forgiving.'
    ),
    scholarlyInsight: make8(
      'يبيّن الإمام ابن القيم في «شفاء العليل» أن الله لا يخلق شراً محضاً، بل لكل قدر حكمة ظاهرة أو خفية تؤول إلى خير ورحمة وعدل. ويؤكد علماء الأزهر أن رؤية الصورة كاملة — الدنيا والآخرة معاً — هي المفتاح الذي يذيب شبهة الشر.',
      'Imam Ibn al-Qayyim explains that God creates nothing of pure, purposeless evil; every decree carries wisdom leading toward mercy or justice. Al-Azhar scholars emphasize that viewing this life together with the eternal Hereafter completes the picture.'
    ),
    takeaway: make8(
      'الدنيا ليست نهاية القصة؛ العدل الإلهي كامل، والرحمة الإلهية تحيط بالمؤمن في السراء والضراء.',
      'This world is not the final chapter; Divine justice is complete, and Divine mercy embraces the believer through every trial.'
    ),
    sourceAttribution: make8(
      'هيئة كبار العلماء بالأزهر الشريف · دار الإفتاء المصرية · الإمام ابن القيم',
      'Al-Azhar Council of Senior Scholars · Dar al-Ifta al-Misriyyah · Imam Ibn al-Qayyim'
    ),
    keywordsAr: ['مشكلة الشر', 'معضلة الشر', 'لماذا الابتلاء', 'لماذا الألم', 'الظلم', 'الرحمة والعدل'],
    keywordsEn: ['problem of evil', 'suffering', 'pain', 'why trials', 'divine justice'],
  },

  // =========================================================================
  // CHAPTER 2: PROPHET ADAM & HISTORY OF THE KAABA
  // =========================================================================
  {
    id: 'adam-human-dignity',
    chapterId: 'adam-kaaba',
    order: 3,
    title: make8(
      'سيدنا آدم وبداية الخليقة: لماذا كرّم الله الإنسان وجعله خليفة في الأرض؟',
      'Prophet Adam & the Dawn of Humanity: Why God Honored Humankind',
      {
        fr: 'Le Prophète Adam : pourquoi Dieu a honoré l’être humain',
        nl: 'Profeet Adam: waarom God de mens eerde',
        de: 'Prophet Adam: Warum Gott den Menschen ehrte',
        tr: 'Hz. Âdem ve İnsanın Yeryüzündeki Onuru',
        id: 'Nabi Adam dan Kemuliaan Manusia di Muka Bumi',
        it: 'Il Profeta Adamo e la Dignità dell’Uomo',
      }
    ),
    question: make8(
      'ما قصة خلق سيدنا آدم عليه السلام، ولماذا قال الله للملائكة ﴿إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً﴾، وهل الخطيئة تُورَث في الإسلام؟',
      'What is the story of Prophet Adam’s creation, why was humanity entrusted with stewardship on Earth, and is “original sin” inherited in Islam?'
    ),
    doubtOrigin: make8(
      'يخلط بعض الناس بين مفهوم «الخطيئة الموروثة» في ثقافات أخرى وبين المنهج القرآني الذي يقرّر أن الله تاب على آدم واجتباه وهداه، وأن كل إنسان يولد على الفطرة النقية.',
      'Some confuse the notion of inherited guilt from other traditions with the Quranic principle that God forgave Adam, guided him, and creates every child upon a pure innate nature (Fitrah).'
    ),
    dialogueAnswer: make8(
      'بدأت قصة الإنسان بالتكريم لا بالإهانة؛ فقد خلق الله آدم بيديه ونفخ فيه من روحه وعلّمه الأسماء كلها — أي ملكة العلم والفهم والبيان — وأسجد له الملائكة تكريماً لهذا الكائن الذي يحمل أمانة العمارة والعدل في الأرض. وحين زلّ آدم بالأكل من الشجرة لم يُطرد بلا رجعة ولم تُكتب خطيئته في رقاب ذريته، بل علّمه الله كلمات التوبة فتاب عليه وغفر له وبدأت رحلة الاستخلاف في الأرض على قاعدة العدل التام: ﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾.',
      'Humanity’s story began with honor, not curse. God fashioned Adam, breathed into him of His spirit, taught him the names of all things—granting intellect and language—and elevated him to steward Earth with justice. When Adam erred, he was not condemned with an inherited stain; God taught him words of repentance, forgave him completely, and established the universal standard of justice: no soul bears the burden of another.'
    ),
    quranVerseAr: '﴿فَتَلَقَّىٰ آدَمُ مِن رَّبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ﴾',
    quranRef: make8('سورة البقرة — آية ٣٧', 'Surah Al-Baqarah (2:37)'),
    quranMeaning: make8(
      'ألهم الله آدم كلمات التوبة فاستغفر بها، فقبل الله توبته؛ إنه التواب الرحيم.',
      'Then Adam received from his Lord words of repentance, and He accepted his repentance. Indeed, He is the Accepting of repentance, the Merciful.'
    ),
    scholarlyInsight: make8(
      'يؤكد الإمام الشعراوي أن هبوط آدم إلى الأرض لم يكن عقوبة إبعاد بل بداية مهمة الخلافة التي خُلق لها أصلاً، وأن التوبة باب مفتوح لكل إنسان لينهض من خطئه ويعود إلى الله بقلب نقي.',
      'Sheikh Al-Shaarawi clarifies that Adam’s descent to Earth was not mere punishment, but the beginning of the stewardship for which humanity was created—and that repentance keeps hope open for every human being.'
    ),
    takeaway: make8(
      'كل إنسان يولد نقياً مكرّماً، ومسؤولاً عن اختياره وحده، وباب التوبة والرحمة مفتوح دائماً.',
      'Every human is born pure and honored, accountable only for their own choices, with the door of mercy always open.'
    ),
    sourceAttribution: make8(
      'الأزهر الشريف · تفسير الطبري وابن كثير · خواطر الإمام الشعراوي',
      'Al-Azhar Al-Sharif · Tafsir al-Tabari & Ibn Kathir · Sheikh Al-Shaarawi'
    ),
    keywordsAr: ['سيدنا ادم', 'آدم', 'الخطيئة الموروثة', 'خليفة في الارض', 'بداية الخلق', 'تكريم الانسان'],
    keywordsEn: ['adam', 'original sin', 'human dignity', 'fitrah', 'creation of man'],
  },
  {
    id: 'kaaba-full-history',
    chapterId: 'adam-kaaba',
    order: 4,
    title: make8(
      'قصة بناء الكعبة المشرّفة: من أسّسها ومتى أُعيد بناؤها عبر التاريخ؟',
      'History of the Sacred Kaaba: Who Built It & Every Major Rebuilding',
      {
        fr: 'Histoire de la Kaaba : construction et reconstructions',
        nl: 'Geschiedenis van de Kaaba: bouw en herstel door de eeuwen',
        de: 'Geschichte der Kaaba: Erbauung und Wiederaufbauten',
        tr: 'Kâbe’nin İnşası ve Tarih Boyunca Yeniden Yapımları',
        id: 'Sejarah Pembangunan dan Pemugaran Ka’bah',
        it: 'Storia della Kaaba: Costruzione e Ricostruzioni',
      }
    ),
    question: make8(
      'متى بُنيت الكعبة لأول مرة؟ ومن رفع قواعدها؟ وهل صحيح أنها هُدمت وأُعيد بناؤها عبر التاريخ؟ ولماذا يتجه المسلمون إليها في الصلاة؟',
      'When was the Kaaba first founded? Who raised its foundations? Was it damaged and rebuilt in history? And why do Muslims face it in prayer?'
    ),
    doubtOrigin: make8(
      'يظن بعض غير المسلمين أن المسلمين يعبدون حجارة الكعبة، كما يختلط على البعض تاريخ بنائها بين تأسيسها الأول ورفع إبراهيم وإسماعيل لقواعدها ثم تجديد قريش والتجديدات التاريخية اللاحقة.',
      'Some outside Islam mistakenly think Muslims worship the stone building itself, while others are unfamiliar with the verified historical sequence of its foundations and restorations.'
    ),
    dialogueAnswer: make8(
      'الكعبة المشرّفة هي أول بيت وُضع لعبادة الله وحده في الأرض: ﴿إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِبَكَّةَ مُبَارَكًا﴾، وذكر جمع من المؤرخين والمفسّرين أن موضعها أُسّس منذ عهد الملائكة أو سيدنا آدم، ثم طُمست معالمها عبر الدهور حتى أمر الله نبيّه إبراهيم وولده إسماعيل عليهما السلام برفع القواعد القائمة: ﴿وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ﴾.\n\nوقد مرّت الكعبة بتجديدات تاريخية موثّقة:\n١. **بناء قريش (قبل البعثة بـ ٥ سنوات)**: حين تصدّعت من السيل فأعادت قريش بناءها من مال حلال خالص، وقصرت بهم النفقة فتركوا جزءاً من «حِجر إسماعيل» خارج البناء، وشارك النبي ﷺ وهو شاب في وضع الحجر الأسود بحكمته فحقن دماء القبائل.\n٢. **بناء عبد الله بن الزبير رضي الله عنه (٦٥ هـ)**: بعد تضررها في حصار مكة، أعادها على قواعد إبراهيم الكاملة وجعل لها بابين.\n٣. **بناء الحجاج بن يوسف (٧٤ هـ)**: أعادها على هيئتها التي كانت عليها زمن قريش بباب واحد.\n٤. **التجديد الشامل في عهد السلطان مراد الرابع (١٠٤٠ هـ / ١٦٣٠ م)** بعد سيل عظيم هدم بعض جدرانها، وهو البناء القائم أساسه حتى اليوم مع الترميمات المتقنة في العصر الحديث.\n\nوالمسلمون لا يعبدون حجارة الكعبة ولا الحجر الأسود، بل يعبدون **ربّ هذا البيت**، وإنما الكعبة قبلة توحّد قلوب المسلمين وصفوفهم في مشارق الأرض ومغاربها.',
      'The Kaaba is the first sanctuary established on Earth solely for the worship of the One God (Quran 3:96). Classical exegetes note its sacred foundations existed from the dawn of humanity, until God commanded Prophet Ibrahim and his son Ismail to raise its foundations anew (Quran 2:127).\n\nHistorically, the Kaaba underwent well-documented restorations:\n1. **Quraysh Rebuilding (5 years before Prophethood)**: After flood damage, Quraysh rebuilt it using strictly lawful funds; because lawful funds fell short, part of Hijr Ismail remained outside the walls, and the young Prophet Muhammad ﷺ wisely placed the Black Stone, preventing tribal bloodshed.\n2. **Abdullah ibn al-Zubayr (65 AH)**: Rebuilt it upon Ibrahim’s full foundations after siege damage.\n3. **Al-Hajjaj ibn Yusuf (74 AH)**: Restored it to the Quraysh dimensions.\n4. **Sultan Murad IV (1040 AH / 1630 CE)**: Rebuilt damaged walls after a torrential flood—forming the core structure maintained with utmost care today.\n\nCrucially, Muslims never worship stones; they worship the Lord of the House alone. The Kaaba is a unifying spiritual compass aligning hearts across every continent.'
    ),
    quranVerseAr: '﴿وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ﴾',
    quranRef: make8('سورة البقرة — آية ١٢٧', 'Surah Al-Baqarah (2:127)'),
    quranMeaning: make8(
      'وإذ يرفع إبراهيم وإسماعيل أساسات البيت الحرام داعِيَين: ربنا تقبّل منا عملنا.',
      'And when Ibrahim was raising the foundations of the House with Ismail, praying: Our Lord, accept this from us.'
    ),
    scholarlyInsight: make8(
      'روى البخاري ومسلم قول سيدنا عمر بن الخطاب رضي الله عنه للحجر الأسود: «إني أعلم أنك حجر لا تضر ولا تنفع، ولولا أني رأيت رسول الله ﷺ يقبّلك ما قبّلتك» — وهو أبلغ رد عملي وتاريخي ينفي أي شبهة عبادة أحجار، ويبيّن أن الطواف والقبلة عبودية خالصة لله وحده.',
      'In Sahih al-Bukhari and Muslim, Umar ibn al-Khattab famously addressed the Black Stone: “I know you are merely a stone that neither harms nor benefits; had I not seen the Messenger of Allah ﷺ kiss you, I would not kiss you”—decisively proving Islam’s pure monotheism.'
    ),
    takeaway: make8(
      'تاريخ الكعبة الموثّق يشهد بامتداد التوحيد منذ فجر البشرية؛ والمسلمون يعبدون ربّ البيت لا الحجارة.',
      'The Kaaba’s documented history anchors pure monotheism from the dawn of humanity; Muslims worship the Lord of the House alone.'
    ),
    sourceAttribution: make8(
      'صحيح البخاري ومسلم · تاريخ مكة للأزرقي · دار الإفتاء المصرية',
      'Sahih al-Bukhari & Muslim · Al-Azraqi’s History of Makkah · Dar al-Ifta al-Misriyyah'
    ),
    keywordsAr: ['بناء الكعبة', 'تاريخ الكعبة', 'هدم الكعبة', 'الكعبة اتهدت', 'ابراهيم واسماعيل', 'قريش', 'ابن الزبير', 'الحجر الاسود', 'لماذا نصلي للكعبة'],
    keywordsEn: ['kaaba', 'kaaba history', 'kaaba rebuilt', 'black stone', 'why face kaaba'],
  },

  // =========================================================================
  // CHAPTER 3: PROPHET ISA (JESUS) & MARYAM IN THE QURAN
  // =========================================================================
  {
    id: 'isa-maryam-honor',
    chapterId: 'isa-maryam',
    order: 5,
    title: make8(
      'سيدنا عيسى والسيدة مريم عليهما السلام: تكريم قرآني فريد وبيان آية «وما قتلوه وما صلبوه»',
      'Prophet Isa & Maryam in the Quran: Honor & Explaining Surah An-Nisa 157',
      {
        fr: 'Jésus et Marie dans le Coran : honneur et verset 4:157',
        nl: 'Profeet Isa en Maryam in de Koran & uitleg van Soera An-Nisa 157',
        de: 'Prophet Isa und Maryam im Koran & Erklärung von Sure 4:157',
        tr: 'Kur’an’da Hz. İsa ve Meryem’in Yüceliği ve Nisa 157 Ayeti',
        id: 'Kemuliaan Nabi Isa & Maryam serta Penjelasan An-Nisa 157',
        it: 'Gesù e Maria nel Corano e Spiegazione di Sura 4:157',
      }
    ),
    question: make8(
      'كيف ينظر الإسلام إلى سيدنا عيسى وأمه السيدة مريم عليهما السلام؟ وما المعنى الدقيق لقوله تعالى: ﴿وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ﴾؟',
      'How does Islam view Jesus (Isa) and his mother Mary (Maryam)? And what is the precise meaning of “They neither killed nor crucified him, but it was made to appear so to them”?'
    ),
    doubtOrigin: make8(
      'يتساءل كثير من المسلمين في الغرب ومن الباحثين من غير المسلمين عن نقطة الاتفاق والاختلاف حول سيدنا عيسى عليه السلام؛ لأن البعض لا يعرف أصلاً مدى محبة القرآن وتكريمه الفريد لعيسى وأمه مريم.',
      'Many Muslims living abroad and sincere non-Muslim seekers wonder where Islam agrees and differs regarding Jesus—often surprised to learn how deeply the Quran honors both Jesus and his mother Mary.'
    ),
    dialogueAnswer: make8(
      'أول حقيقة ينبغي أن يعرفها كل باحث منصف أن المسلم لا يصح إيمانه أصلاً إلا بالإيمان بسيدنا عيسى عليه السلام ومحبته وتوقيره؛ ففي القرآن سورة كاملة باسم «سورة مريم»، وهي المرأة الوحيدة التي سُمّيت باسمها الصريح في القرآن واصطفاها الله على نساء العالمين، وسُمّي عيسى عليه السلام «كلمة الله» و«روحاً منه» و«وجيهاً في الدنيا والآخرة»، وأيّده الله بالمعجزات الباهرة بإذنه: يبرئ الأكمه والأبرص ويحيي الموتى بإذن الله.\n\nأما في قضية الصلب، فالقرآن يعرضها بلغة علمية محترمة تحسم الأمر: أن الله سبحانه نجّى نبيّه الكريم عيسى من مكر خصومه ورفعه إليه تكريماً وحفظاً، وأن الذين ادّعوا قتله وصلبه التبس عليهم الأمر وشُبّه لهم ولم يصلوا إلى يقين، بل قال تعالى عنهم: ﴿مَا لَهُم بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ﴾. فالإسلام يبرّئ ساحة الله من الحاجة إلى سفك دم نبيٍّ بريء ليغفر للبشر، لأن الله الغفور الرحيم يغفر لمن تاب إليه مباشرة بلا وسيط ولا فداء دموي، ويحفظ لأنبيائه كرامتهم ونصرهم.',
      'The first truth every fair reader discovers is that a Muslim’s faith is incomplete without loving and honoring Jesus (Isa) and his mother Mary (Maryam). An entire chapter of the Quran is named “Surah Maryam”; Mary is honored above all women of the worlds, and Jesus is titled the Messiah, a Word from God, honored in this life and the next, healing the blind and leper by God’s leave.\n\nRegarding the crucifixion, the Quran speaks with dignity and clarity: God rescued His noble prophet from those who plotted against him and raised him up in honor. Those who claimed to have killed him fell into confusion and conjecture rather than certainty (Quran 4:157). In Islamic theology, the All-Merciful Creator needs no innocent prophet’s bloodshed to forgive humanity—God forgives every sincere repentant heart directly and protects His messengers.'
    ),
    quranVerseAr: '﴿وَقَوْلِهِمْ إِنَّا قَتَلْنَا الْمَسِيحَ عِيسَى ابْنَ مَرْيَمَ رَسُولَ اللَّهِ وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ ۚ وَإِنَّ الَّذِينَ اخْتَلَفُوا فِيهِ لَفِي شَكٍّ مِّنْهُ ۚ مَا لَهُم بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ ۚ وَمَا قَتَلُوهُ يَقِينًا ۝ بَل رَّفَعَهُ اللَّهُ إِلَيْهِ ۚ وَكَانَ اللَّهُ عَزِيزًا حَكِيمًا﴾',
    quranRef: make8('سورة النساء — الآيتان ١٥٧–١٥٨', 'Surah An-Nisa (4:157–158)'),
    quranMeaning: make8(
      'وما قتلوه وما صلبوه بل التبس عليهم الأمر وشُبّه لهم، بل رفعه الله إليه تكريماً وحفظاً.',
      'Yet they did not kill him, nor did they crucify him, but it was made to appear so to them... Rather, Allah raised him to Himself. And ever is Allah Exalted in Might and Wise.'
    ),
    scholarlyInsight: make8(
      'يؤكد مجمع البحوث الإسلامية بالأزهر الشريف أن الخطاب القرآني في حوار أهل الكتاب يقوم على الحكمة والموعظة الحسنة وإبراز القواسم المشتركة في تعظيم الله وحب أنبيائه، مع بيان عقيدة التوحيد الخالص بوضوح وأدب رفيع.',
      'Al-Azhar’s Islamic Research Academy emphasizes that Quranic dialogue with the People of the Book combines utmost courtesy, shared reverence for God and His prophets, and crystal-clear articulation of pure monotheism.'
    ),
    takeaway: make8(
      'القرآن يكرّم سيدنا عيسى وأمه السيدة مريم أعظم تكريم، ويقرّر أن الله نجّى نبيّه ورفعه إليه، وأن باب المغفرة مفتوح بين العبد وربه مباشرة.',
      'The Quran deeply honors Jesus and Mary, affirming that God saved and elevated His prophet and that Divine forgiveness is always direct.'
    ),
    sourceAttribution: make8(
      'مجمع البحوث الإسلامية بالأزهر الشريف · تفسير ابن كثير والطبري · الشيخ الشعراوي',
      'Al-Azhar Islamic Research Academy · Tafsir Ibn Kathir & Al-Tabari · Sheikh Al-Shaarawi'
    ),
    keywordsAr: ['سيدنا عيسى', 'عيسى', 'المسيح', 'السيدة مريم', 'مريم', 'وما قتلوه وما صلبوه', 'شبه لهم', 'الصلب', 'صلب المسيح', 'رفع عيسى'],
    keywordsEn: ['jesus', 'isa', 'mary', 'maryam', 'crucifixion', 'an-nisa 157', 'shubbiha lahum'],
  },

  // =========================================================================
  // CHAPTER 4: PRESERVATION OF QURAN & SUNNAH
  // =========================================================================
  {
    id: 'quran-preservation-proof',
    chapterId: 'quran-sunnah',
    order: 6,
    title: make8(
      'كيف حُفظ القرآن الكريم من أي تحريف عبر أكثر من ١٤٠٠ سنة؟',
      'How Was the Noble Quran Preserved Without Alteration for Over 1,400 Years?',
      {
        fr: 'Comment le Coran a-t-il été préservé sans altération ?',
        nl: 'Hoe is de Koran meer dan 1400 jaar onveranderd bewaard gebleven?',
        de: 'Wie wurde der Koran über 1400 Jahre unverändert bewahrt?',
        tr: 'Kur’an-ı Kerim 1400 Yılı Aşkın Süredir Nasıl Korundu?',
        id: 'Bagaimana Al-Qur’an Terjaga Tanpa Perubahan Lebih dari 1400 Tahun?',
        it: 'Come è stato preservato il Corano per oltre 1400 anni?',
      }
    ),
    question: make8(
      'يسأل بعض المشكّكين: كيف نثق أن المصحف بين أيدينا اليوم هو نفس القرآن الذي نزل على النبي ﷺ دون زيادة أو نقصان؟',
      'Skeptics sometimes ask: how can we be certain that the Quran in our hands today is identical to the revelation received by Prophet Muhammad ﷺ?'
    ),
    doubtOrigin: make8(
      'يقيس البعض حفظ القرآن على كتب سابقة لم تُكتب في حياة أنبيائها أو لم تُنقل بالتواتر الجماعي في الصدور والسطور معاً.',
      'Some compare the Quran to earlier scriptures that were written centuries later without simultaneous mass memorization and documented chains.'
    ),
    dialogueAnswer: make8(
      'حُفظ القرآن الكريم بنظام مزدوج فريد لم يجتمع لأي كتاب في تاريخ البشرية:\n١. **الحفظ المتواتر في الصدور**: منذ اللحظة الأولى كان مئات الصحابة يحفظون السور ويقرؤونها في الصلوات الخمس يومياً جهراً وسراً، فلو أخطأ إمام في حرف واحد لردّه المصلون خلفه فوراً، واستمر هذا التواتر جيلاً بعد جيل بملايين الحفّاظ في كل قارة.\n٢. **التدوين الفوري والجمع الرسمي**: كان للنبي ﷺ كتّاب للوحي يكتبون الآيات بين يديه، ثم جمعه أبو بكر الصديق في صحف موحّدة بمراجعة لجنتين (حفظ صدور + نص مكتوب بشاهدين)، ثم نسخ عثمان بن عفان رضي الله عنه المصاحف وأرسلها إلى الأمصار ومع كل مصحف مقرئ متقن.\n٣. **شهادة المخطوطات التاريخية**: مخطوطات القرن الهجري الأول (كمخطوطة برمنغهام وصنعاء وطوب قابي) تطابق المصحف المطبوع اليوم، بما يؤكد تاريخياً وعد الله الصادق بحفظه.',
      'The Quran was preserved through a dual safeguard unmatched in human history:\n1. **Mass Oral Transmission (Tawatur)**: From day one, hundreds of Companions memorized and recited it daily in five public prayers, making any single-letter error instantly noticed—continuing unbroken across millions of memorizers worldwide.\n2. **Immediate Written Documentation**: Official scribes recorded verses directly in the Prophet’s presence, compiled under Abu Bakr with dual oral-and-written witnesses, and standardized into official copies sent with master reciters under Uthman.\n3. **Early Manuscript Witness**: First-century Hijri manuscripts (such as the Birmingham and Topkapi folios) match today’s Mushaf, confirming historically God’s promise of preservation.'
    ),
    quranVerseAr: '﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾',
    quranRef: make8('سورة الحجر — آية ٩', 'Surah Al-Hijr (15:9)'),
    quranMeaning: make8(
      'إنّا نحن أنزلنا القرآن الكريم، وإنّا له لحافظون من الزيادة والنقصان والتبديل.',
      'Indeed, it is We who sent down the Reminder, and indeed, We will be its guardian.'
    ),
    scholarlyInsight: make8(
      'يبيّن د. محمد عبد الله دراز في «النبأ العظيم» أن استمرار تطابق القرآن في مشارق الأرض ومغاربها رغم اختلاف اللغات والسياسات والقرون أعظم برهان تاريخي حيّ على حفظ الوحي.',
      'Dr. Muhammad Abdullah Draz explains in “The Great News” (Al-Naba’ al-Azim) that the unbroken uniformity of the Quran across continents, languages, and centuries is a living historical proof of its preservation.'
    ),
    takeaway: make8(
      'القرآن الكريم هو الكتاب السماوي الوحيد المحفوظ بالتواتر الحيّ في ملايين الصدور وبالمخطوطات المبكّرة معاً.',
      'The Noble Quran stands uniquely preserved by both continuous mass memorization and earliest historical manuscripts.'
    ),
    sourceAttribution: make8(
      'الأزهر الشريف · د. محمد عبد الله دراز (النبأ العظيم) · مناهل العرفان للزرقاني',
      'Al-Azhar Al-Sharif · Dr. M. A. Draz (Al-Naba al-Azim) · Al-Zarqani'
    ),
    keywordsAr: ['حفظ القران', 'جمع القران', 'مخطوطات', 'تحريف القران', 'المصحف العثماني', 'تواتر القران'],
    keywordsEn: ['quran preservation', 'manuscripts', 'uthman', 'tawatur', 'birmingham manuscript'],
  },
  {
    id: 'sunnah-isnad-rigor',
    chapterId: 'quran-sunnah',
    order: 7,
    title: make8(
      'الرد على شبهة «تدوين السنّة النبوية متأخراً» وعبقرية علم الإسناد',
      'Answering the Claim of “Late Hadith Compilation” & the Genius of Isnad',
      {
        fr: 'Réponse au doute sur la compilation de la Sunna et la science de l’Isnad',
        nl: 'Antwoord op de claim van late Hadith-optekening & de wetenschap van Isnad',
        de: 'Antwort auf den Einwand zur späten Hadith-Sammlung & die Isnad-Wissenschaft',
        tr: 'Hadislerin Geç Yazıldığı İddiasına Cevap ve İsnad İlminin Hassasiyeti',
        id: 'Menjawab Syubhat Penulisan Hadis & Ketelitian Ilmu Sanad',
        it: 'Risposta al dubbio sulla compilazione della Sunnah e scienza dell’Isnad',
      }
    ),
    question: make8(
      'يقول بعض المشكّكين إن الأحاديث النبوية لم تُكتب إلا بعد مائتي سنة في زمن البخاري؛ فكيف نطمئن لصحتها؟',
      'Some skeptics claim Prophetic Hadiths were only written down 200 years later in Al-Bukhari’s time—how can we trust their accuracy?'
    ),
    doubtOrigin: make8(
      'يخلط القائل بين «بداية كتابة الحديث» وبين «عصر التصنيف الموسوعي المرتّب على الأبواب» مثل صحيح البخاري ومسلم.',
      'This confuses the “beginning of Hadith writing” with the later era of “comprehensive thematic encyclopedias” like Sahih al-Bukhari and Muslim.'
    ),
    dialogueAnswer: make8(
      'التاريخ الموثّق يُثبت أن كتابة الحديث بدأت في حياة النبي ﷺ نفسه! فقد أذن لعبد الله بن عمرو بن العاص بكتابة الحديث وقال له: «اكتب، فوالذي نفسي بيده ما يخرج منه إلا حق»، وكانت هناك «الصحيفة الصادقة» وصحيفة همّام بن منبّه عن أبي هريرة رضي الله عنه (وهي محفوظة ومطبوعة اليوم وتطابق أحاديث الصحيحين حرفاً بحرف)، ثم جاء الجمع الرسمي المبكر في عهد عمر بن عبد العزيز وموطأ الإمام مالك ومسند أحمد قبل البخاري بعقود.\n\nوفوق ذلك ابتكر علماء الأمة «علم الإسناد والجرح والتعديل» الذي يدرس سيرة كل راوٍ في السلسلة: صدقه، وضبط حفظه، وتاريخ لقائه بشيخه، ويقارن مروياته بغيره؛ فميّزوا الصحيح من الضعيف بدقة تاريخية شهد بها المنصفون في الشرق والغرب.',
      'Historical records prove Hadith writing began during the Prophet’s own lifetime—such as the Sahifah of Abdullah ibn Amr and the surviving Sahifah of Hammam ibn Munabbih from Abu Hurayrah, whose narrations match Sahih al-Bukhari verbatim—followed by Umar ibn Abd al-Aziz’s official compilation and Imam Malik’s Muwatta decades before Al-Bukhari.\n\nEven more remarkable, Muslim scholars pioneered the science of Isnad and narrator verification (al-Jarh wa al-Ta’dil), auditing every narrator’s truthfulness, memory precision, dates of meeting, and cross-corroboration—distinguishing authentic reports from weak ones with unparalleled historical rigor.'
    ),
    quranVerseAr: '﴿وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا﴾',
    quranRef: make8('سورة الحشر — آية ٧', 'Surah Al-Hashr (59:7)'),
    quranMeaning: make8(
      'وما جاءكم به الرسول ﷺ من هدي وأحكام فالتزموه، وما نهاكم عنه فاجتنبوه.',
      'Whatever the Messenger has given you, take; and what he has forbidden you, refrain from.'
    ),
    scholarlyInsight: make8(
      'يؤكد علماء الأزهر أن السنّة النبوية هي البيان العملي للقرآن؛ فمن دونها لا نعرف عدد ركعات الصلاة ولا مقادير الزكاة ولا تفاصيل المناسك، وأن من يطعن في السنّة الصحيحة بجهل يهدم البيان العملي للإسلام.',
      'Al-Azhar scholars highlight that the authentic Sunnah is the living explanation of the Quran—without it, the details of prayer, zakat, and pilgrimage could not be practiced.'
    ),
    takeaway: make8(
      'السنّة النبوية كُتبت منذ عهد الصحابة، وحُفظت بأدق منهج توثيق تاريخي عرفته الحضارة الإنسانية.',
      'The Prophetic Sunnah was recorded from the Companions’ own era and preserved by humanity’s most rigorous historical authentication method.'
    ),
    sourceAttribution: make8(
      'الأزهر الشريف · السنة ومكانتها في التشريع الإسلامي · الإمام محمد أبو شهبة',
      'Al-Azhar Al-Sharif · Imam Muhammad Abu Shahbah · Hadith Authentication Sciences'
    ),
    keywordsAr: ['تدوين السنة', 'الحديث النبوي', 'صحيح البخاري', 'حجية السنة', 'قرآنيين', 'علم الاسناد'],
    keywordsEn: ['hadith compilation', 'sunnah', 'isnad', 'bukhari', 'early hadith manuscripts'],
  },

  // =========================================================================
  // CHAPTER 5: QURANIC MUTASHABIHAT & HARMONIZING VERSES
  // =========================================================================
  {
    id: 'mutashabihat-creation-days',
    chapterId: 'mutashabihat',
    order: 8,
    title: make8(
      'كيف نجمع بين آيات خلق السماوات والأرض في «ستة أيام» وتفصيلها في سورة فصّلت؟',
      'Harmonizing the “Six Days” of Creation with Surah Fussilat',
      {
        fr: 'Harmoniser les « six jours » de la création avec la sourate Fussilat',
        nl: 'De zes scheppingsdagen harmoniseren met Soera Fussilat',
        de: 'Die sechs Schöpfungstage mit Sure Fussilat in Einklang bringen',
        tr: 'Yaratılışın Altı Günü ile Fussilet Suresi Ayetlerinin Uyumu',
        id: 'Memadukan Enam Hari Penciptaan dengan Surah Fussilat',
        it: 'Armonizzare i sei giorni della creazione con Sura Fussilat',
      }
    ),
    question: make8(
      'يظن بعض القراء أن سورة فصّلت (٩–١٢) تذكر ٨ أيام (يومين + أربعة أيام + يومين) بينما آيات أخرى تقول «ستة أيام» — فما وجه الجمع الصحيح؟',
      'Some readers add the numbers in Surah Fussilat (2 + 4 + 2 = 8 days) and think it contrasts with “six days” elsewhere. What is the accurate Arabic reading?'
    ),
    doubtOrigin: make8(
      'ينشأ هذا الوهم من جمع الرقمين (٢ + ٤) على أنهما منفصلان، مع أن أسلوب اللغة العربية الفصيحة يستخدم التتمّة: «في أربعة أيام سواءً» أي تتمّةً لأربعة أيام شاملةً اليومين السابقين!',
      'This arises from adding 2 + 4 separately, overlooking classic Arabic idiom where “in four days in total” (fi arba‘ati ayyamin sawa’an) means four days cumulative—including the first two!'
    ),
    dialogueAnswer: make8(
      'كما تقول بالعربية الفصيحة اليوم: «سافرت من القاهرة إلى طنطا في ساعتين، وإلى الإسكندرية في أربع ساعات» — لا يعني هذا أن الرحلة استغرقت ٦ ساعات، بل أربع ساعات كاملة شاملة الساعتين الأوليين! وكذلك في سورة فصّلت: خُلقت الأرض في يومين، وقدّر فيها أقواتها في تتمّة أربعة أيام (أي يومين لخلقها + يومين لتقدير أقواتها = ٤ أيام)، ثم خُلقت السماوات السبع في يومين؛ فالمجموع الدقيق بالتمام والكمال: ٤ + ٢ = **ستة أيام**، وهو ما قرّره ابن عباس رضي الله عنهما وجمهور المفسرين منذ القرن الأول، كما أن «اليوم» في خلق الكون ليس يوماً شمسياً أرضياً بل مرحلة زمنية إلهية قدرها الله بحكمته.',
      'Consider an everyday example: “I drove from Cairo to Tanta in two hours, and to Alexandria in four hours.” Nobody adds 2 + 4 to claim six hours—four hours is the cumulative total including the first two! Likewise in Surah Fussilat: Earth was created in 2 days and its provisions proportioned to complete 4 days total (2 + 2 = 4), followed by the seven heavens in 2 days—yielding an exact total of 4 + 2 = **6 days** (phases/epochs). This was explained clearly by Ibn Abbas and the consensus of classical exegetes from the first century.'
    ),
    quranVerseAr: '﴿إِنَّ رَبَّكُمُ اللَّهُ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ﴾',
    quranRef: make8('سورة الأعراف — آية ٥٤ · سورة فصّلت — الآيات ٩–١٢', 'Surah Al-A‘raf (7:54) · Fussilat (41:9–12)'),
    quranMeaning: make8(
      'إن ربكم الله الذي أبدع السماوات والأرض في ستة أطوار وأيام بحكمته وقدرته.',
      'Indeed, your Lord is Allah, who created the heavens and earth in six periods.'
    ),
    scholarlyInsight: make8(
      'أجاب حبر الأمة عبد الله بن عباس رضي الله عنهما عن هذا السؤال بعينه كما في صحيح البخاري، وبيّن أن كلمة «سواءً» جاءت قاطعةً لدفع توهّم الزيادة.',
      'The renowned scholar-Companion Ibn Abbas answered this exact question in Sahih al-Bukhari, explaining that the Arabic wording explicitly prevents miscounting.'
    ),
    takeaway: make8(
      'كثير مما يُظن تعارضاً في القرآن يزول فور فهم جمال اللغة العربية وجمع الآيات بعضها إلى بعض.',
      'Apparent tensions in scripture dissolve immediately when read through authentic Arabic usage and holistic Quranic context.'
    ),
    sourceAttribution: make8(
      'صحيح البخاري (تفسير ابن عباس) · تفسير الطبري والقرطبي · الأزهر الشريف',
      'Sahih al-Bukhari (Ibn Abbas) · Tafsir al-Tabari & Qurtubi · Al-Azhar Al-Sharif'
    ),
    keywordsAr: ['ستة ايام', 'ثمانية ايام', 'سورة فصلت', 'متشابهات القران', 'تعارض الايات', 'ايام الخلق'],
    keywordsEn: ['six days', 'eight days', 'fussilat', 'creation days', 'mutashabihat', 'contradiction'],
  },
  {
    id: 'mutashabihat-judgment-guidance',
    chapterId: 'mutashabihat',
    order: 9,
    title: make8(
      'الجمع بين «فيومئذ لا يُسأل عن ذنبه» وبين «فوربك لنسألنّهم أجمعين»',
      'Harmonizing Verses on Questioning on the Day of Judgment',
      {
        fr: 'Harmoniser les versets sur le questionnement au Jour du Jugement',
        nl: 'Harmonie in verzen over ondervraging op de Dag des Oordeels',
        de: 'Verse über das Befragen am Tag des Gerichts im Einklang',
        tr: 'Kıyamet Günü Sorgulanma Ayetlerinin Bütünlüğü',
        id: 'Memadukan Ayat tentang Pertanyaan di Hari Kiamat',
        it: 'Armonizzare i versetti sull’interrogazione nel Giorno del Giudizio',
      }
    ),
    question: make8(
      'تقول آية ﴿فَيَوْمَئِذٍ لَّا يُسْأَلُ عَن ذَنبِهِ إِنسٌ وَلَا جَانٌّ﴾ وتقول أخرى ﴿فَوَرَبِّكَ لَنَسْأَلَنَّهُمْ أَجْمَعِينَ﴾؛ فكيف نجمع بينهما؟',
      'One verse states “On that Day none will be asked about his sin” (55:39), while another states “We will surely question them all” (15:92). How do they harmonize?'
    ),
    doubtOrigin: make8(
      'يأتي اللبس من ظنّ أن يوم القيامة لحظة واحدة أو أن «السؤال» له غرض واحد فقط.',
      'Confusion happens when assuming the Day of Judgment is a single instant or that “asking” serves only one purpose.'
    ),
    dialogueAnswer: make8(
      'الجمع بين الآيتين غاية في الوضوح والبلاغة من وجهين متكاملين:\n١. **تعدّد المواقف**: يوم القيامة يوم طويل ذو مواقف متعددة؛ ففي موقف يُسألون فيه سؤال توبيخ وإقامة حجة، وفي موقف آخر يُختم على أفواههم وتنطق أيديهم وأرجلهم فلا يُسألون كلاماً.\n٢. **اختلاف نوع السؤال**: فقوله ﴿لَا يُسْأَلُ عَن ذَنبِهِ﴾ أي لا يُسأل سؤال استعلام واستخبار لأن الله يعلم كل شيء والملائكة تعرف المجرمين بسيماهم؛ بينما قوله ﴿لَنَسْأَلَنَّهُمْ أَجْمَعِينَ﴾ هو سؤال محاسبة وتقرير وإظهار للعدل أمام الخلق.',
      'The two verses harmonize seamlessly in two ways:\n1. **Multiple Stations**: The Day of Judgment spans distinct stages—at one station people are questioned to establish accountability, and at another their mouths are sealed while their deeds testify.\n2. **Different Kinds of Questions**: “None will be asked” means not asked to *inform* God—for He already knows all and their marks are plain—whereas “We will surely question them all” refers to the formal reckoning of accountability and justice.'
    ),
    quranVerseAr: '﴿فَيَوْمَئِذٍ لَّا يُسْأَلُ عَن ذَنبِهِ إِنسٌ وَلَا جَانٌّ ۝ يُعْرَفُ الْمُجْرِمُونَ بِسِيمَاهُمْ﴾',
    quranRef: make8('سورة الرحمن — الآيتان ٣٩ و٤١ · سورة الحجر — آية ٩٢', 'Surah Ar-Rahman (55:39, 41) · Al-Hijr (15:92)'),
    quranMeaning: make8(
      'لا يُسألون سؤال استخبار لمعرفة الذنب لأن الله عليم بهم ويعرفون بعلاماتهم، ويُسألون سؤال حساب وتقرير.',
      'They need not be asked for information since their deeds are completely known, yet they are questioned in formal reckoning.'
    ),
    scholarlyInsight: make8(
      'قرّر الإمام ابن قتيبة في «تأويل مشكل القرآن» والإمام السيوطي في «الإتقان» هذه القاعدة الذهبية: اختلاف المواقف واختلاف جهات السؤال يرفع كل تعارض متوهّم في نصوص القرآن.',
      'Classical masters like Ibn Qutaybah and Imam al-Suyuti established this rule: distinct stages and distinct senses of a word completely resolve every apparent tension.'
    ),
    takeaway: make8(
      'كتاب الله يصدّق بعضه بعضاً، ولا تناقض فيه أبداً لمن قرأه بعلم وبصيرة.',
      'The verses of the Quran confirm one another in total harmony when read with knowledge and context.'
    ),
    sourceAttribution: make8(
      'تأويل مشكل القرآن لابن قتيبة · الإتقان للسيوطي · الأزهر الشريف',
      'Ibn Qutaybah · Imam al-Suyuti (Al-Itqan) · Al-Azhar Al-Sharif'
    ),
    keywordsAr: ['لا يسأل عن ذنبه', 'لنسألنهم أجمعين', 'متشابهات القران', 'مواقف القيامة', 'تعارض الايات'],
    keywordsEn: ['day of judgment questioning', 'ar-rahman 39', 'al-hijr 92', 'mutashabihat'],
  },

  // =========================================================================
  // CHAPTER 6: COSMIC VERSES & EARTH SHAPE
  // =========================================================================
  {
    id: 'earth-shape-takwir',
    chapterId: 'cosmic-verses',
    order: 10,
    title: make8(
      'الآيات الكونية وشبهة «شكل الأرض»: معنى التكوير وقول كبار العلماء في كرويتها',
      'Cosmic Verses & the Shape of the Earth: Takwir & Classical Scholars',
      {
        fr: 'Forme de la Terre, verset du Takwir et consensus des savants classiques',
        nl: 'Vorm van de Aarde, Takwir en klassieke islamitische geleerden',
        de: 'Erdgestalt, Takwir-Vers und klassische islamische Gelehrte',
        tr: 'Dünyanın Şekli, Tekvir Ayeti ve Klasik Âlimlerin İcması',
        id: 'Bentuk Bumi, Ayat Takwir, dan Kesepakatan Ulama Klasik',
        it: 'Forma della Terra, Versetto del Takwir e Studiosi Classici',
      }
    ),
    question: make8(
      'يدّعي بعض المشكّكين أن القرآن يقول إن الأرض مسطّحة بسبب آيات مثل ﴿وَالْأَرْضَ مَدَدْنَاهَا﴾ أو ﴿سُطِحَتْ﴾؛ فما الحقيقة العلمية واللغوية؟',
      'Some critics claim the Quran teaches a flat earth because it describes the earth as “spread out” or “laid flat.” What is the true linguistic and scholarly explanation?'
    ),
    doubtOrigin: make8(
      'ينشأ الخطأ من الخلط بين «وصف الأرض كما يراها الإنسان الماشي عليها ممهدة ميسّرة للحياة والزراعة والبناء» وبين «الشكل الهندسي الفلكي للكرة الأرضية من الفضاء».',
      'This confuses how the earth is experienced at human scale—vast, level, and habitable for walking, farming, and building—with its astronomical shape from space.'
    ),
    dialogueAnswer: make8(
      'حين تقف في أي مكان على كوكب الأرض الضخم تراها أمامك ممتدة ممهدة «ممدودة» ومسطّحة للمشي والزراعة والبناء؛ وهذا من أعظم نعم الله على الإنسان لأنه لو كان قطر الأرض صغيراً جداً لانحنى سطحها تحت قدميك وشقّت الحياة عليها! فآيات ﴿مَدَدْنَاهَا﴾ و﴿سُطِحَتْ﴾ تذكّر الإنسان بنعمة التمهيد والاتساع على سطحها.\n\nأما من جهة الشكل الكوني فقد استعمل القرآن كلمة بالغة الدقة في وصف تعاقب الليل والنهار: ﴿يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ وَيُكَوِّرُ النَّهَارَ عَلَى اللَّيْلِ﴾ — والتكوير في لسان العرب هو لفّ الشيء على جسم كروي كلفّ العمامة على الرأس! بل إن كبار علماء الإسلام قبل العصر الحديث بقرون — مثل ابن حزم، وابن تيمية، والفخر الرازي، والإدريسي، والبيروني — نصّوا صراحةً على إجماع أهل العلم والفلك على كروية الأرض، وحسب البيروني محيطها بدقة مذهلة منذ ألف عام!',
      'Standing anywhere on our vast planet, the ground stretches out smooth and walkable so humans can farm, build, and travel—an immense blessing, for a tiny sphere would curve sharply beneath our feet! Thus verses describing Earth as “spread out” remind humanity of its livable surface.\n\nMeanwhile, when describing the cosmic cycle of night and day, the Quran chooses the striking verb **yukawwir** (Quran 39:5)—literally wrapping one around the other upon a spherical body, like winding a turban! Centuries before modern spaceflight, major Islamic scholars including Ibn Hazm, Fakhr al-Din al-Razi, Ibn Taymiyyah, Al-Idrisi, and Al-Biruni explicitly affirmed scholarly consensus on the Earth’s sphericity—and Al-Biruni even calculated Earth’s radius with remarkable accuracy 1,000 years ago.'
    ),
    quranVerseAr: '﴿خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ ۖ يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ وَيُكَوِّرُ النَّهَارَ عَلَى اللَّيْلِ﴾',
    quranRef: make8('سورة الزمر — آية ٥', 'Surah Az-Zumar (39:5)'),
    quranMeaning: make8(
      'يلفّ الله الليل على النهار والنهار على الليل بالتتابع المستمر حول الكرة الأرضية.',
      'He wraps the night over the day and wraps the day over the night.'
    ),
    scholarlyInsight: make8(
      'يضع الأزهر الشريف قاعدة منهجية رصينة في الآيات الكونية: القرآن كتاب هداية وإيمان لا كتاب فيزياء متغيّرة النظريات؛ فلا يتصادم أبداً مع حقيقة علمية قطعية، ولا نُحمّل آياته نظريات ظنّية قابلة للتبدّل.',
      'Al-Azhar maintains a wise rule for cosmic verses: the Quran is a book of eternal guidance, not a shifting physics textbook—it never contradicts established scientific fact, nor should its verses be forced onto speculative theories.'
    ),
    takeaway: make8(
      'لا يوجد أي تعارض بين القرآن والعلم الصحيح؛ فكبار علماء المسلمين أجمعوا على كروية الأرض منذ أكثر من ألف عام.',
      'There is zero conflict between the Quran and established science; major Muslim scholars affirmed a spherical Earth over a millennium ago.'
    ),
    sourceAttribution: make8(
      'الأزهر الشريف · تفسير الفخر الرازي · الإمام الشعراوي · د. مصطفى محمود',
      'Al-Azhar Al-Sharif · Fakhr al-Din al-Razi · Sheikh Al-Shaarawi · Dr. Mustafa Mahmoud'
    ),
    keywordsAr: ['الارض مسطحة', 'كروية الارض', 'شكل الارض', 'يكوّر الليل', 'التكوير', 'دحاها', 'سطحت', 'العلم والايمان'],
    keywordsEn: ['flat earth', 'spherical earth', 'takwir', 'az-zumar 5', 'science and quran'],
  },
  {
    id: 'cosmos-expansion-embryology',
    chapterId: 'cosmic-verses',
    order: 11,
    title: make8(
      'اتساع السماء وإتقان الخلق: كيف يقرأ المسلم آيات الكون بلا تكلّف؟',
      'Cosmic Expansion & Precision in Creation: Balanced Scientific Reading',
      {
        fr: 'Expansion du cosmos et lecture équilibrée des signes de la création',
        nl: 'Uitdijing van het heelal & evenwichtig lezen van kosmische tekens',
        de: 'Ausdehnung des Kosmos & ausgewogene Betrachtung der Schöpfungszeichen',
        tr: 'Evrenin Genişlemesi ve Kevnî Ayetleri Ölçülü Okumak',
        id: 'Perluasan Langit & Membaca Ayat Kauniyah secara Proporsional',
        it: 'Espansione Cosmica e Lettura Equilibrata dei Segni della Creazione',
      }
    ),
    question: make8(
      'ما ضابط الحديث عن الإشارات العلمية في القرآن مثل اتساع السماء ومراحل خلق الإنسان حتى لا نقع في التكلّف أو الغلو؟',
      'What is the proper scholarly standard when reflecting on Quranic cosmic signs like cosmic expansion or human development, avoiding exaggeration?'
    ),
    doubtOrigin: make8(
      'أحياناً يبالغ بعض غير المختصين في ربط كل نظرية علمية متغيرة بآية قرآنية، فإذا تغيّرت النظرية استغلّ المشكّكون ذلك للطعن في النص!',
      'At times, enthusiasts tie temporary scientific hypotheses too tightly to Quranic verses—so when a hypothesis changes, critics wrongly blame the scripture.'
    ),
    dialogueAnswer: make8(
      'المنهج العلمي المنضبط الذي يدرّسه الأزهر وكتب عنه د. مصطفى محمود في «العلم والإيمان» واضح وبسيط:\n١. نُفرّق دائماً بين **النص القرآني القطعي الثابت** وبين **الفهم العلمي البشري المتطور**.\n٢. حين تتفق حقيقة علمية ثابتة مع إشارة قرآنية واضحة — كاتساع السماء ﴿وَإِنَّا لَمُوسِعُونَ﴾، وأصل الحياة من الماء ﴿وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ﴾، وتدرّج أطوار الجنين — فإنها تزيد المؤمن يقيناً وتفتح باب التفكّر في عظمة الخالق.\n٣. هدف القرآن من لفت الأنظار إلى الكون ليس تلقين معادلات جامدة، بل إيقاظ القلب بالخشية والمحبة والعقل بالبحث والعمارة.',
      'The balanced approach taught at Al-Azhar and echoed in Dr. Mustafa Mahmoud’s “Science & Faith” is crystal clear:\n1. Always distinguish **unchanging Quranic text** from **evolving human scientific models**.\n2. When confirmed facts resonate with clear Quranic expressions—such as the expanding heavens (51:47), water as the basis of living things (21:30), and staged embryonic growth—they inspire awe and deeper faith.\n3. Above all, the Quran points to the cosmos to awaken grateful hearts and responsible minds.'
    ),
    quranVerseAr: '﴿وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ﴾',
    quranRef: make8('سورة الذاريات — آية ٤٧', 'Surah Adh-Dhariyat (51:47)'),
    quranMeaning: make8(
      'والسماء بنيناها بقوة وإتقان وإنا لموسعون لها بقدرتنا.',
      'And the heaven We constructed with might, and indeed, We are its expander.'
    ),
    scholarlyInsight: make8(
      'يقول د. مصطفى محمود: «العلم الصحيح لا يخاصم الإيمان، وإنما أنصاف العلوم هي التي تصنع الغرور؛ وكلما تعمّق العالم في أسرار الكون ازداد تواضعاً أمام عظمة الله».',
      'Dr. Mustafa Mahmoud famously wrote: “True science never quarrels with faith; only half-knowledge breeds arrogance. The deeper a scientist explores creation, the more humble they stand before God.”'
    ),
    takeaway: make8(
      'التفكّر في الكون عبادة، والجمع بين التوثيق الشرعي والانضباط العلمي يحمي اليقين من التكلّف ومن الشك معاً.',
      'Reflecting on creation is worship; uniting scriptural rigor with scientific discipline protects certainty from both exaggeration and doubt.'
    ),
    sourceAttribution: make8(
      'الأزهر الشريف · د. مصطفى محمود (العلم والإيمان) · تفسير التحرير والتنوير',
      'Al-Azhar Al-Sharif · Dr. Mustafa Mahmoud (Science & Faith) · Ibn Ashur'
    ),
    keywordsAr: ['اتساع السماء', 'الاعجاز العلمي', 'العلم والايمان', 'مصطفى محمود', 'خلق الجنين', 'الماء اصل الحياة'],
    keywordsEn: ['expanding universe', 'science and faith', 'mustafa mahmoud', 'embryology', 'water of life'],
  },

  // =========================================================================
  // CHAPTER 7: CONTEMPORARY DOUBTS, JUSTICE, HONESTY & SOCIETY
  // =========================================================================
  {
    id: 'women-inheritance-justice',
    chapterId: 'ethics-society',
    order: 12,
    title: make8(
      'شبهة «للذكر مثل حظ الأنثيين»: حقيقة العدل المالي وتكريم المرأة في الإسلام',
      'Women’s Inheritance & Financial Dignity: Understanding True Justice',
      {
        fr: 'Héritage et dignité financière de la femme en islam',
        nl: 'Erfrecht en financiële rechten van de vrouw in de islam',
        de: 'Erbrecht und finanzielle Würde der Frau im Islam',
        tr: 'Kadının Miras Payı ve İslam’da Mali Adalet',
        id: 'Keadilan Waris dan Kemuliaan Finansial Perempuan dalam Islam',
        it: 'Eredità e Dignità Finanziaria della Donna nell’Islam',
      }
    ),
    question: make8(
      'يردّد البعض أن الإسلام يظلم المرأة لأنها ترث نصف نصيب الرجل في بعض الحالات؛ فما الصورة الكاملة لنظام الميراث والنفقة في الإسلام؟',
      'Critics often claim Islam is unfair to women because a daughter receives half a son’s share in certain cases. What is the complete financial picture in Islamic law?'
    ),
    doubtOrigin: make8(
      'يقتطع المشكّك حالة واحدة فقط من بين أكثر من ٣٠ حالة في علم المواريث، ويتجاهل تماماً منظومة التكاليف المالية التي أوجبها الشرع على الرجل وحده.',
      'Critics isolate a single scenario out of over 30 inheritance cases while ignoring the financial obligations Islamic law places solely on men.'
    ),
    dialogueAnswer: make8(
      'نظام الميراث في الإسلام لا يقوم على التمييز بين الذكر والأنثى، بل على **ميزان المسؤولية المالية والقرابة**:\n١. في أكثر من ٣٠ حالة موثّقة في علم المواريث، ترث المرأة **مثل الرجل تماماً** (كالأب والأم مع وجود الولد)، بل وترث **أكثر من الرجل** أو ترث ولا يرث نظيرها الرجل في حالات كثيرة!\n٢. وفي الحالات القليلة التي يرث فيها الابن ضعف البنت، فإن الشرع أوجب على الرجل وحده المهر والنفقة الكاملة على زوجته وأولاده ووالديه وأخواته عند الحاجة، بينما مال المرأة خالصٌ لها وحدها لا تُلزم بصرف درهم واحد منه على أحد ولو كانت أغنى الناس.\n٣. وقد أعطى الإسلام المرأة الذمة المالية المستقلة وحق التملّك والتجارة والتعليم والاختيار قبل القوانين الغربية الحديثة بأكثر من ١٣ قرناً.',
      'Islamic inheritance is not based on gender bias—it is calibrated by **financial responsibility and closeness of kinship**:\n1. Across more than 30 documented inheritance scenarios, women inherit **equal to men** (such as mother and father alongside children), and in many cases inherit **more than men** or inherit when a male counterpart does not!\n2. In the specific cases where a son receives double a daughter, the man is legally obligated to fund the marital dower and 100% of household maintenance for his wife, children, and dependents—whereas a woman’s wealth remains 100% hers with zero financial obligation to spend a single coin.\n3. Islam granted women independent legal and financial ownership over 1,300 years before modern Western statutes.'
    ),
    quranVerseAr: '﴿لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ﴾',
    quranRef: make8('سورة النساء — آية ٧', 'Surah An-Nisa (4:7)'),
    quranMeaning: make8(
      'للرجال حق مفروض في الميراث وللنساء حق مفروض مثله بالعدل الإلهي.',
      'For men is a share of what the parents and close relatives leave, and for women is a share of what the parents and close relatives leave.'
    ),
    scholarlyInsight: make8(
      'أصدرت دار الإفتاء المصرية والأزهر الشريف دراسات مفصّلة تثبت بالأرقام أن المرأة ترث مثل الرجل أو أكثر منه في أغلب حالات الميراث، وأن العدالة الحقيقية هي التوازن بين الحقوق والواجبات.',
      'Dar al-Ifta al-Misriyyah and Al-Azhar have published detailed studies proving numerically that women inherit equal to or more than men across the majority of inheritance cases.'
    ),
    takeaway: make8(
      'العدل في الإسلام توازن حكيم بين الحق والواجب؛ ومال المرأة مصون لها بالكامل مع كفالتها وتكريمها.',
      'Justice in Islam balances rights with responsibilities—safeguarding a woman’s full financial independence and honor.'
    ),
    sourceAttribution: make8(
      'دار الإفتاء المصرية · الأزهر الشريف · د. محمد عمارة',
      'Dar al-Ifta al-Misriyyah · Al-Azhar Al-Sharif · Dr. Muhammad Imara'
    ),
    keywordsAr: ['ميراث المرأة', 'للذكر مثل حظ الانثيين', 'حقوق المرأة', 'ظلم المرأة', 'العدل في الميراث'],
    keywordsEn: ['women inheritance', 'women rights in islam', 'gender justice'],
  },
  {
    id: 'honesty-character-society',
    chapterId: 'ethics-society',
    order: 13,
    title: make8(
      'مكارم الأخلاق وبناء المجتمع: لماذا الصدق ونبذ الكذب والرحمة هم جوهر رسالة الإسلام؟',
      'Noble Character & Building Society: Why Honesty & Mercy Are Islam’s Core',
      {
        fr: 'Noblesse morale : pourquoi l’honnêteté et la miséricorde bâtissent la société',
        nl: 'Edel karakter: waarom eerlijkheid en barmhartigheid de samenleving dragen',
        de: 'Edler Charakter: Warum Ehrlichkeit & Barmherzigkeit die Gesellschaft tragen',
        tr: 'Güzel Ahlak: Doğruluk ve Merhamet Neden Toplumun Temelidir?',
        id: 'Akhlak Mulia: Mengapa Kejujuran & Kasih Sayang Fondasi Masyarakat',
        it: 'Nobile Carattere: Perché Onestà e Misericordia Fondano la Società',
      }
    ),
    question: make8(
      'لماذا يربط الإسلام بين الإيمان وبين الأخلاق العملية كالصدق والأمانة والرحمة والتعايش، وهل يكفي أداء الشعائر دون حسن الخلق؟',
      'Why does Islam tie faith directly to practical character—honesty, trustworthiness, mercy, and mutual respect—and are rituals alone enough without good character?'
    ),
    doubtOrigin: make8(
      'يحسب البعض خطأً أن الدين مجرد طقوس منفصلة عن المعاملة والأسرة والعمل، بينما يشوّه سلوكُ الكذب والقسوة صورةَ الدين أمام الناس وأمام الأبناء أنفسهم.',
      'Some wrongly treat religion as rituals detached from family, work, and daily honesty—while falsehood and harshness damage families and distort Islam’s image before the world.'
    ),
    dialogueAnswer: make8(
      'الإسلام ليس شعائر معزولة عن الحياة، بل هو بناء متكامل لإنسان صادق شهم رحيم؛ فقد لخّص النبي ﷺ رسالته الكبرى بقوله: «إنما بُعثت لأتمم صالح الأخلاق». وجعل الصدق عماد المجتمع، وحذّر من الكذب تحذيراً قاطعاً لأن الكذب هو أساس كل خيانة وقطيعة وانهيار للثقة داخل الأسرة والمجتمع.\n\nوفي بيته ﷺ كان ألين الناس وأرحمهم بأهله وأحفاده، حتى كان الحسن أو الحسين يرتحل ظهره وهو ساجد فيطيل السجود رحمةً بالطفل ولا يعجله! وحين يكون المسلم صادقاً أميناً رحيماً بأهل بيته ومجتمعه، يحبّه أهله ويحترمه جيرانه، ويصبح بأخلاقه وحدها أبلغ سفير لدينه في كل بلد يعيش فيه.',
      'Islam is not isolated ritual; it builds an honest, chivalrous, compassionate human being. The Prophet ﷺ summarized his mission: “I was sent only to perfect noble character.” He made truthfulness the bedrock of society and warned fiercely against lying—because falsehood destroys trust inside homes and communities alike.\n\nIn his own home, the Prophet ﷺ was the gentlest and warmest with his family, even lengthening his prostration in prayer so his young grandson climbing on his back would not be rushed! When a believer lives with honesty, integrity, and mercy toward family and neighbors, their character becomes the finest ambassador of Islam anywhere in the world.'
    ),
    quranVerseAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ﴾',
    quranRef: make8('سورة التوبة — آية ١١٩', 'Surah At-Tawbah (9:119)'),
    quranMeaning: make8(
      'اتقوا الله والتزموا الصدق في القول والعمل والنية، وكونوا في صفّ الصادقين.',
      'O you who have believed, be mindful of Allah and be with those who are true.'
    ),
    scholarlyInsight: make8(
      'روى الإمام مسلم قول النبي ﷺ: «عليكم بالصدق، فإن الصدق يهدي إلى البر، وإن البر يهدي إلى الجنة... وإياكم والكذب، فإن الكذب يهدي إلى الفجور». ويؤكد الشيخ محمد الغزالي في «خلق المسلم» أن العبادات إذا لم تُثمر صدقاً ورحمةً وأمانةً فقد فقدت روحها.',
      'In Sahih Muslim, the Prophet ﷺ taught: “Adhere to truthfulness, for truthfulness leads to righteousness... and beware of lying, for lying leads to ruin.” Sheikh Muhammad al-Ghazali wrote in “Muslim’s Character” that worship must blossom into honesty, mercy, and integrity.'
    ),
    takeaway: make8(
      'الصدق ومكارم الأخلاق والرحمة بأهل البيت والناس هي الثمرة الحقيقية للإيمان وأجمل رسالة نقدمها للعالم.',
      'Honesty, noble character, and mercy toward family and society are the true fruit of faith and our finest gift to the world.'
    ),
    sourceAttribution: make8(
      'صحيح البخاري ومسلم · الأزهر الشريف · خلق المسلم للشيخ محمد الغزالي',
      'Sahih al-Bukhari & Muslim · Al-Azhar Al-Sharif · Sheikh Muhammad al-Ghazali'
    ),
    keywordsAr: ['مكارم الاخلاق', 'الصدق', 'الكذب', 'عدم الكذب', 'بناء المجتمع', 'التسامح', 'الرحمة', 'الحب في الدين', 'سفير لدينك'],
    keywordsEn: ['honesty', 'lying', 'noble character', 'mercy', 'society', 'ambassador of islam'],
  },
];
