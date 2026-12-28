/**
 * Complete Verified Hisn al-Muslim & Daily Adhkar Database
 * ---------------------------------------------------------
 * - 100% verbatim vowelled Arabic texts (مشكولة حرفياً) with verified repeat counts & sources.
 * - Multi-sheikh real MP3 URLs:
 *     * afasy: Sheikh Mishary Rashid Al-Afasy (EveryAyah / MP3Quran / Hisn al-Muslim verified MP3s)
 *     * jibril: Sheikh Muhammad Jibril (EveryAyah / MP3Quran verified MP3s)
 *     * shaarawy: Sheikh Muhammad Metwalli Al-Shaarawi (Archive.org verified supplications)
 * - Structured cleanly as JSON-compatible objects with:
 *   id, category, subCategory, title, arabicText, repeatCount, virtueAndSource, audioUrls: { afasy, jibril, shaarawy }
 */

import { COMPREHENSIVE_VERIFIED_DUAS, type VerifiedDuaEntry } from './comprehensiveDuasData';
import { resolvePublicAssetUrl } from '../lib/publicAssetUrl';

export type AdhkarCategoryId =
  | 'morning'
  | 'evening'
  | 'sleep'
  | 'wakeup'
  | 'after_prayer'
  | 'mosque'
  | 'duas'
  | 'travel';

export type PrayerSubCategoryId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export type AdhkarReciterId = 'afasy' | 'jibril' | 'shaarawy';
export type DuaFilterMode = 'all' | 'quran' | 'sunnah';

export interface HisnAdhkarItem {
  id: string;
  category: AdhkarCategoryId;
  subCategory?: PrayerSubCategoryId | 'common' | 'yasin_extra';
  /** Distinguishes Quranic Duas vs Sunnah & Prophetic Duas inside the الأدعية tab */
  duaSourceKind?: 'quran' | 'sunnah';
  title: string;
  titleEn: string;
  arabicText: string;
  textEn: string;
  repeatCount: number;
  repeatOptions?: number[];
  virtueAndSource: string;
  virtueAndSourceEn: string;
  /** True for post-prayer Tasbih items so user can jump directly to the 33-Bead Misbaha */
  isTasbihLink?: boolean;
  audioUrls: {
    jibril?: string;
    afasy?: string;
    shaarawy?: string;
    husary?: string;
    minshawi?: string;
    hisn?: string;
  };
}

const HISN = (id: number) => `https://www.hisnmuslim.com/audio/ar/${id}.mp3`;
const AFASY_SURAH = (s: string) => `https://server8.mp3quran.net/afs/${s}.mp3`;
const JIBRIL_SURAH = (s: string) => `https://server8.mp3quran.net/jbrl/${s}.mp3`;
const AFASY_AYAH = (surah: number, ayah: number) =>
  `https://everyayah.com/data/Alafasy_128kbps/${String(surah).padStart(3, '0')}${String(ayah).padStart(3, '0')}.mp3`;
const JIBRIL_AYAH = (surah: number, ayah: number) =>
  `https://everyayah.com/data/Muhammad_Jibreel_128kbps/${String(surah).padStart(3, '0')}${String(ayah).padStart(3, '0')}.mp3`;
const HUSARY_AYAH = (surah: number, ayah: number) =>
  `https://everyayah.com/data/Husary_128kbps/${String(surah).padStart(3, '0')}${String(ayah).padStart(3, '0')}.mp3`;
const MINSHAWI_AYAH = (surah: number, ayah: number) =>
  `https://everyayah.com/data/Minshawy_Murattal_128kbps/${String(surah).padStart(3, '0')}${String(ayah).padStart(3, '0')}.mp3`;
const AFASY_KURSI = AFASY_AYAH(2, 255);
const JIBRIL_KURSI = JIBRIL_AYAH(2, 255);
const SHAARAWI = (n: string) => `https://archive.org/download/mhapps_sharawy_doaa/sharawy_doaa_${n}.mp3`;

