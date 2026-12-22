import type { AppLocale } from '../i18n/languages';

export interface WomanManifestoVerse {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  textAr: string;
  translationEn: string;
}

export interface WomanManifestoHadith {
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
}

export interface WomanManifestoChapter {
  id: string;
  indexNum: string;
  readMinutes: number;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  pullQuoteAr: string;
  pullQuoteEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  verses: WomanManifestoVerse[];
  hadiths: WomanManifestoHadith[];
  pillarsAr: string[];
  pillarsEn: string[];
  sourcesAr: string[];
  sourcesEn: string[];
  keywords: string[];
}

export interface WomanManifestoUiStrings {
  badge: string;
  treatiseTitle: string;
  treatiseSubtitle: string;
  chaptersCountLabel: string;
  readFullGuide: string;
  collapseGuide: string;
  chapterIndexLabel: string;
  listenChapter: string;
  stopAudio: string;
  copyChapter: string;
  copied: string;
  designCard: string;
  reciteVerse: string;
  quranEvidence: string;
  sunnahEvidence: string;
  keyPrinciples: string;
  verifiedSources: string;
  prevChapter: string;
  nextChapter: string;
  readMinUnit: string;
  motherBridgeKicker: string;
  motherBridgeTitle: string;
  motherBridgeDesc: string;
  motherBridgeCta: string;
  deepChaptersHeading: string;
  deepChaptersSubtitle: string;
}

export const WOMAN_MANIFESTO_UI_9: Record<AppLocale, WomanManifestoUiStrings> = {
  ar: {
    badge: 'الرسالة التأسيسية · المنهج الأزهري الوسطي',
    treatiseTitle: 'مكانة المرأة في الإسلام: كرامةٌ صانها الوحي ومجتمعٌ يبجّلها',
    treatiseSubtitle:
      'قراءة علمية وإنسانية شاملة في ثمانية فصول موثّقة: كيف رفع الإسلام المرأة من هامش الجاهلية إلى عماد الأمة، ولماذا يراها أغلى من الجوهرة المصونة، وما الحكمة الحقيقية للستر والحجاب والملابس الفضفاضة بعيداً عن الشبهات والتشويه.',
    chaptersCountLabel: '٨ فصول تأسيسية موثّقة',
    readFullGuide: 'افتح الرسالة الكاملة (٨ فصول)',
    collapseGuide: 'طيّ الرسالة التأسيسية',
    chapterIndexLabel: 'فهرس فصول الرسالة',
    listenChapter: 'استماع للفصل وتلاوة الآيات',
    stopAudio: 'إيقاف الصوت',
    copyChapter: 'نسخ الفصل',
    copied: 'تم النسخ',
    designCard: 'بطاقة للاستوديو',
    reciteVerse: 'تلاوة الآية',
    quranEvidence: 'الشاهد القرآني الكريم',
    sunnahEvidence: 'الهدي النبوي الصحيح',
    keyPrinciples: 'قواعد راسخة من هذا الفصل',
    verifiedSources: 'المصادر الشرعية والأزهرية المعتمدة',
    prevChapter: 'الفصل السابق',
    nextChapter: 'الفصل التالي',
    readMinUnit: 'دقائق قراءة',
    motherBridgeKicker: 'قسمٌ شقيق ومتمّم لمكانة المرأة في الإسلام',
    motherBridgeTitle: 'مكانة الأم وبرّ الوالدين',
    motherBridgeDesc:
      'لأن الأم هي أعظم وجوه التكريم الإلهي للمرأة، أفردنا لها قسماً متكاملاً يجمع ٦ محاور و١٤ دراسة موثّقة و١٢ دعاءً للأم الحيّة والمريضة والمتوفّاة.',
    motherBridgeCta: 'ادخل إلى «مكانة الأم وبرّ الوالدين»',
    deepChaptersHeading: 'الأبواب التخصصية والأبحاث التفصيلية',
    deepChaptersSubtitle:
      'تعمّق أكثر في الكرامة والروحانية، الحقوق والذمة المالية، التعليم والعمل، وسِيَر الرائدات في التاريخ الإسلامي.',
  },
  en: {
    badge: 'Foundational Treatise · Moderate Al-Azhar Methodology',
    treatiseTitle: 'The Status of Women in Islam: Dignity Enshrined by Revelation',
    treatiseSubtitle:
      'A comprehensive 8-chapter scholarly and human treatise: how Islam elevated woman from the margins to the cornerstone of civilization, why society treasures her above a guarded jewel, and the true wisdom of modesty and Hijab far from distortion.',
    chaptersCountLabel: '8 Foundational Chapters',
    readFullGuide: 'Read Full Treatise (8 Chapters)',
    collapseGuide: 'Collapse Foundational Treatise',
    chapterIndexLabel: 'Treatise Chapters',
    listenChapter: 'Listen to Chapter & Verses',
    stopAudio: 'Stop Audio',
    copyChapter: 'Copy Chapter',
    copied: 'Copied',
    designCard: 'Studio Card',
    reciteVerse: 'Recite Verse',
    quranEvidence: 'Quranic Evidence',
    sunnahEvidence: 'Authenticated Prophetic Sunnah',
    keyPrinciples: 'Core Principles from This Chapter',
    verifiedSources: 'Verified Classical & Al-Azhar Sources',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    readMinUnit: 'min read',
    motherBridgeKicker: 'Companion Section to Status of Women in Islam',
    motherBridgeTitle: 'Status of Mothers & Filial Piety',
    motherBridgeDesc:
      'Because motherhood stands at the summit of Islam’s honoring of women, explore our dedicated companion section with 6 pillars, 14 verified studies, and 12 supplications for living, ill, and deceased mothers.',
    motherBridgeCta: 'Open “Status of Mothers & Filial Piety”',
    deepChaptersHeading: 'Specialized Branches & Thematic Studies',
    deepChaptersSubtitle:
      'Explore further studies on spirituality, verified financial rights, education and vocation, and pioneering women in Islamic history.',
  },
  es: {
    badge: 'Tratado Fundacional · Metodología Moderada de Al-Azhar',
    treatiseTitle: 'El Estatus de la Mujer en el Islam: Dignidad Consagrada por la Revelación',
    treatiseSubtitle:
      'Tratado académico y humano en 8 capítulos verificados sobre cómo el Islam honró a la mujer como pilar de la civilización y la verdadera sabiduría del recato y el hiyab.',
    chaptersCountLabel: '8 Capítulos Fundacionales',
    readFullGuide: 'Leer tratado completo (8 capítulos)',
    collapseGuide: 'Contraer tratado',
    chapterIndexLabel: 'Índice de capítulos',
    listenChapter: 'Escuchar capítulo y versículos',
    stopAudio: 'Detener audio',
    copyChapter: 'Copiar capítulo',
    copied: 'Copiado',
    designCard: 'Tarjeta Studio',
    reciteVerse: 'Recitar aleya',
    quranEvidence: 'Evidencia Coránica',
    sunnahEvidence: 'Sunna Profética Auténtica',
    keyPrinciples: 'Principios clave de este capítulo',
    verifiedSources: 'Fuentes clásicas y de Al-Azhar verificadas',
    prevChapter: 'Capítulo anterior',
    nextChapter: 'Capítulo siguiente',
    readMinUnit: 'min de lectura',
    motherBridgeKicker: 'Sección hermana de El Estatus de la Mujer en el Islam',
    motherBridgeTitle: 'Estatus de la Madre y Piedad Filial',
    motherBridgeDesc:
      'Explora 6 pilares, 14 estudios verificados y 12 súplicas dedicadas a honrar a la madre viva, enferma o fallecida.',
    motherBridgeCta: 'Abrir «Estatus de la Madre y Piedad Filial»',
    deepChaptersHeading: 'Ramas Especializadas y Estudios Temáticos',
    deepChaptersSubtitle:
      'Profundiza en espiritualidad, derechos financieros, educación y grandes pioneras de la historia islámica.',
  },
  fr: {
    badge: 'Traité Fondateur · Méthodologie Modérée d’Al-Azhar',
    treatiseTitle: 'Le Statut de la Femme en Islam : Une Dignité Consacrée par la Révélation',
    treatiseSubtitle:
      'Un traité savant et humain en 8 chapitres : comment l’Islam a élevé la femme au rang de pilier de la société, et la sagesse profonde de la pudeur et du hijab loin des caricatures.',
    chaptersCountLabel: '8 Chapitres Fondateurs',
    readFullGuide: 'Lire le traité complet (8 chapitres)',
    collapseGuide: 'Réduire le traité',
    chapterIndexLabel: 'Chapitres du traité',
    listenChapter: 'Écouter le chapitre et les versets',
    stopAudio: 'Arrêter l’audio',
    copyChapter: 'Copier le chapitre',
    copied: 'Copié',
    designCard: 'Carte Studio',
    reciteVerse: 'Réciter le verset',
    quranEvidence: 'Preuve Coranique',
    sunnahEvidence: 'Sunna Prophétique Authentique',
    keyPrinciples: 'Principes essentiels de ce chapitre',
    verifiedSources: 'Sources classiques et d’Al-Azhar vérifiées',
    prevChapter: 'Chapitre précédent',
    nextChapter: 'Chapitre suivant',
    readMinUnit: 'min de lecture',
    motherBridgeKicker: 'Section complémentaire au Statut de la Femme en Islam',
    motherBridgeTitle: 'Statut de la Mère & Piété Filiale',
    motherBridgeDesc:
      'Découvrez 6 piliers, 14 études vérifiées et 12 invocations pour la mère vivante, malade ou défunte.',
    motherBridgeCta: 'Ouvrir « Statut de la Mère & Piété Filiale »',
    deepChaptersHeading: 'Branches Spécialisées et Études Thématiques',
    deepChaptersSubtitle:
      'Approfondissez la spiritualité, les droits financiers, l’éducation et les pionnières de l’histoire islamique.',
  },
  nl: {
    badge: 'Grondleggend Traktaat · Gematigde Al-Azhar Methodologie',
    treatiseTitle: 'De Positie van de Vrouw in de Islam: Waardigheid door Openbaring',
    treatiseSubtitle:
      'Een diepgaand traktaat in 8 hoofdstukken over hoe de islam de vrouw vereerde als fundament van de samenleving en de werkelijke wijsheid achter bescheidenheid en de hijab.',
    chaptersCountLabel: '8 Grondleggende Hoofdstukken',
    readFullGuide: 'Lees volledig traktaat (8 hoofdstukken)',
    collapseGuide: 'Traktaat inklappen',
    chapterIndexLabel: 'Hoofdstukkenoverzicht',
    listenChapter: 'Beluister hoofdstuk en verzen',
    stopAudio: 'Stop audio',
    copyChapter: 'Kopieer hoofdstuk',
    copied: 'Gekopieerd',
    designCard: 'Studio Kaart',
    reciteVerse: 'Reciteer vers',
    quranEvidence: 'Koranisch Bewijs',
    sunnahEvidence: 'Authentieke Profetische Soenna',
    keyPrinciples: 'Kernprincipes uit dit hoofdstuk',
    verifiedSources: 'Geverifieerde klassieke en Al-Azhar bronnen',
    prevChapter: 'Vorig hoofdstuk',
    nextChapter: 'Volgend hoofdstuk',
    readMinUnit: 'min leestijd',
    motherBridgeKicker: 'Aanvullende sectie bij De Positie van de Vrouw in de Islam',
    motherBridgeTitle: 'Positie van de Moeder & Ouderliefde',
    motherBridgeDesc:
      'Ontdek 6 pijlers, 14 geverifieerde studies en 12 smeekbeden voor levende, zieke en overleden moeders.',
    motherBridgeCta: 'Open “Positie van de Moeder & Ouderliefde”',
    deepChaptersHeading: 'Gespecialiseerde Onderdelen & Studies',
    deepChaptersSubtitle:
      'Verdiep je in spiritualiteit, financiële rechten, onderwijs en baanbrekende vrouwen in de islamitische geschiedenis.',
  },
  de: {
    badge: 'Grundlagenschrift · Gemäßigte Al-Azhar-Methodik',
    treatiseTitle: 'Die Stellung der Frau im Islam: Würde durch Offenbarung bewahrt',
    treatiseSubtitle:
      'Eine fundierte Abhandlung in 8 Kapiteln darüber, wie der Islam die Frau als Fundament der Gesellschaft ehrte, und über die wahre Weisheit von Sittsamkeit und Hijab.',
    chaptersCountLabel: '8 Grundlagenkapitel',
    readFullGuide: 'Vollständige Abhandlung lesen (8 Kapitel)',
    collapseGuide: 'Abhandlung einklappen',
    chapterIndexLabel: 'Kapitelverzeichnis',
    listenChapter: 'Kapitel & Verse anhören',
    stopAudio: 'Audio stoppen',
    copyChapter: 'Kapitel kopieren',
    copied: 'Kopiert',
    designCard: 'Studio-Karte',
    reciteVerse: 'Vers rezitieren',
    quranEvidence: 'Koranischer Beleg',
    sunnahEvidence: 'Authentische Sunna',
    keyPrinciples: 'Leitsätze dieses Kapitels',
    verifiedSources: 'Geprüfte klassische & Al-Azhar-Quellen',
    prevChapter: 'Vorheriges Kapitel',
    nextChapter: 'Nächstes Kapitel',
    readMinUnit: 'Min. Lesezeit',
    motherBridgeKicker: 'Partnerbereich zu Die Stellung der Frau im Islam',
    motherBridgeTitle: 'Stellung der Mutter & Kindespietät',
    motherBridgeDesc:
      'Entdecke 6 Säulen, 14 geprüfte Studien und 12 Bittgebete für lebende, kranke und verstorbene Mütter.',
    motherBridgeCta: '„Stellung der Mutter & Kindespietät“ öffnen',
    deepChaptersHeading: 'Fachbereiche & Vertiefende Studien',
    deepChaptersSubtitle:
      'Vertiefe dich in Spiritualität, finanzielle Rechte, Bildung und Pionierinnen der islamischen Geschichte.',
  },
  tr: {
    badge: 'Temel Risale · Mutedil Ezher Metodolojisi',
    treatiseTitle: 'İslam’da Kadının Yeri ve Değeri: Vahiyle Yüceltilen Onur',
    treatiseSubtitle:
      'İslam’ın kadını nasıl toplumun temel direği kıldığını, neden korunan bir cevherden daha kıymetli gördüğünü ve tesettür ile hicabın gerçek hikmetini anlatan 8 bölümlük kapsamlı çalışma.',
    chaptersCountLabel: '8 Temel Bölüm',
    readFullGuide: 'Tüm Risaleyi Oku (8 Bölüm)',
    collapseGuide: 'Risaleyi Daralt',
    chapterIndexLabel: 'Bölüm Dizini',
    listenChapter: 'Bölümü ve Ayetleri Dinle',
    stopAudio: 'Sesi Durdur',
    copyChapter: 'Bölümü Kopyala',
    copied: 'Kopyalandı',
    designCard: 'Stüdyo Kartı',
    reciteVerse: 'Ayeti Dinle',
    quranEvidence: 'Kur’an-ı Kerim Delili',
    sunnahEvidence: 'Sahih Sünnet Delili',
    keyPrinciples: 'Bu Bölümden Temel İlkeler',
    verifiedSources: 'Onaylı Klasik ve Ezher Kaynakları',
    prevChapter: 'Önceki Bölüm',
    nextChapter: 'Sonraki Bölüm',
    readMinUnit: 'dk okuma',
    motherBridgeKicker: 'İslam’da Kadının Yeri Bölümünün Kardeş Alanı',
    motherBridgeTitle: 'Annenin Makamı ve Anne-Baba Hakkı',
    motherBridgeDesc:
      '6 ana eksen, 14 belgeli araştırma ve hayattaki, hasta ve vefat etmiş anneler için 12 seçkin duayı keşfedin.',
    motherBridgeCta: '«Annenin Makamı ve Anne-Baba Hakkı» Bölümünü Aç',
    deepChaptersHeading: 'Uzmanlık Bölümleri ve Detaylı İncelemeler',
    deepChaptersSubtitle:
      'Maneviyat, mali haklar, eğitim, çalışma hayatı ve İslam tarihinin öncü kadınlarını inceleyin.',
  },
  id: {
    badge: 'Risalah Fondasi · Metodologi Moderat Al-Azhar',
    treatiseTitle: 'Kedudukan Perempuan dalam Islam: Kemuliaan yang Dijaga Wahyu',
    treatiseSubtitle:
      'Kajian ilmiah dan manusiawi 8 bab tentang bagaimana Islam memuliakan perempuan sebagai fondasi peradaban dan hikmah sejati dari hijab serta pakaian yang santun.',
    chaptersCountLabel: '8 Bab Fondasi',
    readFullGuide: 'Baca Risalah Lengkap (8 Bab)',
    collapseGuide: 'Lipat Risalah',
    chapterIndexLabel: 'Daftar Bab Risalah',
    listenChapter: 'Dengarkan Bab & Ayat',
    stopAudio: 'Hentikan Audio',
    copyChapter: 'Salin Bab',
    copied: 'Tersalin',
    designCard: 'Kartu Studio',
    reciteVerse: 'Putar Tilawah',
    quranEvidence: 'Dalil Al-Qur’an',
    sunnahEvidence: 'Sunnah Nabi Sahih',
    keyPrinciples: 'Prinsip Utama Bab Ini',
    verifiedSources: 'Sumber Klasik & Al-Azhar Terverifikasi',
    prevChapter: 'Bab Sebelumnya',
    nextChapter: 'Bab Berikutnya',
    readMinUnit: 'menit baca',
    motherBridgeKicker: 'Bagian Pendamping Kedudukan Perempuan dalam Islam',
    motherBridgeTitle: 'Kedudukan Ibu & Berbakti kepada Orang Tua',
    motherBridgeDesc:
      'Jelajahi 6 pilar, 14 kajian terverifikasi, dan 12 doa untuk ibu yang masih hidup, sakit, maupun telah wafat.',
    motherBridgeCta: 'Buka “Kedudukan Ibu & Berbakti”',
    deepChaptersHeading: 'Cabang Khusus & Kajian Mendalam',
    deepChaptersSubtitle:
      'Pelajari lebih lanjut tentang spiritualitas, hak finansial, pendidikan, dan tokoh perempuan pelopor Islam.',
  },
  it: {
    badge: 'Trattato Fondativo · Metodologia Moderata di Al-Azhar',
    treatiseTitle: 'Lo Status della Donna nell’Islam: Dignità Custodita dalla Rivelazione',
    treatiseSubtitle:
      'Un trattato autorevole in 8 capitoli su come l’Islam abbia elevato la donna a pilastro della società e sulla vera saggezza della modestia e dell’hijab oltre ogni distorsione.',
    chaptersCountLabel: '8 Capitoli Fondativi',
    readFullGuide: 'Leggi il trattato completo (8 capitoli)',
    collapseGuide: 'Comprimi trattato',
    chapterIndexLabel: 'Indice dei capitoli',
    listenChapter: 'Ascolta capitolo e versetti',
    stopAudio: 'Ferma audio',
    copyChapter: 'Copia capitolo',
    copied: 'Copiato',
    designCard: 'Scheda Studio',
    reciteVerse: 'Recita versetto',
    quranEvidence: 'Prova Coranica',
    sunnahEvidence: 'Sunna Profetica Autentica',
    keyPrinciples: 'Principi chiave di questo capitolo',
    verifiedSources: 'Fonti classiche e di Al-Azhar verificate',
    prevChapter: 'Capitolo precedente',
    nextChapter: 'Capitolo successivo',
    readMinUnit: 'min di lettura',
    motherBridgeKicker: 'Sezione gemella di Lo Status della Donna nell’Islam',
    motherBridgeTitle: 'Status della Madre e Pietà Filiale',
    motherBridgeDesc:
      'Esplora 6 pilastri, 14 studi verificati e 12 invocazioni per la madre viva, malata o defunta.',
    motherBridgeCta: 'Apri «Status della Madre e Pietà Filiale»',
    deepChaptersHeading: 'Sezioni Specialistiche e Approfondimenti',
    deepChaptersSubtitle:
      'Approfondisci spiritualità, diritti economici, istruzione e pioniere della storia islamica.',
  },
};

