import { QURAN_ENGINEERING_TREATISES_PART2 } from './quranEngineeringDataPart2';

export interface VerifiedQuranProof {
  surahNumber: number;
  ayahNumber: number;
  referenceAr: string;
  referenceEn: string;
  arabicText: string;
  translationEn: string;
  focusPhrasesAr?: string[];
  scholarlyAnalysisAr: string;
  scholarlyAnalysisEn: string;
}

export interface VerseComparisonBlock {
  headingAr: string;
  headingEn: string;
  left: VerifiedQuranProof;
  right: VerifiedQuranProof;
  ruleAr: string;
  ruleEn: string;
}

export interface RingLayerNode {
  code: string;
  topLabelAr: string;
  topLabelEn: string;
  topSnippetAr: string;
  bottomLabelAr: string;
  bottomLabelEn: string;
  bottomSnippetAr: string;
  linkNoteAr: string;
  linkNoteEn: string;
}

export interface RingSymmetryDiagram {
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  surahNumber: number;
  ayahNumber: number;
  referenceAr: string;
  referenceEn: string;
  layers: RingLayerNode[];
  centerNode: {
    code: string;
    labelAr: string;
    labelEn: string;
    snippetAr: string;
    noteAr: string;
    noteEn: string;
  };
}

export interface BookProvenance {
  bookTitleAr: string;
  bookTitleEn: string;
  authorAr: string;
  authorEn: string;
  eraAr: string;
  eraEn: string;
  disciplineAr: string;
  disciplineEn: string;
  editionRefAr: string;
  editionRefEn: string;
  bookMethodologyAr: string;
  bookMethodologyEn: string;
}

export interface TreatiseChapter {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  verses?: VerifiedQuranProof[];
  comparison?: VerseComparisonBlock;
  ringDiagram?: RingSymmetryDiagram;
}

export interface QuranEngineeringTreatise {
  id: string;
  order: number;
  volumeLabelAr: string;
  volumeLabelEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  bookProvenance: BookProvenance;
  executiveSummaryAr: string;
  executiveSummaryEn: string;
  chapters: TreatiseChapter[];
  establishedLawsAr: string[];
  establishedLawsEn: string[];
  azharGuardrailAr: string;
  azharGuardrailEn: string;
  bibliographyAr: string[];
  bibliographyEn: string[];
  keywords: string[];
}

