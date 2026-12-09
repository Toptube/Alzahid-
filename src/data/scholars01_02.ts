import type { ScholarEncyclopedia } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

export const SCHOLARS_01_02: ScholarEncyclopedia[] = [
  // 01. IMAM MUHAMMAD METWALLI AL-SHAARAWI
  {
    id: 'shaarawi',
    order: 1,
    monogramAr: 'ش',
    monogramLatin: 'MS',
    name: loc8(
      'الإمام محمد متولي الشعراوي',
      'Imam Muhammad Metwalli Al-Shaarawi',
      'Imam Muhammad Metwalli Al-Shaarawi',
      'Imam Muhammad Metwalli Al-Shaarawi',
      'Imam Muhammad Metwalli Al-Shaarawi',
      'İmam Muhammed Mütevelli eş-Şa‘râvî',
      'Imam Muhammad Mutawalli Asy-Sya’rawi',
      'Imam Muhammad Metwalli Al-Shaarawi'
    ),
    shortName: loc8(
      'الإمام الشعراوي',
      'Imam Al-Shaarawi',
      'Imam Al-Shaarawi',
      'Imam Al-Shaarawi',
      'Imam Al-Shaarawi',
      'İmam eş-Şa‘râvî',
      'Imam Asy-Sya’rawi',
      'Imam Al-Shaarawi'
    ),
    epithet: loc8(
      'إمام الدعاة · عالم الأزهر الشريف وعضو مجمع البحوث الإسلامية',
      'Imam of Callers · Al-Azhar Scholar & Islamic Research Academy Member',
      'Imam des Prédicateurs · Savant d’Al-Azhar',
      'Imam van de Predikers · Al-Azhar Geleerde',
      'Imam der Rufer · Gelehrter der Al-Azhar',
      'Davetçilerin İmamı · El-Ezher Âlimi',
      'Imam Para Dai · Ulama Besar Al-Azhar',
      'Imam dei Predicatori · Sapiente di Al-Azhar'
    ),
    eraAr: '١٣٢٩ – ١٤١٩ هـ · ١٩١١ – ١٩٩٨ م',
    eraEn: '1911 – 1998 CE · 1329 – 1419 AH',
    primaryCategory: 'tafsir',
    categories: ['tafsir', 'aqidah', 'tazkiyah', 'fiqh'],
    azharAccreditation: loc8(
      'تخرّج في كلية اللغة العربية بالأزهر الشريف، وعمل بمشيخة الأزهر ومجمع البحوث الإسلامية ووزارة الأوقاف المصرية، وتُعتمد خواطره وكتبه ضمن المنهج الأزهري الوسطي.',
      'Graduate of Al-Azhar’s Faculty of Arabic Language, member of the Islamic Research Academy at Al-Azhar, and former Minister of Awqaf.',
      'Diplômé d’Al-Azhar et membre de l’Académie des Recherches Islamiques du Caire.',
      'Afgestudeerd aan Al-Azhar en lid van de Academie voor Islamitisch Onderzoek.',
      'Absolvent der Al-Azhar und Mitglied der Akademie für Islamische Forschung.',
      'El-Ezher Üniversitesi mezunu ve İslam Araştırmaları Akademisi üyesi büyük müfessir.',
      'Lulusan Universitas Al-Azhar dan anggota Akademi Riset Islam Al-Azhar Kairo.',
      'Laureato ad Al-Azhar e membro dell’Accademia di Ricerche Islamiche.'
    ),
    fatwaAlignmentNote: loc8(
      'جميع الخواطر والأحكام مراجَعة على المنهج الأزهري المعتمد ومجمع البحوث الإسلامية ودار الإفتاء المصرية.',
      'All reflections and legal summaries align with Al-Azhar Al-Sharif and Dar al-Ifta al-Misriyyah mainstream scholarship.',
      'Tous les enseignements sont alignés sur la voie modérée d’Al-Azhar.',
      'Alle teksten zijn afgestemd op de hoofdstroom van Al-Azhar en Dar al-Ifta.',
      'Alle Inhalte entsprechen der anerkannten Al-Azhar-Lehrmeinung.',
      'Tüm açıklamalar El-Ezher’in muteber Ehl-i Sünnet çizgisine uygundur.',
      'Seluruh uraian selaras dengan manhaj wasathiyah Al-Azhar dan Dar al-Ifta.',
      'Tutti i contenuti seguono la linea moderata di Al-Azhar.'
    ),
    biography: loc8(
      'وُلد فضيلة الإمام محمد متولي الشعراوي في دقادوس بالدقهلية وحفظ القرآن صغيراً، وتدرّج في معاهد الأزهر حتى صار أبرز مفسّري العصر الحديث بلغةٍ تجمع بين عمق البيان العربي وصفاء الفطرة القرآنية في موسوعته «خواطر حول القرآن الكريم».',
      'Born in Daqadus, Egypt, Imam Al-Shaarawi memorized the Quran in childhood and rose through Al-Azhar to become the modern era’s most beloved interpreter of Quranic language in his monumental “Khawatir” (Reflections).',
      'Né en Égypte, l’Imam Al-Shaarawi a brillé par sa capacité unique à relier la précision linguistique arabe à la sagesse du Coran.',
      'Imam Al-Shaarawi verbond klassieke Arabische taalbeheersing uit Al-Azhar met heldere Koranoverdenkingen.',
      'Imam Al-Shaarawi verband klassische arabische Sprachkunst mit herznaher Koranauslegung.',
      'El-Ezher’in derin Arap dili ve tefsir geleneğini sade ve hikmetli bir üslupla milyonlara ulaştırdı.',
      'Memadukan kedalaman balaghah Arab tradisi Al-Azhar dengan tafsir reflektif yang menyentuh hati.',
      'Ha unito la profondità retorica araba di Al-Azhar a una spiegazione limpida e vicina alla vita.'
    ),
    signatureQuoteAr: '«إن لم تستطع قول الحق، فلا تُصفّق للباطل؛ والقرآن يُؤخذ بعقلٍ متأمل وقلبٍ خاشع.»',
    signatureQuoteEn: '“If you cannot speak the truth, never applaud falsehood; approach the Quran with a reflecting mind and a humble heart.”',
    landmarkWorksAr: [
      'خواطر حول القرآن الكريم (الموسوعة التفسيرية الكاملة)',
      'معجزة القرآن والبيان الإلهي',
      'الأدلة المادية على وجود الله',
      'المنتخب في تفسير القرآن (لجنة مجمع البحوث بالأزهر)',
    ],
    landmarkWorksEn: [
      'Khawatir Hawl al-Quran al-Karim (Complete Quran Reflections)',
      'The Miracle of the Quran (Mu’jizat al-Quran)',
      'Material Evidences for the Existence of God',
      'Al-Muntakhab fi Tafsir al-Quran (Al-Azhar Committee)',
    ],
    volumes: [
      {
        id: 'shaarawi-v1',
        number: 1,
        classification: 'tafsir',
        title: loc8(
          'المجلد الأول: خواطر في أسرار القرآن والبيان',
          'Volume 1: Reflections on Quranic Eloquence & Meanings',
          'Volume 1 : Réflexions sur l’éloquence du Coran',
          'Deel 1: Overdenkingen over de Koranische taalpracht',
          'Band 1: Gedanken zur sprachlichen Tiefe des Korans',
          '1. Cilt: Kur’an’ın Belagati ve Manaları Üzerine',
          'Jilid 1: Refleksi Keindahan Bahasa & Makna Al-Qur’an',
          'Volume 1: Riflessioni sull’eloquenza del Corano'
        ),
        subtitle: loc8(
          'منهج التذوق اللغوي والربط الدقيق بين الألفاظ القرآنية وحياة الإنسان',
          'Linguistic precision connecting every Quranic word to human devotion',
          'Précision linguistique reliant le texte sacré à la vie humaine',
          'Taalkundige precisie tussen Korantekst en het dagelijks leven',
          'Sprachliche Genauigkeit zwischen Offenbarung und Lebenspraxis',
          'Kur’an lafızlarını insan hayatıyla buluşturan tefsir yaklaşımı',
          'Ketelitian bahasa Al-Qur’an yang menyentuh kehidupan sehari-hari',
          'Precisione linguistica che lega ogni parola coranica alla vita'
        ),
        chapters: [
          {
            id: 'shaarawi-v1-c1',
            category: 'tafsir',
            title: loc8(
              'منهج الإمام الشعراوي في تدبّر ألفاظ القرآن وفروقها الدقيقة',
              'Al-Shaarawi’s Method in Quranic Vocabulary & Nuance',
              'La méthode d’Al-Shaarawi dans les nuances lexicales du Coran',
              'De methode van Al-Shaarawi voor Koranische woordnuances',
              'Al-Shaarawis Methode für koranische Wortnuancen',
              'Eş-Şa‘râvî’nin Kur’an Lafızlarındaki İnce Farkları Anlama Metodu',
              'Metode Asy-Sya’rawi Memahami Nuansa Kosakata Al-Qur’an',
              'Il metodo di Al-Shaarawi nelle sfumature lessicali del Corano'
            ),
            summary: loc8(
              'كيف يختار القرآن الكلمة الواحدة دون مرادفها لإصابة أدقّ المعاني الإيمانية واللغوية.',
              'How the Quran selects each exact Arabic root rather than approximate synonyms.',
              'Comment le Coran choisit chaque terme précis plutôt qu’un synonyme approximatif.',
              'Hoe de Koran bewust exacte woorden kiest in plaats van globale synoniemen.',
              'Wie der Koran gezielt exakte Begriffe statt grober Synonyme verwendet.',
              'Kur’an’ın her kelimeyi en ince mana farkını verecek biçimde seçmesi.',
              'Bagaimana Al-Qur’an memilih kata paling tepat untuk melahirkan makna mendalam.',
              'Come il Corano seleziona ogni termine con esattezza semantica.'
            ),
            bodyAr:
              'يُسمّي الإمام محمد متولي الشعراوي شرحه للقرآن «خواطر» تواضعاً وأدباً مع كتاب الله؛ لأن القرآن عطاءٌ متجدد لا يستنفده مفسّرٌ واحد. ويقوم منهجه على الوقوف أمام المفردة القرآنية وسياقها الدقيق: فالفرق بين «الحمد» و«الشكر»، وبين «الرؤية» و«النظر»، وبين «الخشية» و«الخوف» يكشف أسراراً عظيمة تُقنع العقل وتُحيي القلب.\n\nففي سورة الفاتحة يبيّن أن قوله تعالى ﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾ جاء بصيغة الجمع «نعبد» و«نستعين» ليربّي المؤمن على روح الجماعة والمؤاخاة، فالمصلي وإن كان وحده يدخل في صفوف العابدين في السماء والأرض، وتقديم العبادة على الاستعانة يعلّمنا أن صدق التوجّه إلى الله مفتاحُ كل توفيق.',
            bodyEn:
              'Imam Al-Shaarawi humbly titled his commentary "Khawatir" (Reflections) out of reverence for the Quran’s inexhaustible depth. His core method examines why a specific Arabic root appears instead of a near-synonym—such as Hamd versus Shukr or Khashyah versus Khawf.\n\nIn Surah Al-Fatihah, he highlights why "You alone we worship and You alone we ask for help" uses the plural even when prayed alone: worship binds the individual to a global community of believers and teaches that sincere devotion precedes seeking divine aid.',
            keyRulingsAr: [
              'لا توجد في القرآن كلمة زائدة ولا ترادفٌ عشوائي؛ كل حرفٍ موضوع في موضعه لحكمة.',
              'الجمع في «إياك نعبد» يرسّخ روح الجماعة والتكافل ويُذهب الأنانية من قلب العابد.',
              'تفسير القرآن يبدأ بردّ القرآن إلى القرآن ثم السنّة الصحيحة ثم لسان العرب الموثّق.',
            ],
            keyRulingsEn: [
              'No word in the Quran is redundant; each root carries an exact shade of meaning.',
              'The plural voice in Al-Fatihah nurtures brotherhood and dissolves selfishness in worship.',
              'Sound Tafsir anchors itself in Quran, authentic Sunnah, and classical Arabic usage.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا﴾',
              translationEn: '“Do they not reflect upon the Quran? If it had been from other than Allah, they would have found within it much contradiction.”',
              sourceAr: 'سورة النساء: ٨٢',
              sourceEn: 'Surah An-Nisa 4:82',
            },
            sourceCitationAr: 'خواطر الإمام الشعراوي، المجلد الأول — مراجعة الأزهر الشريف.',
            sourceCitationEn: 'Khawatir Imam Al-Shaarawi, Vol. 1 — Al-Azhar reviewed edition.',
            azharVerificationNoteAr: 'موافق لمنهج مجمع البحوث الإسلامية بالأزهر الشريف في التفسير البياني المأثور.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar Islamic Research Academy standards for linguistic Tafsir.',
            keywords: ['الشعراوي', 'خواطر', 'الفاتحة', 'التدبر', 'البيان', 'shaarawi'],
          },
          {
            id: 'shaarawi-v1-c2',
            category: 'tafsir',
            title: loc8(
              'المعجزة المتجددة: لماذا يظل القرآن معاصراً لكل جيل؟',
              'The Living Miracle: Why the Quran Speaks to Every Era',
              'Le miracle vivant : pourquoi le Coran parle à chaque époque',
              'Het levende wonder: waarom de Koran elke generatie aanspreekt',
              'Das lebendige Wunder: Warum der Koran jede Generation anspricht',
              'Yaşayan Mucize: Kur’an Her Çağa Nasıl Hitap Eder?',
              'Mukjizat Abadi: Mengapa Al-Qur’an Relevan di Setiap Zaman',
              'Il miracolo vivente: perché il Corano parla a ogni epoca'
            ),
            summary: loc8(
              'الفرق بين معجزات الأنبياء الحسية ومعجزة القرآن العقلية والبيانية الباقية.',
              'Distinguishing past physical miracles from the Quran’s enduring intellectual miracle.',
              'Différence entre miracles matériels passés et miracle durable du Coran.',
              'Het verschil tussen tijdelijke wonderen en het blijvende wonder van de Koran.',
              'Unterschied zwischen zeitgebundenen Wundern und dem ewigen Wunder des Korans.',
              'Geçmiş hissî mucizeler ile Kur’an’ın ebedî mucizesi arasındaki fark.',
              'Perbedaan mukjizat indrawi terdahulu dengan mukjizat Al-Qur’an yang abadi.',
              'Differenza tra miracoli sensibili passati e il miracolo perenne del Corano.'
            ),
            bodyAr:
              'يوضح الإمام الشعراوي أن معجزات الأنبياء السابقين كانت حسيّةً مرتبطة بزمانهم لأن رسالاتهم كانت لأقوامهم فحسب. أما رسالة الإسلام فخاتمة وعالمية إلى يوم القيامة، فاقتضت الحكمة الإلهية أن تكون معجزتها باقيةً يتحدّى بها كل عصرٍ وهي «القرآن الكريم».\n\nويتجلى تجدّد هذا الإعجاز في إحكام التشريع الذي يصلح للأسرة والمجتمع في كل زمان، والصدق في الإخبار عن الغيب والتاريخ، والاتساق التام مع الحقائق الكونية الثابتة دون تصادم مع العقل السليم.',
            bodyEn:
              'Imam Al-Shaarawi explains that earlier prophets were sent to specific communities, so their miracles were witnessed physically by their contemporaries. Because Islam is a universal final message, divine wisdom made its miracle enduring for every era: the Noble Quran.\n\nThis miracle shines through enduring ethical legislation, historical accuracy, rhetorical perfection, and harmony with established natural reality.',
            keyRulingsAr: [
              'القرآن كتاب هدايةٍ وتزكية وتشريع، وكل إشارة كونية فيه تفتح باب التفكّر والتعظيم لله.',
              'لا يُحمَّل النص القرآني نظريات ظنّية قابلة للتبدّل، بل يُربط بالحقائق القطعية فحسب.',
            ],
            keyRulingsEn: [
              'The Quran is primarily a book of guidance whose cosmic signs inspire awe and reflection.',
              'Scripture is never forced onto speculative theories, only reflected alongside established truths.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾',
              translationEn: '“We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth.”',
              sourceAr: 'سورة فصلت: ٥٣',
              sourceEn: 'Surah Fussilat 41:53',
            },
            sourceCitationAr: 'كتاب «معجزة القرآن» للإمام محمد متولي الشعراوي — مراجعة الأزهر.',
            sourceCitationEn: 'Mu’jizat al-Quran by Imam Al-Shaarawi.',
            azharVerificationNoteAr: 'معتمد وفق أصول العقيدة السنية ومنهج الأزهر في ضوابط الإعجاز.',
            azharVerificationNoteEn: 'Verified according to mainstream Al-Azhar principles.',
            keywords: ['معجزة القرآن', 'الشعراوي', 'الإعجاز', 'miracle'],
          },
        ],
      },
      {
        id: 'shaarawi-v2',
        number: 2,
        classification: 'aqidah',
        title: loc8(
          'المجلد الثاني: العقيدة واليقين والقضاء والقدر',
          'Volume 2: Creed, Certainty & Divine Decree',
          'Volume 2 : Croyance, certitude et destinée',
          'Deel 2: Geloofsleer, zekerheid en beschikking',
          'Band 2: Glaubenslehre, Gewissheit und Bestimmung',
          '2. Cilt: Akaid, Yakîn ve Kader Anlayışı',
          'Jilid 2: Akidah, Keyakinan & Makna Takdir',
          'Volume 2: Credo, certezza e decreto divino'
        ),
        subtitle: loc8(
          'حقيقة القضاء والقدر والاختيار، والأدلة الفطرية على وجود الله وحكمة الابتلاء',
          'Balanced Qadar, human accountability, proofs of God, and wisdom in trials',
          'Destinée équilibrée, preuves du Créateur et sagesse des épreuves',
          'Evenwichtige Qadar, bewijzen van God en wijsheid van beproevingen',
          'Ausgewogenes Qadar, Gottesbeweise und Sinn von Prüfungen',
          'Kader dengesi, Allah’ın varlığının delilleri ve imtihan hikmeti',
          'Keseimbangan takdir, dalil wujud Allah, dan hikmah ujian',
          'Equilibrio del destino, prove di Dio e saggezza delle prove'
        ),
        chapters: [
          {
            id: 'shaarawi-v2-c1',
            category: 'aqidah',
            title: loc8(
              'القضاء والقدر والاختيار: التوازن بين التوكّل والأخذ بالأسباب',
              'Divine Decree & Human Choice: Effort Paired with Reliance',
              'Décret divin et libre arbitre : effort et confiance',
              'Goddelijke beschikking en menselijke verantwoordelijkheid',
              'Göttliche Bestimmung und menschliche Verantwortung',
              'Kader ve İrade: Tevekkül ile Sebeplere Sarılma Dengesi',
              'Takdir dan Ikhtiar Manusia: Keseimbangan Tawakal',
              'Decreto divino e scelta umana: impegno e fiducia'
            ),
            summary: loc8(
              'كيف يجمع المسلم بين الإيمان بعلم الله الأزلي والعمل الجادّ المسؤول دون تواكل.',
              'Uniting faith in God’s eternal knowledge with responsible effort free from fatalism.',
              'Concilier foi en la science divine et action responsable.',
              'Geloof in Gods kennis verenigen met actieve verantwoordelijkheid.',
              'Glauben an Gottes Wissen mit verantwortlichem Handeln verbinden.',
              'Allah’ın ilmine iman ile sorumlu çalışkanlığı birleştirmek.',
              'Menyatukan iman pada ilmu Allah dengan ikhtiar nyata.',
              'Unire fede nella conoscenza divina e responsabilità attiva.'
            ),
            bodyAr:
              'يفرّق الإمام الشعراوي بوضوحٍ بديع بين دائرتين في حياة الإنسان: دائرةٍ لا اختيار له فيها كجنسه ومولده وميعاد أجله — وهذه يُؤجر على الرضا فيها — ودائرةٍ وهبه الله فيها العقل والاختيار كالصدق والأمانة والعبادة والسعي، وهذه مناط التكليف.\n\nويُنبّه إلى أن علم الله بما سيفعله الإنسان علمُ إحاطةٍ لا علمَ إكراهٍ؛ فالتوكّل الحق هو أن تعمل الجوارح بالأسباب كاملة، بينما يطمئن القلب بأن النتائج بيد الله وحده.',
            bodyEn:
              'Imam Al-Shaarawi distinguishes two spheres: matters outside our choice (birth, lineage, lifespan), rewarded through patience, and matters of moral agency (honesty, worship, justice, effort), where accountability lies.\n\nGod’s foreknowledge encompasses our choices without coercing them. True Tawakkul means taking every lawful practical step while resting the heart in God’s wisdom.',
            keyRulingsAr: [
              'الأخذ بالأسباب فريضةٌ شرعية لا تنافي التوكّل بل هي جزء من تمامه.',
              'الاحتجاج بالقدر عند المعصية باطلٌ شرعاً، أما التسليم للقدر فعند المصائب بعد بذل السبب.',
            ],
            keyRulingsEn: [
              'Taking practical means is an Islamic duty that completes reliance upon God.',
              'Destiny never excuses wrongdoing; acceptance applies to trials after sincere effort.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ»',
              translationEn: '“Strive eagerly for what benefits you, seek help from Allah, and do not give up.”',
              sourceAr: 'رواه مسلم (٢٦٦٤) — حديث صحيح',
              sourceEn: 'Sahih Muslim (2664) — Sahih',
            },
            sourceCitationAr: 'كتاب «القضاء والقدر» للإمام الشعراوي.',
            sourceCitationEn: 'Al-Qada wal-Qadar by Imam Al-Shaarawi.',
            azharVerificationNoteAr: 'موافق لعقيدة أهل السنّة والجماعة المعتمدة بالأزهر الشريف.',
            azharVerificationNoteEn: 'Aligned with mainstream Sunni Al-Azhar theology.',
            keywords: ['القدر', 'التوكل', 'الأسباب', 'الشعراوي', 'qadar'],
          },
          {
            id: 'shaarawi-v2-c2',
            category: 'aqidah',
            title: loc8(
              'الأدلة الفطرية على وجود الله وحكمته في الابتلاء',
              'Innate Proofs of God & the Wisdom Behind Trials',
              'Preuves rationnelles de Dieu et sagesse des épreuves',
              'Rationele bewijzen van God en wijsheid van beproevingen',
              'Rationale Gottesbeweise und die Weisheit hinter Prüfungen',
              'Allah’ın Varlığının Delilleri ve İmtihanın Hikmeti',
              'Dalil Keberadaan Allah dan Hikmah di Balik Ujian',
              'Prove razionali di Dio e saggezza delle prove'
            ),
            summary: loc8(
              'الإجابة المطمئنة عن معنى الابتلاء والرحمة الإلهية وبراهين الإتقان في الكون.',
              'Reassuring answers on divine mercy, trials, and the design of creation.',
              'Réponses apaisantes sur la miséricorde divine et les épreuves.',
              'Geruststellende antwoorden over barmhartigheid en beproevingen.',
              'Beruhigende Antworten auf Fragen nach Leid und Barmherzigkeit.',
              'İmtihan, rahmet ve kâinat düzeni üzerine hikmetli açıklamalar.',
              'Jawaban menenangkan tentang rahmat Allah dan ujian hidup.',
              'Risposte serene sulla misericordia divina e sul senso delle prove.'
            ),
            bodyAr:
              'يربط الإمام الشعراوي بين الإيمان والعقل السليم فيرى أن الكون المحكم القوانين كتابٌ منظور يصدق الكتاب المسطور.\n\nوفي مسألة الابتلاء يبيّن أن الله يختبر المؤمن لا ليعذّبه بل ليرفع درجته ويكشف له صدق صبره ويلجئه إلى باب الدعاء؛ فالمرض أو الفقد قد يكون حجاباً يحجب شراً أعظم، أو سبباً ليذوق العبد حلاوة القرب من الله واليقين بلقائه.',
            bodyEn:
              'Imam Al-Shaarawi pairs reason with faith, observing that the finely governed universe is a visible book testifying to the same Wise Creator who revealed the Quran.\n\nTrials are never intended to crush believers, but to elevate character, awaken heartfelt supplication, and anchor the soul in eternal mercy.',
            keyRulingsAr: [
              'الابتلاء سنةٌ كونية لرفع الدرجات وتمحيص القلوب، وليس علامةً على غضب الله على عبده المؤمن.',
              'الصبر الجميل يجمع بين التداوي والدعاء والرضا بحكمة الله.',
            ],
            keyRulingsEn: [
              'Hardship elevates the believer and is never an automatic sign of divine displeasure.',
              'Graceful patience combines seeking remedies, prayer, and trust in God.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ... وَبَشِّرِ الصَّابِرِينَ﴾',
              translationEn: '“And We will surely test you with something of fear and hunger... but give good tidings to the patient.”',
              sourceAr: 'سورة البقرة: ١٥٥',
              sourceEn: 'Surah Al-Baqarah 2:155',
            },
            sourceCitationAr: 'كتاب «الأدلة المادية على وجود الله» للإمام الشعراوي.',
            sourceCitationEn: 'Material Evidences for God by Imam Al-Shaarawi.',
            azharVerificationNoteAr: 'مراجع وموافق لكتب العقيدة الوسطية في الأزهر الشريف.',
            azharVerificationNoteEn: 'Reviewed in harmony with mainstream Al-Azhar creed texts.',
            keywords: ['وجود الله', 'الابتلاء', 'الصبر', 'الشعراوي', 'trials'],
          },
        ],
      },
      {
        id: 'shaarawi-v3',
        number: 3,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الثالث: الأسرة والأخلاق وفتاوى التيسير اليومية',
          'Volume 3: Family, Noble Character & Accessible Rulings',
          'Volume 3 : Famille, éthique et avis accessibles',
          'Deel 3: Gezin, karakter en toegankelijke richtlijnen',
          'Band 3: Familie, Ethik und alltagsnahe Orientierung',
          '3. Cilt: Aile, Güzel Ahlak ve Kolaylaştırıcı Fetvalar',
          'Jilid 3: Keluarga, Akhlak Mulia & Fatwa Keseharian',
          'Volume 3: Famiglia, etica e orientamenti quotidiani'
        ),
        subtitle: loc8(
          'المودة والرحمة في البيت، والرزق الحلال، وإتقان العمل، ويسر العبادات',
          'Marital mercy, lawful earnings, excellence at work, and ease in worship',
          'Miséricorde familiale, travail licite et facilité dans l’adoration',
          'Gezinsbarmhartigheid, eerlijk werk en gemak in aanbidding',
          'Familiengüte, ehrliche Arbeit und Erleichterung im Gebet',
          'Aile huzuru, helal kazanç ve ibadetlerde kolaylık',
          'Keharmonisan rumah tangga, rezeki halal, dan kemudahan ibadah',
          'Misericordia familiare, lavoro onesto e semplicità nel culto'
        ),
        chapters: [
          {
            id: 'shaarawi-v3-c1',
            category: 'tazkiyah',
            title: loc8(
              'المودة والرحمة في البيت المسلم وتكريم المرأة والأم',
              'Affection & Mercy in the Home and Honoring Women & Mothers',
              'Affection et miséricorde au foyer et dignité de la femme',
              'Liefde en barmhartigheid in het gezin en eer voor de vrouw',
              'Liebe und Barmherzigkeit im Zuhause und Würde der Frau',
              'Ailede Sevgi, Merhamet ve Kadına Gösterilen Değer',
              'Mawaddah dan Rahmah dalam Keluarga serta Kemuliaan Ibu',
              'Affetto e misericordia in casa e dignità della donna'
            ),
            summary: loc8(
              'البيت الصالح يُبنى على السكن والتكامل والرحمة لا التنازع، والقوامة رعايةٌ ولين.',
              'A thriving home rests on serenity, partnership, and mercy rather than rivalry.',
              'Un foyer équilibré repose sur la paix, la complémentarité et le respect.',
              'Een gezond gezin rust op rust, partnerschap en wederzijds respect.',
              'Ein gesundes Zuhause ruht auf Partnerschaft, Ruhe und gegenseitigem Respekt.',
              'Huzurlu aile rekabet değil merhamet ve karşılıklı saygı üzerine kurulur.',
              'Rumah tangga sakinah dibangun atas kasih sayang dan saling memuliakan.',
              'Una casa serena si fonda su rispetto reciproco e misericordia.'
            ),
            bodyAr:
              'يؤكد الإمام الشعراوي أن آية الزواج في سورة الروم جمعت أركان البيت السعيد في ثلاث كلمات: «السكن والمودة والرحمة». فالسكن اطمئنان النفس، والمودة الحب المتبادل في العافية، أما الرحمة فهي الحصن الذي يحفظ البيت عند الأزمات وتقدم العمر.\n\nويبيّن أن القوامة تكليفٌ على الرجل بالإنفاق والرعاية والحماية واللين، وليست تسلّطاً ولا إهانة؛ فالرجل الكريم يقتدي برسول الله ﷺ الذي قال: «خيركم خيركم لأهله».',
            bodyEn:
              'Imam Al-Shaarawi highlights that Surah Ar-Rum summarizes a joyful home in three words: serenity (Sakan), affection (Mawaddah), and mercy (Rahmah). Serenity brings emotional safety, affection brightens ordinary days, and mercy sustains the bond through hardship.\n\nStewardship (Qiwamah) is a duty of care, provision, and gentleness—never harshness or control—mirroring the Prophet ﷺ who declared that the best of people are those best to their families.',
            keyRulingsAr: [
              'المعاشرة بالمعروف واجبٌ شرعي متبادل بين الزوجين، وإكرام المرأة من علامات تمام الرجولة.',
              'حلّ الخلافات الأسرية يقوم على الستر والحوار الهادئ وتغليب الرحمة.',
            ],
            keyRulingsEn: [
              'Kind companionship is a mutual Islamic duty; honoring one’s spouse reflects noble character.',
              'Family disputes are healed through calm dialogue, privacy, and mercy.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾',
              translationEn: '“And of His signs is that He created for you spouses from among yourselves that you may find tranquility in them, and placed between you affection and mercy.”',
              sourceAr: 'سورة الروم: ٢١',
              sourceEn: 'Surah Ar-Rum 30:21',
            },
            sourceCitationAr: 'كتاب «المرأة في القرآن الكريم» و«الأسرة المسلمة» للإمام الشعراوي.',
            sourceCitationEn: 'Women in the Noble Quran & The Muslim Family by Imam Al-Shaarawi.',
            azharVerificationNoteAr: 'متوافق مع وثيقة الأزهر للأسرة وفتاوى دار الإفتاء المصرية.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar family guidance and Dar al-Ifta ethics.',
            keywords: ['الأسرة', 'المرأة', 'المودة', 'القوامة', 'family'],
          },
          {
            id: 'shaarawi-v3-c2',
            category: 'fiqh',
            title: loc8(
              'الصدق والرزق الحلال ويسر العبادات في فتاوى الشعراوي',
              'Honesty, Lawful Earning & Ease in Daily Worship',
              'Honnêteté, travail licite et facilité dans l’adoration',
              'Eerlijkheid, eerlijk werk en gemak in aanbidding',
              'Ehrlichkeit, redlicher Erwerb und Erleichterung im Gebet',
              'Doğruluk, Helal Kazanç ve Günlük İbadetlerde Kolaylık',
              'Kejujuran, Rezeki Halal & Kemudahan Ibadah Harian',
              'Onestà, lavoro lecito e facilità nel culto quotidiano'
            ),
            summary: loc8(
              'فقه التيسير الذي يربط صحة العبادة بصفاء المعاملة وأكل الحلال والإتقان.',
              'Balanced jurisprudence linking sound worship to honest work and lawful income.',
              'Jurisprudence équilibrée liant adoration et travail intègre.',
              'Evenwichtige fiqh die aanbidding verbindt met eerlijk werk.',
              'Ausgewogene Rechtslehre zwischen Gebet und redlicher Arbeit.',
              'İbadeti helal kazanç ve iş ahlakıyla birleştiren kolaylaştırıcı fıkıh.',
              'Fikih kemudahan yang memadukan ibadah dengan kerja jujur dan halal.',
              'Giurisprudenza equilibrata che unisce culto e lavoro onesto.'
            ),
            bodyAr:
              'يركّز الإمام الشعراوي في فتاواه الميسّرة على أن العبادة ليست طقوساً منفصلة عن السوق والوظيفة؛ فمن أتقن عمله ولم يغشّ ولم يأكل مالاً حراماً فقد حوّل سعيه اليومي إلى عبادةٍ مثابٍ عليها.\n\nكما يوضّح يسر الشريعة للمريض والمسافر، ويذكّر بأن الفتاوى الشخصية الدقيقة تُعرض على علماء الأزهر ودار الإفتاء.',
            bodyEn:
              'Imam Al-Shaarawi reminds believers that worship is inseparable from integrity at work: mastering one’s craft and refusing deceit turns daily livelihood into rewarded worship.\n\nHe highlights Shariah’s concessions for travelers and the ill while affirming that specific personal fatwas should be confirmed with Al-Azhar or Dar al-Ifta scholars.',
            keyRulingsAr: [
              'إتقان العمل والصدق في المعاملة من أعظم أبواب البركة في الرزق وقبول الدعاء.',
              'الرجوع لأهل الاختصاص ودار الإفتاء واجبٌ في النوازل والمسائل الأسرية والمالية الخاصة.',
            ],
            keyRulingsEn: [
              'Excellence at work and honesty bring blessing in livelihood and acceptance of prayer.',
              'Specialized personal rulings must be confirmed directly with qualified muftis.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا»',
              translationEn: '“Indeed, Allah is Pure and accepts only that which is pure.”',
              sourceAr: 'رواه مسلم (١٠١٥) — حديث صحيح',
              sourceEn: 'Sahih Muslim (1015) — Sahih',
            },
            sourceCitationAr: 'كتاب «الفتاوى» للإمام الشعراوي — مراجعة الأزهر الشريف.',
            sourceCitationEn: 'Al-Fatawa by Imam Al-Shaarawi — Al-Azhar reviewed selection.',
            azharVerificationNoteAr: 'متفق مع المعتمد في فتاوى دار الإفتاء المصرية ومجمع البحوث الإسلامية.',
            azharVerificationNoteEn: 'Consistent with Dar al-Ifta al-Misriyyah and Al-Azhar rulings.',
            keywords: ['فتاوى', 'الرزق الحلال', 'التيسير', 'الشعراوي', 'fatwa'],
          },
        ],
      },
    ],
  },

  // 02. DR. MUSTAFA MAHMOUD
  {
    id: 'mustafa-mahmoud',
    order: 2,
    monogramAr: 'م',
    monogramLatin: 'MM',
    name: loc8(
      'الدكتور مصطفى محمود',
      'Dr. Mustafa Mahmoud',
      'Dr Mustafa Mahmoud',
      'Dr. Mustafa Mahmoud',
      'Dr. Mustafa Mahmoud',
      'Dr. Mustafa Mahmûd',
      'Dr. Mustafa Mahmud',
      'Dott. Mustafa Mahmoud'
    ),
    shortName: loc8(
      'د. مصطفى محمود',
      'Dr. Mustafa Mahmoud',
      'Dr Mustafa Mahmoud',
      'Dr. Mustafa Mahmoud',
      'Dr. Mustafa Mahmoud',
      'Dr. Mustafa Mahmûd',
      'Dr. Mustafa Mahmud',
      'Dott. Mustafa Mahmoud'
    ),
    epithet: loc8(
      'مفكّر «العلم والإيمان» · الطبيب والفيلسوف والأديب',
      'Thinker of “Science & Faith” · Physician, Philosopher & Author',
      'Penseur de « Science et Foi » · Médecin et écrivain',
      'Denker van “Wetenschap & Geloof” · Arts en auteur',
      'Denker von „Wissenschaft & Glaube“ · Arzt und Autor',
      '“Bilim ve İman” Düşünürü · Hekim ve Yazar',
      'Pemikir “Sains & Iman” · Dokter dan Cendekiawan',
      'Pensatore di “Scienza e Fede” · Medico e scrittore'
    ),
    eraAr: '١٣٤٠ – ١٤٣٠ هـ · ١٩٢١ – ٢٠٠٩ م',
    eraEn: '1921 – 2009 CE · 1340 – 1430 AH',
    primaryCategory: 'science-miracles',
    categories: ['science-miracles', 'aqidah', 'tazkiyah'],
    azharAccreditation: loc8(
      'تأملاته في العلم والإيمان واليقين تُعرض هنا مضبوطةً على منهج الأزهر الشريف في براهين التوحيد مع فصل التأمل العلمي عن الفتوى الفقهية المتخصصة.',
      'His science-and-faith essays are curated here within Al-Azhar creed safeguards, distinguishing reflection from formal jurisprudence.',
      'Ses ouvrages sur la science et la foi sont présentés selon les repères doctrinaux d’Al-Azhar.',
      'Zijn werken over wetenschap en geloof worden gepresenteerd binnen het Al-Azhar-kader.',
      'Seine Werke zu Wissenschaft und Glaube folgen hier den Grundsätzen der Al-Azhar.',
      'Bilim ve iman eserleri El-Ezher akaid ölçülerine uygun biçimde sunulmuştur.',
      'Karya pemikiran sains dan imannya disajikan selaras dengan kaidah akidah Al-Azhar.',
      'Le sue opere su scienza e fede sono presentate secondo i criteri di Al-Azhar.'
    ),
    fatwaAlignmentNote: loc8(
      'يُقدَّم د. مصطفى محمود مفكّراً في اليقين والعلم والإيمان، وتُحال المسائل الفقهية التفصيلية لفقهاء الأزهر ودار الإفتاء.',
      'Presented as a thinker in certainty, science, and faith; detailed legal rulings always anchor in Al-Azhar jurisprudence.',
      'Présenté comme penseur de la foi et de la science ; le Fiqh relève d’Al-Azhar.',
      'Gepresenteerd als denker over geloof en wetenschap; fiqh-details verwijzen naar Al-Azhar.',
      'Als Denker für Glaube und Wissenschaft vorgestellt; Fiqh-Details folgen Al-Azhar.',
      'İman ve bilim düşünürü olarak sunulur; fıkıh hükümleri El-Ezher’e dayandırılır.',
      'Disajikan sebagai pemikir sains dan iman; hukum fikih merujuk ulama Al-Azhar.',
      'Presentato come pensatore di fede e scienza; il Fiqh fa capo ad Al-Azhar.'
    ),
    biography: loc8(
      'طبيبٌ ومفكّر وأديب مصري خاض رحلة بحثٍ عقلي من الشك إلى اليقين، وسخّر قلمه وبرنامجه الشهير «العلم والإيمان» في إبراز آيات الله في الكون والنفس والحياة، وأنشأ جمعيةً ومجمعاً طبياً خيرياً يخدم ملايين المرضى.',
      'An Egyptian physician, author, and thinker whose honest journey moved from doubt to deep certainty. Through over 400 episodes of “Science & Faith” and dozens of books, he illuminated God’s signs in medicine and nature while founding a major charitable medical complex.',
      'Médecin et écrivain égyptien célèbre pour son parcours du doute à la certitude et « Science et Foi ».',
      'Egyptisch arts en schrijver bekend om zijn reis van twijfel naar zekerheid en “Wetenschap & Geloof”.',
      'Ägyptischer Arzt und Autor, berühmt für „Wissenschaft & Glaube“ und seinen Weg zur Gewissheit.',
      'Şüpheden yakîne yolculuğu ve “Bilim ve İman” programıyla tanınan Mısırlı hekim ve düşünür.',
      'Dokter dan pemikir Mesir yang dikenal lewat perjalanan menuju keyakinan dan program “Sains & Iman”.',
      'Medico e scrittore egiziano celebre per il percorso dal dubbio alla certezza e “Scienza e Fede”.'
    ),
    signatureQuoteAr: '«لو كان الكون وليد صدفة عمياء، لما وُجد قانون واحد في الخلية أو المجرة؛ إنما هي يدُ خالقٍ حكيم.»',
    signatureQuoteEn: '“Had the universe been the product of blind chance, neither a living cell nor a galaxy would obey exact laws; every law proclaims a Wise Creator.”',
    landmarkWorksAr: [
      'رحلتي من الشك إلى الإيمان',
      'حوار مع صديقي الملحد',
      'العلم والإيمان (التأملات الكونية والطبية)',
      'الإسلام ما هو؟',
    ],
    landmarkWorksEn: [
      'My Journey from Doubt to Faith',
      'Dialogue with My Atheist Friend',
      'Science and Faith (Cosmic & Medical Reflections)',
      'What Is Islam?',
    ],
    volumes: [
      {
        id: 'mm-v1',
        number: 1,
        classification: 'aqidah',
        title: loc8(
          'المجلد الأول: رحلتي من الشك إلى اليقين',
          'Volume 1: From Honest Doubt to Firm Certainty',
          'Volume 1 : Du doute honnête à la certitude',
          'Deel 1: Van eerlijke twijfel naar vaste zekerheid',
          'Band 1: Vom ehrlichen Zweifel zur festen Gewissheit',
          '1. Cilt: Şüpheden Yakîne Fikir Yolculuğu',
          'Jilid 1: Perjalanan dari Keraguan Menuju Keyakinan',
          'Volume 1: Dal dubbio sincero alla salda certezza'
        ),
        subtitle: loc8(
          'براهين النظام الكوني والعدل الإلهي والحوار العقلي الهادئ',
          'Cosmic order proofs, divine justice, and calm rational dialogue',
          'Preuves de l’ordre cosmique et dialogue rationnel serein',
          'Bewijzen van kosmische orde en rustige rationele dialoog',
          'Beweise der kosmischen Ordnung und ruhiger Dialog',
          'Kâinat düzeninin delilleri ve sakin aklî diyalog',
          'Bukti keteraturan kosmos dan dialog rasional yang tenang',
          'Prove dell’ordine cosmico e dialogo razionale sereno'
        ),
        chapters: [
          {
            id: 'mm-v1-c1',
            category: 'aqidah',
            title: loc8(
              'استحالة الصدفة العشوائية وشهادة القوانين الكونية للخالق',
              'Why Blind Chance Fails: Cosmic Laws Testify to a Creator',
              'L’impossibilité du hasard aveugle face aux lois cosmiques',
              'Waarom blind toeval tekortschiet tegenover kosmische wetten',
              'Warum blinder Zufall vor den Naturgesetzen versagt',
              'Tesadüfün İmkânsızlığı ve Kâinat Kanunlarının Şehadeti',
              'Mustahilnya Kebetulan dan Kesaksian Hukum Alam',
              'L’impossibilità del caso cieco di fronte alle leggi cosmiche'
            ),
            summary: loc8(
              'الشفرة الوراثية والضبط الدقيق في الكون يستلزمان عِلماً وإرادةً وحكمةً مسبقة.',
              'Genetic coding and cosmic fine-tuning require prior knowledge and creative will.',
              'L’ordre biologique et cosmique suppose une intelligence créatrice.',
              'Biologische orde en kosmische fijninstelling wijzen op een Schepper.',
              'Genetische Information und kosmische Feinabstimmung verweisen auf den Schöpfer.',
              'Genetik şifre ve kâinattaki hassas dengenin bilinçli bir Yaratıcıyı gerektirmesi.',
              'Kode genetik dan keteraturan kosmos meniscayakan Pencipta Yang Mahabijaksana.',
              'L’ordine genetico e cosmico testimonia un Creatore sapiente.'
            ),
            bodyAr:
              'يروي د. مصطفى محمود كيف قاده البحث العلمي المتجرّد إلى رفض فكرة الصدفة المطلقة؛ فالخلية الحية الواحدة تعمل كمدينة صناعية متكاملة فيها شفرات وراثية دقيقة وبرامج إصلاح وتنظيم يستحيل أن تتجمع تلقائياً من تفاعلات عمياء.\n\nفإذا رأيت ساعة متقنة في صحراء لم تخطر ببالك لحظة أن الرمل والريح كوّناها مصادفة، فكيف بكونٍ تدور فيه المجرات بدقة وتتنفس فيه الكائنات وفق توازن كيميائي معجز؟',
            bodyEn:
              'Dr. Mustafa Mahmoud recounts how empirical study led him to refute blind chance: a single living cell functions like a self-regulating city driven by coded genetic information that random collisions cannot author.\n\nNobody finding a calibrated watch in a desert credits wind and sand; far less can a finely tuned cosmos of galaxies and living consciousness arise without a Wise Creator.',
            keyRulingsAr: [
              'التفكّر العقلي الصادق طريقٌ موصلٌ إلى الإيمان، ولا تعارض بين العلم الصحيح والوحي.',
              'الشك المنهجي الباحث عن الحقيقة يزول بالنظر المتجرد في آيات الأنفس والآفاق.',
            ],
            keyRulingsEn: [
              'Honest rational reflection leads toward faith; verified science never clashes with sound revelation.',
              'Sincere questioning turns into certainty through observing design in nature and conscience.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خُلِقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ﴾',
              translationEn: '“Or were they created by nothing, or were they the creators of themselves? Or did they create the heavens and the earth? Rather, they are not certain.”',
              sourceAr: 'سورة الطور: ٣٥–٣٦',
              sourceEn: 'Surah At-Tur 52:35–36',
            },
            sourceCitationAr: 'كتاب «رحلتي من الشك إلى الإيمان» و«حوار مع صديقي الملحد» — د. مصطفى محمود.',
            sourceCitationEn: 'My Journey from Doubt to Faith — Dr. Mustafa Mahmoud.',
            azharVerificationNoteAr: 'متوافق مع دليل النظام والإحكام في كتب العقيدة الأزهرية.',
            azharVerificationNoteEn: 'Harmonious with classical Al-Azhar teleological proofs.',
            keywords: ['مصطفى محمود', 'الشك', 'اليقين', 'الصدفة', 'certainty'],
          },
          {
            id: 'mm-v1-c2',
            category: 'aqidah',
            title: loc8(
              'سؤال الشر وحرية الإنسان وتمام العدل الإلهي في الآخرة',
              'Evil, Human Freedom & Complete Justice in the Hereafter',
              'Le mal, la liberté humaine et la justice dans l’au-delà',
              'Het kwaad, menselijke vrijheid en rechtvaardigheid in het Hiernamaals',
              'Das Böse, menschliche Freiheit und Gerechtigkeit im Jenseits',
              'Kötülük Problemi, İnsan Özgürlüğü ve Ahirette Tam Adalet',
              'Persoalan Keburukan, Kebebasan Manusia & Keadilan Akhirat',
              'Il male, la libertà umana e la giustizia nell’Aldilà'
            ),
            summary: loc8(
              'الحرية هي التي تمنح الخير قيمته، واليوم الآخر يكمل ميزان العدل المطلق.',
              'Moral freedom gives goodness meaning, and the Hereafter completes absolute justice.',
              'La liberté donne sens au bien et l’au-delà accomplit la justice.',
              'Vrijheid geeft het goede betekenis en het Hiernamaals voltooit gerechtigheid.',
              'Freiheit macht das Gute wertvoll und das Jenseits vollendet Gerechtigkeit.',
              'Özgürlük iyiliğe anlam katar, ahiret ise mutlak adaleti tamamlar.',
              'Kebebasan memberi makna pada kebaikan dan akhirat menyempurnakan keadilan.',
              'La libertà dà valore al bene e l’Aldilà compie la giustizia.'
            ),
            bodyAr:
              'يبين د. مصطفى محمود أن الإنسان لو خُلق مجبوراً على الخير كالآلة لما كان للفضيلة ولا للشجاعة ولا للمحبة معنى؛ فالحرية هي الشرط الذي يصنع قيمة الاختيار الأخلاقي.\n\nوالحكم على عدل الله من مشهد الدنيا وحده يشبه من يحكم على رواية كاملة من سطر واحد؛ فالدنيا دار امتحان، أما الميزان الكامل الذي لا يُظلم فيه مثقال ذرة ففي اليوم الآخر.',
            bodyEn:
              'Dr. Mustafa Mahmoud explains that if humans were programmed like machines to do only good, virtue, courage, and love would cease to exist. Moral freedom makes goodness meaningful.\n\nJudging justice from earthly life alone is like judging a whole book from one line; earthly life is an exam whose complete justice unfolds in the Hereafter.',
            keyRulingsAr: [
              'حرية الاختيار تكريمٌ للإنسان، وهي التي تمنح الصدق والرحمة والعدل قيمتها.',
              'الإيمان باليوم الآخر يجبر القلوب المظلومة ويحقق تمام العدل الإلهي.',
            ],
            keyRulingsEn: [
              'Moral agency honors human beings and makes honesty and compassion meaningful.',
              'Faith in the Hereafter consoles every wronged soul with absolute justice.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَنَضَعُ الْمَوَازِينَ الْقِسْطَ لِيَوْمِ الْقِيَامَةِ فَلَا تُظْلَمُ نَفْسٌ شَيْئًا﴾',
              translationEn: '“And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at all.”',
              sourceAr: 'سورة الأنبياء: ٤٧',
              sourceEn: 'Surah Al-Anbiya 21:47',
            },
            sourceCitationAr: 'كتاب «حوار مع صديقي الملحد» — د. مصطفى محمود.',
            sourceCitationEn: 'Dialogue with My Atheist Friend — Dr. Mustafa Mahmoud.',
            azharVerificationNoteAr: 'متفق مع منهج الأزهر في بيان حكمة التكليف والعدل الإلهي.',
            azharVerificationNoteEn: 'Consistent with Al-Azhar explanations of moral accountability.',
            keywords: ['الشر', 'العدل الإلهي', 'الحرية', 'الآخرة', 'justice'],
          },
        ],
      },
      {
        id: 'mm-v2',
        number: 2,
        classification: 'science-miracles',
        title: loc8(
          'المجلد الثاني: العلم والإيمان — آيات الله في الجسد والطبيعة',
          'Volume 2: Science & Faith — Signs in the Body & Nature',
          'Volume 2 : Science et Foi — Signes dans le corps et la nature',
          'Deel 2: Wetenschap & Geloof — Tekenen in lichaam en natuur',
          'Band 2: Wissenschaft & Glaube — Zeichen in Körper und Natur',
          '2. Cilt: Bilim ve İman — Beden ve Tabiattaki Ayetler',
          'Jilid 2: Sains & Iman — Tanda Kebesaran di Tubuh & Alam',
          'Volume 2: Scienza e Fede — Segni nel corpo e nella natura'
        ),
        subtitle: loc8(
          'تأملات طبيبٍ في القلب والعين والمناعة وهندسة مملكة النحل',
          'A physician’s reflections on the heart, eye, immunity, and honeybee geometry',
          'Réflexions médicales sur le corps humain et les abeilles',
          'Medische reflecties over het lichaam en de geometrie van bijen',
          'Medizinische Betrachtungen über den Körper und das Bienenreich',
          'Bir hekimin gözünden insan bedeni ve arılar krallığı',
          'Renungan dokter tentang organ tubuh dan geometri sarang lebah',
          'Riflessioni di un medico sul corpo umano e sulle api'
        ),
        chapters: [
          {
            id: 'mm-v2-c1',
            category: 'science-miracles',
            title: loc8(
              'المعجزة الصامتة في الجسد: القلب والعين والجهاز المناعي',
              'The Silent Miracle Within: Heart, Eye & Immune System',
              'Le miracle silencieux : cœur, œil et système immunitaire',
              'Het stille wonder: hart, oog en immuunsysteem',
              'Das stille Wunder: Herz, Auge und Immunsystem',
              'İnsan Bedenindeki Sessiz Mucize: Kalp, Göz ve Bağışıklık',
              'Mukjizat Sunyi dalam Tubuh: Jantung, Mata & Imunitas',
              'Il miracolo silenzioso: cuore, occhio e sistema immunitario'
            ),
            summary: loc8(
              'نظرة طبية إيمانية على دقة أجهزة الإنسان التي تعمل ليل نهار برحمة الخالق.',
              'A medical-spiritual reflection on vital organs operating tirelessly day and night.',
              'Regard médical et spirituel sur la précision silencieuse du corps humain.',
              'Medisch-spirituele blik op de verfijning van menselijke organen.',
              'Medizinisch-spiritueller Blick auf das Zusammenspiel unserer Organe.',
              'İnsan organlarının kusursuz işleyişi üzerine tıbbî ve imanî tefekkür.',
              'Tinjauan medis dan imani atas organ tubuh yang bekerja tanpa henti.',
              'Sguardo medico e spirituale sulla precisione del corpo umano.'
            ),
            bodyAr:
              'من واقع دراسته الطبية يأخذ د. مصطفى محمود القارئ داخل جسد الإنسان: قلبٌ ينبض مائة ألف نبضة يومياً بلا توقف، وعينٌ تضبط البؤرة والإضاءة أسرع من أدق الكاميرات، وجهازٌ مناعي يميّز بين الخلايا الصديقة والميكروبات الغازية ويحفظ ذاكرةً للأمراض.\n\nهذه المعجزات تحوّل علم الطب إلى عبادة شكر؛ وتدعونا آية ﴿وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ﴾ إلى يقظة القلب ودوام الحمد.',
            bodyEn:
              'Drawing on his medical background, Dr. Mustafa Mahmoud explores the human body: a heart beating ~100,000 times daily without rest, an eye focusing instantly, and an immune system distinguishing self from invader while building lifelong memory.\n\nSeen with an awakened heart, physiology turns into gratitude, answering: “And within yourselves—will you not then see?”',
            keyRulingsAr: [
              'التفكّر في خلق الإنسان والكون عبادةٌ قلبية تزيد اليقين والخشوع.',
              'حفظ الصحة والتداوي وشكر نعمة العافية واجبٌ شرعي وإنساني.',
            ],
            keyRulingsEn: [
              'Contemplating human physiology deepens gratitude and awe before the Creator.',
              'Caring for health and seeking medical remedies honor God’s trust.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ﴾',
              translationEn: '“And in yourselves—will you not then see?”',
              sourceAr: 'سورة الذاريات: ٢١',
              sourceEn: 'Surah Adh-Dhariyat 51:21',
            },
            sourceCitationAr: 'سلسلة «العلم والإيمان» — د. مصطفى محمود.',
            sourceCitationEn: 'Science and Faith series — Dr. Mustafa Mahmoud.',
            azharVerificationNoteAr: 'تأملات علمية منضبطة توافق منهج التفكّر القرآني بالأزهر.',
            azharVerificationNoteEn: 'Disciplined reflection aligned with Al-Azhar guidance.',
            keywords: ['القلب', 'العين', 'المناعة', 'العلم والإيمان', 'biology'],
          },
          {
            id: 'mm-v2-c2',
            category: 'science-miracles',
            title: loc8(
              'مملكة النحل وهندسة الطبيعة: وحيُ الغريزة والإتقان',
              'The Kingdom of Bees & Nature’s Geometry',
              'Le royaume des abeilles et la géométrie naturelle',
              'Het bijenrijk en de geometrie van de natuur',
              'Das Reich der Bienen und die Geometrie der Natur',
              'Arılar Krallığı ve Tabiattaki Mühendislik',
              'Kerajaan Lebah dan Geometri Alam Semesta',
              'Il regno delle api e la geometria naturale'
            ),
            summary: loc8(
              'هندسة الشكل السداسي في خلية النحل ولغة التواصل الدقيقة وإنتاج العسل الشافي.',
              'Hexagonal comb engineering, solar navigation dances, and the healing gifts of honey.',
              'Alvéoles hexagonales optimales, danse solaire et bienfaits du miel.',
              'Zeshoekige raten, bijendans en de geneeskracht van honing.',
              'Sechseckige Waben, Bienentanz und die Heilkraft des Honigs.',
              'Altıgen petek mühendisliği, yön bulma dili ve şifalı bal mucizesi.',
              'Rekayasa sarang heksagonal, bahasa navigasi lebah, dan madu penyembuh.',
              'Celle esagonali ottimali, danza delle api e proprietà del miele.'
            ),
            bodyAr:
              'يقف د. مصطفى محمود أمام هندسة خلية النحل: فالشكل السداسي هو الشكل الهندسي الوحيد الذي يملأ الفراغ بالكامل دون فجوات بأقل كمية شمع وأعلى متانة.\n\nوتتكامل هذه الهندسة مع لغة «رقصة النحل» التي تحدد زاوية الشمس ومسافة الزهور بدقة، وإنتاج العسل المتنوع خصائصه العلاجية مصداقاً لقوله تعالى ﴿وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ﴾.',
            bodyEn:
              'Dr. Mustafa Mahmoud highlights honeycomb mathematics: regular hexagons tile space with zero wasted gaps, minimal wax, and maximal strength.\n\nPaired with the bee’s directional waggle dance and the healing diversity of honey, nature vividly illustrates “And your Lord inspired the bee.”',
            keyRulingsAr: [
              'الهداية الفطرية للمخلوقات برهانٌ حيٌّ على عناية الله بخلقه.',
              'التدبّر في الطبيعة يغرس محبة الخالق واحترام البيئة.',
            ],
            keyRulingsEn: [
              'Instinctive guidance across nature is a living proof of divine providence.',
              'Observing nature nurtures reverence and ecological stewardship.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ﴾',
              translationEn: '“There emerges from their bellies a drink, varying in colors, in which there is healing for people.”',
              sourceAr: 'سورة النحل: ٦٩',
              sourceEn: 'Surah An-Nahl 16:69',
            },
            sourceCitationAr: 'تأملات «العلم والإيمان» — د. مصطفى محمود.',
            sourceCitationEn: 'Science and Faith reflections — Dr. Mustafa Mahmoud.',
            azharVerificationNoteAr: 'متوافق مع الضوابط الشرعية للتفكّر في المخلوقات.',
            azharVerificationNoteEn: 'Aligned with sound Quranic reflection on creation.',
            keywords: ['النحل', 'العسل', 'الطبيعة', 'مصطفى محمود', 'bees'],
          },
        ],
      },
      {
        id: 'mm-v3',
        number: 3,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الثالث: النفس والروح والسكينة الإنسانية',
          'Volume 3: Soul, Balance & Inner Serenity',
          'Volume 3 : Âme, équilibre et sérénité intérieure',
          'Deel 3: Ziel, evenwicht en innerlijke rust',
          'Band 3: Seele, Maß und innere Ruhe',
          '3. Cilt: Ruh, Denge ve Kalbî Huzur',
          'Jilid 3: Jiwa, Keseimbangan & Ketenangan Batin',
          'Volume 3: Anima, equilibrio e serenità interiore'
        ),
        subtitle: loc8(
          'معاني الزهد والرحمة وخدمة المحتاجين وتوازن الروح والمادة',
          'Detachment, charitable service, and harmony between spirit and material life',
          'Détachement, service charitable et équilibre esprit-matière',
          'Onthechting, barmhartigheid en balans tussen geest en materie',
          'Innere Freiheit, Nächstenliebe und Ausgleich von Geist und Materie',
          'Zühd, insanlığa hizmet ve ruh-madde dengesi',
          'Zuhud sejati, kepedulian sosial, dan harmoni ruhani-duniawi',
          'Distacco interiore, carità ed equilibrio tra spirito e materia'
        ),
        chapters: [
          {
            id: 'mm-v3-c1',
            category: 'tazkiyah',
            title: loc8(
              'سرّ السكينة: أن تكون الدنيا في يدك لا في قلبك',
              'The Secret of Serenity: Holding the World in Your Hand, Not Your Heart',
              'Le secret de la sérénité : le monde dans la main, non dans le cœur',
              'Het geheim van rust: de wereld in je hand, niet in je hart',
              'Das Geheimnis der Ruhe: Die Welt in der Hand, nicht im Herzen',
              'Huzurun Sırrı: Dünyayı Kalpte Değil Elde Tutmak',
              'Rahasia Ketenangan: Dunia di Tangan, Bukan di Hati',
              'Il segreto della serenità: il mondo in mano, non nel cuore'
            ),
            summary: loc8(
              'لماذا لا تكفي المادة وحدها لإسعاد القلب، وكيف يصنع العطاء والذكر طمأنينة دائمة.',
              'Why wealth alone cannot satisfy the heart, and how remembrance and service bring peace.',
              'Pourquoi la matière ne suffit pas et comment le don apaise le cœur.',
              'Waarom materie alleen geen rust geeft en geven het hart verruimt.',
              'Warum Besitz allein nicht erfüllt und Nächstenliebe inneren Frieden schenkt.',
              'Maddenin tek başına yetmemesi ve infak ile zikrin verdiği huzur.',
              'Mengapa materi tak cukup membahagiakan hati dan peran sedekah serta zikir.',
              'Perché i beni materiali non bastano e la generosità porta pace.'
            ),
            bodyAr:
              'يرصد د. مصطفى محمود مفارقة العصر: تقدّمٌ ماديٌّ هائل يُقابله قلقٌ متزايد، لأن الإنسان روحٌ تشتاق إلى المعنى والاتصال بخالقها. فالمتعة المادية تنطفئ سريعاً، أما السعادة الروحية فتأتي من الرضا والصدق وخدمة الناس ومسح دمعة محتاج.\n\nوقد ترجم ذلك عملياً بتأسيسه المجمع الطبي الخيري الذي عالج ملايين المرضى، مؤكداً أن أحب الأعمال إلى الله سرورٌ تدخله على قلب إنسان.',
            bodyEn:
              'Dr. Mustafa Mahmoud observes modernity’s paradox: vast material comfort alongside widespread anxiety. Because humans are souls yearning for meaning, sensory thrills fade while fulfillment endures through sincerity, remembrance, and relieving others’ suffering.\n\nHe lived this ethic by founding his charitable hospital, proving that serving humanity brings deep inner calm.',
            keyRulingsAr: [
              'العطاء وخدمة المحتاجين دواءٌ عمليٌّ للقلق والانشغال بالذات.',
              'التوازن الإسلامي يجمع بين إعمار الدنيا وامتلاء القلب بذكر الله.',
            ],
            keyRulingsEn: [
              'Generosity and serving the needy heal anxiety and self-absorption.',
              'Islamic balance pairs active work with a heart anchored in remembrance of God.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾',
              translationEn: '“Those who believe and whose hearts find rest in the remembrance of Allah.”',
              sourceAr: 'سورة الرعد: ٢٨',
              sourceEn: 'Surah Ar-Ra’d 13:28',
            },
            sourceCitationAr: 'مختارات د. مصطفى محمود في التزكية والحكمة.',
            sourceCitationEn: 'Selected spiritual essays by Dr. Mustafa Mahmoud.',
            azharVerificationNoteAr: 'موافق لأصول التزكية الإسلامية الرصينة وخدمة المجتمع.',
            azharVerificationNoteEn: 'Aligned with authentic Islamic ethics of spiritual peace.',
            keywords: ['السكينة', 'الزهد', 'العطاء', 'مصطفى محمود', 'serenity'],
          },
          {
            id: 'mm-v3-c2',
            category: 'tazkiyah',
            title: loc8(
              'الإسلام بين الروح والمادة: رسالة توازنٍ بلا تطرف ولا انعزال',
              'Islam Between Spirit & Matter: Balance Without Extremism',
              'L’Islam entre esprit et matière : équilibre sans extrémisme',
              'Islam tussen geest en materie: evenwicht zonder extremisme',
              'Islam zwischen Geist und Materie: Maß ohne Extremismus',
              'Ruh ile Madde Arasında İslam: Aşırılıktan Uzak Denge',
              'Islam Antara Ruh dan Materi: Keseimbangan Tanpa Ekstremisme',
              'L’Islam tra spirito e materia: equilibrio senza estremismi'
            ),
            summary: loc8(
              'بناء إنسانٍ منتجٍ رحيمٍ يجمع بين إتقان العلم ورقة القلب.',
              'Nurturing productive, compassionate believers uniting scientific skill with gentle hearts.',
              'Former des personnes productives unissant savoir et bonté.',
              'Productieve en barmhartige mensen vormen met kennis en zachtheid.',
              'Fachliche Tüchtigkeit mit einem mitfühlenden Herzen verbinden.',
              'İlim, üretim ve merhameti birleştiren dengeli insan modeli.',
              'Membentuk insan produktif yang memadukan ilmu dan kelembutan hati.',
              'Formare persone operose unendo competenza e compassione.'
            ),
            bodyAr:
              'يدعو د. مصطفى محمود إلى فهم الإسلام ديناً حضارياً متوازناً يرفض الرهبانية السلبية كما يرفض المادية المتوحشة. فالمسلم الحق عالمٌ متقن في تخصصه، رحيمٌ في بيته، صادقٌ مع الناس جميعاً.\n\nوالنهضة الحقيقية تبدأ بإصلاح الضمير واحترام الوقت وإتقان العمل والأخلاق الرفيعة.',
            bodyEn:
              'Dr. Mustafa Mahmoud portrays Islam as a balanced civilization rejecting both passive withdrawal and heartless materialism. A true believer excels professionally, cherishes family, and deals truthfully with all humanity.',
            keyRulingsAr: [
              'الوسطية الإسلامية توازنٌ بين حقوق الروح ومتطلبات الحياة والعمل.',
              'النهضة الحقيقية تبدأ بالصدق وإتقان العمل والرحمة بالخلق.',
            ],
            keyRulingsEn: [
              'Islamic moderation harmonizes devotion with active worldly excellence.',
              'Lasting renewal starts with honesty, excellence in craft, and compassion.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا ۖ وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ﴾',
              translationEn: '“Seek, through that which Allah has given you, the home of the Hereafter; and do not forget your share of the world. And do good as Allah has done good to you.”',
              sourceAr: 'سورة القصص: ٧٧',
              sourceEn: 'Surah Al-Qasas 28:77',
            },
            sourceCitationAr: 'كتاب «الإسلام ما هو؟» — د. مصطفى محمود.',
            sourceCitationEn: 'What Is Islam? — Dr. Mustafa Mahmoud.',
            azharVerificationNoteAr: 'متوافق مع منهج الوسطية والاعتدال بالأزهر الشريف.',
            azharVerificationNoteEn: 'Harmonious with Al-Azhar’s Wasatiyyah methodology.',
            keywords: ['الوسطية', 'التوازن', 'الحضارة', 'balance'],
          },
        ],
      },
    ],
  },
];
