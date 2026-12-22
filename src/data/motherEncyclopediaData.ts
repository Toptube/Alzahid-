import type { AppLocale } from '../i18n/languages';

export type MotherPillarId =
  | 'quran-status'
  | 'sunnah-biography'
  | 'fiqh-birr'
  | 'motherhood-upbringing'
  | 'mother-duas'
  | 'righteous-stories';

export interface MotherQuranEvidence {
  verseAr: string;
  surahAr: string;
  surahNumber: number;
  ayahNumber: number;
  meaningEn: string;
}

export interface MotherHadithEvidence {
  textAr: string;
  sourceAr: string;
  gradeAr: string;
  translationEn: string;
}

export interface MotherStudy {
  id: string;
  pillarId: Exclude<MotherPillarId, 'mother-duas'>;
  order: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  readMinutes: number;
  quranEvidence: MotherQuranEvidence[];
  hadithEvidence: MotherHadithEvidence[];
  sections: Array<{
    headingAr: string;
    headingEn: string;
    bodyAr: string;
    bodyEn: string;
  }>;
  practicalTakeawaysAr: string[];
  practicalTakeawaysEn: string[];
  sourceNoteAr: string;
  sourceNoteEn: string;
  keywords: string[];
}

export type MotherDuaCategory = 'all' | 'living' | 'healing' | 'deceased';

export interface MotherDuaItem {
  id: string;
  category: Exclude<MotherDuaCategory, 'all'>;
  titleAr: string;
  titleEn: string;
  textAr: string;
  textEn: string;
  referenceAr: string;
  referenceEn: string;
}

export interface MotherPillarMeta {
  id: MotherPillarId;
  order: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  badgeLabelAr: string;
  badgeLabelEn: string;
}

export const MOTHER_PILLARS: MotherPillarMeta[] = [
  {
    id: 'quran-status',
    order: 1,
    titleAr: 'مكانة الأم في القرآن الكريم',
    titleEn: 'The Mother’s Status in the Holy Quran',
    subtitleAr: 'الوصية الربانية، وتخصيص الأم بالوهن والفصال، ونماذج الأمهات الصالحات في الوحي',
    subtitleEn: 'Divine injunctions, honoring maternal sacrifice, and righteous mothers immortalized in Revelation',
    descriptionAr:
      'دراسات قرآنية موثّقة تتأمل كيف قرن الله شكر الوالدين بشكره، وأفرد الأم بذكر مشقّة الحمل والوضع والفصال، وخلّد سير أمهات الأنبياء والصالحين.',
    descriptionEn:
      'Authenticated Quranic studies examining how Allah paired gratitude to parents with gratitude to Himself, singled out maternal hardship, and honored noble mothers in Revelation.',
    badgeLabelAr: 'المحور الأول',
    badgeLabelEn: 'Pillar 01',
  },
  {
    id: 'sunnah-biography',
    order: 2,
    titleAr: 'الأم في السنّة النبوية والسيرة الشريفة',
    titleEn: 'The Mother in Authentic Sunnah & Prophetic Seerah',
    subtitleAr: '«أمك ثم أمك ثم أمك»، «الزم رجلها فثم الجنة»، ووفاء النبي ﷺ للأمهات',
    subtitleEn: '“Your mother, then your mother, then your mother,” Paradise at her feet, and Prophetic devotion',
    descriptionAr:
      'استقراء دقيق للأحاديث الصحيحة في البخاري ومسلم والسنن التي جعلت برّ الأم من أعظم أبواب الجنة، مع مواقف الوفاء النبوي لآمنة وحليمة وأم أيمن وسماحة الإسلام في برّ الأم غير المسلمة.',
    descriptionEn:
      'Rigorously sourced Hadiths from Bukhari, Muslim, and the Sunan establishing devotion to one’s mother as a gateway to Paradise, alongside the Prophet’s ﷺ loyalty and mercy.',
    badgeLabelAr: 'المحور الثاني',
    badgeLabelEn: 'Pillar 02',
  },
  {
    id: 'fiqh-birr',
    order: 3,
    titleAr: 'فقه برّ الأم وأحكامها في الحياة وبعد الوفاة',
    titleEn: 'Fiqh of Honoring the Mother — Living & Deceased',
    subtitleAr: 'ضوابط الطاعة، النفقة والحضانة والرضاع، وبرّ الأم بعد رحيلها، والتوبة من العقوق',
    subtitleEn: 'Bounds of obedience, maintenance & custody, honoring a deceased mother, and sincere repentance',
    descriptionAr:
      'أحكام فقهية منضبطة على المنهج الأزهري الوسطي توضح حقوق الأم المالية والاجتماعية، التوازن العادل بين الأم والزوجة، وأبواب البر المستمر بعد وفاتها.',
    descriptionEn:
      'Balanced Al-Azhar jurisprudence detailing financial maintenance, maternal custody, fair balance between mother and spouse, and enduring devotion after her passing.',
    badgeLabelAr: 'المحور الثالث',
    badgeLabelEn: 'Pillar 03',
  },
  {
    id: 'motherhood-upbringing',
    order: 4,
    titleAr: 'فقه الأمومة وتربية الأجيال وبناء الإنسان',
    titleEn: 'Motherhood, Raising Generations & Building Character',
    subtitleAr: 'الأم أول مدرسة للعقيدة والأمان النفسي، وأمهات صنعن أئمة الأمة، وتحديات الأم المعاصرة',
    subtitleEn: 'The first school of faith and emotional safety, mothers of great scholars, and modern balance',
    descriptionAr:
      'نظرة تربوية وإنسانية عميقة لدور الأم في بناء العقيدة والرحمة والثقة بالنفس في سنوات التأسيس، وسير الأمهات اللاتي صنعن أئمة العلم، مع تقدير واقعي رحيم للأم المعاصرة.',
    descriptionEn:
      'Deep educational and spiritual perspective on the mother as the foundational builder of faith and emotional resilience, mothers of legendary scholars, and compassionate support for modern mothers.',
    badgeLabelAr: 'المحور الرابع',
    badgeLabelEn: 'Pillar 04',
  },
  {
    id: 'mother-duas',
    order: 5,
    titleAr: 'أدعية مأثورة وجامعة للأم (حيّةً ومتوفّاة)',
    titleEn: 'Verified & Comprehensive Duas for the Mother',
    subtitleAr: 'مناجاة قرآنية ونبوية وجامعة للأم الحية، والمريضة، والمتوفاة — جاهزة للاستماع والاستوديو',
    subtitleEn: 'Quranic, Prophetic, and heartfelt supplications for living, ill, and deceased mothers',
    descriptionAr:
      'مجموعة منتقاة من الأدعية القرآنية والنبوية والمأثورة للأم الحية بالصحة والبركة وطول العمر، وللأم المريضة بالشفاء العاجل، وللأم المتوفاة بالرحمة والمغفرة والفردوس الأعلى.',
    descriptionEn:
      'Curated Quranic, Prophetic, and heartfelt supplications for living mothers, healing for ill mothers, and mercy and eternal peace for deceased mothers.',
    badgeLabelAr: 'المحور الخامس',
    badgeLabelEn: 'Pillar 05',
  },
  {
    id: 'righteous-stories',
    order: 6,
    titleAr: 'مواقف وعِبر موثّقة في برّ الأمهات من سِيَر السلف',
    titleEn: 'Authenticated Stories of Filial Piety from the Pious Predecessors',
    subtitleAr: 'أويس القرني، ابن عمر مع اليماني، زين العابدين، محمد بن المنكدر، وأم أبي هريرة',
    subtitleEn: 'Uwais al-Qarani, Ibn Umar, Zayn al-Abidin, Ibn al-Munkadir, and Abu Hurairah’s mother',
    descriptionAr:
      'قصص حقيقية موثّقة من صحيح مسلم والأدب المفرد وكتب السير المعتمدة تُظهر كيف حوّل الصحابة والتابعون برّ الأمهات إلى أعظم قربة إلى الله تعالى.',
    descriptionEn:
      'Authenticated historical accounts from Sahih Muslim, al-Adab al-Mufrad, and classical biographies showing how the Companions and scholars made devotion to their mothers a supreme act of worship.',
    badgeLabelAr: 'المحور السادس',
    badgeLabelEn: 'Pillar 06',
  },
];

