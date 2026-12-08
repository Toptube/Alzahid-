import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  LocateFixed,
  RotateCcw,
  ShieldCheck,
  Square,
  Sun,
  Vibrate,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  calculatePrayerTimesOffline,
  calculateQiblaBearing,
  formatPrayerHour,
  getNextPrayerCountdown,
  PRAYER_CITIES,
  type CalcMethodId,
} from '../../lib/prayerTimesService';

type WorkspaceMode = 'adhkar' | 'tasbih' | 'prayer';
type AdhkarCategory =
  | 'morning'
  | 'evening'
  | 'after_prayer'
  | 'sleep'
  | 'waking'
  | 'travel_distress'
  | 'ruqyah';

interface DhikrItem {
  id: string;
  category: AdhkarCategory;
  targetCount: number;
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
}

const ADHKAR_CATEGORIES: Array<{ id: AdhkarCategory; ar: string; en: string }> = [
  { id: 'morning', ar: 'أذكار الصباح', en: 'Morning Adhkar' },
  { id: 'evening', ar: 'أذكار المساء', en: 'Evening Adhkar' },
  { id: 'after_prayer', ar: 'أذكار بعد الصلاة', en: 'After Prayer' },
  { id: 'sleep', ar: 'أذكار النوم', en: 'Before Sleep' },
  { id: 'waking', ar: 'أذكار الاستيقاظ', en: 'Waking Up' },
  { id: 'travel_distress', ar: 'أدعية السفر والكرب', en: 'Travel & Relief' },
  { id: 'ruqyah', ar: 'الرقية الشرعية الصحيحة', en: 'Authentic Ruqyah' },
];

/**
 * Strictly authenticated Quranic & Prophetic Adhkar and Ruqyah
 */