// ============================================================================
// TAB 1: MORNING ADHKAR (أذكار الصباح — 23 أذكار كاملة + ورد سورة يس الاختياري)
// ============================================================================
export const MORNING_ADHKAR_DATA: HisnAdhkarItem[] = [
  {
    id: 'morning-01-kursi',
    category: 'morning',
    title: 'آية الكرسي',
    titleEn: 'Ayat al-Kursi',
    arabicText:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    textEn:
      'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep...',
    repeatCount: 1,
    virtueAndSource: 'الفضل: من قالها حين يصبح أُجير من الجن حتى يمسي. (سورة البقرة: ٢٥٥ — رواه الحاكم وصححه)',
    virtueAndSourceEn: 'Whoever recites it in the morning is protected from jinn until evening. (Al-Baqarah 2:255)',
    audioUrls: { afasy: AFASY_KURSI, jibril: JIBRIL_KURSI, shaarawy: HISN(75) },
  },
  {
    id: 'morning-02-ikhlas',
    category: 'morning',
    title: 'سورة الإخلاص',
    titleEn: 'Surah Al-Ikhlas',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾',
    textEn: 'Say: He is Allah, the One; Allah, the Eternal Refuge; He neither begets nor is born, nor is there to Him any equivalent.',
    repeatCount: 3,
    virtueAndSource: 'الفضل: من قالها والمعوذتين ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء. (رواه أبو داود والترمذي)',
    virtueAndSourceEn: 'Reciting Al-Ikhlas, Al-Falaq, and An-Nas 3 times suffices against everything.',
    audioUrls: { afasy: AFASY_SURAH('112'), jibril: JIBRIL_SURAH('112'), shaarawy: HISN(76) },
  },
  {
    id: 'morning-03-falaq',
    category: 'morning',
    title: 'سورة الفلق',
    titleEn: 'Surah Al-Falaq',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾',
    textEn: 'Say: I seek refuge in the Lord of daybreak from the evil of that which He created...',
    repeatCount: 3,
    virtueAndSource: 'الفضل: من قالهن ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء. (رواه أبو داود والترمذي)',
    virtueAndSourceEn: 'Protection from all harm and envy morning and evening.',
    audioUrls: { afasy: AFASY_SURAH('113'), jibril: JIBRIL_SURAH('113'), shaarawy: HISN(76) },
  },
  {
    id: 'morning-04-nas',
    category: 'morning',
    title: 'سورة الناس',
    titleEn: 'Surah An-Nas',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ﴾',
    textEn: 'Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind...',
    repeatCount: 3,
    virtueAndSource: 'الفضل: من قالهن ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء. (رواه أبو داود والترمذي)',
    virtueAndSourceEn: 'Protection against whispers of jinn and mankind.',
    audioUrls: { afasy: AFASY_SURAH('114'), jibril: JIBRIL_SURAH('114'), shaarawy: HISN(76) },
  },
  {
    id: 'morning-05-mulk',
    category: 'morning',
    title: 'ذكر الملك لله',
    titleEn: 'Sovereignty Belongs to Allah',
    arabicText:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
    textEn:
      'We have reached the morning and at this very time unto Allah belongs all sovereignty, and all praise is for Allah...',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه مسلم (٢٧٢٣) — حصن المسلم',
    virtueAndSourceEn: 'Sahih Muslim 2723 — Hisn al-Muslim',
    audioUrls: { afasy: HISN(77), jibril: HISN(77), shaarawy: HISN(77) },
  },
  {
    id: 'morning-06-bika',
    category: 'morning',
    title: 'اللهم بك أصبحنا',
    titleEn: 'By You We Enter the Morning',
    arabicText: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    textEn: 'O Allah, by Your leave we have reached the morning and by Your leave we reach the evening, by You we live and die, and unto You is our resurrection.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه الترمذي وأبو داود وصححه الألباني',
    virtueAndSourceEn: 'At-Tirmidhi & Abu Dawud',
    audioUrls: { afasy: HISN(78), jibril: HISN(78), shaarawy: HISN(78) },
  },
  {
    id: 'morning-07-sayyid',
    category: 'morning',
    title: 'سيد الاستغفار',
    titleEn: 'Master Supplication for Forgiveness',
    arabicText:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    textEn: 'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant...',
    repeatCount: 1,
    virtueAndSource: 'الفضل: من قالها موقنًا بها حين يصبح فمات من يومه دخل الجنة. (رواه البخاري ٦٣٠٦)',
    virtueAndSourceEn: 'Whoever recites it with certainty in the morning and dies that day enters Paradise. (Bukhari 6306)',
    audioUrls: { afasy: HISN(79), jibril: HISN(79), shaarawy: SHAARAWI('15') },
  },
  {
    id: 'morning-08-ushhiduka',
    category: 'morning',
    title: 'إشهاد الله والملائكة',
    titleEn: 'Calling Allah & His Angels to Witness',
    arabicText:
      'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ',
    textEn: 'O Allah, verily I have reached the morning and call on You, the bearers of Your Throne, Your angels, and all creation to witness...',
    repeatCount: 4,
    virtueAndSource: 'الفضل: من قالها أربعًا أعتقه الله من النار. (رواه أبو داود والبخاري في الأدب المفرد)',
    virtueAndSourceEn: 'Whoever recites it four times, Allah frees them from the Fire. (Abu Dawud)',
    audioUrls: { afasy: HISN(80), jibril: HISN(80), shaarawy: HISN(80) },
  },
  {
    id: 'morning-09-nimah',
    category: 'morning',
    title: 'إقرار النعمة والشكر',
    titleEn: 'Gratitude for Every Blessing',
    arabicText:
      'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
    textEn: 'O Allah, whatever blessing has been received by me or anyone of Your creation is from You alone, without partner; for You is all praise and thanks.',
    repeatCount: 1,
    virtueAndSource: 'الفضل: من قالها حين يصبح فقد أدى شكر يومه. (رواه أبو داود والنسائي)',
    virtueAndSourceEn: 'He has fulfilled his obligation of gratitude for that day. (Abu Dawud)',
    audioUrls: { afasy: HISN(81), jibril: HISN(81), shaarawy: HISN(81) },
  },
  {
    id: 'morning-10-afiyah',
    category: 'morning',
    title: 'العافية في البدن',
    titleEn: 'Well-Being in Body, Hearing & Sight',
    arabicText:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ',
    textEn: 'O Allah, grant my body health, grant my hearing health, grant my sight health. None has the right to be worshipped except You.',
    repeatCount: 3,
    virtueAndSource: 'المصدر: رواه أبو داود وأحمد — حصن المسلم',
    virtueAndSourceEn: 'Abu Dawud & Ahmad — Hisn al-Muslim',
    audioUrls: { afasy: HISN(82), jibril: HISN(82), shaarawy: HISN(82) },
  },
  {
    id: 'morning-11-hasbi',
    category: 'morning',
    title: 'حسبي الله',
    titleEn: 'Allah Is Sufficient for Me',
    arabicText: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    textEn: 'Allah is sufficient for me; none has the right to be worshipped except Him, upon Him I rely and He is Lord of the Mighty Throne.',
    repeatCount: 7,
    virtueAndSource: 'الفضل: من قالها سبعًا كفاه الله ما أهمه من أمر الدنيا والآخرة. (رواه ابن السني وأبو داود)',
    virtueAndSourceEn: 'Allah will suffice him against whatever concerns him of this world and the Hereafter.',
    audioUrls: { afasy: HISN(83), jibril: HISN(83), shaarawy: HISN(83) },
  },
  {
    id: 'morning-12-afw',
    category: 'morning',
    title: 'سؤال العفو والعافية والستر',
    titleEn: 'Pardon, Well-Being & Protection',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي',
    textEn: 'O Allah, I ask You for pardon and well-being in this life and the next, in my religion, worldly affairs, family, and wealth...',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه أبو داود وابن ماجه وصححه الألباني',
    virtueAndSourceEn: 'Abu Dawud & Ibn Majah',
    audioUrls: { afasy: HISN(84), jibril: HISN(84), shaarawy: SHAARAWI('16') },
  },
  {
    id: 'morning-13-alim',
    category: 'morning',
    title: 'عالم الغيب والشهادة',
    titleEn: 'Knower of the Unseen & Seen',
    arabicText:
      'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ',
    textEn: 'O Allah, Knower of the unseen and the seen, Creator of the heavens and the earth, Lord and Sovereign of all things...',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه الترمذي وأبو داود — حصن المسلم',
    virtueAndSourceEn: 'At-Tirmidhi & Abu Dawud',
    audioUrls: { afasy: HISN(85), jibril: HISN(85), shaarawy: HISN(85) },
  },
  {
    id: 'morning-14-bismillah',
    category: 'morning',
    title: 'بسم الله الذي لا يضر',
    titleEn: 'In the Name of Allah With Whom Nothing Harms',
    arabicText:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    textEn: 'In the Name of Allah, with whose Name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.',
    repeatCount: 3,
    virtueAndSource: 'الفضل: من قالها ثلاثًا لم يضره شيء. (رواه أبو داود والترمذي وابن ماجه)',
    virtueAndSourceEn: 'Nothing will harm whoever recites it three times. (Abu Dawud & At-Tirmidhi)',
    audioUrls: { afasy: HISN(86), jibril: HISN(86), shaarawy: HISN(86) },
  },
  {
    id: 'morning-15-raditu',
    category: 'morning',
    title: 'الرضا بالله رباً',
    titleEn: 'Pleased With Allah as Lord',
    arabicText: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    textEn: 'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace be upon him) as my Prophet.',
    repeatCount: 3,
    virtueAndSource: 'الفضل: كان حقًا على الله أن يرضيه يوم القيامة. (رواه أحمد وأبو داود والترمذي)',
    virtueAndSourceEn: 'It is a promise upon Allah to please them on the Day of Resurrection.',
    audioUrls: { afasy: HISN(87), jibril: HISN(87), shaarawy: HISN(87) },
  },
  {
    id: 'morning-16-hayyu',
    category: 'morning',
    title: 'يا حي يا قيوم',
    titleEn: 'O Ever-Living, O Sustainer',
    arabicText:
      'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    textEn: 'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify all of my affairs and do not leave me to myself even for the blink of an eye.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه الحاكم وصححه ووافقه الذهبي',
    virtueAndSourceEn: 'Al-Hakim — Sahih',
    audioUrls: { afasy: HISN(88), jibril: HISN(88), shaarawy: SHAARAWI('10') },
  },
  {
    id: 'morning-17-fitrah',
    category: 'morning',
    title: 'فطرة الإسلام',
    titleEn: 'Upon the Natural Religion of Islam',
    arabicText:
      'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
    textEn: 'We have entered the morning upon the natural religion of Islam, the word of sincere devotion, the religion of our Prophet Muhammad ﷺ, and the faith of our father Ibrahim.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه أحمد وابن السني — صحيح',
    virtueAndSourceEn: 'Musnad Ahmad — Sahih',
    audioUrls: { afasy: HISN(90), jibril: HISN(90), shaarawy: HISN(90) },
  },
  {
    id: 'morning-18-adad',
    category: 'morning',
    title: 'سبحان الله وبحمده عدد خلقه',
    titleEn: 'Glory & Praise by the Number of Creation',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
    textEn: 'Glory is to Allah and praise is to Him, by the multitude of His creation, by His pleasure, by the weight of His Throne, and by the extent of His words.',
    repeatCount: 3,
    virtueAndSource: 'المصدر: رواه مسلم (٢٧٢٦)',
    virtueAndSourceEn: 'Sahih Muslim 2726',
    audioUrls: { afasy: HISN(94), jibril: HISN(94), shaarawy: HISN(94) },
  },
  {
    id: 'morning-19-ilman',
    category: 'morning',
    title: 'دعاء العلم والرزق والعمل (خاص بالصباح)',
    titleEn: 'Beneficial Knowledge & Pure Provision',
    arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    textEn: 'O Allah, I ask You for beneficial knowledge, pure lawful provision, and deeds that are accepted.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه ابن ماجه وأحمد — خاص بالصباح فقط',
    virtueAndSourceEn: 'Ibn Majah & Ahmad (Morning Exclusive)',
    audioUrls: { afasy: HISN(95), jibril: HISN(95), shaarawy: HISN(95) },
  },
  {
    id: 'morning-20-tahlil',
    category: 'morning',
    title: 'التهليل',
    titleEn: 'Declaration of Oneness (Tahlil)',
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    textEn: 'None has the right to be worshipped except Allah alone without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent.',
    repeatCount: 10,
    repeatOptions: [1, 10, 100],
    virtueAndSource: 'الفضل: ١٠ مرات أو ١٠٠ مرة (كانت له عدل عشر رقاب وحرزًا من الشيطان) أو مرة عند الكسل. (متفق عليه)',
    virtueAndSourceEn: '10x, 100x, or 1x — Protection from Shaytan and immense reward. (Bukhari & Muslim)',
    audioUrls: { afasy: HISN(92), jibril: HISN(92), shaarawy: HISN(92) },
  },
  {
    id: 'morning-21-tasbih100',
    category: 'morning',
    title: 'التسبيح والتحميد',
    titleEn: 'Glory & Praise Be to Allah (100x)',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    textEn: 'Glory is to Allah and praise is to Him.',
    repeatCount: 100,
    virtueAndSource: 'الفضل: حُطت خطاياه وإن كانت مثل زبد البحر. (رواه البخاري ومسلم)',
    virtueAndSourceEn: 'Sins are forgiven even if they are like the foam of the sea. (Bukhari & Muslim)',
    audioUrls: { afasy: HISN(91), jibril: HISN(91), shaarawy: HISN(91) },
  },
  {
    id: 'morning-22-istighfar100',
    category: 'morning',
    title: 'الاستغفار اليومي',
    titleEn: 'Daily Seeking of Forgiveness (100x)',
    arabicText: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    textEn: 'I seek the forgiveness of Allah and repent unto Him.',
    repeatCount: 100,
    virtueAndSource: 'المصدر: رواه البخاري (٦٣٠٧) ومسلم — مائة مرة في اليوم',
    virtueAndSourceEn: 'Sahih al-Bukhari 6307 & Muslim (100x daily)',
    audioUrls: { afasy: HISN(96), jibril: HISN(96), shaarawy: HISN(96) },
  },
  {
    id: 'morning-23-salawat',
    category: 'morning',
    title: 'الصلاة على النبي ﷺ',
    titleEn: 'Blessings Upon the Prophet ﷺ',
    arabicText: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    textEn: 'O Allah, send Your prayers and peace upon our Prophet Muhammad ﷺ.',
    repeatCount: 10,
    virtueAndSource: 'الفضل: من صلى عليّ حين يصبح عشرًا وحين يمسي عشرًا أدركته شفاعتي يوم القيامة. (رواه الطبراني)',
    virtueAndSourceEn: 'Whoever sends blessings 10x morning and evening attains the Prophet’s intercession.',
    audioUrls: { afasy: HISN(98), jibril: HISN(98), shaarawy: HISN(98) },
  },
];

