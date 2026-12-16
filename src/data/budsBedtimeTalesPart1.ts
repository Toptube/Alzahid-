import type { BedtimeTaleItem } from './budsBedtimeTalesData';

/**
 * Shelf 1: حكايات بيت الشجرة مع الجدّ الحكيم (10 Full 5-Chapter Dramatic Stories)
 * Every tale has a true literary arc: Setup -> Inciting Event -> Conflict/Test -> Smart Resolution -> Warm Ending.
 * Written in vivid, musical storytelling Arabic & English — ZERO dry lecturing, ZERO songs.
 */
export const BEDTIME_TALES_PART1_TREEHOUSE: BedtimeTaleItem[] = [
  {
    id: 'tale-01-broken-lantern',
    order: 1,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'شجاعة الصدق',
    valueBadgeEn: 'Courage of Truth',
    title: {
      ar: 'سرّ الفانوس الزجاجي المكسور في بيت الشجرة',
      en: 'The Secret of the Cracked Glass Lantern in the Treehouse',
      es: 'El secreto de la linterna de cristal rota',
      fr: 'Le secret de la lanterne de verre fissurée',
      nl: 'Het geheim van de gebarsten glazen lantaarn',
      de: 'Das Geheimnis der gesprungenen Glaslaterne',
      tr: 'Ağaç Evdeki Kırık Cam Fenerin Sırrı',
      id: 'Rahasia Lentera Kaca yang Retak di Rumah Pohon',
      it: 'Il segreto della lanterna di vetro incrinata',
    },
    teaserAr:
      'كرة قدم طائشة، فانوس قديم يعتزّ به الجدّ منذ ثلاثين عاماً، ولحظة صمت ثقيلة كالجبل... هل يختبئ البطل خلف عذرٍ سهل أم يكتشف القوة العجيبة للصدق؟',
    teaserEn:
      'A stray football, a treasured thirty-year-old brass lantern, and a silence heavy as a mountain—will our young hero hide behind an easy excuse or discover the astonishing strength of telling the truth?',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: ظهيرة مُشمسة وفانوس لا يُقدّر بثمن',
        chapterTitleEn: 'Chapter 1: A Sunny Afternoon and a Priceless Lantern',
        textAr:
          'في حديقة الجدّ، تتدلّى من أغصان شجرة التوت العتيقة ثلاثة فوانيس نحاسية، لكن أوسطها كان مميّزاً بلونه الزمردي وزجاجه المنقوش بالنجوم. كان الجدّ يمسحه كل خميس بقطعة قماش ناعمة ويقول بابتسامة هادئة: «هذا الفانوس أضاء ليالي دراستي حين كنت في مثل عمركم». وفي عصر يوم جمعة صافٍ، بينما كان الجدّ يُعدّ الشاي بالنعناع داخل البيت، أحضر فارس كرته الجديدة إلى الممرّ الضيق أسفل الشجرة ليجرّب تسديدة لولبية تعلّمها في المدرسة.',
        textEn:
          'In Grandpa’s garden, three brass lanterns hung from the branches of the old mulberry tree, and the middle one was special—emerald-tinted glass etched with tiny stars. Every Thursday Grandpa wiped it with a soft cloth and smiled: "This lantern lit my study nights when I was your age." One bright Friday afternoon, while Grandpa brewed mint tea indoors, Faris brought his new football to the narrow path beneath the tree to practice a curving kick he had learned at school.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: التسديدة الطائشة وصوت الزجاج',
        chapterTitleEn: 'Chapter 2: The Wild Kick and the Sound of Glass',
        textAr:
          'قالت له أخته سلمى وهي ترسم على المقعد الخشبي: «يا فارس، المكان قريب جداً من الفوانيس، ما رأيك أن نلعب عند السور الخلفي؟». ضحك فارس بثقة زائدة وقال: «لا تقلقي، سأسدّدها منخفضة جداً!». ضرب الكرة بقوة، فارتطمت بحافة حجر صغير وانطلقت إلى الأعلى كالصاروخ! ارتفع قلب فارس معها، وفي لمح البصر سمع الاثنان صوت «تررررن!» حاداً، وتناثرت شظايا الزجاج الزمردي فوق العشب الأخضر، وتأرجح الهيكل النحاسي فارغاً في الهواء.',
        textEn:
          'His sister Salma looked up from her sketchbook on the wooden bench. "Faris, we’re way too close to the lanterns—let’s move to the back fence!" Faris laughed confidently. "Don’t worry, I’ll keep it super low!" He struck the ball hard; it clipped the edge of a garden stone and rocketed upward! Faris’s heart leaped with it. In a heartbeat—CRASH! Emerald glass shards rained onto the grass, and the empty brass frame swung back and forth in the breeze.',
      },
      {
        chapterTitleAr: 'الفصل الثالث: الهمسة المغرية والغيمة الثقيلة',
        chapterTitleEn: 'Chapter 3: The Tempting Whisper and the Heavy Cloud',
        textAr:
          'تجمّد فارس في مكانه، وبدأ قلبه يقرع كالطبول. سمع خطوات الجدّ تقترب من الشرفة حاملاً صينية الشاي. في ثانية واحدة، مرّت في ذهن فارس ثلاث حيل جاهزة: يمكنه أن يقول إن القطة الرمادية قفزت فوق الغصن، أو إن الريح هبّت فجأة، أو أن يُخفي الكرة بسرعة خلف الشجيرة ويدّعي أنه لم يرَ شيئاً! همس لنفسه: «لو اعترفتُ الآن قد يحزن الجدّ ولن يحكي لنا حدوتة الليلة». لكن كلما فكّر في الكذبة، شعر كأن حجراً بارداً وثقيلاً قد سقط داخل صدره ومنعه من التنفّس بحرية.',
        textEn:
          'Faris froze, his heart pounding like a drum. Grandpa’s footsteps sounded on the porch carrying the tea tray. In a single second, three easy excuses flashed through Faris’s mind: blame the gray neighborhood cat, blame a sudden gust of wind, or hide the ball behind the hedge and pretend he saw nothing! He whispered to himself, "If I confess, Grandpa will be upset and maybe skip tonight’s story." Yet the longer he held onto the excuse, the heavier a cold stone seemed to press inside his chest.',
      },
      {
        chapterTitleAr: 'الفصل الرابع: خطوة الشجاع أمام الجميع',
        chapterTitleEn: 'Chapter 4: The Brave Step Forward',
        textAr:
          'خرج الجدّ إلى الحديقة وتوقف مذهولاً أمام الزجاج المتناثر، وقال بهدوء: «سبحان الله! كيف انكسر فانوس التوت؟». التفت فارس إلى سلمى فوجدها صامتة تنظر إليه بعينين مليئتين بالتشجيع. أخذ فارس نفساً عميقاً، أمسك كرته بيديه، ومشى نحو الجدّ بخطوات ثابتة رغم ارتجاف صوته، وقال بوضوح: «أنا الذي كسرته يا جدي. سلمى نبّهتني لكنني أصررتُ على اللعب هنا فارتفعت الكرة وكسرته. أنا آسف جداً، وسأجمع من مصروفي لأصلح زجاجه عند عمّ حسن الزجّاج».',
        textEn:
          'Grandpa stepped into the garden and paused in surprise at the sparkling shards. "SubhanAllah! How did the mulberry lantern break?" Faris glanced at Salma; she stayed quiet, looking back with gentle encouragement. Taking a deep breath, Faris picked up his football and walked straight to Grandpa. Though his voice trembled, his words were clear: "I broke it, Grandpa. Salma warned me, but I insisted on kicking here and the ball flew up. I am truly sorry, and I will save my allowance to replace the glass at Uncle Hassan’s workshop."',
      },
      {
        chapterTitleAr: 'الفصل الخامس: زجاجٌ ينكسر... وثقةٌ تصبح كالماس',
        chapterTitleEn: 'Chapter 5: Glass Breaks, Trust Shines Like Diamond',
        textAr:
          'انحنى الجدّ حتى صار في مستوى عيني فارس، ثم وضع يده الدافئة على كتفه وابتسم ابتسامة واسعة لم يتوقعها فارس أبداً. قال الجدّ: «الفانوس غالٍ عندي حقاً، لكن شجاعتك حين اخترتَ الحقيقة وأنت خائف أغلى عندي من ألف فانوس! الزجاج يُستبدل غداً عند عمّ حسن، أما الصدق فلو انكسر يصعب إصلاحه». وفي المساء، أحضر فارس المكنسة الصغيرة ونظّف المكان بحذر مع الجدّ، وعندما وضع رأسه على الوسادة شعر بخفّة عجيبة وكأن غيمة ثقيلة قد انقشعت عن قلبه إلى الأبد.',
        textEn:
          'Grandpa knelt down to meet Faris’s eyes, placed a warm hand on his shoulder, and smiled more brightly than Faris ever expected. "That lantern is dear to me," Grandpa said softly, "but your courage in choosing the truth even while scared is worth more to me than a thousand lanterns! Glass can be replaced tomorrow at Uncle Hassan’s shop; a broken trust is far harder to mend." That evening, Faris carefully swept up every shard beside Grandpa, and when his head touched the pillow, his heart felt light as a feather.',
      },
    ],
    grandpaQuestionAr: 'لو كنتَ مكان فارس وقلبك يدقّ بسرعة، ما أصعب لحظة في قول الحقيقة؟ وكيف تشعر بعدها؟',
    grandpaQuestionEn: 'If you were in Faris’s shoes with your heart racing, what is the hardest moment of telling the truth—and how does your heart feel right after?',
    heartSparkAr: 'الصدق يمنح القلب راحةً وثقةً لا تشتريها أي حيلة، ومن يصدق مع الناس يصدقه الله ويحبّه.',
    heartSparkEn: 'Truth gives the heart a lightness no excuse can ever buy—and honesty builds trust stronger than any glass.',
    keywords: ['الصدق', 'فانوس', 'فارس', 'سلمى', 'الجد', 'شجاعة', 'اعتراف', 'truth', 'lantern', 'honesty'],
  },
  {
    id: 'tale-02-unfinished-bridge',
    order: 2,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'الإتقان وحبّ التعلّم',
    valueBadgeEn: 'Mastery & Joy of Learning',
    title: {
      ar: 'مغامرة الجسر الخشبي الذي انهار مرتين',
      en: 'The Wooden Bridge That Collapsed Twice',
      es: 'El puente de madera que se derrumbó dos veces',
      fr: 'Le pont de bois qui s’est effondré deux fois',
      nl: 'De houten brug die twee keer instortte',
      de: 'Die Holzbrücke, die zweimal einstürzte',
      tr: 'İki Kez Çöken Ahşap Köprü Macerası',
      id: 'Petualangan Jembatan Kayu yang Runtuh Dua Kali',
      it: 'Il ponte di legno crollato due volte',
    },
    teaserAr:
      'مسابقة مدرسية لصنع أقوى جسر من أعواد الخشب، وفارس يريد الفوز بسرعة... لكن الجسر ينهار مرتين قبل موعد التسليم بساعات!',
    teaserEn:
      'A school contest to build the strongest popsicle-stick bridge—Faris rushes for a quick win, only to watch his bridge collapse twice hours before judging!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: إعلان المسابقة والحماس الكبير',
        chapterTitleEn: 'Chapter 1: The Contest Announcement',
        textAr:
          'عاد فارس من المدرسة وعيناه تلمعان بالحماس، فقد أعلن أستاذ العلوم عن مسابقة «المهندس الصغير»: على كل تلميذ أن يصنع جسراً من أعواد الخشب الخفيفة يتحمّل وزن كتابين سميكين دون أن ينثني. فتح فارس حقيبته وأفرغ عشرات الأعواد والغراء فوق طاولة بيت الشجرة، وهو يقول لسلمى: «سأنتهي منه في عشر دقائق فقط، ثم أذهب للعب!»',
        textEn:
          'Faris rushed home from school with sparkling eyes. His science teacher had announced the "Young Engineer" contest: build a bridge from wooden craft sticks strong enough to hold two thick encyclopedias without bending. Faris dumped dozens of sticks and glue onto the treehouse table and told Salma, "I’ll finish this in ten minutes flat, then go play!"',
      },
      {
        chapterTitleAr: 'الفصل الثاني: الانهيار الأول والثاني',
        chapterTitleEn: 'Chapter 2: The First and Second Collapse',
        textAr:
          'رصّ فارس الأعواد بشكل مستقيم ولصقها بسرعة دون أن ينتظر جفاف الغراء. وما إن وضع عليها كتاباً واحداً حتى سمع صوت «طَرقعة!» وانهار الجسر نصفين! غضب فارس، فأضاف كمية ضخمة من الغراء وأعاد اللصق بالطريقة نفسها دون أن يغيّر التصميم، فانهار للمرة الثانية وتلطخت يداه بالغراء. ألقى فارس الأعواد على الطاولة وقال بإحباط: «هذه المسابقة مستحيلة! أنا لستُ مهندساً ولن أشترك فيها!»',
        textEn:
          'Faris lined the sticks up flat and glued them hurriedly without waiting for them to dry. The moment he placed a single book on top—SNAP! The bridge buckled in half. Frustrated, he poured double the glue over the exact same flat design, and once again it collapsed, leaving his fingers sticky. He tossed the sticks aside and sighed, "This contest is impossible! I’m not an engineer and I’m quitting!"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: رحلة قصيرة بالمنظار مع الجدّ',
        chapterTitleEn: 'Chapter 3: A Glimpse Through Grandpa’s Telescope',
        textAr:
          'دخل الجدّ إلى بيت الشجرة وهو يحمل كوبين من الحليب الدافئ بالعسل، ولم يقل لفارس «لا تيأس» ولا «ذاكر جيداً»، بل أشار بهدوء إلى المنظار النحاسي عند النافذة وقال: «يا فارس، هل ترى ذلك الجسر الحديدي الكبير فوق النهر البعيد؟ انظر إلى شكله من خلال المنظار وأخبرني ما الشكل الهندسي الذي يتكرر فيه». نظر فارس بدهشة ثم صاح: «مثلثات! الجسر كله مبني من مثلثات متماسكة، وليس خطوطاً مستقيمة فقط!»',
        textEn:
          'Grandpa climbed into the treehouse carrying two mugs of warm honey milk. He didn’t lecture Faris about studying or quitting. Instead, he pointed toward the brass telescope by the round window. "Faris, look at the great iron bridge across the distant river. Tell me what shape repeats inside its beams." Faris peered through the lens and gasped: "Triangles! The whole bridge is woven from interlocking triangles, not flat lines!"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: سرّ المثلث وصبر الإتقان',
        chapterTitleEn: 'Chapter 4: The Secret of the Triangle and Patient Craft',
        textAr:
          'فتح الجدّ كتاباً مصوّراً عن عبقري الهندسة المسلم «الجزري» وعن الجسور الحجرية القديمة التي بقيت صامدة مئات السنين. جلست سلمى تساعد فارس في قصّ الأطراف بدقة، وبنى فارس هذه المرة شبكة من المثلثات المتساوية، ووضع فوق كل مفصل مشبك ورق حتى يجف الغراء تماماً في هدوء. لم يعد يتعجّل الانتهاء؛ بل استمتع بكل قطعة يضعها بإتقان وتركيز، وكأنه يبني جسراً حقيقياً سيعبر فوقه الناس.',
        textEn:
          'Grandpa opened an illustrated book showing the Muslim engineering genius Al-Jazari and stone bridges still standing after centuries. Salma sat beside Faris measuring each stick neatly, and this time Faris built a crisp lattice of equal triangles, clipping each joint gently so the glue could cure properly. He stopped rushing; instead, he felt a quiet pride in every neat angle he crafted.',
      },
      {
        chapterTitleAr: 'الفصل الخامس: لحظة الاختبار وتصفيق الفصل',
        chapterTitleEn: 'Chapter 5: The Test and the Classroom Applause',
        textAr:
          'في صباح اليوم التالي، وضع أستاذ العلوم كتاباً سميكاً فوق جسر فارس، فلم يتحرك مليمترًا واحداً! ثم وضع الكتاب الثاني، فالثالث، والرابع، والجسر صامد كالجبل! صفق التلاميذ بحرارة، وابتسم فارس وهو يهمس لصديقه: «السر ليس في كثرة الغراء، بل في الفهم والصبر وإتقان العمل». وفي تلك الليلة، نام فارس وهو يحلم بالجسر القادم الذي سيبنيه لحديقة الطيور.',
        textEn:
          'The next morning, the science teacher placed one heavy book on Faris’s bridge—it didn’t budge a millimeter! Then a second book, a third, even a fourth—and the bridge stood steady as a mountain! The whole class burst into applause, and Faris grinned at his friend: "The secret isn’t piling on glue—it’s understanding, patience, and doing work with care." That night, he drifted off dreaming of the miniature birdhouse bridge he would design next.',
      },
    ],
    grandpaQuestionAr: 'ما الشيء الذي حاولتَ فعله أول مرة فصعب عليك، ثم نجحتَ فيه حين صبرتَ وفهمتَ سرّه؟',
    grandpaQuestionEn: 'What is something that felt tricky the first time you tried it, until patience and curiosity helped you unlock its secret?',
    heartSparkAr: 'الله يحبّ من يتقن عمله بصبر وفهم؛ فالمحاولة الذكية تحوّل الفشل الأول إلى نجاح يفتخر به الجميع.',
    heartSparkEn: 'Allah loves work done with care and excellence—patient curiosity turns an early stumble into a triumph.',
    keywords: ['المذاكرة', 'الإتقان', 'الجسر', 'الهندسة', 'الصبر', 'الجزري', 'bridge', 'mastery', 'learning'],
  },
  {
    id: 'tale-03-secret-lunchbox',
    order: 3,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'العطاء في الخفاء',
    valueBadgeEn: 'Kindness in Secret',
    title: {
      ar: 'لغز صندوق الطعام الإضافي في الفصل',
      en: 'The Mystery of the Extra Lunchbox at School',
      es: 'El misterio de la lonchera extra en clase',
      fr: 'Le mystère de la boîte à goûter en plus',
      nl: 'Het mysterie van de extra lunchtrommel',
      de: 'Das Geheimnis der zweiten Brotdose',
      tr: 'Sınıftaki Fazla Beslenme Çantasının Sırrı',
      id: 'Misteri Kotak Bekal Tambahan di Kelas',
      it: 'Il mistero del cestino da pranzo in più',
    },
    teaserAr:
      'سلمى تلاحظ أن زميلتها الجديدة «مريم» تفتح حقيبتها وقت الفسحة وتغلقها سريعاً بخجل... فتبتكر خطة ذكية جداً تحفظ كرامتها وتملأ قلبها بالفرح!',
    teaserEn:
      'Salma notices her new classmate Maryam quietly closing an empty bag at recess—and invents a wonderfully clever plan that protects her friend’s dignity while warming her heart!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: ملاحظة صغيرة لا ينتبه لها أحد',
        chapterTitleEn: 'Chapter 1: A Quiet Detail Nobody Else Noticed',
        textAr:
          'في الأسبوع الأول من الدراسة، انتقلت تلميذة هادئة اسمها مريم إلى فصل سلمى. كانت مريم ذكية وخطّها جميل جداً، لكن سلمى لاحظت شيئاً غريباً لثلاثة أيام متتالية: حين يرنّ جرس الفسحة ويُخرج الأطفال شطائرهم وعصائرهم، كانت مريم تتجه إلى المكتبة وتقول بابتسامة خجولة: «أنا لستُ جائعة اليوم، أريد أن أقرأ كتاباً». لاحظت سلمى أن مريم تشرب الماء فقط، وعلمت بقلبها الصغير أن أسرة مريم تمرّ بضائقة مؤقتة.',
        textEn:
          'In the first week of school, a gentle new girl named Maryam joined Salma’s class. Maryam was bright and had neat handwriting, yet for three days in a row Salma noticed something quiet: when the recess bell rang and everyone opened sandwiches and fruit, Maryam slipped toward the library with a shy smile, saying, "I’m not hungry today, I just want to read." Salma saw she drank only water, and her tender heart sensed Maryam’s family was going through a tight week.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: كيف تساعد صديقتك دون أن تُحرجها؟',
        chapterTitleEn: 'Chapter 2: How to Help Without Embarrassing a Friend',
        textAr:
          'في المساء، جلست سلمى تفكر بعمق فوق سجادة بيت الشجرة، ثم سألت الجدّ: «يا جدي، لو أردتُ أن أُعطي صديقتي طعاماً، لكنني أخاف أن تخجل أو تشعر أنني أشفق عليها، فماذا أفعل؟». ابتسم الجدّ وعيناه تلمعان بالفخر، وقال: «أجمل هدية يا سلمى هي التي تجعل صاحبها يشعر أنه هو الذي يساعدك ويسعدك بمشاركته، لا العكس! فكّري بعقلك الذكي كيف تفعلين ذلك».',
        textEn:
          'That evening, Salma sat thoughtfully on the treehouse rug and asked Grandpa, "Grandpa, if I want to share food with a friend, but I’m afraid she’ll feel shy or think I pity her, what should I do?" Grandpa’s eyes shone with pride. "The loveliest gift, Salma, is one that makes your friend feel she is doing YOU a favor by sharing it with you! Use that bright mind of yours to think how."',
      },
      {
        chapterTitleAr: 'الفصل الثالث: خطة «لجنة التذوّق السرية»',
        chapterTitleEn: 'Chapter 3: The Secret Taste-Tester Plan',
        textAr:
          'فكّرت سلمى حتى أضاءت عيناها بفكرة رائعة! في الصباح، ساعدت أمها في إعداد فطائر الزعتر والجبن اللذيذة وقطع التفاح بالقرفة، ووضعتها في صندوقين متشابهين. وعندما رنّ جرس الفسحة، جلست سلمى بجانب مريم في ركن الحديقة وقالت بحماس حقيقي: «مريم! ساعديني من فضلك، لقد خبزتُ مع أمي فطائر جديدة اليوم، وأحتاج صديقة ذوقها رائع لتُقيّمها معي وتختار أيهما ألذّ: الزعتر أم الجبن؟ مستحيل آكل كل هذا وحدي!»',
        textEn:
          'Salma thought until her eyes lit up! The next morning, she helped her mother bake warm thyme-and-cheese pastries with cinnamon apple slices, packing two identical boxes. At recess, Salma sat beside Maryam on the garden bench and said with genuine excitement, "Maryam, I need your help! My mom and I tried a brand-new pastry recipe today, and I need an official taste-tester to judge which is better—thyme or cheese! There’s no way I can finish all this alone!"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: ضحكة تفتح باب الصداقة',
        chapterTitleEn: 'Chapter 4: A Laugh That Opens Friendship',
        textAr:
          'ارتاحت ملامح مريم فوراً واختفى خجلها، وضحكت قائلة: «موافقة! سأكون حَكَم التذوّق العادل». تذوّقت الفطيرة الأولى ثم الثانية وقالت بجدية مضحكة: «فطيرة الزعتر تأخذ عشرة من عشرة، والجبن عشرة ونصف!». ومنذ ذلك اليوم، صارت سلمى ومريم تتشاركان الفسحة معاً، وكانت مريم تساعد سلمى في تحسين خطّها العربي وتعلمها كيف ترسم الفراشات بدقة مذهلة.',
        textEn:
          'Maryam’s shoulders relaxed immediately and her shyness melted into a bright laugh. "Deal! I’ll be the official judge." She tasted the first pastry, then the second, and announced solemnly, "Thyme gets ten out of ten, and cheese gets ten and a half!" From that day on, Salma and Maryam always shared recess—and Maryam happily coached Salma on beautiful Arabic calligraphy and how to draw delicate butterflies.',
      },
      {
        chapterTitleAr: 'الفصل الخامس: سرّ البركة التي لا تنقص',
        chapterTitleEn: 'Chapter 5: The Blessing That Never Shrinks',
        textAr:
          'بعد أسبوعين، جاءت مريم ذات صباح تحمل كعكاً منزلياً دافئاً صنعته والدتها وقدمته لسلمى قائلة: «أبي بدأ عمله الجديد، وأمي أرسلت لكِ هذا الكعك لتكوني أنتِ حَكَم التذوّق اليوم!». وعندما حكت سلمى للجدّ ما حدث قبل النوم، قال لها وهو يطفئ المصباح الصغير: «شفتِ يا سلمى؟ الطعام الذي قاسمتِه بحبّ وأدب، عاد لكِ صداقةً دافئة وضحكةً لا تُنسى».',
        textEn:
          'Two weeks later, Maryam arrived one morning holding warm homemade date cookies her mother had baked. "My dad started his new job," Maryam beamed, "and my mom sent these so YOU can be the official taste-tester today!" When Salma told Grandpa before bed, he dimmed the bedside lantern and smiled: "You see, Salma? The meal you shared with grace and kindness returned as a warm friendship neither of you will ever forget."',
      },
    ],
    grandpaQuestionAr: 'لماذا أحبّت مريم فكرة «حَكَم التذوّق» أكثر مما لو قالت لها سلمى «خذي هذا الطعام»؟',
    grandpaQuestionEn: 'Why did Maryam feel so happy with the "official taste-tester" idea instead of being handed food out of pity?',
    heartSparkAr: 'أجمل العطاء ما يحفظ كرامة الناس ويجعلهم يبتسمون؛ فالصدقة باللطف تُضاعف الفرح في قلبين معاً.',
    heartSparkEn: 'The finest generosity protects dignity and brings smiles—gentle kindness doubles joy in two hearts at once.',
    keywords: ['الصدقة', 'العطاء', 'الكرامة', 'الطعام', 'سلمى', 'مريم', 'صداقة', 'charity', 'kindness', 'sharing'],
  },
  {
    id: 'tale-04-five-minute-storm',
    order: 4,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'ترويض الغضب',
    valueBadgeEn: 'Taming Anger',
    title: {
      ar: 'مغامرة «فارس» مع عاصفة الدقائق الخمس',
      en: 'Faris and the Five-Minute Storm',
      es: 'Faris y la tormenta de cinco minutos',
      fr: 'Faris et la tempête de cinq minutes',
      nl: 'Faris en de vijf-minutenstorm',
      de: 'Faris und der Fünf-Minuten-Sturm',
      tr: 'Faris ve Beş Dakikalık Fırtına',
      id: 'Faris dan Badai Lima Menit',
      it: 'Faris e la tempesta di cinque minuti',
    },
    teaserAr:
      'أخوه الصغير يُسقط قلعة المكعبات التي استغرق بناؤها ساعتين! لحظة غضب عاصفة توشك أن تُفسد اليوم كله... حتى يتذكر فارس سرّ «قبطان السفينة»!',
    teaserEn:
      'His little brother accidentally topples the castle Faris spent two hours building! A storm of anger threatens to ruin the whole evening—until Faris remembers the Ship Captain’s secret!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: قلعة الساعتين والبرج الأخير',
        chapterTitleEn: 'Chapter 1: The Two-Hour Castle and the Final Tower',
        textAr:
          'قضى فارس بعد ظهر يوم السبت كله يبني أضخم قلعة من المكعبات الملوّنة على سجادة الصالة: لها أربعة أبراج عالية، وبوابة متحركة، وجسر صغير. لم يبقَ سوى وضع العَلَم الذهبي الصغير فوق أعلى برج لالتقاط صورة تذكارية يريها للجدّ. وقف فارس بحذر شديد يحبس أنفاسه وهو يرفع يده ببطء نحو القمة.',
        textEn:
          'Faris spent all Saturday afternoon building his grandest colorful block castle on the living-room rug: four tall towers, a drawbridge, and a courtyard gate. All that remained was placing the tiny golden flag atop the highest spire so Grandpa could take a picture. Holding his breath, Faris reached slowly toward the peak.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: سقوط القلعة في ثانية واحدة',
        chapterTitleEn: 'Chapter 2: The Castle Falls in One Second',
        textAr:
          'فجأة، ركض أخوه الصغير «يوسف» ذو السنوات الثلاث وهو يطارد كرته المطاطية ضاحكاً، فتعثّرت قدمه الصغيرة في طرف السجادة وسقط مباشرة فوق البرج الأوسط! في ثانية واحدة، تطايرت مئتا قطعة ملوّنة في كل اتجاه بصوت مدوٍّ. وقف يوسف مذهولاً، بينما شعر فارس بموجة حارّة تصعد من صدره إلى وجهه، وتشدّ قبضتاه، وكأن بركاناً صغيراً يوشك أن ينفجر بالصراخ!',
        textEn:
          'Suddenly, his three-year-old brother Yusuf came giggling after a bouncy ball, tripped on the rug’s corner, and tumbled straight into the center tower! In one second, two hundred colorful blocks clattered everywhere. Little Yusuf froze wide-eyed, while a hot wave surged up Faris’s chest into his cheeks, clenching his fists like a tiny volcano about to erupt!',
      },
      {
        chapterTitleAr: 'الفصل الثالث: سرّ القبطان في وسط العاصفة',
        chapterTitleEn: 'Chapter 3: The Captain’s Secret Inside the Storm',
        textAr:
          'كاد فارس يصرخ في وجه يوسف ويبكيه، لكن عينيه وقعتا على سفينة خشبية صغيرة فوق الرفّ كان الجدّ قد أهداها له، فتذكر كلام الجدّ: «الغضب مثل عاصفة بحرية عمرها خمس دقائق فقط؛ القبطان الضعيف يكسر دفة السفينة في العاصفة، أما القبطان الشجاع فيجلس هادئاً، يشرب رشفة ماء بارد، ويترك الرياح تمرّ دون أن تؤذي أحداً». سار فارس خطوتين إلى الخلف، وجلس على الأريكة كما لو كان يمسك بدفة سفينته، وأخذ ثلاثة أنفاس بطيئة وقال بصوت منخفض: «أعوذ بالله من الشيطان الرجيم».',
        textEn:
          'Faris was one breath away from yelling and making Yusuf cry. Then his eyes caught the little wooden sailboat Grandpa had placed on the shelf, and he remembered Grandpa’s words: "Anger is a five-minute sea storm. A careless captain snaps the rudder; a brave captain sits steady, takes a sip of cool water, and lets the wind pass without hurting anyone." Faris stepped back, sat down on the sofa like a steady captain, took three slow breaths, and whispered, "A’udhu billahi minash-shaytanir-rajim."',
      },
      {
        chapterTitleAr: 'الفصل الرابع: المفاجأة غير المتوقعة',
        chapterTitleEn: 'Chapter 4: The Unexpected Turn',
        textAr:
          'ذهب فارس إلى المطبخ وشرب نصف كوب من الماء البارد، ثم غسل وجهه بماء منعش. حين عاد إلى الصالة، وجد يوسف الصغير يحاول بكلتا يديه الصغيرتين أن يضع مكعبين فوق بعضهما وهو يقول ببراءة: «آسف يا فارس... ببنيها تاني!». ذابت بقايا الغضب من قلب فارس في لحظة، وابتسم وهو يجلس بجانبه قائلاً: «ما رأيك أن تصبح مساعد المهندس، وتبني معي قلعة أكبر وأقوى لا تقع أبداً؟»',
        textEn:
          'Faris walked to the kitchen, drank half a glass of cool water, and splashed fresh water over his face. When he returned, tiny Yusuf was trying with both chubby hands to stack two blocks together, saying softly, "Sorry Faris... I fix it!" The last spark of anger melted right out of Faris’s chest. He smiled and knelt beside him: "How about you become Assistant Builder, and we build an even bigger castle together?"',
      },
      {
        chapterTitleAr: 'الفصل الخامس: وسام القبطان الأقوى',
        chapterTitleEn: 'Chapter 5: The Strongest Captain’s Medal',
        textAr:
          'خلال نصف ساعة، كانت القلعة الجديدة جاهزة — هذه المرة بقاعدة عريضة ومتينة — ووضع يوسف العَلَم الذهبي بيده الصغيرة فوق القمة وهو يصفق فرحاً! وعندما جاء الجدّ ورأى الضحكة على وجه الأخوين، همس لفارس: «هل تعرف من هو أقوى بطل في العالم يا فارس؟ ليس من يهزم الناس بالعضلات، بل القبطان الذي ينتصر على عاصفة غضبه في دقيقتين!»',
        textEn:
          'Within half an hour, the new castle stood tall—this time with an extra-sturdy base—and little Yusuf proudly placed the golden flag on top, clapping his hands! When Grandpa arrived and saw both brothers beaming, he whispered to Faris: "Do you know who the strongest hero in the world is? Not the one who wins by muscle, but the captain who calms his own storm in two minutes!"',
      },
    ],
    grandpaQuestionAr: 'عندما تهبّ «عاصفة الغضب» في صدرك، أي خطوة تساعدك أسرع: الجلوس، أم شرب الماء، أم التنفس ببطء؟',
    grandpaQuestionEn: 'When a "five-minute anger storm" blows into your chest, what helps you steer best: sitting down, drinking cool water, or taking three slow breaths?',
    heartSparkAr: 'القوة الحقيقية أن تملك نفسك عند الغضب فتحوّل لحظة توتر إلى ضحكة ومحبة تدوم.',
    heartSparkEn: 'True strength is steering your heart when angry, turning a tense moment into lasting love.',
    keywords: ['الغضب', 'الحلم', 'الصبر', 'أخ', 'القوة', 'فارس', 'anger', 'patience', 'calm', 'brother'],
  },
  {
    id: 'tale-05-clock-of-prayers',
    order: 5,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'جمال الصلاة والسكينة',
    valueBadgeEn: 'Beauty of Prayer & Peace',
    title: {
      ar: 'سرّ المحطات الخمس في قطار اليوم السعيد',
      en: 'The Five Peaceful Stations of the Day’s Express Train',
      es: 'Las cinco estaciones tranquilas del tren del día',
      fr: 'Les cinq gares paisibles du train de la journée',
      nl: 'De vijf rustige stations van de dagtrein',
      de: 'Die fünf friedlichen Stationen des Tageszugs',
      tr: 'Mutlu Günün Beş Huzur İstasyonu',
      id: 'Lima Stasiun Damai Kereta Hari yang Bahagia',
      it: 'Le cinque stazioni serene del treno del giorno',
    },
    teaserAr:
      'لماذا يبتسم الجدّ كلما سمع الأذان، بينما كان فارس يظن أن اللعب سيتوقف؟ رحلة تخيّلية مدهشة على متن «قطار المحطات الخمس»!',
    teaserEn:
      'Why does Grandpa always smile when the Adhan sounds, while Faris worried playtime had to pause? Climb aboard an imaginative journey through the Five Stations of the Day!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: السؤال الذي حيّر فارس',
        chapterTitleEn: 'Chapter 1: The Question That Puzzled Faris',
        textAr:
          'كان فارس يلعب لعبة سباق القطارات على الطاولة عندما ارتفع صوت أذان العصر عذباً من مئذنة المسجد القريب. توقف الجدّ عن قراءة كتابه، ابتسم ابتسامة هادئة وكأنه تلقّى رسالة من صديق عزيز، ثم قام يتوضأ. تعجّب فارس وسأله: «يا جدي، أنت لا تتضايق أبداً حين يقطع الأذان عملك؛ بل تفرح! لماذا؟»',
        textEn:
          'Faris was racing toy trains across the table when the sweet call of the Asr Adhan floated from the nearby minaret. Grandpa set down his book, smiled as warmly as if a dear friend had just knocked on the door, and stood up for Wudu. Faris looked puzzled: "Grandpa, you never seem annoyed when the Adhan pauses what you’re doing—you actually look happy! Why?"',
      },
      {
        chapterTitleAr: 'الفصل الثاني: القطار الذي نسِي محطة الوقود',
        chapterTitleEn: 'Chapter 2: The Train That Skipped Its Refuel Station',
        textAr:
          'أشار الجدّ إلى قطار فارس الصغير وقال بمرح: «تخيّل يا بطل أن قطارك هذا يسير من الفجر حتى الليل دون أن يتوقف أبداً في أي محطة ليتزود بالماء والطاقة، ودون أن ينظف نوافذه من الغبار. ماذا سيحدث له عند المساء؟». ضحك فارس: «سيتعب محركه ويتعطل، ولن يرى الركاب جمال الطريق من النوافذ المغبّرة!». قال الجدّ: «بالضبط! يومنا كله رحلة قطار رائعة، والصلوات الخمس هي المحطات الخمس التي تغسل الغبار عن قلوبنا وتشحننا بالهدوء والطاقة».',
        textEn:
          'Grandpa pointed playfully at Faris’s toy locomotive. "Imagine, champ, if your train sped from dawn till night without ever stopping at a station for fresh water and fuel, or wiping dust off its windows. What would happen by evening?" Faris laughed: "Its engine would sputter out, and the passengers couldn’t see the scenery!" "Exactly!" Grandpa smiled. "Our whole day is a wonderful train journey, and the five prayers are the five cozy stations that rinse away dust and recharge our hearts."',
      },
      {
        chapterTitleAr: 'الفصل الثالث: تجربة «محطة الماء المنعش»',
        chapterTitleEn: 'Chapter 3: Trying the Cool Water Station',
        textAr:
          'في ذلك اليوم، كان فارس متعباً قليلاً من واجبات الحساب ومشغول البال بمسألة صعبة لم يعرف حلها. قرر أن يجرّب بنفسه فكرة «المحطة»: ذهب مع الجدّ، وغسل وجهه ويديه بالماء البارد ببطء وهو يشعر بالانتعاش يسري في رأسه، ثم وقف بجانب الجدّ على السجادة الزرقاء الهادئة وقرأ الفاتحة وسورة الإخلاص بصوت خافت ومطمئن، دون عجلة ولا استعجال.',
        textEn:
          'That afternoon, Faris felt tired from a tricky math problem he hadn’t been able to solve. He decided to test the "station" idea himself. He walked with Grandpa, splashed cool water slowly over his hands and face until his mind felt crisp and refreshed, then stood beside Grandpa on the calm blue rug, reciting Al-Fatihah and Al-Ikhlas gently without hurrying.',
      },
      {
        chapterTitleAr: 'الفصل الرابع: لحظة السجود التي حلّت اللغز',
        chapterTitleEn: 'Chapter 4: The Moment of Peace That Cleared His Mind',
        textAr:
          'عندما سجد فارس، شعر بسكون عجيب، وكأن ضجيج الأفكار المزدحمة في رأسه قد توقف تماماً! همس في سجوده بدعاء بسيط: «يا رب اجعل يومي جميلاً، وعلّمني ما ينفعني». وبعد أن سلّم، عاد إلى دفتر الحساب بعقل صافٍ ومبتسم — وما هي إلا دقيقتان حتى اكتشف الحلّ الصحيح للمسألة التي حيّرته ساعة كاملة!',
        textEn:
          'When Faris bowed in sujud, a wonderful stillness wrapped around him, as if all the noisy tangled thoughts in his head had suddenly quieted. He whispered a simple dua: "O Allah, make my day bright, and teach me what is good." After finishing prayer, he returned to his math notebook with a clear, cheerful mind—and in just two minutes he spotted the exact answer that had stumped him for an hour!',
      },
      {
        chapterTitleAr: 'الفصل الخامس: تذكرة السعادة كل يوم',
        chapterTitleEn: 'Chapter 5: A Daily Ticket to Calm',
        textAr:
          'رفع فارس يده ضاحكاً وهو يري سلمى دفتره المحلول وقال: «محطة العصر شحنت عقلي مثل الصاروخ!». ومنذ ذلك المساء، لم يعد فارس ينظر إلى الأذان كشيء يقطع اللعب، بل كجرس لطيف يدعوه لاستراحة دافئة مع ربّه الرحيم، يعود بعدها أهدأ وأذكى وأكثر سعادة.',
        textEn:
          'Faris held up his solved notebook laughing and told Salma, "The Asr station recharged my brain like a rocket!" From that evening onward, Faris never saw the Adhan as an interruption to playtime—he heard it as a gentle invitation to a peaceful recharge with his Merciful Lord, returning calmer, brighter, and happier every time.',
      },
    ],
    grandpaQuestionAr: 'أي محطة من المحطات الخمس تحبّها أكثر: الفجر الهادئ، أم العصر المنعش، أم المغرب وقت الغروب؟',
    grandpaQuestionEn: 'Which of the five stations feels most special to you: peaceful Fajr dawn, refreshing Asr, or golden sunset Maghrib?',
    heartSparkAr: 'الصلاة ليست عبئاً يقطع الفرح؛ بل هي استراحة القلب الدافئة التي تجدّد السكينة والنور طوال اليوم.',
    heartSparkEn: 'Prayer never steals joy—it is the warm resting station that refreshes peace and light throughout the day.',
    keywords: ['الصلاة', 'الأذان', 'الوضوء', 'السكينة', 'المحطات الخمس', 'فارس', 'prayer', 'salah', 'peace'],
  },
  {
    id: 'tale-06-lost-wallet-park',
    order: 6,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'الأمانة ومراقبة الله',
    valueBadgeEn: 'Trustworthiness & Integrity',
    title: {
      ar: 'المحفظة البنية تحت المقعد الخشبي',
      en: 'The Brown Leather Wallet Beneath the Park Bench',
      es: 'La cartera marrón bajo el banco del parque',
      fr: 'Le portefeuille marron sous le banc du parc',
      nl: 'De bruine portemonnee onder de parkbank',
      de: 'Die braune Geldbörse unter der Parkbank',
      tr: 'Park Bankının Altındaki Kahverengi Cüzdan',
      id: 'Dompet Cokelat di Bawah Bangku Taman',
      it: 'Il portafoglio marrone sotto la panchina',
    },
    teaserAr:
      'في حديقة الحيّ الهادئة، يعثر فارس وسلمى على محفظة جلدية مليئة بالنقود ولا يوجد أحد حولهما... كيف سيجدان صاحبها قبل أن يغادر الحي؟',
    teaserEn:
      'In the quiet neighborhood park, Faris and Salma spot a leather wallet full of cash with nobody around—how will they track down its rightful owner before sunset?',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: الاكتشاف اللامع تحت الأوراق',
        chapterTitleEn: 'Chapter 1: A Discovery Under the Fallen Leaves',
        textAr:
          'بينما كان فارس وسلمى يجمعان أوراق الشجر الصفراء لعمل لوحة خريفية، لمحت سلمى شيئاً جلديّاً بنياً يطلّ من تحت المقعد الخشبي قرب نافورة الحديقة. التقطته بدهشة؛ كانت محفظة أنيقة ثقيلة قليلاً. نظرا حولهما يميناً ويساراً، لكن الحديقة كانت شبه خالية إلا من بائع الفشار عند البوابة البعيدة.',
        textEn:
          'While Faris and Salma gathered golden autumn leaves for an art collage, Salma spotted a brown leather corner peeking from beneath the wooden bench by the fountain. She picked it up in surprise—it was a neat, heavy wallet. They glanced left and right, but the park was nearly empty except for the popcorn vendor near the far gate.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: البطاقة التي كشفت القصة',
        chapterTitleEn: 'Chapter 2: The Card That Told a Story',
        textAr:
          'أسرع الاثنان بالمحفظة إلى الجدّ الذي كان يجلس على مقعد قريب. فتح الجدّ المحفظة بحذر أمامهما ليبحث عن اسم صاحبها دون أن يمسّ النقود، فوجد فيها بطاقة عمل باسم «الأستاذ طارق — صيدلية الشفاء»، وبداخلها أيضاً وصفة طبية صغيرة لدواء طفل! شهقت سلمى وقالت: «يا إلهي! هذا الرجل ربما يكون الآن في قلق شديد لأنه يحتاج النقود لشراء الدواء لابنه!»',
        textEn:
          'Both children hurried straight to Grandpa on the nearby bench. Careful not to disturb the bills, Grandpa opened the wallet looking for an ID and found a business card reading "Tariq — Al-Shifa Pharmacy" along with a folded prescription for a child’s medicine! Salma gasped, "Oh no! He must be terribly worried right now if he needs this for his child’s medicine!"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: سباق مع غروب الشمس',
        chapterTitleEn: 'Chapter 3: A Race Against Sunset',
        textAr:
          'لم تكن الصيدلية بعيدة، لكن الشمس بدأت تميل نحو الغروب. قال فارس بحماس: «يا جدي، هل يمكننا الذهاب إلى الصيدلية الآن قبل أن يُغلقوا أو يضطر للعودة؟». سار الثلاثة بخطوات سريعة نحو شارع الياسمين. وفي الطريق، سأل فارس: «يا جدي، ماذا لو لم نجد أحداً يعرفنا في الحديقة؟». ابتسم الجدّ وأشار إلى السماء الملوّنة بالشفق البرتقالي وقال: «يكفي أن الله يرانا ويعرف أننا اخترنا أن نكون سبباً في تفريج همّ إنسان».',
        textEn:
          'The pharmacy was only three blocks away, though the sun was dipping low. "Grandpa, can we walk over right now before he leaves or panics?" asked Faris eagerly. The three hurried down Jasmine Street. Along the way, Faris asked, "Grandpa, nobody in the park even saw us pick it up—why does it feel so urgent?" Grandpa smiled toward the glowing orange twilight sky: "Because Allah sees us, and there is no better feeling than lifting worry off another person’s heart."',
      },
      {
        chapterTitleAr: 'الفصل الرابع: دموع الفرح عند باب الصيدلية',
        chapterTitleEn: 'Chapter 4: Tears of Relief at the Pharmacy Door',
        textAr:
          'عندما وصلوا، كان الأستاذ طارق يقف عند الباب يفتّش جيوبه بقلق شديد ووجهه شاحب. تقدّم فارس وسلمى بأدب وقالا: «عمّو طارق، هل أضعتَ شيئاً في حديقة النافورة؟». وما إن رأى المحفظة في يد الجدّ حتى تهلّل وجهه كالشمس، وتنفس الصعداء قائلاً: «الحمد لله! كانت فيها نقود دواء ابنتي وبطاقاتي كلها! بارك الله فيكم يا أبطال، الدنيا ما زالت بخير ما دام فيها أطفال أمناء مثلكم!»',
        textEn:
          'When they arrived, Mr. Tariq was standing by the doorway frantically checking his pockets, pale with worry. Faris and Salma stepped forward politely: "Uncle Tariq, did you happen to drop something by the fountain park?" The instant he saw his wallet in Grandpa’s hand, his face lit up like sunrise. "Alhamdulillah! My daughter’s medicine money and all my IDs were inside! May Allah bless you, young heroes—the world is bright as long as honest kids like you are in it!"',
      },
      {
        chapterTitleAr: 'الفصل الخامس: أحلى جائزة في المساء',
        chapterTitleEn: 'Chapter 5: The Sweetest Reward of the Evening',
        textAr:
          'أصرّ الأستاذ طارق أن يقدّم لهما قطعة حلوى، لكن سلمى قالت بابتسامة مهذبة: «دعوتك الجميلة لنا ولجدّنا هي أحلى هدية يا عمّو!». وعندما عادوا إلى البيت، شعر فارس وسلمى بدفء غريب في قلبيهما؛ فقد أدركا أن الأمين يحرسه الله ويجعل الناس يثقون به ويحبّونه أينما ذهب.',
        textEn:
          'Mr. Tariq tried to press a treat into their hands, but Salma smiled politely: "Your kind prayer for us and our grandpa is the sweetest gift, Uncle!" Walking home under the first evening stars, Faris and Salma felt a warm glow inside—they knew firsthand that trustworthiness brings peace to both the giver and the receiver.',
      },
    ],
    grandpaQuestionAr: 'كيف تخيّلتَ شعور الأستاذ طارق في اللحظة التي عادت فيها محفظته إليه؟',
    grandpaQuestionEn: 'How do you imagine Mr. Tariq felt the exact second his wallet was placed back in his hands?',
    heartSparkAr: 'الأمانة تاجٌ يضيء على رأس صاحبه في السرّ والعلن، وتفريج همّ الناس من أحبّ الأعمال إلى الله.',
    heartSparkEn: 'Trustworthiness is a crown that shines in private and public, and easing someone’s worry is among the dearest deeds to Allah.',
    keywords: ['الأمانة', 'المحفظة', 'المراقبة', 'فارس', 'سلمى', 'honesty', 'wallet', 'trust'],
  },
  {
    id: 'tale-07-grandma-jasmine-pot',
    order: 7,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'courtyard_bakery',
    valueBadgeAr: 'برّ الوالدين والكبار',
    valueBadgeEn: 'Honoring Parents & Elders',
    title: {
      ar: 'مفاجأة أصيص الياسمين لجارهم العمّ محمود',
      en: 'The Jasmine Pot Surprise for Neighbor Uncle Mahmoud',
      es: 'La sorpresa de la maceta de jazmín',
      fr: 'La surprise du pot de jasmin pour Oncle Mahmoud',
      nl: 'De verrassing van de jasmijnpot',
      de: 'Die Jasmin-Überraschung für Onkel Mahmoud',
      tr: 'Mahmut Amca İçin Yasemin Saksısı Sürprizi',
      id: 'Kejutan Pot Melati untuk Paman Mahmoud',
      it: 'La sorpresa del vaso di gelsomino',
    },
    teaserAr:
      'العمّ محمود المسنّ لم يعد يخرج ليجلس على شرفته كما اعتاد بسبب ألم ركبتيه... فتقرر سلمى وفارس أن ينقلا له جمال الحديقة حتى باب بيته!',
    teaserEn:
      'Elderly Uncle Mahmoud can no longer walk down to the garden because of his sore knees—so Salma and Faris decide to bring the scent of the garden right up to his doorstep!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: الكرسي الفارغ في الحديقة',
        chapterTitleEn: 'Chapter 1: The Empty Chair in the Courtyard',
        textAr:
          'في كل صباح، كان العمّ محمود — جارهم العجوز الطيب الذي يحفظ أسماء كل الزهور — يجلس على الكرسي الحجري في ساحة البناية يسقي شتلات النعناع ويحيّي الأطفال بابتسامة حانية. لكن مضى أسبوع كامل والكرسي فارغ! سألت سلمى والدتها بقلق، فأخبرتها أن ركبتي العمّ محمود تؤلمانه قليلاً هذا الشهر فنصحه الطبيب بالراحة في البيت.',
        textEn:
          'Every morning, kind elderly Uncle Mahmoud—who knew the name of every flower on the street—used to sit on the courtyard bench watering mint pots and greeting the children. Yet a whole week passed with his chair empty! Salma asked her mother, who explained that Uncle Mahmoud’s knees were aching this month and the doctor advised him to rest indoors.',
      },
      {
        chapterTitleAr: 'الفصل الثاني: فكرة صغيرة تنمو كالزهرة',
        chapterTitleEn: 'Chapter 2: A Small Idea That Blooms Like a Flower',
        textAr:
          'في بيت الشجرة، قالت سلمى لفارس: «العمّ محمود يحبّ رائحة الياسمين والنعناع كثيراً، أكيد يشعر بالملل وحده في الشقة». أومأ فارس وقال: «ما رأيك أن نزرع له أصيصاً صغيراً فيه ياسمين أبيض ونعناع أخضر، ونرسم على الأصيص شمساً ونجوماً بألواننا المائية؟». وافقت سلمى بحماس، لكنهما واجهتا عقبة: كيف سيجدان تربة جيدة وشتلة ياسمين طازجة بمصروفهما الصغير؟',
        textEn:
          'Up in the treehouse, Salma told Faris, "Uncle Mahmoud loves the scent of jasmine and mint so much—he must feel lonely sitting indoors." Faris nodded: "What if we plant him a small pot of white jasmine and fresh mint, and paint sunny patterns on the clay pot?" Salma loved it, though they hit a snag: how could they afford good soil and a healthy jasmine sprout with their small allowance?',
      },
      {
        chapterTitleAr: 'الفصل الثالث: التعاون يفتح الأبواب',
        chapterTitleEn: 'Chapter 3: Teamwork Opens Doors',
        textAr:
          'استشارا الجدّ الذي ابتسم وقال: «الخير يتضاعف حين نتعاون! عندي تربة خصبة في الحديقة وأصيص فخاري نظيف، وسأعطيكما فرعاً من شجرة الياسمين لدينا ليزهر سريعاً، وأنتما تتولّيان التنظيف والتلوين والغرس». عمل الأخوان طوال العصر بجدّ وفرح: نظّفا الأصيص، ولوناه بالأخضر والذهبي، وكتبت سلمى بخط جميل: «إلى جارنا الغالي عمّ محمود — الحديقة تسلّم عليك!».',
        textEn:
          'They asked Grandpa, who smiled warmly: "Goodness multiplies when we team up! I have rich garden soil, a clean clay pot, and a blooming jasmine cutting ready to root—and you two can paint, plant, and decorate it." All afternoon they worked with joyful care, painting emerald vines and golden stars on the pot, and Salma wrote neatly on a card: "To dear Uncle Mahmoud—the garden sends its salaams!"',
      },
      {
        chapterTitleAr: 'الفصل الرابع: طرقات لطيفة وابتسامة تُضيء البيت',
        chapterTitleEn: 'Chapter 4: Gentle Knocks and a Radiant Smile',
        textAr:
          'في المساء، صعد الجدّ مع فارس وسلمى وطرقوا باب العمّ محمود برفق. وما إن فتح الباب ورأى الصغيرين يحملان أصيص الياسمين الفوّاح، حتى اغرورقت عيناه بفرحة دافئة وقال: «يا الله! لقد أحضرتم الربيع كله إلى شرفتي!». دعاهم للجلوس خمس دقائق، وحكى لهم قصة قديمة عن طائر الحسون الذي بنى عشّه فوق شباكه عندما كان طفلاً.',
        textEn:
          'That evening, Grandpa walked upstairs with Faris and Salma and knocked gently. When Uncle Mahmoud opened the door and saw the two children holding the fragrant jasmine pot, his eyes glistened with warmth. "Oh my! You brought the whole spring right to my balcony!" He invited them in for five minutes and told them a delightful tale about a goldfinch that built a nest on his windowsill when he was a boy.',
      },
      {
        chapterTitleAr: 'الفصل الخامس: عادة الخميس الجميلة',
        chapterTitleEn: 'Chapter 5: The Sweet Thursday Tradition',
        textAr:
          'منذ ذلك اليوم، أصبح كل خميس موعداً لـ «زيارة الخمس دقائق» للاطمئنان على العمّ محمود وسقاية الياسمين وإحضار الخبز الدافئ له من المخبز. وأدرك فارس وسلمى أن إدخال السرور على قلب إنسان كبير السنّ يصنع في البيت بركة لا تُرى بالعين، لكن القلب يشعر بها كل ليلة.',
        textEn:
          'From that day on, every Thursday became their "Five-Minute Visit" to check on Uncle Mahmoud, water his jasmine, and drop off warm bread from the bakery. Faris and Salma discovered that bringing joy to an elder’s heart fills the whole home with a quiet blessing you can feel every single night.',
      },
    ],
    grandpaQuestionAr: 'من هو الشخص الكبير في عائلتك أو جيرانك الذي سيفرح كثيراً لو سألتَ عنه أو أهديته كلمة حلوة غداً؟',
    grandpaQuestionEn: 'Who is an elder in your family or neighborhood who would smile brightly if you checked on them or shared a sweet drawing tomorrow?',
    heartSparkAr: 'احترام الكبار والسؤال عن الجيران يملأ الدنيا دفئاً، ومن يرحم الكبار يكرمه الله طوال حياته.',
    heartSparkEn: 'Honoring elders and caring for neighbors fills the world with warmth—and mercy always returns tenfold.',
    keywords: ['الجار', 'بر الكبار', 'الياسمين', 'الرحمة', 'العم محمود', 'neighbor', 'elders', 'jasmine'],
  },
  {
    id: 'tale-08-screen-detective',
    order: 8,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'تنظيم الوقت والانتباه',
    valueBadgeEn: 'Time Balance & Wonder',
    title: {
      ar: 'مغامرة اليوم الذي انطفأت فيه كل الشاشات!',
      en: 'The Day Every Screen Went Dark!',
      es: 'El día en que se apagaron todas las pantallas',
      fr: 'Le jour où tous les écrans se sont éteints',
      nl: 'De dag dat alle schermen uitgingen',
      de: 'Der Tag, an dem alle Bildschirme ausgingen',
      tr: 'Tüm Ekranların Kapandığı Gün',
      id: 'Hari Ketika Semua Layar Padam!',
      it: 'Il giorno in cui tutti gli schermi si spensero',
    },
    teaserAr:
      'ينقطع الإنترنت والكهرباء عن الحيّ كله لثلاث ساعات، فيظن فارس أن الملل سيهزمه... لكن الجدّ يفتح صندوقاً خشبياً عجيباً يقلب المساء إلى أروع مغامرة!',
    teaserEn:
      'A three-hour power outage turns off every screen in the neighborhood! Faris braces for total boredom—until Grandpa opens a mysterious wooden chest that turns the evening into pure magic!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: السكون المفاجئ في المساء',
        chapterTitleEn: 'Chapter 1: The Sudden Evening Blackout',
        textAr:
          'كان فارس مندمجاً في لعبة على الجهاز اللوحي منذ ساعة كاملة، ولم ينتبه حتى أن الشمس غربت. وفجأة... «تِك!» انطفأت المصابيح، وتوقف جهاز التوجيه، وساد السكون كل الغرف! تنهّد فارس بضيق وقال: «يا إلهي! انقطعت الكهرباء! ماذا سنفعل الآن لثلاث ساعات كاملة؟ سأموت من الملل!»',
        textEn:
          'Faris had been glued to a tablet game for an entire hour without even noticing sunset. Suddenly—CLICK! The lights went out, the Wi-Fi stopped blinking, and quiet filled every room! Faris groaned, "Oh no, the power’s out! What on earth will we do for three whole hours? I’m going to be so bored!"',
      },
      {
        chapterTitleAr: 'الفصل الثاني: صندوق «مخترعي الظلام»',
        chapterTitleEn: 'Chapter 2: The Box of Shadow Inventors',
        textAr:
          'أشعل الجدّ فانوسين دافئين يعملان بالبطارية، فتراقصت الظلال الذهبية على الجدران، ثم أنزل من فوق الخزانة صندوقاً خشبياً قديماً وقال بغموض مرح: «أهلاً بكم في ليلة السماء الصافية! هل تعلمون أن أضواء المدينة تمنعنا عادة من رؤية أجمل نجوم السماء؟ وهل تعلمون أن أيدينا تستطيع صناعة مسرح كامل على الجدار؟»',
        textEn:
          'Grandpa switched on two warm battery lanterns, sending golden shadows dancing across the walls. Then he lifted an old wooden box from the top shelf with a playful twinkle: "Welcome to Clear-Sky Night! Did you know city lights normally hide half the stars above us—and that our own hands can stage an entire theater on that wall?"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: مسرح الظلال ورحلة إلى السماء',
        chapterTitleEn: 'Chapter 3: Shadow Theater and Stargazing',
        textAr:
          'علّم الجدّ فارساً وسلمى كيف يصنعان بأصابعهما أمام ضوء الفانوس ظلّ عصفور يرفرف، وجمل يمشي في الصحراء، وأرنب يقفز! ضحك الجميع حتى دمعت عيونهم وهم يؤلفون مسرحية مضحكة عن الأرنب الذي سابق السلحفاة. ثم صعدوا إلى الشرفة مع المنظار الصغير، فرأى فارس لأول مرة في حياته نجوم «الجبار» تلمع بوضوح مبهر لأن أضواء الشارع كانت مطفأة!',
        textEn:
          'Grandpa taught Faris and Salma how to shape their fingers before the lantern glow into a fluttering bird, a desert camel, and a hopping rabbit! They laughed until their sides hurt acting out a silly play about a rabbit racing a turtle. Then they stepped onto the balcony with the small telescope—and for the first time ever, Faris saw dazzling constellations sparkling vividly in the darkened sky!',
      },
      {
        chapterTitleAr: 'الفصل الرابع: عودة الكهرباء والمفاجأة المضحكة',
        chapterTitleEn: 'Chapter 4: The Lights Return—and Nobody Rushes Back',
        textAr:
          'بينما كانوا يخترعون ألغازاً ورقية ويأكلون الفشار الساخن مع أمهم وأبيهم، عادت الكهرباء فجأة وأضاءت الغرفة! توقف الجميع لحظة، ثم نظر فارس إلى الجهاز اللوحي على الطاولة، ونظر إلى ضحكة سلمى وأخيه الصغير، وقال بدهشة: «لحظة! لا نريد الشاشات الآن، دعونا نكمل الجولة الأخيرة من لعبة الألغاز!»',
        textEn:
          'Right in the middle of inventing paper riddles and sharing popcorn with Mom and Dad, the electricity suddenly flickered back on! Everyone paused. Faris looked over at his tablet on the table, then looked at Salma’s and little Yusuf’s laughing faces, and exclaimed: "Wait—let’s leave the screens off! We have to finish the final round of our riddle game!"',
      },
      {
        chapterTitleAr: 'الفصل الخامس: اتفاق «ساعة الفانوس» الأسبوعية',
        chapterTitleEn: 'Chapter 5: The Weekly Lantern Hour',
        textAr:
          'في تلك الليلة، اقترح فارس بنفسه أن يخصّصوا كل جمعة «ساعة الفانوس»: تُغلق فيها كل الهواتف والشاشات، وتُفتح فيها القصص والألعاب والضحك العائلي. فقد اكتشف فارس أن أجمل ألوان الحياة الحقيقية أوسع وأدفأ بكثير من أي شاشة صغيرة.',
        textEn:
          'That night, Faris himself proposed a weekly "Lantern Hour" every Friday—phones and tablets tucked away, replaced by shadow plays, riddles, and family laughter. He had discovered that the colors of real life are far warmer and wider than any glowing screen.',
      },
    ],
    grandpaQuestionAr: 'لو أطفأنا الشاشات ساعة واحدة غداً، ما أجمل لعبة أو فكرة تحبّ أن نلعبها مع عائلتك؟',
    grandpaQuestionEn: 'If we turned off all screens for one hour tomorrow, what fun game or adventure would you love to play with your family?',
    heartSparkAr: 'الوقت نعمة ثمينة؛ حين ننظّمه بين اللعب والأسرة والعلم يصبح يومنا مليئاً بالحياة والذكريات الجميلة.',
    heartSparkEn: 'Time is a precious gift—balancing play, family, and learning turns ordinary evenings into treasured memories.',
    keywords: ['الوقت', 'الشاشات', 'الأسرة', 'النجوم', 'فارس', 'سلمى', 'time', 'family', 'stars'],
  },
  {
    id: 'tale-09-borrowed-compass',
    order: 9,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'lantern_circle',
    valueBadgeAr: 'الوفاء بالوعد',
    valueBadgeEn: 'Keeping Promises',
    title: {
      ar: 'الوعد الذي صمد تحت المطر الخفيف',
      en: 'The Promise That Held Strong in the Rain',
      es: 'La promesa que resistió la lluvia',
      fr: 'La promesse qui a tenu sous la pluie',
      nl: 'De belofte die standhield in de regen',
      de: 'Das Versprechen im leichten Regen',
      tr: 'Yağmur Altında Tutulan Söz',
      id: 'Janji yang Ditepati di Bawah Hujan',
      it: 'La promessa mantenuta sotto la pioggia',
    },
    teaserAr:
      'وعد فارس صديقه كريم أن يُعيد له بوصلة الكشافة قبل الخامسة تماماً... لكن السماء تُمطر فجأة والمطر يُغري بالبقاء تحت الغطاء الدافئ!',
    teaserEn:
      'Faris promised his friend Kareem to return his scout compass before five o’clock sharp—but rain suddenly pours down, tempting him to stay cozy indoors!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: البوصلة الذهبية والوعد الواضح',
        chapterTitleEn: 'Chapter 1: The Scout Compass and a Clear Promise',
        textAr:
          'استعار فارس من صديقه كريم بوصلة الكشافة الجميلة ليرسم بها خريطة حديقة المدرسة. وعندما سلّمه كريم البوصلة قال له: «أحتاجها غداً صباحاً في رحلة الكشافة، فهل تعدني أن تعيدها لي اليوم قبل الساعة الخامسة؟». هزّ فارس رأسه بثقة وقال: «أعدك يا كريم! سأكون عند باب بيتك قبل الخامسة تماماً».',
        textEn:
          'Faris borrowed his friend Kareem’s shiny scout compass to sketch a map of the schoolyard. Handing it over, Kareem said, "I need it early tomorrow for our scout hike—do you promise to bring it back before five o’clock today?" Faris nodded firmly: "I promise, Kareem! I’ll be at your door before five sharp."',
      },
      {
        chapterTitleAr: 'الفصل الثاني: غيوم الخريف والدفء المغري',
        chapterTitleEn: 'Chapter 2: Autumn Clouds and a Cozy Temptation',
        textAr:
          'عند الساعة الرابعة والنصف، تلبدت السماء بغيوم رمادية وبدأت قطرات المطر تطرق زجاج النافذة بإيقاع هادئ. كانت رائحة الكعك الساخن تملأ البيت، وكانت البطانية الصوفية دافئة ومريحة جداً. نظر فارس إلى الساعة ثم إلى المطر في الشارع، وهمس لنفسه: «الجو ممطر... ربما لن يغضب كريم لو أرسلتُ له رسالة وأجّلتُها للغد صباحاً في المدرسة!»',
        textEn:
          'At half past four, gray autumn clouds rolled in and raindrops began tapping gently on the windowpane. Warm cake scented the kitchen, and the wool blanket felt irresistibly cozy. Faris looked from the clock to the rainy street and muttered, "It’s raining... maybe Kareem won’t mind if I just wait and hand it to him tomorrow morning?"',
      },
      {
        chapterTitleAr: 'الفصل الثالث: ماذا ينتظر كريم عند النافذة؟',
        chapterTitleEn: 'Chapter 3: Who Is Waiting by the Window?',
        textAr:
          'سأله الجدّ بلطف: «ألم تقل إن رحلة كريم تنطلق فجراً قبل دوام المدرسة؟». شهق فارس! لقد نسي تماماً أن كريم سيسافر مع فرقة الكشافة في السادسة صباحاً ولن يلتقيا في المدرسة أصلاً! تخيّل فارس صديقه كريم الآن يجهّز حقيبة الرحلة ويقف عند النافذة واثقاً أن صديقه فارس سيفي بكلمته كما وعد.',
        textEn:
          'Grandpa asked gently, "Didn’t you mention Kareem’s scout hike leaves at dawn before school even opens?" Faris gasped! He had completely forgotten that Kareem’s troop left at six in the morning—they wouldn’t even see each other at school! He pictured Kareem packing his backpack and glancing out the window, trusting that Faris’s word meant something.',
      },
      {
        chapterTitleAr: 'الفصل الرابع: المعطف الأصفر والمظلة الخضراء',
        chapterTitleEn: 'Chapter 4: The Yellow Raincoat and Green Umbrella',
        textAr:
          'قفز فارس بنشاط، وارتدى معطفه المطرّي الأصفر وحذاءه المطاطي، وأمسك الجدّ بالمظلة الخضراء الكبيرة وقال: «هيا بنا يا رجل الكلمة الصادقة!». سارا معاً في الشارع المبلل بالماء والهواء العليل، ووصل الاثنان إلى بيت كريم في تمام الخامسة إلا خمس دقائق!',
        textEn:
          'Faris sprang up, pulled on his bright yellow raincoat and boots, and Grandpa grabbed the big green umbrella with a proud grin: "Let’s go, young man of your word!" Together they splashed briskly along the rain-fresh sidewalk and reached Kareem’s doorstep at five minutes to five!',
      },
      {
        chapterTitleAr: 'الفصل الخامس: كلمة تُساوي ذهباً',
        chapterTitleEn: 'Chapter 5: A Word Worth Pure Gold',
        textAr:
          'فتح كريم الباب متفاجئاً وفرحاً جداً، وقال: «أمي ظنّت أن المطر سيمنعك، لكنني قلتُ لها: فارس لا يُخلف وعده أبداً!». ابتسم فارس وشعر بدفء في صدره أقوى من دفء أي بطانية؛ فقد عرف أن الوفاء بالوعد يصنع من الإنسان صديقاً يثق به الجميع.',
        textEn:
          'Kareem swung open the door beaming with relief: "My mom thought the rain would stop you, and I told her—Faris NEVER breaks a promise!" Faris grinned, feeling a warmth inside far cozier than any blanket; he had learned that keeping your word makes you a friend everyone can count on.',
      },
    ],
    grandpaQuestionAr: 'كيف يشعر قلبك حين يفي صديقك بوعده لك؟ وهل هناك وعد صغير يمكنك الوفاء به غداً؟',
    grandpaQuestionEn: 'How does it feel when a friend keeps a promise to you? Is there a small promise you can keep tomorrow?',
    heartSparkAr: 'كلمة المؤمن عهدٌ محترم؛ ومن يفي بوعده حتى في الصعاب يكسب محبة الله وثقة الناس.',
    heartSparkEn: 'A believer’s word is an honored trust—keeping promises even when it’s inconvenient earns Allah’s love and people’s respect.',
    keywords: ['الوعد', 'الوفاء', 'البوصلة', 'المطر', 'الصداقة', 'promise', 'loyalty', 'rain'],
  },
  {
    id: 'tale-10-thankful-jar',
    order: 10,
    category: 'treehouse',
    durationMin: 5,
    illustrationKey: 'treehouse_library',
    valueBadgeAr: 'الشكر والرضا',
    valueBadgeEn: 'Gratitude & Contentment',
    title: {
      ar: 'سرّ برطمان النجوم المضيئة في غرفة سلمى',
      en: 'The Secret of the Glowing Star Jar in Salma’s Room',
      es: 'El secreto del frasco de estrellas brillantes',
      fr: 'Le secret du bocal d’étoiles lumineuses',
      nl: 'Het geheim van de lichtgevende sterrenpot',
      de: 'Das Geheimnis des leuchtenden Sternenglases',
      tr: 'Salma’nın Odasındaki Parlayan Yıldız Kavanozu',
      id: 'Rahasia Toples Bintang Bercahaya',
      it: 'Il segreto del barattolo delle stelle luminose',
    },
    teaserAr:
      'سلمى حزينة لأن دراجتها قديمة مقارنة بدراجة صديقتها الجديدة... فيبدأ الجدّ معها تحدّياً ممتعاً بـ «برطمان زجاجي فارغ» يُغيّر نظرتها للحياة كلها!',
    teaserEn:
      'Salma feels down because her bicycle looks old next to her friend’s shiny new one—so Grandpa invites her to a playful challenge with an empty glass jar that transforms how she sees every day!',
    chapters: [
      {
        chapterTitleAr: 'الفصل الأول: الدراجة اللامعة والغيمة الصغيرة',
        chapterTitleEn: 'Chapter 1: The Shiny Bike and a Small Cloud',
        textAr:
          'عادت سلمى من النادي صامتة على غير عادتها، وجلست تُقلّب قلمها بضيق. سألها فارس: «هل خسرتِ في السباق؟». هزّت رأسها وقالت: «لا، لكن صديقتي لينا اشترت دراجة وردية جديدة بجرس فضي وسلة بيضاء، أما دراجتي فلونها قديم ومقعدها مخدوش قليلاً. أشعر أنني لا أملك أشياء جميلة مثل الآخرين».',
        textEn:
          'Salma came home from the park unusually quiet, tapping her pencil on the desk. "Did you lose the bike race?" Faris asked. She shook her head: "No, but Lina got a brand-new pink bicycle with a silver bell and white basket, while mine is faded with a scratched seat. It feels like everyone else has nicer things than I do."',
      },
      {
        chapterTitleAr: 'الفصل الثاني: تجربة النظارة الخضراء والبرطمان',
        chapterTitleEn: 'Chapter 2: The Glass Jar Challenge',
        textAr:
          'سمعها الجدّ فأحضر برطماناً زجاجياً شفافاً وأوراقاً صغيرة ملوّنة بشكل نجوم، وقال بابتسامة دافئة: «يا سلمى، دراجة لينا جميلة فعلاً وندعو لها أن تفرح بها! لكن هل تقبلين تحدّياً صغيراً لمدة سبعة أيام؟ كل ليلة قبل النوم، نكتب على نجمة ورقية ثلاث نعم جميلة حصلت لنا في ذلك اليوم ونضعها في البرطمان».',
        textEn:
          'Grandpa overheard and brought out a clear glass jar with tiny star-shaped paper slips. "Lina’s new bike truly is lovely, Salma, and we’re glad she enjoys it! Still, will you accept a fun seven-day challenge? Every night before bed, let’s write three good blessings from that day on paper stars and drop them into the jar."',
      },
      {
        chapterTitleAr: 'الفصل الثالث: اكتشاف الكنوز المخفية',
        chapterTitleEn: 'Chapter 3: Discovering Hidden Treasures',
        textAr:
          'في الليلة الأولى، فكّرت سلمى قليلاً ثم كتبت: «١- عيوني ترى ألوان السماء والزهور. ٢- أمي أعدّت لي حساء العدس الذي أحبّه. ٣- دراجتي ما زالت سريعة وتأخذني إلى الحديقة!». وفي اليوم الثالث، بدأت سلمى تنتبه لأشياء لم تكن تراها من قبل: ضحكة أخيها الصغير، كتاب الحكايات، صحة قدميها وهي تجري، وصداقة مريم الوفية.',
        textEn:
          'On the first night, Salma thought carefully and wrote: "1) My eyes can see sky colors and flowers. 2) Mom cooked my favorite lentil soup. 3) My bike still rolls fast to the park!" By day three, Salma began spotting treasures she had never noticed before—her little brother’s giggle, her healthy legs that loved running, cozy rain on the roof, and her loyal friend Maryam.',
      },
      {
        chapterTitleAr: 'الفصل الرابع: المفاجأة في نهاية الأسبوع',
        chapterTitleEn: 'Chapter 4: The Weekend Surprise',
        textAr:
          'في مساء اليوم السابع، كان البرطمان قد امتلأ بواحد وعشرين نجمة ملوّنة تتلألأ خلف الزجاج! أمسكت سلمى البرطمان بيديها وقالت بدهشة: «يا جدي! لم أكن أعرف أن حياتي مليئة بكل هذه الكنوز!». وفي صباح الجمعة، ساعدها الجدّ وفارس في طلاء دراجتها بطلاء فيروزي جديد وربطا شريطاً أصفر على المقود، فصارت أجمل دراجة في الحيّ لأن فيها لمسة عائلتها!',
        textEn:
          'By the seventh evening, the jar overflowed with twenty-one bright paper stars glowing behind the glass! Salma held it up in wonder: "Grandpa, I never realized my life was packed with so many treasures!" And on Friday morning, Grandpa and Faris helped her paint her old bicycle a cheerful turquoise and tie sunny ribbons on the handlebars—turning it into her favorite bike in the world because her family’s love was on it!',
      },
      {
        chapterTitleAr: 'الفصل الخامس: مفتاح السعادة الدائمة',
        chapterTitleEn: 'Chapter 5: The Key to Lasting Happiness',
        textAr:
          'وضعت سلمى برطمان النجوم بجانب سريرها، وكتبت على غطائه: «الحمد لله على كل نعمة». ومن يومها، كلما تسلل إليها شعور بالضيق أو المقارنة، فتحت البرطمان وقرأت ثلاث نجمات، فعادت الابتسامة إلى وجهها في ثوانٍ.',
        textEn:
          'Salma placed the Star Jar right on her nightstand and wrote on the lid: "Alhamdulillah for every blessing." Whenever comparison or gloom tried to sneak in, she simply pulled out three stars, read them aloud, and watched her smile return in seconds.',
      },
    ],
    grandpaQuestionAr: 'ما أجمل ثلاث نعم حدثت لك اليوم ويمكنك أن تضعها في «برطمان النجوم» الخاص بك الليلة؟',
    grandpaQuestionEn: 'What are three lovely blessings from your day today that you would drop into your own Star Jar tonight?',
    heartSparkAr: 'الشكر يجعل القليل كثيراً والقلب غنياً بالرضا، ولئن شكرتم لأزيدنكم.',
    heartSparkEn: 'Gratitude turns what we have into abundance—a thankful heart is always rich and peaceful.',
    keywords: ['الشكر', 'الرضا', 'النعم', 'الحمد لله', 'سلمى', 'الدراجة', 'gratitude', 'thankful', 'stars'],
  },
];
