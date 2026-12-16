import type { BedtimeTaleItem } from './budsBedtimeTalesData';

/**
 * Shelf 3: حواديت الإذاعة الدافئة — قصص بطابع طفولي وقلب إيماني (9 Full 5-Chapter Audio-Drama Stories)
 * Inspired by warm classic family storytelling radio — 100% song-free, dramatic, child-friendly stories
 * whose outer world is playful everyday adventure while their heart & deeds are deeply Islamic.
 */
export const BEDTIME_TALES_PART3_RADIO_DRAMA: BedtimeTaleItem[] = [
  {
    id: 'tale-20-secret-bread-basket',
    order: 20,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'صدقة السرّ ولطف الإخفاء',
    valueBadgeEn: 'Secret Charity & Tact',
    title: {
      ar: 'لغز سلة الخبز الدافئ عند الفجر في حارة الياسمين',
      en: 'The Mystery of the Warm Dawn Bread Basket on Jasmine Lane',
      es: 'El misterio de la cesta de pan al amanecer',
      fr: 'Le mystère du panier de pain chaud à l’aube',
      nl: 'Het mysterie van de warme broodmand bij zonsopgang',
      de: 'Das Geheimnis des warmen Brotkorbs im Morgengrauen',
      tr: 'Yasemin Sokağı’ndaki Sıcak Ekmek Sepetinin Sırrı',
      id: 'Misteri Keranjang Roti Hangat di Waktu Subuh',
      it: 'Il mistero del cestino di pane caldo all’alba',
    },
    teaserAr:
      'كل فجر تجد أرملة الحارة العجوز سلة خبز طازج معلّقة على بابها ولا أحد يعرف من يضعها! يقرّر الصبي الفضولي «آدم» أن يكشف سرّ الفاعل المجهول...',
    teaserEn:
      'Every dawn, an elderly widow finds a basket of warm bread on her doorknob and nobody knows who leaves it! Curious young Adam decides to solve the mystery...',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: رائحة الخبز واللغز الصباحي',
        chapterTitleEn: 'Chapter 1: Fresh Bread Aroma and a Morning Mystery',
        textAr:
          'في حارة الياسمين الهادئة ذات المشربيات الخشبية الجميلة، كان هناك لغز لطيف يتحدث عنه الجميع همساً: كل يوم قبل أن تشرق الشمس، كانت الحاجة «أمّ سعيد» العجوز تفتح بابها فتجد سلة صغيرة فيها رغيفان ساخنان وقطعة جبن أبيض وثمرتان من التين، بلا اسم ولا رسالة! تساءل آدم ذو السنوات التسع بحماس المحققين: «من يكون صاحب سلة الفجر يا ترى؟»',
        textEn:
          'On quiet Jasmine Lane with its carved wooden balconies, everyone whispered about a lovely mystery: every single morning before sunrise, elderly Um Saeed opened her door to find a little basket holding two warm loaves, fresh white cheese, and two figs—with no name and no note! Nine-year-old Adam wondered like a young detective: "Who on earth is the Dawn Basket Hero?"',
      },
      {
        chapterTitleAr: 'الفصل الثاني: خطة المراقبة من نافذة الشرفة',
        chapterTitleEn: 'Chapter 2: Watching from the Balcony Window',
        textAr:
          'في صباح الجمعة، استيقظ آدم مبكراً مع والده لصلاة الفجر، وبعد أن عاد إلى البيت جلس عند نافذة المشربية يراقب الحارة الهادئة تحت النور الأزرق الخفيف. مرّت خمس دقائق، ثم عشر... وفجأة سمع خطوات خفيفة جداً تشبه مشي القطط على الحجر! حبس آدم أنفاسه ونظر بتركيز شديد.',
        textEn:
          'On Friday morning, Adam woke early with his father for Fajr prayer. Back home, he perched by the carved lattice window overlooking the calm blue twilight lane. Five minutes passed, then ten—and suddenly soft footsteps padded gently along the cobblestones! Holding his breath, Adam leaned closer.',
      },
      {
        chapterTitleAr: 'الفصل الثالث: المفاجأة التي لم يتوقّعها آدم',
        chapterTitleEn: 'Chapter 3: The Surprise Adam Never Expected',
        textAr:
          'لم يكن الفاعل تاجراً غنياً كما ظنّ آدم! بل كان العمّ «سالم» الخباز البسيط صاحب الفرن الصغير في آخر الشارع، ومعه ابنه الصغير «بلال» يحمل السلة برفق! علّق بلال السلة بهدوء شديد على مقبض الباب دون أن يُصدر صوتاً، ثم أشار له والده بابتسامة صامتة أن يسرعا بالعودة قبل أن يراهما أحد!',
        textEn:
          'It wasn’t a wealthy merchant at all! It was humble Uncle Salim, the owner of the tiny corner bakery, walking quietly beside his young son Bilal! Bilal gently hooked the warm basket onto the doorknob without making a sound, and his father signaled softly with a smile so they could slip away before anyone saw them!',
      },
      {
        chapterTitleAr: 'الفصل الرابع: لماذا يهربان من الشكر؟',
        chapterTitleEn: 'Chapter 4: Why Hide from Being Thanked?',
        textAr:
          'بعد الظهر، ذهب آدم إلى المخبز ليشتري الخبز، فهمس لصديقه بلال بدهشة: «لقد رأيتك فجراً! لماذا لا تخبرون الحاجة أمّ سعيد لتشكركم ويمدحكم أهل الحارة؟». ابتسم العمّ سالم وهو يُخرج الأرغفة الذهبية من الفرن وقال بهدوء: «يا بني، لو عرف الناس لشكَرونا وخجلت أمّ سعيد، أما حين نخفيها فالحاجة تأكل بكرامة، ويبقى السرّ جميلاً بيننا وبين الله وحده!»',
        textEn:
          'That afternoon at the bakery, Adam whispered to Bilal in amazement: "I saw you at dawn! Why don’t you tell Um Saeed so she can thank you and everyone can praise you?" Uncle Salim smiled as he slid golden loaves from the oven: "My son, if everyone knew, people would praise us and Um Saeed might feel shy. When we keep it secret, she eats with full dignity, and the secret stays sweet between us and Allah alone!"',
      },
      {
        chapterTitleAr: 'الفصل الخامس: شريك جديد في سرّ الفجر',
        chapterTitleEn: 'Chapter 5: A New Partner in the Dawn Secret',
        textAr:
          'أعجب آدم بهذا السرّ العجيب، فطلب من والده في المساء أن يشارك بلال أحياناً بوضع باقة نعناع أو برتقالة حلوة داخل السلة دون أن يعلم أحد. ونام آدم تلك الليلة وهو يشعر لأول مرة بحلاوة أن يكون له «سرّ خير» لا يعلمه إلا ربّ السماوات والأرض.',
        textEn:
          'Adam was so moved by this quiet beauty that he asked his father if he could sometimes tuck a sweet orange or sprig of mint into the basket too—strictly in secret! That night, Adam fell asleep tasting for the first time the joy of having a "goodness secret" known only to Allah.',
      },
    ],
    grandpaQuestionAr: 'ما الذي يجعل «سرّ الخير» الذي لا يعرفه إلا الله أمتع وأجمل في القلب من مدح الناس؟',
    grandpaQuestionEn: 'What makes a "secret kind deed" known only to Allah feel even sweeter than getting applause?',
    heartSparkAr: 'أجمل الحسنات ما أُخفيَت حباً لله وحفظاً لكرامة الناس؛ فتُضيء القلب بنور خفيّ لا ينطفئ.',
    heartSparkEn: 'The brightest good deeds are hidden out of love for Allah and respect for people’s dignity.',
    keywords: ['صدقة السر', 'الخبز', 'الإخلاص', 'الإذاعة', 'حارة', 'secret charity', 'bread', 'sincerity'],
  },
  {
    id: 'tale-21-clay-coin-bank',
    order: 21,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'حبّ الإنفاق والزكاة',
    valueBadgeEn: 'Joy of Giving & Zakah',
    title: {
      ar: 'حصّالة الفخار الملونة وصندوق القرية الشتوي',
      en: 'The Painted Clay Bank and the Winter Warmth Chest',
      es: 'La alcancía de barro y el cofre de invierno',
      fr: 'La tirelire en argile et le coffre d’hiver',
      nl: 'De beschilderde spaarpot en de winterkist',
      de: 'Die bunte Tonspardose und die Winterkiste',
      tr: 'Boyalı Toprak Kumbara ve Kış Sandığı',
      id: 'Celengan Tanah Liat dan Peti Hangat Musim Dingin',
      it: 'Il salvadanaio di terracotta e il baule d’inverno',
    },
    teaserAr:
      'جمعت الطفلة «حنين» نقودها أربعة أشهر لتشتري لعبة القطار المضيء... لكن ريح الشتاء الباردة تكشف لها استخداماً مدهشاً لربع ما جمعته!',
    teaserEn:
      'Little Haneen saved for four months to buy a glowing toy train—until chilly winter winds show her a heartwarming purpose for a quarter of her savings!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: الحصّالة الزرقاء وحلم القطار',
        chapterTitleEn: 'Chapter 1: The Blue Clay Bank and the Train Dream',
        textAr:
          'على رفّ غرفة «حنين»، وقفت حصّالة فخارية زرقاء مرسوم عليها غيوم بيضاء. كل أسبوع كانت حنين تضع فيها جزءاً من مصروفها وتهزّها بسعادة وهي تسمع رنين العملات يزداد ثقلاً! كان هدفها شراء قطار خشبي جميل بمسار دائري رأتْه في واجهة متجر الألعاب.',
        textEn:
          'On Haneen’s bedroom shelf sat a sky-blue clay coin bank painted with white clouds. Every week she dropped coins inside and shook it happily as the jingle grew heavier! Her goal was a charming wooden train with a circular track she had admired in the toyshop window.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: القفاز الممزّق عند بوابة المدرسة',
        chapterTitleEn: 'Chapter 2: The Worn Mittens at the School Gate',
        textAr:
          'في صباح بارد من شهر ديسمبر، بينما كانت حنين تنتظر الحافلة، لاحظت أن «رامي» — ابن عامل النظافة الطيب الذي يحرس شارع المدرسة — يفرك يديه الصغيرتين بقوة لأن سترته خفيفة وليس لديه قفاز صوفي ولا وشاح يدافئ عنقه في البرد القارس.',
        textEn:
          'One frosty December morning at the school gate, Haneen noticed young Rami—the son of the kind street sweeper—rubbing his cold hands together because his jacket was thin and he had no wool gloves or warm scarf against the biting wind.',
      },
      {
        chapterTitleAr: 'الفصل الثالث: الحيرة بين القطار والوشاح الدافئ',
        chapterTitleEn: 'Chapter 3: Torn Between the Train and Warmth',
        textAr:
          'عادت حنين إلى البيت وفتحت حصّالتها وعدّت نقودها. كان المبلغ يكفي تماماً لشراء القطار الخشبي اليوم! لكنها كلما أغلقت عينيها لتتخيّل القطار يدور، تذكّرت يدي رامي المرتجفتين في البرد! احتارت كثيراً، ثم سألت أباها: «يا أبي، لو اشتريتُ وشاحاً وقفازاً صوفياً دافئاً، سينقص ثمن القطار وسأنتظر شهراً آخر!»',
        textEn:
          'At home, Haneen counted her coins—she had JUST enough to buy the wooden train today! Yet every time she closed her eyes to picture the train spinning around its track, she saw Rami’s chilly red fingers! She sighed to her father: "Dad, if I buy a warm wool scarf and gloves for the school’s Winter Warmth Chest, I won’t have enough for the train today and I’ll have to wait another month!"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: المعادلة العجيبة للبركة',
        chapterTitleEn: 'Chapter 4: The Wonderful Math of Blessing',
        textAr:
          'ابتسم أبوها وقال بهدوء: «القرار لكِ تماماً يا حنين؛ مالكِ من حقّك. لكن جرّبي أن تسألي قلبك: أيّ فرحة ستدوم أطول؟». فكّرت حنين دقيقة واحدة، ثم ابتسمت بقوة وقالت: «القطار ينتظرني في المتجر، أما برد الشتاء فلا ينتظر!». ذهبت مع أمها واشترت وشاحاً أخضر ناعماً وقفازاً دافئاً ووضعتهما في «صندوق دفء الشتاء» بالمدرسة ليُقدّم لرامي بلطف وأناقة.',
        textEn:
          'Her father smiled warmly: "It’s completely your choice, Haneen—it’s your savings. Just ask your heart which joy will last longer." Haneen thought for one quiet minute, then beamed: "The toy train will wait in the shop, but winter cold won’t wait!" She went with her mother, picked out a soft green wool scarf and cozy mittens, and placed them in the school’s Winter Warmth Chest so Rami received them neatly wrapped.',
      },
      {
        chapterTitleAr: 'الفصل الخامس: الدفء الذي عاد مضاعفاً',
        chapterTitleEn: 'Chapter 5: Warmth Returned Twice Over',
        textAr:
          'في اليوم التالي، رأت حنين رامي يركض في ساحة المدرسة مبتسماً بالوشاح الأخضر الدافئ وهو يلوّح بيديه الدافئتين، فشعرت بسعادة أوسع من السماء! وبعد أسبوعين فقط، فازت حنين بجائزة مسابقة القراءة في المدرسة، فكان المبلغ كافياً لشراء القطار الخشبي ومعه عربة إضافية! فعلمت أن المال الذي نُزكّيه ونتصدق منه لا ينقص أبداً، بل يبارك الله فيه أضعافاً.',
        textEn:
          'The next morning, seeing Rami laughing across the playground in his bright green scarf and cozy mittens filled Haneen with a joy wider than the sky! Just two weeks later, Haneen won the school reading prize—and easily bought her wooden train PLUS an extra caboose! She learned firsthand that what we give never shrinks our wealth; Allah blesses and multiplies it.',
      },
    ],
    grandpaQuestionAr: 'ماذا قالت حنين عندما قارنت بين انتظار لعبة القطار وبين برد الشتاء؟',
    grandpaQuestionEn: 'What wise thing did Haneen say when comparing waiting for a toy train with someone feeling cold in winter?',
    heartSparkAr: 'ما نقص مال من صدقة؛ العطاء يدفئ قلوب الآخرين ويفتح أبواب البركة لصاحبه.',
    heartSparkEn: 'Charity never decreases wealth—giving warms other hearts and opens doors of blessing for the giver.',
    keywords: ['الحصالة', 'الزكاة', 'الصدقة', 'الشتاء', 'البركة', 'zakah', 'charity', 'winter', 'giving'],
  },
  {
    id: 'tale-22-stray-kitten-rain',
    order: 22,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'الرحمة بالضعفاء',
    valueBadgeEn: 'Mercy to the Vulnerable',
    title: {
      ar: 'مغامرة «نور» والقطة البرتقالية في ليلة العاصفة',
      en: 'Noor and the Ginger Kitten on the Stormy Night',
      es: 'Noor y el gatito naranja en la noche de tormenta',
      fr: 'Nour et le chaton roux par nuit d’orage',
      nl: 'Noor en het rosse katje in de stormnacht',
      de: 'Noor und das kleine Kätzchen in der Sturmnacht',
      tr: 'Noor ve Fırtınalı Gecedeki Turuncu Kedi',
      id: 'Noor dan Anak Kucing Oranye di Malam Badai',
      it: 'Noor e il gattino rosso nella notte di tempesta',
    },
    teaserAr:
      'مواء ضعيف تحت شجرة الليمون وسط ريح عاصفة ومطر غزير... كيف ينقذ الطفل الشجاع «نور» القطة الصغيرة ويصنع لها بيتاً دافئاً؟',
    teaserEn:
      'A faint meow echoes beneath the lemon tree during a sudden storm—how does brave little Noor rescue the drenched kitten and build her a cozy shelter?',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: صوت رقيق وسط صفير الريح',
        chapterTitleEn: 'Chapter 1: A Tiny Voice Inside the Wind',
        textAr:
          'كانت ليلة خريفية عاصفة، والأمطار تنهمر بغزارة فوق سطوح البيوت. استعدّ «نور» للنوم وتدثّر ببطانيته الصوفية الدافئة، لكنه قبل أن يطفئ المصباح سمع صوتاً رقيقاً متقطعاً يأتي من فناء البيت: «مياو... مياو!». فتح نور الستارة قليلاً فرأى تحت شجرة الليمون قطة برتقالية صغيرة جداً مبللة بالماء ترتجف من البرد!',
        textEn:
          'It was a blustery autumn evening with rain drumming steadily on the rooftops. Noor pulled his warm quilt up to his chin, when right before turning off the lamp he heard a tiny, trembling sound from the courtyard: "Meow... meow!" Peeking past the curtain, he spotted a tiny drenched ginger kitten shivering beneath the lemon tree!',
      },
      {
        chapterTitleAr: 'الفصل الثاني: هل يتركها للصباح أم يتصرف الآن؟',
        chapterTitleEn: 'Chapter 2: Wait Until Morning or Help Right Now?',
        textAr:
          'تردّد نور ثانية واحدة: السرير دافئ والجو بارد جداً في الخارج! لكنه فكّر في القطة الصغيرة التي لا تملك معطفاً ولا بيتاً، وتذكّر قصة الرجل الذي دخل الجنة لأنه سقى كلباً عطشاناً. أسرع نور وأخبر والده بلطف: «يا أبي، هناك قطة صغيرة جداً تحت المطر، هل تساعدني نُنقذها ونصنع لها بيتاً في المدخل المحمي؟»',
        textEn:
          'Noor hesitated for a single second—his bed was so warm and the courtyard so chilly! Yet he pictured the tiny creature with no coat and no roof, remembering the prophetic tale of the person forgiven for giving water to a thirsty animal. Noor hurried to his father: "Dad, there’s a tiny kitten stuck in the rain—will you help me bring her into the dry porch?"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: منشفة دافئة وصندوق كرتون مبطّن',
        chapterTitleEn: 'Chapter 3: A Warm Towel and a Cozy Cardboard House',
        textAr:
          'فرح الأب بقلب ابنه الرحيم، وأمسك المظلة والمصباح اليدوي وخرجا معاً بحذر. اقترب نور بهدوء وهو يهمس للقطة بصوت ناعم حتى لا تخاف، فلفّها بمنشفة قطنية جافة وأدخلها إلى مدخل البيت الدافئ. ثم أحضر صندوقاً متيناً وبطّنه ببطانية صوفية قديمة، ووضع لها طبقاً صغيراً من الماء الدافئ وبعض الجبن الطري.',
        textEn:
          'Smiling proudly at his son’s tender heart, Dad grabbed an umbrella and flashlight and stepped out beside him. Speaking in a gentle whisper so she wouldn’t be startled, Noor wrapped the shivering kitten in a dry cotton towel and carried her onto the sheltered porch. Together they lined a sturdy box with an old wool blanket and set out fresh water and soft food.',
      },
      {
        chapterTitleAr: 'الفصل الرابع: صوت الخرخرة المطمئنة',
        chapterTitleEn: 'Chapter 4: The Gentle Purr of Safety',
        textAr:
          'بعد أن جفّ فراؤها وأكلت بشهية، التفّت القطة البرتقالية داخل الصندوق المبطّن وبدأت تُصدر صوت خرخرة ناعمة هادئة جداً، ونظرت إلى نور بعينين لامعتين كأنها تشكره! ابتسم الأب وقال: «هل تسمع هذا الصوت يا نور؟ هذا شكر مخلوق ضعيف، والله يحبّ اليد التي ترحم».',
        textEn:
          'Once her ginger fur was dry and her tiny tummy was full, the kitten curled up inside the blanket-lined box, began purring softly like a tiny motor, and blinked up at Noor as if saying thank you! Dad smiled: "Do you hear that gentle purr, Noor? That is a grateful little creature—and Allah loves every merciful hand."',
      },
      {
        chapterTitleAr: 'الفصل الخامس: صديقة الصباح السعيدة',
        chapterTitleEn: 'Chapter 5: The Happy Morning Friend',
        textAr:
          'في الصباح المشمس، قفزت القطة «مشمس» بنشاط في الحديقة تلعب بأوراق الياسمين وتنتظر نور كل يوم عند عودته من المدرسة. ونام نور ليلتها بقلب فسيح يعرف أن الرحمة بالكائنات الصغيرة هي أكبر علامة على الشجاعة ونُبل القلب.',
        textEn:
          'Next morning under bright sunshine, little kitten "Mishmish" bounded playfully among the jasmine petals and waited for Noor every day after school. Noor learned that gentleness toward small creatures is one of the truest marks of a brave, noble heart.',
      },
    ],
    grandpaQuestionAr: 'كيف تشعر القطة أو الطائر الصغير حين نضع له ماءً أو نحميه من البرد؟',
    grandpaQuestionEn: 'How do you think a tiny kitten or thirsty bird feels when we shelter it or leave out fresh water?',
    heartSparkAr: 'ارحموا من في الأرض يرحمكم من في السماء؛ اللطف بالمخلوقات الضعيفة يملأ البيت بركة وسلاماً.',
    heartSparkEn: 'Show mercy to those on earth, and the One above the heavens will show mercy to you.',
    keywords: ['القطة', 'الرحمة', 'الحيوان', 'المطر', 'نور', 'kitten', 'mercy', 'animals'],
  },
  {
    id: 'tale-23-missing-pencil-case',
    order: 23,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'حسن الظن وعدم التسرّع',
    valueBadgeEn: 'Thinking Well of Others',
    title: {
      ar: 'قضية المقلمة الخضراء الضائعة في فصل الرابع «ب»',
      en: 'The Case of the Missing Green Pencil Box in Class 4B',
      es: 'El caso del estuche verde perdido',
      fr: 'L’affaire de la trousse verte disparue',
      nl: 'De zaak van de verdwenen groene etui',
      de: 'Der Fall des verschwundenen grünen Mäppchens',
      tr: 'Kayıp Yeşil Kalem Kutusunun Sırrı',
      id: 'Kasus Kotak Pensil Hijau yang Hilang',
      it: 'Il caso dell’astuccio verde scomparso',
    },
    teaserAr:
      'تختفي مقلمة «عمر» المفضلة من درجه بعد الفسحة، وتكاد أصابع الاتهام تشير إلى زميله الجالس بجانبه... لكن مهلاً! ماذا سيكشفه التفتيش الهادئ؟',
    teaserEn:
      'Omar’s favorite green pencil box vanishes after recess, and suspicion almost lands on his quiet deskmate—hold on! What will a calm search uncover?',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: المقلمة التي اختفت فجأة',
        chapterTitleEn: 'Chapter 1: The Vanishing Pencil Box',
        textAr:
          'عاد «عمر» إلى الفصل بعد حصة الرياضة ليكتب واجب الرسم، فمدّ يده إلى الدرج فلم يجد مقلمته الخضراء المليئة بالأقلام الملوّنة! بحث تحت المقعد فلم يجدها. التفت حوله بسرعة فلاحظ أن زميله الهادئ «طارق» كان الوحيد الذي بقي في الفصل أثناء الاستراحة لأنه كان مصاباً بزكام خفيف.',
        textEn:
          'Omar returned to class after gym to sketch his art assignment, reached into his desk, and froze—his favorite green pencil box full of colored pencils was gone! He checked under the chair—nothing. Glancing around, he noticed his quiet deskmate Tariq had been the only student who stayed inside during recess because of a mild cold.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: الكلمة الجارحة التي كادت تخرج',
        chapterTitleEn: 'Chapter 2: The Hurtful Accusation Almost Spoken',
        textAr:
          'قفزت فكرة سريعة ومزعجة إلى ذهن عمر: «لم يكن هنا غير طارق! أكيد هو الذي أخذها!». احمرّ وجه عمر وكاد يصرخ أمام الفصل كله متهماً طارق! لكنه توقف ثانيةً حين تذكر قاعدة معلّمته الحكيمة: «لا تتّهم أحداً أبداً قبل أن ترى دليلاً بعينك؛ لأن الظنّ السيئ يجرح القلوب كالسهم ولا يرجع بسهولة!».',
        textEn:
          'A sharp suspicion flashed through Omar’s mind: "Nobody else was here except Tariq! He MUST have taken it!" Omar’s face flushed, and he nearly shouted an accusation in front of the whole class. Then he paused for one crucial breath, remembering his wise teacher’s rule: "Never accuse anyone without proof—suspicion hurts hearts like an arrow you can never pull back!"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: التحقيق الهادئ والسؤال المهذّب',
        chapterTitleEn: 'Chapter 3: Calm Investigation and a Kind Question',
        textAr:
          'بدلاً من الصراخ، اقترب عمر من طارق وسأله بأدب: «يا طارق، أعتذر عن إزعاجك، هل رأيت مقلمتي الخضراء سقطت هنا؟». ابتسم طارق بحماس لمساعدته وقال: «لم أرها على الدرج، لكن تعال نبحث معاً! ربما وقعت حين غيّرتَ ملابسك أو في حقيبة الرسم!».',
        textEn:
          'Instead of shouting, Omar walked over calmly and asked politely, "Hey Tariq, sorry to bother you—did you happen to see my green pencil box fall nearby?" Tariq smiled eagerly to help: "I didn’t see it on the desk, let’s search together! Maybe it slipped into the art bin or dropped near the gym lockers!"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: المكان المضحك الذي اختبأت فيه!',
        chapterTitleEn: 'Chapter 4: The Silly Spot It Was Hiding In!',
        textAr:
          'مشى الاثنان نحو خزانة أدوات الرسم في آخر الفصل، وهناك — خلف لوحة الورق المقوى — لمح طارق طرف المقلمة الخضراء! لقد نسيها عمر بنفسه هناك في الحصة الأولى حين أحضر الألوان! ضحك عمر بخجل وامتنان وقال: «الحمد لله أنني لم أظنّ بك سوءاً يا طارق! كنتُ سأظلمك وأخسر صديقاً رائعاً!»',
        textEn:
          'Together they checked the art-supply cabinet at the back of the room—and right behind a stack of poster boards, Tariq spotted the bright green pencil box! Omar himself had left it there during first period when putting away crayons! Omar laughed with relief and gratitude: "Alhamdulillah I didn’t jump to conclusions, Tariq! I would have been so unfair to a great friend!"',
      },
      {
        chapterTitleAr: 'الفصل الخامس: درع حسن الظن',
        chapterTitleEn: 'Chapter 5: The Shield of Thinking Well',
        textAr:
          'تقاسم عمر وطارق الألوان لرسم لوحة رائعة عن حديقة النجوم، وعاد عمر إلى بيته سعيداً لأنه تدرّب على خُلق عظيم: أن يبحث ويسأل بأدب، ويُحسن الظنّ بأصدقائه دائماً.',
        textEn:
          'Omar and Tariq shared the colored pencils to draw a starry meadow together, and Omar walked home grateful for a lifelong lesson: always search calmly, ask kindly, and think the best of others.',
      },
    ],
    grandpaQuestionAr: 'ماذا كان سيحدث لصداقة عمر وطارق لو تسرّع عمر واتّهمه قبل أن يبحث بهدوء؟',
    grandpaQuestionEn: 'What would have happened to Omar and Tariq’s friendship if Omar had accused him before searching calmly?',
    heartSparkAr: 'حسن الظنّ يحفظ الصداقات ويصون القلوب من الظلم؛ اسأل بأدب وابحث بهدوء قبل أن تحكم.',
    heartSparkEn: 'Thinking well of others protects friendships and prevents unfairness—ask kindly and check before judging.',
    keywords: ['حسن الظن', 'التثبت', 'الصداقة', 'المقلمة', 'العدل', 'good opinion', 'friendship', 'fairness'],
  },
  {
    id: 'tale-24-broken-kite-forgiveness',
    order: 24,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'العفو والتسامح',
    valueBadgeEn: 'Forgiveness & Big Heart',
    title: {
      ar: 'الطائرة الورقية الممزّقة ومهرجان الرياح',
      en: 'The Torn Paper Kite at the Autumn Wind Festival',
      es: 'La cometa rota en el festival del viento',
      fr: 'Le cerf-volant déchiré à la fête du vent',
      nl: 'De gescheurde vlieger op het windfestival',
      de: 'Der zerrissene Drachen beim Windfest',
      tr: 'Rüzgar Şenliğindeki Yırtık Uçurtma',
      id: 'Layang-layang Robek di Festival Angin',
      it: 'L’aquilone strappato alla festa del vento',
    },
    teaserAr:
      'صنع «مازن» أجمل طائرة ورقية للمهرجان، لكن خطأ غير مقصود من جاره «زياد» يُمزّق ذيلها قبل المسابقة بدقائق... كيف يحوّل العفو الهزيمة إلى أجمل فوز؟',
    teaserEn:
      'Mazen crafted the grandest paper kite for the wind festival, until his neighbor Ziad accidentally tangles and tears its tail minutes before launch—how does forgiveness turn heartbreak into victory?',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: طائرة السماء الملوّنة',
        chapterTitleEn: 'Chapter 1: The Painted Sky Kite',
        textAr:
          'استعدّ أطفال القرية لمهرجان الطائرات الورقية فوق التلة الخضراء. أمضى «مازن» ثلاثة أيام يصنع طائرة ورقية زرقاء وذهبية بذيل طويل من الأشرطة اللامعة. وعندما رآها الجميع فوق التلة هتفوا بإعجاب: «هذه أجمل طائرة في المهرجان!»',
        textEn:
          'All the village children gathered on the green hilltop for the annual Kite Festival. Mazen had spent three whole days crafting a stunning royal-blue and gold paper kite with fluttering ribbon tails. Everyone cheered as soon as they saw it: "That’s the finest kite on the hill!"',
      },
      {
        chapterTitleAr: 'الفصل الثاني: الحادثة قبل انطلاق الصفّارة',
        chapterTitleEn: 'Chapter 2: The Accident Before the Whistle',
        textAr:
          'وقبل دقائق من انطلاق المسابقة، تعثّر «زياد» وهو يركض ممسكاً بخيط طائرته، فسقطت قدمه فوق طرف طائرة مازن وانشقّ ورقها الأزرق إلى نصفين! وقف زياد مرتبكاً وخائفاً جداً، وقال بصوت منخفض: «والله يا مازن لم أقصد! تعثّرتُ في الحجر... أنا آسف جداً!»',
        textEn:
          'Just minutes before the starting whistle, Ziad tripped over a stone while jogging with his spool and landed squarely on the edge of Mazen’s kite—RIP! The blue paper tore right across! Ziad froze pale with regret: "I truly didn’t mean to, Mazen! I tripped on a rock... I’m so, so sorry!"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: لحظة الاختيار بين الخصام والعفو',
        chapterTitleEn: 'Chapter 3: Choosing Between Grudge and Grace',
        textAr:
          'شعر مازن بغصّة كبيرة؛ فتعبه لثلاثة أيام تمزّق في ثانية! لكنه نظر إلى عيني زياد المليئتين بالندم الصادق، فتذكّر أن الله يحبّ الذين يعفون عن الناس حين يخطئون بغير قصد. تنفّس مازن بعمق وقال بابتسامة شجاعة: «لا بأس يا زياد، أعرف أنك لم تقصد! بدلاً من أن نحزن، هل معك شريط لاصق وأشرطة ملوّنة لنصلحها معاً؟»',
        textEn:
          'A big lump rose in Mazen’s throat—three days of hard work torn in a heartbeat! Yet seeing genuine tears of regret in Ziad’s eyes, Mazen remembered how deeply Allah loves those who pardon honest mistakes. Taking a calm breath, he smiled bravely: "It’s okay, Ziad, I know it was an accident! Instead of staying sad, do you have tape and ribbon so we can patch it together?"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: الطائرة التي صارت أقوى بالتعاون',
        chapterTitleEn: 'Chapter 4: The Kite Made Stronger Together',
        textAr:
          'أسرع زياد وأحضر شريطاً لاصقاً ملوناً وورقاً أصفر من حقيبته، وعمل الاثنان بيدين سريعتين ومتعاونتين فألصقا الشقّ على شكل «نجمة ذهبية» لامعة! وحين انطلقت الصفّارة، ركض زياد ممسكاً بالطائرة ومازن يطلق الخيط، فارتفعت الطائرة عالياً في السماء كأنها طائر ذهبي حرّ!',
        textEn:
          'Ziad excitedly pulled colorful tape and golden paper strips from his pouch. Working side by side, they patched the tear into a dazzling golden starburst! When the whistle blew, Ziad launched the kite while Mazen unspooled the string—and it soared higher than every other kite like a shining bird!',
      },
      {
        chapterTitleAr: 'الفصل الخامس: الكأس التي فاز بها اثنان',
        chapterTitleEn: 'Chapter 5: The Trophy Shared by Two',
        textAr:
          'لم تفز الطائرة فقط بلقب «أعلى طائرة في السماء»، بل منح الحكّام مازن وزياد وسام «أجمل روح أخوّة»! وعرف الجميع أن العفو عند الخطأ لا يُضعف صاحبه أبداً، بل يجعله بطلاً عظيماً يكسب صديقاً مخلصاً مدى الحياة.',
        textEn:
          'Not only did the kite fly highest in the autumn breeze, the judges awarded Mazen and Ziad the "Best Spirit of Brotherhood" ribbon! Everyone saw that forgiving an honest mistake never makes you weak—it makes you a true champion who gains a loyal friend.',
      },
    ],
    grandpaQuestionAr: 'ماذا حدث للطائرة الورقية وللصداقة بين مازن وزياد عندما اختار مازن أن يسامح ويعفو؟',
    grandpaQuestionEn: 'What happened to both the kite and the friendship when Mazen chose to forgive Ziad?',
    heartSparkAr: 'العفو عند المقدرة شجاعة الكبار، وهو يطفئ النار ويبني أخوّة أجمل وأقوى.',
    heartSparkEn: 'Forgiveness is the courage of noble hearts—it turns mistakes into stronger brotherhood.',
    keywords: ['العفو', 'التسامح', 'الطائرة الورقية', 'الاعتذار', 'الأخوة', 'forgiveness', 'kite', 'grace'],
  },
  {
    id: 'tale-25-little-water-guardian',
    order: 25,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'ant_valley',
    valueBadgeAr: 'شكر النعمة وعدم الإسراف',
    valueBadgeEn: 'No Waste & Caring for Water',
    title: {
      ar: 'مغامرة «حارس قطرة الماء» في حديقة الجدّ',
      en: 'The Guardian of the Water Drop in Grandpa’s Garden',
      es: 'El guardián de la gota de agua',
      fr: 'Le gardien de la goutte d’eau',
      nl: 'De beschermer van de waterdruppel',
      de: 'Der Hüter des Wassertropfens',
      tr: 'Su Damlasının Koruyucusu',
      id: 'Penjaga Tetesan Air di Kebun Kakek',
      it: 'Il custode della goccia d’acqua',
    },
    teaserAr:
      'كان «كريم» يترك الصنبور مفتوحاً بقوة وهو يتوضأ ويغسل يديه... حتى يأخذه الجدّ في رحلة قصيرة إلى بئر القرية القديمة فيكتشف سرّ «القطرة الثمينة»!',
    teaserEn:
      'Kareem always left the tap gushing full blast while washing up—until a short trip with Grandpa to the old hillside well reveals the miraculous value of a single drop!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: الصنبور المفتوح واللعب بالماء',
        chapterTitleEn: 'Chapter 1: The Gushing Tap',
        textAr:
          'كان كريم يحب صوت الماء وهو يندفع بقوة من الصنبور، فكان يفتحه على آخره أثناء الوضوء وأثناء تنظيف أسنانه فيضيع لترات كثيرة من الماء الصافي بلا فائدة. ذات يوم، ابتسم الجدّ وقال له: «ما رأيك غداً أن نذهب في نزهة صغيرة إلى بستان عمّك صالح فوق التلة لنساعده في سقي شتلات الفراولة؟»',
        textEn:
          'Kareem loved hearing water roar full blast from the faucet, leaving it wide open while brushing his teeth or making Wudu, sending gallons down the drain. One day Grandpa smiled and invited him: "How about a fun trip tomorrow to Uncle Saleh’s hillside strawberry garden to help water the saplings?"',
      },
      {
        chapterTitleAr: 'الفصل الثاني: تجربة الدلو الثقيل تحت الشمس',
        chapterTitleEn: 'Chapter 2: Carrying One Bucket Under the Sun',
        textAr:
          'في البستان، لم تكن هناك صنابير في كل مكان؛ بل كان الماء يُرفع من الخزان الجبلي النظيف بدلوٍ صغير ويُوزّع بعناية على جذور كل شتلة! جرّب كريم أن يحمل نصف دلو ماء ويمشي به عشرين خطوة حتى شجيرة الليمون، فتعب ذراعاه قليلاً وقال بدهشة: «يا إلهي! هذا الدلو ثقيل، وكل قطرة فيه تعبتُ حتى أوصلتُها إلى الشجرة!»',
        textEn:
          'Up in the hillside garden, water didn’t rush endlessly from pipes—it was drawn carefully from the mountain cistern in a small watering can and poured gently at each strawberry root! Kareem carried half a can twenty steps to a lemon tree and puffed in surprise: "Whoa! This can is heavy—every single drop takes real care to bring here!"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: سرّ وضوء النبي ﷺ بـ «المُدّ»',
        chapterTitleEn: 'Chapter 3: The Cup-Sized Wudu Secret',
        textAr:
          'أحضر الجدّ إبريقاً فخارياً صغيراً لا يزيد حجمه عن زجاجة ماء متوسطة وقال لكريم: «هل تصدق يا بطل أن النبي ﷺ كان يتوضأ وضوءاً كاملاً متقناً بمثل هذا المقدار الصغير من الماء، حتى لو كان يجلس على ضفة نهر جارٍ؟». اتسعت عينا كريم دهشة، فجرّب بنفسه أن يتوضأ بماء هادئ ومعتدل من الصنبور دون إسراف، فاكتشف أنه أتمّ وضوءه نظيفاً منتعشاً بكوبين فقط!',
        textEn:
          'Grandpa held up a small clay pitcher about the size of a water bottle. "Can you believe, hero, that the Prophet ﷺ completed a full, thorough Wudu with just this modest amount of water—even if sitting beside a flowing river?" Kareem’s eyes widened! That evening he tried opening the tap gently to a soft trickle—and finished a crisp, refreshing Wudu using barely a fraction of the water!',
      },
      {
        chapterTitleAr: 'الفصل الرابع: ابتكار «ملصق حارس الماء»',
        chapterTitleEn: 'Chapter 4: Designing the Water Guardian Badge',
        textAr:
          'تحمّس كريم للفكرة، فرسم على بطاقة ملونة قطرة ماء زرقاء تبتسم وكتب بجانبها: «افتحني بلطف... أنا نعمة من الله!»، وعلّقها قرب المغسلة ليذكر نفسه وأخواته بإغلاق الصنبور أثناء تنظيف الأسنان بالفرشاة. بل واقترح أن يجمعوا ماء غسل الفاكهة ليسقوا به أصص النعناع في الشرفة!',
        textEn:
          'Excited by his discovery, Kareem drew a smiling blue water drop on a colorful card reading "Turn me gently—I am a blessing from Allah!" and taped it near the sink to remind everyone to shut the tap while brushing. He even started pouring fruit-rinse water onto the balcony mint pots!',
      },
      {
        chapterTitleAr: 'الفصل الخامس: الشجرة التي أزهرت بفضل القطرات',
        chapterTitleEn: 'Chapter 5: Blossoms Fed by Saved Drops',
        textAr:
          'بعد شهر واحد، امتلأت شرفة بيتهم بأزهار الياسمين والنعناع الأخضر بفضل الماء الذي حفظه كريم! وأصبح يُلقّب في العائلة بـ «حارس قطرة الماء»، سعيداً بأن الله يحبّ من يشكر نعمته ولا يسرف فيها.',
        textEn:
          'A month later, their balcony bloomed lush with jasmine and mint nourished by the water Kareem saved! The whole family proudly nicknamed him the "Water Guardian," knowing Allah loves those who cherish His blessings without waste.',
      },
    ],
    grandpaQuestionAr: 'كيف يمكنك أن تكون «حارس قطرة الماء» في بيتك بدءاً من الغد الصباح؟',
    grandpaQuestionEn: 'What is one easy way you can become a "Water Guardian" at home starting tomorrow morning?',
    heartSparkAr: 'كل قطرة ماء نعمة عظيمة من الله؛ حفظها وعدم الإسراف فيها شكرٌ جميل يحبّه ربنا.',
    heartSparkEn: 'Every drop of water is a precious gift from Allah—saving it without waste is gratitude in action.',
    keywords: ['الماء', 'الإسراف', 'الوضوء', 'البيئة', 'الشكر', 'water', 'waste', 'nature'],
  },
  {
    id: 'tale-26-brave-speaker-truth',
    order: 26,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'الشجاعة والدفاع عن الضعيف',
    valueBadgeEn: 'Standing Up Against Bullying',
    title: {
      ar: 'الطفل الصغير الذي أوقف السخرية في ساحة اللعب',
      en: 'The Quiet Boy Who Stopped Teasing on the Playground',
      es: 'El niño que detuvo las burlas en el patio',
      fr: 'Le garçon qui a arrêté les moqueries dans la cour',
      nl: 'De jongen die het plagen stopte op het schoolplein',
      de: 'Der Junge, der das Hänseln auf dem Schulhof stoppte',
      tr: 'Oyun Alanında Alayı Durduran Cesur Çocuk',
      id: 'Anak Pemberani yang Menghentikan Ejekan di Lapangan',
      it: 'Il bambino che fermò le prese in giro',
    },
    teaserAr:
      'يسخر بعض الأولاد في الملعب من الطفل الجديد «حمزة» لأنه يتعثّر قليلاً في نطق حرف الراء... فيقف «سيف» موقفاً ذكياً وهادئاً يغيّر قلب الجميع!',
    teaserEn:
      'A few kids on the playground tease newcomer Hamza over how he pronounces a letter—so Saif steps in with calm, clever kindness that changes everyone’s heart!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: الطالب الجديد وصوت الضحك الجارح',
        chapterTitleEn: 'Chapter 1: The New Student and Hurtful Laughter',
        textAr:
          'انتقل «حمزة» إلى المدرسة حديثاً، وكان لاعباً رائعاً في الشطرنج ورسّاماً موهوباً، لكنه كان ينطق حرف الراء بلطف يشبه حرف اللام. في الفسحة، عندما قال حمزة «أريد أن ألعب كرة القدم»، ضحك ولدان بصوت عالٍ وبدآ يقلّدانه، فانطفأت ابتسامة حمزة وجلس وحيداً على المقعد البعيد.',
        textEn:
          'Hamza had just transferred to the school—he was a brilliant chess player and artist, though he pronounced the letter R softly. At recess, when Hamza asked to join a football game, two boys laughed loudly and mimicked his speech. Hamza’s smile vanished, and he walked off to sit alone on the far bench.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: ماذا يفعل الصديق الشجاع؟',
        chapterTitleEn: 'Chapter 2: What Does a Brave Friend Do?',
        textAr:
          'شاهد «سيف» المشهد من قريب فشعر بالأسى. فكّر لحظة: لو ضحكتُ معهم سأؤذي حمزة، ولو تشاجرتُ باليدين ستكبر المشكلة! تذكّر كلام والده: «الشجاع الحقيقي لا يصمت أمام السخرية ولا يردّ الأذى بالأذى، بل يقف بجانب المظلوم بلطف وثقة فتنتهي السخرية فوراً!».',
        textEn:
          'Saif watched nearby and felt a tug in his heart. He thought quickly: laughing along would hurt Hamza, and starting a fistfight would only make things worse! Then he remembered his father’s words: "True courage never joins in mocking and never answers harm with fists—stand warmly beside the lonely friend with confidence, and teasing loses all its power!"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: الدعوة التي قلبت المشهد',
        chapterTitleEn: 'Chapter 3: The Invitation That Changed Everything',
        textAr:
          'مشى سيف بهدوء وثبات نحو المقعد البعيد، وجلس بجانب حمزة وقال بصوت واضح ومرح: «مرحباً يا حمزة! سمعتُ أنك بطل في الشطرنج والرسم! هل تنضمّ لفريقي اليوم؟ نحن نحتاج حارس مرمى ذكياً مثلك!». ثم التفت سيف إلى الولدين وقال بهدوء وحزم مهذّب: «يا أصدقاء، السخرية ليست مضحكة، الله خلقنا مختلفين لنحترم بعضنا ونستمتع باللعب معاً».',
        textEn:
          'Saif walked steadily to the far bench, sat right beside Hamza, and said warmly: "Hey Hamza! I heard you’re a chess champion and awesome at drawing! Want to join my team today? We really need a smart goalkeeper!" Then Saif looked calmly at the two boys with polite firmness: "Come on guys, teasing isn’t funny—Allah made each of us unique so we respect one another and have fun together."',
      },
      {
        chapterTitleAr: 'الفصل الرابع: تصدّي البطل واعتذار صادق',
        chapterTitleEn: 'Chapter 4: A Heroic Save and an Honest Apology',
        textAr:
          'ارتسمت ابتسامة واسعة على وجه حمزة، ودخل الملعب حارساً للمرمى، وصدّ ثلاث كرات صعبة ببراعة مذهلة فهتف الجميع له! وبعد المباراة، اقترب أحد الولدين خجلاً ومدّ يده لحمزة قائلاً: «آسف يا حمزة أنني ضحكتُ عليك؛ أنت حارس مرمى رائع فعلاً!»',
        textEn:
          'A wide grin lit up Hamza’s face! He stepped into goal and made three jaw-dropping diving saves while everyone cheered! After the match, one of the boys walked up sheepishly and shook Hamza’s hand: "I’m really sorry I teased you, Hamza—you’re an amazing goalkeeper!"',
      },
      {
        chapterTitleAr: 'الفصل الخامس: الكلمة الطيبة تصنع السلام',
        chapterTitleEn: 'Chapter 5: Kind Words Build Peace',
        textAr:
          'منذ ذلك اليوم، أصبح حمزة من أكثر الأولاد شعبية في الفصل، وعلّم سيفاً ورفاقه أسرار الشطرنج! وأدرك سيف أن موقفاً واحداً شجاعاً ولطيفاً يستطيع أن يحمي قلباً ويحوّل ملعباً كاملاً إلى ساحة محبة واحترام.',
        textEn:
          'From that day on, Hamza became one of the most loved kids in class and taught Saif and his classmates chess tricks! Saif learned that a single calm, courageous stand can protect a heart and transform an entire playground.',
      },
    ],
    grandpaQuestionAr: 'لماذا نجحت طريقة «سيف» الهادئة والمهذّبة في إيقاف السخرية بدون شجار؟',
    grandpaQuestionEn: 'Why did Saif’s calm, friendly stand stop the teasing so much better than arguing or fighting?',
    heartSparkAr: 'المؤمن لا يسخر من أحد ولا يترك ضعيفاً وحده؛ الكلمة الطيبة والموقف الشجاع يجمعان القلوب.',
    heartSparkEn: 'A believer never mocks anyone and never leaves a friend lonely—kind courage unites hearts.',
    keywords: ['التنمر', 'السخرية', 'الشجاعة', 'الاحترام', 'الصداقة', 'bullying', 'respect', 'courage'],
  },
  {
    id: 'tale-27-grandpas-lost-glasses',
    order: 27,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'مساعدة الأهل في البيت',
    valueBadgeEn: 'Helping at Home Joyfully',
    title: {
      ar: 'فريق «المهمة السرية» لتنظيف البيت قبل عودة أمي',
      en: 'Operation Sparkle: Surprising Mom Before She Gets Home',
      es: 'Operación Brillo: sorpresa para mamá',
      fr: 'Opération Éclat : surprise pour maman',
      nl: 'Operatie Glans: verrassing voor mama',
      de: 'Operation Glanz: Überraschung für Mama',
      tr: 'Annemiz Gelmeden Ev Sürprizi Ekibi',
      id: 'Misi Rahasia Merapikan Rumah untuk Ibu',
      it: 'Operazione Splendore: sorpresa per la mamma',
    },
    teaserAr:
      'تخرج الأمّ ساعةً لزيارة جدّتها المريضة والبيت مبعثر بالألعاب والكتب... فيشكّل الأخوان «فريق المهمة السرية» لإعداد أجمل مفاجأة قبل عودتها!',
    teaserEn:
      'Mom steps out for an hour to visit a sick relative while toys and books are scattered everywhere—so the siblings launch "Operation Sparkle" to surprise her before she walks back in!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: الساعة الذهبية والمفاجأة',
        chapterTitleEn: 'Chapter 1: The Golden Hour Surprise',
        textAr:
          'كانت أم «ياسين» و«ليلى» متعبة جداً طوال الأسبوع لأنها تعتني بالبيت وبالجدّة المريضة. وعندما خرجت لشراء دواء للجدّة لمدة ساعة واحدة مع الأب، نظر ياسين إلى الصالة المبعثرة بالمكعبات والكتب والأكواب، ثم قال لأخته ليلى بغمزة مرحة: «ما رأيك أن نكوّن فريق المهمة السرية ونجعل البيت يلمع قبل أن تعود أمي؟»',
        textEn:
          'Yaseen and Layla’s mother had worked tirelessly all week caring for the family and their sick grandmother. When she stepped out for an hour with Dad to pick up medicine, Yaseen looked around the cluttered living room of blocks, books, and cups, and winked at Layla: "Want to form Operation Sparkle and make the house shine before Mom gets back?"',
      },
      {
        chapterTitleAr: 'الفصل الثاني: تقسيم الأدوار بذكاء وضحك',
        chapterTitleEn: 'Chapter 2: Splitting Tasks Like a Team',
        textAr:
          'لم يبدأ الاثنان بعشوائية، بل قسّما المهمة بذكاء مثل فريق محترف: ياسين جمع الألعاب في صندوقها الأزرق ورتّب الكتب فوق الرفوف حسب أحجامها، بينما رتّبت ليلى الوسائد الملوّنة على الأريكة وطوت البطانيات ومسحت الطاولة بفوطة رطبة. ثم دخلا المطبخ بحذر فوضعا الأطباق البلاستيكية في الحوض ورتّبا السفرة!',
        textEn:
          'Instead of rushing chaotically, they divided tasks like pros! Yaseen gathered every toy into the blue bin and aligned the books neatly by height, while Layla fluffed the sofa cushions, folded the throws, and wiped the table clean. Carefully, they stacked cups by the sink and set out neat napkins.',
      },
      {
        chapterTitleAr: 'الفصل الثالث: الحادثة الصغيرة وحلّها السريع',
        chapterTitleEn: 'Chapter 3: A Tiny Spill and a Calm Fix',
        textAr:
          'وقبل عودة الأم بعشر دقائق، انسكب قليل من الماء من مزهرية الزهور فوق الطاولة فكاد ياسين يتوتر! لكن ليلى ضحكت بهدوء وقالت: «فريق المهمة السرية لا يتوتر! أحضر المنشفة الجافة!». خلال دقيقة واحدة جفّفا الطاولة وأعادا ترتيب زهور الياسمين، وكتبت ليلى بطاقة صغيرة وضعتها وسط الطاولة: «نحبّك يا أمي — استريحي اليوم، فنحن فريقك!»',
        textEn:
          'Ten minutes before Mom’s return, a flower vase tipped slightly and spilled water across the table! Yaseen gasped, but Layla laughed calmly: "Secret teams don’t panic—grab the dry towel!" Within one minute the table gleamed again, the jasmine flowers stood tall, and Layla placed a hand-drawn card in the center: "We love you Mom—rest today, we’re your team!"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: صوت المفتاح والدهشة الجميلة',
        chapterTitleEn: 'Chapter 4: The Turn of the Key and Pure Joy',
        textAr:
          'دار المفتاح في الباب! دخلت الأم منهكة تحمل أكياس الدواء وهي تتوقع أن تبدأ فوراً بترتيب البيت... لكنها توقفت عند العتبة مذهولة! الصالة نظيفة، الوسائد مرتّبة، وبطاقة القلب الحمراء تبتسم لها من فوق الطاولة! اغرورقت عيناها بفرح غامر واحتضنت ياسين وليلى بقوة قائلة: «لقد أرحتم قلبي وجسدي اليوم... جزاكم الله خيراً يا قرة عيني!»',
        textEn:
          'The key turned in the lock! Exhausted, Mom walked in bracing herself to tidy up—and stopped amazed in the doorway! Everything sparkled, the pillows sat crisp and neat, and the red heart card smiled from the table! Her eyes brimmed with happy tears as she hugged Yaseen and Layla tight: "You lifted a whole mountain off my shoulders today—may Allah bless you both!"',
      },
      {
        chapterTitleAr: 'الفصل الخامس: سعادة الخدمة في البيت',
        chapterTitleEn: 'Chapter 5: The Joy of Serving at Home',
        textAr:
          'تذكّر ياسين حديث النبي ﷺ حين كان يكون في مهنة أهله ويساعد في بيته بتواضع ومحبة. واكتشف الأخوان أن مساعدة الوالدين ليست عملاً مملاً أبداً؛ بل هي أجمل مغامرة تصنع البسمة في عيني أغلى الناس!',
        textEn:
          'Yaseen remembered how the Prophet ﷺ lovingly helped his family with chores at home. Both siblings discovered that helping Mom and Dad isn’t boring at all—it’s the sweetest adventure that lights up the eyes of the people we love most!',
      },
    ],
    grandpaQuestionAr: 'ما هي «المهمة السرية» الصغيرة التي يمكنك تنفيذها غداً لتفرح أمك أو أباك بدون أن يطلبا منك؟',
    grandpaQuestionEn: 'What tiny "Operation Sparkle" surprise could you do tomorrow to make Mom or Dad smile without even being asked?',
    heartSparkAr: 'برّ الوالدين يبدأ بابتسامة ويدٍ تساعد في البيت؛ ومن يُدخل السرور على أمه يرضى الله عنه.',
    heartSparkEn: 'Honoring parents starts with a cheerful helping hand at home—bringing ease to Mom brings Allah’s pleasure.',
    keywords: ['بر الوالدين', 'الأم', 'التعاون', 'البيت', 'المساعدة', 'parents', 'mom', 'helping'],
  },
  {
    id: 'tale-28-midnight-stars-creator',
    order: 28,
    category: 'radio_drama',
    durationMin: 5,
    illustrationKey: 'desert_stars',
    valueBadgeAr: 'التفكّر في عظمة الله',
    valueBadgeEn: 'Wonder at Allah’s Creation',
    title: {
      ar: 'رحلة التخييم والأسئلة الثلاثة تحت القمر الفضي',
      en: 'The Desert Campfire and Three Questions Under the Silver Moon',
      es: 'El campamento y las tres preguntas bajo la luna',
      fr: 'Le campement et les trois questions sous la lune',
      nl: 'Het kampvuur en drie vragen onder de zilveren maan',
      de: 'Das Lagerfeuer und drei Fragen unter dem Mond',
      tr: 'Gümüş Ay Altında Kamp ve Üç Büyük Soru',
      id: 'Berkemah dan Tiga Pertanyaan di Bawah Bulan Perak',
      it: 'Il campeggio e le tre domande sotto la luna',
    },
    teaserAr:
      'في أول رحلة تخييم صحراوية مع العائلة، يتأمّل الصبي «زياد» السماء المرصّعة بملايين النجوم ويسأل والده ثلاثة أسئلة عجيبة تملأ قلبه بالسكينة!',
    teaserEn:
      'On his very first family desert campout, young Ziad gazes up at a million sparkling stars and asks his father three wondrous questions that fill his heart with peace!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: سماء لم يرها زياد في المدينة',
        chapterTitleEn: 'Chapter 1: A Sky Ziad Had Never Seen in the City',
        textAr:
          'في عطلة الربيع، نصبت العائلة خيمة دافئة قرب واحة هادئة بعيداً عن ضجيج المدينة. وعندما حلّ الليل، استلقى زياد على السجادة الصوفية ورفع عينيه إلى الأعلى فشهق من الدهشة! لم يرَ في حياته نجوماً بهذا العدد والجمال؛ كانت السماء تشبه عباءة زرقاء داكنة مرصّعة بملايين الجواهر الفضية!',
        textEn:
          'During spring break, the family pitched a cozy tent near a quiet desert oasis far from city streetlights. When night fell, Ziad lay back on the wool rug, looked up, and gasped! He had never seen so many stars in his life—the sky looked like a deep indigo cloak dusted with millions of silver jewels!',
      },
      {
        chapterTitleAr: 'الفصل الثاني: السؤال الأول — لماذا لا تتصادم النجوم؟',
        chapterTitleEn: 'Chapter 2: Question One — Why Don’t Stars Collide?',
        textAr:
          'سأل زياد والده بفضول: «يا أبي، هناك ملايين النجوم والكواكب تدور في الفضاء بسرعة رهيبة، فلماذا لا يصطدم القمر بالأرض ولا تسقط الشمس علينا؟». ابتسم الأب وأمسك بيد ابنه قائلاً: «لأن الله الخالق العظيم وضع لكل نجم وكوكب مداراً دقيقاً ومحسوباً بدقة أروع من أي ساعة سويسرية؛ كلٌّ في فلك يسبحون بانتظام عجيب!».',
        textEn:
          'Ziad asked in wonder: "Dad, with millions of stars and planets spinning so fast up there, why doesn’t the moon bump into Earth or the sun lose its track?" Dad smiled and squeezed his hand: "Because Allah, the All-Wise Creator, designed an exact invisible path for every moon and planet, finer than the finest clockwork—each gliding smoothly in its own orbit!"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: السؤال الثاني — كيف يعرف النمل والنحل طريقهم في الظلام؟',
        chapterTitleEn: 'Chapter 3: Question Two — Who Watches Tiny Creatures at Night?',
        textAr:
          'سأل زياد وهو يرى خنفساء صغيرة تمشي على الرمل: «هل الله الذي يُمسك هذه السماء العملاقة ينتبه أيضاً لهذه الخنفساء الصغيرة جداً... وينتبه لي أنا؟». ضحك الأب بحنان وقال: «بل يعلم الله كم ورقة شجر سقطت الليلة، ويسمع دبيب النملة السوداء على الصخرة الملساء، ويعرف ما يُفرح قلبك يا زياد قبل أن تنطق به!»',
        textEn:
          'Watching a tiny beetle scurry across the sand, Ziad asked softly: "Does the Creator who holds up that giant sky also notice this tiny beetle... and notice me?" Dad chuckled tenderly: "Allah knows every single leaf that falls tonight, hears the softest footstep of an ant on smooth stone, and knows what makes your heart smile even before you say a word!"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: السؤال الثالث — لماذا أشعر بالطمأنينة حين أذكر الله؟',
        chapterTitleEn: 'Chapter 4: Question Three — Why Does Remembering Allah Feel So Safe?',
        textAr:
          'كان زياد يخاف أحياناً من الظلام حين تطفأ الأنوار في غرفته، لكنه في هذه اللحظة وسط الصحراء الواسعة شعر بأمان عجيب! همس لأبيه: «يا أبي، غريب جداً! نحن في الظلام وسط الصحراء ومع ذلك لستُ خائفاً أبداً!». قال الأب: «لأنك حين تعرف أن الله القوي الرحيم معك ويحفظك، يتحوّل الظلام إلى غطاء هادئ للراحة والنوم».',
        textEn:
          'Back home Ziad sometimes felt nervous when the bedroom lights clicked off, yet right here in the wide starry desert he felt completely safe! He whispered, "Dad, it’s funny—we’re out in the dark desert, and I’m not scared at all!" Dad replied gently: "Because when you remember that the Almighty, Most Merciful Lord is watching over you, nighttime turns into a peaceful blanket for rest."',
      },
      {
        chapterTitleAr: 'الفصل الخامس: دعاء النوم تحت السماء الصافية',
        chapterTitleEn: 'Chapter 5: Bedtime Dua Beneath the Stars',
        textAr:
          'قرأ زياد مع أسرته آية الكرسي والمعوذتين بصوت هادئ رقيق، ثم قال وهو يبتسم للهلال الفضي: «سبحان الله ما أعظم خلقك!». ونام في تلك الليلة أعمق وأجمل نومة في حياته، ومن يومها لم يعد يخاف الظلام أبداً.',
        textEn:
          'Together with his family, Ziad softly recited Ayat al-Kursi and the protective surahs, smiled up at the silver crescent, and whispered, "SubhanAllah, how magnificent is Your creation!" That night he slept the deepest, sweetest sleep of his life—and never feared the dark again.',
      },
    ],
    grandpaQuestionAr: 'ما أكثر شيء في السماء أو الطبيعة يجعلك تقول من قلبك «سبحان الله»؟',
    grandpaQuestionEn: 'What wonder in the sky or nature makes you whisper "SubhanAllah" from your heart?',
    heartSparkAr: 'التفكّر في خلق الله يملأ القلب أمناً وحباً للخالق العظيم الذي يحفظنا في كل ليلة ونهار.',
    heartSparkEn: 'Wondering at Allah’s creation fills the heart with love and deep safety night and day.',
    keywords: ['التفكر', 'النجوم', 'القمر', 'الخوف من الظلام', 'سبحان الله', 'stars', 'creation', 'peace'],
  },
];
