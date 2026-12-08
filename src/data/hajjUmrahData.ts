/**
 * Authentic Offline Hajj & Umrah Step-by-Step Guide Data
 * Aligned with Al-Azhar Al-Sharif, Egyptian Dar Al-Ifta & Mainstream Scholarly Consensus
 */

export interface ManasikStep {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  rulingAr: string;
  rulingEn: string;
  detailsAr: string;
  detailsEn: string;
  duaAr: string;
  duaEn: string;
}

export interface RoundDuaItem {
  round: number;
  titleAr: string;
  titleEn: string;
  duaAr: string;
  duaEn: string;
}

export interface MiqatItem {
  id: string;
  nameAr: string;
  nameEn: string;
  forRegionsAr: string;
  forRegionsEn: string;
  distanceKm: number;
}

export const MANASIK_PROGRESS_KEY = 'zahed_manasik_progress_v1';

export const UMRAH_STEPS: ManasikStep[] = [
  {
    id: 'umrah_ihram',
    order: 1,
    titleAr: 'الإحرام من الميقات ونية العمرة',
    titleEn: 'Ihram at the Miqat & Intention',
    rulingAr: 'ركن (الدخول في النسك بالنية) وواجب (الإحرام من الميقات).',
    rulingEn: 'Pillar (intention to enter the rite) & Obligation (entering Ihram at the Miqat).',
    detailsAr:
      'يغتسل المعتمر ويتطيّب في بدنه قبل عقد النية، ويلبس الرجل إزاراً ورداءً أبيضين نظيفين، وتلبس المرأة ثيابها الشرعية المعتادة دون نقاب أو قفازين، ثم ينوي بقلبه ويلبّي.',
    detailsEn:
      'Perform Ghusl before the Miqat. Men wear two unstitched white cloths; women wear modest everyday clothing without face veil or gloves. Make intention and begin Talbiyah.',
    duaAr: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً — لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.',
    duaEn: 'Here I am, O Allah, for Umrah. Here I am at Your service; You have no partner.',
  },
  {
    id: 'umrah_tawaf',
    order: 2,
    titleAr: 'الطواف بالبيت الحرام (٧ أشواط)',
    titleEn: 'Tawaf Around the Ka’bah (7 Circuits)',
    rulingAr: 'ركن من أركان العمرة على طهارة من الحدث والنجس.',
    rulingEn: 'Core Pillar of Umrah; requires ritual purity (Wudu).',
    detailsAr:
      'يبدأ من الحجر الأسود جاعلاً الكعبة عن يساره، يستلمه أو يشير إليه مكبّراً (بسم الله، الله أكبر)، ويطوف ٧ أشواط متصلة، ويضطبع الرجل في الطواف ويرمل في الأشواط الثلاثة الأولى إن تيسر بلا أذى.',
    detailsEn:
      'Begin at the Black Stone with the Ka’bah to your left. Signal or touch it saying "Bismillah, Allahu Akbar" and complete 7 continuous circuits.',
    duaAr: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
    duaEn: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the Fire.',
  },
  {
    id: 'umrah_maqam',
    order: 3,
    titleAr: 'صلاة ركعتين خلف مقام إبراهيم وشرب زمزم',
    titleEn: 'Two Rak’ahs Behind Maqam Ibrahim & Zamzam',
    rulingAr: 'سنّة مؤكدة بعد الطواف (وتصح في أي موضع بالمسجد الحرام).',
    rulingEn: 'Confirmed Sunnah after Tawaf (valid anywhere inside Masjid al-Haram).',
    detailsAr:
      'يقرأ في الأولى بسورة الكافرون وفي الثانية بسورة الإخلاص، ثم يشرب من ماء زمزم ويتضلّع منه ويدعو بما شاء من خيري الدنيا والآخرة.',
    detailsEn:
      'Pray two Rak’ahs reciting Al-Kafirun and Al-Ikhlas, then drink Zamzam water and make heartfelt supplication.',
    duaAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً وَاسِعاً، وَشِفَاءً مِنْ كُلِّ دَاءٍ.',
    duaEn: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every illness.',
  },
  {
    id: 'umrah_sai',
    order: 4,
    titleAr: 'السعي بين الصفا والمروة (٧ أشواط)',
    titleEn: 'Sa’i Between Safa and Marwah (7 Laps)',
    rulingAr: 'ركن من أركان العمرة عند الجمهور (الأزهر والمالكية والشافعية والحنابلة).',
    rulingEn: 'Core Pillar of Umrah according to Al-Azhar and the majority of scholars.',
    detailsAr:
      'يبدأ بالصفا متجهاً إلى المروة (هذا شوط)، ومن المروة إلى الصفا (شوط ثانٍ) حتى يُتم ٧ أشواط تنتهي عند المروة. ويُسرع الرجال بين العلمين الأخضرين.',
    detailsEn:
      'Begin at Safa walking to Marwah (lap 1), then Marwah to Safa (lap 2), completing 7 laps ending at Marwah. Men briskly jog between the green markers.',
    duaAr: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ.',
    duaEn: 'There is no deity worthy of worship except Allah alone without partner; to Him belongs dominion and praise.',
  },
  {
    id: 'umrah_halq',
    order: 5,
    titleAr: 'الحلق أو التقصير والتحلل التام',
    titleEn: 'Shaving or Trimming Hair (Exit Ihram)',
    rulingAr: 'واجب (وركن عند الشافعية) به تكتمل العمرة ويحل كل ما كان محظوراً بالإحرام.',
    rulingEn: 'Completes Umrah and lifts all Ihram restrictions.',
    detailsAr:
      'يحلق الرجل رأسه أو يقصّر شعره كله (والحلق أفضل)، وتقصّ المرأة من أطراف شعرها قدر أنملة (نحو ٢ سم)، وبذلك تتم العمرة بحمد الله.',
    detailsEn:
      'Men shave their head or trim evenly across the hair; women trim a fingertip’s length (~2 cm) from the ends. Your Umrah is now complete!',
    duaAr: 'اللَّهُمَّ تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ، وَتُبْ عَلَيْنَا إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ.',
    duaEn: 'Our Lord, accept this from us; indeed You are the All-Hearing, All-Knowing.',
  },
];

