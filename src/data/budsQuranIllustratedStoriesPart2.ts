import type { KidsIllustratedQuranStory } from './budsQuranIllustratedStories';
import storyAsiyahImg from '../assets/images/story_asiyah_palace_1797450122604.jpg';
import storyBilqisImg from '../assets/images/story_bilqis_throne_1797450123279.jpg';
import storyZamzamImg from '../assets/images/story_zamzam_spring_1797450123026.jpg';
import storyHoneybeeImg from '../assets/images/story_honeybee_garden_1797450126500.jpg';
import storySpiderAntImg from '../assets/images/story_spider_ant_forest_1797450124080.jpg';
import storyYellowCowImg from '../assets/images/story_yellow_cow_meadow_1797450152087.jpg';
import storyTwoGardensImg from '../assets/images/story_two_gardens_valley_1797450151793.jpg';
import storySabaGardensImg from '../assets/images/story_generous_orchard_1797450298267.jpg';

/**
 * 8 Additional Illustrated Picture-Book Quran Stories (Orders 13–20),
 * expanding Al-Zahid Buds Illustrated Quran Library to 20 complete picture books.
 */
export const KIDS_ILLUSTRATED_QURAN_STORIES_PART2: KidsIllustratedQuranStory[] = [
  {
    id: 'kids-asiyah-palace',
    order: 13,
    ageGroup: '7-10',
    readMinutes: 4,
    imageUrl: storyAsiyahImg,
    title: {
      ar: 'السيدة آسيا وبيتٌ في الجنة',
      en: 'Lady Asiyah & Her Home in Paradise',
      es: 'La Señora Asiyah y su Hogar en el Paraíso',
      fr: 'Dame Asiyah et sa Demeure au Paradis',
      nl: 'Vrouwe Asiyah en haar Huis in het Paradijs',
      de: 'Asiya und ihr Haus im Paradies',
      tr: 'Hz. Asiye ve Cennetteki Köşkü',
      id: 'Siti Asiyah & Rumahnya di Surga',
      it: 'Signora Asiyah e la sua Casa in Paradiso',
    },
    taglineAr: 'الملكة الرحيمة التي اختارت رضا الله وبيتاً في الجنة على كل قصور الذهب',
    taglineEn: 'The compassionate queen who chose Allah’s love and a home in Paradise over golden palaces',
    surah: 66,
    ayah: 11,
    surahNameAr: 'سورة التحريم',
    surahNameEn: 'Surah At-Tahrim',
    verseAr: 'رَبِّ ابْنِ لِي عِندَكَ بَيْتًا فِي الْجَنَّةِ وَنَجِّنِي مِن فِرْعَوْنَ وَعَمَلِهِ',
    verseEn: 'My Lord, build for me near You a house in Paradise and save me from Pharaoh and his deeds.',
    spreads: [
      {
        headingAr: 'الصفحة ١: قلبٌ رحيمٌ داخل قصرٍ عظيم',
        headingEn: 'Page 1: A Merciful Heart Inside a Grand Palace',
        textAr:
          'عاشت السيدة آسيا في قصرٍ فخمٍ يطلّ على نهر النيل، لكنها لم تغترّ بالذهب ولا الحرير. حين وصل الرضيع موسى عليه السلام في صندوقه الصغير، امتلأ قلبها بالرحمة وقالت بحنان: لا تؤذوه، سيكون قرّة عينٍ لنا!',
        textEn:
          'Lady Asiyah lived in a grand palace beside the Nile, yet golden halls never made her proud. When baby Musa arrived in his little basket, her compassionate heart immediately protected him with love.',
        calloutAr: 'الرحمة بالضعفاء والصغار تصنع عظماء التاريخ.',
        calloutEn: 'Mercy toward the young and vulnerable makes a truly noble heart.',
      },
      {
        headingAr: 'الصفحة ٢: الإيمان بالله أغلى من كل كنوز الدنيا',
        headingEn: 'Page 2: Faith in Allah Is Priceless',
        textAr:
          'رغم أن فرعون كان متكبّراً يظنّ نفسه أقوى الناس، فإن السيدة آسيا عرفت الحقّ وآمنت بالله رب العالمين، وثبتت على صدقها دون أن يغيّرها مالٌ ولا تهديد، لأنها تعرف أن قرب الله هو الغنى الحقيقي.',
        textEn:
          'Even though Pharaoh boasted of his power, Lady Asiyah recognized the truth and believed sincerely in Allah. Neither wealth nor threats could shake her calm honesty.',
        calloutAr: 'البيئة الصعبة لا تمنع الإنسان الصادق أن يختار الخير دائماً.',
        calloutEn: 'Even in tough surroundings, a truthful heart can always choose good.',
      },
      {
        headingAr: 'الصفحة ٣: أجمل دعاء — «ربِّ ابنِ لي عندك بيتاً في الجنة»',
        headingEn: 'Page 3: The Most Beautiful Prayer',
        textAr:
          'رفعت السيدة آسيا يديها بدعاءٍ علّمه الله لكل المؤمنين في القرآن الكريم: «ربِّ ابنِ لي عندك بيتاً في الجنة»، فكشف الله لها منزلها الجميل في الجنة فابتسمت مطمئنّةً، وجعلها الله قدوةً خالدةً للنساء والرجال.',
        textEn:
          'She raised her hands with a prayer preserved forever in the Quran: “My Lord, build for me near You a home in Paradise.” Allah showed her that peaceful garden home, making her a shining model for all believers.',
        calloutAr: 'اختارت «عندك» قبل «البيت»؛ فالقرب من الله هو أجمل ما في الجنة!',
        calloutEn: 'She asked to be “near You” even before the home—closeness to Allah is the greatest joy.',
      },
    ],
    moralAr: 'العظمة الحقيقية ليست في الفخامة والقصور، بل في قلبٍ رحيمٍ صادقٍ يحبّ الله ويثبت على الخير.',
    moralEn: 'True greatness lies not in luxury, but in a merciful, truthful heart devoted to Allah.',
    heroMissionAr: 'قل اليوم دعاء السيدة آسيا بقلبك، وكن رحيماً بلطفٍ مع أصغر طفلٍ في العائلة أو الجيران.',
    heroMissionEn: 'Make a heartfelt prayer today and show extra gentleness to the youngest child around you.',
    quiz: [
      {
        questionAr: 'بماذا دعت السيدة آسيا ربّها في سورة التحريم؟',
        questionEn: 'What did Lady Asiyah pray for in Surah At-Tahrim?',
        optionsAr: ['أن يبني لها الله بيتاً عنده في الجنة', 'أن يزيد ذهب القصر', 'أن تسافر بعيداً'],
        optionsEn: ['A home near Allah in Paradise', 'More gold in the palace', 'A distant voyage'],
        correctIndex: 0,
      },
      {
        questionAr: 'ماذا فعلت السيدة آسيا حين رأت الرضيع موسى في الصندوق؟',
        questionEn: 'What did Lady Asiyah do when she saw baby Musa in the basket?',
        optionsAr: ['رحمته وحمته وأحبّته', 'تركته في النهر', 'أبعدته عن القصر'],
        optionsEn: ['Protected and loved him with mercy', 'Left him in the river', 'Sent him away'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'women-02-asiyah',
    keywords: ['السيدة آسيا', 'آسيا', 'امرأة فرعون', 'بيت في الجنة', 'سورة التحريم', 'asiyah'],
  },
  {
    id: 'kids-bilqis-wisdom',
    order: 14,
    ageGroup: '7-10',
    readMinutes: 4,
    imageUrl: storyBilqisImg,
    title: {
      ar: 'الملكة بلقيس والهدهد الحكيم',
      en: 'Queen Bilqis & the Wise Hoopoe',
      es: 'La Reina Bilqis y la Abubilla Sabia',
      fr: 'La Reine Bilqis et la Huppe Sage',
      nl: 'Koningin Bilqis en de Wijze Hop',
      de: 'Königin Bilqis und der weise Wiedehopf',
      tr: 'Belkıs Melike ve Bilge Hüdhüd',
      id: 'Ratu Bilqis & Burung Hud-Hud Bijaksana',
      it: 'La Regina Bilqis e l’Upupa Saggia',
    },
    taglineAr: 'كيف قادت الشورى والهدوء والتفكير السليم مملكةً كاملةً إلى السلام والإيمان',
    taglineEn: 'How calm consultation, curiosity, and wisdom guided an entire kingdom to peace and faith',
    surah: 27,
    ayah: 44,
    surahNameAr: 'سورة النمل',
    surahNameEn: 'Surah An-Naml',
    verseAr: 'قَالَتْ رَبِّ إِنِّي ظَلَمْتُ نَفْسِي وَأَسْلَمْتُ مَعَ سُلَيْمَانَ لِلَّهِ رَبِّ الْعَالَمِينَ',
    verseEn: 'She said, “My Lord, indeed I have wronged myself, and I submit with Sulayman to Allah, Lord of the worlds.”',
    spreads: [
      {
        headingAr: 'الصفحة ١: رسالةٌ مبدوءة بـ «بسم الله الرحمن الرحيم»',
        headingEn: 'Page 1: A Noble Letter Beginning With Bismillah',
        textAr:
          'حمل الهدهد الأمين رسالةً كريمةً من نبي الله سليمان عليه السلام إلى الملكة بلقيس في بلاد سبأ. حين قرأت الرسالة لم تغضب ولم تتسرّع، بل جمعت مستشاريها واستشارتهم بأدبٍ وذكاء.',
        textEn:
          'The trustworthy hoopoe delivered a noble letter from Prophet Sulayman to Queen Bilqis of Sheba. Instead of getting angry or rushing, she calmly gathered her advisors and asked for their thoughtful counsel.',
        calloutAr: 'الذكيّ يستشير أهله وأصدقاءه الحكماء قبل أن يقرّر.',
        calloutEn: 'A wise person listens carefully and seeks counsel before deciding.',
      },
      {
        headingAr: 'الصفحة ٢: اختيار السلام والاختبار الذكيّ',
        headingEn: 'Page 2: Choosing Peace & Testing the Truth',
        textAr:
          'فضّلت بلقيس السلام على الحرب، فأرسلت هديةً جميلة لتكتشف: هل سليمان ملكٌ يطلب المال، أم نبيٌّ صادقٌ يدعو للخير؟ فلما ردّ الهدية وأكّد أنه يريد هدايتهم فقط، عرفت أنه نبيٌّ حقّ!',
        textEn:
          'Preferring peace over conflict, Bilqis sent a fine gift to see whether Sulayman wanted wealth or simply cared about truth. When he kindly declined the gift and invited them to Allah, she knew he was a true prophet!',
        calloutAr: 'الحكمة أن نتثبّت من الحقائق بهدوء قبل أن نحكم.',
        calloutEn: 'Wisdom means verifying facts calmly before jumping to conclusions.',
      },
      {
        headingAr: 'الصفحة ٣: الصرح البلوري وإعلان الإيمان',
        headingEn: 'Page 3: The Crystal Courtyard & Embracing Truth',
        textAr:
          'سافرت الملكة بلقيس إلى قصر سليمان، فرأت الصرح البديع المبنيّ من الزجاج الصافي فوق الماء، ورأت آيات الله العظيمة؛ فلم يمنعها الكِبر أن تعترف بالحقّ وتقول بفخر: «وأسلمتُ مع سليمان لله رب العالمين»!',
        textEn:
          'Visiting Sulayman’s shining crystal courtyard, Bilqis saw clear signs of Allah’s greatness. Too honest to be stubborn, she gracefully declared her faith in Allah, Lord of all worlds!',
        calloutAr: 'الاعتراف بالحقّ حين نراه شجاعةٌ وقوّة لا ضعفاً أبداً.',
        calloutEn: 'Admitting the truth once we see it is a sign of courage and intelligence.',
      },
    ],
    moralAr: 'الهدوء والشورى وحبّ السلام والاعتراف بالحقّ صفات القادة الحكماء الذين يحبّهم الله والناس.',
    moralEn: 'Calmness, consultation, loving peace, and embracing truth are the marks of wise leaders.',
    heroMissionAr: 'عندما تواجه موقفاً محيّراً اليوم، استشر والديك بهدوء قبل أن تغضب أو تتسرّع.',
    heroMissionEn: 'Whenever you face a tricky choice today, pause calmly and ask your parents for advice.',
    quiz: [
      {
        questionAr: 'ماذا فعلت الملكة بلقيس فور أن وصلتها رسالة نبي الله سليمان؟',
        questionEn: 'What did Queen Bilqis do right after receiving Sulayman’s letter?',
        optionsAr: ['استشارت مستشاريها بهدوء وحكمة', 'أعلنت الحرب فوراً', 'مزّقت الرسالة'],
        optionsEn: ['Calmly consulted her advisors', 'Declared war immediately', 'Ignored the letter'],
        correctIndex: 0,
      },
      {
        questionAr: 'ما الطائر الذي حمل رسالة سليمان عليه السلام إلى بلقيس؟',
        questionEn: 'Which bird delivered Prophet Sulayman’s letter to Queen Bilqis?',
        optionsAr: ['الغراب', 'الهدهد', 'النسر'],
        optionsEn: ['The raven', 'The hoopoe', 'The eagle'],
        correctIndex: 1,
      },
    ],
    cinemaEpisodeId: 'women-04-bilqis',
    keywords: ['بلقيس', 'ملكة سبأ', 'الهدهد', 'الشورى', 'النمل', 'bilqis', 'sheba'],
  },
  {
    id: 'kids-hajar-zamzam',
    order: 15,
    ageGroup: '4-7',
    readMinutes: 3,
    imageUrl: storyZamzamImg,
    title: {
      ar: 'السيدة هاجر ونبع زمزم المبارك',
      en: 'Lady Hajar & the Blessed Spring of Zamzam',
      es: 'La Señora Hajar y el Manantial de Zamzam',
      fr: 'Dame Hajar et la Source Bénie de Zamzam',
      nl: 'Vrouwe Hajar en de Gezegende Bron Zamzam',
      de: 'Hajar und die gesegnete Quelle Zamzam',
      tr: 'Hz. Hacer ve Mübarek Zemzem Pınarı',
      id: 'Siti Hajar & Mata Air Zamzam yang Diberkahi',
      it: 'Signora Hajar e la Sorgente Benedetta di Zamzam',
    },
    taglineAr: 'قصة التوكل والسعي بين الصفا والمروة حين فجّر الله أعذب ماءٍ في الصحراء',
    taglineEn: 'Trusting Allah and never giving up between Safa and Marwa until Zamzam sprang forth',
    surah: 14,
    ayah: 37,
    surahNameAr: 'سورة إبراهيم',
    surahNameEn: 'Surah Ibrahim',
    verseAr: 'رَّبَّنَا إِنِّي أَسْكَنتُ مِن ذُرِّيَّتِي بِوَادٍ غَيْرِ ذِي زَرْعٍ عِندَ بَيْتِكَ الْمُحَرَّمِ',
    verseEn: 'Our Lord, I have settled some of my descendants in an uncultivated valley near Your sacred House.',
    spreads: [
      {
        headingAr: 'الصفحة ١: «إذن لا يُضيّعنا الله!»',
        headingEn: 'Page 1: “Then Allah Will Never Leave Us!”',
        textAr:
          'في وادي مكة الهادئ قبل أن تُبنى فيه البيوت، سألت السيدة هاجر نبيَّ الله إبراهيم عليه السلام: «آللهُ أمرك بهذا؟» فلما قال نعم، قالت بيقينٍ رائعٍ مطمئنّ: «إذن لا يضيّعنا الله أبداً!»',
        textEn:
          'In the quiet valley of Makkah before any homes stood there, Lady Hajar asked Prophet Ibrahim if Allah had commanded this. When he answered yes, she said with shining trust: “Then Allah will never neglect us!”',
        calloutAr: 'القلب الذي يثق بالله يبقى مطمئنّاً في كل مكان.',
        calloutEn: 'A heart that trusts Allah stays calm and brave anywhere.',
      },
      {
        headingAr: 'الصفحة ٢: السعيُ والاجتهاد بين الصفا والمروة',
        headingEn: 'Page 2: Seven Determined Trips Between Safa & Marwa',
        textAr:
          'عندما عطش طفلها الصغير إسماعيل عليه السلام، لم تجلس السيدة هاجر حزينةً، بل صعدت جبل الصفا ثم أسرعت إلى جبل المروة تبحث عن الماء سبع مرّاتٍ كاملةً بهمةٍ ومحبّةٍ لا تعرف اليأس.',
        textEn:
          'When baby Ismail grew thirsty, Lady Hajar did not sit in despair—she climbed Mount Safa and hurried to Mount Marwa seven full times, searching tirelessly with hope and love.',
        calloutAr: 'البطل لا يستسلم من أوّل محاولة؛ بل يسعى ويجتهد وهو يدعو الله.',
        calloutEn: 'A hero never gives up after one try—keep trying while praying to Allah.',
      },
      {
        headingAr: 'الصفحة ٣: هدية الله الخالدة — نبع زمزم!',
        headingEn: 'Page 3: Allah’s Eternal Gift — Zamzam!',
        textAr:
          'وعند قدمَي الطفل إسماعيل، أرسل الله المَلَك ففجّر نبع «زمزم» المبارك العذب في قلب الصحراء! وصار سعي السيدة هاجر شعيرةً عظيمةً يمشي فيها ملايين الحجاج والمعتمرين تقديراً لتوكلها واجتهادها.',
        textEn:
          'Right beside little Ismail’s feet, Allah made the pure spring of Zamzam bubble up in the desert! Today millions of pilgrims walk between Safa and Marwa honoring Lady Hajar’s trust and perseverance.',
        calloutAr: 'من يتوكّل على الله ويجتهد يفتح الله له ينابيع الخير والبركة.',
        calloutEn: 'Trusting Allah plus honest effort opens springs of endless blessing.',
      },
    ],
    moralAr: 'اليقين بالله مع السعي والاجتهاد يصنعان المعجزات، والله لا يضيّع من توكل عليه.',
    moralEn: 'Unshakeable trust in Allah combined with perseverance brings miracles.',
    heroMissionAr: 'اشرب كوب ماءٍ اليوم بيدك اليمنى، وقل «بسم الله» ثم «الحمد لله»، وادعُ الله بما تتمنّى من خير.',
    heroMissionEn: 'Drink a glass of water mindfully today, say Bismillah and Alhamdulillah, and make a kind prayer.',
    quiz: [
      {
        questionAr: 'كم مرّةً سعت السيدة هاجر بين الصفا والمروة بحثاً عن الماء؟',
        questionEn: 'How many times did Lady Hajar walk between Safa and Marwa?',
        optionsAr: ['٣ مرّات', '٧ مرّات', 'مرّة واحدة'],
        optionsEn: ['3 times', '7 times', 'Once'],
        correctIndex: 1,
      },
      {
        questionAr: 'ما اسم النبع المبارك الذي فجّره الله للسيدة هاجر وابنها إسماعيل؟',
        questionEn: 'What is the name of the blessed spring Allah gave Lady Hajar and Ismail?',
        optionsAr: ['نبع زمزم', 'نهر الفرات', 'بحيرة طبريا'],
        optionsEn: ['The spring of Zamzam', 'The Euphrates', 'Lake Tiberias'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'women-05-sarah-hajar',
    keywords: ['هاجر', 'زمزم', 'الصفا والمروة', 'إسماعيل', 'مكة', 'hajar', 'zamzam'],
  },
  {
    id: 'kids-inspired-honeybee',
    order: 16,
    ageGroup: '4-7',
    readMinutes: 3,
    imageUrl: storyHoneybeeImg,
    title: {
      ar: 'النحلة المُلهمة وسرّ الإتقان والعسل',
      en: 'The Inspired Honeybee & the Secret of Excellence',
      es: 'La Abeja Inspirada y el Secreto de la Excelencia',
      fr: 'L’Abeille Inspirée et le Secret de l’Excellence',
      nl: 'De Geïnspireerde Honingbij en het Geheim van Vakmanschap',
      de: 'Die inspirierte Honigbiene und das Geheimnis der Sorgfalt',
      tr: 'İlham Verilen Bal Arısı ve İtkan Sırrı',
      id: 'Lebah Madu yang Diilhami & Rahasia Kesungguhan',
      it: 'L’Ape Ispirata e il Segreto dell’Eccellenza',
    },
    taglineAr: 'كيف تبني النحلة بيوتاً سداسيةً مدهشة وتصنع عسلاً فيه شفاء للناس بالتعاون والنظام',
    taglineEn: 'How the honeybee builds hexagonal homes and crafts healing honey through teamwork and order',
    surah: 16,
    ayah: 68,
    surahNameAr: 'سورة النحل',
    surahNameEn: 'Surah An-Nahl',
    verseAr: 'وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ',
    verseEn: 'And your Lord inspired to the bee, “Take for yourself among the mountains, houses, and among the trees and in that which they construct.”',
    spreads: [
      {
        headingAr: 'الصفحة ١: مهندسةٌ صغيرةٌ علّمها الله النظام',
        headingEn: 'Page 1: A Tiny Architect Taught by Allah',
        textAr:
          'في سورةٍ كاملةٍ باسمها في القرآن — سورة النحل — يخبرنا الله كيف ألهم النحلةَ الصغيرة أن تبني خليّتها بأشكالٍ سداسيةٍ متقنة لا تُهدر ملّيمتراً واحداً من الشمع، بلا مسطرةٍ ولا مدرسة، لأن الله الخالق هو الذي علّمها!',
        textEn:
          'In an entire Surah named after her—Surah An-Nahl—Allah tells us how He inspired the tiny honeybee to build flawless hexagonal honeycombs without a ruler or blueprint, wasting zero space!',
        calloutAr: 'الله يحبّ إذا عمل أحدُنا عملاً أن يُتقنه مثل النحلة النشيطة.',
        calloutEn: 'Allah loves when we do our work carefully and with excellence, just like the honeybee.',
      },
      {
        headingAr: 'الصفحة ٢: رحلة الأزهار الطيّبة فقط!',
        headingEn: 'Page 2: Visiting Only Pure, Fragrant Flowers',
        textAr:
          'تطير النحلة كل صباحٍ بين البساتين، فلا تقف إلّا على الأزهار النظيفة الطيّبة، ولا تؤذي زهرةً ولا تكسر غصناً، بل تساعد الأزهار على النموّ وتجمع رحيقها بهدوءٍ ونشاط.',
        textEn:
          'Every morning the bee glides across sunny meadows, landing only on clean, fragrant blossoms. She never breaks a petal—instead she helps flowers bloom while gathering sweet nectar.',
        calloutAr: 'المؤمن مثل النحلة: يختار الكلام الطيب والأصدقاء الطيبين وينفع من حوله.',
        calloutEn: 'A believer is like the bee: choosing pure words, good friends, and leaving beauty behind.',
      },
      {
        headingAr: 'الصفحة ٣: شرابٌ مختلفٌ ألوانه فيه شفاءٌ للناس',
        headingEn: 'Page 3: Healing Honey Through Teamwork',
        textAr:
          'تعود كل نحلةٍ إلى خليّتها وتشارك أخواتها العمل في تعاونٍ مذهلٍ بلا كسلٍ ولا شجار؛ فتكون النتيجة عسلاً ذهبيّاً لذيذاً وصفه القرآن بأن فيه شفاءً للناس!',
        textEn:
          'Back at the hive, every bee cooperates peacefully without laziness or quarreling—creating golden honey that the Quran describes as healing for humanity!',
        calloutAr: 'حين نتعاون في البيت والفصل نصنع أشياء رائعةً تسعد الجميع.',
        calloutEn: 'When we work together harmoniously at home and school, we create wonderful things.',
      },
    ],
    moralAr: 'الإتقان والنظافة والتعاون والبعد عن الأذى تجعل الإنسان محبوباً نافعاً كالنحلة التي كرّمها القرآن.',
    moralEn: 'Excellence, cleanliness, teamwork, and kindness make us beloved and helpful like the honeybee.',
    heroMissionAr: 'أتقن اليوم ترتيب مكتبك أو كتابة واجبك بخطٍّ جميلٍ مرتّب مثل خلية النحل، وساعد في عملٍ منزلي بتعاون.',
    heroMissionEn: 'Do one homework task or tidy your desk today with honeycomb neatness, and cooperate happily at home.',
    quiz: [
      {
        questionAr: 'ما اسم السورة القرآنية التي تحدّثت عن إلهام الله للنحلة وصنع العسل؟',
        questionEn: 'Which Surah speaks about Allah inspiring the bee and the healing of honey?',
        optionsAr: ['سورة النحل', 'سورة الفجر', 'سورة قريش'],
        optionsEn: ['Surah An-Nahl', 'Surah Al-Fajr', 'Surah Quraysh'],
        correctIndex: 0,
      },
      {
        questionAr: 'بماذا شبّه النبي ﷺ المؤمن الصالح؟',
        questionEn: 'How is a good believer similar to the honeybee?',
        optionsAr: ['لا يختار إلا الطيّب ولا يخرج منه إلا الخير ولا يؤذي أحداً', 'يكسل طوال النهار', 'يتشاجر مع جيرانه'],
        optionsEn: ['Chooses only what is pure, brings benefit, and harms no one', 'Stays lazy all day', 'Quarrels with neighbors'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'animal-02-bee',
    keywords: ['النحلة', 'النحل', 'العسل', 'الإتقان', 'التعاون', 'honeybee', 'bee', 'nahl'],
  },
  {
    id: 'kids-spider-and-ant',
    order: 17,
    ageGroup: '7-10',
    readMinutes: 4,
    imageUrl: storySpiderAntImg,
    title: {
      ar: 'النملة المتعاونة ومثلُ بيت العنكبوت',
      en: 'The Caring Ant & the Lesson of the Spider’s Web',
      es: 'La Hormiga Solidaria y la Lección de la Telaraña',
      fr: 'La Fourmi Altruiste et la Leçon de la Toile d’Araignée',
      nl: 'De Zorgzame Mier en de Les van het Spinnenweb',
      de: 'Die fürsorgliche Ameise und das Spinnennetz',
      tr: 'Fedakâr Karınca ve Örümcek Ağı Dersi',
      id: 'Semut Peduli & Pelajaran Rumah Laba-Laba',
      it: 'La Formica Altruista e la Lezione della Ragnatela',
    },
    taglineAr: 'مقارنة ذكية من القرآن: بيتٌ قوامه المحبّة والتعاون، وبيتٌ ضعيفٌ بلا تراحم',
    taglineEn: 'A clever Quranic contrast: a united, caring community versus a fragile web without warmth',
    surah: 29,
    ayah: 41,
    surahNameAr: 'سورة العنكبوت',
    surahNameEn: 'Surah Al-Ankabut',
    verseAr: 'وَإِنَّ أَوْهَنَ الْبُيُوتِ لَبَيْتُ الْعَنكَبُوتِ ۖ لَوْ كَانُوا يَعْلَمُونَ',
    verseEn: 'And indeed, the weakest of homes is the home of the spider, if they only knew.',
    spreads: [
      {
        headingAr: 'الصفحة ١: حكاية بيتين في الغابة المشرقة',
        headingEn: 'Page 1: A Tale of Two Homes in the Sunny Forest',
        textAr:
          'في صباحٍ مشمسٍ، تأمّل طفلٌ ذكيٌّ مخلوقَين صغيرَين ذكرهما القرآن باسم سورتين: النملةُ التي تعيش في مدينةٍ منظّمةٍ يحبّ فيها الجميع بعضهم، والعنكبوتُ الذي ينسج خيوطاً لامعةً لكنّه يعيش وحيداً في بيتٍ هشٍّ يطيره نسيمٌ خفيف.',
        textEn:
          'On a bright morning, a curious child noticed two tiny creatures with whole Surahs named after them: the ant living in a loving, organized community, and the spider spinning a shiny yet fragile web alone.',
        calloutAr: 'القرآن يدعونا أن نتأمّل الطبيعة لنتعلّم منها أرقى الدروس!',
        calloutEn: 'The Quran invites us to observe nature and discover life’s smartest lessons.',
      },
      {
        headingAr: 'الصفحة ٢: لماذا «أوهن البيوت لبيت العنكبوت»؟',
        headingEn: 'Page 2: Why Is the Spider’s Home Called the Weakest?',
        textAr:
          'خيوط العنكبوت قد تبدو لامعةً في ضوء الشمس، لكنها لا تحمي من مطرٍ ولا برد، والأهمّ أنه بيتٌ بلا مودةٍ ولا تعاونٍ أسريّ! وهكذا كل من يعتمد على غير الله أو يعيش بالأنانية تكون حياته ضعيفةً بلا أمان.',
        textEn:
          'A spider’s web sparkles in sunlight, yet it offers no shelter from rain or wind—and has no family warmth or teamwork! Likewise, relying on anything other than Allah or living selfishly leaves a heart fragile.',
        calloutAr: 'القوة الحقيقية في التعلّق بالله وفي بيتٍ مليءٍ بالمودة والاحترام.',
        calloutEn: 'Real strength comes from trusting Allah and building a warm, respectful home.',
      },
      {
        headingAr: 'الصفحة ٣: سرّ النملة التي يحبّها الجميع',
        headingEn: 'Page 3: The Secret of the Ant Everyone Loves',
        textAr:
          'أما النملة فتحمل طعاماً أكبر من وزنها وتشاركه أخواتها، وتنادي لتحمي قومها قبل أن تفكّر في نفسها، وتعمل بجدٍّ في الصيف لتستعدّ للشتاء. فمن يشارك غيره ويحبّ لأخيه الخير يرزقه الله محبة الناس جميعاً!',
        textEn:
          'Meanwhile, the ant carries loads heavier than herself to share with her colony, warns everyone before thinking only of herself, and prepares diligently ahead of time. Caring and sharing make everyone love you!',
        calloutAr: 'الأسرة المتحابّة المتعاونة أقوى من أي قصرٍ بلا محبّة.',
        calloutEn: 'A loving, cooperative family is stronger than any palace without warmth.',
      },
    ],
    moralAr: 'الإيمان بالله والترابط الأسري والتعاون يصنعون بيتاً قوياً سعيداً، بينما الأنانية والاعتماد على غير الله ضعفٌ كبيت العنكبوت.',
    moralEn: 'Faith in Allah, family love, and teamwork build an unshakeable home, while selfishness is as fragile as a web.',
    heroMissionAr: 'اعمل اليوم عملاً لطيفاً يُدخل السعادة على أسرتك دون أن يطلبه أحد (رتّب الحذاء، قدّم كوب ماء، أو ساعد أخاك).',
    heroMissionEn: 'Do one surprise act of kindness for your family today without being asked!',
    quiz: [
      {
        questionAr: 'ما أضعف البيوت الذي ضرب الله به المثل في سورة العنكبوت؟',
        questionEn: 'Which home did Allah describe as the weakest in Surah Al-Ankabut?',
        optionsAr: ['بيت العنكبوت', 'عشّ الصقر', 'غار الجبل'],
        optionsEn: ['The home of the spider', 'An eagle’s nest', 'A mountain cave'],
        correctIndex: 0,
      },
      {
        questionAr: 'ما الصفة الجميلة التي تجعل مجتمع النمل قوياً ومحبوباً؟',
        questionEn: 'What wonderful quality makes the ant community strong and admirable?',
        optionsAr: ['التعاون والعمل الجادّ وحبّ الخير للجميع', 'الكسل والأنانية', 'ترك العمل للآخرين'],
        optionsEn: ['Teamwork, hard work, and caring for everyone', 'Laziness and selfishness', 'Ignoring others'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'animal-06-ant',
    keywords: ['العنكبوت', 'بيت العنكبوت', 'النملة', 'سورة العنكبوت', 'التعاون', 'spider', 'ant'],
  },
  {
    id: 'kids-golden-cow',
    order: 18,
    ageGroup: '7-10',
    readMinutes: 4,
    imageUrl: storyYellowCowImg,
    title: {
      ar: 'بقرة بني إسرائيل وبرّ الأمّ والأمانة',
      en: 'The Golden Cow of Bani Israel & Honoring Mother',
      es: 'La Vaca Dorada y el Respeto a la Madre',
      fr: 'La Vache Dorée et le Respect envers la Mère',
      nl: 'De Gouden Koe en het Eren van Moeder',
      de: 'Die goldene Kuh und die Liebe zur Mutter',
      tr: 'İsrailoğullarının Sarı İneği ve Anne Hakkı',
      id: 'Sapi Kuning Bani Israil & Bakti kepada Ibu',
      it: 'La Giovenca Dorata e l’Onore alla Madre',
    },
    taglineAr: 'كيف كافأ الله شاباً بارّاً بأمّه لم يبع بقرته إلّا برضاها، ودرس الاستجابة السريعة لله',
    taglineEn: 'How Allah richly rewarded a devoted son who honored his mother—and the joy of prompt obedience',
    surah: 2,
    ayah: 69,
    surahNameAr: 'سورة البقرة',
    surahNameEn: 'Surah Al-Baqarah',
    verseAr: 'إِنَّهَا بَقَرَةٌ صَفْرَاءُ فَاقِعٌ لَّوْنُهَا تَسُرُّ النَّاظِرِينَ',
    verseEn: 'Indeed, it is a bright yellow cow, pleasing to the observers.',
    spreads: [
      {
        headingAr: 'الصفحة ١: لماذا نُسرع في طاعة الخير بلا كثرة جدال؟',
        headingEn: 'Page 1: Why Prompt Obedience Makes Life Easy',
        textAr:
          'في زمن نبي الله موسى عليه السلام، أمر الله القوم أمراً بسيطاً جداً: أن يذبحوا أي بقرةٍ لكشف حقيقةٍ مهمّة. لكنهم بدلاً من المسارعة للطاعة، أكثروا الأسئلة والجدال عن عمرها ولونها وعملها، فصار الأمر أصعب عليهم!',
        textEn:
          'In Prophet Musa’s time, Allah gave a very simple instruction to reveal an important truth: sacrifice any cow. Instead of obeying gladly, they kept arguing and asking unnecessary questions, making it harder on themselves!',
        calloutAr: 'المسارعة إلى طاعة الله ووالدينا تجعل الحياة سهلةً ومباركة.',
        calloutEn: 'Obeying good guidance promptly keeps life light, easy, and joyful.',
      },
      {
        headingAr: 'الصفحة ٢: البقرة الذهبية عند الشابّ البارّ بأمّه',
        headingEn: 'Page 2: The Bright Golden Cow of a Dutiful Son',
        textAr:
          'لم توجد تلك البقرة الصفراء المشرقة التي تسرّ الناظرين إلّا عند شابٍّ صالحٍ كان شديد البرّ بأمّه؛ لا يتخذ قراراً قبل أن يستأذنها ويُطيب خاطرها. فلما عرضوا عليه مالاً كثيراً، قال بأدب: لن أبيعها إلّا بعد موافقة أمّي!',
        textEn:
          'That exact radiant golden cow belonged only to a gentle young man famous for honoring his mother. Even when offered generous coins, he politely refused to sell without his mother’s happy permission!',
        calloutAr: 'رضا الأمّ وبرّها مفتاح الرزق والبركة في الدنيا والآخرة.',
        calloutEn: 'A mother’s happy prayer opens doors of blessing beyond imagination.',
      },
      {
        headingAr: 'الصفحة ٣: بركةُ البرّ والأمانة',
        headingEn: 'Page 3: The Reward of Honesty & Kindness',
        textAr:
          'أذنت الأمُّ المباركة فاشتروا البقرة بملء جلدها ذهباً! وببرّ هذا الشابّ كشف الله الحقيقة وبورك له في حياته، وظلّت أطول سورةٍ في القرآن تحمل اسم «سورة البقرة» تذكيراً بالطاعة والبرّ والصدق.',
        textEn:
          'With his mother’s blessing, the cow was bought for a generous fortune! Allah revealed the truth, rewarded the dutiful son abundantly, and named the Quran’s longest Surah Al-Baqarah as a lasting reminder of sincerity and respect.',
        calloutAr: 'من برّ أمّه وأطاع الله بصدقٍ أغناه الله وبارك له في كل خطوة.',
        calloutEn: 'Whoever honors their mother and obeys Allah sincerely is blessed in every step.',
      },
    ],
    moralAr: 'الاستجابةُ السريعةُ للخير بلا عناد، وبرّ الوالدين واستئذانهما، يجلبان البركة الواسعة ورضا الله.',
    moralEn: 'Promptly doing good without stubborn excuses and honoring parents bring immense blessing.',
    heroMissionAr: 'إذا طلبت منك أمك شيئاً اليوم فاستجب فوراً بابتسامةٍ جميلة وكلمة «حاضر يا أمي» بلا تأجيل.',
    heroMissionEn: 'Next time your mother asks for help today, respond right away with a cheerful smile!',
    quiz: [
      {
        questionAr: 'ما صفة الشاب الذي كان يملك البقرة الصفراء؟',
        questionEn: 'What special quality did the young owner of the yellow cow have?',
        optionsAr: ['كان بارّاً بأمّه ويستأذنها بأدب', 'كان يتشاجر مع جيرانه', 'كان يهمل واجباته'],
        optionsEn: ['He deeply honored and consulted his mother', 'He argued with neighbors', 'He neglected his chores'],
        correctIndex: 0,
      },
      {
        questionAr: 'ماذا تعلّمنا من كثرة جدال القوم قبل الطاعة؟',
        questionEn: 'What do we learn from the people arguing too much before obeying?',
        optionsAr: ['أن نُسارع لطاعة الله والخير ببساطة دون تعقيد', 'أن نؤجّل كل واجب', 'أن نكثر الأعذار'],
        optionsEn: ['Obey Allah and do good promptly without excuses', 'Delay every task', 'Make endless excuses'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'animal-12-cow-bani-israel',
    keywords: ['بقرة بني إسرائيل', 'سورة البقرة', 'بر الأم', 'الطاعة', 'golden cow', 'baqarah'],
  },
  {
    id: 'kids-two-gardens',
    order: 19,
    ageGroup: '10-13',
    readMinutes: 4,
    imageUrl: storyTwoGardensImg,
    title: {
      ar: 'صاحب الجنتين و«ما شاء الله لا قوة إلا بالله»',
      en: 'The Owner of the Two Gardens & Humble Gratitude',
      es: 'El Dueño de los Dos Jardines y la Humildad',
      fr: 'Le Propriétaire des Deux Jardins et l’Humilité',
      nl: 'De Eigenaar van de Twee Tuinen en Nederigheid',
      de: 'Der Besitzer der beiden Gärten und Bescheidenheit',
      tr: 'İki Bahçe Sahibi ve Tevazu Dersi',
      id: 'Pemilik Dua Kebun & Kerendahan Hati',
      it: 'Il Proprietario dei Due Giardini e l’Umiltà',
    },
    taglineAr: 'حوار صديقين في سورة الكهف يعلّمنا كيف نحفظ النعم بالتواضع وشكر الله',
    taglineEn: 'A dialogue of two friends in Surah Al-Kahf teaching how humility and gratitude guard every blessing',
    surah: 18,
    ayah: 39,
    surahNameAr: 'سورة الكهف',
    surahNameEn: 'Surah Al-Kahf',
    verseAr: 'وَلَوْلَا إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ',
    verseEn: 'Why did you not say, when you entered your garden, “What Allah wills; there is no power except in Allah”?',
    spreads: [
      {
        headingAr: 'الصفحة ١: بستانان رائعان وصديقٌ حكيم',
        headingEn: 'Page 1: Two Lush Gardens & a Wise Friend',
        textAr:
          'أعطى الله رجلاً بستانَين بديعَين من العنب والنخيل والزرع الجميل وبينهما نهرٌ عذب. وكان له صديقٌ مؤمنٌ بسيطٌ قنوعٌ، لكن صاحب البستانين بدأ يتفاخر بماله وينسى أن الله هو الذي رزقه هذه النعمة.',
        textEn:
          'Allah gifted a man two breathtaking gardens of grapes, date palms, and a clear flowing stream. Yet while conversing with his modest, faithful friend, the wealthy man started boasting and forgot who gave him those blessings.',
        calloutAr: 'النعمة اختبارٌ جميل: هل تشكر الله وتتواضع، أم تتكبّر على أصدقائك؟',
        calloutEn: 'Every gift is a gentle test: will we stay grateful and humble, or boast over friends?',
      },
      {
        headingAr: 'الصفحة ٢: النصيحة الذهبية — «ما شاء الله لا قوة إلا بالله»',
        headingEn: 'Page 2: The Golden Phrase of Gratitude',
        textAr:
          'نصحه صديقه المؤمن برفقٍ ومحبة: يا صديقي، لولا حين دخلت بستانك قلت «ما شاء الله لا قوة إلا بالله»! فكلّ جمالٍ ونجاحٍ وموهبةٍ عندنا هي هديةٌ من الله وحده.',
        textEn:
          'His faithful friend advised him warmly: “When you entered your garden, why didn’t you say: Ma sha’ Allah, la quwwata illa billah!” Every talent, grade, or blessing comes solely from Allah.',
        calloutAr: 'قل دائماً عند رؤية ما يعجبك: «ما شاء الله لا قوة إلا بالله».',
        calloutEn: 'Always say “Ma sha’ Allah, la quwwata illa billah” when admiring any blessing.',
      },
      {
        headingAr: 'الصفحة ٣: درسُ التواضع الذي لا يُنسى',
        headingEn: 'Page 3: An Unforgettable Lesson in Humility',
        textAr:
          'ولمّا أصرّ الرجل على الغرور، ذهبت ثمار البستانين في ليلةٍ واحدةٍ ليدرك أن المال يزول أما الإيمان والخلق الحسن فيبقيان. فندم وتعلّمنا معه أن التواضع والشكر يحفظان النعم ويكسبان القلوب!',
        textEn:
          'When he refused to let go of pride, a sudden storm emptied both gardens overnight—reminding him that wealth fades while faith and good character endure. Humility and gratitude keep blessings blooming!',
        calloutAr: 'المتواضع الشاكر يحبّه الله ويحبّه كل أصدقائه.',
        calloutEn: 'A humble, grateful heart is loved by Allah and cherished by every friend.',
      },
    ],
    moralAr: 'كل نجاحٍ ونعمةٍ بفضل الله وحده؛ نحفظها بقول «ما شاء الله لا قوة إلا بالله» والتواضع مع جميع الناس.',
    moralEn: 'Every blessing comes from Allah; we guard it with humility and saying “Ma sha’ Allah, la quwwata illa billah.”',
    heroMissionAr: 'عندما تنجح في شيء أو ترى شيئاً جميلاً اليوم، قل «ما شاء الله لا قوة إلا بالله» واشكر الله بصدق.',
    heroMissionEn: 'Whenever you see something wonderful or succeed today, say “Ma sha’ Allah, la quwwata illa billah!”',
    quiz: [
      {
        questionAr: 'ما الجملة المباركة التي نصح الصديق الحكيم بقولها عند دخول البستان؟',
        questionEn: 'What blessed phrase did the wise friend advise saying upon entering the garden?',
        optionsAr: ['ما شاء الله لا قوة إلا بالله', 'هذا بمجهودي وحدي', 'لن ينتهي مالي أبداً'],
        optionsEn: ['Ma sha’ Allah, la quwwata illa billah', 'I did this all alone', 'My wealth will never end'],
        correctIndex: 0,
      },
      {
        questionAr: 'في أي سورة وردت قصة صاحب الجنتين؟',
        questionEn: 'In which Surah is the story of the Owner of the Two Gardens found?',
        optionsAr: ['سورة الكهف', 'سورة الفيل', 'سورة التين'],
        optionsEn: ['Surah Al-Kahf', 'Surah Al-Fil', 'Surah At-Tin'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'human-06-two-gardens',
    keywords: ['صاحب الجنتين', 'الجنتين', 'ما شاء الله لا قوة إلا بالله', 'التواضع', 'الكهف', 'two gardens'],
  },
  {
    id: 'kids-saba-gardens',
    order: 20,
    ageGroup: '10-13',
    readMinutes: 4,
    imageUrl: storySabaGardensImg,
    title: {
      ar: 'جنتا سبأ وشكرُ النّعم والرزق الطيّب',
      en: 'The Gardens of Sheba & the Power of Gratitude',
      es: 'Los Jardines de Saba y el Poder de la Gratitud',
      fr: 'Les Jardins de Saba et la Force de la Gratitude',
      nl: 'De Tuinen van Sheba en de Kracht van Dankbaarheid',
      de: 'Die Gärten von Saba und die Kraft der Dankbarkeit',
      tr: 'Sebe Bahçeleri ve Şükrün Bereketi',
      id: 'Kebun Negeri Saba & Kekuatan Syukur',
      it: 'I Giardini di Saba e il Potere della Gratitudine',
    },
    taglineAr: 'كيف تحوّل بلدةً خضراء آمنة إلى قصةٍ خالدةٍ تذكّرنا بأن الشكر يُديم الخير والأمان',
    taglineEn: 'How a safe, lush homeland teaches us that true gratitude keeps peace and abundance alive',
    surah: 34,
    ayah: 15,
    surahNameAr: 'سورة سبأ',
    surahNameEn: 'Surah Saba',
    verseAr: 'كُلُوا مِن رِّزْقِ رَبِّكُمْ وَاشْكُرُوا لَهُ ۚ بَلْدَةٌ طَيِّبَةٌ وَرَبٌّ غَفُورٌ',
    verseEn: 'Eat from the provision of your Lord and be grateful to Him. A good land and a forgiving Lord!',
    spreads: [
      {
        headingAr: 'الصفحة ١: البلدة الطيّبة ذات البستانين',
        headingEn: 'Page 1: The Blessed Land of Two Orchards',
        textAr:
          'في أرض سبأ باليمن القديم، أنعم الله على أهلها بسدٍّ عظيمٍ للماء وبستانَين أخضرَين عن اليمين وعن الشمال؛ تمشي فيهما السلة على الرأس فتسقط فيها الفواكه الطازجة وحدها من كثرة الخير والأمان!',
        textEn:
          'In ancient Sheba, Allah blessed the people with a mighty dam and lush orchards to the right and left—so abundant and peaceful that a traveler’s basket filled effortlessly with ripe fruit!',
        calloutAr: 'الأمن والماء العذب والطعام الطيب نعمٌ عظيمة تستحقّ الشكر كل يوم.',
        calloutEn: 'Safety, clean water, and fresh food are priceless gifts to thank Allah for daily.',
      },
      {
        headingAr: 'الصفحة ٢: لماذا نملّ أحياناً من النعمة دون أن نشعر؟',
        headingEn: 'Page 2: Never Take Everyday Blessings for Granted',
        textAr:
          'كان السفر بين قراهم سهلاً وآمناً ليلاً ونهاراً، لكن بعضهم نسي شكر الله وتذمّر من كثرة النعم! ففقدوا السدّ والخصب ليتعلّم الناس في كل عصرٍ أن عدم الشكر والتبذير يُذهبان البركة.',
        textEn:
          'Travel between their towns was safe day and night, yet some people grew ungrateful and complained instead of thanking Allah—losing the great dam and lush gardens as a timeless lesson against ingratitude.',
        calloutAr: 'الطفل الشاكر لا يرمي الطعام ولا يتذمّر، بل يقول «الحمد لله» بفرح.',
        calloutEn: 'A grateful child never wastes food or complains—they say “Alhamdulillah” with joy.',
      },
      {
        headingAr: 'الصفحة ٣: كيف نشكر الله كل يوم بأفعالنا؟',
        headingEn: 'Page 3: Showing Gratitude Through Our Actions',
        textAr:
          'الشكر ليس بالكلمة فقط، بل بالمحافظة على نعمة الماء والطعام، وبمشاركة الخير مع المحتاجين، وبأن نحمد الله صباحاً ومساءً؛ فقد وعدنا الله: «لئن شكرتم لأزيدنّكم»!',
        textEn:
          'Gratitude is not only words—it means saving water, respecting food, sharing kindly with others, and saying Alhamdulillah morning and night, because Allah promises: “If you are grateful, I will surely increase you!”',
        calloutAr: 'بالشكر تدوم النعم ويزيد الفرح والبركة في البيت والوطن.',
        calloutEn: 'Gratitude keeps blessings growing in our homes and communities.',
      },
    ],
    moralAr: 'شكرُ الله باللسان والعمل والمحافظة على النعم ومشاركتها هي سرّ دوام الخير والأمان والبركة.',
    moralEn: 'Thanking Allah with words, care, and sharing is the secret to lasting peace and blessing.',
    heroMissionAr: 'اكتب اليوم ٣ نعمٍ جميلةٍ في حياتك وقل «الحمد لله»، ولا تترك لقمةً من طعامك تُهدر.',
    heroMissionEn: 'Name 3 wonderful blessings in your life today, say Alhamdulillah, and make sure zero food goes to waste.',
    quiz: [
      {
        questionAr: 'ما الوصف الجميل الذي وصف الله به أرض سبأ في الآية الكريمة؟',
        questionEn: 'How did Allah describe the blessed land of Sheba in the verse?',
        optionsAr: ['بلدةٌ طيّبةٌ وربٌّ غفور', 'صحراء خالية', 'جزيرة جليدية'],
        optionsEn: ['A good land and a forgiving Lord', 'An empty desert', 'An icy island'],
        correctIndex: 0,
      },
      {
        questionAr: 'ما الطريقة الأجمل للمحافظة على نعم الله وزيادتها؟',
        questionEn: 'What is the best way to preserve and increase Allah’s blessings?',
        optionsAr: ['الشكر بالقول والعمل وعدم التبذير', 'التذمّر والشكوى', 'إسراف الماء والطعام'],
        optionsEn: ['Gratitude in words and deeds without waste', 'Complaining constantly', 'Wasting food and water'],
        correctIndex: 0,
      },
    ],
    keywords: ['سبأ', 'جنتا سبأ', 'شكر النعم', 'سورة سبأ', 'بلدة طيبة', 'saba', 'sheba', 'gratitude'],
  },
];
