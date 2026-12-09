/**
 * Complete 8-Language Localization Dictionary for New Al-Zahid Modules
 * --------------------------------------------------------------------
 * Supports all 8 app locales:
 * AR (Arabic), EN (English), FR (French), NL (Dutch), DE (German),
 * TR (Turkish), ID (Indonesian), IT (Italian)
 */

import type { AppLocale } from './languages';

export interface NewFeaturesLocaleStrings {
  // Fiqh & Shariah section switcher
  fiqhSunnahTab: string;
  fiqhToolsTab: string;
  zakahShortTab: string;
  inheritanceShortTab: string;
  hajjShortTab: string;

  // Fiqh al-Sunnah Nested Book Index & Reader
  fiqhBookTitle: string;
  fiqhBookAuthor: string;
  fiqhIndexTab: string;
  fiqhQuizTab: string;
  fiqhSearchPlaceholder: string;
  fiqhSavedFilter: string;
  fiqhBackToIndex: string;
  fiqhPrevChapter: string;
  fiqhNextChapter: string;
  fiqhMarkRead: string;
  fiqhCompleted: string;
  fiqhAddNote: string;
  fiqhRulingsHeading: string;
  fiqhEvidencesHeading: string;
  fiqhMadhhabHeading: string;
  fiqhPracticalHeading: string;
  fiqhQuranProof: string;
  fiqhHadithProof: string;
  fiqhChaptersCount: string;
  fiqhVolumeLabels: Record<1 | 2 | 3, string>;
  fiqhBookLabels: Record<string, string>;

  // Fiqh Quiz
  quizTitle: string;
  quizSubtitle: string;
  quizCorrect: string;
  quizWrong: string;
  quizEvidenceLabel: string;
  quizNextBtn: string;
  quizRestartBtn: string;
  quizScoreLabel: string;

  // Quran Audio Bar & Sleep Timer
  bgPlayShort: string;
  bgPlayingShort: string;
  sleepTimerShort: string;
  sleepOff: string;
  sleepEndSurah: string;
  autoNextSurah: string;
  mushafShort: string;
  watchShort: string;
  listenShort: string;

  // Thematic Quran & Tadabbur Journal
  thematicTab: string;
  thematicTitle: string;
  thematicOpenMushaf: string;
  reflectBtn: string;
  journalTitle: string;
  journalNewBtn: string;
  journalSaveBtn: string;

  // 9:16 Daily WhatsApp Status Card
  statusCardTitle: string;
  statusCardSubtitle: string;
  statusAyahTab: string;
  statusHadithTab: string;
  statusFiqhTab: string;
  statusDownloadBtn: string;
  statusShareBtn: string;

  // Five Daily Habits Tracker
  habitsTitle: string;
  habitsSubtitle: string;
  habitsTodayLabel: string;
  habitsMonthLabel: string;
  habitsStreakLabel: string;
  habitsItems: [string, string, string, string, string];
}

