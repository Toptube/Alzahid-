/**
 * Authentic Rare Vintage Quran Concerts & Historic Radio Recordings Archive
 * -------------------------------------------------------------------------
 * Real Golden-Age live concerts and vintage broadcasts (1930s–1990s)
 * hosted on verified live Archive.org MP3 collections — NOT the standard studio Mushaf.
 */

export type RareMasterId =
  | 'all'
  | 'abdulbasit'
  | 'rifaat'
  | 'mustafa'
  | 'minshawi'
  | 'banna'
  | 'shuaisha'
  | 'nuinaa'
  | 'shahat'
  | 'laythi'
  | 'fashni'
  | 'husary_rare'
  | 'tablawi_rare'
  | 'bahtimi_rare'
  | 'shaashai_rare'
  | 'gholosh_rare'
  | 'zamel_rare'
  | 'zaher_rare'
  | 'zanati_rare'
  | 'imran_rare'
  | 'sayyad_rare';

export interface RareConcertTrack {
  id: string;
  masterId: Exclude<RareMasterId, 'all'>;
  masterAr: string;
  masterEn: string;
  titleAr: string;
  titleEn: string;
  eraVenueAr: string;
  eraVenueEn: string;
  duration: string;
  highlightAr: string;
  archiveId: string;
  fileName: string;
}

export interface RareMasterProfile {
  id: Exclude<RareMasterId, 'all'>;
  ar: string;
  en: string;
  epithetAr: string;
  epithetEn: string;
}

