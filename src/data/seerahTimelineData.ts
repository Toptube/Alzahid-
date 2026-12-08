/**
 * Verified Chronological Prophetic Seerah Timeline Data
 * -----------------------------------------------------
 * Strictly authenticated from Al-Raheeq Al-Makhtoum, Sahih al-Bukhari,
 * Sahih Muslim, and Seerat Ibn Hisham.
 */

export type SeerahEraId = 'all' | 'makkah' | 'hijrah' | 'madinah' | 'conquest';

export interface SeerahMilestone {
  id: string;
  era: Exclude<SeerahEraId, 'all'>;
  yearLabelAr: string;
  yearLabelEn: string;
  titleAr: string;
  titleEn: string;
  locationAr: string;
  locationEn: string;
  summaryAr: string;
  summaryEn: string;
  lessonsAr: string[];
  lessonsEn: string[];
  sourceAr: string;
  sourceEn: string;
  cardQuoteAr: string;
  cardQuoteEn: string;
  keywords: string[];
}

export const SEERAH_ERAS: Array<{ id: SeerahEraId; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع المحطات (١٢)', en: 'All Milestones (12)' },
  { id: 'makkah', ar: 'العهد المكي والبعثة', en: 'Makkan Era' },
  { id: 'hijrah', ar: 'الإسراء والهجرة', en: 'Isra & Hijrah' },
  { id: 'madinah', ar: 'بناء الدولة والغزوات', en: 'Madinah & Battles' },
  { id: 'conquest', ar: 'الفتح وحجة الوداع', en: 'Conquest & Farewell' },
];