const QURAN_ENGINEERING_TREATISES_PART1: QuranEngineeringTreatise[] = [
  // =========================================================================
  // TREATISE 1: SHEIKH MUHAMMAD ABDULLAH DRAZ — AN-NABA AL-AZIM
  // =========================================================================
  {
    id: 'treatise-draz-naba',
    order: 1,
    volumeLabelAr: 'المجلد المرجعي الأول · علم الوحدة العضوية للسورة',
    volumeLabelEn: 'Reference Monograph I · Organic Unity of the Surah',
    titleAr: 'الوحدة العضوية والهندسة البنائية للسورة القرآنية',
    titleEn: 'Organic Unity & Architectural Design of the Quranic Surah',
    subtitleAr:
      'دراسة منهجية مؤصّلة من كتاب «النبأ العظيم» لفضيلة الإمام الشيخ د. محمد عبد الله دراز (الأزهر الشريف) في المخطط الهندسي لسورة البقرة وميزان سورة الفاتحة وقانون القصد المزدوج',
    subtitleEn:
      'Grounded in Al-Azhar scholar Sheikh M. Abdullah Draz’s landmark treatise An-Naba al-Azim—mapping Surah Al-Baqarah’s architecture, Al-Fatihah’s 3-1-3 balance, and dual-purpose eloquence',
    bookProvenance: {
      bookTitleAr: 'النبأ العظيم: نظرات جديدة في القرآن الكريم',
      bookTitleEn: 'An-Naba al-Azim (The Great News: New Insights into the Quran)',
      authorAr: 'فضيلة الإمام الشيخ أ.د. محمد عبد الله دراز (عضو هيئة كبار العلماء بالأزهر الشريف)',
      authorEn: 'Sheikh Prof. Muhammad Abdullah Draz (Council of Senior Scholars, Al-Azhar)',
      eraAr: '١٣١٢ – ١٣٧٧ هـ / ١٨٩٤ – ١٩٥٨ م',
      eraEn: '1894 – 1958 CE',
      disciplineAr: 'علم الوحدة الموضوعية والنظم البياني وإعجاز القرآن',
      disciplineEn: 'Thematic Surah Coherence & Quranic Structural Rhetoric',
      editionRefAr: 'تحقيق ومراجعة د. أحمد مصطفى فضلية، تقديم فضيلة الإمام د. عبد العظيم المطعني — دار القلم ودار طيبة (مقرر علمي معتمد في كليات أصول الدين بالأزهر)',
      editionRefEn: 'Verified edition introduced by Dr. Abd al-Azim al-Mat’ani (Al-Azhar Usul al-Din standard curriculum)',
      bookMethodologyAr:
        'يعتمد دراز على البرهان الاستقرائي الصارم: إثبات أن السورة القرآنية الطويلة — رغم نزول آياتها مفرّقة عبر سنوات وفق الحوادث — تنتظم في هيكل هندسي وموضوعي واحد لا يمكن لبشر أن يصمّمه ارتجالاً، ثم يطبّق هذا البرهان عملياً على أطول سورة في المصحف (سورة البقرة).',
      bookMethodologyEn:
        'Draz applies strict inductive proof: showing how long Surahs revealed piecemeal over years still interlock into a single organic architectural blueprint—demonstrated in full on Surah Al-Baqarah.',
    },
    executiveSummaryAr:
      'أرسى الشيخ محمد عبد الله دراز في كتابه الخالد «النبأ العظيم» أحد أعظم البراهين العقلية والهندسية على ربّانية القرآن الكريم: فلو أراد أبلغ مؤلف بشري أن يكتب خطاباً متماسكاً، لاحتاج أن يجمع عناصره أولاً ويضع مخططه في جلسة واحدة؛ أما القرآن الكريم فقد نزل منجّماً على ثلاث وعشرين سنة، وكانت الآية تنزل في مناسبة بالمدينة فيأمر النبي ﷺ بوضعها في سورة نزلت بدايتها قبل سنوات، ومع ذلك جاءت كل سورة كالبنيان المرصوص ذي المقدمة والأركان والخاتمة المتناظرة.',
    executiveSummaryEn:
      'In An-Naba al-Azim, Sheikh Abdullah Draz established a decisive structural proof: despite piecemeal revelation across 23 years in response to unfolding events, every Quranic Surah forms a seamlessly engineered organic edifice with an interlocking prologue, central pillars, and mirroring epilogue.',
    chapters: [
      {
        id: 'draz-ch1-organic-unity',
        order: 1,
        titleAr: 'المبحث الأول: نظرية «الوحدة العضوية للسورة» في كتاب النبأ العظيم',
        titleEn: 'Section 1: The Theory of Organic Surah Unity in An-Naba al-Azim',
        paragraphsAr: [
          'يبدأ الشيخ دراز في الفصل الرابع من كتابه «النبأ العظيم» بطرح سؤال منهجي عميق: كيف تتآلف الآيات التي نزلت مفرّقةً في أوقات متباعدة وأسباب متغايرة، لتكوّن عند جمعها في سورة واحدة بناءً محكماً لا يظهر فيه أثر للترقيع أو التنافر؟ ويقرّر أن السورة القرآنية ليست «مخزناً» تُلقى فيه المعاني المتفرقة، بل هي «كائن حيّ» أو «قصر هندسي» تتوزّع فيه الغرف والأروقة حول محور واحد.',
          'ويؤصّل دراز هذه الحقيقة من صريح القرآن نفسه في سورة هود وسورة النساء: فالكتاب وُصف بـ «أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ»، والإحكام في لسان العرب يقتضي متانة التركيب وإتقان الوصل بحيث لا يتطرّق إليه خلل ولا اضطراب، كما نُفي عنه الاختلاف والتناقض نفياً قاطعاً لو كان من عند غير الله.',
          'ومن بديع ما نبّه عليه دراز أن القارئ السطحي قد يظن الانتقال من قصة إلى تشريع أو من موعظة إلى مثل نوعاً من التشتت، فإذا نظر بعين البصيرة وجد أن كل انتقال في السورة مشدود بخيط خفي محكم يخدم «المقصد الأعلى» للسورة، حتى إن تقديم مقطع أو تأخيره يفسد تناسق البناء كله.',
        ],
        paragraphsEn: [
          'In Chapter 4 of An-Naba al-Azim, Draz asks a foundational question: how can verses revealed sporadically across different years and incidents unite into a single Surah with zero seams or patchiness? A Surah is never a random vault of isolated rulings; it is a living organism and architectural palace revolving around one governing axis.',
          'He anchors this directly in Surah Hud 11:1 ("whose verses were perfected and then detailed") and An-Nisa 4:82, demonstrating that seamless internal coherence across piecemeal oral revelation defies human improvisation.',
        ],
        verses: [
          {
            surahNumber: 11,
            ayahNumber: 1,
            referenceAr: 'سورة هود · الآية ١',
            referenceEn: 'Surah Hud 11:1',
            arabicText: 'الر ۚ كِتَابٌ أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ مِن لَّدُنْ حَكِيمٍ خَبِيرٍ',
            translationEn:
              'Alif, Lam, Ra. This is a Book whose verses are perfected and then presented in detail from One who is Wise and Acquainted.',
            focusPhrasesAr: ['أُحْكِمَتْ آيَاتُهُ', 'ثُمَّ فُصِّلَتْ'],
            scholarlyAnalysisAr:
              'يستشهد دراز وعلماء التفسير بهذه الآية على الجمع بين «الإحكام» (متانة البناء الكلي والاتساق المحكم) و«التفصيل» (توزيع الأحكام والمقاصد بدقة تلائم كل سياق)؛ وهو أصل هندسة القرآن.',
            scholarlyAnalysisEn:
              'Combines "Uhkimat" (structural perfection and airtight coherence) with "Fussilat" (clear thematic detailing).',
          },
          {
            surahNumber: 4,
            ayahNumber: 82,
            referenceAr: 'سورة النساء · الآية ٨٢',
            referenceEn: 'Surah An-Nisa 4:82',
            arabicText:
              'أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا',
            translationEn:
              'Then do they not reflect upon the Quran? If it had been from any other than Allah, they would have found within it much contradiction.',
            focusPhrasesAr: ['يَتَدَبَّرُونَ الْقُرْآنَ', 'اخْتِلَافًا كَثِيرًا'],
            scholarlyAnalysisAr:
              'التدبر في العربية مأخوذ من النظر في «أدبار الأمور» وعواقبها وروابطها الخلفية؛ فالآية تدعو لفحص البنية الداخلية للقرآن كدليل عقلي قاطع على وحدانية مصدره.',
            scholarlyAnalysisEn:
              'Invites deep structural examination ("Tadabbur") as an empirical proof of the Quran’s single divine source.',
          },
        ],
      },
      {
        id: 'draz-ch2-baqarah-blueprint',
        order: 2,
        titleAr: 'المبحث الثاني: المخطط الهندسي الكامل لسورة البقرة (المقدمة والأركان الأربعة والوسط والخاتمة)',
        titleEn: 'Section 2: Draz’s Complete Architectural Blueprint of Surah Al-Baqarah',
        paragraphsAr: [
          'اختار الشيخ دراز أصعب اختبار ممكن لنظريته: سورة البقرة — وهي أطول سورة في القرآن (٢٨٦ آية) وأكثرها تنوعاً في الموضوعات (العقيدة، قصص آدم وبني إسرائيل، إبراهيم والكعبة، القبلة، الصيام، الحج، الأسرة والطلاق، الربا والدَّين، الجهاد) وقد نزلت آياتها عبر سنوات طويلة في المدينة المنورة، بل فيها من أواخر ما نزل من القرآن (آيات الربا والدين واتقوا يوماً ترجعون فيه إلى الله).',
          'وبعد استقراء دقيق كشف دراز أن السورة بأكملها مبنية على «مقدمة + أربعة مقاصد كبرى + خاتمة»، تترابط في تسلسل منطقي مذهل:\n• المقدمة (الآيات ١–٢٠): تعريف بالكتاب الذي لا ريب فيه، وتقسيم البشر تجاهه إلى ثلاثة أصناف: مؤمنون صادقون، وكافرون معاندون، ومنافقون متذبذبون.\n• المقصد الأول (الآيات ٢١–٣٩): دعوة الناس كافة إلى عبادة الله وحده، مع تذكيرهم بأصل الخلق وقصة آدم عليه السلام واستخلافه في الأرض.\n• المقصد الثاني (الآيات ٤٠–١٦٢): دعوة أهل الكتاب (بني إسرائيل) خاصة إلى التصديق بالرسالة الخاتمة، وبيان أسباب سحب الأمانة الحضارية منهم، ثم إقامة بيت إبراهيم وقبلة الأمة الجديدة.\n• المقصد الثالث (الآيات ١٦٣–٢٨٣): عرض شريعة الأمة المسلمة التي استُخلفت لحمل الرسالة: أصول التوحيد والبر، ثم العبادات (الصيام والحج)، ثم المعاملات الأسرية (الزواج والطلاق والرضاعة)، ثم المعاملات المالية (الإنفاق وتحريم الربا وآية الدين) وحماية الأمة.\n• الخاتمة (الآيات ٢٨٤–٢٨٦): العودة التامة إلى أصول الإيمان والتسليم والتيسير والدعاء.',
          'وتبلغ الدهشة الهندسية ذروتها عند نقطة المنتصف الحسابي التام للسورة: فسورة البقرة ٢٨٦ آية، ونصف ٢٨٦ بالضبط هو ١٤٣ — وفي الآية ١٤٣ بعينها يأتي الإعلان التاريخي عن هوية الأمة الوسط وتحويل القبلة: ﴿وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا﴾! فهي الوسط موضوعياً (نقطة التحول بين تاريخ بني إسرائيل وتشريعات الأمة المسلمة) والوسط هندسياً في قلب السورة بالتمام.',
        ],
        paragraphsEn: [
          'Draz deliberately tested his theory on the Quran’s longest and most thematically diverse chapter: Surah Al-Baqarah (286 verses), revealed over many years in Madinah. He proved that it unfolds with architectural discipline: Prologue (1–20: the Book and three human responses), Pillar I (21–39: universal call to humanity & Adam’s vicegerency), Pillar II (40–162: call to the Children of Israel & Ibrahim’s sanctuary), Pillar III (163–283: comprehensive law for the newly entrusted Ummah), and Epilogue (284–286: returning to faith, ease, and supplication).',
          'Remarkably, at the exact mathematical midpoint of its 286 verses—verse 143—stands the Surah’s thematic fulcrum announcing the "justly balanced middle community" (Ummatan Wasatan) and the shift of the Qiblah.',
        ],
        verses: [
          {
            surahNumber: 2,
            ayahNumber: 143,
            referenceAr: 'سورة البقرة · الآية ١٤٣ (الوسط الهندسي والموضوعي للسورة)',
            referenceEn: 'Surah Al-Baqarah 2:143 (Exact Structural Midpoint of 286 Verses)',
            arabicText:
              'وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا',
            translationEn:
              'And thus We have made you a justly balanced community that you will be witnesses over the people and the Messenger will be a witness over you.',
            focusPhrasesAr: ['أُمَّةً وَسَطًا'],
            scholarlyAnalysisAr:
              'وقوع وصف «أمةً وسطاً» في الآية رقم ١٤٣ (منتصف ٢٨٦ آية بالتمام) عند مفصل التحول من مخاطبة بني إسرائيل إلى تأسيس تشريع الأمة المسلمة شاهدٌ حيّ على الهندسة المعمارية الدقيقة لسورة البقرة.',
            scholarlyAnalysisEn:
              'Verse 143 sits at the exact midpoint (286 ÷ 2 = 143), bridging the history of Israel and the legislation of the Muslim Ummah.',
          },
        ],
      },
      {
        id: 'draz-ch3-baqarah-bookends',
        order: 3,
        titleAr: 'المبحث الثالث: التطابق الهندسي بين مطلع سورة البقرة وخاتمتها',
        titleEn: 'Section 3: Exact Mirroring Between Al-Baqarah’s Opening & Closing',
        paragraphsAr: [
          'أثبت الشيخ دراز أن خاتمة سورة البقرة (الآيات ٢٨٥–٢٨٦) ليست نهايةً عابرة، بل هي «قفل هندسي» يطابق المقدمة (الآيات ٢–٥) عنصراً بعنصر: ففي المقدمة وصف الله المتقين بالإيمان بالغيب، وبما أُنزل إلى الرسول وما أُنزل من قبله، وإقام الصلاة والإنفاق، ووعدهم بالفلاح والهدى.',
          'وفي الخاتمة بعد ٢٨٠ آية من القصص والتشريعات، يعود السياق بالضبط إلى العناصر نفسها: الإيمان بالله وملائكته وكتبه ورسله دون تفريق، وإعلان الاستجابة العملية ﴿سَمِعْنَا وَأَطَعْنَا﴾، ثم الدعاء بالرحمة والنصر ورفع الآصار؛ فيلتقي آخر السورة بأولها في دائرة مغلقة محكمة.',
        ],
        paragraphsEn: [
          'Draz shows that Al-Baqarah’s epilogue (2:285–286) acts as an architectural lock matching the prologue (2:2–5) element by element: belief in the Unseen, belief in what was revealed to the Messenger and prior revelations, active obedience, and ultimate guidance.',
        ],
        comparison: {
          headingAr: 'مقارنة موثّقة بين فاتحة سورة البقرة وخاتمتها (تحليل النبأ العظيم)',
          headingEn: 'Verified Opening-to-Closing Lock in Surah Al-Baqarah',
          left: {
            surahNumber: 2,
            ayahNumber: 4,
            referenceAr: 'فاتحة البقرة · الآيات ٢–٥',
            referenceEn: 'Al-Baqarah Opening 2:2-5',
            arabicText:
              'وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ',
            translationEn:
              'And who believe in what has been revealed to you, and what was revealed before you, and of the Hereafter they are certain.',
            focusPhrasesAr: ['يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ', 'وَمَا أُنزِلَ مِن قَبْلِكَ'],
            scholarlyAnalysisAr:
              'المقدمة تضع ميثاق الإيمان بالوحي الخاتم والكتب السابقة باعتباره الشرط التأسيسي للاهتداء بالكتاب.',
            scholarlyAnalysisEn:
              'The prologue defines belief in the Prophet’s revelation and prior scriptures as the foundation of guidance.',
          },
          right: {
            surahNumber: 2,
            ayahNumber: 285,
            referenceAr: 'خاتمة البقرة · الآية ٢٨٥',
            referenceEn: 'Al-Baqarah Closing 2:285',
            arabicText:
              'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا',
            translationEn:
              'The Messenger has believed in what was revealed to him from his Lord, and so have the believers. All of them have believed in Allah and His angels and His books and His messengers... And they say, "We hear and we obey."',
            focusPhrasesAr: ['بِمَا أُنزِلَ إِلَيْهِ', 'وَكُتُبِهِ وَرُسُلِهِ', 'سَمِعْنَا وَأَطَعْنَا'],
            scholarlyAnalysisAr:
              'الخاتمة تعود لتثبت تحقيق الميثاق عينه في الواقع الإيماني للأمة المسلمة بعد اكتمال تشريعات السورة، مقابل عصيان «سمعنا وعصينا» المذكور في قلب السورة (الآية ٩٣).',
            scholarlyAnalysisEn:
              'The epilogue seals the very same covenant in lived obedience ("We hear and obey"), directly answering the earlier contrast in 2:93.',
          },
          ruleAr:
            'قانون القفل الدائري عند دراز: كلما طالت السورة القرآنية، عادت خاتمتها بدقة لتلتقط خيط المقدمة بعد استيفاء مقاصدها الوسطى، مؤكّدة وحدة التصميم من أول آية إلى آخر آية.',
          ruleEn:
            'Draz’s Architectural Lock Principle: Even the longest Surah loops back in its epilogue to seal the exact themes introduced in its prologue.',
        },
      },
      {
        id: 'draz-ch4-fatihah-balance',
        order: 4,
        titleAr: 'المبحث الرابع: الميزان الهندسي والروحي لسورة الفاتحة (٣ + ١ + ٣)',
        titleEn: 'Section 4: The 3–1–3 Architectural & Spiritual Symmetry of Al-Fatihah',
        paragraphsAr: [
          'سورة الفاتحة — وهي أمّ الكتاب ومقدمة المصحف كله — تُجسّد أوضح نموذج للبناء المتناظر المتوازن في سبع آيات قصار: ثلاث آيات ونصف في مطلعها خالصة للثناء على الله وتمجيده بأسمائه الحسنى (الرحمن الرحيم، رب العالمين، مالك يوم الدين)، وثلاث آيات ونصف في ختامها خالصة لدعاء العبد وسؤاله الهداية إلى الصراط المستقيم.',
          'وفي قلب السورة تماماً (الآية الخامسة من أصل سبع، أي مركز الميزان) تأتي آية الميثاق الجامعة: ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾ التي تربط شطر الألوهية بشطر العبودية، وبها ينتقل الضمير من «الغيبة» (الحمد لله...) إلى «الخطاب والمواجهة الحية» (إياك نعبد)، مصداقاً للحديث القدسي الصحيح في صحيح مسلم: «قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ».',
        ],
        paragraphsEn: [
          'Surah Al-Fatihah opens the entire Quran with an unmistakable 3–1–3 equilibrium: three verses of pure praise and divine attributes, one central hinge verse uniting worship and seeking aid (1:5), and three verses of human supplication—explicitly confirmed by the Sahih Muslim Hadith Qudsi ("I have divided the prayer between Myself and My servant in two halves").',
        ],
        ringDiagram: {
          titleAr: 'المخطط المتناظر لسورة الفاتحة (٣ آيات ثناء · آية الميثاق المركزية · ٣ آيات دعاء)',
          titleEn: 'Balanced 3–1–3 Architecture of Surah Al-Fatihah',
          subtitleAr: 'انقر أو تأمل كيف تتقابل شطرا السورة حول آية العبودية والاستعانة في المركز',
          subtitleEn: 'See how both halves of Al-Fatihah mirror each other across the central covenant',
          surahNumber: 1,
          ayahNumber: 5,
          referenceAr: 'سورة الفاتحة · الآيات ١–٧',
          referenceEn: 'Surah Al-Fatihah 1:1-7',
          layers: [
            {
              code: 'أ ↔ أ′',
              topLabelAr: 'الآيات ١–٢: البسملة وحمد رب العالمين',
              topLabelEn: '1:1-2 — Praise of the Lord of All Worlds',
              topSnippetAr: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
              bottomLabelAr: 'الآية ٧: طريق المنعَم عليهم وتجنب الضلال',
              bottomLabelEn: '1:7 — Path of the Blessed vs. Those Astray',
              bottomSnippetAr: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
              linkNoteAr: 'ربوبية الله الشاملة للعالمين في المطلع تقابلها نعمة الهداية ومصائر الأمم في الختام.',
              linkNoteEn: 'Universal Lordship in the opening pairs with universal human destinies in the closing.',
            },
            {
              code: 'ب ↔ ب′',
              topLabelAr: 'الآية ٣: تمام الرحمة ﴿الرَّحْمَٰنِ الرَّحِيمِ﴾',
              topLabelEn: '1:3 — Infinite Mercy (Ar-Rahman Ar-Rahim)',
              topSnippetAr: 'الرَّحْمَٰنِ الرَّحِيمِ',
              bottomLabelAr: 'الآية ٦: طلب أعظم ثمرة للرحمة (الهداية)',
              bottomLabelEn: '1:6 — Asking for Mercy’s Greatest Gift: Guidance',
              bottomSnippetAr: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
              linkNoteAr: 'إقرار العبد برحمة الله الواسعة يمهّد لسؤال الهداية إلى الصراط المستقيم.',
              linkNoteEn: 'Affirming God’s encompassing mercy grounds the plea for straight guidance.',
            },
            {
              code: 'ج ↔ ج′',
              topLabelAr: 'الآية ٤: الملك المطلق يوم الجزاء',
              topLabelEn: '1:4 — Sovereign of the Day of Judgment',
              topSnippetAr: 'مَالِكِ يَوْمِ الدِّينِ',
              bottomLabelAr: 'الاستعداد ليوم الدين بالثبات على الصراط',
              bottomLabelEn: 'Steadfastness on the Straight Path toward that Day',
              bottomSnippetAr: 'وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
              linkNoteAr: 'استحضار يوم الحساب يوقظ حاجة العبد الملحة للعون والهداية.',
              linkNoteEn: 'Remembering the Day of Recompense awakens the urgent need for divine aid.',
            },
          ],
          centerNode: {
            code: 'المركز (الآية ٥)',
            labelAr: 'ميثاق العبودية والاستعانة (بين الله والعبد)',
            labelEn: 'Central Hinge: Exclusive Worship & Reliance (1:5)',
            snippetAr: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
            noteAr:
              'الآية المحورية التي تفصل شطر الثناء عن شطر الدعاء، وتنتقل بالخطاب من الغيبة إلى الحضور المباشر أمام الله، وفيها «هذا بيني وبين عبدي ولعبدي ما سأل» (صحيح مسلم).',
            noteEn:
              'The exact hinge shifting from third-person praise to direct second-person presence before Allah.',
          },
        },
      },
      {
        id: 'draz-ch5-dual-purpose',
        order: 5,
        titleAr: 'المبحث الخامس: قانون «القصد المزدوج» والوفاء بالمعنى في البيان القرآني عند دراز',
        titleEn: 'Section 5: Draz’s Law of Dual Purpose & Balanced Eloquence',
        paragraphsAr: [
          'في الفصل الثالث من «النبأ العظيم»، يصوغ الشيخ دراز أربع قواعد ذهبية تفرّق بين الأسلوب القرآني وأي كلام بشري، أشهرها «قانون القصد المزدوج» (الجمع بين الإقناع العقلي والإمتاع الوجداني في وقت واحد): فالفلاسفة والعلماء يخاطبون العقل بلغة جافة، والشعراء والأدباء يخاطبون العاطفة على حساب الدقة البرهانية، أما القرآن الكريم فيخاطب العقل بأمتن البراهين ويحرك القلب بأرقّ الإيقاع والصور في الجملة نفسها.',
          'ومن قواعده كذلك «قانون القصد في اللفظ والوفاء بحق المعنى»: فلا إطناب مملّ يضيع به التركيز، ولا إيجاز مخلّ يغمض به المراد، بل تأتي كل مفردة بوزنها الهندسي الدقيق الذي يستوعب طبقات متعددة من الفهم تلائم العاميّ والعالم في كل عصر.',
        ],
        paragraphsEn: [
          'In Chapter 3 of An-Naba al-Azim, Draz formulates the Law of Dual Purpose: human writers typically sacrifice emotional resonance for logical rigor (philosophy) or rigor for emotion (poetry), whereas the Quran simultaneously satisfies the strictest intellect and moves the deepest heart within the very same phrase.',
        ],
      },
    ],
    establishedLawsAr: [
      'القانون الأول (الوحدة العضوية): السورة القرآنية وحدة بنائية متماسكة ذات مقصد جامع، وليست مجموعة آيات مبعثرة رغم نزولها منجّمة على سنوات.',
      'القانون الثاني (الوسط الهندسي والموضوعي): في السور الطوال كالبقرة يتطابق المفصل الموضوعي الأكبر (آية ١٤٣ «أمة وسطاً») مع المنتصف الحسابي للسورة.',
      'القانون الثالث (التحام المطلع بالخاتمة): تعود خواتيم السور لتلتقط خيط فواتحها بعد تمام مقاصدها، كالتطابق التام بين مطلع البقرة (٢–٥) وخاتمتها (٢٨٥–٢٨٦).',
      'القانون الرابع (القصد المزدوج): يجمع النص القرآني في العبارة الواحدة بين صرامة البرهان العقلي وسمو الإيقاع والتأثير الوجداني.',
      'القانون الخامس (الجمع بين الإفهام العام والدقة العلمية): يجد القارئ البسيط هدايته المباشرة، ويجد العالم المتخصص عمق الإحكام دون تعارض بينهما.',
    ],
    establishedLawsEn: [
      'Law 1 (Organic Unity): Every Surah forms one coherent architectural whole despite piecemeal revelation.',
      'Law 2 (Structural Midpoint): Major thematic pivots align with exact structural centers (e.g., Al-Baqarah 2:143 of 286).',
      'Law 3 (Opening-Closing Lock): Epilogues intentionally seal the exact themes introduced in the prologue.',
      'Law 4 (Dual Purpose): Simultaneous rational precision and emotional elevation within one expression.',
      'Law 5 (Multi-Tier Clarity): Accessible direct guidance for every reader alongside inexhaustible depth for scholars.',
    ],
    azharGuardrailAr:
      'منهج الشيخ محمد عبد الله دراز في «النبأ العظيم» هو المرجع الأزهري الأول في دراسة الوحدة الموضوعية والبنائية للقرآن؛ وهو يستند إلى التحليل النصي والاستقراء الصادق دون أي ادعاءات عددية متكلّفة.',
    azharGuardrailEn:
      'Sheikh Abdullah Draz’s methodology in An-Naba al-Azim represents the gold standard of Al-Azhar structural scholarship—grounded strictly in textual induction without forced numerology.',
    bibliographyAr: [
      'الشيخ أ.د. محمد عبد الله دراز، النبأ العظيم: نظرات جديدة في القرآن (تحقيق د. أحمد مصطفى فضلية، تقديم د. عبد العظيم المطعني).',
      'الشيخ أ.د. محمد عبد الله دراز، مدخل إلى القرآن الكريم (عرض تاريخي وتحليلي مقارن).',
      'صحيح مسلم، كتاب الصلاة، باب وجوب قراءة الفاتحة في كل ركعة (حديث «قسمت الصلاة بيني وبين عبدي نصفين»).',
    ],
    bibliographyEn: [
      'Sheikh Prof. M. Abdullah Draz, An-Naba al-Azim (The Great News: New Insights into the Quran).',
      'Sheikh Prof. M. Abdullah Draz, Introduction to the Quran.',
      'Sahih Muslim, Book of Prayer (Hadith Qudsi on Al-Fatihah’s two halves).',
    ],
    keywords: [
      'النبأ العظيم',
      'محمد عبد الله دراز',
      'الوحدة العضوية',
      'سورة البقرة',
      'أمة وسطا',
      'ميزان الفاتحة',
      'هندسة القرآن',
      'draz',
      'organic unity',
    ],
  },

  // =========================================================================
  // TREATISE 2: IMAM AL-BIQA'I & IMAM AS-SUYUTI — ILM AL-MUNASABAT & RING SYMMETRY
  // =========================================================================
  {
    id: 'treatise-biqai-munasabat',
    order: 2,
    volumeLabelAr: 'المجلد المرجعي الثاني · علم المناسبات والبناء الحلقي',
    volumeLabelEn: 'Reference Monograph II · Science of Coherence & Ring Symmetry',
    titleAr: 'علم المناسبات وتلاحم الآيات والسور والبناء الحلقي (آية الكرسي نموذجاً)',
    titleEn: 'Ilm al-Munasabat, Inter-Surah Cohesion & Chiastic Ring Symmetry',
    subtitleAr:
      'تأصيل علمي كامل من موسوعة «نظم الدرر في تناسب الآيات والسور» للإمام البقاعي (٢٢ مجلداً) و«مراصد المطالع» للإمام السيوطي مع المخطط التفاعلي لآية الكرسي',
    subtitleEn:
      'Grounded in Imam al-Biqa’i’s 22-volume Nazm ad-Durar and Imam as-Suyuti’s Marasid al-Matali’, featuring the interactive 9-clause ring architecture of Ayat al-Kursi',
    bookProvenance: {
      bookTitleAr: 'نظم الدرر في تناسب الآيات والسور (٢٢ مجلداً) · ومراصد المطالع في تناسب المقاطع والمطالع',
      bookTitleEn: 'Nazm ad-Durar fi Tanasub al-Ayat was-Suwar (22 Vols.) & Marasid al-Matali’',
      authorAr: 'الإمام برهان الدين إبراهيم بن عمر البقاعي (ت ٨٨٥ هـ) · والإمام جلال الدين السيوطي (ت ٩١١ هـ)',
      authorEn: 'Imam Burhan al-Din al-Biqa’i (d. 885 AH) & Imam Jalal al-Din as-Suyuti (d. 911 AH)',
      eraAr: 'القرن التاسع الهجري (أوج مدرسة التفسير البنائي بالقاهرة)',
      eraEn: '9th Century AH / 15th Century CE (Cairo Exegetical School)',
      disciplineAr: 'علم المناسبات وتناسب فواتح السور وخواتيمها والهندسة الحلقية',
      disciplineEn: 'Science of Quranic Coherence (Ilm al-Munasabat) & Chiastic Symmetry',
      editionRefAr: 'نظم الدرر — طبعة دائرة المعارف العثمانية بحيدر آباد ودار الكتاب الإسلامي بالقاهرة (٢٢ مجلداً)؛ مراصد المطالع — تحقيق د. عبد المحسن العسكر',
      editionRefEn: 'Nazm ad-Durar (22-vol. Hyderabad / Dar al-Kitab al-Islami Cairo); Marasid al-Matali’ (critical edition)',
      bookMethodologyAr:
        'يُعد «نظم الدرر» أضخم موسوعة في تاريخ الإسلام خُصّصت بأكملها لبيان سرّ ترتيب كل آية بجانب أختها، وكل سورة بجانب جارتها، انطلاقاً من «القاعدة الكلية» التي صاغها البقاعي في مقدمته: إن لكل سورة مقصداً واحداً يُشتقّ من اسمها وتنتظم به جميع أجزائها.',
      bookMethodologyEn:
        'Nazm ad-Durar is the largest encyclopedia in Islamic history devoted exclusively to proving why every single verse and Surah stands precisely where it does, anchored in each Surah’s unifying objective.',
    },
    executiveSummaryAr:
      'أسّس علماء الإسلام علماً مستقلاً من أدق علوم القرآن يُعرف بـ «علم المناسبات»، بلغ ذروته في موسوعة الإمام البقاعي «نظم الدرر في تناسب الآيات والسور» (٢٢ مجلداً) ورسالة الإمام السيوطي «مراصد المطالع». ويكشف هذا العلم أن المصحف الشريف تحكمه شبكة هندسية رباعية المستويات: تناسب الجمل داخل الآية الواحدة (كالتناظر الحلقي الفذّ في آية الكرسي)، وتناسب الآيات داخل المقطع، والتحام مطلع السورة بخاتمتها، والتحام خاتمة كل سورة بمطلع السورة التي تليها.',
    executiveSummaryEn:
      'Classical Islamic scholarship established Ilm al-Munasabat—peaking in al-Biqa’i’s 22-volume Nazm ad-Durar and as-Suyuti’s Marasid al-Matali’—demonstrating four interlocking layers of architectural symmetry from intra-verse rings (like Ayat al-Kursi) to adjacent Surah seams.',
    chapters: [
      {
        id: 'biqai-ch1-foundation',
        order: 1,
        titleAr: 'المبحث الأول: القانون التأسيسي لعلم المناسبات في مقدمة «نظم الدرر»',
        titleEn: 'Section 1: The Foundational Law of Ilm al-Munasabat in Nazm ad-Durar',
        paragraphsAr: [
          'في مقدمة موسوعته «نظم الدرر في تناسب الآيات والسور»، قرّر الإمام البقاعي قاعدةً علميةً بالغة الأهمية نقلها عن شيخه أبي الحسن الحرالي وطوّرها على امتداد المصحف كله: «الأمر الكلي المفيد لعرفان مناسبات الآيات في جميع القرآن هو أنك تنظر الغرض الذي سيقت له السورة، وتنظر ما يحتاج إليه ذلك الغرض من المقدمات، وتنظر إلى مراتب تلك المقدمات في القرب والبعد منه».',
          'وبهذا القانون الهندسي يصبح «اسم السورة» و«مطلعها» بمثابة البوصلة التي تشرح لك لماذا وردت قصة معينة هنا ولم ترد هناك، ولماذا قُدّم تشريع على آخر؛ كما قرّر القرآن نفسه في وصف نفسه بـ ﴿كِتَابًا مُّتَشَابِهًا مَّثَانِيَ﴾ أي متماثلاً في الإحكام يصدّق بعضه بعضاً ويشدّ بعضه أزر بعض.',
        ],
        paragraphsEn: [
          'In the introduction to Nazm ad-Durar, Imam al-Biqa’i formulates the master key to Quranic coherence: identify the overarching objective (Gharad) of a Surah, then trace how every premise, narrative, and ruling serves that exact goal in ordered proximity.',
        ],
        verses: [
          {
            surahNumber: 39,
            ayahNumber: 23,
            referenceAr: 'سورة الزمر · الآية ٢٣',
            referenceEn: 'Surah Az-Zumar 39:23',
            arabicText:
              'اللَّهُ نَزَّلَ أَحْسَنَ الْحَدِيثِ كِتَابًا مُّتَشَابِهًا مَّثَانِيَ تَقْشَعِرُّ مِنْهُ جُلُودُ الَّذِينَ يَخْشَوْنَ رَبَّهُمْ',
            translationEn:
              'Allah has sent down the best statement: a consistent Book wherein is reiteration. The skins shiver therefrom of those who fear their Lord.',
            focusPhrasesAr: ['مُّتَشَابِهًا مَّثَانِيَ'],
            scholarlyAnalysisAr:
              '«متشابهاً» أي متماثلاً في الحسن والإحكام والتناسق بلا تناقض، و«مثاني» أي تثنّى فيه المعاني والأمثال وتتقابل فيه السور والآيات في أزواج متوازنة.',
            scholarlyAnalysisEn:
              '"Mutashabihan" denotes flawless internal consistency, while "Mathani" points to paired, echoing thematic structures throughout the text.',
          },
        ],
      },
      {
        id: 'biqai-ch2-kursi-ring',
        order: 2,
        titleAr: 'المبحث الثاني: البناء الحلقي المحكم لآية الكرسي (٩ جمل متناظرة حول محور واحد)',
        titleEn: 'Section 2: The 9-Clause Chiastic Ring Architecture of Ayat al-Kursi (2:255)',
        paragraphsAr: [
          'تُعد آية الكرسي (البقرة: ٢٥٥) — التي وصفها النبي ﷺ في صحيح مسلم بأنها أعظم آية في كتاب الله — آيةً معجزةً ليس فقط في جلال عقيدتها التوحيدية، بل في هندستها الداخلية المدهشة؛ فهي تتألف من تسع جمل مستقلة متماسكة تنتظم في «بناء حلقي متناظر» (Ring Composition / التناظر المرآتي الدائري) يتقابل فيه طرفا الآية أربع مرات حول جملة مركزية خامسة في القلب تماماً!',
          'تأمل دقة هذا التقابل المرآتي الجليّ الذي درسه علماء النظم والبلاغة المعاصرون والقدامى: الجملة الأولى (١) تقابل التاسعة (٩) بالتوحيد والاسمين العظيمين («الحي القيوم» ↔ «العلي العظيم»)؛ والجملة الثانية (٢) تقابل الثامنة (٨) بنفي التعب والغفلة («لا تأخذه سنة ولا نوم» ↔ «ولا يؤوده حفظهما»)؛ والجملة الثالثة (٣) تقابل السابعة (٧) بملك السماوات والأرض وسعتهما («له ما في السماوات وما في الأرض» ↔ «وسع كرسيه السماوات والأرض»)؛ والجملة الرابعة (٤) تقابل السادسة (٦) بالقيد الإلهي المطلق («إلا بإذنه» ↔ «إلا بما شاء»).',
          'وفي قلب هذه الحلقات الأربع تماماً — الجملة الخامسة — يستقر المحور الجامع الذي يفسر كل ما قبله وما بعده: ﴿يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ﴾! فعلمه المحيط بالماضي والمستقبل هو سر قيوميته وحفظه وملكه وشفاعة الشافعين بإذنه.',
        ],
        paragraphsEn: [
          'Ayat al-Kursi (2:255)—declared the greatest verse in the Quran in Sahih Muslim—exhibits an astonishing 9-clause chiastic ring structure: Clause 1 mirrors Clause 9, Clause 2 mirrors Clause 8, Clause 3 mirrors Clause 7, and Clause 4 mirrors Clause 6, all orbiting Clause 5 at the exact center ("He knows what is before them and what is behind them").',
        ],
        ringDiagram: {
          titleAr: 'المخطط الحلقي المتناظر لآية الكرسي (البقرة: ٢٥٥)',
          titleEn: 'Chiastic Ring Symmetry Diagram of Ayat al-Kursi (2:255)',
          subtitleAr: 'تسع جمل محكمة: أربع حلقات مرآتية متقابلة تحيط بمركز العلم الإلهي المحيط',
          subtitleEn: 'Nine clauses arranged in four concentric mirror rings around the central pivot of Divine Knowledge',
          surahNumber: 2,
          ayahNumber: 255,
          referenceAr: 'سورة البقرة · الآية ٢٥٥ (آية الكرسي)',
          referenceEn: 'Surah Al-Baqarah 2:255 (Ayat al-Kursi)',
          layers: [
            {
              code: '١ ↔ ٩',
              topLabelAr: 'الحلقة الخارجية (١): التوحيد والاسمان الحسنيان',
              topLabelEn: 'Outer Ring (1): Monotheism & Two Divine Names',
              topSnippetAr: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
              bottomLabelAr: 'مقابلها في الختام (٩): العلو والعظمة بأسماء الجلال',
              bottomLabelEn: 'Mirror (9): Two Supreme Names of Majesty',
              bottomSnippetAr: 'وَهُوَ الْعَلِيُّ الْعَظِيمُ',
              linkNoteAr: 'تبدأ الآية بالاسمين الجامعين «الحي القيوم» وتختم بالاسمين الجامعين «العلي العظيم» في إطار توحيدي محكم.',
              linkNoteEn: 'Opens with the paired Names Al-Hayy Al-Qayyum and closes with Al-Aliyy Al-Azim.',
            },
            {
              code: '٢ ↔ ٨',
              topLabelAr: 'الحلقة الثانية (٢): كمال اليقظة ونفي النعاس والنوم',
              topLabelEn: 'Ring 2 (2): Freedom from Drowsiness or Sleep',
              topSnippetAr: 'لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
              bottomLabelAr: 'مقابلها (٨): كمال القوة ونفي التعب في حفظ الكون',
              bottomLabelEn: 'Mirror (8): Freedom from Fatigue in Preserving Creation',
              bottomSnippetAr: 'وَلَا يَئُودُهُ حِفْظُهُمَا',
              linkNoteAr: 'نفي النعاس والنوم في البداية يقابله نفي العجز والمشقة في حفظ السماوات والأرض.',
              linkNoteEn: 'Freedom from sleep mirrors freedom from exhaustion in sustaining heaven and earth.',
            },
            {
              code: '٣ ↔ ٧',
              topLabelAr: 'الحلقة الثالثة (٣): الملك الشامل للسماوات والأرض',
              topLabelEn: 'Ring 3 (3): Ownership of Heavens & Earth',
              topSnippetAr: 'لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
              bottomLabelAr: 'مقابلها (٧): سعة الكرسي المحيط بالسماوات والأرض',
              bottomLabelEn: 'Mirror (7): Kursi Encompassing Heavens & Earth',
              bottomSnippetAr: 'وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ',
              linkNoteAr: 'يتكرر ذكر «السماوات والأرض» في الحلقتين ٣ و٧ بالضبط لبيان تمام الملك والهيمنة.',
              linkNoteEn: 'Both clauses explicitly frame "the heavens and the earth" in exact mirror positions.',
            },
            {
              code: '٤ ↔ ٦',
              topLabelAr: 'الحلقة الرابعة (٤): تقييد الشفاعة بالإذن الإلهي',
              topLabelEn: 'Ring 4 (4): Intercession Only by His Permission',
              topSnippetAr: 'مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ',
              bottomLabelAr: 'مقابلها (٦): تقييد العلم البشري بالمشيئة الإلهية',
              bottomLabelEn: 'Mirror (6): Knowledge Only by His Will',
              bottomSnippetAr: 'وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ',
              linkNoteAr: 'تقابل الاستثناء المحكم «إلا بإذنه» مع «إلا بما شاء» حول محور العلم المطلق.',
              linkNoteEn: 'Strict divine exception clauses ("except by His leave" ↔ "except what He wills") flank the center.',
            },
          ],
          centerNode: {
            code: 'المركز (٥)',
            labelAr: 'المحور الأوسط: إحاطة العلم الإلهي بالماضي والمستقبل',
            labelEn: 'Center Axis (5): Absolute Knowledge of Past & Future',
            snippetAr: 'يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ',
            noteAr:
              'قلب آية الكرسي تماماً: علم الله الشامل بكل ما كان وما يكون، وبه يتصل ما قبله (الشفاعة بإذنه) وما بعده (لا يحيطون بشيء من علمه).',
            noteEn:
              'The absolute center of the verse: all-encompassing Divine Knowledge linking both halves seamlessly.',
          },
        },
      },
      {
        id: 'biqai-ch3-opening-closing',
        order: 3,
        titleAr: 'المبحث الثالث: قانون «تناسب المطالع والمقاطع» (مراصد المطالع للسيوطي)',
        titleEn: 'Section 3: Opening-to-Closing Surah Locks (As-Suyuti’s Marasid al-Matali’)',
        paragraphsAr: [
          'أفرد الإمام جلال الدين السيوطي كتاباً كاملاً سمّاه «مراصد المطالع في تناسب المقاطع والمطالع» استقرأ فيه سور القرآن سورةً سورة ليثبت كيف ترتدّ خاتمة السورة إلى فاتحتها باللفظ أو بالمعنى أو بالمقابلة التامة.',
          'ومن أروع الشواهد القاطعة التي ساقها السيوطي والبقاعي: سورة «المؤمنون» التي تُفتتح ببشارة الفلاح للمؤمنين في الآية الأولى، ثم تمضي عبر ١١٦ آية في صفات المؤمنين وقصص الأنبياء وعاقبة المكذبين، لتُختم في الآية ١١٧ بنقيض الفاتحة باللفظ نفسه «لا يفلح الكافرون»! وكذلك سورة «القصص» التي تبدأ بعهد موسى عليه السلام لربه «فلن أكون ظهيراً للمجرمين» (الآية ١٧) وتُختم بتوجيه الله لنبيه محمد ﷺ باللفظ النادر نفسه «فلا تكونن ظهيراً للكافرين» (الآية ٨٦) ولم يرد هذا التعبير في المصحف كله إلا في هذين الموضعين من السورة نفسها!',
        ],
        paragraphsEn: [
          'Imam as-Suyuti devoted his entire monograph Marasid al-Matali’ to cataloguing how Surah openings lock directly onto their closings—such as Al-Mu’minun opening with "The believers have succeeded" (23:1) and closing with "The disbelievers never succeed" (23:117), or Al-Qasas framing its entire narrative with the rare phrase "never be a supporter (Zahir) of criminals/disbelievers" (28:17 ↔ 28:86).',
        ],
        comparison: {
          headingAr: 'قفل المطلع والخاتمة في سورة المؤمنون (نموذج مراصد المطالع)',
          headingEn: 'Opening-to-Closing Mirror Lock in Surah Al-Mu’minun',
          left: {
            surahNumber: 23,
            ayahNumber: 1,
            referenceAr: 'مطلع سورة المؤمنون · الآية ١',
            referenceEn: 'Surah Al-Mu’minun Opening 23:1',
            arabicText: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ',
            translationEn: 'Certainly will the believers have succeeded.',
            focusPhrasesAr: ['أَفْلَحَ الْمُؤْمِنُونَ'],
            scholarlyAnalysisAr:
              'استهلال جازم بتحقيق الفلاح للمؤمنين الموصوفين بالخشوع والأمانة وحفظ الفروج والصلوات.',
            scholarlyAnalysisEn:
              'Definitive opening declaration affirming the triumph of true believers.',
          },
          right: {
            surahNumber: 23,
            ayahNumber: 117,
            referenceAr: 'خاتمة سورة المؤمنون · الآية ١١٧',
            referenceEn: 'Surah Al-Mu’minun Closing 23:117',
            arabicText:
              'وَمَن يَدْعُ مَعَ اللَّهِ إِلَٰهًا آخَرَ لَا بُرْهَانَ لَهُ بِهِ فَإِنَّمَا حِسَابُهُ عِندَ رَبِّهِ ۚ إِنَّهُ لَا يُفْلِحُ الْكَافِرُونَ',
            translationEn:
              'And whoever invokes besides Allah another deity for which he has no proof—then his account is only with his Lord. Indeed, the disbelievers will not succeed.',
            focusPhrasesAr: ['لَا يُفْلِحُ الْكَافِرُونَ'],
            scholarlyAnalysisAr:
              'تُقفل السورة بمقابلة لفظية ومعنوية تامة لمطلعها: «أفلح المؤمنون» في الآية ١ ↔ «لا يفلح الكافرون» في الآية ١١٧، ثم آية الاستغفار والرحمة ١١٨.',
            scholarlyAnalysisEn:
              'Mirrors the opening word-for-word in exact antithesis ("believers succeed" ↔ "disbelievers never succeed").',
          },
          ruleAr:
            'قاعدة مراصد المطالع للسيوطي: الالتفات إلى مطلع السورة وخاتمتها يكشف «العمود الفقري» للسورة في لحظة واحدة.',
          ruleEn:
            'As-Suyuti’s Rule: Reading a Surah’s opening beside its closing immediately reveals its structural backbone.',
        },
        verses: [
          {
            surahNumber: 28,
            ayahNumber: 17,
            referenceAr: 'سورة القصص · الآية ١٧ (المطلع القصصي)',
            referenceEn: 'Surah Al-Qasas 28:17',
            arabicText: 'قَالَ رَبِّ بِمَا أَنْعَمْتَ عَلَيَّ فَلَنْ أَكُونَ ظَهِيرًا لِّلْمُجْرِمِينَ',
            translationEn:
              'He said, "My Lord, for the favor You bestowed upon me, I will never be an assistant to the criminals."',
            focusPhrasesAr: ['ظَهِيرًا لِّلْمُجْرِمِينَ'],
            scholarlyAnalysisAr:
              'عهد موسى عليه السلام في صدر سورة القصص، يمهّد للبراءة التامة من موالاة الظالمين.',
            scholarlyAnalysisEn:
              'Musa’s solemn vow early in Surah Al-Qasas.',
          },
          {
            surahNumber: 28,
            ayahNumber: 86,
            referenceAr: 'سورة القصص · الآية ٨٦ (الخاتمة المقابلة)',
            referenceEn: 'Surah Al-Qasas 28:86',
            arabicText:
              'وَمَا كُنتَ تَرْجُو أَن يُلْقَىٰ إِلَيْكَ الْكِتَابُ إِلَّا رَحْمَةً مِّن رَّبِّكَ ۖ فَلَا تَكُونَنَّ ظَهِيرًا لِّلْكَافِرِينَ',
            translationEn:
              'And you were not expecting that the Book would be conveyed to you, but it is a mercy from your Lord. So do not be an assistant to the disbelievers.',
            focusPhrasesAr: ['ظَهِيرًا لِّلْكَافِرِينَ'],
            scholarlyAnalysisAr:
              'تأتي الخاتمة بعد نحو سبعين آية باللفظ نفسه «ظهيراً» لتجمع قصة موسى بهداية النبي ﷺ في رباط هندسي فريد.',
            scholarlyAnalysisEn:
              'Echoes the exact rare wording 69 verses later, binding Musa’s story directly to the Prophet’s mission.',
          },
        ],
      },
      {
        id: 'biqai-ch4-adjacent-surahs',
        order: 4,
        titleAr: 'المبحث الرابع: تلاحم خواتيم السور بفواتح السور التالية (هندسة الجوار في المصحف)',
        titleEn: 'Section 4: Inter-Surah Seams (How Each Surah’s Close Links to the Next Opening)',
        paragraphsAr: [
          'لم يقف البقاعي والسيوطي عند حدود السورة الواحدة، بل كشفا عن قانون هندسي مدهش يحكم ترتيب السور المتجاورة في المصحف الشريف: كثيراً ما تُختم سورة بعبارة أو مشهد يكون هو بعينه كلمة الافتتاح للسورة التي تليها مباشرة، كأن السور حبات عِقدٍ منظوم لا ينقطع سلكه.',
          'ومن أجلى أمثلة ذلك في «نظم الدرر»: ختام سورة الطور بالأمر بالتسبيح عند «إدبار النجوم» (الطور: ٤٩)، فتبدأ سورة النجم بعدها فوراً بالقسم «والنجم إذا هوى» (النجم: ١)! وختام سورة الواقعة بالأمر «فسبح باسم ربك العظيم» (الواقعة: ٩٦)، فتبدأ سورة الحديد بعدها مباشرة بامتثال الكون كله لهذا الأمر «سبح لله ما في السماوات والأرض» (الحديد: ١)!',
        ],
        paragraphsEn: [
          'Al-Biqa’i and as-Suyuti also mapped how neighboring Surahs interlock seamlessly: Surah At-Tur closes with "and at the setting of the stars" (52:49) and Surah An-Najm immediately opens with "By the star when it descends" (53:1); Surah Al-Waqi’ah closes with "So glorify the name of your Lord, the Most Great" (56:96) and Surah Al-Hadid opens with "Whatever is in the heavens and earth glorifies Allah" (57:1).',
        ],
        comparison: {
          headingAr: 'تلاحم خاتمة سورة الطور بمطلع سورة النجم (نموذج الجوار في المصحف)',
          headingEn: 'Adjacent Surah Seam: At-Tur Closing (52:49) → An-Najm Opening (53:1)',
          left: {
            surahNumber: 52,
            ayahNumber: 49,
            referenceAr: 'خاتمة سورة الطور · الآية ٤٩',
            referenceEn: 'Surah At-Tur Closing 52:49',
            arabicText: 'وَمِنَ اللَّيْلِ فَسَبِّحْهُ وَإِدْبَارَ النُّجُومِ',
            translationEn: 'And in a part of the night exalt Him and after the stars have departed.',
            focusPhrasesAr: ['إِدْبَارَ النُّجُومِ'],
            scholarlyAnalysisAr:
              'تنتهي سورة الطور بمشهد غروب النجوم وإدبارها قبيل الفجر.',
            scholarlyAnalysisEn: 'At-Tur closes on the image of setting stars at dawn.',
          },
          right: {
            surahNumber: 53,
            ayahNumber: 1,
            referenceAr: 'مطلع سورة النجم · الآية ١',
            referenceEn: 'Surah An-Najm Opening 53:1',
            arabicText: 'وَالنَّجْمِ إِذَا هَوَىٰ',
            translationEn: 'By the star when it descends.',
            focusPhrasesAr: ['وَالنَّجْمِ إِذَا هَوَىٰ'],
            scholarlyAnalysisAr:
              'تلتقط سورة النجم المشهد نفسه («إدبار النجوم» ← «والنجم إذا هوى») لتفتتح به الحديث عن صدق الوحي المحمدي.',
            scholarlyAnalysisEn: 'An-Najm instantly picks up the exact descending-star motif.',
          },
          ruleAr:
            'قاعدة التلاحم بين السور المتجاورة (البقاعي): خاتمة السورة السابقة كثيراً ما تكون بوابة الدخول لمطلع السورة التالية، ومثله تماماً الواقعة (٩٦) مع الحديد (١).',
          ruleEn:
            'Al-Biqa’i’s Adjacency Law: Closing motifs of one Surah regularly serve as the threshold into the next Surah.',
        },
        verses: [
          {
            surahNumber: 56,
            ayahNumber: 96,
            referenceAr: 'خاتمة سورة الواقعة · الآية ٩٦',
            referenceEn: 'Surah Al-Waqi’ah 56:96',
            arabicText: 'فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ',
            translationEn: 'So exalt the name of your Lord, the Most Great.',
            focusPhrasesAr: ['فَسَبِّحْ'],
            scholarlyAnalysisAr: 'أمرٌ بالتسبيح في ختام الواقعة.',
            scholarlyAnalysisEn: 'Command to glorify Allah at the end of Al-Waqi’ah.',
          },
          {
            surahNumber: 57,
            ayahNumber: 1,
            referenceAr: 'مطلع سورة الحديد · الآية ١',
            referenceEn: 'Surah Al-Hadid 57:1',
            arabicText: 'سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
            translationEn:
              'Whatever is in the heavens and earth exalts Allah, and He is the Exalted in Might, the Wise.',
            focusPhrasesAr: ['سَبَّحَ لِلَّهِ'],
            scholarlyAnalysisAr:
              'إخبار مباشر بامتثال الكون كله لأمر التسبيح الذي خُتمت به السورة السابقة، في سلسلة المسبّحات.',
            scholarlyAnalysisEn: 'Immediate cosmic fulfillment of the preceding command.',
          },
        ],
      },
      {
        id: 'biqai-ch5-kahf-calendar',
        order: 5,
        titleAr: 'المبحث الخامس: الإحكام الفلكي والتعبيري في المدة الزمنية بسورة الكهف (٣٠٠ شمسية = ٣٠٩ قمرية)',
        titleEn: 'Section 5: Astronomical & Structural Precision in Surah Al-Kahf (300 Solar = 309 Lunar)',
        paragraphsAr: [
          'من أدق الشواهد التي جمع فيها القرآن بين الإحكام البياني والدقة الفلكية القطعية بلا أي تكلّف: قوله تعالى في مدة لبث أصحاب الكهف ﴿وَلَبِثُوا فِي كَهْفِهِمْ ثَلَاثَ مِائَةٍ سِنِينَ وَازْدَادُوا تِسْعًا﴾ (الكهف: ٢٥).',
          'فقد نبّه أئمة التفسير (كالقرطبي وابن كثير والطاهر بن عاشور في التحرير والتنوير) إلى أن العرب كانوا يؤرخون بالسنة القمرية (٣٥٤٫٣٦٧ يوماً) بينما أهل الكتاب كانوا يؤرخون بالسنة الشمسية (٣٦٥٫٢٤٢٢ يوماً)؛ والفارق بين التقويمين هو قرابة ١١ يوماً في السنة، فإذا ضربت ٣٠٠ سنة شمسية في ٣٦٥٫٢٤٢٢ يوماً بلغت ١٠٩٬٥٧٢٫٦٦ يوماً، وإذا قسمتها على طول السنة القمرية ٣٥٤٫٣٦٧ يوماً كان الناتج ٣٠٩٫٢١ سنة قمرية — أي ثلاث مائة سنة شمسية وتزيد عليها تسع سنوات بالضبط في الحساب القمري! فجاءت عبارة «وازدادوا تسعاً» لتوافق التقويمين معاً في أربع كلمات محكمات.',
        ],
        paragraphsEn: [
          'Classical exegetes (Al-Qurtubi, Ibn Kathir, Ibn Ashur) highlighted Surah Al-Kahf 18:25 ("They remained in their cave for three hundred years and exceeded by nine"): converting 300 solar years (300 × 365.2422 = 109,572.66 days) into lunar years (÷ 354.367 days) yields 309.21 lunar years—harmonizing both calendars effortlessly in one concise phrase.',
        ],
        verses: [
          {
            surahNumber: 18,
            ayahNumber: 25,
            referenceAr: 'سورة الكهف · الآية ٢٥',
            referenceEn: 'Surah Al-Kahf 18:25',
            arabicText: 'وَلَبِثُوا فِي كَهْفِهِمْ ثَلَاثَ مِائَةٍ سِنِينَ وَازْدَادُوا تِسْعًا',
            translationEn: 'And they remained in their cave for three hundred years and exceeded by nine.',
            focusPhrasesAr: ['ثَلَاثَ مِائَةٍ سِنِينَ', 'وَازْدَادُوا تِسْعًا'],
            scholarlyAnalysisAr:
              'إحكام حسابي وفلكي قطعي أشار إليه المفسرون قبل قرون: ٣٠٠ سنة شمسية تعادل ٣٠٩ سنوات قمرية بالتحويل الفلكي الدقيق.',
            scholarlyAnalysisEn:
              'Exact astronomical conversion between solar and lunar calendars noted by classical commentators.',
          },
        ],
      },
    ],
    establishedLawsAr: [
      'القانون الأول (مقصد السورة عند البقاعي): لكل سورة غرض جامع يفسّر ترتيب آياتها ومناسباتها كلها.',
      'القانون الثاني (البناء الحلقي المرآتي): تتناظر الجمل داخل الآيات العظام كآية الكرسي حول محور مركزي واحد يشدّ أطرافها.',
      'القانون الثالث (مراصد المطالع للسيوطي): مطلع السورة وخاتمتها يشكّلان قفلاً بنائياً بالتماثل أو بالمقابلة.',
      'القانون الرابع (تلاحم الجوار): ترتبط خواتيم السور المتجاورة بفواتح ما يليها كحلقات سلسلة متصلة.',
      'القانون الخامس (الجمع بين البيان والواقع): الأرقام الصريحة في القرآن منضبطة فلكياً وتاريخياً بلا تكلّف (كميزان ٣٠٠ شمسية = ٣٠٩ قمرية في الكهف).',
    ],
    establishedLawsEn: [
      'Law 1 (Governing Purpose): Every Surah’s internal order serves one master objective.',
      'Law 2 (Chiastic Rings): Great passages like Ayat al-Kursi arrange clauses in concentric mirror symmetry around a core axis.',
      'Law 3 (Opening-Closing Lock): Surah openings and closings form deliberate thematic or verbal bookends.',
      'Law 4 (Inter-Surah Cohesion): Closing images of one Surah smoothly launch the opening of the next.',
      'Law 5 (Unforced Precision): Explicit Quranic numbers match astronomical and historical reality without contrived math.',
    ],
    azharGuardrailAr:
      'علم المناسبات علمٌ أصيل مستقرّ في التراث التفسيري (أبدع فيه الرازي والبقاعي والسيوطي وابن عاشور)، غير أن العلماء نبّهوا إلى الاقتصار على المناسبات الجليّة الظاهرة وعدم التكلّف في ربط ما لم يظهر وجه ارتباطه.',
    azharGuardrailEn:
      'Ilm al-Munasabat is a revered classical science; scholars stress highlighting clear, compelling textual links without forcing artificial connections.',
    bibliographyAr: [
      'الإمام برهان الدين البقاعي (ت ٨٨٥ هـ)، نظم الدرر في تناسب الآيات والسور (٢٢ مجلداً).',
      'الإمام جلال الدين السيوطي (ت ٩١١ هـ)، مراصد المطالع في تناسب المقاطع والمطالع، وتناسق الدرر في تناسب السور.',
      'الإمام محمد الطاهر بن عاشور، التحرير والتنوير (تفسير البقرة ٢٥٥، والكهف ٢٥، والمؤمنون).',
      'صحيح مسلم، كتاب صلاة المسافرين، حديث أبي بن كعب في أعظم آية في كتاب الله (آية الكرسي).',
    ],
    bibliographyEn: [
      'Imam al-Biqa’i, Nazm ad-Durar fi Tanasub al-Ayat was-Suwar (22 volumes).',
      'Imam as-Suyuti, Marasid al-Matali’ & Tanasuq ad-Durar.',
      'Imam Ibn Ashur, At-Tahrir wat-Tanwir (on 2:255, 18:25, and Surah 23).',
      'Sahih Muslim (Hadith of Ubayy ibn Ka’b on Ayat al-Kursi).',
    ],
    keywords: [
      'نظم الدرر',
      'البقاعي',
      'مراصد المطالع',
      'السيوطي',
      'علم المناسبات',
      'آية الكرسي',
      'البناء الحلقي',
      'الكهف 25',
      'ayat al-kursi',
      'ring structure',
    ],
  },

  // =========================================================================
  // TREATISE 3: IMAM ABD AL-QAHIR AL-JURJANI — DALA'IL AL-I'JAZ (AL-NAZM)
  // =========================================================================
  {
    id: 'treatise-jurjani-nazm',
    order: 3,
    volumeLabelAr: 'المجلد المرجعي الثالث · نظرية النظم وعلم المعاني',
    volumeLabelEn: 'Reference Monograph III · Theory of Al-Nazm & Syntax Precision',
    titleAr: 'نظرية «النظم» وهندسة التقديم والتأخير والتعريف والتنكير والالتفات',
    titleEn: 'Al-Jurjani’s Theory of Al-Nazm: Word Order, Definiteness, Restriction & Shift',
    subtitleAr:
      'دراسة تأسيسية من كتاب «دلائل الإعجاز» للإمام عبد القاهر الجرجاني (ت ٤٧١ هـ) — كيف يصنع ترتيب الكلمات ومعاني النحو معجزة القرآن الخالدة',
    subtitleEn:
      'From Imam Abd al-Qahir al-Jurjani’s foundational masterpiece Dala’il al-I’jaz—exploring word order, definiteness, exclusive restriction, and rhetorical shift (Iltifat)',
    bookProvenance: {
      bookTitleAr: 'دلائل الإعجاز في علم المعاني',
      bookTitleEn: 'Dala’il al-I’jaz (Proofs of Linguistic Inimitability)',
      authorAr: 'الإمام أبو بكر عبد القاهر بن عبد الرحمن الجرجاني (ت ٤٧١ هـ)',
      authorEn: 'Imam Abd al-Qahir al-Jurjani (d. 471 AH / 1078 CE)',
      eraAr: 'القرن الخامس الهجري — مؤسس علم المعاني والبلاغة العلمية',
      eraEn: '5th Century AH — Founder of Arabic Structural Semantics',
      disciplineAr: 'علم المعاني ونظرية النظم القرآني',
      disciplineEn: 'Ilm al-Ma’ani & Syntactic Coherence (Al-Nazm)',
      editionRefAr: 'تحقيق وشرح العلامة أبي فهر محمود محمد شاكر — مكتبة الخانجي بالقاهرة (الطبعة المحقّقة المعتمدة)',
      editionRefEn: 'Critical edition edited and annotated by Mahmud Muhammad Shakir (Al-Khanji, Cairo)',
      bookMethodologyAr:
        'أحدث الجرجاني ثورةً علميةً في فهم الإعجاز القرآني حين أثبت أن سر الإعجاز ليس في الكلمات المفردة قبل تركيبها، بل في «النظم»: أي تعليق الكلم بعضها ببعض وفق معاني النحو (التقديم والتأخير، التعريف والتنكير، الحذف والذكر، الفصل والوصل، القصر والالتفات) بحيث لا تصلح كلمة مكان أختها.',
      bookMethodologyEn:
        'Al-Jurjani revolutionized Arabic linguistics by proving that Quranic inimitability resides not in isolated words, but in Al-Nazm—the exact syntactic and relational architecture binding words together.',
    },
    executiveSummaryAr:
      'إذا سأل سائل: أين تكمن الهندسة الدقيقة للجملة القرآنية؟ فإن أعظم جواب علمي في تاريخ العربية هو «نظرية النظم» التي شيّدها الإمام عبد القاهر الجرجاني في «دلائل الإعجاز». ففي النظم القرآني لا يُقدَّم لفظ على لفظ لمجرد السجع أو العفوية، ولا تُعرَّف كلمة بـ«أل» أو تُنكَّر بلا سبب، ولا ينتقل الضمير من الغائب إلى المخاطب مصادفة؛ بل كل حركة نحوية تحمل قانوناً نفسياً وتاريخياً وتشريعياً محكماً.',
    executiveSummaryEn:
      'Imam al-Jurjani’s Theory of Al-Nazm proves that in Quranic syntax no word order, definite article, ellipsis, or pronoun shift occurs by chance—each grammatical choice reflects an exact psychological, historical, or theological law.',
    chapters: [
      {
        id: 'jurjani-ch1-nazm-principle',
        order: 1,
        titleAr: 'المبحث الأول: جوهر نظرية «النظم» في دلائل الإعجاز',
        titleEn: 'Section 1: The Core of Al-Nazm in Dala’il al-I’jaz',
        paragraphsAr: [
          'يقرّر الإمام عبد القاهر الجرجاني في مفتتح «دلائل الإعجاز» حقيقةً منهجيةً حاسمة: إن الألفاظ المفردة (مثل: السماء، الأرض، الماء، الرزق) كانت موجودة في لسان العرب قبل نزول القرآن؛ فما الذي أعجز فصحاء العرب وأعجز الإنس والجن أن يأتوا بسورة من مثله؟ يجيب الجرجاني: إنه «النظم» — أي «توخّي معاني النحو فيما بين الكلم» ووضع كل لفظ في الموضع الذي يقتضيه المعنى الدقيق.',
          'ويضرب الجرجاني مثلاً هندسياً بديعاً: إن الكلمات المفردة كـ «خيوط الإبريسم والذهب» أو «اللبنات في البناء»؛ لا تظهر قيمتها المعجزة وهي مبعثرة، وإنما تظهر بالنسج والبناء المحكم الذي يجعل لكل خيط موضعه الوحيد الذي لو زُحزح عنه اختلّ جمال النسيج ومعناه. ومن هنا أدرك العلماء أن تغيير ترتيب كلمتين فقط في آية قرآنية قد يغيّر المقصود كله.',
        ],
        paragraphsEn: [
          'Al-Jurjani opens Dala’il al-I’jaz with a decisive insight: individual Arabic words existed long before revelation, so the miracle lies in Al-Nazm—weaving syntactic relations so tightly that moving a single word alters the psychological and logical geometry of the sentence.',
        ],
      },
      {
        id: 'jurjani-ch2-taqdim-takhir',
        order: 2,
        titleAr: 'المبحث الثاني: قانون التقديم والتأخير (مقارنة الأنعام ١٥١ مع الإسراء ٣١)',
        titleEn: 'Section 2: The Law of Foregrounding (Al-An’am 6:151 vs. Al-Isra 17:31)',
        paragraphsAr: [
          'أفرد الجرجاني باباً من أعظم أبواب «دلائل الإعجاز» بعنوان «في التقديم والتأخير»، وبيّن أن العرب والقرآن يقدّمون في الذكر ما هو أهمّ في نفس المخاطَب أو أسبق في الوجود أو أشدّ إلحاحاً في السياق. ويُعدّ التباين الدقيق بين آيتي النهي عن قتل الأولاد في سورتي الأنعام والإسراء أبلغ برهان عملي على هذا القانون الهندسي.',
          'في سورة الأنعام (١٥١) يخاطب الله فقراء وقع بهم الفقر فعلاً: ﴿مِّنْ إِمْلَاقٍ﴾ (أي بسبب فقر حاضر قائم الآن). والفقير الجائع فعلاً أشدّ ما يشغل باله هو رزق نفسه أولاً ثم رزق أولاده؛ فجاء الوعد الإلهي مطابقاً لحاجته النفسية بتقديمه: ﴿نَّحْنُ نَرْزُقُكُمْ وَإِيَّاهُمْ﴾! أما في سورة الإسراء (٣١) فالخطاب لأغنياء أو مستورين لم يقع بهم الفقر، وإنما يخافون أن يفتقروا مستقبلاً بسبب كثرة الأولاد: ﴿خَشْيَةَ إِمْلَاقٍ﴾؛ فهم يظنون أن الأولاد هم سبب الفقر، فجاء الجواب الإلهي قاطعاً لوهمهم بتقديم رزق الأولاد أولاً: ﴿نَّحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ﴾، بل قد يُرزق الوالد ببركة ولده!',
        ],
        paragraphsEn: [
          'In Al-An’am 6:151, parents are already suffering poverty ("min imlaq") and worry first about their own sustenance, so Allah reassures them first: "We provide for YOU and for them." In Al-Isra 17:31, parents are not yet poor but fear future poverty because of children ("khashyata imlaq"), so Allah foregrounds the children first: "We provide for THEM and for you."',
        ],
        comparison: {
          headingAr: 'برهان التقديم والتأخير المحكم: «نرزقكم وإياهم» ↔ «نرزقهم وإياكم»',
          headingEn: 'Precision Word Order: "You and Them" (6:151) vs. "Them and You" (17:31)',
          left: {
            surahNumber: 6,
            ayahNumber: 151,
            referenceAr: 'سورة الأنعام · الآية ١٥١',
            referenceEn: 'Surah Al-An’am 6:151',
            arabicText: 'وَلَا تَقْتُلُوا أَوْلَادَكُم مِّنْ إِمْلَاقٍ ۖ نَّحْنُ نَرْزُقُكُمْ وَإِيَّاهُمْ',
            translationEn:
              'And do not kill your children out of poverty; We will provide for you and them.',
            focusPhrasesAr: ['مِّنْ إِمْلَاقٍ', 'نَرْزُقُكُمْ وَإِيَّاهُمْ'],
            scholarlyAnalysisAr:
              '«من إملاق» = الفقر واقع حاصل بالفعل؛ فالمخاطب قلق على قوت نفسه أولاً، فتقدّم ضمير المخاطبين «نرزقكم» ثم «وإياهم».',
            scholarlyAnalysisEn:
              '"Out of poverty" (present poverty): parents’ immediate survival comes first, hence "you and them."',
          },
          right: {
            surahNumber: 17,
            ayahNumber: 31,
            referenceAr: 'سورة الإسراء · الآية ٣١',
            referenceEn: 'Surah Al-Isra 17:31',
            arabicText:
              'وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ ۖ نَّحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ ۚ إِنَّ قَتْلَهُمْ كَانَ خِطْئًا كَبِيرًا',
            translationEn:
              'And do not kill your children for fear of poverty. We provide for them and for you. Indeed, their killing is ever a great sin.',
            focusPhrasesAr: ['خَشْيَةَ إِمْلَاقٍ', 'نَرْزُقُهُمْ وَإِيَّاكُمْ'],
            scholarlyAnalysisAr:
              '«خشية إملاق» = خوف من فقر متوقّع بسبب الأولاد؛ فتقدّم ضمير الأولاد «نرزقهم» لطمأنة الوالدين أن رزق المولود مكفول معه، وزيدت «إن قتلهم كان خطئاً كبيراً» لشدة قبح الجريمة مع الغنى.',
            scholarlyAnalysisEn:
              '"For fear of poverty" (future fear): children’s provision is foregrounded first ("them and you") to dispel the anxiety.',
          },
          ruleAr:
            'قانون التقديم عند الجرجاني: كلما تغيّر ظرف المخاطَب النفسي والواقعي بين «الفقر الحاضر» و«خشية الفقر القادم»، تبدّل ترتيب الضمائر بانتظام هندسي فائق.',
          ruleEn:
            'Al-Jurjani’s Word-Order Law: Shifting psychological context immediately governs which pronoun takes priority.',
        },
      },
      {
        id: 'jurjani-ch3-definiteness',
        order: 3,
        titleAr: 'المبحث الثالث: هندسة التعريف والتنكير والتقديم بين «بلداً آمناً» و«البلد آمناً» ورجل القصص ويس',
        titleEn: 'Section 3: Chronological Precision in Definiteness (2:126 vs. 14:35) & Story Focus (28:20 vs. 36:20)',
        paragraphsAr: [
          'تتجلى دقة «النظم» في موضعين شهيرين لدعاء الخليل إبراهيم عليه السلام لمكة المكرمة: ففي سورة البقرة (١٢٦) دعا بلفظ النكرة: ﴿رَبِّ اجْعَلْ هَٰذَا بَلَدًا آمِنًا﴾، بينما دعا في سورة إبراهيم (٣٥) بلفظ المعرفة بـ«أل»: ﴿رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا﴾! والفرق تاريخي وبنائي مذهل قرّره أئمة التفسير والبلاغة: في المرة الأولى كانت مكة وادياً قفراً غير ذي زرع ليس فيه بلد بعد، فدعا الله أن يجعله «بلداً» وأن يكون آمناً؛ فلما استجاب الله وصارت مكة بلداً عامراً مسكوناً، عاد إبراهيم في المرة الثانية فدعا لـ «هذا البلد» (المعروف القائم بالفعل) أن يديم الله عليه الأمن، ولذا ذكر فيها بنيه «واجنبني وبنيّ» بعد أن رزقه الله إسماعيل وإسحاق.',
          'ومثله تماماً في التقديم والتأخير بين سورتي القصص ويس: في سورة القصص (٢٠) قال الله: ﴿وَجَاءَ رَجُلٌ مِّنْ أَقْصَى الْمَدِينَةِ يَسْعَىٰ﴾ بتقديم «رجل» لأن المقصود هو التعريف بشخصية ناصح موسى وسط مدينة فرعون؛ أما في سورة يس (٢٠) فقال: ﴿وَجَاءَ مِنْ أَقْصَى الْمَدِينَةِ رَجُلٌ يَسْعَىٰ﴾ بتقديم «من أقصى المدينة» لتصوير المشقة والبعد والمسارعة العجيبة لنصرة الرسل الثلاثة رغم بعد المسافة عن مكان المحاججة.',
        ],
        paragraphsEn: [
          'When Ibrahim first prayed over an uninhabited barren valley, he used the indefinite noun "a secure town" (baladan aminan, 2:126); years later, after Makkah had become a settled city and he had sons, he prayed for "this [definite] city" (hadha al-balada aminan, 14:35). Likewise, Surah Al-Qasas 28:20 foregrounds "a man" while Ya-Sin 36:20 foregrounds "from the farthest end of the city" to match each scene’s focus.',
        ],
        comparison: {
          headingAr: 'دقة التعريف والتنكير بحسب التسلسل الزمني في دعاء إبراهيم عليه السلام',
          headingEn: 'Historical Precision of Indefinite vs. Definite Noun in Ibrahim’s Prayer',
          left: {
            surahNumber: 2,
            ayahNumber: 126,
            referenceAr: 'سورة البقرة · الآية ١٢٦ (النكرة قبل العمران)',
            referenceEn: 'Surah Al-Baqarah 2:126 (Indefinite: Before Settlement)',
            arabicText:
              'وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ اجْعَلْ هَٰذَا بَلَدًا آمِنًا وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ',
            translationEn:
              'And when Abraham said, "My Lord, make this a secure city and provide its people with fruits..."',
            focusPhrasesAr: ['بَلَدًا آمِنًا'],
            scholarlyAnalysisAr:
              'جاء «بلداً» نكرةً لأن الوادي لم يكن قد صار بلداً مأهولاً بعد؛ فالدعاء يطلب التحويل إلى بلد مع صفة الأمن.',
            scholarlyAnalysisEn:
              'Indefinite "baladan" reflects Makkah when it was still an uninhabited valley.',
          },
          right: {
            surahNumber: 14,
            ayahNumber: 35,
            referenceAr: 'سورة إبراهيم · الآية ٣٥ (المعرفة بعد العمران)',
            referenceEn: 'Surah Ibrahim 14:35 (Definite: After Settlement)',
            arabicText:
              'وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا وَاجْنُبْنِي وَبَنِيَّ أَن نَّعْبُدَ الْأَصْنَامَ',
            translationEn:
              'And when Abraham said, "My Lord, make this city secure and keep me and my sons away from worshipping idols."',
            focusPhrasesAr: ['هَٰذَا الْبَلَدَ آمِنًا'],
            scholarlyAnalysisAr:
              'جاء «هذا البلد» معرّفاً بـ«أل» لأن مكة أضحت بلداً قائماً عامراً، ولذلك شمل الدعاء «بنيّ» بعد أن وُلد له الذرية.',
            scholarlyAnalysisEn:
              'Definite "al-balad" reflects Makkah after it became an established town, matching Ibrahim’s mention of his sons.',
          },
          ruleAr:
            'قاعدة التعريف والتنكير عند الجرجاني وابن عاشور: حرفان فقط هما «أل» التعريف يسجّلان بدقة مذهلة مرحلتين زمنيتين مختلفتين من تاريخ مكة.',
          ruleEn:
            'Two Arabic letters (Al-) precisely encode two distinct chronological stages in Makkah’s history.',
        },
        verses: [
          {
            surahNumber: 28,
            ayahNumber: 20,
            referenceAr: 'سورة القصص · الآية ٢٠',
            referenceEn: 'Surah Al-Qasas 28:20',
            arabicText:
              'وَجَاءَ رَجُلٌ مِّنْ أَقْصَى الْمَدِينَةِ يَسْعَىٰ قَالَ يَا مُوسَىٰ إِنَّ الْمَلَأَ يَأْتَمِرُونَ بِكَ لِيَقْتُلُوكَ فَاخْرُجْ إِنِّي لَكَ مِنَ النَّاصِحِينَ',
            translationEn:
              'And a man came from the farthest end of the city, running. He said, "O Moses, indeed the eminent ones are conferring over you to kill you..."',
            focusPhrasesAr: ['وَجَاءَ رَجُلٌ مِّنْ أَقْصَى الْمَدِينَةِ'],
            scholarlyAnalysisAr:
              'تقدّم الفاعل «رجل» لأن الأهم هو هوية هذا الرجل الناصح وسط بلاط فرعون.',
            scholarlyAnalysisEn: 'Foregrounds the identity of the loyal man warning Moses.',
          },
          {
            surahNumber: 36,
            ayahNumber: 20,
            referenceAr: 'سورة يس · الآية ٢٠',
            referenceEn: 'Surah Ya-Sin 36:20',
            arabicText:
              'وَجَاءَ مِنْ أَقْصَى الْمَدِينَةِ رَجُلٌ يَسْعَىٰ قَالَ يَا قَوْمِ اتَّبِعُوا الْمُرْسَلِينَ',
            translationEn:
              'And there came from the farthest end of the city a man, running. He said, "O my people, follow the messengers."',
            focusPhrasesAr: ['مِنْ أَقْصَى الْمَدِينَةِ رَجُلٌ'],
            scholarlyAnalysisAr:
              'تقدّم الجار والمجرور «من أقصى المدينة» تعظيماً لهمّته في قطع أقصى المسافة لنصرة الدعوة قبل فوات الأوان.',
            scholarlyAnalysisEn: 'Foregrounds the great distance he ran to defend the messengers.',
          },
        ],
      },
      {
        id: 'jurjani-ch4-qasr-iltifat',
        order: 4,
        titleAr: 'المبحث الرابع: هندسة القصر (إياك نعبد) وبلاغة الالتفات والتحول في الضمائر',
        titleEn: 'Section 4: Architecture of Exclusive Restriction (Qasr) & Rhetorical Shift (Iltifat)',
        paragraphsAr: [
          'يحلّل الإمام الجرجاني في «دلائل الإعجاز» أسلوب القصر بتقديم ما حقّه التأخير في آية الفاتحة ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾: فلو قال العبد «نعبدك» لأفاد ثبوت العبادة لله دون نفيها عمّن سواه؛ فلما قُدّم المفعول به المنفصل «إياك» على الفعل «نعبد»، أنتج التركيب النحوي وحده معنى التوحيد الخالص والحصر التام: «لا نعبد إلا إياك ولا نستعين إلا بك».',
          'أما «الالتفات» — وهو الانتقال المفاجئ المنضبط بين ضمائر الغيبة والخطاب والتكلم، وقد سماه علماء البلاغة «شجاعة العربية» — فيُجسّده الجرجاني والزمخشري في آية سورة يونس (٢٢): ﴿حَتَّىٰ إِذَا كُنتُمْ فِي الْفُلْكِ وَجَرَيْنَ بِهِم بِرِيحٍ طَيِّبَةٍ وَفَرِحُوا بِهَا جَاءَتْهَا رِيحٌ عَاصِفٌ﴾! تأمّل الانتقال المذهل من المخاطبة «كنتم» إلى الغيبة «بهم وفرحوا»: وكأن السياق يُعرض عنهم التفاتاً وتعجيباً للعقلاء من حالهم حين يغترّون بالريح الطيبة ثم يفزعون للدعاء المخلص عند العاصفة ثم ينسون عند النجاة!',
        ],
        paragraphsEn: [
          'Al-Jurjani demonstrates how placing the object pronoun "Iyyaka" before the verb in Al-Fatihah 1:5 encodes pure monotheistic exclusivity ("You ALONE we worship"). He likewise highlights Al-Iltifat (grammatical pronoun shift) in Yunus 10:22—shifting mid-sentence from "when YOU are in the ships" to "and they sail with THEM"—creating vivid dramatic distancing that jolts the listener into moral awareness.',
        ],
        verses: [
          {
            surahNumber: 10,
            ayahNumber: 22,
            referenceAr: 'سورة يونس · الآية ٢٢ (أشهر شواهد الالتفات)',
            referenceEn: 'Surah Yunus 10:22 (Classic Masterpiece of Iltifat)',
            arabicText:
              'هُوَ الَّذِي يُسَيِّرُكُمْ فِي الْبَرِّ وَالْبَحْرِ ۖ حَتَّىٰ إِذَا كُنتُمْ فِي الْفُلْكِ وَجَرَيْنَ بِهِم بِرِيحٍ طَيِّبَةٍ وَفَرِحُوا بِهَا جَاءَتْهَا رِيحٌ عَاصِفٌ',
            translationEn:
              'It is He who enables you to travel on land and sea until, when you are in ships and they sail with them by a good wind and they rejoice therein, there comes a storm wind...',
            focusPhrasesAr: ['كُنتُمْ فِي الْفُلْكِ', 'وَجَرَيْنَ بِهِم', 'وَفَرِحُوا بِهَا'],
            scholarlyAnalysisAr:
              'التفاتٌ بديع من الخطاب (كنتم) إلى الغيبة (بهم وفرحوا) لإيقاظ السامع وتصوير بشاعة جحود النعمة كأن الله يحكي حالهم لغيرهم تعجيباً من غفلتهم.',
            scholarlyAnalysisEn:
              'Dramatic shift from second-person ("you") to third-person ("them") heightens moral awe and listener engagement.',
          },
        ],
      },
    ],
    establishedLawsAr: [
      'القانون الأول (النظم عند الجرجاني): الإعجاز البياني يقوم على تعليق الكلمات وفق معاني النحو لا على الألفاظ المفردة المعزولة.',
      'القانون الثاني (التقديم للأهمية السياقية): تقديم «نرزقكم» في الأنعام وتقديم «نرزقهم» في الإسراء يطابق الفارق النفسي بين الفقر الحاضر والفقر المتوقّع.',
      'القانون الثالث (التعريف والتنكير الزمني): «بلداً آمناً» في البقرة و«هذا البلد آمناً» في إبراهيم يسجّلان مرحلتين تاريخيتين مختلفتين بدقة تامة.',
      'القانون الرابع (القصر بتقديم المفعول): «إياك نعبد» يحقق معنى التوحيد الحصري بالتركيب النحوي نفسه بأوجز عبارة.',
      'القانون الخامس (الالتفات): التحول في الضمائر يجدّد نشاط الذهن ويصنع أبعاداً نفسية وتصويرية تعجز عنها الجملة الرتيبة.',
    ],
    establishedLawsEn: [
      'Law 1 (Al-Nazm): Eloquence arises from syntactic relationships between words, not isolated vocabulary.',
      'Law 2 (Contextual Priority): Foregrounding follows the exact psychological urgency of the addressee.',
      'Law 3 (Historical Definiteness): Definite vs. indefinite articles track real historical transitions.',
      'Law 4 (Syntactic Restriction): Object-fronting ("Iyyaka na’budu") embeds exclusive monotheism in grammar itself.',
      'Law 5 (Iltifat): Calculated pronoun shifts awaken attention and heighten dramatic meaning.',
    ],
    azharGuardrailAr:
      '«دلائل الإعجاز» للإمام عبد القاهر الجرجاني هو حجر الزاوية في الدرس البلاغي الأزهري؛ وكل تحليل نحوي وبياني يُوزن بقواعده المستقيمة التي تلتزم بلسان العرب المبين.',
    azharGuardrailEn:
      'Al-Jurjani’s Dala’il al-I’jaz is the cornerstone of Al-Azhar rhetorical analysis, keeping every interpretation anchored in authentic Arabic grammar.',
    bibliographyAr: [
      'الإمام عبد القاهر الجرجاني (ت ٤٧١ هـ)، دلائل الإعجاز (تحقيق العلامة محمود محمد شاكر، مكتبة الخانجي بالقاهرة).',
      'الإمام جار الله الزمخشري، الكشاف عن حقائق غوامض التنزيل (تفسير يونس ٢٢ والأنعام ١٥١ والإسراء ٣١).',
      'الإمام ابن الأثير (ت ٦٣٧ هـ)، المثل السائر في أدب الكاتب والشاعر (فصل الالتفات والتقديم والتأخير).',
    ],
    bibliographyEn: [
      'Imam Abd al-Qahir al-Jurjani, Dala’il al-I’jaz (ed. Mahmud Muhammad Shakir).',
      'Al-Zamakhshari, Al-Kashshaf (on 10:22, 6:151, 17:31).',
      'Ibn al-Athir, Al-Mathal as-Sa’ir (sections on Iltifat and word order).',
    ],
    keywords: [
      'دلائل الإعجاز',
      'عبد القاهر الجرجاني',
      'نظرية النظم',
      'التقديم والتأخير',
      'نرزقكم وإياهم',
      'نرزقهم وإياكم',
      'بلدا آمنا',
      'الالتفات',
      'jurjani',
      'al-nazm',
    ],
  },
];

export const QURAN_ENGINEERING_TREATISES: QuranEngineeringTreatise[] = [
  ...QURAN_ENGINEERING_TREATISES_PART1,
  ...QURAN_ENGINEERING_TREATISES_PART2,
];

export function getTreatiseById(id?: string): QuranEngineeringTreatise | undefined {
  if (!id) return undefined;
  return QURAN_ENGINEERING_TREATISES.find((t) => t.id === id);
}