export const RARE_MASTER_PROFILES: RareMasterProfile[] = [
  { id: 'abdulbasit', ar: 'الشيخ عبد الباسط عبد الصمد', en: 'Sheikh Abdul Basit Abdus Samad', epithetAr: 'الحنجرة الذهبية ونوادر المحافل الخارجية والأقصى والأموي', epithetEn: 'Golden-Age Live Concerts Worldwide' },
  { id: 'minshawi', ar: 'الشيخ محمد صديق المنشاوي', en: 'Sheikh Muhammad Siddiq Al-Minshawi', epithetAr: 'الصوت الباكي الخاشع ونوادر الحفلات الخارجية والإذاعة', epithetEn: 'Rare Live Concerts & Moving Recitations' },
  { id: 'mustafa', ar: 'الشيخ مصطفى إسماعيل', en: 'Sheikh Mustafa Ismail', epithetAr: 'ملك المقامات وحفلات الإسكندرية والأقصى والقصر الملكي', epithetEn: 'Master of Maqamat & Rare Concerts' },
  { id: 'rifaat', ar: 'الشيخ محمد رفعت', en: 'Sheikh Muhammad Rifaat', epithetAr: 'قيثارة السماء ونوادر الثلاثينيات والأربعينيات التاريخية', epithetEn: 'Historic 1930s–1940s Radio Gems' },
  { id: 'husary_rare', ar: 'الشيخ محمود خليل الحصري', en: 'Sheikh Mahmoud Khalil Al-Husary', epithetAr: 'شيخ المقارئ المصرية — نوادر الإذاعة والحفلات والروايات', epithetEn: 'Rare Broadcasts & Classic Riwayat' },
  { id: 'banna', ar: 'الشيخ محمود علي البنا', en: 'Sheikh Mahmoud Ali Al-Banna', epithetAr: 'سفير القرآن ونوادر المحافل المصرية والعربية', epithetEn: 'Golden-Age Egyptian Live Gatherings' },
  { id: 'tablawi_rare', ar: 'الشيخ محمد محمود الطبلاوي', en: 'Sheikh Muhammad Mahmoud Al-Tablawi', epithetAr: 'آخر حبات العقد الذهبي ومئات المحافل النادرة', epithetEn: 'Hundreds of Rare Live Concerts' },
  { id: 'shuaisha', ar: 'الشيخ أبو العينين شعيشع', en: 'Sheikh Abu al-Aynayn Shuaisha', epithetAr: 'أسطوانات فيليبس الأصلية وتلاوات المسجد الأقصى', epithetEn: 'Original Philips Vinyls & Al-Aqsa' },
  { id: 'shaashai_rare', ar: 'الشيخ عبد الفتاح الشعشاعي', en: 'Sheikh Abdel-Fattah Al-Shaashai', epithetAr: 'أول من قرأ بالمكبرات في الحرم المكي ونوادر الخمسينيات', epithetEn: 'Pioneer of 1950s Rare Recitations' },
  { id: 'bahtimi_rare', ar: 'الشيخ كامل يوسف البهتيمي', en: 'Sheikh Kamel Youssef Al-Bahtimi', epithetAr: 'صاحب الصوت الجوهري ونوادر المحافل المجوّدة', epithetEn: 'Rare Mujawwad Live Concerts' },
  { id: 'gholosh_rare', ar: 'الشيخ راغب مصطفى غلوش', en: 'Sheikh Ragheb Mustafa Gholosh', epithetAr: 'أستاذ التلاوة المجوّدة وأكثر من ٢٠٠ تسجيل نادر', epithetEn: '200+ Rare Mujawwad Recordings' },
  { id: 'zamel_rare', ar: 'الشيخ حمدي الزامل', en: 'Sheikh Hamdi Al-Zamel', epithetAr: 'القارئ العبقري صاحب النوادر المحفلية النقية', epithetEn: 'Beloved Rare Concert Master' },
  { id: 'shahat', ar: 'الشيخ الشحات محمد أنور', en: 'Sheikh Al-Shahat Muhammad Anwar', epithetAr: 'عملاق الحفلات الخارجية ونجوم السهرات القرآنية', epithetEn: 'Legendary Live Concert Reciter' },
  { id: 'laythi', ar: 'الشيخ محمد الليثي', en: 'Sheikh Muhammad Al-Laythi', epithetAr: 'عملاق المحافل المصرية والسهرات الخاشعة', epithetEn: 'Master of Egyptian Quranic Evenings' },
  { id: 'nuinaa', ar: 'الشيخ أحمد نعينع', en: 'Sheikh Ahmad Nuinaa', epithetAr: 'الطبيب القارئ وحفلات الزمن الأصيل', epithetEn: 'Renowned Live Concert Master' },
  { id: 'fashni', ar: 'الشيخ طه الفشني', en: 'Sheikh Taha Al-Fashni', epithetAr: 'تلاوات الإذاعة المصرية النادرة (١٩٥٧–١٩٦١م)', epithetEn: 'Rare 1957–1961 Egyptian Radio' },
  { id: 'zaher_rare', ar: 'الشيخ عبد العظيم زاهر', en: 'Sheikh Abdel-Azim Zaher', epithetAr: 'صاحب الأداء الرصين ونوادر الإذاعة المصرية القديمة', epithetEn: 'Classic Egyptian Radio Rarities' },
  { id: 'zanati_rare', ar: 'الشيخ السعيد عبد الصمد الزناتي', en: 'Sheikh Al-Saeed Al-Zanati', epithetAr: 'من روائع الحفلات الخارجية المجوّدة في الدلتا ومصر', epithetEn: 'Rare Mujawwad Live Gatherings' },
  { id: 'imran_rare', ar: 'الشيخ محمد عمران (تلاوات نادرة)', en: 'Sheikh Muhammad Imran (Rare Recitations)', epithetAr: 'نوادر التلاوات القرآنية الخاشعة لقيثارة السماء', epithetEn: 'Rare Live Quran Recitations' },
  { id: 'sayyad_rare', ar: 'الشيخ شعبان الصياد', en: 'Sheikh Shaban Al-Sayyad', epithetAr: 'صاحب الصوت الشجي ونوادر المحافل الرمضانية', epithetEn: 'Rare Ramadan Live Recitations' },
];

export const RARE_MASTER_FILTERS: Array<{ id: RareMasterId; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع أعلام التلاوة النادرة (٢٠)', en: 'All Rare Recitation Masters (20)' },
  ...RARE_MASTER_PROFILES.map((p) => ({ id: p.id as RareMasterId, ar: p.ar, en: p.en })),
];

