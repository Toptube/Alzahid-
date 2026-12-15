import type { AppLocale } from '../i18n/languages';
import type { AsmaUlHusnaItem } from './asmaUlHusnaData';
import { ASMA_DEEP_PART1 } from './asmaUlHusnaDeepPart1';
import { ASMA_DEEP_PART2 } from './asmaUlHusnaDeepPart2';

export type AsmaSituationTag =
  | 'distress'
  | 'rizq'
  | 'healing'
  | 'guidance'
  | 'forgiveness'
  | 'strength'
  | 'peace'
  | 'knowledge'
  | 'gratitude';

export interface AsmaDeepProfile {
  linguisticsAndFaithAr: string;
  linguisticsAndFaithEn: string;
  servantShareAr: string;
  servantShareEn: string;
  whenToInvokeAr: string;
  whenToInvokeEn: string;
  expandedDuaAr: string;
  expandedDuaEn: string;
  situations: AsmaSituationTag[];
}

export const ASMA_DEEP_PROFILES: Record<number, AsmaDeepProfile> = {
  ...ASMA_DEEP_PART1,
  ...ASMA_DEEP_PART2,
};

export function getAsmaDeepProfile(item: AsmaUlHusnaItem): AsmaDeepProfile {
  const found = ASMA_DEEP_PROFILES[item.number];
  if (found) return found;
  return {
    linguisticsAndFaithAr: item.meaningAr,
    linguisticsAndFaithEn: item.meaningEn,
    servantShareAr: 'استشعار أثر هذا الاسم الجليل في القلب والعمل والتخلّق بمقتضاه وفق هدي الكتاب والسنّة.',
    servantShareEn: 'Reflect this noble Name in heart and conduct in accordance with the Quran and Sunnah.',
    whenToInvokeAr: 'يُدعى به في كل وقت مع حضور القلب واليقين.',
    whenToInvokeEn: 'Invoke this Name with presence of heart and serene certainty.',
    expandedDuaAr: item.duaAr,
    expandedDuaEn: item.duaEn,
    situations: ['peace', 'guidance'],
  };
}

export const ASMA_SITUATIONS_ORDER: AsmaSituationTag[] = [
  'distress',
  'rizq',
  'healing',
  'peace',
  'forgiveness',
  'guidance',
  'knowledge',
  'strength',
  'gratitude',
];

