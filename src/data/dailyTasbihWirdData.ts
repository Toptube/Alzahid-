import type { AppLocale } from '../i18n/languages';

export type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export const PRAYER_ORDER: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

export type WirdSectionId =
  | 'after_salam'
  | 'tasbih_hundred'
  | 'baqiyat_general'
  | 'quran_wird'
  | 'fajr_maghrib_extras'
  | 'custom_user';

export interface PostPrayerWirdItem {
  id: string;
  sectionId: WirdSectionId;
  shortTitleAr: string;
  textAr: string;
  transliteration?: string;
  meaningEn: string;
  defaultTarget: number;
  /** Optional per-prayer target override (e.g. Mu'awwidhat = 3 after Fajr/Maghrib, 1 otherwise) */
  targetByPrayer?: Partial<Record<PrayerKey, number>>;
  /** If defined, item appears only after these prayers; otherwise after all 5 prayers */
  prayers?: PrayerKey[];
  isCustom?: boolean;
}

export interface CustomTasbihItem {
  id: string;
  textAr: string;
  target: number;
  /** 'all' or specific prayers */
  prayers: PrayerKey[];
  createdAt: string;
}

export interface IstighfarFormulaOption {
  id: 'short' | 'azim' | 'hayy_qayyum';
  textAr: string;
  transliteration: string;
  meaningEn: string;
}

export const ISTIGHFAR_FORMULAS: ReadonlyArray<IstighfarFormulaOption> = [
  {
    id: 'short',
    textAr: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    meaningEn: 'I seek the forgiveness of Allah.',
  },
  {
    id: 'azim',
    textAr: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullahal-Azim wa atubu ilayh',
    meaningEn: 'I seek the forgiveness of Allah the Almighty and turn to Him in repentance.',
  },
  {
    id: 'hayy_qayyum',
    textAr: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullahal-Azim alladhi la ilaha illa Huwal-Hayyul-Qayyumu wa atubu ilayh',
    meaningEn:
      'I seek the forgiveness of Allah the Almighty, besides Whom there is no deity, the Ever-Living, the Sustainer of all existence, and I turn to Him in repentance.',
  },
];

export function isIstighfarWirdItem(item: { id: string; textAr?: string; shortTitleAr?: string } | null | undefined): boolean {
  if (!item) return false;
  if (
    item.id === 'wird-istighfar-daily' ||
    item.id === 'wird-istighfar-salam' ||
    item.id === 'wird-istighfar-hayy'
  ) {
    return true;
  }
  const combined = `${item.textAr || ''} ${item.shortTitleAr || ''}`;
  return /أَسْتَغْفِر|أستغفر|استغفر/i.test(combined);
}

export interface SalawatFormulaOption {
  id:
    | 'sallallahu'
    | 'sayyidina'
    | 'salli_wasallim'
    | 'ummi'
    | 'taslima'
    | 'al_ashab_ansar'
    | 'ibrahimiyyah';
  shortLabelAr: string;
  shortLabelEn: string;
  textAr: string;
  transliteration: string;
  meaningEn: string;
}

export const SALAWAT_FORMULAS: ReadonlyArray<SalawatFormulaOption> = [
  {
    id: 'sallallahu',
    shortLabelAr: 'الصيغة الأولى',
    shortLabelEn: 'Formula 1',
    textAr: 'صَلَّى اللَّهُ عَلَى مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.',
    transliteration: 'Sallallahu ala Muhammadin sallallahu alayhi wa sallam.',
    meaningEn: 'May Allah send prayers upon Muhammad, may Allah send prayers and peace upon him.',
  },
  {
    id: 'sayyidina',
    shortLabelAr: 'الصيغة الثانية',
    shortLabelEn: 'Formula 2',
    textAr: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ.',
    transliteration: 'Allahumma salli ala Sayyidina Muhammad.',
    meaningEn: 'O Allah, send prayers upon our master Muhammad.',
  },
  {
    id: 'salli_wasallim',
    shortLabelAr: 'الصيغة الثالثة',
    shortLabelEn: 'Formula 3',
    textAr: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ.',
    transliteration: 'Allahumma salli wa sallim ala Sayyidina Muhammad.',
    meaningEn: 'O Allah, send prayers and peace upon our master Muhammad.',
  },
  {
    id: 'ummi',
    shortLabelAr: 'الصيغة الرابعة',
    shortLabelEn: 'Formula 4',
    textAr: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ.',
    transliteration: 'Allahumma salli ala Sayyidina Muhammadin-Nabiyyil-Ummiyyi wa ala alihi wa sahbihi wa sallim.',
    meaningEn: 'O Allah, send prayers and peace upon our master Muhammad, the Unlettered Prophet, and upon his family and companions.',
  },
  {
    id: 'taslima',
    shortLabelAr: 'الصيغة الخامسة',
    shortLabelEn: 'Formula 5',
    textAr: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ تَسْلِيمًا كَثِيرًا.',
    transliteration: 'Allahumma salli ala Sayyidina Muhammadin wa ala alihi wa sahbihi wa sallim tasliman kathira.',
    meaningEn: 'O Allah, send prayers and abundant peace upon our master Muhammad, his family, and his companions.',
  },
  {
    id: 'al_ashab_ansar',
    shortLabelAr: 'الصيغة السادسة',
    shortLabelEn: 'Formula 6',
    textAr:
      'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى أَصْحَابِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى أَنْصَارِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى أَزْوَاجِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى ذُرِّيَّةِ سَيِّدِنَا مُحَمَّدٍ وَسَلِّمْ تَسْلِيمًا كَثِيرًا.',
    transliteration:
      'Allahumma salli ala Sayyidina Muhammadin wa ala ali Sayyidina Muhammadin wa ala ashabi Sayyidina Muhammadin wa ala ansari Sayyidina Muhammadin wa ala azwaji Sayyidina Muhammadin wa ala dhurriyyati Sayyidina Muhammadin wa sallim tasliman kathira.',
    meaningEn:
      'O Allah, send prayers and abundant peace upon our master Muhammad, his family, his companions, his helpers, his wives, and his offspring.',
  },
  {
    id: 'ibrahimiyyah',
    shortLabelAr: 'الصلاة الإبراهيمية',
    shortLabelEn: 'Al-Salat Al-Ibrahimiyyah',
    textAr:
      'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ، وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ.',
    transliteration:
      'Allahumma salli ala Sayyidina Muhammadin wa ala ali Sayyidina Muhammadin kama sallayta ala Sayyidina Ibrahima wa ala ali Sayyidina Ibrahim, wa barik ala Sayyidina Muhammadin wa ala ali Sayyidina Muhammadin kama barakta ala Sayyidina Ibrahima wa ala ali Sayyidina Ibrahima fil-alamina innaka Hamidun Majid.',
    meaningEn:
      'O Allah, send prayers upon our master Muhammad and the family of our master Muhammad as You sent prayers upon our master Ibrahim and the family of our master Ibrahim, and bless our master Muhammad and the family of our master Muhammad as You blessed our master Ibrahim and the family of our master Ibrahim among all the worlds; indeed You are Praiseworthy, Glorious.',
  },
];

