/**
 * Illustrated Daily Adhkar for Kids (أذكار الصغار المصوّرة)
 * Authentic Prophetic & Quranic daily remembrances presented warmly for children.
 */

import type { QuranVerseRef } from '../lib/humanAdhkarAudioService';

export type KidsDhikrSceneId =
  | 'sleep'
  | 'wake'
  | 'eat_before'
  | 'eat_after'
  | 'home_exit'
  | 'car_travel'
  | 'study'
  | 'parents_dua';

export interface KidsIllustratedDhikr {
  id: string;
  scene: KidsDhikrSceneId;
  titleAr: string;
  titleEn: string;
  whenAr: string;
  whenEn: string;
  arabicText: string;
  englishText: string;
  kidMeaningAr: string;
  kidMeaningEn: string;
  quranRef?: QuranVerseRef;
}

export const KIDS_ILLUSTRATED_ADHKAR: KidsIllustratedDhikr[] = [
  {
    id: 'dhikr-sleep',
    scene: 'sleep',
    titleAr: 'دعاء قبل النوم',
    titleEn: 'Before Sleeping',
    whenAr: 'عندما أضع رأسي على الوسادة بالليل',
    whenEn: 'When I lie down on my pillow at night',
    arabicText: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    englishText: 'In Your Name, O Allah, I sleep and I wake.',
    kidMeaningAr: 'أنام في أمان ربنا وحفظه حتى أصحو الصبح نشيطاً وفرحاناً.',
    kidMeaningEn: 'I rest peacefully under Allah’s loving care until the bright morning.',
  },
  {
    id: 'dhikr-wake',
    scene: 'wake',
    titleAr: 'دعاء الاستيقاظ من النوم',
    titleEn: 'Waking Up Happy',
    whenAr: 'أول ما أفتح عينيّ في الصباح',
    whenEn: 'The moment I open my eyes in the morning',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    englishText: 'All praise is for Allah who gave us a new day after sleep, and to Him we return.',
    kidMeaningAr: 'أشكر ربنا على اليوم الجديد والصحة والنشاط.',
    kidMeaningEn: 'I thank Allah for a brand-new day full of energy and blessings.',
  },
  {
    id: 'dhikr-eat-before',
    scene: 'eat_before',
    titleAr: 'قبل الأكل والشرب',
    titleEn: 'Before Eating & Drinking',
    whenAr: 'قبل ما أبدأ آكل بيدي اليمين',
    whenEn: 'Before I start eating with my right hand',
    arabicText: 'بِسْمِ اللَّهِ، وَإِنْ نَسِيتُ أَقُولُ: بِسْمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ',
    englishText: 'In the Name of Allah. And if I forget, I say: In the Name of Allah at its start and its end.',
    kidMeaningAr: 'أذكر اسم ربنا عشان يبارك في الأكل ويديني قوة وصحة.',
    kidMeaningEn: 'Mentioning Allah’s Name blesses my meal and gives me strength.',
  },
  {
    id: 'dhikr-eat-after',
    scene: 'eat_after',
    titleAr: 'بعد الانتهاء من الطعام',
    titleEn: 'After Finishing My Meal',
    whenAr: 'لما أشبع وأخلص أكلي',
    whenEn: 'When I finish eating my food',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    englishText: 'Praise be to Allah who fed me this and provided it for me without any might or power from myself.',
    kidMeaningAr: 'أشكر ربنا على نعمة الأكل وأشكر بابا وماما.',
    kidMeaningEn: 'I thank Allah for delicious food and thank Mom and Dad too.',
  },
  {
    id: 'dhikr-home-exit',
    scene: 'home_exit',
    titleAr: 'عند الخروج من البيت',
    titleEn: 'Leaving Home Safely',
    whenAr: 'وأنا خارج للمدرسة أو النادي',
    whenEn: 'When stepping out for school or play',
    arabicText: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    englishText: 'In the Name of Allah, I place my trust in Allah; there is no power or strength except through Allah.',
    kidMeaningAr: 'ربنا يحفظني ويحميني في الطريق طول ما أنا بره البيت.',
    kidMeaningEn: 'Allah protects and guides me every step of the way outside.',
  },
  {
    id: 'dhikr-car-travel',
    scene: 'car_travel',
    titleAr: 'دعاء ركوب السيارة',
    titleEn: 'Riding in the Car',
    whenAr: 'لما أركب العربية وأربط حزام الأمان',
    whenEn: 'When I buckle my seatbelt for a ride',
    arabicText: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ',
    englishText: 'Glory be to Him who made this vehicle easy for us, though we could not have controlled it ourselves.',
    kidMeaningAr: 'أشكر ربنا على نعمة المواصلات وندعوه نوصل بالسلامة.',
    kidMeaningEn: 'I thank Allah for safe rides and ask Him to bring us safely to our destination.',
    quranRef: { surah: 43, fromAyah: 13, toAyah: 14 },
  },
  {
    id: 'dhikr-study',
    scene: 'study',
    titleAr: 'دعاء المذاكرة والعلم',
    titleEn: 'Before Studying & Reading',
    whenAr: 'قبل ما أفتح كتابي أو أبدأ الواجب',
    whenEn: 'Before opening my book or doing homework',
    arabicText: 'رَبِّ زِدْنِي عِلْمًا، وَانْفَعْنِي بِمَا عَلَّمْتَنِي',
    englishText: 'My Lord, increase me in knowledge and benefit me with what You teach me.',
    kidMeaningAr: 'نكبر بالعلم ونحلو بالأخلاق — أطلب من ربنا الفهم والذكاء.',
    kidMeaningEn: 'We grow with knowledge and shine with character — asking Allah for clear understanding.',
  },
  {
    id: 'dhikr-parents',
    scene: 'parents_dua',
    titleAr: 'دعاء لبابا وماما وجدّو وتيتة',
    titleEn: 'Prayer for Mom, Dad & Grandparents',
    whenAr: 'كل يوم بعد الصلاة وقبل النوم',
    whenEn: 'Every day after prayer and at bedtime',
    arabicText: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    englishText: 'My Lord, have mercy upon them as they raised me when I was little.',
    kidMeaningAr: 'أجمل هدية أقدمها لأهلي كل يوم إني أدعيلهم بالرحمة والبركة.',
    kidMeaningEn: 'The sweetest gift I can give my family every day is praying for them.',
    quranRef: { surah: 17, fromAyah: 24 },
  },
];
