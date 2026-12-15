/**
 * Al-Zahid Encyclopedia — Tazkiyah, Prophetic Ethics, Soul Levels & Heart Healing
 * -------------------------------------------------------------------------------
 * Grounded in the Noble Quran, Sahih Sunnah, Al-Azhar Al-Sharif moderation,
 * Imam Al-Ghazali (Ihya Ulum al-Din), Ibn Al-Qayyim (Madarij al-Salikin),
 * and Sheikh Muhammad al-Ghazali (Khuluq al-Muslim).
 */

export interface TazkiyahQuranRef {
  surah: number;
  ayah: number;
  endAyah?: number;
}

export type TazkiyahAxisKey = 'zahid-tawakkul' | 'prophetic-ethics' | 'soul-levels';

export interface TazkiyahDossier {
  id: string;
  axis: TazkiyahAxisKey;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  summaryAr: string;
  summaryEn: string;
  sections: Array<{
    headingAr: string;
    headingEn: string;
    bodyAr: string;
    bodyEn: string;
  }>;
  quranVerseAr: string;
  quranRefAr: string;
  quranRefEn: string;
  quranMeaningAr: string;
  quranMeaningEn: string;
  quranRef: TazkiyahQuranRef;
  hadithTextAr: string;
  hadithRefAr: string;
  hadithTextEn: string;
  hadithRefEn: string;
  practicalStepsAr: string[];
  practicalStepsEn: string[];
  goldenRuleAr: string;
  goldenRuleEn: string;
  sourceAr: string;
  sourceEn: string;
  keywordsAr: string[];
  keywordsEn: string[];
}

export interface SoulLevelStage {
  level: number;
  nameAr: string;
  nameEn: string;
  quranVerseAr: string;
  quranRefAr: string;
  quranRefEn: string;
  quranRef: TazkiyahQuranRef;
  descriptionAr: string;
  descriptionEn: string;
  signsAr: string;
  signsEn: string;
  howToRiseAr: string;
  howToRiseEn: string;
}

export interface HeartHealingCard {
  id: string;
  diseaseAr: string;
  diseaseEn: string;
  signsAr: string;
  signsEn: string;
  quranVerseAr: string;
  quranRefAr: string;
  quranRefEn: string;
  quranRef: TazkiyahQuranRef;
  quranCureAr: string;
  quranCureEn: string;
  propheticCureAr: string;
  propheticCureEn: string;
  dailyExerciseAr: string;
  dailyExerciseEn: string;
  keywordsAr: string[];
  keywordsEn: string[];
}

export interface TazkiyahQuizQuestion {
  id: string;
  categoryAr: string;
  categoryEn: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
  relatedDossierId: string;
}

/**
 * The 7 Classical Levels of the Human Soul (مراتب النفس السبع)
 */
export const SEVEN_SOUL_LEVELS: SoulLevelStage[] = [
  {
    level: 1,
    nameAr: '١. النفس الأمّارة بالسوء',
    nameEn: '1. Al-Nafs al-Ammarah (The Impulsive Soul)',
    quranVerseAr: '﴿إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ إِلَّا مَا رَحِمَ رَبِّي﴾',
    quranRefAr: 'سورة يوسف: ٥٣',
    quranRefEn: 'Surah Yusuf 12:53',
    quranRef: { surah: 12, ayah: 53 },
    descriptionAr:
      'هي النفس التي تنساق خلف الشهوة العاجلة والغضب والأنانية دون رادع، وتُزيّن لصاحبها الذنب أو الكسل أو إيذاء الآخرين وتُبرّره له.',
    descriptionEn:
      'The soul driven by unrestrained impulses, anger, and immediate gratification, rationalizing harmful habits without inner restraint.',
    signsAr: 'تبرير الخطأ، سرعة الغضب، إهمال الصلاة، التعلّق بالهوى، وضعف تأنيب الضمير.',
    signsEn: 'Justifying wrongs, quick anger, neglecting prayer, and weak inner conscience.',
    howToRiseAr:
      'ابدأ بكسر طاعتها في أمر صغير يومياً: أخّر غضبك ١٠ ثوانٍ، حافظ على صلاة الفريضة في وقتها، واطلب العون الصادق من الله.',
    howToRiseEn:
      'Break its automatic grip with one small daily victory: pause 10 seconds before anger, anchor your five prayers, and sincerely ask Allah for strength.',
  },
  {
    level: 2,
    nameAr: '٢. النفس اللوّامة',
    nameEn: '2. Al-Nafs al-Lawwamah (The Self-Reproaching Soul)',
    quranVerseAr: '﴿وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ﴾',
    quranRefAr: 'سورة القيامة: ٢',
    quranRefEn: 'Surah Al-Qiyamah 75:2',
    quranRef: { surah: 75, ayah: 2 },
    descriptionAr:
      'هي بداية اليقظة والضمير الحي؛ تخطئ أحياناً لكنها لا ترضى بالخطأ، فتلوم صاحبها وتوقظه للاستغفار والرجوع وتصحيح المسار.',
    descriptionEn:
      'The awakening of living conscience: it may stumble, yet refuses complacency—reproaching itself toward repentance and reform.',
    signsAr: 'الندم الصادق بعد الذنب، الصراع الداخلي بين الخير والهوى، وكثرة الاستغفار والرجوع.',
    signsEn: 'Sincere remorse after mistakes, inner moral struggle, and frequent return to repentance.',
    howToRiseAr:
      'حوّل اللوم من «جلد ذات محبط» إلى «خطة إصلاح هادئة»: استغفر فوراً، أتبع السيئة حسنة تمحها، واختر صحبة تعينك على الثبات.',
    howToRiseEn:
      'Turn remorse from despair into constructive action: seek forgiveness immediately, follow a slip with a good deed, and keep uplifting company.',
  },
  {
    level: 3,
    nameAr: '٣. النفس الملهَمة',
    nameEn: '3. Al-Nafs al-Mulhamah (The Inspired Soul)',
    quranVerseAr: '﴿فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ۝ قَدْ أَفْلَحَ مَن زَكَّاهَا﴾',
    quranRefAr: 'سورة الشمس: ٨–٩',
    quranRefEn: 'Surah Ash-Shams 91:8–9',
    quranRef: { surah: 91, ayah: 8, endAyah: 9 },
    descriptionAr:
      'نفسٌ صفت بصيرتها بالمجاهدة فأصبحت تميّز بوضوح بين طريق التقوى وطريق الفجور، وتجد في قلبها أنساً بالطاعة ونفوراً من المعصية.',
    descriptionEn:
      'A soul clarified through steady discipline, discerning swiftly between righteousness and harm, finding growing sweetness in obedience.',
    signsAr: 'حلاوة المناجاة، سرعة الانتباه لخواطر السوء، حب نفع الناس، والحياء من الله في الخلوة.',
    signsEn: 'Sweetness in prayer, swift awareness of negative impulses, love of serving others, and private integrity.',
    howToRiseAr:
      'اثبت على ورد قرآني يومي وأذكار الصباح والمساء، واحذر العُجب بالطاعة؛ فالتواضع يحفظ نور الإلهام.',
    howToRiseEn:
      'Stay consistent with daily Quran and morning/evening Adhkar, and guard against pride—humility preserves inner clarity.',
  },
  {
    level: 4,
    nameAr: '٤. النفس المطمئنة',
    nameEn: '4. Al-Nafs al-Mutma’innah (The Tranquil Soul)',
    quranVerseAr: '﴿يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ﴾',
    quranRefAr: 'سورة الفجر: ٢٧',
    quranRefEn: 'Surah Al-Fajr 89:27',
    quranRef: { surah: 89, ayah: 27 },
    descriptionAr:
      'هي النفس التي سكنت بذكر الله ووثقت بوعده، فلا يزلزلها الخوف من الرزق ولا يطغى عليها الغرور عند النعمة؛ قلبها مستقرٌّ في التوكل.',
    descriptionEn:
      'The soul anchored in remembrance of Allah and calm trust—neither shattered by anxiety over provision nor intoxicated by worldly success.',
    signsAr: 'هدوء القلب عند الأزمات، سلامة الصدر من الحقد، الثبات على الأخلاق في الرخاء والشدة، والأنس بذكر الله.',
    signsEn: 'Steadiness under pressure, a heart free of malice, consistent ethics in ease and hardship, and peace in Dhikr.',
    howToRiseAr:
      'وسّع دائرة الإحسان الخفي وجبر الخواطر، وداوم على شكر النعم الخفية والظاهرة.',
    howToRiseEn:
      'Expand quiet acts of kindness and comforting others, while deepening daily gratitude.',
  },
  {
    level: 5,
    nameAr: '٥. النفس الراضية',
    nameEn: '5. Al-Nafs al-Radiyah (The Contented Soul)',
    quranVerseAr: '﴿ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً﴾',
    quranRefAr: 'سورة الفجر: ٢٨',
    quranRefEn: 'Surah Al-Fajr 89:28',
    quranRef: { surah: 89, ayah: 28 },
    descriptionAr:
      'نفسٌ بلغت كمال الثقة بحكمة الله، فترضى بقضائه وتدبيره بعد الأخذ الكامل بالأسباب، لا تتسخط ولا تعترض، وترى الخير في اختيار الله لها.',
    descriptionEn:
      'A soul at complete peace with Allah’s wisdom after doing its utmost—free from bitterness, trusting the hidden mercy in every decree.',
    signsAr: 'زوال التسخط والشكوى المُرّة، الرضا بما قسم الله مع استمرار العمل بإتقان، وحسن الظن الدائم بالله.',
    signsEn: 'Freedom from resentful complaining, serene contentment alongside diligent effort, and enduring good expectation of Allah.',
    howToRiseAr:
      'تدبّر قوله ﷺ: «عجباً لأمر المؤمن إن أمره كله خير»، واشكر الله في السراء واصبر برضا في الضراء.',
    howToRiseEn:
      'Live by the Hadith: “Wondrous is the believer’s affair—all of it is good,” pairing gratitude in ease with serene patience in trials.',
  },
  {
    level: 6,
    nameAr: '٦. النفس المرضيّة',
    nameEn: '6. Al-Nafs al-Mardiyyah (The Soul Pleasing to Allah)',
    quranVerseAr: '﴿رَاضِيَةً مَّرْضِيَّةً ۝ فَادْخُلِي فِي عِبَادِي ۝ وَادْخُلِي جَنَّتِي﴾',
    quranRefAr: 'سورة الفجر: ٢٨–٣٠',
    quranRefEn: 'Surah Al-Fajr 89:28–30',
    quranRef: { surah: 89, ayah: 28, endAyah: 30 },
    descriptionAr:
      'هي ثمرة الرضا والصدق والإحسان؛ حين يرضى العبد عن ربه فيرضى الله عنه، فيوفّقه في قوله وعمله ويجعل له قبولاً ورحمة بين خلقه.',
    descriptionEn:
      'The radiant fruit of sincerity and contentment: when a servant is truly pleased with Allah, Allah is pleased with them, blessing their speech, deeds, and mercy.',
    signsAr: 'رحمة واسعة بالخلق، إخلاصٌ صافٍ بلا تكلّف، ولسانٌ رطب بذكر الله، وأثرٌ طيب حيثما حلّ.',
    signsEn: 'Wide compassion for creation, effortless sincerity, a tongue moist with remembrance, and gentle benefit wherever one goes.',
    howToRiseAr:
      'الجمع بين حلاوة القرب من الله وخدمة عباده بتواضع تام وابتغاء وجهه وحده.',
    howToRiseEn:
      'Unite intimate devotion to Allah with humble, selfless service to His creation.',
  },
  {
    level: 7,
    nameAr: '٧. النفس الكاملة (المزكّاة الصافية)',
    nameEn: '7. Al-Nafs al-Kamilah (The Purified, Balanced Soul)',
    quranVerseAr: '﴿قَدْ أَفْلَحَ مَن زَكَّاهَا﴾',
    quranRefAr: 'سورة الشمس: ٩',
    quranRefEn: 'Surah Ash-Shams 91:9',
    quranRef: { surah: 91, ayah: 9 },
    descriptionAr:
      'هي غاية الكمال البشري التي تحققت بأعلى صورها في الأنبياء عليهم السلام ويقترب منها المؤمنون الصادقون بقدر اتباعهم للنبي ﷺ: توازنٌ تام بين العبادة والعمل، والعقل والقلب، والرحمة والقوة.',
    descriptionEn:
      'The summit of purified human balance—embodied supremely by the Prophets and approached by faithful believers through following Prophet Muhammad ﷺ in harmony of worship, action, mercy, and strength.',
    signsAr: 'تطابق السرّ والعلن، عمارة الأرض بنية الآخرة، والرحمة بالخلق دون ضعف أو مداهنة.',
    signsEn: 'Total alignment of private and public life, building the world for the Hereafter, and compassionate strength.',
    howToRiseAr:
      'اجعل النبي ﷺ ميزانك اليومي في بيتك وعملك وعلاقتك بربك، وجدّد التوبة والشكر في كل يوم.',
    howToRiseEn:
      'Make Prophet Muhammad ﷺ your daily compass in home, work, and worship, renewing gratitude and humility every day.',
  },
];

/**
 * 13 Comprehensive, Verified Tazkiyah & Ethics Dossiers across 3 Core Axes
 */
