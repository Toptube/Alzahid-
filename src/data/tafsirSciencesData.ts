import type { AppLocale } from '../i18n/languages';

export interface TafsirScienceVerse {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  textAr: string;
  translationEn: string;
}

export interface TafsirScienceChapter {
  id: string;
  order: number;
  title: Record<'ar' | 'en', string>;
  subtitle: Record<'ar' | 'en', string>;
  readMinutes: number;
  kickerAr: string;
  kickerEn: string;
  verses: TafsirScienceVerse[];
  sections: Array<{
    headingAr: string;
    headingEn: string;
    bodyAr: string;
    bodyEn: string;
  }>;
  sourcesAr: string[];
  sourcesEn: string[];
}

export const TAFSIR_SCIENCES_CHAPTERS: TafsirScienceChapter[] = [
  {
    id: 'revelation-preservation',
    order: 1,
    kickerAr: 'تاريخ الوحي وحفظ المصحف',
    kickerEn: 'Revelation & Preservation',
    readMinutes: 6,
    title: {
      ar: '١. الوحي ونزول القرآن الكريم وجمعه وحفظه',
      en: '1. Revelation, Compilation & Preservation of the Quran',
    },
    subtitle: {
      ar: 'كيف نزل القرآن منجّماً في ٢٣ عاماً، وكيف جُمع في الصدور والسطور في عهد النبي ﷺ وأبي بكر وعثمان رضي الله عنهما',
      en: 'How the Quran was revealed over 23 years and preserved with dual oral and written chains under the Prophet ﷺ, Abu Bakr, and Uthman',
    },
    verses: [
      {
        surah: 15,
        ayah: 9,
        surahNameAr: 'سورة الحجر',
        surahNameEn: 'Surah Al-Hijr',
        textAr: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
        translationEn: 'Indeed, it is We who sent down the Reminder, and indeed, We will be its guardian.',
      },
      {
        surah: 17,
        ayah: 106,
        surahNameAr: 'سورة الإسراء',
        surahNameEn: 'Surah Al-Isra',
        textAr: 'وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ وَنَزَّلْنَاهُ تَنزِيلًا',
        translationEn: 'And it is a Quran which We have separated so that you might recite it to the people over a prolonged period.',
      },
    ],
    sections: [
      {
        headingAr: 'الحكمة من نزول القرآن منجّماً',
        headingEn: 'Wisdom of Gradual Revelation',
        bodyAr:
          'نزل القرآن الكريم مفرّقاً على مدى ثلاثٍ وعشرين سنةً ليُثبّت فؤاد النبي ﷺ، ويُيسّر على الصحابة حفظه وفهمه والعمل به، ويُساير الوقائع والأحداث بالتدرّج الحكيم في التشريع وبناء المجتمع المؤمن.',
        bodyEn:
          'Revealed gradually across 23 years to strengthen the heart of the Prophet ﷺ, ease memorization and practical application, and guide moral and legal transformation with wisdom.',
      },
      {
        headingAr: 'مراحل الجمع الثلاث الموثّقة',
        headingEn: 'The Three Verified Stages of Compilation',
        bodyAr:
          'المرحلة الأولى في العهد النبوي عبر كُتّاب الوحي وعلى رأسهم زيد بن ثابت ومعاوية وأُبيّ بن كعب مع حفظ مئات الصحابة في الصدور وعرضة جبريل الأخيرة مرتين. والمرحلة الثانية في خلافة أبي بكر الصديق حين جُمع القرآن في صحفٍ واحدة بشاهدين من الحفظ والكتابة بين يدي النبي ﷺ. والمرحلة الثالثة في خلافة عثمان بن عفان حين نُسخت المصاحف الإمامية وأُرسلت إلى الأمصار مع قارئ متقن يقرئ الناس بها.',
        bodyEn:
          'First, written down by scribes of revelation alongside mass memorization during the Prophet’s lifetime; second, compiled into one bound volume under Abu Bakr with dual oral and written verification; third, standardized into official copies distributed with master reciters under Uthman.',
      },
    ],
    sourcesAr: [
      'البرهان في علوم القرآن — الإمام بدر الدين الزركشي',
      'الإتقان في علوم القرآن — الإمام جلال الدين السيوطي',
      'مناهل العرفان في علوم القرآن — الشيخ محمد عبد العظيم الزرقاني (الأزهر الشريف)',
    ],
    sourcesEn: [
      'Al-Burhan fi Ulum al-Quran — Imam al-Zarkashi',
      'Al-Itqan fi Ulum al-Quran — Imam al-Suyuti',
      'Manahil al-Irfan — Sheikh Muhammad Abd al-Azim al-Zarqani (Al-Azhar)',
    ],
  },
  {
    id: 'asbab-al-nuzul',
    order: 2,
    kickerAr: 'فهم السياق والواقع',
    kickerEn: 'Historical Context',
    readMinutes: 5,
    title: {
      ar: '٢. أسباب النزول الصحيحة وضوابط قبولها',
      en: '2. Authenticated Occasions of Revelation (Asbab al-Nuzul)',
    },
    subtitle: {
      ar: 'أهمية معرفة سبب النزول في إزالة الإشكال وفهم حكمة التشريع، وقاعدة: العبرة بعموم اللفظ لا بخصوص السبب',
      en: 'Why verified contexts illuminate Quranic rulings, alongside the foundational principle that wording remains universal',
    },
    verses: [
      {
        surah: 2,
        ayah: 158,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        textAr: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَن يَطَّوَّفَ بِهِمَا',
        translationEn: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah. So whoever makes Hajj or Umrah has no blame in walking between them.',
      },
    ],
    sections: [
      {
        headingAr: 'كيف يرفع سبب النزول الإشكال؟',
        headingEn: 'How Context Resolves Apparent Ambiguity',
        bodyAr:
          'قد يظن القارئ من ظاهر قوله تعالى «فلا جناح عليه أن يطوّف بهما» أن السعي بين الصفا والمروة مباحٌ فقط وليس ركناً، فلما سأل عروة بن الزبير خالته السيدة عائشة رضي الله عنها بيّنت له أن الآية نزلت لرفع تحرّج الأنصار الذين كانوا يتحرّجون من السعي لما كان في الجاهلية، فاستبان المعنى الدقيق بالرواية الصحيحة.',
        bodyEn:
          'Without context, "there is no blame" might seem merely permissive. Lady Aishah clarified to Urwah ibn al-Zubayr that the verse lifted the hesitation felt by some Companions due to pre-Islamic practices, clarifying the obligatory rite.',
      },
      {
        headingAr: 'ضابطا القبول والعمل',
        headingEn: 'Two Core Scholarly Rules',
        bodyAr:
          'أولاً: لا يُقبل في أسباب النزول إلا النقل الصحيح المسند عن صحابي شهد التنزيل، وتُرفض الحكايات الموضوعة والإسرائيليات. ثانياً: القاعدة الأصولية المجمع عليها عند جمهور العلماء هي أن «العبرة بعموم اللفظ لا بخصوص السبب»، فيبقى هدي الآية عاماً لكل زمانٍ ومكان.',
        bodyEn:
          'First, only authentic chains traced to witnessing Companions are accepted. Second, the classical principle holds that legislative guidance follows the generality of the wording, not merely the particular incident.',
      },
    ],
    sourcesAr: [
      'أسباب النزول — الإمام أبو الحسن الواحدي',
      'لباب النقول في أسباب النزول — الإمام السيوطي',
      'صحيح البخاري — كتاب التفسير',
    ],
    sourcesEn: [
      'Asbab al-Nuzul — Imam al-Wahidi',
      'Lubab al-Nuqul — Imam al-Suyuti',
      'Sahih al-Bukhari — Book of Tafsir',
    ],
  },
  {
    id: 'makki-madani',
    order: 3,
    kickerAr: 'بناء السور ومقاصدها',
    kickerEn: 'Makki & Madani Structure',
    readMinutes: 5,
    title: {
      ar: '٣. المكي والمدني ومقاصد السور القرآنية',
      en: '3. Makki & Madani Revelations and Surah Objectives',
    },
    subtitle: {
      ar: 'الفرق الزمني والمنهجي بين الوحي قبل الهجرة وبعدها، وكيف تتكامل العقيدة مع التشريع وبناء الأمة',
      en: 'The chronological and thematic harmony between pre-Hijrah spiritual foundations and post-Hijrah community building',
    },
    verses: [
      {
        surah: 2,
        ayah: 183,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
        translationEn: 'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.',
      },
    ],
    sections: [
      {
        headingAr: 'خصائص القرآن المكي (قبل الهجرة)',
        headingEn: 'Hallmarks of Makki Surahs',
        bodyAr:
          'المكي ما نزل قبل الهجرة النبوية وإن نزل خارج مكة؛ ويتميّز بتركيزه على ترسيخ التوحيد، ومخاطبة الفطرة والعقل، وتصوير اليوم الآخر، وقصص الأنبياء لتسلية المؤمنين، وبقصر فواصل آياته وقوة إيقاعها البياني مثل سورة الرحمن والواقعة والمدثر.',
        bodyEn:
          'Makki verses (revealed before Hijrah) anchor Tawhid, universal moral conscience, resurrection, and prophetic perseverance, typically with crisp, resonant cadence.',
      },
      {
        headingAr: 'خصائص القرآن المدني (بعد الهجرة)',
        headingEn: 'Hallmarks of Madani Surahs',
        bodyAr:
          'المدني ما نزل بعد الهجرة النبوية وإن نزل في مكة يوم الفتح؛ ويعتني بتفصيل العبادات والمعاملات والأسرة والمواريث والعدل الاجتماعي والعلاقات الدولية، ويميل إلى طول الآيات ووضوح المقاصد التشريعية كما في البقرة والنساء والمائدة.',
        bodyEn:
          'Madani verses (revealed after Hijrah) detail worship, family law, contracts, justice, and social cohesion with calm, expansive legislative clarity.',
      },
    ],
    sourcesAr: [
      'مباحث في علوم القرآن — الشيخ مناع القطان',
      'التفسير الموضوعي لسور القرآن الكريم — علماء الأزهر الشريف',
    ],
    sourcesEn: [
      'Mabahith fi Ulum al-Quran — Manna al-Qattan',
      'Thematic Exegesis of Quranic Surahs — Al-Azhar Scholars',
    ],
  },
  {
    id: 'muhkam-mutashabih',
    order: 4,
    kickerAr: 'منهجية الفهم السليم',
    kickerEn: 'Sound Hermeneutics',
    readMinutes: 6,
    title: {
      ar: '٤. المحكم والمتشابه وقواعد ردّ المتشابه إلى المحكم',
      en: '4. Clear (Muhkam) & Allegorical (Mutashabih) Verses',
    },
    subtitle: {
      ar: 'منهج الراسخين في العلم في جمع الآيات في الموضوع الواحد وعدم بتر النصوص عن سياقها',
      en: 'The methodology of grounded scholars in reading scripture holistically without isolating verses from context',
    },
    verses: [
      {
        surah: 3,
        ayah: 7,
        surahNameAr: 'سورة آل عمران',
        surahNameEn: 'Surah Aal-Imran',
        textAr: 'هُوَ الَّذِي أَنزَلَ عَلَيْكَ الْكِتَابَ مِنْهُ آيَاتٌ مُّحْكَمَاتٌ هُنَّ أُمُّ الْكِتَابِ وَأُخَرُ مُتَشَابِهَاتٌ',
        translationEn: 'It is He who has sent down to you the Book; in it are verses that are precise — they are the foundation of the Book — and others unspecific.',
      },
    ],
    sections: [
      {
        headingAr: 'القرآن يفسّر بعضه بعضاً',
        headingEn: 'Scripture Explains Scripture',
        bodyAr:
          'أعظم قاعدة في علوم القرآن هي ردّ الآيات المتشابهة أو المجملة إلى الآيات المحكمات التي سمّاها الله «أمَّ الكتاب»؛ فما أُجمل في موضعٍ فُصّل في موضعٍ آخر، وما أُطلق في آيةٍ قُيّد في أختها، وبذلك ينتفي التوهم ويظهر الانسجام الكامل لكتاب الله.',
        bodyEn:
          'The supreme principle of Tafsir is interpreting concise or nuanced verses through clear foundational verses ("Umm al-Kitab"), revealing complete harmony across the entire Quran.',
      },
      {
        headingAr: 'الحذر من الاجتزاء',
        headingEn: 'Guarding Against Cherry-Picking',
        bodyAr:
          'كثيرٌ من الشبهات ينشأ عن بتر آيةٍ عن سياقها السابق واللاحق أو إهمال نظائرها في السور الأخرى. والمنهج الأزهري الرصين يُلزم الباحث بالنظر في السياق اللغوي، والسباق واللحاق، ومقصد السورة الكلي، وبيان السنة النبوية الصحيحة.',
        bodyEn:
          'Most misconceptions arise from isolating a phrase from its surrounding verses. Grounded Azhari methodology examines linguistic context, preceding and following verses, Surah purpose, and authentic Sunnah.',
      },
    ],
    sourcesAr: [
      'تفسير القرآن العظيم — الحافظ ابن كثير',
      'الموافقات في أصول الشريعة — الإمام الشاطبي',
    ],
    sourcesEn: [
      'Tafsir al-Quran al-Azim — Ibn Kathir',
      'Al-Muwafaqat — Imam al-Shatibi',
    ],
  },
  {
    id: 'linguistic-miracle',
    order: 5,
    kickerAr: 'بلاغة النظم القرآني',
    kickerEn: 'Rhetorical Eloquence',
    readMinutes: 5,
    title: {
      ar: '٥. الإعجاز البياني والتشريعي في القرآن الكريم',
      en: '5. Rhetorical & Legislative Eloquence of the Quran',
    },
    subtitle: {
      ar: 'دقة اختيار المفردة القرآنية، ونظم الجمل، وتصوير المعاني، وسموّ المقاصد الإنسانية والروحية',
      en: 'Precision of Quranic vocabulary, structural cadence, vivid imagery, and elevated human ethics',
    },
    verses: [
      {
        surah: 2,
        ayah: 23,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        textAr: 'وَإِن كُنتُمْ فِي رَيْبٍ مِّمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ وَادْعُوا شُهَدَاءَكُم مِّن دُونِ اللَّهِ إِن كُنتُمْ صَادِقِينَ',
        translationEn: 'And if you are in doubt about what We have sent down upon Our Servant, then produce a surah the like thereof.',
      },
    ],
    sections: [
      {
        headingAr: 'نظرية النظم عند عبد القاهر الجرجاني',
        headingEn: 'The Theory of Structural Coherence (Al-Nazm)',
        bodyAr:
          'أثبت الإمام عبد القاهر الجرجاني في «دلائل الإعجاز» أن سرّ الإعجاز القرآني ليس في المفردات معزولةً فحسب، بل في النظم العجيب الذي يضع كل كلمةٍ في موضعها الفريد بحيث لو استُبدلت بمرادفها اختلّ المعنى أو الجرس أو الدلالة النفسية.',
        bodyEn:
          'Imam Abd al-Qahir al-Jurjani demonstrated that Quranic eloquence lies in its seamless synthesis of syntax, meaning, and rhythm—where every single word carries irreplaceable nuance.',
      },
      {
        headingAr: 'دقة الفروق اللغوية في القرآن',
        headingEn: 'Precision of Subtle Vocabulary',
        bodyAr:
          'يفرّق القرآن بدقةٍ بالغة بين «الغيث» للخير والرحمة و«المطر» غالباً للعذاب، وبين «الرؤيا» الصالحة و«الحُلُم» المضطرب، وبين «الرياح» بالجمع للبشرى والرحمة و«الريح» بالإفراد للشدة والعقوبة إلا ما استُثني بسياقٍ بديع.',
        bodyEn:
          'The Quran distinguishes with remarkable nuance between related terms—such as mercy-bearing rain (Ghayth) versus punitive downpour (Matar), or gentle winds (Riyah) versus destructive gales (Rih).',
      },
    ],
    sourcesAr: [
      'دلائل الإعجاز — الإمام عبد القاهر الجرجاني',
      'إعجاز القرآن — القاضي أبو بكر الباقلاني',
      'التعبير القرآني — د. فاضل صالح السامرائي',
    ],
    sourcesEn: [
      'Dala’il al-I’jaz — Imam al-Jurjani',
      'I’jaz al-Quran — Al-Baqillani',
      'Al-Ta’bir al-Qurani — Dr. Fadil al-Samarra’i',
    ],
  },
  {
    id: 'tafsir-methodology',
    order: 6,
    kickerAr: 'خريطة مدارس التفسير',
    kickerEn: 'Schools of Exegesis',
    readMinutes: 6,
    title: {
      ar: '٦. قواعد التفسير ومناهج المفسرين المعتمدين',
      en: '6. Rules of Exegesis & Classical Tafsir Schools',
    },
    subtitle: {
      ar: 'كيف تقرأ كل تفسيرٍ بحسب تخصصه: المأثور (الطبري وابن كثير)، واللغوي (القرطبي)، والتربوي (السعدي والوسيط والشعراوي)',
      en: 'How to read each Tafsir according to its specialty: narration-based, legal-linguistic, analytical, and devotional',
    },
    verses: [
      {
        surah: 38,
        ayah: 29,
        surahNameAr: 'سورة ص',
        surahNameEn: 'Surah Sad',
        textAr: 'كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ',
        translationEn: 'This is a blessed Book which We have revealed to you, that they might reflect upon its verses and that those of understanding would be reminded.',
      },
    ],
    sections: [
      {
        headingAr: 'التفسير بالمأثور والتفسير بالرأي المحمود',
        headingEn: 'Narration-Based & Sound Analytical Exegesis',
        bodyAr:
          'أصحّ طرق التفسير: تفسير القرآن بالقرآن، ثم بالسنة النبوية الصحيحة، ثم بأقوال الصحابة وتابعيهم، ثم بلغة العرب الفصحى ومقاصد الشريعة. ومن أبرز أعلام المأثور: الإمام الطبري والحافظ ابن كثير. ومن أبرز أعلام التفسير الفقهي: الإمام القرطبي. ومن أبرز التفاسير الميسّرة والتربوية المعاصرة: التفسير الميسّر، والتفسير الوسيط لشيخ الأزهر محمد سيد طنطاوي، وتفسير الشيخ السعدي، وخواطر الشيخ محمد متولي الشعراوي.',
        bodyEn:
          'The soundest path interprets Quran via Quran, then authentic Sunnah, then the Companions, then classical Arabic linguistics and Shariah objectives. Major landmarks include Al-Tabari, Ibn Kathir, Al-Qurtubi, Al-Sa’di, Al-Tantawi’s Al-Waseet, and Sheikh Al-Shaarawi’s reflections.',
      },
      {
        headingAr: 'لماذا تفصل منصة الزاهد بين أقوال المفسرين؟',
        headingEn: 'Why Al-Zahid Separates Each Mufassir Clearly',
        bodyAr:
          'لأن النص القرآني وحيٌ معصومٌ لا يُخلط بكلام البشر، ولأن لكل مفسرٍ زاويةً ثرية: فالطبري وابن كثير يجمعان الأثر، والقرطبي يستنبط الأحكام، والجلالان يوجز اللفظ، والوسيط والشعراوي يقرّبان المعنى والهداية إلى قلب المعاصر. ففصل كل مفسر باسمه ومنهجه يورث القارئ علماً وبصيرةً وأمانةً.',
        bodyEn:
          'Scripture is preserved revelation distinct from human scholarship. Keeping every exegete attributed by name and methodology lets readers benefit from narration, law, rhetoric, and reflection with intellectual integrity.',
      },
    ],
    sourcesAr: [
      'التفسير والمفسرون — الشيخ محمد حسين الذهبي (الأزهر الشريف)',
      'قواعد التفسير جمعاً ودراسة — د. خالد السبت',
      'التفسير الوسيط للقرآن الكريم — الإمام الأكبر الشيخ محمد سيد طنطاوي',
    ],
    sourcesEn: [
      'Al-Tafsir wa al-Mufassirun — Sheikh Muhammad Husayn al-Dhahabi (Al-Azhar)',
      'Qawa’id al-Tafsir — Dr. Khalid al-Sabt',
      'Al-Tafsir al-Waseet — Grand Imam Muhammad Sayyid Tantawi',
    ],
  },
];

