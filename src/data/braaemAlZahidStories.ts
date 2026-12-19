import type { AppLocale } from '../i18n/languages';
import { BRAAEM_GRANDPA_STORIES_VOL2 } from './braaemAlZahidStoriesVol2';
import { BRAAEM_GRANDPA_STORIES_VOL3 } from './braaemAlZahidStoriesVol3';
import { BRAAEM_GRANDPA_STORIES_VOL4 } from './braaemAlZahidStoriesVol4';

export type BraaemSpeakerId =
  | 'narrator'
  | 'grandpa'
  | 'dido'
  | 'lolo'
  | 'emy'
  | 'nana'
  | 'mimo'
  | 'mira'
  | 'toto'
  | 'namoula'
  | 'ifrit'
  | 'bilqis'
  | 'yunus'
  | 'abraha'
  | 'abdulmuttalib'
  | 'qabil'
  | 'habil'
  | 'people'
  | 'salih'
  | 'youths'
  | 'yusuf'
  | 'yaqub'
  | 'yusuf_brothers'
  | 'abubakr'
  | 'prophet'
  | 'mushrik';

export interface BraaemCharacterStyle {
  id: BraaemSpeakerId;
  nameAr: string;
  nameEn: string;
  colorLight: string;
  colorDark: string;
}

export const BRAAEM_CHARACTERS: Record<BraaemSpeakerId, BraaemCharacterStyle> = {
  narrator: {
    id: 'narrator',
    nameAr: '',
    nameEn: '',
    colorLight: '#2B2118',
    colorDark: '#F3EFE6',
  },
  grandpa: {
    id: 'grandpa',
    nameAr: 'جدو حسام الزاهد',
    nameEn: 'Grandpa Hussam Al-Zahid',
    colorLight: '#2D5A27',
    colorDark: '#6EE7B7',
  },
  dido: {
    id: 'dido',
    nameAr: 'ديدو',
    nameEn: 'Dido',
    colorLight: '#1D6FA5',
    colorDark: '#60A5FA',
  },
  lolo: {
    id: 'lolo',
    nameAr: 'لولو',
    nameEn: 'Lolo',
    colorLight: '#D97706',
    colorDark: '#FBBF24',
  },
  emy: {
    id: 'emy',
    nameAr: 'إيمي',
    nameEn: 'Emy',
    colorLight: '#A87C14',
    colorDark: '#FCD34D',
  },
  nana: {
    id: 'nana',
    nameAr: 'نانا',
    nameEn: 'Nana',
    colorLight: '#DB2777',
    colorDark: '#F472B6',
  },
  mimo: {
    id: 'mimo',
    nameAr: 'ميمو',
    nameEn: 'Mimo',
    colorLight: '#0891B2',
    colorDark: '#22D3EE',
  },
  mira: {
    id: 'mira',
    nameAr: 'ميرا',
    nameEn: 'Mira',
    colorLight: '#9333EA',
    colorDark: '#C084FC',
  },
  toto: {
    id: 'toto',
    nameAr: 'توتو',
    nameEn: 'Toto',
    colorLight: '#5B7A82',
    colorDark: '#94A3B8',
  },
  namoula: {
    id: 'namoula',
    nameAr: 'نمولة',
    nameEn: 'Namoula',
    colorLight: '#8B5E3C',
    colorDark: '#E0A87A',
  },
  ifrit: {
    id: 'ifrit',
    nameAr: 'عفريت الجن',
    nameEn: 'The Ifrit',
    colorLight: '#0F766E',
    colorDark: '#5EEAD4',
  },
  bilqis: {
    id: 'bilqis',
    nameAr: 'الملكة بلقيس',
    nameEn: 'Queen Bilqis',
    colorLight: '#9A6B16',
    colorDark: '#FDE68A',
  },
  yunus: {
    id: 'yunus',
    nameAr: 'سيدنا يونس',
    nameEn: 'Prophet Yunus',
    colorLight: '#155E75',
    colorDark: '#67E8F9',
  },
  abraha: {
    id: 'abraha',
    nameAr: 'أبرهة',
    nameEn: 'Abraha',
    colorLight: '#B91C1C',
    colorDark: '#FCA5A5',
  },
  abdulmuttalib: {
    id: 'abdulmuttalib',
    nameAr: 'عبد المطلب',
    nameEn: 'Abdul-Muttalib',
    colorLight: '#6B4F2B',
    colorDark: '#E5C69A',
  },
  qabil: {
    id: 'qabil',
    nameAr: 'قابيل',
    nameEn: 'Qabil',
    colorLight: '#B91C1C',
    colorDark: '#FCA5A5',
  },
  habil: {
    id: 'habil',
    nameAr: 'هابيل',
    nameEn: 'Habil',
    colorLight: '#0F766E',
    colorDark: '#5EEAD4',
  },
  people: {
    id: 'people',
    nameAr: 'الناس',
    nameEn: 'The People',
    colorLight: '#B91C1C',
    colorDark: '#FCA5A5',
  },
  salih: {
    id: 'salih',
    nameAr: 'سيدنا صالح',
    nameEn: 'Prophet Salih',
    colorLight: '#0F766E',
    colorDark: '#5EEAD4',
  },
  youths: {
    id: 'youths',
    nameAr: 'الفتية',
    nameEn: 'The Youths',
    colorLight: '#0F766E',
    colorDark: '#5EEAD4',
  },
  yusuf: {
    id: 'yusuf',
    nameAr: 'سيدنا يوسف',
    nameEn: 'Prophet Yusuf',
    colorLight: '#1D6FA5',
    colorDark: '#60A5FA',
  },
  yaqub: {
    id: 'yaqub',
    nameAr: 'سيدنا يعقوب',
    nameEn: 'Prophet Ya’qub',
    colorLight: '#0F766E',
    colorDark: '#5EEAD4',
  },
  yusuf_brothers: {
    id: 'yusuf_brothers',
    nameAr: 'إخوات يوسف',
    nameEn: 'Yusuf’s Brothers',
    colorLight: '#B91C1C',
    colorDark: '#FCA5A5',
  },
  abubakr: {
    id: 'abubakr',
    nameAr: 'سيدنا أبو بكر',
    nameEn: 'Abu Bakr (RA)',
    colorLight: '#9A6B16',
    colorDark: '#FDE68A',
  },
  prophet: {
    id: 'prophet',
    nameAr: 'النبي صلى الله عليه وسلم',
    nameEn: 'The Prophet ﷺ',
    colorLight: '#15803D',
    colorDark: '#6EE7B7',
  },
  mushrik: {
    id: 'mushrik',
    nameAr: 'واحد من المشركين',
    nameEn: 'One of the Pursuers',
    colorLight: '#B91C1C',
    colorDark: '#FCA5A5',
  },
};

export interface BraaemDialogueLine {
  speaker: BraaemSpeakerId;
  /** Speaker prefix exactly as printed in the book, e.g. "ديدو قال،" or "" for narration */
  prefixAr?: string;
  prefixEn?: string;
  textAr: string;
  textEn: string;
  /** Highlighted suspenseful cliffhanger exchange at the end of a story */
  isTeaser?: boolean;
}

export interface BraaemStoryPage {
  pageNumber: number;
  kind: 'story' | 'activity';
  image: string;
  lines: BraaemDialogueLine[];
  activityHeadingAr?: string;
  activityHeadingEn?: string;
  activityPromptsAr?: string[];
  activityPromptsEn?: string[];
  drawingMissionAr?: string;
  drawingMissionEn?: string;
  closingNoteAr?: string;
  closingNoteEn?: string;
}

export interface BraaemStoryBook {
  id:
    | 'namoula-toto'
    | 'bee-asoula'
    | 'brave-hudhud'
    | 'jinn-throne-bilqis'
    | 'whale-yunus-book'
    | 'elephant-mahmoud'
    | 'crow-teacher'
    | 'yellow-cow'
    | 'salih-camel'
    | 'qitmir-cave'
    | 'innocent-wolf'
    | 'spider-cave'
    | 'queen-throne-bilqis'
    | 'whale-yunus';
  order: number;
  seriesAr: string;
  seriesEn: string;
  mottoAr: string;
  mottoEn: string;
  coverImage: string;
  durationMin: number;
  title: Record<AppLocale, string>;
  subtitleAr: string;
  subtitleEn: string;
  moralAr: string;
  moralEn: string;
  surah: number;
  ayah: number;
  surahNameAr: string;
  surahNameEn: string;
  verseAr: string;
  verseEn: string;
  nextStoryId?: string;
  nextTeaserLabelAr: string;
  nextTeaserLabelEn: string;
  keywords: string[];
  pages: BraaemStoryPage[];
}