const VERIFIED_ADHKAR: DhikrItem[] = [
  // Morning
  {
    id: 'ayat_kursi_m',
    category: 'morning',
    targetCount: 1,
    textAr:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.',
    textEn:
      'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep...',
    sourceAr: 'سورة البقرة (٢٥٥) — رواه النسائي وصححه الألباني',
    sourceEn: 'Surah Al-Baqarah (2:255) — An-Nasa’i',
  },
  {
    id: 'sayyid_istighfar_m',
    category: 'morning',
    targetCount: 1,
    textAr:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    textEn:
      'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant... forgive me, for none forgives sins except You.',
    sourceAr: 'صحيح البخاري (٦٣٠٦) — سيد الاستغفار',
    sourceEn: 'Sahih al-Bukhari (6306)',
  },
  {
    id: 'asbahna_m',
    category: 'morning',
    targetCount: 1,
    textAr:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    textEn:
      'We have reached the morning and all sovereignty belongs to Allah, and all praise is for Allah...',
    sourceAr: 'صحيح مسلم (٢٧٢٣)',
    sourceEn: 'Sahih Muslim (2723)',
  },
  {
    id: 'raditu_billah_m',
    category: 'morning',
    targetCount: 3,
    textAr: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',
    textEn: 'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace be upon him) as my Prophet.',
    sourceAr: 'صحيح مسلم (١٨٨٤) وسنن أبي داود (٥٠٧٢)',
    sourceEn: 'Sahih Muslim (1884) & Sunan Abi Dawud (5072)',
  },
  {
    id: 'bismillah_m',
    category: 'morning',
    targetCount: 3,
    textAr:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    textEn: 'In the Name of Allah, with Whose Name nothing in the earth or heaven can cause harm, and He is the All-Hearing, All-Knowing.',
    sourceAr: 'سنن أبي داود (٥٠٨٨) والترمذي (٣٣٨٨) — حسن صحيح',
    sourceEn: 'Sunan Abi Dawud (5088) & Jami at-Tirmidhi (3388)',
  },
  {
    id: 'subhanallah_m',
    category: 'morning',
    targetCount: 100,
    textAr: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',
    textEn: 'Glory be to Allah and praise be to Him.',
    sourceAr: 'صحيح مسلم (٢٦٩٢)',
    sourceEn: 'Sahih Muslim (2692)',
  },

  // Evening
  {
    id: 'amsayna_e',
    category: 'evening',
    targetCount: 1,
    textAr:
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    textEn:
      'We have reached the evening and all sovereignty belongs to Allah, and all praise is for Allah...',
    sourceAr: 'صحيح مسلم (٢٧٢٣)',
    sourceEn: 'Sahih Muslim (2723)',
  },
  {
    id: 'sayyid_istighfar_e',
    category: 'evening',
    targetCount: 1,
    textAr:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    textEn: 'O Allah, You are my Lord, none has the right to be worshipped except You... forgive me.',
    sourceAr: 'صحيح البخاري (٦٣٠٦)',
    sourceEn: 'Sahih al-Bukhari (6306)',
  },
  {
    id: 'kalimat_tammat_e',
    category: 'evening',
    targetCount: 3,
    textAr: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
    textEn: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
    sourceAr: 'صحيح مسلم (٢٧٠٩)',
    sourceEn: 'Sahih Muslim (2709)',
  },
  {
    id: 'bismillah_e',
    category: 'evening',
    targetCount: 3,
    textAr:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    textEn: 'In the Name of Allah, with Whose Name nothing in earth or heaven can harm.',
    sourceAr: 'سنن أبي داود (٥٠٨٨)',
    sourceEn: 'Sunan Abi Dawud (5088)',
  },

  // After Prayer
  {
    id: 'astaghfirullah_p',
    category: 'after_prayer',
    targetCount: 3,
    textAr: 'أَسْتَغْفِرُ اللَّهَ.',
    textEn: 'I seek the forgiveness of Allah.',
    sourceAr: 'صحيح مسلم (٥٩١)',
    sourceEn: 'Sahih Muslim (591)',
  },
  {
    id: 'allahumma_antas_salam',
    category: 'after_prayer',
    targetCount: 1,
    textAr: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ.',
    textEn: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honor.',
    sourceAr: 'صحيح مسلم (٥٩١)',
    sourceEn: 'Sahih Muslim (591)',
  },
  {
    id: 'tasbih_33',
    category: 'after_prayer',
    targetCount: 33,
    textAr: 'سُبْحَانَ اللَّهِ.',
    textEn: 'Glory be to Allah (SubhanAllah).',
    sourceAr: 'صحيح مسلم (٥٩٧)',
    sourceEn: 'Sahih Muslim (597)',
  },
  {
    id: 'tahmid_33',
    category: 'after_prayer',
    targetCount: 33,
    textAr: 'الْحَمْدُ لِلَّهِ.',
    textEn: 'All praise is due to Allah (Alhamdulillah).',
    sourceAr: 'صحيح مسلم (٥٩٧)',
    sourceEn: 'Sahih Muslim (597)',
  },
  {
    id: 'takbir_33',
    category: 'after_prayer',
    targetCount: 33,
    textAr: 'اللَّهُ أَكْبَرُ.',
    textEn: 'Allah is the Greatest (Allahu Akbar).',
    sourceAr: 'صحيح مسلم (٥٩٧)',
    sourceEn: 'Sahih Muslim (597)',
  },
  {
    id: 'tahlil_end_p',
    category: 'after_prayer',
    targetCount: 1,
    textAr:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    textEn: 'None has the right to be worshipped except Allah alone; to Him belongs all sovereignty and praise.',
    sourceAr: 'صحيح مسلم (٥٩٧)',
    sourceEn: 'Sahih Muslim (597)',
  },

  // Sleep
  {
    id: 'bismika_sleep',
    category: 'sleep',
    targetCount: 1,
    textAr: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
    textEn: 'In Your Name, O Allah, I die and I live.',
    sourceAr: 'صحيح البخاري (٦٣٢٤)',
    sourceEn: 'Sahih al-Bukhari (6324)',
  },
  {
    id: 'bismika_rabbi_sleep',
    category: 'sleep',
    targetCount: 1,
    textAr:
      'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
    textEn:
      'In Your Name, my Lord, I lie down and in Your Name I rise. If You take my soul, have mercy on it; if You return it, protect it as You protect Your righteous servants.',
    sourceAr: 'صحيح البخاري (٦٣٢٠) وصحيح مسلم (٢٧١٤)',
    sourceEn: 'Sahih al-Bukhari (6320) & Sahih Muslim (2714)',
  },
  {
    id: 'qini_adhabak_sleep',
    category: 'sleep',
    targetCount: 3,
    textAr: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.',
    textEn: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
    sourceAr: 'سنن أبي داود (٥٠٤٥) والترمذي (٣٣٩٨) — صحيح',
    sourceEn: 'Sunan Abi Dawud (5045) & at-Tirmidhi (3398)',
  },
  {
    id: 'tasbih_fatimah_sleep',
    category: 'sleep',
    targetCount: 33,
    textAr: 'سُبْحَانَ اللَّهِ (٣٣)، وَالْحَمْدُ لِلَّهِ (٣٣)، وَاللَّهُ أَكْبَرُ (٣٤).',
    textEn: 'SubhanAllah (33), Alhamdulillah (33), Allahu Akbar (34).',
    sourceAr: 'صحيح البخاري (٣٧٠٥) وصحيح مسلم (٢٧٢٧)',
    sourceEn: 'Sahih al-Bukhari (3705) & Sahih Muslim (2727)',
  },

  // Waking Up
  {
    id: 'waking_main',
    category: 'waking',
    targetCount: 1,
    textAr: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.',
    textEn: 'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
    sourceAr: 'صحيح البخاري (٦٣١٢)',
    sourceEn: 'Sahih al-Bukhari (6312)',
  },
  {
    id: 'waking_afani',
    category: 'waking',
    targetCount: 1,
    textAr: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.',
    textEn: 'Praise be to Allah who restored to me my health, returned my soul, and permitted me to remember Him.',
    sourceAr: 'جامع الترمذي (٣٤٠١) — حديث حسن',
    sourceEn: 'Jami at-Tirmidhi (3401) — Hasan',
  },

  // Travel & Relief from Distress
  {
    id: 'dua_travel',
    category: 'travel_distress',
    targetCount: 1,
    textAr:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ. اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ.',
    textEn:
      'Glory be to Him who has subjected this to us, and we could never have done it by ourselves... O Allah, we ask You in this journey for righteousness and piety.',
    sourceAr: 'صحيح مسلم (١٣٤٢)',
    sourceEn: 'Sahih Muslim (1342)',
  },
  {
    id: 'dua_karb',
    category: 'travel_distress',
    targetCount: 1,
    textAr:
      'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.',
    textEn:
      'There is no deity worthy of worship except Allah, the Supreme, the Forbearing; Lord of the Mighty Throne, Lord of the heavens and the earth.',
    sourceAr: 'صحيح البخاري (٦٣٤٦) وصحيح مسلم (٢٧٣٠)',
    sourceEn: 'Sahih al-Bukhari (6346) & Sahih Muslim (2730)',
  },
  {
    id: 'dua_yunus',
    category: 'travel_distress',
    targetCount: 3,
    textAr: 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ.',
    textEn: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    sourceAr: 'سورة الأنبياء (٨٧) — وجامع الترمذي (٣٥٠٥) صحيح',
    sourceEn: 'Surah Al-Anbiya (21:87) & Jami at-Tirmidhi (3505)',
  },

  // Ruqyah
  {
    id: 'ruqyah_fatiha',
    category: 'ruqyah',
    targetCount: 1,
    textAr:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ.',
    textEn: 'Surah Al-Fatihah (The Opening) — authenticated Prophetic Ruqyah.',
    sourceAr: 'سورة الفاتحة — صحيح البخاري (٥٠٠٧)',
    sourceEn: 'Surah Al-Fatihah — Sahih al-Bukhari (5007)',
  },
  {
    id: 'ruqyah_adhib_albas',
    category: 'ruqyah',
    targetCount: 3,
    textAr:
      'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.',
    textEn:
      'O Allah, Lord of mankind, remove the harm and heal, for You are the Healer; there is no healing except Your healing, a healing that leaves no illness behind.',
    sourceAr: 'صحيح البخاري (٥٧٤٣) وصحيح مسلم (٢١٩١)',
    sourceEn: 'Sahih al-Bukhari (5743) & Sahih Muslim (2191)',
  },
  {
    id: 'ruqyah_jibril',
    category: 'ruqyah',
    targetCount: 3,
    textAr:
      'بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ.',
    textEn:
      'In the Name of Allah I perform Ruqyah for you from everything that harms you, from the evil of every soul or envious eye; may Allah heal you.',
    sourceAr: 'صحيح مسلم (٢١٨٦)',
    sourceEn: 'Sahih Muslim (2186)',
  },
  {
    id: 'ruqyah_taawudh',
    category: 'ruqyah',
    targetCount: 3,
    textAr: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ.',
    textEn: 'I seek refuge in the perfect words of Allah from every devil and harmful creature, and from every envious eye.',
    sourceAr: 'صحيح البخاري (٣٣٧١)',
    sourceEn: 'Sahih al-Bukhari (3371)',
  },
];

