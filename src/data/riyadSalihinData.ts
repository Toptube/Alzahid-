export interface RiyadHadithItem {
  id: string;
  bookId: string;
  numberInRiyad: number;
  titleAr: string;
  titleEn: string;
  narratorAr: string;
  narratorEn: string;
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
  explanationAr: string;
  explanationEn: string;
  benefitsAr: string[];
  benefitsEn: string[];
}

export interface RiyadBookMeta {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
}

export const RIYAD_SALIHIN_BOOKS: RiyadBookMeta[] = [
  {
    id: 'ikhlas',
    order: 1,
    titleAr: '١. باب الإخلاص وإحضار النية',
    titleEn: '1. Sincerity & Purity of Intention',
    subtitleAr: 'تصحيح المقاصد في سائر الأعمال والأقوال البارزة والخفية',
    subtitleEn: 'Purifying intention in every inward and outward deed',
  },
  {
    id: 'tawbah',
    order: 2,
    titleAr: '٢. باب التوبة والرجوع إلى الله',
    titleEn: '2. Repentance & Returning to Allah',
    subtitleAr: 'سعة رحمة الله وفرحه بتوبة عبده وتجديد الاستغفار كل يوم',
    subtitleEn: 'The expanse of Divine mercy and renewing repentance daily',
  },
  {
    id: 'sabr',
    order: 3,
    titleAr: '٣. باب الصبر واليقين والتوكل',
    titleEn: '3. Patience, Certainty & Reliance (Tawakkul)',
    subtitleAr: 'ثبات القلب عند البلاء وحسن الظن بالله مع الأخذ بالأسباب',
    subtitleEn: 'Steadfastness in trials and trusting Allah while taking sound means',
  },
  {
    id: 'sidq-muraqabah',
    order: 4,
    titleAr: '٤. باب الصدق والمراقبة والتقوى',
    titleEn: '4. Truthfulness, Watchfulness & Taqwa',
    subtitleAr: 'ملازمة الصدق في القول والعمل واستشعار الإحسان في السر والعلن',
    subtitleEn: 'Truthfulness in speech and deed with constant awareness of Allah',
  },
  {
    id: 'birr-rahmah',
    order: 5,
    titleAr: '٥. باب برّ الوالدين وصلة الرحم والرفق',
    titleEn: '5. Honoring Parents, Kinship & Gentleness',
    subtitleAr: 'بناء البيت الآمن وصلة الأرحام والرحمة بالخلق كافة',
    subtitleEn: 'Building merciful homes, honoring parents, and showing kindness to all',
  },
  {
    id: 'husn-khuluq',
    order: 6,
    titleAr: '٦. باب حسن الخلق والحلم والعفو',
    titleEn: '6. Noble Character, Forbearance & Forgiveness',
    subtitleAr: 'أثقل ما يوضع في الميزان يوم القيامة ومكارم الأخلاق النبوية',
    subtitleEn: 'The heaviest deeds on the Scale and prophetic nobility of character',
  },
  {
    id: 'zuhd-wara',
    order: 7,
    titleAr: '٧. باب الزهد والغنى الحقيقي والقناعة',
    titleEn: '7. True Zuhd, Contentment & Richness of Soul',
    subtitleAr: 'الزهد ليس فراغ اليد من الدنيا بل فراغ القلب من التعلق بها',
    subtitleEn: 'True detachment: holding the world in your hand, never letting it rule your heart',
  },
  {
    id: 'dhikr-dua',
    order: 8,
    titleAr: '٨. باب الذكر والدعاء والاستغفار',
    titleEn: '8. Remembrance (Dhikr), Supplication & Istighfar',
    subtitleAr: 'حياة القلوب بذكر الله ومناجاته بأصح الأذكار النبوية',
    subtitleEn: 'Reviving the heart through authentic prophetic remembrance and supplication',
  },
];

