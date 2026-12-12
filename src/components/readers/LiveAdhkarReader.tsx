import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Hand,
  ListChecks,
  LocateFixed,
  Palette,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Square,
  Sun,
  Trash2,
  Vibrate,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCALE_MAP, suggestLocaleFromCityId } from '../../i18n/languages';
import { useLiveCompass } from '../../hooks/useLiveCompass';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { formatDigits } from '../../lib/arabicDigits';
import {
  getTodayKey,
  loadDailyTasksState,
  saveDailyTasksState,
  type DailyTasksState,
  type DailyWorshipTask,
} from '../../lib/dailyTasksService';
import {
  CALC_METHODS,
  calculatePrayerTimesOffline,
  calculateQiblaBearing,
  calculateSunAzimuth,
  detectUserLocationSmart,
  formatPrayerHour,
  getNextPrayerCountdown,
  loadSavedPrayerLocation,
  PRAYER_CITIES,
  resolveActivePrayerContext,
  savePrayerLocation,
  type AsrSchoolId,
  type CalcMethodId,
  type SavedPrayerLocation,
} from '../../lib/prayerTimesService';
import {
  ADHAN_VOICES,
  cacheAdhanVoiceOffline,
  isAdhanCachedOffline,
  loadWorshipPrefs,
  playAdhanVoice,
  playBeadTick,
  playCompletionChime,
  playQiblaAlignedChime,
  saveWorshipPrefs,
  stopAdhanAudio,
  subscribeAdhanPlaying,
  triggerGentleVibration,
  unlockAudioContext,
  type AdhanVoiceId,
  type PrayerAlertKey,
  type WorshipPreferences,
} from '../../lib/worshipAudioEngine';
import {
  showSystemNotification,
  triggerDailyReflectionNotification,
} from '../WorshipGlobalScheduler';
import { openPermissionsSetupWizard } from '../WorshipOnboardingModal';
import { HijriCalendarWorkspace } from '../adhkar/HijriCalendarWorkspace';
import { ComprehensiveDuasWorkspace } from '../adhkar/ComprehensiveDuasWorkspace';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import {
  ADHKAR_OFFLINE_UI_COPY,
  clearAdhkarOfflinePack,
  loadAdhkarOfflinePackStatus,
  saveAdhkarAndSeasonsOfflineBundle,
  type AdhkarOfflinePackStatus,
} from '../../lib/adhkarOfflineService';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import {
  getOfflineSpeechSnapshot,
  setOfflineSpeechSpeed,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  type OfflineSpeechSnapshot,
} from '../../lib/offlineSpeechService';

type WorkspaceMode = 'adhkar' | 'duas' | 'tasbih' | 'tasks' | 'prayer' | 'hijri';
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

