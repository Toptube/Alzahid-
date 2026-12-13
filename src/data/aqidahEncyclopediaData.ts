import type { AppLocale } from '../i18n/languages';

export type AqidahModuleId = 'pillars' | 'texts' | 'destiny';

export interface AqidahQuranEvidence {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  arabicText: string;
  translationEn: string;
}

export interface AqidahHadithEvidence {
  arabicText: string;
  translationEn: string;
  narratorAr: string;
  narratorEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
}

export interface AqidahScholarlyReference {
  bookAr: string;
  bookEn: string;
  authorAr: string;
  authorEn: string;
  eraAr: string;
  eraEn: string;
}

export interface AqidahChapter {
  id: string;
  order: number;
  moduleId: AqidahModuleId;
  title: Record<AppLocale, string>;
  subtitleAr: string;
  subtitleEn: string;
  /** Layer 1: Authentic Scriptural Evidence (Quran + Sahih Sunnah verbatim) */
  quranEvidences: AqidahQuranEvidence[];
  hadithEvidence: AqidahHadithEvidence;
  /** Layer 2: Rational & Fitrah Proof (Al-Azhar & Sunni Scholarly Methodology) */
  rationalProofTitleAr: string;
  rationalProofTitleEn: string;
  rationalProofParagraphsAr: string[];
  rationalProofParagraphsEn: string[];
  /** Layer 3: Clearly separated Editorial Simplification & Lived Spiritual Fruit */
  editorialSummaryAr: string;
  editorialSummaryEn: string;
  spiritualFruitsAr: string[];
  spiritualFruitsEn: string[];
  /** Multilingual concise summary for non-AR/EN locales */
  summaryByLocale: Record<AppLocale, string>;
  /** Verified classical / Al-Azhar scholarly references */
  references: AqidahScholarlyReference[];
  /** Key quote suitable for Studio card */
  studioQuoteAr: string;
  studioQuoteEn: string;
  keywords: string[];
}

export interface AqidahUiStrings {
  badge: string;
  heading: string;
  subheading: string;
  methodologyBannerTitle: string;
  methodologyBannerDesc: string;
  searchPlaceholder: string;
  allModules: string;
  modulePillars: string;
  moduleTexts: string;
  moduleDestiny: string;
  layer1Title: string;
  layer1Badge: string;
  layer2Title: string;
  layer2Badge: string;
  layer3Title: string;
  layer3Badge: string;
  quranHeading: string;
  hadithHeading: string;
  fruitsHeading: string;
  referencesHeading: string;
  exportImage: string;
  exportPdf: string;
  openStudio: string;
  copyText: string;
  copied: string;
  prevChapter: string;
  nextChapter: string;
  chapterOf: string;
  jibrilAutoNote: string;
  noResults: string;
  resetSearch: string;
  chaptersCountLabel: string;
  scholarsBannerTitle: string;
  scholarsBannerDesc: string;
  openScholarsLibrary: string;
}

export const AQIDAH_UI_LOCALES: Record<AppLocale, AqidahUiStrings> = {
  ar: {
    badge: 'موسوعة العقيدة الوسطية الأزهرية · فصل منهجي كامل بين النص والعقل والتحرير',
    heading: 'العقيدة وعلوم الدين — أصول الإيمان على منهج الأزهر الوسطي',
    subheading:
      'عرض علمي متكامل وموثّق لأركان الإيمان الستة ومتون العقيدة الأزهرية وقضايا القدر والابتلاء والأنس بالله؛ مع فصل تام بين الدليل النقلي الأصلي والدليل العقلي والتبسيط التحريري.',
    methodologyBannerTitle: 'ضابط الأمانة العلمية في هذه الموسوعة',
    methodologyBannerDesc:
      'كل فصل مقسّم إلى ٣ طبقات منفصلة بوضوح: (١) الدليل النقلي الأصلي من القرآن الكريم والصحيحين بنصّه وتخريجه، (٢) الدليل العقلي والمنهج الأزهري الموثّق، (٣) التبسيط التحريري والأثر الإيماني في حياتك اليومية — دون أي افتكاسات أو جدل قاسٍ.',
    searchPlaceholder: 'ابحث في أركان الإيمان، الطحاوية، جوهرة التوحيد، القدر، الابتلاء، المحبة...',
    allModules: 'كل الأبواب',
    modulePillars: 'أركان الإيمان الستة',
    moduleTexts: 'متون العقيدة الأزهرية',
    moduleDestiny: 'القدر والابتلاء والأنس بالله',
    layer1Title: 'أولاً: الدليل النقلي الأصلي (القرآن الكريم والسنّة الصحيحة)',
    layer1Badge: 'نص شرعي أصلي موثّق',
    layer2Title: 'ثانياً: الدليل العقلي والتأصيل الأزهري الوسطي',
    layer2Badge: 'برهان عقلي ومنهج علماء الأمة',
    layer3Title: 'ثالثاً: التبسيط التحريري والأثر الإيماني في الحياة',
    layer3Badge: 'تحرير وتقريب للقلب (مميّز عن النص)',
    quranHeading: 'من كتاب الله عز وجل (تُتلى تلقائياً بصوت الشيخ محمد جبريل عند الاستماع)',
    hadithHeading: 'من السنّة النبوية الصحيحة',
    fruitsHeading: 'ثمرات هذا الأصل الإيماني في حياتك اليومية',
    referencesHeading: 'المصادر والمراجع المعتمدة لهذا الفصل',
    exportImage: 'كصورة',
    exportPdf: 'PDF',
    openStudio: 'الاستوديو',
    copyText: 'نسخ',
    copied: 'تم النسخ',
    prevChapter: 'الفصل السابق',
    nextChapter: 'الفصل التالي',
    chapterOf: 'من',
    jibrilAutoNote: 'عند الضغط على زر الاستماع: تُقرأ المقدمة والآيات تلقائياً بصوت الشيخ محمد جبريل ثم الشرح الكامل بصوت واحد متّصل.',
    noResults: 'لا توجد فصول مطابقة لكلمة البحث الحالية.',
    resetSearch: 'عرض كل الفصول',
    chaptersCountLabel: 'فصلاً علمياً موثّقاً',
    scholarsBannerTitle: 'مكتبة كبار علماء العقيدة والوسطية الأزهرية',
    scholarsBannerDesc:
      'تعمّق في مؤلفات الإمام الأكبر د. أحمد الطيب، والإمام محمود شلتوت، والشيخ محمد الغزالي، وحجة الإسلام أبي حامد الغزالي، والإمام عبد الحليم محمود، والشيخ الشعراوي داخل مكتبة كبار العلماء.',
    openScholarsLibrary: 'افتح مكتبة كبار العلماء',
  },
  en: {
    badge: 'Al-Azhar Balanced Creed Encyclopedia · Strict Separation of Scripture, Reason & Editorial',
    heading: 'Creed & Foundations of Faith — Balanced Sunni & Al-Azhar Methodology',
    subheading:
      'Comprehensive, verified studies of the Six Pillars of Iman, classical Al-Azhar creed texts, and Destiny, Hardship & Nearness to God—strictly separating verbatim scripture, rational proofs, and editorial guidance.',
    methodologyBannerTitle: 'Scholarly Integrity Standard',
    methodologyBannerDesc:
      'Every chapter clearly separates 3 layers: (1) Verbatim Scriptural Evidence from the Noble Quran & Sahih collections, (2) Rational Proofs & recognized Al-Azhar scholarship, and (3) Editorial Simplification & Lived Spiritual Impact.',
    searchPlaceholder: 'Search Six Pillars, Tahawiyyah, Jawharat al-Tawhid, Qadar, Trials, Love of God...',
    allModules: 'All Sections',
    modulePillars: 'Six Pillars of Iman',
    moduleTexts: 'Al-Azhar Creed Texts',
    moduleDestiny: 'Destiny, Trials & Nearness',
    layer1Title: '1. Primary Scriptural Evidence (Quran & Authentic Sunnah)',
    layer1Badge: 'Verbatim Scripture',
    layer2Title: '2. Rational Proof & Balanced Al-Azhar Scholarship',
    layer2Badge: 'Reason & Verified Tradition',
    layer3Title: '3. Editorial Simplification & Lived Spiritual Fruit',
    layer3Badge: 'Editorial Guidance (Distinct from Text)',
    quranHeading: 'From the Noble Quran (auto-recited by Sheikh Muhammad Jibril on Play)',
    hadithHeading: 'From the Authentic Prophetic Sunnah',
    fruitsHeading: 'Lived Fruits of This Belief in Daily Life',
    referencesHeading: 'Verified Scholarly References',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    copyText: 'Copy',
    copied: 'Copied',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    chapterOf: 'of',
    jibrilAutoNote: 'Press Play once: Quranic verses are recited automatically by Sheikh Muhammad Jibril, seamlessly followed by full voice narration.',
    noResults: 'No chapters match your current search.',
    resetSearch: 'Show All Chapters',
    chaptersCountLabel: 'verified scholarly chapters',
    scholarsBannerTitle: 'Grand Scholars of Balanced Creed Library',
    scholarsBannerDesc:
      'Explore dedicated encyclopedias of Grand Imam Ahmed Al-Tayeb, Imam Mahmoud Shaltout, Sheikh Muhammad al-Ghazali, Imam Abu Hamid al-Ghazali, Abdel-Halim Mahmoud, and Imam Al-Shaarawi.',
    openScholarsLibrary: 'Open Grand Scholars Library',
  },
  es: {
    badge: 'Enciclopedia del Credo Moderado de Al-Azhar · Escritura, Razón y Guía Editorial',
    heading: 'Credo y Fundamentos de la Fe — Metodología Equilibrada de Al-Azhar',
    subheading:
      'Estudio verificado de los Seis Pilares de la Fe, textos clásicos del credo suní y destino, pruebas y cercanía a Dios.',
    methodologyBannerTitle: 'Separación Académica de 3 Capas',
    methodologyBannerDesc:
      'Cada capítulo separa: (1) Texto sagrado original del Corán y la Sunnah auténtica, (2) Pruebas racionales y erudición de Al-Azhar, y (3) Explicación editorial y frutos prácticos.',
    searchPlaceholder: 'Buscar pilares de la fe, Tahawiyyah, destino, pruebas...',
    allModules: 'Todas las secciones',
    modulePillars: 'Seis Pilares de la Fe',
    moduleTexts: 'Textos del Credo',
    moduleDestiny: 'Destino y Cercanía a Dios',
    layer1Title: '1. Evidencia Escritural Original (Corán y Sunnah)',
    layer1Badge: 'Texto Original Verificado',
    layer2Title: '2. Prueba Racional y Enfoque de Al-Azhar',
    layer2Badge: 'Razón y Tradición',
    layer3Title: '3. Síntesis Editorial y Frutos Espirituales',
    layer3Badge: 'Guía Editorial',
    quranHeading: 'Del Sagrado Corán (recitado automáticamente por Sheikh Muhammad Jibril)',
    hadithHeading: 'De la Sunnah Auténtica',
    fruitsHeading: 'Frutos Prácticos en la Vida Diaria',
    referencesHeading: 'Referencias Verificadas',
    exportImage: 'Imagen',
    exportPdf: 'PDF',
    openStudio: 'Estudio',
    copyText: 'Copiar',
    copied: 'Copiado',
    prevChapter: 'Anterior',
    nextChapter: 'Siguiente',
    chapterOf: 'de',
    jibrilAutoNote: 'Pulsa reproducir una vez para escuchar la recitación coránica y la explicación continua.',
    noResults: 'No se encontraron capítulos.',
    resetSearch: 'Mostrar todo',
    chaptersCountLabel: 'capítulos verificados',
    scholarsBannerTitle: 'Biblioteca de Grandes Eruditos de Al-Azhar',
    scholarsBannerDesc: 'Explora las enciclopedias completas de los grandes imanes de la moderación islámica.',
    openScholarsLibrary: 'Abrir Biblioteca de Eruditos',
  },
  fr: {
    badge: 'Encyclopédie de la Croyance Modérée d’Al-Azhar · Texte, Raison & Synthèse',
    heading: 'Croyance et Sciences de la Foi — Voie du Juste Milieu d’Al-Azhar',
    subheading:
      'Étude approfondie des Six Piliers de la Foi, des traités classiques sunnites et du destin, des épreuves et de l’intimité avec Dieu.',
    methodologyBannerTitle: 'Séparation Rigoureuse en 3 Niveaux',
    methodologyBannerDesc:
      'Chaque chapitre distingue : (1) Preuves scripturaires originales (Coran & Sahih), (2) Preuves rationnelles et savants d’Al-Azhar, (3) Synthèse éditoriale et fruits spirituels.',
    searchPlaceholder: 'Rechercher piliers de la foi, Tahawiyyah, destin, épreuves...',
    allModules: 'Toutes les sections',
    modulePillars: 'Six Piliers de la Foi',
    moduleTexts: 'Traités de Croyance',
    moduleDestiny: 'Destin & Proximité de Dieu',
    layer1Title: '1. Preuves Scripturaires Originales (Coran & Sunnah)',
    layer1Badge: 'Texte Authentique',
    layer2Title: '2. Preuve Rationnelle & Tradition d’Al-Azhar',
    layer2Badge: 'Raison & Savants',
    layer3Title: '3. Synthèse Éditoriale & Fruits dans la Vie',
    layer3Badge: 'Guide Éditorial',
    quranHeading: 'Du Saint Coran (récité automatiquement par Cheikh Muhammad Jibril)',
    hadithHeading: 'De la Sunnah Authentique',
    fruitsHeading: 'Fruits Spirituels au Quotidien',
    referencesHeading: 'Références Académiques Vérifiées',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    copyText: 'Copier',
    copied: 'Copié',
    prevChapter: 'Précédent',
    nextChapter: 'Suivant',
    chapterOf: 'sur',
    jibrilAutoNote: 'Appuyez une fois sur Lecture pour la récitation coranique suivie de la narration continue.',
    noResults: 'Aucun chapitre trouvé.',
    resetSearch: 'Afficher tout',
    chaptersCountLabel: 'chapitres vérifiés',
    scholarsBannerTitle: 'Bibliothèque des Grands Savants d’Al-Azhar',
    scholarsBannerDesc: 'Découvrez les œuvres des grands imams du juste milieu dans la bibliothèque dédiée.',
    openScholarsLibrary: 'Ouvrir la Bibliothèque',
  },
  nl: {
    badge: 'Al-Azhar Geloofsleer Encyclopedie · Schrift, Rede & Redactie Gescheiden',
    heading: 'Geloofsleer & Fundamenten van Iman — Al-Azhar Middenweg',
    subheading:
      'Geverifieerde hoofdstukken over de Zes Zuilen van Iman, klassieke soennitische geloofsleer, lotsbestemming en nabijheid tot God.',
    methodologyBannerTitle: 'Drie Gescheiden Kennisniveaus',
    methodologyBannerDesc:
      'Elk hoofdstuk scheidt: (1) Originele Koran en Sahih Hadith, (2) Rationele bewijzen van Al-Azhar-geleerden, (3) Redactionele uitleg en dagelijkse vruchten.',
    searchPlaceholder: 'Zoek in de zes zuilen, Tahawiyyah, Qadar, beproevingen...',
    allModules: 'Alle delen',
    modulePillars: 'Zes Zuilen van Iman',
    moduleTexts: 'Klassieke Geloofsteksten',
    moduleDestiny: 'Lot, Beproeving & Nabijheid',
    layer1Title: '1. Schriftuurlijk Bewijs (Koran & Authentieke Sunnah)',
    layer1Badge: 'Originele Tekst',
    layer2Title: '2. Rationeel Bewijs & Al-Azhar Traditie',
    layer2Badge: 'Rede & Geleerden',
    layer3Title: '3. Redactionele Toelichting & Spirituele Vruchten',
    layer3Badge: 'Redactionele Gids',
    quranHeading: 'Uit de Edele Koran (automatisch gereciteerd door Sheikh Muhammad Jibril)',
    hadithHeading: 'Uit de Authentieke Sunnah',
    fruitsHeading: 'Vruchten in het Dagelijks Leven',
    referencesHeading: 'Geverifieerde Bronnen',
    exportImage: 'Afbeelding',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    copyText: 'Kopiëren',
    copied: 'Gekopieerd',
    prevChapter: 'Vorige',
    nextChapter: 'Volgende',
    chapterOf: 'van',
    jibrilAutoNote: 'Één tik op Afspelen leest Koranverzen met Sheikh Muhammad Jibril gevolgd door volledige audio.',
    noResults: 'Geen resultaten gevonden.',
    resetSearch: 'Toon alles',
    chaptersCountLabel: 'geverifieerde hoofdstukken',
    scholarsBannerTitle: 'Bibliotheek van Grote Al-Azhar Geleerden',
    scholarsBannerDesc: 'Lees de volledige encyclopedieën van vooraanstaande gematigde geleerden.',
    openScholarsLibrary: 'Open Geleerdenbibliotheek',
  },
  de: {
    badge: 'Al-Azhar Enzyklopädie der Glaubenslehre · Schrift, Vernunft & Redaktion',
    heading: 'Glaubenslehre & Grundlagen des Iman — Ausgewogener Al-Azhar-Weg',
    subheading:
      'Fundierte Kapitel über die sechs Säulen des Glaubens, klassische sunnitische Glaubenswerke sowie Bestimmung, Prüfung und Gottesnähe.',
    methodologyBannerTitle: 'Klare Trennung in 3 Ebenen',
    methodologyBannerDesc:
      'Jedes Kapitel trennt: (1) Authentische Koran- und Hadith-Belege, (2) Rationale Beweise und Al-Azhar-Gelehrsamkeit, (3) Redaktionelle Erläuterung und Lebenspraxis.',
    searchPlaceholder: 'Suche nach Glaubenssäulen, Tahawiyya, Qadar, Prüfungen...',
    allModules: 'Alle Bereiche',
    modulePillars: 'Sechs Säulen des Glaubens',
    moduleTexts: 'Klassische Glaubenswerke',
    moduleDestiny: 'Bestimmung & Gottesnähe',
    layer1Title: '1. Schriftliche Belege (Koran & Authentische Sunna)',
    layer1Badge: 'Originaltext',
    layer2Title: '2. Rationaler Beweis & Al-Azhar-Methodik',
    layer2Badge: 'Vernunft & Tradition',
    layer3Title: '3. Redaktionelle Einordnung & Geistliche Früchte',
    layer3Badge: 'Redaktionelle Führung',
    quranHeading: 'Aus dem Edlen Koran (automatisch rezitiert von Scheich Muhammad Jibril)',
    hadithHeading: 'Aus der authentischen Sunna',
    fruitsHeading: 'Früchte dieses Glaubens im Alltag',
    referencesHeading: 'Geprüfte Quellen',
    exportImage: 'Bild',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    copyText: 'Kopieren',
    copied: 'Kopiert',
    prevChapter: 'Zurück',
    nextChapter: 'Weiter',
    chapterOf: 'von',
    jibrilAutoNote: 'Ein Klick auf Abspielen rezitiert Koranverse mit Scheich Muhammad Jibril und liest nahtlos weiter.',
    noResults: 'Keine passenden Kapitel gefunden.',
    resetSearch: 'Alle anzeigen',
    chaptersCountLabel: 'geprüfte Kapitel',
    scholarsBannerTitle: 'Bibliothek der großen Al-Azhar-Gelehrten',
    scholarsBannerDesc: 'Vertiefen Sie sich in die Werke der großen Imame der Mäßigung.',
    openScholarsLibrary: 'Gelehrtenbibliothek öffnen',
  },
  tr: {
    badge: 'El-Ezher Orta Yol Akaid Ansiklopedisi · Nakil, Akıl ve Açıklama Ayrımı',
    heading: 'Akaid ve İman Esasları — Ehl-i Sünnet ve El-Ezher Metodolojisi',
    subheading:
      'İmanın altı şartı, klasik Ehl-i Sünnet akaid metinleri, kader, imtihan ve Allah’a yakınlık üzerine kaynaklı ve dengeli bölümler.',
    methodologyBannerTitle: 'Üç Katmanlı İlmî Disiplin',
    methodologyBannerDesc:
      'Her bölümde: (1) Kur’an ve Sahih Sünnetten naklî deliller, (2) Aklî ve fıtrî deliller ile Ezher âlimlerinin izahı, (3) Günlük hayata yansıyan özet ayrı sunulur.',
    searchPlaceholder: 'İman esasları, Tahaviye, Cevheretü’t-Tevhid, kader, imtihan ara...',
    allModules: 'Tüm Bölümler',
    modulePillars: 'İmanın Altı Şartı',
    moduleTexts: 'Klasik Akaid Metinleri',
    moduleDestiny: 'Kader, İmtihan ve Muhabbet',
    layer1Title: '1. Naklî Deliller (Kur’an-ı Kerim ve Sahih Sünnet)',
    layer1Badge: 'Kaynaklı Asıl Metin',
    layer2Title: '2. Aklî Deliller ve Dengeli Ezher Yaklaşımı',
    layer2Badge: 'Akıl ve İlmî Miras',
    layer3Title: '3. Sadeleştirme ve İmanın Günlük Hayata Etkisi',
    layer3Badge: 'Editöryal Açıklama',
    quranHeading: 'Kur’an-ı Kerim’den (Dinle tuşunda Şeyh Muhammed Cibril tilavetiyle)',
    hadithHeading: 'Sahih Sünnetten',
    fruitsHeading: 'Bu İman Esasının Hayata Meyveleri',
    referencesHeading: 'Onaylı Kaynaklar',
    exportImage: 'Görsel',
    exportPdf: 'PDF',
    openStudio: 'Stüdyo',
    copyText: 'Kopyala',
    copied: 'Kopyalandı',
    prevChapter: 'Önceki',
    nextChapter: 'Sonraki',
    chapterOf: '/',
    jibrilAutoNote: 'Dinle’ye tek dokunuşla ayetler Şeyh Muhammed Cibril’in sesiyle okunur ve anlatım kesintisiz sürer.',
    noResults: 'Aramanızla eşleşen bölüm bulunamadı.',
    resetSearch: 'Tümünü Göster',
    chaptersCountLabel: 'kaynaklı bölüm',
    scholarsBannerTitle: 'Büyük Ezher Âlimleri Kütüphanesi',
    scholarsBannerDesc: 'Ahmed et-Tayyib, Şeltut, Muhammed Gazali, İmam Gazali ve Şaravi ansiklopedilerini inceleyin.',
    openScholarsLibrary: 'Âlimler Kütüphanesini Aç',
  },
  id: {
    badge: 'Ensiklopedia Akidah Wasathiyah Al-Azhar · Pemisahan Nash, Akal & Ringkasan',
    heading: 'Akidah & Ilmu Iman — Manhaj Wasathiyah Al-Azhar',
    subheading:
      'Kajian lengkap dan terverifikasi tentang Enam Rukun Iman, kitab-kitab akidah Ahlussunnah Al-Azhar, serta takdir, ujian, dan kedekatan kepada Allah.',
    methodologyBannerTitle: 'Standar Pemisahan 3 Lapisan Ilmiah',
    methodologyBannerDesc:
      'Setiap bab memisahkan: (1) Dalil Naqli asli dari Al-Qur’an & Hadis Sahih, (2) Dalil Aqli & rujukan ulama Al-Azhar, (3) Penjelasan praktis & buah keimanan sehari-hari.',
    searchPlaceholder: 'Cari Rukun Iman, Tahawiyah, Jauharatut Tauhid, takdir, ujian...',
    allModules: 'Semua Bagian',
    modulePillars: 'Enam Rukun Iman',
    moduleTexts: 'Kitab Akidah Al-Azhar',
    moduleDestiny: 'Takdir, Ujian & Cinta Allah',
    layer1Title: '1. Dalil Naqli Asli (Al-Qur’an & Sunnah Sahih)',
    layer1Badge: 'Teks Wahyu Terverifikasi',
    layer2Title: '2. Dalil Aqli & Manhaj Wasathiyah Al-Azhar',
    layer2Badge: 'Akal Sehat & Ulama',
    layer3Title: '3. Penjelasan Ringkas & Buah Iman dalam Kehidupan',
    layer3Badge: 'Penjelasan Editorial',
    quranHeading: 'Dari Al-Qur’an (otomatis dibacakan Syekh Muhammad Jibril saat diputar)',
    hadithHeading: 'Dari Sunnah Sahih',
    fruitsHeading: 'Buah Keimanan dalam Kehidupan Sehari-hari',
    referencesHeading: 'Referensi Ilmiah Terverifikasi',
    exportImage: 'Gambar',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    copyText: 'Salin',
    copied: 'Tersalin',
    prevChapter: 'Sebelumnya',
    nextChapter: 'Berikutnya',
    chapterOf: 'dari',
    jibrilAutoNote: 'Tekan Putar sekali: ayat dibacakan oleh Syekh Muhammad Jibril lalu dilanjutkan narasi penuh.',
    noResults: 'Tidak ada bab yang cocok dengan pencarian Anda.',
    resetSearch: 'Tampilkan Semua',
    chaptersCountLabel: 'bab ilmiah terverifikasi',
    scholarsBannerTitle: 'Perpustakaan Ulama Besar Al-Azhar',
    scholarsBannerDesc: 'Pelajari ensiklopedia Imam Besar Ahmed Al-Tayeb, Syekh Syaltut, Muhammad al-Ghazali, dan Imam al-Ghazali.',
    openScholarsLibrary: 'Buka Perpustakaan Ulama',
  },
  it: {
    badge: 'Enciclopedia del Credo Moderato di Al-Azhar · Scrittura, Ragione & Guida',
    heading: 'Credo e Fondamenti della Fede — Via Equilibrata di Al-Azhar',
    subheading:
      'Studio approfondito e verificato dei Sei Pilastri della Fede, dei trattati classici sunniti e del destino, delle prove e della vicinanza a Dio.',
    methodologyBannerTitle: 'Separazione Rigorosa in 3 Livelli',
    methodologyBannerDesc:
      'Ogni capitolo distingue: (1) Testo originale del Corano e della Sunnah autentica, (2) Prove razionali e studiosi di Al-Azhar, (3) Sintesi editoriale e frutti spirituali.',
    searchPlaceholder: 'Cerca pilastri della fede, Tahawiyyah, destino, prove...',
    allModules: 'Tutte le sezioni',
    modulePillars: 'Sei Pilastri della Fede',
    moduleTexts: 'Trattati del Credo',
    moduleDestiny: 'Destino e Vicinanza a Dio',
    layer1Title: '1. Prove Scritturali Originali (Corano & Sunnah)',
    layer1Badge: 'Testo Verificato',
    layer2Title: '2. Prova Razionale e Tradizione di Al-Azhar',
    layer2Badge: 'Ragione e Studiosi',
    layer3Title: '3. Sintesi Editoriale e Frutti nella Vita',
    layer3Badge: 'Guida Editoriale',
    quranHeading: 'Dal Sacro Corano (recitato automaticamente da Sheikh Muhammad Jibril)',
    hadithHeading: 'Dalla Sunnah Autentica',
    fruitsHeading: 'Frutti Quotidiani di Questa Fede',
    referencesHeading: 'Riferimenti Verificati',
    exportImage: 'Immagine',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    copyText: 'Copia',
    copied: 'Copiato',
    prevChapter: 'Precedente',
    nextChapter: 'Successivo',
    chapterOf: 'di',
    jibrilAutoNote: 'Tocca Riproduci una sola volta: i versetti coranici sono recitati da Sheikh Muhammad Jibril seguiti dalla narrazione.',
    noResults: 'Nessun capitolo trovato.',
    resetSearch: 'Mostra tutto',
    chaptersCountLabel: 'capitoli verificati',
    scholarsBannerTitle: 'Biblioteca dei Grandi Studiosi di Al-Azhar',
    scholarsBannerDesc: 'Esplora le opere complete dei grandi imam della moderazione islamica.',
    openScholarsLibrary: 'Apri Biblioteca Studiosi',
  },
};