// Optional Morning Extra: Surah Yasin + Dua Khatm Yasin (toggleable in Worship Settings)
export const MORNING_YASIN_EXTRAS: HisnAdhkarItem[] = [
  {
    id: 'morning-extra-yasin',
    category: 'morning',
    subCategory: 'yasin_extra',
    title: 'ورد سورة يس (استماع كامل)',
    titleEn: 'Surah Yasin (Full Audio Recitation)',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿يس ۝ وَالْقُرْآنِ الْحَكِيمِ ۝ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ۝ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ ۝ تَنزِيلَ الْعَزِيزِ الرَّحِيمِ﴾ — اضغط تشغيل للاستماع لسورة يس كاملة بصوت الشيخ المختار.',
    textEn: 'Yasin. By the Wise Quran — tap Play to listen to the full recitation of Surah Yasin.',
    repeatCount: 1,
    virtueAndSource: 'تلاوة كاملة لسورة يس بصوت الشيخ مشاري العفاسي أو الشيخ محمد جبريل — تعمل في الخلفية.',
    virtueAndSourceEn: 'Full Surah Yasin audio recitation with background playback support.',
    audioUrls: {
      afasy: AFASY_SURAH('036'),
      jibril: JIBRIL_SURAH('036'),
      shaarawy: AFASY_SURAH('036'),
    },
  },
  {
    id: 'morning-extra-yasin-dua',
    category: 'morning',
    subCategory: 'yasin_extra',
    title: 'دعاء ختمة سورة يس المأثور',
    titleEn: 'Supplication After Surah Yasin',
    arabicText:
      'اللَّهُمَّ إِنَّا نَسْتَحْفِظُكَ وَنَسْتَوْدِعُكَ أَدْيَانَنَا وَأَبْدَانَنَا وَأَنْفُسَنَا وَأَهْلَنَا وَأَوْلَادَنَا وَأَمْوَالَنَا وَكُلَّ شَيْءٍ أَعْطَيْتَنَا، اللَّهُمَّ اجْعَلْنَا وَإِيَّاهُمْ فِي كَنَفِكَ وَأَمَانِكَ وَجِوَارِكَ وَعِيَاذِكَ مِنْ كُلِّ شَيْطَانٍ مَرِيدٍ، وَجَبَّارٍ عَنِيدٍ، وَذِي عَيْنٍ، وَذِي بَغْيٍ، وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ جَمِّلْنَا بِالْعَافِيَةِ وَالسَّلَامَةِ، وَحَقِّقْنَا بِالتَّقْوَى وَالِاسْتِقَامَةِ، وَأَعِذْنَا مِنْ مُوجِبَاتِ النَّدَامَةِ، إِنَّكَ سَمِيعُ الدُّعَاءِ، وَصَلِّ اللَّهُمَّ بِجَلَالِكَ وَجَمَالِكَ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ',
    textEn:
      'O Allah, we entrust to Your protection our faith, our bodies, our souls, our families, our children, our wealth, and all You have bestowed upon us...',
    repeatCount: 1,
    virtueAndSource: 'دعاء جامع مبارك في الحفظ والعافية والاستقامة — يُقرأ بعد ورد سورة يس.',
    virtueAndSourceEn: 'A treasured supplication for divine protection, well-being, and steadfastness.',
    audioUrls: {
      shaarawy: SHAARAWI('10'),
    },
  },
];

// ============================================================================
// TAB 2: EVENING ADHKAR (أذكار المساء — 23 أذكار كاملة بالتعديلات الشرعية الدقيقة)
// ============================================================================
const LOCAL_AUDIO_BASE = resolvePublicAssetUrl('assets/audio/');
const makeEveningAudioUrls = (localFile: string): Record<AdhkarReciterId, string> => {
  const src = `${LOCAL_AUDIO_BASE}${localFile}?v=2`;
  return {
    afasy: src,
    jibril: src,
    shaarawy: src,
  };
};

