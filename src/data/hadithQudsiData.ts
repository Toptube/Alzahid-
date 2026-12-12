export type HadithQudsiThemeId =
  | 'mercy_forgiveness'
  | 'tawhid_sincerity'
  | 'closeness_remembrance'
  | 'justice_ethics';

export interface HadithQudsiItem {
  id: string;
  number: number;
  theme: HadithQudsiThemeId;
  titleAr: string;
  titleEn: string;
  narratorAr: string;
  narratorEn: string;
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
  insightAr: string;
  insightEn: string;
}

export const HADITH_QUDSI_THEMES: Array<{ id: HadithQudsiThemeId | 'all'; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع الأحاديث القدسية', en: 'All Sacred Hadiths' },
  { id: 'mercy_forgiveness', ar: 'الرحمة والمغفرة', en: 'Mercy & Forgiveness' },
  { id: 'tawhid_sincerity', ar: 'التوحيد والإخلاص', en: 'Tawhid & Sincerity' },
  { id: 'closeness_remembrance', ar: 'القرب والذكر والمناجاة', en: 'Closeness & Remembrance' },
  { id: 'justice_ethics', ar: 'العدل وتحريم الظلم والبر', en: 'Justice & Compassion' },
];

/**
 * Strictly authenticated Hadith Qudsi from Sahih al-Bukhari & Sahih Muslim (Al-Azhar methodology).
 * Placed BEFORE the Prophetic Sunnah tab in honor of the Divine Word reported by the Prophet (peace be upon him).
 */