export const ASMA_SITUATION_LABELS: Record<AsmaSituationTag, Record<AppLocale, string>> = {
  distress: {
    ar: 'عند الكرب والضيق',
    en: 'In Distress & Hardship',
    es: 'En angustia y dificultad',
    fr: 'Dans la détresse',
    nl: 'Bij nood en beproeving',
    de: 'In Not und Bedrängnis',
    tr: 'Sıkıntı ve Keder Anında',
    id: 'Saat Kesulitan & Duka',
    it: 'Nella difficoltà e angustia',
  },
  rizq: {
    ar: 'للرزق والبركة وقضاء الدين',
    en: 'Provision, Barakah & Debt',
    es: 'Sustento, bendición y deudas',
    fr: 'Subsistance et bénédiction',
    nl: 'Voorziening en zegen',
    de: 'Versorgung und Segen',
    tr: 'Rızık, Bereket ve Borç İçin',
    id: 'Rezeki, Berkah & Utang',
    it: 'Sostentamento e benedizione',
  },
  healing: {
    ar: 'للشفاء والعافية وجبر القلب',
    en: 'Healing & Heart Renewal',
    es: 'Sanación y consuelo',
    fr: 'Guérison et réconfort',
    nl: 'Genezing en herstel',
    de: 'Heilung und Stärkung',
    tr: 'Şifa, Afiyet ve Teselli',
    id: 'Kesembuhan & Keteguhan Hati',
    it: 'Guarigione e conforto',
  },
  peace: {
    ar: 'للسكينة وعلاج القلق والخوف',
    en: 'Tranquility & Calming Anxiety',
    es: 'Serenidad y calma',
    fr: 'Sérénité et apaisement',
    nl: 'Innerlijke rust',
    de: 'Ruhe und Geborgenheit',
    tr: 'Sekînet ve Huzur İçin',
    id: 'Ketenangan & Usir Cemas',
    it: 'Serenità e pace interiore',
  },
  forgiveness: {
    ar: 'للمغفرة والتوبة والعفو',
    en: 'Forgiveness & Repentance',
    es: 'Perdón y arrepentimiento',
    fr: 'Pardon et repentir',
    nl: 'Vergeving en berouw',
    de: 'Vergebung und Umkehr',
    tr: 'Mağfiret, Af ve Tövbe',
    id: 'Ampunan & Tobat',
    it: 'Perdono e pentimento',
  },
  guidance: {
    ar: 'للهداية والقرارات والاستخارة',
    en: 'Guidance & Life Decisions',
    es: 'Guía y decisiones',
    fr: 'Guidance et choix de vie',
    nl: 'Leiding en keuzes',
    de: 'Rechtleitung & Entscheidungen',
    tr: 'Hidayet ve Doğru Karar',
    id: 'Hidayah & Keputusan Hidup',
    it: 'Guida e scelte di vita',
  },
  knowledge: {
    ar: 'للعلم والفهم والحكمة',
    en: 'Knowledge, Focus & Wisdom',
    es: 'Conocimiento y sabiduría',
    fr: 'Science et sagesse',
    nl: 'Kennis en wijsheid',
    de: 'Wissen und Weisheit',
    tr: 'İlim, Anlayış ve Hikmet',
    id: 'Ilmu, Pemahaman & Hikmah',
    it: 'Scienza e saggezza',
  },
  strength: {
    ar: 'للقوة والثبات ونصرة الحق',
    en: 'Strength, Dignity & Justice',
    es: 'Fuerza, dignidad y justicia',
    fr: 'Force, dignité et justice',
    nl: 'Kracht en rechtvaardigheid',
    de: 'Stärke und Gerechtigkeit',
    tr: 'Güç, Sebat ve Adalet',
    id: 'Kekuatan & Keadilan',
    it: 'Forza, dignità e giustizia',
  },
  gratitude: {
    ar: 'للشكر والحمد والبركة',
    en: 'Gratitude & Praise',
    es: 'Gratitud y alabanza',
    fr: 'Gratitude et louange',
    nl: 'Dankbaarheid en lofprijzing',
    de: 'Dankbarkeit und Lobpreis',
    tr: 'Şükür ve Hamd',
    id: 'Syukur & Pujian',
    it: 'Gratitudine e lode',
  },
};

export interface AsmaDeepUiStrings {
  tabEncyclopedia: string;
  tabMemorization: string;
  tabQuiz: string;
  situationFilterAll: string;
  situationFilterLabel: string;
  deepExpositionTitle: string;
  servantShareTitle: string;
  whenToInvokeTitle: string;
  expandedDuaTitle: string;
  markMemorized: string;
  memorizedDone: string;
  progressLabel: string;
  memorizedCountText: (done: number, total: number) => string;
  hifzTrackIntro: string;
  showUnmemorizedOnly: string;
  showAllNames: string;
  quizTitle: string;
  quizSubtitle: string;
  quizNext: string;
  quizRestart: string;
  quizScoreLabel: (score: number, total: number) => string;
  quizCorrect: string;
  quizIncorrect: string;
  quizQuestionPrefixMeaning: string;
  quizQuestionPrefixServant: string;
  listenFullLesson: string;
  scholarlyRefNote: string;
}

