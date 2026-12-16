import type { ScholarEncyclopedia } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

/**
 * Grand Scholars Library Expansion (#16–#18):
 * 16. Imam Ibn Qayyim al-Jawziyyah — Complete 4 Flagship Volumes
 *     (Madarij al-Salikin, Tariq al-Hijratayn, Al-Da' wa al-Dawa', Zad al-Ma'ad)
 * 17. Imam al-Tirmidhi & Qadi Iyad — Complete 4 Volumes
 *     (Al-Shama'il al-Muhammadiyyah & Al-Shifa bi-Ta'rif Huquq al-Mustafa)
 * 18. Nadrat al-Na'im fi Makarim Akhlaq al-Rasul al-Karim (12-Volume Landmark Encyclopedia Distilled into 4 Thematic Volumes)
 *
 * Strictly grounded in the Noble Quran, Sahih Sunnah, and mainstream Sunni/Al-Azhar moderation.
 */
export const SCHOLARS_16_18: ScholarEncyclopedia[] = [
  // =========================================================================
  // 16. IMAM IBN QAYYIM AL-JAWZIYYAH
  // =========================================================================
  {
    id: 'ibn-qayyim',
    order: 15,
    monogramAr: 'ق',
    monogramLatin: 'IQ',
    name: loc8(
      'الإمام شمس الدين ابن قيّم الجوزية',
      'Imam Shams al-Din Ibn Qayyim al-Jawziyyah',
      'Imam Shams al-Dîn Ibn Qayyim al-Jawziyyah',
      'Imam Shams al-Din Ibn Qayyim al-Jawziyyah',
      'Imam Schams ad-Din Ibn Qayyim al-Dschauziyya',
      'İmam Şemseddin İbn Kayyim el-Cevziyye',
      'Imam Syamsuddin Ibnul Qayyim Al-Jauziyyah',
      'Imam Shams al-Din Ibn Qayyim al-Jawziyyah',
      'Imam Shams al-Din Ibn Qayyim al-Jawziyyah'
    ),
    shortName: loc8(
      'الإمام ابن القيّم',
      'Imam Ibn al-Qayyim',
      'Imam Ibn al-Qayyim',
      'Imam Ibn al-Qayyim',
      'Imam Ibn al-Qayyim',
      'İbn Kayyim',
      'Imam Ibnul Qayyim',
      'Imam Ibn al-Qayyim',
      'Imam Ibn al-Qayyim'
    ),
    epithet: loc8(
      'طبيب القلوب ومُحرّر منازل السائرين · صاحب «مدارج السالكين» و«طريق الهجرتين» و«الداء والدواء» و«زاد المعاد»',
      'Physician of Hearts · Author of Madarij al-Salikin, Tariq al-Hijratayn, Al-Da’ wa al-Dawa’ & Zad al-Ma’ad',
      'Médecin des cœurs · Auteur de Madârij al-Sâlikîn, Tarîq al-Hijratayn, Al-Dâ’ wa al-Dawâ’ et Zâd al-Ma‘âd',
      'Arts van het hart · Auteur van Madarij al-Salikin, Tariq al-Hijratayn, Al-Da’ wa al-Dawa’ & Zad al-Ma’ad',
      'Arzt der Herzen · Autor von Madaridsch as-Salikin, Tariq al-Hidschratain, Ad-Da’ wa ad-Dawa’ & Zad al-Ma’ad',
      'Kalplerin Tabibi · Medâricü’s-Sâlikîn, Tarîku’l-Hicreteyn, ed-Dâ ve’d-Devâ ve Zâdü’l-Meâd Müellifi',
      'Dokter Hati · Penulis Madarijus Salikin, Thariqul Hijratain, Ad-Da’ wad Dawa’, & Zadul Ma’ad',
      'Medico dei cuori · Autore di Madarij al-Salikin, Tariq al-Hijratayn, Al-Da’ wa al-Dawa’ e Zad al-Ma’ad',
      'Médico de corazones · Autor de Madarij al-Salikin, Tariq al-Hijratayn, Al-Da’ wa al-Dawa’ y Zad al-Ma’ad'
    ),
    eraAr: '٦٩١ – ٧٥١ هـ · ١٢٩٢ – ١٣٥٠ م',
    eraEn: '1292 – 1350 CE · 691 – 751 AH',
    primaryCategory: 'tazkiyah',
    categories: ['tazkiyah', 'hadith-seerah', 'aqidah', 'fiqh'],
    azharAccreditation: loc8(
      'من أعظم أئمة التزكية السنية المنضبطة بالكتاب والسنّة والفقه المقاصدي؛ عُرِف بتحرير أعمال القلوب ومحبّة الله وبردّ كل غلوّ أو شطح إلى ميزان القرآن والسنّة الصحيحة، وكتبه «مدارج السالكين» و«زاد المعاد» من أعمدة المكتبة الإسلامية المعتمدة.',
      'One of the foremost classical masters of Sunni heart-purification strictly anchored in the Quran and Sahih Sunnah—renowned for harmonizing love of Allah, Prophetic guidance, and legal wisdom without excess or mysticism.',
      'L’un des plus grands maîtres classiques de la purification du cœur ancrée dans le Coran et la Sunna authentique.',
      'Een van de grootste klassieke meesters in hartenzuivering, stevig verankerd in Koran en authentieke Soenna.',
      'Einer der größten klassischen Meister der Herzensläuterung, fest verankert in Koran und authentischer Sunna.',
      'Kur’an ve sahih Sünnet ölçüsünde kalp ilimleri ve siyeri birleştiren en büyük klasik âlimlerden biridir.',
      'Salah satu imam besar tazkiyah Ahlussunnah yang meluruskan amalan hati dengan neraca Al-Qur’an dan Sunnah sahihah.',
      'Uno dei massimi maestri classici della purificazione del cuore ancorata al Corano e alla Sunna autentica.',
      'Uno de los mayores maestros clásicos de la purificación del corazón anclada en el Corán y la Sunnah auténtica.'
    ),
    fatwaAlignmentNote: loc8(
      'موسوعة كاملة لمؤلفاته الأربعة الكبرى في الطريق إلى الله وهدي النبي ﷺ، موثّقة بالقرآن الكريم والصحيحين على منهج الوسطية السنية والأزهر الشريف.',
      'Complete 4-volume dossier of his landmark works on the Path to Allah and Prophetic guidance, verified with Quran and Sahihayn.',
      'Dossier complet en 4 volumes de ses œuvres majeures sur le chemin vers Allah et la guidance prophétique.',
      'Compleet vierdelig dossier van zijn hoofdwerken over de weg naar Allah en profetische leiding.',
      'Vollständiges 4-bändiges Dossier seiner Hauptwerke über den Weg zu Allah und prophetische Führung.',
      'Allah’a giden yol ve Nebevî rehberlik üzerine dört büyük eserinin sahih delilli tam özeti.',
      'Ensiklopedia 4 jilid lengkap karya monumentalnya tentang jalan menuju Allah dan petunjuk Nabi ﷺ.',
      'Dossier completo in 4 volumi delle sue opere maggiori sul cammino verso Allah e la guida profetica.',
      'Compendio completo en 4 volúmenes de sus obras cumbres sobre el camino hacia Allah y la guía profética.'
    ),
    biography: loc8(
      'الإمام شمس الدين أبو عبد الله محمد بن أبي بكر بن أيوب الزرعي الدمشقي، الشهير بابن قيّم الجوزية (٦٩١–٧٥١هـ). جمع بين التفسير والحديث والفقه وأصوله وعلم الطب وأعمال القلوب، فكان بحق «طبيب القلوب» في التراث الإسلامي. برع في بيان كيف يُعبد الله حباً وشوقاً وأنساً مع كمال التعظيم والمتابعة للسنّة، وقدّم في «زاد المعاد» أجمع موسوعة لهدي النبي ﷺ في عبادته وبيته وطعامه وطبه وحياته كلها.',
      'Imam Shams al-Din Muhammad ibn Abi Bakr, known as Ibn Qayyim al-Jawziyyah (1292–1350 CE), united deep mastery of Quranic exegesis, Hadith, jurisprudence, Prophetic medicine, and the psychology of the heart. Known across generations as the Physician of Hearts, he articulated how Allah is worshipped in deep love, longing, hope, and reverence strictly guided by revelation, while his “Zad al-Ma’ad” remains the most comprehensive synthesis of the Prophet’s ﷺ daily guidance.',
      'Maître de l’exégèse, du Hadith, du droit et de la médecine des cœurs, célèbre pour Madârij al-Sâlikîn et Zâd al-Ma‘âd.',
      'Meester in exegese, Hadith, recht en hartenzuivering, beroemd om Madarij al-Salikin en Zad al-Ma’ad.',
      'Meister der Exegese, des Hadith, des Rechts und der Herzensmedizin, berühmt für Madaridsch as-Salikin und Zad al-Ma’ad.',
      'Tefsir, hadis, fıkıh ve kalp terbiyesinde derinleşen; Medâricü’s-Sâlikîn ve Zâdü’l-Meâd’ın müellifi büyük imam.',
      'Ulama multidisiplin dalam tafsir, hadis, fikih, kedokteran nabawi, dan ilmu hati, penulis Madarijus Salikin dan Zadul Ma’ad.',
      'Maestro di esegesi, Hadith, diritto e medicina del cuore, celebre per Madarij al-Salikin e Zad al-Ma’ad.',
      'Maestro en exégesis, Hadiz, jurisprudencia y medicina del corazón, célebre por Madarij al-Salikin y Zad al-Ma’ad.'
    ),
    signatureQuoteAr: '«القلب في سيره إلى الله عزّ وجلّ بمنزلة الطائر؛ فالمحبّة رأسه، والخوف والرجاء جناحاه، فمتى سلم الرأس والجناحان فالطائر جيّد الطيران.»',
    signatureQuoteEn: '“In its journey to Allah, the heart is like a bird: love is its head, and fear and hope are its two wings; when the head and both wings are sound, the bird flies straight and true.”',
    landmarkWorksAr: [
      'مدارج السالكين بين منازل إيّاك نعبد وإيّاك نستعين (٣ مجلدات)',
      'طريق الهجرتين وباب السعادتين',
      'الداء والدواء (الجواب الكافي لمن سأل عن الدواء الشافي)',
      'زاد المعاد في هدي خير العباد ﷺ (٥ مجلدات)',
    ],
    landmarkWorksEn: [
      'Madarij al-Salikin (Ranks of the Divine Seekers — 3 Vols)',
      'Tariq al-Hijratayn (The Path of the Two Migrations)',
      'Al-Da’ wa al-Dawa’ (The Disease & The Cure)',
      'Zad al-Ma’ad (Provisions of the Hereafter in Prophetic Guidance — 5 Vols)',
    ],
    volumes: [
      {
        id: 'ibn-qayyim-v1-madarij',
        number: 1,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الأول: مدارج السالكين بين منازل «إيّاك نعبد وإيّاك نستعين»',
          'Volume 1: Madarij al-Salikin — Ranks of the Seekers to Allah',
          'Volume 1 : Madârij al-Sâlikîn — Les étapes des cheminants vers Allah',
          'Deel 1: Madarij al-Salikin — Trappen van de zoekers naar Allah',
          'Band 1: Madaridsch as-Salikin — Stufen der Suchenden zu Allah',
          '1. Cilt: Medâricü’s-Sâlikîn — Allah’a Yürüyenlerin Makamları',
          'Jilid 1: Madarijus Salikin — Tangga Menuju Cinta Allah',
          'Volume 1: Madarij al-Salikin — I gradi dei viandanti verso Allah',
          'Volumen 1: Madarij al-Salikin — Grados de los caminantes hacia Allah'
        ),
        subtitle: loc8(
          'منزلة التوبة والإنابة، الإخلاص والمراقبة، التوكّل والرضا، ومنزلة المحبّة العظمى بضوابط الكتاب والسنّة',
          'Repentance, sincerity, mindfulness, reliance, contentment, and the supreme station of loving Allah anchored in Quran & Sunnah',
          'Repentir, sincérité, confiance, agrément et station suprême de l’amour d’Allah',
          'Berouw, oprechtheid, vertrouwen, tevredenheid en de hoogste rang van liefde voor Allah',
          'Reue, Aufrichtigkeit, Gottvertrauen, Zufriedenheit und die höchste Stufe der Liebe zu Allah',
          'Tevbe, ihlas, tevekkül, rıza ve Kur’an-Sünnet ölçüsünde Allah sevgisi makamı',
          'Tobat, ikhlas, tawakal, rida, dan maqam agung mahabbah kepada Allah sesuai Al-Qur’an & Sunnah',
          'Pentimento, sincerità, fiducia, appagamento e sommo grado dell’amore per Allah',
          'Arrepentimiento, sinceridad, confianza, complacencia y la estación suprema del amor a Allah'
        ),
        chapters: [
          {
            id: 'ibn-qayyim-v1-c1',
            category: 'tazkiyah',
            title: loc8(
              'منزلة المحبّة: أصل العبودية ورأس الطائر في السير إلى الله',
              'The Station of Love (Al-Mahabbah): Heart & Head of the Journey to Allah',
              'La station de l’amour d’Allah : cœur et tête du cheminement spirituel',
              'De rang van liefde voor Allah: hart en hoofd van de spirituele reis',
              'Die Stufe der Liebe zu Allah: Herz und Haupt der geistlichen Reise',
              'Muhabbet Makamı: Allah’a Yolculuğun Başı ve Özü',
              'Maqam Mahabbah: Akar Penghambaan dan Kepala Perjalanan Menuju Allah',
              'La stazione dell’amore per Allah: cuore e capo del cammino',
              'La estación del amor a Allah: corazón y cabeza del camino espiritual'
            ),
            summary: loc8(
              'كيف بيّن ابن القيّم الأسباب العشرة الجالبة لمحبّة الله، وحرّر أن المحبّة هي روح العبادة، مع جناحي الخوف والرجاء.',
              'Ibn al-Qayyim’s renowned Ten Causes that cultivate love of Allah—showing how love is the soul of worship balanced by reverent awe and radiant hope.',
              'Les dix causes qui font naître l’amour d’Allah selon Ibn al-Qayyim, équilibré par la crainte révérencielle et l’espérance.',
              'De tien oorzaken die liefde voor Allah opwekken, in balans met ontzag en hoop.',
              'Die zehn Ursachen, die Liebe zu Allah wecken, im Gleichgewicht mit Ehrfurcht und Hoffnung.',
              'İbn Kayyim’in Allah sevgisini kazandıran on sebebi ve korku-ümit dengesi.',
              'Sepuluh sebab penumbuh cinta Allah menurut Ibnul Qayyim dalam keseimbangan harap dan takut.',
              'Le dieci cause che nutrono l’amore per Allah secondo Ibn al-Qayyim, equilibrate da timore e speranza.',
              'Las diez causas que cultivan el amor a Allah según Ibn al-Qayyim, equilibradas por temor reverente y esperanza.'
            ),
            bodyAr:
              'يُعدّ «مدارج السالكين» أصفى وأعمق موسوعة سنية حرّرت منازل القلوب في ضوء قوله تعالى: ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾. ويُقرّر الإمام ابن القيّم أن محبّة الله ليست مجرّد عاطفة عابرة ولا شطحاً خارجاً عن الشرع، بل هي أصل الإيمان وروحه التي بها يجد العبد لذّة الطاعة؛ إذ يُعبد الله تعالى لأنّه الإله الكامل المستحقّ للمحبّة والتعظيم لذاته ولآلائه، مع اجتماع الخوف والرجاء كما يجتمع الرأس والجناحان في الطائر.\n\nوقد لخّص ابن القيّم الأسباب العشرة الجالبة لمحبّة الله في خريطة عملية بديعة: قراءة القرآن بالتدبّر والتفهّم، التقرّب إلى الله بالنوافل بعد الفرائض، دوام ذكره على كل حال، إيثار محابّه على محابّ النفس عند غلبات الهوى، مطالعة القلب لأسمائه وصفاته، مشاهدة برّه وإحسانه ونعمه الظاهرة والباطنة، انكسار القلب بين يديه، الخلوة به وقت النزول الإلهي في الثلث الأخير من الليل، مجالسة المحبّين الصادقين، ومباعدة كل سبب يحول بين القلب وبين الله عزّ وجلّ.',
            bodyEn:
              '“Madarij al-Salikin” is the clearest mainstream Sunni encyclopedia of the heart’s stations under the verse “You alone we worship, and You alone we ask for help” (1:5). Ibn al-Qayyim clarifies that loving Allah is neither a passing mood nor unbridled mysticism; it is the living soul of faith through which obedience becomes sweet—worshipping Allah because He alone is utterly worthy of love and veneration, balanced by hope and reverent awe like a bird’s head and two wings.\n\nHe distills ten practical pathways to Allah’s love: reciting the Quran with deep reflection, drawing near through voluntary deeds after obligations, constant remembrance of Allah, preferring what Allah loves over impulse, contemplating His Beautiful Names and Attributes, noticing His visible and hidden favors, humility of heart before Him, quiet communion in the last third of the night, keeping righteous company, and removing distractions that veil the heart from its Lord.',
            keyRulingsAr: [
              'العبادة الكاملة تجمع بين كمال الحبّ لله وكمال الذلّ والتعظيم له، ولا يغني أحدهما عن الآخر.',
              'الأسباب العشرة الجالبة لمحبّة الله برنامج عملي يومي يبدأ بتدبّر القرآن والنوافل والذكر ومطالعة الأسماء الحسنى.',
              'علامة صدق محبّة الله: اتباع رسول الله ﷺ كما قال تعالى: ﴿قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ﴾.',
            ],
            keyRulingsEn: [
              'Complete servitude unites supreme love for Allah with supreme humility and reverence.',
              'The Ten Pathways to Allah’s love offer a concrete daily discipline rooted in Quran, Dhikr, and Divine Names.',
              'The true test of loving Allah is following the Prophet’s ﷺ guidance (Quran 3:31).',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِّلَّهِ﴾ · ﴿قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ﴾',
              translationEn: '“Those who believe are stronger in love for Allah” (2:165) · “Say: If you love Allah, then follow me, Allah will love you” (3:31).',
              sourceAr: 'سورة البقرة (١٦٥) · سورة آل عمران (٣١)',
              sourceEn: 'Surah Al-Baqarah (2:165) & Surah Aal-Imran (3:31)',
            },
            sourceCitationAr: 'مدارج السالكين (منزلة المحبّة، ج ٣) — الإمام ابن قيّم الجوزية',
            sourceCitationEn: 'Madarij al-Salikin (Station of Love, Vol. 3) — Ibn Qayyim al-Jawziyyah',
            azharVerificationNoteAr: 'من أصفى مراجع التزكية السنية المنضبطة بالكتاب والسنّة والمعتمدة لدى علماء الأزهر.',
            azharVerificationNoteEn: 'Core Sunni heart-purification reference aligned with Quran, Sunnah, and Al-Azhar moderation.',
            keywords: ['مدارج السالكين', 'ابن القيم', 'محبة الله', 'الأسباب العشرة لمحبة الله', 'حب الله', 'الطريق إلى الله'],
          },
          {
            id: 'ibn-qayyim-v1-c2',
            category: 'tazkiyah',
            title: loc8(
              'منزلة التوبة والإنابة والرضا والتوكّل في مدارج السالكين',
              'Repentance, Turning Back (Inabah), Contentment & Reliance in Madarij al-Salikin',
              'Repentir, retour à Allah, agrément et confiance dans Madârij al-Sâlikîn',
              'Berouw, terugkeer naar Allah, tevredenheid en vertrouwen in Madarij al-Salikin',
              'Reue, Hinwendung, Zufriedenheit und Vertrauen in Madaridsch as-Salikin',
              'Medâricü’s-Sâlikîn’de Tevbe, İnâbe, Rıza ve Tevekkül Makamları',
              'Maqam Tobat, Inabah, Rida, dan Tawakal dalam Madarijus Salikin',
              'Pentimento, ritorno a Dio, appagamento e fiducia in Madarij al-Salikin',
              'Arrepentimiento, retorno a Allah, complacencia y confianza en Madarij al-Salikin'
            ),
            summary: loc8(
              'التوبة أوّل المنازل وآخرها، وحقيقة الإنابة والإقبال على الله، والفرق الدقيق بين الصبر الواجب والرضا المستحب والتوكّل الصادق.',
              'Why repentance is both the first and final station of life, how Inabah restores intimacy with Allah, and the delicate harmony between patience, contentment, and active reliance.',
              'Pourquoi le repentir ouvre et clôt la vie du croyant, et l’harmonie entre patience, agrément et confiance active.',
              'Waarom berouw de eerste én laatste trede is, en de balans tussen geduld, tevredenheid en actief vertrouwen.',
              'Warum Reue Anfang und Ende des Weges ist und wie Geduld, Zufriedenheit und aktives Vertrauen harmonieren.',
              'Tevbenin ilk ve son makam oluşu; sabır, rıza ve fiilî tevekkül arasındaki ince denge.',
              'Mengapa tobat menjadi maqam awal sekaligus akhir, serta harmoni sabar, rida, dan tawakal aktif.',
              'Perché il pentimento è prima e ultima stazione, e l’armonia tra pazienza, appagamento e fiducia attiva.',
              'Por qué el arrepentimiento es la primera y última estación, y la armonía entre paciencia, complacencia y confianza activa.'
            ),
            bodyAr:
              'يبدأ الإمام ابن القيّم منازل السائرين بـ«اليقظة» و«التوبة»، ويؤكد أن التوبة ليست لمرحلة البداية فقط بل هي مصاحبة للمؤمن حتى يلقى الله، وأن العبد قد يعود بالتوبة والانكسار بعد الزلّة أقرب إلى الله مما كان قبلها إذا صدق ندمه وأقبل بقلبه على ربه.\n\nثم يبيّن مقام «التوكل» بأنه اعتماد القلب على الله وحده مع الأخذ التام بالأسباب المشروعة؛ فترك الأسباب قدحٌ في الشرع والاعتماد عليها وحدها قدحٌ في التوحيد. ثم يرتقي إلى مقام «الرضا» وهو سكون القلب وطمأنينته بحسن تدبير الله الحكيم الرحيم، فيستبدل القلق بالسكينة، والجزع بحُسن الظنّ بالله.',
            bodyEn:
              'Ibn al-Qayyim opens the journey with Awakening (Yaqazah) and Repentance (Tawbah), affirming that sincere repentance accompanies the believer from first step to final breath—and that humble return after a slip can draw a servant even closer to Allah than before.\n\nHe then defines true Reliance (Tawakkul) as placing full trust in Allah while diligently taking lawful means: abandoning effort contradicts Sharia, while relying solely on effort diminishes Tawhid. Above patience stands Contentment (Rida): the heart’s deep serenity with Allah’s wise and merciful decree, replacing anxiety with inner peace.',
            keyRulingsAr: [
              'التوبة الصادقة تمحو الذنب وتُبدّل السيئات حسنات إذا اقترنت بالندم والإقلاع والعزم وردّ المظالم.',
              'التوكّل الحقيقي يجمع بين الأخذ بالأسباب المشروعة وتفويض النتائج للحيّ القيّوم.',
              'الرضا عن الله باب الله الأعظم وجنّة الدنيا ومستراح العابدين.',
            ],
            keyRulingsEn: [
              'Sincere repentance erases past sins when joined with remorse, cessation, firm resolve, and restoring rights.',
              'True Tawakkul combines diligent lawful effort with entrusting outcomes entirely to Allah.',
              'Contentment with Allah’s wisdom is described as the earthly garden of serenity for the believing heart.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ مِنْ أَحَدِكُمْ كَانَ عَلَى رَاحِلَتِهِ بِأَرْضِ فَلَاةٍ فَانْفَلَتَتْ مِنْهُ...»',
              translationEn: '“Allah is more delighted with the repentance of His servant than one of you who lost his mount in a barren desert and then unexpectedly found it…”',
              sourceAr: 'صحيح مسلم (٢٧٤٧) وصحيح البخاري (٦٣٠٩)',
              sourceEn: 'Sahih Muslim (2747) & Sahih al-Bukhari (6309)',
            },
            sourceCitationAr: 'مدارج السالكين (منازل التوبة والتوكل والرضا) — الإمام ابن قيّم الجوزية',
            sourceCitationEn: 'Madarij al-Salikin (Stations of Tawbah, Tawakkul & Rida) — Ibn al-Qayyim',
            azharVerificationNoteAr: 'تأصيل سني منضبط يجمع بين الأخذ بالأسباب وسكينة القلب بالرضا والتوكل.',
            azharVerificationNoteEn: 'Balanced Sunni grounding uniting lawful effort with inner serenity.',
            keywords: ['التوبة', 'الإنابة', 'التوكل', 'الرضا', 'مدارج السالكين', 'ابن القيم'],
          },
        ],
      },
      {
        id: 'ibn-qayyim-v2-hijratayn',
        number: 2,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الثاني: طريق الهجرتين وباب السعادتين',
          'Volume 2: Tariq al-Hijratayn — Path of the Two Migrations',
          'Volume 2 : Tarîq al-Hijratayn — La voie des deux migrations',
          'Deel 2: Tariq al-Hijratayn — De weg van de twee migraties',
          'Band 2: Tariq al-Hidschratain — Der Weg der beiden Auswanderungen',
          '2. Cilt: Tarîku’l-Hicreteyn — İki Hicret Yolu ve İki Saadet Kapısı',
          'Jilid 2: Thariqul Hijratain — Jalan Dua Hijrah Menuju Bahagia',
          'Volume 2: Tariq al-Hijratayn — Il sentiero delle due migrazioni',
          'Volumen 2: Tariq al-Hijratayn — El camino de las dos migraciones'
        ),
        subtitle: loc8(
          'الهجرة بالقلب إلى الله محبةً وإخلاصاً، والهجرة إلى رسوله ﷺ متابعةً واقتداءً، ومنزلة الفقر إلى الله والغنى به',
          'Migrating with the heart to Allah in love and sincerity, and to His Messenger ﷺ in faithful practice, plus spiritual poverty to Allah that grants true independence',
          'Migration du cœur vers Allah par l’amour et vers le Prophète ﷺ par le suivi, et richesse intérieure en Allah',
          'Hartenmigratie naar Allah in liefde en naar de Profeet ﷺ in navolging, en rijkdom in Allah',
          'Auswanderung des Herzens zu Allah in Liebe und zum Propheten ﷺ in Nachfolge sowie innere Unabhängigkeit',
          'Kalbin Allah’a muhabbetle, Resûlüne ﷺ ittiba ile hicreti ve Allah’a muhtaçlıkla kazanılan izzet',
          'Hijrah hati kepada Allah dengan cinta dan kepada Rasul-Nya ﷺ dengan ittiba, serta kaya hati bersama Allah',
          'Migrazione del cuore verso Allah con amore e verso il Profeta ﷺ con fedeltà',
          'Migración del corazón hacia Allah con amor y hacia Su Mensajero ﷺ con fidelidad'
        ),
        chapters: [
          {
            id: 'ibn-qayyim-v2-c1',
            category: 'tazkiyah',
            title: loc8(
              'الهجرة إلى الله وإلى رسوله ﷺ والفقر إلى الله أساس الغنى والعزّة',
              'The Two Migrations & How True Need of Allah Frees the Heart from Creation',
              'Les deux migrations et comment le besoin d’Allah libère le cœur des créatures',
              'De twee migraties en hoe behoefte aan Allah het hart bevrijdt',
              'Die beiden Auswanderungen und wie Bedürftigkeit vor Allah das Herz befreit',
              'İki Hicret ve Allah’a Muhtaçlığın Kalbe Kazandırdığı Özgürlük',
              'Dua Hijrah Hati dan Bagaimana Kefakiran di Hadapan Allah Memerdekakan Jiwa',
              'Le due migrazioni e come il bisogno di Allah libera il cuore',
              'Las dos migraciones y cómo la necesidad de Allah libera al corazón'
            ),
            summary: loc8(
              'كيف يشرح ابن القيّم أن كل مؤمن على هجرة دائمة: هجرة قلبية إلى الله بالتوحيد والمحبة، وهجرة عملية إلى هدي النبي ﷺ، وبها يتحرر القلب من ذلّ التعلّق بالخلق.',
              'Ibn al-Qayyim explains that every believer lives a continuous double migration: inwardly to Allah in love and sincerity, and outwardly to the Prophet’s ﷺ example—freeing the soul from anxious dependence on people.',
              'Chaque croyant vit une double migration : intérieure vers Allah et pratique vers la Sunna, libérant l’âme de la dépendance.',
              'Elke gelovige beleeft een dubbele migratie: innerlijk naar Allah en praktisch naar de Soenna.',
              'Jeder Gläubige lebt eine doppelte Auswanderung: innerlich zu Allah und praktisch zur Sunna.',
              'Her müminin iki sürekli hicreti: kalben Allah’a, amelen Peygamber’in ﷺ sünnetine yönelmek.',
              'Dua hijrah abadi setiap mukmin: hati kepada Allah dan amal kepada Sunnah Nabi ﷺ yang memerdekakan jiwa.',
              'Ogni credente vive una doppia migrazione: interiore verso Allah e pratica verso la Sunna.',
              'Cada creyente vive una doble migración: interior hacia Allah y práctica hacia la Sunnah.'
            ),
            bodyAr:
              'يفتتح الإمام ابن القيّم كتابه الفريد «طريق الهجرتين وباب السعادتين» بحقيقة قرآنية كبرى: أن لكل مؤمن هجرتين لا تنقطعان إلى الممات: «هجرةٌ إلى الله» بالطلب والمحبّة والإنابة والتوكل والإخلاص، و«هجرةٌ إلى رسوله ﷺ» بالمتابعة والانقياد لهديه الظاهر والباطن، وهما حقيقة قوله تعالى: ﴿فَفِرُّوا إِلَى اللَّهِ﴾.\n\nثم يفتح باب «الفقر إلى الله» وهو من أنفع أبواب الكتاب؛ فيبيّن أن العبد كلّما تحقّق بافتقاره الصادق إلى ربه الغنيّ الحميد، رزقه الله غنى القلب وعزّة النفس عن التذلّل للمخلوقين، وأذهب عنه شتات الهمّ وتعلّق القلب بالفانيات، فأصبح أسعد الناس بالله وأهدأهم نفساً وأكرمهم خُلقاً.',
            bodyEn:
              'Imam Ibn al-Qayyim opens “Tariq al-Hijratayn” with a timeless Quranic insight: every believer journeys through two lifelong migrations—a migration of the heart to Allah in love, sincerity, and trust, and a migration of action to the Messenger ﷺ in faithful adherence, embodying “So flee to Allah” (51:50).\n\nHe then unveils the station of “Spiritual Poverty before Allah” (Al-Faqr ilallah): the more deeply a servant recognizes complete dependence on the All-Rich Lord, the more Allah fills the heart with true dignity, inner wealth, and freedom from anxious attachment to mortal approval or worldly illusions.',
            keyRulingsAr: [
              'لا تصحّ الهجرة القلبية إلى الله بغير متابعة هدي رسوله ﷺ؛ فهما جناحا السعادة في الدارين.',
              'الفقر الحقيقي إلى الله يورث عزّة النفس والغنى عن الخلق والسكينة في الشدائد.',
              'تشتّت الهموم علاجه جمعُ همّ القلب على رضا الله وحده.',
            ],
            keyRulingsEn: [
              'Inward devotion to Allah must always walk hand in hand with faithful adherence to the Prophetic Sunnah.',
              'Humility before Allah breeds genuine dignity and independence from human validation.',
              'Scattered anxieties heal when the heart gathers its primary purpose around pleasing Allah.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ﴾',
              translationEn: '“O humanity, you are those in need of Allah, while Allah is the Free of Need, the Praiseworthy.”',
              sourceAr: 'سورة فاطر — الآية ١٥',
              sourceEn: 'Surah Fatir (35:15)',
            },
            sourceCitationAr: 'طريق الهجرتين وباب السعادتين — الإمام ابن قيّم الجوزية',
            sourceCitationEn: 'Tariq al-Hijratayn wa Bab al-Sa’adatayn — Imam Ibn al-Qayyim',
            azharVerificationNoteAr: 'من أمهات كتب السلوك السني الصافي الموافق للكتاب والسنّة.',
            azharVerificationNoteEn: 'Landmark classic of mainstream Sunni spiritual ethics.',
            keywords: ['طريق الهجرتين', 'باب السعادتين', 'الفقر إلى الله', 'الغنى بالله', 'الهجرة إلى الله', 'ابن القيم'],
          },
        ],
      },
      {
        id: 'ibn-qayyim-v3-daa-dawaa',
        number: 3,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الثالث: الداء والدواء (الجواب الكافي لمن سأل عن الدواء الشافي)',
          'Volume 3: Al-Da’ wa al-Dawa’ — The Disease & The Cure',
          'Volume 3 : Al-Dâ’ wa al-Dawâ’ — La maladie et le remède',
          'Deel 3: Al-Da’ wa al-Dawa’ — De ziekte en de genezing',
          'Band 3: Ad-Da’ wa ad-Dawa’ — Die Krankheit und das Heilmittel',
          '3. Cilt: ed-Dâ ve’d-Devâ — Kalp Hastalıkları ve Şifa Yolları',
          'Jilid 3: Ad-Da’ wad Dawa’ — Penyakit Hati dan Obat Penawarnya',
          'Volume 3: Al-Da’ wa al-Dawa’ — La malattia e la cura',
          'Volumen 3: Al-Da’ wa al-Dawa’ — La enfermedad y la cura'
        ),
        subtitle: loc8(
          'القرآن شفاء، أثر الدعاء واليقين في رفع البلاء، تشخيص آثار المعاصي على القلب، وعلاج التعلّق والشهوات بمحبّة الله',
          'The Quran as healing, the power of Dua, diagnosing how sins darken the heart, and healing destructive attachments through higher love for Allah',
          'Le Coran comme guérison, la force de l’invocation et le remède aux attachements nocifs par l’amour d’Allah',
          'De Koran als genezing, de kracht van dua en het helen van schadelijke gehechtheden door liefde voor Allah',
          'Der Koran als Heilung, die Kraft des Bittgebets und die Heilung schädlicher Bindungen durch Liebe zu Allah',
          'Kur’an’ın şifası, duanın gücü ve zararlı bağımlılıkların Allah sevgisiyle tedavisi',
          'Al-Qur’an sebagai syifa, kekuatan doa, dampak maksiat pada hati, dan terapi ketergantungan dengan cinta Allah',
          'Il Corano come cura, la forza della supplica e la guarigione degli attaccamenti con l’amore per Allah',
          'El Corán como sanación, el poder de la súplica y la cura de los apegos mediante el amor a Allah'
        ),
        chapters: [
          {
            id: 'ibn-qayyim-v3-c1',
            category: 'tazkiyah',
            title: loc8(
              'شفاء القرآن وسلاح الدعاء وعلاج التعلّق بغير الله',
              'Quranic Healing, the Power of Supplication & Curing Heart Attachments',
              'Guérison par le Coran, force de l’invocation et remède aux attachements du cœur',
              'Genezing door de Koran, kracht van smeekbede en herstel van het hart',
              'Heilung durch den Koran, Kraft des Bittgebets und Befreiung des Herzens',
              'Kur’an Şifası, Dua Silahı ve Kalbin Fanilere Bağlanmasının Tedavisi',
              'Syifa Al-Qur’an, Kekuatan Doa, dan Obat Ketergantungan Hati',
              'Guarigione coranica, forza della supplica e cura degli attaccamenti',
              'Sanación coránica, poder de la súplica y cura de los apegos del corazón'
            ),
            summary: loc8(
              'كيف عالج ابن القيّم التعلّق العاطفي واليأس وضعف الإرادة بعلاج قرآني نفسي عميق: لا يُخرج الحبَّ الضارَّ من القلب إلا حبٌّ أعظم وأشرف وهو حبّ الله.',
              'Ibn al-Qayyim’s psychological and Quranic cure for unhealthy attachments, despair, and recurring habits: a harmful attachment leaves the heart only when replaced by a higher, nobler love—the love of Allah.',
              'Le remède psychologique et coranique d’Ibn al-Qayyim : un attachement nocif ne quitte le cœur que remplacé par l’amour supérieur d’Allah.',
              'Ibn al-Qayyims psychologische remedie: schadelijke gehechtheid wijkt pas voor de hogere liefde voor Allah.',
              'Ibn al-Qayyims seelisches Heilmittel: schädliche Bindungen weichen erst der höheren Liebe zu Allah.',
              'İbn Kayyim’in ruhsal tedavisi: zararlı bağlılık ancak daha yüce olan Allah sevgisiyle kalpten çıkar.',
              'Terapi psikologis Qur’ani Ibnul Qayyim: cinta yang merusak hanya tersingkir oleh cinta yang lebih agung kepada Allah.',
              'Il rimedio coranico di Ibn al-Qayyim: un attaccamento nocivo lascia il cuore solo dinanzi all’amore più alto per Allah.',
              'La cura psicológica y coránica de Ibn al-Qayyim: un apego dañino solo sale del corazón ante un amor más noble: el amor a Allah.'
            ),
            bodyAr:
              'ألّف الإمام ابن القيّم كتاب «الداء والدواء» إجابةً على سائلٍ ابتُلي ببليةٍ في قلبه يخشى أن تُفسد عليه دينه ودنياه، فجاء الكتاب مرجعاً فريداً في الطبّ النفسي والروحي الإسلامي.\n\nيُقرّر فيه ثلاث قواعد شافية: الأولى أن القرآن الكريم شفاء تامّ لأمراض القلوب والأبدان متى لقي قلباً خاشعاً مؤمناً؛ والثانية أن الدعاء المقرون باليقين والعمل من أنفع الأدوية وأقواها في دفع البلاء؛ والثالثة أن القلب لا يفرغ أبداً من المحبّة، فإذا لم يمتلئ بمحبّة الله والأنس به تعلّق بالشهوات والصور الفانية فشقي بها، فالدواء الجذري هو ملء القلب بحبّ الله وذكره وصحبة الصالحين وسدّ منافذ الفتن.',
            bodyEn:
              'Imam Ibn al-Qayyim wrote “Al-Da’ wa al-Dawa’” in response to a seeker struggling with a trial of the heart that threatened both faith and wellbeing, creating a masterpiece of Islamic spiritual psychology.\n\nHe sets forth three healing principles: first, the Noble Quran is a complete healer when received by an attentive believing heart; second, persistent Dua paired with certainty and effort is among the most potent remedies against affliction; third, the human heart is never empty of love—when it is not filled with love and intimacy with Allah, it clings painfully to fleeting illusions. True healing replaces lesser attachments with love of Allah, remembrance, healthy company, and guarding the senses.',
            keyRulingsAr: [
              'ما أنزل الله داءً في البدن أو القلب إلا أنزل له شفاءً، وأعظم شفاء للقلوب كتاب الله والدعاء والذكر.',
              'ترك المعصية يسهل حين يذوق القلب حلاوة الإيمان والأنس بالله بديلاً أعلى وأبقى.',
              'حفظ النظرة والخواطر أوّل خطوات صيانة القلب من التعلّق والهمّ.',
            ],
            keyRulingsEn: [
              'Allah has created a remedy for every ailment of body and heart, foremost among them Quran, Dua, and Dhikr.',
              'Letting go of harmful habits becomes natural when the heart tastes the sweeter joy of nearness to Allah.',
              'Guarding thoughts and glances is the earliest line of defense for emotional serenity.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ﴾',
              translationEn: '“And We send down of the Quran that which is healing and mercy for the believers.”',
              sourceAr: 'سورة الإسراء — الآية ٨٢',
              sourceEn: 'Surah Al-Isra (17:82)',
            },
            sourceCitationAr: 'الداء والدواء (الجواب الكافي) — الإمام ابن قيّم الجوزية',
            sourceCitationEn: 'Al-Da’ wa al-Dawa’ (The Disease & The Cure) — Imam Ibn al-Qayyim',
            azharVerificationNoteAr: 'من أعظم مراجع علاج القلوب والتربية الإيمانية السليمة.',
            azharVerificationNoteEn: 'Premier classical guide to heart-healing and spiritual resilience.',
            keywords: ['الداء والدواء', 'الجواب الكافي', 'شفاء القرآن', 'الدعاء', 'علاج التعلق', 'ابن القيم'],
          },
        ],
      },
      {
        id: 'ibn-qayyim-v4-zad-maad',
        number: 4,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الرابع: زاد المعاد في هدي خير العباد ﷺ',
          'Volume 4: Zad al-Ma’ad — Provisions of the Hereafter in Prophetic Guidance ﷺ',
          'Volume 4 : Zâd al-Ma‘âd — La guidance complète du Prophète ﷺ',
          'Deel 4: Zad al-Ma’ad — De volledige leiding van de Profeet ﷺ',
          'Band 4: Zad al-Ma’ad — Die umfassende Rechtleitung des Propheten ﷺ',
          '4. Cilt: Zâdü’l-Meâd — Hz. Peygamber’in ﷺ Günlük Hayatı, İbadeti ve Tıbb-ı Nebevî',
          'Jilid 4: Zadul Ma’ad — Petunjuk Lengkap Nabi ﷺ dalam Ibadah, Keluarga & Thibbun Nabawi',
          'Volume 4: Zad al-Ma’ad — La guida completa del Profeta ﷺ',
          'Volumen 4: Zad al-Ma’ad — Provisiones para la Otra Vida en la guía del Profeta ﷺ'
        ),
        subtitle: loc8(
          'هديه ﷺ في العبادات والأذكار والبيت والأسرة، وهديه في الطبّ النبوي والوقاية، وهديه في الخلق والتعامل مع الناس',
          'The Prophet’s ﷺ daily guidance in worship, family life, balanced Prophetic medicine & nutrition, and noble social character',
          'La guidance du Prophète ﷺ dans le culte, la famille, la médecine prophétique et les nobles manières',
          'De leiding van de Profeet ﷺ in aanbidding, gezin, profetische geneeskunde en omgangsvormen',
          'Die Lebensweise des Propheten ﷺ in Gebet, Familie, prophetischer Medizin und edlem Umgang',
          'Hz. Peygamber’in ﷺ ibadet, aile, Tıbb-ı Nebevî ve insan ilişkilerindeki eksiksiz rehberliği',
          'Petunjuk Nabi ﷺ dalam ibadah, keluarga, kesehatan Thibbun Nabawi, dan akhlak sosial',
          'La guida del Profeta ﷺ nel culto, nella famiglia, nella medicina profetica e nell’etica',
          'La guía diaria del Profeta ﷺ en culto, familia, medicina profética y noble carácter'
        ),
        chapters: [
          {
            id: 'ibn-qayyim-v4-c1',
            category: 'hadith-seerah',
            title: loc8(
              'هدي النبي ﷺ في يومه وعبادته وبيته وأهله',
              'The Prophet’s ﷺ Daily Rhythm in Worship, Remembrance & Family Life',
              'Le rythme quotidien du Prophète ﷺ dans le culte, le rappel et la vie familiale',
              'Het dagritme van de Profeet ﷺ in aanbidding, gedenking en gezinsleven',
              'Der Tagesrhythmus des Propheten ﷺ in Gebet, Gedenken und Familienleben',
              'Hz. Peygamber’in ﷺ Günlük İbadet, Zikir ve Aile Hayatı Rehberliği',
              'Ritme Harian Nabi ﷺ dalam Ibadah, Zikir, dan Kehidupan Rumah Tangga',
              'Il ritmo quotidiano del Profeta ﷺ nel culto, nel ricordo e nella famiglia',
              'El ritmo diario del Profeta ﷺ en adoración, recuerdo y vida familiar'
            ),
            summary: loc8(
              'خلاصة موسوعة «زاد المعاد» في كيف كان النبي ﷺ يفتتح يومه ويصلّي ويذكر ربه ويعامل زوجاته وأحفاده وأصحابه بالرحمة واليسر.',
              'A distilled guide from “Zad al-Ma’ad” showing how the Prophet ﷺ began his day, prayed, remembered Allah, and treated his wives, grandchildren, and companions with gentle ease.',
              'Synthèse de Zâd al-Ma‘âd sur la journée du Prophète ﷺ : prière, rappel et douceur familiale.',
              'Samenvatting uit Zad al-Ma’ad over de dagelijkse routine, het gebed en de gezinswarmte van de Profeet ﷺ.',
              'Zusammenfassung aus Zad al-Ma’ad über den Alltag, das Gebet und die Herzlichkeit des Propheten ﷺ.',
              'Zâdü’l-Meâd’dan Hz. Peygamber’in ﷺ günlük ibadet, zikir ve aile içindeki şefkatli rehberliği.',
              'Intisari Zadul Ma’ad tentang keseharian Nabi ﷺ dalam ibadah, zikir, dan kasih sayang keluarga.',
              'Sintesi da Zad al-Ma’ad sulla giornata del Profeta ﷺ: preghiera, ricordo e tenerezza familiare.',
              'Síntesis de Zad al-Ma’ad sobre el día del Profeta ﷺ: oración, recuerdo y ternura familiar.'
            ),
            bodyAr:
              'يُعدّ كتاب «زاد المعاد في هدي خير العباد ﷺ» أعظم موسوعة جمعت بين السيرة النبوية والفقه والتربية في نسيج واحد؛ إذ يصحبك ابن القيّم خطوة بخطوة مع النبي ﷺ من استيقاظه بالسواك وذكر الله، إلى وضوئه وصلاته وخشوعه، إلى هديه في الجمعة والعيدين والصيام والزكاة والحج.\n\nويُبرز بجمال بديع كيف كان هديه ﷺ أوسط الهدي وأرحمه: يعبد الله حتى تتفطر قدماه شكراً، ثم يبشّ في وجوه أصحابه ويداعب أهله ويخدم نفسه في بيته ويُصلح نعله ويساعد الضعيف، فلا رهبانية قاسية ولا غفلة دنيوية، بل توازن رباني كامل يجعل المسلم يحبّ رسول الله ﷺ ويشتاق للاقتداء به في كل تفصيل.',
            bodyEn:
              '“Zad al-Ma’ad” is the unmatched classical encyclopedia weaving together Seerah, jurisprudence, and everyday spirituality. Ibn al-Qayyim walks the reader step by step through the Prophet’s ﷺ day—from waking with remembrance and Siwak, to ablution, serene prayer, Friday gatherings, fasting, charity, and Hajj.\n\nHe highlights the radiant balance of the Prophetic way: standing in grateful night prayer, yet greeting companions with warmth, helping with household chores, playing with children, and choosing ease whenever lawful—neither harsh monasticism nor worldly heedlessness, inspiring deep love and practical emulation.',
            keyRulingsAr: [
              'هدي النبي ﷺ يقوم على المداومة واليسر والاعتدال: «أحبّ الأعمال إلى الله أدومها وإن قلّ».',
              'التأسّي به ﷺ في البيت ومع الأهل والناس عبادة عظيمة كالتأسّي به في المحراب.',
              'أذكار اليوم والليلة الثابتة في زاد المعاد حصنٌ للقلب وطمأنينة للروح.',
            ],
            keyRulingsEn: [
              'Prophetic devotion thrives on gentle consistency: “The most beloved deeds to Allah are the most consistent, even if small.”',
              'Following the Prophet ﷺ in family kindness and social mercy is worship just as much as following him in prayer.',
              'Authentic morning, evening, and situational remembrances in Zad al-Ma’ad anchor the heart in serenity.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ لِّمَن كَانَ يَرْجُو اللَّهَ وَالْيَوْمَ الْآخِرَ وَذَكَرَ اللَّهَ كَثِيرًا﴾',
              translationEn: '“Indeed, in the Messenger of Allah you have an excellent example for whoever hopes in Allah and the Last Day and remembers Allah often.”',
              sourceAr: 'سورة الأحزاب — الآية ٢١',
              sourceEn: 'Surah Al-Ahzab (33:21)',
            },
            sourceCitationAr: 'زاد المعاد في هدي خير العباد ﷺ (ج ١–٢) — الإمام ابن قيّم الجوزية',
            sourceCitationEn: 'Zad al-Ma’ad (Vols. 1–2) — Imam Ibn Qayyim al-Jawziyyah',
            azharVerificationNoteAr: 'مرجع أصيل جامع للسيرة والفقه والهدي اليومي الموثّق.',
            azharVerificationNoteEn: 'Authoritative synthesis of Seerah, Fiqh, and daily Prophetic Sunnah.',
            keywords: ['زاد المعاد', 'هدي النبي', 'ابن القيم', 'السيرة اليومية', 'حب الرسول'],
          },
          {
            id: 'ibn-qayyim-v4-c2',
            category: 'hadith-seerah',
            title: loc8(
              'الطبّ النبوي في زاد المعاد: الوقاية والاعتدال والتداوي المشروع',
              'Prophetic Medicine in Zad al-Ma’ad: Prevention, Moderation & Lawful Treatment',
              'La médecine prophétique dans Zâd al-Ma‘âd : prévention, modération et soins licites',
              'Profetische geneeskunde in Zad al-Ma’ad: preventie, matigheid en medische zorg',
              'Prophetische Medizin in Zad al-Ma’ad: Vorbeugung, Maßhalten und erlaubte Behandlung',
              'Zâdü’l-Meâd’da Tıbb-ı Nebevî: Koruyucu Sağlık, İtidal ve Meşru Tedavi',
              'Thibbun Nabawi dalam Zadul Ma’ad: Pencegahan, Keseimbangan & Pengobatan Medis',
              'La medicina profetica in Zad al-Ma’ad: prevenzione, moderazione e cure lecite',
              'La medicina profética en Zad al-Ma’ad: prevención, moderación y tratamiento lícito'
            ),
            summary: loc8(
              'كيف وضع ابن القيّم أصول الطبّ الوقائي في الهدي النبوي (الاعتدال في الطعام والنظافة والعسل والرقية الشرعية) مع الأمر بالتداوي واستشارة الأطباء المختصين.',
              'How Ibn al-Qayyim framed Prophetic health around preventive moderation, hygiene, wholesome nutrition (honey, olive oil, dates), authentic Ruqyah, and seeking qualified medical specialists.',
              'Principes de prévention, hygiène, nutrition équilibrée, Ruqya authentique et recours aux médecins qualifiés.',
              'Principes van preventie, hygiëne, evenwichtige voeding, authentieke Roeqyah en gekwalificeerde artsen.',
              'Grundsätze der Vorsorge, Hygiene, ausgewogenen Ernährung, authentischen Ruqya und Fachärzte.',
              'Koruyucu hekimlik, beslenmede itidal, temizlik, sahih rukye ve uzman hekimlere başvurma dengesi.',
              'Prinsip pencegahan, kebersihan, pola makan seimbang, ruqyah syar’iyyah, dan konsultasi dokter ahli.',
              'Principi di prevenzione, igiene, nutrizione equilibrata, Ruqya autentica e ricorso ai medici.',
              'Principios de prevención, higiene, nutrición equilibrada, Ruqyah auténtica y atención médica calificada.'
            ),
            bodyAr:
              'يُخصّص الإمام ابن القيّم المجلد الرابع من «زاد المعاد» لـ«الطبّ النبوي»، مُبيّناً أن الهدي النبوي جمع بين طبّ الأبدان وطبّ القلوب في توازن حكيم. فأصل الطبّ الوقائي عنده هو الاعتدال في الطعام والشراب («بحسب ابن آدم لقيمات يقمن صلبه»)، والنظافة والطهارة الدائمة، والحركة والنشاط، والهدوء النفسي، وتجنّب مواطن الوباء والعدوى.\n\nويؤكّد ابن القيّم أن التداوي لا ينافي التوكّل إطلاقاً، بل هو مأمور به شرعاً، وأن استشارة الطبيب الحاذق المختصّ من هدي النبي ﷺ، مع الجمع بين الأسباب الطبية المادية والأسباب الإيمانية كالدعاء والرقية الشرعية بالقرآن والأدعية الصحيحة.',
            bodyEn:
              'Imam Ibn al-Qayyim devotes the fourth volume of “Zad al-Ma’ad” to Prophetic Medicine, showing how Prophetic guidance harmonizes physical and spiritual health. Preventive wellness rests on moderate eating, constant hygiene, active movement, emotional calm, and sensible quarantine during epidemics.\n\nCrucially, Ibn al-Qayyim affirms that seeking medical treatment never contradicts trust in Allah—on the contrary, consulting skilled physicians is part of the Sunnah, pairing evidence-based medical care with Quranic solace and authentic supplication.',
            keyRulingsAr: [
              'التداوي واستشارة الأطباء المختصّين مشروع ومأمور به ولا يتعارض مع التوكّل على الله.',
              'الوقاية والاعتدال في الغذاء والطهارة من أعظم أصول الصحة في الهدي النبوي.',
              'الجمع بين العلاج الطبي الحديث والرقية الشرعية الصحيحة هو المنهج الأزهري المتوازن.',
            ],
            keyRulingsEn: [
              'Seeking qualified medical care is recommended in Islam and fully harmonizes with Tawakkul.',
              'Preventive moderation in nutrition, cleanliness, and calm living anchor Prophetic wellness.',
              'Combining modern evidence-based medicine with authentic Dua and Ruqyah reflects balanced Al-Azhar guidance.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً» · «تَدَاوَوْا عِبَادَ اللَّهِ فَإِنَّ اللَّهَ لَمْ يَضَعْ دَاءً إِلَّا وَضَعَ لَهُ دَوَاءً.»',
              translationEn: '“Allah has not sent down any disease except that He has also sent down its cure.”',
              sourceAr: 'صحيح البخاري (٥٦٧٨) وسنن أبي داود والترمذي (صحيح)',
              sourceEn: 'Sahih al-Bukhari (5678) & Sunan Abu Dawud / al-Tirmidhi (Sahih)',
            },
            sourceCitationAr: 'زاد المعاد في هدي خير العباد ﷺ (الطب النبوي، ج ٤) — الإمام ابن القيّم',
            sourceCitationEn: 'Zad al-Ma’ad (Prophetic Medicine, Vol. 4) — Imam Ibn al-Qayyim',
            azharVerificationNoteAr: 'متوافق مع فقه التداوي المعتمد في الأزهر ودار الإفتاء مع ضرورة مراجعة الأطباء المختصين.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar medical ethics affirming modern clinical care alongside faith.',
            keywords: ['الطب النبوي', 'زاد المعاد', 'التداوي', 'ابن القيم', 'الصحة والوقاية'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 17. IMAM AL-TIRMIDHI & QADI IYAD — SHAMA'IL & AL-SHIFA ENCYCLOPEDIA
  // =========================================================================
  {
    id: 'qadi-iyad-tirmidhi',
    order: 16,
    monogramAr: 'ش',
    monogramLatin: 'ST',
    name: loc8(
      'الإمام الترمذي والقاضي عياض — الشمائل والشفا',
      'Imam al-Tirmidhi & Qadi Iyad — Al-Shama’il & Al-Shifa',
      'Imam al-Tirmidhî & Qâdî ‘Iyâd — Al-Shamâ’il et Al-Shifâ',
      'Imam al-Tirmidhi & Qadi Iyad — Al-Shama’il & Al-Shifa',
      'Imam at-Tirmidhi & Qadi Iyad — Asch-Schama’il & Asch-Schifa',
      'İmam Tirmizî ve Kâdî İyâz — Şemâil-i Şerîf ve Şifâ-i Şerîf',
      'Imam At-Tirmidzi & Qadhi Iyadh — Asy-Syamail & Asy-Syifa',
      'Imam al-Tirmidhi e Qadi Iyad — Al-Shama’il e Al-Shifa',
      'Imam al-Tirmidhi y Qadi Iyad — Al-Shama’il y Al-Shifa'
    ),
    shortName: loc8(
      'الشمائل والشفا',
      'Shama’il & Shifa',
      'Shamâ’il & Shifâ',
      'Shama’il & Shifa',
      'Schama’il & Schifa',
      'Şemâil ve Şifâ',
      'Syamail & Syifa',
      'Shama’il e Shifa',
      'Shama’il y Shifa'
    ),
    epithet: loc8(
      'أعظم مصدرين في وصف رسول الله ﷺ وحبّه وحقوقه · «الشمائل المحمدية» و«الشفا بتعريف حقوق المصطفى»',
      'The Two Foremost Classics on Describing & Loving the Prophet ﷺ — Al-Shama’il al-Muhammadiyyah & Al-Shifa',
      'Les deux plus grands classiques sur le portrait et les droits du Prophète ﷺ : Al-Shamâ’il et Al-Shifâ',
      'De twee voornaamste klassiekers over de beschrijving en rechten van de Profeet ﷺ',
      'Die beiden bedeutendsten Klassiker über Wesen, Gestalt und Rechte des Propheten ﷺ',
      'Hz. Peygamber’in ﷺ Hilyesi, Ahlakı ve Hukukuna Dair İki Ana Eser: Şemâil ve Şifâ',
      'Dua Kitab Induk tentang Sifat Fisik, Akhlak & Hak Nabi ﷺ: Asy-Syamail & Asy-Syifa',
      'I due massimi classici sulla descrizione e i diritti del Profeta ﷺ',
      'Los dos grandes clásicos sobre la descripción y los derechos del Profeta ﷺ'
    ),
    eraAr: '٢٠٩ – ٥٤٤ هـ · القرن ٣ و٦ الهجري',
    eraEn: '9th & 12th Centuries CE · 209–544 AH',
    primaryCategory: 'hadith-seerah',
    categories: ['hadith-seerah', 'tazkiyah', 'aqidah'],
    azharAccreditation: loc8(
      'كتابان من أعمدة مجالس الحديث والسيرة في الأزهر الشريف وجامع القرويين عبر القرون؛ يُقرآن بسندهما المتصل في وصف النبي ﷺ وتعظيم محبّته وحقوقه بضوابط الكتاب والسنّة.',
      'Two foundational pillars taught with unbroken chains at Al-Azhar and Al-Qarawiyyin for centuries—describing the Prophet’s ﷺ noble traits and the duty of loving and honoring him.',
      'Deux piliers enseignés à Al-Azhar et Al-Qarawiyyin depuis des siècles sur la personne et les droits du Prophète ﷺ.',
      'Twee hoekstenen van het onderwijs aan Al-Azhar over de gestalte, het karakter en de rechten van de Profeet ﷺ.',
      'Zwei seit Jahrhunderten an Al-Azhar gelehrte Grundwerke über Gestalt, Charakter und Rechte des Propheten ﷺ.',
      'Asırlardır El-Ezher’de ve İslam dünyasında okutulan, Peygamber sevgisinin iki temel kaynağı.',
      'Dua rujukan induk yang diajarkan berabad-abad di Al-Azhar tentang sifat mulia dan hak Rasulullah ﷺ.',
      'Due pilastri insegnati ad Al-Azhar da secoli sulla figura, il carattere e i diritti del Profeta ﷺ.',
      'Dos pilares enseñados en Al-Azhar durante siglos sobre la persona, carácter y derechos del Profeta ﷺ.'
    ),
    fatwaAlignmentNote: loc8(
      'نصوص صحيحة وموثّقة من الشمائل المحمدية للإمام الترمذي والشفا للقاضي عياض مع تخريج الصحيحين وبيان ضوابط المحبّة والاتباع.',
      'Authenticated chapters from al-Tirmidhi’s Al-Shama’il and Qadi Iyad’s Al-Shifa paired with Sahihayn verification.',
      'Chapitres authentifiés d’Al-Shamâ’il et d’Al-Shifâ appuyés sur les deux Sahîh.',
      'Geverifieerde hoofdstukken uit Al-Shama’il en Al-Shifa met Sahihayn-verwijzingen.',
      'Authentifizierte Kapitel aus Asch-Schama’il und Asch-Schifa mit Sahihain-Belegen.',
      'Sahihayn tahriçleriyle desteklenmiş Şemâil-i Şerîf ve Şifâ-i Şerîf bölümleri.',
      'Bab-bab terverifikasi dari Asy-Syamail dan Asy-Syifa disertai rujukan Shahihain.',
      'Capitoli autenticati da Al-Shama’il e Al-Shifa con riscontri dai due Sahih.',
      'Capítulos autenticados de Al-Shama’il y Al-Shifa con verificación de los dos Sahih.'
    ),
    biography: loc8(
      'تجمع هذه الموسوعة بين إمامين عظيمين أفردا مؤلفين خالدين في رسول الله ﷺ: الإمام الحافظ أبو عيسى محمد بن عيسى الترمذي (٢٠٩–٢٧٩هـ) الذي جمع في «الشمائل المحمدية» (٥٦ باباً) أدقّ أوصاف النبي ﷺ الخَلقية والخُلقية ولباسه وطعامه وابتسامته وعبادته، والإمام الفقيه المالكي القاضي عياض بن موسى اليحصبي (٤٧٦–٥٤٤هـ) الذي ألّف «الشفا بتعريف حقوق المصطفى» في بيان قدره ﷺ ووجوب محبته واتباعه والصلاة عليه.',
      'This encyclopedia unites two timeless masters devoted to the noble person of the Prophet ﷺ: Imam Abu Isa al-Tirmidhi (824–892 CE), whose 56-chapter “Al-Shama’il al-Muhammadiyyah” preserves the most vivid eyewitness portrait of the Prophet’s ﷺ appearance, dress, smile, meals, and devotion; and Imam Qadi Iyad al-Yahsubi (1083–1149 CE), whose “Al-Shifa” illuminates the Prophet’s ﷺ rank, perfection of character, and the believers’ duty of love, obedience, and sending blessings upon him.',
      'Réunit deux chefs-d’œuvre éternels consacrés au Prophète ﷺ : Al-Shamâ’il d’al-Tirmidhî et Al-Shifâ de Qâdî ‘Iyâd.',
      'Verenigt twee tijdloze meesterwerken over de Profeet ﷺ: Al-Shama’il van al-Tirmidhi en Al-Shifa van Qadi Iyad.',
      'Vereint zwei zeitlose Meisterwerke über den Propheten ﷺ: Asch-Schama’il von at-Tirmidhi und Asch-Schifa von Qadi Iyad.',
      'Hz. Peygamber’in ﷺ hilye ve hukukuna dair iki ölümsüz eseri bir araya getirir: Tirmizî’nin Şemâil’i ve Kâdî İyâz’ın Şifâ’sı.',
      'Menghimpun dua karya abadi tentang Rasulullah ﷺ: Asy-Syamail karya Imam At-Tirmidzi dan Asy-Syifa karya Qadhi Iyadh.',
      'Unisce due capolavori eterni dedicati al Profeta ﷺ: Al-Shama’il di al-Tirmidhi e Al-Shifa di Qadi Iyad.',
      'Reúne dos obras maestras eternas sobre el Profeta ﷺ: Al-Shama’il de al-Tirmidhi y Al-Shifa de Qadi Iyad.'
    ),
    signatureQuoteAr: '«من أحبّ شيئاً آثره وآثر موافقته؛ فالصادق في حبّ النبي ﷺ من تظهر علامة ذلك عليه من الاقتداء به واتباع سنّته وكثرة ذكره والشوق إلى لقائه.» — القاضي عياض',
    signatureQuoteEn: '“Whoever truly loves someone prefers what pleases them; the sign of sincere love for the Prophet ﷺ is following his example, honoring his Sunnah, sending abundant blessings upon him, and longing to meet him.” — Qadi Iyad',
    landmarkWorksAr: [
      'الشمائل المحمدية (٥٦ باباً) — الإمام أبو عيسى الترمذي',
      'الشفا بتعريف حقوق المصطفى (٤ أقسام) — القاضي عياض',
    ],
    landmarkWorksEn: [
      'Al-Shama’il al-Muhammadiyyah (56 Chapters) — Imam al-Tirmidhi',
      'Al-Shifa bi-Ta’rif Huquq al-Mustafa (4 Parts) — Qadi Iyad',
    ],
    volumes: [
      {
        id: 'shamail-shifa-v1',
        number: 1,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الأول: الشمائل المحمدية (١) — الخَلْق الشريف والهيئة والملبس والطعام',
          'Volume 1: Al-Shama’il al-Muhammadiyyah (1) — Noble Appearance, Dress & Meals',
          'Volume 1 : Al-Shamâ’il (1) — Portrait noble, tenue et repas du Prophète ﷺ',
          'Deel 1: Al-Shama’il (1) — Edele verschijning, kleding en maaltijden ﷺ',
          'Band 1: Asch-Schama’il (1) — Edle Erscheinung, Kleidung und Speisegewohnheiten ﷺ',
          '1. Cilt: Şemâil-i Şerîf (1) — Hilye-i Saadet, Kıyafet ve Yeme Adabı',
          'Jilid 1: Asy-Syamail (1) — Postur Mulia, Busana & Adab Makan Nabi ﷺ',
          'Volume 1: Al-Shama’il (1) — Aspetto nobile, vestiario e pasti del Profeta ﷺ',
          'Volumen 1: Al-Shama’il (1) — Noble aspecto, vestimenta y comidas del Profeta ﷺ'
        ),
        subtitle: loc8(
          'وصف وجهه الشريف وقامته وخاتم النبوة ومشيته ورائحته الزكية وأدبه في الملبس والطعام',
          'Eyewitness descriptions of his luminous face, stature, Seal of Prophethood, dignified walk, fragrance, dress, and dining humility',
          'Témoignages sur son visage lumineux, sa stature, son sceau, sa démarche, son parfum et sa sobriété',
          'Ooggetuigenverslagen over zijn stralende gezicht, houding, zegel, gang, geur en eenvoud',
          'Augenzeugenberichte über sein leuchtendes Antlitz, seine Haltung, sein Siegel, seinen Gang und seine Schlichtheit',
          'Mübarek siması, boyu, nübüvvet mührü, yürüyüşü, güzel kokusu, giyimi ve sofradaki tevazuu',
          'Kesaksian sahabat tentang wajah bercahaya, postur, khatam nubuwwah, cara berjalan, wewangian, dan kesederhanaannya',
          'Testimonianze sul volto luminoso, la statura, il sigillo, il portamento, il profumo e la sobrietà',
          'Testimonios sobre su rostro luminoso, estatura, Sello de la Profecía, caminar, fragancia y sencillez'
        ),
        chapters: [
          {
            id: 'shamail-shifa-v1-c1',
            category: 'hadith-seerah',
            title: loc8(
              'وصف خَلْق رسول الله ﷺ كأنك تراه (أبواب الوجه والشعر والمشية والملبس)',
              'Seeing the Prophet ﷺ Through Companion Descriptions: Face, Hair, Walk & Dress',
              'Voir le Prophète ﷺ à travers les récits des Compagnons : visage, démarche et tenue',
              'De Profeet ﷺ door de ogen van de Metgezellen: gelaat, houding, gang en kleding',
              'Der Prophet ﷺ in den Berichten der Gefährten: Antlitz, Gang und Kleidung',
              'Sahabe Anlatımıyla Hz. Peygamber’in ﷺ Hilyesi: Yüzü, Saçı, Yürüyüşü ve Giyimi',
              'Melihat Rasulullah ﷺ Lewat Kesaksian Sahabat: Wajah, Rambut, Cara Berjalan & Busana',
              'Vedere il Profeta ﷺ attraverso i Compagni: volto, portamento e vestiario',
              'Ver al Profeta ﷺ a través de los Compañeros: rostro, cabello, caminar y vestimenta'
            ),
            summary: loc8(
              'خلاصة أبواب الإمام الترمذي في الوصف الخَلقي الشريف، وجمعُ الروايات الصحيحة عن علي وأنس والبراء وجابر بن سمرة رضي الله عنهم.',
              'Summary of Imam al-Tirmidhi’s eyewitness chapters from Ali, Anas, al-Bara’, and Jabir ibn Samurah depicting the Prophet’s ﷺ radiant countenance, balanced stature, cleanliness, and modest dignity.',
              'Synthèse des chapitres d’al-Tirmidhî d’après ‘Alî, Anas, al-Barâ’ et Jâbir sur le portrait du Prophète ﷺ.',
              'Overzicht van al-Tirmidhi’s ooggetuigenhoofdstukken van Ali, Anas, al-Bara’ en Jabir.',
              'Zusammenfassung von at-Tirmidhis Augenzeugenkapiteln nach Ali, Anas, al-Bara’ und Dschabir.',
              'Hz. Ali, Enes, Berâ ve Câbir’den (r.a.) rivayetle Efendimizin ﷺ mübarek hilyesi.',
              'Ringkasan bab-bab Asy-Syamail dari riwayat Ali, Anas, Al-Bara’, dan Jabir tentang postur mulia Nabi ﷺ.',
              'Sintesi dei capitoli di al-Tirmidhi dai racconti di Ali, Anas, al-Bara’ e Jabir.',
              'Síntesis de los capítulos de al-Tirmidhi según Ali, Anas, al-Bara’ y Jabir sobre el noble aspecto del Profeta ﷺ.'
            ),
            bodyAr:
              'رتّب الإمام أبو عيسى الترمذي «الشمائل المحمدية» في ٥٦ باباً دقيقاً حتى صار القارئ يرى النبي ﷺ بعين قلبه. فيصف الصحابة وجهه الشريف بأنه أزهر مشرق مستدير كالقمر ليلة البدر، إذا سُرّ استنار وجهه كأنه قطعة قمر؛ وكان ربعة من القوم ليس بالطويل البائن ولا بالقصير، بعيد ما بين المنكبين، ليّن الكفّ أطيب من الديباج والحرير، طيّب الريح من غير تكلّف.\n\nأما لباسه وطعامه فكانا آيةً في النظافة والبساطة والامتنان: يحبّ القميص الأبيض النظيف، ويبدأ باليمين في شأنه كله، ويحبّ الطيب، ولم يَعِب طعاماً قط بل إن اشتهاه أكله وإلا تركه في أدب، ويأكل على الأرض تواضعاً ويقول: «إنما أنا عبد آكل كما يأكل العبد وأجلس كما يجلس العبد».',
            bodyEn:
              'Imam al-Tirmidhi organized “Al-Shama’il al-Muhammadiyyah” into 56 vivid chapters so every generation could know the Prophet ﷺ intimately. Companions described his countenance as luminous as the full moon—shining with unmistakable joy whenever pleased—of medium, well-proportioned stature, broad shoulders, palms softer than silk, and naturally sweet fragrance.\n\nHis clothing and dining reflected cleanliness, simplicity, and gratitude: he loved clean white garments, preferred fragrance and starting from the right, never criticized any dish served to him, and ate with humble simplicity, saying: “I am only a servant; I eat as a servant eats and sit as a servant sits.”',
            keyRulingsAr: [
              'الجمال النبوي جمع بين البهاء والنظافة وحسن الهيئة وبين البساطة والبعد عن الترف والكبر.',
              'معرفة شمائله ﷺ تُورث المحبّة الصادقة وتُقرّب صورته الشريفة إلى قلوب الكبار والصغار.',
            ],
            keyRulingsEn: [
              'Prophetic dignity harmonized cleanliness, grace, and beauty with humble simplicity.',
              'Learning the Shama’il awakens warm, living love for the Prophet ﷺ across all ages.',
            ],
            proof: {
              type: 'hadith',
              textAr: 'عن جابر بن سمرة رضي الله عنه: «رأيتُ رسول الله ﷺ في ليلة إضحيان فجعلتُ أنظر إلى رسول الله ﷺ وإلى القمر، فلهو عندي أحسن من القمر.»',
              translationEn: 'Jabir ibn Samurah said: “I saw the Messenger of Allah ﷺ on a bright moonlit night; I kept looking at him and at the full moon, and to me he was more handsome than the moon.”',
              sourceAr: 'الشمائل المحمدية للترمذي (١٠) وسنن الترمذي (٢٨١١ — حسن)',
              sourceEn: 'Al-Shama’il al-Muhammadiyyah (10) & Sunan at-Tirmidhi (2811)',
            },
            sourceCitationAr: 'الشمائل المحمدية (أبواب الخَلق والملبس والطعام) — الإمام الترمذي',
            sourceCitationEn: 'Al-Shama’il al-Muhammadiyyah (Appearance, Dress & Dining) — Imam al-Tirmidhi',
            azharVerificationNoteAr: 'معتمد ومقروء بسنده في مجالس الشمائل بالأزهر الشريف.',
            azharVerificationNoteEn: 'Taught with unbroken transmission in Al-Azhar Shama’il circles.',
            keywords: ['الشمائل المحمدية', 'وصف الرسول', 'خلق النبي', 'الترمذي', 'خاتم النبوة', 'لباس النبي'],
          },
        ],
      },
      {
        id: 'shamail-shifa-v2',
        number: 2,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثاني: الشمائل المحمدية (٢) — الابتسامة والتواضع والمزاح والعبادة',
          'Volume 2: Al-Shama’il al-Muhammadiyyah (2) — Smile, Humility, Gentle Humor & Worship',
          'Volume 2 : Al-Shamâ’il (2) — Sourire, humilité, humour délicat et dévotion',
          'Deel 2: Al-Shama’il (2) — Glimlach, nederigheid, zachte humor en aanbidding',
          'Band 2: Asch-Schama’il (2) — Lächeln, Bescheidenheit, sanfter Humor und Hingabe',
          '2. Cilt: Şemâil-i Şerîf (2) — Tebessümü, Tevazuu, Latifesi ve İbadeti',
          'Jilid 2: Asy-Syamail (2) — Senyuman, Kerendahan Hati, Canda Mulia & Ibadah',
          'Volume 2: Al-Shama’il (2) — Sorriso, umiltà, umorismo gentile e devozione',
          'Volumen 2: Al-Shama’il (2) — Sonrisa, humildad, humor amable y devoción'
        ),
        subtitle: loc8(
          'طباعه اليومية مع أهله وأصحابه: كان أكثر الناس تبسماً، يمازح ولا يقول إلا حقاً، ويخدم أهله، ويقوم الليل شكراً',
          'His daily warmth: smiling constantly, joking only with truth, serving at home, and standing in grateful night prayer',
          'Sa chaleur quotidienne : sourire constant, humour véridique, service au foyer et prière nocturne',
          'Zijn dagelijkse warmte: stralende glimlach, waarheidsgetrouwe humor, hulp thuis en nachtgebed',
          'Seine tägliche Wärme: stetes Lächeln, wahrhaftiger Humor, Hilfe im Haus und Nachtgebet',
          'Günlük nezaketi: daima mütebessim oluşu, hak olan latifeleri, ev işlerine yardımı ve teheccüdü',
          'Kehangatan hariannya: selalu tersenyum, bercanda hanya dengan kebenaran, membantu keluarga, dan qiyamullail',
          'Il suo calore quotidiano: sorriso costante, umorismo veritiero, aiuto domestico e preghiera notturna',
          'Su calidez diaria: sonrisa constante, humor veraz, servicio en casa y oración nocturna'
        ),
        chapters: [
          {
            id: 'shamail-shifa-v2-c1',
            category: 'hadith-seerah',
            title: loc8(
              'طباع النبي ﷺ في مجلسه ومزاحه وتواضعه وقيامه وبكائه',
              'The Prophet’s ﷺ Habits in Gathering, Truthful Humor, Humility & Devotion',
              'Les habitudes du Prophète ﷺ : assemblées, humour véridique, humilité et recueillement',
              'De gewoonten van de Profeet ﷺ in gezelschap, oprechte humor, nederigheid en devotie',
              'Die Gewohnheiten des Propheten ﷺ in Gesellschaft, Humor, Bescheidenheit und Hingabe',
              'Hz. Peygamber’in ﷺ Meclis Adabı, Latifeleri, Tevazuu ve İbadetteki Haşyeti',
              'Kebiasaan Mulia Nabi ﷺ dalam Majelis, Canda Jujur, Tawadhu & Tangis Ibadah',
              'Le abitudini del Profeta ﷺ in compagnia, umorismo sincero, umiltà e devozione',
              'Los hábitos del Profeta ﷺ en reunión, humor veraz, humildad y devoción'
            ),
            summary: loc8(
              'صورة حية للنبوّة الإنسانية الرحيمة في أبواب الترمذي: كيف كان ﷺ يُدخل السرور على الصغير والكبير، ويعيش بين الناس بلا حجاب ولا تكبّر.',
              'A living portrait of humane Prophethood in al-Tirmidhi’s chapters: bringing joy to children and elders, mixing effortlessly with all, and living without barrier or pretension.',
              'Portrait vivant de la prophétie miséricordieuse : apporter joie aux petits et grands sans barrière ni orgueil.',
              'Een levend portret van barmhartig profeetschap: vreugde brengen aan jong en oud zonder hoogmoed.',
              'Ein lebendiges Bild barmherzigen Prophetentums: Freude schenken ohne Hochmut oder Distanz.',
              'Küçük büyük herkesi sevindiren, kimseyle arasına perde koymayan şefkatli peygamberlik tablosu.',
              'Potret hidup kenabian penuh kasih: membahagiakan anak kecil dan orang tua tanpa sekat kesombongan.',
              'Ritratto vivo di profezia misericordiosa: portare gioia a grandi e piccoli senza barriere né superbia.',
              'Retrato vivo de profecía misericordiosa: alegrar a grandes y pequeños sin barreras ni soberbia.'
            ),
            bodyAr:
              'من أرقّ أبواب «الشمائل المحمدية» أبواب «ضحكه ومزاحه وتواضعه وخلقه وعبادته ﷺ». فقد كان جُلّ ضحكه التبسّم، وكان يداعب أصحابه وأهله ليُدخل السرور على قلوبهم دون أن يقول إلا حقاً؛ فقال للصغير «يا أبا عمير ما فعل النُّغَير؟» مواساةً له في طائره، وقال للعجوز مداعباً «لا يدخل الجنة عجوز» ثم بشّرها بأن الله ينشئ أهل الجنة شباباً أبكاراً.\n\nومع هذا اللطف البالغ، كان أشدّ الناس حياءً من العذراء في خدرها، وأعظمهم عبادةً وشكراً، وأحرصهم على قضاء حوائج الضعفاء والأرامل، ولم يُرَ مادّاً رجليه بين أصحابه قط، ولا مقاطعاً لمتحدّث حتى يفرغ.',
            bodyEn:
              'Among the most moving sections of “Al-Shama’il” are the chapters on the Prophet’s ﷺ smile, gentle humor, humility, and devotion. His laughter was nearly always a radiant smile; he comforted a little boy whose pet bird had died (“O Abu Umayr, what happened to the little sparrow?”) and playfully reassured an elderly woman that everyone enters Paradise restored to youth—always speaking pure truth.\n\nPaired with this warmth was extraordinary modesty, grateful night prayer, tireless care for widows and the vulnerable, and unmatched courtesy: never stretching his legs disrespectfully in company and never interrupting anyone speaking to him.',
            keyRulingsAr: [
              'المزاح اللطيف الصادق الذي يُؤلّف القلوب ولا يؤذي أحداً من سنّة النبي ﷺ وجمال طباعه.',
              'التواضع الحقيقي يزيد صاحبه هيبةً ومحبّة في قلوب الناس.',
            ],
            keyRulingsEn: [
              'Warm, truthful humor that uplifts hearts without hurting anyone is part of Prophetic grace.',
              'Genuine humility elevates a person’s dignity and endears them to others.',
            ],
            proof: {
              type: 'hadith',
              textAr: 'عن أبي هريرة رضي الله عنه قالوا: يا رسول الله إنك تُداعبنا! قال: «إني لا أقول إلا حقاً.»',
              translationEn: 'The Companions asked: “O Messenger of Allah, you joke with us?” He replied: “Indeed, I never speak anything except the truth.”',
              sourceAr: 'الشمائل المحمدية للترمذي (٢٣٨) وسنن الترمذي (١٩٩٠ — صحيح)',
              sourceEn: 'Al-Shama’il al-Muhammadiyyah (238) & Sunan at-Tirmidhi (1990 — Sahih)',
            },
            sourceCitationAr: 'الشمائل المحمدية (أبواب الضحك والمزاح والتواضع والعبادة) — الإمام الترمذي',
            sourceCitationEn: 'Al-Shama’il al-Muhammadiyyah (Humor, Humility & Worship) — Imam al-Tirmidhi',
            azharVerificationNoteAr: 'ثابت بالأسانيد الصحيحة في الشمائل والصحيحين.',
            azharVerificationNoteEn: 'Established via authentic chains in Al-Shama’il and Sahihayn.',
            keywords: ['طباع الرسول', 'تبسم النبي', 'مزاح النبي', 'تواضع النبي', 'الشمائل المحمدية'],
          },
        ],
      },
      {
        id: 'shamail-shifa-v3',
        number: 3,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثالث: الشفا بتعريف حقوق المصطفى (١) — تعظيم قدره ﷺ وكمالاته',
          'Volume 3: Al-Shifa by Qadi Iyad (1) — Exalted Rank & Prophetic Perfection ﷺ',
          'Volume 3 : Al-Shifâ de Qâdî ‘Iyâd (1) — Rang sublime et perfections du Prophète ﷺ',
          'Deel 3: Al-Shifa van Qadi Iyad (1) — Verheven rang en volmaakte eigenschappen ﷺ',
          'Band 3: Asch-Schifa von Qadi Iyad (1) — Erhabener Rang und Vollkommenheit des Propheten ﷺ',
          '3. Cilt: Şifâ-i Şerîf (1) — Hz. Peygamber’in ﷺ Yüce Kadri ve Kemâlâtı',
          'Jilid 3: Asy-Syifa Qadhi Iyadh (1) — Kemuliaan Kedudukan & Kesempurnaan Akhlak Nabi ﷺ',
          'Volume 3: Al-Shifa di Qadi Iyad (1) — Eccelso rango e perfezione del Profeta ﷺ',
          'Volumen 3: Al-Shifa de Qadi Iyad (1) — Rango excelso y perfecciones del Profeta ﷺ'
        ),
        subtitle: loc8(
          'ثناء الله تعالى على نبيه في القرآن الكريم، وكماله الخُلقي، وعصمته، ودلائل نبوته الباهرة',
          'Allah’s praise of His Messenger in the Quran, perfection of his morals, prophetic protection, and clear proofs of Prophethood',
          'L’éloge d’Allah envers Son Messager dans le Coran, sa perfection morale et les preuves de sa prophétie',
          'Allahs lof voor Zijn Boodschapper in de Koran, zijn morele volmaaktheid en bewijzen van profeetschap',
          'Allahs Lob für Seinen Gesandten im Koran, seine sittliche Vollkommenheit und Zeichen seines Prophetentums',
          'Kur’an’da Allah’ın Peygamberimize övgüsü, ahlakî kemali ve nübüvvet delilleri',
          'Pujian Allah kepada Nabi ﷺ dalam Al-Qur’an, kesempurnaan akhlak, ishmah, dan bukti kenabian',
          'La lode di Allah al Suo Messaggero nel Corano, perfezione morale e segni della profezia',
          'La alabanza de Allah a Su Mensajero en el Corán, su perfección moral y signos de profecía'
        ),
        chapters: [
          {
            id: 'shamail-shifa-v3-c1',
            category: 'hadith-seerah',
            title: loc8(
              'تعظيم الله تعالى لقدر نبيه ﷺ وكماله الجامع في كتاب «الشفا»',
              'Allah’s Exaltation of His Prophet ﷺ & His Comprehensive Excellence in Al-Shifa',
              'L’exaltation du Prophète ﷺ par Allah et son excellence globale dans Al-Shifâ',
              'Allahs verheffing van Zijn Profeet ﷺ en zijn alomvattende voortreffelijkheid in Al-Shifa',
              'Allahs Ehrung Seines Propheten ﷺ und seine umfassende Vorzüglichkeit in Asch-Schifa',
              'Şifâ-i Şerîf’te Yüce Allah’ın Peygamberine Verdiği Değer ve Kemâl Sıfatları',
              'Pengagungan Allah terhadap Kedudukan Nabi ﷺ dalam Kitab Asy-Syifa',
              'L’esaltazione del Profeta ﷺ da parte di Allah in Al-Shifa',
              'La exaltación de Allah hacia Su Profeta ﷺ en Al-Shifa'
            ),
            summary: loc8(
              'كيف استنبط القاضي عياض من آيات القرآن الكريم عظيم منزلة النبي ﷺ: نداء الله له بالنبوة والرسالة، والقسم بحياته، ووصفه بالرحمة للعالمين والخلق العظيم.',
              'How Qadi Iyad draws from the Quran to illuminate the Prophet’s ﷺ singular honor: Allah addressing him by Prophetic titles, swearing by his life, and naming him a mercy to all worlds.',
              'Comment Qâdî ‘Iyâd dégage du Coran la dignité unique du Prophète ﷺ comme miséricorde pour l’univers.',
              'Hoe Qadi Iyad vanuit de Koran de unieke waardigheid van de Profeet ﷺ als barmhartigheid belicht.',
              'Wie Qadi Iyad aus dem Koran die einzigartige Würde des Propheten ﷺ als Barmherzigkeit entfaltet.',
              'Kâdî İyâz’ın Kur’an ayetlerinden çıkardığı Peygamberimizin eşsiz kadri ve âlemlere rahmet oluşu.',
              'Bagaimana Qadhi Iyadh menggali kemuliaan Nabi ﷺ dari Al-Qur’an sebagai rahmat bagi semesta alam.',
              'Come Qadi Iyad illumina dal Corano l’eccelsa dignità del Profeta ﷺ quale misericordia per i mondi.',
              'Cómo Qadi Iyad extrae del Corán la singular dignidad del Profeta ﷺ como misericordia para los mundos.'
            ),
            bodyAr:
              'يُعدّ كتاب «الشفا بتعريف حقوق المصطفى ﷺ» للقاضي عياض من أشهر وأحبّ ما كُتب في تاريخ الإسلام؛ فقد أظهر فيه من آيات القرآن الكريم ما يشرح الصدر بقدر النبي ﷺ: أن الله تعالى نادى جميع الأنبياء بأسمائهم وناداه بالوصف الشريف ﴿يَا أَيُّهَا النَّبِيُّ﴾ و﴿يَا أَيُّهَا الرَّسُولُ﴾، وأقسم بحياته ﴿لَعَمْرُكَ﴾، وقرن طاعته بطاعته، واصطفاه رحمةً للعالمين.\n\nويجمع القاضي عياض أصول كماله ﷺ الخُلقية: كمال العقل والحكمة والفصاحة والرحمة والشجاعة والكرم والحلم والحياء والزهد والعدل، ليُدرك القارئ أن محبّة رسول الله ﷺ نابعة من معرفة حقيقية بجمال سيرته وعظمة رسالته.',
            bodyEn:
              'Qadi Iyad’s “Al-Shifa” is among the most beloved classics in Islamic history. Drawing directly from the Quran, he highlights how Allah addressed earlier prophets by name while addressing Muhammad ﷺ by his honored titles—“O Prophet,” “O Messenger”—swore by his noble life, linked obedience to him with obedience to Allah, and sent him as a mercy to all worlds.\n\nQadi Iyad then surveys his comprehensive virtues—intellect, eloquence, mercy, courage, generosity, forbearance, modesty, and justice—showing that love of the Prophet ﷺ springs naturally from true knowledge of his sublime character.',
            keyRulingsAr: [
              'تعظيم النبي ﷺ وتوقيره جزء أصيل من الإيمان، مع التزام حدّ العبودية والرسالة بلا غلوّ ولا إطراء منهيّ عنه.',
              'القرآن الكريم هو المعجزة الكبرى الباقية الدالة على صدق رسالته ﷺ إلى يوم القيامة.',
            ],
            keyRulingsEn: [
              'Revering the Prophet ﷺ is integral to faith, always within the Quranic balance of honoring him as Allah’s servant and Messenger without excess.',
              'The Noble Quran stands as his enduring miracle testifying to his Prophethood across all ages.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿إِنَّا أَرْسَلْنَاكَ شَاهِدًا وَمُبَشِّرًا وَنَذِيرًا ۝ لِّتُؤْمِنُوا بِاللَّهِ وَرَسُولِهِ وَتُعَزِّرُوهُ وَتُوَقِّرُوهُ﴾',
              translationEn: '“Indeed, We have sent you as a witness, a bringer of good tidings, and a warner—that you may believe in Allah and His Messenger, and honor and revere him.”',
              sourceAr: 'سورة الفتح — الآيتان ٨–٩',
              sourceEn: 'Surah Al-Fath (48:8–9)',
            },
            sourceCitationAr: 'الشفا بتعريف حقوق المصطفى (القسم الأول) — القاضي عياض',
            sourceCitationEn: 'Al-Shifa bi-Ta’rif Huquq al-Mustafa (Part 1) — Qadi Iyad',
            azharVerificationNoteAr: 'من أمهات كتب السيرة والشمائل المقروءة في الأزهر بضابط العقيدة السنية.',
            azharVerificationNoteEn: 'Classic Al-Azhar reference read within balanced Sunni creed.',
            keywords: ['الشفا', 'القاضي عياض', 'حقوق المصطفى', 'تعظيم النبي', 'في حب رسول الله'],
          },
        ],
      },
      {
        id: 'shamail-shifa-v4',
        number: 4,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الرابع: الشفا بتعريف حقوق المصطفى (٢) — وجوب محبته ﷺ وعلاماتها والصلاة عليه',
          'Volume 4: Al-Shifa by Qadi Iyad (2) — Loving the Prophet ﷺ, Signs of Love & Salawat',
          'Volume 4 : Al-Shifâ de Qâdî ‘Iyâd (2) — L’amour du Prophète ﷺ, ses signes et la prière sur lui',
          'Deel 4: Al-Shifa van Qadi Iyad (2) — Liefde voor de Profeet ﷺ, tekenen en zegeningen',
          'Band 4: Asch-Schifa von Qadi Iyad (2) — Liebe zum Propheten ﷺ, Zeichen und Segenswünsche',
          '4. Cilt: Şifâ-i Şerîf (2) — Peygamber Sevgisi, Alametleri ve Salât ü Selâm',
          'Jilid 4: Asy-Syifa Qadhi Iyadh (2) — Kewajiban Mencintai Nabi ﷺ, Tanda & Shalawat',
          'Volume 4: Al-Shifa di Qadi Iyad (2) — L’amore per il Profeta ﷺ, i suoi segni e le benedizioni',
          'Volumen 4: Al-Shifa de Qadi Iyad (2) — Amar al Profeta ﷺ, signos de amor y Salawat'
        ),
        subtitle: loc8(
          'حقوق النبي ﷺ على أمّته: الإيمان به، محبته فوق النفس والمال، اتباع سنّته، وكثرة الصلاة والسلام عليه',
          'The believers’ duties toward the Prophet ﷺ: true faith, supreme love, living his Sunnah, and abundant Salawat',
          'Les devoirs envers le Prophète ﷺ : foi, amour sincère, suivi de la Sunna et prières sur lui',
          'Plichten jegens de Profeet ﷺ: geloof, oprechte liefde, navolging en veelvuldige Salawat',
          'Pflichten gegenüber dem Propheten ﷺ: Glaube, aufrichtige Liebe, Nachfolge und Salawat',
          'Ümmetin Peygamber’e ﷺ karşı hakları: iman, muhabbet, sünnete ittiba ve bol salavat',
          'Hak Nabi ﷺ atas umatnya: iman, cinta tulus, ittiba sunnah, dan memperbanyak shalawat',
          'Doveri verso il Profeta ﷺ: fede, amore sincero, fedeltà alla Sunna e abbondanti Salawat',
          'Deberes hacia el Profeta ﷺ: fe, amor supremo, seguir su Sunnah y abundantes Salawat'
        ),
        chapters: [
          {
            id: 'shamail-shifa-v4-c1',
            category: 'hadith-seerah',
            title: loc8(
              'علامات صدق محبّة رسول الله ﷺ وفضل الصلاة والسلام عليه',
              'True Signs of Loving the Prophet ﷺ & Virtues of Sending Salawat',
              'Signes authentiques de l’amour du Prophète ﷺ et vertus de la prière sur lui',
              'Ware tekenen van liefde voor de Profeet ﷺ en de deugden van Salawat',
              'Wahre Zeichen der Liebe zum Propheten ﷺ und Tugenden der Segenswünsche',
              'Resûlullah’ı ﷺ Sevmenin Gerçek Alametleri ve Salavatın Fazileti',
              'Tanda Kejujuran Cinta kepada Rasulullah ﷺ dan Keutamaan Shalawat',
              'Segni autentici dell’amore per il Profeta ﷺ e virtù delle Salawat',
              'Signos verdaderos del amor al Profeta ﷺ y virtudes de las Salawat'
            ),
            summary: loc8(
              'كيف بيّن القاضي عياض العلامات العملية لصدق المحبّة النبوية: الاقتداء بخلقه وسنته، كثرة الصلاة عليه، محبة القرآن والصحابة وآل البيت، والشوق إلى رؤيته على الحوض.',
              'Qadi Iyad’s practical signs of genuine love for the Prophet ﷺ: living his ethics and Sunnah, abundant Salawat, loving the Quran, his family and Companions, and longing to meet him.',
              'Les signes pratiques de l’amour du Prophète ﷺ selon Qâdî ‘Iyâd : suivre sa Sunna, multiplier les prières sur lui et aimer le Coran.',
              'Qadi Iyads praktische tekenen van oprechte liefde: leven naar zijn Soenna, Salawat en liefde voor de Koran.',
              'Qadi Iyads praktische Zeichen wahrer Liebe: seine Sunna leben, Salawat sprechen und den Koran lieben.',
              'Kâdî İyâz’a göre Peygamber sevgisinin pratik alametleri: sünnete ittiba, salavat ve Kur’an sevgisi.',
              'Tanda nyata cinta Nabi ﷺ menurut Qadhi Iyadh: meneladani akhlaknya, memperbanyak shalawat, dan mencintai Al-Qur’an.',
              'I segni pratici dell’amore per il Profeta ﷺ secondo Qadi Iyad: vivere la Sunna, Salawat e amore per il Corano.',
              'Los signos prácticos del amor al Profeta ﷺ según Qadi Iyad: vivir su Sunnah, Salawat y amar el Corán.'
            ),
            bodyAr:
              'يُفرد القاضي عياض في القسم الثاني من «الشفا» فصولاً بديعة في «محبّة النبي ﷺ وعلاماتها»، فيقرّر أن المحبّة الحقيقية لا تقف عند الدعوى اللسانية، بل تظهر في أربع علامات صادقة: أوّلها الاقتداء به واتباع سنّته وأخلاقه؛ وثانيها كثرة ذكره والصلاة والسلام عليه كلّما ذُكر؛ وثالثها محبّة كتاب الله الذي جاء به ومحبّة آل بيته وأصحابه؛ ورابعها الشوق القلبي إلى لقائه ومرافقته في الجنة.\n\nثم يبيّن فضل الصلاة على النبي ﷺ التي أمر الله بها المؤمنين، وأن من صلّى عليه صلاةً صلّى الله عليه بها عشراً، وأنها سبب لتفريج الهموم وغفران الذنوب والقرب منه ﷺ يوم القيامة.',
            bodyEn:
              'In the second part of “Al-Shifa,” Qadi Iyad lays out unmistakable signs of genuine love for the Messenger ﷺ beyond mere words: first, emulating his character and Sunnah; second, frequently mentioning him and sending blessings (Salawat); third, loving the Quran he brought along with his household and Companions; and fourth, heartfelt longing to meet him in Paradise.\n\nHe then highlights the immense blessings of sending Salawat upon the Prophet ﷺ—that Allah sends tenfold mercy upon whoever sends a single blessing upon him, relieving distress and drawing the believer near to him on the Day of Judgment.',
            keyRulingsAr: [
              'محبّة النبي ﷺ واجبة من أصول الإيمان، وأصدق برهان عليها اتباع هديه وأخلاقه.',
              'الإكثار من الصلاة والسلام على النبي ﷺ — خصوصاً يوم الجمعة — من أعظم أبواب الفرج والبركة.',
            ],
            keyRulingsEn: [
              'Loving the Prophet ﷺ is an article of faith proven most truthfully through following his character and Sunnah.',
              'Abundant Salawat upon the Prophet ﷺ—especially on Fridays—is a great doorway to peace and relief.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ.»',
              translationEn: '“None of you truly believes until I am more beloved to him than his father, his child, and all of humanity.”',
              sourceAr: 'صحيح البخاري (١٥) وصحيح مسلم (٤٤)',
              sourceEn: 'Sahih al-Bukhari (15) & Sahih Muslim (44)',
            },
            sourceCitationAr: 'الشفا بتعريف حقوق المصطفى (القسم الثاني: باب محبته والصلاة عليه) — القاضي عياض',
            sourceCitationEn: 'Al-Shifa (Part 2: Love of the Prophet & Salawat) — Qadi Iyad',
            azharVerificationNoteAr: 'مبنيّ على الصحيحين ومنهج أهل السنّة في تعظيم النبي ﷺ واتباعه.',
            azharVerificationNoteEn: 'Grounded in Sahihayn and mainstream Sunni devotion.',
            keywords: ['حب رسول الله', 'في حب رسول الله', 'الشفا', 'القاضي عياض', 'الصلاة على النبي', 'علامات حب النبي'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 18. NADRAT AL-NA'IM — 12-VOLUME ENCYCLOPEDIA OF PROPHETIC CHARACTER
  // =========================================================================
  {
    id: 'nadrat-al-naim',
    order: 17,
    monogramAr: 'ن',
    monogramLatin: 'NN',
    name: loc8(
      'موسوعة «نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ»',
      'Encyclopedia “Nadrat al-Na’im” on the Noble Character of the Prophet ﷺ',
      'Encyclopédie « Nadrat al-Na‘îm » sur les nobles vertus du Prophète ﷺ',
      'Encyclopedie “Nadrat al-Na’im” over het edele karakter van de Profeet ﷺ',
      'Enzyklopädie „Nadrat an-Na’im“ über die edlen Tugenden des Propheten ﷺ',
      '“Nadretü’n-Naîm” Hz. Peygamber’in ﷺ Yüce Ahlak Ansiklopedisi',
      'Ensiklopedia “Nadratun Na’im” tentang Kemuliaan Akhlak Rasulullah ﷺ',
      'Enciclopedia “Nadrat al-Na’im” sulle nobili virtù del Profeta ﷺ',
      'Enciclopedia “Nadrat al-Na’im” sobre las nobles virtudes del Profeta ﷺ'
    ),
    shortName: loc8(
      'نضرة النعيم',
      'Nadrat al-Na’im',
      'Nadrat al-Na‘îm',
      'Nadrat al-Na’im',
      'Nadrat an-Na’im',
      'Nadretü’n-Naîm',
      'Nadratun Na’im',
      'Nadrat al-Na’im',
      'Nadrat al-Na’im'
    ),
    epithet: loc8(
      'أضخم موسوعة علمية في أخلاق الرسول ﷺ (١٢ مجلداً) · خلاصة منهجية شاملة للتخلية والتحلية والطباع النبوية',
      'The Monumental 12-Volume Encyclopedia of Prophetic Ethics — Complete Thematic Synthesis of Noble Virtues & Moral Refinement',
      'La monumentale encyclopédie en 12 volumes des vertus prophétiques — synthèse thématique complète',
      'De monumentale 12-delige encyclopedie van profetische ethiek — complete thematische synthese',
      'Die monumentale 12-bändige Enzyklopädie prophetischer Ethik — vollständige thematische Synthese',
      '12 Ciltlik Dev Peygamber Ahlakı Ansiklopedisinin Kapsamlı Tematik Özeti',
      'Ensiklopedia Monumental 12 Jilid Akhlak Nabi ﷺ — Sintesis Tematik Lengkap',
      'La monumentale enciclopedia in 12 volumi dell’etica profetica — sintesi tematica completa',
      'La monumental enciclopedia de 12 volúmenes sobre la ética profética — síntesis temática completa'
    ),
    eraAr: 'موسوعة علمية معاصرة بإشراف نخبة من العلماء (١٢ مجلداً)',
    eraEn: 'Contemporary Scholarly Encyclopedia (12 Volumes)',
    primaryCategory: 'hadith-seerah',
    categories: ['hadith-seerah', 'tazkiyah', 'tafsir'],
    azharAccreditation: loc8(
      'أضخم موسوعة أخلاقية معاصرة أشرف عليها نخبة من العلماء والباحثين (في ١٢ مجلداً)؛ تستقصي كل خُلُق كريم وتُوثّقه بالقرآن الكريم والسنّة الصحيحة ومواقف السيرة وأقوال السلف والشعر العربي الأصيل.',
      'The largest modern scholarly encyclopedia of Islamic ethics (12 volumes) authored by a committee of scholars—documenting every noble trait and moral vice through the Quran, Sahih Sunnah, Seerah, and classical wisdom.',
      'La plus vaste encyclopédie moderne d’éthique islamique (12 volumes), documentant chaque vertu par le Coran, la Sunna et la Sîra.',
      'De grootste moderne islamitische ethiek-encyclopedie (12 delen) met bewijzen uit Koran, Soenna en Sira.',
      'Die größte moderne Enzyklopädie islamischer Ethik (12 Bände) mit Belegen aus Koran, Sunna und Sira.',
      'Her güzel ahlakı Kur’an, sahih Sünnet ve siyer örnekleriyle belgeleyen 12 ciltlik dev ilmî ansiklopedi.',
      'Ensiklopedia akhlak Islam terbesar (12 jilid) yang mendokumentasikan setiap budi pekerti dari Al-Qur’an, Sunnah, dan Sirah.',
      'La più vasta enciclopedia moderna di etica islamica (12 volumi) fondata su Corano, Sunna e Sira.',
      'La mayor enciclopedia moderna de ética islámica (12 volúmenes), documentando cada virtud desde el Corán, la Sunnah y la Sirah.'
    ),
    fatwaAlignmentNote: loc8(
      'مُهذّبة ومُخرّجة بالآيات القرآنية والأحاديث الصحيحة ومرتّبة في أربعة مجلدات موضوعية جامعة تضم خلاصة الموسوعة الـ ١٢ مجلداً.',
      'Organized into 4 comprehensive thematic volumes distilling the 12-volume encyclopedia with Quran & Sahih Hadith proofs.',
      'Structurée en 4 volumes thématiques condensant les 12 tomes avec preuves coraniques et prophétiques.',
      'Geordend in 4 thematische delen die de 12-delige encyclopedie volledig samenvatten.',
      'Gegliedert in 4 thematische Bände als vollständige Synthese der 12-bändigen Enzyklopädie.',
      '12 ciltlik külliyatın sahih delillerle dört tematik ciltte toplanmış kapsamlı özeti.',
      'Disusun dalam 4 jilid tematik komprehensif yang merangkum 12 jilid ensiklopedia dengan dalil sahih.',
      'Organizzata in 4 volumi tematici che condensano i 12 tomi con prove coraniche e autentiche.',
      'Organizada en 4 volúmenes temáticos que sintetizan los 12 tomos con pruebas coránicas y auténticas.'
    ),
    biography: loc8(
      'تُعدّ موسوعة «نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ» أجمع عمل علمي موسوعي أُلف في عصرنا لتفصيل أخلاق النبي ﷺ وطباعه وآدابه في اثني عشر مجلداً ضخماً (من الإخلاص والرحمة والوفاء والشجاعة والكرم والتواضع، إلى التحذير من مساوئ الأخلاق كالكبر والحسد والغضب والغيبة والكذب). وقد جمعنا لك خلاصتها الكاملة المرتّبة في أربعة مجلدات موضوعية لتكون بين يديك سهلة القراءة والبحث والتطبيق.',
      '“Nadrat al-Na’im fi Makarim Akhlaq al-Rasul al-Karim ﷺ” is the landmark 12-volume contemporary encyclopedia devoted to cataloging every virtue and noble habit of Prophet Muhammad ﷺ—from sincerity, mercy, loyalty, courage, and humility to curing moral vices like arrogance, envy, anger, backbiting, and deceit. Here its complete architecture is presented across four clearly navigable thematic volumes.',
      'Œuvre monumentale en 12 volumes recensant chaque vertu et noble habitude du Prophète ﷺ, structurée ici en quatre volumes thématiques clairs.',
      'Monumentaal 12-delig werk over elke deugd en edele gewoonte van de Profeet ﷺ, hier overzichtelijk gebundeld in vier thematische delen.',
      'Monumentales 12-bändiges Werk über jede Tugend des Propheten ﷺ, hier klar gegliedert in vier thematische Bände.',
      'Hz. Peygamber’in ﷺ her bir ahlakî faziletini detaylandıran 12 ciltlik dev eserin dört tematik ciltlik kapsamlı sunumu.',
      'Karya monumental 12 jilid yang merinci seluruh akhlak mulia Nabi ﷺ, disajikan terstruktur dalam empat jilid tematik.',
      'Opera monumentale in 12 volumi dedicata a ogni virtù del Profeta ﷺ, organizzata qui in quattro volumi tematici.',
      'Obra monumental de 12 volúmenes dedicada a cada virtud y hábito noble del Profeta ﷺ, estructurada aquí en cuatro volúmenes temáticos.'
    ),
    signatureQuoteAr: '«إنّما بُعثتُ لأُتمّم صالح الأخلاق» — محور موسوعة نضرة النعيم في مجلداتها الاثني عشر.',
    signatureQuoteEn: '“I was sent only to perfect noble character” — the guiding sun of the 12-volume Nadrat al-Na’im encyclopedia.',
    landmarkWorksAr: [
      'نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ — المجلدات ١–٨ (الأخلاق المحمودة)',
      'نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ — المجلدات ٩–١٢ (مساوئ الأخلاق وعلاجها)',
    ],
    landmarkWorksEn: [
      'Nadrat al-Na’im Vols. 1–8: Praiseworthy Prophetic Virtues',
      'Nadrat al-Na’im Vols. 9–12: Moral Vices & Prophetic Remedies',
    ],
    volumes: [
      {
        id: 'nadrat-v1-allah',
        number: 1,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الأول: أخلاق الصلة بالله (الإخلاص، التوكل، الصبر، الشكر، الخشوع والحياء)',
          'Volume 1: Virtues Toward Allah (Sincerity, Trust, Patience, Gratitude & Modesty)',
          'Volume 1 : Vertus envers Allah (sincérité, confiance, patience, gratitude et pudeur)',
          'Deel 1: Deugden jegens Allah (oprechtheid, vertrouwen, geduld, dankbaarheid en bescheidenheid)',
          'Band 1: Tugenden gegenüber Allah (Aufrichtigkeit, Vertrauen, Geduld, Dankbarkeit und Schamhaftigkeit)',
          '1. Cilt: Allah’a Karşı Ahlak (İhlas, Tevekkül, Sabır, Şükür ve Hayâ)',
          'Jilid 1: Akhlak kepada Allah (Ikhlas, Tawakal, Sabar, Syukur & Malu)',
          'Volume 1: Virtù verso Allah (sincerità, fiducia, pazienza, gratitudine e pudore)',
          'Volumen 1: Virtudes hacia Allah (sinceridad, confianza, paciencia, gratitud y pudor)'
        ),
        subtitle: loc8(
          'أصول أخلاق العبودية كما تجلّت في حياة النبي ﷺ من الإخلاص واليقين إلى الشكر والصبر الجميل',
          'Foundational virtues of servitude embodied by the Prophet ﷺ from pure sincerity to grateful patience',
          'Les vertus fondatrices de la servitude incarnées par le Prophète ﷺ',
          'Gronddeugden van dienstbaarheid belichaamd door de Profeet ﷺ',
          'Grundtugenden der Hingabe im Leben des Propheten ﷺ',
          'Hz. Peygamber’in ﷺ hayatında tecelli eden kulluk ahlakının temelleri',
          'Pokok akhlak penghambaan yang terwujud nyata dalam kehidupan Nabi ﷺ',
          'Virtù fondanti della servitù incarnate dal Profeta ﷺ',
          'Virtudes fundacionales de la servidumbre encarnadas por el Profeta ﷺ'
        ),
        chapters: [
          {
            id: 'nadrat-v1-c1',
            category: 'tazkiyah',
            title: loc8(
              'الإخلاص والصبر والشكر والحياء في هدي النبي ﷺ',
              'Sincerity, Patience, Gratitude & Modesty in the Prophetic Model',
              'Sincérité, patience, gratitude et pudeur dans le modèle prophétique',
              'Oprechtheid, geduld, dankbaarheid en bescheidenheid in het profetische model',
              'Aufrichtigkeit, Geduld, Dankbarkeit und Schamhaftigkeit im prophetischen Vorbild',
              'Nebevî Örnekte İhlas, Sabır, Şükür ve Hayâ',
              'Ikhlas, Sabar, Syukur, dan Rasa Malu dalam Keteladanan Nabi ﷺ',
              'Sincerità, pazienza, gratitudine e pudore nel modello profetico',
              'Sinceridad, paciencia, gratitud y pudor en el modelo profético'
            ),
            summary: loc8(
              'كيف جمعت موسوعة نضرة النعيم بين التعريف اللغوي والشرعي والشواهد القرآنية والمواقف النبوية لأمهات أخلاق العبد مع ربه.',
              'How Nadrat al-Na’im unites Quranic foundations and lived Seerah scenes for the core virtues connecting a believer’s heart to Allah.',
              'Comment Nadrat al-Na‘îm réunit preuves coraniques et scènes de la Sîra pour les vertus du lien à Allah.',
              'Hoe Nadrat al-Na’im Koranbewijzen en Sira-momenten verbindt voor de kerndeugden jegens Allah.',
              'Wie Nadrat an-Na’im Koranbelege und Sira-Szenen für die Grundtugenden vor Allah vereint.',
              'Nadretü’n-Naîm’de Allah ile bağ kuran temel faziletlerin Kur’an ve siyer delilleri.',
              'Perpaduan dalil Al-Qur’an dan teladan Sirah dalam Nadratun Na’im untuk akhlak hamba kepada Allah.',
              'Come Nadrat al-Na’im unisce prove coraniche e scene della Sira per le virtù verso Allah.',
              'Cómo Nadrat al-Na’im une fundamentos coránicos y escenas de la Sirah para las virtudes hacia Allah.'
            ),
            bodyAr:
              'تنطلق موسوعة «نضرة النعيم» من حقيقة أصيلة: أن مكارم الأخلاق تبدأ أولاً من حسن أدب العبد مع ربه سبحانه؛ فـ«الإخلاص» هو صفاء القصد لله وحده، و«الصبر الجميل» هو ثبات القلب بلا سخط ولا شكوى للخلق كما صبر النبي ﷺ في مكة وعام الحزن والطائف، و«الشكر» هو الاعتراف بالمنعم بالقلب واللسان والعمل كما قال ﷺ: «أفلا أكون عبداً شكوراً»، و«الحياء» هو شعبة الإيمان التي تمنع من كل قبيح وتدفع إلى كل جميل.',
            bodyEn:
              '“Nadrat al-Na’im” begins from a foundational truth: noble character toward people flows first from noble etiquette with Allah. Sincerity purifies intention; beautiful patience holds the heart steady without bitterness as the Prophet ﷺ endured Makkah and Ta’if; gratitude turns blessings into devotion; and modesty (Haya’) guards every word and gesture with grace.',
            keyRulingsAr: [
              'الحياء لا يأتي إلا بخير، وهو خُلق الإسلام الجامع.',
              'من أصلح سريرته مع الله بالإخلاص والشكر أصلح الله خلقه مع الناس.',
            ],
            keyRulingsEn: [
              'Modesty (Haya’) brings nothing but good and is the signature trait of Islam.',
              'Whoever purifies their inner bond with Allah finds their character with people naturally elevated.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِنَّ لِكُلِّ دِينٍ خُلُقًا، وَخُلُقُ الإِسْلَامِ الحَيَاءُ.» · «الحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ.»',
              translationEn: '“Every faith has a defining character, and the defining character of Islam is modesty (Haya’).” · “Modesty brings nothing except good.”',
              sourceAr: 'صحيح البخاري (٦١١٧) وصحيح مسلم (٣٧) وموطأ مالك',
              sourceEn: 'Sahih al-Bukhari (6117), Sahih Muslim (37) & Muwatta Malik',
            },
            sourceCitationAr: 'موسوعة نضرة النعيم (أبواب الإخلاص والصبر والشكر والحياء)',
            sourceCitationEn: 'Nadrat al-Na’im Encyclopedia (Chapters on Sincerity, Patience, Gratitude & Haya’)',
            azharVerificationNoteAr: 'مخرّج على الصحيحين ومطابق لمنهج الأزهر في التزكية والأخلاق.',
            azharVerificationNoteEn: 'Verified via Sahihayn and aligned with Al-Azhar ethical standards.',
            keywords: ['نضرة النعيم', 'الإخلاص', 'الحياء', 'الصبر', 'الشكر', 'أخلاق الرسول'],
          },
        ],
      },
      {
        id: 'nadrat-v2-home',
        number: 2,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثاني: أخلاق النبي ﷺ في نفسه وبيته (الرحمة، الرفق، التواضع، العدل والزهد)',
          'Volume 2: Prophetic Character at Home (Mercy, Gentleness, Humility, Justice & Zuhd)',
          'Volume 2 : Caractère du Prophète ﷺ chez lui (miséricorde, douceur, humilité et justice)',
          'Deel 2: Karakter van de Profeet ﷺ thuis (barmhartigheid, zachtheid, nederigheid en rechtvaardigheid)',
          'Band 2: Charakter des Propheten ﷺ zu Hause (Barmherzigkeit, Sanftmut, Bescheidenheit und Gerechtigkeit)',
          '2. Cilt: Hz. Peygamber’in ﷺ Evindeki Ahlakı (Merhamet, Rıfk, Tevazu, Adalet ve Zühd)',
          'Jilid 2: Akhlak Nabi ﷺ di Rumah (Kasih Sayang, Kelembutan, Tawadhu, Adil & Zuhud)',
          'Volume 2: Carattere del Profeta ﷺ in casa (misericordia, mitezza, umiltà e giustizia)',
          'Volumen 2: Carácter del Profeta ﷺ en casa (misericordia, dulzura, humildad y justicia)'
        ),
        subtitle: loc8(
          'كيف كان الرفق زينة بيته ﷺ، والرحمة ميزان معاملته لأهله وأطفاله وخدمه وحتى الكائنات حوله',
          'How gentleness adorned his home and mercy shaped his treatment of spouses, children, attendants, and all living creatures',
          'Comment la douceur ornait son foyer et la miséricorde guidait sa vie familiale',
          'Hoe zachtheid zijn huis sierde en barmhartigheid zijn omgang met gezin en omgeving vormde',
          'Wie Sanftmut sein Haus schmückte und Barmherzigkeit seinen Umgang mit der Familie prägte',
          'Rıfk ve merhametin Peygamber evini nasıl cennet bahçesine çevirdiği',
          'Bagaimana kelembutan dan kasih sayang menghiasi rumah tangga Nabi ﷺ',
          'Come la dolcezza ornava la sua casa e la misericordia guidava i suoi affetti',
          'Cómo la dulzura adornaba su hogar y la misericordia guiaba su trato familiar'
        ),
        chapters: [
          {
            id: 'nadrat-v2-c1',
            category: 'hadith-seerah',
            title: loc8(
              'الرحمة والرفق والتواضع والعدل في بيت النبوّة',
              'Mercy, Gentleness, Humility & Justice Inside the Prophetic Home',
              'Miséricorde, douceur, humilité et justice dans le foyer prophétique',
              'Barmhartigheid, zachtheid, nederigheid en rechtvaardigheid in het profetische gezin',
              'Barmherzigkeit, Sanftmut, Bescheidenheit und Gerechtigkeit im Haus des Propheten',
              'Nübüvvet Evinde Merhamet, Rıfk, Tevazu ve Adalet',
              'Rahmat, Kelembutan, Tawadhu, dan Keadilan di Rumah Kenabian',
              'Misericordia, mitezza, umiltà e giustizia nella casa profetica',
              'Misericordia, dulzura, humildad y justicia en el hogar profético'
            ),
            summary: loc8(
              'خلاصة أبواب الرحمة والرفق والتواضع في نضرة النعيم: ما كان الرفق في شيء إلا زانه، وما ضرب ﷺ بيده امرأة ولا خادماً قط.',
              'Summary of Nadrat al-Na’im’s chapters on mercy and gentleness: kindness adorns everything it touches, and the Prophet ﷺ never struck a woman or servant.',
              'Synthèse sur la miséricorde et la douceur : la bienveillance embellit tout ce qu’elle touche.',
              'Overzicht over barmhartigheid en zachtheid: vriendelijkheid siert alles wat zij aanraakt.',
              'Zusammenfassung über Barmherzigkeit und Sanftmut: Güte schmückt alles, was sie berührt.',
              'Merhamet ve rıfk bölümlerinin özeti: yumuşaklık girdiği her şeyi güzelleştirir.',
              'Intisari bab rahmat dan kelembutan: kelembutan senantiasa menghiasi setiap urusan.',
              'Sintesi su misericordia e mitezza: la gentilezza adorna tutto ciò che tocca.',
              'Síntesis sobre misericordia y dulzura: la amabilidad embellece todo cuanto toca.'
            ),
            bodyAr:
              'تُبرز موسوعة «نضرة النعيم» أن أعظم اختبار لحقيقة أخلاق الإنسان هو معاملته داخل بيته مع أهله ومن يخدمونه؛ وهناك بلغ النبي ﷺ الذروة التي لا تُجارى: لم يضرب بيده شيئاً قط لا امرأةً ولا خادماً، وكان يخفض جناحه لأهله، ويُصغي لشكواهم، ويجفف دمعة الصغير، ويُخفف الصلاة إذا سمع بكاء طفل رحمةً بأمّه، ويُقرّر قاعدة ذهبية خالدة: «إنّ الرفق لا يكون في شيء إلا زانه، ولا يُنزع من شيء إلا شانه».',
            bodyEn:
              '“Nadrat al-Na’im” emphasizes that the truest measure of character is how a person acts behind closed doors at home. There the Prophet ﷺ reached unmatched heights: he never struck a wife or servant, listened tenderly to his family, shortened congregational prayer upon hearing a child cry out of mercy for the mother, and established the timeless maxim: “Gentleness is never placed in anything except that it adorns it, and never removed except that it mars it.”',
            keyRulingsAr: [
              'الرفق والرحمة داخل الأسرة هما المقياس النبوي الأوّل لخيرية الإنسان.',
              'التواضع وخدمة الأهل من شيم النبوة ومكارم الرجولة والمروءة.',
            ],
            keyRulingsEn: [
              'Gentleness and mercy within the family are the Prophet’s ﷺ primary standard of goodness.',
              'Humble service at home is a hallmark of Prophetic nobility and true strength.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ.»',
              translationEn: '“Gentleness is not found in anything except that it adorns it, nor is it removed from anything except that it mars it.”',
              sourceAr: 'صحيح مسلم (٢٥٩٤)',
              sourceEn: 'Sahih Muslim (2594)',
            },
            sourceCitationAr: 'موسوعة نضرة النعيم (أبواب الرحمة والرفق والتواضع والعدل)',
            sourceCitationEn: 'Nadrat al-Na’im Encyclopedia (Chapters on Mercy, Gentleness, Humility & Justice)',
            azharVerificationNoteAr: 'متوافق مع هدي الصحيحين ومبادئ السكينة الأسرية في الأزهر الشريف.',
            azharVerificationNoteEn: 'Aligned with Sahihayn and Al-Azhar family harmony principles.',
            keywords: ['الرفق', 'الرحمة', 'نضرة النعيم', 'أخلاق النبي في بيته', 'التواضع'],
          },
        ],
      },
      {
        id: 'nadrat-v3-society',
        number: 3,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثالث: أخلاق النبي ﷺ مع الأصحاب والمجتمع (الصدق، الوفاء، الكرم، الشجاعة والعفو)',
          'Volume 3: Social Character (Truthfulness, Loyalty, Generosity, Courage & Forgiveness)',
          'Volume 3 : Éthique sociale du Prophète ﷺ (véracité, loyauté, générosité, courage et pardon)',
          'Deel 3: Sociale ethiek van de Profeet ﷺ (waarachtigheid, trouw, vrijgevigheid, moed en vergeving)',
          'Band 3: Gesellschaftliche Tugenden (Wahrhaftigkeit, Treue, Großzügigkeit, Mut und Vergebung)',
          '3. Cilt: Toplumsal Ahlak (Doğruluk, Vefa, Cömertlik, Cesaret ve Affedicilik)',
          'Jilid 3: Akhlak Sosial Nabi ﷺ (Jujur, Setia, Dermawan, Berani & Pemaaf)',
          'Volume 3: Etica sociale del Profeta ﷺ (veridicità, lealtà, generosità, coraggio e perdono)',
          'Volumen 3: Ética social del Profeta ﷺ (veracidad, lealtad, generosidad, valentía y perdón)'
        ),
        subtitle: loc8(
          'جبر الخواطر، الوفاء بالعهد حتى مع المخالفين، العفو عند المقدرة يوم الفتح، والكرم الذي لا يخشى الفقر',
          'Mending broken hearts, honoring covenants, forgiving from strength at Makkah’s opening, and fearless generosity',
          'Réconforter les cœurs, honorer les pactes, pardonner dans la victoire et donner sans crainte',
          'Harten helen, beloften nakomen, vergeven vanuit kracht en onbevreesde vrijgevigheid',
          'Herzen trösten, Verträge wahren, aus Stärke vergeben und furchtlose Großzügigkeit',
          'Gönül almak, ahde vefa, Mekke’nin fethindeki büyük af ve korkusuz cömertlik',
          'Menghibur hati, menepati janji, memaafkan saat berkuasa di Fathu Makkah, dan kedermawanan',
          'Consolare i cuori, onorare i patti, perdonare nella forza e generosità senza timore',
          'Consolar corazones, honrar pactos, perdonar desde la fuerza y generosidad sin temor'
        ),
        chapters: [
          {
            id: 'nadrat-v3-c1',
            category: 'hadith-seerah',
            title: loc8(
              'الصدق والوفاء والكرم وجبر الخواطر والعفو عند المقدرة',
              'Truthfulness, Loyalty, Generosity, Comforting Hearts & Forgiving from Strength',
              'Véracité, loyauté, générosité, réconfort des cœurs et pardon dans la force',
              'Waarachtigheid, loyaliteit, vrijgevigheid, harten troosten en vergeven vanuit kracht',
              'Wahrhaftigkeit, Treue, Großzügigkeit, Trost der Herzen und Vergebung aus Stärke',
              'Doğruluk, Vefa, Cömertlik, Gönül Alma ve Kudret Halinde Affetme',
              'Kejujuran, Kesetiaan, Kedermawanan, Menjaga Perasaan & Memaafkan saat Berkuasa',
              'Veridicità, lealtà, generosità, conforto dei cuori e perdono nella forza',
              'Veracidad, lealtad, generosidad, consuelo de corazones y perdón desde la fuerza'
            ),
            summary: loc8(
              'شواهد نضرة النعيم على أعظم القيم الاجتماعية النبوية التي فتحت القلوب قبل البلدان: من وفائه لخديجة إلى عفوه العام يوم فتح مكة.',
              'Nadrat al-Na’im’s vivid proofs of the social virtues that won hearts before lands—from lifelong loyalty to Khadijah to universal amnesty at the opening of Makkah.',
              'Les vertus sociales qui ont conquis les cœurs avant les terres : loyauté envers Khadîja et pardon de La Mecque.',
              'De sociale deugden die harten wonnen: levenslange trouw aan Khadija en de amnestie bij Mekka.',
              'Die gesellschaftlichen Tugenden, die Herzen gewannen: Treue zu Chadidscha und Vergebung in Mekka.',
              'Ülkelerden önce gönülleri fetheden peygamber ahlakı: Hz. Hatice’ye vefa ve Mekke fethinde af.',
              'Akhlak sosial Nabi ﷺ yang menaklukkan hati: kesetiaan kepada Khadijah hingga pengampunan Fathu Makkah.',
              'Le virtù sociali che conquistarono i cuori: fedeltà a Khadija e perdono alla Mecca.',
              'Las virtudes sociales que conquistaron corazones: lealtad a Jadiyah y perdón en La Meca.'
            ),
            bodyAr:
              'تستعرض موسوعة «نضرة النعيم» عشرات الأبواب في أخلاق النبي ﷺ مع الناس؛ فيتصدّرها «الصدق والأمانة» اللذان شهد بهما أعداؤه قبل أصحابه، و«الوفاء» الذي امتدّ لذكر السيدة خديجة وإكرام صديقاتها بعد وفاتها بسنين، و«جبر الخواطر» الذي كان به يمسح حزن اليتيم والفقير والغريب، و«الكرم» الذي لا يردّ سائلاً، و«العفو عند المقدرة» الذي تجلّى في أعظم مشهد إنساني يوم فتح مكة حين قال لمن آذوه وأخرجوه: «اذهبوا فأنتم الطلقاء».',
            bodyEn:
              '“Nadrat al-Na’im” devotes dozens of chapters to the Prophet’s ﷺ public virtues: truthfulness attested even by adversaries, lifelong loyalty honoring Lady Khadijah’s friends years after her passing, mending broken hearts among orphans and strangers, boundless generosity, and forgiving from strength—crowned on the day Makkah opened when he told his former persecutors: “Go, for you are free.”',
            keyRulingsAr: [
              'العفو عند المقدرة والوفاء بالعهد من أعظم مظاهر القوة الإيمانية والأخلاقية.',
              'جبر الخواطر والكلمة الطيبة من أحبّ الأعمال إلى الله في هدي النبي ﷺ.',
            ],
            keyRulingsEn: [
              'Forgiving from a position of strength and keeping covenants reveal true moral power.',
              'Comforting hearts and offering kind words rank among the most beloved deeds to Allah.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ۚ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ﴾',
              translationEn: '“Good and evil are not equal. Repel evil with that which is better; and thereupon the one between whom and you is enmity will become as though a devoted friend.”',
              sourceAr: 'سورة فصلت — الآية ٣٤',
              sourceEn: 'Surah Fussilat (41:34)',
            },
            sourceCitationAr: 'موسوعة نضرة النعيم (أبواب الصدق والوفاء والكرم والعفو وجبر الخواطر)',
            sourceCitationEn: 'Nadrat al-Na’im Encyclopedia (Truthfulness, Loyalty, Generosity & Forgiveness)',
            azharVerificationNoteAr: 'موثّق بالقرآن الكريم والصحيحين وكتب السيرة المعتمدة.',
            azharVerificationNoteEn: 'Documented from Quran, Sahihayn, and verified Seerah.',
            keywords: ['الوفاء', 'العفو عند المقدرة', 'جبر الخواطر', 'الكرم', 'نضرة النعيم', 'الصدق'],
          },
        ],
      },
      {
        id: 'nadrat-v4-vices',
        number: 4,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الرابع: التخلّي عن مساوئ الأخلاق ومنهج التزكية النبوي (المجلدات ٩–١٢)',
          'Volume 4: Curing Moral Vices & Prophetic Refinement (Vols. 9–12)',
          'Volume 4 : Guérir les vices moraux et réforme prophétique (Tomes 9–12)',
          'Deel 4: Genezing van morele gebreken en profetische verfijning (Delen 9–12)',
          'Band 4: Heilung sittlicher Mängel und prophetische Läuterung (Bände 9–12)',
          '4. Cilt: Kötü Ahlaktan Arınma ve Nebevî Terbiye Metodu (9–12. Ciltler)',
          'Jilid 4: Meninggalkan Akhlak Tercela & Metode Penyucian Nabi (Jilid 9–12)',
          'Volume 4: Guarire i vizi morali e raffinamento profetico (Voll. 9–12)',
          'Volumen 4: Sanar los vicios morales y refinamiento profético (Vols. 9–12)'
        ),
        subtitle: loc8(
          'تشخيص وعلاج مساوئ الأخلاق: الكِبر، الغضب، الحسد، الغيبة، الكذب، الظلم، وسوء الظنّ بمنهج التخلية قبل التحلية',
          'Diagnosing and curing moral vices—pride, anger, envy, backbiting, deceit, injustice, and suspicion—through Prophetic self-refinement',
          'Diagnostiquer et guérir orgueil, colère, envie, médisance, mensonge et soupçon',
          'Hoogmoed, woede, afgunst, roddel, leugen en achterdocht herkennen en genezen',
          'Hochmut, Zorn, Neid, üble Nachrede, Lüge und Misstrauen erkennen und heilen',
          'Kibir, öfke, haset, gıybet, yalan ve suizan gibi kötü huyların Nebevî tedavisi',
          'Diagnosis dan terapi sombong, marah, hasad, ghibah, dusta, dan suuzan ala Nabi ﷺ',
          'Diagnosticare e curare orgoglio, ira, invidia, maldicenza, menzogna e sospetto',
          'Diagnosticar y sanar orgullo, ira, envidia, murmuración, mentira y sospecha'
        ),
        chapters: [
          {
            id: 'nadrat-v4-c1',
            category: 'tazkiyah',
            title: loc8(
              'منهج التخلية قبل التحلية: التحرّر من الكِبر والغضب والغيبة والحسد',
              'Purification Before Adornment: Freedom from Pride, Anger, Backbiting & Envy',
              'Purification avant l’ornement : se libérer de l’orgueil, la colère, la médisance et l’envie',
              'Zuivering vóór verfraaiing: vrijheid van hoogmoed, woede, roddel en afgunst',
              'Läuterung vor Schmuck: Freiheit von Hochmut, Zorn, übler Nachrede und Neid',
              'Tezkiye Metodu: Kibir, Öfke, Gıybet ve Hasetten Özgürleşmek',
              'Takhalli Sebelum Tahalli: Membebaskan Diri dari Sombong, Marah, Ghibah & Hasad',
              'Purificazione prima dell’ornamento: liberarsi da orgoglio, ira, maldicenza e invidia',
              'Purificación antes del adorno: libertad del orgullo, ira, murmuración y envidia'
            ),
            summary: loc8(
              'خلاصة المجلدات الأربعة الأخيرة من «نضرة النعيم» في تشخيص الأخلاق الذميمة وبيان أسبابها وآثارها وطريق الشفاء النبوي العملي منها.',
              'Distilling the final four volumes of Nadrat al-Na’im on recognizing destructive habits, tracing their roots, and uprooting them through Prophetic discipline.',
              'Synthèse des quatre derniers tomes de Nadrat al-Na‘îm sur les racines et la guérison des vices moraux.',
              'Samenvatting van de laatste vier delen van Nadrat al-Na’im over oorzaken en genezing van morele gebreken.',
              'Zusammenfassung der letzten vier Bände von Nadrat an-Na’im über Wurzeln und Heilung sittlicher Mängel.',
              'Nadretü’n-Naîm’in son dört cildinden kötü ahlakın kökleri ve Nebevî tedavi yöntemleri.',
              'Intisari empat jilid terakhir Nadratun Na’im tentang akar akhlak tercela dan terapi praktis Nabi ﷺ.',
              'Sintesi degli ultimi quattro volumi di Nadrat al-Na’im su radici e cura dei vizi morali.',
              'Síntesis de los últimos cuatro tomos de Nadrat al-Na’im sobre raíces y cura de los vicios morales.'
            ),
            bodyAr:
              'أفردت موسوعة «نضرة النعيم» مجلداتها الأربعة الأخيرة (٩–١٢) لبيان مساوئ الأخلاق التي تهدم الفرد والأسرة والمجتمع؛ لأن البناء الأخلاقي لا يرسخ إلا بالتخلية (إزالة الأوصاف الذميمة) مع التحلية (غرس الأوصاف الحميدة).\n\nفتُحلّل أسباب «الغضب» وعلاجه النبوي بالاستعاذة والسكوت وتغيير الهيئة والوضوء، وتُحذّر من «الغيبة والنميمة وسوء الظن» التي تمزّق الأرحام والمجتمع، وتكشف آفة «الكبر والحسد والكذب»، وتُقدّم لكل داء مضادّاً عملياً نبوياً يحفظ القلب سليماً واللسان عفيفاً.',
            bodyEn:
              'The final four volumes (9–12) of “Nadrat al-Na’im” examine the moral vices that erode individuals and communities, because lasting virtue requires removing inner weeds alongside planting seeds of goodness.\n\nIt traces practical Prophetic remedies for anger (seeking refuge in Allah, silence, changing posture, ablution), warns against backbiting, gossip, and suspicion that fracture families, exposes pride, envy, and deceit, and pairs every ailment with a concrete Prophetic antidote preserving a sound heart and clean tongue.',
            keyRulingsAr: [
              'ليس الشديد بالصُّرعة وإنما الشديد الذي يملك نفسه عند الغضب.',
              'سلامة الصدر من الحسد والغلّ، وحفظ اللسان من الغيبة والكذب، أقصر طريق إلى الجنة.',
            ],
            keyRulingsEn: [
              'True strength is not overpowering others, but mastering oneself in moments of anger.',
              'A heart free of envy and malice paired with a guarded tongue is among the shortest paths to Paradise.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ.»',
              translationEn: '“The strong person is not the one who throws others down, but the one who controls himself at the moment of anger.”',
              sourceAr: 'صحيح البخاري (٦١١٤) وصحيح مسلم (٢٦٠٩)',
              sourceEn: 'Sahih al-Bukhari (6114) & Sahih Muslim (2609)',
            },
            sourceCitationAr: 'موسوعة نضرة النعيم (المجلدات ٩–١٢: مساوئ الأخلاق وعلاجها)',
            sourceCitationEn: 'Nadrat al-Na’im Encyclopedia (Vols. 9–12: Moral Vices & Remedies)',
            azharVerificationNoteAr: 'متوافق تماماً مع أصول التزكية السنية والأحاديث الصحيحة.',
            azharVerificationNoteEn: 'Fully grounded in Sahih Hadith and mainstream Sunni ethics.',
            keywords: ['مساوئ الأخلاق', 'علاج الغضب', 'الكبر', 'الغيبة', 'الحسد', 'نضرة النعيم'],
          },
        ],
      },
    ],
  },
];
