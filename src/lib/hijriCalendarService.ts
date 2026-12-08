/**
 * Al-Zahid Hijri Calendar, Seasonal Virtues & Automatic Greeting Service
 * ----------------------------------------------------------------------
 * - Computes accurate Umm al-Qura Hijri date offline using Intl.DateTimeFormat
 *   with algorithmic fallback.
 * - Tracks White Days (13, 14, 15), Mondays & Thursdays, and major Islamic
 *   seasons (Rajab, Isra & Mi'raj, Sha'ban, Mid-Sha'ban, Ramadan Sighting,
 *   Ramadan, Laylatul Qadr, Eid al-Fitr, First 10 of Dhul Hijjah, Arafah,
 *   Eid al-Adha, Islamic New Year, Ashura).
 * - Feeds both the Hijri Calendar workspace, automatic seasonal notifications,
 *   and Rafiqi's direct answers.
 */

export interface HijriDateInfo {
  day: number;
  month: number; // 1..12
  year: number;
  monthNameAr: string;
  monthNameEn: string;
  weekdayAr: string;
  weekdayEn: string;
  formattedAr: string;
  formattedEn: string;
  isWhiteDay: boolean;
  isMondayOrThursday: boolean;
}

export interface HijriOccasion {
  id: string;
  month: number; // 1..12
  day: number; // 1..30
  titleAr: string;
  titleEn: string;
  greetingAr: string;
  greetingEn: string;
  virtueAr: string;
  virtueEn: string;
  recommendedDeedsAr: string[];
  recommendedDeedsEn: string[];
  sourceAr: string;
  sourceEn: string;
  keywords: string[];
}

export const HIJRI_MONTHS_AR = [
  'المحرّم',
  'صفر',
  'ربيع الأول',
  'ربيع الآخر',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوّال',
  'ذو القعدة',
  'ذو الحجة',
];

export const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Ula',
  'Jumada al-Akhirah',
  'Rajab',
  'Sha’ban',
  'Ramadan',
  'Shawwal',
  'Dhul Qi’dah',
  'Dhul Hijjah',
];

const WEEKDAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const HIJRI_OCCASIONS: HijriOccasion[] = [
  {
    id: 'new_year',
    month: 1,
    day: 1,
    titleAr: 'غرة شهر المحرّم (رأس السنة الهجرية)',
    titleEn: 'Islamic New Year (1 Muharram)',
    greetingAr: 'كل عام وأنتم بخير بمناسبة العام الهجري الجديد — جعله الله عام خير وبركة وطاعة.',
    greetingEn: 'Happy Islamic New Year! May Allah fill your year with peace, faith, and blessings.',
    virtueAr:
      'شهر المحرّم من الأشهر الحُرُم الأربعة، وأفضل الصيام بعد رمضان صيام شهر الله المحرّم.',
    virtueEn:
      'Muharram is one of the four sacred months; the Prophet (peace be upon him) praised fasting in it after Ramadan.',
    recommendedDeedsAr: [
      'تجديد النية وبداية عام جديد بالطاعة والمحافظة على الصلاة',
      'الإكثار من الصيام النافل في شهر الله المحرّم',
      'التأمل في دروس الهجرة النبوية الشريفة',
    ],
    recommendedDeedsEn: [
      'Renew sincere intentions for a year of faith and steady worship',
      'Observe voluntary fasting in the sacred month of Muharram',
      'Reflect on the lessons of the Prophetic Hijrah',
    ],
    sourceAr: 'صحيح مسلم (١١٦٣) — «أفضل الصيام بعد رمضان شهر الله المحرم»',
    sourceEn: 'Sahih Muslim (1163)',
    keywords: ['محرم', 'السنه الهجريه', 'رأس السنة', 'muharram', 'new year'],
  },
  {
    id: 'ashura',
    month: 1,
    day: 10,
    titleAr: 'يوم عاشوراء (١٠ المحرّم)',
    titleEn: 'Day of Ashura (10 Muharram)',
    greetingAr: 'اليوم يوم عاشوراء — صيامه يُكفّر السنة التي قبله بإذن الله، ويُستحب صيام تاسوعاء معه.',
    greetingEn: 'Today is the Day of Ashura — fasting it expiates the sins of the previous year.',
    virtueAr:
      'يوم نجّى الله فيه سيدنا موسى عليه السلام وقومه، وقال النبي ﷺ: «أحتسب على الله أن يكفّر السنة التي قبله».',
    virtueEn:
      'The day Allah saved Prophet Musa (peace be upon him); fasting it expiates the minor sins of the preceding year.',
    recommendedDeedsAr: [
      'صيام يوم عاشوراء ويُستحب صيام التاسع معه (تاسوعاء)',
      'شكر الله والإكثار من الذكر والصدقة',
      'التوسعة على الأهل بنية طيبة كما استحبّ ذلك جمع من العلماء ودار الإفتاء المصرية',
    ],
    recommendedDeedsEn: [
      'Fast on the 10th of Muharram along with the 9th (Tasu’a)',
      'Increase gratitude, remembrance of Allah, and charity',
    ],
    sourceAr: 'صحيح مسلم (١١٦٢)',
    sourceEn: 'Sahih Muslim (1162)',
    keywords: ['عاشوراء', 'تاسوعاء', 'ashura'],
  },
  {
    id: 'rajab_start',
    month: 7,
    day: 1,
    titleAr: 'غرة شهر رجب المبارك',
    titleEn: 'Start of Sacred Month of Rajab (1 Rajab)',
    greetingAr: 'كل عام وأنتم بخير — اليوم غرة شهر رجب الحرام، اللهم بارك لنا في رجب وشعبان وبلّغنا رمضان.',
    greetingEn: 'Blessed start of Rajab! O Allah, bless us in Rajab and Sha’ban and let us reach Ramadan.',
    virtueAr:
      'رجب أحد الأشهر الحُرُم الأربعة التي عظّمها الله في كتابه، وهو محطة الإعداد القلبي والروحي لاستقبال رمضان.',
    virtueEn:
      'Rajab is one of the four sacred months honored in the Quran and marks the spiritual preparation season for Ramadan.',
    recommendedDeedsAr: [
      'الإكثار من الاستغفار والتوبة وترك الظلم في الشهر الحرام',
      'البدء بورد يومي ثابت للقرآن الكريم تمهيداً لرمضان',
      'الصيام التطوعي كالاثنين والخميس والأيام البيض',
    ],
    recommendedDeedsEn: [
      'Increase repentance, remembrance, and guarding against wrongdoing',
      'Begin a consistent daily Quran recitation routine preparing for Ramadan',
      'Fast Mondays, Thursdays, and the White Days',
    ],
    sourceAr: 'سورة التوبة (٣٦) — فتاوى دار الإفتاء المصرية',
    sourceEn: 'Surah At-Tawbah (9:36) & Dar Al-Ifta Al-Misriyyah',
    keywords: ['رجب', 'غرة رجب', 'الاشهر الحرم', 'rajab'],
  },
  {
    id: 'isra_miraj',
    month: 7,
    day: 27,
    titleAr: 'ذكرى الإسراء والمعراج (٢٧ رجب)',
    titleEn: 'Night of Isra & Mi’raj (27 Rajab)',
    greetingAr: 'كل عام وأنتم بخير بمناسبة ذكرى الإسراء والمعراج — ليلة فرض الصلاة، أعادها الله بالخير والسكينة.',
    greetingEn: 'Peace and blessings on the commemoration of Al-Isra wal-Mi’raj, the night prayer was gifted.',
    virtueAr:
      'معجزة عظيمة أسرى الله فيها بنبيه ﷺ من المسجد الحرام إلى المسجد الأقصى ثم عُرج به إلى السماوات العلا، وفيها فُرضت الصلوات الخمس.',
    virtueEn:
      'The miraculous Night Journey from Makkah to Al-Aqsa and Ascension to the heavens, where the five daily prayers were enjoined.',
    recommendedDeedsAr: [
      'تجديد العهد بالمحافظة على الصلوات الخمس في أوقاتها بخشوع',
      'الصلاة والسلام على النبي ﷺ وقراءة سورة الإسراء',
      'الدعاء للقدس والمسجد الأقصى وأمة الإسلام بالخير والسلام',
    ],
    recommendedDeedsEn: [
      'Renew devotion to the five daily prayers on time',
      'Send abundant Salawat upon Prophet Muhammad (peace be upon him) and recite Surah Al-Isra',
    ],
    sourceAr: 'سورة الإسراء (١) — صحيح البخاري (٣٨٨٧) ومسلم (١٦٢)',
    sourceEn: 'Surah Al-Isra (17:1), Sahih al-Bukhari (3887)',
    keywords: ['الاسراء', 'المعراج', 'اسراء ومعراج', 'isra', 'miraj'],
  },
  {
    id: 'shaban_start',
    month: 8,
    day: 1,
    titleAr: 'غرة شهر شعبان المبارك',
    titleEn: 'Start of Sha’ban (1 Sha’ban)',
    greetingAr: 'كل عام وأنتم بخير — اليوم غرة شهر شعبان، شهر تُرفع فيه الأعمال إلى رب العالمين.',
    greetingEn: 'Blessed start of Sha’ban — the month in which deeds are raised to the Lord of the worlds.',
    virtueAr:
      'كان النبي ﷺ يُكثر من الصيام في شعبان وقال: «ذاك شهر يغفل الناس عنه بين رجب ورمضان، وهو شهر تُرفع فيه الأعمال إلى رب العالمين، فأحب أن يُرفع عملي وأنا صائم».',
    virtueEn:
      'The Prophet (peace be upon him) fasted abundantly in Sha’ban because deeds are presented to Allah during it.',
    recommendedDeedsAr: [
      'الإكثار من الصيام التطوعي وقضاء ما فات من رمضان السابق',
      'الإكثار من تلاوة القرآن (كان السلف يسمونه شهر القرّاء)',
      'تصفية القلوب وصلة الأرحام استعداداً لرمضان',
    ],
    recommendedDeedsEn: [
      'Observe voluntary fasts and complete any missed fasts from last Ramadan',
      'Increase Quran reading (early scholars called it the Month of Reciters)',
      'Purify hearts and mend family ties before Ramadan',
    ],
    sourceAr: 'سنن النسائي (٢٣٥٧) — حسن',
    sourceEn: 'Sunan an-Nasa’i (2357)',
    keywords: ['شعبان', 'غرة شعبان', 'shaban'],
  },
  {
    id: 'mid_shaban',
    month: 8,
    day: 15,
    titleAr: 'ليلة ويوم النصف من شعبان (١٥ شعبان)',
    titleEn: 'Mid-Sha’ban (15 Sha’ban)',
    greetingAr: 'ليلة النصف من شعبان مباركة — يطّلع الله فيها إلى خلقه فيغفر لجميع خلقه إلا لمشرك أو مشاحن.',
    greetingEn: 'Blessed Mid-Sha’ban — forgive others and seek Allah’s mercy and pardon.',
    virtueAr:
      'ليلة مباركة يُستحب فيها الذكر والدعاء وتصفية القلوب من الشحناء والخصام، وفي يومها يُسنّ صيام الأيام البيض.',
    virtueEn:
      'A blessed occasion to clear hearts of grudges, reconcile with others, make dua, and fast the White Days.',
    recommendedDeedsAr: [
      'إزالة الشحناء والخصام والعفو عن الناس لنيل المغفرة',
      'الدعاء والذكر وقيام الليل بما تيسّر',
      'صيام الأيام البيض (١٣، ١٤، ١٥ شعبان)',
    ],
    recommendedDeedsEn: [
      'Reconcile with anyone in dispute and let go of resentment',
      'Engage in heartfelt dua, dhikr, and voluntary night prayer',
      'Fast the White Days (13, 14, 15 Sha’ban)',
    ],
    sourceAr: 'صحيح ابن حبان (٥٦٦٥) — وبيان دار الإفتاء المصرية والأزهر',
    sourceEn: 'Sahih Ibn Hibban (5665) & Al-Azhar / Dar Al-Ifta',
    keywords: ['النصف من شعبان', 'نصف شعبان', 'ليلة النصف', 'mid shaban'],
  },
  {
    id: 'ramadan_sighting',
    month: 8,
    day: 29,
    titleAr: 'ليلة استطلاع هلال رمضان (٢٩ شعبان)',
    titleEn: 'Ramadan Crescent Sighting Eve (29 Sha’ban)',
    greetingAr: 'الليلة ليلة الرؤية واستطلاع هلال شهر رمضان المبارك — اللهم أهله علينا باليُمن والإيمان والسلامة والإسلام!',
    greetingEn: 'Tonight is the Ramadan Crescent Sighting Night! May Allah welcome Ramadan upon us with faith and peace.',
    virtueAr:
      'ليلة فرحة واستعداد لاستقبال ضيف العام الكريم؛ يُستحب فيها دعاء رؤية الهلال وترتيب خطة ختم القرآن.',
    virtueEn:
      'A joyful evening anticipating the blessed month; recite the crescent dua and prepare your Ramadan Quran Khatmah plan.',
    recommendedDeedsAr: [
      'دعاء الهلال: «اللهم أهله علينا باليُمن والإيمان والسلامة والإسلام، ربي وربك الله»',
      'ضبط خطة ختم القرآن الكريم داخل موسوعة الزاهد',
      'تهنئة الأهل والأحباب وتجديد نية صيام الشهر إيماناً واحتساباً',
    ],
    recommendedDeedsEn: [
      'Recite the Prophetic crescent moon supplication',
      'Set up your Ramadan Quran Khatmah plan inside Al-Zahid',
      'Congratulate family and renew sincere intention for fasting',
    ],
    sourceAr: 'جامع الترمذي (٣٤٥١) — دعاء رؤية الهلال',
    sourceEn: 'Jami at-Tirmidhi (3451)',
    keywords: ['ليلة الرؤية', 'استطلاع الهلال', 'هلال رمضان', 'sighting', 'crescent'],
  },
  {
    id: 'ramadan_start',
    month: 9,
    day: 1,
    titleAr: 'غرة شهر رمضان المبارك (١ رمضان)',
    titleEn: 'First Day of Ramadan (1 Ramadan)',
    greetingAr: 'رمضان كريم وكل عام وأنتم بخير! أقبل شهر القرآن والرحمة والمغفرة والعتق من النار.',
    greetingEn: 'Ramadan Mubarak! Welcome to the blessed month of the Quran, mercy, and forgiveness.',
    virtueAr:
      'شهر أُنزل فيه القرآن هدى للناس؛ تُفتح فيه أبواب الجنة وتُغلق أبواب النار، ومن صامه وقامه إيماناً واحتساباً غُفر له ما تقدم من ذنبه.',
    virtueEn:
      'The month in which the Quran was revealed; whoever fasts and prays its nights in sincere faith has past sins forgiven.',
    recommendedDeedsAr: [
      'الصيام وحفظ اللسان والجوارح والمحافظة على التراويح',
      'متابعة الورد القرآني اليومي لختم المصحف',
      'إطعام الطعام والصدقة وصلة الرحم والدعاء عند الإفطار',
    ],
    recommendedDeedsEn: [
      'Observe fasting with mindfulness and pray Taraweeh',
      'Stay consistent with your daily Quran Khatmah portion',
      'Give charity, feed the needy, and make dua before breaking fast',
    ],
    sourceAr: 'سورة البقرة (١٨٥) — صحيح البخاري (٣٨) ومسلم (٧٦٠)',
    sourceEn: 'Surah Al-Baqarah (2:185) & Sahih al-Bukhari (38)',
    keywords: ['رمضان', 'غرة رمضان', 'صيام رمضان', 'ramadan'],
  },
  {
    id: 'laylatul_qadr',
    month: 9,
    day: 27,
    titleAr: 'تحرّي ليلة القدر (العشر الأواخر / ليلة ٢٧)',
    titleEn: 'Seeking Laylatul Qadr (Last 10 Nights / 27th)',
    greetingAr: 'اللهم إنك عفوٌ تحب العفو فاعفُ عنّا — اغتنم ليالي الوتر في العشر الأواخر، فهي خير من ألف شهر.',
    greetingEn: 'O Allah, You are Pardoning and love to pardon, so pardon us — cherish the Last 10 Nights!',
    virtueAr:
      'ليلة القدر خير من ألف شهر (أكثر من ٨٣ عاماً من العبادة)، وتُتحرّى في الليالي الوترية من العشر الأواخر من رمضان.',
    virtueEn:
      'Better than a thousand months of worship; sought across the odd nights of the final ten days of Ramadan.',
    recommendedDeedsAr: [
      'الإكثار من دعاء: «اللهم إنك عفو تحب العفو فاعف عني»',
      'القيام والتهجد والاعتكاف وقراءة القرآن',
      'الصدقة اليومية في كل ليلة من العشر الأواخر',
    ],
    recommendedDeedsEn: [
      'Repeat: “Allahumma innaka Afuwwun tuhibbul-afwa fa’fu anni”',
      'Pray Tahajjud and immerse in Quran recitation and reflection',
      'Give charity every night of the final ten nights',
    ],
    sourceAr: 'سورة القدر — صحيح البخاري (٢٠١٧) والترمذي (٣٥١٣)',
    sourceEn: 'Surah Al-Qadr & Sahih al-Bukhari (2017)',
    keywords: ['ليلة القدر', 'العشر الاواخر', 'laylatul qadr', 'qadr'],
  },
  {
    id: 'eid_fitr',
    month: 10,
    day: 1,
    titleAr: 'عيد الفطر المبارك (١ شوّال)',
    titleEn: 'Eid al-Fitr (1 Shawwal)',
    greetingAr: 'عيد فطر مبارك! تقبّل الله منا ومنكم صالح الأعمال وأعاده علينا وعليكم بالخير والبركات.',
    greetingEn: 'Eid al-Fitr Mubarak! May Allah accept our fasting, prayers, and good deeds.',
    virtueAr:
      'يوم فرح وشكر لله على إتمام صيام رمضان، ويُسنّ فيه إخراج زكاة الفطر قبل صلاة العيد، والتكبير، وصلة الأرحام.',
    virtueEn:
      'A joyful day of gratitude after completing Ramadan, marked by Zakat al-Fitr, Takbirat, Eid prayer, and visiting loved ones.',
    recommendedDeedsAr: [
      'إخراج زكاة الفطر قبل صلاة العيد',
      'أكل تمرات وتراً قبل الخروج لصلاة العيد والتكبير',
      'إدخال السرور على الأهل والأطفال وصلة الرحم، ثم صيام الست من شوال',
    ],
    recommendedDeedsEn: [
      'Pay Zakat al-Fitr before Eid prayer',
      'Eat an odd number of dates before Eid prayer and recite Takbirat',
      'Spread joy, visit family, and follow up with fasting 6 days of Shawwal',
    ],
    sourceAr: 'صحيح البخاري (٩٥٣، ١٥٠٣)',
    sourceEn: 'Sahih al-Bukhari (953, 1503)',
    keywords: ['عيد الفطر', 'شوال', 'زكاة الفطر', 'eid fitr', 'shawwal'],
  },
  {
    id: 'arafah',
    month: 12,
    day: 9,
    titleAr: 'يوم عرفة (٩ ذي الحجة)',
    titleEn: 'Day of Arafah (9 Dhul Hijjah)',
    greetingAr: 'يوم عرفة المبارك — خير الدعاء دعاء يوم عرفة، وصيامه لغير الحاج يُكفّر سنتين بإذن الله.',
    greetingEn: 'Blessed Day of Arafah — the greatest day of dua, and fasting it expiates two years of sins.',
    virtueAr:
      'أعظم أيام العام للدعاء والعتق من النار؛ قال النبي ﷺ: «صيام يوم عرفة أحتسب على الله أن يكفّر السنة التي قبله والسنة التي بعده».',
    virtueEn:
      'The pinnacle day of Hajj and mercy; fasting it for non-pilgrims expiates the previous and coming year.',
    recommendedDeedsAr: [
      'صيام يوم عرفة (لغير الحاج)',
      'الإكثار من التهليل والتكبير: «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»',
      'التفرغ للدعاء والتضرع خاصة قبل المغرب',
    ],
    recommendedDeedsEn: [
      'Fast on the Day of Arafah (for those not performing Hajj)',
      'Repeat Tahlil, Takbir, and heartfelt supplications throughout the day',
    ],
    sourceAr: 'صحيح مسلم (١١٦٢) والترمذي (٣٥٨٥)',
    sourceEn: 'Sahih Muslim (1162) & Jami at-Tirmidhi (3585)',
    keywords: ['عرفة', 'عرفه', 'يوم عرفة', 'ذو الحجة', 'عشر ذي الحجة', 'arafah', 'hajj'],
  },
  {
    id: 'eid_adha',
    month: 12,
    day: 10,
    titleAr: 'عيد الأضحى المبارك (١٠ ذي الحجة)',
    titleEn: 'Eid al-Adha (10 Dhul Hijjah)',
    greetingAr: 'عيد أضحى مبارك! كل عام وأنتم بخير، تقبّل الله طاعاتكم وأضاحيكم وحجّ الحجاج المبرور.',
    greetingEn: 'Eid al-Adha Mubarak! May Allah accept your worship, sacrifices, and prayers.',
    virtueAr:
      'يوم النحر الأعظم، تتجسد فيه معاني التضحية والتسليم لأمر الله كسنة نبي الله إبراهيم عليه السلام.',
    virtueEn:
      'The Festival of Sacrifice honoring Prophet Ibrahim’s devotion, celebrated with Eid prayer, Udhiyah, and generosity.',
    recommendedDeedsAr: [
      'التكبير المقيّد والمطلق في أيام العيد والتشريق',
      'أداء صلاة العيد وذبح الأضحية للقادر وتوزيعها على الفقراء والأهل',
      'صلة الأرحام ونشر البهجة والمحبة',
    ],
    recommendedDeedsEn: [
      'Recite Eid Takbirat throughout Eid and the Days of Tashriq',
      'Perform Eid prayer and share Udhiyah meat with the needy and family',
    ],
    sourceAr: 'سورة الكوثر — صحيح البخاري (٩٦٨)',
    sourceEn: 'Surah Al-Kawthar & Sahih al-Bukhari (968)',
    keywords: ['عيد الاضحى', 'الأضحى', 'الأضحية', 'eid adha'],
  },
];