export const TAZKIYAH_DOSSIERS: TazkiyahDossier[] = [
  // =========================================================================
  // AXIS 1: منهج الزاهد الحقيقي والتوكل مقابل التواكل
  // =========================================================================
  {
    id: 'true-zahid-philosophy',
    axis: 'zahid-tawakkul',
    titleAr: 'الزهد الحقيقي في منظور «الزاهد» مقابل الفهم المغلوط',
    titleEn: 'True Zuhd in Al-Zahid’s Vision vs. Common Misconceptions',
    subtitleAr: 'الزهد ليس فراغ اليد من الدنيا، بل فراغ القلب من التعلّق بها',
    subtitleEn: 'True Zuhd is not having empty hands from the world, but an unattached heart',
    summaryAr:
      'يظن كثيرٌ من الناس خطأً أن «الزاهد» هو الفقير المنعزل عن الحياة أو التارك للعمل والنجاح؛ بينما الزهد الإسلامي الأصيل — وهو فلسفة منصة الزاهد — أن تمتلك الدنيا وتعمّرها بيدك، وألا تسمح لها أبداً أن تستعبد قلبك أو تُنسيك الله.',
    summaryEn:
      'Many mistakenly imagine a “Zahid” as someone poor, passive, or withdrawn from society. Authentic Islamic Zuhd—the core ethos of Al-Zahid—means building and holding worldly means in your hand without ever letting them enslave your heart.',
    sections: [
      {
        headingAr: '١. القاعدة الذهبية: الدنيا في يدك لا في قلبك',
        headingEn: '1. The Golden Rule: The World in Your Hand, Never in Your Heart',
        bodyAr:
          'سُئل الإمام أحمد بن حنبل رحمه الله: أيكون الرجل ذا مالٍ وفي الوقت نفسه زاهداً؟ فقال: «نعم، إن كان لا يفرح بزيادتها ولا يحزن بنقصانها!». والزاهد الحقيقي يعمل وينجح ويُتقن مهنته ويغني نفسه وأسرته، لكنه يرى المال والمنصب وسيلةً للخير والإعمار، لا إلهاً يُعبد ولا معياراً لكرامة الإنسان.',
        bodyEn:
          'Imam Ahmad ibn Hanbal was asked: Can a wealthy person still be a true Zahid? He answered: “Yes—if they neither grow arrogant when wealth increases nor lose their peace when it decreases.” A true Zahid excels in work and provides generously while treating wealth strictly as a tool for good.',
      },
      {
        headingAr: '٢. نماذج عظيمة للزهد المنتج في القرآن والسيرة',
        headingEn: '2. Great Models of Productive Zuhd in the Quran & Seerah',
        bodyAr:
          'كان نبي الله سليمان عليه السلام ملكاً عظيماً، ومع ذلك أثنى الله عليه بقوله ﴿نِعْمَ الْعَبْدُ إِنَّهُ أَوَّابٌ﴾. وكان سيدنا عثمان بن عفان وسيدنا عبد الرحمن بن عوف رضي الله عنهما من أثرياء الصحابة ومن العشرة المبشرين بالجنة، جهّزوا الجيوش وأطعموا الفقراء وحفروا الآبار، وكانت أموالهم في أيديهم لا في قلوبهم.',
        bodyEn:
          'Prophet Sulayman governed a vast kingdom yet earned Quranic praise as an exemplary servant. Companions like Uthman ibn Affan and Abd al-Rahman ibn Awf were extraordinarily successful merchants who funded public wells and cared for the needy—holding wealth in their hands, never in their hearts.',
      },
      {
        headingAr: '٣. لماذا يرفض الإسلام الزهد السلبي والرهبنة المنعزلة؟',
        headingEn: '3. Why Islam Rejects Passive Withdrawal',
        bodyAr:
          'جاء الإسلام ليجمع بين صلاح القلب وعمارة الأرض؛ فالله استخلف الإنسان ليبني ويعمل ويكون يداً عليا تُعطي وتنفع المجتمع، لا عالةً على غيره. وقد أرشد القرآن إلى التوازن الكامل: ابتغِ بعملك الدار الآخرة، ولا تنسَ نصيبك الحلال الطيب من الدنيا.',
        bodyEn:
          'Islam unites spiritual purity with active stewardship of Earth. Believers are called to be the “upper hand” that builds, gives, and uplifts society—balancing pursuit of the Hereafter with lawful excellence in worldly life.',
      },
    ],
    quranVerseAr: '﴿وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ﴾',
    quranRefAr: 'سورة القصص: ٧٧',
    quranRefEn: 'Surah Al-Qasas 28:77',
    quranMeaningAr:
      'اطلب بما رزقك الله من مال وقوة وعلم ثواب الآخرة، ولا تترك حظك الحلال من الدنيا، وأحسن إلى الناس كما أحسن الله إليك.',
    quranMeaningEn:
      'Seek through what Allah has granted you the home of the Hereafter, and do not forget your lawful share of this world—and do good as Allah has been good to you.',
    quranRef: { surah: 28, ayah: 77 },
    hadithTextAr: 'قال ﷺ: «الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ، احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ»',
    hadithRefAr: 'صحيح مسلم: ٢٦٦٤',
    hadithTextEn:
      '“The strong believer is better and more beloved to Allah than the weak believer, though there is good in both. Strive for what benefits you, seek Allah’s help, and never give up.”',
    hadithRefEn: 'Sahih Muslim 2664',
    practicalStepsAr: [
      'اجعل نيتك في دراستك وعملك أن تُغني نفسك وأهلك وتنفع الناس لتتحول ساعات عملك إلى عبادة.',
      'تصدّق بجزء ثابت من دخلك أو وقتك كل أسبوع لتدرّب قلبك على أنك تملك الدنيا ولا تملكك.',
      'تذكّر عند أي خسارة دنيوية أنها في اليد لا في القلب، فسلامة دينك ورضاك بالله هما رأس مالك الحقيقي.',
    ],
    practicalStepsEn: [
      'Intend your study and work to support family and serve society so every productive hour becomes worship.',
      'Give a consistent weekly charity of money or time to train your heart in detachment.',
      'When facing a worldly setback, remind yourself it touched your hand, not your soul.',
    ],
    goldenRuleAr: 'الزهد الحقيقي ليس فراغ اليد من الدنيا، بل فراغ القلب من التعلّق بها؛ يدٌ تعمل وتُبدع، وقلبٌ متعلّقٌ بالله وحده.',
    goldenRuleEn: 'True Zuhd is not empty hands, but a free heart: hands that build with excellence, and a heart anchored in Allah alone.',
    sourceAr: 'الإمام أحمد (الزهد) · الإمام الغزالي (إحياء علوم الدين) · الأزهر الشريف',
    sourceEn: 'Imam Ahmad · Imam Al-Ghazali · Al-Azhar Al-Sharif',
    keywordsAr: ['الزهد', 'معنى الزهد', 'منظور الزاهد', 'فراغ القلب', 'الدنيا في اليد', 'الزهد الحقيقي', 'الغنى والزهد'],
    keywordsEn: ['zuhd', 'asceticism', 'true zahid', 'detachment', 'wealth and faith'],
  },
  {
    id: 'tawakkul-vs-tawakul',
    axis: 'zahid-tawakkul',
    titleAr: 'التوكل على الله والفرق الحاسم بين التوكل والتواكل',
    titleEn: 'True Tawakkul (Reliance on Allah) vs. Passive Tawakul',
    subtitleAr: 'العمل بالأسباب مع تفويض النتائج لله — وموقف «أخوه أعبد منه»',
    subtitleEn: 'Full diligence paired with trusting Allah—and the timeless lesson of productive faith',
    summaryAr:
      'التوكل هو أن تبذل أقصى ما تستطيع من السعي والتخطيط والإتقان بجوارحك، ثم تسلّم النتيجة بقلب مطمئن إلى الله سبحانه؛ أما التواكل فهو الكسل وترك الأخذ بالأسباب بحجة الاعتماد على القدر، وهو ما حذّر منه الإسلام أشد التحذير.',
    summaryEn:
      'Tawakkul means exerting your best planning and effort with your limbs while entrusting the outcome peacefully to Allah. Tawakul is laziness disguised as piety—a mindset Islam firmly rejects.',
    sections: [
      {
        headingAr: '١. قصة العاكف في المسجد وأخيه الذي يعمل: «أخوه أعبد منه»',
        headingEn: '1. The Man in the Mosque & His Working Brother: “His Brother Is Greater in Worship”',
        bodyAr:
          'من أعظم المواقف التربوية الموروثة في كتب التزكية والسير (ورُوي مثله عن النبي ﷺ مرسلاً وعن الفاروق عمر بن الخطاب رضي الله عنه) أن رجلاً انقطع للعبادة في المسجد ليلاً ونهاراً، فسُئل: من يُطعمه وينفق عليه؟ قالوا: أخوه يعمل وينفق عليه! فجاء الجواب الحاسم: «أخوه أعبدُ منه!» (وفي رواية: «أخوه خيرٌ منه عند الله»). لأن السعي الحلال وكفاية الأهل والمجتمع عبادة عظيمة لا يجوز تعطيلها باسم التفرغ.',
        bodyEn:
          'In a celebrated lesson preserved across classical works of ethics (reported in narrations linked to the Prophet ﷺ and Umar ibn al-Khattab), a man remained exclusively inside the mosque worshipping day and night. When asked who fed and supported him, people replied: “His brother works and provides for him.” The decisive response came: “His working brother is more devoted in worship than he is!” Honest work that sustains others is itself a noble act of worship.',
      },
      {
        headingAr: '٢. حديث الطير وحديث الناقة: معادلة التوكل الكاملة',
        headingEn: '2. The Birds & The Camel: The Complete Equation of Tawakkul',
        bodyAr:
          'حين وصف النبي ﷺ المتوكلين حق التوكل قال: «كما يرزق الطير، تغدو خماصاً وتروح بطاناً» — لاحظ كلمة «تغدو»! فالطير لا يجلس في عُشّه ينتظر الطعام بل يخرج من الفجر يبحث ويسعى! وحين سأله أعرابي: أأرسل ناقتي وأتوكل أم أعقلها وأتوكل؟ قال ﷺ بوضوح حاسم: «اعْقِلْهَا وَتَوَكَّلْ».',
        bodyEn:
          'The Prophet ﷺ illustrated true reliance through birds that “go out early morning hungry and return full”—they leave their nests and strive! And when a Bedouin asked whether to leave his camel untied and trust Allah, the Prophet ﷺ replied decisively: “Tie her first, then trust in Allah.”',
      },
      {
        headingAr: '٣. الفارق العملي في حياتك اليومية (الدراسة، العمل، والشفاء)',
        headingEn: '3. Practical Difference in Study, Career & Health',
        bodyAr:
          'المتوكل على الله يذاكر جيداً ويستعد للامتحان ثم يدعو الله بالتوفيق ويطمئن؛ والمريض يتناول الدواء ويراجع الطبيب ثم يسأل الله الشفاء؛ والباحث عن الرزق يتعلّم ويطوّر مهاراته ويسعى ثم يثق أن الله لا يضيع أجر من أحسن عملاً. أما التواكل فترك المذاكرة والعمل مع تمنّي النجاح بلا جهد!',
        bodyEn:
          'A person of Tawakkul studies diligently, takes medicine, and builds skills—then places calm trust in Allah for the result. Tawakul abandons preparation while expecting miracles without effort.',
      },
    ],
    quranVerseAr: '﴿فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ﴾',
    quranRefAr: 'سورة آل عمران: ١٥٩',
    quranRefEn: 'Surah Aal-E-Imran 3:159',
    quranMeaningAr:
      'إذا تشاورت وخططت وعقدت العزم على العمل الصالح فاعتمد بقلبك على الله وحده، إن الله يحب المعتمدين عليه مع الأخذ بالأسباب.',
    quranMeaningEn:
      'Once you have consulted and resolved upon a sound course of action, put your trust in Allah—surely Allah loves those who rely upon Him.',
    quranRef: { surah: 3, ayah: 159 },
    hadithTextAr: 'قال ﷺ: «لَوْ أَنَّكُمْ تَتَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ، تَغْدُو خِمَاصاً وَتَرُوحُ بِطَاناً» وقال للأعرابي: «اعْقِلْهَا وَتَوَكَّلْ»',
    hadithRefAr: 'سنن الترمذي: ٢٣٤٤ و ٢٥١٧ (صحيح) · وصحيح البخاري: ٢٠٧٢ في فضل عمل اليد',
    hadithTextEn:
      '“If you truly relied upon Allah, He would provide for you as He provides for the birds: they go out hungry in the morning and return full at dusk.” And: “Tie your camel, then put your trust in Allah.”',
    hadithRefEn: 'Jami at-Tirmidhi 2344 & 2517 · Sahih al-Bukhari 2072',
    practicalStepsAr: [
      'قبل كل هدف (امتحان، مشروع، عمل) اكتب ٣ أسباب عملية واضحة ستبذلها اليوم ثم استعن بالله.',
      'بعد بذل الجهد الكامل، أوقف القلق والوسواس وفوّض النتيجة لله بقولك: «حسبي الله ونعم الوكيل».',
      'احذر الكسل المزيّف باسم الرضا؛ فالسعي الحلال نفسه طاعةٌ وأجرٌ حتى لو تأخرت النتيجة.',
    ],
    practicalStepsEn: [
      'Before any exam or project, write 3 concrete actions you will execute today, then pray for Allah’s help.',
      'Once you have done your best, release anxious overthinking and entrust the outcome to Allah.',
      'Never confuse laziness with contentment—honest striving is rewarded even before outcomes appear.',
    ],
    goldenRuleAr: 'التوكل = أخذٌ كاملٌ بالأسباب بالجوارح + اعتمادٌ كاملٌ على الله بالقلب؛ والتواكل = تعطيلٌ للأسباب وادّعاءٌ للاعتماد.',
    goldenRuleEn: 'Tawakkul = full effort with your hands + full trust in your heart; Tawakul = neglecting effort while claiming trust.',
    sourceAr: 'صحيح البخاري · سنن الترمذي · إحياء علوم الدين للغزالي · الأزهر الشريف',
    sourceEn: 'Sahih al-Bukhari · Jami at-Tirmidhi · Al-Ghazali · Al-Azhar',
    keywordsAr: ['التوكل', 'التواكل', 'الفرق بين التوكل والتواكل', 'اعقلها وتوكل', 'اخوه اعبد منه', 'اخوه افضل منه', 'الأخذ بالأسباب'],
    keywordsEn: ['tawakkul', 'tawakul', 'trust in allah', 'tie your camel', 'effort and faith'],
  },
  {
    id: 'worship-work-earth',
    axis: 'zahid-tawakkul',
    titleAr: 'العبادة والعمل وإعمار الأرض: كيف يصير يومك كله عبادة؟',
    titleEn: 'Worship, Work & Building the Earth: Turning Daily Life into Devotion',
    subtitleAr: 'الإسلام لا يفصل بين محراب الصلاة وميدان العمل والعلم والإتقان',
    subtitleEn: 'Islam never separates the prayer mat from honest work, science, and excellence',
    summaryAr:
      'من أعظم خصائص التزكية الإسلامية أن العبادة ليست محصورة في دقائق الصلاة فقط؛ بل كل عمل نافع تتقنه بنية صالحة — دراسة، هندسة، طب، تجارة، تربية أبناء، وخدمة أهل — يُكتب لك في ميزان حسناتك.',
    summaryEn:
      'In Islamic spirituality, worship is not confined to minutes on a prayer mat. Every lawful profession, study hour, and family responsibility done with excellence and sincere intention counts as ongoing worship.',
    sections: [
      {
        headingAr: '١. حديث «إن الله يحب إذا عمل أحدكم عملاً أن يتقنه»',
        headingEn: '1. Excellence (Itqan) as a Beloved Act of Worship',
        bodyAr:
          'أرسى النبي ﷺ مبدأ الإتقان والجودة كقيمة إيمانية؛ فالمسلم الزاهد لا يغش ولا يهمل ولا يُسلّم عملاً ناقصاً، بل يرى مراقبة الله في كل تفصيلة يقدمها للناس، فيكون قدوةً في مهنته وعلمه.',
        bodyEn:
          'The Prophet ﷺ elevated excellence (Itqan) to an act beloved by Allah. A conscientious believer never cuts corners or deceives, bringing integrity and care to every task.',
      },
      {
        headingAr: '٢. كيف تحوّل عاداتك اليومية إلى عبادات مأجورة؟',
        headingEn: '2. Transforming Everyday Habits into Rewarded Worship',
        bodyAr:
          'قال معاذ بن جبل رضي الله عنه: «إني لأحتسب نومتي كما أحتسب قومتي!»؛ أي أنه ينام بنية التقوي على طاعة الله والعمل الصالح، فيُؤجر حتى على نومه وراحته وأكله وطلب رزقه.',
        bodyEn:
          'Companion Muadh ibn Jabal said: “I seek reward in my sleep just as I seek reward in my night prayer”—showing how righteous intention turns rest, meals, and daily work into rewarded worship.',
      },
    ],
    quranVerseAr: '﴿فَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ وَاذْكُرُوا اللَّهَ كَثِيرًا لَّعَلَّكُمْ تُفْلِحُونَ﴾',
    quranRefAr: 'سورة الجمعة: ١٠',
    quranRefEn: 'Surah Al-Jumu’ah 62:10',
    quranMeaningAr:
      'إذا فرغتم من الصلاة فانطلقوا في الأرض للعمل والسعي وطلب الرزق الحلال مع دوام ذكر الله لتفوزوا بالفلاح.',
    quranMeaningEn:
      'Once the prayer is concluded, disperse through the land, seek from the bounty of Allah, and remember Allah often so that you may succeed.',
    quranRef: { surah: 62, ayah: 10 },
    hadithTextAr: 'قال ﷺ: «مَا أَكَلَ أَحَدٌ طَعَاماً قَطُّ خَيْراً مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ، وَإِنَّ نَبِيَّ اللَّهِ دَاوُدَ عَلَيْهِ السَّلَامُ كَانَ يَأْكُلُ مِنْ عَمَلِ يَدِهِ»',
    hadithRefAr: 'صحيح البخاري: ٢٠٧٢',
    hadithTextEn:
      '“No one ever ate better food than what they earned by the work of their own hands; indeed, Allah’s Prophet Dawud used to eat from the work of his hands.”',
    hadithRefEn: 'Sahih al-Bukhari 2072',
    practicalStepsAr: [
      'ابدأ عملك أو مذاكرتك كل صباح بنية واضحة: «اللهم إني نويت بهذا العمل نفع الناس وإغناء نفسي بالحلال».',
      'أدِّ عملك بإتقان وأمانة سواء كان هناك رقيب أم لم يكن.',
      'وازن بين وقت العبادة ووقت السعي ووقت الأسرة دون إفراط ولا تفريط.',
    ],
    practicalStepsEn: [
      'Begin work or study each morning with a conscious intention to benefit others lawfully.',
      'Deliver honest excellence whether supervised or unobserved.',
      'Keep steady balance between worship, productive work, and family care.',
    ],
    goldenRuleAr: 'الصلاة تشحن قلبك، والعمل الصالح المتقن يترجم صلاتك إلى نورٍ يعمّر الحياة.',
    goldenRuleEn: 'Prayer recharges your heart; honest, excellent work translates prayer into light that builds the world.',
    sourceAr: 'صحيح البخاري · الإمام النووي (رياض الصالحين) · الأزهر الشريف',
    sourceEn: 'Sahih al-Bukhari · Imam Al-Nawawi · Al-Azhar',
    keywordsAr: ['العمل عبادة', 'اتقان العمل', 'إعمار الأرض', 'الكسب الحلال', 'تنظيم اليوم', 'النية الصالحة'],
    keywordsEn: ['work as worship', 'itqan', 'excellence', 'lawful earning', 'daily balance'],
  },
  {
    id: 'qanaah-and-ambition',
    axis: 'zahid-tawakkul',
    titleAr: 'القناعة والطموح المشروع: توازن النفس الغنية',
    titleEn: 'Contentment (Qana’ah) & Healthy Ambition: True Wealth of the Soul',
    subtitleAr: 'لماذا لا تتعارض القناعة مع السعي للنجاح والتفوق؟',
    subtitleEn: 'Why inner contentment harmonizes completely with noble ambition and excellence',
    summaryAr:
      'القناعة لا تعني الرضا بالفشل أو التوقف عن التطور، بل تعني رضا القلب بما قسم الله لك بعد بذل جهدك، وسلامة صدرك من الحسد والطمع والانكسار أمام المظاهر.',
    summaryEn:
      'Qana’ah never means settling for mediocrity. It means inner peace with Allah’s provision after giving your best—free from envy, greed, or obsession with appearances.',
    sections: [
      {
        headingAr: '١. الغنى الحقيقي غنى النفس',
        headingEn: '1. True Riches Belong to the Soul',
        bodyAr:
          'كم من صاحب مال وفير يعيش في قلقٍ دائم وشعورٍ بالفقر والخوف، وكم من إنسان بسيط يعيش في سعةِ صدرٍ وكرمٍ وسعادة! لأن الشبع الحقيقي في القلب الراضي الشاكر لا في كثرة الأرقام.',
        bodyEn:
          'Many possess abundant wealth yet live in constant restlessness, while grateful hearts enjoy serenity and generosity—because true richness is inner sufficiency.',
      },
      {
        headingAr: '٢. كيف تجمع بين الطموح العالي والقلب الراضي؟',
        headingEn: '2. Uniting High Ambition with a Contented Heart',
        bodyAr:
          'اطمح لأعلى الدرجات في العلم والعمل والنجاح الحلال، واسعَ بكل همّة، لكن اربط سعادتك وكرامتك برضا الله وصدق سعيك، لا بالمقارنة المرهقة بحياة الآخرين.',
        bodyEn:
          'Aim high in knowledge, skill, and lawful success, while anchoring your dignity in sincerity and Allah’s pleasure rather than exhausting comparisons with others.',
      },
    ],
    quranVerseAr: '﴿وَلَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾',
    quranRefAr: 'سورة إبراهيم: ٧',
    quranRefEn: 'Surah Ibrahim 14:7',
    quranMeaningAr: 'لئن شكرتم نعمي بالقلب واللسان والعمل الصالح لأزيدنكم من فضلي وبركتي.',
    quranMeaningEn: 'If you are truly grateful, I will surely increase you in blessing and favor.',
    quranRef: { surah: 14, ayah: 7 },
    hadithTextAr: 'قال ﷺ: «لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ»',
    hadithRefAr: 'صحيح البخاري: ٦٤٤٦ · صحيح مسلم: ١٠٥١',
    hadithTextEn: '“True wealth does not lie in abundance of possessions; true wealth is the richness of the soul.”',
    hadithRefEn: 'Sahih al-Bukhari 6446 · Sahih Muslim 1051',
    practicalStepsAr: [
      'توقف عن مقارنة حياتك بصور المظاهر على مواقع التواصل، وعدّد ٣ نعم تملكها كل مساء.',
      'افرح لنجاح غيرك وادعُ له بالبركة لتطهر قلبك وتنال بمثل دعوتك.',
    ],
    practicalStepsEn: [
      'Step away from social-media comparisons and name 3 blessings every evening.',
      'Rejoice in others’ lawful success and pray for their blessing.',
    ],
    goldenRuleAr: 'اسعَ بطموح المتوكلين، وعِش بغنى الشاكرين.',
    goldenRuleEn: 'Strive with the ambition of the diligent, and live with the serenity of the grateful.',
    sourceAr: 'صحيح البخاري وصحيح مسلم · ابن القيم (مدارج السالكين)',
    sourceEn: 'Sahih al-Bukhari & Muslim · Ibn al-Qayyim',
    keywordsAr: ['القناعة', 'غنى النفس', 'الطموح', 'الشكر', 'الرضا', 'المقارنة'],
    keywordsEn: ['contentment', 'qanaah', 'gratitude', 'ambition', 'inner wealth'],
  },

  // =========================================================================
  // AXIS 2: أخلاق النبي ﷺ وأخلاق الفرسان وأخلاق الصحابة
  // =========================================================================
  {
    id: 'ethics-foundation-of-islam',
    axis: 'prophetic-ethics',
    titleAr: 'الأخلاق أساس الدين: أنت الواجهة الحقيقية للإسلام',
    titleEn: 'Noble Character as the Core of Islam: Representing Your Faith',
    subtitleAr: 'العبادة علاقتك بربك، وأخلاقك في التعامل هي ثمرة الدين التي يراها الناس',
    subtitleEn: 'Worship connects you to Allah; your character is the living face of Islam people witness',
    summaryAr:
      'لخّص النبي ﷺ غاية بعثته كلها في جملة خالدة: «إنما بُعثت لأتمم صالح الأخلاق». فالصلاة والصيام لا يبلغان غايتهما إذا انفصلا عن الصدق والأمانة والرحمة واحترام الناس؛ بل إن المسلم يُعرّف الناس بدينه بأخلاقه ومعاملته قبل كلامه.',
    summaryEn:
      'The Prophet ﷺ summarized his entire mission in one timeless phrase: “I was sent only to perfect noble character.” Prayer and fasting reach their true purpose only when they blossom into honesty, mercy, trustworthiness, and dignity in everyday dealings.',
    sections: [
      {
        headingAr: '١. العبادة التي لا تُثمر خُلقاً ناقصة الثمرة',
        headingEn: '1. Worship Must Blossom into Noble Conduct',
        bodyAr:
          'في حديث المفلس الشهير (صحيح مسلم) سأل النبي ﷺ أصحابه عن المفلس الحقيقي، فبيّن أنه من يأتي بصلاة وصيام وزكاة، لكنه شتم هذا وأكل مال هذا وظلم هذا! وكذلك لما ذُكرت له امرأة كثيرة الصلاة والصيام لكنها تؤذي جيرانها بلسانها قال: «لا خير فيها»! لأن الدين معاملة ورحمة وعدل قبل أن يكون مظهراً.',
        bodyEn:
          'In the famous Hadith of the “Bankrupt Person” (Sahih Muslim), the Prophet ﷺ warned of one who brings prayers and fasting yet harmed, cheated, and insulted others. True religiosity shines in honesty, mercy, and keeping people safe from harm.',
      },
      {
        headingAr: '٢. كيف دخل الإسلام قلوب الشعوب؟ بالأمانة وحسن الخلق',
        headingEn: '2. How Islam Opened Hearts Across Continents: Trustworthiness & Character',
        bodyAr:
          'انتشر الإسلام في جنوب شرق آسيا وشرق أفريقيا وعبر طرق التجارة لا بالقتال، بل بأمانة التجار المسلمين وصدقهم في الكيل والميزان ووفائهم بالعقود ورفقهم بالناس. فأنت في جامعتك وعملك وبيتك وشارعك تمثل صورة هذا الدين العظيم.',
        bodyEn:
          'Islam flourished across entire regions through the honesty, fair trade, and warm integrity of everyday Muslims. In your campus, workplace, and neighborhood, your character speaks louder than any speech.',
      },
    ],
    quranVerseAr: '﴿وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ﴾',
    quranRefAr: 'سورة القلم: ٤',
    quranRefEn: 'Surah Al-Qalam 68:4',
    quranMeaningAr: 'وإنك يا محمد على أعلى درجات الكمال الخلقي في الرحمة والصدق والأمانة والحلم والإحسان.',
    quranMeaningEn: 'And indeed, you [O Muhammad] are of an exalted standard of moral character.',
    quranRef: { surah: 68, ayah: 4 },
    hadithTextAr: 'قال ﷺ: «إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ» وقال ﷺ: «أَقْرَبُكُمْ مِنِّي مَجْلِساً يَوْمَ الْقِيَامَةِ أَحَاسِنُكُمْ أَخْلَاقاً»',
    hadithRefAr: 'مسند أحمد: ٨٩٥٢ (صحيح) · وسنن الترمذي: ٢٠١٨ (حسن صحيح)',
    hadithTextEn:
      '“I was sent solely to perfect noble character.” And: “The closest of you to me in seat on the Day of Judgment are those with the finest character.”',
    hadithRefEn: 'Musnad Ahmad 8952 · Jami at-Tirmidhi 2018',
    practicalStepsAr: [
      'راجع أثر عبادتك في معاملتك: هل صلاتك تمنعك من الكذب والغيبة والغش وإيذاء الناس؟',
      'التزم بالموعد والكلمة والصدق في البيع والشراء والعمل الدراسي والمهني.',
      'كن سفيراً حقيقياً لأخلاق الإسلام بالابتسامة وكف الأذى والعدل مع الجميع.',
    ],
    practicalStepsEn: [
      'Measure your worship by its moral fruit: honesty, gentleness, and fairness.',
      'Honor every promise, deadline, and trust in study, trade, and work.',
      'Represent Islam gracefully through kindness, calm speech, and justice toward all.',
    ],
    goldenRuleAr: 'الصلاة والصيام علاقتك بربك، وأخلاقك في التعامل هي الرسالة الصامتة التي يقرأ الناس فيها جمال الإسلام.',
    goldenRuleEn: 'Worship is your bond with Allah; your character is the living message through which people see the beauty of Islam.',
    sourceAr: 'صحيح مسلم · مسند أحمد · الشيخ محمد الغزالي (خُلق المسلم) · الأزهر الشريف',
    sourceEn: 'Sahih Muslim · Sheikh Muhammad al-Ghazali · Al-Azhar',
    keywordsAr: ['الأخلاق اساس الدين', 'مكارم الاخلاق', 'انما بعثت لاتمم', 'الدين المعاملة', 'تمثيل الدين', 'المفلس'],
    keywordsEn: ['ethics in islam', 'noble character', 'foundation of religion', 'manners'],
  },
  {
    id: 'prophet-uswah-hasanah',
    axis: 'prophetic-ethics',
    titleAr: 'أخلاق النبي ﷺ في بيته ومع الناس («ولكم في رسول الله أسوة حسنة»)',
    titleEn: 'Character of Prophet Muhammad ﷺ at Home & With People',
    subtitleAr: 'القدوة الإنسانية الكاملة في الرحمة والحلم وجبر الخاطر والتواضع',
    subtitleEn: 'The complete human role model in mercy, forbearance, empathy, and humility',
    summaryAr:
      'لم تكن أخلاق النبي ﷺ مثالية نظرية بعيدة، بل سيرة حية موثّقة في بيته وسوقه ومع أهله وأصحابه وحتى مع من أساء إليه؛ كان يخصف نعله ويخدم أهله، ولم يضرب خادماً ولا امرأة قط، وقابل الأذى بالعفو والرفق.',
    summaryEn:
      'Prophet Muhammad’s ﷺ character was lived transparently every day: helping with household chores, never striking a spouse or servant, comforting the grieving, and answering hostility with dignity and forgiveness.',
    sections: [
      {
        headingAr: '١. خُلق النبي ﷺ داخل بيته («خيركم خيركم لأهله»)',
        headingEn: '1. His Character Inside His Own Home',
        bodyAr:
          'سُئلت السيدة عائشة رضي الله عنها: ما كان النبي ﷺ يصنع في بيته؟ فقالت: «كان يكون في مهنة أهله — تعني خدمة أهله — فإذا حضرت الصلاة خرج إلى الصلاة» (البخاري). وقال أنس بن مالك رضي الله عنه: «خدمتُ النبي ﷺ عشر سنين، فما قال لي أفٍّ قط، ولا قال لشيء صنعته: لِمَ صنعته؟» (متفق عليه).',
        bodyEn:
          'Lady Aisha (RA) reported that at home he helped in household service until prayer time (Bukhari). Anas ibn Malik served him for ten full years and testified: “He never once sighed in irritation at me or scolded me harshly.” (Bukhari & Muslim).',
      },
      {
        headingAr: '٢. جبر الخواطر والرحمة بالضعفاء والحلم عند الإساءة',
        headingEn: '2. Comforting Broken Hearts & Forbearance Under Provocation',
        bodyAr:
          'حين جذب أعرابي رداءه بقوة حتى أثّر في عنقه الشريف وطالبه بغلظة، التفت إليه النبي ﷺ مبتسماً وأمر له بعطاء! وحين مات عصفور صغير لطفل يُدعى أبا عمير ذهب النبي ﷺ يواسيه بلطف: «يا أبا عمير ما فعل النُّغير؟». ويوم فتح مكة عفا عن أهلها قائلاً: «اذهبوا فأنتم الطلقاء».',
        bodyEn:
          'When a harsh desert traveler yanked his cloak roughly, the Prophet ﷺ turned with a smile and ordered him given aid. He even comforted a young boy whose pet bird had died, and on the triumphant day of Makkah he declared universal amnesty.',
      },
    ],
    quranVerseAr: '﴿لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ لِّمَن كَانَ يَرْجُو اللَّهَ وَالْيَوْمَ الْآخِرَ وَذَكَرَ اللَّهَ كَثِيرًا﴾',
    quranRefAr: 'سورة الأحزاب: ٢١',
    quranRefEn: 'Surah Al-Ahzab 33:21',
    quranMeaningAr:
      'لقد جعل الله لكم في سيرة رسوله محمد ﷺ وأخلاقه قدوة صالحة كاملة يُقتدى بها لمن يرجو رحمة الله ولقاءه.',
    quranMeaningEn:
      'There has certainly been for you in the Messenger of Allah an excellent example for anyone who hopes in Allah and the Last Day.',
    quranRef: { surah: 33, ayah: 21 },
    hadithTextAr: 'قال ﷺ: «خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي»',
    hadithRefAr: 'سنن الترمذي: ٣٨٩٥ (صحيح)',
    hadithTextEn: '“The best among you are those who are best to their families, and I am the best of you to my family.”',
    hadithRefEn: 'Jami at-Tirmidhi 3895 (Sahih)',
    practicalStepsAr: [
      'أدخل السرور اليوم على أهل بيتك بمساعدة عملية وكلمة طيبة تأسّياً بالنبي ﷺ.',
      'تدرّب على مقابلة الجفاء بابتسامة وحلم، واجبر خاطر طفل أو مسنّ أو زميل حزين.',
    ],
    practicalStepsEn: [
      'Help proactively at home today and offer warm appreciation following the Prophet’s ﷺ example.',
      'Meet harshness with calm grace and comfort someone who feels overlooked.',
    ],
    goldenRuleAr: 'مقياس عظمة الأخلاق يبدأ من داخل بيتك؛ فمن صلح خُلقه مع أهله والمستضعفين صلح مع العالم كله.',
    goldenRuleEn: 'True greatness of character begins inside your home—whoever is gentle with family and the vulnerable uplifts the world.',
    sourceAr: 'صحيح البخاري · صحيح مسلم · الشمائل المحمدية للترمذي',
    sourceEn: 'Sahih al-Bukhari · Sahih Muslim · Al-Shama’il al-Muhammadiyyah',
    keywordsAr: ['اخلاق الرسول', 'اسوة حسنة', 'ولكم في رسول الله', 'خيركم لأهله', 'جبر الخاطر', 'القدوة النبوية'],
    keywordsEn: ['prophetic character', 'uswah hasanah', 'role model', 'kindness at home'],
  },
  {
    id: 'chivalry-ethics-fursan',
    axis: 'prophetic-ethics',
    titleAr: 'أخلاق الفرسان والمروءة في الإسلام (الشجاعة، النخوة، الوفاء، وكرم النفس)',
    titleEn: 'Ethics of Islamic Chivalry (Futuwwah & Muru’ah): Courage, Honor & Generosity',
    subtitleAr: 'المسلم الكريم صاحب نخوة ووفاء، يترفع عن الدنايا وينصر الضعيف',
    subtitleEn: 'A believer of true chivalry stands for the vulnerable, keeps promises, and rises above pettiness',
    summaryAr:
      'لم يُربِّ الإسلام أبناءه على الضعف أو السلبية، بل ربّاهم على «أخلاق الفرسان والمروءة»: شجاعة في الحق، نخوة ومروءة في إغاثة الملهوف، وفاء بالعهد ولو مع المخالف، وعفو عند المقدرة، وكرم نفس يترفع عن الغيبة والخيانة والغدر.',
    summaryEn:
      'Islam cultivates noble chivalry (Futuwwah & Muru’ah): moral courage for truth, rushing to protect the vulnerable, honoring covenants even with rivals, forgiving from a position of strength, and rising above gossip, betrayal, and pettiness.',
    sections: [
      {
        headingAr: '١. أركان «أخلاق الفرسان» في المنهج الإسلامي',
        headingEn: '1. The Pillars of Islamic Chivalry',
        bodyAr:
          'تجمع المروءة والفتوّة الإسلامية ست صفات راقية: (١) الصدق والوفاء بالعهد مهما كانت الظروف، (٢) نصرة المظلوم وإغاثة الملهوف، (٣) العفو والصفح عند المقدرة لا عن عجز، (٤) كرم اليد واللسان وستر عيوب الناس، (٥) احترام الكبير وحفظ كرامة المرأة وحماية الضعيف، (٦) التواضع مع القوة والترفع عن صغائر الانتقام.',
        bodyEn:
          'Islamic chivalry unites six timeless traits: unwavering truthfulness and honoring agreements; defending the wronged; forgiving from strength; generosity of hand and shielding others’ faults; honoring elders, women, and the vulnerable; and humble dignity.',
      },
      {
        headingAr: '٢. حلف الفضول وموقف الفارس المسلم في السلم والشدة',
        headingEn: '2. Hilf al-Fudul & Chivalry in Peace and Crisis',
        bodyAr:
          'شهد النبي ﷺ قبل البعثة «حلف الفضول» لنصرة المظلوم في مكة، وقال بعد الإسلام بفخر: «لو دُعيتُ به في الإسلام لأجبت». وفي كل عصر يبقى الفارس المسلم هو الذي يأمن الناس جانبه، ويقف مع الحق والعدل بشهامة وأدب.',
        bodyEn:
          'Before Prophethood, Muhammad ﷺ witnessed the Pact of Virtue (Hilf al-Fudul) to defend the oppressed, later affirming: “Were I invited to it in Islam, I would gladly answer.” True chivalry always stands with justice and mercy.',
      },
    ],
    quranVerseAr: '﴿وَلَمَن صَبَرَ وَغَفَرَ إِنَّ ذَٰلِكَ لَمِنْ عَزْمِ الْأُمُورِ﴾',
    quranRefAr: 'سورة الشورى: ٤٣',
    quranRefEn: 'Surah Ash-Shura 42:43',
    quranMeaningAr:
      'ولمن صبر على الأذى وعفا مع قدرته على الرد، فإن ذلك من أعلى مراتب العزيمة والشجاعة الخلقية.',
    quranMeaningEn:
      'And whoever is patient and forgives—indeed, that is of the matters requiring greatest resolve and strength.',
    quranRef: { surah: 42, ayah: 43 },
    hadithTextAr: 'قال ﷺ: «الْمُسْلِمُ أَخُو الْمُسْلِمِ لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ، وَمَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ»',
    hadithRefAr: 'صحيح البخاري: ٢٤٤٢ · صحيح مسلم: ٢٥٨٠',
    hadithTextEn:
      '“A Muslim is a brother to another—never wronging or abandoning them. Whoever fulfills a brother’s need, Allah fulfills their need.”',
    hadithRefEn: 'Sahih al-Bukhari 2442 · Sahih Muslim 2580',
    practicalStepsAr: [
      'دافع عن غائب يُذكر بسوء في مجلسك؛ فحفظ أعراض الغائبين من أسمى أخلاق الفرسان.',
      'أوفِ بكل وعد تقطعه ولو كان بسيطاً، وتجنب الغدر أو كسر الخواطر عند الخلاف.',
      'بادر بقضاء حاجة محتاج أو إكرام ضعيف دون انتظار مقابل أو تصوير.',
    ],
    practicalStepsEn: [
      'Defend the honor of anyone spoken ill of in their absence.',
      'Keep even the smallest promise and stay dignified during disagreements.',
      'Quietly help someone in need without seeking praise or publicity.',
    ],
    goldenRuleAr: 'أخلاق الفرسان أن تكون قوياً بلا ظلم، رحيماً بلا ضعف، وفياً بعهدك، حافظاً لكرامة الناس في حضورهم وغيابهم.',
    goldenRuleEn: 'True chivalry is strength without cruelty, mercy without weakness, loyalty to your word, and guarding others’ dignity.',
    sourceAr: 'صحيح البخاري ومسلم · الإمام الماوردي (أدب الدنيا والدين) · الأزهر الشريف',
    sourceEn: 'Sahih al-Bukhari & Muslim · Al-Mawardi · Al-Azhar',
    keywordsAr: ['اخلاق الفرسان', 'المروءة', 'النخوة', 'الفتوة', 'الشجاعة', 'الوفاء', 'الشهامة', 'كرم النفس'],
    keywordsEn: ['chivalry', 'futuwwah', 'muruah', 'courage', 'honor', 'loyalty'],
  },
  {
    id: 'sahabah-brotherhood-ethics',
    axis: 'prophetic-ethics',
    titleAr: 'أخلاق الصحابة الكرام في تعاملهم مع بعضهم البعض',
    titleEn: 'Ethics of the Noble Companions With One Another',
    subtitleAr: 'إيثار الأنصار، أدب الخلاف بين أبي بكر وعمر، وحياء عثمان وكرم علي',
    subtitleEn: 'Altruism of the Ansar, gracious reconciliation between Abu Bakr & Umar, and Uthman’s modesty',
    summaryAr:
      'تربّى الصحابة في مدرسة النبي ﷺ فصنعوا أعظم مجتمع أخلاقي في التاريخ: يتسابقون إلى الخير دون حسد، ويعترفون بالخطأ بشجاعة، ويعتذرون فوراً عند الزلل، ويُؤثرون إخوانهم على أنفسهم.',
    summaryEn:
      'Nurtured in the Prophet’s ﷺ school, the Companions built a community of selfless generosity, rapid reconciliation after any friction, mutual respect, and zero envy.',
    sections: [
      {
        headingAr: '١. إيثار الأنصار وقصة الضيف الذي نزل فيه القرآن',
        headingEn: '1. Altruism of the Ansar Immortalized in the Quran',
        bodyAr:
          'لما نزل ضيفٌ جائعٌ على أحد الأنصار ولم يكن في بيته إلا قوت صبيانه، نوّم صبيانه وأطفأ السراج وتظاهر هو وزوجته بالأكل ليأكل الضيف حتى يشبع! فنزل فيهما قول الله تعالى ﴿وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ وَلَوْ كَانَ بِهِمْ خَصَاصَةٌ﴾ (صحيح البخاري).',
        bodyEn:
          'When a hungry guest arrived at an Ansari home with barely enough food for the children, the couple gently put the children to sleep, dimmed the lamp, and pretended to eat so their guest could eat his fill—earning eternal Quranic praise (59:9, Bukhari).',
      },
      {
        headingAr: '٢. أدب الاختلاف وسرعة الاعتذار بين أبي بكر وعمر',
        headingEn: '2. Swift Reconciliation Between Abu Bakr & Umar',
        bodyAr:
          'وقع يوماً خلافٌ عابر بين أبي بكر الصديق وعمر بن الخطاب رضي الله عنهما فأغضب أبو بكر عمر، فندم أبو بكر فوراً وتبعه يطلب منه الصفح قائلاً: «اغفر لي يا عمر!»، وحين عاد عمر نادماً يبحث عن أبي بكر لم يهدأ حتى تصافيا عند النبي ﷺ (صحيح البخاري). فالكبار لا يتكبرون عن الاعتذار!',
        bodyEn:
          'When a brief disagreement occurred between Abu Bakr and Umar (RA), Abu Bakr immediately sought Umar’s forgiveness, and Umar hurried back in remorse until both reconciled warmly (Bukhari). True nobility never considers apologizing beneath itself.',
      },
      {
        headingAr: '٣. التنافس النبيل بلا حسد: أبو بكر وعمر في خدمة العجوز العمياء',
        headingEn: '3. Noble Competition Without Envy',
        bodyAr:
          'كان عمر بن الخطاب يتفقد امرأة مسنّة كفيفة في أطراف المدينة فجراً فيجد أن أحداً قد سبقه فكنس بيتها وأعدّ طعامها، فراقب الفجر ليعرف من يسبقه إلى الخير فإذا هو الخليفة أبو بكر الصديق رضي الله عنه! تنافسٌ في الخفاء يجمع القلوب ولا يفرقها.',
        bodyEn:
          'Umar went at dawn to serve an elderly blind woman only to discover someone had already swept her home and prepared her meal—it was Caliph Abu Bakr serving secretly before sunrise! Healthy competition in goodness unites hearts.',
      },
    ],
    quranVerseAr: '﴿وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ وَلَوْ كَانَ بِهِمْ خَصَاصَةٌ ۚ وَمَن يُوقَ شُحَّ نَفْسِهِ فَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ﴾',
    quranRefAr: 'سورة الحشر: ٩',
    quranRefEn: 'Surah Al-Hashr 59:9',
    quranMeaningAr:
      'ويقدّمون إخوانهم المحتاجين على أنفسهم حتى مع حاجتهم، ومن سلم قلبه من البخل والشح فأولئك هم الفائزون.',
    quranMeaningEn:
      'They give preference to others over themselves even when in need; whoever is protected from inner stinginess—it is they who are successful.',
    quranRef: { surah: 59, ayah: 9 },
    hadithTextAr: 'قال ﷺ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ»',
    hadithRefAr: 'صحيح البخاري: ١٣ · صحيح مسلم: ٤٥',
    hadithTextEn: '“None of you truly believes until they love for their brother what they love for themselves.”',
    hadithRefEn: 'Sahih al-Bukhari 13 · Sahih Muslim 45',
    practicalStepsAr: [
      'إذا أخطأت في حق صديق أو أخ فبادر بالاعتذار الصادق فوراً على خُلق أبي بكر الصديق.',
      'اصنع معروفاً خفياً هذا الأسبوع لا يعلم به إلا الله.',
    ],
    practicalStepsEn: [
      'If you hurt a friend or sibling, apologize promptly and sincerely as Abu Bakr did.',
      'Perform one completely anonymous act of kindness this week.',
    ],
    goldenRuleAr: 'أخوة الصحابة كانت إيثاراً في العطاء، وسرعةً في الاعتذار، وتنافساً شريفاً في الخير بلا حسد.',
    goldenRuleEn: 'The Companions’ brotherhood shone in selfless giving, swift apology, and generous competition in good.',
    sourceAr: 'صحيح البخاري · صحيح مسلم · صور من حياة الصحابة',
    sourceEn: 'Sahih al-Bukhari · Sahih Muslim · Biographies of the Companions',
    keywordsAr: ['اخلاق الصحابة', 'ايثار الانصار', 'ابو بكر وعمر', 'الأخوة في الإسلام', 'الاعتذار', 'تعامل الصحابة'],
    keywordsEn: ['companions ethics', 'sahabah manners', 'brotherhood', 'altruism', 'reconciliation'],
  },
  {
    id: 'sahabah-family-mercy',
    axis: 'prophetic-ethics',
    titleAr: 'أخلاق الصحابة مع أهل بيتهم وأبنائهم',
    titleEn: 'How the Noble Companions Treated Their Spouses & Children',
    subtitleAr: 'المودة، سعة الصدر، التواضع في البيت، وتربية الأبناء بالحب والقدوة',
    subtitleEn: 'Affection, patience, humility at home, and raising children through warmth and example',
    summaryAr:
      'لم يكن الصحابة أبطالاً في الميادين فحسب، بل كانوا آباءً وأزواجاً في غاية الرقة والحكمة والوفاء داخل بيوتهم؛ يعرفون حق الزوجة ويصبرون على الخلاف ويحترمون عقول أبنائهم ويداعبونهم.',
    summaryEn:
      'The Companions were not heroes only in public life; inside their homes they were tender spouses and wise fathers who honored their wives’ feelings, showed patience under stress, and nurtured children with warmth.',
    sections: [
      {
        headingAr: '١. سعة صدر الفاروق عمر بن الخطاب مع زوجته',
        headingEn: '1. Umar ibn al-Khattab’s Patience & Wisdom at Home',
        bodyAr:
          'جاء رجلٌ يشكو زوجته إلى أمير المؤمنين عمر بن الخطاب رضي الله عنه، فسمع زوجة عمر ترفع صوتها عليه وعمر ساكت! فهمّ الرجل بالانصراف، فناداه عمر وقال بحكمة بليغة: «تحمّلتها لحقوقها عليّ: إنها طباخة لطعامي، خبّازة لخبزي، غسّالة لثيابي، مرضعة لولدي، وليس ذلك بواجب عليها، ويسكن قلبي بها عن الحرام؛ أفلا أتحملها؟!».',
        bodyEn:
          'When a man came to complain about his wife and heard Caliph Umar patiently listening to his own wife speaking firmly, Umar reminded him: “She cooks, cares for my home, nurtures my children out of generosity, and brings peace to my heart—shall I not bear with her patiently?”',
      },
      {
        headingAr: '٢. وفاء علي وفاطمة وتعاون البيت، وتربية ابن عباس وابن عمر',
        headingEn: '2. Partnership of Ali & Fatimah and Raising Confident Youth',
        bodyAr:
          'كان بيت علي وفاطمة رضي الله عنهما مثالاً في المشاركة والرحمة والتواصي بذكر الله قبل النوم (التسبيح والتحميد والتكبير). وكان الصحابة يُجلسون أبناءهم في مجالس العلم والكبار ليمنحوهم الثقة — كما فعل عمر حين استشار الشاب عبد الله بن عباس بين كبار شيوخ بدر، وكما كان أبو بكر يُكرم ابنته أسماء ويدعو لها.',
        bodyEn:
          'Ali and Fatimah shared household burdens and nightly remembrance together, while Companions like Umar included young Ibn Abbas in senior councils to cultivate confidence, wisdom, and dignity in youth.',
      },
    ],
    quranVerseAr: '﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾',
    quranRefAr: 'سورة الروم: ٢١',
    quranRefEn: 'Surah Ar-Rum 30:21',
    quranMeaningAr:
      'ومن دلائل قدرته ورحمته أن جعل الزواج سكناً وطمأنينة، وأودع بين الزوجين المودة والرحمة المتبادلة.',
    quranMeaningEn:
      'Among His signs is that He created for you spouses so that you may find tranquility in them, and He placed between you affection and mercy.',
    quranRef: { surah: 30, ayah: 21 },
    hadithTextAr: 'قال ﷺ: «لَا يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً، إِنْ كَرِهَ مِنْهَا خُلُقاً رَضِيَ مِنْهَا آخَرَ»',
    hadithRefAr: 'صحيح مسلم: ١٤٦٩',
    hadithTextEn:
      '“Let no believing husband resent a believing wife; if he dislikes one trait in her, he will surely be pleased with another.”',
    hadithRefEn: 'Sahih Muslim 1469',
    practicalStepsAr: [
      'اشكر أهل بيتك صراحةً اليوم على تعبهم اليومي، ولا تنظر لجهدهم كأمر مفروغ منه.',
      'خصص وقتاً هادئاً للاستماع لأبنائك أو إخوتك الصغار باحترام ودون سخرية أو استعجال.',
    ],
    practicalStepsEn: [
      'Explicitly thank your family members today for their daily care and effort.',
      'Set aside calm, respectful listening time for children or younger siblings.',
    ],
    goldenRuleAr: 'البيت الذي يسوده الحلم والشكر والرحمة هو أول مدرسة تُصنع فيها الأجيال الصالحة.',
    goldenRuleEn: 'A home filled with patience, gratitude, and mercy is the finest school for raising resilient generations.',
    sourceAr: 'صحيح مسلم · الأدب المفرد للبخاري · الأزهر الشريف',
    sourceEn: 'Sahih Muslim · Al-Adab al-Mufrad · Al-Azhar',
    keywordsAr: ['اخلاق الصحابة مع اهل بيتهم', 'تعامل الصحابة مع الزوجة', 'الاسرة', 'عمر بن الخطاب وزوجته', 'تربية الابناء'],
    keywordsEn: ['sahabah family', 'marriage mercy', 'raising children', 'kindness at home'],
  },

  // =========================================================================
  // AXIS 3: مراتب النفس السبع وكيف تتحكم في نفسك وترتقي بها
  // =========================================================================
  {
    id: 'seven-levels-of-soul',
    axis: 'soul-levels',
    titleAr: 'مراتب النفس السبع والفروق الدقيقة بينها',
    titleEn: 'The Seven Levels of the Soul & How They Differ',
    subtitleAr: 'خريطة قرآنية واضحة من النفس الأمّارة بالسوء إلى اللوّامة فالمطمئنة والراضية',
    subtitleEn: 'A clear Quranic map from the impulsive soul to the tranquil and contented soul',
    summaryAr:
      'تتقلب نفس الإنسان بين سبع مراتب ذكرها القرآن الكريم وعلماء التزكية؛ وفهمك لهذه المراتب يمنحك بوصلة صادقة تعرف بها موضع قدمك اليوم، وكيف تصعد درجةً بعد درجة نحو الطمأنينة والرضا.',
    summaryEn:
      'The human soul moves through seven stages outlined in the Quran and classical Islamic psychology. Understanding them gives you an honest mirror of where you stand today and how to rise toward tranquility.',
    sections: [
      {
        headingAr: '١. الفروق الجوهرية بين النفوس الثلاث الكبرى في القرآن',
        headingEn: '1. The Three Major Quranic States of the Soul',
        bodyAr:
          'أوضح القرآن ثلاث محطات رئيسية: (١) النفس الأمّارة بالسوء التي تطيع الشهوة دون مقاومة، (٢) النفس اللوّامة التي تخطئ ثم تستيقظ وتندم وتعود لله، (٣) النفس المطمئنة الراضية المرضيّة التي سكنت بذكر الله وثبتت على الحق. وبين اللوّامة والمطمئنة تأتي «النفس الملهَمة» التي أشرق فيها نور التمييز بين الفجور والتقوى.',
        bodyEn:
          'The Quran highlights three foundational poles: the Impulsive Soul (Ammarah) surrendered to desire, the Self-Reproaching Soul (Lawwamah) alive with conscience and repentance, and the Tranquil, Contented Soul (Mutma’innah / Radiyah / Mardiyyah) resting in peace with Allah—bridged by the Inspired Soul (Mulhamah).',
      },
      {
        headingAr: '٢. النفس ليست جامدة — يمكنك الارتقاء بها في أي لحظة',
        headingEn: '2. Your Soul Is Never Frozen—Growth Is Always Possible',
        bodyAr:
          'ليست النفس الأمّارة قدراً محتوماً على أحد؛ فقد يتحول الإنسان من غفلة شديدة إلى نفس لوّامة ثم مطمئنة بصدق المجاهدة والاستعانة بالله، تماماً كما تتقوى العضلة بالتمرين اليومي الهادئ.',
        bodyEn:
          'No one is permanently trapped in impulsive habits. With sincere effort and Allah’s help, the soul transforms steadily just as discipline strengthens the body day by day.',
      },
    ],
    quranVerseAr: '﴿وَنَفْسٍ وَمَا سَوَّاهَا ۝ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ۝ قَدْ أَفْلَحَ مَن زَكَّاهَا﴾',
    quranRefAr: 'سورة الشمس: ٧–٩',
    quranRefEn: 'Surah Ash-Shams 91:7–9',
    quranMeaningAr:
      'أقسم الله بالنفس البشرية التي خلقها سوية وعلّمها طريق الخير والشر؛ قد فاز ونجح من طهّرها بالطاعة والأخلاق.',
    quranMeaningEn:
      'By the soul and the One who proportioned it, and inspired it with discernment of its wrong and its righteousness—truly successful is the one who purifies it.',
    quranRef: { surah: 91, ayah: 7, endAyah: 9 },
    hadithTextAr: 'قال ﷺ: «الْمُجَاهِدُ مَنْ جَاهَدَ نَفْسَهُ فِي طَاعَةِ اللَّهِ»',
    hadithRefAr: 'سنن الترمذي: ١٦٢١ · مسند أحمد: ٢٣٩٥٨ (صحيح)',
    hadithTextEn: '“The true striver is the one who strives against their own ego in obedience to Allah.”',
    hadithRefEn: 'Jami at-Tirmidhi 1621 (Sahih)',
    practicalStepsAr: [
      'حدّد بصدق اليوم أي مرتبة تغلب على نفسك في معظم أسبوعك (أمارة، لوامة، ملهمة، أم مطمئنة).',
      'اقرأ جدول المراتب السبع أسفل هذا القسم واختر خطوة واحدة عملية للترقي هذا الأسبوع.',
    ],
    practicalStepsEn: [
      'Honestly reflect on which state best describes your recent week.',
      'Use the 7-stage Soul Ascent guide in this section to practice one upward step this week.',
    ],
    goldenRuleAr: 'مجرد حزنك على التقصير علامة حياةٍ في قلبك وبداية انتقالك إلى النفس اللوّامة فالمطمئنة.',
    goldenRuleEn: 'Even feeling remorse over shortcomings is a sign of a living heart moving upward toward peace.',
    sourceAr: 'ابن القيم (الروح ومدارج السالكين) · الإمام الغزالي · الأزهر الشريف',
    sourceEn: 'Ibn al-Qayyim · Imam Al-Ghazali · Al-Azhar',
    keywordsAr: ['مراتب النفس', 'انواع النفس', 'النفس الامارة بالسوء', 'النفس اللوامة', 'النفس المطمئنة', 'النفس الراضية', 'النفس المرضية'],
    keywordsEn: ['levels of the soul', 'nafs ammarah', 'nafs lawwamah', 'nafs mutmainnah', 'soul stages'],
  },
  {
    id: 'controlling-the-nafs',
    axis: 'soul-levels',
    titleAr: 'كيف تتحكم في نفسك وتنتصر على الهوى والغضب؟',
    titleEn: 'Mastering Self-Control: Overcoming Impulses & Anger',
    subtitleAr: 'منهج عملي لضبط الشهوات والانفعال لأن النفس أمّارة بالسوء',
    subtitleEn: 'Practical Islamic tools to discipline desires and anger without burnout',
    summaryAr:
      'السيطرة على النفس لا تكون بالقسوة المدمّرة ولا بالاستسلام العاجز، بل بالذكاء الإيماني: سدّ أبواب الفتنة قبل وقوعها، وضبط ثواني الغضب الأولى، واستبدال العادة السيئة بعادة نافعة مع الاستعانة بالله.',
    summaryEn:
      'Self-mastery comes neither from harsh self-hatred nor helpless surrender, but from wise discipline: closing triggers before temptation peaks, mastering the first 10 seconds of anger, and replacing harmful habits with healthy ones.',
    sections: [
      {
        headingAr: '١. القاعدة الأولى: اقطع «الخطرة» قبل أن تصير «فكرة» ثم «عادة»',
        headingEn: '1. Catch the Thought Before It Becomes a Habit',
        bodyAr:
          'بيّن ابن القيم أن كل معصية تبدأ بخطرة عابرة، فإن لم تدفعها صارت فكرة، ثم إرادة، ثم فعلاً، ثم عادة يصعب كسرها. ودفع الخطرة في أول ثانية بالاستعاذة والانشغال بشيء نافع أسهل ألف مرة من مقاومة العادة بعد رسوخها.',
        bodyEn:
          'Ibn al-Qayyim noted that every harmful habit starts as a fleeting thought; redirecting it in the very first moment through seeking refuge in Allah and shifting focus is far easier than fighting an entrenched habit.',
      },
      {
        headingAr: '٢. العلاج النبوي العملي للغضب والانفعال',
        headingEn: '2. The Prophetic Protocol for Controlling Anger',
        bodyAr:
          'علّمنا النبي ﷺ أربع خطوات فورية عند الغضب: (١) الاستعاذة بالله من الشيطان الرجيم، (٢) السكوت وعدم الرد لحظة الفوران، (٣) تغيير الوضعية (إن كنت واقفاً فاجلس)، (٤) الوضوء بالماء البارد ليُطفئ حرارة الانفعال. فالشجاع الحقيقي هو من يملك نفسه عند الغضب.',
        bodyEn:
          'The Prophet ﷺ gave a 4-step reset for anger: seek refuge in Allah, stay silent in the heat of the moment, change posture (sit down if standing), and make cool Wudu—because true strength is mastering oneself in anger.',
      },
    ],
    quranVerseAr: '﴿وَأَمَّا مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الْهَوَىٰ ۝ فَإِنَّ الْجَنَّةَ هِيَ الْمَأْوَىٰ﴾',
    quranRefAr: 'سورة النازعات: ٤٠–٤١',
    quranRefEn: 'Surah An-Nazi’at 79:40–41',
    quranMeaningAr:
      'وأما من استحضر عظمة ربه ووقف أمامه بحياء، ومنع نفسه عن اتباع الشهوات المحرّمة، فإن الجنة هي مستقره ومأواه.',
    quranMeaningEn:
      'As for the one who feared standing before their Lord and restrained the soul from base desire—indeed, Paradise will be their refuge.',
    quranRef: { surah: 79, ayah: 40, endAyah: 41 },
    hadithTextAr: 'قال ﷺ: «لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ»',
    hadithRefAr: 'صحيح البخاري: ٦١١٤ · صحيح مسلم: ٢٦٠٩',
    hadithTextEn: '“True strength is not in wrestling others down; the truly strong person is the one who controls themselves in anger.”',
    hadithRefEn: 'Sahih al-Bukhari 6114 · Sahih Muslim 2609',
    practicalStepsAr: [
      'احذف من هاتفك أو يومك أبرز مسبّب يجرّك إلى الغفلة أو الذنب (سدّ الذريعة أسهل من الصراع المستمر).',
      'طبّق قاعدة الـ ١٠ ثوانٍ والسكوت والجلوس عند أول شرارة غضب اليوم.',
      'إذا ضعفت يوماً فلا تيأس: توضأ وصلِّ ركعتين وابدأ صفحة جديدة فوراً.',
    ],
    practicalStepsEn: [
      'Remove the biggest digital or environmental trigger that pulls you toward distraction or sin.',
      'Apply the 10-second pause and silence rule at the first spark of anger today.',
      'If you ever slip, make Wudu, pray two calm Rak’ahs, and reset immediately without despair.',
    ],
    goldenRuleAr: 'أقوى انتصار يحققه الإنسان في حياته هو انتصاره الهادئ على غضبه وهواه.',
    goldenRuleEn: 'The greatest victory any human achieves is calm mastery over anger and impulse.',
    sourceAr: 'صحيح البخاري ومسلم · ابن القيم (الفوائد) · الأزهر الشريف',
    sourceEn: 'Sahih al-Bukhari & Muslim · Ibn al-Qayyim · Al-Azhar',
    keywordsAr: ['التحكم في النفس', 'ضبط النفس', 'مجاهدة النفس', 'علاج الغضب', 'الهوى', 'الشهوات', 'ترويض النفس'],
    keywordsEn: ['self control', 'discipline', 'anger management', 'overcoming desires', 'nafs'],
  },
  {
    id: 'daily-ascent-with-allah',
    axis: 'soul-levels',
    titleAr: 'كيف تقوّي علاقتك مع الله وترتقي بنفسك يوماً بعد يوم؟',
    titleEn: 'How to Strengthen Your Relationship With Allah Day by Day',
    subtitleAr: 'خطة عملية متدرجة للشباب والكبار تبدأ بخطوات بسيطة وتُثمر ثباتاً حقيقياً',
    subtitleEn: 'A gentle, realistic daily roadmap for youth and adults that builds lasting closeness to Allah',
    summaryAr:
      'كثير من الشباب يسأل بصدق: «عايز أبدأ أقوّي علاقتي مع ربنا، أعمل إيه؟». السرّ ليس في الحماس المؤقت ليوم واحد ثم الانقطاع، بل في ٥ خطوات بسيطة ثابتة يحبها الله لأنها «أدومها وإن قلّ».',
    summaryEn:
      'Many young people sincerely ask: “How do I start getting closer to Allah?” The secret is never exhausting one-day bursts followed by burnout, but 5 gentle, consistent daily anchors that build lasting love and serenity.',
    sections: [
      {
        headingAr: '١. الخطوات الخمس للارتقاء اليومي بعلاقتك مع الله',
        headingEn: '1. Five Realistic Steps to Grow Closer Every Day',
        bodyAr:
          '١) أصلِح صلاتك الخمس أولاً: صلِّها في وقتها ولو بخشوع بسيط وتدريجي، فهي حبل الوصل الأول بينك وبين الله.\n٢) ورد قرآني يومي صغير ثابت: صفحتان أو ٥ دقائق يومياً بتدبّر خير من هجر القرآن شهراً ثم ختمه في يوم.\n٣) أذكار الصباح والمساء (٣ دقائق): حصنٌ لقلبك وهدوءٌ ليومك.\n٤) ناجِ ربك بلسانك العادي في السجود أو قبل النوم: احكِ له همومك وطموحاتك بصدق كأقرب سميع رحيم.\n٥) ٣ دقائق محاسبة قبل النوم + صحبة صالحة: اشكر الله على خير اليوم، استغفر من التقصير، وجالس من يذكّرك بالله.',
        bodyEn:
          '1) Anchor your 5 daily prayers on time with gradual calm focus.\n2) Keep a small, unbreakable daily Quran habit (even 5 minutes of calm reflection).\n3) Read brief morning & evening Adhkar (3 minutes) to guard your peace.\n4) Speak to Allah honestly in Dua in your own words during Sujood or before sleep.\n5) Spend 3 quiet minutes nightly in gratitude & Istighfar, and stay near uplifting friends.',
      },
      {
        headingAr: '٢. ماذا لو فترت همّتي يوماً أو قصّرت؟',
        headingEn: '2. What If My Motivation Dips or I Slip?',
        bodyAr:
          'الإيمان يزيد وينقص بطبيعة البشر؛ والمؤمن الذكي لا يترك الطريق إذا تعثّر! بل يرجع فوراً بوضوء وركعتين واستغفار، ويتمسّك بقاعدة النبي ﷺ الذهبية: «أحب الأعمال إلى الله أدومها وإن قلّ».',
        bodyEn:
          'Faith naturally ebbs and flows. Never abandon the path after a low day—simply make Wudu, ask forgiveness, and resume your small consistent routine, honoring the Hadith: “The most beloved deeds to Allah are the most consistent, even if small.”',
      },
    ],
    quranVerseAr: '﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ﴾',
    quranRefAr: 'سورة العنكبوت: ٦٩',
    quranRefEn: 'Surah Al-Ankabut 29:69',
    quranMeaningAr:
      'والذين بذلوا الجهد الصادق للوصول إلينا وطاعتنا لنفتحنّ لهم أبواب الهداية والثبات والتوفيق، وإن الله مع المحسنين.',
    quranMeaningEn:
      'Those who strive sincerely for Our sake—We will surely guide them to Our ways; and indeed, Allah is with the doers of excellence.',
    quranRef: { surah: 29, ayah: 69 },
    hadithTextAr: 'قال ﷺ فيما يرويه عن ربه عز وجل: «وَإِنْ تَقَرَّبَ إِلَيَّ شِبْراً تَقَرَّبْتُ إِلَيْهِ ذِرَاعاً، وَإِنْ أَتَانِي يَمْشِي أَتَيْتُهُ هَرْوَلَةً»',
    hadithRefAr: 'صحيح البخاري: ٧٤٠٥ · صحيح مسلم: ٢٦٧٥ (حديث قدسي)',
    hadithTextEn:
      'Allah the Exalted says: “If My servant draws near to Me by a handspan, I draw near to them by an arm’s length; and if they come to Me walking, I come to them swiftly.”',
    hadithRefEn: 'Sahih al-Bukhari 7405 · Sahih Muslim 2675 (Hadith Qudsi)',
    practicalStepsAr: [
      'ابدأ اليوم بخطوة واحدة ثابتة: الصلاة في وقتها + صفحتين من القرآن + ٣ دقائق أذكار.',
      'تحدث مع الله في سجودك الليلة بصدق وعفوية واطلب منه أن يحبّب إليك الطاعة.',
      'استخدم مسارات التزكية الـ ٧ أيام في هذا القسم لتثبيت العادة خطوة بخطوة.',
    ],
    practicalStepsEn: [
      'Start today with a steady baseline: prayers on time + 2 pages of Quran + 3 minutes of Adhkar.',
      'Speak to Allah sincerely in Sujood tonight and ask Him to make faith sweet to your heart.',
      'Follow a 7-day Tazkiyah Track in this section to lock in your daily rhythm.',
    ],
    goldenRuleAr: 'أنت تخطو نحو الله خطوةً صادقة، فيفتح لك الله أبواب القرب والسكينة والهداية.',
    goldenRuleEn: 'Take one sincere step toward Allah, and He opens doors of peace and guidance far beyond your expectation.',
    sourceAr: 'صحيح البخاري ومسلم · الأزهر الشريف · منهج التدرج النبوي',
    sourceEn: 'Sahih al-Bukhari & Muslim · Al-Azhar Moderation',
    keywordsAr: ['تقوية العلاقة مع الله', 'اقوي علاقتي مع ربنا', 'ابدأ الالتزام', 'القرب من الله', 'الارتقاء بالنفس', 'تزكية النفس'],
    keywordsEn: ['get closer to allah', 'strengthen faith', 'spiritual growth', 'daily routine', 'starting islam'],
  },
  {
    id: 'maqamat-ikhlas-tawbah',
    axis: 'soul-levels',
    titleAr: 'مقامات القلوب الكبرى: الإخلاص، التوبة، الخشوع، والمراقبة',
    titleEn: 'Major Stations of the Heart: Sincerity, Repentance, Humility & Presence',
    subtitleAr: 'أربعة أصول تُحيي القلب وتفتح أبواب البركة والقبول',
    subtitleEn: 'Four foundational inner stations that revive the heart and bring lasting serenity',
    summaryAr:
      'صلاح الأعمال مرتبط بصلاح القلوب؛ فالإخلاص يُصحّح الوجهة، والتوبة تغسل الذنوب وتجدد الأمل، والخشوع يُذوّقك حلاوة الصلاة، ومراقبة الله تصنع الأمانة في الخلوة والعلن.',
    summaryEn:
      'Every outward deed draws its worth from the heart: sincerity purifies direction, repentance renews hope, humility awakens prayer, and consciousness of Allah builds private and public integrity.',
    sections: [
      {
        headingAr: '١. الإخلاص والتوبة: باب الرحمة الذي لا يُغلق',
        headingEn: '1. Sincerity & Repentance: Mercy’s Ever-Open Door',
        bodyAr:
          'الإخلاص أن تقصد بعملك وجه الله لا مدح الناس، والتوبة النصوح لها ٣ أركان بسيطة: الإقلاع عن الذنب، والندم الصادق، والعزم على عدم العودة (مع ردّ الحقوق إن تعلّقت بالعباد). والله يفرح بتوبة عبده ويمحو السيئات ويبدلها حسنات.',
        bodyEn:
          'Sincerity seeks Allah’s pleasure rather than applause, while sincere repentance rests on three clear steps: stopping the wrong, feeling genuine remorse, and resolving not to return (plus restoring others’ rights if harmed).',
      },
      {
        headingAr: '٢. الخشوع والمراقبة (مقام الإحسان)',
        headingEn: '2. Khushu’ in Prayer & Living Consciousness (Ihsan)',
        bodyAr:
          'حين تقف للصلاة تذكّر أنك بين يدي الملك الرحيم، اقرأ الفاتحة بهدوء وتوقف عند كل آية؛ واجعل مقام الإحسان — «أن تعبد الله كأنك تراه» — رفيقك في خلوتك وعملك ومعاملاتك.',
        bodyEn:
          'Pause calmly between verses of Al-Fatihah as you stand before the Most Merciful, and carry Ihsan—“to worship Allah as though you see Him”—into every private and public moment.',
      },
    ],
    quranVerseAr: '﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا﴾',
    quranRefAr: 'سورة الزمر: ٥٣',
    quranRefEn: 'Surah Az-Zumar 39:53',
    quranMeaningAr:
      'قل لعبادي الذين أكثروا من الذنوب: لا تيأسوا أبداً من رحمة الله، فإن الله يغفر الذنوب كلها لمن تاب وأناب.',
    quranMeaningEn:
      'Say: O My servants who have transgressed against themselves, never despair of Allah’s mercy—indeed, Allah forgives all sins.',
    quranRef: { surah: 39, ayah: 53 },
    hadithTextAr: 'قال ﷺ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»',
    hadithRefAr: 'صحيح البخاري: ١ · صحيح مسلم: ١٩٠٧',
    hadithTextEn: '“Actions are judged strictly by their intentions, and every person receives what they intended.”',
    hadithRefEn: 'Sahih al-Bukhari 1 · Sahih Muslim 1907',
    practicalStepsAr: [
      'جدّد نيتك قبل الصلاة والعمل والصدقة أن تكون خالصة لوجه الله.',
      'صلِّ اليوم صلاة واحدة على الأقل ببطء وتدبر كامل لمعاني سورة الفاتحة.',
    ],
    practicalStepsEn: [
      'Renew a pure intention before prayer, work, and charity today.',
      'Pray at least one daily prayer unhurriedly, reflecting on every verse of Al-Fatihah.',
    ],
    goldenRuleAr: 'مهما تكرر خطؤك، باب التوبة مفتوح؛ فالإخلاص والتوبة يُعيدان للقلب نوره في لحظة.',
    goldenRuleEn: 'No matter how often you stumble, mercy’s door stands open—sincerity and repentance restore the heart’s light immediately.',
    sourceAr: 'صحيح البخاري ومسلم · ابن القيم (مدارج السالكين) · الأزهر الشريف',
    sourceEn: 'Sahih al-Bukhari & Muslim · Ibn al-Qayyim · Al-Azhar',
    keywordsAr: ['الإخلاص', 'التوبة', 'الخشوع', 'مراقبة الله', 'الاحسان', 'مقامات القلوب', 'توبة نصوح'],
    keywordsEn: ['ikhlas', 'sincerity', 'tawbah', 'repentance', 'khushu', 'ihsan'],
  },
  {
    id: 'futuh-al-ghayb-tawakkul',
    axis: 'zahid-tawakkul',
    titleAr: 'مختارات من «فتوح الغيب» (للشيخ عبد القادر الجيلاني): أصول التوكل واليقين والرضا',
    titleEn: 'Selections from “Futuh al-Ghayb” (Sheikh Abd al-Qadir al-Jilani): Tawakkul, Certainty & Contentment',
    subtitleAr: 'المقالات التربوية المنضبطة بالكتاب والسنّة في تحرير القلب من الخوف والتعلّق بغير الله',
    subtitleEn: 'Mainstream Quran-and-Sunnah counsels on freeing the heart from anxiety and grounding trust solely in Allah',
    summaryAr:
      'يُعدّ كتاب «فتوح الغيب» للفقيه الحنبلي الواعظ الشيخ عبد القادر الجيلاني (رحمه الله) من أشهر كتب التزكية والوعظ العملي؛ وننتقي منه هنا خلاصة وصاياه المنضبطة بالكتاب والسنّة في التوكل الصادق، وحفظ الحدود الشرعية، وتحرير القلب من التعلق بالخلق.',
    summaryEn:
      'Selected mainstream moral counsels from Sheikh Abd al-Qadir al-Jilani’s “Futuh al-Ghayb”—anchored firmly in the Quran and Sahih Sunnah—on sincere Tawakkul, upholding Shariah boundaries, and freeing the heart from fear of creation.',
    sections: [
      {
        headingAr: '١. الأصول الثلاثة التي لا بدّ لكل مؤمن منها (المقالة الأولى)',
        headingEn: '1. The Three Essentials for Every Believer (Discourse 1)',
        bodyAr:
          'افتتح الشيخ عبد القادر الجيلاني «فتوح الغيب» بقاعدة ذهبية محكمة: «لا بد لكل مؤمن في سائر أحواله من ثلاثة أشياء: أمرٌ يمتثله، ونهيٌ يجتنبه، وقدرٌ يرضى به». فمن استقام على أوامر الشريعة الظاهرة، واجتنب المحرمات، ورضي بقضاء الله بعد بذل وسعه، استقرّ قلبه في طمأنينة دائمة لا تهزّها تقلبات الدنيا.',
        bodyEn:
          'Al-Jilani opens “Futuh al-Ghayb” with a timeless Sunni rule: “Every believer must uphold three realities in every state: a command to obey, a prohibition to avoid, and a divine decree to accept with contentment.” Balancing outward obedience with inward serenity anchors the heart.',
      },
      {
        headingAr: '٢. تحرير القلب من تعلّقه بالخلق مع الأخذ بالأسباب',
        headingEn: '2. Freeing the Heart from Depending on People While Taking Lawful Means',
        bodyAr:
          'يُنبّه «فتوح الغيب» أن أكثر هموم الإنسان تأتي من تعليق قلبه بالناس رجاءً وخوفاً؛ فإذا صدق التوكل عملتَ بيدك وجوارحك بأقوى الأسباب الشرعية، بينما بقي قلبك مطمئناً أن الرزق والنفع والضر بيد الله وحده، فلا يُذلّك طمع ولا يُفزعك تهديد.',
        bodyEn:
          'Much of human anxiety stems from attaching hope and fear to people rather than Allah. True Tawakkul puts your hands diligently to lawful means while keeping your heart assured that provision and protection belong exclusively to Allah.',
      },
      {
        headingAr: '٣. ضابط المنهج الأزهري الوسطي في قراءة كتب التزكية',
        headingEn: '3. Al-Azhar Moderation Standard for Reading Spiritual Counsel',
        bodyAr:
          'الميزان الحاكم عند أهل السنة والأزهر الشريف هو الكتاب والسنّة الصحيحة؛ فنأخذ من مواعظ العلماء والزهاد الصالحين ما أيقظ القلب ووافق الشرع (كالصدق، والتوكل، والزهد في الحرام، وحسن الخلق)، ونبتعد تماماً عن أي شطحات أو فلسفات غامضة لا أصل لها في الشرع.',
        bodyEn:
          'Mainstream Sunni/Al-Azhar guidance measures every spiritual counsel by the Quran and Sahih Sunnah: embracing clear lessons in sincerity, trust, and ethics while steering clear of speculative or philosophical mysticism.',
      },
    ],
    quranVerseAr: '﴿وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ﴾',
    quranRefAr: 'سورة الطلاق: ٣',
    quranRefEn: 'Surah At-Talaq 65:3',
    quranMeaningAr: 'ومن يفوّض أمره إلى الله مع الأخذ بالأسباب فإن الله كافيه وحافظه ومُبلّغه مراده بحكمته.',
    quranMeaningEn: 'Whoever places true trust in Allah—Allah alone is sufficient for them.',
    quranRef: { surah: 65, ayah: 3 },
    hadithTextAr: 'قال ﷺ: «احْفَظِ اللَّهَ يَحْفَظْكَ، احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ، إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ، وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ»',
    hadithRefAr: 'سنن الترمذي: ٢٥١٦ — حديث حسن صحيح',
    hadithTextEn: '“Be mindful of Allah and He will protect you; when you ask, ask Allah; and when you seek help, seek help from Allah.”',
    hadithRefEn: 'Sunan al-Tirmidhi 2516 — Hasan Sahih',
    practicalStepsAr: [
      'ابدأ يومك بمراجعة الأصول الثلاثة: واجب أؤديه بإتقان، وذنب أجتنبه، وقدر أرضى به بعد بذل وسعي.',
      'توقف عن تعليق أملك وخوفك بمزاج الناس، وجدّد يقينك أن الرزاق هو الله وحده.',
    ],
    practicalStepsEn: [
      'Review the three pillars daily: a duty to perform well, a wrong to avoid, and a decree to accept calmly after effort.',
      'Detach inner peace from people’s moods and anchor certainty in Allah alone.',
    ],
    goldenRuleAr: 'لا بد لكل مؤمن من ثلاثة أشياء: أمرٌ يمتثله، ونهيٌ يجتنبه، وقدرٌ يرضى به — وبها تطمئن الحياة.',
    goldenRuleEn: 'Three essentials steady every believer: a command obeyed, a prohibition avoided, and a decree accepted with grace.',
    sourceAr: 'مختارات منضبطة من «فتوح الغيب» للشيخ عبد القادر الجيلاني · وفق منهج الكتاب والسنّة والأزهر',
    sourceEn: 'Mainstream Selections from “Futuh al-Ghayb” (Sheikh Abd al-Qadir al-Jilani) · Quran & Sunnah Standard',
    keywordsAr: ['فتوح الغيب', 'عبد القادر الجيلاني', 'التوكل', 'الرضا بالقدر', 'تحرير القلب', 'أمر يمتثله ونهي يجتنبه', 'futuh al-ghayb'],
    keywordsEn: ['futuh al-ghayb', 'abdul qadir jilani', 'tawakkul', 'contentment', 'trust in allah'],
  },
  {
    id: 'futuh-al-ghayb-trials-sincerity',
    axis: 'zahid-tawakkul',
    titleAr: 'مختارات من «فتوح الغيب»: أدب الابتلاء وتحويل الشكوى إلى دعاء وإخلاص',
    titleEn: 'Selections from “Futuh al-Ghayb”: Navigating Trials, Prayer & Sincerity',
    subtitleAr: 'كيف يرى المؤمن حكمة الله في الشدائد، ويُطهّر قلبه من السخط والرياء بالتواضع والصدق',
    subtitleEn: 'Seeing Allah’s wisdom in adversity, turning complaints into sincere prayer, and guarding humility',
    summaryAr:
      'يُقدّم الشيخ عبد القادر الجيلاني في مقالاته حول البلاء والصدق علاجاً عملياً للقلب المرهق: أن الابتلاء للمؤمن ليس إهانة بل تطهير ورفع درجات، وأن بثّ الشكوى لله في الدعاء أنفع وأكرم من التسخط عند الخلق.',
    summaryEn:
      'Practical heart therapy from “Futuh al-Ghayb”: trials purify rather than humiliate the believer, and pouring one’s sorrow out to Allah in prayer brings far greater relief than bitter complaining.',
    sections: [
      {
        headingAr: '١. الابتلاء تطهير واصطفاء وليس إهانة',
        headingEn: '1. Trials as Purification, Not Abandonment',
        bodyAr:
          'يُذكّر «فتوح الغيب» أن البلاء للمؤمن كالكِير الذي يُنقّي الذهب من الشوائب؛ فإذا نزل بك ضيق أو مرض أو خسارة، فاجعل أول خطوة مراجعة النفس بالتوبة، ثم الأخذ الجاد بأسباب العلاج والحل، مع الثبات والسكينة وحُسن الظن بأن الفرج قريب.',
        bodyEn:
          'Hardship refines a believer’s character like a furnace purifies gold: respond first with sincere reflection, pursue every practical remedy diligently, and hold firm to optimism that Allah’s relief is near.',
      },
      {
        headingAr: '٢. تحويل الشكوى من الخلق إلى المناجاة والدعاء',
        headingEn: '2. Turning Complaints into Intimate Supplication',
        bodyAr:
          'لا بأس بإخبار الطبيب أو الناصح الأمين بما يُعين على الحل، لكن إكثار الشكوى والتسخط على أقدار الله عند الناس يُضعف القلب ويُذهب السكينة؛ أما بثّ الحزن لله كما فعل نبي الله يعقوب عليه السلام ﴿إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ﴾ فيفتح أبواب السكينة والمدد.',
        bodyEn:
          'Consulting a doctor or trusted advisor is wisdom, whereas endless bitter complaining drains serenity; voicing your sorrow directly to Allah—as Prophet Ya’qub did—opens doors of comfort and strength.',
      },
      {
        headingAr: '٣. الصدق والإخلاص: ميزان قبول الأعمال',
        headingEn: '3. Sincerity & Humility: The True Measure of Deeds',
        bodyAr:
          'من أنفع وصايا «فتوح الغيب» التواضع بعد الطاعة، فلا يُعجب العبد بصلاته ولا بصدقته بل يرى فيها فضل الله وتوفيقه، ويُخفي من أعمال الخير ما يكون خبيئةً بينه وبين ربه.',
        bodyEn:
          'Remain humble after every good deed, recognizing it as Allah’s gift rather than personal merit, and maintain quiet hidden acts of charity known only to Allah.',
      },
    ],
    quranVerseAr: '﴿قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ﴾',
    quranRefAr: 'سورة يوسف: ٨٦',
    quranRefEn: 'Surah Yusuf 12:86',
    quranMeaningAr: 'لا أبثّ همّي وحزني الشديد إلا إلى الله وحده، وأعلم من رحمته ولطفه وفرجه ما لا تعلمون.',
    quranMeaningEn: 'I only complain of my suffering and grief to Allah, and I know from Allah what you do not know.',
    quranRef: { surah: 12, ayah: 86 },
    hadithTextAr: 'قال ﷺ: «عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ... إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ»',
    hadithRefAr: 'صحيح مسلم: ٢٩٩٩',
    hadithTextEn: '“How wondrous is the believer’s affair—all of it is good: if ease comes, they give thanks and it is good; if hardship comes, they persevere and it is good.”',
    hadithRefEn: 'Sahih Muslim 2999',
    practicalStepsAr: [
      'عند أول ضيق اليوم، استبدل التذمر بركعتين ودعاء صادق بـ «إنما أشكو بثي وحزني إلى الله».',
      'اجعل لك اليوم عملاً صالحاً خفياً لا يطّلع عليه أحد من الناس إلا الله.',
    ],
    practicalStepsEn: [
      'At the next moment of stress today, trade complaining for two calm rak’ahs and sincere prayer.',
      'Perform one quiet act of kindness today that nobody sees except Allah.',
    ],
    goldenRuleAr: 'الشكوى إلى الله عزٌ وفرج، والتسخط عند الخلق همٌّ وضعف؛ ومن صبر وأحسن الظن بالله رأى اللطف في قلب الشدة.',
    goldenRuleEn: 'Pouring your heart out to Allah brings dignity and relief, and steady trust uncovers mercy inside every trial.',
    sourceAr: 'مختارات منضبطة من «فتوح الغيب» للشيخ عبد القادر الجيلاني · صحيح مسلم · منهج الأزهر',
    sourceEn: 'Mainstream Selections from “Futuh al-Ghayb” · Sahih Muslim · Al-Azhar Standard',
    keywordsAr: ['فتوح الغيب', 'الابتلاء', 'الشكوى إلى الله', 'الصبر', 'الصدق', 'عبد القادر الجيلاني', 'trials', 'patience'],
    keywordsEn: ['futuh al-ghayb', 'trials', 'patience', 'sincerity', 'complaining to allah'],
  },
];

