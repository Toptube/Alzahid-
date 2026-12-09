import type { ScholarEncyclopedia } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

export const SCHOLARS_05_06: ScholarEncyclopedia[] = [
  // 05. GRAND IMAM MAHMOUD SHALTOUT
  {
    id: 'shaltout',
    order: 5,
    monogramAr: 'م',
    monogramLatin: 'MS',
    name: loc8(
      'الإمام الأكبر محمود شلتوت',
      'Grand Imam Mahmoud Shaltout',
      'Grand Imam Mahmoud Chaltout',
      'Grootimam Mahmoud Shaltout',
      'Großimam Mahmoud Schaltut',
      'Büyük İmam Mahmûd Şeltût',
      'Imam Akbar Mahmud Syaltut',
      'Grande Imam Mahmoud Shaltout'
    ),
    shortName: loc8(
      'الإمام محمود شلتوت',
      'Imam M. Shaltout',
      'Imam M. Chaltout',
      'Imam M. Shaltout',
      'Imam M. Schaltut',
      'Mahmûd Şeltût',
      'Imam M. Syaltut',
      'Imam M. Shaltout'
    ),
    epithet: loc8(
      'شيخ الأزهر الأسبق ومجدّد الفقه المقارن والتفسير الموضوعي',
      'Former Grand Imam of Al-Azhar · Pioneer of Comparative Fiqh & Renewal',
      'Ancien Grand Imam d’Al-Azhar · Pionnier du Fiqh comparé',
      'Voormalig Grootimam van Al-Azhar · Pionier van vergelijkende fiqh',
      'Ehemaliger Großimam von Al-Azhar · Pionier des vergleichenden Fiqh',
      'Eski El-Ezher Şeyhi · Mukayeseli Fıkıh ve Tecdid Öncüsü',
      'Mantan Syekh Al-Azhar · Pelopor Fikih Perbandingan & Tafsir Tematik',
      'Ex Grande Imam di Al-Azhar · Pioniere del Fiqh comparato'
    ),
    eraAr: '١٣١٠ – ١٣٨٣ هـ · ١٨٩٣ – ١٩٦٣ م',
    eraEn: '1893 – 1963 CE · 1310 – 1383 AH',
    primaryCategory: 'fiqh',
    categories: ['fiqh', 'tafsir', 'aqidah'],
    azharAccreditation: loc8(
      'تولّى مشيخة الأزهر الشريف (١٩٥٨–١٩٦٣م)، وكان أول من حمل لقب «الإمام الأكبر»، وقاد نهضة تطوير كليات الأزهر وتأليف «الإسلام عقيدة وشريعة» الذي يُدرَّس مرجعاً معتمداً.',
      'Served as Grand Imam of Al-Azhar (1958–1963), the first scholar formally titled “Al-Imam Al-Akbar”, pioneering modern Al-Azhar faculties and authoring the landmark “Islam: Creed and Law”.',
      'Grand Imam d’Al-Azhar (1958–1963), premier à porter ce titre et auteur de « L’Islam : Dogme et Législation ».',
      'Grootimam van Al-Azhar (1958–1963), grondlegger van de moderne Al-Azhar-faculteiten.',
      'Großimam von Al-Azhar (1958–1963), Reformer der Al-Azhar-Fakultäten und Autor von „Islam: Lehre und Gesetz“.',
      '1958–1963 yılları arasında El-Ezher Şeyhi ve “İslam: Akide ve Şeriat” eserinin müellifi.',
      'Syekh Al-Azhar (1958–1963), pembaru pendidikan Al-Azhar dan penulis kitab monumental “Al-Islam: Aqidah wa Syari’ah”.',
      'Grande Imam di Al-Azhar (1958–1963), riformatore delle facoltà e autore di “Islam: Credo e Legge”.'
    ),
    fatwaAlignmentNote: loc8(
      'فتاواه الموثّقة صادرة من مشيخة الأزهر الشريف وعضويته بلجنة الفتوى وهيئة كبار العلماء، وتقوم على التيسير ومقاصد الشريعة.',
      'His rulings stem directly from Al-Azhar’s Supreme Council of Scholars and Fatwa Committee, emphasizing legal objectives and ease.',
      'Ses fatwas émanent du Haut Conseil des Savants d’Al-Azhar dans un esprit d’équilibre.',
      'Zijn fatwa’s stammen uit de Hoge Raad van Geleerden van Al-Azhar.',
      'Seine Gutachten entstammen dem Hohen Gelehrtenrat von Al-Azhar.',
      'Fetvaları doğrudan El-Ezher Büyük Âlimler Heyeti ve Fetva Komisyonu çizgisindedir.',
      'Fatwa-fatwanya bersumber dari Lembaga Riset dan Majelis Ulama Besar Al-Azhar.',
      'I suoi pareri provengono dal Consiglio Supremo dei Sapienti di Al-Azhar.'
    ),
    biography: loc8(
      'الإمام الأكبر محمود شلتوت أحد أعلام الإصلاح الأزهري في القرن العشرين؛ جمع بين التفسير الموضوعي للقرآن والفقه المقارن والفتوى الرشيدة، وأرسى منهجاً علمياً يجمع المسلمين على أصول الدين ويحترم سعة المذاهب المعتبرة.',
      'Grand Imam Mahmoud Shaltout led 20th-century Al-Azhar educational renewal, uniting thematic Quranic exegesis, comparative jurisprudence, and balanced contemporary fatwas grounded in unity and respect for recognized legal schools.',
      'Figure majeure du renouveau d’Al-Azhar au XXe siècle, alliant Tafsîr thématique, Fiqh comparé et unité musulmane.',
      'Sleutelfiguur in de vernieuwing van Al-Azhar, bekend om thematische Tafsier en vergelijkend recht.',
      'Schlüsselfigur der Al-Azhar-Erneuerung für thematischen Tafsir, vergleichendes Recht und Ausgleich.',
      '20. yüzyılda El-Ezher’in ilmî yenilenmesine öncülük eden, konulu tefsir ve mukayeseli fıkıh üstadı.',
      'Tokoh besar pembaruan Al-Azhar abad ke-20 yang memadukan tafsir tematik, fikih perbandingan, dan fatwa moderat.',
      'Figura chiave del rinnovamento di Al-Azhar nel XX secolo tra Tafsir tematico e diritto comparato.'
    ),
    signatureQuoteAr: '«الإسلام عقيدةٌ تُنير العقل، وشريعةٌ تُقيم العدل والرحمة بين الناس.»',
    signatureQuoteEn: '“Islam is a creed that illuminates the intellect, and a law that establishes justice and mercy among humanity.”',
    landmarkWorksAr: [
      'الإسلام عقيدة وشريعة',
      'الفتاوى: دراسة لمشكلات المسلم المعاصر',
      'تفسير القرآن الكريم (الأجزاء العشرة الأولى)',
      'من توجيهات الإسلام',
    ],
    landmarkWorksEn: [
      'Islam: Creed and Law (Al-Islam: Aqidah wa Shariah)',
      'Al-Fatawa: Solving Contemporary Muslim Questions',
      'Thematic Commentary on the First Ten Parts of the Quran',
      'Guidance from Islam (Min Tawjihat al-Islam)',
    ],
    volumes: [
      {
        id: 'shaltout-v1',
        number: 1,
        classification: 'aqidah',
        title: loc8(
          'المجلد الأول: الإسلام عقيدة وشريعة',
          'Volume 1: Islam — Creed & Law in Harmony',
          'Volume 1 : L’Islam — Dogme et Législation',
          'Deel 1: Islam — Geloofsleer en Wet in harmonie',
          'Band 1: Islam — Glaubenslehre und Recht im Einklang',
          '1. Cilt: İslam — Akide ve Şeriat Bütünlüğü',
          'Jilid 1: Islam — Kesatuan Akidah dan Syariat',
          'Volume 1: Islam — Credo e Legge in armonia'
        ),
        subtitle: loc8(
          'التكامل بين صفاء التوحيد ومقاصد الشريعة في حفظ كرامة الإنسان',
          'Integrating pure monotheism with Shariah’s protection of human dignity',
          'Intégrer le monothéisme pur à la dignité humaine',
          'Zuiver monotheïsme verbinden met menselijke waardigheid',
          'Reinen Monotheismus mit dem Schutz der Menschenwürde verbinden',
          'Tevhid inancı ile insan onurunu koruyan hukukun bütünlüğü',
          'Keterpaduan tauhid murni dan syariat penjaga martabat manusia',
          'Integrare il monoteismo puro con la tutela della dignità umana'
        ),
        chapters: [
          {
            id: 'shaltout-v1-c1',
            category: 'aqidah',
            title: loc8(
              'التكامل بين العقيدة والشريعة: لماذا لا ينفصل الإيمان عن السلوك؟',
              'Unity of Creed & Law: Why Faith Cannot Be Separated from Ethics',
              'Unité du dogme et de la loi : foi inséparable de l’éthique',
              'Eenheid van geloof en wet: geloof onlosmakelijk van ethiek',
              'Einheit von Glaube und Recht: Warum Ethik untrennbar ist',
              'Akide ve Şeriat Bütünlüğü: İman ve Ahlak Neden Ayrılmaz?',
              'Kesatuan Akidah dan Syariat: Mengapa Iman Tak Terpisah dari Akhlak',
              'Unità di credo e legge: perché la fede non si separa dall’etica'
            ),
            summary: loc8(
              'العقيدة هي الجذر النظري والقلبي، والشريعة هي الثمرة العملية للعدل والرحمة.',
              'Creed is the living root in the heart; Shariah is its practical fruit in justice and compassion.',
              'La foi est la racine vivante ; la loi en est le fruit de justice.',
              'Geloof is de wortel in het hart; de wet is de vrucht van rechtvaardigheid.',
              'Der Glaube ist die Wurzel im Herzen; das Recht ist seine Frucht der Gerechtigkeit.',
              'Akide kalpteki kök, şeriat ise adalet ve merhamet meyvesidir.',
              'Akidah adalah akar di hati, sedangkan syariat buah keadilan dan kasih sayang.',
              'Il credo è la radice nel cuore; la legge ne è il frutto di giustizia.'
            ),
            bodyAr:
              'يؤسس الإمام الأكبر محمود شلتوت كتابه الخالد «الإسلام عقيدة وشريعة» على حقيقةٍ جامعة: إن العقيدة في الإسلام ليست فلسفةً جافة، بل نورٌ يدفع إلى العدل والرحمة والوفاء، والشريعة ليست قيوداً شكلية، بل نظامٌ حكيمٌ يحفظ الدين والنفس والعقل والنسل والمال.\n\nويوضّح أن كل تشريع إسلامي يُعلَّل بحكمةٍ ظاهرةٍ أو مصلحةٍ للناس، مما يجعل الشريعة صالحةً لكل زمان ومكان.',
            bodyEn:
              'Grand Imam Shaltout opens his classic Islam: Creed and Law by showing that Islamic creed is never abstract theory—it illuminates justice and compassion—while Shariah is a wise framework safeguarding faith, life, intellect, family, and wealth.\n\nEvery ruling carries human welfare and mercy at its heart, making Islamic ethics timeless.',
            keyRulingsAr: [
              'العقيدة الصحيحة تُثمر استقامةً في المعاملة ورحمةً في البيت وإنصافاً في المجتمع.',
              'مقاصد الشريعة الخمسة (حفظ الدين والنفس والعقل والنسل والمال) هي الميزان الأعلى للأحكام.',
            ],
            keyRulingsEn: [
              'Authentic creed bears fruit in upright conduct, family kindness, and social fairness.',
              'The five universal objectives (Maqasid) govern sound legal understanding.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ﴾',
              translationEn: '“Indeed, Allah orders justice and good conduct and giving to relatives.”',
              sourceAr: 'سورة النحل: ٩٠',
              sourceEn: 'Surah An-Nahl 16:90',
            },
            sourceCitationAr: 'كتاب «الإسلام عقيدة وشريعة» للإمام الأكبر محمود شلتوت — دار الشروق، معتمد بالأزهر.',
            sourceCitationEn: 'Al-Islam: Aqidah wa Shariah by Grand Imam Mahmoud Shaltout.',
            azharVerificationNoteAr: 'مرجع أزهري أصيل من تأليف شيخ الأزهر الأسبق.',
            azharVerificationNoteEn: 'Core Al-Azhar reference authored by the former Grand Imam.',
            keywords: ['شلتوت', 'عقيدة وشريعة', 'مقاصد الشريعة', 'العدل', 'shaltout'],
          },
          {
            id: 'shaltout-v1-c2',
            category: 'fiqh',
            title: loc8(
              'أدب الاختلاف المذهبي وسعة الفقه الإسلامي في مواجهة التشدّد',
              'Etiquette of Legal Disagreement & The Breadth of Islamic Fiqh',
              'Éthique de la divergence juridique et souplesse du Fiqh',
              'Etiquette van juridisch meningsverschil en ruimte in de Fiqh',
              'Ethik der Rechtsvielfalt und Weite der islamischen Rechtslehre',
              'Mezhepler Arası İhtilaf Adabı ve İslam Fıkhının Genişliği',
              'Adab Perbedaan Mazhab dan Keluasan Fikih Islam',
              'Etica della divergenza giuridica e ampiezza del Fiqh'
            ),
            summary: loc8(
              'لماذا يُعدّ تنوّع المذاهب الفقهية المعتبرة ثروةً ورحمةً بالأمة لا سبباً للتفرقة.',
              'Why diversity among recognized Sunni legal schools is a mercy and scholarly wealth, never a cause for division.',
              'Pourquoi la diversité des écoles juridiques est une richesse et une miséricorde.',
              'Waarom de verscheidenheid van erkende rechtsscholen een barmhartigheid is.',
              'Warum die Vielfalt anerkannter Rechtsschulen ein Schatz und keine Spaltung ist.',
              'Muteber mezheplerin çeşitliliğinin ayrılık değil ümmete rahmet ve zenginlik olması.',
              'Mengapa keragaman mazhab fikih merupakan rahmat dan kekayaan ilmiah umat.',
              'Perché la pluralità delle scuole giuridiche è una ricchezza e misericordia.'
            ),
            bodyAr:
              'يرسّخ الإمام شلتوت مبدأً أزهرياً أصيلاً: إن اختلاف الفقهاء المجتهدين في الفروع الظنّية رحمةٌ وسعة، وليس خصومةً ولا تبديعاً. فالأئمة الأربعة أبو حنيفة ومالك والشافعي وأحمد اجتهدوا في فهم النصوص بإخلاص، وأورثوا الأمة ثروةً فقهيةً تعين المفتين على رفع الحرج عن الناس في مختلف البيئات والعصور.',
            bodyEn:
              'Grand Imam Shaltout affirms a hallmark Al-Azhar principle: principled scholarly disagreement in secondary legal branches is a source of ease and intellectual richness, never hostility. The four Sunni Imams bequeathed a vast legal heritage allowing qualified jurists to remove hardship across diverse eras and societies.',
            keyRulingsAr: [
              'لا إنكار في مسائل الخلاف الفقهي المعتبر بين المذاهب الأربعة.',
              'الاجتهاد الجماعي في المجامع الفقهية وهيئة كبار العلماء هو الطريق المنضبط للنوازل المعاصرة.',
            ],
            keyRulingsEn: [
              'No one is condemned for following a valid opinion among recognized legal schools.',
              'Collective scholarly Ijtihad via recognized Fiqh academies guides contemporary issues.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ ۖ وَاصْبِرُوا﴾',
              translationEn: '“And do not dispute and [thus] lose courage and your strength would depart; and be patient.”',
              sourceAr: 'سورة الأنفال: ٤٦',
              sourceEn: 'Surah Al-Anfal 8:46',
            },
            sourceCitationAr: 'كتاب «مقارنة المذاهب في الفقه» و«الإسلام عقيدة وشريعة» — الإمام محمود شلتوت.',
            sourceCitationEn: 'Comparative Fiqh & Islam: Creed and Law — Grand Imam Shaltout.',
            azharVerificationNoteAr: 'ركيزة المنهج الأزهري الوسطي في تدريس المذاهب الفقهية.',
            azharVerificationNoteEn: 'Cornerstone of Al-Azhar’s pluralistic Sunni jurisprudence curriculum.',
            keywords: ['المذاهب الأربعة', 'أدب الخلاف', 'شلتوت', 'madhhab'],
          },
        ],
      },
      {
        id: 'shaltout-v2',
        number: 2,
        classification: 'fiqh',
        title: loc8(
          'المجلد الثاني: الفتاوى المعاصرة على منهج الأزهر',
          'Volume 2: Contemporary Fatwas in the Al-Azhar Tradition',
          'Volume 2 : Fatwas contemporaines selon Al-Azhar',
          'Deel 2: Hedendaagse fatwa’s volgens Al-Azhar',
          'Band 2: Zeitgenössische Rechtsgutachten der Al-Azhar',
          '2. Cilt: El-Ezher Çizgisinde Çağdaş Fetvalar',
          'Jilid 2: Fatwa-Fatwa Kontemporer Manhaj Al-Azhar',
          'Volume 2: Fatwa contemporanee nella tradizione di Al-Azhar'
        ),
        subtitle: loc8(
          'حلولٌ شرعية رصينة لمشكلات المسلم في العبادة والمعاملة والطب والتكافل',
          'Grounded legal solutions for worship, ethics, medicine, and social solidarity',
          'Solutions juridiques équilibrées pour la vie contemporaine',
          'Evenwichtige oplossingen voor hedendaagse vraagstukken',
          'Ausgewogene Antworten auf moderne Fragen des Alltags',
          'Çağdaş ibadet, tıp ve toplum meselelerine mutedil fıkhî çözümler',
          'Solusi fikih moderat untuk persoalan ibadah, medis, dan sosial modern',
          'Risposte giuridiche equilibrate alle questioni contemporanee'
        ),
        chapters: [
          {
            id: 'shaltout-v2-c1',
            category: 'fiqh',
            title: loc8(
              'فقه النوازل والطب والعلم: تيسير الشريعة وحفظ النفس',
              'Bioethics, Medicine & Preserving Human Life in Shariah',
              'Médecine, science et préservation de la vie en Charia',
              'Geneeskunde, wetenschap en behoud van leven in de Shariah',
              'Medizin, Wissenschaft und Lebensschutz im islamischen Recht',
              'Tıp, İlim ve İnsan Hayatını Koruma Fıkhı',
              'Fikih Medis, Ilmu Pengetahuan & Menjaga Jiwa',
              'Medicina, scienza e tutela della vita nella Shariah'
            ),
            summary: loc8(
              'موقف الأزهر المنفتح على الطب الحديث والتداوي والتبرّع بالدم والبحث العلمي النافع.',
              'Al-Azhar’s supportive stance on modern medicine, blood donation, and life-saving research.',
              'La position ouverte d’Al-Azhar envers la médecine moderne et le don du sang.',
              'Het open standpunt van Al-Azhar over moderne geneeskunde en bloeddonatie.',
              'Die offene Haltung von Al-Azhar zu moderner Medizin und Blutspende.',
              'El-Ezher’in modern tıp, tedavi ve kan bağışına teşvik eden yaklaşımı.',
              'Sikap terbuka Al-Azhar terhadap pengobatan modern, donor darah, dan riset medis.',
              'La posizione aperta di Al-Azhar su medicina moderna e donazione di sangue.'
            ),
            bodyAr:
              'يبرهن الإمام الأكبر شلتوت في كتابه «الفتاوى» على مرونة الفقه الإسلامي وعمق مقصده في حفظ النفس البشرية؛ فيؤكد مشروعية التداوي بجميع الوسائل الطبية المباحة، والتبرّع بالدم لإنقاذ الأرواح، والاستفادة من التشريح العلمي المنضبط لأغراض التعليم الطبي وكشف الجرائم، انطلاقاً من قوله تعالى ﴿وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾.',
            bodyEn:
              'In Al-Fatawa, Grand Imam Shaltout showcases Islamic law’s deep commitment to preserving human life, affirming modern medical treatment, voluntary blood donation to save lives, and ethical medical education grounded in the Quranic principle: “Whoever saves one life, it is as if he saved all of humanity.”',
            keyRulingsAr: [
              'التداوي والوقاية الصحية والتبرع بالدم لإنقاذ المرضى من أعظم القربات الإنسانية والشرعية.',
              'حفظ النفس البشرية مقدّم على التقاليد غير المستندة إلى دليل شرعي.',
            ],
            keyRulingsEn: [
              'Seeking medical care and donating blood to save lives are rewarded acts of charity.',
              'Protecting human life takes clear precedence in Islamic legal objectives.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾',
              translationEn: '“And whoever saves one [life]—it is as if he had saved mankind entirely.”',
              sourceAr: 'سورة المائدة: ٣٢',
              sourceEn: 'Surah Al-Ma’idah 5:32',
            },
            sourceCitationAr: 'كتاب «الفتاوى» للإمام الأكبر محمود شلتوت — مراجعة الأزهر ودار الإفتاء.',
            sourceCitationEn: 'Al-Fatawa by Grand Imam Mahmoud Shaltout.',
            azharVerificationNoteAr: 'متوافق تماماً مع قرارات مجمع البحوث الإسلامية ودار الإفتاء المصرية.',
            azharVerificationNoteEn: 'Fully aligned with Al-Azhar Islamic Research Academy resolutions.',
            keywords: ['الطب', 'التبرع بالدم', 'حفظ النفس', 'فتاوى شلتوت', 'medicine'],
          },
          {
            id: 'shaltout-v2-c2',
            category: 'fiqh',
            title: loc8(
              'التكافل الاجتماعي والعمل الصالح وحقوق الجيران والمواطنة',
              'Social Solidarity, Good Citizenship & Neighborly Rights',
              'Solidarité sociale, citoyenneté et droits du voisinage',
              'Sociale solidariteit, goed burgerschap en burenrechten',
              'Soziale Solidarität, gute Nachbarschaft und Gemeinwohl',
              'Toplumsal Dayanışma, Komşu Hakları ve Ortak Yaşam Ahlakı',
              'Solidaritas Sosial, Hak Tetangga & Kebangsaan yang Harmonis',
              'Solidarietà sociale, cittadinanza e diritti del vicinato'
            ),
            summary: loc8(
              'بناء مجتمعٍ متراحم يقوم على التعاون على البرّ وكفالة المحتاجين وحسن الجوار.',
              'Building a compassionate society anchored in mutual aid, caring for the vulnerable, and honoring neighbors.',
              'Construire une société compatissante fondée sur l’entraide et le respect du voisin.',
              'Bouwen aan een barmhartige samenleving van onderlinge zorg en goed nabuurschap.',
              'Aufbau einer mitfühlenden Gesellschaft durch Hilfsbereitschaft und gute Nachbarschaft.',
              'Yardımlaşma, ihtiyaç sahiplerini gözetme ve komşuluk hukukuna dayalı toplum.',
              'Membangun masyarakat penuh kasih lewat gotong royong dan memuliakan tetangga.',
              'Costruire una società solidale fondata su aiuto reciproco e rispetto del vicino.'
            ),
            bodyAr:
              'يؤكد الإمام شلتوت أن التكافل في الإسلام يتسع ليشمل الصدقات والأوقاف وكفالة اليتيم وإعانة المريض وإكرام الجار مسلماً كان أم غير مسلم، لأن رابطة الإنسانية والوطن توجب البرّ والقسط والإنصاف مع الجميع.',
            bodyEn:
              'Grand Imam Shaltout teaches that Islamic solidarity extends through charity, endowments, orphan care, and honoring every neighbor regardless of faith—anchored in universal justice and kindness.',
            keyRulingsAr: [
              'البرّ والقسط وحسن الجوار واجبٌ تجاه جميع الجيران والمواطنين دون تمييز.',
              'الوقف الخيري والصدقة الجارية من أعظم روافد بناء المجتمع المتكافل.',
            ],
            keyRulingsEn: [
              'Kindness, fairness, and honoring neighbors apply to all citizens without discrimination.',
              'Charitable endowments and ongoing charity strengthen community resilience.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾',
              translationEn: '“Allah does not forbid you from those who do not fight you because of religion and do not expel you from your homes—from being righteous toward them and acting justly toward them.”',
              sourceAr: 'سورة الممتحنة: ٨',
              sourceEn: 'Surah Al-Mumtahanah 60:8',
            },
            sourceCitationAr: 'كتاب «من توجيهات الإسلام» و«الفتاوى» للإمام محمود شلتوت.',
            sourceCitationEn: 'Guidance from Islam & Al-Fatawa by Grand Imam Shaltout.',
            azharVerificationNoteAr: 'موافق لوثيقة الأزهر في المواطنة والتعايش السلمي.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar’s Charter of Citizenship and Coexistence.',
            keywords: ['التكافل', 'الجار', 'المواطنة', 'شلتوت', 'coexistence'],
          },
        ],
      },
      {
        id: 'shaltout-v3',
        number: 3,
        classification: 'tafsir',
        title: loc8(
          'المجلد الثالث: التفسير الموضوعي وتوجيهات القرآن',
          'Volume 3: Thematic Quran Commentary & Guidance',
          'Volume 3 : Commentaire thématique et orientations du Coran',
          'Deel 3: Thematische Koranuitleg en richtlijnen',
          'Band 3: Thematische Koranauslegung und Wegweisung',
          '3. Cilt: Konulu Kur’an Tefsiri ve İrşatlar',
          'Jilid 3: Tafsir Tematik & Bimbingan Al-Qur’an',
          'Volume 3: Commento tematico e guida del Corano'
        ),
        subtitle: loc8(
          'دراسة مقاصد السور القرآنية وبناء الوعي الأسري والأخلاقي',
          'Studying Surah objectives to cultivate moral and family awareness',
          'Étudier les objectifs des sourates pour éclairer la conscience morale',
          'Doelstellingen van soera’s bestuderen voor morele en gezinsvorming',
          'Ziele der Suren als Kompass für Ethik und Familienleben',
          'Surelerin maksatları üzerinden ahlak ve aile bilinci inşası',
          'Menelaah tujuan surah untuk membangun kesadaran moral dan keluarga',
          'Studiare gli obiettivi delle sure per educare coscienza e famiglia'
        ),
        chapters: [
          {
            id: 'shaltout-v3-c1',
            category: 'tafsir',
            title: loc8(
              'التفسير بالمقاصد: كيف خاطب الإمام شلتوت العقل والقلب معاً',
              'Purposive Tafsir: Addressing Mind & Heart Together',
              'Tafsîr par les finalités : parler à l’esprit et au cœur',
              'Doelgerichte Tafsier: spreken tot verstand en hart',
              'Zielgerichteter Tafsir: Verstand und Herz zugleich ansprechen',
              'Makâsıd Eksenli Tefsir: Akla ve Kalbe Birlikte Hitap',
              'Tafsir Maqashidi: Menyapa Akal dan Hati Secara Seimbang',
              'Tafsir per finalità: parlare insieme a mente e cuore'
            ),
            summary: loc8(
              'إدراك الهداية العملية لكل سورة بعيداً عن الاستطرادات اللغوية المعقّدة.',
              'Uncovering each Surah’s practical guidance clearly without losing the reader in technical tangents.',
              'Dégager la guidance pratique de chaque sourate avec clarté.',
              'De praktische leiding van elke soera helder blootleggen.',
              'Die praktische Wegweisung jeder Sure klar herausarbeiten.',
              'Her surenin hayata dönük hidayet mesajını duru biçimde ortaya koymak.',
              'Menangkap petunjuk praktis setiap surah dengan bahasa yang jernih.',
              'Mettere in luce la guida pratica di ogni sura con chiarezza.'
            ),
            bodyAr:
              'كان الإمام الأكبر محمود شلتوت رائداً في مدرسة «التفسير الموضوعي»؛ إذ تناول الأجزاء العشرة الأولى من القرآن الكريم بتلخيص مقاصد كل سورة وعرضها في موضوعات مترابطة تبيّن كيف يعالج القرآن قضايا الإيمان والأسرة والإنفاق والسلام والأخلاق بأسلوبٍ صافٍ يجمع بين الأصالة الأزهرية والوضوح العصري.',
            bodyEn:
              'Grand Imam Shaltout pioneered modern thematic Tafsir, synthesizing the first ten parts of the Quran into coherent themes showing how revelation guides faith, family, charity, peace, and ethics with classical depth and modern clarity.',
            keyRulingsAr: [
              'القرآن أُنزل للهداية والعمل، وتلخيص مقاصد السور يُعين القارئ على التطبيق اليومي.',
              'التفسير الصحيح يجمع بين لغة العرب والمأثور وفهم مقاصد الوحي.',
            ],
            keyRulingsEn: [
              'The Quran was revealed for lived guidance; grasping Surah themes aids daily practice.',
              'Sound Tafsir unites Arabic mastery, authentic reports, and scriptural purpose.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ﴾',
              translationEn: '“Indeed, this Quran guides to that which is most suitable.”',
              sourceAr: 'سورة الإسراء: ٩',
              sourceEn: 'Surah Al-Isra 17:9',
            },
            sourceCitationAr: '«تفسير القرآن الكريم — الأجزاء العشرة الأولى» للإمام الأكبر محمود شلتوت.',
            sourceCitationEn: 'Tafsir al-Quran al-Karim (Parts 1–10) by Grand Imam Shaltout.',
            azharVerificationNoteAr: 'معتمد ومقرّر في دراسات التفسير الموضوعي بالأزهر الشريف.',
            azharVerificationNoteEn: 'Established reference in Al-Azhar thematic Tafsir studies.',
            keywords: ['تفسير شلتوت', 'التفسير الموضوعي', 'مقاصد السور', 'tafsir'],
          },
          {
            id: 'shaltout-v3-c2',
            category: 'tafsir',
            title: loc8(
              'الإسلام دين السلام العالمي والحوار بالحكمة والموعظة الحسنة',
              'Islam as a Religion of Peace & Respectful Dialogue',
              'L’Islam, religion de paix et de dialogue sage',
              'Islam als godsdienst van vrede en wijze dialoog',
              'Der Islam als Religion des Friedens und weisen Dialogs',
              'Barış ve Hikmetli Diyalog Dini Olarak İslam',
              'Islam sebagai Agama Perdamaian & Dialog Penuh Hikmah',
              'L’Islam come religione di pace e dialogo saggio'
            ),
            summary: loc8(
              'الأصل في علاقات المسلمين بالعالم هو السلم والتعارف والتعاون على الخير.',
              'Peace, mutual acquaintance, and cooperation in goodness are the norm of Islamic international ethics.',
              'La paix, la connaissance mutuelle et la coopération sont la norme.',
              'Vrede, onderlinge kennismaking en samenwerking in het goede zijn de norm.',
              'Frieden, gegenseitiges Kennenlernen und Zusammenarbeit im Guten sind die Regel.',
              'İslam’da insanlıkla ilişkilerin aslı barış, tanışma ve iyilikte yardımlaşmadır.',
              'Prinsip dasar hubungan umat Islam dengan dunia adalah perdamaian dan saling mengenal.',
              'Pace, conoscenza reciproca e cooperazione nel bene sono la norma.'
            ),
            bodyAr:
              'أثبت الإمام شلتوت في دراسته القرآنية الموثّقة أن الأصل في علاقة المسلمين بغيرهم هو السلم والتعارف والتعاون على مصالح البشرية، وأن القتال لم يُشرع في الإسلام إلا لدفع العدوان وحماية المظلومين بضوابط أخلاقية صارمة تحرم إيذاء المدنيين وتخريب العمران.',
            bodyEn:
              'Through careful Quranic analysis, Grand Imam Shaltout demonstrated that peace, mutual acquaintance, and cooperation for human welfare are the permanent baseline of Islam, while defensive fighting is strictly bound by ethics forbidding harm to non-combatants.',
            keyRulingsAr: [
              'السلم والتعارف والعدل هي القاعدة الأصلية في علاقات المسلمين بجميع الشعوب.',
              'الدعوة إلى الله تقوم على الحكمة والموعظة الحسنة وحرية الاقتناع بلا إكراه.',
            ],
            keyRulingsEn: [
              'Peace, mutual respect, and justice are the baseline of Islamic relations with all peoples.',
              'Calling to faith rests strictly on wisdom, kind speech, and freedom of conviction.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا﴾',
              translationEn: '“O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another.”',
              sourceAr: 'سورة الحجرات: ١٣',
              sourceEn: 'Surah Al-Hujurat 49:13',
            },
            sourceCitationAr: 'رسالة «القرآن والقتال» و«الإسلام عقيدة وشريعة» — الإمام محمود شلتوت.',
            sourceCitationEn: 'The Quran and Peace & Islam: Creed and Law — Grand Imam Shaltout.',
            azharVerificationNoteAr: 'متوافق تماماً مع مواثيق الأزهر الشريف للأخوّة الإنسانية والسلام.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar’s Human Fraternity and peace charters.',
            keywords: ['السلام', 'التعارف', 'الحوار', 'شلتوت', 'peace'],
          },
        ],
      },
    ],
  },

  // 06. IMAM MUHAMMAD ABU ZAHRA
  {
    id: 'abu-zahra',
    order: 6,
    monogramAr: 'ز',
    monogramLatin: 'AZ',
    name: loc8(
      'الإمام محمد أبو زهرة',
      'Imam Muhammad Abu Zahra',
      'Imam Muhammad Abu Zahra',
      'Imam Muhammad Abu Zahra',
      'Imam Muhammad Abu Zahra',
      'İmam Muhammed Ebû Zehre',
      'Imam Muhammad Abu Zahrah',
      'Imam Muhammad Abu Zahra'
    ),
    shortName: loc8(
      'الإمام أبو زهرة',
      'Imam Abu Zahra',
      'Imam Abu Zahra',
      'Imam Abu Zahra',
      'Imam Abu Zahra',
      'Muhammed Ebû Zehre',
      'Imam Abu Zahrah',
      'Imam Abu Zahra'
    ),
    epithet: loc8(
      'شيخ الفقهاء والأصوليين · عضو مجمع البحوث الإسلامية بالأزهر',
      'Dean of Jurists & Usul Scholars · Al-Azhar Research Academy',
      'Maître des juristes · Académie de Recherche d’Al-Azhar',
      'Meester van de rechtsgeleerden · Al-Azhar Academie',
      'Altmeister der Rechtslehre · Al-Azhar-Forschungsakademie',
      'Fakihlerin ve Usulcülerin Üstadı · El-Ezher Akademisi Üyesi',
      'Mahaguru Fikih & Ushul Fikih · Akademi Riset Al-Azhar',
      'Decano dei giuristi · Accademia di Ricerche di Al-Azhar'
    ),
    eraAr: '١٣١٥ – ١٣٩٤ هـ · ١٨٩٨ – ١٩٧٤ م',
    eraEn: '1898 – 1974 CE · 1315 – 1394 AH',
    primaryCategory: 'fiqh',
    categories: ['fiqh', 'hadith-seerah', 'tafsir'],
    azharAccreditation: loc8(
      'عالم القضاء الشرعي وأستاذ الشريعة بكلية الحقوق وعضو مجمع البحوث الإسلامية بالأزهر الشريف؛ تُدرّس كتبه في أصول الفقه والسيرة وتراجم الأئمة في جامعات الأزهر والعالم الإسلامي.',
      'Master of Shariah judiciary, Chair of Islamic Law at Cairo University, and member of Al-Azhar’s Islamic Research Academy; his texts on Usul al-Fiqh, Seerah, and biographies of the Imams are standard university references.',
      'Professeur de droit islamique et membre de l’Académie d’Al-Azhar ; référence mondiale en Usul al-Fiqh et Sîra.',
      'Hoogleraar islamitisch recht en lid van de Al-Azhar Academie; standaardauteur in Usul al-Fiqh.',
      'Professor für islamisches Recht und Mitglied der Al-Azhar-Akademie; Standardautor für Usul al-Fiqh.',
      'El-Ezher İslam Araştırmaları Akademisi üyesi; Fıkıh Usulü ve Siyer alanlarının büyük otoritesi.',
      'Anggota Akademi Riset Islam Al-Azhar; kitab Ushul Fikih dan Sirahnya menjadi rujukan universitas Islam dunia.',
      'Docente di diritto islamico e membro dell’Accademia di Al-Azhar; autore di riferimento in Usul al-Fiqh.'
    ),
    fatwaAlignmentNote: loc8(
      'موسوعته الفقهية والأصولية مراجعة ومعتمدة في أصول الفقه والأحوال الشخصية بالأزهر ومجامع الفقه الإسلامي.',
      'His juristic and Usul works are established references in Al-Azhar faculties and international Fiqh academies.',
      'Ses ouvrages juridiques font autorité dans les facultés d’Al-Azhar.',
      'Zijn juridische werken zijn gevestigde referentiewerken aan Al-Azhar.',
      'Seine juristischen Werke gelten als Standardreferenzen an der Al-Azhar.',
      'Fıkıh ve usul eserleri El-Ezher ve uluslararası fıkıh akademilerinin temel kaynağıdır.',
      'Karya fikih dan ushulnya menjadi rujukan resmi di Al-Azhar dan lembaga fikih internasional.',
      'Le sue opere giuridiche sono riferimenti consolidati ad Al-Azhar.'
    ),
    biography: loc8(
      'أحد أعظم فقهاء العصر الحديث وأكثرهم غزارةً وعمقاً؛ ألّف سلسلة تراجم الأئمة الأربعة، وموسوعة «خاتم النبيين» في السيرة النبوية، و«أصول الفقه»، و«زهرة التفاسير»، و«الأحوال الشخصية»، فجمع بين الرصانة العلمية والإنصاف.',
      'One of modern Islam’s most prolific jurists and historians, authoring landmark biographies of the Four Imams, “Seal of the Prophets” in Seerah, “Usul al-Fiqh”, “Zahrat al-Tafasir”, and “Personal Status Law”.',
      'L’un des juristes les plus prolifiques de l’ère moderne, auteur des biographies des Quatre Imams et de « Le Sceau des Prophètes ».',
      'Een van de meest productieve moderne rechtsgeleerden, bekend om zijn werken over Usul al-Fiqh en de Vier Imams.',
      'Einer der bedeutendsten modernen Rechtsgelehrten, Autor zu den Vier Imamen, Usul al-Fiqh und der Sira.',
      'Dört Mezhep İmamı biyografileri, “Hâtemü’n-Nebiyyîn” ve “Fıkıh Usulü” eserleriyle tanınan büyük fakih.',
      'Salah satu ahli fikih paling produktif abad modern, penulis biografi Imam Mazhab, Ushul Fikih, dan Khatamun Nabiyyin.',
      'Tra i più autorevoli giuristi moderni, autore delle biografie dei Quattro Imam e di “Il Sigillo dei Profeti”.'
    ),
    signatureQuoteAr: '«أصول الفقه هي ميزان العقل الشرعي الذي يصون الفتوى من الهوى والاضطراب.»',
    signatureQuoteEn: '“Usul al-Fiqh is the scale of disciplined juristic reason that protects fatwas from whim and confusion.”',
    landmarkWorksAr: [
      'أصول الفقه',
      'خاتم النبيين ﷺ (الموسوعة الكبرى في السيرة)',
      'تاريخ المذاهب الإسلامية وسلسلة الأئمة الأربعة',
      'المعجزة الكبرى: القرآن الكريم و«زهرة التفاسير»',
    ],
    landmarkWorksEn: [
      'Principles of Islamic Jurisprudence (Usul al-Fiqh)',
      'Seal of the Prophets ﷺ (Khatam al-Nabiyyin)',
      'History of Islamic Legal Schools & Biographies of the Four Imams',
      'The Greatest Miracle: The Quran & Zahrat al-Tafasir',
    ],
    volumes: [
      {
        id: 'az-v1',
        number: 1,
        classification: 'fiqh',
        title: loc8(
          'المجلد الأول: أصول الفقه ومقاصد التشريع',
          'Volume 1: Principles of Jurisprudence (Usul al-Fiqh)',
          'Volume 1 : Principes de jurisprudence (Usul al-Fiqh)',
          'Deel 1: Grondslagen van de rechtsleer (Usul al-Fiqh)',
          'Band 1: Grundlagen der Rechtsmethodik (Usul al-Fiqh)',
          '1. Cilt: Fıkıh Usulü ve Teşri Makâsıdı',
          'Jilid 1: Ushul Fikih & Tujuan Syariat',
          'Volume 1: Principi di giurisprudenza (Usul al-Fiqh)'
        ),
        subtitle: loc8(
          'مصادر التشريع ومناهج الاستنباط وضوابط الاجتهاد المنضبط',
          'Sources of law, methods of legal derivation, and disciplined Ijtihad',
          'Sources du droit, déduction juridique et Ijtihad rigoureux',
          'Rechtsbronnen, afleidingsmethoden en verantwoorde Ijtihad',
          'Rechtsquellen, Ableitungsmethoden und verantwortungsvoller Ijtihad',
          'Şer’î deliller, hüküm çıkarma yöntemleri ve ictihad ölçüleri',
          'Sumber hukum Islam, kaidah istinbath, dan disiplin ijtihad',
          'Fonti del diritto, deduzione giuridica e Ijtihad rigoroso'
        ),
        chapters: [
          {
            id: 'az-v1-c1',
            category: 'fiqh',
            title: loc8(
              'مصادر التشريع الأربعة ومقصد الرحمة والعدل في الأحكام',
              'The Four Sources of Law & The Purpose of Mercy and Justice',
              'Les quatre sources du droit et la finalité de justice',
              'De vier rechtsbronnen en het doel van barmhartigheid en rechtvaardigheid',
              'Die vier Rechtsquellen und das Ziel von Barmherzigkeit und Gerechtigkeit',
              'Dört Temel Delil ve Hükümlerde Adalet-Merhamet Gayesi',
              'Empat Sumber Hukum Islam & Tujuan Keadilan serta Rahmat',
              'Le quattro fonti del diritto e lo scopo di misericordia e giustizia'
            ),
            summary: loc8(
              'توضيح منهجي للكتاب والسنّة والإجماع والقياس والمصلحة المرسلة.',
              'Structured overview of Quran, Sunnah, Consensus (Ijma), Analogy (Qiyas), and Public Interest.',
              'Présentation claire du Coran, de la Sunna, du consensus et de l’analogie.',
              'Helder overzicht van Koran, Soenna, consensus, analogie en algemeen belang.',
              'Systematischer Überblick über Koran, Sunna, Konsens, Analogie und Gemeinwohl.',
              'Kur’an, Sünnet, İcmâ, Kıyas ve Maslahat delillerinin sistematik özeti.',
              'Penjelasan sistematis Al-Qur’an, Sunnah, Ijmak, Qiyas, dan Maslahah.',
              'Sintesi ordinata di Corano, Sunna, Consenso, Analogia e Interesse pubblico.'
            ),
            bodyAr:
              'يشرح الإمام أبو زهرة كيف يقوم البناء التشريعي في الإسلام على أربعة أصول متفق عليها: القرآن الكريم، والسنّة النبوية الصحيحة، والإجماع، والقياس، وتستكملها أدلة مرنة كالمصلحة المرسلة والاستحسان والعُرف الصحيح، بما يجعل الشريعة تجمع بين الثبات في الأصول والمرونة في المستجدات.',
            bodyEn:
              'Imam Abu Zahra outlines how Islamic legal architecture rests on four agreed sources—Quran, authentic Sunnah, Consensus (Ijma), and Analogy (Qiyas)—enriched by public welfare (Maslahah) and sound custom (Urf), uniting firm principles with adaptability.',
            keyRulingsAr: [
              'لا اجتهاد مع صريح النص القطعي، ويبقى باب الاجتهاد مفتوحاً لأهله في النوازل المتجددة.',
              'العُرف الصحيح الذي لا يخالف الشرع معتبرٌ في المعاملات والعقود.',
            ],
            keyRulingsEn: [
              'Clear explicit rulings stand firm while qualified scholars address new realities through disciplined Ijtihad.',
              'Sound social custom not contradicting scripture is respected in contracts and trade.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَنَزَّلْنَا عَلَيْكَ الْكِتَابَ تِبْيَانًا لِّكُلِّ شَيْءٍ وَهُدًى وَرَحْمَةً﴾',
              translationEn: '“And We have sent down to you the Book as clarification for all things and as guidance and mercy.”',
              sourceAr: 'سورة النحل: ٨٩',
              sourceEn: 'Surah An-Nahl 16:89',
            },
            sourceCitationAr: 'كتاب «أصول الفقه» للإمام محمد أبو زهرة — دار الفكر العربي.',
            sourceCitationEn: 'Usul al-Fiqh by Imam Muhammad Abu Zahra.',
            azharVerificationNoteAr: 'كتاب جامعي معتمد في كليات الشريعة بالأزهر والجامعات الإسلامية.',
            azharVerificationNoteEn: 'Standard university textbook across Al-Azhar Shariah faculties.',
            keywords: ['أصول الفقه', 'أبو زهرة', 'القياس', 'المصلحة', 'usul'],
          },
          {
            id: 'az-v1-c2',
            category: 'fiqh',
            title: loc8(
              'سيرة الأئمة الأربعة ومناهجهم العلمية المضيئة',
              'Biographies & Methods of the Four Great Sunni Imams',
              'Biographies et méthodes des Quatre Grands Imams',
              'Levens en methoden van de Vier Grote Imams',
              'Leben und Methoden der Vier Großen Rechtsschul-Imame',
              'Dört Büyük Mezhep İmamının Hayatı ve İlmî Metotları',
              'Biografi & Manhaj Keilmuan Empat Imam Mazhab Besar',
              'Biografie e metodi dei Quattro Grandi Imam'
            ),
            summary: loc8(
              'كيف تكاملت مدارس أبي حنيفة ومالك والشافعي وأحمد في خدمة الفقه والعدل.',
              'How the Hanafi, Maliki, Shafi’i, and Hanbali schools complemented one another in serving justice.',
              'Complémentarité des écoles hanafite, malikite, chafiite et hanbalite.',
              'Hoe de vier grote rechtsscholen elkaar aanvulden in dienst van het recht.',
              'Wie sich die hanafitische, malikitische, schafiitische und hanbalitische Schule ergänzten.',
              'Hanefi, Maliki, Şafii ve Hanbeli mezheplerinin birbirini tamamlayan ilim mirası.',
              'Bagaimana mazhab Hanafi, Maliki, Syafi’i, dan Hanbali saling melengkapi.',
              'Come le quattro scuole giuridiche si sono completate al servizio della giustizia.'
            ),
            bodyAr:
              'ألّف الإمام أبو زهرة سلسلةً فريدة في تراجم الأئمة الأربعة، مبرزاً أدبهم الرفيع وتواضعهم العلمي؛ فالإمام أبو حنيفة أبدع في القياس والاستحسان، والإمام مالك في عمل أهل المدينة والمصالح المرسلة، والإمام الشافعي دوّن علم أصول الفقه، والإمام أحمد جمع السنّة والأثر بصبرٍ وثبات، وكان كلٌّ منهم يُثني على صاحبه ويدعو له.',
            bodyEn:
              'Imam Abu Zahra authored classic monographs on the Four Imams, highlighting their mutual reverence: Abu Hanifah’s mastery of juristic analogy, Malik’s grounding in Madinah’s lived practice, Al-Shafi’i’s codification of Usul al-Fiqh, and Ahmad’s preservation of Hadith—each praising and honoring the others.',
            keyRulingsAr: [
              'احترام الأئمة الأربعة جميعاً من أصول أدب طالب العلم والمنهج الأزهري.',
              'كل مجتهد مخلص مأجور على اجتهاده، والجمع بين أقوالهم يثري الفقه الإسلامي.',
            ],
            keyRulingsEn: [
              'Honoring all four Imams is a hallmark of Al-Azhar scholarship.',
              'Sincere scholarly effort is rewarded and enriches Islamic legal understanding.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ»',
              translationEn: '“When a judge strives to reach a ruling and is right, he has two rewards; and if he strives and errs, he still has one reward.”',
              sourceAr: 'متفق عليه: البخاري (٧٣٥٢) ومسلم (١٧١٦) — حديث صحيح',
              sourceEn: 'Sahih al-Bukhari (7352) & Sahih Muslim (1716) — Sahih',
            },
            sourceCitationAr: 'سلسلة تراجم الأئمة الأربعة للإمام محمد أبو زهرة.',
            sourceCitationEn: 'Biographies of the Four Imams series by Imam Abu Zahra.',
            azharVerificationNoteAr: 'معتمد ومقرّر في تاريخ التشريع الإسلامي بالأزهر الشريف.',
            azharVerificationNoteEn: 'Core reference in Islamic legal history at Al-Azhar.',
            keywords: ['الأئمة الأربعة', 'أبو حنيفة', 'مالك', 'الشافعي', 'أحمد', 'imams'],
          },
        ],
      },
      {
        id: 'az-v2',
        number: 2,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثاني: خاتم النبيين ﷺ — الموسوعة التحليلية للسيرة',
          'Volume 2: Seal of the Prophets ﷺ — Analytical Seerah',
          'Volume 2 : Le Sceau des Prophètes ﷺ — Sîra analytique',
          'Deel 2: Zegel der Profeten ﷺ — Analytische Siera',
          'Band 2: Siegel der Propheten ﷺ — Analytische Sira',
          '2. Cilt: Hâtemü’n-Nebiyyîn ﷺ — Analitik Siyer',
          'Jilid 2: Khatamun Nabiyyin ﷺ — Sirah Analitis',
          'Volume 2: Il Sigillo dei Profeti ﷺ — Sira analitica'
        ),
        subtitle: loc8(
          'قراءة عميقة لخصائص النبوة والرحمة وبناء الدولة والمجتمع',
          'Deep historical and ethical portrait of the Prophet’s ﷺ mission and mercy',
          'Portrait historique et éthique de la mission du Prophète ﷺ',
          'Diepgaand portret van de zending en barmhartigheid van de Profeet ﷺ',
          'Tiefgehende Darstellung der Sendung und Güte des Propheten ﷺ',
          'Nübüvvetin hikmetleri ve merhamet medeniyetinin inşası',
          'Kajian mendalam hikmah kenabian, rahmat, dan pembangunan masyarakat',
          'Ritratto storico ed etico della missione del Profeta ﷺ'
        ),
        chapters: [
          {
            id: 'az-v2-c1',
            category: 'hadith-seerah',
            title: loc8(
              'الصادق الأمين قبل البعثة: شهادة العقل والتاريخ بنبوّته ﷺ',
              'Al-Sadiq Al-Amin Before Revelation: Moral Proof of Prophethood',
              'Al-Sadiq Al-Amin avant la révélation : preuve morale de la prophétie',
              'Al-Sadiq Al-Amin vóór de openbaring als moreel bewijs',
              'Der Wahrhaftige vor der Offenbarung als moralischer Beweis',
              'Biset Öncesi el-Emîn: Nübüvvetin En Büyük Ahlakî Delili',
              'Al-Amin Sebelum Kenabian: Bukti Moral Kebenaran Risalah',
              'Al-Amin prima della rivelazione: prova morale della profezia'
            ),
            summary: loc8(
              'كيف كانت أربعون عاماً من الصدق والأمانة والنجدة أعظم مقدمةٍ للرسالة الخاتمة.',
              'Forty years of spotless integrity in Makkah as the strongest witness to prophetic truth.',
              'Quarante ans d’intégrité irréprochable comme témoin de la vérité prophétique.',
              'Veertig jaar onberispelijke eerlijkheid als sterkste getuigenis.',
              'Vierzig Jahre makelloser Redlichkeit als stärkstes Zeugnis.',
              'Kırk yıllık lekesiz doğruluk ve güvenin nübüvvete şahitliği.',
              'Empat puluh tahun kejujuran tanpa cela sebagai bukti agung kenabian.',
              'Quarant’anni di integrità impeccabile a testimonianza della profezia.'
            ),
            bodyAr:
              'يحلّل الإمام أبو زهرة في «خاتم النبيين» سيرة النبي ﷺ قبل البعثة: أربعون عاماً بين قومه لم يُجرّبوا عليه كذبةً قط، حتى لقّبوه «الصادق الأمين»، وشارك في «حلف الفضول» لنصرة المظلوم. ومن لم يكذب على الناس أربعين عاماً يستحيل في ميزان العقل أن يفتري على الله عز وجل.',
            bodyEn:
              'In Seal of the Prophets, Imam Abu Zahra analyzes the Prophet’s ﷺ forty years prior to revelation: known universally as Al-Sadiq Al-Amin (the Truthful, the Trustworthy) and active in the Hilf al-Fudul pact defending the oppressed—demonstrating rationally why someone who never lied to people could never fabricate revelation.',
            keyRulingsAr: [
              'الخلق المستقيم قبل الدعوة هو أعظم شهادةٍ لصدق الداعي ومصداقية رسالته.',
              'نصرة المظلوم والتعاون على البرّ قيمةٌ إنسانية وإسلامية ثابتة (حلف الفضول).',
            ],
            keyRulingsEn: [
              'Consistent integrity is the highest credential of any ethical message.',
              'Defending the oppressed is a timeless Islamic and human covenant.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿فَقَدْ لَبِثْتُ فِيكُمْ عُمُرًا مِّن قَبْلِهِ ۚ أَفَلَا تَعْقِلُونَ﴾',
              translationEn: '“For I have remained among you a lifetime before it. Then will you not reason?”',
              sourceAr: 'سورة يونس: ١٦',
              sourceEn: 'Surah Yunus 10:16',
            },
            sourceCitationAr: 'موسوعة «خاتم النبيين ﷺ» للإمام محمد أبو زهرة — المجلد الأول.',
            sourceCitationEn: 'Khatam al-Nabiyyin by Imam Abu Zahra — Vol. 1.',
            azharVerificationNoteAr: 'من أوسع وأوثق موسوعات السيرة النبوية المعتمدة بالأزهر.',
            azharVerificationNoteEn: 'Among the most respected analytical Seerah works in Al-Azhar.',
            keywords: ['خاتم النبيين', 'الصادق الأمين', 'حلف الفضول', 'أبو زهرة', 'seerah'],
          },
          {
            id: 'az-v2-c2',
            category: 'hadith-seerah',
            title: loc8(
              'خطبة الوداع: ميثاق حقوق الإنسان والمرأة والمساواة',
              'The Farewell Sermon: Charter of Human & Women’s Dignity',
              'Le Sermon d’Adieu : charte de la dignité humaine et des femmes',
              'De Afscheidspreek: handvest van menselijke gelijkheid en waardigheid',
              'Die Abschiedspredigt: Charta der Menschenwürde und Gleichheit',
              'Veda Hutbesi: İnsan Hakları, Kadın Değeri ve Eşitlik Beyannamesi',
              'Khutbah Wada’: Piagam Martabat Manusia, Perempuan & Kesetaraan',
              'Il Sermone d’Addio: carta della dignità umana e delle donne'
            ),
            summary: loc8(
              'تحريم الدماء والأموال والأعراض والوصية الكريمة بالنساء ونبذ العنصرية.',
              'Sanctity of life and property, honoring women, and abolishing racism.',
              'Sacralité de la vie, respect des femmes et abolition du racisme.',
              'Onschendbaarheid van leven, eer voor vrouwen en afwijzing van racisme.',
              'Unantastbarkeit des Lebens, Achtung der Frau und Abschaffung von Rassismus.',
              'Can ve mal dokunulmazlığı, kadınlara vasiyet ve ırkçılığın reddi.',
              'Kesucian jiwa dan harta, wasiat memuliakan perempuan, serta penghapusan rasisme.',
              'Sacralità della vita, rispetto delle donne e rifiuto del razzismo.'
            ),
            bodyAr:
              'يقف الإمام أبو زهرة أمام خطبة الوداع بوصفها دستوراً إنسانياً خالداً أعلن فيه النبي ﷺ حرمة الدماء والأموال والأعراض، وأبطل الربا والثأر الجاهلي، وأوصى بالنساء خيراً، وأسقط كل عصبية للون أو نسب فجعل ميزان الفضل التقوى والعمل الصالح وحدهما.',
            bodyEn:
              'Imam Abu Zahra presents the Farewell Sermon as an enduring human charter declaring the sanctity of life, property, and honor, abolishing usury and blood feuds, commanding kindness toward women, and rejecting racial superiority in favor of character and righteousness.',
            keyRulingsAr: [
              'لا فضل لأحد على أحد باللون أو العِرق؛ ميزان التفاضل التقوى والخلق والعمل النافع.',
              'حفظ الدماء والأموال والأعراض والرفق بالنساء وصية نبوية خالدة.',
            ],
            keyRulingsEn: [
              'No race or ethnicity holds superiority; virtue rests solely on integrity and righteousness.',
              'Safeguarding life, dignity, and kindness toward women is a permanent prophetic mandate.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«فَإِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ وَأَعْرَاضَكُمْ عَلَيْكُمْ حَرَامٌ... وَاسْتَوْصُوا بِالنِّسَاءِ خَيْرًا»',
              translationEn: '“Indeed your blood, your property, and your honor are sacred... and treat women with kindness.”',
              sourceAr: 'متفق عليه (البخاري ومسلم — خطبة الوداع) — حديث صحيح',
              sourceEn: 'Sahih al-Bukhari & Sahih Muslim — Sahih',
            },
            sourceCitationAr: 'موسوعة «خاتم النبيين ﷺ» — المجلد الثالث.',
            sourceCitationEn: 'Khatam al-Nabiyyin — Vol. 3.',
            azharVerificationNoteAr: 'ثابت في الصحيحين ومعتمد في مواثيق الأزهر لحقوق الإنسان.',
            azharVerificationNoteEn: 'Authenticated in Sahihayn and core to Al-Azhar human dignity teachings.',
            keywords: ['خطبة الوداع', 'حقوق الإنسان', 'المساواة', 'النساء', 'farewell'],
          },
        ],
      },
      {
        id: 'az-v3',
        number: 3,
        classification: 'tafsir',
        title: loc8(
          'المجلد الثالث: المعجزة الكبرى و«زهرة التفاسير»',
          'Volume 3: The Greatest Miracle & Zahrat al-Tafasir',
          'Volume 3 : Le Grand Miracle et Zahrat al-Tafasir',
          'Deel 3: Het Grote Wonder & Zahrat al-Tafasir',
          'Band 3: Das Größte Wunder & Zahrat al-Tafasir',
          '3. Cilt: En Büyük Mucize Kur’an ve Zehretü’t-Tefâsîr',
          'Jilid 3: Mukjizat Terbesar & Zahratut Tafasir',
          'Volume 3: Il Grande Miracolo e Zahrat al-Tafasir'
        ),
        subtitle: loc8(
          'تجلّيات الإعجاز البياني والتشريعي في كتاب الله وفقه الأسرة القرآني',
          'Rhetorical and legislative inimitability of the Quran and family harmony',
          'Éloquence coranique et sagesse législative',
          'Koranische welsprekendheid en wijsheid van wetgeving',
          'Sprachliche und gesetzgeberische Vollendung des Korans',
          'Kur’an’ın beyan ve teşri mucizesi ile aile hukuku hikmetleri',
          'Keindahan bahasa dan hukum Al-Qur’an serta hikmah keluarga',
          'Eloquenza coranica e saggezza legislativa'
        ),
        chapters: [
          {
            id: 'az-v3-c1',
            category: 'tafsir',
            title: loc8(
              'المعجزة الكبرى: تناسق البيان القرآني وتأثيره في القلوب',
              'The Greatest Miracle: Quranic Harmony & Impact on Hearts',
              'Le Grand Miracle : harmonie stylistique du Coran',
              'Het Grote Wonder: harmonie en kracht van de Koran',
              'Das Größte Wunder: Sprachliche Harmonie des Korans',
              'En Büyük Mucize: Kur’an’ın Üslup Ahengi ve Kalplere Tesiri',
              'Mukjizat Terbesar: Keserasian Bahasa Al-Qur’an & Getaran Hati',
              'Il Grande Miracolo: armonia stilistica del Corano'
            ),
            summary: loc8(
              'كيف يجمع القرآن بين إيجاز اللفظ وعمق المعنى ومخاطبة العقل والوجدان.',
              'How the Quran unites concise phrasing, boundless meaning, and simultaneous appeal to intellect and emotion.',
              'Concision, profondeur et harmonie entre raison et émotion dans le Coran.',
              'Beknoptheid, diepgang en harmonie tussen verstand en gevoel in de Koran.',
              'Prägnanz, Tiefe und Einklang von Verstand und Gefühl im Koran.',
              'Lafız vecizliği, derin mana ve akıl-kalp uyumundaki Kur’an mucizesi.',
              'Bagaimana Al-Qur’an memadukan kefasihan ringkas, kedalaman makna, dan ketenangan jiwa.',
              'Sintesi espressiva, profondità e armonia tra ragione e cuore nel Corano.'
            ),
            bodyAr:
              'في كتابه «المعجزة الكبرى: القرآن» يبين الإمام أبو زهرة أن إعجاز القرآن يظهر في نَظمه المتفرّد الذي ليس بشعر ولا بنثر معتاد، وفي إحكامه الذي يجمع بين الترهيب والترغيب والعقل والعاطفة دون تناقض ولا فتور على امتداد ٢٣ عاماً من النزول.',
            bodyEn:
              'In The Greatest Miracle, Imam Abu Zahra shows that Quranic inimitability shines in its unique literary cadence—neither conventional poetry nor ordinary prose—maintaining seamless spiritual and rational coherence across 23 years of revelation.',
            keyRulingsAr: [
              'القرآن الكريم محفوظٌ لفظاً ومعنىً بالتواتر القطعي إلى يوم القيامة.',
              'تدبّر القرآن يجمع بين تذوّق بلاغته والعمل بهديه وأخلاقه.',
            ],
            keyRulingsEn: [
              'The Quran is preserved verbatim by mass transmission across generations.',
              'True reflection unites appreciation of its eloquence with living its ethics.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿قُل لَّئِنِ اجْتَمَعَتِ الْإِنسُ وَالْجِنُّ عَلَىٰ أَن يَأْتُوا بِمِثْلِ هَٰذَا الْقُرْآنِ لَا يَأْتُونَ بِمِثْلِهِ﴾',
              translationEn: '“Say: If mankind and the jinn gathered to produce the like of this Quran, they could not produce the like of it.”',
              sourceAr: 'سورة الإسراء: ٨٨',
              sourceEn: 'Surah Al-Isra 17:88',
            },
            sourceCitationAr: 'كتاب «المعجزة الكبرى: القرآن» و«زهرة التفاسير» — الإمام محمد أبو زهرة.',
            sourceCitationEn: 'Al-Mu’jizah al-Kubra & Zahrat al-Tafasir — Imam Abu Zahra.',
            azharVerificationNoteAr: 'مرجع أزهري معتمد في علوم القرآن والتفسير.',
            azharVerificationNoteEn: 'Recognized Al-Azhar reference in Quranic sciences.',
            keywords: ['المعجزة الكبرى', 'زهرة التفاسير', 'البلاغة', 'أبو زهرة', 'quran'],
          },
          {
            id: 'az-v3-c2',
            category: 'fiqh',
            title: loc8(
              'التكافل والعدل في الأحوال الشخصية وحقوق الأبناء',
              'Justice & Compassion in Family Law and Children’s Rights',
              'Justice et compassion dans le droit familial et les droits de l’enfant',
              'Rechtvaardigheid in familierecht en rechten van kinderen',
              'Gerechtigkeit im Familienrecht und Rechte der Kinder',
              'Aile Hukukunda Adalet ve Çocuk Haklarının Korunması',
              'Keadilan Hukum Keluarga dan Perlindungan Hak Anak',
              'Giustizia nel diritto familiare e tutela dei figli'
            ),
            summary: loc8(
              'صيانة حقوق الطفل في النسب والنفقة والتربية الحانية والتعليم.',
              'Guarding children’s rights to lineage, financial care, tender upbringing, and education.',
              'Protéger les droits de l’enfant à la filiation, à l’éducation et à l’affection.',
              'Bescherming van kinderrechten op zorg, opvoeding en onderwijs.',
              'Schutz der Kinderrechte auf Fürsorge, liebevolle Erziehung und Bildung.',
              'Çocuğun nesep, nafaka, şefkatli terbiye ve eğitim haklarının korunması.',
              'Menjaga hak anak atas nasab, nafkah, pengasuhan penuh kasih, dan pendidikan.',
              'Tutelare i diritti dei figli a cura, educazione affettuosa e istruzione.'
            ),
            bodyAr:
              'يؤكد الإمام أبو زهرة في «الأحوال الشخصية» أن الشريعة أوجبت للطفل حقوقاً ثابتة تبدأ بحسن اختيار اسمه ونسبه الصحيح، ثم الرضاعة والنفقة الكريمة، ثم التربية بالقدوة الحسنة والتعليم النافع دون قسوةٍ أو إهمال، وحفظ مصلحة الطفل مقدّمة في الحضانة.',
            bodyEn:
              'In Personal Status Law, Imam Abu Zahra emphasizes children’s guaranteed Islamic rights: an honorable name, confirmed lineage, full care and maintenance, gentle education by good example, and placing the child’s best interest first in custody matters.',
            keyRulingsAr: [
              'مصلحة الطفل ونفقته وتربيته الكريمة واجبٌ شرعي مستمر حتى عند انفصال الوالدين.',
              'القدوة الحسنة والرحمة في البيت أعظم وسيلة لتربية جيلٍ سويٍّ واثق.',
            ],
            keyRulingsEn: [
              'A child’s welfare, support, and dignified upbringing remain binding even if parents separate.',
              'Leading by gentle example at home builds confident, upright children.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ»',
              translationEn: '“Each of you is a shepherd and each of you is responsible for those under your care.”',
              sourceAr: 'متفق عليه: البخاري (٨٩٣) ومسلم (١٨٢٩) — حديث صحيح',
              sourceEn: 'Sahih al-Bukhari (893) & Sahih Muslim (1829) — Sahih',
            },
            sourceCitationAr: 'كتاب «الأحوال الشخصية» للإمام محمد أبو زهرة — معتمد في تدريس الفقه والقانون.',
            sourceCitationEn: 'Al-Ahwal al-Shakhsiyyah by Imam Abu Zahra.',
            azharVerificationNoteAr: 'مرجع أساسي مستمد منه في قوانين الأسرة وفتاوى الأزهر ودار الإفتاء.',
            azharVerificationNoteEn: 'Foundational reference for Al-Azhar family guidance and jurisprudence.',
            keywords: ['الأحوال الشخصية', 'حقوق الطفل', 'التربية', 'الحضانة', 'children'],
          },
        ],
      },
    ],
  },
];
