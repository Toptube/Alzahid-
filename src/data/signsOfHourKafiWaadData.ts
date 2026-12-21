import type { SignsEpisode, SignsHadithRef, SignsQuranRef, SignsStageTag } from './signsOfHourTypes';

const WAAD_PRIMARY = 'https://archive.org/download/Al_Waad_Al_Haq-Up-By-MusleM';
const WAAD_MIRROR = 'https://archive.org/download/Dr_Omar-Abdulkafy_Al_Waad_Hak_uP_bY_mUSLEm';

const SERIES_WAAD = {
  id: 'waad',
  labelAr: 'سلسلة الوعد الحق (٤٠ حلقة)',
  labelEn: 'Al-Waad Al-Haq Series (40 Episodes)',
};

interface WaadSeed {
  num: number;
  mirrorFile?: string;
  durationSec: number;
  durationLabel: string;
  stage: SignsStageTag;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  paragraphsAr: string[];
  keyPointsAr: string[];
  summaryEn: string;
  quranRefs: SignsQuranRef[];
  hadiths: SignsHadithRef[];
  keywords: string[];
}

const Q = {
  alAnbiya97: {
    surahNumber: 21,
    ayahNumber: 97,
    surahNameAr: 'الأنبياء',
    surahNameEn: 'Al-Anbiya',
    ayahTextAr: 'وَاقْتَرَبَ الْوَعْدُ الْحَقُّ فَإِذَا هِيَ شَاخِصَةٌ أَبْصَارُ الَّذِينَ كَفَرُوا',
  },
  qaf19: {
    surahNumber: 50,
    ayahNumber: 19,
    surahNameAr: 'ق',
    surahNameEn: 'Qaf',
    ayahTextAr: 'وَجَاءَتْ سَكْرَةُ الْمَوْتِ بِالْحَقِّ ۖ ذَٰلِكَ مَا كُنتَ مِنْهُ تَحِيدُ',
  },
  baqarah180: {
    surahNumber: 2,
    ayahNumber: 180,
    surahNameAr: 'البقرة',
    surahNameEn: 'Al-Baqarah',
    ayahTextAr: 'كُتِبَ عَلَيْكُمْ إِذَا حَضَرَ أَحَدَكُمُ الْمَوْتُ إِن تَرَكَ خَيْرًا الْوَصِيَّةُ',
  },
  muhammad18: {
    surahNumber: 47,
    ayahNumber: 18,
    surahNameAr: 'محمد',
    surahNameEn: 'Muhammad',
    ayahTextAr: 'فَهَلْ يَنظُرُونَ إِلَّا السَّاعَةَ أَن تَأْتِيَهُم بَغْتَةً ۖ فَقَدْ جَاءَ أَشْرَاطُهَا',
  },
  anam158: {
    surahNumber: 6,
    ayahNumber: 158,
    surahNameAr: 'الأنعام',
    surahNameEn: 'Al-An’am',
    ayahTextAr: 'يَوْمَ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِن قَبْلُ',
  },
  zumar30: {
    surahNumber: 39,
    ayahNumber: 30,
    surahNameAr: 'الزمر',
    surahNameEn: 'Az-Zumar',
    ayahTextAr: 'إِنَّكَ مَيِّتٌ وَإِنَّهُم مَّيِّتُونَ',
  },
  ibrahim27: {
    surahNumber: 14,
    ayahNumber: 27,
    surahNameAr: 'إبراهيم',
    surahNameEn: 'Ibrahim',
    ayahTextAr: 'يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ',
  },
  ghafir46: {
    surahNumber: 40,
    ayahNumber: 46,
    surahNameAr: 'غافر',
    surahNameEn: 'Ghafir',
    ayahTextAr: 'النَّارُ يُعْرَضُونَ عَلَيْهَا غُدُوًّا وَعَشِيًّا',
  },
  imran102: {
    surahNumber: 3,
    ayahNumber: 102,
    surahNameAr: 'آل عمران',
    surahNameEn: 'Aal-E-Imran',
    ayahTextAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ',
  },
  hajj1: {
    surahNumber: 22,
    ayahNumber: 1,
    surahNameAr: 'الحج',
    surahNameEn: 'Al-Hajj',
    ayahTextAr: 'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ ۚ إِنَّ زَلْزَلَةَ السَّاعَةِ شَيْءٌ عَظِيمٌ',
  },
  kahf47: {
    surahNumber: 18,
    ayahNumber: 47,
    surahNameAr: 'الكهف',
    surahNameEn: 'Al-Kahf',
    ayahTextAr: 'وَيَوْمَ نُسَيِّرُ الْجِبَالَ وَتَرَى الْأَرْضَ بَارِزَةً وَحَشَرْنَاهُمْ فَلَمْ نُغَادِرْ مِنْهُمْ أَحَدًا',
  },
  maryam71: {
    surahNumber: 19,
    ayahNumber: 71,
    surahNameAr: 'مريم',
    surahNameEn: 'Maryam',
    ayahTextAr: 'وَإِن مِّنكُمْ إِلَّا وَارِدُهَا ۚ كَانَ عَلَىٰ رَبِّكَ حَتْمًا مَّقْضِيًّا',
  },
  baqarah255: {
    surahNumber: 2,
    ayahNumber: 255,
    surahNameAr: 'البقرة',
    surahNameEn: 'Al-Baqarah',
    ayahTextAr: 'مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ',
  },
  tahrim6: {
    surahNumber: 66,
    ayahNumber: 6,
    surahNameAr: 'التحريم',
    surahNameEn: 'At-Tahrim',
    ayahTextAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ',
  },
  nisa56: {
    surahNumber: 4,
    ayahNumber: 56,
    surahNameAr: 'النساء',
    surahNameEn: 'An-Nisa',
    ayahTextAr: 'كُلَّمَا نَضِجَتْ جُلُودُهُم بَدَّلْنَاهُمْ جُلُودًا غَيْرَهَا لِيَذُوقُوا الْعَذَابَ',
  },
  zumar73: {
    surahNumber: 39,
    ayahNumber: 73,
    surahNameAr: 'الزمر',
    surahNameEn: 'Az-Zumar',
    ayahTextAr: 'وَسِيقَ الَّذِينَ اتَّقَوْا رَبَّهُمْ إِلَى الْجَنَّةِ زُمَرًا ۖ حَتَّىٰ إِذَا جَاءُوهَا وَفُتِحَتْ أَبْوَابُهَا',
  },
  furqan63: {
    surahNumber: 25,
    ayahNumber: 63,
    surahNameAr: 'الفرقان',
    surahNameEn: 'Al-Furqan',
    ayahTextAr: 'وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا',
  },
  qiyamah22: {
    surahNumber: 75,
    ayahNumber: 22,
    surahNameAr: 'القيامة',
    surahNameEn: 'Al-Qiyamah',
    ayahTextAr: 'وُجُوهٌ يَوْمَئِذٍ نَّاضِرَةٌ ۝ إِلَىٰ رَبِّهَا نَاظِرَةٌ',
  },
};

