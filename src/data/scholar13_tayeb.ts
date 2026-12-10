import type { ScholarEncyclopedia } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

/**
 * 13th Grand Scholar Encyclopedia:
 * His Eminence the Grand Imam Prof. Dr. Ahmed Al-Tayeb (Sheikh of Al-Azhar Al-Sharif).
 * Ordered at the forefront (order: 0) as the Grand Imam of Al-Azhar Al-Sharif.
 */
export const SCHOLAR_13_TAYEB: ScholarEncyclopedia[] = [
  {
    id: 'ahmed-el-tayeb',
    order: 0,
    monogramAr: 'ط',
    monogramLatin: 'AT',
    name: loc8(
      'فضيلة الإمام الأكبر أ.د. أحمد الطيب',
      'Grand Imam Prof. Dr. Ahmed Al-Tayeb',
      'Grand Imam Prof. Dr. Ahmed Al-Tayeb',
      'Grootimam Prof. dr. Ahmed Al-Tayeb',
      'Großimam Prof. Dr. Ahmed Al-Tayeb',
      'Büyük İmam Prof. Dr. Ahmed et-Tayyib',
      'Imam Besar Prof. Dr. Ahmad Ath-Thayyib',
      'Grande Imam Prof. Dr. Ahmed Al-Tayeb'
    ),
    shortName: loc8(
      'الإمام الأكبر أحمد الطيب',
      'Grand Imam Al-Tayeb',
      'Grand Imam Al-Tayeb',
      'Grootimam Al-Tayeb',
      'Großimam Al-Tayeb',
      'Büyük İmam et-Tayyib',
      'Imam Besar Ath-Thayyib',
      'Grande Imam Al-Tayeb'
    ),
    epithet: loc8(
      'شيخ الأزهر الشريف · رئيس مجلس حكماء المسلمين وأستاذ العقيدة والفلسفة',
      'Grand Imam of Al-Azhar Al-Sharif · Chairman of the Muslim Council of Elders & Professor of Creed & Philosophy',
      'Grand Imam d’Al-Azhar · Président du Conseil des Sages Musulmans',
      'Grootimam van Al-Azhar · Voorzitter van de Raad van Moslimwijzen',
      'Großimam von Al-Azhar · Professor für Glaubenslehre und Philosophie',
      'El-Ezher Şeyhi · Akaid ve İslam Felsefesi Profesörü',
      'Syekh Al-Azhar Al-Syarif · Guru Besar Akidah dan Filsafat Islam',
      'Grande Imam di Al-Azhar · Professore di Teologia e Filosofia Islamica'
    ),
    eraAr: 'وُلد ١٣٦٥ هـ / ١٩٤٦ م · شيخ الأزهر الشريف',
    eraEn: 'Born 1946 CE / 1365 AH · Grand Imam of Al-Azhar',
    primaryCategory: 'aqidah',
    categories: ['aqidah', 'fiqh', 'tazkiyah', 'hadith-seerah'],
    azharAccreditation: loc8(
      'فضيلة الإمام الأكبر شيخ الأزهر الشريف منذ عام ٢٠١٠م، ومفتي الديار المصرية الأسبق، ورئيس جامعة الأزهر الأسبق، ورئيس هيئة كبار العلماء بالأزهر الشريف؛ يمثّل المرجعية العلمية العليا للمنهج الأزهري الوسطي في العالم الإسلامي.',
      'Grand Imam of Al-Azhar Al-Sharif since 2010, former Grand Mufti of Egypt, former President of Al-Azhar University, and Chairman of the Council of Senior Scholars of Al-Azhar.',
      'Grand Imam d’Al-Azhar depuis 2010, ancien Grand Mufti d’Égypte et président du Conseil des Grands Savants d’Al-Azhar.',
      'Grootimam van Al-Azhar sinds 2010, voormalig Grootmoefti van Egypte en voorzitter van de Raad van Grote Geleerden.',
      'Großimam von Al-Azhar seit 2010, ehemaliger Großmufti Ägyptens und Vorsitzender des Rats der Hohen Gelehrten.',
      '2010’dan beri El-Ezher Şeyhi, eski Mısır Başmüftüsü ve El-Ezher Büyük Âlimler Heyeti Başkanı.',
      'Syekh Al-Azhar sejak 2010, mantan Mufti Agung Mesir, dan Ketua Dewan Ulama Senior Al-Azhar.',
      'Grande Imam di Al-Azhar dal 2010, già Gran Mufti d’Egitto e presidente del Consiglio dei Grandi Sapienti.'
    ),
    fatwaAlignmentNote: loc8(
      'جميع التأصيلات العقدية والفقهية والفتاوى المختارة مستمدة من مؤلفات فضيلة الإمام الأكبر وبيانات هيئة كبار العلماء بالأزهر الشريف ووثيقة الأخوة الإنسانية.',
      'All creedal, legal, and ethical entries reflect the published scholarship of the Grand Imam and the resolutions of Al-Azhar’s Council of Senior Scholars.',
      'Tous les textes s’appuient sur les ouvrages du Grand Imam et les résolutions du Conseil des Savants d’Al-Azhar.',
      'Alle teksten zijn gebaseerd op de werken van de Grootimam en de besluiten van Al-Azhar.',
      'Alle Inhalte stützen sich auf die Werke des Großimams und die Beschlüsse von Al-Azhar.',
      'Tüm metinler Büyük İmam’ın eserleri ve El-Ezher Büyük Âlimler Heyeti kararlarına dayanır.',
      'Seluruh materi merujuk pada karya Imam Besar dan keputusan Dewan Ulama Senior Al-Azhar.',
      'Tutti i contenuti si basano sulle opere del Grande Imam e sulle risoluzioni di Al-Azhar.'
    ),
    biography: loc8(
      'وُلد فضيلة الإمام الأكبر أ.د. أحمد محمد أحمد الطيب في القرنة بالأقصر سنة ١٩٤٦م، ونشأ في أسرة علمية عريقة، وحفظ القرآن الكريم وتدرّج في الأزهر حتى نال الدكتوراه في العقيدة والفلسفة من جامعة الأزهر ودرس بجامعة السوربون بباريس. تولّى إفتاء الديار المصرية ثم رئاسة جامعة الأزهر، واختير شيخاً للأزهر الشريف عام ٢٠١٠م، وقاد مبادرات عالمية كبرى لترسيخ الوسطية وحوار الأديان والدفاع عن التراث والسنة النبوية والأسرة.',
      'Born in Qurna, Luxor in 1946, Prof. Dr. Ahmed Al-Tayeb memorized the Quran in childhood, earned his doctorate in Islamic Creed and Philosophy from Al-Azhar University, and conducted doctoral research at the Sorbonne in Paris. After serving as Grand Mufti of Egypt and President of Al-Azhar University, he became Grand Imam of Al-Azhar in 2010, leading global initiatives for moderation, human fraternity, family integrity, and scholarly defense of the Prophetic Sunnah.',
      'Né à Louxor en 1946, le Prof. Dr. Ahmed Al-Tayeb a été Grand Mufti d’Égypte et président de l’Université Al-Azhar avant de devenir Grand Imam en 2010, portant la voix de la modération et de la fraternité humaine.',
      'Prof. dr. Ahmed Al-Tayeb, geboren in 1946 in Luxor, diende als Grootmoefti van Egypte en Rector van Al-Azhar voordat hij in 2010 Grootimam werd, met een sterke focus op gematigdheid en menselijke broederschap.',
      'Prof. Dr. Ahmed Al-Tayeb, 1946 in Luxor geboren, wirkte als Großmufti Ägyptens und Präsident der Al-Azhar-Universität, bevor er 2010 Großimam wurde und weltweite Initiativen für Maßhaltung und Geschwisterlichkeit prägte.',
      '1946’da Luksor’da doğan Prof. Dr. Ahmed et-Tayyib, Mısır Başmüftülüğü ve El-Ezher Üniversitesi Rektörlüğü görevlerinin ardından 2010’da El-Ezher Şeyhi olmuş, itidal ve insan kardeşliği çalışmalarını yönetmiştir.',
      'Lahir di Luxor pada 1946, Prof. Dr. Ahmad Ath-Thayyib pernah menjabat Mufti Agung Mesir dan Rektor Universitas Al-Azhar sebelum menjadi Syekh Al-Azhar pada 2010, memelopori moderasi dan persaudaraan kemanusiaan.',
      'Nato a Luxor nel 1946, il Prof. Dr. Ahmed Al-Tayeb è stato Gran Mufti d’Egitto e Rettore di Al-Azhar prima di divenire Grande Imam nel 2010, promuovendo equilibrio e fratellanza umana.'
    ),
    signatureQuoteAr: '«الإسلام دين الرحمة والتعارف والسلام، والمنهج الأزهري الوسطي يجمع بين ثوابت الوحي ورحابة العقل وخدمة الإنسان.»',
    signatureQuoteEn: '“Islam is a faith of mercy, mutual acquaintance, and peace; Al-Azhar’s balanced methodology unites scriptural constancy with rational clarity and service to humanity.”',
    landmarkWorksAr: [
      'القول الطيب (موسوعة الفكر الوسطي والعقيدة — أجزاء متعددة)',
      'الحديث النبوي الشريف ومكانته في التشريع الإسلامي',
      'التراث والتجديد: مناقشات وردود',
      'حديث في العلل والمقاصد والوسطية',
      'مقومات الإسلام ووثيقة الأخوة الإنسانية',
    ],
    landmarkWorksEn: [
      'Al-Qawl al-Tayyib (Encyclopedia of Balanced Islamic Thought & Creed)',
      'The Prophetic Sunnah and Its Authority in Islamic Law',
      'Heritage and Renewal (Al-Turath wal-Tajdid)',
      'Discourses on Legal Wisdom, Objectives & Moderation',
      'Foundations of Islam & The Document on Human Fraternity',
    ],
    volumes: [
      {
        id: 'tayeb-v1',
        number: 1,
        classification: 'aqidah',
        title: loc8(
          'المجلد الأول: العقيدة الأشعرية الوسطية والتراث والتجديد',
          'Volume 1: Balanced Sunni Creed, Heritage & Renewal',
          'Volume 1 : Croyance équilibrée, patrimoine et renouveau',
          'Deel 1: Evenwichtige geloofsleer, erfgoed en vernieuwing',
          'Band 1: Ausgewogene Glaubenslehre, Erbe und Erneuerung',
          '1. Cilt: Mutedil Ehl-i Sünnet Akaidi, Miras ve Tecdit',
          'Jilid 1: Akidah Wasathiyah, Khazanah Turats & Pembaruan',
          'Volume 1: Credo equilibrato, eredità e rinnovamento'
        ),
        subtitle: loc8(
          'ضوابط منهج أهل السنّة والجماعة والأزهر الشريف في الجمع بين النقل الصحيح والعقل السليم',
          'How Al-Azhar’s Sunni Ash‘ari-Maturidi methodology harmonizes authentic revelation with sound reason',
          'Comment Al-Azhar harmonise la révélation authentique et la raison saine',
          'Hoe Al-Azhar authentieke openbaring en gezond verstand verenigt',
          'Wie Al-Azhar authentische Offenbarung und gesunde Vernunft verbindet',
          'El-Ezher metodolojisinin sahih nakil ile selim aklı uzlaştırması',
          'Harmonisasi wahyu sahih dan akal sehat dalam manhaj Al-Azhar',
          'Come Al-Azhar armonizza rivelazione autentica e retta ragione'
        ),
        chapters: [
          {
            id: 'tayeb-v1-c1',
            category: 'aqidah',
            title: loc8(
              'منهج أهل السنّة والأزهر في العصمة من التكفير والتشدّد',
              'Al-Azhar’s Sunni Creed: Guarding the Ummah from Takfir & Extremism',
              'La doctrine d’Al-Azhar contre l’anathème (Takfîr) et l’extrémisme',
              'De leer van Al-Azhar tegen takfir en extremisme',
              'Die Lehre von Al-Azhar gegen Takfir und Extremismus',
              'El-Ezher’in Tekfir ve Aşırılıktan Koruyan Ehl-i Sünnet Çizgisi',
              'Manhaj Al-Azhar Menjaga Umat dari Takfir dan Ekstremisme',
              'La dottrina di Al-Azhar contro il takfir e l’estremismo'
            ),
            summary: loc8(
              'لماذا شكّل المنهج الأشعري الماتريدي صمّام أمانٍ للأمة على مدى ألف عام بتحريم تكفير أهل القبلة والجمع بين الأدلة.',
              'Why mainstream Sunni Ash‘ari-Maturidi theology preserved unity for over a millennium by prohibiting excommunication of people of the Qiblah.',
              'Pourquoi la théologie sunnite classique a préservé l’unité en interdisant d’excommunier les gens de la Qibla.',
              'Waarom de klassieke soennitische theologie de eenheid bewaarde door takfir op moslims te verbieden.',
              'Warum die klassische sunnitische Theologie die Einheit bewahrte, indem sie Takfir verbot.',
              'Ehl-i Sünnet kelam geleneğinin Ehl-i Kıbleyi tekfir etmeme ilkesiyle ümmet birliğini koruması.',
              'Mengapa teologi Ahlussunnah menjaga persatuan umat dengan melarang pengkafiran ahli kiblat.',
              'Perché la teologia sunnita classica ha preservato l’unità vietando la scomunica dei credenti.'
            ),
            bodyAr:
              'يوضّح فضيلة الإمام الأكبر أ.د. أحمد الطيب أن سرّ بقاء الأزهر الشريف حصناً للوسطية لأكثر من ألف عام يعود إلى تبنّيه ثلاثية العلم السني الأصيل: العقيدة الأشعرية الماتريدية في التوحيد والتنزيه، والمذاهب الفقهية الأربعة المتبوعة في الفقه، والتزكية السنية المنضبطة بالكتاب والسنّة في الأخلاق والسلوك.\n\nويركّز فضيلته على قاعدة الإمام أبي الحسن الأشعري الخالدة: «لا نُكفّر أحداً من أهل القبلة بذنبٍ ما لم يستحلّه»، مبيّناً أن الجماعات المتطرفة إنما وقعت في الفتن لأنها تسرّعت في استباحة التكفير وانتزعت النصوص من سياقاتها ومن ضوابط أصول الفقه واللغة العربية.',
            bodyEn:
              'Grand Imam Prof. Dr. Ahmed Al-Tayeb explains that Al-Azhar’s thousand-year stability rests upon the classical Sunni triad: balanced Ash‘ari-Maturidi creed, the four recognized schools of jurisprudence, and scripturally disciplined spiritual ethics.\n\nHe emphasizes Imam Al-Ash‘ari’s foundational principle—“We do not declare any believer of the Qiblah outside the faith on account of sin”—showing that modern extremism stems from reckless excommunication (takfir) and severing verses from Arabic linguistics and legal methodology.',
            keyRulingsAr: [
              'لا يجوز تكفير أحدٍ من أهل القبلة بذنبٍ أو خلافٍ فقهي؛ فحفظ دماء المسلمين وأعراضهم أصلٌ قطعي.',
              'العقل السليم لا يتعارض مع النقل الصحيح، وكل شبهة تُعالج بالجمع العلمي بين النصوص ومقاصدها.',
              'التعدّد المذهبي في الفروع رحمة وتيسير، وليس سبباً للتفرّق أو التعصّب.',
            ],
            keyRulingsEn: [
              'Excommunicating Muslims over sins or juristic disagreements is strictly forbidden.',
              'Sound reason never contradicts authentic revelation; apparent tensions are resolved through holistic scholarship.',
              'Recognized juristic diversity is a mercy and source of ease, never division.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ﴾',
              translationEn: '“Thus We have made you a justly balanced nation so that you may be witnesses over humanity.”',
              sourceAr: 'سورة البقرة: ١٤٣',
              sourceEn: 'Surah Al-Baqarah 2:143',
            },
            sourceCitationAr: 'القول الطيب (ج١) · مناهج الأزهر الشريف في العقيدة والوسطية',
            sourceCitationEn: 'Al-Qawl al-Tayyib (Vol. 1) · Al-Azhar Curricula on Creed & Moderation',
            azharVerificationNoteAr: 'معتمد وفق منهج هيئة كبار العلماء بالأزهر الشريف',
            azharVerificationNoteEn: 'Verified per Al-Azhar Council of Senior Scholars methodology',
            keywords: ['احمد الطيب', 'شيخ الازهر', 'الوسطية', 'الاشاعرة', 'التكفير', 'العقيدة', 'الازهر'],
          },
          {
            id: 'tayeb-v1-c2',
            category: 'aqidah',
            title: loc8(
              'التراث والتجديد: كيف نُجدّد الخطاب الديني دون هدم الثوابت؟',
              'Heritage & Renewal: Renewing Islamic Discourse While Guarding Constants',
              'Patrimoine et renouveau : renouveler sans détruire les constantes',
              'Erfgoed en vernieuwing zonder de fundamenten aan te tasten',
              'Erbe und Erneuerung ohne Aufgabe der Grundfesten',
              'Miras ve Tecdit: Sabiteleri Koruyarak Dini Söylemi Yenilemek',
              'Turats dan Tajdid: Pembaruan Tanpa Meruntuhkan Prinsip Pokok',
              'Eredità e rinnovamento: rinnovare custodendo le costanti'
            ),
            summary: loc8(
              'التمييز الدقيق بين الثوابت القطعية الخالدة وبين الاجتهادات البشرية المتغيرة بتغير الزمان والمكان.',
              'Distinguishing immutable scriptural constants from human juristic rulings that adapt to time and context.',
              'Distinguer les constantes scripturaires immuables des avis juridiques contextuels.',
              'Onderscheid tussen onveranderlijke grondbeginselen en tijdsgebonden rechtsvinding.',
              'Unterscheidung zwischen unveränderlichen Grundsätzen und zeitgebundenem Idschtihad.',
              'Değişmez katî sabiteler ile zamana göre yenilenen içtihatların ayrımı.',
              'Membedakan prinsip qath’i yang tetap dari ijtihad fikih yang dinamis.',
              'Distinguere le costanti immutabili dalle valutazioni giuridiche contestuali.'
            ),
            bodyAr:
              'يُرسّخ فضيلة الإمام الأكبر قاعدةً منهجيةً حاسمة في كتابه «التراث والتجديد»: التجديد في الإسلام ليس هَدْماً للتراث ولا قطيعةً مع أئمة السلف، كما أن الحفاظ على التراث ليس جموداً على مسائل تغيّرت أعرافها وعللها.\n\nفالإسلام فيه «ثوابت قطعية» في العقيدة وأركان العبادات وأصول الأخلاق لا تقبل التبديل، وفيه «متغيرات اجتهادية» رحبة تتسع لمستجدات الطب والاقتصاد والمعاملات الدولية والذكاء الاصطناعي عبر الاجتهاد الجماعي المنضبط في المجامع الفقهية المعتبرة.',
            bodyEn:
              'In "Al-Turath wal-Tajdid", Grand Imam Al-Tayeb sets a decisive principle: genuine renewal (tajdid) never dismantles Islamic heritage, just as honoring heritage never means freezing rulings whose social causes have shifted.\n\nIslam balances immutable scriptural constants (creed, core worship, universal morals) with flexible juristic reasoning capable of addressing modern medicine, finance, citizenship, and technology through collective scholarly ijtihad.',
            keyRulingsAr: [
              'التجديد الحقيقي ينبع من داخل أصول الفقه ومقاصد الشريعة على يد العلماء المتخصصين لا الأدعياء.',
              'لا يُنكَر تغيّر الفتوى المبنيّة على العرف والمصلحة بتغيّر الزمان والمكان، مع ثبات القطعيات.',
              'التراث الإسلامي كنزٌ إنساني وعلمي يُقرأ قراءةً ناقدةً واعية لا تقديساً أعمى ولا هدماً عابثاً.',
            ],
            keyRulingsEn: [
              'Authentic renewal operates from within Usul al-Fiqh by qualified jurists.',
              'Custom-based fatwas legitimately adapt across eras while scriptural constants remain unchanged.',
              'Islamic heritage deserves informed critical engagement—neither blind stagnation nor reckless dismissal.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إنَّ اللهَ يبعثُ لهذه الأُمَّةِ على رأسِ كلِّ مائةِ سنةٍ مَن يُجدِّدُ لها دينَها»',
              translationEn: '“Indeed, Allah sends to this Ummah at the head of every century one who renews its religion for it.”',
              sourceAr: 'سنن أبي داود: ٤٢٩١ (صحيح)',
              sourceEn: 'Sunan Abi Dawud 4291 (Authentic)',
            },
            sourceCitationAr: 'التراث والتجديد: مناقشات وردود · أ.د. أحمد الطيب',
            sourceCitationEn: 'Al-Turath wal-Tajdid · Prof. Dr. Ahmed Al-Tayeb',
            azharVerificationNoteAr: 'معتمد من مجمع البحوث الإسلامية بالأزهر الشريف',
            azharVerificationNoteEn: 'Verified by the Islamic Research Academy, Al-Azhar',
            keywords: ['التراث', 'التجديد', 'تجديد الخطاب الديني', 'الثوابت', 'الاجتهاد الجماعي', 'احمد الطيب'],
          },
        ],
      },
      {
        id: 'tayeb-v2',
        number: 2,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الثاني: الأخوة الإنسانية والسلام والأسرة والمواطنة',
          'Volume 2: Human Fraternity, Peace, Citizenship & Family Ethics',
          'Volume 2 : Fraternité humaine, paix, citoyenneté et famille',
          'Deel 2: Menselijke broederschap, vrede, burgerschap en gezin',
          'Band 2: Geschwisterlichkeit, Frieden, Bürgerschaft und Familie',
          '2. Cilt: İnsan Kardeşliği, Barış, Vatandaşlık ve Aile Ahlakı',
          'Jilid 2: Persaudaraan Kemanusiaan, Perdamaian & Keluarga',
          'Volume 2: Fratellanza umana, pace, cittadinanza e famiglia'
        ),
        subtitle: loc8(
          'تأصيل التعارف الإنساني والمواطنة الكاملة وحفظ كرامة المرأة والأسرة من هدي القرآن الكريم',
          'Quranic foundations of human coexistence, equal citizenship, and honoring women and family',
          'Fondements coraniques de la coexistence, de la citoyenneté et de la famille',
          'Koranische grondslagen van samenleven, burgerschap en gezinswaarden',
          'Koranische Grundlagen des friedlichen Zusammenlebens und der Familie',
          'Kur’an ışığında barış içinde bir arada yaşama, vatandaşlık ve aile hukuku',
          'Fondasi Al-Qur’an tentang toleransi, kewarganegaraan, dan kehormatan keluarga',
          'Fondamenti coranici di convivenza, cittadinanza e dignità familiare'
        ),
        chapters: [
          {
            id: 'tayeb-v2-c1',
            category: 'tazkiyah',
            title: loc8(
              'فقه السلام والتعارف ووثيقة الأخوة الإنسانية في ضوء القرآن',
              'Peace, Mutual Acquaintance & Human Fraternity in Light of the Quran',
              'Paix, connaissance mutuelle et fraternité humaine selon le Coran',
              'Vrede, wederzijds begrip en menselijke broederschap in de Koran',
              'Frieden, gegenseitiges Kennenlernen und Geschwisterlichkeit im Koran',
              'Kur’an Işığında Barış, Tanışma ve İnsan Kardeşliği Belgesi',
              'Fikih Perdamaian dan Piagam Persaudaraan Kemanusiaan',
              'Pace, conoscenza reciproca e fratellanza umana nel Corano'
            ),
            summary: loc8(
              'البرهان القرآني على أن الأصل في العلاقة بين البشر هو السلام والتعارف والتعاون على البر لا الصدام.',
              'Quranic proof that peace, mutual acquaintance, and ethical cooperation—not clash—form the norm among nations.',
              'Preuve coranique que la paix et la connaissance mutuelle sont la norme entre les peuples.',
              'Koranisch bewijs dat vrede en wederzijds begrip de norm vormen tussen volkeren.',
              'Koranischer Nachweis, dass Frieden und Verständigung die Grundregel zwischen Völkern sind.',
              'İnsanlar arasındaki temel ilişkinin çatışma değil barış ve tanışma olduğunun Kur’anî delilleri.',
              'Dalil Al-Qur’an bahwa perdamaian dan saling mengenal adalah prinsip hubungan antarmanusia.',
              'Prova coranica che pace e cooperazione sono la norma fra i popoli.'
            ),
            bodyAr:
              'يُبرهن فضيلة الإمام الأكبر أ.د. أحمد الطيب بالأدلة القرآنية القطعية أن الاختلاف بين البشر في اللغات والأديان والثقافات سُنّةٌ إلهيةٌ مقصودة للتعارف والتكامل ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا﴾، وأن الأصل في علاقة المسلم بالناس كافة هو البِرّ والقسط والإحسان لمن لم يُقاتِل.\n\nوقد تُوّج هذا التأصيل الأزهري بـ«وثيقة الأخوة الإنسانية» و«وثيقة الأزهر للمواطنة والعيش المشترك»، التي أرست مفهوم «المواطنة الكاملة» المتساوية في الحقوق والواجبات اقتداءً بصحيفة المدينة التي وضعها النبي ﷺ.',
            bodyEn:
              'Grand Imam Al-Tayeb demonstrates from explicit Quranic verses that human diversity in language, culture, and belief is divinely intended for mutual acquaintance and ethical cooperation, not conflict. Kindness and justice toward all peaceful neighbors are an explicit Quranic command (60:8).\n\nRooted in the Prophet’s Constitution of Madinah, Al-Azhar’s Citizenship Declaration and the Document on Human Fraternity affirm full, equal citizenship and shared moral responsibility to defend the vulnerable and protect religious freedom.',
            keyRulingsAr: [
              'الأصل في علاقة المسلمين بغيرهم هو السلم والبرّ والقسط ما لم يقع عدوان.',
              'التعدّد الديني والثقافي سُنّة إلهية لا يجوز معها الإكراه في الدين ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾.',
              'المواطنة المتساوية في الحقوق والواجبات أصلٌ شرعي أسّسته صحيفة المدينة المنورة.',
            ],
            keyRulingsEn: [
              'Peace, fairness, and kindness are the Islamic baseline toward all peaceful people.',
              'Compulsion in religion is strictly forbidden by the Quran (2:256).',
              'Equal citizenship derives directly from the Prophetic Charter of Madinah.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾',
              translationEn: '“Allah does not forbid you from showing kindness and dealing justly with those who do not fight you over religion nor expel you from your homes.”',
              sourceAr: 'سورة الممتحنة: ٨ · سورة الحجرات: ١٣',
              sourceEn: 'Surah Al-Mumtahanah 60:8 · Surah Al-Hujurat 49:13',
            },
            sourceCitationAr: 'وثيقة الأزهر للمواطنة والعيش المشترك · وثيقة الأخوة الإنسانية',
            sourceCitationEn: 'Al-Azhar Citizenship Declaration · Document on Human Fraternity',
            azharVerificationNoteAr: 'معتمد وفق وثائق الأزهر الشريف وهيئة كبار العلماء',
            azharVerificationNoteEn: 'Verified per official Al-Azhar Declarations',
            keywords: ['الأخوة الإنسانية', 'التعايش', 'السلام', 'المواطنة', 'البر والقسط', 'احمد الطيب'],
          },
          {
            id: 'tayeb-v2-c2',
            category: 'fiqh',
            title: loc8(
              'تكريم المرأة وحماية الأسرة والمودة والرحمة في فكر الإمام الأكبر',
              'Honoring Women & Protecting the Family in Grand Imam Al-Tayeb’s Thought',
              'La dignité de la femme et la protection de la famille',
              'Eerbied voor de vrouw en bescherming van het gezin',
              'Würde der Frau und Schutz der Familie',
              'Büyük İmam’ın Düşüncesinde Kadının Saygınlığı ve Ailenin Korunması',
              'Memuliakan Perempuan dan Menjaga Ketahanan Keluarga',
              'Dignità della donna e tutela della famiglia'
            ),
            summary: loc8(
              'تصحيح المفاهيم المغلوطة حول القوامة والميراث والطلاق والعشرة الزوجية بأدلة القرآن والهدي النبوي.',
              'Correcting misconceptions around marital responsibility, inheritance, and family harmony through Quranic and Prophetic guidance.',
              'Corriger les idées reçues sur la responsabilité conjugale et les droits des femmes.',
              'Misvattingen over huwelijksverantwoordelijkheid en vrouwenrechten helder rechtzetten.',
              'Klärung von Missverständnissen über Familienverantwortung und Frauenrechte.',
              'Aile sorumluluğu, miras ve eşler arası merhamet hakkındaki yanlış algıların düzeltilmesi.',
              'Meluruskan salah paham tentang qiwamah, waris, dan kasih sayang keluarga.',
              'Chiarire i malintesi su responsabilità familiare e diritti della donna.'
            ),
            bodyAr:
              'خَصَّ فضيلة الإمام الأكبر أ.د. أحمد الطيب قضايا المرأة والأسرة ببيانٍ علمي شجاع يُعيد للأذهان كرامة المرأة في الإسلام؛ فبيّن أن «القوامة» تكليفٌ بالرعاية والإنفاق والرحمة وليست تسلّطاً ولا استبداداً، وأن النبي ﷺ لم يضرب امرأةً قط وكان في مهنة أهله.\n\nكما أكّد فضيلته حرمة أكل ميراث المرأة وعدّه من الكبائر والجرائم الاجتماعية، وشدّد على أن الشريعة تحفظ حق المرأة في التعليم والعمل والمشاركة المجتمعية الشريفة، وأن بناء الأسرة على المودة والرحمة والعدل هو الحصن الأول للمجتمع.',
            bodyEn:
              'Grand Imam Al-Tayeb addresses women’s dignity and family stability with clear scriptural courage: marital guardianship (qiwamah) is a duty of care, provision, and compassion—never tyranny—and the Prophet ﷺ never struck a woman and actively served his household.\n\nHe stresses that depriving women of their rightful inheritance is a grave sin, affirms women’s full right to education and honorable public contribution, and calls for marital counseling and accountability to preserve mercy inside the home.',
            keyRulingsAr: [
              'القوامة مسؤولية إنفاق ورعاية وشورى ومودة، وليست استعلاءً أو تحكّماً.',
              'حرمان المرأة من نصيبها الشرعي في الميراث ظلمٌ عظيم وكبيرةٌ محرّمة شرعاً وقانوناً.',
              'الإساءة اللفظية أو الجسدية في الأسرة تنافي هدي النبي ﷺ: «خيركم خيركم لأهله».',
            ],
            keyRulingsEn: [
              'Qiwamah signifies responsible provision, consultation, and care—never domination.',
              'Depriving women of their Quranic inheritance share is a severe sin and injustice.',
              'Emotional or physical harm contradicts the Prophetic standard: “The best of you are best to their families.”',
            ],
            proof: {
              type: 'hadith',
              textAr: '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي»',
              translationEn: '“The best among you are those who are best to their families, and I am the best of you to my family.”',
              sourceAr: 'سنن الترمذي: ٣٨٩٥ (صحيح) · سورة الروم: ٢١',
              sourceEn: 'Jami‘ al-Tirmidhi 3895 (Authentic) · Surah Ar-Rum 30:21',
            },
            sourceCitationAr: 'القول الطيب · بيانات هيئة كبار العلماء في قضايا المرأة والأسرة',
            sourceCitationEn: 'Al-Qawl al-Tayyib · Al-Azhar Statements on Women & Family',
            azharVerificationNoteAr: 'معتمد من هيئة كبار العلماء ومركز الأزهر العالمي للفتوى',
            azharVerificationNoteEn: 'Verified by Al-Azhar Senior Scholars & Global Fatwa Center',
            keywords: ['المرأة', 'الاسرة', 'الميراث', 'القوامة', 'حقوق المرأة', 'الزواج', 'احمد الطيب'],
          },
        ],
      },
      {
        id: 'tayeb-v3',
        number: 3,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثالث: حجية السنّة النبوية ومقاصد الشريعة والتيسير',
          'Volume 3: Authority of the Prophetic Sunnah & Legal Objectives',
          'Volume 3 : Autorité de la Sunna prophétique et finalités de la loi',
          'Deel 3: Gezag van de Profetische Soenna en doelen van de wet',
          'Band 3: Autorität der Sunna und Ziele der Scharia',
          '3. Cilt: Sünnetin Hücciyeti ve Şeriatın Maksatları',
          'Jilid 3: Kedudukan Sunnah Nabi & Maqashid Syariah',
          'Volume 3: Autorità della Sunna e finalità della legge islamica'
        ),
        subtitle: loc8(
          'البرهان العلمي على حجية السنّة النبوية الشريفة ومنهج الفتوى الأزهري المنضبط',
          'Scholarly proof of the Sunnah’s authority and Al-Azhar’s disciplined fatwa methodology',
          'Preuve savante de l’autorité de la Sunna et méthodologie des fatwas',
          'Wetenschappelijk bewijs van het gezag van de Soenna en fatwamethodiek',
          'Wissenschaftlicher Nachweis der Autorität der Sunna und Fatwa-Methodik',
          'Sünnetin delil değeri ve El-Ezher’in fetva metodolojisi',
          'Pembuktian ilmiah kehujahan Sunnah dan metodologi fatwa Al-Azhar',
          'Dimostrazione dell’autorità della Sunna e metodo delle fatwa'
        ),
        chapters: [
          {
            id: 'tayeb-v3-c1',
            category: 'hadith-seerah',
            title: loc8(
              'حجية السنّة النبوية الشريفة والرد العلمي على دعوى الاكتفاء بالقرآن وحده',
              'Authority of the Prophetic Sunnah & Scholarly Refutation of Sunnah Rejection',
              'L’autorité de la Sunna face à la négation du Hadith',
              'Het gezag van de Soenna en het weerleggen van Hadith-ontkenning',
              'Die Autorität der Sunna und Widerlegung der Hadith-Ablehnung',
              'Sünnetin Dindeki Yeri ve Hadis İnkârcılığına İlmî Cevap',
              'Kehujahan Sunnah Nabi dan Jawaban Ilmiah atas Pengingkar Sunnah',
              'L’autorità della Sunna e la risposta alla negazione degli Hadith'
            ),
            summary: loc8(
              'لماذا يستحيل فهم تفاصيل الصلاة والزكاة والحج ومقاصد القرآن دون السنّة النبوية المحفوظة بعلم الإسناد الدقيق.',
              'Why prayer, zakah, hajj, and Quranic guidance cannot be practiced without the Sunnah preserved by rigorous isnad criticism.',
              'Pourquoi la prière, la zakât et le pèlerinage exigent la Sunna préservée par la science du hadith.',
              'Waarom gebed, zakaat en hadj onmogelijk zijn zonder de nauwkeurig bewaarde Soenna.',
              'Warum Gebet, Zakat und Hadsch ohne die exakt überlieferte Sunna nicht praktizierbar sind.',
              'Namaz, zekât ve haccın ancak sened ilmiyle korunan Sünnet ile uygulanabileceğinin ispatı.',
              'Mengapa salat, zakat, dan haji mustahil diamalkan tanpa Sunnah yang terjaga sanadnya.',
              'Perché preghiera, zakat e pellegrinaggio richiedono la Sunna preservata.'
            ),
            bodyAr:
              'في دفاعه العلمي الشهير عن السنّة النبوية الشريفة، يبيّن فضيلة الإمام الأكبر أ.د. أحمد الطيب أن القرآن الكريم نفسه أمر بطاعة الرسول ﷺ وجعل سنته بياناً للوحي: ﴿وَأَنزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ﴾؛ فلو استُبعدت السنّة لعجز المسلم عن معرفة عدد ركعات الصلوات الخمس ونصاب الزكاة ومناسك الحج.\n\nكما يوضح دقة علم الحديث ورجال الإسناد الذي ابتكرته الأمة الإسلامية — وهو أدق منهج نقدي تاريخي عرفته البشرية لتمييز الصحيح من الضعيف — مؤكداً أن النقد العلمي للأحاديث له علماؤه وقواعده الراسخة، لا الشكوك العشوائية.',
            bodyEn:
              'In his celebrated scholarly defense of the Prophetic Sunnah, Grand Imam Al-Tayeb shows that the Quran itself commands following the Messenger ﷺ as the living clarifier of revelation (16:44). Without the Sunnah, no Muslim could know the units of daily prayer, Zakah thresholds, or Hajj rites.\n\nHe highlights the unmatched historical rigor of Hadith criticism (Ilm al-Rijal and Isnad) developed by classical scholars to distinguish authentic reports from weak ones, reminding believers that textual verification belongs to disciplined scholarship rather than arbitrary skepticism.',
            keyRulingsAr: [
              'السنّة النبوية الصحيحة هي المصدر الثاني للتشريع الإسلامي ومبيّنةٌ لمجمل القرآن الكريم.',
              'علم الإسناد والجرح والتعديل أعظم منهج توثيق تاريخي لحفظ كلام النبي ﷺ.',
              'ردّ الأحاديث الصحيحة بالهوى يفتح باب هدم أركان العبادات والشريعة.',
            ],
            keyRulingsEn: [
              'Authentic Sunnah is the second binding source of Islamic law and explains the Quran.',
              'Classical isnad criticism is the most rigorous historical verification system ever built.',
              'Arbitrarily rejecting authentic Hadith undermines the pillars of worship themselves.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا﴾',
              translationEn: '“Whatever the Messenger gives you, take it; and whatever he forbids you from, abstain from it.”',
              sourceAr: 'سورة الحشر: ٧ · سورة النحل: ٤٤',
              sourceEn: 'Surah Al-Hashr 59:7 · Surah An-Nahl 16:44',
            },
            sourceCitationAr: 'الحديث النبوي الشريف ومكانته في التشريع · أ.د. أحمد الطيب',
            sourceCitationEn: 'The Prophetic Sunnah in Islamic Law · Prof. Dr. Ahmed Al-Tayeb',
            azharVerificationNoteAr: 'معتمد من مؤتمر الأزهر وهيئة كبار العلماء حول حجية السنّة',
            azharVerificationNoteEn: 'Verified by Al-Azhar Senior Scholars Symposium on the Sunnah',
            keywords: ['حجية السنة', 'السنة النبوية', 'الحديث', 'منكري السنة', 'الاسناد', 'احمد الطيب'],
          },
          {
            id: 'tayeb-v3-c2',
            category: 'fiqh',
            title: loc8(
              'مقاصد الشريعة وفقه التيسير ورفع الحرج في النوازل المعاصرة',
              'Objectives of Shariah (Maqasid) & Facilitation in Contemporary Issues',
              'Finalités de la Charia (Maqâsid) et facilitation contemporaine',
              'Doelen van de Sharia (Maqasid) en verlichting in moderne kwesties',
              'Ziele der Scharia (Maqasid) und Erleichterung in Gegenwartsfragen',
              'Şeriatın Maksatları ve Çağdaş Meselelerde Kolaylaştırma Fıkhı',
              'Maqashid Syariah dan Fikih Kemudahan dalam Isu Kontemporer',
              'Finalità della Sharia (Maqasid) e facilitazione nelle questioni moderne'
            ),
            summary: loc8(
              'كيف تحقق الشريعة الكليات الخمس (حفظ الدين والنفس والعقل والنسل والمال) بروح التيسير والرحمة في واقعنا المعاصر.',
              'How Shariah protects the five universal objectives (faith, life, intellect, family, and wealth) with mercy in modern life.',
              'Comment la Charia protège les cinq objectifs universels avec miséricorde aujourd’hui.',
              'Hoe de Sharia de vijf universele doelen met barmhartigheid beschermt.',
              'Wie die Scharia die fünf universellen Schutzgüter mit Barmherzigkeit wahrt.',
              'Şeriatın beş temel maksadı modern çağda rahmet ve kolaylıkla nasıl koruduğu.',
              'Bagaimana syariah menjaga lima maqashid utama dengan semangat rahmat di era modern.',
              'Come la Sharia tutela i cinque obiettivi universali con misericordia.'
            ),
            bodyAr:
              'يؤكّد فضيلة الإمام الأكبر أن الشريعة الإسلامية كلها رحمةٌ وعدلٌ ومصلحةٌ وحكمة، وأن فهم «مقاصد الشريعة» — حفظ الدين والنفس والعقل والنسل والمال — هو البوصلة التي تهدي الفقيه في النوازل المعاصرة كالطب الحديث وزراعة الأعضاء والمعاملات المالية الرقمية والوقف الخيري.\n\nويوصي طلاب العلم والمفتين بالأخذ بقاعدة النبي ﷺ: «يسّروا ولا تُعسّروا وبشّروا ولا تُنفّروا»، مع التثبّت من فقه الواقع واستشارة أهل الاختصاص في الطب والاقتصاد والاجتماع قبل إصدار الفتاوى العامة.',
            bodyEn:
              'Grand Imam Al-Tayeb underscores that Islamic law is founded wholly on mercy, justice, wisdom, and human welfare. Understanding the five Maqasid (preserving faith, life, intellect, family lineage, and property) guides contemporary jurists through bioethics, modern finance, digital commerce, and charitable endowments.\n\nHe urges scholars to uphold the Prophetic ethic—“Make things easy and do not make them hard”—by uniting deep scriptural mastery with consultation of medical, economic, and social experts.',
            keyRulingsAr: [
              'المشقّة تجلب التيسير، ولا حرج في دين الله ما دامت الرخصة منضبطةً بأصول الشرع.',
              'الفتوى في النوازل المعاصرة مسؤولية جماعية تجمع الفقهاء بأهل الطب والاقتصاد والقانون.',
              'كل فتوى تخرج عن العدل والرحمة والمصلحة المعتبرة تحتاج إلى مراجعة في فهم النص أو الواقع.',
            ],
            keyRulingsEn: [
              'Hardship begets facility within disciplined Islamic legal principles.',
              'Contemporary rulings require collective scholarship combining jurists with domain experts.',
              'Sound Islamic rulings always harmonize textual fidelity with mercy and justice.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾',
              translationEn: '“Allah intends for you ease and does not intend for you hardship.”',
              sourceAr: 'سورة البقرة: ١٨٥ · صحيح البخاري: ٦٩',
              sourceEn: 'Surah Al-Baqarah 2:185 · Sahih al-Bukhari 69',
            },
            sourceCitationAr: 'حديث في العلل والمقاصد والوسطية · أ.د. أحمد الطيب',
            sourceCitationEn: 'Discourses on Legal Wisdom & Objectives · Prof. Dr. Ahmed Al-Tayeb',
            azharVerificationNoteAr: 'معتمد من مجمع البحوث الإسلامية ودار الإفتاء المصرية',
            azharVerificationNoteEn: 'Verified by Islamic Research Academy & Dar al-Ifta',
            keywords: ['مقاصد الشريعة', 'التيسير', 'الفتوى', 'النوازل', 'الكليات الخمس', 'احمد الطيب'],
          },
        ],
      },
    ],
  },
];
