import type { AppLocale } from '../i18n/languages';

export type AdabQuizAudience = 'kids' | 'youth_adult';

export interface PropheticAdabQuizQuestion {
  id: string;
  order: number;
  audience: AdabQuizAudience;
  arenaAr: string;
  arenaEn: string;
  scenarioAr: string;
  scenarioEn: string;
  optionsAr: [string, string, string];
  optionsEn: [string, string, string];
  correctIndex: 0 | 1 | 2;
  hadithExplanationAr: string;
  hadithExplanationEn: string;
  sourceAr: string;
  sourceEn: string;
  chapterId: string;
  keywords: string[];
}

export interface PropheticAdabQuizUi {
  kicker: string;
  title: string;
  subtitle: string;
  filterAll: string;
  filterKids: string;
  filterYouth: string;
  questionCounter: string;
  scoreLabel: string;
  correctTitle: string;
  wrongTitle: string;
  hadithProofLabel: string;
  nextBtn: string;
  finishBtn: string;
  resultHeading: string;
  retryBtn: string;
  certificateBtn: string;
  openChapterBtn: string;
  rankHigh: string;
  rankMid: string;
  rankStart: string;
}

export const PROPHETIC_ADAB_QUIZ_UI_9: Record<AppLocale, PropheticAdabQuizUi> = {
  ar: {
    kicker: 'اختبار تفاعلي موثّق بالحديث الصحيح',
    title: 'اختبار الآداب والأخلاق النبوية التفاعلي',
    subtitle:
      '٢٠ موقفاً حقيقياً من البيت والمدرسة والطريق والعمل والتواصل الرقمي — اختر التصرف النبوي الأجمل وتعرّف على الدليل الصحيح واحصل على رتبتك وشهادة التقدير.',
    filterAll: 'الكل (٢٠ موقفاً)',
    filterKids: 'مواقف البراعم والأسرة (١٠)',
    filterYouth: 'مواقف الشباب والمجتمع (١٠)',
    questionCounter: 'الموقف',
    scoreLabel: 'النقاط',
    correctTitle: 'أحسنت! اختيار يوافق الهدي النبوي الكريم',
    wrongTitle: 'تعلّمنا معاً الهدي النبوي الأجمل في هذا الموقف',
    hadithProofLabel: 'الهدي النبوي والدليل الصحيح:',
    nextBtn: 'الموقف التالي',
    finishBtn: 'عرض نتيجتي ورتبتي',
    resultHeading: 'نتيجتك في اختبار الآداب والأخلاق النبوية',
    retryBtn: 'أعد الاختبار من جديد',
    certificateBtn: 'اطبع شهادة التقدير في الاستوديو',
    openChapterBtn: 'اقرأ الفصل الكامل في موسوعة الآداب',
    rankHigh: 'حامل لواء الأدب النبوي ★',
    rankMid: 'راشد متخلّق بالهدي النبوي',
    rankStart: 'سالك محبّ في طريق الأدب النبوي',
  },
  en: {
    kicker: 'Interactive Quiz Backed by Authentic Hadith',
    title: 'Interactive Prophetic Etiquette & Character Quiz',
    subtitle:
      '20 real-life scenarios from home, school, road, work, and digital life — pick the Prophetic response, read the authentic Hadith proof, and earn your moral rank and certificate.',
    filterAll: 'All (20 Scenarios)',
    filterKids: 'Buds & Family (10)',
    filterYouth: 'Youth & Society (10)',
    questionCounter: 'Scenario',
    scoreLabel: 'Score',
    correctTitle: 'Well done! That matches the Prophetic Sunnah',
    wrongTitle: 'Here is the Prophetic guidance for this situation',
    hadithProofLabel: 'Authentic Prophetic Evidence:',
    nextBtn: 'Next Scenario',
    finishBtn: 'See My Result & Rank',
    resultHeading: 'Your Prophetic Etiquette Quiz Result',
    retryBtn: 'Try Again',
    certificateBtn: 'Design Certificate in Studio',
    openChapterBtn: 'Read Full Chapter in Prophetic Adab',
    rankHigh: 'Standard-Bearer of Prophetic Character ★',
    rankMid: 'Guided Companion of Noble Manners',
    rankStart: 'Eager Seeker on the Path of Prophetic Adab',
  },
  es: {
    kicker: 'Cuestionario interactivo con Hadices auténticos',
    title: 'Cuestionario de Modales y Ética Profética',
    subtitle:
      '20 situaciones reales en casa, la escuela, el trabajo y la vida digital con pruebas de hadices auténticos y certificado.',
    filterAll: 'Todos (20)',
    filterKids: 'Niños y Familia (10)',
    filterYouth: 'Jóvenes y Sociedad (10)',
    questionCounter: 'Situación',
    scoreLabel: 'Puntos',
    correctTitle: '¡Excelente! Coincide con la guía profética',
    wrongTitle: 'Esta es la enseñanza profética para este momento',
    hadithProofLabel: 'Prueba de Hadiz auténtico:',
    nextBtn: 'Siguiente',
    finishBtn: 'Ver mi resultado',
    resultHeading: 'Tu resultado en Ética Profética',
    retryBtn: 'Intentar de nuevo',
    certificateBtn: 'Crear certificado en Estudio',
    openChapterBtn: 'Leer capítulo completo',
    rankHigh: 'Portador de los Modales Proféticos ★',
    rankMid: 'Estudiante firme de la buena ética',
    rankStart: 'Caminante entusiasta en el buen carácter',
  },
  fr: {
    kicker: 'Quiz interactif appuyé par des Hadiths authentiques',
    title: 'Quiz des Bonnes Manières et de l’Éthique Prophétique',
    subtitle:
      '20 situations quotidiennes à la maison, à l’école, sur la route et en ligne — choisis la conduite prophétique et reçois ton certificat.',
    filterAll: 'Tous (20)',
    filterKids: 'Enfants & Famille (10)',
    filterYouth: 'Jeunes & Société (10)',
    questionCounter: 'Situation',
    scoreLabel: 'Score',
    correctTitle: 'Bravo ! Cela correspond à la guidance prophétique',
    wrongTitle: 'Voici la belle guidance prophétique pour ce cas',
    hadithProofLabel: 'Preuve du Hadith authentique :',
    nextBtn: 'Suivant',
    finishBtn: 'Voir mon résultat',
    resultHeading: 'Ton résultat au Quiz d’Éthique Prophétique',
    retryBtn: 'Recommencer',
    certificateBtn: 'Créer mon certificat',
    openChapterBtn: 'Lire le chapitre complet',
    rankHigh: 'Porte-étendard de l’Éthique Prophétique ★',
    rankMid: 'Compagnon appliqué des nobles manières',
    rankStart: 'Chercheur sincère sur la voie des bonnes manières',
  },
  nl: {
    kicker: 'Interactieve quiz met authentieke Hadith',
    title: 'Quiz Profetische Manieren & Karakter',
    subtitle:
      '20 herkenbare situaties thuis, op school, op straat en online — kies het profetische antwoord en behaal je certificaat.',
    filterAll: 'Alle (20)',
    filterKids: 'Kinderen & Gezin (10)',
    filterYouth: 'Jeugd & Samenleving (10)',
    questionCounter: 'Situatie',
    scoreLabel: 'Score',
    correctTitle: 'Goed gedaan! Dat past bij de profetische Sunnah',
    wrongTitle: 'Dit is de profetische richtlijn voor deze situatie',
    hadithProofLabel: 'Authentiek Hadith-bewijs:',
    nextBtn: 'Volgende',
    finishBtn: 'Bekijk resultaat',
    resultHeading: 'Jouw uitslag Profetische Manieren',
    retryBtn: 'Opnieuw proberen',
    certificateBtn: 'Maak certificaat in Studio',
    openChapterBtn: 'Lees het volledige hoofdstuk',
    rankHigh: 'Vaandeldrager van Profetische Manieren ★',
    rankMid: 'Standvastig in goede zeden',
    rankStart: 'Leergierig op het pad van goede manieren',
  },
  de: {
    kicker: 'Interaktives Quiz mit authentischen Hadithen',
    title: 'Quiz zu Prophetischem Anstand & Charakter',
    subtitle:
      '20 Alltagssituationen aus Familie, Schule, Beruf und digitalem Leben mit authentischem Hadith-Beleg und Urkunde.',
    filterAll: 'Alle (20)',
    filterKids: 'Kinder & Familie (10)',
    filterYouth: 'Jugend & Gesellschaft (10)',
    questionCounter: 'Situation',
    scoreLabel: 'Punkte',
    correctTitle: 'Sehr gut! Das entspricht der prophetischen Sunna',
    wrongTitle: 'Das ist die prophetische Empfehlung in dieser Lage',
    hadithProofLabel: 'Authentischer Hadith-Beleg:',
    nextBtn: 'Nächste Situation',
    finishBtn: 'Ergebnis anzeigen',
    resultHeading: 'Dein Ergebnis im Ethik-Quiz',
    retryBtn: 'Erneut versuchen',
    certificateBtn: 'Urkunde im Studio erstellen',
    openChapterBtn: 'Ganzes Kapitel lesen',
    rankHigh: 'Vorbild prophetischen Charakters ★',
    rankMid: 'Verlässlicher Weggefährte edler Manieren',
    rankStart: 'Engagierter Lernender auf dem Weg des Adab',
  },
  tr: {
    kicker: 'Sahih Hadislerle Destekli Etkileşimli Test',
    title: 'Nebevi Âdâb ve Ahlâk Etkileşimli Testi',
    subtitle:
      'Ev, okul, yol, iş ve dijital hayattan 20 gerçek durum — Nebevi davranışı seç, sahih hadis delilini öğren ve sertifikanı al.',
    filterAll: 'Tümü (20)',
    filterKids: 'Çocuk ve Aile (10)',
    filterYouth: 'Gençlik ve Toplum (10)',
    questionCounter: 'Durum',
    scoreLabel: 'Puan',
    correctTitle: 'Harika! Nebevi sünnete en uygun seçim',
    wrongTitle: 'Bu durumdaki güzel Nebevi rehberlik şöyledir',
    hadithProofLabel: 'Sahih Hadis Delili:',
    nextBtn: 'Sonraki Durum',
    finishBtn: 'Sonucumu Gör',
    resultHeading: 'Nebevi Âdâb Testi Sonucun',
    retryBtn: 'Tekrar Dene',
    certificateBtn: 'Stüdyoda Sertifika Oluştur',
    openChapterBtn: 'İlgili Bölümü Oku',
    rankHigh: 'Nebevi Ahlâk Öncüsü ★',
    rankMid: 'Güzel Âdâb Yolcusu',
    rankStart: 'Nebevi Ahlâk Öğrencisi',
  },
  id: {
    kicker: 'Kuis Interaktif Berdasarkan Hadis Shahih',
    title: 'Kuis Interaktif Adab & Akhlak Nabawi',
    subtitle:
      '20 situasi nyata di rumah, sekolah, jalan, kerja, dan dunia digital — pilih sikap terbaik sesuai sunnah dan raih sertifikat.',
    filterAll: 'Semua (20)',
    filterKids: 'Anak & Keluarga (10)',
    filterYouth: 'Remaja & Masyarakat (10)',
    questionCounter: 'Situasi',
    scoreLabel: 'Skor',
    correctTitle: 'Bagus sekali! Sesuai dengan tuntunan Nabi ﷺ',
    wrongTitle: 'Inilah tuntunan Nabi ﷺ yang mulia untuk situasi ini',
    hadithProofLabel: 'Dalil Hadis Shahih:',
    nextBtn: 'Berikutnya',
    finishBtn: 'Lihat Hasilku',
    resultHeading: 'Hasil Kuis Adab & Akhlak Nabawi',
    retryBtn: 'Ulangi Kuis',
    certificateBtn: 'Buat Sertifikat di Studio',
    openChapterBtn: 'Baca Bab Lengkapnya',
    rankHigh: 'Teladan Akhlak Nabawi ★',
    rankMid: 'Penjaga Adab Mulia',
    rankStart: 'Penuntut Ilmu di Jalan Adab Nabawi',
  },
  it: {
    kicker: 'Quiz interattivo basato su Hadith autentici',
    title: 'Quiz di Etichetta e Morale Profetica',
    subtitle:
      '20 situazioni reali tra casa, scuola, strada e vita digitale — scegli il comportamento profetico e ottieni il tuo attestato.',
    filterAll: 'Tutti (20)',
    filterKids: 'Bambini e Famiglia (10)',
    filterYouth: 'Giovani e Società (10)',
    questionCounter: 'Situazione',
    scoreLabel: 'Punti',
    correctTitle: 'Ottimo! Corrisponde alla guida profetica',
    wrongTitle: 'Ecco il nobile insegnamento profetico per questo caso',
    hadithProofLabel: 'Prova da Hadith autentico:',
    nextBtn: 'Prossima',
    finishBtn: 'Vedi il risultato',
    resultHeading: 'Il tuo risultato di Etichetta Profetica',
    retryBtn: 'Riprova',
    certificateBtn: 'Crea attestato in Studio',
    openChapterBtn: 'Leggi il capitolo completo',
    rankHigh: 'Portabandiera della Morale Profetica ★',
    rankMid: 'Custode delle nobili maniere',
    rankStart: 'Appassionato sul cammino dell’Adab profetico',
  },
};