export function localizeTafsirUiLabel(
  key: 'gatewayTitle' | 'gatewaySubtitle' | 'backToHub',
  locale: AppLocale
): string {
  const map: Record<typeof key, Partial<Record<AppLocale, string>> & { ar: string; en: string }> = {
    gatewayTitle: {
      ar: 'بوابة التفسير وعلوم القرآن',
      en: 'Tafsir & Quranic Sciences Gateway',
      fr: 'Portail du Tafsir et des Sciences du Coran',
      es: 'Portal de Tafsir y Ciencias del Corán',
      de: 'Portal für Tafsir und Koranwissenschaften',
      tr: 'Tefsir ve Kur’an İlimleri Kapısı',
      id: 'Gerbang Tafsir & Ilmu Al-Qur’an',
      it: 'Portale del Tafsir e Scienze del Corano',
      nl: 'Portaal van Tafsir & Koranwetenschappen',
    },
    gatewaySubtitle: {
      ar: 'اختر القسم المستقل الذي تريده: أمهات كتب التفسير، خواطر الشيخ الشعراوي، مقارنة التفاسير آيةً بآية، أو علوم القرآن وأسباب النزول.',
      en: 'Choose a dedicated workspace: Classical Tafsir books, Sheikh Al-Shaarawi’s reflections, side-by-side Tafsir comparison, or Quranic Sciences.',
      fr: 'Choisissez un espace dédié : Tafsir classique, réflexions de Cheikh Al-Shaarawi, comparaison de Tafsirs ou sciences du Coran.',
      es: 'Elige un espacio dedicado: Tafsir clásico, reflexiones de Sheikh Al-Shaarawi, comparación de Tafsirs o ciencias del Corán.',
      de: 'Wählen Sie einen eigenen Bereich: Klassischer Tafsir, Scheich Al-Shaarawi, Tafsir-Vergleich oder Koranwissenschaften.',
      tr: 'Bağımsız bölümü seçin: Klasik Tefsirler, Şeyh Şa’ravi Hatıratı, Karşılaştırmalı Tefsir veya Kur’an İlimleri.',
      id: 'Pilih ruang khusus: Kitab Tafsir Klasik, Renungan Syekh Asy-Sya’rawi, Perbandingan Tafsir, atau Ulumul Qur’an.',
      it: 'Scegli uno spazio dedicato: Tafsir classico, riflessioni di Sheikh Al-Shaarawi, confronto Tafsir o scienze del Corano.',
      nl: 'Kies een eigen ruimte: Klassieke Tafsir, Sheikh Al-Shaarawi, Tafsir-vergelijking of Koranwetenschappen.',
    },
    backToHub: {
      ar: 'العودة لبوابة التفسير وعلوم القرآن',
      en: 'Back to Tafsir Gateway',
      fr: 'Retour au portail du Tafsir',
      es: 'Volver al portal de Tafsir',
      de: 'Zurück zum Tafsir-Portal',
      tr: 'Tefsir Kapısına Dön',
      id: 'Kembali ke Gerbang Tafsir',
      it: 'Torna al portale del Tafsir',
      nl: 'Terug naar Tafsir-portaal',
    },
  };
  return map[key][locale] || (locale === 'ar' ? map[key].ar : map[key].en);
}
