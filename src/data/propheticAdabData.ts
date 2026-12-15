import type { AppLocale } from '../i18n/languages';

export type PropheticAdabGroupId = 'home_table' | 'social_speech' | 'public_work' | 'mercy_digital';

export interface PropheticAdabQuranEvidence {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  arabicText: string;
  translationEn: string;
}

export interface PropheticAdabHadithEvidence {
  arabicText: string;
  translationEn: string;
  narratorAr: string;
  narratorEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
}

export interface PropheticAdabPractice {
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
}

export interface PropheticAdabReference {
  bookAr: string;
  bookEn: string;
  authorAr: string;
  authorEn: string;
}

export interface PropheticAdabChapter {
  id: string;
  order: number;
  group: PropheticAdabGroupId;
  title: Record<AppLocale, string>;
  subtitleAr: string;
  subtitleEn: string;
  summaryByLocale: Record<AppLocale, string>;
  quranEvidence: PropheticAdabQuranEvidence;
  hadithEvidences: PropheticAdabHadithEvidence[];
  goldenRuleAr: string;
  goldenRuleEn: string;
  etiquettes: PropheticAdabPractice[];
  everydaySummaryAr: string;
  everydaySummaryEn: string;
  mistakesToAvoidAr: string[];
  mistakesToAvoidEn: string[];
  references: PropheticAdabReference[];
  studioQuoteAr: string;
  studioQuoteEn: string;
  keywords: string[];
}

export interface PropheticAdabGroupMeta {
  id: PropheticAdabGroupId | 'all';
  labels: Record<AppLocale, string>;
}

export const PROPHETIC_ADAB_GROUPS: PropheticAdabGroupMeta[] = [
  {
    id: 'all',
    labels: {
      ar: 'جميع الأبواب (١٠)',
      en: 'All Chapters (10)',
      fr: 'Tous les chapitres (10)',
      es: 'Todos los capítulos (10)',
      de: 'Alle Kapitel (10)',
      tr: 'Tüm Bölümler (10)',
      id: 'Semua Bab (10)',
      it: 'Tutti i capitoli (10)',
      nl: 'Alle hoofdstukken (10)',
    },
  },
  {
    id: 'home_table',
    labels: {
      ar: 'البيت والمائدة والزيارة',
      en: 'Home, Table & Visits',
      fr: 'Foyer, Table & Visites',
      es: 'Hogar, Mesa y Visitas',
      de: 'Haus, Tisch & Besuche',
      tr: 'Ev, Sofra ve Ziyaret',
      id: 'Rumah, Makan & Bertamu',
      it: 'Casa, Tavola e Visite',
      nl: 'Huis, Tafel & Bezoek',
    },
  },
  {
    id: 'social_speech',
    labels: {
      ar: 'المجالس والحديث والجوار',
      en: 'Gatherings, Speech & Neighbors',
      fr: 'Assemblées, Parole & Voisins',
      es: 'Reuniones, Habla y Vecinos',
      de: 'Runden, Rede & Nachbarn',
      tr: 'Meclis, Söz ve Komşuluk',
      id: 'Majelis, Lisan & Tetangga',
      it: 'Incontri, Parola e Vicini',
      nl: 'Bijeenkomsten, Spraak & Buren',
    },
  },
  {
    id: 'public_work',
    labels: {
      ar: 'الطريق والعمل والإتقان',
      en: 'Road, Work & Excellence',
      fr: 'Rue, Travail & Excellence',
      es: 'Camino, Trabajo y Excelencia',
      de: 'Weg, Arbeit & Exzellenz',
      tr: 'Yol, İş ve İtkan',
      id: 'Jalan, Kerja & Ketekunan',
      it: 'Strada, Lavoro ed Eccellenza',
      nl: 'Straat, Werk & Vakmanschap',
    },
  },
  {
    id: 'mercy_digital',
    labels: {
      ar: 'الرحمة والبيئة والتواصل الرقمي',
      en: 'Mercy, Nature & Digital Etiquette',
      fr: 'Miséricorde, Nature & Numérique',
      es: 'Misericordia, Naturaleza y Digital',
      de: 'Barmherzigkeit, Natur & Digitales',
      tr: 'Merhamet, Doğa ve Dijital Adap',
      id: 'Kasih Sayang, Alam & Digital',
      it: 'Misericordia, Natura e Digitale',
      nl: 'Barmhartigheid, Natuur & Digitaal',
    },
  },
];

export interface PropheticAdabUiStrings {
  kicker: string;
  heading: string;
  subheading: string;
  searchPlaceholder: string;
  readFullChapter: string;
  backToAdabList: string;
  backToTazkiyah: string;
  homeLabel: string;
  prevChapter: string;
  nextChapter: string;
  chaptersWord: string;
  layer1Title: string;
  layer1Badge: string;
  layer2Title: string;
  layer2Badge: string;
  layer3Title: string;
  layer3Badge: string;
  goldenRuleLabel: string;
  mistakesHeading: string;
  referencesHeading: string;
  copyLabel: string;
  copiedLabel: string;
  exportRowLabel: string;
  exportImage: string;
  exportPdf: string;
  openStudio: string;
  jibrilAutoNote: string;
  noResults: string;
  resetSearch: string;
  lastReadBadge: string;
}