export const BRAAEM_GRANDPA_STORIES: BraaemStoryBook[] = [
  // =========================================================================
  // 1. حدوتة نمولة وتوتو (FIRST IN SERIES)
  // =========================================================================
  {
    id: 'namoula-toto',
    order: 1,
    seriesAr: 'من مجموعة عالم الحيوان في القرآن',
    seriesEn: 'From the Animals in the Quran Series',
    mottoAr: 'نكبر بالعلم ونحلو بالأخلاق',
    mottoEn: 'Growing with Knowledge, Shining with Good Character',
    coverImage: '/assets/braaem/namoula_01.jpg',
    durationMin: 6,
    title: {
      ar: 'حدوتة نمولة وتوتو',
      en: 'The Tale of Namoula & Toto',
      fr: 'L’Histoire de Namoula et Toto',
      es: 'El Cuento de Namoula y Toto',
      de: 'Die Geschichte von Namoula & Toto',
      nl: 'Het Verhaal van Namoula en Toto',
      tr: 'Namula ve Toto’nun Hikayesi',
      id: 'Kisah Namoula dan Toto',
      it: 'La Storia di Namoula e Toto',
    },
    subtitleAr: 'حكاية الاجتهاد والتسامح والتعلّم من الخطأ مع جدو حسام الزاهد والأحفاد',
    subtitleEn: 'A warm tale of diligence, forgiveness, and learning from mistakes with Grandpa Hussam Al-Zahid',
    moralAr: 'مش مهم إننا نغلط، المهم إننا نتعلم من غلطنا ونشتغل بحب وتعاون.',
    moralEn: 'Making a mistake is not the end of the world — what matters is learning from it and working with love.',
    surah: 27,
    ayah: 18,
    surahNameAr: 'سورة النمل',
    surahNameEn: 'Surah An-Naml',
    verseAr:
      'حَتَّىٰ إِذَا أَتَوْا عَلَىٰ وَادِ النَّمْلِ قَالَتْ نَمْلَةٌ يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ لَا يَحْطِمَنَّكُمْ سُلَيْمَانُ وَجُنُودُهُ وَهُمْ لَا يَشْعُرُونَ',
    verseEn:
      'Until, when they came upon the valley of the ants, an ant said, "O ants, enter your dwellings that you not be crushed by Solomon and his soldiers while they perceive not."',
    nextStoryId: 'bee-asoula',
    nextTeaserLabelAr: 'الحدوتة الجاية: حدوتة النحلة عسولة',
    nextTeaserLabelEn: 'Next Story: The Tale of Asoula the Bee',
    keywords: [
      'نمولة',
      'نمولة وتوتو',
      'نملة',
      'النملة',
      'توتو',
      'جدو حسام',
      'براعم الزاهد',
      'عالم الحيوان في القرآن',
      'ديدو',
      'لولو',
      'إيمي',
      'نانا',
      'ميمو',
      'ميرا',
      'namoula',
      'toto',
      'ant',
    ],
    pages: [
      {
        pageNumber: 1,
        kind: 'story',
        image: '/assets/braaem/namoula_01.jpg',
        lines: [
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'الحقوا النملة شايلة قمح أكبر منها',
            textEn: 'Look! That little ant is carrying a wheat stalk bigger than herself!',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'دي ماشية بيه على ورقة الشجر',
            textEn: 'She is walking right across the tree leaf with it!',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy asked,',
            textAr: 'هي مش هتقع بيه؟',
            textEn: 'Isn’t she going to fall with it?',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana said,',
            textAr: 'دي شاطرة أوي يا جدو',
            textEn: 'She is so clever, Grandpa!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'دي نمولة وهحكيلكم حكايتها مع توتو',
            textEn: 'That is Namoula, and I will tell you her story with Toto.',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo asked,',
            textAr: 'ومين توتو ده يا جدو؟',
            textEn: 'And who is Toto, Grandpa?',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'احكيلنا بسرعة يا جدو',
            textEn: 'Tell us quickly, Grandpa!',
          },
        ],
      },
      {
        pageNumber: 2,
        kind: 'story',
        image: '/assets/braaem/namoula_02.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'نمولة كانت نملة صغيرة وقلبها كبير وتصحى بدري تشتغل',
            textEn: 'Namoula was a tiny ant with a big heart who woke up early every morning to work.',
          },
          {
            speaker: 'narrator',
            textAr: 'تشيل حباية القمح وتطلع بيها وتنزل وتطلع تاني من غير ما تكسل',
            textEn: 'She carried grains of wheat up and down again and again without ever getting lazy.',
          },
          {
            speaker: 'narrator',
            textAr: 'أما توتو صاحبها فكان نايم في المرجيحة ولابس نضارة وبيضحك',
            textEn: 'Meanwhile, her friend Toto was lounging in a leaf hammock wearing sunglasses and laughing.',
          },
          {
            speaker: 'toto',
            prefixAr: 'توتو قال،',
            prefixEn: 'Toto said,',
            textAr: 'يا نمولة انتي بتتعبي نفسك ليه تعالي العبي معايا',
            textEn: 'Namoula, why are you tiring yourself out? Come play with me!',
          },
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula replied,',
            textAr: 'يا توتو الصيف هيخلص والشتا جاي ولازم نخزن أكلنا',
            textEn: 'Toto, summer will end and winter is coming — we have to store our food.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'توتو كسلان أوي',
            textEn: 'Toto is so lazy!',
          },
        ],
      },
      {
        pageNumber: 3,
        kind: 'story',
        image: '/assets/braaem/namoula_03.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'نمولة فضلت تجمع وتخزن في بيتها تحت الأرض حباية ورا حباية',
            textEn: 'Namoula kept gathering and storing grain after grain in her cozy underground home.',
          },
          {
            speaker: 'narrator',
            textAr: 'وتوتو فضل يلعب ويقول لسه بدري لسه بدري',
            textEn: 'And Toto kept playing, always saying, "There is still plenty of time!"',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'أنا بقول كده في المذاكرة برضه',
            textEn: 'I say the exact same thing about homework too!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'كلنا بنقولها يا إيمي بس الشاطر يبدأ قبل ما الوقت يجري',
            textEn: 'We all say that sometimes, Emy, but the smart one starts before time slips away.',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo asked,',
            textAr: 'والشتا قرب يا جدو؟',
            textEn: 'Did winter get close, Grandpa?',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana said,',
            textAr: 'أنا حاسة إن حاجة هتحصل',
            textEn: 'I have a feeling something is about to happen!',
          },
        ],
      },
      {
        pageNumber: 4,
        kind: 'story',
        image: '/assets/braaem/namoula_04.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'في يوم الهوا ضرب جامد والسما اسودت ونمولة شايلة آخر حباية',
            textEn: 'One day, a fierce wind blew and the sky turned dark while Namoula was carrying the very last grain.',
          },
          {
            speaker: 'narrator',
            textAr: 'الحباية فلتت منها وفضلت تجري ناحية الحفرة الكبيرة',
            textEn: 'The grain slipped from her grasp and rolled swiftly toward a deep pit.',
          },
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula cried,',
            textAr: 'حبايتي حبايتي الحقوني',
            textEn: 'My grain! My grain! Help me!',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido gasped,',
            textAr: 'يا نهار أبيض هتقع',
            textEn: 'Oh no, she is going to fall!',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana whispered,',
            textAr: 'يا رب استر',
            textEn: 'Oh Allah, keep her safe!',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'قلبي بيدق أوي',
            textEn: 'My heart is beating so fast!',
          },
        ],
      },
      {
        pageNumber: 5,
        kind: 'story',
        image: '/assets/braaem/namoula_05.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد ابتسم وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid smiled and said,',
            textAr: 'لسه الحكاية ما خلصتش',
            textEn: 'The story isn’t over yet!',
          },
          {
            speaker: 'narrator',
            textAr: 'توتو أول ما شاف نمولة بالمنظر ده لأول مرة يتحرك ويفكر',
            textEn: 'The moment Toto saw Namoula in danger, for the very first time he sprang up and thought fast.',
          },
          {
            speaker: 'narrator',
            textAr: 'ساب المرجيحة وجري عليها ومد إيده ومسك إيد نمولة قبل ما تقع في الحفرة الكبيرة',
            textEn: 'He jumped off his hammock, raced over, reached out, and caught Namoula’s hand right before she fell into the deep pit.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo cheered,',
            textAr: 'لحقها لحقها',
            textEn: 'He caught her! He caught her!',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy cheered,',
            textAr: 'توتو بقى بطل',
            textEn: 'Toto became a hero!',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'أول مرة أشوفه يجري بجد',
            textEn: 'That’s the first time I’ve seen him run for real!',
          },
        ],
      },
      {
        pageNumber: 6,
        kind: 'story',
        image: '/assets/braaem/namoula_05.jpg',
        lines: [
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula said,',
            textAr: 'شكرا يا توتو انت أنقذتني ولولا إيدك كنت وقعت في الحفرة',
            textEn: 'Thank you, Toto! You saved me — without your hand I would have fallen into the pit.',
          },
          {
            speaker: 'narrator',
            textAr: 'وبعدين بصت لتحت وزعلت عشان الحباية ضاعت منها',
            textEn: 'Then she looked down sadly because the grain had been lost.',
          },
          {
            speaker: 'toto',
            prefixAr: 'توتو قال،',
            prefixEn: 'Toto said,',
            textAr: 'اطمني أنا هبدأ أجيب من تاني',
            textEn: 'Don’t worry, I’ll start gathering fresh ones right now.',
          },
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula said,',
            textAr: 'الجو خلاص قلب وبقى شتا',
            textEn: 'The weather has already turned into winter.',
          },
          {
            speaker: 'narrator',
            textAr: 'توتو بص في الأرض واتكسف من نفسه وحس بالذنب',
            textEn: 'Toto looked down at the ground, feeling shy and sorry for himself.',
          },
          {
            speaker: 'toto',
            prefixAr: 'توتو قال،',
            prefixEn: 'Toto said,',
            textAr: 'أنا آسف يا نمولة',
            textEn: 'I am sorry, Namoula.',
          },
        ],
      },
      {
        pageNumber: 7,
        kind: 'story',
        image: '/assets/braaem/namoula_03.jpg',
        lines: [
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula said,',
            textAr: 'ما تقلقش احنا عندنا خزين كفاية',
            textEn: 'Don’t worry, we have plenty of food stored away.',
          },
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula said,',
            textAr: 'هي دي كانت آخر حباية بس الحمد لله ربنا رزقنا وربنا مش بينسانا والحمد لله',
            textEn: 'That was just the last grain, and praise Allah, He has provided for us and never forgets us.',
          },
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula said,',
            textAr: 'مش مهم ان احنا نغلط يا توتو، المهم ان احنا نتعلم من غلطنا',
            textEn: 'It doesn’t matter that we make mistakes, Toto — what matters is that we learn from them.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana said,',
            textAr: 'الكلمة دي حلوة أوي يا جدو',
            textEn: 'Those words are so beautiful, Grandpa!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'اكتبوها في قلبكم يا حبايبي',
            textEn: 'Write them right inside your hearts, my darlings.',
          },
        ],
      },
      {
        pageNumber: 8,
        kind: 'story',
        image: '/assets/braaem/namoula_06.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'جه الشتا والمطرة نزلت والدنيا بقت ساقعة أوي',
            textEn: 'Winter arrived, rain poured down, and the whole world turned freezing cold.',
          },
          {
            speaker: 'narrator',
            textAr: 'نمولة قاعدة دفيانة في بيتها وفجأة حد خبط على الباب',
            textEn: 'Namoula was sitting warm inside her home when suddenly someone knocked on the door.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'تك تك تك مين بيخبط؟',
            textEn: 'Knock, knock, knock! Who is at the door?',
          },
          {
            speaker: 'narrator',
            textAr: 'فتحت لقت توتو مبلول وبيترعش وبطنه بتصوصو من الجوع',
            textEn: 'She opened it to find Toto soaking wet, shivering, with his tummy rumbling from hunger.',
          },
          {
            speaker: 'toto',
            prefixAr: 'توتو قال،',
            prefixEn: 'Toto said,',
            textAr: 'أنا جعان وبردان وبيتي فاضي عشان ما خزنتش زيك',
            textEn: 'I am hungry and cold, and my house is empty because I didn’t store food like you.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'يا عيني صعب عليا',
            textEn: 'Poor Toto, I feel so sorry for him!',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked,',
            textAr: 'هي نمولة هتعمل إيه؟',
            textEn: 'What is Namoula going to do?',
          },
        ],
      },
      {
        pageNumber: 9,
        kind: 'story',
        image: '/assets/braaem/namoula_07.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'نمولة ما قالتش أحسن انت اللي ما سمعتش الكلام',
            textEn: 'Namoula didn’t say, "Serves you right for not listening!"',
          },
          {
            speaker: 'namoula',
            prefixAr: 'نمولة قالت،',
            prefixEn: 'Namoula said,',
            textAr: 'ادخل يا توتو بيتي بيتك',
            textEn: 'Come right in, Toto — my home is your home.',
          },
          {
            speaker: 'narrator',
            textAr: 'ودته بطانية دافية وطبق قمح سخن وقعدوا ياكلوا مع بعض',
            textEn: 'She gave him a warm blanket and a hot bowl of wheat, and they sat down to eat together.',
          },
          {
            speaker: 'toto',
            prefixAr: 'توتو قال،',
            prefixEn: 'Toto said,',
            textAr: 'انتي طيبة أوي يا نمولة وأنا اتعلمت الدرس',
            textEn: 'You are so kind, Namoula, and I truly learned my lesson.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'يعني الشغل حب كمان مش شغل بس',
            textEn: 'So hard work is also about love and caring, not just working!',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'وتوتو هيشتغل من الصيف الجاي',
            textEn: 'And Toto is going to work hard starting next summer!',
          },
        ],
      },
      {
        pageNumber: 10,
        kind: 'story',
        image: '/assets/braaem/namoula_08.jpg',
        lines: [
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'لو أنا مكان نمولة كنت هزعل وبعدين هسامح',
            textEn: 'If I were Namoula, I might be upset at first, and then I would forgive.',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'وأنا هبدأ بدري ومش هقول لسه بدري',
            textEn: 'And I’ll start early and won’t keep saying "there’s still time."',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana said,',
            textAr: 'وأنا مش هضحك على حد بيشتغل',
            textEn: 'And I will never tease anyone who is working hard.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'وأنا هساعد ماما زي نمولة ما ساعدت توتو',
            textEn: 'And I will help Mom just like Namoula helped Toto.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'وأنا اتعلمت إن الغلط مش آخر الدنيا',
            textEn: 'And I learned that making a mistake is not the end of the world.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'المهم نتعلم من غلطنا',
            textEn: 'What matters is learning from our mistakes.',
          },
        ],
      },
      {
        pageNumber: 11,
        kind: 'story',
        image: '/assets/braaem/namoula_08.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'ربنا ذكر النملة في القرآن وحذرت صحابها يدخلوا بيوتهم عشان جيش سيدنا سليمان ما يدوسهمش وهو مش واخد باله',
            textEn: 'Allah mentioned the ant in the Quran — she warned her friends to enter their homes so Prophet Solomon’s army wouldn’t accidentally step on them.',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'فسيدنا سليمان سمعها وابتسم من كلامها',
            textEn: 'Prophet Solomon heard her and smiled warmly at her wise words.',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'نكبر بالعلم ونحلو بالأخلاق',
            textEn: 'We grow with knowledge and shine with good character.',
          },
          {
            speaker: 'narrator',
            textAr: 'وتوتة توتة خلصت الحدوتة',
            textEn: 'And that is the happy ending of our tale!',
          },
          // Requested playful cliffhanger teasing Story #2 (Bee Asoula)
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo exclaimed,',
            textAr: 'بصوا يا جدو النحلة الصفرا الجميلة اللي وقفت على الوردة دي!',
            textEn: 'Look, Grandpa! Look at that pretty yellow bee that just landed on the flower!',
            isTeaser: true,
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked excitedly,',
            textAr: 'احكيلنا حكايتها دلوقتي يا جدو!',
            textEn: 'Tell us her story right now, Grandpa!',
            isTeaser: true,
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد ضحك وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid chuckled and said,',
            textAr: 'دي النحلة عسولة، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
            textEn: 'That’s Asoula the Bee — oh no, that’s a whole special story I’ll tell you next time!',
            isTeaser: true,
          },
        ],
      },
      {
        pageNumber: 12,
        kind: 'activity',
        image: '/assets/braaem/namoula_08.jpg',
        lines: [],
        activityHeadingAr: 'هنعمل إيه دلوقتي يا حلوين؟',
        activityHeadingEn: 'What Shall We Do Now, Little Heroes?',
        activityPromptsAr: [
          'لو كنت مكان نمولة والحباية وقعت منك كنت هتعمل إيه؟',
          'لو كنت مكان توتو وانت جعان وبردان كنت هتقول لنمولة إيه؟',
          'إيه الحاجة اللي مأجلها وهتبدأ فيها النهارده؟',
        ],
        activityPromptsEn: [
          'If you were Namoula and your grain rolled away, what would you do?',
          'If you were Toto feeling cold and hungry, what would you say to Namoula?',
          'What task have you been putting off that you can start today?',
        ],
        drawingMissionAr: 'ارسم نمولة وتوتو واكتب جنبهم: أنا صبور ودؤوب وبحب صحابي',
        drawingMissionEn: 'Draw Namoula and Toto and write beside them: "I am patient, hardworking, and kind to my friends."',
        closingNoteAr: 'استنونا في الحدوتة الجاية من براعم الزاهد',
        closingNoteEn: 'Stay tuned for the next story from Al-Zahid Buds!',
      },
    ],
  },

  // =========================================================================
  // 2. حدوتة النحلة عسولة (SECOND IN SERIES)
  // =========================================================================
  {
    id: 'bee-asoula',
    order: 2,
    seriesAr: 'من مجموعة عالم الحيوان في القرآن',
    seriesEn: 'From the Animals in the Quran Series',
    mottoAr: 'نكبر بالعلم ونحلو بالأخلاق',
    mottoEn: 'Growing with Knowledge, Shining with Good Character',
    coverImage: '/assets/braaem/asoula_01.jpg',
    durationMin: 6,
    title: {
      ar: 'حدوتة النحلة عسولة',
      en: 'The Tale of Asoula the Bee',
      fr: 'L’Histoire d’Asoula l’Abeille',
      es: 'El Cuento de la Abejita Asoula',
      de: 'Die Geschichte von Biene Asoula',
      nl: 'Het Verhaal van Bijtje Asoula',
      tr: 'Arı Asule’nin Hikayesi',
      id: 'Kisah Lebah Asoula',
      it: 'La Storia dell’Ape Asoula',
    },
    subtitleAr: 'مغامرة التعاون والهدوء عند الخوف والكلام الحلو زي العسل مع جدو حسام الزاهد',
    subtitleEn: 'An adventure of teamwork, staying calm when lost, and speaking words sweet as honey with Grandpa Hussam',
    moralAr: 'النحلة بتعلمنا نشتغل بحب مع فريقنا، نهدى ونفكر لو خفنا، وننفع الناس وكلامنا يبقى حلو زي العسل.',
    moralEn: 'The bee teaches us to work together with love, stay calm and think when scared, help others, and speak sweet words.',
    surah: 16,
    ayah: 68,
    surahNameAr: 'سورة النحل',
    surahNameEn: 'Surah An-Nahl',
    verseAr:
      'وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ',
    verseEn:
      'And your Lord inspired to the bee, "Take for yourself among the mountains, houses, and among the trees and in that which they construct."',
    nextStoryId: 'brave-hudhud',
    nextTeaserLabelAr: 'الحدوتة الجاية: حدوتة الهدهد الشجاع',
    nextTeaserLabelEn: 'Next Story: The Tale of the Brave Hoopoe',
    keywords: [
      'عسولة',
      'النحلة',
      'النحلة عسولة',
      'نحلة',
      'عسل',
      'الخلية',
      'دبور',
      'جدو حسام',
      'براعم الزاهد',
      'عالم الحيوان في القرآن',
      'asoula',
      'bee',
      'honey',
    ],
    pages: [
      {
        pageNumber: 1,
        kind: 'story',
        image: '/assets/braaem/asoula_01.jpg',
        lines: [
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'الحق يا جدو نحلة قاعدة على الوردة',
            textEn: 'Look, Grandpa! A little bee is sitting on the flower!',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'دي صفرا وجميلة أوي',
            textEn: 'She is yellow and so pretty!',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy asked,',
            textAr: 'هي هتقرصنا يا جدو؟',
            textEn: 'Will she sting us, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'لا يا إيمي النحلة ما بتقرصش إلا لو خافت على بيتها واحنا هنبص عليها من بعيد',
            textEn: 'No, Emy — a bee only stings if she feels her home is in danger, and we’ll admire her gently from afar.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana asked,',
            textAr: 'اسمها إيه يا جدو؟',
            textEn: 'What is her name, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'هنسميها عسولة وهحكيلكم حكايتها',
            textEn: 'Let’s call her Asoula, and I’ll tell you her story!',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'احكي يا جدو',
            textEn: 'Tell us, Grandpa!',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'احنا سامعينك',
            textEn: 'We are all ears!',
          },
        ],
      },
      {
        pageNumber: 2,
        kind: 'story',
        image: '/assets/braaem/asoula_02.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'ربنا أوحى للنحلة تعمل بيوتها في الجبال وفي الشجر',
            textEn: 'Allah inspired the bee to build her homes in the mountains and in the trees.',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked,',
            textAr: 'يعني ربنا علمها تعمل الخلية الحلوة دي؟',
            textEn: 'So Allah taught her how to build that amazing honeycomb hive?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'أيوه يا ديدو وكل نحلة ليها شغلانة واحدة تبني وواحدة تحرس وواحدة تجيب رحيق',
            textEn: 'Yes, Dido! Every bee has a job — one builds, one guards, and one gathers nectar.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo asked,',
            textAr: 'والملكة اللي لابسة تاج دي بتعمل إيه؟',
            textEn: 'And what does the Queen wearing the little crown do?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'هي أم الخلية كلها وحواليها النحل بيشتغل بحب ونظام',
            textEn: 'She is the mother of the whole hive, and all the bees work around her with love and harmony.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy asked,',
            textAr: 'وعسولة شغلانتها إيه؟',
            textEn: 'And what was Asoula’s job?',
          },
        ],
      },
      {
        pageNumber: 3,
        kind: 'story',
        image: '/assets/braaem/asoula_03.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'عسولة كبرت وبقى دورها تخرج لأول مرة تجيب رحيق من الورد',
            textEn: 'Asoula had grown up, and it was finally her turn to fly out for the first time to collect nectar from flowers.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'هي فرحانة أوي يا جدو',
            textEn: 'She looks so happy, Grandpa!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'فرحانة وخايفة في نفس الوقت زي أول يوم مدرسة',
            textEn: 'Excited and a little nervous at the same time — just like the first day of school!',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana said,',
            textAr: 'أنا كنت كده برضه',
            textEn: 'I felt just like that too!',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo asked,',
            textAr: 'وبعدين يا جدو طارت لحد فين؟',
            textEn: 'And then how far did she fly, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'طارت من وردة لوردة وكل وردة تقولها تعالي عندي رحيقي أحلى',
            textEn: 'She flew from flower to flower, and each blossom seemed to whisper, "Come here, my nectar is sweeter!"',
          },
        ],
      },
      {
        pageNumber: 4,
        kind: 'story',
        image: '/assets/braaem/asoula_03.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'عسولة فضلت تبعد وتبعد ورا وردة حلوة ونسيت الطريق',
            textEn: 'Asoula kept flying farther and farther after a pretty flower until she forgot the way home.',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido called out,',
            textAr: 'لا يا عسولة ارجعي',
            textEn: 'No, Asoula, turn back!',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo asked,',
            textAr: 'هي سامعاك يا ديدو؟',
            textEn: 'Can she even hear you, Dido?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'لو سمعته كانت رجعت بس هي كانت مبسوطة ومش واخدة بالها',
            textEn: 'If she had heard him she would have returned, but she was having so much fun she didn’t notice.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy asked,',
            textAr: 'وبعدين حصل إيه يا جدو؟',
            textEn: 'And what happened next, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'فجأة الهوا قلب والسما اسودت',
            textEn: 'Suddenly, the wind shifted and the sky grew dark.',
          },
        ],
      },
      {
        pageNumber: 5,
        kind: 'story',
        image: '/assets/braaem/asoula_04.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'المطرة نزلت وعسولة جناحها اتبل وبقى تقيل',
            textEn: 'Rain began to fall, and Asoula’s tiny wings grew wet and heavy.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana whispered,',
            textAr: 'يا رب استر',
            textEn: 'Oh Allah, protect her!',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo asked,',
            textAr: 'وإيه اللي جاي وراها ده يا جدو؟',
            textEn: 'And what is that chasing behind her, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'ده دبور كبير عايز ياخد الرحيق اللي معاها',
            textEn: 'That’s a big wasp trying to take the nectar she collected!',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira cried,',
            textAr: 'اجري يا عسولة اجري',
            textEn: 'Fly fast, Asoula, fly fast!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد ابتسم وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid smiled and said,',
            textAr: 'لسه الحكاية ما خلصتش',
            textEn: 'The story isn’t over yet!',
          },
        ],
      },
      {
        pageNumber: 6,
        kind: 'story',
        image: '/assets/braaem/asoula_05.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'عسولة استخبت جوه وردة كبيرة وقفلت على نفسها وهي بترتعش',
            textEn: 'Asoula hid safely inside a big pink flower and tucked herself in while shivering.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo asked,',
            textAr: 'هي بتعيط يا جدو؟',
            textEn: 'Is she crying, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'بتعيط وبتقول أنا تايهة ومش عارفة أرجع بيتي',
            textEn: 'She was crying and saying, "I’m lost and I don’t know how to get back home."',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'أنا لو تهت هعيط برضه',
            textEn: 'If I got lost, I would cry too.',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'وكلنا بنخاف يا إيمي بس الشاطر يهدى ويفكر',
            textEn: 'We all feel scared sometimes, Emy, but the clever hero takes a deep breath, calms down, and thinks.',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked,',
            textAr: 'هي هتفكر في إيه؟',
            textEn: 'What did she think of?',
          },
        ],
      },
      {
        pageNumber: 7,
        kind: 'story',
        image: '/assets/braaem/asoula_05.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'عسولة افتكرت كلام الملكة الشمس دليلك وريحة الورد طريقك',
            textEn: 'Asoula remembered the Queen’s advice: "The sun is your compass, and the scent of flowers is your map."',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana asked,',
            textAr: 'يعني الشمس هتوريلها البيت؟',
            textEn: 'So the sun will show her the way home?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'أيوه يا نانا النحل بيعرف طريقه بالشمس وبريحة الورد',
            textEn: 'Yes, Nana! Bees find their way home using the sun and the fragrance of flowers.',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo asked,',
            textAr: 'والمطرة خلصت يا جدو؟',
            textEn: 'Did the rain stop, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'خلصت والشمس طلعت وعسولة طلعت من الوردة وقلبها بيدق',
            textEn: 'It stopped, the sun shone out, and Asoula peeked out of the flower with her heart pounding.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira cheered,',
            textAr: 'طيري يا عسولة طيري',
            textEn: 'Fly, Asoula, fly!',
          },
        ],
      },
      {
        pageNumber: 8,
        kind: 'story',
        image: '/assets/braaem/asoula_06.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'عسولة شمت ريحة خليتها من بعيد وطارت بسرعة لحد ما وصلت',
            textEn: 'Asoula caught the sweet scent of her hive from afar and zoomed home until she arrived safely.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'صحابها فرحانين بيها أوي',
            textEn: 'Her friends are so happy to see her!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'واستقبلوها برقصة حلوة النحل بيكلم بعضه بالرقص',
            textEn: 'They welcomed her with a joyful dance — bees actually talk to one another through dancing!',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy asked,',
            textAr: 'يعني الرقصة دي كلام؟',
            textEn: 'Wait — their dance is a real language?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'أيوه يا إيمي بتقولهم أنا لقيت ورد حلو في الحتة الفلانية',
            textEn: 'Yes, Emy! She tells them, "I found wonderful flowers right over in that direction!"',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'دي ذكية أوي يا جدو',
            textEn: 'She is super smart, Grandpa!',
          },
        ],
      },
      {
        pageNumber: 9,
        kind: 'story',
        image: '/assets/braaem/asoula_06.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'ومن الرحيق اللي جابته عسولة وصحابها ربنا بيخرج عسل مختلف ألوانه',
            textEn: 'And from the nectar Asoula and her friends gather, Allah brings forth pure honey of varied colors.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana asked,',
            textAr: 'وفيه شفا يا جدو؟',
            textEn: 'And it has healing in it, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'أيوه يا نانا ربنا قال فيه شفاء للناس',
            textEn: 'Yes, Nana! Allah said in the Quran: "In it is healing for people."',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'عشان كده العسل حلو ومفيد',
            textEn: 'That’s why honey is both delicious and healthy!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'وكل ده من نحلة صغيرة بتشتغل بحب وما بتأذيش حد',
            textEn: 'And all of that comes from one tiny bee working with love and harming no one.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'أنا بحب عسولة أوي',
            textEn: 'I love Asoula so much!',
          },
        ],
      },
      {
        pageNumber: 10,
        kind: 'story',
        image: '/assets/braaem/asoula_07.jpg',
        lines: [
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'لو أنا مكان عسولة كنت هخاف من الدبور',
            textEn: 'If I were Asoula, I would have been scared of that wasp too!',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'وأنا اتعلمت أشتغل مع فريقي زي النحل',
            textEn: 'And I learned to work as a team just like the bees.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana said,',
            textAr: 'وأنا ههدى وأفكر لو تهت',
            textEn: 'And I will stay calm and think if I ever get lost.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'وأنا هقول كلام حلو زي العسل',
            textEn: 'And I will speak sweet words like honey.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'وأنا مش هبعد عن ماما من غير ما أقول',
            textEn: 'And I will never wander away from Mom without telling her.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'وأنا مش هخوف النحلة ولا أضربها',
            textEn: 'And I won’t scare or swat at bees anymore.',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'هو ده كلام الشاطرين يا حبايبي',
            textEn: 'Now that’s the way smart heroes talk, my darlings!',
          },
        ],
      },
      {
        pageNumber: 11,
        kind: 'story',
        image: '/assets/braaem/asoula_07.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'النحلة بتعلمنا نشتغل وننفع الناس وكلامنا يبقى حلو',
            textEn: 'The bee teaches us to work hard, benefit others, and keep our words sweet.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo asked,',
            textAr: 'زي العسل يا جدو؟',
            textEn: 'Sweet as honey, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'زي العسل يا لولو نكبر بالعلم ونحلو بالأخلاق',
            textEn: 'Sweet as honey, Lolo! We grow with knowledge and shine with good character.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'وتوتة توتة',
            textEn: 'And happily ever after...',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'خلصت الحدوتة',
            textEn: 'That’s the end of our tale!',
          },
          // Requested playful cliffhanger teasing Story #3 (Brave Hudhud)
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo pointed and said,',
            textAr: 'الحقوا يا جدو الطير اللي تاجه برتقالي فوق الشجرة ده!',
            textEn: 'Look, Grandpa! Look at that bird with the bright orange crown perched on the branch!',
            isTeaser: true,
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira exclaimed,',
            textAr: 'ده هدهد يا جدو! احكيلنا حكايته دلوقتي!',
            textEn: 'That’s a hoopoe, Grandpa! Tell us his story right now!',
            isTeaser: true,
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد ابتسم وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid smiled and said,',
            textAr: 'ده الهدهد الشجاع بتاع سيدنا سليمان، لا دي بقى هبقى أحكيهالكم المرة الجاية!',
            textEn: 'That is Prophet Solomon’s brave hoopoe — oh no, that’s an adventure I’ll tell you next time!',
            isTeaser: true,
          },
        ],
      },
      {
        pageNumber: 12,
        kind: 'activity',
        image: '/assets/braaem/asoula_07.jpg',
        lines: [],
        activityHeadingAr: 'هنعمل إيه دلوقتي يا حلوين؟',
        activityHeadingEn: 'What Shall We Do Now, Little Heroes?',
        activityPromptsAr: [
          'لو كنت مكان عسولة وتهت في المطرة كنت هتعمل إيه؟',
          'إيه الشغلانة الحلوة اللي تحب تعملها مع صحابك؟',
          'إزاي كلامك يبقى حلو زي العسل؟',
        ],
        activityPromptsEn: [
          'If you were Asoula and got lost in the rain, what would you do?',
          'What fun teamwork activity would you love to do with your friends?',
          'How can you make your words as sweet as honey today?',
        ],
        drawingMissionAr: 'ارسم عسولة على وردة واكتب جنبها: أنا نافع وكلامي حلو',
        drawingMissionEn: 'Draw Asoula on a flower and write beside her: "I am helpful and my words are sweet."',
        closingNoteAr: 'استنونا في الحدوتة الجاية من براعم الزاهد',
        closingNoteEn: 'Stay tuned for the next story from Al-Zahid Buds!',
      },
    ],
  },

  // =========================================================================
  // 3. حدوتة الهدهد الشجاع (THIRD IN SERIES)
  // =========================================================================
  {
    id: 'brave-hudhud',
    order: 3,
    seriesAr: 'من مجموعة عالم الحيوان في القرآن',
    seriesEn: 'From the Animals in the Quran Series',
    mottoAr: 'نكبر بالعلم ونحلو بالأخلاق',
    mottoEn: 'Growing with Knowledge, Shining with Good Character',
    coverImage: '/assets/braaem/hudhud_01.jpg',
    durationMin: 6,
    title: {
      ar: 'حدوتة الهدهد الشجاع',
      en: 'The Tale of the Brave Hoopoe',
      fr: 'L’Histoire de la Huppe Courageuse',
      es: 'El Cuento de la Abubilla Valiente',
      de: 'Die Geschichte vom Mutigen Wiedehopf',
      nl: 'Het Verhaal van de Dappere Hop',
      tr: 'Cesur Hüdhüd’ün Hikayesi',
      id: 'Kisah Burung Hud-Hud yang Pemberani',
      it: 'La Storia dell’Upupa Coraggiosa',
    },
    subtitleAr: 'قصة الصدق والشجاعة والتأكد قبل الحكم مع سيدنا سليمان والملكة بلقيس وجدو حسام الزاهد',
    subtitleEn: 'A story of honesty, courage, and verifying news before judging with Prophet Solomon and Grandpa Hussam',
    moralAr: 'الصدق شجاعة والتأكد قبل الحكم حكمة، وربنا وحده هو اللي نعبده.',
    moralEn: 'Honesty is true courage, verifying news before judging is wisdom, and we worship Allah alone.',
    surah: 27,
    ayah: 22,
    surahNameAr: 'سورة النمل',
    surahNameEn: 'Surah An-Naml',
    verseAr:
      'فَمَكَثَ غَيْرَ بَعِيدٍ فَقَالَ أَحَطتُ بِمَا لَمْ تُحِطْ بِهِ وَجِئْتُكَ مِن سَبَإٍ بِنَبَإٍ يَقِينٍ',
    verseEn:
      'But the hoopoe stayed not long and said, "I have encompassed in knowledge that which you have not encompassed, and I have come to you from Sheba with certain news."',
    nextStoryId: 'jinn-throne-bilqis',
    nextTeaserLabelAr: 'الحدوتة الجاية: حدوتة الجن وعرش بلقيس',
    nextTeaserLabelEn: 'Next Tale: The Jinn & the Throne of Bilqis',
    keywords: [
      'الهدهد',
      'هدهد',
      'الهدهد الشجاع',
      'سليمان',
      'سيدنا سليمان',
      'بلقيس',
      'سبأ',
      'جدو حسام',
      'براعم الزاهد',
      'عالم الحيوان في القرآن',
      'hudhud',
      'hoopoe',
      'bilqis',
      'sheba',
    ],
    pages: [
      {
        pageNumber: 1,
        kind: 'story',
        image: '/assets/braaem/hudhud_01.jpg',
        lines: [
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'الحقوا الهدهد جه تاني وقعد فوق الشجرة',
            textEn: 'Look! The hoopoe came back and perched right on the tree!',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'الله تاجه برتقالي وجميل أوي',
            textEn: 'Wow, his orange crest crown is so beautiful!',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'هو بيبص علينا كأنه عايز يقول حاجة',
            textEn: 'He is looking at us as if he wants to tell us something!',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana asked,',
            textAr: 'يا جدو هو الهدهد بيتكلم بجد؟',
            textEn: 'Grandpa, can the hoopoe really talk?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'أيوه يا نانا وكان بيكلم سيدنا سليمان وبيقوله أخبار محدش يعرفها',
            textEn: 'Yes, Nana! He spoke with Prophet Solomon and brought him news nobody else knew.',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo asked,',
            textAr: 'أخبار إيه يا جدو؟',
            textEn: 'What kind of news, Grandpa?',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira cheered,',
            textAr: 'احكيلنا يا جدو احكيلنا',
            textEn: 'Tell us, Grandpa, tell us!',
          },
        ],
      },
      {
        pageNumber: 2,
        kind: 'story',
        image: '/assets/braaem/hudhud_02.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'سيدنا سليمان كان نبي وملك وربنا علمه كلام الطير والحيوان',
            textEn: 'Prophet Solomon was both a prophet and a king, and Allah taught him the language of birds and animals.',
          },
          {
            speaker: 'narrator',
            textAr: 'في يوم جمع الطيور كلها وبص في السما يدور على الهدهد ملقهوش',
            textEn: 'One day he gathered all the birds and scanned the sky looking for the hoopoe, but couldn’t find him.',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked,',
            textAr: 'يعني الهدهد غاب من غير ما يقول؟',
            textEn: 'So the hoopoe left without asking permission?',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo worried,',
            textAr: 'يا رب استر هو راح فين؟',
            textEn: 'Oh my, where could he have gone?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'سيدنا سليمان زعل وقال هعاقبه لو ما جاش بسبب واضح',
            textEn: 'Prophet Solomon was upset and said he would punish him unless he returned with a clear, true reason.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'أنا خايفة على الهدهد أوي',
            textEn: 'I am so worried about the hoopoe!',
          },
        ],
      },
      {
        pageNumber: 3,
        kind: 'story',
        image: '/assets/braaem/hudhud_03.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'الهدهد كان طاير بعيد بعيد فوق الصحرا لحد ما وصل بلد اسمها سبأ',
            textEn: 'The hoopoe had flown far, far across the desert until he reached a distant land called Sheba.',
          },
          {
            speaker: 'narrator',
            textAr: 'شاف قصر كبير وملكة اسمها بلقيس عندها عرش عظيم',
            textEn: 'There he saw a grand palace and a queen named Bilqis who had a magnificent throne.',
          },
          {
            speaker: 'narrator',
            textAr: 'وشاف الناس هناك بيسجدوا للشمس بدل ما يسجدوا لربنا',
            textEn: 'And he saw the people there bowing to the sun instead of worshiping Allah.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana gasped,',
            textAr: 'يا نهار أبيض إزاي يسجدوا للشمس؟',
            textEn: 'Oh goodness, how could they bow to the sun?!',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'الشمس مخلوقة زيهم وربنا هو اللي خلقها',
            textEn: 'The sun is a creation just like them — Allah is the One who created it!',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo asked,',
            textAr: 'والهدهد هيعمل إيه دلوقتي؟',
            textEn: 'And what is the hoopoe going to do now?',
          },
        ],
      },
      {
        pageNumber: 4,
        kind: 'story',
        image: '/assets/braaem/hudhud_04.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'الهدهد رجع وهو تعبان من السفر بس واقف شجاع قدام سيدنا سليمان',
            textEn: 'The hoopoe flew all the way back, tired from the journey, yet stood bravely before Prophet Solomon.',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد ابتسم وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid smiled and said,',
            textAr: 'لسه الحكاية ما خلصتش اسمعوا الهدهد قال إيه',
            textEn: 'The story isn’t over yet — listen to what the hoopoe said!',
          },
          {
            speaker: 'narrator',
            textAr: 'الهدهد قال أنا جبت لك خبر يقين من سبأ',
            textEn: 'The hoopoe said, "I have brought you certain, truthful news from Sheba."',
          },
          {
            speaker: 'narrator',
            textAr: 'قال أنا عرفت حاجة انت ما تعرفهاش وشفت ملكة وناس بيسجدوا للشمس',
            textEn: 'He said, "I discovered something you did not know — I saw a queen and people bowing to the sun."',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked in amazement,',
            textAr: 'إزاي هدهد صغير يقول لملك أنا عرفت حاجة انت ما تعرفهاش؟',
            textEn: 'How could a tiny hoopoe tell a great king, "I know something you don’t know"?',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'ده شجاع أوي ومش خايف يقول الحق',
            textEn: 'He is so brave and isn’t afraid to speak the truth!',
          },
        ],
      },
      {
        pageNumber: 5,
        kind: 'story',
        image: '/assets/braaem/hudhud_04.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'سيدنا سليمان ما صدقش على طول ولا كدب على طول',
            textEn: 'Prophet Solomon didn’t blindly believe it right away, nor did he call him a liar.',
          },
          {
            speaker: 'narrator',
            textAr: 'قال هنشوف انت صادق ولا لا وخد الجواب ده ووديه للملكة',
            textEn: 'He said, "We will see whether you told the truth — take this letter and deliver it to the Queen."',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy asked,',
            textAr: 'يعني هيتأكد الأول قبل ما يحكم؟',
            textEn: 'So he checks and verifies first before judging?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'أيوه يا إيمي وده درس كبير ما نحكمش قبل ما نتأكد',
            textEn: 'Yes, Emy — and that is a great lesson: never judge before verifying the facts.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana asked,',
            textAr: 'والهدهد هيطير كل ده تاني لوحده؟',
            textEn: 'Will the hoopoe fly all that way again by himself?',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'ده سفر طويل أوي عليه',
            textEn: 'That is such a long journey for him!',
          },
        ],
      },
      {
        pageNumber: 6,
        kind: 'story',
        image: '/assets/braaem/hudhud_05.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'الهدهد طار تاني وشايل الجواب وقلبه بيدق من الخوف والفرحة',
            textEn: 'The hoopoe took flight once more carrying the sealed letter, his little heart beating with both courage and excitement.',
          },
          {
            speaker: 'narrator',
            textAr: 'دخل القصر من الشباك ورمى الجواب قدام الملكة بلقيس ووقف يستخبى ويسمع',
            textEn: 'He flew into the palace window, dropped the letter right before Queen Bilqis, and stepped back to watch and listen.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'قلبي بيدق معاه',
            textEn: 'My heart is beating right along with him!',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo whispered,',
            textAr: 'يا رب الملكة ما تزعلش',
            textEn: 'I hope the Queen doesn’t get angry!',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked,',
            textAr: 'هي هتقرا الجواب وتقول إيه؟',
            textEn: 'What will she say when she reads the letter?',
          },
        ],
      },
      {
        pageNumber: 7,
        kind: 'story',
        image: '/assets/braaem/hudhud_06.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'الملكة بلقيس فتحت الجواب وقريت بسم الله الرحمن الرحيم',
            textEn: 'Queen Bilqis opened the letter and read: "In the name of Allah, the Most Gracious, the Most Merciful."',
          },
          {
            speaker: 'narrator',
            textAr: 'سيدنا سليمان بيقولها ما تتكبريش وتعالي مسلمة لربنا',
            textEn: 'Prophet Solomon invited her not to be arrogant, and to come peacefully submitting to Allah.',
          },
          {
            speaker: 'narrator',
            textAr: 'الملكة كانت حكيمة ما اتسرعتش وجمعت الناس الكبار تسألهم',
            textEn: 'The Queen was wise and calm — she didn’t rush, and gathered her counselors to seek their advice.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'هي حكيمة زي الهدهد شجاع',
            textEn: 'She is wise, just as the hoopoe is brave!',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana asked eagerly,',
            textAr: 'وبعدين حصل إيه يا جدو؟',
            textEn: 'And what happened after that, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'بعدين جت حكاية العرش والجن ودي حدوتة تانية لوحدها هحكيهالكم',
            textEn: 'After that came the amazing story of the Throne and the Jinn — and that’s a whole other story I’ll tell you all on its own!',
            isTeaser: true,
          },
        ],
      },
      {
        pageNumber: 8,
        kind: 'story',
        image: '/assets/braaem/hudhud_07.jpg',
        lines: [
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'لو أنا مكان الهدهد كنت هخاف أرجع لسيدنا سليمان',
            textEn: 'If I were the hoopoe, I would have been scared to return to Prophet Solomon.',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال،',
            prefixEn: 'Mimo said,',
            textAr: 'وأنا اتعلمت ما أتكلمش قبل ما أتأكد',
            textEn: 'And I learned not to pass along news before checking if it’s true.',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا قالت،',
            prefixEn: 'Nana said,',
            textAr: 'وأنا عايزة أقول الحق حتى لو أنا صغيرة',
            textEn: 'And I want to speak the truth even though I’m still young.',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت،',
            prefixEn: 'Mira said,',
            textAr: 'وأنا عرفت إن ربنا هو اللي نعبده مش الشمس',
            textEn: 'And I know that Allah alone deserves our worship, not the sun.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'وأنا بحب الهدهد عشان سافر وتعب عشان يوصل الخبر',
            textEn: 'And I love the hoopoe because he flew so far and worked so hard to deliver the message.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت،',
            prefixEn: 'Emy said,',
            textAr: 'وأنا لو غلطت واتأخرت هقول الحقيقة ومش هكدب',
            textEn: 'And if I ever make a mistake or come late, I will tell the truth and never lie.',
          },
        ],
      },
      {
        pageNumber: 9,
        kind: 'story',
        image: '/assets/braaem/hudhud_07.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'هو ده كلام الشاطرين الصدق شجاعة والتأكد حكمة',
            textEn: 'That is how wise heroes speak: honesty is courage, and verifying first is wisdom.',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'نكبر بالعلم ونحلو بالأخلاق',
            textEn: 'We grow with knowledge and shine with good character.',
          },
          {
            speaker: 'narrator',
            textAr: 'وتوتة توتة خلصت الحدوتة',
            textEn: 'And that is the happy ending of our tale!',
          },
          // Warm series cliffhanger leading to the next upcoming episode
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido asked eagerly,',
            textAr: 'بس يا جدو ما قلتلناش حكاية العرش والجن حصل فيها إيه!',
            textEn: 'Wait, Grandpa! You still haven’t told us what happened with the Queen’s Throne!',
            isTeaser: true,
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد ضحك وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid laughed warmly and said,',
            textAr: 'لا دي بقى هبقى أحكيهالكم المرة الجاية في الحدوتة الجديدة!',
            textEn: 'Oh no, that one I’m saving to tell you next time in our brand-new story!',
            isTeaser: true,
          },
        ],
      },
      {
        pageNumber: 10,
        kind: 'activity',
        image: '/assets/braaem/hudhud_07.jpg',
        lines: [],
        activityHeadingAr: 'هنعمل إيه دلوقتي يا حلوين؟',
        activityHeadingEn: 'What Shall We Do Now, Little Heroes?',
        activityPromptsAr: [
          'لو كنت مكان الهدهد وانت راجع خايف كنت هتقول إيه؟',
          'لو سمعت خبر كبير هتتأكد منه إزاي قبل ما تقوله؟',
          'إيه الحاجة الصح اللي نفسك تقولها بشجاعة؟',
        ],
        activityPromptsEn: [
          'If you were the hoopoe flying back nervously, what would you say?',
          'If you heard big news, how would you check if it’s true before sharing it?',
          'What truthful or kind thing would you like to say bravely today?',
        ],
        drawingMissionAr: 'ارسم الهدهد بتاجه البرتقالي واكتب جنبه: أنا صادق وشجاع',
        drawingMissionEn: 'Draw the hoopoe with his orange crown and write beside him: "I am honest and brave."',
        closingNoteAr: 'استنونا في الحدوتة الجاية: حدوتة الجن وعرش بلقيس',
        closingNoteEn: 'Stay tuned for our next tale: The Jinn & the Throne of Bilqis!',
      },
    ],
  },
  // =========================================================================
  // 4, 5, 6: Authentic Grandpa Hussam Volume 2 (Jinn & Bilqis, Whale & Yunus, Elephant Mahmoud)
  // =========================================================================
  ...BRAAEM_GRANDPA_STORIES_VOL2,
  // =========================================================================
  // 7, 8, 9: Authentic Grandpa Hussam Volume 3 (Crow Teacher, Yellow Cow, Salih Camel)
  // =========================================================================
  ...BRAAEM_GRANDPA_STORIES_VOL3,
  // =========================================================================
  // 10, 11, 12: Authentic Grandpa Hussam Volume 4 (Qitmir, Innocent Wolf, Spider & Cave)
  // =========================================================================
  ...BRAAEM_GRANDPA_STORIES_VOL4,
  // =========================================================================
  // 13. حدوتة عرش ملكة سبأ وسرّ العلم (النسخة الإضافية)
  // =========================================================================
  {
    id: 'queen-throne-bilqis',
    order: 13,
    seriesAr: 'نسخة إضافية · حكايات القرآن مع جدو حسام',
    seriesEn: 'Bonus Edition · Quranic Tales with Grandpa Hussam',
    mottoAr: 'نكبر بالعلم ونحلو بالأخلاق',
    mottoEn: 'Growing with Knowledge, Shining with Good Character',
    coverImage: '/assets/braaem/bilqis_01.jpg',
    durationMin: 6,
    title: {
      ar: 'حدوتة عرش ملكة سبأ وسرّ العلم (نسخة إضافية)',
      en: 'The Throne of Queen Bilqis & the Secret of Knowledge (Bonus)',
      fr: 'Le Trône de la Reine de Saba et le Secret du Savoir',
      es: 'El Trono de la Reina de Saba y el Secreto del Saber',
      de: 'Der Thron der Königin von Saba und das Geheimnis des Wissens',
      nl: 'De Troon van Koningin Bilqis en het Geheim van Kennis',
      tr: 'Sebe Melikesi Belkıs’ın Tahtı ve İlmin Sırrı',
      id: 'Singgasana Ratu Balqis dan Rahasia Ilmu',
      it: 'Il Trono della Regina di Saba e il Segreto della Sapienza',
    },
    subtitleAr: 'كيف سبق العلم الصادق قوة الجن في طرفة عين، وكيف شكر سيدنا سليمان ربه بتواضع جميل',
    subtitleEn: 'How true knowledge outperformed mighty power in the blink of an eye, and how Prophet Solomon thanked Allah with humility',
    moralAr: 'العلم الحقيقي أقوى من العضلات، والنعمة الكبيرة تزيدنا تواضع وشكر لربنا: «هذا من فضل ربي».',
    moralEn: 'True knowledge is stronger than brute force, and every blessing calls for humility and gratitude: "This is from the favor of my Lord."',
    surah: 27,
    ayah: 40,
    surahNameAr: 'سورة النمل',
    surahNameEn: 'Surah An-Naml',
    verseAr:
      'قَالَ الَّذِي عِندَهُ عِلْمٌ مِّنَ الْكِتَابِ أَنَا آتِيكَ بِهِ قَبْلَ أَن يَرْتَدَّ إِلَيْكَ طَرْفُكَ ۚ فَلَمَّا رَآهُ مُسْتَقِرًّا عِندَهُ قَالَ هَٰذَا مِن فَضْلِ رَبِّي',
    verseEn:
      'Said one who had knowledge from the Scripture, "I will bring it to you before your glance returns to you." And when Solomon saw it placed before him, he said, "This is from the favor of my Lord."',
    nextStoryId: 'whale-yunus',
    nextTeaserLabelAr: 'الحدوتة الجاية: الحوت الطيب وسيدنا يونس عليه السلام',
    nextTeaserLabelEn: 'Next Tale: The Gentle Whale & Prophet Yunus',
    keywords: [
      'بلقيس',
      'ملكة سبأ',
      'عرش بلقيس',
      'سيدنا سليمان',
      'العلم',
      'الشكر',
      'التواضع',
      'هذا من فضل ربي',
      'جدو حسام',
      'براعم الزاهد',
      'bilqis',
      'sheba',
      'solomon',
      'throne',
    ],
    pages: [
      {
        pageNumber: 1,
        kind: 'story',
        image: '/assets/braaem/bilqis_01.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'بعد الغدا في جنينة بيت جدو حسام الزاهد، قعد الأحفاد الستة حوالين جدو وهما متحمسين جدًا.',
            textEn: 'After lunch in Grandpa Hussam Al-Zahid’s warm garden, the six grandkids gathered around him bursting with excitement.',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'يا جدو إنت وعدتنا النهارده تحكيلنا إيه اللي حصل في حكاية عرش ملكة سبأ!',
            textEn: 'Grandpa! You promised to tell us today what happened with the Queen of Sheba’s throne!',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'إحنا افتكرنا الهدهد الشجاع، وبعد ما وصل الرسالة للملكة بلقيس حصل إيه بقى؟',
            textEn: 'We remember the brave hoopoe! After he delivered the letter to Queen Bilqis, what happened next?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد ابتسم وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid smiled warmly and said,',
            textAr: 'حاضر يا أبطالي! الملكة بلقيس كانت حكيمة وذكية، قررت تسافر بنفسها عشان تقابل نبي الله سليمان عليه السلام وتسمع الحق بعينيها.',
            textEn: 'Here we go, my heroes! Queen Bilqis was wise and thoughtful, so she decided to travel herself to meet Prophet Solomon and see the truth with her own eyes.',
          },
        ],
      },
      {
        pageNumber: 2,
        kind: 'story',
        image: '/assets/braaem/bilqis_01.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد كمل وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid continued,',
            textAr: 'قبل ما توصل الملكة بلقيس، سيدنا سليمان عليه السلام جمع مجلسه وسألهم: مين يقدر يجيب عرشها العظيم من سبأ لحد هنا قبل ما توصل؟',
            textEn: 'Before Queen Bilqis arrived, Prophet Solomon gathered his council and asked: "Who can bring her grand throne from Sheba before she arrives?"',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو سأل بحماس،',
            prefixEn: 'Mimo asked excitedly,',
            textAr: 'أكيد حد قوي جدًا وعضلاته كبيرة هو اللي قال أنا أقدر، صح يا جدو؟',
            textEn: 'Surely someone super strong with giant muscles said "I can do it!", right Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'فعلاً يا ميمو! قام عفريت قوي من الجن وقال: أنا أجيبهولك قبل ما تقوم من مجلسك ده.',
            textEn: 'That’s right, Mimo! A mighty being from the jinn stood up and said: "I can bring it to you before you even rise from your meeting."',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت باستغراب،',
            prefixEn: 'Emy asked in wonder,',
            textAr: 'ياااه ده سريع جدًا! طب في حد تاني كان أسرع منه يا جدو؟',
            textEn: 'Whoa, that’s so fast! Was there anyone even faster than that, Grandpa?',
          },
        ],
      },
      {
        pageNumber: 3,
        kind: 'story',
        image: '/assets/braaem/bilqis_02.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال بفخر،',
            prefixEn: 'Grandpa Hussam Al-Zahid said proudly,',
            textAr: 'أيوة يا إيمي! قام رجل صالح عنده «علم من الكتاب» وقال بهدوء وثقة: أنا آتيك به قبل أن يرتد إليك طرفك!',
            textEn: 'Yes, Emy! A righteous scholar who had "knowledge from the Scripture" stood up calmly and said: "I will bring it to you in the blink of an eye!"',
          },
          {
            speaker: 'nana',
            prefixAr: 'نانا فتحت عينيها وقالت،',
            prefixEn: 'Nana’s eyes widened as she said,',
            textAr: 'يعني قبل ما نرمش بعنينا مرة واحدة؟!',
            textEn: 'You mean before we even blink once?!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'بإذن الله سبحانه وتعالى وفي طرفة عين لقوا العرش العظيم واقف قدام سيدنا سليمان! شفتوا بقى إن العلم الصالح واللجوء لربنا أقوى بكتير من العضلات؟',
            textEn: 'By Allah’s permission, in a single blink of an eye, the magnificent throne appeared right before Prophet Solomon! Do you see how true knowledge and turning to Allah are far stronger than brute strength?',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا قالت بابتسامة،',
            prefixEn: 'Mira smiled and said,',
            textAr: 'علشان كده إنت دايمًا بتقول لنا يا جدو: نكبر بالعلم ونحلو بالأخلاق!',
            textEn: 'That’s why you always tell us, Grandpa: we grow with knowledge and shine with good character!',
          },
        ],
      },
      {
        pageNumber: 4,
        kind: 'story',
        image: '/assets/braaem/bilqis_02.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'وأجمل حاجة عملها سيدنا سليمان أول ما شاف المعجزة دي إنه ما اتغرش ولا قال أنا قوي... لأ، قال فورًا بخشوع: «هَٰذَا مِن فَضْلِ رَبِّي لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ».',
            textEn: 'And the most beautiful thing Prophet Solomon did when he saw this miracle was that he didn’t boast at all. Right away, he humbly said: "This is from the favor of my Lord, to test whether I will be grateful."',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'يعني لما أجيب الدرجة النهائية في المدرسة أو أنجح في مسابقة أقول: هذا من فضل ربي الحمد لله!',
            textEn: 'So whenever I get full marks at school or win a competition, I should say: "This is from the favor of my Lord, Alhamdulillah!"',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'برافو عليك يا ديدو! الشكر والتواضع بيباركوا في النعمة ويزودوها.',
            textEn: 'Bravo, Dido! Gratitude and humility bless every gift and make it grow.',
          },
        ],
      },
      {
        pageNumber: 5,
        kind: 'story',
        image: '/assets/braaem/bilqis_03.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد كمل القصة وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid continued the story,',
            textAr: 'ولما وصلت الملكة بلقيس وشافت عرشها وشافت قصر الصرح الجميل المصنوع من الزجاج الصافي فوق الميه، أدركت على طول عظمة ربنا سبحانه وتعالى.',
            textEn: 'When Queen Bilqis arrived and saw her throne and the crystal-clear glass palace gleaming over water, she immediately recognized the greatness of Allah.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'وسابت عبادة الشمس وآمنت بربنا الواحد الأحد صح يا جدو؟',
            textEn: 'And she left worshipping the sun and believed in the One True God, right Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال بسعادة،',
            prefixEn: 'Grandpa Hussam Al-Zahid said happily,',
            textAr: 'أيوة يا لولو! قالت بصدق وشجاعة: «رَبِّ إِنِّي ظَلَمْتُ نَفْسِي وَأَسْلَمْتُ مَعَ سُلَيْمَانَ لِلَّهِ رَبِّ الْعَالَمِينَ». لأن العاقل لما يعرف الحق يرجع ليه فورًا من غير عناد.',
            textEn: 'Yes, Lolo! She bravely declared: "My Lord, I submit with Solomon to Allah, Lord of the worlds." Because a wise person follows the truth right away without stubbornness.',
          },
          {
            speaker: 'narrator',
            textAr: 'وتوتة توتة خلصت الحدوتة، وضحك الأحفاد كلهم وهم يرددون: «هذا من فضل ربي»!',
            textEn: 'And so ended our lovely tale, as all the grandkids smiled and repeated together: "This is from the favor of my Lord!"',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو سأل بسرعة،',
            prefixEn: 'Mimo asked quickly,',
            textAr: 'جدو جدو! والحدوتة الجاية هتكون في البر ولا في البحر؟',
            textEn: 'Grandpa, Grandpa! Will our next story be on land or out at sea?',
            isTeaser: true,
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد غمزلهم وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid winked and said,',
            textAr: 'في البحر يا ميمو! مع حوت ضخم وطيب جدًا ونبي كريم دعا ربنا بدعاء جميل أوي!',
            textEn: 'Out at sea, Mimo! With a giant, gentle whale and a noble prophet who made the most beautiful dua!',
            isTeaser: true,
          },
        ],
      },
      {
        pageNumber: 6,
        kind: 'activity',
        image: '/assets/braaem/bilqis_03.jpg',
        lines: [],
        activityHeadingAr: 'هنعمل إيه دلوقتي يا أبطال؟',
        activityHeadingEn: 'What Shall We Do Now, Little Heroes?',
        activityPromptsAr: [
          'اذكر ٣ نعم جميلة عندك النهارده وقول عليها: «هذا من فضل ربي الحمد لله».',
          'ليه العلم النافع أقوى من القوة الجسدية لوحدها؟',
          'لو غلطت في حاجة واكتشفت الصح، إزاي ترجع للحق بشجاعة زي الملكة بلقيس؟',
        ],
        activityPromptsEn: [
          'Name 3 wonderful blessings you have today and say: "This is from the favor of my Lord, Alhamdulillah."',
          'Why is helpful knowledge stronger than physical strength alone?',
          'If you realize you made a mistake, how can you return to the truth bravely like Queen Bilqis?',
        ],
        drawingMissionAr: 'ارسم كتابًا مفتوحًا يخرج منه نور ذهبي واكتب تحته: هذا من فضل ربي',
        drawingMissionEn: 'Draw an open book glowing with golden light and write underneath: "This is from the favor of my Lord."',
        closingNoteAr: 'استنونا في الحدوتة الجاية: الحوت الطيب وسيدنا يونس عليه السلام',
        closingNoteEn: 'Coming up next: The Gentle Whale & Prophet Yunus!',
      },
    ],
  },
  // =========================================================================
  // 14. حدوتة الحوت الطيب وسيدنا يونس (النسخة الإضافية)
  // =========================================================================
  {
    id: 'whale-yunus',
    order: 14,
    seriesAr: 'نسخة إضافية · عالم الحيوان في القرآن',
    seriesEn: 'Bonus Edition · Animals in the Quran Series',
    mottoAr: 'نكبر بالعلم ونحلو بالأخلاق',
    mottoEn: 'Growing with Knowledge, Shining with Good Character',
    coverImage: '/assets/braaem/yunus_01.jpg',
    durationMin: 6,
    title: {
      ar: 'حدوتة الحوت الطيب وسيدنا يونس (نسخة إضافية)',
      en: 'The Gentle Whale & Prophet Yunus (Bonus)',
      fr: 'La Baleine Bienveillante et le Prophète Younous',
      es: 'La Ballena Bondadosa y el Profeta Yunus',
      de: 'Der Sanfte Wal und Prophet Yunus',
      nl: 'De Zachte Walvis en Profeet Yunus',
      tr: 'Merhametli Balina ve Hz. Yunus',
      id: 'Paus yang Lembut dan Nabi Yunus',
      it: 'La Balena Gentile e il Profeta Yunus',
    },
    subtitleAr: 'حكاية الصبر، والاعتراف بالخطأ، وسرّ الدعاء الذي يُفرّج الكرب مع جدو حسام والأحفاد',
    subtitleEn: 'A comforting tale of patience, owning up to mistakes, and the prayer that brings light in the darkest moments',
    moralAr: 'مهما كان الموقف صعب أو مظلم، ربنا سامعنا وقريب مننا، ودعاء سيدنا يونس مفتاح الفرج والأمل.',
    moralEn: 'No matter how difficult or dark a moment feels, Allah hears us and is always near; sincere dua brings relief and hope.',
    surah: 21,
    ayah: 87,
    surahNameAr: 'سورة الأنبياء',
    surahNameEn: 'Surah Al-Anbiya',
    verseAr:
      'فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ۝ فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ',
    verseEn:
      'He called out within the darknesses, "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers." So We responded to him and saved him from the distress.',
    nextStoryId: 'tale-01-broken-lantern',
    nextTeaserLabelAr: 'الحدوتة الجاية: الفانوس المكسور في بيت الشجرة',
    nextTeaserLabelEn: 'Next Tale: The Broken Lantern in the Treehouse',
    keywords: [
      'يونس',
      'سيدنا يونس',
      'الحوت',
      'ذو النون',
      'الصبر',
      'الدعاء',
      'لا إله إلا أنت سبحانك',
      'القرع',
      'اليقطين',
      'جدو حسام',
      'براعم الزاهد',
      'عالم الحيوان في القرآن',
      'yunus',
      'jonah',
      'whale',
    ],
    pages: [
      {
        pageNumber: 1,
        kind: 'story',
        image: '/assets/braaem/yunus_01.jpg',
        lines: [
          {
            speaker: 'narrator',
            textAr: 'في ليلة هادية قمرها منوّر، قعد جدو حسام الزاهد مع أحفاده الستة ومعاه سفينة خشبية صغيرة.',
            textEn: 'On a calm moonlit evening, Grandpa Hussam Al-Zahid sat with his six grandkids holding a tiny wooden toy sailboat.',
          },
          {
            speaker: 'mimo',
            prefixAr: 'ميمو قال بلهفة،',
            prefixEn: 'Mimo said eagerly,',
            textAr: 'الله! سفينة يا جدو! دي بتاعة حدوتة الحوت الطيب وسيدنا يونس صح؟',
            textEn: 'Ooh, a sailboat Grandpa! Is this for the story of the gentle whale and Prophet Yunus?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'صح يا بطل! سيدنا يونس عليه السلام كان نبي كريم بعته ربنا لأهل مدينة كبيرة اسمها نينوى عشان يدعوهم للخير وعبادة الله وحده.',
            textEn: 'Spot on, champ! Prophet Yunus was a noble prophet sent by Allah to a big city called Nineveh to invite them to goodness and worshipping Allah alone.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي سألت،',
            prefixEn: 'Emy asked,',
            textAr: 'وسمعوا كلامه على طول يا جدو؟',
            textEn: 'Did they listen to him right away, Grandpa?',
          },
        ],
      },
      {
        pageNumber: 2,
        kind: 'story',
        image: '/assets/braaem/yunus_01.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال بهدوء،',
            prefixEn: 'Grandpa Hussam Al-Zahid said gently,',
            textAr: 'في الأول ما سمعوش كلامه، فسيدنا يونس زعل منهم ومشي من المدينة بسرعة قبل ما ربنا يأذن له يمشي، وركب سفينة مسافرة في البحر.',
            textEn: 'At first they didn’t listen, so Prophet Yunus felt very sad and left the city hastily before receiving Allah’s permission, boarding a ship sailing across the sea.',
          },
          {
            speaker: 'lolo',
            prefixAr: 'لولو قالت،',
            prefixEn: 'Lolo said,',
            textAr: 'يعني كان محتاج يصبر شوية كمان صح يا جدو؟',
            textEn: 'So he needed to stay patient a little longer, right Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'بالظبط يا لولو! الصبر صفة عظيمة. وفي وسط البحر، الموج علي والسفينة كانت تقيلة، فعملوا قرعة عشان يخففوا الحمل، وطلعت القرعة على سيدنا يونس فنزل البحر.',
            textEn: 'Exactly, Lolo! Patience is a great gift. Out at sea, the waves grew tall and the ship was too heavy, so they drew lots to lighten the load—and the lot fell on Prophet Yunus, so he jumped into the sea.',
          },
        ],
      },
      {
        pageNumber: 3,
        kind: 'story',
        image: '/assets/braaem/yunus_02.jpg',
        lines: [
          {
            speaker: 'nana',
            prefixAr: 'نانا مسكت إيد جدو وقالت،',
            prefixEn: 'Nana held Grandpa’s hand and asked,',
            textAr: 'يا خبر! طب هو ما غرقش يا جدو؟',
            textEn: 'Oh my! He didn’t drown, did he Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد طمّنها وقال،',
            prefixEn: 'Grandpa Hussam Al-Zahid reassured her warmly,',
            textAr: 'لا يا حبيبتي! ربنا الرحيم بعت حوت ضخم وطيب جدًا، وأمر الحوت إنه يحفظ سيدنا يونس جواه من غير ما يؤذيه خالص ولا يخدش له ضفر!',
            textEn: 'No, sweetheart! The Most Merciful Allah sent a giant, gentle whale and commanded it to keep Prophet Yunus completely safe inside without hurting him at all!',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال بتعجب،',
            prefixEn: 'Dido said in amazement,',
            textAr: 'سبحان الله! حتى الحوت الضخم بيسمع كلام ربنا وبيكون رحيم!',
            textEn: 'SubhanAllah! Even a giant whale obeys Allah and acts with mercy!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'وجوه بطن الحوت، في ظلمة الليل وظلمة البحر، افتكر سيدنا يونس إنه تسرّع، فما يئسش ولا خاف، بل رفع قلبه لربنا وسبّحه بأجمل دعاء في الدنيا.',
            textEn: 'Inside the whale, in the darkness of the night and the deep sea, Prophet Yunus realized he had hurried. Instead of giving up, he turned his heart to Allah with the most beautiful prayer.',
          },
        ],
      },
      {
        pageNumber: 4,
        kind: 'story',
        image: '/assets/braaem/yunus_02.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال بصوت هادي وجميل،',
            prefixEn: 'Grandpa Hussam Al-Zahid recited softly,',
            textAr: 'قال سيدنا يونس: «لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ».',
            textEn: 'Prophet Yunus prayed: "There is no god except You; glory be to You! Truly, I have been among the wrongdoers."',
          },
          {
            speaker: 'mira',
            prefixAr: 'ميرا ردّدت وراه وقالت،',
            prefixEn: 'Mira repeated softly,',
            textAr: 'لا إله إلا أنت سبحانك إني كنت من الظالمين... الدعاء ده بيريّح القلب أوي يا جدو!',
            textEn: 'La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin... That prayer makes my heart feel so peaceful, Grandpa!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'ولأن سيدنا يونس كان دايمًا بيذكر ربنا في الرخاء، ربنا استجاب له فورًا، وأمر الحوت الطيب يطلع للشاطئ الهادئ وينزّله عليه بالسلامة.',
            textEn: 'And because Prophet Yunus always remembered Allah even in easy times, Allah answered him right away and guided the gentle whale to a peaceful shore to set him down safely.',
          },
        ],
      },
      {
        pageNumber: 5,
        kind: 'story',
        image: '/assets/braaem/yunus_03.jpg',
        lines: [
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد كمل بابتسامة دافية،',
            prefixEn: 'Grandpa Hussam Al-Zahid continued with a warm smile,',
            textAr: 'على الشاطئ كان سيدنا يونس تعبان، فربنا الرحيم أنبت له شجرة يقطين ورقها كبير وناعم، تضلله من الشمس وتريحه ويأكل من ثمرها اللذيذ لحد ما رجعت له صحته.',
            textEn: 'On the shore, Prophet Yunus was tired, so the Most Merciful Allah grew a lush gourd vine with broad soft leaves to shade him from the sun and nourish him until his strength returned.',
          },
          {
            speaker: 'emy',
            prefixAr: 'إيمي قالت بفرحة،',
            prefixEn: 'Emy asked joyfully,',
            textAr: 'وأهل المدينة بتاعته حصل لهم إيه يا جدو؟',
            textEn: 'And what happened to the people of his city, Grandpa?',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'أهل نينوى كلهم فكروا وتابوا وآمنوا بربنا وفرحوا أوي لما رجع لهم سيدنا يونس! وبقوا كلهم عايشين في أمان وخير وسعادة.',
            textEn: 'All the people of Nineveh reflected, repented, and believed in Allah—and they rejoiced when Prophet Yunus returned! They all lived together in peace, goodness, and joy.',
          },
          {
            speaker: 'dido',
            prefixAr: 'ديدو قال،',
            prefixEn: 'Dido said,',
            textAr: 'أنا اتعلمت ٣ حاجات النهارده يا جدو: الصبر، والاعتراف بالغلط بشجاعة، ودعاء سيدنا يونس وقت أي ضيق!',
            textEn: 'I learned three things today, Grandpa: patience, admitting mistakes bravely, and Prophet Yunus’s dua whenever anything feels hard!',
          },
          {
            speaker: 'grandpa',
            prefixAr: 'جدو حسام الزاهد قال،',
            prefixEn: 'Grandpa Hussam Al-Zahid said,',
            textAr: 'الله يفتح عليك يا ديدو! نكبر بالعلم ونحلو بالأخلاق... وتوتة توتة خلصت الحدوتة!',
            textEn: 'May Allah bless you, Dido! We grow with knowledge and shine with good character... and that is the happy ending of our tale!',
          },
        ],
      },
      {
        pageNumber: 6,
        kind: 'activity',
        image: '/assets/braaem/yunus_03.jpg',
        lines: [],
        activityHeadingAr: 'هنعمل إيه دلوقتي يا حلوين؟',
        activityHeadingEn: 'What Shall We Do Now, Little Heroes?',
        activityPromptsAr: [
          'احفظ دعاء سيدنا يونس مع ماما أو بابا وردده ٣ مرات: «لا إله إلا أنت سبحانك إني كنت من الظالمين».',
          'إمتى تحب تستعمل الصبر بدل التسرّع والزعل؟',
          'إيه أكتر جزء في قصة الحوت الطيب وشجرة اليقطين حسّسك برحمة ربنا؟',
        ],
        activityPromptsEn: [
          'Memorize Prophet Yunus’s dua with Mom or Dad and say it 3 times gently.',
          'When can you choose patience instead of rushing or getting upset?',
          'Which part of the gentle whale and the shading vine made you feel Allah’s mercy the most?',
        ],
        drawingMissionAr: 'ارسم حوتًا أزرق طيبًا يبتسم تحت النجوم وشجرة يقطين خضراء على الشاطئ',
        drawingMissionEn: 'Draw a smiling gentle blue whale beneath the stars and a lush green gourd plant by the shore.',
        closingNoteAr: 'أحسنت يا بطل! يمكنك الآن استكشاف باقي حكايات عالم الحكايات في براعم الزاهد.',
        closingNoteEn: 'Well done, hero! Now explore even more stories in the World of Tales!',
      },
    ],
  },
];

