import type { QuranVerseRef } from '../lib/humanAdhkarAudioService';

export type DuaVolumeId =
  | 'quranic'
  | 'prophetic_jawami'
  | 'distress_relief'
  | 'students_knowledge'
  | 'khatm_yasin'
  | 'rizq_barakah'
  | 'healing_wellbeing'
  | 'family_parents'
  | 'forgiveness_repentance'
  | 'salawat';

export interface VerifiedDuaEntry {
  id: string;
  volume: DuaVolumeId;
  titleAr: string;
  titleEn: string;
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
  noteAr: string;
  noteEn: string;
  quranRef?: QuranVerseRef;
}

export const DUA_VOLUMES: Array<{ id: DuaVolumeId | 'all'; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع مجلدات الدعاء', en: 'All Dua Volumes' },
  { id: 'quranic', ar: 'أدعية القرآن الكريم', en: 'Quranic Duas' },
  { id: 'prophetic_jawami', ar: 'جوامع الدعاء النبوي', en: 'Prophetic Jawami' },
  { id: 'distress_relief', ar: 'تفريج الكرب والهم والحزن', en: 'Relief from Distress & Grief' },
  { id: 'students_knowledge', ar: 'أدعية أبنائنا الطلبة والفهم والحفظ', en: 'Students, Knowledge & Exams' },
  { id: 'khatm_yasin', ar: 'ختم القرآن وسورة يس والاستخارة', en: 'Khatm, Yasin & Istikharah' },
  { id: 'rizq_barakah', ar: 'الرزق والبركة وقضاء الدين', en: 'Provision & Debt Relief' },
  { id: 'healing_wellbeing', ar: 'الشفاء والعافية والتحصين', en: 'Healing, Wellbeing & Protection' },
  { id: 'family_parents', ar: 'الوالدين والأهل والذرية والمتوفى', en: 'Parents, Family & Deceased' },
  { id: 'forgiveness_repentance', ar: 'الاستغفار والتوبة وحسن الخاتمة', en: 'Forgiveness & Good Ending' },
  { id: 'salawat', ar: 'الصلاة الصحيحة على النبي ﷺ', en: 'Authentic Salawat' },
];

/**
 * Comprehensive Authenticated Supplications Library (50+ Entries across 10 Volumes)
 * ---------------------------------------------------------------------------------
 * - Quranic supplications carry exact `quranRef` so Sheikh Muhammad Jibril recites them.
 * - Prophetic supplications are sourced strictly from Sahih al-Bukhari, Sahih Muslim,
 *   and verified Sunan collections.
 * - Well-loved scholarly & classical supplications (Khatm al-Quran, Surah Yasin, Student prayers)
 *   are clearly attributed with Al-Azhar / Dar al-Ifta scholarly integrity.
 */
