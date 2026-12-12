/**
 * Verified Chronological Prophetic Seerah & Ghazawat Scholarly Volumes
 * -------------------------------------------------------------------
 * Strictly authenticated from:
 * - Sahih al-Bukhari (Kitab Bad' al-Wahy, Manaqib, al-Maghazi) & Sahih Muslim
 * - Seerat Ibn Hisham, Al-Bidayah wan-Nihayah (Ibn Kathir), Zad al-Ma'ad (Ibn al-Qayyim)
 * - Al-Raheeq Al-Makhtoum (Al-Mubarakpuri) & Fiqh al-Seerah (Al-Ghazali / Al-Buti)
 */

export type SeerahEraId = 'all' | 'makkah' | 'hijrah' | 'madinah' | 'conquest';

export interface SeerahDossierFact {
  labelAr: string;
  valueAr: string;
  labelEn: string;
  valueEn: string;
}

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
  /** Optional structured dossier facts (forces, commanders, Qur'anic revelation, turning points) */
  dossierFacts?: SeerahDossierFact[];
  /** Authentic historical & juristic takeaways (scholarly register, no generic filler) */
  lessonsAr: string[];
  lessonsEn: string[];
  sourceAr: string;
  sourceEn: string;
  cardQuoteAr: string;
  cardQuoteEn: string;
  keywords: string[];
}

export const SEERAH_ERAS: Array<{ id: SeerahEraId; ar: string; en: string }> = [
  { id: 'all', ar: 'الكتاب كاملاً (١٧ فصلاً)', en: 'Complete Book (17 Chapters)' },
  { id: 'makkah', ar: 'المجلد ١: العهد المكي والبعثة', en: 'Vol. 1: Makkan Era & Revelation' },
  { id: 'hijrah', ar: 'المجلد ٢: الهجرة وبناء الدولة', en: 'Vol. 2: Hijrah & Madinah State' },
  { id: 'madinah', ar: 'المجلد ٣: الغزوات والفتوحات الكبرى', en: 'Vol. 3: Major Ghazawat & Conquests' },
  { id: 'conquest', ar: 'المجلد ٤: الوفود وحجة الوداع والوفاة', en: 'Vol. 4: Delegations, Farewell & Passing' },
];