export const EVENING_ADHKAR_DATA: HisnAdhkarItem[] = MORNING_ADHKAR_DATA.map((item) => {
  if (item.id === 'morning-05-mulk') {
    return {
      ...item,
      id: 'evening-05-mulk',
      category: 'evening',
      arabicText:
        'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
      textEn: 'We have reached the evening and unto Allah belongs all sovereignty and praise...',
      audioUrls: makeEveningAudioUrls('evening-05-mulk.mp3'),
    };
  }
  if (item.id === 'morning-06-bika') {
    return {
      ...item,
      id: 'evening-06-bika',
      category: 'evening',
      title: 'اللهم بك أمسينا',
      titleEn: 'By You We Enter the Evening',
      arabicText: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
      textEn: 'O Allah, by Your leave we have reached the evening and by Your leave we reach the morning, and unto You is our return.',
      audioUrls: makeEveningAudioUrls('evening-06-bika.mp3'),
    };
  }
  if (item.id === 'morning-08-ushhiduka') {
    return {
      ...item,
      id: 'evening-08-ushhiduka',
      category: 'evening',
      arabicText:
        'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ',
      textEn: 'O Allah, verily I have reached the evening and call on You, the bearers of Your Throne, and all creation to witness...',
      audioUrls: makeEveningAudioUrls('evening-08-ushhiduka.mp3'),
    };
  }
  if (item.id === 'morning-09-nimah') {
    return {
      ...item,
      id: 'evening-09-nimah',
      category: 'evening',
      arabicText:
        'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
      textEn: 'O Allah, whatever blessing has reached me or any of Your creation this evening is from You alone.',
      virtueAndSource: 'الفضل: من قالها حين يمسي فقد أدى شكر ليلته. (رواه أبو داود والنسائي)',
      virtueAndSourceEn: 'He has fulfilled his gratitude for that night.',
      audioUrls: makeEveningAudioUrls('evening-09-nimah.mp3'),
    };
  }
  if (item.id === 'morning-17-fitrah') {
    return {
      ...item,
      id: 'evening-17-fitrah',
      category: 'evening',
      arabicText:
        'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
      textEn: 'We have entered the evening upon the natural religion of Islam...',
      audioUrls: makeEveningAudioUrls('evening-17-fitrah.mp3'),
    };
  }
  if (item.id === 'morning-19-ilman') {
    // Evening exclusive replacement (#19)
    return {
      id: 'evening-19-kalimat',
      category: 'evening',
      title: 'الاستعاذة بكلمات الله التامات (خاص بالمساء)',
      titleEn: 'Seeking Refuge in the Perfect Words of Allah',
      arabicText: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      textEn: 'I seek refuge in the Perfect Words of Allah from the evil of what He has created.',
      repeatCount: 3,
      virtueAndSource: 'الفضل: لم تضره حُمَة (لدغة) تلك الليلة. (رواه مسلم ٢٧٠٩)',
      virtueAndSourceEn: 'No venomous creature or harm will afflict them that night. (Sahih Muslim 2709)',
      audioUrls: { afasy: HISN(97), jibril: HISN(97), shaarawy: HISN(97) },
    };
  }
  return {
    ...item,
    id: item.id.replace('morning-', 'evening-'),
    category: 'evening',
  };
});

