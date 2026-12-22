import { loc8 } from './scholarsHelpers';
import type { ClassicalFiqhVolume } from './kitabAlUmmVols1_4';

export const GHAZALI_FIQH_TRILOGY_VOLS_5_8: ClassicalFiqhVolume[] = [
  {
    id: 'ghazali-fiqh-v5-trilogy-method',
    number: 5,
    wingId: 'fiqh-trilogy',
    title: loc8(
      'المجلد الخامس (الفقه الشافعي): ثلاثية «البسيط والوسيط والوجيز» ومنهجها',
      'Volume 5 (Shafi‘i Fiqh): The Trilogy of Al-Basit, Al-Wasit & Al-Wajiz',
      'Tome 5 (Fiqh Châfi‘ite) : La Trilogie Al-Basît, Al-Wasît et Al-Wajîz',
      'Deel 5 (Shafi‘i Fiqh): De Trilogie Al-Basit, Al-Wasit & Al-Wajiz',
      'Band 5 (Schafi‘i-Fiqh): Die Trilogie Al-Basit, Al-Wasit & Al-Wajiz',
      '5. Cilt (Şâfiî Fıkhı): el-Basît, el-Vasît ve el-Vecîz Üçlemesi',
      'Jilid 5 (Fikih Syafi‘i): Trilogi Al-Basith, Al-Wasith, dan Al-Wajiz',
      'Volume 5 (Fiqh Sciafiita): La Trilogia Al-Basit, Al-Wasit e Al-Wajiz'
    ),
    subtitle: loc8(
      'السلسلة الذهبية من «كتاب الأم» و«نهاية المطلب» إلى «البسيط» و«الوسيط» و«الوجيز» والرافعي والنووي',
      'The golden Shafi‘i chain from Kitab al-Umm & Nihayat al-Matlab to Al-Basit, Al-Wasit, Al-Wajiz, al-Rafi‘i & al-Nawawi',
      'La chaîne d’or châfi‘ite de Kitâb al-Umm jusqu’à al-Basît, al-Wasît, al-Wajîz et al-Nawawî',
      'De gouden Shafi‘i-keten van Kitab al-Umm tot Al-Basit, Al-Wasit, Al-Wajiz en al-Nawawi',
      'Die goldene Schafi‘i-Kette von Kitab al-Umm über Al-Basit, Al-Wasit, Al-Wajiz bis al-Nawawi',
      'el-Ümm’den el-Basît, el-Vasît, el-Vecîz ve İmam Nevevî’ye uzanan Şâfiî fıkıh zinciri',
      'Mata rantai emas Fikih Syafi‘i dari Al-Umm hingga Al-Basith, Al-Wasith, Al-Wajiz, dan An-Nawawi',
      'La catena d’oro sciafiita da Kitab al-Umm fino ad Al-Basit, Al-Wasit, Al-Wajiz e al-Nawawi'
    ),
    overviewAr:
      'قبل أن يشتهر الغزالي بـ«إحياء علوم الدين»، كان أحد أعظم محرّري المذهب الشافعي في التاريخ؛ فقد اختصر «نهاية المطلب» لشيخه إمام الحرمين الجويني في ثلاثيته الفقهية العجيبة المتدرّجة: «البسيط» للتأصيل والتوسّع، ثم «الوسيط» للتحرير والموازنة، ثم «الوجيز» كمتنٍ جامعٍ رشيقٍ صار المحور الذي بنى عليه الإمامان الرافعي والنووي عماد المذهب الشافعي كله.',
    overviewEn:
      'Even before Ihya’ Ulum al-Din, Imam al-Ghazali reshaped Shafi‘i jurisprudence through his masterly three-tier legal encyclopedia distilling Imam al-Haramayn al-Juwayni’s Nihayat al-Matlab: Al-Basit (expansive reasoning), Al-Wasit (balanced synthesis), and Al-Wajiz (concise handbook)—the very foundation upon which Imam al-Rafi‘i and Imam al-Nawawi later built the standard Shafi‘i school.',
    chapters: [
      {
        id: 'ghazali-fiqh-v5-c1-golden-chain',
        volumeId: 'ghazali-fiqh-v5-trilogy-method',
        order: 13,
        readMinutes: 7,
        title: loc8(
          'خريطة السلسلة الذهبية: من «الأم» للشافعي إلى «البسيط والوسيط والوجيز»',
          'The Golden Shafi‘i Chain: From Al-Umm to Al-Basit, Al-Wasit & Al-Wajiz',
          'La chaîne d’or châfi‘ite : d’Al-Umm à Al-Basît, Al-Wasît et Al-Wajîz',
          'De gouden keten: van Al-Umm naar Al-Basit, Al-Wasit en Al-Wajiz',
          'Die goldene Kette: von Al-Umm zu Al-Basit, Al-Wasit und Al-Wajiz',
          'Altın Zincir: el-Ümm’den el-Basît, el-Vasît ve el-Vecîz’e',
          'Peta Rantai Emas: Dari Kitab Al-Umm ke Al-Basith, Al-Wasith, dan Al-Wajiz',
          'La catena d’oro: da Al-Umm ad Al-Basit, Al-Wasit e Al-Wajiz'
        ),
        subtitle: loc8(
          'كيف هندس الإمام الغزالي التدرّج التعليمي للمذهب الشافعي في ثلاث طبقات مترابطة',
          'How Imam al-Ghazali engineered Shafi‘i legal education into three progressive tiers',
          'Comment al-Ghazâlî a structuré l’enseignement du Fiqh châfi‘ite en trois niveaux',
          'Hoe al-Ghazali het Shafi‘i-onderwijs opbouwde in drie samenhangende niveaus',
          'Wie al-Ghazali das Schafi‘i-Studium in drei aufeinander aufbauende Stufen gliederte',
          'İmam Gazzâlî’nin Şâfiî fıkıh eğitimini üç kademede sistemleştirmesi',
          'Bagaimana Imam Al-Ghazali merancang kurikulum Fikih Syafi‘i dalam tiga jenjang',
          'Come al-Ghazali ha strutturato lo studio del Fiqh sciafiita in tre livelli'
        ),
        quranEvidence: [
          {
            surah: 9,
            ayah: 122,
            surahNameAr: 'سورة التوبة',
            surahNameEn: 'Surah At-Tawbah',
            textAr: 'فَلَوْلَا نَفَرَ مِن كُلِّ فِرْقَةٍ مِّنْهُمْ طَائِفَةٌ لِّيَتَفَقَّهُوا فِي الدِّينِ وَلِيُنذِرُوا قَوْمَهُمْ إِذَا رَجَعُوا إِلَيْهِمْ لَعَلَّهُمْ يَحْذَرُونَ',
            translationEn:
              'Why should not a group from every division of them go forth to obtain deep understanding in the religion and warn their people when they return to them, that they might be cautious?',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن مسعود رضي الله عنه قال: سمعت رسول الله ﷺ يقول:',
          narratorEn: 'Narrated Abdullah ibn Mas‘ud (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«نَضَّرَ اللَّهُ امْرَأً سَمِعَ مِنَّا شَيْئًا فَبَلَّغَهُ كَمَا سَمِعَ، فَرُبَّ مُبَلَّغٍ أَوْعَى مِنْ سَامِعٍ.»',
          translationEn:
            '“May Allah brighten the face of one who hears something from us and conveys it as he heard it; for many a recipient understands even more deeply than the original hearer.”',
          sourceAr: 'سنن الترمذي (٢٦٥٧) — حديث حسن صحيح',
          sourceEn: 'Sunan al-Tirmidhi (2657) — Hasan Sahih',
          gradeAr: 'حديث حسن صحيح',
          gradeEn: 'Hasan Sahih',
        },
        sections: [
          {
            headingAr: 'أولاً: كيف ارتبطت ثلاثية الغزالي بـ«كتاب الأم» للإمام الشافعي',
            headingEn: 'First: Linking Al-Ghazali’s Trilogy Directly to Kitab al-Umm',
            bodyAr:
              'للمذهب الشافعي سلسلةٌ علميةٌ بديعة الترابط لا نظير لها في تاريخ التدوين الفقهي: تبدأ بـ«كتاب الأم» للإمام الشافعي، ثم اختصره تلميذه إسماعيل المزني في «مختصر المزني»، ثم شرحه شيخ الغزالي إمام الحرمين أبو المعالي الجويني في موسوعته الضخمة «نهاية المطلب في دراية المذهب».\n\nثم جاء حجة الإسلام الغزالي بعبقريةٍ تنظيميةٍ فائقة فهذّب «نهاية المطلب» في ثلاث درجاتٍ متكاملة: «البسيط» للمتخصص الباحث في الفروع والخلاف، ثم «الوسيط» للفقيه المتوسّط الذي يريد المسائل محرّرةً بأدلتها وعللها، ثم «الوجيز» للمراجعة السريعة والحفظ والفتوى مع رموزٍ عبقريةٍ للإشارة إلى أقوال أبي حنيفة ومالك والمزني.',
            bodyEn:
              'The Shafi‘i school possesses an unmatched literary genealogy: beginning with Imam al-Shafi‘i’s Kitab al-Umm, condensed by his student al-Muzani in Mukhtasar al-Muzani, and expanded by al-Ghazali’s teacher Imam al-Haramayn al-Juwayni in Nihayat al-Matlab.\n\nAl-Ghazali then distilled Nihayat al-Matlab into three graduated masterworks: Al-Basit (expansive analysis for specialists), Al-Wasit (balanced juristic reasoning), and Al-Wajiz (a razor-sharp handbook using ingenious marginal symbols to reference Imam Abu Hanifah, Imam Malik, and al-Muzani).',
          },
          {
            headingAr: 'ثانياً: أثر الثلاثية في الرافعي والنووي ومناهج الأزهر',
            headingEn: 'Second: Enduring Impact on Al-Rafi‘i, Al-Nawawi & Al-Azhar',
            bodyAr:
              'بلغ «الوجيز» للغزالي منزلةً غير مسبوقة حتى شرحه الإمام عبد الكريم الرافعي في «فتح العزيز (الشرح الكبير)»، ثم اختصره الإمام النووي في «روضة الطالبين»، وهو ما جعل الغزالي حلقة الوصل الذهبية التي حفظت «كتاب الأم» ونقلته مُنقّحاً ومُحرّراً إلى قرون الأزهر الشريف وإلى الفقه الشافعي في مصر والشام واليمن وجنوب شرق آسيا.',
            bodyEn:
              'Al-Wajiz reached historic stature: Imam al-Rafi‘i wrote his monumental commentary Fath al-‘Aziz upon it, which Imam al-Nawawi distilled into Rawdat al-Talibin—making al-Ghazali the golden bridge carrying Kitab al-Umm into Al-Azhar’s halls and across Egypt, the Levant, Yemen, and Southeast Asia.',
          },
        ],
        rulingsAr: [
          'سلسلة الفقه الشافعي المتصلة: الأم (الشافعي) ← المختصر (المزني) ← نهاية المطلب (الجويني) ← البسيط والوسيط والوجيز (الغزالي) ← الروضة والمنهاج (النووي).',
          '«البسيط» للتوسع الفقهي، و«الوسيط» للتحرير والتعليل، و«الوجيز» للإيجاز والضبط والمقارنة المذهبية.',
          'جمع الغزالي بين عبقرية التبويب الفقهي والعمق الأصولي والبعد المقاصدي في آنٍ واحد.',
        ],
        rulingsEn: [
          'The unbroken Shafi‘i lineage runs from Al-Umm → Mukhtasar → Nihayat al-Matlab → Al-Basit/Wasit/Wajiz → Rawdat al-Talibin.',
          'Al-Basit teaches full depth, Al-Wasit balanced synthesis, and Al-Wajiz concise mastery and comparative notation.',
          'Al-Ghazali united structural brilliance, Usul rigor, and Maqasid insight.',
        ],
        sourceCitationAr: 'البسيط والوسيط والوجيز — الإمام أبو حامد الغزالي (مقدمات التحقيق والمنهج)',
        sourceCitationEn: 'Al-Basit, Al-Wasit & Al-Wajiz — Imam al-Ghazali (Methodological Introductions)',
        azharNoteAr: 'تُدرّس هذه السلسلة المذهبية في كلية الشريعة والقانون بجامعة الأزهر.',
        azharNoteEn: 'Taught as core Shafi‘i legal history at Al-Azhar’s Faculty of Sharia and Law.',
        keywords: ['البسيط', 'الوسيط', 'الوجيز', 'الغزالي', 'الشافعي', 'نهاية المطلب', 'مختصر المزني', 'النووي'],
      },
      {
        id: 'ghazali-fiqh-v5-c2-basit-methodology',
        volumeId: 'ghazali-fiqh-v5-trilogy-method',
        order: 14,
        readMinutes: 7,
        title: loc8(
          'منهج «البسيط» في بسط الأوجه الفقهية وتدريب ملكة الاجتهاد',
          'Methodology of Al-Basit: Expounding Juristic Reasoning & Legal Skill',
          'Méthode d’Al-Basît : développement des avis et formation du juriste',
          'Methode van Al-Basit: uitwerking van rechtsgronden en juristenvorming',
          'Methodik von Al-Basit: Entfaltung juristischer Begründungen',
          'el-Basît’in Fıkhî Vecihleri İnceleme ve İçtihat Melekesi Kazandırma Metodu',
          'Metodologi Al-Basith dalam Mengurai Wajh Fikih dan Melatih Nalar Hukum',
          'Metodologia di Al-Basit: ragionamento giuridico e formazione del giurista'
        ),
        subtitle: loc8(
          'التفريق بين «أقوال الشافعي» و«أوجه الأصحاب» و«الطرق»، وتعليل الأحكام بالمقاصد',
          'Distinguishing Imam’s sayings (Aqwal), disciples’ deductions (Awjuh), and reasoning by Maqasid',
          'Distinction entre paroles de l’Imam (Aqwâl), déductions (Awjuh) et finalités',
          'Onderscheid tussen uitspraken van de Imam (aqwal) en afleidingen (awjuh)',
          'Unterscheidung zwischen Aussagen des Imams (Aqwal) und Ableitungen (Awjuh)',
          'İmamın kavilleri (akvâl) ile ashabın vecihlerini (evcüh) ayırma metodu',
          'Membedakan Qaul Imam Syafi‘i, Wajh Ashhab, dan Thariqah dalam mazhab',
          'Distinzione tra detti dell’Imam (Aqwal), deduzioni (Awjuh) e finalità'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 83,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'لَعَلِمَهُ الَّذِينَ يَسْتَنبِطُونَهُ مِنْهُمْ',
            translationEn: 'Those among them who draw sound legal conclusions would surely know it.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي موسى الأشعري رضي الله عنه أن النبي ﷺ شبّه العلم النافع بالغيث فقال:',
          narratorEn: 'Narrated Abu Musa al-Ash‘ari (may Allah be pleased with him) that the Prophet ﷺ compared knowledge to rain:',
          textAr: '«مَثَلُ مَا بَعَثَنِي اللَّهُ بِهِ مِنَ الْهُدَى وَالْعِلْمِ كَمَثَلِ الْغَيْثِ الْكَثِيرِ أَصَابَ أَرْضًا، فَكَانَ مِنْهَا نَقِيَّةٌ قَبِلَتِ الْمَاءَ فَأَنْبَتَتِ الْكَلَأَ وَالْعُشْبَ الْكَثِيرَ.»',
          translationEn:
            '“The guidance and knowledge with which Allah sent me is like abundant rain falling on fertile earth that absorbs water and brings forth lush vegetation.”',
          sourceAr: 'صحيح البخاري (٧٩) وصحيح مسلم (٢٢٨٢)',
          sourceEn: 'Sahih al-Bukhari (79) & Sahih Muslim (2282)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: عمارة «البسيط» وتقريب الفقه بالضوابط والقواعد',
            headingEn: 'First: Architectural Clarity & Legal Maxims in Al-Basit',
            bodyAr:
              'يمتاز كتاب «البسيط» للغزالي بأنه لا يسرد الفروع مبعثرةً بل يردّها إلى «قواعد جامعة وضوابط عقلية» تُسهّل على طالب العلم استيعاب مئات المسائل بقاعدةٍ واحدة؛ كما يُدرّب الفقيه على التفريق الدقيق بين «أقوال الإمام الشافعي» (في القديم والجديد)، وبين «الأوجه» التي خرّجها أصحابه على أصوله، وبين «الطرق» في حكاية المذهب.\n\nوبذلك حوّل الغزالي الفقه من مجرد حفظٍ لفروعٍ متفرقة إلى صناعةٍ علميةٍ منضبطة تقوم على فهم العلة والمصلحة والقياس الصحيح.',
            bodyEn:
              'Al-Basit stands out by anchoring hundreds of detailed cases under unifying legal principles rather than listing disconnected rules. It trains jurists to distinguish the Imam’s own rulings (Aqwal, Qadim vs. Jadid), deductions by senior Shafi‘i scholars (Awjuh), and transmission paths (Turuq)—elevating Fiqh from rote memorization into principled juristic craft.',
          },
          {
            headingAr: 'ثانياً: ربط «البسيط» بالتقوى والإنصاف في الخلاف',
            headingEn: 'Second: Linking Juristic Depth with Fairness in Disagreement',
            bodyAr:
              'حرص الغزالي في «البسيط» و«الوسيط» على عرض أدلة المذاهب الأخرى — كالحنفية والمالكية — بعرضٍ علميٍّ نزيهٍ بعيدٍ عن التعصب، مما أعدّ الطالب الشافعي لاحترام الأئمة الأربعة وفهم أسباب اختلافهم الفقهي.',
            bodyEn:
              'Throughout Al-Basit and Al-Wasit, al-Ghazali presents the proofs of sister schools—especially Hanafi and Maliki jurists—with fair academic respect, nurturing broad-minded scholarship free of partisanship.',
          },
        ],
        rulingsAr: [
          'فهم «القواعد الفقهية والضوابط» في البسيط يُغني عن التيه في الفروع المتفرقة.',
          'التفريق بين قول الإمام ووجه الأصحاب ضروريٌّ لمعرفة الراجح والمعتمد في الفتوى الشافعية.',
          'الإنصاف مع المذاهب الأربعة سمةٌ ثابتةٌ في مدرسة الغزالي والأزهر الشريف.',
        ],
        rulingsEn: [
          'Mastering unifying legal maxims unlocks hundreds of branch rulings systematically.',
          'Distinguishing Imam al-Shafi‘i’s direct statements from later deductions ensures accurate attribution.',
          'Respectful fairness toward all four Sunni schools defines both al-Ghazali and Al-Azhar.',
        ],
        sourceCitationAr: 'البسيط في المذهب — الإمام أبو حامد الغزالي (مقدمات الكتب وأبواب الأصول والتخريج)',
        sourceCitationEn: 'Al-Basit fi al-Madhhab — Imam al-Ghazali',
        azharNoteAr: 'من المصادر الكبرى لتحقيق المذهب الشافعي وتدريب الملكة الفقهية.',
        azharNoteEn: 'Major classical authority for training Shafi‘i juristic mastery.',
        keywords: ['البسيط', 'القواعد الفقهية', 'أقوال الشافعي', 'أوجه الأصحاب', 'الغزالي', 'الفقه الشافعي'],
      },
      {
        id: 'ghazali-fiqh-v5-c3-wasit-wajiz-codes',
        volumeId: 'ghazali-fiqh-v5-trilogy-method',
        order: 15,
        readMinutes: 6,
        title: loc8(
          'عبقرية «الوسيط» و«الوجيز» والرموز المقارنة بين المذاهب',
          'Brilliance of Al-Wasit & Al-Wajiz and Comparative Madhhab Symbols',
          'Génie d’Al-Wasît et Al-Wajîz et système de symboles comparatifs',
          'Briljantheid van Al-Wasit & Al-Wajiz en vergelijkende rechtsschool-symbolen',
          'Genialität von Al-Wasit & Al-Wajiz sowie vergleichende Rechtsschulsymbole',
          'el-Vasît ve el-Vecîz’in Dehası ve Mezhepler Arası Karşılaştırma Rumuzları',
          'Kecerdasan Al-Wasith & Al-Wajiz serta Sistem Kode Perbandingan Mazhab',
          'Genio di Al-Wasit e Al-Wajiz e sistema di simboli comparativi'
        ),
        subtitle: loc8(
          'نظام الرموز المختصرة (ح، م، ز، و، ق) في «الوجيز» وتكامل الفقه مع «الإحياء»',
          'Al-Wajiz’s compact symbol code for comparative Fiqh and its harmony with Ihya’',
          'Code symbolique d’Al-Wajîz pour le Fiqh comparé et harmonie avec l’Ihyâ’',
          'Compact symbolensysteem van Al-Wajiz voor vergelijkend recht en eenheid met Ihya’',
          'Kompaktes Symbolsystem von Al-Wajiz für vergleichendes Recht und Einheit mit Ihya’',
          'el-Vecîz’deki kısaltma rumuzları ve fıkıh ile İhyâ’nın bütünlüğü',
          'Sistem kode ringkas Al-Wajiz dan keterpaduan fikih dengan Ihya’ Ulumuddin',
          'Sistema di sigle di Al-Wajiz per il Fiqh comparato e armonia con l’Ihya’'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 185,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
            translationEn: 'Allah intends for you ease and does not intend for you hardship.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أنس بن مالك رضي الله عنه أن النبي ﷺ قال:',
          narratorEn: 'Narrated Anas ibn Malik (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا.»',
          translationEn: '“Make things easy and do not make them difficult; give glad tidings and do not drive people away.”',
          sourceAr: 'صحيح البخاري (٦٩) وصحيح مسلم (١٧٣٤)',
          sourceEn: 'Sahih al-Bukhari (69) & Sahih Muslim (1734)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: ابتكار الرموز المذهبية في «الوجيز» وتيسير الفقه المقارن',
            headingEn: 'First: Pioneering Comparative Legal Notation in Al-Wajiz',
            bodyAr:
              'ابتكر الإمام الغزالي في كتابه «الوجيز» — وهو من أبدع مختصرات الفقه الإسلامي على الإطلاق — نظاماً رمزياً سبّاقاً لتقريب الفقه المقارن في حاشية المسألة: فرمز بحرف (ح) للإمام أبي حنيفة، وبحرف (م) للإمام مالك، وبحرف (ز) للإمام المزني، وبحرف (و) للوجه الضعيف أو المقابل، وبحرف (ق) للقول القديم للشافعي؛ فاستطاع القارئ في صفحةٍ واحدة أن يرى المعتمد الشافعي وموقع الخلاف المذهبي بلمحة بصر.',
            bodyEn:
              'In Al-Wajiz—one of the most admired legal handbooks in Islamic history—al-Ghazali pioneered a compact symbolic notation allowing a reader to grasp comparative jurisprudence at a glance: (ح) for Imam Abu Hanifah, (م) for Imam Malik, (ز) for al-Muzani, (و) for secondary Shafi‘i deductions, and (ق) for Imam al-Shafi‘i’s earlier view.',
          },
          {
            headingAr: 'ثانياً: التكامل الفريد بين الغزالي الفقيه والغزالي المربّي',
            headingEn: 'Second: Unity Between Al-Ghazali the Jurist & Al-Ghazali the Educator',
            bodyAr:
              'يُبرهن الجمع بين «البسيط والوسيط والوجيز» وبين «إحياء علوم الدين» على حقيقةٍ كبرى يؤكدها الأزهر الشريف: أن التصوّف السني الصادق لا ينفصل أبداً عن الفقه المنضبط، وأن الفقه الخالي من روح الخشوع والإخلاص يفقد أثره في تزكية الإنسان؛ فكان الغزالي نموذجاً فريداً للفقيه الشافعي الأصولي الذي أحيا الفقه بالروح وحمى الروح بضوابط الشريعة.',
            bodyEn:
              'Reading Al-Basit, Al-Wasit, and Al-Wajiz alongside Ihya’ Ulum al-Din proves a core Al-Azhar truth: authentic Sunni spirituality is inseparable from sound jurisprudence, and jurisprudence comes alive when infused with sincerity and presence of heart.',
          },
        ],
        rulingsAr: [
          '«الوسيط» يوازن بين التأصيل والتيسير، و«الوجيز» يجمع خلاصة المذهب الشافعي والمقارنة المذهبية بإيجاز بديع.',
          'التصوّف السني المنضبط عند الغزالي يقوم على التزام الفقه والكتاب والسنّة لا مخالفتها.',
          'التيسير العلمي في عرض الفقه وتبويبه من سنن العلماء المجدّدين.',
        ],
        rulingsEn: [
          'Al-Wasit balances legal proof with clarity, while Al-Wajiz distills the school with comparative symbols.',
          'Authentic Sunni spirituality strictly upholds Sharia jurisprudence rather than departing from it.',
          'Clear, accessible organization of knowledge is a hallmark of great Islamic renewers.',
        ],
        sourceCitationAr: 'الوسيط في المذهب والوجيز في فقه الإمام الشافعي — الإمام أبو حامد الغزالي',
        sourceCitationEn: 'Al-Wasit & Al-Wajiz fi Fiqh al-Imam al-Shafi‘i — Imam al-Ghazali',
        azharNoteAr: 'نموذج متكامل للمنهج الأزهري الجامع بين الفقه والأصول والتزكية.',
        azharNoteEn: 'Quintessential Al-Azhar synthesis uniting Fiqh, Usul, and Tazkiyah.',
        keywords: ['الوسيط', 'الوجيز', 'رموز الوجيز', 'الفقه المقارن', 'الغزالي', 'الشافعي'],
      },
    ],
  },
  {
    id: 'ghazali-fiqh-v6-ibadat-wasit-wajiz',
    number: 6,
    wingId: 'fiqh-trilogy',
    title: loc8(
      'المجلد السادس (الفقه الشافعي): فقه العبادات في «الوسيط» و«الوجيز»',
      'Volume 6 (Shafi‘i Fiqh): Worship Jurisprudence in Al-Wasit & Al-Wajiz',
      'Tome 6 (Fiqh Châfi‘ite) : Le Culte dans Al-Wasît et Al-Wajîz',
      'Deel 6 (Shafi‘i Fiqh): Aanbiddingsrecht in Al-Wasit & Al-Wajiz',
      'Band 6 (Schafi‘i-Fiqh): Gottesdienstrecht in Al-Wasit & Al-Wajiz',
      '6. Cilt (Şâfiî Fıkhı): el-Vasît ve el-Vecîz’de İbadetler Fıkhı',
      'Jilid 6 (Fikih Syafi‘i): Fikih Ibadah dalam Al-Wasith dan Al-Wajiz',
      'Volume 6 (Fiqh Sciafiita): Diritto del Culto in Al-Wasit e Al-Wajiz'
    ),
    subtitle: loc8(
      'الطهارة والصلاة والجماعة، الزكاة والصيام والاعتكاف، ومناسك الحج والعمرة بتحرير الغزالي',
      'Purification, prayer, Zakah, fasting, I‘tikaf, and Hajj & Umrah as codified by al-Ghazali',
      'Purification, prière, Zakât, jeûne, I‘tikâf et Hajj codifiés par al-Ghazâlî',
      'Reiniging, gebed, zakah, vasten, i‘tikaf en hadj zoals geordend door al-Ghazali',
      'Reinheit, Gebet, Zakah, Fasten, I‘tikaf und Hadsch in al-Ghazalis Darstellung',
      'Gazzâlî’nin tahkikiyle tahâret, namaz, zekât, oruç ve hac fıkhı',
      'Thaharah, shalat, zakat, puasa, itikaf, dan haji dalam tahqiq Imam Al-Ghazali',
      'Purificazione, preghiera, Zakah, digiuno e Hajj nella codificazione di al-Ghazali'
    ),
    overviewAr:
      'يعرض هذا المجلد التحرير الفقهي الدقيق للعبادات الخمس في «الوسيط» و«الوجيز» للإمام الغزالي: كيف صاغ شروط وأركان الطهارة والصلاة والزكاة والصيام والحج بوضوحٍ تعليميٍّ محكم يجمع بين صرامة الدليل الشافعي والتيسير على المكلّف.',
    overviewEn:
      'This volume presents Imam al-Ghazali’s crisp legal codification of the five pillars of worship across Al-Wasit and Al-Wajiz—organizing purification, prayer, Zakah, fasting, and Hajj with pedagogical precision and practical clarity.',
    chapters: [
      {
        id: 'ghazali-fiqh-v6-c1-taharah-salah',
        volumeId: 'ghazali-fiqh-v6-ibadat-wasit-wajiz',
        order: 16,
        readMinutes: 7,
        title: loc8(
          'فقه الطهارة والمياه والصلاة والجماعة في «الوسيط» و«الوجيز»',
          'Purification, Waters, Prayer & Congregation in Al-Wasit & Al-Wajiz',
          'Purification, eaux, prière et prière en commun dans Al-Wasît et Al-Wajîz',
          'Reiniging, water, gebed en gezamenlijk gebed in Al-Wasit & Al-Wajiz',
          'Reinheit, Wasser, Gebet und Gemeinschaftsgebet in Al-Wasit & Al-Wajiz',
          'el-Vasît ve el-Vecîz’de Tahâret, Sular, Namaz ve Cemaat Fıkhı',
          'Fikih Thaharah, Air, Shalat, dan Jamaah dalam Al-Wasith dan Al-Wajiz',
          'Purificazione, acque, preghiera e congregazione in Al-Wasit e Al-Wajiz'
        ),
        subtitle: loc8(
          'ضبط النواقض والأركان، وصلاة المريض والمسافر، وأحكام القدوة والإمامة بوضوح الغزالي',
          'Nullifiers, pillars, prayer of the ill and traveler, and leadership rules clearly structured',
          'Annulatifs, piliers, prière du malade et du voyageur et règles d’imamat',
          'Verbrekers, pilaren, gebed van zieken en reizigers en regels voor voorgangers',
          'Ungültigmacher, Säulen, Kranken- und Reisegebet sowie Vorbeterregeln',
          'Abdesti bozanlar, namazın rükünleri, hasta ve yolcu namazı ile imamet',
          'Pembatal wudhu, rukun shalat, shalat orang sakit dan musafir, serta fikih imamah',
          'Cause di rottura, pilastri, preghiera del malato e del viaggiatore'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 222,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ',
            translationEn: 'Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن مالك بن الحويرث رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Malik ibn al-Huwayrith (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي.»',
          translationEn: '“Pray as you have seen me praying.”',
          sourceAr: 'صحيح البخاري (٦٣١)',
          sourceEn: 'Sahih al-Bukhari (631)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: هندسة أبواب الطهارة وإزالة المشقة في «الوجيز»',
            headingEn: 'First: Structured Clarity & Removing Hardship in Purification',
            bodyAr:
              'يُقدّم الغزالي في «الوسيط» و«الوجيز» أبواب الطهارة بأسلوبٍ تعليميٍّ محكم يقسّم فيه الطهارة إلى رفع الحدث وإزالة الخبث، ويُحرّر ضوابط العفو عن اليسير مما يشقّ الاحتراز منه كطين الشارع والدم اليسير؛ بناءً على قاعدة الشريعة «المشقة تجلب التيسير»، كما يضبط أحكام صاحب الجبيرة وسلس البول لئلا ينقطع المريض عن صلاته.',
            bodyEn:
              'In Al-Wasit and Al-Wajiz, al-Ghazali organizes purification with pedagogical clarity, codifying compassionate dispensations for minor unavoidable traces (“hardship brings ease”) as well as clear rulings for medical bandages and chronic conditions so illness never severs a believer from prayer.',
          },
          {
            headingAr: 'ثانياً: أحكام الصلاة والائتمام ورخص المريض والمسافر',
            headingEn: 'Second: Prayer Pillars, Congregation & Dispensations for Illness/Travel',
            bodyAr:
              'يحصر الغزالي شروط الصلاة وأركانها وأبعاضها وهيئاتها بدقة، ويفصّل أحكام اقتداء المأموم بالإمام وشروط متابعته، ويُقرّر أن المريض يصلي قائماً فإن عجز فقاعداً فإن عجز فعلى جنبٍ أو مستلقياً يومئ برأسه أو بطرفه دون أن تسقط الصلاة عنه ما دام عقله حاضراً؛ رحمةً ورفقاً.',
            bodyEn:
              'Al-Ghazali clearly classifies prayer prerequisites, pillars, major Sunnahs, and congregation etiquette, confirming that a sick person prays standing, or seated, or lying down by gentle gestures—keeping the spiritual connection of Salah alive with mercy.',
          },
        ],
        rulingsAr: [
          'المشقة تجلب التيسير: يُعفى في المذهب الشافعي عما يشق الاحتراز منه من يسير النجاسات غير المغلّظة.',
          'المريض يصلي على هيئته المستطاعة (قائماً أو جالساً أو مضطجعاً) ولا حرج عليه.',
          'سجود السهو يجبر ترك الأبعاض والشك في الركعات، ولا يُسقط الأركان التي يجب الإتيان بها.',
        ],
        rulingsEn: [
          'Hardship brings ease: minor unavoidable impurities are excused in Shafi‘i Fiqh.',
          'An ill worshipper prays in whichever posture is medically possible without hardship.',
          'Prostration of forgetfulness remedies major Sunnahs and doubt, while missed pillars must be performed.',
        ],
        sourceCitationAr: 'الوسيط والوجيز — الإمام أبو حامد الغزالي (كتابي الطهارة والصلاة)',
        sourceCitationEn: 'Al-Wasit & Al-Wajiz — Imam al-Ghazali (Books of Purification & Prayer)',
        azharNoteAr: 'تحرير شافعي معتمد وموافق لأحكام التيسير الفقهي بالأزهر.',
        azharNoteEn: 'Authoritative Shafi‘i synthesis aligned with Al-Azhar’s principle of ease.',
        keywords: ['الوسيط', 'الوجيز', 'الطهارة', 'الصلاة', 'صلاة المريض', 'الغزالي', 'الشافعي'],
      },
      {
        id: 'ghazali-fiqh-v6-c2-zakah-sawm',
        volumeId: 'ghazali-fiqh-v6-ibadat-wasit-wajiz',
        order: 17,
        readMinutes: 6,
        title: loc8(
          'فقه الزكاة ومصارفها وفقه الصيام والاعتكاف في «الوسيط» و«الوجيز»',
          'Zakah Distribution, Fasting & I‘tikaf in Al-Wasit & Al-Wajiz',
          'Zakât, jeûne et I‘tikâf dans Al-Wasît et Al-Wajîz',
          'Zakah, vasten en i‘tikaf in Al-Wasit & Al-Wajiz',
          'Zakah, Fasten und I‘tikaf in Al-Wasit & Al-Wajiz',
          'el-Vasît ve el-Vecîz’de Zekât, Oruç ve İtikâf Hükümleri',
          'Fikih Zakat, Puasa, dan Itikaf dalam Al-Wasith dan Al-Wajiz',
          'Zakah, digiuno e I‘tikaf in Al-Wasit e Al-Wajiz'
        ),
        subtitle: loc8(
          'تحرير الزكاة في التجارة والديون، وتفصيل كفارات الصوم والفدية، وضوابط الاعتكاف',
          'Commercial Zakah and debts, fasting expiations and Fidyah, and I‘tikaf regulations',
          'Zakât commerciale et dettes, compensations du jeûne et règles de l’I‘tikâf',
          'Handelszakah, vastencompensatie en regels voor i‘tikaf',
          'Handelszakah, Fastenausgleich und Regeln des I‘tikaf',
          'Ticaret ve alacak zekâtı, oruç fidye-kefareti ve itikâf esasları',
          'Zakat dagang dan piutang, fidyah puasa, serta ketentuan itikaf',
          'Zakah commerciale, riscatto del digiuno e norme dell’I‘tikaf'
        ),
        quranEvidence: [
          {
            surah: 9,
            ayah: 103,
            surahNameAr: 'سورة التوبة',
            surahNameEn: 'Surah At-Tawbah',
            textAr: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا وَصَلِّ عَلَيْهِمْ ۖ إِنَّ صَلَاتَكَ سَكَنٌ لَّهُمْ',
            translationEn:
              'Take from their wealth a charity by which you purify them and cause them increase, and pray for them. Indeed, your prayers are reassurance for them.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ.»',
          translationEn:
            '“Whoever fasts Ramadan out of sincere faith and seeking reward will have his past sins forgiven.”',
          sourceAr: 'صحيح البخاري (٣٨) وصحيح مسلم (٧٦٠)',
          sourceEn: 'Sahih al-Bukhari (38) & Sahih Muslim (760)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: تحرير زكاة التجارة والمصارف في «الوسيط»',
            headingEn: 'First: Trade Zakah & Equitable Distribution in Al-Wasit',
            bodyAr:
              'يضبط الغزالي زكاة عروض التجارة بتقويم البضاعة المعدّة للبيع آخر الحول بسعر السوق مضافةً إليها السيولة والديون المرجوة، ويُؤصّل جواز تعجيل الزكاة قبل تمام الحول إذا اشتدّت حاجة الفقراء أو نزلت بالناس جائحةٌ أو أزمة، تحقيقاً لمقصد التكافل الفوري.',
            bodyEn:
              'Al-Ghazali codifies business Zakah by valuing trade inventory at market price at year-end alongside liquid cash and collectible receivables, and affirms advancing Zakah early whenever urgent poverty or community crises arise.',
          },
          {
            headingAr: 'ثانياً: ضوابط الصيام والقضاء والفدية والاعتكاف في «الوجيز»',
            headingEn: 'Second: Fasting, Make-Up, Fidyah & I‘tikaf in Al-Wajiz',
            bodyAr:
              'يُلخّص الغزالي شروط الصوم وأركانه وأعذار الإفطار بإيجازٍ بديع؛ فيُقرّر أن من أفطر لمرضٍ يُرجى شفاؤه أو سفرٍ قضى قبل رمضان التالي، وأن الحامل والمرضع إذا خافتا على نفسيهما فعليهما القضاء فقط، وإن خافتا على الولد فقط فعليهما القضاء مع الفدية في المعتمد الشافعي، وأن العاجز المزمن عليه الفدية فقط دون قضاء.',
            bodyEn:
              'Al-Wajiz summarizes fasting rules crisply: temporary illness and travel require making up missed days, chronically unable individuals give Fidyah without make-up, and pregnant or nursing mothers are fully accommodated to safeguard maternal and infant health.',
          },
        ],
        rulingsAr: [
          'يجوز تعجيل إخراج الزكاة قبل تمام الحول عند حاجة الفقراء أو الكوارث.',
          'تُقوّم عروض التجارة آخر الحول بقيمتها السوقية ويُخرج منها ٢.٥٪.',
          'الاعتكاف صحيحٌ في كل مسجدٍ بقدر الطمأنينة مع النية، وتزول أحكامه بالخروج لغير حاجةٍ إنسانية.',
        ],
        rulingsEn: [
          'Zakah may be paid in advance during urgent community need or hardship.',
          'Trade inventory is valued at year-end market value at the 2.5% rate.',
          'I‘tikaf is valid in any mosque with intention, allowing brief exits for essential human needs.',
        ],
        sourceCitationAr: 'الوسيط والوجيز — الإمام الغزالي (كتابي الزكاة والصيام والاعتكاف)',
        sourceCitationEn: 'Al-Wasit & Al-Wajiz — Imam al-Ghazali (Books of Zakah, Fasting & I‘tikaf)',
        azharNoteAr: 'متسق مع فتاوى الأزهر ودار الإفتاء المصرية في الزكاة والصيام.',
        azharNoteEn: 'Aligned with Al-Azhar and Dar al-Ifta Zakah and fasting jurisprudence.',
        keywords: ['الوسيط', 'الوجيز', 'الزكاة', 'تعجيل الزكاة', 'الصيام', 'الاعتكاف', 'الغزالي'],
      },
      {
        id: 'ghazali-fiqh-v6-c3-hajj-wajiz',
        volumeId: 'ghazali-fiqh-v6-ibadat-wasit-wajiz',
        order: 18,
        readMinutes: 6,
        title: loc8(
          'فقه الحج والعمرة والمحظورات والهدي في «الوسيط» و«الوجيز»',
          'Hajj, Umrah, Ihram Prohibitions & Expiations in Al-Wasit & Al-Wajiz',
          'Hajj, ‘Omra, interdits de l’Ihrâm et compensations dans Al-Wajîz',
          'Hadj, Umrah, ihram-regels en compensaties in Al-Wasit & Al-Wajiz',
          'Hadsch, Umra, Ihram-Regeln und Ausgleich in Al-Wasit & Al-Wajiz',
          'el-Vasît ve el-Vecîz’de Hac, Umre, İhram Yasakları ve Cezalar',
          'Fikih Haji, Umrah, Larangan Ihram, dan Dam dalam Al-Wasith & Al-Wajiz',
          'Hajj, Umrah, divieti dell’Ihram ed espiazioni in Al-Wasit e Al-Wajiz'
        ),
        subtitle: loc8(
          'أنساك الحج الثلاثة (الإفراد والتمتع والقران)، وشروط الاستطاعة، وحكم الفوات والإحصار',
          'Three modes of Hajj (Ifrad, Tamattu‘, Qiran), ability criteria, and obstruction rules',
          'Trois formes du Hajj, critères de capacité et règles en cas d’empêchement',
          'Drie vormen van hadj, bekwaamheid en regels bij verhindering',
          'Drei Formen der Hadsch, Befähigung und Regeln bei Verhinderung',
          'Haccın üç şekli (ifrad, temettu, kıran), istitâat ve ihsar hükümleri',
          'Tiga jenis haji (ifrad, tamattu, qiran), istitha‘ah, dan hukum ihshar',
          'Tre modalità del Hajj, requisiti di capacità e norme sull’impedimento'
        ),
        quranEvidence: [
          {
            surah: 3,
            ayah: 97,
            surahNameAr: 'سورة آل عمران',
            surahNameEn: 'Surah Aal-‘Imran',
            textAr: 'وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا',
            translationEn: 'And due to Allah from the people is a pilgrimage to the House—for whoever is able to find thereto a way.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ.»',
          translationEn:
            '“One Umrah to the next expiates what lies between them, and an accepted Hajj has no reward less than Paradise.”',
          sourceAr: 'صحيح البخاري (١٧٧٣) وصحيح مسلم (١٣٤٩)',
          sourceEn: 'Sahih al-Bukhari (1773) & Sahih Muslim (1349)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: أنواع النسك وشروط الاستطاعة الآمنة',
            headingEn: 'First: Modes of Pilgrimage & Safe Ability Conditions',
            bodyAr:
              'يضبط الغزالي شروط الاستطاعة في الحج بتوفر الزاد والراحلة الفاضلة عن حاجة أهله وديونه، وأمن الطريق، والقدرة البدنية؛ فإن عجز بدناً بكبرٍ أو مرضٍ مزمنٍ مع يسار المال وجب أن يُنيب عنه من يحجّ عنه (الحج بالإنابة). ويشرح الأنساك الثلاثة: الإفراد (وهو الأفضل في المذهب الشافعي عند الغزالي إذا اعتمر بعده)، والتمتع، والقران، ودم التمتع والقران (أو صيام عشرة أيام: ثلاثة في الحج وسبعة إذا رجع).',
            bodyEn:
              'Al-Ghazali defines Hajj ability as having surplus travel funds beyond family needs and debts, safe passage, and physical capability—permitting proxy Hajj for the permanently incapacitated. He clearly distinguishes Ifrad, Tamattu‘, and Qiran along with the sacrifice or ten-day fast required for Tamattu‘ and Qiran.',
          },
          {
            headingAr: 'ثانياً: دماء الجبران والتيسير في الإحصار',
            headingEn: 'Second: Compensatory Expiations & Relief in Obstruction',
            bodyAr:
              'يُرتّب الغزالي في «الوجيز» دماء الحج بوضوحٍ هندسيٍّ نادر (دم الترتيب والتقدير، ودم التخيير والتقدير كفدية الأذى في حلق الشعر لمرضٍ: شاة أو إطعام ستة مساكين أو صيام ثلاثة أيام)، ويُبيّن رخصة التحلّل عند «الإحصار» (المنع القهري من إتمام النسك) رحمةً بالحجاج.',
            bodyEn:
              'Al-Wajiz organizes pilgrimage expiations with remarkable clarity—including the merciful choice for medically necessary violations (a sheep, feeding six needy people, or fasting three days)—and the dispensation to exit Ihram cleanly if forcibly prevented from completing Hajj.',
          },
        ],
        rulingsAr: [
          'الاستطاعة في الحج تشمل أمن الطريق والقدرة المالية الفاضلة عن الديون ونفقة الأهل.',
          'فدية الأذى (كحلق الشعر أو تغطية الرأس لمرض) على التخيير: شاة أو إطعام ستة مساكين أو صيام ثلاثة أيام.',
          'تُشرع الإنابة في الحج والعمرة عن المعضوب العاجز بدناً وعن المتوفى القادر قبل موته.',
        ],
        rulingsEn: [
          'Ability for Hajj requires safe travel and surplus financial means beyond debts and family care.',
          'Medical Ihram accommodations allow a choice of sacrifice, feeding six needy persons, or fasting three days.',
          'Proxy Hajj and Umrah are valid for the permanently incapacitated or deceased.',
        ],
        sourceCitationAr: 'الوسيط والوجيز — الإمام الغزالي (كتاب الحج والعمرة والمحظورات)',
        sourceCitationEn: 'Al-Wasit & Al-Wajiz — Imam al-Ghazali (Book of Hajj & Umrah)',
        azharNoteAr: 'مرجع فقهي شافعي معتمد في مناسك الحج والتيسير على الحجاج.',
        azharNoteEn: 'Trusted Shafi‘i reference for Hajj guidance and ease.',
        keywords: ['الحج', 'العمرة', 'التمتع', 'الإفراد', 'فدية الأذى', 'الوسيط', 'الوجيز', 'الغزالي'],
      },
    ],
  },
  {
    id: 'ghazali-fiqh-v7-muamalat-usrah-qada',
    number: 7,
    wingId: 'fiqh-trilogy',
    title: loc8(
      'المجلد السابع (الفقه الشافعي): المعاملات والأسرة والقضاء في الثلاثية',
      'Volume 7 (Shafi‘i Fiqh): Commerce, Family & Judiciary in the Trilogy',
      'Tome 7 (Fiqh Châfi‘ite) : Commerce, Famille et Justice dans la Trilogie',
      'Deel 7 (Shafi‘i Fiqh): Handel, Gezin & Rechtspraak in de Trilogie',
      'Band 7 (Schafi‘i-Fiqh): Handel, Familie & Gerichtsbarkeit in der Trilogie',
      '7. Cilt (Şâfiî Fıkhı): Üçlemede Muâmelât, Aile ve Yargı Fıkhı',
      'Jilid 7 (Fikih Syafi‘i): Muamalah, Keluarga, dan Peradilan dalam Trilogi',
      'Volume 7 (Fiqh Sciafiita): Commercio, Famiglia e Giustizia nella Trilogia'
    ),
    subtitle: loc8(
      'تحرير العقود والشركات والوقف في «البسيط والوسيط»، والنكاح والمواريث والقضاء في «الوجيز»',
      'Contracts, partnerships & Waqf in Al-Basit/Wasit; family, inheritance & courts in Al-Wajiz',
      'Contrats, sociétés et Waqf ; mariage, successions et tribunaux dans Al-Wajîz',
      'Contracten, vennootschappen & waqf; gezin, erfrecht & rechtspraak in Al-Wajiz',
      'Verträge, Gesellschaften & Waqf; Ehe, Erbrecht & Gerichtsbarkeit in Al-Wajiz',
      'Sözleşmeler, şirketler, vakıf; nikâh, miras ve yargı hükümleri',
      'Akad, syirkah, dan wakaf; nikah, waris, serta peradilan dalam Al-Wasith dan Al-Wajiz',
      'Contratti, società e Waqf; famiglia, successioni e tribunali in Al-Wajiz'
    ),
    overviewAr:
      'يجمع المجلد السابع خلاصة تحرير الإمام الغزالي في «البسيط والوسيط والوجيز» لقانون المعاملات المدنية والتجارية (البيوع والشركات والمضاربة والوكالة والوقف)، وقانون الأسرة والمواريث، ونظام القضاء والعدل الاجتماعي.',
    overviewEn:
      'Volume 7 synthesizes Imam al-Ghazali’s mature Shafi‘i jurisprudence across civil and commercial contracts (sales, partnerships, Mudarabah, agency, and Waqf), family and inheritance law, and judicial equity.',
    chapters: [
      {
        id: 'ghazali-fiqh-v7-c1-muamalat-qirad',
        volumeId: 'ghazali-fiqh-v7-muamalat-usrah-qada',
        order: 19,
        readMinutes: 7,
        title: loc8(
          'البيوع والشركات والمضاربة (القراض) والوقف في «البسيط» و«الوسيط»',
          'Sales, Partnerships, Profit-Sharing (Qirad) & Waqf in Al-Basit & Al-Wasit',
          'Ventes, sociétés, commandite (Qirâd) et Waqf dans Al-Basît et Al-Wasît',
          'Handel, vennootschappen, winstdeling (qirad) & waqf in Al-Basit en Al-Wasit',
          'Handel, Partnerschaften, Gewinnbeteiligung (Qirad) & Waqf in Al-Basit und Al-Wasit',
          'el-Basît ve el-Vasît’te Satım, Şirket, Mudârebe (Kırâz) ve Vakıf',
          'Jual Beli, Syirkah, Mudharabah (Qiradh), dan Wakaf dalam Al-Basith & Al-Wasith',
          'Vendite, società, partecipazione agli utili (Qirad) e Waqf'
        ),
        subtitle: loc8(
          'شروط استثمار المال بالمضاربة العادلة، وأمانة الشريك، وضوابط حماية الأوقاف',
          'Fair Mudarabah investment, partner fiduciary duty, and safeguarding endowments',
          'Investissement équitable en Mudâraba, loyauté des associés et protection des Waqfs',
          'Eerlijke mudarabah-investering, vertrouwensplicht van partners en bescherming van waqf',
          'Faire Mudarabah-Finanzierung, Treuepflicht der Partner und Schutz von Stiftungen',
          'Adil mudârebe yatırımı, ortaklık emaneti ve vakıfların korunması',
          'Investasi mudharabah yang adil, amanah mitra, dan perlindungan harta wakaf',
          'Investimento equo Mudarabah, dovere fiduciario e tutela dei Waqf'
        ),
        quranEvidence: [
          {
            surah: 5,
            ayah: 1,
            surahNameAr: 'سورة المائدة',
            surahNameEn: 'Surah Al-Ma’idah',
            textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ',
            translationEn: 'O you who believe, fulfill all obligations and contracts.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه في الحديث القدسي الصحيح عن الله عز وجل:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) in a Hadith Qudsi:',
          textAr: '«أَنَا ثَالِثُ الشَّرِيكَيْنِ مَا لَمْ يَخُنْ أَحَدُهُمَا صَاحِبَهُ، فَإِذَا خَانَهُ خَرَجْتُ مِنْ بَيْنِهِمَا.»',
          translationEn:
            '“I am the third partner of two partners so long as neither betrays the other; once one betrays his partner, I depart from between them.”',
          sourceAr: 'سنن أبي داود (٣٣٨٣) والحاكم — حديث حسن',
          sourceEn: 'Sunan Abi Dawud (3383) — Hasan',
          gradeAr: 'حديث حسن',
          gradeEn: 'Hasan',
        },
        sections: [
          {
            headingAr: 'أولاً: فقه الاستثمار بالمضاربة (القراض) والعدل في المخاطر',
            headingEn: 'First: Fair Profit-Sharing (Qirad / Mudarabah) & Risk Justice',
            bodyAr:
              'يُحرّر الإمام الغزالي في «الوسيط» و«الوجيز» عقد «القراض» (المضاربة الشرعية) بوصفه البديل الإنتاجي العادل عن الربا؛ حيث يدفع صاحب المال رأس المال ويقوم العامل بالخبرة والتجارة، ويقتسمان الربح بنسبةٍ شائعةٍ معلومةٍ (كالنصف أو الثلث) لا بمبلغٍ مقطوعٍ يظلم أحد الطرفين، فإن وقعت خسارةٌ بلا تفريطٍ تحمّلها رأس المال وخسر العامل جهده، فلا يضمن العامل إلا عند التعدي أو مخالفة الشرط.',
            bodyEn:
              'Al-Ghazali codifies Qirad (Mudarabah) as the ethical, productive alternative to interest: an investor provides capital while an entrepreneur provides skill, sharing actual profits by an agreed ratio rather than a fixed guaranteed sum. Unavoidable commercial losses fall on capital while the manager loses effort—creating true partnership justice.',
          },
          {
            headingAr: 'ثانياً: ضوابط العقود ومنع التغرير والغبن الفاحش',
            headingEn: 'Second: Contract Integrity, Partnerships & Waqf Stewardship',
            bodyAr:
              'يجمع الغزالي في أبواب البيع والشركة والوكالة والإجارة والوقف بين دقة الصياغة الشافعية ومقصد استقرار المعاملات؛ فيُشدّد على وضوح العقود وكتابة الديون ومنع شروط الظلم والغرر، وعلى صيانة ناظر الوقف لأصل الوقف وتنميته وصرف غلّته في مصارف العلم والفقراء بأمانةٍ تامة.',
            bodyEn:
              'Across sales, partnerships, agency, leasing, and endowments, al-Ghazali stresses written clarity, forbidding deceptive terms, and strict fiduciary stewardship of Waqf trustees directing yields faithfully to education and social welfare.',
          },
        ],
        rulingsAr: [
          'المضاربة الشرعية (القراض) تقوم على المشاركة في الربح بنسبةٍ معلومة، ولا يجوز ضمان رأس المال على العامل الأمين.',
          'الوفاء بالعقود والشفافية في الشراكات سببٌ للبركة ومنع الخصومات.',
          'ناظر الوقف أمينٌ مسؤولٌ عن عمارة الوقف وتوجيه ريعه إلى مستحقيه دون محاباة.',
        ],
        rulingsEn: [
          'Mudarabah shares actual profit by agreed ratio; a faithful manager cannot be forced to guarantee capital.',
          'Honoring contracts and transparency invite blessing and prevent litigation.',
          'Waqf trustees bear strict fiduciary responsibility to maintain assets and serve beneficiaries.',
        ],
        sourceCitationAr: 'البسيط والوسيط والوجيز — الإمام الغزالي (أبواب البيوع والشركة والقراض والوقف)',
        sourceCitationEn: 'Al-Basit, Al-Wasit & Al-Wajiz — Imam al-Ghazali (Sales, Partnerships, Qirad & Waqf)',
        azharNoteAr: 'مرجع أصيل لفقه الاستثمار الإسلامي والشراكات المعاصرة.',
        azharNoteEn: 'Classical authority for modern Islamic partnership finance.',
        keywords: ['المضاربة', 'القراض', 'الشركة', 'البيوع', 'الوقف', 'البسيط', 'الوسيط', 'الوجيز', 'الغزالي'],
      },
      {
        id: 'ghazali-fiqh-v7-c2-usrah-faraid',
        volumeId: 'ghazali-fiqh-v7-muamalat-usrah-qada',
        order: 20,
        readMinutes: 6,
        title: loc8(
          'فقه الأسرة والنكاح والطلاق والمواريث في «الوسيط» و«الوجيز»',
          'Family Law, Marriage, Divorce & Inheritance in Al-Wasit & Al-Wajiz',
          'Droit de la famille, mariage, divorce et successions dans Al-Wajîz',
          'Familierecht, huwelijk, scheiding & erfrecht in Al-Wasit & Al-Wajiz',
          'Familienrecht, Ehe, Scheidung & Erbrecht in Al-Wasit & Al-Wajiz',
          'el-Vasît ve el-Vecîz’de Aile, Nikâh, Talak ve Miras Fıkhı',
          'Fikih Keluarga, Nikah, Talak, dan Waris dalam Al-Wasith & Al-Wajiz',
          'Diritto di famiglia, matrimonio, divorzio e successioni in Al-Wajiz'
        ),
        subtitle: loc8(
          'حفظ حقوق الزوجين والأولاد، وإجراءات التحكيم الأسري، ودقة قسمة التركات',
          'Protecting spouses and children, family arbitration, and precise estate division',
          'Protection des époux et enfants, arbitrage familial et partage successoral',
          'Bescherming van gezin, familiebemiddeling en nauwkeurige boedelverdeling',
          'Schutz von Ehegatten und Kindern, Familienschlichtung und Erbteilung',
          'Aile haklarının korunması, hakemlik ve miras paylaşımı',
          'Perlindungan hak keluarga, mediasi hakamain, dan pembagian waris',
          'Tutela dei coniugi e figli, arbitrato familiare e divisione ereditaria'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 35,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'وَإِنْ خِفْتُمْ شِقَاقَ بَيْنِهِمَا فَابْعَثُوا حَكَمًا مِّنْ أَهْلِهِ وَحَكَمًا مِّنْ أَهْلِهَا إِن يُرِيدَا إِصْلَاحًا يُوَفِّقِ اللَّهُ بَيْنَهُمَا',
            translationEn:
              'And if you fear dissension between the two, send an arbitrator from his people and an arbitrator from her people. If they both desire reconciliation, Allah will cause it between them.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا، وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ خُلُقًا.»',
          translationEn:
            '“The most complete of believers in faith are those with the finest character, and the best of you are those who are best in character toward their wives.”',
          sourceAr: 'سنن الترمذي (١١٦٢) — حديث حسن صحيح',
          sourceEn: 'Sunan al-Tirmidhi (1162) — Hasan Sahih',
          gradeAr: 'حديث حسن صحيح',
          gradeEn: 'Hasan Sahih',
        },
        sections: [
          {
            headingAr: 'أولاً: صيانة الأسرة وحقوق المرأة في «الوجيز»',
            headingEn: 'First: Safeguarding the Family & Women’s Rights in Al-Wajiz',
            bodyAr:
              'يُقرّر الغزالي في كتاب النكاح والخلع والطلاق والنفقات من «الوجيز» كل ضمانات الكرامة للزوجة والأسرة في المذهب الشافعي: حق المهر الكامل، وحق السكنى والنفقة المناسبة، وحق الخلع والفسخ عند الضرر أو الإعسار بالنفقة، وتحريم الإضرار أو التلاعب بألفاظ الطلاق، وبعث الحكمين العدلين للإصلاح قبل وقوع الشقاق النهائي.',
            bodyEn:
              'Across the Marriage, Khul‘, Divorce, and Maintenance books of Al-Wajiz, al-Ghazali codifies full safeguards for wives and children: exclusive dower ownership, dignified housing and maintenance, access to Khul‘ or judicial relief for harm or non-support, and family arbitration before separation.',
          },
          {
            headingAr: 'ثانياً: تحرير المواريث والوصايا وحفظ أموال الأيتام',
            headingEn: 'Second: Precision in Inheritance & Protecting Orphans’ Property',
            bodyAr:
              'يُحكم الغزالي أبواب الفرائض والوصايا والحجر على مال اليتيم حتى يبلغ رشده؛ فيُلزم الوصي باستثمار مال اليتيم وتنميته بالأمانة وتوثيق حساباته، وتسليمه له كاملاً بالإشهاد عند بلوغه الرشد، تطبيقاً لقوله تعالى ﴿فَإِنْ آنَسْتُم مِّنْهُمْ رُشْدًا فَادْفَعُوا إِلَيْهِمْ أَمْوَالَهُمْ﴾.',
            bodyEn:
              'Al-Ghazali pairs precise inheritance distribution with strict guardianship of orphans’ assets—requiring guardians to invest and document an orphan’s property faithfully and hand it over in full upon financial maturity.',
          },
        ],
        rulingsAr: [
          'تقديم الصلح والتحكيم الأسري على الطلاق منهجٌ قرآنيٌّ راسخٌ في «الوسيط» و«الوجيز».',
          'الوصي على مال اليتيم أمينٌ مسؤولٌ عن حفظه وتنميته وتسليمه عند الرشد.',
          'توثيق الحقوق المالية الزوجية والمواريث يمنع النزاع ويحفظ الأرحام.',
        ],
        rulingsEn: [
          'Reconciliation and family mediation always precede divorce.',
          'Guardians of orphans’ wealth must safeguard, prudently grow, and return it upon maturity.',
          'Clear documentation of marital and estate rights preserves kinship harmony.',
        ],
        sourceCitationAr: 'الوسيط والوجيز — الإمام الغزالي (النكاح، الطلاق، النفقات، الحجر، والفرائض)',
        sourceCitationEn: 'Al-Wasit & Al-Wajiz — Imam al-Ghazali (Marriage, Divorce, Guardianship & Inheritance)',
        azharNoteAr: 'متسق مع فقه الأسرة وحماية الأيتام والمواريث بالأزهر الشريف.',
        azharNoteEn: 'Aligned with Al-Azhar family, guardianship, and estate law.',
        keywords: ['النكاح', 'الطلاق', 'التحكيم الأسري', 'المواريث', 'مال اليتيم', 'الوسيط', 'الوجيز', 'الغزالي'],
      },
      {
        id: 'ghazali-fiqh-v7-c3-qada-adl',
        volumeId: 'ghazali-fiqh-v7-muamalat-usrah-qada',
        order: 21,
        readMinutes: 6,
        title: loc8(
          'القضاء والشهادات والعدل الاجتماعي في «البسيط» و«الوسيط» و«الوجيز»',
          'Judiciary, Evidence & Social Justice Across Al-Ghazali’s Trilogy',
          'Justice, preuves et équité sociale dans la Trilogie d’al-Ghazâlî',
          'Rechtspraak, bewijs en sociale rechtvaardigheid in al-Ghazali’s Trilogie',
          'Gerichtswesen, Beweisrecht und soziale Gerechtigkeit in al-Ghazalis Trilogie',
          'Gazzâlî Üçlemesinde Yargı, Şahitlik ve Sosyal Adalet',
          'Peradilan, Kesaksian, dan Keadilan Sosial dalam Trilogi Al-Ghazali',
          'Giustizia, prove ed equità sociale nella Trilogia di al-Ghazali'
        ),
        subtitle: loc8(
          'شروط القاضي العدل، وحماية الحقوق العامة، ورفع الظلم عبر المؤسسات القضائية',
          'Qualifications of upright judges, protecting public rights, and institutional justice',
          'Qualités du juge intègre, droits publics et justice institutionnelle',
          'Kwaliteiten van een integere rechter, publieke rechten en rechtspraak',
          'Anforderungen an integre Richter, Gemeinwohl und Rechtsstaatlichkeit',
          'Âdil hâkimin vasıfları, kamu hakları ve kurumsal yargı adaleti',
          'Syarat hakim adil, perlindungan hak publik, dan keadilan kelembagaan',
          'Requisiti del giudice integro, diritti pubblici e giustizia istituzionale'
        ),
        quranEvidence: [
          {
            surah: 5,
            ayah: 8,
            surahNameAr: 'سورة المائدة',
            surahNameEn: 'Surah Al-Ma’idah',
            textAr: 'وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ',
            translationEn:
              'And do not let the hatred of a people prevent you from being just. Be just; that is nearer to righteousness.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن عمرو رضي الله عنهما أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abdullah ibn ‘Amr (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«إِنَّ الْمُقْسِطِينَ عِنْدَ اللَّهِ عَلَى مَنَابِرَ مِنْ نُورٍ... الَّذِينَ يَعْدِلُونَ فِي حُكْمِهِمْ وَأَهْلِيهِمْ وَمَا وَلُوا.»',
          translationEn:
            '“Indeed, the just will be seated upon pulpits of light beside Allah—those who are fair in their judgments, with their families, and in whatever responsibility they hold.”',
          sourceAr: 'صحيح مسلم (١٨٢٧)',
          sourceEn: 'Sahih Muslim (1827)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: استقلالية القضاء وفرضية الكفاية في إقامة العدل',
            headingEn: 'First: Independent Courts as a Pillar of Civil Peace',
            bodyAr:
              'يُقرّر الغزالي في «الوسيط» و«الوجيز» أن القضاء فرضُ كفايةٍ لا يستقيم عمران المجتمع بدونه، ويشترط في القاضي العلم بالشريعة والعدالة وسلامة الحواس والنزاهة الكاملة، ويُحرّم عليه التحيّز أو قبول الهدايا أو الاحتجاب عن المظلومين، ويجعل التقاضي المنظّم بالبينات السدّ المنيع ضد الفوضى واستيفاء الحقوق باليد.',
            bodyEn:
              'Al-Ghazali affirms that independent adjudication is an indispensable communal pillar requiring deep knowledge, moral integrity, complete impartiality, and open access for the wronged—standing as the civilized barrier against private retaliation.',
          },
          {
            headingAr: 'ثانياً: التكافل العام وحماية الضعفاء',
            headingEn: 'Second: Public Welfare & Protecting the Vulnerable',
            bodyAr:
              'يؤكّد الغزالي في ختام فقه المعاملات والقضاء أن صيانة حقوق الضعفاء والأيتام والمظلومين ليست منّةً بل هي جوهر العدل الشرعي الذي أُرسلت به الرسل وأُنزلت به الكتب ﴿لِيَقُومَ النَّاسُ بِالْقِسْطِ﴾.',
            bodyEn:
              'Closing his legal trilogy, al-Ghazali underscores that protecting the vulnerable, orphans, and the wronged is not optional philanthropy—it is the core justice for which revelation was sent (Surah al-Hadid 57:25).',
          },
        ],
        rulingsAr: [
          'العدل واجبٌ مطلقٌ مع الصديق والخصم، ومع المسلم وغير المسلم.',
          'نزاهة القضاء واستقلاله ووضوح البينات ضمانةٌ أساسيةٌ لحفظ الأرواح والأموال.',
          'لا يجوز افتئات الأفراد على سلطة القضاء في استيفاء العقوبات.',
        ],
        rulingsEn: [
          'Justice is absolute toward friend and adversary, Muslim and non-Muslim alike.',
          'Independent, incorruptible courts and verified evidence safeguard lives and property.',
          'Individuals may never usurp judicial authority.',
        ],
        sourceCitationAr: 'البسيط والوسيط والوجيز — الإمام الغزالي (كتاب القضاء والشهادات والدعاوى)',
        sourceCitationEn: 'Al-Basit, Al-Wasit & Al-Wajiz — Imam al-Ghazali (Judiciary, Testimony & Claims)',
        azharNoteAr: 'يؤصّل دولة القانون والعدالة المؤسسية في الفقه الإسلامي.',
        azharNoteEn: 'Grounds the rule of law and institutional justice in Islamic jurisprudence.',
        keywords: ['القضاء', 'العدل', 'الشهادات', 'الوسيط', 'الوجيز', 'البسيط', 'الغزالي'],
      },
    ],
  },
  {
    id: 'ghazali-fiqh-v8-mustasfa-maqasid',
    number: 8,
    wingId: 'fiqh-trilogy',
    title: loc8(
      'المجلد الثامن (الأصول والمقاصد): «المستصفى» والكليات الخمس',
      'Volume 8 (Usul & Maqasid): Al-Mustasfa & The Five Universal Objectives',
      'Tome 8 (Usûl & Maqâsid) : Al-Mustasfâ et les Cinq Finalités Universelles',
      'Deel 8 (Usul & Maqasid): Al-Mustasfa & De Vijf Universele Doelen',
      'Band 8 (Usul & Maqasid): Al-Mustasfa & Die Fünf Universalziele',
      '8. Cilt (Usul ve Makâsıd): el-Mustasfâ ve Zarûrât-ı Hamse',
      'Jilid 8 (Ushul & Maqashid): Al-Mustashfa dan Lima Maqashid Syariah',
      'Volume 8 (Usul e Maqasid): Al-Mustasfa e i Cinque Obiettivi Universali'
    ),
    subtitle: loc8(
      'أصول الاستنباط الأربعة، والتقعيد التاريخي للكليات الخمس، وميزان المصلحة المرسلة',
      'Four pillars of Usul, the historic codification of the Five Necessities, and Maslahah',
      'Quatre piliers d’Usûl, codification des cinq nécessités et équilibre de la Maslaha',
      'Vier pilaren van usul, de vijf hoofddoelen en het beginsel van maslahah',
      'Vier Säulen der Usul, die fünf Grundgüter und das Prinzip der Maslahah',
      'İstinbatın dört temeli, beş zarurî maksat ve maslahat ölçüsü',
      'Empat pilar istinbath, perumusan lima dharuriyat, dan kaidah mashlahah',
      'Quattro pilastri di Usul, i cinque beni universali e il principio di Maslahah'
    ),
    overviewAr:
      'يختتم المجلد الثامن المشروع الفقهي الكامل للإمام الغزالي بكتابه الأصولي الخالد «المستصفى من علم الأصول»، الذي قعّد فيه لأول مرة في التاريخ «الكليات الخمس الضرورية» لمقاصد الشريعة (حفظ الدين، والنفس، والعقل، والنسل، والمال)، ووضع ميزاناً منضبطاً للمصلحة والاجتهاد المعاصر.',
    overviewEn:
      'Volume 8 crowns Imam al-Ghazali’s juristic legacy with his immortal treatise Al-Mustasfa fi ‘Ilm al-Usul, where he first formulated the classic Five Universal Objectives of Sharia (preserving faith, life, intellect, lineage, and property) and established disciplined criteria for public welfare (Maslahah) and contemporary Ijtihad.',
    chapters: [
      {
        id: 'ghazali-fiqh-v8-c1-mustasfa-pillars',
        volumeId: 'ghazali-fiqh-v8-mustasfa-maqasid',
        order: 22,
        readMinutes: 7,
        title: loc8(
          'أقطاب «المستصفى» الأربعة وضوابط الاجتهاد والفتوى المنضبطة',
          'The Four Poles of Al-Mustasfa & Disciplined Ijtihad',
          'Les quatre pôles d’Al-Mustasfâ et la discipline de l’Ijtihâd',
          'De vier polen van Al-Mustasfa en gedisciplineerde ijtihad',
          'Die vier Pole von Al-Mustasfa und regelgeleiteter Ijtihad',
          'el-Mustasfâ’nın Dört Kutbu ve Disiplinli İçtihat İlkeleri',
          'Empat Kutub Al-Mustashfa serta Disiplin Ijtihad dan Fatwa',
          'I quattro poli di Al-Mustasfa e la disciplina dell’Ijtihad'
        ),
        subtitle: loc8(
          'الثمرة والمثمر وطرق الاستثمار والمستثمر، وشروط المجتهد المفتي',
          'The ruling, the scriptural sources, derivation methods, and qualifications of the jurist',
          'La règle, les sources, les méthodes de déduction et les qualités du juriste',
          'Het oordeel, de bronnen, afleidingsmethoden en vereisten van de geleerde',
          'Das Urteil, die Quellen, Ableitungsmethoden und Qualifikation des Juristen',
          'Hüküm, deliller, istinbat yolları ve müçtehidin şartları',
          'Hukum, dalil, metode istinbath, dan syarat kelayakan mujtahid',
          'La norma, le fonti, i metodi deduttivi e i requisiti del giurista'
        ),
        quranEvidence: [
          {
            surah: 16,
            ayah: 43,
            surahNameAr: 'سورة النحل',
            surahNameEn: 'Surah An-Nahl',
            textAr: 'فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ',
            translationEn: 'So ask the people of knowledge if you do not know.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن عمرو رضي الله عنهما أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abdullah ibn ‘Amr (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«إِنَّ اللَّهَ لَا يَقْبِضُ الْعِلْمَ انْتِزَاعًا يَنْتَزِعُهُ مِنَ الْعِبَادِ، وَلَكِنْ يَقْبِضُ الْعِلْمَ بِقَبْضِ الْعُلَمَاءِ...»',
          translationEn:
            '“Verily Allah does not take away knowledge by snatching it from hearts, but He takes away knowledge by the passing of true scholars…”',
          sourceAr: 'صحيح البخاري (١٠٠) وصحيح مسلم (٢٦٧٣)',
          sourceEn: 'Sahih al-Bukhari (100) & Sahih Muslim (2673)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: الهندسة العلمية لكتاب «المستصفى» في أربعة أقطاب',
            headingEn: 'First: The Four-Pole Architecture of Al-Mustasfa',
            bodyAr:
              'رتّب الإمام الغزالي علم أصول الفقه في «المستصفى» على صورة شجرةٍ مثمرةٍ بأربعة أقطاب: القطب الأول «الثمرة» (الأحكام الشرعية التكليفية والوضعية)، والقطب الثاني «المُثمر» (الأدلة: الكتاب والسنّة والإجماع والاستصحاب)، والقطب الثالث «طرق الاستثمار» (دلالات الألفاظ والقياس)، والقطب الرابع «المستثمر» (المجتهد المفتي وشروطه وآدابه).\n\nوقد أضفى هذا الترتيب المنطقي وضوحاً فائقاً جعل «المستصفى» من أعظم أربعة كتب أصولية في تاريخ الإسلام.',
            bodyEn:
              'Al-Ghazali organized Al-Mustasfa like a fruit-bearing tree in four logical poles: the Fruit (legal rulings), the Tree (primary sources: Quran, Sunnah, Consensus, and presumption of continuity), Methods of Harvesting (linguistic rules and Qiyas), and the Harvester (qualifications and ethics of the Mufti)—making it one of the four supreme classics of Usul al-Fiqh.',
          },
          {
            headingAr: 'ثانياً: حماية المجتمع من الفتوى بغير علم',
            headingEn: 'Second: Protecting Society from Unqualified Fatwas',
            bodyAr:
              'يُشدّد الغزالي في القطب الرابع على أن الفتوى «توقيعٌ عن رب العالمين»، فلا يجوز لغير المؤهّل بالقرآن والسنّة واللغة ومقاصد الشريعة وواقع الناس أن يتجرأ عليها، ويُبيّن جواز «تجزّؤ الاجتهاد» بأن يتخصّص العالم في بابٍ معيّن (كالمعاملات أو الطب) مع التكامل المؤسسي عبر المجامع الفقهية، وهو المنهج الذي يسير عليه الأزهر ودار الإفتاء اليوم.',
            bodyEn:
              'Al-Ghazali stresses that issuing Fatwas requires thorough training in revelation, Arabic, Maqasid, and lived reality, while permitting specialized Ijtihad in fields like medicine or finance through collective scholarly councils—the exact institutional model practiced by Al-Azhar today.',
          },
        ],
        rulingsAr: [
          'أقطاب علم الأصول الأربعة عند الغزالي: الأحكام، الأدلة، طرق الاستنباط، وشروط المجتهد.',
          'الفتوى أمانةٌ علميةٌ كبرى تختص بأهل العلم والمجامع الفقهية المؤهّلة.',
          'تجزّؤ الاجتهاد يسمح بالتخصّص الدقيق في النوازل الطبية والمالية المعاصرة.',
        ],
        rulingsEn: [
          'Al-Mustasfa organizes legal theory into rulings, sources, methods, and juristic qualification.',
          'Issuing Fatwas is a grave trust restricted to qualified scholars and councils.',
          'Specialized Ijtihad supports rigorous collective rulings in modern medicine and finance.',
        ],
        sourceCitationAr: 'المستصفى من علم الأصول — الإمام أبو حامد الغزالي (الأقطاب الأربعة)',
        sourceCitationEn: 'Al-Mustasfa fi ‘Ilm al-Usul — Imam al-Ghazali',
        azharNoteAr: 'من الكتب المرجعية الكبرى في أصول الفقه بجامعة الأزهر.',
        azharNoteEn: 'Flagship Usul al-Fiqh classic at Al-Azhar University.',
        keywords: ['المستصفى', 'أصول الفقه', 'الاجتهاد', 'الفتوى', 'تجزؤ الاجتهاد', 'الغزالي'],
      },
      {
        id: 'ghazali-fiqh-v8-c2-kulliyat-khams',
        volumeId: 'ghazali-fiqh-v8-mustasfa-maqasid',
        order: 23,
        readMinutes: 7,
        title: loc8(
          'الكليات الخمس الضرورية: حفظ الدين والنفس والعقل والنسل والمال',
          'The Five Universal Necessities: Faith, Life, Intellect, Lineage & Wealth',
          'Les Cinq Nécessités Universelles : Foi, Vie, Intellect, Famille et Patrimoine',
          'De Vijf Universele Noodzakelijkheden: Geloof, Leven, Verstand, Gezin & Bezit',
          'Die Fünf Universalziele: Glauben, Leben, Vernunft, Familie & Eigentum',
          'Zarûrât-ı Hamse: Din, Can, Akıl, Nesil ve Malın Korunması',
          'Lima Maqashid Syariah: Menjaga Agama, Jiwa, Akal, Keturunan, dan Harta',
          'Le Cinque Necessità Universali: Fede, Vita, Intelletto, Famiglia e Patrimonio'
        ),
        subtitle: loc8(
          'الصياغة التاريخية الأولى لمقاصد الشريعة ومراتبها الثلاث (الضروريات والحاجيات والتحسينيات)',
          'Historic first formulation of Maqasid across Necessities, Needs, and Enhancements',
          'Première formulation historique des Maqâsid : nécessités, besoins et embellissements',
          'Eerste klassieke formulering van Maqasid: noodzakelijkheden, behoeften en verfijningen',
          'Historische Erstformulierung der Maqasid: Notwendigkeiten, Bedürfnisse und Verfeinerungen',
          'Makâsıdın üç mertebesi: zarûriyyât, hâciyyât ve tahsîniyyât',
          'Perumusan historis Maqashid Syariah: dharuriyat, hajiyat, dan tahsiniyat',
          'Prima formulazione dei Maqasid: necessità, bisogni e perfezionamenti'
        ),
        quranEvidence: [
          {
            surah: 21,
            ayah: 107,
            surahNameAr: 'سورة الأنبياء',
            surahNameEn: 'Surah Al-Anbiya’',
            textAr: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
            translationEn: 'And We have not sent you, [O Muhammad], except as a mercy to the worlds.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن ابن عباس رضي الله عنهما أن رسول الله ﷺ قال في خطبة الوداع:',
          narratorEn: 'Narrated Ibn ‘Abbas (may Allah be pleased with them) from the Farewell Sermon:',
          textAr: '«إِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ وَأَعْرَاضَكُمْ عَلَيْكُمْ حَرَامٌ كَحُرْمَةِ يَوْمِكُمْ هَذَا فِي بَلَدِكُمْ هَذَا فِي شَهْرِكُمْ هَذَا.»',
          translationEn:
            '“Verily your lives, your property, and your honor are sacred and inviolable among you, like the sanctity of this day, in this city, in this month.”',
          sourceAr: 'صحيح البخاري (٦٧) وصحيح مسلم (١٦٧٩)',
          sourceEn: 'Sahih al-Bukhari (67) & Sahih Muslim (1679)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: صياغة الغزالي الخالدة لمقاصد الشريعة الخمسة',
            headingEn: 'First: Al-Ghazali’s Immortal Formulation of the Five Maqasid',
            bodyAr:
              'سطّر الإمام الغزالي في «المستصفى» أعظم جملةٍ تأسيسيةٍ في فلسفة التشريع الإسلامي: «ومقصود الشرع من الخلق خمسة: أن يحفظ عليهم دينهم، ونفسهم، وعقلهم، ونسلهم، ومالهم؛ فكل ما يتضمّن حفظ هذه الأصول الخمسة فهو مصلحة، وكل ما يُفوّت هذه الأصول فهو مفسدة ودفعها مصلحة».\n\nورتّب الغزالي المصالح في ثلاث دوائر متناسقة: «الضروريات» التي لا تقوم الحياة بدونها، ثم «الحاجيات» التي ترفع الحرج والمشقة عن الناس (كرخص السفر والمرض وعقود الإجارة والسلم)، ثم «التحسينيات» التي تُجمّل الحياة بالذوق والأدب ومكارم الأخلاق.',
            bodyEn:
              'In Al-Mustasfa, Imam al-Ghazali penned the single most influential statement in Islamic legal philosophy: “The objective of the Sharia for humanity is fivefold: to preserve their faith, their life, their intellect, their lineage/family, and their wealth. Whatever protects these five foundations is genuine public good (Maslahah), and whatever undermines them is harm (Mafsadah).”\n\nHe structured human welfare into three harmonious tiers: Necessities (Daruriyyat), Needs that remove hardship (Hajiyyat), and Refinements that elevate beauty and noble character (Tahsiniyyat).',
          },
          {
            headingAr: 'ثانياً: كيف تحكم الكليات الخمس نوازل العصر الحديث',
            headingEn: 'Second: Guiding Contemporary Bioethics, Technology & Economics',
            bodyAr:
              'أصبحت هذه الكليات الخمس البوصلة العليا التي تستنير بها المجامع الفقهية والأزهر الشريف في قضايا العصر: فحفظ النفس والعقل يُوجب التداوي والتطعيم وحرمة المخدرات والانتحار، وحفظ النسل والكرامة يصون الأسرة وحقوق المرأة والطفل، وحفظ المال يحمي الملكية الفكرية ويمنع الغش المالي، وحفظ الدين يحمي حرية الإيمان والعبادة والأخلاق.',
            bodyEn:
              'These five objectives guide modern Al-Azhar and international Fiqh councils on bioethics, public health, digital rights, and finance—mandating medical care and forbidding substance abuse (Life & Intellect), safeguarding families (Lineage), protecting intellectual property (Wealth), and honoring freedom of devotion (Faith).',
          },
        ],
        rulingsAr: [
          'الكليات الخمس التي جاءت الشريعة لحفظها: الدين، النفس، العقل، النسل (والعرض)، والمال.',
          'ترتيب الأولويات الشرعية يقدّم الضروريات على الحاجيات، والحاجيات على التحسينيات.',
          'كل تشريعٍ أو اجتهادٍ يهدف إلى جلب المصالح الحقيقية ودرء المفاسد عن الإنسان.',
        ],
        rulingsEn: [
          'The five universal Sharia objectives are Faith, Life, Intellect, Lineage/Dignity, and Wealth.',
          'Priorities proceed systematically from Necessities to Needs to Refinements.',
          'Every authentic ruling aims to realize human welfare and avert real harm.',
        ],
        sourceCitationAr: 'المستصفى من علم الأصول — الإمام الغزالي (باب الاستصلاح والمصالح المرسلة)',
        sourceCitationEn: 'Al-Mustasfa fi ‘Ilm al-Usul — Imam al-Ghazali (Chapter on Maslahah)',
        azharNoteAr: 'الإطار المرجعي المجمع عليه في مقاصد الشريعة لدى الأزهر والمجامع الفقهية.',
        azharNoteEn: 'Consensus Maqasid framework across Al-Azhar and global Fiqh academies.',
        keywords: ['الكليات الخمس', 'مقاصد الشريعة', 'حفظ النفس', 'حفظ العقل', 'الضروريات', 'المستصفى', 'الغزالي'],
      },
      {
        id: 'ghazali-fiqh-v8-c3-maslahah-contemporary',
        volumeId: 'ghazali-fiqh-v8-mustasfa-maqasid',
        order: 24,
        readMinutes: 6,
        title: loc8(
          'ميزان المصلحة المرسلة ورفع الحرج في النوازل المعاصرة',
          'Balancing Public Interest (Maslahah) & Removing Hardship in Modern Issues',
          'Équilibre de l’intérêt général (Maslaha) face aux enjeux contemporains',
          'Balans van algemeen belang (maslahah) bij hedendaagse vraagstukken',
          'Maßstab des Gemeinwohls (Maslahah) bei zeitgenössischen Fragen',
          'Maslahat-ı Mürsele Ölçüsü ve Güncel Meselelerde Kolaylık',
          'Kaidah Mashlahah Mursalah dan Mengangkat Kesulitan di Era Modern',
          'Bilanciamento dell’interesse pubblico (Maslahah) nelle questioni moderne'
        ),
        subtitle: loc8(
          'الفرق بين المصلحة المعتبرة والموهومة، وموازنة المصالح والمفاسد بوعيٍ مقاصديّ',
          'Genuine vs. illusory interest, and weighing competing benefits and harms with wisdom',
          'Intérêt véritable vs illusoire et pondération des bénéfices et préjudices',
          'Echt versus schijnbaar belang en afweging van voor- en nadelen',
          'Echtes vs. vermeintliches Gemeinwohl und Abwägung von Nutzen und Schaden',
          'Muteber ve mevhum maslahat ayrımı ile maslahat-mefsedet dengesi',
          'Membedakan mashlahah mu‘tabarah dan wahmiyyah dalam fatwa kontemporer',
          'Interesse autentico vs illusorio e ponderazione tra benefici e danni'
        ),
        quranEvidence: [
          {
            surah: 22,
            ayah: 78,
            surahNameAr: 'سورة الحج',
            surahNameEn: 'Surah Al-Hajj',
            textAr: 'وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ',
            translationEn: 'And He has not placed upon you in the religion any hardship.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عائشة رضي الله عنها قالت:',
          narratorEn: 'Narrated ‘A’ishah (may Allah be pleased with her):',
          textAr: '«مَا خُيِّرَ رَسُولُ اللَّهِ ﷺ بَيْنَ أَمْرَيْنِ إِلَّا أَخَذَ أَيْسَرَهُمَا مَا لَمْ يَكُنْ إِثْمًا.»',
          translationEn:
            '“Whenever the Messenger of Allah ﷺ was given a choice between two matters, he always chose the easier of the two so long as it was not sinful.”',
          sourceAr: 'صحيح البخاري (٣٥٦٠) وصحيح مسلم (٢٣٢٧)',
          sourceEn: 'Sahih al-Bukhari (3560) & Sahih Muslim (2327)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: ضوابط المصلحة الشرعية في «المستصفى»',
            headingEn: 'First: Rigorous Criteria for Valid Public Interest (Maslahah)',
            bodyAr:
              'يضع الإمام الغزالي ميزاناً علمياً دقيقاً للمصلحة المرسلة حتى لا تُتّخذ ذريعةً لإلغاء النصوص القطعية ولا يُغلق بها باب التيسير: فيشترط ألا تعارض نصاً قرآنياً أو سنّةً قطعية أو إجماعاً، وأن تكون مصلحةً حقيقيةً كليةً تعمّ الناس وتوافق روح الكليات الخمس.\n\nوبذلك جمع الغزالي بين ثبات الوحي ومرونة الاجتهاد عبر العصور.',
            bodyEn:
              'Al-Ghazali protects Maslahah from both abuse and neglect: valid public interest must never contradict explicit definitive scripture or consensus, and must serve genuine, broad human welfare consistent with the Five Universal Objectives—uniting the permanence of revelation with living adaptability.',
          },
          {
            headingAr: 'ثانياً: ختام المسيرة — تكامل الشافعي والغزالي في صرح «الزاهد»',
            headingEn: 'Second: The Grand Synthesis of Al-Shafi‘i & Al-Ghazali',
            bodyAr:
              'باكتمال «كتاب الأم» و«الرسالة» للإمام الشافعي، واكتمال «إحياء علوم الدين» وثلاثية «البسيط والوسيط والوجيز» و«المستصفى» للإمام أبي حامد الغزالي، يجتمع للقارئ المسلم أعظم بناءٍ معرفيٍّ متكامل: أصول الفقه، وفقه الحياة كلها، ومقاصد الشريعة، وحياة القلوب وتزكية النفوس على منهج الأزهر الوسطي المستنير.',
            bodyEn:
              'Bringing together Imam al-Shafi‘i’s Kitab al-Umm and Al-Risalah with Imam al-Ghazali’s Ihya’ Ulum al-Din, Al-Basit, Al-Wasit, Al-Wajiz, and Al-Mustasfa gives readers an extraordinary unified legacy: legal theory, comprehensive Fiqh, universal Maqasid, and spiritual renewal under Al-Azhar’s balanced guidance.',
          },
        ],
        rulingsAr: [
          'المصلحة المعتبرة لا تصادم نصاً قطعياً بل تنبع من مقاصد الشريعة وكلياتها الخمس.',
          'قاعدة «درء المفاسد مقدّم على جلب المصالح» و«المشقة تجلب التيسير» من ركائز الفتوى الحكيمة.',
          'التكامل بين الفقه والأصول والمقاصد والتزكية يبني المسلم المتوازن الواعي.',
        ],
        rulingsEn: [
          'Valid Maslahah harmonizes with definitive revelation and advances the Five Objectives.',
          'Averting harm and removing undue hardship anchor wise contemporary Fatwas.',
          'Integrating Fiqh, Usul, Maqasid, and Tazkiyah cultivates balanced, enlightened faith.',
        ],
        sourceCitationAr: 'المستصفى من علم الأصول — الإمام الغزالي (أبواب الاستصلاح والترجيح ورفع الحرج)',
        sourceCitationEn: 'Al-Mustasfa fi ‘Ilm al-Usul — Imam al-Ghazali (Public Welfare & Removing Hardship)',
        azharNoteAr: 'خلاصة المنهج الأصولي المقاصدي المعتمد في الأزهر الشريف.',
        azharNoteEn: 'Essence of Al-Azhar’s Maqasid-oriented juristic methodology.',
        keywords: ['المصلحة المرسلة', 'رفع الحرج', 'النوازل المعاصرة', 'المستصفى', 'مقاصد الشريعة', 'الغزالي'],
      },
    ],
  },
];
