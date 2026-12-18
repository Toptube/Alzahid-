import type { BedtimeTaleItem } from './budsBedtimeTalesData';

/**
 * Shelf 3 (Orders 20..28): ليالي الفانوس مع جدو حسام الزاهد والأطفال الستة
 * (نانا، ديدو، ميمو، ميرا، لولو، إيمي)
 */
export const BEDTIME_TALES_PART3_RADIO_DRAMA: BedtimeTaleItem[] = [
  // =========================================================================
  // 20. لغز سلة الخبز الدافئ عند الفجر في حارة الياسمين
  // =========================================================================
  {
    id: 'tale-20-secret-bread-basket',
    order: 20,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'صدقة السرّ',
    valueBadgeEn: 'Secret Charity',
    title: {
      ar: 'حدوتة لغز سلة العيش السخن عند الفجر',
      en: 'The Mystery of the Warm Bread Basket at Fajr',
      es: 'El misterio de la cesta de pan al amanecer',
      fr: 'Le mystère du panier de pain chaud à l’aube',
      nl: 'Het mysterie van de warme broodmand bij zonsopgang',
      de: 'Das Geheimnis des warmen Brotkorbs im Morgengrauen',
      tr: 'Seher Vaktindeki Sıcak Ekmek Sepeti',
      id: 'Misteri Keranjang Roti Hangat di Waktu Subuh',
      it: 'Il mistero del cesto di pane caldo all’alba',
    },
    teaserAr:
      'كل يوم بعد صلاة الفجر في حارة الياسمين، بتظهر سلة عيش سخن قدام بيوت الناس المحتاجة من غير ما حد يعرف مين حطها... يا ترى مين بطل الفجر؟',
    teaserEn:
      'Every dawn after Fajr in Jasmine Lane, a basket of warm bread appears on needy doorsteps—who is the secret hero of Fajr?',
    chapters: [
      {
        chapterTitleAr: 'سلة العيش السخن في حارة الياسمين',
        chapterTitleEn: 'Warm Bread on Jasmine Lane',
        textAr: [
          'لولو قالت، احكيلنا بقى يا جدو لغز سلة العيش السخن عند الفجر!',
          'جدو حسام الزاهد قال، كان فيه حارة جميلة وطيبة اسمها «حارة الياسمين»، كل يوم الصبح الناس المحتاجة وكبار السن يفتحوا بابهم يلاقوا سلة عيش بلدي سخن وطازة لسه طالع من الفرن!',
          'نانا قالت، الله! وريحته أكيد بتملأ الحارة كلها بركة!',
          'ديدو قال، طب محدش شاف مين اللي بيحطه يا جدو؟',
          'جدو حسام الزاهد قال، ولا حد! لأن البطل ده كان بيحط السلة قبل الشمس ما تطلع ويمشي بهدوء عشان ما حدش يعرفه غير ربنا.',
        ].join('\n'),
        textEn: [
          'Lolo said, Tell us Grandpa the mystery of the warm bread basket at Fajr!',
          'Grandpa Hussam Al-Zahid said, In a peaceful neighborhood called Jasmine Lane, elderly and needy families opened their doors every sunrise to find a basket of warm fresh-baked bread!',
          'Nana said, Oh! The warm smell must have filled the whole lane with blessing!',
          'Dido said, Nobody ever saw who left it, Grandpa?',
          'Grandpa Hussam Al-Zahid said, Not a soul! That hero placed every basket before sunrise and slipped away quietly so only Allah would know.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'عم صالح الفران الطيب',
        chapterTitleEn: 'Kind Baker Uncle Saleh',
        textAr: [
          'ميمو قال، طب يا جدو عرفوا في الآخر هو مين؟',
          'جدو حسام الزاهد قال، في يوم شتا ساقع، عم صالح الفران الطيب كان تعبان شوية فما قدرش يخبز الفجر، ولأول مرة من عشر سنين سلة العيش ما ظهرتش... ساعتها بس أهل الحارة فهموا!',
          'إيمي قالت، يعني عم صالح هو اللي كان بيصحى بدري كل يوم يخبز للمحتاجين ببلاش؟!',
          'جدو حسام الزاهد قال، أيوه يا إيمي! كان بيخبز صاج زيادة كل فجر ويحطه قدام أبوابهم في السر، ويمشي بسرعة قبل ما حد يصحى!',
        ].join('\n'),
        textEn: [
          'Mimo said, Did the neighbors ever find out who it was, Grandpa?',
          'Grandpa Hussam Al-Zahid said, One chilly winter morning, kind baker Uncle Saleh fell ill and couldn’t bake—for the first time in ten years no bread baskets appeared, and suddenly everyone realized!',
          'Emy said, Uncle Saleh was waking up early every single day to bake free bread for them?!',
          'Grandpa Hussam Al-Zahid said, Yes, Emy! He baked an extra tray every Fajr and placed it quietly at their doors before anyone woke up!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الحارة كلها بترد الجميل',
        chapterTitleEn: 'The Whole Lane Returns the Love',
        textAr: [
          'ميرا قالت، وأهل الحارة عملوا إيه لما عرفوا إنه تعبان؟',
          'جدو حسام الزاهد قال، الحارة كلها راحت تزوره بشوربة دافية ودعوات حلوة، وشباب الحارة فتحوا الفرن مكانه ووزعوا العيش لحد ما عم صالح خفّ ورجع يبتسم!',
          'نانا قالت، اللي يزرع خير في السر، ربنا بيزرع محبته في قلوب كل الناس!',
        ].join('\n'),
        textEn: [
          'Mira said, What did the neighbors do when they learned he was sick?',
          'Grandpa Hussam Al-Zahid said, The whole lane visited him with warm soup and heartfelt prayers, and the neighborhood youth kept his oven running until Uncle Saleh recovered!',
          'Nana said, Whoever plants kindness in secret has Allah plant love for them in everyone’s hearts!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'أجمل صدقة عند ربنا',
        chapterTitleEn: 'The Most Beloved Charity',
        textAr: [
          'جدو حسام الزاهد قال، سيدنا النبي ﷺ علمنا إن صدقة السر اللي ما تعرفش شمالك إيه اللي أنفقته يمينك بتطفي الغضب وتجيب رضا ربنا.',
          'لولو قالت، وأنا عايزة أعمل خير في السر زي عم صالح يا جدو.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Prophet Muhammad ﷺ taught us that secret charity—so quiet that your left hand doesn’t know what your right hand gave—brings Allah’s greatest pleasure.',
          'Lolo said, I want to do quiet kindness just like Uncle Saleh, Grandpa.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، العمل اللي بيننا وبين ربنا بس بيكون أجمل عمل.',
          'إيمي قالت، ولو حد تعب من جيراننا لازم نساعده كلنا.',
          'ميمو قال، جدو... إيه الحصّالة الفخار الملونة اللي فوق الرف دي؟ إحنا كنا بنحوّش فيها عشان إيه؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة حصّالة الفخار الملونة وصندوق الشتا الدافي، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, Good deeds kept between us and Allah are the sweetest.',
          'Emy said, And whenever a neighbor falls ill, we all pitch in to help.',
          'Mimo said, Grandpa... what is that colorful clay coin bank up on the shelf? What were we saving up for?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the painted clay coin bank and the winter warmth box... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الخير الصغير اللي تقدر تعمله النهاردة في السر وما يعرفوش غيرك إنت وربنا؟',
    grandpaQuestionEn: 'What small act of secret kindness can you do today known only to you and Allah?',
    heartSparkAr: 'صدقة السر بتحفظ كرامة الناس وبتملأ البيوت بركة ومحبة.',
    heartSparkEn: 'Quiet charity protects everyone’s dignity and fills neighborhoods with blessing.',
    nextStoryId: 'tale-21-clay-coin-bank',
    nextStoryLabelAr: 'الحدوتة الجاية: حصّالة الفخار الملونة وصندوق الشتا',
    nextStoryLabelEn: 'Next Tale: The Clay Coin Bank and the Winter Box',
    keywords: ['صدقة السر', 'الخبز', 'عم صالح', 'حارة الياسمين', 'جدو حسام', 'bread', 'charity'],
  },

  // =========================================================================
  // 21. حصّالة الفخار الملونة وصندوق القرية الشتوي
  // =========================================================================
  {
    id: 'tale-21-clay-coin-bank',
    order: 21,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'حبّ الإنفاق والزكاة',
    valueBadgeEn: 'Joy of Giving',
    title: {
      ar: 'حدوتة حصّالة الفخار وصندوق الشتا الدافي',
      en: 'The Painted Clay Bank and the Winter Warmth Box',
      es: 'La alcancía de barro y la caja de invierno',
      fr: 'La tirelire en argile et le coffre d’hiver',
      nl: 'De kleien spaarpot en de winterkist',
      de: 'Die Tonspardose und die Winterkiste',
      tr: 'Kil Kumbara ve Kış Sıcaklığı Sandığı',
      id: 'Celengan Tanah Liat dan Peti Hangat Musim Dingin',
      it: 'Il salvadanaio di argilla e la cassa d’inverno',
    },
    teaserAr:
      'الأطفال الستة قرروا يحطوا كل أسبوع جنيه صغير في حصّالة فخار ملونة، ولما جه البرد عملوا مفاجأة دفت قلوب أطفال كتير!',
    teaserEn:
      'The six kids drop a small coin every week into a painted clay bank—and when winter arrives, their savings warm dozens of hearts!',
    chapters: [
      {
        chapterTitleAr: 'فكرة الحصّالة المشتركة',
        chapterTitleEn: 'The Shared Clay Bank Idea',
        textAr: [
          'ميمو قال، احكيلنا يا جدو حكاية حصّالة الفخار الملونة!',
          'جدو حسام الزاهد قال، في أول الخريف، قعدنا كلنا في الجنينة ولونّا حصّالة فخار جميلة بألوان قوس قزح، وكتبنا عليها «حصّالة الدفا للشتا».',
          'نانا قالت، وكل أسبوع كل واحد فينا كان بيحط فيها جزء صغير من مصروفه من غير ما يشتري بيه حلويات زيادة!',
          'إيمي قالت، حتى أنا كنت بحط فيها الجنيه اللي بيفضل معايا وأسمع صوته «رِنّ!» وهو نازل جوه!',
        ].join('\n'),
        textEn: [
          'Mimo said, Tell us Grandpa the story of the painted clay bank!',
          'Grandpa Hussam Al-Zahid said, At the start of autumn we all sat in the garden painting a clay coin bank with rainbow colors and wrote on it: "Winter Warmth Bank."',
          'Nana said, Every week each of us dropped in a small part of our allowance instead of buying extra candy!',
          'Emy said, Even I loved dropping in my spare coin and hearing it go CLINK inside!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'يوم فتح الحصّالة',
        chapterTitleEn: 'The Day We Opened the Bank',
        textAr: [
          'جدو حسام الزاهد قال، ولما البرد دخل والشتا جه، فتحنا الحصّالة مع بعض... واتفاجئنا إن الجنيه الصغير جنب الجنيه الصغير بقوا مبلغ كبير أوي!',
          'ديدو قال، ما كنتش متخيل إن التحويش الصغير يعمل كل ده يا جدو!',
          'لولو قالت، واشترينا بيهم كوفيات صوف ناعمة وجوانتيات وبطاطين دافية للأطفال اللي محتاجينها في الشتا!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, When the chilly winter arrived, we opened the bank together—and were amazed how tiny coins added up to a big warm sum!',
          'Dido said, I never imagined tiny coins could grow into so much, Grandpa!',
          'Lolo said, We bought cozy knit scarves, mittens, and warm blankets for children who needed them in winter!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'ضحكة بتدفي البرد كله',
        chapterTitleEn: 'Smiles That Warm the Cold',
        textAr: [
          'جدو حسام الزاهد قال، لما وصلنا «صندوق الشتا الدافي» للأسر الطيبة وشفنا ضحكة الأطفال وهم لابسين الكوفيات الملونة، حسينا بدفا في قلبنا أحلى من أي دفاية!',
          'ميرا قالت، الفلوس لما نشارك بيها غيرنا بتفرحنا أكتر بكتير من لما نشتري بيها حاجة لنفسنا بس!',
          'جدو حسام الزاهد قال، ودي هي روح الزكاة والصدقة في الإسلام يا حبايبي: كلنا إخوة وبندفي بعض.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, When we delivered the Winter Warmth Box and saw the kids beaming in their colorful scarves, our hearts felt warmer than any fireplace!',
          'Mira said, Sharing makes us even happier than buying something just for ourselves!',
          'Grandpa Hussam Al-Zahid said, And that is the true spirit of Zakah and charity—we are one family keeping each other warm.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'القليل المستمر يصنع المعجزات',
        chapterTitleEn: 'Small Drops Make an Ocean',
        textAr: [
          'ميمو قال، يعني مش لازم نبقى أغنيا أوي عشان نساعد الناس... جنيه واحد كل أسبوع مع صحابنا بيعمل معجزة!',
          'جدو حسام الزاهد ابتسم وقال، أحسنت يا ميمو! نقطة مية على نقطة مية بتعمل نهر خير كبير.',
        ].join('\n'),
        textEn: [
          'Mimo said, So we don’t have to be rich to help others—one little coin a week together works wonders!',
          'Grandpa Hussam Al-Zahid smiled and said, Well said, Mimo! Drop by drop creates a river of goodness.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلام الشاطرين وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'نانا قالت، هنجهز حصّالة جديدة للخير من النهاردة.',
          'ديدو قال، وأنا هحط فيها جزء من مصروفي كل جمعة.',
          'إيمي قالت، جدو... إنت سامع صوت «مياو» ضعيف بره في ليلة المطرة؟ دي فكرتني بحدوتة القطة البرتقالية الصغيرة!',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة القطة البرتقالية في ليلة العاصفة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, Let’s start a fresh charity bank right today.',
          'Dido said, And I will drop part of my allowance in every Friday.',
          'Emy said, Grandpa... do you hear a soft "meow" outside? That reminds me of the orange kitten on the stormy night!',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the little orange kitten on the stormy night... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لو عملنا «حصّالة خير» في بيتنا، تحب نساعد بيها مين في الشتا أو رمضان الجاي؟',
    grandpaQuestionEn: 'If we start a family charity coin bank, who would you love to help next winter or Ramadan?',
    heartSparkAr: 'القليل اللي بنحوّشه بحب للخير بيدفي قلوب كتير وبيبارك في رزقنا.',
    heartSparkEn: 'Small coins saved with love warm many hearts and fill our lives with blessing.',
    nextStoryId: 'tale-22-stray-kitten-rain',
    nextStoryLabelAr: 'الحدوتة الجاية: القطة البرتقالية في ليلة العاصفة',
    nextStoryLabelEn: 'Next Tale: The Little Orange Kitten in the Storm',
    keywords: ['الحصالة', 'الزكاة', 'الصدقة', 'الإنفاق', 'جدو حسام', 'coin bank', 'zakah'],
  },

  // =========================================================================
  // 22. القطة البرتقالية في ليلة العاصفة
  // =========================================================================
  {
    id: 'tale-22-stray-kitten-rain',
    order: 22,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'الرحمة بالضعفاء',
    valueBadgeEn: 'Mercy to the Vulnerable',
    title: {
      ar: 'حدوتة القطة البرتقالية في ليلة العاصفة',
      en: 'The Little Orange Kitten on the Stormy Night',
      es: 'El gatito naranja en la noche de tormenta',
      fr: 'Le petit chaton roux dans la tempête',
      nl: 'Het oranje katje in de stormnacht',
      de: 'Das kleine orange Kätzchen im Sturm',
      tr: 'Fırtınalı Gecede Turuncu Kedi Yavrusu',
      id: 'Anak Kucing Oranye di Malam Badai',
      it: 'Il gattino arancione nella notte di tempesta',
    },
    teaserAr:
      'رعد ومطر جامد بالليل، وقطة برتقالية صغننة بترتعش تحت السلم... إزاي رحمة إيمي وميرا أنقذتها وجابت بركة للبيت كله؟',
    teaserEn:
      'Thunder and rain pour outside while a tiny orange kitten shivers under the porch steps—how Emy and Mira’s mercy saved her!',
    chapters: [
      {
        chapterTitleAr: 'صوت «مياو» تحت المطر',
        chapterTitleEn: 'A Tiny Meow in the Rain',
        textAr: [
          'إيمي قالت، يلا يا جدو احكيلنا حدوتة القطة البرتقالية في ليلة العاصفة!',
          'جدو حسام الزاهد قال، في ليلة شتا كانت المطرة بتنزل جامد والبرق بينور السما، إيمي وميرا سمعوا صوت رقيق أوي عند باب البلكونة: «مياو... مياو».',
          'ميرا قالت، بصّينا من الشباك فلقينا قطة برتقالية صغننة قد كف الإيد ومبلولة خالص وبترتعش من السقعة!',
          'لولو قالت، يا حرام! كانت مستخبية تحت السلم وخايفة من صوت الرعد!',
        ].join('\n'),
        textEn: [
          'Emy said, Come on Grandpa, tell us the story of the little orange kitten in the storm!',
          'Grandpa Hussam Al-Zahid said, One stormy winter night with pouring rain and flashing lightning, Emy and Mira heard a tiny voice by the balcony door: "Meow... meow."',
          'Mira said, We peeked outside and saw a palm-sized orange kitten soaking wet and shivering in the cold!',
          'Lolo said, Oh poor baby! Hiding under the steps scared of the thunder!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'فوطة دافية وكرتونة مريحة',
        chapterTitleEn: 'A Warm Towel and a Cozy Box',
        textAr: [
          'جدو حسام الزاهد قال، نزلنا سوا بالشمسية وأخدنا القطة بالراحة للبيت... إيمي جابت فوطة ناشفة دافية ونشفتها بلطف، وميرا جهزت لها كرتونة فيها قماشة صوف وشوية لبن دافي ومية.',
          'ديدو قال، وبعدين بطلت ترتعش يا جدو؟',
          'جدو حسام الزاهد قال، أول ما شربت ودفيت قعدت تعمل صوت «خرررر» هادي ونامت مرتاحة زي الملاك الصغير!',
          'نانا قالت، صوت الخرخرة ده يعني إنها مبسوطة ومطمنة وبتشكركم!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, We stepped down with an umbrella and gently brought her inside—Emy dried her softly with a warm towel, and Mira prepared a cozy cardboard box lined with wool plus a saucer of warm milk and water.',
          'Dido said, Did she stop shivering, Grandpa?',
          'Grandpa Hussam Al-Zahid said, The moment she warmed up, she began purring softly and curled right up to sleep like a tiny angel!',
          'Nana said, Purring means she feels safe and thankful!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'حديث الرحمة الجميل',
        chapterTitleEn: 'The Beautiful Hadith of Mercy',
        textAr: [
          'جدو حسام الزاهد قال، عارفين إن سيدنا النبي ﷺ حكى لنا إن في كل كبد رطبة أجر... يعني أي كائن حي بنطعمه أو نسقيه أو نحميه من البرد، ربنا بيكتب لنا بيه حسنات كبيرة أوي!',
          'ميمو قال، وكمان الصحابي الجليل أبو هريرة رضي الله عنه كان بيحب القطط ويرحمها أوي!',
          'جدو حسام الزاهد قال، شاطر يا ميمو! وتاني يوم لما الشمس طلعت، لقينا ماما القطة بتدور عليها في الجنينة، فرجّعناها ليها وهي فرحانة وبتلعب!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Prophet Muhammad ﷺ taught us that kindness to every living creature brings great reward with Allah—every time we feed, water, or shelter a little animal!',
          'Mimo said, And the noble Companion Abu Hurairah loved caring for kittens too!',
          'Grandpa Hussam Al-Zahid said, Clever Mimo! The next sunny morning, we spotted her mother searching the garden and reunited them happily!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الرحمة في قلوبنا كل يوم',
        chapterTitleEn: 'Mercy in Our Hearts Every Day',
        textAr: [
          'ميرا قالت، من يومها بقينا نسيب طبق مية نضيفة للقطط والعصافير قدام البيت كل يوم.',
          'إيمي قالت، وأنا عمري ما هخوّف قطة ولا أرمي عليها طوبة أبداً.',
        ].join('\n'),
        textEn: [
          'Mira said, Ever since that night, we leave a clean bowl of water outside for cats and birds every day.',
          'Emy said, And I will never scare a kitten or throw anything at an animal.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'لولو قالت، اللي بيرحم الضعيف ربنا بيرحمه في الدنيا والآخرة.',
          'ديدو قال، الحيوانات مخلوقات ربنا ولازم نعاملها برفق وحنان.',
          'نانا قالت، جدو... فاكر يوم ما المقلمة الخضرا ضاعت في فصل رابعة «ب» وكلنا افتكرنا حد أخدها وطلع سوء ظن؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى قضية المقلمة الخضرا الضائعة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Lolo said, Whoever shows mercy to the weak receives Allah’s mercy.',
          'Dido said, Animals are Allah’s creatures and deserve gentleness.',
          'Nana said, Grandpa... remember when the green pencil case went missing in Class 4B and everyone jumped to the wrong conclusion?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the case of the missing green pencil case... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إزاي نقدر نكون رحماء بالقطط والطيور حوالينا في البرد وفي الصيف؟',
    grandpaQuestionEn: 'How can we show gentle mercy to stray cats and birds during cold winters and hot summers?',
    heartSparkAr: 'الرحمة بالكائنات الضعيفة مفتاح لرحمة الله ومحبته.',
    heartSparkEn: 'Mercy toward the gentle and vulnerable opens the doors of Allah’s mercy.',
    nextStoryId: 'tale-23-missing-pencil-case',
    nextStoryLabelAr: 'الحدوتة الجاية: قضية المقلمة الخضرا الضائعة',
    nextStoryLabelEn: 'Next Tale: The Case of the Missing Green Pencil Case',
    keywords: ['القطة', 'الرحمة', 'إيمي', 'ميرا', 'جدو حسام', 'kitten', 'mercy'],
  },

  // =========================================================================
  // 23. قضية المقلمة الخضراء الضائعة في فصل الرابع «ب»
  // =========================================================================
  {
    id: 'tale-23-missing-pencil-case',
    order: 23,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'حسن الظن وعدم التسرّع',
    valueBadgeEn: 'Thinking Well of Others',
    title: {
      ar: 'حدوتة قضية المقلمة الخضرا الضائعة',
      en: 'The Case of the Missing Green Pencil Case',
      es: 'El caso del estuche verde perdido',
      fr: 'L’affaire de la trousse verte disparue',
      nl: 'De zaak van de verdwenen groene etui',
      de: 'Der Fall des verschwundenen grünen Mäppchens',
      tr: 'Kayıp Yeşil Kalem Kutusu Vakası',
      id: 'Kasus Kotak Pensil Hijau yang Hilang',
      it: 'Il caso dell’astuccio verde scomparso',
    },
    teaserAr:
      'مقلمة ميمو الجديدة اختفت من الدرج، والكل اتسرع وبص لصاحبهم الجديد... لحد ما ديدو ولولو اكتشفوا الحقيقة اللي كسفت المتسرعين!',
    teaserEn:
      'Mimo’s brand-new green pencil case disappears from his desk and kids rush to blame someone—until Dido and Lolo uncover the truth!',
    chapters: [
      {
        chapterTitleAr: 'المقلمة اختفت!',
        chapterTitleEn: 'The Pencil Case Vanished!',
        textAr: [
          'نانا قالت، احكيلنا يا جدو قضية المقلمة الخضرا الضائعة!',
          'جدو حسام الزاهد قال، يوم التلات بعد الفسحة، ميمو رجع لدرجه في فصل رابعة «ب» يدوّر على مقلمته الخضرا الجديدة... ما لقهاش!',
          'ميمو قال، اتخضيت أوي يا جدو، وواحد من الولاد في الفصل اتسرع وقال: أنا شفت الولد اللي قاعد جنبك واقف عند درجك في الفسحة، أكيد هو اللي خدها!',
          'إيمي قالت، يا نهار أبيض! كده اتهموه من غير ما يتأكدوا؟',
        ].join('\n'),
        textEn: [
          'Nana said, Tell us Grandpa the case of the missing green pencil case!',
          'Grandpa Hussam Al-Zahid said, One Tuesday after recess, Mimo returned to his desk in Class 4B looking for his new green pencil case—and it was gone!',
          'Mimo said, I panicked, Grandpa, and another classmate rushed to say: I saw the boy next to you standing by your desk during recess—he must have taken it!',
          'Emy said, Oh no! Accusing someone without even checking?!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المحققين الصغيرين وحسن الظن',
        chapterTitleEn: 'Little Detectives and Good Assumption',
        textAr: [
          'جدو حسام الزاهد قال، الولد البريء زعل جداً ودموعه قربت تنزل... لكن لولو وديدو وقفوا وقالوا: استنوا! جدو حسام علمنا «ما نحكمش قبل ما نتأكد»، وربنا قالنا نبعد عن سوء الظن!',
          'ديدو قال، بدأنا ندور بهدوء في الفصل كله: تحت التختة، جوه الشنطة، وعند ترابيزة الرسم...',
          'لولو قالت، وفجأة بصّيت في سلة الألعاب اللي ورا الباب ولقيت المقلمة الخضرا واقعة هناك!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The innocent boy felt heartbroken and nearly cried—until Lolo and Dido spoke up: Wait! Grandpa Hussam taught us never to judge before checking, and Allah warns us against bad suspicion!',
          'Dido said, We searched calmly all around the classroom—under the desks, inside bags, near the art table...',
          'Lolo said, And suddenly I checked the craft bin behind the door and found the green pencil case right inside!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'السر الحقيقي والاعتذار الشجاع',
        chapterTitleEn: 'The Real Answer and Brave Apology',
        textAr: [
          'جدو حسام الزاهد قال، طلع ميمو نسيها وهو بيجيب المقص قبل الفسحة، وصاحبه اللي وقف جنب الدرج كان بس بيعدل كراسة ميمو اللي كانت هتقع!',
          'ميرا قالت، يا عيني! كان بيساعده وهم ظلموه بسوء الظن!',
          'ميمو قال، على طول رحت اعتذرت لصاحبي قدام الفصل كله وقلتله: آسف إني سمحت لحد يظن فيك وحش، وحضنته وبقينا أعز صحاب!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, It turned out Mimo had left it there while grabbing scissors, and his deskmate standing nearby had only been saving Mimo’s notebook from falling!',
          'Mira said, Oh my! He was actually helping him while people assumed the worst!',
          'Mimo said, I immediately apologized to him in front of the class, hugged him, and we became best friends!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'درس التثبّت وحسن الظن',
        chapterTitleEn: 'Verifying Before Judging',
        textAr: [
          'جدو حسام الزاهد قال، سوء الظن بيجرح قلوب الأبرياء زي السهم... لكن حسن الظن والتأكد قبل الكلام بيحمي صداقتنا ويخلينا حكماء.',
          'نانا قالت، زي درس الهدهد وسيدنا سليمان بالظبط: نتأكد الأول قبل ما نحكم!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Jumping to bad suspicions hurts innocent hearts—while thinking well of others and checking first keeps friendships safe.',
          'Nana said, Just like Prophet Sulaiman and the Hoopoe: always verify before judging!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ميمو قال، عمري ما هتهم حد من غير دليل أبداً.',
          'لولو قالت، وأنا هدوّر بهدوء وألتمس لصحابي ألف عذر.',
          'ديدو قال، جدو... إيه الطيارة الورق الملونة اللي لازقينها بالسولوتيب دي؟ دي اللي اتقطعت يوم مهرجان الرياح؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة الطيارة الورق المقطوعة ومهرجان الرياح، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mimo said, I will never accuse anyone without knowing the truth.',
          'Lolo said, And I will look calmly and always think well of my friends.',
          'Dido said, Grandpa... what is that colorful paper kite patched with tape? Is it the one torn at the Wind Festival?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the torn kite at the Wind Festival... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لو حاجة ضاعت منك، ليه مهم تدور بهدوء الأول وما تتهمش أي صاحب؟',
    grandpaQuestionEn: 'When something goes missing, why is it important to search calmly first instead of blaming a friend?',
    heartSparkAr: 'حسن الظن والتثبّت قبل الكلام بيحموا قلوب صحابنا ويخلونا حكماء وعادلين.',
    heartSparkEn: 'Thinking well of others and checking before speaking protects innocent hearts.',
    nextStoryId: 'tale-24-broken-kite-forgiveness',
    nextStoryLabelAr: 'الحدوتة الجاية: الطيارة الورقية الممزّقة ومهرجان الرياح',
    nextStoryLabelEn: 'Next Tale: The Torn Kite and the Wind Festival',
    keywords: ['حسن الظن', 'المقلمة', 'ميمو', 'التثبت', 'جدو حسام', 'pencil case', 'fairness'],
  },

  // =========================================================================
  // 24. الطائرة الورقية الممزّقة ومهرجان الرياح
  // =========================================================================
  {
    id: 'tale-24-broken-kite-forgiveness',
    order: 24,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'العفو والتسامح',
    valueBadgeEn: 'Forgiveness & Grace',
    title: {
      ar: 'حدوتة الطيارة الورق المقطوعة ومهرجان الرياح',
      en: 'The Torn Paper Kite at the Wind Festival',
      es: 'La cometa rota en el festival del viento',
      fr: 'Le cerf-volant déchiré à la fête du vent',
      nl: 'De gescheurde vlieger op het windfestival',
      de: 'Der zerrissene Drachen beim Windfest',
      tr: 'Rüzgar Festivalinde Yırtılan Uçurtma',
      id: 'Layang-layang Robek di Festival Angin',
      it: 'L’aquilone strappato alla festa del vento',
    },
    teaserAr:
      'قبل بداية مهرجان الطيارات الورق بدقايق، طيارة ديدو اتقطعت بسبب خيط صاحبهم... يا ترى هيزعل ويخاصمه ولا هيسامحه ويطيروا سوا أعلى من الكل؟',
    teaserEn:
      'Minutes before the Kite Festival begins, Dido’s kite gets torn by a friend’s tangled string—will he stay mad or forgive and soar higher together?',
    chapters: [
      {
        chapterTitleAr: 'طيارة النجمة الذهبية',
        chapterTitleEn: 'The Golden Star Kite',
        textAr: [
          'ديدو قال، احكيلنا يا جدو يوم مهرجان الطيارات الورق!',
          'جدو حسام الزاهد قال، ديدو وميمو قعدوا أسبوع كامل يصمموا طيارة ورقية على شكل نجمة دهبية بديل طويل ملوّن لمهرجان الرياح في النادي.',
          'لولو قالت، كانت أحلى طيارة في الساحة كلها يا جدو!',
          'جدو حسام الزاهد قال، وقبل صفارة البداية بخمس دقايق، ولد تاني اسمه طارق كان بيجري فخيط طيارته اتشابك في طيارة ديدو: «تراااك!» الطيارة اتقطعت نصين!',
        ].join('\n'),
        textEn: [
          'Dido said, Tell us Grandpa about the Wind Festival kite day!',
          'Grandpa Hussam Al-Zahid said, Dido and Mimo spent a whole week crafting a golden star kite with a long rainbow tail for the club’s Wind Festival.',
          'Lolo said, It was the prettiest kite on the whole field, Grandpa!',
          'Grandpa Hussam Al-Zahid said, Five minutes before the starting whistle, another boy named Tariq ran past and his string tangled with Dido’s—RIP! The kite tore right in half!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'دمعة طارق وقرار العفو',
        chapterTitleEn: 'Tariq’s Apology and Forgiveness',
        textAr: [
          'ميرا قالت، يا خبر! ديدو أكيد كان هيعيط من الزعل!',
          'جدو حسام الزاهد قال، فعلاً ديدو عيونه دمعت، بس بص لطارق لقاه واقف مكسوف أوي وبيقوله بصوت حزين: أنا آسف جداً يا ديدو والله ما كانش قصدي، خد طيارتي أنا العب بيها بدالي!',
          'نانا قالت، طارق طلع مؤدب واعتذر بصدق!',
          'ديدو قال، وقتها افتكرت كلامك يا جدو إن «العفو عند المقدرة» من صفات الأقوياء، فمسحت دمعتي وقلتله: مسامحك يا طارق، يلا نصلحها سوا بالسولوتيب قبل الصفارة!',
        ].join('\n'),
        textEn: [
          'Mira said, Oh no! Dido must have been ready to cry!',
          'Grandpa Hussam Al-Zahid said, Dido’s eyes did mist up, yet he looked at Tariq standing ashamed saying: I am so sorry Dido, I truly didn’t mean to—please take my kite instead!',
          'Nana said, Tariq was so polite and sincerely sorry!',
          'Dido said, Right then I remembered your words, Grandpa, that forgiving when you have every right to be upset is true strength—so I wiped my eyes and said: I forgive you Tariq, let’s tape it together before the whistle!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الطيارة المرقّعة طارت أعلى من الكل!',
        chapterTitleEn: 'The Patched Kite Soared Highest!',
        textAr: [
          'جدو حسام الزاهد قال، ديدو وطارق والأطفال كلهم لزقوا الطيارة بشريط ملون، ولما الصفارة ضربت طارت في السما أعلى من كل الطيارات وهي بتلمع زي النجمة!',
          'إيمي قالت، الله! عشان طارت بالمحبة والتسامح مش بالزعل!',
          'جدو حسام الزاهد قال، واللجنة أدت ديدو وطارق جائزة «أجمل روح رياضية وتسامح» في المهرجان كله!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Dido, Tariq, and all the kids patched the kite with bright tape, and when the whistle blew, it soared higher than every other kite like a sparkling star!',
          'Emy said, Yay! Because it flew on love and forgiveness instead of anger!',
          'Grandpa Hussam Al-Zahid said, And the judges awarded Dido and Tariq the festival’s "Best Sportsmanship & Forgiveness" prize!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'العفو بيكسبك صاحب جديد',
        chapterTitleEn: 'Forgiving Wins a New Friend',
        textAr: [
          'جدو حسام الزاهد قال، لو ديدو كان اتخانق كان هيخسر الطيارة وهيخسر طارق... لكن لما سامحه كسب طيارته وكسب صاحب جديد ورضا ربنا!',
          'ميمو قال، وربنا قال في القرآن: «وليعفوا وليصفحوا ألا تحبون أن يغفر الله لكم»!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, If Dido had fought, he would have lost both the kite and Tariq—by forgiving, he saved his kite, won a new friend, and pleased Allah!',
          'Mimo said, And Allah says in the Quran: Forgive and pardon—would you not love for Allah to forgive you?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، التسامح بيخلي القلب يطير عالي زي الطيارة الورق.',
          'لولو قالت، لما صاحبي يعتذر بصدق هسامحه وأبتسم له.',
          'ميرا قالت، جدو... إنت ليه قولت على ميمو إمبارح إنه «حارس قطرة المية» في الجنينة؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى مغامرة حارس قطرة الماء في جنينة جدو، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, Forgiveness lets your heart soar high like a kite.',
          'Lolo said, When a friend says sorry sincerely, I will forgive them with a smile.',
          'Mira said, Grandpa... why did you call Mimo the "Water Drop Guardian" in the garden yesterday?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the Little Water Drop Guardian in Grandpa’s garden... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'هل في حد زعلك بالغلط واعتذر وتحب تسامحه النهاردة عشان ربنا يسامحنا كلنا؟',
    grandpaQuestionEn: 'Is there someone who upset you by accident that you can forgive today so your heart feels free?',
    heartSparkAr: 'العفو والتسامح قوة كبيرة بتحوّل الزعل لصداقة حلوة وبتفرح قلبنا.',
    heartSparkEn: 'Forgiveness is a superpower that turns hurt into lasting friendship.',
    nextStoryId: 'tale-25-little-water-guardian',
    nextStoryLabelAr: 'الحدوتة الجاية: مغامرة حارس قطرة الماء',
    nextStoryLabelEn: 'Next Tale: The Little Water Drop Guardian',
    keywords: ['التسامح', 'العفو', 'الطيارة', 'ديدو', 'جدو حسام', 'kite', 'forgiveness'],
  },

  // =========================================================================
  // 25. مغامرة «حارس قطرة الماء» في حديقة الجدّ
  // =========================================================================
  {
    id: 'tale-25-little-water-guardian',
    order: 25,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'honeybee_garden',
    valueBadgeAr: 'شكر النعمة وعدم الإسراف',
    valueBadgeEn: 'Saving Every Drop',
    title: {
      ar: 'حدوتة حارس قطرة المية في جنينة جدو',
      en: 'The Little Water Drop Guardian',
      es: 'El guardián de la gota de agua',
      fr: 'Le petit gardien de la goutte d’eau',
      nl: 'De beschermer van de waterdruppel',
      de: 'Der kleine Beschützer des Wassertropfens',
      tr: 'Su Damlası Koruyucusu Macerası',
      id: 'Penjaga Tetesan Air di Kebun Kakek',
      it: 'Il piccolo custode della goccia d’acqua',
    },
    teaserAr:
      'حنفية بتنقط «تِك... تِك» وخرطوم مية مفتوح على الفاضي... إزاي ميمو والست أصحاب أنقذوا عشرات اللترات وبقوا حراس نعمة المية؟',
    teaserEn:
      'A dripping tap goes "drip... drip" while a hose runs wasted—how Mimo and the six friends become heroes guarding every drop of water!',
    chapters: [
      {
        chapterTitleAr: 'صوت «تِك... تِك» في الجنينة',
        chapterTitleEn: 'The "Drip... Drip" in the Garden',
        textAr: [
          'ميرا قالت، احكيلنا بقى يا جدو ليه سميت ميمو «حارس قطرة المية»؟',
          'جدو حسام الزاهد قال، يومها كنا بنسقي الزرع في الجنينة ونتوضى، وميمو سمع صوت حنفية بتسرب مية بالراحة: «تِك... تِك... تِك».',
          'ميمو قال، في الأول قلت دي مجرد نقطة صغيرة يا جدو، لكن لما حطيت تحتها جردل فاضي ورجعت بعد ساعة لقيته اتملى لحد نصه!',
          'لولو قالت، يا خبر! نقطة صغيرة على نقطة صغيرة بتضيع جردل كامل مية صافية!',
        ].join('\n'),
        textEn: [
          'Mira said, Tell us Grandpa why you called Mimo the "Water Drop Guardian"!',
          'Grandpa Hussam Al-Zahid said, That afternoon while we were watering the garden, Mimo heard a garden tap leaking softly: "Drip... drip... drip."',
          'Mimo said, At first I thought it was just a tiny drop, Grandpa, so I put an empty bucket underneath—an hour later it was half full!',
          'Lolo said, Whoa! Tiny drops wasted a whole bucket of clean water!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'تعليم النبي ﷺ عند النهر الجاري',
        chapterTitleEn: 'The Prophet’s Lesson by a Flowing River',
        textAr: [
          'جدو حسام الزاهد قال، ساعتها حكيت لميمو إن سيدنا النبي ﷺ قال لنا ما نسرفش في المية حتى لو بنتوضى على نهر بيجري!',
          'ديدو قال، حتى على نهر كامل يا جدو؟!',
          'جدو حسام الزاهد قال، أيوه يا ديدو! لأن المية نعمة عظيمة ربنا جعل منها كل شيء حي، والمؤمن بيشكر النعمة بإنه يحافظ عليها وما يضيعهاش.',
          'نانا قالت، وميمو عمل إيه بالمية اللي اتجمعت في الجردل؟',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Right then I reminded Mimo that Prophet Muhammad ﷺ taught us never to waste water—even while making wudu beside a flowing river!',
          'Dido said, Even beside a whole river, Grandpa?!',
          'Grandpa Hussam Al-Zahid said, Yes, Dido! Water is a priceless gift of life from Allah, and thanking Him means protecting every drop.',
          'Nana said, What did Mimo do with the water in the bucket?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'خطة حراس قطرة المية',
        chapterTitleEn: 'The Water Guardians’ Plan',
        textAr: [
          'ميمو قال، سقينا بيها الورد والعصافير عشان ولا نقطة تروح على الأرض، وجبنا المفتاح وصلّحنا جلدة الحنفية مع جدو!',
          'إيمي قالت، واتفقنا كلنا نقفل الحنفية وإحنا بنغسل سنانا بالفرشاة ونفتحها بس لما نشطف بقنا!',
          'جدو حسام الزاهد قال، وأنا اديتكم كلكم شارة «حراس قطرة الماء» عشان حافظتوا على نعمة ربنا.',
        ].join('\n'),
        textEn: [
          'Mimo said, We watered the roses and filled the birdbath so not a drop went to waste, then fixed the tap washer with Grandpa!',
          'Emy said, And we all agreed to turn off the tap while brushing our teeth and only turn it on to rinse!',
          'Grandpa Hussam Al-Zahid said, And I awarded all six of you the "Water Drop Guardian" badge!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'شكر النعم في كل حاجة',
        chapterTitleEn: 'Thanking Allah for Every Blessing',
        textAr: [
          'جدو حسام الزاهد قال، وكمان النور لما نخرج من الأوضة نطفيه، والأكل ناخد على قدنا بس عشان ما نرميش نعمة ربنا أبداً.',
          'لولو قالت، كده نبقى بنشكر ربنا بلساننا وبأفعالنا كمان!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Same with turning off lights when leaving a room and taking only the food we can finish.',
          'Lolo said, That way we thank Allah with our actions as well as our words!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ميمو قال، هقفل الحنفية كويس بعد كل وضوء وغسيل إيد.',
          'ديدو قال، وهطفي نور الأوضة لما أخرج منها.',
          'نانا قالت، جدو... إنت عارف إيه أكتر موقف شجاع شوفته الأسبوع ده؟ لما لولو وقفت تدافع عن بنت صغيرة كانوا بيضحكوا عليها في الملعب!',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة البطل اللي وقف السخرية في ساحة اللعب، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mimo said, I will close the tap firmly after every wudu and handwash.',
          'Dido said, And I will switch off lights whenever I leave a room.',
          'Nana said, Grandpa... know the bravest moment I saw all week? When Lolo stood up for a younger girl being teased on the playground!',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the brave hero who stopped teasing on the playground... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الـ ٣ حاجات اللي تقدر توفر فيهم المية أو الكهربا في بيتك النهاردة؟',
    grandpaQuestionEn: 'What three simple ways can you save water or electricity at home today?',
    heartSparkAr: 'عدم الإسراف هو شكر حقيقي لنعم الله، وكل قطرة مية بنحافظ عليها فيها أجر كبير.',
    heartSparkEn: 'Avoiding waste is true gratitude—every drop of water we save matters.',
    nextStoryId: 'tale-26-brave-speaker-truth',
    nextStoryLabelAr: 'الحدوتة الجاية: البطل الذي أوقف السخرية في الملعب',
    nextStoryLabelEn: 'Next Tale: The Brave Hero Who Stopped Teasing',
    keywords: ['الماء', 'الإسراف', 'حارس قطرة الماء', 'ميمو', 'جدو حسام', 'water', 'conservation'],
  },

  // =========================================================================
  // 26. الطفل الشجاع الذي أوقف السخرية في ساحة اللعب
  // =========================================================================
  {
    id: 'tale-26-brave-speaker-truth',
    order: 26,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'الشجاعة والدفاع عن الضعيف',
    valueBadgeEn: 'Standing Up Against Bullying',
    title: {
      ar: 'حدوتة البطل اللي أوقف السخرية في الملعب',
      en: 'The Brave Hero Who Stopped Playground Teasing',
      es: 'El héroe valiente que detuvo las burlas',
      fr: 'Le héros courageux qui stoppa les moqueries',
      nl: 'De dappere held die het plagen stopte',
      de: 'Der mutige Held gegen das Auslachen',
      tr: 'Oyun Alanında Alayı Durduran Cesur Kahraman',
      id: 'Anak Pemberani yang Menghentikan Ejekan',
      it: 'Il piccolo eroe che fermò le prese in giro',
    },
    teaserAr:
      'شوية ولاد كانوا بيتريقوا على بنت صغيرة لابسة نضارة جديدة في الملعب... بكلمة واحدة هادية وشجاعة من لولو الموقف كله اتقلب محبة!',
    teaserEn:
      'A few kids teased a young girl wearing new glasses on the playground—one calm, brave sentence from Lolo turned teasing into friendship!',
    chapters: [
      {
        chapterTitleAr: 'النضارة الجديدة والضحكة الوحشة',
        chapterTitleEn: 'New Glasses and Unkind Laughter',
        textAr: [
          'نانا قالت، احكيلنا يا جدو موقف لولو الشجاع في الملعب!',
          'جدو حسام الزاهد قال، يوم الأربعاء في ساحة اللعب، كانت فيه بنت صغيرة مؤدبة اسمها سلمى لابسة نضارة طبية جديدة لأول مرة، وقاعدة مكسوفة شوية... فجه شوية ولاد بدأوا يتريقوا عليها ويقولوا لها ألقاب وحشة!',
          'إيمي قالت، يا عيني عليها! التريقة دي وحشة أوي وبتوجع القلب!',
          'جدو حسام الزاهد قال، سلمى خبت وشها وكانت هتسيب اللعب وتمشي تعيط... وهنا مين اللي اتحرك بشجاعة؟',
        ].join('\n'),
        textEn: [
          'Nana said, Tell us Grandpa about Lolo’s brave moment on the playground!',
          'Grandpa Hussam Al-Zahid said, One Wednesday at the playground, a sweet younger girl named Salma wore new eyeglasses for the first time—and a few kids started calling her unkind nicknames!',
          'Emy said, Oh poor Salma! Teasing hurts hearts so much!',
          'Grandpa Hussam Al-Zahid said, Salma hid her face ready to leave in tears—and who stepped right in?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلمة الحق الهادية',
        chapterTitleEn: 'A Calm, Brave Word of Truth',
        textAr: [
          'لولو قالت، رحت وقفت جنب سلمى ومسكت إيدها وقلت للولاد بهدوء وبثقة من غير ما أتخانق: عيب كده يا جماعة، السخرية حرام وربنا نهانا عنها، والنضارة دي مخلياها زي العلماء الشاطرين!',
          'ديدو قال، برافو عليكي يا لولو! الولاد عملوا إيه لما سمعوا كلامك؟',
          'جدو حسام الزاهد قال، أول ما شافوا لولو واقفة بثبات وما بتضحكش على التريقة، اتكسفوا من نفسهم وسكتوا، وواحد فيهم اعتذر لسلمى وقال: عندك حق، إحنا آسفين يا سلمى تعالي العبي معانا!',
          'ميرا قالت، كلمة واحدة شجاعة أنقذت قلب سلمى وغيرت الملعب كله!',
        ].join('\n'),
        textEn: [
          'Lolo said, I walked right up, held Salma’s hand, and told the kids calmly without shouting: That isn’t kind—mocking others is forbidden by Allah, and those glasses make her look like a brilliant scientist!',
          'Dido said, Way to go, Lolo! What did the kids do?',
          'Grandpa Hussam Al-Zahid said, Seeing Lolo stand steady instead of laughing along, they felt embarrassed, quieted down, and one apologized: You’re right, sorry Salma—come play with us!',
          'Mira said, One brave sentence rescued Salma’s heart and changed the whole playground!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'آية جميلة نحفظها في قلبنا',
        chapterTitleEn: 'A Quranic Rule for Our Hearts',
        textAr: [
          'جدو حسام الزاهد قال، ربنا قال في سورة الحجرات: «لا يسخر قوم من قوم عسى أن يكونوا خيراً منهم»... يعني السخرية والتنمر مش من أخلاق المسلم أبداً!',
          'ميمو قال، والساكت على التريقة غلطان، إنما الشجاع بيقف جنب الضعيف ويطيّب خاطره.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, In Surah Al-Hujurat, Allah tells us never to mock one another or call each other hurtful nicknames—bullying is never part of a believer’s character!',
          'Mimo said, And a true hero stands beside whoever feels left out and cheers them up.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'صداقة جديدة في الملعب',
        chapterTitleEn: 'A Brand-New Friendship',
        textAr: [
          'لولو قالت، ومن يومها سلمى بقت بتلعب معانا كل يوم ومبسوطة بنضارتها أوي!',
          'جدو حسام الزاهد ابتسم وقال، جبر الخواطر عبادة عظيمة أوي يا لولو، ربنا يجبر بخاطرك دايماً.',
        ].join('\n'),
        textEn: [
          'Lolo said, Ever since that day, Salma plays with us every afternoon and feels proud of her glasses!',
          'Grandpa Hussam Al-Zahid smiled and said, Uplifting a hurt heart is a magnificent deed, Lolo.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، عمري ما هتريق على حد، وهدافع عن أي طفل بيتضايق.',
          'إيمي قالت، هقول كلام حلو يجبر بخاطر أصحابي.',
          'ميرا قالت، جدو... فاكر يوم ما عملنا «فريق المهمة السرية» عشان نرتّب البيت كله ونفاجئ ماما قبل ما ترجع؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى مغامرة فريق المهمة السرية لمفاجأة ماما، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, I will never tease anyone, and I will stand up for any kid being picked on.',
          'Emy said, I will always speak kind words that lift up my friends.',
          'Mira said, Grandpa... remember the day we formed the "Secret Mission Team" to tidy the entire house before Mom came home?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the Secret Mission Team’s surprise for Mom... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لو شفت حد بيتريق على زميلك في المدرسة، إيه الكلمة الشجاعة الهادية اللي هتقولها؟',
    grandpaQuestionEn: 'If you see someone teasing a classmate at school, what calm, brave thing will you say?',
    heartSparkAr: 'الشجاعة الحقيقية هي إنك تمنع السخرية وتجبر بخاطر الضعيف بكلمة طيبة.',
    heartSparkEn: 'Real courage means stopping teasing and lifting up anyone who feels hurt.',
    nextStoryId: 'tale-27-grandpas-lost-glasses',
    nextStoryLabelAr: 'الحدوتة الجاية: فريق المهمة السرية لمفاجأة ماما',
    nextStoryLabelEn: 'Next Tale: The Secret Tidy-Up Mission for Mom',
    keywords: ['التنمر', 'السخرية', 'لولو', 'الشجاعة', 'جبر الخواطر', 'جدو حسام', 'bullying', 'courage'],
  },

  // =========================================================================
  // 27. فريق «المهمة السرية» لتنظيف البيت قبل عودة أمي
  // =========================================================================
  {
    id: 'tale-27-grandpas-lost-glasses',
    order: 27,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'برّ الأم ومساعدة الأهل',
    valueBadgeEn: 'Helping Mom with Love',
    title: {
      ar: 'حدوتة فريق المهمة السرية لمفاجأة ماما',
      en: 'The Secret Tidy-Up Mission for Mom',
      es: 'La misión secreta para sorprender a mamá',
      fr: 'La mission secrète pour surprendre Maman',
      nl: 'De geheime opruimmissie voor Mama',
      de: 'Die geheime Aufräum-Mission für Mama',
      tr: 'Anne İçin Gizli Ev Düzenleme Görevi',
      id: 'Misi Rahasia Merapikan Rumah untuk Ibu',
      it: 'La missione segreta per sorprendere la mamma',
    },
    teaserAr:
      'ماما كانت راجعة تعبانة من مشوار طويل، والأطفال الستة ومعاهم جدو حسام عندهم ٣٠ دقيقة بس يحوّلوا البيت لجَنّة مرتبة!',
    teaserEn:
      'Mom is coming home tired from a long errand, and the six kids plus Grandpa Hussam have just 30 minutes to make the whole home sparkle!',
    chapters: [
      {
        chapterTitleAr: 'بدء العدّ التنازلي للمهمة!',
        chapterTitleEn: 'Countdown to Mission Start!',
        textAr: [
          'ميرا قالت، احكيلنا يا جدو يوم «فريق المهمة السرية» لمفاجأة ماما!',
          'جدو حسام الزاهد قال، يوم خميس ماما كانت خارجة تقضي مشاوير كتير وهترجع تعبانة بعد نص ساعة، والبيت كان فيه ألعاب مرمية ومخدات مش مرتبة!',
          'ديدو قال، ساعتها جدو حسام همس لنا وقال: يا أبطال عندنا ٣٠ دقيقة بالظبط نعمل أحلى مفاجأة لماما!',
          'نانا قالت، قسمنا الأدوار زي فريق النحل المنظم بالظبط!',
        ].join('\n'),
        textEn: [
          'Mira said, Tell us Grandpa about the "Secret Mission Team" surprise for Mom!',
          'Grandpa Hussam Al-Zahid said, One Thursday Mom was out running errands and coming back tired in thirty minutes, while toys and pillows were scattered all over the living room!',
          'Dido said, Grandpa whispered to us: Heroes, we have exactly thirty minutes to pull off the sweetest surprise for Mom!',
          'Nana said, We split the jobs just like an organized beehive!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'ستة أبطال بيشتغلوا بحب',
        chapterTitleEn: 'Six Heroes Working with Love',
        textAr: [
          'جدو حسام الزاهد قال، ديدو وميمو لمّوا كل المكعبات والألعاب في صناديقها، ولولو وميرا رتبوا المخدات والكتب على الرفوف، ونانا وإيمي مسحوا الترابيزة وحطوا عليها وردة جميلة وورقة مكتوب عليها «نحبك يا أحلى ماما»!',
          'إيمي قالت، وكنا شغالين وإحنا بنضحك ونقول: يا ترى ماما هتفرح قد إيه؟',
          'جدو حسام الزاهد قال، وفي دقيقة ٢٩ بالظبط، سمعنا صوت مفتاح ماما في الباب! الكل وقف في صف مبتسم!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Dido and Mimo sorted every toy into its bin, Lolo and Mira straightened the cushions and bookshelves, and Nana and Emy wiped the table and placed a flower with a note: "We love you, best Mom!"',
          'Emy said, We laughed the whole time wondering how surprised Mom would be!',
          'Grandpa Hussam Al-Zahid said, At minute twenty-nine, we heard Mom’s key turn in the lock—and everyone lined up beaming!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'أحلى حضن في الدنيا',
        chapterTitleEn: 'The Warmest Hug in the World',
        textAr: [
          'جدو حسام الزاهد قال، ماما فتحت الباب وشافت الصالة بتبرق والوردة على الترابيزة، فضحكت من قلبها ونسيت كل التعب وحضنتكم واحد واحد!',
          'لولو قالت، وقالت لنا إن دي أحلى هدية خدتها في الأسبوع كله!',
          'جدو حسام الزاهد قال، سيدنا النبي ﷺ نفسه كان بيكون في خدمة أهله في البيت، وده من أجمل برّ الوالدين يا ولاد.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Mom walked in, saw the sparkling room and the flower on the table, forgot all her tiredness, and hugged every single one of you!',
          'Lolo said, She told us it was the very best gift she received all week!',
          'Grandpa Hussam Al-Zahid said, Prophet Muhammad ﷺ himself gladly helped his family with household chores—it is one of the loveliest ways to honor our parents.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'فرحة التعاون في البيت',
        chapterTitleEn: 'The Joy of Helping at Home',
        textAr: [
          'ميمو قال، لما كل واحد يشيل حاجته بعد اللعب، البيت بيفضل نضيف وماما ترتاح!',
          'نانا قالت، المساعدة في البيت بتخلي كلنا نحس بالحب والسعادة.',
        ].join('\n'),
        textEn: [
          'Mimo said, When each of us puts our own things away after playing, the house stays tidy and Mom gets to rest!',
          'Nana said, Helping around the house fills the whole home with love.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، كل يوم هرتّب سريري وألعابي من غير ما ماما تطلب مني.',
          'ميرا قالت، برّ ماما وبابا بيبدأ بالحب والمساعدة في البيت.',
          'إيمي قالت، جدو... الليلة السما صافية والنجوم كتير أوي! فاكر التلات أسئلة الكبار اللي سألناهم في رحلة التخييم تحت القمر؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى رحلة التخييم والأسئلة التلاتة تحت القمر الفضي، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, Every day I will tidy my bed and toys without Mom even asking.',
          'Mira said, Honoring Mom and Dad begins with loving help at home.',
          'Emy said, Grandpa... the sky is so clear tonight! Remember the three big questions we asked on our camping trip under the silver moon?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for our camping trip and the three questions under the silver moon... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه «المهمة السرية» الحلوة اللي تقدر تعملها لماما أو بابا النهاردة عشان تفرح قلبهم؟',
    grandpaQuestionEn: 'What sweet "secret mission" can you do for Mom or Dad today to make them smile?',
    heartSparkAr: 'مساعدة ماما في البيت سُنّة نبوية جميلة وأسرع طريق لبرّ الوالدين ودعواتهم.',
    heartSparkEn: 'Helping Mom at home is a beloved Prophetic Sunnah and brings endless warmth and blessings.',
    nextStoryId: 'tale-28-midnight-stars-creator',
    nextStoryLabelAr: 'الحدوتة الجاية: رحلة التخييم والأسئلة التلاتة تحت القمر',
    nextStoryLabelEn: 'Next Tale: Camping and Three Questions Under the Silver Moon',
    keywords: ['مساعدة ماما', 'تنظيف البيت', 'بر الوالدين', 'المهمة السرية', 'جدو حسام', 'mom', 'helping'],
  },

  // =========================================================================
  // 28. رحلة التخييم والأسئلة الثلاثة تحت القمر الفضي
  // =========================================================================
  {
    id: 'tale-28-midnight-stars-creator',
    order: 28,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'desert_stars',
    valueBadgeAr: 'التفكّر في عظمة الله',
    valueBadgeEn: 'Wonder at Allah’s Creation',
    title: {
      ar: 'حدوتة رحلة التخييم والأسئلة التلاتة تحت القمر',
      en: 'Camping and Three Questions Under the Silver Moon',
      es: 'Acampada y tres preguntas bajo la luna',
      fr: 'Camping et trois questions sous la lune d’argent',
      nl: 'Kamperen en drie vragen onder de zilveren maan',
      de: 'Zelten und drei Fragen unter dem Silbermond',
      tr: 'Gümüş Ay Altında Kamp ve Üç Soru',
      id: 'Berkemah dan Tiga Pertanyaan di Bawah Bulan',
      it: 'Campeggio e tre domande sotto la luna d’argento',
    },
    teaserAr:
      'خيمة دافية في الصحرا وسما مرصّعة بملايين النجوم... الأطفال سألوا جدو حسام ٣ أسئلة كبيرة عن الكون وربنا، وكانت الإجابات زي النور!',
    teaserEn:
      'A cozy tent beneath millions of desert stars—the kids ask Grandpa Hussam three big questions about the universe and its Creator!',
    chapters: [
      {
        chapterTitleAr: 'سجادة النجوم الفضية',
        chapterTitleEn: 'A Blanket of Silver Stars',
        textAr: [
          'إيمي قالت، احكيلنا يا جدو ليلة التخييم والأسئلة التلاتة تحت القمر!',
          'جدو حسام الزاهد قال، ليلتها نصبنا الخيمة في الواحة الهادية بعيد عن أنوار المدينة، وفردنا السجادة وبصّينا لفوق... السما كانت مليانة نجوم بتلمع زي الماس!',
          'لولو قالت، سبحان الله! عمري ما شفت نجوم كتير وحلوة كده يا جدو!',
          'ميمو قال، ساعتها أنا وديدو ونانا سألناك ٣ أسئلة كبيرة كانت بتدور في دماغنا.',
        ].join('\n'),
        textEn: [
          'Emy said, Tell us Grandpa about our camping night and the three questions under the moon!',
          'Grandpa Hussam Al-Zahid said, That night we pitched our tent in the quiet oasis far from city lights, spread our blanket, and looked up—the sky sparkled with millions of diamond stars!',
          'Lolo said, SubhanAllah! I had never seen so many bright stars, Grandpa!',
          'Mimo said, Right then Dido, Nana, and I asked you three big questions on our minds.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'السؤال الأول والتاني: مين ماسك السما؟',
        chapterTitleEn: 'Questions One & Two: Who Holds the Sky?',
        textAr: [
          'ديدو قال، أول سؤال سألتهولك: يا جدو مين اللي علّق النجوم دي كلها من غير ما ولا نجمة تقع علينا أو تخبط في التانية؟',
          'جدو حسام الزاهد قال، الله الخالق العظيم يا ديدو! كل كوكب ونجمة ماشيين في طريقهم بنظام دقيق أوي بقدرة ربنا وحكمته.',
          'نانا قالت، وتاني سؤال كان بتاعي: وإزاي ربنا بيسمع دعاء كل الناس في كل بلاد الدنيا في نفس اللحظة؟',
          'جدو حسام الزاهد قال، لأن الله سبحانه هو «السميع العليم»، علمه وقدرته ملهاش حدود، بيسمع همس قلبك الصغير في نفس اللحظة اللي بيسمع فيها كل الخلق!',
        ].join('\n'),
        textEn: [
          'Dido said, My first question was: Grandpa, who hangs all those stars up there so not one ever falls or crashes into another?',
          'Grandpa Hussam Al-Zahid said, Allah, the Almighty Creator, Dido! Every planet and star travels its exact orbit by His wisdom and power.',
          'Nana said, And my second question was: How does Allah hear the prayers of every person on Earth at the exact same moment?',
          'Grandpa Hussam Al-Zahid said, Because Allah is As-Sami’ Al-Alim—the All-Hearing, All-Knowing! His knowledge has no limits; He hears the quietest whisper of your heart alongside all creation!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'السؤال التالت: إزاي نحس بقرب ربنا؟',
        chapterTitleEn: 'Question Three: Feeling Close to Allah',
        textAr: [
          'ميرا قالت، وتالت سؤال سألته أنا وإيمي: طب إزاي نعرف إن ربنا بيحبنا وقريب مننا؟',
          'جدو حسام الزاهد ابتسم وقال، بصّي حواليكي يا ميرا: النفس اللي بتتنفسيه، والهوا العليل، وماما وبابا اللي بيحبوكي، والنجوم اللي بتنور ليلنا... كل دي رسايل حب من ربنا! وكل ما نقول «سبحان الله» وندعي ربنا ونعمل الخير، بنحس بقربه في قلبنا.',
          'إيمي قالت، سبحان الله وبحمده، سبحان الله العظيم!',
        ].join('\n'),
        textEn: [
          'Mira said, And Emy and I asked the third question: How do we feel that Allah loves us and is close to us?',
          'Grandpa Hussam Al-Zahid smiled and said, Look around, Mira: every breath you take, the cool breeze, Mom and Dad’s love, and these glowing stars—all are love letters from Allah! Whenever we say SubhanAllah, pray, and do good, we feel His closeness right in our hearts.',
          'Emy said, SubhanAllahi wa bihamdihi, SubhanAllahil-Azim!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'عبادة التفكّر الجميلة',
        chapterTitleEn: 'The Worship of Wonder',
        textAr: [
          'جدو حسام الزاهد قال، لما نبص للبحر أو الوردة أو القمر ونقول «سبحان الله»، دي عبادة جميلة اسمها «التفكّر» بتكبر الإيمان في قلبنا.',
          'لولو قالت، الكون كله كتاب كبير بيدل على عظمة ربنا الجميل!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Looking at the sea, a flower, or the moon and saying "SubhanAllah" is a beautiful worship called Tafakkur—reflection—that makes our faith bloom.',
          'Lolo said, The whole universe is a giant storybook showing the greatness of Allah!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ميمو قال، كل ما أشوف القمر والنجوم هقول سبحان الله.',
          'نانا قالت، وعمري ما أخاف وأنا عارفة إن ربنا قريب مني وبيسمعني.',
          'ديدو قال، جدو... إحنا خلصنا ليالي الفانوس، جاهز تحكي لنا بقى من «كنوز الحكايات» الحقيقية من زمان الصحابة؟ إيه قصة البنت الأمينة وبائعة اللبن في ليل المدينة؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حكاية الفتاة الأمينة وسيدنا عمر بن الخطاب في ليل المدينة المنوّرة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mimo said, Every time I see the moon and stars I will say SubhanAllah.',
          'Nana said, And I will never feel scared knowing Allah is close and hears me.',
          'Dido said, Grandpa... we finished Lantern Nights! Ready for "Treasures of Heritage" from the days of the Companions? What is the story of the honest milk-seller’s daughter in Madinah?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the honest daughter and Umar ibn al-Khattab on a quiet night in Madinah... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه أكتر حاجة في خلق ربنا (الشمس، البحر، الفراشة، النجوم) بتخليك تقول «سبحان الله»؟',
    grandpaQuestionEn: 'What wonder in Allah’s creation—stars, oceans, butterflies, or clouds—makes you say SubhanAllah?',
    heartSparkAr: 'التفكّر في خلق السماء والنجوم بيملأ القلب إيمان وطمأنينة بحب ربنا وقربه.',
    heartSparkEn: 'Reflecting on the stars and skies fills the heart with wonder and peace in Allah’s nearness.',
    nextStoryId: 'tale-29-milk-seller-daughter',
    nextStoryLabelAr: 'الحدوتة الجاية: الفتاة الأمينة وبائعة اللبن في المدينة',
    nextStoryLabelEn: 'Next Tale: The Honest Milk-Seller’s Daughter in Madinah',
    keywords: ['التخييم', 'النجوم', 'التفكر', 'القمر', 'جدو حسام', 'stars', 'reflection'],
  },
];
