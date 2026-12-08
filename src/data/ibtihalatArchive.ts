/**
 * Verified Egyptian Ibtihalat, Tawashih & Rare Radio Recitations Archive
 * ----------------------------------------------------------------------
 * Every track uses a live HTTP-200 + CORS-enabled Archive.org MP3 stream.
 */

export type MunshidId =
  | 'all'
  | 'naqshabandi'
  | 'tobar'
  | 'imran'
  | 'fashni'
  | 'bayumi';

export type IbtihalKind = 'ibtihal' | 'tawshih' | 'rare_radio';

export interface IbtihalTrack {
  id: string;
  munshidId: Exclude<MunshidId, 'all'>;
  munshidAr: string;
  munshidEn: string;
  titleAr: string;
  titleEn: string;
  kind: IbtihalKind;
  duration: string;
  excerptAr: string;
  archiveId: string;
  fileName: string;
}

export const MUNSHID_FILTERS: Array<{ id: MunshidId; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع أعلام الابتهال والتواشيح', en: 'All Masters of Ibtihalat' },
  { id: 'naqshabandi', ar: 'الشيخ سيد النقشبندي', en: 'Sheikh Sayed Al-Naqshabandi' },
  { id: 'tobar', ar: 'الشيخ نصر الدين طوبار', en: 'Sheikh Nasr El-Din Tobar' },
  { id: 'imran', ar: 'الشيخ محمد عمران', en: 'Sheikh Muhammad Imran' },
  { id: 'fashni', ar: 'الشيخ طه الفشني', en: 'Sheikh Taha Al-Fashni' },
  { id: 'bayumi', ar: 'الشيخ عبد السميع بيومي وبطانته', en: 'Sheikh Abdel-Samee Bayumi & Chorus' },
];