export const COMPREHENSIVE_VERIFIED_DUAS: VerifiedDuaEntry[] = [
  // =========================================================================
  // ١. أدعية القرآن الكريم (١٤ دعاءً قرآنياً جامعاً — بصوت الشيخ محمد جبريل)
  // =========================================================================
  {
    id: 'dua-q-00-baqarah-ending',
    volume: 'quranic',
    titleAr: 'دعاء أواخر سورة البقرة (الكنز العظيم من تحت العرش)',
    titleEn: 'The Closing Supplication of Surah Al-Baqarah (2:285–286)',
    textAr:
      '﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ﴾',
    textEn:
      'Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us. Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our Protector, so give us victory.',
    sourceAr: 'سورة البقرة (٢٨٥–٢٨٦) — صحيح البخاري (٥٠٠٩) وصحيح مسلم (١٢٥، ٨٠٧)',
    sourceEn: 'Surah Al-Baqarah (2:285–286) — Sahih al-Bukhari (5009) & Sahih Muslim (125, 807)',
    noteAr:
      'في صحيح مسلم أن الله عز وجل قال عند كل دعوة فيها: «قد فعلت»، وفي الصحيحين: «من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه».',
    noteEn:
      'In Sahih Muslim, Allah answered every single petition in this verse with "I have done so"; reciting them at night suffices the believer.',
    quranRef: { surah: 2, fromAyah: 285, toAyah: 286 },
  },
  {
    id: 'dua-q-01-hasanah',
    volume: 'quranic',
    titleAr: 'أجمع دعاء لخير الدنيا والآخرة',
    titleEn: 'Most Comprehensive Dua for Both Worlds',
    textAr: '﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾',
    textEn:
      'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.',
    sourceAr: 'سورة البقرة (٢٠١) — كان أكثر دعاء النبي ﷺ (متفق عليه)',
    sourceEn: 'Surah Al-Baqarah (2:201) — Most frequent supplication of the Prophet (Agreed Upon)',
    noteAr: 'يجمع خيرات الدنيا من العافية والرزق والطمأنينة، وخيرات الآخرة من الجنة والرضا.',
    noteEn: 'Encompasses every blessing of earthly wellbeing and eternal salvation.',
    quranRef: { surah: 2, fromAyah: 201 },
  },
  {
    id: 'dua-q-02-steadfastness',
    volume: 'quranic',
    titleAr: 'دعاء الراسخين في العلم للثبات على الهداية',
    titleEn: 'Steadfastness Upon Guidance',
    textAr:
      '﴿رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ﴾',
    textEn:
      'Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower.',
    sourceAr: 'سورة آل عمران (٨)',
    sourceEn: 'Surah Aal-E-Imran (3:8)',
    noteAr: 'دعاء الراسخين في العلم لدوام الهداية ونزول الرحمة على القلوب في زمن الفتن.',
    noteEn: 'The supplication of those firmly grounded in knowledge for lasting guidance and mercy.',
    quranRef: { surah: 3, fromAyah: 8 },
  },
  {
    id: 'dua-q-03-patience-firmness',
    volume: 'quranic',
    titleAr: 'دعاء الصبر والثبات والنصر عند الشدائد',
    titleEn: 'Quranic Prayer for Patience & Firmness',
    textAr:
      '﴿رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ﴾',
    textEn: 'Our Lord, pour upon us patience and plant firmly our feet and give us victory.',
    sourceAr: 'سورة البقرة (٢٥٠)',
    sourceEn: 'Surah Al-Baqarah (2:250)',
    noteAr: 'دعاء الفئة المؤمنة الصادقة حين اشتدت المحنة؛ فطلبوا إفاضة الصبر أولاً ثم الثبات ثم النصر.',
    noteEn: 'Asking Allah to pour patience over the heart first, then grant steadfastness and triumph.',
    quranRef: { surah: 2, fromAyah: 250 },
  },
  {
    id: 'dua-q-04-aal-imran-193',
    volume: 'quranic',
    titleAr: 'دعاء أولي الألباب في أواخر سورة آل عمران',
    titleEn: 'Prayer of People of Understanding (Aal-E-Imran 3:193–194)',
    textAr:
      '﴿رَّبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ ۝ رَبَّنَا وَآتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ ۗ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ﴾',
    textEn:
      'Our Lord, indeed we have heard a caller calling to faith, saying: Believe in your Lord, and we have believed. Our Lord, so forgive us our sins and remove from us our misdeeds and cause us to die with the righteous.',
    sourceAr: 'سورة آل عمران (١٩٣–١٩٤)',
    sourceEn: 'Surah Aal-E-Imran (3:193–194)',
    noteAr: 'كان النبي ﷺ يقرأ أواخر آل عمران إذا استيقظ من نومه بالليل وهو يمسح النوم عن وجهه (صحيح البخاري ٤٥٦٩).',
    noteEn: 'Recited by the Prophet (peace be upon him) upon waking in the night (Sahih al-Bukhari 4569).',
    quranRef: { surah: 3, fromAyah: 193, toAyah: 194 },
  },
  {
    id: 'dua-q-05-adam-repentance',
    volume: 'quranic',
    titleAr: 'دعاء أبينا آدم وحواء عليهما السلام للتوبة والرحمة',
    titleEn: 'Supplication of Prophet Adam for Forgiveness',
    textAr:
      '﴿قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ﴾',
    textEn:
      'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.',
    sourceAr: 'سورة الأعراف (٢٣)',
    sourceEn: 'Surah Al-A’raf (7:23)',
    noteAr: 'أول دعاء بالتوبة والإنابة على وجه الأرض، فتاب الله على آدم واجتباه وهداه.',
    noteEn: 'The earliest prayer of sincere repentance on earth, answered immediately by Allah.',
    quranRef: { surah: 7, fromAyah: 23 },
  },
  {
    id: 'dua-q-06-ibrahim-salah',
    volume: 'quranic',
    titleAr: 'دعاء خليل الله إبراهيم للمحافظة على الصلاة والذرية',
    titleEn: 'Prophet Ibrahim’s Prayer for Steadfast Prayer & Family',
    textAr:
      '﴿رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ ۝ رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ﴾',
    textEn:
      'My Lord, make me an establisher of prayer, and from my descendants. Our Lord, accept my supplication. Our Lord, forgive me and my parents and the believers the Day the account is established.',
    sourceAr: 'سورة إبراهيم (٤٠–٤١)',
    sourceEn: 'Surah Ibrahim (14:40–41)',
    noteAr: 'دعاء مبارك يجمع بين إقامة الصلاة في النفس والذرية وقبول الدعاء والمغفرة للوالدين والمؤمنين.',
    noteEn: 'Unites devotion to prayer, righteous offspring, acceptance of dua, and forgiveness for all believers.',
    quranRef: { surah: 14, fromAyah: 40, toAyah: 41 },
  },
  {
    id: 'dua-q-07-truthful-entry',
    volume: 'quranic',
    titleAr: 'دعاء مدخل الصدق ومخرج الصدق والسلطان النصير',
    titleEn: 'Supplication for Truthful Entry & Exit in Every Affair',
    textAr:
      '﴿رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا﴾',
    textEn:
      'My Lord, cause me to enter a sound entrance and to exit a sound exit and grant me from Yourself a supporting authority.',
    sourceAr: 'سورة الإسراء (٨٠)',
    sourceEn: 'Surah Al-Isra (17:80)',
    noteAr: 'دعاء عظيم عند الإقبال على عمل جديد أو سفر أو امتحان أو قرار مصيري ليكون الدخول والخروج بالصدق والتوفيق.',
    noteEn: 'Ideal before starting any new venture, journey, exam, or decisive life step.',
    quranRef: { surah: 17, fromAyah: 80 },
  },
  {
    id: 'dua-q-08-kahf-guidance',
    volume: 'quranic',
    titleAr: 'دعاء فتية الكهف للرحمة وتهيئة الرشد في الأمر',
    titleEn: 'Prayer of the Youth of the Cave for Mercy & Guidance',
    textAr: '﴿رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا﴾',
    textEn:
      'Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.',
    sourceAr: 'سورة الكهف (١٠)',
    sourceEn: 'Surah Al-Kahf (18:10)',
    noteAr: 'من أرقّ أدعية القرآن عند الحيرة وانسداد السبل لتسخير الأسباب وهداية الطريق.',
    noteEn: 'A cherished prayer in moments of uncertainty asking Allah to open a guided way forward.',
    quranRef: { surah: 18, fromAyah: 10 },
  },
  {
    id: 'dua-q-09-sulaiman-gratitude',
    volume: 'quranic',
    titleAr: 'دعاء نبي الله سليمان لشكر النعمة والعمل الصالح',
    titleEn: 'Prophet Sulaiman’s Prayer of Gratitude & Righteousness',
    textAr:
      '﴿رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ﴾',
    textEn:
      'My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to do righteousness of which You approve. And admit me by Your mercy into the ranks of Your righteous servants.',
    sourceAr: 'سورة النمل (١٩)',
    sourceEn: 'Surah An-Naml (27:19)',
    noteAr: 'يحفظ النعم بدوام الشكر، ويجمع بين بر الوالدين وصلاح العمل والرحمة الإلهية.',
    noteEn: 'Preserves blessings through gratitude while honoring parents and seeking righteous deeds.',
    quranRef: { surah: 27, fromAyah: 19 },
  },
  {
    id: 'dua-q-10-believers-hearts',
    volume: 'quranic',
    titleAr: 'دعاء سلامة الصدر والمغفرة لإخواننا المؤمنين',
    titleEn: 'Prayer for Purity of Heart Toward All Believers',
    textAr:
      '﴿رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَّحِيمٌ﴾',
    textEn:
      'Our Lord, forgive us and our brothers who preceded us in faith and put not in our hearts any resentment toward those who have believed. Our Lord, indeed You are Kind and Merciful.',
    sourceAr: 'سورة الحشر (١٠)',
    sourceEn: 'Surah Al-Hashr (59:10)',
    noteAr: 'دعاء يصفي القلب من الحقد والغلّ ويورث الطمأنينة والمحبة الصادقة في الله.',
    noteEn: 'Purifies the heart of rancor and nurtures serene brotherhood.',
    quranRef: { surah: 59, fromAyah: 10 },
  },
  {
    id: 'dua-q-11-tawakkul',
    volume: 'quranic',
    titleAr: 'دعاء تمام التوكل والإنابة إلى الله',
    titleEn: 'Prayer of Complete Reliance Upon Allah',
    textAr: '﴿رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ﴾',
    textEn:
      'Our Lord, upon You we have relied, and to You we have returned, and to You is the destination.',
    sourceAr: 'سورة الممتحنة (٤)',
    sourceEn: 'Surah Al-Mumtahanah (60:4)',
    noteAr: 'كلمات موجزة عظيمة في تفويض الأمر كله لله عز وجل.',
    noteEn: 'Concise, profound words entrusting every matter wholeheartedly to Allah.',
    quranRef: { surah: 60, fromAyah: 4 },
  },
  {
    id: 'dua-q-12-noor',
    volume: 'quranic',
    titleAr: 'دعاء إتمام النور والمغفرة يوم القيامة',
    titleEn: 'Prayer for Perfecting Light & Forgiveness',
    textAr: '﴿رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ﴾',
    textEn:
      'Our Lord, perfect for us our light and forgive us. Indeed, You are over all things competent.',
    sourceAr: 'سورة التحريم (٨)',
    sourceEn: 'Surah At-Tahrim (66:8)',
    noteAr: 'دعاء أهل الإيمان الصادقين لدوام النور في الدنيا والآخرة.',
    noteEn: 'The believers’ plea for enduring spiritual illumination in this life and the next.',
    quranRef: { surah: 66, fromAyah: 8 },
  },
  {
    id: 'dua-q-13-yusuf-ending',
    volume: 'quranic',
    titleAr: 'دعاء نبي الله يوسف عليه السلام لحسن الخاتمة',
    titleEn: 'Prophet Yusuf’s Prayer for a Righteous Ending',
    textAr:
      '﴿فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ ۖ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ﴾',
    textEn:
      'Creator of the heavens and earth, You are my protector in this world and the Hereafter. Cause me to die a Muslim and join me with the righteous.',
    sourceAr: 'سورة يوسف (١٠١)',
    sourceEn: 'Surah Yusuf (12:101)',
    noteAr: 'قالها يوسف عليه السلام عند تمام النعمة واجتماع الشمل؛ ليعلمنا أن أعظم غاية هي الوفاة على الإسلام.',
    noteEn: 'Spoken at the height of worldly blessing, reminding us the supreme gift is dying upon faith.',
    quranRef: { surah: 12, fromAyah: 101 },
  },

  // =========================================================================
  // ٢. جوامع الدعاء النبوي (٥ أدعية جامعة من الصحيحين والسنن)
  // =========================================================================
  {
    id: 'dua-p-01-all-good',
    volume: 'prophetic_jawami',
    titleAr: 'الدعاء الجامع لكل خير في العاجل والآجل',
    titleEn: 'Asking Allah for All Good Immediately & Eternally',
    textAr:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِ مَا سَأَلَكَ عَبْدُكَ وَنَبِيُّكَ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا عَاذَ بِهِ عَبْدُكَ وَنَبِيُّكَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَسْأَلُكَ أَنْ تَجْعَلَ كُلَّ قَضَاءٍ قَضَيْتَهُ لِي خَيْرًا.',
    textEn:
      'O Allah, I ask You for all good, immediate and future, what I know of it and what I do not know; and I seek refuge in You from all evil... and I ask You to make every decree You ordain for me good.',
    sourceAr: 'سنن ابن ماجه (٣٨٤٦) ومسند أحمد — حديث صحيح',
    sourceEn: 'Sunan Ibn Majah (3846) & Musnad Ahmad — Sahih',
    noteAr: 'علّمه النبي ﷺ لأم المؤمنين السيدة عائشة رضي الله عنها وأوصاها بالجوامع الكوامل.',
    noteEn: 'Taught by the Prophet (peace be upon him) to Aishah (may Allah be pleased with her) as a comprehensive prayer.',
  },
  {
    id: 'dua-p-02-religion-world',
    volume: 'prophetic_jawami',
    titleAr: 'دعاء إصلاح الدين والدنيا والآخرة',
    titleEn: 'Rectifying Faith, Earthly Life & Hereafter',
    textAr:
      'اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ.',
    textEn:
      'O Allah, set right for me my faith which is the safeguard of my affairs, set right for me my world in which is my livelihood, and set right for me my Hereafter to which is my return.',
    sourceAr: 'صحيح مسلم (٢٧٢٠)',
    sourceEn: 'Sahih Muslim (2720)',
    noteAr: 'دعاء عظيم يوازن بين صلاح الدين واستقامة المعيشة وحسن الخاتمة.',
    noteEn: 'Balances spiritual integrity, dignified livelihood, and a peaceful ending.',
  },
  {
    id: 'dua-p-03-huda-tuqa',
    volume: 'prophetic_jawami',
    titleAr: 'دعاء الهدى والتقى والعفاف والغنى',
    titleEn: 'Guidance, Piety, Chastity & Self-Sufficiency',
    textAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.',
    textEn: 'O Allah, indeed I ask You for guidance, piety, chastity, and self-sufficiency.',
    sourceAr: 'صحيح مسلم (٢٧٢١)',
    sourceEn: 'Sahih Muslim (2721)',
    noteAr: 'أربع كلمات نبوية جامعة لخير القلب واللسان والبدن والمال.',
    noteEn: 'Four concise Prophetic pillars uniting inner guidance, purity, and dignified contentment.',
  },
  {
    id: 'dua-p-04-heart-firmness',
    volume: 'prophetic_jawami',
    titleAr: 'دعاء ثبات القلب وتصريفه على طاعة الله',
    titleEn: 'Keeping the Heart Steadfast Upon Faith',
    textAr:
      'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ، اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ.',
    textEn:
      'O Turner of the hearts, make my heart firm upon Your religion. O Director of the hearts, direct our hearts to Your obedience.',
    sourceAr: 'سنن الترمذي (٢١٤٠ — صحيح) وصحيح مسلم (٢٦٥٤)',
    sourceEn: 'Jami at-Tirmidhi (2140) & Sahih Muslim (2654)',
    noteAr: 'كان أكثر دعاء النبي ﷺ طلباً لثبات القلب على الحق والطاعة.',
    noteEn: 'Among the most frequent supplications of the Prophet (peace be upon him).',
  },
  {
    id: 'dua-p-05-dhikr-shukr',
    volume: 'prophetic_jawami',
    titleAr: 'وصية النبي ﷺ لمعاذ: أعني على ذكرك وشكرك وحسن عبادتك',
    titleEn: 'The Prophet’s Counsel to Mu’adh After Every Prayer',
    textAr: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ.',
    textEn: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best manner.',
    sourceAr: 'سنن أبي داود (١٥٢٢) والنسائي — صحيح',
    sourceEn: 'Sunan Abi Dawud (1522) & An-Nasa’i — Sahih',
    noteAr: 'أوصى النبي ﷺ معاذ بن جبل ألا يدع هذا الدعاء دبر كل صلاة مكتوبة.',
    noteEn: 'The Prophet earnestly advised Mu’adh never to leave this supplication at the end of every prayer.',
  },

  // =========================================================================
  // ٣. تفريج الكرب والهم والحزن (٧ أدعية عظيمة — تتصدرها دعوة ابن مسعود وذي النون)
  // =========================================================================
  {
    id: 'dua-d-00-ibn-masud-grief',
    volume: 'distress_relief',
    titleAr: 'الدعاء العظيم لذهاب الهم والحزن («اللهم إني عبدك وابن عبدك...»)',
    titleEn: 'The Great Supplication to Replace Grief With Joy (Ibn Mas’ud)',
    textAr:
      'اللَّهُمَّ إِنِّي عَبْدُكَ، وَابْنُ عَبْدِكَ، وَابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجِلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.',
    textEn:
      'O Allah, I am Your servant, son of Your servant, son of Your maidservant; my forelock is in Your hand, Your command over me is forever executed and Your decree over me is just. I ask You by every name belonging to You... that You make the Quran the springtime of my heart, the light of my chest, the banisher of my sadness, and the reliever of my distress.',
    sourceAr: 'مسند أحمد (٣٧١٢) وصحيح ابن حبان (٩٧٢) — حديث صحيح',
    sourceEn: 'Musnad Ahmad (3712) & Sahih Ibn Hibban (972) — Sahih',
    noteAr:
      'قال النبي ﷺ: «ما أصاب أحداً قط همٌّ ولا حزن فقالها إلا أذهب الله همّه وحزنه وأبدله مكانه فرجاً»، قالوا: يا رسول الله ألا نتعلمها؟ فقال: «بلى، ينبغي لمن سمعها أن يتعلمها».',
    noteEn:
      'The Prophet (peace be upon him) promised that Allah removes the grief of anyone who recites this sincerely and replaces it with relief and joy.',
  },
  {
    id: 'dua-q-03-yunus',
    volume: 'distress_relief',
    titleAr: 'دعوة ذي النون (نبي الله يونس) لتفريج الكرب العظيم',
    titleEn: 'Supplication of Prophet Yunus in Distress',
    textAr: '﴿لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾',
    textEn: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    sourceAr: 'سورة الأنبياء (٨٧) — سنن الترمذي (٣٥٠٥) ومسند أحمد (صحيح)',
    sourceEn: 'Surah Al-Anbiya (21:87) — Authenticated in At-Tirmidhi (3505) & Ahmad',
    noteAr: 'قال ﷺ: «ما دعا بها رجل مسلم في شيء قط إلا استجاب الله له».',
    noteEn: 'The Prophet (peace be upon him) affirmed that Allah responds to any Muslim who calls upon Him with these words.',
    quranRef: { surah: 21, fromAyah: 87 },
  },
  {
    id: 'dua-d-01-karb',
    volume: 'distress_relief',
    titleAr: 'دعاء الكرب الشديد في الصحيحين',
    titleEn: 'Prophetic Supplication in Severe Distress',
    textAr:
      'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.',
    textEn:
      'There is no deity except Allah, the Supreme, the Forbearing; there is no deity except Allah, Lord of the Mighty Throne; there is no deity except Allah, Lord of the heavens, Lord of the earth, and Lord of the Noble Throne.',
    sourceAr: 'صحيح البخاري (٦٣٤٦) وصحيح مسلم (٢٧٣٠)',
    sourceEn: 'Sahih al-Bukhari (6346) & Sahih Muslim (2730)',
    noteAr: 'كان النبي ﷺ يدعو بهذه الكلمات المباركات عند اشتداد الكرب.',
    noteEn: 'Recited by the Prophet (peace be upon him) whenever intense hardship struck.',
  },
  {
    id: 'dua-d-02-hamm-hazan',
    volume: 'distress_relief',
    titleAr: 'دعاء ذهاب الهم والحزن وقضاء الدين (دعاء أبي أمامة)',
    titleEn: 'Relief from Anxiety, Grief & Debt',
    textAr:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ.',
    textEn:
      'O Allah, I seek refuge in You from anxiety and sorrow, from incapacity and laziness, from cowardice and miserliness, and from being overwhelmed by debt and subjugated by people.',
    sourceAr: 'صحيح البخاري (٦٣٦٩) وسنن أبي داود (١٥٥٥)',
    sourceEn: 'Sahih al-Bukhari (6369) & Sunan Abi Dawud (1555)',
    noteAr: 'علّمه النبي ﷺ لأبي أمامة رضي الله عنه ليقوله صباحاً ومساءً، فأذهب الله همّه وقضى دَينه.',
    noteEn: 'Taught by the Prophet (peace be upon him) for morning and evening peace of mind and freedom from debt.',
  },
  {
    id: 'dua-d-03-rahmataka',
    volume: 'distress_relief',
    titleAr: 'دعاء المكروب («اللهم رحمتك أرجو فلا تكلني إلى نفسي»)',
    titleEn: 'The Distressed Believer’s Plea for Mercy',
    textAr:
      'اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ.',
    textEn:
      'O Allah, it is Your mercy that I hope for; leave me not to myself even for the blink of an eye, and set right all my affairs. There is no deity except You.',
    sourceAr: 'سنن أبي داود (٥٠٩٠) ومسند أحمد — حديث حسن صحيح',
    sourceEn: 'Sunan Abi Dawud (5090) & Musnad Ahmad — Hasan Sahih',
    noteAr: 'سمّاه النبي ﷺ «دعوات المكروب»، وهو باب عظيم للسكينة وتيسير الأمور المتعسرة.',
    noteEn: 'Named by the Prophet “the supplications of the distressed” for serenity and ease.',
  },
  {
    id: 'dua-d-04-ya-hayyu',
    volume: 'distress_relief',
    titleAr: 'الاستغاثة باسم الله الحي القيوم عند الشدة',
    titleEn: 'Calling Upon the Ever-Living Sustainer in Hardship',
    textAr:
      'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.',
    textEn:
      'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify all of my affairs and do not leave me to myself even for a blink of an eye.',
    sourceAr: 'سنن الترمذي (٣٥٢٤) والسنن الكبرى للنسائي — حسن صحيح',
    sourceEn: 'Jami at-Tirmidhi (3524) & An-Nasa’i — Hasan Sahih',
    noteAr: 'كان النبي ﷺ إذا كربه أمر قال: «يا حي يا قيوم برحمتك أستغيث»، وأوصى به السيدة فاطمة رضي الله عنها.',
    noteEn: 'The Prophet turned to these words whenever a matter weighed heavily upon him.',
  },
  {
    id: 'dua-d-05-hasbunallah',
    volume: 'distress_relief',
    titleAr: 'كلمة التوكل والنجاة عند الخوف والكرب',
    titleEn: 'Sufficiency in Allah Against Every Fear',
    textAr: '﴿حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ﴾',
    textEn: 'Sufficient for us is Allah, and He is the best Disposer of affairs.',
    sourceAr: 'سورة آل عمران (١٧٣) — صحيح البخاري (٤٥٦٣)',
    sourceEn: 'Surah Aal-E-Imran (3:173) — Sahih al-Bukhari (4563)',
    noteAr: 'قالها إبراهيم عليه السلام حين أُلقي في النار فكانت برداً وسلاماً، وقالها محمد ﷺ وأصحابه فانقلبوا بنعمة من الله وفضل.',
    noteEn: 'Spoken by Prophet Ibrahim and Prophet Muhammad (peace be upon them) in moments of supreme trial.',
    quranRef: { surah: 3, fromAyah: 173 },
  },

  // =========================================================================
  // ٤. أدعية أبنائنا الطلبة والعلم والفهم والحفظ والامتحانات (٧ أدعية مباركة)
  // =========================================================================
  {
    id: 'dua-st-01-zidni-ilma',
    volume: 'students_knowledge',
    titleAr: 'دعاء طلب الزيادة في العلم النافع',
    titleEn: 'Quranic Supplication for Increase in Knowledge',
    textAr: '﴿رَّبِّ زِدْنِي عِلْمًا﴾',
    textEn: 'My Lord, increase me in knowledge.',
    sourceAr: 'سورة طه (١١٤)',
    sourceEn: 'Surah Ta-Ha (20:114)',
    noteAr: 'لم يأمر الله نبيه ﷺ بطلب الزيادة من شيء إلا من العلم؛ مفتاح الفتح في المذاكرة والتعلّم.',
    noteEn: 'The only thing Allah explicitly commanded His Prophet to seek increase in is knowledge.',
    quranRef: { surah: 20, fromAyah: 114 },
  },
  {
    id: 'dua-st-02-musa-clarity',
    volume: 'students_knowledge',
    titleAr: 'دعاء انشراح الصدر وتيسير الأمر وحسن البيان (قبل المذاكرة والامتحان)',
    titleEn: 'Prophet Musa’s Prayer for Clarity, Ease & Eloquence',
    textAr:
      '﴿قَالَ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي﴾',
    textEn:
      'My Lord, expand for me my breast, and ease for me my task, and untie the knot from my tongue that they may understand my speech.',
    sourceAr: 'سورة طه (٢٥–٢٨)',
    sourceEn: 'Surah Ta-Ha (20:25–28)',
    noteAr: 'من أعظم ما يبدأ به الطالب مذاكرته أو يدخل به قاعة الامتحان أو الشفوي ليزول التوتر وينشرح الصدر.',
    noteEn: 'Recited before studying, written exams, or oral presentations to replace anxiety with clarity.',
    quranRef: { surah: 20, fromAyah: 25, toAyah: 28 },
  },
  {
    id: 'dua-st-03-la-sahla',
    volume: 'students_knowledge',
    titleAr: 'دعاء تيسير الصعب واستحضار الإجابة في الامتحان',
    titleEn: 'Prophetic Prayer for Turning Difficulty Into Ease',
    textAr: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا.',
    textEn:
      'O Allah, there is no ease except in that which You have made easy, and You make the difficult easy whenever You will.',
    sourceAr: 'صحيح ابن حبان (٩٧٤) وابن السني — حديث صحيح',
    sourceEn: 'Sahih Ibn Hibban (974) — Sahih',
    noteAr: 'دعاء نبوي صحيح يقال عند استصعاب سؤال أو درس؛ فكم من مسألة عسيرة فتحها الله بهذا الدعاء.',
    noteEn: 'Authentic Prophetic prayer whenever a lesson or exam question feels difficult.',
  },
  {
    id: 'dua-st-04-beneficial-ilm',
    volume: 'students_knowledge',
    titleAr: 'دعاء طلب النفع بالعلم والزيادة فيه',
    titleEn: 'Prayer to Benefit From What One Learns',
    textAr: 'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.',
    textEn:
      'O Allah, benefit me with what You have taught me, teach me what will benefit me, and increase me in knowledge.',
    sourceAr: 'سنن الترمذي (٣٥٩٩) وابن ماجه (٢٥١) — حديث صحيح',
    sourceEn: 'Jami at-Tirmidhi (3599) & Ibn Majah (251) — Sahih',
    noteAr: 'يجمع بين بركة العلم السابق وتيسير فهم العلم الجديد والزيادة المستمرة في التركيز والتحصيل.',
    noteEn: 'Unites retention of past studies with clarity in new learning.',
  },
  {
    id: 'dua-st-05-fahm-hifz',
    volume: 'students_knowledge',
    titleAr: 'دعاء أبنائنا الطلبة للتركيز والفهم وسرعة الحفظ',
    titleEn: 'Student Prayer for Focus, Understanding & Memory',
    textAr:
      'اللَّهُمَّ يَا مُعَلِّمَ إِبْرَاهِيمَ عَلِّمْنِي، وَيَا مُفَهِّمَ سُلَيْمَانَ فَهِّمْنِي، اللَّهُمَّ افْتَحْ عَلَيَّ فُتُوحَ الْعَارِفِينَ بِحِكْمَتِكَ، وَانْشُرْ عَلَيَّ رَحْمَتَكَ، وَذَكِّرْنِي مَا نَسِيتُ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، وَاجْعَلْ لِسَانِي عَامِرًا بِذِكْرِكَ وَقَلْبِي بِخَشْيَتِكَ، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    textEn:
      'O Allah, Teacher of Ibrahim, teach me; O Granter of understanding to Sulaiman, grant me deep understanding; open for me doors of wisdom, remind me of what I have forgotten, and bless my efforts with excellence.',
    sourceAr: 'مأثور عن العلماء والسلف (كشيخ الإسلام وغيره) — دعاء مباح ومستحب للمذاكرة والامتحان',
    sourceEn: 'Classical scholarly supplication widely used by students of knowledge',
    noteAr:
      'تُفتتح به المذاكرة مع الأخذ بالأسباب والاجتهاد؛ ومعناه مستلهم من قوله تعالى: ﴿فَفَهَّمْنَاهَا سُلَيْمَانَ﴾. ويدعو به الطالب لنفسه أو الوالدان لأبنائهما.',
    noteEn:
      'Inspired by Quran (21:79) and classical scholarly devotion; ideal alongside diligent study and parents’ prayers.',
  },
  {
    id: 'dua-st-06-istawda-memory',
    volume: 'students_knowledge',
    titleAr: 'دعاء استيداع المحفوظات بعد المذاكرة وعند النسيان',
    titleEn: 'Entrusting Studied Knowledge to Allah’s Safekeeping',
    textAr:
      'اللَّهُمَّ إِنِّي أَسْتَوْدِعُكَ مَا قَرَأْتُ وَمَا حَفِظْتُ وَمَا تَعَلَّمْتُ، فَرُدَّهُ إِلَيَّ عِنْدَ حَاجَتِي إِلَيْهِ إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ.',
    textEn:
      'O Allah, I entrust to You what I have read, memorized, and learned; return it to my memory whenever I need it, for You are Able to do all things.',
    sourceAr: 'دعاء مأثور مستحسن المعنى لطلبة العلم (على أصل حديث الاستيداع في السنن)',
    sourceEn: 'Well-loved permissible student supplication grounded in the Prophetic principle of entrusting to Allah',
    noteAr:
      'ينفع الطالب بعد إنهاء المذاكرة ليشعر بالسكينة والطمأنينة قبل الامتحان، ويقول عند نسيان معلومة: ﴿وَاذْكُر رَّبَّكَ إِذَا نَسِيتَ﴾.',
    noteEn:
      'Brings calm confidence after revision; paired with Quran (18:24) "Remember your Lord when you forget."',
  },
  {
    id: 'dua-st-07-refuge-useless-ilm',
    volume: 'students_knowledge',
    titleAr: 'الاستعاذة من العلم غير النافع وشرود القلب',
    titleEn: 'Seeking Refuge From Unbeneficial Knowledge & Distraction',
    textAr:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا.',
    textEn:
      'O Allah, I seek refuge in You from knowledge that does not benefit, from a heart that does not humble itself, from a soul that is never satisfied, and from a supplication that is not answered.',
    sourceAr: 'صحيح مسلم (٢٧٢٢)',
    sourceEn: 'Sahih Muslim (2722)',
    noteAr: 'يبارك للطالب في وقته ويوجه علمه لما ينفعه في دينه ومستقبله وخدمة الناس.',
    noteEn: 'Aligns every hour of study with true purpose, humility, and lasting benefit.',
  },

  // =========================================================================
  // ٥. دعاء ختم القرآن ودعاء سورة يس والاستخارة والقنوت (٥ أدعية عظيمة)
  // =========================================================================
  {
    id: 'dua-ky-01-khatm-quran',
    volume: 'khatm_yasin',
    titleAr: 'دعاء ختم القرآن الكريم كاملاً (دعاء المصحف الشريف)',
    titleEn: 'Complete Supplication Upon Completing the Noble Quran (Khatm)',
    textAr:
      'اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ، وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً. اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نُسِّيتُ، وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ، وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ. اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ. اللَّهُمَّ اجْعَلْ خَيْرَ عُمْرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَوَاتِيمَهُ، وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ فِيهِ. اللَّهُمَّ إِنِّي أَسْأَلُكَ عِيشَةً هَنِيَّةً، وَمِيتَةً سَوِيَّةً، وَمَرَدًّا غَيْرَ مُخْزٍ وَلَا فَاضِحٍ. اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَسْأَلَةِ، وَخَيْرَ الدُّعَاءِ، وَخَيْرَ النَّجَاحِ، وَخَيْرَ الْعِلْمِ، وَخَيْرَ الْعَمَلِ، وَخَيْرَ الثَّوَابِ، وَخَيْرَ الْحَيَاةِ، وَخَيْرَ الْمَمَاتِ، وَثَبِّتْنِي وَثَقِّلْ مَوَازِينِي، وَحَقِّقْ إِيمَانِي، وَارْفَعْ دَرَجَتِي، وَتَقَبَّلْ صَلَاتِي، وَاغْفِرْ خَطِيئَاتِي، وَأَسْأَلُكَ الْعُلَا مِنَ الْجَنَّةِ. اللَّهُمَّ أَحْسِنْ عَاقِبَتَنَا فِي الْأُمُورِ كُلِّهَا، وَأَجِرْنَا مِنْ خِزْيِ الدُّنْيَا وَعَذَابِ الْآخِرَةِ. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ، وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ الْأَخْيَارِ وَسَلَّمَ تَسْلِيمًا كَثِيرًا.',
    textEn:
      'O Allah, have mercy upon me through the Quran, and make it for me a guide, a light, a guidance, and a mercy. O Allah, remind me of what I have forgotten from it, teach me what I am ignorant of from it, grant me its recitation throughout the night and day, and make it a proof for me, O Lord of all worlds...',
    sourceAr:
      'دعاء ختم القرآن الكريم المعتمد في أواخر المصاحف الشريفة (يُستحب الدعاء عند الختم كما ثبت عن أنس بن مالك رضي الله عنه في سنن الدارمي)',
    sourceEn:
      'Classic Khatm al-Quran Supplication printed in Mushafs (supplicating upon completion is authentically established from Anas ibn Malik)',
    noteAr:
      'من أعظم مواطن إجابة الدعاء لحظة ختم القرآن الكريم؛ ثبت عن أنس بن مالك رضي الله عنه أنه كان إذا ختم القرآن جمع أهله ودعا. وهذا الدعاء الجليل يجمع جُمَلاً نبوية صحيحة (كحديث صحيح مسلم ٢٧٢٠) مع أدعية مأثورة عذبة يتوارثها المسلمون في ختام المصاحف.',
    noteEn:
      'Completing the Quran is a blessed moment for supplication; Anas ibn Malik gathered his family to pray upon every Khatmah.',
  },
  {
    id: 'dua-ky-02-surah-yasin',
    volume: 'khatm_yasin',
    titleAr: 'دعاء قراءة سورة يس (لتيسير الأمور وقضاء الحوائج)',
    titleEn: 'Supplication After Reciting Surah Yasin for Ease & Relief',
    textAr:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَسْمَائِكَ الْحُسْنَى وَصِفَاتِكَ الْعُلَى، وَبِبرَكَةِ كِتَابِكَ الْعَزِيزِ وَسُورَةِ يَس، يَا مَنْ أَمْرُهُ بَيْنَ الْكَافِ وَالنُّونِ، إِذَا أَرَادَ شَيْئًا أَنْ يَقُولَ لَهُ كُنْ فَيَكُونُ، يَا مُفَرِّجَ الْكُرُوبِ وَيَا قَاضِيَ الْحَاجَاتِ، فَرِّجْ هَمِّي، وَنَفِّسْ كَرْبِي، وَاقْضِ حَاجَتِي، وَيَسِّرْ لِي أَمْرِي، وَاشْفِ مَرِيضِي، وَارْحَمْ مَيِّتِي، وَوَسِّعْ لِي فِي رِزْقِي، وَبَارِكْ لِي فِي أَهْلِي وَمَالِي وَعُمْرِي، وَاحْفَظْنِي بِحِفْظِكَ مِنْ كُلِّ سُوءٍ، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِهِ وَصَحْبِهِ وَسَلَّمَ.',
    textEn:
      'O Allah, I ask You by Your Most Beautiful Names and Exalted Attributes, O You Whose command when He wills a thing is solely to say "Be" and it is: relieve my distress, fulfill my need, ease my affair, heal our sick, have mercy on our departed, bless my provision and family, and guard us from every harm.',
    sourceAr:
      'دعاء مأثور مستحسن المعنى يُدعى به بعد تلاوة سورة يس (إيضاح دار الإفتاء والأزهر: الدعاء عقب تلاوة القرآن وسورة يس مباح ومشروع، مع العلم أنه ليس نصاً نبوياً مخصوصاً)',
    sourceEn:
      'Permissible heartfelt supplication recited after Surah Yasin (Dar al-Ifta / Al-Azhar note: supplicating after Quran recitation is encouraged, while noting no single fixed Prophetic wording is prescribed)',
    noteAr:
      'التوسل إلى الله بأسمائه الحسنى وصالح الأعمال (ومنها تلاوة كتابه وسورة يس) مشروعٌ باتفاق العلماء، وقد صِيغت هذه الكلمات بمعانٍ توحيدية صافية خالصة لله وحده.',
    noteEn:
      'Calling upon Allah by His Names and righteous deeds such as reciting Quran is unanimously sound and pure in tawhid.',
  },
  {
    id: 'dua-ky-03-istikharah',
    volume: 'khatm_yasin',
    titleAr: 'دعاء صلاة الاستخارة كاملاً (عند التردد والقرارات المصيرية)',
    titleEn: 'Complete Prophetic Supplication of Istikharah',
    textAr:
      'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ (ويسمّي حاجته) خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِي الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ.',
    textEn:
      'O Allah, I seek Your counsel by Your knowledge and seek strength by Your power, and I ask You from Your immense favor... If You know this matter is good for me in my religion, livelihood, and outcome, ordain it for me, make it easy, and bless it; and if it is harmful, turn it away from me and ordain good for me wherever it may be, then make me content with it.',
    sourceAr: 'صحيح البخاري (١١٦٢)',
    sourceEn: 'Sahih al-Bukhari (1162)',
    noteAr: 'كان النبي ﷺ يعلّم أصحابه الاستخارة في الأمور كلها كما يعلّمهم السورة من القرآن؛ في الزواج والعمل والسفر وكل قرار.',
    noteEn: 'The Prophet taught Istikharah for every important decision just as carefully as a Surah from the Quran.',
  },
  {
    id: 'dua-ky-04-qunut',
    volume: 'khatm_yasin',
    titleAr: 'دعاء القنوت الجامع في صلاة الوتر',
    titleEn: 'Prophetic Qunut Supplication in Witr Prayer',
    textAr:
      'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ.',
    textEn:
      'O Allah, guide me among those You have guided, grant me wellbeing among those You have granted wellbeing, take me into Your care among those You have cared for, bless me in what You have given, and protect me from the evil You have decreed...',
    sourceAr: 'سنن أبي داود (١٤٢٥) والترمذي (٤٦٤) والنسائي — حديث صحيح',
    sourceEn: 'Sunan Abi Dawud (1425), At-Tirmidhi (464) & An-Nasa’i — Sahih',
    noteAr: 'علّمه النبي ﷺ لسبطه الحسن بن علي رضي الله عنهما ليقوله في قنوت الوتر.',
    noteEn: 'Taught directly by the Prophet (peace be upon him) to his grandson Al-Hasan ibn Ali.',
  },
  {
    id: 'dua-ky-05-laylatul-qadr',
    volume: 'khatm_yasin',
    titleAr: 'دعاء ليلة القدر المباركة والعشر الأواخر',
    titleEn: 'Supplication of Laylatul-Qadr (Night of Decree)',
    textAr: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي.',
    textEn: 'O Allah, indeed You are Pardoning and love to pardon, so pardon me.',
    sourceAr: 'سنن الترمذي (٣٥١٣) وابن ماجه (٣٨٥٠) — حديث صحيح',
    sourceEn: 'Jami at-Tirmidhi (3513) & Ibn Majah (3850) — Sahih',
    noteAr: 'أوصى به النبي ﷺ أم المؤمنين عائشة رضي الله عنها حين سألته ماذا تقول إن وافقت ليلة القدر.',
    noteEn: 'Taught to Lady Aishah specifically for Laylatul-Qadr and cherished every night of the year.',
  },

  // =========================================================================
  // ٦. الرزق والبركة وقضاء الدين (٥ أدعية موثّقة)
  // =========================================================================
  {
    id: 'dua-q-04-musa-rizq',
    volume: 'rizq_barakah',
    titleAr: 'دعاء نبي الله موسى عليه السلام لجلب الخير والرزق والزواج',
    titleEn: 'Supplication of Prophet Musa for Provision',
    textAr: '﴿رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ﴾',
    textEn: 'My Lord, indeed I am, for whatever good You would send down to me, in need.',
    sourceAr: 'سورة القصص (٢٤)',
    sourceEn: 'Surah Al-Qasas (28:24)',
    noteAr: 'دعاء صادق بالافتقار إلى الله، ففتح الله به لموسى عليه السلام أبواب الرزق والمأوى والأسرة الصالحة.',
    noteEn: 'A humble expression of need before Allah that opened provision, shelter, and family for Prophet Musa.',
    quranRef: { surah: 28, fromAyah: 24 },
  },
  {
    id: 'dua-r-01-halal-debt',
    volume: 'rizq_barakah',
    titleAr: 'دعاء الغنى بالحلال وقضاء الدين (ولو كان مثل جبل صبير)',
    titleEn: 'Sufficiency Through Lawful Provision & Debt Relief',
    textAr: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.',
    textEn:
      'O Allah, suffice me with what You have made lawful against what You have forbidden, and enrich me by Your grace so that I need none besides You.',
    sourceAr: 'سنن الترمذي (٣٥٦٣) — حديث حسن صحيح',
    sourceEn: 'Jami at-Tirmidhi (3563) — Hasan Sahih',
    noteAr: 'علّمه النبي ﷺ لعلي بن أبي طالب رضي الله عنه وقال: لو كان عليك مثل جبل صبير دَيناً أدّاه الله عنك.',
    noteEn: 'Recommended for lawful abundance and settling even overwhelming obligations.',
  },
  {
    id: 'dua-r-02-beneficial-knowledge',
    volume: 'rizq_barakah',
    titleAr: 'دعاء الفجر للعلم النافع والرزق الطيب والعمل المتقبل',
    titleEn: 'Dawn Prayer for Knowledge & Pure Provision',
    textAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.',
    textEn: 'O Allah, I ask You for beneficial knowledge, goodly pure provision, and accepted deeds.',
    sourceAr: 'سنن ابن ماجه (٩٢٥) ومسند أحمد — صحيح',
    sourceEn: 'Sunan Ibn Majah (925) & Musnad Ahmad — Sahih',
    noteAr: 'كان النبي ﷺ يقوله كل يوم بعد السلام من صلاة الفجر.',
    noteEn: 'Recited daily by the Prophet (peace be upon him) right after the Dawn (Fajr) prayer.',
  },
  {
    id: 'dua-r-03-malik-al-mulk',
    volume: 'rizq_barakah',
    titleAr: 'دعاء سعة الرزق وقضاء الدين بآية «مالك الملك»',
    titleEn: 'Supplication of the Sovereign of All Dominion for Relief',
    textAr:
      '﴿قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَن تَشَاءُ وَتَنزِعُ الْمُلْكَ مِمَّن تَشَاءُ وَتُعِزُّ مَن تَشَاءُ وَتُذِلُّ مَن تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۝ تُولِجُ اللَّيْلَ فِي النَّهَارِ وَتُولِجُ النَّهَارَ فِي اللَّيْلِ ۖ وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ ۖ وَتَرْزُقُ مَن تَشَاءُ بِغَيْرِ حِسَابٍ﴾',
    textEn:
      'Say: O Allah, Owner of Sovereignty, You give sovereignty to whom You will... In Your hand is all good. Indeed, You are over all things competent... and You give provision to whom You will without account.',
    sourceAr: 'سورة آل عمران (٢٦–٢٧) — ورد في المعجم الصغير للطبراني لمعاذ بن جبل (حسن لغيره)',
    sourceEn: 'Surah Aal-E-Imran (3:26–27) — Related in Al-Tabarani for Mu’adh ibn Jabal',
    noteAr: 'تُقرأ الآيتان ثم يُدعى بعدهما: «رحمن الدنيا والآخرة ورحيمهما، تعطيهما من تشاء وتمنع منهما من تشاء، ارحمني رحمة تغنيني بها عن رحمة من سواك».',
    noteEn: 'Followed by asking the Most Merciful of both worlds for mercy that frees one from needing anyone else.',
    quranRef: { surah: 3, fromAyah: 26, toAyah: 27 },
  },
  {
    id: 'dua-r-04-barakah-home',
    volume: 'rizq_barakah',
    titleAr: 'دعاء البركة في الدار والرزق والمغفرة',
    titleEn: 'Blessing in Home, Provision & Forgiveness',
    textAr: 'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي، وَوَسِّعْ لِي فِي دَارِي، وَبَارِكْ لِي فِي رِزْقِي.',
    textEn: 'O Allah, forgive my sin, expand my home for me, and bless me in my provision.',
    sourceAr: 'سنن الترمذي (٣٥٠٠) والنسائي في عمل اليوم والليلة — حديث حسن',
    sourceEn: 'Jami at-Tirmidhi (3500) & An-Nasa’i — Hasan',
    noteAr: 'كان النبي ﷺ يدعو بهذا الدعاء الجامع للبركة وسعة الصدر والمنزل والرزق.',
    noteEn: 'Unites forgiveness, spacious peace at home, and blessed sustenance.',
  },

  // =========================================================================
  // ٧. الشفاء والعافية والتحصين (٥ أدعية نبوية وقرآنية صحيحة)
  // =========================================================================
  {
    id: 'dua-h-01-shifa',
    volume: 'healing_wellbeing',
    titleAr: 'دعاء الشفاء التام للمريض',
    titleEn: 'Prophetic Prayer for Complete Healing',
    textAr:
      'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.',
    textEn:
      'O Allah, Lord of humanity, remove the affliction and heal, for You are the Healer; there is no healing except Your healing — a healing that leaves behind no illness.',
    sourceAr: 'صحيح البخاري (٥٦٧٥) وصحيح مسلم (٢١٩١)',
    sourceEn: 'Sahih al-Bukhari (5675) & Sahih Muslim (2191)',
    noteAr: 'أصح ما يُرقى به المريض ويُدعى به لنفسه أو لأهله.',
    noteEn: 'The most authentic Prophetic supplication when visiting or caring for someone who is ill.',
  },
  {
    id: 'dua-h-02-afiyah',
    volume: 'healing_wellbeing',
    titleAr: 'دعاء العفو والعافية والحفظ من كل الجهات',
    titleEn: 'Asking for Wellbeing & Protection From Every Direction',
    textAr:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، وَاحْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.',
    textEn:
      'O Allah, I ask You for pardon and wellbeing in this life and the next, in my faith, my livelihood, my family, and my wealth; conceal my faults, calm my fears, and guard me from every direction.',
    sourceAr: 'سنن أبي داود (٥٠٧٤) وابن ماجه — صحيح',
    sourceEn: 'Sunan Abi Dawud (5074) & Ibn Majah — Sahih',
    noteAr: 'لم يكن النبي ﷺ يدع هذه الكلمات حين يمسي وحين يصبح.',
    noteEn: 'Never omitted by the Prophet (peace be upon him) each morning and evening.',
  },
  {
    id: 'dua-h-03-ayyub',
    volume: 'healing_wellbeing',
    titleAr: 'دعاء نبي الله أيوب عليه السلام عند المرض والضر',
    titleEn: 'Prophet Ayyub’s Supplication During Illness',
    textAr: '﴿أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ﴾',
    textEn: 'Indeed, adversity has touched me, and You are the Most Merciful of the merciful.',
    sourceAr: 'سورة الأنبياء (٨٣)',
    sourceEn: 'Surah Al-Anbiya (21:83)',
    noteAr: 'تأدّب أيوب عليه السلام في شكواه لربه، فكشف الله ما به من ضرّ وآتاه أهله ومثلهم معهم.',
    noteEn: 'Spoken with sublime reverence, answered with complete healing and restored blessings.',
    quranRef: { surah: 21, fromAyah: 83 },
  },
  {
    id: 'dua-h-04-pain-hand',
    volume: 'healing_wellbeing',
    titleAr: 'رقية موضع الألم من الجسد (بوضع اليد عليه)',
    titleEn: 'Prophetic Ruqyah for Physical Pain',
    textAr:
      'بِسْمِ اللَّهِ (ثَلَاثًا)، أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سَبْعَ مَرَّاتٍ).',
    textEn:
      'In the name of Allah (three times); I seek refuge in Allah and His power from the evil of what I feel and fear (seven times).',
    sourceAr: 'صحيح مسلم (٢٢٠٢)',
    sourceEn: 'Sahih Muslim (2202)',
    noteAr: 'علّمه النبي ﷺ لعثمان بن أبي العاص حين اشتكى وجعاً في جسده فبرئ بإذن الله.',
    noteEn: 'Taught directly by the Prophet for placing one’s hand over any area of bodily pain.',
  },
  {
    id: 'dua-h-05-body-afiyah',
    volume: 'healing_wellbeing',
    titleAr: 'دعاء العافية في البدن والسمع والبصر',
    titleEn: 'Health & Wellbeing in Body, Hearing & Sight',
    textAr:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ.',
    textEn:
      'O Allah, grant me wellbeing in my body; O Allah, grant me wellbeing in my hearing; O Allah, grant me wellbeing in my sight. There is no deity except You.',
    sourceAr: 'سنن أبي داود (٥٠٩٠) ومسند أحمد — حديث حسن',
    sourceEn: 'Sunan Abi Dawud (5090) & Musnad Ahmad — Hasan',
    noteAr: 'يُقال ثلاثاً صباحاً ومساءً شكرًا لله وحفظاً لنعم الصحة والحواس.',
    noteEn: 'Recited three times morning and evening to safeguard health and senses.',
  },

  // =========================================================================
  // ٨. الوالدين والأهل والذرية والمتوفى (٥ أدعية مباركة)
  // =========================================================================
  {
    id: 'dua-q-05-parents',
    volume: 'family_parents',
    titleAr: 'الدعاء القرآني للوالدين بالرحمة',
    titleEn: 'Quranic Prayer for Parents',
    textAr: '﴿رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾',
    textEn: 'My Lord, have mercy upon them as they brought me up when I was small.',
    sourceAr: 'سورة الإسراء (٢٤)',
    sourceEn: 'Surah Al-Isra (17:24)',
    noteAr: 'أعظم برّ بالوالدين في حياتهما وبعد وفاتهما، وصدقة جارية دائمة من الولد الصالح.',
    noteEn: 'The noblest devotion to one’s parents in life and after their passing.',
    quranRef: { surah: 17, fromAyah: 24 },
  },
  {
    id: 'dua-q-06-family-joy',
    volume: 'family_parents',
    titleAr: 'دعاء صلاح الزوجين والذرية وقرة العين',
    titleEn: 'Supplication for Righteous Spouse & Offspring',
    textAr:
      '﴿رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا﴾',
    textEn:
      'Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.',
    sourceAr: 'سورة الفرقان (٧٤)',
    sourceEn: 'Surah Al-Furqan (25:74)',
    noteAr: 'من صفات عباد الرحمن المداومة على الدعاء بصلاح البيوت والأبناء.',
    noteEn: 'A hallmark prayer of the Servants of the Most Merciful for tranquil, righteous homes.',
    quranRef: { surah: 25, fromAyah: 74 },
  },
  {
    id: 'dua-q-07-zakariyya-offspring',
    volume: 'family_parents',
    titleAr: 'دعاء نبي الله زكريا عليه السلام للذرية الطيبة',
    titleEn: 'Prophet Zakariyya’s Prayer for Good Offspring',
    textAr: '﴿رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ﴾',
    textEn: 'My Lord, grant me from Yourself a good offspring. Indeed, You are the Hearer of supplication.',
    sourceAr: 'سورة آل عمران (٣٨)',
    sourceEn: 'Surah Aal-E-Imran (3:38)',
    noteAr: 'دعاء مبارك لكل من يرجو الذرية الصالحة أو يسأل الله صلاح أولاده.',
    noteEn: 'A treasured supplication for those seeking righteous children or praying for their offspring.',
    quranRef: { surah: 3, fromAyah: 38 },
  },
  {
    id: 'dua-f-02-children-protection',
    volume: 'family_parents',
    titleAr: 'تحصين الأبناء والأحفاد كما كان النبي ﷺ يعوّذ الحسن والحسين',
    titleEn: 'Prophetic Protection Prayer for Children',
    textAr:
      'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ.',
    textEn:
      'I seek protection for you in the perfect words of Allah from every devil and every harmful creature and from every envious eye.',
    sourceAr: 'صحيح البخاري (٣٣٧١)',
    sourceEn: 'Sahih al-Bukhari (3371)',
    noteAr: 'كان النبي ﷺ يعوّذ به الحسن والحسين ويقول: «إن أباكما إبراهيم كان يعوّذ بها إسماعيل وإسحاق».',
    noteEn: 'Recited by the Prophet over Al-Hasan and Al-Husayn, just as Ibrahim did for Ismail and Ishaq.',
  },
  {
    id: 'dua-f-01-deceased-parent',
    volume: 'family_parents',
    titleAr: 'الدعاء الصحيح للمتوفى (الوالدين والأحبة الراحلين)',
    titleEn: 'Authentic Prophetic Prayer for the Deceased',
    textAr:
      'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ، وَأَدْخِلْهُ الْجَنَّةَ، وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ.',
    textEn:
      'O Allah, forgive him and have mercy upon him, grant him peace and pardon him, honor his resting place, expand his grave, cleanse him of sins as a white garment is cleansed, and admit him into Paradise.',
    sourceAr: 'صحيح مسلم (٩٦٣)',
    sourceEn: 'Sahih Muslim (963)',
    noteAr: 'من أحب الهدايا التي تصل إلى الوالدين والأحبة الراحلين وتنور قبورهم بإذن الله.',
    noteEn: 'One of the noblest gifts a believer can continually send to departed parents and loved ones.',
  },

  // =========================================================================
  // ٩. الاستغفار والتوبة وحسن الخاتمة (٤ أدعية صحيحة)
  // =========================================================================
  {
    id: 'dua-fg-01-sayyid-istighfar',
    volume: 'forgiveness_repentance',
    titleAr: 'سيد الاستغفار (من قاله موقناً به فمات من يومه دخل الجنة)',
    titleEn: 'The Master Supplication of Seeking Forgiveness',
    textAr:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    textEn:
      'O Allah, You are my Lord; there is no deity except You. You created me and I am Your servant... I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.',
    sourceAr: 'صحيح البخاري (٦٣٠٦)',
    sourceEn: 'Sahih al-Bukhari (6306)',
    noteAr: 'أفضل صيغ الاستغفار على الإطلاق، يُستحب الحرص عليه صباحاً ومساءً بيقين وحضور قلب.',
    noteEn: 'The highest form of seeking forgiveness, cherished each morning and evening.',
  },
  {
    id: 'dua-fg-02-abu-bakr',
    volume: 'forgiveness_repentance',
    titleAr: 'دعاء أبي بكر الصديق للمغفرة في الصلاة',
    titleEn: 'Supplication Taught to Abu Bakr as-Siddiq',
    textAr:
      'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ.',
    textEn:
      'O Allah, indeed I have greatly wronged myself, and none forgives sins except You; so grant me forgiveness from Yourself and have mercy upon me, for You are the Most Forgiving, Most Merciful.',
    sourceAr: 'صحيح البخاري (٨٣٤) وصحيح مسلم (٢٧٠٥)',
    sourceEn: 'Sahih al-Bukhari (834) & Sahih Muslim (2705)',
    noteAr: 'علّمه النبي ﷺ لأبي بكر الصديق رضي الله عنه ليدعو به في صلاته قبل السلام وفي كل وقت.',
    noteEn: 'Taught directly to Abu Bakr to recite in prayer and at any hour.',
  },
  {
    id: 'dua-fg-03-all-sins',
    volume: 'forgiveness_repentance',
    titleAr: 'دعاء المغفرة الشاملة في السجود',
    titleEn: 'Comprehensive Forgiveness in Prostration',
    textAr: 'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ.',
    textEn:
      'O Allah, forgive all my sins — small and great, first and last, open and secret.',
    sourceAr: 'صحيح مسلم (٤٨٣)',
    sourceEn: 'Sahih Muslim (483)',
    noteAr: 'كان النبي ﷺ يقوله في سجوده، وأقرب ما يكون العبد من ربه وهو ساجد.',
    noteEn: 'Recited by the Prophet during Sujud, the moment of greatest closeness to Allah.',
  },
  {
    id: 'dua-fg-04-good-ending',
    volume: 'forgiveness_repentance',
    titleAr: 'دعاء حسن العاقبة والأمان من الخزي',
    titleEn: 'Prayer for a Good Outcome in Every Affair',
    textAr: 'اللَّهُمَّ أَحْسِنْ عَاقِبَتَنَا فِي الْأُمُورِ كُلِّهَا، وَأَجِرْنَا مِنْ خِزْيِ الدُّنْيَا وَعَذَابِ الْآخِرَةِ.',
    textEn:
      'O Allah, grant us a good outcome in all of our affairs, and protect us from disgrace in this world and punishment in the Hereafter.',
    sourceAr: 'مسند أحمد (١٧٦٢٨) وصحيح ابن حبان (٩٤٩) — حسن صحيح',
    sourceEn: 'Musnad Ahmad (17628) & Sahih Ibn Hibban (949)',
    noteAr: 'من جوامع الدعاء لحسن الختام وصلاح عاقبة كل خطوة في الدنيا والآخرة.',
    noteEn: 'A comprehensive plea for noble outcomes in every step of life and the Hereafter.',
  },

  // =========================================================================
  // ١٠. الصلاة الصحيحة على النبي ﷺ (صيغتان صحيحتان من الصحيحين)
  // =========================================================================
  {
    id: 'dua-s-01-ibrahimiyyah',
    volume: 'salawat',
    titleAr: 'الصلاة الإبراهيمية الصحيحة (أفضل صيغ الصلاة على النبي ﷺ)',
    titleEn: 'The Abrahamic Salawat (Most Authentic Form)',
    textAr:
      'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.',
    textEn:
      'O Allah, send blessings upon Muhammad and upon the family of Muhammad, as You sent blessings upon Ibrahim and upon the family of Ibrahim; indeed, You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim.',
    sourceAr: 'صحيح البخاري (٣٣٧٠) وصحيح مسلم (٤٠٦)',
    sourceEn: 'Sahih al-Bukhari (3370) & Sahih Muslim (406)',
    noteAr: 'أفضل صيغة علّمها النبي ﷺ لأصحابه، ومن صلى عليه بها مرة صلى الله عليه بها عشراً، وهي مفتاح إجابة الدعاء وتفريج الهموم.',
    noteEn: 'Taught directly by the Prophet (peace be upon him); invoking blessings upon him opens answered prayers and eases every worry.',
  },
  {
    id: 'dua-s-02-short-salawat',
    volume: 'salawat',
    titleAr: 'صيغة الصلاة على النبي ﷺ وأزواجه وذريته',
    titleEn: 'Salawat Upon the Prophet, His Wives & Descendants',
    textAr:
      'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَأَزْوَاجِهِ وَذُرِّيَّتِهِ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَأَزْوَاجِهِ وَذُرِّيَّتِهِ كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.',
    textEn:
      'O Allah, send blessings upon Muhammad, his wives, and his descendants as You sent blessings upon the family of Ibrahim, and bless Muhammad, his wives, and his descendants as You blessed the family of Ibrahim.',
    sourceAr: 'صحيح البخاري (٣٣٦٩) وصحيح مسلم (٤٠٧)',
    sourceEn: 'Sahih al-Bukhari (3369) & Sahih Muslim (407)',
    noteAr: 'صيغة نبوية صحيحة في الصحيحين يُستحب الإكثار منها ليلة الجمعة ويومها وفي مفتتح الدعاء وخاتمته.',
    noteEn: 'Authentic narration in both Sahihs, especially cherished on Friday and when opening or closing any supplication.',
  },
];