export const HAJJ_STEPS: ManasikStep[] = [
  {
    id: 'hajj_tarwiyah',
    order: 1,
    titleAr: 'يوم التروية (٨ ذو الحجة) — الإحرام والمبيت بمنى',
    titleEn: 'Day of Tarwiyah (8th Dhul-Hijjah) — Ihram & Mina',
    rulingAr: 'الإحرام ركن، والتوجه إلى منى والمبيت بها سنّة مؤكدة.',
    rulingEn: 'Entering Ihram for Hajj is a pillar; staying in Mina is a confirmed Sunnah.',
    detailsAr:
      'يحرم المتمتع بالحج من مكانه بمكة ضحى اليوم الثامن، ويتوجه إلى منى فيصلي الظهر والعصر والمغرب والعشاء وفجر التاسع قصراً للرباعية بلا جمع، مكثراً من التلبية.',
    detailsEn:
      'Enter Ihram for Hajj in the morning of 8th Dhul-Hijjah, proceed to Mina, shorten four-unit prayers (without combining), and stay overnight in Mina reciting Talbiyah.',
    duaAr: 'لَبَّيْكَ اللَّهُمَّ حَجّاً — لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ.',
    duaEn: 'Here I am, O Allah, for Hajj. Here I am at Your service.',
  },
  {
    id: 'hajj_arafah',
    order: 2,
    titleAr: 'يوم عرفة (٩ ذو الحجة) — الوقوف بعرفة',
    titleEn: 'Day of Arafah (9th Dhul-Hijjah) — Standing at Arafah',
    rulingAr: 'أعظم أركان الحج: «الحج عرفة»، ولا يصح الحج بدونه.',
    rulingEn: 'The supreme pillar of Hajj; Hajj is not valid without it.',
    detailsAr:
      'يتوجه الحاج بعد شروق شمس التاسع إلى عرفة، ويصلي الظهر والعصر جمعاً وقصراً بأذان واحد وإقامتين، ويتفرغ للدعاء والذكر والاستغفار حتى غروب الشمس.',
    detailsEn:
      'Arrive at Arafah after sunrise, pray Dhuhr and Asr shortened and combined, and devote the afternoon to sincere Dua, repentance, and remembrance until sunset.',
    duaAr: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ.',
    duaEn: 'None has the right to be worshipped but Allah alone; to Him belongs dominion and praise, and He is Able to do all things.',
  },
  {
    id: 'hajj_muzdalifah',
    order: 3,
    titleAr: 'المبيت بمزدلفة (ليلة العاشر)',
    titleEn: 'Overnight Stay at Muzdalifah',
    rulingAr: 'واجب من واجبات الحج، ويُرخّص للضعفة والنساء بالدفع بعد منتصف الليل.',
    rulingEn: 'Obligatory duty; concession granted for the elderly and weak to depart after midnight.',
    detailsAr:
      'بعد غروب شمس عرفة ينفر الحاج بسكينة إلى مزدلفة، فيصلي المغرب والعشاء جمع تأخير وقصراً للعشاء، ويبيت بها حتى الفجر ثم يدعو عند المشعر الحرام ويلتقط ٧ حصيات لجمرة العقبة.',
    detailsEn:
      'After sunset, travel calmly to Muzdalifah, combine Maghrib and Isha, rest overnight, pray Fajr early, make Dua, and collect pebbles.',
    duaAr: 'اللَّهُمَّ كَمَا وَقَّفْتَنَا فِيهِ وَأَرَيْتَنَاهُ، فَوَفِّقْنَا لِذِكْرِكَ كَمَا هَدَيْتَنَا، وَاغْفِرْ لَنَا وَارْحَمْنَا.',
    duaEn: 'O Allah, guide us to remember You as You have guided us, and forgive and have mercy upon us.',
  },
  {
    id: 'hajj_nahr',
    order: 4,
    titleAr: 'يوم النحر (١٠ ذو الحجة) — الرمي والهدي والحلق وطواف الإفاضة',
    titleEn: 'Day of Eid (10th Dhul-Hijjah) — Jamarah, Sacrifice, Shaving & Tawaf al-Ifadah',
    rulingAr: 'طواف الإفاضة ركن أساسي، ورمي العقبة والهدي (للمتمتع والقارن) والحلق واجبات، ويصح التقديم والتأخير بينها تيسيراً.',
    rulingEn: 'Tawaf al-Ifadah is a core pillar; stoning, sacrifice, and shaving are duties (flexible in order without penalty).',
    detailsAr:
      'يرمي جمرة العقبة الكبرى بـ ٧ حصيات مكبّراً مع كل حصاة وتنقطع التلبية، ثم يذبح الهدي، ثم يحلق أو يقصّر (التحلل الأصغر)، ثم يطوف طواف الإفاضة ويسعى سعي الحج للمتمتع (التحلل الأكبر).',
    detailsEn:
      'Stone Jamarat al-Aqabah with 7 pebbles saying Allahu Akbar, offer the sacrifice, shave/trim hair (minor exit from Ihram), then perform Tawaf al-Ifadah and Sa’i (complete exit).',
    duaAr: 'اللَّهُ أَكْبَرُ — اللَّهُمَّ اجْعَلْهُ حَجّاً مَبْرُوراً وَذَنْباً مَغْفُوراً وَسَعْياً مَشْكُوراً.',
    duaEn: 'Allahu Akbar — O Allah, make it an accepted Hajj, forgiven sins, and rewarded striving.',
  },
  {
    id: 'hajj_tashriq',
    order: 5,
    titleAr: 'أيام التشريق (١١، ١٢، ١٣ ذو الحجة) — المبيت بمنى ورمي الجمرات الثلاث',
    titleEn: 'Days of Tashriq (11th–13th Dhul-Hijjah) — Mina & Stoning the Three Jamarat',
    rulingAr: 'واجب من واجبات الحج، ويجوز التعجل في اليوم الثاني عشر قبل الغروب.',
    rulingEn: 'Obligatory duty; one may hasten departure on the 12th before sunset.',
    detailsAr:
      'يرمي بعد الزوال الجمرات الثلاث مرتّبة: الصغرى بـ ٧ حصيات ثم يدعو مستقبلاً القبلة، ثم الوسطى بـ ٧ حصيات ويدعو، ثم الكبرى بـ ٧ حصيات وينصرف دون وقوف.',
    detailsEn:
      'After midday, stone the Small, Middle (making Dua after each), and Large Jamarat with 7 pebbles each.',
    duaAr: 'اللَّهُ أَكْبَرُ كَبِيراً، وَالْحَمْدُ لِلَّهِ كَثِيراً، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلاً.',
    duaEn: 'Allah is the Greatest, all praise is due to Allah abundantly, glory be to Him morning and evening.',
  },
  {
    id: 'hajj_wada',
    order: 6,
    titleAr: 'طواف الوداع ومغادرة مكة',
    titleEn: 'Farewell Tawaf (Tawaf al-Wada’)',
    rulingAr: 'واجب عند الجمهور ليكون آخر عهد الحاج بالبيت الحرام، ويُسقط عن الحائض والنفساء.',
    rulingEn: 'Obligatory final rite before leaving Makkah (waived for menstruating women).',
    detailsAr:
      'يطوف ٧ أشواط بلا رمل ولا اضطباع ويصلي ركعتين، ويدعو الله بالقبول والعودة، ثم ينصرف إلى بلده أو لزيارة المدينة المنورة.',
    detailsEn:
      'Perform 7 calm circuits around the Ka’bah and two Rak’ahs, praying for acceptance and a blessed return.',
    duaAr: 'اللَّهُمَّ لَا تَجْعَلْهُ آخِرَ الْعَهْدِ بِبَيْتِكَ الْحَرَامِ، وَتَقَبَّلْهُ مِنَّا بِفَضْلِكَ وَكَرَمِكَ.',
    duaEn: 'O Allah, do not make this our last visit to Your Sacred House, and accept it by Your grace.',
  },
];

