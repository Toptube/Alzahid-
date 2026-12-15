import type { HumanSuiteSlug } from './humanSuiteUi9';

export interface HumanSuiteVerse {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  textAr: string;
  translationEn: string;
}

export interface HumanSuiteHadith {
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
}

export interface HumanSuiteSection {
  headingAr: string;
  headingEn: string;
  bodyAr: string;
  bodyEn: string;
}

export interface HumanSuiteScenario {
  situationAr: string;
  situationEn: string;
  wisePathAr: string;
  wisePathEn: string;
  reflectQuestionAr: string;
  reflectQuestionEn: string;
}

export interface HumanSuiteChapter {
  id: string;
  encyclopediaSlug: HumanSuiteSlug;
  branchId: string;
  order: number;
  readMinutes: number;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  verses: HumanSuiteVerse[];
  hadith: HumanSuiteHadith;
  scholarlySections: HumanSuiteSection[];
  humanScienceInsights: HumanSuiteSection[];
  scenario: HumanSuiteScenario;
  sourcesAr: string[];
  sourcesEn: string[];
  keywords: string[];
}

export interface WomanPioneerProfile {
  id: string;
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  eraAr: string;
  eraEn: string;
  summaryAr: string;
  summaryEn: string;
  impactAr: string;
  impactEn: string;
  sourceAr: string;
  sourceEn: string;
}

