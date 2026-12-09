/**
 * Complete Structured Encyclopedia of "Fiqh al-Sunnah" (فقه السنّة)
 * -----------------------------------------------------------------
 * Organized faithfully following Sheikh Sayyid Sabiq's renowned 3-volume work
 * (Al-Azhar scholar, 1915–2000) covering all 12 Books across:
 *   - Volume 1: Worship (العبادات: الطهارة، الصلاة، الزكاة، الصيام، الحج والعمرة)
 *   - Volume 2: Family Law & Penal Principles (الأسرة والأحوال الشخصية، الفرقة والعدة، الجنايات والحدود)
 *   - Volume 3: Transactions, Oaths/Foods, Judiciary & International Ethics (المعاملات والبيوع، الأيمان والأطعمة، القضاء، السير والعلاقات)
 *
 * Every chapter includes:
 *   - Clear ruling summary (خلاصة الحكم)
 *   - Structured pillars, conditions & practical rulings (الأركان والأحكام التفصيلية)
 *   - Verified Quranic & Hadith evidences with citations (الأدلة من الكتاب والسنّة)
 *   - Comparative Madhhab & Al-Azhar scholarly perspective (أقوال المذاهب والترجيح)
 *   - Practical contemporary guidance (فقه الواقع والتطبيق)
 */

export type FiqhVolumeId = 1 | 2 | 3;

export interface FiqhEvidence {
  type: 'quran' | 'hadith';
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
}

export interface FiqhSunnahChapter {
  id: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  rulingsAr: string[];
  rulingsEn: string[];
  evidences: FiqhEvidence[];
  madhhabNoteAr: string;
  madhhabNoteEn: string;
  practicalTipAr: string;
  practicalTipEn: string;
  keywords: string[];
}

export interface FiqhSunnahBook {
  id: string;
  volume: FiqhVolumeId;
  order: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  chapters: FiqhSunnahChapter[];
}

export const FIQH_VOLUMES: Array<{
  id: FiqhVolumeId;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
}> = [
  {
    id: 1,
    titleAr: 'المجلد الأول: فقه العبادات',
    titleEn: 'Volume 1: Jurisprudence of Worship',
    subtitleAr: 'الطهارة · الصلاة · الزكاة · الصيام · الحج والعمرة',
    subtitleEn: 'Purification · Prayer · Zakah · Fasting · Hajj & Umrah',
  },
  {
    id: 2,
    titleAr: 'المجلد الثاني: الأسرة والحدود والجنايات',
    titleEn: 'Volume 2: Family Law & Legal Principles',
    subtitleAr: 'النكاح والأسرة · الطلاق والعدة والنفقة · الجنايات والحدود',
    subtitleEn: 'Marriage & Family · Divorce & Custody · Legal Safeguards',
  },
  {
    id: 3,
    titleAr: 'المجلد الثالث: المعاملات والقضاء والسير',
    titleEn: 'Volume 3: Transactions, Judiciary & Ethics',
    subtitleAr: 'البيوع والمعاملات المالية · الأيمان والأطعمة · القضاء · السير والعهود',
    subtitleEn: 'Finance & Contracts · Oaths & Foods · Judiciary · Covenants',
  },
];