export const NEW_FEATURES_LOCALES: Record<AppLocale, NewFeaturesLocaleStrings> = {
  ar: {
    fiqhSunnahTab: 'فقه السنّة',
    fiqhToolsTab: 'الزكاة والمواريث والحج',
    zakahShortTab: 'الزكاة',
    inheritanceShortTab: 'المواريث',
    hajjShortTab: 'الحج والعمرة',

    fiqhBookTitle: 'موسوعة فقه السنّة',
    fiqhBookAuthor: 'الشيخ السيد سابق · ٣ مجلدات · ١٢ كتاباً',
    fiqhIndexTab: 'فهرس الكتاب',
    fiqhQuizTab: 'اختبار فقه السنّة',
    fiqhSearchPlaceholder: 'ابحث في المسائل: الوضوء، سجود السهو، الربا...',
    fiqhSavedFilter: 'المحفوظات',
    fiqhBackToIndex: 'العودة لفهرس فقه السنّة',
    fiqhPrevChapter: 'الباب السابق',
    fiqhNextChapter: 'الباب التالي',
    fiqhMarkRead: 'علّم كمقروء',
    fiqhCompleted: 'تمت القراءة',
    fiqhAddNote: 'فائدة بدفتري',
    fiqhRulingsHeading: 'الأحكام والأركان التفصيلية',
    fiqhEvidencesHeading: 'الأدلة من الكتاب والسنّة الصحيحة',
    fiqhMadhhabHeading: 'أقوال المذاهب الأربعة والترجيح',
    fiqhPracticalHeading: 'فائدة عملية وتطبيق يومي',
    fiqhQuranProof: 'دليل من القرآن الكريم',
    fiqhHadithProof: 'دليل من السنّة النبوية',
    fiqhChaptersCount: 'أبواب',
    fiqhVolumeLabels: {
      1: 'المجلد الأول: فقه العبادات',
      2: 'المجلد الثاني: الأسرة والحدود والجنايات',
      3: 'المجلد الثالث: المعاملات والقضاء والسير',
    },
    fiqhBookLabels: {
      taharah: 'كتاب الطهارة',
      salah: 'كتاب الصلاة',
      zakah: 'كتاب الزكاة',
      siyam: 'كتاب الصيام',
      hajj: 'كتاب الحج والعمرة والأضحية',
      nikah: 'كتاب النكاح وحقوق الأسرة',
      'talaq-family': 'كتاب الفرقة والعدة والنفقة والحضانة',
      'jinayat-hudud': 'كتاب الجنايات والحدود وضوابطها',
      muamalat: 'كتاب البيوع والمعاملات المالية',
      'ayman-foods': 'كتاب الأيمان والنذور والأطعمة',
      'qada-justice': 'كتاب القضاء والشهادات والصلح',
      'siyar-covenants': 'كتاب السير والعهود والأخلاق',
    },

    quizTitle: 'اختبار ومسابقات فقه السنّة',
    quizSubtitle: 'أسئلة عملية في الطهارة والصلاة والصيام والزكاة والمعاملات مع الدليل الشرعي',
    quizCorrect: 'إجابة صحيحة — أحسنت!',
    quizWrong: 'إجابة غير دقيقة — راجع الدليل:',
    quizEvidenceLabel: 'الدليل والتوضيح:',
    quizNextBtn: 'السؤال التالي',
    quizRestartBtn: 'إعادة الاختبار',
    quizScoreLabel: 'النتيجة',

    bgPlayShort: 'تشغيل بالخلفية',
    bgPlayingShort: 'يعمل بالخلفية',
    sleepTimerShort: 'مؤقت النوم',
    sleepOff: 'مؤقت النوم',
    sleepEndSurah: 'نهاية السورة',
    autoNextSurah: 'الانتقال التلقائي للسورة التالية',
    mushafShort: 'المصحف',
    watchShort: 'مشاهدة',
    listenShort: 'استماع',

    thematicTab: 'البحث الموضوعي',
    thematicTitle: 'البحث الموضوعي في القرآن الكريم',
    thematicOpenMushaf: 'افتح الآية في المصحف',
    reflectBtn: 'خاطرة',
    journalTitle: 'دفتر الخواطر والتدبّر الشخصي',
    journalNewBtn: 'خاطرة جديدة',
    journalSaveBtn: 'حفظ الخاطرة',

    statusCardTitle: 'بطاقة حالة واتساب اليومية (9:16)',
    statusCardSubtitle: 'آية أو حديث أو فائدة فقهية جاهزة للنشر كحالة واتساب وإنستجرام بضغطة واحدة',
    statusAyahTab: 'آية اليوم',
    statusHadithTab: 'حديث اليوم',
    statusFiqhTab: 'فائدة فقهية',
    statusDownloadBtn: 'تحميل الصورة 9:16',
    statusShareBtn: 'مشاركة كحالة',

    habitsTitle: 'مُتتبّع العادات الإيمانية الخمس',
    habitsSubtitle: 'جدول محاسبة هادئ لمتابعة وردك اليومي وإحصائيتك الشهرية بدون ضغط',
    habitsTodayLabel: 'إنجاز اليوم',
    habitsMonthLabel: 'معدل آخر ٣٠ يوماً',
    habitsStreakLabel: 'أيام متتالية',
    habitsItems: [
      'الصلوات الخمس في وقتها',
      'السنن الرواتب وصلاة الوتر',
      'ورد القرآن الكريم اليومي',
      'أذكار الصباح والمساء',
      'قيام الليل أو صدقة يومية',
    ],
  },

  en: {
    fiqhSunnahTab: 'Fiqh al-Sunnah',
    fiqhToolsTab: 'Zakah, Wills & Hajj',
    zakahShortTab: 'Zakah',
    inheritanceShortTab: 'Inheritance',
    hajjShortTab: 'Hajj & Umrah',

    fiqhBookTitle: 'Fiqh al-Sunnah Encyclopedia',
    fiqhBookAuthor: 'Sheikh Sayyid Sabiq · 3 Volumes · 12 Books',
    fiqhIndexTab: 'Book Index',
    fiqhQuizTab: 'Fiqh Quiz',
    fiqhSearchPlaceholder: 'Search rulings: Wudu, Prayer, Zakah, Riba...',
    fiqhSavedFilter: 'Saved',
    fiqhBackToIndex: 'Back to Fiqh al-Sunnah Index',
    fiqhPrevChapter: 'Previous Chapter',
    fiqhNextChapter: 'Next Chapter',
    fiqhMarkRead: 'Mark Read',
    fiqhCompleted: 'Completed',
    fiqhAddNote: 'Save Note',
    fiqhRulingsHeading: 'Detailed Rulings & Conditions',
    fiqhEvidencesHeading: 'Quran & Authentic Sunnah Evidences',
    fiqhMadhhabHeading: 'Four Schools & Scholarly Synthesis',
    fiqhPracticalHeading: 'Practical Everyday Guidance',
    fiqhQuranProof: 'Quranic Evidence',
    fiqhHadithProof: 'Prophetic Hadith',
    fiqhChaptersCount: 'chapters',
    fiqhVolumeLabels: {
      1: 'Volume 1: Jurisprudence of Worship',
      2: 'Volume 2: Family Law & Legal Safeguards',
      3: 'Volume 3: Transactions, Judiciary & Ethics',
    },
    fiqhBookLabels: {
      taharah: 'Book of Purification (Taharah)',
      salah: 'Book of Prayer (Salah)',
      zakah: 'Book of Zakah',
      siyam: 'Book of Fasting (Siyam)',
      hajj: 'Book of Hajj, Umrah & Udhiyah',
      nikah: 'Book of Marriage & Family Rights',
      'talaq-family': 'Book of Divorce, Iddah & Custody',
      'jinayat-hudud': 'Book of Legal Safeguards & Hudud',
      muamalat: 'Book of Sales & Financial Contracts',
      'ayman-foods': 'Book of Oaths, Vows & Lawful Foods',
      'qada-justice': 'Book of Judiciary & Mediation',
      'siyar-covenants': 'Book of Covenants & Coexistence',
    },

    quizTitle: 'Interactive Fiqh al-Sunnah Quiz',
    quizSubtitle: 'Practical everyday jurisprudence questions with instant proof & explanation',
    quizCorrect: 'Correct answer — well done!',
    quizWrong: 'Not quite — review the evidence:',
    quizEvidenceLabel: 'Evidence & Explanation:',
    quizNextBtn: 'Next Question',
    quizRestartBtn: 'Restart Quiz',
    quizScoreLabel: 'Score',

    bgPlayShort: 'Background',
    bgPlayingShort: 'Playing',
    sleepTimerShort: 'Sleep Timer',
    sleepOff: 'Sleep Timer',
    sleepEndSurah: 'End of Surah',
    autoNextSurah: 'Auto-next Surah',
    mushafShort: 'Mushaf',
    watchShort: 'Watch',
    listenShort: 'Listen',

    thematicTab: 'Thematic',
    thematicTitle: 'Thematic Search Tree of the Noble Quran',
    thematicOpenMushaf: 'Open in Mushaf',
    reflectBtn: 'Reflect',
    journalTitle: 'Personal Tadabbur & Reflection Journal',
    journalNewBtn: 'New Reflection',
    journalSaveBtn: 'Save Reflection',

    statusCardTitle: 'Daily WhatsApp Status Card (9:16)',
    statusCardSubtitle: 'Vertical 1080×1920 daily Verse, Hadith, or Fiqh wisdom ready to share in one tap',
    statusAyahTab: 'Daily Verse',
    statusHadithTab: 'Daily Hadith',
    statusFiqhTab: 'Fiqh Wisdom',
    statusDownloadBtn: 'Download 9:16 PNG',
    statusShareBtn: 'Share Status',

    habitsTitle: 'Five Daily Worship Habits Tracker',
    habitsSubtitle: 'A calm daily reflection log with a gentle 30-day progress view',
    habitsTodayLabel: 'Today',
    habitsMonthLabel: '30-Day Rate',
    habitsStreakLabel: 'Day Streak',
    habitsItems: [
      'Five Daily Prayers on Time',
      'Sunnah Rawatib & Witr Prayer',
      'Daily Quran Recitation',
      'Morning & Evening Adhkar',
      'Night Prayer or Daily Charity',
    ],
  },

  fr: {
    fiqhSunnahTab: 'Fiqh as-Sunnah',
    fiqhToolsTab: 'Zakat, Héritage & Hajj',
    zakahShortTab: 'Zakat',
    inheritanceShortTab: 'Héritage',
    hajjShortTab: 'Hajj & Omra',

    fiqhBookTitle: 'Encyclopédie Fiqh as-Sunnah',
    fiqhBookAuthor: 'Cheikh Sayyid Sabiq · 3 Volumes · 12 Livres',
    fiqhIndexTab: 'Sommaire',
    fiqhQuizTab: 'Quiz Fiqh',
    fiqhSearchPlaceholder: 'Rechercher : ablutions, prière, zakat...',
    fiqhSavedFilter: 'Favoris',
    fiqhBackToIndex: 'Retour au sommaire',
    fiqhPrevChapter: 'Précédent',
    fiqhNextChapter: 'Suivant',
    fiqhMarkRead: 'Marquer lu',
    fiqhCompleted: 'Lu',
    fiqhAddNote: 'Noter',
    fiqhRulingsHeading: 'Règles et conditions détaillées',
    fiqhEvidencesHeading: 'Preuves du Coran et de la Sunnah',
    fiqhMadhhabHeading: 'Avis des écoles juridiques',
    fiqhPracticalHeading: 'Conseil pratique quotidien',
    fiqhQuranProof: 'Preuve coranique',
    fiqhHadithProof: 'Hadith prophétique',
    fiqhChaptersCount: 'chapitres',
    fiqhVolumeLabels: {
      1: 'Volume 1 : Jurisprudence des adorations',
      2: 'Volume 2 : Famille et principes juridiques',
      3: 'Volume 3 : Transactions, justice et éthique',
    },
    fiqhBookLabels: {
      taharah: 'Livre de la Purification',
      salah: 'Livre de la Prière',
      zakah: 'Livre de la Zakat',
      siyam: 'Livre du Jeûne',
      hajj: 'Livre du Hajj, Omra et Sacrifice',
      nikah: 'Livre du Mariage et de la Famille',
      'talaq-family': 'Livre du Divorce, Idda et Garde',
      'jinayat-hudud': 'Livre des Garanties Juridiques',
      muamalat: 'Livre des Ventes et Contrats',
      'ayman-foods': 'Livre des Serments et Aliments',
      'qada-justice': 'Livre de la Justice et Médiation',
      'siyar-covenants': 'Livre des Pactes et Coexistence',
    },

    quizTitle: 'Quiz interactif Fiqh as-Sunnah',
    quizSubtitle: 'Questions pratiques avec preuves du Coran et de la Sunnah',
    quizCorrect: 'Bonne réponse — bravo !',
    quizWrong: 'Réponse inexacte — voici la preuve :',
    quizEvidenceLabel: 'Preuve et explication :',
    quizNextBtn: 'Suivant',
    quizRestartBtn: 'Recommencer',
    quizScoreLabel: 'Score',

    bgPlayShort: 'Arrière-plan',
    bgPlayingShort: 'En cours',
    sleepTimerShort: 'Minuterie',
    sleepOff: 'Minuterie',
    sleepEndSurah: 'Fin sourate',
    autoNextSurah: 'Sourate suivante auto',
    mushafShort: 'Mushaf',
    watchShort: 'Vidéo',
    listenShort: 'Écouter',

    thematicTab: 'Thèmes',
    thematicTitle: 'Arbre thématique du Noble Coran',
    thematicOpenMushaf: 'Ouvrir dans le Mushaf',
    reflectBtn: 'Note',
    journalTitle: 'Journal personnel de méditation',
    journalNewBtn: 'Nouvelle note',
    journalSaveBtn: 'Enregistrer',

    statusCardTitle: 'Carte Statut WhatsApp du jour (9:16)',
    statusCardSubtitle: 'Verset, Hadith ou sagesse au format vertical prêt à partager',
    statusAyahTab: 'Verset du jour',
    statusHadithTab: 'Hadith du jour',
    statusFiqhTab: 'Fiqh du jour',
    statusDownloadBtn: 'Télécharger 9:16',
    statusShareBtn: 'Partager',

    habitsTitle: 'Suivi des 5 habitudes spirituelles',
    habitsSubtitle: 'Tableau calme de suivi quotidien et bilan sur 30 jours',
    habitsTodayLabel: 'Aujourd’hui',
    habitsMonthLabel: '30 jours',
    habitsStreakLabel: 'Jours suivis',
    habitsItems: [
      'Les 5 prières à l’heure',
      'Prières Sunnah et Witr',
      'Lecture quotidienne du Coran',
      'Invocations matin et soir',
      'Prière nocturne ou aumône',
    ],
  },

  nl: {
    fiqhSunnahTab: 'Fiqh as-Soennah',
    fiqhToolsTab: 'Zakaat, Erfrecht & Hadj',
    zakahShortTab: 'Zakaat',
    inheritanceShortTab: 'Erfrecht',
    hajjShortTab: 'Hadj & Oemrah',

    fiqhBookTitle: 'Fiqh as-Soennah Encyclopedie',
    fiqhBookAuthor: 'Sjeik Sayyid Sabiq · 3 Delen · 12 Boeken',
    fiqhIndexTab: 'Inhoud',
    fiqhQuizTab: 'Fiqh Quiz',
    fiqhSearchPlaceholder: 'Zoek: woedoe, gebed, zakaat, handel...',
    fiqhSavedFilter: 'Opgeslagen',
    fiqhBackToIndex: 'Terug naar inhoud',
    fiqhPrevChapter: 'Vorige',
    fiqhNextChapter: 'Volgende',
    fiqhMarkRead: 'Gelezen',
    fiqhCompleted: 'Voltooid',
    fiqhAddNote: 'Notitie',
    fiqhRulingsHeading: 'Gedetailleerde regels en voorwaarden',
    fiqhEvidencesHeading: 'Bewijzen uit Koran en Soennah',
    fiqhMadhhabHeading: 'Vier wetscholen en samenvatting',
    fiqhPracticalHeading: 'Praktisch dagelijks advies',
    fiqhQuranProof: 'Koranbewijs',
    fiqhHadithProof: 'Profetische Hadith',
    fiqhChaptersCount: 'hoofdstukken',
    fiqhVolumeLabels: {
      1: 'Deel 1: Aanbidding (Ibadaat)',
      2: 'Deel 2: Familierecht & Rechtsprincipes',
      3: 'Deel 3: Transacties, Rechtspraak & Ethiek',
    },
    fiqhBookLabels: {
      taharah: 'Boek van Reinheid',
      salah: 'Boek van het Gebed',
      zakah: 'Boek van Zakaat',
      siyam: 'Boek van het Vasten',
      hajj: 'Boek van Hadj, Oemrah & Offer',
      nikah: 'Boek van Huwelijk & Gezin',
      'talaq-family': 'Boek van Echtscheiding & Zorg',
      'jinayat-hudud': 'Boek van Juridische Waarborgen',
      muamalat: 'Boek van Handel & Contracten',
      'ayman-foods': 'Boek van Eden & Voedsel',
      'qada-justice': 'Boek van Rechtspraak & Bemiddeling',
      'siyar-covenants': 'Boek van Verdragen & Ethiek',
    },

    quizTitle: 'Interactieve Fiqh as-Soennah Quiz',
    quizSubtitle: 'Praktische vragen met direct bewijs uit Koran en Soennah',
    quizCorrect: 'Juist antwoord — goed gedaan!',
    quizWrong: 'Niet juist — bekijk het bewijs:',
    quizEvidenceLabel: 'Bewijs & uitleg:',
    quizNextBtn: 'Volgende',
    quizRestartBtn: 'Opnieuw',
    quizScoreLabel: 'Score',

    bgPlayShort: 'Achtergrond',
    bgPlayingShort: 'Speelt',
    sleepTimerShort: 'Slaaptimer',
    sleepOff: 'Slaaptimer',
    sleepEndSurah: 'Einde Soerah',
    autoNextSurah: 'Automatisch volgende Soerah',
    mushafShort: 'Mushaf',
    watchShort: 'Kijk',
    listenShort: 'Luister',

    thematicTab: 'Thema’s',
    thematicTitle: 'Thematisch zoeken in de Edele Koran',
    thematicOpenMushaf: 'Open in Mushaf',
    reflectBtn: 'Reflectie',
    journalTitle: 'Persoonlijk Tadabbur-dagboek',
    journalNewBtn: 'Nieuwe notitie',
    journalSaveBtn: 'Opslaan',

    statusCardTitle: 'Dagelijkse WhatsApp Statuskaart (9:16)',
    statusCardSubtitle: 'Verticale kaart met vers, hadith of fiqh-wijsheid klaar om te delen',
    statusAyahTab: 'Vers',
    statusHadithTab: 'Hadith',
    statusFiqhTab: 'Fiqh',
    statusDownloadBtn: 'Download 9:16',
    statusShareBtn: 'Delen',

    habitsTitle: 'Vijf Dagelijkse Aanbiddingsgewoonten',
    habitsSubtitle: 'Rustige dagelijkse zelfreflectie met 30-dagen overzicht',
    habitsTodayLabel: 'Vandaag',
    habitsMonthLabel: '30 dagen',
    habitsStreakLabel: 'Reeks',
    habitsItems: [
      'Vijf dagelijkse gebeden op tijd',
      'Soennah-gebeden en Witr',
      'Dagelijkse Koranrecitatie',
      'Ochtend- en avond-adhkaar',
      'Nachtgebed of dagelijkse liefdadigheid',
    ],
  },

  de: {
    fiqhSunnahTab: 'Fiqh as-Sunnah',
    fiqhToolsTab: 'Zakat, Erbe & Hadsch',
    zakahShortTab: 'Zakat',
    inheritanceShortTab: 'Erbrecht',
    hajjShortTab: 'Hadsch & Umra',

    fiqhBookTitle: 'Fiqh as-Sunnah Enzyklopädie',
    fiqhBookAuthor: 'Scheich Sayyid Sabiq · 3 Bände · 12 Bücher',
    fiqhIndexTab: 'Inhaltsverzeichnis',
    fiqhQuizTab: 'Fiqh-Quiz',
    fiqhSearchPlaceholder: 'Suchen: Wudu, Gebet, Zakat, Handel...',
    fiqhSavedFilter: 'Gespeichert',
    fiqhBackToIndex: 'Zurück zum Verzeichnis',
    fiqhPrevChapter: 'Zurück',
    fiqhNextChapter: 'Weiter',
    fiqhMarkRead: 'Als gelesen',
    fiqhCompleted: 'Gelesen',
    fiqhAddNote: 'Notiz',
    fiqhRulingsHeading: 'Detaillierte Bestimmungen',
    fiqhEvidencesHeading: 'Beweise aus Koran & Sunnah',
    fiqhMadhhabHeading: 'Vier Rechtsschulen & Einordnung',
    fiqhPracticalHeading: 'Praktischer Alltagshinweis',
    fiqhQuranProof: 'Koranbeweis',
    fiqhHadithProof: 'Prophetischer Hadith',
    fiqhChaptersCount: 'Kapitel',
    fiqhVolumeLabels: {
      1: 'Band 1: Gottesdienst (Ibadat)',
      2: 'Band 2: Familienrecht & Rechtsgrundsätze',
      3: 'Band 3: Handel, Justiz & Ethik',
    },
    fiqhBookLabels: {
      taharah: 'Buch der Reinheit',
      salah: 'Buch des Gebets',
      zakah: 'Buch der Zakat',
      siyam: 'Buch des Fastens',
      hajj: 'Buch von Hadsch, Umra & Opfer',
      nikah: 'Buch der Ehe & Familie',
      'talaq-family': 'Buch von Scheidung & Sorgerecht',
      'jinayat-hudud': 'Buch der Rechtsgarantien',
      muamalat: 'Buch des Handels & der Verträge',
      'ayman-foods': 'Buch der Eide & Speisen',
      'qada-justice': 'Buch der Justiz & Schlichtung',
      'siyar-covenants': 'Buch der Verträge & Koexistenz',
    },

    quizTitle: 'Interaktives Fiqh as-Sunnah Quiz',
    quizSubtitle: 'Alltagsfragen mit direktem Beweis aus Koran & Sunnah',
    quizCorrect: 'Richtig — sehr gut!',
    quizWrong: 'Nicht ganz — siehe Beweis:',
    quizEvidenceLabel: 'Beweis & Erklärung:',
    quizNextBtn: 'Nächste Frage',
    quizRestartBtn: 'Neu starten',
    quizScoreLabel: 'Ergebnis',

    bgPlayShort: 'Hintergrund',
    bgPlayingShort: 'Läuft',
    sleepTimerShort: 'Schlaftimer',
    sleepOff: 'Schlaftimer',
    sleepEndSurah: 'Sure-Ende',
    autoNextSurah: 'Nächste Sure automatisch',
    mushafShort: 'Mushaf',
    watchShort: 'Video',
    listenShort: 'Hören',

    thematicTab: 'Themen',
    thematicTitle: 'Thematische Koransuche',
    thematicOpenMushaf: 'Im Mushaf öffnen',
    reflectBtn: 'Notiz',
    journalTitle: 'Persönliches Tadabbur-Tagebuch',
    journalNewBtn: 'Neue Notiz',
    journalSaveBtn: 'Speichern',

    statusCardTitle: 'Tägliche WhatsApp-Statuskarte (9:16)',
    statusCardSubtitle: 'Hochformat-Karte mit Vers, Hadith oder Fiqh-Impuls zum Teilen',
    statusAyahTab: 'Vers',
    statusHadithTab: 'Hadith',
    statusFiqhTab: 'Fiqh',
    statusDownloadBtn: '9:16 speichern',
    statusShareBtn: 'Teilen',

    habitsTitle: 'Fünf tägliche Glaubensgewohnheiten',
    habitsSubtitle: 'Ruhige tägliche Selbstreflexion mit 30-Tage-Übersicht',
    habitsTodayLabel: 'Heute',
    habitsMonthLabel: '30 Tage',
    habitsStreakLabel: 'Serie',
    habitsItems: [
      'Fünf Pflichtgebete pünktlich',
      'Sunnah-Gebete & Witr',
      'Tägliche Koranlesung',
      'Morgen- & Abend-Adhkar',
      'Nachtgebet oder tägliche Spende',
    ],
  },

  tr: {
    fiqhSunnahTab: 'Fıkhu’s-Sünne',
    fiqhToolsTab: 'Zekat, Miras & Hac',
    zakahShortTab: 'Zekat',
    inheritanceShortTab: 'Miras',
    hajjShortTab: 'Hac & Umre',

    fiqhBookTitle: 'Fıkhu’s-Sünne Ansiklopedisi',
    fiqhBookAuthor: 'Şeyh Seyyid Sâbık · 3 Cilt · 12 Kitap',
    fiqhIndexTab: 'Fihrist',
    fiqhQuizTab: 'Fıkıh Testi',
    fiqhSearchPlaceholder: 'Ara: abdest, namaz, zekat, ticaret...',
    fiqhSavedFilter: 'Kayıtlı',
    fiqhBackToIndex: 'Fihriste Dön',
    fiqhPrevChapter: 'Önceki',
    fiqhNextChapter: 'Sonraki',
    fiqhMarkRead: 'Okundu',
    fiqhCompleted: 'Tamamlandı',
    fiqhAddNote: 'Not Al',
    fiqhRulingsHeading: 'Ayrıntılı Hükümler ve Şartlar',
    fiqhEvidencesHeading: 'Kur’an ve Sahih Sünnet Delilleri',
    fiqhMadhhabHeading: 'Dört Mezhep ve Değerlendirme',
    fiqhPracticalHeading: 'Günlük Uygulama Notu',
    fiqhQuranProof: 'Kur’an Delili',
    fiqhHadithProof: 'Hadis-i Şerif',
    fiqhChaptersCount: 'bölüm',
    fiqhVolumeLabels: {
      1: '1. Cilt: İbadetler Fıkhı',
      2: '2. Cilt: Aile Hukuku ve İlkeler',
      3: '3. Cilt: Muamelat, Yargı ve Ahlak',
    },
    fiqhBookLabels: {
      taharah: 'Taharet (Temizlik) Kitabı',
      salah: 'Namaz Kitabı',
      zakah: 'Zekat Kitabı',
      siyam: 'Oruç Kitabı',
      hajj: 'Hac, Umre ve Kurban Kitabı',
      nikah: 'Nikah ve Aile Hakları Kitabı',
      'talaq-family': 'Boşanma, İddet ve Nafaka Kitabı',
      'jinayat-hudud': 'Hukuki Güvenceler Kitabı',
      muamalat: 'Alışveriş ve Finans Kitabı',
      'ayman-foods': 'Yemin, Adak ve Yiyecekler Kitabı',
      'qada-justice': 'Yargı ve Uzlaşma Kitabı',
      'siyar-covenants': 'Ahitler ve Birlikte Yaşama Kitabı',
    },

    quizTitle: 'Fıkhu’s-Sünne Etkileşimli Testi',
    quizSubtitle: 'Kur’an ve Sünnet delilleriyle günlük fıkıh soruları',
    quizCorrect: 'Doğru cevap — tebrikler!',
    quizWrong: 'Yanlış — delile göz atın:',
    quizEvidenceLabel: 'Delil ve Açıklama:',
    quizNextBtn: 'Sonraki Soru',
    quizRestartBtn: 'Tekrar Başla',
    quizScoreLabel: 'Puan',

    bgPlayShort: 'Arka Plan',
    bgPlayingShort: 'Çalıyor',
    sleepTimerShort: 'Uyku Zamanı',
    sleepOff: 'Uyku Zamanı',
    sleepEndSurah: 'Sure Sonu',
    autoNextSurah: 'Sonraki sureye otomatik geç',
    mushafShort: 'Mushaf',
    watchShort: 'İzle',
    listenShort: 'Dinle',

    thematicTab: 'Konular',
    thematicTitle: 'Kur’an-ı Kerim Konulu Arama',
    thematicOpenMushaf: 'Mushaf’ta Aç',
    reflectBtn: 'Not',
    journalTitle: 'Kişisel Tefekkür Defterim',
    journalNewBtn: 'Yeni Not',
    journalSaveBtn: 'Kaydet',

    statusCardTitle: 'Günlük WhatsApp Durum Kartı (9:16)',
    statusCardSubtitle: 'Paylaşıma hazır dikey ayet, hadis veya fıkıh kartı',
    statusAyahTab: 'Günün Ayeti',
    statusHadithTab: 'Günün Hadisi',
    statusFiqhTab: 'Fıkıh Notu',
    statusDownloadBtn: '9:16 İndir',
    statusShareBtn: 'Paylaş',

    habitsTitle: 'Beş Günlük İbadet Takibi',
    habitsSubtitle: '30 günlük sakin takip ve nefis muhasebesi tablosu',
    habitsTodayLabel: 'Bugün',
    habitsMonthLabel: '30 Gün',
    habitsStreakLabel: 'Seri',
    habitsItems: [
      'Beş vakit namazı vaktinde kılmak',
      'Revatib sünnetler ve vitir',
      'Günlük Kur’an tilaveti',
      'Sabah ve akşam zikirleri',
      'Gece namazı veya günlük sadaka',
    ],
  },

  id: {
    fiqhSunnahTab: 'Fiqih Sunnah',
    fiqhToolsTab: 'Zakat, Waris & Haji',
    zakahShortTab: 'Zakat',
    inheritanceShortTab: 'Waris',
    hajjShortTab: 'Haji & Umrah',

    fiqhBookTitle: 'Ensiklopedia Fiqih Sunnah',
    fiqhBookAuthor: 'Syekh Sayyid Sabiq · 3 Jilid · 12 Kitab',
    fiqhIndexTab: 'Daftar Isi',
    fiqhQuizTab: 'Kuis Fiqih',
    fiqhSearchPlaceholder: 'Cari: wudhu, shalat, zakat, jual beli...',
    fiqhSavedFilter: 'Tersimpan',
    fiqhBackToIndex: 'Kembali ke Daftar Isi',
    fiqhPrevChapter: 'Sebelumnya',
    fiqhNextChapter: 'Berikutnya',
    fiqhMarkRead: 'Tandai Dibaca',
    fiqhCompleted: 'Selesai',
    fiqhAddNote: 'Catat',
    fiqhRulingsHeading: 'Hukum dan Rukun Terperinci',
    fiqhEvidencesHeading: 'Dalil Al-Qur’an & Sunnah Shahih',
    fiqhMadhhabHeading: 'Pandangan Empat Mazhab',
    fiqhPracticalHeading: 'Panduan Praktis Harian',
    fiqhQuranProof: 'Dalil Al-Qur’an',
    fiqhHadithProof: 'Hadits Nabi',
    fiqhChaptersCount: 'bab',
    fiqhVolumeLabels: {
      1: 'Jilid 1: Fiqih Ibadah',
      2: 'Jilid 2: Keluarga & Prinsip Hukum',
      3: 'Jilid 3: Muamalah, Peradilan & Etika',
    },
    fiqhBookLabels: {
      taharah: 'Kitab Thaharah (Bersuci)',
      salah: 'Kitab Shalat',
      zakah: 'Kitab Zakat',
      siyam: 'Kitab Puasa',
      hajj: 'Kitab Haji, Umrah & Kurban',
      nikah: 'Kitab Nikah & Keluarga',
      'talaq-family': 'Kitab Talak, Iddah & Pengasuhan',
      'jinayat-hudud': 'Kitab Jaminan Hukum',
      muamalat: 'Kitab Jual Beli & Muamalah',
      'ayman-foods': 'Kitab Sumpah, Nazar & Makanan',
      'qada-justice': 'Kitab Peradilan & Perdamaian',
      'siyar-covenants': 'Kitab Perjanjian & Etika Sosial',
    },

    quizTitle: 'Kuis Interaktif Fiqih Sunnah',
    quizSubtitle: 'Pertanyaan fiqih praktis lengkap dengan dalil',
    quizCorrect: 'Jawaban benar — masya Allah!',
    quizWrong: 'Kurang tepat — simak dalilnya:',
    quizEvidenceLabel: 'Dalil & Penjelasan:',
    quizNextBtn: 'Soal Berikutnya',
    quizRestartBtn: 'Ulangi Kuis',
    quizScoreLabel: 'Skor',

    bgPlayShort: 'Latar Belakang',
    bgPlayingShort: 'Diputar',
    sleepTimerShort: 'Timer Tidur',
    sleepOff: 'Timer Tidur',
    sleepEndSurah: 'Akhir Surah',
    autoNextSurah: 'Otomatis lanjut surah berikutnya',
    mushafShort: 'Mushaf',
    watchShort: 'Tonton',
    listenShort: 'Dengar',

    thematicTab: 'Tematik',
    thematicTitle: 'Pencarian Tematik Al-Qur’an',
    thematicOpenMushaf: 'Buka di Mushaf',
    reflectBtn: 'Catatan',
    journalTitle: 'Jurnal Tadabbur Pribadi',
    journalNewBtn: 'Catatan Baru',
    journalSaveBtn: 'Simpan',

    statusCardTitle: 'Kartu Status WhatsApp Harian (9:16)',
    statusCardSubtitle: 'Kartu vertikal ayat, hadits, atau hikmah fiqih siap bagikan',
    statusAyahTab: 'Ayat Hari Ini',
    statusHadithTab: 'Hadits',
    statusFiqhTab: 'Fiqih',
    statusDownloadBtn: 'Unduh 9:16',
    statusShareBtn: 'Bagikan',

    habitsTitle: 'Pelacak Lima Kebiasaan Ibadah Harian',
    habitsSubtitle: 'Catatan muhasabah harian yang tenang dengan ringkasan 30 hari',
    habitsTodayLabel: 'Hari Ini',
    habitsMonthLabel: '30 Hari',
    habitsStreakLabel: 'Beruntun',
    habitsItems: [
      'Shalat lima waktu tepat waktu',
      'Shalat Sunnah Rawatib & Witir',
      'Tilawah Al-Qur’an harian',
      'Dzikir pagi dan petang',
      'Shalat malam atau sedekah harian',
    ],
  },

  it: {
    fiqhSunnahTab: 'Fiqh as-Sunnah',
    fiqhToolsTab: 'Zakat, Eredità & Hajj',
    zakahShortTab: 'Zakat',
    inheritanceShortTab: 'Eredità',
    hajjShortTab: 'Hajj & Umrah',

    fiqhBookTitle: 'Enciclopedia Fiqh as-Sunnah',
    fiqhBookAuthor: 'Sceicco Sayyid Sabiq · 3 Volumi · 12 Libri',
    fiqhIndexTab: 'Indice',
    fiqhQuizTab: 'Quiz Fiqh',
    fiqhSearchPlaceholder: 'Cerca: abluzioni, preghiera, zakat...',
    fiqhSavedFilter: 'Salvati',
    fiqhBackToIndex: 'Torna all’indice',
    fiqhPrevChapter: 'Precedente',
    fiqhNextChapter: 'Successivo',
    fiqhMarkRead: 'Segna letto',
    fiqhCompleted: 'Letto',
    fiqhAddNote: 'Nota',
    fiqhRulingsHeading: 'Norme e condizioni dettagliate',
    fiqhEvidencesHeading: 'Prove dal Corano e dalla Sunnah',
    fiqhMadhhabHeading: 'Quattro scuole giuridiche',
    fiqhPracticalHeading: 'Guida pratica quotidiana',
    fiqhQuranProof: 'Prova coranica',
    fiqhHadithProof: 'Hadith profetico',
    fiqhChaptersCount: 'capitoli',
    fiqhVolumeLabels: {
      1: 'Volume 1: Giurisprudenza del Culto',
      2: 'Volume 2: Famiglia e Principi Giuridici',
      3: 'Volume 3: Transazioni, Giustizia ed Etica',
    },
    fiqhBookLabels: {
      taharah: 'Libro della Purificazione',
      salah: 'Libro della Preghiera',
      zakah: 'Libro della Zakat',
      siyam: 'Libro del Digiuno',
      hajj: 'Libro di Hajj, Umrah e Sacrificio',
      nikah: 'Libro del Matrimonio e Famiglia',
      'talaq-family': 'Libro di Divorzio e Custodia',
      'jinayat-hudud': 'Libro delle Garanzie Giuridiche',
      muamalat: 'Libro delle Vendite e Contratti',
      'ayman-foods': 'Libro di Giuramenti e Alimenti',
      'qada-justice': 'Libro della Giustizia e Mediazione',
      'siyar-covenants': 'Libro dei Patti e Coesistenza',
    },

    quizTitle: 'Quiz Interattivo Fiqh as-Sunnah',
    quizSubtitle: 'Domande pratiche con prove dal Corano e dalla Sunnah',
    quizCorrect: 'Risposta corretta — ottimo!',
    quizWrong: 'Non esatto — guarda la prova:',
    quizEvidenceLabel: 'Prova e spiegazione:',
    quizNextBtn: 'Prossima domanda',
    quizRestartBtn: 'Ricomincia',
    quizScoreLabel: 'Punteggio',

    bgPlayShort: 'Sfondo',
    bgPlayingShort: 'In corso',
    sleepTimerShort: 'Timer Sonno',
    sleepOff: 'Timer Sonno',
    sleepEndSurah: 'Fine Sura',
    autoNextSurah: 'Prossima Sura automatica',
    mushafShort: 'Mushaf',
    watchShort: 'Video',
    listenShort: 'Ascolta',

    thematicTab: 'Temi',
    thematicTitle: 'Ricerca Tematica nel Nobile Corano',
    thematicOpenMushaf: 'Apri nel Mushaf',
    reflectBtn: 'Nota',
    journalTitle: 'Diario Personale di Riflessione',
    journalNewBtn: 'Nuova nota',
    journalSaveBtn: 'Salva',

    statusCardTitle: 'Scheda Stato WhatsApp (9:16)',
    statusCardSubtitle: 'Scheda verticale quotidiana con versetto, hadith o fiqh pronta da condividere',
    statusAyahTab: 'Versetto',
    statusHadithTab: 'Hadith',
    statusFiqhTab: 'Fiqh',
    statusDownloadBtn: 'Scarica 9:16',
    statusShareBtn: 'Condividi',

    habitsTitle: 'Cinque Abitudini Spirituali Quotidiane',
    habitsSubtitle: 'Diario sereno di autovalutazione con riepilogo di 30 giorni',
    habitsTodayLabel: 'Oggi',
    habitsMonthLabel: '30 giorni',
    habitsStreakLabel: 'Serie',
    habitsItems: [
      'Cinque preghiere quotidiane in orario',
      'Preghiere Sunnah e Witr',
      'Lettura quotidiana del Corano',
      'Adhkar del mattino e della sera',
      'Preghiera notturna o carità quotidiana',
    ],
  },
};
