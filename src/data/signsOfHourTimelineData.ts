import type { SignsHadithRef, SignsQuranRef } from './signsOfHourTypes';

export type TimelineEraId = 'minor-past' | 'minor-ongoing' | 'minor-upcoming' | 'major-ten';

export interface TimelineEraMeta {
  id: TimelineEraId;
  order: 1 | 2 | 3 | 4;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  accentHex: string;
}

export interface SignsTimelineNode {
  id: string;
  era: TimelineEraId;
  order: number;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  detailedExplanationAr: string[];
  detailedExplanationEn: string;
  quranRef?: SignsQuranRef;
  hadithRef: SignsHadithRef;
  /** Direct IDs into SHAARAWI, HASSAN, and KAFI lectures discussing this sign */
  relatedEpisodeIds: string[];
  keywords: string[];
}

export const TIMELINE_ERAS: TimelineEraMeta[] = [
  {
    id: 'minor-past',
    order: 1,
    titleAr: 'العلامات الصغرى التي وقعت وانقضت',
    titleEn: 'Minor Signs Already Fulfilled in History',
    subtitleAr: 'أمارات تاريخية أخبر بها النبي ﷺ فحدثت بوضوح كما أخبر، وبرهنت على صدق نبوته.',
    subtitleEn: 'Historical prophecies that occurred exactly as foretold by the Prophet ﷺ.',
    accentHex: '#0F766E',
  },
  {
    id: 'minor-ongoing',
    order: 2,
    titleAr: 'العلامات الصغرى التي ظهرت وتستمر وتزداد',
    titleEn: 'Minor Signs Appearing & Intensifying Today',
    subtitleAr: 'علامات اجتماعية وأخلاقية وكونية ظهرت أوائلها ولا تزال تتسع وتشتد كلما اقترب الزمان.',
    subtitleEn: 'Social, moral, and worldly signs whose beginnings appeared and continue intensifying.',
    accentHex: '#B45309',
  },
  {
    id: 'minor-upcoming',
    order: 3,
    titleAr: 'العلامات الصغرى التي لم تقع بعد',
    titleEn: 'Upcoming Minor Signs Preceding the Major Ten',
    subtitleAr: 'أحداث كبرى في آخر المرحلة الصغرى تمهّد مباشرة لظهور العلامات العشر الكبرى.',
    subtitleEn: 'Final Minor Signs that directly bridge into the Ten Major Signs.',
    accentHex: '#1D4ED8',
  },
  {
    id: 'major-ten',
    order: 4,
    titleAr: 'العلامات الكبرى العشر (حديث حذيفة بن أسيد)',
    titleEn: 'The Ten Major Signs (Sahih Muslim)',
    subtitleAr: 'آيات كونية خارقة تتتابع بسرعة كخرزات عقدٍ انقطع سلكه؛ إذا ظهرت أولاها أوشكت القيامة.',
    subtitleEn: 'Extraordinary cosmic events cascading rapidly like beads falling from a cut string.',
    accentHex: '#991B1B',
  },
];