export const MOTHER_STUDIES: MotherStudy[] = [
  // ==================== PILLAR 1: QURAN STATUS ====================
  {
    id: 'm-quran-01',
    pillarId: 'quran-status',
    order: 1,
    titleAr: 'الوصية القرآنية بالوالدين وتخصيص الأم بالوهن والفصال',
    titleEn: 'The Quranic Injunction & Singling Out the Mother’s Sacrifice',
    subtitleAr: 'قراءة بيانية وتفسيرية في آيات لقمان والأحقاف والإسراء وقرن الشكر لله بشكر الوالدين',
    subtitleEn: 'Linguistic and exegetical reflection on Luqman, al-Ahqaf, and al-Isra',
    readMinutes: 6,
    quranEvidence: [
      {
        verseAr:
          '﴿وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَىٰ وَهْنٍ وَفِصَالُهُ فِي عَامَيْنِ أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ إِلَيَّ الْمَصِيرُ﴾',
        surahAr: 'لقمان: ١٤',
        surahNumber: 31,
        ayahNumber: 14,
        meaningEn:
          'And We have enjoined upon man care for his parents. His mother carried him in weakness upon weakness, and his weaning is in two years. Be grateful to Me and to your parents; to Me is the final return.',
      },
      {
        verseAr:
          '﴿وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًا كَرِيمًا * وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾',
        surahAr: 'الإسراء: ٢٣-٢٤',
        surahNumber: 17,
        ayahNumber: 23,
        meaningEn:
          'And your Lord has decreed that you worship none but Him, and to parents, good treatment. Whether one or both of them reach old age with you, say not to them a word of annoyance and do not repel them, but speak to them a noble word. And lower to them the wing of humility out of mercy and say: My Lord, have mercy upon them as they brought me up when I was small.',
      },
    ],
    hadithEvidence: [
      {
        textAr: '«رِضَا الرَّبِّ فِي رِضَا الوَالِدِ، وَسَخَطُ الرَّبِّ فِي سَخَطِ الوَالِدِ»',
        sourceAr: 'سنن الترمذي (١٨٩٩) والأدب المفرد للبخاري',
        gradeAr: 'صحيح لغيره (صححه الألباني والحاكم)',
        translationEn:
          'The pleasure of the Lord lies in the pleasure of the parent, and the displeasure of the Lord lies in the displeasure of the parent.',
      },
    ],
    sections: [
      {
        headingAr: '١. لماذا أفرد القرآن الأم بالذكر وسط الوصية بالوالدين؟',
        headingEn: '1. Why Did the Quran Single Out the Mother Inside the Command to Both Parents?',
        bodyAr:
          'يلفت المفسرون — كالإمام القرطبي والإمام الطاهر بن عاشور والشيخ محمد متولي الشعراوي — إلى لطيفة قرآنية بليغة في سورتي لقمان والأحقاف: فقد افتتحت الآية بالوصية بالوالدين معاً ﴿وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ﴾ ثم خصّت الأم وحدها ببيان ثلاث مشاقٍ متتابعة لا يشاركها فيها أحد: الحمل ﴿حَمَلَتْهُ أُمُّهُ كُرْهًا﴾، والولادة ﴿وَوَضَعَتْهُ كُرْهًا﴾، والرضاع والفصال ﴿وَفِصَالُهُ فِي عَامَيْنِ﴾. ذلك لأن الأب يظهر فضله في الكسب والإنفاق والرعاية الظاهرة، أما الأم فتتحمل أعباءً جسدية ونفسية صامتة داخل جسدها وسهرها، فجاء الوحي ليجعل هذا العطاء الخفي شاهداً أبدياً يذكّر الإنسان بحقها.',
        bodyEn:
          'Classical and modern Azhari exegetes—including al-Qurtubi, Ibn Ashur, and Imam al-Shaarawi—highlight a remarkable rhetorical subtlety in Surahs Luqman and al-Ahqaf: after enjoining kindness to both parents, the Quran immediately singles out the mother by recounting three sequential hardships no one else shares: gestation in weakness upon weakness, childbirth in pain, and two full years of nursing and care. Revelation deliberately immortalizes her unseen sacrifice so human beings never take it for granted.',
      },
      {
        headingAr: '٢. دلالة «وهناً على وهن» و«فلا تقل لهما أفّ»',
        headingEn: '2. The Depth of “Weakness Upon Weakness” and “Do Not Even Say Uff”',
        bodyAr:
          'التعبير بـ «وهناً على وهن» يصف تزايد الضعف الجسدي يوماً بعد يوم كلما كبر الجنين، ثم ضعف الطلق، ثم ضعف الرضاعة والسهر، ومع ذلك تقابله الأم بحبٍّ يزداد كلما زاد التعب! وفي سورة الإسراء لم يكتفِ القرآن بالنهي عن الإساءة الكبرى، بل أغلق الباب من أدنى درجاته: ﴿فَلَا تَقُل لَّهُمَا أُفٍّ﴾، و«أفّ» مجرد نَفَسِ تبرّمٍ أو صوتِ تضجرٍ خفيف قد لا يُسمع؛ قال أئمة الأصول: لو كان في العقوق شيء أدنى من «أفّ» لنهى الله عنه. ثم ارتقى الأمر من مجرد الكف عن الأذى إلى «القول الكريم» و«خفض جناح الذل من الرحمة» — أي التذلل العطوف النابع من محبة ورحمة لا من تكلّف أو منٍّ.',
        bodyEn:
          '“Weakness upon weakness” portrays escalating physical exhaustion through pregnancy, labor, and sleepless nurturing—yet answered by an ever-deepening maternal love. In Surah al-Isra, the Quran blocks disrespect at its smallest seed: even a faint sigh of impatience (“uff”) is forbidden. Jurists note that if anything lighter than a sigh existed, Allah would have prohibited it. The verse then elevates duty into active tenderness: noble speech and “lowering the wing of humility out of mercy,” modeled on a mother bird sheltering her young.',
      },
      {
        headingAr: '٣. حكمة «عندك» في قوله تعالى ﴿إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ﴾',
        headingEn: '3. The Wisdom Behind “With You” in Old Age',
        bodyAr:
          'جاءت كلمة «عندك» لتشير إلى المرحلة التي تتبدل فيها الأدوار: بعد أن كنتَ طفلاً ضعيفاً «عندها» تحتاج إلى رعايتها في كل شأنك، تصبح هي اليوم في كِبرها وضعفها «عندك» في كنفك وتحت رعايتك. وقد علّقت الآية الدعاء ﴿رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾ بتذكّر الطفولة؛ لأن أعظم ما يلين القلب ويُذهب الضجر عند خدمة الأم المسنّة هو أن تتذكر أنها سهرت عليك وأنت لا تملك لنفسك نفعاً ولا ضراً، وكانت تدعو لك بالحياة والصحة وأنت في أشد ضعفك.',
        bodyEn:
          'The word “with you” (‘indaka) marks the sacred reversal of roles: just as you were once completely dependent in her care, she is now in her frailty under your wing. Coupling the prayer “My Lord, have mercy upon them as they raised me when I was small” reminds the heart that every moment of patience with an aging mother is a humble repayment of love for years when she sheltered you in utter helplessness.',
      },
    ],
    practicalTakeawaysAr: [
      'مراقبة نبرة الصوت ونظرة العين قبل الكلمات؛ فالأم تشعر بالتبرّم الصامت قبل المنطوق.',
      'تخصيص دعاء يومي للأم في السجود وأدبار الصلوات بصيغة القرآن: «رب ارحمهما كما ربياني صغيراً».',
      'المبادرة بقضاء حاجات الأم المسنّة قبل أن تطلبها حفظاً لكرامتها ومشاعرها.',
    ],
    practicalTakeawaysEn: [
      'Guard tone of voice and facial expression; a mother senses silent impatience before words are spoken.',
      'Recite the Quranic supplication for your parents daily in prostration and after prayers.',
      'Anticipate an aging mother’s needs gently before she has to ask, preserving her dignity.',
    ],
    sourceNoteAr: 'المراجع: تفسير القرطبي، التحرير والتنوير لابن عاشور، التفسير الوسيط للشيخ محمد سيد طنطاوي، خواطر الشعراوي.',
    sourceNoteEn: 'Sources: Tafsir al-Qurtubi, Ibn Ashur’s al-Tahrir wa al-Tanwir, Tantawi’s al-Tafsir al-Wasit, and al-Shaarawi’s Reflections.',
    keywords: ['الأم في القرآن', 'وهنا على وهن', 'لا تقل لهما أف', 'لقمان', 'الإسراء', 'بر الوالدين', 'الأحقاف'],
  },
  {
    id: 'm-quran-02',
    pillarId: 'quran-status',
    order: 2,
    titleAr: 'نماذج الأمهات الصالحات في القرآن الكريم: أم موسى، مريم، امرأة عمران، آسية، وهاجر',
    titleEn: 'Righteous Mothers Immortalized in the Quran: Mother of Musa, Maryam, Wife of Imran, Asiyah & Hajar',
    subtitleAr: 'كيف قدّم الوحي الكريم الأم مثالاً لليقين والثبات والتوكل وصناعة الأنبياء والقادة',
    subtitleEn: 'How Revelation portrays mothers as pillars of certainty, trust in Allah, and prophetic legacy',
    readMinutes: 7,
    quranEvidence: [
      {
        verseAr:
          '﴿وَأَوْحَيْنَا إِلَىٰ أُمِّ مُوسَىٰ أَنْ أَرْضِعِيهِ ۖ فَإِذَا خِفْتِ عَلَيْهِ فَأَلْقِيهِ فِي الْيَمِّ وَلَا تَخَافِي وَلَا تَحْزَنِي ۖ إِنَّا رَادُّوهُ إِلَيْكِ وَجَاعِلُوهُ مِنَ الْمُرْسَلِينَ﴾',
        surahAr: 'القصص: ٧',
        surahNumber: 28,
        ayahNumber: 7,
        meaningEn:
          'And We inspired the mother of Musa: Nurse him; but when you fear for him, cast him into the river and do not fear and do not grieve. Indeed, We will return him to you and will make him one of the messengers.',
      },
      {
        verseAr:
          '﴿فَرَدَدْنَاهُ إِلَىٰ أُمِّهِ كَيْ تَقَرَّ عَيْنُهَا وَلَا تَحْزَنَ وَلِتَعْلَمَ أَنَّ وَعْدَ اللَّهِ حَقٌّ﴾',
        surahAr: 'القصص: ١٣',
        surahNumber: 28,
        ayahNumber: 13,
        meaningEn:
          'So We restored him to his mother that she might be comforted and not grieve, and that she might know that the promise of Allah is true.',
      },
    ],
    hadithEvidence: [
      {
        textAr: '«يَرْحَمُ اللَّهُ أُمَّ إِسْمَاعِيلَ، لَوْ تَرَكَتْ زَمْزَمَ — أَوْ قَالَ: لَوْ لَمْ تَغْرِفْ مِنَ المَاءِ — لَكَانَتْ زَمْزَمُ عَيْنًا مَعِينًا»',
        sourceAr: 'صحيح البخاري (٣٣٦٤)',
        gradeAr: 'صحيح',
        translationEn:
          'May Allah have mercy on the mother of Ismail (Hajar). Had she left Zamzam undisturbed—or not scooped from it—Zamzam would have been a flowing spring on the surface.',
      },
    ],
    sections: [
      {
        headingAr: '١. أم موسى عليه السلام: قلب الأم حين يُربط عليه بالإيمان',
        headingEn: '1. The Mother of Musa (AS): A Mother’s Heart Fortified by Faith',
        bodyAr:
          'جمع القرآن في آية واحدة من سورة القصص أمرين ونهيين وبشارتين موجَّهةً إلى أمٍّ خائفة على وليدها من بطش فرعون: «أرضعيه، ألقيه»، «ولا تخافي ولا تحزني»، «إنا رادوه إليك وجاعلوه من المرسلين». ثم وصف الله عاطفة الأمومة الصادقة بأرقّ تعبير: ﴿وَأَصْبَحَ فُؤَادُ أُمِّ مُوسَىٰ فَارِغًا ۖ إِن كَادَتْ لَتُبْدِي بِهِ لَوْلَا أَن رَّبَطْنَا عَلَىٰ قَلْبِهَا﴾، وجعل من أعظم حكم إرجاع موسى إليها أن «تقرّ عينها ولا تحزن»؛ إعلاناً بأن جبر قلب الأم وإدخال الطمأنينة عليها مقصدٌ عظيم في سنّة الله.',
        bodyEn:
          'In a single verse of Surah al-Qasas, Allah addressed a terrified mother with two commands, two reassurances, and two glad tidings. The Quran tenderly acknowledges her maternal anguish—“her heart became empty”—before Allah fortified her heart and returned baby Musa to her breast “so that her eye might be cooled and she might not grieve,” demonstrating how precious a mother’s peace of heart is in Allah’s sight.',
      },
      {
        headingAr: '٢. امرأة عمران ومريم الصدّيقة: النذر الصالح والعفة والثبات',
        headingEn: '2. The Wife of Imran & Maryam the Truthful: Devotion, Purity & Steadfastness',
        bodyAr:
          'قدّمت امرأة عمران نموذج الأم ذات الهمة العالية التي تنذر ما في بطنها لخدمة دين الله وبيته قبل أن يرى النور: ﴿رَبِّ إِنِّي نَذَرْتُ لَكَ مَا فِي بَطْنِي مُحَرَّرًا﴾، واستعيذت بالله لها ولذريتها من الشيطان الرجيم فاستجاب الله دعاءها. ثم جاءت ابنتها السيدة مريم الصدّيقة عليها السلام لتضرب أروع مثل في الصبر على الابتلاء العظيم، واللجوء إلى الله عند أشد ساعات المخاض والوحدة، فأكرمها الله بالنخلة والرُّطب الجني والسريّ وبإنطاق عيسى عليه السلام في المهد بقوله: ﴿وَبَرًّا بِوَالِدَتِي وَلَمْ يَجْعَلْنِي جَبَّارًا شَقِيًّا﴾.',
        bodyEn:
          'The wife of Imran modeled visionary motherhood—dedicating her unborn child to the service of Allah and seeking Divine protection for her offspring. Her daughter Maryam (AS) then embodied serene purity and resilience under the severest trial, comforted by Allah during labor and vindicated when infant Isa (AS) spoke in the cradle: “And dutiful to my mother, and He has not made me a wretched tyrant.”',
      },
      {
        headingAr: '٣. السيدة هاجر والسيدة آسية: الأمومة باليقين والأمومة بالرحمة',
        headingEn: '3. Hajar & Asiyah: Motherhood of Unshakeable Trust & Protective Mercy',
        bodyAr:
          'خلّد الإسلام سعي أمٍّ ملهوفة بين الصفا والمروة بحثاً عن الماء لرضيعها إسماعيل، فجعل خطوات السيدة هاجر رضي الله عنها شعيرةً يتعبد بها ملايين الحجاج والمعتمرين إلى قيام الساعة، دلالةً على أن سعي الأم في رعاية ولدها مقروناً بقولها «إذن لا يضيّعنا» عبادةٌ عظيمة. كما قدّم القرآن السيدة آسية امرأة فرعون مثالاً للأمومة الحاضنة الرحيمة التي آوت موسى صغيراً ووقفت في وجه الطغيان لتكون من أكمل نساء العالمين.',
        bodyEn:
          'Islam immortalized Hajar’s devoted footsteps between Safa and Marwah seeking water for infant Ismail as a permanent rite of Hajj and Umrah—honoring a mother’s active effort anchored in her words, “Then He will never abandon us.” Meanwhile, Asiyah stands as the supreme archetype of protective, nurturing motherhood who sheltered Musa against tyranny and earned a home with Allah in Paradise.',
      },
    ],
    practicalTakeawaysAr: [
      'الدعاء للذرية قبل ولادتها وبعدها بالصلاح والحفظ من الشيطان كما فعلت امرأة عمران.',
      'الجمع بين التوكل الصادق على الله والأخذ بالأسباب العملية في رعاية الأبناء كما فعلت السيدة هاجر.',
      'تأمل أن أول ما وصف به نبي الله عيسى نفسه بعد العبودية والنبوة هو: «وبراً بوالدتي».',
    ],
    practicalTakeawaysEn: [
      'Pray for your children’s righteousness and protection before and after birth, following the wife of Imran.',
      'Combine wholehearted trust in Allah with diligent practical effort, following Lady Hajar.',
      'Reflect that immediately after servitude to Allah and prophethood, Prophet Isa (AS) proclaimed: “and dutiful to my mother.”',
    ],
    sourceNoteAr: 'المراجع: القرآن الكريم (آل عمران، مريم، القصص)، صحيح البخاري كتاب الأنبياء، تفسير ابن كثير.',
    sourceNoteEn: 'Sources: Holy Quran (Al Imran, Maryam, al-Qasas), Sahih al-Bukhari (Book of Prophets), Tafsir Ibn Kathir.',
    keywords: ['أم موسى', 'مريم', 'امرأة عمران', 'هاجر', 'آسية', 'الصفا والمروة', 'الأمهات في القرآن'],
  },
  {
    id: 'm-quran-03',
    pillarId: 'quran-status',
    order: 3,
    titleAr: 'حفظ كرامة الأم وحقوقها في الحمل والرضاع والرحم في التشريع القرآني',
    titleEn: 'Safeguarding the Mother’s Dignity During Pregnancy, Nursing & Kinship in Quranic Law',
    subtitleAr: 'كيف شَرّع القرآن صيانة الأم من الإضرار المادي أو النفسي حتى في حالات الطلاق والخلاف',
    subtitleEn: 'How the Quran legislated material and emotional protection for mothers even during divorce',
    readMinutes: 5,
    quranEvidence: [
      {
        verseAr:
          '﴿وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ ۖ لِمَنْ أَرَادَ أَن يُتِمَّ الرَّضَاعَةَ ۚ وَعَلَى الْمَوْلُودِ لَهُ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ ۚ لَا تُكَلَّفُ نَفْسٌ إِلَّا وُسْعَهَا ۚ لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَّهُ بِوَلَدِهِ﴾',
        surahAr: 'البقرة: ٢٣٣',
        surahNumber: 2,
        ayahNumber: 233,
        meaningEn:
          'Mothers may breastfeed their children two complete years for whoever wishes to complete the nursing period. Upon the father is the mothers’ provision and clothing according to what is acceptable. No person is charged beyond their capacity. No mother should be harmed through her child, nor a father through his child.',
      },
      {
        verseAr:
          '﴿وَإِن كُنَّ أُولَاتِ حَمْلٍ فَأَنفِقُوا عَلَيْهِنَّ حَتَّىٰ يَضَعْنَ حَمْلَهُنَّ ۚ فَإِنْ أَرْضَعْنَ لَكُمْ فَآتُوهُنَّ أُجُورَهُنَّ وَأْتَمِرُوا بَيْنَكُم بِمَعْرُوفٍ﴾',
        surahAr: 'الطلاق: ٦',
        surahNumber: 65,
        ayahNumber: 6,
        meaningEn:
          'And if they are pregnant, then spend on them until they give birth. And if they breastfeed for you, then give them their due compensation and confer among yourselves in an acceptable way.',
      },
    ],
    hadithEvidence: [
      {
        textAr: '«إِنَّ الرَّحِمَ شُجْنَةٌ مِنَ الرَّحْمَنِ، فَقَالَ اللَّهُ: مَنْ وَصَلَكِ وَصَلْتُهُ، وَمَنْ قَطَعَكِ قَطَعْتُهُ»',
        sourceAr: 'صحيح البخاري (٥٩٨٨)',
        gradeAr: 'صحيح',
        translationEn:
          'The womb (kinship) derives its name from al-Rahman (the Most Merciful). Allah said: Whoever upholds you, I shall uphold him; and whoever severs you, I shall sever him.',
      },
    ],
    sections: [
      {
        headingAr: '١. قاعدة قرآنية محكمة: ﴿لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا﴾',
        headingEn: '1. An Unshakeable Quranic Principle: “No Mother Shall Be Harmed Through Her Child”',
        bodyAr:
          'قرّر القرآن الكريم حماية قانونية وأخلاقية رفيعة للأم حتى في أشد لحظات الخلاف الأسري (الطلاق): فمنع منعاً باتاً استغلال عاطفة الأمومة لإيذاء الأم أو ابتزازها أو حرمانها من طفلها أو التضييق عليها في النفقة والسكنى والكسوة. كما كفل لها حق التشاور والتراضي في قرار الفطام ﴿عَن تَرَاضٍ مِّنْهُمَا وَتَشَاوُرٍ﴾، وجعل لها أجراً ونفقةً كاملة على الرضاع إذا انفصلت عن الزوج.',
        bodyEn:
          'Even amid the strain of marital dissolution, the Quran enshrines strict legal and moral protection for mothers: prohibiting anyone from weaponizing a mother’s love for her child to pressure, underfund, or mistreat her. It mandates mutual consultation in weaning and guarantees full financial provision and housing throughout pregnancy and nursing.',
      },
      {
        headingAr: '٢. الرحم اشتقّ اسمه من الرحمن',
        headingEn: '2. Kinship (al-Rahim) Derives Directly from al-Rahman',
        bodyAr:
          'في مستهل سورة النساء يأمر الله بتقواه وتقوى الأرحام ﴿وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ﴾، والأم هي أصل الرحم وبابها الأعظم، ومن صلتها تبدأ بركة العمر والرزق؛ لقوله ﷺ: «من أحب أن يُبسط له في رزقه ويُنسأ له في أثره فليصل رحمه» (متفق عليه).',
        bodyEn:
          'Surah al-Nisa opens by commanding reverence for Allah and for the wombs (al-arham) that bore humanity. The mother is the fountainhead of kinship, and honoring her unlocks blessing in livelihood and longevity as affirmed in Sahih al-Bukhari and Muslim.',
      },
    ],
    practicalTakeawaysAr: [
      'حرمة استخدام الأبناء وسيلةً للضغط على الأم أو إيذائها عند الخلافات الأسرية.',
      'صيانة حق الأم في النفقة الكريمة والراحة النفسية أثناء الحمل والرضاع.',
      'صلة خالات الأم وصديقاتها وأهل ودّها من تمام صلة الرحم وبرّها.',
    ],
    practicalTakeawaysEn: [
      'Never use children to pressure or emotionally harm a mother during family disagreements.',
      'Uphold a mother’s full right to generous provision and emotional peace during pregnancy and nursing.',
      'Maintaining ties with your mother’s sisters and dear friends fulfills the highest standard of kinship.',
    ],
    sourceNoteAr: 'المراجع: تفسير السعدي، أحكام القرآن للجصاص والقرطبي، فقه السنة للسيد سابق.',
    sourceNoteEn: 'Sources: Tafsir al-Sa‘di, Ahkam al-Quran by al-Qurtubi, and Fiqh al-Sunnah by Sayyid Sabiq.',
    keywords: ['لا تضار والدة بولدها', 'الرضاع', 'النفقة', 'صلة الرحم', 'البقرة ٢٣٣', 'الطلاق ٦'],
  },

  // ==================== PILLAR 2: SUNNAH & SEERAH ====================
  {
    id: 'm-sunnah-01',
    pillarId: 'sunnah-biography',
    order: 1,
    titleAr: '«أمك ثم أمك ثم أمك» — لماذا قدّمت السنة النبوية الأم ثلاث مرات؟',
    titleEn: '“Your Mother, Then Your Mother, Then Your Mother” — Prophetic Priority Explained',
    subtitleAr: 'شرح الإمام النووي وابن حجر العسقلاني لحديث أبي هريرة المتفق عليه وأسرار التثليث النبوي',
    subtitleEn: 'Imam al-Nawawi & Ibn Hajar on the thrice-repeated Prophetic precedence of the mother',
    readMinutes: 6,
    quranEvidence: [
      {
        verseAr: '﴿وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ إِحْسَانًا ۖ حَمَلَتْهُ أُمُّهُ كُرْهًا وَوَضَعَتْهُ كُرْهًا﴾',
        surahAr: 'الأحقاف: ١٥',
        surahNumber: 46,
        ayahNumber: 15,
        meaningEn:
          'And We have enjoined upon man kindness to his parents. His mother carried him with hardship and gave birth to him with hardship.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'جَاءَ رَجُلٌ إِلَى رَسُولِ اللَّهِ ﷺ فَقَالَ: يَا رَسُولَ اللَّهِ، مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أَبُوكَ»',
        sourceAr: 'صحيح البخاري (٥٩٧١) وصحيح مسلم (٢٥٤٨)',
        gradeAr: 'متفق عليه (صحيح)',
        translationEn:
          'A man came to the Messenger of Allah ﷺ and asked: “O Messenger of Allah, who is most deserving of my finest companionship?” He replied: “Your mother.” He asked: “Then who?” He replied: “Your mother.” He asked: “Then who?” He replied: “Your mother.” He asked: “Then who?” He replied: “Then your father.”',
      },
    ],
    sections: [
      {
        headingAr: '١. دقة السؤال النبوي: «بحسن صحابتي»',
        headingEn: '1. The Precision of “Finest Companionship”',
        bodyAr:
          'لم يسأل الصحابي عن مجرد الإنفاق المادي، بل سأل عن «حُسن الصحابة» أي: أرقّ المعاشرة، وأطيب الكلام، وأوفر النصيب من الوقت والاهتمام وجبر الخاطر والملاطفة. فأجابه النبي ﷺ بتأكيدٍ قاطعٍ ثلاث مرات: «أمك، ثم أمك، ثم أمك» قبل أن يذكر الأب في الرابعة. قال الإمام النووي في شرح صحيح مسلم: «فيه الحثّ على برّ الأقارب، وأن الأم أحقهم بذلك ثم بعدها الأب، قال العلماء: وسبب تقديم الأم كثرة تعبها عليه، وشفقتها، وخدمتها، ومعاناة المشاق في حمله ثم وضعه ثم إرضاعه ثم تربيته وخدمته وتمريضه».',
        bodyEn:
          'The Companion asked not merely about financial duty, but about “husn al-sahabah”—the finest companionship, warmth, patience, time, and gentle care. The Prophet ﷺ answered “Your mother” three consecutive times before naming the father fourth. Imam al-Nawawi explains in his commentary on Sahih Muslim that scholars attributed this threefold precedence to her unmatched physical toil, tender compassion, and tireless service through pregnancy, delivery, nursing, upbringing, and caring for her child in illness.',
      },
      {
        headingAr: '٢. توجيه الحافظ ابن حجر والإمام القرطبي في سرّ التثليث',
        headingEn: '2. Ibn Hajar & al-Qurtubi on the Threefold Hardship',
        bodyAr:
          'نقل الحافظ ابن حجر في «فتح الباري» عن الإمام ابن بطال والقرطبي أن تكرار «أمك» ثلاثاً يقابل المراحل الثلاث التي انفردت بها الأم دون الأب: صعوبة الحمل، وصعوبة الوضع، وصعوبة الرضاع والفصال، ثم يشاركها الأب بعد ذلك في التربية والنفقة والحماية، فكان لها ثلاثة أمثال ما للأب من حُسن الصحبة واللطف، مع بقاء حق الأب عظيماً موفوراً لا يُنتقص منه شيء.',
        bodyEn:
          'Al-Hafiz Ibn Hajar cites Ibn Battal and al-Qurtubi in Fath al-Bari: the three repetitions correspond to the three arduous stages exclusive to the mother—pregnancy, childbirth, and breastfeeding—after which the father shares in upbringing and provision. Thus she receives three measures of gentle companionship while the father’s great rank remains fully honored.',
      },
    ],
    practicalTakeawaysAr: [
      'حسن الصحبة يعني الجلوس مع الأم والاستماع لحديثها باهتمام دون انشغال بالهاتف.',
      'تقديم الأم في البر والملاطفة لا يعني الانتقاص من حق الأب، بل هو إنصاف لمشقتها ورقتها.',
      'إدخال السرور على قلب الأم بهدية رمزية أو مكالمة دافئة يومياً من أعظم القربات.',
    ],
    practicalTakeawaysEn: [
      'Fine companionship means sitting with your mother and listening attentively without phone distractions.',
      'Honoring your mother’s threefold priority never diminishes the father’s noble right.',
      'Bringing joy to her heart through daily warm calls or thoughtful gestures is among the highest acts of worship.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري، صحيح مسلم، فتح الباري لابن حجر، شرح النووي على صحيح مسلم.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari, Sahih Muslim, Fath al-Bari by Ibn Hajar, and al-Nawawi’s Sharh Sahih Muslim.',
    keywords: ['أمك ثم أمك', 'حسن صحابتي', 'تقديم الأم', 'ابن حجر', 'النووي', 'صحيح البخاري', 'صحيح مسلم'],
  },
  {
    id: 'm-sunnah-02',
    pillarId: 'sunnah-biography',
    order: 2,
    titleAr: '«الزم رجلها فثم الجنة» — برّ الأم مقدَّم على نافلة الجهاد والهجرة',
    titleEn: '“Stay by Her Feet, for There Lies Paradise” — Precedence Over Voluntary Campaigns',
    subtitleAr: 'مواقف نبوية تبيّن أن رعاية الأم وخدمتها جهادٌ عظيم يفتح أبواب الفردوس',
    subtitleEn: 'Prophetic rulings placing a mother’s care above voluntary expedition and migration',
    readMinutes: 5,
    quranEvidence: [
      {
        verseAr: '﴿وَبَرًّا بِوَالِدَتِي وَلَمْ يَجْعَلْنِي جَبَّارًا شَقِيًّا﴾',
        surahAr: 'مريم: ٣٢',
        surahNumber: 19,
        ayahNumber: 32,
        meaningEn: 'And He has made me dutiful to my mother, and has not made me a wretched tyrant.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'أَتَى جَاهِمَةُ إِلَى النَّبِيِّ ﷺ فَقَالَ: يَا رَسُولَ اللَّهِ، أَرَدْتُ أَنْ أَغْزُوَ وَقَدْ جِئْتُ أَسْتَشِيرُكَ. فَقَالَ: «هَلْ لَكَ مِنْ أُمٍّ؟» قَالَ: نَعَمْ. قَالَ: «فَالْزَمْهَا، فَإِنَّ الجَنَّةَ تَحْتَ رِجْلَيْهَا» وفي رواية: «فَالْزَمْ رِجْلَهَا فَثَمَّ الجَنَّةُ»',
        sourceAr: 'سنن النسائي (٣١٠٤) وسنن ابن ماجه (٢٧٨١) ومسند أحمد',
        gradeAr: 'حسن صحيح (حسّنه المنذري وصححه الحاكم والألباني)',
        translationEn:
          'Jahimah came to the Prophet ﷺ and said: “O Messenger of Allah, I wish to go out on a military expedition and have come to seek your counsel.” He asked: “Do you have a mother?” He replied: “Yes.” He said: “Then stay with her, for Paradise is beneath her feet” (and in another narration: “Stay by her feet, for there is Paradise”).',
      },
      {
        textAr:
          'جَاءَ رَجُلٌ إِلَى النَّبِيِّ ﷺ فَاسْتَأْذَنَهُ فِي الجِهَادِ، فَقَالَ: «أَحَيٌّ وَالِدَاكَ؟» قَالَ: نَعَمْ، قَالَ: «فَفِيهِمَا فَجَاهِدْ»',
        sourceAr: 'صحيح البخاري (٣٠٠٤) وصحيح مسلم (٢٥٤٩)',
        gradeAr: 'متفق عليه (صحيح)',
        translationEn:
          'A man asked the Prophet’s ﷺ permission for jihad. He asked: “Are your parents alive?” He said: “Yes.” The Prophet ﷺ said: “Then exert your striving (jihad) in serving them.”',
      },
    ],
    sections: [
      {
        headingAr: '١. معنى «الزم رجلها فثم الجنة»',
        headingEn: '1. The Meaning of “Stay by Her Feet, for There Is Paradise”',
        bodyAr:
          'أوضح أهل العلم أن هذه الكناية النبوية البليغة تدل على غاية التواضع للأم وملازمة خدمتها والوقوف على شؤونها؛ فكما أن التواضع والتذلل بين يديها يجلب رضاها، فإن رضاها سبب مباشر لرضا الله ودخول الجنة. وقد تنبّه المحدثون إلى أن اللفظ المشهور «الجنة تحت أقدام الأمهات» ضعيف الإسناد بهذا اللفظ، ويُغني عنه تماماً هذا الحديث الصحيح الصريح في سنن النسائي وابن ماجه ومسند أحمد: «فالزمها فإن الجنة تحت رجليها».',
        bodyEn:
          'Scholars explain that this vivid Prophetic expression conveys utter humility and dedicated service at one’s mother’s side—earning her contentment and thereby Allah’s pleasure and Paradise. Hadith scholars also note an important verification point: while the popular wording “Paradise lies under the feet of mothers” has a weak chain, the authentic narration in al-Nasa’i, Ibn Majah, and Ahmad (“Stay with her, for Paradise is beneath her feet / there lies Paradise”) conveys the exact noble meaning with sound authentication.',
      },
      {
        headingAr: '٢. رعاية الأم مقدّمة على التطوع والسفر غير الواجب',
        headingEn: '2. Caring for One’s Mother Outranks Voluntary Acts & Non-Obligatory Travel',
        bodyAr:
          'عندما أراد رجلٌ من أهل اليمن أن يبايع النبي ﷺ على الهجرة وترك أبويه يبكيان، ردّه النبي ﷺ قائلاً: «ارجع إليهما فأضحكهما كما أبكيتهما» (سنن أبي داود ٢٥٢٨، صحيح). وهنا درس أزهري أصيل: بعض الناس يظن العبادة في الأعمال البعيدة الظاهرة ويغفل أن إدخال البسمة على وجه أمه وخدمتها في بيتها أعظم أجراً عند الله من كثير من النوافل.',
        bodyEn:
          'When a man from Yemen left his parents weeping to pledge migration, the Prophet ﷺ sent him back saying: “Return to them and make them laugh just as you made them weep” (Abu Dawud 2528, authentic). This teaches a vital spiritual lesson: quiet devotion and bringing a smile to your mother’s face often outweigh distant voluntary deeds in Allah’s scale.',
      },
    ],
    practicalTakeawaysAr: [
      'الاعتماد على اللفظ النبوي الصحيح «فالزمها فإن الجنة تحت رجليها» في الاستشهاد والنشر.',
      'مراجعة أولويات الوقت: خدمة الأم المحتاجة مقدّمة على الأعمال التطوعية والأسفار غير الواجبة.',
      'التماس دعوة الأم الصادقة في كل مشروع أو سفر أو خطوة مهمة في الحياة.',
    ],
    practicalTakeawaysEn: [
      'Cite the authenticated narration in al-Nasa’i (“Stay with her, for Paradise is beneath her feet”) when sharing.',
      'Prioritize a needy mother’s care above voluntary outings or non-obligatory travel.',
      'Seek your mother’s heartfelt prayer before every major step, journey, or endeavor.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري، صحيح مسلم، سنن النسائي، سنن أبي داود، سلسلة الأحاديث الصحيحة.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari, Sahih Muslim, Sunan al-Nasa’i, Sunan Abi Dawud.',
    keywords: ['الزم رجلها', 'الجنة تحت رجليها', 'ففيهما فجاهد', 'فأضحكهما كما أبكيتهما', 'جاهمة'],
  },
  {
    id: 'm-sunnah-03',
    pillarId: 'sunnah-biography',
    order: 3,
    titleAr: 'وفاء النبي ﷺ لآمنة وحليمة السعدية وأم أيمن — رحمة تتجاوز الزمان',
    titleEn: 'The Prophet’s ﷺ Loyalty to Aminah, Halimah al-Sa‘diyyah & Umm Ayman',
    subtitleAr: 'مشاهد إنسانية رقيقة من السيرة النبوية في إكرام الأم البيولوجية والأم من الرضاعة والحاضنة',
    subtitleEn: 'Touching Prophetic scenes honoring his birth mother, wet-nurse, and lifelong caretaker',
    readMinutes: 6,
    quranEvidence: [
      {
        verseAr: '﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾',
        surahAr: 'الأنبياء: ١٠٧',
        surahNumber: 21,
        ayahNumber: 107,
        meaningEn: 'And We have not sent you, [O Muhammad], except as a mercy to the worlds.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'زَارَ النَّبِيُّ ﷺ قَبْرَ أُمِّهِ، فَبَكَى وَأَبْكَى مَنْ حَوْلَهُ، فَقَالَ: «اسْتَأْذَنْتُ رَبِّي فِي أَنْ أَسْتَغْفِرَ لَهَا فَلَمْ يُؤْذَنْ لِي، وَاسْتَأْذَنْتُهُ فِي أَنْ أَزُورَ قَبْرَهَا فَأُذِنَ لِي، فَزُورُوا القُبُورَ فَإِنَّهَا تُذَكِّرُ المَوْتَ»',
        sourceAr: 'صحيح مسلم (٩٧٦)',
        gradeAr: 'صحيح',
        translationEn:
          'The Prophet ﷺ visited his mother’s grave, and he wept until those around him wept as well. He said: “I asked my Lord for permission to visit her grave and He granted it to me. So visit graves, for they remind you of death.”',
      },
      {
        textAr:
          'قَالَ أَنَسٌ رضي الله عنه: «انْطَلَقَ أَبُو بَكْرٍ وَعُمَرُ بَعْدَ وَفَاةِ رَسُولِ اللَّهِ ﷺ إِلَى أُمِّ أَيْمَنَ يَزُورَانِهَا كَمَا كَانَ رَسُولُ اللَّهِ ﷺ يَزُورُهَا»',
        sourceAr: 'صحيح مسلم (٢٤٥٤)',
        gradeAr: 'صحيح',
        translationEn:
          'Anas (RA) narrated: After the passing of the Messenger of Allah ﷺ, Abu Bakr and Umar went to visit Umm Ayman just as the Messenger of Allah ﷺ used to visit her.',
      },
    ],
    sections: [
      {
        headingAr: '١. دموع الوفاء عند قبر السيدة آمنة بنت وهب',
        headingEn: '1. Tears of Filial Devotion at the Grave of Lady Aminah',
        bodyAr:
          'تُوفيت السيدة آمنة بنت وهب والنبي ﷺ ابن ست سنوات بالأبواء بين مكة والمدينة، وظلّ حنينه إليها حيّاً في قلبه الطاهر أكثر من خمسين عاماً. وحين مرّ بقبرها في فتح مكة — وهو في ذروة النصر والعز — وقف عنده وبكى بكاءً شديداً أبكى الصحابة من حوله؛ ليعلّم الأمة أن عظمة القائد لا تطفئ رقة الابن ووفاءه لأمه.',
        bodyEn:
          'Lady Aminah passed away when the Prophet ﷺ was only six years old, yet his tender love for her endured over fifty years. Even at the pinnacle of victory during the Conquest of Makkah, he stood by her grave and wept so deeply that his Companions wept with him—teaching that greatness of leadership never dims a son’s tenderness toward his mother.',
      },
      {
        headingAr: '٢. بسط الرداء للسيدة حليمة السعدية وتكريم أم أيمن',
        headingEn: '2. Spreading His Cloak for Halimah al-Sa‘diyyah & Honoring Umm Ayman',
        bodyAr:
          'كان النبي ﷺ إذا أقبلت عليه مرضعته حليمة السعدية قام لها إجلالاً وناداها «أمي أمي!» وبسط لها رداءه الشريف لتجلس عليه وقضى حاجتها وأكرم قومها. وكذلك كان يزور حاضنته أم أيمن (بركة الحبشية) التي حملته صغيراً بعد وفاة أمه، وكان يقول: «أم أيمن أمي بعد أمي»، حتى اقتدى به أبو بكر وعمر فواظبا على زيارتها بعد وفاته ﷺ.',
        bodyEn:
          'Whenever his wet-nurse Halimah al-Sa‘diyyah arrived, the Prophet ﷺ rose in reverence, greeted her saying “My mother, my mother!”, spread his noble cloak for her to sit upon, and fulfilled her needs. Likewise, he regularly visited his childhood caretaker Umm Ayman, affectionately calling her “my mother after my mother,” inspiring Abu Bakr and Umar to continue visiting her even after his passing.',
      },
    ],
    practicalTakeawaysAr: [
      'الوفاء لا يقتصر على الأم من النسب، بل يمتد لكل امرأة كان لها فضل رعاية أو رضاع أو تربية.',
      'زيارة قبر الأم المتوفاة والدعاء لها بالرحمة سنة وفاءٍ ترقق القلب وتصل الودّ.',
      'إكرام من كانت أمك تحبهم وتزورهم من أرفع صور البرّ والوفاء.',
    ],
    practicalTakeawaysEn: [
      'Gratitude extends to every maternal figure who nursed, sheltered, or nurtured you.',
      'Visiting a deceased mother’s grave and praying for her softens the heart and preserves loyalty.',
      'Honoring those your mother loved and visited is a noble Prophetic tradition.',
    ],
    sourceNoteAr: 'المراجع: صحيح مسلم، الطبقات الكبرى لابن سعد، السيرة النبوية لابن هشام، الرحيق المختوم.',
    sourceNoteEn: 'Sources: Sahih Muslim, Ibn Sa‘d’s al-Tabaqat al-Kubra, Ibn Hisham’s Seerah.',
    keywords: ['آمنة بنت وهب', 'حليمة السعدية', 'أم أيمن', 'وفاء النبي', 'السيرة النبوية', 'أمي بعد أمي'],
  },
  {
    id: 'm-sunnah-04',
    pillarId: 'sunnah-biography',
    order: 4,
    titleAr: 'سماحة الإسلام في برّ الأم غير المسلمة — قصة أسماء بنت أبي بكر رضي الله عنهما',
    titleEn: 'Islamic Mercy Toward a Non-Muslim Mother — The Story of Asma bint Abi Bakr',
    subtitleAr: 'كيف أرسى القرآن والسنة مبدأ الإحسان وصلة الأم حتى مع اختلاف العقيدة',
    subtitleEn: 'How Quran and Sunnah establish compassion and kindness toward one’s mother regardless of creed',
    readMinutes: 4,
    quranEvidence: [
      {
        verseAr:
          '﴿وَإِن جَاهَدَاكَ عَلَىٰ أَن تُشْرِكَ بِي مَا لَيْسَ لَكَ بِهِ عِلْمٌ فَلَا تُطِعْهُمَا ۖ وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا﴾',
        surahAr: 'لقمان: ١٥',
        surahNumber: 31,
        ayahNumber: 15,
        meaningEn:
          'But if they endeavor to make you associate with Me that of which you have no knowledge, do not obey them—yet accompany them in this world with appropriate kindness.',
      },
      {
        verseAr:
          '﴿لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾',
        surahAr: 'الممتحنة: ٨',
        surahNumber: 60,
        ayahNumber: 8,
        meaningEn:
          'Allah does not forbid you from those who do not fight you because of religion and do not expel you from your homes—from being righteous toward them and acting justly toward them. Indeed, Allah loves those who act justly.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'قَالَتْ أَسْمَاءُ بِنْتُ أَبِي بَكْرٍ رضي الله عنهما: قَدِمَتْ عَلَيَّ أُمِّي وَهِيَ مُشْرِكَةٌ فِي عَهْدِ رَسُولِ اللَّهِ ﷺ، فَاسْتَفْتَيْتُ رَسُولَ اللَّهِ ﷺ، قُلْتُ: إِنَّ أُمِّي قَدِمَتْ وَهِيَ رَاغِبَةٌ، أَفَأَصِلُ أُمِّي؟ قَالَ: «نَعَمْ، صِلِي أُمَّكِ»',
        sourceAr: 'صحيح البخاري (٢٦٢٠) وصحيح مسلم (١٠٠٣)',
        gradeAr: 'متفق عليه (صحيح)',
        translationEn:
          'Asma bint Abi Bakr (RA) narrated: My mother came to visit me while she was a polytheist during the time of the Messenger of Allah ﷺ. I asked the Prophet ﷺ: “My mother has come hoping for kindness; shall I maintain ties with her?” He replied: “Yes, uphold ties with your mother.”',
      },
    ],
    sections: [
      {
        headingAr: '١. لا قطيعة مع الأم حتى مع اختلاف الدين',
        headingEn: '1. Never Severing Ties With a Mother Even Across Religious Difference',
        bodyAr:
          'وضع الإسلام معياراً إنسانياً شامخاً في سورة لقمان: فحتى لو بلغ الأمر بأبوين غير مسلمين أن «يجاهدا» ابنهما على الشرك، أمر الله بعدم طاعتهما في الشرك وحده، ثم أردف فوراً بالأمر بالمعاشرة الطيبة والإنفاق والبر: ﴿وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا﴾. وفي حديث أسماء بنت أبي بكر رضي الله عنهما جاء الجواب النبوي الحاسم السمح: «نعم، صلي أمك»، فكانت أحق بالهدية والإحسان وحسن الخلق، وكثيراً ما يكون حُسن البرّ هو أجمل دعوة صامتة إلى نور الإسلام.',
        bodyEn:
          'Surah Luqman sets an extraordinary humanitarian standard: even if non-Muslim parents strive hard to turn their child away from monotheism, obedience ceases only regarding disobedience to Allah—while warm companionship, financial care, and kindness remain mandatory. The Prophet’s ﷺ clear counsel to Asma (“Yes, uphold ties with your mother”) confirms that respectful love toward a non-Muslim mother is both an Islamic duty and the most eloquent testimony of Islamic mercy.',
      },
    ],
    practicalTakeawaysAr: [
      'اختلاف الرأي أو حتى اختلاف الدين لا يُسقط حق الأم في البر والإنفاق واللطف وحسن الصحبة.',
      'أعظم ما يقرّب القلوب إلى الخير هو السلوك الرحيم والخلق الرفيع لا الجدل القاسي.',
    ],
    practicalTakeawaysEn: [
      'Disagreement—even difference of faith—never cancels a mother’s right to kindness, respect, and support.',
      'Compassionate character and filial warmth speak louder than harsh argumentation.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري، صحيح مسلم، فتاوى دار الإفتاء المصرية في بر الوالدين غير المسلمين.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari, Sahih Muslim, and Dar al-Ifta al-Misriyyah rulings on honoring non-Muslim parents.',
    keywords: ['أسماء بنت أبي بكر', 'صلي أمك', 'الأم غير المسلمة', 'وصاحبهما في الدنيا معروفاً', 'الممتحنة'],
  },

  // ==================== PILLAR 3: FIQH OF BIRR ====================
  {
    id: 'm-fiqh-01',
    pillarId: 'fiqh-birr',
    order: 1,
    titleAr: 'ضوابط طاعة الأم وحدودها الشرعية والتوازن بين الأم والزوجة',
    titleEn: 'Bounds of Obedience & Balancing Devotion to Mother and Spouse',
    subtitleAr: 'فقه أزهري وسطي يحفظ قداسة برّ الأم ويمنع الظلم والقطيعة في البيت المسلم',
    subtitleEn: 'Balanced Al-Azhar jurisprudence honoring one’s mother while preventing marital injustice',
    readMinutes: 7,
    quranEvidence: [
      {
        verseAr: '﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾',
        surahAr: 'النساء: ١٩',
        surahNumber: 4,
        ayahNumber: 19,
        meaningEn: 'And live with them in kindness and fairness.',
      },
      {
        verseAr: '﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾',
        surahAr: 'الأنعام: ١٦٤',
        surahNumber: 6,
        ayahNumber: 164,
        meaningEn: 'No bearer of burdens shall bear the burden of another.',
      },
    ],
    hadithEvidence: [
      {
        textAr: '«إِنَّمَا الطَّاعَةُ فِي المَعْرُوفِ»',
        sourceAr: 'صحيح البخاري (٧١٤٥) وصحيح مسلم (١٨٤٠)',
        gradeAr: 'متفق عليه (صحيح)',
        translationEn: 'Obedience is strictly in what is right and lawful.',
      },
      {
        textAr: '«فَأَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ»',
        sourceAr: 'صحيح البخاري (١٩٦٨)',
        gradeAr: 'صحيح',
        translationEn: 'Give every possessor of a right their due right.',
      },
    ],
    sections: [
      {
        headingAr: '١. متى تجب طاعة الأم ومتى يكون الاعتذار بأدب؟',
        headingEn: '1. When Obedience Is Obligatory and How to Decline Respectfully',
        bodyAr:
          'قرّر فقهاء المذاهب الأربعة والأزهر الشريف أن طاعة الأم واجبة في كل ما فيه مصلحة مباحة ولا يترتب عليه معصية لله ولا إضرار محقق بالنفس أو بالغير. أما إن أمرت بمعصية أو بظلمِ أحدٍ — كطلب طلاق زوجة صالحة بلا سبب شرعي معتبر أو أكل حقٍ أو قطيعة رحم — فلا طاعة لمخلوق في معصية الخالق، ولكن **بشرطٍ جوهري**: أن يكون الاعتذار بأقصى درجات اللطف والتأدب وتقبيل الرأس وتطييب الخاطر دون جفاء أو رفع صوت.',
        bodyEn:
          'Jurists of the four classical schools and Al-Azhar establish that obeying one’s mother is obligatory in lawful matters that involve no sin or genuine harm. If she requests something sinful or unjust—such as divorcing a righteous spouse without valid reason or harming another—one does not obey in injustice, yet MUST decline with utmost gentleness, affection, and dignity, never harshness or raised voice.',
      },
      {
        headingAr: '٢. الحكمة الشرعية في التوازن بين برّ الأم وحق الزوجة',
        headingEn: '2. Wisdom in Balancing a Mother’s Rights and a Wife’s Rights',
        bodyAr:
          'لا تعارض في الشريعة بين برّ الأم وإكرام الزوجة؛ فلكل منهما مقامٌ مصون وحقٌ مستقل. والابن الحكيم هو الذي يطمئن أمه أن زواجه لم ينتقص من حبها ومكانتها، وفي الوقت نفسه يحفظ لزوجته خصوصيتها وكرامتها ومسكنها المستقل ولا ينقل الخلافات بين الطرفين، عملاً بالقاعدة النبوية الجامعة: «فأعطِ كل ذي حقٍ حقه». كما أن إكرام الزوجة لأم زوجها بابٌ من أبواب الإحسان والمروءة التي تزيد المحبة والبركة في البيت.',
        bodyEn:
          'Shariah creates no contradiction between honoring a mother and cherishing a wife; each holds a distinct, sacred station. A wise son reassures his mother that marriage never diminishes her place in his heart, while safeguarding his wife’s dignity, privacy, and independent home—never carrying friction between them, fulfilling the Prophetic principle: “Give everyone with a right their due.”',
      },
    ],
    practicalTakeawaysAr: [
      'العتاب أو الاعتذار للأم يكون بلينٍ وتواضع واختيار الكلمات الطيبة التي لا تجرح قلبها.',
      'تجنّب المقارنة بين الأم والزوجة؛ فالأم باب الجنة والزوجة سكن ومودة، ولا تنافس بينهما.',
      'عدم نقل الكلام السلبي بين الأم والزوجة، والحرص على ذكر المحاسن بينهما لإطفاء الفتنة.',
    ],
    practicalTakeawaysEn: [
      'Whenever you must decline a request, do so with gentle words, warmth, and visible respect.',
      'Never pit mother and spouse against one another; each occupies an irreplaceable, sacred role.',
      'Protect family harmony by sharing kind words between them and never carrying hurtful remarks.',
    ],
    sourceNoteAr: 'المراجع: فتاوى دار الإفتاء المصرية، الآداب الشرعية لابن مفلح، المجموع للنووي.',
    sourceNoteEn: 'Sources: Dar al-Ifta al-Misriyyah Fatwas, Ibn Muflih’s al-Adab al-Shar‘iyyah, al-Nawawi’s al-Majmu‘.',
    keywords: ['ضوابط الطاعة', 'الأم والزوجة', 'الطاعة في المعروف', 'أعط كل ذي حق حقه', 'فقه الأسرة'],
  },
  {
    id: 'm-fiqh-02',
    pillarId: 'fiqh-birr',
    order: 2,
    titleAr: 'نفقة الأم وحضانة الأم وأحكام الرضاع في الفقه الإسلامي',
    titleEn: 'Financial Maintenance, Maternal Custody & Nursing Rulings in Islamic Fiqh',
    subtitleAr: 'الحقوق المالية والقضائية التي كفلتها الشريعة للأم صوناً لكرامتها وأمومتها',
    subtitleEn: 'Financial and legal rights enshrined by Shariah to safeguard motherhood',
    readMinutes: 6,
    quranEvidence: [
      {
        verseAr: '﴿يَسْأَلُونَكَ مَاذَا يُنفِقُونَ ۖ قُلْ مَا أَنفَقْتُم مِّنْ خَيْرٍ فَلِلْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾',
        surahAr: 'البقرة: ٢١٥',
        surahNumber: 2,
        ayahNumber: 215,
        meaningEn:
          'They ask you what they should spend. Say: Whatever you spend of good is for parents and relatives.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'أَنَّ امْرَأَةً قَالَتْ: يَا رَسُولَ اللَّهِ، إِنَّ ابْنِي هَذَا كَانَ بَطْنِي لَهُ وِعَاءً، وَثَدْيِي لَهُ سِقَاءً، وَحِجْرِي لَهُ حِوَاءً، وَإِنَّ أَبَاهُ طَلَّقَنِي وَأَرَادَ أَنْ يَنْتَزِعَهُ مِنِّي، فَقَالَ لَهَا رَسُولُ اللَّهِ ﷺ: «أَنْتِ أَحَقُّ بِهِ مَا لَمْ تَنْكِحِي»',
        sourceAr: 'سنن أبي داود (٢٢٧٦) ومسند أحمد',
        gradeAr: 'حسن صحيح (حسّنه الألباني وصححه الحاكم)',
        translationEn:
          'A woman said: “O Messenger of Allah, my womb was a vessel for this son of mine, my breast his drink, and my lap his shelter, and his father divorced me and wants to take him from me.” The Messenger of Allah ﷺ said to her: “You have the greater right to his custody as long as you do not remarry.”',
      },
    ],
    sections: [
      {
        headingAr: '١. وجوب نفقة الأم المحتاجة وأولويتها',
        headingEn: '1. Obligatory Maintenance of an الأم in Need',
        bodyAr:
          'أجمع الفقهاء على وجوب نفقة الأم الفقيرة على أولادها الموسرين (ذكوراً وإناثاً كلٌ بحسب استطاعته ويساره)، وتشمل النفقة المسكن اللائق، والطعام، والكسوة، والعلاج والدواء، بل وأجرة الخادم إن كانت مريضة أو مسنّة تحتاج لمن يعينها. ولا يجوز للأبناء أن يُحوجوا أمهم إلى السؤال أو يتقاسموا نفقتها بمنٍّ أو تضجر، بل هي شرف وفضل وسبب للبركة.',
        bodyEn:
          'Jurists unanimously agree that financially capable children must provide for a mother in need—covering dignified housing, food, clothing, healthcare, and caregiving assistance when elderly or ill. Supporting her must be offered generously and gladly, never reluctantly or as a burden.',
      },
      {
        headingAr: '٢. أولوية الأم في الحضانة ومصلحة المحضون',
        headingEn: '2. Maternal Precedence in Custody & Child Welfare',
        bodyAr:
          'قدّم الفقه الإسلامي الأم على الأب في حضانة الطفل الصغير استناداً إلى حديث أبي داود؛ لأنها أرفق به وأقدر على رعايته وحنانه في سنواته الأولى. وقد قرّر فقهاء المالكية والأزهر الشريف أن مدار أحكام الحضانة دائماً على مصلحة الطفل النفسية والتربوية، مع حفظ حق الأب في الرؤية والصلة والإنفاق دون إضرار بأي طرف.',
        bodyEn:
          'Islamic jurisprudence gives the mother precedence in early child custody based on the Hadith in Abu Dawud, recognizing her unmatched tenderness and suitability in formative years. Classical Maliki and Al-Azhar jurists emphasize that custody rulings always center on the child’s emotional and moral welfare while preserving the father’s right to visitation and duty of financial support.',
      },
      {
        headingAr: '٣. أحكام الرضاع المحرِّم في الفقه المعتبر',
        headingEn: '3. Rulings on Milk-Kinship (Rada‘ah)',
        bodyAr:
          'جعل الإسلام للمرضعة حرمةَ الأمومة بنص القرآن الكريم ﴿وَأُمَّهَاتُكُمُ اللَّاتِي أَرْضَعْنَكُمْ﴾، وتثبت حرمة الرضاع عند الشافعية والحنابلة والفتوى المختارة في دار الإفتاء المصرية بخمس رضعات مشبعات متفرقات في الحولين الأولين من عمر الطفل؛ لما رواه مسلم عن عائشة رضي الله عنها، فيترتب عليها احترام المرضعة وبرّها وحفظ حقوق أمومتها من الرضاع.',
        bodyEn:
          'The Quran elevates the wet-nurse to the sacred rank of “your mothers who nursed you.” According to the Shafi‘i, Hanbali, and prevailing Dar al-Ifta ruling (based on Sahih Muslim), milk-kinship is established by five distinct, filling feedings within the child’s first two years, entailing lifelong respect and honor toward the nursing mother.',
      },
    ],
    practicalTakeawaysAr: [
      'إعطاء الأم مصروفاً شهرياً ثابتاً بإكرام ولطف قبل أن تحتاج لطلبه من أزكى صور البر.',
      'نفقة علاج الأم ورعايتها الصحية مقدّمة على الكماليات والادخار.',
      'توثيق حالات الرضاع في الأسرة صيانةً للأنساب وحفظاً لحق الأم من الرضاع.',
    ],
    practicalTakeawaysEn: [
      'Offer your mother a regular monthly allowance gracefully before she ever has to ask.',
      'Prioritize her medical care and comfort above personal luxuries.',
      'Document any instances of nursing across families clearly to preserve milk-kinship rights.',
    ],
    sourceNoteAr: 'المراجع: فقه السنة للسيد سابق، المغني لابن قدامة، فتاوى دار الإفتاء المصرية.',
    sourceNoteEn: 'Sources: Sayyid Sabiq’s Fiqh al-Sunnah, Ibn Qudamah’s al-Mughni, Dar al-Ifta al-Misriyyah.',
    keywords: ['نفقة الأم', 'حضانة الأم', 'أنت أحق به', 'أحكام الرضاع', 'علاج الأم'],
  },
  {
    id: 'm-fiqh-03',
    pillarId: 'fiqh-birr',
    order: 3,
    titleAr: 'برّ الأم بعد وفاتها — أبواب الوفاء التي لا تنقطع بالموت',
    titleEn: 'Honoring Your Mother After Her Passing — Doors of Devotion That Never Close',
    subtitleAr: 'الصدقة الجارية، الدعاء والاستغفار، صلة أهل ودّها، قضاء الديون والنذور، والحج والعمرة عنها',
    subtitleEn: 'Ongoing charity, supplication, honoring her loved ones, fulfilling vows, and Hajj on her behalf',
    readMinutes: 6,
    quranEvidence: [
      {
        verseAr: '﴿وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾',
        surahAr: 'الإسراء: ٢٤',
        surahNumber: 17,
        ayahNumber: 24,
        meaningEn: 'And say: My Lord, have mercy upon them as they brought me up when I was small.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'جَاءَ رَجُلٌ مِنْ بَنِي سَلِمَةَ فَقَالَ: يَا رَسُولَ اللَّهِ، هَلْ بَقِيَ مِنْ بِرِّ أَبَوَيَّ شَيْءٌ أَبَرُّهُمَا بِهِ بَعْدَ مَوْتِهِمَا؟ قَالَ: «نَعَمْ، الصَّلَاةُ عَلَيْهِمَا، وَالِاسْتِغْفَارُ لَهُمَا، وَإِنْفَاذُ عَهْدِهِمَا مِنْ بَعْدِهِمَا، وَصِلَةُ الرَّحِمِ الَّتِي لَا تُوصَلُ إِلَّا بِهِمَا، وَإِكْرَامُ صَدِيقِهِمَا»',
        sourceAr: 'سنن أبي داود (٥١٤٢) وسنن ابن ماجه (٣٦٦٤) والأدب المفرد',
        gradeAr: 'حسن (حسّنه ابن حبان وصححه الحاكم)',
        translationEn:
          'A man asked: “O Messenger of Allah, is there any kindness left that I can show my parents after their death?” He replied: “Yes: praying for them, seeking forgiveness for them, fulfilling their pledges after them, maintaining the ties of kinship connected only through them, and honoring their friends.”',
      },
      {
        textAr:
          'أَنَّ سَعْدَ بْنَ عُبَادَةَ رضي الله عنه تُوُفِّيَتْ أُمُّهُ وَهُوَ غَائِبٌ عَنْهَا، فَقَالَ: يَا رَسُولَ اللَّهِ، إِنَّ أُمِّي تُوُفِّيَتْ وَأَنَا غَائِبٌ عَنْهَا، أَيَنْفَعُهَا شَيْءٌ إِنْ تَصَدَّقْتُ بِهِ عَنْهَا؟ قَالَ: «نَعَمْ»، قَالَ: فَإِنِّي أُشْهِدُكَ أَنَّ حَائِطِيَ المِخْرَافَ صَدَقَةٌ عَلَيْهَا',
        sourceAr: 'صحيح البخاري (٢٧٥٦)',
        gradeAr: 'صحيح',
        translationEn:
          'When Sa‘d ibn ‘Ubadah’s mother passed away while he was absent, he asked: “O Messenger of Allah, will it benefit her if I give charity on her behalf?” He replied: “Yes.” Sa‘d said: “I call you to witness that my fertile orchard is charity on her behalf.”',
      },
    ],
    sections: [
      {
        headingAr: '١. الدعاء والاستغفار: أثمن هدية تصل إلى قبر الأم',
        headingEn: '1. Supplication & Seeking Forgiveness: The Greatest Gift Reaching Her',
        bodyAr:
          'أخبر النبي ﷺ في صحيح مسلم (١٦٣١): «إذا مات الإنسان انقطع عمله إلا من ثلاث: صدقة جارية، أو علم يُنتفع به، أو ولد صالح يدعو له». فكلما استغفر الابن أو الابنة لأمهما رُفعت درجاتها في الجنة، كما جاء في مسند أحمد أن الرجل تُرفع درجته في الجنة فيقول: أنى لي هذا؟ فيقال: «باستغفار ولدك لك».',
        bodyEn:
          'The Prophet ﷺ taught in Sahih Muslim (1631) that a righteous child who prays for their parent is one of the three ongoing deeds that never cease after death. Every sincere prayer for forgiveness elevates a deceased mother’s rank in Paradise.',
      },
      {
        headingAr: '٢. الصدقة الجارية وسقي الماء وإطعام الطعام',
        headingEn: '2. Ongoing Charity, Providing Water & Feeding the Poor',
        bodyAr:
          'أجمع علماء أهل السنة على وصول ثواب الصدقة للمتوفى وانتفاعه بها؛ ولما سأل سعد بن عبادة النبي ﷺ: «أي الصدقة أفضل؟» قال: «الماء» (سنن النسائي ٣٦٦٦، حسن)، فحفر بئراً وقال: «هذه لأم سعد». ويدخل في ذلك المساهمة في علاج مريض، أو كفالة يتيم، أو توصيل مياه نظيفة، أو طباعة مصحف ووقف علم نافع باسمها.',
        bodyEn:
          'Sunni scholars unanimously agree that charity given on behalf of a deceased mother reaches and benefits her. When Sa‘d asked which charity is best for his late mother, the Prophet ﷺ replied “Water,” so Sa‘d dug a well in her name. Supporting clean water, medical treatment, orphans, or beneficial knowledge in her memory continues her reward.',
      },
      {
        headingAr: '٣. قضاء الديون والنذور وصلة الخالات وصديقات الأم',
        headingEn: '3. Settling Debts, Fulfilling Vows & Honoring Her Loved Ones',
        bodyAr:
          'من أوجب البر بعد الوفاة المبادرة إلى سداد ديون الأم إن وُجدت، وقضاء ما عليها من نذرٍ أو حجٍّ واجب لم تتمكن منه؛ لقوله ﷺ للمرأة الجهنية: «حُجي عنها، أرأيتِ لو كان على أمك دين أكنتِ قاضيته؟ اقضوا الله فالله أحق بالوفاء» (صحيح البخاري ١٨٥٢). ومن ألطف البرّ صلة الخالات — «الخالة بمنزلة الأم» (الترمذي، صحيح) — وتفقد صديقات أمك وإدخال السرور عليهن.',
        bodyEn:
          'Promptly settling any outstanding debts, fulfilling vows, or performing Hajj on her behalf (Bukhari 1852) completes filial duty. Equally moving is honoring maternal aunts—“The maternal aunt holds the station of the mother” (Tirmidhi, authentic)—and checking gently on your mother’s dear friends.',
      },
    ],
    practicalTakeawaysAr: [
      'جعل صدقة جارية دائمة — ولو يسيرة شهرية — بنية أجرها للأم المتوفاة.',
      'صلة خالاتك وصديقات أمك في الأعياد والمناسبات وفاءً لعهدها.',
      'الاستقامة والصلاح في ذاتك أعظم برّ؛ فأنت من كسب أمك وتربيتها ولكل عمل صالح تعمله نصيب من أجرها.',
    ],
    practicalTakeawaysEn: [
      'Establish a recurring monthly charity or ongoing Sadaqah Jariyah dedicated to your late mother.',
      'Reach out to your maternal aunts and her lifelong friends on holidays and special occasions.',
      'Living a righteous life itself brings her ongoing reward, for you are the fruit of her nurturing.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري، صحيح مسلم، سنن أبي داود، سنن النسائي، شرح رياض الصالحين.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, Sunan al-Nasa’i.',
    keywords: ['بر الأم بعد وفاتها', 'صدقة جارية للأم', 'سعد بن عبادة', 'الحج عن الأم', 'الخالة بمنزلة الأم'],
  },
  {
    id: 'm-fiqh-04',
    pillarId: 'fiqh-birr',
    order: 4,
    titleAr: 'التحذير من عقوق الأمهات وكيفية التوبة النصوح وجبر الخاطر',
    titleEn: 'Warning Against Disobedience & The Path of Sincere Repentance',
    subtitleAr: 'من رحمة الإسلام أنه حذّر من العقوق كأكبر الكبائر وفتح باب التوبة والاسترضاء واسعاً',
    subtitleEn: 'Islam’s stern warning against filial ingratitude paired with an open door to repentance',
    readMinutes: 5,
    quranEvidence: [
      {
        verseAr: '﴿رَّبُّكُمْ أَعْلَمُ بِمَا فِي نُفُوسِكُمْ ۚ إِن تَكُونُوا صَالِحِينَ فَإِنَّهُ كَانَ لِلْأَوَّابِينَ غَفُورًا﴾',
        surahAr: 'الإسراء: ٢٥',
        surahNumber: 17,
        ayahNumber: 25,
        meaningEn:
          'Your Lord is most knowing of what is within yourselves. If you should be righteous, then indeed He is ever, to the oft-returning [in repentance], Forgiving.',
      },
    ],
    hadithEvidence: [
      {
        textAr: '«إِنَّ اللَّهَ حَرَّمَ عَلَيْكُمْ عُقُوقَ الأُمَّهَاتِ»',
        sourceAr: 'صحيح البخاري (٢٤٠٨) وصحيح مسلم (٥٩٣)',
        gradeAr: 'متفق عليه (صحيح)',
        translationEn: 'Indeed, Allah has forbidden for you undutifulness to mothers.',
      },
    ],
    sections: [
      {
        headingAr: '١. آية الرجاء فور آية برّ الوالدين',
        headingEn: '1. The Verse of Hope Immediately Following Filial Duty',
        bodyAr:
          'من بديع رحمة القرآن أنه بعد أن شدّد في برّ الوالدين في سورة الإسراء (٢٣-٢٤)، أردفها مباشرة بآية تبشّر المقصّر التائب: ﴿رَّبُّكُمْ أَعْلَمُ بِمَا فِي نُفُوسِكُمْ ۚ إِن تَكُونُوا صَالِحِينَ فَإِنَّهُ كَانَ لِلْأَوَّابِينَ غَفُورًا﴾. قال سعيد بن المسيّب: «نزلت في الرجل تكون منه البادرة إلى والديه وفي قلبه محبة لهما ويريد الرجوع فيتوب، فإن الله يغفر للأوابين».',
        bodyEn:
          'In profound Quranic mercy, immediately after the strict verses on honoring parents in Surah al-Isra (23–24), Allah reassures the remorseful heart: “If you are righteous, He is ever Forgiving to those who turn back.” Sa‘id ibn al-Musayyab explained that this was revealed for the person who slips with a hasty word toward a parent, feels sincere remorse, and hastens to make amends.',
      },
      {
        headingAr: '٢. كيف يتوب من قصّر في حق أمه؟',
        headingEn: '2. Practical Steps to Repent & Make Amends',
        bodyAr:
          'إن كانت الأم على قيد الحياة، فالمبادرة الفورية بتقبيل يدها ورأسها والاعتذار الصريح الصادق لها واسترضائها كفيلٌ — بعفو قلب الأم الرحيم — بمحو أثر الجفاء وفتح صفحة جديدة من البر. وإن كانت قد توفيت، فلا ييأس المسلم أبداً؛ فقد جاء في الأثر عن السلف أن العبد قد يموت أبواه وهو مقصّر في حقهما فلا يزال يدعو لهما ويستغفر لهما ويتصدق عنهما ويصل رحمهما حتى يُكتب عند الله من البارين.',
        bodyEn:
          'If your mother is alive, hasten to kiss her hand and forehead, apologize sincerely without excuses, and ask her forgiveness—a mother’s merciful heart heals swiftly. If she has passed away, never despair: classical scholars affirm that a child who fell short can keep praying for her, giving charity in her name, and honoring her loved ones until Allah records them among the dutiful.',
      },
    ],
    practicalTakeawaysAr: [
      'لا تؤجّل الاعتذار لأمك لغدٍ؛ كلمة «سامحيني يا أمي» تذيب جبال العتاب في لحظة.',
      'استبدل بالندم السلبي عملاً إيجابياً مستمراً من الدعاء والصدقة وصلة الرحم.',
    ],
    practicalTakeawaysEn: [
      'Never delay apologizing to your mother; a humble “forgive me, Mom” melts years of hurt in an instant.',
      'Transform regret into steady positive devotion through supplication, charity, and kindness.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري، صحيح مسلم، تفسير الطبري في الإسراء ٢٥، الأدب المفرد.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari, Sahih Muslim, Tafsir al-Tabari on al-Isra 25, al-Adab al-Mufrad.',
    keywords: ['عقوق الأمهات', 'التوبة من العقوق', 'للأوابين غفورا', 'الاسترضاء', 'جبر الخاطر'],
  },

  // ==================== PILLAR 4: MOTHERHOOD & UPBRINGING ====================
  {
    id: 'm-upbringing-01',
    pillarId: 'motherhood-upbringing',
    order: 1,
    titleAr: 'الأم أول مدرسة للعقيدة والأمان النفسي والرحمة في سنوات التأسيس',
    titleEn: 'The Mother: First School of Faith, Emotional Safety & Mercy',
    subtitleAr: 'كيف تبني الأم المسلمة شخصية متزنة واثقة بالله وبالنفس في السنوات الأولى من العمر',
    subtitleEn: 'How a nurturing mother builds spiritual certainty and emotional resilience in early childhood',
    readMinutes: 6,
    quranEvidence: [
      {
        verseAr: '﴿وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا﴾',
        surahAr: 'الفرقان: ٧٤',
        surahNumber: 25,
        ayahNumber: 74,
        meaningEn:
          'And those who say: Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us an example for the righteous.',
      },
    ],
    hadithEvidence: [
      {
        textAr: '«وَالْمَرْأَةُ رَاعِيَةٌ فِي بَيْتِ زَوْجِهَا وَمَسْئُولَةٌ عَنْ رَعِيَّتِهَا»',
        sourceAr: 'صحيح البخاري (٨٩٣) وصحيح مسلم (١٨٢٩)',
        gradeAr: 'متفق عليه (صحيح)',
        translationEn:
          'And a woman is a shepherd (guardian) in her husband’s home and is responsible for those under her care.',
      },
    ],
    sections: [
      {
        headingAr: '١. الأمان العاطفي يسبق التوجيه المعرفي',
        headingEn: '1. Emotional Safety Precedes Moral Instruction',
        bodyAr:
          'يجمع المربون المسلمون وعلماء النفس التربوي على أن السنوات السبع الأولى في حياة الطفل يتشكل فيها إحساسه بالأمان والرحمة عبر حضن أمه ونبرة صوتها واحتوائها. فالطفل الذي يرى في أمه صدقاً ورحمةً واتزاناً ينشأ على صورة جميلة عن الحياة وعن رحمة الله تعالى؛ لأن أول معاني الرحمة التي يختبرها الإنسان في الدنيا هي رحمة أمه.',
        bodyEn:
          'Islamic educators and developmental psychologists alike affirm that during a child’s first seven years, core emotional safety is forged through a mother’s embrace, calm voice, and steady warmth. A child raised with truthful, affectionate care naturally internalizes a radiant sense of Allah’s mercy, because maternal compassion is humanity’s earliest window into mercy.',
      },
      {
        headingAr: '٢. القدوة الصامتة أقوى من المواعظ الطويلة',
        headingEn: '2. Quiet Living Example Outweighs Long Lectures',
        bodyAr:
          'يتعلم الطفل الصدق والخشوع واحترام الآخرين من مشهد أمه وهي تصلي بسكينة، ومن لطفها مع الجيران، ومن اعتذارها إذا أخطأت، ومن صدقها في وعودها البسيطة؛ وقد حذّر النبي ﷺ الأم من الكذب على طفلها ولو بحبة تمر لإسكاته، فقال لأم عبد الله بن عامر: «أما إنك لو لم تُعطه شيئاً كُتبت عليك كذبة» (سنن أبي داود ٤٩٩١، حسن).',
        bodyEn:
          'Children absorb honesty, reverence, and empathy by watching their mother pray serenely, speak gently to neighbors, apologize when mistaken, and keep small promises. The Prophet ﷺ even reminded a mother never to promise her child a date without giving it, teaching that integrity begins in the cradle (Abu Dawud 4991, sound).',
      },
    ],
    practicalTakeawaysAr: [
      'غرس محبة الله والقرآن بالقصص الهادئة والرحمة لا بالتخويف والعقاب القاسي.',
      'الجمع بين الاحتواء العاطفي الدافئ والحدود التربوية الواضحة والهادئة.',
      'الصدق الكامل في الوعود الصغيرة مع الطفل لبناء الثقة منذ الصغر.',
    ],
    practicalTakeawaysEn: [
      'Instill love of Allah and the Quran through gentle stories and warmth rather than fear.',
      'Pair warm emotional presence with calm, consistent household boundaries.',
      'Honor even small promises to children to cultivate lifelong trust and honesty.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري ومسلم، تربية الأولاد في الإسلام، تحفة المودود لابن القيم.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari & Muslim, Ibn al-Qayyim’s Tuhfat al-Mawdud.',
    keywords: ['تربية الأجيال', 'الأمان النفسي', 'القدوة', 'السنوات الأولى', 'راعية في بيت زوجها'],
  },
  {
    id: 'm-upbringing-02',
    pillarId: 'motherhood-upbringing',
    order: 2,
    titleAr: 'أمهات صنعن أئمة الأمة: أم الشافعي، أم أحمد، أم البخاري، وأم سفيان الثوري',
    titleEn: 'Mothers Who Raised Imams of the Ummah: Mothers of al-Shafi‘i, Ahmad, al-Bukhari & al-Thawri',
    subtitleAr: 'صفحات مضيئة من التاريخ الإسلامي لنساء أرامل وصابرات أهدين للأمة أعظم علمائها',
    subtitleEn: 'Luminous historical biographies of resilient mothers who gifted the world its greatest scholars',
    readMinutes: 7,
    quranEvidence: [
      {
        verseAr: '﴿وَاللَّهُ يُؤْتِي مُلْكَهُ مَن يَشَاءُ ۚ وَاللَّهُ وَاسِعٌ عَلِيمٌ﴾',
        surahAr: 'البقرة: ٢٤٧',
        surahNumber: 2,
        ayahNumber: 247,
        meaningEn: 'And Allah gives His sovereignty to whom He wills, and Allah is All-Encompassing, All-Knowing.',
      },
    ],
    hadithEvidence: [
      {
        textAr: '«إِنَّمَا النِّسَاءُ شَقَائِقُ الرِّجَالِ»',
        sourceAr: 'سنن أبي داود (٢٣٦) وسنن الترمذي (١١٣)',
        gradeAr: 'صحيح',
        translationEn: 'Indeed, women are the twin halves of men.',
      },
    ],
    sections: [
      {
        headingAr: '١. أم الإمام الشافعي وأم الإمام أحمد بن حنبل: بصيرةٌ تتحدى اليتم والفقر',
        headingEn: '1. Mothers of Imam al-Shafi‘i & Imam Ahmad: Vision Overcoming Orphanhood',
        bodyAr:
          'مات والد الإمام الشافعي وهو رضيع في غزة، فحملته أمه الفطينة وهو ابن عامين إلى مكة المكرمة ليتربى في مهبط الوحي وبين فصحاء قريش، وأنشأته على حفظ القرآن والعفاف حتى أفتى وهو ابن خمس عشرة سنة. وكذلك ربّت أم الإمام أحمد بن حنبل ابنها يتيماً في بغداد، فكانت تحفظه القرآن قبل الفجر، وتُلبسه وتأخذه بنفسها إلى المسجد في الظلمة وتنتظره حتى يصبح، ولم تسمح له بالرحلة في طلب الحديث حتى بلغ السادس عشرة وصار قوياً راسخاً.',
        bodyEn:
          'Imam al-Shafi‘i was orphaned as an infant in Gaza; his visionary mother moved him at age two to Makkah so he would grow up near the Sacred Mosque amid pure Arabic eloquence. Likewise, Imam Ahmad ibn Hanbal’s widowed mother in Baghdad woke him before dawn, walked him safely through the dark to the mosque for Quran circles, and patiently nurtured him until he became the Imam of Ahl al-Sunnah.',
      },
      {
        headingAr: '٢. أم الإمام البخاري وأم سفيان الثوري: الدعاء المستجاب والبذل للعلم',
        headingEn: '2. Mothers of Imam al-Bukhari & Sufyan al-Thawri: Answered Prayers & Generous Support',
        bodyAr:
          'فقد الإمام محمد بن إسماعيل البخاري بصره في صغره، فأكثرت أمه الصالحة من الدعاء والبكاء بين يدي الله حتى رأت الخليل إبراهيم عليه السلام في المنام يبشرها: «يا هذه، قد ردّ الله على ابنك بصره لكثرة بكائك ودعائك»، فأصبح وقد ردّ الله عليه بصره، ثم صحبته في رحلته العلمية إلى الحجاز. أما أم الإمام سفيان الثوري فقالت لابنها كلمتها الخالدة: «يا بني اطلب العلم وأنا أكفيك بمغزلي! ثم إذا كتبت عشرة أحرف فانظر هل ترى في نفسك زيادةً في خشيتك وحلمك ووقارك؟ فإن لم ترَ ذلك فاعلم أنه لا يضرك ولا ينفعك».',
        bodyEn:
          'When young Imam al-Bukhari lost his eyesight, his pious mother wept in persistent prayer until Allah restored his sight, and she later accompanied him to the Hijaz in pursuit of Hadith. Meanwhile, Imam Sufyan al-Thawri’s mother told him: “My son, seek knowledge and I will support you with my spinning wheel—and whenever you write ten lines, check whether they increased your reverence, forbearance, and dignity.”',
      },
    ],
    practicalTakeawaysAr: [
      'دعاء الأم الصادق لأبنائها بابٌ من أبواب الكرامة والفتح والتوفيق.',
      'العلم النافع يُقاس بأثره في الأخلاق والخشية والرحمة كما علّمت أم سفيان الثوري.',
      'اليتم أو ضيق الحال لا يمنع الأم الواعية من صناعة أجيال عظيمة نافعة لأمتها.',
    ],
    practicalTakeawaysEn: [
      'A mother’s persistent, heartfelt prayer opens doors of blessing for her children.',
      'True knowledge is measured by growth in humility, mercy, and character.',
      'Hardship or widowhood never limits a purposeful mother from raising extraordinary leaders.',
    ],
    sourceNoteAr: 'المراجع: سير أعلام النبلاء للذهبي، مناقب الإمام أحمد لابن الجوزي، هدي الساري لابن حجر.',
    sourceNoteEn: 'Sources: Al-Dhahabi’s Siyar A‘lam al-Nubala’, Ibn al-Jawzi’s Manaqib al-Imam Ahmad, Ibn Hajar’s Hady al-Sari.',
    keywords: ['أم الشافعي', 'أم أحمد بن حنبل', 'أم البخاري', 'أم سفيان الثوري', 'صناعة العلماء'],
  },
  {
    id: 'm-upbringing-03',
    pillarId: 'motherhood-upbringing',
    order: 3,
    titleAr: 'الرحمة بالأم المعاصرة: حقها في التقدير والراحة والدعم الأسري',
    titleEn: 'Compassion for the Modern Mother: Rights to Appreciation, Rest & Shared Support',
    subtitleAr: 'خطاب وسطي رحيم يرفع عن الأم جلد الذات ويؤكد الشراكة النبوية في خدمة البيت',
    subtitleEn: 'A compassionate voice lifting guilt from modern mothers and reviving Prophetic partnership at home',
    readMinutes: 5,
    quranEvidence: [
      {
        verseAr: '﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾',
        surahAr: 'البقرة: ٢٨٦',
        surahNumber: 2,
        ayahNumber: 286,
        meaningEn: 'Allah does not burden any soul beyond its capacity.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'سُئِلَتْ عَائِشَةُ رضي الله عنها: مَا كَانَ النَّبِيُّ ﷺ يَصْنَعُ فِي بَيْتِهِ؟ قَالَتْ: «كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ — تَعْنِي خِدْمَةَ أَهْلِهِ — فَإِذَا حَضَرَتِ الصَّلَاةُ خَرَجَ إِلَى الصَّلَاةِ»',
        sourceAr: 'صحيح البخاري (٦٧٦)',
        gradeAr: 'صحيح',
        translationEn:
          'Aishah (RA) was asked: “What did the Prophet ﷺ do at home?” She replied: “He used to serve and assist his family, and when the time for prayer came, he went out to pray.”',
      },
    ],
    sections: [
      {
        headingAr: '١. الأم إنسانة لها طاقة ومشاعر وحق في الراحة',
        headingEn: '1. A Mother Is Human With Needs for Rest & Emotional Care',
        bodyAr:
          'من أخطاء الثقافة الاجتماعية الخاطئة تصوير الأم كأنها آلةٌ لا تتعب ولا تمرض ولا تحتاج لمن يسأل عنها ويحتويها! بينما يقرر القرآن قاعدة الرحمة الكبرى ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾، وقد كان النبي ﷺ يشارك أهله في خدمة البيت، ويخفّف عن ابنته فاطمة الزهراء رضي الله عنها حين جاءته تشكو أثر الرحى والتعب، فطيّب خاطرها وعلّمها تسبيح فاطمة (سبحان الله ٣٣، الحمد لله ٣٣، الله أكبر ٣٤) عند النوم ليكون لها عوناً وبركةً في القوة والسكينة (متفق عليه).',
        bodyEn:
          'Cultural pressure often treats mothers as tireless machines who never need rest or emotional care. Yet the Quran affirms “Allah burdens no soul beyond its capacity.” The Prophet ﷺ actively helped with household chores (Bukhari 676) and comforted his daughter Fatimah (RA) with tender care and the blessed bedtime Tasbih when she was exhausted from housework.',
      },
      {
        headingAr: '٢. مشاركة الزوج والأبناء في أعباء البيت من صميم الهدي النبوي',
        headingEn: '2. Shared Household Care Is Prophetic Sunnah',
        bodyAr:
          'مساعدة الزوج والأبناء للأم في شؤون المنزل والتخفيف عنها ليست تفضلاً بل هي اقتداءٌ مباشر برسول الله ﷺ، وتنشئةٌ عملية للأبناء على الرجولة الحقة والرحمة. كما أن الثناء على طعام الأم وتعبها وتقدير سهرها بالكلمة الطيبة يُجدد طاقتها النفسية ويملأ البيت بالسكينة.',
        bodyEn:
          'Husbands and children sharing daily household tasks is direct imitation of the Messenger of Allah ﷺ and teaches children authentic empathy and responsibility. Expressing warm gratitude for a mother’s daily care restores her spirit and fills the home with peace.',
      },
    ],
    practicalTakeawaysAr: [
      'السؤال اليومي الصادق للأم: «كيف حالك اليوم؟ وما الذي يريحك؟» دون انتظار شكواها.',
      'مشاركة الأبناء في مهام البيت اليومية اقتداءً بهدي النبي ﷺ «كان في مهنة أهله».',
      'التماس العذر للأم وتقدير ضغوطها النفسية والبدنية، وإفراد وقت خاص لراحتها.',
    ],
    practicalTakeawaysEn: [
      'Ask your mother sincerely each day how she is feeling and how you can lighten her load.',
      'Share daily household tasks following the Prophetic example of serving one’s family.',
      'Offer understanding, gratitude, and dedicated time for her personal rest and well-being.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري (٦٧٦ و٣٧٠٥)، صحيح مسلم، منهج الأزهر في بناء الأسرة السعيدة.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari (676, 3705), Sahih Muslim, Al-Azhar Family Welfare Guidance.',
    keywords: ['الأم المعاصرة', 'كان في مهنة أهله', 'تسبيح فاطمة', 'دعم الأم', 'الشراكة الأسرية'],
  },

  // ==================== PILLAR 6: RIGHTEOUS STORIES ====================
  {
    id: 'm-stories-01',
    pillarId: 'righteous-stories',
    order: 1,
    titleAr: 'أويس القرني رضي الله عنه: رجلٌ منعه برّه بأمه من الصحبة فأوصى به النبي ﷺ الفاروق عمر',
    titleEn: 'Uwais al-Qarani: Devotion to His Mother Earned the Prophet’s ﷺ Praise',
    subtitleAr: 'قصة حقيقية في صحيح مسلم لخير التابعين الذي كان مستجاب الدعوة بفضل برّه بأمه',
    subtitleEn: 'An authentic Sahih Muslim account of the best of the Tabi‘un whose prayers were answered through filial devotion',
    readMinutes: 5,
    quranEvidence: [
      {
        verseAr: '﴿إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ سَيَجْعَلُ لَهُمُ الرَّحْمَٰنُ وُدًّا﴾',
        surahAr: 'مريم: ٩٦',
        surahNumber: 19,
        ayahNumber: 96,
        meaningEn:
          'Indeed, those who have believed and done righteous deeds—the Most Merciful will appoint for them affection.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'قَالَ رَسُولُ اللَّهِ ﷺ: «يَأْتِي عَلَيْكُمْ أُوَيْسُ بْنُ عَامِرٍ مَعَ أَمْدَادِ أَهْلِ اليَمَنِ... لَهُ وَالِدَةٌ هُوَ بِهَا بَرٌّ، لَوْ أَقْسَمَ عَلَى اللَّهِ لَأَبَرَّهُ، فَإِنِ اسْتَطَعْتَ أَنْ يَسْتَغْفِرَ لَكَ فَافْعَلْ»',
        sourceAr: 'صحيح مسلم (٢٥٤٢)',
        gradeAr: 'صحيح',
        translationEn:
          'The Messenger of Allah ﷺ said: “Uwais ibn ‘Amir will come to you with the reinforcements from Yemen... He has a mother to whom he is deeply dutiful. Were he to swear by Allah for something, Allah would fulfill it for him. If you can ask him to seek forgiveness for you, then do so.”',
      },
    ],
    sections: [
      {
        headingAr: '١. حين يرفع برّ الأم صاحبه إلى مقام «خير التابعين»',
        headingEn: '1. When Honoring One’s Mother Elevates a Servant Above All Peers',
        bodyAr:
          'عاش أويس بن عامر القرني في اليمن في عهد النبي ﷺ وكان قلبه يشتاق إلى رؤية رسول الله ﷺ والهجرة إلى المدينة، غير أن له أماً مسنّةً محتاجةً إلى خدمته لا تجد غيره، فآثر البقاء تحت قدميها يرعاها ويبرّها. فكافأه الله بأن أنزل ذكره على لسان نبيه ﷺ قبل أن يراه، وأوصى به الخليفة عمر بن الخطاب رضي الله عنه أن يطلب منه الاستغفار! وظلّ عمر رضي الله عنه يسأل وفود اليمن عاماً بعد عام حتى لقيه واستغفر له أويس.',
        bodyEn:
          'Uwais al-Qarani lived in Yemen during the Prophet’s ﷺ lifetime, longing deeply to travel to Madinah and meet him. Yet because his elderly mother depended entirely on his care, he stayed by her side. Allah rewarded his quiet devotion by having the Prophet ﷺ praise him by name to Umar ibn al-Khattab (RA), instructing the future Caliph himself to ask Uwais to pray for his forgiveness.',
      },
    ],
    practicalTakeawaysAr: [
      'برّ الأم الخفيّ في البيت قد يبلغ بصاحبه عند الله ما لا تبلغه الأعمال الظاهرة.',
      'من أعظم أسباب استجابة الدعاء رضا الأم والقيام بحقها بإخلاص.',
    ],
    practicalTakeawaysEn: [
      'Quiet, unseen care for a mother at home can attain a rank with Allah surpassing public deeds.',
      'A mother’s sincere pleasure is one of the strongest keys to answered prayers.',
    ],
    sourceNoteAr: 'المراجع: صحيح مسلم (٢٥٤٢)، شرح النووي على صحيح مسلم، حلية الأولياء.',
    sourceNoteEn: 'Sources: Sahih Muslim (2542), Imam al-Nawawi’s Commentary.',
    keywords: ['أويس القرني', 'خير التابعين', 'عمر بن الخطاب', 'بر الأم', 'صحيح مسلم ٢٥٤٢'],
  },
  {
    id: 'm-stories-02',
    pillarId: 'righteous-stories',
    order: 2,
    titleAr: 'عبد الله بن عمر مع الرجل اليماني الذي حمل أمه على ظهره في الطواف',
    titleEn: 'Ibn Umar & The Yemeni Man Who Carried His Mother Around the Kaaba',
    subtitleAr: 'الموقف الخالد الذي كشف عِظم حق الأم الذي لا تكافئه الأعمار ولا الأتعاب',
    subtitleEn: 'The timeless scene revealing that a lifetime of service cannot equal a single pang of childbirth',
    readMinutes: 4,
    quranEvidence: [
      {
        verseAr: '﴿أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ إِلَيَّ الْمَصِيرُ﴾',
        surahAr: 'لقمان: ١٤',
        surahNumber: 31,
        ayahNumber: 14,
        meaningEn: 'Be grateful to Me and to your parents; to Me is the final return.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'شَهِدَ أَبُو بُرْدَةَ ابْنَ عُمَرَ وَرَجُلٌ يَمَانِيٌّ يَطُوفُ بِالبَيْتِ، حَمَلَ أُمَّهُ وَرَاءَ ظَهْرِهِ، يَقُولُ: إِنِّي لَهَا بَعِيرُهَا المُذَلَّلُ * إِنْ أُذْعِرَتْ رِكَابُهَا لَمْ أُذْعَرِ. ثُمَّ قَالَ: يَا ابْنَ عُمَرَ أَتُرَانِي جَزَيْتُهَا؟ قَالَ: «لَا، وَلَا بِزَفْرَةٍ وَاحِدَةٍ»',
        sourceAr: 'الأدب المفرد للبخاري (١١)',
        gradeAr: 'صحيح الإسناد (صححه الألباني)',
        translationEn:
          'Ibn Umar saw a Yemeni man circumambulating the Kaaba while carrying his mother on his back, reciting poetry about being her humble mount. The man asked: “O Ibn Umar, do you think I have repaid her?” Ibn Umar replied: “No—not even for a single labor contraction.”',
      },
    ],
    sections: [
      {
        headingAr: '١. سرّ إجابة ابن عمر رضي الله عنهما',
        headingEn: '1. The Wisdom Behind Ibn Umar’s Answer',
        bodyAr:
          'لم يُجب ابن عمر ذلك الابن البارّ بهذه الكلمة إحباطاً له — حاشاه — بل ليكشف له حقيقة الفارق الشعوري بين عطاء الأم وعطاء الابن: فالأم حين تحمل وتربي وتعاني آلام الولادة تفعل ذلك وهي ترجو حياة ابنها وعافيته وسعادته، وتضحي بعمرها ليبقى؛ أما الابن مهما بلغ برّه فلن يدرك كنه تلك التضحية الفطرية النقية، ومن ثم يبقى متواضعاً في برّها أبداً لا يرى لنفسه منّةً عليها.',
        bodyEn:
          'Ibn Umar did not intend to discourage the devoted son, but to reveal a profound emotional truth: a mother endures pain hoping eagerly for her child’s life and flourishing, giving selflessly without keeping score. No matter how much we serve our mothers, recognizing this keeps our hearts humble and free from ever feeling we have “done enough.”',
      },
    ],
    practicalTakeawaysAr: [
      'مهما بذلت لأمك فلا تَمنّن عليها، بل اشكر الله أنه أبقى لك باباً مفتوحاً للجنة.',
      'تواضع القلب أثناء خدمة الأم هو روح البرّ وقيمته الحقيقية.',
    ],
    practicalTakeawaysEn: [
      'Never count favors done for your mother; thank Allah for keeping this gate of Paradise open for you.',
      'Humble gratitude is the true soul of filial service.',
    ],
    sourceNoteAr: 'المراجع: الأدب المفرد للإمام البخاري (رقم ١١).',
    sourceNoteEn: 'Sources: Imam al-Bukhari’s al-Adab al-Mufrad (#11).',
    keywords: ['ابن عمر', 'الرجل اليماني', 'زفرة واحدة', 'الطواف', 'الأدب المفرد'],
  },
  {
    id: 'm-stories-03',
    pillarId: 'righteous-stories',
    order: 3,
    titleAr: 'رقة السلف مع أمهاتهم: زين العابدين، محمد بن المنكدر، وحيوة بن شريح',
    titleEn: 'Delicate Tenderness of the Scholars: Zayn al-Abidin, Ibn al-Munkadir & Haywah ibn Shurayh',
    subtitleAr: 'مشاهد عملية مدهشة في الأدب الرفيع وتقديم نداء الأم على مجالس العلم وقيام الليل',
    subtitleEn: 'Remarkable real-life examples of refined etiquette and answering a mother’s call above all else',
    readMinutes: 5,
    quranEvidence: [
      {
        verseAr: '﴿وَقُل لَّهُمَا قَوْلًا كَرِيمًا﴾',
        surahAr: 'الإسراء: ٢٣',
        surahNumber: 17,
        ayahNumber: 23,
        meaningEn: 'And speak to them a noble, gracious word.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'قَالَ الإِمَامُ البُخَارِيُّ فِي الأدب المفرد عَنْ ابْنِ عَبَّاسٍ رضي الله عنهما: «إِنِّي لَا أَعْلَمُ عَمَلًا أَقْرَبَ إِلَى اللَّهِ عَزَّ وَجَلَّ مِنْ بِرِّ الوَالِدَةِ»',
        sourceAr: 'الأدب المفرد للبخاري (٤)',
        gradeAr: 'صحيح الإسناد',
        translationEn:
          'Ibn Abbas (RA) said: “I do not know of any deed that brings a person closer to Allah Almighty than honoring one’s mother.”',
      },
    ],
    sections: [
      {
        headingAr: '١. علي بن الحسين زين العابدين: أدبٌ يخشى أن تسبق يده يد أمه',
        headingEn: '1. Zayn al-Abidin: Etiquette That Guarded Every Detail',
        bodyAr:
          'كان الإمام علي بن الحسين (زين العابدين) من أبرّ الناس بأمه، فقيل له يوماً: إنك من أبر الناس بأمك ولا نراك تأكل معها في صحفة واحدة؟ فقال: «إني أخاف أن تسبق يدي إلى ما قد سبقت إليه عينها فأكون قد عققتها!». يا له من رقيٍّ وحسٍّ إنساني يراعي أدق مشاعر الأم.',
        bodyEn:
          'Imam Ali ibn al-Husayn (Zayn al-Abidin) was renowned for devotion to his mother. Asked why he avoided eating from the exact same dish beside her, he answered: “I fear my hand might reach for a morsel her eye had just fallen upon, and I would be guilty of slighting her.” Such delicacy reflects the height of Islamic courtesy.',
      },
      {
        headingAr: '٢. محمد بن المنكدر وحيوة بن شريح: برّ الأم مقدّم على نافلة القيام وحلقة العلم',
        headingEn: '2. Ibn al-Munkadir & Haywah: Answering Mother Above Night Prayer & Lectures',
        bodyAr:
          'قال الإمام محمد بن المنكدر التابعي الجليل: «بات أخي عمر يصلي وبِتُّ أغمز رِجل أمي، وما أحب أن ليلتي بليلته!». وكان الإمام المحدّث حيوة بن شريح يجلس في حلقته يعلّم الناس الحديث في مصر، فتطلّ عليه أمه وتناديه: «قم يا حيوة فألقِ الشعير للدجاج!»، فيترك حلقة العلم فوراً ويقوم مبتسماً يلبي نداءها دون تردد ولا حرج.',
        bodyEn:
          'The great scholar Muhammad ibn al-Munkadir said: “My brother Umar spent the night in voluntary prayer while I spent the night massaging my mother’s aching feet—and I would not trade my night for his!” Similarly, Egyptian Hadith master Haywah ibn Shurayh would immediately pause his public teaching circle whenever his mother called him to feed the chickens, rising cheerfully without hesitation.',
      },
    ],
    practicalTakeawaysAr: [
      'إجابة نداء الأم فوراً بابتسامة ولطف قبل الانشغال بأي عمل غير واجب.',
      'مراعاة أدق التفاصيل التي تدخل السرور على قلبها كطعام تحبه أو راحة لقدميها.',
    ],
    practicalTakeawaysEn: [
      'Answer your mother’s call promptly and warmly before non-urgent tasks.',
      'Attend to subtle details that delight her—her favorite meal, comfort, and unhurried presence.',
    ],
    sourceNoteAr: 'المراجع: الأدب المفرد للبخاري، سير أعلام النبلاء، بر الوالدين لابن الجوزي.',
    sourceNoteEn: 'Sources: Al-Bukhari’s al-Adab al-Mufrad, al-Dhahabi’s Siyar, Ibn al-Jawzi’s Birr al-Walidayn.',
    keywords: ['زين العابدين', 'محمد بن المنكدر', 'حيوة بن شريح', 'ابن عباس', 'بر الوالدة'],
  },
  {
    id: 'm-stories-04',
    pillarId: 'righteous-stories',
    order: 4,
    titleAr: 'أبو هريرة رضي الله عنه وأمه — شوق الابن لهداية أمه وإجابة دعاء النبي ﷺ',
    titleEn: 'Abu Hurairah & His Mother — A Son’s Tears for Her Guidance',
    subtitleAr: 'قصة مؤثرة في صحيح مسلم تُظهر أثر الحب والدعاء الصادق للأم في تليين القلوب',
    subtitleEn: 'A moving Sahih Muslim story showing the power of a son’s loving prayer for his mother',
    readMinutes: 4,
    quranEvidence: [
      {
        verseAr: '﴿إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَن يَشَاءُ﴾',
        surahAr: 'القصص: ٥٦',
        surahNumber: 28,
        ayahNumber: 56,
        meaningEn:
          'Indeed, you do not guide whom you love, but Allah guides whom He wills.',
      },
    ],
    hadithEvidence: [
      {
        textAr:
          'قَالَ أَبُو هُرَيْرَةَ رضي الله عنه: كُنْتُ أَدْعُو أُمِّي إِلَى الإِسْلَامِ وَهِيَ مُشْرِكَةٌ... فَجِئْتُ رَسُولَ اللَّهِ ﷺ وَأَنَا أَبْكِي، قُلْتُ: يَا رَسُولَ اللَّهِ ادْعُ اللَّهَ أَنْ يَهْدِيَ أُمَّ أَبِي هُرَيْرَةَ، فَقَالَ رَسُولُ اللَّهِ ﷺ: «اللَّهُمَّ اهْدِ أُمَّ أَبِي هُرَيْرَةَ». فَخَرَجْتُ مُسْتَبْشِرًا بِدَعْوَةِ نَبِيِّ اللَّهِ ﷺ، فَلَمَّا جِئْتُ قَالَتْ: أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        sourceAr: 'صحيح مسلم (٢٤٩١)',
        gradeAr: 'صحيح',
        translationEn:
          'Abu Hurairah (RA) wept before the Prophet ﷺ asking him to pray for his mother’s guidance. The Prophet ﷺ prayed: “O Allah, guide the mother of Abu Hurairah.” When Abu Hurairah returned home rejoicing, she declared the testimony of faith.',
      },
    ],
    sections: [
      {
        headingAr: '١. «ما من مؤمن يسمع بي ولا يراني إلا أحبني»',
        headingEn: '1. Loving Perseverance & Daily Greetings of Gratitude',
        bodyAr:
          'بعد أن استجاب الله دعاء النبي ﷺ وأسلمت أم أبي هريرة، كان أبو هريرة رضي الله عنه إذا أراد أن يخرج من بيته وقف على بابها فقال: «السلام عليكِ يا أمتاه ورحمة الله وبركاته، رحمكِ الله كما ربيتني صغيراً»، فتقول له: «وعليك السلام يا بني، رحمك الله كما بررتني كبيراً». (الأدب المفرد للبخاري).',
        bodyEn:
          'After his mother embraced Islam, whenever Abu Hurairah left home he stood by her door and said: “Peace and Allah’s mercy be upon you, dear mother—may Allah have mercy on you as you raised me when I was small.” She would reply: “And peace upon you, my son—may Allah have mercy on you as you honored me in my old age.” (al-Adab al-Mufrad).',
      },
    ],
    practicalTakeawaysAr: [
      'الدعاء للأم بالهداية والطمأنينة والثبات على الطاعة لا ينبغي أن ينقطع أبداً.',
      'اتخاذ عادة جميلة عند الخروج والدخول للبيت بتحية الأم والدعاء لها مباشرة.',
    ],
    practicalTakeawaysEn: [
      'Never cease praying for your mother’s guidance, peace of heart, and steadfastness.',
      'Make greeting your mother with a warm prayer a daily ritual when leaving and returning home.',
    ],
    sourceNoteAr: 'المراجع: صحيح مسلم (٢٤٩١)، الأدب المفرد للبخاري.',
    sourceNoteEn: 'Sources: Sahih Muslim (2491), al-Bukhari’s al-Adab al-Mufrad.',
    keywords: ['أبو هريرة', 'أم أبي هريرة', 'رحمك الله كما ربيتني صغيرا', 'صحيح مسلم ٢٤٩١'],
  },
];

export const MOTHER_DUAS: MotherDuaItem[] = [
  // Living Mother Duas
  {
    id: 'm-dua-01',
    category: 'living',
    titleAr: 'الدعاء القرآني الجامع للوالدين والأم',
    titleEn: 'The Comprehensive Quranic Prayer for Parents',
    textAr:
      '﴿رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾، ﴿رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ﴾.',
    textEn:
      '“My Lord, have mercy upon them as they brought me up when I was small.” “Our Lord, forgive me and my parents and the believers the Day the account is established.”',
    referenceAr: 'القرآن الكريم — سورة الإسراء: ٢٤، وسورة إبراهيم: ٤١',
    referenceEn: 'Holy Quran — Surah al-Isra 17:24 & Surah Ibrahim 14:41',
  },
  {
    id: 'm-dua-02',
    category: 'living',
    titleAr: 'دعاء بطول العمر في طاعة وعافية لأمي الحية',
    titleEn: 'Supplication for Long Life in Health & Obedience',
    textAr:
      'اللهم احفظ لي أمي بعينك التي لا تنام، وبارك لي في عمرها وصحتها وعافيتها، وأطل بقاءها في طاعتك ورضاك، ولا تُرني فيها بأساً يبكيني، واجعل أيامها سعادةً وسكينةً وطمأنينةً لا تنقطع.',
    textEn:
      'O Allah, guard my mother with Your ever-watchful care, bless her years, health, and well-being, prolong her life in Your obedience and pleasure, protect her from any harm, and fill her days with enduring peace and joy.',
    referenceAr: 'دعاء جامع بالخير والبركة',
    referenceEn: 'Comprehensive Prayer for Well-Being & Blessing',
  },
  {
    id: 'm-dua-03',
    category: 'living',
    titleAr: 'دعاء لجبر خاطر الأم وإذهاب همّها وتعبها',
    titleEn: 'Supplication to Comfort Her Heart & Lift Every Worry',
    textAr:
      'اللهم يا جابر الخواطر اجبر قلب أمي جبراً يتعجب له أهل السماوات والأرض، وأذهب عنها كل همٍّ وحزنٍ وتعب، واجزها عنّي خير ما جزيتَ أماً عن ولدها، وارضَ عنها رضاً تحلّ به عليها جوامع رضوانك.',
    textEn:
      'O Allah, Mender of hearts, comfort my mother’s heart abundantly, remove from her every worry, grief, and fatigue, reward her on my behalf with the finest reward ever granted a mother, and bestow upon her Your complete pleasure.',
    referenceAr: 'دعاء جامع لجبر الخاطر والجزاء',
    referenceEn: 'Prayer for Comfort & Abundant Reward',
  },
  {
    id: 'm-dua-04',
    category: 'living',
    titleAr: 'دعاء بالتوفيق لبرّ الأم وإدخال السرور عليها',
    titleEn: 'Prayer for Tawfiq to Honor & Please One’s Mother',
    textAr:
      'اللهم أعنّي على برّ أمي برّاً يرضيك عني ويرضيها، واجعلني قرّة عينٍ لها في الدنيا والآخرة، وارزقني لين القول وجميل الصحبة وصدق الوفاء، ولا تجعلني سبباً لحزنها أو دمعتها أبداً.',
    textEn:
      'O Allah, help me honor my mother in a way that pleases You and delights her, make me the coolness of her eyes in this world and the Hereafter, grant me gentle words and sincere loyalty, and never let me be the cause of her sorrow.',
    referenceAr: 'دعاء جامع للتوفيق في البر',
    referenceEn: 'Prayer for Steadfast Filial Devotion',
  },
  {
    id: 'm-dua-05',
    category: 'living',
    titleAr: 'دعاء للأم برزق الجنة بغير حساب',
    titleEn: 'Supplication Asking Paradise Without Reckoning for Mother',
    textAr:
      'اللهم ارزق أمي الفردوس الأعلى من الجنة بغير حساب ولا سابقة عذاب، واجعل كل سهرٍ سهرته علينا، وكل دعوةٍ دعتها لنا، وكل دمعةٍ ذرفتها خوفاً علينا رفعةً لدرجاتها ونوراً في ميزان حسناتها.',
    textEn:
      'O Allah, grant my mother the highest level of Paradise without reckoning, and transform every sleepless night she spent for us, every prayer she whispered for us, and every tear of care into elevated ranks and light upon her scale of good deeds.',
    referenceAr: 'دعاء جامع بالجنة والدرجات العلى',
    referenceEn: 'Prayer for the Highest Ranks of Paradise',
  },

  // Healing Mother Duas
  {
    id: 'm-dua-06',
    category: 'healing',
    titleAr: 'الدعاء النبوي المأثور لشفاء الأم المريضة',
    titleEn: 'The Authentic Prophetic Prayer for Healing an Ill Mother',
    textAr:
      'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ البَاسَ، اشْفِ أُمِّي وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا. أَسْأَلُ اللَّهَ العَظِيمَ رَبَّ العَرْشِ العَظِيمِ أَنْ يَشْفِيَ أُمِّي (سبعاً).',
    textEn:
      'O Allah, Lord of mankind, remove the affliction and heal my mother, for You are the Healer; there is no healing except Your healing—a healing that leaves no illness behind. I ask Allah the Almighty, Lord of the Mighty Throne, to heal my mother (seven times).',
    referenceAr: 'صحيح البخاري (٥٧٤٣) وسنن أبي داود (٣١٠٦)',
    referenceEn: 'Sahih al-Bukhari (5743) & Sunan Abi Dawud (3106)',
  },
  {
    id: 'm-dua-07',
    category: 'healing',
    titleAr: 'دعاء برفع الألم وإلباس الأم ثوب العافية',
    titleEn: 'Supplication to Lift Pain & Clothe Mother in Wellness',
    textAr:
      'اللهم ألبس أمي ثوب الصحة والعافية عاجلاً غير آجل، وامسح بيمينك الشافية على مواضع ألمها، واجعل ما أصابها طهوراً لها ورفعةً في درجاتها، وقرّ أعيننا بشفائها التام يا أرحم الراحمين.',
    textEn:
      'O Allah, clothe my mother swiftly in the garment of health and wellness, soothe every place of pain with Your healing mercy, make what befell her a purification and elevation in rank, and comfort our eyes with her complete recovery.',
    referenceAr: 'دعاء جامع للشفاء العاجل',
    referenceEn: 'Comprehensive Prayer for Swift Recovery',
  },
  {
    id: 'm-dua-08',
    category: 'healing',
    titleAr: 'دعاء للأم المسنّة بالسكينة وحفظ الحواس',
    titleEn: 'Prayer for an Aging Mother’s Serenity & Strength',
    textAr:
      'اللهم متّع أمي بسمعها وبصرها وقوتها وعقلها ما أحييتها، ولا تردّها إلى أرذل العمر، ويسّر لها أمرها، وسخّر لها من القلوب أرحمها، واجعل كِبرها عافيةً وأنساً بك يا كريم.',
    textEn:
      'O Allah, bless my mother with the enjoyment of her hearing, sight, strength, and clarity as long as You grant her life; protect her from painful frailty, ease her affairs, surround her with the kindest hearts, and fill her elder years with Your gentle companionship.',
    referenceAr: 'مقتبس من الأدعية النبوية المأثورة في العافية',
    referenceEn: 'Inspired by Authentic Prophetic Prayers for Well-Being',
  },

  // Deceased Mother Duas
  {
    id: 'm-dua-09',
    category: 'deceased',
    titleAr: 'الدعاء النبوي الجامع للأم المتوفاة بالمغفرة والرحمة',
    titleEn: 'The Authentic Prophetic Prayer for a Deceased Mother',
    textAr:
      'اللَّهُمَّ اغْفِرْ لِأُمِّي وَارْحَمْهَا، وَعَافِهَا وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَوَسِّعْ مُدْخَلَهَا، وَاغْسِلْهَا بِالمَاءِ وَالثَّلْجِ وَالبَرَدِ، وَنَقِّهَا مِنَ الخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الأَبْيَضُ مِنَ الدَّنَسِ، وَأَبْدِلْهَا دَارًا خَيْرًا مِنْ دَارِهَا، وَأَدْخِلْهَا الجَنَّةَ وَأَعِذْهَا مِنْ عَذَابِ القَبْرِ وَعَذَابِ النَّارِ.',
    textEn:
      'O Allah, forgive my mother and have mercy upon her, grant her peace and pardon her, honor her resting place and expand her entrance, cleanse her with water, snow, and hail, purify her of sins as a white garment is cleansed of stain, grant her a home better than her earthly home, admit her to Paradise, and protect her from the trial of the grave and the Fire.',
    referenceAr: 'صحيح مسلم (٩٦٣)',
    referenceEn: 'Sahih Muslim (963)',
  },
  {
    id: 'm-dua-10',
    category: 'deceased',
    titleAr: 'دعاء بجعل قبر الأم روضة من رياض الجنة',
    titleEn: 'Prayer to Make Her Grave a Garden of Paradise',
    textAr:
      'اللهم آنِس وحشة أمي في قبرها، واجعل قبرها روضةً من رياض الجنة، وافتح لها فيه نافذةً إلى الجنة لا تُغلق، وأنزل عليها من نسائم رحمتك ونورك ورضوانك حتى تبعثها آمنةً مطمئنةً في زمرة الصالحين.',
    textEn:
      'O Allah, fill my mother’s grave with Your comforting presence, make it a luminous garden from the gardens of Paradise, open for her a window of Paradise that never closes, and shower her with Your mercy and serenity until You resurrect her safe and peaceful among the righteous.',
    referenceAr: 'دعاء مأثور للأم الراحلة',
    referenceEn: 'Heartfelt Supplication for a Departed Mother',
  },
  {
    id: 'm-dua-11',
    category: 'deceased',
    titleAr: 'دعاء باللقاء الأبدي مع الأم في الفردوس الأعلى',
    titleEn: 'Supplication for Eternal Reunion in Paradise',
    textAr:
      'اللهم ارحم أماً حنونةً غابت عن عيوننا ولم تغب عن قلوبنا ودعائنا، اللهم اجزها عن صبرها وتربيتها وإحسانها خير الجزاء، واجمعنا بها في الفردوس الأعلى من الجنة على سررٍ متقابلين بغير فراق ولا حزن ولا ألم.',
    textEn:
      'O Allah, have mercy on a tender mother absent from our eyes yet ever alive in our hearts and prayers. Reward her richly for her patience, nurturing, and love, and reunite us with her in the highest Paradise upon thrones facing one another, free forever from parting, sorrow, or pain.',
    referenceAr: 'دعاء جامع بالرحمة واللقاء في الجنة',
    referenceEn: 'Prayer for Mercy & Eternal Reunion',
  },
  {
    id: 'm-dua-12',
    category: 'deceased',
    titleAr: 'دعاء للأم المتوفاة بصلاح ذريتها كصدقة جارية لها',
    titleEn: 'Prayer That Her Offspring Remain Ongoing Charity for Her',
    textAr:
      'اللهم اجعلني وإخوتي وذريتنا صدقةً جاريةً لأمي بعد وفاتها، وبارك في كل عملٍ صالحٍ نعمله واجعل لها مثل أجره، وتقبّل كل دعوةٍ وصدقةٍ أهديناها لها، واجعلها من الضاحكين المستبشرين برحمتك يا أرحم الراحمين.',
    textEn:
      'O Allah, make me, my siblings, and our descendants an ongoing charity for our mother after her passing. Bless every good deed we perform and grant her an equal share of its reward, accept every prayer and charity dedicated to her, and place her among those rejoicing in Your mercy.',
    referenceAr: 'مستلهم من حديث الولد الصالح في صحيح مسلم (١٦٣١)',
    referenceEn: 'Inspired by the Hadith of the Righteous Child in Sahih Muslim (1631)',
  },
];

export interface MotherUiStrings {
  pageTitle: string;
  pageSubtitle: string;
  backToHub: string;
  backToPillar: string;
  searchPlaceholder: string;
  pillarsHeading: string;
  studiesUnit: string;
  duasUnit: string;
  readMinUnit: string;
  openPillar: string;
  openStudy: string;
  quranSection: string;
  hadithSection: string;
  takeawaysSection: string;
  openInMushaf: string;
  listenAloud: string;
  stopListening: string;
  copyText: string;
  copied: string;
  sendToStudio: string;
  prevStudy: string;
  nextStudy: string;
  allDuas: string;
  livingDuas: string;
  healingDuas: string;
  deceasedDuas: string;
  noResults: string;
}

const EN_UI: MotherUiStrings = {
  pageTitle: 'Status of Mothers & Filial Piety',
  pageSubtitle: 'Her status in the Quran and authentic Sunnah, jurisprudence of filial devotion, motherhood, righteous stories, and verified supplications.',
  backToHub: 'Back to Status of Mothers & Filial Piety',
  backToPillar: 'Back to Chapter',
  searchPlaceholder: 'Search studies, rulings, stories, or supplications...',
  pillarsHeading: 'Main Pillars',
  studiesUnit: 'Studies',
  duasUnit: 'Supplications',
  readMinUnit: 'min read',
  openPillar: 'Open Pillar',
  openStudy: 'Read Study',
  quranSection: 'Quranic Evidence',
  hadithSection: 'Authenticated Prophetic Sunnah',
  takeawaysSection: 'Practical Lived Guidance',
  openInMushaf: 'Open in Mushaf',
  listenAloud: 'Listen',
  stopListening: 'Stop',
  copyText: 'Copy',
  copied: 'Copied',
  sendToStudio: 'Design Card',
  prevStudy: 'Previous Study',
  nextStudy: 'Next Study',
  allDuas: 'All Duas',
  livingDuas: 'For a Living Mother',
  healingDuas: 'For Healing',
  deceasedDuas: 'For a Deceased Mother',
  noResults: 'No matching entries found.',
};

export const MOTHER_UI: Record<AppLocale, MotherUiStrings> = {
  ar: {
    pageTitle: 'مكانة الأم وبرّ الوالدين',
    pageSubtitle: 'مكانتها في القرآن والسنّة الصحيحة، فقه برّها حيّةً ومتوفّاة، فقه الأمومة وتربية الأجيال، سير السلف، والأدعية الجامعة.',
    backToHub: 'العودة إلى «مكانة الأم وبرّ الوالدين»',
    backToPillar: 'العودة إلى فهرس المحور',
    searchPlaceholder: 'ابحث في دراسات وأحكام وقصص وأدعية برّ الأم...',
    pillarsHeading: 'محاور «مكانة الأم وبرّ الوالدين»',
    studiesUnit: 'دراسات موثّقة',
    duasUnit: 'دعاءً مأثوراً وجامعاً',
    readMinUnit: 'دقائق قراءة',
    openPillar: 'دخول المحور',
    openStudy: 'قراءة الدراسة',
    quranSection: 'الشواهد القرآنية الكريمة',
    hadithSection: 'الأدلة من السنّة النبوية الصحيحة',
    takeawaysSection: 'تطبيقات عملية للبرّ والحياة',
    openInMushaf: 'فتح في المصحف',
    listenAloud: 'استماع',
    stopListening: 'إيقاف',
    copyText: 'نسخ',
    copied: 'تم النسخ',
    sendToStudio: 'بطاقة للاستوديو',
    prevStudy: 'الدراسة السابقة',
    nextStudy: 'الدراسة التالية',
    allDuas: 'جميع الأدعية',
    livingDuas: 'للأم الحيّة',
    healingDuas: 'للأم المريضة',
    deceasedDuas: 'للأم المتوفّاة',
    noResults: 'لا توجد نتائج مطابقة لبحثك.',
  },
  en: EN_UI,
  fr: {
    ...EN_UI,
    pageTitle: 'Statut de la Mère & Piété Filiale',
    pageSubtitle: 'Son rang dans le Coran et la Sunna authentique, jurisprudence de la piété filiale, maternité, récits vérifiés et invocations.',
    backToHub: 'Retour à « Statut de la Mère »',
    backToPillar: 'Retour au chapitre',
    searchPlaceholder: 'Rechercher dans les études, avis ou invocations...',
    pillarsHeading: 'Piliers principaux',
    studiesUnit: 'Études',
    duasUnit: 'Invocations',
    readMinUnit: 'min de lecture',
    openPillar: 'Ouvrir',
    openStudy: 'Lire l’étude',
    quranSection: 'Versets coraniques',
    hadithSection: 'Sunna prophétique authentique',
    takeawaysSection: 'Repères pratiques',
    openInMushaf: 'Ouvrir dans le Moushaf',
    listenAloud: 'Écouter',
    stopListening: 'Arrêter',
    copyText: 'Copier',
    copied: 'Copié',
    sendToStudio: 'Créer une carte',
    prevStudy: 'Étude précédente',
    nextStudy: 'Étude suivante',
    allDuas: 'Toutes',
    livingDuas: 'Mère vivante',
    healingDuas: 'Guérison',
    deceasedDuas: 'Mère défunte',
    noResults: 'Aucun résultat trouvé.',
  },
  es: {
    ...EN_UI,
    pageTitle: 'Estatus de la Madre y Piedad Filial',
    pageSubtitle: 'Su lugar en el Corán y la Sunna auténtica, jurisprudencia de piedad filial, maternidad, relatos verificados y súplicas.',
    backToHub: 'Volver a «Estatus de la Madre»',
    backToPillar: 'Volver al capítulo',
    searchPlaceholder: 'Buscar estudios, normas o súplicas...',
    pillarsHeading: 'Pilares principales',
    studiesUnit: 'Estudios',
    duasUnit: 'Súplicas',
    readMinUnit: 'min de lectura',
    openPillar: 'Abrir',
    openStudy: 'Leer estudio',
    quranSection: 'Evidencia Coránica',
    hadithSection: 'Sunna Profética Auténtica',
    takeawaysSection: 'Guía Práctica',
    openInMushaf: 'Abrir en el Mushaf',
    listenAloud: 'Escuchar',
    stopListening: 'Detener',
    copyText: 'Copiar',
    copied: 'Copiado',
    sendToStudio: 'Crear tarjeta',
    prevStudy: 'Estudio anterior',
    nextStudy: 'Siguiente estudio',
    allDuas: 'Todas',
    livingDuas: 'Madre viva',
    healingDuas: 'Sanación',
    deceasedDuas: 'Madre fallecida',
    noResults: 'No se encontraron resultados.',
  },
  de: {
    ...EN_UI,
    pageTitle: 'Stellung der Mutter & Kindespietät',
    pageSubtitle: 'Ihr Rang im Koran und in der authentischen Sunna, Recht der Kindespietät, Mutterschaft, Berichte und Bittgebete.',
    backToHub: 'Zurück zu „Stellung der Mutter“',
    backToPillar: 'Zurück zum Kapitel',
    searchPlaceholder: 'Studien, Regeln oder Bittgebete durchsuchen...',
    pillarsHeading: 'Hauptsäulen',
    studiesUnit: 'Studien',
    duasUnit: 'Bittgebete',
    readMinUnit: 'Min. Lesezeit',
    openPillar: 'Öffnen',
    openStudy: 'Studie lesen',
    quranSection: 'Koranische Belege',
    hadithSection: 'Authentische Sunna',
    takeawaysSection: 'Praktische Impulse',
    openInMushaf: 'Im Mushaf öffnen',
    listenAloud: 'Anhören',
    stopListening: 'Stopp',
    copyText: 'Kopieren',
    copied: 'Kopiert',
    sendToStudio: 'Karte gestalten',
    prevStudy: 'Vorherige Studie',
    nextStudy: 'Nächste Studie',
    allDuas: 'Alle',
    livingDuas: 'Lebende Mutter',
    healingDuas: 'Heilung',
    deceasedDuas: 'Verstorbene Mutter',
    noResults: 'Keine Ergebnisse gefunden.',
  },
  nl: {
    ...EN_UI,
    pageTitle: 'Positie van de Moeder & Ouderliefde',
    pageSubtitle: 'Haar positie in de Koran en authentieke Soenna, fiqh van ouderliefde, moederschap, verhalen en smeekbeden.',
    backToHub: 'Terug naar “Positie van de Moeder”',
    backToPillar: 'Terug naar hoofdstuk',
    searchPlaceholder: 'Zoek in studies, regels of smeekbeden...',
    pillarsHeading: 'Hoofdpijlers',
    studiesUnit: 'Studies',
    duasUnit: 'Smeekbeden',
    readMinUnit: 'min leestijd',
    openPillar: 'Openen',
    openStudy: 'Studie lezen',
    quranSection: 'Koranische bewijzen',
    hadithSection: 'Authentieke Profetische Soenna',
    takeawaysSection: 'Praktische richtlijnen',
    openInMushaf: 'Openen in Mushaf',
    listenAloud: 'Luisteren',
    stopListening: 'Stoppen',
    copyText: 'Kopiëren',
    copied: 'Gekopieerd',
    sendToStudio: 'Kaart ontwerpen',
    prevStudy: 'Vorige studie',
    nextStudy: 'Volgende studie',
    allDuas: 'Alle',
    livingDuas: 'Levende moeder',
    healingDuas: 'Genezing',
    deceasedDuas: 'Overleden moeder',
    noResults: 'Geen resultaten gevonden.',
  },
  tr: {
    ...EN_UI,
    pageTitle: 'Annenin Makamı ve Anne-Baba Hakkı',
    pageSubtitle: 'Kur’an ve sahih Sünnette annenin makamı, anne hakkı fıkhı, annelik, selef menkıbeleri ve dualar.',
    backToHub: '«Annenin Makamı» Bölümüne Dön',
    backToPillar: 'Bölüme Dön',
    searchPlaceholder: 'Araştırma, hüküm veya dua ara...',
    pillarsHeading: 'Ana Bölümler',
    studiesUnit: 'Araştırma',
    duasUnit: 'Dua',
    readMinUnit: 'dk okuma',
    openPillar: 'Bölümü Aç',
    openStudy: 'Oku',
    quranSection: 'Kur’an Delilleri',
    hadithSection: 'Sahih Sünnet Delilleri',
    takeawaysSection: 'Günlük Hayatta İyilik',
    openInMushaf: 'Mushaf’ta Aç',
    listenAloud: 'Dinle',
    stopListening: 'Durdur',
    copyText: 'Kopyala',
    copied: 'Kopyalandı',
    sendToStudio: 'Kart Tasarla',
    prevStudy: 'Önceki',
    nextStudy: 'Sonraki',
    allDuas: 'Tümü',
    livingDuas: 'Hayattaki Anne',
    healingDuas: 'Şifa Duaları',
    deceasedDuas: 'Vefat Eden Anne',
    noResults: 'Sonuç bulunamadı.',
  },
  id: {
    ...EN_UI,
    pageTitle: 'Kedudukan Ibu & Berbakti',
    pageSubtitle: 'Kedudukan ibu dalam Al-Qur’an dan Sunnah sahih, fikih berbakti, keibuan, kisah teladan, dan doa pilihan.',
    backToHub: 'Kembali ke “Kedudukan Ibu & Berbakti”',
    backToPillar: 'Kembali ke Bab',
    searchPlaceholder: 'Cari kajian, hukum, kisah, atau doa...',
    pillarsHeading: 'Pilar Utama',
    studiesUnit: 'Kajian',
    duasUnit: 'Doa',
    readMinUnit: 'menit baca',
    openPillar: 'Buka Bab',
    openStudy: 'Baca Kajian',
    quranSection: 'Dalil Al-Qur’an',
    hadithSection: 'Sunnah Nabi Sahih',
    takeawaysSection: 'Amalan Praktis',
    openInMushaf: 'Buka di Mushaf',
    listenAloud: 'Dengarkan',
    stopListening: 'Berhenti',
    copyText: 'Salin',
    copied: 'Tersalin',
    sendToStudio: 'Buat Kartu',
    prevStudy: 'Sebelumnya',
    nextStudy: 'Berikutnya',
    allDuas: 'Semua Doa',
    livingDuas: 'Ibu yang Hidup',
    healingDuas: 'Kesembuhan',
    deceasedDuas: 'Ibu yang Wafat',
    noResults: 'Tidak ada hasil yang cocok.',
  },
  it: {
    ...EN_UI,
    pageTitle: 'Status della Madre e Pietà Filiale',
    pageSubtitle: 'Il suo rango nel Corano e nella Sunna autentica, giurisprudenza filiale, maternità, racconti verificati e invocazioni.',
    backToHub: 'Torna a «Status della Madre»',
    backToPillar: 'Torna al capitolo',
    searchPlaceholder: 'Cerca studi, norme o invocazioni...',
    pillarsHeading: 'Pilastri principali',
    studiesUnit: 'Studi',
    duasUnit: 'Invocazioni',
    readMinUnit: 'min di lettura',
    openPillar: 'Apri',
    openStudy: 'Leggi studio',
    quranSection: 'Prove Coraniche',
    hadithSection: 'Sunna Profetica Autentica',
    takeawaysSection: 'Guida Pratica',
    openInMushaf: 'Apri nel Mushaf',
    listenAloud: 'Ascolta',
    stopListening: 'Ferma',
    copyText: 'Copia',
    copied: 'Copiato',
    sendToStudio: 'Crea scheda',
    prevStudy: 'Studio precedente',
    nextStudy: 'Studio successivo',
    allDuas: 'Tutte',
    livingDuas: 'Madre vivente',
    healingDuas: 'Guarigione',
    deceasedDuas: 'Madre defunta',
    noResults: 'Nessun risultato trovato.',
  },
};

export function getMotherPillarById(id: string): MotherPillarMeta | undefined {
  return MOTHER_PILLARS.find((p) => p.id === id);
}

export function getMotherStudiesByPillar(pillarId: MotherPillarId): MotherStudy[] {
  return MOTHER_STUDIES.filter((s) => s.pillarId === pillarId).sort((a, b) => a.order - b.order);
}

export function getMotherStudyById(id: string): MotherStudy | undefined {
  return MOTHER_STUDIES.find((s) => s.id === id);
}