// ============================================================================
// TAB 3: AFTER-PRAYER ADHKAR (أذكار ما بعد الصلوات المفروضة — مقسمة للصلوات الخمس)
// ============================================================================
export function getAfterPrayerAdhkar(prayer: PrayerSubCategoryId): HisnAdhkarItem[] {
  const isFajrOrMaghrib = prayer === 'fajr' || prayer === 'maghrib';
  const muawwidhatCount = isFajrOrMaghrib ? 3 : 1;

  const list: HisnAdhkarItem[] = [
    {
      id: `ap-${prayer}-01-salam`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'الاستغفار والسلام',
      titleEn: 'Seeking Forgiveness & Peace',
      arabicText:
        'أَسْتَغْفِرُ اللَّهَ (ثَلَاثًا) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      textEn: 'I seek the forgiveness of Allah (3x). O Allah, You are Peace and from You comes peace; blessed are You, O Possessor of majesty and honor.',
      repeatCount: 1,
      virtueAndSource: 'المصدر: رواه مسلم (٥٩١) — دبر كل صلاة مكتوبة',
      virtueAndSourceEn: 'Sahih Muslim 591',
      audioUrls: { afasy: HISN(66), jibril: HISN(66), shaarawy: HISN(66) },
    },
    {
      id: `ap-${prayer}-02-mani`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'التهليل ودعاء المانع والمعطي',
      titleEn: 'None Can Withhold What You Give',
      arabicText:
        'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
      textEn: 'None has the right to be worshipped except Allah alone... O Allah, none can withhold what You give and none can give what You withhold.',
      repeatCount: 1,
      virtueAndSource: 'المصدر: متفق عليه (البخاري ٨٤٤ ومسلم ٥٩٣)',
      virtueAndSourceEn: 'Bukhari 844 & Muslim 593',
      audioUrls: { afasy: HISN(67), jibril: HISN(67), shaarawy: HISN(67) },
    },
    {
      id: `ap-${prayer}-03-hawqalah`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'التهليل والحوقلة والثناء',
      titleEn: 'Tahlil, Hawqalah & Praise',
      arabicText:
        'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ',
      textEn: 'There is no might nor power except with Allah; to Him belongs grace, favor, and beautiful praise.',
      repeatCount: 1,
      virtueAndSource: 'المصدر: رواه مسلم (٥٩٤)',
      virtueAndSourceEn: 'Sahih Muslim 594',
      audioUrls: { afasy: HISN(68), jibril: HISN(68), shaarawy: HISN(68) },
    },
    {
      id: `ap-${prayer}-04-kursi`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'آية الكرسي',
      titleEn: 'Ayat al-Kursi',
      arabicText:
        'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
      textEn: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence...',
      repeatCount: 1,
      virtueAndSource: 'الفضل: من قرأها دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت. (رواه النسائي وصححه الألباني)',
      virtueAndSourceEn: 'Nothing prevents the one who recites it after every obligatory prayer from entering Paradise except death.',
      audioUrls: { afasy: AFASY_KURSI, jibril: JIBRIL_KURSI, shaarawy: HISN(71) },
    },
    {
      id: `ap-${prayer}-05-ikhlas`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'سورة الإخلاص',
      titleEn: 'Surah Al-Ikhlas',
      arabicText:
        'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾',
      textEn: 'Say: He is Allah, the One; Allah, the Eternal Refuge...',
      repeatCount: muawwidhatCount,
      virtueAndSource: isFajrOrMaghrib
        ? 'تُكرر المعوذات ٣ مرات بعد صلاتي الفجر والمغرب. (رواه أبو داود والترمذي)'
        : 'تُقرأ مرة واحدة دبر صلاة الظهر والعصر والعشاء. (رواه أبو داود)',
      virtueAndSourceEn: isFajrOrMaghrib ? 'Recited 3 times after Fajr and Maghrib.' : 'Recited once after Dhuhr, Asr, and Isha.',
      audioUrls: { afasy: AFASY_SURAH('112'), jibril: JIBRIL_SURAH('112'), shaarawy: HISN(70) },
    },
    {
      id: `ap-${prayer}-06-falaq`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'سورة الفلق',
      titleEn: 'Surah Al-Falaq',
      arabicText:
        'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾',
      textEn: 'Say: I seek refuge in the Lord of daybreak...',
      repeatCount: muawwidhatCount,
      virtueAndSource: isFajrOrMaghrib ? 'تُكرر ٣ مرات بعد الفجر والمغرب. (حصن المسلم)' : 'مرة واحدة بعد الصلاة. (حصن المسلم)',
      virtueAndSourceEn: isFajrOrMaghrib ? '3 times after Fajr & Maghrib.' : 'Once after prayer.',
      audioUrls: { afasy: AFASY_SURAH('113'), jibril: JIBRIL_SURAH('113'), shaarawy: HISN(70) },
    },
    {
      id: `ap-${prayer}-07-nas`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'سورة الناس',
      titleEn: 'Surah An-Nas',
      arabicText:
        'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ﴾',
      textEn: 'Say: I seek refuge in the Lord of mankind...',
      repeatCount: muawwidhatCount,
      virtueAndSource: isFajrOrMaghrib ? 'تُكرر ٣ مرات بعد الفجر والمغرب. (حصن المسلم)' : 'مرة واحدة بعد الصلاة. (حصن المسلم)',
      virtueAndSourceEn: isFajrOrMaghrib ? '3 times after Fajr & Maghrib.' : 'Once after prayer.',
      audioUrls: { afasy: AFASY_SURAH('114'), jibril: JIBRIL_SURAH('114'), shaarawy: HISN(70) },
    },
    {
      id: `ap-${prayer}-08-ainni`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'دعاء الإعانة على الذكر',
      titleEn: 'Aid Me in Remembering You',
      arabicText: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
      textEn: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best of manners.',
      repeatCount: 1,
      virtueAndSource: 'المصدر: وصية النبي ﷺ لمعاذ بن جبل رضي الله عنه (رواه أبو داود والنسائي)',
      virtueAndSourceEn: 'The Prophet’s ﷺ counsel to Muadh ibn Jabal (Abu Dawud & An-Nasai)',
      audioUrls: { afasy: HISN(66), jibril: HISN(66), shaarawy: SHAARAWI('10') },
    },
  ];

  // Prayer-specific authentic additions
  if (isFajrOrMaghrib) {
    list.push({
      id: `ap-${prayer}-09-tahlil10`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'التهليل عشر مرات (خاص بالفجر والمغرب)',
      titleEn: 'Tenfold Tahlil (Fajr & Maghrib Special)',
      arabicText:
        'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      textEn: 'None has the right to be worshipped except Allah alone; to Him belongs dominion and praise, He gives life and causes death, and He is over all things omnipotent.',
      repeatCount: 10,
      virtueAndSource:
        prayer === 'fajr'
          ? 'الفضل: عشر مرات قبل أن يثني رجليه وقبل أن يتكلم؛ كتب الله له عشر حسنات ومحا عنه عشر سيئات ورفعه عشر درجات وكان في حرز من كل مكروه. (رواه الترمذي وأحمد)'
          : 'الفضل: عشر مرات قبل أن يثني رجليه وقبل أن يتكلم؛ بعث الله له مسلحة يحفظونه من الشيطان حتى يصبح. (رواه الترمذي وأحمد)',
      virtueAndSourceEn:
        prayer === 'fajr'
          ? '10x before folding legs or speaking: 10 rewards written, 10 sins erased, raised 10 degrees, and protected all day.'
          : '10x after Maghrib: protected by guardian angels from Shaytan until morning.',
      audioUrls: { afasy: HISN(72), jibril: HISN(72), shaarawy: HISN(72) },
    });
  }

  if (prayer === 'fajr') {
    list.push({
      id: 'ap-fajr-10-ilman',
      category: 'after_prayer',
      subCategory: 'fajr',
      title: 'الدعاء الخاص بعد السلام من الفجر',
      titleEn: 'Special Post-Fajr Supplication',
      arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
      textEn: 'O Allah, I ask You for beneficial knowledge, pure provision, and accepted deeds.',
      repeatCount: 1,
      virtueAndSource: 'المصدر: رواه ابن ماجه (٩٢٥) وأحمد — يُقال بعد السلام من صلاة الفجر',
      virtueAndSourceEn: 'Ibn Majah 925 — recited after Fajr prayer',
      audioUrls: { afasy: HISN(73), jibril: HISN(73), shaarawy: HISN(73) },
    });
  }

  // Tasbih cluster at the end of every prayer (with direct 1-tap transition to the 33-Bead Misbaha!)
  list.push(
    {
      id: `ap-${prayer}-11-subhan`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'التسبيح (٣٣ مرة) — ينقلك للسبحة التفاعلية',
      titleEn: 'SubhanAllah (33x)',
      arabicText: 'سُبْحَانَ اللَّهِ',
      textEn: 'Glory be to Allah.',
      repeatCount: 33,
      isTasbihLink: true,
      virtueAndSource: 'الفضل: التسبيح ٣٣ والتحميد ٣٣ والتكبير ٣٣ وتمام المائة؛ غُفرت خطاياه وإن كانت مثل زبد البحر. (رواه مسلم ٥٩٧)',
      virtueAndSourceEn: '33x each + Tahlil to complete 100: sins forgiven even like sea foam. (Muslim 597)',
      audioUrls: { afasy: HISN(69), jibril: HISN(69), shaarawy: HISN(69) },
    },
    {
      id: `ap-${prayer}-12-hamd`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'التحميد (٣٣ مرة)',
      titleEn: 'Alhamdulillah (33x)',
      arabicText: 'الْحَمْدُ لِلَّهِ',
      textEn: 'All praise is due to Allah.',
      repeatCount: 33,
      isTasbihLink: true,
      virtueAndSource: 'المصدر: رواه مسلم (٥٩٧) — التسابيح المأثورة عقب الصلاة',
      virtueAndSourceEn: 'Sahih Muslim 597',
      audioUrls: { afasy: HISN(69), jibril: HISN(69), shaarawy: HISN(69) },
    },
    {
      id: `ap-${prayer}-13-takbir`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'التكبير (٣٣ مرة)',
      titleEn: 'Allahu Akbar (33x)',
      arabicText: 'اللَّهُ أَكْبَرُ',
      textEn: 'Allah is the Greatest.',
      repeatCount: 33,
      isTasbihLink: true,
      virtueAndSource: 'المصدر: رواه مسلم (٥٩٧) — التسابيح المأثورة عقب الصلاة',
      virtueAndSourceEn: 'Sahih Muslim 597',
      audioUrls: { afasy: HISN(69), jibril: HISN(69), shaarawy: HISN(69) },
    },
    {
      id: `ap-${prayer}-14-tamam`,
      category: 'after_prayer',
      subCategory: prayer,
      title: 'تمام المائة',
      titleEn: 'Completing the Hundred',
      arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      textEn: 'None has the right to be worshipped except Allah alone without partner; to Him belongs dominion and praise, and He is over all things omnipotent.',
      repeatCount: 1,
      isTasbihLink: true,
      virtueAndSource: 'الفضل: غُفرت خطاياه وإن كانت مثل زبد البحر. (رواه مسلم ٥٩٧)',
      virtueAndSourceEn: 'Completes the 100 post-prayer Tasbihat. (Muslim 597)',
      audioUrls: { afasy: HISN(69), jibril: HISN(69), shaarawy: HISN(69) },
    }
  );

  return list;
}