export const TAWAF_ROUND_DUAS: RoundDuaItem[] = [
  {
    round: 1,
    titleAr: 'الشوط الأول — افتتاح بالحمد والاستغفار',
    titleEn: 'Round 1 — Praise & Seeking Forgiveness',
    duaAr: 'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ، اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَارْزُقْنِي.',
    duaEn: 'Glory and praise to Allah. O Allah, forgive me, have mercy on me, guide me, and provide for me.',
  },
  {
    round: 2,
    titleAr: 'الشوط الثاني — سؤال الهداية والتقوى والعفاف',
    titleEn: 'Round 2 — Guidance, Piety & Sufficiency',
    duaAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَىٰ وَالتُّقَىٰ وَالْعَفَافَ وَالْغِنَىٰ، وَأَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ.',
    duaEn: 'O Allah, I ask You for guidance, piety, chastity, and contentment.',
  },
  {
    round: 3,
    titleAr: 'الشوط الثالث — الدعاء للوالدين والأهل والذرية',
    titleEn: 'Round 3 — Parents, Family & Children',
    duaAr: 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ، رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَاماً.',
    duaEn: 'My Lord, forgive me and my parents, and grant us comfort of our eyes in our spouses and offspring.',
  },
  {
    round: 4,
    titleAr: 'الشوط الرابع — سؤال الثبات وحسن الخاتمة',
    titleEn: 'Round 4 — Steadfastness & Noble Ending',
    duaAr: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ، اللَّهُمَّ أَحْسِنْ عَاقِبَتَنَا فِي الْأُمُورِ كُلِّهَا.',
    duaEn: 'O Turner of Hearts, keep my heart steadfast upon Your religion and grant us a noble outcome.',
  },
  {
    round: 5,
    titleAr: 'الشوط الخامس — سؤال العفو والعافية في الدنيا والآخرة',
    titleEn: 'Round 5 — Pardon & Wellbeing',
    duaAr: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي.',
    duaEn: 'O Allah, You are Pardoning and love to pardon, so pardon me and grant wellbeing in faith, family, and livelihood.',
  },
  {
    round: 6,
    titleAr: 'الشوط السادس — تفريج الهم وسعة الرزق والبركة',
    titleEn: 'Round 6 — Relief & Blessed Provision',
    duaAr: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ، وَفَرِّجْ هَمِّي وَيَسِّرْ أَمْرِي.',
    duaEn: 'O Allah, suffice me with what is lawful, enrich me by Your grace, and ease my affairs.',
  },
  {
    round: 7,
    titleAr: 'الشوط السابع — سؤال الجنة والقبول وختام الطواف',
    titleEn: 'Round 7 — Paradise & Acceptance',
    duaAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ، اللَّهُمَّ تَقَبَّلْ طَوَافِي.',
    duaEn: 'O Allah, I ask You for Paradise and every word or deed that brings near to it; accept my Tawaf.',
  },
];