const HIJRI_NOTIFS_KEY = 'zahed_hijri_notifs_v1';

export function loadHijriNotifsEnabled(): boolean {
  try {
    const raw = localStorage.getItem(HIJRI_NOTIFS_KEY);
    if (raw === null) return true; // enabled by default so users receive Rajab/Sha'ban/Ramadan greetings
    return raw === 'true';
  } catch {
    return true;
  }
}

export function saveHijriNotifsEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(HIJRI_NOTIFS_KEY, enabled ? 'true' : 'false');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:hijri-notifs-changed', { detail: enabled }));
    }
  } catch {
    // ignore
  }
}

/**
 * Fallback Kuwaiti algorithmic Hijri conversion if Intl islamic calendar is unavailable
 */
function fallbackGregorianToHijri(date: Date): { day: number; month: number; year: number } {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  let m = month;
  let y = year;
  if (m < 3) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;

  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const hMonth = Math.floor((24 * l3) / 709);
  const hDay = l3 - Math.floor((709 * hMonth) / 24);
  const hYear = 30 * n + j - 30;
  return {
    day: Math.max(1, Math.min(30, hDay)),
    month: Math.max(1, Math.min(12, hMonth)),
    year: hYear,
  };
}

export function getHijriDateInfo(date: Date = new Date()): HijriDateInfo {
  let day = 1;
  let month = 1;
  let year = 1447;

  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const parts = formatter.formatToParts(date);
    const dPart = Number(parts.find((p) => p.type === 'day')?.value);
    const mPart = Number(parts.find((p) => p.type === 'month')?.value);
    const yPart = Number(parts.find((p) => p.type === 'year')?.value);
    if (dPart >= 1 && dPart <= 30 && mPart >= 1 && mPart <= 12 && yPart >= 1400) {
      day = dPart;
      month = mPart;
      year = yPart;
    } else {
      ({ day, month, year } = fallbackGregorianToHijri(date));
    }
  } catch {
    ({ day, month, year } = fallbackGregorianToHijri(date));
  }

  const dow = date.getDay();
  const monthNameAr = HIJRI_MONTHS_AR[month - 1] || HIJRI_MONTHS_AR[0];
  const monthNameEn = HIJRI_MONTHS_EN[month - 1] || HIJRI_MONTHS_EN[0];
  const weekdayAr = WEEKDAYS_AR[dow];
  const weekdayEn = WEEKDAYS_EN[dow];

  return {
    day,
    month,
    year,
    monthNameAr,
    monthNameEn,
    weekdayAr,
    weekdayEn,
    formattedAr: `${weekdayAr} ${day} ${monthNameAr} ${year} هـ`,
    formattedEn: `${weekdayEn}, ${day} ${monthNameEn} ${year} AH`,
    isWhiteDay: day === 13 || day === 14 || day === 15,
    isMondayOrThursday: dow === 1 || dow === 4,
  };
}

