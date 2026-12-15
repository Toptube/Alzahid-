import type { AppLocale } from '../i18n/languages';
import { FIQH_CONTEMPORARY_FINANCE_CHAPTERS } from './fiqhContemporaryFinanceData';
import { FIQH_MEDICAL_CHAPTERS } from './fiqhMedicalData';

export type FiqhDailyModuleId =
  | 'daily'
  | 'janazah'
  | 'family_muamalat'
  | 'contemporary_finance'
  | 'contemporary_medical';

export interface FiqhQuranEvidence {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  arabicText: string;
  translationEn: string;
}

export interface FiqhHadithEvidence {
  arabicText: string;
  translationEn: string;
  narratorAr: string;
  narratorEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
}

export interface FiqhPracticalStep {
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
}

export interface FiqhReference {
  bookAr: string;
  bookEn: string;
  authorAr: string;
  authorEn: string;
}

export interface FiqhDailyChapter {
  id: string;
  order: number;
  moduleId: FiqhDailyModuleId;
  title: Record<AppLocale, string>;
  subtitleAr: string;
  subtitleEn: string;
  /** Layer 1: Authentic Scriptural Evidence (Quran + Sahih Sunnah verbatim) */
  quranEvidences: FiqhQuranEvidence[];
  hadithEvidence: FiqhHadithEvidence;
  /** Layer 2: Structured Fiqh Ruling & Step-by-Step Guide (Al-Azhar / Four Madhhabs) */
  rulingTitleAr: string;
  rulingTitleEn: string;
  steps: FiqhPracticalStep[];
  madhhabNoteAr: string;
  madhhabNoteEn: string;
  /** Layer 3: Practical Application & Common Mistakes to Avoid */
  editorialSummaryAr: string;
  editorialSummaryEn: string;
  commonMistakesAr: string[];
  commonMistakesEn: string[];
  /** Concise summary across all 9 locales */
  summaryByLocale: Record<AppLocale, string>;
  /** Verified scholarly references */
  references: FiqhReference[];
  /** Optional direct interactive tool link (e.g., zakah / inheritance / hajj) */
  linkedTool?: 'zakah' | 'inheritance' | 'hajj-umrah' | 'traveler';
  /** Studio card quote */
  studioQuoteAr: string;
  studioQuoteEn: string;
  keywords: string[];
}

export interface FiqhUiStrings {
  hubHeading: string;
  hubSubheading: string;
  methodologyTitle: string;
  methodologyDesc: string;
  fatwaDisclaimerTitle: string;
  fatwaDisclaimerDesc: string;
  moduleDailyTitle: string;
  moduleDailyDesc: string;
  moduleJanazahTitle: string;
  moduleJanazahDesc: string;
  moduleFamilyTitle: string;
  moduleFamilyDesc: string;
  moduleFinanceTitle: string;
  moduleFinanceDesc: string;
  moduleMedicalTitle: string;
  moduleMedicalDesc: string;
  moduleFatwasTitle: string;
  moduleFatwasDesc: string;
  moduleSunnahTitle: string;
  moduleSunnahDesc: string;
  moduleToolsTitle: string;
  moduleToolsDesc: string;
  searchPlaceholder: string;
  openSection: string;
  backToHub: string;
  backToList: string;
  homeBtn: string;
  prevChapter: string;
  nextChapter: string;
  layer1Title: string;
  layer1Badge: string;
  layer2Title: string;
  layer2Badge: string;
  layer3Title: string;
  layer3Badge: string;
  madhhabLabel: string;
  mistakesHeading: string;
  referencesHeading: string;
  copyText: string;
  copied: string;
  exportRowLabel: string;
  exportImage: string;
  exportPdf: string;
  openStudio: string;
  jibrilAutoNote: string;
  chaptersWord: string;
  openInMushaf: string;
  openZakahCalc: string;
  openInheritanceCalc: string;
  openHajjGuide: string;
  openTravelerGuide: string;
  noResults: string;
  resetSearch: string;
  lastReadBadge: string;
}

