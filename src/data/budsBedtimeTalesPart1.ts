import type { BedtimeTaleItem } from './budsBedtimeTalesData';

/**
 * Shelf 1 (Orders 4..13): حكايات بيت الشجرة مع جدو حسام الزاهد والأطفال الستة
 * (نانا، ديدو، ميمو، ميرا، لولو، إيمي)
 * كل حدوتة مكتوبة بأسلوب جدو حسام الدافئ الحواري الممتع وتنتهي بتشويق للحدوتة التي تليها مباشرة.
 */
export const BEDTIME_TALES_PART1_TREEHOUSE: BedtimeTaleItem[] = [
  // =========================================================================
  // 4. سرّ الفانوس الزجاجي المكسور في بيت الشجرة
  // =========================================================================
  {
    id: 'tale-01-broken-lantern',
    order: 4,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'شجاعة الصدق',
    valueBadgeEn: 'Courage of Truth',
    title: {
      ar: 'حدوتة الفانوس المكسور في بيت الشجرة',
      en: 'The Cracked Lantern in the Treehouse',
      es: 'La linterna rota de la casa del árbol',
      fr: 'La lanterne fissurée de la cabane',
      nl: 'De gebarsten lantaarn in de boomhut',
      de: 'Die zerbrochene Laterne im Baumhaus',
      tr: 'Ağaç Evdeki Kırık Fener Hikayesi',
      id: 'Kisah Lentera Retak di Rumah Pohon',
      it: 'La lanterna rotta nella casa sull’albero',
    },
    teaserAr:
      'كورة طايشة في جنينة جدو حسام، وفانوس قديم غالي عليه من ٣٠ سنة انكسر فجأة... يا ترى ديدو هيختار يقول الحقيقة ولا يدور على عذر؟',
    teaserEn:
      'A stray football in Grandpa Hussam’s garden breaks his treasured thirty-year-old lantern—will Dido choose brave honesty or hide behind an easy excuse?',
    chapters: [
      {
        chapterTitleAr: 'فانوس شجرة التوت الغالي',
        chapterTitleEn: 'The Treasured Mulberry Tree Lantern',
        textAr: [
          'ديدو قال، الله يا جدو الفانوس الأخضر اللي متعلق على شجرة التوت ده بيلمع أوي النهاردة!',
          'جدو حسام الزاهد قال، ده أغلى فانوس عندي يا ديدو، كان منوّر لي وأنا بذاكر وأنا قدكم بالظبط.',
          'لولو قالت، وإحنا كل خميس بنمسحه معاك بالراحة عشان ما يتخدشش.',
          'جدو حسام الزاهد قال، النهاردة هحكيلكم حدوتة حصلت تحت شجرة التوت دي بالظبط يوم جمعة والشمس كانت طالعة وجميلة.',
          'ميمو قال، احكيلنا يا جدو حصل إيه؟',
          'إيمي قالت، إحنا كلنا قاعدين وسامعينك يا جدو.',
        ].join('\n'),
        textEn: [
          'Dido said, Wow Grandpa, that green lantern hanging on the mulberry tree is sparkling today!',
          'Grandpa Hussam Al-Zahid said, That is my most precious lantern, Dido—it lit my study nights when I was just your age.',
          'Lolo said, And every Thursday we wipe it gently with you so it never gets scratched.',
          'Grandpa Hussam Al-Zahid said, Today I will tell you a tale that happened right beneath this very mulberry tree on a bright sunny Friday.',
          'Mimo said, Tell us Grandpa, what happened?',
          'Emy said, We are all sitting and listening closely, Grandpa.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الشوطة الطايشة وصوت الزجاج',
        chapterTitleEn: 'The Wild Kick and the Crash',
        textAr: [
          'جدو حسام الزاهد قال، كان فيه ولد شطور بيحب الكورة أوي زيك كده يا ديدو، وجاب كورته الجديدة تحت الشجرة بالظبط.',
          'نانا قالت، بس المكان ده ضيق وقريب من الفوانيس يا جدو!',
          'جدو حسام الزاهد قال، بالظبط يا نانا! أخته قالتله العب عند السور اللي ورا، بس هو ضحك وقالها ما تخافيش هشوطها واطية أوي.',
          'ميرا قالت، يا رب استر... أنا حاسة إن الكورة هتطلع لفوق!',
          'جدو حسام الزاهد قال، شاط الكورة جامد، خبطت في طوبة صغيرة وطارت زي الصاروخ... «تررررن!» الزجاج الأخضر نزل متكسّر على النجيلة.',
          'لولو قالت، يا نهار أبيض! الفانوس الغالي اتكسر!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, There was a bright boy who loved football just like you, Dido, and he brought his brand-new ball right under the tree.',
          'Nana said, But that path is narrow and way too close to the lanterns, Grandpa!',
          'Grandpa Hussam Al-Zahid said, Exactly, Nana! His sister told him to play near the back fence, but he laughed and said not to worry, he would kick it super low.',
          'Mira said, Oh dear... I have a feeling the ball is going to fly up!',
          'Grandpa Hussam Al-Zahid said, He kicked it hard, it clipped a garden stone and shot up like a rocket—CRASH! Emerald glass shards rained onto the grass.',
          'Lolo said, Oh no! The precious lantern broke!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الفكرة المغرية والغيمة التقيلة',
        chapterTitleEn: 'The Tempting Excuse and the Heavy Cloud',
        textAr: [
          'جدو حسام الزاهد قال، الولد اتجمد في مكانه وقلبه بقى يدق زي الطبلة أول ما سمع خطوات جده جاي بصينية الشاي بالنعناع.',
          'إيمي قالت، هو هيعمل إيه يا جدو؟ هيكدب ويقول القطة؟',
          'جدو حسام الزاهد قال، فعلاً يا إيمي، في ثانية واحدة جت في دماغه ٣ أعذار جاهزة: يقول القطة نطّت، أو الهوا طيّر الفانوس، أو يخبي الكورة بسرعة.',
          'ميمو قال، بس الكدب بيخلي الواحد قلبه تقيل ومش مرتاح يا جدو.',
          'جدو حسام الزاهد ابتسم وقال، شاطر يا ميمو! كل ما فكر يكدب حس كأن حجر تقيل واقع على صدره ومش عارف ياخد نفسه.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The boy froze on the spot, his heart beating like a drum as he heard his grandpa coming out with the mint tea tray.',
          'Emy said, What is he going to do, Grandpa? Will he lie and blame the cat?',
          'Grandpa Hussam Al-Zahid said, Right away, Emy, three easy excuses popped into his head: blame the neighborhood cat, blame the wind, or hide the ball quickly.',
          'Mimo said, But lying makes your heart feel heavy and uneasy, Grandpa.',
          'Grandpa Hussam Al-Zahid smiled and said, Smart boy, Mimo! Every time he thought about lying, it felt like a heavy stone was sitting on his chest.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'خطوة البطل الشجاع',
        chapterTitleEn: 'The Brave Hero’s Step',
        textAr: [
          'جدو حسام الزاهد قال، الجد خرج للجنينة وبص باستغراب وقال: سبحان الله، الفانوس اتكسر إزاي؟',
          'نانا قالت، قلبي بيدق معاه أوي يا جدو، يا ترى قال إيه؟',
          'جدو حسام الزاهد قال، أخد نفس عميق، مسك كورته بإيديه ومشي لحد جده وقاله بصوت بيرتعش بس صادق: أنا اللي كسرته يا جدي، أختي حذرتني بس أنا صممت ألعب هنا، وأنا آسف وهحوّش من مصروفي وأصلحه عند عم حسن الزجّاج.',
          'ديدو قال، الله! ده شجاع بجد مش خايف يقول الحقيقة!',
          'جدو حسام الزاهد قال، الجد نزل على ركبته وحضنه وقاله: الفانوس غالي عندي، بس صدقك وشجاعتك أغلى عندي من ألف فانوس! الزجاج بيتصلح بكرة، إنما الثقة لو اتكسرت بتتعب أوي عشان ترجع.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, His grandpa walked into the garden and asked gently: SubhanAllah, how did the lantern break?',
          'Nana said, My heart is pounding for him, Grandpa—what did he say?',
          'Grandpa Hussam Al-Zahid said, He took a deep breath, held his ball, walked straight up, and said with a trembling yet honest voice: I broke it, Grandpa. My sister warned me, but I insisted on playing here. I am sorry, and I will save my allowance to fix the glass at Uncle Hassan’s shop.',
          'Dido said, Wow! He is truly brave—not afraid to tell the truth!',
          'Grandpa Hussam Al-Zahid said, His grandpa knelt down, hugged him, and said: The lantern is dear to me, but your honesty is worth more than a thousand lanterns! Glass can be replaced tomorrow, while broken trust is much harder to mend.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلام الشاطرين وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Our Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، لو غلطت يا جدو هقول الحقيقة على طول ومش هخاف.',
          'نانا قالت، وأنا عرفت إن الصدق بيخلي القلب خفيف وفرحان.',
          'لولو قالت، وأنا هسمع نصيحة أخواتي لما يحذروني من حاجة.',
          'ميرا قالت، وأنا هساعد في تنظيف المكان لو حاجة وقعت مني.',
          'ميمو قال، والاعتذار مش ضعف ده شجاعة أوي يا جدو.',
          'إيمي قالت، بس يا جدو... إيه الكوبري الخشب الصغير اللي مرمي فوق الترابيزة اللي في بيت الشجرة ده؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حكاية الجسر الخشبي اللي وقع مرتين، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, If I ever make a mistake, Grandpa, I will tell the truth right away without being scared.',
          'Nana said, And I learned that honesty makes your heart light and happy.',
          'Lolo said, And I will listen when my brothers and sisters warn me.',
          'Mira said, And I will help clean up if I ever break something.',
          'Mimo said, Saying sorry is not weakness—it is real courage, Grandpa.',
          'Emy said, Wait Grandpa... what is that little wooden bridge lying on the treehouse table?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends tonight’s tale! As for the wooden bridge that collapsed twice... I will save that story for next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لو غلطت وقلبك بيدق بسرعة، إيه أول كلمة صادقة هتقولها عشان قلبك يرتاح؟',
    grandpaQuestionEn: 'If you make a mistake and your heart races, what is the first honest sentence you will say so your heart feels light?',
    heartSparkAr: 'الصدق شجاعة وبيخلي القلب خفيف، والزجاج بيتصلح لكن الثقة أغلى من ألف فانوس.',
    heartSparkEn: 'Honesty is true courage that keeps your heart light—trust is worth more than a thousand lanterns.',
    nextStoryId: 'tale-02-unfinished-bridge',
    nextStoryLabelAr: 'الحدوتة الجاية: مغامرة الجسر الخشبي الذي انهار مرتين',
    nextStoryLabelEn: 'Next Tale: The Wooden Bridge That Collapsed Twice',
    keywords: ['الصدق', 'فانوس', 'جدو حسام', 'ديدو', 'نانا', 'شجاعة', 'اعتراف', 'truth', 'lantern'],
  },

  // =========================================================================
  // 5. مغامرة الجسر الخشبي الذي انهار مرتين
  // =========================================================================
  {
    id: 'tale-02-unfinished-bridge',
    order: 5,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'الإتقان وحبّ التعلّم',
    valueBadgeEn: 'Mastery & Joy of Learning',
    title: {
      ar: 'حدوتة الجسر الخشبي اللي وقع مرتين',
      en: 'The Wooden Bridge That Collapsed Twice',
      es: 'El puente de madera que se cayó dos veces',
      fr: 'Le pont de bois tombé deux fois',
      nl: 'De houten brug die twee keer instortte',
      de: 'Die Holzbrücke, die zweimal einstürzte',
      tr: 'İki Kez Çöken Ahşap Köprü',
      id: 'Jembatan Kayu yang Runtuh Dua Kali',
      it: 'Il ponte di legno crollato due volte',
    },
    teaserAr:
      'مسابقة «المهندس الصغير» في المدرسة، وميمو مستعجل عايز يخلص في عشر دقايق عشان يلعب... بس الجسر وقع مرتين قبل التسليم بساعات!',
    teaserEn:
      'A school "Young Engineer" contest, and Mimo rushes to finish in ten minutes so he can go play—only to watch his wooden bridge snap twice!',
    chapters: [
      {
        chapterTitleAr: 'مسابقة المهندس الصغير',
        chapterTitleEn: 'The Young Engineer Contest',
        textAr: [
          'إيمي قالت، يلا يا جدو إحنا مستنيين حكاية الجسر الخشبي اللي قولت هتحكيهالنا!',
          'جدو حسام الزاهد قال، حاضر يا حبايبي! في يوم ميمو رجع من المدرسة وعينيه بتلمع من الحماس وقال لنا: أستاذ العلوم عمل مسابقة «المهندس الصغير».',
          'لولو قالت، وكان المطلوب يعمل إيه يا جدو؟',
          'جدو حسام الزاهد قال، كل طفل يعمل كوبري من أعواد الخشب الخفيفة يقدر يشيل كتابين تقال من غير ما يتني أو يتكسر.',
          'ميمو قال، فاكر يا جدو يومها فضّيت الأعواد والغراء على الترابيزة وقلت هخلصه في عشر دقايق وأجري ألعب!',
          'نانا قالت، عشر دقايق بس يا ميمو؟ ده كده استعجال أوي!',
        ].join('\n'),
        textEn: [
          'Emy said, Come on Grandpa, we are waiting for the wooden bridge story you promised us!',
          'Grandpa Hussam Al-Zahid said, Of course, my darlings! One day Mimo came home from school with sparkling eyes announcing the "Young Engineer" contest.',
          'Lolo said, What did he have to build, Grandpa?',
          'Grandpa Hussam Al-Zahid said, Every child had to build a bridge from light craft sticks strong enough to hold two thick books without bending.',
          'Mimo said, I remember, Grandpa! I dumped all the sticks and glue on the table and said I would finish in ten minutes and run off to play!',
          'Nana said, Only ten minutes, Mimo? That is way too rushed!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'طرقعة أولى... وطرقعة تانية!',
        chapterTitleEn: 'Snap One... and Snap Two!',
        textAr: [
          'جدو حسام الزاهد قال، ميمو رص الأعواد جنب بعض بسرعة وحط غراء من غير ما يستنى ينشف... وأول ما حط كتاب واحد: «طَرقعة!» الجسر اتقسم نصين!',
          'ديدو قال، يوووه! طب عملت إيه تاني يا ميمو؟',
          'ميمو قال، اتعصبت وزودت غراء كتير على نفس الشكل بالظبط، فوقع تاني وإيدي كلها بقت ملزّقة غراء!',
          'ميرا قالت، أكيد زعلت أوي وكنت عايز تبطّل المسابقة.',
          'جدو حسام الزاهد قال، فعلاً رمى الأعواد وقال: المسابقة دي مستحيلة وأنا مش مهندس ومش هشترك!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Mimo lined up the sticks flat in a rush without waiting for the glue to dry—and the moment he set one book on top: SNAP! It broke right in half!',
          'Dido said, Oh no! What did you do next, Mimo?',
          'Mimo said, I got frustrated and poured double the glue over the exact same shape—so it collapsed again and my fingers got all sticky!',
          'Mira said, You must have felt like quitting the contest.',
          'Grandpa Hussam Al-Zahid said, He truly tossed the sticks down and sighed: This contest is impossible, I am not an engineer and I am quitting!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'سرّ المثلثات في بيت الشجرة',
        chapterTitleEn: 'The Secret of Triangles',
        textAr: [
          'جدو حسام الزاهد قال، وقتها قعدت جنب ميمو وقلتله: بص على السقف بتاع بيت الشجرة فوقنا... الخشب متربط إزاي؟',
          'لولو قالت، على شكل مثلثات جنب بعض يا جدو!',
          'جدو حسام الزاهد قال، شاطرة يا لولو! المثلث أقوى شكل في الهندسة عشان بيوزع التُقل بالتساوي، وربنا علمنا في ديننا إننا لما نعمل عمل نتقنه.',
          'نانا قالت، يعني الاستعجال كان هو المشكلة مش إن ميمو مش شاطر!',
          'جدو حسام الزاهد قال، بالظبط يا نانا! ميمو رسم الخطة الأول بالورقة والقلم، ورتب الأعواد على شكل مثلثات متماسكة، واستنى بصبر لحد ما الغراء نشف كويس.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Right then I sat beside Mimo and asked him: Look up at the roof beams of our treehouse—what shape do they make?',
          'Lolo said, Triangles side by side, Grandpa!',
          'Grandpa Hussam Al-Zahid said, Clever girl, Lolo! A triangle is the strongest shape in engineering because it spreads weight evenly—and our faith teaches us to do our work with excellence.',
          'Nana said, So rushing was the problem—not that Mimo wasn’t smart!',
          'Grandpa Hussam Al-Zahid said, Exactly, Nana! Mimo sketched a plan on paper first, arranged the sticks into sturdy triangles, and waited patiently until the glue dried.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'الاختبار الكبير في المدرسة',
        chapterTitleEn: 'The Big Test at School',
        textAr: [
          'جدو حسام الزاهد قال، تاني يوم في المدرسة، الأستاذ حط أول كتاب تقيل... الجسر ما اتهزش! حط تاني كتاب... برضه ثابت زي الجبل! وحط تالت كتاب والكل سقف له!',
          'ديدو قال، يا سلااام! شال ٣ كتب بدل اتنين!',
          'إيمي قالت، أكيد يا ميمو كنت فرحان إنك ما استسلمتش.',
          'ميمو قال، أوي يا إيمي! حسيت إن الفشل أول مرتين كان بيعلمني أنجح التالتة.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The next morning at school, the teacher placed the first heavy book—the bridge didn’t budge! Then the second book—solid as a mountain! Even a third book, and the whole class cheered!',
          'Dido said, Awesome! It held three books instead of two!',
          'Emy said, You must have been so glad you didn’t give up, Mimo.',
          'Mimo said, So glad, Emy! Falling twice actually taught me how to win the third time.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه والحدوتة الجاية',
        chapterTitleEn: 'What We Learned & Next Story Teaser',
        textAr: [
          'ميمو قال، أنا اتعلمت أخطط بالراحة وما أستعجلش في شغلي.',
          'لولو قالت، وأنا لو حاجة باظت مني هفكر في طريقة جديدة بدل ما أزعل.',
          'نانا قالت، الإتقان بيخلي الشغل الصغير يبقى عظيم أوي.',
          'ديدو قال، طب يا جدو... مين اللي بيحط علبة أكل زيادة كل يوم في فصل المدرسة ومحدش عارف هو مين؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى لغز صندوق الأكل السري في الفصل، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mimo said, I learned to plan carefully and never rush my work.',
          'Lolo said, And if something fails, I will try a smarter design instead of giving up.',
          'Nana said, Care and excellence turn small work into something amazing.',
          'Dido said, Hey Grandpa... who has been leaving an extra lunchbox in the classroom every day without anyone knowing?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the mystery of the secret classroom lunchbox... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه الحاجة اللي لو عملتها بالراحة وبإتقان بدل الاستعجال هتطلع معاك أحلى بكتير؟',
    grandpaQuestionEn: 'What task would turn out much better if you took your time with care instead of rushing?',
    heartSparkAr: 'المحاولة الذكية والإتقان بيحولوا الفشل لنجاح كبير، والله يحب إذا عمل أحدكم عملاً أن يتقنه.',
    heartSparkEn: 'Smart planning and patience turn setbacks into triumph—excellence makes small hands build mighty bridges.',
    nextStoryId: 'tale-03-secret-lunchbox',
    nextStoryLabelAr: 'الحدوتة الجاية: لغز صندوق الطعام الإضافي في الفصل',
    nextStoryLabelEn: 'Next Tale: The Mystery of the Extra Lunchbox',
    keywords: ['الإتقان', 'الجسر', 'المهندس', 'ميمو', 'جدو حسام', 'صبر', 'bridge', 'mastery'],
  },

  // =========================================================================
  // 6. لغز صندوق الطعام الإضافي في الفصل
  // =========================================================================
  {
    id: 'tale-03-secret-lunchbox',
    order: 6,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'العطاء في الخفاء',
    valueBadgeEn: 'Kindness in Secret',
    title: {
      ar: 'حدوتة صندوق الأكل السري في الفصل',
      en: 'The Mystery of the Extra Classroom Lunchbox',
      es: 'El misterio de la lonchera extra en clase',
      fr: 'Le mystère de la boîte à goûter secrète',
      nl: 'Het mysterie van de extra broodtrommel',
      de: 'Das Geheimnis der geheimen Brotdose',
      tr: 'Sınıftaki Gizli Beslenme Çantası',
      id: 'Misteri Kotak Bekal Rahasia di Kelas',
      it: 'Il mistero del cestino segreto in classe',
    },
    teaserAr:
      'كل يوم في الفسحة بتظهر علبة ساندوتشات وتفاحة حمرا على درج صاحبهم الجديد من غير ما حد يشوف مين حطها... يا ترى مين صاحب السر الحلو ده؟',
    teaserEn:
      'Every recess a neat extra lunchbox with a crisp red apple appears on the new classmate’s desk—who is behind this quiet secret kindness?',
    chapters: [
      {
        chapterTitleAr: 'لغز التختة الأخيرة',
        chapterTitleEn: 'The Mystery on the Back Desk',
        textAr: [
          'ديدو قال، يلا يا جدو قولنا بقى مين اللي كان بيحط علبة الأكل السرية في الفصل؟',
          'جدو حسام الزاهد قال، اسمعوا يا حلوين! في فصل من فصول المدرسة جه طالب جديد مؤدب وهادي اسمه كريم، وكان كل فسحة يطلع كراسة الرسم بتاعته ويقعد يرسم لوحده من غير ما يفتح شنطة أكل.',
          'ميرا قالت، يا عيني يا جدو! هو كان بينسى أكله ولا مكنش معاه؟',
          'جدو حسام الزاهد قال، أبوه كان تعبان شوية اليومين دول ومش قادر يشتغل، وكريم كان عفيف أوي ومش بيشتكي لحد خالص.',
          'نانا قالت، بس أكيد أصحابه حسّوا بيه!',
        ].join('\n'),
        textEn: [
          'Dido said, Come on Grandpa, tell us who was leaving the secret lunchbox in the classroom!',
          'Grandpa Hussam Al-Zahid said, Listen closely, sweethearts! A polite, quiet new boy named Kareem joined a class, and every recess he would open his sketchbook and draw instead of eating lunch.',
          'Mira said, Oh poor thing, Grandpa! Did he forget his lunch or not have any?',
          'Grandpa Hussam Al-Zahid said, His father was unwell for a few days and couldn’t work, and Kareem was too dignified to complain to anyone.',
          'Nana said, Surely his classmates noticed!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'تفاحة حمرا وورقة مبتسمة',
        chapterTitleEn: 'A Red Apple and a Smiling Note',
        textAr: [
          'جدو حسام الزاهد قال، من تاني يوم بالظبط، كل ما الفصل يخرج للطابور ويرجعوا، كريم يلاقي فوق درجه علبة أكل نضيفة فيها ساندوتش جبنة وتفاحة حمرا وورقة صغيرة مكتوب عليها: «ألف هنا يا صديقنا البطل».',
          'لولو قالت، الله! فكرة حلوة أوي، بس ما كتبش اسمه ليه؟',
          'جدو حسام الزاهد قال، عشان كريم ما يتكسفش يا لولو! لما تساعد حد من غير ما تحرجه بتبقى فرحته مضاعفة.',
          'ميمو قال، طب والفصل ما حاولش يعرف مين «المحقق الخفي» اللي بيعمل كده؟',
          'إيمي قالت، أنا لو كنت معاهم كنت هحاول أعرف من خط الورقة!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Starting the very next day, whenever the class returned from morning assembly, Kareem found a clean lunchbox on his desk with a cheese sandwich, a red apple, and a little note: "Enjoy, our hero friend!"',
          'Lolo said, Aw, how sweet! Why didn’t they sign their name?',
          'Grandpa Hussam Al-Zahid said, So Kareem wouldn’t feel shy or embarrassed, Lolo! Helping someone without embarrassing them doubles their joy.',
          'Mimo said, Didn’t the kids try to figure out who the secret helper was?',
          'Emy said, If I were there, I would try to recognize the handwriting!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'سِرّ الشنطة التقيلة',
        chapterTitleEn: 'The Secret of the Heavy Backpack',
        textAr: [
          'جدو حسام الزاهد قال، يوم الخميس، المعلمة لاحظت إن بنت مؤدبة في الفصل اسمها نانا كانت شايلة شنطة أتقل من العادي، وكانت بتستاذن ترجع الفصل دقيقتين قبل الكل ما يطلع من الطابور.',
          'نانا قالت، إيه ده يا جدو؟! دي طلعت أنا؟!',
          'جدو حسام الزاهد ابتسم وقال، أيوه يا نانا قلبك دايماً حنين! كنتي بتطلبي من ماما تعملك ساندوتشين زيادة كل يوم، وتسيبيهم بهدوء على درج كريم وتقعدي مكانك كأن مفيش حاجة حصلت.',
          'ميرا قالت، يا بختك يا نانا! دي أحلى صدقة في السر.',
          'ديدو قال، بس يا جدو لما المعلمة عرفت، قالت قدام الفصل كله؟',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, On Thursday, the teacher noticed a kind girl in class—Nana—carrying a heavier backpack than usual and quietly slipping back into the room two minutes before assembly ended.',
          'Nana said, Wait, Grandpa?! That was me?!',
          'Grandpa Hussam Al-Zahid smiled and said, Yes, Nana, your heart is always so gentle! You asked Mom to pack two extra sandwiches every morning, placed them quietly on Kareem’s desk, and sat back down as if nothing happened.',
          'Mira said, How wonderful, Nana! That is the sweetest secret charity.',
          'Dido said, Grandpa, when the teacher found out, did she announce it to the whole class?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'ابتسامة السر الحلو',
        chapterTitleEn: 'The Smile of a Sweet Secret',
        textAr: [
          'جدو حسام الزاهد قال، لأ يا ديدو! المعلمة كانت حكيمة أوي، ابتسمت لنانا من بعيد من غير ما تقول لحد عشان يفضل السر الجميل ده بين نانا وربنا وبس.',
          'لولو قالت، وبعد أسبوع لما بابا كريم خفّ، حصل إيه؟',
          'جدو حسام الزاهد قال، كريم جاب معاه كعك عملته مامته ووزّعه على الفصل كله وهو بيقول: شكراً للي فرحني من غير ما أعرفه، دعيتله كل يوم بعد الصلاة!',
          'إيمي قالت، الله! الدعاء اللي في ظهر الغيب ده أحلى هدية في الدنيا.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, No, Dido! The teacher was very wise—she simply smiled at Nana from afar without telling anyone, keeping that lovely secret between Nana and Allah alone.',
          'Lolo said, And what happened a week later when Kareem’s dad got better?',
          'Grandpa Hussam Al-Zahid said, Kareem brought homemade cookies baked by his mom and shared them with the whole class saying: Thank you to whoever cheered me up secretly—I prayed for you after every single prayer!',
          'Emy said, Wow! A hidden prayer from a grateful friend is the best gift in the world.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'عهد العطاء وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Our Promise & Next Story Teaser',
        textAr: [
          'نانا قالت، أنا مبسوطة أوي إني ساعدت صاحبي من غير ما أحرجه.',
          'ديدو قال، وأنا هشارك أكلي مع صحابي من غير ما أتفاخر قدام حد.',
          'ميمو قال، العطاء في السر بيخلي ربنا يبارك لنا ويفرح قلبنا.',
          'ميرا قالت، طب يا جدو... ليه ديدو إمبارح لما اتعصب في اللعب قولتله استنى «عاصفة الخمس دقايق»؟ يعني إيه عاصفة الخمس دقايق؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى سر عاصفة الخمس دقايق، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, I am so happy I could help a friend without embarrassing him.',
          'Dido said, I will share my snacks with friends without ever bragging about it.',
          'Mimo said, Giving quietly brings so much blessing and joy to the heart.',
          'Mira said, Wait Grandpa... yesterday when Dido got mad during a game, why did you tell him to wait out the "five-minute storm"? What is a five-minute storm?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the secret of the five-minute storm... I will tell you that story next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه المساعدة الحلوة اللي ممكن تعملها لحد بتحبه النهاردة من غير ما تحرجه؟',
    grandpaQuestionEn: 'What kind secret help could you give someone you love today without embarrassing them?',
    heartSparkAr: 'أجمل عطاء هو اللي بيفرح قلب غيرك في السر من غير ما يحس بأي حرج.',
    heartSparkEn: 'The loveliest kindness brings joy quietly while protecting everyone’s dignity.',
    nextStoryId: 'tale-04-five-minute-storm',
    nextStoryLabelAr: 'الحدوتة الجاية: مغامرة ديدو مع عاصفة الخمس دقايق',
    nextStoryLabelEn: 'Next Tale: Dido and the Five-Minute Storm',
    keywords: ['العطاء', 'صدقة السر', 'نانا', 'صندوق الطعام', 'جدو حسام', 'lunchbox', 'charity'],
  },

  // =========================================================================
  // 7. مغامرة ديدو مع عاصفة الخمس دقايق
  // =========================================================================
  {
    id: 'tale-04-five-minute-storm',
    order: 7,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'ترويض الغضب',
    valueBadgeEn: 'Taming Anger',
    title: {
      ar: 'حدوتة ديدو وعاصفة الخمس دقايق',
      en: 'Dido and the Five-Minute Storm',
      es: 'Dido y la tormenta de cinco minutos',
      fr: 'Dido et la tempête de cinq minutes',
      nl: 'Dido en de vijf-minuten-storm',
      de: 'Dido und der Fünf-Minuten-Sturm',
      tr: 'Dido ve Beş Dakikalık Fırtına',
      id: 'Dido dan Badai Lima Menit',
      it: 'Dido e la tempesta di cinque minuti',
    },
    teaserAr:
      'برج مكعبات ضخم اتبنى في ساعة كاملة، ووقع في ثانية واحدة بالغلط! يا ترى ديدو هيكسّر كل حاجة وهو زعلان ولا هيجرب سر جدو حسام؟',
    teaserEn:
      'A giant block tower built over a whole hour tumbles down by accident in one second—will Dido explode in anger or try Grandpa Hussam’s secret?',
    chapters: [
      {
        chapterTitleAr: 'برج المكعبات العملاق',
        chapterTitleEn: 'The Giant Block Tower',
        textAr: [
          'ميرا قالت، احكيلنا بقى يا جدو إيه هي عاصفة الخمس دقايق؟',
          'جدو حسام الزاهد قال، في يوم ديدو قعد ساعة كاملة يبني قلعة ضخمة بالمكعبات الملونة فيها أبراج وبوابة كبيرة.',
          'ديدو قال، كانت أحلى قلعة عملتها في حياتي يا جدو، كنت مبسوط بيها أوي!',
          'جدو حسام الزاهد قال، وفجأة إيمي كانت بتجري ورا كورة صغيرة، اتكعبلت بالغلط في طرف السجادة... «بوووم!» القلعة كلها وقعت على الأرض!',
          'إيمي قالت، أنا كنت خايفة أوي يومها ومكنش قصدي خالص يا ديدو!',
        ].join('\n'),
        textEn: [
          'Mira said, Tell us Grandpa, what is the five-minute storm?',
          'Grandpa Hussam Al-Zahid said, One day Dido spent an entire hour building a massive colorful block castle with tall towers and a grand gate.',
          'Dido said, It was the best castle I ever built, Grandpa—I was so proud of it!',
          'Grandpa Hussam Al-Zahid said, Suddenly Emy chased a little ball, tripped on the rug by accident—BOOM! The whole castle crashed to the floor!',
          'Emy said, I felt so scared that day—I truly didn’t mean to, Dido!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'سحابة الغضب السخنة',
        chapterTitleEn: 'The Hot Cloud of Anger',
        textAr: [
          'جدو حسام الزاهد قال، وش ديدو احمرّ زي الطماطم، وإيديه اتقفلت جامد، وكان لسه هيزعق بأعلى صوته ويرمي باقي المكعبات.',
          'لولو قالت، كلنا لما حاجتنا بتبوظ بنحس إن في نار جوه صدرنا يا جدو!',
          'جدو حسام الزاهد قال، عارف يا لولو، ده اسمه «عاصفة الخمس دقايق»! الغضب عامل زي هبة هوا سخنة، بتبقى جامدة أوي أول خمس دقايق، ولو سبتها تمشّيك هتكسّر حاجات غالية وتزعل الناس اللي بتحبهم.',
          'ميمو قال، طب والبطل القوي بيعمل إيه لما العاصفة تيجي؟',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Dido’s face turned bright red like a tomato, his fists clenched tight, and he was about to shout and scatter the rest of the blocks.',
          'Lolo said, Whenever something we built breaks, it feels like a fire inside our chest, Grandpa!',
          'Grandpa Hussam Al-Zahid said, I know, Lolo—that is the "five-minute storm"! Anger is like a hot gust of wind: fierce for five minutes, and if you let it steer you, it breaks things and hurts the people you love.',
          'Mimo said, So what does a true hero do when the storm hits?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'وصفة النبي ﷺ الذهبية',
        chapterTitleEn: 'The Golden Prophetic Recipe',
        textAr: [
          'جدو حسام الزاهد قال، مسكت إيد ديدو بالراحة وقلتله: تعال نجرب وصفة سيدنا النبي ﷺ للقوي الشجاع!',
          'نانا قالت، إيه هي الوصفة يا جدو؟',
          'جدو حسام الزاهد قال، أولاً: نقول «أعوذ بالله من الشيطان الرجيم». ثانياً: لو واقف نقعد، ولو قاعد نتكّي. ثالثاً: نغسل وشنا بمية ساقعة حلوة وناخد ٣ أنفاس عميقة.',
          'ديدو قال، وأنا عملتها بالظبط يا جدو! قعدت على الكرسي وشربت كوباية مية وعدّيت بالراحة لحد عشرة.',
          'ميرا قالت، والعاصفة راحت؟',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, I gently held Dido’s hand and told him: Let’s try the Prophet’s golden recipe for the truly strong hero!',
          'Nana said, What is the recipe, Grandpa?',
          'Grandpa Hussam Al-Zahid said, First, say "A’udhu billahi minash-shaytanir-rajim." Second, if standing, sit down. Third, splash cool water on your face and take three deep breaths.',
          'Dido said, I did every step, Grandpa! I sat on the chair, drank cool water, and slowly counted to ten.',
          'Mira said, And did the storm pass?',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'أحلى قلعة بإيدين ستة أصحاب',
        chapterTitleEn: 'A Better Castle Built Together',
        textAr: [
          'جدو حسام الزاهد قال، بعد خمس دقايق بالظبط، ديدو هدي وبص لإيمي لقاها ماسكة مكعب ودموعها على خدها وبتقوله: آسفة يا ديدو هساعدك نعملها تاني.',
          'ديدو قال، يومها ابتسمت وقلت لها: ولا يهمك يا إيمي، يلا نعمل واحدة أكبر منها أنا وإنتي!',
          'لولو قالت، وإحنا كلنا جينا ساعدناكم وعملنا مدينة كاملة مش قلعة بس!',
          'جدو حسام الزاهد قال، شفتوا بقى؟ القوي مش اللي يزعق أو يضرب... القوي بجد هو اللي يمسك نفسه وقت الغضب.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Five minutes later, Dido felt calm and saw Emy holding a block with tears on her cheeks saying: I am sorry Dido, I will help rebuild it.',
          'Dido said, I smiled and told her: Don’t worry Emy, let’s build an even bigger one together!',
          'Lolo said, And all of us jumped in and built a whole city, not just a castle!',
          'Grandpa Hussam Al-Zahid said, See? True strength is not shouting or pushing—the strongest hero is the one who controls himself when angry.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، لما أتعصب هستنى خمس دقايق وأشرب مية وأستعيذ بالله.',
          'إيمي قالت، وأنا هعتذر على طول لو حاجة وقعت مني بالغلط.',
          'ميمو قال، القوة الحقيقية إننا نمسك نفسنا مش نزعق.',
          'نانا قالت، جدو، إحنا سمعنا الأذان دلوقتي... هو ليه بتقول على الصلوات الخمسة «قطار اليوم السعيد»؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى سر المحطات الخمس في قطار اليوم السعيد، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, Whenever I get angry, I will wait five minutes, sip water, and seek refuge with Allah.',
          'Emy said, And I will apologize right away if I ever bump something by accident.',
          'Mimo said, Real strength is calming yourself down, not shouting.',
          'Nana said, Grandpa, we just heard the Adhan... why do you call the five daily prayers the "Happy Day Train"?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the five stations of the Happy Day Train... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لما عاصفة الغضب تيجي لك، إيه أول خطوة هتعملها عشان تهدى وتبقى بطل قوي؟',
    grandpaQuestionEn: 'When an anger storm blows in, what is the first step you will take to stay calm and strong?',
    heartSparkAr: 'القوي بجد هو اللي يمسك نفسه وقت الغضب، وبعد خمس دقايق هدوء كل حاجة بتتحل بالحب.',
    heartSparkEn: 'The truly strong hero holds back anger—after five calm minutes, everything becomes easy with kindness.',
    nextStoryId: 'tale-05-clock-of-prayers',
    nextStoryLabelAr: 'الحدوتة الجاية: سرّ المحطات الخمس في قطار اليوم السعيد',
    nextStoryLabelEn: 'Next Tale: The Five Peaceful Stations of the Happy Day Train',
    keywords: ['الغضب', 'الهدوء', 'ديدو', 'إيمي', 'جدو حسام', 'عاصفة', 'anger', 'calm'],
  },

  // =========================================================================
  // 8. سرّ المحطات الخمس في قطار اليوم السعيد
  // =========================================================================
  {
    id: 'tale-05-clock-of-prayers',
    order: 8,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'جمال الصلاة والسكينة',
    valueBadgeEn: 'Beauty & Peace of Prayer',
    title: {
      ar: 'حدوتة المحطات الخمس في قطار اليوم السعيد',
      en: 'The Five Peaceful Stations of the Happy Day Train',
      es: 'Las cinco estaciones del tren del día feliz',
      fr: 'Les cinq gares du train de la belle journée',
      nl: 'De vijf haltes van de vrolijke dagtrein',
      de: 'Die fünf Haltestellen des glücklichen Zuges',
      tr: 'Mutlu Günün Beş Huzur İstasyonu',
      id: 'Lima Stasiun Damai Kereta Hari Bahagia',
      it: 'Le cinque stazioni del treno felice',
    },
    teaserAr:
      'إزاي يومنا يبقى عامل زي قطر جميل بيقف في ٥ محطات راحة ونور؟ جدو حسام بيشرح للأطفال سر الصلاة بطريقة عمرهم ما هينسوها!',
    teaserEn:
      'How can our whole day be like a joyful train stopping at five glowing stations of rest? Grandpa Hussam shares the secret of Salah!',
    chapters: [
      {
        chapterTitleAr: 'سؤال نانا عن قطار اليوم',
        chapterTitleEn: 'Nana’s Question About the Train',
        textAr: [
          'نانا قالت، احكيلنا بقى يا جدو إيه حكاية قطار اليوم السعيد والمحطات الخمس؟',
          'جدو حسام الزاهد قال، تخيلوا يا حبايبي إن كل يوم ربنا بيديهولنا عامل زي رحلة قطر سريع وجميل، بس القطر لو فضل يجري من غير ما يقف يشحن طاقة هيتعب ويهنّج!',
          'ميمو قال، أيوه يا جدو! لازم يقف في محطات يرتاح فيها وياخد نور وطاقة جديدة.',
          'جدو حسام الزاهد قال، الله عليك يا ميمو! وربنا برحمته عمل لنا ٥ محطات نور وراحة في اليوم كله اسمهم الصلوات الخمس.',
        ].join('\n'),
        textEn: [
          'Nana said, Tell us Grandpa, what is the story of the Happy Day Train and its five stations?',
          'Grandpa Hussam Al-Zahid said, Imagine, my darlings, that every day Allah gives us is like a bright express train—if it keeps speeding without stopping to recharge, it gets worn out!',
          'Mimo said, Right, Grandpa! It needs peaceful stations to rest and recharge.',
          'Grandpa Hussam Al-Zahid said, Spot on, Mimo! Out of His mercy, Allah gave us five glowing rest stations throughout the day: the five daily prayers.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'محطة الفجر ومحطة الظهر',
        chapterTitleEn: 'Fajr Station and Dhuhr Station',
        textAr: [
          'لولو قالت، أول محطة هي الفجر يا جدو، صح؟',
          'جدو حسام الزاهد قال، صح يا لولو! «محطة الفجر» والجو هادي والسما لسه بتفتح عينيها، تصلي ركعتين خفاف وتاخد بركة اليوم كله قبل ما تروح المدرسة.',
          'ديدو قال، وبعد المدرسة واللعب والتعب بتيجي «محطة الظهر»!',
          'جدو حسام الزاهد قال، بالظبط يا ديدو! تتوضى بمية باردة حلوة تغسل تعب الصبح، وتقف قدام ربنا تشكره وتاخد نشاط جديد لبقية اليوم.',
        ].join('\n'),
        textEn: [
          'Lolo said, The very first station is Fajr, right Grandpa?',
          'Grandpa Hussam Al-Zahid said, Right, Lolo! Fajr Station—while the air is fresh and the sky wakes up, you pray two gentle rak’ahs and gather blessings for the whole day.',
          'Dido said, And right after school and playtime comes Dhuhr Station!',
          'Grandpa Hussam Al-Zahid said, Exactly, Dido! Cool wudu water washes away morning fatigue, and standing before Allah refreshes your energy for the afternoon.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'محطة العصر ومحطة المغرب',
        chapterTitleEn: 'Asr Station and Maghrib Station',
        textAr: [
          'ميرا قالت، وأنا بحب «محطة العصر» أوي يا جدو عشان بتبقى والشمس دهبية جميلة.',
          'جدو حسام الزاهد قال، الله يا ميرا! في العصر الملايكة بتجتمع وتكتب إنك بتصلي، وبعديها بشوية الشمس تغرب وتنور «محطة المغرب» زي الفانوس.',
          'إيمي قالت، في المغرب بنكون كلنا رجعنا البيت ونتلم نصلي جماعة معاك يا جدو!',
          'جدو حسام الزاهد ابتسم وقال، وأحلى وقت في الدنيا لما نصلي كلنا صف واحد ونقرا الفاتحة بصوت جميل.',
        ].join('\n'),
        textEn: [
          'Mira said, I love Asr Station, Grandpa, when the afternoon sun turns golden.',
          'Grandpa Hussam Al-Zahid said, Beautiful, Mira! At Asr the angels gather, and soon after, the sunset lights up Maghrib Station like a warm lantern.',
          'Emy said, By Maghrib we are all back home and pray together behind you, Grandpa!',
          'Grandpa Hussam Al-Zahid smiled and said, The sweetest moment in the world is lining up together and reciting Al-Fatihah.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'محطة العشاء... راحة القلب قبل النوم',
        chapterTitleEn: 'Isha Station — Peace Before Sleep',
        textAr: [
          'جدو حسام الزاهد قال، وآخر محطة هي «محطة العشاء» بالليل تحت النجوم... بتحكي لربنا في السجود كل اللي حصل في يومك، وتدعي لماما وبابا وصحابك، وتنام وقلبك كله طمأنينة.',
          'ميمو قال، يعني الصلاة مش تعب خالص يا جدو، دي راحة للقلب!',
          'جدو حسام الزاهد قال، بالظبط يا ميمو! سيدنا النبي ﷺ كان بيقول لسيدنا بلال: «أرحنا بها يا بلال».',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, And the final stop is Isha Station beneath the stars—in sujud you whisper your whole day to Allah, pray for Mom, Dad, and your friends, and sleep with total peace.',
          'Mimo said, So prayer isn’t tiring at all, Grandpa—it is rest for the heart!',
          'Grandpa Hussam Al-Zahid said, Exactly, Mimo! Prophet Muhammad ﷺ used to say to Bilal: "Bring us comfort through it, O Bilal."',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'عهدنا وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Our Promise & Next Story Teaser',
        textAr: [
          'نانا قالت، أنا مش هفوّت ولا محطة من قطار اليوم السعيد.',
          'لولو قالت، وأنا بحب أصلي جماعة معاكم كل يوم.',
          'ديدو قال، وأنا هدعي لربنا في كل سجدة.',
          'إيمي قالت، طب يا جدو... فاكر المحفظة البنية اللي لقيناها تحت الكرسي الخشب في الجنينة العامة؟ ما حكيتش لـ لولو وميرا إيه اللي حصل فيها!',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حكاية المحفظة البنية تحت المقعد الخشبي، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, I won’t miss a single station on the Happy Day Train.',
          'Lolo said, I love praying together with all of you every day.',
          'Dido said, And I will make a special dua in every sujud.',
          'Emy said, Hey Grandpa... remember that brown wallet we found under the wooden park bench? You never told Lolo and Mira what happened!',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the brown wallet under the park bench... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه أكتر محطة من محطات الصلاة الخمس بتحبها وبتحس فيها براحة جميلة؟',
    grandpaQuestionEn: 'Which of the five daily prayer stations is your favorite moment of peace?',
    heartSparkAr: 'الصلوات الخمس مش عبء... دول خمس محطات نور وسكينة بيشحنوا قلبنا بالحب والطمأنينة.',
    heartSparkEn: 'The five prayers are never a chore—they are five glowing stations of peace that recharge the heart.',
    nextStoryId: 'tale-06-lost-wallet-park',
    nextStoryLabelAr: 'الحدوتة الجاية: المحفظة البنية تحت المقعد الخشبي',
    nextStoryLabelEn: 'Next Tale: The Brown Wallet Under the Park Bench',
    keywords: ['الصلاة', 'قطار', 'المحطات الخمس', 'نانا', 'جدو حسام', 'salah', 'prayer'],
  },

  // =========================================================================
  // 9. المحفظة البنية تحت المقعد الخشبي
  // =========================================================================
  {
    id: 'tale-06-lost-wallet-park',
    order: 9,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'الأمانة ومراقبة الله',
    valueBadgeEn: 'Honesty & Trustworthiness',
    title: {
      ar: 'حدوتة المحفظة البنية تحت الكرسي الخشب',
      en: 'The Brown Wallet Under the Park Bench',
      es: 'La cartera marrón bajo el banco del parque',
      fr: 'Le portefeuille marron sous le banc',
      nl: 'De bruine portemonnee onder de parkbank',
      de: 'Die braune Geldbörse unter der Parkbank',
      tr: 'Park Bankının Altındaki Kahverengi Cüzdan',
      id: 'Dompet Cokelat di Bawah Bangku Taman',
      it: 'Il portafoglio marrone sotto la panchina',
    },
    teaserAr:
      'محفظة جلد بنية مليانة فلوس تحت كرسي فاضي في الجنينة، ومفيش حد شايفهم... يا ترى ميمو وإيمي هيعملوا إيه؟',
    teaserEn:
      'A leather wallet full of money lies beneath an empty park bench with nobody watching—what will Mimo and Emy do?',
    chapters: [
      {
        chapterTitleAr: 'المفاجأة تحت المقعد',
        chapterTitleEn: 'The Surprise Under the Bench',
        textAr: [
          'لولو قالت، احكيلنا بقى يا جدو قصة المحفظة البنية اللي لقيتوها في الجنينة!',
          'جدو حسام الزاهد قال، يوم سبت بعد العصر كنا بنتمشى في الجنينة، وإيمي بتوطي تربط جزمتها شافت محفظة جلد بنية واقعة تحت الكرسي الخشب.',
          'إيمي قالت، ناديت بسرعة على ميمو وقلتله: بص يا ميمو في محفظة وقعت من حد هنا!',
          'ميرا قالت، يا نهار أبيض! كان فيها فلوس؟',
          'ميمو قال، أيوه يا ميرا، كان فيها فلوس كتير وبطاقة صغيرة فيها صورة عمو طيب وكارت عليه رقم تليفون.',
        ].join('\n'),
        textEn: [
          'Lolo said, Tell us Grandpa, what happened with the brown wallet in the park!',
          'Grandpa Hussam Al-Zahid said, One Saturday afternoon while we were strolling in the park, Emy bent down to tie her shoelace and spotted a brown leather wallet under the wooden bench.',
          'Emy said, I called Mimo right away and said: Look Mimo, someone dropped their wallet here!',
          'Mira said, Oh my! Did it have money inside?',
          'Mimo said, Yes Mira, quite a lot of money, an ID card of a kind gentleman, and a little card with a phone number.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اختبار الأمانة الكبير',
        chapterTitleEn: 'The Great Test of Trust',
        textAr: [
          'جدو حسام الزاهد قال، الجنينة كانت فاضية حواليهم ومحدش شافهم وهم بياخدوا المحفظة... وهنا بقى بيجي الاختبار الحقيقي!',
          'ديدو قال، يعني حتى لو محدش شايفنا، ربنا شايفنا يا جدو!',
          'جدو حسام الزاهد قال، برافو يا ديدو! ميمو وإيمي ما فكروش لحظة واحدة ياخدوا منها جنيه واحد، جريوا عليا على طول وقالولي: يا جدو لازم نرجّع الأمانة دي لصاحبها حالاً!',
          'نانا قالت، يمكن صاحبها محتاج الفلوس دي لعلاج أو لبيته وقلبه قلقان أوي عليها!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The path around them was empty and nobody saw them pick up the wallet—that is when the real test begins!',
          'Dido said, Even if no person sees us, Allah always sees us, Grandpa!',
          'Grandpa Hussam Al-Zahid said, Bravo, Dido! Mimo and Emy didn’t think for a second about keeping a single coin—they ran straight to me saying: Grandpa, we must return this right away!',
          'Nana said, Maybe the owner needs that money for medicine or his family and is super worried!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المكالمة اللي فرحت قلبه',
        chapterTitleEn: 'The Phone Call That Brought Joy',
        textAr: [
          'جدو حسام الزاهد قال، اتصلنا بالرقم اللي على الكارت، وردّ راجل صوته قلقان أوي وقال: أنا بدوّر عليها بقالي ساعة، دي فلوس علاج والدتي!',
          'ميرا قالت، يا خبر! الحمد لله إنكم لقيتوها!',
          'جدو حسام الزاهد قال، استنيناه عند بوابة الجنينة، وجه وهو بيجري ومش مصدق نفسه إن كل جنيه زي ما هو.',
          'إيمي قالت، ودعا لنا دعوة حلوة أوي وقال إننا أحلى أطفال أمناء شافهم في حياته!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, We dialed the number on the card, and a worried gentleman answered: I have been searching for an hour—that is the money for my mother’s medicine!',
          'Mira said, Oh thank goodness you found it!',
          'Grandpa Hussam Al-Zahid said, We waited by the park gate, and he hurried over amazed that every single bill was untouched.',
          'Emy said, He made such a warm dua for us and said we were the most trustworthy kids he had ever met!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'أحلى إحساس في الدنيا',
        chapterTitleEn: 'The Sweetest Feeling',
        textAr: [
          'جدو حسام الزاهد قال، الراجل حاول يدي ميمو وإيمي فلوس مكافأة، بس هما ابتسموا وقالوله: لأ شكراً يا عمو، إحنا عملنا كده عشان ربنا يرضى عننا وبس!',
          'لولو قالت، الله! الأمانة دي حاجة ترفع الراس أوي يا جدو.',
          'جدو حسام الزاهد قال، أيوه يا لولو، سيدنا النبي ﷺ كان اسمه «الصادق الأمين» حتى قبل ما ينزل عليه الوحي.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The man tried to give Mimo and Emy a cash reward, but they smiled and said: No thank you, Uncle—we did it just to please Allah!',
          'Lolo said, Wow! Being trustworthy makes your heart stand tall, Grandpa.',
          'Grandpa Hussam Al-Zahid said, Yes, Lolo—Prophet Muhammad ﷺ was called "Al-Sadiq Al-Amin" (The Truthful, The Trustworthy) even before revelation.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلام الأبطال وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Our Lessons & Next Story Teaser',
        textAr: [
          'ميمو قال، أي حاجة مش بتاعتي لازم أرجعها لصاحبها فوراً.',
          'إيمي قالت، فرحة عمو كانت أحلى من أي لعبة في الدنيا.',
          'ديدو قال، أنا عايز أكون «صادق أمين» زي سيدنا النبي ﷺ.',
          'نانا قالت، جدو... إنت شايل أصيص الياسمين الحلو ده ليه؟ ده بتاع عم محمود جارنا؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى مفاجأة أصيص الياسمين لعم محمود، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mimo said, Anything that isn’t mine must go straight back to its owner.',
          'Emy said, Seeing Uncle’s relief felt better than any toy in the world.',
          'Dido said, I want to be truthful and trustworthy just like Prophet Muhammad ﷺ.',
          'Nana said, Grandpa... why are you holding that pretty jasmine pot? Is it for our neighbor Uncle Mahmoud?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the jasmine pot surprise for Uncle Mahmoud... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'لو لقيت حاجة ضايعة في المدرسة أو الشارع ومحدش شايفك، هتتصرف إزاي؟',
    grandpaQuestionEn: 'If you find something lost at school or in the park with nobody watching, what will you do?',
    heartSparkAr: 'الأمانة هي إنك تحفظ حق غيرك حتى لو محدش شايفك، لأن ربنا دايماً شايفك وبيحب الأمناء.',
    heartSparkEn: 'Trustworthiness means guarding others’ rights even when nobody is watching, because Allah always sees and loves the honest.',
    nextStoryId: 'tale-07-grandma-jasmine-pot',
    nextStoryLabelAr: 'الحدوتة الجاية: مفاجأة أصيص الياسمين لعمّ محمود',
    nextStoryLabelEn: 'Next Tale: The Jasmine Pot Surprise for Uncle Mahmoud',
    keywords: ['الأمانة', 'المحفظة', 'ميمو', 'إيمي', 'جدو حسام', 'wallet', 'honesty'],
  },

  // =========================================================================
  // 10. مفاجأة أصيص الياسمين لجارهم العمّ محمود
  // =========================================================================
  {
    id: 'tale-07-grandma-jasmine-pot',
    order: 10,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'برّ الكبار والجار',
    valueBadgeEn: 'Honoring Elders & Neighbors',
    title: {
      ar: 'حدوتة مفاجأة أصيص الياسمين لعم محمود',
      en: 'The Jasmine Pot Surprise for Uncle Mahmoud',
      es: 'La maceta de jazmín para el tío Mahmoud',
      fr: 'La surprise du jasmin pour Oncle Mahmoud',
      nl: 'De jasmijnpot-verrassing voor Oom Mahmoud',
      de: 'Der Jasmin-Topf für Onkel Mahmoud',
      tr: 'Mahmut Amca İçin Yasemin Sürprizi',
      id: 'Kejutan Pot Melati untuk Paman Mahmoud',
      it: 'La sorpresa del gelsomino per Zio Mahmoud',
    },
    teaserAr:
      'عم محمود الجار الطيب رجله وجعته وما قدرش ينزل يسقي زرعته، فالأطفال الستة قرروا يعملوا له أحلى مفاجأة بريحة الياسمين!',
    teaserEn:
      'Kind neighbor Uncle Mahmoud hurt his knee and couldn’t tend his balcony flowers, so the six kids planned a fragrant jasmine surprise!',
    chapters: [
      {
        chapterTitleAr: 'البلكونة الهادية',
        chapterTitleEn: 'The Quiet Balcony',
        textAr: [
          'نانا قالت، احكيلنا بقى يا جدو قصة أصيص الياسمين وعم محمود!',
          'جدو حسام الزاهد قال، عم محمود جارنا راجل كبير وطيب أوي، كل يوم الصبح بيقعد في بلكونته يقرأ القرآن ويسقي زرعه ويبتسم لنا.',
          'ميرا قالت، بس بقاله ٣ أيام يا جدو ما نزلش الجنينة والزرع بتاعه دبلان شوية.',
          'جدو حسام الزاهد قال، عشان ركبته وجعته شوية يا ميرا والدكتور قاله يرتاح في البيت.',
          'لولو قالت، طب إحنا لازم نعمله مفاجأة حلوة تفرحه وتخليه يعرف إننا بنحبه!',
        ].join('\n'),
        textEn: [
          'Nana said, Tell us Grandpa about the jasmine pot and Uncle Mahmoud!',
          'Grandpa Hussam Al-Zahid said, Our neighbor Uncle Mahmoud is a dear elderly man who sits on his balcony every morning reading Quran, watering his plants, and smiling at us.',
          'Mira said, But he hasn’t come down for three days, Grandpa, and his flowers looked a little droopy.',
          'Grandpa Hussam Al-Zahid said, His knee has been aching, Mira, so the doctor told him to rest at home.',
          'Lolo said, Then we should make him a lovely surprise so he knows how much we care!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'فريق الياسمين السعيد',
        chapterTitleEn: 'The Happy Jasmine Team',
        textAr: [
          'جدو حسام الزاهد قال، كل واحد منكم جاب فكرة أحلى من التانية: نانا وميرا زرعوا شتلة ياسمين بيضا ريحتها تجنن في أصيص ملون.',
          'ديدو قال، وأنا وميمو لونّا كارت كبير وكتبنا عليه «ألف سلامة عليك يا عم محمود، إحنا بنحبك».',
          'إيمي قالت، ولولو جابت طبق تمر حلو من عند ماما عشان نأخده معانا وإحنا بنزوره.',
          'جدو حسام الزاهد قال، وزيارة المريض وإكرام الجار الكبير من أحب الأعمال عند ربنا يا حبايبي.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Every one of you came up with a wonderful idea: Nana and Mira planted a fragrant white jasmine cutting in a painted clay pot.',
          'Dido said, And Mimo and I colored a big card that said: "Get well soon Uncle Mahmoud, we love you!"',
          'Emy said, And Lolo brought a plate of sweet dates from Mom to take along when we visited.',
          'Grandpa Hussam Al-Zahid said, Visiting the sick and honoring an elderly neighbor are among the deeds Allah loves most, my darlings.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'تك تك... مفاجأة يا عم محمود!',
        chapterTitleEn: 'Knock Knock... Surprise!',
        textAr: [
          'جدو حسام الزاهد قال، خبطنا بالراحة على باب عم محمود... وأول ما فتح وشافكم واقفين شايلين الياسمين والكارت والتمر، عينيه دمّعت من الفرحة!',
          'لولو قالت، ضحك وقال: إنتوا جبتوا لي الربيع لحد عندي يا براعم الزاهد!',
          'ميمو قال، وبعدين استأذناه وسقينا له كل الزرع اللي في البلكونة ونضفنا الورق الناشف.',
          'جدو حسام الزاهد قال، وقعدنا معاه ربع ساعة بس عشان ما نتعبوش، وحكى لنا حكاية حلوة من أيام زمان.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, We knocked softly on Uncle Mahmoud’s door—and the moment he saw all six of you holding the jasmine, the card, and the dates, his eyes filled with happy tears!',
          'Lolo said, He laughed and said: You brought springtime right to my doorstep, Al-Zahid Buds!',
          'Mimo said, Then we asked permission to water every single plant on his balcony and tidy the dry leaves.',
          'Grandpa Hussam Al-Zahid said, And we stayed just fifteen sweet minutes so he wouldn’t get tired, listening to a warm story from his youth.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'دعوة الجار الكبير بركة',
        chapterTitleEn: 'An Elder’s Blessing',
        textAr: [
          'جدو حسام الزاهد قال، وإحنا نازلين عم محمود رفع إيده للسما ودعا لكل واحد فيكم بالاسم.',
          'ميرا قالت، حسيت إن البيت كله بقى منوّر بريحة الياسمين والدعوة الحلوة.',
          'جدو حسام الزاهد قال، سيدنا النبي ﷺ وصانا بالجار وباحترام الكبير وقال إن اللي يرحم الصغير ويوقّر الكبير ده من أحباب النبي ﷺ.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, As we walked out, Uncle Mahmoud raised his hands and prayed for each one of you by name.',
          'Mira said, It felt like the whole building glowed with jasmine scent and kind prayers.',
          'Grandpa Hussam Al-Zahid said, Prophet Muhammad ﷺ taught us to honor our neighbors and respect our elders with love.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'نانا قالت، كل أسبوع هنسأل على جيراننا الكبار ونساعدهم.',
          'ديدو قال، زيارة المريض بتفرح قلبه أوي وتخليه يخف أسرع.',
          'لولو قالت، كلمة حلوة أو وردة صغيرة بتعمل فرق كبير أوي.',
          'ميمو قال، جدو... إنت فاكر اليوم اللي النور قطع فيه وكل الموبايلات والتليفزيونات طفت في البيت وعملنا فيه أحلى مغامرة؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة اليوم اللي كل الشاشات طفت فيه، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Nana said, Every week we will check on our elderly neighbors and help them.',
          'Dido said, Visiting someone who is unwell cheers their heart and helps them heal faster.',
          'Lolo said, A kind word or a tiny flower makes a huge difference.',
          'Mimo said, Grandpa... remember the day the power went out, every phone and screen shut off, and we had the best adventure ever?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the day all the screens went dark... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'مين من جيراننا أو قرايبنا الكبار نقدر نطمن عليه النهاردة ونفرح قلبه؟',
    grandpaQuestionEn: 'Which elderly relative or neighbor can we check on and cheer up today?',
    heartSparkAr: 'إكرام الكبير والسؤال عن الجار بيدخل السرور على القلوب وبيجيب دعوات كلها بركة.',
    heartSparkEn: 'Honoring elders and caring for neighbors fills homes with joy and heartfelt blessings.',
    nextStoryId: 'tale-08-screen-detective',
    nextStoryLabelAr: 'الحدوتة الجاية: اليوم الذي انطفأت فيه كل الشاشات!',
    nextStoryLabelEn: 'Next Tale: The Day Every Screen Went Dark!',
    keywords: ['الجار', 'الياسمين', 'بر الكبار', 'عم محمود', 'جدو حسام', 'jasmine', 'neighbor'],
  },

  // =========================================================================
  // 11. مغامرة اليوم الذي انطفأت فيه كل الشاشات!
  // =========================================================================
  {
    id: 'tale-08-screen-detective',
    order: 11,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'تنظيم الوقت والانتباه',
    valueBadgeEn: 'Focus & Wise Time',
    title: {
      ar: 'حدوتة اليوم اللي كل الشاشات طفت فيه!',
      en: 'The Day Every Screen Went Dark!',
      es: '¡El día que se apagaron todas las pantallas!',
      fr: 'Le jour où tous les écrans se sont éteints !',
      nl: 'De dag dat alle schermen uitgingen!',
      de: 'Der Tag, an dem alle Bildschirme ausgingen!',
      tr: 'Tüm Ekranların Kapandığı Gün!',
      id: 'Hari Ketika Semua Layar Padam!',
      it: 'Il giorno in cui tutti gli schermi si spensero!',
    },
    teaserAr:
      'الواي فاي والتابلت والتليفزيون كلهم فصلوا فجأة! في الأول الأطفال افتكروا اليوم هيبقى ممل... بس اكتشفوا لعبة حقيقية أحلى من ألف شاشة!',
    teaserEn:
      'Wi-Fi, tablets, and TV all went dark at once! At first the kids feared a boring evening—until they discovered an adventure brighter than any screen!',
    chapters: [
      {
        chapterTitleAr: 'تِك... كل الشاشات طفت!',
        chapterTitleEn: 'Click... All Screens Off!',
        textAr: [
          'ميمو قال، احكيلنا يا جدو يوم ما كل الشاشات طفت في البيت!',
          'جدو حسام الزاهد قال، يومها كان كل واحد فيكم قاعد ماسك التابلت أو باصص للتليفزيون، والبيت هادي ومحدش بيكلم التاني... وفجأة: «تِك!» الكهربا والواي فاي قطعوا!',
          'ديدو قال، يوووه! يومها قلت: يا خبر إحنا هنعمل إيه دلوقتي؟ هنزهق أوي!',
          'إيمي قالت، وأنا قلت إن اللعبة بتاعتي وقفت في نص المرحلة!',
          'جدو حسام الزاهد ابتسم وقال، لكن أنا جبت الفانوس الشحن وقلتلكم: النهاردة هنعمل «تحدي المحققين في العالم الحقيقي»!',
        ].join('\n'),
        textEn: [
          'Mimo said, Tell us Grandpa about the day all the screens went off!',
          'Grandpa Hussam Al-Zahid said, That evening everyone was glued to a tablet or TV and nobody was talking to each other—when suddenly: CLICK! The electricity and Wi-Fi went out!',
          'Dido said, Oh yeah! I groaned: What are we going to do now? We will be so bored!',
          'Emy said, And my game froze right in the middle of a level!',
          'Grandpa Hussam Al-Zahid smiled and said, So I brought out the lantern and told you: Tonight we play "Real-World Detectives"!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'لعبة الظلال وصندوق الكنز',
        chapterTitleEn: 'Shadow Puppets and the Treasure Box',
        textAr: [
          'جدو حسام الزاهد قال، حطينا الفانوس على الترابيزة، وبدأنا نعمل بإيدينا على الحيطة أشكال عصفورة وأرنب وجمل بظل إيدينا، وكلنا بنضحك من قلبنا!',
          'لولو قالت، أنا عملت أرنب ودانه طويلة أوي يا جدو وضحكنا لحد ما بطننا وجعتنا!',
          'نانا قالت، وبعديها طلعنا ورق وألوان ورسمنا خريطة كنز في الصالة عشان ميمو وديدو يدوروا على طبق الفشار!',
          'ميرا قالت، ونسينا التابلت والموبايل خالص وما حسّيناش بالوقت!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, We set the lantern on the table and made shadow puppets on the wall—a bird, a rabbit, and a camel—laughing from the bottom of our hearts!',
          'Lolo said, I made a rabbit with super long ears and we laughed until our tummies hurt!',
          'Nana said, Then we drew a real treasure map of the living room so Mimo and Dido could hunt for the popcorn bowl!',
          'Mira said, We completely forgot about tablets and phones—time flew by!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'المفاجأة لما النور رجع',
        chapterTitleEn: 'The Surprise When Power Returned',
        textAr: [
          'جدو حسام الزاهد قال، بعد ساعتين النور رجع تاني والواي فاي اشتغل... عارفين حصل إيه؟',
          'ديدو قال، محدش فينا قام يجري على الشاشة! كلنا قلنا: لأ يا جدو خلينا نكمل لعبتنا مع بعض!',
          'جدو حسام الزاهد قال، الشاشات أداة حلوة لو استخدمناها بالنظام عشان نتعلم، لكن لو سيبناها تسرق وقتنا بتسرق الضحكة الحلوة واللعب مع العيلة.',
          'إيمي قالت، عشان كده اتفقنا نعمل «ساعة بدون شاشات» كل يوم بالليل!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Two hours later the lights and Wi-Fi popped back on—and do you remember what happened?',
          'Dido said, None of us ran back to a screen! We all shouted: No Grandpa, let’s keep playing together!',
          'Grandpa Hussam Al-Zahid said, Screens are helpful tools when used wisely for learning, but if they steal all our hours, they steal real laughter with family.',
          'Emy said, That is why we started our daily "Screen-Free Hour" every evening!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'قاعدة الوقت الذهبي',
        chapterTitleEn: 'The Golden Time Rule',
        textAr: [
          'جدو حسام الزاهد قال، الوقت ده أغلى هدية ربنا ادهالنا، والشاطر هو اللي يتحكم في الشاشة مش الشاشة هي اللي تتحكم فيه.',
          'ميمو قال، صح يا جدو! وقت للمذاكرة، ووقت للعب الحقيقي مع صحابي، ووقت صغير ومنظم للتابلت.',
          'نانا قالت، وعينينا كمان بترتاح لما نبعد عن الشاشات قبل النوم.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Time is one of Allah’s greatest gifts—the smart hero stays in charge of the screen instead of letting the screen boss them around.',
          'Mimo said, True Grandpa! Time for study, time for real play, and a short tidy time for the tablet.',
          'Nana said, And our eyes feel so much calmer when we put screens away before bedtime.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ديدو قال، اللعب مع أخواتي وجدو أحلى بمليون مرة من القعدة قدام الشاشة.',
          'ميرا قالت، وأنا هقفل الشاشات بدري قبل النوم عشان أنام مرتاحة.',
          'لولو قالت، بس يا جدو... إيه البوصلة النحاس الصغيرة اللي في جيبك دي؟ دي اللي صاحبتها وعدت ترجعها تحت المطرة؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حكاية البوصلة والوعد اللي صمد تحت المطرة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Dido said, Playing with my cousins and Grandpa is a million times more fun than staring at a screen.',
          'Mira said, And I will turn off screens early so I sleep peacefully.',
          'Lolo said, Wait Grandpa... what is that little brass compass in your pocket? Is it the one from the promise kept in the rain?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the brass compass and the promise kept in the rain... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه أحلى لعبة حقيقية تحب نلعبها مع بعض النهاردة من غير أي شاشات؟',
    grandpaQuestionEn: 'What real-life game would you love to play together today with zero screens?',
    heartSparkAr: 'أنت البطل اللي بيتحكم في الشاشة مش العكس، والوقت الحقيقي مع العيلة أجمل كنز.',
    heartSparkEn: 'You stay the boss of your screen—real moments with family are the brightest treasure.',
    nextStoryId: 'tale-09-borrowed-compass',
    nextStoryLabelAr: 'الحدوتة الجاية: الوعد الذي صمد تحت المطر',
    nextStoryLabelEn: 'Next Tale: The Promise Kept in the Rain',
    keywords: ['الشاشات', 'تنظيم الوقت', 'الموبايل', 'ميمو', 'جدو حسام', 'screens', 'time'],
  },

  // =========================================================================
  // 12. الوعد الذي صمد تحت المطر الخفيف
  // =========================================================================
  {
    id: 'tale-09-borrowed-compass',
    order: 12,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'الوفاء بالوعد',
    valueBadgeEn: 'Keeping Promises',
    title: {
      ar: 'حدوتة البوصلة والوعد اللي صمد تحت المطرة',
      en: 'The Borrowed Compass and the Promise in the Rain',
      es: 'La brújula prestada y la promesa bajo la lluvia',
      fr: 'La boussole et la promesse sous la pluie',
      nl: 'Het kompas en de belofte in de regen',
      de: 'Der Kompass und das Versprechen im Regen',
      tr: 'Ödünç Pusula ve Yağmur Altındaki Söz',
      id: 'Kompas Pinjaman dan Janji di Bawah Hujan',
      it: 'La bussola e la promessa sotto la pioggia',
    },
    teaserAr:
      'لولو استلفت بوصلة صاحبتها ووعدتها ترجعها الساعة خمسة بالظبط... وفجأة المطرة نزلت! يا ترى هتأجل الوعد ولا توفي بيه؟',
    teaserEn:
      'Lolo borrowed her friend’s compass and promised to return it at five o’clock sharp—then rain began to fall! Will she keep her word?',
    chapters: [
      {
        chapterTitleAr: 'بوصلة الكشافة ووعد الساعة خمسة',
        chapterTitleEn: 'The Scout Compass and the Five O’Clock Promise',
        textAr: [
          'لولو قالت، احكيلنا يا جدو حكاية البوصلة والوعد اللي تحت المطرة!',
          'جدو حسام الزاهد قال، يوم جمعة لولو كانت بتعمل مشروع الجغرافيا عن اتجاه القبلة، فاستلفت بوصلة نحاس حلوة من صاحبتها سارة، ووعدتها: هرجعهالك النهاردة الساعة خمسة بالظبط يا سارة عشان رحلتك بكرة الصبح.',
          'نانا قالت، لولو دايماً منظمة وبتحب تحافظ على حاجة صحابها.',
          'جدو حسام الزاهد قال، خلّصت المشروع فعلاً قبل الساعة خمسة، بس وهي لابسة عشان تنزل، السما غيّمت والمطرة بدأت تنزل رذاذ خفيف!',
        ].join('\n'),
        textEn: [
          'Lolo said, Tell us Grandpa the story of the compass and the promise in the rain!',
          'Grandpa Hussam Al-Zahid said, One Friday Lolo was making a geography project about the Qiblah direction, so she borrowed a brass compass from her friend Sara and promised: I will bring it back at five o’clock sharp for your trip tomorrow morning.',
          'Nana said, Lolo is always so careful with her friends’ things.',
          'Grandpa Hussam Al-Zahid said, She finished her project right on time—but just as she got ready to go, clouds rolled in and light rain started falling!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كسل بسيط ولا وفاء بالوعد؟',
        chapterTitleEn: 'An Easy Delay or a Kept Word?',
        textAr: [
          'ديدو قال، طب ما كانت تستنى لبكرة الصبح يا جدو؟ الجو بيمطر!',
          'جدو حسام الزاهد قال، ده بالظبط اللي جه في بالها ثانية واحدة، لكن افتكرت إن سارة عندها رحلة الفجر وهتكون قلقانة ومستنية البوصلة في ميعادها.',
          'لولو قالت، والوعد عند المسلم أمانة كبيرة يا جدو، ربنا قال: «وأوفوا بالعهد»!',
          'جدو حسام الزاهد ابتسم وقال، برافو عليكي يا لولو! لبست الجاكيت ومسكت الشمسية معايا، ومشينا لحد بيت سارة الساعة خمسة إلا دقيقتين بالظبط!',
        ].join('\n'),
        textEn: [
          'Dido said, Couldn’t she just wait until tomorrow morning, Grandpa? It was raining!',
          'Grandpa Hussam Al-Zahid said, That thought crossed her mind for a second—until she remembered Sara’s early trip and how worried Sara would be waiting for her compass.',
          'Lolo said, And a promise is a sacred trust, Grandpa—Allah tells us to fulfill our covenants!',
          'Grandpa Hussam Al-Zahid smiled and said, Well done, Lolo! She put on her raincoat, grabbed an umbrella with me, and we reached Sara’s door at two minutes to five!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'فرحة سارة على الباب',
        chapterTitleEn: 'Sara’s Joy at the Door',
        textAr: [
          'جدو حسام الزاهد قال، أول ما سارة فتحت الباب شافت لولو جاية بالشمسية والبوصلة نضيفة في علبتها، فرحت أوي وقالت: ما كنتش مصدقة إنك هتيجي في المطرة! إنتي أصدق صديقة في الدنيا!',
          'ميرا قالت، شفتي يا لولو؟ كلمة «بوعدك» بقت لها قيمة كبيرة أوي عند صحابك.',
          'ميمو قال، واللي بيوفي بوعده الناس كلها بتثق فيه وتحترمه.',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, The instant Sara opened the door and saw Lolo under the umbrella holding the shiny compass in its box, she beamed: I can’t believe you came in the rain! You are the truest friend in the world!',
          'Mira said, See, Lolo? When you say "I promise," your friends know your word is gold.',
          'Mimo said, Everybody trusts and respects someone who keeps their word.',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'درس الكلمة الصادقة',
        chapterTitleEn: 'The Lesson of a True Word',
        textAr: [
          'جدو حسام الزاهد قال، الكلمة اللي بتطلع من لساننا زي البوصلة يا ولاد... لو وفّينا بيها بتودينا دايماً للخير والثقة، ولو ما نقدرش نعمل حاجة نقول من الأول بكل أدب «إن شاء الله هحاول».',
          'إيمي قالت، يعني ما نوعدش بحاجة غير وإحنا ناويين نعملها بجد!',
          'جدو حسام الزاهد قال، بالظبط يا إيمي يا شاطرة!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Our spoken word is like a compass, kids—when we keep it, it always points to trust and goodness; and if we aren’t sure, we politely say "InshaAllah I will try."',
          'Emy said, So we never make a promise unless we truly mean to keep it!',
          'Grandpa Hussam Al-Zahid said, Exactly, clever Emy!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'اتعلمنا إيه وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'لولو قالت، لما أوعد حد بحاجة لازم أعملها في ميعادها.',
          'ديدو قال، وأنا لو استلفت لعبة من صاحبي هرجعها سليمة ونضيفة.',
          'نانا قالت، الوفاء بالوعد من أخلاق الأنبياء والصحابة.',
          'ميرا قالت، جدو... إيه البرطمان الزجاج اللي كله نجوم ورقية ده اللي في أوضة نانا؟',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى سر برطمان النجوم المضيئة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Lolo said, Whenever I promise someone something, I will keep it right on time.',
          'Dido said, And if I borrow a friend’s toy, I will return it clean and safe.',
          'Nana said, Keeping promises is the way of the Prophets.',
          'Mira said, Grandpa... what is that glass jar full of glowing paper stars in Nana’s room?',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the secret of the Glowing Star Jar... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'هل في وعد وعدته لماما أو بابا أو صاحبك تقدر توفي بيه النهاردة؟',
    grandpaQuestionEn: 'Is there a promise you made to Mom, Dad, or a friend that you can proudly keep today?',
    heartSparkAr: 'كلمة المؤمن أمانة غالية، والوفاء بالوعد بيزرع الثقة والمحبة في كل القلوب.',
    heartSparkEn: 'A believer’s word is precious gold—keeping promises plants trust and love everywhere.',
    nextStoryId: 'tale-10-thankful-jar',
    nextStoryLabelAr: 'الحدوتة الجاية: سرّ برطمان النجوم المضيئة',
    nextStoryLabelEn: 'Next Tale: The Secret of the Glowing Star Jar',
    keywords: ['الوعد', 'البوصلة', 'لولو', 'جدو حسام', 'العهد', 'promise', 'compass'],
  },

  // =========================================================================
  // 13. سرّ برطمان النجوم المضيئة
  // =========================================================================
  {
    id: 'tale-10-thankful-jar',
    order: 13,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'الشكر والرضا',
    valueBadgeEn: 'Gratitude & Joy',
    title: {
      ar: 'حدوتة سرّ برطمان النجوم المضيئة',
      en: 'The Secret of the Glowing Star Jar',
      es: 'El secreto del frasco de estrellas brillantes',
      fr: 'Le secret du bocal d’étoiles lumineuses',
      nl: 'Het geheim van de gloeiende sterrenpot',
      de: 'Das Geheimnis des leuchtenden Sternenglases',
      tr: 'Parlayan Yıldız Kavanozunun Sırrı',
      id: 'Rahasia Toples Bintang Bercahaya',
      it: 'Il segreto del barattolo di stelle',
    },
    teaserAr:
      'ميرا كانت زعلانة عشان لعبة صحبتها أكبر من لعبتها... فجدو حسام جاب لها برطمان فاضي وقالها نجمّع فيه كل يوم نجمة شكر، وحصلت معجزة جميلة!',
    teaserEn:
      'Mira felt sad because her friend had a bigger toy—so Grandpa Hussam gave her an empty glass jar to collect one glowing thankfulness star every evening!',
    chapters: [
      {
        chapterTitleAr: 'سحابة الزعل الصغيرة',
        chapterTitleEn: 'A Little Cloud of Grumpiness',
        textAr: [
          'ميرا قالت، يلا يا جدو احكيلهم سر برطمان النجوم اللي بقى عندي في الأوضة!',
          'جدو حسام الزاهد قال، في يوم ميرا رجعت من النادي زعلانة شوية وبتقول: ليه صاحبتي عندها عجلة جديدة وأنا لسه عجلتي قديمة؟ وليه أوضتها أكبر من أوضتي؟',
          'لولو قالت، أحياناً فعلاً بنبص للي عند غيرنا وننسى الحاجات الحلوة اللي عندنا يا جدو.',
          'جدو حسام الزاهد قال، وقتها جبت لميرا برطمان زجاج فاضي وشوية ورق أصفر على شكل نجوم وقلت لها: تعالي نعمل تجربة سحرية لمدة أسبوع واحد!',
        ].join('\n'),
        textEn: [
          'Mira said, Come on Grandpa, tell everyone the secret of the Star Jar in my room!',
          'Grandpa Hussam Al-Zahid said, One day Mira came home from the club feeling gloomy: Why does my friend have a brand-new bike while mine is older, and why is her room bigger?',
          'Lolo said, Sometimes we really do stare at what others have and forget our own blessings, Grandpa.',
          'Grandpa Hussam Al-Zahid said, So I handed Mira an empty glass jar and yellow star-shaped slips of paper and said: Let’s try a magical experiment for one week!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كل يوم نجمة «الحمد لله»',
        chapterTitleEn: 'One Alhamdulillah Star Every Day',
        textAr: [
          'إيمي قالت، والتجربة دي كانت إيه يا جدو؟',
          'جدو حسام الزاهد قال، كل يوم قبل النوم، ميرا تكتب على نجمة صفرا نعمة حلوة حصلت لها النهاردة وتقول «الحمد لله» وتحطها جوه البرطمان.',
          'ميرا قالت، أول يوم كتبت: الحمد لله إن ماما عملتلي كيكة بالشوكولاتة! تاني يوم: الحمد لله إني بشوف وبسمع وبجري وبضحك! تالت يوم: الحمد لله إن عندي جدو وصحاب زي العسل!',
          'ديدو قال، الله! ده البرطمان كده هيتملي نجوم بسرعة أوي!',
        ].join('\n'),
        textEn: [
          'Emy said, What was the experiment, Grandpa?',
          'Grandpa Hussam Al-Zahid said, Every night before bed, Mira wrote one blessing from her day on a yellow star, said "Alhamdulillah," and dropped it inside the jar.',
          'Mira said, Day one: Alhamdulillah Mom baked chocolate cake! Day two: Alhamdulillah I can see, hear, run, and laugh! Day three: Alhamdulillah I have Grandpa and the sweetest friends!',
          'Dido said, Wow! That jar must fill up with stars so fast!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'البرطمان المنوّر بالرضا',
        chapterTitleEn: 'A Jar Glowing with Gratitude',
        textAr: [
          'جدو حسام الزاهد قال، بعد أسبوع واحد بس، ميرا بصت للبرطمان لقته مليان نجوم بتلمع، وضحكت وقالتلي: يا جدو أنا طلع عندي نعم كتير أوي أكتر ما كنت فاكرة!',
          'نانا قالت، وربنا وعدنا في القرآن: «لئن شكرتم لأزيدنكم»!',
          'جدو حسام الزاهد قال، صح يا نانا! القلب الشاكر دايماً مبسوط وراضي، والزعل ما بيلاقيش مكان يدخل فيه.',
          'ميمو قال، أنا كمان عايز أعمل برطمان نجوم النهاردة يا جدو!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Just one week later, Mira looked at her jar brimming with bright stars and laughed: Grandpa, I have so many more blessings than I ever realized!',
          'Nana said, And Allah promised us in the Quran: "If you are grateful, I will surely increase you!"',
          'Grandpa Hussam Al-Zahid said, Right, Nana! A grateful heart stays bright and content, leaving no room for gloom.',
          'Mimo said, I want to make my own Star Jar today too, Grandpa!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'نجمة لكل واحد فينا',
        chapterTitleEn: 'A Star for Each of Us',
        textAr: [
          'جدو حسام الزاهد قال، يلا كل واحد يقول نعمة واحدة دلوقتي يقول عليها الحمد لله!',
          'ديدو قال، الحمد لله على صحتنا وعيلتنا!',
          'لولو قالت، الحمد لله على أصحابنا الحلوين!',
          'إيمي قالت، الحمد لله على حواديت جدو حسام!',
        ].join('\n'),
        textEn: [
          'Grandpa Hussam Al-Zahid said, Come on, each of you name one blessing right now and say Alhamdulillah!',
          'Dido said, Alhamdulillah for our health and our family!',
          'Lolo said, Alhamdulillah for our wonderful friends!',
          'Emy said, Alhamdulillah for Grandpa Hussam’s stories!',
        ].join('\n'),
      },
      {
        chapterTitleAr: 'كلام الشاطرين وتشويق الحدوتة الجاية',
        chapterTitleEn: 'Lessons & Next Story Teaser',
        textAr: [
          'ميرا قالت، الشكر والرضا بيخلوا أي يوم عادي يبقى عيد!',
          'نانا قالت، مش هبص للي عند غيري وهحمد ربنا على نعمه.',
          'ميمو قال، جدو... بص كده على طرف الشباك! في عنكبوت صغنن خالص الهوا هدم بيته ولسه بيبنيه تاني من الأول!',
          'جدو حسام الزاهد ابتسم وقال، نكبر بالعلم ونحلو بالأخلاق وتوتة توتة خلصت الحدوتة... أما بقى حدوتة العنكبوت الصغير «حرير» والريح اللي هدمت بيته ٣ مرات، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
        ].join('\n'),
        textEn: [
          'Mira said, Gratitude turns any ordinary day into a celebration!',
          'Nana said, I won’t compare myself to others—I will thank Allah for His gifts.',
          'Mimo said, Grandpa... look at the corner of the window! A tiny spider’s web just blew down and he is already rebuilding it from scratch!',
          'Grandpa Hussam Al-Zahid smiled and said, Growing with knowledge and shining with good character—and that ends our tale! As for the little spider Hareer whose web blew down three times... I will tell you that one next time!',
        ].join('\n'),
      },
    ],
    grandpaQuestionAr: 'إيه أجمل ٣ نعم حصلتلك النهاردة وتحب تكتبهم في برطمان الشكر وتقول عليهم الحمد لله؟',
    grandpaQuestionEn: 'What three lovely blessings happened today that you would drop into your Gratitude Jar?',
    heartSparkAr: 'الشكر والرضا بيخلوا قلبنا ينوّر بالنجوم، ومن شكر الله زاده من خيره وبركته.',
    heartSparkEn: 'Gratitude fills the heart with glowing stars—whoever thanks Allah receives even more joy and blessing.',
    nextStoryId: 'tale-13-patient-spider',
    nextStoryLabelAr: 'الحدوتة الجاية: العنكبوت الصغير «حرير» والريح',
    nextStoryLabelEn: 'Next Tale: Little Spider Hareer and the Wind',
    keywords: ['الشكر', 'الرضا', 'برطمان النجوم', 'ميرا', 'جدو حسام', 'gratitude', 'stars'],
  },
];
