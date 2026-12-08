/**
 * Al-Zahid Buds (براعم الزاهد) — Illustrated Stories of the Prophets
 * -------------------------------------------------------------------
 * Authentic, warm, easy-to-read stories for children & young learners
 * paired with custom watercolor illustrations (strictly respectful, zero depiction of prophets),
 * interactive post-story mini quizzes, and parent discussion tips.
 */

import nuhArkImg from '../assets/images/buds_story_nuh_ark_1796744646017.jpg';
import ibrahimStarsImg from '../assets/images/buds_story_ibrahim_stars_1796744648029.jpg';
import sulaimanHoopoeImg from '../assets/images/buds_story_sulaiman_hoopoe_1796744645917.jpg';
import yunusSeaImg from '../assets/images/buds_story_yunus_sea_1796744648884.jpg';

export type BudsAgeGroup = 'all' | '4-7' | '7-10' | '10-13';

export interface BudsQuizQuestion {
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  praiseAr: string;
  praiseEn: string;
}

export interface ProphetStoryItem {
  id: string;
  ageGroup: Exclude<BudsAgeGroup, 'all'>;
  image: string;
  imageAltAr: string;
  imageAltEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  readMinutes: number;
  paragraphsAr: string[];
  paragraphsEn: string[];
  moralAr: string;
  moralEn: string;
  quranRefAr: string;
  quranRefEn: string;
  parentTipAr: string;
  parentTipEn: string;
  quiz: BudsQuizQuestion[];
  keywords: string[];
}

