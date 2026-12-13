import type { QuranVerseRef } from '../lib/humanAdhkarAudioService';

export interface ProphetIdentityRecord {
  fullNameAr: string;
  fullNameEn: string;
  fatherAr: string;
  fatherEn: string;
  motherAr: string;
  motherEn: string;
  tribeOrLineageAr: string;
  tribeOrLineageEn: string;
  spousesAr: string;
  spousesEn: string;
  childrenAr: string;
  childrenEn: string;
  birthPlaceAr: string;
  birthPlaceEn: string;
  lifespanOrMissionAr: string;
  lifespanOrMissionEn: string;
  deathPlaceAr: string;
  deathPlaceEn: string;
}

export interface ProphetStoryChapter {
  headingAr: string;
  headingEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  verse?: {
    surah: number;
    fromAyah: number;
    toAyah?: number;
    arabicText: string;
    referenceAr: string;
    referenceEn: string;
  };
}

export interface ProphetDeepRecord {
  identity: ProphetIdentityRecord;
  chapters: ProphetStoryChapter[];
}

export function extractChapterVerseRef(
  verse?: ProphetStoryChapter['verse']
): QuranVerseRef | undefined {
  if (!verse) return undefined;
  return { surah: verse.surah, fromAyah: verse.fromAyah, toAyah: verse.toAyah };
}