export const AUTHENTIC_HADITH_QUDSI: HadithQudsiItem[] = [
  {
    id: 'qudsi-01-mercy-prevails',
    number: 1,
    theme: 'mercy_forgiveness',
    titleAr: 'إن رحمتي سبقت غضبي',
    titleEn: 'My Mercy Prevails Over My Wrath',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'لَمَّا قَضَى اللَّهُ الْخَلْقَ كَتَبَ فِي كِتَابِهِ فَهُوَ عِنْدَهُ فَوْقَ الْعَرْشِ: «إِنَّ رَحْمَتِي غَلَبَتْ غَضَبِي».',
    textEn:
      'When Allah decreed creation, He wrote in His Book which is with Him above the Throne: "Indeed, My mercy prevails over My wrath."',
    sourceAr: 'صحيح البخاري (٣١٩٤) وصحيح مسلم (٢٧٥١)',
    sourceEn: 'Sahih al-Bukhari (3194) & Sahih Muslim (2751)',
    gradeAr: 'متفق عليه (صحيح)',
    gradeEn: 'Agreed Upon (Sahih)',
    insightAr:
      'يفتح هذا الحديث القدسي العظيم باب الرجاء الواسع لكل مؤمن، ويؤكد أن الأصل في تدبير الله للخلق هو الرحمة واللطف والفضل.',
    insightEn:
      'This foundational sacred narration anchors the believer in hope, affirming that divine mercy defines Allah’s overarching care for creation.',
  },
  {
    id: 'qudsi-02-good-opinion',
    number: 2,
    theme: 'closeness_remembrance',
    titleAr: 'أنا عند ظن عبدي بي',
    titleEn: 'I Am As My Servant Thinks of Me',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'يَقُولُ اللَّهُ تَعَالَى: «أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي، فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلَإٍ ذَكَرْتُهُ فِي مَلَإٍ خَيْرٍ مِنْهُمْ، وَإِنْ تَقَرَّبَ إِلَيَّ بِشِبْرٍ تَقَرَّبْتُ إِلَيْهِ ذِرَاعًا، وَإِنْ تَقَرَّبَ إِلَيَّ ذِرَاعًا تَقَرَّبْتُ إِلَيْهِ بَاعًا، وَإِنْ أَتَانِي يَمْشِي أَتَيْتُهُ هَرْوَلَةً».',
    textEn:
      'Allah the Exalted says: "I am as My servant expects Me to be, and I am with him when he remembers Me. If he remembers Me to himself, I remember him to Myself; if he remembers Me in a gathering, I remember him in a better gathering. Whoever draws near to Me by a handspan, I draw near to him by an arm’s length..."',
    sourceAr: 'صحيح البخاري (٧٤٠٥) وصحيح مسلم (٢٦٧٥)',
    sourceEn: 'Sahih al-Bukhari (7405) & Sahih Muslim (2675)',
    gradeAr: 'متفق عليه (صحيح)',
    gradeEn: 'Agreed Upon (Sahih)',
    insightAr:
      'كل خطوة صادقة تخطوها نحو الله بذكر أو توبة أو طاعة يقابلها الله بمضاعفة العطاء والتوفيق والطمأنينة في قلبك.',
    insightEn:
      'Every sincere step toward Allah in remembrance or repentance is met with multiplied grace, guidance, and peace of heart.',
  },
  {
    id: 'qudsi-03-forbidding-injustice',
    number: 3,
    theme: 'justice_ethics',
    titleAr: 'يا عبادي إني حرمت الظلم على نفسي',
    titleEn: 'O My Servants, I Have Forbidden Oppression',
    narratorAr: 'عن أبي ذر الغفاري رضي الله عنه',
    narratorEn: 'Narrated by Abu Dharr al-Ghifari (may Allah be pleased with him)',
    textAr:
      'يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي وَجَعَلْتُهُ بَيْنَكُمْ مُحَرَّمًا فَلَا تَظَالَمُوا. يَا عِبَادِي كُلُّكُمْ ضَالٌّ إِلَّا مَنْ هَدَيْتُهُ فَاسْتَهْدُونِي أَهْدِكُمْ. يَا عِبَادِي كُلُّكُمْ جَائِعٌ إِلَّا مَنْ أَطْعَمْتُهُ فَاسْتَطْعِمُونِي أُطْعِمْكُمْ. يَا عِبَادِي إِنَّكُمْ تُخْطِئُونَ بِاللَّيْلِ وَالنَّهَارِ وَأَنَا أَغْفِرُ الذُّنُوبَ جَمِيعًا فَاسْتَغْفِرُونِي أَغْفِرْ لَكُمْ.',
    textEn:
      'O My servants, I have forbidden injustice for Myself and made it forbidden among you, so do not wrong one another. All of you are astray except whom I guide, so seek guidance from Me and I shall guide you. You sin by night and day, and I forgive all sins, so seek My forgiveness and I shall forgive you.',
    sourceAr: 'صحيح مسلم (٢٥٧٧)',
    sourceEn: 'Sahih Muslim (2577)',
    gradeAr: 'صحيح مسلم',
    gradeEn: 'Sahih Muslim',
    insightAr:
      'يُعدّ هذا الحديث من أعظم مواثيق العدل والافتقار إلى الله، حيث يجمع بين تحريم الظلم ووجوب اللجوء إلى الله في الهداية والرزق والاستغفار.',
    insightEn:
      'A supreme charter of justice and humility before Allah, uniting the prohibition of all wrong with constant reliance on divine guidance and forgiveness.',
  },
  {
    id: 'qudsi-04-son-of-adam-forgiveness',
    number: 4,
    theme: 'mercy_forgiveness',
    titleAr: 'يا ابن آدم إنك ما دعوتني ورجوتني غفرت لك',
    titleEn: 'O Son of Adam, As Long As You Call Upon Me',
    narratorAr: 'عن أنس بن مالك رضي الله عنه',
    narratorEn: 'Narrated by Anas ibn Malik (may Allah be pleased with him)',
    textAr:
      'يَا ابْنَ آدَمَ إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ فِيكَ وَلَا أُبَالِي. يَا ابْنَ آدَمَ لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ وَلَا أُبَالِي. يَا ابْنَ آدَمَ إِنَّكَ لَوْ أَتَيْتَنِي بِقُرَابِ الْأَرْضِ خَطَايَا ثُمَّ لَقِيتَنِي لَا تُشْرِكُ بِي شَيْئًا لَأَتَيْتُكَ بِقُرَابِهَا مَغْفِرَةً.',
    textEn:
      'O son of Adam, so long as you call upon Me and ask of Me, I shall forgive you for what you have done, and I shall not mind. Were your sins to reach the clouds of the sky and then you sought My forgiveness, I would forgive you. And were you to meet Me with an earthful of sins without associating anything with Me, I would meet you with an earthful of forgiveness.',
    sourceAr: 'سنن الترمذي (٣٥٤٠) — حديث حسن صحيح',
    sourceEn: 'Jami at-Tirmidhi (3540) — Hasan Sahih',
    gradeAr: 'حسن صحيح',
    gradeEn: 'Hasan Sahih',
    insightAr:
      'ثلاثة أبواب للمغفرة العظمى في هذا الحديث: الدعاء مع حسن الرجاء، والاستغفار الصادق مهما عظمت الذنوب، وتحقيق التوحيد الخالص لله وحده.',
    insightEn:
      'Highlights three mighty doors to forgiveness: hopeful supplication, sincere repentance regardless of past wrongs, and pure monotheism.',
  },
  {
    id: 'qudsi-05-dividing-fatihah',
    number: 5,
    theme: 'closeness_remembrance',
    titleAr: 'قسمت الصلاة بيني وبين عبدي نصفين',
    titleEn: 'I Have Divided the Prayer Between Myself and My Servant',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ وَلِعَبْدِي مَا سَأَلَ؛ فَإِذَا قَالَ الْعَبْدُ: ﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾ قَالَ اللَّهُ تَعَالَى: حَمِدَنِي عَبْدِي، وَإِذَا قَالَ: ﴿الرَّحْمَٰنِ الرَّحِيمِ﴾ قَالَ اللَّهُ تَعَالَى: أَثْنَى عَلَيَّ عَبْدِي، وَإِذَا قَالَ: ﴿مَالِكِ يَوْمِ الدِّينِ﴾ قَالَ: مَجَّدَنِي عَبْدِي، فَإِذَا قَالَ: ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾ قَالَ: هَذَا بَيْنِي وَبَيْنَ عَبْدِي وَلِعَبْدِي مَا سَأَلَ، فَإِذَا قَالَ: ﴿اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ﴾ قَالَ: هَذَا لِعَبْدِي وَلِعَبْدِي مَا سَأَلَ.',
    textEn:
      'Allah says: "I have divided the prayer (Al-Fatihah) into two halves between Myself and My servant, and My servant shall have what he asks for." With every verse recited in prayer, Allah personally responds to His servant.',
    sourceAr: 'صحيح مسلم (٣٩٥)',
    sourceEn: 'Sahih Muslim (395)',
    gradeAr: 'صحيح مسلم',
    gradeEn: 'Sahih Muslim',
    insightAr:
      'استحضار هذا الحوار الرباني عند قراءة الفاتحة في كل ركعة يملأ الصلاة خشوعاً وحضوراً للقلب ويجعل المصلي يشعر أنه يناجي ربه مباشرة.',
    insightEn:
      'Remembering this divine dialogue while reciting Surah Al-Fatihah transforms every prayer into an intimate, tranquil conversation with Allah.',
  },
  {
    id: 'qudsi-06-sincerity-no-partner',
    number: 6,
    theme: 'tawhid_sincerity',
    titleAr: 'أنا أغنى الشركاء عن الشرك',
    titleEn: 'I Am the Most Self-Sufficient Against Any Partner',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'قَالَ اللَّهُ تَبَارَكَ وَتَعَالَى: «أَنَا أَغْنَى الشُّرَكَاءِ عَنِ الشِّرْكِ، مَنْ عَمِلَ عَمَلًا أَشْرَكَ فِيهِ مَعِي غَيْرِي تَرَكْتُهُ وَشِرْكَهُ».',
    textEn:
      'Allah the Blessed and Exalted says: "I am so self-sufficient that I am in no need of having an associate. Thus, whoever does an action for someone else’s sake as well as Mine, I leave him and his association."',
    sourceAr: 'صحيح مسلم (٢٩٨٥)',
    sourceEn: 'Sahih Muslim (2985)',
    gradeAr: 'صحيح مسلم',
    gradeEn: 'Sahih Muslim',
    insightAr:
      'ميزان قبول الأعمال الصالحة هو الإخلاص الخالص لوجه الله؛ فلا يغتر المسلم بمدح الناس ولا يرائي بعبادته.',
    insightEn:
      'Sincerity solely for Allah is the decisive measure of accepted deeds, freeing the heart from seeking applause or ostentation.',
  },
  {
    id: 'qudsi-07-awliya-nawafil',
    number: 7,
    theme: 'closeness_remembrance',
    titleAr: 'من عادى لي ولياً فقد آذنته بالحرب',
    titleEn: 'Drawing Near Through Obligations and Voluntary Devotion',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'إِنَّ اللَّهَ قَالَ: «مَنْ عَادَى لِي وَلِيًّا فَقَدْ آذَنْتُهُ بِالْحَرْبِ، وَمَا تَقَرَّبَ إِلَيَّ عَبْدِي بِشَيْءٍ أَحَبَّ إِلَيَّ مِمَّا افْتَرَضْتُ عَلَيْهِ، وَمَا يَزَالُ عَبْدِي يَتَقَرَّبُ إِلَيَّ بِالنَّوَافِلِ حَتَّى أُحِبَّهُ، فَإِذَا أَحْبَبْتُهُ كُنْتُ سَمْعَهُ الَّذِي يَسْمَعُ بِهِ، وَبَصَرَهُ الَّذِي يُبْصِرُ بِهِ، وَيَدَهُ الَّتِي يَبْطِشُ بِهَا، وَرِجْلَهُ الَّتِي يَمْشِي بِهَا، وَإِنْ سَأَلَنِي لَأُعْطِيَنَّهُ، وَلَئِنِ اسْتَعَاذَنِي لَأُعِيذَنَّهُ».',
    textEn:
      'Allah says: "Nothing draws My servant nearer to Me more beloved than what I have enjoined upon him. And My servant continues to draw near to Me with voluntary acts of worship until I love him... Were he to ask Me, I would surely grant him, and were he to seek refuge with Me, I would surely protect him."',
    sourceAr: 'صحيح البخاري (٦٥٠٢)',
    sourceEn: 'Sahih al-Bukhari (6502)',
    gradeAr: 'صحيح البخاري',
    gradeEn: 'Sahih al-Bukhari',
    insightAr:
      'يرسم الحديث طريق الولاية الحقيقي الواضح: إتقان الفرائض أولاً، ثم المداومة على النوافل، فيرزق الله العبد سداداً في جوارحه وإجابة لدعائه.',
    insightEn:
      'Maps the clear path to divine love: steadfastness in obligatory duties followed by consistent voluntary devotion, leading to guarded senses and answered prayers.',
  },
  {
    id: 'qudsi-08-fasting-is-mine',
    number: 8,
    theme: 'tawhid_sincerity',
    titleAr: 'كل عمل ابن آدم له إلا الصوم فإنه لي',
    titleEn: 'Fasting Is Exclusively For Me',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'قَالَ اللَّهُ عَزَّ وَجَلَّ: «كُلُّ عَمَلِ ابْنِ آدَمَ لَهُ إِلَّا الصِّيَامَ فَإِنَّهُ لِي وَأَنَا أَجْزِي بِهِ، يَدَعُ شَهْوَتَهُ وَطَعَامَهُ مِنْ أَجْلِي».',
    textEn:
      'Allah the Almighty says: "Every deed of the son of Adam is for him except fasting; it is for Me and I Myself shall reward it, for he leaves his desire and food solely for My sake."',
    sourceAr: 'صحيح البخاري (٧٤٩٢) وصحيح مسلم (١١٥١)',
    sourceEn: 'Sahih al-Bukhari (7492) & Sahih Muslim (1151)',
    gradeAr: 'متفق عليه (صحيح)',
    gradeEn: 'Agreed Upon (Sahih)',
    insightAr:
      'الصيام عبادة سرّ بين العبد وربه لا يطّلع عليها إلا الله، ولذلك اختص الله نفسه بتقدير جزائها بغير حساب.',
    insightEn:
      'Fasting is an unseen devotion between servant and Lord, honored with an unbounded reward decreed directly by Allah.',
  },
  {
    id: 'qudsi-09-spend-i-spend',
    number: 9,
    theme: 'justice_ethics',
    titleAr: 'أنفق يا ابن آدم أُنفق عليك',
    titleEn: 'Spend in Charity, and I Will Spend on You',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'قَالَ اللَّهُ تَعَالَى: «أَنْفِقْ يَا ابْنَ آدَمَ أُنْفِقْ عَلَيْكَ».',
    textEn:
      'Allah the Exalted says: "Spend (in charity), O son of Adam, and I shall spend upon you."',
    sourceAr: 'صحيح البخاري (٥٣٥٢) وصحيح مسلم (٩٩٣)',
    sourceEn: 'Sahih al-Bukhari (5352) & Sahih Muslim (993)',
    gradeAr: 'متفق عليه (صحيح)',
    gradeEn: 'Agreed Upon (Sahih)',
    insightAr:
      'الصدقة والإنفاق على الأهل والمحتاجين لا ينقصان المال، بل يجلبان بركة الله وخلفه الواسع في الدنيا والآخرة.',
    insightEn:
      'Generosity toward family and those in need never diminishes wealth; it invites Allah’s direct provision and blessing.',
  },
  {
    id: 'qudsi-10-last-third-night',
    number: 10,
    theme: 'closeness_remembrance',
    titleAr: 'من يدعوني فأستجيب له',
    titleEn: 'Who Calls Upon Me That I May Answer Him',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الْآخِرُ فَيَقُولُ: «مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟ مَنْ يَسْأَلُنِي فَأُعْطِيَهُ؟ مَنْ يَسْتَغْفِرُنِي فَأَغْفِرَ لَهُ؟».',
    textEn:
      'In the final third of every night, our Lord announces: "Who is calling upon Me that I may answer him? Who is asking of Me that I may give him? Who is seeking My forgiveness that I may forgive him?"',
    sourceAr: 'صحيح البخاري (١١٤٥) وصحيح مسلم (٧٥٨)',
    sourceEn: 'Sahih al-Bukhari (1145) & Sahih Muslim (758)',
    gradeAr: 'متفق عليه (صحيح)',
    gradeEn: 'Agreed Upon (Sahih)',
    insightAr:
      'وقت السحر قبل الفجر هو أعظم أوقات الخلوة والمناجاة وإجابة الدعاء لمن أراد تفريج همّ أو قضاء حاجة أو مغفرة ذنب.',
    insightEn:
      'The pre-dawn quiet hours offer the noblest moment of solitude, prayer, and answered supplication.',
  },
  {
    id: 'qudsi-11-visiting-the-sick',
    number: 11,
    theme: 'justice_ethics',
    titleAr: 'مرض عبدي فلم تعده',
    titleEn: 'Serving Humanity Draws You Near to Allah',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'إِنَّ اللَّهَ عَزَّ وَجَلَّ يَقُولُ يَوْمَ الْقِيَامَةِ: «يَا ابْنَ آدَمَ مَرِضْتُ فَلَمْ تَعُدْنِي... أَمَا عَلِمْتَ أَنَّ عَبْدِي فُلَانًا مَرِضَ فَلَمْ تَعُدْهُ، أَمَا عَلِمْتَ أَنَّكَ لَوْ عُدْتَهُ لَوَجَدْتَنِي عِنْدَهُ؟ يَا ابْنَ آدَمَ اسْتَطْعَمْتُكَ فَلَمْ تُطْعِمْنِي... أَمَا عَلِمْتَ أَنَّكَ لَوْ أَطْعَمْتَهُ لَوَجَدْتَ ذَلِكَ عِنْدِي؟».',
    textEn:
      'On the Day of Resurrection Allah asks: "O son of Adam, I fell ill and you did not visit Me... Did you not know that My servant so-and-so fell ill, and had you visited him you would have found Me with him? I asked you for food and drink... had you fed him you would have found that reward with Me."',
    sourceAr: 'صحيح مسلم (٢٥٦٩)',
    sourceEn: 'Sahih Muslim (2569)',
    gradeAr: 'صحيح مسلم',
    gradeEn: 'Sahih Muslim',
    insightAr:
      'يرفع الإسلام شأن جبر الخواطر وعيادة المريض وإطعام الجائع وسقي العطشان إلى أسمى مراتب القرب من الله سبحانه وتعالى.',
    insightEn:
      'Elevates visiting the sick, feeding the hungry, and comforting the vulnerable to the highest expressions of devotion to Allah.',
  },
  {
    id: 'qudsi-12-paradise-prepared',
    number: 12,
    theme: 'mercy_forgiveness',
    titleAr: 'أعددت لعبادي الصالحين ما لا عين رأت',
    titleEn: 'Prepared for the Righteous Beyond Imagination',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (may Allah be pleased with him)',
    textAr:
      'قَالَ اللَّهُ تَعَالَى: «أَعْدَدْتُ لِعِبَادِي الصَّالِحِينَ مَا لَا عَيْنٌ رَأَتْ، وَلَا أُذُنٌ سَمِعَتْ، وَلَا خَطَرَ عَلَى قَلْبِ بَشَرٍ».',
    textEn:
      'Allah the Exalted says: "I have prepared for My righteous servants what no eye has ever seen, no ear has ever heard, and no human heart has ever imagined."',
    sourceAr: 'صحيح البخاري (٣٢٤٤) وصحيح مسلم (٢٨٢٤)',
    sourceEn: 'Sahih al-Bukhari (3244) & Sahih Muslim (2824)',
    gradeAr: 'متفق عليه (صحيح)',
    gradeEn: 'Agreed Upon (Sahih)',
    insightAr:
      'يُهوّن هذا الوعد الرباني كل مشقة يمر بها الإنسان في الدنيا، ويزرع في القلب شوقاً عظيماً لرضوان الله وجنته.',
    insightEn:
      'Lightens every earthly hardship by reminding the believer of an eternal reward far surpassing human imagination.',
  },
];