export const WOMAN_STATUS_MANIFESTO_CHAPTERS: WomanManifestoChapter[] = [
  {
    id: 'ws-foundation-of-society',
    indexNum: '01',
    readMinutes: 7,
    kickerAr: 'الفصل الأول · الأساس الإنساني والحضاري',
    kickerEn: 'Chapter 01 · The Human & Civilizational Foundation',
    titleAr: 'المرأة في الإسلام: ليست «نصف المجتمع» فحسب، بل هي أساسه وصانعة أجياله',
    titleEn: 'Woman in Islam: Not Merely Half of Society, But Its Cornerstone and Maker of Generations',
    subtitleAr:
      'الأم والأخت والزوجة والابنة والحبيبة وعماد البيت والأمة؛ كيف ينظر الإسلام إلى المرأة بوصفها أصل الحياة والرحمة واستمرار الحضارة.',
    subtitleEn:
      'Mother, sister, wife, daughter, beloved partner, and pillar of the home: how Islam views woman as the source of mercy and the builder of every generation.',
    pullQuoteAr:
      '«إن المرأة ليست مجرد نصفٍ عدديٍّ للمجتمع؛ بل هي النصف الذي يلد النصف الآخر ويربّيه ويصنع وجدانه وضميره، فهي المجتمع كله في جذره ومصيره.»',
    pullQuoteEn:
      '“Woman is not merely a numerical half of society; she is the half that brings forth, nurtures, and shapes the conscience of the other half—she is the root and destiny of society itself.”',
    paragraphsAr: [
      'حين يتحدث الناس بعبارة «المرأة نصف المجتمع» يظنون أنهم أنصفوها، غير أن التأمل الصادق في سنّة الله في الكون وفي هدي القرآن والسنة يكشف حقيقة أعظم وأعمق: فالمرأة في الإسلام هي أساس المجتمع وعموده الفقري وقلبه النابض. إنها ليست رقماً يُضاف إلى إحصاء، بل هي الأم التي يُفتح في حضنها أول كتاب للإيمان والأمان، وهي الأخت التي تُسند ظهر أخيها بالمودة والستر، وهي الزوجة والحبيبة التي جعلها الله سكناً ومودة ورحمة، وهي الابنة التي جعلها النبي ﷺ حجاباً لوالديها من النار وبوابةً للجنة لمن أحسن إليها.',
      'قبل أن يُشرق نور الإسلام، كانت المرأة في كثير من حضارات العالم القديم موضع جدل حول إنسانيتها أصلاً، أو متاعاً يُورَث في جاهلية العرب، أو كائناً يُوأد حياً خشية الإملاق أو العار، فجاء الوحي الكريم بزلزال أخلاقي وإنساني أعاد للإنسان توازنه منذ اللحظة الأولى. حرّم الوأد تحريماً قاطعاً وجعله جريمة تُسأل عنها الضمائر يوم القيامة، وأعلن على مسمع العالم كله أن الذكر والأنثى خُلقا من نفس واحدة، متساويان في الأصل الإنساني والكرامة الإلهية والتكليف والجزاء.',
      'ولذلك فإن كل أمةٍ تكرّم نساءها وتصون عقولهن وكرامتهن وتبني بيوتها على الرحمة، إنما تبني لنفسها مستقبلاً راسخاً؛ لأن القائد والعالم والطبيب والمهندس والمصلح كلهم يخرجون من مدرسة الأم وبيت الزوجة السكن. وحين تضعف مكانة المرأة أو تُمتهن إنسانيتها، يتصدع البناء الاجتماعي كله من جذوره. ومن هنا كان تعظيم الإسلام للمرأة تعظيماً للحياة ذاتها، وصيانةً لمصنع القيم والأخلاق في قلب كل أسرة.',
      'في المنهج الأزهري الوسطي الأصيل، لا ننظر إلى المرأة بعين الشفقة ولا بعين الوصاية، بل بعين التبجيل والاحترام والشراكة الكريمة في إعمار الأرض. فهي شقيقة الرجل في العقل والمسؤولية والعبادة والرسالة، لها شخصيتها المستقلة وقلبها الحر وطموحها المشروع، ومكانتها ليست منحةً تتفضل بها القوانين الوضعية الحديثة، بل هي حقٌّ إلهيٌّ ثابتٌ نزل به القرآن الكريم قبل أربعة عشر قرناً.',
    ],
    paragraphsEn: [
      'People often repeat the phrase “women are half of society” believing it grants full credit, yet a deeper reading of God’s design and Islamic Revelation reveals a greater truth: woman in Islam is the very foundation of society, its moral backbone, and its beating heart. She is the mother whose embrace opens the very first book of faith and security; the sister who stands as loyalty and grace; the wife and beloved partner whom Allah made a sanctuary of tranquility and mercy; and the daughter whom the Prophet ﷺ declared a shield from Hellfire and a gateway to Paradise for parents who honor her.',
      'Before the dawn of Islam, women across many ancient civilizations had their very humanity debated, were inherited as chattel, or suffered infanticide out of fear of poverty or shame. Revelation arrived as a moral earthquake restoring human dignity from its first moments: forbidding female infanticide in thunderous terms and declaring to all humanity that men and women are created from a single soul, completely equal in human worth, spiritual responsibility, and eternal reward.',
      'Every civilization that honors its women, protects their dignity, and nurtures their minds secures its own future—for every scholar, physician, builder, and reformer emerges from the school of a mother and a home grounded in mercy. When a woman’s dignity is diminished, the moral structure of society fractures at its root. Thus, Islam’s veneration of woman is a veneration of life itself.',
      'Within the balanced Al-Azhar scholarly tradition, woman is viewed neither with patronizing pity nor harsh guardianship, but with profound reverence and noble partnership in building the earth. Her dignity is not a recent concession granted by modern charters; it is a permanent divine right inscribed in Revelation over fourteen centuries ago.',
    ],
    verses: [
      {
        surah: 4,
        ayah: 1,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr:
          'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً ۚ وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ ۚ إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا',
        translationEn:
          'O humanity, be mindful of your Lord, who created you from a single soul and created from it its mate and dispersed from both of them many men and women. And be mindful of Allah through whom you ask one another, and of the wombs. Indeed, Allah is ever Watchful over you.',
      },
      {
        surah: 30,
        ayah: 21,
        surahNameAr: 'سورة الروم',
        surahNameEn: 'Surah Ar-Rum',
        textAr:
          'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
        translationEn:
          'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy. Indeed in that are signs for people who reflect.',
      },
    ],
    hadiths: [
      {
        textAr: 'إِنَّمَا النِّسَاءُ شَقَائِقُ الرِّجَالِ.',
        textEn: 'Indeed, women are the twin halves (equal counterparts) of men.',
        sourceAr: 'رواه أبو داود (٢٣٦) والترمذي (١١٣) وأحمد',
        sourceEn: 'Sunan Abi Dawud (236), Jami‘ at-Tirmidhi (113), Musnad Ahmad',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Sahih (Authentic)',
      },
    ],
    pillarsAr: [
      'المرأة أصلٌ في بناء الأمة وليست تابعاً هامشياً، فهي الأم والأخت والزوجة والابنة وصانعة الأجيال.',
      'وحدة الأصل الإنساني في القرآن تُسقط كل نزعة استعلاء أو تمييز ظالم بين الذكر والأنثى.',
      'توقير المرأة وصيانة كرامتها مقياسٌ مباشر لرقي المجتمع الإسلامي وصلاح بيوته.',
    ],
    pillarsEn: [
      'Woman is the foundation of the community and maker of generations—never a marginal bystander.',
      'The Quranic unity of human origin dismantles every form of arrogance or unjust discrimination.',
      'Revering and safeguarding women is a direct measure of a society’s moral and spiritual health.',
    ],
    sourcesAr: [
      'تفسير الإمام القرطبي وابن كثير لسورة النساء آية (١) وسورة الروم آية (٢١).',
      'الشيخ محمود شلتوت (شيخ الأزهر الأسبق): الإسلام عقيدة وشريعة — باب مكانة المرأة.',
      'مجمع البحوث الإسلامية بالأزهر الشريف: وثيقة حقوق المرأة في الإسلام.',
    ],
    sourcesEn: [
      'Tafsir al-Qurtubi & Ibn Kathir on Surah An-Nisa (4:1) and Ar-Rum (30:21).',
      'Grand Imam Shaykh Mahmud Shaltut: Al-Islam ‘Aqidah wa Shari‘ah.',
      'Al-Azhar Islamic Research Academy: Charter on the Rights of Women in Islam.',
    ],
    keywords: ['مكانة المرأة', 'أساس المجتمع', 'صانعة الأجيال', 'شقائق الرجال', 'المرأة في الإسلام', 'status of women'],
  },
  {
    id: 'ws-quranic-veneration',
    indexNum: '02',
    readMinutes: 7,
    kickerAr: 'الفصل الثاني · التبجيل القرآني الخالد',
    kickerEn: 'Chapter 02 · Eternal Quranic Veneration',
    titleAr: 'كيف بجّل القرآن الكريم المرأة وخلّد ذِكرها في سُورٍ وآياتٍ تُتلى إلى يوم القيامة',
    titleEn: 'How the Holy Quran Venerated Women in Chapters and Verses Recited Until the End of Time',
    subtitleAr:
      'سورة النساء وسورة مريم وسورة المجادلة وسورة الممتحنة؛ خطاب إلهي ينصت لشكوى امرأة من فوق سبع سماوات ويُعلي شأن المؤمنات.',
    subtitleEn:
      'Surah An-Nisa, Maryam, Al-Mujadilah, and Al-Mumtahanah: Revelation that hears a woman’s plea from above seven heavens and immortalizes believing women.',
    pullQuoteAr:
      '«حين اشتكت امرأةٌ مظلومةٌ إلى النبي ﷺ في بيته، أنزل الله من فوق سبع سماوات سورةً كاملةً تُفتتح بقوله: ﴿قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا﴾، ليُعلم التاريخ كله أن صوت المرأة وكرامتها مسموعان في السماء.»',
    pullQuoteEn:
      '“When a wronged woman pleaded her case in a quiet room in Madinah, Allah revealed from above seven heavens a Surah opening with: ‘Certainly has Allah heard the speech of the one who argues with you concerning her husband’—proclaiming to history that a woman’s voice and dignity are heard in heaven.”',
    paragraphsAr: [
      'من أعجب ما يلفت قلب كل باحث منصف في كتاب الله عز وجل ذلك الاحتفاء القرآني الفريد بالمرأة اسماً ومكانةً ودعوةً وإنصافاً. ففي المصحف الشريف سورة كاملة طويلة تُسمّى «سورة النساء» تُفصّل حقوقهن ومواريثهن وحماية اليتيمات والضعيفات، وسورة أخرى كاملة تحمل اسم امرأة صديقة طاهرة هي «سورة مريم» التي اصطفاها الله وطهّرها واصطفاها على نساء العالمين، ولا توجد في القرآن سورة باسم «الرجال»!',
      'ولم يكتفِ القرآن بتقرير المساواة في الخلق، بل جاء بآيات محكمات قاطعات تضع الرجل والمرأة جنباً إلى جنب في كل مقامات الإيمان والعبادة والأجر؛ ففي سورة الأحزاب يُفرد الله عشر صفات إيمانية عالية يذكر فيها المؤمنين والمؤمنات، والقانتين والقانتات، والصادقين والصادقات، والصابرين والصابرات، والخاشعين والخاشعات، والمتصدقين والمتصدقات، والصائمين والصائمات، والحافظين فروجهم والحافظات، والذاكرين الله كثيراً والذاكرات، في استجابة إلهية مباشرة حين سألت أم سلمة رضي الله عنها عن ذكر النساء في القرآن.',
      'بل ضرب الله المثل الأعلى للإيمان والثبات على الحق للناس أجمعين — رجالاً ونساءً — بامرأتين عظيمتين في ختام سورة التحريم: آسية بنت مزاحم امرأة فرعون التي تحدّت أعتى طغاة الأرض بإيمانها وطلبت بيتاً عند الله في الجنة، ومريم ابنة عمران الصديقة القانتة. وجعل الله أم موسى عليه السلام موضع وحي الإلهام والربط على القلب، وخلّد حكمة ملكة سبأ بلقيس في مشاورة قومها ورجاحة عقلها واستجابتها للحق.',
      'أما في سورة المجادلة، فتقف السيدة عائشة رضي الله عنها متعجبة تقول: «تبارك الذي وسع سمعه كل شيء، إني لأسمع كلام خولة بنت ثعلبة ويخفى عليّ بعضه، وهي تشتكي زوجها إلى رسول الله ﷺ، فأنزل الله: ﴿قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ﴾». أي تكريم فوق أن يستمع رب العالمين لشكوى امرأة ويشرّع لها ولأخواتها من بعدها حكماً يُرفع به الظلم ويُحفظ به البيت إلى قيام الساعة؟!',
    ],
    paragraphsEn: [
      'One of the most striking realities for any fair-minded reader of the Holy Quran is its extraordinary veneration of women. The Quran devotes one of its longest chapters entirely to “An-Nisa” (The Women)—detailing their rights, inheritance, and protection—and names an entire chapter after a righteous woman, “Maryam” (Mary), chosen and purified above the women of all worlds, while no Surah is titled “The Men.”',
      'Beyond declaring equal human origin, the Quran explicitly places men and women side by side across ten towering stations of faith and devotion in Surah Al-Ahzab (33:35)—responding directly when Umm Salamah (may Allah be pleased with her) asked why women were not mentioned alongside men in Revelation. Every single spiritual rank is affirmed equally for both, without diminution.',
      'Even more remarkably, when Allah sets forth the supreme role models of faith and moral courage for all believers—both men and women—in Surah At-Tahrim, He presents two extraordinary women: Asiyah, who stood fearless before the tyrant Pharaoh asking for a home near God in Paradise, and Maryam, the truthful and devout. The Quran also honors the inspired heart of Moses’s mother and the consultative wisdom and moral clarity of the Queen of Sheba.',
      'And in Surah Al-Mujadilah, Aishah (may Allah be pleased with her) marveled that she was in the same room yet could barely hear the whispered plea of Khawlah bint Tha‘labah, while Allah heard her from above the seven heavens and revealed timeless legislation lifting injustice from her and women after her. What greater honor exists than the Lord of the Worlds personally answering a woman’s plea in eternal Scripture?',
    ],
    verses: [
      {
        surah: 33,
        ayah: 35,
        surahNameAr: 'سورة الأحزاب',
        surahNameEn: 'Surah Al-Ahzab',
        textAr:
          'إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْقَانِتِينَ وَالْقَانِتَاتِ وَالصَّادِقِينَ وَالصَّادِقَاتِ وَالصَّابِرِينَ وَالصَّابِرَاتِ وَالْخَاشِعِينَ وَالْخَاشِعَاتِ وَالْمُتَصَدِّقِينَ وَالْمُتَصَدِّقَاتِ وَالصَّائِمِينَ وَالصَّائِمَاتِ وَالْحَافِظِينَ فُرُوجَهُمْ وَالْحَافِظَاتِ وَالذَّاكِرِينَ اللَّهَ كَثِيرًا وَالذَّاكِرَاتِ أَعَدَّ اللَّهُ لَهُم مَّغْفِرَةً وَأَجْرًا عَظِيمًا',
        translationEn:
          'Indeed, the Muslim men and Muslim women, the believing men and believing women, the obedient, truthful, patient, humble, charitable, fasting, chaste, and those who remember Allah often—for them Allah has prepared forgiveness and a great reward.',
      },
      {
        surah: 16,
        ayah: 97,
        surahNameAr: 'سورة النحل',
        surahNameEn: 'Surah An-Nahl',
        textAr:
          'مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ',
        translationEn:
          'Whoever does righteousness, whether male or female, while being a believer—We will surely cause them to live a good life, and We will surely give them their reward according to the best of what they used to do.',
      },
      {
        surah: 58,
        ayah: 1,
        surahNameAr: 'سورة المجادلة',
        surahNameEn: 'Surah Al-Mujadilah',
        textAr:
          'قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ وَاللَّهُ يَسْمَعُ تَحَاوُرَكُمَا ۚ إِنَّ اللَّهَ سَمِيعٌ بَصِيرٌ',
        translationEn:
          'Certainly has Allah heard the speech of the one who argues with you concerning her husband and directs her complaint to Allah. And Allah hears your dialogue; indeed, Allah is Hearing and Seeing.',
      },
    ],
    hadiths: [
      {
        textAr:
          'عن عائشة رضي الله عنها قالت: تبارك الذي وسع سمعه كل شيء، إني لأسمع كلام خولة بنت ثعلبة ويخفى عليّ بعضه وهي تشتكي زوجها إلى رسول الله ﷺ... فما برحت حتى نزل جبريل بهذه الآيات.',
        textEn:
          'Aishah (may Allah be pleased with her) said: Blessed is He whose hearing encompasses all things; I could barely hear parts of Khawlah bint Tha‘labah’s plea to the Messenger of Allah ﷺ, yet Gabriel descended immediately with the opening verses of Surah Al-Mujadilah.',
        sourceAr: 'صحيح البخاري (تعليقاً مجزوماً به) وسنن ابن ماجه ومسند أحمد بإسناد صحيح',
        sourceEn: 'Sahih al-Bukhari (mu‘allaq definitively), Sunan Ibn Majah, Musnad Ahmad (Sahih)',
        gradeAr: 'إسناد صحيح',
        gradeEn: 'Authentic Chain',
      },
    ],
    pillarsAr: [
      'المساواة المطلقة في القيمة الإنسانية والأجر الأخروي والحياة الطيبة بنص القرآن المحكم.',
      'تخليد أسماء ومواقف النساء المؤمنات قدوةً للرجال والنساء معاً في سورة التحريم ومريم والمجادلة.',
      'الإنصات الإلهي لشكوى المرأة وتثبيت حقها في رفع الظلم والمطالبة بإنصافها.',
    ],
    pillarsEn: [
      'Absolute equality in human worth, spiritual reward, and a good life in explicit Quranic verses.',
      'Immortalizing righteous women as universal role models for both men and women.',
      'Divine validation of a woman’s right to speak up against injustice and seek fair redress.',
    ],
    sourcesAr: [
      'تفسير الإمام الطبري وابن كثير لآيات الأحزاب (٣٥)، النحل (٩٧)، آل عمران (١٩٥)، والمجادلة (١).',
      'الدكتور محمد متولي الشعراوي: خواطر حول المرأة في القرآن الكريم.',
    ],
    sourcesEn: [
      'Tafsir al-Tabari & Ibn Kathir on 33:35, 16:97, 3:195, and 58:1.',
      'Shaykh Muhammad Mutawalli al-Sha‘rawi: Reflections on Women in the Holy Quran.',
    ],
    keywords: ['سورة النساء', 'سورة مريم', 'سورة المجادلة', 'خولة بنت ثعلبة', 'القرآن والمرأة', 'quran women'],
  },
  {
    id: 'ws-prophetic-testament',
    indexNum: '03',
    readMinutes: 7,
    kickerAr: 'الفصل الثالث · الوصية النبوية الخالدة',
    kickerEn: 'Chapter 03 · The Eternal Prophetic Testament',
    titleAr: 'رفقاً بالقوارير: كيف عامل النبي ﷺ المرأة وجعل إكرامها ميزان خيرية الرجال',
    titleEn: 'Be Gentle with the Glass Vessels: How the Prophet ﷺ Made Honoring Women the Measure of a Man’s Goodness',
    subtitleAr:
      'من «استوصوا بالنساء خيراً» في حجة الوداع إلى «خياركم خياركم لنسائهم» و«أمك ثم أمك ثم أمك» — سيرة حية تفيض بالرقة والوفاء.',
    subtitleEn:
      'From the Farewell Pilgrimage charge to “the best of you are the best to their wives” and “your mother three times”—a living legacy of tenderness and loyalty.',
    pullQuoteAr:
      '«لم يجعل النبي ﷺ مقياس الخيرية في الرجل كثرة كلامه ولا شدة صوته؛ بل حسم الأمر بميزانٍ لا يخطئ أبداً: خياركم خياركم لنسائهم، وأكمل المؤمنين إيماناً أحسنهم خُلقاً.»',
    pullQuoteEn:
      '“The Prophet ﷺ did not measure a man’s excellence by loud authority or harshness, but set an unmistakable standard: the best among you are those who are best to their women, and the most complete in faith are the best in character.”',
    paragraphsAr: [
      'إذا أردت أن تعرف حقيقة مكانة المرأة في الإسلام، فلا تنظر إلى تقصير بعض البشر ولا إلى عاداتٍ ظالمة لم يُنزِل الله بها سلطاناً، بل انظر إلى سيرة رسول الله ﷺ — وهو القرآن يمشي على الأرض. لقد كانت المرأة في هديه الشريف محلّ توقير ورفق ووفاء لا نظير له في تاريخ الإنسانية كلها. حتى في لحظة حجة الوداع، وهو يودّع أمته بأهم وصايا الدين الخالدة، لم ينسَ أن يقف ويوصي الرجال بصوتٍ يتردد صداه إلى يوم الدين: «استوصوا بالنساء خيراً».',
      'وتأمل رقة التشبيه النبوي حين قال لحادي الإبل أنجشة وهو يُسرع بالهوادج التي فيها النساء: «رويدك يا أنجشة، رفقاً بالقوارير». والقوارير هي الأواني الزجاجية الشفافة النفيسة التي تُحمل برفق وعناية وإحسان؛ تشبيهٌ يفيض بالجمال والحنان، يعلّم الرجل أن مشاعر المرأة وقلبها أمانةٌ رقيقة تحتاج إلى الكلمة الطيبة واللين والاحتواء، لا الجفاء ولا القسوة.',
      'وفي حياته اليومية ﷺ، كان يضرب أروع الأمثلة في الوفاء والإجلال: كان يذكر السيدة خديجة رضي الله عنها بعد وفاتها بسنين فيذبح الشاة ويُهدي صديقاتها وفاءً لها، وكان يقوم لابنته فاطمة رضي الله عنها إذا دخلت عليه فيأخذ بيدها ويقبّلها ويجلسها في مجلسه، وكان يسابق السيدة عائشة رضي الله عنها ويضع فمه على موضع شربها من الإناء، ويشاور أم سلمة رضي الله عنها يوم الحديبية في أخطر قرار سياسي وميداني في السيرة فيأخذ برأيها السديد ويُصلح الله به حال الأمة كلها!',
      'أما حين سُئل ﷺ: «مَن أحق الناس بحسن صحابتي؟» لم يتردد لحظةً في أن يُعطي الأم الصدارة ثلاث مرات متتاليات: «أمك، ثم أمك، ثم أمك، ثم أبوك»، وقال للصحابي الذي جاء يستأذنه في الجهاد وله أمٌّ حيّة: «الزم رجلها فثم الجنة». وقال ﷺ في فضل البنات: «من عال جاريتين حتى تبلغا جاء يوم القيامة أنا وهو هكذا» وضمّ أصابعه الشريفة. وهل في الدنيا كلها سيرةٌ كرّمت المرأة أماً وزوجةً وابنةً ومستشارةً مثل هذه السيرة العطرة؟',
    ],
    paragraphsEn: [
      'To see the true status of women in Islam, look past human shortcomings and oppressive customs directly to the life of the Messenger of Allah ﷺ—the living embodiment of the Quran. In his noble conduct, women enjoyed tenderness, counsel, and loyalty unmatched in human history. Even at the Farewell Pilgrimage, delivering his final eternal charges to the Ummah, he solemnly commanded: “Treat women with goodness and kindness.”',
      'Reflect on the poetic gentleness of his words to the camel-driver Anjashah when the pace grew brisk for the women’s litters: “Gently, O Anjashah—be gentle with the crystal vessels (al-qawarir).” Crystal vessels are precious, luminous, and delicate, carried with care and tenderness—teaching men that a woman’s heart and dignity are a sacred trust deserving warmth, gracious speech, and empathy, never harshness.',
      'In daily life, his honor for women shone unmistakably: years after Khadijah’s passing, he sent gifts to her friends in loyalty to her memory; whenever his daughter Fatimah entered, he stood to welcome her, kissed her forehead, and seated her in his own place; he raced with Aishah and drank from the exact spot her lips had touched on the cup; and at the critical turning point of Al-Hudaybiyyah, he consulted Umm Salamah and acted upon her wise counsel to unite the community.',
      'And when asked who most deserves one’s finest companionship, he placed the mother first three consecutive times before the father, told a companion seeking battle while his mother was alive: “Stay by her feet, for there lies Paradise,” and promised that whoever raises two daughters with love and care will stand beside him in Paradise like two joined fingers.',
    ],
    verses: [
      {
        surah: 4,
        ayah: 19,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr:
          'وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ ۚ فَإِن كَرِهْتُمُوهُنَّ فَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَيَجْعَلَ اللَّهُ فِيهِ خَيْرًا كَثِيرًا',
        translationEn:
          'And live with them in kindness. For if you dislike them—perhaps you dislike a thing and Allah makes therein much good.',
      },
    ],
    hadiths: [
      {
        textAr: 'أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا، وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ.',
        textEn:
          'The most complete of believers in faith are those with the best character, and the best of you are those who are best to their wives.',
        sourceAr: 'رواه الترمذي (١١٦٢) وقال: حسن صحيح، وأحمد وابن حبان',
        sourceEn: 'Jami‘ at-Tirmidhi (1162, Hasan Sahih), Ahmad, Ibn Hibban',
        gradeAr: 'حسن صحيح',
        gradeEn: 'Hasan Sahih',
      },
      {
        textAr: 'اسْتَوْصُوا بِالنِّسَاءِ خَيْرًا.',
        textEn: 'Act kindly and honorably toward women.',
        sourceAr: 'متفق عليه: صحيح البخاري (٣٣٣١) وصحيح مسلم (١٤٦٨)',
        sourceEn: 'Agreed Upon: Sahih al-Bukhari (3331) & Sahih Muslim (1468)',
        gradeAr: 'متفق عليه (صحيح)',
        gradeEn: 'Agreed Upon (Authentic)',
      },
      {
        textAr: 'رُوَيْدَكَ سَوْقًا بِالْقَوَارِيرِ.',
        textEn: 'Gently as you lead the crystal vessels.',
        sourceAr: 'متفق عليه: صحيح البخاري (٦٢٠٩) وصحيح مسلم (٢٣٢٣)',
        sourceEn: 'Agreed Upon: Sahih al-Bukhari (6209) & Sahih Muslim (2323)',
        gradeAr: 'متفق عليه (صحيح)',
        gradeEn: 'Agreed Upon (Authentic)',
      },
      {
        textAr: 'جَاءَ رَجُلٌ إِلَى رَسُولِ اللَّهِ ﷺ فَقَالَ: مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أَبُوكَ.',
        textEn:
          'A man asked the Messenger of Allah ﷺ: “Who is most deserving of my finest companionship?” He said: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Then your father.”',
        sourceAr: 'متفق عليه: صحيح البخاري (٥٩٧١) وصحيح مسلم (٢٥٤٨)',
        sourceEn: 'Agreed Upon: Sahih al-Bukhari (5971) & Sahih Muslim (2548)',
        gradeAr: 'متفق عليه (صحيح)',
        gradeEn: 'Agreed Upon (Authentic)',
      },
    ],
    pillarsAr: [
      'معيار خيرية الرجل في الإسلام هو حسن عشرته لأهله ولطفه بامرأته، لا القسوة ولا التسلط.',
      'الوصية النبوية بالمرأة كانت من أعظم وصايا حجة الوداع التي خُتم بها الدين.',
      'السيرة النبوية تثبت مشاورة المرأة واحترام رأيها وتوقيرها أماً وزوجةً وابنةً.',
    ],
    pillarsEn: [
      'A man’s true goodness in Islam is measured by how graciously he treats his wife and family.',
      'Honoring women stood among the supreme final charges of the Farewell Pilgrimage.',
      'The Seerah models deep respect for women’s intellect, counsel, and emotional dignity.',
    ],
    sourcesAr: [
      'صحيح الإمام البخاري وصحيح الإمام مسلم: كتاب النكاح وكتاب الأدب وكتاب البر والصلة.',
      'الشيخ محمد الغزالي: قضايا المرأة بين التقاليد الراكدة والوافدة.',
    ],
    sourcesEn: [
      'Sahih al-Bukhari & Sahih Muslim: Books of Marriage, Manners, and Filial Piety.',
      'Shaykh Muhammad al-Ghazali: Women’s Issues Between Stagnant Traditions and Imported Trends.',
    ],
    keywords: ['رفقا بالقوارير', 'استوصوا بالنساء خيرا', 'خياركم خياركم لنسائهم', 'أمك ثم أمك', 'الزم رجلها', 'prophetic hadith women'],
  },
  {
    id: 'ws-precious-jewel-respect',
    indexNum: '04',
    readMinutes: 7,
    kickerAr: 'الفصل الرابع · لماذا يقدّر مجتمعنا الإسلامي المرأة؟',
    kickerEn: 'Chapter 04 · Why Islamic Society Deeply Reveres Women',
    titleAr: 'لماذا يصونها المجتمع الإسلامي؟ لأنها في عين الشرع أغلى وأكرم من الجوهرة المصونة',
    titleEn: 'Why Islamic Society Protects and Cherishes Her: Far More Precious Than a Guarded Jewel',
    subtitleAr:
      'الفرق الجوهري بين حضارةٍ تصون إنسانية المرأة وتجلّ قدرها، وبين ثقافة استهلاكية تختزلها في سلعة إعلانية وجسدٍ معروض.',
    subtitleEn:
      'The profound contrast between a faith that guards a woman’s humanity and dignity, and a consumer culture that reduces her to an advertising commodity.',
    pullQuoteAr:
      '«نحن لا نصون المرأة لأنها أقل قدراً؛ بل نصونها كما يُصان أغلى ما في الوجود، بل هي عند الله وفي ضمير مجتمعنا أكرم وأسمى من كل جوهرةٍ على وجه الأرض؛ لأن الجوهرة حجرٌ، أما هي فروحٌ وعقلٌ ورسالةٌ وكرامةٌ إنسانية.»',
    pullQuoteEn:
      '“We do not protect woman because she is lesser; we cherish and guard her as the most precious trust in existence—indeed, far nobler than any gemstone, for a jewel is mere stone, whereas she is soul, intellect, purpose, and sacred human dignity.”',
    paragraphsAr: [
      'يتساءل كثير من الناس — ولا سيما في الغرب أو تحت ضغط الحملات الإعلامية المشوَّهة — لماذا يحرص المجتمع الإسلامي السليم على إكرام المرأة وصيانتها وإبعادها عن مواطن الابتذال والنظرات العابثة؟ والإجابة الصادقة التي يدركها كل قلب سوي هي أن قيمة الشيء تُعرف بقدر ما يُبذل في صيانته وتوقيره. والمرأة في الفطرة الإسلامية السوية أغلى وأسمى من الجوهرة المصونة؛ فالجوهرة النادرة لا تُلقى على قارعة الطريق لتتداولها الأيدي والعيون، فكيف بإنسانةٍ كرّمها الله ونفخ فيها من روحه وجعلها شريكة الحياة وأمّ الأجيال؟',
      'انظر حولك اليوم إلى ما فعلته الثقافة المادية والاستهلاكية بالمرأة تحت شعارات «التحرر» الزائف: لقد حوّلت جسدها إلى أداةٍ لبيع السيارات والعطور والسلع، وحاصرتها بمعايير شكلية قاسية تُشعرها أن قيمتها تتناقص كلما تقدّمت في العمر أو اختلفت ملامحها عن صور الإعلانات! وهكذا صار الاستغلال يلبس ثوب «الحرية»، بينما تئنّ ملايين النساء في العالم من ثقافة التشييء (Objectification) وفقدان الأمان النفسي.',
      'أما المجتمع الإسلامي الواعي بدينه، فيرفض رفضاً قاطعاً أن تكون المرأة سلعةً أو أداة ترويج أو متعةً رخيصةً للأنظار. إنه يُحيطها بسياج من الاحترام والغيرة الكريمة والآداب العامة: فيأمر الرجل أولاً قبل المرأة بغضّ البصر وحفظ الأدب، ويجعل أذى المرأة أو التعرّض لها جريمةً أخلاقية واجتماعية منكرة، ويقدّمها في الرعاية والنفقة والإكرام لتسير في المجتمع مرفوعة الرأس، يُتعامل معها لعقلها وأخلاقها وعلمها، لا بوصفها جسداً يُقيَّم بالنظرات.',
      'ومع هذا التشبيه البليغ بالجوهرة المصونة، يحرص الفهم الأزهري الرصين على توضيح معنىً دقيقٍ ومهم: إن المرأة ليست «جوهرةً جامدة» تُحبس في صندوق مظلم وتُمنع من الحياة والعلم والخير! بل هي إنسانةٌ حيّةٌ عاقلةٌ فاعلةٌ، تصون نفسها باختيارها وإيمانها ووعيها، وتشارك في بناء الحياة والعلم والمجتمع بكرامةٍ ووقارٍ وعزةٍ تحفظ لها إنسانيتها وتمنع عنها أذى العابثين.',
    ],
    paragraphsEn: [
      'Many people—especially amid distorted media narratives—ask why a healthy Islamic society surrounds women with such reverence, protective courtesy, and distance from vulgar display. The honest answer any sound heart recognizes is simple: the worth of something is revealed by the care with which it is honored and guarded. In Islamic consciousness, a woman is infinitely more precious than a rare jewel: no one leaves a priceless gem on the roadside for careless hands—how much more sacred, then, is a human soul honored by God, endowed with intellect, and entrusted with building humanity?',
      'Look honestly at what commercial consumer culture has done to women under hollow slogans of “liberation”: reducing her body to a billboard selling cars and cosmetics, pressuring her with punishing beauty standards that tell her she loses value with age or natural appearance. Exploitation was repackaged as freedom, leaving millions of women battling objectification and insecurity.',
      'By contrast, an Islamically conscious society categorically refuses to treat woman as merchandise or visual entertainment. It surrounds her with dignity and civic courtesy—commanding men first, before women, to lower their gaze and uphold impeccable manners, condemning any harassment as a grave moral wrong, and ensuring she walks through public life with head held high, engaged for her intellect, ethics, and contribution rather than evaluated as a body.',
      'At the same time, the balanced Al-Azhar perspective clarifies an essential nuance: comparing her value to a guarded jewel never means locking her away as a lifeless object! She is a living, thinking, contributing human being who safeguards her dignity through conscious faith and self-respect while participating honorably in knowledge, goodness, and society.',
    ],
    verses: [
      {
        surah: 17,
        ayah: 70,
        surahNameAr: 'سورة الإسراء',
        surahNameEn: 'Surah Al-Isra',
        textAr:
          'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُم مِّنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِّمَّنْ خَلَقْنَا تَفْضِيلًا',
        translationEn:
          'And We have certainly honored the children of Adam and carried them on the land and sea and provided for them of the good things and preferred them over much of what We have created.',
      },
      {
        surah: 24,
        ayah: 30,
        surahNameAr: 'سورة النور',
        surahNameEn: 'Surah An-Nur',
        textAr:
          'قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ ۗ إِنَّ اللَّهَ خَبِيرٌ بِمَا يَصْنَعُونَ',
        translationEn:
          'Tell the believing men to lower their gaze and guard their modesty. That is purer for them. Indeed, Allah is Acquainted with what they do.',
      },
    ],
    hadiths: [
      {
        textAr: 'لاَ يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً، إِنْ كَرِهَ مِنْهَا خُلُقًا رَضِيَ مِنْهَا آخَرَ.',
        textEn:
          'A believing man must never harbor hatred toward a believing woman; if he dislikes one trait in her, he will be pleased with another.',
        sourceAr: 'صحيح مسلم (١٤٦٩)',
        sourceEn: 'Sahih Muslim (1469)',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Sahih (Authentic)',
      },
    ],
    pillarsAr: [
      'صيانة المرأة في الإسلام نابعة من تعظيم قدرها وإنسانيتها، لا من الانتقاص منها.',
      'أمر القرآن الرجال أولاً بغضّ البصر وحفظ الأدب قبل خطابه للنساء في سورة النور.',
      'رفض قاطع لتشييء المرأة أو تسليع جسدها؛ فقيمتها في عقلها وإيمانها وأخلاقها وعطائها.',
    ],
    pillarsEn: [
      'Protecting women in Islam stems from honoring their supreme worth—never diminishing them.',
      'Surah An-Nur commands men first to lower their gaze and practice restraint before addressing women.',
      'Islam firmly rejects objectification: a woman’s worth lies in her mind, faith, ethics, and character.',
    ],
    sourcesAr: [
      'تفسير الإمام ابن كثير والسعدي لآية غضّ البصر في سورة النور (٣٠).',
      'الإمام الأكبر الدكتور أحمد الطيب (شيخ الأزهر): مقالات في تكريم المرأة ورفض تسليعها.',
    ],
    sourcesEn: [
      'Tafsir Ibn Kathir on Surah An-Nur (24:30).',
      'Grand Imam of Al-Azhar Prof. Dr. Ahmad al-Tayyib: Addresses on Honoring Women & Rejecting Objectification.',
    ],
    keywords: ['الجوهرة المصونة', 'تقدير المجتمع للمرأة', 'غض البصر', 'رفض التشييء', 'كرامة المرأة', 'precious jewel'],
  },
  {
    id: 'ws-wisdom-of-hijab-modesty',
    indexNum: '05',
    readMinutes: 8,
    kickerAr: 'الفصل الخامس · حكمة الستر والحجاب والخمار',
    kickerEn: 'Chapter 05 · The True Wisdom of Modesty, Hijab & Khimar',
    titleAr: 'الستر والملابس الفضفاضة والحجاب والخمار: تحريرٌ لكرامة المرأة أم «مجتمع ذكوري»؟',
    titleEn: 'Modesty, Loose Garments, Hijab & Khimar: Liberation of Dignity—Not Patriarchal Oppression',
    subtitleAr:
      'تفكيكٌ هادئ وعلمي لشبهة القهر الذكوري، وبيان المقصد القرآني الرفيع من الستر والوقار ورفع المرأة فوق مقاييس الجسد.',
    subtitleEn:
      'A calm, reasoned dismantling of the “patriarchal control” myth, illuminating the lofty Quranic purpose of modesty, dignity, and freedom from superficial judgment.',
    pullQuoteAr:
      '«الحجاب واللباس الفضفاض ليسا قيداً على حرية المرأة ولا أداةً للسيطرة الذكورية؛ بل هما إعلانُ كرامةٍ وسيادةٍ على الذات تقول به المرأة للعالم: خاطبوا عقلي وفكري وأدبي، فلستُ معروضةً للفرجة ولا للتقييم السطحي.»',
    pullQuoteEn:
      '“Hijab and loose, dignified attire are neither shackles nor tools of male domination; they are a declaration of sovereignty and self-respect by which a woman tells the world: engage my mind, intellect, and character—I am not on display for superficial gaze.”',
    paragraphsAr: [
      'كثيراً ما يُروَّج في الخطابات المعادية للدين أن الستر والحجاب والخمار والملابس الفضفاضة ما هي إلا قيودٌ فرضها «المجتمع الذكوري» للتحكم في المرأة وكبت حريتها! وهذه مغالطةٌ كبرى تتهاوى أمام أول نظرةٍ علمية وتاريخية ومنطقية منصفة. فالحجاب لم يخترعه رجلٌ ولا تقليدٌ قبليٌّ، بل هو عبادةٌ وتشريعٌ ربانيٌّ من الله الحكيم الخبير الذي خلق الرجل والمرأة ويعلم ما يُصلح قلوبهما ويحفظ للمجتمع طهره واستقراره.',
      'تأمل الحكمة القرآنية الصريحة في آية الجلباب في سورة الأحزاب: ﴿ذَٰلِكَ أَدْنَىٰ أَن يُعْرَفْنَ فَلَا يُؤْذَيْنَ﴾. فالعلة المعلنة في كتاب الله واضحةٌ وضوح الشمس: أن تُعرف المرأة الحرة المؤمنة بوقارها وعفافها وهيبتها، فلا يتجرأ عليها أصحاب القلوب المريضة بالأذى أو الطمع. فالستر هنا درعُ هيبةٍ واحترام، وشارةُ كرامةٍ تفرض التوقير في الفضاء العام، تماماً كما يرتدي القاضي والطبيب والعالم زياً يرمز لوقاره ورسالته.',
      'ولماذا أوصى الإسلام بالملابس الفضفاضة الساترة والخمار الذي يُغطي الرأس والصدر ولا يصف تفاصيل الجسد ولا يشفّ؟ لأن ذلك يحرّر المرأة تحريراً حقيقياً من سجن «ثقافة الاستعراض الجسدي». حين تخرج المرأة محتشمةً بلباسها الفضفاض الأنيق النظيف، فإنها تفرض على كل من يتعامل معها — في الجامعة أو العمل أو الطريق — أن يرى فيها الإنسانَ والعقلَ والخبرةَ والأدب، لا مفاتن الجسد. إنها هي التي تملك قرار من يرى زينتها في الحلال الآمن داخل بيتها ومع زوجها ومحارمها، فلا تُبتذل زينتها لكل عابر سبيل.',
      'كما أن الإسلام لم يجعل الستر عبئاً على المرأة وحدها، بل شرع للرجل كذلك ضوابط عورة ولباس ووقار وأمره بغضّ البصر قبل أن يأمر المرأة بالحجاب، وأوجب على كليهما العفة والحياء. ثم انظر إلى جمال التيسير في المنهج الأزهري الوسطي: فالحجاب الشرعي لا يعني القبح ولا الإهمال ولا لوناً واحداً كئيباً؛ بل للمرأة أن تختار الألوان الهادئة الأنيقة والثياب الفضفاضة النظيفة التي تجمع بين الجمال والوقار، مع تأكيد الأزهر ودار الإفتاء أن الدعوة إلى الحجاب تكون بالحب والإقناع والحكمة والقدوة الحسنة، لا بالقهر ولا بالتكفير ولا بالعنف اللفظي.',
    ],
    paragraphsEn: [
      'A widespread stereotype portrays Islamic modesty—loose garments, Hijab, and Khimar—as restrictions imposed by a “patriarchal society” to control women. Yet this claim collapses under honest historical, spiritual, and rational scrutiny. Modesty was neither invented by men nor born of tribal control; it is a divine worship and guidance from the All-Wise Creator who knows human nature and what preserves dignity and peace for both women and men.',
      'Reflect on the explicit wisdom stated in the Quran itself (Surah Al-Ahzab 33:59): “That is more suitable that they will be recognized and not be harmed.” The declared purpose is crystal clear: that the believing woman be recognized by her dignity, grace, and self-possession so that those with diseased hearts dare not harass or demean her. Modesty serves as an emblem of reverence and public respect.',
      'Why does Islam prescribe loose, dignified attire and the Khimar rather than tight or revealing clothing? Because it genuinely liberates a woman from the tyranny of constant physical display. When a woman steps into a university, workplace, or public square in clean, graceful, loose attire, she compels the world to engage her mind, competence, and character rather than reduce her to physical measurements. She alone governs the privacy of her beauty within the sanctuary of lawful love and family, rather than offering it to passing stares.',
      'Moreover, Islam never places modesty on women alone: men too have strict dress boundaries, are commanded first to lower their gaze, and are held equally to chastity and humility. Within Al-Azhar’s balanced scholarship, Islamic dress never means drabness or neglect; it embraces elegance, cleanliness, and calm dignity, while affirming that guidance toward Hijab must always be offered through wisdom, love, and gentle persuasion—never coercion, harshness, or condemnation.',
    ],
    verses: [
      {
        surah: 24,
        ayah: 31,
        surahNameAr: 'سورة النور',
        surahNameEn: 'Surah An-Nur',
        textAr:
          'وَقُل لِّلْمُؤْمِنَاتِ يَغْضُضْنَ مِنْ أَبْصَارِهِنَّ وَيَحْفَظْنَ فُرُوجَهُنَّ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنْهَا ۖ وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ',
        translationEn:
          'And tell the believing women to lower their gaze and guard their modesty and not expose their adornment except that which ordinarily appears thereof, and to draw their headcovers (khumur) over their chests.',
      },
      {
        surah: 33,
        ayah: 59,
        surahNameAr: 'سورة الأحزاب',
        surahNameEn: 'Surah Al-Ahzab',
        textAr:
          'يَا أَيُّهَا النَّبِيُّ قُل لِّأَزْوَاجِكَ وَبَنَاتِكَ وَنِسَاءِ الْمُؤْمِنِينَ يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ ۚ ذَٰلِكَ أَدْنَىٰ أَن يُعْرَفْنَ فَلَا يُؤْذَيْنَ ۗ وَكَانَ اللَّهُ غَفُورًا رَّحِيمًا',
        translationEn:
          'O Prophet, tell your wives and your daughters and the women of the believers to draw their outer garments closely over themselves. That is more suitable that they will be recognized and not be harmed. And ever is Allah Forgiving and Merciful.',
      },
    ],
    hadiths: [
      {
        textAr: 'إِنَّ لِكُلِّ دِينٍ خُلُقًا، وَخُلُقُ الإِسْلاَمِ الْحَيَاءُ.',
        textEn: 'Every religion has a defining moral character, and the defining character of Islam is modesty (haya’).',
        sourceAr: 'سنن ابن ماجه (٤١٨١) وموطأ الإمام مالك',
        sourceEn: 'Sunan Ibn Majah (4181) & Muwatta Imam Malik',
        gradeAr: 'حديث حسن صحيح',
        gradeEn: 'Hasan Sahih',
      },
    ],
    pillarsAr: [
      'الستر واللباس الفضفاض والخمار تشريع رباني لحفظ كرامة المرأة، لا أداة تسلط ذكوري.',
      'الحجاب يُحرر المرأة من اختزالها في مظهرها الجسدي ويفرض التعامل مع عقلها وإنسانيتها.',
      'الأناقة المحتشمة والجمال الوقور جزء من الذوق الإسلامي، والدعوة إليه بالرحمة والحكمة لا بالقهر.',
    ],
    pillarsEn: [
      'Modesty, loose garments, and Hijab are divine protection for dignity—never patriarchal oppression.',
      'Hijab frees a woman from physical objectification so the world engages her mind and character.',
      'Dignified elegance belongs to Islamic taste, and encouragement toward it is always through wisdom and kindness.',
    ],
    sourcesAr: [
      'دار الإفتاء المصرية: فتاوى الزي الشرعي للمرأة وحكمته وضوابطه الوسطية.',
      'تفسير الإمام الرازي والقرطبي لسورة النور (٣١) وسورة الأحزاب (٥٩).',
      'الأستاذ الدكتور علي جمعة: المرأة في الحضارة الإسلامية بين الأصالة والمعاصرة.',
    ],
    sourcesEn: [
      'Egyptian Dar al-Ifta: Official Fatwas on the Wisdom & Guidelines of Islamic Attire.',
      'Tafsir al-Razi & al-Qurtubi on Surah An-Nur (24:31) and Al-Ahzab (33:59).',
      'Prof. Dr. Ali Gomaa: Women in Islamic Civilization.',
    ],
    keywords: ['الحجاب', 'الخمار', 'الستر', 'الملابس الفضفاضة', 'المجتمع الذكوري', 'الجلباب', 'hijab wisdom', 'modesty'],
  },
  {
    id: 'ws-documented-sharia-rights',
    indexNum: '06',
    readMinutes: 7,
    kickerAr: 'الفصل السادس · الحقوق الشرعية الموثّقة',
    kickerEn: 'Chapter 06 · Documented Legal & Personal Rights',
    titleAr: 'حقوقٌ أقرّها الإسلام للمرأة قبل القوانين الحديثة بأربعة عشر قرناً',
    titleEn: 'Rights Islam Guaranteed for Women Fourteen Centuries Before Modern Legal Systems',
    subtitleAr:
      'الذمة المالية المستقلة، حق التملّك والتعاقد، حرية اختيار الزوج، المهر والنفقة، والميراث العادل — والتمييز الحاسم بين الشرع والعادات الظالمة.',
    subtitleEn:
      'Independent financial status, property ownership, consent in marriage, dowry and maintenance, equitable inheritance—and separating Sharia from oppressive customs.',
    pullQuoteAr:
      '«قرّر الإسلام للمرأة ذمةً ماليةً كاملةً ومستقلةً واحتفاظها باسم عائلتها منذ القرن السابع الميلادي، في وقتٍ لم تعرف فيه القوانين الأوروبية هذا الحق إلا في أواخر القرن التاسع عشر والقرن العشرين.»',
    pullQuoteEn:
      '“Islam established a woman’s complete independent financial ownership and retention of her family name in the seventh century—centuries before modern European legal systems recognized those rights in the late nineteenth and twentieth centuries.”',
    paragraphsAr: [
      'حين نعود إلى المصادر الفقهية الموثّقة نكتشف حقيقة تاريخية مذهلة: لقد منح الإسلام المرأة حزمةً متكاملةً من الحقوق القانونية والمالية والشخصية قبل أن تعرفها القوانين المعاصرة بقرون طويلة. فأول هذه الحقوق هو «الذمة المالية المستقلة تماماً»؛ إذ يحق للمرأة — متزوجةً كانت أو غير متزوجة — أن تتملك العقار والمال وتبيع وتشتري وتُدير تجارتها وتُوقف أوقافها وتحتفظ باسم أبيها وعائلتها بعد الزواج دون أن يذوب اسمها أو مالها في ذمة زوجها، ولا يحل لأبٍ ولا أخٍ ولا زوجٍ أن يأخذ من مالها شيئاً إلا عن طيب نفسٍ ورضا كامل منها.',
      'وأقرّ الإسلام لها حقّها الكامل في «الاختيار والرضا في الزواج»، فأبطل النبي ﷺ نكاح من أُجبرت على الزواج بغير رضاها، وجعل لها المهر هديةً خالصةً لها وحدها، وأوجب النفقة الكاملة على الزوج حتى وإن كانت الزوجة غنيةً ميسورة، وحفظ لها حقها في طلب التفريق أو الخُلع إذا تعذّرت العشرة أو وقع عليها ضرر، كما حرّم حرمانها من الميراث وجعل أكل ميراث المرأة جريمةً عظيمةً تندرج تحت أكل أموال الناس بالباطل وتعدّي حدود الله.',
      'أما شبهة «للذكر مثل حظ الأنثيين» التي يُردّدها من لم يقرأ فقه المواريث، فالحقيقة الرياضية والشرعية التي يوضّحها علماء الأزهر ودار الإفتاء قاطعة: هذه الحالة لا تنطبق إلا على ٤ حالات فقط من أصل أكثر من ٣٠ حالة في علم المواريث! وهناك حالات كثيرة ترث فيها المرأة مثل الرجل تماماً، وحالات ترث فيها أكثر من الرجل، وحالات ترث فيها المرأة ولا يرث نظيرها من الرجال! والعدل في الفلسفة المالية الإسلامية يقوم على التوازن بين الغُنم والغُرم؛ فالرجل مكلّف وجوباً بالمهر والسكن والنفقة على زوجته وأولاده، بينما مال المرأة خالصٌ لها بلا تكليف إنفاق واجب.',
      'ومن أعظم ما يشدّد عليه الأزهر الشريف التفريقُ الحاسم بين «أحكام الإسلام النقية» وبين «بعض العادات الاجتماعية الظالمة» التي أُلصقت بالدين زوراً كحرمان المرأة من الميراث أو التعليم أو إجبارها على الزواج أو التهاون في إيذائها؛ فالإسلام بريءٌ من كل ظلمٍ، وهو أول من وقف إلى صفّ المرأة لينتزع لها حقوقها كاملةً غير منقوصة.',
    ],
    paragraphsEn: [
      'Returning to documented legal history reveals a striking truth: Islam granted women a comprehensive charter of legal, financial, and personal rights centuries before modern legal codes. Foremost among these is complete independent financial agency—whether single or married, a woman may own property, run businesses, enter contracts, establish charitable endowments, and retain her own family surname, with neither father, brother, nor husband permitted to take from her wealth without her free consent.',
      'Islam equally safeguarded her right to free consent in marriage—with the Prophet ﷺ explicitly annulling forced marriages—established her dowry (mahr) as her exclusive property, placed full financial maintenance upon the husband regardless of her personal wealth, granted her legal recourse to end a harmful marriage, and sternly prohibited depriving women of their rightful inheritance.',
      'Regarding the often misunderstood verse on inheritance, Al-Azhar and Dar al-Ifta scholars clarify the actual legal mathematics: the 2:1 ratio applies in only 4 out of more than 30 inheritance scenarios! In numerous other cases a woman inherits an equal share to a man, in many cases she inherits more than her male counterpart, and in certain cases she inherits while a male relative does not. Islamic financial justice balances entitlement with obligation: men bear mandatory legal costs of dowry, housing, and full family maintenance, whereas a woman’s wealth remains entirely hers.',
      'Al-Azhar firmly emphasizes distinguishing pure Islamic jurisprudence from unjust cultural customs wrongly attributed to religion—such as denying daughters inheritance or education, forced marriage, or tolerating abuse. Islam stands completely innocent of such injustices and was the very first force to dismantle them.',
    ],
    verses: [
      {
        surah: 4,
        ayah: 7,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr:
          'لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ مِمَّا قَلَّ مِنْهُ أَوْ كَثُرَ ۚ نَصِيبًا مَّفْرُوضًا',
        translationEn:
          'For men is a share of what the parents and close relatives leave, and for women is a share of what the parents and close relatives leave, be it little or much—an obligatory share.',
      },
      {
        surah: 4,
        ayah: 32,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr:
          'لِّلرِّجَالِ نَصِيبٌ مِّمَّا اكْتَسَبُوا ۖ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا اكْتَسَبْنَ',
        translationEn:
          'For men is a share of what they have earned, and for women is a share of what they have earned.',
      },
    ],
    hadiths: [
      {
        textAr: 'لاَ تُنْكَحُ الأَيِّمُ حَتَّى تُسْتَأْمَرَ، وَلاَ تُنْكَحُ الْبِكْرُ حَتَّى تُسْتَأْذَنَ.',
        textEn:
          'A previously married woman shall not be married until she is consulted and commands it, and a maiden shall not be married until her permission is sought.',
        sourceAr: 'متفق عليه: صحيح البخاري (٥١٣٦) وصحيح مسلم (١٤١٩)',
        sourceEn: 'Agreed Upon: Sahih al-Bukhari (5136) & Sahih Muslim (1419)',
        gradeAr: 'متفق عليه (صحيح)',
        gradeEn: 'Agreed Upon (Authentic)',
      },
    ],
    pillarsAr: [
      'الذمة المالية المستقلة للمرأة حق أصيل لا يسقط بالزواج ولا يملك أحد التصرف في مالها إلا برضاها.',
      'حرمان المرأة من الميراث أو إجبارها على الزواج محرم شرعاً ومخالف لصريح القرآن والسنة.',
      'نظام المواريث الإسلامي قائم على التوازن الدقيق بين الحقوق والالتزامات المالية، وفي معظم حالاته تساوي المرأة الرجل أو تزيد عليه.',
    ],
    pillarsEn: [
      'A woman’s independent financial ownership is absolute and never dissolved by marriage.',
      'Depriving women of inheritance or forcing marriage is strictly forbidden in Sharia.',
      'Islamic inheritance balances shares with financial duties, granting women equal or greater shares in most scenarios.',
    ],
    sourcesAr: [
      'دار الإفتاء المصرية: بيان عدالة نظام المواريث للمرأة في الإسلام والرد على الشبهات.',
      'الإمام الأكبر شيخ الأزهر: التمييز بين الشرع الإسلامي والعادات الاجتماعية المقيدة.',
    ],
    sourcesEn: [
      'Egyptian Dar al-Ifta: Comprehensive Analysis of Women’s Inheritance Justice in Islam.',
      'Al-Azhar Observatory: Separating Islamic Law from Restrictive Cultural Customs.',
    ],
    keywords: ['الذمة المالية', 'الميراث', 'حقوق المرأة', 'اختيار الزوج', 'المهر', 'العادات الظالمة', 'women rights islam'],
  },
  {
    id: 'ws-scholarship-civilization',
    indexNum: '07',
    readMinutes: 7,
    kickerAr: 'الفصل السابع · العلم وبناء الحضارة',
    kickerEn: 'Chapter 07 · Scholarship & Building Civilization',
    titleAr: 'المرأة شريكة العلم والفتوى وبناء الحضارة عبر التاريخ الإسلامي',
    titleEn: 'Woman as Partner in Scholarship, Jurisprudence, and Civilization Across Islamic History',
    subtitleAr:
      'من السيدة عائشة فقيهة الأمة ورفيدة الأسلمية رائدة التمريض إلى فاطمة الفهرية مؤسسة أقدم جامعة في العالم، والمرأة المسلمة المعاصرة.',
    subtitleEn:
      'From Aishah the jurist and Rufaydah the pioneer of clinical care to Fatima al-Fihri founder of the world’s oldest university, and the modern Muslim woman.',
    pullQuoteAr:
      '«يُثبت الحافظ الذهبي في ميزان الاعتدال شهادةً مذهلةً في تاريخ العلم: ما عُلم من النساء من اتُّهمت بالكذب في رواية الحديث النبوي، ولا من تركوا حديثها؛ فقد كانت عالمات الإسلام مضرب المثل في الأمانة والضبط والإتقان.»',
    pullQuoteEn:
      '“The great historian al-Dhahabi recorded an extraordinary testimony: across the entire history of Hadith scholarship, not a single female narrator was ever accused of fabrication—Muslim women scholars stood as models of precision and integrity.”',
    paragraphsAr: [
      'من أعظم الأكاذيب التاريخية أن الإسلام حجب المرأة عن العلم أو همّش عقلها! بل إن أول كلمة نزلت في الوحي «اقرأ» شملت الرجل والمرأة على السواء، وطلب العلم فريضة على كل مسلم ومسلمة. ويكفي أن ننظر إلى صدر الإسلام لنرى أم المؤمنين السيدة عائشة رضي الله عنها مرجعاً أعلى لكبار الصحابة في التفسير والحديث والفقه والطب والشعر، حتى قال أبو موسى الأشعري رضي الله عنه: «ما أشكل علينا أصحاب رسول الله ﷺ حديثٌ قط فسألنا عائشة إلا وجدنا عندها منه علماً».',
      'وتزخر كتب التراجم والتاريخ الإسلامي بآلاف العالمات والمحدّثات والفقيهات والطبيبات ورائدات الوقف الخيري؛ فقد كانت الصحابية الجليلة رفيدة الأسلمية رضي الله عنها أول من أقام خيمةً طبيةً ميدانيةً لعلاج الجرحى في المسجد النبوي بإذن النبي ﷺ، وكانت الشفاء بنت عبد الله رضي الله عنها تُعلّم القراءة والكتابة وتولّت شؤوناً في الحسبة والسوق في عهد عمر بن الخطاب رضي الله عنه.',
      'وفي القرن الثالث الهجري (التاسع الميلادي)، أسّست العالمة المحسنة فاطمة الفهرية من مالها الخاص جامع وجامعة القرويين في فاس بالمغرب، التي تعترف بها منظمة اليونسكو وموسوعة جينيس بوصفها أقدم جامعة مستمرة في منح الدرجات العلمية في تاريخ العالم! وتخرّج على أيدي نساءٍ عالمات مثل كريمة المروزية وشهدة الكاتبة وزينب بنت الكمال كبارُ أئمة الحديث والفقه كابن حجر العسقلاني وابن عساكر والسيوطي.',
      'وهذا الإرث المضيء هو البوصلة للمرأة المسلمة المعاصرة اليوم: أن تجمع في توازنٍ جميلٍ وواعٍ بين الإيمان الراسخ والأخلاق العالية والوقار المحتشم، وبين التميّز العلمي والمهني والرسالة الأسرية الكريمة. فلا تعارض أبداً بين أن تكون المرأة طبيبةً أو معلمةً أو باحثةً أو مصلحةً مجتمعيةً ناجحة، وبين أن تكون أماً حانيةً وزوجةً محبةً تحفظ لبيتها سكينته وبركته.',
    ],
    paragraphsEn: [
      'One of history’s greatest myths is that Islam barred women from learning or intellect. The very first revealed word—“Read!”—addressed men and women alike, and seeking knowledge is an obligation upon every Muslim man and woman. In Islam’s earliest generation, Aishah (may Allah be pleased with her) served as a supreme authority in Tafsir, Hadith, jurisprudence, medicine, and literature, prompting senior companions to testify: “Never did a matter puzzle us among the companions of the Messenger of Allah except that we found knowledge of it with Aishah.”',
      'Islamic biographical dictionaries overflow with thousands of female Hadith scholars, jurists, physicians, and philanthropic founders. Rufaydah al-Aslamiyyah established the first mobile medical clinic inside the Prophet’s Mosque with his explicit approval, while al-Shifa’ bint Abdullah taught literacy and held civic market oversight duties during the caliphate of Umar ibn al-Khattab.',
      'In the 9th century CE, Fatima al-Fihri used her own inheritance to found Al-Qarawiyyin in Fez, Morocco—recognized by UNESCO as the oldest continually operating degree-granting university in human history. Renowned female scholars such as Karimah al-Marwaziyyah, Shuhdah al-Katibah, and Zaynab bint al-Kamal granted scholarly licenses (ijazat) to towering male scholars including Ibn Hajar al-Asqalani and Ibn Asakir.',
      'This luminous legacy guides the modern Muslim woman today: harmonizing deep faith, dignity, and modesty with intellectual excellence, purposeful contribution, and compassionate family stewardship. There is never a contradiction between being an accomplished scholar, physician, educator, or builder of good and being a loving mother and tranquil partner.',
    ],
    verses: [
      {
        surah: 9,
        ayah: 71,
        surahNameAr: 'سورة التوبة',
        surahNameEn: 'Surah At-Tawbah',
        textAr:
          'وَالْمُؤْمِنُونَ وَالْمُؤْمِنَاتُ بَعْضُهُمْ أَوْلِيَاءُ بَعْضٍ ۚ يَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنكَرِ وَيُقِيمُونَ الصَّلَاةَ وَيُؤْتُونَ الزَّكَاةَ وَيُطِيعُونَ اللَّهَ وَرَسُولَهُ ۚ أُولَٰئِكَ سَيَرْحَمُهُمُ اللَّهُ',
        translationEn:
          'The believing men and believing women are allies of one another. They enjoin what is right and forbid what is wrong, establish prayer, give zakah, and obey Allah and His Messenger. Those—Allah will have mercy upon them.',
      },
    ],
    hadiths: [
      {
        textAr: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ.',
        textEn: 'Seeking knowledge is an obligation upon every Muslim (man and woman).',
        sourceAr: 'سنن ابن ماجه (٢٢٤) وصححه أهل العلم بمجموع طرقه',
        sourceEn: 'Sunan Ibn Majah (224), authenticated by scholars across its chains',
        gradeAr: 'حديث صحيح بمجموع طرقه',
        gradeEn: 'Sahih via corroborating chains',
      },
    ],
    pillarsAr: [
      'أمهات المؤمنين والصحابيات والعالمات كنّ في صميم نقل الوحي والفتوى وبناء الجامعات والأوقاف.',
      'تأسيس جامعة القرويين على يد فاطمة الفهرية برهان حضاري خالد على ريادة المرأة المسلمة.',
      'لا تعارض بين التزام المرأة بهويتها ووقارها وبين إبداعها العلمي والعملي ورسالتها الأسرية.',
    ],
    pillarsEn: [
      'Mothers of the Believers and female scholars stood at the heart of transmitting Revelation, law, and learning.',
      'Fatima al-Fihri’s founding of Al-Qarawiyyin stands as a timeless civilizational proof of Muslim women’s leadership.',
      'Faith, dignity, scholarly excellence, and loving family life flourish harmoniously together.',
    ],
    sourcesAr: [
      'الإمام شمس الدين الذهبي: سير أعلام النبلاء وميزان الاعتدال.',
      'الدكتور محمد أكرم الندوي: الوفاء بأسماء النساء (موسوعة المحدّثات في الإسلام).',
      'ابن حجر العسقلاني: الإصابة في تمييز الصحابة.',
    ],
    sourcesEn: [
      'Imam al-Dhahabi: Siyar A‘lam al-Nubala’ & Mizan al-I‘tidal.',
      'Dr. Mohammad Akram Nadwi: Al-Muhaddithat — The Women Scholars in Islam.',
      'Ibn Hajar al-Asqalani: Al-Isabah fi Tamyiz al-Sahabah.',
    ],
    keywords: ['السيدة عائشة', 'فاطمة الفهرية', 'رفيدة الأسلمية', 'جامعة القرويين', 'عالمات الإسلام', 'women scholars islam'],
  },
  {
    id: 'ws-safe-home-covenant',
    indexNum: '08',
    readMinutes: 6,
    kickerAr: 'الفصل الثامن · ميثاق البيت الآمن والرحمة',
    kickerEn: 'Chapter 08 · The Covenant of the Safe & Merciful Home',
    titleAr: 'ميثاق السكن والمودة والرحمة: القوامةُ مسؤوليةٌ وفروسيةٌ لا تسلّطاً ولا قهراً',
    titleEn: 'The Covenant of Tranquility and Mercy: Qiwamah as Chivalrous Responsibility, Never Domination',
    subtitleAr:
      'الوصية الخاتمة لكل أسرة مسلمة: كيف نحفظ للمرأة أمانها وكرامتها داخل البيت، ونربي أبناءنا على إجلالها كما أراد الله ورسوله ﷺ.',
    subtitleEn:
      'A closing covenant for every Muslim home: safeguarding a woman’s peace and dignity, and raising sons and daughters in Prophetic honor and mercy.',
    pullQuoteAr:
      '«القوامة في الإسلام تكليفٌ على الرجل بالرعاية والإنفاق والحماية والكلمة الطيبة، وليست تشريفاً بالاستبداد؛ وقد ثبت في صحيح مسلم أن رسول الله ﷺ ما ضرب بيده شيئاً قط، لا امرأةً ولا خادماً.»',
    pullQuoteEn:
      '“Qiwamah in Islam is a duty of care, provision, protection, and kindness placed upon the man—never a license for tyranny; Sahih Muslim confirms that the Messenger of Allah ﷺ never struck a woman or a servant with his hand in his entire life.”',
    paragraphsAr: [
      'يختم هذا البيان التأسيسي لمكانة المرأة في الإسلام بميثاق عمليّ واضح لكل بيت وأسرة: إن السعادة الزوجية والاجتماعية لا تقوم على الصراع بين الرجل والمرأة ولا على الندية القاسية، بل على «التكامل والرحمة والميثاق الغليظ» الذي سمّاه الله في كتابه الكريم. فالقوامة في القرآن الكريم تعني قيام الرجل بشؤون البيت إنفاقاً ورعايةً وحمايةً وجبراً للخاطر ومشاورةً وحسن عشرة؛ فهي مسؤولية فروسية ونُبل، ومن استغلها للأذى أو الإهانة أو القهر فقد انحرف بها عن معناها القرآني والنبوي.',
      'وقد حسمت السنة النبوية الشريفة موقف الإسلام من العنف والإيذاء حسماً قاطعاً لا يقبل التأويل، فقالت السيدة عائشة رضي الله عنها في الحديث الصحيح: «ما ضرب رسول الله ﷺ شيئاً قط بيده، ولا امرأةً ولا خادماً». وقال ﷺ: «ما أكرمهن إلا كريم، وما أهانهن إلا لئيم». فمن أراد أن يتأسّى بالنبي ﷺ فليكن في بيته أرحم الناس وأرقّهم لساناً وأوسعهم صدراً وأصدقهم وفاءً.',
      'ولن يصلح حال أمتنا إلا حين نُنشّئ أبناءنا الذكور منذ نعومة أظفارهم على أن الرجولة الحقيقية هي برّ الأم وتوقير الأخت وإكرام الزوجة وحماية البنت وغضّ البصر ولين الجانب؛ وحين نُنشّئ بناتنا على الثقة بالله والاعتزاز بكرامتهن وحيائهن وعقولهن، وأن لهن في دين الله سنداً عظيماً يحميهن ويعلي شأنهن في الدنيا والآخرة.',
      'اللهم احفظ نساء وبنات وأمهات وأخوات المسلمين في كل مكان، وأدم عليهن نعمة الستر والعافية والكرامة، وبارك في بيوتنا بالسكن والمودة والرحمة، واجعلنا جميعاً أوفياء لوصية نبيّك ﷺ: «استوصوا بالنساء خيراً».',
    ],
    paragraphsEn: [
      'This foundational treatise on the status of women in Islam concludes with a clear practical covenant for every home: lasting harmony never grows from hostility or harsh rivalry between men and women, but from complementary mercy and the “solemn covenant” (Mithaq Ghaliz) named by Allah. Qiwamah in the Quran means the man’s chivalrous duty of provision, protection, consultation, and emotional care—never domination or humiliation.',
      'The Prophetic Sunnah settled Islam’s stance against abuse beyond any doubt: Aishah (may Allah be pleased with her) testified in Sahih Muslim that the Messenger of Allah ﷺ never struck a woman or a servant with his hand throughout his entire life. To follow the Prophet ﷺ is to be the gentlest, kindest, and most loyal presence inside one’s own home.',
      'Our communities flourish when we raise our sons from childhood to know that true manhood means honoring one’s mother, respecting one’s sister, cherishing one’s wife, protecting one’s daughter, and lowering one’s gaze—and when we raise our daughters in deep confidence in God, proud of their intellect, dignity, and modesty, knowing their faith is their strongest champion.',
      'O Allah, protect the mothers, daughters, sisters, and wives of the believers everywhere; grant them enduring dignity, well-being, and peace; fill our homes with tranquility and mercy; and make us faithful to the testament of Your Prophet ﷺ: “Treat women with goodness.”',
    ],
    verses: [
      {
        surah: 4,
        ayah: 21,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr: 'وَأَخَذْنَ مِنكُم مِّيثَاقًا غَلِيظًا',
        translationEn: 'And they have taken from you a solemn covenant.',
      },
      {
        surah: 2,
        ayah: 187,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        textAr: 'هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ',
        translationEn: 'They are a garment for you, and you are a garment for them.',
      },
    ],
    hadiths: [
      {
        textAr: 'مَا ضَرَبَ رَسُولُ اللَّهِ ﷺ شَيْئًا قَطُّ بِيَدِهِ، وَلَا امْرَأَةً، وَلَا خَادِمًا.',
        textEn: 'The Messenger of Allah ﷺ never struck anything with his hand—neither a woman nor a servant.',
        sourceAr: 'صحيح مسلم (٢٣٢٨)',
        sourceEn: 'Sahih Muslim (2328)',
        gradeAr: 'حديث صحيح',
        gradeEn: 'Sahih (Authentic)',
      },
    ],
    pillarsAr: [
      'القوامة رعاية وإنفاق وحماية ومشاورة، ولا تجيز بحالٍ العنف أو الإهانة أو مصادرة الكرامة.',
      'العلاقة بين الرجل والمرأة في القرآن «لباس» وستر وسكن ومودة ورحمة، وليست صراعاً ولا استعلاءً.',
      'تربية الأبناء على توقير المرأة هو الضمان الحقيقي لبقاء البيوت عامرة بالسكينة.',
    ],
    pillarsEn: [
      'Qiwamah is provision, care, protection, and consultation—never justifying abuse or humiliation.',
      'The Quranic bond between spouses is mutual shelter (“a garment”), affection, and mercy.',
      'Raising children to revere women is the surest foundation for peaceful homes.',
    ],
    sourcesAr: [
      'صحيح مسلم: كتاب الفضائل (حديث ٢٣٢٨).',
      'وحدة لمّ الشمل ومركز الأزهر العالمي للفتوى الإلكترونية: ميثاق الأسرة الآمنة.',
    ],
    sourcesEn: [
      'Sahih Muslim: Book of Virtues (Hadith 2328).',
      'Al-Azhar International Electronic Fatwa Center: Safe Family Charter.',
    ],
    keywords: ['القوامة', 'الميثاق الغليظ', 'البيت الآمن', 'هن لباس لكم', 'رفض العنف', 'safe home qiwamah'],
  },
];