export const PROPHETS_DEEP_PART_1: Record<string, ProphetDeepRecord> = {
  adam: {
    identity: {
      fullNameAr: 'آدم عليه السلام (أبو البشر وأول الأنبياء)',
      fullNameEn: 'Adam (Peace be upon him) — Father of Humanity',
      fatherAr: 'خلقه الله بيديه من طين بلا أب',
      fatherEn: 'Created directly by Allah from clay (no father)',
      motherAr: 'خلقه الله بيديه من طين بلا أم',
      motherEn: 'Created directly by Allah from clay (no mother)',
      tribeOrLineageAr: 'أصل البشرية جمعاء وإليه ينتسب بنو آدم',
      tribeOrLineageEn: 'Origin of all humankind',
      spousesAr: 'السيدة حواء عليها السلام (خُلقت من ضلعه لتسكن إليه)',
      spousesEn: 'Lady Hawwa (Eve), peace be upon her',
      childrenAr: 'قابيل وهابيل وشيث (هبة الله) وبطون من الأبناء والبنات',
      childrenEn: 'Qabil, Habil, Seth (Shith), and generations of sons and daughters',
      birthPlaceAr: 'خُلق في الجنة يوم الجمعة، وهبط إلى الأرض للخلافة والعمارة',
      birthPlaceEn: 'Created on Friday in Paradise; descended to Earth as custodian',
      lifespanOrMissionAr: 'عاش ألف سنة إلا أربعين (٩٦٠ سنة، وقيل أتمّ ألف سنة — صحيح الترمذي وابن كثير)',
      lifespanOrMissionEn: 'Lived approx. 960–1,000 years (classical reports in Al-Tirmidhi & Ibn Kathir)',
      deathPlaceAr: 'توفي يوم الجمعة وغسّلته الملائكة، واختلف المؤرخون بين مكة (جبل أبي قبيس) أو الهند',
      deathPlaceEn: 'Passed away on Friday; classically associated with Makkah or India',
    },
    chapters: [
      {
        headingAr: '١. خلق آدم عليه السلام وتكريمه بالعلم وإسجاد الملائكة',
        headingEn: '1. Creation of Adam, Honor of Knowledge & Prostration of Angels',
        paragraphsAr: [
          'أخبر الله تعالى ملائكته قبل خلق آدم أنه جاعل في الأرض خليفةً يعمّرها بالتوحيد والعدل، فتساءلت الملائكة استفساراً لا اعتراضاً عن حكمة خلق من قد يسفك الدماء، فأجابهم الحق سبحانه: إني أعلم ما لا تعلمون.',
          'قبض الله قبضة من جميع أديم الأرض — السهل والحزن والأبيض والأحمر والأسود — فجاء بنو آدم على قدر ذلك في طباعهم وألوانهم، ثم سوّاه الله بيديه الكريمتين من صلصال من حمأ مسنون ونفخ فيه من روحه، فعلّمه الأسماء كلها: أسماء الأشياء ومسمياتها وخواصها.',
          'عرض الله تلك المسميات على الملائكة فعجزوا وقالوا: سبحانك لا علم لنا إلا ما علمتنا، فلما أنبأهم آدم بأسمائها ظهر شرف العلم الذي كرّم الله به الإنسان، فأمر الملائكة بالسجود له سجود تحية وتكريم، فسجدوا كلهم أجمعون إلا إبليس أبى واستكبر وكان من الكافرين، وقال غروراً: أنا خير منه خلقتني من نار وخلقته من طين.'
        ],
        paragraphsEn: [
          'Before creating Adam, Allah informed the angels that He would place a steward upon Earth. Allah fashioned Adam with His own hands from earth gathered across all soils and breathed into him His spirit, then taught him the names and realities of all things.',
          'When Adam demonstrated this divinely bestowed knowledge, the angels prostrated in honor by Allah’s command—except Iblis, whose pride and envy sparked the ancient struggle between guidance and temptation.'
        ],
        verse: {
          surah: 2,
          fromAyah: 31,
          arabicText: 'وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى الْمَلَائِكَةِ فَقَالَ أَنبِئُونِي بِأَسْمَاءِ هَٰؤُلَاءِ إِن كُنتُمْ صَادِقِينَ',
          referenceAr: 'سورة البقرة · الآية ٣١',
          referenceEn: 'Surah Al-Baqarah · Ayah 31',
        },
      },
      {
        headingAr: '٢. سكنى الجنة ووسوسة إبليس ومدرسة التوبة الصادقة',
        headingEn: '2. Dwelling in Paradise, Temptation & The School of Repentance',
        paragraphsAr: [
          'خلق الله لآدم زوجه حواء ليسكن إليها وأسكنهما الجنة يأكلان منها رغداً حيث شاءا، ونهاهما عن شجرة واحدة اختباراً للطاعة، وحذّرهما من إبليس أنه عدو مبين. لكن إبليس أقسم لهما بالله كاذباً أنه لهما من الناصحين، وزعم أن الأكل منها يورث الملك والخلود.',
          'فلما ذاقا الشجرة بدت لهما سوآتهما وطفقا يخصفان عليهما من ورق الجنة حياءً وندماً. وهنا ظهر الفارق الجوهري بين معصية الكبر ومعصية الضعف البشري؛ إذ لم يجادل آدم ولم يتكبر، بل تلقّى من ربه كلمات التوبة الخالدة واعترف بذنبه، فاجتباه ربه وتاب عليه وهداه.'
        ],
        paragraphsEn: [
          'Settled with Hawwa in Paradise and warned against one tree and against Satan’s enmity, they slipped after Iblis swore falsely as an advisor. Rather than justifying their mistake, they immediately turned to Allah in sincere remorse and were completely forgiven.'
        ],
        verse: {
          surah: 7,
          fromAyah: 23,
          arabicText: 'قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
          referenceAr: 'سورة الأعراف · الآية ٢٣',
          referenceEn: 'Surah Al-A‘raf · Ayah 23',
        },
      },
      {
        headingAr: '٣. الهبوط إلى الأرض وقصة ابني آدم ووصية التوحيد',
        headingEn: '3. Life on Earth, Story of His Two Sons & Legacy of Tawhid',
        paragraphsAr: [
          'هبط آدم وحواء إلى الأرض لعمارتها بالعبادة والعمل، فعلّم آدم أبناءه الزراعة والحرف وطاعة الله. وفي حياته وقعت أول جريمة حسد وبغي على الأرض بين ابنيه قابيل وهابيل؛ حين تقبّل الله قربان هابيل لتقواه ولم يتقبل من قابيل، فبسط قابيل يده بالقتل بينما ضرب هابيل أروع مثل في الورع قائلاً: لئن بسطت إليّ يدك لتقتلني ما أنا بباسط يدي إليك لأقتلك إني أخاف الله رب العالمين.',
          'عاش آدم قروناً يرى نسله يتكاثر على توحيد الله، ورزقه الله ولده شيثاً عليه السلام الذي حمل أمانة الهداية من بعده، ولما حضرت آدم الوفاة قبضت الملائكة روحه وغسّلته وكفّنته وصلّت عليه ودفنته وقالت لبنيه: هذه سنتكم في موتاكم.'
        ],
        paragraphsEn: [
          'On Earth, Adam taught his children worship, farming, and craftsmanship. He also witnessed humanity’s first tragedy of envy between his two sons, where Habil’s piety contrasted sharply with Qabil’s jealousy. Adam passed on pure monotheism to his righteous son Seth, leaving humanity upon Tawhid for ten generations.'
        ],
      },
    ],
  },
  idris: {
    identity: {
      fullNameAr: 'إدريس (أخنوخ) بن يرد بن مهلائيل عليه السلام',
      fullNameEn: 'Idris (Enoch), son of Jared (Peace be upon him)',
      fatherAr: 'يرد بن مهلائيل (من ذرية شيث بن آدم عليهما السلام)',
      fatherEn: 'Jared, descendant of Seth son of Adam',
      motherAr: 'لم يثبت اسمها في نص صحيح',
      motherEn: 'Not named in authenticated Islamic texts',
      tribeOrLineageAr: 'الجيل السادس من ذرية آدم، وهو جد والد نبي الله نوح عليه السلام',
      tribeOrLineageEn: 'Sixth generation from Adam; forefather of Prophet Nuh',
      spousesAr: 'لم يثبت عدد أو أسماء زوجاته في نص صحيح',
      spousesEn: 'Not detailed in authenticated texts',
      childrenAr: 'متوشلخ (جد نبي الله نوح عليه السلام)',
      childrenEn: 'Methuselah (grandfather of Prophet Nuh)',
      birthPlaceAr: 'بابل بالعراق (وقيل منف بمصر القديمة على قول بعض المؤرخين)',
      birthPlaceEn: 'Babylon in Mesopotamia (some historians also cite ancient Egypt)',
      lifespanOrMissionAr: 'عاش قرابة ٣٦٥ عاماً قبل رفعه إلى المكان العلي (ابن كثير)',
      lifespanOrMissionEn: 'Lived approx. 365 years prior to his elevation (Ibn Kathir)',
      deathPlaceAr: 'رفعه الله مكاناً عليّاً، والتقى به النبي ﷺ في السماء الرابعة ليلة المعراج',
      deathPlaceEn: 'Elevated by Allah to a lofty station; met Prophet Muhammad ﷺ in the Fourth Heaven',
    },
    chapters: [
      {
        headingAr: '١. النسب المبارك وبزوغ العلم والكتابة بالقلم',
        headingEn: '1. Noble Lineage & The Dawn of Writing and Learning',
        paragraphsAr: [
          'كان إدريس عليه السلام أول نبي بُعث بعد آدم وشيث عليهما السلام، وقد أدرك من حياة جده الأعلى آدم عليه السلام قرابة ثلاثمائة سنة على ما ذكره المؤرخون، فتشبّع بفطرة التوحيد الصافية.',
          'أنزل الله عليه ثلاثين صحيفة كما ورد في الآثار، وكان عليه السلام غزير العبادة، محباً للعلم والعمل؛ فذكرت كتب التاريخ أنه أول من خطّ بالقلم، وأول من خاط الثياب ولبس المخيط بعد أن كان الناس يلبسون الجلود، وعلّم قومه ضبط الموازين ومراصد النجوم وتنظيم المدن.'
        ],
        paragraphsEn: [
          'Idris was the first Prophet raised after Adam and Seth. Classical sources describe him as uniting intense devotion with foundational civilizational crafts—pioneering writing with the pen, tailoring garments, and teaching orderly measurement.'
        ],
      },
      {
        headingAr: '٢. دعوته لقومه ورفعه إلى المكان العلي',
        headingEn: '2. His Call to Righteousness & Lofty Elevation',
        paragraphsAr: [
          'دعا إدريس الناس إلى إخلاص العبادة لله، وإقام الصلاة، والصدق في القول، والبعد عن الظلم والفساد، وكان يرفع له كل يوم من العمل الصالح مثل عمل أهل الأرض في زمانه لشغفه بالطاعة والذكر.',
          'أثنى الله عليه في القرآن بالصديقية والنبوة والصبر، ورفعه مكاناً عليّاً. وقد ثبت في الصحيحين في حديث الإسراء والمعراج أن النبي محمداً ﷺ مرّ به في السماء الرابعة فرحّب به قائلاً: «مرحباً بالأخ الصالح والنبي الصالح».'
        ],
        paragraphsEn: [
          'Calling his people to prayer, truthfulness, and justice, Idris earned Allah’s praise for truthfulness and patience. During Al-Mi‘raj, Prophet Muhammad ﷺ greeted him in the Fourth Heaven.'
        ],
        verse: {
          surah: 19,
          fromAyah: 56,
          toAyah: 57,
          arabicText: 'وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ ۚ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا ۝ وَرَفَعْنَاهُ مَكَانًا عَلِيًّا',
          referenceAr: 'سورة مريم · الآيتان ٥٦–٥٧',
          referenceEn: 'Surah Maryam · Ayat 56–57',
        },
      },
    ],
  },
  nuh: {
    identity: {
      fullNameAr: 'نوح بن لامك بن متوشلخ بن إدريس عليه السلام (شيخ المرسلين)',
      fullNameEn: 'Nuh (Noah), son of Lamech — First of Ulul-Azm',
      fatherAr: 'لامك بن متوشلخ بن إدريس عليه السلام',
      fatherEn: 'Lamech, descendant of Prophet Idris',
      motherAr: 'لم يثبت اسمها في نص صحيح',
      motherEn: 'Not named in authenticated Islamic texts',
      tribeOrLineageAr: 'الأب الثاني للبشرية؛ من أبنائه الثلاثة تفرعت أمم الأرض بعد الطوفان',
      tribeOrLineageEn: 'Second father of humanity after the Great Flood',
      spousesAr: 'امرأته (ضرب الله بها مثلاً في سورة التحريم لأنها خانته في العقيدة ولم تؤمن)',
      spousesEn: 'His wife (mentioned in Surah At-Tahrim as disbelieving in his message)',
      childrenAr: 'سام، وحام، ويافث (الذين آمنوا ونجوا)، وكنعان/يام (الذي غرق لكفره)',
      childrenEn: 'Sam, Ham, Yafith (saved believers), and one disbelieving son who drowned',
      birthPlaceAr: 'أرض الرافدين (جنوب العراق القديم)',
      birthPlaceEn: 'Ancient Mesopotamia (Southern Iraq)',
      lifespanOrMissionAr: 'دعا قومه ٩٥٠ سنة، وعاش قبل الدعوة وبعد الطوفان أكثر من ألف سنة (ابن كثير)',
      lifespanOrMissionEn: '950 years calling his people; total lifespan over 1,000 years',
      deathPlaceAr: 'توفي بعد الطوفان بقرون، وذُكر في الآثار أنه دُفن قرب المسجد الحرام أو بالبقاع',
      deathPlaceEn: 'Passed centuries after the Flood; classically linked to Makkah or the Levant',
    },
    chapters: [
      {
        headingAr: '١. كيف نشأ الشرك لأول مرة وبعثة أول رسول إلى الأرض',
        headingEn: '1. The Origin of Idolatry & Mission of the First Messenger',
        paragraphsAr: [
          'بقيت البشرية بعد آدم عشرة قرون على التوحيد الصافي، حتى مات خمسة من الصالحين: ودّ وسواع ويغوث ويعوق ونسر، فوسوس الشيطان لقومهم أن ينصبوا لهم تماثيل في مجالسهم لتذكرهم بالعبادة. فلما هلك ذلك الجيل وذَهب العلم، عُبدت تلك التماثيل من دون الله.',
          'عندئذ بعث الله نبيه نوحاً عليه السلام أول رسول إلى أهل الأرض، يحمل رسالة كل الأنبياء: اعبدوا الله ما لكم من إله غيره.'
        ],
        paragraphsEn: [
          'For ten generations after Adam, humanity remained upon monotheism until excessive veneration of five pious ancestors slowly turned into idol worship. Allah then dispatched Nuh as the very first Messenger to restore pure Tawhid.'
        ],
      },
      {
        headingAr: '٢. تسعمائة وخمسون عاماً من الصبر والدعوة بكل وسيلة',
        headingEn: '2. 950 Years of Unyielding Patience and Wisdom',
        paragraphsAr: [
          'لبث نوح عليه السلام في قومه ألف سنة إلا خمسين عاماً، يدعوهم ليلاً ونهاراً، سراً وجهاراً، يجمعهم تارة ويكلمهم فرادى تارة أخرى، ويذكّرهم بعظمة خلق السماوات والقمر والشمس والأرض، وببركة الاستغفار الذي يدرّ المطر والرزق والبنين.',
          'لكن الملأ المستكبرين وضعوا أصابعهم في آذانهم واستغشوا ثيابهم، وعابوا عليه أن أتباعه من الضعفاء والفقراء وطالبوه بطردهم، فأبى نوح قائلاً: وما أنا بطارد الذين آمنوا! حتى أوحى الله إليه أنه لن يؤمن من قومك إلا من قد آمن.'
        ],
        paragraphsEn: [
          'For 950 years, Nuh appealed privately and publicly, pointing to the wonders of the cosmos and the blessings of seeking forgiveness. Yet the arrogant elite plugged their ears and mocked the humble believers who followed him, until Allah revealed that no more would believe.'
        ],
        verse: {
          surah: 71,
          fromAyah: 10,
          toAyah: 11,
          arabicText: 'فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا',
          referenceAr: 'سورة نوح · الآيتان ١٠–١١',
          referenceEn: 'Surah Nuh · Ayat 10–11',
        },
      },
      {
        headingAr: '٣. صناعة السفينة والطوفان العظيم وابتلاء الابن',
        headingEn: '3. Building the Ark, The Great Flood & The Trial of His Son',
        paragraphsAr: [
          'أمر الله نوحاً أن يصنع الفلك بأعين الله ووحيه في أرض يابسة بعيدة عن البحر، فكلما مرّ به ملأ من قومه سخروا منه وهو صابر واثق بوعد الله. فلما جاء الأمر وفار التنور، حمل فيها من كل زوجين اثنين وأهله ومن آمن معه — وكانوا قلة لم يتجاوزوا ثمانين نفساً على المشهور.',
          'فتحت السماء بماء منهمر وتفجرت الأرض عيوناً، وصارت الأمواج كالجبال. ونادى نوح ابنه الذي انعزل مع الكافرين بشفقة الأب: يا بني اركب معنا، لكن الابن اغترّ بالجبل، فحال بينهما الموج، وتعلّم نوح من ربه درس العقيدة الخالد أن الصلة الكبرى هي صلة العمل الصالح، ثم استوت السفينة على جبل الجودي وبدأت صفحة جديدة للبشرية.'
        ],
        paragraphsEn: [
          'Building the Ark under divine instruction amid mockery, Nuh boarded the believers and pairs of creatures when the waters surged. Despite his heartbreaking plea to his disbelieving son, the waves separated them. Finally, the waters receded, the Ark settled on Mount Al-Judi, and humanity began anew through Nuh’s believing lineage.'
        ],
        verse: {
          surah: 11,
          fromAyah: 44,
          arabicText: 'وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي وَغِيضَ الْمَاءُ وَقُضِيَ الْأَمْرُ وَاسْتَوَتْ عَلَى الْجُودِيِّ',
          referenceAr: 'سورة هود · الآية ٤٤',
          referenceEn: 'Surah Hud · Ayah 44',
        },
      },
    ],
  },
  hud: {
    identity: {
      fullNameAr: 'هود بن شالخ بن أرفخشذ بن سام بن نوح عليه السلام',
      fullNameEn: 'Hud, descendant of Sam son of Nuh (Peace be upon him)',
      fatherAr: 'شالخ (وقيل عبد الله بن رباح) من ذرية سام بن نوح',
      fatherEn: 'Shalikh (from the Arab lineage of Sam son of Nuh)',
      motherAr: 'لم يثبت اسمها في نص صحيح',
      motherEn: 'Not named in authenticated texts',
      tribeOrLineageAr: 'أحد الأنبياء العرب الأربعة · من قبيلة عاد الأولى (العرب البائدة)',
      tribeOrLineageEn: 'One of the four Arabian Prophets · Tribe of ‘Ad',
      spousesAr: 'لم يثبت تفصيل أسماء زوجاته في نص صحيح',
      spousesEn: 'Not named in authenticated texts',
      childrenAr: 'ذرية مؤمنة نجت معه في حضرموت ومكة (منهم قحطان على قول المؤرخين)',
      childrenEn: 'Believing descendants who survived with him in Southern Arabia',
      birthPlaceAr: 'الأحقاف بين حضرموت وعُمان بجنوب الجزيرة العربية',
      birthPlaceEn: 'Al-Ahqaf between Hadramawt and Oman',
      lifespanOrMissionAr: 'عاش قرابة ١٥٠ إلى ٤٦٤ سنة في روايات المؤرخين (البداية والنهاية)',
      lifespanOrMissionEn: 'Long lifespan reported in classical chronicles (Al-Bidayah wan-Nihayah)',
      deathPlaceAr: 'حضرموت باليمن (المشهور) وقيل بمكة المكرمة',
      deathPlaceEn: 'Hadramawt in Yemen (most famous report) or Makkah',
    },
    chapters: [
      {
        headingAr: '١. حضارة عاد الجبارة وغرور القوة المادية',
        headingEn: '1. The Mighty Civilization of ‘Ad & The Illusion of Power',
        paragraphsAr: [
          'سكن قوم عاد منطقة الأحقاف — وهي الرمال الملتوية الخصبة جنوب الجزيرة العربية — وقد وهبهم الله بسطة في الأجسام وطولاً وقوةً لم تُؤتَ لقوم قبلهم، فبنوا قصوراً شاهقة ذات أعمدة ومصانع للماء كأنهم يخلدون في الدنيا.',
          'لكن النعمة بلا شكر تحولت إلى طغيان؛ فعبدوا الأوثان وتجبّروا على جيرانهم وقالوا بزهوٍ أعمى: من أشدّ منا قوة؟ فأرسل الله إليهم أخاهم هوداً عليه السلام، فصيحاً حكيماً من أوسطهم نسباً.'
        ],
        paragraphsEn: [
          'Settling the fertile sands of Al-Ahqaf, ‘Ad built towering monuments and boasted of unmatched physical power while falling into idolatry and oppression. Allah sent their respected kinsman Hud to call them back to humility and Tawhid.'
        ],
      },
      {
        headingAr: '٢. تحدي التوكل والريح الصرصر العاتية',
        headingEn: '2. Courage of Tawakkul & The Devastating Wind',
        paragraphsAr: [
          'واجه هود قومه بالحجة الهادئة، فذكّرهم بنعم الله عليهم ودعاهم للاستغفار ليزيدهم الله قوة إلى قوتهم. فلما اتهموه بالسفاهة وهدّدوه بآلهتهم، وقف وحده بثبات المؤمن الواثق بربه وأعلن توكله التام على الله الذي بيده ناصية كل دابة.',
          'أصابهم القحط ثلاث سنين، ثم رأوا سحابة سوداء مقبلة فظنّوها مطراً يروي أوديتهم، فإذا هي ريح صرصر عاتية سخّرها الله عليهم سبع ليالٍ وثمانية أيام حسوماً، اقتلعتهم كأنهم أعجاز نخل خاوية، ونجّى الله هوداً ومن آمن معه برحمته.'
        ],
        paragraphsEn: [
          'When ‘Ad mocked him and threatened him with their idols, Hud stood fearless in absolute trust in Allah. After years of drought, a dark cloud they hoped was rain unleashed a freezing hurricane for seven nights and eight days—sweeping away their arrogance while Allah delivered Hud and the believers.'
        ],
        verse: {
          surah: 11,
          fromAyah: 56,
          arabicText: 'إِنِّي تَوَكَّلْتُ عَلَى اللَّهِ رَبِّي وَرَبِّكُم ۚ مَّا مِن دَابَّةٍ إِلَّا هُوَ آخِذٌ بِنَاصِيَتِهَا ۚ إِنَّ رَبِّي عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ',
          referenceAr: 'سورة هود · الآية ٥٦',
          referenceEn: 'Surah Hud · Ayah 56',
        },
      },
    ],
  },
  salih: {
    identity: {
      fullNameAr: 'صالح بن عبيد بن ماسح عليه السلام (نبي قوم ثمود)',
      fullNameEn: 'Salih, son of ‘Ubayd (Peace be upon him) — Prophet to Thamud',
      fatherAr: 'عبيد بن ماسح من ذرية سام بن نوح عليه السلام',
      fatherEn: '‘Ubayd, descendant of Sam son of Nuh',
      motherAr: 'لم يثبت اسمها في نص صحيح',
      motherEn: 'Not named in authenticated texts',
      tribeOrLineageAr: 'أحد الأنبياء العرب الأربعة · من أشراف قبيلة ثمود',
      tribeOrLineageEn: 'One of the four Arabian Prophets · Noble lineage of Thamud',
      spousesAr: 'لم يثبت تفصيل أسماء زوجاته في نص صحيح',
      spousesEn: 'Not named in authenticated texts',
      childrenAr: 'لم يثبت تفصيل أسماء أبنائه في نص صحيح',
      childrenEn: 'Not named in authenticated texts',
      birthPlaceAr: 'الحِجر (مدائن صالح) شمال غرب الجزيرة العربية',
      birthPlaceEn: 'Al-Hijr (Mada’in Salih), northwestern Arabia',
      lifespanOrMissionAr: 'دعا قومه عقوداً حتى نجا مع المؤمنين وهجر ديار الظالمين',
      lifespanOrMissionEn: 'Called Thamud for decades before migrating with the believers',
      deathPlaceAr: 'هاجر بعد هلاك ثمود إلى فلسطين (الرملة) وقيل إلى مكة أو حضرموت',
      deathPlaceEn: 'Migrated after Thamud’s destruction to Palestine, Makkah, or Hadramawt',
    },
    chapters: [
      {
        headingAr: '١. أصحاب الحجر ونحت الجبال ودعوة صالح الحكيمة',
        headingEn: '1. The Carvers of Al-Hijr & Salih’s Compassionate Call',
        paragraphsAr: [
          'أخلف الله قبيلة ثمود في الأرض بعد عاد، فاستوطنوا وادي الحِجر بين المدينة وتبوك، وكانوا أهل هندسة وبراعة ينحتون من الجبال الصلبة بيوتاً وقصوراً فارهة، ويتمتعون بالجنات والعيون والزروع.',
          'فلما عبدوا الأوثان أرسل الله إليهم أخاهم صالحاً وكان قبل نبوته محبوباً مرجوّاً فيهم لعقله وأمانته، حتى قالوا له: قد كنت فينا مرجوّاً قبل هذا! فبيّن لهم أن الله أنشأهم من الأرض واستعمرهم فيها ليعبدوه ويعمروا بالخير لا بالفساد.'
        ],
        paragraphsEn: [
          'Succeeding ‘Ad, Thamud excelled in carving grand residences into rocky mountains at Al-Hijr. Allah sent their widely respected kinsman Salih to remind them that stewardship of the earth belongs to gratitude and monotheism.'
        ],
      },
      {
        headingAr: '٢. معجزة الناقة وتآمر التسعة رهط والصيحة',
        headingEn: '2. Miracle of the She-Camel, The Nine Conspirators & The Blast',
        paragraphsAr: [
          'اقترح قومه عليه آيةً معجزة تعجز البشر: أن يخرج الله لهم من صخرة صماء عينوها ناقةً عشراء عظيمة. فصلى صالح ودعا ربه فانشقت الصخرة أمام أعينهم وخرجت ناقة الله كما وصفوا تماماً، فآمن بعضهم وأصرّ المترفون على الكبر.',
          'جعل الله للناقة يوماً تشرب فيه من البئر وتدرّ لبناً يكفي القوم جميعاً، ولهم يوم يشربون فيه. لكن تسعة رهط مفسدين في المدينة تقاسموا بالله ليبيّتوه وأهله، فتجرّأ أشقاهم فعقر الناقة، فأنذرهم صالح بتمتّع ثلاثة أيام لا تنقضي حتى يصبحوا في دارهم جاثمين، فجاءتهم الصيحة والرجفة ونجّى الله صالحاً ومن آمن معه.'
        ],
        paragraphsEn: [
          'Challenged to produce a living she-camel from solid rock, Salih prayed and the rock split open to reveal Allah’s clear sign. Although the she-camel gave abundant milk, nine corrupt plotters hamstrung her in defiance. After a three-day warning, a thunderous blast overtook the wrongdoers while Salih and the believers were rescued.'
        ],
        verse: {
          surah: 11,
          fromAyah: 61,
          arabicText: 'هُوَ أَنشَأَكُم مِّنَ الْأَرْضِ وَاسْتَعْمَرَكُمْ فِيهَا فَاسْتَغْفِرُوهُ ثُمَّ تُوبُوا إِلَيْهِ ۚ إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ',
          referenceAr: 'سورة هود · الآية ٦١',
          referenceEn: 'Surah Hud · Ayah 61',
        },
      },
    ],
  },
  ibrahim: {
    identity: {
      fullNameAr: 'إبراهيم بن تارخ (آزر) عليه السلام (خليل الرحمن وأبو الأنبياء)',
      fullNameEn: 'Ibrahim (Abraham) — Khalilullah & Father of Prophets',
      fatherAr: 'تارخ (وآزر لقبه أو اسمه الثاني، من ذرية سام بن نوح)',
      fatherEn: 'Tarikh (Azar), from the lineage of Sam son of Nuh',
      motherAr: 'أُميلة (على ما ورد في كتب التاريخ، ولم يثبت في نص مرفوع)',
      motherEn: 'Historically cited as Amilah (not named in Quran/Hadith)',
      tribeOrLineageAr: 'الكلدانيون ببابل ثم أصل العرب المستعربة وبني إسرائيل',
      tribeOrLineageEn: 'Patriarch of both the Ishmaelite Arab and Israelite lineages',
      spousesAr: 'السيدة سارة (أم إسحاق)، السيدة هاجر المصرية (أم إسماعيل)، ثم قطورة بعدهما',
      spousesEn: 'Lady Sarah (mother of Ishaq), Lady Hajar of Egypt (mother of Ismail), and Qanturah',
      childrenAr: 'إسماعيل (البكر)، إسحاق، ومدين وآخرون من قطورة',
      childrenEn: 'Ismail (firstborn), Ishaq, Midian, and other sons',
      birthPlaceAr: 'بابل (أور / كوثى) بالعراق القديم',
      birthPlaceEn: 'Babylon (Ur / Kutha) in ancient Iraq',
      lifespanOrMissionAr: 'عاش قرابة ١٧٥ إلى ٢٠٠ عاماً (ابن كثير في البداية والنهاية)',
      lifespanOrMissionEn: 'Lived approx. 175–200 years (Ibn Kathir)',
      deathPlaceAr: 'مدينة الخليل بفلسطين المباركة (الحرم الإبراهيمي)',
      deathPlaceEn: 'Hebron (Al-Khalil), Palestine',
    },
    chapters: [
      {
        headingAr: '١. نشأة الفطرة السليمة ومناظرة الكواكب والأصنام والنمرود',
        headingEn: '1. Awakening of Reason, The Stars, Idols & Debate with Nimrod',
        paragraphsAr: [
          'وُلد إبراهيم عليه السلام في بابل حيث كان الناس يعبدون الأصنام والكواكب، وكان أبوه نفسه يصنع الأصنام ويبيعها. لكن الله آتى إبراهيم رشده من صغره؛ فأدار مع قومه حواراً عقلياً بارعاً حول الكوكب والقمر والشمس ليريهم أن ما يأفل ويزول لا يصلح أن يكون إلهاً.',
          'ودعا أباه بأرقّ عبارات الأدب («يا أبتِ») رغم غلظة أبيه، ثم حطّم الأصنام في يوم عيدهم وترك كبيرهم ليقيم عليهم الحجة العقلية بأنها لا تنطق ولا تدفع عن نفسها. وحين استدعاه الملك المتجبّر النمرود وادّعى أنه يحيي ويميت، أفحمه إبراهيم بحجة الشمس: فإن الله يأتي بالشمس من المشرق فأت بها من المغرب، فبُهت الذي كفر.'
        ],
        paragraphsEn: [
          'Born in idolatrous Babylon, young Ibrahim guided his people with calm reasoning—showing that vanishing stars, moon, and sun cannot be God, addressing his father with unmatched tenderness, exposing the helplessness of carved idols, and silencing the tyrant Nimrod with the rising of the sun.'
        ],
      },
      {
        headingAr: '٢. معجزة النار برداً وسلاماً والهجرة إلى الشام ومصر',
        headingEn: '2. Miracle of the Cool Fire & Migration to the Levant and Egypt',
        paragraphsAr: [
          'لما عجزوا عن الحجة أوقدوا له ناراً عظيمة في بنيان ضخم وألقوه فيها بالمنجنيق، فثبت قلبه وقال: «حسبنا الله ونعم الوكيل»، فأمر الله النار أن تكون برداً وسلاماً على إبراهيم، فلم تحرق منه إلا وثاقه وخرج منها سالماً أمام دهشة الجميع.',
          'هاجر إبراهيم وزوجه سارة وابن أخيه لوط إلى بلاد الشام وفلسطين، وزار مصر حيث حفظ الله السيدة سارة من بطش الملك الظالم وأهداها الملك السيدة هاجر المصرية لتخدمها وتكون فيما بعد أم نبي الله إسماعيل وجدة العرب.'
        ],
        paragraphsEn: [
          'Hurled into a massive bonfire when arguments failed, Ibrahim trusted solely in Allah—and Allah turned the inferno into coolness and peace. Migrating through Palestine and Egypt, he received Lady Hajar of Egypt, honored later as the mother of Prophet Ismail.'
        ],
        verse: {
          surah: 21,
          fromAyah: 69,
          arabicText: 'قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ',
          referenceAr: 'سورة الأنبياء · الآية ٦٩',
          referenceEn: 'Surah Al-Anbiya · Ayah 69',
        },
      },
      {
        headingAr: '٣. ابتلاء مكة والذبح وبناء الكعبة والدعاء ببعثة محمد ﷺ',
        headingEn: '3. Settling Makkah, The Great Sacrifice & Raising the Ka‘bah',
        paragraphsAr: [
          'بعد أن رزقه الله على الكبر ابنه البكر إسماعيل من هاجر، أمره الله أن يسكنهما في وادٍ غير ذي زرع عند بيته المحرم، فتركهما ثقةً بالله ودعا لهما بالرزق وأفئدة الناس، ففجّر الله لهما زمزم. ثم جاء الاختبار الأعظم في رؤيا الذبح، فامتثل الأب والابن بأسمى تسليم، ففداه الله بذبح عظيم.',
          'وبشّرته الملائكة بإسحاق ومن وراء إسحاق يعقوب، ثم عاد إلى مكة فرفع مع ابنه إسماعيل قواعد البيت الحرام وأذّن في الناس بالحج، ودعا ربه أن يبعث في ذريته بمكة رسولاً يتلو عليهم آياته ويعلمهم الكتاب والحكمة، فكان سيدنا محمد ﷺ دعوة أبيه إبراهيم.'
        ],
        paragraphsEn: [
          'Settling Hajar and infant Ismail in Makkah where Zamzam burst forth, passing the supreme test of sacrifice, receiving angelic tidings of Ishaq and Yaqub, and raising the Sacred Ka‘bah alongside Ismail, Ibrahim prayed for the final Messenger—answered centuries later in Prophet Muhammad ﷺ.'
        ],
        verse: {
          surah: 2,
          fromAyah: 127,
          toAyah: 129,
          arabicText: 'وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
          referenceAr: 'سورة البقرة · الآية ١٢٧',
          referenceEn: 'Surah Al-Baqarah · Ayah 127',
        },
      },
    ],
  },
  lut: {
    identity: {
      fullNameAr: 'لوط بن هاران بن تارخ عليه السلام (ابن أخي نبي الله إبراهيم)',
      fullNameEn: 'Lut (Lot), son of Haran (Peace be upon him)',
      fatherAr: 'هاران بن تارخ (أخو نبي الله إبراهيم عليه السلام)',
      fatherEn: 'Haran, brother of Prophet Ibrahim',
      motherAr: 'لم يثبت اسمها في نص صحيح',
      motherEn: 'Not named in authenticated texts',
      tribeOrLineageAr: 'آل إبراهيم الخليل عليه السلام',
      tribeOrLineageEn: 'Household of Prophet Ibrahim',
      spousesAr: 'امرأته (كانت من الغابرين لأنها أعانت القوم ولم تؤمن)',
      spousesEn: 'His wife (stayed behind with the disbelieving townsfolk)',
      childrenAr: 'ابنتاه المؤمنتان (نجتا معه بأمر الله)',
      childrenEn: 'His two believing daughters who were saved with him',
      birthPlaceAr: 'بابل بالعراق، ثم هاجر مع عمه إبراهيم إلى الشام',
      birthPlaceEn: 'Babylon, later migrating with Uncle Ibrahim to the Levant',
      lifespanOrMissionAr: 'عاش ودعا أهل سدوم عقوداً حتى نجا بأهله المؤمنين',
      lifespanOrMissionEn: 'Called the cities of Sodom for decades until divine deliverance',
      deathPlaceAr: 'بلاد الشام (قرب الخليل أو شرق الأردن)',
      deathPlaceEn: 'The Levant (near Hebron / eastern Jordan)',
    },
    chapters: [
      {
        headingAr: '١. أول المؤمنين بإبراهيم وبعثته إلى قرى سدوم',
        headingEn: '1. Early Faith with Ibrahim & Mission to Sodom',
        paragraphsAr: [
          'آمن لوط عليه السلام بعمه إبراهيم منذ بداية دعوته في بابل وهاجر معه إلى أرض الشام وفلسطين، ثم اصطفاه الله بالنبوة والرسالة وآتاه حكماً وعلماً، وأرسله إلى أهل سدوم وقرى الغور بمنطقة البحر الميت.',
          'كانت تلك القرى غارقة في الفساد الأخلاقي؛ يأتون فاحشة لم يسبقهم بها أحد من العالمين، ويقطعون السبيل ويظلمون الغرباء، فدعاهم لوط بالغيرة والحكمة إلى التوحيد والعفة والفطرة السليمة.'
        ],
        paragraphsEn: [
          'Believing in Ibrahim from the start and migrating to the Levant, Lut was sent to the prosperous yet deeply corrupt towns of Sodom to call them back to monotheism, hospitality, and natural moral purity.'
        ],
      },
      {
        headingAr: '٢. ضيافة الملائكة وطمس الأعين ونجاة المؤمنين',
        headingEn: '2. Angelic Guests, Protection & Midnight Deliverance',
        paragraphsAr: [
          'لم يستجب القوم لدعوة لوط بل هددوه بإخراجه وأهله قائلين: أخرجوهم من قريتكم إنهم أناس يتطهرون! وجاءت الملائكة الكرام — جبريل وميكائيل وإسرافيل — في صورة شباب حسان الوجوه بعد أن بشّروا إبراهيم بإسحاق، فضاق لوط بهم ذرعاً خوفاً على ضيوفه من اعتداء قومه.',
          'وحين هجم القوم على باب داره طمس جبريل أعينهم، وأخبرت الملائكة لوطاً بحقيقتهم وأمروه أن يسري بأهله المؤمنين بقطع من الليل ولا يلتفت منهم أحد، فلما جاء الصبح جعل الله عالي تلك القرى سافلها وأمطر عليها حجارة من سجيل منضود، ونجّى لوطاً وابنتيه.'
        ],
        paragraphsEn: [
          'When angels arrived in human form after visiting Ibrahim, the townsfolk assaulted Lut’s house, only to be miraculously blinded. Guided to leave before dawn with his faithful family, Lut was saved as the corrupt cities were overturned.'
        ],
        verse: {
          surah: 21,
          fromAyah: 74,
          arabicText: 'وَلُوطًا آتَيْنَاهُ حُكْمًا وَعِلْمًا وَنَجَّيْنَاهُ مِنَ الْقَرْيَةِ الَّتِي كَانَت تَّعْمَلُ الْخَبَائِثَ',
          referenceAr: 'سورة الأنبياء · الآية ٧٤',
          referenceEn: 'Surah Al-Anbiya · Ayah 74',
        },
      },
    ],
  },
  ismail: {
    identity: {
      fullNameAr: 'إسماعيل بن إبراهيم الخليل عليهما السلام (الذبيح وصادق الوعد)',
      fullNameEn: 'Ismail (Ishmael), son of Ibrahim (Peace be upon them)',
      fatherAr: 'نبي الله إبراهيم الخليل عليه السلام',
      fatherEn: 'Prophet Ibrahim (Peace be upon him)',
      motherAr: 'السيدة هاجر المصرية عليها السلام',
      motherEn: 'Lady Hajar of Egypt',
      tribeOrLineageAr: 'أبو العرب المستعربة العدنانية وجد النبي محمد ﷺ',
      tribeOrLineageEn: 'Patriarch of the Adnanite Arabs & direct forefather of Prophet Muhammad ﷺ',
      spousesAr: 'امرأتان من قبيلة جرهم (ثانيةً السيدة رعلة بنت مضاض الجرهمي التي أثنى عليها إبراهيم)',
      spousesEn: 'Married into the noble Arab tribe of Jurhum in Makkah',
      childrenAr: 'اثنا عشر ابناً (أشهرهم نابت وقيدار الذي ينتسب إليه النبي ﷺ)',
      childrenEn: 'Twelve sons (most notably Nabit and Qaydar, forefather of Prophet Muhammad ﷺ)',
      birthPlaceAr: 'فلسطين (الشام)، ثم نشأ رضيعاً وشاباً بمكة المكرمة',
      birthPlaceEn: 'Born in Palestine; raised from infancy in Makkah',
      lifespanOrMissionAr: 'عاش ١٣٧ سنة (كما ذكر الإمام ابن كثير في البداية والنهاية)',
      lifespanOrMissionEn: 'Lived 137 years (Ibn Kathir, Al-Bidayah wan-Nihayah)',
      deathPlaceAr: 'مكة المكرمة (دُفن في الحِجر عند الكعبة مع أمه السيدة هاجر على المشهور)',
      deathPlaceEn: 'Makkah al-Mukarramah (classically linked with Al-Hijr beside the Ka‘bah)',
    },
    chapters: [
      {
        headingAr: '١. الهجرة إلى الوادي غير ذي الزرع وتفجّر زمزم',
        headingEn: '1. Settlement in Makkah & Miracle of Zamzam',
        paragraphsAr: [
          'وُلد إسماعيل عليه السلام لإبراهيم وهو ابن ست وثمانين سنة، وبأمر الله حمله أبوه مع أمه السيدة هاجر إلى مكة وهي يومئذ وادٍ قفر ليس به أنيس ولا ماء، وتركهما عند موضع البيت ومعهما جراب تمر وسقاء ماء، فسألته هاجر: آلله أمرك بهذا؟ قال: نعم، فقالت بيقين عظيم: إذن لا يضيعنا.',
          'لما نفد الماء واشتد العطش على الرضيع سعت هاجر سبعة أشواط بين الصفا والمروة فخلّد الله سعيها ركناً في الحج والعمرة، ثم أرسل الله جبريل فضرب الأرض بجناحه أو عقبه عند قدمي إسماعيل فانفجرت عين زمزم المباركة التي لم تنضب إلى يومنا هذا، ونزلت قبيلة جرهم بجوارهما فنشأ إسماعيل بينهم وتعلّم العربية الفصحى والرماية.'
        ],
        paragraphsEn: [
          'Settled as an infant with his mother Hajar in the barren valley of Makkah, Ismail witnessed Allah’s direct care when Hajar’s faithful striving between Safa and Marwah was answered by the gushing spring of Zamzam—attracting the tribe of Jurhum among whom Ismail mastered pure Arabic.'
        ],
      },
      {
        headingAr: '٢. رؤيا الذبح والفداء العظيم',
        headingEn: '2. The Vision of Sacrifice & Supreme Filial Devotion',
        paragraphsAr: [
          'لما شبّ إسماعيل وبلغ مع أبيه السعي، جاء أعظم ابتلاء في تاريخ المحبة والطاعة: رأى إبراهيم في المنام أنه يذبح ابنه، ورؤيا الأنبياء وحي. فعرض الأمر على ابنه برفق، فكان جواب إسماعيل آيةً في التسليم والبرّ: يا أبت افعل ما تؤمر ستجدني إن شاء الله من الصابرين.',
          'فلما أسلما لأمر الله وتلّه للجبين، ناداه الله أن قد صدّقت الرؤيا، وفداه الله بكبش عظيم من السماء، وصار ذلك اليوم عيد الأضحى المبارك شاهداً على أن طاعة الله لا تجلب إلا الحياة والرحمة والبركة.'
        ],
        paragraphsEn: [
          'When Ibrahim shared his prophetic dream of sacrifice, young Ismail replied with legendary serenity and obedience: “O my father, do as you are commanded; you will find me among the steadfast.” Allah immediately ransomed him with a great ram, establishing the lasting sunnah of Eid al-Adha.'
        ],
      },
      {
        headingAr: '٣. رفع قواعد الكعبة وصدق الوعد والنبوة',
        headingEn: '3. Co-Building the Ka‘bah & Faithful Prophethood',
        paragraphsAr: [
          'عاد إبراهيم إلى مكة فأخبر ابنه إسماعيل أن الله أمره ببناء بيته الحرام، فكان إسماعيل يناول أباه الحجارة وإبراهيم يبني حتى ارتفع البناء، وجاء بحجر المقام ليقف عليه أبوه، وكلاهما يخشع ويدعو بالقبول.',
          'وبعث الله إسماعيل رسولاً نبياً إلى قبائل مكة والعماليق واليمن، وكان يأمر أهله بالصلاة والزكاة واشتهر بصدق الوعد حتى إنه انتظر رجلاً واعده في مكان ثلاثة أيام حتى عاد إليه الرجل، فخلّد الله ثناءه في سورة مريم، وبارك في نسله حتى خرج منه سيد ولد آدم محمد ﷺ.'
        ],
        paragraphsEn: [
          'Working side by side with Ibrahim to raise the Sacred Ka‘bah, Ismail was commissioned as Messenger to the tribes of Arabia—immortalized in Surah Maryam for keeping every promise, guiding his family in prayer and charity, and fathering the lineage of Prophet Muhammad ﷺ.'
        ],
        verse: {
          surah: 19,
          fromAyah: 54,
          toAyah: 55,
          arabicText: 'وَاذْكُرْ فِي الْكِتَابِ إِسْمَاعِيلَ ۚ إِنَّهُ كَانَ صَادِقَ الْوَعْدِ وَكَانَ رَسُولًا نَّبِيًّا ۝ وَكَانَ يَأْمُرُ أَهْلَهُ بِالصَّلَاةِ وَالزَّكَاةِ وَكَانَ عِندَ رَبِّهِ مَرْضِيًّا',
          referenceAr: 'سورة مريم · الآيتان ٥٤–٥٥',
          referenceEn: 'Surah Maryam · Ayat 54–55',
        },
      },
    ],
  },
  ishaq: {
    identity: {
      fullNameAr: 'إسحاق بن إبراهيم الخليل عليهما السلام (الغلام العليم)',
      fullNameEn: 'Ishaq (Isaac), son of Ibrahim (Peace be upon them)',
      fatherAr: 'نبي الله إبراهيم الخليل عليه السلام',
      fatherEn: 'Prophet Ibrahim (Peace be upon him)',
      motherAr: 'السيدة سارة عليها السلام',
      motherEn: 'Lady Sarah (Peace be upon her)',
      tribeOrLineageAr: 'آل إبراهيم وأصل أنبياء بني إسرائيل',
      tribeOrLineageEn: 'Abrahamic Household; Patriarch of the Israelite Prophets',
      spousesAr: 'رفقة بنت بتوئيل (ابنة عمه، كما في كتب التاريخ والتفسير)',
      spousesEn: 'Rebekah (Rifqah), cited in classical chronicles',
      childrenAr: 'العيص، ونبي الله يعقوب (إسرائيل) عليه السلام',
      childrenEn: 'Al-‘Is (Esau) and Prophet Yaqub (Israel)',
      birthPlaceAr: 'فلسطين (الشام — قرب الخليل وبئر السبع)',
      birthPlaceEn: 'Palestine (Hebron / Beersheba region)',
      lifespanOrMissionAr: 'عاش ١٨٠ سنة (البداية والنهاية لابن كثير)',
      lifespanOrMissionEn: 'Lived 180 years (Ibn Kathir)',
      deathPlaceAr: 'مدينة الخليل بفلسطين (دُفن بجوار والده إبراهيم عليه السلام)',
      deathPlaceEn: 'Hebron (Al-Khalil), Palestine, beside Prophet Ibrahim',
    },
    chapters: [
      {
        headingAr: '١. البشارة الملائكية المعجزة على الكبر',
        headingEn: '1. The Angelic Glad Tidings in Old Age',
        paragraphsAr: [
          'بينما كان إبراهيم عليه السلام يكرم ضيوفه الملائكة في فلسطين وقد بلغ مائة سنة وامرأته سارة عجوز عقيم في التسعين، بشّرته الملائكة بغلام عليم هو إسحاق ومن وراء إسحاق يعقوب، فصكّت سارة وجهها تعجباً من قدرة الله، فأجابتها الملائكة: أتعجبين من أمر الله رحمة الله وبركاته عليكم أهل البيت.',
          'وُلد إسحاق بعد أخيه إسماعيل بأربع عشرة سنة، وتربّى في مدرسة النبوة والكرم والضيافة، وحمل راية التوحيد في بلاد الشام وفلسطين.'
        ],
        paragraphsEn: [
          'Announced by angelic guests to elderly Ibrahim and Sarah, Ishaq’s miraculous birth fourteen years after Ismail demonstrated Allah’s limitless mercy. Raised in Ibrahim’s home, he carried pure monotheism across Canaan.'
        ],
      },
      {
        headingAr: '٢. الإمامة في الدين والبركة في الذرية',
        headingEn: '2. Spiritual Leadership & Blessed Generations',
        paragraphsAr: [
          'أثنى الله على إسحاق بالصلاح والإمامة والهداية وإيحاء فعل الخيرات وإقام الصلاة وإيتاء الزكاة. ورزقه الله التوأمين العيص ويعقوب، وبارك في ذريته فكان من نسله سلسلة عظيمة من الأنبياء والملوك الصالحين من يوسف وموسى وداود وسليمان حتى عيسى عليهم جميعاً الصلاة والسلام.'
        ],
        paragraphsEn: [
          'Praised by Allah as a guiding leader devoted to prayer, charity, and good works, Ishaq fathered Yaqub, through whom the great line of Israelite Prophets flourished.'
        ],
        verse: {
          surah: 21,
          fromAyah: 72,
          toAyah: 73,
          arabicText: 'وَوَهَبْنَا لَهُ إِسْحَاقَ وَيَعْقُوبَ نَافِلَةً ۖ وَكُلًّا جَعَلْنَا صَالِحِينَ ۝ وَجَعَلْنَاهُمْ أَئِمَّةً يَهْدُونَ بِأَمْرِنَا',
          referenceAr: 'سورة الأنبياء · الآيتان ٧٢–٧٣',
          referenceEn: 'Surah Al-Anbiya · Ayat 72–73',
        },
      },
    ],
  },
  yaqub: {
    identity: {
      fullNameAr: 'يعقوب (إسرائيل) بن إسحاق بن إبراهيم عليهم السلام',
      fullNameEn: 'Yaqub (Jacob / Israel), son of Ishaq (Peace be upon them)',
      fatherAr: 'نبي الله إسحاق بن إبراهيم عليهما السلام',
      fatherEn: 'Prophet Ishaq (Peace be upon him)',
      motherAr: 'رفقة بنت بتوئيل',
      motherEn: 'Rebekah (Rifqah)',
      tribeOrLineageAr: 'آل إبراهيم · أبو الأسباط الاثني عشر (بنو إسرائيل)',
      tribeOrLineageEn: 'Father of the Twelve Tribes (Bani Israel)',
      spousesAr: 'ليّا (لَيئة) وراحيل (أم يوسف وبنيامين) وجاريتاهما زلفة وبلهة (كان الجمع مباحاً قبل شريعة التوراة)',
      spousesEn: 'Leah, Rachel (mother of Yusuf & Binyamin), Zilpah, and Bilhah',
      childrenAr: 'اثنا عشر ولداً (الأسباط): يوسف وبنيامين وروبين وشمعون ولاوي ويهوذا وإخوتهم',
      childrenEn: 'Twelve sons including Yusuf, Binyamin, Levi, Judah, and their brothers',
      birthPlaceAr: 'فلسطين (أرض كنعان)',
      birthPlaceEn: 'Palestine (Land of Canaan)',
      lifespanOrMissionAr: 'عاش ١٤٧ سنة، منها ١٧ سنة أخيرة في مصر مع ابنه يوسف (ابن كثير)',
      lifespanOrMissionEn: 'Lived 147 years, spending his final 17 years reunited with Yusuf in Egypt',
      deathPlaceAr: 'توفي بمصر وأوصى أن يُدفن بفلسطين في الخليل بجوار أبيه إسحاق وجده إبراهيم',
      deathPlaceEn: 'Passed away in Egypt; buried in Hebron (Al-Khalil), Palestine',
    },
    chapters: [
      {
        headingAr: '١. اللقب الشريف «إسرائيل» وتربية الأسباط',
        headingEn: '1. The Title “Israel” & Raising the Twelve Sons',
        paragraphsAr: [
          'وُلد يعقوب عليه السلام في بيت جده إبراهيم وأبيه إسحاق، ومعنى «إسرائيل» في اللسان القديم «عبد الله». هاجر في شبابه إلى خاله لابان بحرّان حيث تزوج ورُزق بأبنائه الأسباط الاثني عشر، ثم عاد إلى فلسطين داعياً إلى توحيد الله.',
          'تفرّس يعقوب في ابنه يوسف منذ الصغر علامات النبوة والاصطفاء حين قصّ عليه رؤيا أحد عشر كوكباً والشمس والقمر، فأرشده بحكمة الأب العارف بألا يقص رؤياه على إخوته خشية نزغ الشيطان والحسد.'
        ],
        paragraphsEn: [
          'Born in Canaan and titled Israel (“Servant of Allah”), Yaqub raised twelve sons and immediately recognized the prophetic light in young Yusuf’s dream, gently advising discretion to guard family harmony.'
        ],
      },
      {
        headingAr: '٢. مدرسة الصبر الجميل والرجاء الذي لا ينقطع',
        headingEn: '2. The School of Beautiful Patience & Unbroken Hope',
        paragraphsAr: [
          'تآمر الإخوة وألقوا يوسف في الجب وجاؤوا على قميصه بدم كذب، فأدرك يعقوب بثاقب بصيرته زيف القصة واعتصم بـ«الصبر الجميل»، وظل عقوداً يحمل ألم الفراق حتى ابيضّت عيناه من الحزن وهو كظيم، ثم زاد ابتلاؤه باحتباس بنيامين في مصر.',
          'ورغم كل ذلك لم يقنط من رحمة الله لحظةً واحدة، بل بثّ الأمل في قلوب أبنائه: يا بني اذهبوا فتحسسوا من يوسف وأخيه ولا تيأسوا من روح الله! حتى وجد ريح يوسف وارتدّ بصره سليماً بقميص يوسف واجتمع شمل الأسرة كلها في مصر.'
        ],
        paragraphsEn: [
          'Tested for decades by grief over Yusuf until he lost his eyesight, Yaqub never uttered despair—complaining solely to Allah and urging his sons never to lose hope in Allah’s mercy until his sight and family were gloriously restored in Egypt.'
        ],
        verse: {
          surah: 12,
          fromAyah: 86,
          arabicText: 'قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ',
          referenceAr: 'سورة يوسف · الآية ٨٦',
          referenceEn: 'Surah Yusuf · Ayah 86',
        },
      },
      {
        headingAr: '٣. وصية التوحيد الخالدة عند الوفاة',
        headingEn: '3. The Dying Testament of Pure Monotheism',
        paragraphsAr: [
          'عاش يعقوب في مصر سبع عشرة سنة في كنف ابنه يوسف معزّزاً مكرّماً، ولما حضره الموت جمع بنيه الاثني عشر ليطمئن على دينهم لا على أموالهم، وسألهم: ما تعبدون من بعدي؟ فأجابوه جميعاً: نعبد إلهك وإله آبائك إبراهيم وإسماعيل وإسحاق إلهاً واحداً ونحن له مسلمون. ثم حُمل جثمانه الطاهر إلى الخليل بفلسطين كما أوصى.'
        ],
        paragraphsEn: [
          'On his deathbed in Egypt, Yaqub gathered his sons not to discuss inheritance, but to secure their covenant upon pure Islam—worshipping the one God of Ibrahim, Ismail, and Ishaq—before being laid to rest in Hebron.'
        ],
      },
    ],
  },
  yusuf: {
    identity: {
      fullNameAr: 'يوسف الصدّيق بن يعقوب بن إسحاق بن إبراهيم عليهم السلام',
      fullNameEn: 'Yusuf (Joseph) Al-Siddiq, son of Yaqub (Peace be upon them)',
      fatherAr: 'نبي الله يعقوب بن إسحاق عليهما السلام',
      fatherEn: 'Prophet Yaqub (Peace be upon him)',
      motherAr: 'راحيل (أم يوسف وشقيقه بنيامين)',
      motherEn: 'Rachel (mother of Yusuf and his full brother Binyamin)',
      tribeOrLineageAr: 'الكريم ابن الكريم ابن الكريم ابن الكريم (صحيح البخاري)',
      tribeOrLineageEn: 'The Noble son of the Noble son of the Noble son of the Noble (Sahih al-Bukhari)',
      spousesAr: 'أسينات (وذكرت روايات تاريخية زواجه من امرأة العزيز بعد توبتها ولم يثبت نص مرفوع)',
      spousesEn: 'Classically named Asenath in historical works (not named in Quran/Hadith)',
      childrenAr: 'أفرايم ومنسّى (ومن ذرية أفرايم نبي الله اليسع ويوشع بن نون)',
      childrenEn: 'Ephraim and Manasseh (ancestors of Joshua and Prophet Al-Yasa‘)',
      birthPlaceAr: 'فلسطين (أرض كنعان)، ونشأ وولي خزائن الأرض في مصر',
      birthPlaceEn: 'Born in Palestine; rose to leadership in Egypt',
      lifespanOrMissionAr: 'عاش ١١٠ سنوات في مصر وفلسطين (ابن كثير)',
      lifespanOrMissionEn: 'Lived 110 years (Ibn Kathir)',
      deathPlaceAr: 'توفي بمصر، ثم نقل موسى عليه السلام تابوته إلى فلسطين عند خروج بني إسرائيل',
      deathPlaceEn: 'Passed away in Egypt; his remains were later carried to Palestine by Musa',
    },
    chapters: [
      {
        headingAr: '١. الرؤيا المباركة ومحنة الجبّ والبيع في مصر',
        headingEn: '1. The Prophetic Dream, The Well & Arrival in Egypt',
        paragraphsAr: [
          'استأثر يوسف بحب أبيه لذكائه وبراءته وتوسّم النبوة فيه، فلما رأى أحد عشر كوكباً والشمس والقمر له ساجدين اشتعل الحسد في صدور إخوته فألقوه في غيابت الجب وهو غلام صغير، فالتقطته سيارة متجهة إلى مصر وباعوه بثمن بخس دراهم معدودة.',
          'اشترى عزيز مصر يوسف وأكرم مثواه، فتربى في القصر على الأمانة والإحسان، وآتاه الله حكماً وعلماً وشطر الحسن، وكان يتدرب بأقدار الله على إدارة شؤون الدولة دون أن يدري.'
        ],
        paragraphsEn: [
          'After sharing his dream of eleven stars, the sun, and the moon bowing to him, envious brothers threw young Yusuf into a deep well. Rescued by travelers and sold in Egypt, he entered the Chief Minister’s household, maturing in wisdom, integrity, and excellence.'
        ],
      },
      {
        headingAr: '٢. معركة العفة ورسالة الدعوة داخل السجن',
        headingEn: '2. Triumph of Chastity & Preaching Inside Prison',
        paragraphsAr: [
          'حين راودته امرأة العزيز عن نفسه وغلّقت الأبواب وتوافرت كل أسباب الفتنة، استعصم بالله قائلاً: «معاذ الله إنه ربي أحسن مثواي»، وفرّ إلى الباب فشُهد ببراءته من قميصه الذي قُدّ من دبر. ومع ذلك سُجن ظلماً لسنوات بضعاً.',
          'لم يستسلم يوسف لليأس داخل السجن، بل كان محسناً رحيماً بالمظلومين، وحين سأله فتيان عن تعبير رؤياهما استثمر الفرصة بذكاء دعوي بديع ليدعوهما إلى توحيد الله قبل أن يعبّر لهما الرؤيا بدقة متناهية.'
        ],
        paragraphsEn: [
          'Facing extreme temptation behind locked doors, Yusuf sought refuge in Allah and chose prison over sin. Even while unjustly imprisoned, he radiated kindness, preached pure Tawhid to fellow inmates, and accurately interpreted their dreams.'
        ],
      },
      {
        headingAr: '٣. الخروج ببراءة تامة وإنقاذ مصر والعفو عن الإخوة',
        headingEn: '3. Public Vindication, Saving Egypt & Forgiving His Brothers',
        paragraphsAr: [
          'رأى ملك مصر رؤيا البقرات السبع والسنبلات السبع فعجز الملأ عن تأويلها، فتذكّر الساقي يوسف الصديق؛ فوضع يوسف خطة اقتصادية متكاملة لسبع سنوات رخاء تتبعها سبع سنوات عجاف بالادخار في سنبله وترشيد الاستهلاك.',
          'رفض يوسف الخروج من السجن قبل إعلان براءته التامة أمام الملأ حمايةً لسمعة النبوة والوظيفة العامة، ثم ولّاه الملك خزائن الأرض فأنقذ مصر وجوارها من المجاعة. ولما جاءه إخوته محتاجين تعرّف عليهم وأكرمهم، وجمع الله شمله بأبويه وإخوته وخرّوا له سجداً تحيةً وتصديقاً لرؤياه القديمة، فختم القصة بأسمى عفو في التاريخ: «لا تثريب عليكم اليوم يغفر الله لكم».'
        ],
        paragraphsEn: [
          'Interpreting the King’s dream and designing a visionary 14-year food-security strategy, Yusuf insisted on full public exoneration before accepting stewardship over Egypt’s treasuries. When famine brought his brothers before him, he reunited the entire family and forgave them with timeless magnanimity.'
        ],
        verse: {
          surah: 12,
          fromAyah: 90,
          arabicText: 'إِنَّهُ مَن يَتَّقِ وَيَصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',
          referenceAr: 'سورة يوسف · الآية ٩٠',
          referenceEn: 'Surah Yusuf · Ayah 90',
        },
      },
    ],
  },
  ayyub: {
    identity: {
      fullNameAr: 'أيوب بن موص عليه السلام (إمام الصابرين والعبد الأوّاب)',
      fullNameEn: 'Ayyub (Job) — Exemplar of Steadfast Patience',
      fatherAr: 'موص بن رازح من ذرية العيص بن إسحاق بن إبراهيم عليهم السلام',
      fatherEn: 'Maws, descendant of Prophet Ishaq son of Ibrahim',
      motherAr: 'من بنات نبي الله لوط عليه السلام (في روايات المؤرخين)',
      motherEn: 'Classically linked to the lineage of Prophet Lut',
      tribeOrLineageAr: 'الفرع الإسحاقي ببلاد الشام وحوران',
      tribeOrLineageEn: 'Abrahamic-Isaac lineage in Greater Syria',
      spousesAr: 'زوجته الصالحة الوفية (سُميت في التاريخ رحمة، ولم يثبت اسمها في حديث صحيح)',
      spousesEn: 'His devoted, faithful wife who stood by him through 18 years of illness',
      childrenAr: 'ذرية كثيرة ابتُلي بفقدهم ثم أعاد الله له مثلهم ومثلهم معهم (منهم ذو الكفل على قول)',
      childrenEn: 'Many children restored twofold by Allah’s mercy after his trial',
      birthPlaceAr: 'حوران ببلاد الشام (جنوب سوريا)',
      birthPlaceEn: 'Hauran in Southern Syria (Levant)',
      lifespanOrMissionAr: 'عاش ٩٣ سنة، ودام ابتلاؤه ١٨ سنة (صحيح ابن حبان والبداية والنهاية)',
      lifespanOrMissionEn: 'Lived 93 years; endured 18 years of severe illness (Sahih Ibn Hibban)',
      deathPlaceAr: 'حوران ببلاد الشام (الشيخ سعد — دمشق)',
      deathPlaceEn: 'Hauran region, Greater Syria',
    },
    chapters: [
      {
        headingAr: '١. الغنى الشاكر وابتلاء ثماني عشرة سنة بالصبر والرضا',
        headingEn: '1. Grateful Prosperity & Eighteen Years of Steadfast Trial',
        paragraphsAr: [
          'آتى الله أيوب عليه السلام سعةً عظيمة في الأموال والأنعام والأراضي والأولاد، فكان شاكراً كريماً يكفل الأيتام والأرامل ويطعم المساكين. ثم شاء الله أن يجعل منه قدوةً خالدة لكل مبتلى؛ فذهب ماله، وتوفي أولاده، واشتد عليه المرض ثماني عشرة سنة حتى انفضّ عنه القريب والبعيد إلا زوجته الصالحة الوفية ورجلان من إخوانه.',
          'لم يتسخّط أيوب يوماً ولم يشكُ ربه لأحد، بل كانت زوجته تعمل لخدمته وإطعامه، فلما قالت له: لو دعوت الله أن يفرّج عنك، أجابها بأدب رفيع: قد عشنا في الرخاء سبعين سنة، أفلا نصبر في البلاء مثلها؟'
        ],
        paragraphsEn: [
          'Blessed with vast wealth and family, Ayyub gave generously to orphans and widows. When tested for eighteen years with the loss of his possessions, children, and health, he never complained—answering his devoted wife that decades of ease merited gratitude and patience in hardship.'
        ],
      },
      {
        headingAr: '٢. دعاء الأدب الرفيع والشفاء المعجز ومضاعفة العطاء',
        headingEn: '2. The Prayer of Humility, Healing Spring & Twofold Renewal',
        paragraphsAr: [
          'لما طال الضرّ وخشي أن يشغله الألم عن الذكر والطاعة، نادى ربه نداءً مفعماً بالحياء والأدب، يصف حاله فقط دون أن يملي على الله طلباً: «أني مسّني الضر وأنت أرحم الراحمين».',
          'فاستجاب الله له فوراً وأمره أن يضرب الأرض برجله، فنبع ماء بارد عذب فاغتسل به فذهب كل مرض بظاهره، وشرب منه فذهب كل ألم بباطنه، فعاد شاباً معافى، وردّ الله له أهله ومثلهم معهم، وأنزل عليه جراداً من ذهب وأثنى عليه في القرآن: «إنا وجدناه صابراً نعم العبد إنه أواب».'
        ],
        paragraphsEn: [
          'When he finally whispered “Adversity has touched me, and You are the Most Merciful of the merciful,” Allah responded immediately—causing a cool healing spring to burst beneath his foot, restoring his full youth, family, and blessings twofold.'
        ],
        verse: {
          surah: 21,
          fromAyah: 83,
          toAyah: 84,
          arabicText: 'وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ ۝ فَاسْتَجَبْنَا لَهُ فَكَشَفْنَا مَا بِهِ مِن ضُرٍّ',
          referenceAr: 'سورة الأنبياء · الآيتان ٨٣–٨٤',
          referenceEn: 'Surah Al-Anbiya · Ayat 83–84',
        },
      },
    ],
  },
  shuayb: {
    identity: {
      fullNameAr: 'شعيب بن ميكيل عليه السلام (خطيب الأنبياء)',
      fullNameEn: 'Shu‘ayb — Orator of the Prophets (Peace be upon him)',
      fatherAr: 'ميكيل (من ذرية مدين بن إبراهيم الخليل عليه السلام)',
      fatherEn: 'Mikil, descendant of Midian son of Prophet Ibrahim',
      motherAr: 'قيل من ذرية نبي الله لوط عليه السلام',
      motherEn: 'Classically associated with the lineage of Prophet Lut',
      tribeOrLineageAr: 'أحد الأنبياء العرب الأربعة · من أهل مدين',
      tribeOrLineageEn: 'One of the four Arabian Prophets · People of Midian',
      spousesAr: 'لم يثبت اسم زوجته في نص صحيح',
      spousesEn: 'Not named in authenticated texts',
      childrenAr: 'ذكرت بعض كتب التفسير أنه والد الصالحتين في قصة موسى، بينما رجّح ابن كثير أنه شيخ صالح غيره',
      childrenEn: 'Some exegetes associate him with the elder of Midian; Ibn Kathir notes the elder may be another righteous man',
      birthPlaceAr: 'مدين (شمال غرب الحجاز قرب خليج العقبة وجنوب الأردن)',
      birthPlaceEn: 'Midian (northwestern Hijaz near Aqaba)',
      lifespanOrMissionAr: 'دعا أهل مدين وأصحاب الأيكة طويلاً حتى نجّاه الله مع المؤمنين',
      lifespanOrMissionEn: 'Called Midian and Al-Aykah over decades before divine rescue',
      deathPlaceAr: 'بلاد مدين أو مكة المكرمة (في روايات المؤرخين)',
      deathPlaceEn: 'Midian or Makkah (classical reports)',
    },
    chapters: [
      {
        headingAr: '١. الإصلاح الاقتصادي ومواجهة الغش وتطفيف الميزان',
        headingEn: '1. Economic Reform & Confronting Market Fraud',
        paragraphsAr: [
          'كان أهل مدين وأصحاب الأيكة أهل تجارة على طرق القوافل بين الشام واليمن، لكنهم جمعوا بين عبادة الأيكة والفساد المالي؛ ينقصون المكيال والميزان ويبخسون الناس حقوقهم ويتربّصون بالمارة في الطرقات.',
          'فبعث الله إليهم أخاهم شعيباً عليه السلام، الذي لُقّب بـ«خطيب الأنبياء» لفصاحته وبيانه؛ فربط في دعوته بين التوحيد والصلاة وبين الأمانة في السوق، وأكد لهم أن الرزق الحلال القليل المبارك خير من الحرام الكثير.'
        ],
        paragraphsEn: [
          'Living along major trade routes, the people of Midian combined idolatry with dishonest weights and commercial exploitation. Known as the Orator of the Prophets, Shu‘ayb powerfully connected worship and prayer with honesty in the marketplace.'
        ],
      },
      {
        headingAr: '٢. شعار المصلحين وعذاب يوم الظلة',
        headingEn: '2. The Reformer’s Motto & Day of the Shadow',
        paragraphsAr: [
          'سخر كبراء مدين من شعيب قائلين: أصلاتك تأمرك أن نترك ما يعبد آباؤنا أو أن نفعل في أموالنا ما نشاء؟ فأجابهم بكلمة الإصلاح الخالدة: «إن أريد إلا الإصلاح ما استطعت وما توفيقي إلا بالله».',
          'ولما هددوه بالرجم والطرد أصابهم حرّ شديد سبعة أيام فخرجوا إلى سحابة ظنوها ظلاً بارداً، فأمطرت عليهم ناراً وأخذتهم الرجفة والصيحة، ونجّى الله شعيباً والذين آمنوا معه برحمته.'
        ],
        paragraphsEn: [
          'Declaring “I only intend reform as much as I am able, and my success is only through Allah,” Shu‘ayb stood firm against threats of stoning and exile. When divine punishment struck on the Day of the Shadow, Allah safely delivered Shu‘ayb and the believers.'
        ],
        verse: {
          surah: 11,
          fromAyah: 88,
          arabicText: 'إِنْ أُرِيدُ إِلَّا الْإِصْلَاحَ مَا اسْتَطَعْتُ ۚ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ',
          referenceAr: 'سورة هود · الآية ٨٨',
          referenceEn: 'Surah Hud · Ayah 88',
        },
      },
    ],
  },
};