export const FAMILY_AND_MANHOOD_CHAPTERS: HumanSuiteChapter[] = [
  // =========================================================================
  // 1. FAMILY & LIFE ENCYCLOPEDIA (موسوعة الأسرة والحياة)
  // =========================================================================
  {
    id: 'family-wise-choice',
    encyclopediaSlug: 'family',
    branchId: 'family-marriage',
    order: 1,
    readMinutes: 6,
    kickerAr: 'الاختيار وبناء المودة · الفصل الأول',
    kickerEn: 'Wise Selection & Marital Mercy · Chapter 1',
    titleAr: 'معايير الاختيار الواعي والتعارف بضوابطه قبل الارتباط',
    titleEn: 'Criteria for Wise Partner Selection & Ethical Courtship',
    subtitleAr:
      'كيف نختار شريك الحياة بعقلٍ مستنير وقلبٍ مطمئن، بعيداً عن المظاهر الخادعة أو الضغط الاجتماعي المتعجّل؟',
    subtitleEn:
      'Choosing a life partner with clarity and emotional maturity—beyond superficial appearances or rushed social pressure.',
    verses: [
      {
        surah: 30,
        ayah: 21,
        surahNameAr: 'سورة الروم',
        surahNameEn: 'Surah Ar-Rum',
        textAr:
          'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
        translationEn:
          'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
      },
    ],
    hadith: {
      textAr: 'إِذَا خَطَبَ إِلَيْكُمْ مَنْ تَرْضَوْنَ دِينَهُ وَخُلُقَهُ فَزَوِّجُوهُ',
      textEn:
        'When someone whose religion and noble character please you proposes, then marry them.',
      sourceAr: 'سنن الترمذي (حديث ١٠٨٤) — وحسّنه أهل العلم بشواهده',
      sourceEn: 'Jami‘ at-Tirmidhi (1084) — Graded Hasan through corroboration',
      gradeAr: 'حسن بشواهده',
      gradeEn: 'Hasan (Reliable)',
    },
    scholarlySections: [
      {
        headingAr: 'الدين والخلق: الميزان المتكامل لا المنفصل',
        headingEn: 'Faith and Character: An Inseparable Standard',
        bodyAr:
          'ربط الهدي النبوي بين «الدين» و«الخلق» معاً؛ لأن التدين الظاهري بغير لين الطبع وحسن المعاشرة والأمانة لا يصنع سكناً، والخلق الطيب يستقيم ويدوم بخشية الله. والاختيار في الشريعة حق أصيل لكل من الشاب والفتاة بالرضا الكامل، ولا يجوز إكراه الفتاة على من لا ترضاه.',
        bodyEn:
          'Prophetic guidance pairs religious commitment with lived moral character, because outward piety without gentleness and trustworthiness cannot build tranquility. Full mutual consent is a foundational right of both woman and man—coercion in marriage is invalid.',
      },
      {
        headingAr: 'وضوح الخطبة والتعارف المسؤول',
        headingEn: 'Clarity and Honesty During Engagement',
        bodyAr:
          'شُرعت الخطبة وفترة التعارف في حضور الأهل ووضوح النوايا لاكتشاف التوافق الفكري والقيمي والنفسي، ومناقشة توقعات الحياة اليومية (العمل، السكن، إدارة المال، تربية الأبناء) بصراحةٍ ومحبة قبل عقد القران.',
        bodyEn:
          'Engagement exists for transparent, family-supported discovery of shared values, communication styles, and practical expectations around work, finances, and family life before signing the marital covenant.',
      },
    ],
    humanScienceInsights: [
      {
        headingAr: 'علامات النضج العاطفي قبل الزواج',
        headingEn: 'Markers of Emotional Readiness Before Marriage',
        bodyAr:
          'تؤكد دراسات الإرشاد الأسري أن أهم مؤشرات استقرار الزواج ليست التشابه في الهوايات، بل القدرة على إدارة الاختلاف بهدوء، والاعتراف بالخطأ، والإنصات دون سخرية، والوفاء بالوعود الصغيرة في المواقف الضاغطة.',
        bodyEn:
          'Family counseling research consistently shows that long-term marital stability depends less on identical hobbies and more on emotional regulation during disagreement, accountability, respectful listening, and everyday reliability.',
      },
    ],
    scenario: {
      situationAr:
        'أثناء فترة الخطبة، لاحظت الفتاة أن الخاطب يغضب بسرعة عند أي نقاش هادئ حول ترتيبات البيت ويقاطعها قائلاً: «أنا كلمتي هي اللي تمشي»، لكن الأهل يضغطون لإتمام الزواج خوفاً من كلام الناس.',
      situationEn:
        'During engagement, a woman notices her fiancé grows irritable during calm discussions and insists his word alone decides everything, while relatives push to proceed quickly to avoid social gossip.',
      wisePathAr:
        'الاختلاف المبكر نعمة كاشفة؛ التمهّل وإجراء حوار صريح بوجود حكيم من الأسرة حول معنى الشراكة والاحترام أولى بكثير من التسرع بدافع الحرج. فإذا ظهر إصرار على التسلط أو الاستخفاف، ففسخ الخطبة بحفظ الكرامة أسلم للطرفين.',
      wisePathEn:
        'Early warning signs are a mercy of clarity. Pausing for an honest conversation with trusted elders about mutual respect matters far more than avoiding gossip; ending an engagement respectfully is wiser than entering a controlling marriage.',
      reflectQuestionAr:
        'ما القيم الثلاث التي لا أستطيع التنازل عنها في شريك حياتي، وكيف أتحقق من وجودها في السلوك الفعلي لا الكلام فقط؟',
      reflectQuestionEn:
        'What three non-negotiable character traits do I seek in a partner, and how do I observe them in action rather than promises?',
    },
    sourcesAr: [
      'القرآن الكريم — سورة الروم آية ٢١',
      'سنن الترمذي — كتاب النكاح',
      'إرشادات مركز الأزهر العالمي للفتوى الإلكترونية — وحدة لمّ الشمل والتأهيل الأسري',
    ],
    sourcesEn: [
      'The Noble Quran — Surah Ar-Rum (30:21)',
      'Jami‘ at-Tirmidhi — Book of Marriage',
      'Al-Azhar Global Center for Electronic Fatwa — Family Counseling Unit',
    ],
    keywords: ['الزواج', 'الخطبة', 'اختيار شريك الحياة', 'التعارف', 'التوافق', 'marriage', 'selection', 'courtship'],
  },
  {
    id: 'family-sakan-mercy',
    encyclopediaSlug: 'family',
    branchId: 'family-marriage',
    order: 2,
    readMinutes: 6,
    kickerAr: 'الاختيار وبناء المودة · الفصل الثاني',
    kickerEn: 'Wise Selection & Marital Mercy · Chapter 2',
    titleAr: 'السكن والمودة والرحمة: هندسة العلاقة الزوجية المطمئنة',
    titleEn: 'Tranquility, Affection & Mercy: Building a Safe Marital Partnership',
    subtitleAr:
      'لماذا قدّم القرآن «السكن» أولاً، ثم «المودة والرحمة»، وكيف نحفظ دفء العلاقة مع ضغوط الحياة اليومية؟',
    subtitleEn:
      'Why the Quran places tranquility (Sakan) first, followed by affection and mercy—and how couples keep warmth alive amid daily stress.',
    verses: [
      {
        surah: 2,
        ayah: 187,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        textAr: 'هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ',
        translationEn: 'They are clothing for you and you are clothing for them.',
      },
      {
        surah: 4,
        ayah: 19,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr: 'وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ',
        translationEn: 'And live with them in kindness and honorable companionship.',
      },
    ],
    hadith: {
      textAr: 'خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي',
      textEn: 'The best of you are those who are best to their families, and I am the best of you to my family.',
      sourceAr: 'سنن الترمذي (٣٨٩٥) وصحّحه أهل العلم',
      sourceEn: 'Jami‘ at-Tirmidhi (3895) — Authenticated (Sahih)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    scholarlySections: [
      {
        headingAr: 'تشبيه «اللباس»: سترٌ ودفءٌ وقربٌ وجمال',
        headingEn: 'The Quranic Metaphor of Garments: Shielding, Warmth & Closeness',
        bodyAr:
          'وصف الله الزوجين بأن كل واحد منهما «لباس» للآخر؛ فاللباس يستر العيوب ولا يفضحها، ويمنح الدفء والأمان النفسي، ويكون أقرب شيء للإنسان. وهذا يرسّخ مبدأ التكامل والتبادل لا التنافس أو الاستعلاء.',
        bodyEn:
          'Describing spouses as garments for one another signifies mutual protection, dignity, emotional warmth, and closeness—anchoring marriage in partnership and confidentiality rather than rivalry.',
      },
      {
        headingAr: 'المودة في السراء والرحمة عند التعب والضعف',
        headingEn: 'Affection in Joy and Mercy in Fatigue',
        bodyAr:
          'المودة هي الحب الظاهر باللطف والهدية والكلمة الطيبة، أما الرحمة فهي الحنان الذي يحمي البيت حين يمرض أحد الزوجين أو يتعب أو يخطئ فيجد صدراً رحيماً لا محاسباً قاسياً. ومن الهدي النبوي التشارك في شؤون البيت كما كان النبي ﷺ في مهنة أهله.',
        bodyEn:
          'Affection shines in kindness and appreciation, while mercy sustains the home when either spouse is tired, ill, or imperfect—echoing the Prophet ﷺ who actively helped with household tasks.',
      },
    ],
    humanScienceInsights: [
      {
        headingAr: 'عادات صغيرة تصنع أماناً نفسياً عميقاً',
        headingEn: 'Small Daily Habits That Build Deep Emotional Safety',
        bodyAr:
          'تُظهر أبحاث علم نفس الأسرة أن البيوت المستقرة تُبنى على «التقدير اليومي المعلن» (شكر الجهد المبذول في البيت والعمل)، وتخصيص وقت أسبوعي للحوار الهادئ بعيداً عن الهواتف، وحماية أسرار البيت من التدخلات السلبية.',
        bodyEn:
          'Relationship psychology shows that thriving homes rely on daily expressed gratitude, regular screen-free conversation time, and protecting marital privacy from destructive outside interference.',
      },
    ],
    scenario: {
      situationAr:
        'بعد سنوات من الزواج ومسؤوليات الأبناء والعمل، تحوّل الحوار بين الزوجين إلى قائمة طلبات ومصاريف فقط، وبدأ كل طرف يشعر أن الآخر لا يقدّر تعبه.',
      situationEn:
        'After years of work and raising children, a couple’s conversations shrink to chores and bills, leaving both feeling unseen and unappreciated.',
      wisePathAr:
        'كسر الصمت بمبادرة دافئة غير اتهامية: جلسة شاي هادئة يبدأ فيها كل طرف بذكر أمرين يقدّرهما في شريكه، ثم الاتفاق على ساعة أسبوعية ثابتة للتواصل الإنساني بعيداً عن هموم الميزانية والمهام.',
      wisePathEn:
        'Break the silence with a warm, non-blaming invitation: share two sincere appreciations each, then establish a protected weekly hour for personal connection away from logistics.',
      reflectQuestionAr:
        'متى كانت آخر مرة عبّرت فيها لشريك حياتي عن امتنان صادق لموقف صغير فعله لأجل البيت؟',
      reflectQuestionEn:
        'When did I last express sincere gratitude to my spouse for a quiet everyday effort they make for our home?',
    },
    sourcesAr: [
      'القرآن الكريم — البقرة ١٨٧، النساء ١٩، الروم ٢١',
      'سنن الترمذي وصحيح البخاري (كان في مهنة أهله)',
      'التفسير الوسيط للإمام الأكبر محمد سيد طنطاوي',
    ],
    sourcesEn: [
      'The Noble Quran — 2:187, 4:19, 30:21',
      'Sahih al-Bukhari & Jami‘ at-Tirmidhi',
      'Al-Tafsir Al-Waseet — Grand Imam M. Sayyid Tantawi',
    ],
    keywords: ['المودة', 'الرحمة', 'السكن', 'الحياة الزوجية', 'حسن العشرة', 'spouses', 'marital mercy', 'affection'],
  },
  {
    id: 'family-conscious-parenting',
    encyclopediaSlug: 'family',
    branchId: 'family-parenting',
    order: 3,
    readMinutes: 6,
    kickerAr: 'التربية الواعية · الفصل الأول',
    kickerEn: 'Conscious Parenting · Chapter 1',
    titleAr: 'التربية بالقدوة والرحمة والحزم الحكيم في الطفولة والمراهقة',
    titleEn: 'Raising Children Through Living Example, Mercy & Wise Boundaries',
    subtitleAr:
      'كيف نغرس القيم والإيمان في قلوب أبنائنا بالحب والحضور لا بالصراخ والمقارنة القاسية؟',
    subtitleEn:
      'Nurturing faith, confidence, and character through presence and calm structure—never harshness, shaming, or painful comparison.',
    verses: [
      {
        surah: 31,
        ayah: 13,
        surahNameAr: 'سورة لقمان',
        surahNameEn: 'Surah Luqman',
        textAr: 'وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ',
        translationEn:
          'And when Luqman said to his son while advising him, "O my dear son, do not associate anything with Allah."',
      },
    ],
    hadith: {
      textAr: 'مَنْ لَا يَرْحَمُ لَا يُرْحَمُ',
      textEn: 'Whoever does not show mercy will not be shown mercy.',
      sourceAr: 'صحيح البخاري (٥٩٩٧) — قالها النبي ﷺ حين قبّل الحسن بن علي',
      sourceEn: 'Sahih al-Bukhari (5997) — Spoken when the Prophet ﷺ kissed his grandson Al-Hasan',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    scholarlySections: [
      {
        headingAr: 'خطاب لقمان: «يا بُنيّ» — دفء النداء قبل التوجيه',
        headingEn: 'Luqman’s Opening: “O My Dear Son” — Warmth Before Instruction',
        bodyAr:
          'كرّر القرآن نداء «يا بُنيّ» بصيغة التحبب والشفقة ليعلم المربين أن قلب الطفل والمراهق لا يُفتح للأوامر قبل أن يشعر بالأمان والمحبة. وقد كان النبي ﷺ يمسح رؤوس الصغار، ويمازحهم، ويحترم كرامتهم، ولم يضرب طفلاً ولا خادماً قط.',
        bodyEn:
          'The Quran’s tender address “O my dear son” teaches that guidance only takes root when a child feels safe and loved. The Prophet ﷺ greeted children warmly, played with them, respected their dignity, and never struck a child.',
      },
      {
        headingAr: 'التدرّج التربوي بين الطفولة والمراهقة',
        headingEn: 'Age-Appropriate Nurture from Childhood to Adolescence',
        bodyAr:
          'يحتاج الطفل في سنواته الأولى إلى الحضن واللعب والقدوة البسيطة وتحبّب الصلاة والقرآن بلا تنفير؛ أما في المراهقة فيحتاج إلى الانتقال من أسلوب التوجيه المباشر إلى الصحبة والاستشارة واحترام خصوصيته وعقله المتسائل.',
        bodyEn:
          'Young children thrive on affection, play, and gentle living example; adolescents need a shift from commands to respectful companionship, consultation, and safe space for their emerging questions.',
      },
    ],
    humanScienceInsights: [
      {
        headingAr: 'الحزم الهادئ بدل القسوة أو التسيّب',
        headingEn: 'Calm Structure Instead of Harshness or Neglect',
        bodyAr:
          'تُجمع أبحاث التربية الحديثة على أن «التربية المتوازنة» (دفء عاطفي مرتفع + حدود واضحة متفق عليها) تُخرج أبناء أكثر ثقة واستقراراً نفسياً، بينما الصراخ والمقارنة بالإخوة أو الآخرين يزرع القلق والعناد والكتمان.',
        bodyEn:
          'Developmental psychology confirms that authoritative parenting (high emotional warmth + clear, consistent boundaries) builds resilient, confident youth, whereas yelling and sibling comparison breed anxiety and secrecy.',
      },
    ],
    scenario: {
      situationAr:
        'مراهق في الخامسة عشرة بدأ يقصّر في الصلاة ويقضي ساعات طويلة أمام الألعاب الإلكترونية، ووالده يخشى عليه فيدخل غرفته غاضباً ويهدده بسحب الهاتف نهائياً مع مقارنة قاسية بابن عمه.',
      situationEn:
        'A 15-year-old starts neglecting prayer and gaming for hours; his worried father storms in, threatens to confiscate the phone, and compares him harshly to his cousin.',
      wisePathAr:
        'البدء بجلسة ودّية خارج وقت التوتر للسؤال عن يومه وهمومه، ثم الاتفاق المشترك على جدول متوازن للشاشات، ودعوته لصلاة جماعة هادئة في البيت أو المسجد دون مقارنة مؤذية ولا توبيخ أمام الآخرين.',
      wisePathEn:
        'Initiate a calm, one-on-one conversation outside moments of anger to hear how he is feeling, co-create a fair screen-time routine, and invite him warmly to pray together without shaming or comparisons.',
      reflectQuestionAr:
        'هل يشعر أبنائي أنهم يستطيعون اللجوء إليّ أولاً حين يخطئون، أم يخشون ردة فعلي فيلجؤون للكتمان؟',
      reflectQuestionEn:
        'Do my children feel safe coming to me first when they stumble, or do they fear my reaction and hide?',
    },
    sourcesAr: [
      'القرآن الكريم — سورة لقمان آيات ١٢–١٩',
      'صحيح البخاري ومسلم — أبواب الرحمة بالصبيان',
      'أصول التربية الإسلامية والحديثة في بناء الثقة الأسرية',
    ],
    sourcesEn: [
      'The Noble Quran — Surah Luqman (31:12–19)',
      'Sahih al-Bukhari & Sahih Muslim — Chapters on Mercy Toward Children',
      'Contemporary & Islamic Foundations of Positive Parenting',
    ],
    keywords: ['تربية الأبناء', 'الطفولة', 'المراهقة', 'القدوة', 'التوازن الرقمي', 'parenting', 'children', 'teens'],
  },
  {
    id: 'family-conflicts-kinship',
    encyclopediaSlug: 'family',
    branchId: 'family-conflicts',
    order: 4,
    readMinutes: 6,
    kickerAr: 'حل الخلافات وصلة الرحم · الفصل الأول',
    kickerEn: 'Conflict Resolution & Kinship · Chapter 1',
    titleAr: 'أدب الخلاف الزوجي، برّ الوالدين، ورفض العنف باسم الأسرة',
    titleEn: 'Fair Marital Conflict Ethics, Honoring Parents & Zero Tolerance for Abuse',
    subtitleAr:
      'كيف نختلف دون تجريح أو كسرٍ للقلوب، وكيف نوازن بين برّ الوالدين وحق البيت الزوجي، ومتى نطلب دعم المختصين؟',
    subtitleEn:
      'Disagreeing without humiliation, balancing filial devotion with spousal dignity, and seeking qualified support whenever harm occurs.',
    verses: [
      {
        surah: 17,
        ayah: 23,
        surahNameAr: 'سورة الإسراء',
        surahNameEn: 'Surah Al-Isra',
        textAr:
          'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا',
        translationEn:
          'And your Lord has decreed that you worship none but Him, and to parents show excellence and kindness.',
      },
      {
        surah: 4,
        ayah: 35,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr: 'فَابْعَثُوا حَكَمًا مِّنْ أَهْلِهِ وَحَكَمًا مِّنْ أَهْلِهَا إِن يُرِيدَا إِصْلَاحًا يُوَفِّقِ اللَّهُ بَيْنَهُمَا',
        translationEn:
          'Appoint an arbitrator from his family and an arbitrator from hers; if they desire reconciliation, Allah will bring harmony between them.',
      },
    ],
    hadith: {
      textAr: 'مَا ضَرَبَ رَسُولُ اللهِ ﷺ شَيْئًا قَطُّ بِيَدِهِ، وَلَا امْرَأَةً، وَلَا خَادِمًا',
      textEn:
        'The Messenger of Allah ﷺ never struck anyone with his hand—neither a woman nor a servant.',
      sourceAr: 'صحيح مسلم (٢٣٢٨) — رواية أم المؤمنين عائشة رضي الله عنها',
      sourceEn: 'Sahih Muslim (2328) — Narrated by Aishah (may Allah be pleased with her)',
      gradeAr: 'صحيح مسلم',
      gradeEn: 'Sahih Muslim',
    },
    scholarlySections: [
      {
        headingAr: 'قواعد أدب الخلاف داخل البيت',
        headingEn: 'Rules of Honorable Disagreement at Home',
        bodyAr:
          'الخلاف طبيعة بشرية، لكن الشرع يضبطه بقواعد صارمة: حفظ اللسان من الشتم والتعيير، عدم الخلاف أمام الأبناء، ترك الجدال لحظة اشتداد الغضب حتى تهدأ النفوس، والعدل في الحكم دون فتح ملفات قديمة. ويرفض الإسلام الصحيح أي تبرير للعنف الجسدي أو الإهانة النفسية أو الإكراه.',
        bodyEn:
          'Disagreement is natural, yet Islamic ethics govern it strictly: no insults or mocking, never arguing aggressively in front of children, pausing when anger spikes, and avoiding past score-keeping. Authentic Islam strictly forbids physical or psychological abuse.',
      },
      {
        headingAr: 'التوازن الحكيم بين برّ الوالدين واستقلال البيت',
        headingEn: 'Balancing Filial Honor with Marital Privacy',
        bodyAr:
          'برّ الوالدين فريضة عظيمة من أحب الأعمال إلى الله، كما أن حفظ كرامة الزوجة وخصوصية البيت حق شرعي أصيل. ولا يتعارض البرّ مع وضع حدود لطيفة تحفظ خصوصية الزوجين وتمنع نقل الخلافات وإشعال الفتنة بين الأهل.',
        bodyEn:
          'Honoring parents is among the greatest acts of worship, and safeguarding spousal dignity and privacy is an equal duty. True filial piety never requires permitting intrusion or humiliation inside the marital home.',
      },
    ],
    humanScienceInsights: [
      {
        headingAr: 'متى يجب اللجوء للإرشاد الأسري أو جهات الحماية؟',
        headingEn: 'When to Seek Family Mediation or Protective Support',
        bodyAr:
          'الاستعانة بمصلح حكيم أو مستشار أسري متخصص (مثل وحدة لمّ الشمل بالأزهر) علامة وعي لا عيب. أما عند وجود تهديد للسلامة الجسدية أو أذى نفسي مستمر، فالأولوية المطلقة هي حماية الإنسان والتواصل الفوري مع الجهات المتخصصة وخدمات الحماية الأسرية.',
        bodyEn:
          'Consulting a qualified mediator or family counselor is a sign of maturity. Whenever physical danger or ongoing psychological abuse is present, immediate safety and qualified protective services take absolute priority.',
      },
    ],
    scenario: {
      situationAr:
        'اشتد خلاف بين زوجين حول تدخل أحد الأقارب في قرارات البيت، وارتفعت الأصوات أمام طفلتهما التي بدأت تبكي خوفاً.',
      situationEn:
        'A heated argument erupts between spouses over a relative’s interference while their young daughter begins crying in fear.',
      wisePathAr:
        'إيقاف النقاش فوراً، وطمأنة الطفلة واحتضانها، ثم استئناف الحوار في غرفة مغلقة بعد الهدوء بصيغة «نحن معاً ضد المشكلة، لا ضد بعضنا»، والاتفاق على أسلوب لطيف وموحد لوضع حدود محترمة مع الأهل.',
      wisePathEn:
        'Pause immediately, comfort and reassure the child, then resume privately once calm with an “us against the problem” mindset—agreeing on a respectful, unified way to maintain family boundaries.',
      reflectQuestionAr:
        'ما الجملة التي أستطيع قولها لحظة اشتداد النقاش لأطلب هدنة قصيرة تحفظ مودتنا وكرامتنا؟',
      reflectQuestionEn:
        'What calm phrase can I use during a tense argument to request a short pause that protects our love and dignity?',
    },
    sourcesAr: [
      'القرآن الكريم — سورة النساء آية ٣٥، سورة الإسراء آية ٢٣',
      'صحيح مسلم — كتاب الفضائل (حديث ٢٣٢٨)',
      'وحدة لمّ الشمل بالأزهر الشريف في فض النزاعات الأسرية',
    ],
    sourcesEn: [
      'The Noble Quran — 4:35, 17:23',
      'Sahih Muslim — Book of Virtues (2328)',
      'Al-Azhar Family Reconciliation Unit Guidelines',
    ],
    keywords: ['خلافات زوجية', 'بر الوالدين', 'صلة الرحم', 'رفض العنف', 'الحماية الأسرية', 'conflict', 'parents', 'kinship'],
  },

  // =========================================================================
  // 2. MANHOOD & CHIVALRY ENCYCLOPEDIA (موسوعة الرجل والمروءة)
  // =========================================================================
  {
    id: 'manhood-chivalry-restraint',
    encyclopediaSlug: 'manhood',
    branchId: 'manhood-muruah',
    order: 1,
    readMinutes: 5,
    kickerAr: 'أخلاق المروءة وضبط النفس · الفصل الأول',
    kickerEn: 'Chivalry & Self-Restraint · Chapter 1',
    titleAr: 'حقيقة الرجولة والمروءة: القوة في ضبط النفس لا في الصوت العالي',
    titleEn: 'Authentic Manhood & Chivalry: Strength Through Self-Restraint',
    subtitleAr:
      'كيف صحّح النبي ﷺ مفهوم القوة، وما علامات الرجل ذي المروءة والصدق والوفاء في بيته ومجتمعه؟',
    subtitleEn:
      'How the Prophet ﷺ redefined true strength, and the everyday hallmarks of chivalry (Muru’ah), honesty, and reliability.',
    verses: [
      {
        surah: 3,
        ayah: 134,
        surahNameAr: 'سورة آل عمران',
        surahNameEn: 'Surah Ali ‘Imran',
        textAr: 'وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ',
        translationEn:
          'Those who restrain anger and pardon people—and Allah loves the doers of good.',
      },
    ],
    hadith: {
      textAr: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
      textEn:
        'The strong person is not the one who overcomes others in wrestling; rather, the truly strong person is the one who controls himself in anger.',
      sourceAr: 'صحيح البخاري (٦١١٤) وصحيح مسلم (٢٦٠٩)',
      sourceEn: 'Sahih al-Bukhari (6114) & Sahih Muslim (2609)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    scholarlySections: [
      {
        headingAr: 'المروءة في التراث الإسلامي: شرف الخلق ونصرة الضعيف',
        headingEn: 'Muru’ah in Islamic Heritage: Nobility of Soul & Protecting the Vulnerable',
        bodyAr:
          'عرّف العلماء المروءة بأنها «تخلّق النفس بمحاسن الأخلاق، وحملها على العدل والإنصاف والوفاء بالوعد، وإكرام الضيف، وصون اللسان عن الأذى». فالرجل الشهم يزداد رحمةً وليناً كلما كان أقدر، ولا يستعرض قوته أبداً على زوجة أو طفل أو مرؤوس.',
        bodyEn:
          'Classical scholars defined Muru’ah as holding oneself to fairness, keeping promises, guarding one’s tongue, and honoring others. True chivalry grows gentler with strength and never intimidates a spouse, child, or subordinate.',
      },
    ],
    humanScienceInsights: [
      {
        headingAr: 'تنظيم الغضب علامة نضج عصبي ونفسي',
        headingEn: 'Anger Regulation as Psychological Maturity',
        bodyAr:
          'الانفجار الغاضب ليس دليل حسم بل فقدان لحظي للتحكم المعرفي. التوقف لثوانٍ، وتغيير الوضعية (الجلوس كما أوصى الهدي النبوي)، وتأجيل القرار الحاسم حتى يزول التوتر يحفظ العلاقات والسمعة والكرامة.',
        bodyEn:
          'Explosive anger signals momentary loss of cognitive control rather than leadership. Pausing, changing posture (as the Prophetic guidance advises), and deferring major words until calm protects dignity and trust.',
      },
    ],
    scenario: {
      situationAr:
        'تعرّض موظف لاستفزاز علني من زميل في العمل أمام الفريق، وشعر بغضب شديد يدفعه للرد بعبارة جارحة تردّ الإهانة بمثلها.',
      situationEn:
        'A colleague provokes a man publicly in a meeting, triggering an intense urge to fire back a humiliating insult.',
      wisePathAr:
        'التزام الهدوء، والرد المهني الحازم القصير لحفظ الحق دون شتم، ثم مناقشة الأمر على انفراد بأدب؛ فالثبات عند الاستفزاز يرفع الهيبة الحقيقية ويغلق باب الندم.',
      wisePathEn:
        'Stay composed, respond with brief professional firmness to uphold your boundary without insults, and address the matter privately—restraint under provocation commands genuine respect.',
      reflectQuestionAr:
        'ما الموقف الذي يستفز غضبي أسرع من غيره، وما الخطوة العملية التي ألتزم بها قبل أن أتكلم حين يحدث؟',
      reflectQuestionEn:
        'Which trigger sparks my anger fastest, and what concrete pause will I commit to before speaking next time?',
    },
    sourcesAr: [
      'القرآن الكريم — سورة آل عمران آية ١٣٤',
      'صحيح البخاري (٦١١٤) وصحيح مسلم (٢٦٠٩)',
      'أدب الدنيا والدين — الإمام الماوردي (فصل المروءة)',
    ],
    sourcesEn: [
      'The Noble Quran — Surah Ali ‘Imran (3:134)',
      'Sahih al-Bukhari (6114) & Sahih Muslim (2609)',
      'Adab al-Dunya wa al-Din — Imam al-Mawardi (Chapter on Muru’ah)',
    ],
    keywords: ['المروءة', 'الرجولة', 'ضبط النفس', 'الغضب', 'الشهامة', 'manhood', 'chivalry', 'self-restraint'],
  },
  {
    id: 'manhood-qiwamah-dossier',
    encyclopediaSlug: 'manhood',
    branchId: 'manhood-qiwamah',
    order: 2,
    readMinutes: 7,
    kickerAr: 'ملف القوامة الموثّق · دراسة شرعية وتربوية',
    kickerEn: 'The Verified Qiwamah Dossier · Scholarly & Educational Review',
    titleAr: 'القوامة في الميزان الشرعي: تكليف بالرعاية والإنفاق لا تسلّط ولا امتلاك',
    titleEn: 'Qiwamah in Authentic Scholarship: Stewardship & Provision, Never Domination',
    subtitleAr:
      'تفكيك الخلط الشائع بين القوامة القرآنية وبين العادات التسلطية، وبيان أن الحب والشراكة لا يعرفان القهر أو الإهانة.',
    subtitleEn:
      'Untangling Quranic Qiwamah from controlling cultural habits, affirming that love and partnership reject coercion and humiliation.',
    verses: [
      {
        surah: 4,
        ayah: 34,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        textAr:
          'الرِّجَالُ قَوَّامُونَ عَلَى النِّسَاءِ بِمَا فَضَّلَ اللَّهُ بَعْضَهُمْ عَلَىٰ بَعْضٍ وَبِمَا أَنفَقُوا مِنْ أَمْوَالِهِمْ',
        translationEn:
          'Men are caretakers and maintainers of women by what Allah has bestowed upon some over others and because of what they spend from their wealth.',
      },
      {
        surah: 2,
        ayah: 228,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        textAr: 'وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ',
        translationEn:
          'And women have rights similar to those over them in kindness and fairness.',
      },
    ],
    hadith: {
      textAr: 'اسْتَوْصُوا بِالنِّسَاءِ خَيْرًا',
      textEn: 'Treat women with kindness and excellence.',
      sourceAr: 'صحيح البخاري (٣٣٣١) وصحيح مسلم (١٤٦٨)',
      sourceEn: 'Sahih al-Bukhari (3331) & Sahih Muslim (1468)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Sahih)',
    },
    scholarlySections: [
      {
        headingAr: 'معنى «قوّامون» في لغة العرب وتفاسير أئمة الأزهر',
        headingEn: 'Linguistic & Azhari Scholarly Meaning of Qiwamah',
        bodyAr:
          '«القوّام» في اللغة هو القائم على مصالح غيره بالحفظ والرعاية والنفقة وحسن التدبير؛ فهي تكليف ثقيل بالمسؤولية لا امتياز استعلاء. وقد أكد أئمة الأزهر المعاصرون — ومنهم الإمام الأكبر الشيخ أحمد الطيب والإمام الشيخ محمد سيد طنطاوي — أن القوامة رئاسة خدمة وشورى وحماية، وليست ملكية ولا مصادرة لإرادة المرأة ولا إذلالاً لها.',
        bodyEn:
          'Linguistically, Qawwam means one who stands up for another’s welfare, financial maintenance, and protection—a weighty duty of service, not superiority. Leading Al-Azhar scholars emphasize that Qiwamah means consultative stewardship and care, never ownership or silencing a woman’s voice.',
      },
      {
        headingAr: 'الحب ليس امتلاكاً ولا إكراهاً',
        headingEn: 'Love Is Never Possession or Coercion',
        bodyAr:
          'التمييز بين الشرع والعادات الخاطئة ضرورة دينية وإنسانية: الشورى في شؤون البيت أصل قرآني («عن تراضٍ منهما وتشاور»)، والإنفاق الواجب على الرجل لا يمنحه حق المنّ أو الأذى أو التحكم في ذمة زوجته المالية المستقلة.',
        bodyEn:
          'Distinguishing Shariah from controlling customs is essential: mutual consultation (Shura) in household decisions is Quranic, and financial provision never grants a license to demean or control a wife’s independent wealth.',
      },
    ],
    humanScienceInsights: [
      {
        headingAr: 'القيادة الخادمة تصنع بيوتاً آمنة لا خائفة',
        headingEn: 'Servant Leadership Builds Safe Homes, Not Fearful Ones',
        bodyAr:
          'أثبتت دراسات الاجتماع الأسري أن البيت القائم على الاحترام المتبادل والمشاركة في القرار يكون أكثر استقراراً وأقل عرضة للاكتئاب والتوتر، بينما التسلط يولد طاعةً شكلية مملوءة بالخوف والنفور الداخلي.',
        bodyEn:
          'Family sociology confirms that households built on mutual respect and shared decision-making enjoy far greater stability and well-being, whereas authoritarian control breeds silent resentment and emotional distance.',
      },
    ],
    scenario: {
      situationAr:
        'يظن زوج شاب أن «القوامة» تعني ألا تشاركه زوجته الرأي في قرار السكن أو تعليم الأولاد، وأن مراجعتها له في قرار خطأ تُعدّ انتقاصاً من رجولته.',
      situationEn:
        'A young husband believes Qiwamah means his wife should not question his decisions on housing or schooling, treating her input as a challenge to his manhood.',
      wisePathAr:
        'استحضار قدوة النبي ﷺ حين استشار السيدة أم سلمة يوم الحديبية وأخذ برأيها الحكيم فأنقذ الأمة من فتنة؛ فالمشاورة والإنصات لرأي الزوجة يكمّلان القوامة ويُظهران نضج الرجل وثقته بنفسه.',
      wisePathEn:
        'Remember the Prophet ﷺ consulting Umm Salamah at Hudaybiyyah and following her wise counsel—listening to and valuing your wife’s perspective honors Qiwamah and reflects genuine confidence.',
      reflectQuestionAr:
        'هل يشعر أهل بيتي بالأمان والراحة حين أكون في البيت، أم بالتوتر والحذر من ردود أفعالي؟',
      reflectQuestionEn:
        'Does my presence at home bring my family calm reassurance, or tension and walking on eggshells?',
    },
    sourcesAr: [
      'القرآن الكريم — سورة النساء آية ٣٤، سورة البقرة آية ٢٢٨ و٢٣٣',
      'صحيح البخاري ومسلم — الوصية بالنساء وموقف الحديبية',
      'بيانات ومقالات الأزهر الشريف حول القوامة والشراكة الأسرية',
    ],
    sourcesEn: [
      'The Noble Quran — 4:34, 2:228, 2:233',
      'Sahih al-Bukhari & Sahih Muslim',
      'Al-Azhar Statements on Qiwamah and Marital Partnership',
    ],
    keywords: ['القوامة', 'ملف القوامة', 'الرجال قوامون', 'الشورى', 'حقوق الزوجة', 'qiwamah', 'stewardship'],
  },
  {
    id: 'manhood-work-fatherhood',
    encyclopediaSlug: 'manhood',
    branchId: 'manhood-work-fatherhood',
    order: 3,
    readMinutes: 5,
    kickerAr: 'العمل والأبوة الحانية · الفصل الأول',
    kickerEn: 'Livelihood & Tender Fatherhood · Chapter 1',
    titleAr: 'إتقان العمل والكسب الطيب والأبوة الحاضرة في حياة الأبناء',
    titleEn: 'Honest Livelihood, Craftsmanship & Present, Compassionate Fatherhood',
    subtitleAr:
      'كيف يجمع الرجل بين السعي الشريف للرزق الحلال وبين أن يكون أباً حنوناً حاضراً بقلبه ووقته في حياة أبنائه؟',
    subtitleEn:
      'Balancing dignified lawful work with warm, emotionally present fatherhood that shapes children for life.',
    verses: [
      {
        surah: 28,
        ayah: 26,
        surahNameAr: 'سورة القصص',
        surahNameEn: 'Surah Al-Qasas',
        textAr: 'إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ',
        translationEn: 'Indeed, the best one you can hire is the strong and the trustworthy.',
      },
    ],
    hadith: {
      textAr: 'مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ',
      textEn: 'Nobody has ever eaten a better meal than that which one earns by working with one’s own hands.',
      sourceAr: 'صحيح البخاري (٢٠٧٢)',
      sourceEn: 'Sahih al-Bukhari (2072)',
      gradeAr: 'صحيح البخاري',
      gradeEn: 'Sahih al-Bukhari',
    },
    scholarlySections: [
      {
        headingAr: 'الكسب الحلال والإتقان عبادة ومروءة',
        headingEn: 'Lawful Earning and Excellence as Worship',
        bodyAr:
          'لا ينفصل الإيمان عن إتقان العمل وتحري الحلال والصدق في المعاملة؛ فمن سعى على أهله ليعفّهم كان سعيه في سبيل الله، واللقمة الطيبة التي يضعها الرجل في فم أهله تُكتب له صدقة.',
        bodyEn:
          'Faith and vocational integrity go hand in hand: working diligently to provide honorably for one’s family is recorded as charity and an act of devotion.',
      },
      {
        headingAr: 'الأبوة ليست نفقةً مالية فقط',
        headingEn: 'Fatherhood Is More Than Paying Bills',
        bodyAr:
          'كان النبي ﷺ يحمل أُمامة بنت زينب وهو يصلي، ويطيل السجود حتى ينزل الحسن أو الحسين عن ظهره. الأب الحقيقي يمنح أبناءه الحضن، واللعب، والإنصات، والقدوة في احترام أمهم.',
        bodyEn:
          'The Prophet ﷺ carried his granddaughter Umamah during prayer and lengthened prostration so his grandsons could climb off gently. True fatherhood offers hugs, play, listening, and visible respect for their mother.',
      },
    ],
    humanScienceInsights: [
      {
        headingAr: 'الأثر العميق لـ «الوقت النوعي» مع الأب',
        headingEn: 'The Lasting Impact of Engaged Fatherhood',
        bodyAr:
          'تشير الدراسات التربوية إلى أن حضور الأب العاطفي المنتظم — ولو نصف ساعة يومياً بلا هاتف — يعزّز الأمان النفسي والتفوق الدراسي والاتزان العاطفي للأبناء والبنات على حد سواء.',
        bodyEn:
          'Developmental research shows that regular, screen-free emotional presence from a father—even 30 focused minutes daily—significantly strengthens both sons’ and daughters’ self-worth and emotional resilience.',
      },
    ],
    scenario: {
      situationAr:
        'يعمل أب ١٢ ساعة يومياً لتأمين مستوى معيشي جيد لأسرته، لكنه يعود منهكاً لا يجلس مع أبنائه، ولاحظ أن ابنه الصغير بدأ ينسحب ولا يحكي له شيئاً.',
      situationEn:
        'A hardworking father puts in 12-hour days to provide comfortably, yet returns exhausted and notices his young son growing quiet and distant.',
      wisePathAr:
        'تخصيص طقس يومي ثابت ومقدّس (ولو ٢٠ دقيقة قبل النوم لقصة أو لعبة أو حوار) ويوم إجازة حقيقي للأسرة، والتعبير الصريح للطفل: «أنا أعمل لأجلكم، لكن وجودي معك هو أحب وقت لي».',
      wisePathEn:
        'Protect a daily 20-minute screen-free ritual (story, game, or bedtime talk) plus a dedicated family outing, and tell your child directly: “I work for us, and time with you is my favorite part of the day.”',
      reflectQuestionAr:
        'ما الذكرى الدافئة التي أريد لأبنائي أن يتذكروها عني حين يكبرون؟',
      reflectQuestionEn:
        'What warm memory do I hope my children carry of me when they grow up?',
    },
    sourcesAr: [
      'القرآن الكريم — سورة القصص آية ٢٦',
      'صحيح البخاري (كتاب البيوع وكتاب الأدب)',
      'دراسات علم النفس التربوي حول دور الأب الحاضر',
    ],
    sourcesEn: [
      'The Noble Quran — Surah Al-Qasas (28:26)',
      'Sahih al-Bukhari — Book of Sales & Book of Good Manners',
      'Educational Psychology Research on Engaged Fatherhood',
    ],
    keywords: ['الأبوة', 'العمل', 'الكسب الحلال', 'الإتقان', 'الإنفاق', 'fatherhood', 'livelihood', 'work'],
  },
];