export const FIQH_UI_LOCALES: Record<AppLocale, FiqhUiStrings> = {
  ar: {
    hubHeading: 'الفقه والشريعة وفقه المسلم اليومي',
    hubSubheading:
      'دليل عملي وموثّق لحياة المسلم اليومية من الطهارة والاغتسال والصلاة حتى فقه الجنائز والأسرة والمعاملات، مع الفتاوى المعتمدة وفقه السنّة والحاسبات الشرعية.',
    methodologyTitle: 'منهجية الأمانة الفقهية في موسوعة الزاهد',
    methodologyDesc:
      'نُميّز بوضوح بين (١) الدليل النقلي من القرآن والسنّة الصحيحة، (٢) التفصيل الفقهي العملي وبيان المتفق عليه والخلاف المعتبر بين المذاهب الأربعة بإنصاف وأدب، (٣) الخلاصة العملية والتنبيهات اليومية — على هدي الأزهر الشريف ودار الإفتاء.',
    fatwaDisclaimerTitle: 'تنبيه منهجي مهم',
    fatwaDisclaimerDesc:
      'المادة المعروضة تأسيس فقهي عام وموثّق. وفي الوقائع الشخصية الدقيقة (كالطلاق والمواريث المعقدة والمعاملات الخاصة) يُرجع مباشرة لدار الإفتاء المصرية أو مركز الأزهر العالمي للفتوى.',
    moduleDailyTitle: 'فقه المسلم في يومه وليلته',
    moduleDailyDesc:
      'يوم المسلم من الفجر إلى النوم، الطهارة والوضوء، أحكام الاغتسال الكامل والمجزئ، التيمم، الصلاة وسجود السهو، وسنن الفطرة والآداب.',
    moduleJanazahTitle: 'فقه الجنائز وأحكام الموتى والعزاء',
    moduleJanazahDesc:
      'عيادة المريض وتلقين المحتضر، أحكام تغسيل الميت وتكفينه خطوة بخطوة، صلاة الجنازة بالتكبيرات الأربع، الدفن والتعزية وما ينفع الميت.',
    moduleFamilyTitle: 'فقه الأسرة والمعاملات والعبادات الكبرى',
    moduleFamilyDesc:
      'أحكام الزواج وحقوق الزوجين والنفقة، البيع والشراء الحلال والديون، فقه الزكاة ومصارفها، وأحكام الصيام والاعتكاف وزكاة الفطر.',
    moduleFinanceTitle: 'فقه المعاملات المالية المعاصرة',
    moduleFinanceDesc:
      'أحكام البنوك والشهادات، التقسيط والمرابحة، التجارة الإلكترونية والدروبشيبينغ، البطاقات والمحافظ، الأسهم والكريبتو، الذهب، الشراكات، والتأمين والجمعية وزكاة المال المعاصرة.',
    moduleMedicalTitle: 'الفقه الطبي المعاصر وفقه المريض',
    moduleMedicalDesc:
      'طهارة وصلاة المريض والجبيرة، الصيام والمفطرات الطبية والغسيل الكلوي، التداوي واللقاحات، التبرع بالدم وزراعة الأعضاء، الجراحات التجميلية، الطب النفسي، الحمل والحقن المجهري، وموت الدماغ.',
    moduleFatwasTitle: 'الفتاوى والأحكام الموثّقة (دار الإفتاء والأزهر)',
    moduleFatwasDesc:
      'مكتبة فتاوى معتمدة من دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى ومجمع الفقه الدولي وفقه المغتربين في العبادات والمعاملات والطب والأسرة.',
    moduleSunnahTitle: 'موسوعة فقه السنّة الكاملة واختبار الفقه',
    moduleSunnahDesc:
      'تصفح المجلدات الثلاثة لكتاب «فقه السنّة» للشيخ السيد سابق رحمه الله مع اختبار فقهي تفاعلي لتثبيت الفهم.',
    moduleToolsTitle: 'الحاسبات الشرعية ودليل الحج والمسافر',
    moduleToolsDesc:
      'حاسبة الزكاة الشرعية، حاسبة المواريث، دليل الحج والعمرة خطوة بخطوة، ودليل فقه المسافر والمغترب.',
    searchPlaceholder: 'ابحث في أبواب هذا القسم (الاغتسال، الوضوء، الجنازة، السهو، الزكاة...)...',
    openSection: 'افتح القسم',
    backToHub: 'الرجوع إلى الفقه والشريعة',
    backToList: 'الرجوع إلى قائمة الأبواب',
    homeBtn: 'الرئيسية',
    prevChapter: 'الباب السابق',
    nextChapter: 'الباب التالي',
    layer1Title: 'أولاً: الدليل الشرعي الأصلي (القرآن الكريم والسنّة الصحيحة)',
    layer1Badge: 'نص شرعي أصلي موثّق',
    layer2Title: 'ثانياً: التفصيل الفقهي والخطوات العملية',
    layer2Badge: 'خطوة بخطوة · منهج المذاهب الأربعة',
    layer3Title: 'ثالثاً: خلاصة التطبيق العملي وتنبيهات مهمة',
    layer3Badge: 'تطبيق يومي وتقريب ميسّر',
    madhhabLabel: 'سعة الفقه وأدب الخلاف المعتبر:',
    mistakesHeading: 'تنبيهات شائعة يُستحب الانتباه لها',
    referencesHeading: 'المصادر والمراجع الفقهية المعتمدة',
    copyText: 'نسخ',
    copied: 'تم النسخ',
    exportRowLabel: 'حفظ وتصدير:',
    exportImage: 'كصورة',
    exportPdf: 'PDF',
    openStudio: 'الاستوديو',
    jibrilAutoNote:
      'عند الاستماع: يُقرأ الشرح بالصوت البشري الواضح وتُتلى الآيات القرآنية تلقائياً بصوت الشيخ محمد جبريل ثم يعود الشرح متصلاً.',
    chaptersWord: 'أبواب موثّقة',
    openInMushaf: 'افتح في المصحف الشريف',
    openZakahCalc: 'افتح حاسبة الزكاة الشرعية',
    openInheritanceCalc: 'افتح حاسبة المواريث',
    openHajjGuide: 'افتح دليل الحج والعمرة',
    openTravelerGuide: 'افتح دليل المسافر والمغترب',
    noResults: 'لا توجد أبواب مطابقة لعبارة البحث الحالية.',
    resetSearch: 'عرض كل الأبواب',
    lastReadBadge: 'آخر باب قرأته',
  },
  en: {
    hubHeading: 'Fiqh, Shariah & Daily Muslim Jurisprudence',
    hubSubheading:
      'A practical, verified guide to daily Muslim life—purification, Ghusl, prayer, funerals, family, and halal livelihood—alongside verified Fatwas, Fiqh al-Sunnah, and calculators.',
    methodologyTitle: 'Al-Zahid Jurisprudential Integrity Standard',
    methodologyDesc:
      'Every chapter separates (1) verbatim Quran and Sahih Sunnah evidences, (2) step-by-step jurisprudence noting consensus and respected four-madhhab views fairly, and (3) clear daily application.',
    fatwaDisclaimerTitle: 'Important Scholarly Note',
    fatwaDisclaimerDesc:
      'This library offers verified general jurisprudence. For sensitive personal cases (divorce, complex estates, or private disputes), consult a qualified Mufti or official Fatwa council.',
    moduleDailyTitle: 'Daily Muslim Fiqh (Day & Night)',
    moduleDailyDesc:
      'A Muslim’s daily rhythm from Fajr to sleep, Wudu & purification, complete & sufficient Ghusl, Tayammum, prayer & prostration of forgetfulness, and Fitrah manners.',
    moduleJanazahTitle: 'Funeral Fiqh (Janazah & Condolences)',
    moduleJanazahDesc:
      'Visiting the sick, gentle Talqin, step-by-step washing and shrouding, full four-Takbir Janazah prayer with authentic supplications, burial, and ongoing charity.',
    moduleFamilyTitle: 'Family, Halal Trade & Major Worship',
    moduleFamilyDesc:
      'Marriage rights and mercy, ethical trade and debt documentation, Zakah rules and recipients, and Fasting, I’tikaf & Zakat al-Fitr.',
    moduleFinanceTitle: 'Contemporary Financial Fiqh',
    moduleFinanceDesc:
      'Banking & savings certificates, installments & Murabaha, e-commerce & dropshipping, cards & digital wallets, stocks & crypto, gold, partnerships, insurance, savings circles, and modern Zakah.',
    moduleMedicalTitle: 'Contemporary Medical & Patient Fiqh',
    moduleMedicalDesc:
      'Patient purification & prayer, medical fasting rulings & dialysis, medicines & vaccines, blood & organ donation, reconstructive & cosmetic surgery, psychiatry, pregnancy & IVF, and end-of-life care.',
    moduleFatwasTitle: 'Verified Fatwas (Dar al-Ifta, Al-Azhar & Councils)',
    moduleFatwasDesc:
      'Documented rulings from Dar al-Ifta, Al-Azhar Global Fatwa Center, the International Fiqh Academy, and Muslims Abroad guidance.',
    moduleSunnahTitle: 'Complete Fiqh al-Sunnah & Quiz',
    moduleSunnahDesc:
      'Explore all three volumes of Sheikh Sayyid Sabiq’s classic Fiqh al-Sunnah with an interactive knowledge check.',
    moduleToolsTitle: 'Shariah Calculators, Hajj & Traveler Guides',
    moduleToolsDesc:
      'Zakah calculator, Inheritance calculator, step-by-step Hajj & Umrah guide, and Traveler & Abroad Fiqh guide.',
    searchPlaceholder: 'Search chapters (Ghusl, Wudu, Janazah, Prayer, Zakah...)...',
    openSection: 'Open Section',
    backToHub: 'Back to Fiqh & Shariah',
    backToList: 'Back to Chapters List',
    homeBtn: 'Home',
    prevChapter: 'Previous',
    nextChapter: 'Next',
    layer1Title: 'Layer 1: Primary Scriptural Evidence (Quran & Sahih Sunnah)',
    layer1Badge: 'Verified Primary Text',
    layer2Title: 'Layer 2: Step-by-Step Fiqh & Rulings',
    layer2Badge: 'Practical Guide · Four Madhhabs',
    layer3Title: 'Layer 3: Practical Summary & Key Reminders',
    layer3Badge: 'Everyday Application',
    madhhabLabel: 'Scholarly breadth & respected Madhhab notes:',
    mistakesHeading: 'Common Mistakes to Avoid',
    referencesHeading: 'Verified Scholarly References',
    copyText: 'Copy',
    copied: 'Copied',
    exportRowLabel: 'Export:',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote:
      'When listening: narration plays seamlessly with automatic Quranic recitation by Sheikh Muhammad Jibril.',
    chaptersWord: 'verified chapters',
    openInMushaf: 'Open in Mushaf',
    openZakahCalc: 'Open Zakah Calculator',
    openInheritanceCalc: 'Open Inheritance Calculator',
    openHajjGuide: 'Open Hajj & Umrah Guide',
    openTravelerGuide: 'Open Traveler Guide',
    noResults: 'No chapters match your current search.',
    resetSearch: 'Show All Chapters',
    lastReadBadge: 'Last Read',
  },
  fr: {
    hubHeading: 'Fiqh, Charia et Vie Quotidienne du Musulman',
    hubSubheading:
      'Guide pratique vérifié : purification, Ghusl, prière, funérailles (Janaza), famille, transactions licites, fatwas vérifiées et calculateurs.',
    methodologyTitle: 'Méthodologie jurisprudentielle Al-Zahid',
    methodologyDesc:
      'Chaque chapitre distingue (1) les textes du Coran et de la Sunna authentique, (2) les étapes pratiques selon les écoles juridiques reconnues, et (3) l’application quotidienne.',
    fatwaDisclaimerTitle: 'Rappel scientifique',
    fatwaDisclaimerDesc:
      'Ces contenus exposent le Fiqh général vérifié. Pour les cas personnels délicats, consultez directement un savant qualifié.',
    moduleDailyTitle: 'Fiqh Quotidien (Jour et Nuit)',
    moduleDailyDesc:
      'Rythme du croyant de l’aube au sommeil, ablutions, Ghusl complet et suffisant, Tayammum, prière, prosternation de l’oubli et bienséances.',
    moduleJanazahTitle: 'Fiqh des Funérailles (Janaza)',
    moduleJanazahDesc:
      'Visite du malade, lavage mortuaire et linceul étape par étape, prière funéraire aux 4 Takbirs, enterrement et aumône continue.',
    moduleFamilyTitle: 'Famille, Commerce Licite et Grandes Adorations',
    moduleFamilyDesc:
      'Mariage et droits des époux, commerce honnête, règles de la Zakat, jeûne, I’tikaf et Zakat al-Fitr.',
    moduleFinanceTitle: 'Fiqh des Transactions Financières Contemporaines',
    moduleFinanceDesc:
      'Banques et certificats, paiements échelonnés et Mourabaha, e-commerce, cartes et portefeuilles, actions, or, partenariats, assurances et Zakat moderne.',
    moduleMedicalTitle: 'Fiqh Médical Contemporain et du Malade',
    moduleMedicalDesc:
      'Prière du malade, jeûne et actes médicaux, médicaments et vaccins, don de sang et d’organes, chirurgie réparatrice, psychiatrie, FIV et fin de vie.',
    moduleFatwasTitle: 'Fatwas Vérifiées (Al-Azhar, Dar al-Ifta & Académies)',
    moduleFatwasDesc: 'Avis juridiques vérifiés sur l’adoration, le jeûne et la vie contemporaine.',
    moduleSunnahTitle: 'Encyclopédie Fiqh al-Sunnah & Quiz',
    moduleSunnahDesc: 'Les trois volumes de Fiqh al-Sunnah avec quiz interactif.',
    moduleToolsTitle: 'Calculateurs, Hajj & Guide du Voyageur',
    moduleToolsDesc: 'Calculateurs de Zakat et d’héritage, guide du Hajj et guide du voyageur.',
    searchPlaceholder: 'Rechercher un chapitre...',
    openSection: 'Ouvrir',
    backToHub: 'Retour au Fiqh',
    backToList: 'Retour à la liste',
    homeBtn: 'Accueil',
    prevChapter: 'Précédent',
    nextChapter: 'Suivant',
    layer1Title: '1. Preuves scripturaires (Coran et Sunna authentique)',
    layer1Badge: 'Texte vérifié',
    layer2Title: '2. Étapes pratiques et règles du Fiqh',
    layer2Badge: 'Guide pratique',
    layer3Title: '3. Application quotidienne et points d’attention',
    layer3Badge: 'Pratique quotidienne',
    madhhabLabel: 'Nuances des quatre écoles juridiques :',
    mistakesHeading: 'Erreurs fréquentes à éviter',
    referencesHeading: 'Références reconnues',
    copyText: 'Copier',
    copied: 'Copié',
    exportRowLabel: 'Exporter :',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Lecture audio fluide avec récitation coranique automatique par Cheikh Muhammad Jibril.',
    chaptersWord: 'chapitres vérifiés',
    openInMushaf: 'Ouvrir dans le Moushaf',
    openZakahCalc: 'Ouvrir le calculateur Zakat',
    openInheritanceCalc: 'Ouvrir le calculateur d’héritage',
    openHajjGuide: 'Ouvrir le guide Hajj & Omra',
    openTravelerGuide: 'Ouvrir le guide du voyageur',
    noResults: 'Aucun chapitre trouvé.',
    resetSearch: 'Afficher tout',
    lastReadBadge: 'Dernière lecture',
  },
  es: {
    hubHeading: 'Fiqh, Sharía y Vida Diaria del Musulmán',
    hubSubheading:
      'Guía práctica verificada sobre purificación, Ghusl, oración, funerales (Yanaza), familia, comercio lícito, fatuas y calculadoras.',
    methodologyTitle: 'Metodología jurídica de Al-Zahid',
    methodologyDesc:
      'Cada capítulo separa (1) evidencias del Corán y la Sunna auténtica, (2) pasos prácticos respetando las cuatro escuelas, y (3) aplicación diaria.',
    fatwaDisclaimerTitle: 'Nota académica',
    fatwaDisclaimerDesc:
      'Este contenido es jurisprudencia general verificada. Para asuntos personales complejos, consulte a un erudito cualificado.',
    moduleDailyTitle: 'Fiqh Diario del Musulmán',
    moduleDailyDesc:
      'Jornada desde el Fayr hasta dormir, Wudu, Ghusl completo y suficiente, Tayammum, oración, postración del olvido y modales.',
    moduleJanazahTitle: 'Fiqh de Funerales (Yanaza)',
    moduleJanazahDesc:
      'Visita al enfermo, lavado y amortajamiento paso a paso, oración fúnebre de 4 Takbires, entierro y caridad continua.',
    moduleFamilyTitle: 'Familia, Comercio Lícito y Culto',
    moduleFamilyDesc:
      'Matrimonio y derechos conyugales, comercio honesto, Zakat, ayuno, I’tikaf y Zakat al-Fitr.',
    moduleFinanceTitle: 'Fiqh Financiero Contemporáneo',
    moduleFinanceDesc:
      'Banca y certificados, compras a plazos y Murabaha, comercio electrónico, tarjetas, acciones, oro, sociedades, seguros y Zakat moderno.',
    moduleMedicalTitle: 'Fiqh Médico Contemporáneo y del Enfermo',
    moduleMedicalDesc:
      'Oración del enfermo, ayuno y tratamientos médicos, medicamentos y vacunas, donación de sangre y órganos, cirugía reconstructiva, psiquiatría, FIV y fin de vida.',
    moduleFatwasTitle: 'Fatuas Verificadas (Al-Azhar, Dar al-Ifta y Consejos)',
    moduleFatwasDesc: 'Dictámenes verificados sobre culto, ayuno y vida moderna.',
    moduleSunnahTitle: 'Fiqh al-Sunnah Completo y Cuestionario',
    moduleSunnahDesc: 'Los tres volúmenes de Fiqh al-Sunnah con evaluación interactiva.',
    moduleToolsTitle: 'Calculadoras, Hayy y Guía del Viajero',
    moduleToolsDesc: 'Calculadoras de Zakat y herencia, guía del Hayy y guía del viajero.',
    searchPlaceholder: 'Buscar capítulos...',
    openSection: 'Abrir',
    backToHub: 'Volver a Fiqh',
    backToList: 'Volver a la lista',
    homeBtn: 'Inicio',
    prevChapter: 'Anterior',
    nextChapter: 'Siguiente',
    layer1Title: '1. Evidencia escritural (Corán y Sunna auténtica)',
    layer1Badge: 'Texto verificado',
    layer2Title: '2. Reglas prácticas paso a paso',
    layer2Badge: 'Guía práctica',
    layer3Title: '3. Resumen práctico y recordatorios',
    layer3Badge: 'Uso diario',
    madhhabLabel: 'Escuelas jurídicas reconocidas:',
    mistakesHeading: 'Errores comunes a evitar',
    referencesHeading: 'Referencias verificadas',
    copyText: 'Copiar',
    copied: 'Copiado',
    exportRowLabel: 'Exportar:',
    exportImage: 'Imagen',
    exportPdf: 'PDF',
    openStudio: 'Estudio',
    jibrilAutoNote: 'Audio continuo con recitación coránica automática del Sheij Muhammad Jibril.',
    chaptersWord: 'capítulos verificados',
    openInMushaf: 'Abrir en el Mushaf',
    openZakahCalc: 'Abrir calculadora de Zakat',
    openInheritanceCalc: 'Abrir calculadora de herencia',
    openHajjGuide: 'Abrir guía de Hayy y Umrah',
    openTravelerGuide: 'Abrir guía del viajero',
    noResults: 'Sin resultados.',
    resetSearch: 'Ver todos',
    lastReadBadge: 'Última lectura',
  },
  de: {
    hubHeading: 'Fiqh, Scharia & Alltag des Muslims',
    hubSubheading:
      'Verifizierter Praxisleitfaden für Reinigung, Ghusl, Gebet, Bestattung (Dschanaza), Familie, rechtmäßigen Handel, Fatwas und Rechner.',
    methodologyTitle: 'Methodik der Rechtswissenschaft in Al-Zahid',
    methodologyDesc:
      'Jedes Kapitel trennt klar (1) Koran- und authentische Sunna-Belege, (2) Schritt-für-Schritt-Praxis unter Achtung der vier Rechtsschulen und (3) Alltagshinweise.',
    fatwaDisclaimerTitle: 'Wichtiger Hinweis',
    fatwaDisclaimerDesc:
      'Diese Inhalte bieten allgemeines verifiziertes Fiqh. Bei komplexen Einzelfällen wenden Sie sich bitte an einen qualifizierten Gelehrten.',
    moduleDailyTitle: 'Alltags-Fiqh des Muslims',
    moduleDailyDesc:
      'Tagesablauf von Fadschr bis zum Schlaf, Wudu, vollständiges Ghusl, Tayammum, Gebet, Vergesslichkeitsniederwerfung und Fitra-Regeln.',
    moduleJanazahTitle: 'Bestattungs-Fiqh (Dschanaza)',
    moduleJanazahDesc:
      'Krankenbesuch, Totenwaschung & Leichentuch Schritt für Schritt, Totengebet mit 4 Takbiren, Beerdigung und fortlaufende Spende.',
    moduleFamilyTitle: 'Familie, Rechtmäßiger Handel & Gottesdienst',
    moduleFamilyDesc:
      'Eherecht und Barmherzigkeit, ehrlicher Handel, Zakat, Fasten, I’tikaf und Zakat al-Fitr.',
    moduleFinanceTitle: 'Zeitgenössisches Finanz-Fiqh',
    moduleFinanceDesc:
      'Banken & Zertifikate, Ratenkauf & Murabaha, E-Commerce, Karten & Wallets, Aktien & Krypto, Gold, Partnerschaften, Versicherungen & moderne Zakah.',
    moduleMedicalTitle: 'Zeitgenössisches Medizin- & Kranken-Fiqh',
    moduleMedicalDesc:
      'Gebet des Kranken, Fasten & Behandlungen, Arzneien & Impfstoffe, Blut- & Organspende, rekonstruktive Chirurgie, Psychiatrie, IVF & Lebensende.',
    moduleFatwasTitle: 'Verifizierte Fatwas (Al-Azhar, Dar al-Ifta & Räte)',
    moduleFatwasDesc: 'Belegte Rechtsgutachten zu Gottesdienst, Fasten und Alltagsfragen.',
    moduleSunnahTitle: 'Fiqh al-Sunnah & Wissensquiz',
    moduleSunnahDesc: 'Alle drei Bände von Fiqh al-Sunnah mit interaktivem Quiz.',
    moduleToolsTitle: 'Rechner, Hadsch- & Reiseleitfaden',
    moduleToolsDesc: 'Zakat- und Erbschaftsrechner, Hadsch-Anleitung und Reisenden-Fiqh.',
    searchPlaceholder: 'Kapitel durchsuchen...',
    openSection: 'Öffnen',
    backToHub: 'Zurück zu Fiqh',
    backToList: 'Zurück zur Liste',
    homeBtn: 'Startseite',
    prevChapter: 'Zurück',
    nextChapter: 'Weiter',
    layer1Title: '1. Primäre Belege (Koran & authentische Sunna)',
    layer1Badge: 'Verifizierter Text',
    layer2Title: '2. Schritt-für-Schritt-Anleitung',
    layer2Badge: 'Praxisleitfaden',
    layer3Title: '3. Zusammenfassung & wichtige Hinweise',
    layer3Badge: 'Alltagspraxis',
    madhhabLabel: 'Hinweise zu den vier Rechtsschulen:',
    mistakesHeading: 'Häufige Fehler vermeiden',
    referencesHeading: 'Verifizierte Quellen',
    copyText: 'Kopieren',
    copied: 'Kopiert',
    exportRowLabel: 'Export:',
    exportImage: 'Bild',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Nahtlose Sprachausgabe mit automatischer Koranrezitation von Scheich Muhammad Jibril.',
    chaptersWord: 'verifizierte Kapitel',
    openInMushaf: 'Im Mushaf öffnen',
    openZakahCalc: 'Zakat-Rechner öffnen',
    openInheritanceCalc: 'Erbschaftsrechner öffnen',
    openHajjGuide: 'Hadsch-Leitfaden öffnen',
    openTravelerGuide: 'Reise-Leitfaden öffnen',
    noResults: 'Keine passenden Kapitel gefunden.',
    resetSearch: 'Alle anzeigen',
    lastReadBadge: 'Zuletzt gelesen',
  },
  tr: {
    hubHeading: 'Fıkıh, Şeriat ve Müslümanın Günlük Hayatı',
    hubSubheading:
      'Taharet, gusül, namaz, cenaze fıkhı, aile, helal ticaret, güvenilir fetvalar ve şer’î hesaplayıcılar için kapsamlı rehber.',
    methodologyTitle: 'El-Zahid Fıkıh Yöntemi',
    methodologyDesc:
      'Her bölümde (1) Kur’an ve sahih sünnet delilleri, (2) dört mezhep edebine riayetle adım adım fıkıh uygulaması ve (3) günlük özet ayrılmıştır.',
    fatwaDisclaimerTitle: 'Önemli İlmî Not',
    fatwaDisclaimerDesc:
      'Buradaki içerik genel fıkıh rehberidir. Özel ve karmaşık meselelerde yetkin bir müftüye danışılmalıdır.',
    moduleDailyTitle: 'Müslümanın Günlük Fıkhı',
    moduleDailyDesc:
      'Sabahtan geceye Müslümanın günü, abdest, gusül ahkâmı, teyemmüm, namaz, sehiv secdesi ve fıtrat sünnetleri.',
    moduleJanazahTitle: 'Cenaze Fıkhı ve Taziye Adabı',
    moduleJanazahDesc:
      'Hasta ziyareti, yıkama ve kefenleme, dört tekbirli cenaze namazı, defin ve ölüye fayda veren ameller.',
    moduleFamilyTitle: 'Aile, Helal Kazanç ve Büyük İbadetler',
    moduleFamilyDesc: 'Evlilik hukuku, helal alışveriş, zekât ahkâmı, oruç, itikâf ve fitre.',
    moduleFinanceTitle: 'Güncel Mali Muamelat Fıkhı',
    moduleFinanceDesc: 'Bankalar, taksitli satış ve murâbaha, e-ticaret, kartlar, hisse ve kripto, altın, ortaklık, sigorta ve güncel zekât hükümleri.',
    moduleMedicalTitle: 'Güncel Tıp ve Hasta Fıkhı',
    moduleMedicalDesc: 'Hastanın namazı ve tahareti, oruç ve tıbbi uygulamalar, ilaç ve aşılar, kan ve organ bağışı, estetik cerrahi, psikiyatri, tüp bebek ve yoğun bakım.',
    moduleFatwasTitle: 'Güvenilir Fetvalar (Ezher, Darülifta ve Kurullar)',
    moduleFatwasDesc: 'İbadet, oruç ve güncel meselelerde kaynaklı fetvalar.',
    moduleSunnahTitle: 'Fıkhu’s-Sünne Ansiklopedisi ve Test',
    moduleSunnahDesc: 'Üç ciltlik Fıkhu’s-Sünne ve etkileşimli bilgi testi.',
    moduleToolsTitle: 'Hesaplayıcılar, Hac ve Yolcu Rehberi',
    moduleToolsDesc: 'Zekât ve miras hesaplayıcıları, Hac-Umre ve yolcu fıkhı rehberi.',
    searchPlaceholder: 'Bölümlerde ara...',
    openSection: 'Aç',
    backToHub: 'Fıkıh Ana Sayfası',
    backToList: 'Listeye Dön',
    homeBtn: 'Ana Sayfa',
    prevChapter: 'Önceki',
    nextChapter: 'Sonraki',
    layer1Title: '1. Aslî Deliller (Kur’an ve Sahih Sünnet)',
    layer1Badge: 'Kaynaklı Metin',
    layer2Title: '2. Adım Adım Fıkhî Hükümler',
    layer2Badge: 'Uygulamalı Rehber',
    layer3Title: '3. Günlük Özet ve Uyarılar',
    layer3Badge: 'Pratik Uygulama',
    madhhabLabel: 'Mezhepler arası ilmî genişlik:',
    mistakesHeading: 'Dikkat Edilmesi Gereken Yaygın Hatalar',
    referencesHeading: 'Kaynak Eserler',
    copyText: 'Kopyala',
    copied: 'Kopyalandı',
    exportRowLabel: 'Dışa Aktar:',
    exportImage: 'Görsel',
    exportPdf: 'PDF',
    openStudio: 'Stüdyo',
    jibrilAutoNote: 'Dinleme sırasında ayetler otomatik olarak Şeyh Muhammed Cibril sesiyle okunur.',
    chaptersWord: 'kaynaklı bölüm',
    openInMushaf: 'Mushaf’ta Aç',
    openZakahCalc: 'Zekât Hesaplayıcıyı Aç',
    openInheritanceCalc: 'Miras Hesaplayıcıyı Aç',
    openHajjGuide: 'Hac ve Umre Rehberini Aç',
    openTravelerGuide: 'Yolcu Rehberini Aç',
    noResults: 'Sonuç bulunamadı.',
    resetSearch: 'Tümünü Göster',
    lastReadBadge: 'Son Okunan',
  },
  id: {
    hubHeading: 'Fiqih, Syariah & Panduan Harian Muslim',
    hubSubheading:
      'Panduan praktis terverifikasi: thaharah, mandi wajib (ghusl), shalat, jenazah, keluarga, muamalah halal, fatwa resmi, dan kalkulator.',
    methodologyTitle: 'Metodologi Fiqih Al-Zahid',
    methodologyDesc:
      'Setiap bab memisahkan (1) dalil Al-Qur’an & Sunnah shahih, (2) langkah praktis dengan adab empat mazhab, dan (3) ringkasan harian.',
    fatwaDisclaimerTitle: 'Catatan Ilmiah',
    fatwaDisclaimerDesc:
      'Konten ini adalah panduan fiqih umum. Untuk kasus pribadi yang kompleks, silakan berkonsultasi dengan ulama atau lembaga fatwa.',
    moduleDailyTitle: 'Fiqih Harian Muslim (Siang & Malam)',
    moduleDailyDesc:
      'Keseharian dari Subuh hingga tidur, wudhu, mandi wajib lengkap & sah, tayammum, shalat, sujud sahwi, dan adab fitrah.',
    moduleJanazahTitle: 'Fiqih Jenazah & Takziah',
    moduleJanazahDesc:
      'Menjenguk orang sakit, memandikan & mengafani jenazah, shalat jenazah 4 takbir lengkap, pemakaman, dan sedekah jariyah.',
    moduleFamilyTitle: 'Keluarga, Muamalah Halal & Ibadah Utama',
    moduleFamilyDesc: 'Pernikahan & hak suami-istri, jual beli halal, zakat, puasa, i’tikaf, dan zakat fitrah.',
    moduleFinanceTitle: 'Fikih Muamalah Keuangan Kontemporer',
    moduleFinanceDesc: 'Bank & deposito, kredit & murabahah, e-commerce, kartu & dompet digital, saham & kripto, emas, kemitraan, asuransi, dan zakat modern.',
    moduleMedicalTitle: 'Fikih Medis Kontemporer & Orang Sakit',
    moduleMedicalDesc: 'Shalat orang sakit, puasa & tindakan medis, obat & vaksin, donor darah & organ, bedah rekonstruktif, psikiatri, bayi tabung, dan akhir hayat.',
    moduleFatwasTitle: 'Fatwa Terverifikasi (Al-Azhar, Dar al-Ifta & Lembaga)',
    moduleFatwasDesc: 'Fatwa resmi seputar ibadah, puasa, dan persoalan kontemporer.',
    moduleSunnahTitle: 'Ensiklopedia Fiqih Sunnah & Kuis',
    moduleSunnahDesc: 'Tiga jilid Fiqih Sunnah karya Syaikh Sayyid Sabiq beserta kuis interaktif.',
    moduleToolsTitle: 'Kalkulator Syariah, Haji & Musafir',
    moduleToolsDesc: 'Kalkulator zakat, waris, panduan haji & umrah, serta panduan musafir.',
    searchPlaceholder: 'Cari bab fiqih...',
    openSection: 'Buka',
    backToHub: 'Kembali ke Fiqih',
    backToList: 'Kembali ke Daftar',
    homeBtn: 'Beranda',
    prevChapter: 'Sebelumnya',
    nextChapter: 'Berikutnya',
    layer1Title: '1. Dalil Utama (Al-Qur’an & Sunnah Shahih)',
    layer1Badge: 'Teks Terverifikasi',
    layer2Title: '2. Langkah Praktis & Hukum Fiqih',
    layer2Badge: 'Panduan Praktis',
    layer3Title: '3. Ringkasan Harian & Pengingat',
    layer3Badge: 'Penerapan Harian',
    madhhabLabel: 'Keluasan empat mazhab muktabar:',
    mistakesHeading: 'Kesalahan Umum yang Perlu Dihindari',
    referencesHeading: 'Referensi Utama',
    copyText: 'Salin',
    copied: 'Tersalin',
    exportRowLabel: 'Ekspor:',
    exportImage: 'Gambar',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Saat mendengarkan, ayat Al-Qur’an dilantunkan otomatis oleh Syaikh Muhammad Jibril.',
    chaptersWord: 'bab terverifikasi',
    openInMushaf: 'Buka di Mushaf',
    openZakahCalc: 'Buka Kalkulator Zakat',
    openInheritanceCalc: 'Buka Kalkulator Waris',
    openHajjGuide: 'Buka Panduan Haji',
    openTravelerGuide: 'Buka Panduan Musafir',
    noResults: 'Tidak ada bab yang cocok.',
    resetSearch: 'Tampilkan Semua',
    lastReadBadge: 'Terakhir Dibaca',
  },
  it: {
    hubHeading: 'Fiqh, Sharia e Vita Quotidiana del Musulmano',
    hubSubheading:
      'Guida pratica verificata su purificazione, Ghusl, preghiera, funerali (Janaza), famiglia, commercio lecito, fatwa e calcolatori.',
    methodologyTitle: 'Metodologia giuridica di Al-Zahid',
    methodologyDesc:
      'Ogni capitolo separa (1) fonti coraniche e Sunna autentica, (2) guida pratica rispettando le quattro scuole giuridiche e (3) sintesi quotidiana.',
    fatwaDisclaimerTitle: 'Nota accademica',
    fatwaDisclaimerDesc:
      'Questo spazio offre giurisprudenza generale verificata. Per casi personali complessi rivolgersi a uno studioso qualificato.',
    moduleDailyTitle: 'Fiqh Quotidiano del Musulmano',
    moduleDailyDesc:
      'Ritmo giornaliero dall’alba al riposo, Wudu, Ghusl completo e sufficiente, Tayammum, preghiera e buone maniere.',
    moduleJanazahTitle: 'Fiqh dei Funerali (Janaza)',
    moduleJanazahDesc:
      'Visita al malato, lavaggio rituale e sudario, preghiera funebre con 4 Takbir, sepoltura e carità continua.',
    moduleFamilyTitle: 'Famiglia, Commercio Lecito e Culto',
    moduleFamilyDesc: 'Matrimonio e diritti coniugali, commercio onesto, Zakat, digiuno e I’tikaf.',
    moduleFinanceTitle: 'Fiqh Finanziario Contemporaneo',
    moduleFinanceDesc: 'Banche e certificati, rate e Murabaha, e-commerce, carte e wallet, azioni, oro, società, assicurazioni e Zakat moderna.',
    moduleMedicalTitle: 'Fiqh Medico Contemporaneo e del Malato',
    moduleMedicalDesc: 'Preghiera del malato, digiuno e cure mediche, farmaci e vaccini, donazione di sangue e organi, chirurgia ricostruttiva, psichiatria, PMA e fine vita.',
    moduleFatwasTitle: 'Fatwa Verificate (Al-Azhar, Dar al-Ifta e Consigli)',
    moduleFatwasDesc: 'Pareri verificati su culto, digiuno e vita contemporanea.',
    moduleSunnahTitle: 'Fiqh al-Sunnah Completo e Quiz',
    moduleSunnahDesc: 'I tre volumi di Fiqh al-Sunnah con quiz interattivo.',
    moduleToolsTitle: 'Calcolatori, Hajj e Guida del Viaggiatore',
    moduleToolsDesc: 'Calcolatori di Zakat ed eredità, guida Hajj e Umrah e guida del viaggiatore.',
    searchPlaceholder: 'Cerca capitoli...',
    openSection: 'Apri',
    backToHub: 'Torna al Fiqh',
    backToList: 'Torna all’elenco',
    homeBtn: 'Home',
    prevChapter: 'Precedente',
    nextChapter: 'Successivo',
    layer1Title: '1. Fonti primarie (Corano e Sunna autentica)',
    layer1Badge: 'Testo verificato',
    layer2Title: '2. Guida pratica passo dopo passo',
    layer2Badge: 'Guida pratica',
    layer3Title: '3. Sintesi quotidiana e promemoria',
    layer3Badge: 'Vita quotidiana',
    madhhabLabel: 'Armonia delle quattro scuole giuridiche:',
    mistakesHeading: 'Errori comuni da evitare',
    referencesHeading: 'Riferimenti verificati',
    copyText: 'Copia',
    copied: 'Copiato',
    exportRowLabel: 'Esporta:',
    exportImage: 'Immagine',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Narrazione fluida con recitazione coranica automatica dello Sceicco Muhammad Jibril.',
    chaptersWord: 'capitoli verificati',
    openInMushaf: 'Apri nel Mushaf',
    openZakahCalc: 'Apri calcolatore Zakat',
    openInheritanceCalc: 'Apri calcolatore eredità',
    openHajjGuide: 'Apri guida Hajj',
    openTravelerGuide: 'Apri guida viaggiatore',
    noResults: 'Nessun risultato trovato.',
    resetSearch: 'Mostra tutto',
    lastReadBadge: 'Ultima lettura',
  },
  nl: {
    hubHeading: 'Fiqh, Sharia & Dagelijks Leven van de Moslim',
    hubSubheading:
      'Praktische geverifieerde gids voor reiniging, Ghusl, gebed, begrafenis (Djanazah), gezin, eerlijke handel, fatwa’s en rekenhulpen.',
    methodologyTitle: 'Al-Zahid Jurisprudentie-standaard',
    methodologyDesc:
      'Elk hoofdstuk scheidt (1) Koran en authentieke Soenna, (2) stap-voor-stap praktijk volgens de vier rechtsscholen en (3) dagelijkse toepassing.',
    fatwaDisclaimerTitle: 'Belangrijke opmerking',
    fatwaDisclaimerDesc:
      'Dit overzicht biedt algemene geverifieerde Fiqh. Raadpleeg voor complexe persoonlijke kwesties een bevoegde geleerde.',
    moduleDailyTitle: 'Dagelijkse Fiqh van de Moslim',
    moduleDailyDesc:
      'Dagritme van Fadjr tot slaap, Woedoe, volledige en geldige Ghusl, Tayammum, gebed, vergeetachtigheidsknieling en Fitrah-etiquette.',
    moduleJanazahTitle: 'Begrafenis-Fiqh (Djanazah)',
    moduleJanazahDesc:
      'Ziekenbezoek, rituele wassing en lijkwade stap voor stap, Djanazah-gebed met 4 Takbiers, begrafenis en doorlopende liefdadigheid.',
    moduleFamilyTitle: 'Gezin, Eerlijke Handel & Hoofdaanbidding',
    moduleFamilyDesc: 'Huwelijk en rechten, eerlijke handel, Zakaat, vasten, I’tikaf en Zakaat al-Fitr.',
    moduleFinanceTitle: 'Hedendaagse Financiële Fiqh',
    moduleFinanceDesc: 'Banken & certificaten, afbetaling & Murabaha, e-commerce, kaarten, aandelen, goud, partnerschappen, verzekeringen en moderne Zakaat.',
    moduleMedicalTitle: 'Hedendaagse Medische & Patiënten-Fiqh',
    moduleMedicalDesc: 'Gebed van de zieke, vasten & medische zorg, medicijnen & vaccins, bloed- & orgaandonatie, reconstructieve chirurgie, psychiatrie, IVF en levenseinde.',
    moduleFatwasTitle: 'Geverifieerde Fatwa’s (Al-Azhar, Dar al-Ifta & Raden)',
    moduleFatwasDesc: 'Bevestigde uitspraken over aanbidding, vasten en moderne vraagstukken.',
    moduleSunnahTitle: 'Fiqh al-Sunnah Encyclopedie & Quiz',
    moduleSunnahDesc: 'Alle drie de delen van Fiqh al-Sunnah met interactieve quiz.',
    moduleToolsTitle: 'Rekenhulpen, Hadj & Reizigersgids',
    moduleToolsDesc: 'Zakaat- en erfenisrekenhulp, Hadj-gids en reizigers-Fiqh.',
    searchPlaceholder: 'Zoek hoofdstukken...',
    openSection: 'Openen',
    backToHub: 'Terug naar Fiqh',
    backToList: 'Terug naar lijst',
    homeBtn: 'Start',
    prevChapter: 'Vorige',
    nextChapter: 'Volgende',
    layer1Title: '1. Primaire bewijzen (Koran & authentieke Soenna)',
    layer1Badge: 'Geverifieerde tekst',
    layer2Title: '2. Praktische stappen & Fiqh-regels',
    layer2Badge: 'Praktijkgids',
    layer3Title: '3. Dagelijkse samenvatting & aandachtspunten',
    layer3Badge: 'Dagelijkse praktijk',
    madhhabLabel: 'Ruimte van de vier rechtsscholen:',
    mistakesHeading: 'Veelvoorkomende fouten om te vermijden',
    referencesHeading: 'Geverifieerde bronnen',
    copyText: 'Kopiëren',
    copied: 'Gekopieerd',
    exportRowLabel: 'Exporteren:',
    exportImage: 'Afbeelding',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    jibrilAutoNote: 'Vloeiende audio met automatische Koranrecitatie door Sjeik Muhammad Jibril.',
    chaptersWord: 'geverifieerde hoofdstukken',
    openInMushaf: 'Openen in Mushaf',
    openZakahCalc: 'Open Zakaat-calculator',
    openInheritanceCalc: 'Open Erfenis-calculator',
    openHajjGuide: 'Open Hadj-gids',
    openTravelerGuide: 'Open Reizigersgids',
    noResults: 'Geen hoofdstukken gevonden.',
    resetSearch: 'Toon alles',
    lastReadBadge: 'Laatst gelezen',
  },
};