export function isSalawatWirdItem(item: { id: string; textAr?: string; shortTitleAr?: string } | null | undefined): boolean {
  if (!item) return false;
  if (item.id === 'wird-salawat-short' || item.id === 'wird-salawat-ibrahimiyyah') {
    return true;
  }
  const combined = `${item.textAr || ''} ${item.shortTitleAr || ''}`;
  return /اللَّهُمَّ\s*صَلِّ|اللهم\s*صل|صَلَّى\s*اللَّهُ\s*عَلَى\s*مُحَمَّد|صلى\s*الله\s*على\s*محمد|الصلاة\s*الإبراهيمية|نبينا\s*محمد/i.test(
    combined
  );
}

export const VERIFIED_POST_PRAYER_WIRD: PostPrayerWirdItem[] = [
  // =========================================================================
  // أولاً: أوراد الصلوات الأساسية (التسبيح المائة وورد الاستغفار)
  // =========================================================================
  {
    id: 'wird-subhanallah',
    sectionId: 'tasbih_hundred',
    shortTitleAr: 'سُبْحَانَ اللَّهِ',
    textAr: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    meaningEn: 'Glory be to Allah (33 times).',
    defaultTarget: 33,
  },
  {
    id: 'wird-alhamdulillah',
    sectionId: 'tasbih_hundred',
    shortTitleAr: 'الْحَمْدُ لِلَّهِ',
    textAr: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    meaningEn: 'All praise and thanks be to Allah (33 times).',
    defaultTarget: 33,
  },
  {
    id: 'wird-allahuakbar',
    sectionId: 'tasbih_hundred',
    shortTitleAr: 'اللَّهُ أَكْبَرُ',
    textAr: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    meaningEn: 'Allah is the Greatest (33 times).',
    defaultTarget: 33,
  },
  {
    id: 'wird-tamam-miyah',
    sectionId: 'tasbih_hundred',
    shortTitleAr: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ... (تمام المئة)',
    textAr: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa ala kulli shay’in Qadir',
    meaningEn: 'Completing the hundred: None has the right to be worshipped except Allah alone, without partner; to Him belong sovereignty and praise, and He is over all things Omnipotent.',
    defaultTarget: 1,
  },
  {
    id: 'wird-subhanallah-bihamdihi',
    sectionId: 'tasbih_hundred',
    shortTitleAr: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    textAr: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    transliteration: 'SubhanAllahi wa bihamdihi, SubhanAllahil-Azim',
    meaningEn: 'Glory be to Allah and praise be to Him; Glory be to Allah the Supreme (33 times).',
    defaultTarget: 33,
  },
  {
    id: 'wird-istighfar-daily',
    sectionId: 'tasbih_hundred',
    shortTitleAr: 'أَسْتَغْفِرُ اللَّهَ (ورد الاستغفار — تطهير القلب)',
    textAr: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    meaningEn: 'I seek the forgiveness of Allah (33 times — Heart Purification Mode).',
    defaultTarget: 33,
  },

  // =========================================================================
  // ثانياً: ما بعد السلام مباشرة
  // =========================================================================
  {
    id: 'wird-istighfar-salam',
    sectionId: 'after_salam',
    shortTitleAr: 'أستغفر الله',
    textAr: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    meaningEn: 'I seek the forgiveness of Allah (3 times immediately after Salam).',
    defaultTarget: 3,
  },
  {
    id: 'wird-antas-salam',
    sectionId: 'after_salam',
    shortTitleAr: 'اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام',
    textAr: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration: 'Allahumma Antas-Salam wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram',
    meaningEn: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.',
    defaultTarget: 1,
  },
  {
    id: 'wird-la-mani',
    sectionId: 'after_salam',
    shortTitleAr: 'لا إله إلا الله .. اللهم لا مانع لما أعطيت',
    textAr:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
    transliteration:
      'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa ala kulli shay’in Qadir. Allahumma la mani’a lima a’tayta, wa la mu’tiya lima mana’ta, wa la yanfa’u dhal-jaddi minkal-jadd',
    meaningEn:
      'None has the right to be worshipped but Allah alone; O Allah, none can withhold what You give, nor give what You withhold, and fortune avails no one against You.',
    defaultTarget: 1,
  },
  {
    id: 'wird-mukhlisina',
    sectionId: 'after_salam',
    shortTitleAr: 'لا إله إلا الله .. له النعمة وله الفضل وله الثناء الحسن',
    textAr:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ',
    transliteration:
      'La ilaha illallahu wahdahu la sharika lah... la hawla wa la quwwata illa billah, la ilaha illallah wa la na’budu illa iyyah, lahun-ni’matu wa lahul-fadlu wa lahuth-thana’ul-hasan, la ilaha illallahu mukhlisina lahud-dina wa law karihal-kafirun',
    meaningEn:
      'None is worthy of worship but Allah alone; there is no power nor strength except through Allah; to Him belong all grace, bounty, and finest praise; making devotion pure for Him.',
    defaultTarget: 1,
  },

  {
    id: 'wird-ainni',
    sectionId: 'after_salam',
    shortTitleAr: 'اللهم أعني على ذكرك، وشكرك، وحسن عبادتك',
    textAr: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    transliteration: 'Allahumma a’inni ala dhikrika, wa shukrika, wa husni ibadatik',
    meaningEn: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the finest manner.',
    defaultTarget: 1,
  },

  // =========================================================================
  // ثالثاً: الباقيات الصالحات والأوراد العامة (٣ مرات بعد كل صلاة)
  // =========================================================================
  {
    id: 'wird-baqiyat',
    sectionId: 'baqiyat_general',
    shortTitleAr: 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر ولا حول ولا قوة إلا بالله العلي العظيم',
    textAr: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
    transliteration:
      'SubhanAllah, wal-Hamdulillah, wa la ilaha illallah, wallahu Akbar, wa la hawla wa la quwwata illa billahil-Aliyyil-Azim',
    meaningEn: 'Glory be to Allah, praise be to Allah, none is worthy of worship but Allah, Allah is Greatest, and there is no power nor strength except through Allah the Most High, the Supreme.',
    defaultTarget: 3,
  },
  {
    id: 'wird-istighfar-hayy',
    sectionId: 'baqiyat_general',
    shortTitleAr: 'أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه',
    textAr: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullahal-Azim alladhi la ilaha illa Huwal-Hayyul-Qayyumu wa atubu ilayh',
    meaningEn: 'I seek the forgiveness of Allah the Almighty, besides Whom there is no deity, the Ever-Living, the Sustainer of all existence, and I turn to Him in repentance.',
    defaultTarget: 3,
  },
  {
    id: 'wird-salawat-short',
    sectionId: 'baqiyat_general',
    shortTitleAr: 'اللهم صلِّ وسلم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين',
    textAr: 'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ',
    transliteration: 'Allahumma salli wa sallim wa barik ala Sayyidina Muhammadin wa ala alihi wa sahbihi ajma’in',
    meaningEn: 'O Allah, send prayers, peace, and blessings upon our master Muhammad, his family, and all his companions.',
    defaultTarget: 3,
  },
  {
    id: 'wird-salawat-ibrahimiyyah',
    sectionId: 'baqiyat_general',
    shortTitleAr: 'الصلاة الإبراهيمية: اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم..',
    textAr:
      'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration:
      'Allahumma salli ala Muhammadin wa ala ali Muhammadin kama sallayta ala Ibrahima wa ala ali Ibrahima innaka Hamidun Majid, Allahumma barik ala Muhammadin wa ala ali Muhammadin kama barakta ala Ibrahima wa ala ali Ibrahima innaka Hamidun Majid',
    meaningEn:
      'Salawat Ibrahimiyyah: O Allah, send prayers and blessings upon Muhammad and his family as You sent prayers and blessings upon Ibrahim and his family; indeed You are Praiseworthy, Glorious.',
    defaultTarget: 3,
  },

  // =========================================================================
  // رابعاً: الورد القرآني
  // =========================================================================
  {
    id: 'wird-ayat-kursi',
    sectionId: 'quran_wird',
    shortTitleAr: 'آية الكرسي',
    textAr:
      '﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾',
    transliteration: 'Ayat al-Kursi (Al-Baqarah 2:255)',
    meaningEn: 'The Verse of the Throne — whoever recites it after every obligatory prayer, nothing stands between them and Paradise except death.',
    defaultTarget: 1,
  },
  {
    id: 'wird-muawwidhat',
    sectionId: 'quran_wird',
    shortTitleAr: 'المعوذات (الإخلاص، الفلق، الناس)',
    textAr:
      'سورة الإخلاص: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾ · وسورة الفلق · وسورة الناس',
    transliteration: 'Al-Ikhlas, Al-Falaq, and An-Nas (3x after Fajr & Maghrib, 1x after Dhuhr, Asr & Isha)',
    meaningEn: 'Surah Al-Ikhlas, Al-Falaq, and An-Nas — recited 3 times after Fajr and Maghrib, and once after Dhuhr, Asr, and Isha.',
    defaultTarget: 1,
    targetByPrayer: {
      fajr: 3,
      maghrib: 3,
      dhuhr: 1,
      asr: 1,
      isha: 1,
    },
  },

  // =========================================================================
  // خامساً: إضافات الفجر والمغرب فقط
  // =========================================================================
  {
    id: 'wird-yuhyi-yumit',
    sectionId: 'fajr_maghrib_extras',
    shortTitleAr: 'لا إله إلا الله وحده لا شريك له، يحيي ويميت وهو على كل شيء قدير',
    textAr:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu, yuhyi wa yumitu wa Huwa ala kulli shay’in Qadir',
    meaningEn: 'None is worthy of worship but Allah alone; He gives life and causes death, and He is Omnipotent over all things (10x after Fajr & Maghrib).',
    defaultTarget: 10,
    prayers: ['fajr', 'maghrib'],
  },
  {
    id: 'wird-ajirni-minan-nar',
    sectionId: 'fajr_maghrib_extras',
    shortTitleAr: 'اللهم أجرني من النار',
    textAr: 'اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ',
    transliteration: 'Allahumma ajirni minan-nar',
    meaningEn: 'O Allah, protect me from the Hellfire (7 times after Fajr & Maghrib).',
    defaultTarget: 7,
    prayers: ['fajr', 'maghrib'],
  },
  {
    id: 'wird-ilman-nafian',
    sectionId: 'fajr_maghrib_extras',
    shortTitleAr: 'اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً',
    textAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration: 'Allahumma inni as’aluka ilman nafi’an, wa rizqan tayyiban, wa amalan mutaqabbalan',
    meaningEn: 'O Allah, I ask You for beneficial knowledge, goodly provision, and deeds that are accepted (after Fajr).',
    defaultTarget: 1,
    prayers: ['fajr'],
  },
];