export const ASMA_DEEP_UI: Record<AppLocale, AsmaDeepUiStrings> = {
  ar: {
    tabEncyclopedia: 'الموسوعة (٩٩ اسماً)',
    tabMemorization: 'مسار الحفظ والتدبّر',
    tabQuiz: 'اختبار الأسماء الحسنى',
    situationFilterAll: 'حسب حالك (متى تدعو؟) — الكل',
    situationFilterLabel: 'متى تدعو بهذا الاسم؟',
    deepExpositionTitle: 'البيان اللغوي والإيماني (منهج الأزهر والمقصد الأسنى)',
    servantShareTitle: 'حظّ العبد من الاسم (التطبيق العملي في حياتك)',
    whenToInvokeTitle: 'متى تدعو بهذا الاسم؟',
    expandedDuaTitle: 'الدعاء الجامع بهذا الاسم الجليل',
    markMemorized: 'أتممتُ حفظه وتدبّره',
    memorizedDone: 'تم الحفظ والتدبّر',
    progressLabel: 'تقدّم حفظ وتدبّر الـ ٩٩ اسماً',
    memorizedCountText: (d, t) => `أتممتَ ${d} من ${t} اسماً`,
    hifzTrackIntro:
      '«إن لله تسعةً وتسعين اسماً مائةً إلا واحداً من أحصاها دخل الجنة» (متفق عليه) — وإحصاؤها يشمل حفظها، وفهم معانيها، والدعاء بها، والتخلّق بمقتضاها.',
    showUnmemorizedOnly: 'المتبقي للحفظ فقط',
    showAllNames: 'عرض الـ ٩٩ اسماً',
    quizTitle: 'اختبار فهم وتدبّر أسماء الله الحسنى',
    quizSubtitle: '١٠ أسئلة متجددة تختبر معاني الأسماء وتطبيقها العملي وحظّ العبد منها.',
    quizNext: 'السؤال التالي',
    quizRestart: 'اختبار جديد (١٠ أسئلة)',
    quizScoreLabel: (s, t) => `نتيجتك: ${s} من ${t}`,
    quizCorrect: 'أحسنت! إجابة صحيحة وموفّقة.',
    quizIncorrect: 'الإجابة الصحيحة موضحة أدناه لتثبيت الفائدة:',
    quizQuestionPrefixMeaning: 'أيُّ اسمٍ من أسماء الله الحسنى يطابق هذا المعنى؟',
    quizQuestionPrefixServant: 'أيُّ اسمٍ من أسماء الله الحسنى يثمر هذا التطبيق العملي (حظّ العبد)؟',
    listenFullLesson: 'استماع للشرح الكامل والدعاء',
    scholarlyRefNote: 'مُحرَّر وفق عقيدة أهل السنّة والأزهر الشريف و«المقصد الأسنى» للغزالي وموسوعة النابلسي.',
  },
  en: {
    tabEncyclopedia: '99 Names Encyclopedia',
    tabMemorization: 'Hifz & Reflection Track',
    tabQuiz: 'Interactive Quiz',
    situationFilterAll: 'Filter by Life Situation — All',
    situationFilterLabel: 'When to Invoke This Name?',
    deepExpositionTitle: 'Linguistic & Spiritual Exposition (Al-Azhar & Al-Maqsad al-Asna)',
    servantShareTitle: 'Living the Name (Daily Character & Ethics)',
    whenToInvokeTitle: 'When to Call Upon Allah by This Name?',
    expandedDuaTitle: 'Devotional Dua Using This Name',
    markMemorized: 'Mark Memorized & Reflected',
    memorizedDone: 'Memorized & Reflected',
    progressLabel: '99 Names Mastery Progress',
    memorizedCountText: (d, t) => `${d} of ${t} Names mastered`,
    hifzTrackIntro:
      '“Allah has ninety-nine Names; whoever truly enumerates them enters Paradise” (Bukhari & Muslim)—meaning memorizing them, understanding them, invoking Allah by them, and living their ethics.',
    showUnmemorizedOnly: 'Remaining Only',
    showAllNames: 'Show All 99',
    quizTitle: '99 Names Reflection & Meaning Quiz',
    quizSubtitle: '10 randomized questions testing meanings and daily ethical embodiment.',
    quizNext: 'Next Question',
    quizRestart: 'New 10-Question Quiz',
    quizScoreLabel: (s, t) => `Your Score: ${s} / ${t}`,
    quizCorrect: 'Excellent! Correct answer.',
    quizIncorrect: 'Here is the verified answer to reinforce your reflection:',
    quizQuestionPrefixMeaning: 'Which Beautiful Name of Allah corresponds to this meaning?',
    quizQuestionPrefixServant: 'Living which Beautiful Name cultivates this daily ethic?',
    listenFullLesson: 'Listen to Full Lesson & Dua',
    scholarlyRefNote: 'Compiled under Al-Azhar Sunni creed, Imam al-Ghazali’s Al-Maqsad al-Asna, and Dr. al-Nabulsi’s works.',
  },
  es: {
    tabEncyclopedia: 'Enciclopedia (99 Nombres)',
    tabMemorization: 'Ruta de Memorización',
    tabQuiz: 'Cuestionario',
    situationFilterAll: 'Filtrar según tu situación — Todos',
    situationFilterLabel: '¿Cuándo invocar este Nombre?',
    deepExpositionTitle: 'Explicación lingüística y espiritual',
    servantShareTitle: 'Vivir el Nombre en la ética diaria',
    whenToInvokeTitle: '¿Cuándo invocar a Allah con este Nombre?',
    expandedDuaTitle: 'Súplica devocional con este Nombre',
    markMemorized: 'Marcar memorizado y reflexionado',
    memorizedDone: 'Memorizado y reflexionado',
    progressLabel: 'Progreso de los 99 Nombres',
    memorizedCountText: (d, t) => `${d} de ${t} Nombres completados`,
    hifzTrackIntro:
      'Memorizar, comprender, invocar a Allah con Sus Nombres y reflejar su ética en tu vida diaria.',
    showUnmemorizedOnly: 'Solo pendientes',
    showAllNames: 'Ver los 99',
    quizTitle: 'Cuestionario de los 99 Nombres',
    quizSubtitle: '10 preguntas sobre significados y aplicación práctica.',
    quizNext: 'Siguiente pregunta',
    quizRestart: 'Nuevo cuestionario',
    quizScoreLabel: (s, t) => `Puntuación: ${s} / ${t}`,
    quizCorrect: '¡Excelente! Respuesta correcta.',
    quizIncorrect: 'Respuesta correcta para reforzar tu aprendizaje:',
    quizQuestionPrefixMeaning: '¿Qué Nombre de Allah corresponde a este significado?',
    quizQuestionPrefixServant: '¿Qué Nombre inspira esta práctica ética diaria?',
    listenFullLesson: 'Escuchar explicación y súplica',
    scholarlyRefNote: 'Según el credo sunita de Al-Azhar y Al-Maqsad al-Asna de al-Ghazali.',
  },
  fr: {
    tabEncyclopedia: 'Encyclopédie (99 Noms)',
    tabMemorization: 'Parcours Mémorisation',
    tabQuiz: 'Quiz interactif',
    situationFilterAll: 'Selon votre situation — Tous',
    situationFilterLabel: 'Quand invoquer ce Nom ?',
    deepExpositionTitle: 'Exposé linguistique et spirituel',
    servantShareTitle: 'Vivre ce Nom au quotidien (éthique)',
    whenToInvokeTitle: 'Quand invoquer Allah par ce Nom ?',
    expandedDuaTitle: 'Invocation approfondie par ce Nom',
    markMemorized: 'Marquer mémorisé et médité',
    memorizedDone: 'Mémorisé et médité',
    progressLabel: 'Progression des 99 Noms',
    memorizedCountText: (d, t) => `${d} sur ${t} Noms maîtrisés`,
    hifzTrackIntro:
      'Mémoriser les 99 Noms, comprendre leur sens, invoquer Allah par eux et incarner leur éthique au quotidien.',
    showUnmemorizedOnly: 'Restants uniquement',
    showAllNames: 'Voir les 99',
    quizTitle: 'Quiz des 99 Noms d’Allah',
    quizSubtitle: '10 questions sur le sens et la mise en pratique.',
    quizNext: 'Question suivante',
    quizRestart: 'Nouveau quiz',
    quizScoreLabel: (s, t) => `Score : ${s} / ${t}`,
    quizCorrect: 'Bravo ! Bonne réponse.',
    quizIncorrect: 'Voici la bonne réponse pour ancrer le sens :',
    quizQuestionPrefixMeaning: 'Quel Nom d’Allah correspond à cette signification ?',
    quizQuestionPrefixServant: 'Quel Nom inspire cette attitude éthique ?',
    listenFullLesson: 'Écouter l’explication complète',
    scholarlyRefNote: 'Selon le credo d’Al-Azhar et Al-Maqsad al-Asna d’al-Ghazali.',
  },
  nl: {
    tabEncyclopedia: 'Encyclopedie (99 Namen)',
    tabMemorization: 'Memoriseer- & Reflectietraject',
    tabQuiz: 'Quiz',
    situationFilterAll: 'Filter op situatie — Alle',
    situationFilterLabel: 'Wanneer deze Naam aanroepen?',
    deepExpositionTitle: 'Taalkundige & Spirituele Uitleg',
    servantShareTitle: 'De Naam beleven in dagelijkse ethiek',
    whenToInvokeTitle: 'Wanneer Allah aanroepen met deze Naam?',
    expandedDuaTitle: 'Uitgebreide Smeekbede',
    markMemorized: 'Markeer gememoriseerd',
    memorizedDone: 'Gememoriseerd',
    progressLabel: 'Voortgang 99 Namen',
    memorizedCountText: (d, t) => `${d} van ${t} Namen voltooid`,
    hifzTrackIntro:
      'De 99 Namen onthouden, begrijpen, aanroepen en in je dagelijkse karakter toepassen.',
    showUnmemorizedOnly: 'Alleen resterende',
    showAllNames: 'Toon alle 99',
    quizTitle: 'Quiz over de 99 Namen van Allah',
    quizSubtitle: '10 vragen over betekenis en dagelijkse toepassing.',
    quizNext: 'Volgende vraag',
    quizRestart: 'Nieuwe quiz',
    quizScoreLabel: (s, t) => `Score: ${s} / ${t}`,
    quizCorrect: 'Uitstekend! Juist antwoord.',
    quizIncorrect: 'Het juiste antwoord is:',
    quizQuestionPrefixMeaning: 'Welke Schone Naam past bij deze betekenis?',
    quizQuestionPrefixServant: 'Welke Schone Naam voedt deze ethische houding?',
    listenFullLesson: 'Luister naar volledige uitleg',
    scholarlyRefNote: 'Volgens de Al-Azhar geloofsleer en Al-Maqsad al-Asna van al-Ghazali.',
  },
  de: {
    tabEncyclopedia: 'Enzyklopädie (99 Namen)',
    tabMemorization: 'Lern- & Reflexionspfad',
    tabQuiz: 'Quiz',
    situationFilterAll: 'Nach Lebenslage filtern — Alle',
    situationFilterLabel: 'Wann diesen Namen anrufen?',
    deepExpositionTitle: 'Sprachliche & Geistliche Erläuterung',
    servantShareTitle: 'Den Namen im Alltag leben',
    whenToInvokeTitle: 'Wann Allah mit diesem Namen anrufen?',
    expandedDuaTitle: 'Vertieftes Bittgebet',
    markMemorized: 'Als gelernt markieren',
    memorizedDone: 'Gelernt & reflektiert',
    progressLabel: 'Fortschritt der 99 Namen',
    memorizedCountText: (d, t) => `${d} von ${t} Namen verinnerlicht`,
    hifzTrackIntro:
      'Die 99 Namen lernen, verstehen, im Bittgebet nutzen und im täglichen Charakter verwirklichen.',
    showUnmemorizedOnly: 'Nur verbleibende',
    showAllNames: 'Alle 99 anzeigen',
    quizTitle: 'Quiz zu den 99 Namen Allahs',
    quizSubtitle: '10 Fragen zu Bedeutung und praktischer Ethik.',
    quizNext: 'Nächste Frage',
    quizRestart: 'Neues Quiz',
    quizScoreLabel: (s, t) => `Ergebnis: ${s} / ${t}`,
    quizCorrect: 'Sehr gut! Richtige Antwort.',
    quizIncorrect: 'Die richtige Antwort lautet:',
    quizQuestionPrefixMeaning: 'Welcher Name Allahs entspricht dieser Bedeutung?',
    quizQuestionPrefixServant: 'Welcher Name prägt diese tägliche Haltung?',
    listenFullLesson: 'Vollständige Erklärung anhören',
    scholarlyRefNote: 'Nach Al-Azhar-Standard und al-Ghazalis Al-Maqsad al-Asna.',
  },
  tr: {
    tabEncyclopedia: 'Ansiklopedi (99 İsim)',
    tabMemorization: 'Ezber ve Tefekkür Yolu',
    tabQuiz: 'Esmâ Bilgi Yarışması',
    situationFilterAll: 'Hal ve İhtiyaca Göre — Tümü',
    situationFilterLabel: 'Bu İsimle Ne Zaman Dua Edilir?',
    deepExpositionTitle: 'Dil ve İmanî Açıklama (El-Ezher ve El-Maksadü’l-Esnâ)',
    servantShareTitle: 'Kulun Bu İsimden Nasibi (Günlük Ahlak)',
    whenToInvokeTitle: 'Bu İsimle Ne Zaman Dua Edilir?',
    expandedDuaTitle: 'Bu Mübarek İsimle Kapsamlı Dua',
    markMemorized: 'Ezberlendi ve Tefekkür Edildi',
    memorizedDone: 'Tamamlandı',
    progressLabel: '99 İsim İlerlemesi',
    memorizedCountText: (d, t) => `${t} isimden ${d} tanesi tamamlandı`,
    hifzTrackIntro:
      'Esmâü’l-Hüsnâ’yı ezberlemek, anlamını kavramak, onlarla dua etmek ve ahlakını hayata taşımak.',
    showUnmemorizedOnly: 'Sadece Kalanlar',
    showAllNames: '99 İsmin Tümü',
    quizTitle: 'Esmâü’l-Hüsnâ Anlam ve Tefekkür Testi',
    quizSubtitle: 'Anlam ve günlük uygulama üzerine 10 soru.',
    quizNext: 'Sonraki Soru',
    quizRestart: 'Yeni Test Başlat',
    quizScoreLabel: (s, t) => `Puanınız: ${s} / ${t}`,
    quizCorrect: 'Tebrikler! Doğru cevap.',
    quizIncorrect: 'Doğru cevap aşağıda gösterilmiştir:',
    quizQuestionPrefixMeaning: 'Bu anlam Allah’ın hangi güzel ismine aittir?',
    quizQuestionPrefixServant: 'Bu ahlakî davranış hangi ismin kuldaki yansımasıdır?',
    listenFullLesson: 'Tam Açıklamayı ve Duayı Dinle',
    scholarlyRefNote: 'El-Ezher Ehl-i Sünnet akaidi ve İmam Gazâlî’nin El-Maksadü’l-Esnâ’sı ışığında.',
  },
  id: {
    tabEncyclopedia: 'Ensiklopedia (99 Asma)',
    tabMemorization: 'Jalur Hafalan & Tadabbur',
    tabQuiz: 'Kuis Asmaul Husna',
    situationFilterAll: 'Sesuai Kondisi Hati — Semua',
    situationFilterLabel: 'Kapan Berdoa dengan Nama Ini?',
    deepExpositionTitle: 'Penjelasan Bahasa & Makna Iman',
    servantShareTitle: 'Pengamalan dalam Akhlak Sehari-hari',
    whenToInvokeTitle: 'Kapan Memohon dengan Asma Ini?',
    expandedDuaTitle: 'Doa Lengkap dengan Asma Ini',
    markMemorized: 'Tandai Dihafal & Ditadabburi',
    memorizedDone: 'Sudah Dihafal',
    progressLabel: 'Progres 99 Asmaul Husna',
    memorizedCountText: (d, t) => `${d} dari ${t} Asma tercapai`,
    hifzTrackIntro:
      'Menghafal, memahami makna, berdoa dengannya, dan meneladani akhlak Asmaul Husna dalam hidup.',
    showUnmemorizedOnly: 'Yang Belum Saja',
    showAllNames: 'Tampilkan Semua 99',
    quizTitle: 'Kuis Pemahaman 99 Asmaul Husna',
    quizSubtitle: '10 soal acak tentang makna dan pengamalan akhlak.',
    quizNext: 'Soal Berikutnya',
    quizRestart: 'Mulai Kuis Baru',
    quizScoreLabel: (s, t) => `Skor Anda: ${s} / ${t}`,
    quizCorrect: 'Masya Allah! Jawaban benar.',
    quizIncorrect: 'Berikut jawaban yang tepat untuk memperkuat pemahaman:',
    quizQuestionPrefixMeaning: 'Asmaul Husna manakah yang sesuai dengan makna ini?',
    quizQuestionPrefixServant: 'Pengamalan akhlak ini lahir dari penghayatan Asma yang mana?',
    listenFullLesson: 'Dengarkan Penjelasan & Doa Lengkap',
    scholarlyRefNote: 'Disusun sesuai akidah Ahlussunnah Al-Azhar dan Al-Maqsad al-Asna karya Imam al-Ghazali.',
  },
  it: {
    tabEncyclopedia: 'Enciclopedia (99 Nomi)',
    tabMemorization: 'Percorso Memorizzazione',
    tabQuiz: 'Quiz interattivo',
    situationFilterAll: 'Filtra per situazione — Tutti',
    situationFilterLabel: 'Quando invocare questo Nome?',
    deepExpositionTitle: 'Spiegazione linguistica e spirituale',
    servantShareTitle: 'Vivere il Nome nell’etica quotidiana',
    whenToInvokeTitle: 'Quando invocare Allah con questo Nome?',
    expandedDuaTitle: 'Supplica completa con questo Nome',
    markMemorized: 'Segna memorizzato e meditato',
    memorizedDone: 'Memorizzato e meditato',
    progressLabel: 'Avanzamento 99 Nomi',
    memorizedCountText: (d, t) => `${d} di ${t} Nomi completati`,
    hifzTrackIntro:
      'Memorizzare i 99 Nomi, comprenderne il significato, invocare Allah con essi e viverne l’etica.',
    showUnmemorizedOnly: 'Solo rimanenti',
    showAllNames: 'Mostra tutti i 99',
    quizTitle: 'Quiz sui 99 Nomi di Allah',
    quizSubtitle: '10 domande su significato e applicazione quotidiana.',
    quizNext: 'Domanda successiva',
    quizRestart: 'Nuovo quiz',
    quizScoreLabel: (s, t) => `Punteggio: ${s} / ${t}`,
    quizCorrect: 'Ottimo! Risposta corretta.',
    quizIncorrect: 'Ecco la risposta corretta:',
    quizQuestionPrefixMeaning: 'Quale Nome di Allah corrisponde a questo significato?',
    quizQuestionPrefixServant: 'Quale Nome ispira questo comportamento etico?',
    listenFullLesson: 'Ascolta la spiegazione completa',
    scholarlyRefNote: 'Secondo la metodologia di Al-Azhar e Al-Maqsad al-Asna di al-Ghazali.',
  },
};