export const SEERAH_MILESTONES: SeerahMilestone[] = [
  {
    id: 'birth_elephant',
    era: 'makkah',
    yearLabelAr: 'عام الفيل (٥٧١م)',
    yearLabelEn: 'Year of the Elephant (571 CE)',
    titleAr: 'مولد النبي ﷺ ونشأته الأمينة',
    titleEn: 'Birth of Prophet Muhammad ﷺ & Trustworthy Youth',
    locationAr: 'مكة المكرمة',
    locationEn: 'Makkah',
    summaryAr:
      'وُلد سيدنا محمد ﷺ يتيماً في شعب بني هاشم يوم الاثنين من ربيع الأول عام الفيل، وكفله جده عبدالمطلب ثم عمه أبو طالب، وعُرف بين قومه قبل البعثة بـ «الصادق الأمين» وشارك في حلف الفضول لنصرة المظلوم.',
    summaryEn:
      'Born an orphan in Makkah during the Year of the Elephant, raised with noble character, known across Makkah as Al-Sadiq Al-Amin (the Truthful and Trustworthy), and joined Hilf al-Fudul to defend the oppressed.',
    lessonsAr: [
      'الصدق والأمانة أساس قبول الدعوة وبناء الثقة في المجتمع',
      'نُصرة المظلوم قيمة إنسانية وإسلامية أصيلة قبل البعثة وبعدها',
    ],
    lessonsEn: [
      'Truthfulness and trustworthiness are the foundation of lasting influence',
      'Standing up for justice and the oppressed is a core Prophetic value',
    ],
    sourceAr: 'صحيح مسلم (١١٦٢) والرحيق المختوم للمباركفوري',
    sourceEn: 'Sahih Muslim & The Sealed Nectar (Al-Raheeq Al-Makhtoum)',
    cardQuoteAr: 'عُرف النبي ﷺ قبل البعثة بالصادق الأمين، فكانت أخلاقه أعظم تمهيدٍ للرسالة.',
    cardQuoteEn: 'Known before prophethood as the Truthful and Trustworthy — noble character came first.',
    keywords: ['مولد النبي', 'عام الفيل', 'الصادق الامين', 'حلف الفضول', 'birth', 'elephant'],
  },
  {
    id: 'revelation_hira',
    era: 'makkah',
    yearLabelAr: '١٣ قبل الهجرة (٦١٠م)',
    yearLabelEn: '13 BH (610 CE)',
    titleAr: 'نزول الوحي في غار حراء «اقرأ»',
    titleEn: 'First Revelation in Cave Hira (“Read”)',
    locationAr: 'جبل النور — غار حراء',
    locationEn: 'Mount Nur — Cave Hira',
    summaryAr:
      'في سن الأربعين وبينما يتحنث النبي ﷺ في غار حراء، نزل عليه جبريل عليه السلام بأول آيات القرآن: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾، فثبّتته السيدة خديجة رضي الله عنها بكلماتها الخالدة: «كلا والله ما يخزيك الله أبداً».',
    summaryEn:
      'At age 40 in Cave Hira, Angel Jibril brought the first verses of Surah Al-Alaq ("Read in the name of your Lord"). Lady Khadijah comforted and supported him with unwavering faith.',
    lessonsAr: [
      'أول كلمة نزلت في الإسلام هي «اقرأ» — دين العلم والمعرفة والتفكّر',
      'الدور العظيم للزوجة والأسرة الصالحة في التثبيت وقت الشدائد',
    ],
    lessonsEn: [
      'Islam opened with the command “Read” — a faith of knowledge and contemplation',
      'A supportive, wise spouse is an immense pillar in moments of awe and trial',
    ],
    sourceAr: 'صحيح البخاري (٣) — باب بدء الوحي',
    sourceEn: 'Sahih al-Bukhari (3) — Book of Revelation',
    cardQuoteAr: '﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾ — بدأت الرسالة بالعلم والسكينة ووفاء خديجة رضي الله عنها.',
    cardQuoteEn: '“Read in the name of your Lord who created” — Islam began with knowledge and devotion.',
    keywords: ['غار حراء', 'بدء الوحي', 'اقرأ', 'خديجة', 'hira', 'revelation', 'khadijah'],
  },
  {
    id: 'makkah_patience',
    era: 'makkah',
    yearLabelAr: '١٠–٤ قبل الهجرة',
    yearLabelEn: '10–4 BH',
    titleAr: 'الجهر بالدعوة والصبر والهجرة إلى الحبشة',
    titleEn: 'Public Dawah, Perseverance & Migration to Abyssinia',
    locationAr: 'مكة المكرمة والحبشة',
    locationEn: 'Makkah & Abyssinia',
    summaryAr:
      'صدع النبي ﷺ بأمر الله على جبل الصفا، فواجه هو وأصحابه الأذى والحصار في شعب أبي طالب بصبر عجيب، وأذن للصحابة بالهجرة إلى الحبشة عند الملك العادل النجاشي حفظاً لدينهم وأرواحهم.',
    summaryEn:
      'After declaring Islam openly on Mount Safa, early Muslims endured persecution and a three-year boycott with dignity. The Prophet ﷺ sent a group to Abyssinia under the just King Negus.',
    lessonsAr: [
      'الثبات على الحق مع الرفق والحكمة وعدم مقابلة الأذى بالجهل',
      'الإشادة بالعدل ولو عند غير المسلمين (النجاشي ملك لا يُظلم عنده أحد)',
    ],
    lessonsEn: [
      'Steadfastness on truth paired with wisdom and mercy',
      'Recognizing justice wherever it exists — the fair protection of King Negus',
    ],
    sourceAr: 'صحيح البخاري (٤٧٧٠) وسيرة ابن هشام',
    sourceEn: 'Sahih al-Bukhari (4770) & Seerat Ibn Hisham',
    cardQuoteAr: '«إن فيها ملكاً لا يُظلم عنده أحد» — هكذا علّمنا النبي ﷺ تقدير العدل والإنصاف.',
    cardQuoteEn: '“In Abyssinia is a king under whom no one is wronged.” — Prophetic recognition of justice.',
    keywords: ['الحبشة', 'النجاشي', 'الجهر بالدعوة', 'شعب ابي طالب', 'abyssinia', 'negus'],
  },
  {
    id: 'taif_isra',
    era: 'hijrah',
    yearLabelAr: 'عام الحزن — ٢ قبل الهجرة',
    yearLabelEn: 'Year of Sorrow — 2 BH',
    titleAr: 'رحمة الطائف ومعجزة الإسراء والمعراج',
    titleEn: 'Mercy at Ta’if & The Night Journey (Isra & Mi’raj)',
    locationAr: 'الطائف · المسجد الحرام · المسجد الأقصى',
    locationEn: 'Ta’if · Makkah · Al-Aqsa',
    summaryAr:
      'بعد وفاة خديجة وأبي طالب وإيذاء أهل الطائف، دعا النبي ﷺ لهم بالهداية ورفض إطباق الأخشبين عليهم، ثم أكرمه الله برحلة الإسراء من مكة إلى المسجد الأقصى والمعراج إلى السماوات العلا حيث فُرضت الصلوات الخمس.',
    summaryEn:
      'After losing Khadijah and Abu Talib and facing rejection in Ta’if, the Prophet ﷺ prayed for their guidance rather than punishment. Allah honored him with Al-Isra wal-Mi’raj and the gift of the five daily prayers.',
    lessonsAr: [
      'الرحمة بالناس حتى في أشد لحظات الألم — «لعل الله يخرج من أصلابهم من يعبد الله»',
      'الصلاة هي معراج المؤمن اليومي ومصدر السكينة بعد كل ضيق',
    ],
    lessonsEn: [
      'Choosing mercy and hope over revenge even at moments of deep hardship',
      'Daily prayer is the believer’s spiritual ascension and anchor of peace',
    ],
    sourceAr: 'صحيح البخاري (٣٢٣١، ٣٨٨٧) ومسلم (١٦٢)',
    sourceEn: 'Sahih al-Bukhari (3231, 3887) & Sahih Muslim (162)',
    cardQuoteAr: '«بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده» — قمة الرحمة النبوية في الطائف.',
    cardQuoteEn: '“Rather, I hope Allah will bring forth from their descendants those who worship Him alone.”',
    keywords: ['الطائف', 'عام الحزن', 'الاسراء', 'المعراج', 'taif', 'isra', 'miraj'],
  },
  {
    id: 'hijrah_madinah',
    era: 'hijrah',
    yearLabelAr: 'السنة ١ هـ (٦٢٢م)',
    yearLabelEn: '1 AH (622 CE)',
    titleAr: 'الهجرة النبوية الشريفة إلى المدينة المنورة',
    titleEn: 'The Prophetic Hijrah to Madinah',
    locationAr: 'مكة ← غار ثور ← قباء ← المدينة',
    locationEn: 'Makkah → Cave Thawr → Quba → Madinah',
    summaryAr:
      'بالتخطيط الدقيق والتوكل الكامل على الله، خرج النبي ﷺ مع صاحبه أبي بكر الصديق رضي الله عنه، وفي غار ثور قال كلمته الخالدة: ﴿لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾، وبنى مسجد قباء ثم وصل إلى المدينة فاستقبله الأنصار بالبشر والترحاب.',
    summaryEn:
      'Combining meticulous planning with complete trust in Allah, the Prophet ﷺ migrated with Abu Bakr. In Cave Thawr he reassured him: “Do not grieve; indeed Allah is with us.” He established Quba Mosque and arrived in Madinah to a joyous welcome.',
    lessonsAr: [
      'الأخذ بكل الأسباب والتخطيط الدقيق لا ينافي التوكل على الله',
      'قوة الصحبة الصالحة والثقة بمعية الله في أشد اللحظات',
    ],
    lessonsEn: [
      'Careful planning and taking practical means go hand in hand with reliance on Allah',
      'True companionship and serenity come from knowing Allah is with the truthful',
    ],
    sourceAr: 'سورة التوبة (٤٠) — صحيح البخاري (٣٩٠٥)',
    sourceEn: 'Surah At-Tawbah (9:40) & Sahih al-Bukhari (3905)',
    cardQuoteAr: '﴿إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾ — درس الهجرة الخالد في اليقين.',
    cardQuoteEn: '“Do not grieve; indeed Allah is with us.” — The timeless lesson of the Hijrah.',
    keywords: ['الهجرة', 'غار ثور', 'ابو بكر', 'قباء', 'المدينة', 'hijrah', 'thawr'],
  },
  {
    id: 'madinah_charter',
    era: 'madinah',
    yearLabelAr: 'السنة ١ هـ',
    yearLabelEn: '1 AH',
    titleAr: 'بناء المسجد والمؤاخاة وصحيفة المدينة',
    titleEn: 'Building the Mosque, Brotherhood & Madinah Charter',
    locationAr: 'المدينة المنورة',
    locationEn: 'Madinah',
    summaryAr:
      'بنى النبي ﷺ المسجد النبوي ليكون مركز العبادة والعلم، وآخى بين المهاجرين والأنصار في أعظم نموذج للتكافل الاجتماعي، وكتب «صحيفة المدينة» لتنظيم التعايش السلمي والعدل وحفظ الحقوق بين جميع سكان المدينة.',
    summaryEn:
      'The Prophet ﷺ built Al-Masjid An-Nabawi, united Muhajirun and Ansar in historic brotherhood, and drafted the Constitution of Madinah guaranteeing justice, civic coexistence, and mutual security for all residents.',
    lessonsAr: [
      'بناء المجتمع يبدأ بالعبادة ثم التكافل ثم نظام عادل يحفظ حقوق الجميع',
      'المواطنة والعدل والوفاء بالعهود أسس راسخة في الدولة الإسلامية الأولى',
    ],
    lessonsEn: [
      'A thriving society rests on worship, solidarity, and a just constitutional covenant',
      'Coexistence, justice, and honoring treaties are foundational Prophetic principles',
    ],
    sourceAr: 'صحيح البخاري (٣٩٣٢) وسيرة ابن هشام',
    sourceEn: 'Sahih al-Bukhari (3932) & Seerat Ibn Hisham',
    cardQuoteAr: 'أسّس النبي ﷺ في المدينة ثلاثة أركان: المسجد للروح، والمؤاخاة للتكافل، والصحيفة للعدل والتعايش.',
    cardQuoteEn: 'Three pillars in Madinah: the Mosque for spirit, Brotherhood for solidarity, and the Charter for justice.',
    keywords: ['صحيفة المدينة', 'المؤاخاة', 'المسجد النبوي', 'الانصار', 'constitution', 'brotherhood'],
  },
  {
    id: 'badr_battle',
    era: 'madinah',
    yearLabelAr: '١٧ رمضان ٢ هـ',
    yearLabelEn: '17 Ramadan 2 AH',
    titleAr: 'غزوة بدر الكبرى (يوم الفرقان)',
    titleEn: 'Battle of Badr (Day of Criterion)',
    locationAr: 'بدر — جنوب غرب المدينة',
    locationEn: 'Badr',
    summaryAr:
      'وقف المسلمون ٣١٣ مقاتلاً صادقاً أمام جيش قريش الذي تجاوز الألف، فاستشار النبي ﷺ أصحابه وقبل رأي الحباب بن المنذر في موقع النزول، وتضرع إلى ربه حتى أمدّهم الله بالملائكة ونصرهم نصراً مؤزراً، وجعل فداء الأسرى تعليم أبناء المسلمين القراءة والكتابة.',
    summaryEn:
      'With 313 companions facing an army over three times their size, the Prophet ﷺ consulted his companions, prayed earnestly, and Allah granted decisive victory. Captives were ransomed by teaching literacy to the children of Madinah.',
    lessonsAr: [
      'الشورى وقبول الرأي الصائب من أهل الخبرة',
      'جعل تعليم القراءة والكتابة فداءً للأسرى يبرز قيمة التعليم في الإسلام',
    ],
    lessonsEn: [
      'Leadership values Shura (consultation) and practical expertise',
      'Ransoming captives through teaching literacy highlights Islam’s devotion to education',
    ],
    sourceAr: 'سورة الأنفال — صحيح البخاري (٣٩٥١) ومسلم (١٧٦٣)',
    sourceEn: 'Surah Al-Anfal, Sahih al-Bukhari (3951) & Muslim (1763)',
    cardQuoteAr: 'في بدر جعل النبي ﷺ تعليم القراءة والكتابة فداءً للأسرى، فسبق العالم في تكريم العلم.',
    cardQuoteEn: 'At Badr, teaching literacy was accepted as ransom — an enduring tribute to education.',
    keywords: ['بدر', 'غزوة بدر', 'يوم الفرقان', 'badr'],
  },
  {
    id: 'uhud_battle',
    era: 'madinah',
    yearLabelAr: 'شوال ٣ هـ',
    yearLabelEn: 'Shawwal 3 AH',
    titleAr: 'غزوة أُحد ودروس الانضباط والرفق',
    titleEn: 'Battle of Uhud & Lessons of Discipline and Mercy',
    locationAr: 'جبل أُحد — شمال المدينة',
    locationEn: 'Mount Uhud',
    summaryAr:
      'بعد نصر أولي للمسلمين، أدى نزول بعض الرماة عن الجبل إلى التفاف خالد بن الوليد وتحوّل الميدان، فثبت النبي ﷺ وجُرحت وجنته وشهدت المعركة بطولات نسيبة بنت كعب وحمزة بن عبدالمطلب، ونزل قوله تعالى: ﴿فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ﴾.',
    summaryEn:
      'After initial success, leaving the archers’ hill shifted the tide. The Prophet ﷺ stood firm despite injury, and Allah praised his gentle mercy toward his companions in Surah Aal-Imran (3:159).',
    lessonsAr: [
      'الالتزام بالتعليمات والانضباط الجماعي يحفظ الأمة من الخسارة',
      'معالجة الأخطاء بالرفق واللين والشورى وليس بالقسوة واللوم المدمر',
    ],
    lessonsEn: [
      'Collective discipline and following wise guidance protect the entire community',
      'True leadership responds to setbacks with mercy, forgiveness, and renewed consultation',
    ],
    sourceAr: 'سورة آل عمران (١٥٩) — صحيح البخاري (٣٠٣٩)',
    sourceEn: 'Surah Aal-Imran (3:159) & Sahih al-Bukhari (3039)',
    cardQuoteAr: '﴿فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ﴾ — هكذا علّمنا القرآن القيادة بالرحمة والشورى بعد أُحد.',
    cardQuoteEn: '“By mercy from Allah, you were gentle with them.” — Qur’anic leadership after Uhud.',
    keywords: ['احد', 'غزوة احد', 'الرماة', 'حمزة', 'uhud'],
  },
  {
    id: 'khandaq_battle',
    era: 'madinah',
    yearLabelAr: 'شوال ٥ هـ',
    yearLabelEn: 'Shawwal 5 AH',
    titleAr: 'غزوة الخندق (الأحزاب) وحكمة سلمان الفارسي',
    titleEn: 'Battle of the Trench (Al-Ahzab) & Creative Strategy',
    locationAr: 'أطراف المدينة المنورة',
    locationEn: 'Outskirts of Madinah',
    summaryAr:
      'عندما تحالفت الأحزاب بعشرة آلاف مقاتل، أخذ النبي ﷺ بمشورة سلمان الفارسي في حفر الخندق وشارك أصحابه الحفر بيديه الشريفتين، فصبر المسلمون حتى أرسل الله ريحاً فرّقت الأحزاب وكفى الله المؤمنين القتال.',
    summaryEn:
      'Facing a 10,000-strong coalition, the Prophet ﷺ adopted Salman al-Farisi’s innovative trench defense and dug alongside his companions until Allah dispersed the coalition with a fierce wind.',
    lessonsAr: [
      'الاستفادة من الأفكار المبتكرة والخبرات النافعة من كل ثقافة',
      'مشاركة القائد مع الناس في العمل الشاق ترفع الهمة وتصنع المعجزات',
    ],
    lessonsEn: [
      'Welcome wise innovation and beneficial expertise from every background',
      'Leading by hands-on example inspires courage in the hardest hours',
    ],
    sourceAr: 'سورة الأحزاب (٩–٢٥) — صحيح البخاري (٤١٠٤)',
    sourceEn: 'Surah Al-Ahzab (33:9-25) & Sahih al-Bukhari (4104)',
    cardQuoteAr: 'شارك النبي ﷺ أصحابه حفر الخندق بيديه، فاجتمعت الحكمة مع التواضع والتوكل.',
    cardQuoteEn: 'The Prophet ﷺ dug the trench side by side with his companions — wisdom joined with humility.',
    keywords: ['الخندق', 'الاحزاب', 'سلمان الفارسي', 'khandaq', 'trench', 'ahzab'],
  },
  {
    id: 'hudaybiyyah',
    era: 'conquest',
    yearLabelAr: 'ذو القعدة ٦ هـ',
    yearLabelEn: 'Dhul Qi’dah 6 AH',
    titleAr: 'صلح الحديبية — «إنا فتحنا لك فتحاً مبيناً»',
    titleEn: 'Treaty of Hudaybiyyah — A Clear Victory',
    locationAr: 'الحديبية قرب مكة',
    locationEn: 'Al-Hudaybiyyah near Makkah',
    summaryAr:
      'آثر النبي ﷺ السلام ووقّع هدنة عشر سنوات بدت في ظاهرها شاقة، لكن الله سمّاها في القرآن «فتحاً مبيناً»؛ إذ عمّ الأمان فانتشرت الدعوة ورسائل النبي ﷺ للملوك، ودخل في الإسلام خلال عامين أضعاف من دخلوا قبله.',
    summaryEn:
      'Choosing peace and long-term vision, the Prophet ﷺ signed a ten-year truce. Allah revealed it was a “clear victory” — peace enabled dialogue, letters to world rulers, and rapid, peaceful embrace of Islam.',
    lessonsAr: [
      'السلام المستقر والنظرة الاستراتيجية البعيدة قد تحقق ما لا تحققه الحروب',
      'احترام مشورة المرأة الصالحة (مشورة أم سلمة رضي الله عنها في الحديبية)',
    ],
    lessonsEn: [
      'Strategic peace and patience open doors far wider than conflict',
      'Respecting wise counsel from women — the pivotal advice of Umm Salamah (may Allah be pleased with her)',
    ],
    sourceAr: 'سورة الفتح (١) — صحيح البخاري (٢٧٣١)',
    sourceEn: 'Surah Al-Fath (48:1) & Sahih al-Bukhari (2731)',
    cardQuoteAr: '﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا﴾ — كان صلح الحديبية انتصاراً للحكمة والسلام.',
    cardQuoteEn: '“Indeed, We have granted you a clear victory.” — Hudaybiyyah was a triumph of wisdom and peace.',
    keywords: ['الحديبية', 'صلح الحديبية', 'ام سلمة', 'فتحا مبينا', 'hudaybiyyah', 'treaty'],
  },
  {
    id: 'conquest_makkah',
    era: 'conquest',
    yearLabelAr: '٢٠ رمضان ٨ هـ',
    yearLabelEn: '20 Ramadan 8 AH',
    titleAr: 'فتح مكة الأعظم والعفو العام',
    titleEn: 'The Peaceful Conquest of Makkah & General Amnesty',
    locationAr: 'مكة المكرمة — المسجد الحرام',
    locationEn: 'Makkah — Sacred Mosque',
    summaryAr:
      'دخل النبي ﷺ مكة مطأطئاً رأسه تواضعاً لله بعشرة آلاف صحابي دون إراقة دماء، وطهّر الكعبة من الأصنام، ووقف أمام من آذوه وأخرجوه قائلاً بقلب رحيم: «اذهبوا فأنتم الطلقاء».',
    summaryEn:
      'Entering Makkah in profound humility with 10,000 companions virtually without bloodshed, the Prophet ﷺ purified the Kaaba and pardoned his former persecutors with the historic words: “Go, for you are free.”',
    lessonsAr: [
      'التواضع عند النصر والعفو عند المقدرة من أعظم أخلاق النبوة',
      'فتح القلوب بالرحمة أبقى أثراً من كل قوة مادية',
    ],
    lessonsEn: [
      'Humility in victory and mercy when holding power are hallmarks of Prophetic greatness',
      'Winning hearts through compassion transforms adversaries into brothers',
    ],
    sourceAr: 'سورة النصر — صحيح البخاري (٤٢٨٠) وسيرة ابن هشام',
    sourceEn: 'Surah An-Nasr & Sahih al-Bukhari (4280)',
    cardQuoteAr: '«اذهبوا فأنتم الطلقاء» — أعظم مشهد للعفو عند المقدرة في تاريخ الإنسانية.',
    cardQuoteEn: '“Go, for you are free.” — Humanity’s finest example of forgiveness in victory.',
    keywords: ['فتح مكة', 'فتح مكه', 'الطلقاء', 'مكة', 'conquest', 'makkah'],
  },
  {
    id: 'farewell_pilgrimage',
    era: 'conquest',
    yearLabelAr: 'ذو الحجة ١٠ هـ (٦٣٢م)',
    yearLabelEn: 'Dhul Hijjah 10 AH (632 CE)',
    titleAr: 'حجة الوداع وخطبة المساواة وحقوق الإنسان',
    titleEn: 'The Farewell Pilgrimage & Charter of Human Dignity',
    locationAr: 'صعيد عرفات — مكة المكرمة',
    locationEn: 'Plain of Arafat — Makkah',
    summaryAr:
      'وقف النبي ﷺ أمام أكثر من مائة ألف حاج ليُعلن مبادئ الإسلام الخالدة: حرمة الدماء والأموال والأعراض، والوصية بالنساء خيراً، والمساواة التامة بين البشر «لا فضل لعربي على عجمي إلا بالتقوى»، ونزلت آية إكمال الدين: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ﴾.',
    summaryEn:
      'Addressing over 100,000 pilgrims at Arafat, the Prophet ﷺ proclaimed the sanctity of life, property, and honor, enjoined kindness to women, abolished racism (“no superiority except in piety”), and received the verse completing the religion.',
    lessonsAr: [
      'المساواة الإنسانية الكاملة ورفض العنصرية والتمييز',
      'الوصية بالنساء والعدل والأمانة وحفظ الدماء والأعراض',
    ],
    lessonsEn: [
      'Universal human equality and complete rejection of racial superiority',
      'Upholding women’s dignity, justice, trusts, and the sanctity of every life',
    ],
    sourceAr: 'سورة المائدة (٣) — صحيح مسلم (١٢١٨) ومسند أحمد (٢٣٤٨٩)',
    sourceEn: 'Surah Al-Ma’idah (5:3), Sahih Muslim (1218) & Musnad Ahmad (23489)',
    cardQuoteAr: '«لا فضل لعربي على عجمي إلا بالتقوى» — وثيقة المساواة الخالدة في حجة الوداع.',
    cardQuoteEn: '“No Arab has superiority over a non-Arab except in piety.” — The Farewell Sermon.',
    keywords: ['حجة الوداع', 'خطبة الوداع', 'المساواة', 'عرفات', 'farewell', 'sermon'],
  },
];
