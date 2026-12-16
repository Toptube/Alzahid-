import type { ScholarEncyclopedia } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

export const SCHOLARS_11_12: ScholarEncyclopedia[] = [
  // 11. HUJJAT AL-ISLAM ABU HAMID AL-GHAZALI
  {
    id: 'abu-hamid-ghazali',
    order: 11,
    monogramAr: 'ح',
    monogramLatin: 'AG',
    name: loc8(
      'حجة الإسلام أبو حامد الغزالي',
      'Hujjat al-Islam Abu Hamid al-Ghazali',
      'Hujjat al-Islâm Abû Hâmid al-Ghazâlî',
      'Hujjat al-Islam Abu Hamid al-Ghazali',
      'Huddschat al-Islam Abu Hamid al-Ghazali',
      'Hüccetü’l-İslâm Ebû Hâmid el-Gazzâlî',
      'Hujjatul Islam Imam Abu Hamid Al-Ghazali',
      'Hujjat al-Islam Abu Hamid al-Ghazali'
    ),
    shortName: loc8(
      'أبو حامد الغزالي',
      'Imam al-Ghazali',
      'Imam al-Ghazâlî',
      'Imam al-Ghazali',
      'Imam al-Ghazali',
      'İmam Gazzâlî',
      'Imam Al-Ghazali',
      'Imam al-Ghazali'
    ),
    epithet: loc8(
      'مجدّد القرن الخامس الهجري · صاحب «إحياء علوم الدين» و«المستصفى في أصول الفقه»',
      'Reviver of the 5th Century AH · Author of “Ihya’ Ulum al-Din” & “Al-Mustasfa”',
      'Rénovateur du Ve siècle H. · Auteur de « Revivification des sciences religieuses »',
      'Vernieuwer van de 5e eeuw H. · Auteur van “Ihya’ Ulum al-Din” & “Al-Mustasfa”',
      'Erneuerer des 5. Jh. n. H. · Autor von „Ihya’ Ulum al-Din“ & „Al-Mustasfa“',
      'Hicrî 5. Asrın Müceddidi · İhyâü Ulûmi’d-Dîn ve el-Mustasfâ Müellifi',
      'Mujaddid Abad ke-5 H · Penulis Ihya’ Ulumuddin & Al-Mustashfa',
      'Rinnovatore del V secolo E. · Autore di “Ihya’ Ulum al-Din” e “Al-Mustasfa”'
    ),
    eraAr: '٤٥٠ – ٥٠٥ هـ · ١٠٥٨ – ١١١١ م',
    eraEn: '1058 – 1111 CE · 450 – 505 AH',
    primaryCategory: 'tazkiyah',
    categories: ['tazkiyah', 'fiqh', 'aqidah'],
    azharAccreditation: loc8(
      'أحد أبرز أركان المدرسة السنية الأشعرية والشافعية التي يقوم عليها المنهج الأزهري عبر التاريخ؛ يُدرّس كتابه «المستصفى» في أصول الفقه ومقاصد الشريعة، ويُنتفع بـ«إحياء علوم الدين» مع تخريج الحافظ العراقي لأحاديثه.',
      'A foundational pillar of the Sunni Ash‘ari and Shafi‘i tradition taught at Al-Azhar for centuries; his “Al-Mustasfa” anchors Usul al-Fiqh & Maqasid al-Shariah, while “Ihya’ Ulum al-Din” is studied alongside al-Hafiz al-Iraqi’s Hadith verification.',
      'Pilier de la tradition sunnite enseignée à Al-Azhar ; son « Mustasfâ » fonde les finalités de la Charia et son « Ihyâ’ » est étudié avec les vérifications d’al-Irâqî.',
      'Hoeksteen van de soennitische traditie aan Al-Azhar voor Usul al-Fiqh, Maqasid en hartenzuivering.',
      'Grundpfeiler der an Al-Azhar gelehrten Tradition in Usul al-Fiqh, Maqasid und Herzensethik.',
      'El-Ezher müfredatının asırlık temellerinden; el-Mustasfâ usul ve makasıd alanında, İhyâ ise hadis tahriçli ilmî şerhleriyle okutulur.',
      'Pilar utama tradisi Ahlussunnah di Al-Azhar; Al-Mustashfa menjadi rujukan Ushul Fikih & Maqashid, dan Ihya’ dikaji dengan takhrij hadis Al-Iraqi.',
      'Pilastro della tradizione sunnita ad Al-Azhar per Usul al-Fiqh, Maqasid ed etica del cuore.'
    ),
    fatwaAlignmentNote: loc8(
      'تُعتمد أصوله الفقهية ومقاصد الشريعة الخمسة بإجماع علماء الأزهر، وتُعرض فوائد «إحياء علوم الدين» مقرونةً بالأحاديث الصحيحة المعتمدة فحسب.',
      'His five universal objectives of Sharia (Maqasid) enjoy consensus across Al-Azhar, and all spiritual selections here cite strictly authenticated Quran and Sahih Hadith proofs.',
      'Ses cinq finalités de la Charia font consensus à Al-Azhar ; toutes les preuves citées ici sont strictement authentifiées.',
      'Zijn vijf hoofddoelen van de Sharia genieten consensus binnen Al-Azhar; alle aangehaalde bewijzen zijn streng geverifieerd.',
      'Seine fünf Ziele der Scharia genießen Konsens an Al-Azhar; alle angeführten Belege sind streng authentifiziert.',
      'Şeriatın beş temel maksadı (Zarûrât-ı Hamse) icma ile kabul edilir; buradaki tüm deliller sahih kaynaklarla sınırlıdır.',
      'Lima maqashid syariahnya disepakati ulama Al-Azhar; seluruh dalil di sini dipilih khusus dari Al-Qur’an dan Hadis Sahih.',
      'I suoi cinque obiettivi della Sharia sono condivisi ad Al-Azhar; tutte le prove qui citate sono strettamente autenticate.'
    ),
    biography: loc8(
      'الإمام حجة الإسلام أبو حامد محمد بن محمد الغزالي، فقيهٌ أصوليٌّ ومتكلمٌ ومربٍّ للقلوب، درّس بالنظامية ببغداد، وأرسى علم مقاصد الشريعة والكليات الخمس في «المستصفى»، وأحيا الروح الإيمانية في العبادات والمعاملات في «إحياء علوم الدين» و«بداية الهداية» و«المنقذ من الضلال».',
      'Hujjat al-Islam Abu Hamid Muhammad al-Ghazali—master jurist, legal theorist, theologian, and physician of the heart—taught at the Nizamiyyah of Baghdad, systematized the five universal Maqasid al-Shariah in “Al-Mustasfa,” and rekindled spiritual vitality in worship and ethics through “Ihya’ Ulum al-Din,” “Bidayat al-Hidayah,” and “Al-Munqidh min al-Dalal.”',
      'Juriste, théologien et éducateur spirituel de génie, systématisateur des finalités de la Charia et auteur de l’Ihyâ’.',
      'Meesterjurist, rechtstheoreticus en spiritueel leraar, grondlegger van de vijf Maqasid al-Shariah.',
      'Großer Jurist, Rechtstheoretiker und geistlicher Lehrer, Systematiker der fünf Maqasid al-Scharia.',
      'Bağdat Nizamiye müderrisi, Makasıd ilminin kurucularından ve kalp ilimlerinin büyük imamı.',
      'Ulama besar fikih, ushul, teologi, dan tasawuf suni yang merumuskan lima Maqashid Syariah dan menghidupkan ruh ibadah.',
      'Sommo giurista, teologo ed educatore spirituale che sistematizzò i cinque Maqasid della Sharia.'
    ),
    signatureQuoteAr: '«العلمُ بلا عملٍ جنون، والعملُ بغير علمٍ لا يكون، وحياةُ العبادة حضورُ القلب مع الله.»',
    signatureQuoteEn: '“Knowledge without action is folly, action without knowledge cannot stand, and the life of worship is presence of the heart before Allah.”',
    landmarkWorksAr: [
      'إحياء علوم الدين (مع تخريج الحافظ العراقي)',
      'المستصفى من علم الأصول',
      'المنقذ من الضلال',
      'بداية الهداية وأيها الولد',
    ],
    landmarkWorksEn: [
      'Revival of the Religious Sciences (Ihya’ Ulum al-Din)',
      'Al-Mustasfa fi ‘Ilm al-Usul (Legal Theory & Maqasid)',
      'Deliverance from Error (Al-Munqidh min al-Dalal)',
      'The Beginning of Guidance (Bidayat al-Hidayah)',
    ],
    volumes: [
      {
        id: 'ghazali-hujjat-v1',
        number: 1,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الأول: أسرار العبادات وإحياء حضور القلب',
          'Volume 1: Inner Dimensions of Worship & Presence of Heart',
          'Volume 1 : Les secrets du culte et la présence du cœur',
          'Deel 1: Innerlijke dimensies van aanbidding en tegenwoordigheid van het hart',
          'Band 1: Innere Dimensionen des Gottesdienstes und Herzensgegenwart',
          '1. Cilt: İbadetlerin Esrarı ve Kalp Huzuru',
          'Jilid 1: Rahasia Ibadah & Menghidupkan Kehadiran Hati',
          'Volume 1: Dimensioni interiori del culto e presenza del cuore'
        ),
        subtitle: loc8(
          'الخشوع في الصلاة، وحقيقة الصيام، وآداب الكسب الحلال',
          'Khushu‘ in prayer, spirit of fasting, and ethical livelihood',
          'Recueillement dans la prière, esprit du jeûne et gain licite',
          'Khushu‘ in het gebed, geest van het vasten en eerlijk levensonderhoud',
          'Andacht im Gebet, Geist des Fastens und rechtmäßiger Erwerb',
          'Namazda huşu, orucun hakikati ve helal kazanç adabı',
          'Khusyuk dalam salat, hakikat puasa, dan adab rezeki halal',
          'Devozione nella preghiera, spirito del digiuno e guadagno lecito'
        ),
        chapters: [
          {
            id: 'ghazali-hujjat-v1-c1',
            category: 'tazkiyah',
            title: loc8(
              'أسرار الصلاة ومفاتيح الخشوع الستة عند الإمام الغزالي',
              'Inner Secrets of Prayer: Al-Ghazali’s Six Keys to Khushu‘',
              'Les secrets de la prière : les six clés du recueillement (Khushû‘)',
              'De innerlijke geheimen van het gebed: zes sleutels tot Khushu‘',
              'Die inneren Geheimnisse des Gebets: sechs Schlüssel zur Andacht',
              'Namazın Esrarı ve Huşu İçin Altı Temel Anahtar',
              'Rahasia Salat dan Enam Kunci Khusyuk menurut Imam Al-Ghazali',
              'I segreti della preghiera: le sei chiavi del Khushu‘'
            ),
            summary: loc8(
              'خريطة قلبية عملية للخروج من الصلاة الآلية إلى الصلاة الحية عبر حضور القلب والتفهّم والتعظيم والهيبة والرجاء والحياء.',
              'A practical spiritual map transforming routine prayer into living communion through presence of heart, comprehension, reverence, awe, hope, and modesty.',
              'Une feuille de route pratique pour passer d’une prière machinale à une prière vivante par six états du cœur.',
              'Een praktische gids om routinematig gebed te verdiepen tot levende devotie via zes staten van het hart.',
              'Ein praktischer Wegweiser vom mechanischen zum lebendigen Gebet durch sechs Herzenszustände.',
              'Kalp huzuru, tefehhüm, tazim, heybet, reca ve haya ile namazı canlandırmanın altı anahtarı.',
              'Peta ruhani praktis mengubah salat rutinitas menjadi salat hidup melalui enam sikap batin.',
              'Una guida pratica per trasformare la preghiera abituale in preghiera viva attraverso sei stati del cuore.'
            ),
            bodyAr:
              'يُحلّل حجة الإسلام أبو حامد الغزالي في ربع العبادات من «إحياء علوم الدين» الأسباب التي تجعل الصلاة روحاً وحياةً لا مجرّد حركاتٍ ظاهرية؛ فيُلخّصها في ستة معانٍ قلبية: حضور القلب بجمع الهمّة على الله، والتفهّم لمعاني الآيات والأذكار، والتعظيم لجلال الله، والهيبة والخشية، والرجاء في رحمته وفضله، والحياء من التقصير في حقه.\n\nويُنبّه إلى أن علاج شرود الذهن يبدأ قبل تكبيرة الإحرام عبر إسباغ الوضوء، وتفريغ النفس من الشواغل ما أمكن، وتذكّر أن العبد يناجي ملك الملوك سبحانه وتعالى.',
            bodyEn:
              'In the Worship quarter of “Ihya’ Ulum al-Din,” Imam al-Ghazali reveals what breathes life into Salah beyond outward motions, distilling six inward states: presence of heart, understanding the recited words, veneration of Allah’s majesty, reverent awe, hopeful trust in His mercy, and humble modesty over one’s shortcomings.\n\nHe notes that curing distraction begins even before the opening Takbir—by perfecting ablution, setting aside avoidable distractions, and remembering that one is entering intimate converse with the Lord of all worlds.',
            keyRulingsAr: [
              'الصلاة صحيحة فقهياً باستيفاء شروطها وأركانها، وكمال ثوابها وقبولها بحسب حضور القلب والخشوع فيها.',
              'التأنّي والطمأنينة في الركوع والسجود من أركان الصلاة ومن أعظم معينات الخشوع.',
              'تدبّر معاني الفاتحة والتسبيح يقطع أسباب الوسوسة وشرود الذهن.',
            ],
            keyRulingsEn: [
              'Salah is legally valid when its conditions and pillars are fulfilled, while its spiritual fullness scales with presence of heart.',
              'Calmness and composure (Tuma’ninah) in bowing and prostration are both legal pillars and gateways to Khushu‘.',
              'Reflecting on the words of Al-Fatihah and Tasbih directly counters mental distraction.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ﴾',
              translationEn: '“Certainly the believers have succeeded: those who are humbly attentive in their prayers.”',
              sourceAr: 'سورة المؤمنون — الآيتان ١–٢',
              sourceEn: 'Surah Al-Mu’minun (23:1–2)',
            },
            sourceCitationAr: 'إحياء علوم الدين (كتاب أسرار الصلاة) — حجة الإسلام أبو حامد الغزالي',
            sourceCitationEn: 'Ihya’ Ulum al-Din (Book of Secrets of Prayer) — Imam al-Ghazali',
            azharVerificationNoteAr: 'متوافق مع فقه الصلاة المعتمد في الأزهر، ومقترن بالآيات القرآنية والأحاديث الصحيحة.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar Fiqh of prayer and strictly verified Quran/Hadith evidence.',
            keywords: ['الخشوع', 'أسرار الصلاة', 'إحياء علوم الدين', 'حضور القلب', 'العبادة'],
          },
          {
            id: 'ghazali-hujjat-v1-c2',
            category: 'tazkiyah',
            title: loc8(
              'المهلكات والمنجيات: تزكية القلب من الكِبر والرياء والحسد',
              'Vices & Virtues of the Heart: Overcoming Pride, Ostentation & Envy',
              'Vices et vertus du cœur : guérir l’orgueil, l’ostentation et l’envie',
              'Hartziekten en deugden: hoogmoed, uiterlijk vertoon en afgunst genezen',
              'Herzenskrankheiten und Tugenden: Hochmut, Augendienerei und Neid heilen',
              'Mühlikât ve Müncîyât: Kibir, Riya ve Hasetten Kalbi Arındırma',
              'Penyakit Hati dan Penyelamatnya: Mengobati Sombong, Riya, dan Hasad',
              'Vizi e virtù del cuore: curare orgoglio, ostentazione e invidia'
            ),
            summary: loc8(
              'تشخيص علمي وروحي لأخطر أمراض القلوب (الكبر والرياء والحسد والغضب) وطرق علاجها العملية بالعلم والعمل.',
              'A clinical spiritual diagnosis of major heart ailments—pride, ostentation, envy, and unchecked anger—paired with practical cognitive and behavioral remedies.',
              'Diagnostic spirituel des maladies du cœur (orgueil, ostentation, envie) et leurs remèdes pratiques.',
              'Geestelijke diagnose van hartziekten (hoogmoed, riya, afgunst) en hun praktische geneeswijzen.',
              'Geistliche Diagnose der Herzenskrankheiten (Hochmut, Riya, Neid) und praktische Heilmittel.',
              'Kibir, riya, haset ve öfke gibi kalp hastalıklarının ilmî ve amelî tedavi yöntemleri.',
              'Diagnosis ilmiah penyakit hati (sombong, riya, hasad, marah) beserta terapi ilmu dan amalnya.',
              'Diagnosi spirituale delle malattie del cuore (orgoglio, ostentazione, invidia) e relativi rimedi.'
            ),
            bodyAr:
              'يبرع الإمام الغزالي كطبيبٍ للقلوب في تشريح علل النفس الخفية؛ فيُعرّف الكِبر بأنه بطر الحق وغمط الناس، والرياء بأنه طلب المنزلة في قلوب الخلق بالعبادة، والحسد بأنه تمنّي زوال النعمة عن الغير. ويبني علاجه على ثنائية «العلم والعمل» معاً.\n\nفعلاج الحسد أن يعلم الحاسد أنه يعترض على قسمة الله الحكيم ثم يُجاهد نفسه بالدعاء لأخيه بالبركة وإظهار الإحسان له، وعلاج الكِبر تذكّر ضعف الإنسان وافتقاره إلى ربه وممارسة التواضع في الخدمة والخلق، وعلاج الرياء إخفاء النوافل والصدقات ما أمكن واستحضار نظر الله وحده.',
            bodyEn:
              'Acting as a master physician of the heart, Imam al-Ghazali dissects hidden inner ailments: pride (rejecting truth and belittling people), ostentation (seeking human praise through worship), and envy (wishing blessings removed from others). Every cure combines clear insight with deliberate practice.\n\nEnvy is healed by recognizing Allah’s wise distribution and praying for the other person’s blessing; pride is healed by remembering human frailty and practicing humble service; and ostentation is cured by keeping voluntary good deeds private and remembering that only Allah’s acceptance endures.',
            keyRulingsAr: [
              'الرياء يُحبط ثواب العمل الذي خالطه، وإخلاص السريرة أصل النجاة.',
              'مجاهدة أمراض القلوب فرضُ عينٍ على كل مسلم بحسب ما يجد في نفسه.',
              'الغبطة المشروعة (تمنّي مثل ما عند غيرك من الخير دون زواله عنه) محمودة ومختلفة عن الحسد المحرّم.',
            ],
            keyRulingsEn: [
              'Showing off (Riya’) invalidates the spiritual reward of the act tainted by it.',
              'Striving to purify the heart from envy, pride, and malice is an individual obligation.',
              'Healthy emulation (Ghibtah)—wishing for similar good without wanting others deprived—is praiseworthy.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«لَا يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ... الْكِبْرُ بَطَرُ الْحَقِّ وَغَمْطُ النَّاسِ.»',
              translationEn: '“No one who has an atom’s weight of arrogance in their heart shall enter Paradise… Arrogance is rejecting the truth and looking down upon people.”',
              sourceAr: 'صحيح مسلم (٩١)',
              sourceEn: 'Sahih Muslim (91)',
            },
            sourceCitationAr: 'إحياء علوم الدين (ربع المهلكات وربع المنجيات) — الإمام أبو حامد الغزالي',
            sourceCitationEn: 'Ihya’ Ulum al-Din (Quarters of Destructive Vices & Saving Virtues) — Imam al-Ghazali',
            azharVerificationNoteAr: 'مبنيّ على الأحاديث الصحيحة وأصول التزكية السنية المعتبرة في الأزهر الشريف.',
            azharVerificationNoteEn: 'Grounded in Sahih Hadith and mainstream Sunni ethics taught at Al-Azhar.',
            keywords: ['الكبر', 'الرياء', 'الحسد', 'أمراض القلوب', 'التزكية'],
          },
        ],
      },
      {
        id: 'ghazali-hujjat-v2',
        number: 2,
        classification: 'fiqh',
        title: loc8(
          'المجلد الثاني: المستصفى ومقاصد الشريعة والكليات الخمس',
          'Volume 2: Al-Mustasfa & The Five Universal Objectives of Sharia',
          'Volume 2 : Al-Mustasfâ et les cinq finalités de la Charia',
          'Deel 2: Al-Mustasfa en de vijf universele doelen van de Sharia',
          'Band 2: Al-Mustasfa und die fünf Universalziele der Scharia',
          '2. Cilt: el-Mustasfâ ve Şeriatın Beş Temel Maksadı (Makasıd)',
          'Jilid 2: Al-Mustashfa & Lima Maqashid Syariah',
          'Volume 2: Al-Mustasfa e i cinque obiettivi universali della Sharia'
        ),
        subtitle: loc8(
          'حفظ الدين والنفس والعقل والنسل والمال وضوابط المصلحة',
          'Preserving faith, life, intellect, lineage, and property',
          'Préservation de la foi, de la vie, de la raison, de la famille et des biens',
          'Bescherming van geloof, leven, verstand, gezin en bezit',
          'Schutz von Glauben, Leben, Vernunft, Familie und Eigentum',
          'Din, can, akıl, nesil ve malın korunması ile maslahat ölçüsü',
          'Penjagaan agama, jiwa, akal, keturunan, dan harta',
          'Tutela della fede, vita, intelletto, famiglia e patrimonio'
        ),
        chapters: [
          {
            id: 'ghazali-hujjat-v2-c1',
            category: 'fiqh',
            title: loc8(
              'الكليات الخمس (الضروريات) بوصفها ميزان المصالح الشرعية',
              'The Five Universal Necessities: Pillar of Maqasid al-Shariah',
              'Les cinq nécessités universelles : socle des Maqâsid al-Charî‘a',
              'De vijf universele noodzakelijkheden: fundament van Maqasid al-Shariah',
              'Die fünf universellen Grundgüter: Fundament der Maqasid al-Scharia',
              'Zarûrât-ı Hamse: Şer’î Maslahatların Temel Ölçüsü',
              'Lima Kebutuhan Primer (Dharuriyat Khams) sebagai Poros Maqashid',
              'Le cinque necessità universali: pilastro dei Maqasid al-Sharia'
            ),
            summary: loc8(
              'التقعيد التاريخي الأول للإمام الغزالي للكليات الخمس التي جاءت الشريعة لحفظها، وكيف تُوجّه الاجتهاد المعاصر.',
              'Imam al-Ghazali’s historic formulation of the five universal Sharia objectives guiding juristic reasoning and public policy across centuries.',
              'La formulation historique par al-Ghazâlî des cinq objectifs universels guidant l’ijtihâd.',
              'Al-Ghazali’s historische formulering van de vijf doelen die de islamitische rechtsvinding sturen.',
              'Al-Ghazalis klassische Formulierung der fünf Universalziele islamischer Rechtsfindung.',
              'İmam Gazzâlî’nin Şeriatın beş temel gayesini sistemleştirmesi ve çağdaş içtihada rehberliği.',
              'Perumusan historis Imam Al-Ghazali atas lima maqashid utama yang membimbing ijtihad kontemporer.',
              'La formulazione classica di al-Ghazali dei cinque obiettivi universali che guidano il diritto islamico.'
            ),
            bodyAr:
              'وضع الإمام أبو حامد الغزالي في كتابه الأصولي العظيم «المستصفى من علم الأصول» الصياغة المحكمة التي سار عليها فقهاء الإسلام إلى اليوم، حين بيّن أن مقصود الشرع من الخلق خمسة أصول ضرورية: حفظ الدين، وحفظ النفس، وحفظ العقل، وحفظ النسل (والعرض)، وحفظ المال؛ فكل ما يتضمّن حفظ هذه الأصول الخمسة فهو مصلحة، وكل ما يفوّتها فهو مفسدة ودفعه مصلحة.\n\nكما قسّم المصالح إلى ثلاث مراتب متدرجة: الضروريات، ثم الحاجيات، ثم التحسينيات، ووضع ضوابط دقيقة للمصلحة المرسلة حتى لا تُصادم نصاً شرعياً ولا تتحوّل إلى هوىً بشري متقلّب.',
            bodyEn:
              'In his masterwork of legal theory “Al-Mustasfa,” Imam al-Ghazali articulated the landmark framework adopted by Sunni jurists ever since: the core objective of Sharia is safeguarding five universal necessities—Faith (Din), Life (Nafs), Intellect (‘Aql), Family/Lineage (Nasl), and Property (Mal). Whatever protects these five is genuine public benefit (Maslahah), and whatever harms them is corruption to be prevented.\n\nHe further ranked human needs into three tiers—necessities (Daruriyyat), needs (Hajiyyat), and refinements (Tahsiniyyat)—establishing disciplined safeguards so public-interest reasoning never contradicts definitive revealed texts.',
            keyRulingsAr: [
              'حفظ الدين والنفس والعقل والنسل والمال هي الكليات الخمس التي تتفرّع عنها أحكام الشريعة.',
              'تُقدّم الضروريات على الحاجيات، والحاجيات على التحسينيات عند التزاحم.',
              'المصلحة المعتبرة في الفقه الإسلامي هي ما توافق مقاصد الشرع ولا تصادم نصاً قطعياً.',
            ],
            keyRulingsEn: [
              'Protecting faith, life, intellect, family, and property forms the core framework of Sharia law.',
              'When priorities compete, essential necessities take precedence over secondary conveniences.',
              'Valid public interest (Maslahah) harmonizes with Sharia objectives and never overrides clear texts.',
            ],
            proof: {
              type: 'scholarly',
              textAr: '«مقصودُ الشرع من الخلق خمسة: أن يحفظ عليهم دينهم، ونفسهم، وعقلهم، ونسلهم، ومالهم؛ فكل ما يتضمّن حفظ هذه الأصول الخمسة فهو مصلحة.»',
              translationEn: '“The objective of the Sacred Law for humanity is fivefold: to preserve their faith, their life, their intellect, their lineage, and their property; everything ensuring the preservation of these five foundations is a valid benefit.”',
              sourceAr: 'الإمام أبو حامد الغزالي — المستصفى من علم الأصول (١/١٧٤)',
              sourceEn: 'Imam al-Ghazali — Al-Mustasfa fi ‘Ilm al-Usul (1/174)',
            },
            sourceCitationAr: 'المستصفى من علم الأصول — حجة الإسلام أبو حامد الغزالي',
            sourceCitationEn: 'Al-Mustasfa fi ‘Ilm al-Usul — Imam al-Ghazali',
            azharVerificationNoteAr: 'أحد الأصول الأربعة الكبرى المعتمدة في علم أصول الفقه ومقاصد الشريعة بجامعة الأزهر.',
            azharVerificationNoteEn: 'One of the four classical pillars of Usul al-Fiqh taught at Al-Azhar University.',
            keywords: ['مقاصد الشريعة', 'الكليات الخمس', 'المستصفى', 'أصول الفقه', 'المصلحة'],
          },
          {
            id: 'ghazali-hujjat-v2-c2',
            category: 'fiqh',
            title: loc8(
              'آداب الكسب والبيع والشراء وحرمة الغش والاستغلال',
              'Ethics of Earning, Trade & Fairness in the Marketplace',
              'Éthique du gain, du commerce et équité sur les marchés',
              'Ethiek van levensonderhoud, handel en eerlijkheid op de markt',
              'Ethik des Erwerbs, Handels und Fairness auf dem Markt',
              'Helal Kazanç, Ticaret Ahlakı ve Aldatma Yasağı',
              'Adab Mencari Nafkah, Jual Beli, dan Larangan Kecurangan',
              'Etica del lavoro, del commercio e correttezza nei mercati'
            ),
            summary: loc8(
              'ضوابط الغزالي في العدل والإحسان في التجارة: ترك الاحتكار والغش، وبيان العيب، والرحمة بالمحتاجين.',
              'Al-Ghazali’s ethical code for merchants and professionals: justice, full disclosure of defects, rejecting hoarding, and showing compassion in dealings.',
              'Le code commercial d’al-Ghazâlî : transparence sur les défauts, refus de l’accaparement et bienveillance.',
              'Al-Ghazali’s handelsethiek: eerlijkheid over gebreken, verbod op hamsteren en mededogen.',
              'Al-Ghazalis Wirtschaftsethik: Offenlegung von Mängeln, Verbot von Wucher und Großzügigkeit.',
              'Ticarette adalet ve ihsan ilkeleri: ayıbı bildirmek, karaborsadan kaçınmak ve kolaylık göstermek.',
              'Kaidah keadilan dan ihsan dalam niaga: jujur atas cacat barang, jauhi penimbunan, dan bermurah hati.',
              'Il codice etico commerciale di al-Ghazali: trasparenza, rifiuto dell’accaparramento e generosità.'
            ),
            bodyAr:
              'وضع الإمام الغزالي في «كتاب آداب الكسب والمعاش» مستوى رفيعاً للمعاملات الاقتصادية يتجاوز مجرد صحة العقود الظاهرة إلى «الإحسان في المعاملة»؛ فأوجب على التاجر والعامل تعلّم أحكام البيع والشراء الحلال قبل دخول السوق، وحرّم إخفاء العيوب والغش والاحتكار والتطفيف في الكيل والميزان.\n\nثم ارتقى إلى درجة الإحسان: بالسموحة في البيع والشراء والاقتضاء، وإمهال المعسر، والتخفيف عن الفقير، والصدق في المدح والوصف، حتى يصبح السوق المسلم ميداناً للعبادة والأمانة والبركة.',
            bodyEn:
              'In his “Book of Ethics of Earning and Livelihood,” Imam al-Ghazali lifts economic life above mere technical legality into moral excellence (Ihsan). Every merchant and professional must learn the rulings of lawful trade before entering the market, strictly avoiding concealed defects, hoarding, deceit, or false weights.\n\nBeyond justice, he invites believers to generous benevolence: easygoing grace in buying and selling, granting respite to debtors in hardship, and utter honesty in describing goods—turning everyday commerce into a realm of trust and blessing.',
            keyRulingsAr: [
              'يجب بيان أي عيب مؤثر في السلعة للمشتري، وكتمانه غشٌّ محرّم يثبت به حق الرد.',
              'الاحتكار في أقوات الناس وحاجاتهم الأساسية محرّم لما فيه من إضرار بالمجتمع.',
              'السماحة والصدق في البيع والشراء والوفاء بالديون سببٌ لحلول البركة والرحمة.',
            ],
            keyRulingsEn: [
              'Sellers must disclose material defects; concealing them is forbidden deceit entitling the buyer to rescind.',
              'Hoarding essential goods to manipulate prices is prohibited due to public harm.',
              'Honesty, generosity, and honoring debts bring divine mercy and blessing to one’s livelihood.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى.»',
              translationEn: '“May Allah have mercy on a person who is gracious when selling, gracious when buying, and gracious when requesting repayment.”',
              sourceAr: 'صحيح البخاري (٢٠٧٦)',
              sourceEn: 'Sahih al-Bukhari (2076)',
            },
            sourceCitationAr: 'إحياء علوم الدين (كتاب آداب الكسب والمعاش) — الإمام أبو حامد الغزالي',
            sourceCitationEn: 'Ihya’ Ulum al-Din (Ethics of Earning & Trade) — Imam al-Ghazali',
            azharVerificationNoteAr: 'متسق مع فقه المعاملات والعدل الاقتصادي المعتمد في الأزهر الشريف.',
            azharVerificationNoteEn: 'Fully consistent with Al-Azhar commercial jurisprudence and ethical trade principles.',
            keywords: ['الكسب الحلال', 'آداب البيع', 'الغش', 'السماحة', 'المعاملات'],
          },
        ],
      },
      {
        id: 'ghazali-hujjat-v3',
        number: 3,
        classification: 'aqidah',
        title: loc8(
          'المجلد الثالث: المنقذ من الضلال ومنهج اليقين والعلم',
          'Volume 3: Deliverance from Error & The Path to Certainty',
          'Volume 3 : Erreur et délivrance et la voie vers la certitude',
          'Deel 3: Verlossing van dwaling en de weg naar zekerheid',
          'Band 3: Errettung aus dem Irrtum und der Weg zur Gewissheit',
          '3. Cilt: el-Münkız mine’d-Dalâl ve İlim-Yakîn Metodu',
          'Jilid 3: Al-Munqidz min Adh-Dhalal & Jalan Menuju Keyakinan',
          'Volume 3: La liberazione dall’errore e la via della certezza'
        ),
        subtitle: loc8(
          'تجاوز الشك إلى اليقين، وآداب طلب العلم والتعليم',
          'Overcoming skepticism toward certainty and ethics of learning',
          'Dépasser le doute vers la certitude et l’éthique du savoir',
          'Twijfel overwinnen naar zekerheid en ethiek van kennis',
          'Zweifel überwinden zur Gewissheit und Ethik des Lernens',
          'Şüpheden yakîne yolculuk ve ilim öğrenme adabı',
          'Melampaui keraguan menuju yakin serta adab menuntut ilmu',
          'Superare il dubbio verso la certezza ed etica dello studio'
        ),
        chapters: [
          {
            id: 'ghazali-hujjat-v3-c1',
            category: 'aqidah',
            title: loc8(
              'رحلة اليقين في «المنقذ من الضلال» ونقد الشك والغلو',
              'The Journey to Certainty in Al-Munqidh min al-Dalal',
              'Le voyage vers la certitude dans « Erreur et délivrance »',
              'De reis naar zekerheid in “Al-Munqidh min al-Dalal”',
              'Die Reise zur Gewissheit in „Errettung aus dem Irrtum“',
              'el-Münkız mine’d-Dalâl’da Hakikat ve Yakîn Yolculuğu',
              'Perjalanan Menuju Keyakinan dalam Al-Munqidz min Adh-Dhalal',
              'Il viaggio verso la certezza in “Al-Munqidh min al-Dalal”'
            ),
            summary: loc8(
              'كيف واجه الغزالي أزمة الشك الفكري بمنهج نقدي أمين، ووضع معياراً متوازناً بين العقل والتجربة ونور الوحي.',
              'Explores how al-Ghazali overcame intellectual skepticism with honest rigor, harmonizing reason, empirical science, and revealed light.',
              'Montre comment al-Ghazâlî a surmonté la crise du doute en harmonisant raison, science et révélation.',
              'Toont hoe al-Ghazali intellectuele twijfel overwon door rede, wetenschap en openbaring te harmoniseren.',
              'Zeigt, wie al-Ghazali Zweifel überwand und Vernunft, Wissenschaft und Offenbarung harmonisierte.',
              'Gazzâlî’nin fikrî şüphe krizini akıl, ilim ve vahiy nuruyla nasıl aştığını inceler.',
              'Mengulas bagaimana Al-Ghazali melampaui krisis keraguan dengan memadukan akal, ilmu, dan cahaya wahyu.',
              'Mostra come al-Ghazali superò la crisi dello scetticismo armonizzando ragione, scienza e rivelazione.'
            ),
            bodyAr:
              'يروي الإمام الغزالي في سيرته الفكرية الخالدة «المنقذ من الضلال» رحلته الصادقة في البحث عن العلم اليقيني، مؤكداً قاعدةً ذهبيةً في الإنصاف العلمي: أن نعرف الحق بذاته لا بالرجال، وألا نردّ حقاً صحيحاً في الرياضيات أو الطب أو الفلك لمجرد صدوره من غير مسلم، كما لا نقبل باطلاً يخالف العقيدة والعقل السليم.\n\nويصل في ختام رحلته إلى أن نور اليقين يكتمل بالجمع بين سلامة الفكر والعقيدة الصحيحة، وبين تصفية القلب والعمل الصالح، مما يجعل الإيمان تجربةً حيّةً راسخة لا تتزعزع أمام الشبهات.',
            bodyEn:
              'In his enduring intellectual autobiography “Al-Munqidh min al-Dalal,” Imam al-Ghazali chronicles his honest quest for certainty. He sets forth a timeless rule of scholarly fairness: judge truth by evidence rather than personalities, never rejecting verified truth in mathematics, medicine, or astronomy because of who discovered it, while firmly rejecting claims contradicting sound reason or revelation.\n\nUltimately, he shows that certainty flourishes when sound rational theology joins a purified heart and faithful action—anchoring faith securely against every doubt.',
            keyRulingsAr: [
              'العلوم الدنيوية النافعة كالطب والرياضيات والهندسة فروضُ كفاية لا تتعارض مع الإيمان.',
              'إنكار الحقائق العلمية الثابتة باسم الدين إساءةٌ للدين قبل أن يكون خطأً علمياً.',
              'الجمع بين العقيدة الصحيحة والعمل الصالح هو طريق الطمأنينة واليقين الدائم.',
            ],
            keyRulingsEn: [
              'Beneficial sciences like medicine, mathematics, and engineering are communal obligations that harmonize with faith.',
              'Denying established scientific facts in the name of religion harms religion itself.',
              'Uniting sound creed with sincere righteous practice secures enduring certainty.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ﴾',
              translationEn: '“And those who strive sincerely for Us—We will surely guide them to Our ways. And indeed, Allah is with the doers of good.”',
              sourceAr: 'سورة العنكبوت — الآية ٦٩',
              sourceEn: 'Surah Al-‘Ankabut (29:69)',
            },
            sourceCitationAr: 'المنقذ من الضلال — حجة الإسلام أبو حامد الغزالي',
            sourceCitationEn: 'Deliverance from Error (Al-Munqidh min al-Dalal) — Imam al-Ghazali',
            azharVerificationNoteAr: 'مرجع أساسي في الفكر الإسلامي ونظرية المعرفة بكلية أصول الدين بجامعة الأزهر.',
            azharVerificationNoteEn: 'Standard reference in Islamic epistemology at Al-Azhar’s Faculty of Usul al-Din.',
            keywords: ['المنقذ من الضلال', 'اليقين', 'الشك', 'العلم والإيمان', 'العقيدة'],
          },
          {
            id: 'ghazali-hujjat-v3-c2',
            category: 'tazkiyah',
            title: loc8(
              'آداب المعلم والمتعلم ورسالة «أيها الولد» في العمل بالعلم',
              'Ethics of Teacher & Learner: Putting Knowledge Into Practice',
              'Éthique de l’enseignant et de l’étudiant : agir selon le savoir',
              'Ethiek van leraar en leerling: kennis in praktijk brengen',
              'Ethik von Lehrer und Schüler: Wissen in die Tat umsetzen',
              'Hoca-Talebe Adabı ve “Ey Oğul” Risalesinde İlimle Amel',
              'Adab Guru dan Murid serta Pesan “Ayyuhal Walad” dalam Mengamalkan Ilmu',
              'Etica di maestro e discepolo: tradurre la conoscenza in azione'
            ),
            summary: loc8(
              'وصايا الغزالي التربوية الذهبية لطالب العلم ومعلمه: التدرّج، والتواضع، والشفقة على المتعلمين، والعمل بما يُعلم.',
              'Al-Ghazali’s timeless educational counsels on gradual learning, humility, teacher compassion, and living out one’s knowledge.',
              'Conseils pédagogiques d’al-Ghazâlî : progressivité, humilité, bienveillance et mise en pratique.',
              'Al-Ghazali’s tijdloze onderwijsadviezen: geleidelijkheid, nederigheid, mededogen en toepassing.',
              'Al-Ghazalis zeitlose pädagogische Ratschläge: Stufenfolge, Demut, Fürsorge und Praxis.',
              'İlim yolcusuna ve hocaya altın öğütler: tedricilik, tevazu, şefkat ve ilimle amel.',
              'Nasihat pendidikan emas Al-Ghazali: bertahap, rendah hati, kasih sayang guru, dan mengamalkan ilmu.',
              'Consigli pedagogici di al-Ghazali: gradualità, umiltà, cura degli studenti e pratica del sapere.'
            ),
            bodyAr:
              'يُعدّ الإمام الغزالي من أعظم رواد التربية والتعليم في الحضارة الإسلامية؛ ففي «كتاب العلم» ورسالته المؤثرة «أيها الولد» يرسم ميثاقاً راقياً للمعلم والمتعلم: فيُوصي المعلم بالشفقة على طلابه كأبنائه، وتقريب العلم إلى عقولهم بالتدرّج والرفق، والقدوة العملية في السلوك قبل القول.\n\nويُوصي المتعلم بتطهير نيته من المفاخرة والجدل العقيم، وترتيب الأولويات في تحصيل العلوم، وأن يحوّل كل مسألة نافعة يتعلّمها إلى خُلقٍ وعملٍ ينفع به نفسه وأهله ومجتمعه.',
            bodyEn:
              'Imam al-Ghazali ranks among the foremost educators in Islamic civilization. In his “Book of Knowledge” and heartfelt epistle “O Son” (Ayyuhal Walad), he sets a luminous charter: teachers must treat students with parental compassion, teach gradually according to comprehension, and lead by personal example.\n\nLearners are urged to purify their intent from vanity and petty debate, prioritize beneficial disciplines, and translate every truth learned into living character and service to family and society.',
            keyRulingsAr: [
              'طلب العلم النافع من أفضل القربات إذا اقترن بالإخلاص وحسن الخلق.',
              'القدوة الصالحة والرفق بالتلاميذ أعظم أثراً من الشدة والقسوة في التربية.',
              'ثمرة العلم الحقيقية هي الخشية من الله ونفع الخلق لا المماراة والتعالي.',
            ],
            keyRulingsEn: [
              'Seeking beneficial knowledge is among the highest acts of devotion when paired with sincerity.',
              'Gentle mentorship and living example educate far deeper than harshness.',
              'The real fruit of learning is reverence for Allah and benefit to humanity, never arrogance.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ﴾',
              translationEn: '“Only those fear Allah in true awe, from among His servants, who have knowledge.”',
              sourceAr: 'سورة فاطر — الآية ٢٨',
              sourceEn: 'Surah Fatir (35:28)',
            },
            sourceCitationAr: 'كتاب العلم (إحياء علوم الدين) ورسالة أيها الولد — الإمام أبو حامد الغزالي',
            sourceCitationEn: 'Book of Knowledge (Ihya’) & Letter to a Disciple — Imam al-Ghazali',
            azharVerificationNoteAr: 'معتمد في أصول التربية الإسلامية وآداب طلب العلم في معاهد وجامعات الأزهر.',
            azharVerificationNoteEn: 'Core Islamic pedagogy reference across Al-Azhar schools and colleges.',
            keywords: ['طلب العلم', 'أيها الولد', 'التربية', 'آداب المعلم', 'العمل بالعلم'],
          },
        ],
      },
      {
        id: 'ghazali-hujjat-v4-ihya-ibadat',
        number: 4,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الرابع: إحياء علوم الدين — ربع العبادات الكامل (مُنقّحاً)',
          'Volume 4: Ihya’ Ulum al-Din — Complete Quarter of Worship (Vetted)',
          'Volume 4 : Ihyâ’ ‘Ulûm al-Dîn — Le Quart des Adorations (vérifié)',
          'Deel 4: Ihya’ Ulum al-Din — Het Kwartier van Aanbidding (geverifieerd)',
          'Band 4: Ihya’ Ulum al-Din — Das Viertel der Gottesdienste (geprüft)',
          '4. Cilt: İhyâü Ulûmi’d-Dîn — İbadetler Bölümü (Sahih Delillerle)',
          'Jilid 4: Ihya’ Ulumuddin — Rubu’ Ibadat Lengkap (Terverifikasi)',
          'Volume 4: Ihya’ Ulum al-Din — Il Quarto del Culto (verificato)',
          'Volumen 4: Ihya’ Ulum al-Din — Cuarto de las Adoraciones (verificado)'
        ),
        subtitle: loc8(
          'العلم، الطهارة، أسرار الصلاة والزكاة والصيام والحج، آداب تلاوة القرآن، الأذكار والدعوات وترتيب الأوراد',
          'Knowledge, purity, inner spirit of prayer, Zakah, fasting, Hajj, Quran recitation, remembrance, and daily spiritual routines',
          'Science, pureté, esprit de la prière, Zakat, jeûne, Hajj, récitation du Coran et évocations',
          'Kennis, reinheid, geest van gebed, Zakaat, vasten, Hadj, Koranrecitatie en dagelijkse dhikr',
          'Wissen, Reinheit, Geist von Gebet, Zakat, Fasten, Hadsch, Koranrezitation und täglichem Gedenken',
          'İlim, taharet, namaz, zekât, oruç, hac sırları, Kur’an tilaveti ve günlük evrad düzeni',
          'Ilmu, taharah, rahasia salat, zakat, puasa, haji, adab tilawah Al-Qur’an, dan wirid harian',
          'Scienza, purezza, spirito di preghiera, Zakat, digiuno, Hajj, recitazione del Corano e ricordi',
          'Ciencia, pureza, espíritu de la oración, Zakah, ayuno, Hajj, recitación del Corán y recuerdos'
        ),
        chapters: [
          {
            id: 'ghazali-hujjat-v4-c1',
            category: 'tazkiyah',
            title: loc8(
              'ربع العبادات: روح الطهارة والزكاة والصيام وتلاوة القرآن وترتيب الأوراد',
              'Quarter of Worship: Spirit of Purity, Zakah, Fasting, Quran & Daily Devotions',
              'Quart des Adorations : esprit de la pureté, Zakat, jeûne, Coran et oraisons',
              'Kwartier van Aanbidding: geest van reinheid, Zakaat, vasten, Koran en dagelijkse litanieën',
              'Viertel der Gottesdienste: Geist von Reinheit, Zakat, Fasten, Koran und täglichen Andachten',
              'İbadetler Bölümü: Taharet, Zekât, Oruç, Kur’an Tilaveti ve Vakitlerin İhyası',
              'Rubu’ Ibadat: Ruh Taharah, Zakat, Puasa, Tilawah Al-Qur’an & Pengaturan Wirid',
              'Quarto del Culto: spirito di purezza, Zakat, digiuno, Corano e devozioni',
              'Cuarto de Adoraciones: espíritu de pureza, Zakah, ayuno, Corán y devociones diarias'
            ),
            summary: loc8(
              'خلاصة الكتب العشرة لربع العبادات في «إحياء علوم الدين» (مُخرّجة الأحاديث على منهج الحافظ العراقي والأزهر): كيف تتحول كل عبادة إلى حياة للقلب.',
              'Comprehensive synthesis of the ten books of Ihya’s Quarter of Worship (verified with al-Iraqi’s Hadith scholarship): transforming every ritual into living nourishment for the heart.',
              'Synthèse des dix livres du Quart des Adorations de l’Ihyâ’ vérifiés par la Sunna authentique.',
              'Samenvatting van de tien boeken van het Kwartier van Aanbidding in de Ihya’, getoetst aan sahih Hadith.',
              'Synthese der zehn Bücher des Gottesdienst-Viertels der Ihya’, geprüft anhand authentischer Hadithe.',
              'İhyâ’nın İbadetler çeyreğindeki on kitabın sahih hadislerle tahriçli özeti.',
              'Intisari sepuluh kitab Rubu’ Ibadat dalam Ihya’ Ulumuddin yang ditakhrij dengan hadis sahih.',
              'Sintesi dei dieci libri del Quarto del Culto dell’Ihya’ verificati con Hadith autentici.',
              'Síntesis de los diez libros del Cuarto de Adoraciones del Ihya’ verificados con Hadices auténticos.'
            ),
            bodyAr:
              'يضمّ «ربع العبادات» — وهو الربع الأول من موسوعة «إحياء علوم الدين» — عشرة كتب متكاملة: العلم، قواعد العقائد، أسرار الطهارة، أسرار الصلاة، أسرار الزكاة، أسرار الصوم، أسرار الحج، آداب تلاوة القرآن، الأذكار والدعوات، وترتيب الأوراد في الأوقات.\n\nويُعلّم الإمام الغزالي أن للعبادة ظاهراً فقهياً لا بدّ من إتقانه، وباطناً قلبياً هو روحها: فالطهارة تطهير للجوارح ثم للقلب من الحقد والغل، والصيام صوم البطن ثم صوم اللسان والسمع والبصر عن الحرام، وتلاوة القرآن استحضار أن الله يخاطبك بآياته، وترتيب الأوراد يُحفظ به الوقت فيُبارك الله في عمر المؤمن.',
            bodyEn:
              'The Quarter of Worship—the first of the four quarters of “Ihya’ Ulum al-Din”—comprises ten integrated books: Knowledge, Foundations of Creed, Purity, Prayer, Zakah, Fasting, Hajj, Quran Recitation, Remembrances & Supplications, and Organizing Daily Devotions.\n\nImam al-Ghazali teaches that every act of worship combines outward legal precision with an inward spirit: purity cleanses both limbs and heart from rancor; fasting restrains both appetite and tongue; reciting the Quran means listening as though Allah addresses you directly; and organizing daily devotions sanctifies time itself.',
            keyRulingsAr: [
              'إتقان ظاهر العبادة الفقهي شرط لصحتها، وإحياء باطنها القلبي سبب لقبولها وأثرها.',
              'تنظيم الأوقات بين العمل والذكر والقرآن وصلاة الجماعة يمنح اليوم بركة وسكينة.',
            ],
            keyRulingsEn: [
              'Outward legal accuracy ensures validity, while inward presence brings worship to life.',
              'Structuring the day harmoniously across work, Quran, and remembrance brings lasting calm.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ أَمْ عَلَىٰ قُلُوبٍ أَقْفَالُهَا﴾',
              translationEn: '“Do they not then reflect upon the Quran, or are there locks upon their hearts?”',
              sourceAr: 'سورة محمد — الآية ٢٤',
              sourceEn: 'Surah Muhammad (47:24)',
            },
            sourceCitationAr: 'إحياء علوم الدين (ربع العبادات الكامل — الكتب ١–١٠) — الإمام الغزالي',
            sourceCitationEn: 'Ihya’ Ulum al-Din (Complete Quarter of Worship, Books 1–10) — Imam al-Ghazali',
            azharVerificationNoteAr: 'مُنقّح بتخريج الحافظ العراقي ومقتصر على الآيات والأحاديث الصحيحة المعتمدة.',
            azharVerificationNoteEn: 'Vetted via al-Hafiz al-Iraqi’s verification and strictly grounded in Sahih proofs.',
            keywords: ['إحياء علوم الدين', 'ربع العبادات', 'الغزالي', 'ترتيب الأوراد', 'تلاوة القرآن'],
          },
        ],
      },
      {
        id: 'ghazali-hujjat-v5-ihya-adat',
        number: 5,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الخامس: إحياء علوم الدين — ربع العادات الكامل (آداب الحياة والمعاش)',
          'Volume 5: Ihya’ Ulum al-Din — Complete Quarter of Daily Customs & Social Ethics',
          'Volume 5 : Ihyâ’ ‘Ulûm al-Dîn — Le Quart des Coutumes et de l’Éthique Sociale',
          'Deel 5: Ihya’ Ulum al-Din — Het Kwartier van Dagelijkse Zeden en Sociale Ethiek',
          'Band 5: Ihya’ Ulum al-Din — Das Viertel der Lebensgewohnheiten und Sozialethik',
          '5. Cilt: İhyâü Ulûmi’d-Dîn — Âdetler ve Toplumsal Hayat Adabı Bölümü',
          'Jilid 5: Ihya’ Ulumuddin — Rubu’ Adat & Etika Kehidupan Sehari-hari',
          'Volume 5: Ihya’ Ulum al-Din — Il Quarto delle Consuetudini e dell’Etica Sociale',
          'Volumen 5: Ihya’ Ulum al-Din — Cuarto de las Costumbres y Ética Social'
        ),
        subtitle: loc8(
          'آداب الأكل، النكاح والأسرة، الكسب الحلال، الحلال والحرام، الألفة والأخوّة والصحبة، العزلة والسفر، والأمر بالمعروف',
          'Etiquette of dining, marriage & family, lawful earning, Halal & Haram, brotherhood & friendship, travel, and constructive social reform',
          'Éthique des repas, du mariage, du gain licite, de la fraternité, du voyage et du conseil bienveillant',
          'Etiquette van eten, huwelijk, eerlijk inkomen, broederschap, reizen en maatschappelijke zorg',
          'Etikette des Essens, der Ehe, des rechtmäßigen Erwerbs, der Freundschaft, des Reisens und des Gemeinwohls',
          'Yemek, aile, helal kazanç, kardeşlik, yolculuk ve iyiliği emretme adabı',
          'Adab makan, pernikahan, mencari nafkah halal, persaudaraan, safar, dan amar makruf',
          'Etichetta dei pasti, matrimonio, guadagno lecito, fratellanza, viaggio e bene comune',
          'Etiqueta al comer, matrimonio, sustento lícito, hermandad, viajes y bien común'
        ),
        chapters: [
          {
            id: 'ghazali-hujjat-v5-c1',
            category: 'tazkiyah',
            title: loc8(
              'ربع العادات: تحويل الكسب والزواج والصحبة والطعام إلى عبادات راقية',
              'Quarter of Customs: Elevating Work, Marriage, Friendship & Daily Habits into Worship',
              'Quart des Coutumes : élever le travail, le mariage et l’amitié au rang d’adoration',
              'Kwartier van Zeden: werk, huwelijk en vriendschap verheffen tot aanbidding',
              'Viertel der Gewohnheiten: Arbeit, Ehe und Freundschaft zum Gottesdienst erheben',
              'Âdetler Bölümü: Helal Kazanç, Aile ve Dostluğu İbadete Dönüştürmek',
              'Rubu’ Adat: Mengubah Nafkah, Pernikahan & Persahabatan Menjadi Ibadah',
              'Quarto delle Consuetudini: elevare lavoro, matrimonio e amicizia a culto',
              'Cuarto de Costumbres: elevar el trabajo, el matrimonio y la amistad a adoración'
            ),
            summary: loc8(
              'خلاصة الكتب العشرة لربع العادات في «إحياء علوم الدين»: كيف تُحوّل النية الصالحة والأمانة والأخوّة والرحمة كل تفاصيل الحياة اليومية إلى قُربة.',
              'Synthesis of all ten books of Ihya’s Quarter of Daily Customs: how pure intention, honesty in business, marital kindness, and loyal friendship transform ordinary daily life into worship.',
              'Synthèse des dix livres du Quart des Coutumes : intention pure, honnêteté professionnelle et fraternité.',
              'Samenvatting van de tien boeken van het Kwartier van Zeden: eerlijk werk, gezinsharmonie en vriendschap.',
              'Synthese der zehn Bücher des Gewohnheits-Viertels: ehrlicher Erwerb, Ehe und Freundschaft.',
              'İhyâ’nın Âdetler çeyreğindeki on kitabın özeti: helal kazanç, aile huzuru ve sadık dostluk.',
              'Intisari sepuluh kitab Rubu’ Adat: niat lurus, kejujuran usaha, keluarga sakinah, dan persaudaraan.',
              'Sintesi dei dieci libri del Quarto delle Consuetudini: lavoro onesto, famiglia e fratellanza.',
              'Síntesis de los diez libros del Cuarto de Costumbres: intención pura, comercio honesto y hermandad.'
            ),
            bodyAr:
              'يُثبت الإمام الغزالي في «ربع العادات» (١٠ كتب: آداب الأكل، آداب النكاح، آداب الكسب والمعاش، الحلال والحرام، آداب الألفة والأخوّة والصحبة، آداب العزلة، آداب السفر، السماع والوجد بضوابطه، الأمر بالمعروف والنهي عن المنكر، وآداب المعيشة وأخلاق النبوة) أن الإسلام دين حياة وعمران لا انعزال.\n\nفالتاجر الصادق الأمين الذي يتعلم فقه البيع ويُنصف الناس في عمله في عبادة، والزوج الرحيم بأهله في عبادة، والصديق الوفي الذي يستر عيب أخيه وينصحه بالرفق في عبادة، والأمر بالمعروف يُقام بالحكمة والرفق والقدوة لا بالغلظة.',
            bodyEn:
              'Across the ten books of the Quarter of Daily Customs—covering dining, marriage, ethical commerce, Halal & Haram, brotherhood, solitude, travel, moral reform, and Prophetic living—Imam al-Ghazali demonstrates that Islam sanctifies active, constructive life rather than withdrawal.\n\nThe honest merchant who learns fair trade is in worship; the compassionate spouse serving family is in worship; the loyal friend who counsels gently and protects dignity is in worship; and encouraging good is practiced with wisdom and kindness, never harshness.',
            keyRulingsAr: [
              'طلب الكسب الحلال والإتقان والأمانة فيه فرضُ كفاية وعبادةٌ يُؤجر عليها المسلم.',
              'حقوق الأخوّة الصادقة: الإيثار، ستر العيب، النصيحة باللطف، الدعاء بظهر الغيب، والوفاء.',
            ],
            keyRulingsEn: [
              'Earning a lawful living with integrity and excellence is an act of worship.',
              'True friendship upholds generosity, protecting privacy, gentle counsel, loyal prayer, and fidelity.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِنَّكَ لَنْ تُنْفِقَ نَفَقَةً تَبْتَغِي بِهَا وَجْهَ اللَّهِ إِلَّا أُجِرْتَ عَلَيْهَا، حَتَّى مَا تَجْعَلُ فِي فِي امْرَأَتِكَ.»',
              translationEn: '“You will never spend anything seeking Allah’s pleasure except that you will be rewarded for it—even the morsel you place in your wife’s mouth.”',
              sourceAr: 'صحيح البخاري (٥٦) وصحيح مسلم (١٦٢٨)',
              sourceEn: 'Sahih al-Bukhari (56) & Sahih Muslim (1628)',
            },
            sourceCitationAr: 'إحياء علوم الدين (ربع العادات الكامل — الكتب ١١–٢٠) — الإمام الغزالي',
            sourceCitationEn: 'Ihya’ Ulum al-Din (Complete Quarter of Customs, Books 11–20) — Imam al-Ghazali',
            azharVerificationNoteAr: 'مُنقّح على منهج الوسطية الأزهرية في العمران والأخلاق الاجتماعية.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar balanced social ethics and civic integrity.',
            keywords: ['ربع العادات', 'إحياء علوم الدين', 'آداب الكسب', 'آداب الأخوة', 'آداب النكاح', 'الغزالي'],
          },
        ],
      },
      {
        id: 'ghazali-hujjat-v6-ihya-muhlikat',
        number: 6,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد السادس: إحياء علوم الدين — ربع المهلكات الكامل (تشريح أمراض القلوب)',
          'Volume 6: Ihya’ Ulum al-Din — Complete Quarter of Destructive Vices',
          'Volume 6 : Ihyâ’ ‘Ulûm al-Dîn — Le Quart des Vices Destructeurs',
          'Deel 6: Ihya’ Ulum al-Din — Het Kwartier van Vernietigende Ondeugden',
          'Band 6: Ihya’ Ulum al-Din — Das Viertel der zerstörerischen Laster',
          '6. Cilt: İhyâü Ulûmi’d-Dîn — Mühlikât (Kalbi Yıkan Hastalıklar) Bölümü',
          'Jilid 6: Ihya’ Ulumuddin — Rubu’ Muhlikat (Penyakit Perusak Hati)',
          'Volume 6: Ihya’ Ulum al-Din — Il Quarto dei Vizi Distruttivi',
          'Volumen 6: Ihya’ Ulum al-Din — Cuarto de los Vicios Destructivos'
        ),
        subtitle: loc8(
          'عجائب القلب، رياضة النفس، آفات اللسان، الغضب والحقد والحسد، ذمّ الدنيا والبخل والجاه والرياء والكِبر والعُجب والغرور',
          'Wonders of the heart, training the soul, perils of the tongue, anger & envy, greed, ostentation, pride, vanity & self-delusion',
          'Merveilles du cœur, discipline de l’âme, maux de la langue, colère, envie, ostentation et orgueil',
          'Wonderen van het hart, zielstraining, gevaren van de tong, woede, afgunst, ijdelheid en hoogmoed',
          'Wunder des Herzens, Zucht der Seele, Gefahren der Zunge, Zorn, Neid, Augendienerei und Hochmut',
          'Kalbin acayiplikleri, nefis terbiyesi, dil afetleri, öfke, haset, riya, kibir ve gurur tedavisi',
          'Keajaiban hati, riyadhah jiwa, bahaya lisan, marah, hasad, riya, sombong, ujub, dan tertipu',
          'Meraviglie del cuore, disciplina dell’anima, mali della lingua, ira, invidia, ostentazione e orgoglio',
          'Maravillas del corazón, disciplina del alma, males de la lengua, ira, envidia, ostentación y orgullo'
        ),
        chapters: [
          {
            id: 'ghazali-hujjat-v6-c1',
            category: 'tazkiyah',
            title: loc8(
              'ربع المهلكات: عجائب القلب وآفات اللسان والغضب والغرور وعلاجها',
              'Quarter of Destructive Vices: Wonders of the Heart, Tongue, Anger & Self-Delusion',
              'Quart des Vices : merveilles du cœur, maux de la langue, colère et illusion de soi',
              'Kwartier van Ondeugden: het hart, gevaren van de tong, woede en zelfbedrog',
              'Viertel der Laster: Herzenspsychologie, Zungenfehler, Zorn und Selbsttäuschung',
              'Mühlikât Bölümü: Kalbin Sırları, Dilin Afetleri, Öfke ve Gururdan Kurtuluş',
              'Rubu’ Muhlikat: Rahasia Hati, Bahaya Lisan, Amarah & Mengobati Kesombongan',
              'Quarto dei Vizi: psicologia del cuore, mali della lingua, ira e autoinganno',
              'Cuarto de Vicios: psicología del corazón, males de la lengua, ira y autoengaño'
            ),
            summary: loc8(
              'خلاصة الكتب العشرة لربع المهلكات في «إحياء علوم الدين»: أعمق خريطة لتشخيص آفات اللسان العشرين، والغضب، والحسد، وحبّ الجاه، والغرور النفسي.',
              'Synthesis of all ten books of Ihya’s Quarter of Destructive Vices: diagnosing the 20 perils of the tongue, anger, envy, status-obsession, and subtle self-delusion.',
              'Synthèse des dix livres du Quart des Vices : vingt maux de la langue, colère, envie et illusion de soi.',
              'Samenvatting van de tien boeken van het Kwartier van Ondeugden: de tong, woede, afgunst en zelfbedrog.',
              'Synthese der zehn Bücher des Laster-Viertels: zwanzig Fehler der Zunge, Zorn, Neid und Selbsttäuschung.',
              'İhyâ’nın Mühlikât çeyreğindeki on kitabın özeti: dil afetleri, öfke, haset ve gurur teşhisi.',
              'Intisari sepuluh kitab Rubu’ Muhlikat: bahaya lisan, amarah, hasad, gila pujian, dan tipu daya diri.',
              'Sintesi dei dieci libri del Quarto dei Vizi: mali della lingua, ira, invidia e autoinganno.',
              'Síntesis de los diez libros del Cuarto de Vicios: peligros de la lengua, ira, envidia y autoengaño.'
            ),
            bodyAr:
              'يُشكّل «ربع المهلكات» (الكتب ٢١–٣٠ من الإحياء) ذروة التحليل النفسي والأخلاقي عند الإمام الغزالي؛ فيبدأ بـ«شرح عجائب القلب» ليبيّن أن القلب ملك الجوارح، ثم «رياضة النفس وتهذيب الأخلاق» مُقرّراً أن الأخلاق قابلة للتغيّر والارتقاء بالتدريب والمجاهدة، ثم يُفصّل «آفات اللسان» (الكذب، الغيبة، النميمة، المراء، الفحش، السخرية)، ثم «ذمّ الغضب والحقد والحسد»، و«ذمّ البخل والجاه والرياء والكِبر والعُجب»، ويختمه بكتاب «ذمّ الغرور» الذي يكشف خداع النفس لصاحبها.',
            bodyEn:
              'The Quarter of Destructive Vices (Books 21–30 of Ihya’) represents the summit of Imam al-Ghazali’s moral psychology. Opening with “Wonders of the Heart” and “Disciplining the Soul”—affirming that character can genuinely be refined through habit—he examines the perils of the tongue (lying, backbiting, gossip, mockery), anger and envy, greed and status-seeking, pride and vanity, concluding with “Condemnation of Self-Delusion” (Ghurur).',
            keyRulingsAr: [
              'الأخلاق السيئة قابلة للإصلاح بالتدرّج والصدق والمجاهدة وصحبة الصالحين.',
              'حفظ اللسان من الغيبة والسخرية والكذب يصون ثلثي دين الإنسان ومروءته.',
            ],
            keyRulingsEn: [
              'Destructive habits can be steadily transformed through self-awareness, practice, and good company.',
              'Guarding the tongue from backbiting, mockery, and lies protects the core of one’s faith and honor.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«مَنْ يَضْمَنْ لِي مَا بَيْنَ لَحْيَيْهِ وَمَا بَيْنَ رِجْلَيْهِ أَضْمَنْ لَهُ الْجَنَّةَ.»',
              translationEn: '“Whoever guarantees for me what lies between his jaws (his tongue) and between his legs (his chastity), I guarantee him Paradise.”',
              sourceAr: 'صحيح البخاري (٦٤٧٤)',
              sourceEn: 'Sahih al-Bukhari (6474)',
            },
            sourceCitationAr: 'إحياء علوم الدين (ربع المهلكات الكامل — الكتب ٢١–٣٠) — الإمام الغزالي',
            sourceCitationEn: 'Ihya’ Ulum al-Din (Complete Quarter of Destructive Vices, Books 21–30) — Imam al-Ghazali',
            azharVerificationNoteAr: 'مُنقّح بالصحيحين ومعتمد في علم الأخلاق وتزكية النفوس.',
            azharVerificationNoteEn: 'Vetted with Sahihayn and classic Sunni character education.',
            keywords: ['ربع المهلكات', 'إحياء علوم الدين', 'آفات اللسان', 'عجائب القلب', 'ذم الغرور', 'الغزالي'],
          },
        ],
      },
      {
        id: 'ghazali-hujjat-v7-ihya-munjiyat',
        number: 7,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد السابع: إحياء علوم الدين — ربع المنجيات وكتاب المحبة والشوق والأنس والرضا (مُنقّحاً)',
          'Volume 7: Ihya’ Ulum al-Din — Quarter of Saving Virtues & Book of Love, Longing, Intimacy & Contentment (Vetted)',
          'Volume 7 : Ihyâ’ — Le Quart des Vertus Salvatrices & Livre de l’Amour et de l’Agrément (vérifié)',
          'Deel 7: Ihya’ — Het Kwartier van Reddende Deugden & Boek van Liefde, Verlangen en Tevredenheid',
          'Band 7: Ihya’ — Das Viertel der rettenden Tugenden & Buch der Liebe, Sehnsucht und Zufriedenheit',
          '7. Cilt: İhyâü Ulûmi’d-Dîn — Müncîyât ve Muhabbet, Şevk, Ünsiyet ve Rıza Kitabı',
          'Jilid 7: Ihya’ Ulumuddin — Rubu’ Munjiyat & Kitab Mahabbah, Rindu, Uns, dan Rida',
          'Volume 7: Ihya’ — Il Quarto delle Virtù Salvatrici e Libro dell’Amore e dell’Appagamento',
          'Volumen 7: Ihya’ — Cuarto de Virtudes Salvadoras y Libro del Amor, Anhelo y Complacencia'
        ),
        subtitle: loc8(
          'التوبة، الصبر والشكر، الخوف والرجاء، الفقر والزهد، التوحيد والتوكل، الإخلاص والمحاسبة والتفكر، وكتاب المحبة والشوق والأنس والرضا بضوابط السنّة',
          'Repentance, patience & gratitude, fear & hope, Zuhd, Tawakkul, sincerity, contemplation, and the Book of Love, Longing, Intimacy & Contentment strictly anchored in Quran & Sahih Sunnah',
          'Repentir, patience, gratitude, espoir, confiance, sincérité et Livre de l’Amour, de l’Intimité et de l’Agrément',
          'Berouw, geduld, dankbaarheid, hoop, vertrouwen, oprechtheid en het Boek van Liefde en Tevredenheid',
          'Reue, Geduld, Dankbarkeit, Hoffnung, Vertrauen, Aufrichtigkeit und das Buch der Liebe und Zufriedenheit',
          'Tevbe, sabır, şükür, korku, ümit, tevekkül, ihlas ve Kur’an-Sünnet ölçüsünde Muhabbet ve Rıza',
          'Tobat, sabar, syukur, harap, tawakal, ikhlas, serta Kitab Cinta, Rindu, Uns & Rida sesuai Sunnah',
          'Pentimento, pazienza, gratitudine, speranza, fiducia, sincerità e Libro dell’Amore e dell’Appagamento',
          'Arrepentimiento, paciencia, gratitud, esperanza, confianza, sinceridad y Libro del Amor y la Complacencia'
        ),
        chapters: [
          {
            id: 'ghazali-hujjat-v7-c1',
            category: 'tazkiyah',
            title: loc8(
              'كتاب المحبة والشوق والأنس والرضا (مُنقّحاً بالكتاب والسنّة الصحيحة)',
              'Book of Love, Longing, Intimacy & Contentment (Vetted by Quran & Sahih Sunnah)',
              'Livre de l’Amour, du Désir, de l’Intimité et de l’Agrément (vérifié par le Coran et la Sunna)',
              'Boek van Liefde, Verlangen, Nabijheid en Tevredenheid (getoetst aan Koran en Soenna)',
              'Buch der Liebe, Sehnsucht, Vertrautheit und Zufriedenheit (geprüft an Koran & Sunna)',
              'Kur’an ve Sahih Sünnet Ölçüsünde Muhabbet, Şevk, Ünsiyet ve Rıza Kitabı',
              'Kitab Mahabbah, Rindu, Uns, dan Rida (Ditahqiq dengan Al-Qur’an & Sunnah Sahihah)',
              'Libro dell’Amore, Anelito, Intimità e Appagamento (verificato con Corano e Sunna)',
              'Libro del Amor, Anhelo, Intimidad y Complacencia (verificado con Corán y Sunnah)'
            ),
            summary: loc8(
              'خلاصة تاج ربع المنجيات في «إحياء علوم الدين» (منقّحة من أي رواية ضعيفة أو شطح): لماذا يُحبّ الله لذاته، وكيف يذوق القلب الأنس به والرضا عنه.',
              'The crown of Ihya’s Quarter of Saving Virtues—strictly vetted against weak reports or mystical excess: why Allah is loved for His own perfection, and how the heart tastes intimacy and contentment with Him.',
              'Le couronnement du Quart des Vertus Salvatrices, strictement vérifié : aimer Allah pour Sa perfection et goûter l’intimité et l’agrément.',
              'De kroon op het Kwartier van Reddende Deugden, streng geverifieerd: Allah liefhebben om Zijn volmaaktheid.',
              'Die Krone des Viertels der rettenden Tugenden, streng geprüft: Allah um Seiner Vollkommenheit willen lieben.',
              'Müncîyât bölümünün tacı: zayıf rivayet ve aşırılıklardan arındırılmış şekilde Allah’ı zatı için sevmek ve rıza.',
              'Mahkota Rubu’ Munjiyat yang ditahqiq dari riwayat daif: mencintai Allah karena kesempurnaan-Nya serta merasakan ketenangan dan rida.',
              'La corona del Quarto delle Virtù Salvatrici, strettamente verificata: amare Allah per la Sua perfezione.',
              'La corona del Cuarto de Virtudes Salvadoras, estrictamente verificada: amar a Allah por Su perfección.'
            ),
            bodyAr:
              'يُعدّ «ربع المنجيات» (الكتب ٣١–٤٠ من إحياء علوم الدين: التوبة، الصبر والشكر، الخوف والرجاء، الفقر والزهد، التوحيد والتوكل، المحبّة والشوق والأنس والرضا، النية والإخلاص والصدق، المراقبة والمحاسبة، التفكّر، وذكر الموت) أعظم وأحبّ أرباع الموسوعة، وتاجُه «كتاب المحبّة والشوق والأنس والرضا».\n\nويُبرهن الإمام الغزالي بالعقل والقرآن والسنّة الصحيحة أن كل سبب يدعو للمحبّة — من كمال الذات، والجمال، والإحسان، والإنعام — إنما يجتمع بأتمّه وأكمله في الله وحده سبحانه؛ فلا يستحقّ كمال المحبّة سواه. وإذا استقرّت محبّة الله في القلب أثمرت «الأُنس» (طمأنينة القلب بقربه في الذكر والخلوة)، و«الشوق» إلى لقائه ورؤية وجهه الكريم، و«الرضا» بحسن قضائه وتدبيره؛ وكل ذلك منضبطٌ بالكتاب والسنّة بعيداً عن أي غلوّ أو شطح.',
            bodyEn:
              'The Quarter of Saving Virtues (Books 31–40 of Ihya’—Repentance, Patience & Gratitude, Fear & Hope, Zuhd, Tawakkul, Love & Contentment, Sincerity, Self-Accounting, Contemplation, and Remembering Eternity) is the most beloved quarter of the entire work, crowned by the “Book of Love, Longing, Intimacy & Contentment.”\n\nGrounded here strictly in the Quran and Sahih Sunnah (free of weak reports or excess), Imam al-Ghazali explains that every reason human hearts naturally love—perfection, beauty, generosity, and care—converges completely in Allah alone. When love of Allah takes root, it blossoms into Intimacy (Uns: serene joy in His remembrance), Longing (Shawq: hopeful yearning for His noble countenance), and Contentment (Rida: peaceful trust in His wise decree).',
            keyRulingsAr: [
              'محبّة الله لذاته ولكمال أسمائه وصفاته هي أعلى درجات العبودية، مع بقاء الخوف والرجاء كما جاء في القرآن والسنّة.',
              'لا يُقبل في باب المحبّة والأنس إلا ما وافق الكتاب والسنّة الصحيحة دون شطح أو خروج عن التكاليف الشرعية.',
              'من ثمرات محبّة الله: الأنس بالذكر والصلاة، والرضا عن الله في السراء والضراء، والرحمة بخلقه.',
            ],
            keyRulingsEn: [
              'Loving Allah for His own perfection and mercy is the highest dimension of worship, always paired with hope and reverent awe.',
              'Authentic love and intimacy with Allah remain firmly anchored in Sharia and Sahih Sunnah without mystical excess.',
              'Its living fruits are serenity in prayer, peaceful contentment in all circumstances, and compassion toward creation.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«ثَلَاثٌ مَنْ كُنَّ فِيهِ وَجَدَ حَلَاوَةَ الْإِيمَانِ: أَنْ يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ الْمَرْءَ لَا يُحِبُّهُ إِلَّا لِلَّهِ، وَأَنْ يَكْرَهَ أَنْ يَعُودَ فِي الْكُفْرِ كَمَا يَكْرَهُ أَنْ يُقْذَفَ فِي النَّارِ.»',
              translationEn: '“Whoever possesses three qualities tastes the sweetness of faith: that Allah and His Messenger are dearer to him than all else; that he loves another person solely for Allah’s sake; and that he detests returning to disbelief as he detests being cast into fire.”',
              sourceAr: 'صحيح البخاري (١٦) وصحيح مسلم (٤٣)',
              sourceEn: 'Sahih al-Bukhari (16) & Sahih Muslim (43)',
            },
            sourceCitationAr: 'إحياء علوم الدين (ربع المنجيات — كتاب المحبة والشوق والأنس والرضا، بتخريج العراقي) — الإمام الغزالي',
            sourceCitationEn: 'Ihya’ Ulum al-Din (Quarter of Saving Virtues — Book of Love, Longing, Intimacy & Contentment, vetted) — Imam al-Ghazali',
            azharVerificationNoteAr: 'مُنقّح تماماً وفق الكتاب والسنّة الصحيحة وضوابط الأزهر الشريف بعيداً عن أي غلوّ.',
            azharVerificationNoteEn: 'Strictly vetted by Quran, Sahih Sunnah, and Al-Azhar moderation free of excess.',
            keywords: ['ربع المنجيات', 'كتاب المحبة والشوق والأنس والرضا', 'إحياء علوم الدين', 'حب الله', 'الأنس بالله', 'الرضا', 'الشوق', 'الغزالي'],
          },
        ],
      },
    ],
  },

  // 12. PROF. DR. ZAGHLOUL EL-NAGGAR
  {
    id: 'zaghloul-naggar',
    order: 12,
    monogramAr: 'ز',
    monogramLatin: 'ZN',
    name: loc8(
      'الدكتور زغلول النجار',
      'Prof. Dr. Zaghloul El-Naggar',
      'Prof. Dr Zaghloul El-Naggar',
      'Prof. Dr. Zaghloul El-Naggar',
      'Prof. Dr. Zaghloul El-Naggar',
      'Prof. Dr. Zağlûl en-Neccâr',
      'Prof. Dr. Zaghlul An-Najjar',
      'Prof. Dr. Zaghloul El-Naggar'
    ),
    shortName: loc8(
      'د. زغلول النجار',
      'Dr. Z. El-Naggar',
      'Dr Z. El-Naggar',
      'Dr. Z. El-Naggar',
      'Dr. Z. El-Naggar',
      'Dr. Zağlûl en-Neccâr',
      'Dr. Z. An-Najjar',
      'Dr. Z. El-Naggar'
    ),
    epithet: loc8(
      'عالم الجيولوجيا ورائد الإعجاز العلمي في القرآن الكريم والسنّة النبوية',
      'Renowned Geologist & Pioneer of Scientific Signs in the Quran & Sunnah',
      'Géologue éminent et pionnier des signes scientifiques dans le Coran et la Sunna',
      'Gerenommeerd geoloog en pionier van wetenschappelijke tekenen in Koran en Soenna',
      'Renommierter Geologe und Pionier der wissenschaftlichen Zeichen in Koran und Sunna',
      'Jeoloji Profesörü · Kur’an ve Sünnette Bilimsel İcaz Öncüsü',
      'Guru Besar Geologi & Pelopor Kajian Isyarat Ilmiah dalam Al-Qur’an dan Sunnah',
      'Insigne geologo e pioniere dei segni scientifici nel Corano e nella Sunna'
    ),
    eraAr: '١٣٥٢ هـ – معاصر · ١٩٣٣ م – معاصر',
    eraEn: 'Born 1933 CE · 1352 AH',
    primaryCategory: 'science-miracles',
    categories: ['science-miracles', 'tafsir', 'aqidah'],
    azharAccreditation: loc8(
      'رئيس لجنة الإعجاز العلمي للقرآن بالمجلس الأعلى للشؤون الإسلامية بمصر سابقاً، وزميل الأكاديمية الإسلامية للعلوم؛ تُقدَّم بحوثه في إطار الضوابط الأزهرية المنضبطة التي تربط الآيات الكونية بالحقائق العلمية القطعية الثابتة فقط دون تكلّف أو ليّ لأعناق النصوص.',
      'Former Chairman of the Committee on Scientific Notions in the Quran at Egypt’s Supreme Council of Islamic Affairs and Fellow of the Islamic World Academy of Sciences; presented under disciplined Al-Azhar standards linking cosmic verses exclusively to confirmed scientific facts without forcing interpretations.',
      'Ancien président de la commission des signes scientifiques au Conseil suprême des affaires islamiques d’Égypte ; présenté selon la méthodologie rigoureuse d’Al-Azhar distinguant faits avérés et hypothèses.',
      'Voormalig voorzitter van de Commissie voor Wetenschappelijke Tekenen in Egypte; gepresenteerd volgens de strenge Al-Azhar-methodiek die bewezen feiten onderscheidt van hypotheses.',
      'Ehemaliger Vorsitzender der Kommission für wissenschaftliche Zeichen in Ägypten; nach strenger Al-Azhar-Methodik zwischen gesicherten Fakten und Hypothesen unterscheidend.',
      'Mısır Yüksek İslam İşleri Konseyi Bilimsel İcaz Komisyonu eski başkanı; kesin bilimsel gerçeklerle ayetleri zorlamasız buluşturan El-Ezher ölçüleriyle sunulmuştur.',
      'Mantan Ketua Komisi Isyarat Ilmiah Al-Qur’an Dewan Tertinggi Urusan Islam Mesir; disajikan sesuai kaidah Al-Azhar yang hanya menautkan ayat dengan fakta ilmiah mapan.',
      'Già presidente della Commissione sui segni scientifici al Consiglio Supremo degli Affari Islamici in Egitto; presentato secondo il rigoroso metodo di Al-Azhar.'
    ),
    fatwaAlignmentNote: loc8(
      'تُعرض التأملات العلمية بضابط الأزهر ومجمع البحوث الإسلامية: القرآن كتاب هداية أولاً، ولا يُربط إلا بالحقائق العلمية القطعية المستقرة مع احترام اللغة العربية وتفسير السلف.',
      'Follows Al-Azhar and the Islamic Research Academy’s rule: the Quran is first a Book of Guidance, linked only to established scientific facts while honoring Arabic grammar and classical Tafsir.',
      'Respecte la règle d’Al-Azhar : le Coran est d’abord un Livre de guidance, relié uniquement aux faits scientifiques établis.',
      'Volgt de Al-Azhar-regel: de Koran is allereerst een Boek van leiding, alleen gekoppeld aan vaststaande wetenschappelijke feiten.',
      'Folgt der Al-Azhar-Regel: Der Koran ist primär ein Buch der Rechtleitung und wird nur mit gesicherten wissenschaftlichen Fakten verknüpft.',
      'El-Ezher ilkesi esastır: Kur’an öncelikle hidayet kitabıdır; yalnızca kesinleşmiş bilimsel hakikatlerle ve Arapça dil kurallarıyla değerlendirilir.',
      'Mengikuti kaidah Al-Azhar: Al-Qur’an adalah kitab hidayah utama dan hanya dikaitkan dengan fakta ilmiah pasti tanpa memaksakan tafsir.',
      'Segue il criterio di Al-Azhar: il Corano è anzitutto Libro di guida, collegato solo a fatti scientifici accertati.'
    ),
    biography: loc8(
      'الأستاذ الدكتور زغلول راغب محمد النجار، عالم جيولوجيا مصري مرموق تخرّج بامتياز مع مرتبة الشرف الأولى من جامعة القاهرة وحصل على الدكتوراه في الجيولوجيا من جامعة ويلز بالمملكة المتحدة، درّس في جامعات عربية وعالمية، وألّف موسوعاتٍ رائدة في تفسير الآيات الكونية في القرآن الكريم والإشارات العلمية في السنّة النبوية الصحيحة بروحٍ إيمانية تجمع بين العلم التجريبي وتعظيم الخالق.',
      'Prof. Dr. Zaghloul Raghib El-Naggar is a distinguished Egyptian geologist who graduated top of his class from Cairo University and earned his PhD in Geology from the University of Wales (UK). Having taught across leading universities, he authored landmark multi-volume works exploring cosmic verses in the Quran and scientific reflections in authentic Sunnah—uniting empirical literacy with deep reverence for the Creator.',
      'Éminent géologue égyptien, docteur de l’université du Pays de Galles, auteur d’ouvrages majeurs sur les versets cosmiques du Coran et les signes scientifiques dans la Sunna authentique.',
      'Vooraanstaand Egyptisch geoloog (PhD University of Wales) en auteur van gezaghebbende werken over kosmische verzen in de Koran en tekenen in de authentieke Soenna.',
      'Angesehener ägyptischer Geologe (PhD University of Wales) und Autor bedeutender Werke über kosmische Koranverse und wissenschaftliche Hinweise in der authentischen Sunna.',
      'Kahire Üniversitesi mezunu ve Galler Üniversitesi Jeoloji doktoru; Kur’an’daki kevnî ayetler ve sahih sünnetteki bilimsel işaretler üzerine ciltler dolusu eser yazmıştır.',
      'Ahli geologi terkemuka Mesir (PhD University of Wales) yang menulis ensiklopedia tafsir ayat-ayat kauniyah dalam Al-Qur’an dan isyarat ilmiah dalam Sunnah sahih.',
      'Insigne geologo egiziano (PhD University of Wales), autore di ampie opere sui versetti cosmici del Corano e sui segni scientifici nella Sunna autentica.'
    ),
    signatureQuoteAr: '«الكون كتابُ الله المنظور، والقرآن كتابُ الله المقروء؛ ولا يمكن أن يتعارض كتابان صدرَا من خالقٍ واحدٍ عليمٍ حكيم.»',
    signatureQuoteEn: '“The universe is Allah’s visible book, and the Quran is Allah’s recited book; two books from the One All-Knowing Creator can never contradict each other.”',
    landmarkWorksAr: [
      'تفسير الآيات الكونية في القرآن الكريم (٤ مجلدات)',
      'من آيات الإعجاز العلمي: الأرض والسماء في القرآن الكريم',
      'من آيات الإعجاز العلمي في السنّة النبوية (٣ مجلدات)',
      'قضية الإعجاز العلمي للقرآن وضوابط التعامل معها',
    ],
    landmarkWorksEn: [
      'Commentary on the Cosmic Verses in the Holy Quran (4 Volumes)',
      'Signs of Scientific Precision: Earth & Heavens in the Quran',
      'Scientific Reflections in the Authentic Prophetic Sunnah (3 Volumes)',
      'Principles & Safeguards of Scientific Tafsir',
    ],
    volumes: [
      {
        id: 'naggar-v1',
        number: 1,
        classification: 'science-miracles',
        title: loc8(
          'المجلد الأول: الآيات الجيولوجية وعلم الأرض والبحار في القرآن',
          'Volume 1: Earth Sciences, Geology & Oceans in the Quran',
          'Volume 1 : Géologie, sciences de la Terre et océans dans le Coran',
          'Deel 1: Geologie, aardwetenschappen en oceanen in de Koran',
          'Band 1: Geologie, Geowissenschaften und Ozeane im Koran',
          '1. Cilt: Kur’an’da Jeoloji, Yeryüzü ve Deniz Ayetleri',
          'Jilid 1: Ayat-Ayat Geologi, Bumi & Lautan dalam Al-Qur’an',
          'Volume 1: Geologia, scienze della Terra e oceani nel Corano'
        ),
        subtitle: loc8(
          'الجبال أوتاداً، وطبقات الأرض، وظلمات البحار العميقة والبرزخ المائي',
          'Mountains as stabilizing roots, Earth’s strata, and deep-sea phenomena',
          'Montagnes comme ancrages, couches terrestres et profondeurs océaniques',
          'Bergen als verankeringen, aardlagen en diepzeeverschijnselen',
          'Berge als Verankerungen, Erdschichten und Tiefseephänomene',
          'Dağların kazıklar gibi kökleri, yerkabuğu ve derin deniz fenomenleri',
          'Gunung sebagai pasak, lapisan bumi, dan fenomena laut dalam',
          'Montagne come pilastri, strati terrestri e fenomeni degli abissi marini'
        ),
        chapters: [
          {
            id: 'naggar-v1-c1',
            category: 'science-miracles',
            title: loc8(
              '﴿وَالْجِبَالَ أَوْتَادًا﴾: الإشارة الجيولوجية لجذور الجبال وتوازن القشرة الأرضية',
              '“And the Mountains as Stakes”: Deep Mountain Roots & Crustal Balance',
              '« Et les montagnes comme des piquets » : racines profondes et équilibre terrestre',
              '“En de bergen als pinnen”: diepe bergwortels en balans van de aardkorst',
              '„Und die Berge als Pflöcke“: Tiefe Gebirgswurzeln und Gleichgewicht der Erdkruste',
              '“Dağları da Birer Kazık Kılmadık mı?”: Dağ Kökleri ve Yerkabuğu Dengesi',
              '“Dan Gunung-Gunung sebagai Pasak”: Akar Gunung dan Keseimbangan Kerak Bumi',
              '“E i monti come pioli”: radici profonde ed equilibrio della crosta terrestre'
            ),
            summary: loc8(
              'عرض جيولوجي مبسّط لحقيقة الامتداد العميق لجذور الجبال داخل طبقة الوشاح وتوافقها البديع مع التعبير القرآني «أوتاداً» و«رواسي».',
              'A clear geological explanation of deep mountain roots (isostasy) extending beneath the Earth’s crust and their striking harmony with Quranic imagery of pegs and anchors.',
              'Explication géologique claire des racines profondes des montagnes (isostasie) et de l’image coranique des piquets.',
              'Heldere geologische uitleg van diepe bergwortels (isostasie) en het koranische beeld van pinnen.',
              'Verständliche geologische Erklärung tiefer Gebirgswurzeln (Isostasie) und des koranischen Bildes der Pflöcke.',
              'Dağların yeraltındaki derin kökleri (izostazi) ile Kur’an’daki “kazık” ve “sabitleyici” tasvirinin uyumu.',
              'Penjelasan geologi tentang akar gunung (isostasi) dan kesesuaiannya dengan ungkapan Al-Qur’an “pasak”.',
              'Chiara spiegazione geologica delle radici profonde delle montagne (isostasia) e dell’immagine coranica dei pioli.'
            ),
            bodyAr:
              'يُبيّن الأستاذ الدكتور زغلول النجار من واقع تخصصه الدقيق في علم الجيولوجيا أن الإنسان القديم كان يرى الجبال مجرد كتلٍ صخرية بارزة فوق سطح الأرض، حتى كشفت الدراسات الجيوفيزيائية الحديثة في القرنين التاسع عشر والعشرين نظرية «التوازن القشري» (Isostasy)؛ فأثبتت أن لكل سلسلة جبلية جذراً عميقاً يمتد داخل الطبقة اللدنة تحت القشرة الأرضية أضعاف ارتفاعها الظاهر فوق السطح، تماماً كالوتد الذي يُخفي معظمه تحت التراب ليُثبّت الخيمة.\n\nوهنا يظهر جمال الاختيار اللفظي القرآني الدقيق في قوله تعالى: ﴿وَالْجِبَالَ أَوْتَادًا﴾ و﴿وَأَلْقَىٰ فِي الْأَرْضِ رَوَاسِيَ أَن تَمِيدَ بِكُمْ﴾، مما يدعو المؤمن والباحث إلى التأمّل في دقة الوحي وعظمة الخالق المدبّر.',
            bodyEn:
              'Drawing directly on his specialization in geology, Prof. Dr. Zaghloul El-Naggar notes that for millennia humans viewed mountains merely as surface elevations—until modern geophysics discovered crustal isostasy, showing that major mountain ranges possess deep subterranean roots extending far beneath the Earth’s crust into the denser mantle, anchoring lithospheric plates much like pegs whose greatest length lies hidden beneath the ground.\n\nThis illuminates the extraordinary precision of Quranic diction describing mountains as “stakes/pegs” (awtad) and “stabilizers” (rawasi), inviting thoughtful awe at the wisdom of the Creator.',
            keyRulingsAr: [
              'الدقة اللغوية في وصف الجبال بـ«الأوتاد» و«الرواسي» تجمع بين المعنى الظاهر المفهوم لكل قارئ والإشارة العلمية العميقة.',
              'التأمّل في علوم الأرض والجيولوجيا يفتح أبواب اليقين بقدرة الله وحكمته في تسخير الكوكب للحياة.',
              'القاعدة المنهجية: نعرض الحقائق الجيولوجية الرصدية الثابتة مع حفظ قدسية النص القرآني ككتاب هداية.',
            ],
            keyRulingsEn: [
              'Quranic terms like “stakes” (awtad) convey clear meaning to every era while resonating deeply with modern geology.',
              'Studying earth sciences nurtures gratitude and awe at how Allah prepared Earth for life.',
              'Methodological rule: present only verified observational science while honoring the Quran primarily as guidance.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا ۝ وَالْجِبَالَ أَوْتَادًا﴾',
              translationEn: '“Have We not made the earth a resting place, and the mountains as stakes?”',
              sourceAr: 'سورة النبأ — الآيتان ٦–٧',
              sourceEn: 'Surah An-Naba’ (78:6–7)',
            },
            sourceCitationAr: 'تفسير الآيات الكونية في القرآن الكريم — د. زغلول النجار',
            sourceCitationEn: 'Commentary on the Cosmic Verses in the Holy Quran — Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'متوافق مع ضوابط التفسير العلمي المنضبط التي يقرّها الأزهر الشريف والمجلس الأعلى للشؤون الإسلامية.',
            azharVerificationNoteEn: 'Presented within disciplined Al-Azhar criteria for scientific reflection on cosmic verses.',
            keywords: ['الجبال أوتادا', 'الجيولوجيا', 'الإعجاز العلمي', 'التوازن القشري', 'الآيات الكونية'],
          },
          {
            id: 'naggar-v1-c2',
            category: 'science-miracles',
            title: loc8(
              'ظلمات البحر اللُّجّي والأمواج الداخلية والبرزخ بين البحرين',
              'Deep-Sea Darkness, Internal Waves & Marine Barriers',
              'Ténèbres des abysses, vagues internes et barrières marines',
              'Diepzeeduisternis, interne golven en barrières tussen zeeën',
              'Tiefseedunkelheit, interne Wellen und Barrieren zwischen Meeren',
              'Derin Deniz Karanlıkları, İç Dalgalar ve İki Deniz Arasındaki Berzah',
              'Kegelapan Laut Dalam, Gelombang Internal & Batas Antar Lautan',
              'Oscurità degli abissi, onde interne e barriere tra i mari'
            ),
            summary: loc8(
              'تأمّل علمي في آيتي سورة النور وسورة الرحمن حول الظلمات المتراكبة في أعماق المحيطات، وخصائص الكتل المائية المتجاورة.',
              'Scientific reflections on Surah An-Nur and Surah Ar-Rahman concerning layered deep-ocean darkness, internal waves, and distinct adjacent water masses.',
              'Réflexions scientifiques sur l’obscurité des abysses, les vagues internes et les masses d’eau distinctes.',
              'Wetenschappelijke beschouwing van diepzeeduisternis, interne golven en gescheiden watermassa’s.',
              'Wissenschaftliche Betrachtung von Tiefseedunkelheit, internen Wellen und getrennten Wassermassen.',
              'Nur ve Rahman surelerindeki derin deniz karanlıkları, iç dalgalar ve denizler arası sınır üzerine inceleme.',
              'Kajian ilmiah Surah An-Nur dan Ar-Rahman tentang kegelapan laut dalam, gelombang internal, dan pembatas air.',
              'Riflessioni scientifiche sull’oscurità abissale, le onde interne e le masse d’acqua distinte.'
            ),
            bodyAr:
              'يقف الدكتور زغلول النجار عند قوله تعالى في سورة النور: ﴿أَوْ كَظُلُمَاتٍ فِي بَحْرٍ لُّجِّيٍّ يَغْشَاهُ مَوْجٌ مِّن فَوْقِهِ مَوْجٌ مِّن فَوْقِهِ سَحَابٌ ۚ ظُلُمَاتٌ بَعْضُهَا فَوْقَ بَعْضٍ﴾، مبيّناً أن علوم البحار الحديثة بعد ابتكار الغواصات وأجهزة القياس العميقة كشفت حقيقة «الأمواج الداخلية» التي تفصل بين طبقات المياه ذات الكثافات والملوحة المختلفة في أعماق المحيطات، إضافةً إلى امتصاص طيف الضوء تدريجياً مع العمق حتى يسود ظلام دامس تحت مئات الأمتار.\n\nكما يتناول قوله تعالى: ﴿مَرَجَ الْبَحْرَيْنِ يَلْتَقِيَانِ ۝ بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ﴾ في ضوء خصائص الكتل المائية البحرية التي تحتفظ كل منها بدرجة حرارتها وملوحتها وكثافتها عند التقاء البحار بفضل الحواجز الهيدروديناميكية والانتقال التدريجي المتوازن.',
            bodyEn:
              'Prof. Dr. Zaghloul El-Naggar reflects on Surah An-Nur (24:40)—which describes “darknesses within a deep sea covered by waves, upon which are waves, above which are clouds”—noting that modern oceanography, aided by deep submersibles, documented internal underwater waves oscillating along boundaries between water layers of differing density and salinity, as well as the progressive absorption of light wavelengths resulting in total abyssal darkness at depth.\n\nHe likewise discusses Surah Ar-Rahman (55:19–20) regarding distinct marine water bodies meeting yet maintaining characteristic temperature, salinity, and density fronts across transitional zones—inspiring deep contemplation of Allah’s design.',
            keyRulingsAr: [
              'المقصد الأول من آية سورة النور هو ضرب المثل الإيماني للفرق بين نور الهداية وظلمات الضلال.',
              'توافق التصوير القرآني الدقيق مع حقائق علم البحار الحديث يزيد المؤمن إيماناً بصدق الوحي.',
              'يجب عرض المعلومة العلمية بأمانة ودقة دون مبالغة أو تجاوز للثابت في علم المحيطات.',
            ],
            keyRulingsEn: [
              'The primary purpose of Surah An-Nur (24:40) is a spiritual parable contrasting guidance’s light with misguidance.',
              'The remarkable congruence of Quranic imagery with modern oceanography deepens awe in revelation.',
              'Scientific reflections must remain accurate and restrained without overstating empirical findings.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿مَرَجَ الْبَحْرَيْنِ يَلْتَقِيَانِ ۝ بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ﴾',
              translationEn: '“He released the two seas, meeting side by side; between them is a barrier they do not transgress.”',
              sourceAr: 'سورة الرحمن — الآيتان ١٩–٢٠',
              sourceEn: 'Surah Ar-Rahman (55:19–20)',
            },
            sourceCitationAr: 'من آيات الإعجاز العلمي: الأرض والبحار في القرآن — د. زغلول النجار',
            sourceCitationEn: 'Scientific Signs: Earth & Oceans in the Quran — Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'عرضٌ منضبط يحترم السياق البلاغي والهدايتي للآيات إلى جانب الحقائق العلمية الثابتة.',
            azharVerificationNoteEn: 'Balanced presentation honoring rhetorical guidance alongside verified oceanographic facts.',
            keywords: ['البحار', 'الأمواج الداخلية', 'البرزخ', 'علم المحيطات', 'سورة النور'],
          },
        ],
      },
      {
        id: 'naggar-v2',
        number: 2,
        classification: 'science-miracles',
        title: loc8(
          'المجلد الثاني: الآيات الفلكية والكونية وإتقان خلق السماوات',
          'Volume 2: Cosmic & Astronomical Signs in the Holy Quran',
          'Volume 2 : Signes cosmiques et astronomiques dans le Coran',
          'Deel 2: Kosmische en astronomische tekenen in de Koran',
          'Band 2: Kosmische und astronomische Zeichen im Koran',
          '2. Cilt: Kur’an’da Astronomi ve Kâinat Ayetleri',
          'Jilid 2: Ayat-Ayat Astronomi & Alam Semesta dalam Al-Qur’an',
          'Volume 2: Segni cosmici e astronomici nel Sacro Corano'
        ),
        subtitle: loc8(
          'اتساع الكون، وحركة الأجرام في أفلاكها، وتعاقب الليل والنهار',
          'Cosmic expansion, celestial orbits, and the precision of day and night',
          'Expansion cosmique, orbites célestes et alternance du jour et de la nuit',
          'Kosmische uitdijing, hemelbanen en de afwisseling van dag en nacht',
          'Kosmische Ausdehnung, Himmelsbahnen und Wechsel von Tag und Nacht',
          'Evrenin genişlemesi, yörüngeler ve gece-gündüz düzeni',
          'Perluasan alam semesta, orbit benda langit, dan pergantian siang malam',
          'Espansione cosmica, orbite celesti e alternanza di giorno e notte'
        ),
        chapters: [
          {
            id: 'naggar-v2-c1',
            category: 'science-miracles',
            title: loc8(
              '﴿وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ﴾: التأمّل في عظمة الكون واتساعه',
              '“And Indeed We Are Its Expander”: Reflecting on Cosmic Vastness',
              '« Et Nous l’étendons constamment » : méditation sur l’immensité cosmique',
              '“En Wij breiden haar voortdurend uit”: bezinning op de kosmische uitgestrektheid',
              '„Und Wir weiten ihn beständig aus“: Betrachtung der kosmischen Weite',
              '“Göğü Kudretimizle Biz Kurduk ve Şüphesiz Biz Genişleticiyiz”: Evrenin Genişlemesi',
              '“Dan Sungguh Kami Meluaskannya”: Tadabbur Keagungan Alam Semesta',
              '“E invero Noi lo espandiamo”: meditazione sulla vastità del cosmo'
            ),
            summary: loc8(
              'قراءة علمية وإيمانية في آيات نشأة الكون وتوسّعه المستمر، وكيف يُثمر الفلك الحديث خشوعاً وإجلالاً للخالق.',
              'A faith-enriching reflection on verses describing cosmic creation and ongoing expansion, showing how modern cosmology inspires reverence for Allah.',
              'Réflexion scientifique et spirituelle sur la création et l’expansion continue de l’univers.',
              'Wetenschappelijke en spirituele beschouwing van schepping en uitdijing van het heelal.',
              'Wissenschaftliche und geistliche Betrachtung der Schöpfung und Ausdehnung des Universums.',
              'Evrenin yaratılışı ve genişlemesi üzerine hem tefsir geleneğini hem modern astronomiyi gözeten inceleme.',
              'Kajian ilmiah dan keimanan tentang penciptaan serta perluasan alam semesta dalam Al-Qur’an.',
              'Riflessione scientifica e spirituale sulla creazione e l’espansione continua dell’universo.'
            ),
            bodyAr:
              'يتأمّل الدكتور زغلول النجار في قوله تعالى: ﴿وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ﴾، فيُشير أولاً إلى دلالاتها اللغوية الواسعة التي ذكرها المفسّرون القدامى (السعة في الخلق والقدرة والرزق)، ثم يقف عند دلالتها الباهرة في ضوء علم الفلك الحديث الذي رصد تباعد المجرات واتساع نسيج الكون المستمر منذ القرن العشرين.\n\nويؤكّد أن هذا الاتساع الهائل للكون الذي يضم مليارات المجرات يردّ على دعاوى الصدفة العمياء، ويُرسّخ أن للكون بدايةً مخلوقةً وصانعاً قديراً حكيماً يمسك السماوات والأرض أن تزولا.',
            bodyEn:
              'Reflecting on Surah Adh-Dhariyat (51:47), Prof. Dr. Zaghloul El-Naggar first honors the rich linguistic meanings noted by classical exegetes—vastness of creation, power, and provision—before highlighting how 20th-century observational astronomy confirmed the ongoing expansion of space and receding galaxies.\n\nSuch staggering scale across billions of galaxies refutes blind chance, reinforcing that the cosmos has a created beginning sustained by an All-Powerful, All-Wise Creator.',
            keyRulingsAr: [
              'الجمع بين ما قرّره المفسّرون الأوائل في اللغة العربية وبين ما يفتح الله به من معارف كونية حديثة هو المنهج الأسلم.',
              'للخالق سبحانه مطلق القدرة في بدء الخلق وإعادته: ﴿كَمَا بَدَأْنَا أَوَّلَ خَلْقٍ نُّعِيدُهُ﴾.',
              'النظر في السماء والنجوم والمجرات عبادةُ تفكّرٍ تقود إلى التواضع واليقين.',
            ],
            keyRulingsEn: [
              'Honoring classical Arabic exegesis alongside confirmed modern observations is the soundest approach.',
              'The Creator who initiated the cosmos with precision holds absolute power to resurrect and renew it.',
              'Contemplating the heavens and galaxies is an act of reflection nurturing humility and certainty.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ﴾',
              translationEn: '“And the heaven We constructed with might, and indeed We are its expander.”',
              sourceAr: 'سورة الذاريات — الآية ٤٧',
              sourceEn: 'Surah Adh-Dhariyat (51:47)',
            },
            sourceCitationAr: 'السماء في القرآن الكريم — الأستاذ الدكتور زغلول النجار',
            sourceCitationEn: 'The Heavens in the Holy Quran — Prof. Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'متسق مع عقيدة التوحيد وخلق الكون ومع ضوابط الإشارة العلمية في الأزهر الشريف.',
            azharVerificationNoteEn: 'Aligned with Sunni theology of creation and Al-Azhar standards for cosmic reflection.',
            keywords: ['اتساع الكون', 'الفلك', 'السماء', 'الذاريات', 'الآيات الكونية'],
          },
          {
            id: 'naggar-v2-c2',
            category: 'science-miracles',
            title: loc8(
              '﴿وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ﴾: دقة المدارات الشمسية والقمرية وتعاقب الليل والنهار',
              '“Each Floating in an Orbit”: Celestial Precision & Day-Night Cycles',
              '« Chacun vogue dans son orbite » : précision céleste et alternance jour-nuit',
              '“Elk zweeft in zijn eigen baan”: hemelse precisie en dag-nachtcyclus',
              '„Jeder schwebt in seiner Umlaufbahn“: Himmelspräzision und Tag-Nacht-Wechsel',
              '“Her Biri Bir Yörüngede Yüzer”: Gök Cisimlerinin Hassas Hareketi',
              '“Masing-Masing Beredar pada Garis Edarnya”: Ketelitian Orbit Benda Langit',
              '“Ognuno naviga nella propria orbita”: precisione celeste e cicli di giorno e notte'
            ),
            summary: loc8(
              'بيان الدقة الكونية في حركة الأرض والقمر والشمس في مداراتها المحسوبة، وفضل تسخيرها لحساب المواقيت والحياة.',
              'Explains the astonishing precision of planetary, lunar, and solar orbits and how Allah subjected these cycles to sustain life and measure time.',
              'Explique la précision des orbites célestes et leur rôle pour la vie et le calcul du temps.',
              'Legt de precisie van hemelbanen uit en hoe zij het leven en de tijdrekening mogelijk maken.',
              'Erklärt die Präzision der Umlaufbahnen und ihre Bedeutung für Leben und Zeitrechnung.',
              'Güneş, Ay ve Dünya’nın hesaplı yörüngelerinin hayata ve vakit tayinine hizmetini açıklar.',
              'Menguraikan ketelitian orbit matahari, bulan, dan bumi sebagai penopang kehidupan dan penentu waktu.',
              'Spiega la precisione delle orbite celesti e il loro servizio per la vita e la misura del tempo.'
            ),
            bodyAr:
              'يُبرز الدكتور زغلول النجار الإحكام الرياضي والفيزيائي المذهل في قوله تعالى: ﴿الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ﴾ و﴿وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ﴾؛ فالأرض تدور حول محورها بانتظامٍ يُنشئ الليل والنهار، وتدور حول الشمس بزاوية ميلٍ دقيقةٍ تُولّد الفصول الأربعة، والشمس نفسها تجري مع مجموعتها الشمسية في مدارها المجري، والقمر يدور بمنازل منضبطة تُضبط بها الشهور والمواقيت والمدّ والجزر.\n\nوهذا النظام المحكم يورث في قلب المؤمن شكر الله على تسخير الكون، ويُذكّره بأن الحياة الإنسانية والأخلاقية أولى بالانضباط والنظام والاستقامة.',
            bodyEn:
              'Dr. Zaghloul El-Naggar highlights the breathtaking mathematical harmony captured in “The sun and the moon move by precise calculation” (55:5) and “Each floats in its own orbit” (36:40). Earth’s axial rotation brings balanced night and day; its precise axial tilt generates the four seasons; the Sun itself travels along its galactic orbit; and the Moon’s phases regulate calendars and ocean tides.\n\nContemplating such order inspires gratitude for Allah’s design and reminds believers to live with discipline, balance, and purpose.',
            keyRulingsAr: [
              'النظام الفلكي الدقيق آيةٌ باهرة على وحدانية الله وعلمه المحيط وحكمته.',
              'تسخير الشمس والقمر أساسٌ لمعرفة مواقيت الصلاة والصيام والحج والسنين والحساب.',
              'التأمّل في تعاقب الليل والنهار يُعين على حفظ الوقت واغتنام العمر في الطاعة والعلم.',
            ],
            keyRulingsEn: [
              'Astronomical precision is a clear sign of Allah’s Oneness, knowledge, and wisdom.',
              'Subjection of the sun and moon enables measuring prayer times, fasting, Hajj, and calendars.',
              'Reflecting on the cycle of night and day teaches stewardship of time and purposeful living.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿لَا الشَّمْسُ يَنبَغِي لَهَا أَن تُدْرِكَ الْقَمَرَ وَلَا اللَّيْلُ سَابِقُ النَّهَارِ ۚ وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ﴾',
              translationEn: '“It is not allowable for the sun to reach the moon, nor does the night overtake the day; and each floats in an orbit.”',
              sourceAr: 'سورة يس — الآية ٤٠',
              sourceEn: 'Surah Ya-Sin (36:40)',
            },
            sourceCitationAr: 'تفسير الآيات الكونية في القرآن الكريم — د. زغلول النجار',
            sourceCitationEn: 'Commentary on Cosmic Verses in the Holy Quran — Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'تأمل علمي إيماني منضبط بالحقائق الفلكية القطعية واللغة العربية السليمة.',
            azharVerificationNoteEn: 'Disciplined reflection grounded in established astronomy and sound Arabic linguistics.',
            keywords: ['المدارات', 'الفلك', 'الشمس والقمر', 'سورة يس', 'الليل والنهار'],
          },
        ],
      },
      {
        id: 'naggar-v3',
        number: 3,
        classification: 'science-miracles',
        title: loc8(
          'المجلد الثالث: الإشارات العلمية في السنّة الصحيحة وضوابط التفسير العلمي',
          'Volume 3: Scientific Reflections in Sahih Sunnah & Azhari Safeguards',
          'Volume 3 : Signes dans la Sunna authentique et garde-fous d’Al-Azhar',
          'Deel 3: Wetenschappelijke reflecties in de Sahih Soenna & Al-Azhar-regels',
          'Band 3: Wissenschaftliche Hinweise in der Sahih-Sunna & Al-Azhar-Regeln',
          '3. Cilt: Sahih Sünnette Bilimsel İşaretler ve İlmî Tefsir Ölçüleri',
          'Jilid 3: Isyarat Ilmiah dalam Sunnah Sahih & Kaidah Tafsir Ilmi Al-Azhar',
          'Volume 3: Riflessioni scientifiche nella Sunna autentica e criteri di Al-Azhar'
        ),
        subtitle: loc8(
          'الهدي النبوي في الوقاية والصحة، وقواعد الأزهر الذهبية في الإعجاز العلمي',
          'Prophetic preventive wisdom and Al-Azhar’s golden rules for scientific Tafsir',
          'Sagesse prophétique préventive et règles d’or d’Al-Azhar pour le Tafsîr scientifique',
          'Profetische preventieve wijsheid en gouden Al-Azhar-regels voor wetenschappelijke tafsier',
          'Prophetische Prävention und goldene Al-Azhar-Regeln für wissenschaftliche Exegese',
          'Nebevî koruyucu sağlık ilkeleri ve bilimsel tefsirde El-Ezher’in altın kuralları',
          'Hikmah preventif nabawi dan kaidah emas Al-Azhar dalam tafsir ilmiah',
          'Saggezza preventiva profetica e regole d’oro di Al-Azhar per l’esegesi scientifica'
        ),
        chapters: [
          {
            id: 'naggar-v3-c1',
            category: 'science-miracles',
            title: loc8(
              'الضوابط الذهبية للأزهر الشريف في التعامل مع الإعجاز العلمي',
              'Al-Azhar’s Golden Safeguards for Scientific Reflections on the Quran',
              'Les règles d’or d’Al-Azhar pour l’approche scientifique du Coran',
              'De gouden Al-Azhar-regels voor wetenschappelijke reflectie op de Koran',
              'Die goldenen Al-Azhar-Regeln für wissenschaftliche Koranbetrachtung',
              'Kur’an’ın Bilimsel Tefsirinde El-Ezher’in Altın Kuralları',
              'Kaidah Emas Al-Azhar dalam Mengkaji Isyarat Ilmiah Al-Qur’an',
              'Le regole d’oro di Al-Azhar per la riflessione scientifica sul Corano'
            ),
            summary: loc8(
              'القواعد العلمية والشرعية التي صاغها الدكتور زغلول النجار وعلماء الأزهر لحماية النص القرآني من التكلّف أو الربط بالنظريات المتغيّرة.',
              'The rigorous scholarly rules endorsed by Dr. El-Naggar and Al-Azhar protecting the Quran from forced interpretations or transient scientific hypotheses.',
              'Les règles rigoureuses protégeant le Coran contre les interprétations forcées et les théories changeantes.',
              'De strenge regels die de Koran beschermen tegen geforceerde uitleg en veranderlijke hypotheses.',
              'Die strengen Regeln zum Schutz des Korans vor gezwungenen Deutungen und wandelbaren Hypothesen.',
              'Kur’an’ı zorlama yorumlardan ve değişken teorilerden koruyan bilimsel tefsir ilkeleri.',
              'Kaidah ketat untuk menjaga Al-Qur’an dari penafsiran dipaksakan maupun teori ilmiah yang belum pasti.',
              'Le regole rigorose che tutelano il Corano da forzature e ipotesi scientifiche mutevoli.'
            ),
            bodyAr:
              'يُرسّخ الدكتور زغلول النجار في كتابه المنهجي «قضية الإعجاز العلمي وضوابط التعامل معها» قواعد صارمةً تتطابق مع منهج الأزهر الشريف ومجمع البحوث الإسلامية، أهمها:\n\n١. القرآن الكريم كتابُ هدايةٍ وعقيدةٍ وتشريعٍ وأخلاقٍ أولاً، وليس كتابَ فيزياء أو أحياء مدرسياً.\n٢. لا يُربط النص القرآني أو الحديثي إلا بالحقائق العلمية القطعية الثابتة بالمشاهدة والتجربة المتكررة، لا بالنظريات والفرضيات الظنية القابلة للتغيير.\n٣. الالتزام التام بقواعد اللغة العربية والسياق القرآني وأقوال المفسّرين المعتبرين دون تكلّفٍ أو تعسّف.\n٤. لا يُستدلّ إلا بما صحّ ثبوته من الأحاديث النبوية عند علماء الحديث، ويُستبعد كل حديث ضعيف أو موضوع.',
            bodyEn:
              'In his methodological treatise on scientific Tafsir, Prof. Dr. Zaghloul El-Naggar codifies strict safeguards matching Al-Azhar and the Islamic Research Academy:\n\n1. The Quran is primarily a Book of Guidance, creed, ethics, and law—not a technical science textbook.\n2. Quranic verses may be reflected upon only alongside thoroughly verified, observational scientific facts—never transient hypotheses or speculative theories.\n3. Strict fidelity to classical Arabic linguistics, Surah context, and sound exegetical scholarship is mandatory; forced readings are forbidden.\n4. Only rigorously authenticated Sahih Hadiths may be cited, excluding weak or fabricated narrations.',
            keyRulingsAr: [
              'لا يجوز تحميل الآيات القرآنية نظريات علمية ظنية قابلة للتعديل أو النقض.',
              'احترام السياق اللغوي العربي ومقصد الهداية في الآية شرط لازم لكل تأمّل علمي.',
              'التحقق من صحة الحديث النبوي شرط سابق على أي بحث في إشاراته العلمية أو الطبية.',
            ],
            keyRulingsEn: [
              'Never tie Quranic verses to unverified hypotheses or changing scientific models.',
              'Respecting Arabic linguistics and the verse’s spiritual context is mandatory.',
              'Authenticating any Hadith precedes every scientific or medical reflection upon it.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾',
              translationEn: '“We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth.”',
              sourceAr: 'سورة فصلت — الآية ٥٣',
              sourceEn: 'Surah Fussilat (41:53)',
            },
            sourceCitationAr: 'قضية الإعجاز العلمي للقرآن وضوابط التعامل معها — د. زغلول النجار',
            sourceCitationEn: 'Principles & Safeguards of Scientific Tafsir — Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'تُطابق هذه الضوابط الأربعة المنهج الرسمي لمجمع البحوث الإسلامية بالأزهر الشريف.',
            azharVerificationNoteEn: 'These four safeguards align directly with the official methodology of Al-Azhar’s Islamic Research Academy.',
            keywords: ['ضوابط التفسير العلمي', 'الإعجاز العلمي', 'الأزهر الشريف', 'الحقائق العلمية', 'الآفاق'],
          },
          {
            id: 'naggar-v3-c2',
            category: 'science-miracles',
            title: loc8(
              'الهدي النبوي في الوقاية من الأوبئة والتداوي والنظافة',
              'Prophetic Wisdom in Quarantine, Preventive Health & Seeking Medicine',
              'Sagesse prophétique en quarantaine, hygiène et recours à la médecine',
              'Profetische wijsheid in quarantaine, hygiëne en medische behandeling',
              'Prophetische Weisheit zu Quarantäne, Hygiene und medizinischer Behandlung',
              'Sahih Sünnette Karantina, Koruyucu Sağlık ve Tedavi İlkeleri',
              'Petunjuk Nabi tentang Karantina Wabah, Kebersihan & Berobat',
              'Saggezza profetica su quarantena, igiene preventiva e ricorso alla medicina'
            ),
            summary: loc8(
              'تأصيلٌ من الصحيحين لسبق الإسلام في إرساء الحجر الصحي الوقائي، والأمر بالتداوي المشروع، وتكريم مهنة الطب.',
              'Highlights Sahih Bukhari and Muslim narrations establishing preventive quarantine, encouraging medical treatment, and honoring healthcare.',
              'Met en lumière les hadiths authentiques fondant la quarantaine préventive et le recours aux soins médicaux.',
              'Belicht authentieke hadiths die preventieve quarantaine en medische behandeling aanmoedigen.',
              'Hebt authentische Hadithe zu präventiver Quarantäne und medizinischer Behandlung hervor.',
              'Sahih hadislerde koruyucu karantina, temizlik ve meşru tedavi emrini ilmî çerçevede inceler.',
              'Mengulas hadis sahih tentang prinsip karantina wabah, kebersihan diri, dan anjuran berobat medis.',
              'Illustra gli hadith autentici sulla quarantena preventiva, l’igiene e il ricorso alle cure mediche.'
            ),
            bodyAr:
              'يستعرض الدكتور زغلول النجار في موسوعته حول الإشارات العلمية في السنّة الصحيحة سبق الهدي النبوي قبل أكثر من أربعة عشر قرناً إلى تأسيس قواعد الطب الوقائي؛ ففي الصحيحين أرسى النبي ﷺ مبدأ الحجر الصحي الكامل عند ظهور الطاعون والأوبئة بمنع الدخول إلى الأرض الموبوءة أو الخروج منها، حمايةً للنفوس ومنعاً لانتقال العدوى.\n\nكما أمر ﷺ بالتداوي المشروع والبحث عن العلاج، وربط بين الطهارة والنظافة اليومية وبين العبادة، مما يؤكّد أن الأخذ بالطب الحديث والوقاية العلمية من صميم التوكّل الصحيح وطاعة الله ورسوله.',
            bodyEn:
              'In his volumes on scientific reflections in authentic Sunnah, Dr. Zaghloul El-Naggar highlights how Prophetic guidance established core principles of preventive medicine over fourteen centuries ago. Recorded in Sahih al-Bukhari and Sahih Muslim, the Prophet ﷺ instituted full quarantine during plagues—forbidding travel into or out of an afflicted region to protect human life and curb contagion.\n\nHe likewise urged believers to seek lawful medical treatment and linked daily hygiene with worship—confirming that consulting qualified physicians and following evidence-based healthcare is an integral part of authentic Tawakkul.',
            keyRulingsAr: [
              'التداوي ومراجعة الأطباء المختصين والالتزام بالإجراءات الوقائية أمرٌ مشروع لا ينافي التوكّل على الله.',
              'الحجر الصحي عند الأوبئة مبدأ نبوي صحيح يحقق مقصد الشرع في حفظ النفس.',
              'النظافة البدنية والبيئية والطهارة اليومية من صميم تعاليم الإسلام والسنّة الصحيحة.',
            ],
            keyRulingsEn: [
              'Seeking qualified medical treatment and following preventive care fully harmonizes with trust in Allah.',
              'Quarantine during outbreaks is an authentic Prophetic principle fulfilling the Sharia goal of preserving life.',
              'Personal and environmental hygiene are deeply rooted in Islamic teachings and authentic Sunnah.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِذَا سَمِعْتُمْ بِالطَّاعُونِ بِأَرْضٍ فَلَا تَدْخُلُوهَا، وَإِذَا وَقَعَ بِأَرْضٍ وَأَنْتُمْ بِهَا فَلَا تَخْرُجُوا مِنْهَا.»',
              translationEn: '“If you hear of a plague in a land, do not enter it; and if it breaks out in a land while you are in it, do not leave it.”',
              sourceAr: 'صحيح البخاري (٥٧٢٨) وصحيح مسلم (٢٢١٨)',
              sourceEn: 'Sahih al-Bukhari (5728) & Sahih Muslim (2218)',
            },
            sourceCitationAr: 'من آيات الإعجاز العلمي في السنّة النبوية — الأستاذ الدكتور زغلول النجار',
            sourceCitationEn: 'Scientific Reflections in the Prophetic Sunnah — Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'مبنيّ على حديث متفق عليه في الصحيحين ومقرر في فتاوى الأزهر ودار الإفتاء حول التداوي والوقاية.',
            azharVerificationNoteEn: 'Grounded in agreed-upon Sahih Hadith and Al-Azhar / Dar al-Ifta rulings on medicine and public health.',
            keywords: ['الحجر الصحي', 'الطب الوقائي', 'التداوي', 'السنّة الصحيحة', 'النظافة'],
          },
        ],
      },
      {
        id: 'naggar-v4',
        number: 4,
        classification: 'science-miracles',
        title: loc8(
          'المجلد الرابع: الإعجاز العلمي في المعادن والأرض والحيوان والسنّة النبوية',
          'Volume 4: Scientific Signs in Iron, Paleoclimate, Living Creatures & Sahih Sunnah',
          'Volume 4 : Signes scientifiques dans le fer, le paléoclimat, le vivant et la Sunna',
          'Deel 4: Wetenschappelijke tekenen in ijzer, paleoklimaat, de natuur en de Soenna',
          'Band 4: Wissenschaftliche Zeichen in Eisen, Paläoklima, Natur und Sahih-Sunna',
          '4. Cilt: Demir, Paleoklima, Canlılar ve Sahih Sünnette Bilimsel İşaretler',
          'Jilid 4: Isyarat Ilmiah tentang Besi, Paleoklimat, Makhluk Hidup & Sunnah Sahih',
          'Volume 4: Segni scientifici nel ferro, paleoclima, creature viventi e Sunna autentica'
        ),
        subtitle: loc8(
          'توسعة منهجية من سلسلة «الأرض والحيوان في القرآن» و«الإعجاز العلمي في السنّة النبوية» بضوابط الأزهر الشريف',
          'Expanded dossier from Dr. El-Naggar’s Geology, Zoology & Sahih Sunnah series under Al-Azhar standards',
          'Dossier enrichi issu des ouvrages de géologie, zoologie et Sunna du Prof. El-Naggar selon Al-Azhar',
          'Uitgebreid dossier uit de geologie-, zoölogie- en Soenna-reeks van Prof. El-Naggar onder Al-Azhar-normen',
          'Erweitertes Dossier aus Prof. El-Naggars Geologie-, Zoologie- und Sunna-Reihe nach Al-Azhar-Standard',
          'Prof. Dr. Neccâr’ın Jeoloji, Zooloji ve Sahih Sünnet serisinden El-Ezher ölçülü genişletilmiş cilt',
          'Jilid perluasan dari seri Geologi, Zoologi & Sunnah Sahih Prof. El-Naggar sesuai standar Al-Azhar',
          'Dossier ampliato dalla collana di geologia, zoologia e Sunna del Prof. El-Naggar secondo Al-Azhar'
        ),
        chapters: [
          {
            id: 'naggar-v4-c1',
            category: 'science-miracles',
            title: loc8(
              '«وَأَنزَلْنَا الْحَدِيدَ» وعودة أرض العرب مروجاً وأنهاراً',
              '“We Sent Down Iron” & Arabia’s Ancient Rivers in Sahih Muslim',
              '« Nous avons fait descendre le fer » et les anciens fleuves d’Arabie',
              '“Wij zonden ijzer neer” & de oude rivieren van Arabië in Sahih Moeslim',
              '„Wir sandten das Eisen herab“ & Arabiens einstige Flüsse in Sahih Muslim',
              '“Demiri İndirdik” Ayeti ve Sahih Müslim’de Arap Yarımadası’nın Nehirleri',
              '“Kami Turunkan Besi” & Sungai-Sungai Kuno Jazirah Arab dalam Sahih Muslim',
              '“Abbiamo fatto scendere il ferro” e gli antichi fiumi d’Arabia in Sahih Muslim'
            ),
            summary: loc8(
              'قراءة جيولوجية وفلكية منضبطة في دلالة إنزال الحديد من النجوم العملاقة، وما أثبتته صور الأقمار الصناعية حول أنهار الجزيرة العربية المطمورة تحت الرمال.',
              'A disciplined geological and astrophysical reflection on iron’s stellar origin and satellite paleohydrology confirming buried riverbeds beneath the Arabian desert.',
              'Réflexion géologique et astrophysique sur l’origine stellaire du fer et les anciens lits fluviaux sous le désert arabique.',
              'Geologische en astrofysische reflectie op de stellaire oorsprong van ijzer en oude rivierbeddingen onder de Arabische woestijn.',
              'Geologische und astrophysikalische Betrachtung zur stellaren Herkunft des Eisens und verschütteten Flussbetten unter Arabien.',
              'Demirin kozmik kökeni ile Arap Yarımadası kumlarının altındaki eski nehir yataklarına dair ilmî inceleme.',
              'Refleksi geologis dan astrofisika tentang asal-usul besi serta bekas aliran sungai kuno di bawah gurun Arab.',
              'Riflessione geologica e astrofisica sull’origine stellare del ferro e sugli antichi letti fluviali sotto il deserto arabico.'
            ),
            bodyAr:
              'يقف الدكتور زغلول النجار في سلسلته «الأرض في القرآن الكريم» و«الإعجاز العلمي في السنّة النبوية» أمام حقيقتين علميتين قطعيّتين يجمعهما التوافق اللافت مع دقة التعبير الشرعي:\n\nأولاً: قوله تعالى: ﴿وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ﴾؛ إذ أثبتت الفيزياء الفلكية الحديثة أن نواة الحديد لا تتخلّق داخل الأرض بل ولا في قلب شمسنا، وإنما تتكوّن في قلوب النجوم العملاقة فائقة الكتلة ثم تُقذف في الفضاء عبر انفجارات السوبرنوفا لتُشكّل مع السديم والنيازك لبّ الأرض وقشرتها، مع ملاحظة الأمانة التفسيرية أن «الإنزال» في العربية يشمل كذلك الإنعام والتيسير كما قرّر المفسرون.\n\nثانياً: نبوءة الصحيح في قول النبي ﷺ: «لا تقوم الساعة حتى تعود أرض العرب مروجاً وأنهاراً» (صحيح مسلم)؛ وكلمة «تعود» تثبت أنها كانت كذلك في ماضيها السحيق، وهو ما أكّدته صور الرادار الفضائي والحفريات الجيولوجية لظاهرة «الجزيرة العربية الخضراء» وبحيراتها وأنهارها المطمورة تحت رمال الربع الخالي.',
            bodyEn:
              'In his geological and Sunnah works, Prof. Dr. Zaghloul El-Naggar examines two settled scientific discoveries whose precision resonates remarkably with scriptural phrasing:\n\nFirst, Surah al-Hadid (57:25) states: “And We sent down iron, wherein is great military might and benefits for the people.” Modern astrophysics confirms that iron nuclei cannot fuse within Earth or even inside our Sun; they are forged inside massive stars and dispersed by supernovae into the primordial solar nebula and meteorites that formed Earth’s core and crust—while faithfully noting classical Tafsir that “anzalna” also conveys bestowing a blessing.\n\nSecond, Sahih Muslim records the Prophet’s ﷺ statement: “The Hour will not be established until the land of Arabia returns to being meadows and rivers.” The verb “returns” affirms a lush prehistoric past—now confirmed by orbital radar mapping and paleoclimate fossils of “Green Arabia” beneath the sands.',
            keyRulingsAr: [
              'الجمع بين المعنى اللغوي المعتبر عند المفسرين وبين الحقيقة العلمية القطعية يعظّم التدبّر دون تكلّف.',
              'دقة الفعل النبوي «تعود» في صحيح مسلم تشير إلى تاريخ مناخي سابق لجزيرة العرب أثبته علم الجيولوجيا الحديث.',
              'الاستشهاد بالحديث الصحيح وحده هو القاعدة الحاكمة في كل مبحث علمي في السنّة.',
            ],
            keyRulingsEn: [
              'Honoring classical Arabic exegesis alongside settled scientific facts deepens reflection without forced readings.',
              'The Sahih Muslim verb “returns” aligns with paleohydrological proof of ancient rivers beneath the Arabian Peninsula.',
              'Relying strictly on authenticated Sahih Hadith is the governing rule for every scientific Sunnah study.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«لَا تَقُومُ السَّاعَةُ حَتَّى تَعُودَ أَرْضُ الْعَرَبِ مُرُوجًا وَأَنْهَارًا.»',
              translationEn: '“The Hour will not be established until the land of Arabia returns to being meadows and rivers.”',
              sourceAr: 'صحيح مسلم (١٥٧) — مع سورة الحديد (٥٧: ٢٥)',
              sourceEn: 'Sahih Muslim (157) — alongside Surah Al-Hadid (57:25)',
            },
            sourceCitationAr: 'الأرض في القرآن الكريم ومن آيات الإعجاز العلمي في السنّة — د. زغلول النجار',
            sourceCitationEn: 'Earth in the Quran & Scientific Signs in the Sunnah — Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'مبنيّ على حديث صحيح في صحيح مسلم وحقائق فلكية وجيولوجية قطعية وفق ضوابط الأزهر الشريف.',
            azharVerificationNoteEn: 'Grounded in Sahih Muslim and settled astrophysical and paleoclimatic facts under Al-Azhar safeguards.',
            keywords: ['إنزال الحديد', 'الحديد', 'أرض العرب مروجاً وأنهاراً', 'الجزيرة العربية الخضراء', 'الربع الخالي', 'زغلول النجار'],
          },
          {
            id: 'naggar-v4-c2',
            category: 'science-miracles',
            title: loc8(
              '«ثلاثمائة وستون مفصلاً» وعالم النمل والنحل في القرآن والسنّة',
              '360 Human Joints & the Social Intelligence of Ants & Bees',
              'Les 360 articulations humaines et l’intelligence sociale des fourmis et abeilles',
              '360 menselijke gewrichten & het sociale systeem van mieren en bijen',
              '360 menschliche Gelenke & die Sozialsysteme von Ameisen und Bienen',
              '360 İnsan Eklemi ile Kur’an’da Karınca ve Arıların İletişim Dünyası',
              '360 Sendi Manusia & Sistem Komunikasi Semut dan Lebah dalam Wahyu',
              'Le 360 articolazioni umane e i sistemi sociali di formiche e api'
            ),
            summary: loc8(
              'تأمّل في دقة العدد النبوي لمفاصل الإنسان في صحيح مسلم، وتنظيم ممالك النمل والنحل ونداء النملة التحذيري في سورة النمل.',
              'Explores Sahih Muslim’s precise 360-joint narration alongside entomological discoveries of chemical-acoustic ant alarms and female worker bees.',
              'Examine le hadith des 360 articulations et les découvertes entomologiques sur les fourmis et les abeilles ouvrières.',
              'Onderzoekt de hadith over 360 gewrichten en moderne entomologie rond mierencommunicatie en werkbijen.',
              'Betrachtet den Hadith über 360 Gelenke sowie entomologische Erkenntnisse zu Ameisenkommunikation und Arbeitsbienen.',
              'Sahih Müslim’deki 360 eklem hadisi ile karıncaların uyarı iletişimi ve işçi arıların görev paylaşımını ele alır.',
              'Mengkaji hadis 360 sendi dalam Sahih Muslim serta temuan entomologi tentang komunikasi semut dan lebah pekerja.',
              'Esamina l’hadith delle 360 articolazioni e le scoperte entomologiche su formiche e api operaie.'
            ),
            bodyAr:
              'يعرض الدكتور زغلول النجار في كتابه «الحيوان في القرآن» ومباحثه في السنّة النبوية الصحيحة نماذج مشرقة من دقة الوصف في عالم الأحياء والتشريح:\n\n١. في صحيح مسلم عن أم المؤمنين عائشة رضي الله عنها أن النبي ﷺ قال: «إِنَّهُ خُلِقَ كُلُّ إِنْسَانٍ مِنْ بَنِي آدَمَ عَلَى سِتِّينَ وَثَلَاثِمِائَةِ مَفْصِلٍ»؛ وهو عدد يتطابق بدقة مدهشة مع إحصاء التشريح الحديث لمجموع المفاصل الزليلية والليفية والغضروفية في الهيكل العظمي البشري (الجمجمة والعمود الفقري والقفص الصدري والأطراف)، وقد ساقه النبي ﷺ ليربط نعمة سلامة الجسد بالشكر العملي والصدقة اليومية.\n\n٢. وفي عالم الحشرات كشف علم الحشرات الحديث أن النمل يتواصل عبر لغة كيميائية (الفيرومونات) وإشارات صوتية ولمسية دقيقة لتحذير المستعمرة من الخطر، وأن النحلة العاملة التي تبني الشمع وتجمع الرحيق وتنتج العسل هي «الأنثى»، وهو ما جاءت به صيغة التأنيث القرآنية الدقيقة في سورة النحل: ﴿اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا ... ثُمَّ كُلِي مِن كُلِّ الثَّمَرَاتِ﴾.',
            bodyEn:
              'In his zoological and Prophetic-Sunnah volumes, Prof. Dr. Zaghloul El-Naggar illuminates remarkable biological precision in both Hadith and Quran:\n\n1. Sahih Muslim (#1007) narrates from Aisha (RA) that the Prophet ﷺ said: “Every human being of the children of Adam has been created with three hundred and sixty joints.” Modern anatomical inventories counting synovial, fibrous, and cartilaginous articulations across the skull, spine, ribcage, and limbs arrive at ~360 joints—cited by the Prophet ﷺ to inspire daily gratitude and charity.\n\n2. In entomology, researchers discovered that ants alert colonies through sophisticated chemical pheromones and acoustic stridulation, while female worker bees exclusively construct hives, forage, and produce honey—matching the exact feminine Arabic imperatives in Surah al-Nahl (16:68–69).',
            keyRulingsAr: [
              'ذكر المفاصل الثلاثمائة والستين في الحديث يربط العلم التشريحي بواجب شكر الله بالصدقة والذكر والعمل الصالح.',
              'الدقة اللغوية القرآنية في التأنيث (قَالَتْ نَمْلَةٌ / اتَّخِذِي / كُلِي) تلتقي مع حقائق علم الحشرات الحديث.',
              'النظر في مخلوقات الله من أعظم أبواب تعظيم الخالق وتسبيحه.',
            ],
            keyRulingsEn: [
              'The 360-joint Hadith turns anatomical awareness into daily gratitude through kindness, charity, and remembrance.',
              'Quranic feminine Arabic forms for worker bees and the warning ant harmonize with settled entomology.',
              'Contemplating living creatures strengthens awe and gratitude toward the Creator.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِنَّهُ خُلِقَ كُلُّ إِنْسَانٍ مِنْ بَنِي آدَمَ عَلَى سِتِّينَ وَثَلَاثِمِائَةِ مَفْصِلٍ.»',
              translationEn: '“Indeed, every human being among the children of Adam has been created with three hundred and sixty joints.”',
              sourceAr: 'صحيح مسلم (١٠٠٧) — مع سورتي النمل (٢٧: ١٨) والنحل (١٦: ٦٨–٦٩)',
              sourceEn: 'Sahih Muslim (1007) — alongside Surah Al-Naml (27:18) & Al-Nahl (16:68–69)',
            },
            sourceCitationAr: 'الحيوان في القرآن الكريم ومن آيات الإعجاز العلمي في السنّة — د. زغلول النجار',
            sourceCitationEn: 'Animals in the Quran & Scientific Signs in the Sunnah — Dr. Zaghloul El-Naggar',
            azharVerificationNoteAr: 'تأمّل إيماني منضبط بالحديث الصحيح والحقائق التشريحية والبيولوجية الثابتة.',
            azharVerificationNoteEn: 'Faithful reflection grounded in Sahih Muslim and settled anatomical and entomological facts.',
            keywords: ['360 مفصل', 'ثلاثمائة وستون مفصلا', 'النمل', 'النحل', 'تشريح الإنسان', 'زغلول النجار'],
          },
        ],
      },
    ],
  },
];