/**
 * Estimates remaining days from current Hijri date to a target Hijri (month, day)
 */
export function estimateDaysUntilHijri(
  current: HijriDateInfo,
  targetMonth: number,
  targetDay: number
): number {
  const curDayOfYear = Math.round((current.month - 1) * 29.53 + current.day);
  const tgtDayOfYear = Math.round((targetMonth - 1) * 29.53 + targetDay);
  let diff = tgtDayOfYear - curDayOfYear;
  if (diff < 0) diff += 354;
  return diff;
}

export function getUpcomingHijriOccasions(
  date: Date = new Date()
): Array<HijriOccasion & { daysUntil: number; isToday: boolean }> {
  const info = getHijriDateInfo(date);
  return HIJRI_OCCASIONS.map((occ) => {
    const isToday = occ.month === info.month && occ.day === info.day;
    const daysUntil = isToday ? 0 : estimateDaysUntilHijri(info, occ.month, occ.day);
    return { ...occ, daysUntil, isToday };
  }).sort((a, b) => a.daysUntil - b.daysUntil);
}

/**
 * Returns today's special Islamic seasonal greeting (if any), including White Days
 */
export function getTodayHijriNotification(
  date: Date = new Date()
): { id: string; titleAr: string; titleEn: string; bodyAr: string; bodyEn: string } | null {
  const info = getHijriDateInfo(date);

  const exact = HIJRI_OCCASIONS.find((o) => o.month === info.month && o.day === info.day);
  if (exact) {
    return {
      id: `hijri_${exact.id}_${info.year}`,
      titleAr: exact.titleAr,
      titleEn: exact.titleEn,
      bodyAr: exact.greetingAr,
      bodyEn: exact.greetingEn,
    };
  }

  // White Days (13, 14, 15 of every Hijri month except 13 Dhul Hijjah Tashriq)
  if (info.isWhiteDay && !(info.month === 12 && info.day === 13)) {
    return {
      id: `hijri_whiteday_${info.year}_${info.month}_${info.day}`,
      titleAr: `اليوم من الأيام البيض (${info.day} ${info.monthNameAr})`,
      titleEn: `White Day Fasting Reminder (${info.day} ${info.monthNameEn})`,
      bodyAr: 'يُسنّ صيام الأيام البيض (١٣، ١٤، ١٥ من كل شهر هجري) — صيامها كصيام الدهر كله.',
      bodyEn: 'Fasting the three White Days (13th, 14th, 15th) each Hijri month carries the reward of fasting a lifetime.',
    };
  }

  return null;
}
