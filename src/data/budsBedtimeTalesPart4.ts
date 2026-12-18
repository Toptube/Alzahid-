import type { BedtimeTaleItem } from './budsBedtimeTalesData';

/**
 * Shelf 4 (Orders 29..36): كنوز الحكايات التراثية مع جدو حسام الزاهد والأطفال الستة
 * (نانا، ديدو، ميمو، ميرا، لولو، إيمي)
 */
export const BEDTIME_TALES_PART4_HERITAGE: BedtimeTaleItem[] = [
  // =========================================================================
  // 29. الفتاة الأمينة وبائعة اللبن في ليل المدينة المنوّرة
  // =========================================================================
  {
    id: 'tale-29-milk-seller-daughter',
    order: 29,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'مراقبة الله في الخفاء',
    valueBadgeEn: 'Allah Always Sees Us',
    title: {
      ar: 'حدوتة البنت الأمينة وسيدنا عمر في ليل المدينة',
      en: 'The Honest Milk-Seller’s Daughter in Madinah',
      es: 'La joven honesta de la leche en Medina',
      fr: 'La jeune fille honnête de Médine',
      nl: 'Het eerlijke meisje in Medina',
      de: 'Das ehrliche Mädchen in Medina',
      tr: 'Medine’de Dürüst Sütçü Kızı',
      id: 'Gadis Jujur Penjual Susu di Madinah',
      it: 'La ragazza onesta del latte a Medina',
    },
    teaserAr:
      'في ليل المدينة الهادئ، سيدنا عمر بن الخطاب سمع حوار مدهش بين أم وبنتها عن غش اللبن... والبنت قالت كلمة هزت التاريخ كله!',
    teaserEn:
      'On a quiet night in Madinah, Umar ibn al-Khattab overhears an unforgettable dialogue about honesty when nobody is watching!',
    chapters: [
      {
        chapterTitleAr: 'جولة سيدنا عمر بالليل',
        chapterTitleEn: 'Umar’s Night Walk in Madinah',
        textAr: [
          'ديدو قال، احكيلنا بقى يا جدو قصة البنت الأمينة وبائعة اللبن في المدينة المنوّرة!',
          'جدو حسام الزاهد قال، في زمن الخليفة العادل سيدنا عمر بن الخطاب رضي الله عنه، كان بيحب ينزل يتمشى في شوارع المدينة بالليل عشان يطمن على الناس ويشوف مين محتاج مساعدة.',
          'لولو قالت، قد إيه كان حاكم رحيم وبيخاف على رعيته يا جدو!',
          'جدو حسام الزاهد قال، وهو ماشي جنب بيت بسيط، وقف يستريح شوية، فسمع صوت أم بتتكلم مع بنتها جوه البيت قبل الفجر.',
        ].join('\n'),
        textEn: [
          'Dido said, Tell us Grandpa the story of the honest girl and the milk-seller in Madinah!',
          'Grandpa Hussam Al-Zahid said, During the rule of the just Caliph Umar ibn al-Khattab, he walked through Madinah’s quiet streets at night to check if any family needed help.',
          'Lolo said, What a caring and humble leader, Grandpa!',
          'Grandpa Hussam Al-Zahid said, Pausing to rest beside a modest house before Fajr, he overheard a mother speaking to her daughter inside.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلمة الحق اللي نوّرت الليل',
        chapterTitleEn: 'The Truthful Words That Lit the Night',
        textAr: [
          'جدو حسام الزاهد قال، الأم قالت لبنتها: قومي يا بنتي زوّدي شوية مية على اللبن عشان يكتر ونكسب أكتر! فالبنت الصالحة قالت بأدب: يا أمي، أمير المؤمنين عمر منع غش اللبن!',
          'نانا قالت، والأم ردت قالت إيه يا جدو؟',
          'جدو حسام الزاهد قال، الأم قالت لها: وإحنا بالليل فين عمر عشان يشوفنا؟! ساعتها البنت قالت أعظم جملة في الدنيا: «يا أمي، إن كان عمر لا يرانا، فإن ربّ عمر يرانا!»',
          'ميمو قال، الله أكبر! كلمة زي النور: ربنا شايفنا حتى لو محدش شايفنا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The mother said: Daughter, mix a little water into the milk so we have more to sell! The righteous daughter replied gently: Mother, Caliph Umar forbade watering down milk!',
          'Nana said, What did the mother answer, Grandpa?',
          'Grandpa Hussam Al-Zahid said, She said: It’s the middle of the night—where is Umar to see us? And the girl spoke words that echoed through history: "Mother, if Umar cannot see us, surely the Lord of Umar sees us!"',
          'Mimo said, Allahu Akbar! What shining words—Allah sees us even when nobody else does!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'مكافأة الأمانة العظيمة',
        chapterTitleEn: 'The Great Reward of Honesty',
        textAr: [
          'جدو حسام الزاهد قال، سيدنا عمر اتأثر أوي بكلامها الصادق، فطلب من ابنه عاصم يروح يخطب البنت الأمينة دي، ومن ذريتها جه الخليفة العادل العظيم عمر بن عبد العزيز!',
          'ميرا قالت، يا سلام! شوفوا الأمانة والصدق عملوا إيه ورفعوا شأنها إزاي!',
          'إيمي قالت، الغش وحش أوي يا جدو، إنما الأمانة بتجيب بركة كبيرة.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Umar was deeply moved by her integrity and asked his son Asim to marry that noble girl—and from her lineage came the famously just ruler Umar ibn Abd al-Aziz!',
          'Mira said, Wow! Look how honesty lifted her name forever!',
          'Emy said, Cheating is never right, Grandpa—honesty brings huge blessings.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'إحسان ومراقبة ربنا',
        chapterTitleEn: 'Remembering Allah Sees Us',
        textAr: [
          'جدو حسام الزاهد قال، في الامتحان، في اللعب، وفي البيت... لما تفتكر إن ربنا شايفك دايماً، عمرك ما تغش ولا تظلم حد.',
          'ديدو قال، إن كان الناس مش شايفيننا، فرب الناس شايفنا وبيحبنا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, In a test, in a game, or at home—when you remember Allah sees you, you never cheat or treat anyone unfairly.',
          'Dido said, Even when people aren’t looking, the Lord of all people sees and loves the honest!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'نانا قالت، هكون أمينة في كل حاجة حتى لو لوحدي.',
          'لولو قالت، وهنصح اللي حواليا بأدب وحب زي البنت الصالحة.',
          'ميمو قال، جدو... إنت عارف إيه أغرب قصة سحابة في التاريخ؟ سحابة نزل منها صوت بينادي على اسم راجل عشان تسقي بستانه هو بس!',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة السحابة العجيبة اللي أمطرت فوق بستان راجل واحد، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, I will be honest in everything, even when alone.',
          'Lolo said, And I will remind others kindly and politely just like that wise girl.',
          'Mimo said, Grandpa... know the most amazing cloud story ever? A cloud called out a man’s name and rained ONLY on his garden!',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the miraculous cloud that rained on one man’s orchard... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الموقف اللي تقدر تثبت فيه أمانتك حتى لو مفيش حد شايفك غير ربنا؟',
    grandpaQuestionEn: 'In what everyday moment can you choose honesty even when only Allah is watching?',
    heartSparkAr: 'أعلى درجات الأمانة هي إنك تعبد الله وتصدق مع الناس كأنك تراه، فإن لم تكن تراه فإنه يراك.',
    heartSparkEn: 'The highest honesty is doing what is right because Allah always sees us.',
    nextStoryId: 'tale-30-cloud-one-garden',
    nextStoryLabelAr: 'الحدوتة الجاية: السحابة العجيبة التي أمطرت على بستان واحد',
    nextStoryLabelEn: 'Next Tale: The Miraculous Cloud That Watered One Garden',
    keywords: ['الأمانة', 'بائعة اللبن', 'سيدنا عمر', 'مراقبة الله', 'جدو حسام', 'madinah', 'milk'],
  },

  // =========================================================================
  // 30. السحابة العجيبة التي أمطرت فوق بستان رجل واحد!
  // =========================================================================
  {
    id: 'tale-30-cloud-one-garden',
    order: 30,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'بركة العدل والعطاء',
    valueBadgeEn: 'Blessing of Fair Giving',
    title: {
      ar: 'حدوتة السحابة العجيبة وبستان الراجل الطيب',
      en: 'The Miraculous Cloud That Watered One Garden',
      es: 'La nube milagrosa que regó un solo huerto',
      fr: 'Le nuage miraculeux qui arrosa un seul verger',
      nl: 'De wonderwolk die één boomgaard besproeide',
      de: 'Die Wunderwolke über dem einen Garten',
      tr: 'Tek Bir Bahçeyi Sulayan Mucize Bulut',
      id: 'Awan Ajaib yang Menyiram Satu Kebun',
      it: 'La nuvola miracolosa che innaffiò un solo giardino',
    },
    teaserAr:
      'مسافر في الصحرا سمع صوت من سحابة في السما: «اسقِ حديقة فلان!» فمشي وراها لحد ما عرف السر العجيب اللي الراجل ده بيعمله!',
    teaserEn:
      'A traveler in the desert hears a voice from a cloud: "Water so-and-so’s garden!"—he follows it and discovers the gardener’s beautiful secret!',
    chapters: [
      {
        chapterTitleAr: 'الصوت العجيب في السحابة',
        chapterTitleEn: 'The Voice in the Cloud',
        textAr: [
          'ميمو قال، يلا يا جدو احكيلنا حدوتة السحابة العجيبة اللي أمطرت على بستان واحد!',
          'جدو حسام الزاهد قال، القصة دي حكاها لنا سيدنا النبي ﷺ في صحيح مسلم! في يوم كان في راجل ماشي في صحرا فاضية، وفجأة سمع صوت جاي من سحابة فوقه بيقول: «اسقِ حديقة فلان!»',
          'إيمي قالت، إيه ده يا جدو؟! سحابة رايحة بالاسم لحديقة راجل معين؟!',
          'جدو حسام الزاهد قال، الراجل المسافر استغرب أوي ومشي ورا السحابة عشان يشوف هتروح فين!',
        ].join('\n'),
        textEn: [
          'Mimo said, Come on Grandpa, tell us about the miraculous cloud that rained on one garden!',
          'Grandpa Hussam Al-Zahid said, Prophet Muhammad ﷺ told us this true story! A man walking across an open desert heard a voice from a cloud overhead saying: "Water the garden of so-and-so!"',
          'Emy said, Wait Grandpa?! A cloud sent by name to one specific garden?!',
          'Grandpa Hussam Al-Zahid said, The traveler was amazed and followed the cloud to see where it would go!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المطر نزل على بستان واحد!',
        chapterTitleEn: 'Rain Over One Orchard!',
        textAr: [
          'جدو حسام الزاهد قال، السحابة فضلت ماشية لحد ما وقفت فوق أرض صخرية، ونزلت ميتها كلها في مجرى واحد، والمية جريت لحد ما دخلت بستان راجل طيب واقف بيحوّل المية للشجر!',
          'ديدو قال، يا سبحان الله! والمسافر سأله إيه اسمك يا عم؟',
          'جدو حسام الزاهد قال، سأله عن اسمه فطلع نفس الاسم بالظبط اللي سمعه في السحابة! فقاله المسافر: أنا سمعت السحابة بتنادي باسمك... قولي بالله عليك إنت بتعمل إيه عشان ربنا يكرمك كده؟',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The cloud drifted to a rocky slope and poured all its rain into a single stream that flowed straight into the orchard of a kind man guiding the water to his trees!',
          'Dido said, SubhanAllah! Did the traveler ask his name?',
          'Grandpa Hussam Al-Zahid said, He did—and it was the exact name he heard in the cloud! So he asked: Tell me, what good deed do you do that Allah honored you like this?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'سر الأتلات التلاتة',
        chapterTitleEn: 'The Secret of Three Thirds',
        textAr: [
          'جدو حسام الزاهد قال، الراجل الطيب قاله بتواضع: لما البستان بيطلع ثمر، بقسمه ٣ أتلات بالعدل: تلت أتصدق بيه على الفقراء والمساكين، وتلت آكل منه أنا وعيلتي، وتلت أرجّعه أزرعه تاني في الأرض!',
          'نانا قالت، الله! عشان كده ربنا سخر له السحابة من السما تسقي بستانه!',
          'لولو قالت، بيتصدق وبيطعم أهله وبيشتغل بإتقان... تلاتة مع بعض!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The gardener answered humbly: Whenever my orchard bears fruit, I divide it fairly into three thirds—one third I give in charity to the poor, one third feeds my family, and one third I plant back into the soil!',
          'Nana said, SubhanAllah! That is why Allah sent a cloud straight from the sky to water his trees!',
          'Lolo said, Giving to the needy, caring for family, and working hard—all three together!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كيف نطبق قاعدة التلاتة؟',
        chapterTitleEn: 'How Can We Live the Rule of Three?',
        textAr: [
          'ميرا قالت، يعني حتى في مصروفنا يا جدو نقدر نعمل كده: جزء للخير والصدقة، وجزء لينا، وجزء نحوّشه للمستقبل!',
          'جدو حسام الزاهد ابتسم وقال، يا عيني عليكي يا ميرا! ده ذكاء وبركة ما بعدها بركة!',
        ].join('\n'),
        textEn: [
          'Mira said, Even with our allowance, Grandpa, we can do that: some for charity, some for ourselves, and some saved for the future!',
          'Grandpa Hussam Al-Zahid smiled and said, Brilliant Mira! That brings wisdom and endless blessing!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ميمو قال، اللي يرحم الفقراء ربنا بيبعتله رزقه لحد عنده.',
          'ديدو قال، وأنا هقسم مصروفي بالعدل زي صاحب البستان.',
          'لولو قالت، جدو... إيه قصة التلات صحاب اللي اتحبسوا جوه غار واتسدت عليهم صخرة عملاقة ومحدش قدر يزقها غير بدعائهم؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى مغامرة الأصدقاء التلاتة والصخرة العملاقة عند باب الغار، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mimo said, Whoever helps the poor has Allah send blessings right to their doorstep.',
          'Dido said, And I will divide my allowance fairly just like the orchard owner.',
          'Lolo said, Grandpa... what about the three friends trapped inside a cave behind a giant boulder that only moved when they prayed?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the three friends and the giant boulder at the cave mouth... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لو عندك مصروف أو هدية حلوة، إزاي تقسمها بين نفسك وبين الخير والتوفير؟',
    grandpaQuestionEn: 'If you have allowance money or treats, how would you divide them between yourself, charity, and saving?',
    heartSparkAr: 'من أخرج حق الفقراء من رزقه بارك الله له وسخّر له أسباب الخير من السماء.',
    heartSparkEn: 'Whoever shares their blessings with those in need receives miraculous provision from Allah.',
    nextStoryId: 'tale-31-three-friends-cave',
    nextStoryLabelAr: 'الحدوتة الجاية: الأصدقاء التلاتة والصخرة العملاقة',
    nextStoryLabelEn: 'Next Tale: The Three Friends and the Cave Boulder',
    keywords: ['السحابة', 'البستان', 'الصدقة', 'العدل', 'جدو حسام', 'cloud', 'garden'],
  },

  // =========================================================================
  // 31. مغامرة الأصدقاء الثلاثة والصخرة العملاقة عند باب الغار
  // =========================================================================
  {
    id: 'tale-31-three-friends-cave',
    order: 31,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'desert_stars',
    valueBadgeAr: 'الإخلاص وتفريج الكربات',
    valueBadgeEn: 'Sincerity Moves Mountains',
    title: {
      ar: 'حدوتة التلات صحاب والصخرة العملاقة في الغار',
      en: 'The Three Friends and the Giant Cave Boulder',
      es: 'Los tres amigos y la gran roca en la cueva',
      fr: 'Les trois amis et le rocher devant la grotte',
      nl: 'De drie vrienden en het enorme rotsblok',
      de: 'Die drei Freunde und der riesige Felsbrocken',
      tr: 'Üç Arkadaş ve Mağara Kapısındaki Dev Kaya',
      id: 'Tiga Sahabat dan Batu Besar di Pintu Gua',
      it: 'I tre amici e il grande masso nella grotta',
    },
    teaserAr:
      'مطر شديد خلّى ٣ صحاب يدخلوا غار في الجبل، وفجأة صخرة عملاقة وقعت وسدت الباب! مفيش أي مخرج غير عمل صالح خالص لربنا!',
    teaserEn:
      'Heavy rain drives three friends into a mountain cave when a giant boulder rolls shut across the entrance—only sincere good deeds can move it!',
    chapters: [
      {
        chapterTitleAr: 'الصخرة اللي سدت باب الغار',
        chapterTitleEn: 'The Boulder That Sealed the Cave',
        textAr: [
          'لولو قالت، احكيلنا يا جدو حكاية التلات صحاب والصخرة العملاقة في الغار!',
          'جدو حسام الزاهد قال، زمان أوي كان في ٣ صحاب مسافرين، والمطرة نزلت جامد فدخلوا يستخبوا جوه غار في الجبل... وفجأة: «بوووم!» صخرة ضخمة قد الأوضة اتدحرجت وسدت باب الغار كله!',
          'إيمي قالت، يا رب استر! حاولوا يزقوها يا جدو؟',
          'جدو حسام الزاهد قال، زقّوها بكل قوتهم ما اتحركتش ولا سنتي! فساعتها قالوا: مفيش حد ينجينا غير ربنا... كل واحد يدعي ربنا بأخلص عمل صالح عمله في حياته!',
        ].join('\n'),
        textEn: [
          'Lolo said, Tell us Grandpa the story of the three friends and the giant cave boulder!',
          'Grandpa Hussam Al-Zahid said, Long ago three travelers ducked into a mountain cave during a storm—when BOOM! A massive boulder rolled down and sealed the cave mouth completely!',
          'Emy said, Oh my! Did they try pushing it, Grandpa?',
          'Grandpa Hussam Al-Zahid said, They pushed with all their might and it didn’t budge an inch! So they said: Only Allah can save us—let each of us pray by the most sincere good deed we ever did for Him alone!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الدعوة الأولى: برّ الوالدين',
        chapterTitleEn: 'First Prayer: Honoring Parents',
        textAr: [
          'جدو حسام الزاهد قال، الأول رفع إيده وقال: يا رب، كان عندي أم وأب كبار في السن، وفي ليلة رجعت باللبن لقيتهم ناموا، ففضلت واقف بالطبق طول الليل ما أكلتش ولا نمت لحد ما صحوا الفجر وشربوا... يا رب لو كنت عملت ده خالص لوجهك فرّج عننا!',
          'ديدو قال، الصخرة اتحركت يا جدو؟!',
          'جدو حسام الزاهد قال، اتحركت تلت المسافة ودخل أول شعاع نور، لكن لسه مش قادرين يخرجوا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The first man prayed: O Allah, I had elderly parents; one night I brought their warm milk and found them asleep, so I stood patiently holding the bowl all night until they woke at Fajr—if I did that solely for You, relieve us!',
          'Dido said, Did the boulder move, Grandpa?!',
          'Grandpa Hussam Al-Zahid said, It slid one-third open, letting in a beam of light—not quite enough to escape yet!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الدعوة التانية والتالتة: الأمانة والعفاف',
        chapterTitleEn: 'Second & Third Prayers: Honoring Trust',
        textAr: [
          'جدو حسام الزاهد قال، التاني دعا ربنا بعفته وخوفه من الله لما ساعد قريبته المحتاجة لوجه الله وبس... فالصخرة اتحركت التلت التاني!',
          'نانا قالت، والتالت دعا بإيه يا جدو؟',
          'جدو حسام الزاهد قال، التالت قال: يا رب، استأجرت عامل ومشي قبل ما ياخد أجرته، فحفظت له فلوسه وتاجرت له بيها لحد ما بقت بقر وغنم كتير، ولما رجع بعد سنين اديتها له كلها من غير ما أنقص منها حاجة! لو كنت عملت ده عشان رضاك افتح لنا الباب!',
          'ميرا قالت، والصخرة اتفتحت كلها يا جدو؟!',
          'جدو حسام الزاهد قال، اتزحزحت الصخرة العملاقة كلها وخرجوا التلاتة بيمشوا تحت الشمس وهم بيحمدوا ربنا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The second prayed by his purity and fear of Allah when he helped a relative in need for Allah’s sake alone—and the boulder rolled another third!',
          'Nana said, And what did the third friend pray by, Grandpa?',
          'Grandpa Hussam Al-Zahid said, He prayed: O Allah, a worker left without taking his wage, so I invested it faithfully for him until it grew into herds of cattle and sheep, and when he returned years later I gave him every single one! If I did that purely for You, open our way!',
          'Mira said, Did the whole boulder roll aside, Grandpa?!',
          'Grandpa Hussam Al-Zahid said, The giant boulder rolled right out of the way, and all three walked out into the sunshine praising Allah!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كنز العمل الصالح الخالص',
        chapterTitleEn: 'The Treasure of Sincere Deeds',
        textAr: [
          'جدو حسام الزاهد قال، العمل الصالح الخالص اللي بنعمله لرضا ربنا—زي برّ الوالدين والأمانة—بيبقى زي الدرع اللي ربنا بينجينا بيه في وقت الشدة.',
          'ميمو قال، سبحان الله! الأعمال الحلوة بتحرّك الصخور!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Sincere deeds done purely to please Allah—like honoring parents and guarding trusts—become a shield that rescues us in hard times.',
          'Mimo said, SubhanAllah! Good deeds can literally move mountains!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'إيمي قالت، هعمل الخير عشان ربنا يرضى عني مش عشان حد يشكرني.',
          'ديدو قال، برّ ماما وبابا وحفظ الأمانة من أعظم الأعمال عند ربنا.',
          'نانا قالت، جدو... ليه الراجل العجوز في الحكاية التانية زرع شتلة نخلة صغيرة رغم إنها هتكبر بعد سنين طويلة؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة الشيخ الحكيم وشتلة النخلة الصغيرة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Emy said, I will do good to please Allah, not just to be praised.',
          'Dido said, Honoring Mom and Dad and keeping trusts are among the greatest deeds.',
          'Nana said, Grandpa... why did the wise old man in the other story plant a tiny palm shoot even though it takes years to bear dates?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the wise old man planting a baby palm tree... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه أحلى عمل صالح عملته لرضا ربنا بس وتحب تدعي ربنا بيه؟',
    grandpaQuestionEn: 'What sincere good deed have you done purely to please Allah?',
    heartSparkAr: 'الإخلاص وبرّ الوالدين والأمانة مفاتيح بتفرّج أصعب الكربات بإذن الله.',
    heartSparkEn: 'Sincerity, honoring parents, and trustworthiness unlock every hardship by Allah’s grace.',
    nextStoryId: 'tale-32-old-man-palm-tree',
    nextStoryLabelAr: 'الحدوتة الجاية: الشيخ الحكيم وشتلة النخلة الصغيرة',
    nextStoryLabelEn: 'Next Tale: The Wise Old Man Planting a Palm Tree',
    keywords: ['الغار', 'الصخرة', 'الإخلاص', 'بر الوالدين', 'جدو حسام', 'cave', 'sincerity'],
  },

  // =========================================================================
  // 32. الشيخ الحكيم وشتلة النخلة الصغيرة التي ستُثمر للقادمين
  // =========================================================================
  {
    id: 'tale-32-old-man-palm-tree',
    order: 32,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'حبّ الخير للأجيال القادمة',
    valueBadgeEn: 'Planting Good for Tomorrow',
    title: {
      ar: 'حدوتة الشيخ الحكيم وشتلة النخلة الصغيرة',
      en: 'The Wise Old Man and the Baby Palm Tree',
      es: 'El anciano sabio y la pequeña palmera',
      fr: 'Le sage vieillard et le jeune palmier',
      nl: 'De wijze oude man en het kleine palmboompje',
      de: 'Der weise alte Mann und die kleine Palme',
      tr: 'Bilge İhtiyar ve Küçük Hurma Fidanı',
      id: 'Orang Tua Bijak yang Menanam Pohon Kurma',
      it: 'Il vecchio saggio e la piccola palma',
    },
    teaserAr:
      'راجل عجوز بيزرع شتلة نخلة صغيرة بتاخد سنين عشان تطرح بلح، فمرّ عليه ملك واستغرب... لكن رد الشيخ الحكيم خلّى الملك يبتسم ويكافئه!',
    teaserEn:
      'An elderly man plants a baby date palm that takes years to bear fruit; a passing king asks why—and his wise answer wins every heart!',
    chapters: [
      {
        chapterTitleAr: 'النخلة الصغيرة والملك المندهش',
        chapterTitleEn: 'The Baby Palm and the Surprised King',
        textAr: [
          'نانا قالت، احكيلنا بقى يا جدو قصة الشيخ الحكيم وشتلة النخلة!',
          'جدو حسام الزاهد قال، كان فيه راجل كبير وطيب شعره أبيض زي القطن واقف في بستانه بيزرع شتلة نخلة صغننة بحب وصبر... عدّى عليه ملك البلاد واستغرب جداً!',
          'ديدو قال، استغرب ليه يا جدو؟',
          'جدو حسام الزاهد قال، الملك قاله: يا عم، النخلة دي بتاخد سنين طويلة عشان تكبر وتطلع بلح... إنت بتزرعها ليه وإنت كبير في السن؟',
        ].join('\n'),
        textEn: [
          'Nana said, Tell us Grandpa about the wise old man and the baby palm tree!',
          'Grandpa Hussam Al-Zahid said, A gentle elderly man with snow-white hair was patiently planting a tiny palm shoot in his orchard when the king rode by and stopped in surprise!',
          'Dido said, Why was the king surprised, Grandpa?',
          'Grandpa Hussam Al-Zahid said, The king asked: Good sir, a date palm takes many years before it bears fruit—why plant it now at your age?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'أجمل حكمة في البستان',
        chapterTitleEn: 'The Wisest Answer in the Orchard',
        textAr: [
          'جدو حسام الزاهد قال، الشيخ الحكيم ابتسم ابتسامة دافية وقال للملك جملة من دهب: «زرعوا فأكلنا، ونزرع فيأكلون!»',
          'لولو قالت، الله! يعني أجدادنا زرعوا الشجر عشان إحنا ناكل منه، وإحنا نزرع عشان الأطفال اللي بعدنا ياكلوا ويدعولنا!',
          'جدو حسام الزاهد قال، بالظبط يا لولو! الملك انبسط أوي من الحكمة دي واداله صرة دنانير دهب هدية، فالشيخ ضحك وقال: شفت يا مولاي؟ النخلة طرحت خيرها من أول يوم!',
          'ميرا قالت، هههه حلوة أوي يا جدو! زرعها بحب فربنا كافئه فوراً!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The old man smiled warmly and spoke golden words: "Those before us planted so we could eat, and now we plant so those after us may eat!"',
          'Lolo said, Aw! Our grandparents planted trees for us, so we plant for future kids too!',
          'Grandpa Hussam Al-Zahid said, Exactly, Lolo! Delighted by his wisdom, the king gifted him a pouch of gold coins—and the old man chuckled: Look Your Majesty, my palm tree bore fruit on its very first day!',
          'Mira said, Haha I love that, Grandpa! He planted with love and Allah rewarded him right away!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الصدقة الجارية',
        chapterTitleEn: 'Ongoing Charity',
        textAr: [
          'جدو حسام الزاهد قال، وسيدنا النبي ﷺ علمنا إن أي مسلم يزرع زرع أو شجرة فياكل منها طير أو إنسان أو حيوان، بيكون له بيها صدقة وحسنات جارية طول ما الشجرة عايشة!',
          'ميمو قال، يعني لما نزرع شجرة في المدرسة أو الجنينة بناخد حسنات كل يوم!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Prophet Muhammad ﷺ taught us that whenever a believer plants a tree and any bird, person, or animal eats from it, it counts as ongoing charity for them!',
          'Mimo said, So planting a tree at school or in the garden earns rewards every single day!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'نسيب أثر حلو في كل مكان',
        chapterTitleEn: 'Leaving Beauty Everywhere',
        textAr: [
          'إيمي قالت، مش بس نزرع شجر، كمان نسيب الفصل نضيف والجنينة حلوة عشان اللي يجوا بعدنا يفرحوا!',
          'جدو حسام الزاهد قال، شاطرة يا إيمي! ده اسمه «عمارة الأرض» بالخير.',
        ].join('\n'),
        textEn: [
          'Emy said, Not just planting trees—keeping our classroom and parks clean so whoever comes next enjoys them!',
          'Grandpa Hussam Al-Zahid said, Clever Emy! That is building the world with goodness.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'نانا قالت، «زرعوا فأكلنا، ونزرع فيأكلون» هفضل فاكرة الحكمة دي طول عمري.',
          'ديدو قال، يلا نزرع شتلة جديدة في الجنينة يوم الجمعة الجاي يا جدو!',
          'ميرا قالت، جدو... إيه حكاية الولد الشاطر اللي وعد مامته ما يكدبش أبداً وهو مسافر يطلب العلم، ولما قابلوه لصوص في الطريق صدقه غيّر حياتهم كلها؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة الفتى الصادق وعهد أمه في رحلة طلب العلم، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, "They planted so we ate, and we plant so they may eat"—I will remember that forever.',
          'Dido said, Let’s plant a new sapling in the garden next Friday, Grandpa!',
          'Mira said, Grandpa... what about the young student who promised his mom never to lie on his journey for knowledge, and his honesty changed even highway robbers?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the truthful boy and his promise to his mother... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الحاجة الحلوة اللي تقدر تزرعها أو تعملها النهاردة وتفضل تفيد الناس بعدك؟',
    grandpaQuestionEn: 'What wonderful seed or kindness can you plant today that keeps helping people long after?',
    heartSparkAr: '«زرعوا فأكلنا، ونزرع فيأكلون» — حب الخير للناس صدقة جارية ما بتخلصش.',
    heartSparkEn: 'Planting goodness for others is an endless ongoing charity that blooms for generations.',
    nextStoryId: 'tale-33-young-truthful-caravan',
    nextStoryLabelAr: 'الحدوتة الجاية: الفتى الصادق وعهد أمه في طلب العلم',
    nextStoryLabelEn: 'Next Tale: The Truthful Boy and His Promise to Mom',
    keywords: ['النخلة', 'الصدقة الجارية', 'الشيخ الحكيم', 'الزراعة', 'جدو حسام', 'palm tree', 'charity'],
  },

  // =========================================================================
  // 33. الفتى الصادق وعهد أمه في رحلة طلب العلم
  // =========================================================================
  {
    id: 'tale-33-young-truthful-caravan',
    order: 33,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'desert_stars',
    valueBadgeAr: 'صدق العهد مع الأم',
    valueBadgeEn: 'Honesty in Every Test',
    title: {
      ar: 'حدوتة الفتى الصادق وعهد أمه في القافلة',
      en: 'The Truthful Boy and His Mother’s Covenant',
      es: 'El joven veraz y la promesa a su madre',
      fr: 'Le garçon sincère et sa promesse à sa mère',
      nl: 'De oprechte jongen en de belofte aan zijn moeder',
      de: 'Der ehrliche Junge und das Versprechen an seine Mutter',
      tr: 'Doğru Sözlü Çocuk ve Annesine Verdiği Söz',
      id: 'Anak Jujur dan Janji kepada Ibunya',
      it: 'Il ragazzo sincero e la promessa alla madre',
    },
    teaserAr:
      'فتى صغير مسافر يتعلم العلم وعد مامته ما يكدبش مهما حصل... ولما لصوص الطريق سألوه معاك فلوس قال الحقيقة فحصلت معجزة!',
    teaserEn:
      'A young scholar traveling to study promises his mother never to tell a lie—when bandits question him on the road, his honesty transforms their hearts!',
    chapters: [
      {
        chapterTitleAr: 'وصية الأم الذهبية قبل السفر',
        chapterTitleEn: 'A Mother’s Golden Advice',
        textAr: [
          'ميرا قالت، احكيلنا يا جدو حدوتة الفتى الصادق وعهد أمه!',
          'جدو حسام الزاهد قال، زمان كان فيه فتى مجتهد بيحب العلم أوي، استأذن مامته يسافر مع قافلة لمدينة كبيرة يتعلم فيها عند العلماء، فمامته خيّطت له ٤٠ دينار جوه جيب قميصه وقالتله: أوعدني يا ابني عهد قدام ربنا ما تكدبش أبداً مهما حصل!',
          'ديدو قال، ووعدها يا جدو؟',
          'جدو حسام الزاهد قال، وعدها بقلب صادق وقالها: أوعدك يا أمي مش هكدب أبداً!',
        ].join('\n'),
        textEn: [
          'Mira said, Tell us Grandpa about the truthful boy and his promise to his mom!',
          'Grandpa Hussam Al-Zahid said, Long ago a bright young student set off with a caravan to study under great scholars; his mother sewed forty gold coins inside his coat lining and said: Promise me before Allah never to tell a lie, no matter what!',
          'Dido said, Did he promise her, Grandpa?',
          'Grandpa Hussam Al-Zahid said, He promised with all his heart: I promise, Mother—I will never lie!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المفاجأة في الطريق وصدق البطل',
        chapterTitleEn: 'Bandits on the Road and Brave Truth',
        textAr: [
          'جدو حسام الزاهد قال، في نص الطريق في الصحرا، هجم لصوص على القافلة، وواحد منهم سأل الفتى الصغير: معاك إيه يا ولد؟ فالفتى رد بهدوء وثقة: معايا ٤٠ دينار مخيطة تحت قميصي!',
          'إيمي قالت، يا نهار أبيض! قالهم الحقيقة فعلاً؟!',
          'جدو حسام الزاهد قال، اللص افتكر إنه بيهزر، بس لما راحوا لكبير اللصوص وسأله: إيه اللي خلاك تقول الحقيقة وإحنا ما كناش هنعرف؟ قال الفتى: عشان عاهدت أمي قدام ربنا إني ما أكدبش أبداً، وما ينفعش أخون عهد أمي!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Halfway across the desert, bandits stopped the caravan, and one asked the boy: What do you have, lad? The boy replied calmly: Forty gold coins sewn inside my coat!',
          'Emy said, Whoa! He actually told them the truth?!',
          'Grandpa Hussam Al-Zahid said, The bandit thought he was joking until their leader asked: Why on earth did you tell us when we never would have known? The boy answered: Because I promised my mother before Allah never to lie, and I will never break my covenant!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الصدق اللي غيّر القلوب',
        chapterTitleEn: 'Honesty That Changed Hearts',
        textAr: [
          'جدو حسام الزاهد قال، كبير اللصوص عيونه دمعت وقال: ولد صغير خاف يخون عهد أمه، وإحنا بقى لنا سنين بنخون عهد ربنا! وتاب هو وكل أصحابه ورجّعوا للقافلة كل حاجتها كاملة!',
          'نانا قالت، يا سبحان الله! صدق طفل واحد أنقذ القافلة كلها وخلى اللصوص يتوبوا!',
          'لولو قالت، الصدق دايماً منجاة حتى لو في الأول يبان صعب!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The bandit leader’s eyes filled with tears: This young boy refused to break a promise to his mother, while we have been breaking our covenant with Allah for years! He and his whole band repented and returned everything to the caravan!',
          'Nana said, SubhanAllah! One boy’s honesty saved the entire caravan and transformed the bandits!',
          'Lolo said, Telling the truth always saves us, even when it feels scary at first!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الصدق ينجّي صاحبه',
        chapterTitleEn: 'Truth Always Rescues',
        textAr: [
          'جدو حسام الزاهد قال، افتكروا دايماً يا حبايبي: الكذب ممكن يبان مخرج سهل ثانية واحدة، لكن الصدق هو اللي بينجي وبيرفع صاحبه عند الله والناس.',
          'ميمو قال، وأنا هحافظ على عهد ماما وبابا دايماً ومش هكدب أبداً.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Always remember, darlings: a lie may look easy for one second, but truth is what rescues and honors you before Allah and people.',
          'Mimo said, I will always keep my promises to Mom and Dad and tell the truth.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ميرا قالت، صدقك بيقدر يغيّر قلوب اللي حواليك للأحسن.',
          'ديدو قال، عهد ماما وبابا أمانة كبيرة في رقبتنا.',
          'لولو قالت، جدو... إيه حكاية النجار الأمين اللي لقى عقدة مخفية جوه الخشب ورفض يغش الزبون رغم إن محدش شايفها؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة النجار الأمين وسر العقدة الخشبية المخفية، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mira said, Your honesty can inspire everyone around you to become better.',
          'Dido said, Keeping our word to Mom and Dad is a great trust.',
          'Lolo said, Grandpa... what about the honest carpenter who found a hidden knot inside the wood and refused to hide it from the buyer?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the honest carpenter and the hidden wooden knot... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'ليه الصدق حتى في المواقف الصعبة بيكون أقوى وأشجع من أي كذبة؟',
    grandpaQuestionEn: 'Why is telling the truth in a tough moment always braver and stronger than any lie?',
    heartSparkAr: 'الصدق منجاة وقوة بتغيّر القلوب، والوفاء بعهد الأم بركة طول العمر.',
    heartSparkEn: 'Honesty rescues and transforms hearts, and keeping a promise to Mom brings lifelong blessings.',
    nextStoryId: 'tale-34-honest-carpenter-scale',
    nextStoryLabelAr: 'الحدوتة الجاية: النجّار الأمين وسر العقدة الخشبية',
    nextStoryLabelEn: 'Next Tale: The Honest Carpenter and the Hidden Knot',
    keywords: ['الصدق', 'القافلة', 'عهد الأم', 'طلب العلم', 'جدو حسام', 'caravan', 'truth'],
  },

  // =========================================================================
  // 34. النجّار الأمين وسرّ العقدة الخشبية المخفية
  // =========================================================================
  {
    id: 'tale-34-honest-carpenter-scale',
    order: 34,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'الأمانة وإتقان الصنعة',
    valueBadgeEn: 'Craftsmanship & Integrity',
    title: {
      ar: 'حدوتة النجّار الأمين وسر العقدة الخشبية',
      en: 'The Honest Carpenter and the Hidden Wooden Knot',
      es: 'El carpintero honesto y el nudo oculto',
      fr: 'Le menuisier honnête et le nœud caché',
      nl: 'De eerlijke timmerman en de verborgen knoest',
      de: 'Der ehrliche Tischler und der versteckte Ast',
      tr: 'Dürüst Marangoz ve Gizli Budak Sırrı',
      id: 'Tukang Kayu Jujur dan Mata Kayu Tersembunyi',
      it: 'Il falegname onesto e il nodo nascosto',
    },
    teaserAr:
      'النجّار خلّص باب المسجد الكبير وبقى تحفة فنية، لكنه شاف شق صغنن جوه الخشب محدش هيشوفه بعد الدهان... يا ترى خبّاه ولا صلّحه بأمانة؟',
    teaserEn:
      'A master carpenter finishes a grand door and spots a tiny hidden crack inside the wood that paint would cover—does he hide it or replace it?',
    chapters: [
      {
        chapterTitleAr: 'ورشة عم منصور النجار',
        chapterTitleEn: 'Uncle Mansour’s Workshop',
        textAr: [
          'لولو قالت، احكيلنا يا جدو قصة النجار الأمين والعقدة الخشبية المخفية!',
          'جدو حسام الزاهد قال، كان فيه نجّار شاطر ومحبوب اسمه عم منصور، كل الناس بتثق فيه... وفي يوم طلبوا منه يعمل باب خشب ضخم لمدرسة الأطفال في القرية.',
          'ديدو قال، أكيد عمله متين وجميل أوي يا جدو!',
          'جدو حسام الزاهد قال، قعد أسبوعين ينحته بإتقان، ولما خلاص هيدهن آخر طبقة، لمح عقدة خشبية ضعيفة جوه المفصلة من تحت، لو اتدهنت محدش في الدنيا هيشوفها!',
        ].join('\n'),
        textEn: [
          'Lolo said, Tell us Grandpa about the honest carpenter and the hidden wooden knot!',
          'Grandpa Hussam Al-Zahid said, There was a beloved master carpenter named Uncle Mansour whom everyone trusted—one day the village asked him to build a grand wooden door for the children’s school.',
          'Dido said, I bet he made it super sturdy and beautiful, Grandpa!',
          'Grandpa Hussam Al-Zahid said, He carved it carefully for two weeks, and right before painting the final coat, he spotted a weak wooden knot hidden inside the hinge joint—paint would have hidden it completely!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المساعد استغرب... لكن عم منصور اختار الإتقان',
        chapterTitleEn: 'Choosing Excellence Over Shortcuts',
        textAr: [
          'جدو حسام الزاهد قال، المساعد بتاعه قاله: سيبها يا عم منصور الدهان هيغطيها ومحدش هياخد باله! فعم منصور هز راسه وقاله: لو محدش شافها، أنا عارفها وربنا شايفها! ولو الباب وقع على طفل بعد سنة هتبقى في رقبتي!',
          'نانا قالت، الله على ضميره الحي يا جدو! شال القطعة كلها وغيّرها؟',
          'جدو حسام الزاهد قال، أيوه يا نانا! فكّ الجزء ده كله وركّب خشب سليم ومتين من أول وجديد، وسلم الباب سليم مية في المية!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, His apprentice said: Leave it Uncle Mansour, paint will hide it and nobody will ever notice! Uncle Mansour shook his head: Even if nobody sees it, I know it’s there and Allah sees it—what if the door hurts a child next year?',
          'Nana said, What a living conscience, Grandpa! Did he replace the whole piece?',
          'Grandpa Hussam Al-Zahid said, Yes, Nana! He took that section apart, fitted solid healthy timber from scratch, and delivered a rock-solid door!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الباب اللي عاش خمسين سنة',
        chapterTitleEn: 'The Door That Lasted Fifty Years',
        textAr: [
          'جدو حسام الزاهد قال، الباب ده عاش خمسين سنة بحالها في المدرسة، وكل ما حد يعدي منه يدعي لعم منصور بالرحمة والبركة!',
          'ميمو قال، يعني حتى في واجب المدرسة أو اللوحة بتاعتنا، نتقن الحتة اللي محدش شايفها زي اللي الكل شايفها!',
          'ميرا قالت، ده معنى الحديث الجميل: «إن الله يحب إذا عمل أحدكم عملاً أن يتقنه»!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, That school door stood strong for fifty whole years, and every generation passing through prayed for Uncle Mansour!',
          'Mimo said, So even on our homework or artwork, we take care of the hidden details just like the visible ones!',
          'Mira said, That is the exact meaning of the Hadith: Allah loves when any of you does a job to do it with excellence!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الضمير الصاحي',
        chapterTitleEn: 'A Wide-Awake Conscience',
        textAr: [
          'إيمي قالت، الضمير الصاحي بيخلينا نعمل الصح حتى لو مفيش أستاذ ولا مراقب واقف جنبنا.',
          'جدو حسام الزاهد ابتسم وقال، أحسنتي يا إيمي يا شاطرة!',
        ].join('\n'),
        textEn: [
          'Emy said, A wide-awake conscience helps us do our best even when no teacher is looking.',
          'Grandpa Hussam Al-Zahid smiled and said, Well said, clever Emy!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'لولو قالت، عمري ما أغش في شغلي وهتقن كل حاجة بعملها.',
          'ديدو قال، الأمانة في الشغل بتخلي البركة تفضل سنين طويلة.',
          'ميمو قال، جدو... إيه قصة فردة الجزمة القديمة والعملة الفضية اللي طالب العلم حطها في الحقل عشان يفرح الفلاح؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة الحذاء القديم والعملة الفضية في الحقل، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Lolo said, I will never take dishonest shortcuts—I will do every task with care.',
          'Dido said, Honest work leaves blessings that last for years.',
          'Mimo said, Grandpa... what about the old pair of shoes and the silver coin a student slipped inside to surprise a farmer?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the old shoes and the silver coin in the field... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الشغل أو الواجب اللي هتتقنه النهاردة بضمير صاحي زي عم منصور النجار؟',
    grandpaQuestionEn: 'What task or homework will you do with extra care today like Uncle Mansour the carpenter?',
    heartSparkAr: 'الإتقان هو إنك تعمل شغلك بأمانة كاملة حتى في التفاصيل اللي محدش شايفها غير ربنا.',
    heartSparkEn: 'True excellence means doing honest work even in the hidden details only Allah sees.',
    nextStoryId: 'tale-35-two-sandals-road',
    nextStoryLabelAr: 'الحدوتة الجاية: الحذاء القديم والعملة الفضية في الحقل',
    nextStoryLabelEn: 'Next Tale: The Old Shoes and the Silver Coin',
    keywords: ['النجار', 'الإتقان', 'الأمانة', 'عم منصور', 'جدو حسام', 'carpenter', 'mastery'],
  },

  // =========================================================================
  // 35. قصة فردة الحذاء القديمة والعملة الفضية في الحقل
  // =========================================================================
  {
    id: 'tale-35-two-sandals-road',
    order: 35,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'الفطنة وإدخال السرور',
    valueBadgeEn: 'Spreading Joy Wisely',
    title: {
      ar: 'حدوتة الحذاء القديم والعملة الفضية في الحقل',
      en: 'The Old Shoes and the Silver Coin in the Field',
      es: 'Los zapatos viejos y la moneda de plata',
      fr: 'Les vieilles chaussures et la pièce d’argent',
      nl: 'De oude schoenen en de zilveren munt',
      de: 'Die alten Schuhe und die Silbermünze',
      tr: 'Eski Ayakkabılar ve Tarladaki Gümüş Para',
      id: 'Sepatu Tua dan Keping Perak di Ladang',
      it: 'Le vecchie scarpe e la moneta d’argento',
    },
    teaserAr:
      'ولد كان هيعمل مقلب يخبي جزمة الفلاح العجوز عشان يضحك، لكن معلمه الحكيم اقترح عليه «مقلب خير» بالعملة الفضية خلى الكل يبكي من الفرحة!',
    teaserEn:
      'A boy wants to play a prank hiding a poor farmer’s worn shoes, until his wise teacher suggests a "kindness prank" with a silver coin instead!',
    chapters: [
      {
        chapterTitleAr: 'فكرة المقلب... واقتراح المعلم الحكيم',
        chapterTitleEn: 'A Prank Turned Into Kindness',
        textAr: [
          'ميمو قال، احكيلنا يا جدو حكاية الحذاء القديم والعملة الفضية في الحقل!',
          'جدو حسام الزاهد قال، كان في معلم حكيم بيتمشى مع تلميذه جنب حقل أخضر، فشافوا حذاء قديم ومقطّع بتاع فلاح فقير بيشتغل في الأرض.',
          'ديدو قال، والتلميذ قال إيه يا جدو؟',
          'جدو حسام الزاهد قال، التلميذ ضحك وقال: تيجي نعمل مقلب ونخبي الحذاء بتاعه ونتفرج عليه وهو بيدوّر؟! فالمعلم الحكيم ابتسم وقاله: لأ يا ابني، عمرنا ما نفرح لما نضايق فقير... تيجي نعمل «مقلب خير» أحلى بمليون مرة؟',
        ].join('\n'),
        textEn: [
          'Mimo said, Tell us Grandpa the story of the old shoes and the silver coin!',
          'Grandpa Hussam Al-Zahid said, A wise teacher strolled with his student beside a green field and spotted a pair of worn-out shoes left by a poor farmer working nearby.',
          'Dido said, What did the student say, Grandpa?',
          'Grandpa Hussam Al-Zahid said, The student chuckled: Let’s hide his shoes as a prank and watch him search! The wise teacher smiled: Never find fun in upsetting someone—want to try a "kindness prank" a million times better?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'مقلب العملة الفضية',
        chapterTitleEn: 'The Silver Coin Surprise',
        textAr: [
          'لولو قالت، الله! إيه هو «مقلب الخير» يا جدو؟',
          'جدو حسام الزاهد قال، المعلم قاله: حط عملة فضية جوه كل فردة حذاء، ونستخبى ورا الشجرة نشوف رد فعله!',
          'إيمي قالت، ياااه فكرة تجنن! والفلاح عمل إيه لما رجع يلبس جزمته؟',
          'جدو حسام الزاهد قال، الفلاح خلّص شغله وجيه يلبس الفردة الأولى فحس بحاجة جواها... طلعها لقاها عملة فضية! بص حواليه باستغراب، فلبس الفردة التانية لقى عملة تانية!',
        ].join('\n'),
        textEn: [
          'Lolo said, Ooh! What was the kindness prank, Grandpa?',
          'Grandpa Hussam Al-Zahid said, The teacher said: Slip a silver coin inside each shoe, then let’s hide behind the tree and watch!',
          'Emy said, What an awesome idea! What did the farmer do when he came back?',
          'Grandpa Hussam Al-Zahid said, Finishing his work, the farmer slipped his foot into the first shoe and felt something hard—a silver coin! Amazed, he checked the second shoe and found another one!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'دموع الفرح والدعاء من القلب',
        chapterTitleEn: 'Tears of Joy and Gratitude',
        textAr: [
          'جدو حسام الزاهد قال، الفلاح نزل على ركبتيه ورفع إيده للسما وعينيه بتدمع من الفرحة وقال: يا رب أشكرك! إنت عالم إن مراتي تعبانة وأولادي محتاجين أكل ودوا، ربنا يبارك في اللي ساعدني ويفرح قلبه!',
          'نانا قالت، والتلميذ اللي ورا الشجرة حس بإيه يا جدو؟',
          'جدو حسام الزاهد قال، التلميذ عيونه دمعت وقال لمعلمه: دي أسعد لحظة في حياتي! لو كنت عملت المقلب الوحش كنت هزعل قلبه، إنما لما فرحته حسيت بسعادة ما تتوصفش!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The farmer dropped to his knees with tears of joy, raising his hands to the sky: Thank You, O Allah! You knew my wife was ill and my children needed food and medicine—bless whoever left this!',
          'Nana said, And how did the student behind the tree feel, Grandpa?',
          'Grandpa Hussam Al-Zahid said, With happy tears he told his teacher: This is the happiest moment of my life! A mean prank would have broken his heart, while cheering him up filled mine with joy!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الهزار الحلو والهزار المؤذي',
        chapterTitleEn: 'Joyful Jokes vs. Hurtful Pranks',
        textAr: [
          'جدو حسام الزاهد قال، الهزار الحلو بيفرحنا كلنا، أما المقالب اللي بتخوّف أو تضايق حد مش من أخلاقنا أبداً.',
          'ميرا قالت، أحلى مقالب في الدنيا هي «مقالب الخير» اللي بتفاجئ الناس بحاجة تفرحهم!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Good humor makes everyone smile—pranks that scare or upset others are never our way.',
          'Mira said, The best pranks in the world are "kindness pranks" that surprise people with joy!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، عمري ما هخبي حاجة صاحبي عشان أضحك عليه، هعمله مفاجآت حلوة تفرحه.',
          'ميمو قال، إدخال السرور على قلب المسلم من أحب الأعمال عند ربنا.',
          'إيمي قالت، جدو... ووصلنا لآخر حكاية في المجموعة الجميلة دي! إيه قصة المصباح اللي اتطفى والضيف الكريم في بيت الأنصاري في المدينة؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة المصباح والضيف الكريم في بيت الأنصاري، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, I will never hide a friend’s things to laugh—I will surprise them with kindness instead.',
          'Mimo said, Bringing joy to a fellow believer’s heart is one of Allah’s most beloved deeds.',
          'Emy said, Grandpa... we reached the grand finale of our collection! What is the story of the dimmed lamp and the noble guest in Madinah?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the dimmed lamp and the noble guest in Madinah... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه «مقلب الخير» الجميل اللي ممكن تعمله النهاردة عشان تفاجئ حد وتفرح قلبه؟',
    grandpaQuestionEn: 'What sweet "kindness surprise" could you pull off today to make someone smile?',
    heartSparkAr: 'السعادة الحقيقية مش إننا نضايق غيرنا... السعادة الحقيقية إننا نكون سبب في فرحة قلوبهم.',
    heartSparkEn: 'True happiness never comes from teasing—it comes from being the reason someone smiles.',
    nextStoryId: 'tale-36-guest-of-madinah',
    nextStoryLabelAr: 'الحدوتة الجاية: مصباح الليل والضيف الكريم في المدينة',
    nextStoryLabelEn: 'Next Tale: The Dimmed Lamp and the Noble Guest in Madinah',
    keywords: ['مقلب الخير', 'الفلاح', 'إدخال السرور', 'العملة الفضية', 'جدو حسام', 'shoes', 'kindness'],
  },

  // =========================================================================
  // 36. مصباح الليل والضيف الكريم في بيت الأنصاري
  // =========================================================================
  {
    id: 'tale-36-guest-of-madinah',
    order: 36,
    category: 'heritage_illustrated',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'الكرم وإكرام الضيف',
    valueBadgeEn: 'Generosity & Hospitality',
    title: {
      ar: 'حدوتة المصباح والضيف الكريم في بيت الأنصاري',
      en: 'The Dimmed Lamp and the Noble Guest in Madinah',
      es: 'La lámpara y el noble huésped en Medina',
      fr: 'La lampe tamisée et l’hôte généreux à Médine',
      nl: 'De gedimde lamp en de nobele gast in Medina',
      de: 'Die gedimmte Lampe und der edle Gast in Medina',
      tr: 'Medine’de Kısık Kandil ve Kıymetli Misafir',
      id: 'Lampu yang Diredupkan dan Tamu Mulia di Madinah',
      it: 'La lampada e il nobile ospite a Medina',
    },
    teaserAr:
      'ضيف جعان جه عند سيدنا النبي ﷺ فاستضافه صحابي كريم ما عندوش في بيته غير عشا أولاده... فابتكر هو ومراته حيلة كرم نزل فيها قرآن يُتلى ليوم القيامة!',
    teaserEn:
      'A hungry guest visits the Prophet ﷺ and a generous Companion welcomes him with his family’s only meal—earning a verse of the Quran forever!',
    chapters: [
      {
        chapterTitleAr: 'ضيف سيدنا النبي ﷺ',
        chapterTitleEn: 'The Guest of the Prophet ﷺ',
        textAr: [
          'إيمي قالت، احكيلنا يا جدو حكاية المصباح والضيف الكريم في المدينة!',
          'جدو حسام الزاهد قال، في يوم جه ضيف فقير وجعان أوي لمسجد سيدنا النبي ﷺ، فسيدنا النبي سأل أصحابه: «من يُضيف هذا الليلة رحمه الله؟» فقام صحابي كريم من الأنصار اسمه أبو طلحة وقال: أنا يا رسول الله!',
          'نانا قالت، وأخده لبيته عشان يكرمه، صح يا جدو؟',
          'جدو حسام الزاهد قال، أخده لبيته وسأل زوجته الكريمة: عندنا أكل إيه؟ فقالت له: ما عندناش غير شوية أكل صغيرين على قد عشا الأولاد بس!',
        ].join('\n'),
        textEn: [
          'Emy said, Tell us Grandpa the story of the dimmed lamp and the noble guest in Madinah!',
          'Grandpa Hussam Al-Zahid said, One evening a hungry traveler arrived at the Prophet’s mosque, and Prophet Muhammad ﷺ asked: "Who will host this guest tonight, may Allah have mercy on him?" A generous Companion named Abu Talhah stood right up: I will, Messenger of Allah!',
          'Nana said, And he brought him home to honor him, right Grandpa?',
          'Grandpa Hussam Al-Zahid said, He asked his noble wife what food they had, and she said: Only enough for the children’s dinner!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'حيلة الكرم المدهشة',
        chapterTitleEn: 'The Clever Plan of Generosity',
        textAr: [
          'ديدو قال، طب عملوا إيه يا جدو؟ الأكل قليل أوي!',
          'جدو حسام الزاهد قال، الصحابي الكريم وزوجته الطيبة اتفقوا على خطة كرم عجيبة: ينيّموا الأولاد بدري بحب، ويحطوا الأكل كله للضيف، ولما يقعدوا معاه، الزوجة تقوم كأنها بتظبّط المصباح فتطفيه بالراحة عشان الضيف ياكل ويشبع من غير ما يحس إنهم ما بياكلوش!',
          'لولو قالت، يا الله! عملوا نفسهم بياكلوا في الضلمة عشان الضيف ما يتكسفش وياكل لحد ما يشبع!',
          'ميرا قالت، عمري ما سمعت كرم وذوق في الدنيا أجمل من كده!',
        ].join('\n'),
        textEn: [
          'Dido said, What did they do, Grandpa? There was barely any food!',
          'Grandpa Hussam Al-Zahid said, The generous couple made an astonishing plan: gently tuck the children into bed, serve the whole meal to their guest, and as they sat down, the wife pretended to adjust the lamp and dimmed it out—so they could pretend to eat in the dark while the guest ate his fill without feeling shy!',
          'Lolo said, Oh my! They pretended to eat so their guest wouldn’t feel embarrassed!',
          'Mira said, I have never heard of sweeter hospitality in my whole life!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'آية من السماء بتكرمهم للأبد',
        chapterTitleEn: 'A Verse from Heaven Forever',
        textAr: [
          'جدو حسام الزاهد قال، تاني يوم الصبح، لما الصحابي راح المسجد، سيدنا النبي ﷺ بصّ له وابتسم وقال: «لقد عجب الله من صنيعكما بضيفكما الليلة!» ونزل قرآن يُتلى ليوم القيامة في سورة الحشر: «ويؤثرون على أنفسهم ولو كان بهم خصاصة»!',
          'ميمو قال، سبحان الله! ربنا فرح بكرمهم وأنزل فيهم آية في القرآن!',
          'نانا قالت، وإكرام الضيف في بيتنا معناه نبتسم له ونقدمله أحسن حاجة عندنا بحب!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The very next morning at the mosque, Prophet Muhammad ﷺ smiled at him and said: "Allah Himself marveled at what the two of you did for your guest last night!"—and Allah revealed a verse in Surah Al-Hashr praising those who prefer others over themselves even in need!',
          'Mimo said, SubhanAllah! Allah honored their generosity in the Quran forever!',
          'Nana said, Honoring guests means greeting them warmly and sharing our very best with love!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'أهل الكرم والقلوب الكبيرة',
        chapterTitleEn: 'Big Generous Hearts',
        textAr: [
          'جدو حسام الزاهد قال، البيت اللي فيه كرم وابتسامة للضيف بيت مليان بركة ورضا من ربنا، وسيدنا النبي ﷺ قال: «من كان يؤمن بالله واليوم الآخر فليكرم ضيفه».',
          'إيمي قالت، كل ما يجيلنا ضيف هرحب بيه بابتسامة كبيرة وأساعد ماما أقدم له الضيافة!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, A home that welcomes guests with warmth and generosity overflows with Allah’s blessings.',
          'Emy said, Whenever a guest visits us, I will welcome them with a big smile and help Mom serve them!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'خاتمة جميلة وتشويق للمزيد',
        chapterTitleEn: 'Warm Finale & More Adventures Ahead',
        textAr: [
          'ديدو قال، اتعلمنا من حواديتك يا جدو الصدق والأمانة والكرم والرحمة والشجاعة!',
          'نانا قالت، وكل حدوتة أحلى من اللي قبلها يا جدو حسام!',
          'لولو قالت، وهنفضل نسمعهم ونقراهم تاني من أول «نمولة وتوتو» عشان عمرنا ما ننسى دروسهم الحلوة!',
          'ميمو قال، طب يا جدو... لسه عندك حواديت جديدة تانية هتحكيهالنا في الحديقة؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حواديتنا الجديدة الجاية، لا دي بقى هبقى أحكيهالكم المرة الجاية — وتقدروا ترجعوا من الأول تبدأوا الرحلة تاني مع نمولة وتوتو!',
        ].join('\n'),
        textEn: [
          'Dido said, From your tales, Grandpa, we learned honesty, courage, mercy, and generosity!',
          'Nana said, Every single story was sweeter than the last, Grandpa Hussam!',
          'Lolo said, We will read them all over again starting from Namoula & Toto so we never forget!',
          'Mimo said, Wait Grandpa... do you still have even more new stories to tell us in the garden?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for our brand-new upcoming adventures... I will save those for next time—and you can always start the journey again with Namoula & Toto!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لما يجيلنا ضيف في البيت، إزاي نرحب بيه ونخليه يحس إنه في بيته؟',
    grandpaQuestionEn: 'When a guest visits your home, how can you welcome them so they feel truly honored?',
    heartSparkAr: 'الكرم وإكرام الضيف من أعظم أخلاق الإيمان، وربنا يبارك في البيت الكريم.',
    heartSparkEn: 'Hospitality and generosity are shining signs of faith—Allah blesses every welcoming home.',
    nextStoryId: 'namoula-toto',
    nextStoryLabelAr: 'ابدأ الرحلة من جديد: حدوتة نمولة وتوتو',
    nextStoryLabelEn: 'Start the Series Again: Namoula & Toto',
    keywords: ['الكرم', 'الضيف', 'الأنصاري', 'المصباح', 'المدينة', 'جدو حسام', 'hospitality', 'guest'],
  },
];