const TASBIH_FORMULAS = [
  { id: 'subhan', ar: 'سُبْحَانَ اللَّهِ', en: 'SubhanAllah (Glory be to Allah)' },
  { id: 'hamd', ar: 'الْحَمْدُ لِلَّهِ', en: 'Alhamdulillah (All praise is for Allah)' },
  { id: 'akbar', ar: 'اللَّهُ أَكْبَرُ', en: 'Allahu Akbar (Allah is the Greatest)' },
  { id: 'tahlil', ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ', en: 'La ilaha illAllah wahdahu la sharika lah' },
  { id: 'istighfar', ar: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ', en: 'Astaghfirullah al-Adhim wa atubu ilayh' },
  { id: 'salawat', ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', en: 'Allahumma salli wa sallim ala Nabiyyina Muhammad' },
  { id: 'hawqala', ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', en: 'La hawla wa la quwwata illa billah' },
  { id: 'subhan_bihamd', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ', en: 'SubhanAllahi wa bihamdihi, SubhanAllahil-Adhim' },
];

const ADHKAR_STORAGE_KEY = 'zahed_adhkar_daily_v2';
const TASBIH_STORAGE_KEY = 'zahed_tasbih_daily_v2';
const CITY_STORAGE_KEY = 'zahed_prayer_city_v1';

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadDailyAdhkarCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(ADHKAR_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { day?: string; counts?: Record<string, number> };
    if (parsed.day === todayKey() && parsed.counts) return parsed.counts;
  } catch {
    // ignore
  }
  return {};
}

function loadDailyTasbihState(): { current: number; todayTotal: number; formulaId: string; target: number } {
  try {
    const raw = localStorage.getItem(TASBIH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        day?: string;
        current?: number;
        todayTotal?: number;
        formulaId?: string;
        target?: number;
      };
      if (parsed.day === todayKey()) {
        return {
          current: Number(parsed.current || 0),
          todayTotal: Number(parsed.todayTotal || 0),
          formulaId: parsed.formulaId || 'subhan',
          target: Number(parsed.target ?? 33),
        };
      }
    }
  } catch {
    // ignore
  }
  return { current: 0, todayTotal: 0, formulaId: 'subhan', target: 33 };
}

export const LiveAdhkarReader: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [mode, setMode] = useState<WorkspaceMode>('adhkar');
  const [category, setCategory] = useState<AdhkarCategory>('morning');
  const [counts, setCounts] = useState<Record<string, number>>(() => loadDailyAdhkarCounts());
  const [vibrateEnabled, setVibrateEnabled] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Tasbih state
  const initTasbih = useMemo(() => loadDailyTasbihState(), []);
  const [tasbihFormulaId, setTasbihFormulaId] = useState<string>(initTasbih.formulaId);
  const [customDhikr, setCustomDhikr] = useState<string>('');
  const [tasbihTarget, setTasbihTarget] = useState<number>(initTasbih.target); // 0 = open
  const [tasbihCurrent, setTasbihCurrent] = useState<number>(initTasbih.current);
  const [tasbihTodayTotal, setTasbihTodayTotal] = useState<number>(initTasbih.todayTotal);

  // Prayer Times & Qibla state
  const [cityId, setCityId] = useState<string>(() => {
    try {
      return localStorage.getItem(CITY_STORAGE_KEY) || 'cairo';
    } catch {
      return 'cairo';
    }
  });
  const [customGps, setCustomGps] = useState<{ lat: number; lng: number; tz: number } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  // Persist daily Adhkar counts
  useEffect(() => {
    try {
      localStorage.setItem(ADHKAR_STORAGE_KEY, JSON.stringify({ day: todayKey(), counts }));
    } catch {
      // ignore
    }
  }, [counts]);

  // Persist daily Tasbih state
  useEffect(() => {
    try {
      localStorage.setItem(
        TASBIH_STORAGE_KEY,
        JSON.stringify({
          day: todayKey(),
          current: tasbihCurrent,
          todayTotal: tasbihTodayTotal,
          formulaId: tasbihFormulaId,
          target: tasbihTarget,
        })
      );
    } catch {
      // ignore
    }
  }, [tasbihCurrent, tasbihTodayTotal, tasbihFormulaId, tasbihTarget]);

  // Live clock tick while in Prayer Times view
  useEffect(() => {
    if (mode !== 'prayer') return;
    setNowTick(new Date());
    const id = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => window.clearInterval(id);
  }, [mode]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const triggerHaptic = (pattern: number | number[] = 15) => {
    if (!vibrateEnabled) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // ignore
      }
    }
  };

  const visibleItems = useMemo(
    () => VERIFIED_ADHKAR.filter((item) => item.category === category),
    [category]
  );

  const completedInCategory = useMemo(
    () => visibleItems.filter((it) => (counts[it.id] || 0) >= it.targetCount).length,
    [visibleItems, counts]
  );

  const incrementDhikr = (item: DhikrItem) => {
    const cur = counts[item.id] || 0;
    if (cur >= item.targetCount) return;
    const nextVal = cur + 1;
    triggerHaptic(nextVal >= item.targetCount ? [25, 35, 25] : 15);
    setCounts((prev) => ({ ...prev, [item.id]: nextVal }));
  };

  const resetCategory = () => {
    setCounts((prev) => {
      const next = { ...prev };
      visibleItems.forEach((item) => {
        next[item.id] = 0;
      });
      return next;
    });
  };

  const handleCopyDhikr = async (item: DhikrItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const content = `${isAr ? item.textAr : item.textEn}\n— ${isAr ? item.sourceAr : item.sourceEn}`;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleSpeakDhikr = (item: DhikrItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === item.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(isAr ? item.textAr : item.textEn);
    u.lang = isAr ? 'ar-SA' : 'en-US';
    u.rate = 0.9;
    u.onend = () => setSpeakingId(null);
    u.onerror = () => setSpeakingId(null);
    setSpeakingId(item.id);
    window.speechSynthesis.speak(u);
  };

  const handleTapTasbih = () => {
    const nextCount = tasbihCurrent + 1;
    const hitTarget = tasbihTarget > 0 && nextCount === tasbihTarget;
    triggerHaptic(hitTarget ? [30, 40, 30] : 15);
    setTasbihCurrent(nextCount);
    setTasbihTodayTotal((t) => t + 1);
  };

  const selectedCity = useMemo(
    () => PRAYER_CITIES.find((c) => c.id === cityId) || PRAYER_CITIES[0],
    [cityId]
  );

  const activeCoords = useMemo(() => {
    if (customGps) {
      return {
        lat: customGps.lat,
        lng: customGps.lng,
        tzOffset: customGps.tz,
        method: 'egypt' as CalcMethodId,
      };
    }
    return {
      lat: selectedCity.lat,
      lng: selectedCity.lng,
      tzOffset: selectedCity.tzOffset,
      method: selectedCity.method,
    };
  }, [customGps, selectedCity]);

  const prayerSchedule = useMemo(
    () =>
      calculatePrayerTimesOffline(
        nowTick,
        activeCoords.lat,
        activeCoords.lng,
        activeCoords.tzOffset,
        activeCoords.method
      ),
    [nowTick, activeCoords]
  );

  const nextPrayer = useMemo(
    () => getNextPrayerCountdown(prayerSchedule, nowTick),
    [prayerSchedule, nowTick]
  );

  const qibla = useMemo(
    () => calculateQiblaBearing(activeCoords.lat, activeCoords.lng),
    [activeCoords]
  );

  const handleUseMyLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsError(isAr ? 'المتصفح لا يدعم تحديد الموقع.' : 'Geolocation not supported.');
      return;
    }
    setGpsLoading(true);
    setGpsError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tz = -new Date().getTimezoneOffset() / 60;
        setCustomGps({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          tz,
        });
        setGpsLoading(false);
      },
      () => {
        setGpsError(
          isAr
            ? 'تعذّر الوصول لموقعك. يمكنك اختيار مدينتك من القائمة المنسدلة.'
            : 'Could not access location. Please choose a city from the dropdown.'
        );
        setGpsLoading(false);
      },
      { timeout: 8000 }
    );
  };

  const activeTasbihFormula =
    TASBIH_FORMULAS.find((f) => f.id === tasbihFormulaId) || TASBIH_FORMULAS[0];
  const tasbihProgressPct =
    tasbihTarget > 0 ? Math.min(100, Math.round((tasbihCurrent / tasbihTarget) * 100)) : 100;

  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const PRAYER_NAMES: Record<
    'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha',
    { ar: string; en: string }
  > = {
    fajr: { ar: 'الفجر', en: 'Fajr' },
    sunrise: { ar: 'الشروق', en: 'Sunrise' },
    dhuhr: { ar: 'الظهر', en: 'Dhuhr' },
    asr: { ar: 'العصر', en: 'Asr' },
    maghrib: { ar: 'المغرب', en: 'Maghrib' },
    isha: { ar: 'العشاء', en: 'Isha' },
  };

  const remHours = Math.floor(nextPrayer.remainingMinutes / 60);
  const remMins = nextPrayer.remainingMinutes % 60;

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* =================================================================
          HEADER & 3-MODE SEGMENTED SWITCHER
          ================================================================= */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'يعمل أوفلاين بالكامل — حفظ يومي تلقائي للورد والتسبيح'
                  : '100% Offline Ready — Automatic Daily Worship Tracking'}
              </span>
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5">
              {isAr ? 'حصن المسلم والسبحة ومواقيت الصلاة' : 'Daily Adhkar, Tasbih & Prayer Times'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setVibrateEnabled((v) => !v)}
            title={isAr ? 'تفعيل أو إيقاف الاهتزاز عند التسبيح' : 'Toggle haptic vibration'}
            className={`h-9 px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              vibrateEnabled
                ? 'border-[var(--zahed-gold)]/70 bg-white/10 text-[var(--zahed-gold)]'
                : 'border-white/20 text-white/60'
            }`}
          >
            <Vibrate className="w-3.5 h-3.5" />
            <span>{vibrateEnabled ? (isAr ? 'اهتزاز مفعّل' : 'Haptic On') : isAr ? 'بدون اهتزاز' : 'Haptic Off'}</span>
          </button>
        </div>

        {/* Clean 3-Tab Switcher */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/25">
          {[
            { id: 'adhkar' as WorkspaceMode, ar: 'الأذكار والرقية', en: 'Adhkar & Ruqyah' },
            { id: 'tasbih' as WorkspaceMode, ar: 'السبحة الإلكترونية', en: 'Tasbih Counter' },
            { id: 'prayer' as WorkspaceMode, ar: 'الصلاة والقبلة', en: 'Prayer & Qibla' },
          ].map((tabItem) => (
            <button
              key={tabItem.id}
              type="button"
              onClick={() => setMode(tabItem.id)}
              className={`h-10 px-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer truncate ${
                mode === tabItem.id
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {isAr ? tabItem.ar : tabItem.en}
            </button>
          ))}
        </div>
      </div>

      {/* =================================================================
          MODE 1: VERIFIED ADHKAR & RUQYAH (Clean Category Dropdown)
          ================================================================= */}
      {mode === 'adhkar' && (
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AdhkarCategory)}
              aria-label={isAr ? 'اختر قسم الأذكار' : 'Select Adhkar Category'}
              className="flex-1 sm:max-w-sm h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)]"
            >
              {ADHKAR_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {isAr ? cat.ar : cat.en}
                </option>
              ))}
            </select>

            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
              <span className="font-semibold text-[var(--text-secondary)] tabular-nums">
                {isAr
                  ? `أتممت ${completedInCategory} من ${visibleItems.length}`
                  : `Completed ${completedInCategory} of ${visibleItems.length}`}
              </span>
              <button
                type="button"
                onClick={resetCategory}
                className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'تصفير القسم' : 'Reset'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleItems.map((item) => {
              const cur = counts[item.id] || 0;
              const done = cur >= item.targetCount;
              const pct = Math.min(100, Math.round((cur / item.targetCount) * 100));

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => incrementDhikr(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      incrementDhikr(item);
                    }
                  }}
                  className={`text-start rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer select-none ${
                    done
                      ? 'border-emerald-500/50 bg-emerald-500/5'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--zahed-gold)] active:scale-[0.99]'
                  }`}
                >
                  <div className="space-y-3">
                    <p
                      className={
                        isAr
                          ? 'font-scripture text-xl sm:text-2xl text-[var(--text-primary)] leading-[2.05]'
                          : 'text-sm sm:text-base text-[var(--text-primary)] leading-relaxed'
                      }
                    >
                      {isAr ? item.textAr : item.textEn}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1 min-w-0">
                        <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                        <span className="truncate">{isAr ? item.sourceAr : item.sourceEn}</span>
                      </span>

                      <div className="flex items-center gap-1 shrink-0">
                        {canSpeak && (
                          <button
                            type="button"
                            onClick={(e) => handleSpeakDhikr(item, e)}
                            aria-label={isAr ? 'استماع' : 'Listen'}
                            className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] inline-flex items-center justify-center cursor-pointer"
                          >
                            {speakingId === item.id ? (
                              <Square className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => handleCopyDhikr(item, e)}
                          aria-label={isAr ? 'نسخ' : 'Copy'}
                          className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] inline-flex items-center justify-center cursor-pointer"
                        >
                          {copiedId === item.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 w-full">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span
                        className={
                          done
                            ? 'text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1'
                            : 'text-[var(--accent-secondary)]'
                        }
                      >
                        {done && <CheckCircle2 className="w-4 h-4" />}
                        <span>
                          {done
                            ? isAr
                              ? 'تمّ الذكر بحمد الله'
                              : 'Completed'
                            : isAr
                              ? 'اضغط للعدّ'
                              : 'Tap to count'}
                        </span>
                      </span>
                      <span className="tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {cur} / {item.targetCount}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[var(--border-hairline)] overflow-hidden">
                      <div
                        className={`h-full transition-all duration-200 ${
                          done ? 'bg-emerald-600' : 'bg-[var(--zahed-gold)]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================
          MODE 2: SMART ELECTRONIC TASBIH (Thumb-Friendly Ring + Daily Total)
          ================================================================= */}
      {mode === 'tasbih' && (
        <div className="p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--text-primary)] block">
                {isAr ? 'اختر صيغة الذكر' : 'Select Dhikr Formula'}
              </label>
              <select
                value={tasbihFormulaId}
                onChange={(e) => {
                  setTasbihFormulaId(e.target.value);
                  setTasbihCurrent(0);
                }}
                className="w-full h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)]"
              >
                {TASBIH_FORMULAS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {isAr ? f.ar : f.en}
                  </option>
                ))}
                <option value="custom">{isAr ? 'ذكر خاص أكتبه بنفسي...' : 'Custom Dhikr...'}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--text-primary)] block">
                {isAr ? 'الهدف (العدّاد)' : 'Target Count'}
              </label>
              <select
                value={tasbihTarget}
                onChange={(e) => setTasbihTarget(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)]"
              >
                <option value={33}>{isAr ? '٣٣ تسبيحة' : '33 times'}</option>
                <option value={100}>{isAr ? '١٠٠ تسبيحة' : '100 times'}</option>
                <option value={1000}>{isAr ? '١٠٠٠ تسبيحة' : '1,000 times'}</option>
                <option value={0}>{isAr ? 'عدّ مفتوح (بدون حد)' : 'Open count'}</option>
              </select>
            </div>
          </div>

          {tasbihFormulaId === 'custom' && (
            <div className="max-w-md mx-auto">
              <input
                type="text"
                value={customDhikr}
                onChange={(e) => setCustomDhikr(e.target.value)}
                placeholder={isAr ? 'اكتب الذكر الذي تريد التسبيح به...' : 'Type your Dhikr here...'}
                className="w-full h-11 px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] text-center"
              />
            </div>
          )}

          {/* Active Dhikr Text + Big Ergonomic Circular Tap Ring */}
          <div className="flex flex-col items-center gap-5 py-2">
            <p className="font-scripture text-2xl sm:text-3xl text-center text-[var(--text-primary)] leading-relaxed max-w-xl">
              {tasbihFormulaId === 'custom'
                ? customDhikr.trim() || (isAr ? 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ' : 'SubhanAllah')
                : isAr
                  ? activeTasbihFormula.ar
                  : activeTasbihFormula.en}
            </p>

            <button
              type="button"
              onClick={handleTapTasbih}
              aria-label={isAr ? 'اضغط للتسبيح' : 'Tap to count Tasbih'}
              className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full flex flex-col items-center justify-center bg-[var(--bg-canvas)] border-2 border-[var(--accent-gold-line)] shadow-lg active:scale-95 transition-transform cursor-pointer select-none"
            >
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="text-[var(--border-hairline)]"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={339.29}
                  strokeDashoffset={339.29 - (339.29 * tasbihProgressPct) / 100}
                  className={
                    tasbihTarget > 0 && tasbihCurrent >= tasbihTarget
                      ? 'text-emerald-600 transition-all duration-200'
                      : 'text-[var(--zahed-gold)] transition-all duration-200'
                  }
                />
              </svg>

              <span className="text-4xl sm:text-5xl font-bold tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {tasbihCurrent}
              </span>
              {tasbihTarget > 0 && (
                <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums mt-1">
                  {isAr ? `من ${tasbihTarget}` : `of ${tasbihTarget}`}
                </span>
              )}
              <span className="text-[11px] font-bold text-[var(--accent-secondary)] mt-2">
                {isAr ? 'اضغط هنا للتسبيح' : 'Tap to count'}
              </span>
            </button>

            <div className="flex items-center gap-4 text-xs">
              <span className="font-bold text-[var(--text-secondary)] tabular-nums">
                {isAr
                  ? `إجمالي تسبيحاتك اليوم: ${tasbihTodayTotal}`
                  : `Today's total: ${tasbihTodayTotal}`}
              </span>
              <button
                type="button"
                onClick={() => setTasbihCurrent(0)}
                className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'تصفير الدورة' : 'Reset'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          MODE 3: 100% OFFLINE PRAYER TIMES & QIBLA COMPASS
          ================================================================= */}
      {mode === 'prayer' && (
        <div className="p-4 sm:p-6 space-y-5">
          {/* City Picker + GPS Location */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <select
              value={customGps ? 'gps' : cityId}
              onChange={(e) => {
                const val = e.target.value;
                if (val === 'gps') return;
                setCustomGps(null);
                setCityId(val);
                try {
                  localStorage.setItem(CITY_STORAGE_KEY, val);
                } catch {
                  // ignore
                }
              }}
              aria-label={isAr ? 'اختر المدينة' : 'Select City'}
              className="flex-1 h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)]"
            >
              {customGps && (
                <option value="gps">
                  {isAr
                    ? `موقعي الحالي (${customGps.lat.toFixed(2)}°, ${customGps.lng.toFixed(2)}°)`
                    : `My GPS Location (${customGps.lat.toFixed(2)}°, ${customGps.lng.toFixed(2)}°)`}
                </option>
              )}
              {PRAYER_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {isAr ? c.nameAr : c.nameEn}
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={gpsLoading}
              onClick={handleUseMyLocation}
              className="h-11 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 shrink-0"
            >
              <LocateFixed className="w-4 h-4 shrink-0" />
              <span>
                {gpsLoading
                  ? isAr
                    ? 'جارٍ التحديد...'
                    : 'Locating...'
                  : isAr
                    ? 'تحديد موقعي'
                    : 'Use My GPS'}
              </span>
            </button>
          </div>

          {gpsError && <p className="text-xs text-[var(--status-alert)]">{gpsError}</p>}

          {/* Next Prayer Countdown Highlight */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">
                  {isAr ? 'الصلاة القادمة' : 'Next Prayer'}
                </div>
                <div className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                  {isAr ? PRAYER_NAMES[nextPrayer.key].ar : PRAYER_NAMES[nextPrayer.key].en} —{' '}
                  <span className="tabular-nums">
                    {formatPrayerHour(prayerSchedule[nextPrayer.key], isAr)}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
              {isAr
                ? `متبقي ${remHours > 0 ? `${remHours} س ` : ''}${remMins} د`
                : `In ${remHours > 0 ? `${remHours}h ` : ''}${remMins}m`}
            </div>
          </div>

          {/* 2-Column Split: 6 Prayer Times + Qibla Compass Dial */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
              {(['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const).map((k) => {
                const isNext = nextPrayer.key === k;
                return (
                  <div
                    key={k}
                    className={`rounded-xl border p-3.5 flex flex-col justify-between gap-1 ${
                      isNext
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 text-[var(--text-primary)]'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold ${
                        isNext ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {isAr ? PRAYER_NAMES[k].ar : PRAYER_NAMES[k].en}
                    </span>
                    <span className="text-base sm:text-lg font-bold tabular-nums">
                      {formatPrayerHour(prayerSchedule[k], isAr)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Qibla Compass Dial */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-5 flex flex-col items-center justify-center gap-3 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <Compass className="w-4 h-4" />
                <span>{isAr ? 'اتجاه القبلة نحو الكعبة المشرفة' : 'Qibla Direction to Kaaba'}</span>
              </div>

              <div className="relative w-36 h-36 rounded-full border-2 border-[var(--accent-gold-line)] bg-[var(--bg-surface)] flex items-center justify-center">
                <span className="absolute top-1.5 text-[10px] font-bold text-[var(--text-muted)]">
                  {isAr ? 'ش' : 'N'}
                </span>
                <span className="absolute bottom-1.5 text-[10px] font-bold text-[var(--text-muted)]">
                  {isAr ? 'ج' : 'S'}
                </span>
                <span className="absolute end-2 text-[10px] font-bold text-[var(--text-muted)]">
                  {isAr ? 'شر' : 'E'}
                </span>
                <span className="absolute start-2 text-[10px] font-bold text-[var(--text-muted)]">
                  {isAr ? 'غ' : 'W'}
                </span>

                {/* Qibla Pointer Needle */}
                <div
                  className="w-full h-full flex items-center justify-center transition-transform duration-500"
                  style={{ transform: `rotate(${qibla.bearingDeg}deg)` }}
                >
                  <div className="flex flex-col items-center -mt-10">
                    <div className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[16px] border-b-[var(--zahed-gold)]" />
                    <div className="w-1 h-8 bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] rounded-full" />
                  </div>
                </div>
                <div className="absolute w-3 h-3 rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)]" />
              </div>

              <div className="space-y-0.5 text-xs">
                <div className="font-bold text-[var(--text-primary)] tabular-nums">
                  {qibla.bearingDeg}° — {isAr ? qibla.directionAr : qibla.directionEn}
                </div>
                <div className="text-[var(--text-muted)] tabular-nums">
                  {isAr
                    ? `المسافة إلى مكة المكرمة: ${qibla.distanceKm.toLocaleString('ar-EG')} كم`
                    : `Distance to Makkah: ${qibla.distanceKm.toLocaleString()} km`}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