export const BRAAEM_STORY_UI_9: Record<
  AppLocale,
  {
    kicker: string;
    heading: string;
    subtitle: string;
    motto: string;
    openBook: string;
    backToShelf: string;
    prevPage: string;
    nextPage: string;
    pageLabel: string;
    pagesSuffix: string;
    minSuffix: string;
    modeSingle: string;
    modeBook3d: string;
    modeScroll: string;
    listenFull: string;
    listenPage: string;
    quranVerseHeading: string;
    moralHeading: string;
    drawingMissionLabel: string;
    markCompleted: string;
    completedLabel: string;
    certificateBtn: string;
    nextStoryBtn: string;
    resumeLabel: string;
    resumeBtn: string;
  }
> = {
  ar: {
    kicker: 'عالم الحكايات · براعم الزاهد',
    heading: 'عالم الحكايات — براعم الزاهد',
    subtitle:
      'حواديت مصوّرة دافئة مع جدو حسام الزاهد وأحفاده الستة (ديدو، لولو، إيمي، نانا، ميمو، ميرا) بتقليب الصفحات، والقراءة الصوتية التلقائية، والترجمة بـ ٩ لغات.',
    motto: 'نكبر بالعلم ونحلو بالأخلاق',
    openBook: 'افتح الحدوتة',
    backToShelf: 'العودة لعالم الحكايات',
    prevPage: 'السابق',
    nextPage: 'التالي',
    pageLabel: 'صفحة',
    pagesSuffix: 'صفحة مصوّرة',
    minSuffix: 'دقائق',
    modeSingle: 'صفحة واحدة',
    modeBook3d: 'تقليب كتاب',
    modeScroll: 'قراءة متتالية',
    listenFull: 'اسمع الحدوتة كاملة',
    listenPage: 'اسمع الصفحة',
    quranVerseHeading: 'الآية الكريمة في الحدوتة',
    moralHeading: 'رسالة جدو حسام',
    drawingMissionLabel: 'نشاط الرسم والكتابة',
    markCompleted: 'أتممت الحدوتة (+٣ نجوم)',
    completedLabel: 'أتممت الحدوتة بنجاح ✓',
    certificateBtn: 'صمّم شهادة بطل براعم الزاهد',
    nextStoryBtn: 'افتح الحدوتة الجاية',
    resumeLabel: 'كمّل من حيث توقفت',
    resumeBtn: 'استكمال',
  },
  en: {
    kicker: 'World of Tales · Al-Zahid Buds',
    heading: 'World of Tales — Al-Zahid Buds',
    subtitle:
      'Illustrated family storybooks with Grandpa Hussam Al-Zahid and his six grandkids (Dido, Lolo, Emy, Nana, Mimo, Mira) with 3 reading modes, auto-flip narration, and 9 languages.',
    motto: 'Growing with Knowledge, Shining with Good Character',
    openBook: 'Open Story',
    backToShelf: 'Back to World of Tales',
    prevPage: 'Previous',
    nextPage: 'Next',
    pageLabel: 'Page',
    pagesSuffix: 'illustrated pages',
    minSuffix: 'min',
    modeSingle: 'Single Page',
    modeBook3d: 'Book Flip',
    modeScroll: 'Continuous',
    listenFull: 'Listen to Full Story',
    listenPage: 'Read Page',
    quranVerseHeading: 'Quranic Verse in This Story',
    moralHeading: 'Grandpa Hussam’s Lesson',
    drawingMissionLabel: 'Draw & Write Activity',
    markCompleted: 'Complete Story (+3 Stars)',
    completedLabel: 'Story Completed ✓',
    certificateBtn: 'Design Buds Hero Certificate',
    nextStoryBtn: 'Read Next Story',
    resumeLabel: 'Continue where you left off',
    resumeBtn: 'Resume',
  },
  fr: {
    kicker: 'Monde des Contes · Bourgeons d’Al-Zahid',
    heading: 'Monde des Contes — Bourgeons d’Al-Zahid',
    subtitle:
      'Livres illustrés chaleureux avec Papy Hussam et ses six petits-enfants, lecture vocale synchronisée et traduction en 9 langues.',
    motto: 'Grandir par le savoir, s’embellir par les valeurs',
    openBook: 'Ouvrir l’histoire',
    backToShelf: 'Toutes les histoires',
    prevPage: 'Précédent',
    nextPage: 'Suivant',
    pageLabel: 'Page',
    pagesSuffix: 'pages illustrées',
    minSuffix: 'min',
    modeSingle: 'Une page',
    modeBook3d: 'Livre 3D',
    modeScroll: 'Continu',
    listenFull: 'Écouter toute l’histoire',
    listenPage: 'Lire la page',
    quranVerseHeading: 'Verset coranique de l’histoire',
    moralHeading: 'Leçon de Papy Hussam',
    drawingMissionLabel: 'Activité dessin et écriture',
    markCompleted: 'Terminer l’histoire (+3 ★)',
    completedLabel: 'Histoire terminée ✓',
    certificateBtn: 'Créer un certificat héros',
    nextStoryBtn: 'Histoire suivante',
    resumeLabel: 'Reprendre la lecture',
    resumeBtn: 'Continuer',
  },
  es: {
    kicker: 'Mundo de Cuentos · Brotes de Al-Zahid',
    heading: 'Mundo de Cuentos — Brotes de Al-Zahid',
    subtitle:
      'Libros ilustrados con el Abuelo Hussam y sus seis nietos, narración automática sincronizada y traducción en 9 idiomas.',
    motto: 'Crecemos con saber y brillamos con buenos valores',
    openBook: 'Abrir cuento',
    backToShelf: 'Todos los cuentos',
    prevPage: 'Anterior',
    nextPage: 'Siguiente',
    pageLabel: 'Página',
    pagesSuffix: 'páginas ilustradas',
    minSuffix: 'min',
    modeSingle: 'Una página',
    modeBook3d: 'Libro 3D',
    modeScroll: 'Continuo',
    listenFull: 'Escuchar cuento completo',
    listenPage: 'Leer página',
    quranVerseHeading: 'Aleya del Corán en el cuento',
    moralHeading: 'Mensaje del Abuelo Hussam',
    drawingMissionLabel: 'Actividad de dibujo y escritura',
    markCompleted: 'Completar cuento (+3 ★)',
    completedLabel: 'Cuento completado ✓',
    certificateBtn: 'Diseñar certificado héroe',
    nextStoryBtn: 'Siguiente cuento',
    resumeLabel: 'Seguir donde lo dejaste',
    resumeBtn: 'Continuar',
  },
  de: {
    kicker: 'Geschichtenwelt · Al-Zahid Knospen',
    heading: 'Geschichtenwelt — Al-Zahid Knospen',
    subtitle:
      'Liebevoll illustrierte Bilderbücher mit Opa Hussam und seinen sechs Enkeln, synchroner Vorlesefunktion und 9 Sprachen.',
    motto: 'Mit Wissen wachsen und durch Charakter glänzen',
    openBook: 'Geschichte öffnen',
    backToShelf: 'Alle Geschichten',
    prevPage: 'Zurück',
    nextPage: 'Weiter',
    pageLabel: 'Seite',
    pagesSuffix: 'illustrierte Seiten',
    minSuffix: 'Min',
    modeSingle: 'Einzelseite',
    modeBook3d: 'Buch-Blättern',
    modeScroll: 'Fortlaufend',
    listenFull: 'Ganze Geschichte hören',
    listenPage: 'Seite vorlesen',
    quranVerseHeading: 'Koranvers der Geschichte',
    moralHeading: 'Opa Hussams Botschaft',
    drawingMissionLabel: 'Mal- & Schreibaufgabe',
    markCompleted: 'Geschichte abschließen (+3 ★)',
    completedLabel: 'Abgeschlossen ✓',
    certificateBtn: 'Helden-Urkunde gestalten',
    nextStoryBtn: 'Nächste Geschichte',
    resumeLabel: 'Weiterlesen',
    resumeBtn: 'Fortsetzen',
  },
  nl: {
    kicker: 'Verhalenwereld · Al-Zahid Knoppen',
    heading: 'Verhalenwereld — Al-Zahid Knoppen',
    subtitle:
      'Geïllustreerde prentenboeken met Opa Hussam en zijn zes kleinkinderen, met automatisch voorlezen en 9 talen.',
    motto: 'Groeien met kennis, stralen met karakter',
    openBook: 'Verhaal openen',
    backToShelf: 'Alle verhalen',
    prevPage: 'Vorige',
    nextPage: 'Volgende',
    pageLabel: 'Pagina',
    pagesSuffix: 'geïllustreerde pagina’s',
    minSuffix: 'min',
    modeSingle: 'Enkele pagina',
    modeBook3d: 'Boek omslaan',
    modeScroll: 'Doorlopend',
    listenFull: 'Hele verhaal luisteren',
    listenPage: 'Pagina voorlezen',
    quranVerseHeading: 'Koranvers in dit verhaal',
    moralHeading: 'Les van Opa Hussam',
    drawingMissionLabel: 'Teken- en schrijfopdracht',
    markCompleted: 'Verhaal voltooien (+3 ★)',
    completedLabel: 'Voltooid ✓',
    certificateBtn: 'Maak heldencertificaat',
    nextStoryBtn: 'Volgend verhaal',
    resumeLabel: 'Ga verder waar je was',
    resumeBtn: 'Hervatten',
  },
  tr: {
    kicker: 'Masal Dünyası · Zâhid Tomurcukları',
    heading: 'Masal Dünyası — Zâhid Tomurcukları',
    subtitle:
      'Husam Zâhid Dede ve altı torunuyla resimli hikayeler, otomatik sayfa çevirmeli sesli okuma ve 9 dil desteği.',
    motto: 'İlimle büyür, güzel ahlakla parlarız',
    openBook: 'Hikayeyi Aç',
    backToShelf: 'Tüm Hikayeler',
    prevPage: 'Önceki',
    nextPage: 'Sonraki',
    pageLabel: 'Sayfa',
    pagesSuffix: 'resimli sayfa',
    minSuffix: 'dk',
    modeSingle: 'Tek Sayfa',
    modeBook3d: 'Kitap Çevirme',
    modeScroll: 'Kesintisiz',
    listenFull: 'Tüm Hikayeyi Dinle',
    listenPage: 'Sayfayı Oku',
    quranVerseHeading: 'Hikayedeki Kur’an Ayeti',
    moralHeading: 'Husam Dede’nin Mesajı',
    drawingMissionLabel: 'Çizim ve Yazı Etkinliği',
    markCompleted: 'Hikayeyi Tamamla (+3 ★)',
    completedLabel: 'Tamamlandı ✓',
    certificateBtn: 'Kahraman Sertifikası Tasarla',
    nextStoryBtn: 'Sonraki Hikaye',
    resumeLabel: 'Kaldığın yerden devam et',
    resumeBtn: 'Devam Et',
  },
  id: {
    kicker: 'Dunia Kisah · Tunas Al-Zahid',
    heading: 'Dunia Kisah — Tunas Al-Zahid',
    subtitle:
      'Buku cerita bergambar bersama Kakek Hussam dan enam cucunya, dilengkapi narasi suara otomatis dan 9 bahasa.',
    motto: 'Tumbuh dengan ilmu, indah dengan akhlak',
    openBook: 'Buka Cerita',
    backToShelf: 'Semua Cerita',
    prevPage: 'Sebelumnya',
    nextPage: 'Berikutnya',
    pageLabel: 'Halaman',
    pagesSuffix: 'halaman bergambar',
    minSuffix: 'mnt',
    modeSingle: 'Satu Halaman',
    modeBook3d: 'Balik Buku',
    modeScroll: 'Gulir Penuh',
    listenFull: 'Dengarkan Cerita Penuh',
    listenPage: 'Baca Halaman',
    quranVerseHeading: 'Ayat Al-Qur’an dalam Cerita',
    moralHeading: 'Pesan Kakek Hussam',
    drawingMissionLabel: 'Aktivitas Menggambar & Menulis',
    markCompleted: 'Selesaikan Cerita (+3 ★)',
    completedLabel: 'Selesai ✓',
    certificateBtn: 'Buat Sertifikat Pahlawan',
    nextStoryBtn: 'Cerita Berikutnya',
    resumeLabel: 'Lanjutkan bacaan terakhir',
    resumeBtn: 'Lanjutkan',
  },
  it: {
    kicker: 'Mondo delle Fiabe · Germogli di Al-Zahid',
    heading: 'Mondo delle Fiabe — Germogli di Al-Zahid',
    subtitle:
      'Libri illustrati con Nonno Hussam e i suoi sei nipoti, narrazione sincronizzata e traduzione in 9 lingue.',
    motto: 'Cresciamo con il sapere e brilliamo con i valori',
    openBook: 'Apri storia',
    backToShelf: 'Tutte le storie',
    prevPage: 'Precedente',
    nextPage: 'Successiva',
    pageLabel: 'Pagina',
    pagesSuffix: 'pagine illustrate',
    minSuffix: 'min',
    modeSingle: 'Pagina singola',
    modeBook3d: 'Sfoglia libro',
    modeScroll: 'Scorrimento',
    listenFull: 'Ascolta tutta la storia',
    listenPage: 'Leggi pagina',
    quranVerseHeading: 'Versetto del Corano nella storia',
    moralHeading: 'Il messaggio di Nonno Hussam',
    drawingMissionLabel: 'Attività di disegno e scrittura',
    markCompleted: 'Completa storia (+3 ★)',
    completedLabel: 'Completata ✓',
    certificateBtn: 'Crea certificato eroe',
    nextStoryBtn: 'Prossima storia',
    resumeLabel: 'Riprendi da dove hai lasciato',
    resumeBtn: 'Riprendi',
  },
};