const WAAD_SEEDS: WaadSeed[] = [
  {
    num: 1,
    mirrorFile: '001.mp3',
    durationSec: 3214,
    durationLabel: '53:34',
    stage: 'introduction',
    titleAr: 'الوعد الحق — المقدمة: لماذا ندرس رحلة الآخرة؟',
    titleEn: 'Al-Waad Al-Haq (1): Introduction — Why Study the Journey of the Hereafter?',
    subtitleAr: 'مدخل السلسلة: حقيقة الدنيا كدار ممر، وأثر تذكّر الوعد الحق في يقظة القلب وإصلاح العمل.',
    subtitleEn: 'Opening the 40-episode series: this life as a bridge and how remembrance of the Hereafter purifies action.',
    paragraphsAr: [
      'يفتتح الدكتور عمر عبد الكافي سلسلة «الوعد الحق» ببيان أن الإيمان باليوم الآخر ليس فكرة نظرية مؤجلة، بل هو الميزان الذي تستقيم به حياة الإنسان في بيته وعمله ومعاملاته اليومية.',
      'يستعرض الشيخ خريطة الرحلة التي ستسير عليها الحلقات الأربعون: من مرض الموت والوصية وعلامات الساعة الصغرى والكبرى، مروراً بوفاة النبي ﷺ وأول منازل الآخرة في القبر، ثم الحشر والصراط والحوض والشفاعة، وانتهاءً بوصف النار ومفاتيح الجنة ورؤية الله تعالى.',
      'ويركز على قاعدة تربوية متكررة في السلسلة: من أصلح ما بينه وبين الله كفاه الله ما بينه وبين الناس، ومن تذكّر لقاء الله هانت عليه هموم الدنيا وزينتها الزائلة.',
    ],
    keyPointsAr: [
      'الدنيا مزرعة الآخرة، والغفلة عن المآل أصل كل انحراف سلوكي.',
      'ذكر الموت والآخرة يورث العبد همة في البناء والإحسان لا الكسل.',
      'الاستعداد للوعد الحق يبدأ بالتوبة الصادقة وردّ الحقوق قبل فوات الأوان.',
    ],
    summaryEn:
      'Dr. Omar Abdel-Kafy opens Al-Waad Al-Haq by mapping the soul’s journey from death and the Signs of the Hour through the Grave, Judgment, Paradise, and meeting Allah.',
    quranRefs: [Q.alAnbiya97],
    hadiths: [
      {
        textAr: 'قال ﷺ: «الكيس من دان نفسه وعمل لما بعد الموت، والعاجز من أتبع نفسه هواها وتمنى على الله الأماني».',
        sourceAr: 'سنن الترمذي (٢٤٥٩)',
        sourceEn: 'Jami at-Tirmidhi (2459)',
        gradeAr: 'حسن',
      },
    ],
    keywords: ['الوعد الحق', 'المقدمة', 'عمر عبد الكافي', 'الآخرة'],
  },
  {
    num: 2,
    mirrorFile: '002.mp3',
    durationSec: 3297,
    durationLabel: '54:57',
    stage: 'death-barzakh',
    titleAr: 'مرض الموت وأحكامه وآداب المحتضر',
    titleEn: 'Al-Waad Al-Haq (2): Terminal Illness & Etiquette at the Time of Death',
    subtitleAr: 'كيف يستقبل المؤمن مرض الموت بحسن الظن بالله، وما واجب الأهل نحو المحتضر وتلقينه الشهادة؟',
    subtitleEn: 'Meeting terminal illness with good expectation of Allah, gentleness, and prompting the Shahadah.',
    paragraphsAr: [
      'يتناول الدكتور عمر عبد الكافي في هذه الحلقة المحطة الأولى من الرحلة الفعلية للعبد: «مرض الموت»، موضحاً كيف يكون المرض في حق المؤمن كفارة للذنوب ورفعةً للدرجات وتنبيهاً رحيماً لتصفية الحساب مع الله والناس.',
      'يفصّل الشيخ الآداب النبوية الواجبة على الأهل عند حضور الأجل: إحسان الظن بالله، وتلقين المحتضر «لا إله إلا الله» برفق دون إلحاح يضجّره، وحفظ اللسان عن القول السيئ لأن الملائكة تؤمّن على ما يُقال عند المريض.',
      'كما يحذّر من أخطاء شائعة تقع في ساعات الاحتضار، كالنياحة أو الانشغال بالميراث قبل خروج الروح، مبيناً أن أعظم هدية للمحتضر هي السكينة والدعاء الصادق له بالثبات.',
    ],
    keyPointsAr: [
      'لا يموتنّ أحدكم إلا وهو يُحسن الظن بالله عز وجل.',
      'التلقين يكون برفق وهدوء حتى تكون «لا إله إلا الله» آخر كلامه.',
      'المرض الصادق مع الصبر يمحو الخطايا ويُعدّ العبد للقاء ربه.',
    ],
    summaryEn:
      'Dr. Abdel-Kafy details Islamic etiquette during terminal illness: nurturing good expectation of Allah, gently prompting the Shahadah, and preserving serenity around the dying.',
    quranRefs: [Q.qaf19],
    hadiths: [
      {
        textAr: 'قال ﷺ: «لقّنوا موتاكم لا إله إلا الله».',
        sourceAr: 'صحيح مسلم (٩١٦)',
        sourceEn: 'Sahih Muslim (916)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['مرض الموت', 'تلقين الشهادة', 'المحتضر', 'حسن الظن بالله'],
  },
  {
    num: 3,
    mirrorFile: '003.mp3',
    durationSec: 3315,
    durationLabel: '55:15',
    stage: 'death-barzakh',
    titleAr: 'الوصية الشرعية: أحكامها وآدابها وأثرها في حفظ الأهل',
    titleEn: 'Al-Waad Al-Haq (3): The Islamic Will (Al-Wasiyyah)',
    subtitleAr: 'لماذا حثّ النبي ﷺ على كتابة الوصية قبل أن يبيت المسلم ليلتين؟ وحدود الثلث وردّ الديون والودائع.',
    subtitleEn: 'Why the Prophet ﷺ urged writing one’s will promptly, settling debts, and observing the one-third limit.',
    paragraphsAr: [
      'يشرح الدكتور عمر عبد الكافي مكانة الوصية الشرعية في حياة المسلم، مستشهداً بالحديث الصحيح: «ما حق امرئ مسلم له شيء يوصي فيه يبيت ليلتين إلا ووصيته مكتوبة عنده».',
      'يفرّق الشيخ بدقة بين الوصية الواجبة (كتوثيق الديون والأمانات والودائع والحقوق التي لا يعلمها الورثة) وبين الوصية المستحبة في وجوه الخير والصدقة الجارية في حدود الثلث لغير وارث.',
      'كما يحذّر من الظلم في الوصية أو حرمان بعض الأبناء أو البنات من ميراثهم الشرعي، موضحاً أن العدل في القسمة صمام أمان يمنع القطيعة والخصومة بين الإخوة بعد وفاة الوالدين.',
    ],
    keyPointsAr: [
      'توثيق الديون والأمانات واجب فوري لا ينتظر الكبر أو المرض.',
      'الوصية التطوعية لا تتجاوز الثلث ولا تجوز لوارث إلا برضا بقية الورثة.',
      'الوصية الإيمانية للأبناء بتقوى الله والتمسك بالصلاة أعظم إرث يُترك.',
    ],
    summaryEn:
      'Covers the obligations and boundaries of an Islamic will: recording debts and trusts, respecting the one-third charity cap, and preventing family disputes over inheritance.',
    quranRefs: [Q.baqarah180],
    hadiths: [
      {
        textAr: 'قال ﷺ: «ما حق امرئ مسلم له شيء يوصي فيه يبيت ليلتين إلا ووصيته مكتوبة عنده».',
        sourceAr: 'صحيح البخاري (٢٧٣٨) وصحيح مسلم (١٦٢٧)',
        sourceEn: 'Sahih al-Bukhari (2738) & Sahih Muslim (1627)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['الوصية', 'الميراث', 'الديون', 'الثلث', 'حقوق الورثة'],
  },
  {
    num: 4,
    mirrorFile: '004.mp3',
    durationSec: 3515,
    durationLabel: '58:35',
    stage: 'minor-signs',
    titleAr: 'علامات الساعة الصغرى (١): البعثة والانشقاق وأوائل الأشراط',
    titleEn: 'Al-Waad Al-Haq (4): Minor Signs of the Hour (Part 1)',
    subtitleAr: 'تعريف أشراط الساعة، وأقسامها الثلاثة، وأولى العلامات التي وقعت في الصدر الأول من الإسلام.',
    subtitleEn: 'Defining the Signs of the Hour, their three eras, and the opening signs of early Islamic history.',
    paragraphsAr: [
      'يبدأ الدكتور عمر عبد الكافي عرض علامات الساعة الصغرى بالتأصيل اللغوي والشرعي لمعنى «الأشراط»، وكيف أن بعثة النبي محمد ﷺ وانشقاق القمر كانتا فاتحة المرحلة الأخيرة من عمر الدنيا.',
      'يتناول العلامات التي ظهرت وانقضت بوضوح، كوفاة النبي ﷺ وفتح بيت المقدس وطاعون عمواس، موضحاً كيف يُثبت تحقق هذه الأخبار الغيبية صدق النبوة ويزيد المؤمن يقيناً بما بقي من أخبار الغيب.',
      'ويذكّر المستمع بأن الهدف من معرفة العلامات هو التوبة والاستقامة لا التشاؤم أو انتظار المصائب.',
    ],
    keyPointsAr: [
      'بعثة النبي ﷺ أول أشراط الساعة الصغرى، «بُعثت أنا والساعة كهاتين».',
      'تحقّق العلامات التاريخية كما أخبر ﷺ برهان قاطع على صدق الوحي.',
      'تقسيم العلامات الصغرى إلى ما وقع وانقضى، وما يتكرر، وما لم يقع بعد.',
    ],
    summaryEn:
      'Introduces the Minor Signs of the Hour, starting with the Prophet’s mission, the splitting of the moon, the opening of Jerusalem, and the Plague of Amwas.',
    quranRefs: [Q.muhammad18],
    hadiths: [
      {
        textAr: 'قال ﷺ: «بُعثت أنا والساعة كهاتين» وأشار بالسبابة والوسطى.',
        sourceAr: 'صحيح البخاري (٦٥٠٣) وصحيح مسلم (٢٩٥١)',
        sourceEn: 'Sahih al-Bukhari (6503) & Sahih Muslim (2951)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['علامات الساعة الصغرى', 'بعثة النبي', 'انشقاق القمر', 'الوعد الحق'],
  },
  {
    num: 5,
    mirrorFile: '005.mp3',
    durationSec: 3299,
    durationLabel: '54:59',
    stage: 'minor-signs',
    titleAr: 'علامات الساعة الصغرى (٢): الفتن ومدّعو النبوة ونار الحجاز',
    titleEn: 'Al-Waad Al-Haq (5): Minor Signs (Part 2) — Trials, Impostors & Hijaz Fire',
    subtitleAr: 'خروج الدجالين الكذابين، وظهور الفتن المتلاحقة، ووقوع نار الحجاز سنة ٦٥٤ هـ التي أضاءت بصرى.',
    subtitleEn: 'The thirty false claimants to prophethood, waves of civil trials, and the 654 AH volcanic fire of Hijaz.',
    paragraphsAr: [
      'يتابع الدكتور عمر عبد الكافي رصد العلامات الصغرى الكبرى في التاريخ الإسلامي: ظهور الفتن التي يرقّق بعضها بعضاً، واقتتال الفئتين العظيمتين، وخروج الخوارج ومدّعي النبوة الكذابين.',
      'يقف وقفة موثّقة عند حديث نار الحجاز التي تضيء أعناق الإبل ببصرى، مستشهداً بنقل الإمام النووي وابن كثير لوقوعها الحقيقي عام ٦٥٤ هـ شرقي المدينة المنورة.',
      'ويبيّن المنهج النبوي في النجاة من الفتن: لزوم جماعة المسلمين، وحفظ اللسان واليد عن دماء الأبرياء، والاعتصام بالقرآن والعبادة في زمن الهرج.',
    ],
    keyPointsAr: [
      'العبادة في الهرج والفتن لها أجر كهجرة إلى النبي ﷺ.',
      'نار الحجاز علامة ثابتة شهد المؤرخون بوقوعها سنة ٦٥٤ هـ.',
      'الثبات على السنة يحمي المسلم من فتن الدجالين الكذابين.',
    ],
    summaryEn:
      'Examines historical trials, the emergence of false prophets, the 654 AH fire near Madinah, and Prophetic counsel for staying firm during turmoil.',
    quranRefs: [Q.muhammad18],
    hadiths: [
      {
        textAr: 'قال ﷺ: «العبادة في الهرج كهجرة إليّ».',
        sourceAr: 'صحيح مسلم (٢٩٤٨)',
        sourceEn: 'Sahih Muslim (2948)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['الفتن', 'نار الحجاز', 'مدعو النبوة', 'العبادة في الهرج'],
  },
  {
    num: 6,
    durationSec: 3527,
    durationLabel: '58:47',
    stage: 'minor-signs',
    titleAr: 'علامات الساعة الصغرى (٣): تضييع الأمانة والتطاول في البنيان',
    titleEn: 'Al-Waad Al-Haq (6): Minor Signs (Part 3) — Loss of Trust & Tall Buildings',
    subtitleAr: 'إسناد الأمر إلى غير أهله، وتطاول رعاة الشاء في البنيان، وولادة الأمة ربتها وعقوق الوالدين.',
    subtitleEn: 'Authority placed in unqualified hands, skyscrapers in Arabia, and the rise of filial disobedience.',
    paragraphsAr: [
      'يفصّل الدكتور عمر عبد الكافي في هذه الحلقة علامات التحوّل الاجتماعي والعمراني التي أنبأ بها حديث جبريل عليه السلام: تطاول الحفاة العراة رعاء الشاء في البنيان، وولادة الأمة ربتها.',
      'ينتقل إلى علامة تضييع الأمانة وإسناد الأمر إلى غير أهله، موضحاً كيف يبدأ الفساد حين تُرفع الأمانة من القلوب ويُهمّش أهل الكفاءة والورع ويتصدّر غير المؤهلين.',
      'ويوجه نصائح عملية للآباء والأبناء لتربية الجيل على البرّ والوفاء ومراقبة الله في السر والعلن.',
    ],
    keyPointsAr: [
      'التطاول في البنيان علامة ظاهرة للعيان في عصرنا الحاضر.',
      'حفظ الأمانة في الوظيفة والعلم والأسرة أساس بقاء المجتمعات.',
      'برّ الوالدين حصن اجتماعي في زمن يكثر فيه الجفاء والعقوق.',
    ],
    summaryEn:
      'Explores social and urban signs from the Hadith of Jibril: towering skyscrapers, erosion of public trust, and strained parent-child bonds.',
    quranRefs: [Q.muhammad18],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إذا وُسِّد الأمر إلى غير أهله فانتظر الساعة».',
        sourceAr: 'صحيح البخاري (٥٩)',
        sourceEn: 'Sahih al-Bukhari (59)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['تضييع الأمانة', 'التطاول في البنيان', 'عقوق الوالدين', 'حديث جبريل'],
  },
  {
    num: 7,
    mirrorFile: '006.mp3',
    durationSec: 3534,
    durationLabel: '58:54',
    stage: 'minor-signs',
    titleAr: 'علامات الساعة الصغرى (٤): قبض العلم وانتشار الربا والمحرمات',
    titleEn: 'Al-Waad Al-Haq (7): Minor Signs (Part 4) — Loss of Scholars & Usury',
    subtitleAr: 'موت العلماء وتصدّر الجهال، وشيوع الربا واستحلال المحرمات بتسميتها بغير اسمها.',
    subtitleEn: 'The passing of true scholars, spread of usury, and rebranding forbidden deeds.',
    paragraphsAr: [
      'يبيّن الدكتور عمر عبد الكافي خطر قبض العلم الشرعي بموت العلماء العاملين، وكيف تنشأ الفوضى الفكرية حين يتكلم الرويبضة في أمر العامة ويُستفتى من لا يملك أدوات العلم.',
      'يتوقف أمام العلامات الاقتصادية والأخلاقية: فشو الربا، وعدم مبالاة الناس بمصدر الكسب أمن حلال أم من حرام، وكثرة شهادة الزور وكتمان شهادة الحق، وتسمية الخمر والمعازف بغير أسمائها.',
      'ويدعو المؤمنين إلى التحرّي الصارم في المطعم والمكسب؛ لأن طيب المطعم شرط إجابة الدعاء وصلاح الذرية.',
    ],
    keyPointsAr: [
      'احترام أهل العلم الراسخين وتلقي الدين من مصادره الموثّقة أمان من الضلال.',
      'التحايل بتغيير أسماء المحرمات لا يُغيّر حكمها عند الله.',
      'الكسب الحلال القليل المبارك خير من الحرام الكثير الماحق للبركة.',
    ],
    summaryEn:
      'Discusses the removal of sacred knowledge through scholars’ passing, widespread usury, indifference to lawful earnings, and renaming sins.',
    quranRefs: [Q.muhammad18],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن الله لا يقبض العلم انتزاعاً ينتزعه من العباد، ولكن يقبض العلم بقبض العلماء».',
        sourceAr: 'صحيح البخاري (١٠٠) وصحيح مسلم (٢٦٧٣)',
        sourceEn: 'Sahih al-Bukhari (100) & Sahih Muslim (2673)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['قبض العلم', 'الربا', 'الكسب الحلال', 'شهادة الزور'],
  },
  {
    num: 8,
    mirrorFile: '007.mp3',
    durationSec: 2891,
    durationLabel: '48:11',
    stage: 'minor-signs',
    titleAr: 'علامات الساعة الصغرى (٥): تقارب الزمان وموت الفجأة وانحسار الفرات',
    titleEn: 'Al-Waad Al-Haq (8): Minor Signs (Part 5) — Time Acceleration, Sudden Death & Euphrates',
    subtitleAr: 'تقارب الزمان والأسواق، وكثرة الزلازل وموت الفجأة، وعودة أرض العرب مروجاً، وانحسار الفرات عن جبل ذهب.',
    subtitleEn: 'Accelerated time, sudden deaths, earthquakes, Arabia turning green, and the Euphrates gold mountain.',
    paragraphsAr: [
      'يستعرض الدكتور عمر عبد الكافي في ختام حلقات العلامات الصغرى العلامات المتسارعة في آخر الزمان: تقارب الزمان ونزع البركة من الأوقات، وكثرة موت الفجأة، وتتابع الزلازل، والتباهي بزخرفة المساجد.',
      'ثم ينتقل إلى العلامات الصغرى التي لم تقع بعد وتمهّد للعلامات الكبرى: انحسار نهر الفرات عن جبل من ذهب يقتتل عليه الناس، وعودة أرض العرب مروجاً وأنهاراً، وتكلّم السباع والجماد.',
      'ويختم بتأكيد أن القلوب الحيّة لا تكتفي برصد العلامات، بل تبادر بالأعمال الصالحة قبل أن يفجأها الأجل.',
    ],
    keyPointsAr: [
      'موت الفجأة ينبّه المسلم لعدم تأجيل التوبة يوماً واحداً.',
      'نهى النبي ﷺ عن أخذ شيء من جبل ذهب الفرات حقناً للدماء.',
      'عودة أرض العرب مروجاً وأنهاراً نبؤة تجمع الإعجاز الجيولوجي بالوعد النبوي.',
    ],
    summaryEn:
      'Concludes the Minor Signs covering accelerated time, sudden deaths, earthquakes, greening of Arabia, and the Euphrates uncovering a mountain of gold.',
    quranRefs: [Q.muhammad18],
    hadiths: [
      {
        textAr: 'قال ﷺ: «يوشك الفرات أن يحسر عن كنز من ذهب، فمن حضره فلا يأخذ منه شيئاً».',
        sourceAr: 'صحيح البخاري (٧١١٩) وصحيح مسلم (٢٨٩٤)',
        sourceEn: 'Sahih al-Bukhari (7119) & Sahih Muslim (2894)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['تقارب الزمان', 'موت الفجأة', 'انحسار الفرات', 'أرض العرب مروجاً'],
  },
  {
    num: 9,
    mirrorFile: '008.mp3',
    durationSec: 3456,
    durationLabel: '57:36',
    stage: 'major-signs',
    titleAr: 'علامات الساعة الكبرى (١): المهدي والمسيح الدجال وسبل العصمة منه',
    titleEn: 'Al-Waad Al-Haq (9): Major Signs (Part 1) — Al-Mahdi & Al-Dajjal',
    subtitleAr: 'ترتيب العلامات العشر الكبرى، وظهور المهدي، وأوصاف المسيح الدجال وفتنته وكيف يُعصم المؤمن منه.',
    subtitleEn: 'Introduction to the Ten Major Signs, the Mahdi, detailed traits of Al-Dajjal, and spiritual safeguards.',
    paragraphsAr: [
      'يدخل الدكتور عمر عبد الكافي في باب العلامات الكبرى العشر الواردة في حديث حذيفة بن أسيد رضي الله عنه بصحيح مسلم، مبيناً أنها تتتابع سريعاً كحبات مسبحة انقطع خيطها.',
      'يتحدث عن ظهور الإمام المهدي الذي يصلحه الله في ليلة ويملأ الأرض عدلاً، ثم يخصّص القسم الأكبر لفتنة المسيح الدجال: صفاته الخَلقية، ومكثه أربعين يوماً، والخوارق التي يفتن الله بها عباده، وعجزه عن دخول مكة والمدينة.',
      'ويبيّن الحصون النبوية الأربعة للنجاة من الدجال: التوحيد الخالص، وحفظ عشر آيات من أول سورة الكهف، والاستعاذة بالله من فتنته في التشهد الأخير من كل صلاة، والفرار من لقائه.',
    ],
    keyPointsAr: [
      'المهدي الحق لا يدعو لنفسه بل يُبايع كارهاً عند الكعبة.',
      'الدجال أعور كذّاب مكتوب بين عينيه «ك ف ر»، والله ليس بأعور.',
      'قراءة سورة الكهف والدعاء في الصلاة درع المؤمن ضد أعظم فتنة.',
    ],
    summaryEn:
      'Details the onset of the Ten Major Signs, the righteous reign of Al-Mahdi, the immense trial of Al-Dajjal, and the Prophetic protections against him.',
    quranRefs: [Q.anam158],
    hadiths: [
      {
        textAr: 'قال ﷺ: «من حفظ عشر آيات من أول سورة الكهف عُصم من الدجال».',
        sourceAr: 'صحيح مسلم (٨٠٩)',
        sourceEn: 'Sahih Muslim (809)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['العلامات الكبرى', 'المهدي', 'المسيح الدجال', 'سورة الكهف'],
  },
  {
    num: 10,
    mirrorFile: '009.mp3',
    durationSec: 3534,
    durationLabel: '58:54',
    stage: 'major-signs',
    titleAr: 'علامات الساعة الكبرى (٢): نزول عيسى عليه السلام ويأجوج ومأجوج',
    titleEn: 'Al-Waad Al-Haq (10): Major Signs (Part 2) — Descent of Jesus (AS) & Gog and Magog',
    subtitleAr: 'نزول المسيح عيسى بن مريم بدمشق، وقتله الدجال بباب لد، وخروج يأجوج ومأجوج وهلاكهم بدعائه.',
    subtitleEn: 'Prophet Jesus descending at Damascus, slaying the Dajjal, and Allah destroying Gog & Magog after his prayer.',
    paragraphsAr: [
      'يصف الدكتور عمر عبد الكافي مشهد نزول نبي الله عيسى بن مريم عليه السلام عند المنارة البيضاء شرقي دمشق، وصلاته خلف المهدي إقراراً لختم النبوة بشريعة الإسلام، ثم مطاردته الدجال وقتله عند باب لد.',
      'ينتقل إلى خروج يأجوج ومأجوج حين يُفتح السدّ المنيع الذي بناه ذو القرنين، وانحدارهم من كل حدب حتى يلتجئ عيسى والمؤمنون إلى جبل الطور، ثم استجابة الله لدعائهم بإرسال النغف الذي يهلكهم في ليلة واحدة.',
      'ويبيّن عصر البركة والأمان والرخاء الذي يعقب هلاك يأجوج ومأجوج حتى تنزع السُمّية من الدواب وتُبارك الأرض في ثمارها.',
    ],
    keyPointsAr: [
      'نزول عيسى عليه السلام ثابت بالقرآن والأحاديث المتواترة.',
      'عيسى عليه السلام يحكم بشريعة القرآن الكريم ولا يأتي بدين جديد.',
      'هلاك يأجوج ومأجوج بالدعاء يثبت أن النصر بيد الله وحده.',
    ],
    summaryEn:
      'Covers the descent of Jesus (AS) in Damascus, the elimination of Al-Dajjal, the outbreak of Gog & Magog, their destruction via prayer, and the ensuing era of peace.',
    quranRefs: [
      {
        surahNumber: 21,
        ayahNumber: 96,
        surahNameAr: 'الأنبياء',
        surahNameEn: 'Al-Anbiya',
        ayahTextAr: 'حَتَّىٰ إِذَا فُتِحَتْ يَأْجُوجُ وَمَأْجُوجُ وَهُم مِّن كُلِّ حَدَبٍ يَنسِلُونَ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «فيطلبه حتى يدركه بباب لُدّ فيقتله».',
        sourceAr: 'صحيح مسلم (٢٩٣٧)',
        sourceEn: 'Sahih Muslim (2937)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['نزول عيسى', 'باب لد', 'يأجوج ومأجوج', 'جبل الطور'],
  },
  {
    num: 11,
    mirrorFile: '010.mp3',
    durationSec: 3570,
    durationLabel: '59:30',
    stage: 'major-signs',
    titleAr: 'علامات الساعة الكبرى (٣): الخسوف والدخان والشمس والدابة ونار اليمن',
    titleEn: 'Al-Waad Al-Haq (11): Major Signs (Part 3) — Landslides, Smoke, Sun from West, Beast & Fire',
    subtitleAr: 'خاتمة العلامات العشر الكبرى: الخسوف الثلاثة، والدخان، وطلوع الشمس من مغربها، والدابة، والنار التي تحشر الناس.',
    subtitleEn: 'The final cascade of Major Signs: three landslides, the Smoke, Sun rising from the West, the Beast, and Yemen’s Fire.',
    paragraphsAr: [
      'يستعرض الدكتور عمر عبد الكافي بقية الآيات العشر الكبرى: الخسوف الثلاثة العظيمة بالمشرق والمغرب وجزيرة العرب، وآية الدخان المبين الذي يغشى الناس جميعاً.',
      'يتوقف بخشوع عند لحظة طلوع الشمس من مغربها وإغلاق باب التوبة: ﴿لَا يَنفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِن قَبْلُ﴾، وعند خروج الدابة التي تكلّم الناس وتسم المؤمن والكافر.',
      'ويختم بالريح الطيبة التي تقبض أرواح المؤمنين إكراماً لهم، ثم النار التي تخرج من قعر عدن باليمن تسوق شرار الخلق إلى أرض المحشر قبيل النفخ في الصور.',
    ],
    keyPointsAr: [
      'التوبة مقبولة ما لم تطلع الشمس من مغربها أو تبلغ الروح الحلقوم.',
      'لا تقوم الساعة إلا على شرار الخلق بعد قبض أرواح المؤمنين بالريح الطيبة.',
      'المسارعة بالعمل الصالح اليوم هي الضمانة الحقيقية قبل تغيّر سنن الكون.',
    ],
    summaryEn:
      'Completes the Ten Major Signs: the three great landslides, cosmic smoke, reversal of the sunrise closing repentance, the talking Beast, and the fire from Yemen.',
    quranRefs: [Q.anam158],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن الله يبسط يده بالليل ليتوب مسيء النهار، ويبسط يده بالنهار ليتوب مسيء الليل، حتى تطلع الشمس من مغربها».',
        sourceAr: 'صحيح مسلم (٢٧٥٩)',
        sourceEn: 'Sahih Muslim (2759)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['طلوع الشمس من مغربها', 'الدخان', 'الدابة', 'الخسوف الثلاثة', 'نار اليمن'],
  },
  {
    num: 12,
    mirrorFile: '011.mp3',
    durationSec: 3511,
    durationLabel: '58:31',
    stage: 'death-barzakh',
    titleAr: 'صفات النبي محمد صلى الله عليه وسلم وجمال هديه',
    titleEn: 'Al-Waad Al-Haq (12): Noble Attributes of Prophet Muhammad ﷺ',
    subtitleAr: 'الشمائل المحمدية الخَلقية والخُلقية تمهيداً لحديث وفاته ﷺ، وكيف تحيي محبته في القلوب الشوق للقائه على الحوض.',
    subtitleEn: 'A reverent portrait of the Prophet’s noble character and beauty, preparing for the account of his passing.',
    paragraphsAr: [
      'قبل الحديث عن اللحظة الفارقة في تاريخ الأمة وهي وفاة النبي ﷺ، يخصّص الدكتور عمر عبد الكافي هذه الحلقة لتقريب صورة الحبيب المصطفى ﷺ وشمائله الخَلقية والخُلقية حتى يستشعر المستمع عظم الفقد.',
      'يعرض الشيخ رحمة النبي ﷺ بأمته وحرصه على هدايتها وبكاءه شوقاً لإخوانه الذين يأتون من بعده ويؤمنون به ولم يروه، وكيف كان قرآناً يمشي على الأرض في تواضعه وعدله وحلمه.',
      'ويبيّن أن أعظم ما يعين المؤمن عند الموت ويوم القيامة هو صدق محبة النبي ﷺ واتباع سنته لينال مرافقته وشفاعته.',
    ],
    keyPointsAr: [
      'معرفة شمائل النبي ﷺ تغرس حباً حقيقياً يثمر اتباعاً وطاعة.',
      'كان ﷺ أرحم الناس بأمته وأكثرهم خوفاً عليها من النار.',
      'المرء مع من أحب يوم القيامة إذا صدق في المحبة والاتباع.',
    ],
    summaryEn:
      'Presents the noble physical and moral beauty of Prophet Muhammad ﷺ, deepening love for him before narrating his farewell and passing.',
    quranRefs: [
      {
        surahNumber: 68,
        ayahNumber: 4,
        surahNameAr: 'القلم',
        surahNameEn: 'Al-Qalam',
        ayahTextAr: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال أنس رضي الله عنه: «كان رسول الله ﷺ أحسن الناس، وكان أجود الناس، وكان أشجع الناس».',
        sourceAr: 'صحيح البخاري (٦٠٣٣) وصحيح مسلم (٢٣٠٧)',
        sourceEn: 'Sahih al-Bukhari (6033) & Sahih Muslim (2307)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['صفات النبي', 'الشمائل المحمدية', 'محبة النبي', 'عمر عبد الكافي'],
  },
  {
    num: 13,
    mirrorFile: '012.mp3',
    durationSec: 3496,
    durationLabel: '58:16',
    stage: 'death-barzakh',
    titleAr: 'وفاة النبي محمد صلى الله عليه وسلم: أعظم مصيبة وأبلغ موعظة',
    titleEn: 'Al-Waad Al-Haq (13): The Passing of Prophet Muhammad ﷺ',
    subtitleAr: 'تفاصيل مرضه ﷺ، وآخر وصاياه بالصلاة والنساء، واختياره الرفيق الأعلى، وموقف أبي بكر الصديق.',
    subtitleEn: 'The Prophet’s final illness, parting counsel on prayer, choosing the Highest Companion, and Abu Bakr’s steadfastness.',
    paragraphsAr: [
      'يروي الدكتور عمر عبد الكافي بأسلوب خاشع مؤثّر الأيام الأخيرة من حياة سيدنا محمد ﷺ: مرضه الشديد في بيت السيدة عائشة رضي الله عنها، وتخفيفه عن أصحابه، وإشارته أن «لا إله إلا الله إن للموت لسكرات».',
      'يستحضر آخر وصاياه ﷺ التي ظلت تتردد على شفتيه الشريفتين: «الصلاةَ الصلاةَ وما ملكت أيمانكم»، وتخيير ملك الموت له بين البقاء في الدنيا وبين لقاء الله، فاختار ﷺ: «بل الرفيق الأعلى».',
      'ويقف عند الموقف العقدي التاريخي لأبي بكر الصديق رضي الله عنه حين قال: «من كان يعبد محمداً فإن محمداً قد مات، ومن كان يعبد الله فإن الله حي لا يموت»، مؤكداً أن موت النبي ﷺ يُهوّن على المؤمن كل مصيبة بعدها.',
    ],
    keyPointsAr: [
      'وصية النبي ﷺ عند الموت: المحافظة على الصلاة وحسن معاملة الضعفاء.',
      'لو خُلّد أحد في الدنيا لخُلّد رسول الله ﷺ، فالموت سنّة عامة.',
      'تذكّر مصاب الأمة بوفاته ﷺ يسلّي كل مبتلى بفقد حبيب.',
    ],
    summaryEn:
      'Recounts the final days of Prophet Muhammad ﷺ, his parting emphasis on prayer, choosing the Highest Companion, and Abu Bakr’s immortal reminder that Allah alone is Ever-Living.',
    quranRefs: [Q.zumar30],
    hadiths: [
      {
        textAr: 'قالت عائشة رضي الله عنها: سمعت النبي ﷺ يقول قبل وفاته وهو يُدخل يده في الماء ويمسح وجهه: «لا إله إلا الله، إن للموت سكرات».',
        sourceAr: 'صحيح البخاري (٤٤٤٩)',
        sourceEn: 'Sahih al-Bukhari (4449)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['وفاة النبي', 'الرفيق الأعلى', 'سكرات الموت', 'أبو بكر الصديق'],
  },
  {
    num: 14,
    mirrorFile: '019.mp3',
    durationSec: 3342,
    durationLabel: '55:42',
    stage: 'death-barzakh',
    titleAr: 'أول المنازل — القبر (١): لحظة خروج الروح ورحلة السماء',
    titleEn: 'Al-Waad Al-Haq (14): The First Station — The Grave (Part 1)',
    subtitleAr: 'مجيء ملك الموت للمؤمن وللكافر كما في حديث البراء بن عازب، وصعود الروح وفتح أبواب السماء.',
    subtitleEn: 'The departure of the soul for believer and disbeliever per the Hadith of Al-Bara’ ibn Azib.',
    paragraphsAr: [
      'يشرع الدكتور عمر عبد الكافي في شرح «أول منازل الآخرة» انطلاقاً من قول عثمان بن عفان رضي الله عنه عن النبي ﷺ: «القبر أول منزل من منازل الآخرة، فإن نجا منه فما بعده أيسر منه».',
      'يتبع الحلقة تفاصيل حديث البراء بن عازب الطويل في رحلة الروح المؤمنة حين تتنزل عليها ملائكة بيض الوجوه كأن وجوههم الشمس معهم كفن وحنوط من الجنة، فتخرج الروح كما تسيل القطرة من في السقاء وتُفتح لها أبواب السماء.',
      'ويقابل ذلك بحال الروح الفاجرة التي تُغلق دونها أبواب السماء، ليعلم الإنسان أن كرامة تلك اللحظة تُبنى اليوم بطاعة الله لا بالتمني.',
    ],
    keyPointsAr: [
      'القبر إما روضة من رياض الجنة أو حفرة من حفر النار.',
      'ملائكة الرحمة تبشّر المؤمن عند الاحتضار بالروح والريحان ورب غير غضبان.',
      'ثبات الإنسان في أول المنازل بشارة بنجاته في بقية المحطات.',
    ],
    summaryEn:
      'Explores the soul’s extraction and ascent through the heavens based on the renowned narration of Al-Bara’ ibn Azib, contrasting the honoring of the faithful with the dread of the heedless.',
    quranRefs: [Q.ibrahim27],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن القبر أول منزل من منازل الآخرة، فإن نجا منه فما بعده أيسر منه، وإن لم ينج منه فما بعده أشد منه».',
        sourceAr: 'سنن الترمذي (٢٣٠٨) وابن ماجه (٤٢٦٧)',
        sourceEn: 'Jami at-Tirmidhi (2308) & Ibn Majah (4267)',
        gradeAr: 'حسن',
      },
    ],
    keywords: ['أول المنازل', 'القبر', 'حديث البراء بن عازب', 'خروج الروح'],
  },
  {
    num: 15,
    mirrorFile: '020.mp3',
    durationSec: 3323,
    durationLabel: '55:23',
    stage: 'death-barzakh',
    titleAr: 'أول المنازل — القبر (٢): ضمة القبر وفتنة السؤال ومنكر ونكير',
    titleEn: 'Al-Waad Al-Haq (15): The First Station — The Grave (Part 2)',
    subtitleAr: 'سماع الميت قرع نعال المشيعين، وسؤال الملكين: من ربك؟ ما دينك؟ من نبيك؟ وسر التثبيت بالقول الثابت.',
    subtitleEn: 'The footsteps of departing mourners, the three questions of Munkar and Nakir, and divine steadfastness.',
    paragraphsAr: [
      'يصف الدكتور عمر عبد الكافي المشهد المهيب فور انصراف الأهل والأحبة عن القبر، حين يسمع الميت قرع نعالهم ويأتيه الملكان منكر ونكير ليُسأل الأسئلة الثلاثة المصيرية: من ربك؟ ما دينك؟ من هذا الرجل الذي بُعث فيكم؟',
      'يوضح الشيخ أن الإجابة ليست حفظاً باللسان، بل هي ثمرة ما عاش عليه القلب والجوارح في الدنيا؛ فمن عاش لله ثبّته الله بالقول الثابت، ومن عاش تبعاً لهواه قال: «هاه هاه لا أدري سمعت الناس يقولون شيئاً فقلته».',
      'ويشرح معنى ضمة القبر وحال المؤمن بعدها حين يُفسح له في قبره مدّ بصره ويُفتح له باب إلى الجنة يأتيه من روحها وطيبها.',
    ],
    keyPointsAr: [
      'أسئلة القبر الثلاثة اختبار لصدق الحياة العملية لا لمجرد المعرفة الذهنية.',
      'تُعاد الروح إلى الجسد إعادة برزخية خاصة تمكنه من السماع والإجابة.',
      'الدعاء للميت عند الدفن: «اللهم اغفر له، اللهم ثبّته» سنة نبوية عظيمة.',
    ],
    summaryEn:
      'Details the questioning in the grave by Munkar and Nakir, showing why sincere lived faith—not mere memorization—enables the believer to answer with divine firmness.',
    quranRefs: [Q.ibrahim27],
    hadiths: [
      {
        textAr: 'كان النبي ﷺ إذا فرغ من دفن الميت وقف عليه فقال: «استغفروا لأخيكم وسلوا له التثبيت، فإنه الآن يُسأل».',
        sourceAr: 'سنن أبي داود (٣٢٢١)',
        sourceEn: 'Sunan Abi Dawud (3221)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['سؤال القبر', 'منكر ونكير', 'ضمة القبر', 'القول الثابت'],
  },
  {
    num: 16,
    mirrorFile: '021.mp3',
    durationSec: 3289,
    durationLabel: '54:49',
    stage: 'death-barzakh',
    titleAr: 'أول المنازل — القبر (٣): حياة البرزخ وعرض المقعد بالغداة والعشي',
    titleEn: 'Al-Waad Al-Haq (16): The First Station — Life in Barzakh (Part 3)',
    subtitleAr: 'حقيقة عالم البرزخ، وتجسّد العمل الصالح جليساً أنيساً، وعرض مقعد الجنة أو النار على الميت كل صباح ومساء.',
    subtitleEn: 'Life in the Barzakh realm, good deeds personified as a comforting companion, and morning-evening visions of eternity.',
    paragraphsAr: [
      'يجيب الدكتور عمر عبد الكافي في الجزء الثالث من «أول المنازل» عن أسئلة تشغل الناس حول عالم البرزخ: كيف يعيش الميت؟ وهل يتعارف الأموات؟ وما الذي يصل الميت من أعمال الأحياء بعد موته؟',
      'يستعرض حديث تجسّد العمل الصالح للمؤمن في صورة رجل حسن الوجه طيب الريح يؤنسه في وحشته ويقول له: «أبشر بالذي يسرك، أنا عملك الصالح»، بينما يرى مقعده من الجنة بالغداة والعشي فيقول: «رب أقم الساعة».',
      'كما يبيّن الأعمال التي يستمر ثوابها في القبر كالصدقة الجارية، والعلم النافع، والولد الصالح يدعو له.',
    ],
    keyPointsAr: [
      'العمل الصالح هو الأنيس الوحيد الذي يدخل القبر مع صاحبه.',
      'الدعاء والاستغفار والصدقة الجارية أعظم هدايا الأحياء لأمواتهم.',
      'عالم البرزخ عالم غيبي له قوانينه الخاصة التي تختلف عن عالم الشهادة.',
    ],
    summaryEn:
      'Explains the nature of Barzakh, how righteous deeds accompany the deceased, the daily vision of one’s final abode, and ongoing charities that benefit the departed.',
    quranRefs: [Q.ghafir46],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن أحدكم إذا مات عُرض عليه مقعده بالغداة والعشي، إن كان من أهل الجنة فمن أهل الجنة، وإن كان من أهل النار فمن أهل النار».',
        sourceAr: 'صحيح البخاري (١٣٧٩) وصحيح مسلم (٢٨٦٦)',
        sourceEn: 'Sahih al-Bukhari (1379) & Sahih Muslim (2866)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['حياة البرزخ', 'عرض المقعد', 'العمل الصالح', 'الصدقة الجارية'],
  },
  {
    num: 17,
    mirrorFile: '013.mp3',
    durationSec: 3088,
    durationLabel: '51:28',
    stage: 'death-barzakh',
    titleAr: 'موجبات عذاب القبر (١): النميمة وعدم التنزّه من البول والغيبة',
    titleEn: 'Al-Waad Al-Haq (17): Causes of Punishment in the Grave (Part 1)',
    subtitleAr: 'الذنوب التي يستصغرها الناس وتكون سبباً مباشراً لعذاب القبر، وعلى رأسها النميمة والتساهل في الطهارة.',
    subtitleEn: 'Sins people often underestimate that bring grave torment, led by tale-bearing and carelessness in purity.',
    paragraphsAr: [
      'يستعرض الدكتور عمر عبد الكافي الأسباب الشرعية الثابتة لعذاب القبر، بادئاً بحديث القبرين في الصحيحين حين مرّ النبي ﷺ بقبرين فقال: «إنهما ليُعذّبان، وما يُعذّبان في كبير؛ أما أحدهما فكان لا يستتر من البول، وأما الآخر فكان يمشي بالنميمة».',
      'يحلّل الشيخ خطورة آفات اللسان التي يهدم بها الإنسان بيته ومجتمعه: النميمة التي توغر الصدور، والغيبة التي تنهش أعراض الغائبين، والكذب الذي يبلغ الآفاق.',
      'ويشدد على العناية الفقهية بالطهارة والوضوء، لأن قبول الصلاة مرتبط بالطهارة التامة من النجاسات.',
    ],
    keyPointsAr: [
      'التهاون بالطهارة والنجاسات من أكبر أسباب عذاب القبر.',
      'النميمة والغيبة جمر يأكل الحسنات ويفرّق الأحبة.',
      'استصغار الذنب أخطر على العبد من الذنب نفسه.',
    ],
    summaryEn:
      'Examines direct causes of grave punishment from Sahih Bukhari & Muslim: carelessness with ritual purity, malicious gossip (Namimah), and backbiting.',
    quranRefs: [Q.ghafir46],
    hadiths: [
      {
        textAr: 'قال ﷺ عن صاحبي القبرين: «أما أحدهما فكان لا يستتر من البول، وأما الآخر فكان يمشي بالنميمة».',
        sourceAr: 'صحيح البخاري (٢١٨) وصحيح مسلم (٢٩٢)',
        sourceEn: 'Sahih al-Bukhari (218) & Sahih Muslim (292)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['موجبات عذاب القبر', 'النميمة', 'الطهارة', 'الغيبة'],
  },
  {
    num: 18,
    mirrorFile: '014.mp3',
    durationSec: 3335,
    durationLabel: '55:35',
    stage: 'death-barzakh',
    titleAr: 'موجبات عذاب القبر (٢): الغلول والربا والزنا وهجر الصلاة والقرآن',
    titleEn: 'Al-Waad Al-Haq (18): Causes of Grave Torment (Part 2)',
    subtitleAr: 'عرض حديث سمرة بن جندب الطويل في الرؤيا النبوية لعقوبات تارك الصلاة، وآكل الربا، والكذاب، والزاني، والغالّ.',
    subtitleEn: 'Unpacking the Prophetic vision in Sahih Bukhari detailing grave penalties for abandoning prayer, usury, lying, and embezzlement.',
    paragraphsAr: [
      'يواصل الدكتور عمر عبد الكافي بيان موجبات عذاب القبر من خلال شرح حديث الرؤيا العظيم الذي رواه سمرة بن جندب رضي الله عنه في صحيح البخاري.',
      'يقف مع كل صنف رآه النبي ﷺ في عالم البرزخ: الرجل الذي ينام عن الصلاة المكتوبة ويرفض القرآن بعد أن تعلمه، والرجل الذي يشرشر شدقه إلى قفاه لأنه يغدو بالكذبة تبلغ الآفاق، وأكلة الربا الذين يسبحون في نهر من دم، والزناة، ومغتصبي الأموال العامة والغلول.',
      'ويوضح أن الغاية من هذا البيان النبوي هي الإفاقة العاجلة والتوبة الصادقة وردّ الحقوق ما دام العبد في زمن الإمهال.',
    ],
    keyPointsAr: [
      'النوم المتعمّد عن الصلاة المكتوبة من أشد موجبات العقوبة البرزخية.',
      'أكل الربا والغلول من المال العام جرائم تلاحق صاحبها في قبره.',
      'التوبة النصوح تجبّ ما قبلها وتبدّل السيئات حسنات.',
    ],
    summaryEn:
      'Explains Samurah ibn Jundub’s narration in Sahih Bukhari detailing Barzakh chastisements for neglecting prayer, spreading lies, consuming usury, and embezzlement.',
    quranRefs: [Q.ghafir46],
    hadiths: [
      {
        textAr: 'في حديث سمرة بن جندب الطويل في الرؤيا: «أما الرجل الأول الذي أتيت عليه يُثلغ رأسه بالحجر، فإنه الرجل يأخذ القرآن فيرفضه، وينام عن الصلاة المكتوبة».',
        sourceAr: 'صحيح البخاري (٧٠٤٧)',
        sourceEn: 'Sahih al-Bukhari (7047)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['موجبات عذاب القبر', 'سمرة بن جندب', 'الربا', 'ترك الصلاة', 'الغلول'],
  },
  {
    num: 19,
    mirrorFile: '022.mp3',
    durationSec: 3143,
    durationLabel: '52:23',
    stage: 'death-barzakh',
    titleAr: 'المنجيات من عذاب القبر (١): الصلاة والزكاة والصيام وسورة الملك',
    titleEn: 'Al-Waad Al-Haq (19): Protectors from Grave Punishment (Part 1)',
    subtitleAr: 'كيف تحيط العبادات بالمؤمن في قبره فتدفع عنه العذاب؟ وفضل المداومة على سورة تبارك كل ليلة.',
    subtitleEn: 'How prayer, fasting, charity, and nightly recitation of Surah Al-Mulk shield the believer in the grave.',
    paragraphsAr: [
      'ينتقل الدكتور عمر عبد الكافي من التحذير إلى البشارة والعمل، عارضاً الأعمال الصالحة التي ثبت في السنة الصحيحة أنها تُنجي صاحبها من فتنة القبر وعذابه.',
      'يشرح حديث إحاطة الأعمال الصالحة بالمؤمن في قبره: فتأتي الصلاة من قِبل رأسه، والصيام عن يمينه، والزكاة عن شماله، وفعل الخيرات والصدقة والصلة والإحسان إلى الناس من قِبل رجليه، فتقول كل منها: «ما قبلي مدخل».',
      'ويخصّ سورة «تبارك» (سورة الملك) بوقفة إيمانية؛ فهي المانعة المنجية التي تجادل عن صاحبها في قبره وتشفع له حتى يُغفر له.',
    ],
    keyPointsAr: [
      'الصلاة والصيام والزكاة والإحسان للناس أسوار حماية للمؤمن في قبره.',
      'قراءة سورة الملك كل ليلة سنة يسيرة وأثرها في القبر عظيم.',
      'إتقان الفرائض مقدم على كل شيء في النجاة من أهوال البرزخ.',
    ],
    summaryEn:
      'Details the righteous deeds that surround and shield a believer in the grave—prayer, fasting, zakah, kindness to people, and nightly recitation of Surah Al-Mulk.',
    quranRefs: [
      {
        surahNumber: 67,
        ayahNumber: 1,
        surahNameAr: 'الملك',
        surahNameEn: 'Al-Mulk',
        ayahTextAr: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن سورة من القرآن ثلاثون آية شفعت لرجل حتى غُفر له، وهي تبارك الذي بيده الملك».',
        sourceAr: 'سنن أبي داود (١٤٠٠) والترمذي (٢٨٩١)',
        sourceEn: 'Sunan Abi Dawud (1400) & Jami at-Tirmidhi (2891)',
        gradeAr: 'حسن صحيح',
      },
    ],
    keywords: ['المنجيات من عذاب القبر', 'سورة الملك', 'الصلاة', 'الصيام', 'الإحسان'],
  },
  {
    num: 20,
    mirrorFile: '023.mp3',
    durationSec: 3406,
    durationLabel: '56:46',
    stage: 'death-barzakh',
    titleAr: 'المنجيات من عذاب القبر (٢): الشهادة والرباط والموت يوم الجمعة والدعاء',
    titleEn: 'Al-Waad Al-Haq (20): Protectors from Grave Punishment (Part 2)',
    subtitleAr: 'الاستعاذة بالله من عذاب القبر في كل صلاة، وفضل الرباط في سبيل الله، والوفاة بداء البطن، وحسن الخلق.',
    subtitleEn: 'Seeking refuge in every prayer, guarding the faith, dying on Friday, and everyday sincerity.',
    paragraphsAr: [
      'يستكمل الدكتور عمر عبد الكافي قائمة المنجيات من عذاب القبر، فيذكر الشهيد في سبيل الله، والمرابط لحراسة الأمة، والمبطون، ومن يموت يوم الجمعة أو ليلتها، مبيناً أن هذه الفضائل إنما تنفع أهل الإيمان والتوحيد.',
      'يشدّد على الاستعاذة النبوية الملازمة في دبر كل صلاة قبل التسليم: «اللهم إني أعوذ بك من عذاب جهنم، ومن عذاب القبر، ومن فتنة المحيا والممات، ومن شر فتنة المسيح الدجال».',
      'كما يبيّن أهمية محاسبة النفس كل ليلة قبل النوم والتوبة الفورية من مظالم العباد، لأن حقوق الناس لا تسقط إلا بالأداء أو المسامحة.',
    ],
    keyPointsAr: [
      'المداومة على الاستعاذة من عذاب القبر في كل تشهد أخير حصن يومي.',
      'ردّ المظالم وطلب السماح من العباد يرفع أثقل حمل عن الميت.',
      'محاسبة النفس يومياً تجعل القبر محطة أمان لا مفاجأة.',
    ],
    summaryEn:
      'Completes the shields against grave torment, highlighting the daily prayer supplication, dying in service or on Friday, and nightly self-accountability.',
    quranRefs: [Q.ibrahim27],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إذا تشهد أحدكم فليستعذ بالله من أربع يقول: اللهم إني أعوذ بك من عذاب جهنم ومن عذاب القبر...».',
        sourceAr: 'صحيح مسلم (٥٨٨)',
        sourceEn: 'Sahih Muslim (588)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['المنجيات من عذاب القبر', 'الاستعاذة في الصلاة', 'الرباط', 'يوم الجمعة'],
  },
  {
    num: 21,
    mirrorFile: '024.mp3',
    durationSec: 3105,
    durationLabel: '51:45',
    stage: 'death-barzakh',
    titleAr: 'حسن الخاتمة: علاماتها وأسبابها وقصص الصالحين',
    titleEn: 'Al-Waad Al-Haq (21): A Good Ending (Husn Al-Khatimah)',
    subtitleAr: 'كيف يرزق الله العبد حسن الخاتمة؟ وعلاماتها الشرعية كالنطق بالشهادة وعرق الجبين والموت على طاعة.',
    subtitleEn: 'The signs of a blessed ending—uttering the Shahadah, dying in worship—and how consistent devotion earns it.',
    paragraphsAr: [
      'يؤكد الدكتور عمر عبد الكافي أن حسن الخاتمة ليس مصادفةً عابرة، بل هو ثمرة عمرٍ من الصدق والاستقامة؛ فمن عاش على شيء مات عليه، ومن مات على شيء بُعث عليه.',
      'يعرض العلامات الشرعية المبشّرة بحسن الخاتمة: أن يكون آخر كلام العبد «لا إله إلا الله»، وعرق الجبين عند الموت، والموت على طاعة كالصلاة أو الصيام أو الحج أو طلب العلم، وثناء الصالحين على الميت.',
      'ويسوق نماذج حية ومؤثرة من سير الصحابة والسلف والصالحين الذين لقوا الله بقلوب مطمئنة ووجوه مستبشرة.',
    ],
    keyPointsAr: [
      'أعظم أسباب حسن الخاتمة: صلاح السريرة، والصدق مع الله، وكثرة الدعاء بها.',
      'الأعمال بالخواتيم، فلا يغترّ طائع بعمله ولا يقنط تائب من رحمة ربه.',
      'من كان آخر كلامه «لا إله إلا الله» دخل الجنة.',
    ],
    summaryEn:
      'Explores the Prophetic signs of a blessed ending and explains how secret sincerity, steadfast worship, and humble supplication lead to meeting Allah well.',
    quranRefs: [Q.imran102],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إنما الأعمال بالخواتيم» وفي أبي داود: «من كان آخر كلامه لا إله إلا الله دخل الجنة».',
        sourceAr: 'صحيح البخاري (٦٦٠٧) وسنن أبي داود (٣١١٦)',
        sourceEn: 'Sahih al-Bukhari (6607) & Sunan Abi Dawud (3116)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['حسن الخاتمة', 'الأعمال بالخواتيم', 'لا إله إلا الله', 'عرق الجبين'],
  },
  {
    num: 22,
    mirrorFile: '025.mp3',
    durationSec: 3308,
    durationLabel: '55:08',
    stage: 'death-barzakh',
    titleAr: 'سوء الخاتمة: أسبابها الخفية والوقاية منها قبل فوات الأوان',
    titleEn: 'Al-Waad Al-Haq (22): A Bad Ending (Su’ Al-Khatimah) & How to Guard Against It',
    subtitleAr: 'لماذا ينقلب بعض الناس عند سكرات الموت؟ دسائس السوء، والإصرار على المعاصي، وفساد العقيدة، وطول التسويف.',
    subtitleEn: 'Root causes of an ill ending—hidden hypocrisy, persistent sin, and procrastination—and how sincere repentance prevents it.',
    paragraphsAr: [
      'يعالج الدكتور عمر عبد الكافي بحكمة وتوازن موضوع «سوء الخاتمة» بوصفه إنذاراً وقائياً يُنقذ القلوب من الغرور ويدفعها لإصلاح ما بينها وبين الله.',
      'يكشف الأسباب الأربعة الرئيسية لسوء الخاتمة التي نبّه إليها الإمام ابن القيم: فساد العقيدة والشك في الدين، والإصرار على الكبائر وذنوب الخلوات، والعدول عن الاستقامة بعد الهداية، والتعلق القلبي بالدنيا دون الله.',
      'ويبيّن أن الخوف الصادق من سوء الخاتمة كان دأب الصالحين والصحابة، وهو الذي يدفع العبد للإكثار من دعاء النبي ﷺ: «يا مقلب القلوب ثبّت قلبي على دينك».',
    ],
    keyPointsAr: [
      'ذنوب الخلوات والإصرار على المعصية من أخطر مهدّدات الخاتمة.',
      'التسويف بالتوبة إلى الكبر أو الغد من أكبر مكائد الشيطان.',
      'المداومة على سؤال الله الثبات وحسن الختام أمان للمؤمن.',
    ],
    summaryEn:
      'Identifies the hidden causes behind an ill ending—weak creed, secret sins, and endless delay of repentance—and emphasizes constant prayer for steadfastness.',
    quranRefs: [Q.imran102],
    hadiths: [
      {
        textAr: 'كان أكثر دعاء النبي ﷺ: «يا مقلب القلوب ثبّت قلبي على دينك».',
        sourceAr: 'سنن الترمذي (٢١٤٠)',
        sourceEn: 'Jami at-Tirmidhi (2140)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['سوء الخاتمة', 'ذنوب الخلوات', 'التسويف', 'ثبت قلبي على دينك'],
  },
  {
    num: 23,
    mirrorFile: '015.mp3',
    durationSec: 3657,
    durationLabel: '1:00:57',
    stage: 'resurrection',
    titleAr: 'هول المطلع: النفخ في الصور وتبدّل الأرض والسماوات',
    titleEn: 'Al-Waad Al-Haq (23): The Terror of the Uprising & Blowing of the Trumpet',
    subtitleAr: 'نفخة الصعق ونفخة البعث، وقيام الناس لرب العالمين، وزلزلة الساعة التي تذهل كل مرضعة عما أرضعت.',
    subtitleEn: 'The blasts of the Trumpet, cosmic upheaval, and mankind rising from their graves before the Lord of the Worlds.',
    paragraphsAr: [
      'ينتقل الدكتور عمر عبد الكافي من عالم القبر إلى المشهد الكوني الهائل: «هول المطلع»، حيث يأمر الله إسرافيل بالنفخ في الصور فتُصعق الخلائق وتُدكّ الجبال وتُطوى السماء كطيّ السجل للكتب.',
      'يصف نزول المطر الذي تنبت به الأجساد من عجب الذنب كما ينبت البقل، ثم النفخة الثانية للبعث فيقوم الناس من قبورهم ينظرون، حفاةً عراةً غُرلاً، في يوم مقداره خمسون ألف سنة.',
      'ويبيّن كيف يهوّن الله ذلك اليوم الطويل على المؤمنين الصادقين حتى يكون عليهم أخف من صلاة مكتوبة يصلونها في الدنيا.',
    ],
    keyPointsAr: [
      'إسرافيل عليه السلام ملتقم الصور منتظر الإذن الإلهي منذ خُلق.',
      'زلزلة الساعة وتبدل الأرض غير الأرض حقائق قطعية في القرآن.',
      'شدة اليوم تخفّ على المؤمن بقدر إخلاصه وتقواه في الدنيا.',
    ],
    summaryEn:
      'Depicts the Trumpet blasts, cosmic dissolution, and universal resurrection—contrasting the terror of the heedless with the ease granted to the faithful.',
    quranRefs: [Q.hajj1],
    hadiths: [
      {
        textAr: 'قال ﷺ: «كيف أنعم وقد التقم صاحب القرن القرن، وحنى جبهته وأصغى سمعه ينتظر أن يُؤمر أن ينفخ فينفخ».',
        sourceAr: 'سنن الترمذي (٢٤٣١)',
        sourceEn: 'Jami at-Tirmidhi (2431)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['هول المطلع', 'النفخ في الصور', 'البعث', 'زلزلة الساعة', 'إسرافيل'],
  },
  {
    num: 24,
    mirrorFile: '016.mp3',
    durationSec: 3327,
    durationLabel: '55:27',
    stage: 'judgment',
    titleAr: 'الحشر وأرض المحشر: دنوّ الشمس والسبعة الذين يظلهم الله',
    titleEn: 'Al-Waad Al-Haq (24): The Great Gathering & Shade of the Throne',
    subtitleAr: 'وصف أرض المحشر البيضاء النقية، ودنوّ الشمس قدر ميل، وتفاوت الناس في العرق، والأصناف السبعة تحت ظل العرش.',
    subtitleEn: 'The vast plain of gathering, the descending sun, and the seven categories sheltered under Allah’s Throne.',
    paragraphsAr: [
      'يأخذ الدكتور عمر عبد الكافي المستمعين إلى أرض المحشر؛ أرض بيضاء عفراء كقرصة النقي ليس فيها معلم لأحد، يجتمع فيها الأولون والآخرون من الإنس والجن وحتى الوحوش للقصاص العادل.',
      'يصف مشهد دنو الشمس من رؤوس الخلائق مقدار ميل فيغرق الناس في عرقهم على قدر أعمالهم، ثم يفتح باب الأمل العظيم بحديث السبعة الذين يظلهم الله في ظله يوم لا ظل إلا ظله.',
      'ويشرح كيف يجمع كل مؤمن اليوم عدداً من هذه الخصال السبع: كالصلاة في المساجد، وصدقة السر، وذكر الله خالياً، وعفة النفس، والحب في الله.',
    ],
    keyPointsAr: [
      'تفاوت الناس في العرق يوم المحشر مرتبط بميزان أعمالهم في الدنيا.',
      'المتصدق بالسر والباكي من خشية الله خالياً في أمان تحت ظل العرش.',
      'مَن أنظر معسراً أو وضع عنه أظله الله في ظله يوم القيامة.',
    ],
    summaryEn:
      'Describes the vast plain of Al-Mahshar, the intense closeness of the sun, and the actionable qualities of the seven groups sheltered beneath Allah’s shade.',
    quranRefs: [Q.kahf47],
    hadiths: [
      {
        textAr: 'قال ﷺ: «سبعة يظلهم الله في ظله يوم لا ظل إلا ظله: الإمام العادل، وشاب نشأ في عبادة ربه...».',
        sourceAr: 'صحيح البخاري (٦٦٠) وصحيح مسلم (١٠٣١)',
        sourceEn: 'Sahih al-Bukhari (660) & Sahih Muslim (1031)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['الحشر', 'أرض المحشر', 'ظل العرش', 'السبعة الذين يظلهم الله', 'دنو الشمس'],
  },
  {
    num: 25,
    mirrorFile: '017.mp3',
    durationSec: 3090,
    durationLabel: '51:30',
    stage: 'judgment',
    titleAr: 'الصراط: الجسر المنصوب على متن جهنم وتفاوت العابرين',
    titleEn: 'Al-Waad Al-Haq (25): Crossing the Bridge (Al-Sirat) Over Hellfire',
    subtitleAr: 'وصف الصراط وأوصاف الكلاليب والحسك، وسرعة مرور المؤمنين بحسب نور أعمالهم، ودعاء الأنبياء «اللهم سلّم».',
    subtitleEn: 'The Bridge stretched across Hellfire, believers crossing according to the light of their deeds, and the prophets’ prayer for safety.',
    paragraphsAr: [
      'يعرض الدكتور عمر عبد الكافي مشهد الصراط المنصوب على متن جهنم، أدقّ من الشعر وأحدّ من السيف، عليه كلاليب تخطف الناس بأعمالهم، وعند حافتيه الأمانة والرحم تشهدان لمن حفظهما أو ضيّعهما.',
      'يبيّن كيف يُعطى الناس أنوارهم على قدر أعمالهم في الظلمة التي تسبق الصراط؛ فمنهم من يمر كطرف العين، ومنهم كالبرق، وكالريح، وكأجاويد الخيل، ومنهم من يزحف زحفاً، بينما ينادي الأنبياء: «اللهم سلّم سلّم».',
      'ويربط بين الثبات على «الصراط المستقيم» المعنوي في الدنيا وبين الثبات والسرعة على «الصراط الحسي» يوم القيامة.',
    ],
    keyPointsAr: [
      'الثبات على الصراط الحسي يوم القيامة ثمرة الثبات على الصراط المستقيم اليوم.',
      'الأمانة وصلة الرحم تقفان على جنبتي الصراط شاهداً للمؤمن أو عليه.',
      'المشي إلى المساجد في الظلمات يورث النور التام يوم القيامة.',
    ],
    summaryEn:
      'Explains the Bridge of Sirat over Hellfire, how deeds supply light and speed across it, and how keeping trust and family ties ensures safe passage.',
    quranRefs: [Q.maryam71],
    hadiths: [
      {
        textAr: 'قال ﷺ: «وتُرسل الأمانة والرحم فتقومان جنبتي الصراط يميناً وشمالاً، فيمر أولكم كالبرق...».',
        sourceAr: 'صحيح مسلم (١٩٥)',
        sourceEn: 'Sahih Muslim (195)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['الصراط', 'جهنم', 'الكلاليب', 'الأمانة والرحم', 'النور يوم القيامة'],
  },
  {
    num: 26,
    mirrorFile: '018.mp3',
    durationSec: 3549,
    durationLabel: '59:09',
    stage: 'judgment',
    titleAr: 'الحوض المورود والشفاعة العظمى يوم القيامة',
    titleEn: 'Al-Waad Al-Haq (26): The Prophet’s Pool (Al-Hawd) & The Great Intercession',
    subtitleAr: 'أوصاف حوض النبي ﷺ ومن يشرب منه ومن يُذاد عنه، ومشهد الشفاعة العظمى في المقام المحمود.',
    subtitleEn: 'The splendor of the Prophet’s Pool, who drinks from it, and the Great Intercession when all humanity turns to Muhammad ﷺ.',
    paragraphsAr: [
      'يصف الدكتور عمر عبد الكافي النعمة الكبرى في حرّ المحشر: حوض سيدنا محمد ﷺ، طوله شهر وعرضه شهر، ماؤه أبيض من اللبن وأحلى من العسل، آنيته عدد نجوم السماء، من شرب منه شربة لم يظمأ بعدها أبداً.',
      'يحذّر من الموانع التي تذود بعض الناس عن الحوض كالابتداع في الدين وتغيير السنة وظلم العباد، ثم يعرض مشهد «الشفاعة العظمى» حين يستغيث الناس بآدم ثم نوح ثم إبراهيم وموسى وعيسى فيعتذرون جميعاً، حتى يأتوا محمداً ﷺ فيقول: «أنا لها».',
      'ويذكر أنواع الشفاعات الثابتة في السنة: شفاعته لأهل الجنة في دخولها، وشفاعته فيمن استحق النار من عصاة الموحدين، وشفاعة القرآن والصيام.',
    ],
    keyPointsAr: [
      'اتباع السنة واجتناب البدع والظلم مفتاح الورود على الحوض الشريف.',
      'الشفاعة لا تكون إلا بإذن الله ورضاه عن الشافع والمشفوع له.',
      'الصلاة على النبي ﷺ والدعاء له بالوسيلة بعد الأذان من أسباب نيل شفاعته.',
    ],
    summaryEn:
      'Describes the blessed Pool of Prophet Muhammad ﷺ and the scene of the Great Intercession, along with the deeds that qualify believers for both.',
    quranRefs: [Q.baqarah255],
    hadiths: [
      {
        textAr: 'قال ﷺ: «حوضي مسيرة شهر، ماؤه أبيض من اللبن وريحه أطيب من المسك وكيزانه كنجوم السماء، من شرب منها فلا يظمأ أبداً».',
        sourceAr: 'صحيح البخاري (٦٥٧٩) وصحيح مسلم (٢٢٩٢)',
        sourceEn: 'Sahih al-Bukhari (6579) & Sahih Muslim (2292)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['الحوض', 'الشفاعة العظمى', 'المقام المحمود', 'الوسيلة'],
  },
  {
    num: 27,
    durationSec: 4546,
    durationLabel: '1:15:46',
    stage: 'paradise-hell',
    titleAr: 'المبشّرون بالنار (١): الأصناف التي توعّدها الشرع بجهنم',
    titleEn: 'Al-Waad Al-Haq (27): Those Warned of Hellfire (Part 1)',
    subtitleAr: 'استعراض الأصناف المحذّرة في القرآن والسنة: المنافقون، والمتكبرون، والظلمة، وأكلة أموال الناس بالباطل.',
    subtitleEn: 'Categories explicitly warned of Hellfire in revelation: hypocrites, the arrogant, tyrants, and usurpers.',
    paragraphsAr: [
      'في هذا الجزء المطوّل من «الوعد الحق»، يتناول الدكتور عمر عبد الكافي موضوع «المبشّرون بالنار» من باب الإنذار القرآني: ﴿فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ﴾ ليحذر المسلم من صفات الهالكين.',
      'يتوقف أمام طوائف خطيرة ورد الوعيد الشديد فيها: المنافقون الذين يُبطنون الكفر ويُظهرون الإيمان، والمستكبرون الذين يردّون الحق ويحتقرون الناس، وقُطّاع الرحم، والظلمة الذين يأكلون أموال اليتامى والضعفاء.',
      'ويوضح أن المراد بذكر هذه الصفات أن يفحص كل إنسان نفسه ويطهرها منها قبل أن يلقى الله وفي صحيفته مظلمة لأحد.',
    ],
    keyPointsAr: [
      'الكِبر بطر الحق وغمط الناس، ولا يدخل الجنة من في قلبه مثقال ذرة من كبر.',
      'أكل أموال اليتامى والظلم من أعظم المهلكات التي توجب الوعيد.',
      'التوبة وردّ المظالم يمحوان آثار الوعيد برحمة الله الواسعة.',
    ],
    summaryEn:
      'Reviews key traits warned of Hellfire—hypocrisy, arrogance, injustice, and devouring the rights of orphans—as a mirror for urgent self-correction.',
    quranRefs: [Q.tahrim6],
    hadiths: [
      {
        textAr: 'قال ﷺ: «لا يدخل الجنة من كان في قلبه مثقال ذرة من كبر».',
        sourceAr: 'صحيح مسلم (٩١)',
        sourceEn: 'Sahih Muslim (91)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['المبشرون بالنار', 'المنافقون', 'الكبر', 'الظلم', 'جهنم'],
  },
  {
    num: 28,
    durationSec: 5301,
    durationLabel: '1:28:21',
    stage: 'paradise-hell',
    titleAr: 'المبشّرون بالنار (٢): أول ثلاثة تُسعّر بهم النار وآفات الرياء',
    titleEn: 'Al-Waad Al-Haq (28): Those Warned of Hellfire (Part 2) — Riyā’ & Insincerity',
    subtitleAr: 'تحليل حديث الثلاثة الذين تُسعّر بهم النار (المرائي بالعلم والجهاد والإنفاق)، وصنفان من أهل النار في آخر الزمان.',
    subtitleEn: 'Analyzing the Hadith of the first three cast into Hellfire due to showing off, plus warning signs of moral decay.',
    paragraphsAr: [
      'يقف الدكتور عمر عبد الكافي وقفة هزّت قلوب السلف قبل الخلف: حديث أبي هريرة رضي الله عنه في أول ثلاثة تُسعّر بهم النار يوم القيامة — عالم قرأ ليُقال عالم، ومنفق أنفق ليُقال جواد، ومقاتل قاتل ليُقال جريء.',
      'يبيّن الشيخ أن الإخلاص هو روح العمل الصالح، وأن الرياء والشرك الخفي يحولان أعظم القربات إلى وبال على صاحبها إذا أراد بهما وجه الناس لا وجه الله.',
      'كما يشرح الأصناف التي نبّه عليها النبي ﷺ في صحيح مسلم: الجبابرة الظالمون بسياطهم، والتبرّج السافر الذي يُفسد العفة، والغشاشون الذين يخونون الرعية.',
    ],
    keyPointsAr: [
      'الإخلاص شرط قبول كل عمل، والرياء يُحبط ثوابه ويجلب العقاب.',
      'تعهّد النية وتجديدها قبل العمل وأثناءه وبعده نجاة من الشرك الخفي.',
      'العفة والأمانة في الرعية والمسؤولية وقاية من وعيد النار.',
    ],
    summaryEn:
      'Deeply examines the famous Sahih Muslim warning against showing off (Riya’) in knowledge, charity, and bravery, emphasizing sincerity as the soul of every deed.',
    quranRefs: [Q.tahrim6],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن أول الناس يُقضى يوم القيامة عليه رجل استُشهد... ورجل تعلّم العلم... ورجل وسّع الله عليه...» لما فعلوا ذلك رياءً ليُقال.',
        sourceAr: 'صحيح مسلم (١٩٠٥)',
        sourceEn: 'Sahih Muslim (1905)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['المبشرون بالنار', 'الرياء', 'الإخلاص', 'أول من تسعر بهم النار'],
  },
  {
    num: 29,
    durationSec: 4478,
    durationLabel: '1:14:38',
    stage: 'paradise-hell',
    titleAr: 'دركات النار: أبوابها السبعة ومنازلها وعمق قعرها',
    titleEn: 'Al-Waad Al-Haq (29): The Seven Levels & Gates of Hellfire',
    subtitleAr: 'الفرق بين درجات الجنة ودركات النار، وأسماء النار السبعة، وقعرها الذي يهوي فيه الحجر سبعين خريفاً.',
    subtitleEn: 'The descending tiers and seven gates of Hellfire, its vast depth, and the lowest level reserved for hypocrites.',
    paragraphsAr: [
      'يوضح الدكتور عمر عبد الكافي الفارق اللغوي والقرآني الدقيق بين «درجات» الجنة الصاعدة علواً وكرامة، وبين «دركات» النار الهابطة سُفلاً وهواناً.',
      'يستعرض أبواب جهنم السبعة ﴿لَهَا سَبْعَةُ أَبْوَابٍ لِّكُلِّ بَابٍ مِّنْهُمْ جُزْءٌ مَّقْسُومٌ﴾ وأسماءها الواردة في القرآن: جهنم، ولظى، والحطمة، والسعير، وسقر، والجحيم، والهاوية، مبيناً أن المنافقين في الدرك الأسفل منها.',
      'ويشرح سعة النار وعمقها الهائل كما في حديث الحجر الذي أُلقي من شفيرها منذ سبعين خريفاً فما بلغ قعرها إلا حينها، تعظيماً للخشية من الله.',
    ],
    keyPointsAr: [
      'المنافقون في الدرك الأسفل من النار لخطرهم وخداعهم.',
      'أبواب الجنة ثمانية وأبواب النار سبعة دلالة على سبق رحمة الله غضبه.',
      'الاستجارة بالله من النار ثلاثاً سبب لأن تقول النار: «اللهم أجره من النار».',
    ],
    summaryEn:
      'Explains Hellfire’s seven gates, Quranic names, immense depth, and descending levels—noting that Paradise’s eight gates signify Allah’s overarching mercy.',
    quranRefs: [
      {
        surahNumber: 15,
        ayahNumber: 44,
        surahNameAr: 'الحجر',
        surahNameEn: 'Al-Hijr',
        ayahTextAr: 'لَهَا سَبْعَةُ أَبْوَابٍ لِّكُلِّ بَابٍ مِّنْهُمْ جُزْءٌ مَّقْسُومٌ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «هذا حجر رُمي به في النار منذ سبعين خريفاً فهو يهوي في النار الآن حتى انتهى إلى قعرها».',
        sourceAr: 'صحيح مسلم (٢٨٤٤)',
        sourceEn: 'Sahih Muslim (2844)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['دركات النار', 'أبواب جهنم السبعة', 'الدرك الأسفل', 'سقر'],
  },
  {
    num: 30,
    durationSec: 4652,
    durationLabel: '1:17:32',
    stage: 'paradise-hell',
    titleAr: 'وصف النار (١): وقودها وحرها وشدة غيظها وزفيرها',
    titleEn: 'Al-Waad Al-Haq (30): Description of Hellfire (Part 1) — Fuel & Intensity',
    subtitleAr: 'الإتيان بجهنم لها سبعون ألف زمام، ومقارنة نار الآخرة بنار الدنيا (تزيد عليها بـ ٦٩ جزءاً).',
    subtitleEn: 'Hellfire brought forward by seventy thousand reins, and its heat surpassing earthly fire sixty-nine fold.',
    paragraphsAr: [
      'يبدأ الدكتور عمر عبد الكافي السلسلة التفصيلية في وصف النار انطلاقاً من النصوص القرآنية والنبوية الصحيحة، مبيناً أن نار الدنيا على شدتها ليست إلا جزءاً واحداً من سبعين جزءاً من نار جهنم.',
      'يصف المشهد المهيب حين يُؤتى بجهنم يوم القيامة لها سبعون ألف زمام، مع كل زمام سبعون ألف ملك يجرّونها، ولها تغيّظ وزفير يُسمع من مكان بعيد.',
      'ويوضح حكمة القرآن من هذا الترهيب الصادق: أن يرتدع الظالم عن طغيانه ويلجأ المؤمن إلى طاعة الله والتوبة قبل أن يرى العذاب عياناً.',
    ],
    keyPointsAr: [
      'نار الدنيا تذكرة رحيمة بشدة نار الآخرة ليتقيها المؤمن بالعمل الصالح.',
      'وقود جهنم الناس والحجارة، وخزنتها ملائكة غلاظ شداد لا يعصون الله.',
      'اتقاء النار يكون ولو بشق تمرة أو كلمة طيبة خالصة لوجه الله.',
    ],
    summaryEn:
      'Describes the immense intensity, fuel, and roaring fury of Hellfire from Quran and Sahih Muslim, emphasizing charity and kindness as shields against it.',
    quranRefs: [Q.tahrim6],
    hadiths: [
      {
        textAr: 'قال ﷺ: «ناركم هذه جزء من سبعين جزءاً من نار جهنم».',
        sourceAr: 'صحيح البخاري (٣٢٦٥) وصحيح مسلم (٢٨٤٣)',
        sourceEn: 'Sahih al-Bukhari (3265) & Sahih Muslim (2843)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['وصف النار', 'سبعون ألف زمام', 'نار الدنيا', 'الزفير'],
  },
  {
    num: 31,
    durationSec: 4622,
    durationLabel: '1:17:02',
    stage: 'paradise-hell',
    titleAr: 'وصف النار (٢): طعام أهل النار وشرابهم ولباسهم',
    titleEn: 'Al-Waad Al-Haq (31): Description of Hellfire (Part 2) — Food, Drink & Garments',
    subtitleAr: 'شجرة الزقوم والضريع والغسلين، والحميم والصديد، وثياب القطران ومقاطع النار.',
    subtitleEn: 'The tree of Zaqqum, bitter thorns, boiling water, and garments of fire contrasted with earthly ingratitude.',
    paragraphsAr: [
      'يعرض الدكتور عمر عبد الكافي أوصاف طعام أهل النار وشرابهم ولباسهم كما جاءت في سورة الصافات والدخان والغاشية والحج: طعام من ضريع لا يسمن ولا يغني من جوع، وشجرة الزقوم التي تغلي في البطون كغلي الحميم.',
      'يبيّن كيف يكون شرابهم الحميم الذي يقطع الأمعاء، والمهل الذي يشوي الوجوه، ولباسهم سرابيل من قطران، جزاءً وفاقاً لمن كفر بنعم الله في الدنيا واستخدمها في معصيته.',
      'ويذكّر بشكر نعم الطعام والشراب واللباس اليوم وإطعام الفقراء والمساكين ليكون ذلك وقايةً من هذا المصير.',
    ],
    keyPointsAr: [
      'شكر النعم بالقلب واللسان والإنفاق يحفظ العبد من نقمة الآخرة.',
      'الجزاء من جنس العمل؛ فالمسرف في المحرمات يُقابل بنقيضها في جهنم.',
      'إطعام الطعام وسقي الماء من أعظم أسباب النجاة من حرّ الآخرة.',
    ],
    summaryEn:
      'Details Quranic descriptions of the food, drink, and garments of Hellfire, motivating gratitude for earthly provisions and feeding those in need.',
    quranRefs: [
      {
        surahNumber: 44,
        ayahNumber: 43,
        surahNameAr: 'الدخان',
        surahNameEn: 'Ad-Dukhan',
        ayahTextAr: 'إِنَّ شَجَرَتَ الزَّقُّومِ ۝ طَعَامُ الْأَثِيمِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «لو أن قطرة من الزقوم قُطرت في دار الدنيا لأفسدت على أهل الدنيا معايشهم، فكيف بمن يكون طعامه».',
        sourceAr: 'سنن الترمذي (٢٥٨٥)',
        sourceEn: 'Jami at-Tirmidhi (2585)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['وصف النار', 'شجرة الزقوم', 'الضريع', 'الحميم', 'القطران'],
  },
  {
    num: 32,
    durationSec: 4503,
    durationLabel: '1:15:03',
    stage: 'paradise-hell',
    titleAr: 'وصف النار (٣): ألوان العذاب الحسي والنفسي والحسرة والندم',
    titleEn: 'Al-Waad Al-Haq (32): Description of Hellfire (Part 3) — Physical & Psychological Agony',
    subtitleAr: 'تبديل الجلود، والسلاسل والأغلال، وأشد أنواع العذاب النفسي: الحجاب عن الله وندم «يا ليتني قدّمت لحياتي».',
    subtitleEn: 'Renewed skins, chains, and the deeper psychological anguish of being veiled from Allah and eternal regret.',
    paragraphsAr: [
      'يناقش الدكتور عمر عبد الكافي في الجزء الثالث من وصف النار الجمع بين العذاب الحسي (تبديل الجلود كلما نضجت، والسلاسل والأغلال، وأهون أهل النار عذاباً من يغلي دماغه من جمرتين في أخمص قدميه) وبين العذاب النفسي الأشد إيلاماً.',
      'يبيّن أن أعظم عذاب نفسي لأهل النار هو الإهانة والطرد والحجاب عن رب العالمين ﴿كَلَّا إِنَّهُمْ عَن رَّبِّهِمْ يَوْمَئِذٍ لَّمَحْجُوبُونَ﴾، وتمنّيهم لو كانوا تراباً أو لو ردّوا إلى الدنيا ليعملوا صالحاً.',
      'ويركز على نداء القرآن للغافلين أن «الحياة الحقيقية» هي الآخرة، فمن أدركها قبل موته فاز ونجا.',
    ],
    keyPointsAr: [
      'الحجاب عن الله تعالى أشدّ عقوبة على الكافرين من عذاب النار نفسه.',
      'أهون أهل النار عذاباً يظن أنه أشدهم عذاباً لشدة ما يجد.',
      'الندم اليوم توبة مقبولة، والندم يوم القيامة حسرة لا تُجدي.',
    ],
    summaryEn:
      'Explores both physical torments and the profound spiritual grief of being veiled from Allah, reminding listeners that repentance today turns regret into salvation.',
    quranRefs: [Q.nisa56],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن أهون أهل النار عذاباً من له نعلان وشراكان من نار يغلي منهما دماغه كما يغلي المرجل».',
        sourceAr: 'صحيح البخاري (٦٥٦٢) وصحيح مسلم (٢١٣)',
        sourceEn: 'Sahih al-Bukhari (6562) & Sahih Muslim (213)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['وصف النار', 'تبديل الجلود', 'أهون أهل النار عذابا', 'الحجاب عن الله'],
  },
  {
    num: 33,
    durationSec: 4678,
    durationLabel: '1:17:58',
    stage: 'paradise-hell',
    titleAr: 'وصف النار (٤): تخاصم أهل النار وخطبة الشيطان ونداء أهل الجنة',
    titleEn: 'Al-Waad Al-Haq (33): Description of Hellfire (Part 4) — Disputes & Satan’s Final Speech',
    subtitleAr: 'حوار الأتباع والملأ المستكبرين، وخطبة إبليس في سورة إبراهيم، ومناجاة أهل النار لخزنة جهنم.',
    subtitleEn: 'Mutual blame between leaders and followers, Satan’s disavowal in Surah Ibrahim, and pleas to Hell’s keepers.',
    paragraphsAr: [
      'يستحضر الدكتور عمر عبد الكافي المشاهد الحوارية المذهلة التي صوّرها القرآن الكريم داخل النار: تخاصم الضعفاء مع المستكبرين الذين أضلوهم، وتبرّؤ قرناء السوء بعضهم من بعض يوم يصبح الأخلاء أعداءً إلا المتقين.',
      'يقف وقفة بليغة عند خطبة الشيطان في سورة إبراهيم حين يتخلى عن أتباعه قائلاً: ﴿وَمَا كَانَ لِيَ عَلَيْكُم مِّن سُلْطَانٍ إِلَّا أَن دَعَوْتُكُمْ فَاسْتَجَبْتُمْ لِي ۖ فَلَا تَلُومُونِي وَلُومُوا أَنفُسَكُم﴾.',
      'ويبيّن الدرس العملي المباشر: اختيار الصحبة الصالحة، وعدم تقليد أهل الباطل تقليداً أعمى؛ لأن كل إنسان مسؤول وحده أمام الله عن اختياراته.',
    ],
    keyPointsAr: [
      'الشيطان لا يملك إجبار الإنسان بل يوسوس ويزين فقط.',
      'صحبة السوء تنقلب عداوة ولعناً يوم القيامة، وصحبة التقوى باقية.',
      'نداء أهل النار لمالك خازن جهنم يكشف ألم اليأس من الخروج للكافرين.',
    ],
    summaryEn:
      'Reflects on Quranic dialogues inside Hellfire—followers blaming corrupt leaders and Satan disowning those who obeyed him—highlighting personal moral accountability.',
    quranRefs: [
      {
        surahNumber: 14,
        ayahNumber: 22,
        surahNameAr: 'إبراهيم',
        surahNameEn: 'Ibrahim',
        ayahTextAr: 'وَقَالَ الشَّيْطَانُ لَمَّا قُضِيَ الْأَمْرُ إِنَّ اللَّهَ وَعَدَكُمْ وَعْدَ الْحَقِّ وَوَعَدتُّكُمْ فَأَخْلَفْتُكُمْ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «المرء على دين خليله فلينظر أحدكم من يخالل».',
        sourceAr: 'سنن أبي داود (٤٨٣٣) والترمذي (٢٣٧٨)',
        sourceEn: 'Sunan Abi Dawud (4833) & Jami at-Tirmidhi (2378)',
        gradeAr: 'حسن صحيح',
      },
    ],
    keywords: ['تخاصم أهل النار', 'خطبة الشيطان', 'صحبة السوء', 'مالك خازن النار'],
  },
  {
    num: 34,
    durationSec: 4581,
    durationLabel: '1:16:21',
    stage: 'paradise-hell',
    titleAr: 'وصف النار (٥): خروج عصاة الموحدين وذبح الموت بين الجنة والنار',
    titleEn: 'Al-Waad Al-Haq (34): Description of Hellfire (Part 5) — Exit of Sinful Believers & Slaughtering of Death',
    subtitleAr: 'الفرق بين خلود الكافرين وبين خروج عصاة الموحدين بشفاعة النبي ﷺ وبرحمة أرحم الراحمين، ومشهد ذبح الموت.',
    subtitleEn: 'Allah’s mercy releasing repentant/monotheist sinners from Fire, and Death brought as a ram and slaughtered for eternity.',
    paragraphsAr: [
      'يختم الدكتور عمر عبد الكافي حلقات وصف النار ببيان عقيدة أهل السنة الوسطية بين الوعد والوعيد: فالنار دار خلود أبدي للكافرين والمشركين، بينما عصاة الموحدين تحت مشيئة الله إن شاء غفر لهم وإن شاء عذبهم بقدر ذنوبهم ثم يخرجون منها.',
      'يروي المشهد المهيب لخروج آخر رجل من النار يدخل الجنة فيعطيه الله مثْل الدنيا وعشرة أمثالها، وشفاعة أرحم الراحمين فيمن كان في قلبه أدنى مثقال ذرة من إيمان.',
      'ويقف عند مشهد ذبح الموت في صورة كبش أملح بين الجنة والنار، ثم المنادي ينادي: «يا أهل الجنة خلود فلا موت، ويا أهل النار خلود فلا موت».',
    ],
    keyPointsAr: [
      'التوحيد الخالص أعظم نعمة تمنع الخلود الأبدي في النار.',
      'لا يعني خروج عصاة الموحدين التهاون في المعاصي؛ فإن لحظة واحدة في النار لا تُطاق.',
      'مشهد ذبح الموت يضاعف فرح أهل الجنة ويحسم الأبدية.',
    ],
    summaryEn:
      'Concludes the Hellfire lectures with the release of sinful monotheists through mercy and intercession, and the monumental scene where Death itself is slaughtered.',
    quranRefs: [
      {
        surahNumber: 4,
        ayahNumber: 48,
        surahNameAr: 'النساء',
        surahNameEn: 'An-Nisa',
        ayahTextAr: 'إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «يُؤتى بالموت كهيئة كبش أملح... فيُذبح ثم يقال: يا أهل الجنة خلود فلا موت، ويا أهل النار خلود فلا موت».',
        sourceAr: 'صحيح البخاري (٤٧٣٠) وصحيح مسلم (٢٨٤٩)',
        sourceEn: 'Sahih al-Bukhari (4730) & Sahih Muslim (2849)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['ذبح الموت', 'خروج الموحدين من النار', 'آخر من يدخل الجنة', 'الخلود'],
  },
  {
    num: 35,
    durationSec: 4079,
    durationLabel: '1:07:59',
    stage: 'paradise-hell',
    titleAr: 'مفاتيح الجنة: لا إله إلا الله وأسنان المفتاح من الأعمال الصالحة',
    titleEn: 'Al-Waad Al-Haq (35): The Keys to Paradise',
    subtitleAr: 'كيف تكون شهادة التوحيد مفتاح الجنة، وما أسنان هذا المفتاح من فرائض الإسلام وحسن الخلق والذكر؟',
    subtitleEn: 'La ilaha illa Allah as the key to Paradise, and the righteous obligations that form the teeth of that key.',
    paragraphsAr: [
      'يفتح الدكتور عمر عبد الكافي باب البشارة والأمل في حلقات الجنة بالحديث عن «مفاتيح الجنة»، مستشهداً بقول وهب بن منبه رحمه الله: «بلى، مفتاح الجنة لا إله إلا الله، ولكن ما من مفتاح إلا وله أسنان، فإن جئت بمفتاح له أسنان فُتح لك وإلا لم يُفتح لك».',
      'يستعرض الشيخ هذه الأسنان العملية من صحيح السنة: المحافظة على الصلوات الخمس، وبر الوالدين، وحفظ اللسان والفرج، وسلامة الصدر، والمداومة على الأذكار كآية الكرسي دبر كل صلاة.',
      'ويبيّن أن سلعة الله غالية، ولكن طريقها ميسّر لمن صدق الله وأقبل عليه بقلب سليم.',
    ],
    keyPointsAr: [
      'مفتاح الجنة كلمة التوحيد، وأسنانها الطاعات واجتناب المحرمات.',
      '«من يضمن لي ما بين لحييه وما بين رجليه أضمن له الجنة».',
      'أبواب الخير كثيرة ومتنوعة لتناسب قدرات كل مؤمن.',
    ],
    summaryEn:
      'Explores the Keys to Paradise: Tawhid paired with its “teeth” of daily prayers, guarded speech, honoring parents, and heartfelt sincerity.',
    quranRefs: [Q.zumar73],
    hadiths: [
      {
        textAr: 'قال ﷺ: «من يضمن لي ما بين لحييه وما بين رجليه أضمن له الجنة».',
        sourceAr: 'صحيح البخاري (٦٤٧٤)',
        sourceEn: 'Sahih al-Bukhari (6474)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['مفاتيح الجنة', 'لا إله إلا الله', 'أسباب دخول الجنة', 'حفظ اللسان'],
  },
  {
    num: 36,
    durationSec: 4563,
    durationLabel: '1:16:03',
    stage: 'paradise-hell',
    titleAr: 'أبواب الجنة الثمانية ومن يُدعى منها جميعاً',
    titleEn: 'Al-Waad Al-Haq (36): The Eight Gates of Paradise',
    subtitleAr: 'أسماء أبواب الجنة (الصلاة، الجهاد، الصدقة، الريان، الأيمن)، وسعتها، وقصة أبي بكر الصديق حين يُدعى من كلها.',
    subtitleEn: 'The eight named gates—Prayer, Charity, Al-Rayyan for fasting—and those honored to be called from all eight.',
    paragraphsAr: [
      'يصف الدكتور عمر عبد الكافي أبواب الجنة الثمانية وما بين مصراعي الباب الواحد مسيرة أربعين سنة أو كما بين مكة وهجر، ويأتي عليه يوم وهو كظيظ من الزحام.',
      'يفصّل أسماء الأبواب الثابتة في السنة: باب الصلاة، وباب الصدقة، وباب الجهاد، وباب الريان الخاص بالصائمين، وباب الأيمن للسبعين ألفاً الذين يدخلون الجنة بغير حساب ولا عذاب، وباب الوالد (أوسط أبواب الجنة).',
      'ويستشهد بقصة أبي بكر الصديق رضي الله عنه وبشارة النبي ﷺ له بأن يُدعى من جميع أبواب الجنة، وبحديث إسباغ الوضوء ثم قول الشهادتين الذي تُفتح به أبواب الجنة الثمانية.',
    ],
    keyPointsAr: [
      'لكل عبادة عظيمة باب خاص يُنادى منه أهلها تكريماً لهم.',
      'الجمع بين الصلاة والصيام والصدقة وعيادة المريض يفتح لصاحبه الأبواب كلها.',
      'بر الوالدين هو أوسط أبواب الجنة وخيرها.',
    ],
    summaryEn:
      'Describes the colossal scale and names of Paradise’s eight gates, the honor bestowed upon Abu Bakr (RA), and daily deeds that open all eight.',
    quranRefs: [Q.zumar73],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن في الجنة باباً يقال له الريان يدخل منه الصائمون يوم القيامة لا يدخل منه أحد غيرهم».',
        sourceAr: 'صحيح البخاري (١٨٩٦) وصحيح مسلم (١١٥٢)',
        sourceEn: 'Sahih al-Bukhari (1896) & Sahih Muslim (1152)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['أبواب الجنة', 'باب الريان', 'أبو بكر الصديق', 'السبعون ألفاً'],
  },
  {
    num: 37,
    durationSec: 4861,
    durationLabel: '1:21:01',
    stage: 'paradise-hell',
    titleAr: 'أهل الجنة: صفاتهم وصورتهم وتعارفهم وأول زمرة تدخلها',
    titleEn: 'Al-Waad Al-Haq (37): The People of Paradise — Their Beauty & Fellowship',
    subtitleAr: 'دخول أول زمرة وجوههم كالقمر ليلة البدر، وشبابهم الدائم، وطهارة قلوبهم من الغل، واجتماع الأحبة والذرية.',
    subtitleEn: 'The first radiant group entering Paradise, eternal youth, hearts cleansed of resentment, and joyful family reunions.',
    paragraphsAr: [
      'يصف الدكتور عمر عبد الكافي حال أهل الجنة عند دخولها: أول زمرة وجوههم على صورة القمر ليلة البدر، والتي تليها على أضوأ كوكب دري في السماء، يدخلون على صورة أبيهم آدم في شباب دائم لا يهرمون ولا يمرضون ولا يحزنون.',
      'يقف عند النعيم القلبي العظيم في قوله تعالى ﴿وَنَزَعْنَا مَا فِي صُدُورِهِم مِّنْ غِلٍّ إِخْوَانًا عَلَىٰ سُرُرٍ مُّتَقَابِلِينَ﴾، وكيف يجمع الله المؤمن بوالديه وزوجته وذريته الصالحة في الجنة تقرّ بهم عينه.',
      'ويبيّن أن أكثر أهل الجنة من الضعفاء المتواضعين والفقراء الصابرين وأهل القلوب النقية التي لا تحمل حقداً ولا حسداً.',
    ],
    keyPointsAr: [
      'أهل الجنة في شباب دائم وصحة تامة وأخوة صافية بلا غل ولا حسد.',
      'إلحاق الذرية المؤمنة بآبائها في الدرجات العلى من تمام فضل الله.',
      'سلامة الصدر للمسلمين من أبرز سمات أهل الجنة في الدنيا.',
    ],
    summaryEn:
      'Portrays the radiant appearance, eternal youth, pure brotherhood, and family reunions of the inhabitants of Paradise.',
    quranRefs: [
      {
        surahNumber: 15,
        ayahNumber: 47,
        surahNameAr: 'الحجر',
        surahNameEn: 'Al-Hijr',
        ayahTextAr: 'وَنَزَعْنَا مَا فِي صُدُورِهِم مِّنْ غِلٍّ إِخْوَانًا عَلَىٰ سُرُرٍ مُّتَقَابِلِينَ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن أول زمرة يدخلون الجنة على صورة القمر ليلة البدر، ثم الذين يلونهم على أشد كوكب دري في السماء إضاءة».',
        sourceAr: 'صحيح البخاري (٣٢٤٥) وصحيح مسلم (٢٨٣٤)',
        sourceEn: 'Sahih al-Bukhari (3245) & Sahih Muslim (2834)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['أهل الجنة', 'القمر ليلة البدر', 'سلامة الصدر', 'اجتماع الذرية'],
  },
  {
    num: 38,
    durationSec: 4012,
    durationLabel: '1:06:52',
    stage: 'paradise-hell',
    titleAr: 'نعيم الجنة: ما لا عين رأت ولا أذن سمعت ولا خطر على قلب بشر',
    titleEn: 'Al-Waad Al-Haq (38): The Eternal Bliss of Paradise',
    subtitleAr: 'قصور الجنة وأنهارها الأربعة وأشجارها، وسوق يوم الجمعة، وتجدّد النعيم وتزايد الجمال بلا ملل ولا انقطاع.',
    subtitleEn: 'Palaces of gold and silver, four rivers, eternal trees, and the Friday gathering of ever-increasing splendor.',
    paragraphsAr: [
      'يرسم الدكتور عمر عبد الكافي صورة مشرقة لنعيم الجنة مما صح به الكتاب والسنة: بناؤها لبنة من ذهب ولبنة من فضة وملاطها المسك الأذفر، وتحتها أنهار من ماء غير آسن ولبن وخمر لذة للشاربين وعسل مصفّى.',
      'يعرض أوصاف أشجارها كالشجرة التي يسير الراكب في ظلها مئة عام لا يقطعها، وطعام أهلها وثمارها الدانية، والغرف التي يُرى ظاهرها من باطنها أعدّها الله لمن أطاب الكلام وأطعم الطعام وأفشى السلام وصلى بالليل والناس نيام.',
      'ويبيّن أن كل ما ذُكر في الدنيا من أسماء نعيم الجنة إنما يوافق الدنيا في الاسم فقط، أما الحقيقة ففوق ما يخطر على قلب بشر.',
    ],
    keyPointsAr: [
      'أنهار الجنة الأربعة وقصورها وغرفها أعدت لأهل الطاعة والإحسان.',
      'أعظم ما يُذهب هموم الدنيا استحضار دوام نعيم الآخرة بلا انقطاع.',
      'المهر الحقيقي للجنة: طيب الكلام، وإطعام الطعام، وقيام الليل.',
    ],
    summaryEn:
      'Illustrates the rivers, palaces, shade trees, and boundless delights of Paradise, connecting them to practical daily virtues like gentle speech and night prayer.',
    quranRefs: [
      {
        surahNumber: 32,
        ayahNumber: 17,
        surahNameAr: 'السجدة',
        surahNameEn: 'As-Sajdah',
        ayahTextAr: 'فَلَا تَعْلَمُ نَفْسٌ مَّا أُخْفِيَ لَهُم مِّن قُرَّةِ أَعْيُنٍ جَزَاءً بِمَا كَانُوا يَعْمَلُونَ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال الله تعالى في الحديث القدسي: «أعددت لعبادي الصالحين ما لا عين رأت ولا أذن سمعت ولا خطر على قلب بشر».',
        sourceAr: 'صحيح البخاري (٣٢٤٤) وصحيح مسلم (٢٨٢٤)',
        sourceEn: 'Sahih al-Bukhari (3244) & Sahih Muslim (2824)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['نعيم الجنة', 'أنهار الجنة', 'قصور الجنة', 'ما لا عين رأت'],
  },
  {
    num: 39,
    durationSec: 4422,
    durationLabel: '1:13:42',
    stage: 'paradise-hell',
    titleAr: 'صفات عباد الرحمن — الفائزون بأعلى غرف الجنة',
    titleEn: 'Al-Waad Al-Haq (39): Qualities of the Servants of the Most Merciful',
    subtitleAr: 'البرنامج العملي للفوز بالغرفة في الجنة كما رسمته أواخر سورة الفرقان: التواضع، وقيام الليل، والاعتدال، والعفة، والصدق.',
    subtitleEn: 'The practical blueprint for earning the highest chambers of Paradise from Surah Al-Furqan (25:63–76).',
    paragraphsAr: [
      'في الحلقة قبل الأخيرة من «الوعد الحق»، يضع الدكتور عمر عبد الكافي بين يدي القارئ والمستمع خريطة الوصول إلى الجنة من خلال صفات «عباد الرحمن» في أواخر سورة الفرقان.',
      'يشرح الصفات الاثنتي عشرة التي استحق بها عباد الرحمن أعلى الغرف: التواضع والسكينة، والحلم عند أذى الجاهلين، وقيام الليل، والخوف من عذاب جهنم، والاعتدال في الإنفاق، والتوحيد وحفظ النفس والعفة، وتجنّب شهادة الزور، والتفاعل مع آيات الله، والدعاء بصلاح الأسرة والذرية.',
      'ويبيّن كيف تختتم الآيات بالجزاء الأوفى: ﴿أُولَٰئِكَ يُجْزَوْنَ الْغُرْفَةَ بِمَا صَبَرُوا وَيُلَقَّوْنَ فِيهَا تَحِيَّةً وَسَلَامًا﴾.',
    ],
    keyPointsAr: [
      'الدين أخلاق ومعاملة وعبادة متكاملة تتجلى في صفات عباد الرحمن.',
      'الدعاء بصلاح الزوج والذرية («ربنا هب لنا من أزواجنا وذرياتنا قرة أعين») منهج رباني.',
      'الصبر على الطاعة وعن المعصية هو الطريق الموصل لغرف الجنة.',
    ],
    summaryEn:
      'Unpacks the twelve noble traits of Ibad al-Rahman in Surah Al-Furqan—humility, forbearance, night prayer, balanced charity, and family devotion—leading to Paradise’s highest chambers.',
    quranRefs: [Q.furqan63],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن في الجنة غرفاً يُرى ظاهرها من باطنها وباطنها من ظاهرها، أعدّها الله لمن أطعم الطعام وألان الكلام وتابع الصيام وصلى بالليل والناس نيام».',
        sourceAr: 'سنن الترمذي (١٩٨٤)',
        sourceEn: 'Jami at-Tirmidhi (1984)',
        gradeAr: 'حسن صحيح',
      },
    ],
    keywords: ['عباد الرحمن', 'سورة الفرقان', 'الغرفة في الجنة', 'التواضع', 'قيام الليل'],
  },
  {
    num: 40,
    durationSec: 4205,
    durationLabel: '1:10:05',
    stage: 'paradise-hell',
    titleAr: 'رؤية الله تعالى في الجنة ورضوانه الأكبر — مسك الختام',
    titleEn: 'Al-Waad Al-Haq (40): Seeing Allah in Paradise & His Supreme Pleasure',
    subtitleAr: 'أعظم نعيم الجنة على الإطلاق: كشف الحجاب والنظر إلى وجه الله الكريم ورضوان الله الذي لا سخط بعده أبداً.',
    subtitleEn: 'The crowning bliss of eternity: lifting the veil to behold Allah’s Noble Countenance and receiving His eternal pleasure.',
    paragraphsAr: [
      'يختم الدكتور عمر عبد الكافي سلسلة «الوعد الحق» بأعظم مشهد في الوجود كله: يوم ينادي الله أهل الجنة «هل رضيتم؟» فيقولون وما لنا لا نرضى وقد بيّضت وجوهنا وأدخلتنا الجنة؟ فيقول: «أُحلّ عليكم رضواني فلا أسخط عليكم بعده أبداً».',
      'ثم يصف لحظة كشف الحجاب والنظر إلى وجه الله الكريم ﴿لِّلَّذِينَ أَحْسَنُوا الْحُسْنَىٰ وَزِيَادَةٌ﴾، فالزيادة هي النظر إلى وجه الله، وما أُعطوا شيئاً أحبّ إليهم من النظر إلى ربهم عز وجل حتى ينسوا في تلك اللحظة كل نعيم قبله.',
      'ويختم الشيخ بدعاء خاشع يجمع قلوب المستمعين على الشوق للقاء الله والعمل الصادق للفوز بالفردوس الأعلى برفقة النبي ﷺ.',
    ],
    keyPointsAr: [
      'النظر إلى وجه الله الكريم هو «الزيادة» وأعظم نعيم أهل الجنة.',
      'المحافظة على صلاتي الفجر والعصر في أوقاتهما من أعظم أسباب الفوز برؤية الله.',
      'رضوان الله تعالى أكبر من كل ما في الجنة من قصور وأنهار.',
    ],
    summaryEn:
      'Culminates Al-Waad Al-Haq with the highest bliss of Paradise: Allah’s eternal pleasure and lifting the veil for believers to behold His Noble Face.',
    quranRefs: [Q.qiyamah22],
    hadiths: [
      {
        textAr: 'قال ﷺ: «فُيكشف الحجاب، فما أُعطوا شيئاً أحبّ إليهم من النظر إلى ربهم عز وجل».',
        sourceAr: 'صحيح مسلم (١٨١)',
        sourceEn: 'Sahih Muslim (181)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['رؤية الله في الجنة', 'الزيادة', 'رضوان الله', 'مسك الختام', 'الوعد الحق'],
  },
];

export const KAFI_WAAD_EPISODES: SignsEpisode[] = WAAD_SEEDS.map((s) => {
  const numStr = String(s.num).padStart(2, '0');
  return {
    id: `kf-waad-${numStr}`,
    scholarId: 'kafi-akhira',
    order: s.num,
    seriesPart: SERIES_WAAD,
    stage: s.stage,
    titleAr: s.titleAr,
    titleEn: s.titleEn,
    subtitleAr: s.subtitleAr,
    subtitleEn: s.subtitleEn,
    durationSec: s.durationSec,
    durationLabel: s.durationLabel,
    audioUrl: `${WAAD_PRIMARY}/${numStr}_Al_Waad_Al_Haq.mp3`,
    fallbackAudioUrl: s.mirrorFile ? `${WAAD_MIRROR}/${s.mirrorFile}` : undefined,
    writtenParagraphsAr: s.paragraphsAr,
    keyPointsAr: s.keyPointsAr,
    summaryEn: s.summaryEn,
    quranRefs: s.quranRefs,
    hadiths: s.hadiths,
    sourceNoteAr: `الدكتور عمر عبد الكافي — سلسلة «الوعد الحق» — الحلقة (${s.num} من ٤٠)`,
    keywords: [...s.keywords, 'عمر عبد الكافي', 'الوعد الحق'],
  };
});