export const PROPHET_STORIES: ProphetStoryItem[] = [
  {
    id: 'nuh_ark',
    ageGroup: '4-7',
    image: nuhArkImg,
    imageAltAr: 'سفينة خشبية عظيمة تبحر بأمان فوق أمواج هادئة مع قوس قزح في السماء',
    imageAltEn: 'Grand wooden ark sailing peacefully on calm waters under a golden rainbow',
    titleAr: 'سيدنا نوح عليه السلام وسفينة النجاة',
    titleEn: 'Prophet Nuh & The Ark of Safety',
    subtitleAr: 'قصة الصبر الجميل والعمل الصالح والثقة في الله',
    subtitleEn: 'A story of patience, hard work, and trusting Allah',
    readMinutes: 3,
    paragraphsAr: [
      'دعا نبي الله نوح عليه السلام قومه إلى عبادة الله وحده بلطفٍ وصبرٍ سنواتٍ طويلة، وكان يحب لهم الخير دائماً.',
      'أمره الله سبحانه وتعالى أن يصنع سفينة خشبية كبيرة ومتينة بعيداً عن البحر، فأطاع سيدنا نوح ربه وبدأ يعمل بجد وإتقان، ولم يغضب ممن سخروا منه.',
      'وعندما جاء أمر الله، ركب في السفينة المؤمنون ومعهم من كل زوجين اثنين من الحيوانات والطيور، وحفظ الله السفينة وسط الأمواج العالية حتى رست بسلام وأمان على جبل الجودي.',
    ],
    paragraphsEn: [
      'Prophet Nuh (peace be upon him) invited his people with kindness and patience to worship Allah alone for many long years.',
      'Allah commanded him to build a strong wooden ark. Nuh obeyed with care and excellence, staying calm even when others laughed at him.',
      'When the waters rose, the believers and pairs of animals boarded safely. Allah protected the ark through the waves until it rested peacefully upon Mount Judi.',
    ],
    moralAr: 'الصبر والعمل بإتقان وطاعة الله تجلب النجاة والأمان دائماً.',
    moralEn: 'Patience, sincere work, and obeying Allah always bring safety and peace.',
    quranRefAr: 'سورة هود (الآيات ٣٧–٤٨) وسورة نوح',
    quranRefEn: 'Surah Hud (11:37–48) & Surah Nuh',
    parentTipAr: 'اسأل طفلك: كيف نكون صبورين مثل سيدنا نوح عندما نتعلم مهارة جديدة أو نصنع شيئاً يحتاج وقتاً؟',
    parentTipEn: 'Ask your child: How can we practice patience like Prophet Nuh when learning something new?',
    quiz: [
      {
        questionAr: 'بماذا أمر الله سيدنا نوح عليه السلام أن يصنع؟',
        questionEn: 'What did Allah command Prophet Nuh to build?',
        optionsAr: ['سفينة كبيرة', 'قصراً من رمل', 'جسراً حديدياً'],
        optionsEn: ['A large wooden ark', 'A sand castle', 'An iron bridge'],
        correctIndex: 0,
        praiseAr: 'أحسنت يا بطل! صنع سيدنا نوح السفينة بإتقان وطاعة لله.',
        praiseEn: 'Well done! Prophet Nuh built the ark with care and obedience.',
      },
      {
        questionAr: 'ما أجمل صفة نتعلمها من قصة سيدنا نوح؟',
        questionEn: 'What wonderful quality do we learn from Prophet Nuh?',
        optionsAr: ['العجلة والغضب', 'الصبر الجميل والثقة بالله', 'الاستسلام سريعاً'],
        optionsEn: ['Rushing and anger', 'Beautiful patience and trusting Allah', 'Giving up quickly'],
        correctIndex: 1,
        praiseAr: 'رائع! الصبر والثقة بالله مفتاح كل نجاح.',
        praiseEn: 'Wonderful! Patience and trusting Allah lead to success.',
      },
    ],
    keywords: ['نوح', 'سفينة نوح', 'الطوفان', 'قصص الانبياء', 'nuh', 'noah', 'ark'],
  },
  {
    id: 'sulaiman_hoopoe',
    ageGroup: '4-7',
    image: sulaimanHoopoeImg,
    imageAltAr: 'طائر الهدهد يحلق فوق وادٍ أخضر جميل مشرق بالشمس',
    imageAltEn: 'Golden hoopoe bird soaring over a bright green sunny valley',
    titleAr: 'سيدنا سليمان والهدهد والنملة الحكيمة',
    titleEn: 'Prophet Sulaiman, The Hoopoe & The Wise Ant',
    subtitleAr: 'الرحمة بالمخلوقات الصغيرة وشكر نعم الله',
    subtitleEn: 'Kindness to tiny creatures and gratitude to Allah',
    readMinutes: 3,
    paragraphsAr: [
      'أعطى الله نبيه سليمان عليه السلام ملكاً عظيماً، وعلّمه لغة الطيور والحيوانات، فكان دائماً يشكر الله على هذه النعم ولا يتكبر أبداً.',
      'وذات يوم بينما كان يسير مع جيشه في وادي النمل، سمع نملة صغيرة تحذر أخواتها النملات: «يا أيها النمل ادخلوا مساكنكم»، فتبسّم سيدنا سليمان ضاحكاً من قولها وأوقف جيشه رحمةً بها ودعا الله شاكراً.',
      'كما علّمتنا قصة الهدهد معه أهمية الصدق ونقل الأخبار المفيدة والتأكد من الكلام قبل الحكم عليه.',
    ],
    paragraphsEn: [
      'Allah blessed Prophet Sulaiman (peace be upon him) with a great kingdom and the ability to understand birds and animals, yet he remained deeply humble and grateful.',
      'While passing through the Valley of Ants, he heard a tiny ant warn her fellow ants to enter their homes. Sulaiman smiled warmly, showed mercy to the tiny ants, and thanked Allah.',
      'And through the story of the Hoopoe bird, we learn honesty, responsibility, and verifying news before judging.',
    ],
    moralAr: 'القوي الحقيقي يرحم الضعيف حتى لو كان نملة صغيرة، ويشكر الله على كل نعمة.',
    moralEn: 'True strength means showing kindness even to the tiniest creature and thanking Allah.',
    quranRefAr: 'سورة النمل (الآيات ١٥–٢٨)',
    quranRefEn: 'Surah An-Naml (27:15–28)',
    parentTipAr: 'تحدث مع طفلك عن الرفق بالحيوانات والطيور، وردد معه دعاء سيدنا سليمان في الشكر.',
    parentTipEn: 'Talk about caring for animals and birds, and practice saying Alhamdulillah together.',
    quiz: [
      {
        questionAr: 'كيف تصرّف سيدنا سليمان عندما سمع كلام النملة الصغيرة؟',
        questionEn: 'How did Prophet Sulaiman respond when he heard the tiny ant?',
        optionsAr: ['تبسّم ورحمها وشكر الله', 'لم يهتم بها', 'غضب منها'],
        optionsEn: ['He smiled, showed mercy, and thanked Allah', 'He ignored her', 'He became angry'],
        correctIndex: 0,
        praiseAr: 'ممتاز يا بطل! رحمة سيدنا سليمان بالنملة درس جميل لكل مسلم.',
        praiseEn: 'Excellent! Mercy toward all creatures is a beautiful Islamic value.',
      },
      {
        questionAr: 'ما اسم الطائر الذكي الذي جاء لسيدنا سليمان بخبر مهم؟',
        questionEn: 'Which clever bird brought important news to Prophet Sulaiman?',
        optionsAr: ['البطريق', 'الهدهد', 'النعامة'],
        optionsEn: ['Penguin', 'The Hoopoe', 'Ostrich'],
        correctIndex: 1,
        praiseAr: 'ذكي جداً! إنه طائر الهدهد.',
        praiseEn: 'Spot on! It was the Hoopoe bird.',
      },
    ],
    keywords: ['سليمان', 'النملة', 'الهدهد', 'sulaiman', 'solomon', 'ant', 'hoopoe'],
  },
  {
    id: 'ibrahim_stars',
    ageGroup: '7-10',
    image: ibrahimStarsImg,
    imageAltAr: 'سماء ليل صافية تتلألأ بالنجوم والهلال فوق صحراء هادئة',
    imageAltEn: 'Clear starry night sky with glowing crescent moon above calm desert dunes',
    titleAr: 'سيدنا إبراهيم عليه السلام وتأمّل النجوم والكون',
    titleEn: 'Prophet Ibrahim & Contemplating the Stars',
    subtitleAr: 'كيف نستخدم عقلنا الجميل لنتعرف على خالق السماوات والأرض',
    subtitleEn: 'Using a curious mind to discover the Creator of the universe',
    readMinutes: 4,
    paragraphsAr: [
      'كان سيدنا إبراهيم عليه السلام منذ صغره ذكياً يحب التفكير والتأمل؛ نظر إلى السماء ليلاً فرأى كوكباً مضيئاً ثم غاب، ورأى القمر جميلاً ثم غاب، ورأى الشمس ساطعة ثم غربت.',
      'أراد سيدنا إبراهيم أن يعلّم قومه بالحكمة والمنطق أن النجوم والقمر والشمس كلها مخلوقات تتغير وتغيب، أما الله سبحانه وتعالى فهو الخالق الدائم الذي لا يغيب أبداً.',
      'وكان سيدنا إبراهيم كريماً جداً يحب إكرام الضيوف، وبنى مع ابنه سيدنا إسماعيل الكعبة المشرفة ليجعلها بيتاً للسلام والعبادة لكل الناس.',
    ],
    paragraphsEn: [
      'From a young age, Prophet Ibrahim (peace be upon him) loved to think deeply. Looking up at the night sky, he watched a bright star set, the glowing moon disappear, and the radiant sun go down.',
      'With gentle wisdom, he helped his people realize that stars, moon, and sun are created things that fade, whereas Allah is the Eternal Creator who never disappears.',
      'Prophet Ibrahim was also famous for hospitality and, together with his son Ismail, raised the foundations of the Holy Kaaba.',
    ],
    moralAr: 'التفكّر في جمال السماء والنجوم والطبيعة يقود قلوبنا إلى محبة الله الخالق العظيم.',
    moralEn: 'Observing the beauty of the stars and nature guides our hearts to love Allah.',
    quranRefAr: 'سورة الأنعام (الآيات ٧٥–٧٩) وسورة البقرة (١٢٧)',
    quranRefEn: 'Surah Al-An’am (6:75–79) & Surah Al-Baqarah (2:127)',
    parentTipAr: 'انظر مع طفلك إلى السماء في المساء واشرح له أن كل كوكب ونجمة تسير بنظام دقيق خلقه الله.',
    parentTipEn: 'Stargaze with your child tonight and reflect together on Allah’s wondrous creation.',
    quiz: [
      {
        questionAr: 'لماذا قال سيدنا إبراهيم إن النجوم والقمر والشمس ليست آلهة؟',
        questionEn: 'Why did Prophet Ibrahim explain that stars, moon, and sun are not gods?',
        optionsAr: ['لأنها صغيرة فقط', 'لأنها مخلوقات تغيب وتتغير، أما الله فدائم لا يغيب', 'لأنها بعيدة'],
        optionsEn: ['Because they are small', 'Because they set and change, while Allah is Eternal', 'Because they are far'],
        correctIndex: 1,
        praiseAr: 'أحسنت يا مفكر! الله وحده هو الخالق الدائم.',
        praiseEn: 'Brilliant thinking! Allah alone is the Eternal Creator.',
      },
      {
        questionAr: 'ما البيت المبارك الذي بناه سيدنا إبراهيم مع ابنه إسماعيل؟',
        questionEn: 'Which sacred house did Prophet Ibrahim build with his son Ismail?',
        optionsAr: ['الكعبة المشرفة', 'قلعة جبلية', 'منارة بحرية'],
        optionsEn: ['The Holy Kaaba', 'A mountain fortress', 'A lighthouse'],
        correctIndex: 0,
        praiseAr: 'رائع! الكعبة المشرفة هي قبلة المسلمين في كل العالم.',
        praiseEn: 'Awesome! The Holy Kaaba is the Qibla of Muslims worldwide.',
      },
    ],
    keywords: ['ابراهيم', 'إبراهيم', 'النجوم', 'الكعبة', 'ibrahim', 'abraham', 'stars'],
  },
  {
    id: 'yunus_sea',
    ageGroup: '7-10',
    image: yunusSeaImg,
    imageAltAr: 'بحر هادئ تحت ضوء القمر مع شاطئ مزهر بشجرة اليقطين الخضراء',
    imageAltEn: 'Calm moonlit ocean shore blooming with a sheltering green gourd vine',
    titleAr: 'سيدنا يونس عليه السلام ودعاء الفرج في البحر',
    titleEn: 'Prophet Yunus & The Prayer of Relief at Sea',
    subtitleAr: 'الاعتراف بالخطأ واللجوء إلى الله بالدعاء وقت الشدة',
    subtitleEn: 'Turning to Allah in sincere dua during hard moments',
    readMinutes: 4,
    paragraphsAr: [
      'خرج نبي الله يونس عليه السلام غاضباً من عناد قومه قبل أن يأذن الله له، وركب سفينة في البحر، فهاجت الأمواج وابتلعه حوت عظيم بأمر الله دون أن يؤذيه.',
      'في ظلمات البحر، لم ييأس سيدنا يونس أبداً، بل اعترف بخطئه وسبّح ربه بقلب صادق: ﴿لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾.',
      'فاستجاب الله لدعائه، وأمر الحوت أن يخرجه على الشاطئ بسلام، وأنبت له شجرة يقطين خضراء تظلله وتشفيه، وعاد إلى قومه فآمنوا جميعاً!',
    ],
    paragraphsEn: [
      'Prophet Yunus (peace be upon him) left his town before receiving Allah’s permission. At sea, a storm rose and a great whale swallowed him safely by Allah’s command.',
      'In the depths of the dark ocean, Yunus never lost hope. He called upon Allah sincerely: “There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.”',
      'Allah answered him immediately, brought him safely to shore, grew a sheltering gourd plant for him, and his entire community believed!',
    ],
    moralAr: 'مهما كان الموقف صعباً، لا تيأس أبداً — الدعاء الصادق والاستغفار يفتحان أبواب الفرج.',
    moralEn: 'No matter how difficult a situation feels, never lose hope — sincere dua brings relief.',
    quranRefAr: 'سورة الأنبياء (٨٧–٨٨) وسورة الصافات (١٣٩–١٤٨)',
    quranRefEn: 'Surah Al-Anbiya (21:87–88) & Surah As-Saffat (37:139–148)',
    parentTipAr: 'حفّظ طفلك دعاء سيدنا يونس القصير ليقوله كلما شعر بالقلق أو واجه صعوبة في الدراسة أو الحياة.',
    parentTipEn: 'Help your child memorize the short dua of Prophet Yunus to recite whenever feeling worried.',
    quiz: [
      {
        questionAr: 'ماذا فعل سيدنا يونس عليه السلام وهو في بطن الحوت؟',
        questionEn: 'What did Prophet Yunus do inside the whale?',
        optionsAr: ['يئس وتوقف عن الدعاء', 'سبّح الله ودعاه بصدق واستغفره', 'نام فقط'],
        optionsEn: ['Gave up hope', 'Praised Allah and made sincere dua', 'Only slept'],
        correctIndex: 1,
        praiseAr: 'أحسنت! الدعاء الصادق والتسبيح نجّيا سيدنا يونس بإذن الله.',
        praiseEn: 'Bravo! Sincere remembrance and dua brought Allah’s rescue.',
      },
      {
        questionAr: 'ماذا أنبت الله لسيدنا يونس على الشاطئ لتظلله؟',
        questionEn: 'What plant did Allah grow to shade Prophet Yunus on the shore?',
        optionsAr: ['شجرة من يقطين', 'صبار شائك', 'نخلة جافة'],
        optionsEn: ['A leafy gourd vine (Yaqtin)', 'A thorny cactus', 'A dry palm'],
        correctIndex: 0,
        praiseAr: 'ممتاز يا بطل! شجرة اليقطين المباركة.',
        praiseEn: 'Great answer! The lush sheltering gourd plant.',
      },
    ],
    keywords: ['يونس', 'الحوت', 'اليقطين', 'لا اله الا انت سبحانك', 'yunus', 'jonah', 'whale'],
  },
  {
    id: 'yusuf_forgiveness',
    ageGroup: '10-13',
    image: ibrahimStarsImg,
    imageAltAr: 'سماء مرصعة بالنجوم تذكر برؤيا سيدنا يوسف الصادقة',
    imageAltEn: 'Starry sky symbolizing Prophet Yusuf’s dream of eleven stars, sun, and moon',
    titleAr: 'سيدنا يوسف عليه السلام — أحسن القصص في الصدق والعفو',
    titleEn: 'Prophet Yusuf — Truthfulness, Integrity & Forgiveness',
    subtitleAr: 'كيف يصنع الإحسان والأمانة والعفو قائداً حكيماً',
    subtitleEn: 'How honesty, excellence, and forgiveness shape a noble leader',
    readMinutes: 4,
    paragraphsAr: [
      'رأى سيدنا يوسف وهو فتى صغير أحد عشر كوكباً والشمس والقمر له ساجدين، ومرّ بابتلاءات صعبة حين ألقاه إخوته في البئر ثم سُجن ظلماً، لكنه ظلّ محافظاً على أمانته وحسن خلقه في كل مكان.',
      'ولأنه كان صادقاً أميناً عالماً، جعله الله أميناً على خزائن مصر فأنقذ البلاد والعباد من سبع سنوات من القحط بحكمة وتخطيط متقن.',
      'وحين جاءه إخوته نادمين، لم ينتقم منهم رغم قدرته، بل عفا عنهم بكلمته العظيمة: ﴿لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ يَغْفِرُ اللَّهُ لَكُمْ﴾، واجتمعت الأسرة من جديد في مصر بسلام.',
    ],
    paragraphsEn: [
      'Prophet Yusuf (peace be upon him) faced severe trials from childhood — thrown into a well and imprisoned unjustly — yet he never compromised his honesty, dignity, or kindness.',
      'Because of his trustworthiness and wisdom, Allah placed him in charge of Egypt’s storehouses, where his careful planning saved entire nations from seven years of famine.',
      'When his brothers stood before him in remorse, he chose mercy over vengeance: “No blame will there be upon you today. May Allah forgive you.”',
    ],
    moralAr: 'من يتّقِ الله ويصبر ويحسن للناس يرفعه الله، وأعظم الشجاعة هي العفو عند المقدرة.',
    moralEn: 'Mindfulness of Allah, patience, and excellence elevate a person — and forgiving when strong is true courage.',
    quranRefAr: 'سورة يوسف كاملة (أحسن القصص)',
    quranRefEn: 'Surah Yusuf (Chapter 12)',
    parentTipAr: 'ناقش مع ابنك أو ابنتك معنى التخطيط للمستقبل مثل خطة سيدنا يوسف في السنوات السبع، ومعنى العفو عن الإخوة.',
    parentTipEn: 'Discuss with your pre-teen how Prophet Yusuf combined planning, integrity, and forgiving his brothers.',
    quiz: [
      {
        questionAr: 'كيف تعامل سيدنا يوسف مع إخوته عندما عادوا إليه في مصر؟',
        questionEn: 'How did Prophet Yusuf treat his brothers when they came to him in Egypt?',
        optionsAr: ['عاقبهم بشدة', 'عفا عنهم ودعا لهم بالمغفرة', 'طردهم من مصر'],
        optionsEn: ['Punished them harshly', 'Forgave them and prayed for Allah’s pardon', 'Sent them away'],
        correctIndex: 1,
        praiseAr: 'أحسنت! العفو عند المقدرة من أعظم أخلاق الأنبياء.',
        praiseEn: 'Well done! Forgiving from a position of strength is true nobility.',
      },
      {
        questionAr: 'كيف أنقذ سيدنا يوسف أهل مصر من سنوات الجفاف؟',
        questionEn: 'How did Prophet Yusuf save Egypt from the famine years?',
        optionsAr: ['بالتخطيط الحكيم وحفظ القمح في سنابله', 'بإهدار الطعام', 'لم يخطط للمستقبل'],
        optionsEn: ['Wise planning and storing wheat carefully', 'Wasting food', 'Without planning'],
        correctIndex: 0,
        praiseAr: 'رائع! الأمانة والتخطيط العلمي ينقذان المجتمعات.',
        praiseEn: 'Spot on! Integrity and smart planning save whole communities.',
      },
    ],
    keywords: ['يوسف', 'سورة يوسف', 'مصر', 'العفو', 'yusuf', 'joseph'],
  },
  {
    id: 'musa_trust',
    ageGroup: '10-13',
    image: yunusSeaImg,
    imageAltAr: 'بحر هادئ يذكّر بحفظ الله لسيدنا موسى عليه السلام ومعجزة البحر',
    imageAltEn: 'Calm moonlit sea recalling Allah’s protection of Prophet Musa',
    titleAr: 'سيدنا موسى عليه السلام واليقين بالله «كلا إن معي ربي»',
    titleEn: 'Prophet Musa & Unshakable Trust in Allah',
    subtitleAr: 'الشجاعة في الحق واليقين بأن الله معنا ولا يخذل الصادقين',
    subtitleEn: 'Courage for truth and certainty that Allah never abandons the truthful',
    readMinutes: 4,
    paragraphsAr: [
      'حفظ الله سيدنا موسى منذ كان رضيعاً في التابوت في نهر النيل، حتى تربى قوياً أميناً يقف مع الضعفاء ويساعد المحتاجين دون انتظار مقابل كما فعل مع الفتاتين في مدين.',
      'ولما بعثه الله لدعوة فرعون، أمره الله هو وأخاه هارون أن يتكلما بالقول اللين والأدب رغم طغيان فرعون، ليعلمنا أن الحق لا يحتاج إلى فظاظة بل إلى قوة حجة وحسن خلق.',
      'وعندما وقف أمام البحر وخلفه جيش فرعون، قال بثبات ويقين عظيم: ﴿كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ﴾، فانفلق البحر بأمر الله ونجا المؤمنون.',
    ],
    paragraphsEn: [
      'Allah protected Prophet Musa (peace be upon him) from infancy in the Nile, raising him to be strong, trustworthy, and quick to help those in need without asking for reward.',
      'When sent to Pharaoh alongside his brother Harun, Allah instructed them to speak gently — teaching us that truth shines brightest with courtesy and courage.',
      'Standing before the sea with Pharaoh’s army behind, Musa declared with unshakable certainty: “No! Indeed, with me is my Lord; He will guide me.” And Allah parted the sea.',
    ],
    moralAr: 'كن شجاعاً في قول الحق بأدب، واثقاً دائماً أن الله معك يهديك ويحفظك.',
    moralEn: 'Be courageous in truth with gentle manners, always certain that Allah is with you.',
    quranRefAr: 'سورة الشعراء (٦١–٦٣) وسورة طه (٤٣–٤٤) وسورة القصص',
    quranRefEn: 'Surah Ash-Shu’ara (26:61–63) & Surah Ta-Ha (20:43–44)',
    parentTipAr: 'اسأل طفلك عن موقف شعر فيه بالخوف وكيف تمنحه آية «إن معي ربي سيهدين» طمأنينة وثقة.',
    parentTipEn: 'Talk about how remembering “Allah is with me” brings calm courage when facing a challenge.',
    quiz: [
      {
        questionAr: 'ماذا قال سيدنا موسى عندما رأى البحر أمامه وجيش فرعون خلفه؟',
        questionEn: 'What did Prophet Musa say when facing the sea with Pharaoh behind?',
        optionsAr: ['كلا إن معي ربي سيهدين', 'لا يوجد أمل', 'سنعود للخلف'],
        optionsEn: ['No! Indeed, with me is my Lord; He will guide me', 'There is no hope', 'Let us turn back'],
        correctIndex: 0,
        praiseAr: 'ممتاز يا بطل! هذا هو اليقين الحقيقي بالله.',
        praiseEn: 'Awesome! That is true certainty and trust in Allah.',
      },
      {
        questionAr: 'كيف أمر الله سيدنا موسى وأخاه هارون أن يتكلما مع فرعون؟',
        questionEn: 'How did Allah instruct Musa and Harun to speak to Pharaoh?',
        optionsAr: ['بالصراخ والغضب', 'بالقول الليّن والأدب', 'بالسخرية'],
        optionsEn: ['With shouting and anger', 'With gentle, courteous words', 'With mockery'],
        correctIndex: 1,
        praiseAr: 'أحسنت! القول الليّن وحسن الأدب من أجمل أخلاق المسلم.',
        praiseEn: 'Well done! Gentle speech and good manners reflect true faith.',
      },
    ],
    keywords: ['موسى', 'فرعون', 'البحر', 'النيل', 'هارون', 'musa', 'moses'],
  },
];