export const SAI_ROUND_DUAS: RoundDuaItem[] = [
  {
    round: 1,
    titleAr: 'الشوط ١ (من الصفا إلى المروة) — افتتاح السعي',
    titleEn: 'Lap 1 (Safa → Marwah) — Opening Sa’i',
    duaAr: '﴿إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ﴾ أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ — اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ.',
    duaEn: '"Indeed, Safa and Marwah are among the symbols of Allah." I begin with what Allah began with.',
  },
  {
    round: 2,
    titleAr: 'الشوط ٢ (من المروة إلى الصفا) — الثناء والتوكل',
    titleEn: 'Lap 2 (Marwah → Safa) — Reliance & Trust',
    duaAr: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ، اللَّهُمَّ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ.',
    duaEn: 'Allah is sufficient for us. O Allah, set all my affairs right and do not leave me to myself.',
  },
  {
    round: 3,
    titleAr: 'الشوط ٣ (من الصفا إلى المروة) — دعاء الرحمة والمغفرة',
    titleEn: 'Lap 3 (Safa → Marwah) — Mercy & Forgiveness',
    duaAr: 'رَبِّ اغْفِرْ وَارْحَمْ، وَاعْفُ وَتَكَرَّمْ، وَتَجَاوَزْ عَمَّا تَعْلَمُ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ.',
    duaEn: 'My Lord, forgive, have mercy, pardon generously, and overlook what You know; You are the Most Mighty and Generous.',
  },
  {
    round: 4,
    titleAr: 'الشوط ٤ (من المروة إلى الصفا) — شرح الصدر وتيسير الأمر',
    titleEn: 'Lap 4 (Marwah → Safa) — Peace of Heart & Ease',
    duaAr: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي، اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلاً.',
    duaEn: 'My Lord, expand my chest and ease my task; nothing is easy except what You make easy.',
  },
  {
    round: 5,
    titleAr: 'الشوط ٥ (من الصفا إلى المروة) — البركة في الأهل والرزق',
    titleEn: 'Lap 5 (Safa → Marwah) — Blessings for Home & Family',
    duaAr: 'اللَّهُمَّ بَارِكْ لَنَا فِي أَهْلِنَا وَأَوْلَادِنَا وَأَعْمَارِنَا وَأَرْزَاقِنَا، وَاحْفَظْنَا مِنْ كُلِّ سُوءٍ.',
    duaEn: 'O Allah, bless our families, children, lives, and sustenance, and guard us from every harm.',
  },
  {
    round: 6,
    titleAr: 'الشوط ٦ (من المروة إلى الصفا) — الدعاء للمسلمين والأوطان',
    titleEn: 'Lap 6 (Marwah → Safa) — Prayer for the Ummah',
    duaAr: 'اللَّهُمَّ أَصْلِحْ أَحْوَالَ الْمُسْلِمِينَ، وَأَمِّنْ أَوْطَانَنَا، وَاشْفِ مَرْضَانَا، وَارْحَمْ مَوْتَانَا.',
    duaEn: 'O Allah, rectify the affairs of the Muslims, grant security to our homelands, heal our sick, and have mercy on our deceased.',
  },
  {
    round: 7,
    titleAr: 'الشوط ٧ (من الصفا إلى المروة) — ختام السعي بالقبول',
    titleEn: 'Lap 7 (Safa → Marwah) — Closing Sa’i',
    duaAr: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ، وَاجْعَلْ سَعْيَنَا مَشْكُوراً وَذَنْبَنَا مَغْفُوراً.',
    duaEn: 'Our Lord, accept from us; make our striving appreciated and our sins forgiven.',
  },
];