export const PROPHETIC_ADAB_UI: Record<AppLocale, PropheticAdabUiStrings> = {
  ar: {
    kicker: 'الأدب المفرد للبخاري · رياض الصالحين للنووي · الهدي النبوي اليومي',
    heading: 'موسوعة الآداب والأخلاق النبوية اليومية',
    subheading:
      'دليل عملي موثّق للذوق النبوي الرفيع في يوم المسلم: آداب الطعام والمائدة، السلام والاستئذان، المجالس وحفظ اللسان، الجوار والضيافة، الطريق والعمل والإتقان، البيت والرحمة، البيئة والحيوان، والتواصل الرقمي المعاصر.',
    searchPlaceholder: 'ابحث في الآداب النبوية (الطعام، الاستئذان، المجالس، الجار، الطريق، الإتقان، الحيوان، الهاتف...)',
    readFullChapter: 'اقرأ الباب كاملاً',
    backToAdabList: 'الرجوع إلى موسوعة الآداب النبوية',
    backToTazkiyah: 'عودة للتزكية والأخلاق',
    homeLabel: 'الرئيسية',
    prevChapter: 'الباب السابق',
    nextChapter: 'الباب التالي',
    chaptersWord: 'أبواب موثّقة',
    layer1Title: 'أولاً: الأصل الشرعي من القرآن الكريم والسنّة الصحيحة',
    layer1Badge: 'نص شرعي موثّق',
    layer2Title: 'ثانياً: الآداب النبوية العملية خطوة بخطوة',
    layer2Badge: 'تطبيق يومي ميسّر',
    layer3Title: 'ثالثاً: الخلاصة اليومية وتنبيهات الذوق والأدب',
    layer3Badge: 'سلوك حيّ في واقعك',
    goldenRuleLabel: 'القاعدة النبوية الجامعة لهذا الباب:',
    mistakesHeading: 'ممارسات يُستحب تجنّبها صيانةً للأدب والذوق',
    referencesHeading: 'المصادر والمراجع المعتمدة',
    copyLabel: 'نسخ',
    copiedLabel: 'تم النسخ',
    exportRowLabel: 'حفظ وتصدير:',
    exportImage: 'كصورة',
    exportPdf: 'PDF',
    openStudio: 'الاستوديو',
    jibrilAutoNote:
      'عند الاستماع: يُقرأ الشرح بالصوت البشري المختار وتُتلى الآيات القرآنية تلقائياً بصوت فضيلة الشيخ محمد جبريل.',
    noResults: 'لا توجد أبواب مطابقة لعبارة البحث الحالية.',
    resetSearch: 'عرض جميع الأبواب',
    lastReadBadge: 'آخر باب قرأته',
  },
  en: {
    kicker: 'Al-Adab al-Mufrad (Al-Bukhari) · Riyad as-Salihin (Al-Nawawi) · Prophetic Daily Guidance',
    heading: 'Encyclopedia of Prophetic Etiquette & Everyday Ethics',
    subheading:
      'A practical, authenticated guide to refined Prophetic character in daily life: dining manners, greetings & permission, gatherings & speech, neighbors & hospitality, public roads & work excellence, home mercy, care for nature, and digital etiquette.',
    searchPlaceholder: 'Search Prophetic etiquette (dining, greetings, gatherings, neighbors, road, work, animals, phone...)',
    readFullChapter: 'Read Full Chapter',
    backToAdabList: 'Back to Prophetic Etiquette',
    backToTazkiyah: 'Back to Tazkiyah & Ethics',
    homeLabel: 'Home',
    prevChapter: 'Previous',
    nextChapter: 'Next',
    chaptersWord: 'verified chapters',
    layer1Title: 'Layer 1: Quranic & Authentic Sunnah Foundations',
    layer1Badge: 'Verified Primary Text',
    layer2Title: 'Layer 2: Practical Prophetic Etiquettes Step by Step',
    layer2Badge: 'Everyday Practice',
    layer3Title: 'Layer 3: Daily Summary & Character Reminders',
    layer3Badge: 'Living Character',
    goldenRuleLabel: 'Prophetic Golden Principle:',
    mistakesHeading: 'Common Habits to Avoid',
    referencesHeading: 'Authenticated Scholarly Sources',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    exportRowLabel: 'Export:',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote:
      'While listening, commentary plays in your language while Quranic verses recite automatically by Sheikh Muhammad Jibril.',
    noResults: 'No etiquette chapters match your search.',
    resetSearch: 'Show All Chapters',
    lastReadBadge: 'Last Read',
  },
  fr: {
    kicker: 'Al-Adab al-Mufrad · Riyad as-Salihin · Éthique Prophétique Quotidienne',
    heading: 'Encyclopédie de la Bienséance et de l’Éthique Prophétique',
    subheading:
      'Guide pratique vérifié du raffinement prophétique au quotidien : repas, salutations, assemblées, voisinage, route, travail, foyer, nature et éthique numérique.',
    searchPlaceholder: 'Rechercher une bienséance...',
    readFullChapter: 'Lire le chapitre',
    backToAdabList: 'Retour aux Bienséances',
    backToTazkiyah: 'Retour à Tazkiyah',
    homeLabel: 'Accueil',
    prevChapter: 'Précédent',
    nextChapter: 'Suivant',
    chaptersWord: 'chapitres vérifiés',
    layer1Title: '1. Fondements du Coran et de la Sunna authentique',
    layer1Badge: 'Texte vérifié',
    layer2Title: '2. Bienséances pratiques étape par étape',
    layer2Badge: 'Pratique quotidienne',
    layer3Title: '3. Synthèse et points d’attention',
    layer3Badge: 'Éthique vivante',
    goldenRuleLabel: 'Règle d’or prophétique :',
    mistakesHeading: 'Habitudes à éviter',
    referencesHeading: 'Sources reconnues',
    copyLabel: 'Copier',
    copiedLabel: 'Copié',
    exportRowLabel: 'Exporter :',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Narration fluide avec récitation coranique automatique par Cheikh Muhammad Jibril.',
    noResults: 'Aucun chapitre trouvé.',
    resetSearch: 'Tout afficher',
    lastReadBadge: 'Dernière lecture',
  },
  es: {
    kicker: 'Al-Adab al-Mufrad · Riyad as-Salihin · Etiqueta Profética Diaria',
    heading: 'Enciclopedia de Etiqueta y Ética Profética Cotidiana',
    subheading:
      'Guía práctica verificada del refinamiento profético diario: mesa, saludos, reuniones, vecindad, vía pública, excelencia laboral, hogar, naturaleza y etiqueta digital.',
    searchPlaceholder: 'Buscar capítulos de etiqueta...',
    readFullChapter: 'Leer capítulo completo',
    backToAdabList: 'Volver a Etiqueta Profética',
    backToTazkiyah: 'Volver a Tazkiyah',
    homeLabel: 'Inicio',
    prevChapter: 'Anterior',
    nextChapter: 'Siguiente',
    chaptersWord: 'capítulos verificados',
    layer1Title: '1. Fundamentos del Corán y la Sunna auténtica',
    layer1Badge: 'Texto verificado',
    layer2Title: '2. Modales proféticos paso a paso',
    layer2Badge: 'Práctica diaria',
    layer3Title: '3. Resumen diario y recordatorios',
    layer3Badge: 'Carácter vivo',
    goldenRuleLabel: 'Principio profético clave:',
    mistakesHeading: 'Hábitos comunes a evitar',
    referencesHeading: 'Fuentes verificadas',
    copyLabel: 'Copiar',
    copiedLabel: 'Copiado',
    exportRowLabel: 'Exportar:',
    exportImage: 'Imagen',
    exportPdf: 'PDF',
    openStudio: 'Estudio',
    jibrilAutoNote: 'Audio fluido con recitación coránica automática del Sheij Muhammad Jibril.',
    noResults: 'No se encontraron capítulos.',
    resetSearch: 'Mostrar todos',
    lastReadBadge: 'Última lectura',
  },
  de: {
    kicker: 'Al-Adab al-Mufrad · Riyad as-Salihin · Prophetische Alltagsetikette',
    heading: 'Enzyklopädie Prophetischer Etikette & Alltagsethik',
    subheading:
      'Verifizierter Praxisleitfaden für edle prophetische Manieren: Tischsitten, Grüße, Gespräche, Nachbarschaft, Straße, Arbeitsqualität, Familie, Natur und digitale Etikette.',
    searchPlaceholder: 'Etikette-Kapitel durchsuchen...',
    readFullChapter: 'Kapitel lesen',
    backToAdabList: 'Zurück zur Etikette',
    backToTazkiyah: 'Zurück zu Tazkiyah',
    homeLabel: 'Startseite',
    prevChapter: 'Zurück',
    nextChapter: 'Weiter',
    chaptersWord: 'verifizierte Kapitel',
    layer1Title: '1. Grundlagen aus Koran & authentischer Sunna',
    layer1Badge: 'Verifizierter Text',
    layer2Title: '2. Praktische Etikette Schritt für Schritt',
    layer2Badge: 'Alltagspraxis',
    layer3Title: '3. Zusammenfassung & wichtige Hinweise',
    layer3Badge: 'Gelebter Charakter',
    goldenRuleLabel: 'Prophetische Grundregel:',
    mistakesHeading: 'Gewohnheiten, die man meiden sollte',
    referencesHeading: 'Verifizierte Quellen',
    copyLabel: 'Kopieren',
    copiedLabel: 'Kopiert',
    exportRowLabel: 'Export:',
    exportImage: 'Bild',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Nahtlose Sprachausgabe mit automatischer Koranrezitation von Scheich Muhammad Jibril.',
    noResults: 'Keine passenden Kapitel gefunden.',
    resetSearch: 'Alle anzeigen',
    lastReadBadge: 'Zuletzt gelesen',
  },
  tr: {
    kicker: 'el-Edebü’l-Müfred · Riyâzü’s-Sâlihîn · Günlük Nebevî Adap',
    heading: 'Günlük Nebevî Adap ve Ahlak Ansiklopedisi',
    subheading:
      'Müslümanın gününde nebevî nezaket rehberi: sofra adabı, selam ve izin, meclis ve söz, komşuluk ve misafirperverlik, yol ve iş itkanı, aile, çevre ve dijital adap.',
    searchPlaceholder: 'Nebevî adap bölümlerinde ara...',
    readFullChapter: 'Bölümü Oku',
    backToAdabList: 'Nebevî Adap Listesi',
    backToTazkiyah: 'Tezkiyeye Dön',
    homeLabel: 'Ana Sayfa',
    prevChapter: 'Önceki',
    nextChapter: 'Sonraki',
    chaptersWord: 'kaynaklı bölüm',
    layer1Title: '1. Kur’an ve Sahih Sünnet Delilleri',
    layer1Badge: 'Kaynaklı Metin',
    layer2Title: '2. Adım Adım Günlük Nebevî Adap',
    layer2Badge: 'Pratik Uygulama',
    layer3Title: '3. Günlük Özet ve Hatırlatmalar',
    layer3Badge: 'Yaşayan Ahlak',
    goldenRuleLabel: 'Altın Nebevî İlke:',
    mistakesHeading: 'Kaçınılması Gereken Alışkanlıklar',
    referencesHeading: 'Kaynak Eserler',
    copyLabel: 'Kopyala',
    copiedLabel: 'Kopyalandı',
    exportRowLabel: 'Dışa Aktar:',
    exportImage: 'Görsel',
    exportPdf: 'PDF',
    openStudio: 'Stüdyo',
    jibrilAutoNote: 'Dinleme sırasında ayetler otomatik olarak Şeyh Muhammed Cibril sesiyle okunur.',
    noResults: 'Sonuç bulunamadı.',
    resetSearch: 'Tümünü Göster',
    lastReadBadge: 'Son Okunan',
  },
  id: {
    kicker: 'Al-Adab al-Mufrad · Riyadhus Shalihin · Adab Harian Nabi ﷺ',
    heading: 'Ensiklopedia Adab & Akhlak Nabawi Sehari-hari',
    subheading:
      'Panduan praktis adab mulia Nabi ﷺ dalam keseharian: adab makan, salam & izin, majelis & lisan, tetangga & tamu, jalan & kerja, keluarga, alam, serta etika digital.',
    searchPlaceholder: 'Cari bab adab nabawi...',
    readFullChapter: 'Baca Bab Lengkap',
    backToAdabList: 'Kembali ke Adab Nabawi',
    backToTazkiyah: 'Kembali ke Tazkiyah',
    homeLabel: 'Beranda',
    prevChapter: 'Sebelumnya',
    nextChapter: 'Berikutnya',
    chaptersWord: 'bab terverifikasi',
    layer1Title: '1. Landasan Al-Qur’an & Sunnah Shahih',
    layer1Badge: 'Teks Terverifikasi',
    layer2Title: '2. Adab Praktis Langkah demi Langkah',
    layer2Badge: 'Amalan Harian',
    layer3Title: '3. Ringkasan Harian & Pengingat',
    layer3Badge: 'Akhlak Nyata',
    goldenRuleLabel: 'Prinsip Emas Nabawi:',
    mistakesHeading: 'Kebiasaan yang Perlu Dihindari',
    referencesHeading: 'Referensi Utama',
    copyLabel: 'Salin',
    copiedLabel: 'Tersalin',
    exportRowLabel: 'Ekspor:',
    exportImage: 'Gambar',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Saat mendengarkan, ayat Al-Qur’an dilantunkan otomatis oleh Syaikh Muhammad Jibril.',
    noResults: 'Tidak ada bab yang cocok.',
    resetSearch: 'Tampilkan Semua',
    lastReadBadge: 'Terakhir Dibaca',
  },
  it: {
    kicker: 'Al-Adab al-Mufrad · Riyad as-Salihin · Etichetta Profetica Quotidiana',
    heading: 'Enciclopedia dell’Etichetta ed Etica Profetica Quotidiana',
    subheading:
      'Guida pratica verificata al garbo profetico quotidiano: tavola, saluti, incontri, vicinato, strada, eccellenza lavorativa, famiglia, natura ed etica digitale.',
    searchPlaceholder: 'Cerca capitoli di etichetta...',
    readFullChapter: 'Leggi capitolo',
    backToAdabList: 'Torna all’Etichetta Profetica',
    backToTazkiyah: 'Torna a Tazkiyah',
    homeLabel: 'Home',
    prevChapter: 'Precedente',
    nextChapter: 'Successivo',
    chaptersWord: 'capitoli verificati',
    layer1Title: '1. Fondamenti dal Corano e dalla Sunna autentica',
    layer1Badge: 'Testo verificato',
    layer2Title: '2. Buone maniere profetiche passo dopo passo',
    layer2Badge: 'Pratica quotidiana',
    layer3Title: '3. Sintesi quotidiana e promemoria',
    layer3Badge: 'Carattere vivo',
    goldenRuleLabel: 'Regola d’oro profetica:',
    mistakesHeading: 'Abitudini comuni da evitare',
    referencesHeading: 'Fonti verificate',
    copyLabel: 'Copia',
    copiedLabel: 'Copiato',
    exportRowLabel: 'Esporta:',
    exportImage: 'Immagine',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Narrazione fluida con recitazione coranica automatica dello Sceicco Muhammad Jibril.',
    noResults: 'Nessun capitolo trovato.',
    resetSearch: 'Mostra tutti',
    lastReadBadge: 'Ultima lettura',
  },
  nl: {
    kicker: 'Al-Adab al-Mufrad · Riyad as-Salihin · Dagelijkse Profetische Etiquette',
    heading: 'Encyclopedie van Profetische Etiquette & Dagelijkse Ethiek',
    subheading:
      'Praktische geverifieerde gids voor verfijnde profetische omgangsvormen: tafelmanieren, groeten, gesprekken, buren, openbare ruimte, vakmanschap, gezin, natuur en digitale etiquette.',
    searchPlaceholder: 'Zoek etiquette-hoofdstukken...',
    readFullChapter: 'Lees volledig hoofdstuk',
    backToAdabList: 'Terug naar Profetische Etiquette',
    backToTazkiyah: 'Terug naar Tazkiyah',
    homeLabel: 'Start',
    prevChapter: 'Vorige',
    nextChapter: 'Volgende',
    chaptersWord: 'geverifieerde hoofdstukken',
    layer1Title: '1. Fundamenten uit Koran & authentieke Soenna',
    layer1Badge: 'Geverifieerde tekst',
    layer2Title: '2. Praktische profetische etiquette stap voor stap',
    layer2Badge: 'Dagelijkse praktijk',
    layer3Title: '3. Dagelijkse samenvatting & aandachtspunten',
    layer3Badge: 'Levend karakter',
    goldenRuleLabel: 'Profetische gouden regel:',
    mistakesHeading: 'Gewoonten om te vermijden',
    referencesHeading: 'Geverifieerde bronnen',
    copyLabel: 'Kopiëren',
    copiedLabel: 'Gekopieerd',
    exportRowLabel: 'Exporteren:',
    exportImage: 'Afbeelding',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Vloeiende audio met automatische Koranrecitatie door Sjeik Muhammad Jibril.',
    noResults: 'Geen hoofdstukken gevonden.',
    resetSearch: 'Toon alles',
    lastReadBadge: 'Laatst gelezen',
  },
};

