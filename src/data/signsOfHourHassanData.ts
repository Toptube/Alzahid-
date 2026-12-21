import type { SignsEpisode, SignsHadithRef, SignsQuranRef, SignsStageTag } from './signsOfHourTypes';

const HASSAN_PRIMARY = 'https://archive.org/download/Ahdat-Nihaya-mp3';
const HASSAN_MIRROR = 'https://archive.org/download/sheikh-hassan';

interface HassanRawSeed {
  num: number;
  file: string;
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

const HASSAN_SEEDS: HassanRawSeed[] = [
  {
    num: 1,
    file: '1.mp3',
    durationSec: 3589,
    durationLabel: '59:49',
    stage: 'introduction',
    titleAr: 'المقدمة الأولى: الإيمان باليوم الآخر وأثره في استقامة الحياة',
    titleEn: 'Introduction (Part 1): Faith in the Last Day & Its Impact on Life',
    subtitleAr: 'منزلة الإيمان باليوم الآخر في العقيدة الإسلامية، ولماذا قرن الله الإيمان به بالإيمان بالله؟',
    subtitleEn: 'The central pillar of belief in the Last Day and how it anchors moral accountability.',
    paragraphsAr: [
      'يفتتح فضيلة الشيخ محمد حسان سلسلة «أحداث النهاية» بتأصيل عقدي متين حول ركن الإيمان باليوم الآخر، موضحاً أنه الركن الذي يضبط بوصلة الإنسان ويمنح حياته معنى وغايةً سامية تتجاوز متاع الدنيا الزائل.',
      'ويعرض الشيخ منهج أهل السنة والجماعة في تلقي أخبار الغيب وأشراط الساعة: التزام الكتاب العزيز وصحيح السنة النبوية، واجتناب الإسرائيليات والأحاديث الموضوعة والتكلف في تنزيل النصوص على وقائع غير متيقنة.',
    ],
    keyPointsAr: [
      'الإيمان باليوم الآخر يربّي الرقابة الذاتية ويمنع الظلم والغفلة.',
      'أخبار أشراط الساعة غيب محض لا يُؤخذ إلا من القرآن والسنة الصحيحة.',
      'معرفة أحداث النهاية غايتها الاستعداد بالعمل الصالح لا الفضول المعرفي المجرد.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan opens the 29-episode Ahdath Al-Nihaya series by grounding belief in the Last Day in authentic Quran and Sunnah methodology.',
    quranRefs: [
      {
        surahNumber: 2,
        ayahNumber: 4,
        surahNameAr: 'البقرة',
        surahNameEn: 'Al-Baqarah',
        ayahTextAr: 'وَبِالْآخِرَةِ هُمْ يُوقِنُونَ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ في تعريف الإيمان: «أن تؤمن بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وتؤمن بالقدر خيره وشره».',
        sourceAr: 'صحيح مسلم (٨)',
        sourceEn: 'Sahih Muslim (8)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['محمد حسان', 'أحداث النهاية', 'اليوم الآخر', 'العقيدة', 'المقدمة'],
  },
  {
    num: 2,
    file: '2-2.mp3',
    durationSec: 3408,
    durationLabel: '56:48',
    stage: 'introduction',
    titleAr: 'المقدمة الثانية: ضوابط فهم أشراط الساعة والمنهج النبوي في التحذير',
    titleEn: 'Introduction (Part 2): Rules for Understanding Signs of the Hour',
    subtitleAr: 'الفرق بين العلامات الصغرى والكبرى، وقواعد التثبّت في زمن الفتن والأخبار المتسارعة',
    subtitleEn: 'Distinguishing Minor from Major Signs and avoiding speculation in interpreting prophecies.',
    paragraphsAr: [
      'يستكمل الشيخ محمد حسان التأصيل المنهجي لدارسة أشراط الساعة، فيقسّمها إلى علامات صغرى وقعت وانقضت، وعلامات صغرى لا تزال تتكرر وتزداد، وعلامات كبرى عشر تتابع كخرزات عقدٍ انقطع سلكه.',
      'ويحذّر الشيخ من التسرع في إسقاط النصوص النبوية على أشخاص أو تواريخ معينة بلا برهان علمي، مؤكداً أن علم وقت الساعة استأثر الله به وحده.',
    ],
    keyPointsAr: [
      'تقسيم أشراط الساعة إلى صغرى (مضت ومستمرة) وكبرى عشر متتابعة.',
      'لا يجوز الجزم بموعد قيام الساعة أو تعيين زمن محدد لها.',
      'المؤمن الحق يجمع بين الوعي بالعلامات والثبات على العمل الصالح.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan outlines the scholarly classification of Minor and Major Signs and establishes sound principles to guard against sensationalist speculation.',
    quranRefs: [
      {
        surahNumber: 31,
        ayahNumber: 34,
        surahNameAr: 'لقمان',
        surahNameEn: 'Luqman',
        ayahTextAr: 'إِنَّ اللَّهَ عِندَهُ عِلْمُ السَّاعَةِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن قامت الساعة وفي يد أحدكم فسيلة، فإن استطاع أن لا يقوم حتى يغرسها فليغرسها».',
        sourceAr: 'مسند أحمد (١٢٩٨١) والأدب المفرد للبخاري',
        sourceEn: 'Musnad Ahmad & Al-Adab Al-Mufrad',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['ضوابط أشراط الساعة', 'العلامات الصغرى والكبرى', 'محمد حسان', 'أحداث النهاية'],
  },
  {
    num: 3,
    file: '3.mp3',
    durationSec: 3597,
    durationLabel: '59:57',
    stage: 'death-barzakh',
    titleAr: 'الموت: هادم اللذات والقيامة الصغرى لكل إنسان',
    titleEn: 'Death: The Destroyer of Pleasures & Each Person’s Minor Hour',
    subtitleAr: 'حقيقة الموت وسكراته، وحال النبي ﷺ والصحابة عند الاحتضار، وفضل الإكثار من ذكر الموت',
    subtitleEn: 'The reality of death, its agonies, and how remembering it softens hardened hearts.',
    paragraphsAr: [
      'يتحدث الشيخ محمد حسان بأسلوب مؤثّر عن الموت باعتباره أولى محطات النهاية والقيامة الصغرى لكل نفس، مستشهداً بقوله تعالى ﴿كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ﴾ ومذكّراً بأن الموت لا يستأذن صغيراً ولا كبيراً ولا صحيحاً ولا مريضاً.',
      'ويوضح الشيخ كيف أن تذكر الموت بالمنهج النبوي لا يورث الكآبة، بل يزيل الغرور ويوقظ العزم على التوبة وردّ المظالم وحسن الاستعداد للقاء الله.',
    ],
    keyPointsAr: [
      'الإكثار من ذكر الموت يرقّق القلب ويقطع طول الأمل الكاذب.',
      'سكرة الموت حق يمر به كل إنسان حتى الأنبياء رفعاً لدرجاتهم.',
      'الاستعداد للموت يكون بالتوبة النصوح وصلاح السريرة وردّ الحقوق.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan reflects on death as each soul’s personal Hour, explaining how mindful remembrance of mortality inspires repentance and sincerity.',
    quranRefs: [
      {
        surahNumber: 3,
        ayahNumber: 185,
        surahNameAr: 'آل عمران',
        surahNameEn: 'Aal-E-Imran',
        ayahTextAr: 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «أكثروا ذكر هاذم اللذات: يعني الموت».',
        sourceAr: 'سنن الترمذي (٢٣٠٧) والنسائي (١٨٢٤)',
        sourceEn: 'Jami at-Tirmidhi (2307) & An-Nasa’i (1824)',
        gradeAr: 'حسن صحيح',
      },
    ],
    keywords: ['الموت', 'هادم اللذات', 'سكرة الموت', 'محمد حسان', 'أحداث النهاية'],
  },
  {
    num: 4,
    file: '4.mp3',
    durationSec: 3620,
    durationLabel: '1:00:20',
    stage: 'death-barzakh',
    titleAr: 'خروج الروح: رحلة الروح المؤمنة والروح العاصية إلى السماء',
    titleEn: 'Departure of the Soul: The Journey of the Believer & Disbeliever',
    subtitleAr: 'شرح حديث البراء بن عازب العظيم في استقبال الملائكة لروح المؤمن عند الموت وفتح أبواب السماء لها',
    subtitleEn: 'Detailed exposition of the authentic Hadith of Al-Bara ibn Azib on the soul’s ascent.',
    paragraphsAr: [
      'يشرح الشيخ محمد حسان بتفصيل مؤثّر حديث البراء بن عازب رضي الله عنه في صفة قبض الروح؛ كيف تنزل ملائكة الرحمة بيض الوجوه كأن وجوههم الشمس معهم كفن من أكفان الجنة وحنوط من حنوط الجنة، فيجلسون من المؤمن مدّ البصر وتخرج روحه كما تسيل القطرة من في السقاء.',
      'ويقابل ذلك بحال الكافر والفاجر حين تنزع روحه نزعاً شاقاً وتغلق دونه أبواب السماء، ليعود بالسامع إلى سؤال المصير: على أي حال نرجو أن نلقى الله؟',
    ],
    keyPointsAr: [
      'الروح المؤمنة تُبشّر عند النزع بروح وريحان ورب راضٍ غير غضبان.',
      'تُفتح أبواب السماء لروح المؤمن وتُكتب في عليين ثم تُردّ إلى جسده لسؤال القبر.',
      'حسن الخاتمة ثمرة الاستقامة والصدق مع الله في السر والعلن.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan presents the renowned Hadith of Al-Bara ibn Azib detailing the angels’ reception of the righteous soul versus the wicked soul upon death.',
    quranRefs: [
      {
        surahNumber: 41,
        ayahNumber: 30,
        surahNameAr: 'فصلت',
        surahNameEn: 'Fussilat',
        ayahTextAr: 'تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ',
      },
    ],
    hadiths: [
      {
        textAr: 'عن البراء بن عازب رضي الله عنه أن النبي ﷺ قال: «إن العبد المؤمن إذا كان في انقطاع من الدنيا وإقبال من الآخرة نزل إليه ملائكة من السماء بيض الوجوه كأن وجوههم الشمس...».',
        sourceAr: 'مسند أحمد (١٨٥٣٤) وصححه الألباني',
        sourceEn: 'Musnad Ahmad (18534) — Authenticated Sahih',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['خروج الروح', 'البراء بن عازب', 'ملك الموت', 'الملائكة', 'محمد حسان'],
  },
  {
    num: 5,
    file: '5.mp3',
    durationSec: 3681,
    durationLabel: '1:01:21',
    stage: 'death-barzakh',
    titleAr: 'الجنازة والقبر: أول ليلة في القبر وسؤال الملكين',
    titleEn: 'The Funeral & The Grave: First Night & Questioning of the Two Angels',
    subtitleAr: 'نداء الجنازة «قدموني قدموني»، وتشييع الأهل والمال والعمل، وسؤال منكر ونكير',
    subtitleEn: 'The procession to the grave, what returns and what remains, and the three questions of Munkar and Nakir.',
    paragraphsAr: [
      'يصوّر الشيخ محمد حسان مشهد الجنازة وهي تُحمل على الأعناق، مذكّراً بالحديث الصحيح أن الميت يتبعه ثلاثة: أهله وماله وعمله، فيرجع اثنان ويبقى واحد — يرجع أهله وماله ويبقى عمله معه في ظلمة القبر.',
      'ثم يفصّل الشيخ أحداث أول ليلة في القبر: قرع نعال المشيعين عند انصرافهم، وقدوم الملكين منكر ونكير، والأسئلة الثلاثة الكبرى: من ربك؟ وما دينك؟ ومن نبيك؟ وكيف يثبت الله أهل الإيمان بالقول الثابت.',
    ],
    keyPointsAr: [
      'لا يبقى مع الإنسان في قبره إلا عمله الصالح وإخلاصه.',
      'الإجابة على أسئلة القبر ليست بحفظ اللسان بل بحقيقة الإيمان والعمل في الدنيا.',
      'القبر إما روضة من رياض الجنة أو حفرة من حفر النار.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan narrates the funeral journey and the first night in the grave, emphasizing that only righteous deeds accompany a person into the Barzakh.',
    quranRefs: [
      {
        surahNumber: 14,
        ayahNumber: 27,
        surahNameAr: 'إبراهيم',
        surahNameEn: 'Ibrahim',
        ayahTextAr: 'يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «يتبع الميت ثلاثة، فيرجع اثنان ويبقى معه واحد: يتبعه أهله وماله وعمله، فيرجع أهله وماله ويبقى عمله».',
        sourceAr: 'صحيح البخاري (٦٥١٤) وصحيح مسلم (٢٩٦٠)',
        sourceEn: 'Sahih al-Bukhari (6514) & Sahih Muslim (2960)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['الجنازة', 'القبر', 'سؤال الملكين', 'منكر ونكير', 'محمد حسان'],
  },
  {
    num: 6,
    file: '6.mp3',
    durationSec: 3416,
    durationLabel: '56:56',
    stage: 'death-barzakh',
    titleAr: 'أسباب عذاب القبر والمنجيات منه في الكتاب والسنة',
    titleEn: 'Causes of Punishment in the Grave & Its Protections',
    subtitleAr: 'التحذير من النميمة وعدم التنزه من البول والغيبة، وبيان المنجيات كسورة الملك والصلاة والصدقة',
    subtitleEn: 'Authentic warnings against tale-bearing and impurity, paired with remedies such as Surah Al-Mulk and charity.',
    paragraphsAr: [
      'يبيّن الشيخ محمد حسان أن عذاب القبر ونعيمه حق ثابت بالقرآن والسنة المتواترة، ويعرض الأسباب النبوية الصريحة لعذاب القبر؛ كالمشي بالنميمة، وعدم الاستنزاه من البول، والكذب الذي يبلغ الآفاق، وهجر القرآن بعد تعلمه، وأكل الربا والغلول.',
      'ثم يفتح باب الرجاء ببيان المنجيات من عذاب القبر: المحافظة على الصلاة، وقراءة سورة الملك كل ليلة، والصدقة الجارية، والرباط في سبيل الله، والاستعاذة بالله من عذاب القبر في كل صلاة.',
    ],
    keyPointsAr: [
      'الاستعاذة من عذاب القبر في التشهد الأخير سنة نبوية مؤكدة.',
      'معظم أسباب عذاب القبر ترجع إلى الاستهانة بصغائر اللسان والطهارة وحقوق العباد.',
      'المداومة على سورة تبارك (الملك) والعمل الصالح من أعظم المنجيات.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan enumerates the authentic causes of punishment in the grave alongside the spiritual shields prescribed by the Prophet ﷺ, including Surah Al-Mulk and sincere supplication.',
    quranRefs: [
      {
        surahNumber: 40,
        ayahNumber: 46,
        surahNameAr: 'غافر',
        surahNameEn: 'Ghafir',
        ayahTextAr: 'النَّارُ يُعْرَضُونَ عَلَيْهَا غُدُوًّا وَعَشِيًّا ۖ وَيَوْمَ تَقُومُ السَّاعَةُ أَدْخِلُوا آلَ فِرْعَوْنَ أَشَدَّ الْعَذَابِ',
      },
    ],
    hadiths: [
      {
        textAr: 'مرّ النبي ﷺ بقبرين فقال: «إنهما ليعذبان وما يعذبان في كبير: أما أحدهما فكان لا يستتر من البول، وأما الآخر فكان يمشي بالنميمة».',
        sourceAr: 'صحيح البخاري (٢١٨) وصحيح مسلم (٢٩٢)',
        sourceEn: 'Sahih al-Bukhari (218) & Sahih Muslim (292)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['عذاب القبر', 'المنجيات', 'النميمة', 'سورة الملك', 'محمد حسان'],
  },
  {
    num: 7,
    file: '7.mp3',
    durationSec: 3638,
    durationLabel: '1:00:38',
    stage: 'minor-signs',
    titleAr: 'بداية العلامات الصغرى: بعثة النبي ﷺ وانشقاق القمر وموته وفتح بيت المقدس',
    titleEn: 'Beginning of the Minor Signs: Prophetic Mission, Moon-Splitting & Jerusalem',
    subtitleAr: 'استعراض العلامات الصغرى الأولى التي وقعت وتحققت كما أخبر الصادق المصدوق ﷺ',
    subtitleEn: 'A historical review of the early Minor Signs already fulfilled exactly as foretold.',
    paragraphsAr: [
      'يبدأ الشيخ محمد حسان العرض المنهجي لعلامات الساعة الصغرى بدءاً بأعظمها: بعثة النبي ﷺ وموته الذي كان أعظم مصيبة ألمّت بالأمة، ثم انشقاق القمر، وفتح بيت المقدس في عهد عمر بن الخطاب رضي الله عنه، وطاعون عمواس، واستفاضة المال.',
      'ويبيّن الشيخ كيف أن تحقق هذه النبوءات حرفياً كما أخبر النبي ﷺ يزيد المؤمن يقيناً بصدق الرسالة واستعداداً لما بقي من أشراط.',
    ],
    keyPointsAr: [
      'بعثة النبي ﷺ وموته وفتح بيت المقدس وطاعون عمواس من العلامات التي تحققت يقيناً.',
      'تحقق العلامات السابقة برهان قاطع على صدق النبوة واقتراب ما بعدها.',
      'حديث عوف بن مالك في البخاري لخّص ست علامات كبرى بين يدي الساعة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan begins the chronological survey of the Minor Signs—from the Prophet’s mission and passing to the opening of Jerusalem and the plague of Amwas.',
    quranRefs: [
      {
        surahNumber: 54,
        ayahNumber: 1,
        surahNameAr: 'القمر',
        surahNameEn: 'Al-Qamar',
        ayahTextAr: 'اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ لعوف بن مالك: «اعدد ستاً بين يدي الساعة: موتي، ثم فتح بيت المقدس، ثم موتان يأخذ فيكم كقعاص الغنم، ثم استفاضة المال...».',
        sourceAr: 'صحيح البخاري (٣١٧٦)',
        sourceEn: 'Sahih al-Bukhari (3176)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['بداية العلامات الصغرى', 'فتح بيت المقدس', 'موت النبي', 'محمد حسان'],
  },
  {
    num: 8,
    file: '8.mp3',
    durationSec: 3515,
    durationLabel: '58:35',
    stage: 'minor-signs',
    titleAr: 'كثرة الفتن: فتن كقطع الليل المظلم والمخرج الشرعي منها',
    titleEn: 'Proliferation of Tribulations (Fitan) & the Path to Safety',
    subtitleAr: 'أنواع الفتن من شبهات وشهوات، وكيف يحفظ المسلم دينه حين يصبح الرجل مؤمناً ويمسي كافراً؟',
    subtitleEn: 'Understanding waves of moral and ideological trials and the Prophetic roadmap to steadfastness.',
    paragraphsAr: [
      'يشرح الشيخ محمد حسان ظاهرة «كثرة الفتن» التي تتلاحق كقطع الليل المظلم، حيث يلتبس الحق بالباطل وتكثر الشبهات والشهوات، فيبيع بعض الناس دينهم بعرض من الدنيا قليل.',
      'ويقدّم الشيخ روشتة النجاة النبوية عند اشتداد الفتن: المبادرة بالأعمال الصالحة، ولزوم العلم الشرعي والعلماء الربانيين، وكفّ اللسان واليد عن الدماء والأعراض، والإكثار من العبادة في الهرج.',
    ],
    keyPointsAr: [
      'العبادة في زمن الهرج والفتن لها أجر كهجرة إلى النبي ﷺ.',
      'الثبات في الفتن يحتاج إلى علم بصير وصحبة صالحة ودعاء صادق.',
      'الوقوع في الفتن يبدأ بالتساهل في الشبهات والجرأة على الدماء والأعراض.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan analyzes the Prophetic warnings about trials like patches of dark night and outlines how worship, sound knowledge, and restraint preserve faith.',
    quranRefs: [
      {
        surahNumber: 29,
        ayahNumber: 2,
        surahNameAr: 'العنكبوت',
        surahNameEn: 'Al-Ankabut',
        ayahTextAr: 'أَحَسِبَ النَّاسُ أَن يُتْرَكُوا أَن يَقُولُوا آمَنَّا وَهُمْ لَا يُفْتَنُونَ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «بادروا بالأعمال فتناً كقطع الليل المظلم، يصبح الرجل مؤمناً ويمسي كافراً، أو يمسي مؤمناً ويصبح كافراً، يبيع دينه بعرض من الدنيا».',
        sourceAr: 'صحيح مسلم (١١٨)',
        sourceEn: 'Sahih Muslim (118)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['كثرة الفتن', 'فتن كقطع الليل', 'العبادة في الهرج', 'محمد حسان'],
  },
  {
    num: 9,
    file: '9.mp3',
    durationSec: 3648,
    durationLabel: '1:00:48',
    stage: 'minor-signs',
    titleAr: 'ضياع الأمانة وإسناد الأمر إلى غير أهله',
    titleEn: 'Loss of Trust (Amanah) & Entrusting Authority to the Unqualified',
    subtitleAr: 'المعنى الواسع للأمانة في الدين والعمل والأسرة والولاية، ومتى تُرفع الأمانة من قلوب الرجال؟',
    subtitleEn: 'How the gradual erosion of integrity in personal, family, and public life signals the Hour.',
    paragraphsAr: [
      'يعرض الشيخ محمد حسان حديث البخاري الشهير حين سأل الأعرابي النبي ﷺ: متى الساعة؟ فأجابه ﷺ: «إذا ضُيّعت الأمانة فانتظر الساعة»، فسأله: كيف إضاعتها؟ قال: «إذا وُسّد الأمر إلى غير أهله فانتظر الساعة».',
      'ويبين الشيخ أن الأمانة تشمل أمانة العقيدة والعبادة، وأمانة الوظيفة والعمل والإتقان، وأمانة الزوجية وتربية الأبناء، وأمانة الكلمة والإعلام، مستشهداً بحديث حذيفة في رفع الأمانة من جذر القلوب شيئاً فشيئاً.',
    ],
    keyPointsAr: [
      'إسناد المناصب والمسؤوليات لغير الأكفاء والأمناء من أوضح علامات الساعة.',
      'الأمانة لا تنحصر في الودائع المالية بل تشمل كل مسؤولية يُسأل عنها العبد.',
      'المؤمن الصادق يؤدي الأمانة حتى إلى من خانه.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan explores the Prophetic Hadith equating the loss of Amanah and misplaced authority with the approach of the Hour across religious, civic, and family life.',
    quranRefs: [
      {
        surahNumber: 4,
        ayahNumber: 58,
        surahNameAr: 'النساء',
        surahNameEn: 'An-Nisa',
        ayahTextAr: 'إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إذا ضُيّعت الأمانة فانتظر الساعة» قال: كيف إضاعتها يا رسول الله؟ قال: «إذا أُسند الأمر إلى غير أهله فانتظر الساعة».',
        sourceAr: 'صحيح البخاري (٦٤٩٦)',
        sourceEn: 'Sahih al-Bukhari (6496)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['ضياع الأمانة', 'إسناد الأمر لغير أهله', 'الأمانة', 'محمد حسان'],
  },
  {
    num: 10,
    file: '10.mp3',
    durationSec: 3631,
    durationLabel: '1:00:31',
    stage: 'minor-signs',
    titleAr: 'كثرة القتل (الهرج) وانتشار الزنا والفواحش',
    titleEn: 'Widespread Killing (Harj) & Normalization of Immorality',
    subtitleAr: 'تحريم الدماء المعصومة في الإسلام، وخطر استهانة الناس بالقتل والفاحشة في آخر الزمان',
    subtitleEn: 'The sanctity of human life and chastity in Islam contrasted with end-times moral breakdown.',
    paragraphsAr: [
      'يتناول الشيخ محمد حسان علامتين خطيرتين من أشراط الساعة الصغرى: كثرة القتل حتى لا يدري القاتل فيمَ قتل ولا المقتول فيمَ قُتل، وفشوّ الزنا واستباحته بعد أن كان يُستخفى به.',
      'ويبرز الشيخ حرمة الدم المسلم والإنساني المعصوم في الشريعة، ويبيّن الآثار المدمرة لانتشار الفواحش على الأسر والمجتمعات والأمراض التي لم تكن في الأسلاف.',
    ],
    keyPointsAr: [
      'لزوال الدنيا أهون عند الله من قتل امرئ مسلم بغير حق.',
      'انتشار الفواحش والمجاهرة بها يورث الأوبئة ويمحق البركة من المجتمعات.',
      'حفظ الشباب بالزواج والعفة وغض البصر واجب شرعي ومجتمعي.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan addresses two sobering Minor Signs—senseless bloodshed and widespread immorality—and highlights Islam’s safeguards for life and family honor.',
    quranRefs: [
      {
        surahNumber: 17,
        ayahNumber: 32,
        surahNameAr: 'الإسراء',
        surahNameEn: 'Al-Isra',
        ayahTextAr: 'وَلَا تَقْرَبُوا الزِّنَا ۖ إِنَّهُ كَانَ فَاحِشَةً وَسَاءَ سَبِيلًا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «والذي نفسي بيده، لا تذهب الدنيا حتى يأتي على الناس يوم لا يدري القاتل فيم قتل، ولا المقتول فيم قُتل».',
        sourceAr: 'صحيح مسلم (٢٩٠٨)',
        sourceEn: 'Sahih Muslim (2908)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['كثرة القتل', 'الهرج', 'الزنا', 'الفواحش', 'محمد حسان'],
  },
  {
    num: 11,
    file: '11.mp3',
    durationSec: 3636,
    durationLabel: '1:00:36',
    stage: 'minor-signs',
    titleAr: 'هل للقاتل والزاني توبة؟ سعة رحمة الله وشروط التوبة النصوح',
    titleEn: 'Is There Repentance for Major Sins? Allah’s Boundless Mercy',
    subtitleAr: 'الجمع بين الترهيب من الكبائر وبشرى «قل يا عبادي الذين أسرفوا على أنفسهم لا تقنطوا من رحمة الله»',
    subtitleEn: 'Balancing strict warnings against major sins with the wide-open door of sincere repentance.',
    paragraphsAr: [
      'يخصص الشيخ محمد حسان هذه الحلقة كاملة لفتح باب الأمل والرجاء لكل من وقع في كبائر الذنوب، فيشرح خلاف العلماء والراجح الصحيح في قبول توبة القاتل والزاني وكل عاصٍ صدق في رجوعه إلى الله، مستدلاً بقصة قاتل المائة نفس في الصحيحين.',
      'ويفصّل الشيخ شروط التوبة النصوح: الإقلاع عن الذنب، والندم الصادق، والعزم على عدم العودة، وردّ الحقوق إلى أصحابها، مع تبديل السيئات حسنات لأهل الصدق والاستقامة.',
    ],
    keyPointsAr: [
      'باب التوبة مفتوح مهما عظمت الذنوب ما لم تبلغ الروح الحلقوم أو تطلع الشمس من مغربها.',
      'القنوط من رحمة الله من أعظم مداخل الشيطان لإبعاد العبد عن الإصلاح.',
      'قصة قاتل المائة نفس برهان نبوي خالد على سعة رحمة الله بالتائبين.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan dedicates a full episode to hope and sincere repentance, demonstrating from the Quran and the Hadith of the man who killed ninety-nine souls that Allah forgives all sins.',
    quranRefs: [
      {
        surahNumber: 39,
        ayahNumber: 53,
        surahNameAr: 'الزمر',
        surahNameEn: 'Az-Zumar',
        ayahTextAr: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن الله يبسط يده بالليل ليتوب مسيء النهار، ويبسط يده بالنهار ليتوب مسيء الليل، حتى تطلع الشمس من مغربها».',
        sourceAr: 'صحيح مسلم (٢٧٥٩)',
        sourceEn: 'Sahih Muslim (2759)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['التوبة', 'الرحمة', 'الزمر', 'قاتل المائة نفس', 'محمد حسان'],
  },
  {
    num: 12,
    file: '12.mp3',
    durationSec: 3618,
    durationLabel: '1:00:18',
    stage: 'minor-signs',
    titleAr: 'عقوق الوالدين وقطيعة الرحم من علامات آخر الزمان',
    titleEn: 'Disobedience to Parents & Severing Kinship Ties',
    subtitleAr: 'شرح علامة «أن تلد الأمة ربتها» وإدناء الصديق وإقصاء الأب، وبرّ الوالدين كأعظم أبواب الجنة',
    subtitleEn: 'Examining the Prophetic sign of disrespecting parents alongside the unmatched virtue of filial piety.',
    paragraphsAr: [
      'يعالج الشيخ محمد حسان علامة خطيرة تتفشى في المجتمعات المعاصرة: عقوق الوالدين وجفاء الأبناء وإقصاء الأب والأم وتفضيل الصديق والرفيق عليهما، مستشهداً بحديث جبريل «أن تلد الأمة ربتها» وما ورد في صور العقوق في آخر الزمان.',
      'ويذكّر الشيخ بمكانة برّ الوالدين التي قرنها الله بالتوحيد مباشرة، وبفضل الأم ومكانتها العظمى، وكيف يكون البرّ سبباً في تفريج الكربات واستجابة الدعوات ودخول الجنة.',
    ],
    keyPointsAr: [
      'عقوق الوالدين من أكبر الكبائر ومن أبرز علامات فساد القلوب في آخر الزمان.',
      'قرن الله الإحسان للوالدين بعبادته وحده دلالةً على عظم حقهما.',
      'برّ الوالدين لا ينقطع بموتهما بل يستمر بالدعاء والصدقة وصلة أهل ودهما.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan examines filial ingratitude as a widespread Minor Sign and calls listeners back to honoring mothers and fathers as a direct gateway to Paradise.',
    quranRefs: [
      {
        surahNumber: 17,
        ayahNumber: 23,
        surahNameAr: 'الإسراء',
        surahNameEn: 'Al-Isra',
        ayahTextAr: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «رغم أنفه، ثم رغم أنفه، ثم رغم أنفه» قيل: من يا رسول الله؟ قال: «من أدرك والديه عند الكبر أحدهما أو كليهما ثم لم يدخل الجنة».',
        sourceAr: 'صحيح مسلم (٢٥٥١)',
        sourceEn: 'Sahih Muslim (2551)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['عقوق الوالدين', 'بر الوالدين', 'قطيعة الرحم', 'محمد حسان'],
  },
  {
    num: 13,
    file: '13.mp3',
    durationSec: 3548,
    durationLabel: '59:08',
    stage: 'minor-signs',
    titleAr: 'الفحش والتفاحش وسوء الجوار وقطيعة الأرحام',
    titleEn: 'Vulgarity, Bad Neighborliness & Breakdown of Social Mercy',
    subtitleAr: 'كيف نبّه النبي ﷺ إلى انحدار الذوق العام واللسان وسوء الجوار كإحدى أمارات قرب الساعة؟',
    subtitleEn: 'How the decay of speech, manners, and neighborly kindness reflects prophetic warnings.',
    paragraphsAr: [
      'يتوقف الشيخ محمد حسان عند الحديث النبوي الصحيح الذي يربط قيام الساعة بظهور «الفحش والتفاحش وقطيعة الرحم وسوء الجوار»، مبيناً أن الفحش هو البذاءة في القول والفعل، والتفاحش هو تكلّف البذاءة والتفاخر بها في المجالس ووسائل النشر.',
      'ويبيّن الشيخ كيف بنى الإسلام مجتمعاً متراحماً قوامه الحياء وحسن الجوار وصلة الرحم، فإذا تآكلت هذه القيم فقدت الأمة تماسكها.',
    ],
    keyPointsAr: [
      'المؤمن ليس بالطعان ولا اللعان ولا الفاحش ولا البذيء.',
      'إيذاء الجار وقطيعة الرحم من أعظم أسباب حرمان البركة ودخول النار.',
      'إحياء خُلق الحياء والكلمة الطيبة جهاد خلقي في زمن التفاحش.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan discusses the Prophetic signs of deliberate vulgarity, broken kinship, and mistreatment of neighbors, contrasting them with Islamic modesty and mercy.',
    quranRefs: [
      {
        surahNumber: 4,
        ayahNumber: 36,
        surahNameAr: 'النساء',
        surahNameEn: 'An-Nisa',
        ayahTextAr: 'وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «لا تقوم الساعة حتى يظهر الفحش والتفاحش، وقطيعة الرحم، وسوء المجاورة».',
        sourceAr: 'مسند أحمد (٦٥١٤) وصححه أحمد شاكر والألباني',
        sourceEn: 'Musnad Ahmad (6514) — Sahih',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['الفحش والتفاحش', 'سوء الجوار', 'الأخلاق', 'محمد حسان'],
  },
  {
    num: 14,
    file: '14.mp3',
    durationSec: 3519,
    durationLabel: '58:39',
    stage: 'minor-signs',
    titleAr: 'الكذب وشهادة الزور وكتمان شهادة الحق وانتشار القلم',
    titleEn: 'Widespread Lying, False Testimony & Concealing Truth',
    subtitleAr: 'انقلاب المعايير في آخر الزمان: تصديق الكاذب وتكذيب الصادق وشيوع شهادة الزور',
    subtitleEn: 'The inversion of truth in late times: false witness, rumors, and distrust of the honest.',
    paragraphsAr: [
      'يتحدث الشيخ محمد حسان عن سنوات خدّاعات يُصدّق فيها الكاذب ويُكذّب فيها الصادق، ويُؤتمن فيها الخائن ويُخوّن فيها الأمين، مع انتشار شهادة الزور وكتمان شهادة الحق التي حذّر منها النبي ﷺ كإحدى أشراط الساعة.',
      'ويربط الشيخ ذلك بواقع الإعلام والشائعات المعاصرة التي تنقل الكذب في ثوانٍ عبر الآفاق دون تثبّت، مؤكداً واجب الصدق والتبين في كل خبر وشهادة.',
    ],
    keyPointsAr: [
      'شهادة الزور من أكبر الكبائر وأشدها ظلماً وتضييعاً للحقوق.',
      'التثبّت قبل نقل الأخبار فريضة قرآنية تحمي المجتمع من الفتن.',
      'الصدق يهدي إلى البر والبر يهدي إلى الجنة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan warns against the end-times spread of falsehood, perjury, and unverified rumors, emphasizing verification and honesty as core Islamic duties.',
    quranRefs: [
      {
        surahNumber: 22,
        ayahNumber: 30,
        surahNameAr: 'الحج',
        surahNameEn: 'Al-Hajj',
        ayahTextAr: 'فَاجْتَنِبُوا الرِّجْسَ مِنَ الْأَوْثَانِ وَاجْتَنِبُوا قَوْلَ الزُّورِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن بين يدي الساعة تسليم الخاصة، وفشوّ التجارة... وظهور شهادة الزور وكتمان شهادة الحق، وظهور القلم».',
        sourceAr: 'مسند أحمد (٣٨٧٠) وصححه الألباني',
        sourceEn: 'Musnad Ahmad (3870) — Sahih',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['الكذب', 'شهادة الزور', 'سنوات خداعات', 'محمد حسان'],
  },
  {
    num: 15,
    file: '15.mp3',
    durationSec: 3662,
    durationLabel: '1:01:02',
    stage: 'minor-signs',
    titleAr: 'تقارب الزمان ونقص العمل وإلقاء الشحّ',
    titleEn: 'Compression of Time, Decline of Deeds & Spread of Greed',
    subtitleAr: 'لماذا تمر السنوات والشهور اليوم كأنها أيام؟ وما معنى نزع البركة من الأوقات والأعمال؟',
    subtitleEn: 'Why years now feel like months: analyzing the loss of Barakah in time and rising materialism.',
    paragraphsAr: [
      'يشرح الشيخ محمد حسان علامة «تقارب الزمان» في الحديث الصحيح: «فتكون السنة كالشهر، والشهر كالجمعة، والجمعة كاليوم، واليوم كالساعة»، ويعرض أقوال العلماء في معناه: نزع البركة من الوقت، وتقارب المسافات والاتصالات الحديثة، وقلة الإنجاز والعمل الصالح.',
      'كما يبيّن خطورة «إلقاء الشح» أي البخل المستحكم والأثرة التي تمنع الناس من البذل والصدقة والتكافل.',
    ],
    keyPointsAr: [
      'تقارب الزمان يشمل نزع البركة من الوقت وتسارع إيقاع الحياة بلا طمأنينة.',
      'استثمار الوقت في الذكر والقرآن والعمل النافع يعيد للوقت بركته.',
      'مقاومة الشحّ بالصدقة والإيثار من أسباب فلاح النفس.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan explains the Prophetic sign of time passing rapidly alongside declining righteous action and spreading greed, showing how Barakah is restored.',
    quranRefs: [
      {
        surahNumber: 103,
        ayahNumber: 1,
        surahNameAr: 'العصر',
        surahNameEn: 'Al-Asr',
        ayahTextAr: 'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «يتقارب الزمان، وينقص العمل، ويُلقى الشح، وتظهر الفتن، ويكثر الهرج».',
        sourceAr: 'صحيح البخاري (٦٠٣٧)',
        sourceEn: 'Sahih al-Bukhari (6037)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['تقارب الزمان', 'الشح', 'بركة الوقت', 'محمد حسان'],
  },
  {
    num: 16,
    file: '16.mp3',
    durationSec: 3608,
    durationLabel: '1:00:08',
    stage: 'minor-signs',
    titleAr: 'جملة من أشراط الساعة الصغرى: التطاول في البنيان، تقارب الأسواق، انحسار الفرات',
    titleEn: 'Cluster of Minor Signs: Tall Buildings, Connected Markets & the Euphrates',
    subtitleAr: 'وقفات علمية دقيقة مع التطاول في البنيان وعودة أرض العرب مروجاً وأنهاراً وانحسار الفرات عن جبل من ذهب',
    subtitleEn: 'A scholarly survey of towering skyscrapers, globalized markets, Arabia’s greenery, and the Euphrates.',
    paragraphsAr: [
      'يستعرض الشيخ محمد حسان مجموعة بارزة من أشراط الساعة الصغرى المتعلقة بالعمران والاقتصاد والبيئة: تطاول الحفاة العراة رعاء الشاء في البنيان، وتقارب الأسواق، وكثرة الزلازل، وموت الفجأة، وعودة أرض العرب مروجاً وأنهاراً، وانحسار نهر الفرات عن جبل من ذهب يقتتل عليه الناس وينهى النبي ﷺ عن أخذ شيء منه.',
      'ويبيّن الشيخ أن كل هذه العلامات شواهد حسية مبهرة على صدق الوحي النبوي في زماننا المعاصر.',
    ],
    keyPointsAr: [
      'التطاول في البنيان وتقارب الأسواق تحققا بصورة مذهلة في العصر الحديث.',
      'النهي النبوي الصريح عن الاقتتال على ذهب الفرات حفظاً للدماء.',
      'كثرة موت الفجأة تذكير يومي بأن الأجل لا ينتظر مرضاً ولا شيخوخة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan reviews iconic Minor Signs visible in the modern age—competing in tall buildings, interconnected global markets, sudden deaths, and the future uncovering of the Euphrates.',
    quranRefs: [
      {
        surahNumber: 47,
        ayahNumber: 18,
        surahNameAr: 'محمد',
        surahNameEn: 'Muhammad',
        ayahTextAr: 'فَهَلْ يَنظُرُونَ إِلَّا السَّاعَةَ أَن تَأْتِيَهُم بَغْتَةً ۖ فَقَدْ جَاءَ أَشْرَاطُهَا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «لا تقوم الساعة حتى يحسر الفرات عن جبل من ذهب، يقتتل الناس عليه، فيُقتل من كل مائة تسعة وتسعون... فمن حضره فلا يأخذ منه شيئاً».',
        sourceAr: 'صحيح البخاري (٧١١٩) وصحيح مسلم (٢٨٩٤)',
        sourceEn: 'Sahih al-Bukhari (7119) & Sahih Muslim (2894)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['التطاول في البنيان', 'انحسار الفرات', 'موت الفجأة', 'أشراط الساعة الصغرى', 'محمد حسان'],
  },
  {
    num: 17,
    file: '17.mp3',
    durationSec: 3338,
    durationLabel: '55:38',
    stage: 'minor-signs',
    titleAr: 'انتشار الربا وشرب الخمر وتسميتها بغير اسمها',
    titleEn: 'Spread of Usury (Riba) & Renaming Intoxicants',
    subtitleAr: 'تحذير النبي ﷺ من زمن لا يبالي فيه المرء أمن حلال أخذ المال أم من حرام، وتزيين المحرمات بأسماء براقة',
    subtitleEn: 'Prophetic warnings about indifferent earnings, normalized interest, and rebranding forbidden substances.',
    paragraphsAr: [
      'يبيّن الشيخ محمد حسان خطورة انتشار الربا والتعاملات المحرمة التي أخبر عنها النبي ﷺ أنه لا يبقى أحد إلا أكله أو أصابه من غباره، إلى جانب استحلال الخمر والمعازف وتسميتها بغير اسمها لتمريرها في أوساط المسلمين.',
      'ويشدّد الشيخ على أن تغيير الأسماء لا يغيّر الحقائق الشرعية؛ فالربا ربا ولو سُمّي فائدة، والخمر خمر ولو سُمّيت مشروباً روحياً، وطيب المطعم شرط لقبول الدعاء.',
    ],
    keyPointsAr: [
      'تحري الحلال وطيب المطعم أساس إجابة الدعاء وبركة المال والذرية.',
      'تسمية المحرمات بأسماء جذابة لا يرفع حرمتها عند الله.',
      'الربا مؤذن بحرب من الله ورسوله ويمحق بركة الاقتصاد.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan discusses the Minor Signs of rampant usury and rebranded intoxicants, emphasizing lawful earnings as the foundation of answered prayers.',
    quranRefs: [
      {
        surahNumber: 2,
        ayahNumber: 278,
        surahNameAr: 'البقرة',
        surahNameEn: 'Al-Baqarah',
        ayahTextAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِن كُنتُم مُّؤْمِنِينَ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «ليأتين على الناس زمان لا يبالي المرء بما أخذ المال، أمن حلال أم من حرام».',
        sourceAr: 'صحيح البخاري (٢٠٨٣)',
        sourceEn: 'Sahih al-Bukhari (2083)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['الربا', 'الخمر', 'المال الحلال', 'تسميتها بغير اسمها', 'محمد حسان'],
  },
  {
    num: 18,
    file: '18.mp3',
    durationSec: 3684,
    durationLabel: '1:01:24',
    stage: 'minor-signs',
    titleAr: 'رفع العلم وقبض العلماء وكثرة الجهل وتصدر الجهال للفتوى',
    titleEn: 'Lifting of Knowledge, Passing of Scholars & Ignorant Leadership',
    subtitleAr: 'كيف يُقبض العلم بقبض العلماء الربانيين فيتخذ الناس رؤوساً جهالاً يفتون بغير علم؟',
    subtitleEn: 'How authentic scholarship departs with the passing of true scholars, leaving uninformed voices.',
    paragraphsAr: [
      'يختم الشيخ محمد حسان ملف العلامات الصغرى بواحدة من أشد العلامات أثراً على الأمة: رفع العلم الشرعي بموت العلماء الراسخين، حتى إذا لم يبقِ الله عالماً اتخذ الناس رؤوساً جهالاً فسُئلوا فأفتوا بغير علم فضلّوا وأضلوا.',
      'ويبيّن الشيخ أن «الرويبضة» هو الرجل التافه يتكلم في أمر العامة بلا علم ولا أمانة، داعياً إلى توقير العلماء الراسخين وطلب العلم المؤصّل من مصادره الموثوقة.',
    ],
    keyPointsAr: [
      'موت العلماء الراسخين ثلمة عظيمة في الإسلام لا تُسد إلا بتنشئة جيل متعلّم.',
      'الجرأة على الفتوى بغير علم من أخطر أسباب الضلال في آخر الزمان.',
      'طلب العلم الشرعي والعمل به حصن منيع ضد فتن الجهل والشبهات.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan concludes the Minor Signs with the removal of knowledge through the passing of genuine scholars and the danger of unqualified voices speaking on religion.',
    quranRefs: [
      {
        surahNumber: 16,
        ayahNumber: 43,
        surahNameAr: 'النحل',
        surahNameEn: 'An-Nahl',
        ayahTextAr: 'فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن الله لا يقبض العلم انتزاعاً ينتزعه من العباد، ولكن يقبض العلم بقبض العلماء، حتى إذا لم يُبقِ عالماً اتخذ الناس رؤوساً جهالاً، فسُئلوا فأفتوا بغير علم، فضلّوا وأضلوا».',
        sourceAr: 'صحيح البخاري (١٠٠) وصحيح مسلم (٢٦٧٣)',
        sourceEn: 'Sahih al-Bukhari (100) & Sahih Muslim (2673)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['رفع العلم', 'قبض العلماء', 'الرويبضة', 'الجهل', 'محمد حسان'],
  },
  {
    num: 19,
    file: '19.mp3',
    durationSec: 3677,
    durationLabel: '1:01:17',
    stage: 'major-signs',
    titleAr: 'خروج المسيح الدجال: أعظم فتنة منذ خلق آدم إلى قيام الساعة',
    titleEn: 'Emergence of the False Messiah (Al-Masih Al-Dajjal)',
    subtitleAr: 'أوصافه الخَلقية الثابتة، ومدة مكثه في الأرض، وعصمة مكة والمدينة، والوقاية النبوية بسورة الكهف',
    subtitleEn: 'Verified physical traits of the Dajjal, his forty days on earth, and the Prophetic protection in Surah Al-Kahf.',
    paragraphsAr: [
      'يدخل الشيخ محمد حسان في ملف «العلامات الكبرى العشر» بأعظم فتنة على وجه الأرض: فتنة المسيح الدجال التي ما من نبي إلا أنذرها أمته. ويعرض أوصافه الثابتة في الصحيحين: شاب قطط الشعر، أعور العين اليمنى، مكتوب بين عينيه «كافر» يقرؤها كل مؤمن قارئ وغير قارئ.',
      'ويبيّن الشيخ أن مدته في الأرض أربعون يوماً (يوم كسنة، ويوم كشهر، ويوم كجمعة، وسائر أيامه كأيامنا)، وأنه لا يدخل مكة ولا المدينة، ثم يفصّل سبل النجاة: التوحيد الخالص، وحفظ أول عشر آيات من سورة الكهف، والاستعاذة من فتنته في كل صلاة.',
    ],
    keyPointsAr: [
      'حفظ فواتح سورة الكهف والاستعاذة من فتنة الدجال في التشهد عصمة نبوية.',
      'مكة والمدينة محروستان بالملائكة لا يستطيع الدجال دخولهما.',
      'الدجال أعور وإن ربكم ليس بأعور — أعظم قاعدة للتثبيت أمام شبهاته الخارقة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan opens the Major Signs with a thorough, authentic study of Al-Masih Al-Dajjal—his signs, his limitations regarding Makkah and Madinah, and protection through Surah Al-Kahf.',
    quranRefs: [
      {
        surahNumber: 18,
        ayahNumber: 1,
        surahNameAr: 'الكهف',
        surahNameEn: 'Al-Kahf',
        ayahTextAr: 'الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجَا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «من حفظ عشر آيات من أول سورة الكهف عُصم من الدجال».',
        sourceAr: 'صحيح مسلم (٨٠٩)',
        sourceEn: 'Sahih Muslim (809)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['المسيح الدجال', 'الدجال', 'سورة الكهف', 'العلامات الكبرى', 'محمد حسان'],
  },
  {
    num: 20,
    file: '20.mp3',
    durationSec: 3458,
    durationLabel: '57:38',
    stage: 'major-signs',
    titleAr: 'نزول عيسى ابن مريم عليه السلام وقتله للدجال',
    titleEn: 'Descent of Jesus (Isa) Son of Mary & Defeat of the Dajjal',
    subtitleAr: 'مكان نزوله عند المنارة البيضاء شرقي دمشق، وصلاته خلف المهدي، وقتله الدجال بباب لدّ، وحكمه بالعدل',
    subtitleEn: 'Prophet Isa’s descent east of Damascus, his defeat of the Dajjal at Ludd, and an era of universal peace.',
    paragraphsAr: [
      'يروي الشيخ محمد حسان بأدلة القرآن والسنة المتواترة خبر نزول نبي الله عيسى ابن مريم عليه السلام في آخر الزمان عند المنارة البيضاء شرقي دمشق واضعاً كفيه على أجنحة ملكين، فينزل حكَماً عدلاً يحكم بشريعة محمد ﷺ.',
      'ويبيّن الشيخ مشهد ملاحقته للدجال حتى يدركه بباب لُدّ بفلسطين فيقتله، ثم يعُمّ الأرض الأمن والبركة والعدل والرخاء حتى يفيض المال ولا يقبله أحد، وترتفع الشحناء والبغضاء.',
    ],
    keyPointsAr: [
      'نزول عيسى عليه السلام عقيدة ثابتة بأحاديث متواترة وإشارة قرآنية صريحة.',
      'يحكم بشريعة الإسلام ويكسر الصليب ويقتل الخنزير وينشر العدل والرخاء.',
      'قتل الدجال يكون على يدي عيسى عليه السلام بباب لدّ بأرض الشام/فلسطين.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan details the mutawatir prophecies of Prophet Isa’s descent east of Damascus, his defeat of the Dajjal at the Gate of Ludd, and the ensuing golden age of justice.',
    quranRefs: [
      {
        surahNumber: 4,
        ayahNumber: 159,
        surahNameAr: 'النساء',
        surahNameEn: 'An-Nisa',
        ayahTextAr: 'وَإِن مِّنْ أَهْلِ الْكِتَابِ إِلَّا لَيُؤْمِنَنَّ بِهِ قَبْلَ مَوْتِهِ ۖ وَيَوْمَ الْقِيَامَةِ يَكُونُ عَلَيْهِمْ شَهِيدًا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «والذي نفسي بيده ليوشكن أن ينزل فيكم ابن مريم حكماً مقسطاً، فيكسر الصليب، ويقتل الخنزير، ويضع الجزية، ويفيض المال حتى لا يقبله أحد».',
        sourceAr: 'صحيح البخاري (٢٢٢٢) وصحيح مسلم (١٥٥)',
        sourceEn: 'Sahih al-Bukhari (2222) & Sahih Muslim (155)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['نزول عيسى', 'عيسى ابن مريم', 'قتل الدجال', 'باب لد', 'العلامات الكبرى', 'محمد حسان'],
  },
  {
    num: 21,
    file: '21.mp3',
    durationSec: 3661,
    durationLabel: '1:01:01',
    stage: 'major-signs',
    titleAr: 'خروج يأجوج ومأجوج وهلاكهم بدعاء عيسى والمؤمنين',
    titleEn: 'Emergence of Gog & Magog and Their Destruction Through Supplication',
    subtitleAr: 'حقيقة يأجوج ومأجوج من ذرية آدم، واعتصام عيسى والمؤمنين بجبل الطور، ونصر الله لهم بالنغف',
    subtitleEn: 'Who Gog and Magog are, the refuge at Mount Tur, and how Allah answers Prophet Isa’s prayer.',
    paragraphsAr: [
      'يصحّح الشيخ محمد حسان التصورات الشعبية الخاطئة حول «يأجوج ومأجوج»، مؤكداً أنهم بشر من ذرية آدم عليه السلام ذوو قوة وعدد هائل لا يدان لأحد بقتالهم، يخرجون بعد قتل الدجال بأمر الله حين ينهدم سدّ ذي القرنين.',
      'ويعرض الشيخ حديث النواس بن سمعان في صحيح مسلم: يأمر الله عيسى عليه السلام أن يتحصن بالمؤمنين في جبل الطور، فيجأرون إلى الله بالدعاء، فيرسل الله على يأجوج ومأجوج النَّغَف في رقابهم فيصبحون فرسى كموت نفس واحدة، ثم يرسل الله طيراً ومطراً يطهر الأرض.',
    ],
    keyPointsAr: [
      'يأجوج ومأجوج من بني آدم أصحاب بأس شديد لا يقدر على قتالهم أحد.',
      'أعظم سلاح عند انسداد الأسباب المادية هو اللجوء الصادق والدعاء إلى الله.',
      'بعد هلاكهم تخرج الأرض بركاتها وتعود الخيرات للمؤمنين.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan clarifies from Sahih Muslim the human nature of Gog and Magog, the believers’ refuge with Prophet Isa at Mount Tur, and their miraculous deliverance through prayer.',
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
        textAr: 'قال ﷺ في حديث النواس بن سمعان: «إذ أوحى الله إلى عيسى: إني قد أخرجت عباداً لي لا يدان لأحد بقتالهم، فحرّز عبادي إلى الطور، ويبعث الله يأجوج ومأجوج...».',
        sourceAr: 'صحيح مسلم (٢٩٣٧)',
        sourceEn: 'Sahih Muslim (2937)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['يأجوج ومأجوج', 'جبل الطور', 'النغف', 'العلامات الكبرى', 'محمد حسان'],
  },
  {
    num: 22,
    file: '22.mp3',
    durationSec: 3545,
    durationLabel: '59:05',
    stage: 'major-signs',
    titleAr: 'طلوع الشمس من مغربها وخروج الدابة والدخان والخسوف والنار الحاشرة',
    titleEn: 'Sun Rising from the West, the Beast, Smoke, Landslides & Final Fire',
    subtitleAr: 'لحظة إغلاق باب التوبة بآية طلوع الشمس من مغربها، وبقية الآيات العشر الكبرى حتى قيام الساعة',
    subtitleEn: 'The closing of the gate of repentance when the sun rises from the west, followed by the final cosmic signs.',
    paragraphsAr: [
      'يعرض الشيخ محمد حسان بقية العلامات الكبرى المتلاحقة: طلوع الشمس من مغربها وهي العلامة الفاصلة التي يُغلق عندها باب التوبة ﴿يَوْمَ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِن قَبْلُ﴾، ويليها قريباً خروج الدابة من الأرض تسم المؤمن والكافر.',
      'كما يبيّن الشيخ آية الدخان، والخسوف الثلاثة (خسف بالمشرق وخسف بالمغرب وخسف بجزيرة العرب)، وهدم الكعبة على يدي ذي السويقتين، والريح الطيبة التي تقبض أرواح المؤمنين فلا تقوم الساعة إلا على شرار الخلق، وآخر الآيات: نار تخرج من قعر عدن باليمن تسوق الناس إلى أرض المحشر.',
    ],
    keyPointsAr: [
      'طلوع الشمس من مغربها يغلق باب التوبة ولا ينفع بعده إيمان جديد.',
      'لا تقوم الساعة إلا على شرار الخلق بعد أن تقبض الريح الطيبة أرواح كل المؤمنين.',
      'تتابع العلامات الكبرى سريع كخرزات نظام انقطع سلكها.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan covers the final Major Signs: the sun rising from the west, the Beast, the Smoke, three great landslides, the gentle wind taking believers’ souls, and the fire from Yemen.',
    quranRefs: [
      {
        surahNumber: 6,
        ayahNumber: 158,
        surahNameAr: 'الأنعام',
        surahNameEn: 'Al-An’am',
        ayahTextAr: 'يَوْمَ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِن قَبْلُ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «لا تقوم الساعة حتى تطلع الشمس من مغربها، فإذا طلعت فرآها الناس آمنوا أجمعون، فذلك حين لا ينفع نفساً إيمانها لم تكن آمنت من قبل».',
        sourceAr: 'صحيح البخاري (٤٦٣٥) وصحيح مسلم (١٥٧)',
        sourceEn: 'Sahih al-Bukhari (4635) & Sahih Muslim (157)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['طلوع الشمس من مغربها', 'الدابة', 'الخسوف الثلاثة', 'النار من اليمن', 'العلامات الكبرى', 'محمد حسان'],
  },
  {
    num: 23,
    file: '23.mp3',
    durationSec: 3549,
    durationLabel: '59:09',
    stage: 'resurrection',
    titleAr: 'النفخ في الصور: فناء الدنيا وإنبات الأجساد والبعث للقاء الله',
    titleEn: 'The Blowing of the Trumpet: End of the World & Resurrection',
    subtitleAr: 'وصف إسرافيل الموكّل بالصور، وعدد النفخات، ونزول المطر الذي تُنبت منه الأجساد من عجب الذنب',
    subtitleEn: 'Angel Israfil’s Trumpet blasts, the passing of creation, and the rain that resurrects humanity.',
    paragraphsAr: [
      'يصف الشيخ محمد حسان حال الملك إسرافيل عليه السلام وقد التقم الصور وحنى جبهته وأصغى سمعه ينتظر متى يُؤمر بالنفخ، ويفصّل ما بين النفخات (الفزع والصعق والبعث) وفناء كل من في السماوات والأرض حتى ملك الموت، ثم نداء الله الجبار: «لمن الملك اليوم؟ لله الواحد القهار».',
      'ثم يشرح كيفية البعث بإنزال ماء من تحت العرش فتنبت الأجساد من عجب الذنب كما ينبت البقل، ثم النفخة الأخيرة فتعود الأرواح إلى أجسادها ويخرج الناس من القبور سراعاً.',
    ],
    keyPointsAr: [
      'إسرافيل عليه السلام ملتقم الصور مستعد للأمر الإلهي منذ بعثة النبي ﷺ.',
      'كل ملك وسلطان يفنى ولا يبقى إلا ملك الله الواحد القهار.',
      'البعث حقيقة جسدية وروحية معاً يخرج فيها الأولون والآخرون في صعيد واحد.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan describes Angel Israfil awaiting the command to blow the Trumpet, the annihilation of the material world, and the bodily resurrection of all humanity.',
    quranRefs: [
      {
        surahNumber: 40,
        ayahNumber: 16,
        surahNameAr: 'غافر',
        surahNameEn: 'Ghafir',
        ayahTextAr: 'لِّمَنِ الْمُلْكُ الْيَوْمَ ۖ لِلَّهِ الْوَاحِدِ الْقَهَّارِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «كيف أنعم وقد التقم صاحب القرن القرن، وحنى جبهته، وأصغى سمعه ينتظر أن يؤمر أن ينفخ فينفخ؟» قالوا: فما نقول يا رسول الله؟ قال: «قولوا: حسبنا الله ونعم الوكيل، على الله توكلنا».',
        sourceAr: 'سنن الترمذي (٢٤٣١) ومسند أحمد',
        sourceEn: 'Jami at-Tirmidhi (2431)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['النفخ في الصور', 'إسرافيل', 'البعث', 'عجب الذنب', 'محمد حسان'],
  },
  {
    num: 24,
    file: '24.mp3',
    durationSec: 3527,
    durationLabel: '58:47',
    stage: 'resurrection',
    titleAr: 'أهوال يوم القيامة: أرض المحشر ودنو الشمس وظل عرش الرحمن',
    titleEn: 'Horrors of Judgment Day: The Gathering, Approaching Sun & Shade of the Throne',
    subtitleAr: 'تبديل الأرض غير الأرض، ودنو الشمس قدر ميل، والعرق، والسبعة الذين يظلهم الله في ظله',
    subtitleEn: 'The transformed earth, the sun drawing near, and the seven categories sheltered under Allah’s shade.',
    paragraphsAr: [
      'يعرض الشيخ محمد حسان مشاهد أرض المحشر يوم تُبدل الأرض غير الأرض وتكون عفراء نقية كقرصة النقي ليس فيها معلم لأحد، ويُحشر الناس حفاة عراة غرلاً، وتدنو الشمس من الرؤوس قدر ميل فيلجم العرق الناس على قدر أعمالهم.',
      'ثم يفتح الشيخ نافذة النور والسكينة بحديث السبعة الذين يظلهم الله في ظله يوم لا ظل إلا ظله، وخصال التيسير على المعسرين والتسامح التي تقي العبد كرب ذلك اليوم.',
    ],
    keyPointsAr: [
      'طول يوم القيامة خمسون ألف سنة، ويهوّنه الله على المؤمن حتى يكون كقدر صلاة مكتوبة.',
      'التظلل بظل العرش ينال بالعدل والعبادة والمحبة في الله والصدقة الخفية وخشية الله في الخلوة.',
      'من نفّس عن مؤمن كربة من كرب الدنيا نفّس الله عنه كربة من كرب يوم القيامة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan vividly portrays the Gathering on the white plain, the nearness of the sun, and the blessed seven groups granted the shade of Allah’s Throne.',
    quranRefs: [
      {
        surahNumber: 14,
        ayahNumber: 48,
        surahNameAr: 'إبراهيم',
        surahNameEn: 'Ibrahim',
        ayahTextAr: 'يَوْمَ تُبَدَّلُ الْأَرْضُ غَيْرَ الْأَرْضِ وَالسَّمَاوَاتُ ۖ وَبَرَزُوا لِلَّهِ الْوَاحِدِ الْقَهَّارِ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «تُدنى الشمس يوم القيامة من الخلق حتى تكون منهم كمقدار ميل، فيكون الناس على قدر أعمالهم في العرق».',
        sourceAr: 'صحيح مسلم (٢٨٦٤)',
        sourceEn: 'Sahih Muslim (2864)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['أهوال يوم القيامة', 'أرض المحشر', 'دنو الشمس', 'ظل العرش', 'محمد حسان'],
  },
  {
    num: 25,
    file: '25.mp3',
    durationSec: 3806,
    durationLabel: '1:03:26',
    stage: 'judgment',
    titleAr: 'يدخلون الجنة بغير حساب ولا عذاب: صفات السبعين ألفاً',
    titleEn: 'Those Who Enter Paradise Without Reckoning or Punishment',
    subtitleAr: 'شرح حديث السبعين ألفاً ومع كل ألف سبعون ألفاً، ومعنى كمال التوكل على الله',
    subtitleEn: 'Unpacking the traits of the seventy thousand who enter Paradise directly through pure Tawakkul.',
    paragraphsAr: [
      'يبعث الشيخ محمد حسان الرجاء في النفوس بعرض بشرى النبي ﷺ أن من أمته سبعين ألفاً (ومع كل ألف سبعون ألفاً في رواية صحيحة) يدخلون الجنة بغير حساب ولا عذاب، وجوههم كالقمر ليلة البدر.',
      'ويشرح الشيخ صفاتهم الأربع العظيمة: لا يسترقون، ولا يكتوون، ولا يتطيرون، وعلى ربهم يتوكلون — مبيناً أن جماعها هو كمال التوحيد وتفويض القلب لله وحده مع الأخذ بالأسباب المشروعة دون تعلق بها.',
    ],
    keyPointsAr: [
      'التوحيد الخالص وكمال التوكل على الله يرفعان العبد إلى أعلى مقامات الفوز.',
      'التطيّر (التشاؤم) ينافي كمال التوكل على الله.',
      'الدعاء باللحاق بهم كما دعا عكاشة بن محصن رضي الله عنه.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan brings immense hope by explaining the authentic Hadith of those who enter Paradise without reckoning, anchored in pure Tawhid and complete reliance upon Allah.',
    quranRefs: [
      {
        surahNumber: 65,
        ayahNumber: 3,
        surahNameAr: 'الطلاق',
        surahNameEn: 'At-Talaq',
        ayahTextAr: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ في صفة السبعين ألفاً الذين يدخلون الجنة بغير حساب: «هم الذين لا يسترقون، ولا يتطيرون، ولا يكتوون، وعلى ربهم يتوكلون».',
        sourceAr: 'صحيح البخاري (٦٤٧٢) وصحيح مسلم (٢٢٠)',
        sourceEn: 'Sahih al-Bukhari (6472) & Sahih Muslim (220)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['بغير حساب', 'السبعون ألفا', 'التوكل', 'عكاشة', 'محمد حسان'],
  },
  {
    num: 26,
    file: '26.mp3',
    durationSec: 3555,
    durationLabel: '59:15',
    stage: 'judgment',
    titleAr: 'أول من يُقضى بينهم: الشفاعة العظمى ومشهد القصاص والرياء',
    titleEn: 'The First Judged: Grand Intercession, Rights & Warning Against Showing Off',
    subtitleAr: 'المقام المحمود للنبي ﷺ في الشفاعة، وخطر الرياء في حديث الثلاثة أول من تُسعّر بهم النار، وأول ما يُقضى بين الناس في الدماء',
    subtitleEn: 'The Prophet’s Grand Intercession, the warning against insincerity, and the priority of justice for blood.',
    paragraphsAr: [
      'يستعرض الشيخ محمد حسان مشهد الشفاعة العظمى حين يهرع الناس إلى آدم ونوح وإبراهيم وموسى وعيسى حتى ينتهوا إلى خاتم الأنبياء ﷺ فيخرّ ساجداً تحت العرش ويُفتح له باب الشفاعة لبدء القضاء بين الخلق.',
      'ثم يقف الشيخ وقفة مهيبة مع حديث «أول من تُسعّر بهم النار ثلاثة» (المجاهد والعالم والمنفق الذين أرادوا الرياء وثناء الناس) تحذيراً من فساد النية، ويبيّن أن أول ما يُقضى بين الناس يوم القيامة في الدماء.',
    ],
    keyPointsAr: [
      'الشفاعة العظمى لبدء الحساب من خصائص سيدنا محمد ﷺ وهي المقام المحمود.',
      'الإخلاص روح العمل الصالح، والرياء يحبط أعظم الأعمال ظاهراً.',
      'أول ما يُقضى فيه بين العباد يوم القيامة الدماء المعصومة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan recounts the Prophet’s Grand Intercession to begin Judgment, alongside the solemn warning on insincerity and the primacy of justice concerning human blood.',
    quranRefs: [
      {
        surahNumber: 17,
        ayahNumber: 79,
        surahNameAr: 'الإسراء',
        surahNameEn: 'Al-Isra',
        ayahTextAr: 'عَسَىٰ أَن يَبْعَثَكَ رَبُّكَ مَقَامًا مَّحْمُودًا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «أول ما يُقضى بين الناس يوم القيامة في الدماء».',
        sourceAr: 'صحيح البخاري (٦٥٣٣) وصحيح مسلم (١٦٧٨)',
        sourceEn: 'Sahih al-Bukhari (6533) & Sahih Muslim (1678)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['الشفاعة العظمى', 'المقام المحمود', 'الرياء', 'الإخلاص', 'الدماء', 'محمد حسان'],
  },
  {
    num: 27,
    file: '27.mp3',
    durationSec: 3346,
    durationLabel: '55:46',
    stage: 'judgment',
    titleAr: 'أول ما يُحاسب عليه العبد يوم القيامة: الصلاة وتطاير الصحف',
    titleEn: 'The First Deed Accounted For: Prayer & the Flying of Records',
    subtitleAr: 'منزلة الصلاة في الحساب، وتكليم الله للعبد ليس بينه وبينه ترجمان، وأخذ الكتاب باليمين والشمال',
    subtitleEn: 'Why Salah is examined first, speaking directly with Allah without an interpreter, and receiving the Book.',
    paragraphsAr: [
      'يفصّل الشيخ محمد حسان وقائع الحساب الفردي؛ فيؤكد أن أول ما يُحاسب عليه العبد من حقوق الله الصلاة: فإن صلحت صلح سائر عمله، وإن فسدت فسد سائر عمله، وتُكمل نوافل الصلاة ما انتقص من فرائضها.',
      'ويصوّر الشيخ موقف العبد بين يدي ربه بلا ترجمان، وحديث النجوى حيث يضع الله كنفه على المؤمن ويقرّره بذنوبه ثم يقول له: «سترتها عليك في الدنيا وأنا أغفرها لك اليوم»، ثم مشهد تطاير الصحف وأخذ الكتاب باليمين.',
    ],
    keyPointsAr: [
      'المحافظة على الصلوات الخمس والخشوع فيها والسنن الرواتب أعظم ضمان يوم الحساب.',
      'الحساب اليسير هو العرض دون مناقشة، ومن نوقش الحساب عُذّب.',
      'ستر الله على عباده المؤمنين في الدنيا والآخرة من أعظم مظاهر رحمته.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan emphasizes that Salah is the very first act weighed in Judgment, explaining the intimate mercy of Allah’s private forgiveness for sincere believers.',
    quranRefs: [
      {
        surahNumber: 69,
        ayahNumber: 19,
        surahNameAr: 'الحاقة',
        surahNameEn: 'Al-Haqqah',
        ayahTextAr: 'فَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِيَمِينِهِ فَيَقُولُ هَاؤُمُ اقْرَءُوا كِتَابِيَهْ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «إن أول ما يُحاسب به العبد يوم القيامة من عمله صلاته، فإن صلحت فقد أفلح وأنجح، وإن فسدت فقد خاب وخسر».',
        sourceAr: 'سنن الترمذي (٤١٣) والنسائي (٤٦٥)',
        sourceEn: 'Jami at-Tirmidhi (413) & An-Nasa’i (465)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['الصلاة', 'الحساب', 'تطاير الصحف', 'حديث النجوى', 'محمد حسان'],
  },
  {
    num: 28,
    file: '28.mp3',
    durationSec: 3128,
    durationLabel: '52:08',
    stage: 'judgment',
    titleAr: 'الميزان والحوض والصراط والقنطرة بين الجنة والنار',
    titleEn: 'The Scales, the Prophet’s Basin (Hawd), the Sirat & the Qantarah',
    subtitleAr: 'تفاصيل العبور على الصراط المنصوب على متن جهنم، ومن يُسقى من الحوض ومن يُذاد عنه',
    subtitleEn: 'Crossing the Sirat bridge according to one’s light, drinking from the Hawd, and final reconciliation at the Qantarah.',
    paragraphsAr: [
      'يعرض الشيخ محمد حسان أربعة مشاهد مفصلية قبل دخول دار القرار: الميزان ذو الكفتين وحديث البطاقة («لا إله إلا الله» التي تطيش أمامها تسعة وتسعون سجلاً)، ثم حوض النبي ﷺ الذي ماؤه أبيض من اللبن وأحلى من العسل من شرب منه لم يظمأ أبداً.',
      'ثم يصف الصراط المنصوب على متن جهنم، وتفاوت سرعة المؤمنين عليه بحسب أنوار أعمالهم (كالبرق وكالريح وكأجاويد الخيل)، وتضرّع الرسل: «اللهم سلّم سلّم»، ثم القنطرة حيث يُقتص للمؤمنين بعضهم من بعض حتى يدخلوا الجنة بقلوب نقية.',
    ],
    keyPointsAr: [
      'كلمة التوحيد الصادقة وحسن الخلق والذكر أثقل ما يوضع في الميزان.',
      'اتّباع السنة النبوية وعدم الابتداع في الدين شرط الورود على حوض النبي ﷺ.',
      'الثبات على الصراط المستقيم في الدنيا هو الذي يثبّت الأقدام على صراط الآخرة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan guides listeners through the Scales, the Prophet’s Basin, the Sirat over Hellfire, and the Qantarah where hearts are purified of every grievance before entering Paradise.',
    quranRefs: [
      {
        surahNumber: 19,
        ayahNumber: 71,
        surahNameAr: 'مريم',
        surahNameEn: 'Maryam',
        ayahTextAr: 'وَإِن مِّنكُمْ إِلَّا وَارِدُهَا ۚ كَانَ عَلَىٰ رَبِّكَ حَتْمًا مَّقْضِيًّا ۝ ثُمَّ نُنَجِّي الَّذِينَ اتَّقَوا',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «فيُضرب الصراط بين ظهري جهنم، فأكون أنا وأمتي أول من يجيز... ودعوى الرسل يومئذٍ: اللهم سلّم سلّم».',
        sourceAr: 'صحيح البخاري (٧٤٣٧) وصحيح مسلم (١٨٢)',
        sourceEn: 'Sahih al-Bukhari (7437) & Sahih Muslim (182)',
        gradeAr: 'متفق عليه',
      },
    ],
    keywords: ['الميزان', 'الصراط', 'الحوض', 'القنطرة', 'حديث البطاقة', 'محمد حسان'],
  },
  {
    num: 29,
    file: '29.mp3',
    durationSec: 3984,
    durationLabel: '1:06:24',
    stage: 'paradise-hell',
    titleAr: 'الجنة والنار: ختام الرحلة، وذبح الموت، وأعظم نعيم وهو رؤية وجه الله',
    titleEn: 'Paradise & Hellfire: The Finale, Slaughtering of Death & Seeing Allah',
    subtitleAr: 'وصف أبواب الجنة وقصورها وأنهارها والفردوس الأعلى، ورؤية وجه الله الكريم، وذبح الموت «يا أهل الجنة خلود فلا موت»',
    subtitleEn: 'The eternal abodes of Paradise and Hellfire, the end of death forever, and the supreme bliss of beholding Allah.',
    paragraphsAr: [
      'يختم الشيخ محمد حسان سلسلة «أحداث النهاية» بالحلقة الختامية المهيبة حول دارَي الخلود: النار ودركاتها وأهوالها تحذيراً وتنبيهاً للغافلين، ثم الجنة وأبوابها الثمانية وبنائها لبنة من ذهب ولبنة من فضة وملاطها المسك الأذفر، وأنهارها وغرفها.',
      'ويبلغ الوصف ذروته بمشهدين عظيمين: مشهد ذبح الموت بين الجنة والنار والنداء الخالد «يا أهل الجنة خلود فلا موت، ويا أهل النار خلود فلا موت»، ثم أعظم نعيم على الإطلاق: كشف الحجاب ورؤية وجه الله الكريم ورضوانه الأكبر.',
    ],
    keyPointsAr: [
      'رؤية وجه الله تعالى ورضوانه الأكبر هما أعظم نعيم أهل الجنة على الإطلاق.',
      'سؤال الله الفردوس الأعلى سنة نبوية تعلّي همة المؤمن.',
      'السعيد من جعل ختام هذه السلسلة بداية عهد جديد مع الله بالطاعة والإنابة.',
    ],
    summaryEn:
      'Sheikh Muhammad Hassan concludes Ahdath Al-Nihaya with a moving portrayal of Hellfire and Paradise, the eternal decree after death is ended, and the ultimate joy of beholding the Face of Allah.',
    quranRefs: [
      {
        surahNumber: 75,
        ayahNumber: 22,
        surahNameAr: 'القيامة',
        surahNameEn: 'Al-Qiyamah',
        ayahTextAr: 'وُجُوهٌ يَوْمَئِذٍ نَّاضِرَةٌ ۝ إِلَىٰ رَبِّهَا نَاظِرَةٌ',
      },
      {
        surahNumber: 10,
        ayahNumber: 26,
        surahNameAr: 'يونس',
        surahNameEn: 'Yunus',
        ayahTextAr: 'لِّلَّذِينَ أَحْسَنُوا الْحُسْنَىٰ وَزِيَادَةٌ',
      },
    ],
    hadiths: [
      {
        textAr: 'قال ﷺ: «فيكشف الحجاب، فما أُعطوا شيئاً أحب إليهم من النظر إلى ربهم عز وجل».',
        sourceAr: 'صحيح مسلم (١٨١)',
        sourceEn: 'Sahih Muslim (181)',
        gradeAr: 'صحيح',
      },
    ],
    keywords: ['الجنة والنار', 'رؤية الله', 'الفردوس الأعلى', 'ذبح الموت', 'محمد حسان'],
  },
];

export const HASSAN_AHDATH_EPISODES: SignsEpisode[] = HASSAN_SEEDS.map((s) => {
  const pad2 = String(s.num).padStart(2, '0');
  return {
    id: `hs-${pad2}`,
    scholarId: 'hassan-ahdath',
    order: s.num,
    seriesPart: {
      id: 'ahdath-nihaya',
      labelAr: 'سلسلة أحداث النهاية (٢٩ حلقة)',
      labelEn: 'Ahdath Al-Nihaya (29 Episodes)',
    },
    stage: s.stage,
    titleAr: s.titleAr,
    titleEn: s.titleEn,
    subtitleAr: s.subtitleAr,
    subtitleEn: s.subtitleEn,
    durationSec: s.durationSec,
    durationLabel: s.durationLabel,
    audioUrl: `${HASSAN_PRIMARY}/${s.file}`,
    fallbackAudioUrl: `${HASSAN_MIRROR}/${pad2}.mp3`,
    writtenParagraphsAr: s.paragraphsAr,
    keyPointsAr: s.keyPointsAr,
    summaryEn: s.summaryEn,
    quranRefs: s.quranRefs,
    hadiths: s.hadiths,
    sourceNoteAr: `سلسلة «أحداث النهاية» لفضيلة الشيخ محمد حسان — الحلقة (${s.num}) من ٢٩`,
    keywords: s.keywords,
  };
});