export function getTargetForPrayer(item: PostPrayerWirdItem, prayer: PrayerKey): number {
  if (item.targetByPrayer && typeof item.targetByPrayer[prayer] === 'number') {
    return item.targetByPrayer[prayer]!;
  }
  return item.defaultTarget;
}

export function getWirdItemsForPrayer(
  prayer: PrayerKey,
  customItems: CustomTasbihItem[]
): Array<PostPrayerWirdItem & { effectiveTarget: number }> {
  const base = VERIFIED_POST_PRAYER_WIRD.filter(
    (item) => !item.prayers || item.prayers.includes(prayer)
  ).map((item) => ({
    ...item,
    effectiveTarget: getTargetForPrayer(item, prayer),
  }));

  const customs = customItems
    .filter((c) => c.prayers.includes(prayer))
    .map((c) => ({
      id: c.id,
      sectionId: 'custom_user' as WirdSectionId,
      shortTitleAr: c.textAr,
      textAr: c.textAr,
      meaningEn: c.textAr,
      defaultTarget: c.target,
      prayers: c.prayers,
      isCustom: true,
      effectiveTarget: c.target,
    }));

  return [...base, ...customs];
}

export interface TasbihLocaleStrings {
  pageTitle: string;
  pageSubtitle: string;
  prevBtn: string;
  nextBtn: string;
  wirdPanelTitle: string;
  dailyTotalsTitle: string;
  todayTotalLabel: string;
  prayersCompletedLabel: string;
  activePrayerProgressLabel: string;
  afterPrayerPrefix: string;
  ofWord: string;
  remainingWord: string;
  completedWord: string;
  goalBtn: string;
  countBtn: string;
  resetBtn: string;
  customGoalBtn: string;
  customGoalTitle: string;
  customGoalPlaceholder: string;
  applyBtn: string;
  cancelBtn: string;
  addCustomTasbihBtn: string;
  addCustomModalTitle: string;
  customTextLabel: string;
  customTextPlaceholder: string;
  customTargetLabel: string;
  assignPrayersLabel: string;
  allFivePrayersBtn: string;
  saveCustomBtn: string;
  currentBadge: string;
  markPrayedBtn: string;
  prayedDoneBtn: string;
  legendGreen: string;
  legendYellow: string;
  allDailyWirdBanner: string;
  timesUnit: string;
  onceUnit: string;
  soundOnLabel: string;
  soundOffLabel: string;
  vibrateLabel: string;
  openWirdDrawer: string;
  closeWirdDrawer: string;
  autoAdvanceLabel: string;
  prayers: Record<PrayerKey, string>;
  sections: Record<WirdSectionId, string>;
  bottomNav: {
    home: string;
    prayerTimes: string;
    tasbih: string;
    adhkar: string;
    monthlySchedule: string;
    qibla: string;
    saved: string;
  };
}