const ASMA_MEMORIZED_KEY = 'zahed_asma_memorized_v1';

export function loadMemorizedAsmaIds(): number[] {
  try {
    const raw = window.localStorage.getItem(ASMA_MEMORIZED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 99)
      : [];
  } catch {
    return [];
  }
}

export function toggleMemorizedAsmaId(num: number): { ids: number[]; memorizedNow: boolean } {
  const current = loadMemorizedAsmaIds();
  const exists = current.includes(num);
  const next = exists ? current.filter((x) => x !== num) : [...current, num].sort((a, b) => a - b);
  try {
    window.localStorage.setItem(ASMA_MEMORIZED_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return { ids: next, memorizedNow: !exists };
}

export interface AsmaQuizQuestion {
  target: AsmaUlHusnaItem;
  mode: 'meaning' | 'servant';
  promptAr: string;
  promptEn: string;
  options: AsmaUlHusnaItem[];
}

export function generateAsmaQuiz(allNames: AsmaUlHusnaItem[], count = 10): AsmaQuizQuestion[] {
  const pool = [...allNames];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const chosen = pool.slice(0, Math.min(count, pool.length));
  return chosen.map((target, idx) => {
    const profile = getAsmaDeepProfile(target);
    const mode: 'meaning' | 'servant' = idx % 2 === 0 ? 'meaning' : 'servant';
    const distractors = allNames
      .filter((x) => x.number !== target.number)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return {
      target,
      mode,
      promptAr: mode === 'meaning' ? target.meaningAr : profile.servantShareAr,
      promptEn: mode === 'meaning' ? target.meaningEn : profile.servantShareEn,
      options,
    };
  });
}