/**
 * 10 Official Heart Healing Dossier Cards (بطاقات علاج أمراض القلوب)
 * Every card carries: Disease · Signs · Quranic Cure (with Audio/Tafsir) · Prophetic Cure · Daily 7-Day Exercise
 */
export const HEART_HEALING_CARDS: HeartHealingCard[] = [
  {
    id: 'cure-anxiety-distress',
    diseaseAr: 'القلق وضيق الصدر والهمّ النفسي',
    diseaseEn: 'Anxiety, Emotional Distress & Heavy Heart',
    signsAr: 'تشتت الذهن، خوف مستمر من المستقبل، ضيق في التنفس أو الصدر، وشعور بالثقل والوحدة.',
    signsEn: 'Racing worries about the future, tightness in the chest, restlessness, and feeling overwhelmed.',
    quranVerseAr: '﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾',
    quranRefAr: 'سورة الرعد: ٢٨',
    quranRefEn: 'Surah Ar-Ra’d 13:28',
    quranRef: { surah: 13, ayah: 28 },
    quranCureAr: 'تذكّر أن أمرك كله بيد الرحمن الرحيم، واقرأ سورتي الشرح والضحى بتدبّر وهدوء.',
    quranCureEn: 'Anchor your heart in the certainty that your future is in the hands of the Most Merciful, and read Surahs Ash-Sharh & Ad-Duha calmly.',
    propheticCureAr:
      'المواظبة على دعاء الهمّ النبوي: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ» (البخاري)، ودعاء ذي النون: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ» (الترمذي).',
    propheticCureEn:
      'Recite the Prophetic relief supplication: “O Allah, I seek refuge in You from anxiety and grief” (Bukhari) and Prophet Yunus’s prayer: “There is no deity except You; exalted are You!” (Tirmidhi).',
    dailyExerciseAr:
      'خذ نفساً عميقاً، توضأ، صلِّ ركعتين هادئتين، واكتب همّك في سطر واحد ثم قل: «يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله» (٧ مرات).',
    dailyExerciseEn:
      'Breathe slowly, make Wudu, pray two calm Rak’ahs, and repeat “O Ever-Living, O Sustainer, in Your mercy I seek relief—rectify all my affairs” (7x).',
    keywordsAr: ['القلق', 'ضيق الصدر', 'تعبان نفسيا', 'مخنوق', 'الهم والحزن', 'اكتئاب', 'الراحة النفسية'],
    keywordsEn: ['anxiety', 'stress', 'sadness', 'grief', 'emotional peace', 'distress'],
  },
  {
    id: 'cure-heedlessness',
    diseaseAr: 'الغفلة وقسوة القلب والفتور عن الطاعة',
    diseaseEn: 'Heedlessness, Hardened Heart & Spiritual Dryness',
    signsAr: 'تأخير الصلاة، قراءة القرآن دون تأثر، كثرة التشتت بالشاشات، وضعف الشوق لمناجاة الله.',
    signsEn: 'Delaying prayers, reading without feeling, constant screen distraction, and fading spiritual warmth.',
    quranVerseAr: '﴿أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ﴾',
    quranRefAr: 'سورة الحديد: ١٦',
    quranRefEn: 'Surah Al-Hadid 57:16',
    quranRef: { surah: 57, ayah: 16 },
    quranCureAr: 'العودة إلى تلاوة القرآن بصوت خاشع والاستماع له بإنصات دون انشغال بالهاتف.',
    quranCureEn: 'Return to attentive, phone-free listening and slow reflection on even half a page of the Quran.',
    propheticCureAr: 'قال ﷺ لمن شكا قسوة قلبه: «امْسَحْ رَأْسَ الْيَتِيمِ، وَأَطْعِمِ الْمِسْكِينَ» (مسند أحمد — حسن).',
    propheticCureEn: 'When a man complained of a hardened heart, the Prophet ﷺ advised: “Show tenderness to the orphan and feed the needy.” (Ahmad).',
    dailyExerciseAr: 'أغلق الإشعارات ١٥ دقيقة يومياً للقرآن والذكر، وقم اليوم بعمل رحمة ملموس (إطعام، صدقة، أو مساعدة مسن).',
    dailyExerciseEn: 'Silence notifications for 15 minutes daily for Quran & Dhikr, and perform one tangible act of mercy today.',
    keywordsAr: ['الغفلة', 'قسوة القلب', 'الفتور', 'ضعف الايمان', 'عدم الخشوع'],
    keywordsEn: ['heedlessness', 'hard heart', 'low iman', 'spiritual dryness'],
  },
  {
    id: 'cure-envy',
    diseaseAr: 'الحسد والمقارنة المرهقة بنعم الآخرين',
    diseaseEn: 'Envy (Hasad) & Exhausting Comparisons',
    signsAr: 'ضيق الصدر عند رؤية نجاح غيرك، تتبع أخبار الناس، ونسيان نعم الله عليك.',
    signsEn: 'Unease at seeing others succeed, tracking others’ lifestyles, and overlooking your own blessings.',
    quranVerseAr: '﴿وَلَا تَتَمَنَّوْا مَا فَضَّلَ اللَّهُ بِهِ بَعْضَكُمْ عَلَىٰ بَعْضٍ﴾',
    quranRefAr: 'سورة النساء: ٣٢',
    quranRefEn: 'Surah An-Nisa 4:32',
    quranRef: { surah: 4, ayah: 32 },
    quranCureAr: 'استحضار أن الله قسّم الأرزاق بحكمة وعدل، وأن فضله واسع لا ينقص بإعطاء غيرك.',
    quranCureEn: 'Remember that Allah distributes blessings with perfect wisdom, and His generosity to others never reduces your share.',
    propheticCureAr: 'قال ﷺ: «انْظُرُوا إِلَى مَنْ أَسْفَلَ مِنْكُمْ وَلَا تَنْظُرُوا إِلَى مَنْ هُوَ فَوْقَكُمْ، فَهُوَ أَجْدَرُ أَلَّا تَزْدَرُوا نِعْمَةَ اللَّهِ» (مسلم: ٢٩٦٣).',
    propheticCureEn: '“Look at those who have less than you in worldly terms, not more—that helps you never belittle Allah’s blessings upon you.” (Muslim 2963).',
    dailyExerciseAr: 'كلما رأيت نعمة عند غيرك قل بصدق: «اللهم بارك له وارزقني من فضلك»؛ فالدعاء له يطفئ نار الحسد فوراً.',
    dailyExerciseEn: 'Whenever you see someone blessed, sincerely pray: “O Allah, bless them and grant me from Your bounty.”',
    keywordsAr: ['الحسد', 'الغيرة', 'المقارنة', 'سلامة الصدر', 'علاج الحسد'],
    keywordsEn: ['envy', 'hasad', 'jealousy', 'comparison'],
  },
  {
    id: 'cure-arrogance',
    diseaseAr: 'الكِبر والعُجب واحتقار الناس',
    diseaseEn: 'Arrogance (Kibr), Self-Admiration & Looking Down on Others',
    signsAr: 'ردّ الحق إذا جاء ممن هو أصغر منك، التفاخر بالمال أو العلم، وصعوبة الاعتراف بالخطأ.',
    signsEn: 'Rejecting truth out of ego, boasting of wealth or status, and refusing to admit mistakes.',
    quranVerseAr: '﴿وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ﴾',
    quranRefAr: 'سورة لقمان: ١٨',
    quranRefEn: 'Surah Luqman 31:18',
    quranRef: { surah: 31, ayah: 18 },
    quranCureAr: 'تذكّر أن كل نعمة وعقل وقوة تملكها هي محض فضل من الله وليست من صنعك وحدك.',
    quranCureEn: 'Remember that every talent, resource, and breath is a pure gift from Allah—never self-created.',
    propheticCureAr: 'قال ﷺ: «مَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ» (صحيح مسلم: ٢٥٨٨).',
    propheticCureEn: '“No one humbles themselves for Allah except that Allah elevates them.” (Sahih Muslim 2588).',
    dailyExerciseAr: 'ابدأ اليوم بالسلام بابتسامة على من تلقاه من البسطاء والعمال، وتقبّل نصيحة صادقة بتواضع وشكر.',
    dailyExerciseEn: 'Greet service workers and elders warmly with Salam today, and receive constructive feedback with gratitude.',
    keywordsAr: ['الكبر', 'التكبر', 'العجب', 'التواضع', 'الغرور'],
    keywordsEn: ['arrogance', 'pride', 'kibr', 'humility'],
  },
  {
    id: 'cure-anger',
    diseaseAr: 'الغضب السريع وحدة اللسان',
    diseaseEn: 'Quick Anger & Harsh Speech',
    signsAr: 'الاندفاع بالكلام الجارح عند الاستفزاز، ثم الندم بعد فوات الأوان وكسر القلوب.',
    signsEn: 'Speaking harshly when provoked, followed by regret over damaged relationships.',
    quranVerseAr: '﴿وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ﴾',
    quranRefAr: 'سورة آل عمران: ١٣٤',
    quranRefEn: 'Surah Aal-E-Imran 3:134',
    quranRef: { surah: 3, ayah: 134 },
    quranCureAr: 'استحضار أن كظم الغيظ والعفو سببٌ مباشر لمحبة الله وسعة الجنة.',
    quranCureEn: 'Remember that swallowing anger and choosing pardon directly earn Allah’s love.',
    propheticCureAr: 'أوصى النبي ﷺ رجلاً ثلاث مرات: «لَا تَغْضَبْ» (صحيح البخاري: ٦١١٦).',
    propheticCureEn: 'The Prophet ﷺ repeated three times as concise counsel: “Do not become angry.” (Sahih al-Bukhari 6116).',
    dailyExerciseAr: 'عند أول لحظة غضب: استعذ بالله، اصمت ١٠ ثوانٍ، غيّر وضعيتك، واشرب ماءً أو توضأ قبل أي رد.',
    dailyExerciseEn: 'At the first flare of anger: seek refuge in Allah, stay silent 10 seconds, sit down, and drink water or make Wudu before replying.',
    keywordsAr: ['الغضب', 'العصبية', 'كظم الغيظ', 'الانفعال', 'العفو'],
    keywordsEn: ['anger', 'temper', 'patience', 'calmness'],
  },
  {
    id: 'cure-procrastination',
    diseaseAr: 'التسويف والكسل والتواكل',
    diseaseEn: 'Procrastination, Laziness & Passive Tawakul',
    signsAr: 'تأجيل الواجبات والمذاكرة والصلاة بحجة «سأبدأ غداً»، وتضييع ساعات اليوم بلا إنجاز.',
    signsEn: 'Postponing prayer, study, and responsibilities to “tomorrow” while hours slip away.',
    quranVerseAr: '﴿وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ﴾',
    quranRefAr: 'سورة آل عمران: ١٣٣',
    quranRefEn: 'Surah Aal-E-Imran 3:133',
    quranRef: { surah: 3, ayah: 133 },
    quranCureAr: 'تذكّر أن العمر أنفاس معدودة، وأن بركة الوقت تبدأ من البكور وصلاة الفجر.',
    quranCureEn: 'Remember that life is measured in precious days, and blessing in time begins with early mornings.',
    propheticCureAr: 'كان ﷺ يستعيذ يومياً: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ» (صحيح البخاري: ٢٨٢٣).',
    propheticCureEn: 'The Prophet ﷺ prayed daily: “O Allah, I seek refuge in You from helplessness and laziness.” (Bukhari 2823).',
    dailyExerciseAr: 'ابدأ بأهم مهمة مؤجلة لمدة ١٠ دقائق الآن بقول «بسم الله، لا حول ولا قوة إلا بالله» دون انتظار المزاج المثالي.',
    dailyExerciseEn: 'Start your most postponed task for just 10 minutes right now with “Bismillah” without waiting for perfect motivation.',
    keywordsAr: ['التسويف', 'الكسل', 'التواكل', 'تضييع الوقت', 'العجز والكسل'],
    keywordsEn: ['procrastination', 'laziness', 'productivity', 'discipline'],
  },
  {
    id: 'cure-backbiting-suspicion',
    diseaseAr: 'سوء الظن والغيبة وآفات اللسان',
    diseaseEn: 'Suspicion, Backbiting & Harm of the Tongue',
    signsAr: 'تفسير تصرفات الناس بأسوأ احتمال، وتتبع العثرات، والحديث عن الغائبين بما يكرهون.',
    signsEn: 'Assuming the worst about others, hunting faults, and speaking behind people’s backs.',
    quranVerseAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ ۖ وَلَا تَجَسَّسُوا وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾',
    quranRefAr: 'سورة الحجرات: ١٢',
    quranRefEn: 'Surah Al-Hujurat 49:12',
    quranRef: { surah: 49, ayah: 12 },
    quranCureAr: 'حفظ كرامة الغائب كما تحب أن يُحفظ عرضك واسمك في غيابك.',
    quranCureEn: 'Guard every absent person’s dignity just as you wish yours guarded in your absence.',
    propheticCureAr: 'قال ﷺ: «مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْراً أَوْ لِيَصْمُتْ» (متفق عليه).',
    propheticCureEn: '“Whoever believes in Allah and the Last Day—let them speak good or remain silent.” (Bukhari & Muslim).',
    dailyExerciseAr: 'التمس اليوم عذراً واحداً حسناً لمن أسأت به الظن، وغيّر مسار أي مجلس يبدأ فيه ذكر غائب بسوء.',
    dailyExerciseEn: 'Give one charitable excuse to someone you judged today, and gently steer any gossip away.',
    keywordsAr: ['سوء الظن', 'الغيبة', 'النميمة', 'حفظ اللسان', 'حسن الظن'],
    keywordsEn: ['backbiting', 'suspicion', 'gossip', 'guarding tongue'],
  },
  {
    id: 'cure-world-attachment',
    diseaseAr: 'التعلّق بالدنيا وحب المظاهر والتفاخر',
    diseaseEn: 'Over-Attachment to Worldly Status & Appearances',
    signsAr: 'ربط قيمتك الذاتية بماركات أو أرقام أو إعجاب الناس، والهلع الشديد عند أي نقص مادي.',
    signsEn: 'Measuring self-worth by luxury, likes, or applause, and panicking at any material dip.',
    quranVerseAr: '﴿وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ﴾',
    quranRefAr: 'سورة الأعلى: ١٧',
    quranRefEn: 'Surah Al-A’la 87:17',
    quranRef: { surah: 87, ayah: 17 },
    quranCureAr: 'تطبيق قاعدة «الزاهد»: اجعل الدنيا وسيلة في يدك للخير والإحسان، واجعل الآخرة غايةً في قلبك.',
    quranCureEn: 'Live Al-Zahid’s golden rule: keep the world in your hand as a tool for good, and the Hereafter in your heart.',
    propheticCureAr: 'قال ﷺ: «كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ» (صحيح البخاري: ٦٤١٦).',
    propheticCureEn: '“Live in this world as though you were a traveler passing through.” (Sahih al-Bukhari 6416).',
    dailyExerciseAr: 'أخرج اليوم شيئاً جيداً تحبه وتصدّق به سراً لتشعر بحرية القلب من أسر التعلّق.',
    dailyExerciseEn: 'Give away something good you value in quiet charity today to experience inner freedom.',
    keywordsAr: ['التعلق بالدنيا', 'حب المظاهر', 'التفاخر', 'الزهد'],
    keywordsEn: ['materialism', 'world attachment', 'appearances', 'detachment'],
  },
  {
    id: 'cure-despair-sin',
    diseaseAr: 'اليأس من التوبة والشعور بالذنب المحبط',
    diseaseEn: 'Despair Over Repeated Sins & Feeling Distant From Allah',
    signsAr: 'الظن بأن الله لن يغفر لك لتكرار الذنب، فتترك الصلاة أو الدعاء خجلاً وانهزاماً.',
    signsEn: 'Thinking Allah will never forgive repeated slips, leading you to abandon prayer and hope.',
    quranVerseAr: '﴿وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ﴾',
    quranRefAr: 'سورة الأعراف: ١٥٦',
    quranRefEn: 'Surah Al-A’raf 7:156',
    quranRef: { surah: 7, ayah: 156 },
    quranCureAr: 'أعظم حيلة للشيطان أن يقنّطك من رحمة الله؛ بينما الله ينادي المسرفين برقة: «يا عبادي لا تقنطوا».',
    quranCureEn: 'Despair is a trap—Allah tenderly calls even those who stumbled heavily: “O My servants, never despair of My mercy.”',
    propheticCureAr: 'قال ﷺ: «كُلُّ بَنِي آدَمَ خَطَّاءٌ، وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ» (سنن الترمذي: ٢٤٩٩ — حسن).',
    propheticCureEn: '“Every child of Adam errs, and the best of those who err are those who continually repent.” (Tirmidhi 2499).',
    dailyExerciseAr: 'لا تُؤخّر التوبة دقيقة واحدة: توضأ، صلِّ ركعتين، وقل: «أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه».',
    dailyExerciseEn: 'Never delay returning for even a minute: make Wudu, pray two Rak’ahs, and ask forgiveness with complete hope.',
    keywordsAr: ['اليأس من التوبة', 'الذنب المتكرر', 'ابطّل ذنب', 'ربنا هيسامحني', 'المعصية'],
    keywordsEn: ['despair', 'repentance', 'repeated sin', 'forgiveness', 'hope'],
  },
  {
    id: 'cure-ostentation',
    diseaseAr: 'الرياء وطلب ثناء الناس على العمل الصالح',
    diseaseEn: 'Seeking Praise (Riya’) Over Allah’s Pleasure',
    signsAr: 'تزيين العمل إذا رآك الناس وإهماله في الخلوة، والحزن إذا لم يمدحك أحد على معروفك.',
    signsEn: 'Polishing good deeds when watched while neglecting private devotion, or feeling bitter when unpraised.',
    quranVerseAr: '﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾',
    quranRefAr: 'سورة البينة: ٥',
    quranRefEn: 'Surah Al-Bayyinah 98:5',
    quranRef: { surah: 98, ayah: 5 },
    quranCureAr: 'تدريب النفس على «خبيئة صالحة» لا يعلمها أحد من الخلق بينك وبين الله وحده.',
    quranCureEn: 'Cultivate a secret good deed known only to you and Allah.',
    propheticCureAr: 'علّمنا النبي ﷺ الدعاء الجامع: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ» (الأدب المفرد — صحيح).',
    propheticCureEn: 'The Prophet ﷺ taught: “O Allah, I seek refuge in You from associating anything with You knowingly, and seek forgiveness for what I do unknowingly.”',
    dailyExerciseAr: 'اختر اليوم عبادة أو صدقة خفية تماماً لا تخبر بها أحداً أبداً، وادعُ بدعاء الإخلاص.',
    dailyExerciseEn: 'Perform one completely secret charity or quiet prayer today that you never mention to anyone.',
    keywordsAr: ['الرياء', 'الإخلاص', 'خبيئة صالحة', 'مدح الناس'],
    keywordsEn: ['riya', 'ostentation', 'sincerity', 'secret deed'],
  },
];