export const TASBIH_UI_STRINGS: Record<AppLocale, TasbihLocaleStrings> = {
  ar: {
    pageTitle: 'السبحة',
    pageSubtitle: 'موسوعة الزاهد',
    prevBtn: 'السابق',
    nextBtn: 'التالي',
    wirdPanelTitle: 'ورد التسابيح اليومي',
    dailyTotalsTitle: 'الإجماليات اليومية',
    todayTotalLabel: 'إجمالي التسبيحات اليوم',
    prayersCompletedLabel: 'الصلوات المُتمّة',
    activePrayerProgressLabel: 'تقدّم ورد الصلاة الحالية',
    afterPrayerPrefix: 'بعد صلاة',
    ofWord: 'من',
    remainingWord: 'تبقى',
    completedWord: 'اكتمل بحمد الله',
    goalBtn: 'الهدف',
    countBtn: 'عد',
    resetBtn: 'تصفير',
    customGoalBtn: 'هدف مخصص',
    customGoalTitle: 'تحديد هدف مخصص للذكر الحالي',
    customGoalPlaceholder: 'مثال: ٥٠٠',
    applyBtn: 'اعتماد',
    cancelBtn: 'إلغاء',
    addCustomTasbihBtn: 'إضافة تسبيحة خاصة',
    addCustomModalTitle: 'إضافة تسبيحة أو ورد خاص',
    customTextLabel: 'نص التسبيحة أو الذكر',
    customTextPlaceholder: 'مثال: لا إله إلا أنت سبحانك إني كنت من الظالمين',
    customTargetLabel: 'العدد المطلوب',
    assignPrayersLabel: 'إلحاق التسبيحة بأوراد الصلوات',
    allFivePrayersBtn: 'كل الصلوات الخمس',
    saveCustomBtn: 'حفظ في الورد',
    currentBadge: 'الحالي',
    markPrayedBtn: 'تمّت الصلاة',
    prayedDoneBtn: 'صُلّيت',
    legendGreen: 'الأخضر: صُلّيت وأُتمّت تسابيحها وأذكارها بالكامل',
    legendYellow: 'الأصفر: صُلّيت ولم تُتمّ التسابيح بعد',
    allDailyWirdBanner: 'لقد أتممت الورد اليومي للتسابيح بنجاح — تقبّل الله منك صالح الأعمال',
    timesUnit: 'مرات',
    onceUnit: 'مرة',
    soundOnLabel: 'صوت خرز السبحة',
    soundOffLabel: 'صامت',
    vibrateLabel: 'الاهتزاز',
    openWirdDrawer: 'قائمة ورد الصلاة والإجماليات',
    closeWirdDrawer: 'إخفاء القائمة',
    autoAdvanceLabel: 'انتقال تلقائي للذكر التالي',
    prayers: {
      fajr: 'الفجر',
      dhuhr: 'الظهر',
      asr: 'العصر',
      maghrib: 'المغرب',
      isha: 'العشاء',
    },
    sections: {
      tasbih_hundred: 'أولاً: أوراد الصلوات الأساسية',
      after_salam: 'ثانياً: ما بعد السلام مباشرة',
      baqiyat_general: 'ثالثاً: الباقيات الصالحات والأوراد العامة',
      quran_wird: 'رابعاً: الورد القرآني',
      fajr_maghrib_extras: 'خامساً: إضافات الفجر والمغرب فقط',
      custom_user: 'سادساً: تسابيحك الخاصة',
    },
    bottomNav: {
      home: 'الرئيسية',
      prayerTimes: 'مواقيت الصلاة',
      tasbih: 'السبحة',
      adhkar: 'الأذكار',
      monthlySchedule: 'جدول الشهر',
      qibla: 'اتجاه القبلة',
      saved: 'المحفوظات',
    },
  },
  en: {
    pageTitle: 'Tasbih',
    pageSubtitle: 'Al-Zahid Encyclopedia',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    wirdPanelTitle: 'Daily Tasbih Wird',
    dailyTotalsTitle: 'Daily Totals',
    todayTotalLabel: 'Today’s Total Tasbih',
    prayersCompletedLabel: 'Completed Prayers',
    activePrayerProgressLabel: 'Active Prayer Wird',
    afterPrayerPrefix: 'After Prayer:',
    ofWord: 'of',
    remainingWord: 'Left',
    completedWord: 'Completed',
    goalBtn: 'Goal',
    countBtn: 'Count',
    resetBtn: 'Reset',
    customGoalBtn: 'Custom Goal',
    customGoalTitle: 'Set Custom Target for Active Dhikr',
    customGoalPlaceholder: 'e.g. 500',
    applyBtn: 'Apply',
    cancelBtn: 'Cancel',
    addCustomTasbihBtn: 'Add Custom Tasbih',
    addCustomModalTitle: 'Add Your Own Custom Dhikr',
    customTextLabel: 'Dhikr / Tasbih Text',
    customTextPlaceholder: 'e.g. La ilaha illa Anta Subhanaka...',
    customTargetLabel: 'Target Count',
    assignPrayersLabel: 'Include After Prayers',
    allFivePrayersBtn: 'All 5 Prayers',
    saveCustomBtn: 'Save to Wird',
    currentBadge: 'Active',
    markPrayedBtn: 'Mark Prayed',
    prayedDoneBtn: 'Prayed',
    legendGreen: 'Green: Prayed & full post-prayer Tasbih completed',
    legendYellow: 'Yellow: Prayed, post-prayer Tasbih still remaining',
    allDailyWirdBanner: 'You have successfully completed the Daily Tasbih Wird — May Allah accept it',
    timesUnit: 'times',
    onceUnit: 'once',
    soundOnLabel: 'Bead Sound',
    soundOffLabel: 'Muted',
    vibrateLabel: 'Haptics',
    openWirdDrawer: 'Post-Prayer Wird & Totals',
    closeWirdDrawer: 'Hide List',
    autoAdvanceLabel: 'Auto-advance to next dhikr',
    prayers: {
      fajr: 'Fajr',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    },
    sections: {
      after_salam: '1. Right After Salam',
      tasbih_hundred: '2. The Hundred Tasbih',
      baqiyat_general: '3. Al-Baqiyat As-Salihat & Salawat',
      quran_wird: '4. Quranic Post-Prayer Wird',
      fajr_maghrib_extras: '5. Fajr & Maghrib Specials',
      custom_user: '6. Your Custom Tasbih',
    },
    bottomNav: {
      home: 'Home',
      prayerTimes: 'Prayer Times',
      tasbih: 'Tasbih',
      adhkar: 'Adhkar',
      monthlySchedule: 'Monthly',
      qibla: 'Qibla',
      saved: 'Saved',
    },
  },
  fr: {
    pageTitle: 'Wird Quotidien de Tasbih',
    pageSubtitle: 'Encyclopédie Al-Zahid',
    prevBtn: 'Précédent',
    nextBtn: 'Suivant',
    wirdPanelTitle: 'Wird de Tasbih',
    dailyTotalsTitle: 'Totaux du Jour',
    todayTotalLabel: 'Total du Jour',
    prayersCompletedLabel: 'Prières Accomplies',
    activePrayerProgressLabel: 'Progression Actuelle',
    afterPrayerPrefix: 'Après la prière :',
    ofWord: 'sur',
    remainingWord: 'Reste',
    completedWord: 'Terminé',
    goalBtn: 'Objectif',
    countBtn: 'Compter',
    resetBtn: 'Réinitialiser',
    customGoalBtn: 'Objectif libre',
    customGoalTitle: 'Définir un objectif personnalisé',
    customGoalPlaceholder: 'ex. 500',
    applyBtn: 'Appliquer',
    cancelBtn: 'Annuler',
    addCustomTasbihBtn: 'Ajouter un Tasbih',
    addCustomModalTitle: 'Ajouter un Dhikr Personnalisé',
    customTextLabel: 'Texte du Dhikr',
    customTextPlaceholder: 'ex. SoubhanAllah wa bihamdihi...',
    customTargetLabel: 'Nombre cible',
    assignPrayersLabel: 'Associer aux prières',
    allFivePrayersBtn: 'Les 5 Prières',
    saveCustomBtn: 'Enregistrer',
    currentBadge: 'Actuel',
    markPrayedBtn: 'Marquer priée',
    prayedDoneBtn: 'Priée',
    legendGreen: 'Vert : Prière accomplie et Tasbih complété',
    legendYellow: 'Jaune : Prière accomplie, Tasbih en cours',
    allDailyWirdBanner: 'Vous avez accompli le Wird quotidien de Tasbih avec succès',
    timesUnit: 'fois',
    onceUnit: '1 fois',
    soundOnLabel: 'Son des perles',
    soundOffLabel: 'Muet',
    vibrateLabel: 'Vibration',
    openWirdDrawer: 'Liste du Wird & Totaux',
    closeWirdDrawer: 'Masquer',
    autoAdvanceLabel: 'Passage automatique au suivant',
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
    sections: {
      after_salam: '1. Après le Salam',
      tasbih_hundred: '2. Le Tasbih des Cent',
      baqiyat_general: '3. Al-Baqiyat & Salawat',
      quran_wird: '4. Wird Coranique',
      fajr_maghrib_extras: '5. Ajouts Fajr & Maghrib',
      custom_user: '6. Vos Tasbihs Personnels',
    },
    bottomNav: {
      home: 'Accueil',
      prayerTimes: 'Horaires',
      tasbih: 'Tasbih',
      adhkar: 'Adhkar',
      monthlySchedule: 'Calendrier',
      qibla: 'Qibla',
      saved: 'Favoris',
    },
  },
  es: {
    pageTitle: 'Wird Diario de Tasbih',
    pageSubtitle: 'Enciclopedia Al-Zahid',
    prevBtn: 'Anterior',
    nextBtn: 'Siguiente',
    wirdPanelTitle: 'Wird de Tasbih',
    dailyTotalsTitle: 'Totales Diarios',
    todayTotalLabel: 'Total de Hoy',
    prayersCompletedLabel: 'Oraciones Completas',
    activePrayerProgressLabel: 'Progreso Actual',
    afterPrayerPrefix: 'Después de:',
    ofWord: 'de',
    remainingWord: 'Quedan',
    completedWord: 'Completado',
    goalBtn: 'Meta',
    countBtn: 'Contar',
    resetBtn: 'Reiniciar',
    customGoalBtn: 'Meta libre',
    customGoalTitle: 'Meta personalizada para el Dhikr actual',
    customGoalPlaceholder: 'ej. 500',
    applyBtn: 'Aplicar',
    cancelBtn: 'Cancelar',
    addCustomTasbihBtn: 'Añadir Tasbih Propio',
    addCustomModalTitle: 'Añadir Dhikr Personalizado',
    customTextLabel: 'Texto del Dhikr',
    customTextPlaceholder: 'ej. SubhanAllah wa bihamdihi...',
    customTargetLabel: 'Cantidad objetivo',
    assignPrayersLabel: 'Incluir en oraciones',
    allFivePrayersBtn: 'Las 5 Oraciones',
    saveCustomBtn: 'Guardar',
    currentBadge: 'Actual',
    markPrayedBtn: 'Marcar rezada',
    prayedDoneBtn: 'Rezada',
    legendGreen: 'Verde: Oración rezada y Tasbih completado',
    legendYellow: 'Amarillo: Oración rezada, falta completar Tasbih',
    allDailyWirdBanner: 'Has completado con éxito el Wird diario de Tasbih',
    timesUnit: 'veces',
    onceUnit: '1 vez',
    soundOnLabel: 'Sonido de cuentas',
    soundOffLabel: 'Silencio',
    vibrateLabel: 'Vibración',
    openWirdDrawer: 'Lista de Wird y Totales',
    closeWirdDrawer: 'Ocultar',
    autoAdvanceLabel: 'Avance automático al siguiente',
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
    sections: {
      after_salam: '1. Después del Salam',
      tasbih_hundred: '2. Los Cien Tasbih',
      baqiyat_general: '3. Al-Baqiyat y Salawat',
      quran_wird: '4. Wird Coránico',
      fajr_maghrib_extras: '5. Extras de Fajr y Maghrib',
      custom_user: '6. Tus Tasbihs Propios',
    },
    bottomNav: {
      home: 'Inicio',
      prayerTimes: 'Horarios',
      tasbih: 'Tasbih',
      adhkar: 'Adhkar',
      monthlySchedule: 'Mes',
      qibla: 'Qibla',
      saved: 'Guardados',
    },
  },
  de: {
    pageTitle: 'Täglicher Tasbih-Wird',
    pageSubtitle: 'Al-Zahid Enzyklopädie',
    prevBtn: 'Zurück',
    nextBtn: 'Weiter',
    wirdPanelTitle: 'Tasbih-Wird',
    dailyTotalsTitle: 'Tagesstatistik',
    todayTotalLabel: 'Heutige Summe',
    prayersCompletedLabel: 'Vollendete Gebete',
    activePrayerProgressLabel: 'Aktueller Gebets-Wird',
    afterPrayerPrefix: 'Nach dem Gebet:',
    ofWord: 'von',
    remainingWord: 'Übrig',
    completedWord: 'Vollendet',
    goalBtn: 'Ziel',
    countBtn: 'Zählen',
    resetBtn: 'Zurücksetzen',
    customGoalBtn: 'Eigenes Ziel',
    customGoalTitle: 'Eigenes Ziel festlegen',
    customGoalPlaceholder: 'z.B. 500',
    applyBtn: 'Übernehmen',
    cancelBtn: 'Abbrechen',
    addCustomTasbihBtn: 'Eigenen Tasbih hinzufügen',
    addCustomModalTitle: 'Eigenen Dhikr hinzufügen',
    customTextLabel: 'Dhikr-Text',
    customTextPlaceholder: 'z.B. SubhanAllah wa bihamdihi...',
    customTargetLabel: 'Zielanzahl',
    assignPrayersLabel: 'Gebeten zuordnen',
    allFivePrayersBtn: 'Alle 5 Gebete',
    saveCustomBtn: 'Speichern',
    currentBadge: 'Aktiv',
    markPrayedBtn: 'Als gebetet markieren',
    prayedDoneBtn: 'Gebetet',
    legendGreen: 'Grün: Gebetet & vollständiger Tasbih erledigt',
    legendYellow: 'Gelb: Gebetet, Tasbih noch offen',
    allDailyWirdBanner: 'Du hast den täglichen Tasbih-Wird erfolgreich abgeschlossen',
    timesUnit: 'Mal',
    onceUnit: '1x',
    soundOnLabel: 'Perlenklang',
    soundOffLabel: 'Stumm',
    vibrateLabel: 'Vibration',
    openWirdDrawer: 'Wird-Liste & Summen',
    closeWirdDrawer: 'Schließen',
    autoAdvanceLabel: 'Automatisch zum nächsten Dhikr',
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
    sections: {
      after_salam: '1. Direkt nach dem Salam',
      tasbih_hundred: '2. Die Hundert Tasbih',
      baqiyat_general: '3. Al-Baqiyat & Salawat',
      quran_wird: '4. Koran-Wird',
      fajr_maghrib_extras: '5. Fajr & Maghrib Zusätze',
      custom_user: '6. Eigene Tasbihs',
    },
    bottomNav: {
      home: 'Start',
      prayerTimes: 'Gebetszeiten',
      tasbih: 'Tasbih',
      adhkar: 'Adhkar',
      monthlySchedule: 'Monat',
      qibla: 'Qibla',
      saved: 'Gespeichert',
    },
  },
  tr: {
    pageTitle: 'Günlük Tesbih Virdi',
    pageSubtitle: 'Ez-Zâhid Ansiklopedisi',
    prevBtn: 'Önceki',
    nextBtn: 'Sonraki',
    wirdPanelTitle: 'Tesbih Virdi',
    dailyTotalsTitle: 'Günlük Toplamlar',
    todayTotalLabel: 'Bugünkü Toplam',
    prayersCompletedLabel: 'Tamamlanan Namazlar',
    activePrayerProgressLabel: 'Aktif Namaz Virdi',
    afterPrayerPrefix: 'Namaz sonrası:',
    ofWord: '/',
    remainingWord: 'Kalan',
    completedWord: 'Tamamlandı',
    goalBtn: 'Hedef',
    countBtn: 'Say',
    resetBtn: 'Sıfırla',
    customGoalBtn: 'Özel Hedef',
    customGoalTitle: 'Özel Hedef Belirle',
    customGoalPlaceholder: 'örn. 500',
    applyBtn: 'Uygula',
    cancelBtn: 'İptal',
    addCustomTasbihBtn: 'Özel Tesbih Ekle',
    addCustomModalTitle: 'Özel Zikir / Tesbih Ekle',
    customTextLabel: 'Zikir Metni',
    customTextPlaceholder: 'örn. Sübhanallahi ve bihamdihi...',
    customTargetLabel: 'Hedef Sayısı',
    assignPrayersLabel: 'Namazlara Ekle',
    allFivePrayersBtn: 'Tüm 5 Vakit',
    saveCustomBtn: 'Kaydet',
    currentBadge: 'Aktif',
    markPrayedBtn: 'Kılındı İşaretle',
    prayedDoneBtn: 'Kılındı',
    legendGreen: 'Yeşil: Kılındı ve tesbihatı tamamen bitti',
    legendYellow: 'Sarı: Kılındı, tesbihatı henüz tamamlanmadı',
    allDailyWirdBanner: 'Günlük tesbih virdini başarıyla tamamladınız — Allah kabul etsin',
    timesUnit: 'kez',
    onceUnit: '1 kez',
    soundOnLabel: 'Tane Sesi',
    soundOffLabel: 'Sessiz',
    vibrateLabel: 'Titreşim',
    openWirdDrawer: 'Vird Listesi ve Toplamlar',
    closeWirdDrawer: 'Gizle',
    autoAdvanceLabel: 'Sonraki zikre otomatik geç',
    prayers: { fajr: 'Sabah', dhuhr: 'Öğle', asr: 'İkindi', maghrib: 'Akşam', isha: 'Yatsı' },
    sections: {
      after_salam: '1. Selamdan Hemen Sonra',
      tasbih_hundred: '2. Yüz Tesbih',
      baqiyat_general: '3. Bâkiyât-ı Sâlihât ve Salavat',
      quran_wird: '4. Kur’an Virdi',
      fajr_maghrib_extras: '5. Sabah ve Akşam Ekleri',
      custom_user: '6. Özel Tesbihleriniz',
    },
    bottomNav: {
      home: 'Ana Sayfa',
      prayerTimes: 'Vakitler',
      tasbih: 'Tesbih',
      adhkar: 'Zikirler',
      monthlySchedule: 'Aylık',
      qibla: 'Kıble',
      saved: 'Kayıtlar',
    },
  },
  id: {
    pageTitle: 'Wirid Tasbih Harian',
    pageSubtitle: 'Ensiklopedia Al-Zahid',
    prevBtn: 'Sebelumnya',
    nextBtn: 'Berikutnya',
    wirdPanelTitle: 'Wirid Tasbih',
    dailyTotalsTitle: 'Total Harian',
    todayTotalLabel: 'Total Tasbih Hari Ini',
    prayersCompletedLabel: 'Shalat Selesai',
    activePrayerProgressLabel: 'Progres Wirid Shalat',
    afterPrayerPrefix: 'Setelah Shalat:',
    ofWord: 'dari',
    remainingWord: 'Sisa',
    completedWord: 'Selesai',
    goalBtn: 'Target',
    countBtn: 'Hitung',
    resetBtn: 'Reset',
    customGoalBtn: 'Target Khusus',
    customGoalTitle: 'Atur Target Khusus',
    customGoalPlaceholder: 'mis. 500',
    applyBtn: 'Terapkan',
    cancelBtn: 'Batal',
    addCustomTasbihBtn: 'Tambah Tasbih Khusus',
    addCustomModalTitle: 'Tambah Dzikir Khusus Anda',
    customTextLabel: 'Teks Dzikir',
    customTextPlaceholder: 'mis. SubhanAllah wa bihamdihi...',
    customTargetLabel: 'Jumlah Target',
    assignPrayersLabel: 'Sertakan di Shalat',
    allFivePrayersBtn: 'Semua 5 Shalat',
    saveCustomBtn: 'Simpan',
    currentBadge: 'Aktif',
    markPrayedBtn: 'Tandai Shalat',
    prayedDoneBtn: 'Sudah Shalat',
    legendGreen: 'Hijau: Sudah shalat & wirid tasbih selesai penuh',
    legendYellow: 'Kuning: Sudah shalat, tasbih belum selesai',
    allDailyWirdBanner: 'Anda telah menyelesaikan Wirid Tasbih Harian dengan baik',
    timesUnit: 'kali',
    onceUnit: '1 kali',
    soundOnLabel: 'Suara Biji',
    soundOffLabel: 'Senyap',
    vibrateLabel: 'Getar',
    openWirdDrawer: 'Daftar Wirid & Total',
    closeWirdDrawer: 'Tutup',
    autoAdvanceLabel: 'Lanjut otomatis ke dzikir berikutnya',
    prayers: { fajr: 'Subuh', dhuhr: 'Dzuhur', asr: 'Ashar', maghrib: 'Maghrib', isha: 'Isya' },
    sections: {
      after_salam: '1. Setelah Salam',
      tasbih_hundred: '2. Tasbih Seratus',
      baqiyat_general: '3. Al-Baqiyat & Shalawat',
      quran_wird: '4. Wirid Al-Qur’an',
      fajr_maghrib_extras: '5. Khusus Subuh & Maghrib',
      custom_user: '6. Tasbih Khusus Anda',
    },
    bottomNav: {
      home: 'Beranda',
      prayerTimes: 'Jadwal Shalat',
      tasbih: 'Tasbih',
      adhkar: 'Dzikir',
      monthlySchedule: 'Bulanan',
      qibla: 'Kiblat',
      saved: 'Tersimpan',
    },
  },
  it: {
    pageTitle: 'Wird Quotidiano di Tasbih',
    pageSubtitle: 'Enciclopedia Al-Zahid',
    prevBtn: 'Precedente',
    nextBtn: 'Successivo',
    wirdPanelTitle: 'Wird di Tasbih',
    dailyTotalsTitle: 'Totali Giornalieri',
    todayTotalLabel: 'Totale di Oggi',
    prayersCompletedLabel: 'Preghiere Completate',
    activePrayerProgressLabel: 'Progresso Attuale',
    afterPrayerPrefix: 'Dopo la preghiera:',
    ofWord: 'di',
    remainingWord: 'Restano',
    completedWord: 'Completato',
    goalBtn: 'Obiettivo',
    countBtn: 'Conta',
    resetBtn: 'Azzera',
    customGoalBtn: 'Obiettivo libero',
    customGoalTitle: 'Imposta obiettivo personalizzato',
    customGoalPlaceholder: 'es. 500',
    applyBtn: 'Applica',
    cancelBtn: 'Annulla',
    addCustomTasbihBtn: 'Aggiungi Tasbih',
    addCustomModalTitle: 'Aggiungi un Dhikr Personalizzato',
    customTextLabel: 'Testo del Dhikr',
    customTextPlaceholder: 'es. SubhanAllah wa bihamdihi...',
    customTargetLabel: 'Conteggio',
    assignPrayersLabel: 'Associa alle preghiere',
    allFivePrayersBtn: 'Tutte e 5',
    saveCustomBtn: 'Salva',
    currentBadge: 'Attuale',
    markPrayedBtn: 'Segna pregata',
    prayedDoneBtn: 'Pregata',
    legendGreen: 'Verde: Pregata e Tasbih completato',
    legendYellow: 'Giallo: Pregata, Tasbih ancora in corso',
    allDailyWirdBanner: 'Hai completato con successo il Wird quotidiano di Tasbih',
    timesUnit: 'volte',
    onceUnit: '1 volta',
    soundOnLabel: 'Suono perle',
    soundOffLabel: 'Muto',
    vibrateLabel: 'Vibrazione',
    openWirdDrawer: 'Elenco Wird e Totali',
    closeWirdDrawer: 'Nascondi',
    autoAdvanceLabel: 'Avanza automaticamente',
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
    sections: {
      after_salam: '1. Dopo il Salam',
      tasbih_hundred: '2. I Cento Tasbih',
      baqiyat_general: '3. Al-Baqiyat e Salawat',
      quran_wird: '4. Wird Coranico',
      fajr_maghrib_extras: '5. Extra Fajr e Maghrib',
      custom_user: '6. I Tuoi Tasbih',
    },
    bottomNav: {
      home: 'Home',
      prayerTimes: 'Orari',
      tasbih: 'Tasbih',
      adhkar: 'Adhkar',
      monthlySchedule: 'Mese',
      qibla: 'Qibla',
      saved: 'Salvati',
    },
  },
  nl: {
    pageTitle: 'Dagelijkse Tasbih Wird',
    pageSubtitle: 'Al-Zahid Encyclopedie',
    prevBtn: 'Vorige',
    nextBtn: 'Volgende',
    wirdPanelTitle: 'Tasbih Wird',
    dailyTotalsTitle: 'Dagtotalen',
    todayTotalLabel: 'Totaal Vandaag',
    prayersCompletedLabel: 'Voltooide Gebeden',
    activePrayerProgressLabel: 'Huidige Gebeds-Wird',
    afterPrayerPrefix: 'Na het gebed:',
    ofWord: 'van',
    remainingWord: 'Resterend',
    completedWord: 'Voltooid',
    goalBtn: 'Doel',
    countBtn: 'Tel',
    resetBtn: 'Reset',
    customGoalBtn: 'Eigen Doel',
    customGoalTitle: 'Eigen doel instellen',
    customGoalPlaceholder: 'bijv. 500',
    applyBtn: 'Toepassen',
    cancelBtn: 'Annuleren',
    addCustomTasbihBtn: 'Eigen Tasbih Toevoegen',
    addCustomModalTitle: 'Voeg Eigen Dhikr Toe',
    customTextLabel: 'Dhikr Tekst',
    customTextPlaceholder: 'bijv. SubhanAllah wa bihamdihi...',
    customTargetLabel: 'Aantal',
    assignPrayersLabel: 'Koppelen aan gebeden',
    allFivePrayersBtn: 'Alle 5 Gebeden',
    saveCustomBtn: 'Opslaan',
    currentBadge: 'Actief',
    markPrayedBtn: 'Markeer gebeden',
    prayedDoneBtn: 'Gebeden',
    legendGreen: 'Groen: Gebeden & volledige Tasbih voltooid',
    legendYellow: 'Geel: Gebeden, Tasbih nog niet voltooid',
    allDailyWirdBanner: 'Je hebt de dagelijkse Tasbih Wird succesvol voltooid',
    timesUnit: 'keer',
    onceUnit: '1x',
    soundOnLabel: 'Kralengeluid',
    soundOffLabel: 'Gedempt',
    vibrateLabel: 'Trillen',
    openWirdDrawer: 'Wird-lijst & Totalen',
    closeWirdDrawer: 'Verbergen',
    autoAdvanceLabel: 'Automatisch naar volgende dhikr',
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
    sections: {
      after_salam: '1. Direct na de Salam',
      tasbih_hundred: '2. De Honderd Tasbih',
      baqiyat_general: '3. Al-Baqiyat & Salawat',
      quran_wird: '4. Koran Wird',
      fajr_maghrib_extras: '5. Fajr & Maghrib Extra',
      custom_user: '6. Jouw Eigen Tasbih',
    },
    bottomNav: {
      home: 'Home',
      prayerTimes: 'Gebedstijden',
      tasbih: 'Tasbih',
      adhkar: 'Adhkar',
      monthlySchedule: 'Maand',
      qibla: 'Qibla',
      saved: 'Opgeslagen',
    },
  },
};

export function formatCountDigits(value: number, isAr: boolean): string {
  return isAr ? value.toLocaleString('ar-EG') : value.toLocaleString('en-US');
}