export const FIQH_SUNNAH_BOOKS: FiqhSunnahBook[] = [
  // =========================================================================
  // VOLUME 1 — WORSHIP (العبادات)
  // =========================================================================
  {
    id: 'taharah',
    volume: 1,
    order: 1,
    titleAr: 'كتاب الطهارة',
    titleEn: 'Book of Purification (Taharah)',
    subtitleAr: 'المياه · النجاسات · سنن الفطرة · الوضوء · المسح · الغسل · التيمم · الحيض',
    subtitleEn: 'Water · Impurities · Fitrah · Wudu · Wiping · Ghusl · Tayammum · Menstruation',
    chapters: [
      {
        id: 'taharah-waters-impurities',
        titleAr: 'أحكام المياه والنجاسات وتطهيرها',
        titleEn: 'Rulings on Water, Impurities & Purification',
        summaryAr:
          'الأصل في المياه الطهورية؛ فالماء المطلق (المطر والبحر والنهر والبئر والثلج) طاهر في نفسه مطهّر لغيره ما لم يتغير لونه أو طعمه أو ريحه بنجاسة.',
        summaryEn:
          'Pure natural water (rain, sea, river, well, melted snow) is pure and purifying unless an impurity alters its color, taste, or smell.',
        rulingsAr: [
          'الماء المطلق: طهور يرفع الحدث ويزيل الخبث؛ لقوله تعالى: ﴿وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً طَهُورًا﴾.',
          'الماء المستعمل في الوضوء أو الغسل: طاهر مطهّر على الراجح عند الشيخ السيد سابق لعدم دليل يسلبه الطهورية.',
          'الماء الذي خالطه طاهر (كالصابون أو الشاي): إن غلب عليه حتى سُلِب اسم الماء المطلق بقي طاهراً غير مطهّر للوضوء.',
          'الأصل في الأشياء الطهارة، ولا يُحكم بنجاسة شيء إلا بدليل شرعي ثابت؛ ومن النجاسات: البول والغائط والدم المسفوح والميتة ولحم الخنزير.',
          'تُطهَّر النجاسة بغسلها بالماء حتى يزول أثرها، ويكفي في بول الغلام الرضيع الذي لم يأكل الطعام النضح بالماء، وتغسل الجارية.',
        ],
        rulingsEn: [
          'Unaltered natural water is both pure and purifying for ritual ablution and removing impurities.',
          'Water used in ablution remains pure on the preponderant view in Fiqh al-Sunnah.',
          'Everything is presumed pure by default unless proven impure by authentic textual evidence.',
          'Impurities are removed by washing with water until traces disappear; a residual stain difficult to remove is forgiven.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿وَيُنَزِّلُ عَلَيْكُم مِّنَ السَّمَاءِ مَاءً لِّيُطَهِّرَكُم بِهِ﴾',
            textEn: 'And He sent down upon you from the sky rain by which to purify you.',
            sourceAr: 'سورة الأنفال: ١١',
            sourceEn: 'Surah Al-Anfal 8:11',
          },
          {
            type: 'hadith',
            textAr: '«إِنَّ المَاءَ طَهُورٌ لَا يُنَجِّسُهُ شَيْءٌ» (أي ما لم يتغير طعمه أو لونه أو ريحه).',
            textEn: 'Indeed water is pure and nothing renders it impure (unless its taste, color, or odor changes).',
            sourceAr: 'رواه أبو داود والترمذي والنسائي وصححه الإمام أحمد',
            sourceEn: 'Abu Dawud, Al-Tirmidhi, Al-Nasa’i',
          },
        ],
        madhhabNoteAr:
          'فرّق الحنابلة والشافعية في الماء القليل دون القلتين، ورجّح المالكية واختاره السيد سابق أن الماء لا ينجس إلا بالتغيّر مطلقاً تيسيراً وموافقة لعموم الحديث.',
        madhhabNoteEn:
          'While Shafi’is and Hanbalis differentiate below two Qullahs, Malikis and Sayyid Sabiq hold that water only becomes impure if altered by impurity.',
        practicalTipAr:
          'لا تلتفت للوسوسة في الطهارة؛ فالأصل في الثياب والأرض الطهارة ما لم تتيقن وجود نجاسة بعينها.',
        practicalTipEn:
          'Avoid scrupulosity (waswasah): clothes and surfaces are presumed pure unless impurity is known with certainty.',
        keywords: ['مياه', 'طهارة', 'نجاسة', 'ماء طهور', 'تطهير'],
      },
      {
        id: 'taharah-wudu',
        titleAr: 'الوضوء: فرائضه وسننه ونواقضه',
        titleEn: 'Ablution (Wudu): Pillars, Sunnahs & Nullifiers',
        summaryAr:
          'الوضوء شرط لصحة الصلاة والطواف، وفرائضه ستة ثابتة بالقرآن والسنّة، ويُستحب إسباغه دون إسراف في الماء.',
        summaryEn:
          'Wudu is a condition for Prayer and Tawaf, consisting of six core pillars established by the Quran and Sunnah.',
        rulingsAr: [
          'فرائض الوضوء: النية بالقلب، وغسل الوجه، وغسل اليدين إلى المرفقين، ومسح الرأس (ومنه الأذنان)، وغسل الرجلين إلى الكعبين، والترتيب والموالاة.',
          'من سنن الوضوء: التسمية، السواك، غسل الكفين ثلاثاً، المضمضة والاستنشاق، تخليل اللحية والأصابع، التيامن، التثليث، والدعاء بعده: «أشهد أن لا إله إلا الله...».',
          'نواقض الوضوء: الخارج من السبيلين، النوم المستغرق الذي لا يبقى معه إدراك، زوال العقل بالإغماء أو السكر، ومس الفرج بغير حائل.',
          'الشك في انتقاض الوضوء بعد تيقن الطهارة لا ينقضه؛ لقاعدة: «اليقين لا يزول بالشك».',
        ],
        rulingsEn: [
          'Pillars: intention, washing the face, washing arms to elbows, wiping the head, washing feet to ankles, sequence and continuity.',
          'Sunnahs: saying Bismillah, Siwak, rinsing mouth and nose, washing three times, starting with the right side, and the post-Wudu supplication.',
          'Nullifiers: discharge from private parts, deep sleep, loss of consciousness, and direct touch of private parts.',
          'Doubt does not nullify certain purity.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾',
            textEn: 'O you who believe, when you rise to prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.',
            sourceAr: 'سورة المائدة: ٦',
            sourceEn: 'Surah Al-Ma’idah 5:6',
          },
          {
            type: 'hadith',
            textAr: '«لَا يَقْبَلُ اللَّهُ صَلَاةَ أَحَدِكُمْ إِذَا أَحْدَثَ حَتَّى يَتَوَضَّأَ».',
            textEn: 'Allah does not accept the prayer of any one of you when he breaks purity until he performs Wudu.',
            sourceAr: 'متفق عليه (البخاري ومسلم)',
            sourceEn: 'Agreed upon (Al-Bukhari & Muslim)',
          },
        ],
        madhhabNoteAr:
          'اختلف الفقهاء في نقض الوضوء بلمس المرأة والقيء وأكل لحم الإبل؛ فالشافعية ينقضون بلمس الأجنبية مطلقاً، والحنفية لا ينقضون به، والمالكية يقيّدونه بالشهوة، واختار السيد سابق أن مجرد اللمس بلا شهوة لا ينقض.',
        madhhabNoteEn:
          'Schools differ on touching the opposite gender; Sayyid Sabiq adopts the view that ordinary touch without discharge does not break Wudu.',
        practicalTipAr:
          'اقتصد في ماء الوضوء؛ فقد كان النبي ﷺ يتوضأ بالمد (نحو ٧٥٠ مل) وينهى عن الإسراف ولو على نهر جارٍ.',
        practicalTipEn:
          'Conserve water during Wudu; the Prophet ﷺ used about one mudd (~750ml) and discouraged waste even by a flowing river.',
        keywords: ['الوضوء', 'فرائض الوضوء', 'نواقض الوضوء', 'سنن الوضوء', 'wudu'],
      },
      {
        id: 'taharah-mash-ghusl-tayammum',
        titleAr: 'المسح على الخفين والغسل والتيمم وأحكام الحيض',
        titleEn: 'Wiping Over Socks, Ghusl, Tayammum & Menstruation',
        summaryAr:
          'من سماحة الشريعة رخصة المسح على الخفين والجوارب الساترة، والتيمم عند فقد الماء أو الضرر، وبيان موجبات الغسل وأحكام الحيض والنفاس.',
        summaryEn:
          'Islamic ease includes wiping over socks, dry ablution (Tayammum) when water is unavailable or harmful, and clear rules for Ghusl and menstruation.',
        rulingsAr: [
          'المسح على الخفين والجوارب: يجوز لمن لبسهما على طهارة كاملة؛ مدته يوم وليلة للمقيم، وثلاثة أيام بلياليها للمسافر من أول مسحة بعد الحدث.',
          'موجبات الغسل: الجنابة (الإنزال أو التقاء الختانين)، وانقطاع الحيض والنفاس، والموت (غسل الميت)، وإسلام الكافر استحباباً.',
          'صفة الغسل المجزئ: النية وتعميم جميع البدن بالماء مع المضمضة والاستنشاق؛ والغسل المسنون يبدأ بغسل الكفين والفرج ثم الوضوء ثم إفاضة الماء على الرأس ثلاثاً ثم سائر الجسد.',
          'التيمم: يُشرع عند عدم الماء أو العجز عن استعماله لمرض أو برد شديد؛ وصفته ضربة واحدة باليدين على الصعيد الطاهر فيمسح وجهه وكفيه.',
          'الحيض والنفاس: تترك الحائض والنفساء الصلاة ولا تقضيها، وتترك الصيام وتقضيه، ولها ذكر الله والدعاء وقراءة القرآن بغير مس المصحف على قول جمهور، أو بحائل.',
        ],
        rulingsEn: [
          'Wiping over socks put on in a state of Wudu lasts 24 hours for residents and 72 hours for travelers.',
          'Ghusl is required after major ritual impurity (Janabah) and the end of menstruation or postnatal bleeding.',
          'Tayammum is valid when water is absent or harmful: one strike on pure earth wiping the face and hands.',
          'Menstruating women are excused from Prayer (no makeup) and Fasting (made up later), while Dhikr and Dua remain encouraged.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا فَامْسَحُوا بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ﴾',
            textEn: 'And find no water, then seek clean earth and wipe over your faces and hands with it.',
            sourceAr: 'سورة المائدة: ٦',
            sourceEn: 'Surah Al-Ma’idah 5:6',
          },
          {
            type: 'hadith',
            textAr: '«جَعَلَ رَسُولُ اللَّهِ ﷺ ثَلَاثَةَ أَيَّامٍ وَلَيَالِيَهُنَّ لِلْمُسَافِرِ، وَيَوْمًا وَلَيْلَةً لِلْمُقِيمِ» (في المسح على الخفين).',
            textEn: 'The Messenger of Allah ﷺ set three days and nights for the traveler and one day and night for the resident (to wipe over socks).',
            sourceAr: 'رواه مسلم',
            sourceEn: 'Sahih Muslim',
          },
        ],
        madhhabNoteAr:
          'أجاز الجمهور المسح على الجوارب الثخينة التي لا تشف، ووسّع بعض المعاصرين والأزهر في الجوارب المعتادة الساترة للكعبين تيسيراً على الناس خاصة في السفر والبرد.',
        madhhabNoteEn:
          'Scholars permit wiping over durable ankle-covering socks, with Al-Azhar emphasizing ease during travel and cold weather.',
        practicalTipAr:
          'إن كان على العضو جبيرة أو لاصق طبي يضر نزعه، يكفي المسح فوقه بالماء ويصح الوضوء والغسل.',
        practicalTipEn:
          'If a medical cast or bandage cannot safely be removed, simply wipe lightly over it with wet hands.',
        keywords: ['المسح على الخفين', 'الغسل', 'الجنابة', 'التيمم', 'الحيض', 'النفاس', 'tayammum', 'ghusl'],
      },
    ],
  },
  {
    id: 'salah',
    volume: 1,
    order: 2,
    titleAr: 'كتاب الصلاة',
    titleEn: 'Book of Prayer (Salah)',
    subtitleAr: 'المواقيت · الشروط والأركان · الخشوع · سجود السهو · الجماعة · السفر · الجمعة والعيدان · الجنائز',
    subtitleEn: 'Times · Conditions & Pillars · Forgetfulness Prostration · Congregation · Travel · Friday · Funerals',
    chapters: [
      {
        id: 'salah-conditions-pillars',
        titleAr: 'شروط الصلاة وأركانها وواجباتها ومبطلاتها',
        titleEn: 'Conditions, Pillars, Sunnahs & Nullifiers of Prayer',
        summaryAr:
          'الصلاة عمود الدين وأول ما يُحاسب عليه العبد يوم القيامة؛ وتصح باستيفاء شروطها قبلها وأركانها داخلها والاطمئنان فيها.',
        summaryEn:
          'Prayer is the pillar of faith; its validity rests on fulfilling preconditions, core pillars, and calmness (Tuma’ninah).',
        rulingsAr: [
          'شروط صحة الصلاة: دخول الوقت، الطهارة من الحدث والخبث، ستر العورة، استقبال القبلة، والنية.',
          'أركان الصلاة: القيام مع القدرة، تكبيرة الإحرام، قراءة الفاتحة، الركوع والرفع منه، السجود على الأعضاء السبعة والجلوس بين السجدتين، الطمأنينة في الجميع، التشهد الأخير والجلوس له، والسلام.',
          'من السنن الهيئات: دعاء الاستفتاح، التعوذ والبسملة، قراءة سورة بعد الفاتحة في الأوليين، تسبيح الركوع والسجود، والصلاة الإبراهيمية.',
          'مبطلات الصلاة: الأكل والشرب عمداً، الكلام العمد بغير مصلحة الصلاة، الضحك بصوت، الحركة الكثيرة المتوالية لغير حاجة، وانتقاض الطهارة أو ترك ركن عمداً.',
        ],
        rulingsEn: [
          'Conditions: entering of time, ritual purity, covering Awrah, facing Qiblah, and intention.',
          'Pillars: standing if able, opening Takbir, Al-Fatihah, bowing, rising, prostrating on seven bones, sitting between prostrations, calmness, final Tashahhud, and Taslim.',
          'Nullifiers: intentional eating/drinking, deliberate speech, audible laughter, breaking Wudu, or omitting a pillar.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا﴾',
            textEn: 'Indeed, prayer has been decreed upon the believers a decree of specified times.',
            sourceAr: 'سورة النساء: ١٠٣',
            sourceEn: 'Surah Al-Nisa 4:103',
          },
          {
            type: 'hadith',
            textAr: '«صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي».',
            textEn: 'Pray as you have seen me praying.',
            sourceAr: 'رواه البخاري',
            sourceEn: 'Sahih Al-Bukhari',
          },
        ],
        madhhabNoteAr:
          'يرى الجمهور وجوب قراءة الفاتحة على الإمام والمنفرد والمأموم في السرية، بينما ذهب الحنفية إلى أن قراءة الإمام قراءة للمأموم، ورجّح السيد سابق قراءة المأموم للفاتحة في السرية والإنصات في الجهرية أو قراءتها في سكتات الإمام.',
        madhhabNoteEn:
          'Schools differ on the follower reciting Al-Fatihah behind the Imam in audible prayers; Sayyid Sabiq notes listening attentively during recitation or reciting in pauses.',
        practicalTipAr:
          'الطمأنينة ركن أساسي: تمهّل في ركوعك وسجودك حتى يعود كل عضو إلى موضعه قبل الانتقال.',
        practicalTipEn:
          'Calmness (Tuma’ninah) is a pillar: pause steadily in every bow and prostration before moving.',
        keywords: ['الصلاة', 'اركان الصلاة', 'شروط الصلاة', 'مبطلات الصلاة', 'الطمأنينة', 'salah'],
      },
      {
        id: 'salah-sahw-nawafil',
        titleAr: 'سجود السهو والسنن الرواتب وقيام الليل والوتر',
        titleEn: 'Prostration of Forgetfulness, Sunnah Prayers & Witr',
        summaryAr:
          'شرع الله سجود السهو جبراً للخلل غير المقصود في الصلاة، وشرع النوافل جبراً للنقص ورفعاً للدرجات.',
        summaryEn:
          'Sujud al-Sahw mends unintentional slips in prayer, while voluntary prayers elevate rank and mend imperfections.',
        rulingsAr: [
          'أسباب سجود السهو ثلاثة: الزيادة في الصلاة سهواً، أو النقص (كترك التشهد الأوسط)، أو الشك في عدد الركعات.',
          'عند الشك في عدد الركعات: يبني المصلي على الأقل (اليقين) ويُتمّ صلاته ثم يسجد سجدتين قبل السلام أو بعده.',
          'السنن الرواتب المؤكدة ١٢ ركعة في اليوم والليلة: ٢ قبل الفجر، ٤ قبل الظهر و٢ بعدها، ٢ بعد المغرب، و٢ بعد العشاء.',
          'صلاة الوتر سنة مؤكدة ووقتها من بعد العشاء إلى الفجر، وأقلها ركعة وأكثرها إحدى عشرة ركعة، وتُستحب صلاة الضحى من ارتفاع الشمس إلى قبيل الزوال.',
        ],
        rulingsEn: [
          'Three triggers for Sujud al-Sahw: accidental addition, omission of a wajib (like middle Tashahhud), or doubt in rak’ah count.',
          'When unsure of rak’ah count, build on the lesser certain number, complete the prayer, and perform two prostrations of forgetfulness.',
          'Twelve confirmed daily Sunnah rak’ahs: 2 before Fajr, 4 before & 2 after Dhuhr, 2 after Maghrib, 2 after Isha.',
          'Witr is a strongly emphasized Sunnah between Isha and Fajr; Duha ranges from 2 to 8 rak’ahs.',
        ],
        evidences: [
          {
            type: 'hadith',
            textAr: '«إِذَا شَكَّ أَحَدُكُمْ فِي صَلَاتِهِ، فَلَمْ يَدْرِ كَمْ صَلَّى ثَلَاثًا أَمْ أَرْبَعًا، فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ».',
            textEn: 'If any of you doubts in his prayer and does not know whether he prayed three or four, let him cast aside doubt, build on certainty, and perform two prostrations before Taslim.',
            sourceAr: 'رواه مسلم',
            sourceEn: 'Sahih Muslim',
          },
        ],
        madhhabNoteAr:
          'يرى المالكية التفصيل بين السجود القبلي للنقص والبعدي للزيادة، بينما يرى الشافعية جوازهما قبلياً، والأمر في موضع سجود السهو واسع عند المحققين.',
        madhhabNoteEn:
          'Scholars offer leeway regarding whether Sujud al-Sahw is done before or after Taslim, with Malikis preferring before for omissions and after for additions.',
        practicalTipAr:
          'من نسي ركناً (كركعة أو سجدة) وتذكره قبل السلام يأتي به ويسجد للسهو؛ أما ترك السنة الهيئية فلا يوجب سجود سهو.',
        practicalTipEn:
          'A missed pillar must be performed before Sujud al-Sahw; omitting a recommended Sunnah does not require Sujud al-Sahw.',
        keywords: ['سجود السهو', 'الوتر', 'الرواتب', 'الضحى', 'قيام الليل', 'التراويح'],
      },
      {
        id: 'salah-jamaah-travel-jumuah',
        titleAr: 'صلاة الجماعة والمسافر والمريض والجمعة والعيدين والجنائز',
        titleEn: 'Congregation, Travel, Illness, Friday, Eid & Funeral Prayers',
        summaryAr:
          'تُراعي الشريعة أحوال المسافر والمريض بالجمع والقصر والصلاة قاعداً، وتعظّم شعائر الاجتماع في الجماعة والجمعة والعيدين وحق المسلم في الجنازة.',
        summaryEn:
          'Islamic law grants shortening and combining for travelers, seated prayer for the ill, and highlights Friday, Eid, and Funeral prayers.',
        rulingsAr: [
          'صلاة الجماعة: تفضل صلاة الفذ بسبع وعشرين درجة، وتنعقد باثنين فأكثر، ويدرك المسبوق الركعة بإدراك الركوع مع الإمام.',
          'قصر الصلاة وجمعها في السفر: يُقصر الرباعي (الظهر والعصر والعشاء) إلى ركعتين في السفر الطويل (نحو ٨٣ كم فأكثر عند الجمهور)، ويجوز الجمع بين الظهر والعصر، وبين المغرب والعشاء تقديماً أو تأخيراً.',
          'صلاة المريض: يصلي قائماً فإن لم يستطع فقاعداً فإن لم يستطع فعلى جنب ولا تسقط الصلاة ما دام العقل حاضراً.',
          'صلاة الجمعة: فرض عين على كل مسلم بالغ عاقل مقيم، وتنعقد بخطبتين وركعتين جهريتين، ويُستحب الغسل والتطيب والتبكير وقراءة سورة الكهف.',
          'صلاة الجنازة: فرض كفاية، وأركانها أربع تكبيرات بلا ركوع ولا سجود: الفاتحة بعد الأولى، والصلاة على النبي ﷺ بعد الثانية، والدعاء للميت بعد الثالثة، والدعاء للمسلمين والسلام بعد الرابعة.',
        ],
        rulingsEn: [
          'Congregational prayer carries 27 times the reward of praying alone.',
          'Travelers (~83 km+ by majority) shorten 4-rak’ah prayers to 2 and may combine Dhuhr/Asr and Maghrib/Isha.',
          'The ill pray standing, or seated, or lying down according to ability.',
          'Friday prayer consists of two sermons and two audible rak’ahs; Ghusl and Surah Al-Kahf are Sunnah.',
          'Funeral prayer has four Takbirs: Al-Fatihah, Salawat, supplication for the deceased, and Taslim.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ﴾',
            textEn: 'O you who believe, when the call is proclaimed for prayer on Friday, hasten to the remembrance of Allah and leave trade.',
            sourceAr: 'سورة الجمعة: ٩',
            sourceEn: 'Surah Al-Jumu’ah 62:9',
          },
          {
            type: 'hadith',
            textAr: '«صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ».',
            textEn: 'Pray standing; if you cannot, then sitting; and if you cannot, then on your side.',
            sourceAr: 'رواه البخاري',
            sourceEn: 'Sahih Al-Bukhari',
          },
        ],
        madhhabNoteAr:
          'في مدة إقامة المسافر التي يُقصر فيها: حددها الجمهور بأربعة أيام غير يومي الدخول والخروج، والحنفية بخمسة عشر يوماً، ووسّع بعض المحققين ما لم ينوِ الإقامة الدائمة.',
        madhhabNoteEn:
          'The majority cap travel shortening at 4 days of planned stay, while Hanafis allow up to 15 days.',
        practicalTipAr:
          'الجمع بين الصلاتين للمطر الشديد أو الحرج الطبي والعمليات الجراحية جائز رفعاً للمشقة دون اتخاذه عادة.',
        practicalTipEn:
          'Combining prayers during severe storms or medical procedures is permitted to remove hardship without making it a habit.',
        keywords: ['صلاة المسافر', 'الجمع والقصر', 'الجمعة', 'الجنازة', 'صلاة المريض', 'العيد'],
      },
    ],
  },
  {
    id: 'zakah',
    volume: 1,
    order: 3,
    titleAr: 'كتاب الزكاة',
    titleEn: 'Book of Zakah',
    subtitleAr: 'شروط الوجوب · زكاة المال والذهب · الزروع والأنعام · عروض التجارة · مصارف الزكاة · زكاة الفطر',
    subtitleEn: 'Conditions · Cash & Gold · Crops & Livestock · Trade Goods · 8 Recipients · Zakat al-Fitr',
    chapters: [
      {
        id: 'zakah-wealth-nisab',
        titleAr: 'شروط الزكاة ونصاب النقود والذهب وعروض التجارة والزروع',
        titleEn: 'Conditions, Nisab of Cash, Gold, Trade & Crops',
        summaryAr:
          'الزكاة الركن الثالث من أركان الإسلام، وهي حق مالي معلوم للفقراء والمستحقين في مال من بلغ النصاب وحال عليه الحول.',
        summaryEn:
          'Zakah is the third pillar of Islam — an obligatory 2.5% annual charity on savings, gold, and trade wealth meeting the Nisab threshold.',
        rulingsAr: [
          'شروط وجوب الزكاة: الإسلام، الملك التام، بلوغ النصاب، الفضل عن الحاجات الأصلية والديون الحالة، وحولان الحول الهجري (إلا الزروع والثمار والركاز فتُخرج يوم الحصاد).',
          'نصاب النقود والذهب: ما يعادل ٨٥ جراماً من الذهب الخالص عيار ٢٤ (أو ما يكافئها من عيار ٢١ بمقدار ٩٧.١٤ جراماً وفق دار الإفتاء المصرية)، ومقدار الواجب ربع العشر (٢.٥٪).',
          'عروض التجارة: تُقوَّم البضائع المعدة للبيع بسعر السوق عند تمام الحول وتُضم إلى النقد وتُخرج منها ٢.٥٪.',
          'زكاة الزروع والثمار: نصابها خمسة أوسق (نحو ٦٥٣ كجم)، ويُخرج العشر (١٠٪) فيما سُقي بغير كلفة كالمطر، ونصف العشر (٥٪) فيما سُقي بالآلات والكلفة.',
        ],
        rulingsEn: [
          'Conditions: full ownership, meeting Nisab, surplus over essential needs/due debts, and one lunar year (except crops at harvest).',
          'Cash & gold Nisab equals 85g of pure 24k gold, with 2.5% due annually.',
          'Trade inventory is valued at market price on the Zakah anniversary and taxed at 2.5%.',
          'Crops meeting ~653kg owe 10% if rain-fed or 5% if irrigated mechanically.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾',
            textEn: 'Take from their wealth a charity by which you purify them and cause them increase.',
            sourceAr: 'سورة التوبة: ١٠٣',
            sourceEn: 'Surah Al-Tawbah 9:103',
          },
          {
            type: 'hadith',
            textAr: '«أَعْلِمْهُمْ أَنَّ اللَّهَ افْتَرَضَ عَلَيْهِمْ صَدَقَةً فِي أَمْوَالِهِمْ تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ وَتُرَدُّ عَلَى فُقَرَائِهِمْ».',
            textEn: 'Inform them that Allah has obligated charity upon their wealth, taken from their rich and returned to their poor.',
            sourceAr: 'متفق عليه (البخاري ومسلم)',
            sourceEn: 'Agreed upon (Al-Bukhari & Muslim)',
          },
        ],
        madhhabNoteAr:
          'في حلي المرأة المستعمل للزينة المعتادة: ذهب الجمهور (الشافعية والمالكية والحنابلة ودار الإفتاء المصرية) إلى عدم وجوب الزكاة فيه ما لم يُتخذ للادخار والتجارة، بينما أوجبها الحنفية احتياطاً.',
        madhhabNoteEn:
          'The majority (and Dar al-Ifta Egypt) exempt personal jewelry worn regularly, whereas Hanafis include it.',
        practicalTipAr:
          'استخدم «حاسبة الزكاة» في التبويب المجاور داخل هذا القسم لحساب نصابك بدقة حسب بلدك والجهة الشرعية المعتمدة.',
        practicalTipEn:
          'Use the Country-Linked Zakah Calculator in the next tab to compute your exact Nisab and obligation.',
        keywords: ['الزكاة', 'نصاب الذهب', 'عروض التجارة', 'زكاة الزروع', 'زكاة المال', 'zakah'],
      },
      {
        id: 'zakah-recipients-fitr',
        titleAr: 'مصارف الزكاة الثمانية وزكاة الفطر',
        titleEn: 'The Eight Recipients of Zakah & Zakat al-Fitr',
        summaryAr:
          'حدّد القرآن الكريم مصارف الزكاة حصراً في ثمانية أصناف، وشرع النبي ﷺ زكاة الفطر طُهرة للصائم وطُعمة للمساكين قبل صلاة العيد.',
        summaryEn:
          'The Quran specifies eight eligible categories for Zakah, and Zakat al-Fitr purifies the fasting person and feeds the needy before Eid prayer.',
        rulingsAr: [
          'المصارف الثمانية: الفقراء، المساكين، العاملون عليها، المؤلفة قلوبهم، وفي الرقاب، الغارمون (المدينون العاجزون)، وفي سبيل الله، وابن السبيل.',
          'لا تُعطى الزكاة للأصول (الوالدين وإن علوا) ولا للفروع (الأبناء وإن نزلوا) لأن نفقتهم واجبة، وتجوز للأقارب الآخرين كالأخ والعم المحتاجين وهي صدقة وصلة.',
          'زكاة الفطر: واجبة على كل مسلم يملك قوت يومه وليلته، مقدارها صاع من غالب قوت البلد (نحو ٢.٥ إلى ٣ كجم)، ويجوز إخراجها نقداً بالقيمة على مذهب الحنفية وفتوى الأزهر ودار الإفتاء المصرية تحقيقاً لأنفعية الفقير.',
          'وقت إخراج زكاة الفطر: يجوز من أول رمضان على قول، وأفضل وقتها قبل صلاة العيد، ولا يجوز تأخيرها عن صلاة العيد بغير عذر.',
        ],
        rulingsEn: [
          'Eight recipients: the poor, the needy, Zakah administrators, softening hearts, freeing captives, those in debt, in the path of Allah, and stranded travelers.',
          'Zakah may not go to direct ascendants or descendants whose maintenance is already obligatory, but giving to needy siblings or relatives brings double reward.',
          'Zakat al-Fitr (~2.5–3kg of staple food or its cash equivalent per Hanafi/Al-Azhar ruling) is due before Eid prayer.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ﴾',
            textEn: 'Zakah expenditures are only for the poor and for the needy and for those employed to collect it...',
            sourceAr: 'سورة التوبة: ٦٠',
            sourceEn: 'Surah Al-Tawbah 9:60',
          },
          {
            type: 'hadith',
            textAr: '«فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ طُهْرَةً لِلصَّائِمِ مِنَ اللَّغْوِ وَالرَّفَثِ وَطُعْمَةً لِلْمَسَاكِينِ».',
            textEn: 'The Messenger of Allah ﷺ obligated Zakat al-Fitr as a purification for the fasting person and food for the needy.',
            sourceAr: 'رواه أبو داود وابن ماجه وحسّنه جمع من الحفاظ',
            sourceEn: 'Abu Dawud & Ibn Majah',
          },
        ],
        madhhabNoteAr:
          'أجاز الإمام أبو حنيفة وعمر بن عبد العزيز ودار الإفتاء المصرية والأزهر إخراج قيمة زكاة الفطر مالاً إذا كان ذلك أنفع للفقير وأقضى لحاجته، بينما يشترط الجمهور إخراجها طعاماً.',
        madhhabNoteEn:
          'Abu Hanifah, Umar ibn Abd al-Aziz, and Al-Azhar permit paying Zakat al-Fitr in cash when more beneficial to the poor.',
        practicalTipAr:
          'تحرّ وصول الزكاة للأسر المتعففة والأقارب المحتاجين والغارمين والمرضى غير القادرين على العلاج.',
        practicalTipEn:
          'Prioritize discreetly needy families, indebted individuals, and those unable to afford medical care.',
        keywords: ['مصارف الزكاة', 'زكاة الفطر', 'الفقراء', 'الغارمون'],
      },
    ],
  },
  {
    id: 'siyam',
    volume: 1,
    order: 4,
    titleAr: 'كتاب الصيام',
    titleEn: 'Book of Fasting (Siyam)',
    subtitleAr: 'أركان الصيام · المفطرات وما لا يفطر · الأعذار والقضاء والفدية · صيام التطوع · الاعتكاف وليلة القدر',
    subtitleEn: 'Pillars · Nullifiers & Exceptions · Makeup & Fidyah · Voluntary Fasting · I’tikaf & Laylat al-Qadr',
    chapters: [
      {
        id: 'siyam-pillars-nullifiers',
        titleAr: 'أركان الصيام ومفسداته والأعذار المبيحة للفطر',
        titleEn: 'Pillars, Nullifiers & Valid Excuses for Breaking Fast',
        summaryAr:
          'الصيام إمساك عن المفطرات من طلوع الفجر الصادق إلى غروب الشمس بنية خالصة، وبُني على التيسير ورفع الحرج عن المريض والمسافر وكبير السن.',
        summaryEn:
          'Fasting is abstaining from food, drink, and marital relations from true dawn to sunset with sincere intention, eased for the sick, travelers, and elderly.',
        rulingsAr: [
          'أركان الصيام: تبييت النية ليلاً في الفرض (وتكفي نية واحدة لشهر رمضان عند المالكية، أو تجديدها كل ليلة عند الجمهور)، والإمساك من الفجر إلى الغروب.',
          'مفسدات الصيام: الأكل والشرب عمداً، والجماع (وفيه القضاء والكفارة الكبرى)، والقيء عمداً، والحيض والنفاس.',
          'ما لا يفسد الصيام: الأكل أو الشرب ناسياً، السواك ومعجون الأسنان مع التحرز من البلع، قطرة العين والأذن، الحقن غير المغذية، التحليل الدموي، والغسل للتبرد.',
          'أصحاب الأعذار: المريض مرضاً يُرجى برؤه والمسافر يفطران ويقضيان؛ والمريض مرضاً مزمناً والشيخ الكبير العاجز يفطران ويخرجان فدية إطعام مسكين عن كل يوم.',
          'الحامل والمرضع إذا خافتا على نفسيهما أو الجنين/الرضيع أفطرتا وعليهما القضاء (أو الفدية عند بعض السلف إن استمر العذر).',
        ],
        rulingsEn: [
          'Pillars: intention before dawn for obligatory fasts and abstaining from Fajr to Maghrib.',
          'Nullifiers: intentional eating/drinking, marital intimacy, deliberate vomiting, and menstruation.',
          'Does NOT break fast: forgetful eating/drinking, Siwak, eye drops, non-nutritive injections, blood tests, and cooling showers.',
          'Temporary illness/travel require makeup days; chronic inability requires Fidyah (feeding one needy person per day).',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ ۚ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾',
            textEn: 'So whoever among you is ill or on a journey — then an equal number of other days. Allah intends for you ease and does not intend for you hardship.',
            sourceAr: 'سورة البقرة: ١٨٥',
            sourceEn: 'Surah Al-Baqarah 2:185',
          },
          {
            type: 'hadith',
            textAr: '«مَنْ نَسِيَ وَهُوَ صَائِمٌ فَأَكَلَ أَوْ شَرِبَ فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ».',
            textEn: 'Whoever forgets while fasting and eats or drinks, let him complete his fast, for it is Allah who fed and gave him drink.',
            sourceAr: 'متفق عليه (البخاري ومسلم)',
            sourceEn: 'Agreed upon (Al-Bukhari & Muslim)',
          },
        ],
        madhhabNoteAr:
          'قرّر مجمع البحوث الإسلامية بالأزهر ودار الإفتاء المصرية أن بخاخ الربو الضروري وقطرة العين والأقراص تحت اللسان للذبحة الصدرية (دون بلع) لا تُفسد الصوم تيسيراً على المرضى.',
        madhhabNoteEn:
          'Al-Azhar and contemporary fiqh academies affirm that eye drops, blood draws, and non-swallowed medical treatments do not break the fast.',
        practicalTipAr:
          'عجّل الفطر فور تحقق الغروب وأخّر السحور؛ فإن فيهما بركة واتباعاً للسنّة النبوية.',
        practicalTipEn:
          'Hasten to break the fast at sunset and delay Suhoor, as both carry Prophetic blessing.',
        keywords: ['الصيام', 'رمضان', 'المفطرات', 'القضاء', 'الفدية', 'بخاخ الربو', 'fasting'],
      },
      {
        id: 'siyam-voluntary-itikaf',
        titleAr: 'صيام التطوع والأيام المنهي عنها وليلة القدر والاعتكاف',
        titleEn: 'Voluntary Fasts, Prohibited Days, Laylat al-Qadr & I’tikaf',
        summaryAr:
          'يُستحب صيام الاثنين والخميس والأيام البيض وست من شوال وعرفة وعاشوراء، ويحرم صيام يومي العيد وأيام التشريق، وتُتحرى ليلة القدر في العشر الأواخر.',
        summaryEn:
          'Recommended fasts include Mondays/Thursdays, White Days, 6 of Shawwal, Arafah, and Ashura; fasting on Eid days is forbidden.',
        rulingsAr: [
          'أفضل صيام التطوع: ست من شوال، يوم عرفة لغير الحاج (يكفّر سنتين)، يوم عاشوراء مع تاسوعاء، الإثنين والخميس، وثلاثة أيام بيض (١٣، ١٤، ١٥) من كل شهر هجري.',
          'الأيام المحرّم صيامها: يوم عيد الفطر، ويوم عيد الأضحى، وأيام التشريق الثلاثة (إلا للمتمتع والقارن العادم للهدي).',
          'الاعتكاف: لزوم المسجد بنية التقرب إلى الله، وآكده العشر الأواخر من رمضان التماساً لليلة القدر التي هي خير من ألف شهر.',
          'أفضل دعاء ليلة القدر: «اللهم إنك عفو تحب العفو فاعف عني».',
        ],
        rulingsEn: [
          'Best voluntary fasts: 6 days of Shawwal, Day of Arafah (for non-pilgrims), Ashura, Mondays & Thursdays, and 13th–15th of each lunar month.',
          'Prohibited days: Eid al-Fitr, Eid al-Adha, and the three days of Tashriq.',
          'I’tikaf is spiritual retreat in a mosque, especially during the last ten nights of Ramadan seeking Laylat al-Qadr.',
        ],
        evidences: [
          {
            type: 'hadith',
            textAr: '«مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ».',
            textEn: 'Whoever fasts Ramadan and follows it with six days of Shawwal, it is as if he fasted the entire year.',
            sourceAr: 'رواه مسلم',
            sourceEn: 'Sahih Muslim',
          },
        ],
        madhhabNoteAr:
          'يجوز إنشاء نية صيام التطوع من النهار قبل الزوال ما لم يتناول مفطراً، ويجوز الجمع بين نية قضاء رمضان وست من شوال عند المالكية والشافعية في أصل الثواب مع أفضلية الإفراد.',
        madhhabNoteEn:
          'Voluntary fast intentions may be formed in the morning if nothing was consumed since dawn.',
        practicalTipAr:
          'تابع أيامك التطوعية وقضاء رمضان من «متتبع الصيام» المدمج داخل قسم الأذكار والعبادات.',
        practicalTipEn:
          'Track your Mondays, Thursdays, White Days, and Qada makeup days inside the Fasting Tracker.',
        keywords: ['صيام التطوع', 'الايام البيض', 'عرفة', 'عاشوراء', 'الاعتكاف', 'ليلة القدر'],
      },
    ],
  },
  {
    id: 'hajj',
    volume: 1,
    order: 5,
    titleAr: 'كتاب الحج والعمرة والأضحية',
    titleEn: 'Book of Hajj, Umrah & Udhiyah',
    subtitleAr: 'المواقيت والإحرام · الأركان والواجبات · أنواع النسك · الهدي والأضحية والعقيقة',
    subtitleEn: 'Miqat & Ihram · Pillars & Duties · Types of Hajj · Sacrifice & Aqiqah',
    chapters: [
      {
        id: 'hajj-pillars-rites',
        titleAr: 'أركان الحج والعمرة وواجباتهما وأنواع النسك',
        titleEn: 'Pillars & Duties of Hajj & Umrah and Types of Nusk',
        summaryAr:
          'الحج فريضة العمر على المستطيع بدنياً ومالياً؛ وله أربعة أركان لا يصح إلا بها، وواجبات تُجبر بالدم عند تركها لعذر.',
        summaryEn:
          'Hajj is obligatory once in a lifetime for those physically and financially able, anchored by four pillars and clear duties.',
        rulingsAr: [
          'أنواع النسك ثلاثة: التمتع (عمرة في أشهر الحج ثم إحرام بالحج وعليه هدي)، والقران (إحرام بهما معاً وعليه هدي)، والإفراد (إحرام بالحج وحده بلا هدي).',
          'أركان الحج الأربعة: الإحرام، الوقوف بعرفة (الحج عرفة)، طواف الإفاضة، والسعي بين الصفا والمروة.',
          'واجبات الحج: الإحرام من الميقات، الوقوف بعرفة حتى الغروب، المبيت بمزدلفة، المبيت بمنى ليالي التشريق، رمي الجمار، الحلق أو التقصير، وطواف الوداع (ويسقط عن الحائض).',
          'أركان العمرة: الإحرام، الطواف سبعاً، السعي سبعاً، والحلق أو التقصير.',
          'الأضحية سنة مؤكدة للقادر في أيام النحر (١٠–١٣ ذي الحجة)، وتُقسم أثلاثاً: للبيت، وللهدية، وللفقراء؛ والعقيقة سنة عن المولود شاتان عن الغلام وشاة عن الجارية.',
        ],
        rulingsEn: [
          'Three forms: Tamattu’, Qiran, and Ifrad.',
          'Four pillars of Hajj: Ihram, Standing at Arafah, Tawaf al-Ifadah, and Sa’i.',
          'Duties: Ihram at Miqat, Muzdalifah, Mina nights, stoning Jamarat, shaving/trimming, and Farewell Tawaf.',
          'Udhiyah (Eid sacrifice) and Aqiqah (birth celebration) are confirmed Sunnahs for those able.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا﴾',
            textEn: 'And due to Allah from the people is a pilgrimage to the House — for whoever is able to find thereto a way.',
            sourceAr: 'سورة آل عمران: ٩٧',
            sourceEn: 'Surah Aal-Imran 3:97',
          },
          {
            type: 'hadith',
            textAr: '«الْحَجُّ عَرَفَةُ».',
            textEn: 'Hajj is Arafah.',
            sourceAr: 'رواه أصحاب السنن وصححه الترمذي والحاكم',
            sourceEn: 'Sunan collections (authenticated)',
          },
        ],
        madhhabNoteAr:
          'في حج المرأة: أجاز الشافعية والمالكية والأزهر سفر المرأة للحج الفرض ضمن رفقة مأمونة موثوقة إذا أُمِن الطريق.',
        madhhabNoteEn:
          'Shafi’is, Malikis, and Al-Azhar permit a woman to perform obligatory Hajj in trustworthy, safe company.',
        practicalTipAr:
          'استعرض «دليل الحج والعمرة التفاعلي أوفلاين» في التبويب المخصص داخل هذا القسم لمتابعة كل منسك خطوة بخطوة مع الأدعية.',
        practicalTipEn:
          'Open the Interactive Offline Hajj & Umrah Guide tab right here for step-by-step checklists and Duas.',
        keywords: ['الحج', 'العمرة', 'الاضحية', 'العقيقة', 'اركان الحج', 'الميقات', 'عرفة'],
      },
    ],
  },

  // =========================================================================
  // VOLUME 2 — FAMILY LAW & PENAL SAFEGUARDS (الأحوال الشخصية والحدود)
  // =========================================================================
  {
    id: 'nikah',
    volume: 2,
    order: 6,
    titleAr: 'كتاب النكاح وحقوق الأسرة',
    titleEn: 'Book of Marriage & Family Rights',
    subtitleAr: 'الخطبة · أركان العقد وشروطه · المحرمات · المهر · الوليمة · الحقوق المتبادلة',
    subtitleEn: 'Engagement · Contract Pillars · Prohibited Degrees · Mahr · Walimah · Mutual Rights',
    chapters: [
      {
        id: 'nikah-contract-rights',
        titleAr: 'أركان عقد النكاح وشروطه وحقوق الزوجين',
        titleEn: 'Marriage Contract Pillars, Dowry & Mutual Spousal Rights',
        summaryAr:
          'الزواج ميثاق غليظ بُني على السكن والمودة والرحمة؛ وينعقد بالإيجاب والقبول والولي والشاهدين وتسمية الصداق، ويقوم على المعاشرة بالمعروف.',
        summaryEn:
          'Marriage is a solemn covenant founded on tranquility, love, and mercy, formalized by offer, acceptance, guardian, witnesses, and Mahr.',
        rulingsAr: [
          'الخطبة: وعد بالزواج وليست عقداً، ولا تبيح الخلوة، ويُستحب لكل طرف أن ينظر للآخر بضوابط الشرع وحضور الأهل.',
          'أركان عقد النكاح وشروطه: الإيجاب والقبول الصريحان، رضا الزوجين (فلا يجوز إكراه الفتاة أبداً)، الولي عند الجمهور، شاهدا عدل، وانتفاء الموانع الشرعية.',
          'الصداق (المهر): حق خالص للزوجة واجب بالعقد، وأبرك النكاح أيسره مؤونة بلا مغالاة ولا تعسير.',
          'حقوق الزوجين: المعاشرة بالمعروف، الأمانة والمودة، النفقة والسكنى الكريمة على الزوج، والتشاور والتعاون على تربية الأولاد وحفظ أسرار البيت.',
        ],
        rulingsEn: [
          'Engagement is a promise, not a contract; both parties may meet with family present to assess compatibility.',
          'Contract requirements: mutual consent (coercion is strictly invalid), offer and acceptance, guardian (majority), and two witnesses.',
          'Mahr (dowry) is the wife’s exclusive property; moderation is encouraged.',
          'Mutual rights center on kindness, consultation, financial maintenance by the husband, and shared care of the household.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾',
            textEn: 'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
            sourceAr: 'سورة الروم: ٢١',
            sourceEn: 'Surah Al-Rum 30:21',
          },
          {
            type: 'hadith',
            textAr: '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي».',
            textEn: 'The best of you are those who are best to their families, and I am the best of you to my family.',
            sourceAr: 'رواه الترمذي وابن ماجه وصححه ابن حبان',
            sourceEn: 'Al-Tirmidhi & Ibn Majah',
          },
        ],
        madhhabNoteAr:
          'يشترط الجمهور الولي لصحة النكاح حفظاً لمصلحة المرأة، بينما أجاز الحنفية للبالغة الرشيدة تزويج نفسها بالكفء، ويُجمع بينهما بتوثيق العقد رسمياً وموافقة الأهل والرضا التام.',
        madhhabNoteEn:
          'While the majority require a guardian to safeguard the bride’s interests, Hanafis allow a mature woman to contract with a suitable partner; official documentation and mutual family accord are upheld.',
        practicalTipAr:
          'الشروط المشروعة التي تُكتب في عقد الزواج (كإكمال التعليم أو العمل أو السكن المستقل) يجب الوفاء بها شرعاً.',
        practicalTipEn:
          'Lawful stipulations agreed upon in a marriage contract (such as education or housing) are binding and must be honored.',
        keywords: ['النكاح', 'الزواج', 'الخطبة', 'المهر', 'الصداق', 'حقوق الزوجين', 'الولي'],
      },
    ],
  },
  {
    id: 'talaq-family',
    volume: 2,
    order: 7,
    titleAr: 'كتاب الفرقة والعدة والنفقة والحضانة',
    titleEn: 'Book of Divorce, Waiting Period, Maintenance & Custody',
    subtitleAr: 'الطلاق السني والبدعي · الخلع · العدة والإحداد · النفقة · الحضانة والرضاع',
    subtitleEn: 'Divorce Rules · Khul’ · Iddah · Financial Maintenance · Child Custody',
    chapters: [
      {
        id: 'talaq-iddah-custody',
        titleAr: 'أحكام الطلاق والخلع والعدة والنفقة وحضانة الأطفال',
        titleEn: 'Divorce, Khul’, Waiting Period (Iddah), Maintenance & Custody',
        summaryAr:
          'جعل الإسلام الطلاق آخر الحلول بعد التحكيم والإصلاح، وصان فيه كرامة المرأة وحقوقها المالية وحق الأطفال في الحضانة والنفقة.',
        summaryEn:
          'Islam places reconciliation first and protects women’s dignity, financial rights, and children’s welfare if separation becomes unavoidable.',
        rulingsAr: [
          'قبل الطلاق: يُشرع الوعظ ثم التحكيم العائلي (حكم من أهله وحكم من أهلها) لقوله تعالى: ﴿إِن يُرِيدَا إِصْلَاحًا يُوَفِّقِ اللَّهُ بَيْنَهُمَا﴾.',
          'الطلاق السني: طلقة واحدة في طهر لم يمسّها فيه، وللزوج مراجعتها في العدة دون عقد جديد في الطلقتين الأولى والثانية؛ أما الطلقة الثالثة فتبين بها بينونة كبرى.',
          'الخلع: حق شرعي للمرأة إذا استحالت العشرة أن تفتدي نفسها برد ما أخذته من مهر بحكم القضاء أو التراضي.',
          'العدة: ثلاث حيضات لذوات الحيض، وثلاثة أشهر لغيرهن، ووضع الحمل للحامل، وأربعة أشهر وعشر للمتوفى عنها زوجها.',
          'النفقة والحضانة: نفقة الأولاد واجبة على الأب بالمعروف، والأم أولى بحضانة الصغير ما لم تتزوج وتُراعى مصلحة المحضون أولاً، وللأب حق الرؤية وصلة الرحم.',
        ],
        rulingsEn: [
          'Reconciliation and family arbitration precede separation.',
          'Revocable divorce allows reconciliation within Iddah during the first two pronouncements.',
          'Khul’ grants the wife the right to dissolve an untenable marriage by returning the Mahr.',
          'Iddah: three menstrual cycles (divorce), delivery (pregnant), or 4 months and 10 days (widowhood).',
          'Child maintenance remains the father’s duty; child welfare guides custody and visitation.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ﴾',
            textEn: 'Divorce is twice. Then, either keep in an acceptable manner or release with good treatment.',
            sourceAr: 'سورة البقرة: ٢٢٩',
            sourceEn: 'Surah Al-Baqarah 2:229',
          },
          {
            type: 'quran',
            textAr: '﴿وَلَا تَنسَوُا الْفَضْلَ بَيْنَكُمْ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ﴾',
            textEn: 'And do not forget graciousness between you. Indeed Allah, of whatever you do, is Seeing.',
            sourceAr: 'سورة البقرة: ٢٣٧',
            sourceEn: 'Surah Al-Baqarah 2:237',
          },
        ],
        madhhabNoteAr:
          'الطلاق بلفظ الثلاث في مجلس واحد يُحسب طلقة واحدة رجعية على اختيار ابن تيمية وابن القيم والشيخ السيد سابق وقانون الأحوال الشخصية المصري المستمد من فتاوى الأزهر، ويجب توثيقه رسمياً ومراجعة دار الإفتاء في ألفاظ الطلاق والغضب.',
        madhhabNoteEn:
          'Sayyid Sabiq and Egyptian family jurisprudence count triple divorce uttered in one sitting as a single revocable pronouncement; always consult qualified muftis/courts for specific cases.',
        practicalTipAr:
          'لا تحكم بنفسك في وقوع الطلاق عند الغضب أو الشك؛ راجع دار الإفتاء أو لجنة الفتوى المختصة مباشرة.',
        practicalTipEn:
          'Never self-rule on ambiguous or angry divorce utterances; consult an official fatwa council directly.',
        keywords: ['الطلاق', 'الخلع', 'العدة', 'النفقة', 'الحضانة', 'الاحداد'],
      },
    ],
  },
  {
    id: 'jinayat-hudud',
    volume: 2,
    order: 8,
    titleAr: 'كتاب الجنايات والحدود وضوابطها الشرعية',
    titleEn: 'Book of Legal Safeguards, Hudud & Retribution',
    subtitleAr: 'حرمة الدماء والأموال والأعراض · درء الحدود بالشبهات · اختصاص القضاء الشرعي',
    subtitleEn: 'Sanctity of Life & Honor · Warding Off Penalties by Doubt · Judicial Authority',
    chapters: [
      {
        id: 'jinayat-safeguards',
        titleAr: 'مقاصد الشريعة في حفظ النفس والمال وقاعدة درء الحدود بالشبهات',
        titleEn: 'Preservation of Life & Property and Warding Off Penalties by Doubt',
        summaryAr:
          'جاءت أحكام الجنايات والحدود لصيانة الضرورات الخمس (الدين والنفس والعقل والنسل والمال) بضوابط قضائية صارمة تدرأ العقوبة بأدنى شبهة ولا يملك إقامتها إلا القضاء المختص.',
        summaryEn:
          'Islamic criminal jurisprudence protects life, dignity, and property under strict evidentiary standards, exclusively administered by lawful courts and averted by any reasonable doubt.',
        rulingsAr: [
          'حرمة النفس المعصومة: جعل الله قتل نفس واحدة بغير حق كقتل الناس جميعاً، وجعل العفو والدية في القصاص باباً للرحمة وإطفاء الثأر.',
          'قاعدة درء الحدود بالشبهات: لا تُقام العقوبة الحدية إلا ببينة قاطعة لا لبس فيها، والخطأ في العفو خير من الخطأ في العقوبة.',
          'الاختصاص القضائي الحصري: يُجمع الفقهاء على أنه لا يجوز للأفراد استيفاء العقوبات بأنفسهم؛ بل هو من اختصاص القضاء العادل وولي الأمر منعاً للفوضى.',
          'الستر والتوبة: حثّت السنّة على الستر والتوبة النصوح فيما بين العبد وربه، ونهت عن التجسس وتتبع العورات.',
        ],
        rulingsEn: [
          'Human life is inviolable; forgiveness and blood-money (Diyah) are encouraged to end cycles of vengeance.',
          'Penalties are strictly suspended whenever any doubt exists.',
          'Enforcement belongs exclusively to legitimate courts — vigilantism is strictly forbidden by scholarly consensus.',
          'Sincere repentance and concealing private faults are emphasized over exposure.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾',
            textEn: 'Whoever kills a soul unless for a soul or for corruption in the land — it is as if he had slain mankind entirely. And whoever saves one — it is as if he had saved mankind entirely.',
            sourceAr: 'سورة المائدة: ٣٢',
            sourceEn: 'Surah Al-Ma’idah 5:32',
          },
          {
            type: 'hadith',
            textAr: '«ادْرَءُوا الْحُدُودَ عَنِ الْمُسْلِمِينَ مَا اسْتَطَعْتُمْ، فَإِنْ كَانَ لَهُ مَخْرَجٌ فَخَلُّوا سَبِيلَهُ».',
            textEn: 'Ward off prescribed penalties as much as you can; if there is any way out for the accused, let them go.',
            sourceAr: 'رواه الترمذي وصححه موقوفاً ومرفوعاً بمعناه',
            sourceEn: 'Al-Tirmidhi',
          },
        ],
        madhhabNoteAr:
          'يتفق فقهاء المذاهب الأربعة على أن القصد من العقوبات هو الردع والرحمة بالمجتمع مع أعلى درجات التحري القضائي وحفظ كرامة الإنسان وحقوقه.',
        madhhabNoteEn:
          'All four schools agree that legal penalties aim at societal safety, strict judicial due process, and human dignity.',
        practicalTipAr:
          'حفظ اللسان من القذف والغيبة وحفظ أموال الناس من الاعتداء من أوجب الواجبات اليومية على كل مسلم.',
        practicalTipEn:
          'Guarding the tongue against slander and respecting others’ property are daily religious obligations.',
        keywords: ['الجنايات', 'الحدود', 'القصاص', 'الدية', 'درء الحدود بالشبهات', 'التعزير'],
      },
    ],
  },

  // =========================================================================
  // VOLUME 3 — TRANSACTIONS, OATHS/FOODS, JUDICIARY & COVENANTS (المعاملات)
  // =========================================================================
  {
    id: 'muamalat',
    volume: 3,
    order: 9,
    titleAr: 'كتاب البيوع والمعاملات المالية',
    titleEn: 'Book of Sales & Financial Transactions',
    subtitleAr: 'البيع وشروطه · البيوع المنهي عنها · الربا · القرض والرهن · الإجارة والشركة · الوقف والوصية',
    subtitleEn: 'Sales · Prohibited Contracts · Riba · Loans & Collateral · Leasing & Partnerships · Waqf & Wills',
    chapters: [
      {
        id: 'muamalat-sales-riba',
        titleAr: 'أحكام البيوع والربا والغرر والاحتكار والخيار',
        titleEn: 'Sales, Riba (Usury), Gharar (Excessive Uncertainty) & Options',
        summaryAr:
          'الأصل في المعاملات المالية الإباحة والحل بالتراضي والصدق والبيان، ولا يحرم منها إلا ما تضمن ظلماً أو ربا أو غرراً فاحشاً أو غشاً أو احتكاراً.',
        summaryEn:
          'Commercial transactions are permissible by default when grounded in mutual consent and transparency, excluding usury, deception, hoarding, and excessive uncertainty.',
        rulingsAr: [
          'أركان البيع: العاقدان (البالغان العاقلان برضا)، المعقود عليه (مباح مملوك معلوم مقدور على تسليمه)، والصيغة (قولاً أو معاطاة أو إلكترونياً).',
          'البيوع المحرمة: الغش والتدليس، بيع الغرر والجهالة الفاحشة، الاحتكار للأقوات والضروريات إضراراً بالناس، والنجش (رفع السعر صوريّاً).',
          'الخيار في البيع: يشمل خيار المجلس، وخيار الشرط (حق الإرجاع خلال مدة متفق عليها)، وخيار العيب (حق رد السلعة المعيبة أو أخذ الأرش).',
          'حرمة الربا الصريح: يحرم استغلال حاجة المضطر بالزيادة المشروطة في الديون، وبديله المشروع القرض الحسن، والمرابحة المنضبطة، والمشاركة والمضاربة والإجارة.',
        ],
        rulingsEn: [
          'Pillars of a valid sale: consenting parties, lawful & clearly defined goods/price, and offer/acceptance (verbal, customary, or digital).',
          'Forbidden practices: fraud, excessive ambiguity (Gharar), hoarding essentials, and fake bidding.',
          'Consumer protection (Khiyar): return-period options and the guaranteed right to return defective items.',
          'Exploitative usury (Riba) is prohibited; lawful alternatives include benevolent loans, transparent Murabaha, Mudarabah, and partnerships.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾',
            textEn: 'Allah has permitted trade and has forbidden usury.',
            sourceAr: 'سورة البقرة: ٢٧٥',
            sourceEn: 'Surah Al-Baqarah 2:275',
          },
          {
            type: 'hadith',
            textAr: '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا».',
            textEn: 'The buyer and seller have the option to cancel as long as they have not parted; if they are truthful and transparent, their sale is blessed.',
            sourceAr: 'متفق عليه (البخاري ومسلم)',
            sourceEn: 'Agreed upon (Al-Bukhari & Muslim)',
          },
        ],
        madhhabNoteAr:
          'في المعاملات البنكية والتمويل المعاصر: تُرجّح المجامع الفقهية ومؤسسات الإفتاء العقود الاستثمارية والتمويلية المنضبطة بالشفافية وعدم الاستغلال، ويُرجع في النوازل المالية لدار الإفتاء المعتمدة ببلدك.',
        madhhabNoteEn:
          'For modern banking and financing products, consult recognized fiqh councils and your country’s official fatwa authority.',
        practicalTipAr:
          'توثيق الديون والعقود بالكتابة والشهود أمر قرآني صريح في أطول آية في كتاب الله (آية الدَّين) حفظاً للحقوق والمودة.',
        practicalTipEn:
          'Documenting loans and business contracts in writing is directly commanded by the longest verse of the Quran (2:282).',
        keywords: ['البيوع', 'المعاملات', 'الربا', 'الغرر', 'الاحتكار', 'الخيار', 'القرض'],
      },
      {
        id: 'muamalat-contracts-waqf',
        titleAr: 'الشركة والمضاربة والإجارة والوقف والهبة والوصية',
        titleEn: 'Partnerships, Leasing, Waqf (Endowment), Gifts & Wills',
        summaryAr:
          'نظّم فقه السنّة عقود التعاون الاقتصادي والتكافل كالإجارة والشراكة والمضاربة والوقف الخيري والوصية في حدود الثلث.',
        summaryEn:
          'Fiqh al-Sunnah details ethical contracts of cooperation and generosity: leasing, profit-sharing, Waqf endowments, and wills.',
        rulingsAr: [
          'الإجارة: عقد على منفعة مباحة معلومة بعوض معلوم ومدة محددة، ويجب إعطاء الأجير حقه كاملاً غير منقوص فور استحقاقه.',
          'الشركة والمضاربة: يُشترط تحديد نسبة الربح شائعة (كنسبة مئوية) لا مبلغاً مقطوعاً، وتكون الخسارة على قدر المال في الشركة، وعلى رب المال في المضاربة ما لم يفرّط المضارب.',
          'الهبة والعدل بين الأولاد: تُستحب الهدية وتورث المحبة، ويجب العدل بين الأبناء في العطية بلا تفضيل يورث الشحناء.',
          'الوقف الخيري: تحبيس الأصل وتسبيل المنفعة، وهو من أعظم الصدقات الجارية التي يبقى أجرها بعد الممات.',
          'الوصية: جائزة لغير الوارث في حدود ثلث التركة فأقل، ولا وصية لوارث إلا إن أجازها بقية الورثة البالغون الراشدون.',
        ],
        rulingsEn: [
          'Leasing/Employment requires clear terms and prompt, fair payment of wages.',
          'Partnerships/Mudarabah distribute profits by agreed percentages rather than fixed guaranteed sums.',
          'Parents must practice fairness when gifting among their children.',
          'Waqf (perpetual charity) is an ongoing reward; wills for non-heirs are capped at one-third of the estate.',
        ],
        evidences: [
          {
            type: 'hadith',
            textAr: '«إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ».',
            textEn: 'When a person dies, their deeds end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for them.',
            sourceAr: 'رواه مسلم',
            sourceEn: 'Sahih Muslim',
          },
          {
            type: 'hadith',
            textAr: '«أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ».',
            textEn: 'Give the worker his wages before his sweat dries.',
            sourceAr: 'رواه ابن ماجه وحسّنه جمع من أهل العلم لشواهده',
            sourceEn: 'Ibn Majah',
          },
        ],
        madhhabNoteAr:
          'تُحسب أنصبة المواريث الشرعية بعد سداد الديون وتنفيذ الوصية المشروعة في حدود الثلث؛ ويمكنك تجربتها في «حاسبة المواريث» المجاورة.',
        madhhabNoteEn:
          'Estate inheritance shares are distributed after settling debts and valid wills (up to 1/3) — see the Inheritance Calculator tab.',
        practicalTipAr:
          'عند الدخول في شراكة تجارية مع صديق أو قريب، اكتبوا بنود رأس المال والربح والتخارج بوضوح قبل البداية حفاظاً على الأخوّة.',
        practicalTipEn:
          'Write down capital, profit shares, and exit terms before starting any business partnership with friends or relatives.',
        keywords: ['الشركة', 'المضاربة', 'الاجارة', 'الوقف', 'الهبة', 'الوصية', 'الصدقة الجارية'],
      },
    ],
  },
  {
    id: 'ayman-foods',
    volume: 3,
    order: 10,
    titleAr: 'كتاب الأيمان والنذور والأطعمة والذبائح',
    titleEn: 'Book of Oaths, Vows, Foods & Lawful Slaughter',
    subtitleAr: 'أقسام اليمين وكفارتها · النذر · الحلال والحرام في الأطعمة · الذكاة والرحمة بالحيوان',
    subtitleEn: 'Oaths & Expiation · Vows · Halal & Haram Foods · Humane Slaughter',
    chapters: [
      {
        id: 'ayman-oaths-foods',
        titleAr: 'أحكام اليمين وكفارتها والنذور والأطعمة الطيبة',
        titleEn: 'Oaths, Expiation, Vows & Principles of Lawful Food',
        summaryAr:
          'نهى الإسلام عن كثرة الحلف وأوجب كفارة عند الحنث في اليمين المنعقدة، وأباح الطيبات وحرّم الخبائث وأمر بالرحمة والإحسان عند الذبح.',
        summaryEn:
          'Islam discourages frequent swearing, sets a clear expiation for broken oaths, permits wholesome foods, and mandates mercy in slaughter.',
        rulingsAr: [
          'أقسام اليمين: لغو اليمين (ما يجري على اللسان بلا قصد كـ «لا والله وبلى والله» فلا كفارة فيه)، واليمين المنعقدة على أمر مستقبلي (وفي الحنث فيها كفارة)، واليمين الغموس (الكاذبة عمداً وتوجب التوبة ورد الحقوق).',
          'كفارة اليمين: إطعام عشرة مساكين أو كسوتهم (أو إخراج قيمة الإطعام عند الحنفية والأزهر)، فمن لم يستطع فصيام ثلاثة أيام.',
          'النذر: يكره الإقدام عليه لأنه لا يرد قضاءً، فإن نذر طاعة وجب الوفاء به، وإن نذر معصية حرم الوفاء وعليه كفارة يمين.',
          'الأطعمة والأشربة: الأصل فيها الحل إلا ما نص الشرع على تحريمه (الميتة، الدم المسفوح، لحم الخنزير، المسكرات والمخدرات، والضار بالصحة)، وتُباح الضرورة بقدر ما يحفظ الحياة.',
          'الذكاة الشرعية: التسمية، وحدّ الشفرة، والرفق بالذبيحة وعدم ذبحها أمام أخرى إحساناً ورحمة.',
        ],
        rulingsEn: [
          'Unintentional habitual oaths carry no expiation; deliberate broken future oaths require expiation.',
          'Expiation (Kaffarah): feeding or clothing 10 needy persons (or cash value per Hanafi/Al-Azhar), or fasting 3 days if unable.',
          'All wholesome food is lawful by default except explicitly forbidden items (carrion, pork, intoxicants, harmful substances).',
          'Mercy toward animals is required: sharpen the blade and avoid causing needless distress.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿فَكَفَّارَتُهُ إِطْعَامُ عَشَرَةِ مَسَاكِينَ مِنْ أَوْسَطِ مَا تُطْعِمُونَ أَهْلِيكُمْ أَوْ كِسْوَتُهُمْ أَوْ تَحْرِيرُ رَقَبَةٍ ۖ فَمَن لَّمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ﴾',
            textEn: 'Its expiation is the feeding of ten needy people from the average of that which you feed your own families, or clothing them... whoever cannot find the means — then a fast of three days.',
            sourceAr: 'سورة المائدة: ٨٩',
            sourceEn: 'Surah Al-Ma’idah 5:89',
          },
          {
            type: 'hadith',
            textAr: '«إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ، فَإِذَا قَتَلْتُمْ فَأَحْسِنُوا الْقِتْلَةَ، وَإِذَا ذَبَحْتُمْ فَأَحْسِنُوا الذَّبْحَ، وَلْيُحِدَّ أَحَدُكُمْ شَفْرَتَهُ فَلْيُرِحْ ذَبِيحَتَهُ».',
            textEn: 'Allah has prescribed excellence in all things; when you slaughter, do it well — sharpen your blade and ease the animal.',
            sourceAr: 'رواه مسلم',
            sourceEn: 'Sahih Muslim',
          },
        ],
        madhhabNoteAr:
          'في صيام كفارة اليمين للعاجز عن الإطعام: لا يشترط الشافعية والمالكية التتابع، بينما يستحبه الحنفية والحنابلة، ويجوز إخراج قيمة إطعام المساكين نقداً للفقراء أو الجمعيات الموثوقة.',
        madhhabNoteEn:
          'If unable to feed ten people, the three fast days need not be consecutive according to Shafi’is and Malikis.',
        practicalTipAr:
          'صُن لسانك عن كثرة الحلف في البيع والحديث اليومي؛ وإذا حلفت على أمر ورأيت خيراً منه فأْتِ الذي هو خير وكفّر عن يمينك.',
        practicalTipEn:
          'Avoid casual oaths in speech; if you swear to avoid something good, do the better deed and offer expiation.',
        keywords: ['اليمين', 'كفارة اليمين', 'النذر', 'الاطعمة', 'الذكاة', 'الحلال والحرام'],
      },
    ],
  },
  {
    id: 'qada-justice',
    volume: 3,
    order: 11,
    titleAr: 'كتاب القضاء والشهادات والصلح',
    titleEn: 'Book of Judiciary, Testimony & Reconciliation',
    subtitleAr: 'آداب القاضي والعدل · البينة واليمين · الشهادة · الصلح والتحكيم',
    subtitleEn: 'Judicial Ethics · Burden of Proof · Testimony · Mediation & Arbitration',
    chapters: [
      {
        id: 'qada-rules',
        titleAr: 'أصول القضاء العادل والبينة والشهادة والصلح',
        titleEn: 'Principles of Justice, Evidence, Testimony & Mediation',
        summaryAr:
          'القضاء أمانة عظمى لإيصال الحقوق إلى أهلها بالعدل التام دون محاباة، ويُقدّم الإسلام الصلح الودي متى لم يُحل حراماً أو يحرم حلالاً.',
        summaryEn:
          'Justice is a sacred trust demanding absolute impartiality, clear burden of proof, truthful testimony, and encouraging fair mediation.',
        rulingsAr: [
          'آداب القضاء: المساواة التامة بين الخصمين في المجلس والاستماع والنظر، وتحريم القضاء حال الغضب الشديد أو الجوع المفرط، وتحريم الرشوة والهدية للقاضي.',
          'قاعدة الإثبات الذهبية: «البينة على المدّعي واليمين على من أنكر»، ولا يُحكم بمجرد الدعوى دون دليل.',
          'الشهادة: تجب إقامة الشهادة بالحق دون كتمانها، ويحرم الزور وشهادة الكذب (وهي من أكبر الكبائر).',
          'الصلح والتحكيم: «الصلح خير»؛ وهو جائز بين الناس في الحقوق المالية والخصومات ما لم يظلم ضعيفاً أو يخالف شرعاً.',
        ],
        rulingsEn: [
          'Judges must treat litigants with strict equality, avoid ruling while angry, and strictly reject bribes or gifts.',
          'Burden of proof rests on the claimant; oath rests on the respondent.',
          'Bearing truthful witness is a duty; perjury is among the gravest sins.',
          'Amicable mediation is encouraged whenever it upholds lawful justice.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَىٰ أَنفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾',
            textEn: 'O you who believe, be persistently standing firm in justice, witnesses for Allah, even if it be against yourselves or parents and relatives.',
            sourceAr: 'سورة النساء: ١٣٥',
            sourceEn: 'Surah Al-Nisa 4:135',
          },
          {
            type: 'hadith',
            textAr: '«الْبَيِّنَةُ عَلَى الْمُدَّعِي وَالْيَمِينُ عَلَى مَنْ أَنْكَرَ».',
            textEn: 'The burden of proof is upon the claimant, and the oath is upon the one who denies.',
            sourceAr: 'رواه البيهقي والترمذي وحسّنه النووي',
            sourceEn: 'Al-Bayhaqi & Al-Tirmidhi (Nawawi #33)',
          },
        ],
        madhhabNoteAr:
          'أقرّ الفقهاء قبول القرائن المعتبرة والوسائل الحديثة الموثوقة في الإثبات (كالوثائق الرسمية والفحوص العلمية) متى أفادت القطع أو غلبة الظن المنضبطة.',
        madhhabNoteEn:
          'Contemporary Islamic jurisprudence recognizes verified modern documentation and forensic evidence within lawful judicial frameworks.',
        practicalTipAr:
          'السعي في الإصلاح بين المتخاصمين بالعدل والتأليف من أعظم القربات التي تفوق كثيراً من النوافل.',
        practicalTipEn:
          'Fair reconciliation between disputing people ranks among the most rewarded charitable acts.',
        keywords: ['القضاء', 'الشهادة', 'البينة', 'الصلح', 'التحكيم', 'العدل'],
      },
    ],
  },
  {
    id: 'siyar-covenants',
    volume: 3,
    order: 12,
    titleAr: 'كتاب السير والعهود وأخلاق العلاقات الإنسانية',
    titleEn: 'Book of Covenants, Coexistence & Civic Ethics',
    subtitleAr: 'الوفاء بالعهود والمواثيق · البر والعدل في المعاملة · الضوابط الأخلاقية والإنسانية',
    subtitleEn: 'Honoring Treaties · Justice & Kindness to All · Ethical Safeguards',
    chapters: [
      {
        id: 'siyar-covenants-ethics',
        titleAr: 'الوفاء بالعهود والبر والقسط وضوابط السلم والإنسانية',
        titleEn: 'Honoring Covenants, Peaceful Coexistence & Humanitarian Ethics',
        summaryAr:
          'يرسّخ فقه السنّة أن الأصل في علاقات المسلمين بغيرهم هو السلم والبر والقسط والوفاء التام بالعهود والمواثيق، مع صون الكرامة الإنسانية وحرمة الغدر.',
        summaryEn:
          'Fiqh al-Sunnah affirms that peaceful relations, kindness, fairness, and strict fidelity to covenants are foundational Islamic principles.',
        rulingsAr: [
          'البر والقسط: أمر القرآن بالبر والعدل والإحسان إلى المسالمين من كل دين؛ لقوله تعالى: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ... أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾.',
          'الوفاء بالعقود والمواثيق: الغدر ونقض العهد محرّمان شرعاً، ويجب احترام قوانين ونظم البلاد التي يقيم فيها المسلم أو يدخلها بأمان وتأشيرة.',
          'الضوابط الإنسانية الصارمة: حرّم الإسلام الاعتداء على المدنيين والنساء والأطفال والشيوخ ودور العبادة والأشجار والمصالح العامة.',
          'الأمر بالمعروف والنهي عن المنكر: يكون بالحكمة والموعظة الحسنة والرفق والقدوة الصالحة دون أذى أو تعدٍّ.',
        ],
        rulingsEn: [
          'Kindness and fairness toward peaceful people of all backgrounds are expressly commanded in the Quran (60:8).',
          'Honoring treaties, contracts, and lawful residency agreements is obligatory; treachery is strictly forbidden.',
          'Strict humanitarian rules forbid harming non-combatants, children, elders, houses of worship, or public infrastructure.',
          'Encouraging good is practiced through wisdom, gentleness, and upright example.',
        ],
        evidences: [
          {
            type: 'quran',
            textAr: '﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾',
            textEn: 'Allah does not forbid you from those who do not fight you because of religion and do not expel you from your homes — from being righteous toward them and acting justly toward them. Indeed, Allah loves those who act justly.',
            sourceAr: 'سورة الممتحنة: ٨',
            sourceEn: 'Surah Al-Mumtahanah 60:8',
          },
          {
            type: 'quran',
            textAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾',
            textEn: 'O you who believe, fulfill all contracts and obligations.',
            sourceAr: 'سورة المائدة: ١',
            sourceEn: 'Surah Al-Ma’idah 5:1',
          },
        ],
        madhhabNoteAr:
          'أكّد الأزهر الشريف وعلماء العصر أن المواطنة الكاملة والعدل والوفاء بالمواثيق الدولية والوطنية من صميم مقاصد الشريعة ووثيقة المدينة المنورة.',
        madhhabNoteEn:
          'Al-Azhar and contemporary jurists affirm equal citizenship, honoring covenants, and peaceful coexistence rooted in the Charter of Madinah.',
        practicalTipAr:
          'كن سفيراً للخلق الإسلامي بالصدق والأمانة والوفاء بالمواعيد واحترام الجار أينما كنت.',
        practicalTipEn:
          'Represent Islamic ethics through honesty, punctuality, trustworthiness, and neighborly kindness everywhere.',
        keywords: ['السير', 'العهود', 'المواثيق', 'التعايش', 'البر والقسط', 'المواطنة'],
      },
    ],
  },
];