export const IBTIHALAT_TRACKS: IbtihalTrack[] = [
  // =========================================================================
  // الشيخ سيد النقشبندي (رحمه الله)
  // =========================================================================
  {
    id: 'naqsh-mawlay',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'مولاي إني ببابك قد بسطت يدي',
    titleEn: 'Mawlay Inni Bi-Babika (Without Music)',
    kind: 'ibtihal',
    duration: '04:40',
    excerptAr: 'مولاي إني ببابك قد بسطتُ يدي، مَن لي ألوذ به إلاك يا سندي؟',
    archiveId: 'mwlay.naqshabandy',
    fileName: 'نشيد مولاى للشيخ النقشبندي - بدون موسيقى.mp3',
  },
  {
    id: 'naqsh-ya-khaliqi',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'يا خالقي أنا لست أعلن شكوتي',
    titleEn: 'Ya Khaliqi Ana Lastu Ulinu Shakwati',
    kind: 'ibtihal',
    duration: '04:08',
    excerptAr: 'يا خالقي أنا لستُ أُعلن شكوتي إلا إليك، فأنت أرحمُ راحمِ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي يا خالقي أنا لست أعلن شكوتي من روائع الابتهالات جودة عالية HD.mp3',
  },
  {
    id: 'naqsh-al-nafs',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'النفس تشكو ومن يدري بما فيها',
    titleEn: 'Al-Nafs Tashku Wa Man Yadri Bima Fiha',
    kind: 'ibtihal',
    duration: '03:52',
    excerptAr: 'النفسُ تشكو ومن يدري بما فيها إلا الذي صاغها سبحان باريها.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي النفس تشكو ومن يدري بما فيها من روائع الابتهالات جودة عالية HD.mp3',
  },
  {
    id: 'naqsh-rabbana-afrigh',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'ربنا أفرغ علينا منك صبراً',
    titleEn: 'Rabbana Afrigh Alayna Minka Sabran',
    kind: 'ibtihal',
    duration: '02:26',
    excerptAr: 'ربنا أفرغ علينا منك صبراً وثبّت أقدامنا وانصرنا يا رب العالمين.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي ربنا أفرغ علينا منك صبرا جودة عالية HD.mp3',
  },
  {
    id: 'naqsh-ya-man-alayhi',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'يا من عليه مدى الأيام معتمدي',
    titleEn: 'Ya Man Alayhi Mada Al-Ayyam Mutamadi',
    kind: 'ibtihal',
    duration: '03:23',
    excerptAr: 'يا من عليه مدى الأيام معتمدي، أنت الكريم الذي لا يُغلقُ بابُه.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي يا من عليه مدى الأيام معتمدي جودة عالية HD.mp3',
  },
  {
    id: 'naqsh-ya-man-lahu-satr',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'يا من له سترٌ عليّ جميل',
    titleEn: 'Ya Man Lahu Satrun Alayya Jamil',
    kind: 'ibtihal',
    duration: '03:13',
    excerptAr: 'يا من له سترٌ عليّ جميل، إن ضاق بي أمري فأنت وكيل.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي يا من له ستر علي جميل جودة عالية HD.mp3',
  },
  {
    id: 'naqsh-subhanaka-allahumma',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'سبحانك اللهم من خالق إليه نسعى',
    titleEn: 'Subhanaka Allahumma Min Khaliqin',
    kind: 'ibtihal',
    duration: '02:44',
    excerptAr: 'سبحانك اللهم من خالقٍ إليه نسعى وإليه المصير.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي سبحانك اللهم من خالق إليه نسعى جودة عالية HD.mp3',
  },
  {
    id: 'naqsh-ilahi-huwa-al-khaliq',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'إلهي هو الخالق الواحد',
    titleEn: 'Ilahi Huwa Al-Khaliq Al-Wahid',
    kind: 'ibtihal',
    duration: '03:32',
    excerptAr: 'إلهي هو الخالقُ الواحدُ، له الكونُ يخشعُ والساجدُ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي إلهي هو الخالق الواحد جودة عالية HD.mp3',
  },
  {
    id: 'naqsh-talaat-turattil',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'طلعت ترتّل للحياة كتابها سمحاء',
    titleEn: 'Talaat Turattil Lil-Hayat Kitabaha',
    kind: 'ibtihal',
    duration: '04:25',
    excerptAr: 'طلعت ترتّل للحياة كتابَها سمحاءَ تهدي العالمينَ سناءَ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي _ طلعت ترتل للحياة كتابها سمحاء _ من روائع الابتهالات [az9N2S0SHkM].mp3',
  },
  {
    id: 'naqsh-liannak-rabbi',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'لأنك ربي عشت عمري آملاً',
    titleEn: 'Li-Annaka Rabbi Ishtu Umri Amilan',
    kind: 'ibtihal',
    duration: '03:25',
    excerptAr: 'لأنك ربي عشتُ عمري آملاً، وفي رحاب رضاك أرجو مأمني.',
    archiveId: '20251201_20251201_0114',
    fileName: 'الشيخ سيد النقشبندي _ لأنك ربي عشت عمري آملا _ جودة عالية HD [qDszsZkN1_I].mp3',
  },
  {
    id: 'naqsh-burda',
    munshidId: 'naqshabandi',
    munshidAr: 'الشيخ سيد النقشبندي',
    munshidEn: 'Sheikh Sayed Al-Naqshabandi',
    titleAr: 'قصيدة البردة الشريفة (كاملة)',
    titleEn: 'Qasidat Al-Burda (Complete)',
    kind: 'tawshih',
    duration: '24:11',
    excerptAr: 'مولاي صلّ وسلّم دائماً أبداً على حبيبك خير الخلق كلّهمِ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'النقشبندى البردة.mp3',
  },

  // =========================================================================
  // الشيخ نصر الدين طوبار (رحمه الله)
  // =========================================================================
  {
    id: 'tobar-subhanak-dhul-jalal',
    munshidId: 'tobar',
    munshidAr: 'الشيخ نصر الدين طوبار',
    munshidEn: 'Sheikh Nasr El-Din Tobar',
    titleAr: 'سبحانك ذو الجلال الحق رحمته ظل لقدرته',
    titleEn: 'Subhanaka Dhul-Jalal Al-Haqq',
    kind: 'ibtihal',
    duration: '07:43',
    excerptAr: 'سبحانك ذو الجلالِ الحقّ، رحمته ظلٌّ لقدرته، ومغفرته رجاءٌ لكل تائب.',
    archiveId: '20251201_20251201_0114',
    fileName: 'ابتهال سبحانك ذو الجلال الحق رحمته ظل لقدرته @ الشيخ نصر الدين طوبار.mp3',
  },
  {
    id: 'tobar-hamdan-ilayk',
    munshidId: 'tobar',
    munshidAr: 'الشيخ نصر الدين طوبار',
    munshidEn: 'Sheikh Nasr El-Din Tobar',
    titleAr: 'حمداً إليك (تسجيل كامل)',
    titleEn: 'Hamdan Ilayka (Complete Recording)',
    kind: 'ibtihal',
    duration: '09:56',
    excerptAr: 'حمداً إليك على نعماك يا سندي، ما أشرق الصبح أو سار الدجى بيدي.',
    archiveId: '20251201_20251201_0114',
    fileName: 'حمدا إليك .. من اروع ابتهالات الشيخ نصر الدين طوبار .. كامل لأول مرة وبأعلى جودة.mp3',
  },
  {
    id: 'tobar-subhan-dhatik',
    munshidId: 'tobar',
    munshidAr: 'الشيخ نصر الدين طوبار',
    munshidEn: 'Sheikh Nasr El-Din Tobar',
    titleAr: 'سبحان ذاتك يا من لا شبيه له',
    titleEn: 'Subhana Dhatika Ya Man La Shabiha Lahu',
    kind: 'ibtihal',
    duration: '04:20',
    excerptAr: 'سبحان ذاتك يا من لا شبيه له، يا من تفرّد بالآلاء والعظم.',
    archiveId: '20251201_20251201_0114',
    fileName: 'سبحان ذاتك يامن لاشبيه له للمبتهل الشيخ نصر الدين طوبار ولقطات من بدائع الخلق.mp3',
  },
  {
    id: 'tobar-fil-ard-anta',
    munshidId: 'tobar',
    munshidAr: 'الشيخ نصر الدين طوبار',
    munshidEn: 'Sheikh Nasr El-Din Tobar',
    titleAr: 'في الأرض أنت وفي السماء إله',
    titleEn: 'Fil-Ard Anta Wa Fis-Sama Ilah',
    kind: 'ibtihal',
    duration: '10:16',
    excerptAr: 'في الأرضِ أنتَ وفي السماءِ إلهُ، ولك القلوبُ تضرّعاً تتآوّهُ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'فى الارض انت وفى السماء اله- نصر الدين طوبار رحمة الله عليه - فذكر.mp3',
  },

  // =========================================================================
  // الشيخ محمد عمران (رحمه الله)
  // =========================================================================
  {
    id: 'imran-subhan-man-anat',
    munshidId: 'imran',
    munshidAr: 'الشيخ محمد عمران',
    munshidEn: 'Sheikh Muhammad Imran',
    titleAr: 'سبحان من عنت الوجوه لوجهه',
    titleEn: 'Subhana Man Anat Al-Wujuh Li-Wajhihi',
    kind: 'ibtihal',
    duration: '04:42',
    excerptAr: 'سبحان من عَنت الوجوهُ لوجههِ، وله الرقابُ تواضعاً تتذلّلُ.',
    archiveId: '20251201_20251201_0114',
    fileName: '12- سبحان من عنت الوجوه لوجهه _ الشيخ محمد عمران _ جودة عالية HD [OkX1SpL32Ro].mp3',
  },
  {
    id: 'imran-ilahi-abduka',
    munshidId: 'imran',
    munshidAr: 'الشيخ محمد عمران',
    munshidEn: 'Sheikh Muhammad Imran',
    titleAr: 'إلهي عبدك الجاني أتاكا',
    titleEn: 'Ilahi Abduka Al-Jani Ataka',
    kind: 'ibtihal',
    duration: '04:08',
    excerptAr: 'إلهي عبدك الجاني أتاكا، مقراً بالذنوب وقد دعاكا؛ فإن تغفر فأنت لذاك أهلٌ.',
    archiveId: '20251201_20251201_0114',
    fileName: '13- إلهى عبدك الجانى أتاكا الشيخ محمد عمران جودة عالية HD.mp3',
  },
  {
    id: 'imran-fi-laylatin',
    munshidId: 'imran',
    munshidAr: 'الشيخ محمد عمران',
    munshidEn: 'Sheikh Muhammad Imran',
    titleAr: 'في ليلة هزّت الدنيا عجائبها',
    titleEn: 'Fi Laylatin Hazzat Al-Dunya Ajaibuha',
    kind: 'ibtihal',
    duration: '04:20',
    excerptAr: 'في ليلةٍ هزّت الدنيا عجائبُها، أشرق النورُ المبينُ على الوجودِ رحمةً.',
    archiveId: '20251201_20251201_0114',
    fileName: '15- فى ليلة هزت الدنيا عجائبها الشيخ محمد عمران جودة عالية HD.mp3',
  },
  {
    id: 'imran-milad-taha',
    munshidId: 'imran',
    munshidAr: 'الشيخ محمد عمران',
    munshidEn: 'Sheikh Muhammad Imran',
    titleAr: 'ميلاد طه (ﷺ)',
    titleEn: 'Milad Taha (Peace Be Upon Him)',
    kind: 'tawshih',
    duration: '04:31',
    excerptAr: 'بميلاد طه أشرقت شمسُ الهدى، وعمّت الأرضَ السكينةُ والندى.',
    archiveId: '20251201_20251201_0114',
    fileName: '251215 __ ميلاد طه __ محمد عمران [abmQrc0Rhjk].mp3',
  },
  {
    id: 'imran-man-yakshif-al-durr',
    munshidId: 'imran',
    munshidAr: 'الشيخ محمد عمران',
    munshidEn: 'Sheikh Muhammad Imran',
    titleAr: 'من يكشف الضر غير الواحد الأحد',
    titleEn: 'Man Yakshif Al-Durr Ghayr Al-Wahid Al-Ahad',
    kind: 'ibtihal',
    duration: '03:32',
    excerptAr: 'مَن يكشف الضرّ غير الواحد الأحد؟ ومن يجيب دعاءَ المضطرّ إن سألا؟',
    archiveId: '20251201_20251201_0114',
    fileName: 'من يكشف الضر غير الواحد الأحد .. الشيخ محمد عمران.mp3',
  },

  // =========================================================================
  // الشيخ طه الفشني (عمدة التواشيح وتلاوات إذاعية نادرة ١٩٥٧ و١٩٦١م)
  // =========================================================================
  {
    id: 'fashni-ya-ayyuha-mukhtar',
    munshidId: 'fashni',
    munshidAr: 'الشيخ طه الفشني',
    munshidEn: 'Sheikh Taha Al-Fashni',
    titleAr: 'يا أيها المختار من خير الورى',
    titleEn: 'Ya Ayyuha Al-Mukhtar Min Khayr Al-Wara',
    kind: 'ibtihal',
    duration: '10:40',
    excerptAr: 'يا أيها المختارُ من خير الورى، صلى عليك اللهُ ما هبّ الصبا.',
    archiveId: '20251201_20251201_0114',
    fileName: 'ابتهال يا أيها المختار من خير الورى - طه الفشني.mp3',
  },
  {
    id: 'fashni-bushraki-ya-nafs',
    munshidId: 'fashni',
    munshidAr: 'الشيخ طه الفشني',
    munshidEn: 'Sheikh Taha Al-Fashni',
    titleAr: 'بشراكِ يا نفس',
    titleEn: 'Bushraki Ya Nafs',
    kind: 'ibtihal',
    duration: '07:15',
    excerptAr: 'بشراكِ يا نفسُ هذا العفوُ مقتربٌ، فاستغفري اللهَ إن اللهَ توّابُ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'ابتهالات القارئ الشيخ طه الفشني - بشراك يانفس.mp3',
  },
  {
    id: 'fashni-ya-habibi',
    munshidId: 'fashni',
    munshidAr: 'الشيخ طه الفشني',
    munshidEn: 'Sheikh Taha Al-Fashni',
    titleAr: 'يا حبيبي ليس لي في الدنيا سواك',
    titleEn: 'Ya Habibi Laysa Li Fid-Dunya Siwak',
    kind: 'ibtihal',
    duration: '08:56',
    excerptAr: 'يا حبيبي ليس لي في الدنيا سواك، أنتَ مقصودي ورضاكَ غايةُ المُنى.',
    archiveId: '20251201_20251201_0114',
    fileName: 'ياحبيبي ليس لي في الدنيا سواك - إبتهال الشيخ طه الفشني.mp3',
  },
  {
    id: 'fashni-rare-1957',
    munshidId: 'fashni',
    munshidAr: 'الشيخ طه الفشني',
    munshidEn: 'Sheikh Taha Al-Fashni',
    titleAr: 'سورة آل عمران (١٨٦–٢٠٠) بروايتي حفص وورش — الإذاعة المصرية ١٩٥٧م',
    titleEn: 'Surah Al-Imran 186–200 (Hafs & Warsh — Rare 1957 Radio)',
    kind: 'rare_radio',
    duration: '26:30',
    excerptAr: 'تلاوة تاريخية نادرة للشيخ طه الفشني من أرشيف الإذاعة المصرية عام ١٩٥٧م.',
    archiveId: '1-80-1960',
    fileName: 'الشيخ طه الفشني  سورة آل عمران 186-200  تلاوة نادرة جدا بروايتي حفص وورش  الإذاعة المصرية 1957م.mp3',
  },
  {
    id: 'fashni-rare-1961',
    munshidId: 'fashni',
    munshidAr: 'الشيخ طه الفشني',
    munshidEn: 'Sheikh Taha Al-Fashni',
    titleAr: 'سورة القمر وأول سورة الرحمن — الإذاعة المصرية ١٩٦١م',
    titleEn: 'Surah Al-Qamar & Al-Rahman (Rare 1961 Radio)',
    kind: 'rare_radio',
    duration: '29:15',
    excerptAr: 'تلاوة إذاعية نادرة لعميد التواشيح الشيخ طه الفشني عام ١٩٦١م.',
    archiveId: '1-80-1960',
    fileName: 'عمدة التواشيح طه الفشني يتألق في فن التلاوة سورة القمر وأول سورة الرحمن  الإذاعة المصرية 1961 نادر.mp3',
  },

  // =========================================================================
  // الشيخ عبد السميع بيومي وبطانته (تواشيح دينية تراثية)
  // =========================================================================
  {
    id: 'bayumi-badr',
    munshidId: 'bayumi',
    munshidAr: 'الشيخ عبد السميع بيومي وبطانته',
    munshidEn: 'Sheikh Abdel-Samee Bayumi & Chorus',
    titleAr: 'بدرٌ من العلياء',
    titleEn: 'Badrun Min Al-Alya (Tawshih)',
    kind: 'tawshih',
    duration: '07:10',
    excerptAr: 'بدرٌ من العلياء لاح سناهُ، فتألّقت بضيائهِ الأكوانُ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'ابتهال بدر من العلياء للشيخ عبد السميع بيومى وبطانته.mp3',
  },
  {
    id: 'bayumi-rabb-samawat',
    munshidId: 'bayumi',
    munshidAr: 'الشيخ عبد السميع بيومي وبطانته',
    munshidEn: 'Sheikh Abdel-Samee Bayumi & Chorus',
    titleAr: 'ربّ السماوات العلا',
    titleEn: 'Rabb Al-Samawat Al-Ula (Tawshih)',
    kind: 'tawshih',
    duration: '09:13',
    excerptAr: 'ربّ السماواتِ العُلا أنتَ الذي يُرجى ويُقصدُ في الشدائدِ والرخاء.',
    archiveId: '20251201_20251201_0114',
    fileName: 'رب السماوات العلا للشيخ عبد السميع بيومى وبطانته.mp3',
  },
  {
    id: 'bayumi-shawq',
    munshidId: 'bayumi',
    munshidAr: 'الشيخ عبد السميع بيومي وبطانته',
    munshidEn: 'Sheikh Abdel-Samee Bayumi & Chorus',
    titleAr: 'شوقٌ تغنّى بالفؤاد',
    titleEn: 'Shawqun Taghanna Bil-Fuad (Tawshih)',
    kind: 'tawshih',
    duration: '07:50',
    excerptAr: 'شوقٌ تغنّى بالفؤادِ فهزّهُ، حباً لربٍّ واسعِ الإحسانِ.',
    archiveId: '20251201_20251201_0114',
    fileName: 'شوق تغنى بالفؤاد للشيخ عبد السميع بيومى وبطانته.mp3',
  },
];

export function getIbtihalStreamUrl(track: IbtihalTrack): string {
  return `https://archive.org/download/${track.archiveId}/${encodeURIComponent(track.fileName)}`;
}