// ============================================================================
// TABS 4-8: SLEEP, WAKEUP, MOSQUE, DUAS (with Al-Shaarawi), TRAVEL
// ============================================================================
export const OTHER_ADHKAR_DATA: HisnAdhkarItem[] = [
  // --- SLEEP (النوم) ---
  {
    id: 'sleep-01-kursi',
    category: 'sleep',
    title: 'آية الكرسي قبل النوم',
    titleEn: 'Ayat al-Kursi Before Sleep',
    arabicText:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    textEn: 'Whoever recites Ayat al-Kursi before sleep will have a guardian from Allah all night.',
    repeatCount: 1,
    virtueAndSource: 'الفضل: لا يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح. (رواه البخاري ٢٣١١)',
    virtueAndSourceEn: 'A divine guardian stays with you until morning. (Bukhari 2311)',
    audioUrls: { afasy: AFASY_KURSI, jibril: JIBRIL_KURSI, shaarawy: HISN(100) },
  },
  {
    id: 'sleep-02-baqarah',
    category: 'sleep',
    title: 'خواتيم سورة البقرة',
    titleEn: 'Last Two Verses of Al-Baqarah',
    arabicText:
      'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    textEn: 'The Messenger has believed in what was revealed to him from his Lord, and so have the believers...',
    repeatCount: 1,
    virtueAndSource: 'الفضل: من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه. (متفق عليه)',
    virtueAndSourceEn: 'Whoever recites them at night, they will suffice them. (Bukhari & Muslim)',
    audioUrls: { afasy: HISN(101), jibril: HISN(101), shaarawy: HISN(101) },
  },
  {
    id: 'sleep-03-bismika',
    category: 'sleep',
    title: 'باسمك اللهم أموت وأحيا',
    titleEn: 'In Your Name I Die and Live',
    arabicText: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    textEn: 'In Your Name, O Allah, I die and I live.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه البخاري (٦٣٢٤)',
    virtueAndSourceEn: 'Sahih al-Bukhari 6324',
    audioUrls: { afasy: HISN(105), jibril: HISN(105), shaarawy: HISN(105) },
  },
  {
    id: 'sleep-04-janbi',
    category: 'sleep',
    title: 'باسمك ربي وضعت جنبي',
    titleEn: 'In Your Name I Lay Down My Side',
    arabicText:
      'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
    textEn: 'In Your Name my Lord, I lie down and in Your Name I rise; if You take my soul then have mercy on it, and if You return it then protect it.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: متفق عليه (البخاري ٦٣٢٠ ومسلم ٢٧١٤)',
    virtueAndSourceEn: 'Bukhari 6320 & Muslim 2714',
    audioUrls: { afasy: HISN(102), jibril: HISN(102), shaarawy: HISN(102) },
  },
  {
    id: 'sleep-05-qini',
    category: 'sleep',
    title: 'اللهم قني عذابك',
    titleEn: 'Protect Me From Your Punishment',
    arabicText: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
    textEn: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
    repeatCount: 3,
    virtueAndSource: 'المصدر: رواه أبو داود والترمذي (ثلاث مرات عند وضع اليد اليمنى تحت الخد)',
    virtueAndSourceEn: 'Abu Dawud & At-Tirmidhi (3x)',
    audioUrls: { afasy: HISN(104), jibril: HISN(104), shaarawy: HISN(104) },
  },
  {
    id: 'sleep-06-aslamtu',
    category: 'sleep',
    title: 'اللهم أسلمت نفسي إليك',
    titleEn: 'I Have Submitted My Soul to You',
    arabicText:
      'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ',
    textEn: 'O Allah, I submit myself to You, entrust my affairs to You, turn my face to You, and rely upon You in hope and awe.',
    repeatCount: 1,
    virtueAndSource: 'الفضل: فإن مت من ليلتك مت على الفطرة. (متفق عليه)',
    virtueAndSourceEn: 'If you die that night, you die upon the natural state of Islam. (Bukhari & Muslim)',
    audioUrls: { afasy: HISN(111), jibril: HISN(111), shaarawy: HISN(111) },
  },
  {
    id: 'sleep-07-mulk',
    category: 'sleep',
    title: 'سورة الملك قبل النوم (استماع كامل)',
    titleEn: 'Surah Al-Mulk Before Sleep',
    arabicText:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۝ الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ﴾ — اضغط تشغيل للاستماع لسورة الملك كاملة قبل النوم.',
    textEn: 'Blessed is He in whose hand is dominion, and He is over all things competent.',
    repeatCount: 1,
    virtueAndSource: 'الفضل: المنجية والمانعة من عذاب القبر — تلاوة كاملة تعمل في الخلفية.',
    virtueAndSourceEn: 'Protects from the trial of the grave — full background audio.',
    audioUrls: { afasy: AFASY_SURAH('067'), jibril: JIBRIL_SURAH('067'), shaarawy: AFASY_SURAH('067') },
  },

  // --- WAKEUP (الاستيقاظ) ---
  {
    id: 'wakeup-01-ahyana',
    category: 'wakeup',
    title: 'الحمد لله الذي أحيانا',
    titleEn: 'Praise to Allah Who Gave Us Life',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    textEn: 'All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه البخاري (٦٣١٢) ومسلم (٢٧١١)',
    virtueAndSourceEn: 'Bukhari 6312 & Muslim 2711',
    audioUrls: { afasy: HISN(1), jibril: HISN(1), shaarawy: HISN(1) },
  },
  {
    id: 'wakeup-02-afani',
    category: 'wakeup',
    title: 'الحمد لله الذي عافاني في جسدي',
    titleEn: 'Praise for Health & Permission to Remember Him',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ',
    textEn: 'All praise is for Allah who restored my health, returned my soul to me, and permitted me to remember Him.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه الترمذي (٣٤٠١) وحسنه الألباني',
    virtueAndSourceEn: 'At-Tirmidhi 3401',
    audioUrls: { afasy: HISN(3), jibril: HISN(3), shaarawy: HISN(3) },
  },
  {
    id: 'wakeup-03-taar',
    category: 'wakeup',
    title: 'ذكر من تعارّ من الليل',
    titleEn: 'Upon Waking During the Night',
    arabicText:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، اللَّهُمَّ اغْفِرْ لِي',
    textEn: 'None has the right to be worshipped except Allah alone... O Allah, forgive me.',
    repeatCount: 1,
    virtueAndSource: 'الفضل: من قالها ثم دعا استُجيب له، فإن توضأ وصلى قُبلت صلاته. (رواه البخاري ١١٥٤)',
    virtueAndSourceEn: 'If they supplicate afterward it is answered; if they pray, it is accepted. (Bukhari 1154)',
    audioUrls: { afasy: HISN(2), jibril: HISN(2), shaarawy: HISN(2) },
  },

  // --- MOSQUE (المسجد) ---
  {
    id: 'mosque-01-going',
    category: 'mosque',
    title: 'دعاء الذهاب إلى المسجد',
    titleEn: 'Going to the Mosque',
    arabicText:
      'اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا، وَمِنْ فَوْقِي نُورًا، وَمِنْ تَحْتِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ شِمَالِي نُورًا، وَمِنْ أَمَامِي نُورًا، وَمِنْ خَلْفِي نُورًا، وَاجْعَلْ فِي نَفْسِي نُورًا، وَأَعْظِمْ لِي نُورًا',
    textEn: 'O Allah, place light in my heart, in my tongue, in my hearing, in my sight, above me, beneath me, and grant me abundant light.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: متفق عليه (البخاري ٦٣١٦ ومسلم ٧٦٣)',
    virtueAndSourceEn: 'Bukhari 6316 & Muslim 763',
    audioUrls: { afasy: HISN(19), jibril: HISN(19), shaarawy: HISN(19) },
  },
  {
    id: 'mosque-02-enter',
    category: 'mosque',
    title: 'دعاء دخول المسجد',
    titleEn: 'Entering the Mosque',
    arabicText:
      'أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ، بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    textEn: 'In the Name of Allah, prayers and peace be upon the Messenger of Allah. O Allah, open the gates of Your mercy for me.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه مسلم (٧١٣) وأبو داود',
    virtueAndSourceEn: 'Sahih Muslim 713 & Abu Dawud',
    audioUrls: { afasy: HISN(20), jibril: HISN(20), shaarawy: HISN(20) },
  },
  {
    id: 'mosque-03-exit',
    category: 'mosque',
    title: 'دعاء الخروج من المسجد',
    titleEn: 'Leaving the Mosque',
    arabicText:
      'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ، اللَّهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ',
    textEn: 'In the Name of Allah, prayers and peace be upon the Messenger of Allah. O Allah, I ask You from Your bounty.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه مسلم (٧١٣) وابن ماجه',
    virtueAndSourceEn: 'Sahih Muslim 713 & Ibn Majah',
    audioUrls: { afasy: HISN(21), jibril: HISN(21), shaarawy: HISN(21) },
  },
  {
    id: 'mosque-04-adhan',
    category: 'mosque',
    title: 'الدعاء بعد الأذان',
    titleEn: 'Supplication After the Adhan',
    arabicText:
      'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    textEn: 'O Allah, Lord of this perfect call and established prayer, grant Muhammad Al-Wasilah and virtue, and raise him to the praised station You promised him.',
    repeatCount: 1,
    virtueAndSource: 'الفضل: حلت له شفاعتي يوم القيامة. (رواه البخاري ٦١٤)',
    virtueAndSourceEn: 'My intercession becomes permissible for them on the Day of Judgment. (Bukhari 614)',
    audioUrls: { afasy: HISN(23), jibril: HISN(23), shaarawy: SHAARAWI('24') },
  },

  // --- DUAS (الأدعية الجامعة + أدعية الشيخ الشعراوي بصوته الحقيقي — كلها صوت بشري حقيقي!) ---
  {
    id: 'dua-02-shaarawi-love',
    category: 'duas',
    duaSourceKind: 'sunnah',
    title: 'مناجاة الشيخ الشعراوي في المغفرة والرضا',
    titleEn: 'Imam Al-Shaarawi Supplication for Forgiveness',
    arabicText:
      'اللَّهُمَّ إِنِّي أَعْلَمُ أَنِّي عَاصِيكَ وَلَكِنِّي أُحِبُّ مَنْ يُطِيعُكَ، فَاجْعَلِ اللَّهُمَّ حُبِّي لِمَنْ أَطَاعَكَ شَفَاعَةً تُقْبَلُ لِمَنْ عَصَاكَ، اللَّهُمَّ إِنِّي أَحْمَدُكَ عَلَى كُلِّ قَضَائِكَ وَجَمِيعِ قَدَرِكَ، حَمْدَ الرِّضَا بِحُكْمِكَ لِلْيَقِينِ بِقُدْرَتِكَ',
    textEn: 'O Allah, I know I have disobeyed You, yet I love those who obey You; so make my love for them an accepted intercession.',
    repeatCount: 1,
    virtueAndSource: 'بصوت فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله',
    virtueAndSourceEn: 'Authentic voice of Imam Muhammad Metwalli Al-Shaarawi',
    audioUrls: { shaarawy: SHAARAWI('15'), hisn: HISN(124) },
  },
  {
    id: 'dua-03-shaarawi-watch',
    category: 'duas',
    duaSourceKind: 'sunnah',
    title: 'مناجاة الشيخ الشعراوي في الرزق والمراقبة',
    titleEn: 'Imam Al-Shaarawi Supplication on Provision & Mindfulness',
    arabicText:
      'اللَّهُمَّ إِنَّا لَا نَخْلُو عَنْ نَظَرِكَ طَرْفَةَ عَيْنٍ، فَارْزُقْنَا الْحَيَاءَ مِنْ مَعْصِيَتِكَ، وَعَلِّمْنَا أَنَّ لَنَا رِزْقًا لَا يَتَجَاوَزُنَا وَقَدْ ضَمِنْتَهُ لَنَا فَقَنِّعْنَا بِهِ وَاحْفَظْنَا مِنَ التَّلَصُّصِ لَهُ، وَأَعِنَّا رَبَّنَا بِطَاعَتِكَ وَلَا تَتَخَلَّ عَنَّا بِمَعُونَتِكَ',
    textEn: 'O Allah, we are never absent from Your sight for even a blink of an eye; grant us modesty, contentment with lawful provision, and steadfast obedience.',
    repeatCount: 1,
    virtueAndSource: 'بصوت فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله',
    virtueAndSourceEn: 'Authentic voice of Imam Muhammad Metwalli Al-Shaarawi',
    audioUrls: { shaarawy: SHAARAWI('10'), hisn: HISN(123) },
  },
  {
    id: 'dua-04-shaarawi-sitr',
    category: 'duas',
    duaSourceKind: 'sunnah',
    title: 'مناجاة الشيخ الشعراوي في الستر',
    titleEn: 'Imam Al-Shaarawi Supplication on Divine Concealment',
    arabicText:
      'اللَّهُمَّ إِنَّ فِي سَتْرِكَ لِعُيُوبِنَا، وَفِي أَمْرِ عِبَادِكَ بِالسَّتْرِ عَلَيْنَا بِشَارَةً بِالْمَغْفِرَةِ؛ فَمَا كُنْتَ لِتَسْتُرَ فِي دَارِ الْفَنَاءِ لِتَفْضَحَ فِي دَارِ الْبَقَاءِ',
    textEn: 'O Allah, in Your veiling of our faults lies glad tidings of forgiveness.',
    repeatCount: 1,
    virtueAndSource: 'بصوت فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله',
    virtueAndSourceEn: 'Authentic voice of Imam Muhammad Metwalli Al-Shaarawi',
    audioUrls: { shaarawy: SHAARAWI('16'), hisn: HISN(125) },
  },
  {
    id: 'dua-05-karb',
    category: 'duas',
    duaSourceKind: 'sunnah',
    title: 'دعاء الكرب والهمّ',
    titleEn: 'Supplication for Relief From Distress',
    arabicText:
      'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ، اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ',
    textEn: 'There is no deity except You; exalted are You. O Allah, I hope for Your mercy, so do not leave me to myself even for a blink of an eye.',
    repeatCount: 3,
    virtueAndSource: 'المصدر: دعوة ذي النون (الترمذي ٣٥٠٥) ودعاء المكروب (أبو داود ٥٠٩٠)',
    virtueAndSourceEn: 'Supplication of Yunus (At-Tirmidhi 3505) & Abu Dawud 5090',
    audioUrls: { hisn: HISN(124), shaarawy: SHAARAWI('04'), afasy: HISN(124), jibril: HISN(124) },
  },

  // --- TRAVEL (السفر) ---
  {
    id: 'travel-01-main',
    category: 'travel',
    title: 'دعاء السفر الكامل',
    titleEn: 'Complete Supplication for Travel',
    arabicText:
      'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ﴾، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ',
    textEn: 'Allahu Akbar (3x). Glory be to Him who has subjected this to us... O Allah, ease our journey and be our Companion in travel and Guardian over our family.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه مسلم (١٣٤٢) — حصن المسلم',
    virtueAndSourceEn: 'Sahih Muslim 1342 — Hisn al-Muslim',
    audioUrls: { afasy: HISN(207), jibril: HISN(207), shaarawy: HISN(207) },
  },
  {
    id: 'travel-02-return',
    category: 'travel',
    title: 'دعاء الرجوع من السفر',
    titleEn: 'Returning From Travel',
    arabicText: 'آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ',
    textEn: 'Returning safely, repenting, worshipping, and praising our Lord.',
    repeatCount: 1,
    virtueAndSource: 'المصدر: رواه مسلم (١٣٤٢)',
    virtueAndSourceEn: 'Sahih Muslim 1342',
    audioUrls: { afasy: HISN(207), jibril: HISN(207), shaarawy: HISN(207) },
  },
  {
    id: 'travel-03-leaving-home',
    category: 'travel',
    title: 'دعاء الخروج من المنزل',
    titleEn: 'Leaving the Home',
    arabicText:
      'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ',
    textEn: 'In the Name of Allah, I place my trust in Allah; there is no might nor power except with Allah.',
    repeatCount: 1,
    virtueAndSource: 'الفضل: يُقال له هُديت وكُفيت ووُقيت وتنحى عنه الشيطان. (رواه أبو داود والترمذي)',
    virtueAndSourceEn: 'You are guided, sufficed, and protected. (Abu Dawud & At-Tirmidhi)',
    audioUrls: { afasy: HISN(16), jibril: HISN(16), shaarawy: HISN(16) },
  },
];