export const SIGNS_TIMELINE_NODES: SignsTimelineNode[] = [
  // ======================== ERA 1: MINOR PAST (6) ========================
  {
    id: 'tl-01-prophethood',
    era: 'minor-past',
    order: 1,
    titleAr: 'بعثة النبي محمد ﷺ وختام النبوة',
    titleEn: 'The Mission of Prophet Muhammad ﷺ',
    shortDescAr: 'أولى علامات الساعة على الإطلاق؛ إذ بعثته ﷺ تعني دخول البشرية في آخر مراحلها قبل القيامة.',
    shortDescEn: 'The very first sign of the Hour: the Final Messenger signals humanity’s final era.',
    detailedExplanationAr: [
      'أكّد النبي ﷺ أن بعثته هي أول أشراط الساعة الصغرى، فرفع أصبعيه السبابة والوسطى وقال: «بُعثتُ أنا والساعة كهاتين»، أي لا نبي بيني وبين الساعة.',
      'وقد نزل القرآن مؤكداً ذلك بقوله تعالى ﴿فَهَلْ يَنظُرُونَ إِلَّا السَّاعَةَ أَن تَأْتِيَهُم بَغْتَةً ۖ فَقَدْ جَاءَ أَشْرَاطُهَا﴾، فكان مجيء خاتم المرسلين إيذاناً بقرب الأجل الكوني.',
    ],
    detailedExplanationEn:
      'The Prophet ﷺ joined his index and middle fingers saying he and the Hour were sent like those two—establishing his mission as the opening sign of the final era.',
    quranRef: {
      surahNumber: 47,
      ayahNumber: 18,
      surahNameAr: 'محمد',
      surahNameEn: 'Muhammad',
      ayahTextAr: 'فَهَلْ يَنظُرُونَ إِلَّا السَّاعَةَ أَن تَأْتِيَهُم بَغْتَةً ۖ فَقَدْ جَاءَ أَشْرَاطُهَا',
    },
    hadithRef: {
      textAr: 'قال ﷺ: «بُعِثتُ أنا والساعة كهاتين» وقرن بين السبابة والوسطى.',
      sourceAr: 'صحيح البخاري (٦٥٠٣) وصحيح مسلم (٢٩٥١)',
      sourceEn: 'Sahih al-Bukhari (6503) & Sahih Muslim (2951)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['sh-03-ashrat-alsaa', 'hs-07', 'kf-waad-04'],
    keywords: ['بعثة النبي', 'أول علامات الساعة', 'كهاتين', 'أشراطها'],
  },
  {
    id: 'tl-02-moon-split',
    era: 'minor-past',
    order: 2,
    titleAr: 'انشقاق القمر في عهد النبي ﷺ',
    titleEn: 'The Splitting of the Moon',
    shortDescAr: 'آية حسية عظيمة وقعت في مكة قبل الهجرة عندما سأل المشركون النبي ﷺ آية فانشق القمر فرقتين.',
    shortDescEn: 'A miraculous cosmic sign witnessed in Makkah when the moon split into two halves.',
    detailedExplanationAr: [
      'شهد الصحابة رضي الله عنهم انشقاق القمر فرقتين حتى رأوا جبل حراء بينهما، فأنزل الله مطلع سورة القمر ﴿اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ﴾.',
      'وقد جمع الله في آية واحدة بين اقتراب الساعة ووقوع هذه المعجزة لبيان أن الكون طوع أمر الله وأن تبدّل السماوات يوم القيامة يسير على خالقه.',
    ],
    detailedExplanationEn:
      'Witnessed in Makkah before the Hijrah and recorded in the opening verse of Surah Al-Qamar, the splitting of the moon directly announced the nearness of the Hour.',
    quranRef: {
      surahNumber: 54,
      ayahNumber: 1,
      surahNameAr: 'القمر',
      surahNameEn: 'Al-Qamar',
      ayahTextAr: 'اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ',
    },
    hadithRef: {
      textAr: 'عن أنس رضي الله عنه: «أن أهل مكة سألوا رسول الله ﷺ أن يريهم آية، فأراهم القمر شقتين حتى رأوا حراء بينهما».',
      sourceAr: 'صحيح البخاري (٣٨٦٨) وصحيح مسلم (٢٨٠٢)',
      sourceEn: 'Sahih al-Bukhari (3868) & Sahih Muslim (2802)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['sh-04-inshiqaq-alqamar', 'hs-07', 'kf-waad-04'],
    keywords: ['انشقاق القمر', 'سورة القمر', 'معجزة', 'اقتربت الساعة'],
  },
  {
    id: 'tl-03-prophet-passing',
    era: 'minor-past',
    order: 3,
    titleAr: 'وفاة النبي محمد ﷺ (١١ هـ)',
    titleEn: 'The Passing of Prophet Muhammad ﷺ (11 AH)',
    shortDescAr: 'أعظم مصيبة أصيبت بها الأمة، وقد عدّها النبي ﷺ أول الست التي بين يدي الساعة في حديث عوف بن مالك.',
    shortDescEn: 'Named by the Prophet ﷺ as the first of six major milestones before the Hour.',
    detailedExplanationAr: [
      'في غزوة تبوك قال النبي ﷺ لعوف بن مالك رضي الله عنه: «اعدد ستاً بين يدي الساعة: موتي، ثم فتح بيت المقدس، ثم مُوتان يأخذ فيكم كقعاص الغنم...».',
      'بوفاته ﷺ في ربيع الأول سنة ١١ هـ انقطع الوحي من السماء، وظهرت بعدها الفتن والاختبار للأمة في الثبات على سنته.',
    ],
    detailedExplanationEn:
      'In the authentic narration of Awf ibn Malik, the Prophet ﷺ listed his own passing as the very first of six consecutive historical signs.',
    hadithRef: {
      textAr: 'قال ﷺ: «اعدد ستاً بين يدي الساعة: موتي، ثم فتح بيت المقدس، ثم موتان يأخذ فيكم كقعاص الغنم».',
      sourceAr: 'صحيح البخاري (٣١٧٦)',
      sourceEn: 'Sahih al-Bukhari (3176)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-07', 'kf-waad-13', 'kf-waad-05'],
    keywords: ['وفاة النبي', 'عوف بن مالك', 'ست بين يدي الساعة'],
  },
  {
    id: 'tl-04-jerusalem-plague',
    era: 'minor-past',
    order: 4,
    titleAr: 'فتح بيت المقدس وطاعون عمواس (١٦–١٨ هـ)',
    titleEn: 'Opening of Jerusalem & the Plague of Amwas (16–18 AH)',
    shortDescAr: 'تحققت نبوءتان متتاليتان في خلافة عمر بن الخطاب رضي الله عنه بفتح القدس ثم وباء عمواس بالشام.',
    shortDescEn: 'Two consecutive prophecies fulfilled under Caliph Umar ibn al-Khattab.',
    detailedExplanationAr: [
      'فُتحت بيت المقدس صلحاً في خلافة أمير المؤمنين عمر بن الخطاب رضي الله عنه سنة ١٦ هـ، فتسلّم مفاتيحها بنفسه وأمّن أهلها.',
      'وما لبث أن وقع بعد ذلك بعامين (١٨ هـ) طاعون عمواس في الشام، فاستشهد فيه نحو خمسة وعشرين ألفاً من المسلمين، بينهم أبو عبيدة ومعاذ بن جبل رضي الله عنهما، مصداقاً لقوله ﷺ «مُوتان يأخذ فيكم كقعاص الغنم».',
    ],
    detailedExplanationEn:
      'Jerusalem opened peacefully in 16 AH under Umar ibn al-Khattab, followed shortly by the devastating Plague of Amwas in 18 AH—fulfilling the Prophet’s exact sequence.',
    hadithRef: {
      textAr: '«ثم فتح بيت المقدس، ثم مُوتان يأخذ فيكم كقعاص الغنم».',
      sourceAr: 'صحيح البخاري (٣١٧٦)',
      sourceEn: 'Sahih al-Bukhari (3176)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-07', 'kf-waad-05', 'kf-dar-06'],
    keywords: ['فتح بيت المقدس', 'طاعون عمواس', 'عمر بن الخطاب', 'قعاص الغنم'],
  },
  {
    id: 'tl-05-siffin-khawarij',
    era: 'minor-past',
    order: 5,
    titleAr: 'اقتتال الفئتين العظيمتين وظهور الخوارج (٣٧ هـ)',
    titleEn: 'Clash of Two Great Factions & Emergence of the Khawarij',
    shortDescAr: 'وقع القتال بين جيشي عليّ ومعاوية رضي الله عنهما في صفين ودعواهما واحدة، ثم خرجت مارقة الخوارج.',
    shortDescEn: 'The tragic Battle of Siffin between two Muslim armies with the same call, followed by the Khawarij.',
    detailedExplanationAr: [
      'أخبر النبي ﷺ بوقوع اقتتال بين فئتين عظيمتين من المسلمين دعواهما واحدة، وقد تحقّق ذلك في وقعة صفين سنة ٣٧ هـ ثم أصلح الله بينهما على يد الحسن بن علي رضي الله عنهما.',
      'وظهرت إثر التحكيم فرقة الخوارج الذين وصفهم النبي ﷺ بأنهم يقرؤون القرآن لا يجاوز حناجرهم ويستحلون دماء أهل الإسلام، فقاتلهم عليّ رضي الله عنه في النهروان.',
    ],
    detailedExplanationEn:
      'The Prophet ﷺ foretold both the conflict between two large Muslim forces sharing the same creed and the emergence of extremist Khawarij sects.',
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى تقتتل فئتان عظيمتان يكون بينهما مقتلة عظيمة، دعوتهما واحدة».',
      sourceAr: 'صحيح البخاري (٧١٢١) وصحيح مسلم (١٥٧)',
      sourceEn: 'Sahih al-Bukhari (7121) & Sahih Muslim (157)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-08', 'kf-waad-05', 'kf-dar-06'],
    keywords: ['صفين', 'فئتان عظيمتان', 'الخوارج', 'الفتن'],
  },
  {
    id: 'tl-06-hijaz-fire',
    era: 'minor-past',
    order: 6,
    titleAr: 'خروج نار الحجاز التي أضاءت أعناق الإبل ببصرى (٦٥٤ هـ)',
    titleEn: 'The Great Volcanic Fire of Hijaz (654 AH / 1256 CE)',
    shortDescAr: 'بركان عظيم ثار شرقي المدينة المنورة عام ٦٥٤ هـ واستمر قرابة شهرين وشاهد أهل بصرى الشام ضوءه ليلاً.',
    shortDescEn: 'A massive volcanic eruption east of Madinah in 1256 CE whose glow reached Busra in Syria.',
    detailedExplanationAr: [
      'أجمع المؤرخون الكبار كالإمام النووي وأبي شامة وابن كثير على أن هذه العلامة وقعت يقيناً في جمادى الآخرة سنة ٦٥٤ هـ (١٢٥٦م)، إذ تفجّرت حرة رهط شرقي المدينة المنورة بحمم هائلة.',
      'يقول الإمام النووي رحمه الله في شرح صحيح مسلم: «قد خرجت في زماننا نار بالمدينة سنة أربع وخمسين وستمائة، وكانت ناراً عظيمة جداً من جنب المدينة الشرقي وراء الحرة، تواتر العلم بها عند جميع الشام وسائر البلدان، وأخبرني من حضرها من أهل المدينة».',
    ],
    detailedExplanationEn:
      'Contemporary historians including Imam al-Nawawi, Abu Shamah, and Ibn Kathir documented the 654 AH volcanic eruption near Madinah whose nocturnal glow lit up Busra in Syria.',
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى تخرج نار من أرض الحجاز تضيء أعناق الإبل ببصرى».',
      sourceAr: 'صحيح البخاري (٧١١٨) وصحيح مسلم (٢٩٠٢)',
      sourceEn: 'Sahih al-Bukhari (7118) & Sahih Muslim (2902)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-08', 'kf-waad-06', 'kf-ashrat-01'],
    keywords: ['نار الحجاز', 'أعناق الإبل ببصرى', '٦٥٤ هـ', 'النووي', 'ابن كثير'],
  },

  // ======================== ERA 2: MINOR ONGOING (10) ========================
  {
    id: 'tl-07-tall-buildings',
    era: 'minor-ongoing',
    order: 7,
    titleAr: 'التطاول في البنيان بين رعاة الشاء',
    titleEn: 'Competing in Constructing Tall Buildings',
    shortDescAr: 'تحوّل البدو رعاة الشاء إلى التنافس في تشييد ناطحات السحاب والأبراج الشاهقة في جزيرة العرب.',
    shortDescEn: 'Barefoot shepherds competing in constructing towering skyscrapers across Arabia.',
    detailedExplanationAr: [
      'لما سأل جبريل عليه السلام النبي ﷺ عن أمارات الساعة، ذكر له علامتين بارزتين، ثانيتهما: «وأن ترى الحفاة العراة العالة رعاء الشاء يتطاولون في البنيان».',
      'وهذه العلامة من أوضح المشاهد المعاصرة؛ إذ انقلبت الصحارى الجرداء خلال عقود معدودة إلى ميدان سباق عالمي لبناء أعلى الأبراج في تاريخ البشرية.',
    ],
    detailedExplanationEn:
      'Mentioned in the famous Hadith of Jibril, the rapid transformation of desert herding societies into record-breaking skyscraper hubs is one of the clearest ongoing signs.',
    hadithRef: {
      textAr: '«وأن ترى الحفاة العراة العالة رعاء الشاء يتطاولون في البنيان».',
      sourceAr: 'صحيح مسلم (٨) وصحيح البخاري (٥٠)',
      sourceEn: 'Sahih Muslim (8) & Sahih al-Bukhari (50)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-16', 'kf-waad-06', 'kf-dar-07'],
    keywords: ['التطاول في البنيان', 'حديث جبريل', 'رعاء الشاء', 'الأبراج'],
  },
  {
    id: 'tl-08-loss-of-trust',
    era: 'minor-ongoing',
    order: 8,
    titleAr: 'تضييع الأمانة وإسناد الأمر إلى غير أهله',
    titleEn: 'Loss of Trust & Entrusting Authority to the Unqualified',
    shortDescAr: 'رفع الأمانة من القلوب وتولية غير الأكفاء شؤون الدين والدنيا حتى يصبح الأمين نادراً.',
    shortDescEn: 'Erosion of integrity and placing public responsibilities in unqualified hands.',
    detailedExplanationAr: [
      'سأل أعرابي النبي ﷺ: متى الساعة؟ فقال: «إذا ضُيّعت الأمانة فانتظر الساعة»، قال: كيف إضاعتها؟ قال: «إذا وُسِّد الأمر إلى غير أهله فانتظر الساعة».',
      'وتشمل إضاعة الأمانة المجالات الدينية والاجتماعية والإدارية؛ حين يتصدّر الفتوى والقضاء والإدارة من لا يملك العلم ولا الورع.',
    ],
    detailedExplanationEn:
      'When asked when the Hour would arrive, the Prophet ﷺ defined its social symptom as the loss of trust through placing authority in the hands of the unqualified.',
    hadithRef: {
      textAr: 'قال ﷺ: «فإذا ضُيّعت الأمانة فانتظر الساعة»، قال: كيف إضاعتها؟ قال: «إذا وُسِّد الأمر إلى غير أهله فانتظر الساعة».',
      sourceAr: 'صحيح البخاري (٥٩)',
      sourceEn: 'Sahih al-Bukhari (59)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-09', 'kf-waad-07', 'kf-dar-07'],
    keywords: ['تضييع الأمانة', 'إسناد الأمر لغير أهله', 'الرويبضة'],
  },
  {
    id: 'tl-09-knowledge-ignorance',
    era: 'minor-ongoing',
    order: 9,
    titleAr: 'قبض العلم بقبض العلماء وفشو الجهل',
    titleEn: 'Removal of Sacred Knowledge & Spread of Ignorance',
    shortDescAr: 'لا يُنتزع العلم من الصدور فجأة، بل بموت العلماء الراسخين وتصدّر رؤوس جهال يفتون بغير علم.',
    shortDescEn: 'Knowledge disappears through the passing of true scholars while ignorant voices issue rulings.',
    detailedExplanationAr: [
      'بيّن النبي ﷺ الكيفية الدقيقة لرفع العلم الشرعي؛ فهو لا يُمحى من الصدور محواً، وإنما يُقبض بموت العلماء الربانيين واحداً تلو الآخر.',
      'وعندئذ يتخذ الناس رؤوساً جهالاً يُسألون فيفتون بغير علم، فيضلّون ويُضلّون، وهو واقع يشتد أثره في عصر الفضاء المفتوح وتجرّؤ غير المتخصصين على دين الله.',
    ],
    detailedExplanationEn:
      'The Prophet ﷺ explained that Allah takes away knowledge by taking the lives of true scholars until people turn to ignorant leaders who mislead others.',
    hadithRef: {
      textAr: 'قال ﷺ: «إن الله لا يقبض العلم انتزاعاً ينتزعه من العباد، ولكن يقبض العلم بقبض العلماء، حتى إذا لم يُبقِ عالماً اتخذ الناس رؤوساً جهالاً».',
      sourceAr: 'صحيح البخاري (١٠٠) وصحيح مسلم (٢٦٧٣)',
      sourceEn: 'Sahih al-Bukhari (100) & Sahih Muslim (2673)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-18', 'kf-waad-07', 'kf-ashrat-01'],
    keywords: ['قبض العلم', 'موت العلماء', 'الجهل', 'الفتوى بغير علم'],
  },
  {
    id: 'tl-10-riba-haram',
    era: 'minor-ongoing',
    order: 10,
    titleAr: 'انتشار الربا وتسمية المحرمات بغير اسمها',
    titleEn: 'Widespread Usury & Renaming Forbidden Things',
    shortDescAr: 'شيوع المعاملات الربوية وعدم مبالاة الناس بمصدر المال أمن حلال هو أم من حرام، وتزيين الفواحش بمسميات جذابة.',
    shortDescEn: 'Indifference to lawful income, global usury, and rebranding sins with appealing labels.',
    detailedExplanationAr: [
      'أخبر النبي ﷺ أنه سيأتي على الناس زمان لا يبالي المرء فيه ما أخذ: أمن الحلال أم من الحرام، ويظهر الربا حتى لا يكاد يسلم من غباره إلا من عصمه الله.',
      'كما حذّر ﷺ من استحلال الخمر والمعازف والحرير وتسميتها بغير أسمائها الشرعية لتسهيل قبولها في النفوس وتذويب الحاجز الإيماني.',
    ],
    detailedExplanationEn:
      'Authentic narrations warn of an age when people stop caring whether wealth is lawful or forbidden, and vices are repackaged under socially acceptable names.',
    hadithRef: {
      textAr: 'قال ﷺ: «ليأتين على الناس زمان لا يبالي المرء بما أخذ المال أمن حلال أم من حرام».',
      sourceAr: 'صحيح البخاري (٢٠٨٣)',
      sourceEn: 'Sahih al-Bukhari (2083)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-17', 'kf-waad-07', 'kf-dar-07'],
    keywords: ['الربا', 'أكل الحرام', 'تسمية الخمر بغير اسمها', 'المال'],
  },
  {
    id: 'tl-11-killing-harj',
    era: 'minor-ongoing',
    order: 11,
    titleAr: 'كثرة الهرج (القتل) وذهاب قيمة الدم',
    titleEn: 'Abundance of Killing (Al-Harj)',
    shortDescAr: 'كثرة القتل العشوائي والفتن الدامية حتى لا يدري القاتل فيمَ قَتَل، ولا المقتول فيمَ قُتل.',
    shortDescEn: 'Senseless bloodshed spreading until neither killer nor victim knows why killing occurs.',
    detailedExplanationAr: [
      'أقسم النبي ﷺ بالذي نفسه بيده أنه لن تذهب الدنيا حتى يأتي على الناس يوم لا يدري القاتل فيم قتل، ولا المقتول فيم قُتل.',
      'ولما سأله الصحابة: كيف يكون ذلك؟ قال: «الهرج، القاتل والمقتول في النار»، إشارة إلى حروب العصبية والفتن العمياء والأسلحة المدمرة التي تحصد الأبرياء.',
    ],
    detailedExplanationEn:
      'In Sahih Muslim, the Prophet ﷺ warned of widespread senseless killing (Al-Harj) where ideological blindness and conflicts strip human life of sanctity.',
    hadithRef: {
      textAr: 'قال ﷺ: «والذي نفسي بيده، لا تذهب الدنيا حتى يأتي على الناس يوم لا يدري القاتل فيم قتل، ولا المقتول فيم قُتل».',
      sourceAr: 'صحيح مسلم (٢٩٠٨)',
      sourceEn: 'Sahih Muslim (2908)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-10', 'kf-waad-08', 'kf-ashrat-02'],
    keywords: ['الهرج', 'كثرة القتل', 'الفتن', 'سفك الدماء'],
  },
  {
    id: 'tl-12-time-acceleration',
    era: 'minor-ongoing',
    order: 12,
    titleAr: 'تقارب الزمان وتقارب الأسواق وقلة البركة',
    titleEn: 'Acceleration of Time & Proximity of Markets',
    shortDescAr: 'ذهاب بركة الأوقات حتى تمر السنة كالشهر والشهر كالجمعة، وتقارب المسافات والأسواق العالمية.',
    shortDescEn: 'Time feels shorter with reduced blessing, and distant markets converge through rapid connectivity.',
    detailedExplanationAr: [
      'أخبر النبي ﷺ بتقارب الزمان حتى تكون السنة كالشهر، والشهر كالجمعة، والجمعة كاليوم، واليوم كالساعة، والساعة كضرمة النار.',
      'وفسّر العلماء تقارب الزمان وتقارب الأسواق بنزع البركة من الأوقات مع تسارع وسائل الاتصال والتنقل والتجارة العالمية حتى أصبحت القارات سوقاً واحداً متصلاً.',
    ],
    detailedExplanationEn:
      'Scholars note that this prophecy captures both the loss of spiritual blessing in time and the dramatic compression of global travel and commerce.',
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى يتقارب الزمان، فتكون السنة كالشهر، والشهر كالجمعة، وتكون الجمعة كاليوم».',
      sourceAr: 'سنن الترمذي (٢٣٣٢) ومسند أحمد (١٠٩٤٣)',
      sourceEn: 'Jami at-Tirmidhi (2332) & Musnad Ahmad',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-15', 'kf-waad-08', 'kf-ashrat-02'],
    keywords: ['تقارب الزمان', 'تقارب الأسواق', 'البركة', 'تسارع الوقت'],
  },
  {
    id: 'tl-13-sudden-death',
    era: 'minor-ongoing',
    order: 13,
    titleAr: 'كثرة موت الفجأة وانتشار الزلازل',
    titleEn: 'Increase in Sudden Deaths & Earthquakes',
    shortDescAr: 'ظهور موت الفجأة في الشباب والأصحاء دون مرض سابق، وتزايد الهزات والزلازل في بقاع الأرض.',
    shortDescEn: 'Rising sudden deaths among the seemingly healthy and increased frequency of earthquakes.',
    detailedExplanationAr: [
      'من علامات الساعة الثابتة في الصحيحين والسنن كثرة الزلازل وكثرة موت الفجأة، وهو إنذار عملي بضرورة المبادرة إلى التوبة وعدم الاغترار بالصحة والشباب.',
      'وكان السلف يرون موت الفجأة راحةً للمؤمن المستعدّ بعمله الصالح، وأخذةَ أسفٍ على الغافل المسوّف.',
    ],
    detailedExplanationEn:
      'Authentic narrations mention rising earthquakes and sudden death as urgent reminders against procrastinating repentance.',
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى يُقبض العلم وتكثر الزلازل ويتقارب الزمان وتظهر الفتن».',
      sourceAr: 'صحيح البخاري (١٠٣٦)',
      sourceEn: 'Sahih al-Bukhari (1036)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-16', 'kf-waad-08', 'kf-extra-05'],
    keywords: ['موت الفجأة', 'كثرة الزلازل', 'الاستعداد للموت'],
  },
  {
    id: 'tl-14-severing-ties',
    era: 'minor-ongoing',
    order: 14,
    titleAr: 'عقوق الوالدين وقطيعة الرحم وتفشّي القلم',
    titleEn: 'Disobedience to Parents, Severed Kinship & Spread of Writing',
    shortDescAr: 'فشو الكتابة والمنشورات، وضعف الروابط الأسرية، وجفاء الأولاد لآبائهم وأمهاتهم مع إكرام الغرباء.',
    shortDescEn: 'Proliferation of written media alongside weakening family ties and disrespect toward parents.',
    detailedExplanationAr: [
      'جاء في الأحاديث الصحيحة أن بين يدي الساعة: «تسليم الخاصة، وفشو التجارة، وقطع الأرحام، وشهادة الزور، وكتمان شهادة الحق، وظهور القلم».',
      'كما أشار حديث جبريل في قوله «أن تلد الأمة ربتها» — عند جمهور الشراح — إلى شيوع العقوق حتى تعامل البنت أمها كأنها سيدة عليها.',
    ],
    detailedExplanationEn:
      'Prophetic narrations combine the vast proliferation of writing and commerce with fractured family bonds, false testimony, and greeting only acquaintances.',
    hadithRef: {
      textAr: 'قال ﷺ: «إن بين يدي الساعة تسليم الخاصة، وفشو التجارة... وقطع الأرحام، وشهادة الزور، وكتمان شهادة الحق، وظهور القلم».',
      sourceAr: 'مسند أحمد (٣٨٧٠) والأدب المفرد للبخاري',
      sourceEn: 'Musnad Ahmad (3870) & Al-Adab Al-Mufrad',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-12', 'hs-14', 'kf-waad-06'],
    keywords: ['عقوق الوالدين', 'قطيعة الرحم', 'ظهور القلم', 'شهادة الزور'],
  },
  {
    id: 'tl-15-mosques-boasting',
    era: 'minor-ongoing',
    order: 15,
    titleAr: 'التباهي في زخرفة المساجد مع قلّة عمارتها بالخشوع',
    titleEn: 'Boasting in Decorating Mosques',
    shortDescAr: 'المباهاة ببناء المساجد وزخرفتها خارجياً بينما تضعف عمارتها الحقيقية بالصلاة والذكر والعلم.',
    shortDescEn: 'Competing over architectural ornamentation of mosques while neglecting spiritual devotion.',
    detailedExplanationAr: [
      'أخبر النبي ﷺ أنه لا تقوم الساعة حتى يتباهى الناس في المساجد، فتُزخرف كما زخرفت الأمم قبلنا معابدها.',
      'والمقصود بالذم ليس نظافة المساجد وصيانتها، بل تحويلها إلى ميدان تفاخر بالزينة والمال مع التفريط في إقامة الصلاة والخشوع ورسالة المسجد التربوية.',
    ],
    detailedExplanationEn:
      'While caring for mosques is praiseworthy, the Prophet ﷺ warned against turning mosque construction into competitive ostentation devoid of true devotion.',
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى يتباهى الناس في المساجد».',
      sourceAr: 'سنن أبي داود (٤٤٩) والنسائي (٦٨٩) وابن ماجه (٧٣٩)',
      sourceEn: 'Sunan Abi Dawud (449) & An-Nasa’i (689)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-16', 'kf-waad-08', 'kf-dar-07'],
    keywords: ['التباهي بالمساجد', 'زخرفة المساجد', 'عمارة المساجد'],
  },
  {
    id: 'tl-16-false-claimants',
    era: 'minor-ongoing',
    order: 16,
    titleAr: 'ظهور الدجّالين الكذّابين مدّعي النبوة',
    titleEn: 'Emergence of Nearly Thirty False Claimants to Prophethood',
    shortDescAr: 'خروج قرابة ثلاثين دجّالاً كذّاباً عبر التاريخ يزعم كل منهم أنه نبيّ مرسل، آخرهم المسيح الدجال.',
    shortDescEn: 'Around thirty notorious impostors claiming prophethood across history before the Antichrist.',
    detailedExplanationAr: [
      'أخبر النبي ﷺ أنه يخرج قبل الساعة قريب من ثلاثين دجّالاً كذّاباً، كلهم يزعم أنه رسول الله؛ وقد ظهر أوائلهم في عهد النبي ﷺ والصحابة كمسيلمة الكذاب والأسود العنسي وسجاح، ثم توالى أمثالهم في العصور اللاحقة.',
      'والأصل العقدي القاطع قوله تعالى ﴿مَا كَانَ مُحَمَّدٌ أَبَا أَحَدٍ مِّن رِّجَالِكُمْ وَلَٰكِن رَّسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ﴾، فمن ادعى النبوة بعده فهو كذّاب أشر.',
    ],
    detailedExplanationEn:
      'From Musaylimah in the first century to later impostors, the Prophet ﷺ foretold around thirty major claimants to prophethood as tests of fidelity to the Finality of Prophethood.',
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى يُبعث دجّالون كذّابون قريب من ثلاثين، كلهم يزعم أنه رسول الله».',
      sourceAr: 'صحيح البخاري (٣٦٠٩) وصحيح مسلم (١٥٧)',
      sourceEn: 'Sahih al-Bukhari (3609) & Sahih Muslim (157)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-08', 'kf-waad-05', 'kf-ashrat-01'],
    keywords: ['الدجالون الكذابون', 'مدعو النبوة', 'خاتم النبيين'],
  },

  // ======================== ERA 3: MINOR UPCOMING (4) ========================
  {
    id: 'tl-17-euphrates-gold',
    era: 'minor-upcoming',
    order: 17,
    titleAr: 'انحسار نهر الفرات عن جبل من ذهب',
    titleEn: 'The Euphrates Uncovering a Mountain of Gold',
    shortDescAr: 'يكشف الفرات عن كنز عظيم من الذهب فيقتتل الناس عليه حتى يُقتل من كل مئة تسعة وتسعون، وقد نهى النبي ﷺ عن الأخذ منه.',
    shortDescEn: 'The Euphrates dries to expose a mountain of gold over which armies clash; believers are instructed to stay away.',
    detailedExplanationAr: [
      'في الصحيحين أن النبي ﷺ قال: «يوشك الفرات أن يحسر عن جبل من ذهب، فإذا سمع به الناس ساروا إليه، فيقول من عنده: لئن تركنا الناس يأخذون منه ليذهبن به كله، قال: فيقتتلون عليه، فيُقتل من كل مائة تسعة وتسعون».',
      'وفي رواية البخاري الوصية النبوية الواضحة للنجاة من الفتنة: «فمن حضره فلا يأخذ منه شيئاً»، وبيّن العلماء أنه ذهب حقيقي لم يُكشف بعد كما وصفه الحديث.',
    ],
    detailedExplanationEn:
      'Both Bukhari and Muslim record that the Euphrates will expose a literal mountain of gold triggering devastating bloodshed, and the Prophet ﷺ warned believers not to take anything from it.',
    hadithRef: {
      textAr: 'قال ﷺ: «يوشك الفرات أن يحسر عن كنز من ذهب، فمن حضره فلا يأخذ منه شيئاً».',
      sourceAr: 'صحيح البخاري (٧١١٩) وصحيح مسلم (٢٨٩٤)',
      sourceEn: 'Sahih al-Bukhari (7119) & Sahih Muslim (2894)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-16', 'kf-waad-08', 'kf-ashrat-02'],
    keywords: ['نهر الفرات', 'جبل من ذهب', 'انحسار الفرات', 'فتنة الذهب'],
  },
  {
    id: 'tl-18-arabia-green',
    era: 'minor-upcoming',
    order: 18,
    titleAr: 'عودة أرض العرب مروجاً وأنهاراً',
    titleEn: 'Arabia Returning to Meadows and Rivers',
    shortDescAr: 'تبدّل مناخي عظيم تعود به جزيرة العرب خضراء ذات مروج وأنهار جارية كما كانت في العصور الجيولوجية السحيقة.',
    shortDescEn: 'The Arabian Peninsula returns to lush green meadows and flowing rivers as it once was in ancient geological epochs.',
    detailedExplanationAr: [
      'يجمع الحديث النبوي بين الإعجاز العلمي الجيولوجي والنبوءة المستقبلية في كلمة واحدة: «تعود»؛ أي أنها كانت كذلك قديماً وستعود كذلك قبل قيام الساعة.',
      'وقد أثبتت صور الأقمار الصناعية والبحوث الجيولوجية الحديثة وجود مجاري أنهار قديمة مطمورة تحت رمال الربع الخالي وصحارى الجزيرة العربية.',
    ],
    detailedExplanationEn:
      'The word “returns” in Sahih Muslim remarkably implies both Arabia’s lush prehistoric past—now confirmed by satellite geology—and its future green transformation.',
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى يكثر المال ويفيض... وحتى تعود أرض العرب مروجاً وأنهاراً».',
      sourceAr: 'صحيح مسلم (١٥٧)',
      sourceEn: 'Sahih Muslim (157)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-16', 'kf-waad-08', 'kf-ashrat-02'],
    keywords: ['أرض العرب', 'مروجاً وأنهاراً', 'جزيرة العرب', 'المناخ'],
  },
  {
    id: 'tl-19-great-malhama',
    era: 'minor-upcoming',
    order: 19,
    titleAr: 'الملحمة الكبرى وفتح القسطنطينية بالتكبير والتهليل',
    titleEn: 'The Great Battle (Al-Malhama) & Opening of Constantinople by Takbir',
    shortDescAr: 'وقعة عظيمة في الشام تسبق خروج الدجال مباشرة، ويعقبها فتح القسطنطينية بلا قتال بل بالتكبير والتهليل.',
    shortDescEn: 'A pivotal conflict in Greater Syria followed by the bloodless opening of Constantinople just before the Dajjal emerges.',
    detailedExplanationAr: [
      'روى الإمام مسلم أن النبي ﷺ أخبر بملحمة كبرى تقع في بلاد الشام (الأعماق أو دابق)، يثبت فيها خيار المؤمنين، ثم يسيرون نحو القسطنطينية فيفتحونها بالتسبيح والتكبير والتهليل دون قتال.',
      'وبينما هم يقتسمون الغنائم يصيح الشيطان أن الدجال قد خرج في أهليهم، فتبدأ بذلك سلسلة العلامات الكبرى العشر.',
    ],
    detailedExplanationEn:
      'Sahih Muslim narrates that this opening occurs purely through Takbir and Tahlil—distinct from the historical conquest of 1453—immediately heralding the emergence of the Dajjal.',
    hadithRef: {
      textAr: 'قال ﷺ: «سمعتم بمدينة جانب منها في البر وجانب منها في البحر؟... لا تقوم الساعة حتى يغزوها سبعون ألفاً من بني إسحاق... فيقولون لا إله إلا الله والله أكبر فيسقط أحد جانبيها».',
      sourceAr: 'صحيح مسلم (٢٩٢٠)',
      sourceEn: 'Sahih Muslim (2920)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-19', 'kf-waad-09', 'kf-dar-08'],
    keywords: ['الملحمة الكبرى', 'القسطنطينية', 'دابق', 'التكبير'],
  },
  {
    id: 'tl-20-mahdi',
    era: 'minor-upcoming',
    order: 20,
    titleAr: 'ظهور الإمام المهدي (محمد بن عبد الله)',
    titleEn: 'Emergence of Imam Al-Mahdi',
    shortDescAr: 'رجل صالح من آل بيت النبي ﷺ يواطئ اسمه اسمه، يصلحه الله في ليلة، ويملأ الأرض قسطاً وعدلاً، وينزل عيسى عليه السلام في زمنه.',
    shortDescEn: 'A righteous leader from the Prophet’s lineage who restores justice just prior to the descent of Jesus (AS).',
    detailedExplanationAr: [
      'يُعد ظهور المهدي الحلقة الفاصلة بين العلامات الصغرى والعلامات الكبرى؛ اسمه محمد بن عبد الله من ولد فاطمة رضي الله عنها، يبايعه المسلمون عند الكعبة دون أن يطلب الملك لنفسه.',
      'يملك سبع سنين يملأ فيها الأرض عدلاً بعد أن مُلئت جوراً، وفي عهده يخرج المسيح الدجال ثم ينزل عيسى بن مريم عليه السلام فيصلي خلف المهدي تكريماً لهذه الأمة.',
    ],
    detailedExplanationEn:
      'Al-Mahdi is the bridge between the Minor and Major Signs: an upright leader from the household of the Prophet ﷺ who rules with justice for seven years, during which the Dajjal emerges and Jesus (AS) descends.',
    hadithRef: {
      textAr: 'قال ﷺ: «المهدي من عترتي، من ولد فاطمة... يملأ الأرض قسطاً وعدلاً كما مُلئت ظلماً وجوراً، يملك سبع سنين».',
      sourceAr: 'سنن أبي داود (٤٢٨٤–٤٢٨٥) وسنن الترمذي (٢٢٣٠)',
      sourceEn: 'Sunan Abi Dawud (4284-4285) & Jami at-Tirmidhi (2230)',
      gradeAr: 'صحيح بمجموع طرقه',
    },
    relatedEpisodeIds: ['hs-19', 'kf-waad-09', 'kf-dar-08'],
    keywords: ['المهدي', 'آل البيت', 'العدل', 'صلاة الفجر', 'عيسى بن مريم'],
  },

  // ======================== ERA 4: THE TEN MAJOR SIGNS (10) ========================
  {
    id: 'tl-21-dajjal',
    era: 'major-ten',
    order: 21,
    titleAr: '١. خروج المسيح الدجال (أعظم فتنة منذ خلق آدم)',
    titleEn: '1. Emergence of Al-Masih Al-Dajjal (The Antichrist)',
    shortDescAr: 'رجل من بني آدم أعور العين اليمنى مكتوب بين عينيه «ك ف ر»، يمكث ٤٠ يوماً يفتن الناس بالخوارق ولا يدخل مكة ولا المدينة.',
    shortDescEn: 'The greatest trial since Adam: a one-eyed human impostor who tests mankind for 40 days, barred from Makkah and Madinah.',
    detailedExplanationAr: [
      'حذّر منه كل نبي بُعث إلى قومه، وزادنا النبي ﷺ بياناً لأوصافه الدقيقة: أعور العين اليمنى كأنها عنبة طافية، مكتوب بين عينيه «ك ف ر» يقرؤها كل مؤمن كاتب وغير كاتب.',
      'يمكث في الأرض أربعين يوماً (يوم كسنة، ويوم كشهر، ويوم كجمعة، وسائر أيامه كأيامنا)، والوقاية منه بحفظ فواتح سورة الكهف، والاستعاذة بالله من فتنته في كل صلاة، والبعد عن لقائه.',
    ],
    detailedExplanationEn:
      'Every prophet warned against Al-Dajjal. Believers are protected through reciting the opening ten verses of Surah Al-Kahf, seeking refuge in prayer, and fleeing his deceptive spectacles.',
    hadithRef: {
      textAr: 'قال ﷺ: «ما بين خلق آدم إلى قيام الساعة خلق أكبر من الدجال» وفي مسلم: «من حفظ عشر آيات من أول سورة الكهف عُصم من الدجال».',
      sourceAr: 'صحيح مسلم (٢٩٤٦، ٨٠٩)',
      sourceEn: 'Sahih Muslim (2946, 809)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-19', 'kf-waad-09', 'kf-ashrat-03'],
    keywords: ['المسيح الدجال', 'سورة الكهف', 'أعظم فتنة', 'العلامات الكبرى'],
  },
  {
    id: 'tl-22-isa-descent',
    era: 'major-ten',
    order: 22,
    titleAr: '٢. نزول عيسى بن مريم عليه السلام وقتله الدجال',
    titleEn: '2. Descent of Prophet Jesus (Isa) Son of Mary (AS)',
    shortDescAr: 'ينزل عند المنارة البيضاء شرقي دمشق واضعاً كفيه على أجنحة ملكين، فيقتل الدجال بباب لدّ ويحكم بشريعة الإسلام.',
    shortDescEn: 'Descends at the White Minaret east of Damascus, slays the Dajjal at Bab Ludd, and ushers in an era of peace.',
    detailedExplanationAr: [
      'ينزل نبي الله عيسى عليه السلام حياً كما رُفع إلى السماء، عند المنارة البيضاء شرقي دمشق وقت صلاة الفجر، فيصلي خلف المهدي اتباعاً لشريعة محمد ﷺ.',
      'ثم يطلب الدجال حتى يدركه بباب لُدّ في فلسطين فيقتله بحربته، ويكسر الصليب ويقتل الخنزير ويضع الجزية، ويعمّ الأمن والبركة والرخاء في الأرض.',
    ],
    detailedExplanationEn:
      'Confirmed by Quran (4:159, 43:61) and mutawatir Hadith, Jesus (AS) descends east of Damascus, slays the Dajjal at Ludd in Palestine, and establishes universal peace and abundance.',
    quranRef: {
      surahNumber: 43,
      ayahNumber: 61,
      surahNameAr: 'الزخرف',
      surahNameEn: 'Az-Zukhruf',
      ayahTextAr: 'وَإِنَّهُ لَعِلْمٌ لِّلسَّاعَةِ فَلَا تَمْتَرُنَّ بِهَا وَاتَّبِعُونِ ۚ هَٰذَا صِرَاطٌ مُّسْتَقِيمٌ',
    },
    hadithRef: {
      textAr: 'قال ﷺ: «والذي نفسي بيده ليوشكن أن ينزل فيكم ابن مريم حكماً عدلاً، فيكسر الصليب، ويقتل الخنزير، ويضع الجزية».',
      sourceAr: 'صحيح البخاري (٢٢٢٢) وصحيح مسلم (١٥٥)',
      sourceEn: 'Sahih al-Bukhari (2222) & Sahih Muslim (155)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-20', 'kf-waad-10', 'kf-ashrat-04'],
    keywords: ['نزول عيسى', 'المنارة البيضاء', 'باب لد', 'قتل الدجال'],
  },
  {
    id: 'tl-23-yajuj-majuj',
    era: 'major-ten',
    order: 23,
    titleAr: '٣. خروج يأجوج ومأجوج وهلاكهم بدعاء عيسى عليه السلام',
    titleEn: '3. Emergence of Gog & Magog (Yajuj & Majuj)',
    shortDescAr: 'أمّتان بشريتان كثيفا العدد يُفتح سدهما الذي بناه ذو القرنين، فيعيثون فساداً حتى يهلكهم الله بدعاء عيسى والمؤمنين.',
    shortDescEn: 'Two vast human nations break through Dhul-Qarnayn’s barrier until Allah destroys them in response to Jesus’s supplication.',
    detailedExplanationAr: [
      'بعد قتل الدجال يوحي الله إلى عيسى عليه السلام: «إني قد أخرجت عباداً لي لا يدان لأحد بقتالهم، فحرّز عبادي إلى الطور»، فيخرج يأجوج ومأجوج من كل حدب ينسلون.',
      'يشرب أوائلهم بحيرة طبرية حتى يقول آخرهم لقد كان بهذه مرة ماء، ثم يتضرع عيسى عليه السلام وأصحابه إلى الله فيرسل الله عليهم النغف في رقابهم فيصبحون فرسى كموت نفس واحدة.',
    ],
    detailedExplanationEn:
      'Described in Surah Al-Kahf and Surah Al-Anbiya, Gog and Magog overwhelm the earth until Allah answers the prayer of Jesus (AS) and destroys them in a single night.',
    quranRef: {
      surahNumber: 21,
      ayahNumber: 96,
      surahNameAr: 'الأنبياء',
      surahNameEn: 'Al-Anbiya',
      ayahTextAr: 'حَتَّىٰ إِذَا فُتِحَتْ يَأْجُوجُ وَمَأْجُوجُ وَهُم مِّن كُلِّ حَدَبٍ يَنسِلُونَ',
    },
    hadithRef: {
      textAr: 'قال ﷺ: «فيبعث الله يأجوج ومأجوج وهم من كل حدب ينسلون، فيمر أوائلهم على بحيرة طبرية فيشربون ما فيها... فيرغب نبي الله عيسى وأصحابه إلى الله فيرسل الله عليهم النغف في رقابهم».',
      sourceAr: 'صحيح مسلم (٢٩٣٧)',
      sourceEn: 'Sahih Muslim (2937)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['sh-06-yajuj-sadd', 'sh-07-fath-yajuj-tay-sama', 'hs-21', 'kf-ashrat-05'],
    keywords: ['يأجوج ومأجوج', 'ذو القرنين', 'بحيرة طبرية', 'جبل الطور', 'النغف'],
  },
  {
    id: 'tl-24-khusuf-east',
    era: 'major-ten',
    order: 24,
    titleAr: '٤. الخسف العظيم بالمشرق',
    titleEn: '4. The Great Landslide in the East',
    shortDescAr: 'خسف أرضي هائل وغير مسبوق يبتلع مساحات عظيمة في المشرق، وهو أول الخسوف الثلاثة الكبرى.',
    shortDescEn: 'The first of three unprecedented continental landslides striking the East.',
    detailedExplanationAr: [
      'أخبر النبي ﷺ في حديث حذيفة بن أسيد الغفاري رضي الله عنه بثلاثة خسوف كبرى متميزة عن الزلازل المعتادة: خسف بالمشرق، وخسف بالمغرب، وخسف بجزيرة العرب.',
      'وهذه الخسوف آيات تخويف كبرى للناس حين يكثر الفساد والعناد في آخر الزمان.',
    ],
    detailedExplanationEn:
      'Listed explicitly in Sahih Muslim’s narration of Hudhayfah ibn Asid as the first of three extraordinary geological sinkings.',
    hadithRef: {
      textAr: 'قال ﷺ: «إنها لن تقوم حتى ترون قبلها عشر آيات... وثلاثة خسوف: خسف بالمشرق، وخسف بالمغرب، وخسف بجزيرة العرب».',
      sourceAr: 'صحيح مسلم (٢٩٠١)',
      sourceEn: 'Sahih Muslim (2901)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-22', 'kf-waad-11', 'kf-dar-08'],
    keywords: ['الخسوف الثلاثة', 'خسف بالمشرق', 'حديث حذيفة بن أسيد'],
  },
  {
    id: 'tl-25-khusuf-west',
    era: 'major-ten',
    order: 25,
    titleAr: '٥. الخسف العظيم بالمغرب',
    titleEn: '5. The Great Landslide in the West',
    shortDescAr: 'ثاني الخسوف الثلاثة الكبرى يقع في بلاد المغرب، فتغور الأرض بما عليها في آية كونية مروّعة.',
    shortDescEn: 'The second massive continental landslide occurring in the West.',
    detailedExplanationAr: [
      'يقع الخسف الثاني في جهة المغرب على نطاق واسع لم تعهد البشرية مثله، مؤكداً أن الأرض التي اطمأن إليها أهل الغفلة بيد الله وحده.',
      'وقد أمرنا القرآن بالاعتبار بهذه القدرة الإلهية: ﴿أَأَمِنتُم مَّن فِي السَّمَاءِ أَن يَخْسِفَ بِكُمُ الْأَرْضَ فَإِذَا هِيَ تَمُورُ﴾.',
    ],
    detailedExplanationEn:
      'A colossal earth-swallowing event in the West reminding humanity that the earth rests entirely under Divine command.',
    quranRef: {
      surahNumber: 67,
      ayahNumber: 16,
      surahNameAr: 'الملك',
      surahNameEn: 'Al-Mulk',
      ayahTextAr: 'أَأَمِنتُم مَّن فِي السَّمَاءِ أَن يَخْسِفَ بِكُمُ الْأَرْضَ فَإِذَا هِيَ تَمُورُ',
    },
    hadithRef: {
      textAr: '«وثلاثة خسوف: خسف بالمشرق، وخسف بالمغرب، وخسف بجزيرة العرب».',
      sourceAr: 'صحيح مسلم (٢٩٠١)',
      sourceEn: 'Sahih Muslim (2901)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['hs-22', 'kf-waad-11', 'kf-dar-08'],
    keywords: ['خسف بالمغرب', 'الخسوف الثلاثة', 'العلامات الكبرى'],
  },
  {
    id: 'tl-26-khusuf-arabia',
    era: 'major-ten',
    order: 26,
    titleAr: '٦. الخسف العظيم بجزيرة العرب',
    titleEn: '6. The Great Landslide in the Arabian Peninsula',
    shortDescAr: 'ثالث الخسوف الثلاثة الكبرى في جزيرة العرب، ويربط كثير من العلماء منه خسف البيداء بالجيش الغازي للكعبة.',
    shortDescEn: 'The third great landslide occurring within the Arabian Peninsula.',
    detailedExplanationAr: [
      'ثالث الخسوف الكبرى يقع في جزيرة العرب، وقد جاء في الصحيحين أيضاً خبر الجيش الذي يقصد البيت الحرام فيُخسف بأوله وآخره بالبيداء بين مكة والمدينة.',
      'وفي هذا الخسف عبرة عظيمة بأن من استعصى على أمر الله وقصد الإفساد في حرمه أهلكه الله بآية من عنده.',
    ],
    detailedExplanationEn:
      'The third great geological sinking occurs in the Arabian Peninsula, echoing authentic narrations regarding the army swallowed at Al-Bayda.',
    hadithRef: {
      textAr: '«يغزو جيش الكعبة، فإذا كانوا ببيداء من الأرض يُخسف بأولهم وآخرهم».',
      sourceAr: 'صحيح البخاري (٢١١٨) وصحيح مسلم (٢٨٨٤)',
      sourceEn: 'Sahih al-Bukhari (2118) & Sahih Muslim (2884)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['hs-22', 'kf-waad-11', 'kf-dar-08'],
    keywords: ['خسف بجزيرة العرب', 'البيداء', 'الخسوف الثلاثة'],
  },
  {
    id: 'tl-27-dukhan',
    era: 'major-ten',
    order: 27,
    titleAr: '٧. آية الدخان المبين',
    titleEn: '7. The Clear Cosmic Smoke (Al-Dukhan)',
    shortDescAr: 'دخان حقيقي يعمّ السماء ويغشى الناس جميعاً؛ يصيب المؤمن كهيئة الزكام ويشتد كربه على الكافر والمنافق.',
    shortDescEn: 'A literal vast smoke enveloping the sky—mild like a cold on believers, severe upon disbelievers.',
    detailedExplanationAr: [
      'أمر الله نبيه ﷺ بانتظار هذا اليوم العظيم في سورة الدخان: ﴿فَارْتَقِبْ يَوْمَ تَأْتِي السَّمَاءُ بِدُخَانٍ مُّبِينٍ ۝ يَغْشَى النَّاسَ هَٰذَا عَذَابٌ أَلِيمٌ﴾.',
      'والراجح عند كثير من الصحابة والعلماء — كعلي وابن عباس وحذيفة — أن الدخان آية حقيقية لم تقع بعد، بدليل ذكره في حديث حذيفة بن أسيد ضمن العلامات العشر الكبرى قبل قيام الساعة.',
    ],
    detailedExplanationEn:
      'Explicitly mentioned in Surah Al-Dukhan (44:10-11) and counted among the Ten Major Signs in Sahih Muslim, this cosmic smoke covers the skies before the final collapse.',
    quranRef: {
      surahNumber: 44,
      ayahNumber: 10,
      surahNameAr: 'الدخان',
      surahNameEn: 'Ad-Dukhan',
      ayahTextAr: 'فَارْتَقِبْ يَوْمَ تَأْتِي السَّمَاءُ بِدُخَانٍ مُّبِينٍ ۝ يَغْشَى النَّاسَ ۖ هَٰذَا عَذَابٌ أَلِيمٌ',
    },
    hadithRef: {
      textAr: 'قال ﷺ: «بادروا بالأعمال ستاً: طلوع الشمس من مغربها، أو الدخان، أو الدجال، أو الدابة، أو خاصة أحدكم، أو أمر العامة».',
      sourceAr: 'صحيح مسلم (٢٩٤٧)',
      sourceEn: 'Sahih Muslim (2947)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['sh-08-ad-dukhan', 'hs-22', 'kf-ashrat-06'],
    keywords: ['الدخان', 'سورة الدخان', 'العلامات الكبرى'],
  },
  {
    id: 'tl-28-sun-west',
    era: 'major-ten',
    order: 28,
    titleAr: '٨. طلوع الشمس من مغربها وإغلاق باب التوبة',
    titleEn: '8. Rising of the Sun from the West',
    shortDescAr: 'انقلاب النظام الكوني المألوف فتطلع الشمس من المغرب؛ وعندئذ يُغلق باب التوبة ولا ينفع نفساً إيمانها لم تكن آمنت من قبل.',
    shortDescEn: 'The solar order reverses as the sun rises from the west—permanently closing the door of repentance.',
    detailedExplanationAr: [
      'أول الآيات الكونية الكبرى المؤذنة بتغير نظام العالم العلوي: تطلع الشمس من مغربها، فيؤمن الناس جميعاً حين يرونها، ولكن الإيمان حينئذ يكون إيمان اضطرار لا اختبار.',
      'قال تعالى ﴿يَوْمَ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِن قَبْلُ أَوْ كَسَبَتْ فِي إِيمَانِهَا خَيْرًا﴾، فباب التوبة مفتوح ما لم تطلع الشمس من مغربها.',
    ],
    detailedExplanationEn:
      'Recorded in Surah Al-An’am (6:158) and both Sahih collections, once the sun rises from the west, faith becomes forced sight rather than unseen conviction, sealing the door of repentance.',
    quranRef: {
      surahNumber: 6,
      ayahNumber: 158,
      surahNameAr: 'الأنعام',
      surahNameEn: 'Al-An’am',
      ayahTextAr: 'يَوْمَ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِن قَبْلُ',
    },
    hadithRef: {
      textAr: 'قال ﷺ: «لا تقوم الساعة حتى تطلع الشمس من مغربها، فإذا طلعت فرآها الناس آمنوا أجمعون، فذلك حين لا ينفع نفساً إيمانها لم تكن آمنت من قبل».',
      sourceAr: 'صحيح البخاري (٤٦٣٥) وصحيح مسلم (١٥٧)',
      sourceEn: 'Sahih al-Bukhari (4635) & Sahih Muslim (157)',
      gradeAr: 'متفق عليه',
    },
    relatedEpisodeIds: ['sh-14-at-takwir', 'hs-22', 'kf-waad-11'],
    keywords: ['طلوع الشمس من مغربها', 'إغلاق باب التوبة', 'الأنعام ١٥٨'],
  },
  {
    id: 'tl-29-beast',
    era: 'major-ten',
    order: 29,
    titleAr: '٩. خروج الدابة التي تكلّم الناس وتسم المؤمن والكافر',
    titleEn: '9. Emergence of the Beast from the Earth (Al-Dabbah)',
    shortDescAr: 'دابة عظيمة يُخرجها الله من الأرض فتكلّم الناس بلسان فصيح وتسم وجوههم علامةً فارقة بين المؤمن والكافر.',
    shortDescEn: 'A miraculous creature brought forth from the earth that speaks to humanity and distinguishes believer from disbeliever.',
    detailedExplanationAr: [
      'قال تعالى ﴿وَإِذَا وَقَعَ الْقَوْلُ عَلَيْهِمْ أَخْرَجْنَا لَهُمْ دَابَّةً مِّنَ الْأَرْضِ تُكَلِّمُهُمْ أَنَّ النَّاسَ كَانُوا بِآيَاتِنَا لَا يُوقِنُونَ﴾.',
      'تخرج الدابة متقاربة جداً مع طلوع الشمس من مغربها (قال ﷺ: «أيتهما كانت قبل صاحبتها فالأخرى على إثرها قريباً»)، فتميّز بين أهل الإيمان وأهل الكفر بعد انقطاع زمن التوبة.',
    ],
    detailedExplanationEn:
      'Stated clearly in Surah An-Naml (27:82), the Beast appears in immediate succession to the sun rising from the west, speaking directly to humanity.',
    quranRef: {
      surahNumber: 27,
      ayahNumber: 82,
      surahNameAr: 'النمل',
      surahNameEn: 'An-Naml',
      ayahTextAr: 'وَإِذَا وَقَعَ الْقَوْلُ عَلَيْهِمْ أَخْرَجْنَا لَهُمْ دَابَّةً مِّنَ الْأَرْضِ تُكَلِّمُهُمْ أَنَّ النَّاسَ كَانُوا بِآيَاتِنَا لَا يُوقِنُونَ',
    },
    hadithRef: {
      textAr: 'قال ﷺ: «إن أول الآيات خروجاً طلوع الشمس من مغربها، وخروج الدابة على الناس ضحى، وأيتهما ما كانت قبل صاحبتها فالأخرى على إثرها قريباً».',
      sourceAr: 'صحيح مسلم (٢٩٤١)',
      sourceEn: 'Sahih Muslim (2941)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['sh-09-dabbah', 'hs-22', 'kf-waad-11'],
    keywords: ['خروج الدابة', 'سورة النمل', 'تسم المؤمن والكافر'],
  },
  {
    id: 'tl-30-yemen-fire',
    era: 'major-ten',
    order: 30,
    titleAr: '١٠. النار التي تخرج من اليمن وتطرد الناس إلى محشرهم',
    titleEn: '10. The Fire Emerging from Yemen Driving People to the Gathering',
    shortDescAr: 'آخر العلامات الكبرى العشر: نار عظيمة تخرج من قعر عدن تسوق الناس إلى أرض المحشر بالشام، وبعدها تقوم الساعة على شرار الخلق.',
    shortDescEn: 'The final of the Ten Major Signs: a fire arising from Aden driving humanity toward the land of gathering before the Trumpet blows.',
    detailedExplanationAr: [
      'ختم النبي ﷺ العلامات العشر في صحيح مسلم بقوله: «وآخر ذلك نار تخرج من اليمن تطرد الناس إلى محشرهم»، وفي رواية «تخرج من قعر عدن ترحّل الناس».',
      'وتسبق قيام الساعة ريح طيبة يرسلها الله فتقبض روح كل مؤمن في قلبه مثقال ذرة من إيمان، فلا تبقى إلا شرار الخلق فعليهم تقوم الساعة عند النفخ في الصور.',
    ],
    detailedExplanationEn:
      'Before the Trumpet is blown, a gentle breeze takes the souls of all believers, and the final fire from Aden drives the remaining inhabitants toward the gathering land.',
    hadithRef: {
      textAr: 'قال ﷺ: «وآخر ذلك نار تخرج من اليمن تطرد الناس إلى محشرهم».',
      sourceAr: 'صحيح مسلم (٢٩٠١)',
      sourceEn: 'Sahih Muslim (2901)',
      gradeAr: 'صحيح',
    },
    relatedEpisodeIds: ['sh-12-nafkh-al-sur', 'hs-22', 'kf-waad-23'],
    keywords: ['نار اليمن', 'قعر عدن', 'أرض المحشر', 'آخر العلامات الكبرى'],
  },
];