function todayKey(): string {
  return getTodayKey();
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

interface LiveAdhkarReaderProps {
  initialBranchId?: string;
}

export const LiveAdhkarReader: React.FC<LiveAdhkarReaderProps> = ({ initialBranchId }) => {
  const { lang, locale, setLocale, uiStrings, navigate } = useApp();
  const isAr = lang === 'ar';

  const resolveInitialMode = (branch?: string): WorkspaceMode => {
    if (branch === 'duas-mustajab' || branch === 'duas') return 'duas';
    if (branch === 'fasting' || branch === 'hijri') return 'hijri';
    if (branch === 'prayer') return 'prayer';
    if (branch === 'tasbih') return 'tasbih';
    if (branch === 'tasks') return 'tasks';
    return 'adhkar';
  };

  const [mode, setMode] = useState<WorkspaceMode>(() => resolveInitialMode(initialBranchId));
  useEffect(() => {
    if (initialBranchId) {
      setMode(resolveInitialMode(initialBranchId));
    }
  }, [initialBranchId]);
  const [category, setCategory] = useState<AdhkarCategory>('morning');
  const [counts, setCounts] = useState<Record<string, number>>(() => loadDailyAdhkarCounts());
  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() =>
    getOfflineSpeechSnapshot()
  );

  // Tactile Press-and-Release Color States (press -> highlight color, release -> revert)
  const [pressedDhikrId, setPressedDhikrId] = useState<string | null>(null);
  const [tasbihPressed, setTasbihPressed] = useState<boolean>(false);
  const [pressedTaskId, setPressedTaskId] = useState<string | null>(null);

  // Tasbih state
  const initTasbih = useMemo(() => loadDailyTasbihState(), []);
  const [tasbihFormulaId, setTasbihFormulaId] = useState<string>(initTasbih.formulaId);
  const [customDhikr, setCustomDhikr] = useState<string>('');
  const [tasbihTarget, setTasbihTarget] = useState<number>(initTasbih.target); // 0 = open
  const [tasbihCurrent, setTasbihCurrent] = useState<number>(initTasbih.current);
  const [tasbihTodayTotal, setTasbihTodayTotal] = useState<number>(initTasbih.todayTotal);

  // Daily Worship Tasks state
  const [tasksState, setTasksState] = useState<DailyTasksState>(() => loadDailyTasksState());
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskTime, setNewTaskTime] = useState<string>('');

  // Prayer Times & Location state (DST-aware, shared with global Adhan scheduler)
  const [prayerLoc, setPrayerLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsStatusMsg, setGpsStatusMsg] = useState<{
    tone: 'success' | 'error';
    text: string;
  } | null>(null);
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  // Live Qibla Compass (3 modes: Live Hardware Sensor | Astronomical Sun Qibla | Direct Touch Drag)
  const compass = useLiveCompass(mode === 'prayer');
  const [qiblaMode, setQiblaMode] = useState<'sensor' | 'sun' | 'manual'>('sensor');
  const [manualHeadingDeg, setManualHeadingDeg] = useState<number>(0);
  const dialRef = useRef<HTMLDivElement | null>(null);
  const draggingDialRef = useRef<{ active: boolean; startPointerAngle: number; startHeading: number }>({
    active: false,
    startPointerAngle: 0,
    startHeading: 0,
  });
  const wasAlignedRef = useRef<boolean>(false);

  // Adhan & Notification status
  const [adhanPlaying, setAdhanPlaying] = useState<boolean>(false);
  const [adhanCached, setAdhanCached] = useState<boolean>(false);
  const [cachingAdhan, setCachingAdhan] = useState<boolean>(false);
  const [adhanJustSaved, setAdhanJustSaved] = useState<boolean>(false);
  const [notifPerm, setNotifPerm] = useState<NotificationPermission | 'unsupported'>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission;
  });
  const [notifFeedback, setNotifFeedback] = useState<string | null>(null);

  // One-Tap Offline Bundle (Verified Adhkar + 12 Hijri Seasons + Active Adhan Voice)
  const [offlinePack, setOfflinePack] = useState<AdhkarOfflinePackStatus | null>(() =>
    loadAdhkarOfflinePackStatus()
  );
  const [savingOfflinePack, setSavingOfflinePack] = useState<boolean>(false);
  const [offlinePackJustSaved, setOfflinePackJustSaved] = useState<boolean>(false);
  const [dailyReflectionSent, setDailyReflectionSent] = useState<boolean>(false);
  const offlineCopy = ADHKAR_OFFLINE_UI_COPY[locale] || ADHKAR_OFFLINE_UI_COPY.ar;
  const dailyRemCopy = WORKSPACE_LOCALES[locale].dailyReminder;

  const updatePrefs = (updater: (prev: WorshipPreferences) => WorshipPreferences) => {
    setPrefs((prev) => {
      const next = updater(prev);
      saveWorshipPrefs(next);
      return next;
    });
  };

  const updateLocation = (updater: (prev: SavedPrayerLocation) => SavedPrayerLocation) => {
    setPrayerLoc((prev) => {
      const next = updater(prev);
      savePrayerLocation(next);
      return next;
    });
  };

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

  // Persist daily tasks
  useEffect(() => {
    saveDailyTasksState(tasksState);
  }, [tasksState]);

  // Subscribe to Adhan audio playing state & cross-component location/prefs updates
  useEffect(() => {
    const unsub = subscribeAdhanPlaying(setAdhanPlaying);
    const onLocChanged = () => setPrayerLoc(loadSavedPrayerLocation());
    const onPrefsChanged = () => {
      setPrefs(loadWorshipPrefs());
      if (typeof window !== 'undefined' && 'Notification' in window) {
        setNotifPerm(Notification.permission);
      }
    };
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    window.addEventListener('zahed:worship-prefs-changed', onPrefsChanged);
    return () => {
      unsub();
      window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
      window.removeEventListener('zahed:worship-prefs-changed', onPrefsChanged);
    };
  }, []);

  useEffect(() => {
    let active = true;
    isAdhanCachedOffline(prefs.adhanVoiceId).then((cached) => {
      if (active) setAdhanCached(cached);
    });
    return () => {
      active = false;
    };
  }, [prefs.adhanVoiceId]);

  // Live 1-second countdown tick while in Prayer Times view
  useEffect(() => {
    if (mode !== 'prayer') return;
    setNowTick(new Date());
    const id = window.setInterval(() => setNowTick(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  useEffect(() => {
    const unsub = subscribeOfflineSpeech(setSpeechSnap);
    return () => {
      unsub();
      stopOfflineSpeech();
    };
  }, []);

  const visibleItems = useMemo(
    () => VERIFIED_ADHKAR.filter((item) => item.category === category),
    [category]
  );

  const completedInCategory = useMemo(
    () => visibleItems.filter((it) => (counts[it.id] || 0) >= it.targetCount).length,
    [visibleItems, counts]
  );

  const incrementDhikr = (item: DhikrItem) => {
    unlockAudioContext();
    const cur = counts[item.id] || 0;
    if (cur >= item.targetCount) {
      if (prefs.soundEnabled) playBeadTick('soft');
      return;
    }
    const nextVal = cur + 1;
    const finished = nextVal >= item.targetCount;
    if (prefs.soundEnabled) {
      if (finished) playCompletionChime();
      else playBeadTick('bead');
    }
    triggerGentleVibration(prefs.vibrateEnabled, finished ? [25, 35, 25] : 15);
    setCounts((prev) => ({ ...prev, [item.id]: nextVal }));
  };

  const resetCategory = () => {
    if (prefs.soundEnabled) playBeadTick('soft');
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
      if (prefs.soundEnabled) playBeadTick('tap');
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  // Voice pronunciation is handled by SpeakArabicButton & offlineSpeechService

  const handleTapTasbih = () => {
    unlockAudioContext();
    const nextCount = tasbihCurrent + 1;
    const hitTarget = tasbihTarget > 0 && nextCount === tasbihTarget;
    if (prefs.soundEnabled) {
      if (hitTarget) playCompletionChime();
      else playBeadTick('bead');
    }
    triggerGentleVibration(prefs.vibrateEnabled, hitTarget ? [30, 40, 30] : 15);
    setTasbihCurrent(nextCount);
    setTasbihTodayTotal((t) => t + 1);
  };

  // Daily Tasks Actions
  const completedTasksCount = useMemo(
    () => tasksState.tasks.filter((t) => t.done).length,
    [tasksState.tasks]
  );

  const toggleTask = (taskId: string) => {
    unlockAudioContext();
    setTasksState((prev) => {
      const target = prev.tasks.find((t) => t.id === taskId);
      const becomingDone = target ? !target.done : false;
      const nextTasks = prev.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
      const allDone = nextTasks.length > 0 && nextTasks.every((t) => t.done);
      const today = todayKey();

      if (prefs.soundEnabled) {
        if (allDone || becomingDone) playCompletionChime();
        else playBeadTick('tap');
      }
      triggerGentleVibration(prefs.vibrateEnabled, allDone ? [25, 40, 25] : 14);

      let nextStreak = prev.streak;
      let nextLastDay = prev.lastCompletedDay;
      if (allDone && prev.lastCompletedDay !== today) {
        nextStreak = prev.streak + 1;
        nextLastDay = today;
      }

      return {
        ...prev,
        day: today,
        streak: nextStreak,
        lastCompletedDay: nextLastDay,
        tasks: nextTasks,
      };
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newTaskTitle.trim();
    if (!clean) return;
    unlockAudioContext();
    if (prefs.soundEnabled) playBeadTick('tap');
    const newItem: DailyWorshipTask = {
      id: `task_custom_${Date.now()}`,
      titleAr: clean,
      titleEn: clean,
      done: false,
      reminderTime: newTaskTime || undefined,
    };
    setTasksState((prev) => ({
      ...prev,
      tasks: [...prev.tasks, newItem],
    }));
    setNewTaskTitle('');
    setNewTaskTime('');
  };

  const handleDeleteTask = (taskId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (prefs.soundEnabled) playBeadTick('soft');
    setTasksState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  // Prayer Context & Astronomical Schedule (DST-aware)
  const prayerCtx = useMemo(
    () => resolveActivePrayerContext(prayerLoc, nowTick),
    [prayerLoc, nowTick]
  );

  const prayerSchedule = useMemo(
    () =>
      calculatePrayerTimesOffline(
        nowTick,
        prayerCtx.lat,
        prayerCtx.lng,
        prayerCtx.tzOffset,
        prayerCtx.method,
        prayerCtx.asrSchool
      ),
    [nowTick, prayerCtx]
  );

  const nextPrayer = useMemo(
    () => getNextPrayerCountdown(prayerSchedule, nowTick, prayerCtx.tzOffset),
    [prayerSchedule, nowTick, prayerCtx.tzOffset]
  );

  const qibla = useMemo(
    () => calculateQiblaBearing(prayerCtx.lat, prayerCtx.lng),
    [prayerCtx.lat, prayerCtx.lng]
  );

  const sunPos = useMemo(
    () => calculateSunAzimuth(nowTick, prayerCtx.lat, prayerCtx.lng),
    [nowTick, prayerCtx.lat, prayerCtx.lng]
  );

  // Live Qibla Alignment Calculation across all 3 modes
  const isSensorUnavailable =
    compass.status === 'unsupported' || compass.status === 'iframe_blocked';
  const effectiveQiblaMode: 'sensor' | 'sun' | 'manual' =
    qiblaMode === 'sensor' && isSensorUnavailable && compass.heading === null ? 'manual' : qiblaMode;

  const activeHeading =
    effectiveQiblaMode === 'sun'
      ? sunPos.azimuthDeg
      : effectiveQiblaMode === 'sensor' && compass.status === 'active' && compass.heading !== null
        ? compass.heading
        : manualHeadingDeg;

  const visualHeading =
    effectiveQiblaMode === 'sun'
      ? sunPos.azimuthDeg
      : effectiveQiblaMode === 'sensor' && compass.status === 'active' && compass.heading !== null
        ? compass.continuousHeading
        : manualHeadingDeg;

  const qiblaRelativeDeg = ((qibla.bearingDeg - activeHeading + 540) % 360) - 180;
  const isCompassInteractive =
    effectiveQiblaMode === 'manual' ||
    (effectiveQiblaMode === 'sensor' && compass.status === 'active' && compass.heading !== null);
  const isQiblaAligned = isCompassInteractive && Math.abs(qiblaRelativeDeg) <= 8;

  // Direct finger/mouse touch-drag rotation on the circular compass dial
  const getPointerAngleDeg = (clientX: number, clientY: number): number => {
    const el = dialRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handleDialPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (effectiveQiblaMode === 'sun') return;
    if (effectiveQiblaMode === 'sensor' && compass.status === 'active') return;
    unlockAudioContext();
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingDialRef.current = {
      active: true,
      startPointerAngle: getPointerAngleDeg(e.clientX, e.clientY),
      startHeading: manualHeadingDeg,
    };
  };

  const handleDialPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingDialRef.current.active) return;
    const curAngle = getPointerAngleDeg(e.clientX, e.clientY);
    const delta = curAngle - draggingDialRef.current.startPointerAngle;
    // Rotating the dial clockwise means device heading turns counter-clockwise
    const nextHeading = (((draggingDialRef.current.startHeading - delta) % 360) + 360) % 360;
    setManualHeadingDeg(Math.round(nextHeading));
  };

  const handleDialPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingDialRef.current.active) return;
    draggingDialRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Trigger a single gentle chime + haptic pulse whenever the phone locks onto the Qibla direction
  useEffect(() => {
    if (mode !== 'prayer') {
      wasAlignedRef.current = false;
      return;
    }
    if (isQiblaAligned && !wasAlignedRef.current) {
      wasAlignedRef.current = true;
      if (prefs.soundEnabled) playQiblaAlignedChime();
      triggerGentleVibration(prefs.vibrateEnabled, [20, 35, 25]);
    } else if (!isQiblaAligned && Math.abs(qiblaRelativeDeg) > 14) {
      wasAlignedRef.current = false;
    }
  }, [isQiblaAligned, qiblaRelativeDeg, mode, prefs.soundEnabled, prefs.vibrateEnabled]);

  const handleUseMyLocation = async () => {
    unlockAudioContext();
    setGpsLoading(true);
    setGpsStatusMsg(null);
    try {
      const result = await detectUserLocationSmart(prayerLoc);
      updateLocation(() => result.location);
      if (prefs.soundEnabled) playCompletionChime();
      triggerGentleVibration(prefs.vibrateEnabled, 18);
      setGpsStatusMsg({
        tone: 'success',
        text: isAr ? result.noteAr : result.noteEn,
      });
    } catch {
      setGpsStatusMsg({
        tone: 'error',
        text: isAr
          ? 'تعذّر تحديد الموقع حالياً. يمكنك اختيار مدينتك من القائمة المنسدلة.'
          : 'Could not detect location right now. Please select your city from the list.',
      });
    } finally {
      setGpsLoading(false);
    }
  };

  const handleRequestNotifications = async () => {
    unlockAudioContext();
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifPerm('unsupported');
      setNotifFeedback(
        isAr ? 'هذا المتصفح لا يدعم الإشعارات.' : 'Notifications are not supported in this browser.'
      );
      return;
    }
    try {
      const res = await Notification.requestPermission();
      setNotifPerm(res);
      if (res === 'granted') {
        if (prefs.soundEnabled) playCompletionChime();
        setNotifFeedback(
          isAr ? 'تم تفعيل الإشعارات بنجاح ✓' : 'Notifications enabled successfully ✓'
        );
        await showSystemNotification(
          isAr ? 'تم تفعيل تنبيهات الزاهد' : 'Al-Zahid Alerts Enabled',
          isAr
            ? 'ستصلك تنبيهات الأذان ومهامك اليومية في موعدها بإذن الله.'
            : 'You will receive Prayer Adhan and daily task alerts on time.',
          'zahed-notif-welcome'
        );
      } else {
        setNotifFeedback(
          isAr
            ? 'تم رفض إذن الإشعارات من المتصفح — يمكنك تفعيلها من إعدادات الموقع.'
            : 'Notification permission denied — enable it from browser site settings.'
        );
      }
    } catch {
      setNotifFeedback(isAr ? 'تعذّر طلب إذن الإشعارات.' : 'Could not request notification permission.');
    }
  };

  const handleTestAdhan = async () => {
    unlockAudioContext();
    if (adhanPlaying) {
      stopAdhanAudio();
      return;
    }
    await playAdhanVoice(prefs.adhanVoiceId);
  };

  const handleCacheAdhan = async () => {
    setCachingAdhan(true);
    const ok = await cacheAdhanVoiceOffline(prefs.adhanVoiceId);
    setAdhanCached(ok);
    setCachingAdhan(false);
    if (ok) {
      setAdhanJustSaved(true);
      if (prefs.soundEnabled) playCompletionChime();
      setTimeout(() => setAdhanJustSaved(false), 3200);
    }
  };

  const handleSaveOfflinePack = async () => {
    setSavingOfflinePack(true);
    try {
      const result = await saveAdhkarAndSeasonsOfflineBundle(VERIFIED_ADHKAR, prefs.adhanVoiceId);
      setOfflinePack(result);
      if (result.adhanCached) setAdhanCached(true);
      setOfflinePackJustSaved(true);
      if (prefs.soundEnabled) playCompletionChime();
      window.setTimeout(() => setOfflinePackJustSaved(false), 2600);
    } finally {
      setSavingOfflinePack(false);
    }
  };

  const handleClearOfflinePack = async () => {
    await clearAdhkarOfflinePack();
    setOfflinePack(null);
  };

  const activeTasbihFormula =
    TASBIH_FORMULAS.find((f) => f.id === tasbihFormulaId) || TASBIH_FORMULAS[0];
  const tasbihProgressPct =
    tasbihTarget > 0 ? Math.min(100, Math.round((tasbihCurrent / tasbihTarget) * 100)) : 100;

  const canSpeak = speechSnap.supported;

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

  const remHours = Math.floor(nextPrayer.remainingSeconds / 3600);
  const remMins = Math.floor((nextPrayer.remainingSeconds % 3600) / 60);
  const remSecs = nextPrayer.remainingSeconds % 60;
  const countdownClock = `${String(remHours).padStart(2, '0')}:${String(remMins).padStart(2, '0')}:${String(remSecs).padStart(2, '0')}`;

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* =================================================================
          HEADER & 4-MODE SEGMENTED SWITCHER + SOUND/HAPTIC CONTROLS
          ================================================================= */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'يعمل أوفلاين بالكامل — حفظ تلقائي للورد والمهام والأذان'
                  : '100% Offline Ready — Daily Worship, Tasks & Adhan'}
              </span>
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5">
              {isAr ? 'حصن المسلم والسبحة والمهام ومواقيت الصلاة' : 'Adhkar, Tasbih, Tasks & Prayer'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Sound Click Toggle ("صوت التكات") */}
            <button
              type="button"
              onClick={() => {
                unlockAudioContext();
                const nextSound = !prefs.soundEnabled;
                updatePrefs((p) => ({ ...p, soundEnabled: nextSound }));
                if (nextSound) playBeadTick('bead');
              }}
              title={isAr ? 'تفعيل أو كتم صوت التكات' : 'Toggle click sounds'}
              className={`h-9 px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                prefs.soundEnabled
                  ? 'border-[var(--zahed-gold)]/70 bg-white/10 text-[var(--zahed-gold)]'
                  : 'border-white/20 text-white/60'
              }`}
            >
              {prefs.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>
                {prefs.soundEnabled
                  ? isAr
                    ? 'صوت التكات'
                    : 'Clicks On'
                  : isAr
                    ? 'صامت'
                    : 'Muted'}
              </span>
            </button>

            {/* Haptic Vibration Toggle */}
            <button
              type="button"
              onClick={() => {
                const nextVib = !prefs.vibrateEnabled;
                updatePrefs((p) => ({ ...p, vibrateEnabled: nextVib }));
                if (nextVib) triggerGentleVibration(true, 18);
              }}
              title={isAr ? 'تفعيل أو إيقاف الاهتزاز' : 'Toggle haptic vibration'}
              className={`h-9 px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                prefs.vibrateEnabled
                  ? 'border-[var(--zahed-gold)]/70 bg-white/10 text-[var(--zahed-gold)]'
                  : 'border-white/20 text-white/60'
              }`}
            >
              <Vibrate className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {prefs.vibrateEnabled
                  ? isAr
                    ? 'اهتزاز'
                    : 'Haptic'
                  : isAr
                    ? 'بلا اهتزاز'
                    : 'No Haptic'}
              </span>
            </button>
          </div>
        </div>

        {/* Clean 6-Tab Switcher (Adhkar | Comprehensive Duas | Tasbih | Daily Tasks | Prayer & Qibla | Hijri) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 p-1 rounded-xl bg-black/25">
          {[
            { id: 'adhkar' as WorkspaceMode, ar: 'الأذكار والرقية', en: 'Adhkar' },
            { id: 'duas' as WorkspaceMode, ar: 'الدعاء المستجاب', en: 'Authentic Duas' },
            { id: 'tasbih' as WorkspaceMode, ar: 'السبحة', en: 'Tasbih' },
            { id: 'tasks' as WorkspaceMode, ar: 'مهامي اليومية', en: 'Daily Tasks' },
            { id: 'prayer' as WorkspaceMode, ar: 'الصلاة والقبلة', en: 'Prayer & Qibla' },
            { id: 'hijri' as WorkspaceMode, ar: 'التقويم والصيام', en: 'Hijri & Fasting' },
          ].map((tabItem) => (
            <button
              key={tabItem.id}
              type="button"
              data-no-global-tick="true"
              onClick={() => {
                unlockAudioContext();
                if (prefs.soundEnabled) playBeadTick('soft');
                setMode(tabItem.id);
              }}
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

        {/* One-Tap Offline Pack Strip (Adhkar + Duas + 12 Hijri Seasons + Selected Adhan Voice) */}
        <div className="rounded-xl border border-white/15 bg-black/20 p-3.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="text-xs sm:text-sm font-bold text-[var(--zahed-gold)] leading-snug">
              {offlineCopy.title}
            </div>
            <p className="text-xs text-[var(--zahed-ivory)]/85 leading-relaxed">
              {offlinePack
                ? offlineCopy.readySummary(
                    offlinePack.adhkarCount,
                    offlinePack.seasonsCount,
                    Math.max(1, Math.round(offlinePack.bytes / 1024)),
                    offlinePack.adhanCached
                  )
                : offlineCopy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              disabled={savingOfflinePack}
              onClick={handleSaveOfflinePack}
              className={`flex-1 sm:flex-initial min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all disabled:opacity-60 ${
                offlinePackJustSaved
                  ? 'bg-emerald-600 text-white shadow-md scale-[1.02]'
                  : offlinePack
                    ? 'bg-white/15 text-[var(--zahed-ivory)] hover:bg-white/25 border border-white/20'
                    : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95'
              }`}
            >
              {offlinePackJustSaved ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{offlineCopy.savedToast}</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {savingOfflinePack
                      ? offlineCopy.savingBtn
                      : offlinePack
                        ? offlineCopy.refreshBtn
                        : offlineCopy.saveBtn}
                  </span>
                </>
              )}
            </button>

            {offlinePack && (
              <button
                type="button"
                onClick={handleClearOfflinePack}
                title={offlineCopy.clearBtn}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 text-xs font-semibold text-white/85 cursor-pointer"
              >
                {offlineCopy.clearBtn}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* =================================================================
          MODE 1: VERIFIED ADHKAR & RUQYAH (Press-Color Highlight + Bead Click)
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

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 text-xs">
              <span className="font-semibold text-[var(--text-secondary)] tabular-nums">
                {isAr
                  ? `أتممت ${formatDigits(completedInCategory, true)} من ${formatDigits(visibleItems.length, true)}`
                  : `Completed ${completedInCategory} of ${visibleItems.length}`}
              </span>
              {canSpeak && (
                <button
                  type="button"
                  onClick={() =>
                    setOfflineSpeechSpeed(speechSnap.speed === 'slow' ? 'normal' : 'slow')
                  }
                  className="h-9 px-3 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] font-bold whitespace-nowrap cursor-pointer transition-colors"
                >
                  {speechSnap.speed === 'slow'
                    ? isAr
                      ? 'النطق: بطيء للتعلم'
                      : 'Voice: Slow'
                    : isAr
                      ? 'النطق: عادي'
                      : 'Voice: Normal'}
                </button>
              )}
              <button
                type="button"
                onClick={resetCategory}
                className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] active:bg-[var(--zahed-gold)]/20 inline-flex items-center gap-1.5 font-semibold cursor-pointer transition-colors"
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
              const isPressed = pressedDhikrId === item.id;

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onPointerDown={() => setPressedDhikrId(item.id)}
                  onPointerUp={() => setPressedDhikrId(null)}
                  onPointerLeave={() => setPressedDhikrId(null)}
                  onPointerCancel={() => setPressedDhikrId(null)}
                  onClick={() => incrementDhikr(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      incrementDhikr(item);
                    }
                  }}
                  className={`text-start rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-100 cursor-pointer select-none ${
                    isPressed
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/25 dark:bg-[var(--zahed-gold)]/20 ring-2 ring-[var(--zahed-gold)]/50 scale-[0.985]'
                      : done
                        ? 'border-emerald-500/50 bg-emerald-500/5'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top Action Toolbar & Source (Before Reading Text) */}
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                      <span className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1 min-w-0">
                        <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                        <span className="truncate">{isAr ? item.sourceAr : item.sourceEn}</span>
                      </span>

                      <div className="flex items-center gap-1 shrink-0">
                        <SpeakArabicButton
                          id={`dhikr_${item.id}`}
                          textAr={item.textAr}
                          noRobotFallback
                          compact
                        />
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => handleCopyDhikr(item, e)}
                          aria-label={isAr ? 'نسخ' : 'Copy'}
                          className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] active:bg-[var(--zahed-gold)]/30 inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          {copiedId === item.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            const catLabel = ADHKAR_CATEGORIES.find((c) => c.id === item.category);
                            queueStudioCardAndNavigate(
                              {
                                kicker: isAr
                                  ? catLabel?.ar || 'من الأذكار المأثورة'
                                  : catLabel?.en || 'Authentic Dhikr',
                                mainText: isAr ? item.textAr : item.textEn,
                                source: isAr ? item.sourceAr : item.sourceEn,
                                isQuranText: item.id === 'ayat_kursi_m' || item.id === 'ruqyah_fatiha',
                              },
                              navigate
                            );
                          }}
                          title={isAr ? 'صمّم الذكر كبطاقة في الاستوديو' : 'Design as Card in Studio'}
                          aria-label={isAr ? 'صمّم كبطاقة' : 'Design as Card'}
                          className="w-8 h-8 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[var(--accent-secondary)] inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Palette className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p
                      className={
                        isAr
                          ? 'font-scripture text-xl sm:text-2xl text-[var(--text-primary)] leading-[2.05]'
                          : 'text-sm sm:text-base text-[var(--text-primary)] leading-relaxed'
                      }
                    >
                      {isAr ? item.textAr : item.textEn}
                    </p>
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
                        {formatDigits(cur, isAr)} / {formatDigits(item.targetCount, isAr)}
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
          MODE 2: SMART ELECTRONIC TASBIH (Press-Color Ring + Realistic Bead Click)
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

          {/* Active Dhikr Text + Press-Color Luminous Tap Ring */}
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
              onPointerDown={() => setTasbihPressed(true)}
              onPointerUp={() => setTasbihPressed(false)}
              onPointerLeave={() => setTasbihPressed(false)}
              onPointerCancel={() => setTasbihPressed(false)}
              onClick={handleTapTasbih}
              aria-label={isAr ? 'اضغط للتسبيح' : 'Tap to count Tasbih'}
              className={`relative w-52 h-52 sm:w-60 sm:h-60 rounded-full flex flex-col items-center justify-center border-2 transition-all duration-100 cursor-pointer select-none ${
                tasbihPressed
                  ? 'bg-[var(--zahed-gold)] border-[var(--zahed-gold)] text-[var(--zahed-midnight)] scale-95 shadow-2xl ring-8 ring-[var(--zahed-gold)]/30'
                  : 'bg-[var(--bg-canvas)] border-[var(--accent-gold-line)] shadow-lg'
              }`}
            >
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className={tasbihPressed ? 'text-black/15' : 'text-[var(--border-hairline)]'}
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
                    tasbihPressed
                      ? 'text-[var(--zahed-petrol)] transition-all duration-100'
                      : tasbihTarget > 0 && tasbihCurrent >= tasbihTarget
                        ? 'text-emerald-600 transition-all duration-200'
                        : 'text-[var(--zahed-gold)] transition-all duration-200'
                  }
                />
              </svg>

              <span
                className={`text-4xl sm:text-5xl font-bold tabular-nums transition-colors ${
                  tasbihPressed
                    ? 'text-[var(--zahed-midnight)]'
                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                }`}
              >
                {tasbihCurrent}
              </span>
              {tasbihTarget > 0 && (
                <span
                  className={`text-xs font-semibold tabular-nums mt-1 ${
                    tasbihPressed ? 'text-[var(--zahed-midnight)]/80' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {isAr ? `من ${tasbihTarget}` : `of ${tasbihTarget}`}
                </span>
              )}
              <span
                className={`text-[11px] font-bold mt-2 ${
                  tasbihPressed ? 'text-[var(--zahed-midnight)]' : 'text-[var(--accent-secondary)]'
                }`}
              >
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
                onClick={() => {
                  if (prefs.soundEnabled) playBeadTick('soft');
                  setTasbihCurrent(0);
                }}
                className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] active:bg-[var(--zahed-gold)]/20 inline-flex items-center gap-1.5 font-semibold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'تصفير الدورة' : 'Reset'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          MODE 3: DAILY WORSHIP TASKS & REMINDERS ("مهامي اليومية")
          ================================================================= */}
      {mode === 'tasks' && (
        <div className="p-4 sm:p-6 space-y-5">
          {/* Progress & Streak Summary */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ListChecks className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  {isAr
                    ? `أنجزت ${completedTasksCount} من ${tasksState.tasks.length} مهام اليوم`
                    : `Completed ${completedTasksCount} of ${tasksState.tasks.length} tasks today`}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {isAr
                    ? 'تتجدد القائمة تلقائياً كل يوم جديد مع حفظ سلسلة التزامك'
                    : 'Resets automatically each morning while keeping your streak'}
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] text-xs font-bold tabular-nums">
              <Flame className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `سلسلة الالتزام: ${tasksState.streak} يوم`
                  : `Streak: ${tasksState.streak} days`}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2.5 w-full rounded-full bg-[var(--border-hairline)] overflow-hidden">
            <div
              className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
              style={{
                width: `${
                  tasksState.tasks.length > 0
                    ? Math.round((completedTasksCount / tasksState.tasks.length) * 100)
                    : 0
                }%`,
              }}
            />
          </div>

          {/* Add New Custom Task + Optional Reminder Time */}
          <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder={
                isAr ? 'أضف مهمة يومية جديدة (مثلاً: قراءة سورة الملك)...' : 'Add a daily task...'
              }
              className="flex-1 h-11 px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={newTaskTime}
                onChange={(e) => setNewTaskTime(e.target.value)}
                aria-label={isAr ? 'وقت التذكير (اختياري)' : 'Reminder time (optional)'}
                title={isAr ? 'وقت التذكير (اختياري)' : 'Reminder time (optional)'}
                className="h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]"
              />
              <button
                type="submit"
                disabled={!newTaskTitle.trim()}
                className="h-11 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] active:opacity-85 disabled:opacity-45 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>{isAr ? 'إضافة' : 'Add'}</span>
              </button>
            </div>
          </form>

          {/* Interactive Tasks Checklist (Press-Color Highlight + Tick Sound) */}
          <div className="space-y-2.5">
            {tasksState.tasks.map((task) => {
              const isPressed = pressedTaskId === task.id;
              return (
                <div
                  key={task.id}
                  role="button"
                  tabIndex={0}
                  onPointerDown={() => setPressedTaskId(task.id)}
                  onPointerUp={() => setPressedTaskId(null)}
                  onPointerLeave={() => setPressedTaskId(null)}
                  onPointerCancel={() => setPressedTaskId(null)}
                  onClick={() => toggleTask(task.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleTask(task.id);
                    }
                  }}
                  className={`rounded-xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-all duration-100 cursor-pointer select-none ${
                    isPressed
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/25 scale-[0.99]'
                      : task.done
                        ? 'border-emerald-500/50 bg-emerald-500/5'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-lg border-2 inline-flex items-center justify-center shrink-0 transition-colors ${
                        task.done
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      {task.done && <Check className="w-4 h-4" />}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-bold leading-snug ${
                          task.done
                            ? 'line-through text-[var(--text-muted)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {isAr ? task.titleAr : task.titleEn || task.titleAr}
                      </div>
                      {task.reminderTime && (
                        <div className="text-[11px] text-[var(--accent-secondary)] inline-flex items-center gap-1 mt-0.5 tabular-nums">
                          <Bell className="w-3 h-3" />
                          <span>
                            {isAr ? `تذكير الساعة ${task.reminderTime}` : `Reminder at ${task.reminderTime}`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => handleDeleteTask(task.id, e)}
                    aria-label={isAr ? 'حذف المهمة' : 'Delete task'}
                    className="w-8 h-8 rounded-lg hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-500 inline-flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================
          MODE 4: ACCURATE DST PRAYER TIMES, LIVE QIBLA COMPASS & ADHAN
          ================================================================= */}
      {mode === 'prayer' && (
        <div className="p-4 sm:p-6 space-y-5">
          {/* City Picker + GPS + Calculation Method + Asr School */}
          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <select
                value={prayerLoc.customGps ? 'gps' : prayerLoc.cityId}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'gps') return;
                  updateLocation((prev) => ({ ...prev, cityId: val, customGps: null }));
                }}
                aria-label={isAr ? 'اختر المدينة' : 'Select City'}
                className="flex-1 h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)]"
              >
                {prayerLoc.customGps && (
                  <option value="gps">
                    {isAr ? prayerCtx.cityLabelAr : prayerCtx.cityLabelEn}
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
                className="h-11 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] active:opacity-85 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 shrink-0"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <select
                value={prayerLoc.methodOverride}
                onChange={(e) =>
                  updateLocation((prev) => ({
                    ...prev,
                    methodOverride: e.target.value as CalcMethodId | 'auto',
                  }))
                }
                aria-label={isAr ? 'طريقة الحساب' : 'Calculation Method'}
                className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)]"
              >
                <option value="auto">
                  {isAr ? 'طريقة الحساب: تلقائية حسب المدينة' : 'Method: Auto by City'}
                </option>
                {CALC_METHODS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {isAr ? m.ar : m.en}
                  </option>
                ))}
              </select>

              <select
                value={prayerLoc.asrSchool}
                onChange={(e) =>
                  updateLocation((prev) => ({
                    ...prev,
                    asrSchool: e.target.value as AsrSchoolId,
                  }))
                }
                aria-label={isAr ? 'مذهب صلاة العصر' : 'Asr School'}
                className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)]"
              >
                <option value="standard">
                  {isAr ? 'العصر: الجمهور (الشافعي والمالكي والحنبلي)' : 'Asr: Standard (Shafi’i / Majority)'}
                </option>
                <option value="hanafi">{isAr ? 'العصر: المذهب الحنفي' : 'Asr: Hanafi School'}</option>
              </select>
            </div>
          </div>

          {gpsStatusMsg && (
            <p
              className={`text-xs font-semibold ${
                gpsStatusMsg.tone === 'success'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-[var(--status-alert)]'
              }`}
            >
              {gpsStatusMsg.text}
            </p>
          )}

          {/* Optional Country/City-Linked Language Quick Switch (Keeps Arabic Default Unless User Taps) */}
          {(() => {
            const suggested = suggestLocaleFromCityId(prayerLoc.cityId);
            if (suggested === locale || suggested === 'ar') return null;
            const locDef = LOCALE_MAP[suggested];
            return (
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Globe className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                  <span>
                    {isAr
                      ? `متاح عرض الموسوعة والترجمة المعتمدة للقرآن بـ ${locDef.arabicName} (${locDef.nativeName}):`
                      : `Certified Quran translation & UI available in ${locDef.nativeName}:`}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setLocale(suggested)}
                  className="h-7 px-2.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>{locDef.flag}</span>
                  <span>{locDef.nativeName}</span>
                </button>
              </div>
            );
          })()}

          {/* Next Prayer Live 1-Second Countdown */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">
                  {isAr ? 'الصلاة القادمة' : 'Next Prayer'} ·{' '}
                  <span className="tabular-nums">
                    UTC{prayerCtx.tzOffset >= 0 ? `+${prayerCtx.tzOffset}` : prayerCtx.tzOffset}
                  </span>
                </div>
                <div className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                  {isAr ? PRAYER_NAMES[nextPrayer.key].ar : PRAYER_NAMES[nextPrayer.key].en} —{' '}
                  <span className="tabular-nums">
                    {formatPrayerHour(prayerSchedule[nextPrayer.key], isAr)}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-sm sm:text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
              {isAr ? `متبقي ${countdownClock}` : `In ${countdownClock}`}
            </div>
          </div>

          {/* 2-Column Split: 6 Prayer Times + Live Tilt-Compensated Qibla Compass */}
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

            {/* 3-MODE BULLETPROOF QIBLA COMPASS (LIVE SENSOR + ASTRONOMICAL SUN + TOUCH DRAG) */}
            <div
              className={`rounded-2xl border p-4 sm:p-5 flex flex-col items-center justify-center gap-3 text-center transition-colors duration-300 ${
                isQiblaAligned
                  ? 'border-emerald-500 bg-emerald-500/10'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
              }`}
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <Compass className="w-4 h-4" />
                <span>{isAr ? 'تحديد اتجاه القبلة نحو الكعبة المشرفة' : 'Qibla Finder to Holy Kaaba'}</span>
              </div>

              {/* 3-Mode Selector: Live Sensor | Sun-Direction (Works Everywhere!) | Touch Drag */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] w-full max-w-xs">
                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    setQiblaMode('sensor');
                    if (compass.status !== 'active') {
                      compass.requestCompassPermission();
                    }
                  }}
                  className={`h-8 px-1.5 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                    qiblaMode === 'sensor'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Compass className="w-3 h-3 shrink-0" />
                  <span className="truncate">{isAr ? 'الحساس' : 'Sensor'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    if (prefs.soundEnabled) playBeadTick('soft');
                    setQiblaMode('sun');
                  }}
                  className={`h-8 px-1.5 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                    qiblaMode === 'sun'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Sun className="w-3 h-3 shrink-0" />
                  <span className="truncate">{isAr ? 'بالشمس' : 'By Sun'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    if (prefs.soundEnabled) playBeadTick('soft');
                    setQiblaMode('manual');
                  }}
                  className={`h-8 px-1.5 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                    qiblaMode === 'manual'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Hand className="w-3 h-3 shrink-0" />
                  <span className="truncate">{isAr ? 'باللمس' : 'Touch'}</span>
                </button>
              </div>

              {/* Fixed Top Phone-Direction Marker (Shows Sun icon in Sun Mode) */}
              <div className="relative pt-4">
                {effectiveQiblaMode === 'sun' ? (
                  <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/60 text-[10px] font-extrabold text-amber-600 dark:text-amber-400 whitespace-nowrap">
                    <Sun className="w-3 h-3" />
                    <span>{isAr ? 'وجّه للشمس' : 'Aim at Sun'}</span>
                  </div>
                ) : (
                  <div
                    className={`absolute top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[10px] ${
                      isQiblaAligned ? 'border-t-emerald-500' : 'border-t-[var(--zahed-gold)]'
                    }`}
                  />
                )}

                <div
                  ref={dialRef}
                  onPointerDown={handleDialPointerDown}
                  onPointerMove={handleDialPointerMove}
                  onPointerUp={handleDialPointerUp}
                  onPointerCancel={handleDialPointerUp}
                  className={`relative w-44 h-44 rounded-full border-4 bg-[var(--bg-surface)] flex items-center justify-center shadow-inner transition-colors duration-300 select-none ${
                    effectiveQiblaMode === 'manual' ? 'touch-none cursor-grab active:cursor-grabbing' : ''
                  } ${
                    isQiblaAligned
                      ? 'border-emerald-500 ring-4 ring-emerald-500/25'
                      : 'border-[var(--accent-gold-line)]'
                  }`}
                >
                  {/* Rotating Compass Rose (rotates opposite activeHeading so North tracks True North) */}
                  <div
                    className="absolute inset-0 rounded-full transition-transform duration-150 ease-out pointer-events-none"
                    style={{ transform: `rotate(${-visualHeading}deg)` }}
                  >
                    <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[11px] font-extrabold text-red-500">
                      {isAr ? 'ش' : 'N'}
                    </span>
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[var(--text-muted)]">
                      {isAr ? 'ج' : 'S'}
                    </span>
                    <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[var(--text-muted)]">
                      {isAr ? 'شر' : 'E'}
                    </span>
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[var(--text-muted)]">
                      {isAr ? 'غ' : 'W'}
                    </span>

                    {/* Live Sun Marker on the Dial Ring (always visible during daytime) */}
                    {sunPos.isDaytime && (
                      <div
                        className="absolute inset-0"
                        style={{ transform: `rotate(${sunPos.azimuthDeg}deg)` }}
                      >
                        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-amber-400/25 border border-amber-500 flex items-center justify-center text-[10px]">
                          ☀
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Live Kaaba / Qibla Pointer Needle */}
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-transform duration-150 ease-out pointer-events-none"
                    style={{ transform: `rotate(${qibla.bearingDeg - visualHeading}deg)` }}
                  >
                    <div className="flex flex-col items-center -mt-12">
                      <div
                        className={`w-4 h-4 rounded-sm border flex items-center justify-center text-[9px] font-bold mb-0.5 ${
                          isQiblaAligned
                            ? 'bg-emerald-600 border-emerald-300 text-white'
                            : 'bg-[var(--zahed-midnight)] border-[var(--zahed-gold)] text-[var(--zahed-gold)]'
                        }`}
                      >
                        🕋
                      </div>
                      <div
                        className={`w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[14px] ${
                          isQiblaAligned ? 'border-b-emerald-500' : 'border-b-[var(--zahed-gold)]'
                        }`}
                      />
                      <div
                        className={`w-1.5 h-10 rounded-full ${
                          isQiblaAligned
                            ? 'bg-emerald-500'
                            : 'bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)]'
                        }`}
                      />
                    </div>
                  </div>

                  <div
                    className={`relative z-10 w-3.5 h-3.5 rounded-full border-2 border-[var(--bg-surface)] pointer-events-none ${
                      isQiblaAligned
                        ? 'bg-emerald-500'
                        : 'bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)]'
                    }`}
                  />
                </div>
              </div>

              {/* Mode-Specific Live Guidance */}
              <div className="space-y-2 w-full">
                {/* SUN MODE GUIDANCE (100% Accurate Anywhere, Zero Sensor Required!) */}
                {effectiveQiblaMode === 'sun' && (
                  <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 space-y-1.5 text-center max-w-xs mx-auto">
                    {sunPos.isDaytime ? (
                      <>
                        <p className="text-xs font-bold text-[var(--text-primary)] leading-relaxed">
                          {isAr
                            ? 'وجّه أعلى الهاتف نحو الشمس الآن ← السهم الذهبي يشير مباشرة إلى الكعبة المشرفة ✓'
                            : 'Point top of phone toward the real Sun now → Golden arrow points directly to Kaaba ✓'}
                        </p>
                        <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
                          {isAr
                            ? `موقع الشمس الآن: ${sunPos.azimuthDeg}° (${sunPos.directionAr}) · الكعبة ${
                                qiblaRelativeDeg >= 0
                                  ? `يمين الشمس بـ ${Math.round(Math.abs(qiblaRelativeDeg))}°`
                                  : `يسار الشمس بـ ${Math.round(Math.abs(qiblaRelativeDeg))}°`
                              }`
                            : `Sun now: ${sunPos.azimuthDeg}° (${sunPos.directionEn}) · Kaaba is ${Math.round(Math.abs(qiblaRelativeDeg))}° ${
                                qiblaRelativeDeg >= 0 ? 'right' : 'left'
                              } of Sun`}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-[var(--text-primary)]">
                          {isAr
                            ? 'الشمس غابت الآن (وقت ليل) — تعمل طريقة الشمس من الشروق حتى الغروب.'
                            : 'It is nighttime — Sun-Qibla mode works from sunrise to sunset.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setQiblaMode('manual')}
                          className="h-8 px-3 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-[11px] font-bold cursor-pointer"
                        >
                          {isAr ? 'استخدم التدوير باللمس الآن' : 'Switch to Touch Mode'}
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* SENSOR MODE PERMISSION & LIVE COACHING */}
                {qiblaMode === 'sensor' && compass.status === 'needs_permission' && (
                  <button
                    type="button"
                    onClick={() => {
                      unlockAudioContext();
                      compass.requestCompassPermission();
                    }}
                    className="h-9 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
                  >
                    {isAr ? 'تفعيل حركة البوصلة الحية' : 'Enable Live Compass Sensor'}
                  </button>
                )}

                {qiblaMode === 'sensor' && compass.status === 'denied' && (
                  <p className="text-[11px] text-[var(--status-alert)]">
                    {isAr
                      ? 'تم رفض إذن الحساس — يمكنك استخدام «بالشمس» (دقيق ١٠٠٪ بدون حساس) أو «باللمس».'
                      : 'Sensor denied — use “By Sun” (100% accurate without sensor) or “Touch”.'}
                  </p>
                )}

                {effectiveQiblaMode !== 'sun' && isCompassInteractive && (
                  <div
                    className={`text-xs font-bold ${
                      isQiblaAligned
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    }`}
                  >
                    {isQiblaAligned
                      ? isAr
                        ? 'أنت الآن باتجاه القبلة تماماً ✓'
                        : 'Aligned with the Qibla ✓'
                      : qiblaRelativeDeg > 0
                        ? isAr
                          ? `در يميناً ${Math.round(Math.abs(qiblaRelativeDeg))}° ↻`
                          : `Turn right ${Math.round(Math.abs(qiblaRelativeDeg))}° ↻`
                        : isAr
                          ? `در يساراً ${Math.round(Math.abs(qiblaRelativeDeg))}° ↺`
                          : `Turn left ${Math.round(Math.abs(qiblaRelativeDeg))}° ↺`}
                  </div>
                )}

                {qiblaMode === 'sensor' && compass.status === 'active' && compass.tiltDeg > 65 && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-400">
                    {isAr
                      ? 'أبقِ الهاتف مسطحاً أفقياً لدقة أعلى في البوصلة'
                      : 'Hold your phone flatter for maximum compass accuracy'}
                  </p>
                )}

                {/* DIRECT TOUCH DRAG SLIDER & QUICK CARDINAL ALIGNMENT */}
                {effectiveQiblaMode === 'manual' && (
                  <div className="space-y-2 pt-1 max-w-xs mx-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                      {isAr
                        ? 'اسحب قرص البوصلة بإصبعك مباشرة أو حرّك الشريط ليطابق حرف «ش» اتجاه الشمال الحقيقي:'
                        : 'Drag the compass dial with your finger or slide below to align “N” with True North:'}
                    </p>
                    <input
                      type="range"
                      min={0}
                      max={359}
                      value={manualHeadingDeg}
                      onChange={(e) => setManualHeadingDeg(Number(e.target.value))}
                      aria-label={isAr ? 'تدوير قرص البوصلة يدوياً' : 'Rotate compass dial manually'}
                      className="w-full accent-[var(--zahed-gold)] cursor-pointer"
                    />
                    <div className="grid grid-cols-4 gap-1">
                      {[
                        { deg: 0, ar: 'شمال', en: 'N' },
                        { deg: 90, ar: 'شرق', en: 'E' },
                        { deg: 180, ar: 'جنوب', en: 'S' },
                        { deg: 270, ar: 'غرب', en: 'W' },
                      ].map((d) => (
                        <button
                          key={d.deg}
                          type="button"
                          onClick={() => setManualHeadingDeg(d.deg)}
                          className="h-7 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[10px] font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer"
                        >
                          {isAr ? d.ar : d.en}
                        </button>
                      ))}
                    </div>

                    {qiblaMode === 'sensor' && compass.status === 'iframe_blocked' && (
                      <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1.5">
                        <p className="text-[10px] text-[var(--text-muted)]">
                          {isAr
                            ? 'إطار المعاينة يحجب حساس البوصلة؛ جرّب «بالشمس» أعلاه أو افتح في المتصفح الكامل:'
                            : 'Preview frame blocks the sensor; use “By Sun” above or open full browser:'}
                        </p>
                        <div className="flex items-center gap-1.5">
                          {sunPos.isDaytime && (
                            <button
                              type="button"
                              onClick={() => setQiblaMode('sun')}
                              className="flex-1 h-8 px-2 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Sun className="w-3.5 h-3.5" />
                              <span>{isAr ? 'تحديد بالشمس' : 'Use Sun'}</span>
                            </button>
                          )}
                          <a
                            href={typeof window !== 'undefined' ? window.location.href : '/'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 h-8 px-2 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-[11px] font-bold inline-flex items-center justify-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span>{isAr ? 'المتصفح الكامل' : 'Full Browser'}</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {qiblaMode === 'sensor' && compass.status === 'unsupported' && (
                      <div className="pt-1.5 flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            unlockAudioContext();
                            compass.requestCompassPermission();
                          }}
                          className="h-8 px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[11px] font-bold text-[var(--text-primary)] cursor-pointer"
                        >
                          {isAr ? 'إعادة فحص الحساس' : 'Retry Sensor'}
                        </button>
                        {sunPos.isDaytime && (
                          <button
                            type="button"
                            onClick={() => setQiblaMode('sun')}
                            className="h-8 px-3 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Sun className="w-3.5 h-3.5" />
                            <span>{isAr ? 'تحديد بالشمس' : 'By Sun'}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="text-xs font-bold text-[var(--text-primary)] tabular-nums">
                  {isAr ? 'زاوية القبلة:' : 'Qibla:'} {qibla.bearingDeg}° (
                  {isAr ? qibla.directionAr : qibla.directionEn})
                  {effectiveQiblaMode === 'sensor' && compass.status === 'active' && compass.heading !== null && (
                    <span className="text-[var(--text-muted)] font-normal">
                      {' '}
                      · {isAr ? 'اتجاهك:' : 'Heading:'} {Math.round(compass.heading)}°
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[var(--text-muted)] tabular-nums">
                  {isAr
                    ? `المسافة إلى مكة المكرمة: ${qibla.distanceKm.toLocaleString('ar-EG')} كم`
                    : `Distance to Makkah: ${qibla.distanceKm.toLocaleString()} km`}
                </div>
              </div>
            </div>
          </div>

          {/* ===============================================================
              ADHAN & NOTIFICATIONS SETTINGS PANEL
              =============================================================== */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[var(--accent-secondary)]" />
                <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {isAr ? 'الأذان التلقائي والإشعارات الصوتية' : 'Automatic Adhan & Notifications'}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={openPermissionsSetupWizard}
                  className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  <span>{isAr ? 'إعداد الأذونات' : 'Permissions'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleRequestNotifications}
                  className={`h-9 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    notifPerm === 'granted'
                      ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/40'
                      : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  }`}
                >
                  {notifPerm === 'granted' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'الإشعارات مفعّلة ✓' : 'Notifications Active ✓'}</span>
                    </>
                  ) : (
                    <>
                      <Bell className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تفعيل الإشعارات' : 'Enable Notifications'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {notifFeedback && (
              <p className="text-xs font-semibold text-[var(--accent-secondary)]">{notifFeedback}</p>
            )}

            {/* Daily Hadith of the Day & Name of Allah Smart Reminder */}
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  {dailyRemCopy.title}
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  {dailyRemCopy.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    const next = !prefs.dailyReflectionNotifs;
                    updatePrefs((p) => ({ ...p, dailyReflectionNotifs: next }));
                    if (next && prefs.soundEnabled) playBeadTick('tap');
                  }}
                  className={`min-h-[36px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    prefs.dailyReflectionNotifs
                      ? 'border-emerald-500/50 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {prefs.dailyReflectionNotifs ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
                  <span>
                    {prefs.dailyReflectionNotifs ? dailyRemCopy.enabled : dailyRemCopy.disabled}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    unlockAudioContext();
                    if (prefs.soundEnabled) playCompletionChime();
                    await triggerDailyReflectionNotification(locale);
                    setDailyReflectionSent(true);
                    window.setTimeout(() => setDailyReflectionSent(false), 2400);
                  }}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    dailyReflectionSent
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  }`}
                >
                  {dailyReflectionSent ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{dailyRemCopy.sentToast}</span>
                    </>
                  ) : (
                    <span>{dailyRemCopy.testBtn}</span>
                  )}
                </button>
              </div>
            </div>

            {/* Adhan Voice + Preview + Offline Save */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[var(--text-primary)] block">
                  {isAr ? 'صوت المؤذّن' : 'Adhan Voice'}
                </label>
                <select
                  value={prefs.adhanVoiceId}
                  onChange={(e) =>
                    updatePrefs((p) => ({ ...p, adhanVoiceId: e.target.value as AdhanVoiceId }))
                  }
                  className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)]"
                >
                  {ADHAN_VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {isAr ? v.nameAr : v.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[var(--text-primary)] block">
                  {isAr ? 'تنبيه قبل الصلاة' : 'Pre-Prayer Reminder'}
                </label>
                <select
                  value={prefs.prePrayerMinutes}
                  onChange={(e) =>
                    updatePrefs((p) => ({
                      ...p,
                      prePrayerMinutes: Number(e.target.value) as 0 | 5 | 10 | 15,
                    }))
                  }
                  className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)]"
                >
                  <option value={0}>{isAr ? 'بدون تنبيه مسبق' : 'None'}</option>
                  <option value={5}>{isAr ? 'قبل الصلاة بـ ٥ دقائق' : '5 minutes before'}</option>
                  <option value={10}>{isAr ? 'قبل الصلاة بـ ١٠ دقائق' : '10 minutes before'}</option>
                  <option value={15}>{isAr ? 'قبل الصلاة بـ ١٥ دقيقة' : '15 minutes before'}</option>
                </select>
              </div>
            </div>

            {/* Action Buttons: Test Adhan + Save Offline */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTestAdhan}
                className={`h-9 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  adhanPlaying
                    ? 'bg-red-600 text-white'
                    : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                }`}
              >
                {adhanPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>
                  {adhanPlaying
                    ? isAr
                      ? 'إيقاف صوت الأذان'
                      : 'Stop Adhan'
                    : isAr
                      ? 'تجربة صوت الأذان'
                      : 'Preview Adhan'}
                </span>
              </button>

              {prefs.adhanVoiceId !== 'chime' && (
                <button
                  type="button"
                  disabled={cachingAdhan}
                  onClick={handleCacheAdhan}
                  className={`h-9 px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all duration-200 ${
                    adhanCached || adhanJustSaved
                      ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {adhanCached || adhanJustSaved ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Download className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  )}
                  <span>
                    {cachingAdhan
                      ? isAr
                        ? 'جارٍ الحفظ...'
                        : 'Saving...'
                      : adhanJustSaved
                        ? uiStrings.savedLabel
                        : adhanCached
                          ? isAr
                            ? 'تم الحفظ أوفلاين ✓'
                            : uiStrings.savedLabel
                          : isAr
                            ? 'حفظ الأذان أوفلاين'
                            : uiStrings.saveOfflineLabel}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => updatePrefs((p) => ({ ...p, adhanEnabled: !p.adhanEnabled }))}
                className={`h-9 px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  prefs.adhanEnabled
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                }`}
              >
                {prefs.adhanEnabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
                <span>
                  {prefs.adhanEnabled
                    ? isAr
                      ? 'الأذان التلقائي مفعّل'
                      : 'Auto Adhan On'
                    : isAr
                      ? 'الأذان التلقائي متوقف'
                      : 'Auto Adhan Off'}
                </span>
              </button>
            </div>

            {adhanJustSaved && (
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-600/15 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? 'تم حفظ صوت الأذان على جهازك بنجاح — يعمل الآن حتى بدون إنترنت ✓'
                    : 'Adhan voice saved on your device — ready offline ✓'}
                </span>
              </div>
            )}

            {/* Per-Prayer Enable Toggles */}
            {prefs.adhanEnabled && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[var(--text-muted)] block">
                  {isAr ? 'الصلوات المفعّل لها الأذان:' : 'Active Adhan alerts:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as PrayerAlertKey[]).map((pk) => {
                    const active = prefs.enabledPrayers[pk];
                    return (
                      <button
                        key={pk}
                        type="button"
                        onClick={() => {
                          if (prefs.soundEnabled) playBeadTick('tap');
                          updatePrefs((p) => ({
                            ...p,
                            enabledPrayers: { ...p.enabledPrayers, [pk]: !p.enabledPrayers[pk] },
                          }));
                        }}
                        className={`h-8 px-3 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/20 text-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                        }`}
                      >
                        {isAr ? PRAYER_NAMES[pk].ar : PRAYER_NAMES[pk].en} {active ? '✓' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Honest PWA Background / Closed-App Explanation Note */}
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed pt-2 border-t border-[var(--border-hairline)]">
              {isAr
                ? 'ملاحظة مهمة: عند فتح التطبيق أو تثبيته على الشاشة الرئيسية وتفعيل الإشعارات، يعمل صوت الأذان وتنبيهات المهام تلقائياً في مواعيدها. ومع ذلك، تقيّد أنظمة الهواتف (أندرويد وiOS) تشغيل ملفات الصوت الكاملة من تطبيقات الويب (PWA) إذا أُغلق التطبيق نهائياً من الخلفية — لذا يُنصح بترك التطبيق مفتوحاً في الخلفية وتفعيل الإشعارات لضمان سماع الأذان كاملاً.'
                : 'Note: Once notifications are enabled, Adhan audio and task reminders trigger automatically on time while the app is open or in background. Mobile OS policies restrict web/PWA apps from playing full MP3 audio after complete termination, so keep the installed app in background with notifications allowed for full Adhan playback.'}
            </p>
          </div>
        </div>
      )}

      {mode === 'duas' && (
        <div className="p-3 sm:p-5">
          <ComprehensiveDuasWorkspace />
        </div>
      )}

      {/* =================================================================
          MODE 5: HIJRI CALENDAR & SACRED ISLAMIC SEASONS (RAJAB / SHA'BAN / RAMADAN)
          ================================================================= */}
      {mode === 'hijri' && (
        <HijriCalendarWorkspace
          initialView={initialBranchId === 'fasting' ? 'fasting' : 'seasons'}
        />
      )}
    </section>
  );
};