export const FIQH_SUNNAH_PROGRESS_KEY = 'zahed_fiqh_sunnah_progress_v1';

export interface FiqhSunnahProgress {
  readChapterIds: string[];
  bookmarkedChapterIds: string[];
}

export function loadFiqhSunnahProgress(): FiqhSunnahProgress {
  try {
    const raw = localStorage.getItem(FIQH_SUNNAH_PROGRESS_KEY);
    if (!raw) return { readChapterIds: [], bookmarkedChapterIds: [] };
    const parsed = JSON.parse(raw) as Partial<FiqhSunnahProgress>;
    return {
      readChapterIds: Array.isArray(parsed.readChapterIds) ? parsed.readChapterIds : [],
      bookmarkedChapterIds: Array.isArray(parsed.bookmarkedChapterIds)
        ? parsed.bookmarkedChapterIds
        : [],
    };
  } catch {
    return { readChapterIds: [], bookmarkedChapterIds: [] };
  }
}

export function saveFiqhSunnahProgress(progress: FiqhSunnahProgress): void {
  try {
    localStorage.setItem(FIQH_SUNNAH_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

export function getTotalFiqhSunnahChapters(): number {
  return FIQH_SUNNAH_BOOKS.reduce((acc, b) => acc + b.chapters.length, 0);
}
