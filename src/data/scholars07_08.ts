import type { ScholarEncyclopedia } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

export const SCHOLARS_07_08: ScholarEncyclopedia[] = [
  // 07. GRAND IMAM ABDEL-HALIM MAHMOUD
  {
    id: 'abdelhalim-mahmoud',
    order: 7,
    monogramAr: 'ح',
    monogramLatin: 'AM',
    name: loc8(
      'الإمام الأكبر عبد الحليم محمود',
      'Grand Imam Abdel-Halim Mahmoud',
      'Grand Imam Abdel-Halim Mahmoud',
      'Grootimam Abdel-Halim Mahmoud',
      'Großimam Abdel-Halim Mahmoud',
      'Büyük İmam Abdülhalîm Mahmûd',
      'Imam Akbar Abdul Halim Mahmud',
      'Grande Imam Abdel-Halim Mahmoud'
    ),
    shortName: loc8(
      'الإمام عبد الحليم محمود',
      'Imam A. Mahmoud',
      'Imam A. Mahmoud',
      'Imam A. Mahmoud',
      'Imam A. Mahmoud',
      'Abdülhalîm Mahmûd',
      'Imam A. Mahmud',
      'Imam A. Mahmoud'
    ),
    epithet: loc8(
      'شيخ الأزهر الأسبق · إمام التزكية والفلسفة الإسلامية والعقيدة الراسخة',
      'Former Grand Imam of Al-Azhar · Master of Spiritual Purification & Islamic Thought',
      'Ancien Grand Imam d’Al-Azhar · Maître de spiritualité et de pensée islamique',
      'Voormalig Grootimam van Al-Azhar · Meester in spirituele zuivering en geloofsleer',
      'Ehemaliger Großimam von Al-Azhar · Meister der Spiritualität und islamischen Philosophie',
      'Eski El-Ezher Şeyhi · Tasavvuf, Ahlak ve İslam Düşüncesi Üstadı',
      'Mantan Syekh Al-Azhar · Imam Tazkiyah, Tasawuf Suni & Pemikiran Islam',
      'Ex Grande Imam di Al-Azhar · Maestro di spiritualità e pensiero islamico'
    ),
    eraAr: '١٣٢٨ – ١٣٩٨ هـ · ١٩١٠ – ١٩٧٨ م',
    eraEn: '1910 – 1978 CE · 1328 – 1398 AH',
    primaryCategory: 'tazkiyah',
    categories: ['tazkiyah', 'aqidah', 'hadith-seerah'],
    azharAccreditation: loc8(
      'تولّى مشيخة الأزهر الشريف (١٩٧٣–١٩٧٨م) وعمادة كلية أصول الدين، وحصل على الدكتوراه من السوربون في التصوّف السني المنضبط بالكتاب والسنّة، وأحيا المدارس الأزهرية ومعاهد القرآن.',
      'Served as Grand Imam of Al-Azhar (1973–1978) and Dean of the Faculty of Usul al-Din; earned his doctorate at the Sorbonne on Quran-and-Sunnah-grounded spirituality and championed Azhari institutes worldwide.',
      'Grand Imam d’Al-Azhar (1973–1978), doyen d’Usul al-Din et docteur de la Sorbonne en spiritualité sunnite fidèle au Coran et à la Sunna.',
      'Grootimam van Al-Azhar (1973–1978), decaan van Usul al-Din en gepromoveerd aan de Sorbonne.',
      'Großimam von Al-Azhar (1973–1978), Dekan für Usul al-Din und Doktor der Sorbonne für sunnitische Spiritualität.',
      '1973–1978 yıllarında El-Ezher Şeyhi ve Usûlüddîn Dekanı; Kur’an ve Sünnet eksenli tasavvufun büyük savunucusu.',
      'Syekh Al-Azhar (1973–1978) dan Dekan Fakultas Ushuluddin; doktor Sorbonne dalam tasawuf suni yang berpegang teguh pada Al-Qur’an dan Sunnah.',
      'Grande Imam di Al-Azhar (1973–1978), preside di Usul al-Din e dottore alla Sorbona.'
    ),
    fatwaAlignmentNote: loc8(
      'فكره وفتاواه صادرة من مشيخة الأزهر الشريف، وتربط التزكية والعبادة الصافية بضوابط الشريعة والعقيدة الأشعرية الوسطية بعيداً عن الغلو أو البدع.',
      'His guidance emanates directly from the Grand Imamate of Al-Azhar, anchoring spiritual refinement strictly within Sharia boundaries and balanced Sunni creed.',
      'Son enseignement relie fermement la spiritualité aux limites de la Charia et au credo sunnite équilibré d’Al-Azhar.',
      'Zijn leringen verankeren spirituele zuivering strikt binnen de grenzen van de Sharia en de soennitische geloofsleer.',
      'Seine Lehren verankern spirituelle Läuterung strikt im Rahmen der Scharia und der ausgewogenen sunnitischen Lehre.',
      'Eserleri ve fetvaları tasavvufu Kur’an ve Sünnet ölçüleriyle birleştiren mutedil El-Ezher çizgisindedir.',
      'Pemikiran dan fatwanya berpusat di Masyikhah Al-Azhar, memadukan tasawuf murni dengan syariat dan akidah Ahlussunnah.',
      'I suoi insegnamenti uniscono la purificazione del cuore al rispetto rigoroso della Sharia.'
    ),
    biography: loc8(
      'الإمام الأكبر الدكتور عبد الحليم محمود جمع بين الأصالة الأزهرية العميقة والثقافة الفلسفية المعاصرة؛ فدافع عن السنّة النبوية، وأصّل للتصوّف السني المنضبط بالعلم والعمل، وأرسى معالم اليقين والذكر ومقامات الإحسان في عصرٍ ماديٍّ مضطرب.',
      'Grand Imam Dr. Abdel-Halim Mahmoud bridged deep Azhari mastery with contemporary philosophical rigor, defending authentic Sunnah, articulating disciplined Sunni spirituality (Tazkiyah), and renewing certainty and Ihsan in a materialistic age.',
      'Alliant profondeur azharie et rigueur philosophique, il défendit la Sunna authentique et fonda une spiritualité sunnite exigeante.',
      'Hij verbond diepe Azhari-geleerdheid met moderne filosofie, verdedigde de Soenna en vernieuwde de islamitische ethiek.',
      'Er verband klassische Al-Azhar-Gelehrsamkeit mit moderner Philosophie und erneuerte die sunnitische Ethik und Herzensbildung.',
      'Derin Ezher ilmi ile çağdaş felsefî birikimi birleştirerek Sünnet’i savunan ve sünnî tezkiyeyi ihya eden büyük imam.',
      'Memadukan keilmuan Al-Azhar yang mendalam dan filsafat modern untuk membela Sunnah dan menghidupkan tasawuf suni.',
      'Unì la profondità di Al-Azhar al rigore filosofico moderno, difendendo la Sunna e l’etica spirituale.'
    ),
    signatureQuoteAr: '«التصوّف الحقُّ هو مقامُ الإحسان: أن تعبد الله كأنك تراه، على نور الكتاب والسنّة.»',
    signatureQuoteEn: '“Authentic spirituality is the station of Ihsan: worshipping Allah as though you see Him, strictly under the light of the Quran and Sunnah.”',
    landmarkWorksAr: [
      'قضية التصوّف: المنقذ من الضلال',
      'التفكير الفلسفي في الإسلام',
      'الرسول ﷺ: لمحات من حياته ونفحات من هديه',
      'فتاوى الإمام عبد الحليم محمود (مجلدان)',
    ],
    landmarkWorksEn: [
      'The Question of Tasawwuf & Spiritual Deliverance',
      'Philosophical Thinking in Islam',
      'The Messenger ﷺ: Glimpses of His Life and Guidance',
      'Fatawa of Grand Imam Abdel-Halim Mahmoud (2 Volumes)',
    ],
    volumes: [
      {
        id: 'abdelhalim-v1',
        number: 1,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الأول: التزكية ومقام الإحسان المنضبط بالشريعة',
          'Volume 1: Spiritual Purification & Disciplined Ihsan',
          'Volume 1 : Purification du cœur et Ihsân discipliné',
          'Deel 1: Zuivering van het hart en gedisciplineerde Ihsan',
          'Band 1: Herzensläuterung und schariakonformes Ihsan',
          '1. Cilt: Tezkiye ve Şeriat Ölçülü İhsan Makamı',
          'Jilid 1: Tazkiyatun Nafs & Maqam Ihsan Berbasis Syariat',
          'Volume 1: Purificazione spirituale e Ihsan disciplinato'
        ),
        subtitle: loc8(
          'حقيقة التزكية السنية، والذكر، ومجاهدة النفس',
          'Authentic Sunni Tazkiyah, remembrance of Allah, and self-discipline',
          'Tazkiya sunnite authentique, dhikr et discipline de l’âme',
          'Authentieke soennitische tazkiyah, dhikr en zelfdiscipline',
          'Authentische sunnitische Tazkiyah, Dhikr und Selbstdisziplin',
          'Sünnî tezkiye, zikir ve nefis terbiyesi',
          'Tasawuf suni murni, zikir, dan mujahadah jiwa',
          'Tazkiyah sunnita autentica, dhikr e disciplina interiore'
        ),
        chapters: [
          {
            id: 'abdelhalim-v1-c1',
            category: 'tazkiyah',
            title: loc8(
              'التصوّف السني: علمُ الإحسان وضبطه بالكتاب والسنّة',
              'Sunni Tazkiyah: The Science of Ihsan Bound by Quran & Sunnah',
              'La Tazkiya sunnite : la science de l’Ihsân encadrée par le Coran et la Sunna',
              'Soennitische Tazkiyah: de wetenschap van Ihsan binnen Koran en Soenna',
              'Sunnitische Tazkiyah: Die Wissenschaft des Ihsan im Rahmen von Koran und Sunna',
              'Sünnî Tezkiye: Kur’an ve Sünnet Ölçülü İhsan İlmi',
              'Tasawuf Suni: Ilmu Ihsan dalam Koridor Al-Qur’an dan Sunnah',
              'Tazkiyah sunnita: la scienza dell’Ihsan guidata da Corano e Sunna'
            ),
            summary: loc8(
              'يبيّن الإمام الأكبر أن التزكية ليست بدعة ولا انعزالاً، بل هي تحقيق الركن الثالث في حديث جبريل: الإحسان، مع الالتزام التام بالفرائض.',
              'Explains that genuine Islamic spirituality is neither innovation nor withdrawal from life, but realizing the third pillar of the Hadith of Jibril—Ihsan—while faithfully observing Sharia.',
              'Montre que la spiritualité authentique consiste à réaliser l’Ihsân du hadith de Jibrîl tout en respectant la Charia.',
              'Legt uit dat ware spiritualiteit het verwezenlijken van Ihsan is met strikte naleving van de Sharia.',
              'Zeigt, dass echte Spiritualität das Verwirklichen von Ihsan bei strikter Einhaltung der Scharia ist.',
              'Hakiki tasavvufun bid’at değil, Cibril hadisindeki İhsan makamını şeriatla yaşamak olduğunu açıklar.',
              'Menjelaskan bahwa tasawuf sejati adalah realisasi maqam Ihsan dalam Hadis Jibril yang terikat penuh dengan syariat.',
              'Spiega che la spiritualità autentica consiste nel realizzare l’Ihsan nel pieno rispetto della Sharia.'
            ),
            bodyAr:
              'يؤصّل الإمام الأكبر عبد الحليم محمود لمفهوم التزكية في الإسلام انطلاقاً من حديث جبريل عليه السلام الذي قسّم الدين إلى مراتب ثلاث متكاملة: الإسلام (أحكام الجوارح)، والإيمان (عقائد القلب)، والإحسان (مراقبة الله وخشيته وصدق التوجّه إليه).\n\nويشدّد رحمه الله على أن كل طريق روحي لا ينضبط بالكتاب والسنّة ولا يُقيم الفرائض الشرعية هو انحراف مردود، وأن الإمام الجنيد وأئمة التزكية المعتبرين جعلوا «العلم بالشريعة» شرطاً سابقاً على كل سلوك، حتى يصير المسلم عامراً لقلبه بذكر الله، وعامراً لواقعه بالعدل والعمل الصالح وخدمة الناس.',
            bodyEn:
              'Grand Imam Abdel-Halim Mahmoud grounds Islamic spirituality (Tazkiyah) directly in the Hadith of Jibril, which structures religion into three harmonious dimensions: Islam (outward worship and law), Iman (sound creed), and Ihsan (spiritual excellence and constant awareness of Allah).\n\nHe stresses that any spiritual claim detached from the Quran, authentic Sunnah, and obligatory duties is invalid. Following classical Sunni masters like Imam al-Junayd, sound Sharia knowledge is the prerequisite of the spiritual path—cultivating a heart alive with remembrance alongside active service, justice, and ethical excellence in society.',
            keyRulingsAr: [
              'الدين كلٌّ متكامل: إسلامٌ في العمل، وإيمانٌ في العقيدة، وإحسانٌ في القلب.',
              'ميزان قبول أي سلوك روحي هو موافقته للكتاب والسنّة وإقامة الفرائض.',
              'التزكية الحقّة تُثمر إتقاناً في العمل ورحمةً بالخلق لا تواكلاً ولا انقطاعاً عن الواجب.',
            ],
            keyRulingsEn: [
              'Religion is an indivisible whole: Islam in action, Iman in creed, and Ihsan in heart.',
              'Every spiritual practice is measured strictly by the Quran, Sunnah, and obligatory law.',
              'Authentic Tazkiyah produces excellence in work and mercy to people, never passivity.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ.»',
              translationEn: '“It is to worship Allah as though you see Him, and if you cannot see Him, know that He surely sees you.”',
              sourceAr: 'صحيح البخاري (٥٠) وصحيح مسلم (٨) — حديث جبريل عليه السلام',
              sourceEn: 'Sahih al-Bukhari (50) & Sahih Muslim (8) — Hadith of Jibril',
            },
            sourceCitationAr: 'قضية التصوّف: المنقذ من الضلال — الإمام الأكبر عبد الحليم محمود',
            sourceCitationEn: 'Qadiyyat al-Tasawwuf — Grand Imam Abdel-Halim Mahmoud',
            azharVerificationNoteAr: 'من المقررات المعتمدة في كلية أصول الدين بجامعة الأزهر الشريف لضبط التزكية السنية بالكتاب والسنّة.',
            azharVerificationNoteEn: 'Core methodology taught at Al-Azhar’s Faculty of Usul al-Din for Sharia-disciplined Sunni Tazkiyah.',
            keywords: ['التزكية', 'الإحسان', 'التصوف السني', 'حديث جبريل', 'الشريعة'],
          },
          {
            id: 'abdelhalim-v1-c2',
            category: 'tazkiyah',
            title: loc8(
              'ذكرُ الله وطمأنينةُ القلب في مواجهة القلق المعاصر',
              'Remembrance of Allah & Tranquility Amid Modern Anxiety',
              'Le rappel d’Allah et la sérénité face à l’anxiété moderne',
              'Gedenken van Allah en innerlijke rust te midden van moderne onrust',
              'Das Gedenken Allahs und innere Ruhe angesichts moderner Unruhe',
              'Çağdaş Kaygılar Karşısında Zikir ve Kalp Huzuru',
              'Zikir kepada Allah dan Ketenangan Hati di Tengah Kecemasan Modern',
              'Il ricordo di Allah e la serenità di fronte all’ansia moderna'
            ),
            summary: loc8(
              'معالجة قرآنية لقلق الإنسان الحديث عبر دوام الذكر المأثور، والمحاسبة الهادئة، والتوكل الصادق على الله.',
              'A Quranic remedy for modern existential anxiety through prophetic remembrance, calm self-reflection, and genuine reliance on Allah.',
              'Un remède coranique contre l’anxiété moderne par le dhikr prophétique et la confiance en Allah.',
              'Een koranische remedie tegen moderne onrust via profetische dhikr en vertrouwen op Allah.',
              'Ein koranisches Heilmittel gegen moderne Unruhe durch prophetisches Gedenken und Gottvertrauen.',
              'Modern kaygıya karşı sahih zikir, muhasebe ve tevekkül temelli Kur’anî şifa.',
              'Solusi Qurani atas kegelisahan modern melalui zikir ma’tsur, muhasabah, dan tawakal sejati.',
              'Un rimedio coranico all’ansia moderna tramite il dhikr profetico e la fiducia in Allah.'
            ),
            bodyAr:
              'يُشخّص الإمام عبد الحليم محمود أزمة الإنسان المعاصر في انقطاع الصلة الروحية بينه وبين خالقه، حيث تتكاثر وسائل الرفاهية المادية بينما يزداد القلق والاغتراب النفسي. ويبيّن أن القلب خُلق بفطرةٍ لا تسكن إلا بمناجاة ربها وذكره.\n\nويُوصي بالمداومة على الأذكار النبوية الثابتة في الصباح والمساء وعقب الصلوات، وتلاوة القرآن بتدبّر وخشوع، مع الجمع بين الأخذ الجاد بالأسباب والتوكّل القلبي الكامل الذي يرفع عن النفس ثقل التوتر والخوف من المجهول.',
            bodyEn:
              'Imam Abdel-Halim Mahmoud diagnoses modern alienation as a spiritual disconnection from the Creator: material comforts multiply while inner restlessness deepens. Because the human heart was fashioned to know and remember Allah, lasting tranquility cannot be purchased solely through material means.\n\nHe recommends consistent practice of authentic morning, evening, and post-prayer remembrances, reflective Quran recitation, and combining diligent worldly effort with wholehearted reliance (Tawakkul) that lifts existential dread from the soul.',
            keyRulingsAr: [
              'الذكر المأثور عن النبي ﷺ يجمع بين صحة اللفظ وبركة الأثر القلبي.',
              'السكينة الحقيقية ثمرة التوازن بين العبادة المخلصة والأخذ بالأسباب.',
              'مراقبة الله في السر والعلن تُطهّر النفس من التشتّت والرياء.',
            ],
            keyRulingsEn: [
              'Prophetic remembrances combine authenticated wording with profound spiritual calm.',
              'Lasting serenity comes from balancing sincere worship with responsible worldly action.',
              'Mindfulness of Allah in private and public purifies the soul from distraction and ostentation.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾',
              translationEn: '“Those who believe and whose hearts find tranquility in the remembrance of Allah. Truly, in the remembrance of Allah do hearts find tranquility.”',
              sourceAr: 'سورة الرعد — الآية ٢٨',
              sourceEn: 'Surah Ar-Ra‘d (13:28)',
            },
            sourceCitationAr: 'من مؤلفات الإمام عبد الحليم محمود في التزكية والذكر',
            sourceCitationEn: 'Selected Spiritual Treatises — Grand Imam Abdel-Halim Mahmoud',
            azharVerificationNoteAr: 'التزام تام بالأذكار المأثورة الصحيحة ومقاصد الطمأنينة القرآنية وفق منهج الأزهر الشريف.',
            azharVerificationNoteEn: 'Strictly anchored in authenticated Prophetic adhkar and Quranic principles per Al-Azhar standards.',
            keywords: ['الذكر', 'طمأنينة القلب', 'القلق', 'التوكل', 'الأذكار'],
          },
        ],
      },
      {
        id: 'abdelhalim-v2',
        number: 2,
        classification: 'aqidah',
        title: loc8(
          'المجلد الثاني: العقيدة والفلسفة الإسلامية وحوار الفكر المعاصر',
          'Volume 2: Creed, Islamic Philosophy & Contemporary Thought',
          'Volume 2 : Croyance, philosophie islamique et pensée contemporaine',
          'Deel 2: Geloofsleer, islamitische filosofie en hedendaags denken',
          'Band 2: Glaubenslehre, islamische Philosophie und modernes Denken',
          '2. Cilt: Akaid, İslam Felsefesi ve Çağdaş Düşünce',
          'Jilid 2: Akidah, Filsafat Islam & Dialog Pemikiran Modern',
          'Volume 2: Credo, filosofia islamica e pensiero contemporaneo'
        ),
        subtitle: loc8(
          'العقل والوحي في المنهج الإسلامي، وبراهين التوحيد',
          'Reason and revelation in Islamic methodology and proofs of Tawhid',
          'Raison et révélation dans la méthodologie islamique',
          'Rede en openbaring in de islamitische methodologie',
          'Vernunft und Offenbarung in der islamischen Methodik',
          'İslam düşüncesinde akıl-vahiy dengesi ve tevhid delilleri',
          'Keseimbangan akal dan wahyu serta dalil-dalil tauhid',
          'Ragione e rivelazione nella metodologia islamica'
        ),
        chapters: [
          {
            id: 'abdelhalim-v2-c1',
            category: 'aqidah',
            title: loc8(
              'التكامل بين العقل والوحي في الفكر الإسلامي',
              'Harmony of Reason & Revelation in Islamic Thought',
              'L’harmonie entre raison et révélation dans la pensée islamique',
              'De harmonie tussen rede en openbaring in het islamitische denken',
              'Die Harmonie von Vernunft und Offenbarung im islamischen Denken',
              'İslam Düşüncesinde Akıl ve Vahiy Uyumu',
              'Harmoni Akal dan Wahyu dalam Pemikiran Islam',
              'Armonia tra ragione e rivelazione nel pensiero islamico'
            ),
            summary: loc8(
              'يوضح الإمام كيف كرّم القرآن العقل ودعاه للتفكّر والبرهان، دون أن يقع في صدام بين العلم الصحيح والوحي الصادق.',
              'Shows how the Quran honors sound intellect and invites reasoned inquiry without conflict between verified knowledge and authentic revelation.',
              'Montre comment le Coran honore l’intellect sans conflit entre science authentique et révélation.',
              'Toont hoe de Koran het verstand eert zonder conflict tussen kennis en openbaring.',
              'Zeigt, wie der Koran den Verstand ehrt ohne Widerspruch zwischen Wissen und Offenbarung.',
              'Kur’an’ın aklı nasıl yücelttiğini ve sahih vahiy ile aklın uyumunu ortaya koyar.',
              'Menguraikan penghormatan Al-Qur’an terhadap akal sehat dan keselarasan wahyu dengan ilmu.',
              'Mostra come il Corano onori la ragione in piena armonia con la rivelazione.'
            ),
            bodyAr:
              'يُبرهن الإمام عبد الحليم محمود في «التفكير الفلسفي في الإسلام» أن الوحي الإسلامي لم يأتِ مُلغياً للعقل ولا مُصادراً لحريته في البحث والنظر، بل جعل التفكّر في الآفاق والأنفس عبادةً ووسيلةً لليقين.\n\nوفي الوقت ذاته يبيّن حدود العقل البشري في عالم الغيب؛ فالعقل يثبت وجود الله وصدق النبوة بالبرهان القطعي، ثم يتلقّى من الوحي المعصوم تفاصيل الغيب والتشريع برضا واطمئنان، وبذلك يسلم المسلم من الإلحاد المادي ومن الخرافة على السواء.',
            bodyEn:
              'In “Philosophical Thinking in Islam,” Imam Abdel-Halim Mahmoud demonstrates that Islamic revelation never suppresses reasoned inquiry; rather, the Quran elevates contemplation of the cosmos and human nature into an act of devotion leading to certainty.\n\nAt the same time, he clarifies the epistemological boundary of human reason regarding the Unseen (al-Ghayb): sound intellect decisively affirms the Creator and the truthfulness of Prophethood, and then receives revealed guidance on the Unseen and moral law with serenity—protecting humanity from both materialism and superstition.',
            keyRulingsAr: [
              'لا تعارض قط بين صريح العقل وصحيح النقل في العقيدة الإسلامية.',
              'التفكّر العلمي المنضبط طريقٌ إلى تعظيم الخالق وليس خصماً للإيمان.',
              'الغيبيات مصدرها الوحيد الوحي الصادق من الكتاب والسنّة الصحيحة.',
            ],
            keyRulingsEn: [
              'There is never a true contradiction between sound reason and authentic revelation.',
              'Disciplined scientific reflection leads to reverence for the Creator, not skepticism.',
              'Matters of the Unseen are known exclusively through the Quran and authentic Sunnah.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ﴾',
              translationEn: '“Indeed, in the creation of the heavens and the earth and the alternation of night and day are signs for people of understanding.”',
              sourceAr: 'سورة آل عمران — الآية ١٩٠',
              sourceEn: 'Surah Al-Imran (3:190)',
            },
            sourceCitationAr: 'التفكير الفلسفي في الإسلام — الإمام الأكبر عبد الحليم محمود',
            sourceCitationEn: 'Al-Tafkir al-Falsafi fi al-Islam — Grand Imam Abdel-Halim Mahmoud',
            azharVerificationNoteAr: 'يمثّل هذا التوازن جوهر عقيدة أهل السنّة والجماعة ومنهج الأزهر الشريف.',
            azharVerificationNoteEn: 'Represents the core balance of mainstream Sunni creed and Al-Azhar scholarship.',
            keywords: ['العقل والوحي', 'الفلسفة الإسلامية', 'التوحيد', 'العقيدة', 'أولو الألباب'],
          },
          {
            id: 'abdelhalim-v2-c2',
            category: 'aqidah',
            title: loc8(
              'الدفاع العلمي عن السنّة النبوية وحجيتها التشريعية',
              'Scholarly Defense of the Prophetic Sunnah & Its Authority',
              'Défense scientifique de la Sunna prophétique et de son autorité',
              'Wetenschappelijke verdediging van de profetische Soenna en haar gezag',
              'Wissenschaftliche Verteidigung der prophetischen Sunna und ihrer Autorität',
              'Sünnet-i Seniyye’nin İlmî Müdafaası ve Teşrî Değeri',
              'Pembelaan Ilmiah terhadap Sunnah Nabi dan Kedudukannya dalam Syariat',
              'Difesa scientifica della Sunna profetica e della sua autorità'
            ),
            summary: loc8(
              'ردٌّ رصين على الشبهات المثارة حول تدوين السنّة النبوية، وبيان عظمة علم الجرح والتعديل ومنهج المحدّثين.',
              'A rigorous response to doubts regarding Hadith preservation, highlighting the precision of Isnad verification and classical Hadith sciences.',
              'Réponse rigoureuse aux doutes sur la Sunna, soulignant la précision de la science du hadith.',
              'Een grondige weerlegging van twijfels over de hadith-overlevering via de isnad-wetenschap.',
              'Fundierte Widerlegung von Zweifeln an der Sunna durch die Präzision der Hadith-Wissenschaft.',
              'Hadislerin tedvini etrafındaki şüphelere cerh-ta’dil ve isnad ilmiyle ilmî cevaplar.',
              'Jawaban ilmiah atas syubhat seputar kodifikasi Sunnah dengan menyoroti ketelitian ilmu isnad.',
              'Risposta rigorosa ai dubbi sulla Sunna, evidenziando la precisione della scienza dell’isnad.'
            ),
            bodyAr:
              'تصدّى الإمام الأكبر عبد الحليم محمود بقوةٍ علميةٍ لشبهات المستشرقين والمشكّكين في حجية السنّة النبوية، فبيّن أن القرآن الكريم نفسه أمر بطاعة الرسول ﷺ وقرنها بطاعة الله، وأن تفصيل الصلاة والزكاة والحج لا يُعرف إلا من خلال السنّة الصحيحة.\n\nكما عرض دقة منهج علماء الحديث في نقد الأسانيد والمتون وتراجم الرواة، مؤكداً أن الأمة الإسلامية أنشأت أدق منظومة توثيق تاريخي عرفتها البشرية لحفظ كلام نبيها ﷺ نقياً من الدخيل والموضوع.',
            bodyEn:
              'Grand Imam Abdel-Halim Mahmoud answered orientalist and skeptical critiques of the Sunnah with calm rigor. He demonstrated that the Quran itself commands obedience to the Messenger ﷺ and that foundational acts like Salah, Zakah, and Hajj are detailed through the authentic Sunnah.\n\nHe highlighted the unmatched historical verification methodology developed by Hadith scholars—critiquing chains of transmission (Isnad), narrator integrity, and textual coherence—ensuring the Prophetic legacy remained safeguarded against fabrication.',
            keyRulingsAr: [
              'السنّة النبوية الصحيحة هي المصدر الثاني للتشريع الإسلامي ومبيّنة للقرآن الكريم.',
              'نقد الأسانيد والمتون عند المحدّثين منهج علمي فريد يحفظ الدين من الضعيف والموضوع.',
              'لا يُحتجّ في العقائد والأحكام إلا بما صحّ ثبوته عند أهل الاختصاص في الحديث.',
            ],
            keyRulingsEn: [
              'The authentic Sunnah is the second primary source of Islamic law, explaining the Quran.',
              'Hadith authentication (Isnad and Matn criticism) is a rigorous discipline protecting religion from fabrications.',
              'Creed and legal rulings rely exclusively on verified, authentic narrations.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا ۚ وَاتَّقُوا اللَّهَ﴾',
              translationEn: '“And whatever the Messenger gives you, take it; and whatever he forbids you from, abstain from it. And be mindful of Allah.”',
              sourceAr: 'سورة الحشر — الآية ٧',
              sourceEn: 'Surah Al-Hashr (59:7)',
            },
            sourceCitationAr: 'السنّة في مكانتها وفي تاريخها — الإمام الأكبر عبد الحليم محمود',
            sourceCitationEn: 'Al-Sunnah fi Makanatiha wa Tarikhiha — Grand Imam Abdel-Halim Mahmoud',
            azharVerificationNoteAr: 'من أمهات مراجع الأزهر الشريف وهيئة كبار العلماء في تثبيت حجية السنّة النبوية.',
            azharVerificationNoteEn: 'A core Al-Azhar reference affirming the legislative authority of authentic Sunnah.',
            keywords: ['السنّة النبوية', 'حجية السنة', 'علم الحديث', 'الإسناد', 'الدفاع عن السنة'],
          },
        ],
      },
      {
        id: 'abdelhalim-v3',
        number: 3,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثالث: السيرة النبوية والفتاوى الأزهرية',
          'Volume 3: Prophetic Seerah & Azhari Fatawa',
          'Volume 3 : Sîra prophétique et Fatwas d’Al-Azhar',
          'Deel 3: Profetische Siera en Al-Azhar-fatwa’s',
          'Band 3: Prophetische Sira und Al-Azhar-Gutachten',
          '3. Cilt: Siyer-i Nebî ve El-Ezher Fetvaları',
          'Jilid 3: Sirah Nabawiyah & Fatwa-Fatwa Al-Azhar',
          'Volume 3: Sira profetica e Fatwa di Al-Azhar'
        ),
        subtitle: loc8(
          'القدوة المحمدية، وضوابط الفتوى والتعبد',
          'The Prophetic exemplar and balanced Azhari legal guidance',
          'Le modèle prophétique et les avis juridiques d’Al-Azhar',
          'Het profetische voorbeeld en evenwichtige fatwa’s',
          'Das prophetische Vorbild und ausgewogene Rechtsgutachten',
          'Peygamber örnekliği ve mutedil fetva ilkeleri',
          'Keteladanan Nabi dan fatwa-fatwa moderat Al-Azhar',
          'Il modello profetico e gli orientamenti giuridici di Al-Azhar'
        ),
        chapters: [
          {
            id: 'abdelhalim-v3-c1',
            category: 'hadith-seerah',
            title: loc8(
              'الرحمة والخلق العظيم في هدي الرسول ﷺ',
              'Mercy & Sublime Character in the Guidance of the Messenger ﷺ',
              'La miséricorde et le noble caractère du Messager ﷺ',
              'Barmhartigheid en verheven karakter van de Boodschapper ﷺ',
              'Barmherzigkeit und erhabener Charakter des Gesandten ﷺ',
              'Resûlullah’ın (s.a.v.) Rahmeti ve Yüce Ahlakı',
              'Kasih Sayang dan Akhlak Agung dalam Keteladanan Rasulullah ﷺ',
              'Misericordia e nobile carattere nella guida del Messaggero ﷺ'
            ),
            summary: loc8(
              'قراءة إيمانية في سيرة النبي ﷺ تُبرز كيف جمع بين القوة في الحق والرحمة بالضعفاء والعدل مع الجميع.',
              'A reflective reading of the Seerah illustrating how the Prophet ﷺ united firmness in truth with compassion for the vulnerable and universal justice.',
              'Une lecture de la Sîra montrant comment le Prophète ﷺ unissait fermeté dans la vérité et miséricorde.',
              'Een beschouwing van de Siera over de eenheid van rechtvaardigheid en barmhartigheid bij de Profeet ﷺ.',
              'Eine Betrachtung der Sira über die Verbindung von Wahrheit, Gerechtigkeit und Barmherzigkeit.',
              'Peygamber Efendimizin hakta sebatı, merhameti ve adaleti birleştiren örnek hayatını anlatır.',
              'Kajian sirah yang menyoroti perpaduan keteguhan kebenaran, kasih sayang, dan keadilan Nabi ﷺ.',
              'Una lettura della Sira che mostra l’unione di fermezza nella verità, giustizia e misericordia.'
            ),
            bodyAr:
              'يرسم الإمام عبد الحليم محمود في كتابه «الرسول ﷺ» صورةً حيّةً متوازنة للأسوة الحسنة، حيث يظهر النبي ﷺ عبداً شاكراً قائماً بالليل، وزوجاً رحيماً بأهله، وقائداً عادلاً يحفظ العهود، ومعلّماً رفيقاً يفتح أبواب الأمل للتائبين.\n\nويؤكّد أن محبة الرسول ﷺ الصادقة ليست شعاراً عاطفياً عابراً، بل هي اتباعٌ لهديه في الصدق والأمانة وحسن الجوار وإتقان العبادة، فبقدر اتباع المسلم لسنّته ﷺ ينال من نور محبته وبركتها في الدنيا والآخرة.',
            bodyEn:
              'In his treatise on the Messenger ﷺ, Imam Abdel-Halim Mahmoud portrays a living, balanced exemplar: a grateful servant in night prayer, a tender family leader, a just statesman honoring treaties, and a gentle teacher welcoming every sincere seeker.\n\nTrue love for the Prophet ﷺ, he emphasizes, is not merely emotional rhetoric; it is embodied by following his integrity, trustworthiness, mercy toward neighbors, and devotion—bringing light and blessing in this world and the next.',
            keyRulingsAr: [
              'علامة محبة النبي ﷺ الصادقة هي الاقتداء بأخلاقه وهديه في العبادة والمعاملة.',
              'الرفق والرحمة أصلٌ في الدعوة إلى الله وبناء الأسرة والمجتمع.',
              'الإكثار من الصلاة والسلام على النبي ﷺ من أعظم أسباب تفريج الكروب ورفعة الدرجات.',
            ],
            keyRulingsEn: [
              'Sincere love for the Prophet ﷺ manifests through emulating his ethics and worship.',
              'Gentleness and mercy are foundational in calling to Allah and nurturing family life.',
              'Sending abundant blessings (Salawat) upon the Prophet ﷺ brings spiritual elevation and relief.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾',
              translationEn: '“And We have not sent you, [O Muhammad], except as a mercy to the worlds.”',
              sourceAr: 'سورة الأنبياء — الآية ١٠٧',
              sourceEn: 'Surah Al-Anbiya (21:107)',
            },
            sourceCitationAr: 'الرسول ﷺ: لمحات من حياته ونفحات من هديه — الإمام عبد الحليم محمود',
            sourceCitationEn: 'Al-Rasul ﷺ — Grand Imam Abdel-Halim Mahmoud',
            azharVerificationNoteAr: 'متوافق تماماً مع المصادر الموثّقة للسيرة النبوية ومنهج الأزهر في بناء القدوة.',
            azharVerificationNoteEn: 'Fully aligned with verified Seerah sources and Al-Azhar’s educational canon.',
            keywords: ['السيرة النبوية', 'الرحمة', 'القدوة', 'محبة النبي', 'الأخلاق'],
          },
          {
            id: 'abdelhalim-v3-c2',
            category: 'fiqh',
            title: loc8(
              'فقهُ العبادات والأسرة في فتاوى الإمام الأكبر',
              'Fiqh of Worship & Family in the Grand Imam’s Fatawa',
              'Fiqh du culte et de la famille dans les fatwas du Grand Imam',
              'Fiqh van aanbidding en gezin in de fatwa’s van de Grootimam',
              'Fiqh des Gottesdienstes und der Familie in den Gutachten des Großimams',
              'Büyük İmam’ın Fetvalarında İbadet ve Aile Fıkhı',
              'Fikih Ibadah dan Keluarga dalam Fatwa-Fatwa Syekh Abdul Halim Mahmud',
              'Fiqh del culto e della famiglia nelle fatwa del Grande Imam'
            ),
            summary: loc8(
              'نماذج من فتاوى الإمام في التيسير في الطهارة والصلاة، وحفظ كيان الأسرة، والعدل في المواريث والحقوق.',
              'Selected Azhari fatawa illustrating ease in purification and prayer, protecting family harmony, and upholding justice in rights and inheritance.',
              'Sélection de fatwas d’Al-Azhar sur la facilité dans le culte, la protection de la famille et la justice.',
              'Geselecteerde Al-Azhar-fatwa’s over verlichting in aanbidding, gezinsbescherming en rechtvaardigheid.',
              'Ausgewählte Al-Azhar-Gutachten zu Erleichterung im Gottesdienst, Familienschutz und Gerechtigkeit.',
              'İbadetlerde kolaylık, aile huzuru ve haklarda adalet üzerine seçkin El-Ezher fetvaları.',
              'Pilihan fatwa tentang kemudahan ibadah, menjaga keutuhan keluarga, dan keadilan hak.',
              'Fatwa selezionate sulla facilitazione nel culto, tutela familiare e giustizia nei diritti.'
            ),
            bodyAr:
              'اتّسمت فتاوى الإمام الأكبر عبد الحليم محمود بالجمع بين الورع الشخصي والتيسير على عموم الناس في حدود النصوص الشرعية المعتبرة. فقد كان يرفع الحرج عن المرضى وكبار السن في الطهارة والصلاة وفق الرخص الشرعية الثابتة، ويشدّد على صون المودة والرحمة بين الزوجين وتجنّب التسرّع في الطلاق.\n\nكما أكّد أن الاستفتاء أمانةٌ دينية تُطلب من المؤسسات العلمية المعتبرة كالأزهر الشريف ودار الإفتاء، حتى يُبنى حكم كل نازلة على تصور صحيح لواقع السائل ومقاصد الشرع.',
            bodyEn:
              'Grand Imam Abdel-Halim Mahmoud’s fatawa balanced personal scrupulousness with genuine ease for the public within verified legal bounds. He applied established Sharia concessions for the ill and elderly in purification and prayer, while urging spouses to safeguard affection, patience, and consultation rather than hastening toward divorce.\n\nHe also reminded Muslims that seeking religious rulings is a trust directed to recognized scholarly institutions such as Al-Azhar and Dar al-Ifta so every personal case receives contextually accurate guidance.',
            keyRulingsAr: [
              'الرخص الشرعية للمريض والمسافر وصاحب العذر ثابتة بالنص والإجماع ويجوز الأخذ بها بلا حرج.',
              'استقرار الأسرة مقصود شرعي عظيم يُعالج فيه الخلاف بالحكمة والتحكيم العادل قبل الشقاق.',
              'الفتاوى الخاصة بالنوازل الشخصية والطلاق والمواريث تُعرض مباشرة على دار الإفتاء أو لجان الفتوى بالأزهر.',
            ],
            keyRulingsEn: [
              'Sharia concessions for illness, travel, and hardship are established by clear proofs and bring no blame.',
              'Family stability is a major Sharia objective; disputes should be addressed with wisdom and fair mediation.',
              'Personal cases involving divorce, inheritance, or complex contracts must be referred directly to Dar al-Ifta or Al-Azhar Fatwa Committees.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾',
              translationEn: '“Allah intends for you ease and does not intend for you hardship.”',
              sourceAr: 'سورة البقرة — الآية ١٨٥',
              sourceEn: 'Surah Al-Baqarah (2:185)',
            },
            sourceCitationAr: 'فتاوى الإمام الأكبر عبد الحليم محمود — دار المعارف / مشيخة الأزهر',
            sourceCitationEn: 'Fatawa of Grand Imam Abdel-Halim Mahmoud — Al-Azhar Editions',
            azharVerificationNoteAr: 'فتاوى رسمية صادرة عن شيخ الأزهر الأسبق، ومعتمدة ضمن تراث لجان الفتوى الأزهرية.',
            azharVerificationNoteEn: 'Official fatawa issued during his tenure as Grand Imam of Al-Azhar.',
            keywords: ['الفتاوى', 'التيسير', 'الأسرة', 'الرخص الشرعية', 'دار الإفتاء'],
          },
        ],
      },
    ],
  },

  // 08. GRAND IMAM MUHAMMAD SAYYID TANTAWI
  {
    id: 'tantawi',
    order: 8,
    monogramAr: 'ط',
    monogramLatin: 'MT',
    name: loc8(
      'الإمام الأكبر محمد سيد طنطاوي',
      'Grand Imam Muhammad Sayyid Tantawi',
      'Grand Imam Muhammad Sayyid Tantawi',
      'Grootimam Muhammad Sayyid Tantawi',
      'Großimam Muhammad Sayyid Tantawi',
      'Büyük İmam Muhammed Seyyid Tantâvî',
      'Imam Akbar Muhammad Sayyid Thanthawi',
      'Grande Imam Muhammad Sayyid Tantawi'
    ),
    shortName: loc8(
      'الإمام سيد طنطاوي',
      'Imam M. S. Tantawi',
      'Imam M. S. Tantawi',
      'Imam M. S. Tantawi',
      'Imam M. S. Tantawi',
      'M. Seyyid Tantâvî',
      'Imam M. S. Thanthawi',
      'Imam M. S. Tantawi'
    ),
    epithet: loc8(
      'شيخ الأزهر ومفتي الديار المصرية الأسبق · صاحب التفسير الوسيط للقرآن الكريم',
      'Former Grand Imam of Al-Azhar & Grand Mufti · Author of Al-Tafsir Al-Wasit',
      'Ancien Grand Imam d’Al-Azhar et Grand Mufti · Auteur du Tafsîr al-Wasît',
      'Voormalig Grootimam van Al-Azhar & Grootmoefti · Auteur van Al-Tafsir Al-Wasit',
      'Ehemaliger Großimam von Al-Azhar & Großmufti · Autor von Al-Tafsir Al-Wasit',
      'Eski El-Ezher Şeyhi ve Mısır Müftüsü · et-Tefsîrü’l-Vasît Müellifi',
      'Mantan Syekh Al-Azhar & Mufti Agung Mesir · Penulis At-Tafsir Al-Wasith',
      'Ex Grande Imam di Al-Azhar e Gran Mufti · Autore di Al-Tafsir Al-Wasit'
    ),
    eraAr: '١٣٤٧ – ١٤٣١ هـ · ١٩٢٨ – ٢٠١٠ م',
    eraEn: '1928 – 2010 CE · 1347 – 1431 AH',
    primaryCategory: 'tafsir',
    categories: ['tafsir', 'fiqh', 'tazkiyah'],
    azharAccreditation: loc8(
      'شغل منصب مفتي الديار المصرية (١٩٨٦–١٩٩٦م) ثم شيخ الأزهر الشريف (١٩٩٦–٢٠١٠م)، وألّف «التفسير الوسيط للقرآن الكريم» في خمسة عشر مجلداً معتمداً في مكتبات وجامعات الأزهر.',
      'Served as Grand Mufti of Egypt (1986–1996) and Grand Imam of Al-Azhar (1996–2010), authoring the 15-volume “Al-Tafsir Al-Wasit” widely adopted across Al-Azhar faculties.',
      'Grand Mufti d’Égypte (1986–1996) puis Grand Imam d’Al-Azhar (1996–2010), auteur du Tafsîr al-Wasît en 15 volumes.',
      'Grootmoefti van Egypte (1986–1996) en Grootimam van Al-Azhar (1996–2010), auteur van de 15-delige Al-Tafsir Al-Wasit.',
      'Großmufti Ägyptens (1986–1996) und Großimam von Al-Azhar (1996–2010), Autor des 15-bändigen Al-Tafsir Al-Wasit.',
      'Mısır Başmüftüsü (1986–1996) ve El-Ezher Şeyhi (1996–2010); 15 ciltlik et-Tefsîrü’l-Vasît’in müellifi.',
      'Mufti Agung Mesir (1986–1996) dan Syekh Al-Azhar (1996–2010), penulis karya monumental 15 jilid At-Tafsir Al-Wasith.',
      'Gran Mufti d’Egitto (1986–1996) e Grande Imam di Al-Azhar (1996–2010), autore del Tafsir al-Wasit in 15 volumi.'
    ),
    fatwaAlignmentNote: loc8(
      'جمعت موسوعته بين منهج دار الإفتاء المصرية ومشيخة الأزهر ومجمع البحوث الإسلامية، مع وضوح العبارة واعتماد التفاسير الأمهات.',
      'His corpus unites the institutional rigor of Dar al-Ifta, Al-Azhar’s Islamic Research Academy, and classical Tafsir authorities.',
      'Son œuvre unit la rigueur de Dar al-Ifta et de l’Académie de recherche islamique d’Al-Azhar.',
      'Zijn oeuvre verenigt de methodiek van Dar al-Ifta en de Academie voor Islamitisch Onderzoek van Al-Azhar.',
      'Sein Werk vereint die Methodik von Dar al-Ifta und der Islamischen Forschungsakademie von Al-Azhar.',
      'Eserleri Darü’l-İfta ve El-Ezher İslam Araştırmaları Akademisi’nin muteber metodolojisine dayanır.',
      'Karyanya memadukan standar Dar al-Ifta Mesir dan Lembaga Riset Islam Al-Azhar dengan bahasa yang jernih.',
      'La sua opera unisce il rigore di Dar al-Ifta e dell’Accademia di Ricerca Islamica di Al-Azhar.'
    ),
    biography: loc8(
      'الإمام الأكبر الدكتور محمد سيد طنطاوي أحد أبرز المفسرين والفقهاء في العصر الحديث؛ جمع في «التفسير الوسيط» بين البلاغة القرآنية، وبيان أسباب النزول، والأحكام الفقهية، والهدايات الأخلاقية بلغةٍ سلسة يفهمها المتخصص وعامة القراء، كما أسهم بكتب نافعة في أدب الحوار والتشريع الأسري.',
      'Grand Imam Dr. Muhammad Sayyid Tantawi was one of the foremost modern exegetes and jurists. His 15-volume “Al-Tafsir Al-Wasit” harmonizes Quranic rhetoric, occasions of revelation, legal insights, and ethical lessons in accessible prose, alongside influential works on the ethics of dialogue and family law.',
      'Exégète et juriste majeur du XXe siècle, connu pour la clarté de son Tafsîr al-Wasît et son livre sur l’éthique du dialogue.',
      'Vooraanstaand koranexegeet en jurist, bekend om zijn heldere Al-Tafsir Al-Wasit en zijn werk over dialoogethiek.',
      'Bedeutender Koranexeget und Rechtsgelehrter, berühmt für seinen klaren Al-Tafsir Al-Wasit und die Ethik des Dialogs.',
      'Modern dönemin önde gelen müfessirlerinden; akıcı üslubuyla et-Tefsîrü’l-Vasît ve İslam’da Diyalog Edebi eserlerini kaleme aldı.',
      'Mufasir dan ahli fikih terkemuka era modern; At-Tafsir Al-Wasith karyanya memadukan balaghah, hukum, dan akhlak secara lugas.',
      'Tra i maggiori esegeti moderni, celebre per la chiarezza del Tafsir al-Wasit e l’etica del dialogo.'
    ),
    signatureQuoteAr: '«الحوارُ الهادفُ بالتي هي أحسن هو سبيلُ العقلاء إلى بيان الحق وتأليف القلوب.»',
    signatureQuoteEn: '“Purposeful dialogue in the best manner is the path of the wise to clarify truth and unite hearts.”',
    landmarkWorksAr: [
      'التفسير الوسيط للقرآن الكريم (١٥ مجلداً)',
      'أدب الحوار في الإسلام',
      'القصة في القرآن الكريم',
      'الاجتهاد في الأحكام الشرعية',
    ],
    landmarkWorksEn: [
      'Al-Tafsir Al-Wasit lil-Quran al-Karim (15 Volumes)',
      'Ethics of Dialogue in Islam (Adab al-Hiwar fi al-Islam)',
      'Narrative & Stories in the Holy Quran',
      'Ijtihad in Islamic Legal Rulings',
    ],
    volumes: [
      {
        id: 'tantawi-v1',
        number: 1,
        classification: 'tafsir',
        title: loc8(
          'المجلد الأول: منهج التفسير الوسيط وهدايات السور',
          'Volume 1: Al-Tafsir Al-Wasit & Quranic Guidance',
          'Volume 1 : Méthode du Tafsîr al-Wasît et guidances coraniques',
          'Deel 1: Methode van Al-Tafsir Al-Wasit en koranische leiding',
          'Band 1: Methodik von Al-Tafsir Al-Wasit und koranische Rechtleitung',
          '1. Cilt: et-Tefsîrü’l-Vasît Metodu ve Kur’an Hidayeti',
          'Jilid 1: Metodologi At-Tafsir Al-Wasith & Hidayah Surah',
          'Volume 1: Metodo del Tafsir al-Wasit e guida coranica'
        ),
        subtitle: loc8(
          'التفسير التحليلي الميسّر وربط الآيات بالمقاصد والواقع',
          'Accessible analytical Tafsir linking verses to Sharia objectives',
          'Exégèse analytique claire reliant les versets aux finalités',
          'Heldere analytische tafsier die verzen verbindt aan doelstellingen',
          'Verständliche analytische Exegese mit Bezug zu Zielen der Scharia',
          'Ayetleri makasıd ve hayatla buluşturan mutedil tefsir yöntemi',
          'Tafsir tahlili yang mudah dipahami dan terhubung dengan maqashid',
          'Esegesi analitica chiara collegata alle finalità della Sharia'
        ),
        chapters: [
          {
            id: 'tantawi-v1-c1',
            category: 'tafsir',
            title: loc8(
              'هدايات سورة الفاتحة ومقاصدها التربوية والعقدية',
              'Guidance of Surah Al-Fatihah: Creed, Worship & Ethics',
              'Les enseignements de la sourate Al-Fâtiha : foi, culte et éthique',
              'De leiding van Soera Al-Fatihah: geloof, aanbidding en ethiek',
              'Die Rechtleitung der Sure Al-Fatiha: Glaube, Gottesdienst und Ethik',
              'Fatiha Suresinin İtikadî, İbadî ve Ahlakî Hidayetleri',
              'Hidayah Surah Al-Fatihah: Akidah, Ibadah, dan Pendidikan Jiwa',
              'La guida della Sura Al-Fatiha: credo, culto ed etica'
            ),
            summary: loc8(
              'خلاصة ما حرّره الإمام في افتتاح التفسير الوسيط حول أم الكتاب بوصفها ميثاقاً يومياً للتوحيد والرحمة والعدل.',
              'Distills the opening of Al-Tafsir Al-Wasit on Surah Al-Fatihah as a daily covenant of monotheism, mercy, accountability, and guidance.',
              'Synthèse de l’ouverture du Tafsîr al-Wasît sur Al-Fâtiha comme pacte quotidien de foi et de miséricorde.',
              'Samenvatting van Al-Tafsir Al-Wasit over Al-Fatihah als dagelijks verbond van tawhid en barmhartigheid.',
              'Zusammenfassung von Al-Tafsir Al-Wasit zu Al-Fatiha als täglichem Bund des Glaubens und der Barmherzigkeit.',
              'et-Tefsîrü’l-Vasît’in başlangıcında Fatiha’nın tevhid, rahmet ve istikamet ahdi olarak tahlili.',
              'Intisari pembukaan At-Tafsir Al-Wasith tentang Al-Fatihah sebagai ikrar tauhid, rahmat, dan istikamah.',
              'Sintesi dell’apertura del Tafsir al-Wasit su Al-Fatiha come patto quotidiano di fede e misericordia.'
            ),
            bodyAr:
              'يُبرز الإمام الأكبر محمد سيد طنطاوي في تفسيره لسورة الفاتحة أنها جمعت أصول القرآن في سبع آيات محكمات: فبدأت بالحمد المقرون بالربوبية الشاملة للعالمين، ثم بالرحمة الواسعة، ثم بالتذكير بيوم الجزاء العادل، قبل أن ينطق العبد بميثاق التوحيد الخالص: ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾.\n\nويلفت النظر إلى صيغة الجمع في «نعبد» و«نستعين» و«اهدنا»؛ لأن المسلم يقف أمام ربه بروح الجماعة والتكافل، يسأل الهداية لنفسه ولإخوانه، ويدعو بالثبات على الصراط المستقيم الذي يجمع بين العلم النافع والعمل الصالح.',
            bodyEn:
              'In his commentary on Surah Al-Fatihah, Grand Imam Tantawi shows how seven concise verses encapsulate the entire Quran: praise rooted in universal Lordship, all-encompassing mercy, accountability on the Day of Judgment, and the direct pledge of exclusive worship and reliance: “You alone we worship, and You alone we ask for help.”\n\nHe highlights the plural pronouns (“we worship,” “guide us”), teaching that the believer stands before Allah with a spirit of community and solidarity—praying for steadfastness on the Straight Path that unites true knowledge with righteous action.',
            keyRulingsAr: [
              'قراءة الفاتحة ركن في كل ركعة من الصلاة عند جمهور الفقهاء مع استحضار معانيها.',
              'الجمع بين «إياك نعبد» و«إياك نستعين» يُزيل الكِبر ويمنع التواكل.',
              'الهداية المطلوبة في كل صلاة هي الثبات على الحق والزيادة في الفهم والتوفيق.',
            ],
            keyRulingsEn: [
              'Reciting Al-Fatihah is a pillar of every prayer unit according to the majority of jurists, best performed with reflection.',
              'Pairing exclusive worship with seeking Allah’s aid eliminates both arrogance and helplessness.',
              'Asking for guidance in every prayer seeks steadfastness, deeper understanding, and righteous action.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ﴾',
              translationEn: '“You alone we worship, and You alone we ask for help. Guide us to the straight path.”',
              sourceAr: 'سورة الفاتحة — الآيتان ٥–٦',
              sourceEn: 'Surah Al-Fatihah (1:5–6)',
            },
            sourceCitationAr: 'التفسير الوسيط للقرآن الكريم، المجلد الأول — الإمام الأكبر محمد سيد طنطاوي',
            sourceCitationEn: 'Al-Tafsir Al-Wasit, Vol. 1 — Grand Imam Muhammad Sayyid Tantawi',
            azharVerificationNoteAr: 'من المصادر التفسيرية المعتمدة بمجمع البحوث الإسلامية وجامعة الأزهر الشريف.',
            azharVerificationNoteEn: 'Recognized Tafsir reference at Al-Azhar University and the Islamic Research Academy.',
            keywords: ['الفاتحة', 'التفسير الوسيط', 'الهداية', 'العبادة', 'الصراط المستقيم'],
          },
          {
            id: 'tantawi-v1-c2',
            category: 'tafsir',
            title: loc8(
              'مقاصد القصص القرآني وتربية الوعي التاريخي والأخلاقي',
              'Objectives of Quranic Narratives & Moral Consciousness',
              'Les finalités des récits coraniques et la conscience morale',
              'Doelen van koranische verhalen en moreel bewustzijn',
              'Ziele der koranischen Erzählungen und moralisches Bewusstsein',
              'Kur’an Kıssalarının Maksatları ve Ahlakî Bilinç',
              'Tujuan Kisah-Kisah Al-Qur’an dalam Membangun Kesadaran Moral',
              'Finalità dei racconti coranici e coscienza morale'
            ),
            summary: loc8(
              'بيان أن القصة في القرآن الكريم ليست للتسلية، بل لتثبيت الفؤاد وإرساء السنن الإلهية في نصرة الصبر والعدل.',
              'Explains that Quranic stories are not mere entertainment, but divine lessons affirming moral laws, steadfastness, and justice.',
              'Explique que les récits coraniques enseignent les lois divines de justice et de persévérance.',
              'Legt uit dat koranische verhalen goddelijke wetten van geduld en rechtvaardigheid onderwijzen.',
              'Erklärt, dass koranische Erzählungen göttliche Gesetze der Geduld und Gerechtigkeit lehren.',
              'Kur’an kıssalarının tarihî ibret, kalp tesellisi ve adalet sünnetini öğretme gayesini inceler.',
              'Menjelaskan bahwa kisah Al-Qur’an bertujuan menguatkan hati dan menanamkan sunnatullah tentang kesabaran dan keadilan.',
              'Spiega che i racconti coranici insegnano le leggi divine della giustizia e della pazienza.'
            ),
            bodyAr:
              'يُبيّن الإمام محمد سيد طنطاوي في دراسته للقصص القرآني أن الله تعالى لم يسُق أخبار الأنبياء والأمم السابقة لمجرد التوثيق السردي، بل ليُقرّر سنناً كونية وأخلاقية ثابتة لا تتبدّل: أن الظلم والبغي مآلهما الزوال، وأن الصبر والصدق وإصلاح العمل عاقبتها الفلاح.\n\nلذلك تتنوّع مواضع القصة في السور وفق مقصود كل سورة، فتظهر في موضعٍ لتسلية النبي ﷺ والمؤمنين عند الشدائد، وفي موضعٍ آخر لتقرير التوحيد أو التحذير من الترف والانقسام، مما يجعل القصة القرآنية مدرسةً تربوية متجددة لكل جيل.',
            bodyEn:
              'In his study of Quranic narratives, Imam Tantawi clarifies that the stories of Prophets and earlier nations are not mere chronicles; they establish enduring moral and historical laws: oppression and arrogance inevitably collapse, while patience, integrity, and constructive reform ultimately prevail.\n\nEach narrative emphasis serves the specific thematic goal of its Surah—consoling believers in hardship, affirming pure monotheism, or warning against extravagance and division—turning Quranic stories into a timeless school of moral wisdom.',
            keyRulingsAr: [
              'قراءة قصص الأنبياء في القرآن تُؤخذ منها العبرة العملية والسنن التربوية.',
              'تجنّب الإسرائيليات غير الموثّقة والاكتفاء بما دلّ عليه القرآن والسنّة الصحيحة في شرح القصص.',
              'الثبات على القيم والعدل سنّة إلهية في بقاء الحضارات ونهوض الأمم.',
            ],
            keyRulingsEn: [
              'Quranic narratives should be read for practical moral lessons and historical wisdom.',
              'Unverified extraneous tales (Isra’iliyyat) are avoided in favor of the Quran and authentic Sunnah.',
              'Upholding justice and moral integrity is a divine law for societal resilience.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿لَقَدْ كَانَ فِي قَصَصِهِمْ عِبْرَةٌ لِّأُولِي الْأَلْبَابِ﴾',
              translationEn: '“There was certainly in their stories a lesson for those of understanding.”',
              sourceAr: 'سورة يوسف — الآية ١١١',
              sourceEn: 'Surah Yusuf (12:111)',
            },
            sourceCitationAr: 'القصة في القرآن الكريم — الإمام الأكبر محمد سيد طنطاوي',
            sourceCitationEn: 'Al-Qissah fi al-Quran al-Karim — Grand Imam Muhammad Sayyid Tantawi',
            azharVerificationNoteAr: 'التزام منهجي صارم بتفسير القرآن بالقرآن والسنّة الصحيحة مع تنقية القصص من الإسرائيليات.',
            azharVerificationNoteEn: 'Follows rigorous Azhari methodology interpreting Quranic narratives via Quran and authentic Sunnah.',
            keywords: ['القصص القرآني', 'العبرة', 'السنن الإلهية', 'التفسير', 'الأنبياء'],
          },
        ],
      },
      {
        id: 'tantawi-v2',
        number: 2,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الثاني: أدب الحوار والتعايش الإنساني في الإسلام',
          'Volume 2: Ethics of Dialogue & Human Coexistence',
          'Volume 2 : Éthique du dialogue et coexistence humaine',
          'Deel 2: Ethiek van dialoog en vreedzaam samenleven',
          'Band 2: Ethik des Dialogs und menschliches Zusammenleben',
          '2. Cilt: İslam’da Diyalog Edebi ve Birlikte Yaşama',
          'Jilid 2: Adab Dialog & Hidup Berdampingan secara Damai',
          'Volume 2: Etica del dialogo e convivenza umana'
        ),
        subtitle: loc8(
          'الجدال بالتي هي أحسن، وحسن الإنصات، والتعارف الحضاري',
          'Debating in the best manner, respectful listening, and mutual recognition',
          'Débat courtois, écoute respectueuse et reconnaissance mutuelle',
          'Respectvol debat, luisteren en wederzijdse erkenning',
          'Respektvoller Dialog, Zuhören und gegenseitige Anerkennung',
          'En güzel şekilde tartışma, dinleme adabı ve medenî tanışma',
          'Berdialog dengan cara terbaik, adab mendengar, dan saling mengenal',
          'Dialogo cortese, ascolto rispettoso e reciproca conoscenza'
        ),
        chapters: [
          {
            id: 'tantawi-v2-c1',
            category: 'tazkiyah',
            title: loc8(
              'ضوابط أدب الحوار القرآني وتجنّب المراء والخصومة',
              'Rules of Quranic Dialogue: Truthfulness Without Quarreling',
              'Règles du dialogue coranique : chercher la vérité sans querelle',
              'Regels van koranische dialoog: waarheid zonder twist',
              'Regeln des koranischen Dialogs: Wahrheitssuche ohne Streitlust',
              'Kur’anî Diyalog İlkeleri ve Kısır Tartışmadan Kaçınma',
              'Kaidah Adab Dialog Qurani dan Menjauhi Debat Kusir',
              'Regole del dialogo coranico: verità senza litigiosità'
            ),
            summary: loc8(
              'تأصيل لثمانية آداب نبوية وقرآنية للحوار البنّاء: الإخلاص، والعلم، واللين، والإنصاف، والاعتراف بالحق.',
              'Establishes foundational Quranic principles for constructive dialogue: sincerity, verified knowledge, gentleness, fairness, and accepting truth.',
              'Établit les principes coraniques du dialogue constructif : sincérité, savoir, douceur et équité.',
              'Legt koranische beginselen voor constructieve dialoog vast: oprechtheid, kennis, zachtheid en eerlijkheid.',
              'Vermittelt koranische Prinzipien für konstruktiven Dialog: Aufrichtigkeit, Wissen, Sanftmut und Fairness.',
              'İhlas, ilim, yumuşak üslup ve insaf ekseninde yapıcı diyalog esaslarını ortaya koyar.',
              'Merumuskan kaidah dialog konstruktif: ikhlas, ilmu, kelembutan, keadilan, dan lapang dada menerima kebenaran.',
              'Stabilisce i principi coranici del dialogo costruttivo: sincerità, conoscenza, mitezza ed equità.'
            ),
            bodyAr:
              'وضع الإمام الأكبر محمد سيد طنطاوي في كتابه الشهير «أدب الحوار في الإسلام» دستوراً أخلاقياً شاملاً للمناقشة العلمية والاجتماعية؛ ففرّق بين الحوار المحمود الذي هدفه الوصول إلى الحق وإقناع العقل بالبرهان، وبين المراء والجدال المذموم الذي هدفه الانتصار للنفس والتعالي على الآخرين.\n\nوبيّن أن المحاور المسلم يبدأ بنقاط الاتفاق، ويختار أعذب الألفاظ، ويُنصت لمحاوره دون مقاطعة، ويعترف بالصواب متى ظهر دليله، مستشهداً بحوارات الأنبياء في القرآن الكريم التي جمعت بين رسوخ الحجة ورقيّ الأدب.',
            bodyEn:
              'In his celebrated book “Ethics of Dialogue in Islam,” Grand Imam Tantawi articulated a timeless moral charter for intellectual and social conversation. He distinguished constructive dialogue—aimed at discovering truth through clear proof—from blameworthy disputation driven by ego and hostility.\n\nA principled Muslim interlocutor begins with shared common ground, chooses courteous language, listens attentively without interruption, and graciously accepts truth whenever sound evidence appears—emulating the Prophets’ dialogues in the Quran.',
            keyRulingsAr: [
              'الأصل في الدعوة والحوار هو الحكمة والموعظة الحسنة والجدال بالتي هي أحسن.',
              'لا يجوز التجريح الشخصي أو السخرية عند اختلاف الرأي أو الاجتهاد.',
              'الرجوع إلى الحق عند ظهور دليله فضيلة علمية وأخلاقية رفيعة.',
            ],
            keyRulingsEn: [
              'Calling to Allah and dialogue must be grounded in wisdom, good counsel, and courtesy.',
              'Personal insults and mockery are prohibited in intellectual or everyday disagreements.',
              'Yielding graciously to truth upon seeing clear proof is a mark of noble character.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ﴾',
              translationEn: '“Invite to the way of your Lord with wisdom and good instruction, and argue with them in a way that is best.”',
              sourceAr: 'سورة النحل — الآية ١٢٥',
              sourceEn: 'Surah An-Nahl (16:125)',
            },
            sourceCitationAr: 'أدب الحوار في الإسلام — الإمام الأكبر محمد سيد طنطاوي',
            sourceCitationEn: 'Adab al-Hiwar fi al-Islam — Grand Imam Muhammad Sayyid Tantawi',
            azharVerificationNoteAr: 'مرجع أزهري أساسي في ثقافة الحوار والخطاب الدعوي المنضبط بالخلق القرآني.',
            azharVerificationNoteEn: 'Core Al-Azhar reference for ethical dialogue and balanced Islamic discourse.',
            keywords: ['أدب الحوار', 'الحكمة', 'الجدال بالتي هي أحسن', 'الإنصاف', 'الأخلاق'],
          },
          {
            id: 'tantawi-v2-c2',
            category: 'tazkiyah',
            title: loc8(
              'التعارف والبرُّ والقسط مع جميع الناس',
              'Human Fraternity, Kindness & Justice Toward All People',
              'Fraternité humaine, bonté et équité envers tous',
              'Menselijke verbondenheid, goedheid en rechtvaardigheid voor iedereen',
              'Menschliche Geschwisterlichkeit, Güte und Gerechtigkeit für alle',
              'İnsanlık Kardeşliği, İyilik ve Herkese Adalet',
              'Ta’aruf, Kebajikan, dan Keadilan bagi Seluruh Umat Manusia',
              'Fratellanza umana, benevolenza e giustizia verso tutti'
            ),
            summary: loc8(
              'تقرير الأصل القرآني في كرامة الإنسان والبر والقسط وحسن الجوار والتعاون على الخير المشترك.',
              'Affirms the Quranic foundation of human dignity, kindness, justice, good neighborliness, and cooperation in universal good.',
              'Affirme le principe coranique de dignité humaine, de bonté et de justice envers tous.',
              'Bevestigt het koranische beginsel van menselijke waardigheid, goedheid en rechtvaardigheid.',
              'Bekräftigt das koranische Prinzip der Menschenwürde, Güte und Gerechtigkeit.',
              'İnsan onuru, iyilik, adalet ve hayırda yardımlaşma esaslarını Kur’an ışığında açıklar.',
              'Menegaskan prinsip Qurani tentang kemuliaan manusia, berbuat baik, adil, dan kerja sama kebaikan.',
              'Afferma il principio coranico della dignità umana, della bontà e della giustizia verso tutti.'
            ),
            bodyAr:
              'يؤكّد الإمام محمد سيد طنطاوي أن الإسلام أرسى علاقة المسلم بالناس جميعاً على أسس الكرامة الإنسانية والتعارف والبر والقسط؛ فالاختلاف في اللغات والألوان والمعتقدات واقعٌ بمشيئة الله وحكمته، ولا يُبرّر قط ظلماً أو اعتداءً أو قطيعةً للعدل.\n\nويُبيّن أن الوفاء بالعهود، وإكرام الجار، والإنصاف في القضاء والتجارة، والتعاون على خدمة المجتمع وإغاثة الملهوف من صميم التدين الصحيح الذي يُظهر جمال الإسلام وسماحته للناس كافة.',
            bodyEn:
              'Imam Tantawi emphasizes that Islam establishes human relations upon universal dignity, mutual acquaintance (Ta‘aruf), kindness (Birr), and justice (Qist). Diversity of languages, ethnicities, and beliefs exists by divine wisdom and never justifies injustice or mistreatment.\n\nHonoring commitments, being generous to neighbors, dealing fairly in trade and law, and cooperating to relieve human suffering lie at the heart of authentic piety—reflecting Islam’s beauty and mercy to all.',
            keyRulingsAr: [
              'العدل والبر والإحسان واجبات ثابتة مع المسلم وغير المسلم المسالم.',
              'التكريم الإلهي لبني آدم يوجب صيانة الدماء والأعراض والأموال.',
              'التعاون على المصالح العامة وإغاثة المحتاجين من أعظم أبواب الصدقة الجارية.',
            ],
            keyRulingsEn: [
              'Justice, kindness, and fairness are enduring duties toward all peaceful people.',
              'God-given human dignity requires safeguarding life, honor, and property.',
              'Cooperating for public welfare and relieving those in need is a noble form of charity.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾',
              translationEn: '“Allah does not forbid you from those who do not fight you because of religion and do not expel you from your homes—from being righteous toward them and acting justly toward them. Indeed, Allah loves those who act justly.”',
              sourceAr: 'سورة الممتحنة — الآية ٨',
              sourceEn: 'Surah Al-Mumtahanah (60:8)',
            },
            sourceCitationAr: 'التفسير الوسيط ومقالات الإمام الأكبر في التعايش الإنساني',
            sourceCitationEn: 'Al-Tafsir Al-Wasit & Essays on Coexistence — Grand Imam Tantawi',
            azharVerificationNoteAr: 'متسق تماماً مع وثيقة الأزهر الشريف للأخوة الإنسانية وأصول الفقه الإسلامي.',
            azharVerificationNoteEn: 'Fully aligned with Al-Azhar’s Document on Human Fraternity and classical Islamic jurisprudence.',
            keywords: ['التعارف', 'البر والقسط', 'التعايش', 'الكرامة الإنسانية', 'العدل'],
          },
        ],
      },
      {
        id: 'tantawi-v3',
        number: 3,
        classification: 'fiqh',
        title: loc8(
          'المجلد الثالث: الاجتهاد الفقهي وقضايا الأسرة والمعاملات',
          'Volume 3: Legal Ijtihad, Family & Contemporary Transactions',
          'Volume 3 : Ijtihâd juridique, famille et transactions modernes',
          'Deel 3: Juridische idjtihad, gezin en moderne transacties',
          'Band 3: Rechtsfindung (Idschtihad), Familie und moderne Geschäfte',
          '3. Cilt: Fıkhî İçtihat, Aile ve Çağdaş Muamelat',
          'Jilid 3: Ijtihad Fikih, Keluarga & Muamalah Kontemporer',
          'Volume 3: Ijtihad giuridico, famiglia e transazioni contemporanee'
        ),
        subtitle: loc8(
          'شروط الاجتهاد المنضبط، وحقوق الأسرة، وفقه المعاملات',
          'Conditions of disciplined Ijtihad, family rights, and transaction ethics',
          'Conditions de l’ijtihâd, droits de la famille et éthique financière',
          'Voorwaarden voor idjtihad, gezinsrechten en financiële ethiek',
          'Bedingungen des Idschtihad, Familienrechte und Wirtschaftsethik',
          'İçtihat şartları, aile hakları ve ticaret ahlakı',
          'Syarat ijtihad, hak keluarga, dan etika muamalah',
          'Condizioni dell’ijtihad, diritti familiari ed etica economica'
        ),
        chapters: [
          {
            id: 'tantawi-v3-c1',
            category: 'fiqh',
            title: loc8(
              'ضوابط الاجتهاد الشرعي ومراتب النصوص القطعية والظنية',
              'Principles of Sharia Ijtihad: Definitive Texts vs. Scholarly Discretion',
              'Principes de l’ijtihâd : textes définitifs et champ d’interprétation',
              'Principes van idjtihad: eenduidige teksten versus rechtsvinding',
              'Prinzipien des Idschtihad: Eindeutige Texte vs. Ermessensspielraum',
              'İçtihadın Şartları ve Kat’î-Zannî Nass Ayrımı',
              'Kaidah Ijtihad Syar’i serta Batas Nash Qath’i dan Zhanni',
              'Principi dell’ijtihad: testi definitivi e interpretazione giuridica'
            ),
            summary: loc8(
              'بيان أن الثوابت القطعية في الدين لا تتغيّر، بينما تتجدّد الفروع الاجتهادية بضوابط العلم والاجتهاد الجماعي.',
              'Clarifies that definitive constants of Islam never change, while subsidiary legal matters adapt through qualified, collective scholarship.',
              'Clarifie l’immutabilité des fondements et le renouvellement encadré des questions subsidiaires.',
              'Verduidelijkt dat de fundamenten vaststaan terwijl nieuwe vraagstukken via geleerde idjtihad worden opgelost.',
              'Erklärt die Unveränderlichkeit der Grundlagen neben qualifizierter Rechtsfindung bei neuen Fragen.',
              'Dinin sabiteleri değişmezken yeni meselelerde ehil ve kollektif içtihadın önemini vurgular.',
              'Menegaskan bahwa prinsip qath’i tetap abadi, sedangkan cabang fikih berkembang melalui ijtihad kolektif.',
              'Chiarisce l’immutabilità dei fondamenti e il ruolo dell’ijtihad qualificato nelle nuove questioni.'
            ),
            bodyAr:
              'يُفصّل الإمام محمد سيد طنطاوي في «الاجتهاد في الأحكام الشرعية» بين نوعين من الأحكام: ثوابت قطعية الثبوت والدلالة كالعقائد وأركان الإسلام والمحرّمات المعلومة من الدين بالضرورة، وهذه لا مجال فيها للتبديل؛ وبين فروع اجتهادية ومستجدات عصرية يُعمل فيها القياس والمصلحة المعتبرة ومقاصد الشريعة.\n\nويُشدّد على أن الاجتهاد في القضايا العامة والطبية والمالية المعاصرة ينبغي أن يكون «اجتهاداً جماعياً» داخل المجامع الفقهية وهيئة كبار العلماء ومجمع البحوث الإسلامية، ليجمع بين علم الفقهاء وخبرة المتخصصين في الطب والاقتصاد.',
            bodyEn:
              'In “Ijtihad in Islamic Legal Rulings,” Imam Tantawi distinguishes between definitive constants—core creed, pillars of worship, and explicit prohibitions—which remain immutable, and newly arising subsidiary matters resolved through disciplined analogy (Qiyas), recognized public interest, and Sharia objectives.\n\nHe stresses that modern medical, financial, and civic questions require collective Ijtihad within institutions such as Al-Azhar’s Islamic Research Academy and global Fiqh councils, uniting jurists with domain experts in medicine and economics.',
            keyRulingsAr: [
              'لا اجتهاد مع النص الصريح القطعي الثبوت والدلالة.',
              'الاجتهاد الجماعي في المجامع الفقهية أضبط وأوثق في النوازل المعاصرة.',
              'الاختلاف المعتبر بين المذاهب الأربعة سعةٌ ورحمةٌ لا سببٌ للفرقة.',
            ],
            keyRulingsEn: [
              'There is no speculative override of clear, definitive Quranic or authentic Sunnah texts.',
              'Collective Ijtihad in scholarly academies provides the most reliable guidance on modern issues.',
              'Recognized differences among the four Sunni schools are a source of breadth and mercy, not division.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ.»',
              translationEn: '“When a judge exercises qualified legal effort (Ijtihad) and reaches the correct ruling, he receives two rewards; and if he errs after sincere effort, he receives one reward.”',
              sourceAr: 'صحيح البخاري (٧٣٥٢) وصحيح مسلم (١٧١٦)',
              sourceEn: 'Sahih al-Bukhari (7352) & Sahih Muslim (1716)',
            },
            sourceCitationAr: 'الاجتهاد في الأحكام الشرعية — الإمام الأكبر محمد سيد طنطاوي',
            sourceCitationEn: 'Al-Ijtihad fi al-Ahkam al-Shar‘iyyah — Grand Imam Tantawi',
            azharVerificationNoteAr: 'متوافق مع مقررات مجمع البحوث الإسلامية بالأزهر الشريف ومجامع الفقه الإسلامي.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar’s Islamic Research Academy and international Fiqh academies.',
            keywords: ['الاجتهاد', 'المجامع الفقهية', 'الثوابت والمتغيرات', 'أصول الفقه', 'النوازل'],
          },
          {
            id: 'tantawi-v3-c2',
            category: 'fiqh',
            title: loc8(
              'الحقوق الأسرية وبرّ الوالدين والإنصاف في المعاملات',
              'Family Rights, Filial Piety & Fairness in Transactions',
              'Droits familiaux, piété filiale et équité dans les échanges',
              'Gezinsrechten, zorg voor ouders en eerlijkheid in handel',
              'Familienrechte, Ehrung der Eltern und Fairness im Handel',
              'Aile Hakları, Anne-Baba Saygısı ve Muamelatta Dürüstlük',
              'Hak Keluarga, Berbakti kepada Orang Tua & Keadilan Muamalah',
              'Diritti familiari, rispetto dei genitori ed equità negli scambi'
            ),
            summary: loc8(
              'عرض لأسس استقرار البيت المسلم، وتكريم المرأة والوالدين، والصدق والشفافية في العقود والأمانات.',
              'Outlines foundations of a serene Muslim household, honoring parents and women’s rights, and transparency in contracts and financial trusts.',
              'Expose les bases d’un foyer équilibré, le respect des parents et l’honnêteté contractuelle.',
              'Schetst de basis van een stabiel gezin, respect voor ouders en transparantie in contracten.',
              'Zeigt Grundlagen einer stabilen Familie, Achtung der Eltern und Ehrlichkeit in Verträgen.',
              'Huzurlu aile, anne-babaya iyilik, kadın hakları ve sözleşmelerde şeffaflık esasları.',
              'Memaparkan fondasi rumah tangga sakinah, bakti kepada orang tua, dan kejujuran dalam akad.',
              'Presenta le basi della serenità familiare, il rispetto dei genitori e la trasparenza contrattuale.'
            ),
            bodyAr:
              'يُولي الإمام محمد سيد طنطاوي في مؤلفاته وفتاواه عنايةً خاصة بالأسرة بوصفها نواة المجتمع؛ فيبيّن أن الزواج ميثاق غليظ يقوم على المودة والرحمة والشورى، وأن للمرأة ذمتها المالية المستقلة وحقها في التعليم والميراث وحسن العشرة.\n\nكما يُحذّر من أكل أموال الناس بالباطل أو التحايل على المواريث أو الغش في التجارة، مؤكداً أن الأمانة في البيع والشراء والعمل الوظيفي عبادةٌ يُسأل عنها المسلم يوم القيامة كما يُسأل عن صلاته وصيامه.',
            bodyEn:
              'Across his commentaries and fatawa, Imam Tantawi gives central attention to the family as society’s cornerstone: marriage is a solemn covenant anchored in affection, mercy, and mutual consultation, while Islam secures women’s independent financial ownership, education, inheritance, and dignified treatment.\n\nHe strongly warns against wrongful consumption of wealth, depriving heirs of rightful inheritance, or commercial deceit—reminding believers that honesty in contracts and professional work is an act of worship for which one is accountable before Allah.',
            keyRulingsAr: [
              'حرم الإسلام حرمان الإناث أو أي وارث من نصيبه الشرعي الذي فرضه الله في كتابه.',
              'الصدق والبيان والوفاء بالعقود من أصول الفقه الإسلامي في المعاملات.',
              'برّ الوالدين وصلة الرحم والإحسان إلى الزوجة والأبناء من أرجى أسباب البركة في الرزق والعمر.',
            ],
            keyRulingsEn: [
              'Islam strictly forbids depriving daughters or any rightful heir of their Quranically fixed share.',
              'Truthfulness, full disclosure, and honoring contracts are core rules of Islamic commerce.',
              'Honoring parents, upholding family ties, and kindness at home bring lasting blessing.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾',
              translationEn: '“O you who believe, fulfill all contracts and obligations.”',
              sourceAr: 'سورة المائدة — الآية ١',
              sourceEn: 'Surah Al-Ma’idah (5:1)',
            },
            sourceCitationAr: 'التفسير الوسيط وفتاوى دار الإفتاء المصرية — الإمام الأكبر محمد سيد طنطاوي',
            sourceCitationEn: 'Al-Tafsir Al-Wasit & Dar al-Ifta Fatawa — Grand Imam Tantawi',
            azharVerificationNoteAr: 'متوافق تماماً مع أحكام دار الإفتاء المصرية ومجمع البحوث الإسلامية بالأزهر الشريف.',
            azharVerificationNoteEn: 'Fully aligned with Dar al-Ifta al-Misriyyah and Al-Azhar’s Islamic Research Academy.',
            keywords: ['الأسرة', 'المواريث', 'العقود', 'بر الوالدين', 'المعاملات'],
          },
        ],
      },
    ],
  },
];