export const PROPHETIC_ADAB_CHAPTERS: PropheticAdabChapter[] = [
  // =========================================================================
  // 1. DINING & DRINKING ETIQUETTE
  // =========================================================================
  {
    id: 'adab-food-drink',
    order: 1,
    group: 'home_table',
    title: {
      ar: 'آداب الطعام والشراب والمائدة النبوية',
      en: 'Prophetic Etiquette of Dining, Drinking & the Table',
      fr: 'Bienséance prophétique de la table, du repas et de la boisson',
      es: 'Etiqueta profética al comer, beber y compartir la mesa',
      de: 'Prophetische Tisch-, Ess- und Trinketikette',
      tr: 'Nebevî Yeme, İçme ve Sofra Adabı',
      id: 'Adab Makan, Minum & Jamuan Menurut Nabi ﷺ',
      it: 'Etichetta profetica del mangiare, bere e della tavola',
      nl: 'Profetische etiquette van eten, drinken en de tafel',
    },
    subtitleAr: 'كيف تتحوّل مائدة المسلم اليومية إلى عبادة وشكر وبركة وذوقٍ راقٍ بعيداً عن الإسراف.',
    subtitleEn: 'Turning every daily meal into gratitude, blessing, grace, and mindful moderation.',
    summaryByLocale: {
      ar: 'التسمية والأكل باليمين ومما يليك، عدم عيب الطعام، الشرب على ثلاث دفعات، وحفظ النعمة.',
      en: 'Saying Bismillah, eating with the right hand from what is nearest, never criticizing food, moderate portions, and gratitude.',
      fr: 'Dire Bismillah, manger de la main droite, ne jamais critiquer un plat, boire posément et éviter le gaspillage.',
      es: 'Decir Bismillah, comer con la mano derecha, nunca criticar la comida, beber con calma y evitar el desperdicio.',
      de: 'Bismillah sprechen, mit der rechten Hand essen, Speisen nie tadeln, ruhig trinken und Verschwendung meiden.',
      tr: 'Besmele çekmek, sağ elle önünden yemek, yemeği kusurlamamak, israftan kaçınmak ve şükretmek.',
      id: 'Membaca Bismillah, makan dengan tangan kanan, tidak mencela makanan, minum tenang, dan tidak mubazir.',
      it: 'Dire Bismillah, mangiare con la mano destra, non criticare il cibo, bere con calma ed evitare gli sprechi.',
      nl: 'Bismillah zeggen, met de rechterhand eten, voedsel nooit afkraken, rustig drinken en verspilling vermijden.',
    },
    quranEvidence: {
      surah: 7,
      ayah: 31,
      surahNameAr: 'سورة الأعراف',
      surahNameEn: 'Surah Al-A’raf',
      arabicText: 'وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ',
      translationEn: 'And eat and drink, but be not excessive. Indeed, He likes not those who commit excess.',
    },
    hadithEvidences: [
      {
        arabicText: '«يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ».',
        translationEn: '“Young boy, mention the Name of Allah, eat with your right hand, and eat from what is directly in front of you.”',
        narratorAr: 'عن عمر بن أبي سلمة رضي الله عنهما',
        narratorEn: 'Narrated by Umar ibn Abi Salamah',
        sourceAr: 'متفق عليه — صحيح البخاري (٥٣٧٦) وصحيح مسلم (٢٠٢٢)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#5376) & Sahih Muslim (#2022)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
      {
        arabicText: '«مَا عَابَ النَّبِيُّ ﷺ طَعَامًا قَطُّ، إِنِ اشْتَهَاهُ أَكَلَهُ، وَإِنْ كَرِهَهُ تَرَكَهُ».',
        translationEn: '“The Prophet ﷺ never once criticized any food: if he liked it he ate it, and if he did not desire it he simply left it.”',
        narratorAr: 'عن أبي هريرة رضي الله عنه',
        narratorEn: 'Narrated by Abu Hurayrah',
        sourceAr: 'متفق عليه — صحيح البخاري (٥٤٠٩) وصحيح مسلم (٢٠٦٤)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#5409) & Sahih Muslim (#2064)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
    ],
    goldenRuleAr: 'الطعام نعمةٌ تُستقبل بـ«بسم الله»، وتُؤكل بالاعتدال والأدب، وتُختم بـ«الحمد لله» وشكر من أعدّها.',
    goldenRuleEn: 'Every meal begins with Bismillah, is enjoyed with grace and moderation, and concludes with gratitude to Allah and those who prepared it.',
    etiquettes: [
      {
        titleAr: '١. غسل اليدين والتسمية في أول الطعام',
        titleEn: '1. Washing Hands & Saying Bismillah',
        detailAr: 'يُستحب غسل اليدين قبل الطعام وبعده للنظافة، وقول «بسم الله»؛ فإن نسي وتذكر في أثنائه قال: «بسم الله في أوله وآخره» لتنزل البركة في الطعام.',
        detailEn: 'Wash hands before and after eating and begin with “Bismillah”; if forgotten midway, say “Bismillah fi awwalihi wa akhirihi.”',
      },
      {
        titleAr: '٢. الأكل باليمين ومما يليك والاجتماع على المائدة',
        titleEn: '2. Right Hand, Nearest Portion & Eating Together',
        detailAr: 'الأكل باليد اليمنى ومن الجانب الأقرب إليك في الطبق المشترك يجمع بين النظافة والذوق؛ كما أن اجتماع الأسرة على مائدة واحدة يجلب البركة والألفة.',
        detailEn: 'Eat with the right hand from the closest edge of a shared platter, and gather as a family—for Prophetic blessing descends upon shared meals.',
      },
      {
        titleAr: '٣. عدم عيب الطعام وتقدير جهد من طبخه',
        titleEn: '3. Never Criticize Food & Thank the Cook',
        detailAr: 'من أرقى الذوق النبوي ألا يُنتقد الطعام على المائدة؛ فمن اشتهى شيئاً أكله وشكر صانعه، ومن لم يشتهِ تركه بلطف دون تجريح لمشاعر الأم أو الزوجة أو المضيف.',
        detailEn: 'Never belittle a dish—if you enjoy it, praise it and thank whoever cooked it; if not, quietly eat something else without hurting anyone’s feelings.',
      },
      {
        titleAr: '٤. آداب الشرب وعدم النفخ في الإناء',
        titleEn: '4. Calm Drinking Without Breathing Into the Cup',
        detailAr: 'يُسنّ الشرب جالساً على ثلاث دفعات مع إبعاد الإناء عند التنفس، وعدم النفخ في الطعام أو الشراب الساخن بل يُنتظر حتى يبرد قليلاً.',
        detailEn: 'Sit when drinking, take three calm sips breathing away from the cup, and let hot drinks cool naturally instead of blowing into them.',
      },
      {
        titleAr: '٥. الاعتدال في الشبع وحفظ بقايا الطعام من الإسراف',
        titleEn: '5. Moderation & Zero Food Waste',
        detailAr: 'يضع المسلم في طبقه على قدر حاجته، عملاً بقاعدة «ثلث لطعامه وثلث لشرابه وثلث لنفسه»، ويحفظ الفائض الصالح للوجبة التالية أو يُطعمه لمحتاج.',
        detailEn: 'Serve modest portions following the Prophetic one-third balance, and preserve clean leftovers for later or share them rather than throwing food away.',
      },
    ],
    everydaySummaryAr:
      'أدب المائدة النبوية يربي في البيت شكر النعمة والنظام والذوق، ويعلّم الأبناء منذ الصغر احترام الطعام والامتنان لوالديهم ولله المنعم.',
    everydaySummaryEn:
      'Prophetic table manners nurture gratitude, health, elegance, and deep appreciation for family effort from childhood.',
    mistakesToAvoidAr: [
      'ملء الأطباق بكميات زائدة في الولائم والمطاعم ثم إلقاء نصفها في القمامة.',
      'انتقاد الطعام بصوت عالٍ أو إظهار التذمر أمام من تعب في إعداده.',
      'الانشغال بالهاتف أثناء الطعام وحرمان الأسرة من دفء الحديث على المائدة.',
    ],
    mistakesToAvoidEn: [
      'Overloading plates at buffets or gatherings and discarding leftover food.',
      'Complaining about seasoning or taste in front of the person who cooked.',
      'Scrolling on phones at the dinner table instead of sharing warm family presence.',
    ],
    references: [
      {
        bookAr: 'رياض الصالحين — كتاب آداب الطعام',
        bookEn: 'Riyad as-Salihin — Book of Dining Etiquette',
        authorAr: 'الإمام يحيى بن شرف النووي',
        authorEn: 'Imam Yahya ibn Sharaf al-Nawawi',
      },
      {
        bookAr: 'صحيح البخاري — كتاب الأطعمة والأشربة',
        bookEn: 'Sahih al-Bukhari — Books of Food & Drinks',
        authorAr: 'الإمام محمد بن إسماعيل البخاري',
        authorEn: 'Imam al-Bukhari',
      },
    ],
    studioQuoteAr: '«مَا عَابَ النَّبِيُّ ﷺ طَعَامًا قَطُّ، إِنِ اشْتَهَاهُ أَكَلَهُ، وَإِنْ كَرِهَهُ تَرَكَهُ» — متفق عليه',
    studioQuoteEn: '“The Prophet ﷺ never criticized any food: if he desired it he ate it, and if not he simply left it.” — Agreed Upon',
    keywords: ['آداب الطعام', 'آداب الشراب', 'المائدة', 'التسمية', 'عيب الطعام', 'الإسراف', 'eating etiquette', 'dining'],
  },

  // =========================================================================
  // 2. GREETING, SEEKING PERMISSION & VISITING HOMES
  // =========================================================================
  {
    id: 'adab-greeting-permission',
    order: 2,
    group: 'home_table',
    title: {
      ar: 'آداب السلام والاستئذان وزيارة البيوت',
      en: 'Etiquette of Greeting, Seeking Permission & Visiting Homes',
      fr: 'Bienséance du salut, de la permission et des visites',
      es: 'Etiqueta del saludo, pedir permiso y visitar hogares',
      de: 'Etikette des Grußes, der Erlaubnis und der Hausbesuche',
      tr: 'Selamlaşma, İzin İsteme ve Ev Ziyareti Adabı',
      id: 'Adab Salam, Meminta Izin & Bertamu ke Rumah',
      it: 'Etichetta del saluto, del permesso e delle visite in casa',
      nl: 'Etiquette van groeten, toestemming vragen en huisbezoek',
    },
    subtitleAr: 'حماية خصوصية البيوت وإشاعة السلام والمودة عند اللقاء والدخول والزيارة.',
    subtitleEn: 'Protecting home privacy and spreading peace whenever meeting, entering, or visiting.',
    summaryByLocale: {
      ar: 'إفشاء السلام وردّه بأحسن منه، الاستئذان ثلاثاً، التعريف بالاسم، وغضّ البصر عند الأبواب.',
      en: 'Spreading Salam, knocking up to three times, stating your name clearly, standing aside from the doorway, and respecting timing.',
      fr: 'Répandre le Salam, demander permission trois fois, dire son nom et respecter l’intimité des foyers.',
      es: 'Difundir el Salam, pedir permiso hasta tres veces, decir el nombre y respetar la privacidad del hogar.',
      de: 'Salam verbreiten, dreimal um Erlaubnis bitten, den Namen nennen und Privatsphäre achten.',
      tr: 'Selamı yaymak, üç kez izin istemek, adını söylemek ve hane mahremiyetini korumak.',
      id: 'Menebarkan salam, meminta izin tiga kali, menyebut nama dengan jelas, dan menjaga privasi rumah.',
      it: 'Diffondere il Salam, chiedere permesso tre volte, dire il proprio nome e rispettare la privacy domestica.',
      nl: 'Salam verspreiden, driemaal toestemming vragen, je naam noemen en privacy van huizen respecteren.',
    },
    quranEvidence: {
      surah: 24,
      ayah: 27,
      endAyah: 28,
      surahNameAr: 'سورة النور',
      surahNameEn: 'Surah An-Nur',
      arabicText:
        'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَدْخُلُوا بُيُوتًا غَيْرَ بُيُوتِكُمْ حَتَّىٰ تَسْتَأْنِسُوا وَتُسَلِّمُوا عَلَىٰ أَهْلِهَا ۚ ذَٰلِكُمْ خَيْرٌ لَّكُمْ لَعَلَّكُمْ تَذَكَّرُونَ',
      translationEn:
        'O you who believe, do not enter houses other than your own houses until you ascertain welcome and greet their inhabitants.',
    },
    hadithEvidences: [
      {
        arabicText: '«أَفْشُوا السَّلَامَ، وَأَطْعِمُوا الطَّعَامَ، وَصِلُوا الْأَرْحَامَ، وَصَلُّوا بِاللَّيْلِ وَالنَّاسُ نِيَامٌ، تَدْخُلُوا الْجَنَّةَ بِسَلَامٍ».',
        translationEn: '“Spread greetings of peace, feed others, uphold ties of kinship, and pray at night while people sleep—you will enter Paradise in peace.”',
        narratorAr: 'عن عبد الله بن سلام رضي الله عنه',
        narratorEn: 'Narrated by Abdullah ibn Salam',
        sourceAr: 'سنن الترمذي (٢٤٨٥) وسنن ابن ماجه (٣٢٥١)',
        sourceEn: 'Jami’ at-Tirmidhi (#2485) & Sunan Ibn Majah (#3251)',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Authentic (Sahih)',
      },
      {
        arabicText: '«الِاسْتِئْذَانُ ثَلَاثٌ، فَإِنْ أُذِنَ لَكَ وَإِلَّا فَارْجِعْ».',
        translationEn: '“Seeking permission is three times; if permission is granted, enter—otherwise return graciously.”',
        narratorAr: 'عن أبي موسى الأشعري رضي الله عنه',
        narratorEn: 'Narrated by Abu Musa al-Ash’ari',
        sourceAr: 'متفق عليه — صحيح البخاري (٦٢٤٥) وصحيح مسلم (٢١٥٣)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#6245) & Sahih Muslim (#2153)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
    ],
    goldenRuleAr: 'خصوصية البيوت أمانة مقدسة؛ فلا يُفاجأ أهل بيت بدخول ولا يُغضب الزائر إذا اعتذر المضيف لظرف.',
    goldenRuleEn: 'The privacy of every home is sacred: never arrive unannounced, and accept an apology gracefully if hosts are busy.',
    etiquettes: [
      {
        titleAr: '١. البدء بالسلام والبشاشة على من تعرف ومن لا تعرف',
        titleEn: '1. Greeting Warmly Those You Know & Strangers Alike',
        detailAr: 'إلقاء تحية «السلام عليكم ورحمة الله وبركاته» بوجه بشوش ينزع التوجس ويزرع الأمان، وردّ السلام بأحسن منه واجب وأدب قرآني رفيع.',
        detailEn: 'Offering “As-Salamu Alaykum” with a sincere smile builds trust and warmth; returning a greeting equally or better is a Quranic command.',
      },
      {
        titleAr: '٢. التنسيق المسبق للزيارة والاستئذان ثلاثاً برفق',
        titleEn: '2. Scheduling Visits & Knocking Up to Three Times',
        detailAr: 'في عصر الهواتف يُستحب الاستئذان برسالة أو اتصال قبل الزيارة، وعند الباب يُقرع الجرس ثلاث مرات بفاصل هادئ؛ فإن لم يُجب أحد رجع الزائر بنفس راضية دون عتب.',
        detailEn: 'Message ahead before visiting; at the door, ring calmly up to three times with pauses, and leave cheerfully without resentment if there is no answer.',
      },
      {
        titleAr: '٣. التعريف الواضح بالاسم عند السؤال «من؟»',
        titleEn: '3. State Your Name Clearly When Asked “Who Is It?”',
        detailAr: 'كره النبي ﷺ أن يجيب الطارق بكلمة «أنا» لأنها لا تُعرّف بصاحبها، والسنّة أن يذكر اسمه بوضوح مثل «أنا فلان».',
        detailEn: 'The Prophet ﷺ disliked answering “Me!” because it reveals nothing; always state your name clearly.',
      },
      {
        titleAr: '٤. الوقوف بجانب الباب لا قُبالته وغضّ البصر',
        titleEn: '4. Stand Beside the Doorway, Not Facing Straight In',
        detailAr: 'من رقي الأدب النبوي أن يقف المستأذن عن يمين الباب أو يساره حتى إذا فُتح الباب لا يقع بصره مباشرةً على داخل البيت.',
        detailEn: 'Stand slightly to the right or left of the doorway so your gaze does not intrude into the family space when the door opens.',
      },
      {
        titleAr: '٥. الاستئذان حتى داخل البيت على الوالدين والأهل',
        titleEn: '5. Knocking on Family Doors Inside Your Own Home',
        detailAr: 'قرّر القرآن في سورة النور أدب الاستئذان على غرف الوالدين والأبناء البالغين حفاظاً على الحياء والسكينة والاحترام المتبادل داخل الأسرة.',
        detailEn: 'Surah An-Nur teaches knocking before entering parents’ or older children’s rooms to cultivate dignity and mutual respect at home.',
      },
    ],
    everydaySummaryAr:
      'الاستئذان وإفشاء السلام يصنعان مجتمعاً آمناً متآلفاً تُحفظ فيه عورات البيوت وتدوم فيه المحبة بين الأقارب والجيران.',
    everydaySummaryEn:
      'Warm greetings and thoughtful permission protect every home’s comfort and keep friendships enduring.',
    mistakesToAvoidAr: [
      'الزيارات المفاجئة في أوقات الراحة أو الظهيرة أو ساعات الليل المتأخرة دون اتفاق.',
      'الإلحاح المتواصل على جرس الباب أو الغضب إذا اعتذر صاحب البيت لانشغاله.',
      'إطالة النظر إلى تفاصيل أثاث البيت أو غرفه المفتوحة عند الدخول.',
    ],
    mistakesToAvoidEn: [
      'Dropping by unannounced during rest hours or late at night.',
      'Ringing the bell repeatedly or taking offense when someone cannot host.',
      'Scanning private rooms or family belongings when entering someone’s home.',
    ],
    references: [
      {
        bookAr: 'الأدب المفرد — باب السلام والاستئذان',
        bookEn: 'Al-Adab al-Mufrad — Chapters on Greeting & Permission',
        authorAr: 'الإمام محمد بن إسماعيل البخاري',
        authorEn: 'Imam al-Bukhari',
      },
    ],
    studioQuoteAr: '«الِاسْتِئْذَانُ ثَلَاثٌ، فَإِنْ أُذِنَ لَكَ وَإِلَّا فَارْجِعْ» — متفق عليه',
    studioQuoteEn: '“Seeking permission is three times; if welcomed, enter—otherwise return graciously.” — Agreed Upon',
    keywords: ['آداب السلام', 'الاستئذان', 'زيارة البيوت', 'إفشاء السلام', 'طرق الباب', 'greeting', 'permission', 'visiting'],
  },

  // =========================================================================
  // 3. GATHERINGS, SPEECH, LISTENING & GUARDING THE TONGUE
  // =========================================================================
  {
    id: 'adab-gatherings-speech',
    order: 3,
    group: 'social_speech',
    title: {
      ar: 'آداب المجالس والحديث وحفظ اللسان والإنصات',
      en: 'Etiquette of Gatherings, Noble Speech & Attentive Listening',
      fr: 'Bienséance des assemblées, de la parole et de l’écoute',
      es: 'Etiqueta de reuniones, buena palabra y escucha atenta',
      de: 'Etikette in Versammlungen, edler Rede & Zuhören',
      tr: 'Meclis, Konuşma, Dinleme ve Dili Koruma Adabı',
      id: 'Adab Majelis, Berbicara, Mendengar & Menjaga Lisan',
      it: 'Etichetta degli incontri, del parlare e dell’ascolto',
      nl: 'Etiquette van bijeenkomsten, spreken en luisteren',
    },
    subtitleAr: 'كيف تكون مجالسك عامرة بالوقار والأمان والإنصات وطيب الكلام، وخالية من الغيبة والجدال.',
    subtitleEn: 'Making every conversation dignified, attentive, trustworthy, and free from backbiting or argumentativeness.',
    summaryByLocale: {
      ar: 'التفسّح في المجالس، أدب الإنصات، تحريم التناجي، حفظ أسرار المجالس، وكفارة المجلس.',
      en: 'Making room for newcomers, attentive listening, avoiding secretive whispering, protecting meeting trusts, and closing with Du’a Kaffarat al-Majlis.',
      fr: 'Faire place aux nouveaux venus, écouter avec respect, éviter les chuchotements et garder les confidences.',
      es: 'Hacer espacio a otros, escuchar atentamente, evitar susurros excluyentes y cuidar la confidencialidad.',
      de: 'Platz machen, aufmerksam zuhören, ausgrenzendes Flüstern meiden und Vertraulichkeit wahren.',
      tr: 'Mecliste yer açmak, dikkatle dinlemek, gizli fısıldaşmadan kaçınmak ve meclis emanetini korumak.',
      id: 'Melapangkan majelis, menyimak pembicara, menghindari bisik-bisik, menjaga rahasia, dan doa kafaratul majelis.',
      it: 'Fare spazio agli ospiti, ascoltare con rispetto, evitare sussurri esclusivi e custodire le confidenze.',
      nl: 'Ruimte maken, aandachtig luisteren, buitensluitend fluisteren vermijden en vertrouwelijkheid bewaren.',
    },
    quranEvidence: {
      surah: 58,
      ayah: 11,
      surahNameAr: 'سورة المجادلة',
      surahNameEn: 'Surah Al-Mujadila',
      arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قِيلَ لَكُمْ تَفَسَّحُوا فِي الْمَجَالِسِ فَافْسَحُوا يَفْسَحِ اللَّهُ لَكُمْ',
      translationEn: 'O you who believe, when you are told to make room in gatherings, then make room; Allah will make room for you.',
    },
    hadithEvidences: [
      {
        arabicText: '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ».',
        translationEn: '“Whoever believes in Allah and the Last Day should speak goodness or remain silent.”',
        narratorAr: 'عن أبي هريرة رضي الله عنه',
        narratorEn: 'Narrated by Abu Hurayrah',
        sourceAr: 'متفق عليه — صحيح البخاري (٦٠١٨) وصحيح مسلم (٤٧)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#6018) & Sahih Muslim (#47)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
      {
        arabicText: '«إِذَا كُنْتُمْ ثَلَاثَةً فَلَا يَتَنَاجَى اثْنَانِ دُونَ الْآخَرِ، حَتَّى تَخْتَلِطُوا بِالنَّاسِ، مِنْ أَجْلِ أَنَّ ذَلِكَ يُحْزِنُهُ».',
        translationEn: '“When three of you are together, two must not converse privately excluding the third, because that grieves him.”',
        narratorAr: 'عن عبد الله بن مسعود رضي الله عنه',
        narratorEn: 'Narrated by Abdullah ibn Mas’ud',
        sourceAr: 'متفق عليه — صحيح البخاري (٦٢٩٠) وصحيح مسلم (٢١٨٤)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#6290) & Sahih Muslim (#2184)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
    ],
    goldenRuleAr: 'المجالس بالأمانة؛ وحسن الاستماع والترفع عن الجدل والغيبة علامة كمال العقل والدين.',
    goldenRuleEn: 'Gatherings are held in trust; attentive listening and refraining from sarcasm, argument, and backbiting mark true nobility.',
    etiquettes: [
      {
        titleAr: '١. التفسّح للداخل والجلوس حيث ينتهي المجلس',
        titleEn: '1. Making Room & Sitting Where Space Opens',
        detailAr: 'لا يُقيم المسلم أحداً من مقعده ليجلس مكانه، بل يجلس حيث يتسع المكان، ويُفسح الحاضرون للضيف القادم بترحاب ولطف.',
        detailEn: 'Never ask someone to give up their seat; sit where room is available, and graciously shift to welcome newcomers.',
      },
      {
        titleAr: '٢. حُسن الإنصات وعدم مقاطعة المتحدث',
        titleEn: '2. Attentive Listening Without Interrupting',
        detailAr: 'كان النبي ﷺ إذا حدثه أحد أقبل عليه بوجهه كله ولم يقاطعه حتى يفرغ؛ فالإنصات الصادق من أعظم أشكال احترام الإنسان.',
        detailEn: 'The Prophet ﷺ turned his entire body toward whoever spoke to him and never cut them off—a timeless mark of dignity.',
      },
      {
        titleAr: '٣. تجنب التناجي والحديث بلغة لا يفهمها الثالث',
        titleEn: '3. Never Whisper or Exclude Anyone Present',
        detailAr: 'من مراعاة المشاعر الدقيقة ألا يتهامس اثنان دون ثالث معهما، ومثله التحدث بلغة لا يفهمها الحاضر الثالث حتى لا يظن به سوءاً أو يشعر بالعزلة.',
        detailEn: 'Avoid whispering—or switching to a language another person present cannot understand—so no one feels excluded or uneasy.',
      },
      {
        titleAr: '٤. صيانة أسرار المجالس وترك الغيبة والجدال العقيم',
        titleEn: '4. Guarding Confidences & Leaving Backbiting',
        detailAr: 'إذا التفت المتحدث يميناً وشمالاً أو ائتمنك على كلام خاص فهي أمانة يحرم نقلها؛ كما وعد النبي ﷺ ببيت في ربض الجنة لمن ترك المراء (الجدال العقيم) ولو كان محقاً.',
        detailEn: 'Private words shared in trust must never be leaked, and stepping away from fruitless arguments even when right earns a home in Paradise.',
      },
      {
        titleAr: '٥. ختام الجلسة بدعاء كفارة المجلس',
        titleEn: '5. Closing With Du’a Kaffarat al-Majlis',
        detailAr: 'يُسنّ قبل القيام من أي جلسة قول: «سبحانك اللهم وبحمدك، أشهد أن لا إله إلا أنت، أستغفرك وأتوب إليك» لتُمحى هفوات الكلام.',
        detailEn: 'Conclude gatherings with “Subhanaka Allahumma wa bihamdika, ashhadu an la ilaha illa Anta, astaghfiruka wa atubu ilayk.”',
      },
    ],
    everydaySummaryAr:
      'الكلمة الطيبة والمجلس النظيف من الغيبة والتجريح يرفعان قدر صاحبهما في قلوب الناس ويحفظان حسناته يوم القيامة.',
    everydaySummaryEn:
      'Kind speech and clean gatherings elevate your dignity among people and protect your good deeds.',
    mistakesToAvoidAr: [
      'مقاطعة الآخرين باستمرار أو رفع الصوت في النقاش لإثبات الغلبة.',
      'تحويل الجلسات العائلية أو جلسات الأصدقاء إلى ساحة للغيبة والسخرية من الغائبين.',
      'نقل أسرار المجالس أو تسجيل كلام الأصدقاء دون علمهم.',
    ],
    mistakesToAvoidEn: [
      'Constantly interrupting others or raising your voice to “win” a debate.',
      'Turning family or friendly gatherings into gossip about absent people.',
      'Sharing private conversations or recording friends without their consent.',
    ],
    references: [
      {
        bookAr: 'رياض الصالحين — كتاب الأمور المنهي عنها وآداب المجالس',
        bookEn: 'Riyad as-Salihin — Etiquette of Gatherings & Speech',
        authorAr: 'الإمام النووي',
        authorEn: 'Imam al-Nawawi',
      },
    ],
    studioQuoteAr: '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ» — متفق عليه',
    studioQuoteEn: '“Whoever believes in Allah and the Last Day should speak goodness or remain silent.” — Agreed Upon',
    keywords: ['آداب المجالس', 'الحديث', 'الإنصات', 'حفظ اللسان', 'التناجي', 'كفارة المجلس', 'gatherings', 'speech', 'listening'],
  },

  // =========================================================================
  // 4. NEIGHBORS & HOSPITALITY
  // =========================================================================
  {
    id: 'adab-neighbors-hospitality',
    order: 4,
    group: 'social_speech',
    title: {
      ar: 'آداب الجوار وإكرام الضيف وحسن العشرة',
      en: 'Rights of Neighbors & Prophetic Hospitality',
      fr: 'Droits du voisinage et hospitalité prophétique',
      es: 'Derechos de los vecinos y hospitalidad profética',
      de: 'Rechte der Nachbarn & prophetische Gastfreundschaft',
      tr: 'Komşuluk Hakları ve Misafirperverlik Adabı',
      id: 'Adab Bertetangga & Memuliakan Tamu',
      it: 'Diritti del vicinato e ospitalità profetica',
      nl: 'Rechten van buren en profetische gastvrijheid',
    },
    subtitleAr: 'الإحسان إلى الجار وكفّ الأذى عنه، وبشاشة الضيافة النبوية دون تكلّف، وأدب الضيف مع مضيفه.',
    subtitleEn: 'Honoring neighbors without harm, welcoming guests warmly without pretension, and courteous guest manners.',
    summaryByLocale: {
      ar: 'وصية جبريل بالجار، كفّ الأذى والضوضاء، تبادل الهدايا، إكرام الضيف ثلاثاً، وأدب الضيف.',
      en: 'Jibril’s emphatic counsel on neighbors, preventing noise or harm, sharing meals, welcoming guests graciously, and being a considerate guest.',
      fr: 'Bienveillance envers les voisins, respect du calme, partage de plats et hospitalité sincère sans ostentation.',
      es: 'Bondad con los vecinos, evitar molestias, compartir comida y hospitalidad cálida sin ostentación.',
      de: 'Güte gegenüber Nachbarn, Ruhe wahren, Essen teilen und herzliche Gastfreundschaft ohne Übertreibung.',
      tr: 'Komşuya ikram, eziyetten kaçınma, misafire güler yüz ve misafirlikte nezaket.',
      id: 'Berbuat baik pada tetangga, menjaga ketenangan, berbagi hidangan, dan memuliakan tamu dengan tulus.',
      it: 'Benevolenza verso i vicini, rispetto della quiete, condivisione e ospitalità sincera.',
      nl: 'Goedheid jegens buren, overlast voorkomen, eten delen en oprechte gastvrijheid.',
    },
    quranEvidence: {
      surah: 4,
      ayah: 36,
      surahNameAr: 'سورة النساء',
      surahNameEn: 'Surah An-Nisa',
      arabicText: 'وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ',
      translationEn: 'And do good to parents, relatives, orphans, the needy, the near neighbor, and the neighbor farther away.',
    },
    hadithEvidences: [
      {
        arabicText: '«مَا زَالَ يُوصِينِي جِبْرِيلُ بِالْجَارِ، حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ».',
        translationEn: '“Jibril kept advising me so much about treating the neighbor well that I thought he would grant him a share of inheritance.”',
        narratorAr: 'عن عائشة وابن عمر رضي الله عنهم',
        narratorEn: 'Narrated by Aishah & Ibn Umar',
        sourceAr: 'متفق عليه — صحيح البخاري (٦٠١٤) وصحيح مسلم (٢٦٢٤)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#6014) & Sahih Muslim (#2624)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
      {
        arabicText: '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ».',
        translationEn: '“Whoever believes in Allah and the Last Day should honor his neighbor, and whoever believes in Allah and the Last Day should honor his guest.”',
        narratorAr: 'عن أبي هريرة رضي الله عنه',
        narratorEn: 'Narrated by Abu Hurayrah',
        sourceAr: 'متفق عليه — صحيح البخاري (٦٠١٨) وصحيح مسلم (٤٧)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#6018) & Sahih Muslim (#47)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
    ],
    goldenRuleAr: 'الإيمان الصادق يظهر أولاً على باب بيتك: أمانٌ لجيرانك، وسماحةٌ لضيفك، وخلوٌ من الإيذاء والتكلّف.',
    goldenRuleEn: 'True faith begins at your doorstep: complete safety and warmth for your neighbors and unpretentious generosity for your guests.',
    etiquettes: [
      {
        titleAr: '١. كفّ الأذى عن الجار في الصوت والموقف والنظافة',
        titleEn: '1. Zero Harm in Noise, Parking & Shared Spaces',
        detailAr: 'أدنى حق الجار أن يأمن شرك: فلا إزعاج بأصوات مرتفعة ليلاً، ولا تضييق في مواقف السيارات أو سلالم العمارة، ولا رمي نفايات أمام بابه.',
        detailEn: 'The minimum right of a neighbor is complete safety from harm—no late-night noise, blocked driveways, or mess in shared hallways.',
      },
      {
        titleAr: '٢. الإهداء وتفقّد أحوال الجيران (مسلمين وغير مسلمين)',
        titleEn: '2. Sharing Food & Checking on Neighbors of All Faiths',
        detailAr: 'أوصى النبي ﷺ أبا ذر: «إذا طبخت مرقةً فأكثر ماءها وتعاهد جيرانك»، ويشمل الإحسان والتهنئة والمواساة كل جار قريب أو بعيد.',
        detailEn: 'The Prophet ﷺ advised Abu Dharr to share warm meals with neighbors—including checking on elderly neighbors and showing kindness to neighbors of every background.',
      },
      {
        titleAr: '٣. الترحيب بالضيف وبشاشة الوجه قبل الطعام',
        titleEn: '3. Warm Welcome & Ease Before Lavishness',
        detailAr: 'إكرام الضيف يبدأ بطلاقة الوجه وحسن الاستقبال وتقديم المتيسّر من الطعام دون تكلّف يرهق المضيف أو يحرج الضيف.',
        detailEn: 'True hospitality starts with a joyful face and comfortable welcome, offering wholesome food without stressful extravagance.',
      },
      {
        titleAr: '٤. أدب الضيف: التخفيف والدعاء لصاحب البيت',
        titleEn: '4. Guest Etiquette: Being Light & Praying for the Host',
        detailAr: 'لا يُطيل الضيف المكث حتى يُحرج مضيفه، ويدعو له بعد الطعام بالدعاء النبوي: «اللهم بارك لهم فيما رزقتهم، واغفر لهم وارحمهم».',
        detailEn: 'Be mindful of your host’s schedule and offer the Prophetic prayer after dining: “O Allah, bless what You provided them, forgive them, and show them mercy.”',
      },
    ],
    everydaySummaryAr:
      'حيٌّ يراعي فيه الجيران بعضهم وتُكرم فيه الضيوف بيسرٍ ومحبة هو مجتمع تسكنه البركة والأمان النفسي.',
    everydaySummaryEn:
      'A neighborhood built on mutual consideration and warm hospitality radiates serenity and blessing.',
    mistakesToAvoidAr: [
      'إيذاء الجيران بالضوضاء المستمرة أو إهمال نظافة المداخل المشتركة.',
      'الإسراف والمباهاة في الولائم للضيوف مما يرهق ميزانية الأسرة ويحرم المضيف من روح الكرم.',
      'زيارة المضيف لساعات طويلة في أوقات متأخرة دون مراعاة عمله وأبنائه.',
    ],
    mistakesToAvoidEn: [
      'Disturbing neighbors with loud noise or neglecting shared building cleanliness.',
      'Overspending on showy banquets that strain family finances.',
      'Overstaying late into the night regardless of the host’s family or work schedule.',
    ],
    references: [
      {
        bookAr: 'الأدب المفرد — باب حق الجار وباب إكرام الضيف',
        bookEn: 'Al-Adab al-Mufrad — Chapters on Neighbors & Guests',
        authorAr: 'الإمام البخاري',
        authorEn: 'Imam al-Bukhari',
      },
    ],
    studioQuoteAr: '«مَا زَالَ يُوصِينِي جِبْرِيلُ بِالْجَارِ، حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ» — متفق عليه',
    studioQuoteEn: '“Jibril kept advising me about honoring the neighbor until I thought he would make him an heir.” — Agreed Upon',
    keywords: ['آداب الجوار', 'حقوق الجار', 'إكرام الضيف', 'الضيافة', 'الجيران', 'neighbors', 'hospitality', 'guest'],
  },

  // =========================================================================
  // 5. PUBLIC ROADS, DRIVING & SHARED SPACES
  // =========================================================================
  {
    id: 'adab-road-public-space',
    order: 5,
    group: 'public_work',
    title: {
      ar: 'آداب الطريق والقيادة واحترام الأماكن العامة',
      en: 'Etiquette of the Road, Driving & Public Spaces',
      fr: 'Bienséance de la route, de la conduite et des espaces publics',
      es: 'Etiqueta de la vía pública, conducción y espacios compartidos',
      de: 'Etikette auf der Straße, beim Fahren & im öffentlichen Raum',
      tr: 'Yol, Trafik ve Kamusal Alan Adabı',
      id: 'Adab di Jalan, Berkendara & Ruang Publik',
      it: 'Etichetta della strada, della guida e degli spazi pubblici',
      nl: 'Etiquette op straat, in het verkeer en openbare ruimtes',
    },
    subtitleAr: 'تحويل الشارع والقيادة والطوابير والمرافق العامة إلى مرآة حية لخلق المسلم وذوقه.',
    subtitleEn: 'Making streets, traffic, queues, and public places a living reflection of Islamic courtesy and safety.',
    summaryByLocale: {
      ar: 'إعطاء الطريق حقه: غضّ البصر، كفّ الأذى، إماطة الأذى، احترام المرور والطوابير، ونظافة المرافق.',
      en: 'Giving the road its due: lowering the gaze, preventing harm, removing hazards, obeying traffic rules, respecting queues, and keeping spaces clean.',
      fr: 'Respecter la route : baisser le regard, ôter ce qui nuit, respecter le code de la route et la propreté publique.',
      es: 'Dar al camino su derecho: evitar molestias, retirar obstáculos, respetar el tráfico, las filas y la limpieza.',
      de: 'Recht der Straße wahren: Rücksicht im Verkehr, Gefahren beseitigen, Warteschlangen und Sauberkeit achten.',
      tr: 'Yolun hakkını vermek: eziyet etmemek, trafik kurallarına ve sıraya uymak, çevreyi temiz tutmak.',
      id: 'Menunaikan hak jalan: menjaga pandangan, menyingkirkan gangguan, tertib lalu lintas, antre, dan menjaga kebersihan.',
      it: 'Rispettare la strada: evitare molestie, rimuovere ostacoli, rispettare traffico, code e pulizia.',
      nl: 'Het recht van de weg geven: overlast vermijden, verkeersregels respecteren, netjes wachten en schoonhouden.',
    },
    quranEvidence: {
      surah: 25,
      ayah: 63,
      surahNameAr: 'سورة الفرقان',
      surahNameEn: 'Surah Al-Furqan',
      arabicText: 'وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا',
      translationEn: 'And the servants of the Most Merciful are those who walk upon the earth humbly, and when the ignorant address them harshly, they say words of peace.',
    },
    hadithEvidences: [
      {
        arabicText: '«فَأَعْطُوا الطَّرِيقَ حَقَّهُ» قَالُوا: وَمَا حَقُّ الطَّرِيقِ؟ قَالَ: «غَضُّ الْبَصَرِ، وَكَفُّ الْأَذَى، وَرَدُّ السَّلَامِ، وَالْأَمْرُ بِالْمَعْرُوفِ، وَالنَّهْيُ عَنِ الْمُنْكَرِ».',
        translationEn: '“Give the road its due right.” They asked: What is the road’s right? He said: “Lowering the gaze, refraining from harm, returning greetings, and encouraging what is good.”',
        narratorAr: 'عن أبي سعيد الخدري رضي الله عنه',
        narratorEn: 'Narrated by Abu Sa’id al-Khudri',
        sourceAr: 'متفق عليه — صحيح البخاري (٢٤٦٥) وصحيح مسلم (٢١٢١)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#2465) & Sahih Muslim (#2121)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
      {
        arabicText: '«إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ».',
        translationEn: '“Removing a harmful obstacle from the road is an act of charity.”',
        narratorAr: 'عن أبي هريرة رضي الله عنه',
        narratorEn: 'Narrated by Abu Hurayrah',
        sourceAr: 'متفق عليه — صحيح البخاري (٢٩٨٩) وصحيح مسلم (١٠٠٩)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#2989) & Sahih Muslim (#1009)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
    ],
    goldenRuleAr: 'نظافة الشارع وانضباط القيادة واحترام الطابور ليست مجرد لوائح مدنية؛ بل هي شعبٌ من الإيمان وصدقة جارية.',
    goldenRuleEn: 'Clean streets, calm driving, and respecting queues are not merely civic rules—they are living branches of faith and daily charity.',
    etiquettes: [
      {
        titleAr: '١. إماطة الأذى وحماية نظافة الشوارع والحدائق',
        titleEn: '1. Removing Harm & Keeping Streets & Parks Spotless',
        detailAr: 'جعل النبي ﷺ إبعاد حجر أو شوك أو أذى عن طريق الناس صدقةً وشعبةً من الإيمان، فلا يليق بالمسلم أن يلقي مهملات من نافذة سيارته أو يترك مكان جلوسه بالحديقة غير نظيف.',
        detailEn: 'Clearing hazards from paths is charity; never litter from a car window or leave a park bench or beach messy.',
      },
      {
        titleAr: '٢. الالتزام بقواعد المرور وحلم السائق في الزحام',
        titleEn: '2. Obeying Traffic Laws & Driving with Forbearance',
        detailAr: 'السرعة المتهورة وكسر الإشارة واستخدام آلة التنبيه المزعجة أذىً صريح للناس وتعريضٌ للأرواح للخطر؛ بينما إفساح الطريق للمشاة وسيارات الإسعاف من أرقى الأخلاق.',
        detailEn: 'Reckless speeding, running lights, or aggressive honking endanger lives; yielding calmly to pedestrians and ambulances reflects true Prophetic grace.',
      },
      {
        titleAr: '٣. احترام الصفوف والطوابير وعدم التعدي على دور الآخرين',
        titleEn: '3. Respecting Queues & Waiting Your Turn',
        detailAr: 'التزاحم وتجاوز الصفوف في المستشفيات أو المواصلات أو المصالح الحكومية ظلمٌ لأصحاب الأسبقية؛ بل يُؤثر المسلم كبار السن والمرضى والحوامل بمقعده أو دوره طيبةً منه.',
        detailEn: 'Never cut lines in hospitals, transit, or offices; instead, graciously offer your seat or turn to the elderly, ill, or expectant mothers.',
      },
      {
        titleAr: '٤. إرشاد التائه وإعانة المحتاج في الطريق',
        titleEn: '4. Guiding the Lost & Helping Fellow Travelers',
        detailAr: 'قال النبي ﷺ: «وإرشادك الرجل في أرض الضلال لك صدقة»؛ فمساعدة مسافر أو كفيف أو طفل في عبور الشارع عبادة عظيمة الأجر.',
        detailEn: 'Giving clear directions to a lost traveler or helping an elderly or blind person cross safely is recorded as charity.',
      },
    ],
    everydaySummaryAr:
      'أخلاق المسلم في الشارع هي الدعوة الصامتة الأقوى لدينه؛ فبالسكينة والنظام والنظافة والرحمة يحب الناس هذا الدين وأهله.',
    everydaySummaryEn:
      'Your character in public spaces is the most eloquent testimony to your faith—through calm, cleanliness, order, and kindness.',
    mistakesToAvoidAr: [
      'إلقاء القمامة في الشوارع أو إغلاق الطريق بركن السيارة في الصف الثاني.',
      'الغضب السريع وتبادل السباب أثناء القيادة في الزحام.',
      'التضييق على المشاة أو إزعاج المارة في الأماكن العامة.',
    ],
    mistakesToAvoidEn: [
      'Littering on streets or double-parking in ways that block others.',
      'Road rage and harsh words during traffic congestion.',
      'Blocking sidewalks or behaving loudly in shared spaces.',
    ],
    references: [
      {
        bookAr: 'صحيح البخاري ومسلم — باب حق الطريق وإماطة الأذى',
        bookEn: 'Sahih al-Bukhari & Muslim — Rights of the Road',
        authorAr: 'الإمامان البخاري ومسلم',
        authorEn: 'Imams al-Bukhari & Muslim',
      },
    ],
    studioQuoteAr: '«إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ» — متفق عليه',
    studioQuoteEn: '“Removing a harmful obstacle from the road is an act of charity.” — Agreed Upon',
    keywords: ['آداب الطريق', 'القيادة', 'المرور', 'إماطة الأذى', 'النظافة', 'الطابور', 'الأماكن العامة', 'road etiquette', 'driving'],
  },

  // =========================================================================
  // 6. WORK ETHICS, EXCELLENCE (ITQAN) & KEEPING PROMISES
  // =========================================================================
  {
    id: 'adab-work-mastery',
    order: 6,
    group: 'public_work',
    title: {
      ar: 'آداب العمل والإتقان والوفاء بالعهود والمواعيد',
      en: 'Prophetic Work Ethic, Mastery (Itqan) & Keeping Promises',
      fr: 'Éthique du travail, excellence (Itqan) et respect des promesses',
      es: 'Ética laboral, excelencia (Itqan) y cumplimiento de promesas',
      de: 'Arbeitsethik, Meisterschaft (Itqan) & Verlässlichkeit',
      tr: 'İş Ahlakı, İtkan (Mükemmellik) ve Söze Sadakat Adabı',
      id: 'Adab Bekerja, Profesionalisme (Itqan) & Menepati Janji',
      it: 'Etica del lavoro, eccellenza (Itqan) e fedeltà alle promesse',
      nl: 'Werkethiek, vakmanschap (Itqan) en beloften nakomen',
    },
    subtitleAr: 'الإحسان في المهنة، احترام الوقت والمواعيد، أمانة الوظيفة، وأداء حقوق العاملين بإنصاف.',
    subtitleEn: 'Pursuing excellence in your craft, punctuality, workplace integrity, and fair treatment of workers.',
    summaryByLocale: {
      ar: 'إتقان العمل والإحسان فيه، الوفاء بالمواعيد، أمانة ساعات العمل، وإعطاء الأجير حقه.',
      en: 'Excellence (Itqan) in every task, honoring appointments and deadlines, integrity with work hours, and prompt fair wages.',
      fr: 'Perfectionner son travail (Itqan), respecter les horaires et les promesses, et rémunérer justement.',
      es: 'Excelencia en el trabajo, puntualidad, honestidad laboral y pago justo y oportuno.',
      de: 'Sorgfalt und Qualität in der Arbeit, Pünktlichkeit, Ehrlichkeit und gerechte Entlohnung.',
      tr: 'İşi en güzel şekilde yapmak, randevulara ve mesaiye sadakat, kul hakkı ve adil ücret.',
      id: 'Bekerja dengan itqan, tepat waktu, amanah jam kerja, dan menunaikan hak pekerja secara adil.',
      it: 'Eccellenza professionale, puntualità, onestà sul lavoro e giusto compenso.',
      nl: 'Vakmanschap (Itqan), stiptheid, integriteit op het werk en eerlijke beloning.',
    },
    quranEvidence: {
      surah: 17,
      ayah: 34,
      surahNameAr: 'سورة الإسراء',
      surahNameEn: 'Surah Al-Isra',
      arabicText: 'وَأَوْفُوا بِالْعَهْدِ ۖ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا',
      translationEn: 'And fulfill every commitment. Indeed, every commitment is ever questioned about.',
    },
    hadithEvidences: [
      {
        arabicText: '«إِنَّ اللَّهَ عَزَّ وَجَلَّ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ».',
        translationEn: '“Indeed, Allah loves that when any of you performs a task, they perform it with excellence (Itqan).”',
        narratorAr: 'عن عائشة رضي الله عنها',
        narratorEn: 'Narrated by Aishah',
        sourceAr: 'شعب الإيمان للبيهقي (٤٩٢٩) ومسند أبي يعلى (٤٣٨٦)',
        sourceEn: 'Al-Bayhaqi (#4929) & Abu Ya’la (#4386)',
        gradeAr: 'حديث حسن لغيره',
        gradeEn: 'Sound (Hasan)',
      },
      {
        arabicText: '«أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ».',
        translationEn: '“Give the worker their fair wage before their sweat dries.”',
        narratorAr: 'عن عبد الله بن عمر رضي الله عنهما',
        narratorEn: 'Narrated by Abdullah ibn Umar',
        sourceAr: 'سنن ابن ماجه (٢٤٤٣)',
        sourceEn: 'Sunan Ibn Majah (#2443)',
        gradeAr: 'حديث صحيح بشواهده',
        gradeEn: 'Authentic',
      },
    ],
    goldenRuleAr: 'إتقان عملك وصدق موعدك وأمانة يدك عبادةٌ صامتة يبارك الله بها في رزقك وسمعتك وأهلك.',
    goldenRuleEn: 'Mastery in your craft, punctuality, and workplace honesty are living worship that bring blessing to your livelihood and family.',
    etiquettes: [
      {
        titleAr: '١. الإتقان والإحسان ولو لم يراك مدير أو رقيب',
        titleEn: '1. Excellence Even When Unsupervised',
        detailAr: 'يؤدي المسلم عمله بمراقبة الله قبل مراقبة البشر؛ فلا يغش في خامات ولا يتساهل في جودة ولا يسوّف في خدمة الناس.',
        detailEn: 'Deliver top quality mindful of Allah even when no supervisor is watching—never cutting corners or delaying service to others.',
      },
      {
        titleAr: '٢. احترام المواعيد وصدق الوعد',
        titleEn: '2. Punctuality & Honoring Every Deadline',
        detailAr: 'إخلاف الوعد من علامات النفاق؛ فاحترام الموعد بالحضور المبكر أو الاعتذار المسبق عند العذر الطارئ دليل صدق واحترام لأوقات الناس.',
        detailEn: 'Arrive on time, honor project deadlines, and notify others promptly and honestly if an emergency occurs.',
      },
      {
        titleAr: '٣. حفظ ساعات العمل وأمانة المال العام والخاص',
        titleEn: '3. Guarding Work Hours & Institutional Resources',
        detailAr: 'وقت الدوام أمانة يتقاضى الموظف عليه أجراً؛ فلا يُضيعه في مصالح خاصة على حساب العمل، ولا يستغل أدوات المؤسسة أو أسرارها لنفسه.',
        detailEn: 'Paid work hours, equipment, and confidential data are trusts—never misuse company resources or neglect duties for personal distractions.',
      },
      {
        titleAr: '٤. الرحمة بالمرؤوسين والعدل في الأجور والتقدير',
        titleEn: '4. Fairness, Prompt Wages & Respect for Workers',
        detailAr: 'يُؤدي صاحب العمل الأجر كاملاً في وقته، ويُحسن معاملة الموظفين والعمال بكلمة طيبة وشكر صادق دون إذلال أو استغلال.',
        detailEn: 'Employers pay fair wages on time without delay, speak respectfully to every employee, and never exploit staff.',
      },
    ],
    everydaySummaryAr:
      'النجاح المهني الحقيقي في الإسلام يجمع بين الكفاءة العالية والأمانة الخلقية؛ فيصير المسلم موضع ثقة الجميع أينما عمل.',
    everydaySummaryEn:
      'True Islamic professionalism unites skill with unwavering integrity, earning lasting trust everywhere you work.',
    mistakesToAvoidAr: [
      'التهاون في المواعيد وتأخير تسليم الأعمال بوعود غير صادقة.',
      'إضاعة ساعات العمل الرسمية في التصفح الشخصي وتعطيل مصالح الناس.',
      'المماطلة في سداد أجور العمال أو التسلط على الزملاء والموظفين.',
    ],
    mistakesToAvoidEn: [
      'Casual lateness and empty promises on delivery dates.',
      'Wasting paid work hours while clients or citizens wait.',
      'Delaying worker wages or speaking harshly to subordinates.',
    ],
    references: [
      {
        bookAr: 'رياض الصالحين — باب الوفاء بالعهد وباب النصيحة والأمانة',
        bookEn: 'Riyad as-Salihin — Keeping Promises & Trustworthiness',
        authorAr: 'الإمام النووي',
        authorEn: 'Imam al-Nawawi',
      },
    ],
    studioQuoteAr: '«إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ» — البيهقي',
    studioQuoteEn: '“Indeed, Allah loves that when any of you does a job, they do it with excellence.” — Al-Bayhaqi',
    keywords: ['آداب العمل', 'إتقان العمل', 'المواعيد', 'الأمانة', 'الأجير', 'الوفاء بالعهد', 'work ethic', 'itqan', 'punctuality'],
  },

  // =========================================================================
  // 7. HOME MERCY, SPOUSES, CHILDREN & HONORING ELDERS
  // =========================================================================
  {
    id: 'adab-home-family-mercy',
    order: 7,
    group: 'home_table',
    title: {
      ar: 'آداب البيت النبوي والرحمة بالأهل والأطفال وكبار السن',
      en: 'Prophetic Home Manners: Mercy to Family, Children & Elders',
      fr: 'Bienséance du foyer prophétique : famille, enfants et aînés',
      es: 'Modales del hogar profético: familia, niños y mayores',
      de: 'Prophetische Hausetikette: Familie, Kinder & Ältere',
      tr: 'Nebevî Aile Adabı: Eşlere, Çocuklara ve Büyüklere Merhamet',
      id: 'Adab Rumah Tangga Nabi ﷺ: Kasih Sayang pada Keluarga & Lansia',
      it: 'Etichetta della casa profetica: famiglia, bambini e anziani',
      nl: 'Profetische gezins-etiquette: gezin, kinderen en ouderen',
    },
    subtitleAr: 'خيركم خيركم لأهله: كيف يسود البيت النبوي بالابتسامة والمشاركة وتقبيل الأطفال وتوقير الكبير.',
    subtitleEn: '“The best of you are the best to their families”: warmth, helping at home, loving children, and honoring elders.',
    summaryByLocale: {
      ar: 'الدخول بالسلام والابتسامة، التعاون في شؤون البيت، ملاطفة الأطفال، وتوقير كبار السن.',
      en: 'Entering home with Salam and warmth, helping with household chores, showing affection to children, and honoring elders.',
      fr: 'Entrer avec le Salam et le sourire, aider au foyer, chérir les enfants et honorer les aînés.',
      es: 'Entrar con Salam y sonrisa, colaborar en casa, mostrar ternura a los niños y honrar a los mayores.',
      de: 'Mit Salam und Lächeln eintreten, im Haushalt helfen, Kindern Liebe zeigen und Ältere ehren.',
      tr: 'Eve selam ve tebessümle girmek, ev işlerinde yardımlaşmak, çocuklara sevgi ve büyüklere saygı.',
      id: 'Masuk rumah dengan salam, membantu pekerjaan rumah, menyayangi anak, dan memuliakan orang tua.',
      it: 'Entrare col Salam e il sorriso, aiutare in casa, mostrare affetto ai bambini e onorare gli anziani.',
      nl: 'Met Salam en een glimlach thuiskomen, meehelpen in huis, liefde voor kinderen en respect voor ouderen.',
    },
    quranEvidence: {
      surah: 30,
      ayah: 21,
      surahNameAr: 'سورة الروم',
      surahNameEn: 'Surah Ar-Rum',
      arabicText: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
      translationEn: 'And of His signs is that He created for you mates from among yourselves that you may find tranquility in them, and placed between you affection and mercy.',
    },
    hadithEvidences: [
      {
        arabicText: '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي».',
        translationEn: '“The best among you are those who are best to their families, and I am the best of you to my family.”',
        narratorAr: 'عن عائشة رضي الله عنها',
        narratorEn: 'Narrated by Aishah',
        sourceAr: 'سنن الترمذي (٣٨٩٥) وسنن ابن ماجه (١٩٧٧)',
        sourceEn: 'Jami’ at-Tirmidhi (#3895) & Sunan Ibn Majah (#1977)',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Authentic (Sahih)',
      },
      {
        arabicText: '«لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيُوَقِّرْ كَبِيرَنَا».',
        translationEn: '“He is not one of us who does not show mercy to our young ones and honor our elders.”',
        narratorAr: 'عن عبد الله بن عمرو رضي الله عنهما',
        narratorEn: 'Narrated by Abdullah ibn Amr',
        sourceAr: 'سنن الترمذي (١٩٢٠) وسنن أبي داود (٤٩٤٣)',
        sourceEn: 'Jami’ at-Tirmidhi (#1920) & Sunan Abi Dawud (#4943)',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Authentic (Sahih)',
      },
    ],
    goldenRuleAr: 'الميزان الحقيقي لحسن خلقك ليس لطفك مع الغرباء؛ بل رحمتك وابتسامتك وهدوؤك داخل بيتك مع أقرب الناس إليك.',
    goldenRuleEn: 'The true measure of character is not politeness with strangers, but warmth, patience, and gentleness with your own family at home.',
    etiquettes: [
      {
        titleAr: '١. دخول البيت بالسلام والابتسامة وترك ضغوط الخارج عند الباب',
        titleEn: '1. Entering Home With Salam & a Gentle Spirit',
        detailAr: 'يُسنّ إلقاء السلام عند دخول البيت ولو كان خالياً، وبثّ الطمأنينة والبشر في نفوس الأهل بدلاً من نقل توتر العمل إليهم.',
        detailEn: 'Greet your household warmly with Salam upon entering, bringing calm and cheer instead of unloading workplace stress on family.',
      },
      {
        titleAr: '٢. التعاون في خدمة البيت على هدي النبي ﷺ',
        titleEn: '2. Sharing Household Tasks Following the Prophet ﷺ',
        detailAr: 'قالت السيدة عائشة رضي الله عنها: «كان ﷺ في مهنة أهله» — يخيط ثوبه ويصلح نعله ويعين أهل بيته بتواضع ومودة.',
        detailEn: 'Aishah reported that the Prophet ﷺ actively served his family at home—mending clothes, helping with chores, and elevating humility.',
      },
      {
        titleAr: '٣. تقبيل الأطفال وملاطفتهم والعدل في محبتهم',
        titleEn: '3. Showing Affection, Playfulness & Fairness to Children',
        detailAr: 'كان النبي ﷺ يقبّل الحسن والحسين ويحمل أمامة في الصلاة ويمسح على رؤوس الصغار؛ فالرحمة بالأطفال تبني نفوساً سوية واثقة.',
        detailEn: 'The Prophet ﷺ kissed his grandchildren, carried little Umamah, and greeted children warmly—nurturing secure, joyful hearts.',
      },
      {
        titleAr: '٤. توقير كبار السن وتقديمهم في المجلس والحديث والخدمة',
        titleEn: '4. Honoring Elders in Seating, Speech & Care',
        detailAr: 'تقديم الكبير في الكلام والجلوس وخدمته بأدب وابتسامة من إجلال الله تعالى، كما قال ﷺ: «إن من إجلال الله إكرام ذي الشيبة المسلم».',
        detailEn: 'Give elders priority in seating, speech, and assistance; honoring gray-haired elders is counted among honoring Allah Himself.',
      },
    ],
    everydaySummaryAr:
      'البيت الذي يُدار بالرحمة والمودة وتوقير الكبير وملاطفة الصغير يصبح جنةً دنيويةً ومنطلقاً لأبناء صالحين أسوياء.',
    everydaySummaryEn:
      'A home nourished by mercy, shared service, loving parenting, and reverence for elders becomes a sanctuary of peace.',
    mistakesToAvoidAr: [
      'إظهار اللطف التام مع الأصدقاء والعبوس والغضب السريع داخل البيت.',
      'السخرية من الأطفال أو المقارنة المؤذية بينهم أمام الآخرين.',
      'التأفف من أسئلة كبار السن أو إهمال الاستماع إليهم بصبر ومودة.',
    ],
    mistakesToAvoidEn: [
      'Being charming with acquaintances while irritable and impatient at home.',
      'Mocking children or comparing siblings harshly in front of others.',
      'Showing impatience when elderly parents or grandparents repeat stories.',
    ],
    references: [
      {
        bookAr: 'الشمائل المحمدية — باب عيش النبي ﷺ وأخلاقه في بيته',
        bookEn: 'Al-Shama’il al-Muhammadiyyah — Character at Home',
        authorAr: 'الإمام الترمذي',
        authorEn: 'Imam al-Tirmidhi',
      },
    ],
    studioQuoteAr: '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي» — رواه الترمذي',
    studioQuoteEn: '“The best of you are those who are best to their families, and I am the best of you to my family.” — At-Tirmidhi',
    keywords: ['آداب البيت', 'الرحمة بالأهل', 'الأطفال', 'كبار السن', 'خيركم لأهله', 'المودة', 'family mercy', 'elders', 'children'],
  },

  // =========================================================================
  // 8. VISITING THE SICK, CONDOLENCES & CONSOLING HEARTS
  // =========================================================================
  {
    id: 'adab-visiting-sick-solace',
    order: 8,
    group: 'mercy_digital',
    title: {
      ar: 'آداب عيادة المريض والتعزية وجبر الخواطر',
      en: 'Etiquette of Visiting the Sick, Condolences & Comforting Hearts',
      fr: 'Visite du malade, condoléances et réconfort des cœurs',
      es: 'Visitar al enfermo, condolencias y consolar corazones',
      de: 'Krankenbesuch, Beileid & Herzen trösten',
      tr: 'Hasta Ziyareti, Taziye ve Gönül Alma Adabı',
      id: 'Adab Menjenguk Orang Sakit, Takziah & Menghibur Hati',
      it: 'Visita al malato, condoglianze e conforto dei cuori',
      nl: 'Ziekenbezoek, condoleance en harten troosten',
    },
    subtitleAr: 'كيف تكون زيارتك للمريض وكلمتك للمحزون بلسماً يبعث الأمل والطمأنينة دون إثقال.',
    subtitleEn: 'Bringing genuine hope, gentle prayers, and practical relief to the ill and bereaved without burdening them.',
    summaryByLocale: {
      ar: 'الدعاء النبوي للمريض، تخفيف مدة الزيارة، بعث الأمل، صناعة الطعام لأهل الميت، وجبر الخواطر.',
      en: 'Prophetic healing prayers, keeping sick visits brief and uplifting, preparing meals for grieving families, and comforting heavy hearts.',
      fr: 'Prière de guérison, visite brève et réconfortante, aide concrète aux familles en deuil et paroles d’espoir.',
      es: 'Súplica de sanación, visitas breves y alentadoras, llevar comida a familias en duelo y consolar con delicadeza.',
      de: 'Heilungsgebete, kurze aufbauende Krankenbesuche, Mahlzeiten für Trauernde und einfühlsamer Trost.',
      tr: 'Şifa duası, ziyareti kısa ve umutlu tutmak, taziye evine yemek götürmek ve gönül almak.',
      id: 'Doa kesembuhan, kunjungan singkat penuh harapan, membantu keluarga duka, dan menghibur hati.',
      it: 'Preghiera di guarigione, visite brevi e rassicuranti, aiuto concreto ai familiari in lutto e parole di speranza.',
      nl: 'Gebed om genezing, korte bemoedigende bezoeken, maaltijden voor rouwende families en troostende woorden.',
    },
    quranEvidence: {
      surah: 2,
      ayah: 155,
      endAyah: 157,
      surahNameAr: 'سورة البقرة',
      surahNameEn: 'Surah Al-Baqarah',
      arabicText: 'وَبَشِّرِ الصَّابِرِينَ * الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
      translationEn: 'And give good tidings to the patient, who when disaster strikes them say, “Indeed we belong to Allah, and indeed to Him we shall return.”',
    },
    hadithEvidences: [
      {
        arabicText: '«لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ».',
        translationEn: '“No harm; it will be a purification for you, if Allah wills.”',
        narratorAr: 'عن عبد الله بن عباس رضي الله عنهما',
        narratorEn: 'Narrated by Abdullah ibn Abbas',
        sourceAr: 'صحيح البخاري (٣٦١٦)',
        sourceEn: 'Sahih al-Bukhari (#3616)',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Authentic (Sahih)',
      },
      {
        arabicText: '«اصْنَعُوا لِآلِ جَعْفَرٍ طَعَامًا، فَقَدْ أَتَاهُمْ أَمْرٌ يَشْغَلُهُمْ».',
        translationEn: '“Prepare food for the family of Ja’far, for something has come to them that keeps them preoccupied.”',
        narratorAr: 'عن عبد الله بن جعفر رضي الله عنهما',
        narratorEn: 'Narrated by Abdullah ibn Ja’far',
        sourceAr: 'سنن أبي داود (٣١٣٢) وسنن الترمذي (٩٩٨)',
        sourceEn: 'Sunan Abi Dawud (#3132) & Jami’ at-Tirmidhi (#998)',
        gradeAr: 'حديث حسن صحيح',
        gradeEn: 'Authentic (Hasan Sahih)',
      },
    ],
    goldenRuleAr: 'أرقى جبر الخواطر أن تخفف عن المتعب حمله بكلمة متفائلة ودعوة صادقة وخدمة عملية هادئة.',
    goldenRuleEn: 'The finest compassion lightens another’s burden through hopeful words, sincere prayer, and quiet practical help.',
    etiquettes: [
      {
        titleAr: '١. تخفيف الزيارة واختيار الوقت المناسب للمريض',
        titleEn: '1. Keeping Visits Brief & Respecting Rest Hours',
        detailAr: 'يستأذن الزائر قبل القدوم، ويجعل جلوسه خفيفاً لطيفاً لا يرهق المريض ولا يعطل مواعيد دوائه وراحته.',
        detailEn: 'Check ahead with family, keep visits short and calm, and never disrupt the patient’s rest or medication schedule.',
      },
      {
        titleAr: '٢. الدعاء النبوي بالشفاء والتفاؤل لا التخويف',
        titleEn: '2. Uplifting Words & Healing Prayers—Never Fear Stories',
        detailAr: 'يقول الزائر: «لا بأس طهور إن شاء الله» و«أسأل الله العظيم رب العرش العظيم أن يشفيك» (سبعاً)، ويبتعد تماماً عن سرد قصص مقلقة عن المرض.',
        detailEn: 'Offer hopeful Prophetic healing supplications and completely avoid sharing frightening medical stories or unsolicited diagnoses.',
      },
      {
        titleAr: '٣. إهداء الطعام لأهل الميت ومواساتهم بالصبر',
        titleEn: '3. Bringing Meals & Calm Solace to Grieving Families',
        detailAr: 'السنّة أن يصنع الجيران والأقارب الطعام لأهل المتوفى ويخففوا عنهم أعباء الضيافة، ويُعزّونهم بالكلمة النبوية: «إن لله ما أخذ، وله ما أعطى، وكل شيء عنده بأجل مسمى، فلتصبر ولتحتسب».',
        detailEn: 'Neighbors and friends bring ready meals to relieve the bereaved family and offer calm Prophetic words of comfort.',
      },
      {
        titleAr: '٤. جبر خاطر المنكسرين في كل مناسبة',
        titleEn: '4. Consoling Lonely or Struggling Hearts',
        detailAr: 'السؤال عن الغائب واليتيم ومن يمر بضائقة، وكلمة التقدير الصادقة للموظف البسيط، من أحب الأعمال إلى الله: «سرور تدخله على مسلم».',
        detailEn: 'Checking on someone going through hardship, encouraging a child, or thanking a humble worker brings immense joy beloved to Allah.',
      },
    ],
    everydaySummaryAr:
      'عيادة المريض والتعزية الصادقة تجسّدان معنى الجسد الواحد في الأمة، وتغرسان في القلوب السكينة والامتنان.',
    everydaySummaryEn:
      'Thoughtful visits and tender condolences turn communities into one compassionate body during life’s hardest hours.',
    mistakesToAvoidAr: [
      'إطالة الجلوس عند المريض أو اصطحاب أعداد كبيرة تحدث ضوضاء في غرفة المستشفى.',
      'التحدث أمام المريض بتشاؤم أو سرد تجارب سيئة لمرضى آخرين.',
      'تكليف أهل الميت بإعداد ولائم العزاء بدل إعانتهم ومواساتهم.',
    ],
    mistakesToAvoidEn: [
      'Lingering for hours or crowding a hospital room with noisy visitors.',
      'Telling alarming stories about other patients in front of the sick person.',
      'Expecting a grieving family to host elaborate banquets instead of serving them.',
    ],
    references: [
      {
        bookAr: 'رياض الصالحين — كتاب عيادة المريض وتشييع الميت',
        bookEn: 'Riyad as-Salihin — Visiting the Sick & Condolences',
        authorAr: 'الإمام النووي',
        authorEn: 'Imam al-Nawawi',
      },
    ],
    studioQuoteAr: '«لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ» — صحيح البخاري',
    studioQuoteEn: '“No harm; it will be a purification for you, if Allah wills.” — Sahih al-Bukhari',
    keywords: ['عيادة المريض', 'التعزية', 'جبر الخواطر', 'زيارة المريض', 'المواساة', 'visiting sick', 'condolences', 'solace'],
  },

  // =========================================================================
  // 9. MERCY TO ANIMALS & STEWARDSHIP OF NATURE
  // =========================================================================
  {
    id: 'adab-animals-environment',
    order: 9,
    group: 'mercy_digital',
    title: {
      ar: 'آداب الرحمة بالحيوان والرفق بالبيئة والطبيعة',
      en: 'Prophetic Mercy to Animals & Stewardship of Nature',
      fr: 'Miséricorde envers les animaux et préservation de la nature',
      es: 'Misericordia con los animales y cuidado de la naturaleza',
      de: 'Barmherzigkeit gegenüber Tieren & Schutz der Natur',
      tr: 'Hayvanlara Merhamet ve Çevreyi Koruma Adabı',
      id: 'Adab Kasih Sayang pada Hewan & Menjaga Lingkungan',
      it: 'Misericordia verso gli animali e cura della natura',
      nl: 'Barmhartigheid voor dieren en zorg voor de natuur',
    },
    subtitleAr: 'الرحمة النبوية التي شملت كل ذي كبد رطبة: إطعام الطير والحيوان، غرس الشجر، وترشيد الماء.',
    subtitleEn: 'Universal Prophetic compassion embracing animals, birds, planting trees, and conserving water.',
    summaryByLocale: {
      ar: 'الرفق بالحيوان وسقيه، تحريم تعذيبه، غرس الشجر صدقة جارية، وترشيد استهلاك الماء.',
      en: 'Kindness and water for animals, forbidding cruelty, planting trees as ongoing charity, and conserving water even at a river.',
      fr: 'Bonté envers les animaux, interdiction de toute cruauté, plantation d’arbres et économie de l’eau.',
      es: 'Compasión con los animales, prohibición del maltrato, plantar árboles y ahorrar agua.',
      de: 'Güte gegen Tiere, Verbot jeder Grausamkeit, Bäume pflanzen und Wasser sparen.',
      tr: 'Hayvanlara şefkat, eziyetin haramlığı, ağaç dikme sadakası ve su israfından kaçınmak.',
      id: 'Menyayangi hewan, larangan menyiksa, menanam pohon sebagai sedekah, dan hemat air.',
      it: 'Compassione verso gli animali, divieto di crudeltà, piantare alberi e risparmiare acqua.',
      nl: 'Vriendelijkheid voor dieren, verbod op mishandeling, bomen planten en water besparen.',
    },
    quranEvidence: {
      surah: 6,
      ayah: 38,
      surahNameAr: 'سورة الأنعام',
      surahNameEn: 'Surah Al-An’am',
      arabicText: 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ وَلَا طَائِرٍ يَطِيرُ بِجَنَاحَيْهِ إِلَّا أُمَمٌ أَمْثَالُكُم',
      translationEn: 'And there is no creature on the earth nor bird that flies with its wings except that they are communities like you.',
    },
    hadithEvidences: [
      {
        arabicText: '«فِي كُلِّ ذَاتِ كَبِدٍ رَطْبَةٍ أَجْرٌ».',
        translationEn: '“In showing kindness to every living creature there is a reward from Allah.”',
        narratorAr: 'عن أبي هريرة رضي الله عنه',
        narratorEn: 'Narrated by Abu Hurayrah',
        sourceAr: 'متفق عليه — صحيح البخاري (٢٤٦٦) وصحيح مسلم (٢٢٤٤)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#2466) & Sahih Muslim (#2244)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
      {
        arabicText: '«مَا مِنْ مُسْلِمٍ يَغْرِسُ غَرْسًا، أَوْ يَزْرَعُ زَرْعًا، فَيَأْكُلُ مِنْهُ طَيْرٌ أَوْ إِنْسَانٌ أَوْ بَهِيمَةٌ، إِلَّا كَانَ لَهُ بِهِ صَدَقَةٌ».',
        translationEn: '“No Muslim plants a tree or sows a seed from which a bird, human, or animal eats except that it is counted as charity for them.”',
        narratorAr: 'عن أنس بن مالك رضي الله عنه',
        narratorEn: 'Narrated by Anas ibn Malik',
        sourceAr: 'متفق عليه — صحيح البخاري (٢٣٢٠) وصحيح مسلم (١٥٥٣)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#2320) & Sahih Muslim (#1553)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
    ],
    goldenRuleAr: 'الرحمة في الإسلام لا تتجزأ: من رحم الطير والحيوان والشجر والماء رحمه الله وسكنت السكينة قلبه.',
    goldenRuleEn: 'Mercy in Islam is indivisible: caring for animals, trees, and water draws Allah’s mercy and softens the heart.',
    etiquettes: [
      {
        titleAr: '١. سقي وإطعام الحيوانات والطيور والرفق بها',
        titleEn: '1. Providing Water & Care to Animals & Birds',
        detailAr: 'غفر الله لرجلٍ سقى كلباً عطشاناً، ووضع إناء ماء نظيف للطيور أو القطط في الحر عملٌ يسير عظيم الأجر عند الله.',
        detailEn: 'Allah forgave a person for giving water to a thirsty dog; leaving clean water for birds or stray cats in summer heat earns immense reward.',
      },
      {
        titleAr: '٢. تحريم تعذيب الحيوان أو حبسه دون طعام أو التمثيل به',
        titleEn: '2. Prohibiting Cruelty, Neglect or Sport Harm',
        detailAr: 'حذّر النبي ﷺ أشد التحذير من حبس حيوان بغير طعام أو شراب، ونهى عن ضرب وجه الدابة أو تحميلها فوق طاقتها أو تفجيع طائر بأخذ فراخه.',
        detailEn: 'The Prophet ﷺ strictly forbade starving caged animals, striking animals’ faces, overloading beasts, or distressing mother birds.',
      },
      {
        titleAr: '٣. ترشيد الماء وعدم الإسراف ولو عند الوضوء',
        titleEn: '3. Conserving Water Even During Wudu',
        detailAr: 'مرّ النبي ﷺ بسعد وهو يتوضأ فقال: «ما هذا السرف يا سعد؟» قال: أفي الوضوء سرف؟ قال: «نعم، وإن كنت على نهر جارٍ» (أحمد وابن ماجه).',
        detailEn: 'The Prophet ﷺ taught Sa’d not to waste water even while making Wudu beside a flowing river—a timeless ecological standard.',
      },
      {
        titleAr: '٤. غرس الأشجار وحماية الأنهار والظل العام',
        titleEn: '4. Planting Trees & Protecting Rivers & Shade',
        detailAr: 'نهى النبي ﷺ عن إفساد موارد المياه ومواضع الظل التي يستظل بها الناس، وحثّ على الغرس والزراعة باعتبارها صدقة جارية ممتدة.',
        detailEn: 'Islam forbids polluting water sources or public shade and elevates planting trees into continuous charity.',
      },
    ],
    everydaySummaryAr:
      'البيئة أمانة الله في أيدينا؛ وتربية الأبناء على الرفق بالحيوان وحفظ الماء وغرس الشجر تزرع فيهم الرحمة والمسؤولية.',
    everydaySummaryEn:
      'The earth is Allah’s trust; teaching children kindness to animals, water conservation, and planting trees nurtures deep compassion.',
    mistakesToAvoidAr: [
      'ترك الصنابير مفتوحة أثناء الوضوء أو غسل الأواني والسيارات.',
      'إيذاء الحيوانات الضالة أو السكوت عن عبث الأطفال بها.',
      'تكسير الأشجار أو تلويث الشواطئ ومجاري المياه.',
    ],
    mistakesToAvoidEn: [
      'Leaving taps running unnecessarily during Wudu or washing.',
      'Mistreating stray animals or allowing children to frighten them.',
      'Damaging trees or polluting beaches and waterways.',
    ],
    references: [
      {
        bookAr: 'الأدب المفرد وصحيح البخاري — باب الرحمة بالبهائم والغرس',
        bookEn: 'Al-Adab al-Mufrad & Sahih al-Bukhari — Mercy to Creatures',
        authorAr: 'الإمام البخاري',
        authorEn: 'Imam al-Bukhari',
      },
    ],
    studioQuoteAr: '«فِي كُلِّ ذَاتِ كَبِدٍ رَطْبَةٍ أَجْرٌ» — متفق عليه',
    studioQuoteEn: '“In showing kindness to every living creature there is a reward.” — Agreed Upon',
    keywords: ['الرحمة بالحيوان', 'الرفق بالحيوان', 'البيئة', 'غرس الشجر', 'الماء', 'الإسراف في الماء', 'animals', 'environment', 'nature'],
  },

  // =========================================================================
  // 10. CONTEMPORARY DIGITAL & COMMUNICATION ETIQUETTE
  // =========================================================================
  {
    id: 'adab-digital-communication',
    order: 10,
    group: 'mercy_digital',
    title: {
      ar: 'آداب التواصل الرقمي والهاتف ووسائل التواصل المعاصرة',
      en: 'Prophetic Etiquette for Phones, Messaging & Social Media',
      fr: 'Éthique prophétique du téléphone et des réseaux sociaux',
      es: 'Etiqueta profética para el teléfono y redes sociales',
      de: 'Prophetische Etikette für Smartphone & soziale Medien',
      tr: 'Telefon, Mesajlaşma ve Sosyal Medya Adabı',
      id: 'Adab Komunikasi Digital, Ponsel & Media Sosial',
      it: 'Etichetta profetica per telefono e social media',
      nl: 'Profetische etiquette voor telefoon en sociale media',
    },
    subtitleAr: 'تنزيل الذوق النبوي على عصر الهواتف والرسائل و«الجروبات»: الاستئذان، التثبت، وحفظ الخصوصية.',
    subtitleEn: 'Applying timeless Prophetic grace to calls, group chats, verification, and digital privacy.',
    summaryByLocale: {
      ar: 'آداب الاتصال والرسائل، التثبت قبل النشر، احترام خصوصية الصور والمكالمات، وأدب المجموعات.',
      en: 'Respecting calling hours, verifying news before forwarding, never screenshotting private chats, and uplifting digital speech.',
      fr: 'Horaires d’appel respectueux, vérification avant partage, confidentialité des messages et parole bienveillante en ligne.',
      es: 'Respetar horarios de llamada, verificar antes de reenviar, cuidar la privacidad y hablar con respeto en línea.',
      de: 'Anrufzeiten achten, Nachrichten vor dem Teilen prüfen, Privatsphäre wahren und respektvoll kommunizieren.',
      tr: 'Arama saatlerine saygı, paylaşmadan önce doğrulama, dijital mahremiyet ve nezaketli üslup.',
      id: 'Menghormati waktu telepon, tabayyun sebelum menyebar berita, menjaga privasi chat, dan tutur kata santun.',
      it: 'Rispettare gli orari delle chiamate, verificare prima di condividere, tutelare la privacy e usare parole gentili.',
      nl: 'Beltijden respecteren, nieuws verifiëren vóór delen, chatprivacy bewaken en vriendelijk communiceren.',
    },
    quranEvidence: {
      surah: 49,
      ayah: 6,
      surahNameAr: 'سورة الحجرات',
      surahNameEn: 'Surah Al-Hujurat',
      arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ فَتُصْبِحُوا عَلَىٰ مَا فَعَلْتُمْ نَادِمِينَ',
      translationEn: 'O you who believe, if an unreliable person brings you news, verify it carefully lest you harm people in ignorance and become regretful over what you did.',
    },
    hadithEvidences: [
      {
        arabicText: '«كَفَى بِالْمَرْءِ كَذِبًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ».',
        translationEn: '“It is enough falsehood for a person to pass along everything they hear without verification.”',
        narratorAr: 'عن أبي هريرة رضي الله عنه',
        narratorEn: 'Narrated by Abu Hurayrah',
        sourceAr: 'مقدمة صحيح مسلم (٥)',
        sourceEn: 'Introduction to Sahih Muslim (#5)',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Authentic (Sahih)',
      },
      {
        arabicText: '«الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ».',
        translationEn: '“A true Muslim is one from whose tongue and hand people are safe.”',
        narratorAr: 'عن عبد الله بن عمرو رضي الله عنهما',
        narratorEn: 'Narrated by Abdullah ibn Amr',
        sourceAr: 'متفق عليه — صحيح البخاري (١٠) وصحيح مسلم (٤٠)',
        sourceEn: 'Agreed Upon — Sahih al-Bukhari (#10) & Sahih Muslim (#40)',
        gradeAr: 'صحيح متفق عليه',
        gradeEn: 'Authentic (Agreed Upon)',
      },
    ],
    goldenRuleAr: 'شاشة هاتفك كتابٌ يُسجل فيه ما تكتب وتنشر وتُرسل؛ فاجعله شاهداً لك بالستر والصدق والكلمة الطيبة.',
    goldenRuleEn: 'Your phone screen writes into your record of deeds: let every message and post testify to honesty, dignity, and kindness.',
    etiquettes: [
      {
        titleAr: '١. آداب الاتصال الهاتفي واختيار الوقت المناسب',
        titleEn: '1. Respecting Calling Hours & Limiting Repeated Calls',
        detailAr: 'الاتصال الهاتفي استئذانٌ حديث: يُستحب إرسال رسالة مختصرة قبل المكالمة غير العاجلة، وتجنب الاتصال في أوقات النوم والراحة، وعدم الإلحاح بالرنين المتكرر إلا لضرورة.',
        detailEn: 'A phone call is a modern knock on the door: text briefly before non-urgent calls, avoid rest hours, and do not redial repeatedly unless urgent.',
      },
      {
        titleAr: '٢. التثبت قبل «إعادة التوجيه» ونشر الأخبار والأحاديث',
        titleEn: '2. Verify Before Forwarding News, Rumors or Hadiths',
        detailAr: 'ضغطة «مشاركة» لخبر كاذب أو حديث موضوع أو مقطع مسيء تجعلك شريكاً في الإثم؛ والتثبت قبل الإرسال فريضة أخلاقية وشرعية في عصر السرعة.',
        detailEn: 'One tap to forward an unverified rumor or fabricated Hadith makes you part of its harm—always verify before sharing.',
      },
      {
        titleAr: '٣. حفظ خصوصية المحادثات والصور وعدم تصوير الناس بغير إذن',
        titleEn: '3. Protecting Chat Privacy & Asking Before Filming',
        detailAr: 'لقطة الشاشة (Screenshot) لمحادثة خاصة ونشرها دون إذن، أو تشغيل مكبر الصوت (Speaker) دون إعلام المتصل، أو تصوير شخص في موقف محرج — كلها خيانة لأمانة المجالس.',
        detailEn: 'Screenshotting private chats, putting callers on speaker without informing them, or filming people without consent violates Islamic trust.',
      },
      {
        titleAr: '٤. أدب المجموعات «الجروبات» والحضور مع الجلساء لا الشاشة',
        titleEn: '4. Group Chat Courtesy & Being Present With Real People',
        detailAr: 'الالتزام بموضوع المجموعة وتجنب الإرسال الكثيف في ساعات متأخرة، ووضع الهاتف جانباً عند الجلوس مع الوالدين والزوجة والضيوف إكراماً لهم.',
        detailEn: 'Stay on topic in group chats, avoid late-night floods, and set your phone aside when sitting with parents, family, or guests.',
      },
    ],
    everydaySummaryAr:
      'أخلاق الإسلام صالحة لكل عصر: من حفظ لسانه ويده على لوحة المفاتيح نال سلامة الصدر وأمانة الحضور في الدنيا والآخرة.',
    everydaySummaryEn:
      'Prophetic ethics shine in the digital age: guarding your fingertips brings serenity, respect, and lasting reward.',
    mistakesToAvoidAr: [
      'إعادة نشر الشائعات والمقاطع المسيئة أو الأحاديث غير الموثّقة بحثاً عن التفاعل.',
      'ممارسة السخرية والتنمر في التعليقات تحت ستار أسماء مستعارة.',
      'الانشغال بالهاتف أثناء حديث الوالدين أو الضيوف وإهمال من يجلسون أمامك.',
    ],
    mistakesToAvoidEn: [
      'Forwarding rumors, scandals, or unverified religious quotes for clicks.',
      'Leaving cruel or mocking comments behind anonymous usernames.',
      'Staring at a screen while parents, spouse, or guests are speaking to you.',
    ],
    references: [
      {
        bookAr: 'ميثاق الأخلاق الرقمية — مركز الأزهر العالمي للفتوى ودار الإفتاء',
        bookEn: 'Digital Ethics Charter — Al-Azhar & Dar al-Ifta',
        authorAr: 'الأزهر الشريف ودار الإفتاء المصرية',
        authorEn: 'Al-Azhar Al-Sharif & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '«كَفَى بِالْمَرْءِ كَذِبًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ» — صحيح مسلم',
    studioQuoteEn: '“It is enough falsehood for a person to pass along everything they hear.” — Sahih Muslim',
    keywords: ['التواصل الرقمي', 'آداب الهاتف', 'وسائل التواصل', 'السوشيال ميديا', 'الشائعات', 'الخصوصية', 'المكالمات', 'digital etiquette', 'phone', 'social media'],
  },
];

export const PROPHETIC_ADAB_MAP: Record<string, PropheticAdabChapter> = Object.fromEntries(
  PROPHETIC_ADAB_CHAPTERS.map((ch) => [ch.id, ch])
);