export const MIQAT_LOCATIONS: MiqatItem[] = [
  {
    id: 'juhfah',
    nameAr: 'الجُحفة (رابغ)',
    nameEn: 'Al-Juhfah (Rabigh)',
    forRegionsAr: 'ميقات أهل مصر والمغرب العربي والشام وأوروبا وأمريكا.',
    forRegionsEn: 'Miqat for pilgrims from Egypt, North Africa, the Levant, Europe & the Americas.',
    distanceKm: 183,
  },
  {
    id: 'dhul_hulayfah',
    nameAr: 'ذو الحليفة (أبيار علي)',
    nameEn: 'Dhul-Hulayfah (Abyar Ali)',
    forRegionsAr: 'ميقات أهل المدينة المنورة ومن مرّ بها.',
    forRegionsEn: 'Miqat for residents of Madinah and all travelers passing through Madinah.',
    distanceKm: 410,
  },
  {
    id: 'qarn_manazil',
    nameAr: 'قرن المنازل (السيل الكبير)',
    nameEn: 'Qarn al-Manazil (As-Sayl al-Kabir)',
    forRegionsAr: 'ميقات أهل نجد والخليج والرياض ومن جاء من الشرق.',
    forRegionsEn: 'Miqat for pilgrims from Najd, Riyadh, and the Gulf countries.',
    distanceKm: 75,
  },
  {
    id: 'yalamlam',
    nameAr: 'يَلَمْلَم (السعدية)',
    nameEn: 'Yalamlam (As-Sa’diyah)',
    forRegionsAr: 'ميقات أهل اليمن وجنوب الجزيرة وآسيا القادمين جنوباً.',
    forRegionsEn: 'Miqat for pilgrims coming from Yemen and southern Asia/Africa.',
    distanceKm: 92,
  },
  {
    id: 'dhat_irq',
    nameAr: 'ذات عرق',
    nameEn: 'Dhat Irq',
    forRegionsAr: 'ميقات أهل العراق وإيران والمشرق.',
    forRegionsEn: 'Miqat for pilgrims from Iraq and the northeastern regions.',
    distanceKm: 94,
  },
];