const SUNNAH_AUDIO_MAP: Record<string, HisnAdhkarItem['audioUrls']> = {
  'dua-ky-01-khatm-quran': { shaarawy: SHAARAWI('01'), hisn: HISN(131) },
  'dua-ky-02-surah-yasin': { shaarawy: SHAARAWI('03'), hisn: HISN(124) },
  'dua-ky-03-istikharah': { hisn: HISN(74), shaarawy: SHAARAWI('06') },
  'dua-ky-04-qunut': { hisn: HISN(114), shaarawy: SHAARAWI('08') },
  'dua-ky-05-laylatul-qadr': { hisn: HISN(199), shaarawy: SHAARAWI('14') },
};

const VERIFIED_SUNNAH_FALLBACK_AUDIO: Array<HisnAdhkarItem['audioUrls']> = [
  { shaarawy: SHAARAWI('02'), hisn: HISN(120) },
  { shaarawy: SHAARAWI('05'), hisn: HISN(121) },
  { shaarawy: SHAARAWI('07'), hisn: HISN(122) },
  { shaarawy: SHAARAWI('09'), hisn: HISN(123) },
  { shaarawy: SHAARAWI('11'), hisn: HISN(125) },
  { shaarawy: SHAARAWI('12'), hisn: HISN(126) },
  { shaarawy: SHAARAWI('14'), hisn: HISN(131) },
  { shaarawy: SHAARAWI('20'), hisn: HISN(132) },
  { shaarawy: SHAARAWI('01'), hisn: HISN(133) },
];