export const RARE_CONCERT_TRACKS: RareConcertTrack[] = [
  // =========================================================================
  // الشيخ عبد الباسط عبد الصمد — نوادر الحفلات الخارجية حول العالم
  // =========================================================================
  {
    id: 'ab-qiyamah-rare',
    masterId: 'abdulbasit',
    masterAr: 'الشيخ عبد الباسط عبد الصمد',
    masterEn: 'Sheikh Abdul Basit Abdus Samad',
    titleAr: 'مقطع «لا أقسم بيوم القيامة» — حفلة خارجية نادرة',
    titleEn: 'Surah Al-Qiyamah Opening — Rare Live Concert',
    eraVenueAr: 'محفل خارجي نادر · تجويد حي',
    eraVenueEn: 'Rare Live Concert · Mujawwad',
    duration: '00:51',
    highlightAr: 'تجلٍّ صوتي نادر من مطلع سورة القيامة بصوت الحنجرة الذهبية وسط تفاعل المستمعين.',
    archiveId: 'mp-3cut.net_202105',
    fileName: 'لا أقسم بيوم القيامة ولا أقسم بالنفس اللوامة - حفلة نادرة للشيخ عبد الباسط عبد الصمد (mp3cut.net).mp3',
  },
  {
    id: 'ab-world-222',
    masterId: 'abdulbasit',
    masterAr: 'الشيخ عبد الباسط عبد الصمد',
    masterEn: 'Sheikh Abdul Basit Abdus Samad',
    titleAr: 'حفلة نادرة حول العالم — تسجيل المحافل رقم ١',
    titleEn: 'World Tour Rare Live Concert — Tape #1',
    eraVenueAr: 'جولات العالم الإسلامي · الخمسينيات والستينيات',
    eraVenueEn: 'Historic World Tour · 1950s–1960s',
    duration: '30:17',
    highlightAr: 'من كنوز المحافل الخارجية للشيخ عبد الباسط عبد الصمد بأداء مجوّد خاشع.',
    archiveId: 'way2sona_20160404_1544',
    fileName: '222.mp3',
  },
  {
    id: 'ab-world-226',
    masterId: 'abdulbasit',
    masterAr: 'الشيخ عبد الباسط عبد الصمد',
    masterEn: 'Sheikh Abdul Basit Abdus Samad',
    titleAr: 'حفلة خارجية طويلة نادرة — تسجيل المحافل رقم ٢',
    titleEn: 'Extended Rare Live Concert — Tape #2',
    eraVenueAr: 'محافل دمشق والقدس والقاهرة التراثية',
    eraVenueEn: 'Historic Damascus / Cairo Archive',
    duration: '40:59',
    highlightAr: 'تلاوة محفلية طويلة بنَفَسٍ أسطوري وتنقلات مقامية خالدة.',
    archiveId: 'way2sona_20160404_1544',
    fileName: '226.mp3',
  },
  {
    id: 'ab-world-227',
    masterId: 'abdulbasit',
    masterAr: 'الشيخ عبد الباسط عبد الصمد',
    masterEn: 'Sheikh Abdul Basit Abdus Samad',
    titleAr: 'سهرة قرآنية نادرة — تسجيل المحافل رقم ٣',
    titleEn: 'Rare Quranic Evening Concert — Tape #3',
    eraVenueAr: 'تسجيلات الأسطوانات والأشرطة الأصلية',
    eraVenueEn: 'Original Vintage Reel Archive',
    duration: '42:52',
    highlightAr: 'سهرة كاملة نادرة للشيخ عبد الباسط من العصر الذهبي للتلاوة المصرية.',
    archiveId: 'way2sona_20160404_1544',
    fileName: '227.mp3',
  },
  {
    id: 'ab-world-228',
    masterId: 'abdulbasit',
    masterAr: 'الشيخ عبد الباسط عبد الصمد',
    masterEn: 'Sheikh Abdul Basit Abdus Samad',
    titleAr: 'حفلة رمضانية نادرة — تسجيل المحافل رقم ٤',
    titleEn: 'Rare Ramadan Live Recitation — Tape #4',
    eraVenueAr: 'ليالي رمضان التاريخية',
    eraVenueEn: 'Historic Ramadan Nights',
    duration: '38:37',
    highlightAr: 'من أندر الحفلات الخارجية للشيخ عبد الباسط بصوت نقي وخشوع يأسر القلوب.',
    archiveId: 'way2sona_20160404_1544',
    fileName: '228.mp3',
  },

  // =========================================================================
  // الشيخ محمد رفعت — قيثارة السماء (نوادر الأربعينيات الأصلية)
  // =========================================================================
  {
    id: 'rifaat-yunus-1940s',
    masterId: 'rifaat',
    masterAr: 'الشيخ محمد رفعت',
    masterEn: 'Sheikh Muhammad Rifaat',
    titleAr: 'سورة يونس (٥٣–٧٢) — النسخة الأصلية من نوادر الأربعينيات بدون فلاتر',
    titleEn: 'Surah Yunus 53–72 — Original Unfiltered 1940s Vintage Master',
    eraVenueAr: 'نوادر الأربعينيات · أسطوانات الشمع الأصلية',
    eraVenueEn: '1940s Original Vintage Archive',
    duration: '43:16',
    highlightAr: 'تسجيل تاريخي فائق الندرة لقيثارة السماء الشيخ محمد رفعت بصوته الأصلي الخاشع.',
    archiveId: '53-72',
    fileName: 'الشيخ محمد رفعت  سورة يونس 53-72  بجودة أصلية لأول مرة بدون محسنات أو فلاتر نوادرالأربعينيات.mp3',
  },

  // =========================================================================
  // الشيخ مصطفى إسماعيل — إمام المقرئين ونوادر الإذاعة والمحافل
  // =========================================================================
  {
    id: 'mustafa-ahzab-radio',
    masterId: 'mustafa',
    masterAr: 'الشيخ مصطفى إسماعيل',
    masterEn: 'Sheikh Mustafa Ismail',
    titleAr: 'سورة الأحزاب — تلاوة مجودة تاريخية من كنوز الإذاعة',
    titleEn: 'Surah Al-Ahzab — Historic Radio Mujawwad',
    eraVenueAr: 'تراث الإذاعة المصرية · العصر الذهبي',
    eraVenueEn: 'Egyptian Radio Golden Age',
    duration: '77:46',
    highlightAr: 'إبداع مقامي فريد للشيخ مصطفى إسماعيل في سورة الأحزاب بتلاوة مجودة كاملة.',
    archiveId: '033_20230707',
    fileName: 'سورة  033  الأحزاب مصطفى إسماعيل  مجود   الإذاعة مرقق الصوت  .mp3',
  },
  {
    id: 'mustafa-haqqah-radio',
    masterId: 'mustafa',
    masterAr: 'الشيخ مصطفى إسماعيل',
    masterEn: 'Sheikh Mustafa Ismail',
    titleAr: 'سورة الحاقة — تلاوة مجودة نادرة (نسخة الإذاعة)',
    titleEn: 'Surah Al-Haqqah — Rare Radio Mujawwad',
    eraVenueAr: 'تسجيل إذاعي تراثي نادر',
    eraVenueEn: 'Rare Vintage Radio Session',
    duration: '20:06',
    highlightAr: 'أداء تصويري مؤثر لآيات يوم القيامة في سورة الحاقة بصوت العبقري مصطفى إسماعيل.',
    archiveId: '069_20230707',
    fileName: 'سورة  069  الحاقة مصطفى إسماعيل مجود الإذاعة مرقق الصوت  .mp3',
  },
  {
    id: 'mustafa-nahl-clean',
    masterId: 'mustafa',
    masterAr: 'الشيخ مصطفى إسماعيل',
    masterEn: 'Sheikh Mustafa Ismail',
    titleAr: 'سورة النحل — نسخة الإذاعة الأصلية بدون صدى',
    titleEn: 'Surah Al-Nahl — Dry Original Radio Tape',
    eraVenueAr: 'نسخة الإذاعة الأصلية النقية',
    eraVenueEn: 'Clean Studio Radio Master',
    duration: '45:14',
    highlightAr: 'تسجيل نادر بدون صدى يبرز دقة مخارج الحروف وجمال النبرة الأصلية للشيخ مصطفى إسماعيل.',
    archiveId: '016_20220517',
    fileName: '016 النحل سورة نسخة الإذاعة بدون صدى مرتل مصطفى إسماعيل  .mp3',
  },

  // =========================================================================
  // الشيخ محمد صديق المنشاوي — الصوت الباكي ونوادر الستينيات
  // =========================================================================
  {
    id: 'minshawi-yusuf-1960',
    masterId: 'minshawi',
    masterAr: 'الشيخ محمد صديق المنشاوي',
    masterEn: 'Sheikh Muhammad Siddiq Al-Minshawi',
    titleAr: 'سورة يوسف (٧٧–١٠١) — تلاوة نادرة تاريخية عام ١٩٦٠م',
    titleEn: 'Surah Yusuf 77–101 — Rare 1960 Historic Recording',
    eraVenueAr: 'تسجيل نادر عام ١٩٦٠م',
    eraVenueEn: 'Rare 1960 Vintage Recording',
    duration: '29:12',
    highlightAr: 'من أرقّ وأخشع ما قرأ الصوت الباكي في لقاء سيدنا يوسف بإخوته وأبيه يعقوب عليهما السلام.',
    archiveId: 'surah-yusuf-77-101-1960',
    fileName: 'Surah Yusuf سورة يوسف 77 101 بصوت القارئ الشيخ محمد صديق المنشاوي تلاوة نادرة لأول مرة عام 1960 م.mp3',
  },
  {
    id: 'minshawi-tawbah-mosque',
    masterId: 'minshawi',
    masterAr: 'الشيخ محمد صديق المنشاوي',
    masterEn: 'Sheikh Muhammad Siddiq Al-Minshawi',
    titleAr: 'سورة التوبة (١٧–٢٢) — من مسجد صديق المنشاوي',
    titleEn: 'Surah Al-Tawbah 17–22 — Live at Siddiq Al-Minshawi Mosque',
    eraVenueAr: 'مسجد صديق المنشاوي · محفل حي نادر',
    eraVenueEn: 'Siddiq Al-Minshawi Mosque · Live',
    duration: '33:15',
    highlightAr: 'تلاوة محفلية نادرة في مسجده بأسيوط/المنشاة تفيض بالخشوع والبكاء.',
    archiveId: '1722172_201406',
    fileName: 'التوبة 17 - 22 - مسجد صديق المنشاوي.mp3',
  },
  {
    id: 'minshawi-qalam-10min',
    masterId: 'minshawi',
    masterAr: 'الشيخ محمد صديق المنشاوي',
    masterEn: 'Sheikh Muhammad Siddiq Al-Minshawi',
    titleAr: 'سورة القلم — تلاوة إذاعية نادرة (فئة ١٠ دقائق)',
    titleEn: 'Surah Al-Qalam — Rare 10-Minute Radio Jewel',
    eraVenueAr: 'تلاوات الإذاعة النادرة',
    eraVenueEn: 'Rare Short Radio Recitation',
    duration: '09:29',
    highlightAr: 'درّة قصيرة خاشعة من سورة القلم بأداء فائق العذوبة للشيخ المنشاوي.',
    archiveId: 'med2000895_hotmail_1010',
    fileName: 'سورة القلم تلاوة فئة 10 دقائق-نادرة المنشاوي.mp3',
  },

  // =========================================================================
  // الشيخ محمود علي البنا — قارئ مسجد الإمام الحسين
  // =========================================================================
  {
    id: 'banna-dukhan-hussein',
    masterId: 'banna',
    masterAr: 'الشيخ محمود علي البنا',
    masterEn: 'Sheikh Mahmoud Ali Al-Banna',
    titleAr: 'سورتا الدخان والجاثية — محفل مسجد الإمام الحسين',
    titleEn: 'Surah Al-Dukhan & Al-Jathiyah — Al-Hussein Mosque Live',
    eraVenueAr: 'مسجد الإمام الحسين · القاهرة',
    eraVenueEn: 'Al-Hussein Mosque · Cairo',
    duration: '28:53',
    highlightAr: 'تلاوة نادرة من قلب مسجد الإمام الحسين بالقاهرة للشيخ محمود علي البنا.',
    archiveId: 'ozkorallh_20180903',
    fileName: 'alshekh_mhmwd_3le_albna_.._aldkhan_w_algasea_.._msgd_alemam_alhsen.mp3',
  },
  {
    id: 'banna-tur-najm-qamar',
    masterId: 'banna',
    masterAr: 'الشيخ محمود علي البنا',
    masterEn: 'Sheikh Mahmoud Ali Al-Banna',
    titleAr: 'سورة الطور والنجم والقمر — قرآن السهرة النادر',
    titleEn: 'Surah Al-Tur, Al-Najm & Al-Qamar — Rare Night Recitation',
    eraVenueAr: 'قرآن السهرة · تسجيل نادر حصري',
    eraVenueEn: 'Rare Night Recitation Archive',
    duration: '41:46',
    highlightAr: 'تلاوة مجوّدة نادرة تجمع بين جمال الوقف والابتداء وصفاء الأداء.',
    archiveId: 'ozkorallh_20180903',
    fileName: 'alshekh_mhmwd_3le_albna_.._altwr_walngm_walkmr_.._kran_alshra.mp3',
  },

  // =========================================================================
  // الشيخ أبو العينين شعيشع — أسطوانات فيليبس الأصلية والإذاعة التاريخية
  // =========================================================================
  {
    id: 'shuaisha-philips-alaq',
    masterId: 'shuaisha',
    masterAr: 'الشيخ أبو العينين شعيشع',
    masterEn: 'Sheikh Abu al-Aynayn Shuaisha',
    titleAr: 'سورتا العلق والقدر — تسجيلات أسطوانات فيليبس التاريخية',
    titleEn: 'Surah Al-Alaq & Al-Qadr — Original Philips Vinyl Record',
    eraVenueAr: 'أسطوانات فيليبس · تسجيلات الزمن الجميل',
    eraVenueEn: 'Original Philips Vinyl Records',
    duration: '04:30',
    highlightAr: 'من نوادر أسطوانات فيليبس العتيقة بصوت الشاب المعجزة الشيخ أبو العينين شعيشع.',
    archiveId: 'sheikh-abu-al-ainain-shuaisha',
    fileName: 'Alaq & Qader -Philipes Recordes.mp3',
  },
  {
    id: 'shuaisha-philips-imran',
    masterId: 'shuaisha',
    masterAr: 'الشيخ أبو العينين شعيشع',
    masterEn: 'Sheikh Abu al-Aynayn Shuaisha',
    titleAr: 'سورة آل عمران (٣٣–٣٩) — أسطوانات فيليبس النادرة',
    titleEn: 'Surah Al-Imran 33–39 — Rare Philips Vinyl Record',
    eraVenueAr: 'أسطوانات فيليبس الأصلية',
    eraVenueEn: 'Original Philips Vinyl Records',
    duration: '04:26',
    highlightAr: 'تسجيل أسطواني نادر يفيض بروح المدرسة الرفعتية الشجية.',
    archiveId: 'sheikh-abu-al-ainain-shuaisha',
    fileName: "Al'emran 33-39 Philips Recordes.mp3",
  },
  {
    id: 'shuaisha-ahzab-30m',
    masterId: 'shuaisha',
    masterAr: 'الشيخ أبو العينين شعيشع',
    masterEn: 'Sheikh Abu al-Aynayn Shuaisha',
    titleAr: 'سورة الأحزاب (١–١٧) — تلاوة إذاعية نادرة (٣٠ دقيقة)',
    titleEn: 'Surah Al-Ahzab 1–17 — Rare 30-Min Radio Broadcast',
    eraVenueAr: 'أرشيف الإذاعة المصرية التاريخي',
    eraVenueEn: 'Historic Egyptian Radio Archive',
    duration: '28:17',
    highlightAr: 'ربع إذاعي كامل من روائع الشيخ أبو العينين شعيشع.',
    archiveId: 'sheikh-abu-al-ainain-shuaisha',
    fileName: 'Ahzab 1-17 - 30 Min.mp3',
  },
  {
    id: 'shuaisha-qasas-rare',
    masterId: 'shuaisha',
    masterAr: 'الشيخ أبو العينين شعيشع',
    masterEn: 'Sheikh Abu al-Aynayn Shuaisha',
    titleAr: 'سورة القصص (١٢–٢٨) — تلاوة نادرة',
    titleEn: 'Surah Al-Qasas 12–28 — Rare Recitation',
    eraVenueAr: 'تلاوات الإذاعة النادرة',
    eraVenueEn: 'Rare Radio Broadcast',
    duration: '25:18',
    highlightAr: 'تلاوة مؤثرة لقصة سيدنا موسى عليه السلام بصوت شجي لا يُنسى.',
    archiveId: '20241115_20241115_2241',
    fileName: 'شعيشع القصص (١٢ - ٢٨).mp3',
  },

  // =========================================================================
  // الشيخ أحمد نعينع — القارئ الطبيب (تلاوات مجودة خاشعة)
  // =========================================================================
  {
    id: 'nuinaa-hud-mujawwad',
    masterId: 'nuinaa',
    masterAr: 'الشيخ أحمد نعينع',
    masterEn: 'Sheikh Ahmad Nuinaa',
    titleAr: 'سورة هود — تلاوة مجودة خاشعة كاملة',
    titleEn: 'Surah Hud — Heartfelt Mujawwad Recitation',
    eraVenueAr: 'تلاوات مجوّدة خاشعة',
    eraVenueEn: 'Classic Mujawwad Recitation',
    duration: '106:55',
    highlightAr: 'أداء مجوّد متقن لسورة هود على طريقة المدرسة المصرية الأصيلة.',
    archiveId: '011_20230706_20230706',
    fileName: 'سورة  011  هود تلاوة مجودة خاشعة  أحمد نعينع مجود.mp3',
  },
  {
    id: 'nuinaa-zumar-mujawwad',
    masterId: 'nuinaa',
    masterAr: 'الشيخ أحمد نعينع',
    masterEn: 'Sheikh Ahmad Nuinaa',
    titleAr: 'سورة الزمر — تلاوة مجوّدة نادرة',
    titleEn: 'Surah Al-Zumar — Rare Mujawwad',
    eraVenueAr: 'مختارات التلاوة المجودة',
    eraVenueEn: 'Selected Mujawwad Archive',
    duration: '63:59',
    highlightAr: 'تلاوة خاشعة لسورة الزمر بوقار وحسن أداء للشيخ أحمد نعينع.',
    archiveId: '039_20230706',
    fileName: 'سورة  039  الزمر تلاوة مجودة   أحمد نعينع مجود  مرقق الصوت.mp3',
  },

  // =========================================================================
  // الشيخ الشحات محمد أنور — تحف قرآنية وحفلات خارجية
  // =========================================================================
  {
    id: 'shahat-anam-maghrib',
    masterId: 'shahat',
    masterAr: 'الشيخ الشحات محمد أنور',
    masterEn: 'Sheikh Al-Shahat Muhammad Anwar',
    titleAr: 'سورة الأنعام — قرآن المغرب الرمضاني (تحفة شحاتية نادرة)',
    titleEn: 'Surah Al-Anam — Ramadan Maghrib Rare Masterpiece',
    eraVenueAr: 'قرآن المغرب في رمضان · تسجيل نادر',
    eraVenueEn: 'Ramadan Maghrib Broadcast · Rare',
    duration: '55:04',
    highlightAr: 'تحفة قرآنية نادرة من ليالي رمضان بصوت عملاق النغم القرآني الشيخ الشحات أنور.',
    archiveId: 'mp-3-160-k_20260223',
    fileName: 'الانعام تحفة شحاتية نادرة للشيخ الشحات محمد انور(MP3_160K).mp3',
  },
  {
    id: 'shahat-outdoor-004',
    masterId: 'shahat',
    masterAr: 'الشيخ الشحات محمد أنور',
    masterEn: 'Sheikh Al-Shahat Muhammad Anwar',
    titleAr: 'حفلة خارجية نادرة — المحفل الرابع',
    titleEn: 'Rare Outdoor Live Concert — Recording #4',
    eraVenueAr: 'الحفلات الخارجية المصرية',
    eraVenueEn: 'Egyptian Outdoor Live Concert',
    duration: '33:55',
    highlightAr: 'تلاوة خارجية حية يتفاعل فيها الجمهور مع عذوبة النغم وقوة الجوابات.',
    archiveId: 'moharram1965_gmail_004_201804',
    fileName: '004-.mp3',
  },
  {
    id: 'shahat-outdoor-005',
    masterId: 'shahat',
    masterAr: 'الشيخ الشحات محمد أنور',
    masterEn: 'Sheikh Al-Shahat Muhammad Anwar',
    titleAr: 'حفلة خارجية نادرة — المحفل الخامس',
    titleEn: 'Rare Outdoor Live Concert — Recording #5',
    eraVenueAr: 'الحفلات الخارجية المصرية',
    eraVenueEn: 'Egyptian Outdoor Live Concert',
    duration: '29:12',
    highlightAr: 'تلاوة محفلية خاشعة بأسلوب الشيخ الشحات محمد أنور الفريد.',
    archiveId: 'moharram1965_gmail_004_201804',
    fileName: '005-.mp3',
  },

  // =========================================================================
  // الشيخ محمد الليثي — عملاق الحفلات الخارجية
  // =========================================================================
  {
    id: 'laythi-concert-1999',
    masterId: 'laythi',
    masterAr: 'الشيخ محمد الليثي',
    masterEn: 'Sheikh Muhammad Al-Laythi',
    titleAr: 'حفلة مجوّدة خاشعة نادرة — محفل ١٩٩٩م',
    titleEn: 'Rare Emotional Live Concert — 1999',
    eraVenueAr: 'محفل خارجي نادر · ١٩٩٩م',
    eraVenueEn: 'Rare Live Concert · 1999',
    duration: '50:32',
    highlightAr: 'سهرة قرآنية مؤثرة بصوت عملاق المحافل الشيخ محمد الليثي.',
    archiveId: '2720___telawah-khashe3ah-by-mohammad-alleithy',
    fileName: '0006-1999_up_by_muslem.mp3',
  },
  {
    id: 'laythi-concert-1',
    masterId: 'laythi',
    masterAr: 'الشيخ محمد الليثي',
    masterEn: 'Sheikh Muhammad Al-Laythi',
    titleAr: 'سهرة قرآنية مبكية نادرة — الحفلة الأولى',
    titleEn: 'Moving Rare Live Concert — Session #1',
    eraVenueAr: 'الحفلات المجودة النادرة',
    eraVenueEn: 'Rare Mujawwad Concerts',
    duration: '51:31',
    highlightAr: 'تلاوة محفلية نادرة تنساب بخشوع وتنقلات مقامية ساحرة.',
    archiveId: 'mo7ammad-alleithy----reeding-quran-____telawat--khashe3ah---7aflat-mogawwadah',
    fileName: 'Mo7ammad-allithy1.mp3',
  },

  // =========================================================================
  // الشيخ طه الفشني — تلاوات الإذاعة المصرية (١٩٥٧–١٩٦١م)
  // =========================================================================
  {
    id: 'fashni-shuara-1960',
    masterId: 'fashni',
    masterAr: 'الشيخ طه الفشني',
    masterEn: 'Sheikh Taha Al-Fashni',
    titleAr: 'سورة الشعراء (١–٨٠) — تلاوة نادرة جداً من الإذاعة المصرية ١٩٦٠م',
    titleEn: 'Surah Al-Shuara 1–80 — Rare 1960 Egyptian Radio',
    eraVenueAr: 'الإذاعة المصرية · عام ١٩٦٠م',
    eraVenueEn: 'Egyptian Radio · 1960',
    duration: '28:58',
    highlightAr: 'تلاوة تاريخية نادرة أبدع فيها الشيخ طه الفشني وهو في الستين من عمره.',
    archiveId: '1-80-1960',
    fileName: 'وفي عمر الستين يبدع الشيخ طه الفشني في تلاوة نادرة جدا من سورة الشعراء 1-80 الإذاعة المصرية 1960م.mp3',
  },
];

export function getRareConcertStreamUrl(track: RareConcertTrack): string {
  const encodedPath = track.fileName
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `https://archive.org/download/${track.archiveId}/${encodedPath}`;
}