export const PROPHETIC_ADAB_QUIZ_QUESTIONS: PropheticAdabQuizQuestion[] = [
  // === 1–10: BUDS & FAMILY EVERYDAY SCENARIOS ===
  {
    id: 'adab-q01-dining',
    order: 1,
    audience: 'kids',
    arenaAr: 'آداب الطعام والشراب',
    arenaEn: 'Dining Etiquette',
    scenarioAr:
      'جلستَ مع أسرتك على مائدة الطعام، ووضعت أمّك طبقاً ساخناً شهياً أمام الجميع، وأحسستَ بجوع شديد. ما أول ما تفعله وفق الهدي النبوي؟',
    scenarioEn:
      'You sit at the dining table with your family, hungry as your mother serves a delicious dish. What is the first thing you do according to the Prophetic Sunnah?',
    optionsAr: [
      'أقول «بسم الله»، وآكل بيميني وممّا يليني بهدوء.',
      'أبدأ فوراً من وسط الطبق بسرعة قبل أن يبرد الطعام.',
      'أنتقد الطعام إذا لم يكن صنفي المفضل ثم أترك المائدة.',
    ],
    optionsEn: [
      'Say “Bismillah”, eat with my right hand, and eat from what is nearest to me.',
      'Quickly grab from the center of the dish before it gets cold.',
      'Criticize the meal if it is not my favorite dish and leave.',
    ],
    correctIndex: 0,
    hadithExplanationAr:
      'علّم النبي ﷺ الغلام عمر بن أبي سلمة فقال: «يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ»، وما عاب النبي ﷺ طعاماً قط؛ إن اشتهاه أكله وإلا تركه بأدب.',
    hadithExplanationEn:
      'The Prophet ﷺ taught young Umar ibn Abi Salamah: “O boy, mention the name of Allah, eat with your right hand, and eat from what is nearest to you.” And he never criticized food.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-food-drink',
    keywords: ['طعام', 'بسم الله', 'يمينك', 'مائدة', 'dining', 'eating'],
  },
  {
    id: 'adab-q02-permission',
    order: 2,
    audience: 'kids',
    arenaAr: 'أدب الاستئذان في البيت',
    arenaEn: 'Seeking Permission at Home',
    scenarioAr:
      'أردتَ أن تدخل غرفة والديك لتسألهما عن شيء مهم، ووجدتَ الباب مغلقاً. كيف تتصرف؟',
    scenarioEn:
      'You want to enter your parents’ room to ask something important, and the door is closed. How should you act?',
    optionsAr: [
      'أفتح الباب مباشرةً لأنني ابنهم ولا بأس بذلك.',
      'أطرق الباب بلطف وأسلّم وأستأذن ثلاثاً؛ فإن أُذن لي دخلت، وإلا رجعتُ بهدوء.',
      'أصيح من خارج الغرفة بصوت عالٍ حتى يفتحا الباب.',
    ],
    optionsEn: [
      'Open the door right away since I am their child.',
      'Knock gently, offer Salam, and ask permission up to three times; if granted I enter, otherwise I return politely.',
      'Shout loudly from outside until they open the door.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال النبي ﷺ: «الِاسْتِئْذَانُ ثَلَاثٌ، فَإِنْ أُذِنَ لَكَ، وَإِلَّا فَارْجِعْ»، والاستئذان يحفظ خصوصية أهل البيت ويزرع الاحترام.',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Seeking permission is three times; if permission is granted, enter; otherwise return.” It safeguards family privacy and teaches deep respect.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-greeting-permission',
    keywords: ['استئذان', 'باب', 'غرفة', 'الوالدين', 'permission', 'knock'],
  },
  {
    id: 'adab-q03-parents',
    order: 3,
    audience: 'kids',
    arenaAr: 'برّ الوالدين وخفض الجناح',
    arenaEn: 'Honoring Parents',
    scenarioAr:
      'كنتَ تلعب لعبتك المفضلة، فنادتك أمّك لتُحضر لها كوب ماء أو تساعدها في ترتيب الغرفة. ما أجمل استجابة؟',
    scenarioEn:
      'You are playing your favorite game when your mother calls you to bring water or help tidy the room. What is the noblest response?',
    optionsAr: [
      'أتأفّف وأقول: «انتظري قليلاً حتى أنتهي من اللعب!»',
      'أتظاهر بأنني لم أسمعها وأكمل اللعب.',
      'أُلبّي نداءها فوراً بابتسامة وأقول: «حاضر يا أمي بكل سرور».',
    ],
    optionsEn: [
      'Sigh and say, “Wait until I finish my game!”',
      'Pretend I did not hear her and keep playing.',
      'Respond promptly with a smile and say, “Right away, Mom, gladly!”',
    ],
    correctIndex: 2,
    hadithExplanationAr:
      'سُئل النبي ﷺ: «مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟» قال: «أُمُّكَ» ثلاث مرات ثم «أَبُوكَ»، ونهى القرآن عن مجرد قول «أُفّ» لهما.',
    hadithExplanationEn:
      'When asked who most deserves good companionship, the Prophet ﷺ said “Your mother” three times, then “Your father.” The Quran even forbids saying a sigh of annoyance to them.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-home-family-mercy',
    keywords: ['بر الوالدين', 'أمك', 'أبوك', 'طاعة', 'parents', 'mother'],
  },
  {
    id: 'adab-q04-animal-mercy',
    order: 4,
    audience: 'kids',
    arenaAr: 'الرفق بالحيوان والرحمة',
    arenaEn: 'Kindness to Animals',
    scenarioAr:
      'رأيتَ في حديقة أو شارع قطة صغيرة عطشانة في يوم حار، وبعض الأطفال يطاردونها لإخافتها. ماذا تفعل؟',
    scenarioEn:
      'On a hot day you see a thirsty little cat while some kids are chasing it to scare it. What do you do?',
    optionsAr: [
      'أضحك معهم وأرمي عليها حجراً صغيراً للمزاح.',
      'أنصحهم بلطف أن يتركوها، وأضع لها ماءً نظيفاً في مكان آمن.',
      'أمرّ سريعاً ولا أهتم لأنها ليست قطتي.',
    ],
    optionsEn: [
      'Laugh along and toss a small pebble as a joke.',
      'Gently ask them to stop and place clean water for the cat in a safe spot.',
      'Walk past without caring since it is not my pet.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال النبي ﷺ: «فِي كُلِّ ذَاتِ كَبِدٍ رَطْبَةٍ أَجْرٌ»، وأخبر أن الله غفر لمن سقى كلباً عطشاناً، وعذّب من حبس قطة حتى ماتت جوعاً.',
    hadithExplanationEn:
      'The Prophet ﷺ said: “There is a reward for serving every living creature.” Mercy to animals is a doorway to Allah’s forgiveness and mercy.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-animals-environment',
    keywords: ['رفق', 'حيوان', 'قطة', 'رحمة', 'animals', 'mercy'],
  },
  {
    id: 'adab-q05-honesty',
    order: 5,
    audience: 'kids',
    arenaAr: 'الصدق والشجاعة الأخلاقية',
    arenaEn: 'Truthfulness & Courage',
    scenarioAr:
      'كُسِر كوب زجاجي منك بالخطأ أثناء اللعب في المنزل ولم يرك أحد. عندما يسأل والدك عمّن كسره، ماذا تقول؟',
    scenarioEn:
      'You accidentally break a glass cup while playing at home and no one saw you. When your father asks who broke it, what do you say?',
    optionsAr: [
      'أقول الصدق بشجاعة: «أنا كسرته بالخطأ يا أبي، أعتذر وسأساعد في تنظيف المكان».',
      'أقول إن أخي الصغير هو الذي كسره لأنجو من اللوم.',
      'أصمت وأقول لا أعرف شيئاً.',
    ],
    optionsEn: [
      'Speak truthfully with courage: “I broke it by mistake, Dad; I am sorry and will help clean up.”',
      'Blame my little brother to avoid getting scolded.',
      'Stay quiet and say I have no idea.',
    ],
    correctIndex: 0,
    hadithExplanationAr:
      'قال النبي ﷺ: «عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ» — والصدق شجاعة يبارك الله لصاحبه فيها.',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Adhere to truthfulness, for truthfulness leads to righteousness, and righteousness leads to Paradise.” Honesty is true courage.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-gatherings-speech',
    keywords: ['صدق', 'كذب', 'اعتذار', 'شجاعة', 'honesty', 'truth'],
  },
  {
    id: 'adab-q06-water-saving',
    order: 6,
    audience: 'kids',
    arenaAr: 'الاقتصاد في الماء وعدم الإسراف',
    arenaEn: 'Saving Water & Zero Waste',
    scenarioAr:
      'أثناء الوضوء فتحتَ صنبور الماء بقوة فسال ماء كثير جداً دون حاجة. ما الهدي النبوي هنا؟',
    scenarioEn:
      'While making Wudu you turn the faucet all the way up and lots of water goes to waste. What is the Prophetic guidance?',
    optionsAr: [
      'أترك الصنبور مفتوحاً بقوة لأن الماء في البيت متوفر.',
      'أخفّض تدفق الماء وأستخدم ما يكفيني للوضوء المتقن دون إسراف.',
      'أختصر الوضوء وأترك غسل رجلي لتوفير الماء.',
    ],
    optionsEn: [
      'Leave the tap running fast because water is plentiful at home.',
      'Lower the tap flow and use only what is needed for complete Wudu without waste.',
      'Skip washing my feet to save water.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'مرّ النبي ﷺ بسعد وهو يتوضأ فقال: «مَا هَذَا السَّرَفُ يَا سَعْدُ؟» قال: أفي الوضوء سرف؟ قال: «نَعَمْ، وَإِنْ كُنْتَ عَلَى نَهْرٍ جَارٍ».',
    hadithExplanationEn:
      'The Prophet ﷺ saw Sa‘d using excess water during Wudu and said: “Do not waste water, even if you are at a flowing river.”',
    sourceAr: 'رواه أحمد وابن ماجه وحسّنه العلماء',
    sourceEn: 'Musnad Ahmad & Sunan Ibn Majah',
    chapterId: 'adab-animals-environment',
    keywords: ['ماء', 'إسراف', 'وضوء', 'نهر', 'water', 'wudu'],
  },
  {
    id: 'adab-q07-school-bully',
    order: 7,
    audience: 'kids',
    arenaAr: 'أدب الصحبة ونبذ السخرية',
    arenaEn: 'School Friendship & No Mocking',
    scenarioAr:
      'تعثّر زميل جديد في الفصل أثناء القراءة، فبدأ بعض الطلاب يضحكون عليه ويلقّبونه بلقب ساخر. ماذا تفعل؟',
    scenarioEn:
      'A new classmate stumbles while reading aloud, and some students start laughing and calling him a mocking nickname. What do you do?',
    optionsAr: [
      'أضحك معهم حتى لا أبدو مختلفاً عن أصدقائي.',
      'أُشجّع زميلي بابتسامة وأقول لزملائي بلطف: السخرية تؤذي القلوب والله نهانا عنها.',
      'أصوّره بالهاتف لأنشرها في مجموعة الفصل.',
    ],
    optionsEn: [
      'Laugh along so I do not look different from my friends.',
      'Encourage my classmate with a smile and kindly remind others that mocking hurts hearts and Allah forbade it.',
      'Film him to share in the class group chat.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال ﷺ: «بِحَسْبِ امْرِئٍ مِنَ الشَّرِّ أَنْ يَحْقِرَ أَخَاهُ الْمُسْلِمَ»، وقال الله تعالى: ﴿وَلَا تَنَابَزُوا بِالْأَلْقَابِ﴾.',
    hadithExplanationEn:
      'The Prophet ﷺ said: “It is enough evil for a person to look down upon his brother,” and the Quran forbids mocking or calling one another offensive nicknames.',
    sourceAr: 'رواه مسلم · سورة الحجرات: ١١',
    sourceEn: 'Sahih Muslim & Quran 49:11',
    chapterId: 'adab-gatherings-speech',
    keywords: ['سخرية', 'تنمر', 'مدرسة', 'زميل', 'bullying', 'mocking'],
  },
  {
    id: 'adab-q08-anger',
    order: 8,
    audience: 'kids',
    arenaAr: 'ضبط الغضب والقوة الحقيقية',
    arenaEn: 'Controlling Anger',
    scenarioAr:
      'أفسد أخوك الصغير بالخطأ لوحة رسمتها بعناية للمدرسة، فشعرتَ بغضب شديد وكدتَ تصرخ في وجهه. ما خطوتك النبوية الأولى؟',
    scenarioEn:
      'Your little brother accidentally ruins a drawing you worked hard on for school. You feel very angry and are about to shout. What is your first Prophetic step?',
    optionsAr: [
      'أستعيذ بالله من الشيطان وأسكت لحظة وأجلس أو أتوضأ، ثم أكلّمه برفق.',
      'أصرخ عليه وأكسر إحدى ألعابه ليشعر بما شعرتُ به.',
      'أخاصمه أسبوعاً كاملاً ولا أردّ عليه السلام.',
    ],
    optionsEn: [
      'Seek refuge in Allah from Shaytan, pause, sit down or make Wudu, then speak gently.',
      'Shout at him and break one of his toys in return.',
      'Refuse to talk to him or return his Salam for a whole week.',
    ],
    correctIndex: 0,
    hadithExplanationAr:
      'قال النبي ﷺ: «لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ»، وأرشد الغاضب إلى الاستعاذة والسكوت وتغيير هيئته.',
    hadithExplanationEn:
      'The Prophet ﷺ said: “The strong person is not the one who wrestles others down; the strong person is the one who controls himself when angry.”',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-home-family-mercy',
    keywords: ['غضب', 'شديد', 'حلم', 'أخوك', 'anger', 'patience'],
  },
  {
    id: 'adab-q09-mosque',
    order: 9,
    audience: 'kids',
    arenaAr: 'آداب المسجد والسكينة',
    arenaEn: 'Mosque Manners',
    scenarioAr:
      'ذهبتَ مع أبيك لصلاة الجمعة في المسجد ووصلتما والناس يقرؤون القرآن في هدوء. كيف تدخل المسجد وتجلس؟',
    scenarioEn:
      'You go with your father to Friday prayer while people are quietly reading Quran. How do you enter and sit?',
    optionsAr: [
      'أركض بين الصفوف وأرفع صوتي لأنادي صديقي في آخر المسجد.',
      'أدخل برجلي اليمنى وأدعو بدعاء الدخول، وأصلّي ركعتي تحية المسجد، وأجلس بسكينة.',
      'أجلس فور الدخول وأتحدث مع صديقي أثناء الخطبة.',
    ],
    optionsEn: [
      'Run between rows and shout to call my friend at the back.',
      'Enter with my right foot saying the mosque dua, pray two Rak‘ahs of Tahiyyat al-Masjid, and sit calmly.',
      'Sit right away and chat with my friend during the Khutbah.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال ﷺ: «إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَقُلِ: اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ»، وقال: «فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ».',
    hadithExplanationEn:
      'The Prophet ﷺ taught entering with the supplication “O Allah, open for me the doors of Your mercy” and praying two units before sitting down.',
    sourceAr: 'متفق عليه · صحيح مسلم',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-animals-environment',
    keywords: ['مسجد', 'تحية المسجد', 'جمعة', 'سكينة', 'mosque', 'prayer'],
  },
  {
    id: 'adab-q10-gratitude',
    order: 10,
    audience: 'kids',
    arenaAr: 'شكر الناس وحفظ الجميل',
    arenaEn: 'Thanking People',
    scenarioAr:
      'أعارك صديقك قلمه أو ساعدك عامل النظافة في المدرسة أو فتح لك شخص الباب بلطف. كيف تردّ على معروفه؟',
    scenarioEn:
      'A friend lends you a pen, a school janitor helps you, or someone kindly holds the door open. How do you respond?',
    optionsAr: [
      'أبتسم وأشكره بوضوح وأدعو له: «جزاك الله خيراً».',
      'آخذ حاجتي وأمضي صامتاً لأن هذا أمر عادي.',
      'لا أشكر إلا الكبار أو الأغنياء فقط.',
    ],
    optionsEn: [
      'Smile, thank them warmly, and say “JazakAllahu Khayran” (May Allah reward you with good).',
      'Take what I need and walk away silently.',
      'Only thank important people.',
    ],
    correctIndex: 0,
    hadithExplanationAr:
      'قال النبي ﷺ: «لَا يَشْكُرُ اللَّهَ مَنْ لَا يَشْكُرُ النَّاسَ»، وقال: «مَنْ صُنِعَ إِلَيْهِ مَعْرُوفٌ فَقَالَ لِفَاعِلِهِ: جَزَاكَ اللَّهُ خَيْراً فَقَدْ أَبْلَغَ فِي الثَّنَاءِ».',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Whoever does not thank people does not thank Allah,” and praising someone with “JazakAllahu Khayran” is the finest gratitude.',
    sourceAr: 'رواه أبو داود والترمذي (صحيح)',
    sourceEn: 'Sunan Abi Dawud & Al-Tirmidhi (Sahih)',
    chapterId: 'adab-gatherings-speech',
    keywords: ['شكر', 'جزاك الله خيرا', 'معروف', 'gratitude', 'thank'],
  },

  // === 11–20: YOUTH, WORK, NEIGHBORHOOD & DIGITAL LIFE ===
  {
    id: 'adab-q11-neighbor',
    order: 11,
    audience: 'youth_adult',
    arenaAr: 'حق الجار وإكرامه',
    arenaEn: 'Rights of the Neighbor',
    scenarioAr:
      'تُقيم سهرة عائلية متأخرة في شقتك، وبدأ الصوت يرتفع بينما يسكن بجوارك جارٌ مسنّ أو لديه أطفال نائمون. ما التصرف النبوي؟',
    scenarioEn:
      'You are hosting a late gathering in your apartment as the volume rises, while an elderly neighbor or sleeping children live next door. What is the Prophetic response?',
    optionsAr: [
      'هذا بيتي ومن حقي رفع الصوت كيفما أشاء.',
      'أخفّض الصوت فوراً مراعاةً لراحة الجار، بل وأتفقد إن كان يحتاج شيئاً أو أهديه من طعامنا.',
      'أنتظر حتى يطرق الجار الباب متضايقاً ثم أعتذر.',
    ],
    optionsEn: [
      'It is my home so I can be as loud as I want.',
      'Lower the noise immediately out of care for my neighbor’s rest, and even share food or check if they need help.',
      'Wait until the neighbor knocks in frustration before lowering the sound.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال النبي ﷺ: «مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلَا يُؤْذِ جَارَهُ»، وقال: «مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ».',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Whoever believes in Allah and the Last Day should not harm his neighbor,” and Jibril emphasized neighborly care so much he thought they would inherit.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-neighbors-hospitality',
    keywords: ['جار', 'إزعاج', 'إكرام', 'neighbor', 'noise'],
  },
  {
    id: 'adab-q12-digital-rumor',
    order: 12,
    audience: 'youth_adult',
    arenaAr: 'أدب التواصل الرقمي والتثبّت',
    arenaEn: 'Digital Ethics & Verification',
    scenarioAr:
      'وصلك على تطبيق الرسائل خبرٌ مثير عن شخصٍ أو حديثٌ غريب ينتهي بعبارة «انشرها فوراً ولك الأجر»، دون مصدر موثّق. كيف تتصرف؟',
    scenarioEn:
      'You receive a viral message with a rumor about someone or an unsourced “hadith” ending with “forward immediately for reward.” How do you respond?',
    optionsAr: [
      'أعيد إرساله فوراً لكل المجموعات لعلّه يكون صحيحاً.',
      'أتوقف تماماً عن نشره حتى أتثبّت من صحته ومصدره، ولا أشارك في إشاعة أو حديث مكذوب.',
      'أنشره وأكتب تحته «والله أعلم» لأُخلي مسؤوليتي.',
    ],
    optionsEn: [
      'Forward it right away to every group just in case.',
      'Stop and refuse to share it until verified from trustworthy sources, avoiding rumors and fabricated narrations.',
      'Forward it anyway with “Allah knows best” underneath.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال النبي ﷺ: «كَفَى بِالْمَرْءِ كَذِباً أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ»، وقال الله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾.',
    hadithExplanationEn:
      'The Prophet ﷺ warned: “It is enough falsehood for a person to repeat everything he hears,” and the Quran commands verification before spreading news.',
    sourceAr: 'رواه مسلم · سورة الحجرات: ٦',
    sourceEn: 'Sahih Muslim & Quran 49:6',
    chapterId: 'adab-digital-communication',
    keywords: ['إشاعة', 'تثبت', 'واتساب', 'رقمي', 'rumor', 'digital', 'verify'],
  },
  {
    id: 'adab-q13-road-rights',
    order: 13,
    audience: 'youth_adult',
    arenaAr: 'آداب الطريق والقيادة',
    arenaEn: 'Etiquette of the Road & Driving',
    scenarioAr:
      'أثناء القيادة في شارع مزدحم، أخطأ سائق آخر فكاد يضايقك، وتوجد قارورة بلاستيكية أو غصن يعوق المارّة. كيف تجمع بين حق الطريق وحسن الخلق؟',
    scenarioEn:
      'While driving or walking on a busy street, someone cuts you off carelessly, and you also spot litter blocking pedestrians. How do you honor the rights of the road?',
    optionsAr: [
      'أكظم غيظي وألتزم الهدوء دون سبٍّ أو إيذاء، وأُزيل الأذى عن الطريق ما استطعت.',
      'أُطلق بوق السيارة باستمرار وألاحقه لأردّ له الخطأ.',
      'أُلقي مناديل من النافذة لأن الشارع فيه عمّال نظافة.',
    ],
    optionsEn: [
      'Restrain anger calmly without cursing or reckless driving, and remove harm from the path whenever possible.',
      'Honk nonstop and chase him to teach him a lesson.',
      'Throw tissues out the window because street cleaners exist.',
    ],
    correctIndex: 0,
    hadithExplanationAr:
      'بيّن النبي ﷺ حق الطريق فقال: «غَضُّ الْبَصَرِ، وَكَفُّ الْأَذَى، وَرَدُّ السَّلَامِ»، وقال: «إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ».',
    hadithExplanationEn:
      'The Prophet ﷺ defined the rights of the road as lowering the gaze, refraining from harm, and returning Salam — and removing harm from the road is charity.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-road-public-space',
    keywords: ['طريق', 'قيادة', 'أذى', 'شارع', 'road', 'driving'],
  },
  {
    id: 'adab-q14-work-itqan',
    order: 14,
    audience: 'youth_adult',
    arenaAr: 'إتقان العمل والأمانة المهنية',
    arenaEn: 'Work Excellence (Itqan)',
    scenarioAr:
      'أُسنِدت إليك مهمة عمل أو مشروع دراسي، وبوسعك تسليمه بسرعة بعيوب خفية لن يلاحظها المدير الآن، أو إتقانه بصدق. ماذا تختار؟',
    scenarioEn:
      'You are assigned a work task or project. You could rush it with hidden flaws nobody notices today, or finish it with sincere excellence. What do you choose?',
    optionsAr: [
      'أُسلمه بسرعة المهم أن ينتهي الوقت ولا يكتشف أحد العيوب.',
      'أُتقن عملي وأُصلح العيوب أمانةً لله أولاً قبل مراقبة البشر.',
      'أؤجله وألقي باللوم على زملائي في الفريق.',
    ],
    optionsEn: [
      'Rush it out as long as nobody notices the flaws right now.',
      'Perfect my work and fix flaws out of integrity before Allah first, not merely human supervision.',
      'Delay it and blame my teammates.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال النبي ﷺ: «إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلاً أَنْ يُتْقِنَهُ»، وقال: «مَنْ غَشَّنَا فَلَيْسَ مِنَّا».',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Allah loves that when any of you does a job, he perfects it,” and “Whoever cheats us is not one of us.”',
    sourceAr: 'رواه الطبراني والبيهقي (حسن) · صحيح مسلم',
    sourceEn: 'Al-Tabarani / Al-Bayhaqi (Hasan) & Sahih Muslim',
    chapterId: 'adab-work-mastery',
    keywords: ['إتقان', 'عمل', 'غش', 'أمانة', 'work', 'excellence'],
  },
  {
    id: 'adab-q15-backbiting',
    order: 15,
    audience: 'youth_adult',
    arenaAr: 'حفظ اللسان والذبّ عن عرض الغائب',
    arenaEn: 'Guarding the Tongue in Gatherings',
    scenarioAr:
      'أنت جالس في مجلس أصدقاء أو زملاء عمل، فبدأ أحدهم يغتاب شخصاً غائباً ويسخر من أخطائه. ما الموقف النبوي الشريف؟',
    scenarioEn:
      'You are sitting with friends or colleagues when someone begins backbiting an absent person and mocking their faults. What is the Prophetic stance?',
    optionsAr: [
      'أشاركهم الكلام حتى لا يتهمونني بالتعقيد.',
      'أُدافع عن عرض أخي الغائب بأدب وأغيّر الموضوع إلى خير، أو أغادر المجلس إن أصرّوا.',
      'أستمع بصمت وأضحك على تعليقاتهم دون أن أتكلم.',
    ],
    optionsEn: [
      'Join in so they do not think I am overly strict.',
      'Politely defend the absent person’s honor and steer the talk to good — or leave if they insist.',
      'Listen silently and laugh along without speaking.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال النبي ﷺ: «مَنْ رَدَّ عَنْ عِرْضِ أَخِيهِ رَدَّ اللَّهُ عَنْ وَجْهِهِ النَّارَ يَوْمَ الْقِيَامَةِ»، والغيبة محرّمة على القائل والمستمع الراضي.',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Whoever defends his brother’s honor in his absence, Allah will shield his face from the Fire on the Day of Resurrection.”',
    sourceAr: 'رواه الترمذي وأحمد (حسن صحيح)',
    sourceEn: 'Jami‘ al-Tirmidhi & Ahmad (Hasan Sahih)',
    chapterId: 'adab-gatherings-speech',
    keywords: ['غيبة', 'مجلس', 'غائب', 'لسان', 'backbiting', 'gathering'],
  },
  {
    id: 'adab-q16-visiting-sick',
    order: 16,
    audience: 'youth_adult',
    arenaAr: 'أدب عيادة المريض',
    arenaEn: 'Visiting the Sick',
    scenarioAr:
      'زرتَ قريباً أو صديقاً مريضاً في المستشفى أو بيته. ما أطيب ما تفعله في زيارتك وفق السنة؟',
    scenarioEn:
      'You visit a sick relative or friend at the hospital or home. What is the best etiquette according to the Sunnah?',
    optionsAr: [
      'أطيل الجلوس ساعات وأحكي له قصصاً مُقلِقة عن أمراض مشابهة.',
      'أجعل الزيارة خفيفةً مريحة، وأُبشّره بالخير وأدعو له: «لا بأس طهور إن شاء الله».',
      'ألتقط له صوراً وهو متعب وأنشرها على مواقع التواصل.',
    ],
    optionsEn: [
      'Stay for hours and tell scary stories about similar illnesses.',
      'Keep the visit light and comforting, speak words of hope, and pray: “La ba’sa tahurun in sha Allah” (No harm; a purification, God willing).',
      'Take photos of them looking exhausted and post online.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'كان النبي ﷺ إذا دخل على مريض يعوده قال: «لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ»، وأرشد إلى تنفيس الأجل وتطييب الخاطر وتخفيف الزيارة.',
    hadithExplanationEn:
      'Whenever the Prophet ﷺ visited a sick person he comforted them with hope and prayed: “No harm; it is a purification, Allah willing,” keeping the visit comforting and light.',
    sourceAr: 'رواه البخاري',
    sourceEn: 'Sahih al-Bukhari',
    chapterId: 'adab-visiting-sick-solace',
    keywords: ['مريض', 'عيادة', 'طهور', 'مستشفى', 'sick', 'visit'],
  },
  {
    id: 'adab-q17-hospitality',
    order: 17,
    audience: 'youth_adult',
    arenaAr: 'إكرام الضيف وحسن الوفادة',
    arenaEn: 'Hospitality & Welcoming Guests',
    scenarioAr:
      'زارك ضيفٌ عزيز دون موعد طويل، وكان لديك طعام بسيط في البيت. كيف تستقبله وفق الهدي النبوي؟',
    scenarioEn:
      'A dear guest visits on short notice and you only have modest food at home. How do you welcome them according to the Sunnah?',
    optionsAr: [
      'أستقبله بوجهٍ بشوشٍ وترحيبٍ صادق، وأقدّم له الميسور بكرمٍ دون تكلّفٍ مُرهق أو تبرّم.',
      'أظهر له الضيق لأن الزيارة لم تكن مرتبة قبل أسبوع.',
      'أستدين مبلغاً كبيراً للتفاخر بمائدة باهظة تفوق طاقتي.',
    ],
    optionsEn: [
      'Welcome them with a cheerful face and warm hospitality, serving what is available generously without burdensome showiness.',
      'Show annoyance because the visit was not booked a week ahead.',
      'Go into heavy debt just to show off an extravagant feast.',
    ],
    correctIndex: 0,
    hadithExplanationAr:
      'قال النبي ﷺ: «مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ»، وإكرام الضيف يبدأ ببشاشة الوجه وحسن الاستقبال وبذل الموجود بطيب نفس.',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Whoever believes in Allah and the Last Day should honor his guest.” True hospitality begins with a warm smile and generous spirit without pretension.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-neighbors-hospitality',
    keywords: ['ضيف', 'إكرام', 'كرم', 'بشاشة', 'guest', 'hospitality'],
  },
  {
    id: 'adab-q18-promise',
    order: 18,
    audience: 'youth_adult',
    arenaAr: 'الوفاء بالوعد والمواعيد',
    arenaEn: 'Keeping Promises & Appointments',
    scenarioAr:
      'اتّفقتَ مع زميل على موعد محدد لتسليم أمر مهم أو لقائه، ثم طرأ لك ظرف طارئ يمنعك من الحضور في الوقت. ماذا تفعل؟',
    scenarioEn:
      'You agreed on a set appointment with a colleague, then an urgent issue prevents you from making it on time. What do you do?',
    optionsAr: [
      'أتأخر ساعةً كاملةً دون اتصال وعندما أصل أضحك وأقول «الزحام».',
      'أُبادِر بإبلاغه فوراً بالاعتذار الصادق وتنسيق وقتٍ بديلٍ يناسبه احتراماً لوقته ووفاءً بالوعد.',
      'أُغلق هاتفي حتى ينسى الموعد.',
    ],
    optionsEn: [
      'Arrive an hour late without calling and laugh it off as traffic.',
      'Notify them promptly with an honest apology and arrange a mutually convenient time out of respect for promises.',
      'Turn off my phone hoping they forget.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'جعل النبي ﷺ إخلاف الوعد من علامات النفاق فقال: «آيَةُ الْمُنَافِقِ ثَلَاثٌ: إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ».',
    hadithExplanationEn:
      'The Prophet ﷺ warned that breaking promises is a sign of hypocrisy; honoring commitments and respecting people’s time is a pillar of faith.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
    chapterId: 'adab-work-mastery',
    keywords: ['وعد', 'موعد', 'وفاء', 'منافق', 'promise', 'appointment'],
  },
  {
    id: 'adab-q19-home-mercy',
    order: 19,
    audience: 'youth_adult',
    arenaAr: 'خيرية المسلم في بيته ومع أهله',
    arenaEn: 'Kindness & Service Inside the Home',
    scenarioAr:
      'عدتَ إلى بيتك بعد يوم عملٍ شاق، ووجدتَ أهلك مشغولين ببعض أعمال المنزل. كيف كان النبي ﷺ يتصرف داخل بيته؟',
    scenarioEn:
      'You return home after a tiring day and find your family busy with household chores. How did the Prophet ﷺ behave inside his home?',
    optionsAr: [
      'أجلس وأنتظر أن يخدمني الجميع وأرفع صوتي إذا تأخر العشاء.',
      'أُبشّ في وجوههم وأُعينهم في مهنة البيت بلطف وتقدير؛ فخير الناس خيرهم لأهله.',
      'أُغلق باب غرفتي وأقضي السهرة كلها على الهاتف دون حديث معهم.',
    ],
    optionsEn: [
      'Sit back demanding service and raise my voice if dinner is delayed.',
      'Greet them warmly and help out with household tasks gently — for the best of people are the best to their families.',
      'Lock myself in a room scrolling my phone all evening.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قالت السيدة عائشة رضي الله عنها: «كَانَ ﷺ يَكُونُ فِي مِهْنَةِ أَهْلِهِ» أي خدمتهم، وقال ﷺ: «خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي».',
    hadithExplanationEn:
      'Aisha (RA) reported that the Prophet ﷺ served and helped his family at home, and he said: “The best of you are the best to their families, and I am the best of you to my family.”',
    sourceAr: 'رواه البخاري · ورواه الترمذي (صحيح)',
    sourceEn: 'Sahih al-Bukhari & Al-Tirmidhi (Sahih)',
    chapterId: 'adab-home-family-mercy',
    keywords: ['أهله', 'بيت', 'مهنة أهله', 'زوجة', 'أسرة', 'family', 'home'],
  },
  {
    id: 'adab-q20-disagreement',
    order: 20,
    audience: 'youth_adult',
    arenaAr: 'أدب الخلاف والتناصح الهادئ',
    arenaEn: 'Etiquette of Disagreement & Advice',
    scenarioAr:
      'رأيتَ صديقاً مقرباً يقع في خطأٍ واضح وأردتَ أن تنصحه، أو اختلفتما في رأيٍ عام. ما المنهج النبوي في النصيحة والخلاف؟',
    scenarioEn:
      'You see a close friend making a clear mistake and want to advise them, or you disagree on a view. What is the Prophetic method for advice and disagreement?',
    optionsAr: [
      'أنصحه على الملأ أمام الجميع ليكون عبرةً لغيره.',
      'أنصحه سراً برفقٍ ومحبّةٍ وكلمةٍ طيبةٍ تجمع ولا تفرّق، وأحفظ له كرامته.',
      'أقاطعه تماماً وأكتب عنه منشوراً غاضباً في الإنترنت.',
    ],
    optionsEn: [
      'Call them out publicly in front of everyone to make an example.',
      'Advise them privately with gentleness, love, and dignified speech that heals rather than humiliates.',
      'Cut ties completely and write an angry post online.',
    ],
    correctIndex: 1,
    hadithExplanationAr:
      'قال النبي ﷺ: «إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ»، وقال السلف: «من وعظ أخاه سراً فقد نصحه وزانه، ومن وعظه علانيةً فقد فضحه وشانه».',
    hadithExplanationEn:
      'The Prophet ﷺ said: “Gentleness is never placed in anything except that it adorns it, and is never removed from anything except that it mars it.” True advice is given privately and kindly.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    chapterId: 'adab-gatherings-speech',
    keywords: ['نصيحة', 'خلاف', 'رفق', 'ستر', 'advice', 'gentleness'],
  },
];