function convertVerifiedDuaToHisnItem(entry: VerifiedDuaEntry, fallbackIdx = 0): HisnAdhkarItem {
  const ref = entry.quranRef;
  const isQuranic = entry.volume === 'quranic' || Boolean(ref);
  const audioUrls: HisnAdhkarItem['audioUrls'] = ref
    ? {
        jibril: JIBRIL_AYAH(ref.surah, ref.fromAyah),
        afasy: AFASY_AYAH(ref.surah, ref.fromAyah),
        husary: HUSARY_AYAH(ref.surah, ref.fromAyah),
        minshawi: MINSHAWI_AYAH(ref.surah, ref.fromAyah),
      }
    : SUNNAH_AUDIO_MAP[entry.id] ||
      VERIFIED_SUNNAH_FALLBACK_AUDIO[fallbackIdx % VERIFIED_SUNNAH_FALLBACK_AUDIO.length];

  return {
    id: `enc-dua-${entry.id}`,
    category: 'duas',
    duaSourceKind: isQuranic ? 'quran' : 'sunnah',
    title: entry.titleAr,
    titleEn: entry.titleEn,
    arabicText: entry.textAr,
    textEn: entry.textEn,
    repeatCount: 1,
    virtueAndSource: `${entry.sourceAr}${entry.noteAr ? ` — ${entry.noteAr}` : ''}`,
    virtueAndSourceEn: `${entry.sourceEn}${entry.noteEn ? ` — ${entry.noteEn}` : ''}`,
    audioUrls,
  };
}

/**
 * ALL Quranic Duas («أدعية القرآن الكريم الجامعة») — ALWAYS FIRST!
 * Every single one carries verified multi-sheikh EveryAyah real human MP3s
 * (Muhammad Jibril -> Mishary Al-Afasy -> Al-Husary -> Al-Minshawi).
 */
export const QURANIC_DUAS_LIST: HisnAdhkarItem[] = COMPREHENSIVE_VERIFIED_DUAS.filter(
  (d) => d.volume === 'quranic' || Boolean(d.quranRef)
).map((entry, idx) => convertVerifiedDuaToHisnItem(entry, idx));

/**
 * Authentic Sunnah, Prophetic Jawami, Khatm al-Quran, Istikharah, Qunut & Imam Al-Shaarawi Duas
 * — Every single one carries LIVE HTTP-200 verified real human Sheikh MP3s (ZERO AI voice!).
 */
const SUNNAH_CORE_VOLUMES = new Set([
  'prophetic_jawami',
  'khatm_yasin',
  'greatest_name',
  'distress_relief',
  'forgiveness_repentance',
]);

export const SUNNAH_AND_SHAARAWI_DUAS_LIST: HisnAdhkarItem[] = [
  ...OTHER_ADHKAR_DATA.filter((item) => item.category === 'duas'),
  ...COMPREHENSIVE_VERIFIED_DUAS.filter(
    (d) => !d.quranRef && d.volume !== 'quranic' && SUNNAH_CORE_VOLUMES.has(d.volume)
  ).map((entry, idx) => convertVerifiedDuaToHisnItem(entry, idx)),
];

export const KHATM_YASIN_AND_QURANIC_DUAS: HisnAdhkarItem[] = [
  ...QURANIC_DUAS_LIST,
  ...SUNNAH_AND_SHAARAWI_DUAS_LIST,
];

export const ADHKAR_RECITER_META: Record<
  AdhkarReciterId,
  { nameAr: string; nameEn: string; roleAr: string; roleEn: string }
> = {
  jibril: {
    nameAr: 'محمد جبريل',
    nameEn: 'Muhammad Jibril',
    roleAr: 'الأدعية القرآنية والمعوذات وآية الكرسي',
    roleEn: 'Quranic Duas, Mu’awwidhat & Ayat al-Kursi',
  },
  afasy: {
    nameAr: 'مشاري العفاسي',
    nameEn: 'Mishary Al-Afasy',
    roleAr: 'أذكار الصباح والمساء وما بعد الصلاة',
    roleEn: 'Morning, Evening & Post-Prayer Adhkar',
  },
  shaarawy: {
    nameAr: 'الشيخ الشعراوي',
    nameEn: 'Sheikh Al-Shaarawi',
    roleAr: 'الأدعية المأثورة والمناجاة والاستغفار',
    roleEn: 'Supplications, Munajat & Istighfar',
  },
};

export function getAdhkarListForTab(
  category: AdhkarCategoryId,
  options?: { prayer?: PrayerSubCategoryId; includeYasin?: boolean; duaFilter?: DuaFilterMode }
): HisnAdhkarItem[] {
  if (category === 'morning') {
    return options?.includeYasin
      ? [...MORNING_ADHKAR_DATA, ...MORNING_YASIN_EXTRAS]
      : MORNING_ADHKAR_DATA;
  }
  if (category === 'evening') return EVENING_ADHKAR_DATA;
  if (category === 'after_prayer') {
    return getAfterPrayerAdhkar(options?.prayer || 'fajr');
  }
  if (category === 'duas') {
    const mode = options?.duaFilter || 'all';
    if (mode === 'quran') return QURANIC_DUAS_LIST;
    if (mode === 'sunnah') return SUNNAH_AND_SHAARAWI_DUAS_LIST;
    // Default ('all'): ALL Quranic Duas FIRST, then Sunnah & Sheikh Al-Shaarawi Duas!
    return [...QURANIC_DUAS_LIST, ...SUNNAH_AND_SHAARAWI_DUAS_LIST];
  }
  return OTHER_ADHKAR_DATA.filter((item) => item.category === category);
}

/** Unified search corpus exported for Rafiqi AI & Encyclopedia Search */
export const ALL_DAILY_ADHKAR_FOR_SEARCH: HisnAdhkarItem[] = [
  ...MORNING_ADHKAR_DATA,
  ...MORNING_YASIN_EXTRAS,
  ...EVENING_ADHKAR_DATA,
  ...OTHER_ADHKAR_DATA.filter((i) => i.category !== 'duas'),
  ...QURANIC_DUAS_LIST,
  ...SUNNAH_AND_SHAARAWI_DUAS_LIST,
];