export const AQIDAH_CHAPTERS: AqidahChapter[] = [
  // =========================================================================
  // MODULE 1: THE SIX PILLARS OF IMAN (أركان الإيمان الستة)
  // =========================================================================
  {
    id: 'iman-allah',
    order: 1,
    moduleId: 'pillars',
    title: {
      ar: 'الركن الأول: الإيمان بالله تعالى وتوحيده ومعرفة كماله',
      en: 'First Pillar: Belief in Allah, His Oneness & Perfection',
      es: 'Primer Pilar: La Fe en Dios, Su Unicidad y Perfección',
      fr: 'Premier Pilier : La Foi en Dieu, Son Unicité et Sa Perfection',
      nl: 'Eerste Zuil: Geloof in Allah, Zijn Eenheid en Volmaaktheid',
      de: 'Erste Säule: Glaube an Allah, Seine Einheit und Vollkommenheit',
      tr: 'Birinci Şart: Allah’a İman, Tevhid ve Kemal Sıfatları',
      id: 'Rukun Pertama: Iman kepada Allah, Tauhid & Kesempurnaan-Nya',
      it: 'Primo Pilastro: Fede in Dio, Sua Unicità e Perfezione',
    },
    subtitleAr: 'أصل الأصول ومصدر الطمأنينة والرحمة — توحيد الذات والصفات والأفعال والعبادة',
    subtitleEn: 'The root of all faith and inner tranquility—affirming Divine Oneness, Perfection, and Worship',
    quranEvidences: [
      {
        surah: 2,
        ayah: 255,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText:
          'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        translationEn:
          'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth... And He is the Most High, the Most Great.',
      },
      {
        surah: 42,
        ayah: 11,
        surahNameAr: 'سورة الشورى',
        surahNameEn: 'Surah Ash-Shura',
        arabicText: 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ',
        translationEn: 'There is nothing whatever like unto Him, and He is the All-Hearing, the All-Seeing.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال جبريل عليه السلام للنبي ﷺ: «فأخبرني عن الإيمان»، قال: «أن تؤمن بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وتؤمن بالقدر خيره وشره». قال: صدقت.',
      translationEn:
        'Angel Jibril asked the Prophet ﷺ: “Tell me about Iman (faith).” He replied: “It is to believe in Allah, His angels, His books, His messengers, the Last Day, and to believe in divine decree—both its good and its hardship.” Jibril said: “You have spoken the truth.”',
      narratorAr: 'عمر بن الخطاب رضي الله عنه',
      narratorEn: 'Umar ibn al-Khattab (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم — كتاب الإيمان، حديث رقم ٨ (حديث جبريل الشهير)',
      sourceEn: 'Sahih Muslim — Book of Faith, Hadith #8 (Hadith of Jibril)',
      gradeAr: 'صحيح متفق على تلقّيه بالقبول',
      gradeEn: 'Sahih (Authentic)',
    },
    rationalProofTitleAr: 'الدليل العقلي والفطري على وجود الله ووحدانيته (منهج الأزهر وأهل السنة)',
    rationalProofTitleEn: 'Rational & Fitrah Proofs of God’s Existence and Oneness (Al-Azhar Methodology)',
    rationalProofParagraphsAr: [
      'يُقرّر علماء الأزهر وأهل السنة (كالإمام أبي الحسن الأشعري والإمام أبي منصور الماتريدي والإمام الغزالي والشيخ إبراهيم الباجوري) أن الإيمان بالله لا يصادم العقل بل هو أصدق ما يهتدي إليه العقل السليم والفطرة الصافية؛ فكل ما في هذا الكون من كائنات ومجرات وخلايا حية «ممكن الوجود» يطرأ عليه الحدوث والتغيّر والنقص، والممكن لا يرجّح وجوده بنفسه، فلا بد من «واجب الوجود» قديمٍ أزليٍّ قائمٍ بنفسه لا يحتاج إلى غيره، وهو الله الحي القيوم.',
      'أما «دليل الإتقان والعناية» (التصميم المحكم) فيكشف أن انسجام القوانين الكونية ودقّة الخلق من الذرّة إلى المجرّة يدلّ على خالق عالمٍ قديرٍ مريدٍ حكيم؛ وأما «دليل التمانع» القرآني في قوله تعالى: ﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾ فيثبت بالعقل القاطع استحالة تعدد الآلهة، لأن تعدد الإرادات المطلقة يوجب التصادم أو عجز أحدهما، والعاجز لا يكون إلهاً.',
      'وقد جمع أهل السنة بين التنزيه والإثبات في القاعدة القرآنية الجامعة: ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾، فنُثبت لله تعالى كل صفات الكمال اللائقة بجلاله من العلم والقدرة والإرادة والحياة والسمع والبصر والرحمة، مع تنزيهه الكامل عن مشابهة الحوادث أو التجسيم أو النقص، وهو المنهج الوسطي الذي توارثه الأزهر الشريف قرناً بعد قرن.',
    ],
    rationalProofParagraphsEn: [
      'Sunni and Al-Azhar theologians (including al-Ash‘ari, al-Maturidi, al-Ghazali, and al-Bajuri) affirm that faith in Allah harmonizes fully with sound reason and innate human nature (fitrah). Everything in the universe is contingent, changing, and dependent—and what is contingent cannot bring itself into existence without a Necessary Being (Wajib al-Wujud) who is eternal, self-subsisting, and completely independent.',
      'The proof of precision and care (dalil al-‘inayah) demonstrates from the finely tuned laws of nature that the Creator possesses perfect knowledge, power, will, and wisdom; while the Quranic proof of mutual exclusion (dalil al-tamanu‘) proves the logical impossibility of multiple supreme deities.',
      'Mainstream Sunni theology balances transcendence and affirmation through Surah Ash-Shura (42:11): affirming every attribute of divine perfection—Life, Knowledge, Power, Will, Hearing, Sight, and Mercy—while freeing Allah completely from any resemblance to created beings.',
    ],
    editorialSummaryAr:
      'الإيمان بالله ليس مجرد معلومة ذهنية تُحفظ في الكتب، بل هو علاقة حياة حية مع خالق رحيم سميع قريب؛ يراك حين تقوم وتقلّبك في الساجدين، ويعلم ما في قلبك قبل أن تنطق به، فيتحوّل التوحيد في قلبك إلى طمأنينة عميقة وتحرّر من الخوف من المخلوقين.',
    editorialSummaryEn:
      'Faith in Allah is not merely an abstract philosophical proposition—it is a living relationship of love, hope, and serenity with a Merciful, Near Creator who frees your heart from anxiety and fear of creation.',
    spiritualFruitsAr: [
      'التحرّر النفسي الكامل: من عَبد الله وحده لا يُستعبَد لخوف من بشر ولا لقلق على رزق.',
      'السكينة عند الشدائد: لأنك تعلم أن الأمر كله بيد «الحي القيوم» الذي لا تأخذه سنة ولا نوم.',
      'مراقبة الله في السر والعلن بدافع المحبة والحياء لا بدافع الرعب المجرد.',
      'توحيد القصد والوجهة في العمل والحياة، فيبارك الله في الخطوات والأوقات.',
    ],
    spiritualFruitsEn: [
      'Inner freedom from fear of people or anxiety over provision.',
      'Calm resilience in hardship, knowing all affairs rest with the Ever-Living Sustainer.',
      'Integrity in private and public motivated by love and reverence.',
      'Clarity of purpose in work, family, and daily choices.',
    ],
    summaryByLocale: {
      ar: 'أصل الأصول: إثبات وجود الله ووحدانيته وكماله بالدليل القرآني والنبوي والعقل السليم، مع تنزيهه التام عن مشابهة المخلوقات.',
      en: 'The foundation of faith: affirming Allah’s Existence, Oneness, and Perfection through Quran, Sunnah, and sound reason.',
      es: 'La base de la fe: afirmar la Existencia, Unicidad y Perfección de Dios mediante el Corán, la Sunnah y la razón.',
      fr: 'Le fondement de la foi : affirmer l’Existence, l’Unicité et la Perfection de Dieu par le Coran, la Sunnah et la raison.',
      nl: 'De basis van het geloof: Allahs Bestaan, Eenheid en Volmaaktheid bevestigen vanuit Koran, Sunnah en gezond verstand.',
      de: 'Das Fundament des Glaubens: Allahs Existenz, Einheit und Vollkommenheit durch Koran, Sunna und Vernunft bezeugen.',
      tr: 'İmanın temeli: Kur’an, Sünnet ve selim akıl ile Allah’ın varlığını, birliğini ve kemal sıfatlarını tasdik etmek.',
      id: 'Fondasi iman: menetapkan wujud, keesaan, dan kesempurnaan Allah melalui Al-Qur’an, Sunnah, dan akal sehat.',
      it: 'Il fondamento della fede: affermare l’Esistenza, l’Unicità e la Perfezione di Dio con Corano, Sunnah e ragione.',
    },
    references: [
      {
        bookAr: 'العقيدة الطحاوية (متن بيان عقيدة أهل السنة والجماعة)',
        bookEn: 'Al-Aqidah al-Tahawiyyah',
        authorAr: 'الإمام أبو جعفر الطحاوي',
        authorEn: 'Imam Abu Ja‘far al-Tahawi',
        eraAr: 'ت ٣٢١ هـ',
        eraEn: 'd. 321 AH',
      },
      {
        bookAr: 'تحفة المريد شرح جوهرة التوحيد',
        bookEn: 'Tuhfat al-Murid on Jawharat al-Tawhid',
        authorAr: 'الإمام الأكبر الشيخ إبراهيم الباجوري (شيخ الأزهر)',
        authorEn: 'Grand Imam Ibrahim al-Bajuri (Al-Azhar)',
        eraAr: 'ت ١٢٧٧ هـ',
        eraEn: 'd. 1277 AH',
      },
      {
        bookAr: 'الإسلام عقيدة وشريعة',
        bookEn: 'Al-Islam: Creed and Law',
        authorAr: 'الإمام الأكبر الشيخ محمود شلتوت (شيخ الأزهر)',
        authorEn: 'Grand Imam Mahmoud Shaltout (Al-Azhar)',
        eraAr: 'ت ١٩٦٣ م',
        eraEn: 'd. 1963 CE',
      },
    ],
    studioQuoteAr: 'التوحيد الخالص يحرّر القلب من خوف المخلوقين، ويملأ النفس أنساً بالحي القيوم الذي لا تأخذه سنة ولا نوم.',
    studioQuoteEn: 'Pure monotheism frees the heart from fear of creation and fills the soul with serenity in the Ever-Living Sustainer.',
    keywords: ['التوحيد', 'الإيمان بالله', 'وجود الله', 'آية الكرسي', 'واجب الوجود', 'صفات الله', 'التنزيه', 'أركان الإيمان'],
  },

  {
    id: 'iman-angels',
    order: 2,
    moduleId: 'pillars',
    title: {
      ar: 'الركن الثاني: الإيمان بالملائكة الكرام ووظائفهم',
      en: 'Second Pillar: Belief in the Noble Angels & Their Roles',
      es: 'Segundo Pilar: La Fe en los Nobles Ángeles',
      fr: 'Deuxième Pilier : La Foi aux Nobles Anges',
      nl: 'Tweede Zuil: Geloof in de Edele Engelen',
      de: 'Zweite Säule: Glaube an die edlen Engel',
      tr: 'İkinci Şart: Meleklere İman ve Vazifeleri',
      id: 'Rukun Kedua: Iman kepada Para Malaikat',
      it: 'Secondo Pilastro: Fede nei Nobili Angeli',
    },
    subtitleAr: 'عالم النور والطاعة الكاملة — الوحي، الحفظ، الكرام الكاتبون، والاستغفار للمؤمنين',
    subtitleEn: 'The realm of light and pure obedience—revelation, guardianship, recording, and praying for believers',
    quranEvidences: [
      {
        surah: 2,
        ayah: 285,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText:
          'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ',
        translationEn:
          'The Messenger has believed in what was revealed to him from his Lord, and so have the believers. All of them have believed in Allah and His angels and His books and His messengers.',
      },
      {
        surah: 40,
        ayah: 7,
        surahNameAr: 'سورة غافر',
        surahNameEn: 'Surah Ghafir',
        arabicText:
          'الَّذِينَ يَحْمِلُونَ الْعَرْشَ وَمَنْ حَوْلَهُ يُسَبِّحُونَ بِحَمْدِ رَبِّهِمْ وَيُؤْمِنُونَ بِهِ وَيَسْتَغْفِرُونَ لِلَّذِينَ آمَنُوا رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ',
        translationEn:
          'Those angels who carry the Throne and those around it exalt Allah with praise of their Lord and believe in Him and ask forgiveness for those who have believed: “Our Lord, You have encompassed all things in mercy and knowledge...”',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «خُلِقَتِ الْمَلَائِكَةُ مِنْ نُورٍ، وَخُلِقَ الْجَانُّ مِنْ مَارِجٍ مِنْ نَارٍ، وَخُلِقَ آدَمُ مِمَّا وُصِفَ لَكُمْ».',
      translationEn:
        'The Messenger of Allah ﷺ said: “The angels were created from light, the jinn were created from smokeless fire, and Adam was created from that which has been described to you.”',
      narratorAr: 'أم المؤمنين عائشة رضي الله عنها',
      narratorEn: 'Mother of the Believers Aisha (may Allah be pleased with her)',
      sourceAr: 'صحيح مسلم — كتاب الزهد والرقائق، حديث رقم ٢٩٩٦',
      sourceEn: 'Sahih Muslim — Book of Asceticism, Hadith #2996',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    rationalProofTitleAr: 'التأصيل العلمي والعقلي لعالم الملائكة في العقيدة السنية',
    rationalProofTitleEn: 'Scholarly & Rational Understanding of the Angelic Realm',
    rationalProofParagraphsAr: [
      'يُبيّن علماء العقيدة أن حواس الإنسان محدودة النطاق؛ فالإنسان لا يرى بأمّ عينه الكهرباء ولا موجات الصوت ولا الجاذبية ومع ذلك يجزم بوجودها لآثارها وللخبر الصادق. وعالم الملائكة من «السمعيات والغيبيات» التي لا يحيلها العقل بل يصدق بها بناءً على صدق الوحي المعصوم.',
      'والملائكة عباد مكرمون مخلوقون من نور، لا يأكلون ولا يشربون ولا يُوصفون بذكورة ولا أنوثة، ولا يعصون الله ما أمرهم ويفعلون ما يؤمرون. ومن أشهر من وردت أسماؤهم ووظائفهم في النصوص الصحيحة: جبريل عليه السلام أمين الوحي، وميكائيل الموكل بالقطر والرزق، وإسرافيل الموكل بالنفخ في الصور، وملك الموت، ومالك خازن النار، ورضوان خازن الجنة، وحملة العرش، والملائكة الحفظة، والكرام الكاتبون، وملائكة الرحمة الذين يحفّون مجالس الذكر والعلم.',
      'وليس الملائكة شركاء لله ولا أعواناً لحاجةٍ — تعالى الله عن ذلك — وإنما هم مظهر لعظمة ملكوته وحكمته في تسخير الكون بأسباب ونظام بديع.',
    ],
    rationalProofParagraphsEn: [
      'Islamic theologians note that human senses are bounded—even in the physical world we affirm invisible forces like radio waves and gravity through reliable evidence. The angelic realm belongs to revealed unseen realities (sam‘iyyat) that sound reason welcomes upon confirmed revelation.',
      'Angels are honored servants created from light who never disobey Allah. Among those named in authentic scripture are Jibril (entrusted with revelation), Mika’il (provision and rain), Israfil (sounding the Trumpet), the Angel of Death, the Bearers of the Throne, the Noble Recorders, and the angels of mercy who surround gatherings of remembrance and knowledge.',
      'Allah is utterly independent of them; their service manifests the majestic order and beauty of His dominion.',
    ],
    editorialSummaryAr:
      'حين تستشعر أن الكون مملوء بملائكة رحمة تسبّح الله وتستغفر للمؤمنين وتحفّك حين تقرأ القرآن أو تطلب العلم أو تصلي في الفجر، يزول عن قلبك شعور الوحشة والوحدة، وتستحي أن تكتب ملائكتك الكرام إلا ما يسرّك أن تلقى الله به.',
    editorialSummaryEn:
      'Knowing that angels of mercy pray for believers and surround gatherings of remembrance replaces loneliness with quiet dignity and inspires mindful speech and action.',
    spiritualFruitsAr: [
      'شعور عميق بالأنس والطمأنينة: فحملة العرش يستغفرون للمؤمنين والتائبين.',
      'استقامة اللسان والقلب استحياءً من الكرام الكاتبين الذين يكتبون الخير ويُمهلون في السيئة.',
      'الحرص على طهارة البيت وذكر الله فيه وتلاوة القرآن لتنزل فيه ملائكة الرحمة والسكينة.',
      'محبة طلب العلم؛ فقد ثبت أن الملائكة تضع أجنحتها لطالب العلم رضاً بما يصنع.',
    ],
    spiritualFruitsEn: [
      'Deep comfort knowing the Throne-bearers pray for believers.',
      'Mindful speech and honesty out of respect for the Noble Recorders.',
      'Keeping homes filled with remembrance, Quran, and peace.',
      'Love of learning, honored by the angels.',
    ],
    summaryByLocale: {
      ar: 'الإيمان بالملائكة المخلوقين من نور ووظائفهم في الوحي والحفظ والرحمة والاستغفار للمؤمنين.',
      en: 'Believing in the angels created from light and their roles in revelation, mercy, guardianship, and prayer for believers.',
      es: 'Creer en los ángeles creados de luz y sus funciones de revelación, misericordia y protección.',
      fr: 'Croire aux anges créés de lumière et à leurs missions de révélation, miséricorde et protection.',
      nl: 'Geloven in de engelen geschapen uit licht en hun taken in openbaring, barmhartigheid en bescherming.',
      de: 'Der Glaube an die aus Licht erschaffenen Engel und ihre Aufgaben in Offenbarung und Barmherzigkeit.',
      tr: 'Nurdan yaratılan meleklere, vahiy, rahmet ve müminler için istiğfar vazifelerine iman.',
      id: 'Beriman kepada malaikat yang diciptakan dari cahaya beserta tugas wahyu, rahmat, dan penjagaan.',
      it: 'Credere negli angeli creati di luce e nei loro ruoli di rivelazione, misericordia e protezione.',
    },
    references: [
      {
        bookAr: 'عقيدة المسلم',
        bookEn: 'The Muslim’s Creed (Aqidat al-Muslim)',
        authorAr: 'الشيخ محمد الغزالي',
        authorEn: 'Sheikh Muhammad al-Ghazali',
        eraAr: 'ت ١٩٩٦ م',
        eraEn: 'd. 1996 CE',
      },
      {
        bookAr: 'شرح العقيدة الطحاوية (المقرّر الأزهري)',
        bookEn: 'Al-Azhar Commentary on al-Tahawiyyah',
        authorAr: 'علماء الأزهر الشريف',
        authorEn: 'Scholars of Al-Azhar',
        eraAr: 'معتمد أزهرياً',
        eraEn: 'Al-Azhar Verified',
      },
    ],
    studioQuoteAr: 'لست وحدك في هذا الكون؛ فحملة العرش ومن حوله يستغفرون للمؤمنين والتائبين، وملائكة الرحمة تحفّ كل مجلس ذكر وعلم.',
    studioQuoteEn: 'You are never alone: the angels around the Throne pray for believers, and angels of mercy gather wherever God is remembered.',
    keywords: ['الملائكة', 'جبريل', 'ميكائيل', 'إسرافيل', 'الكرام الكاتبون', 'حملة العرش', 'أركان الإيمان'],
  },

  {
    id: 'iman-books',
    order: 3,
    moduleId: 'pillars',
    title: {
      ar: 'الركن الثالث: الإيمان بالكتب السماوية وهيمنة القرآن الكريم',
      en: 'Third Pillar: Belief in the Revealed Books & Preservation of the Quran',
      es: 'Tercer Pilar: La Fe en los Libros Revelados y el Sagrado Corán',
      fr: 'Troisième Pilier : La Foi aux Livres Révélés et au Saint Coran',
      nl: 'Derde Zuil: Geloof in de Geopenbaarde Boeken en de Edele Koran',
      de: 'Dritte Säule: Glaube an die offenbarten Bücher und den Koran',
      tr: 'Üçüncü Şart: İlahî Kitaplara İman ve Kur’an-ı Kerim',
      id: 'Rukun Ketiga: Iman kepada Kitab-Kitab Allah & Al-Qur’an',
      it: 'Terzo Pilastro: Fede nei Libri Rivelati e nel Sacro Corano',
    },
    subtitleAr: 'وحدة الهداية الإلهية عبر التاريخ — الصحف، التوراة، الزبور، الإنجيل، والقرآن المحفوظ',
    subtitleEn: 'The continuity of divine guidance—Scrolls of Ibrahim, Torah, Psalms, Gospel, and the preserved Quran',
    quranEvidences: [
      {
        surah: 5,
        ayah: 48,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText:
          'وَأَنْزَلْنَا إِلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ مِنَ الْكِتَابِ وَمُهَيْمِنًا عَلَيْهِ',
        translationEn:
          'And We have revealed to you, [O Muhammad], the Book in truth, confirming that which preceded it of the Scripture and as a guardian and criterion over it.',
      },
      {
        surah: 15,
        ayah: 9,
        surahNameAr: 'سورة الحجر',
        surahNameEn: 'Surah Al-Hijr',
        arabicText: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
        translationEn: 'Indeed, it is We who sent down the Reminder (the Quran), and indeed, We will be its Guardian.',
      },
    ],
    hadithEvidence: {
      arabicText: 'قال رسول الله ﷺ: «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ».',
      translationEn: 'The Messenger of Allah ﷺ said: “The best among you are those who learn the Quran and teach it.”',
      narratorAr: 'عثمان بن عفان رضي الله عنه',
      narratorEn: 'Uthman ibn Affan (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب فضائل القرآن، حديث رقم ٥٠٢٧',
      sourceEn: 'Sahih al-Bukhari — Book of Virtues of the Quran, Hadith #5027',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    rationalProofTitleAr: 'الحكمة العقلية والمنهج الأزهري في الإيمان بالكتب السماوية',
    rationalProofTitleEn: 'Wisdom & Al-Azhar Perspective on Divine Scriptures',
    rationalProofParagraphsAr: [
      'يقرّر العقل السليم أن من رحمة الخالق بعباده ألا يتركهم حائرين بلا هداية؛ فكما وهبهم العقل ليدركوا الكون، أرسل إليهم الكتب السماوية لتبيّن لهم الغاية من الوجود وموازين العدل والرحمة ومصير الإنسان بعد الموت.',
      'ويؤمن المسلم إجمالاً بكل كتاب أنزله الله على أنبيائه، وتفصيلاً بما سمّاه القرآن الكريم: صحف إبراهيم وموسى، والتوراة المنزّلة على موسى عليه السلام، والزبور المنزّل على داود عليه السلام، والإنجيل المنزّل على عيسى عليه السلام، وخاتمها القرآن الكريم المنزّل على محمد ﷺ.',
      'وقد تكفّل الله تعالى بحفظ القرآن الكريم وحده في الصدور والسطور بالتواتر القطعي المتصل إلى قيام الساعة، فجاء مصدّقاً لما قبله من الحق ومهيمناً عليه وناسخاً للشرائع المؤقتة بشريعة عالمية خالدة صالحة لكل زمان ومكان.',
    ],
    rationalProofParagraphsEn: [
      'Sound reason affirms that Divine Mercy would never leave humanity adrift without guidance. Alongside the gift of intellect, God revealed scriptures illuminating life’s purpose, justice, compassion, and the life to come.',
      'Muslims believe in all original scriptures revealed by Allah—specifically honoring those named in the Quran: the Scrolls of Ibrahim and Musa, the Torah revealed to Musa, the Psalms revealed to Dawud, the Gospel revealed to Isa, and the final revelation, the Noble Quran.',
      'Because the Quran is the final universal message, Allah personally guaranteed its verbatim preservation through continuous mass transmission (tawatur) in both memory and written script.',
    ],
    editorialSummaryAr:
      'الإيمان بالكتب السماوية يمنح المسلم أفقاً إنسانياً واسعاً يحترم أصل الرسالات السماوية، ويجعله يُقبل على القرآن الكريم لا ككتاب يُقرأ للتبرّك فقط، بل كمنهج حياة يومي يُتلى ويُفهم ويُعمل به في الأخلاق والأسرة والعمل.',
    editorialSummaryEn:
      'Believing in the revealed scriptures fosters respect for the shared heritage of divine guidance and invites us to engage the Quran daily as a living guide for ethics, family, and mercy.',
    spiritualFruitsAr: [
      'شكر نعمة الله العظيمة بحفظ القرآن الكريم بين أيدينا غضّاً طرياً كما أُنزل.',
      'تخصيص ورد يومي للتلاوة والتدبر والعمل، ولو بآيات قليلة بفهم وحضور قلب.',
      'احترام أصل الرسالات السماوية وحوار الناس بالحكمة والموعظة الحسنة.',
    ],
    spiritualFruitsEn: [
      'Gratitude for the miraculously preserved Quran accessible to every generation.',
      'Building a calm daily habit of reading and reflecting on even a few verses.',
      'Respectful, wise dialogue with others grounded in shared moral foundations.',
    ],
    summaryByLocale: {
      ar: 'الإيمان بجميع الكتب السماوية المنزّلة في أصلها، والإقبال على القرآن الكريم المحفوظ تلاوةً وتدبراً وعملاً.',
      en: 'Believing in all originally revealed scriptures and living by the preserved Noble Quran.',
      es: 'Creer en todas las escrituras reveladas y vivir conforme al Sagrado Corán preservado.',
      fr: 'Croire aux livres révélés à l’origine et vivre selon le Saint Coran préservé.',
      nl: 'Geloven in alle geopenbaarde boeken en leven naar de bewaarde Edele Koran.',
      de: 'Der Glaube an alle offenbarten Schriften und das Leben nach dem bewahrten Koran.',
      tr: 'İndirilen tüm ilahî kitaplara iman etmek ve korunan Kur’an-ı Kerim’i hayat rehberi edinmek.',
      id: 'Beriman kepada seluruh kitab samawi yang diturunkan dan mengamalkan Al-Qur’an yang terjaga.',
      it: 'Credere in tutte le scritture rivelate e vivere secondo il Sacro Corano preservato.',
    },
    references: [
      {
        bookAr: 'النبأ العظيم: نظرات جديدة في القرآن',
        bookEn: 'Al-Naba’ al-Azim (The Eternal Message of the Quran)',
        authorAr: 'الشيخ د. محمد عبد الله دراز (الأزهر الشريف)',
        authorEn: 'Sheikh Dr. Muhammad Abdullah Draz (Al-Azhar)',
        eraAr: 'ت ١٩٥٨ م',
        eraEn: 'd. 1958 CE',
      },
      {
        bookAr: 'مناهل العرفان في علوم القرآن',
        bookEn: 'Manahil al-Irfan in Quranic Sciences',
        authorAr: 'الشيخ محمد عبد العظيم الزرقاني (الأزهر الشريف)',
        authorEn: 'Sheikh Muhammad al-Zarqani (Al-Azhar)',
        eraAr: 'ت ١٣٦٧ هـ',
        eraEn: 'd. 1367 AH',
      },
    ],
    studioQuoteAr: 'القرآن الكريم هو ميثاق الرحمة المحفوظ إلى قيام الساعة؛ لم ينزل ليُهجر على الرفوف، بل ليُحيي القلوب ويهدي للتي هي أقوم.',
    studioQuoteEn: 'The Noble Quran is God’s preserved covenant of mercy—revealed not to rest on shelves, but to awaken hearts and guide to what is most upright.',
    keywords: ['الكتب السماوية', 'التوراة', 'الإنجيل', 'الزبور', 'القرآن الكريم', 'حفظ القرآن', 'أركان الإيمان'],
  },

  {
    id: 'iman-messengers',
    order: 4,
    moduleId: 'pillars',
    title: {
      ar: 'الركن الرابع: الإيمان بالأنبياء والرسل وعصمتهم ووحدة دعوتهم',
      en: 'Fourth Pillar: Belief in All Prophets & Messengers',
      es: 'Cuarto Pilar: La Fe en Todos los Profetas y Mensajeros',
      fr: 'Quatrième Pilier : La Foi en Tous les Prophètes et Messagers',
      nl: 'Vierde Zuil: Geloof in Alle Profeten en Boodschappers',
      de: 'Vierte Säule: Glaube an alle Propheten und Gesandten',
      tr: 'Dördüncü Şart: Peygamberlere İman ve İsmet Sıfatları',
      id: 'Rukun Keempat: Iman kepada Para Nabi dan Rasul',
      it: 'Quarto Pilastro: Fede in Tutti i Profeti e Messaggeri',
    },
    subtitleAr: 'الصفات الأربع الواجبة للرسل (الصدق، الأمانة، التبليغ، الفطانة) وخاتمية محمد ﷺ',
    subtitleEn: 'The four essential traits of all Messengers (Truthfulness, Trustworthiness, Delivery, Wisdom) & finality of Muhammad ﷺ',
    quranEvidences: [
      {
        surah: 21,
        ayah: 25,
        surahNameAr: 'سورة الأنبياء',
        surahNameEn: 'Surah Al-Anbiya',
        arabicText:
          'وَمَا أَرْسَلْنَا مِنْ قَبْلِكَ مِنْ رَسُولٍ إِلَّا نُوحِي إِلَيْهِ أَنَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدُونِ',
        translationEn:
          'And We sent not before you any messenger except that We revealed to him that, “There is no deity except Me, so worship Me.”',
      },
      {
        surah: 21,
        ayah: 107,
        surahNameAr: 'سورة الأنبياء',
        surahNameEn: 'Surah Al-Anbiya',
        arabicText: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِلْعَالَمِينَ',
        translationEn: 'And We have not sent you, [O Muhammad], except as a mercy to the worlds.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «أَنَا أَوْلَى النَّاسِ بِعِيسَى ابْنِ مَرْيَمَ فِي الدُّنْيَا وَالْآخِرَةِ، وَالْأَنْبِيَاءُ إِخْوَةٌ لِعَلَّاتٍ، أُمَّهَاتُهُمْ شَتَّى وَدِينُهُمْ وَاحِدٌ».',
      translationEn:
        'The Messenger of Allah ﷺ said: “I am the closest of all people to Jesus, son of Mary, in this world and the Hereafter. The prophets are paternal brothers: their mothers are different, but their religion is one.”',
      narratorAr: 'أبو هريرة رضي الله عنه',
      narratorEn: 'Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب أحاديث الأنبياء، حديث رقم ٣٤٤٣',
      sourceEn: 'Sahih al-Bukhari — Book of Prophets, Hadith #3443',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Sahih (Agreed Upon)',
    },
    rationalProofTitleAr: 'حاجة البشرية إلى النبوة والصفات الواجبة للأنبياء عند علماء الأزهر',
    rationalProofTitleEn: 'Why Humanity Needs Prophethood & The Four Essential Attributes of Messengers',
    rationalProofParagraphsAr: [
      'العقل البشري يدرك وجود الخالق ويدرك حسن العدل وقبح الظلم إجمالاً، لكنه يعجز وحده عن معرفة تفاصيل العبادة المرضية عند الله وحقائق الآخرة، ومن هنا كانت «النبوة» أعظم رحمة إلهية بالبشرية؛ إذ بعث الله رسلاً من جنس البشر يكونون قدوة حية ممكنة الاتباع.',
      'وقد أجمع علماء العقيدة في الأزهر (كما في جوهرة التوحيد وحاشية الباجوري) على أن للأنبياء والرسل عليهم السلام أربع صفات واجبة عقلاً ونقلاً: (١) الصدق، (٢) الأمانة والعصمة من الكبائر ومن كل ما يخلّ بالمروءة والرسالة، (٣) التبليغ الكامل لما أُمروا بتبليغه دون كتمان، (٤) الفطانة ورجاحة العقل.',
      'ونحن نؤمن بجميع الأنبياء والرسل لا نفرّق بين أحد منهم في أصل الإيمان والتوقير، ومنهم الخمسة وعشرون المذكورون في القرآن الكريم، وأولو العزم الخمسة: نوح وإبراهيم وموسى وعيسى ومحمد صلوات الله وسلامه عليهم أجمعين، وأن سيدنا محمداً ﷺ خاتم النبيين ورحمة الله المهداة للعالمين.',
    ],
    rationalProofParagraphsEn: [
      'Human reason recognizes the Creator and basic moral truths, yet cannot independently discover the precise forms of worship pleasing to God or the realities of the Hereafter. Prophethood is therefore an expression of Divine Mercy—sending human exemplars whose lives can be genuinely emulated.',
      'Al-Azhar creed primers establish four necessary qualities for all Messengers: (1) Truthfulness (Sidq), (2) Trustworthiness and moral protection (Amanah/Ismah), (3) Faithful delivery of revelation (Tabligh), and (4) Wisdom and sharp intellect (Fatanah).',
      'Muslims revere all Prophets equally without rejecting any of them—honoring all 25 named in the Quran, the Five Messengers of Steadfast Resolve (Nuh, Ibrahim, Musa, Isa, and Muhammad), and sealing prophethood with Muhammad ﷺ as a mercy to all worlds.',
    ],
    editorialSummaryAr:
      'الأنبياء سلسلة واحدة من النور والرحمة؛ تبدأ بآدم وتُختم بمحمد ﷺ، وكل نبي منهم قدوة عملية في الصبر والصدق وحب الخير للناس، واتباع سنته ﷺ هو أقصر طريق لمحبة الله وسعادة الدارين.',
    editorialSummaryEn:
      'All Prophets form one unbroken chain of light and mercy—giving humanity living role models of honesty, courage, compassion, and steadfast devotion.',
    spiritualFruitsAr: [
      'توقير ومحبة جميع الأنبياء والرسل، ومنهم موسى وعيسى وإبراهيم ونوح ومحمد عليهم الصلاة والسلام.',
      'التمسّك بالرحمة والخلق الحسن اقتداءً بسيدنا رسول الله ﷺ الذي بُعث رحمة للعالمين.',
      'التأسّي بصبر أولي العزم وثباتهم في الأزمات وحسن ظنهم بالله.',
    ],
    spiritualFruitsEn: [
      'Loving and honoring all Prophets as one brotherhood of truth.',
      'Embodying gentleness and compassion after the example of Muhammad ﷺ.',
      'Drawing resilience from the patience and trust of the Messengers.',
    ],
    summaryByLocale: {
      ar: 'الإيمان بجميع الأنبياء والرسل وعصمتهم وصفاتهم الأربع الواجبة، وأن محمداً ﷺ خاتم النبيين ورحمة للعالمين.',
      en: 'Believing in all Prophets, their moral integrity and four essential attributes, and Muhammad ﷺ as the final Messenger.',
      es: 'Creer en todos los Profetas, su integridad y la misión final de Muhammad ﷺ como misericordia para los mundos.',
      fr: 'Croire en tous les Prophètes, leur intégrité et la mission finale de Muhammad ﷺ comme miséricorde.',
      nl: 'Geloven in alle Profeten, hun oprechtheid en Mohammed ﷺ als zegel der profeten en barmhartigheid.',
      de: 'Der Glaube an alle Propheten, ihre Wahrhaftigkeit und Muhammad ﷺ als Siegel der Propheten.',
      tr: 'Tüm peygamberlere, dört temel sıfatlarına ve Hz. Muhammed’in (s.a.v.) âlemlere rahmet son peygamber olduğuna iman.',
      id: 'Beriman kepada seluruh Nabi dan Rasul, empat sifat wajib mereka, serta Nabi Muhammad ﷺ sebagai rahmat semesta alam.',
      it: 'Credere in tutti i Profeti, nella loro integrità e in Muhammad ﷺ come misericordia per i mondi.',
    },
    references: [
      {
        bookAr: 'النبوات وصفات الرسل في جوهرة التوحيد',
        bookEn: 'Prophethood in Jawharat al-Tawhid',
        authorAr: 'الإمام برهان الدين اللقاني والشيخ إبراهيم الباجوري',
        authorEn: 'Imam al-Laqqani & Grand Imam al-Bajuri',
        eraAr: 'الأزهر الشريف',
        eraEn: 'Al-Azhar Classical Curriculum',
      },
      {
        bookAr: 'الشفا بتعريف حقوق المصطفى ﷺ',
        bookEn: 'Al-Shifa by Qadi Iyad',
        authorAr: 'القاضي عياض اليحصبي',
        authorEn: 'Qadi Iyad',
        eraAr: 'ت ٥٤٤ هـ',
        eraEn: 'd. 544 AH',
      },
    ],
    studioQuoteAr: 'الأنبياء إخوة من مشكاة واحدة؛ دينهم التوحيد والرحمة، ورسالتهم بناء الإنسان وإخراج الناس من الظلمات إلى النور.',
    studioQuoteEn: 'All Prophets are brothers from a single light—united in monotheism, mercy, and guiding humanity out of darkness into light.',
    keywords: ['الأنبياء', 'الرسل', 'العصمة', 'الصدق والأمانة', 'أولو العزم', 'خاتم النبيين', 'أركان الإيمان'],
  },

  {
    id: 'iman-hereafter',
    order: 5,
    moduleId: 'pillars',
    title: {
      ar: 'الركن الخامس: الإيمان باليوم الآخر والعدل الإلهي وسعة الرحمة',
      en: 'Fifth Pillar: Belief in the Hereafter, Divine Justice & Vast Mercy',
      es: 'Quinto Pilar: La Fe en el Más Allá, la Justicia y la Misericordia Divina',
      fr: 'Cinquième Pilier : La Foi au Jour Dernier, Justice et Miséricorde',
      nl: 'Vijfde Zuil: Geloof in het Hiernamaals, Rechtvaardigheid en Barmhartigheid',
      de: 'Fünfte Säule: Glaube an das Jenseits, Gerechtigkeit und Barmherzigkeit',
      tr: 'Beşinci Şart: Ahiret Gününe, İlahî Adalete ve Rahmete İman',
      id: 'Rukun Kelima: Iman kepada Hari Akhir, Keadilan & Rahmat Allah',
      it: 'Quinto Pilastro: Fede nell’Aldilà, Giustizia e Misericordia Divina',
    },
    subtitleAr: 'البعث والحساب والميزان والجنة — حيث يكتمل العدل وتتجلى رحمة أرحم الراحمين',
    subtitleEn: 'Resurrection, accountability, and Paradise—where perfect justice meets boundless Divine Mercy',
    quranEvidences: [
      {
        surah: 21,
        ayah: 47,
        surahNameAr: 'سورة الأنبياء',
        surahNameEn: 'Surah Al-Anbiya',
        arabicText:
          'وَنَضَعُ الْمَوَازِينَ الْقِسْطَ لِيَوْمِ الْقِيَامَةِ فَلَا تُظْلَمُ نَفْسٌ شَيْئًا ۖ وَإِنْ كَانَ مِثْقَالَ حَبَّةٍ مِنْ خَرْدَلٍ أَتَيْنَا بِهَا ۗ وَكَفَىٰ بِنَا حَاسِبِينَ',
        translationEn:
          'And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at all. And if there is [even] the weight of a mustard seed, We will bring it forth. And sufficient are We as accountant.',
      },
      {
        surah: 39,
        ayah: 53,
        surahNameAr: 'سورة الزمر',
        surahNameEn: 'Surah Az-Zumar',
        arabicText:
          'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ',
        translationEn:
          'Say, “O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.”',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «لَمَّا قَضَى اللَّهُ الْخَلْقَ، كَتَبَ فِي كِتَابِهِ، فَهُوَ عِنْدَهُ فَوْقَ الْعَرْشِ: إِنَّ رَحْمَتِي غَلَبَتْ غَضَبِي».',
      translationEn:
        'The Messenger of Allah ﷺ said: “When Allah completed creation, He wrote in His Book—which is with Him above the Throne: ‘Indeed, My mercy prevails over My wrath.’”',
      narratorAr: 'أبو هريرة رضي الله عنه',
      narratorEn: 'Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب بدء الخلق، حديث رقم ٣١٩٤ و٧٤٠٤',
      sourceEn: 'Sahih al-Bukhari — Book of Beginning of Creation, Hadith #3194 & #7404',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Sahih (Agreed Upon)',
    },
    rationalProofTitleAr: 'الدليل العقلي على البعث وضرورة اليوم الآخر (منهج القرآن والعلماء)',
    rationalProofTitleEn: 'Rational Proof of Resurrection & Moral Necessity of the Hereafter',
    rationalProofParagraphsAr: [
      'يقدّم القرآن الكريم أعظم برهانين عقليين على البعث واليوم الآخر: الأول «برهان الإمكان والقدرة»، فمن أبدع الخلق أول مرة من العدم وأحيا الأرض الميتة بالمطر قادر على إعادته من باب أولى ﴿وَهُوَ الَّذِي يَبْدَأُ الْخَلْقَ ثُمَّ يُعِيدُهُ وَهُوَ أَهْوَنُ عَلَيْهِ﴾.',
      'والثاني «برهان الحكمة والعدل الأخلاقي»: فنحن نرى في الدنيا ظالماً يرحل دون عقاب، ومظلوماً رقيق القلب يفني عمره في الخير والصبر دون أن ينال حقه كاملاً؛ فلو لم يكن هناك يوم آخر تُوفّى فيه كل نفس ما كسبت، لصار العدل عبثاً وتساوى المحسن والمسيء، وذلك مستحيل في حق الحكيم العدل ﴿أَمْ نَجْعَلُ الْمُتَّقِينَ كَالْفُجَّارِ﴾.',
      'ويجمع منهج الأزهر في الحديث عن اليوم الآخر بين «الرجاء والمحبة» و«الخشية والمسؤولية» دون تخويفٍ يُورث اليأس أو تساهلٍ يُذهب الورع؛ فالحسنة بعشر أمثالها إلى سبعمائة ضعف، والتوبة الصادقة تمحو ما قبلها، والله أرحم بعباده من الأم بولدها.',
    ],
    rationalProofParagraphsEn: [
      'The Quran offers two powerful rational proofs for the Hereafter: (1) The proof of Divine Capability—the One who originated creation from nothing and revives dead earth with rain is effortlessly able to restore life; and (2) The proof of Moral Justice—since worldly life often leaves the oppressor unpunished and the patient uncompensated, a Day of perfect justice is essential to divine wisdom.',
      'Al-Azhar scholarship presents the Hereafter with calm balance between hope and accountability—avoiding despair-inducing fearmongering while honoring moral responsibility, reminding every believer that one good deed is multiplied tenfold or more and sincere repentance wipes the slate clean.',
    ],
    editorialSummaryAr:
      'الإيمان باليوم الآخر هو البلسم الأكبر لقلوب المظلومين والمحزونين، والدافع الأرقى للإحسان؛ لأنه يعلّمك أن مثقال ذرة من خير — ابتسامة، جبر خاطر، دعوة صادقة — لا يضيع أبداً عند الله، وأن الدنيا ممرٌ نزرع فيه الخير لنحصد النور واللقاء الأجمل.',
    editorialSummaryEn:
      'Faith in the Hereafter consoles the brokenhearted and elevates every small act of kindness, assuring us that not even an atom’s weight of goodness is ever lost.',
    spiritualFruitsAr: [
      'جبر القلوب المكلومة وطمأنة كل مظلوم بأن الحقوق محفوظة عند العدل الحكيم.',
      'الاستمرار في فعل الخير الخفي ولو لم يشكره أحد من البشر.',
      'حسن الظن بالله وتجديد التوبة دوماً بلا قنوط ولا يأس.',
      'الزهد المتوازن الذي يجعل الدنيا في يدك لا في قلبك، فتُعمّرها بالإحسان.',
    ],
    spiritualFruitsEn: [
      'Deep solace that every wrong will be made right with perfect justice.',
      'Steadfast silent kindness even when unnoticed by people.',
      'Hopeful repentance without ever despairing of God’s mercy.',
      'Healthy detachment—building the world with excellence without being enslaved by it.',
    ],
    summaryByLocale: {
      ar: 'الإيمان بالبعث والميزان والعدل الإلهي الأتم والجنة، بالتوازن بين المسؤولية وسعة رحمة الله.',
      en: 'Believing in Resurrection, perfect justice, and Paradise—balanced between accountability and vast Divine Mercy.',
      es: 'Creer en la Resurrección, la justicia perfecta y el Paraíso, equilibrando responsabilidad y misericordia.',
      fr: 'Croire en la Résurrection, la justice parfaite et le Paradis, entre responsabilité et vaste miséricorde.',
      nl: 'Geloven in de Wederopstanding, volmaakte rechtvaardigheid en het Paradijs vol barmhartigheid.',
      de: 'Der Glaube an die Auferstehung, vollkommene Gerechtigkeit und Gottes allumfassende Barmherzigkeit.',
      tr: 'Dirilişe, ilahî adalete ve rahmete iman; sorumluluk bilinci ile ümit arasındaki denge.',
      id: 'Beriman kepada Hari Kebangkitan, keadilan sempurna, dan surga dengan keseimbangan harap dan tanggung jawab.',
      it: 'Credere nella Resurrezione, nella giustizia perfetta e nel Paradiso, tra responsabilità e misericordia.',
    },
    references: [
      {
        bookAr: 'اليوم الآخر والبعث في القرآن الكريم',
        bookEn: 'The Hereafter in the Noble Quran',
        authorAr: 'الإمام الأكبر الشيخ محمود شلتوت',
        authorEn: 'Grand Imam Mahmoud Shaltout',
        eraAr: 'الأزهر الشريف',
        eraEn: 'Al-Azhar',
      },
      {
        bookAr: 'إحياء علوم الدين — كتاب الرجاء والخوف وذكر الموت',
        bookEn: 'Ihya Ulum al-Din — Book of Hope & Remembrance',
        authorAr: 'حجة الإسلام أبو حامد الغزالي',
        authorEn: 'Imam Abu Hamid al-Ghazali',
        eraAr: 'ت ٥٠٥ هـ',
        eraEn: 'd. 505 AH',
      },
    ],
    studioQuoteAr: 'مثقال ذرةٍ من جبر خاطرٍ أو صدقٍ أو رحمةٍ محفوظٌ عند الله؛ فاليوم الآخر هو وعد العدل الإلهي وبشارة أرحم الراحمين.',
    studioQuoteEn: 'Not even a mustard seed of kindness or honesty is ever lost—the Hereafter is the promise of Divine Justice and boundless Mercy.',
    keywords: ['اليوم الآخر', 'البعث', 'الميزان', 'الجنة', 'رحمة الله', 'العدل الإلهي', 'التوبة', 'أركان الإيمان'],
  },

  {
    id: 'iman-qadar',
    order: 6,
    moduleId: 'pillars',
    title: {
      ar: 'الركن السادس: الإيمان بالقدر خيره وشره ومراتبه الأربع',
      en: 'Sixth Pillar: Belief in Divine Decree (Al-Qadar) & Its Four Levels',
      es: 'Sexto Pilar: La Fe en el Decreto Divino (Al-Qadar)',
      fr: 'Sixième Pilier : La Foi au Décret Divin (Al-Qadar)',
      nl: 'Zesde Zuil: Geloof in de Goddelijke Voorbeschikking (Al-Qadar)',
      de: 'Sechste Säule: Glaube an die göttliche Bestimmung (Al-Qadar)',
      tr: 'Altıncı Şart: Kadere İman ve Dört Mertebesi',
      id: 'Rukun Keenam: Iman kepada Qadha dan Qadar (Empat Tingkatan)',
      it: 'Sesto Pilastro: Fede nel Decreto Divino (Al-Qadar)',
    },
    subtitleAr: 'العلم، الكتابة، المشيئة، الخلق — مع إثبات اختيار الإنسان ومسؤوليته والأخذ بالأسباب',
    subtitleEn: 'Knowledge, Writing, Will, and Creation—harmonized with human choice, responsibility, and action',
    quranEvidences: [
      {
        surah: 54,
        ayah: 49,
        surahNameAr: 'سورة القمر',
        surahNameEn: 'Surah Al-Qamar',
        arabicText: 'إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ',
        translationEn: 'Indeed, all things We created with precise measure and decree.',
      },
      {
        surah: 57,
        ayah: 22,
        endAyah: 23,
        surahNameAr: 'سورة الحديد',
        surahNameEn: 'Surah Al-Hadid',
        arabicText:
          'مَا أَصَابَ مِنْ مُصِيبَةٍ فِي الْأَرْضِ وَلَا فِي أَنْفُسِكُمْ إِلَّا فِي كِتَابٍ مِنْ قَبْلِ أَنْ نَبْرَأَهَا ۚ إِنَّ ذَٰلِكَ عَلَى اللَّهِ يَسِيرٌ ﴿٢٢﴾ لِكَيْلَا تَأْسَوْا عَلَىٰ مَا فَاتَكُمْ وَلَا تَفْرَحُوا بِمَا آتَاكُمْ',
        translationEn:
          'No disaster strikes upon the earth or among yourselves except that it is in a register before We bring it into being—so that you do not despair over what has eluded you nor exult proudly over what He has given you.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ؛ احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ، وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ: لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ: قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ، فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ».',
      translationEn:
        'The Messenger of Allah ﷺ said: “The strong believer is better and more beloved to Allah than the weak believer, though there is good in both. Strive for what benefits you, seek help from Allah, and do not give up. If anything befalls you, do not say ‘If only I had done such and such,’ rather say ‘Allah has decreed and whatever He wills He does.’”',
      narratorAr: 'أبو هريرة رضي الله عنه',
      narratorEn: 'Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم — كتاب القدر، حديث رقم ٢٦٦٤',
      sourceEn: 'Sahih Muslim — Book of Divine Decree, Hadith #2664',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    rationalProofTitleAr: 'مراتب القدر الأربع ومنهج الوسطية بين الجبر والتفريط',
    rationalProofTitleEn: 'The Four Levels of Qadar & The Middle Path Between Fatalism and Denial',
    rationalProofParagraphsAr: [
      'أجمع أهل السنة على أن الإيمان بالقدر يقوم على أربع مراتب متكاملة: (١) الإيمان بعلم الله الأزلي المحيط بكل ما كان وما يكون، (٢) الإيمان بأن الله كتب مقادير الخلائق في اللوح المحفوظ، (٣) الإيمان بمشيئة الله النافذة فلا يقع في ملكه شيء بغير إرادته، (٤) الإيمان بأن الله خالق كل شيء.',
      'وقد حسم علماء الأزهر الشبهة القديمة حول «الجبر والاختيار» ببيانٍ واضح: إن علم الله الأزلي هو «علم كاشف لا مجبر»، كالأستاذ الخبير الذي يعلم بحكم خبرته أن طالباً مجتهداً سينجح وآخر مهملاً سيرسب، فعِلمُه لم يُجبر الطالب على الإهمال، وإنما علمَ ما سيختاره الطالب بحريته! فالإنسان مخيّر في دائرة التكليف والمسؤولية (وهو ما يعبّر عنه أهل السنة بالكسب والاختيار)، ولهذا يمدح ويُثاب على الخير ويُحاسب على الظلم.',
      'ولهذا كان الإيمان بالقدر في الإسلام طاقةً للعمل والإقدام لا للكسل والتواكل؛ كما قال سيدنا عمر بن الخطاب رضي الله عنه حين فرّ من طاعون عمواس: «نفرّ من قدر الله إلى قدر الله». فنحن نأخذ بأقوى الأسباب الدنيوية قبل وقوع الحدث، ونرضى بقدر الله ونسلّم لحكمته بعد وقوعه.',
    ],
    rationalProofParagraphsEn: [
      'Sunni orthodoxy summarizes Qadar in four integrated pillars: (1) Allah’s eternal all-encompassing Knowledge, (2) Its recording in the Preserved Tablet, (3) Allah’s overarching Will, and (4) Allah’s Creation of all existence.',
      'Al-Azhar scholars clarify the timeless question of free will: Allah’s foreknowledge is descriptive, not coercive—just as a wise teacher knows who will pass or fail without forcing the student’s effort. Within moral responsibility, human beings genuinely choose and act (kasb and ikhtiyar).',
      'True belief in Qadar therefore energizes effort rather than passivity: we take every wise practical means beforehand, and rest in calm acceptance after the outcome unfolds.',
    ],
    editorialSummaryAr:
      'القاعدة الذهبية المريحة للنفس في الإيمان بالقدر: قبل الحدث «اجتهد وخطّط واستعن بالله»، وبعد الحدث «ارضَ بقدر الله وتعلّم من الدرس دون جلدٍ للذات». بهذا التوازن يجمع المؤمن بين قوة العمل وسكينة القلب.',
    editorialSummaryEn:
      'The golden rule of Qadar: strive with excellence and wisdom beforehand, and rest with serenity and gratitude afterward—uniting high ambition with deep inner peace.',
    spiritualFruitsAr: [
      'التخلّص من الندم المدمّر وحبائل «لو أني فعلت» التي تسرق الحاضر.',
      'الجمع بين الأخذ الكامل بالأسباب العلمية والعملية وبين التوكل القلبي على الله.',
      'التواضع عند النجاح والنعمة، والصبر الجميل والثبات عند الفقد والاختبار.',
    ],
    spiritualFruitsEn: [
      'Freedom from paralyzing regret and endless “what-ifs.”',
      'Uniting disciplined effort with peaceful reliance on Allah.',
      'Humility in success and dignified resilience in loss.',
    ],
    summaryByLocale: {
      ar: 'مراتب القدر الأربع (العلم والكتابة والمشيئة والخلق) مع إثبات حرية اختيار الإنسان والأخذ بالأسباب.',
      en: 'The four levels of Qadar united with human choice, responsibility, and proactive effort.',
      es: 'Los cuatro niveles del Decreto Divino en armonía con la libertad humana y el esfuerzo.',
      fr: 'Les quatre degrés du Décret Divin en harmonie avec le libre choix et l’action.',
      nl: 'De vier niveaus van Qadar in harmonie met menselijke keuze en inspanning.',
      de: 'Die vier Stufen des Qadar im Einklang mit menschlicher Wahlfreiheit und Handeln.',
      tr: 'Kaderin dört mertebesi ve insanın irade, sorumluluk ve sebeplere sarılma dengesi.',
      id: 'Empat tingkatan takdir yang selaras dengan ikhtiar, tanggung jawab, dan ketenangan hati.',
      it: 'I quattro livelli del Decreto Divino in armonia con la scelta umana e l’impegno.',
    },
    references: [
      {
        bookAr: 'القضاء والقدر في الإسلام',
        bookEn: 'Divine Decree and Destiny in Islam',
        authorAr: 'الشيخ محمد متولي الشعراوي',
        authorEn: 'Imam Muhammad Mutawalli al-Shaarawi',
        eraAr: 'ت ١٩٩٨ م',
        eraEn: 'd. 1998 CE',
      },
      {
        bookAr: 'شفاء العليل في مسائل القضاء والقدر والحكمة والتعليل',
        bookEn: 'Shifa al-Alil on Destiny and Wisdom',
        authorAr: 'الإمام ابن قيم الجوزية (مع مقارنات علماء الأزهر)',
        authorEn: 'Classical Sunni Reference & Al-Azhar Studies',
        eraAr: 'ت ٧٥١ هـ',
        eraEn: 'd. 751 AH',
      },
    ],
    studioQuoteAr: 'قبل الفعل: احرص على ما ينفعك واستعن بالله ولا تعجز؛ وبعد الفعل: قل قدر الله وما شاء فعل — هنا تجتمع الهمة العالية مع السكينة التامة.',
    studioQuoteEn: 'Before acting: strive wisely and seek Allah’s help; afterward: rest in His decree—where high ambition meets complete serenity.',
    keywords: ['القدر', 'القضاء والقدر', 'التخيير والتسيير', 'مراتب القدر', 'الأخذ بالأسباب', 'الرضا', 'أركان الإيمان'],
  },

  // =========================================================================
  // MODULE 2: FOUNDATIONAL AL-AZHAR & SUNNI CREED TEXTS (متون العقيدة الوسطية)
  // =========================================================================
  {
    id: 'text-tahawiyyah',
    order: 7,
    moduleId: 'texts',
    title: {
      ar: 'العقيدة الطحاوية — وثيقة إجماع أهل السنة والجماعة',
      en: 'Al-Aqidah al-Tahawiyyah — The Consensus Text of Sunni Creed',
      es: 'Al-Aqidah al-Tahawiyyah — Consenso del Credo Suní',
      fr: 'Al-Aqidah al-Tahawiyyah — Texte de Consensus Sunnite',
      nl: 'Al-Aqidah al-Tahawiyyah — Consensus van de Soennitische Geloofsleer',
      de: 'Al-Aqida at-Tahawiyya — Konsensustext der sunnitischen Glaubenslehre',
      tr: 'Akîde-i Tahâviyye — Ehl-i Sünnet İcmâ Metni',
      id: 'Aqidah Thahawiyah — Matan Konsensus Ahlussunnah wal Jamaah',
      it: 'Al-Aqidah al-Tahawiyyah — Testo di Consenso Sunnita',
    },
    subtitleAr: 'الإمام أبو جعفر الطحاوي (٢٣٩–٣٢١هـ) — أصول التوحيد والتنزيه وعدم تكفير أهل القبلة',
    subtitleEn: 'Imam Abu Ja‘far al-Tahawi (d. 321 AH)—monotheism, transcendence, and refusal to excommunicate Muslims for sins',
    quranEvidences: [
      {
        surah: 112,
        ayah: 1,
        endAyah: 4,
        surahNameAr: 'سورة الإخلاص',
        surahNameEn: 'Surah Al-Ikhlas',
        arabicText:
          'قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
        translationEn:
          'Say, “He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.”',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «مَنْ صَلَّى صَلَاتَنَا، وَاسْتَقْبَلَ قِبْلَتَنَا، وَأَكَلَ ذَبِيحَتَنَا، فَذَلِكَ الْمُسْلِمُ الَّذِي لَهُ ذِمَّةُ اللَّهِ وَذِمَّةُ رَسُولِهِ، فَلَا تُخْفِرُوا اللَّهَ فِي ذِمَّتِهِ».',
      translationEn:
        'The Messenger of Allah ﷺ said: “Whoever prays our prayer, faces our Qiblah, and eats from our slaughtered meat is a Muslim under the protection of Allah and His Messenger; so do not betray Allah’s covenant of protection.”',
      narratorAr: 'أنس بن مالك رضي الله عنه',
      narratorEn: 'Anas ibn Malik (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب الصلاة، حديث رقم ٣٩١',
      sourceEn: 'Sahih al-Bukhari — Book of Prayer, Hadith #391',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    rationalProofTitleAr: 'أهم القواعد الذهبية في العقيدة الطحاوية ومنهجها الجامع',
    rationalProofTitleEn: 'Core Principles of Imam al-Tahawi’s Unifying Creed',
    rationalProofParagraphsAr: [
      'تُعدّ «العقيدة الطحاوية» التي كتبها الإمام المصري الجليل أبو جعفر أحمد بن محمد الطحاوي (المتوفى بمصر سنة ٣٢١هـ) من أجمع وأوثق ما كُتب في بيان عقيدة السلف وأهل السنة والجماعة، وتلقّتها مدارس الأمة الإسلامية بالقبول شرقاً وغرباً.',
      'ومن أبرز ركائزها المنهجية: (١) التنزيه التام لله تعالى: «تعالى عن الحدود والغايات والأركان والأعضاء والأدوات، لا تحويه الجهات الست كسائر المبتدعات»، (٢) الجمع بين الوحي والعقل دون تعسّف ولا جدال مفرّق: «ولا نُكفّر أحداً من أهل القبلة بذنب ما لم يستحلّه»، (٣) تعظيم صحابة رسول الله ﷺ وآل بيته الكرام بالمحبة والإنصاف، (٤) التحذير من الخوض في الخصومات الكلامية التي تمزّق وحدة المسلمين.',
      'وتلتقي العقيدة الطحاوية في جوهرها مع منهج الأزهر الشريف الذي يرفض التكفير والغلو ويصون وحدة الأمة على أصول الكتاب والسنة.',
    ],
    rationalProofParagraphsEn: [
      'Authored in Egypt by the great jurist and hadith scholar Imam Abu Ja‘far al-Tahawi (d. 321 AH), Al-Aqidah al-Tahawiyyah stands among the most universally accepted summaries of early Sunni creed across the Muslim world.',
      'Its enduring pillars include: complete divine transcendence free from spatial limits or bodily organs; refusal to declare any fellow Muslim an unbeliever on account of sin; balanced love for both the Prophet’s Companions and his Family; and avoiding divisive polemics.',
    ],
    editorialSummaryAr:
      'أعظم درس نتعلّمه من الإمام الطحاوي هو أن العقيدة الصحيحة تَجمع ولا تُفرّق، وتُعظّم الله في القلوب دون تجسيم، وتصون دماء المسلمين وأعراضهم بقاعدة «لا نُكفّر أحداً من أهل القبلة بذنب».',
    editorialSummaryEn:
      'Imam al-Tahawi teaches us that authentic creed unites rather than divides, honors God’s transcendence, and safeguards the brotherhood of all believers.',
    spiritualFruitsAr: [
      'سلامة الصدر تجاه عموم المسلمين والبعد التام عن آفة التكفير والتبديع المتسرّع.',
      'صفاء التصور عن الله تعالى وتنزيهه عن كل نقص أو مشابهة للمخلوقين.',
      'محبة آل بيت النبي ﷺ وصحابته الكرام جميعاً دون إفراط ولا تفريط.',
    ],
    spiritualFruitsEn: [
      'A clean heart toward all Muslims, free from hasty judgment or takfir.',
      'Pure, majestic reverence for Allah’s transcendence.',
      'Balanced love for both the Prophet’s Family and his Companions.',
    ],
    summaryByLocale: {
      ar: 'عرض موثّق لأبرز قواعد العقيدة الطحاوية في التوحيد والتنزيه ووحدة أهل القبلة وعدم التكفير.',
      en: 'Verified overview of Imam al-Tahawi’s consensus Sunni creed on transcendence and Muslim unity.',
      es: 'Resumen verificado de Al-Aqidah al-Tahawiyyah sobre la trascendencia divina y la unidad musulmana.',
      fr: 'Présentation vérifiée d’Al-Aqidah al-Tahawiyyah sur la transcendance divine et l’unité des croyants.',
      nl: 'Geverifieerd overzicht van Al-Aqidah al-Tahawiyyah over goddelijke verhevenheid en eenheid.',
      de: 'Geprüfte Übersicht über die Aqida at-Tahawiyya zu göttlicher Erhabenheit und Einheit.',
      tr: 'İmam Tahavi’nin tenzih, tevhid ve ehl-i kıbleyi tekfir etmeme esaslarının özeti.',
      id: 'Ulasan terverifikasi Aqidah Thahawiyah tentang tauhid, tanzih, dan larangan mengkafirkan sesama muslim.',
      it: 'Panoramica verificata di Al-Aqidah al-Tahawiyyah su trascendenza divina e unità dei credenti.',
    },
    references: [
      {
        bookAr: 'العقيدة الطحاوية (النص الأصلي المحقّق)',
        bookEn: 'Al-Aqidah al-Tahawiyyah (Verified Text)',
        authorAr: 'الإمام أبو جعفر الطحاوي المصري',
        authorEn: 'Imam Abu Ja‘far al-Tahawi',
        eraAr: 'ت ٣٢١ هـ',
        eraEn: 'd. 321 AH',
      },
      {
        bookAr: 'الشرح الميسّر للعقيدة الطحاوية',
        bookEn: 'Simplified Azhari Commentary on al-Tahawiyyah',
        authorAr: 'مناهج كلية أصول الدين — جامعة الأزهر',
        authorEn: 'Faculty of Usul al-Din — Al-Azhar University',
        eraAr: 'معتمد أزهرياً',
        eraEn: 'Al-Azhar Verified',
      },
    ],
    studioQuoteAr: 'من أصول أهل السنة في العقيدة الطحاوية: لا نُكفّر أحداً من أهل القبلة بذنبٍ، وننزّه الله عن كل حدٍ ومثيلٍ ونقص.',
    studioQuoteEn: 'A golden rule of Sunni creed in al-Tahawiyyah: we never declare a fellow Muslim an unbeliever for a sin, and we exalt Allah above every limit or likeness.',
    keywords: ['العقيدة الطحاوية', 'الطحاوي', 'أهل السنة', 'التنزيه', 'عدم التكفير', 'متون العقيدة'],
  },

  {
    id: 'text-jawharah',
    order: 8,
    moduleId: 'texts',
    title: {
      ar: 'جوهرة التوحيد وحاشية الباجوري — عمود العقيدة الأزهرية',
      en: 'Jawharat al-Tawhid & Al-Bajuri — Pillar of Al-Azhar Theology',
      es: 'Jawharat al-Tawhid — Pilar de la Teología de Al-Azhar',
      fr: 'Jawharat al-Tawhid — Pilier de la Théologie d’Al-Azhar',
      nl: 'Jawharat al-Tawhid — Pijler van de Al-Azhar Theologie',
      de: 'Dschauharat at-Tauhid — Säule der Al-Azhar-Theologie',
      tr: 'Cevheretü’t-Tevhid ve Bâcûrî — El-Ezher Kelam Geleneği',
      id: 'Jauharatut Tauhid & Hasyiyah al-Bajuri — Pilar Akidah Al-Azhar',
      it: 'Jawharat al-Tawhid — Pilastro della Teologia di Al-Azhar',
    },
    subtitleAr: 'الإمام برهان الدين اللقاني وشيخ الأزهر إبراهيم الباجوري — الإلهيات والنبوات والسمعيات',
    subtitleEn: 'Imam al-Laqqani & Grand Imam al-Bajuri—Divinity, Prophethood, and Revealed Unseen Realities',
    quranEvidences: [
      {
        surah: 3,
        ayah: 190,
        endAyah: 191,
        surahNameAr: 'سورة آل عمران',
        surahNameEn: 'Surah Ali ‘Imran',
        arabicText:
          'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ ﴿١٩٠﴾ الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ',
        translationEn:
          'Indeed, in the creation of the heavens and the earth and the alternation of the night and the day are signs for those of understanding—who remember Allah standing, sitting, and upon their sides and reflect upon the creation of the heavens and the earth.',
      },
    ],
    hadithEvidence: {
      arabicText: 'قال رسول الله ﷺ: «مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ».',
      translationEn: 'The Messenger of Allah ﷺ said: “Whoever Allah intends good for, He grants him deep understanding of the religion.”',
      narratorAr: 'معاوية بن أبي سفيان رضي الله عنه',
      narratorEn: 'Mu‘awiyah ibn Abi Sufyan (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب العلم، حديث رقم ٧١، وصحيح مسلم ١٠٣٧',
      sourceEn: 'Sahih al-Bukhari #71 & Sahih Muslim #1037',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Sahih (Agreed Upon)',
    },
    rationalProofTitleAr: 'البناء المنهجي لجوهرة التوحيد في المعاهد والجامعات الأزهرية',
    rationalProofTitleEn: 'The Three-Part Structure of Al-Azhar’s Classic Creed Curriculum',
    rationalProofParagraphsAr: [
      'منذ أكثر من أربعة قرون و«جوهرة التوحيد» للإمام الأزهري برهان الدين اللقاني (ت ١٠٤١هـ) مع شرحها الشهير «تحفة المريد» للإمام الأكبر شيخ الأزهر إبراهيم الباجوري (ت ١٢٧٧هـ) تمثّل المقرّر الأساسي لعلم التوحيد في الأزهر الشريف.',
      'تقسّم الجوهرة علم العقيدة إلى ثلاثة أبواب واضحة متناسقة: (١) «الإلهيات»: ما يجب لله من صفات الكمال (كالوجود والقِدم والبقاء والمخالفة للحوادث والقيام بالنفس والوحدانية والقدرة والإرادة والعلم والحياة والسمع والبصر والكلام)، وما يستحيل في حقه من النقائص، وما يجوز في حقه من فعل الممكنات بفضله وحكمته؛ (٢) «النبوات»: ما يجب للرسل من الصدق والأمانة والتبليغ والفطانة وما يستحيل عليهم؛ (٣) «السمعيات»: ما أخبر به الوحي الصادق من الملائكة والبعث والميزان والحوض والشفاعة والجنة.',
      'وتختم الجوهرة بربط العقيدة بالتزكية والأخلاق، فالعلم بالتوحيد لا يكتمل إلا بالصبر والرضا وحسن الخلق والبعد عن الكِبر والرياء، وهو سر تميّز المدرسة الأزهرية الجامعة بين العلم والعمل والروح.',
    ],
    rationalProofParagraphsEn: [
      'For over four centuries, Imam Ibrahim al-Laqqani’s Jawharat al-Tawhid alongside Grand Imam al-Bajuri’s commentary Tuhfat al-Murid has formed the cornerstone of Al-Azhar’s theology curriculum.',
      'It organizes Islamic creed into three crystal-clear domains: (1) Ilahiyyat (Divinity—what is necessary, impossible, and possible concerning Allah), (2) Nubuwwat (Prophethood—the four necessary traits of Messengers), and (3) Sam‘iyyat (Revealed Unseen Realities—angels, Resurrection, intercession, and Paradise), culminating in spiritual refinement and good character.',
    ],
    editorialSummaryAr:
      'ميّزت المدرسة الأزهرية علم التوحيد بالوضوح والترتيب؛ فبدلاً من التشتت، يتعلّم المسلم في ثلاثة أبواب مرتبة كيف يعرف ربه، وكيف يوقّر رسله، وكيف يستعد للقائه بأخلاق طيبة وقلب سليم.',
    editorialSummaryEn:
      'Al-Azhar’s classic framework brings clarity and calm order to theology—connecting knowing God, honoring His Messengers, and cultivating noble character.',
    spiritualFruitsAr: [
      'تكوين حصانة فكرية وعقلية هادئة تحفظ الإيمان من الشبهات والاضطراب.',
      'الربط العملي بين صفات الله الحسنى وبين تزكية النفس من الحسد والكِبر.',
      'استشعار جمال التكامل بين العقل المتفكّر والقلب الذاكر.',
    ],
    spiritualFruitsEn: [
      'Calm intellectual resilience against confusion or doubt.',
      'Connecting divine attributes directly to purifying the heart.',
      'Experiencing harmony between thoughtful reason and remembrance of God.',
    ],
    summaryByLocale: {
      ar: 'عرض ميسّر لجوهرة التوحيد وحاشية الباجوري: الإلهيات والنبوات والسمعيات وربط العقيدة بالأخلاق.',
      en: 'Accessible guide to Jawharat al-Tawhid and al-Bajuri: Divinity, Prophethood, Unseen Realities, and ethics.',
      es: 'Guía accesible de Jawharat al-Tawhid: Divinidad, Profecía, Realidades Ocultas y ética.',
      fr: 'Guide clair de Jawharat al-Tawhid : Divinité, Prophétie, Réalités Invisibles et éthique.',
      nl: 'Heldere gids voor Jawharat al-Tawhid: Goddelijkheid, Profeetschap en het Ongeziene.',
      de: 'Verständlicher Leitfaden zu Dschauharat at-Tauhid: Göttlichkeit, Prophetentum und Ethik.',
      tr: 'Cevheretü’t-Tevhid’in ilahiyat, nübüvvet ve sem‘iyyat esaslarının sade anlatımı.',
      id: 'Panduan ringkas Jauharatut Tauhid: Ilahiyat, Nubuwat, Sam’iyat, dan akhlak mulia.',
      it: 'Guida chiara a Jawharat al-Tawhid: Divinità, Profezia, Realtà Invisibili ed etica.',
    },
    references: [
      {
        bookAr: 'تحفة المريد على جوهرة التوحيد',
        bookEn: 'Tuhfat al-Murid on Jawharat al-Tawhid',
        authorAr: 'الإمام الأكبر إبراهيم الباجوري (شيخ الأزهر)',
        authorEn: 'Grand Imam Ibrahim al-Bajuri',
        eraAr: 'ت ١٢٧٧ هـ',
        eraEn: 'd. 1277 AH',
      },
      {
        bookAr: 'كبرى اليقينيات الكونية',
        bookEn: 'Kubra al-Yaqiniyyat al-Kawniyyah',
        authorAr: 'د. محمد سعيد رمضان البوطي (دكتوراه الأزهر الشريف)',
        authorEn: 'Dr. M. S. Ramadan al-Buti (Al-Azhar PhD)',
        eraAr: 'العصر الحديث',
        eraEn: 'Modern Scholarship',
      },
    ],
    studioQuoteAr: 'التوحيد في المدرسة الأزهرية ليس جدلاً جافاً؛ بل معرفةٌ تُنير العقل، وتُورث القلب أدباً وحياءً ومحبةً وخلقاً كريماً.',
    studioQuoteEn: 'In the Al-Azhar tradition, theology is never dry debate—it is knowledge that illuminates the mind and adorns the heart with humility, love, and noble character.',
    keywords: ['جوهرة التوحيد', 'الباجوري', 'اللقاني', 'الأزهر', 'الإلهيات', 'النبوات', 'السمعيات', 'صفات الله'],
  },

  {
    id: 'text-ghazali',
    order: 9,
    moduleId: 'texts',
    title: {
      ar: 'قواعد العقائد والاقتصاد في الاعتقاد — الإمام أبو حامد الغزالي',
      en: 'Foundations of Belief — Imam Abu Hamid al-Ghazali',
      es: 'Fundamentos de la Creencia — Imam Abu Hamid al-Ghazali',
      fr: 'Les Fondements de la Croyance — Imam Abu Hamid al-Ghazali',
      nl: 'Grondslagen van het Geloof — Imam Abu Hamid al-Ghazali',
      de: 'Grundlagen des Glaubens — Imam Abu Hamid al-Ghazali',
      tr: 'Kavaidü’l-Akaid — İmam Ebu Hamid el-Gazali',
      id: 'Qawa’id al-Aqa’id — Imam Abu Hamid al-Ghazali',
      it: 'Fondamenti del Credo — Imam Abu Hamid al-Ghazali',
    },
    subtitleAr: 'حجة الإسلام الغزالي (ت ٥٠٥هـ) — نقل العقيدة من العقل النظري إلى ذوق الإيمان وحضور القلب',
    subtitleEn: 'Hujjat al-Islam al-Ghazali (d. 505 AH)—moving faith from abstract theory into living certainty and presence of heart',
    quranEvidences: [
      {
        surah: 13,
        ayah: 28,
        surahNameAr: 'سورة الرعد',
        surahNameEn: 'Surah Ar-Ra‘d',
        arabicText: 'الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُمْ بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
        translationEn: 'Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «ثَلَاثٌ مَنْ كُنَّ فِيهِ وَجَدَ حَلَاوَةَ الْإِيمَانِ: أَنْ يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ الْمَرْءَ لَا يُحِبُّهُ إِلَّا لِلَّهِ، وَأَنْ يَكْرَهَ أَنْ يَعُودَ فِي الْكُفْرِ كَمَا يَكْرَهُ أَنْ يُقْذَفَ فِي النَّارِ».',
      translationEn:
        'The Messenger of Allah ﷺ said: “Whoever has three qualities will taste the sweetness of faith: that Allah and His Messenger are more beloved to him than anything else; that he loves a person solely for Allah’s sake; and that he hates returning to disbelief as he hates being cast into fire.”',
      narratorAr: 'أنس بن مالك رضي الله عنه',
      narratorEn: 'Anas ibn Malik (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب الإيمان، حديث رقم ١٦، وصحيح مسلم ٤٣',
      sourceEn: 'Sahih al-Bukhari #16 & Sahih Muslim #43',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Sahih (Agreed Upon)',
    },
    rationalProofTitleAr: 'منهج الإمام الغزالي في التدرّج الإيماني وحفظ فطرة الناس',
    rationalProofTitleEn: 'Imam al-Ghazali’s Balanced Method for Protecting Living Faith',
    rationalProofParagraphsAr: [
      'يرى حجة الإسلام أبو حامد الغزالي أن علم الكلام والعقيدة النظرية كـ«الدواء» يُستعمل بقدر الحاجة لدفع الشبهة وحماية الإيمان، أما «الغذاء» الدائم للروح فهو تدبر القرآن وذكر الله والعمل الصالح ومحبة الله والرحمة بالخلق.',
      'وقد رسّخ في كتابه «قواعد العقائد» (الكتاب الثاني من إحياء علوم الدين) وكتابه «فيصل التفرقة» قاعدةً عظيمة لحماية السلم المجتمعي والديني: وهي التحذير الشديد من التساهل في التكفير، وأن باب الإيمان واسع رحب، وأن الاختلاف في المسائل الفرعية أو الاجتهادية لا يُخرج مسلماً من دائرة الإسلام.',
      'كما بيّن الغزالي أن أرفع درجات الإيمان هو «اليقين القلبي» الذي يثمر التوكل والمحبة والرضا، بحيث يرى المؤمن أثر رحمة الله وحكمته في تفاصيل يومه.',
    ],
    rationalProofParagraphsEn: [
      'Imam al-Ghazali famously taught that scholastic debate serves as medicine when doubts arise, whereas the daily nourishment of the soul is reflecting on the Quran, remembrance of Allah, sincere worship, and compassion toward creation.',
      'In Qawa’id al-Aqa’id and Faysal al-Tafriqah, he established a landmark principle of Islamic moderation: warning sternly against reckless takfir and affirming that valid scholarly differences never place a believer outside Islam.',
    ],
    editorialSummaryAr:
      'يعيدنا الإمام الغزالي إلى جوهر الدين: أن نذوق «حلاوة الإيمان» في قلوبنا، لا أن نُغرق أنفسنا في خصومات كلامية تُقسّي القلوب وتُضيّع الأوقات.',
    editorialSummaryEn:
      'Imam al-Ghazali brings us back to the heart of religion—tasting the sweetness of faith rather than getting lost in harsh, heart-hardening arguments.',
    spiritualFruitsAr: [
      'تحويل المعرفة العقدية إلى ذوق إيماني حي وطمأنينة قلبية.',
      'رفض الجدل العقيم والحفاظ على أدب الخلاف وسعة الصدر.',
      'الجمع بين حراسة العقل بالعلم وتغذية الروح بالذكر والقرآن.',
    ],
    spiritualFruitsEn: [
      'Turning theology into living serenity and love of God.',
      'Refusing sterile arguments and upholding scholarly courtesy.',
      'Nourishing both intellect with clarity and heart with remembrance.',
    ],
    summaryByLocale: {
      ar: 'منهج الإمام الغزالي في قواعد العقائد: تذوّق حلاوة الإيمان، التحذير من التكفير، والجمع بين العقل وحضور القلب.',
      en: 'Imam al-Ghazali’s approach: tasting the sweetness of faith, warning against takfir, and uniting intellect with heart.',
      es: 'El enfoque del Imam al-Ghazali: saborear la dulzura de la fe y unir razón y corazón.',
      fr: 'L’approche d’al-Ghazali : goûter la douceur de la foi et unir raison et cœur.',
      nl: 'Al-Ghazali’s aanpak: de zoetheid van het geloof proeven en verstand met hart verbinden.',
      de: 'Al-Ghazalis Ansatz: Die Süße des Glaubens kosten und Vernunft mit dem Herzen vereinen.',
      tr: 'İmam Gazali’nin yaklaşımı: İmanın tadına varmak, tekfirden sakınmak, akıl ile kalbi birleştirmek.',
      id: 'Pendekatan Imam al-Ghazali: merasakan manisnya iman dan menyatukan akal dengan hati.',
      it: 'L’approccio di al-Ghazali: gustare la dolcezza della fede unendo mente e cuore.',
    },
    references: [
      {
        bookAr: 'إحياء علوم الدين — كتاب قواعد العقائد',
        bookEn: 'Ihya Ulum al-Din — Book of Foundations of Creed',
        authorAr: 'الإمام أبو حامد الغزالي',
        authorEn: 'Imam Abu Hamid al-Ghazali',
        eraAr: 'ت ٥٠٥ هـ',
        eraEn: 'd. 505 AH',
      },
      {
        bookAr: 'الاقتصاد في الاعتقاد وفيصل التفرقة',
        bookEn: 'Moderation in Belief & The Decisive Criterion',
        authorAr: 'الإمام أبو حامد الغزالي',
        authorEn: 'Imam Abu Hamid al-Ghazali',
        eraAr: 'ت ٥٠٥ هـ',
        eraEn: 'd. 505 AH',
      },
    ],
    studioQuoteAr: 'علم العقيدة دواءٌ يحفظ الإيمان من الشبهات، أما غذاء الروح الدائم فهو القرآن والذكر والرحمة وحضور القلب مع الله.',
    studioQuoteEn: 'Theology is the medicine that guards faith against doubt; the soul’s daily nourishment is the Quran, remembrance, mercy, and presence with God.',
    keywords: ['أبو حامد الغزالي', 'الغزالي', 'قواعد العقائد', 'الاقتصاد في الاعتقاد', 'حلاوة الإيمان', 'فيصل التفرقة'],
  },

  {
    id: 'text-mghazali',
    order: 10,
    moduleId: 'texts',
    title: {
      ar: 'عقيدة المسلم — الشيخ محمد الغزالي (العقيدة الحية والمجتمع الصالح)',
      en: 'Aqidat al-Muslim — Sheikh Muhammad al-Ghazali',
      es: 'El Credo del Musulmán — Sheikh Muhammad al-Ghazali',
      fr: 'La Croyance du Musulman — Cheikh Muhammad al-Ghazali',
      nl: 'De Geloofsleer van de Moslim — Sheikh Muhammad al-Ghazali',
      de: 'Der Glaube des Muslims — Scheich Muhammad al-Ghazali',
      tr: 'Müslümanın Akidesi — Şeyh Muhammed Gazali',
      id: 'Akidah Seorang Muslim — Syekh Muhammad al-Ghazali',
      it: 'Il Credo del Musulmano — Sheikh Muhammad al-Ghazali',
    },
    subtitleAr: 'الشيخ محمد الغزالي (١٩١٧–١٩٩٦م) — كيف تصنع العقيدة السليمة إنساناً متوازناً وخلقاً رفيعاً',
    subtitleEn: 'Sheikh Muhammad al-Ghazali (1917–1996)—how sound faith shapes ethical character and constructive society',
    quranEvidences: [
      {
        surah: 16,
        ayah: 97,
        surahNameAr: 'سورة النحل',
        surahNameEn: 'Surah An-Nahl',
        arabicText:
          'مَنْ عَمِلَ صَالِحًا مِنْ ذَكَرٍ أَوْ أُنْثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُمْ بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ',
        translationEn:
          'Whoever does righteousness, whether male or female, while a believer — We will surely cause them to live a good life, and We will surely give them their reward according to the best of what they used to do.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «الْإِيمَانُ بِضْعٌ وَسَبْعُونَ شُعْبَةً، فَأَفْضَلُهَا قَوْلُ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَدْنَاهَا إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ، وَالْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ».',
      translationEn:
        'The Messenger of Allah ﷺ said: “Faith has over seventy branches: the highest is declaring there is no deity except Allah, the lowest is removing harm from the road, and modesty is a branch of faith.”',
      narratorAr: 'أبو هريرة رضي الله عنه',
      narratorEn: 'Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم — كتاب الإيمان، حديث رقم ٣٥ (وأصله في البخاري رقم ٩)',
      sourceEn: 'Sahih Muslim #35 & Sahih al-Bukhari #9',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Sahih (Agreed Upon)',
    },
    rationalProofTitleAr: 'تجديد عرض العقيدة في كتاب «عقيدة المسلم» بروح الأزهر المستنير',
    rationalProofTitleEn: 'Reviving Living Faith in Sheikh Muhammad al-Ghazali’s Classic',
    rationalProofParagraphsAr: [
      'جاء كتاب «عقيدة المسلم» للعالم الأزهري الجليل الشيخ محمد الغزالي رحمه الله ليعرض أصول الإيمان بلغة مشرقة تخاطب عقل إنسان العصر وقلبه معاً، وتنتشله من الجمود النظري إلى العمل المثمر.',
      'يؤكد الشيخ محمد الغزالي أن الإيمان الحق في الإسلام لا ينفصل أبداً عن الأخلاق والعمل والعدل وإتقان الحياة؛ فكما أن «لا إله إلا الله» هي أعلى شعب الإيمان، فإن «إماطة الأذى عن الطريق» ونظافة البيئة والصدق في المعاملة وأمانة الوظيفة كلها من صميم الإيمان!',
      'ويرفض الغزالي التديّن الشكلي الغليظ الذي يخاصم الجمال والعلم والعقل، ويبيّن أن التوحيد الأصيل يفتح أمام المسلم أبواب العلم النافع والتعمير والرحمة بالخلق جميعاً.',
    ],
    rationalProofParagraphsEn: [
      'Al-Azhar scholar Sheikh Muhammad al-Ghazali authored Aqidat al-Muslim to present Islamic belief in clear, vibrant language that bridges timeless revelation with modern life.',
      'He highlights that authentic faith is inseparable from ethics, excellence, and public benefit—just as declaring Allah’s Oneness is the highest branch of faith, removing harm from the street, integrity at work, and kindness to neighbors are vital expressions of that very same faith.',
    ],
    editorialSummaryAr:
      'عقيدتك الصحيحة تظهر في لطف كلامك، وأمانة عملك، ونظافة طريقك، ورحمتك بأهلك وجيرانك؛ فالإيمان والعمل الصالح جناحان لا يطير أحدهما بغير الآخر.',
    editorialSummaryEn:
      'Authentic creed shines in gentle speech, honest work, care for your community, and compassion toward family and neighbors.',
    spiritualFruitsAr: [
      'جعل إتقان العمل والصدق في المعاملات عبادةً يبتغى بها وجه الله.',
      'الربط اليومي بين شعب الإيمان وسلوكنا في البيت والشارع والعمل.',
      'الجمع بين الاعتزاز بالإيمان والانفتاح الواعي على العلم النافع.',
    ],
    spiritualFruitsEn: [
      'Turning excellence and honesty at work into daily worship.',
      'Living the branches of faith in home, street, and community.',
      'Combining confident faith with openness to beneficial knowledge.',
    ],
    summaryByLocale: {
      ar: 'رؤية الشيخ محمد الغزالي في «عقيدة المسلم»: الإيمان الحي المرتبط بالأخلاق وإتقان العمل وعمارة الحياة.',
      en: 'Sheikh Muhammad al-Ghazali’s vision: living faith united with ethics, excellence, and constructive life.',
      es: 'La visión de Muhammad al-Ghazali: fe viva unida a la ética y a la excelencia cotidiana.',
      fr: 'La vision de Muhammad al-Ghazali : une foi vivante unie à l’éthique et à l’excellence.',
      nl: 'Muhammad al-Ghazali’s visie: levend geloof verbonden met ethiek en maatschappelijke inzet.',
      de: 'Muhammad al-Ghazalis Vision: Lebendiger Glaube verbunden mit Ethik und Tatkraft.',
      tr: 'Şeyh Muhammed Gazali’nin yaklaşımı: Ahlak, iş ahlakı ve hayatı imar ile bütünleşen canlı iman.',
      id: 'Visi Syekh Muhammad al-Ghazali: iman hidup yang menyatu dengan akhlak dan amal saleh.',
      it: 'La visione di Muhammad al-Ghazali: fede viva unita all’etica e all’eccellenza nel lavoro.',
    },
    references: [
      {
        bookAr: 'عقيدة المسلم',
        bookEn: 'Aqidat al-Muslim',
        authorAr: 'الشيخ محمد الغزالي (الأزهر الشريف)',
        authorEn: 'Sheikh Muhammad al-Ghazali (Al-Azhar)',
        eraAr: 'ت ١٩٩٦ م',
        eraEn: 'd. 1996 CE',
      },
      {
        bookAr: 'خلق المسلم',
        bookEn: 'Muslim’s Character',
        authorAr: 'الشيخ محمد الغزالي',
        authorEn: 'Sheikh Muhammad al-Ghazali',
        eraAr: 'ت ١٩٩٦ م',
        eraEn: 'd. 1996 CE',
      },
    ],
    studioQuoteAr: 'الإيمان الحق لا ينفصل عن الخلق والعمل؛ فمن صدق في «لا إله إلا الله» صدق في أمانته ورحمته وإتقانه للحياة.',
    studioQuoteEn: 'True faith is never detached from character and action—whoever is sincere in affirming Allah’s Oneness is sincere in honesty, mercy, and excellence.',
    keywords: ['محمد الغزالي', 'عقيدة المسلم', 'شعب الإيمان', 'الحياة الطيبة', 'الأخلاق', 'الأزهر'],
  },

  {
    id: 'text-shaltout-tayeb',
    order: 11,
    moduleId: 'texts',
    title: {
      ar: 'المنهج الأزهري الوسطي — الإمام محمود شلتوت والإمام الأكبر د. أحمد الطيب',
      en: 'The Al-Azhar Middle Way — Grand Imams Shaltout & Ahmed al-Tayeb',
      es: 'La Vía Moderada de Al-Azhar — Grandes Imanes Shaltout y Al-Tayeb',
      fr: 'La Voie du Juste Milieu d’Al-Azhar — Grands Imams Shaltout et Al-Tayeb',
      nl: 'De Al-Azhar Middenweg — Grootimams Shaltout en Ahmed al-Tayeb',
      de: 'Der Al-Azhar-Mittelweg — Großimame Schaltut und Ahmed al-Tayeb',
      tr: 'El-Ezher Orta Yol Metodolojisi — İmam Şeltut ve Ahmed et-Tayyib',
      id: 'Manhaj Wasathiyah Al-Azhar — Imam Besar Syaltut & Ahmed al-Tayeb',
      it: 'La Via Moderata di Al-Azhar — Grandi Imam Shaltout e Al-Tayeb',
    },
    subtitleAr: 'سر استمرار الأزهر لأكثر من ألف عام — التعددية الفقهية، التسامح، ووحدة الأمة',
    subtitleEn: 'Why Al-Azhar’s balanced scholarship has preserved unity for over a millennium',
    quranEvidences: [
      {
        surah: 2,
        ayah: 143,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا',
        translationEn: 'And thus We have made you a justly balanced community that you will be witnesses over the people and the Messenger will be a witness over you.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا».',
      translationEn:
        'The Messenger of Allah ﷺ said: “Make things easy and do not make them difficult; give glad tidings and do not drive people away.”',
      narratorAr: 'أنس بن مالك رضي الله عنه',
      narratorEn: 'Anas ibn Malik (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب العلم، حديث رقم ٦٩، وصحيح مسلم ١٧٣٤',
      sourceEn: 'Sahih al-Bukhari #69 & Sahih Muslim #1734',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Sahih (Agreed Upon)',
    },
    rationalProofTitleAr: 'لماذا مثّلت المدرسة الأزهرية صمّام الأمان للعقيدة الوسطية؟',
    rationalProofTitleEn: 'Why Al-Azhar’s Balanced School Protects Faith and Social Harmony',
    rationalProofParagraphsAr: [
      'يقرّر الإمام الأكبر الشيخ محمود شلتوت في كتابه الخالد «الإسلام عقيدة وشريعة» أن العقيدة هي الأساس النظري القلبي الذي يضبط علاقة الإنسان بربه، والشريعة هي التطبيق العملي الرحيم الذي ينظّم علاقته بنفسه وأسرته ومجتمعه، وأن التيسير ورفع الحرج من أعظم مقاصد الإسلام.',
      'ويبيّن فضيلة الإمام الأكبر أ.د. أحمد الطيب شيخ الأزهر في دراساته ومقالاته حول «التراث والتجديد» و«الأشعرية والوسطية» أن سر بقاء المنهج الأزهري مقبولاً لدى جمهرة المسلمين عبر ألف عام هو قيامه على ثلاث دعائم متكاملة: (١) عقيدة أهل السنة الوسطية التي لا تُكفّر مسلماً وتجمع بين النقل الصحيح والعقل السليم، (٢) تدريس المذاهب الفقهية المعتبرة جميعاً بإنصاف ورحابة صدر، (٣) تزكية النفس والأخلاق الروحية المنضبطة بالكتاب والسنة.',
      'وبهذا المنهج المتوازن يحتمي المسلم المعاصر من طرفَي الغلو والتشدد من جهة، ومن التفريط وضياع الثوابت من جهة أخرى.',
    ],
    rationalProofParagraphsEn: [
      'In his landmark work Al-Islam: Aqidah wa Shariah, Grand Imam Mahmoud Shaltout demonstrates that creed anchors the heart’s relationship with God while law brings mercy and justice into daily life, always guided by easing hardship.',
      'Grand Imam Dr. Ahmed al-Tayeb highlights three enduring pillars of Al-Azhar’s millennium-long moderation: (1) mainstream Sunni theology uniting sound scripture and reason while rejecting takfir, (2) teaching all recognized legal schools with scholarly respect, and (3) ethical spiritual refinement grounded in Quran and Sunnah.',
    ],
    editorialSummaryAr:
      'الوسطية ليست تنازلاً عن الدين ولا تشدداً يُنفّر الناس منه؛ بل هي الاستقامة على هدي النبي ﷺ: تيسيرٌ وتبشيرٌ وعلمٌ موثّقٌ وقلبٌ يتّسع للناس بالرحمة والحكمة.',
    editorialSummaryEn:
      'Moderation (wasatiyyah) is neither compromise nor harshness—it is walking the upright Prophetic path of ease, glad tidings, authentic knowledge, and wide-hearted mercy.',
    spiritualFruitsAr: [
      'اعتدال الفهم والخطاب: «يسّروا ولا تعسّروا وبشّروا ولا تنفّروا».',
      'احترام التعددية الفقهية المعتبرة والعلماء الربانيين دون تعصّب أعمى.',
      'بناء شخصية مسلمة واثقة وهادئة، تجمع بين الأصالة والرحمة والانفتاح الإيجابي.',
    ],
    spiritualFruitsEn: [
      'Gentle, encouraging speech that brings hearts closer to God.',
      'Respect for recognized scholarly diversity without fanaticism.',
      'A calm, confident Muslim identity uniting authenticity and compassion.',
    ],
    summaryByLocale: {
      ar: 'ركائز المنهج الأزهري الوسطي عند الإمام شلتوت والإمام الأكبر د. أحمد الطيب: التوحيد الجامع، رحابة الفقه، والتزكية.',
      en: 'Pillars of Al-Azhar’s balanced methodology in Grand Imams Shaltout and Ahmed al-Tayeb.',
      es: 'Pilares de la vía moderada de Al-Azhar según los Grandes Imanes Shaltout y Al-Tayeb.',
      fr: 'Piliers du juste milieu d’Al-Azhar selon les Grands Imams Shaltout et Al-Tayeb.',
      nl: 'Pijlers van de Al-Azhar middenweg volgens Grootimams Shaltout en Al-Tayeb.',
      de: 'Säulen des Al-Azhar-Mittelwegs bei Großimam Schaltut und Ahmed al-Tayeb.',
      tr: 'İmam Şeltut ve Ahmed et-Tayyib’de El-Ezher orta yol metodolojisinin temel direkleri.',
      id: 'Pilar manhaj wasathiyah Al-Azhar menurut Imam Besar Syaltut dan Dr. Ahmed al-Tayeb.',
      it: 'Pilastri della via moderata di Al-Azhar nei Grandi Imam Shaltout e Al-Tayeb.',
    },
    references: [
      {
        bookAr: 'الإسلام عقيدة وشريعة',
        bookEn: 'Al-Islam: Creed and Law',
        authorAr: 'الإمام الأكبر الشيخ محمود شلتوت',
        authorEn: 'Grand Imam Mahmoud Shaltout',
        eraAr: 'شيخ الأزهر الأسبق',
        eraEn: 'Former Grand Imam of Al-Azhar',
      },
      {
        bookAr: 'مقومات الإسلام وحديث في التراث والوسطية',
        bookEn: 'Foundations of Islam & Discourse on Moderation',
        authorAr: 'الإمام الأكبر أ.د. أحمد الطيب',
        authorEn: 'Grand Imam Prof. Dr. Ahmed al-Tayeb',
        eraAr: 'شيخ الأزهر الشريف',
        eraEn: 'Grand Imam of Al-Azhar',
      },
    ],
    studioQuoteAr: 'الوسطية الأزهرية هي هدي النبي ﷺ في أصفى صوره: عقيدةٌ تجمع ولا تُكفّر، وفقهٌ ييسّر ولا يُعسّر، وقلبٌ يرحم الخلق جميعاً.',
    studioQuoteEn: 'Al-Azhar moderation is the Prophetic way in its clearest form: creed that unites without takfir, law that eases hardship, and a heart full of mercy.',
    keywords: ['الأزهر', 'الوسطية', 'محمود شلتوت', 'أحمد الطيب', 'الإسلام عقيدة وشريعة', 'التيسير'],
  },

  // =========================================================================
  // MODULE 3: DESTINY, TRIALS & NEARNESS TO ALLAH (القدر والابتلاء والأنس بالله)
  // =========================================================================
  {
    id: 'destiny-trials',
    order: 12,
    moduleId: 'destiny',
    title: {
      ar: 'حكمة الابتلاء ولطف الله الخفي عند الشدائد',
      en: 'The Wisdom of Trials & Allah’s Subtle Gentleness in Hardship',
      es: 'La Sabiduría de las Pruebas y la Sutileza de Dios',
      fr: 'La Sagesse des Épreuves et la Douceur Cachée de Dieu',
      nl: 'De Wijsheid van Beproevingen en Allahs Subtiele Zachtheid',
      de: 'Die Weisheit der Prüfungen und Allahs verborgene Milde',
      tr: 'İmtihanın Hikmeti ve Zorlukta İlahî Lütuf',
      id: 'Hikmah Ujian & Kelembutan Tersembunyi dari Allah',
      it: 'La Saggezza delle Prove e la Dolcezza Nascosta di Dio',
    },
    subtitleAr: 'لماذا يبتلى المؤمن؟ كيف يرفع الله الدرجات ويصنع بالصبر جبراً لا يُتصور؟',
    subtitleEn: 'Why trials occur and how divine wisdom turns patience into elevation and hidden mercy',
    quranEvidences: [
      {
        surah: 2,
        ayah: 155,
        endAyah: 157,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText:
          'وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِنَ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ ﴿١٥٥﴾ الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴿١٥٦﴾ أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ',
        translationEn:
          'And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient—who, when disaster strikes them, say, “Indeed we belong to Allah, and indeed to Him we will return.” Those are the ones upon whom are blessings from their Lord and mercy.',
      },
      {
        surah: 94,
        ayah: 5,
        endAyah: 6,
        surahNameAr: 'سورة الشرح',
        surahNameEn: 'Surah Ash-Sharh',
        arabicText: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٥﴾ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
        translationEn: 'For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ؛ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ».',
      translationEn:
        'The Messenger of Allah ﷺ said: “How wonderful is the affair of the believer, for all of his affairs are good—and that applies to no one except the believer. If good times come to him, he is grateful and that is good for him; if hardship befalls him, he is patient and that is good for him.”',
      narratorAr: 'صهيب الرومي رضي الله عنه',
      narratorEn: 'Suhayb al-Rumi (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم — كتاب الزهد والرقائق، حديث رقم ٢٩٩٩',
      sourceEn: 'Sahih Muslim — Book of Asceticism, Hadith #2999',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    rationalProofTitleAr: 'فهم الابتلاء في ميزان الحكمة والرحمة الإلهية',
    rationalProofTitleEn: 'Understanding Hardship Through Divine Wisdom and Mercy',
    rationalProofParagraphsAr: [
      'أوضح العلماء أن الابتلاء ليس علامة غضبٍ من الله، بل أشد الناس بلاءً الأنبياء ثم الأمثل فالأمثل؛ فالحياة الدنيا دار اختبار ونضج لا دار جزاء نهائي. وكما يُصقَل الذهب بالنار فتزول شوائبه وتظهر قيمته، كذلك تصنع الشدائد في المؤمن عمقاً ورحمةً وتعلقاً صادقاً بالله.',
      'وتأمّل التعبير القرآني الدقيق: ﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا﴾ — لم يقل «بعد العسر» بل قال «مع العسر»، لأن اللطف الإلهي ينزل في قلب المحنة نفسها صبراً وفرجاً ومعيةً، كما أن «العسر» جاء معرفاً و«اليسر» منكّراً، فالعسر واحد واليسر يتعدد ويتسع.',
      'والابتلاء يدعونا إلى أمرين متكاملين: الأخذ بأسباب التداوي والفرج، واللجوء الصادق إلى الله بالدعاء والصبر دون جزع ولا سوء ظن بالله.',
    ],
    rationalProofParagraphsEn: [
      'Scholars remind us that hardship is never a sign of divine abandonment—the Prophets themselves faced the deepest trials. Worldly life is an arena of growth and refinement, not the final abode of reward.',
      'Notice the exquisite Quranic phrasing: “With hardship comes ease”—not merely after it, because Allah’s subtle gentleness accompanies the believer inside the very trial itself, multiplying ease beyond every difficulty.',
    ],
    editorialSummaryAr:
      'إذا ضاقت بك الدنيا فاذكر أن الله «اللطيف» يدبّر لك الخير من حيث لا تحتسب، وأن كل دمعة صبرٍ وكلمة «إنا لله وإنا إليه راجعون» تفتح لك أبواب صلواتٍ ورحمةٍ وهدايةٍ من رب العالمين.',
    editorialSummaryEn:
      'When life feels heavy, remember that Al-Latif (the Subtle and Gentle) weaves mercy in ways unseen, and every tear of patient trust invites blessings and guidance from your Lord.',
    spiritualFruitsAr: [
      'قراءة المحن بعين الرجاء وحسن الظن بالله لا بعين اليأس أو الاعتراض.',
      'استشعار معية الله الخاصة للصابرين: ﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾.',
      'التعاطف مع آلام الآخرين ومواساتهم بقلب رقيق ذاق معنى اللطف الإلهي.',
    ],
    spiritualFruitsEn: [
      'Viewing hardship through hope and trust rather than despair.',
      'Feeling Allah’s special nearness to the patient.',
      'Growing deeper empathy for anyone else walking through pain.',
    ],
    summaryByLocale: {
      ar: 'حكمة الابتلاء في القرآن والسنة: ليس علامة غضب بل رفع درجات وتطهير ولطف إلهي يصاحب العسر بيسرين.',
      en: 'The wisdom of trials: not divine anger, but spiritual elevation and subtle mercy accompanying every hardship.',
      es: 'La sabiduría de las pruebas: elevación espiritual y misericordia sutil junto a cada dificultad.',
      fr: 'La sagesse des épreuves : élévation spirituelle et douceur divine accompagnant chaque difficulté.',
      nl: 'De wijsheid van beproevingen: verheffing en goddelijke mildheid naast elke moeilijkheid.',
      de: 'Die Weisheit der Prüfungen: Geistige Erhebung und göttliche Milde inmitten jeder Not.',
      tr: 'İmtihanın hikmeti: Gazap değil, derece yükselmesi ve her zorlukla beraber gelen ilahî lütuf.',
      id: 'Hikmah ujian: bukan murka Allah, melainkan pengangkatan derajat dan kemudahan bersama kesulitan.',
      it: 'La saggezza delle prove: elevazione spirituale e dolcezza divina insieme a ogni difficoltà.',
    },
    references: [
      {
        bookAr: 'خواطر الإمام الشعراوي حول الابتلاء والفرج',
        bookEn: 'Reflections of Imam al-Shaarawi on Trials & Relief',
        authorAr: 'الشيخ محمد متولي الشعراوي',
        authorEn: 'Imam Muhammad Mutawalli al-Shaarawi',
        eraAr: 'الأزهر الشريف',
        eraEn: 'Al-Azhar',
      },
      {
        bookAr: 'عدة الصابرين وذخيرة الشاكرين',
        bookEn: 'Patience and Gratitude',
        authorAr: 'الإمام ابن قيم الجوزية',
        authorEn: 'Imam Ibn al-Qayyim',
        eraAr: 'ت ٧٥١ هـ',
        eraEn: 'd. 751 AH',
      },
    ],
    studioQuoteAr: 'لم يقل ربك «بعد العسر يسراً» بل قال ﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا﴾؛ لأن لطف الله ينزل في قلب المحنة نفسها جبراً وفرجاً ومعيةً.',
    studioQuoteEn: 'Allah said “With hardship comes ease”—for His subtle gentleness descends right inside the trial itself with comfort and relief.',
    keywords: ['الابتلاء', 'الصبر', 'مع العسر يسرا', 'اللطف الخفي', 'المصيبة', 'جبر الخاطر', 'الفرج'],
  },

  {
    id: 'destiny-choice',
    order: 13,
    moduleId: 'destiny',
    title: {
      ar: 'التوفيق بين القضاء والقدر وحرية الاختيار والمسؤولية',
      en: 'Reconciling Divine Decree with Human Free Will & Responsibility',
      es: 'Armonía entre el Decreto Divino y el Libre Albedrío',
      fr: 'Concilier Décret Divin, Libre Arbitre et Responsabilité',
      nl: 'Goddelijke Voorbeschikking en Menselijke Vrije Wil in Harmonie',
      de: 'Einklang von göttlicher Bestimmung und menschlicher Freiheit',
      tr: 'Kader ile İnsan İradesi ve Sorumluluğunun Dengesi',
      id: 'Menyelaraskan Takdir Allah dengan Ikhtiar & Tanggung Jawab Manusia',
      it: 'Armonia tra Decreto Divino, Libero Arbitrio e Responsabilità',
    },
    subtitleAr: 'الإنسان مسيّر فيما لا يملك ومخيّر فيما كُلّف به — إجابة أزهرية شافية لأشهر سؤال عقدي',
    subtitleEn: 'A clear Al-Azhar answer to one of life’s deepest questions: where destiny meets genuine choice',
    quranEvidences: [
      {
        surah: 76,
        ayah: 3,
        surahNameAr: 'سورة الإنسان',
        surahNameEn: 'Surah Al-Insan',
        arabicText: 'إِنَّا هَدَيْنَاهُ السَّبِيلَ إِمَّا شَاكِرًا وَإِمَّا كَفُورًا',
        translationEn: 'Indeed, We guided him to the way, be he grateful or be he ungrateful.',
      },
      {
        surah: 91,
        ayah: 7,
        endAyah: 10,
        surahNameAr: 'سورة الشمس',
        surahNameEn: 'Surah Ash-Shams',
        arabicText:
          'وَنَفْسٍ وَمَا سَوَّاهَا ﴿٧﴾ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ﴿٨﴾ قَدْ أَفْلَحَ مَنْ زَكَّاهَا ﴿٩﴾ وَقَدْ خَابَ مَنْ دَسَّاهَا',
        translationEn:
          'And [by] the soul and He who proportioned it and inspired it [with discernment of] its wickedness and its righteousness, he has succeeded who purifies it, and he has failed who instills it [with corruption].',
      },
    ],
    hadithEvidence: {
      arabicText:
        'سُئل النبي ﷺ: أفلا نتكل على كتابنا وندع العمل؟ فقال ﷺ: «اعْمَلُوا فَكُلٌّ مُيَسَّرٌ لِمَا خُلِقَ لَهُ؛ أَمَّا مَنْ كَانَ مِنْ أَهْلِ السَّعَادَةِ فَيُيَسَّرُ لِعَمَلِ أَهْلِ السَّعَادَةِ».',
      translationEn:
        'The Prophet ﷺ was asked: “Should we not simply rely on what is written and abandon action?” He replied: “Act and strive! For each person is facilitated toward that for which they were created; whoever is of the people of felicity will be facilitated toward righteous deeds.”',
      narratorAr: 'علي بن أبي طالب رضي الله عنه',
      narratorEn: 'Ali ibn Abi Talib (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب التفسير، حديث رقم ٤٩٤٩، وصحيح مسلم ٢٦٤٧',
      sourceEn: 'Sahih al-Bukhari #4949 & Sahih Muslim #2647',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Sahih (Agreed Upon)',
    },
    rationalProofTitleAr: 'التحقيق العلمي الأزهري لدائرتَي التسيير والتخيير في حياة الإنسان',
    rationalProofTitleEn: 'The Two Spheres of Human Existence in Al-Azhar Scholarship',
    rationalProofParagraphsAr: [
      'يفرّق الإمام الشعراوي وعلماء الأزهر بين دائرتين واضحتين يدركهما كل إنسان بوجدانه البديهي: دائرة «ما لا اختيار لك فيه» (كلون بشرتك، ومكان ولادتك، ونبض قلبك، وأجلك) وهذه لا يحاسبك الله عليها، بل يبتليك فيها بالصبر أو الشكر.',
      'ودائرة «التكليف والاختيار الحر» (كالصدق أو الكذب، والأمانة أو الخيانة، والصلاة أو تركها، وإكرام والديك أو عقوقهما)، وهنا منحك الله عقلاً وإرادة وقدرة على الترجيح، ومن عدله المطلق أنه لا يكلّف نفساً إلا وسعها ولا يحاسبها إلا على ما اختارته طوعاً.',
      'أما علم الله السابق بما ستختاره فهو كمالٌ في علم الخالق لا إكراهٌ على إرادتك؛ فالله يعلم اختيارك لأنك ستختاره بحريتك، وليس أنك تختاره قهراً لأن الله علمه.',
    ],
    rationalProofParagraphsEn: [
      'Imam al-Shaarawi and Al-Azhar scholars clarify two self-evident spheres in every human life: (1) Things outside our choice (birthplace, heartbeat, lifespan), for which we are never blamed; and (2) The sphere of moral responsibility (honesty vs. deceit, kindness vs. cruelty, prayer vs. neglect), where God has gifted us genuine reason and choice.',
      'Allah’s eternal knowledge of our choices reflects the perfection of His omniscience—never coercion over our will.',
    ],
    editorialSummaryAr:
      'أنت مسؤول عن اختيارك وسعيك لا عن الغيب المحجوب عنك؛ فاختر الخير واصدق النية واعمل بجد، وسييسّرك الله لأبواب السعادة والتوفيق.',
    editorialSummaryEn:
      'You are responsible for your choices and sincere effort, not the unseen future—choose goodness with sincerity, and Allah will open paths of ease and guidance.',
    spiritualFruitsAr: [
      'تحمّل المسؤولية الإيجابية عن القرارات والتطوير المستمر للذات.',
      'ترك التعلّل بالقدر لتبرير الخطأ أو الكسل، والمبادرة بالتوبة والإصلاح.',
      'الطمأنينة في كل ما هو خارج عن إرادتنا بتفويضه إلى الله الحكيم.',
    ],
    spiritualFruitsEn: [
      'Owning personal responsibility and proactive self-growth.',
      'Never using destiny as an excuse for laziness or wrongdoing.',
      'Peaceful surrender regarding outcomes beyond human control.',
    ],
    summaryByLocale: {
      ar: 'الفرق الواضح بين دائرة التسيير ودائرة التخيير، وكيف يجتمع علم الله المحيط مع حرية اختيار الإنسان ومسؤوليته.',
      en: 'Clarifying what lies outside human control versus genuine free choice and accountability.',
      es: 'Claridad entre lo ajeno a nuestra voluntad y la auténtica libertad de elección y responsabilidad.',
      fr: 'Distinguer ce qui échappe à notre contrôle du véritable libre choix et de la responsabilité.',
      nl: 'Het heldere onderscheid tussen wat buiten onze macht ligt en vrije keuze met verantwoordelijkheid.',
      de: 'Klare Unterscheidung zwischen Unverfügbarem und echter menschlicher Wahlfreiheit.',
      tr: 'İnsanın iradesi dışındaki alan ile özgür irade ve sorumluluk alanının açık ayrımı.',
      id: 'Perbedaan jelas antara hal di luar kuasa manusia dan ruang pilihan bebas yang dipertanggungjawabkan.',
      it: 'Chiara distinzione tra ciò che è fuori dal nostro controllo e la vera libertà di scelta.',
    },
    references: [
      {
        bookAr: 'موسوعة الفتاوى والخواطر الإيمانية (التسيير والتخيير)',
        bookEn: 'Al-Shaarawi on Free Will and Destiny',
        authorAr: 'الشيخ محمد متولي الشعراوي',
        authorEn: 'Imam Muhammad Mutawalli al-Shaarawi',
        eraAr: 'ت ١٩٩٨ م',
        eraEn: 'd. 1998 CE',
      },
      {
        bookAr: 'الإنسان بين التسيير والتخيير',
        bookEn: 'Human Beings Between Decree and Free Choice',
        authorAr: 'د. مصطفى محمود وعلماء الأزهر',
        authorEn: 'Dr. Mustafa Mahmoud & Al-Azhar Scholars',
        eraAr: 'العصر الحديث',
        eraEn: 'Modern Islamic Thought',
      },
    ],
    studioQuoteAr: 'عِلمُ الله الأزلي باختيارك كمالٌ في علمه لا إكراهٌ على إرادتك؛ فاعمل للخير واختر الحق، وكلٌ ميسّرٌ لما خُلق له.',
    studioQuoteEn: 'Allah’s foreknowledge of your choice is the perfection of His knowledge, never coercion—choose goodness and strive with sincerity.',
    keywords: ['مسير أم مخير', 'حرية الاختيار', 'القضاء والقدر', 'التكليف', 'المسؤولية', 'الشعراوي'],
  },

  {
    id: 'destiny-love',
    order: 14,
    moduleId: 'destiny',
    title: {
      ar: 'من الخوف إلى المحبة والرجاء والأنس بالله تعالى',
      en: 'From Fear to Love, Hope & Intimacy with Allah',
      es: 'Del Temor al Amor, la Esperanza y la Cercanía con Dios',
      fr: 'De la Crainte à l’Amour, l’Espérance et l’Intimité avec Dieu',
      nl: 'Van Vrees naar Liefde, Hoop en Nabijheid tot Allah',
      de: 'Von Furcht zu Liebe, Hoffnung und Geborgenheit bei Allah',
      tr: 'Korkudan Muhabbete, Ümide ve Allah ile Ünsiyete',
      id: 'Dari Rasa Takut Menuju Cinta, Harap & Kedekatan kepada Allah',
      it: 'Dal Timore all’Amore, alla Speranza e alla Vicinanza con Dio',
    },
    subtitleAr: 'العلاقة الدافئة بالخالق — حسن الظن بالله، القرب، والعبادة بحب وشوق',
    subtitleEn: 'A warm, serene relationship with the Creator—good expectation of God, nearness, and loving devotion',
    quranEvidences: [
      {
        surah: 2,
        ayah: 186,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText:
          'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ',
        translationEn:
          'And when My servants ask you concerning Me — indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.',
      },
      {
        surah: 5,
        ayah: 54,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText: 'يُحِبُّهُمْ وَيُحِبُّونَهُ',
        translationEn: 'He loves them and they love Him.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ فيما يرويه عن ربه عز وجل (حديث قدسي): «أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي؛ فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلَإٍ ذَكَرْتُهُ فِي مَلَإٍ خَيْرٍ مِنْهُمْ، وَإِنْ تَقَرَّبَ إِلَيَّ بِشِبْرٍ تَقَرَّبْتُ إِلَيْهِ ذِرَاعًا».',
      translationEn:
        'Allah the Exalted says (Hadith Qudsi): “I am as My servant thinks of Me, and I am with him whenever he remembers Me. If he remembers Me in himself, I remember him in Myself; and if he draws near to Me a handspan, I draw near to him an arm’s length.”',
      narratorAr: 'أبو هريرة رضي الله عنه',
      narratorEn: 'Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب التوحيد، حديث رقم ٧٤٠٥، وصحيح مسلم ٢٦٧٥',
      sourceEn: 'Sahih al-Bukhari #7405 & Sahih Muslim #2675',
      gradeAr: 'حديث قدسي صحيح متفق عليه',
      gradeEn: 'Sahih Hadith Qudsi (Agreed Upon)',
    },
    rationalProofTitleAr: 'المحبة هي روح العقيدة في القرآن ومنهج الأئمة العارفين',
    rationalProofTitleEn: 'Love of God as the Living Spirit of Islamic Creed',
    rationalProofParagraphsAr: [
      'يُلاحظ المتأمل في القرآن الكريم أن الله تعالى في كل أسئلة الناس للنبي ﷺ كان يقول «قل لهم»، إلا حين سألوا عن ربهم فقال مباشرة بغير واسطة: ﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ﴾؛ إشعاراً بدفء القرب وسرعة الاستجابة وسعة الود الإلهي.',
      'وقد بيّن الإمام الغزالي والإمام الأكبر عبد الحليم محمود رحمهما الله أن العبادات إذا قامت على الخوف وحده صارت ثقيلةً باردة، أما إذا قامت على «محبة الله» ورجاء فضله وحياء العبد من كريمٍ منعمٍ، صارت الصلاة قرة عين، والذكر راحة قلب، والإنفاق سعادة نفس.',
      'وحسن الظن بالله عبادة قلبية جليلة؛ تعني أن تثق أن الله يريد بك الخير والهداية والمغفرة، وأن بابه مفتوح لا يُغلق في وجه تائب أبداً.',
    ],
    rationalProofParagraphsEn: [
      'In the Quran, whenever people asked the Prophet ﷺ a question, Allah responded with “Say to them...” — except when they asked about Allah Himself, where He answered directly without intermediary: “Indeed, I am near.”',
      'Imam al-Ghazali and Grand Imam Abdel-Halim Mahmoud taught that worship driven solely by fear grows heavy, whereas worship animated by love of Allah, gratitude, and hopeful trust makes prayer a source of comfort and joy.',
    ],
    editorialSummaryAr:
      'الله ليس رباً يترصّد لك ليعاقبك، بل هو «الودود الرحيم» الذي يفرح بتوبتك ويقترب منك ذراعاً إذا اقتربت منه شبراً؛ فادخل عليه بقلب يحبه ويرجوه ويأنس بمناجاته.',
    editorialSummaryEn:
      'Allah is Al-Wadud (the Most Loving) who welcomes every single step you take toward Him—turn to Him with love, hope, and heartfelt conversation.',
    spiritualFruitsAr: [
      'تحوّل الصلاة والدعاء من واجب روتيني إلى لحظة راحة ومناجاة دافئة.',
      'تجديد الأمل بعد كل عثرة؛ لأن الله يفرح بتوبة عبده ويمحو السيئات.',
      'امتلاء القلب بالرضا والامتنان لنعم الله الظاهرة والباطنة.',
    ],
    spiritualFruitsEn: [
      'Transforming prayer from routine into warm, restful conversation with God.',
      'Renewed hope after every stumble, knowing Allah welcomes repentance.',
      'A grateful heart attuned to everyday blessings.',
    ],
    summaryByLocale: {
      ar: 'بناء علاقة دافئة مع الله تقوم على المحبة والرجاء وحسن الظن والأنس بمناجاته، وفق القرآن والحديث القدسي الصحيح.',
      en: 'Cultivating a warm relationship with Allah rooted in love, hope, good expectation, and intimate prayer.',
      es: 'Cultivar una relación cálida con Dios basada en el amor, la esperanza y la buena expectativa.',
      fr: 'Cultiver une relation chaleureuse avec Dieu fondée sur l’amour, l’espérance et la confiance.',
      nl: 'Een warme band met Allah opbouwen vanuit liefde, hoop en goed vertrouwen.',
      de: 'Eine warme Beziehung zu Allah aufbauen — gegründet auf Liebe, Hoffnung und Vertrauen.',
      tr: 'Sevgi, ümit, hüsn-i zan ve münacat üzerine kurulu sıcak bir kulluk bilinci.',
      id: 'Membangun kedekatan hangat kepada Allah dengan cinta, harap, dan husnuzan.',
      it: 'Coltivare un legame caldo con Dio basato su amore, speranza e fiducia.',
    },
    references: [
      {
        bookAr: 'الإسلام والإيمان والإحسان (قضية التصوف والمنهج الأزهري)',
        bookEn: 'Islam, Faith & Spiritual Excellence',
        authorAr: 'الإمام الأكبر الشيخ عبد الحليم محمود (شيخ الأزهر)',
        authorEn: 'Grand Imam Abdel-Halim Mahmoud (Al-Azhar)',
        eraAr: 'ت ١٩٧٨ م',
        eraEn: 'd. 1978 CE',
      },
      {
        bookAr: 'إحياء علوم الدين — كتاب المحبة والشوق والأنس والرضا',
        bookEn: 'Book of Love, Longing, Intimacy and Contentment',
        authorAr: 'الإمام أبو حامد الغزالي',
        authorEn: 'Imam Abu Hamid al-Ghazali',
        eraAr: 'ت ٥٠٥ هـ',
        eraEn: 'd. 505 AH',
      },
    ],
    studioQuoteAr: 'اقترب من ربك شبراً يقترب منك ذراعاً؛ فالله الودود القريب يحب منك أن تعبده بالحب والرجاء وحسن الظن والأنس بمناجاته.',
    studioQuoteEn: 'Take one small step toward Allah and He draws far nearer to you—worship the Most Loving with hope, trust, and quiet joy.',
    keywords: ['محبة الله', 'الأنس بالله', 'حسن الظن بالله', 'الرجاء', 'فإني قريب', 'عبد الحليم محمود', 'الودود'],
  },

  {
    id: 'destiny-wasatiyyah',
    order: 15,
    moduleId: 'destiny',
    title: {
      ar: 'ضوابط الوسطية ورفض الغلو والتشدد والتكفير',
      en: 'Principles of Moderation & Rejecting Extremism or Takfir',
      es: 'Principios de Moderación y Rechazo del Extremismo',
      fr: 'Principes de Modération et Rejet de l’Extrémisme',
      nl: 'Principes van Gematigdheid en Afwijzing van Extremisme',
      de: 'Grundsätze der Mäßigung und Ablehnung von Extremismus',
      tr: 'İtidal İlkeleri ve Aşırılık ile Tekfirin Reddi',
      id: 'Prinsip Wasathiyah serta Penolakan Sikap Ekstrem & Takfir',
      it: 'Principi di Moderazione e Rifiuto dell’Estremismo',
    },
    subtitleAr: 'الدين يُسر — الحكمة والموعظة الحسنة وصيانة وحدة المجتمع والإنسان',
    subtitleEn: 'Religion is ease—wisdom, gracious counsel, and safeguarding unity and human dignity',
    quranEvidences: [
      {
        surah: 16,
        ayah: 125,
        surahNameAr: 'سورة النحل',
        surahNameEn: 'Surah An-Nahl',
        arabicText:
          'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُمْ بِالَّتِي هِيَ أَحْسَنُ',
        translationEn:
          'Invite to the way of your Lord with wisdom and good instruction, and argue with them in a way that is best.',
      },
      {
        surah: 2,
        ayah: 185,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
        translationEn: 'Allah intends for you ease and does not intend for you hardship.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلَّا غَلَبَهُ، فَسَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا».',
      translationEn:
        'The Messenger of Allah ﷺ said: “Indeed, this religion is ease, and no one makes the religion overly rigid except that it will overwhelm him. So aim for what is right, come close to it, and give glad tidings.”',
      narratorAr: 'أبو هريرة رضي الله عنه',
      narratorEn: 'Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري — كتاب الإيمان، حديث رقم ٣٩',
      sourceEn: 'Sahih al-Bukhari — Book of Faith, Hadith #39',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    rationalProofTitleAr: 'الميزان الشرعي والعقلي للوسطية الإسلامية',
    rationalProofTitleEn: 'The Scriptural and Rational Balance of Islamic Moderation',
    rationalProofParagraphsAr: [
      'أكّد النبي ﷺ في غير حديث صحيح التحذير القاطع من الغلو والتنطّع، فقال: «هلك المتنطّعون» (رواه مسلم)، ونهى عن تكفير المسلم فقال: «أيما امرئ قال لأخيه يا كافر فقد باء بها أحدهما» (متفق عليه).',
      'وتقوم ضوابط الوسطية الأزهرية على خمس قواعد راسخة: (١) ردّ النصوص المتشابهة إلى المحكمات الكلية في القرآن، (٢) التمييز بين الثابت القطعي والمتغيّر الاجتهادي، (٣) الفهم السليم لمقاصد الشريعة في حفظ الدين والنفس والعقل والنسل والمال، (٤) تلقّي العلم عن المؤسسات العلمية الراسخة لا عن الفتاوى المجهولة، (٥) مخاطبة الناس بالرحمة والرفق.',
    ],
    rationalProofParagraphsEn: [
      'The Prophet ﷺ explicitly warned against religious rigidity and declaring fellow believers disbelievers, affirming that ease, balance, and mercy lie at the heart of Islam.',
      'Al-Azhar’s five safeguards of moderation include: reading texts holistically, distinguishing timeless fundamentals from flexible juristic opinions, honoring the higher objectives of Shariah (preserving faith, life, intellect, family, and dignity), learning from qualified scholars, and addressing humanity with gentleness.',
    ],
    editorialSummaryAr:
      'كلما رأيت قسوةً أو تكفيراً أو تنفيراً للناس من دين الله فاعلم أنه بعيدٌ عن هدي المصطفى ﷺ؛ فالدين الحقيقي يُسرٌ ورحمةٌ ورفقٌ يجمّل الحياة ولا يعقّدها.',
    editorialSummaryEn:
      'Wherever you encounter harshness or extremism, know it stands far from the Prophetic way—authentic Islam brings ease, gentleness, and beauty to life.',
    spiritualFruitsAr: [
      'الثبات على الطاعة باستمرار وهدوء دون انقطاع ولا إرهاق نفسي.',
      'صيانة اللسان من رمي الناس بالبدعة أو الكفر أو سوء النية.',
      'تقديم صورة مشرقة ومحبّبة للإسلام بالقدوة والرفق وحسن المعاملة.',
    ],
    spiritualFruitsEn: [
      'Sustainable, joyful consistency in worship without burnout.',
      'Guarding the tongue from harsh labeling or judging others’ hearts.',
      'Representing Islam through grace, warmth, and fairness.',
    ],
    summaryByLocale: {
      ar: 'ضوابط الوسطية الإسلامية ورفض التشدد والغلو والتكفير استناداً للقرآن وصحيح البخاري ومنهج الأزهر.',
      en: 'Safeguards of Islamic moderation and rejection of extremism grounded in Quran, Sahih al-Bukhari, and Al-Azhar.',
      es: 'Principios de moderación islámica y rechazo de la rigidez según el Corán y Al-Azhar.',
      fr: 'Principes de modération islamique et rejet de la rigidité selon le Coran et Al-Azhar.',
      nl: 'Principes van islamitische gematigdheid en afwijzing van strengheid volgens Koran en Al-Azhar.',
      de: 'Grundsätze islamischer Mäßigung und Ablehnung von Härte nach Koran und Al-Azhar.',
      tr: 'Kur’an, Sahih-i Buhari ve El-Ezher metodolojisine göre itidal ilkeleri ve aşırılığın reddi.',
      id: 'Prinsip moderasi Islam dan penolakan sikap keras berdasarkan Al-Qur’an, Bukhari, dan Al-Azhar.',
      it: 'Principi di moderazione islamica e rifiuto della rigidità secondo Corano e Al-Azhar.',
    },
    references: [
      {
        bookAr: 'وثيقة الأزهر في نبذ العنف والتطرف وترسيخ الوسطية',
        bookEn: 'Al-Azhar Charter on Moderation and Renouncing Extremism',
        authorAr: 'هيئة كبار العلماء بالأزهر الشريف',
        authorEn: 'Council of Senior Scholars of Al-Azhar',
        eraAr: 'الأزهر الشريف',
        eraEn: 'Al-Azhar',
      },
      {
        bookAr: 'صحيح البخاري — كتاب الإيمان (باب الدين يسر)',
        bookEn: 'Sahih al-Bukhari — Chapter: Religion is Ease',
        authorAr: 'الإمام محمد بن إسماعيل البخاري',
        authorEn: 'Imam al-Bukhari',
        eraAr: 'ت ٢٥٦ هـ',
        eraEn: 'd. 256 AH',
      },
    ],
    studioQuoteAr: 'إن هذا الدين يُسرٌ؛ فسدّدوا وقاربوا وأبشروا، فما كان الرفق في شيء إلا زانه وما نُزع من شيء إلا شانه.',
    studioQuoteEn: 'This religion is ease—aim uprightly, come close, and give glad tidings; gentleness adorns everything it touches.',
    keywords: ['الوسطية', 'الدين يسر', 'رفض الغلو', 'التشدد', 'التكفير', 'الحكمة والموعظة الحسنة', 'الرفق'],
  },

  {
    id: 'destiny-ethics',
    order: 16,
    moduleId: 'destiny',
    title: {
      ar: 'ثمرة العقيدة في الأخلاق اليومية والمعاملة الحسنة',
      en: 'The Fruit of Creed in Daily Ethics & Good Character',
      es: 'El Fruto del Credo en la Ética Cotidiana y el Buen Carácter',
      fr: 'Le Fruit de la Croyance dans l’Éthique et le Bon Comportement',
      nl: 'De Vrucht van Geloof in Dagelijkse Ethiek en Goed Karakter',
      de: 'Die Frucht des Glaubens in Alltagsethik und edlem Charakter',
      tr: 'İmanın Günlük Ahlak ve Güzel Muameledeki Meyvesi',
      id: 'Buah Akidah dalam Akhlak Sehari-hari & Muamalah Mulia',
      it: 'Il Frutto del Credo nell’Etica Quotidiana e nel Buon Carattere',
    },
    subtitleAr: 'المعيار النبوي الحقيقي لكمال الإيمان — سلامة القلب وحسن الخلق والرحمة بالأهل والناس',
    subtitleEn: 'The Prophetic measure of complete faith—a sound heart, noble character, and kindness to family and neighbors',
    quranEvidences: [
      {
        surah: 26,
        ayah: 88,
        endAyah: 89,
        surahNameAr: 'سورة الشعراء',
        surahNameEn: 'Surah Ash-Shu‘ara',
        arabicText: 'يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ ﴿٨٨﴾ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ',
        translationEn: 'The Day when there will not benefit [anyone] wealth or children—except one who comes to Allah with a sound heart.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله ﷺ: «أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا، وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ خُلُقًا».',
      translationEn:
        'The Messenger of Allah ﷺ said: “The most complete of the believers in faith are those with the best character, and the best of you are those who are best in character to their wives.”',
      narratorAr: 'أبو هريرة رضي الله عنه',
      narratorEn: 'Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'سنن الترمذي — كتاب الرضاع، حديث رقم ١١٦٢ (قال الترمذي: حديث حسن صحيح)',
      sourceEn: 'Jami‘ al-Tirmidhi, Hadith #1162 (Graded Hasan Sahih by al-Tirmidhi)',
      gradeAr: 'حسن صحيح',
      gradeEn: 'Hasan Sahih',
    },
    rationalProofTitleAr: 'لماذا جعل الإسلام «حسن الخلق» المقياس الأصدق لصحة العقيدة؟',
    rationalProofTitleEn: 'Why Islam Makes Noble Character the Truest Measure of Sound Faith',
    rationalProofParagraphsAr: [
      'الشجرة الطيبة تُعرف بثمرتها، والعقيدة الصحيحة إذا استقرّت في القلب أزهرت صدقاً وأمانةً ورحمةً وتواضعاً وجبراً للخواطر؛ ففي ميزان النبوة لم يكن أكمل المؤمنين إيماناً أكثرهم جدلاً، بل «أحسنهم خلقاً» و«خيرهم لأهله».',
      'ولهذا جمع الله في سورة الشعراء نجاة الإنسان يوم القيامة في وصف واحد جامع: ﴿إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ﴾ — قلبٍ سليمٍ من الشرك والشك، وسليمٍ من الحقد والحسد والغل على عباد الله.',
      'وكل ركن من أركان الإيمان الستة له ثمرة أخلاقية ملموسة: فالإيمان بالله يثمر الأمانة والمراقبة، والإيمان بالملائكة يثمر الحياء وطهارة اللسان، والإيمان باليوم الآخر يثمر الإنصاف وعدم الظلم، والإيمان بالقدر يثمر الرضا والشجاعة.',
    ],
    rationalProofParagraphsEn: [
      'A healthy tree is known by its fruit. When true creed settles in the heart, it blooms into honesty, mercy, humility, and gentleness—which is why the Prophet ﷺ defined the most complete believers not as the loudest debaters, but as those of the finest character and greatest kindness to their families.',
      'Each of the Six Pillars of Iman produces a visible ethical fruit: faith in Allah nurtures integrity, faith in angels inspires clean speech, faith in the Hereafter prevents injustice, and faith in Qadar builds calm courage.',
    ],
    editorialSummaryAr:
      'اختبر ثمرة عقيدتك في بيتك ومع والديك وزوجك وأبنائك وجيرانك؛ فكلما زاد إيمانك بالله زاد لينك وصدقك ورحمتك وسلامة قلبك للناس.',
    editorialSummaryEn:
      'Measure the growth of your creed inside your own home and workplace: the deeper your faith in Allah, the gentler, fairer, and cleaner your heart becomes.',
    spiritualFruitsAr: [
      'جعل الإحسان إلى الأهل والوالدين والزوج والأبناء أول ثمرة لصدق الإيمان.',
      'تنقية القلب يومياً من الحسد والغل وسوء الظن ليصبح «قلباً سليماً».',
      'استشعار أن الكلمة الطيبة والابتسامة والصدق في البيع والشراء من أعظم القربات.',
    ],
    spiritualFruitsEn: [
      'Making kindness to parents, spouse, and children the first fruit of faith.',
      'Cleansing the heart daily of envy, resentment, and suspicion.',
      'Treating kind words, smiles, and honest dealings as high acts of worship.',
    ],
    summaryByLocale: {
      ar: 'الارتباط الوثيق بين صحة العقيدة وسلامة القلب وحسن الخلق والرحمة بالأهل والناس.',
      en: 'The unbreakable link between sound creed, a clean heart, and noble character in daily life.',
      es: 'El vínculo inseparable entre un credo sano, un corazón limpio y el buen carácter.',
      fr: 'Le lien indissociable entre croyance saine, cœur pur et noble caractère.',
      nl: 'De onlosmakelijke band tussen zuiver geloof, een gezond hart en goed karakter.',
      de: 'Die untrennbare Verbindung von reinem Glauben, gesundem Herzen und edlem Charakter.',
      tr: 'Sağlam iman, selim kalp ve güzel ahlak arasındaki kopmaz bağ.',
      id: 'Ikatan erat antara akidah yang lurus, hati yang bersih, dan akhlak mulia.',
      it: 'Il legame inscindibile tra credo sano, cuore puro e nobile carattere.',
    },
    references: [
      {
        bookAr: 'دستور الأخلاق في القرآن',
        bookEn: 'The Moral World of the Quran',
        authorAr: 'الشيخ د. محمد عبد الله دراز (الأزهر الشريف)',
        authorEn: 'Sheikh Dr. Muhammad Abdullah Draz',
        eraAr: 'ت ١٩٥٨ م',
        eraEn: 'd. 1958 CE',
      },
      {
        bookAr: 'رياض الصالحين — باب حسن الخلق',
        bookEn: 'Riyad al-Salihin — Chapter on Good Character',
        authorAr: 'الإمام يحيى بن شرف النووي',
        authorEn: 'Imam al-Nawawi',
        eraAr: 'ت ٦٧٦ هـ',
        eraEn: 'd. 676 AH',
      },
    ],
    studioQuoteAr: 'أكمل المؤمنين إيماناً أحسنهم خلقاً؛ فالعقيدة الصحيحة شجرةٌ جذورها التوحيد وثمرتها قلبٌ سليمٌ ورحمةٌ بالأهل والناس.',
    studioQuoteEn: 'The most complete believers in faith are those finest in character—sound creed is a tree rooted in monotheism and bearing the fruit of a sound heart.',
    keywords: ['حسن الخلق', 'قلب سليم', 'ثمرة العقيدة', 'الأخلاق', 'محمد عبد الله دراز', 'الإحسان للأهل'],
  },
];

export const AQIDAH_CHAPTER_MAP: Record<string, AqidahChapter> = Object.fromEntries(
  AQIDAH_CHAPTERS.map((c) => [c.id, c])
);