export const FIQH_DAILY_CHAPTERS: FiqhDailyChapter[] = [
  // =========================================================================
  // MODULE 1: DAILY MUSLIM FIQH (DAY & NIGHT)
  // =========================================================================
  {
    id: 'fiqh-daily-schedule',
    order: 1,
    moduleId: 'daily',
    title: {
      ar: 'يوم المسلم وليلتُه من الفجر إلى النوم',
      en: 'A Muslim’s Day & Night: From Fajr to Sleep',
      fr: 'La journée et la nuit du musulman : de l’aube au sommeil',
      es: 'El día y la noche del musulmán: del Fayr al descanso',
      de: 'Tag und Nacht eines Muslims: Vom Fadschr bis zum Schlaf',
      tr: 'Müslümanın Günü ve Gecesi: Sabahtan Uykuya',
      id: 'Siang dan Malam Seorang Muslim: Dari Subuh Hingga Tidur',
      it: 'Il giorno e la notte del musulmano: dal Fajr al sonno',
      nl: 'De dag en nacht van een moslim: van Fadjr tot slaap',
    },
    subtitleAr: 'كيف يجمع المسلم بين العقيدة والعبادة والسعي للرزق وبرّ الأهل في نظام يومي مطمئن على هدي النبوة.',
    subtitleEn: 'Uniting faith, worship, honest work, and family care into a serene daily Prophetic rhythm.',
    quranEvidences: [
      {
        surah: 51,
        ayah: 56,
        surahNameAr: 'سورة الذاريات',
        surahNameEn: 'Surah Adh-Dhariyat',
        arabicText: 'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ',
        translationEn: 'And I did not create the jinn and mankind except to worship Me.',
      },
      {
        surah: 62,
        ayah: 10,
        surahNameAr: 'سورة الجمعة',
        surahNameEn: 'Surah Al-Jumu’ah',
        arabicText:
          'فَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ وَاذْكُرُوا اللَّهَ كَثِيرًا لَّعَلَّكُمْ تُفْلِحُونَ',
        translationEn:
          'And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah, and remember Allah often that you may succeed.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'كان النبيُّ صلى الله عليه وسلم إذا أوى إلى فراشه قال: «باسمك اللهم أموت وأحيا»، وإذا قام قال: «الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور».',
      translationEn:
        'Whenever the Prophet ﷺ went to bed he would say, “In Your Name, O Allah, I die and I live,” and upon waking he would say, “All praise is for Allah who gave us life after causing us to die, and unto Him is the resurrection.”',
      narratorAr: 'عن حذيفة بن اليمان رضي الله عنه',
      narratorEn: 'Narrated by Hudhayfah ibn al-Yaman (may Allah be pleased with him)',
      sourceAr: 'صحيح البخاري (رقم ٦٣١٢)',
      sourceEn: 'Sahih al-Bukhari (#6312)',
      gradeAr: 'صحيح متفق عليه',
      gradeEn: 'Authentic (Sahih)',
    },
    rulingTitleAr: 'خريطة يوم المسلم على هدي النبي ﷺ خطوة بخطوة',
    rulingTitleEn: 'A Prophetic Blueprint for the Muslim’s Daily Schedule',
    steps: [
      {
        titleAr: '١. الاستيقاظ وصلاة الفجر وأذكار الصباح',
        titleEn: '1. Waking with Gratitude, Fajr & Morning Adhkar',
        detailAr:
          'يبدأ المسلم يومه بحمد الله على تجدّد الحياة، ثم يتوضأ ويؤدي ركعتي سنة الفجر وفريضة الفجر في وقتها، ويقرأ أذكار الصباح ولو سطوراً يسيرة من القرآن الكريم ليُفتح له اليوم ببركة وسكينة.',
        detailEn:
          'Begin by praising Allah upon waking, perform Wudu, pray the two Sunnah units and Fajr on time, recite Morning Adhkar, and read even a short portion of the Quran.',
      },
      {
        titleAr: '٢. السعي للرزق الحلال وإتقان العمل بنية العبادة',
        titleEn: '2. Honest Work & Excellence as Worship',
        detailAr:
          'يخرج إلى عمله أو دراسته بنية عمارة الأرض وكفاية أهله والاستغناء عن الناس؛ فإن العادات المباحة كالعمل والرياضة والنوم تنقلب بالنية الصالحة إلى عبادات مأجور عليها.',
        detailEn:
          'Head to work or study intending lawful provision and service to others; ordinary lawful habits transform into rewarded worship through sincere intention.',
      },
      {
        titleAr: '٣. المحافظة على الصلوات في أوقاتها والسكينة وسط اليوم',
        titleEn: '3. Anchoring the Day Around the Five Prayers',
        detailAr:
          'يجعل الظهر والعصر والمغرب والعشاء محطاتِ راحةٍ للقلب تفصل بين زحام الدنيا؛ يحافظ فيها على الخشوع والطمأنينة، ويغتنم ركعتي الضحى حين يتيسر.',
        detailEn:
          'Treat Dhuhr, Asr, Maghrib, and Isha as serene pauses amid worldly bustle, guarding calm composure and praying Duha when able.',
      },
      {
        titleAr: '٤. برّ الوالدين والرفق بالأهل والناس',
        titleEn: '4. Honoring Parents & Kindness at Home',
        detailAr:
          'يعطي أهله وأولاده حقّهم من البشاشة وحسن الاستماع والإنفاق بالمعروف، ويحفظ لسانه عن الغيبة والجدال العقيم، ويتصدق ولو بابتسامة أو كلمة طيبة.',
        detailEn:
          'Give family warmth, listening, and fair care; guard speech from backbiting; and offer daily charity through kindness and helpfulness.',
      },
      {
        titleAr: '٥. ختام الليل بالوتر وأذكار النوم ومحاسبة هادئة',
        titleEn: '5. Closing the Night with Witr, Adhkar & Gentle Reflection',
        detailAr:
          'يتوضأ قبل النوم ويصلي الوتر ولو ركعة واحدة، ويقرأ آية الكرسي والمعوذات، ويستغفر لذنبه ويعفو عمّن أساء إليه ليبيت سليم الصدر.',
        detailEn:
          'Perform Wudu before bed, pray Witr (even one unit), recite Ayat al-Kursi and the last three Surahs, seek forgiveness, and sleep with a clean, forgiving heart.',
      },
    ],
    madhhabNoteAr:
      'اتفق أئمة المذاهب الأربعة على أن التوازن بين حق الله وحق النفس والأهل هو روح الشريعة، لقوله ﷺ لسلمان وأبي الدرداء: «إن لربك عليك حقاً ولنفسك عليك حقاً ولأهلك عليك حقاً فأعطِ كل ذي حقٍّ حقّه» (البخاري ١٩٦٨).',
    madhhabNoteEn:
      'All four schools affirm that balance between Allah’s rights, personal well-being, and family duties is the heart of Shariah (Sahih al-Bukhari #1968).',
    editorialSummaryAr:
      'الدين ليس عزلة عن الحياة، بل نظام راقٍ يجعل الفجر بداية البركة، والعمل أمانة، والبيت مودة، والنوم راحة بنية صالحة.',
    editorialSummaryEn:
      'Islam is not isolation from life; it is a balanced rhythm making dawn a blessing, work a trust, home a sanctuary, and rest a renewal.',
    commonMistakesAr: [
      'الظن بأن العبادة تقتصر على المسجد وإغفال أجر الإتقان في العمل والرفق بالأسرة.',
      'السهر الطويل الذي يضيّع صلاة الفجر عن وقتها بغير عذر.',
      'إثقال النفس بجدول شاق غير مستمر، وأحب الأعمال إلى الله أدومها وإن قلّ.',
    ],
    commonMistakesEn: [
      'Assuming worship is limited to the mosque while overlooking excellence at work and family care.',
      'Staying up needlessly late in a way that causes missing Fajr prayer.',
      'Overburdening oneself with unsustainable routines instead of steady, lasting habits.',
    ],
    summaryByLocale: {
      ar: 'برنامج يوم المسلم وليلتِه من الفجر إلى النوم بين العبادة والعمل والأسرة.',
      en: 'A balanced Prophetic daily schedule uniting prayer, honest work, and family warmth.',
      fr: 'Le rythme quotidien du musulman unissant prière, travail honnête et sérénité.',
      es: 'Horario diario del musulmán uniendo adoración, trabajo honesto y familia.',
      de: 'Der ausgewogene Tagesablauf eines Muslims zwischen Gebet, Arbeit und Familie.',
      tr: 'İbadet, helal kazanç ve aile dengesi içinde Müslümanın günlük hayatı.',
      id: 'Ritme harian Muslim yang seimbang antara ibadah, bekerja, dan keluarga.',
      it: 'Il ritmo quotidiano del musulmano tra preghiera, lavoro onesto e famiglia.',
      nl: 'Het dagritme van een moslim tussen gebed, eerlijk werk en gezin.',
    },
    references: [
      {
        bookAr: 'فقه السنّة (المجلد الأول)',
        bookEn: 'Fiqh al-Sunnah (Vol. 1)',
        authorAr: 'الشيخ السيد سابق رحمه الله',
        authorEn: 'Sheikh Sayyid Sabiq',
      },
      {
        bookAr: 'الأذكار والآداب النبوية',
        bookEn: 'Al-Adhkar (Prophetic Remembrances & Etiquette)',
        authorAr: 'الإمام يحيى بن شرف النووي',
        authorEn: 'Imam al-Nawawi',
      },
    ],
    studioQuoteAr: '«إن لربك عليك حقاً، ولنفسك عليك حقاً، ولأهلك عليك حقاً، فأعطِ كل ذي حقٍّ حقّه» — صحيح البخاري',
    studioQuoteEn: '“Your Lord has a right over you, your soul has a right over you, and your family has a right over you; give each its due right.” — Sahih al-Bukhari',
    keywords: ['يوم المسلم', 'حياة المسلم اليومية', 'برنامج اليوم', 'الاستيقاظ', 'النوم', 'العمل عبادة', 'daily muslim'],
  },

  {
    id: 'fiqh-wudu-taharah',
    order: 2,
    moduleId: 'daily',
    title: {
      ar: 'أحكام الطهارة والوضوء والمسح على الخفّين والجبيرة',
      en: 'Purification, Wudu & Wiping Over Socks or Casts',
      fr: 'Purification, ablutions (Wudu) et essuyage sur les chaussettes',
      es: 'Purificación, Wudu y pasar la mano sobre calcetines o vendajes',
      de: 'Reinheit, Wudu & Streichen über Socken und Verbände',
      tr: 'Taharet, Abdest ve Mest ile Sargı Üzerine Mesh',
      id: 'Thaharah, Wudhu & Mengusap Khuf serta Perban',
      it: 'Purificazione, Wudu e passaggio su calze e fasciature',
      nl: 'Reiniging, Woedoe en vegen over sokken en verband',
    },
    subtitleAr: 'فروض الوضوء الستة وسننه ونواقضه وأحكام المسح على الخفّين والجوربين والجبيرة بوضوح تام.',
    subtitleEn: 'The obligatory pillars, Sunnah steps, nullifiers of Wudu, and rules for wiping over socks and medical casts.',
    quranEvidences: [
      {
        surah: 5,
        ayah: 6,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ',
        translationEn:
          'O you who have believed, when you rise to perform prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله صلى الله عليه وسلم: «إذا توضأ العبد المسلم — أو المؤمن — فغسل وجهه خرج من وجهه كل خطيئة نظر إليها بعينيه مع الماء أو مع آخر قطر الماء... حتى يخرج نقياً من الذنوب».',
      translationEn:
        'When a Muslim servant performs Wudu and washes his face, every sin he looked at with his eyes washes away with the water until he emerges pure from sins.',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم (رقم ٢٤٤)',
      sourceEn: 'Sahih Muslim (#244)',
      gradeAr: 'صحيح',
      gradeEn: 'Authentic (Sahih)',
    },
    rulingTitleAr: 'صفة الوضوء الكامل وأحكام المسح خطوة بخطوة',
    rulingTitleEn: 'Complete Step-by-Step Wudu & Wiping Rules',
    steps: [
      {
        titleAr: '١. النية والتسمية وغسل الكفّين والمضمضة والاستنشاق',
        titleEn: '1. Intention, Bismillah, Hands, Mouth & Nose',
        detailAr:
          'تنوي الوضوء بقلبك (دون حاجة للتلفظ) وتقول «بسم الله»، وتغسل كفّيك ثلاثاً، ثم تتمضمض وتستنشق ثلاثاً وتستنثر بيدك اليسرى.',
        detailEn:
          'Make the intention in your heart, say Bismillah, wash both hands three times, rinse the mouth and nose three times.',
      },
      {
        titleAr: '٢. فروض الوضوء الأربعة في الآية الكريمة',
        titleEn: '2. The Four Quranic Obligatory Washings',
        detailAr:
          '(أ) غسل الوجه كاملاً من منبت شعر الرأس إلى أسفل الذقن ومن الأذن إلى الأذن، (ب) غسل اليدين مع المرفقين، (ج) مسح الرأس (ومعه الأذنان)، (د) غسل الرجلين مع الكعبين وتخليل الأصابع. وتكفي الغسلة الواحدة المستوعبة فرضاً، والثلاث سنّة دون إسراف.',
        detailEn:
          'Wash the entire face, wash both arms including the elbows, wipe over the head (and ears), and wash both feet including the ankles. One thorough wash fulfills the obligation; three is Sunnah without wasting water.',
      },
      {
        titleAr: '٣. نواقض الوضوء المجمع عليها والمعتبرة',
        titleEn: '3. Nullifiers of Wudu',
        detailAr:
          'ينتقض الوضوء بالخارج من السبيلين (بول أو غائط أو ريح)، والنوم العميق المستغرق الذي يزول معه الإحساس، وزوال العقل بإغماء أو نحوه. أما مجرد الشك بعد التيقّن من الطهارة فلا ينقض الوضوء؛ لأن اليقين لا يزول بالشك.',
        detailEn:
          'Wudu is nullified by anything exiting the private passages, deep sleep where awareness is lost, or unconsciousness. Mere doubt does not break a certain state of Wudu.',
      },
      {
        titleAr: '٤. المسح على الخفّين والجوربين (الشراب السميك) والجبيرة',
        titleEn: '4. Wiping Over Socks & Medical Casts',
        detailAr:
          'يجوز المسح على الخفّ أو الجورب السميك الساتر للكعبين إذا لبستهما على طهارة كاملة؛ ويمسح المقيم يوماً وليلة (٢٤ ساعة) والمسافر ثلاثة أيام بلياليها (٧٢ ساعة) تبدأ من أول مسح بعد الحدث، ويمسح ظاهر القدم مرة واحدة باليد المبللة. أما الجبيرة واللاصق الطبي فيُمسح عليها كلها حتى الشفاء ولو لُبست على غير طهارة.',
        detailEn:
          'One may wipe over thick socks covering the ankles if worn in a state of Wudu: 24 hours for a resident and 72 hours for a traveler from the first wipe after breaking Wudu. Medical casts and bandages are wiped gently until healed.',
      },
    ],
    madhhabNoteAr:
      'الترتيب والموالاة فرضان عند الشافعية والحنابلة وسنتان مؤكدتان عند الحنفية، ومقدار مسح الرأس يكفي فيه بعضه عند الشافعية والحنفية واستيعابه أفضل خروجاً من الخلاف. وفي لمس المرأة خلاف مشهور؛ فالحنفية لا يرون نقضه مطلقاً، والمالكية والحنابلة يقيّدونه بالشهوة، والشافعية يرون نقضه لغير المحرم.',
    madhhabNoteEn:
      'Schools differ gracefully on details such as wiping part vs. all of the head and whether touching one’s spouse breaks Wudu; following the complete Prophetic way avoids all doubt.',
    editorialSummaryAr:
      'الطهارة والوضوء يسر ورحمة وطمأنينة؛ فغسلة واحدة مستوعبة تجزئ عند العجلة أو قلة الماء، واليقين لا يزول بالوسواس.',
    editorialSummaryEn:
      'Wudu is ease and serenity; one thorough wash suffices when needed, and certainty is never undone by passing doubts.',
    commonMistakesAr: [
      'الإسراف الشديد في صبّ الماء، وقد نهى النبي ﷺ عنه ولو على نهر جارٍ.',
      'ترك جزء من الكعبين أو المرفقين جافاً دون وصول الماء إليه.',
      'مسح باطن الجورب أو أسفله؛ والسنة مسح أعلاه (ظاهر القدم) فقط.',
    ],
    commonMistakesEn: [
      'Excessive waste of water during Wudu.',
      'Leaving dry spots on the heels or elbows.',
      'Wiping the bottom of socks instead of the top surface.',
    ],
    summaryByLocale: {
      ar: 'فروض الوضوء وسننه ونواقضه وأحكام المسح على الخفّين والجورب والجبيرة.',
      en: 'Pillars, Sunnahs, nullifiers of Wudu, and rules for wiping over socks and casts.',
      fr: 'Règles complètes des ablutions et de l’essuyage sur les chaussettes.',
      es: 'Pilares del Wudu, anuladores y reglas sobre calcetines y vendajes.',
      de: 'Säulen des Wudu und Regeln zum Streichen über Socken und Verbände.',
      tr: 'Abdestin farzları, bozan durumlar ve mest üzerine mesh hükümleri.',
      id: 'Rukun wudhu, pembatal, dan hukum mengusap khuf serta perban.',
      it: 'Pilastri del Wudu e regole per calze e fasciature.',
      nl: 'Zuilen van Woedoe en regels voor sokken en verband.',
    },
    references: [
      {
        bookAr: 'المجموع شرح المهذب',
        bookEn: 'Al-Majmu’ Sharh al-Muhadhdhab',
        authorAr: 'الإمام النووي',
        authorEn: 'Imam al-Nawawi',
      },
      {
        bookAr: 'فتاوى دار الإفتاء المصرية — باب الطهارة',
        bookEn: 'Dar al-Ifta al-Misriyyah Fatwas (Purification)',
        authorAr: 'دار الإفتاء المصرية',
        authorEn: 'Dar al-Ifta al-Misriyyah',
      },
    ],
    studioQuoteAr: '«الطُّهُورُ شَطْرُ الإِيمَانِ» — صحيح مسلم',
    studioQuoteEn: '“Purity is half of faith.” — Sahih Muslim',
    keywords: ['الوضوء', 'الطهارة', 'فروض الوضوء', 'نواقض الوضوء', 'المسح على الخفين', 'الشراب', 'الجبيرة', 'wudu'],
  },

  {
    id: 'fiqh-ghusl-complete',
    order: 3,
    moduleId: 'daily',
    title: {
      ar: 'أحكام الاغتسال (الغُسل الكامل والمجزئ وموجباته)',
      en: 'Complete Rules of Ghusl (Ritual Bath) for Men & Women',
      fr: 'Les règles du Ghusl (grandes ablutions) pour hommes et femmes',
      es: 'Reglas completas del Ghusl (baño ritual) para hombres y mujeres',
      de: 'Regeln des Ghusl (rituelle Ganzkörperwaschung)',
      tr: 'Gusül Abdesti: Farzları, Sünnetleri ve Gerektiren Durumlar',
      id: 'Hukum Mandi Wajib (Ghusl) Lengkap & Sah untuk Pria dan Wanita',
      it: 'Regole complete del Ghusl (lavaggio rituale)',
      nl: 'Volledige regels van Ghusl (rituele wassing)',
    },
    subtitleAr: 'شرح واضح ومؤدّب لموجبات الغسل والفرق بين الغسل المجزئ والغسل المسنون الكامل وأحكام شعر المرأة والأغسال المستحبة.',
    subtitleEn: 'Clear, dignified guidance on what requires Ghusl, sufficient vs. complete Sunnah steps, hair rules for women, and recommended baths.',
    quranEvidences: [
      {
        surah: 5,
        ayah: 6,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText: 'وَإِن كُنتُمْ جُنُبًا فَاطَّهَّرُوا',
        translationEn: 'And if you are in a state of major ritual impurity, then purify yourselves.',
      },
      {
        surah: 2,
        ayah: 222,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ',
        translationEn: 'Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قالت السيدة عائشة رضي الله عنها: «كان رسول الله صلى الله عليه وسلم إذا اغتسل من الجنابة يبدأ فيغسل يديه، ثم يُفرغ بيمينه على شماله فيغسل فرجه، ثم يتوضأ وضوءه للصلاة، ثم يأخذ الماء فيُدخل أصابعه في أصول الشعر... ثم أفاض على سائر جسده، ثم غسل رجليه».',
      translationEn:
        'Aisha (may Allah be pleased with her) said: When the Messenger of Allah ﷺ bathed from Janabah, he washed his hands, washed his private parts with his left hand, performed Wudu as for prayer, worked water into the roots of his hair, poured water over his entire body, and washed his feet.',
      narratorAr: 'عن السيدة عائشة رضي الله عنها',
      narratorEn: 'Narrated by Lady Aisha (may Allah be pleased with her)',
      sourceAr: 'متفق عليه: صحيح البخاري (٢٤٨) وصحيح مسلم (٣١٦)',
      sourceEn: 'Agreed Upon: Sahih al-Bukhari (#248) & Sahih Muslim (#316)',
      gradeAr: 'متفق عليه (أعلى درجات الصحة)',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    rulingTitleAr: 'موجبات الاغتسال وصفتُه الكاملة والمجزئة خطوة بخطوة',
    rulingTitleEn: 'Causes of Ghusl and Step-by-Step Performance',
    steps: [
      {
        titleAr: '١. موجبات الاغتسال الواجب',
        titleEn: '1. What Makes Ghusl Obligatory',
        detailAr:
          'يجب الاغتسال في حالات محدّدة: (أ) الجنابة (بالعلاقة الزوجية أو خروج المني بدفق ولذة في يقظة أو احتلام)، (ب) انقطاع دم الحيض أو النفاس للمرأة، (ج) تغسيل المسلم عند وفاته (وهو فرض كفاية على الأحياء)، (د) عند الدخول في الإسلام على الراجح استحباباً أو وجوباً.',
        detailEn:
          'Ghusl is required after Janabah (marital intimacy or seminal discharge while awake or in a dream), upon the ending of menstruation or postpartum bleeding, for washing the deceased (communal duty), and upon embracing Islam.',
      },
      {
        titleAr: '٢. الغُسل المُجزئ (الحد الأدنى الصحيح الذي ترتفع به الجنابة)',
        titleEn: '2. Sufficient Ghusl (Minimum Valid Form)',
        detailAr:
          'يكفي لصحة الغسل ورفع الحدث الأكبر أمران: (١) النية بالقلب لرفع الحدث، (٢) تعميم سائر البدن بالماء الطهور (الشعر والبشرة) مع المضمضة والاستنشاق — فلو وقف المسلم تحت «الدُّش» بنية الغسل وأوصل الماء إلى كل جسده وتمضمض واستنشق فقد صحّ غسله وأجزأه عن الوضوء أيضاً ما لم يطرأ ناقض.',
        detailEn:
          'The minimum valid Ghusl requires (1) intention in the heart and (2) thoroughly wetting the entire body including mouth and nose. Standing under a shower with intention and rinsing mouth, nose, and whole body is fully valid and suffices for prayer.',
      },
      {
        titleAr: '٣. الغُسل الكامل المسنون (على صفة النبي ﷺ خطوة بخطوة)',
        titleEn: '3. Complete Sunnah Ghusl (Step by Step)',
        detailAr:
          '(١) النية بالقلب والتسمية، (٢) غسل الكفين ثلاثاً، (٣) غسل موضع الأذى والنجاسة، (٤) الوضوء كاملاً كوضوء الصلاة، (٥) إفاضة الماء على الرأس ثلاث مرات مع تخليل أصول الشعر بالماء، (٦) إفاضة الماء على سائر الجسد بدءاً بالشق الأيمن ثم الأيسر مع التأكد من وصول الماء للثنايا وتحت الإبطين والسرة.',
        detailEn:
          '(1) Intention and Bismillah, (2) wash hands 3 times, (3) wash private area, (4) perform complete Wudu, (5) pour water over the head 3 times ensuring roots are wet, (6) wash the entire right side then left side thoroughly.',
      },
      {
        titleAr: '٤. حكم ضفائر شعر المرأة في الغُسل',
        titleEn: '4. Braided Hair for Women During Ghusl',
        detailAr:
          'لا يجب على المرأة نقض ضفائر شعرها في غسل الجنابة ما دام الماء يصل إلى أصول الشعر وفروة الرأس، لحديث أم سلمة رضي الله عنها في صحيح مسلم (٣٣٠): «إنما يكفيك أن تحثي على رأسك ثلاث حثيات ثم تفيضين عليك الماء فتطهرين». ويُستحب فك الضفائر في غسل الحيض لزيادة النظافة والتأكد من وصول الماء.',
        detailEn:
          'A woman does not need to undo tightly braided hair for Ghusl of Janabah as long as water reaches the scalp and hair roots (Sahih Muslim #330). Loosening braids after menstruation is recommended for thoroughness.',
      },
      {
        titleAr: '٥. الأغسال المستحبة في السنّة',
        titleEn: '5. Recommended (Sunnah) Baths',
        detailAr:
          'يُستحب الاغتسال ليوم الجمعة (وهو سنة مؤكدة جداً)، وليومي عيد الفطر وعيد الأضحى، وعند الإحرام بالحج أو العمرة، ولمن غسّل ميتاً.',
        detailEn:
          'Ghusl is strongly recommended for Friday prayers, Eid al-Fitr and Eid al-Adha, entering Ihram for Hajj or Umrah, and after washing a deceased person.',
      },
    ],
    madhhabNoteAr:
      'المضمضة والاستنشاق فرضان في الغُسل عند الحنفية والحنابلة، وسنّتان مؤكدتان عند المالكية والشافعية؛ فالحرص عليهما يضمن صحة الغُسل باتفاق المذاهب الأربعة جميعاً. كما يكفي الغسل الواجب عن الوضوء عند الجمهور دون حاجة لإعادة الوضوء بعده ما لم ينتقض.',
    madhhabNoteEn:
      'Rinsing mouth and nose is obligatory in Hanafi and Hanbali schools and emphasized Sunnah in Maliki and Shafi’i schools—including them ensures unanimous validity across all four schools.',
    editorialSummaryAr:
      'الغُسل في الإسلام سهل وواضح بلا تعقيد ولا وسواس: نية بالقلب وتعميم الجسد كله بالماء مع المضمضة والاستنشاق، واتباع صفة النبي ﷺ هو الأكمل والأعظم أجراً.',
    editorialSummaryEn:
      'Ghusl is straightforward and free of hardship: sincere intention, rinsing mouth and nose, and wetting the entire body—following the Prophet’s ﷺ complete method brings extra reward.',
    commonMistakesAr: [
      'الوسوسة وإعادة الغسل مرات بسبب الشك في نقطة لم يصلها الماء؛ والأصل البناء على غلبة الظن واليسر.',
      'نسيان المضمضة والاستنشاق أثناء الاستحمام السريع تحت الدش.',
      'وجود حائل يمنع وصول الماء للبشرة كطلاء الأظافر العازل أو الشمع السميك قبل الغسل.',
    ],
    commonMistakesEn: [
      'Repeating Ghusl out of obsessive doubt; rely on reasonable certainty.',
      'Forgetting to rinse the mouth and nose during a quick shower.',
      'Leaving waterproof barriers (such as impermeable nail polish) on skin or nails.',
    ],
    summaryByLocale: {
      ar: 'موجبات الاغتسال، الغسل الكامل والمجزئ خطوة بخطوة، وأحكام شعر المرأة والأغسال المستحبة.',
      en: 'Causes of Ghusl, sufficient vs. complete Sunnah steps, women’s hair rules, and recommended baths.',
      fr: 'Guide complet du Ghusl : obligations, méthode prophétique et règles pour les femmes.',
      es: 'Guía completa del Ghusl: causas, método suficiente y Sunna paso a paso.',
      de: 'Vollständige Anleitung zum Ghusl: Pflichten, Sunna-Schritte und Frauenregeln.',
      tr: 'Gusül abdesti nasıl alınır: farzları, sünnetleri ve kadınlara özel hükümler.',
      id: 'Panduan lengkap mandi wajib (ghusl) sah dan sempurna sesuai Sunnah.',
      it: 'Guida completa al Ghusl: cause, metodo sufficiente e Sunna.',
      nl: 'Volledige uitleg van Ghusl: verplichtingen, Soenna-stappen en vragen.',
    },
    references: [
      {
        bookAr: 'فقه السنّة — كتاب الطهارة (باب الغسل)',
        bookEn: 'Fiqh al-Sunnah — Book of Purification (Ghusl)',
        authorAr: 'الشيخ السيد سابق',
        authorEn: 'Sheikh Sayyid Sabiq',
      },
      {
        bookAr: 'الفقه على المذاهب الأربعة (الجزء الأول)',
        bookEn: 'Islamic Jurisprudence According to the Four Sunni Schools',
        authorAr: 'الشيخ عبد الرحمن الجزيري (عالم الأزهر)',
        authorEn: 'Sheikh Abd al-Rahman al-Jaziri (Al-Azhar)',
      },
    ],
    studioQuoteAr: '﴿إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ﴾ — سورة البقرة ٢٢٢',
    studioQuoteEn: '“Indeed, Allah loves those who constantly repent and loves those who purify themselves.” — Quran 2:222',
    keywords: ['الاغتسال', 'الغسل', 'الجنابة', 'الغسل الكامل', 'الغسل المجزئ', 'الحيض', 'النفاس', 'غسل الجمعة', 'ghusl'],
  },

  {
    id: 'fiqh-tayammum-excuses',
    order: 4,
    moduleId: 'daily',
    title: {
      ar: 'أحكام التيمّم وطهارة المريض وأصحاب الأعذار',
      en: 'Tayammum (Dry Ablution) & Purification for the Ill',
      fr: 'Le Tayammum (ablutions sèches) et la purification du malade',
      es: 'Tayammum (ablución seca) y purificación del enfermo',
      de: 'Tayammum (Trockenreinigung) & Erleichterungen für Kranke',
      tr: 'Teyemmüm ve Hasta ile Özür Sahiplerinin Tahareti',
      id: 'Hukum Tayammum & Thaharah bagi Orang Sakit',
      it: 'Tayammum (abluzione secca) e purificazione del malato',
      nl: 'Tayammum (droge reiniging) en verlichting voor zieken',
    },
    subtitleAr: 'كيف يرفع الإسلام الحرج عن المريض وفاقد الماء ومن يضرّه البرد، مع صفة التيمّم وأحكام صاحب السلس.',
    subtitleEn: 'How Islam removes hardship for the ill, those lacking water, or those with medical conditions.',
    quranEvidences: [
      {
        surah: 4,
        ayah: 43,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        arabicText:
          'فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا فَامْسَحُوا بِوُجُوهِكُمْ وَأَيْدِيكُمْ إِنَّ اللَّهَ كَانَ عَفُوًّا غَفُورًا',
        translationEn:
          'And you find no water, then seek clean earth and wipe over your faces and your hands. Indeed, Allah is ever Pardoning and Forgiving.',
      },
      {
        surah: 2,
        ayah: 185,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
        translationEn: 'Allah intends for you ease and does not intend for you hardship.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال النبيُّ صلى الله عليه وسلم لعمار بن ياسر رضي الله عنه: «إنما كان يكفيك هكذا»، فضرب النبيُّ صلى الله عليه وسلم بكفّيه الأرض ونفخ فيهما ثم مسح بهما وجهه وكفّيه.',
      translationEn:
        'The Prophet ﷺ told Ammar ibn Yasir: “This would have been enough for you.” He gently struck the earth with both palms, blew off excess dust, and wiped his face and both hands.',
      narratorAr: 'عن عمار بن ياسر رضي الله عنه',
      narratorEn: 'Narrated by Ammar ibn Yasir (may Allah be pleased with him)',
      sourceAr: 'متفق عليه: صحيح البخاري (٣٣٨) وصحيح مسلم (٣٦٨)',
      sourceEn: 'Agreed Upon: Sahih al-Bukhari (#338) & Sahih Muslim (#368)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    rulingTitleAr: 'متى يُشرع التيمم وكيف يُؤدى؟ وما حكم صاحب العذر الدائم؟',
    rulingTitleEn: 'When Tayammum Applies & Practical Rules for Medical Excuses',
    steps: [
      {
        titleAr: '١. الأسباب المبيحة للتيمم (بدلاً من الوضوء أو الغُسل)',
        titleEn: '1. Valid Reasons for Tayammum',
        detailAr:
          'يُشرع التيمم عند انعدام الماء حقيقةً، أو وجود مرض أو جرح يخشى معه ضرراً أو تأخر شفاء باستعمال الماء (حسب قول الطبيب أو التجربة)، أو شدة بردٍ لا يجد معها ما يسخّن به الماء ويخشى الهلاك أو المرض.',
        detailEn:
          'Permitted when water is unavailable, when medical advice or experience indicates water will harm or delay healing, or in severe cold with no means to heat water.',
      },
      {
        titleAr: '٢. صفة التيمّم الصحيحة الميسّرة',
        titleEn: '2. Simple Step-by-Step Tayammum',
        detailAr:
          '(١) النية بالقلب والتسمية، (٢) ضرب الصعيد الطاهر (تراب أو حجر أو جدار طيني/حجري طاهر) بالكفّين ضربة واحدة خفيفة، (٣) مسح الوجه كله بالكفين، (٤) مسح ظاهر الكف الأيمن بباطن الأيسر، وظاهر الكف الأيسر بباطن الأيمن.',
        detailEn:
          '(1) Make intention and say Bismillah, (2) lightly tap clean earth or natural stone surface with both palms, (3) wipe the face, (4) wipe the back of each hand up to the wrist.',
      },
      {
        titleAr: '٣. طهارة المريض وصاحب السلس والجروح',
        titleEn: '3. Purification for Continuous Excuses (Incontinence/Wounds)',
        detailAr:
          'إذا كان بالمسلم عذر دائم كسلس البول أو نزف مستمر (الاستحاضة): يغسل الموضع ويتحفظ، ثم يتوضأ لكل صلاة بعد دخول وقتها ويصلي بها الفرض وما شاء من النوافل ولا يضرّه ما خرج أثناء الصلاة. وإن كان به جرح: يغسل السليم ويمسح على الجبيرة أو يتيمم عن موضع الجرح.',
        detailEn:
          'Those with continuous medical discharge clean the area, use protection, and make one Wudu after each prayer time enters; anything occurring during prayer does not invalidate it.',
      },
    ],
    madhhabNoteAr:
      'يرى المالكية والحنفية جواز التيمم بكل ما على وجه الأرض من تراب أو رمل أو حجر طاهر، بينما اشترط الشافعية والحنابلة تراباً له غبار؛ وقول الجمهور في التوسعة فيه تيسير كبير للمرضى في المستشفيات.',
    madhhabNoteEn:
      'Maliki and Hanafi schools permit any pure earthen surface (stone, sand, dust), providing wide mercy for hospital patients.',
    editorialSummaryAr:
      'الشريعة مبنية على حفظ النفس ورفع الحرج؛ فلا يُكلَّف المريض ما يضرّ صحته أبداً، وللتيمم والمسح على الجبيرة حكم الطهارة الكاملة.',
    editorialSummaryEn:
      'Shariah safeguards health and removes hardship; an ill person is never asked to harm themselves, and Tayammum fully stands in place of water.',
    commonMistakesAr: [
      'ترك المريض للصلاة بحجة عدم قدرته على الوضوء بالماء؛ والصواب أن يتيمم ويصلي على حاله.',
      'إيذاء الجرح أو الحرق بالماء البارد خوفاً من عدم صحة الوضوء، وهو خلاف اليسر الشرعي.',
    ],
    commonMistakesEn: [
      'Abandoning prayer while ill due to inability to use water—instead perform Tayammum and pray as able.',
      'Harming a wound with water despite clear Shariah concessions.',
    ],
    summaryByLocale: {
      ar: 'أسباب التيمم وصفته الصحيحة وأحكام طهارة المريض وأصحاب الأعذار الدائمة.',
      en: 'Conditions and steps of Tayammum plus purification concessions for illness.',
      fr: 'Conditions et pratique du Tayammum pour les malades et en l’absence d’eau.',
      es: 'Cuándo y cómo hacer Tayammum y facilidades para enfermos.',
      de: 'Bedingungen und Durchführung des Tayammum für Kranke.',
      tr: 'Teyemmümün yapılışı ve özür sahiplerinin namaz tahareti.',
      id: 'Tata cara tayammum dan kemudahan bersuci bagi orang sakit.',
      it: 'Regole del Tayammum e facilitazioni per gli ammalati.',
      nl: 'Voorwaarden en uitvoering van Tayammum bij ziekte.',
    },
    references: [
      {
        bookAr: 'المغني (كتاب الطهارة — باب التيمم)',
        bookEn: 'Al-Mughni (Book of Purification — Tayammum)',
        authorAr: 'الإمام ابن قدامة المقدسي',
        authorEn: 'Imam Ibn Qudamah',
      },
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في طهارة المريض',
        bookEn: 'Dar al-Ifta Fatwas on Patient Purification',
        authorAr: 'دار الإفتاء المصرية',
        authorEn: 'Dar al-Ifta al-Misriyyah',
      },
    ],
    studioQuoteAr: '﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾ — سورة البقرة ١٨٥',
    studioQuoteEn: '“Allah intends for you ease and does not intend for you hardship.” — Quran 2:185',
    keywords: ['التيمم', 'طهارة المريض', 'سلس البول', 'الجرح', 'المستشفى', 'أصحاب الأعذار', 'tayammum'],
  },

  {
    id: 'fiqh-prayer-practical',
    order: 5,
    moduleId: 'daily',
    title: {
      ar: 'فقه الصلاة الميسّر وسجود السهو وصلاة الجماعة والجمعة',
      en: 'Practical Fiqh of Prayer, Sujud al-Sahw & Friday Prayer',
      fr: 'Fiqh pratique de la prière, prosternation de l’oubli et vendredi',
      es: 'Fiqh práctico de la oración, postración del olvido y viernes',
      de: 'Praktisches Gebets-Fiqh, Vergesslichkeitsniederwerfung & Freitag',
      tr: 'Kolaylaştırılmış Namaz Fıkhı, Sehiv Secdesi ve Cuma',
      id: 'Fiqih Shalat Praktis, Sujud Sahwi, Jamaah & Jumat',
      it: 'Fiqh pratico della preghiera, Sujud al-Sahw e venerdì',
      nl: 'Praktische Fiqh van het gebed, Sujud al-Sahw en vrijdag',
    },
    subtitleAr: 'شروط الصلاة وأركانها وواجباتها، وأبسط قاعدة عملية لسجود السهو، وصلاة المريض، والسنن الرواتب.',
    subtitleEn: 'Conditions and pillars of Salah, the simplest guide to Prostration of Forgetfulness, prayer of the ill, and regular Sunnahs.',
    quranEvidences: [
      {
        surah: 4,
        ayah: 103,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        arabicText: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',
        translationEn: 'Indeed, prayer has been decreed upon the believers a decree of specified times.',
      },
      {
        surah: 23,
        ayah: 1,
        endAyah: 2,
        surahNameAr: 'سورة المؤمنون',
        surahNameEn: 'Surah Al-Mu’minun',
        arabicText: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ',
        translationEn: 'Certainly will the believers have succeeded: they who are during their prayer humbly submissive.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال النبيُّ صلى الله عليه وسلم للمسيء صلاته: «إذا قمت إلى الصلاة فأسبغ الوضوء، ثم استقبل القبلة فكبّر، ثم اقرأ ما تيسر معك من القرآن، ثم اركع حتى تطمئن راكعاً، ثم ارفع حتى تستوي قائماً، ثم اسجد حتى تطمئن ساجداً... وافعل ذلك في صلاتك كلها».',
      translationEn:
        'The Prophet ﷺ taught: “Perform Wudu well, face the Qiblah, say Allahu Akbar, recite what is easy from the Quran, bow until calm in bowing, rise until upright, prostrate until calm in prostration... and do so throughout your prayer.”',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'متفق عليه: صحيح البخاري (٧٥٧) وصحيح مسلم (٣٩٧)',
      sourceEn: 'Agreed Upon: Sahih al-Bukhari (#757) & Sahih Muslim (#397)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    rulingTitleAr: 'أركان الصلاة والقاعدة الذهبية الميسّرة لسجود السهو',
    rulingTitleEn: 'Core Pillars of Prayer & The Simple Rule for Sujud al-Sahw',
    steps: [
      {
        titleAr: '١. شروط صحة الصلاة وأركانها الأساسية',
        titleEn: '1. Conditions & Core Pillars of Salah',
        detailAr:
          'شروطها: الطهارة من الحدث والنجس، دخول الوقت، ستر العورة، استقبال القبلة، والنية. وأركانها: القيام مع القدرة، تكبيرة الإحرام، قراءة الفاتحة، الركوع والاعتدال منه، السجود والجلوس بين السجدتين، الطمأنينة في كل ركن، التشهد الأخير والجلوس له، والتسليم.',
        detailEn:
          'Conditions: purity, prayer time, proper covering, Qiblah, intention. Pillars: standing if able, opening Takbir, Al-Fatihah, bowing, rising, prostrating, sitting between prostrations, calmness in every posture, final Tashahhud, and Salam.',
      },
      {
        titleAr: '٢. أبسط قاعدة عملية لسجود السهو (سجدتان في آخر الصلاة)',
        titleEn: '2. The Simplest Practical Rule for Sujud al-Sahw',
        detailAr:
          'يُشرع سجود السهو (سجدتان قبل السلام أو بعده) في ثلاث حالات: (أ) الزيادة سهواً (كركوع أو ركعة زائدة بعد التنبه)، (ب) ترك واجب كالتشهد الأوسط سهواً، (ج) الشك في عدد الركعات (فيبني على اليقين وهو الأقل، ويكمل صلاته ثم يسجد سجدتي السهو). وتذكّر: السجود قبل السلام أو بعده كلاهما صحيح ومجزئ على سعة المذاهب.',
        detailEn:
          'Two extra prostrations compensate for (a) accidental addition, (b) omitting a required part such as the middle Tashahhud, or (c) doubt in count—build on the lower certain number, finish the prayer, and make two prostrations.',
      },
      {
        titleAr: '٣. صلاة المريض وكبار السن',
        titleEn: '3. Prayer of the Sick & Elderly',
        detailAr:
          'قال النبي ﷺ لعمران بن حصين: «صلّ قائماً، فإن لم تستطع فقاعداً، فإن لم تستطع فعلى جنب» (البخاري ١١١٧). ومن صلى على كرسي يومئ بالركوع ويجعل إيماء السجود أخفض قليلاً، وله الأجر كاملاً غير منقوص.',
        detailEn:
          'Pray standing; if unable, sitting; if unable, on your side (Sahih al-Bukhari #1117). Those praying on a chair nod slightly lower for prostration than bowing and receive full reward.',
      },
      {
        titleAr: '٤. السنن الرواتب وصلاة الجماعة والجمعة',
        titleEn: '4. Regular Sunnahs, Congregation & Friday Prayer',
        detailAr:
          'السنن الرواتب ١٢ ركعة (٢ قبل الفجر، ٤ قبل الظهر و٢ بعده، ٢ بعد المغرب، ٢ بعد العشاء). وصلاة الجماعة تفضل صلاة الفذ بسبع وعشرين درجة، وصلاة الجمعة فرض عين على كل رجل مقيم بالغ عاقل، ويُستحب فيها الاغتسال والتبكير وسورة الكهف وكثرة الصلاة على النبي ﷺ.',
        detailEn:
          'The 12 daily Sunnah units bring immense reward; congregational prayer multiplies reward 27-fold; and Friday prayer is adorned with Ghusl, early arrival, Surah al-Kahf, and abundant Salawat.',
      },
    ],
    madhhabNoteAr:
      'اختلف الأئمة في محل سجود السهو هل هو قبل السلام (الشافعية) أم بعده (الحنفية) أم يُفرَّق بين النقص والزيادة (المالكية والحنابلة)؛ وكل ذلك واسع ومجزئ لوروده في السنة الصحيحة، فلا يضيق المسلم على نفسه.',
    madhhabNoteEn:
      'Whether Sujud al-Sahw is done before Salam (Shafi’i), after Salam (Hanafi), or split by omission vs. addition (Maliki/Hanbali), all are valid and rooted in authentic Sunnah.',
    editorialSummaryAr:
      'الطُمأنينة في الركوع والسجود هي روح الصلاة، وسجود السهو رحمة يجبر النقص والغفلة البشرية دون حرج.',
    editorialSummaryEn:
      'Calm presence is the soul of Salah, and Sujud al-Sahw is a mercy that repairs human forgetfulness smoothly.',
    commonMistakesAr: [
      'السرعة الشديدة في الركوع والسجود دون اطمئنان (نقر الغراب).',
      'ترك الفاتحة أو عدم تحريك اللسان بقراءتها سراً في الصلاة السرية.',
      'ظن البعض أن سجود السهو يحتاج إعادة الوضوء أو إعادة الصلاة كاملة.',
    ],
    commonMistakesEn: [
      'Rushing through bowing and prostration without pausing calmly.',
      'Not articulating Al-Fatihah softly with the tongue.',
      'Thinking a minor forgetful mistake requires restarting the whole prayer.',
    ],
    summaryByLocale: {
      ar: 'أركان الصلاة، الطمأنينة، القاعدة الميسرة لسجود السهو، صلاة المريض والجمعة.',
      en: 'Pillars of prayer, simplest Sujud al-Sahw guide, prayer for the ill, and Friday prayer.',
      fr: 'Piliers de la prière, prosternation de l’oubli et prière du malade.',
      es: 'Pilares de la oración, postración del olvido y oración del enfermo.',
      de: 'Säulen des Gebets, Vergesslichkeitsniederwerfung und Krankengebet.',
      tr: 'Namazın rükünleri, sehiv secdesi, hasta namazı ve cuma hükümleri.',
      id: 'Rukun shalat, panduan mudah sujud sahwi, shalat orang sakit, dan Jumat.',
      it: 'Pilastri della preghiera, Sujud al-Sahw e preghiera del malato.',
      nl: 'Zuilen van het gebed, Sujud al-Sahw en gebed bij ziekte.',
    },
    references: [
      {
        bookAr: 'صفة صلاة النبي ﷺ وفقه العبادات الميسر',
        bookEn: 'Fiqh of Worship & Prophetic Prayer Guides',
        authorAr: 'دار الإفتاء المصرية ومجمع البحوث الإسلامية',
        authorEn: 'Dar al-Ifta & Al-Azhar Islamic Research Academy',
      },
    ],
    studioQuoteAr: '«صلّ قائماً، فإن لم تستطع فقاعداً، فإن لم تستطع فعلى جنب» — صحيح البخاري',
    studioQuoteEn: '“Pray standing; if you cannot, then sitting; and if you cannot, then on your side.” — Sahih al-Bukhari',
    keywords: ['الصلاة', 'سجود السهو', 'أركان الصلاة', 'صلاة المريض', 'صلاة الجماعة', 'الجمعة', 'السنن الرواتب', 'salah'],
  },

  {
    id: 'fiqh-fitrah-manners',
    order: 6,
    moduleId: 'daily',
    title: {
      ar: 'سنن الفطرة وآداب الطعام والشراب واللباس والبيت',
      en: 'Sunan of Fitrah & Daily Etiquette of Food, Dress & Home',
      fr: 'Sunnas de la Fitra et bienséances du repas, vêtement et foyer',
      es: 'Sunnas de la Fitra y modales diarios de comida, vestimenta y hogar',
      de: 'Sunan der Fitra & Alltagsetikette für Essen, Kleidung & Haus',
      tr: 'Fıtrat Sünnetleri ve Yemek, Giyim, Ev Adabı',
      id: 'Sunnah Fitrah & Adab Makan, Minum, Berpakaian dan Rumah',
      it: 'Sunna della Fitra ed etichetta di cibo, vestiario e casa',
      nl: 'Soenna’s van de Fitrah en dagelijkse etiquette',
    },
    subtitleAr: 'النظافة الشخصية النبوية، آداب الأكل والشرب والاعتدال، ضوابط اللباس والزينة، وآداب الاستئذان وحسن الجوار.',
    subtitleEn: 'Prophetic personal hygiene, moderate dining etiquette, modest dress guidelines, and home & neighborly courtesy.',
    quranEvidences: [
      {
        surah: 7,
        ayah: 31,
        surahNameAr: 'سورة الأعراف',
        surahNameEn: 'Surah Al-A’raf',
        arabicText:
          'يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ',
        translationEn:
          'O children of Adam, take your adornment at every masjid, and eat and drink, but be not excessive. Indeed, He likes not those who commit excess.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله صلى الله عليه وسلم: «الفطرة خمسٌ — أو خمسٌ من الفطرة — الختان، والاستحداد، وتقليم الأظفار، ونتف الإبط، وقصّ الشارب».',
      translationEn:
        'Five practices are characteristics of natural purity (Fitrah): circumcision, removing pubic hair, trimming nails, removing underarm hair, and trimming the mustache.',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'متفق عليه: صحيح البخاري (٥٨٨٩) وصحيح مسلم (٢٥٧)',
      sourceEn: 'Agreed Upon: Sahih al-Bukhari (#5889) & Sahih Muslim (#257)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    rulingTitleAr: 'آداب المسلم في نظافته وطعامه وبيته على هدي النبوة',
    rulingTitleEn: 'Prophetic Personal Care, Dining & Home Etiquette',
    steps: [
      {
        titleAr: '١. سنن الفطرة والنظافة والجمال',
        titleEn: '1. Fitrah Hygiene & Personal Neatness',
        detailAr:
          'العناية بالسواك أو فرشاة الأسنان، وتقليم الأظفار، وإزالة شعر الإبط والعانة، وتهذيب الشارب، والتطيب والنظافة العامة؛ ويُستحب تعاهدها أسبوعياً وألا تُترك فوق أربعين ليلة (صحيح مسلم ٢٥٨).',
        detailEn:
          'Care for oral hygiene (Siwak/brushing), trimming nails, removing underarm and pubic hair, neat grooming, and clean fragrance—tended regularly and not left beyond 40 nights (Sahih Muslim #258).',
      },
      {
        titleAr: '٢. آداب الطعام والشراب والاعتدال',
        titleEn: '2. Dining Manners & Moderation',
        detailAr:
          'غسل اليدين، والتسمية قبل الأكل، والأكل باليمين ومما يليك، وعدم عيب طعام قط، والاعتدال في الطعام (ثلث للطعام وثلث للشراب وثلث للنفس)، وحمد الله بعد الفراغ.',
        detailEn:
          'Wash hands, say Bismillah, eat with the right hand from what is nearest, never criticize food, practice moderation, and praise Allah upon finishing.',
      },
      {
        titleAr: '٣. ضوابط اللباس والبيت وحسن الجوار',
        titleEn: '3. Modest Dress, Home Entry & Neighborly Courtesy',
        detailAr:
          'التزين باللباس النظيف الساتر بلا خيلاء ولا إسراف، والاستئذان قبل دخول الغرف والبيوت، وإلقاء السلام عند الدخول، وكفّ الأذى عن الجار والإحسان إليه.',
        detailEn:
          'Wear clean, modest attire without arrogance or waste; seek permission before entering rooms; greet with Salam upon entering home; and honor neighbors.',
      },
    ],
    madhhabNoteAr:
      'الأصل في اللباس والطعام والزينة الإباحة والتوسعة إلا ما ورد نصٌّ بتحريمه (كالحرير والذهب للرجال، أو ما يكشف العورة أو فيه إسراف وخيلاء).',
    madhhabNoteEn:
      'The default ruling in clothing, food, and daily customs is permissibility except what scripture explicitly prohibits.',
    editorialSummaryAr:
      'المسلم جميل الظاهر والباطن، نظيف في بدنه وبيته، معتدل في طعامه، لطيف في معاشرته، يجمع بين التدين الصادق والذوق الرفيع.',
    editorialSummaryEn:
      'A Muslim unites inner sincerity with outer cleanliness, moderation at the table, and refined kindness toward family and neighbors.',
    commonMistakesAr: [
      'الإسراف في ولائم الطعام ورمي الفائض بدلاً من حفظ النعمة وإهدائه للمحتاجين.',
      'إيذاء الجيران بالأصوات المرتفعة أو إشغال الطريق.',
    ],
    commonMistakesEn: [
      'Wasting surplus food instead of preserving or sharing it.',
      'Disturbing neighbors with loud noise or blocking shared pathways.',
    ],
    summaryByLocale: {
      ar: 'سنن الفطرة والنظافة النبوية وآداب الطعام واللباس والاستئذان وحسن الجوار.',
      en: 'Prophetic Fitrah hygiene, dining moderation, modest dress, and home manners.',
      fr: 'Hygiène prophétique, étiquette des repas et bienséances du foyer.',
      es: 'Higiene profética, modales al comer, vestimenta y buen trato vecinal.',
      de: 'Prophetische Hygiene, Tischmanieren, Kleidung und Nachbarschaft.',
      tr: 'Fıtrat temizliği, yemek adabı, giyim ölçüsü ve komşuluk hukuku.',
      id: 'Kebersihan fitrah, adab makan, berpakaian, dan bertetangga.',
      it: 'Igiene profetica, etichetta a tavola e rispetto dei vicini.',
      nl: 'Profetische hygiëne, tafelmanieren en goed nabuurschap.',
    },
    references: [
      {
        bookAr: 'رياض الصالحين — أبواب الآداب والطعام واللباس',
        bookEn: 'Riyad al-Salihin — Chapters on Etiquette',
        authorAr: 'الإمام النووي',
        authorEn: 'Imam al-Nawawi',
      },
    ],
    studioQuoteAr: '«يا غلامُ سَمِّ اللهَ، وَكُلْ بيمينك، وكُلْ مما يليك» — صحيح البخاري',
    studioQuoteEn: '“Mention the Name of Allah, eat with your right hand, and eat from what is nearest to you.” — Sahih al-Bukhari',
    keywords: ['سنن الفطرة', 'آداب الطعام', 'النظافة', 'اللباس', 'الاستئذان', 'الجار', 'fitrah'],
  },

  // =========================================================================
  // MODULE 2: FUNERAL FIQH (JANAZAH, WASHING, SHROUDING, BURIAL, CONDOLENCE)
  // =========================================================================
  {
    id: 'fiqh-sick-dying',
    order: 7,
    moduleId: 'janazah',
    title: {
      ar: 'آداب عيادة المريض وتلقين المحتضر وما يُفعل عند الوفاة',
      en: 'Visiting the Sick, Gentle Talqin & Immediate Steps at Death',
      fr: 'Visite au malade, Talqin doux et gestes immédiats au décès',
      es: 'Visitar al enfermo, Talqin suave y pasos inmediatos tras el fallecimiento',
      de: 'Krankenbesuch, sanftes Talqin & erste Schritte beim Todesfall',
      tr: 'Hasta Ziyareti, Telkin ve Vefat Anında Yapılacaklar',
      id: 'Adab Menjenguk Orang Sakit, Talqin & Langkah Awal Saat Wafat',
      it: 'Visita al malato, Talqin gentile e primi passi al decesso',
      nl: 'Ziekenbezoek, zachte Talqin en directe stappen bij overlijden',
    },
    subtitleAr: 'كيف نُدخل السرور على المريض، وكيف نُلقّن المحتضر برفق، وما الأعمال الأولى فور الوفاة؟',
    subtitleEn: 'Bringing hope to the sick, gently reminding the dying of the Shahadah, and dignified first actions upon passing.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 156,
        endAyah: 157,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText:
          'الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ۝ أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِّن رَّبِّهِمْ وَرَحْمَةٌ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ',
        translationEn:
          'Who, when disaster strikes them, say, “Indeed we belong to Allah, and indeed to Him we will return.” Those are the ones upon whom are blessings from their Lord and mercy. And it is those who are the rightly guided.',
      },
    ],
    hadithEvidence: {
      arabicText: 'قال رسول الله صلى الله عليه وسلم: «لقّنوا موتاكم لا إله إلا الله».',
      translationEn: 'The Messenger of Allah ﷺ said: “Prompt your dying ones to say: La ilaha illallah.”',
      narratorAr: 'عن أبي سعيد الخدري رضي الله عنه',
      narratorEn: 'Narrated by Abu Sa’id al-Khudri (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم (رقم ٩١٦)',
      sourceEn: 'Sahih Muslim (#916)',
      gradeAr: 'صحيح',
      gradeEn: 'Authentic (Sahih)',
    },
    rulingTitleAr: 'خطوات الرفق بالمريض وما يُفعل فور الوفاة مباشرة',
    rulingTitleEn: 'Compassionate Care for the Sick & First Steps Upon Death',
    steps: [
      {
        titleAr: '١. آداب عيادة المريض وإدخال الأمل على قلبه',
        titleEn: '1. Visiting the Sick with Hope & Gentleness',
        detailAr:
          'زيارة المريض حقٌّ وأجر عظيم؛ ويُستحب فيها تخفيف الجلوس، والدعاء له: «لا بأس طهور إن شاء الله»، و«أسأل الله العظيم رب العرش العظيم أن يشفيك» سبعاً، وتذكيره بحسن الظن بالله ورحمته الواسعة.',
        detailEn:
          'Keep visits brief and comforting; say “No harm, a purification if Allah wills,” pray for healing, and remind the patient of Allah’s vast mercy.',
      },
      {
        titleAr: '٢. تلقين المحتضر برفق دون إلحاح',
        titleEn: '2. Gentle Talqin Without Pressure',
        detailAr:
          'إذا حضرت الوفاة يُذكَّر المحتضر بقول «لا إله إلا الله» بهمس ولطف؛ فإن قالها مرةً كُفَّ عن الإلحاح عليه لئلا يضجر، ويكون آخر كلامه التوحيد بإذن الله. ولا يُقال عنده إلا الخير والدعاء له.',
        detailEn:
          'Softly recite “La ilaha illallah” nearby without pressuring; once the dying person says it, pause gently so it remains their final words, and speak only good and supplication.',
      },
      {
        titleAr: '٣. الأعمال الستة فور تحقق الوفاة',
        titleEn: '3. Immediate Steps Once Passing Is Confirmed',
        detailAr:
          '(١) إغماض عينيه برفق والدعاء له بالمغفرة والرحمة، (٢) شدّ اللحيين برفق وتليين المفاصل، (٣) تغطية كامل بدنه بثوب ساتر طاهر، (٤) الاسترجاع: «إنا لله وإنا إليه راجعون، اللهم أجرني في مصيبتي وأخلف لي خيراً منها»، (٥) المسارعة في تجهيزه وإبلاغ أهله وأحبّته ليشهدوا جنازته، (٦) المبادرة بقضاء ديونه من تركته أو من أهله.',
        detailEn:
          '(1) Gently close the eyes and pray for forgiveness, (2) gently bind the jaw and cover the body with a clean sheet, (3) say Inna lillahi wa inna ilayhi raji’un, (4) inform loved ones calmly, (5) prepare burial without undue delay, and (6) prioritize settling any debts.',
      },
    ],
    madhhabNoteAr:
      'أجاز جمهور العلماء (الحنفية والشافعية والحنابلة) قراءة سورة يس أو ما تيسر من القرآن عند المحتضر استئناساً وتخفيفاً، مع اتفاق الجميع على أن أعظم ما يُفعل هو التلقين الهادئ للشهادة والدعاء له بالخير.',
    madhhabNoteEn:
      'Many classical scholars allow softly reciting Surah Ya-Sin nearby, while all unanimously prioritize gentle reminder of the Shahadah and sincere prayer.',
    editorialSummaryAr:
      'اللحظات الأخيرة وحين الوفاة تحتاج هدوءاً ورحمةً وتماسُكاً؛ فالدعاء والسكينة والستر أعظم هدية نقدّمها لأحبّتنا عند وداعهم.',
    editorialSummaryEn:
      'The final moments call for calm dignity, mercy, and prayer—the greatest gift we can offer a loved one.',
    commonMistakesAr: [
      'إطالة الجلوس عند المريض أو حكاية قصص محزنة تزيد قلقه.',
      'الإلحاح المزعج على المحتضر بعد نطقه بالشهادة.',
      'الدعاء بالجزع أو قول كلام لا يليق عند الوفاة، والملائكة تؤمّن على ما يُقال.',
    ],
    commonMistakesEn: [
      'Overstaying a sick visit or sharing alarming stories.',
      'Pressuring the dying person repeatedly after they say the Shahadah.',
      'Uttering words of despair instead of prayer and patience.',
    ],
    summaryByLocale: {
      ar: 'آداب عيادة المريض وتلقين المحتضر برفق والأعمال الأولى فور تحقق الوفاة.',
      en: 'Visiting the sick with hope, gentle Talqin, and dignified immediate steps upon death.',
      fr: 'Visite du malade, Talqin doux et premiers gestes au moment du décès.',
      es: 'Cuidado del enfermo, Talqin suave y primeros pasos tras fallecer.',
      de: 'Krankenbesuch, sanftes Talqin und erste Maßnahmen im Todesfall.',
      tr: 'Hasta ziyareti adabı, yumuşak telkin ve vefat anı vazifeleri.',
      id: 'Adab menjenguk sakit, talqin lembut, dan tindakan awal saat wafat.',
      it: 'Visita al malato, Talqin e primi passi dignitosi al decesso.',
      nl: 'Ziekenbezoek, zachte Talqin en directe zorg bij overlijden.',
    },
    references: [
      {
        bookAr: 'كتاب الجنائز — فقه السنّة',
        bookEn: 'Book of Funerals — Fiqh al-Sunnah',
        authorAr: 'الشيخ السيد سابق',
        authorEn: 'Sheikh Sayyid Sabiq',
      },
      {
        bookAr: 'المجموع — كتاب الجنائز',
        bookEn: 'Al-Majmu’ — Book of Funerals',
        authorAr: 'الإمام النووي',
        authorEn: 'Imam al-Nawawi',
      },
    ],
    studioQuoteAr: '﴿الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ﴾ — سورة البقرة ١٥٦',
    studioQuoteEn: '“Indeed we belong to Allah, and indeed to Him we will return.” — Quran 2:156',
    keywords: ['عيادة المريض', 'المحتضر', 'تلقين الميت', 'عند الوفاة', 'الجنائز', 'إنا لله وإنا إليه راجعون', 'janazah'],
  },

  {
    id: 'fiqh-washing-shrouding',
    order: 8,
    moduleId: 'janazah',
    title: {
      ar: 'أحكام تغسيل الميت وتكفينه خطوة بخطوة',
      en: 'Step-by-Step Guide to Washing & Shrouding the Deceased',
      fr: 'Lavage mortuaire et linceul étape par étape',
      es: 'Lavado y amortajamiento del difunto paso a paso',
      de: 'Totenwaschung & Einkleiden im Leichentuch Schritt für Schritt',
      tr: 'Cenazenin Yıkanması ve Kefenlenmesi (Adım Adım)',
      id: 'Tata Cara Memandikan & Mengafani Jenazah Langkah demi Langkah',
      it: 'Lavaggio rituale e sudario del defunto passo dopo passo',
      nl: 'Rituele wassing en lijkwade stap voor stap',
    },
    subtitleAr: 'من أولى بالتغسيل، ضوابط الستر والأمانة، صفة التغسيل الشرعي وتراً، وعدد أثواب الكفن للرجل والمرأة.',
    subtitleEn: 'Who washes the deceased, dignity and confidentiality, odd-numbered washing steps, and shrouding counts for men and women.',
    quranEvidences: [
      {
        surah: 17,
        ayah: 70,
        surahNameAr: 'سورة الإسراء',
        surahNameEn: 'Surah Al-Isra',
        arabicText: 'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ',
        translationEn: 'And We have certainly honored the children of Adam.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال النبيُّ صلى الله عليه وسلم للنسوة اللاتي غسّلن ابنته زينب رضي الله عنها: «اغسلنها ثلاثاً أو خمساً أو أكثر من ذلك إن رأيتن ذلك بماء وسدر، واجعلن في الآخرة كافوراً أو شيئاً من كافور... ابدأن بميامنها ومواضع الوضوء منها».',
      translationEn:
        'The Prophet ﷺ instructed those washing his daughter Zaynab: “Wash her three or five times, or more if needed, with water and lotus leaves, put camphor in the final wash, and begin with her right side and the limbs of Wudu.”',
      narratorAr: 'عن أم عطية الأنصارية رضي الله عنها',
      narratorEn: 'Narrated by Umm Atiyyah al-Ansariyyah (may Allah be pleased with her)',
      sourceAr: 'متفق عليه: صحيح البخاري (١٢٥٣) وصحيح مسلم (٩٣٩)',
      sourceEn: 'Agreed Upon: Sahih al-Bukhari (#1253) & Sahih Muslim (#939)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    rulingTitleAr: 'ضوابط تغسيل الميت وتكفينه بإحسان وستر كامل',
    rulingTitleEn: 'Dignified Washing & Shrouding Step by Step',
    steps: [
      {
        titleAr: '١. من أولى بالتغسيل وضوابط الستر والأمانة',
        titleEn: '1. Who Should Wash & Duty of Confidentiality',
        detailAr:
          'تغسيل الميت المسلم فرض كفاية، ويُغسّل الرجالُ الرجلَ، والنساءُ المرأةَ، وأولى الناس أقربهم العالم بأحكام الغسل والأمين على الستر. ويجوز لكل من الزوجين تغسيل صاحبه عند جمهور العلماء (المالكية والشافعية والحنابلة). ويجب على المغسّل كتم ما قد يراه من عيب؛ لقوله ﷺ: «من غسّل ميتاً فكتم عليه غفر الله له أربعين مرة».',
        detailEn:
          'Men wash men and women wash women; spouses may wash each other according to the majority. Only trusted helpers should be present, and full privacy and confidentiality must be guarded.',
      },
      {
        titleAr: '٢. صفة التغسيل الشرعي خطوة بخطوة',
        titleEn: '2. Step-by-Step Ritual Washing',
        detailAr:
          '(١) يُستر موضع العورة بخرقة ولا تُكشف أبداً، ويُجرد من ثيابه تحت الستر في مكان مستور، (٢) يُنظف موضع الأذى بخرقة أو قفاز مع عصر البطن برفق شديد، (٣) يُوضّأ وضوء الصلاة (ويمسح فمه وأنفه بخرقة مبللة دون إدخال ماء)، (٤) يُغسل الرأس واللحية بالماء والصابون أو السدر، (٥) يُغسل الشق الأيمن ثم الأيسر ثلاث مرات (أو خمساً أو سبعاً وتراً عند الحاجة)، (٦) يُجعل في الغسلة الأخيرة طيب/كافور، ثم يُجفف البدن برفق.',
        detailEn:
          '(1) Keep private parts covered at all times, (2) gently cleanse impurities using gloves/cloth, (3) perform Wudu wiping mouth/nose gently with damp cloth, (4) wash head and hair with mild soap/sidr, (5) wash right side then left side an odd number of times (3, 5, or 7), (6) add light camphor/fragrance in the final wash, then pat dry gently.',
      },
      {
        titleAr: '٣. صفة التكفين للرجل والمرأة',
        titleEn: '3. Shrouding for Men & Women',
        detailAr:
          'الكفن الواجب ثوب واحد ساتر لجميع البدن؛ والمسنون الأبيض النظيف بلا غلوّ: للرجل ثلاث لفائف بيض يُلفّ فيها واحدة فوق أخرى وتُطيّب بالبخور أو المسك، وللمرأة خمسة أثواب (إزار وخمار وقميص ولفافتان) وتُضفَّر شعرها ثلاثة قرون وتُسدل خلفها. ولا يُطيَّب المُحرِم بالحج أو العمرة ولا يُغطى رأسه.',
        detailEn:
          'One clean full-body white sheet fulfills the duty. Sunnah is 3 plain white wraps for a man and 5 garments for a woman (loincloth, headscarf, shirt, and 2 outer wraps), lightly scented (except a pilgrim in Ihram).',
      },
    ],
    madhhabNoteAr:
      'إذا تعذّر تغسيل الميت لتمزق جسده أو حرق شديد أو وباء معدٍ يُخشى منه على المغسّلين، نصّ الفقهاء ودار الإفتاء على أنه يُصبّ عليه الماء صباً إن أمكن، وإلا يُيمَّم بالتراب الطاهر ويكفي ذلك رفعاً للحرج وحفظاً لكرامة الميت وسلامة الأحياء.',
    madhhabNoteEn:
      'If washing is impossible due to severe burns, trauma, or contagious danger, water may be gently poured or dry Tayammum performed—preserving both the deceased’s dignity and the safety of the living.',
    editorialSummaryAr:
      'كرامة المسلم ميتاً ككرامته حياً: رفق تام في الحركة، ستر كامل، أمانة مطلقة، وكفن أبيض بسيط بلا إسراف.',
    editorialSummaryEn:
      'A Muslim’s honor in death equals their honor in life: gentle hands, complete privacy, strict trust, and simple white shrouds.',
    commonMistakesAr: [
      'إدخال عدد كبير من الناس إلى غرفة الغسل بلا حاجة، والأصل الاقتصار على المغسّل ومعينه.',
      'التشدد في شراء أكفان باهظة الثمن؛ والسنة التوسط والنظافة والبياض.',
      'التحدث عما يُرى على جسد الميت من تغيّر طبيعي؛ فالستر واجب شرعي وأخلاقي.',
    ],
    commonMistakesEn: [
      'Allowing unnecessary crowds into the washing room.',
      'Overspending on extravagant shrouds instead of simple clean white cotton.',
      'Discussing natural physical signs seen on the body instead of keeping strict privacy.',
    ],
    summaryByLocale: {
      ar: 'أحكام تغسيل الميت وتكفينه خطوة بخطوة وضوابط الستر للرجال والنساء.',
      en: 'Step-by-step washing, privacy rules, and shrouding counts for men and women.',
      fr: 'Étapes du lavage mortuaire, confidentialité et linceul.',
      es: 'Lavado ritual, privacidad y amortajamiento paso a paso.',
      de: 'Totenwaschung, Diskretion und Leichentuch Schritt für Schritt.',
      tr: 'Cenaze yıkama, mahremiyet ve kefenleme rehberi.',
      id: 'Langkah memandikan, menjaga aib, dan mengafani jenazah.',
      it: 'Lavaggio rituale, riservatezza e sudario del defunto.',
      nl: 'Stappen van rituele wassing, privacy en lijkwade.',
    },
    references: [
      {
        bookAr: 'الفقه الميسّر في ضوء الكتاب والسنة (كتاب الجنائز)',
        bookEn: 'Al-Fiqh al-Muyassar (Book of Funerals)',
        authorAr: 'نخبة من العلماء والفقهاء',
        authorEn: 'Council of Islamic Jurists',
      },
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في تغسيل وتكفين الموتى',
        bookEn: 'Dar al-Ifta Guidance on Washing & Shrouding',
        authorAr: 'دار الإفتاء المصرية',
        authorEn: 'Dar al-Ifta al-Misriyyah',
      },
    ],
    studioQuoteAr: '«ابدأن بميامنها ومواضع الوضوء منها» — متفق عليه',
    studioQuoteEn: '“Begin with her right side and the limbs of Wudu.” — Agreed Upon',
    keywords: ['تغسيل الميت', 'غسل الميت', 'تكفين الميت', 'الكفن', 'الجنائز', 'سدر وكافور', 'washing deceased'],
  },

  {
    id: 'fiqh-janazah-prayer',
    order: 9,
    moduleId: 'janazah',
    title: {
      ar: 'صلاة الجنازة كاملة بالتكبيرات الأربع والأدعية الصحيحة',
      en: 'Complete Janazah Prayer: The 4 Takbirs & Authentic Supplications',
      fr: 'La prière funéraire (Salat al-Janaza) : les 4 Takbirs et invocations',
      es: 'Oración fúnebre (Salat al-Yanaza): los 4 Takbires y súplicas',
      de: 'Das Totengebet (Salat al-Dschanaza): Die 4 Takbire & Bittgebete',
      tr: 'Cenaze Namazı: Dört Tekbir ve Sahih Dualar',
      id: 'Tata Cara Shalat Jenazah 4 Takbir & Doa Shahih Lengkap',
      it: 'Preghiera funebre (Salat al-Janaza): i 4 Takbir e invocazioni',
      nl: 'Het Djanazah-gebed: de 4 Takbiers en authentieke smeekbeden',
    },
    subtitleAr: 'كيف تُصلى صلاة الجنازة خطوة بخطوة بلا ركوع ولا سجود، بنصوص الأدعية الصحيحة للرجل والمرأة والطفل، وأحكام المسبوق.',
    subtitleEn: 'Standing funeral prayer step by step with all four Takbirs, authentic prayers for adults and children, and joining late.',
    quranEvidences: [
      {
        surah: 59,
        ayah: 10,
        surahNameAr: 'سورة الحشر',
        surahNameEn: 'Surah Al-Hashr',
        arabicText:
          'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَّحِيمٌ',
        translationEn:
          'Our Lord, forgive us and our brothers who preceded us in faith and put not in our hearts any resentment toward those who have believed. Our Lord, indeed You are Kind and Merciful.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'حفظ عوف بن مالك رضي الله عنه من دعاء النبي صلى الله عليه وسلم على جنازة: «اللهم اغفر له وارحمه وعافه واعفُ عنه، وأكرم نُزُله، ووسّع مُدخله، واغسله بالماء والثلج والبَرَد، ونقّه من الخطايا كما نقّيت الثوب الأبيض من الدنس، وأبدله داراً خيراً من داره، وأهلاً خيراً من أهله، وزوجاً خيراً من زوجه، وأدخله الجنة وأعذه من عذاب القبر ومن عذاب النار».',
      translationEn:
        'O Allah, forgive him, have mercy on him, pardon him, honor his resting place, widen his entrance, wash him with water, snow, and hail, cleanse him of sins as a white garment is cleansed, grant him a better home, admit him to Paradise, and protect him from the trial of the grave and the Fire.',
      narratorAr: 'عن عوف بن مالك رضي الله عنه',
      narratorEn: 'Narrated by Awf ibn Malik (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم (رقم ٩٦٣)',
      sourceEn: 'Sahih Muslim (#963)',
      gradeAr: 'صحيح',
      gradeEn: 'Authentic (Sahih)',
    },
    rulingTitleAr: 'صفة صلاة الجنازة بالتكبيرات الأربع خطوة بخطوة',
    rulingTitleEn: 'How to Perform Janazah Prayer (4 Takbirs)',
    steps: [
      {
        titleAr: '١. الشروط وموقف الإمام (تُصلى قياماً بلا ركوع ولا سجود)',
        titleEn: '1. Prerequisites & Standing Position',
        detailAr:
          'تُشترط لها الطهارة (الوضوء) واستقبال القبلة وستر العورة كسائر الصلوات. ويقف الإمام عند رأس الرجل وعند وسط المرأة، وتُسوّى الصفوف خلفه وتُستحب ثلاثة صفوف فأكثر.',
        detailEn:
          'Requires Wudu, Qiblah, and proper covering. It is performed entirely standing with no bowing or prostration; the Imam stands near the head of a man or middle of a woman.',
      },
      {
        titleAr: '٢. التكبيرة الأولى: قراءة سورة الفاتحة سراً',
        titleEn: '2. First Takbir: Recite Surah Al-Fatihah Silently',
        detailAr:
          'تقول «الله أكبر» رافعاً يديك، ثم تقرأ سورة الفاتحة سراً كاملة (بغير دعاء استفتاح طويل).',
        detailEn:
          'Say “Allahu Akbar,” fold your hands, and silently recite Surah Al-Fatihah.',
      },
      {
        titleAr: '٣. التكبيرة الثانية: الصلاة الإبراهيمية كاملة على النبي ﷺ',
        titleEn: '3. Second Takbir: Salawat Ibrahimiyyah',
        detailAr:
          'تكبّر «الله أكبر»، ثم تصلي على النبي ﷺ كما في التشهد: «اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد، وبارك على محمد وعلى آل محمد كما باركت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد».',
        detailEn:
          'Say “Allahu Akbar” and recite the full Salawat Ibrahimiyyah upon Prophet Muhammad ﷺ and his family.',
      },
      {
        titleAr: '٤. التكبيرة الثالثة: إخلاص الدعاء للميت (أو للطفل)',
        titleEn: '4. Third Takbir: Sincere Supplication for the Deceased',
        detailAr:
          'تكبّر «الله أكبر»، ثم تدعو للميت بصدق وإخلاص بالدعاء النبوي المأثور (المذكور أعلاه في الحديث، وتُؤَنّث الضمائر للمرأة: اللهم اغفر لها وارحمها...). وإن كان الميت طفلاً صغيراً يُدعى لوالديه: «اللهم اجعله فرطاً وذخراً لوالديه وشفيعاً مجاباً، اللهم ثقّل به موازينهما وأعظم به أجورهما».',
        detailEn:
          'Say “Allahu Akbar” and supplicate earnestly for the deceased using the Prophetic prayer above (adjusting pronouns for a woman; for a child, pray that the child be a reward and intercessor for their parents).',
      },
      {
        titleAr: '٥. التكبيرة الرابعة: دعاء يسير ثم التسليم',
        titleEn: '5. Fourth Takbir: Brief Supplication & Salam',
        detailAr:
          'تكبّر «الله أكبر»، وتقف برهة تدعو لنفسك وللمسلمين: «اللهم لا تحرمنا أجره ولا تفتنّا بعده واغفر لنا وله»، ثم تُسلّم عن يمينك (أو عن يمينك ويسارك). ومن فاته بعض التكبيرات يُكبّر مع الإمام ثم يقضي ما فاته متتابعاً قبل أن تُرفع الجنازة.',
        detailEn:
          'Say “Allahu Akbar,” pause briefly saying “O Allah, do not deprive us of his reward, do not test us after him, and forgive us and him,” then conclude with Salam. Latecomers complete missed Takbirs before the bier is lifted.',
      },
    ],
    madhhabNoteAr:
      'في قراءة الفاتحة بعد التكبيرة الأولى مذهب الجمهور (الشافعية والحنابلة وأهل الحديث)، وعند الحنفية والمالكية يُثني على الله أو يقرأ الفاتحة بنية الثناء والدعاء. والتسليمة الواحدة عن اليمين تجزئ عند الحنابلة والمالكية، والتسليمتان عند الحنفية والشافعية؛ وكلاهما صحيح لا إنكار فيه.',
    madhhabNoteEn:
      'Reciting Al-Fatihah after the first Takbir is the majority view, and concluding with either one Salam to the right or two Salams is valid across recognized Sunni schools.',
    editorialSummaryAr:
      'صلاة الجنازة من أعظم الشفاعات للميت؛ أربع تكبيرات قصيرة خاشعة: فاتحة، صلاة على النبي ﷺ، دعاء مخلص للميت، ثم تسليم — ولك بها قيراط من الأجر مثل جبل أُحُد.',
    editorialSummaryEn:
      'Janazah prayer is a concise, deeply moving intercession: four Takbirs—Al-Fatihah, Salawat, heartfelt prayer for the deceased, and Salam.',
    commonMistakesAr: [
      'الوقوف في صلاة الجنازة دون وضوء ظناً أنها مجرد دعاء؛ والصواب أنها صلاة يشترط لها الوضوء.',
      'الركوع أو السجود فيها؛ فصلاة الجنازة كلها قيام فقط.',
      'تضييع الدعاء المخلص للميت في التكبيرة الثالثة، وهو مقصود هذه الصلاة الأعظم.',
    ],
    commonMistakesEn: [
      'Joining Janazah prayer without Wudu; it is a formal Salah requiring Wudu.',
      'Bowing or prostrating—Janazah prayer is entirely standing.',
      'Skipping heartfelt prayer for the deceased after the third Takbir.',
    ],
    summaryByLocale: {
      ar: 'صفة صلاة الجنازة بالتكبيرات الأربع كاملة والأدعية المأثورة وأحكام المسبوق.',
      en: 'Step-by-step Janazah prayer with all 4 Takbirs and authentic Prophetic supplications.',
      fr: 'Prière funéraire complète avec les 4 Takbirs et invocations authentiques.',
      es: 'Oración fúnebre paso a paso con 4 Takbires y súplicas proféticas.',
      de: 'Vollständiges Totengebet mit allen 4 Takbiren und Bittgebeten.',
      tr: 'Dört tekbirli cenaze namazının kılınışı ve sahih duaları.',
      id: 'Panduan lengkap shalat jenazah 4 takbir beserta doa-doa shahih.',
      it: 'Preghiera funebre completa con i 4 Takbir e le invocazioni.',
      nl: 'Volledige uitleg van het Djanazah-gebed met de 4 Takbiers.',
    },
    references: [
      {
        bookAr: 'صحيح مسلم — كتاب الجنائز',
        bookEn: 'Sahih Muslim — Book of Funerals',
        authorAr: 'الإمام مسلم بن الحجاج',
        authorEn: 'Imam Muslim',
      },
      {
        bookAr: 'الأذكار — باب ما يقال في صلاة الجنازة',
        bookEn: 'Al-Adhkar — Supplications in Funeral Prayer',
        authorAr: 'الإمام النووي',
        authorEn: 'Imam al-Nawawi',
      },
    ],
    studioQuoteAr: '«اللهم اغفر له وارحمه وعافه واعفُ عنه وأكرم نُزُله ووسّع مُدخله» — صحيح مسلم',
    studioQuoteEn: '“O Allah, forgive him, have mercy on him, pardon him, honor his resting place, and widen his entrance.” — Sahih Muslim',
    keywords: ['صلاة الجنازة', 'التكبيرات الأربع', 'دعاء الميت', 'دعاء الجنازة', 'صلاة الغائب', 'القيراط', 'salat al janazah'],
  },

  {
    id: 'fiqh-burial-condolence',
    order: 10,
    moduleId: 'janazah',
    title: {
      ar: 'تشييع الجنازة والدفن والتعزية والصدقة الجارية وما ينفع الميت',
      en: 'Burial, Condolences & Ongoing Charity That Benefits the Deceased',
      fr: 'Enterrement, condoléances et œuvres qui profitent au défunt',
      es: 'Entierro, condolencias y obras que benefician al difunto',
      de: 'Beerdigung, Beileid & Taten, die dem Verstorbenen nützen',
      tr: 'Defin, Taziye Adabı ve Ölüye Fayda Veren Salih Ameller',
      id: 'Pemakaman, Takziah & Amal yang Sampai kepada Mayit',
      it: 'Sepoltura, condoglianze e opere benefiche per il defunto',
      nl: 'Begrafenis, condoleance en doorlopende liefdadigheid',
    },
    subtitleAr: 'آداب التشييع والدفن والدعاء عند القبر، وصناعة الطعام لأهل الميت، وما يصل الميت بيقين من الدعاء والصدقة الجارية.',
    subtitleEn: 'Dignified burial steps, offering condolences and food to the grieving family, and deeds that continually benefit the deceased.',
    quranEvidences: [
      {
        surah: 20,
        ayah: 55,
        surahNameAr: 'سورة طه',
        surahNameEn: 'Surah Ta-Ha',
        arabicText: 'مِنْهَا خَلَقْنَاكُمْ وَفِيهَا نُعِيدُكُمْ وَمِنْهَا نُخْرِجُكُمْ تَارَةً أُخْرَىٰ',
        translationEn: 'From the earth We created you, and into it We will return you, and from it We will extract you another time.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله صلى الله عليه وسلم: «إذا مات الإنسان انقطع عمله إلا من ثلاث: إلا من صدقة جارية، أو علم يُنتفع به، أو ولد صالح يدعو له».',
      translationEn:
        'When a human being passes away, all their deeds come to an end except three: ongoing charity, beneficial knowledge, or a righteous child who prays for them.',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'صحيح مسلم (رقم ١٦٣١)',
      sourceEn: 'Sahih Muslim (#1631)',
      gradeAr: 'صحيح',
      gradeEn: 'Authentic (Sahih)',
    },
    rulingTitleAr: 'آداب الدفن والتعزية والأعمال الواصلة للميت بيقين',
    rulingTitleEn: 'Burial Etiquette, Condolences & Lasting Gifts for the Deceased',
    steps: [
      {
        titleAr: '١. آداب التشييع والدفن والدعاء بالتثبيت',
        titleEn: '1. Procession, Burial & Praying for Steadfastness',
        detailAr:
          'يُشيَّع الميت بخشوع وصمت واعتبار. وعند إدخاله القبر يُوضع على شقّه الأيمن مستقبلاً القبلة ويُقال: «بسم الله وعلى ملة رسول الله». وبعد الفراغ من الدفن يقف المشيعون قليلاً ويدعون له بالتثبيت والمغفرة، لحديث عثمان رضي الله عنه: «استغفروا لأخيكم وسلوا له التثبيت فإنه الآن يُسأل» (أبو داود ٣٢٢١، صحيح).',
        detailEn:
          'Walk calmly in reflection. Place the deceased on the right side facing the Qiblah saying “In the Name of Allah and upon the way of the Messenger of Allah.” After burial, pause to pray for their forgiveness and steadfastness.',
      },
      {
        titleAr: '٢. التعزية المأثورة وصناعة الطعام لأهل الميت',
        titleEn: '2. Prophetic Condolence & Caring for the Grieving Family',
        detailAr:
          'أفضل صيغة للتعزية قوله ﷺ: «إن لله ما أخذ وله ما أعطى وكل شيء عنده بأجل مسمى، فلتصبر ولتحتسب» (البخاري ١٢٨٤). ومن أرقى السنن التي تُنسى أحياناً أن يصنع الجيران والأقارب الطعام لأهل الميت، لقوله ﷺ: «اصنعوا لآل جعفر طعاماً فإنه قد أتاهم أمر يشغلهم».',
        detailEn:
          'Offer gentle solace: “To Allah belongs what He took and what He gave; be patient and hope for reward.” A beautiful Sunnah is for neighbors and relatives to prepare meals for the bereaved household.',
      },
      {
        titleAr: '٣. ما يصل الميت من الأحياء بيقين',
        titleEn: '3. Deeds That Truly Benefit the Deceased',
        detailAr:
          'يصل الميت باتفاق العلماء: (١) الدعاء والاستغفار له باستمرار، (٢) الصدقة والصدقة الجارية عنه (كسقيا ماء أو مساعدة محتاج أو علاج مريض أو وقف نافع)، (٣) قضاء ديونه وصيام ما فاته بنذر أو حج الفريضة عنه، (٤) برّ أصدقاء الوالدين وصلة الرحم التي لا تُوصل إلا بهما.',
        detailEn:
          'Unanimously beneficial gifts include constant supplication and seeking forgiveness, charity and ongoing charity (water, medical aid, education), settling debts, performing obligatory Hajj on their behalf, and honoring their loved ones.',
      },
    ],
    madhhabNoteAr:
      'أجاز جمهور الفقهاء ودار الإفتاء المصرية إهداء ثواب قراءة القرآن للميت والدعاء عقبها بأن يهب الله مثل ثوابها له، مع اتفاق الكل على أن الدعاء المخلص والصدقة الجارية من أعظم وأثبت ما يُهدى للراحلين.',
    madhhabNoteEn:
      'Many jurists and Dar al-Ifta permit dedicating the reward of Quran recitation with prayer, while all unanimously agree that sincere Du’a and ongoing charity are the greatest gifts.',
    editorialSummaryAr:
      'لا ينقطع الحب بالموت؛ بل يستمر في دعوة صادقة كل يوم، وصدقة جارية تطفئ الغضب وتنير القبر، وبرّ يتواصل مع كل من أحبّهم الفقيد.',
    editorialSummaryEn:
      'Love does not end with death; it lives on through daily Du’a, ongoing charity, and honoring those our loved ones cared for.',
    commonMistakesAr: [
      'النياحة واللطم ورفع الصوت بالاعتراض على القدر؛ بينما دمع العين وحزن القلب رحمة مباحة بكى بها النبي ﷺ.',
      'تكليف أهل الميت مشقة السرادقات الباهظة وصناعة الولائم للضيوف في وقت حزنهم.',
      'نسيان سداد ديون الميت قبل توزيع الميراث، والدَّين مقدم شرعاً على الوصية والميراث.',
    ],
    commonMistakesEn: [
      'Wailing or objecting to Divine decree (natural tears and quiet grief are merciful and permitted).',
      'Burdening the grieving family with costly banquets instead of bringing food to them.',
      'Forgetting to settle debts before distributing the estate.',
    ],
    summaryByLocale: {
      ar: 'آداب التشييع والدفن والتعزية والصدقة الجارية وما يصل الميت بيقين.',
      en: 'Burial manners, Prophetic condolences, and ongoing charity for the deceased.',
      fr: 'Enterrement, condoléances prophétiques et aumône continue.',
      es: 'Entierro, condolencias y caridad continua para los fallecidos.',
      de: 'Beerdigung, Beileid und laufende Spenden für Verstorbene.',
      tr: 'Defin adabı, taziye ve ölüye ulaşan sadaka-i cariye.',
      id: 'Adab pemakaman, takziah, dan sedekah jariyah untuk almarhum.',
      it: 'Sepoltura, condoglianze e carità continua per i defunti.',
      nl: 'Begrafenisetiquette, condoleance en blijvende liefdadigheid.',
    },
    references: [
      {
        bookAr: 'صحيح البخاري وصحيح مسلم — كتاب الجنائز',
        bookEn: 'Sahih al-Bukhari & Sahih Muslim — Book of Funerals',
        authorAr: 'الإمامان البخاري ومسلم',
        authorEn: 'Imams al-Bukhari & Muslim',
      },
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في العزاء وما يصل الميت',
        bookEn: 'Dar al-Ifta Fatwas on Condolences & Ongoing Charity',
        authorAr: 'دار الإفتاء المصرية',
        authorEn: 'Dar al-Ifta al-Misriyyah',
      },
    ],
    linkedTool: 'inheritance',
    studioQuoteAr: '«إذا مات الإنسان انقطع عمله إلا من ثلاث: صدقة جارية، أو علم يُنتفع به، أو ولد صالح يدعو له» — صحيح مسلم',
    studioQuoteEn: '“When a person dies, their deeds end except three: ongoing charity, beneficial knowledge, or a righteous child who prays for them.” — Sahih Muslim',
    keywords: ['الدفن', 'العزاء', 'التعزية', 'الصدقة الجارية', 'ما ينفع الميت', 'الدعاء للميت', 'المقابر', 'condolence'],
  },

  // =========================================================================
  // MODULE 3: FAMILY, HALAL TRADE, ZAKAH & FASTING
  // =========================================================================
  {
    id: 'fiqh-marriage-family',
    order: 11,
    moduleId: 'family_muamalat',
    title: {
      ar: 'فقه الزواج وحقوق الزوجين والمودة والنفقة وصلة الرحم',
      en: 'Fiqh of Marriage, Mutual Rights, Mercy & Family Bonds',
      fr: 'Fiqh du mariage, droits mutuels, miséricorde et liens familiaux',
      es: 'Fiqh del matrimonio, derechos mutuos, misericordia y familia',
      de: 'Ehe-Fiqh, gegenseitige Rechte, Barmherzigkeit & Familie',
      tr: 'Evlilik Fıkhı, Eşlerin Hakları, Merhamet ve Sıla-i Rahim',
      id: 'Fiqih Pernikahan, Hak Suami-Istri, Nafkah & Silaturahmi',
      it: 'Fiqh del matrimonio, diritti reciproci e legami familiari',
      nl: 'Fiqh van het huwelijk, wederzijdse rechten en familiebanden',
    },
    subtitleAr: 'مقاصد الزواج وأركان العقد، والمعاشرة بالمعروف، ومعنى القوامة والنفقة، وبرّ الوالدين وإصلاح ذات البين.',
    subtitleEn: 'Objectives of marriage, mutual kindness, the true meaning of stewardship and financial care, honoring parents, and peaceful conflict resolution.',
    quranEvidences: [
      {
        surah: 30,
        ayah: 21,
        surahNameAr: 'سورة الروم',
        surahNameEn: 'Surah Ar-Rum',
        arabicText:
          'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
        translationEn:
          'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
      },
      {
        surah: 4,
        ayah: 19,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        arabicText: 'وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ',
        translationEn: 'And live with them in kindness.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله صلى الله عليه وسلم: «لا يَفْرَكْ مؤمنٌ مؤمنةً؛ إن كَرِهَ منها خُلُقاً رَضِيَ منها آخر»، وقال ﷺ: «خيركم خيركم لأهله وأنا خيركم لأهلي».',
      translationEn:
        'A believing man should not harbor hatred toward a believing woman; if he dislikes one trait in her, he will be pleased with another. And: “The best of you are those who are best to their families, and I am the best of you to my family.”',
      narratorAr: 'عن أبي هريرة وعائشة رضي الله عنهما',
      narratorEn: 'Narrated by Abu Hurayrah & Lady Aisha (may Allah be pleased with them)',
      sourceAr: 'صحيح مسلم (١٤٦٨) وسنن الترمذي (٣٨٩٥ — حديث صحيح)',
      sourceEn: 'Sahih Muslim (#1468) & Sunan al-Tirmidhi (#3895, Sahih)',
      gradeAr: 'صحيح',
      gradeEn: 'Authentic (Sahih)',
    },
    rulingTitleAr: 'أسس البيت المسلم وحقوق الزوجين بالمعروف',
    rulingTitleEn: 'Foundations of a Harmonious Muslim Home',
    steps: [
      {
        titleAr: '١. السكن والمودة والرحمة هما أصل الزواج',
        titleEn: '1. Tranquility, Affection & Mercy as the Core',
        detailAr:
          'يقوم الزواج الصحيح على الرضا التام والإيجاب والقبول والولي والشهود والصداق الميسّر، وغايته بناء سكن نفسي ورحمة متبادلة؛ وليس ميداناً للمغالبة أو فرض السيطرة.',
        detailEn:
          'Valid marriage rests on mutual consent, guardianship, witnesses, and a dignified Mahr—aimed at peace, affection, and mercy rather than domination.',
      },
      {
        titleAr: '٢. القوامة مسؤولية ورعاية ونفقة لا تسلّط',
        titleEn: '2. Stewardship Means Care & Responsibility, Not Tyranny',
        detailAr:
          'أوجب الله على الزوج النفقة والسكن وحسن المعاشرة والرفق والتشاور، وأوجب على الزوجة حفظ البيت والمودة والتعاون؛ ويُقدَّم الفضل والإحسان على مجرد التمسك بالحقوق الجافة.',
        detailEn:
          'Husbands are responsible for provision, shelter, gentleness, and consultation; wives nurture trust, warmth, and partnership—always elevating generosity over rigid score-keeping.',
      },
      {
        titleAr: '٣. حفظ الأسرار وإدارة الخلاف وبرّ الوالدين',
        titleEn: '3. Protecting Privacy, Resolving Conflict & Honoring Parents',
        detailAr:
          'من أصول استقرار البيوت حفظ أسرار الزوجين، وعدم التسرع بألفاظ الطلاق عند الغضب، والاستعانة بحكمين أمينين عند الشقاق، والعدل بين برّ الوالدين وحق البيت والزوجة.',
        detailEn:
          'Safeguard marital privacy, never utter hasty words of divorce in anger, seek wise mediation when needed, and balance honoring parents with fairness to one’s spouse.',
      },
    ],
    madhhabNoteAr:
      'تتفق المذاهب الأربعة على حرمة الإضرار بأي من الزوجين، وأن توثيق عقد الزواج والطلاق رسمياً من المصالح الشرعية المعتبرة التي تحفظ الحقوق والأنساب.',
    madhhabNoteEn:
      'All four schools forbid harming either spouse and endorse official documentation of marriage to protect family rights.',
    editorialSummaryAr:
      'خير معيار لنجاح التدين هو أخلاق الإنسان داخل بيته؛ فالكلمة الطيبة والرفق والتغافل عن الهفوات تصنع بيوتاً عامرة بالسكينة.',
    editorialSummaryEn:
      'True piety is measured first at home—through gentle words, patience, and overlooking minor flaws.',
    commonMistakesAr: [
      'المغالاة في تكاليف الزواج والمظاهر مما يعسّر الحلال على الشباب.',
      'استعمال لفظ الطلاق كيمين أو تهديد في الخلافات اليومية.',
      'إفشاء أسرار البيت الخاصة على وسائل التواصل أو للغرباء.',
    ],
    commonMistakesEn: [
      'Extravagant wedding costs that make marriage needlessly difficult.',
      'Using divorce expressions as casual threats during arguments.',
      'Exposing private marital matters publicly or online.',
    ],
    summaryByLocale: {
      ar: 'فقه الزواج وحقوق الزوجين ومعنى القوامة والنفقة وحل الخلافات الأسرية.',
      en: 'Foundations of marriage, mutual rights, fair provision, and family harmony.',
      fr: 'Fiqh du mariage, droits des époux et harmonie familiale.',
      es: 'Matrimonio, derechos mutuos, sustento y armonía del hogar.',
      de: 'Eherecht, gegenseitige Fürsorge und Harmonie in der Familie.',
      tr: 'Evlilik hukuku, eşlerin sorumlulukları ve aile huzuru.',
      id: 'Fiqih pernikahan, hak suami-istri, dan ketenteraman keluarga.',
      it: 'Matrimonio, diritti coniugali e armonia familiare.',
      nl: 'Huwelijksrecht, wederzijdse zorg en rust in het gezin.',
    },
    references: [
      {
        bookAr: 'فقه الأسرة — مركز الأزهر العالمي للفتوى',
        bookEn: 'Family Fiqh — Al-Azhar Global Fatwa Center',
        authorAr: 'مركز الأزهر العالمي للفتوى الإلكترونية',
        authorEn: 'Al-Azhar Global Fatwa Center',
      },
    ],
    studioQuoteAr: '«خيرُكم خيرُكم لأهله، وأنا خيرُكم لأهلي» — سنن الترمذي (صحيح)',
    studioQuoteEn: '“The best of you are those who are best to their families.” — Al-Tirmidhi (Sahih)',
    keywords: ['الزواج', 'حقوق الزوجين', 'النفقة', 'القوامة', 'الأسرة', 'بر الوالدين', 'صلة الرحم', 'marriage'],
  },

  {
    id: 'fiqh-halal-trade',
    order: 12,
    moduleId: 'family_muamalat',
    title: {
      ar: 'أحكام البيع والشراء الحلال والديون والأمانة وتحريم الغش والربا',
      en: 'Halal Trade, Debt Ethics, Honesty & Avoiding Fraud or Usury',
      fr: 'Commerce licite, dettes, honnêteté et interdiction de la fraude',
      es: 'Comercio lícito, deudas, honestidad y prohibición del fraude',
      de: 'Rechtmäßiger Handel, Schulden, Ehrlichkeit & Betrugsverbot',
      tr: 'Helal Ticaret, Borç Ahlakı, Emanet ve Faizden Sakınma',
      id: 'Jual Beli Halal, Adab Utang-Piutang & Larangan Curang/Riba',
      it: 'Commercio lecito, debiti, onestà e divieto di frode',
      nl: 'Eerlijke handel, schulden, betrouwbaarheid en verbod op bedrog',
    },
    subtitleAr: 'شروط البيع الصحيح، السماحة والصدق وبيان العيب، كتابة الديون، حقوق الأجير، وتحريم الغش والربا.',
    subtitleEn: 'Conditions of valid trade, honesty and disclosing defects, writing down debts, workers’ rights, and avoiding fraud and usury.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 275,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا',
        translationEn: 'Allah has permitted trade and has forbidden usury (riba).',
      },
      {
        surah: 4,
        ayah: 29,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        arabicText:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ',
        translationEn:
          'O you who have believed, do not consume one another’s wealth unjustly but only in lawful business by mutual consent.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله صلى الله عليه وسلم: «رحم الله رجلاً سمحاً إذا باع، وإذا اشترى، وإذا اقتضى»، وقال ﷺ: «من غشَّ فليس مني».',
      translationEn:
        'May Allah have mercy on a person who is lenient and generous when selling, when buying, and when collecting a debt. And: “Whoever deceives is not of me.”',
      narratorAr: 'عن جابر بن عبد الله وأبي هريرة رضي الله عنهما',
      narratorEn: 'Narrated by Jabir ibn Abdillah & Abu Hurayrah (may Allah be pleased with them)',
      sourceAr: 'صحيح البخاري (٢٠٧٦) وصحيح مسلم (١٠٢)',
      sourceEn: 'Sahih al-Bukhari (#2076) & Sahih Muslim (#102)',
      gradeAr: 'صحيح',
      gradeEn: 'Authentic (Sahih)',
    },
    rulingTitleAr: 'ضوابط الكسب الطيب والمعاملات المالية في الإسلام',
    rulingTitleEn: 'Core Principles of Ethical Trade & Lawful Earnings',
    steps: [
      {
        titleAr: '١. الصدق وبيان العيب والتراضي أساس البركة',
        titleEn: '1. Truthfulness, Transparency & Mutual Consent',
        detailAr:
          'البيع الصحيح يقوم على التراضي ووضوح السلعة والثمن، ويجب على البائع بيان أي عيب مؤثر في السلعة؛ فإن صدقا وبيّنا بُورك لهما في بيعهما، وإن كتما وكذبا مُحقت بركة بيعهما (متفق عليه).',
        detailEn:
          'Valid trade requires clarity of price and goods plus honest disclosure of defects; truthfulness brings blessing to both buyer and seller.',
      },
      {
        titleAr: '٢. توثيق الديون والوفاء بها وإمهال المعسر',
        titleEn: '2. Documenting Debts, Prompt Repayment & Mercy to the Struggling',
        detailAr:
          'أرشد القرآن في أطول آية (البقرة ٢٨٢) إلى كتابة الديون وتحديد الأجل حفظاً للحقوق ومنعاً للنزاع. ومماطلة القادر على السداد ظلم، بينما إنظار المعسر الصادق صدقة عظيمة.',
        detailEn:
          'The Quran advises documenting debts clearly to preserve trust. Delaying payment when able is unjust, while granting extra time to someone genuinely struggling is rewarded as charity.',
      },
      {
        titleAr: '٣. إتقان العمل وحقوق العمال والتحذير من الغش والربا',
        titleEn: '3. Excellence at Work, Fair Wages & Avoiding Fraud',
        detailAr:
          'يُحرَّم الغش التجاري، والرشوة، وتطفيف الميزان، والاحتكار الضار، وأكل أجر العامل أو تأخيره بغير حق، كما يُحرَّم استغلال حاجة الناس بالقروض الربوية.',
        detailEn:
          'Commercial deception, bribery, cheating measures, harmful hoarding, withholding fair wages, and exploitative usury are strictly prohibited.',
      },
    ],
    madhhabNoteAr:
      'الأصل في المعاملات والعقود الحديثة الإباحة ما لم تتضمن رباً أو غرراً فاحشاً أو غشاً أو ظلماً؛ وتُراجع المعاملات البنكية والاستثمارية الدقيقة لدى المجامع الفقهية ودار الإفتاء.',
    madhhabNoteEn:
      'Modern contracts are generally permissible unless they involve usury, severe ambiguity, deception, or injustice.',
    editorialSummaryAr:
      'اللقمة الحلال سبب لإجابة الدعاء وبركة الأولاد وراحة البال؛ والتاجر الصدوق الأمين مع النبيين والصديقين والشهداء.',
    editorialSummaryEn:
      'Lawful earnings bring answered prayers, blessed families, and peace of conscience.',
    commonMistakesAr: [
      'الحلف الكاذب لترويج السلعة؛ فاليمين الكاذبة مَمحقة للبركة.',
      'التهاون في رد الديون والأمانات أو المماطلة مع القدرة على السداد.',
    ],
    commonMistakesEn: [
      'Swearing false oaths to market products.',
      'Taking debt lightly or delaying repayment despite being able to pay.',
    ],
    summaryByLocale: {
      ar: 'أحكام البيع والشراء الحلال، كتابة الديون، الأمانة، وتحريم الغش والربا.',
      en: 'Ethical trade, transparent pricing, debt documentation, and lawful earnings.',
      fr: 'Commerce licite, documentation des dettes et honnêteté.',
      es: 'Comercio lícito, registro de deudas y ética laboral.',
      de: 'Ehrlicher Handel, Schuldenrecht und rechtmäßiger Erwerb.',
      tr: 'Helal ticaret, borçların yazılması ve kul hakkından sakınma.',
      id: 'Etika jual beli halal, pencatatan utang, dan rezeki berkah.',
      it: 'Commercio onesto, documentazione dei debiti e lavoro lecito.',
      nl: 'Eerlijke handel, schuldvastlegging en betrouwbaarheid.',
    },
    references: [
      {
        bookAr: 'فقه المعاملات المالية — فقه السنّة (المجلد الثالث)',
        bookEn: 'Fiqh of Financial Transactions — Fiqh al-Sunnah (Vol. 3)',
        authorAr: 'الشيخ السيد سابق',
        authorEn: 'Sheikh Sayyid Sabiq',
      },
    ],
    studioQuoteAr: '«رحم الله رجلاً سمحاً إذا باع، وإذا اشترى، وإذا اقتضى» — صحيح البخاري',
    studioQuoteEn: '“May Allah have mercy on a person who is generous when selling, buying, and collecting a debt.” — Sahih al-Bukhari',
    keywords: ['البيع والشراء', 'الكسب الحلال', 'الديون', 'الأمانة', 'الغش', 'الربا', 'المعاملات', 'halal trade'],
  },

  {
    id: 'fiqh-zakah-charity',
    order: 13,
    moduleId: 'family_muamalat',
    title: {
      ar: 'فقه الزكاة والصدقة ومصارفها الثمانية وزكاة المال والذهب',
      en: 'Fiqh of Zakah, Charity, Nisab & The Eight Recipients',
      fr: 'Fiqh de la Zakat, du Nisab et des huit bénéficiaires',
      es: 'Fiqh del Zakat, el Nisab y los ocho destinatarios',
      de: 'Fiqh der Zakat, Nisab-Grenze & die acht Empfängergruppen',
      tr: 'Zekât Fıkhı, Nisap Miktarı ve Sekiz Sarf Yeri',
      id: 'Fiqih Zakat, Nisab Emas/Harta & Delapan Asnaf',
      it: 'Fiqh della Zakat, Nisab e gli otto beneficiari',
      nl: 'Fiqh van Zakaat, Nisab en de acht ontvangers',
    },
    subtitleAr: 'شروط وجوب الزكاة والنصاب وحولان الحول، وزكاة المال والذهب والتجارة، والمصارف الثمانية في القرآن الكريم.',
    subtitleEn: 'Conditions of Zakah, Nisab threshold (85g gold), lunar year, savings and business assets, and the 8 Quranic categories.',
    quranEvidences: [
      {
        surah: 9,
        ayah: 60,
        surahNameAr: 'سورة التوبة',
        surahNameEn: 'Surah At-Tawbah',
        arabicText:
          'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ فَرِيضَةً مِّنَ اللَّهِ وَاللَّهُ عَلِيمٌ حَكِيمٌ',
        translationEn:
          'Zakah expenditures are only for the poor and for the needy and for those employed to collect it and for bringing hearts together and for freeing captives and for those in debt and for the cause of Allah and for the stranded traveler—an obligation imposed by Allah.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال النبيُّ صلى الله عليه وسلم لمعاذ بن جبل رضي الله عنه: «أعلِمْهم أن الله افترض عليهم صدقةً في أموالهم تُؤخذ من أغنيائهم وتُردّ على فقرائهم».',
      translationEn:
        'Inform them that Allah has obligated charity upon their wealth, to be taken from the well-off among them and returned to the poor among them.',
      narratorAr: 'عن ابن عباس رضي الله عنهما',
      narratorEn: 'Narrated by Ibn Abbas (may Allah be pleased with them both)',
      sourceAr: 'متفق عليه: صحيح البخاري (١٣٩٥) وصحيح مسلم (١٩)',
      sourceEn: 'Agreed Upon: Sahih al-Bukhari (#1395) & Sahih Muslim (#19)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    rulingTitleAr: 'كيف تحسب زكاة مالك وذهبك وتخرجها في مصارفها الصحيحة؟',
    rulingTitleEn: 'How to Calculate & Distribute Your Zakah Properly',
    steps: [
      {
        titleAr: '١. شروط وجوب الزكاة ومقدار النصاب',
        titleEn: '1. Conditions & Nisab Threshold',
        detailAr:
          'تجب الزكاة في المال النقدي والذهب والفضة وعروض التجارة إذا توافر شرطان: (١) بلوغ النصاب وهو ما يعادل قيمة ٨٥ جراماً من الذهب الخالص (عيار ٢٤) فائضاً عن الحاجات الأصلية والديون الحالّة، (٢) مرور عام هجري كامل (الحول). ومقدارها ربع العُشر أي ٢٫٥٪.',
        detailEn:
          'Zakah is obligatory on savings, gold/silver, and trade inventory when net zakatable wealth meets or exceeds the value of 85g of pure 24k gold and a full lunar year passes. The rate is 2.5%.',
      },
      {
        titleAr: '٢. حكم حُليّ المرأة المستعمل للزينة',
        titleEn: '2. Gold Jewelry Worn for Personal Adornment',
        detailAr:
          'يرى جمهور العلماء (المالكية والشافعية والحنابلة ودار الإفتاء المصرية) أنه لا زكاة في الذهب المُعدّ للزينة المباحة والاستعمال المعتاد للمرأة بلا إسراف؛ أما الذهب المُقتنى للادخار أو الاستثمار فتجب فيه الزكاة عند بلوغ النصاب والحول.',
        detailEn:
          'According to the majority of schools (Maliki, Shafi’i, Hanbali, and Dar al-Ifta), regularly worn personal jewelry is exempt, while gold kept for savings or investment is zakatable.',
      },
      {
        titleAr: '٣. المصارف الثمانية وأولوية الأقارب المحتاجين',
        titleEn: '3. The Eight Recipients & Prioritizing Needy Relatives',
        detailAr:
          'تُصرف الزكاة للفقراء والمساكين والغارمين (أصحاب الديون المعسرين) وبقية المصارف الثمانية في الآية. ولا تُعطى للأصول (الوالدين) ولا الفروع (الأولاد) لأن نفقتهم واجبة، بينما إعطاؤها للأقارب المحتاجين (كالأخ والأخت والعم والخال) فيه أجران: أجر الصدقة وأجر الصلة.',
        detailEn:
          'Give Zakah to the poor, needy, debt-burdened, and other Quranic categories. It cannot go to parents or children whom one must already support, while giving to eligible needy relatives earns double reward.',
      },
    ],
    madhhabNoteAr:
      'يرى الحنفية وجوب الزكاة في حُلي الذهب مطلقاً، والجمهور يعفون المستعمل المعتاد؛ ومن أراد الاحتياط أخرجها، ومن أخذ بقول الجمهور ودار الإفتاء فلا حرج عليه. وتجوز الزكاة عبر الحاسبة الشرعية مباشرة أدناه.',
    madhhabNoteEn:
      'Hanafi scholars include worn gold jewelry in Zakah while the majority exempt moderate personal jewelry; either respected position is grounded in scholarship.',
    editorialSummaryAr:
      'الزكاة طُهرةٌ للمال ونماءٌ وبركة وتكافل رحيم يغني الفقير ويُذهب الشحّ من القلب؛ ويمكنك حسابها بدقة فورية عبر حاسبة الزكاة في الزاهد.',
    editorialSummaryEn:
      'Zakah purifies wealth, grows blessings, and uplifts communities; use Al-Zahid’s built-in Zakah Calculator for instant accuracy.',
    commonMistakesAr: [
      'إخراج الزكاة للوالدين أو الأبناء مع أن نفقتهم واجبة من أصل المال.',
      'حساب الحول بالسنة الميلادية بدلاً من السنة الهجرية (وإذا حسب بالميلادية تُزاد النسبة قليلاً إلى ٢٫٥٧٧٪ احتياطاً).',
    ],
    commonMistakesEn: [
      'Giving Zakah to parents or children whom one is already obligated to support.',
      'Using a solar year instead of a lunar year without adjusting the percentage.',
    ],
    summaryByLocale: {
      ar: 'شروط الزكاة، النصاب ٨٥ جرام ذهب، حُلي المرأة، والمصارف الثمانية في القرآن.',
      en: 'Zakah conditions, 85g gold Nisab, personal jewelry note, and the 8 recipients.',
      fr: 'Règles de la Zakat, seuil du Nisab et les huit catégories de bénéficiaires.',
      es: 'Condiciones del Zakat, umbral Nisab y los ocho destinatarios.',
      de: 'Zakat-Voraussetzungen, Nisab-Grenze und die acht Empfängergruppen.',
      tr: 'Zekât şartları, nisap hesabı ve Kur’an’daki sekiz zekât sınıfı.',
      id: 'Syarat wajib zakat, nisab 85 gram emas, dan delapan asnaf.',
      it: 'Condizioni della Zakat, soglia Nisab e gli otto beneficiari.',
      nl: 'Voorwaarden van Zakaat, Nisab-drempel en de acht ontvangers.',
    },
    references: [
      {
        bookAr: 'فقه الزكاة وأحكامها — دار الإفتاء المصرية',
        bookEn: 'Fiqh of Zakah — Dar al-Ifta al-Misriyyah',
        authorAr: 'دار الإفتاء المصرية',
        authorEn: 'Dar al-Ifta al-Misriyyah',
      },
    ],
    linkedTool: 'zakah',
    studioQuoteAr: '«ما نَقَصَتْ صدقةٌ من مال» — صحيح مسلم',
    studioQuoteEn: '“Charity never decreases wealth.” — Sahih Muslim',
    keywords: ['الزكاة', 'زكاة المال', 'زكاة الذهب', 'النصاب', 'مصارف الزكاة', 'الصدقة', 'حلي المرأة', 'zakah'],
  },

  {
    id: 'fiqh-fasting-itikaf',
    order: 14,
    moduleId: 'family_muamalat',
    title: {
      ar: 'فقه الصيام والاعتكاف وليلة القدر وزكاة الفطر والمفطرات',
      en: 'Fiqh of Fasting, I’tikaf, Laylat al-Qadr & Zakat al-Fitr',
      fr: 'Fiqh du jeûne, I’tikaf, Nuit du Destin et Zakat al-Fitr',
      es: 'Fiqh del ayuno, I’tikaf, Laylat al-Qadr y Zakat al-Fitr',
      de: 'Fiqh des Fastens, I’tikaf, Laylat al-Qadr & Zakat al-Fitr',
      tr: 'Oruç Fıkhı, İtikâf, Kadir Gecesi ve Fıtır Sadakası',
      id: 'Fiqih Puasa, I’tikaf, Lailatul Qadar & Zakat Fitrah',
      it: 'Fiqh del digiuno, I’tikaf, Laylat al-Qadr e Zakat al-Fitr',
      nl: 'Fiqh van het vasten, I’tikaf, Laylat al-Qadr en Zakaat al-Fitr',
    },
    subtitleAr: 'أركان الصيام والنية، ما يُفطّر وما لا يُفطّر (القطرة والحقن والنسيان)، رخص المريض والمسافر، والاعتكاف وزكاة الفطر.',
    subtitleEn: 'Pillars of fasting, what breaks vs. does not break a fast (eye drops, non-nutritive injections, forgetfulness), exemptions, I’tikaf, and Zakat al-Fitr.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 183,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText:
          'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
        translationEn:
          'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.',
      },
    ],
    hadithEvidence: {
      arabicText:
        'قال رسول الله صلى الله عليه وسلم: «قال الله عز وجل: كل عمل ابن آدم له إلا الصيام فإنه لي وأنا أجزي به»، وقال ﷺ: «من نسي وهو صائم فأكل أو شرب فليتم صومه فإنما أطعمه الله وسقاه».',
      translationEn:
        'Allah the Exalted said: “Every deed of the son of Adam is for him except fasting; it is for Me and I shall reward for it.” And: “Whoever forgets while fasting and eats or drinks should complete their fast, for Allah has fed and given them drink.”',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (may Allah be pleased with him)',
      sourceAr: 'متفق عليه: صحيح البخاري (١٩٠٤، ١٩٣٣) وصحيح مسلم (١١٥١، ١١٥٥)',
      sourceEn: 'Agreed Upon: Sahih al-Bukhari (#1904, #1933) & Sahih Muslim (#1151, #1155)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    rulingTitleAr: 'ضوابط الصيام الصحيحة والمفطرات الطبية والاعتكاف وزكاة الفطر',
    rulingTitleEn: 'Essential Fasting Rules, Medical Clarity & Zakat al-Fitr',
    steps: [
      {
        titleAr: '١. أركان الصيام ورخص الفطر الشرعية',
        titleEn: '1. Pillars & Valid Exemptions',
        detailAr:
          'أركانه: النية (ولو من أول الشهر عند المالكية أو كل ليلة عند الجمهور)، والإمساك عن المفطرات من الفجر الصادق حتى غروب الشمس. ويُرخص الفطر للمريض مرضاً يُرجى برؤه وللمسافر وللحامل والمرضع عند المشقة مع القضاء لاحقاً، وللشيخ الكبير والمريض مرضاً مزمناً الفدية بإطعام مسكين عن كل يوم.',
        detailEn:
          'Fast with sincere intention from true dawn until sunset. The temporarily ill, travelers, and pregnant or nursing women facing hardship may break the fast and make up days later; the elderly or chronically ill pay Fidyah (feeding one person per day).',
      },
      {
        titleAr: '٢. ما لا يُفطّر الصائم (وفق دار الإفتاء والمجامع الفقهية)',
        titleEn: '2. Things That Do Not Break the Fast',
        detailAr:
          'لا يبطل الصيام بالأكل أو الشرب ناسياً، ولا بالحُقَن العلاجية غير المغذية (العضلية والوريدية وتحت الجلد كالأنسولين)، ولا بقطرة العين، ولا بالسواك ومعجون الأسنان مع الاحتراز من البلع، ولا بسحب عينة الدم للتحليل، ولا بالقيء الغالب غير المتعمد، ولا بالاغتسال للتبرد.',
        detailEn:
          'Fasting is not broken by forgetful eating/drinking, non-nutritive therapeutic injections (such as insulin), eye drops, careful brushing without swallowing, blood tests, involuntary vomiting, or cooling showers.',
      },
      {
        titleAr: '٣. الاعتكاف والعشر الأواخر وزكاة الفطر',
        titleEn: '3. I’tikaf, Last Ten Nights & Zakat al-Fitr',
        detailAr:
          'الاعتكاف سنة نبوية جميلة في العشر الأواخر من رمضان التماساً لليلة القدر، ويصح بأي قدر يتيسر من الوقت في المسجد. وتجب زكاة الفطر على كل مسلم عن نفسه وعمن يعول، ويجوز إخراجها طعاماً أو نقداً قيمةً على مذهب الحنفية ودار الإفتاء المصرية تيسيراً للفقير قبل صلاة العيد.',
        detailEn:
          'I’tikaf is a cherished Sunnah in the last ten nights seeking Laylat al-Qadr. Zakat al-Fitr is obligatory before Eid prayer and may be given as staple food or its cash value (Hanafi school & Dar al-Ifta) to best serve the needy.',
      },
    ],
    madhhabNoteAr:
      'أجاز الإمام أبو حنيفة وعمر بن عبد العزيز والحسن البصري ودار الإفتاء المصرية إخراج زكاة الفطر قيمةً نقدية لأنها أنفع للفقير في زماننا، بينما رأى الجمهور إخراجها من غالب قوت البلد؛ وكلاهما مجزئ ومقبول بإذن الله.',
    madhhabNoteEn:
      'Imam Abu Hanifah and Dar al-Ifta permit giving Zakat al-Fitr in cash value to better meet modern needs of the poor, while the majority give staple food; both are valid.',
    editorialSummaryAr:
      'المقصود الأعظم من الصيام هو تقوى الله وصفاء القلب وحفظ اللسان والرفق بالناس، وليس مجرد الجوع والعطش.',
    editorialSummaryEn:
      'The true purpose of fasting is God-consciousness, a serene heart, gentle speech, and compassion.',
    commonMistakesAr: [
      'إفطار من أكل أو شرب ناسياً؛ والصواب أن يتم صومه ولا قضاء عليه.',
      'تحمّل المريض ضرراً صحياً كبيراً رغم نهي الطبيب الثقة، والله يحب أن تُؤتى رخصه.',
      'تأخير زكاة الفطر إلى ما بعد صلاة العيد بغير عذر.',
    ],
    commonMistakesEn: [
      'Stopping the fast after accidentally eating or drinking out of forgetfulness.',
      'Risking serious medical harm despite trustworthy medical advice to break the fast.',
      'Delaying Zakat al-Fitr until after the Eid prayer without excuse.',
    ],
    summaryByLocale: {
      ar: 'أركان الصيام، المفطرات الطبية، رخص المريض والمسافر، والاعتكاف وزكاة الفطر.',
      en: 'Pillars of fasting, medical clarity, exemptions, I’tikaf, and Zakat al-Fitr.',
      fr: 'Règles du jeûne, clarifications médicales, I’tikaf et Zakat al-Fitr.',
      es: 'Reglas del ayuno, dudas médicas, I’tikaf y Zakat al-Fitr.',
      de: 'Fastenregeln, medizinische Hinweise, I’tikaf und Zakat al-Fitr.',
      tr: 'Oruç hükümleri, orucu bozmayan tıbbi durumlar, itikâf ve fitre.',
      id: 'Rukun puasa, hal yang tidak membatalkan puasa, i’tikaf, dan zakat fitrah.',
      it: 'Regole del digiuno, chiarimenti medici, I’tikaf e Zakat al-Fitr.',
      nl: 'Vastenregels, medische duidelijkheid, I’tikaf en Zakaat al-Fitr.',
    },
    references: [
      {
        bookAr: 'فقه الصيام والاعتكاف — دار الإفتاء المصرية والأزهر',
        bookEn: 'Fiqh of Fasting & I’tikaf — Dar al-Ifta & Al-Azhar',
        authorAr: 'دار الإفتاء المصرية ومركز الأزهر للفتوى',
        authorEn: 'Dar al-Ifta & Al-Azhar Fatwa Center',
      },
    ],
    linkedTool: 'traveler',
    studioQuoteAr: '«من نسي وهو صائم فأكل أو شرب فليتم صومه فإنما أطعمه الله وسقاه» — متفق عليه',
    studioQuoteEn: '“Whoever forgets while fasting and eats or drinks should complete their fast, for Allah has fed and given them drink.” — Agreed Upon',
    keywords: ['الصيام', 'المفطرات', 'الاعتكاف', 'ليلة القدر', 'زكاة الفطر', 'الحقن في رمضان', 'قطرة العين', 'fasting'],
  },
  ...FIQH_CONTEMPORARY_FINANCE_CHAPTERS,
  ...FIQH_MEDICAL_CHAPTERS,
];

export const FIQH_DAILY_CHAPTER_MAP: Record<string, FiqhDailyChapter> = Object.fromEntries(
  FIQH_DAILY_CHAPTERS.map((c) => [c.id, c])
);