export const RIYAD_SALIHIN_HADITHS: RiyadHadithItem[] = [
  {
    id: 'riyad-1',
    bookId: 'ikhlas',
    numberInRiyad: 1,
    titleAr: 'إنما الأعمال بالنيات',
    titleEn: 'Deeds Are Judged by Intentions',
    narratorAr: 'عن أمير المؤمنين عمر بن الخطاب رضي الله عنه',
    narratorEn: 'Narrated by Umar ibn al-Khattab (may Allah be pleased with him)',
    textAr:
      'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.',
    textEn:
      'Actions are judged only by intentions, and every person shall have only what they intended. Whoever migrates for Allah and His Messenger, their migration is for Allah and His Messenger; and whoever migrates for worldly gain or marriage, their migration is for what they sought.',
    sourceAr: 'متفق عليه — صحيح البخاري (١) وصحيح مسلم (١٩٠٧)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (1) & Sahih Muslim (1907)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'استهلّ الإمام النووي «رياض الصالحين» بهذا الحديث العظيم ليجعل النية الصالحة ميزان كل عمل؛ فالعادات اليومية كالعمل والكسب والنفقة على الأهل تنقلب بالنية الصادقة إلى عباداتٍ يُؤجر عليها المسلم، بينما يبطل العمل الصالح إن شابه الرياء.',
    explanationEn:
      'Imam al-Nawawi opened Riyad as-Salihin with this foundational Hadith: sincere intention turns everyday responsibilities—earning a living and caring for family—into rewarded worship.',
    benefitsAr: [
      'تجديد النية قبل كل عمل ديني أو دنيوي يضاعف البركة والأجر.',
      'الإخلاص هو الشرط الأول لقبول الأعمال بعد متابعة الشرع.',
    ],
    benefitsEn: [
      'Renewing sincerity transforms daily life into continuous worship.',
      'Purity of motive is the primary condition for acceptance of deeds.',
    ],
  },
  {
    id: 'riyad-7',
    bookId: 'ikhlas',
    numberInRiyad: 7,
    titleAr: 'إن الله لا ينظر إلى صوركم وأموالكم',
    titleEn: 'Allah Looks at Your Hearts and Deeds',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ.',
    textEn:
      'Verily, Allah does not look at your outward appearances or your wealth, but rather He looks at your hearts and your deeds.',
    sourceAr: 'صحيح مسلم (٢٥٦٤)',
    sourceEn: 'Sahih Muslim (2564)',
    gradeAr: 'صحيح — رواه مسلم',
    gradeEn: 'Sahih (Narrated by Muslim)',
    explanationAr:
      'يقرّر الحديث ميزان الكرامة الحقيقي عند الله؛ فالمظاهر والثروة والمناصب لا ترفع الإنسان عند ربه إن خلا قلبه من الصدق والتواضع، وإنما المدار على صفاء القلب وسلامة القصد واستقامة العمل.',
    explanationEn:
      'True worth before Allah is measured neither by appearance nor fortune, but by the soundness of the heart and sincerity of action.',
    benefitsAr: [
      'التحرر من الهوس بالمظاهر والمقارنات الدنيوية.',
      'العناية الدائمة بإصلاح القلب قبل التزين للناس.',
    ],
    benefitsEn: [
      'Frees the believer from vanity and social comparison.',
      'Centers daily growth on purifying the heart.',
    ],
  },
  {
    id: 'riyad-15',
    bookId: 'tawbah',
    numberInRiyad: 15,
    titleAr: 'فرح الله بتوبة عبده',
    titleEn: 'Allah’s Joy at His Servant’s Repentance',
    narratorAr: 'عن أنس بن مالك رضي الله عنه',
    narratorEn: 'Narrated by Anas ibn Malik (may Allah be pleased with him)',
    textAr:
      'لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ مِنْ أَحَدِكُمْ كَانَ عَلَى رَاحِلَتِهِ بِأَرْضِ فَلَاةٍ، فَانْفَلَتَتْ مِنْهُ وَعَلَيْهَا طَعَامُهُ وَشَرَابُهُ فَأَيِسَ مِنْهَا، فَأَتَى شَجَرَةً فَاضْطَجَعَ فِي ظِلِّهَا قَدْ أَيِسَ مِنْ رَاحِلَتِهِ، فَبَيْنَا هُوَ كَذَلِكَ إِذَا هُوَ بِهَا قَائِمَةً عِنْدَهُ، فَأَخَذَ بِخِطَامِهَا ثُمَّ قَالَ مِنْ شِدَّةِ الْفَرَحِ: اللَّهُمَّ أَنْتَ عَبْدِي وَأَنَا رَبُّكَ، أَخْطَأَ مِنْ شِدَّةِ الْفَرَحِ.',
    textEn:
      'Allah is more delighted with the repentance of His servant than one of you who lost his camel with all his food and water in a barren desert, despaired of life, slept beneath a tree, and awoke to find it standing beside him.',
    sourceAr: 'متفق عليه — صحيح البخاري (٦٣٠٩) وصحيح مسلم (٢٧٤٧)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (6309) & Sahih Muslim (2747)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'تصويرٌ نبوي بديع لسعة رحمة الله وجمال إقباله على التائبين، ليغلق باب القنوط واليأس أمام كل من تعثّر أو أذنب، ويفتح له باب العودة المطمئنة إلى الله في كل لحظة.',
    explanationEn:
      'A deeply moving prophetic portrait of Divine welcome, erasing despair and assuring every stumbling soul that the door of return is wide open.',
    benefitsAr: [
      'إزالة اليأس من قلب المذنب مهما عظمت ذلاته.',
      'المسارعة إلى التوبة بالندم والعزم الصادق دون تسويف.',
    ],
    benefitsEn: [
      'Eliminates hopelessness after falling into mistakes.',
      'Encourages immediate, heartfelt return to Allah.',
    ],
  },
  {
    id: 'riyad-16',
    bookId: 'tawbah',
    numberInRiyad: 16,
    titleAr: 'باب التوبة مفتوح بالليل والنهار',
    titleEn: 'Mercy Extended by Night and by Day',
    narratorAr: 'عن أبي موسى الأشعري رضي الله عنه',
    narratorEn: 'Narrated by Abu Musa al-Ash’ari (may Allah be pleased with him)',
    textAr:
      'إِنَّ اللَّهَ عَزَّ وَجَلَّ يَبْسُطُ يَدَهُ بِاللَّيْلِ لِيَتُوبَ مُسِيءُ النَّهَارِ، وَيَبْسُطُ يَدَهُ بِالنَّهَارِ لِيَتُوبَ مُسِيءُ اللَّيْلِ، حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا.',
    textEn:
      'Verily, Allah stretches out His mercy by night to accept the repentance of those who erred by day, and by day to accept the repentance of those who erred by night, until the sun rises from the west.',
    sourceAr: 'صحيح مسلم (٢٧٥٩)',
    sourceEn: 'Sahih Muslim (2759)',
    gradeAr: 'صحيح — رواه مسلم',
    gradeEn: 'Sahih (Narrated by Muslim)',
    explanationAr:
      'رحمة الله لا تُغلق في وجه تائبٍ ليلاً ولا نهاراً؛ فكل ساعةٍ هي فرصةٌ حقيقية لبدء صفحةٍ بيضاء نقية مع الله.',
    explanationEn:
      'Divine mercy never closes—every hour of day or night is a fresh doorway to begin anew.',
    benefitsAr: [
      'المبادرة بالاستغفار فور الوقوع في الخطأ.',
      'دوام حسن الظن بالله والجمع بين الخوف والرجاء.',
    ],
    benefitsEn: [
      'Seek forgiveness immediately without waiting.',
      'Balance reverence with deep hope in Allah’s mercy.',
    ],
  },
  {
    id: 'riyad-27',
    bookId: 'sabr',
    numberInRiyad: 27,
    titleAr: 'عجباً لأمر المؤمن إن أمره كله خير',
    titleEn: 'Wondrous Is the Affair of the Believer',
    narratorAr: 'عن صهيب الرومي رضي الله عنه',
    narratorEn: 'Narrated by Suhayb al-Rumi (may Allah be pleased with him)',
    textAr:
      'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ.',
    textEn:
      'How wondrous is the affair of the believer! All of their affairs are good, and this belongs to none but the believer: if prosperity reaches them, they give thanks and it is good for them; if adversity strikes them, they show patience and it is good for them.',
    sourceAr: 'صحيح مسلم (٢٩٩٩)',
    sourceEn: 'Sahih Muslim (2999)',
    gradeAr: 'صحيح — رواه مسلم',
    gradeEn: 'Sahih (Narrated by Muslim)',
    explanationAr:
      'يلخّص الحديث جناحي الإيمان المتوازن: الشكر في الرخاء والصبر في البلاء؛ فمن تحلّى بهما عاش مطمئن النفس، راضي القلب، رابحاً في كل أحوال الحياة.',
    explanationEn:
      'Summarizes the two wings of spiritual resilience: gratitude in ease and patience in hardship.',
    benefitsAr: [
      'تحويل الشدائد بالصبر إلى أجر ورفعة ونضج نفسي.',
      'حفظ النعم بالشكر والاعتراف بفضل الله.',
    ],
    benefitsEn: [
      'Turns hardship into spiritual elevation through patience.',
      'Preserves blessings through sincere gratitude.',
    ],
  },
  {
    id: 'riyad-39',
    bookId: 'sabr',
    numberInRiyad: 39,
    titleAr: 'ما يصيب المسلم من نصب ولا وصب إلا كفر الله بها من خطاياه',
    titleEn: 'Every Ache and Worry Expiates Sins',
    narratorAr: 'عن أبي سعيد الخدري وأبي هريرة رضي الله عنهما',
    narratorEn: 'Narrated by Abu Sa’id al-Khudri & Abu Hurairah',
    textAr:
      'مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حَزَنٍ وَلَا أَذًى وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ.',
    textEn:
      'No fatigue, illness, anxiety, sorrow, harm, or grief befalls a Muslim—even the prick of a thorn—except that Allah expiates some of their sins by it.',
    sourceAr: 'متفق عليه — صحيح البخاري (٥٦٤١) وصحيح مسلم (٢٥٧٣)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (5641) & Sahih Muslim (2573)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'مواساةٌ ربانية عميقة لكل متعبٍ أو مهموم؛ فحتى الهموم النفسية والأوجاع العابرة لا تضيع سدى عند الله بل يكتب بها تطهيراً للذنوب ورفعةً في الدرجات.',
    explanationEn:
      'Profound comfort for every burdened heart: not even quiet grief or fleeting pain goes unrewarded with Allah.',
    benefitsAr: [
      'الاحتساب عند المرض والهم يخفف ألم النفس ويجلب السكينة.',
      'لا يضيع عند الله ألمٌ صبر عليه العبد.',
    ],
    benefitsEn: [
      'Intending reward during distress brings deep inner calm.',
      'No patiently borne struggle is ever wasted with Allah.',
    ],
  },
  {
    id: 'riyad-54',
    bookId: 'sidq-muraqabah',
    numberInRiyad: 54,
    titleAr: 'إن الصدق يهدي إلى البر',
    titleEn: 'Truthfulness Guides to Righteousness',
    narratorAr: 'عن عبد الله بن مسعود رضي الله عنه',
    narratorEn: 'Narrated by Abdullah ibn Mas’ud (may Allah be pleased with him)',
    textAr:
      'إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ، وَإِنَّ الرَّجُلَ لَيَصْدُقُ حَتَّى يُكْتَبَ عِنْدَ اللَّهِ صِدِّيقًا. وَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ، وَإِنَّ الرَّجُلَ لَيَكْذِبُ حَتَّى يُكْتَبَ عِنْدَ اللَّهِ كَذَّابًا.',
    textEn:
      'Indeed, truthfulness leads to righteousness, and righteousness leads to Paradise; a person keeps telling the truth until they are recorded with Allah as truthful. And falsehood leads to wickedness, and wickedness leads to the Fire.',
    sourceAr: 'متفق عليه — صحيح البخاري (٦٠٩٤) وصحيح مسلم (٢٦٠٧)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (6094) & Sahih Muslim (2607)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'الصدق أصل كل فضيلة، وهو يبني الثقة في الأسرة والعمل والمجتمع؛ أما الكذب فيفتح أبواب الانحراف ويهدم الثقة والمروءة.',
    explanationEn:
      'Truthfulness is the root of every virtue and the bedrock of trust in homes and communities.',
    benefitsAr: [
      'التزام الصدق حتى في المزاح والمعاملات الصغيرة.',
      'الصدق المتكرر يرفع العبد إلى مرتبة الصدّيقين.',
    ],
    benefitsEn: [
      'Commit to honesty even in humor and small everyday interactions.',
      'Consistent truthfulness elevates character to Siddiqiyyah.',
    ],
  },
  {
    id: 'riyad-316',
    bookId: 'birr-rahmah',
    numberInRiyad: 316,
    titleAr: 'أحق الناس بحسن صحابتي: أمك ثم أمك ثم أمك ثم أبوك',
    titleEn: 'Who Deserves My Best Companionship Most?',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'جَاءَ رَجُلٌ إِلَى رَسُولِ اللَّهِ ﷺ فَقَالَ: يَا رَسُولَ اللَّهِ، مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: «أُمُّكَ» قَالَ: ثُمَّ مَنْ؟ قَالَ: «أُمُّكَ» قَالَ: ثُمَّ مَنْ؟ قَالَ: «أُمُّكَ» قَالَ: ثُمَّ مَنْ؟ قَالَ: «أَبُوكَ».',
    textEn:
      'A man came to the Messenger of Allah ﷺ and asked: "Who is most deserving of my finest companionship?" He said: "Your mother." He asked: "Then who?" He said: "Your mother." He asked: "Then who?" He said: "Your mother." He asked: "Then who?" He said: "Your father."',
    sourceAr: 'متفق عليه — صحيح البخاري (٥٩٧١) وصحيح مسلم (٢٥٤٨)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (5971) & Sahih Muslim (2548)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'تأكيدٌ نبوي عظيم على مكانة الأم وما تكابده من حملٍ وولادةٍ ورضاعةٍ وتربيةٍ، وتكريمٌ للوالدين معاً بجعل حسن صحبتهما أولى أبواب البر والوفاء.',
    explanationEn:
      'Highlights the immense honor of mothers alongside fathers, placing gentle companionship toward parents at the summit of human loyalty.',
    benefitsAr: [
      'إكرام الوالدين بالكلمة الطيبة والخدمة والتودّد الدائم.',
      'تقديم الأم في البر والرعاية واللطف اعترافاً بعظيم فضلها.',
    ],
    benefitsEn: [
      'Honor parents with warmth, gentle speech, and attentive service.',
      'Give special tenderness and care to mothers in gratitude.',
    ],
  },
  {
    id: 'riyad-633',
    bookId: 'birr-rahmah',
    numberInRiyad: 633,
    titleAr: 'إن الرفق لا يكون في شيء إلا زانه',
    titleEn: 'Gentleness Adorns Everything It Touches',
    narratorAr: 'عن أم المؤمنين عائشة رضي الله عنها',
    narratorEn: 'Narrated by Lady Aishah (may Allah be pleased with her)',
    textAr:
      'إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ.',
    textEn:
      'Verily, gentleness is not placed in anything except that it adorns it, and it is not removed from anything except that it disfigures it.',
    sourceAr: 'صحيح مسلم (٢٥٩٤)',
    sourceEn: 'Sahih Muslim (2594)',
    gradeAr: 'صحيح — رواه مسلم',
    gradeEn: 'Sahih (Narrated by Muslim)',
    explanationAr:
      'قاعدةٌ ذهبية في التربية، والزواج، والدعوة، والتعامل اليومي؛ فالرفق يفتح القلوب المغلقة ويجمّل كل موقف، بينما العنف والغلظة يفسدان حتى الحق.',
    explanationEn:
      'A golden rule for parenting, marriage, and daily life: gentleness opens hearts and beautifies every action, while harshness mars even good intentions.',
    benefitsAr: [
      'اعتماد الرفق أسلوباً ثابتاً في البيت والعمل والحوار.',
      'القوة الحقيقية في ضبط النفس واللين لا في الصراخ والقسوة.',
    ],
    benefitsEn: [
      'Make gentleness your consistent approach at home and work.',
      'True strength lies in calm composure, not harshness.',
    ],
  },
  {
    id: 'riyad-622',
    bookId: 'husn-khuluq',
    numberInRiyad: 622,
    titleAr: 'إن من خياركم أحسنكم أخلاقاً',
    titleEn: 'The Best Among You Are Best in Character',
    narratorAr: 'عن عبد الله بن عمرو بن العاص رضي الله عنهما',
    narratorEn: 'Narrated by Abdullah ibn Amr (may Allah be pleased with them)',
    textAr:
      'لَمْ يَكُنِ النَّبِيُّ ﷺ فَاحِشًا وَلَا مُتَفَحِّشًا، وَكَانَ يَقُولُ: «إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا».',
    textEn:
      'The Prophet ﷺ was never obscene nor vulgar, and he used to say: "Indeed, among the very best of you are those with the finest character."',
    sourceAr: 'متفق عليه — صحيح البخاري (٣٥٥٩) وصحيح مسلم (٢٣٢١)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (3559) & Sahih Muslim (2321)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'جعل النبي ﷺ حسن الخلق معيار الخيرية والسبق عند الله، وقدوةً عملية تبدأ بعفة اللسان، ولطف المعاملة، وكظم الغيظ، واحترام كرامة الإنسان.',
    explanationEn:
      'The Prophet ﷺ made noble character—clean speech, kindness, and dignity toward others—the true measure of human excellence.',
    benefitsAr: [
      'تنقية اللسان من البذاءة والتجريح حتى عند الغضب.',
      'حسن الخلق أسرع طريق لمحبة الله وقرب النبي ﷺ.',
    ],
    benefitsEn: [
      'Guard speech from insults even in moments of frustration.',
      'Good character is the surest path to closeness to Allah and His Messenger ﷺ.',
    ],
  },
  {
    id: 'riyad-521',
    bookId: 'zuhd-wara',
    numberInRiyad: 521,
    titleAr: 'ليس الغنى عن كثرة العرض ولكن الغنى غنى النفس',
    titleEn: 'True Wealth Is Richness of the Soul',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ.',
    textEn:
      'Wealth does not come from an abundance of worldly possessions; rather, true wealth is the richness and contentment of the soul.',
    sourceAr: 'متفق عليه — صحيح البخاري (٦٤٤٦) وصحيح مسلم (١٠٥١)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (6446) & Sahih Muslim (1051)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'يجسّد هذا الحديث جوهر فلسفة الزهد الحق؛ فالغنيّ هو من استغنى قلبه بالله ورضي بقسمته وأمسك الدنيا في يده ولم يُدخلها إلى قلبه، فصار حراً كريماً لا يُذلّه طمعٌ ولا يؤرقه جشع.',
    explanationEn:
      'Embodies the essence of true Zuhd: inner freedom and contentment, holding worldly blessings in one’s hand without letting greed enslave the heart.',
    benefitsAr: [
      'القناعة والرضا بالله هما مفتاح السكينة الحقيقية.',
      'السعي الحلال مع زهد القلب يجمع خير الدنيا والآخرة.',
    ],
    benefitsEn: [
      'Contentment with Allah is the key to lasting peace.',
      'Honest work paired with an unattached heart unites worldly and eternal good.',
    ],
  },
  {
    id: 'riyad-1408',
    bookId: 'dhikr-dua',
    numberInRiyad: 1408,
    titleAr: 'كلمتان خفيفتان على اللسان ثقيلتان في الميزان',
    titleEn: 'Two Phrases Light on the Tongue, Heavy on the Scale',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَٰنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.',
    textEn:
      'Two phrases are light on the tongue, heavy on the Scale, and beloved to the Most Merciful: SubhanAllahi wa bi-hamdihi, SubhanAllahil-Azim (Glory and praise be to Allah; Glory be to Allah the Supreme).',
    sourceAr: 'متفق عليه — صحيح البخاري (٦٤٠٦) وصحيح مسلم (٢٦٩٤)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (6406) & Sahih Muslim (2694)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    explanationAr:
      'بهذا الحديث ختم الإمام البخاري صحيحه، وجمعه الإمام النووي في رياض الصالحين ليذكّرنا أن أعظم القربات أيسرها على اللسان متى حضر فيها القلب وتعظيم الله.',
    explanationEn:
      'Imam al-Bukhari concluded his entire Sahih with this gem—reminding us that the weightiest remembrance is gentle on the tongue and luminous in the heart.',
    benefitsAr: [
      'تعمير الأوقات العابرة بالتسبيح والتحميد يثقل الميزان.',
      'استشعار محبة الرحمن للذاكرين يورث الأنس والسكينة.',
    ],
    benefitsEn: [
      'Fill idle moments with SubhanAllah wa bi-hamdihi.',
      'Remembering that these words are beloved to the Most Merciful brings deep serenity.',
    ],
  },
];