/**
 * 12-Question Interactive Heart & Character Awareness Quiz (اختبار الوعي القلبي والأخلاقي)
 */
export const TAZKIYAH_MASTERY_QUIZ: TazkiyahQuizQuestion[] = [
  {
    id: 'tz-q1',
    categoryAr: 'منهج الزاهد الحقيقي',
    categoryEn: 'True Zahid Philosophy',
    questionAr: 'ما المعنى الأصيل للزهد في الإسلام وفي فلسفة منصة «الزاهد»؟',
    questionEn: 'What is the authentic meaning of Zuhd in Islam and in Al-Zahid’s ethos?',
    optionsAr: [
      'ألا تتعلّق الدنيا بقلبك وإن كانت في يدك، فتعمّر الأرض وتنفع الناس بقلبٍ متعلّقٍ بالله وحده',
      'ترك العمل والنجاح والانعزال التام عن المجتمع',
      'رفض كل نعمة حلال وعيش الفقر الاختياري الدائم',
    ],
    optionsEn: [
      'Holding worldly means in your hand without letting them enslave your heart—building and serving for Allah',
      'Abandoning work, success, and withdrawing from society',
      'Rejecting lawful blessings and choosing helplessness',
    ],
    correctIndex: 0,
    explanationAr:
      'كما قال الإمام أحمد رحمه الله: الزهد ليس فراغ اليد من الدنيا بل فراغ القلب منها؛ وقد كان سليمان عليه السلام وعثمان وعبد الرحمن بن عوف أغنياء زاهدين.',
    explanationEn:
      'As Imam Ahmad taught, true Zuhd is an unattached heart, not empty hands—exemplified by Prophet Sulayman, Uthman, and Abd al-Rahman ibn Awf.',
    relatedDossierId: 'true-zahid-philosophy',
  },
  {
    id: 'tz-q2',
    categoryAr: 'التوكل مقابل التواكل',
    categoryEn: 'Tawakkul vs. Tawakul',
    questionAr: 'ما الفارق الجوهري بين «التوكل على الله» و«التواكل»؟',
    questionEn: 'What is the decisive difference between Tawakkul and Tawakul?',
    optionsAr: [
      'التوكل يجمع بين تمام الأخذ بالأسباب وتفويض النتائج لله، أما التواكل فهو ترك الأسباب والعمل كسلاً',
      'التوكل يعني عدم التخطيط وترك الأمور للصدفة',
      'لا يوجد فرق بين الكلمتين في المعنى',
    ],
    optionsEn: [
      'Tawakkul combines full diligent effort with trusting Allah for outcomes; Tawakul abandons effort out of laziness',
      'Tawakkul means avoiding planning altogether',
      'Both words mean the exact same thing',
    ],
    correctIndex: 0,
    explanationAr:
      'لخّص النبي ﷺ معادلة التوكل بوضوح: «اعْقِلْهَا وَتَوَكَّلْ»، وبمثل الطير التي «تغدو خماصاً وتروح بطاناً» أي تسعى من الفجر.',
    explanationEn:
      'The Prophet ﷺ summarized Tawakkul decisively: “Tie your camel, then trust in Allah,” and praised birds that strive from dawn.',
    relatedDossierId: 'tawakkul-vs-tawakul',
  },
  {
    id: 'tz-q3',
    categoryAr: 'العمل والعبادة',
    categoryEn: 'Work as Worship',
    questionAr: 'في الموقف التربوي الشهير عن الرجل العاكف في المسجد وأخيه الذي يعمل وينفق عليه، ماذا كان الجواب؟',
    questionEn: 'In the famous ethical lesson of the man worshipping exclusively in the mosque while his brother worked to support him, what was the verdict?',
    optionsAr: [
      '«أخوه أعبدُ منه» (أفضل منه عند الله) لأن السعي الحلال وكفاية الأهل عبادة عظيمة',
      'العاكف في المسجد أفضل منه مطلقاً ويجب ترك العمل',
      'العمل الدنيوي لا أجر فيه مطلقاً',
    ],
    optionsEn: [
      '“His working brother is greater in worship,” because lawful earning that sustains others is noble worship',
      'Staying idle in the mosque is always superior to working',
      'Lawful daily work carries no spiritual reward',
    ],
    correctIndex: 0,
    explanationAr:
      'السعي الحلال وإعفاف النفس والأهل وإعمار الأرض بنية صالحة عبادة عظيمة في ميزان الإسلام، ولا يجوز أن يكون المسلم عالةً على غيره باسم التفرغ.',
    explanationEn:
      'Lawful work that sustains family and serves society with sincere intention is honored worship in Islam.',
    relatedDossierId: 'tawakkul-vs-tawakul',
  },
  {
    id: 'tz-q4',
    categoryAr: 'الأخلاق أساس الدين',
    categoryEn: 'Ethics & Faith',
    questionAr: 'بمَ لخّص النبي ﷺ الغاية العظمى من بعثته الكريمة؟',
    questionEn: 'How did Prophet Muhammad ﷺ summarize the core mission of his Prophethood?',
    optionsAr: [
      '«إنما بُعثتُ لأتمم صالح (مكارم) الأخلاق»',
      'إتقان العبادة الفردية مع الانعزال عن الناس',
      'الاكتفاء بالمظاهر دون المعاملات',
    ],
    optionsEn: [
      '“I was sent solely to perfect noble moral character”',
      'Focusing on solitary rituals apart from human conduct',
      'Focusing on appearances over fair dealings',
    ],
    correctIndex: 0,
    explanationAr:
      'الأخلاق هي ثمرة العبادة وواجهة الإسلام الحقيقية؛ فمن حسنت صلاته وصيامه وجب أن يظهر أثر ذلك صدقاً وأمانةً ورحمةً مع الناس.',
    explanationEn:
      'Noble character is the true fruit of worship and the living testimony of Islam in everyday dealings.',
    relatedDossierId: 'ethics-foundation-of-islam',
  },
  {
    id: 'tz-q5',
    categoryAr: 'أخلاق النبي ﷺ في بيته',
    categoryEn: 'Prophetic Home Ethics',
    questionAr: 'كيف وصفت السيدة عائشة رضي الله عنها حال النبي ﷺ داخل بيته؟',
    questionEn: 'How did Lady Aisha (RA) describe the Prophet ﷺ inside his home?',
    optionsAr: [
      '«كان يكون في مهنة أهله (أي خدمة أهله)، فإذا حضرت الصلاة خرج إلى الصلاة»',
      'كان يمتنع تماماً عن مساعدة أهله في شؤون البيت',
      'كان يغضب بسرعة من صغار الأمور',
    ],
    optionsEn: [
      '“He was in the service of his family, and when prayer time came he went out to pray”',
      'He never participated in household care',
      'He grew upset over minor household mistakes',
    ],
    correctIndex: 0,
    explanationAr:
      'جعل النبي ﷺ مقياس الخيرية الحقيقي هو الإحسان داخل البيت: «خيركم خيركم لأهله وأنا خيركم لأهلي».',
    explanationEn:
      'The Prophet ﷺ set family kindness as the benchmark of goodness: “The best of you are the best to their families.”',
    relatedDossierId: 'prophet-uswah-hasanah',
  },
  {
    id: 'tz-q6',
    categoryAr: 'أخلاق الفرسان والمروءة',
    categoryEn: 'Islamic Chivalry',
    questionAr: 'أيّ مما يلي يُجسّد «أخلاق الفرسان والمروءة» في المنهج الإسلامي؟',
    questionEn: 'Which of the following truly embodies Islamic chivalry (Futuwwah & Muru’ah)?',
    optionsAr: [
      'الصدق، الوفاء بالعهد، نصرة الضعيف، العفو عند المقدرة، والترفع عن الغيبة والغدر',
      'الانتقام السريع لكل من خالفك في الرأي',
      'التفاخر بالقوة والمال أمام الآخرين',
    ],
    optionsEn: [
      'Truthfulness, honoring covenants, defending the vulnerable, forgiving from strength, and rising above gossip',
      'Quickly retaliating against every critic',
      'Boasting of wealth and dominance over others',
    ],
    correctIndex: 0,
    explanationAr:
      'أخلاق الفرسان تجمع بين الشجاعة والرحمة، والوفاء والأنفة عن الصغائر، وحفظ كرامة الناس في حضورهم وغيابهم.',
    explanationEn:
      'Islamic chivalry unites moral courage with mercy, loyalty, and protecting others’ dignity.',
    relatedDossierId: 'chivalry-ethics-fursan',
  },
  {
    id: 'tz-q7',
    categoryAr: 'أخلاق الصحابة الكرام',
    categoryEn: 'Ethics of the Companions',
    questionAr: 'ما الدرس الأخلاقي الأعظم في موقف الخلاف العابر الذي وقع بين أبي بكر الصديق وعمر رضي الله عنهما؟',
    questionEn: 'What is the greatest lesson from the brief disagreement between Abu Bakr and Umar (RA)?',
    optionsAr: [
      'أن الكبار لا يتكبرون عن الاعتذار، بل يسارعون لطلب الصفح وحفظ الأخوّة فوراً',
      'أن الاختلاف يوجب القطيعة الدائمة',
      'أن القوي لا يعتذر أبداً',
    ],
    optionsEn: [
      'True nobility never considers apologizing beneath itself—both hurried to seek forgiveness and preserve brotherhood',
      'Disagreements should end friendships permanently',
      'Strong leaders never apologize',
    ],
    correctIndex: 0,
    explanationAr:
      'بادر أبو بكر بالاعتذار لعمر ثم عاد عمر نادماً يبحث عنه حتى تصافيا؛ وهذا أرقى نموذج لأدب الخلاف وسلامة الصدر.',
    explanationEn:
      'Abu Bakr immediately sought forgiveness and Umar hurried back in remorse until both reconciled warmly.',
    relatedDossierId: 'sahabah-brotherhood-ethics',
  },
  {
    id: 'tz-q8',
    categoryAr: 'مراتب النفس السبع',
    categoryEn: 'Seven Soul Levels',
    questionAr: 'ما الفرق بين «النفس الأمّارة بالسوء» و«النفس اللوّامة»؟',
    questionEn: 'What distinguishes the Impulsive Soul (Ammarah) from the Self-Reproaching Soul (Lawwamah)?',
    optionsAr: [
      'الأمّارة تنساق للهوى وتبرر الذنب، أما اللوّامة ففيها ضمير حيّ يلوم صاحبها بعد الخطأ ويدفعه للتوبة',
      'النفس اللوّامة لا تخطئ أبداً',
      'النفس الأمّارة هي أعلى مراتب النفس',
    ],
    optionsEn: [
      'Ammarah surrenders to impulse and justifies wrong; Lawwamah has a living conscience that feels remorse and turns back to Allah',
      'Lawwamah never makes any mistake',
      'Ammarah is the highest spiritual stage',
    ],
    correctIndex: 0,
    explanationAr:
      'النفس اللوّامة التي أقسم الله بها في سورة القيامة هي بداية اليقظة الصادقة وبوابة الصعود نحو النفس المطمئنة.',
    explanationEn:
      'Al-Nafs al-Lawwamah, honored by Allah’s oath in Surah Al-Qiyamah, is the living awakening that opens the path to peace.',
    relatedDossierId: 'seven-levels-of-soul',
  },
  {
    id: 'tz-q9',
    categoryAr: 'مراتب النفس السبع',
    categoryEn: 'Tranquil Soul',
    questionAr: 'ما أبرز علامة لـ «النفس المطمئنة الراضية» كما وصفها القرآن الكريم؟',
    questionEn: 'What is the hallmark of the Tranquil, Contented Soul (Mutma’innah / Radiyah)?',
    optionsAr: [
      'سكون القلب بذكر الله، والثقة بتدبيره بعد بذل الأسباب، وسلامة الصدر من القلق والحقد',
      'ألا يتعرض صاحبها لأي ابتلاء في الدنيا',
      'الانعزال التام عن الأسرة والعمل',
    ],
    optionsEn: [
      'Inner stillness in remembering Allah, trusting His wisdom after diligent effort, and a heart free of malice',
      'Never experiencing any worldly hardship',
      'Cutting ties with family and work',
    ],
    correctIndex: 0,
    explanationAr:
      'الطمأنينة ليست خلوّ الحياة من التحديات، بل استقرار القلب بذكر الله وثقته بوعده في الرخاء والشدة.',
    explanationEn:
      'Tranquility does not mean a life free of tests, but a heart steady in Dhikr and trust through ease and hardship.',
    relatedDossierId: 'seven-levels-of-soul',
  },
  {
    id: 'tz-q10',
    categoryAr: 'التحكم في النفس والغضب',
    categoryEn: 'Self-Control & Anger',
    questionAr: 'من هو «الشديد» (القوي الحقيقي) في ميزان الحديث النبوي الصحيح؟',
    questionEn: 'Who is the truly strong person according to the authentic Hadith?',
    optionsAr: [
      'الذي يملك نفسه ويتحكم في انفعاله عند الغضب',
      'الذي يرفع صوته ويهزم خصومه بالصراخ',
      'الذي لا يشعر بالغضب إطلاقاً',
    ],
    optionsEn: [
      'The one who masters and restrains themselves in anger',
      'The one who shouts loudest in arguments',
      'Someone who never feels emotions',
    ],
    correctIndex: 0,
    explanationAr:
      'قال ﷺ: «ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب»؛ وضبط الثواني الأولى بالاستعاذة والسكوت والوضوء هو مفتاح القوة.',
    explanationEn:
      'True strength is inner command over anger through seeking refuge in Allah, pausing in silence, and cooling off.',
    relatedDossierId: 'controlling-the-nafs',
  },
  {
    id: 'tz-q11',
    categoryAr: 'تقوية العلاقة مع الله',
    categoryEn: 'Growing Closer to Allah',
    questionAr: 'ما القاعدة النبوية الذهبية لمن يريد تقوية علاقته مع الله والاستمرار دون انقطاع؟',
    questionEn: 'What is the golden Prophetic rule for building a lasting, steady relationship with Allah?',
    optionsAr: [
      '«أحب الأعمال إلى الله أدومها وإن قلّ» — الثبات على خطوات يومية بسيطة متدرجة',
      'الاجتهاد الشديد يوماً واحداً ثم الانقطاع أسابيع',
      'الانتظار حتى نصبح بلا ذنوب قبل بدء الصلاة والقرآن',
    ],
    optionsEn: [
      '“The most beloved deeds to Allah are the most consistent, even if small”—steady daily habits',
      'Exhausting oneself for one day then quitting for weeks',
      'Waiting until becoming flawless before starting prayer',
    ],
    correctIndex: 0,
    explanationAr:
      'القليل الدائم (صلاة في وقتها، صفحتان من القرآن، أذكار الصباح والمساء، ومناجاة صادقة) يبني قلباً راسخاً لا ينقطع.',
    explanationEn:
      'Small consistent daily anchors build far deeper faith and resilience than short-lived bursts.',
    relatedDossierId: 'daily-ascent-with-allah',
  },
  {
    id: 'tz-q12',
    categoryAr: 'التوبة والرحمة',
    categoryEn: 'Repentance & Hope',
    questionAr: 'ما أول خطوة صحيحة إذا أخطأ المسلم أو تكرر منه ذنب فشعر بالضيق؟',
    questionEn: 'What is the healthiest immediate response if a believer slips or repeats a mistake?',
    optionsAr: [
      'المسارعة للتوبة والاستغفار والأمل في رحمة الله وعدم اليأس أو ترك الصلاة',
      'ترك الصلاة والعبادة خجلاً حتى ينسى الذنب',
      'الاعتقاد بأن باب المغفرة قد أُغلق',
    ],
    optionsEn: [
      'Turn back immediately in repentance and hope without ever despairing or abandoning prayer',
      'Stop praying out of shame',
      'Assume the door of forgiveness has closed',
    ],
    correctIndex: 0,
    explanationAr:
      'قال تعالى ﴿لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾، وقال ﷺ: «كل بني آدم خطاء، وخير الخطائين التوابون».',
    explanationEn:
      'Allah forbids despair of His mercy (39:53), and the best of people are those who continually return in repentance.',
    relatedDossierId: 'maqamat-ikhlas-tawbah',
  },
];