export const SEERAH_MILESTONES: SeerahMilestone[] = [
  // =========================================================================
  // المجلد ١: العهد المكي والبعثة النبوية (٤ فصول)
  // =========================================================================
  {
    id: 'birth_elephant',
    era: 'makkah',
    yearLabelAr: 'عام الفيل (٥٧١م)',
    yearLabelEn: 'Year of the Elephant (571 CE)',
    titleAr: 'النسب الشريف والمولد ونشأة الصادق الأمين',
    titleEn: 'Noble Lineage, Birth & Youth of Al-Sadiq Al-Amin',
    locationAr: 'مكة المكرمة · بادية بني سعد',
    locationEn: 'Makkah · Bani Sa’d',
    summaryAr:
      'هو محمد بن عبد الله بن عبد المطلب بن هاشم بن عبد مناف، ينتهي نسبه الشريف إلى إسماعيل بن إبراهيم عليهما السلام. وُلد ﷺ يتيماً يوم الاثنين في ربيع الأول عام الفيل الذي صرف الله فيه كيد أبرهة عن البيت الحرام، وأُرضع في بادية بني سعد عند حليمة السعدية فنشأ فصيح اللسان قوي البنية، وفيها وقعت حادثة شق الصدر الثابتة في صحيح مسلم.\n\nتوفيت أمه آمنة بالأبواء وهو ابن ست سنين، فكفله جده عبد المطلب حتى الثامنة ثم عمه أبو طالب. عمل في رعي الغنم ثم في التجارة حتى اشتهر بين بطون قريش بلقب «الصادق الأمين»، وشارك في العشرين من عمره في «حلف الفضول» بدار عبد الله بن جدعان لنصرة المظلوم، وتزوج بالسيدة خديجة بنت خويلد وهو ابن خمس وعشرين سنة، وحكّمته قريش في وضع الحجر الأسود عند إعادة بناء الكعبة قبل البعثة بخمس سنين.',
    summaryEn:
      'Born an orphan in Makkah on Monday in Rabi’ al-Awwal during the Year of the Elephant, Muhammad ibn Abdullah (peace be upon him) grew up in Bani Sa’d, was cared for by his grandfather Abdul-Muttalib and uncle Abu Talib, earned the universal title Al-Sadiq Al-Amin (the Truthful and Trustworthy), joined Hilf al-Fudul to defend the oppressed, married Lady Khadijah at age 25, and peacefully resolved the Quraysh dispute over placing the Black Stone.',
    dossierFacts: [
      { labelAr: 'الواقعة المحورية', valueAr: 'حادثة شق الصدر · حلف الفضول · تحكيم الحجر الأسود', labelEn: 'Key Milestones', valueEn: 'Opening of the Chest · Hilf al-Fudul · Black Stone Arbitration' },
      { labelAr: 'السن قبل البعثة', valueAr: '٤٠ عاماً من الطهارة والأمانة المشهودة', labelEn: 'Pre-Prophethood Span', valueEn: '40 years of attested honesty and integrity' },
    ],
    lessonsAr: [
      'أثبتت السيرة أن اختيار النبوة سبقه أربعون عاماً من الصدق والأمانة حتى لم يجد خصومه عليه مطعناً واحداً.',
      'قال ﷺ بعد البعثة عن حلف الفضول: «لقد شهدت في دار عبد الله بن جدعان حلفاً ما أحب أن لي به حمر النعم، ولو أُدعى به في الإسلام لأجبت».',
      'حلّت حكمته في بسط ردائه لرفع الحجر الأسود فتنةً كادت تُفني بطون قريش في الحرم.',
    ],
    lessonsEn: [
      'Forty years of unblemished honesty left even his fiercest opponents unable to question his integrity.',
      'He affirmed Hilf al-Fudul even after prophethood as an enduring model of civic justice.',
      'His arbitration over the Black Stone prevented imminent tribal bloodshed in Makkah.',
    ],
    sourceAr: 'صحيح مسلم (١٦٢، ١١٦٢)، سيرة ابن هشام (١/١٣٣–١٩٧)، الرحيق المختوم',
    sourceEn: 'Sahih Muslim (162, 1162), Seerat Ibn Hisham, Al-Raheeq Al-Makhtoum',
    cardQuoteAr: '«لقد شهدت في دار عبد الله بن جدعان حلفاً لو أُدعى به في الإسلام لأجبت» — الصادق الأمين ﷺ.',
    cardQuoteEn: '“I witnessed a pact of justice in the house of Ibn Jud’an; were I invited to it in Islam, I would respond.”',
    keywords: ['مولد النبي', 'عام الفيل', 'الصادق الامين', 'حلف الفضول', 'الحجر الاسود', 'birth', 'elephant'],
  },
  {
    id: 'revelation_hira',
    era: 'makkah',
    yearLabelAr: 'رمضان ١٣ ق.هـ (٦١٠م)',
    yearLabelEn: 'Ramadan 13 BH (610 CE)',
    titleAr: 'بدء الوحي في غار حراء «اقرأ باسم ربك»',
    titleEn: 'First Revelation in Cave Hira (“Read”)',
    locationAr: 'جبل النور — غار حراء بمكة',
    locationEn: 'Mount Nur — Cave Hira, Makkah',
    summaryAr:
      'لما بلغ ﷺ الأربعين حُبّب إليه الخلاء، فكان يتحنث في غار حراء الليالي ذوات العدد يتزود لذلك ثم يرجع إلى خديجة فيتزود لمثلها، حتى جاءه الملك جبريل عليه السلام في ليلة القدر من رمضان فقال له: «اقرأ»، فأجابه: «ما أنا بقارئ»، فغطّه ثلاثاً ثم أنزل عليه فاتحة الوحي: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ ۝ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ۝ الَّذِي عَلَّمَ بِالْقَلَمِ﴾.\n\nرجع النبي ﷺ يرجف فؤاده إلى السيدة خديجة رضي الله عنها، فطمأنته بحجةٍ عقلية وأخلاقية بليغة: «كلا والله ما يخزيك الله أبداً؛ إنك لتصل الرحم، وتحمل الكلّ، وتكسب المعدوم، وتقري الضيف، وتعين على نوائب الحق»، ثم انطلقت به إلى ابن عمها ورقة بن نوفل — وكان عالماً بالكتب السابقة — فشهد أن هذا هو الناموس الأكبر الذي أُنزل على موسى، وتنبأ بأن قومه سيخرجونه.',
    summaryEn:
      'At age 40 during spiritual retreat in Cave Hira, Angel Jibril delivered the opening verses of Surah Al-Alaq ("Read in the name of your Lord who created"). Lady Khadijah steadied him with profound wisdom, and Waraqah ibn Nawfal confirmed that this was the same angel of revelation sent to Prophet Musa.',
    dossierFacts: [
      { labelAr: 'أول ما نزل', valueAr: 'الآيات ١–٥ من سورة العلق، ثم صدر سورة المدثر', labelEn: 'First Verses', valueEn: 'Surah Al-Alaq (96:1–5), followed by Al-Muddaththir' },
      { labelAr: 'السابقون الأولون', valueAr: 'خديجة · أبو بكر · علي · زيد بن حارثة رضي الله عنهم', labelEn: 'First Believers', valueEn: 'Khadijah · Abu Bakr · Ali · Zayd ibn Harithah' },
    ],
    lessonsAr: [
      'استُهلّ الوحي بالأمر بالقراءة والقلم والعلم المقترن باسم الله، مما أسّس لحضارة العلم والبرهان.',
      'استدلت خديجة رضي الله عنها بسنّة الله في أن مكارم الأخلاق وصلة الرحم والإحسان للخلق أمانٌ من الخزي.',
      'ثبت في الصحيحين أن فترة الوحي تبعها نزول ﴿يَا أَيُّهَا الْمُدَّثِّرُ ۝ قُمْ فَأَنذِرْ﴾ إيذاناً ببدء الرسالة.',
    ],
    lessonsEn: [
      'Revelation opened with reading, the pen, and knowledge anchored in God-consciousness.',
      'Khadijah reasoned that one who upholds kinship, hospitality, and care for the needy is never forsaken by Allah.',
      'Surah Al-Muddaththir formally inaugurated the prophetic mission of calling humanity to tawhid.',
    ],
    sourceAr: 'صحيح البخاري (٣، ٤) — كتاب بدء الوحي، صحيح مسلم (١٦٠)',
    sourceEn: 'Sahih al-Bukhari (3, 4) — Book of Revelation; Sahih Muslim (160)',
    cardQuoteAr: '«كلا والله ما يخزيك الله أبداً؛ إنك لتصل الرحم، وتحمل الكلّ، وتقري الضيف» — خديجة رضي الله عنها.',
    cardQuoteEn: '“Never! By Allah, Allah will never disgrace you — you uphold kinship and aid the distressed.”',
    keywords: ['غار حراء', 'بدء الوحي', 'اقرأ', 'خديجة', 'ورقة بن نوفل', 'hira', 'revelation', 'khadijah'],
  },
  {
    id: 'makkah_patience',
    era: 'makkah',
    yearLabelAr: '١٠–٦ ق.هـ (٦١٣–٦١٧م)',
    yearLabelEn: '10–6 BH (613–617 CE)',
    titleAr: 'الدعوة السرية فالجهر على الصفا والهجرتان إلى الحبشة',
    titleEn: 'Secret Call, Public Proclamation on Safa & Migrations to Abyssinia',
    locationAr: 'دار الأرقم بمكة · الصفا · الحبشة',
    locationEn: 'Dar al-Arqam · Mount Safa · Abyssinia',
    summaryAr:
      'استمرت الدعوة السرية ثلاث سنوات تُربّى فيها الطليعة الأولى في «دار الأرقم بن أبي الأرقم» على القرآن والتوحيد والتزكية. ثم نزل قوله تعالى: ﴿وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ﴾ و﴿فَاصْدَعْ بِمَا تُؤْمَرُ﴾، فصعد النبي ﷺ جبل الصفا ونادى بطون قريش معلناً شهادة التوحيد، فواجهه أبو لهب بالعداء ونزلت سورة المسد.\n\nتدرّج أذى قريش من السخرية والتشويه إلى تعذيب المستضعفين كبلال بن رباح وآل ياسر وخباب بن الأرت، حتى استُشهدت سمية وزوجها ياسر فكانا أول شهيدين في الإسلام. عندئذ أذن النبي ﷺ بالهجرة الأولى ثم الثانية إلى الحبشة (سنة ٥ للبعثة) بقيادة عثمان بن عفان وجعفر بن أبي طالب قائلاً: «إن بها ملكاً لا يُظلم عنده أحد». ولما أرسلت قريش عمرو بن العاص لاستردادهم، ألقى جعفر بن أبي طالب خطبته الجامعة أمام النجاشي وتلا صدر سورة مريم، فبكى النجاشي ورفض تسليمهم.',
    summaryEn:
      'After three years of nurturing early believers at Dar al-Arqam, the Prophet proclaimed Islam openly on Mount Safa. As Quraysh intensified persecution — claiming Sumayyah and Yasir as Islam’s first martyrs — the Prophet dispatched two migrations to Abyssinia under the just King Negus, where Ja’far ibn Abi Talib delivered his landmark speech and recited Surah Maryam.',
    dossierFacts: [
      { labelAr: 'مركز التربية المكي', valueAr: 'دار الأرقم بن أبي الأرقم عند الصفا', labelEn: 'Educational Hub', valueEn: 'Dar al-Arqam near Mount Safa' },
      { labelAr: 'الهجرة الثانية للحبشة', valueAr: '٨٣ رجلاً و١٨ امرأة برئاسة جعفر بن أبي طالب', labelEn: 'Second Abyssinian Migration', valueEn: '83 men and 18 women led by Ja’far ibn Abi Talib' },
    ],
    lessonsAr: [
      'أرست الهجرة إلى الحبشة قاعدة حفظ الدين والنفس والاعتراف بالعدل والإنصاف ولو عند ملكٍ على غير الإسلام.',
      'صاغ جعفر بن أبي طالب في خطبته أمام النجاشي أول تعريف حضاري متكامل لرسالة الإسلام: التوحيد، وصدق الحديث، وأداء الأمانة، وصلة الرحم، وحسن الجوار.',
      'بإسلام حمزة بن عبد المطلب ثم عمر بن الخطاب في السنة السادسة للبعثة انتقل المسلمون من التخفي إلى الجهر بالصلاة عند الكعبة.',
    ],
    lessonsEn: [
      'Migration to Abyssinia established the principle of safeguarding faith and recognizing justice wherever found.',
      'Ja’far’s address articulated Islam’s core ethical charter: monotheism, truthfulness, keeping trusts, kinship, and good neighborliness.',
      'The conversions of Hamzah and Umar in year 6 strengthened the nascent community to pray openly at the Ka’bah.',
    ],
    sourceAr: 'صحيح البخاري (٤٧٧٠، ٣٨٧١)، مسند أحمد (١٧٤٠)، سيرة ابن هشام (١/٣٢١–٣٣٨)',
    sourceEn: 'Sahih al-Bukhari (4770, 3871), Musnad Ahmad (1740), Seerat Ibn Hisham',
    cardQuoteAr: '«أمرنا بصدق الحديث وأداء الأمانة وصلة الرحم وحسن الجوار» — من خطبة جعفر بن أبي طالب أمام النجاشي.',
    cardQuoteEn: '“He commanded us to speak the truth, honor trusts, maintain kinship, and treat neighbors kindly.”',
    keywords: ['الحبشة', 'النجاشي', 'جعفر', 'دار الارقم', 'الجهر بالدعوة', 'سمية', 'abyssinia', 'negus'],
  },
  {
    id: 'taif_isra',
    era: 'makkah',
    yearLabelAr: '٣–١ ق.هـ (٦١٩–٦٢١م)',
    yearLabelEn: '3–1 BH (619–621 CE)',
    titleAr: 'حصار الشعب وعام الحزن ورحلة الطائف والإسراء والمعراج',
    titleEn: 'Boycott, Year of Sorrow, Mercy at Ta’if & Isra wal-Mi’raj',
    locationAr: 'شعب أبي طالب · الطائف · المسجد الحرام · المسجد الأقصى',
    locationEn: 'Abu Talib Valley · Ta’if · Makkah · Al-Aqsa',
    summaryAr:
      'كتبت قريش صحيفة المقاطعة الشاملة ضد بني هاشم والمطلب ثلاث سنوات كاملة في شعب أبي طالب، حتى أكل الصحابة ورق الشجر إلى أن نقضها خمسة من شرفاء مكة وأخبر النبي ﷺ أن الأرضة أكلت الصحيفة إلا «باسمك اللهم». ولم يلبث أن فُجع ﷺ بوفاة عمه أبي طالب ثم زوجته الحنون خديجة رضي الله عنها في عام واحد سُمّي «عام الحزن».\n\nانطلق النبي ﷺ ماشياً على قدميه مع زيد بن حارثة إلى الطائف التماساً للنصرة، فردّه سادتها بأقسى أذى وأغروا به السفهاء حتى أدموا عقبيه، فناجى ربه بدعاء الطائف الخالد، وحين عرض عليه ملك الجبال إطباق الأخشبين قال برحمة النبوة: «بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده». فجاءه التكريم الإلهي العظيم برحلة الإسراء من المسجد الحرام إلى المسجد الأقصى — حيث أمّ الأنبياء جميعاً — ثم المعراج إلى السماوات العلا وسدرة المنتهى، وهناك فُرضت الصلوات الخمس مباشرة بغير واسطة.',
    summaryEn:
      'Following a harsh three-year boycott and the devastating losses of Abu Talib and Khadijah in the Year of Sorrow, the Prophet walked to Ta’if seeking support. Stoned until his heels bled, he declined the angel’s offer to crush the town, praying instead for future generations to worship Allah. Allah then honored him with the Night Journey to Al-Aqsa — leading all prophets in prayer — and Ascension to the heavens where the five daily prayers were prescribed.',
    dossierFacts: [
      { labelAr: 'الربط العقدي', valueAr: 'إمامته ﷺ للأنبياء في المسجد الأقصى إعلان لوحدة الرسالات', labelEn: 'Spiritual Sign', valueEn: 'Leading all prophets at Al-Aqsa affirmed unity of revelation' },
      { labelAr: 'الفريضة الخالدة', valueAr: 'فُرضت الصلوات الخمس في السماء السابعة (خمس في العمل وخمسون في الأجر)', labelEn: 'Divine Gift', valueEn: 'Five daily prayers prescribed directly above the seven heavens' },
    ],
    lessonsAr: [
      'رسّخت رحلة الإسراء المكانة الإيمانية والتاريخية للمسجد الأقصى وربطته بالمسجد الحرام في مطلع سورة الإسراء.',
      'ثبّت أبو بكر الصديق موقفه يوم الإسراء بقوله: «إن كان قال فقد صدق» فاستحق لقب «الصديق».',
      'فُرضت الصلاة في أعظم ليالي التكريم دون واسطة جبريل دلالةً على أنها عمود الدين ومعراج قلب المؤمن.',
    ],
    lessonsEn: [
      'Al-Isra eternally linked Al-Masjid al-Haram and Al-Masjid al-Aqsa in the opening verse of Surah Al-Isra.',
      'Abu Bakr’s immediate affirmation (“If he said it, it is true”) earned him the epithet As-Siddiq.',
      'Prescribing the five prayers directly during Al-Mi’raj underscored prayer as the supreme pillar of faith.',
    ],
    sourceAr: 'سورة الإسراء (١)، سورة النجم (١–١٨)، صحيح البخاري (٣٢٣١، ٣٨٨٧)، صحيح مسلم (١٦٢)',
    sourceEn: 'Surah Al-Isra (17:1), Sahih al-Bukhari (3231, 3887), Sahih Muslim (162)',
    cardQuoteAr: '«بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده لا يشرك به شيئاً» — صحيح البخاري.',
    cardQuoteEn: '“Rather, I hope Allah will bring forth from their descendants those who worship Allah alone.”',
    keywords: ['الطائف', 'عام الحزن', 'شعب ابي طالب', 'الاسراء', 'المعراج', 'الاقصى', 'taif', 'isra', 'miraj'],
  },

  // =========================================================================
  // المجلد ٢: الهجرة وبناء دولة المدينة (٣ فصول)
  // =========================================================================
  {
    id: 'hijrah_madinah',
    era: 'hijrah',
    yearLabelAr: 'ربيع الأول ١ هـ (٦٢٢م)',
    yearLabelEn: 'Rabi’ al-Awwal 1 AH (622 CE)',
    titleAr: 'بيعتا العقبة والهجرة النبوية الشريفة إلى المدينة',
    titleEn: 'Pledges of Aqabah & The Prophetic Hijrah to Madinah',
    locationAr: 'العقبة · غار ثور · قباء · المدينة المنورة',
    locationEn: 'Aqabah · Cave Thawr · Quba · Madinah',
    summaryAr:
      'عرض النبي ﷺ نفسه على القبائل في مواسم الحج حتى لقي نفراً من الخزرج بمنى، فكانت «بيعة العقبة الأولى» (١٢ رجلاً) وبعث معهم أول سفير في الإسلام «مصعب بن عمير» فأسلمت به بيوت الأوس والخزرج، ثم كانت «بيعة العقبة الثانية» الكبرى (٧٣ رجلاً وامرأتان: نسيبة بنت كعب وأسماء بنت عمرو) على النصرة والحماية.\n\nبعد اجتماع قريش في دار الندوة للتآمر على قتله ﷺ، أحكم النبي ﷺ خطة الهجرة بإتقان مذهل: نام علي بن أبي طالب في فراشه لردّ أمانات أهل مكة، وخرج ﷺ مع أبي بكر الصديق جنوباً إلى «غار ثور» ثلاث ليالٍ بينما كان عبد الله بن أبي بكر يأتيهما بالأخبار، وأسماء بنت أبي بكر ذات النطاقين بالزاد، وعامر بن فهيرة يعفّي الآثار، وعبد الله بن أريقط دليلاً خبيراً بالطريق الساحلي. وفي الغار نزل قوله تعالى: ﴿لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾، ثم وصل ﷺ إلى قباء فأسّس أول مسجد في الإسلام ثم دخل يثرب فصارت «المدينة المنورة».',
    summaryEn:
      'Following the First and Second Pledges of Aqabah and Mus’ab ibn Umayr’s mission in Yathrib, the Prophet executed an extraordinary strategic migration with Abu Bakr — leaving Ali to return Quraysh’s trusts, taking refuge for three nights in Cave Thawr supported by Abdullah, Asma, Amir ibn Fuhayrah, and guide Abdullah ibn Urayqit, founding Quba Mosque, and arriving in Madinah.',
    dossierFacts: [
      { labelAr: 'أول سفير في الإسلام', valueAr: 'مصعب بن عمير رضي الله عنه في يثرب', labelEn: 'First Envoy', valueEn: 'Mus’ab ibn Umayr in Yathrib' },
      { labelAr: 'فريق خطة الهجرة', valueAr: 'أبو بكر · علي · أسماء · عبد الله بن أبي بكر · عامر بن فهيرة · ابن أريقط', labelEn: 'Hijrah Team', valueEn: 'Abu Bakr · Ali · Asma · Abdullah · Amir · Ibn Urayqit' },
    ],
    lessonsAr: [
      'ردّ النبي ﷺ أمانات قريش عبر علي بن أبي طالب رغم تآمرهم على قتله، إقراراً لمبدأ الأمانة المطلق.',
      'استعان النبي ﷺ بعبد الله بن أريقط — وكان على غير الإسلام — لخبرته وأمانته دليلاً في الصحراء.',
      'جمعت الهجرة بين أقصى درجات الأخذ بالأسباب والتخطيط السري وبين تمام التوكل على الله في غار ثور.',
    ],
    lessonsEn: [
      'Returning Quraysh’s entrusted valuables even while they plotted against him established absolute trustworthiness.',
      'Hiring Abdullah ibn Urayqit — a non-Muslim — for his expertise and reliability modeled pragmatic civic trust.',
      'The Hijrah united meticulous logistical planning with serene reliance on Allah in Cave Thawr.',
    ],
    sourceAr: 'سورة التوبة (٤٠)، صحيح البخاري (٣٩٠٥، ٣٩٠٦)، سيرة ابن هشام (٢/١٠٣–١٤٠)',
    sourceEn: 'Surah At-Tawbah (9:40), Sahih al-Bukhari (3905, 3906), Seerat Ibn Hisham',
    cardQuoteAr: '﴿إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾ — غار ثور، السنة الأولى للهجرة.',
    cardQuoteEn: '“When he said to his companion: Do not grieve; indeed Allah is with us.”',
    keywords: ['الهجرة', 'غار ثور', 'بيعة العقبة', 'مصعب بن عمير', 'اسماء', 'قباء', 'hijrah', 'thawr', 'aqabah'],
  },
  {
    id: 'madinah_charter',
    era: 'hijrah',
    yearLabelAr: 'السنة ١ هـ (٦٢٢–٦٢٣م)',
    yearLabelEn: '1 AH (622–623 CE)',
    titleAr: 'بناء المسجد النبوي والمؤاخاة وصحيفة المدينة الدستورية',
    titleEn: 'Al-Masjid an-Nabawi, Brotherhood & Constitution of Madinah',
    locationAr: 'المدينة المنورة',
    locationEn: 'Madinah al-Munawwarah',
    summaryAr:
      'بمجرد استقراره في المدينة، أرسى النبي ﷺ أربعة أسس عمرانية ودستورية لبناء أول دولة إسلامية راشدة:\n١) بناء المسجد النبوي الشريف على أرض اشتراها من غلامين يتيمين (سهل وسهيل) ليكون جامعةً للعلم ومركزاً للشورى والقضاء والعبادة، وإلى جواره «الصُّفة» لإيواء فقراء المهاجرين وطلاب العلم.\n٢) المؤاخاة الفعلية بين ٩٠ من المهاجرين والأنصار في دار أنس بن مالك، فذابت العصبيات القبلية وتحقق أعظم تكافل اقتصادي واجتماعي.\n٣) تأسيس «سوق المدينة» المستقل بلا احتكار ولا ضرائب جائرة لتحقيق الاستقلال الاقتصادي.\n٤) كتابة «صحيفة المدينة» (الوثيقة الدستورية) من نحو ٥٢ بنداً، نظّمت العلاقة بين المهاجرين والأنصار وقبائل اليهود على أساس المواطنة الواحدة، وحرية العقيدة («لليهود دينهم وللمسلمين دينهم»)، والدفاع المشترك عن المدينة، وردّ المظالم إلى القضاء العادل.',
    summaryEn:
      'Upon settling in Madinah, the Prophet established four foundational pillars: purchasing land to build Al-Masjid an-Nabawi (with Al-Suffah for learners), uniting Muhajirun and Ansar in historic brotherhood, founding an ethical tax-free marketplace, and drafting the 52-clause Constitution of Madinah guaranteeing religious freedom, civic justice, and collective defense.',
    dossierFacts: [
      { labelAr: 'بنود الصحيفة', valueAr: 'نحو ٥٢ بنداً دستورياً: المواطنة · حرية الدين · الدفاع المشترك · سيادة القضاء', labelEn: 'Charter Clauses', valueEn: '52 clauses: shared citizenship · religious freedom · joint defense · rule of law' },
      { labelAr: 'المؤسسات الأربع', valueAr: 'المسجد والصفّة · المؤاخاة · السوق الحر · الوثيقة الدستورية', labelEn: 'Four Institutions', valueEn: 'Mosque & Suffah · Brotherhood · Fair Market · Constitutional Charter' },
    ],
    lessonsAr: [
      'أقرّت صحيفة المدينة مبدأ الأمة السياسية الجامعة مع حفظ التعددية الدينية قبل الدساتير الحديثة بقرون.',
      'أرسى بناء السوق النبوي الحر مع عفة عبد الرحمن بن عوف («دلّني على السوق») أخلاقيات العمل والإنتاج.',
      'شُرع الأذان في السنة الأولى للهجرة برؤيا عبد الله بن زيد وموافقة عمر، فاختار النبي ﷺ بلالاً مؤذناً للإسلام.',
    ],
    lessonsEn: [
      'The Madinah Charter recognized pluralistic religious rights alongside shared civic responsibility centuries ahead of modern constitutions.',
      'Establishing a fair marketplace encouraged self-reliance and ethical commerce.',
      'The Adhan was legislated in year 1 AH, honoring Bilal ibn Rabah as Islam’s first caller to prayer.',
    ],
    sourceAr: 'صحيح البخاري (٣٩٠٦، ٣٩٣٢)، سيرة ابن هشام (٢/١٤٧–١٥٣)، زاد المعاد (٣/٥٩)',
    sourceEn: 'Sahih al-Bukhari (3906, 3932), Seerat Ibn Hisham, Zad al-Ma’ad',
    cardQuoteAr: '«إنهم أمة واحدة من دون الناس... ولليهود دينهم وللمسلمين دينهم» — من بنود صحيفة المدينة ١ هـ.',
    cardQuoteEn: '“They constitute one civic community... the Jews have their religion and the Muslims have theirs.” — Madinah Charter.',
    keywords: ['صحيفة المدينة', 'المؤاخاة', 'المسجد النبوي', 'الصفة', 'الاذان', 'constitution', 'brotherhood'],
  },
  {
    id: 'qiblah_ramadan',
    era: 'hijrah',
    yearLabelAr: 'شعبان ٢ هـ (٦٢٤م)',
    yearLabelEn: 'Sha’ban 2 AH (624 CE)',
    titleAr: 'تحويل القبلة وتشريع صيام رمضان والزكاة',
    titleEn: 'Change of the Qiblah & Legislation of Ramadan and Zakah',
    locationAr: 'المدينة المنورة — مسجد القبلتين',
    locationEn: 'Madinah — Masjid al-Qiblatayn',
    summaryAr:
      'صلى النبي ﷺ في المدينة نحو بيت المقدس ستة عشر أو سبعة عشر شهراً، وكان يقلب وجهه في السماء شوقاً إلى قبلة أبيه إبراهيم عليه السلام، فنزل قوله تعالى في شعبان من السنة الثانية للهجرة: ﴿فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ﴾، فاستدار المسلمون في صلاتهم نحو الكعبة المشرفة استجابةً فورية لأمر الله، وشهدت الآيات تميّز الأمة الإسلامية الوسطية الشاهدة على الناس.\n\nوفي الشهر نفسه فُرض صيام شهر رمضان المبارك ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ﴾ وفُرضت زكاة الفطر وفُصّلت مصارف الزكاة، فكان ذلك إيذاناً باكتمال البناء الروحي والاجتماعي للمجتمع المسلم قبيل المواجهة الكبرى في بدر.',
    summaryEn:
      'After 16–17 months of praying toward Jerusalem, Allah revealed Surah Al-Baqarah (2:144) turning the Qiblah toward the Ka’bah in Makkah. In the same month (Sha’ban 2 AH), the fast of Ramadan and Zakat al-Fitr were prescribed, completing the spiritual readiness of the community right before Badr.',
    dossierFacts: [
      { labelAr: 'الآية الفاصلة', valueAr: 'سورة البقرة (١٤٢–١٥٠) في الوسطية وتحويل القبلة', labelEn: 'Key Verses', valueEn: 'Surah Al-Baqarah (2:142–150)' },
      { labelAr: 'التشريعات المرافقة', valueAr: 'فرض صيام رمضان · زكاة الفطر · تشريع صلاة العيدين', labelEn: 'Legislation', valueEn: 'Ramadan fasting · Zakat al-Fitr · Eid prayers' },
    ],
    lessonsAr: [
      'أبرز تحويل القبلة معنى الطاعة المطلقة لله مع حفظ قدسية المسجد الأقصى قبلة المسلمين الأولى.',
      'ارتبط تشريع صيام رمضان والزكاة بتقوية الإرادة والتكافل قبيل أشد اختبارات الدولة الناشئة.',
    ],
    lessonsEn: [
      'The Qiblah shift demonstrated swift obedience while preserving the enduring sanctity of Al-Aqsa.',
      'Fasting and Zakah forged inner discipline and social solidarity ahead of decisive trials.',
    ],
    sourceAr: 'سورة البقرة (١٤٢–١٨٥)، صحيح البخاري (٤٠، ٣٩٩)، صحيح مسلم (٥٢٥)',
    sourceEn: 'Surah Al-Baqarah (2:142–185), Sahih al-Bukhari (40, 399), Sahih Muslim (525)',
    cardQuoteAr: '﴿وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ﴾ — سورة البقرة ١٤٣.',
    cardQuoteEn: '“Thus We have made you a balanced, just nation to be witnesses over humanity.” — Quran 2:143.',
    keywords: ['تحويل القبلة', 'القبلتين', 'فرض الصيام', 'رمضان', 'qiblah', 'ramadan'],
  },

  // =========================================================================
  // المجلد ٣: الغزوات والفتوحات الكبرى (٨ فصول ميدانية موثّقة)
  // =========================================================================
  {
    id: 'badr_battle',
    era: 'madinah',
    yearLabelAr: '١٧ رمضان ٢ هـ (٦٢٤م)',
    yearLabelEn: '17 Ramadan 2 AH (624 CE)',
    titleAr: 'غزوة بدر الكبرى — يوم الفرقان',
    titleEn: 'The Great Battle of Badr (Day of Criterion)',
    locationAr: 'آبار بدر — جنوب غرب المدينة بنحو ١٥٠ كم',
    locationEn: 'Wells of Badr, Southwest of Madinah',
    summaryAr:
      'أول مواجهة حاسمة بين دولة المدينة وقريش بعد أن استولت قريش على أموال المهاجرين في مكة. خرج النبي ﷺ في نحو ٣١٣–٣١٧ صحابياً ومعهم فرسان و٧٠ بعيراً فقط لاعتراض قافلة أبي سفيان، فلما أفلتت القافلة وأصرّ أبو جهل على المسير بجيش قريش (نحو ١٠٠٠ مقاتل و١٠٠ فرس و٦٠٠ درع) استشار النبي ﷺ أصحابه فتكلم أبو بكر وعمر والمقداد بن عمرو، ثم نطق سعد بن معاذ زعيم الأنصار بكلمته التاريخية في النصرة الكاملة.\n\nنزل النبي ﷺ على مشورة الحباب بن المنذر في التمركز عند أدنى ماء بدر للسيطرة على موارد المياه، ونظّم الجيش لأول مرة في تاريخ العرب بنظام «الصفوف» المحكم، وأنزل الله المطر ليلاً فتلبّدت الأرض تحت أقدام المسلمين ووحلت تحت أقدام قريش، وبات ﷺ يناجي ربه حتى نزل المدد الإلهي بالملائكة. انتهت المعركة بنصر مؤزر قُتل فيه ٧٠ من صناديد قريش (بينهم أبو جهل وعتبة وشيبة) وأُسر ٧٠، واستشهد ١٤ صحابياً، وجعل النبي ﷺ فداء الأسير المتعلم تعليم عشرة من صبيان المدينة القراءة والكتابة.',
    summaryEn:
      'Facing a Qurayshi force of ~1,000 armed fighters with ~313 lightly equipped believers, the Prophet held Shura with both Muhajirun and Ansar, adopted al-Hubab ibn al-Mundhir’s tactical water-control positioning, organized disciplined battle ranks, prayed fervently until divine aid arrived, and won a decisive victory — ransoming literate captives by teaching Madinan children to read and write.',
    dossierFacts: [
      { labelAr: 'توازن القوى', valueAr: 'المسلمون: ٣١٣–٣١٧ (فرسان) · قريش: ١٠٠٠ مقاتل (١٠٠ فرس)', labelEn: 'Forces Balance', valueEn: 'Muslims: ~313 (2 horses) · Quraysh: ~1,000 (100 horses)' },
      { labelAr: 'الخطة الميدانية', valueAr: 'شورى الحباب بن المنذر في آبار الماء + قتال الصفوف المنضبط', labelEn: 'Field Strategy', valueEn: 'Water-well control (Al-Hubab’s counsel) + unified rank formation' },
      { labelAr: 'النتائج والتوثيق', valueAr: '٧٠ قتيلاً و٧٠ أسيراً من قريش · ١٤ شهيداً · نزلت فيها سورة الأنفال', labelEn: 'Outcome & Source', valueEn: '70 Quraysh slain, 70 captured · 14 martyrs · Surah Al-Anfal revealed' },
    ],
    lessonsAr: [
      'أرست مشورة الحباب بن المنذر التفريق الشرعي الدقيق بين الوحي المنزل وبين الرأي البشري والخبرة الميدانية.',
      'أدخلت بدر نظام الصفوف والانضباط التكتيكي بدل الكرّ والفرّ العشوائي السائد في الجاهلية.',
      'سبق الإسلام العالم بجعل محو الأمية وتعليم الصبيان القراءة والكتابة فداءً لأسرى الحرب.',
    ],
    lessonsEn: [
      'Al-Hubab’s counsel distinguished clearly between divine revelation and human tactical judgment.',
      'Badr introduced disciplined rank formation replacing chaotic pre-Islamic skirmishing.',
      'Ransoming war captives through teaching literacy remains a historic milestone in civilization.',
    ],
    sourceAr: 'سورة الأنفال (كاملة)، صحيح البخاري (٣٩٥١–٤٠٠٩ كتاب المغازي)، صحيح مسلم (١٧٦٣)، سيرة ابن هشام',
    sourceEn: 'Surah Al-Anfal, Sahih al-Bukhari (Book of Maghazi), Sahih Muslim (1763), Ibn Hisham',
    cardQuoteAr: '«يا رسول الله، أهذا منزل أنزلكه الله أم هو الرأي والحرب والمكيدة؟» — الحباب بن المنذر يوم بدر.',
    cardQuoteEn: '“O Messenger of Allah, is this position by revelation, or by judgment and strategy?” — Al-Hubab at Badr.',
    keywords: ['بدر', 'غزوة بدر', 'يوم الفرقان', 'الحباب', 'سعد بن معاذ', 'ابو جهل', 'badr'],
  },
  {
    id: 'uhud_battle',
    era: 'madinah',
    yearLabelAr: '٧ شوال ٣ هـ (٦٢٥م)',
    yearLabelEn: '7 Shawwal 3 AH (625 CE)',
    titleAr: 'غزوة أُحُد وتداعياتها في حمراء الأسد',
    titleEn: 'Battle of Uhud & Rapid Recovery at Hamra al-Asad',
    locationAr: 'جبل أُحُد — شمال المدينة المنورة',
    locationEn: 'Mount Uhud, North of Madinah',
    summaryAr:
      'زحفت قريش بثلاثة آلاف مقاتل و٢٠٠ فارس و٧٠٠ درع بقيادة أبي سفيان وخالد بن الوليد للثأر ليوم بدر. استشار النبي ﷺ أصحابه فنزل على رأي الأغلبية بالخروج لملاقاتهم، ثم انخذل عبد الله بن أبيّ بثلث الجيش (٣٠٠ منافق) فثبت المسلمون في ٧٠٠ مقاتل. وضع النبي ﷺ خطة عبقرية بجعل جبل أُحد خلف ظهره ووضع ٥٠ رامياً على جبل الرماة (عينين) بقيادة عبد الله بن جبير بأمر قاطع ألا يبرحوه في نصر أو هزيمة.\n\nتحقق النصر الكاسح للمسلمين في الجولة الأولى، غير أن أربعين رامياً ظنوا انتهاء القتال فنزلوا لجمع الغنائم رغم تذكير أميرهم، فاغتنم خالد بن الوليد الثغرة والتفّ بفرسانه من خلف الجبل فاضطربت الصفوف. ثبت النبي ﷺ في قلب الميدان وكُسرت رباعيته وشُجّ وجهه الشريف، ودافع عنه أبو دجانة وطلحة بن عبيد الله ونسيبة بنت كعب (أم عمارة)، واستُشهد سبعون صحابياً يتقدمهم سيد الشهداء حمزة بن عبد المطلب ومصعب بن عمير. وفي صبيحة اليوم التالي خرج النبي ﷺ بجرحى أُحد إلى «حمراء الأسد» لردع قريش وإحباط أي عودة للمدينة، ونزلت ستون آية من سورة آل عمران تحلل أسباب المحنة وتُثني على رفقه ﷺ.',
    summaryEn:
      'With 700 fighters after 300 hypocrites withdrew, the Prophet anchored his flank against Mount Uhud and stationed 50 archers under Abdullah ibn Jubayr to guard the rear pass. Initial Muslim victory reversed when most archers left their post, allowing Khalid ibn al-Walid’s cavalry to flank them. Seventy companions — including Hamzah and Mus’ab — attained martyrdom; the next morning the Prophet led the wounded force to Hamra al-Asad to deter Quraysh’s return.',
    dossierFacts: [
      { labelAr: 'توازن القوى', valueAr: 'المسلمون: ٧٠٠ مقاتل (بعد انسحاب ٣٠٠ منافق) · قريش: ٣٠٠٠ مقاتل و٢٠٠ فارس', labelEn: 'Forces Balance', valueEn: 'Muslims: 700 (after 300 withdrew) · Quraysh: 3,000 (200 cavalry)' },
      { labelAr: 'نقطة التحول الميدانية', valueAr: 'ترك ٤٠ رامياً لجبل عينين والتفاف فرسان خالد بن الوليد', labelEn: 'Turning Point', valueEn: '40 archers leaving the rear pass, enabling cavalry flanking' },
      { labelAr: 'الشهداء والتوثيق', valueAr: '٧٠ شهيداً (حمزة، مصعب، عبد الله بن جبير) · آل عمران (١٢١–١٧٩)', labelEn: 'Casualties & Text', valueEn: '70 martyrs (Hamzah, Mus’ab, Ibn Jubayr) · Aal-Imran 3:121–179' },
    ],
    lessonsAr: [
      'أثبتت أُحد أن سنن النصر الميدانية لا تحابي أحداً، وأن مخالفة أمر واحد في ثغر استراتيجي تغيّر موازين المعركة.',
      'كشفت الغزوة عن بطولة نساء الصحابة في الميدان مثل نسيبة بنت كعب رضي الله عنها في الدفاع المباشر عن النبي ﷺ.',
      'أظهر الخروج الفوري إلى حمراء الأسد في اليوم التالي عبقرية القيادة النفسية والعسكرية في استعادة المبادرة.',
    ],
    lessonsEn: [
      'Uhud demonstrated that universal laws of discipline apply strictly — abandoning one strategic post can reverse victory.',
      'Highlighted the courage of companion women such as Nusaybah bint Ka’b defending the Prophet directly.',
      'Marching to Hamra al-Asad the very next day showed decisive strategic initiative after a setback.',
    ],
    sourceAr: 'سورة آل عمران (١٢١–١٧٩)، صحيح البخاري (٣٠٣٩، ٤٠٤٣)، زاد المعاد (٣/١٩٠–٢٣٠)',
    sourceEn: 'Surah Aal-Imran (3:121–179), Sahih al-Bukhari (3039, 4043), Zad al-Ma’ad',
    cardQuoteAr: '﴿فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ﴾ — آل عمران ١٥٩.',
    cardQuoteEn: '“By mercy from Allah, you were gentle with them.” — Surah Aal-Imran 3:159.',
    keywords: ['احد', 'غزوة احد', 'الرماة', 'حمزة', 'حمراء الاسد', 'نسيبة', 'uhud'],
  },
  {
    id: 'khandaq_battle',
    era: 'madinah',
    yearLabelAr: 'شوال ٥ هـ (٦٢٧م)',
    yearLabelEn: 'Shawwal 5 AH (627 CE)',
    titleAr: 'غزوة الأحزاب (الخندق) وتحصين المدينة المنورة',
    titleEn: 'Battle of the Trench (Al-Ahzab) & Strategic Defense',
    locationAr: 'الحد الشمالي للمدينة المنورة',
    locationEn: 'Northern Perimeter of Madinah',
    summaryAr:
      'نجح زعماء بني النضير في تأليب أكبر تحالف عسكري عرفته الجزيرة العربية ضد المدينة: قريش وغطفان وسليم وبنو أسد، فزحفوا في عشرة آلاف مقاتل بقيادة أبي سفيان لاستئصال الإسلام. بعد دراسة تضاريس المدينة المحصّنة بالحرات الشرقية والغربية والبساتين الجنوبية، اقترح سلمان الفارسي حفر خندق عريض في الجهة الشمالية المكشوفة — وهي خطة لم تعهدها العرب من قبل.\n\nشارك النبي ﷺ ثلاثة آلاف صحابي في الحفر ستة أيام في برد وجوع شديدين، وقسّم لكل عشرة رجال أربعين ذراعاً، ولما اعترضت صخرة صماء ضربها ﷺ ثلاث ضربات بشّر معها بفتح الشام وفارس واليمن. دام الحصار نحو شهر، واشتد الكرب حين نقض بنو قريظة عهدهم من داخل المدينة فصوّره القرآن: ﴿وَبَلَغَتِ الْقُلُوبُ الْحَنَاجِرَ﴾. ثم أدار النبي ﷺ المعركة الاستخباراتية عبر نعيم بن مسعود فزرع الشك بين الأحزاب، وأرسل الله ريح الصبا العاصفة فقلعت خيامهم وشتّتت شملهم، فقال ﷺ: «الآن نغزوهم ولا يغزوننا».',
    summaryEn:
      'Confronting a 10,000-strong coalition, the Prophet adopted Salman al-Farisi’s unprecedented trench defense across Madinah’s open northern flank, digging alongside 3,000 companions for six days. Enduring a month-long siege and internal betrayal by Banu Qurayzah, diplomatic intelligence via Nu’aym ibn Mas’ud and a fierce divinely sent wind broke the coalition permanently.',
    dossierFacts: [
      { labelAr: 'توازن القوى', valueAr: 'المسلمون: ٣٠٠٠ مقاتل · الأحزاب المتحالفة: ١٠,٠٠٠ مقاتل', labelEn: 'Forces Balance', valueEn: 'Muslims: 3,000 · Allied Coalition: 10,000' },
      { labelAr: 'التكتيك المبتكر', valueAr: 'حفر الخندق (مشورة سلمان الفارسي) + اختراق التحالف (نعيم بن مسعود)', labelEn: 'Strategic Innovation', valueEn: 'Defensive trench (Salman) + coalition disruption (Nu’aym ibn Mas’ud)' },
      { labelAr: 'النتيجة الاستراتيجية', valueAr: 'تحوّل المبادرة نهائياً لصالح المدينة («الآن نغزوهم ولا يغزوننا»)', labelEn: 'Strategic Shift', valueEn: 'Permanent shift from defense to strategic initiative' },
    ],
    lessonsAr: [
      'أقرّت الغزوة الاستفادة من الخبرات الهندسية والعسكرية العالمية (الخندق الفارسي) متى حققت المصلحة الشرعية.',
      'أظهرت قدرة القيادة النبوية على الجمع بين الصمود الميداني والعمل الاستخباراتي السلمي لفضّ التحالفات بلا دماء.',
      'تُعدّ الأحزاب نقطة التحول العسكرية التي أنهت قدرة قريش على تهديد المدينة إلى الأبد.',
    ],
    lessonsEn: [
      'Validated adopting beneficial technical and defensive innovations from any culture.',
      'Demonstrated combining physical resilience with strategic diplomacy to fracture hostile coalitions.',
      'Marked the decisive turning point ending Quraysh’s offensive threat against Madinah.',
    ],
    sourceAr: 'سورة الأحزاب (٩–٢٥)، صحيح البخاري (٤١٠١–٤١١٠)، سيرة ابن هشام (٣/٢٢٤–٢٤٧)',
    sourceEn: 'Surah Al-Ahzab (33:9–25), Sahih al-Bukhari (4101–4110), Seerat Ibn Hisham',
    cardQuoteAr: '«الآن نغزوهم ولا يغزوننا، نحن نسير إليهم» — صحيح البخاري ٤١١٠.',
    cardQuoteEn: '“From now on we will take the initiative, and they will not march against us.” — Sahih al-Bukhari.',
    keywords: ['الخندق', 'الاحزاب', 'سلمان الفارسي', 'نعيم بن مسعود', 'khandaq', 'trench', 'ahzab'],
  },
  {
    id: 'hudaybiyyah',
    era: 'madinah',
    yearLabelAr: 'ذو القعدة ٦ هـ (٦٢٨م)',
    yearLabelEn: 'Dhul-Qi’dah 6 AH (628 CE)',
    titleAr: 'صلح الحديبية وبيعة الرضوان ومراسلة الملوك',
    titleEn: 'Treaty of Al-Hudaybiyyah, Pledge of Ridwan & Letters to Rulers',
    locationAr: 'الحديبية — غرب مكة المكرمة',
    locationEn: 'Al-Hudaybiyyah, West of Makkah',
    summaryAr:
      'خرج النبي ﷺ معتمراً مُحرِماً في ١٤٠٠ صحابي لا يريد حرباً، فلما صدّته قريش عن البيت أرسل عثمان بن عفان للتفاوض، وشاعت إشاعة مقتله فبايع الصحابة تحت الشجرة «بيعة الرضوان» التي رضي الله عن أهلها في القرآن. ثم جاء سهيل بن عمرو للتفاوض، فأبرم النبي ﷺ هدنةً عشر سنوات بدت بنودها في الظاهر شاقة على بعض الصحابة — ومنهم عمر بن الخطاب — غير أن الوحي نزل في طريق العودة واصفاً إياها بقوله: ﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا﴾.\n\nوبمشورة أم المؤمنين أم سلمة رضي الله عنها، بادر النبي ﷺ بنحر هديه وحلق رأسه فتبعه الصحابة جميعاً في مشهد يبرز حكمة الشورى الأسرية. وأثمرت الهدنة ثمرة غير مسبوقة: اعترفت قريش رسمياً بدولة المدينة طرفاً نداً، وأرسل النبي ﷺ رسائله إلى هرقل وكسرى والمقوقس والنجاشي، ودخل في الإسلام خلال عامين فقط أكثر مما دخل فيه طوال ثمانية عشر عاماً، وأسلم فيها خالد بن الوليد وعمرو بن العاص وعثمان بن طلحة.',
    summaryEn:
      'Leading 1,400 unarmed pilgrims for Umrah, the Prophet received the Pledge of Ridwan under the tree and negotiated a ten-year truce with Quraysh. Named a “Clear Victory” in Surah Al-Fath, the peace secured formal diplomatic recognition, enabled letters to world rulers (Heraclius, Chosroes, Muqawqis, Negus), and doubled the Muslim community within two years.',
    dossierFacts: [
      { labelAr: 'العدد والسياق', valueAr: '١٤٠٠ معتمر محرِم · بيعة الرضوان تحت الشجرة · هدنة ١٠ سنوات', labelEn: 'Scale & Context', valueEn: '1,400 pilgrims · Pledge of Ridwan · 10-year peace accord' },
      { labelAr: 'الثمرة التاريخية', valueAr: 'عالمية الدعوة ومراسلة الملوك وإسلام خالد وعمرو بن العاص', labelEn: 'Historic Impact', valueEn: 'Global diplomatic letters; conversion of Khalid & Amr ibn al-As' },
    ],
    lessonsAr: [
      'قال الإمام الزهري: «ما فُتح في الإسلام فتح قبله كان أعظم منه؛ إذ اختلط الناس وتكلموا في الإسلام فلم يبق ذو عقل إلا دخل فيه».',
      'أبرزت مشورة أم سلمة رضي الله عنها القيادة بالقدوة العملية قبل الأمر اللفظي.',
      'رسّخت الحديبية فقه المعاهدات الدولية والوفاء الدقيق بالشروط ولو في ظاهرها مشقة.',
    ],
    lessonsEn: [
      'Imam al-Zuhri noted no earlier opening matched Hudaybiyyah because peaceful dialogue opened hearts across Arabia.',
      'Umm Salamah’s counsel demonstrated leadership by silent practical example.',
      'Established rigorous Islamic treaty jurisprudence and honoring international covenants.',
    ],
    sourceAr: 'سورة الفتح (كاملة)، صحيح البخاري (٢٧٣١، ٤١٨٠)، صحيح مسلم (١٧٨٣)',
    sourceEn: 'Surah Al-Fath, Sahih al-Bukhari (2731, 4180), Sahih Muslim (1783)',
    cardQuoteAr: '﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا﴾ — وصف القرآن الكريم لصلح الحديبية.',
    cardQuoteEn: '“Indeed, We have granted you a clear victory.” — Surah Al-Fath 48:1.',
    keywords: ['الحديبية', 'صلح الحديبية', 'بيعة الرضوان', 'ام سلمة', 'رسائل الملوك', 'hudaybiyyah', 'treaty'],
  },
  {
    id: 'khaybar_battle',
    era: 'madinah',
    yearLabelAr: 'محرم ٧ هـ (٦٢٨م)',
    yearLabelEn: 'Muharram 7 AH (628 CE)',
    titleAr: 'غزوة خيبر وتأمين الجبهة الشمالية ونظام المزارعة',
    titleEn: 'Expedition of Khaybar & Equitable Agricultural Covenant',
    locationAr: 'حصون خيبر — شمال المدينة بنحو ١٦٥ كم',
    locationEn: 'Fortresses of Khaybar, North of Madinah',
    summaryAr:
      'بعد أن أمّن النبي ﷺ الجبهة الجنوبية بصلح الحديبية، اتجه في ١٤٠٠ من أهل بيعة الرضوان إلى خيبر — المعقل المحصّن الذي انطلق منه تحريض الأحزاب ضد المدينة — لحسم التهديد الشمالي. افتتح المسلمون حصون النطاة والشق حصناً بعد حصن، وعند حصن القموص المنيع قال النبي ﷺ كلمته الخالدة: «لأعطينّ الراية غداً رجلاً يحب الله ورسوله ويحبه الله ورسوله، يفتح الله على يديه»، فدعا علي بن أبي طالب رضي الله عنه فتفل في عينيه الرمدتين فبرأتا لوقتهما وفتح الله على يديه الحصن.\n\nوعقب الفتح قدِم جعفر بن أبي طالب ومهاجرو الحبشة فقال ﷺ: «ما أدري بأيهما أنا أسرّ: بفتح خيبر أم بقدوم جعفر». ثم أقرّ النبي ﷺ أهل خيبر على زراعة أراضيهم وبساتينهم بشطر ما يخرج منها من ثمر أو زرع، مع بعث عبد الله بن رواحة ليخرص الثمار بأعلى درجات النزاهة والعدل حتى شهد له أهل خيبر بقولهم: «بهذا قامت السماوات والأرض».',
    summaryEn:
      'With the southern flank secured by Hudaybiyyah, 1,400 veterans of Ridwan neutralized the hostile coalition base at Khaybar. After handing the banner to Ali ibn Abi Talib for the decisive breakthrough, the Prophet welcomed returning Abyssinian emigrants led by Ja’far and instituted an equitable sharecropping covenant audited justly by Abdullah ibn Rawahah.',
    dossierFacts: [
      { labelAr: 'الجيش والقيادة', valueAr: '١٤٠٠ من أهل الحديبية · راية الحسم لعلي بن أبي طالب رضي الله عنه', labelEn: 'Force & Banner', valueEn: '1,400 Ridwan veterans · Decisive banner entrusted to Ali ibn Abi Talib' },
      { labelAr: 'الفقه الاقتصادي', valueAr: 'إقرار عقد المزارعة بالشطر وإرسال عبد الله بن رواحة للخرص العادل', labelEn: 'Economic Precedent', valueEn: 'Equitable sharecropping agreement audited by Abdullah ibn Rawahah' },
    ],
    lessonsAr: [
      'أسّست معاملة أهل خيبر باباً كاملاً في الفقه الإسلامي لأحكام المزارعة والمساقاة وعقود الأمان.',
      'ضرب عبد الله بن رواحة مثلاً خالداً في نزاهة التقدير الضريبي حين رفض الرشوة وأقام العدل التام.',
      'نهى النبي ﷺ في خيبر عن أكل لحوم الحمر الأهلية وعن نكاح المتعة وأرسى أحكام الغنائم.',
    ],
    lessonsEn: [
      'Established foundational Islamic juristic rules on sharecropping (muzara’ah) and fair post-conflict administration.',
      'Abdullah ibn Rawahah’s incorruptible harvest assessment earned admiration even from the residents of Khaybar.',
      'Several definitive legal rulings on lawful foods and equitable distribution were established at Khaybar.',
    ],
    sourceAr: 'صحيح البخاري (٤٢٠٦–٤٢٤٠)، صحيح مسلم (٢٤٠٦)، زاد المعاد (٣/٣٢٢–٣٤٨)',
    sourceEn: 'Sahih al-Bukhari (4206–4240), Sahih Muslim (2406), Zad al-Ma’ad',
    cardQuoteAr: '«لأعطينّ الراية غداً رجلاً يحب الله ورسوله ويحبه الله ورسوله» — متفق عليه يوم خيبر.',
    cardQuoteEn: '“Tomorrow I shall give the banner to one who loves Allah and His Messenger.” — At Khaybar.',
    keywords: ['خيبر', 'غزوة خيبر', 'علي بن ابي طالب', 'عبد الله بن رواحة', 'المزارعة', 'khaybar'],
  },
  {
    id: 'mutah_expedition',
    era: 'madinah',
    yearLabelAr: 'جمادى الأولى ٨ هـ (٦٢٩م)',
    yearLabelEn: 'Jumada al-Ula 8 AH (629 CE)',
    titleAr: 'غزوة مؤتة وعبقرية الانسحاب التكتيكي لخالد بن الوليد',
    titleEn: 'Battle of Mu’tah & Khalid ibn al-Walid’s Tactical Mastery',
    locationAr: 'مؤتة — جنوب الشام (الأردن اليوم)',
    locationEn: 'Mu’tah — Southern Levant (Modern Jordan)',
    summaryAr:
      'انطلقت سرية مؤتة (٣٠٠٠ مقاتل) ردّاً على انتهاك قانون السفراء بقتل الحارث بن عمير الأزدي رسول النبي ﷺ إلى بصرى الشام. نظّم النبي ﷺ تسلسل القيادة قبل الانطلاق: زيد بن حارثة، فإن أُصيب فجعفر بن أبي طالب، فإن أُصيب فعبد الله بن رواحة. فوجئ الجيش بحشد هائل من الروم والغساسنة قُدّر بمائتي ألف مقاتل، فاستُشهد القادة الثلاثة على التوالي في مشهد بطولي نقله النبي ﷺ لأصحابه على منبر المدينة بالوحي في حينه.\n\nفتسلّم الراية خالد بن الوليد رضي الله عنه — وكان حديث عهد بالإسلام — فتكسرت في يده تسعة أسياف، ثم ابتكر في الصباح خطة خداع تكتيكي بارعة: بدّل الميمنة بالميسرة والمقدمة بالمؤخرة وأثار غباراً كثيفاً ليوهم الروم بوصول مدد ضخم، فاستطاع سحب الجيش المسلم بأقل خسائر ممكنة (١٢ شهيداً فقط). وسماه النبي ﷺ يومئذ «سيف الله المسلول»، واعتبر عودتهم كرّاً استراتيجياً محفوظاً.',
    summaryEn:
      'Sent in response to the unlawful killing of a diplomatic envoy, 3,000 Muslims encountered a vast Byzantine-Ghassanid host at Mu’tah. After the three designated commanders — Zayd, Ja’far, and Ibn Rawahah — fell heroically, Khalid ibn al-Walid reorganized the wings overnight to simulate massive reinforcements and executed a masterful strategic withdrawal with only 12 martyrs, earning the title “Drawn Sword of Allah.”',
    dossierFacts: [
      { labelAr: 'توازن القوى', valueAr: 'المسلمون: ٣٠٠٠ مقاتل · الروم وحلفاؤهم: جيش جرار في حدود الشام', labelEn: 'Forces Balance', valueEn: 'Muslims: 3,000 · Vast Byzantine-Ghassanid Coalition' },
      { labelAr: 'تسلسل القيادة', valueAr: 'زيد بن حارثة ← جعفر بن أبي طالب ← عبد الله بن رواحة ← خالد بن الوليد', labelEn: 'Command Chain', valueEn: 'Zayd → Ja’far → Ibn Rawahah → Khalid ibn al-Walid' },
    ],
    lessonsAr: [
      'أرسى النبي ﷺ في وصيته لجيش مؤتة أسمى أخلاقيات الحرب: لا تقتلوا امرأة ولا صغيراً ولا كبيراً فانياً ولا تقطعوا شجراً ولا تهدموا بناءً.',
      'أثبتت قيادة خالد بن الوليد أن الحفاظ على الأرواح بالانسحاب المنظّم عند اختلال الموازين شجاعة وحكمة وليس فراراً.',
      'مهّدت مؤتة للوعي الاستراتيجي على حدود الشام وكسرت هيبة الإمبراطورية الرومانية.',
    ],
    lessonsEn: [
      'The Prophet’s directives at Mu’tah codified strict humanitarian protections for civilians, elders, trees, and buildings.',
      'Khalid’s disciplined withdrawal proved that preserving lives through tactical brilliance is supreme courage.',
      'Mu’tah demonstrated the resilience of the young state at the northern frontier.',
    ],
    sourceAr: 'صحيح البخاري (٤٢٦١–٤٢٦٦)، سيرة ابن هشام (٤/١٥–٣٠)، البداية والنهاية لابن كثير',
    sourceEn: 'Sahih al-Bukhari (4261–4266), Seerat Ibn Hisham, Al-Bidayah wan-Nihayah',
    cardQuoteAr: '«حتى أخذ الراية سيف من سيوف الله حتى فتح الله عليهم» — صحيح البخاري ٤٢٦٢.',
    cardQuoteEn: '“Then a Sword among the Swords of Allah took the banner until Allah granted them deliverance.”',
    keywords: ['مؤتة', 'غزوة مؤتة', 'خالد بن الوليد', 'جعفر الطيار', 'زيد بن حارثة', 'mutah'],
  },
  {
    id: 'conquest_makkah',
    era: 'madinah',
    yearLabelAr: '٢٠ رمضان ٨ هـ (٦٣٠م)',
    yearLabelEn: '20 Ramadan 8 AH (630 CE)',
    titleAr: 'فتح مكة الأعظم — يوم المرحمة والعفو العام',
    titleEn: 'The Peaceful Conquest of Makkah & General Amnesty',
    locationAr: 'مكة المكرمة — المسجد الحرام',
    locationEn: 'Makkah al-Mukarramah — Sacred Mosque',
    summaryAr:
      'لما نقضت قريش صلح الحديبية بإعانة بني بكر على خزاعة حلفاء المسلمين في الحرم، حشد النبي ﷺ عشرة آلاف مقاتل في سرية تامة («اللهم خذ العيون والأخبار عن قريش حتى نبغتها في بلادها») لحقن الدماء وتفادي القتال داخل البلد الحرام. وبإسلام أبي سفيان قبيل الدخول أعلن النبي ﷺ قواعد الأمان الأربعة: من دخل دار أبي سفيان فهو آمن، ومن أغلق بابه فهو آمن، ومن دخل المسجد فهو آمن.\n\nدخل ﷺ مكة على ناقته القصواء مطأطئاً رأسه تواضعاً لله حتى كادت ذؤابة لحيته تمسّ رحله وهو يتلو سورة الفتح، ولمّا قال سعد بن عبادة «اليوم يوم الملحمة» صحّحه النبي ﷺ فوراً: «بل اليوم يوم المرحمة». طاف بالبيت وحطّم ٣٦٠ صنماً حول الكعبة وهو يتلو ﴿وَقُلْ جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ﴾، وردّ مفتاح الكعبة لأمينها عثمان بن طلحة تلاوةً لقوله تعالى ﴿إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا﴾، ثم وقف على باب الكعبة مخاطباً من أخرجوه وآذوه: «ما تظنون أني فاعل بكم؟» قالوا: أخ كريم وابن أخ كريم، فقال كلمته الخالدة: «اذهبوا فأنتم الطلقاء»، وأمر بلالاً فأذّن فوق ظهر الكعبة.',
    summaryEn:
      'After Quraysh breached the Hudaybiyyah truce, the Prophet marched in complete secrecy with 10,000 companions to avoid bloodshed. Entering Makkah bowed low in humility reciting Surah Al-Fath, he declared it “the Day of Mercy,” cleared 360 idols around the Ka’bah, returned the Ka’bah’s key to its rightful custodian Uthman ibn Talhah, proclaimed a sweeping amnesty (“Go, for you are free”), and had Bilal call Adhan atop the Ka’bah.',
    dossierFacts: [
      { labelAr: 'قوة الفتح السلمي', valueAr: '١٠,٠٠٠ مقاتل دخلوا من أربعة محاور بحقن شبه تام للدماء', labelEn: 'Peaceful Entry', valueEn: '10,000 companions entering from four axes virtually bloodlessly' },
      { labelAr: 'القرارات التاريخية', valueAr: 'يوم المرحمة · العفو العام (الطلقاء) · رد مفتاح الكعبة لعثمان بن طلحة · أذان بلال', labelEn: 'Historic Decrees', valueEn: 'Day of Mercy · General Amnesty · Key returned · Bilal’s Adhan' },
    ],
    lessonsAr: [
      'أحبطت السرية التامة والحشد السلمي أي مقاومة مسلحة، ففتحت مكة بأقل احتكاك ممكن في التاريخ العسكري.',
      'شكّل ردّ مفتاح الكعبة لعثمان بن طلحة بعد إسلامه تطبيقاً عملياً للعدل المؤسسي وعدم مصادرة الحقوق.',
      'حوّل العفو العام خصوم عشرين عاماً إلى قادة مخلصين في بناء الدولة الإسلامية.',
    ],
    lessonsEn: [
      'Secrecy and overwhelming peaceful entry achieved the conquest virtually without bloodshed.',
      'Returning the Ka’bah’s keys to Uthman ibn Talhah institutionalized justice and property rights.',
      'General amnesty transformed twenty-year adversaries into devoted citizens and leaders.',
    ],
    sourceAr: 'سورة النصر، صحيح البخاري (٤٢٧٦–٤٣٠٣)، صحيح مسلم (١٧٨٠)، سيرة ابن هشام (٤/٣١–٦٥)',
    sourceEn: 'Surah An-Nasr, Sahih al-Bukhari (4276–4303), Sahih Muslim (1780), Ibn Hisham',
    cardQuoteAr: '«اليوم يوم المرحمة... اذهبوا فأنتم الطلقاء» — فتح مكة ٢٠ رمضان ٨ هـ.',
    cardQuoteEn: '“Today is the Day of Mercy... Go, for you are free.” — Conquest of Makkah.',
    keywords: ['فتح مكة', 'فتح مكه', 'الطلقاء', 'يوم المرحمة', 'مفتاح الكعبة', 'conquest', 'makkah'],
  },
  {
    id: 'hunayn_tabuk',
    era: 'madinah',
    yearLabelAr: 'شوال ٨ هـ – رجب ٩ هـ',
    yearLabelEn: 'Shawwal 8 AH – Rajab 9 AH',
    titleAr: 'غزوة حُنين والطائف وغزوة تبوك (جيش العسرة)',
    titleEn: 'Hunayn, Ta’if & The Expedition of Tabuk',
    locationAr: 'وادي حُنين والطائف · تبوك (شمال الجزيرة)',
    locationEn: 'Hunayn & Ta’if · Tabuk (Northern Arabia)',
    summaryAr:
      'بعد فتح مكة بشهر واحد، حشدت هوازن وثقيف عشرين ألف مقاتل مع نسائهم وأموالهم بقيادة مالك بن عوف، فخرج المسلمون في ١٢,٠٠٠ مقاتل فقال بعضهم: «لن نُغلب اليوم من قلة». ولما وقعوا في كمين وادي حُنين تفرّق كثير من الجيش، فثبت النبي ﷺ في قلب المعركة على بغلته وهو ينادي: «أنا النبي لا كذب، أنا ابن عبد المطلب»، وأمر عمه العباس فنادى أصحاب السمرة والأنصار، فتراجعوا بصدق وقلب الله الميزان نصراً مؤزراً. وفي توزيع الغنائم ألّف قلوب حديثي العهد بالإسلام، فطمأن الأنصار بخطبته المؤثرة: «ألا ترضون أن يرجع الناس بالشاة والبعير وترجعون برسول الله إلى رحالكم؟».\n\nوفي رجب من السنة التاسعة هـ، وصلت أنباء تحشد الروم على تخوم الشام، فخرج النبي ﷺ في أشد أوقات الحر والجدب في «جيش العسرة» (٣٠,٠٠٠ مقاتل)، وفيها تنافس الصحابة في الإنفاق: جاء أبو بكر بماله كله، وعمر بنصف ماله، وجهّز عثمان بن عفان ثلث الجيش بتسعمائة بعير ومائة فرس وألف دينار. وصل الجيش إلى تبوك فأقام بها عشرين ليلة بلا قتال بعد انسحاب الروم، وعقد معاهدات أمان مع أيلة وأذرح ودومة الجندل، ونزلت سورة التوبة بتمحيص الصف وتوبة الثلاثة الذين خُلّفوا (كعب بن مالك وصاحباه).',
    summaryEn:
      'At Hunayn, 12,000 Muslims learned not to rely on sheer numbers; after an initial ambush, the Prophet’s steadfastness rallied the Ansar to decisive victory. Months later in scorching heat, 30,000 believers marched ~700 km to Tabuk — financed by extraordinary generosity from Abu Bakr, Umar, and Uthman — securing Arabia’s northern frontier peacefully without combat.',
    dossierFacts: [
      { labelAr: 'حُنين (٨ هـ)', valueAr: '١٢,٠٠٠ مسلم مقابل هوازن وثقيف · نزلت فيها سورة التوبة (٢٥–٢٦)', labelEn: 'Hunayn (8 AH)', valueEn: '12,000 Muslims vs. Hawazin & Thaqif · Surah At-Tawbah 9:25–26' },
      { labelAr: 'تبوك (٩ هـ)', valueAr: '٣٠,٠٠٠ مقاتل · مسيرة ٧٠٠ كم في الحر · تأمين الشمال بلا قتال', labelEn: 'Tabuk (9 AH)', valueEn: '30,000 troops · 700 km summer march · peaceful northern treaties' },
    ],
    lessonsAr: [
      'أصلت حُنين قاعدة التوازن الإيماني: الأخذ الكامل بالأسباب مع التبرؤ من الغرور بالكثرة المادية.',
      'أبرزت خطبة النبي ﷺ في الأنصار بالجعرانة أسمى فقه في تأليف القلوب وحفظ مكانة السابقين.',
      'أثبتت تبوك — وهي آخر غزوات النبي ﷺ — قدرة الدولة الإسلامية على الردع الاستراتيجي والتماسك في أقصى ظروف العسرة.',
    ],
    lessonsEn: [
      'Hunayn established balanced reliance: prepare thoroughly while never growing arrogant over numbers.',
      'The Prophet’s tender reassurance to the Ansar remains a masterclass in leadership empathy.',
      'Tabuk — the Prophet’s final expedition — projected peaceful deterrence across northern Arabia.',
    ],
    sourceAr: 'سورة التوبة (٢٥، ١١٧–١١٨)، صحيح البخاري (٤٣١٥–٤٤٢٥)، صحيح مسلم (١٠٦١، ٢٧٦٩)',
    sourceEn: 'Surah At-Tawbah (9:25, 117–118), Sahih al-Bukhari (4315–4425), Sahih Muslim',
    cardQuoteAr: '«ألا ترضون يا معشر الأنصار أن يذهب الناس بالشاة والبعير وترجعون برسول الله إلى رحالكم؟» — متفق عليه.',
    cardQuoteEn: '“Are you not pleased that others return with sheep and camels while you return home with the Messenger of Allah?”',
    keywords: ['حنين', 'الطائف', 'تبوك', 'جيش العسرة', 'كعب بن مالك', 'الانصار', 'hunayn', 'tabuk'],
  },

  // =========================================================================
  // المجلد ٤: عام الوفود وحجة الوداع والالتحاق بالرفيق الأعلى (فصلان)
  // =========================================================================
  {
    id: 'farewell_pilgrimage',
    era: 'conquest',
    yearLabelAr: '٩ – ١٠ هـ (٦٣١–٦٣٢م)',
    yearLabelEn: '9 – 10 AH (631–632 CE)',
    titleAr: 'عام الوفود وحجة الوداع وخطبة عرفات الخالدة',
    titleEn: 'Year of Delegations, Farewell Pilgrimage & Sermon of Arafat',
    locationAr: 'المدينة المنورة · صعيد عرفات بمكة',
    locationEn: 'Madinah · Plain of Arafat, Makkah',
    summaryAr:
      'توافدت على المدينة المنورة أكثر من سبعين وفداً من قبائل الجزيرة العربية (من اليمن وعُمان والبحرين وتهامة ونجد ونجران) تدخل في دين الله أفواجاً، فكان النبي ﷺ يستقبلها بالبشر ويعلّمها الإسلام ويبعث معها المعلمين والعلماء مثل معاذ بن جبل وأبي موسى الأشعري إلى اليمن بوصيته الذهبية: «يسّرا ولا تعسّرا، وبشّرا ولا تنفّرا».\n\nوفي ذي القعدة من السنة العاشرة هـ خرج النبي ﷺ لأداء «حجة الوداع» مع أكثر من مائة ألف صحابي، فعلّمهم مناسك الحج عملياً («خذوا عني مناسككم»). وعلى صعيد عرفات يوم الجمعة التاسع من ذي الحجة ألقى خطبته العالمية الجامعة التي أعلنت: حرمة الدماء والأموال والأعراض، وإلغاء الربا وثأر الجاهلية، والوصية الكريمة بالنساء («استوصوا بالنساء خيراً»)، والمساواة الإنسانية المطلقة («لا فضل لعربي على عجمي إلا بالتقوى»)، والتمسك بكتاب الله وسنته، ثم استشهد الأمة: «ألا هل بلّغت؟ اللهم فاشهد». وفي عشية عرفات نزل قوله تعالى: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا﴾.',
    summaryEn:
      'Over seventy delegations streamed into Madinah from across Arabia, receiving teachers like Mu’adh ibn Jabal and Abu Musa with the counsel “Make things easy, give glad tidings.” In Dhul-Hijjah 10 AH, the Prophet led over 100,000 pilgrims in the Farewell Pilgrimage, proclaiming the sanctity of life and property, women’s dignity, and complete racial equality before receiving the verse perfecting the religion (Quran 5:3).',
    dossierFacts: [
      { labelAr: 'الوفود والحضور', valueAr: 'أكثر من ٧٠ وفداً عربياً · أكثر من ١٠٠,٠٠٠ حاج في عرفات', labelEn: 'Scale', valueEn: '70+ tribal delegations · 100,000+ pilgrims at Arafat' },
      { labelAr: 'المبادئ الخمسة', valueAr: 'حرمة الدماء والأموال · إلغاء الربا · الوصية بالنساء · المساواة الإنسانية · إكمال الدين', labelEn: 'Five Charter Pillars', valueEn: 'Sanctity of life/property · Abolition of usury · Care for women · Racial equality · Perfection of Deen' },
    ],
    lessonsAr: [
      'أعلنت خطبة الوداع أجمع ميثاق عالمي للمساواة الإنسانية وحرمة النفس والمال والإنصاف الأسري.',
      'رسّخت وصية النبي ﷺ لمعاذ بن جبل وأبي موسى منهج التيسير والتبشير في الدعوة والتعليم.',
      'شكّلت آية ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ﴾ الإعلان الإلهي عن تمام التشريع وكماله للأمة إلى يوم القيامة.',
    ],
    lessonsEn: [
      'The Farewell Sermon stands as a universal charter of human equality, dignity, and economic justice.',
      'The instructions to Mu’adh and Abu Musa enshrined ease, compassion, and glad tidings as core dawah methodology.',
      'Surah Al-Ma’idah 5:3 announced the divine completion of Islamic law for all ages.',
    ],
    sourceAr: 'سورة المائدة (٣)، صحيح مسلم (١٢١٨ حديث جابر الطويل)، صحيح البخاري (٤٤٠٦)، مسند أحمد (٢٣٤٨٩)',
    sourceEn: 'Surah Al-Ma’idah (5:3), Sahih Muslim (1218), Sahih al-Bukhari (4406), Musnad Ahmad',
    cardQuoteAr: '«يا أيها الناس، ألا إن ربكم واحد، وإن أباكم واحد؛ لا فضل لعربي على عجمي إلا بالتقوى» — خطبة الوداع.',
    cardQuoteEn: '“Your Lord is One and your father is one; no Arab has superiority over a non-Arab except in piety.”',
    keywords: ['حجة الوداع', 'خطبة الوداع', 'عام الوفود', 'المساواة', 'عرفات', 'معاذ', 'farewell', 'sermon'],
  },
  {
    id: 'prophetic_passing',
    era: 'conquest',
    yearLabelAr: '١٢ ربيع الأول ١١ هـ (٦٣٢م)',
    yearLabelEn: '12 Rabi’ al-Awwal 11 AH (632 CE)',
    titleAr: 'مرض الوداع ووصاياه ﷺ والالتحاق بالرفيق الأعلى',
    titleEn: 'Final Illness, Last Counsels & Return to the Highest Companion',
    locationAr: 'حجرة السيدة عائشة — المسجد النبوي بالمدينة',
    locationEn: 'Chamber of Lady Aishah — Al-Masjid an-Nabawi',
    summaryAr:
      'بعد أن أدّى الأمانة وبلّغ الرسالة، ابتدأ مرض النبي ﷺ في أواخر صفر سنة ١١ هـ، واستأذن زوجاته أن يُمرّض في بيت عائشة رضي الله عنها. خرج قبل وفاته بخمسة أيام فحذّر الأمة من الغلوّ واتخاذ القبور مساجد، وأوصى بالأنصار خيراً، وأمر أبا بكر الصديق أن يصلي بالناس إماماً طوال أيام مرضه.\n\nوفي صباح يوم الاثنين الثاني عشر من ربيع الأول، كشف النبي ﷺ ستار حجرة عائشة والمسلمون صفوف في صلاة الفجر خلف أبي بكر، فنظر إليهم مبتسماً مسروراً بثبات أمته على الصلاة. ثم اشتد عليه الوجع فتصدّق بآخر سبعة دنانير في بيته، وكان آخر ما أوصى به أمته وهو يجود بنفسه الشريفة: «الصلاة الصلاة، وما ملكت أيمانكم»، واستاك بالسواك الذي ليّنته له عائشة، ثم رفع إصبعه الشريفة نحو السماء وقال ثلاثاً: «بل الرفيق الأعلى، مع الذين أنعمت عليهم من النبيين والصديقين والشهداء والصالحين»، وفاضت روحه الطاهرة ﷺ عن ثلاث وستين سنة، فثبّت الله الأمة يومها بموقف أبي بكر الصديق وتلاوته: ﴿وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ﴾.',
    summaryEn:
      'In late Safar 11 AH, the Prophet fell ill and was cared for in Lady Aishah’s chamber, appointing Abu Bakr to lead the congregational prayers. On Monday morning, 12 Rabi’ al-Awwal, he lifted the curtain smiling warmly at the believers praying Fajr in orderly ranks. Giving away his last seven dinars and leaving his final counsel — “The prayer, the prayer, and treat those under your care kindly” — he chose “the Highest Companion” at age 63, while Abu Bakr steadied the grieving Ummah with Quran 3:144.',
    dossierFacts: [
      { labelAr: 'الوصايا الأخيرة', valueAr: '«الصلاة الصلاة وما ملكت أيمانكم» · الوصية بالأنصار · التحذير من الغلو', labelEn: 'Final Counsels', valueEn: '“Guard the prayer and those under your care” · Honor the Ansar · Avoid excess' },
      { labelAr: 'الوفاة والمدفن', valueAr: 'الاثنين ١٢ ربيع الأول ١١ هـ عن ٦٣ عاماً في حجرة عائشة بالمدينة', labelEn: 'Date & Resting Place', valueEn: 'Monday 12 Rabi’ al-Awwal 11 AH, age 63, in Aishah’s chamber, Madinah' },
    ],
    lessonsAr: [
      'أبرزت لحظة الوداع زهده ﷺ التام: توفي ودرعه مرهونة عند يهودي في ثلاثين صاعاً من شعير وتصدّق بآخر سبعة دنانير قبل لقائه ربه.',
      'رسّخ موقف أبي بكر الصديق قاعدة الولاء للدين الخالد: «من كان يعبد محمداً فإن محمداً قد مات، ومن كان يعبد الله فإن الله حي لا يموت».',
      'جمعت آخر وصاياه بين حق الله الأعظم (الصلاة) وحق الضعفاء والإحسان إلى الخلق.',
    ],
    lessonsEn: [
      'He passed away in complete detachment from worldly wealth, giving away his last seven dinars.',
      'Abu Bakr’s historic address anchored the Ummah in devotion to the Ever-Living God.',
      'His parting words united devotion to Allah (prayer) with compassion toward the vulnerable.',
    ],
    sourceAr: 'سورة آل عمران (١٤٤)، صحيح البخاري (٤٤٢٨–٤٤٦٢)، صحيح مسلم (٢٤٤٤)، سيرة ابن هشام (٤/٣٠٢–٣١٥)',
    sourceEn: 'Surah Aal-Imran (3:144), Sahih al-Bukhari (4428–4462), Sahih Muslim (2444)',
    cardQuoteAr: '«الصلاة الصلاة، وما ملكت أيمانكم... اللهم الرفيق الأعلى» — صحيح البخاري وسنن أبي داود.',
    cardQuoteEn: '“Guard the prayer, and treat those under your care kindly... O Allah, the Highest Companion.”',
    keywords: ['وفاة النبي', 'الرفيق الاعلى', 'الوصية الاخيرة', 'مرض النبي', 'ابو بكر', 'passing', 'farewell'],
  },
];
