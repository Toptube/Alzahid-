import type { BedtimeTaleItem } from './budsBedtimeTalesData';

/**
 * Shelf 2 (Orders 14..19): أصدقاء الغابة مع جدو حسام الزاهد والأطفال الستة
 * (تأتي مباشرةً بعد القصص الثلاث الأولى في عالم الحيوان: نمولة وتوتو، النحلة عسولة، الهدهد الشجاع)
 */
export const BEDTIME_TALES_PART2_NATURE: BedtimeTaleItem[] = [
  // =========================================================================
  // 14. العنكبوت الصغير «حرير» والريح التي هدمت بيته ثلاث مرات
  // =========================================================================
  {
    id: 'tale-13-patient-spider',
    order: 14,
    category: 'nature',
    durationMin: 5,
    illustrationKey: 'ant_valley',
    valueBadgeAr: 'الصبر وعدم الاستسلام',
    valueBadgeEn: 'Patience & Perseverance',
    title: {
      ar: 'حدوتة العنكبوت حرير والريح العاصفة',
      en: 'Little Spider Hareer and the Gusty Wind',
      es: 'La pequeña araña Harir y el viento',
      fr: 'La petite araignée Harir et le vent',
      nl: 'Kleine spin Harir en de harde wind',
      de: 'Die kleine Spinne Harir und der Wind',
      tr: 'Küçük Örümcek Harir ve Rüzgar',
      id: 'Laba-laba Kecil Harir dan Angin Tiga Kali',
      it: 'Il piccolo ragno Harir e il vento',
    },
    teaserAr:
      'عنكبوت صغنن اسمه حرير بنى بيته بين غصنين، بس الهوا هدمه ٣ مرات ورا بعض! يا ترى هيستسلم ويعيط ولا هيفكر بطريقة أذكى؟',
    teaserEn:
      'Little spider Hareer weaves his web between two twigs, only for the wind to tear it down three times—will he give up or think smarter?',
    chapters: [
      {
        chapterTitleAr: 'العنكبوت حرير وأول خيط فضي',
        chapterTitleEn: 'Hareer’s First Silver Thread',
        textAr: [
          'ميمو قال، احكيلنا يا جدو حكاية العنكبوت الصغنن اللي شوفناه على الشباك!',
          'جدو حسام الزاهد قال، اسمه «حرير» يا ميمو، كان عنكبوت صغير ومجتهد أوي، صحى بدري وقرر يبني أول بيت ليه بين غصنين عاليين في الجنينة.',
          'لولو قالت، الله! خيوط العنكبوت بتلمع زي الفضة في الشمس يا جدو!',
          'جدو حسام الزاهد قال، فعلاً يا لولو! اشتغل بساعات طويلة لحد ما خلّص الشبكة، وفجأة هبّت ريح جامدة: «ووووش!» طيرت البيت كله في ثانية!',
          'إيمي قالت، يا عيني عليه! تعب أوي عشان يعمله!',
        ].join('\n'),
        textEn: [
          'Mimo said, Tell us Grandpa about the tiny spider we saw by the window!',
          'Grandpa Hussam Al-Zahid said, Let’s call him Hareer, Mimo—a tiny hardworking spider who woke up early to weave his very first web between two high twigs.',
          'Lolo said, Wow! Spider threads sparkle like silver in the sunlight, Grandpa!',
          'Grandpa Hussam Al-Zahid said, They really do, Lolo! He worked for hours to finish it, when suddenly a strong gust—WHOOSH!—blew the whole web away in a second!',
          'Emy said, Oh poor little guy! He worked so hard on it!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المحاولة التانية والتالتة',
        chapterTitleEn: 'Try Two and Try Three',
        textAr: [
          'جدو حسام الزاهد قال، حرير ما قعدش يعيط، قال لنفسه: مفيش مشكلة هجرب تاني! وبنى بيته تاني... وبرضه الهوا جه وهدمه! وبناه تالت مرة... وبرضه وقع!',
          'ديدو قال، ٣ مرات يا جدو؟! أنا لو مكانه كنت هزهق وأمشي!',
          'نانا قالت، استنى يا ديدو! يمكن المكان نفسه مكشوف أوي للهوا؟',
          'جدو حسام الزاهد ابتسم وقال، يا عيني عليكي يا نانا! حرير وقف شوية يهدى ويفكر زيك بالظبط، وقال: أنا مش فاشل... أنا بس اخترت مكان في وش الهوا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Hareer didn’t sit and cry—he told himself: No problem, I will try again! He rebuilt it—and the wind tore it again! A third time—and down it went again!',
          'Dido said, Three times, Grandpa?! If I were him I would feel like giving up!',
          'Nana said, Wait Dido! Maybe that spot itself is way too exposed to the wind?',
          'Grandpa Hussam Al-Zahid smiled and said, Clever Nana! Hareer paused to think just like you and said: I am not a failure—I just picked a spot right in the wind’s path!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الركن الدافي ورا ورقة التين',
        chapterTitleEn: 'The Sheltered Corner Behind the Fig Leaf',
        textAr: [
          'جدو حسام الزاهد قال، بص حواليه فلقى ركن دافي ومستخبي ورا ورقة تين كبيرة بتصد الهوا، فبدأ يغزل خيوطه بهدوء وصبر.',
          'ميرا قالت، ولما الهوا جه تاني، حصل إيه يا جدو؟',
          'جدو حسام الزاهد قال، الهوا صفّر جامد بره، لكن بيت حرير ورا ورقة التين فضل ثابت وبيلمع زي الجوهرة!',
          'ميمو قال، يعني الصبر ومعاه التفكير الذكي دايماً بيكسبوا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, He looked around and spotted a cozy sheltered corner tucked behind a big fig leaf blocking the wind, and began weaving calmly.',
          'Mira said, And when the wind blew again, what happened, Grandpa?',
          'Grandpa Hussam Al-Zahid said, The wind whistled loudly outside, while Hareer’s web behind the fig leaf stayed firm and sparkled like a jewel!',
          'Mimo said, So patience plus smart thinking always wins!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'درس حرير لينا كلنا',
        chapterTitleEn: 'Hareer’s Lesson for All of Us',
        textAr: [
          'جدو حسام الزاهد قال، ساعات في المذاكرة أو حفظ سورة جديدة بنغلط مرة واتنين... الشاطر ما يقولش «أنا مش بعرف»، يقول «هجرب بطريقة أذكى لحد ما أنجح».',
          'لولو قالت، زي العنكبوت حرير لما غير مكانه ونجح في الرابعة!',
          'إيمي قالت، أنا بحب حرير أوي عشان صبور وما بيستسلمش.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Sometimes in studying or memorizing a new Surah we stumble once or twice—the wise hero never says "I can’t," they say "I will try a smarter way until I succeed."',
          'Lolo said, Just like spider Hareer moving to a sheltered spot and succeeding on try four!',
          'Emy said, I love Hareer because he is patient and never gives up.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلام الشاطرين وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، مش هستسلم لو غلطت، هفكر تاني وأحاول.',
          'نانا قالت، الصبر مع التفكير مفتاح كل نجاح.',
          'ميرا قالت، جدو... شايف العصفور الصغنن اللي واقف على السور شايل حباية قمح واحدة في البرد ده؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة العصفور الصغير وحباية القمح الأخيرة في الشتا، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, I won’t quit when I make a mistake—I will think smarter and try again.',
          'Nana said, Patience paired with smart thinking unlocks every success.',
          'Mira said, Grandpa... look at that tiny sparrow perched on the fence holding one last wheat grain in the cold!',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the little sparrow and his very last grain of wheat in winter... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الحاجة الصعبة اللي مش هتستسلم فيها وهتجربها تاني بصبر زي حرير؟',
    grandpaQuestionEn: 'What tricky skill will you keep practicing with patience like Hareer?',
    heartSparkAr: 'الفشل مش نهاية الطريق... الصبر والتفكير بطريقة جديدة بيوصلوا للنجاح الأكيد.',
    heartSparkEn: 'A setback is never the end—patience and a smarter approach lead straight to success.',
    nextStoryId: 'tale-14-sparrow-last-seed',
    nextStoryLabelAr: 'الحدوتة الجاية: العصفور الصغير وحباية القمح الأخيرة',
    nextStoryLabelEn: 'Next Tale: The Little Sparrow and the Last Grain of Wheat',
    keywords: ['العنكبوت', 'حرير', 'الصبر', 'عدم الاستسلام', 'جدو حسام', 'spider', 'patience'],
  },

  // =========================================================================
  // 15. العصفور الصغير وحبة القمح الأخيرة في الشتاء
  // =========================================================================
  {
    id: 'tale-14-sparrow-last-seed',
    order: 15,
    category: 'nature',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'الإيثار والبركة',
    valueBadgeEn: 'Generosity & Blessing',
    title: {
      ar: 'حدوتة العصفور الصغير وحباية القمح الأخيرة',
      en: 'The Little Sparrow and the Last Grain of Wheat',
      es: 'El pequeño gorrión y el último grano de trigo',
      fr: 'Le petit moineau et le dernier grain de blé',
      nl: 'De kleine mus en de laatste graankorrel',
      de: 'Der kleine Spatz und das letzte Weizenkorn',
      tr: 'Küçük Serçe ve Son Buğday Tanesi',
      id: 'Burung Pipit Kecil dan Butir Gandum Terakhir',
      it: 'Il piccolo passero e l’ultimo chicco di grano',
    },
    teaserAr:
      'عصفور صغير في يوم برد شديد مش معاه غير حباية قمح واحدة، وشاف عصفورة أصغر منه بترتعش من الجوع... يا ترى عمل إيه وربنا كافئه بإيه؟',
    teaserEn:
      'On a freezing winter morning a little sparrow has only one wheat grain left when he spots an even tinier shivering bird—what does he do?',
    chapters: [
      {
        chapterTitleAr: 'صباح الشتا البارد',
        chapterTitleEn: 'A Freezing Winter Morning',
        textAr: [
          'ميرا قالت، احكيلنا يا جدو قصة العصفور الصغير وحباية القمح!',
          'جدو حسام الزاهد قال، في صباح شتا ساقع أوي والأرض كلها مبلولة، عصفور صغير اسمه «زقزوق» فضل يطير ويدور على أكل لحد ما لقى حباية قمح واحدة دهبية!',
          'إيمي قالت، أكيد فرح بيها أوي يا جدو عشان كان جعان!',
          'جدو حسام الزاهد قال، فعلاً كان لسه هياكلها، فسمع صوت صوصوة ضعيفة جنب غصن مبلول... لقى عصفورة صغيرة أصغر منه جناحها مبلول وبترتعش من الجوع.',
        ].join('\n'),
        textEn: [
          'Mira said, Tell us Grandpa about the little sparrow and the last grain of wheat!',
          'Grandpa Hussam Al-Zahid said, On a frosty winter morning when the ground was soaking wet, a little sparrow named Zaqzouq flew everywhere until he found one single golden grain of wheat!',
          'Emy said, He must have been so excited because he was hungry!',
          'Grandpa Hussam Al-Zahid said, Just as he was about to eat it, he heard a tiny chirp on a wet branch—an even smaller sparrow with damp wings shivering from hunger.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'أكبر قلب في أصغر عصفور',
        chapterTitleEn: 'The Biggest Heart in the Tiniest Bird',
        textAr: [
          'لولو قالت، يا عيني! يا ترى زقزوق هيديها الحباية ولا يقسمها معاها؟',
          'جدو حسام الزاهد قال، زقزوق بص للحباية وبص للعصفورة الصغيرة، وحس إن قلبه مش هيطاوعه ياكل وهي جعانة... فراح حط الحباية كلها قدامها وابتسم وقالها: كلي إنتي يا صغيرة، ربنا هيرزقني غيرها!',
          'نانا قالت، الله! ده اسمه «الإيثار» يا جدو، إنك تفضّل غيرك على نفسك!',
          'ديدو قال، طب وزقزوق بقى جعان يا جدو؟ ربنا هيسيبه؟',
        ].join('\n'),
        textEn: [
          'Lolo said, Aw! Did Zaqzouq share it or give it to her?',
          'Grandpa Hussam Al-Zahid said, Zaqzouq looked at the grain and at the shivering little bird, and his kind heart couldn’t bear to eat while she was hungry—so he placed the whole grain before her and smiled: You eat it, little one; Allah will provide for me!',
          'Nana said, Wow! That is called Ithar—putting someone else before yourself!',
          'Dido said, Wait Grandpa, what about hungry Zaqzouq? Did Allah look after him?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'مفاجأة الشباك الدافي',
        chapterTitleEn: 'The Warm Windowsill Surprise',
        textAr: [
          'جدو حسام الزاهد ابتسم وقال، ربنا كريم أوي يا ديدو ومش بينسى حد بيعمل خير! بعد دقيقتين بالظبط، شباك بيت طيب اتفتح، وبنت حنونة حطت طبق مليان قمح ومية دافية للعصافير!',
          'ميمو قال، يا سلااام! ادى حباية واحدة فربنا رزقه بطبق كامل مليان!',
          'جدو حسام الزاهد قال، وزقزوق نادى على العصفورة الصغيرة وكل صحابه العصافير وقعدوا ياكلوا ويزقزقوا بفرحة ويشكروا ربنا.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid smiled and said, Allah is so generous, Dido, and never forgets a kind heart! Just two minutes later, a warm window opened and a gentle girl placed a whole bowl of wheat grains and fresh water on the sill!',
          'Mimo said, Amazing! He gave one grain and Allah blessed him with a whole bowl!',
          'Grandpa Hussam Al-Zahid said, Zaqzouq called the little bird and all his feathered friends, and they feasted happily while chirping praises to Allah.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'بركة الكرم والمشاركة',
        chapterTitleEn: 'The Blessing of Sharing',
        textAr: [
          'جدو حسام الزاهد قال، الكرم عمره ما بينقص حاجة يا ولاد... بالعكس بيفتح أبواب رزق وبركة ما كناش نتخيلها.',
          'ميرا قالت، وإحنا كمان نقدر نحط طبق مية وحبوب للعصافير في البلكونة كل يوم!',
          'إيمي قالت، فكرة حلوة أوي يا ميرا، نعملها النهاردة كلنا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Generosity never shrinks what we have, kids—it opens doors of blessing bigger than we can ever imagine.',
          'Mira said, We can put a little bowl of water and seeds for the birds on our balcony every day too!',
          'Emy said, What a lovely idea, Mira—let’s do it today!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'نانا قالت، اللي يرحم الضعيف ربنا يرحمه ويرزقه من واسع فضله.',
          'ديدو قال، أنا هشارك ألعابي وأكلي مع صحابي بحب.',
          'لولو قالت، جدو... إنت حكيت لنا عن النملة والنحلة والهدهد والعنكبوت والعصفور، فين بقى حدوتة الجمل الصغير اللي في الصحرا تحت النجوم؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة الجمل الصغير «سحاب» تحت نجوم الواحة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, Whoever shows mercy to the weak receives Allah’s mercy and provision.',
          'Dido said, I will gladly share my toys and snacks with my friends.',
          'Lolo said, Grandpa... you told us about the ant, the bee, the hoopoe, the spider, and the sparrow—what about the baby camel under the desert stars?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for baby camel Sahab under the oasis stars... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الخير الصغير اللي نقدر نقدمه النهاردة لطائر أو حيوان أو صاحب محتاج؟',
    grandpaQuestionEn: 'What small act of kindness can we offer today to a bird, an animal, or a friend?',
    heartSparkAr: 'العطاء والإيثار بيجيبوا بركة كبيرة، والراحمون يرحمهم الرحمن.',
    heartSparkEn: 'Generosity brings abundant blessings—the Merciful One shows mercy to the merciful.',
    nextStoryId: 'tale-15-oasis-baby-camel',
    nextStoryLabelAr: 'الحدوتة الجاية: الجمل الصغير «سحاب» تحت نجوم الواحة',
    nextStoryLabelEn: 'Next Tale: Baby Camel Sahab Under the Oasis Stars',
    keywords: ['العصفور', 'الإيثار', 'القمح', 'البركة', 'جدو حسام', 'sparrow', 'generosity'],
  },

  // =========================================================================
  // 16. الجمل الصغير «سحاب» تحت نجوم الواحة
  // =========================================================================
  {
    id: 'tale-15-oasis-baby-camel',
    order: 16,
    category: 'nature',
    durationMin: 5,
    illustrationKey: 'desert_stars',
    valueBadgeAr: 'الرفق بالحيوان وبرّ الأم',
    valueBadgeEn: 'Kindness to Animals & Mom',
    title: {
      ar: 'حدوتة الجمل الصغير سحاب تحت نجوم الواحة',
      en: 'Baby Camel Sahab Under the Oasis Stars',
      es: 'El camellito Sahab bajo las estrellas del oasis',
      fr: 'Le petit chameau Sahab sous les étoiles',
      nl: 'Kameeltje Sahab onder de oasesterren',
      de: 'Das kleine Kamel Sahab unter den Sternen',
      tr: 'Vaha Yıldızları Altında Küçük Deve Sahab',
      id: 'Unta Kecil Sahab di Bawah Bintang Oasis',
      it: 'Il cammellino Sahab sotto le stelle dell’oasi',
    },
    teaserAr:
      'جمل صغنن اسمه سحاب ماشي مع مامته في الصحرا وتاه لحظة ورا فراشة، لكن قلب أمه والرفق بالحيوان علمونا درس ما يتنسيش!',
    teaserEn:
      'Baby camel Sahab wanders off in the desert chasing a glowing moth—and learns a warm lesson about listening to Mom and kindness to animals!',
    chapters: [
      {
        chapterTitleAr: 'سحاب في الواحة الخضرا',
        chapterTitleEn: 'Sahab at the Green Oasis',
        textAr: [
          'لولو قالت، يلا يا جدو احكيلنا حدوتة الجمل الصغير «سحاب»!',
          'جدو حسام الزاهد قال، في واحة جميلة مليانة نخل ومية صافية في قلب الصحرا، كان عايش جمل صغنن أبيض اسمه «سحاب» مع مامته الحنونة.',
          'ميرا قالت، الله! اسمه سحاب عشان لونه أبيض زي السحابة الحلوة!',
          'جدو حسام الزاهد قال، صح يا ميرا! مامته دايماً كانت تقوله: يا سحاب يا حبيبي خليك جنبي لما الدنيا تليل عشان الرمل بيبقى واسع أوي.',
        ].join('\n'),
        textEn: [
          'Lolo said, Come on Grandpa, tell us the story of baby camel Sahab!',
          'Grandpa Hussam Al-Zahid said, In a green palm oasis in the heart of the desert lived a fluffy white baby camel named Sahab with his gentle mother.',
          'Mira said, Aw! His name means cloud because he is white like a fluffy cloud!',
          'Grandpa Hussam Al-Zahid said, Yes, Mira! His mother always reminded him: Stay right beside me at dusk, Sahab, because the desert sands stretch far and wide.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الفراشة المنورة والضلمة',
        chapterTitleEn: 'The Glowing Moth and Twilight',
        textAr: [
          'جدو حسام الزاهد قال، قبل الغروب بشوية، سحاب شاف فراشة صفرا بتلمع، فنسي كلام مامته وفضل يجري وراها فوق الكثبان لحد ما الدنيا ضلّمت وبص وراه ما لقاش الواحة!',
          'إيمي قالت، يا عيني! ده تاه زي عسولة وخاف أوي!',
          'جدو حسام الزاهد قال، فعلاً سحاب قعد يرنّ بصوته الصغير وينادي على مامته، وكان في ولد بدوي طيب اسمه زيد معدي بقافلته فسمعه.',
          'ديدو قال، الولد زيد ساعده يا جدو؟',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Right before sunset, Sahab spotted a glowing golden moth, forgot his mom’s advice, and chased it over the dunes until twilight fell and he couldn’t see the oasis!',
          'Emy said, Oh no! He got lost just like Asoula and felt scared!',
          'Grandpa Hussam Al-Zahid said, Sahab whimpered softly calling for his mom—and a kind young traveler named Zaid passing nearby heard him.',
          'Dido said, Did Zaid help him, Grandpa?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الرفق بالحيوان وحضن الأم',
        chapterTitleEn: 'Gentleness and a Mother’s Hug',
        textAr: [
          'جدو حسام الزاهد قال، زيد طبطب على سحاب بالراحة وسقاه شوية مية ساقعة، وقاله: ما تخافش يا صغير هنرجعك لمامتك حالاً، وفضل ماشي ورا آثار رجليه في الرمل لحد ما وصلوا للواحة!',
          'نانا قالت، الله على الرفق بالحيوان! ماما سحاب أكيد فرحت بيه أوي!',
          'جدو حسام الزاهد قال، أول ما شافته جريت عليه وحضنته برقبتها الطويلة، وسحاب وعدها إنه عمره ما هيبعد عنها تاني أبداً من غير ما يقولها.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Zaid patted Sahab gently, offered him cool water, and whispered: Don’t worry little one, we will get you back to Mom—then he followed Sahab’s little hoofprints right back to the oasis!',
          'Nana said, What wonderful kindness to animals! Sahab’s mom must have been overjoyed!',
          'Grandpa Hussam Al-Zahid said, She ran up and nuzzled him warmly, and Sahab promised never to wander away without telling her again.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'وصية النبي ﷺ بالرحمة',
        chapterTitleEn: 'The Prophet’s Teaching on Mercy',
        textAr: [
          'جدو حسام الزاهد قال، ديننا علمنا إن في كل حيوان بنسقيه أو نرحمه أجر وحسنات عند ربنا، وإن سماع كلام ماما بيحمينا من أي خطر.',
          'ميمو قال، وكمان ربنا قالنا نبص للجمل ونتفكر إزاي ربنا خلقه يتحمل الصحرا: «أفلا ينظرون إلى الإبل كيف خلقت»!',
          'جدو حسام الزاهد ابتسم وقال، يا سلام عليك يا ميمو حافظ الآية وشاطر أوي!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Our faith teaches us that caring for any living creature earns reward with Allah—and listening to Mom keeps us safe.',
          'Mimo said, And Allah tells us in the Quran to look at the camel and marvel at how wonderfully He created it!',
          'Grandpa Hussam Al-Zahid smiled and said, MashAllah Mimo, you remembered the verse!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'إيمي قالت، مش هبعد عن ماما أبداً في أي مكان بره البيت.',
          'ديدو قال، وأنا هكون حنين على كل الحيوانات ومش هأذي أي حيوان.',
          'نانا قالت، جدو... إحنا زرعنا بذرة زيتون صغننة في الجنينة من شهر ولسه ما كبرتش، هي ليه بتاخد وقت طويل كده؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة بذرة الزيتون الصغننة اللي ما استعجلتش الثمار، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Emy said, I will never wander away from Mom when we are out.',
          'Dido said, And I will always be gentle with every animal.',
          'Nana said, Grandpa... we planted a tiny olive seed in the garden a month ago and it still hasn’t grown tall—why does it take so long?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the tiny olive seed that didn’t rush its fruit... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'ليه سماع كلام ماما بيحمينا؟ وإزاي نقدر نرحم الحيوانات حوالينا؟',
    grandpaQuestionEn: 'How does listening to Mom keep us safe, and how can we show kindness to animals around us?',
    heartSparkAr: 'الرفق بالحيوان عبادة جميلة، وسماع كلام ماما وبابا هو الأمان اللي بيحمينا دايماً.',
    heartSparkEn: 'Kindness to animals is a cherished deed, and listening to our parents keeps us safe.',
    nextStoryId: 'tale-17-tiny-olive-seed',
    nextStoryLabelAr: 'الحدوتة الجاية: بذرة الزيتون الصغيرة التي لم تستعجل',
    nextStoryLabelEn: 'Next Tale: The Patient Little Olive Seed',
    keywords: ['الجمل', 'سحاب', 'الرفق بالحيوان', 'الأم', 'جدو حسام', 'camel', 'oasis'],
  },

  // =========================================================================
  // 17. بذرة الزيتون الصغيرة التي لم تستعجل الثمار
  // =========================================================================
  {
    id: 'tale-17-tiny-olive-seed',
    order: 17,
    category: 'nature',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'الأمل والنمو الهادئ',
    valueBadgeEn: 'Hope & Patient Growth',
    title: {
      ar: 'حدوتة بذرة الزيتون اللي ما استعجلتش',
      en: 'The Little Olive Seed That Didn’t Rush',
      es: 'La semillita de olivo que no tuvo prisa',
      fr: 'La petite graine d’olivier patiente',
      nl: 'Het geduldige olijfzaadje',
      de: 'Der geduldige kleine Olivenkern',
      tr: 'Acele Etmeyen Küçük Zeytin Çekirdeği',
      id: 'Biji Zaitun Kecil yang Sabar Tumbuh',
      it: 'Il piccolo seme d’ulivo paziente',
    },
    teaserAr:
      'الوردة طلعت بسرعة في أسبوع، وبذرة الزيتون لسه تحت التراب بتمد جذورها بالراحة... يا ترى مين فيهم صمدت لما جه الصيف والريح؟',
    teaserEn:
      'A flashy weed shoots up in one week while the olive seed quietly grows deep roots underground—which one stands strong when summer winds blow?',
    chapters: [
      {
        chapterTitleAr: 'سباق البذور في البستان',
        chapterTitleEn: 'The Seed Race in the Orchard',
        textAr: [
          'نانا قالت، احكيلنا بقى يا جدو ليه بذرة الزيتون بتاخد وقت طويل عشان تكبر؟',
          'جدو حسام الزاهد قال، كان في بستان جميل فيه بذرة زيتون صغننة اتزرعت جنب نبتة عشب سريعة أوي. بعد أسبوع واحد، العشب طلع طويل وبدأ يضحك على بذرة الزيتون ويقولها: إنتي لسه نايمة تحت التراب؟!',
          'ديدو قال، هي كانت نايمة فعلاً يا جدو؟',
          'جدو حسام الزاهد قال، لأ يا ديدو! هي كانت بتعمل أهم شغل في الدنيا تحت الأرض ومحدش شايفه: كانت بتمُد جذور قوية وعميقة عشان تمسك في الأرض كويس!',
        ].join('\n'),
        textEn: [
          'Nana said, Tell us Grandpa, why does an olive seed take so long to grow?',
          'Grandpa Hussam Al-Zahid said, In a lovely orchard, a tiny olive seed was planted next to a fast-growing weed. In just one week, the weed shot up tall and teased the olive seed: Are you still sleeping underground?!',
          'Dido said, Was she really sleeping, Grandpa?',
          'Grandpa Hussam Al-Zahid said, Not at all, Dido! She was doing the most important work of all underground where nobody could see: growing deep, strong roots!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'يوم الريح والشمس الحامية',
        chapterTitleEn: 'The Day of Hot Sun and Wind',
        textAr: [
          'جدو حسام الزاهد قال، مرّ الربيع وجه الصيف بهوا سخن جامد... النبتة اللي طلعت بسرعة من غير جذور دبلت في يوم واحد وطارت مع الهوا!',
          'لولو قالت، وبذرة الزيتون حصلها إيه يا جدو؟',
          'جدو حسام الزاهد قال، بذرة الزيتون كانت طلعت شتلة خضرا صغننة، لكن جذورها العميقة شربت مية من تحت الأرض وثبتتها قصاد الهوا زي البطل!',
          'ميرا قالت، الله! عشان أسست نفسها صح من الأول!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Spring passed and hot summer winds blew hard—the flashy weed with shallow roots wilted in a single day and blew away!',
          'Lolo said, And what happened to the olive seed, Grandpa?',
          'Grandpa Hussam Al-Zahid said, By then she had sprouted into a sturdy green sapling, and her deep roots drank cool water below and held her steady like a hero!',
          'Mira said, Wow! Because she built strong roots first!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'شجرة مباركة لمئات السنين',
        chapterTitleEn: 'A Blessed Tree for Hundreds of Years',
        textAr: [
          'جدو حسام الزاهد قال، وسنة ورا سنة كبرت وبقت شجرة زيتون مباركة ضلها واسع وثمرها حلو بيفيد الناس لسنين طويلة أوي، وربنا أقسم بيها في القرآن: «والتين والزيتون»!',
          'ميمو قال، زي حفظ القرآن والتعلّم بالظبط يا جدو... مش مهم نبقى أسرع حد، المهم نبقى أثبت حد!',
          'جدو حسام الزاهد ابتسم وقال، يا سلام عليك يا ميمو! كل خطوة صغيرة بنعملها كل يوم بتبني جذورنا وتخلينا نكبر أقوياء.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Year after year she grew into a blessed olive tree giving cool shade and sweet fruit for generations—the very tree Allah mentions in Surah At-Tin!',
          'Mimo said, Just like memorizing Quran and learning, Grandpa—it isn’t about being fastest, it’s about building strong roots!',
          'Grandpa Hussam Al-Zahid smiled and said, Brilliant, Mimo! Every tiny step you take each day deepens your roots.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'صبر الأبطال',
        chapterTitleEn: 'The Patience of Heroes',
        textAr: [
          'إيمي قالت، يعني لما أتعلم الخط أو أحفظ آيتين كل يوم، أنا كده بعمل جذور قوية زي شجرة الزيتون!',
          'جدو حسام الزاهد قال، بالظبط يا إيمي! القليل الدائم أحسن بكتير من الاستعجال اللي بيخلص بسرعة.',
        ].join('\n'),
        textEn: [
          'Emy said, So when I practice handwriting or memorize two verses every day, I am growing strong roots like the olive tree!',
          'Grandpa Hussam Al-Zahid said, Exactly, Emy! Steady little steps every day beat rushing every time.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'نانا قالت، مش هستعجل النتيجة، هزرع كل يوم خير وأصبر عليه.',
          'لولو قالت، الشاطر بيبني جذور قوية بالعلم والأخلاق.',
          'ديدو قال، طب يا جدو... مين الأسرع في السباق؟ الأرنب اللي بيتفاخر ولا السلحفاة الهادية اللي بتساعد صحابها عند النهر؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة السلحفاة «مرجانة» وسباق الضفة التانية، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, I won’t rush results—I will plant good habits every day and be patient.',
          'Lolo said, True strength comes from deep roots of knowledge and good character.',
          'Dido said, Hey Grandpa... who wins the river race—a bragging racer or a calm turtle who helps friends along the way?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for Marjana the river turtle and the race across the stream... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه العادة الحلوة الصغيرة اللي هتسقيها كل يوم عشان تكبر زي شجرة الزيتون؟',
    grandpaQuestionEn: 'What small good habit will you water every day so it grows strong like an olive tree?',
    heartSparkAr: 'الجذور القوية بتحتاج صبر وهدوء، وكل خطوة صغيرة كل يوم بتصنع شجرة مباركة.',
    heartSparkEn: 'Deep roots grow quietly with patience—every small daily step builds a blessed tree.',
    nextStoryId: 'tale-18-river-turtle-kindness',
    nextStoryLabelAr: 'الحدوتة الجاية: السلحفاة «مرجانة» وسباق الضفة الأخرى',
    nextStoryLabelEn: 'Next Tale: Marjana the River Turtle’s Race',
    keywords: ['بذرة الزيتون', 'الصبر', 'النمو', 'نانا', 'جدو حسام', 'olive', 'patience'],
  },

  // =========================================================================
  // 18. السلحفاة «مرجانة» وسباق الضفة الأخرى
  // =========================================================================
  {
    id: 'tale-18-river-turtle-kindness',
    order: 18,
    category: 'nature',
    durationMin: 5,
    illustrationKey: 'ant_valley',
    valueBadgeAr: 'الهدوء والثقة بالنفس',
    valueBadgeEn: 'Calm Confidence',
    title: {
      ar: 'حدوتة السلحفاة مرجانة وسباق النهر',
      en: 'Marjana the River Turtle and the Crossing',
      es: 'La tortuga Marjana y la carrera del río',
      fr: 'La tortue Marjana et la traversée',
      nl: 'Schildpad Marjana en de rivierwedstrijd',
      de: 'Schildkröte Marjana und der Flusswettlauf',
      tr: 'Kaplumbağa Mercane ve Nehir Yarışı',
      id: 'Kura-kura Marjana dan Seberang Sungai',
      it: 'La tartaruga Marjana e la gara del fiume',
    },
    teaserAr:
      'الكل ضحك على السلحفاة مرجانة عشان خطواتها بطيئة في السباق... بس لما وصلوا للنهر العميق اكتشفوا إن كل مخلوق ربنا اداله موهبة عظيمة!',
    teaserEn:
      'Everyone teased Marjana the turtle for her slow footsteps—until the race reached the deep river and revealed the gift Allah gave her!',
    chapters: [
      {
        chapterTitleAr: 'السخرية قبل السباق',
        chapterTitleEn: 'Teasing Before the Race',
        textAr: [
          'ديدو قال، احكيلنا يا جدو حكاية السلحفاة «مرجانة»!',
          'جدو حسام الزاهد قال، عند نهر صافي وجميل، حيوانات الغابة عملوا سباق عشان يوصلوا لجزيرة الفاكهة اللي في الضفة التانية، والسلحفاة الهادية «مرجانة» قالت: وأنا كمان هشترك!',
          'ميمو قال، أكيد الحيوانات السريعة ضحكوا عليها يا جدو!',
          'جدو حسام الزاهد قال، فعلاً السنجاب والأرنب قعدوا يضحكوا ويقولوا: إنتي بتاخدي ساعة في خطوتين! لكن مرجانة ابتسمت بثقة وقالت: كل واحد فينا ربنا اداله ميزة حلوة، ويلا نجرب!',
        ].join('\n'),
        textEn: [
          'Dido said, Tell us Grandpa the story of Marjana the turtle!',
          'Grandpa Hussam Al-Zahid said, Beside a sparkling river, the forest animals held a race to Fruit Island on the far bank, and calm turtle Marjana said: I am joining too!',
          'Mimo said, I bet the fast animals laughed at her, Grandpa!',
          'Grandpa Hussam Al-Zahid said, The squirrel and rabbit chuckled: It takes you an hour to walk two steps! Yet Marjana smiled calmly and said: Allah gave every creature a special gift—let’s try!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المفاجأة عند النهر العميق',
        chapterTitleEn: 'The Surprise at the Deep River',
        textAr: [
          'جدو حسام الزاهد قال، أول ما بدأ السباق، الأرنب والسنجاب جريوا زي البرق ووصلوا لشط النهر... ووقفوا محتارين! النهر عميق ومفيش كوبري ومبيعرفوش يعوموا!',
          'لولو قالت، يوووه! ومرجانة بتعرف تعوم زي السمكة!',
          'جدو حسام الزاهد قال، وصلت مرجانة بهدوء ونزلت المية... لكن بدل ما تسيبهم وتضحك عليهم زي ما عملوا، بصت لهم بابتسامة وقالت: اطلعوا على ضهري وأنا هوصلكم معايا للضفة التانية!',
          'ميرا قالت، يا سلام على طيبة قلبها! ما ردّتش السخرية بالسخرية!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, At the start whistle, the rabbit and squirrel bolted like lightning to the riverbank—and froze! The river was deep with no bridge, and neither could swim!',
          'Lolo said, Oh! And Marjana swims like a champ!',
          'Grandpa Hussam Al-Zahid said, Marjana arrived calmly and slipped into the water—yet instead of teasing them back, she smiled and said: Hop onto my sturdy shell, I will carry you across!',
          'Mira said, What a huge heart! She didn’t repay teasing with teasing!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الفوز الحقيقي هو التعاون',
        chapterTitleEn: 'Teamwork Is the Real Victory',
        textAr: [
          'جدو حسام الزاهد قال، عَدّت بيهم النهر بالسلامة ووصلوا سوا لجزيرة الفاكهة، والأرنب والسنجاب اتكسفوا واعتذروا لها وقالوا: إنتي الفايزة الحقيقية يا مرجانة عشان قلبك كبير وهادية وواثقة في نفسك!',
          'نانا قالت، عمرنا ما نضحك على حد مختلف عننا، عشان كل واحد عنده موهبة ربنا خلقه بيها!',
          'إيمي قالت، واللي يرد الإساءة بالخير بيكسب قلوب الكل!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, She ferried them safely across to Fruit Island, and the rabbit and squirrel blushed and apologized: You are the true winner, Marjana, for your calm confidence and huge heart!',
          'Nana said, We should never laugh at anyone for being different—Allah gave every single person a special gift!',
          'Emy said, And returning kindness for teasing wins everyone’s heart!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلنا بنكمل بعض',
        chapterTitleEn: 'We Complete Each Other',
        textAr: [
          'جدو حسام الزاهد قال، ربنا خلقنا مختلفين عشان نكمل بعض يا حبايبي: واحد شاطر في الرسم، وواحد في الرياضة، وواحد في الحفظ، وكلنا فريق واحد جميل.',
          'ديدو قال، أنا فخور بموهبتي وبحب مواهب أخواتي كلها!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Allah created us different so we complete one another: one shines in drawing, another in sports, another in reading—one wonderful team.',
          'Dido said, I am proud of my gifts and I love my cousins’ gifts too!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلام الشاطرين وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'لولو قالت، عمري ما هضحك على حد أبطأ مني، هساعده وأشجعه.',
          'ميمو قال، الثقة في النفس مع الهدوء أجمل بكتير من التفاخر.',
          'ميرا قالت، جدو... إيه حكاية الطائر الفضولي اللي شاف خاتم فضة بيلمع وأخده من غير استئذان؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة طائر الزرزور والخاتم الفضي اللامع، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Lolo said, I will never tease anyone slower than me—I will cheer and help them.',
          'Mimo said, Quiet confidence is far better than showing off.',
          'Mira said, Grandpa... what about the curious bird who took a shiny silver ring without asking?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the curious starling and the shiny silver ring... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الموهبة الحلوة اللي ربنا ادهالك؟ وإزاي تساعد بيها أصحابك زي مرجانة؟',
    grandpaQuestionEn: 'What special talent did Allah give you, and how can you use it to help friends like Marjana?',
    heartSparkAr: 'لكل إنسان موهبة جميلة، والهدوء والطيبة بيكسبوا القلوب دايماً.',
    heartSparkEn: 'Every person has a unique gift—calm confidence and kindness always win hearts.',
    nextStoryId: 'tale-19-starling-silver-ring',
    nextStoryLabelAr: 'الحدوتة الجاية: طائر الزرزور والخاتم الفضي اللامع',
    nextStoryLabelEn: 'Next Tale: The Curious Starling and the Silver Ring',
    keywords: ['السلحفاة', 'مرجانة', 'الثقة بالنفس', 'الهدوء', 'جدو حسام', 'turtle', 'kindness'],
  },

  // =========================================================================
  // 19. طائر الزرزور والخاتم الفضي اللامع
  // =========================================================================
  {
    id: 'tale-19-starling-silver-ring',
    order: 19,
    category: 'nature',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'إصلاح الخطأ وردّ الحقوق',
    valueBadgeEn: 'Making Things Right',
    title: {
      ar: 'حدوتة طائر الزرزور والخاتم الفضي اللامع',
      en: 'The Curious Starling and the Shiny Silver Ring',
      es: 'El estornino curioso y el anillo de plata',
      fr: 'L’étourneau curieux et la bague d’argent',
      nl: 'De nieuwsgierige spreeuw en de zilveren ring',
      de: 'Der neugierige Star und der Silberring',
      tr: 'Meraklı Sığırcık ve Gümüş Yüzük',
      id: 'Burung Jalak dan Cincin Perak Berkilau',
      it: 'Lo storno curioso e l’anello d’argento',
    },
    teaserAr:
      'طائر صغير انبهر بخاتم فضة بيلمع على الشباك فخده لعشّه... بس لما سمع صاحبته بتعيط عرف إن إصلاح الغلط هو أعظم شجاعة!',
    teaserEn:
      'A little starling gets dazzled by a silver ring on a windowsill and flies off with it—until he hears its owner crying and chooses to make it right!',
    chapters: [
      {
        chapterTitleAr: 'الخاتم اللي بيلمع في الشمس',
        chapterTitleEn: 'The Ring Sparkling in the Sun',
        textAr: [
          'ميرا قالت، احكيلنا بقى يا جدو حدوتة طائر الزرزور والخاتم الفضي!',
          'جدو حسام الزاهد قال، كان في طائر صغنن فضولي اسمه «زرزور» بيحب يجمع أي حاجة بتلمع: زرار، ورقة فويل، حصوة ناعمة... وفي يوم عدّى من جنب شباك وشاف خاتم فضة جميل محطوط جنب المية.',
          'إيمي قالت، لأ يا زرزور! ده مش بتاعك ما تاخدوش!',
          'جدو حسام الزاهد قال، للأسف الفضول غلبه وخطف الخاتم في منقاره وطير بيه على عشّه فوق الشجرة!',
        ].join('\n'),
        textEn: [
          'Mira said, Tell us Grandpa about the starling and the shiny silver ring!',
          'Grandpa Hussam Al-Zahid said, There was a curious little starling named Zarzour who loved collecting shiny buttons and pebbles—one day he flew past a windowsill and saw a sparkling silver ring.',
          'Emy said, No Zarzour! That doesn’t belong to you—don’t take it!',
          'Grandpa Hussam Al-Zahid said, Sadly curiosity got the best of him, and he swooped off with the ring to his nest high in the tree!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'دموع الجدة الطيبة',
        chapterTitleEn: 'The Kind Grandmother’s Tears',
        textAr: [
          'جدو حسام الزاهد قال، بعد شوية، زرزور سمع صوت جدة طيبة تحت الشجرة بتدور في الجنينة وعينيها مدمعة وبتقول: ده خاتم والدتي الغالي، ضاع مني فين؟',
          'نانا قالت، يا عيني عليها! زرزور حس بالذنب صح يا جدو؟',
          'جدو حسام الزاهد قال، قلبه دق جامد وحس إن لمعة الخاتم في عشّه ما بقتش حلوة خالص وهو مزعّل الجدة الطيبة دي!',
          'ديدو قال، هيصلح غلطه ويرجّعه يا جدو؟',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Soon after, Zarzour heard a sweet grandmother below searching the grass with teary eyes: That was my mother’s treasured ring—where could it have gone?',
          'Nana said, Oh poor grandma! Zarzour felt guilty, didn’t he, Grandpa?',
          'Grandpa Hussam Al-Zahid said, His tiny heart pounded, and suddenly the ring didn’t look pretty in his nest anymore while she was so sad!',
          'Dido said, Will he fix his mistake and return it, Grandpa?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'رجوع الحق وفرحة القلب',
        chapterTitleEn: 'Returning What’s Right',
        textAr: [
          'جدو حسام الزاهد قال، زرزور شال الخاتم في منقاره ونزل طار بهدوء لحد الشباك وحطه بالظبط مكانه، وقعد يزقزق بصوت عالي عشان الجدة تبص وتلاقيه!',
          'لولو قالت، ولقت الخاتم يا جدو؟',
          'جدو حسام الزاهد قال، لقته وضحكت من قلبها وحمدت ربنا وحطت لزرزور شوية توت حلو هدية، وزرزور طار وهو مبسوط وقرر عمره ما ياخد حاجة مش بتاعته تاني!',
          'ميمو قال، الغلط وارد يا جدو، بس البطل هو اللي يصلّحه بسرعة ويرد الحق لصاحبه.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Zarzour carried the ring right back to the exact spot on the windowsill and chirped loudly until the grandmother looked up and spotted it!',
          'Lolo said, Did she find it, Grandpa?',
          'Grandpa Hussam Al-Zahid said, She beamed with joy, thanked Allah, and left Zarzour a handful of sweet mulberries—and Zarzour vowed never to take anything that wasn’t his again!',
          'Mimo said, Anyone can make a mistake, Grandpa, but a hero fixes it right away and returns what belongs to others.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'درس الاستئذان والأمانة',
        chapterTitleEn: 'Asking Permission',
        textAr: [
          'جدو حسام الزاهد قال، حتى القلم أو الأستيكة بتاعة صاحبك في المدرسة، ما ناخدهاش أبداً غير لما نستأذن ونرجّعها مكانها.',
          'إيمي قالت، ولو أخدت حاجة بالغلط هرجّعها فوراً وأعتذر!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Even a classmate’s pencil or eraser—we never take it without asking, and we always return it.',
          'Emy said, And if I ever take something by mistake, I will return it right away and say sorry!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلام الشاطرين وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، ما فيش حاجة تلمع أحلى من القلب النظيف الأمين.',
          'ميرا قالت، الشاطر بيستأذن قبل ما ياخد أي حاجة مش بتاعته.',
          'لولو قالت، جدو... إنت وعدتنا النهاردة نبدأ «ليالي الفانوس»! إيه لغز سلة العيش السخن اللي بتظهر الفجر في حارة الياسمين؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى لغز سلة الخبز الدافئ عند الفجر في حارة الياسمين، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, Nothing sparkles brighter than an honest heart.',
          'Mira said, A polite kid always asks permission before taking anything.',
          'Lolo said, Grandpa... you promised we would start "Lantern Nights"! What is the mystery of the warm bread basket at Fajr in Jasmine Lane?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the mystery of the warm bread basket at Fajr in Jasmine Lane... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لو أخدت حاجة من غير ما تاخد بالك أو غلطت في حق صاحبك، إيه أحلى طريقة تصلّح بيها الغلط؟',
    grandpaQuestionEn: 'If you ever take something by mistake or wrong a friend, what is the best way to make it right?',
    heartSparkAr: 'الشجاع الحقيقي لا يتمادى في الخطأ... بل يصلحه فوراً ويرد الحقوق لأصحابها.',
    heartSparkEn: 'A true hero never hides a mistake—they fix it right away and return every right.',
    nextStoryId: 'tale-20-secret-bread-basket',
    nextStoryLabelAr: 'الحدوتة الجاية: لغز سلة الخبز الدافئ عند الفجر',
    nextStoryLabelEn: 'Next Tale: The Mystery of the Warm Bread Basket at Fajr',
    keywords: ['الزرزور', 'الخاتم', 'إصلاح الخطأ', 'الاستئذان', 'جدو حسام', 'starling', 'ring'],
  },
];