export const IHRAM_PROHIBITIONS: Array<{ ar: string; en: string }> = [
  { ar: 'إزالة الشعر أو قصّ الأظافر عمداً.', en: 'Deliberately cutting hair or trimming nails.' },
  { ar: 'استعمال الطيب والعطور في البدن أو الثياب بعد عقد النية.', en: 'Applying perfume/scented products after entering Ihram.' },
  { ar: 'لبس المخيط المفصّل على الجسد للرجال (كالقميص والسروال) وتغطية الرأس بملاصق.', en: 'For men: wearing stitched form-fitted clothing or covering the head directly.' },
  { ar: 'لبس النقاب والقفازين للمرأة (وتسدل خمارها عند مرور الأجانب).', en: 'For women: wearing a fitted face-veil (niqab) or gloves.' },
  { ar: 'الرفث والفسوق والجدال وعقد النكاح أو الخطبة.', en: 'Marital intimacy, foul speech, arguing, or marriage contracts.' },
  { ar: 'صيد البرّ أو قطع شجر الحرم وتنفير صيده.', en: 'Hunting land animals or cutting trees within the Haram sanctuary.' },
];

export const IHRAM_PERMITTED: Array<{ ar: string; en: string }> = [
  { ar: 'الاستحمام بماء وصابون غير معطّر وتبديل ملابس الإحرام.', en: 'Bathing with unscented soap and changing Ihram garments.' },
  { ar: 'استخدام المظلة (الشمسية) والساعة والنظارة والحزام وحقيبة النقود.', en: 'Using an umbrella, watch, glasses, money belt, or waist pouch.' },
  { ar: 'ارتداء النعال/الصندل المكشوف الكعبين للرجل، والجوارب والحذاء للمرأة.', en: 'Open sandals for men; comfortable socks and shoes for women.' },
  { ar: 'استخدام السواك وفرشاة الأسنان وتضميد الجروح.', en: 'Using miswak/toothbrush and bandaging wounds.' },
];
