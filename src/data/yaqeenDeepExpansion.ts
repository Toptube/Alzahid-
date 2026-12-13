import type { AppLocale } from '../i18n/languages';
import { loc8 } from './scholarsHelpers';
import { YAQEEN_ARTICLES, type YaqeenArticle } from './yaqeenEncyclopediaData';
import {
  YAQEEN_CONTEMPORARY_ARTICLES,
  YAQEEN_CONTEMPORARY_DEEP_MODULES,
} from './yaqeenDoubtDossiers';

export interface YaqeenDeepSection {
  headingAr: string;
  headingEn: string;
  bodyAr: string;
  bodyEn: string;
}

export interface YaqeenSubObjection {
  qAr: string;
  aAr: string;
  qEn: string;
  aEn: string;
}

export interface YaqeenDeepModule {
  deepSections: YaqeenDeepSection[];
  subObjections: YaqeenSubObjection[];
  hadithProof?: {
    textAr: string;
    refAr: string;
    textEn: string;
    refEn: string;
  };
  recommendedScholarId: string;
  recommendedScholarLabelAr: string;
  recommendedScholarLabelEn: string;
}

export const YAQEEN_EXTRA_ARTICLES: YaqeenArticle[] = [
  {
    id: 'free-will-and-qadar',
    chapterId: 'origin-cosmos',
    order: 3,
    title: loc8(
      'القضاء والقدر وحرية الإرادة: كيف يجتمع علم الله السابق مع اختيار الإنسان؟',
      'Divine Decree (Qadar) & Human Free Will: Foreknowledge vs. Compulsion',
      'Décret divin (Qadar) et libre arbitre : prescience sans contrainte',
      'Goddelijke voorbeschikking (Qadar) en vrije wil van de mens',
      'Göttliche Bestimmung (Qadar) und menschliche Willensfreiheit',
      'Kaza, Kader ve İnsanın Özgür İradesi: İlahi İlim Zorlama Değildir',
      'Qadha, Qadar, dan Kebebasan Memilih Manusia',
      'Decreto divino (Qadar) e libero arbitrio umano'
    ),
    question: loc8(
      'إذا كان الله يعلم مسبقاً كل ما سيفعله الإنسان وكتبه في اللوح المحفوظ، فهل الإنسان مسيّر مجبور أم مخيّر مسؤول عن أفعاله؟',
      'If God already knows and recorded every choice a human will make, are humans truly free and morally accountable—or merely forced?',
      'Si Dieu connaît d’avance nos actes, l’être humain est-il vraiment libre et responsable ?',
      'Als God vooraf weet wat wij kiezen, heeft de mens dan werkelijk een vrije wil?',
      'Wenn Gott unsere Entscheidungen im Voraus kennt, ist der Mensch dann wirklich frei?',
      'Allah insanın yapacağı her şeyi önceden biliyorsa, insan gerçekten özgür ve sorumlu mudur?',
      'Jika Allah sudah mengetahui seluruh pilihan kita, apakah manusia benar-benar bebas memilih?',
      'Se Dio conosce in anticipo ogni nostra scelta, l’essere umano è davvero libero?'
    ),
    doubtOrigin: loc8(
      'ينشأ الإشكال من الخلط الشائع بين «العِلم الكاشف» و«الجبر القاهر»؛ فيظن السائل أن علم الله بما سيختاره الإنسان هو الذي أكرهه على الاختيار، بينما العلم صفة كشفٍ وإحاطةٍ لا صفة إكراه.',
      'The confusion arises from equating “knowledge” with “coercion”—assuming that because God knows what a person will freely choose, God forced that choice.',
      'La confusion vient de l’assimilation erronée entre la science divine et la contrainte.',
      'De verwarring ontstaat door voorkennis ten onrechte gelijk te stellen aan dwang.',
      'Das Missverständnis entsteht, weil Vorherwissen fälschlich mit Zwang gleichgesetzt wird.',
      'Yanılgı, Allah’ın bilmesini (ilmini) insanı zorlamakla karıştırmaktan doğar.',
      'Kesalahpahaman muncul karena menyamakan ilmu Allah yang Maha Mengetahui dengan paksaan.',
      'La confusione nasce dal confondere la conoscenza anticipata con la costrizione.'
    ),
    dialogueAnswer: loc8(
      'يفرّق علماء العقيدة الأشعرية والماتريدية بالأزهر الشريف تفريقاً بديعاً بين دائرتين في حياة الإنسان: دائرةٌ لا اختيار له فيها (كلونه وطوله وميلاده ونبض قلبه وزمانه ومكانه)، وهذه لا يُحاسَب عليها الإنسان؛ ودائرةٌ منحه الله فيها عقلاً وإرادةً وقدرةً على الترجيح (كالصدق أو الكذب، والعدل أو الظلم، والصلاة أو تركها)، وهذه هي مناط التكليف والمسؤولية.\n\nأما علم الله الأزلي فليس سبباً للإكراه؛ ومثال ذلك للتقريب — ولله المثل الأعلى — أن الأستاذ الخبير بطلابه قد يكتب قبل الامتحان أن الطالب المجتهد سينجح والطالب المهمل سيرسب، فهل كتابته هي التي أجبرت المهمل على ترك المذاكرة؟ قطعاً لا، بل علمُه سبق اختيارَ الطالب الحرّ. والله سبحانه فوق الزمن، يرى الماضي والحاضر والمستقبل في آنٍ واحد؛ فهو يعلم ما ستختاره أنت بإرادتك الحرّة قبل أن تختاره.\n\nبل إن وجدان كل إنسان يشهد بضرورة الفطرة بالفرق بين حركة يده حين يرفعها بإرادته، وحركتها حين ترتعش رغماً عنه؛ وهذا التفريق الوجداني القاطع هو أصل المسؤولية الأخلاقية والعدالة الإلهية.',
      'Classical Sunni and Al-Azhar theologians draw a crystal-clear distinction between two domains of human life: the involuntary domain (birthplace, heartbeat, height, era), for which no person is judged, and the voluntary moral domain (honesty vs. deceit, kindness vs. cruelty, worship vs. neglect), where God endowed humanity with reason and choice.\n\nDivine foreknowledge is descriptive, not coercive. By way of simple analogy, a seasoned teacher may accurately predict before an exam that a diligent student will pass and a negligent one will fail—yet the teacher’s knowledge never forced the student to skip studying. God transcends time entirely, seeing past, present, and future as one; He knows what you will freely choose without depriving you of your choice.\n\nEvery human directly experiences the unmistakable difference between voluntarily raising their hand and an involuntary tremor. That universal inner consciousness establishes moral responsibility and divine justice.',
      'Les savants d’Al-Azhar distinguent le domaine involontaire (naissance, battement du cœur), hors jugement, du domaine moral libre où l’homme choisit. La prescience divine éclaire sans jamais contraindre.',
      'Al-Azhar-geleerden onderscheiden wat buiten onze wil ligt van onze bewuste morele keuzes. Gods voorkennis beschrijft onze vrije keuze zonder ons te dwingen.',
      'Die Theologie unterscheidet klar zwischen unwillkürlichen Gegebenheiten und freien moralischen Entscheidungen. Gottes Vorherwissen ist kein Zwang.',
      'Ehl-i Sünnet kelamı insanın iradesi dışındaki alan ile özgürce seçtiği sorumluluk alanını ayırır; ilahi ilim, zorlayıcı değil kuşatıcıdır.',
      'Ulama Al-Azhar membedakan hal di luar kehendak manusia dengan pilihan moral bebas; ilmu Allah tidak memaksa pilihan hamba.',
      'I teologi distinguono l’ambito involontario dalle scelte morali libere: la prescienza divina conosce senza mai costringere.'
    ),
    quranVerseAr: '﴿وَقُلِ الْحَقُّ مِن رَّبِّكُمْ ۖ فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ﴾',
    quranRef: loc8('سورة الكهف: ٢٩', 'Surah Al-Kahf 18:29', 'Sourate Al-Kahf 18:29', 'Soera Al-Kahf 18:29', 'Sure Al-Kahf 18:29', 'Kehf Suresi 18:29', 'QS. Al-Kahf 18:29', 'Sura Al-Kahf 18:29'),
    quranMeaning: loc8(
      'تقرير قرآني صريح لحرية الإرادة الإنسانية بعد بيان الحق وإقامة الحجة، مع تحمّل كل نفسٍ نتيجة اختيارها.',
      'An explicit Quranic affirmation of human free will after truth is made clear, grounding moral accountability in genuine choice.',
      'Affirmation explicite de la liberté de choix humain après la manifestation de la vérité.',
      'Duidelijke Koranische bevestiging van menselijke keuzevrijheid en eigen verantwoordelijkheid.',
      'Klare Bestätigung der menschlichen Entscheidungsfreiheit nach Darlegung der Wahrheit.',
      'Hak ortaya konduktan sonra insanın özgür iradesinin ve sorumluluğunun açık beyanı.',
      'Penegasan Al-Qur’an atas kebebasan memilih setelah kebenaran dijelaskan.',
      'Chiara affermazione coranica della libertà di scelta e responsabilità.'
    ),
    scholarlyInsight: loc8(
      'قرّر الإمام الشعراوي والإمام أبو حامد الغزالي أن الإيمان بالقدر يمنح المؤمن طمأنينةً في المصائب وشجاعةً في السعي؛ فلا يتواكل على القدر قبل الفعل، بل يأخذ بالأسباب ثم يرضى بقضاء الله بعد بذل وسعه.',
      'Imam Al-Shaarawi and Imam Al-Ghazali explain that belief in Qadar empowers action rather than fatalism: a believer strives diligently with every lawful means, then rests peacefully in God’s decree after doing their best.',
      'La foi au destin nourrit le courage d’agir par les causes, puis la sérénité face au résultat.',
      'Geloof in Qadar moedigt daadkracht aan en schenkt innerlijke rust bij beproevingen.',
      'Der Glaube an Qadar fördert tatkräftiges Handeln und innere Gelassenheit.',
      'Kader inancı tembellik değil, sebeplere sarıldıktan sonra tevekkül ve huzur kaynağıdır.',
      'Iman pada takdir mendorong ikhtiar maksimal lalu ketenangan hati dalam tawakal.',
      'La fede nel Qadar spinge all’impegno responsabile e dona pace interiore.'
    ),
    takeaway: loc8(
      'علم الله كاشفٌ لا مُجبر؛ أنت مسؤول في دائرة اختيارك، ومأجور على صبرك في دائرة ما قُدّر عليك.',
      'God’s foreknowledge illuminates without coercing: you are accountable where you choose, and rewarded for patience where you cannot.',
      'La science de Dieu éclaire sans forcer : liberté dans le choix, patience dans l’épreuve.',
      'Gods voorkennis dwingt niet: verantwoordelijkheid bij keuze, geduld bij het lot.',
      'Gottes Wissen zwingt nicht: Verantwortung im Wählen, Geduld im Schicksal.',
      'Allah’ın ilmi zorlamaz: seçimde sorumluluk, takdirde sabır ve rıza vardır.',
      'Ilmu Allah tidak memaksa: manusia bertanggung jawab atas pilihannya dan berpahala atas kesabarannya.',
      'La scienza di Dio non costringe: responsabilità nella scelta, pazienza nella prova.'
    ),
    sourceAttribution: loc8(
      'الإمام محمد متولي الشعراوي (القضاء والقدر) · الإمام الأكبر أحمد الطيب · الأزهر الشريف',
      'Imam Al-Shaarawi (Qada & Qadar) · Grand Imam Ahmed Al-Tayeb · Al-Azhar Al-Sharif',
      'Imam Al-Shaarawi · Grand Imam Ahmed Al-Tayeb · Al-Azhar',
      'Imam Al-Shaarawi · Grootimam Ahmed Al-Tayeb · Al-Azhar',
      'Imam Al-Shaarawi · Großimam Ahmed Al-Tayeb · Al-Azhar',
      'İmam Şa‘râvî · Büyük İmam Ahmed et-Tayyib · El-Ezher',
      'Imam Asy-Sya’rawi · Imam Besar Ahmad Ath-Thayyib · Al-Azhar',
      'Imam Al-Shaarawi · Grande Imam Ahmed Al-Tayeb · Al-Azhar'
    ),
    keywordsAr: ['القضاء والقدر', 'مسير ام مخير', 'حرية الارادة', 'الجبر والاختيار', 'علم الله', 'اللوح المحفوظ', 'التكليف'],
    keywordsEn: ['free will', 'qadar', 'predestination', 'destiny', 'foreknowledge', 'choice', 'accountability'],
  },
  {
    id: 'prophethood-muhammad-proofs',
    chapterId: 'isa-maryam',
    order: 2,
    title: loc8(
      'براهين نبوة سيدنا محمد ﷺ العقلية والتاريخية والأخلاقية',
      'Rational, Historical & Moral Proofs of the Prophethood of Muhammad ﷺ',
      'Preuves rationnelles, historiques et morales de la prophétie de Mohammed ﷺ',
      'Rationele, historische en morele bewijzen voor het profeetschap van Mohammed ﷺ',
      'Rationale, historische und moralische Beweise für das Prophetentum Muhammads ﷺ',
      'Hz. Muhammed’in ﷺ Nübüvvetinin Aklî, Tarihî ve Ahlakî Delilleri',
      'Bukti Rasional, Historis, dan Akhlak Kenabian Nabi Muhammad ﷺ',
      'Prove razionali, storiche e morali della profezia di Muhammad ﷺ'
    ),
    question: loc8(
      'ما الأدلة العقلية والتاريخية الموضوعية التي تُثبت صدق نبوة سيدنا محمد ﷺ لمن يبحث عن الحق بإنصاف؟',
      'What objective rational, historical, and moral proofs establish the truthfulness of Prophet Muhammad’s ﷺ prophethood for a fair-minded seeker?',
      'Quelles preuves objectives établissent la véracité de la mission prophétique de Mohammed ﷺ ?',
      'Welke objectieve rationele en historische bewijzen bevestigen het profeetschap van Mohammed ﷺ?',
      'Welche objektiven Beweise belegen die Wahrhaftigkeit des Prophetentums Muhammads ﷺ?',
      'Hz. Muhammed’in ﷺ hak peygamber olduğunu gösteren aklî ve tarihî deliller nelerdir?',
      'Apa bukti rasional dan historis yang meneguhkan kebenaran kenabian Nabi Muhammad ﷺ?',
      'Quali prove oggettive confermano la veridicità della missione profetica di Muhammad ﷺ?'
    ),
    doubtOrigin: loc8(
      'تنشأ الشبهة حين يُختزل النظر في سيرة النبي ﷺ في روايات مجتزأة دون النظر الشامل إلى مجموع البراهين المتضافرة: أربعون عاماً من الصدق والأمانة قبل البعثة، وأمّيّته مع معجزة القرآن، ورفضه للملك والمال، وتحقق نبوءاته التاريخية.',
      'Skepticism often stems from ignoring the converging cumulative proofs: forty years of undisputed integrity before revelation, an unlettered background paired with the Quran’s linguistic and legislative mastery, rejection of worldly kingship, and fulfilled historical prophecies.',
      'Le doute naît souvent de l’oubli des preuves convergentes : 40 ans d’intégrité, le miracle du Coran et le refus du pouvoir mondain.',
      'Twijfel ontstaat wanneer de samenkomende bewijzen van karakter, openbaring en historie worden genegeerd.',
      'Zweifel entstehen oft, wenn die zusammenwirkenden moralischen, sprachlichen und historischen Belege übersehen werden.',
      'Şüphe, kırk yıllık doğruluk, Kur’an mucizesi ve dünyalık reddi gibi birleşen delillerin göz ardı edilmesinden doğar.',
      'Keraguan muncul saat mengabaikan kumpulan bukti akhlak, mukjizat Al-Qur’an, dan sejarah.',
      'Il dubbio nasce trascurando l’insieme convergente di prove morali, testuali e storiche.'
    ),
    dialogueAnswer: loc8(
      'يعتمد العلماء والمفكّرون — وفي مقدمتهم د. محمد عبد الله دراز في «النبأ العظيم» والإمام أبو حامد الغزالي — على منهج «تضافر القرائن والبراهين» الذي يُنتج يقيناً عقلياً قاطعاً:\n\n١. الصدق المطلق قبل البعثة: عاش ﷺ أربعين عاماً بين قومه يُلقّب بـ«الصادق الأمين» حتى شهد خصومه قبل محبيه — كأبي سفيان أمام هرقل — أنه ما جُرّب عليه كذبٌ قط؛ ومن استقام على الصدق مع البشر أربعين سنة يستحيل عقلاً أن يفتري على الله وهو في الأربعين.\n\n٢. انعدام المصلحة الدنيوية: عُرض عليه ﷺ الملك والمال والسيادة ليترك دعوته فأبى، وعاش ومات ودرعه مرهونة، وعرض عليه ربه أن يجعل له جبال مكة ذهباً فاختار التواضع وخدمة الناس؛ بل نزل القرآن يعاتبه بلطف في مواضع كسورة عبس، فلو كان القرآن من تأليفه لما عاتب نفسه أمام العالمين!\n\n٣. معجزة القرآن المتحدّي: رجل أميّ لم يقرأ كتاباً ولم يخطّه بيمينه يأتي بكتاب أعجز فصحاء العرب على مرّ ١٤ قرناً، واشتمل على تشريع متكامل وأنباء غيبية تحقّقت كغلبة الروم في بضع سنين ﴿غُلِبَتِ الرُّومُ ۝ فِي أَدْنَى الْأَرْضِ وَهُم مِّن بَعْدِ غَلَبِهِمْ سَيَغْلِبُونَ﴾، فكان صدق نبوته ﷺ شمساً لا تُغطى.',
      'Scholars such as Dr. Muhammad Abdullah Draz (Al-Naba’ al-Azim) and Imam Al-Ghazali demonstrate the prophethood of Muhammad ﷺ through converging, mutually reinforcing proofs:\n\n1. Forty Years of Undisputed Integrity: Before receiving revelation at age 40, he was universally known in Makkah as Al-Sadiq Al-Amin (the Truthful and Trustworthy). Even his staunchest opponent Abu Sufyan testified before Emperor Heraclius that he had never been known to lie. Someone who never lied about humans for forty years would never fabricate lies about God.\n\n2. Total Absence of Worldly Gain: When Quraysh offered him kingship and wealth to abandon his message, he refused, endured years of boycott and hardship, and passed away in complete humility with his armor pledged. Moreover, the Quran itself gently reproaches him in passages like Surah Abasa (80:1–10)—something no self-promoting author would ever write.\n\n3. The Miracle of the Quran & Fulfilled Prophecies: Unlettered and unversed in prior scriptures, he brought a Book that challenged the masters of Arabic eloquence for over 1,400 years and made verifiable historical predictions—such as the Byzantine victory over Persia within "a few years" (Surah Al-Rum 30:2–4) at a moment when the empire appeared defeated.',
      'Trois preuves majeures convergent : 40 ans d’honnêteté reconnue même par ses adversaires, le refus total du pouvoir et de la richesse, et le miracle inégalé du Coran accompagné de prédictions historiques réalisées.',
      'Drie sterke bewijzen komen samen: veertig jaar onbetwiste eerlijkheid, afwijzing van macht en rijkdom, en het taalkundige en historische wonder van de Koran.',
      'Drei starke Beweise greifen ineinander: vierzig Jahre unbestrittene Wahrhaftigkeit, Ablehnung weltlicher Macht und das sprachliche wie historische Wunder des Korans.',
      'Üç büyük delil birleşir: kırk yıllık sarsılmaz doğruluk, makam ve serveti reddetmesi, ve Kur’an’ın eşsiz belagati ile gerçekleşen gaybî haberleri.',
      'Tiga bukti utama berpadu: 40 tahun kejujuran Al-Amin, penolakan takhta dan harta, serta mukjizat Al-Qur’an dan nubuat sejarah yang terbukti.',
      'Convergono tre grandi prove: 40 anni di integrità riconosciuta, rifiuto di potere e ricchezza, e il miracolo del Corano con profezie storiche compiute.'
    ),
    quranVerseAr: '﴿وَمَا كُنتَ تَتْلُو مِن قَبْلِهِ مِن كِتَابٍ وَلَا تَخُطُّهُ بِيَمِينِكَ ۖ إِذًا لَّارْتَابَ الْمُبْطِلُونَ﴾',
    quranRef: loc8('سورة العنكبوت: ٤٨', 'Surah Al-Ankabut 29:48', 'Sourate Al-Ankabut 29:48', 'Soera Al-Ankaboet 29:48', 'Sure Al-Ankabut 29:48', 'Ankebût Suresi 29:48', 'QS. Al-Ankabut 29:48', 'Sura Al-Ankabut 29:48'),
    quranMeaning: loc8(
      'إشارة قرآنية بالغة إلى أمّيّته ﷺ قبل الوحي لتكون برهاناً قاطعاً على أن القرآن وحيٌ من الله لا اقتباساً من كتب السابقين.',
      'Highlighting the Prophet’s unlettered state before revelation as clear proof that the Quran is divine revelation rather than borrowed from prior writings.',
      'Preuve que le Coran est révélation divine et non emprunt littéraire.',
      'Bewijs dat de Koran goddelijke openbaring is en geen overgeschreven tekst.',
      'Beweis dafür, dass der Koran göttliche Offenbarung und kein abgeschriebenes Werk ist.',
      'Kur’an’ın önceki kitaplardan derleme değil, doğrudan ilahi vahiy olduğunun açık delili.',
      'Bukti tegas bahwa Al-Qur’an adalah wahyu Allah, bukan salinan kitab terdahulu.',
      'Prova che il Corano è rivelazione divina e non prestito letterario.'
    ),
    scholarlyInsight: loc8(
      'أبدع د. محمد عبد الله دراز في «النبأ العظيم» حين فصّل الدليل النفسي واللغوي والتشريعي والتاريخي في القرآن الكريم، مثبِتاً استحالة صدور هذا الإحكام والنسق المعجز عن بشرٍ قط.',
      'Dr. Muhammad Abdullah Draz’s classic “Al-Naba’ al-Azim” analyzes the psychological, linguistic, legislative, and structural coherence of the Quran, proving its divine source beyond rational doubt.',
      'Le Dr Draz démontre dans Al-Naba’ al-Azim l’origine divine du Coran par sa cohérence structurelle et morale.',
      'Dr. Draz toont in Al-Naba’ al-Azim de goddelijke oorsprong van de Koran overtuigend aan.',
      'Dr. Draz weist in Al-Naba’ al-Azim den göttlichen Ursprung des Korans systematisch nach.',
      'Dr. Draz, En-Nebeü’l-Azîm eserinde Kur’an’ın ilahi kaynağını aklî ve edebî delillerle ispat eder.',
      'Dr. Draz dalam An-Naba’ al-Azhim membuktikan sumber ilahi Al-Qur’an secara rasional dan mendalam.',
      'Il Dr. Draz dimostra in Al-Naba’ al-Azim l’origine divina del Corano.'
    ),
    takeaway: loc8(
      'من صدق أربعين عاماً ورفض الملك وجاء بالقرآن المعجز وأخرج أمةً إلى النور، فقد قامت بنبوته ﷺ أوضح البراهين.',
      'Forty years of unblemished honesty, rejection of worldly thrones, and the unmatched Quran stand as luminous proof of the Prophethood of Muhammad ﷺ.',
      'Quarante ans de droiture, le rejet du pouvoir et le Coran attestent la vérité de sa mission prophétique.',
      'Veertig jaar eerlijkheid, afwijzing van macht en de Koran vormen een helder bewijs.',
      'Vierzig Jahre Wahrhaftigkeit, Machtverzicht und der Koran sind klare Beweise seiner Sendung.',
      'Kırk yıllık doğruluk, dünyalık reddi ve Kur’an mucizesi nübüvvetin en parlak delilleridir.',
      'Kejujuran 40 tahun, kezuhudan, dan mukjizat Al-Qur’an adalah bukti terang kenabian Muhammad ﷺ.',
      'Quarant’anni di onestà, rinuncia al potere e il Corano attestano la sua profezia.'
    ),
    sourceAttribution: loc8(
      'د. محمد عبد الله دراز (النبأ العظيم) · صحيح البخاري (حديث هرقل) · الأزهر الشريف',
      'Dr. M. A. Draz (Al-Naba’ al-Azim) · Sahih al-Bukhari (Heraclius Dialogue) · Al-Azhar',
      'Dr M. A. Draz · Sahih al-Bukhari · Al-Azhar',
      'Dr. M. A. Draz · Sahih al-Boechari · Al-Azhar',
      'Dr. M. A. Draz · Sahih al-Buchari · Al-Azhar',
      'Dr. M. A. Draz · Sahih-i Buhârî · El-Ezher',
      'Dr. M. A. Draz · Shahih Bukhari · Al-Azhar',
      'Dr. M. A. Draz · Sahih al-Bukhari · Al-Azhar'
    ),
    keywordsAr: ['براهين النبوة', 'نبوة محمد', 'دلائل النبوة', 'الصادق الامين', 'حديث هرقل', 'النبأ العظيم', 'غلبة الروم'],
    keywordsEn: ['prophethood', 'proofs of muhammad', 'heraclius', 'unlettered prophet', 'quran miracle', 'draz'],
  },
  {
    id: 'science-faith-harmony',
    chapterId: 'cosmic-verses',
    order: 3,
    title: loc8(
      'توافق العلم التجريبي القطعي مع الإيمان: لماذا لا يتعارض العقل العلمي مع الوحي؟',
      'Harmony of Empirical Science & Faith: Why Sound Science Never Contradicts Revelation',
      'Harmonie entre science empirique et foi : pourquoi elles ne s’opposent pas',
      'Harmonie tussen wetenschap en geloof: waarom ze elkaar niet tegenspreken',
      'Harmonie von Naturwissenschaft und Glaube: Warum kein Widerspruch besteht',
      'Bilim ve İman Uyumu: Kesin Bilimsel Gerçekler Vahiyle Çelişmez',
      'Harmoni Sains Empiris dan Iman: Mengapa Keduanya Selaras',
      'Armonia tra scienza empirica e fede: perché non si contraddicono'
    ),
    question: loc8(
      'يُروّج البعض لفكرة صراع حتمي بين الدين والعلم التجريبي؛ فما موقف الإسلام المنهجي من العلم الحديث والنظريات العلمية؟',
      'Some claim an inevitable war between religion and modern science. What is Islam’s principled position on empirical science and scientific theories?',
      'Certains parlent d’un conflit inévitable entre science et religion. Quelle est la position de l’Islam ?',
      'Sommigen beweren dat geloof en wetenschap botsen. Wat is het islamitische standpunt?',
      'Manche behaupten einen unvermeidbaren Konflikt zwischen Wissenschaft und Religion. Wie steht der Islam dazu?',
      'Bazıları din ile bilimin çatıştığını iddia ediyor. İslam’ın modern bilime bakışı nedir?',
      'Sebagian orang mengklaim agama dan sains bertentangan. Bagaimana sikap Islam terhadap ilmu pengetahuan?',
      'Alcuni sostengono un conflitto tra scienza e fede. Qual è la posizione dell’Islam?'
    ),
    doubtOrigin: loc8(
      'استعيرت مقولة «الصراع بين الدين والعلم» من تجربة تاريخية أوروبية خاصة في العصور الوسطى، ثم أُسقطت خطأً على الحضارة الإسلامية التي جعلت طلب العلم فريضةً وأسست المنهج التجريبي على يد ابن الهيثم والبيروني.',
      'The “conflict thesis” was imported from specific medieval European church disputes and wrongly projected onto Islamic civilization, which made seeking knowledge a duty and pioneered the experimental method through Ibn al-Haytham and Al-Biruni.',
      'La thèse du conflit vient d’une histoire européenne particulière, étrangère à la civilisation islamique savante.',
      'De conflictthese komt uit de Europese geschiedenis en past niet bij de wetenschappelijke islamitische traditie.',
      'Die Konfliktthese stammt aus der europäischen Geschichte und widerspricht der islamischen Wissenschaftstradition.',
      'Din-bilim çatışması tezi Avrupa tarihine aittir; İslam medeniyeti ise deneysel bilimin öncüsüdür.',
      'Narasi konflik agama-sains berasal dari sejarah Eropa, bukan dari peradaban Islam yang memuliakan ilmu.',
      'La tesi del conflitto deriva dalla storia europea medievale, non dalla tradizione scientifica islamica.'
    ),
    dialogueAnswer: loc8(
      'يضع علماء الأزهر والمفكّرون المسلمون — مثل د. زغلول النجار ود. مصطفى محمود والإمام أبو حامد الغزالي — قاعدةً ذهبيةً حاسمة: «الحقيقة العلمية التجريبية القطعية لا يمكن أن تتعارض أبداً مع النص القرآني قطعي الدلالة»؛ لأن الذي أنزل القرآن هو نفسه سبحانه الذي خلق الكون، وكتاب الله المسطور يوافق كتاب الله المنظور.\n\nإنما يقع التوهم في حالتين: إما أن يُظن «فرضٌ علميٌّ نظريّ متغيّر» حقيقةً مطلقة فيُستعجل به، أو يُفهم النص الشرعي فهماً حرفياً سطحياً بعيداً عن قواعد اللغة العربية. ولذلك يميز المنهج العلمي المنضبط بين «الحقائق الكونية الثابتة» (كتمدّد الكون، ودورة المياه، والحواجز بين البحار، ومراحل الجنين) وبين «النظريات القابلة للتعديل».\n\nكما أن القرآن الكريم كتابُ هدايةٍ وأخلاقٍ وبراهين، يأمر بالسير في الأرض والنظر في السماوات ﴿قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ﴾، فلا يُقيّد البحث العلمي بل يفتح له أوسع الآفاق بضميرٍ أخلاقي مسؤول.',
      'Al-Azhar scholars and thinkers like Prof. Dr. Zaghloul El-Naggar, Dr. Mustafa Mahmoud, and Imam Al-Ghazali articulate a golden principle: established empirical fact can never contradict an unequivocal Quranic text, because the Author of the Revealed Book (the Quran) is the Creator of the Open Book (the Universe).\n\nApparent tension only arises from one of two errors: mistaking a tentative, evolving scientific hypothesis for absolute dogma, or misreading a scriptural verse outside Arabic linguistic rules. Disciplined Islamic scholarship therefore welcomes verifiable cosmic facts while keeping scientific interpretation humble and proportional.\n\nFar from fearing inquiry, the Quran explicitly commands observation and investigation (29:20)—inspiring centuries of optics, astronomy, medicine, and mathematics guided by moral responsibility.',
      'La vérité scientifique établie ne contredit jamais la révélation authentique : le Créateur de l’univers est l’Auteur du Coran. Le Coran encourage l’observation et la recherche responsable.',
      'Vaststaande wetenschappelijke feiten spreken de openbaring nooit tegen, omdat de Schepper van het heelal dezelfde is als de Auteur van de Koran.',
      'Gesicherte wissenschaftliche Tatsachen widersprechen der Offenbarung niemals; der Schöpfer des Kosmos ist der Urheber des Korans.',
      'Kesin bilimsel gerçekler ile sahih vahiy asla çelişmez; çünkü kâinatı yaratan da Kur’an’ı indiren de aynı Allah’tır.',
      'Fakta ilmiah yang pasti tidak pernah bertentangan dengan wahyu yang qath’i, karena Pencipta semesta adalah Penurun Al-Qur’an.',
      'Le verità scientifiche accertate non contraddicono mai la rivelazione: il Creatore dell’universo è l’Autore del Corano.'
    ),
    quranVerseAr: '﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾',
    quranRef: loc8('سورة فصلت: ٥٣', 'Surah Fussilat 41:53', 'Sourate Fussilat 41:53', 'Soera Foessilat 41:53', 'Sure Fussilat 41:53', 'Fussilet Suresi 41:53', 'QS. Fushshilat 41:53', 'Sura Fussilat 41:53'),
    quranMeaning: loc8(
      'وعدٌ إلهيٌّ بأن الاكتشافات في آفاق الكون وفي أنفس البشر تزيد العقل المنصف يقيناً بصدق الوحي وعظمة الخالق.',
      'A divine promise that discoveries across cosmic horizons and human biology continually affirm the truth of revelation to fair minds.',
      'Promesse divine que l’exploration de l’univers et de l’humain éclaire la vérité de la révélation.',
      'Een goddelijke belofte dat ontdekkingen in kosmos en mens de waarheid bevestigen.',
      'Das Versprechen, dass Erkenntnisse im Kosmos und im Menschen die Wahrheit bezeugen.',
      'Kâinattaki ve insandaki keşiflerin vahyin hakikatini daima pekiştireceğinin ilahi müjdesi.',
      'Janji Allah bahwa penemuan di alam semesta dan diri manusia kian mengokohkan keyakinan.',
      'La promessa che le scoperte nel cosmo e nell’uomo confermano la verità.'
    ),
    scholarlyInsight: loc8(
      'أكّد أ.د. زغلول النجار ود. مصطفى محمود أن المنهج السليم في الإشارات العلمية للقرآن هو ربطها بالحقائق العلمية القطعية الثابتة فقط، والابتعاد عن التكلف أو ليّ أعناق النصوص.',
      'Prof. Dr. Zaghloul El-Naggar and Dr. Mustafa Mahmoud emphasize linking Quranic cosmic signs strictly to established scientific facts—avoiding forced interpretations or premature claims.',
      'La méthode rigoureuse relie les signes coraniques aux seuls faits scientifiques établis, sans forçage.',
      'De juiste methode koppelt Koranische tekenen alleen aan bewezen feiten, zonder geforceerde uitleg.',
      'Eine seriöse Methode verknüpft koranische Zeichen nur mit gesicherten Fakten ohne Überdehnung.',
      'Sağlıklı metot, Kur’an işaretlerini yalnızca kesinleşmiş bilimsel gerçeklerle ilişkilendirir.',
      'Metode yang lurus mengaitkan ayat kauniyah hanya dengan fakta ilmiah yang pasti tanpa pemaksaan.',
      'Il metodo rigoroso collega i segni coranici solo ai fatti accertati, senza forzature.'
    ),
    takeaway: loc8(
      'العلم يصف «كيف» يعمل الكون بدقة، والإيمان يجيب «من» خلقه و«لماذا» وُجدنا؛ فهما جناحان متكاملان لا خصمان.',
      'Science describes “how” the cosmos operates; faith answers “Who” created it and “why” we exist—two complementary wings, never rivals.',
      'La science explique le « comment », la foi éclaire le « pourquoi » : deux ailes complémentaires.',
      'Wetenschap verklaart het “hoe”, geloof het “waarom” — twee elkaar aanvullende vleugels.',
      'Wissenschaft erklärt das „Wie“, Glaube das „Warum“ – zwei sich ergänzende Flügel.',
      'Bilim “nasıl” sorusunu, iman ise “kim ve niçin” sorularını cevaplar; ikisi birbirini tamamlar.',
      'Sains menjelaskan “bagaimana”, iman menjawab “siapa dan mengapa” — keduanya saling melengkapi.',
      'La scienza spiega il “come”, la fede il “perché”: due ali complementari.'
    ),
    sourceAttribution: loc8(
      'أ.د. زغلول النجار · د. مصطفى محمود · الإمام أبو حامد الغزالي · الأزهر الشريف',
      'Prof. Dr. Zaghloul El-Naggar · Dr. Mustafa Mahmoud · Imam Al-Ghazali · Al-Azhar',
      'Prof. Dr Zaghloul El-Naggar · Dr Mustafa Mahmoud · Al-Azhar',
      'Prof. dr. Zaghloul El-Naggar · Dr. Mustafa Mahmoud · Al-Azhar',
      'Prof. Dr. Zaghloul El-Naggar · Dr. Mustafa Mahmoud · Al-Azhar',
      'Prof. Dr. Zağlul en-Neccar · Dr. Mustafa Mahmud · El-Ezher',
      'Prof. Dr. Zaghlul An-Najjar · Dr. Musthafa Mahmud · Al-Azhar',
      'Prof. Dr. Zaghloul El-Naggar · Dr. Mustafa Mahmoud · Al-Azhar'
    ),
    keywordsAr: ['العلم والايمان', 'تعارض الدين والعلم', 'الاعجاز العلمي', 'زغلول النجار', 'مصطفى محمود', 'ابن الهيثم', 'النظرية والحقيقة'],
    keywordsEn: ['science and faith', 'religion vs science', 'scientific miracles', 'zaghloul naggar', 'ibn al-haytham'],
  },
  {
    id: 'religious-freedom-no-compulsion',
    chapterId: 'ethics-society',
    order: 3,
    title: loc8(
      'حرية الاعتقاد والتعايش السلمي والرد العلمي على شبهة «انتشار الإسلام بالسيف»',
      'Religious Freedom, Peaceful Coexistence & Refuting the “Spread by the Sword” Myth',
      'Liberté de conscience, coexistence pacifique et réponse au mythe de l’épée',
      'Godsdienstvrijheid, vreedzaam samenleven en weerlegging van de zwaardmythe',
      'Religionsfreiheit, friedliches Zusammenleben und Widerlegung des Schwert-Mythos',
      'İnanç Özgürlüğü, Barış İçinde Yaşama ve “Kılıçla Yayıldı” İddiasına Cevap',
      'Kebebasan Beragama, Toleransi, dan Bantahan Mitos “Disebarkan dengan Pedang”',
      'Libertà religiosa, convivenza pacifica e confutazione del mito della spada'
    ),
    question: loc8(
      'كيف يردّ القرآن والتاريخ الموثّق على شبهة أن الإسلام انتشر بالسيف أو أكره الناس على ترك أديانهم؟',
      'How do the Quran and documented history refute the claim that Islam spread by the sword or forced people to abandon their faiths?',
      'Comment le Coran et l’histoire réfutent-ils l’idée que l’Islam se serait imposé par la force ?',
      'Hoe weerleggen de Koran en de geschiedenis de bewering dat de islam met dwang werd verspreid?',
      'Wie widerlegen Koran und Geschichte die Behauptung, der Islam sei mit dem Schwert verbreitet worden?',
      'Kur’an ve tarih, İslam’ın kılıç zoruyla yayıldığı iddiasını nasıl çürütür?',
      'Bagaimana Al-Qur’an dan sejarah membantah tuduhan bahwa Islam tersebar dengan paksaan?',
      'Come confutano il Corano e la storia la tesi della diffusione con la forza?'
    ),
    doubtOrigin: loc8(
      'تخلط هذه الشبهة بين القتال الدفاعي المشروع ضد إمبراطورياتٍ معتدية في سياق سياسي قديم وبين الإكراه في العقيدة، وتتجاهل الحقائق الجغرافية والتاريخية التي تشهد بدخول أكبر الدول الإسلامية في الدين سِلماً بالتجارة والخلق.',
      'This misconception conflates defensive military conflicts against hostile empires with forced conversion—ignoring both explicit Quranic prohibitions against compulsion and the historical fact that the largest Muslim populations embraced Islam peacefully through trade and character.',
      'Ce mythe confond conflits politiques historiques et conversion forcée, en oubliant que les plus grands pays musulmans ont connu l’Islam par le commerce et l’éthique.',
      'Deze mythe verwart historische verdedigingsoorlogen met gedwongen bekering en negeert de vreedzame verspreiding in Azië en Afrika.',
      'Dieser Mythos verwechselt historische politische Konflikte mit Zwangsbekehrung und ignoriert die friedliche Ausbreitung durch Handel und Vorbild.',
      'Bu iddia siyasi savunma savaşlarını inanç zorlamasıyla karıştırır ve İslam’ın Asya ile Afrika’da ticaret ve ahlakla yayılışını görmezden gelir.',
      'Tuduhan ini mencampuradukkan konflik politik defensif dengan pemaksaan iman, mengabaikan penyebaran damai di Nusantara dan Afrika.',
      'Questo mito confonde conflitti politici storici con conversioni forzate, ignorando la diffusione pacifica tramite commercio ed etica.'
    ),
    dialogueAnswer: loc8(
      'يُفند القرآن الكريم والتاريخ الموضوعي هذه الشبهة من ثلاثة وجوهٍ قاطعة:\n\n١. النص القرآني المحكم: أعلن القرآن مبدأً عالمياً خالداً في المدينة المنورة وقت قوة المسلمين: ﴿لَا إِكْرَاهَ فِي الدِّينِ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ﴾؛ لأن الإيمان محلّه القلب، والقلب لا يُفتح بالإكراه بل بالبرهان والرحمة.\n\n٢. الدليل التاريخي والجغرافي الدامغ: أكبر دولة إسلامية في العالم اليوم (إندونيسيا)، وماليزيا، وشرق وغرب أفريقيا لم يدخلها جيشٌ إسلاميٌّ قط، بل دخلها الإسلام بصدق التجار وحسن أخلاق الدعاة! كما بقيت الكنائس والأديرة والمعابد عامرةً في قلب مصر والشام والعراق والأندلس قروناً طويلةً في ظل الحكم الإسلامي، بشهادة مؤرخين غربيين منصفين مثل توماس أرنولد في كتابه «الدعوة إلى الإسلام».\n\n٣. ضوابط القتال في الإسلام: القتال في الإسلام لم يُشرع إلا دفاعاً عن النفس وردّاً للعدوان وحمايةً لحرية العبادة لكل المؤمنين ﴿وَقَاتِلُوا فِي سَبِيلِ اللَّهِ الَّذِينَ يُقَاتِلُونَكُمْ وَلَا تَعْتَدُوا﴾، ومع حرمة قتل غير المقاتلين والنساء والأطفال والرهبان وهدم دور العبادة.',
      'Both the Quran and mainstream historiography decisively refute this myth on three grounds:\n\n1. Explicit Quranic Law: Revealed in Madinah at the height of Muslim civic authority, the Quran decrees: “There shall be no compulsion in religion; the right course has become clear from the wrong” (2:256). True faith lives in the heart and cannot be coerced.\n\n2. Undeniable Geographic & Historical Evidence: The world’s largest Muslim-majority nations—Indonesia, Malaysia, and vast regions of East and West Africa—never saw a single Muslim army; Islam reached them purely through honest merchants and compassionate scholars. Likewise, historic Christian and Jewish communities flourished for over 1,400 years in Egypt, the Levant, and Iraq—as documented by historian Sir Thomas Arnold in “The Preaching of Islam”.\n\n3. Strict Defensive Ethics: Armed defense in Islam was permitted solely against active aggression while strictly forbidding harm to civilians, women, children, elders, monks, or houses of worship (2:190).',
      'Trois preuves irréfutables : l’interdiction coranique absolue de toute contrainte (2:256), la conversion pacifique de l’Indonésie et de l’Afrique par le commerce et l’éthique, et la survie millénaire des communautés chrétiennes et juives en Orient.',
      'Drie overtuigende bewijzen: het Koranische verbod op dwang (2:256), de vreedzame verspreiding in Indonesië en Afrika via handel, en de eeuwenlange bescherming van minderheden.',
      'Drei klare Belege: das koranische Zwangsverbot (2:256), die friedliche Verbreitung in Indonesien und Afrika durch Handel sowie der jahrhundertelange Schutz religiöser Minderheiten.',
      'Üç kesin delil: Kur’an’ın dinde zorlamayı yasaklaması (2:256), Endonezya ve Afrika’da ticaret ve ahlakla barışçıl yayılış ve gayrimüslim mabedlerin asırlarca korunması.',
      'Tiga bukti kokoh: larangan tegas pemaksaan agama (QS 2:256), penyebaran damai di Indonesia dan Afrika lewat dagang dan akhlak, serta perlindungan rumah ibadah.',
      'Tre prove decisive: il divieto coranico di costrizione (2:256), la diffusione pacifica in Indonesia e Africa, e la tutela secolare delle comunità non musulmane.'
    ),
    quranVerseAr: '﴿لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ﴾',
    quranRef: loc8('سورة البقرة: ٢٥٦', 'Surah Al-Baqarah 2:256', 'Sourate Al-Baqara 2:256', 'Soera Al-Baqarah 2:256', 'Sure Al-Baqara 2:256', 'Bakara Suresi 2:256', 'QS. Al-Baqarah 2:256', 'Sura Al-Baqara 2:256'),
    quranMeaning: loc8(
      'دستور قرآني محكم يكفل حرية الضمير والاعتقاد ويردّ كل دعوى تزعم فرض الإسلام بالقوة.',
      'A binding Quranic charter guaranteeing freedom of conscience and refuting any claim of forced conversion.',
      'Charte coranique garantissant la liberté de conscience contre toute contrainte.',
      'Een bindend Koranisch beginsel dat gewetensvrijheid garandeert.',
      'Ein verbindlicher koranischer Grundsatz der Gewissensfreiheit.',
      'Vicdan ve inanç özgürlüğünü güvence altına alan kesin Kur’an ilkesi.',
      'Piagam Al-Qur’an yang menjamin kebebasan keyakinan tanpa paksaan.',
      'Principio coranico vincolante che tutela la libertà di coscienza.'
    ),
    scholarlyInsight: loc8(
      'أكّد فضيلة الإمام الأكبر أ.د. أحمد الطيب والإمام محمود شلتوت أن الإسلام لم يشرع القتال لفرض العقيدة يوماً، بل شرع السلام والتعارف والبر والقسط مع جميع الناس ما لم يعتدوا.',
      'Grand Imam Prof. Dr. Ahmed Al-Tayeb and Grand Imam Mahmud Shaltout affirm that Islamic law never sanctioned war to impose belief; peace, fairness, and goodwill are the standing rule toward all peaceful people.',
      'Le Grand Imam Ahmed Al-Tayeb et l’Imam Shaltout confirment que la paix et l’équité sont la règle envers tous.',
      'Grootimam Ahmed Al-Tayeb en Imam Shaltout bevestigen dat vrede en rechtvaardigheid de blijvende norm zijn.',
      'Großimam Ahmed Al-Tayeb und Imam Schaltut betonen, dass Frieden und Gerechtigkeit die Grundregel bilden.',
      'Büyük İmam Ahmed et-Tayyib ve İmam Şeltût, barış ve adaletin temel ilke olduğunu vurgular.',
      'Imam Besar Ahmad Ath-Thayyib dan Imam Syaltut menegaskan bahwa perdamaian dan keadilan adalah hukum asal.',
      'Il Grande Imam Ahmed Al-Tayeb e l’Imam Shaltout confermano che pace e giustizia sono la regola.'
    ),
    takeaway: loc8(
      'الإيمان قناعةُ قلبٍ وبرهانُ عقلٍ لا إكراهُ سيف؛ وقد فتح الإسلام القلوب بالأمانة والعدل والرحمة.',
      'Faith is won by conviction of heart and clarity of reason, never by coercion—Islam opened hearts through integrity, justice, and mercy.',
      'La foi naît de la conviction et de la miséricorde, jamais de la contrainte.',
      'Geloof groeit door overtuiging, rechtvaardigheid en barmhartigheid, nooit door dwang.',
      'Glaube erwächst aus Überzeugung und Barmherzigkeit, niemals aus Zwang.',
      'İman zorlamayla değil; akıl, adalet ve merhametle gönülleri fetheder.',
      'Iman tumbuh dari keyakinan dan kasih sayang, bukan paksaan.',
      'La fede nasce dalla convinzione e dalla misericordia, mai dalla forza.'
    ),
    sourceAttribution: loc8(
      'فضيلة الإمام الأكبر أ.د. أحمد الطيب · الإمام محمود شلتوت · وثيقة الأزهر للعيش المشترك',
      'Grand Imam Prof. Dr. Ahmed Al-Tayeb · Imam Mahmud Shaltout · Al-Azhar Coexistence Charter',
      'Grand Imam Ahmed Al-Tayeb · Imam Shaltout · Charte d’Al-Azhar',
      'Grootimam Ahmed Al-Tayeb · Imam Shaltout · Al-Azhar Handvest',
      'Großimam Ahmed Al-Tayeb · Imam Schaltut · Al-Azhar-Charta',
      'Büyük İmam Ahmed et-Tayyib · İmam Şeltût · El-Ezher Belgesi',
      'Imam Besar Ahmad Ath-Thayyib · Imam Syaltut · Piagam Al-Azhar',
      'Grande Imam Ahmed Al-Tayeb · Imam Shaltout · Carta di Al-Azhar'
    ),
    keywordsAr: ['انتشار الاسلام بالسيف', 'حرية الاعتقاد', 'لا اكراه في الدين', 'التعايش السلمي', 'الجهاد الدفاعي', 'اندونيسيا', 'المواطنة'],
    keywordsEn: ['spread by the sword', 'no compulsion', 'religious freedom', 'peaceful coexistence', 'indonesia', 'jihad defense'],
  },
];

export const ALL_YAQEEN_ARTICLES: YaqeenArticle[] = [
  ...YAQEEN_ARTICLES,
  ...YAQEEN_EXTRA_ARTICLES,
  ...YAQEEN_CONTEMPORARY_ARTICLES,
];

/**
 * Rich deep encyclopedic expansions for every Yaqeen article:
 * structured rational/historical sections, interactive Q&A sub-objections,
 * authenticated Hadith proofs, and direct links to matching Grand Scholars.
 */
export const YAQEEN_DEEP_MODULES: Record<string, YaqeenDeepModule> = {
  'cosmos-causality': {
    deepSections: [
      {
        headingAr: '١. دليل الإحكام والتصميم الدقيق (Fine-Tuning)',
        headingEn: '1. The Fine-Tuning & Cosmic Precision Proof',
        bodyAr:
          'تثبت الفيزياء الفلكية المعاصرة أن ثوابت الكون الأساسية — مثل ثابت الجاذبية، والقوة النووية القوية، ومعدل تمدد الكون في اللحظة الأولى — مضبوطة بدقة مذهلة تصل إلى جزءٍ من تريليونات التريليونات؛ فأي تغير طفيف كان يمنع تكوّن الذرات والنجوم والحياة. والصدفة العمياء لا تنتج نظاماً رياضياً محكماً، فضلاً عن وعيٍ إنسانيٍّ يقرأ هذا النظام.',
        bodyEn:
          'Modern astrophysics confirms that fundamental constants—gravity, the strong nuclear force, and the initial expansion rate—are calibrated with extraordinary precision. Any slight shift would preclude stable atoms, stars, or life. Blind chance produces noise, never mathematical laws and conscious minds capable of comprehending them.',
      },
      {
        headingAr: '٢. بطلان التسلسل اللانهائي للعلل (دليل السببية)',
        headingEn: '2. Impossibility of an Infinite Regress of Causes',
        bodyAr:
          'كل حادثٍ في الكون مفتقرٌ إلى مُحدث، ولا يمكن عقلاً أن تتسلسل الأسباب الممكنة إلى ما لا نهاية دون واجب وجودٍ أولٍ أزليٍّ غير مخلوق؛ تماماً كما لا يمكن لجندي أن يطلق رصاصةً لو كان يحتاج لإذنٍ من سلسلة لا نهائية من الضباط قبله. لذا يقتضي العقل الضروري وجود الخالق الواجب الوجود سبحانه ﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ﴾.',
        bodyEn:
          'Every contingent event depends on a prior cause, and an infinite chain of dependent causes without a self-existent First Cause is logically impossible—just as an endless line of dominoes never begins falling without an initial push. Reason necessarily leads to an Eternal, Self-Subsistent Creator (Quran 52:35).',
      },
    ],
    subObjections: [
      {
        qAr: 'ولكن من خلق الله؟',
        aAr: 'هذا السؤال ينطوي على مغالطة منطقية تُسمى «مغالطة التصنيف»؛ لأن السؤال «من خلقه؟» لا يصح إلا في حق «المخلوق الحادث» الذي له بداية. أما الخالق سبحانه فصفته الجوهرية أنه «الأول الذي ليس قبله شيء» غير مخلوق ولا خاضع للزمن؛ فلو كان مخلوقاً لما كان إلهاً خالقاً للزمن والمادة أصلاً.',
        qEn: 'Who created God?',
        aEn: 'That question commits a category error: asking “who created X?” applies only to created, finite things with a beginning. By definition, God is the Eternal, Uncreated First Cause outside time and matter; if He were created, He would not be the Ultimate Creator.',
      },
      {
        qAr: 'ألا تكفي قوانين الفيزياء لتفسير نشأة الكون دون خالق؟',
        aAr: 'قوانين الفيزياء «تصف» سلوك المادة الموجودة فعلاً، لكنها لا «تخلق» مادةً من العدم! فقانون الحساب يصف أن ١+١=٢ لكنه لا يضع جنيهين في جيبك من تلقاء نفسه. القوانين نفسها تحتاج إلى مُشرِّعٍ وضعها وأوجد الكون الذي تسري فيه.',
        qEn: 'Aren’t the laws of physics enough without a Creator?',
        aEn: 'Physical laws describe how existing matter behaves—they cannot create matter or energy out of nothing. Just as arithmetic describes addition without placing coins in your pocket, laws of nature require a Lawgiver who brought the universe and its order into being.',
      },
    ],
    hadithProof: {
      textAr: 'قال ﷺ: «اللَّهُمَّ أَنْتَ الأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ»',
      refAr: 'صحيح مسلم: ٢٧١٣',
      textEn: 'The Prophet ﷺ prayed: “O Allah, You are the First so there is nothing before You, and You are the Last so there is nothing after You.”',
      refEn: 'Sahih Muslim 2713',
    },
    recommendedScholarId: 'mustafa-mahmoud',
    recommendedScholarLabelAr: 'تعمّق أكثر في موسوعة فضيلة الدكتور مصطفى محمود (رحلتي من الشك إلى الإيمان)',
    recommendedScholarLabelEn: 'Explore deeper in Dr. Mustafa Mahmoud’s Encyclopedia',
  },
  'wisdom-of-trials': {
    deepSections: [
      {
        headingAr: '١. طبيعة الدنيا بوصفها دار اختبار لا دار جزاء نهائي',
        headingEn: '1. Worldly Life as a Testing Ground, Not Final Recompense',
        bodyAr:
          'يُدرك المؤمن أن الدنيا قنطرةٌ قصيرةٌ للاختبار وتزكية النفوس وبروز معاني الشجاعة والصبر والرحمة والتكافل؛ فلو لم يوجد ألمٌ ولا احتياج، كيف كانت لتظهر معاني العطف والصدقة والشهامة والبطولة؟ أما العدل الكامل والنعيم الدائم ففي الآخرة حيث تُوفّى كل نفسٍ ما كسبت ويُعوّض الصابرون بغير حساب.',
        bodyEn:
          'Islamic worldview clarifies that earthly life is a brief arena for moral growth, compassion, courage, and perseverance—not the final abode of reward. Without hardship, virtues like empathy, generosity, and fortitude could never be exercised; ultimate justice and boundless healing belong to the Hereafter.',
      },
      {
        headingAr: '٢. الفرق بين الشرّ الأخلاقي والابتلاء الكوني',
        headingEn: '2. Moral Evil vs. Natural Trials',
        bodyAr:
          'معظم المعاناة البشرية ناتجة عن سوء استخدام الإنسان لحرية إرادته (كالظلم والحروب والجشع)، والله لا يرضى بالظلم وحرّمه على نفسه وجعله بين عباده محرّماً، وسيُحاسب الظالمين بعدله. وأما الابتلاءات الكونية ففيها حكمٌ بالغةٌ وتكفيرٌ للخطايا ورفعٌ للدرجات واستيقاظٌ للقلوب.',
        bodyEn:
          'The majority of human suffering stems from human misuse of free will (injustice, greed, cruelty), which God strictly condemns and will hold fully accountable. Natural trials, meanwhile, carry deep wisdom, spiritual elevation, and immense reward for endurance.',
      },
    ],
    subObjections: [
      {
        qAr: 'لماذا لا يمنع الله الظالم فوراً قبل أن يظلم؟',
        aAr: 'لو تدخل الله قهراً لمنع كل إنسان من أي قرار خاطئ لحظياً، لبطلت حرية الإرادة الإنسانية ولصار البشر كالآلات المبرمجة، ولما استحق المحسن ثواباً ولا المسيء عقاباً! ومع ذلك يأمرنا الله بنصرة المظلوم والأخذ على يد الظالم، ويمهل الظالم ولا يهمله.',
        qEn: 'Why doesn’t God immediately stop every wrongdoer before they act?',
        aEn: 'Instant coercive intervention against every wrong choice would erase human free will and turn people into programmed machines without moral virtue. Instead, God commands humanity to uphold justice and promises complete accountability in the Hereafter.',
      },
    ],
    hadithProof: {
      textAr: 'قال ﷺ: «عَجَباً لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ... إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْراً لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْراً لَهُ»',
      refAr: 'صحيح مسلم: ٢٩٩٩',
      textEn: '“How wondrous is the affair of the believer! All of their affairs are good: if ease comes they are grateful, and if hardship comes they are patient—and both are good for them.”',
      refEn: 'Sahih Muslim 2999',
    },
    recommendedScholarId: 'shaarawi',
    recommendedScholarLabelAr: 'اقرأ المزيد في موسوعة فضيلة الإمام الشعراوي حول الحكمة والرحمة',
    recommendedScholarLabelEn: 'Read more in Imam Al-Shaarawi’s Encyclopedia',
  },
  'free-will-and-qadar': {
    deepSections: [
      {
        headingAr: '١. مراتب الإيمان بالقدر الأربعة عند أهل السنّة',
        headingEn: '1. The Four Pillars of Belief in Qadar',
        bodyAr:
          'يقوم الإيمان الصحيح بالقدر على أربع مراتب متناسقة: (١) علم الله المحيط بكل شيء أزلاً، (٢) كتابة ذلك في اللوح المحفوظ، (٣) مشيئة الله النافذة التي لا يخرج عنها شيء في ملكه، (٤) خلق الله لكل شيء مع إثبات «كسب» الإنسان واختياره الحرّ المسؤول.',
        bodyEn:
          'Balanced Sunni creed outlines four harmonious pillars of Qadar: God’s eternal all-encompassing knowledge, the Preserved Tablet record, His sovereign will, and His creation of all things alongside authentic human moral choice (kasb).',
      },
      {
        headingAr: '٢. الفرار من قدر الله إلى قدر الله (فقه سيدنا عمر رضي الله عنه)',
        headingEn: '2. Moving from One Decree of God to Another (Umar’s Wisdom)',
        bodyAr:
          'حين توقف سيدنا عمر بن الخطاب رضي الله عنه عن دخول الشام لانتشار الطاعون، قيل له: أفراراً من قدر الله؟ فأجاب بكلمته الخالدة: «نفرّ من قدر الله إلى قدر الله!» فالأخذ بأسباب الوقاية والعلاج والاجتهاد هو نفسه من قدر الله وأمره الشرعي.',
        bodyEn:
          'When Umar ibn al-Khattab refrained from entering a plague-stricken region and was asked if he was fleeing God’s decree, he replied: “We flee from one decree of God to another decree of God.” Taking wise precautions and effort is itself fulfilling God’s decree.',
      },
    ],
    subObjections: [
      {
        qAr: 'هل الدعاء يغيّر القدر المكتوب؟',
        aAr: 'نعم؛ فقد أخبر النبي ﷺ أن الدعاء يردّ البلاء، بمعنى أن الله سبحانه علِم في الأزل أن هذا العبد سيدعو فيُرفع عنه البلاء بدعائه؛ فالدعاء سببٌ حقيقيٌّ نافعٌ جعله الله من أعظم مفاتيح الخير وتغيير الأحوال.',
        qEn: 'Can sincere prayer (Dua) change destiny?',
        aEn: 'Yes. The Prophet ﷺ taught that Dua averts affliction—meaning God’s eternal knowledge already encompasses that a believer will pray sincerely and that their prayer will be the means of relief and mercy.',
      },
    ],
    hadithProof: {
      textAr: 'قال ﷺ: «اعْمَلُوا فَكُلٌّ مُيَسَّرٌ لِمَا خُلِقَ لَهُ»',
      refAr: 'صحيح البخاري: ٤٩٤٩ · صحيح مسلم: ٢٦٤٧',
      textEn: '“Strive and act, for everyone is facilitated toward that for which they were created.”',
      refEn: 'Sahih al-Bukhari 4949 · Sahih Muslim 2647',
    },
    recommendedScholarId: 'ahmed-el-tayeb',
    recommendedScholarLabelAr: 'توسّع في العقيدة الأزهرية في موسوعة فضيلة الإمام الأكبر أ.د. أحمد الطيب',
    recommendedScholarLabelEn: 'Explore Al-Azhar creed in Grand Imam Ahmed Al-Tayeb’s Encyclopedia',
  },
  'adam-human-dignity': {
    deepSections: [
      {
        headingAr: 'تكريم الإنسان بالعلم والعقل والنفخة الروحية',
        headingEn: 'Human Dignity: Intellect, Knowledge & Spiritual Trust',
        bodyAr:
          'جعل القرآن كرامة بني آدم شاملةً لكل إنسان بغض النظر عن عرقه أو لونه ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾، وبيّن في قصة سجود الملائكة لآدم أن ميزة الإنسان الكبرى هي العلم والبيان والقدرة على التوبة والإعمار والأمانة الأخلاقية في الأرض.',
        bodyEn:
          'The Quran honors every child of Adam regardless of race or background (17:70), highlighting intellect, moral stewardship, repentance, and knowledge as humanity’s highest crown.',
      },
    ],
    subObjections: [
      {
        qAr: 'هل يحمل المسلمون «خطيئة أصلية» موروثة من سيدنا آدم؟',
        aAr: 'لا أبداً؛ ففي العقيدة الإسلامية تاب الله على سيدنا آدم وحواء وغفر لهما بمجرد استغفارهما ﴿فَتَلَقَّىٰ آدَمُ مِن رَّبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ﴾، وكل مولود يُولد على الفطرة النقية ولا تزر وازرة وزر أخرى.',
        qEn: 'Does Islam teach an inherited “original sin” from Adam?',
        aEn: 'No. In Islam, Adam and Hawwa repented sincerely and God forgave them immediately (2:37). Every child is born in a state of pure innocence (fitrah), and no soul bears the sin of another.',
      },
    ],
    recommendedScholarId: 'tantawi',
    recommendedScholarLabelAr: 'اقرأ التفسير الوسيط لقصص القرآن في موسوعة فضيلة الإمام محمد سيد طنطاوي',
    recommendedScholarLabelEn: 'Read Quranic commentary in Grand Imam Tantawi’s Encyclopedia',
  },
  'kaaba-full-history': {
    deepSections: [
      {
        headingAr: 'التوحيد الخالص: الكعبة قِبلةٌ لا معبود',
        headingEn: 'Pure Monotheism: A Unifying Direction, Never an Object of Worship',
        bodyAr:
          'لا يعبد المسلمون حجارة الكعبة ولا الحجر الأسود، بل يعبدون «ربّ هذا البيت» سبحانه، كما أعلن سيدنا عمر بن الخطاب رضي الله عنه أمام الملأ وهو يقبّل الحجر الأسود: «إني أعلم أنك حجر لا تضر ولا تنفع، ولولا أني رأيت رسول الله ﷺ يقبّلك ما قبّلتك». وإنما الكعبة رمزٌ لوحدة الأمة واتجاهها الموحّد في الصلاة.',
        bodyEn:
          'Muslims never worship the stones of the Kaaba; they worship the Lord of the House (106:3). Umar ibn al-Khattab famously declared of the Black Stone: “I know you are only a stone that can neither harm nor benefit.” The Kaaba serves purely as the unifying spiritual compass of global prayer.',
      },
    ],
    subObjections: [
      {
        qAr: 'لماذا يتجه المسلمون إلى مكان واحد في الصلاة؟',
        aAr: 'توحيد القِبلة يجمع قلوب المسلمين من مشارق الأرض ومغاربها في صفٍّ واحد وروحٍ واحدة نحو هدفٍ واحد، ويجسّد المساواة الكاملة بين الغني والفقير والعربي والأعجمي أمام رب العالمين.',
        qEn: 'Why do Muslims face one single direction in prayer?',
        aEn: 'Facing a single Qiblah unites believers across every continent into one spiritual circle, symbolizing equality, discipline, and shared devotion to the One God.',
      },
    ],
    recommendedScholarId: 'sayyid-sabiq',
    recommendedScholarLabelAr: 'راجع أحكام الحج والطواف الموثّقة في موسوعة فضيلة الشيخ سيد سابق',
    recommendedScholarLabelEn: 'Explore Hajj jurisprudence in Sheikh Sayyid Sabiq’s Encyclopedia',
  },
  'isa-maryam-honor': {
    deepSections: [
      {
        headingAr: 'مكانة سيدنا عيسى والسيدة مريم في قلب العقيدة الإسلامية',
        headingEn: 'Reverence for Prophet Isa & Lady Maryam in Islamic Creed',
        bodyAr:
          'لا يصحّ إيمان مسلم إلا بمحبة سيدنا عيسى عليه السلام وتصديق رسالته وبمعجزاته بإذن الله، وبإجلال أمه الصدّيقة الطاهرة السيدة مريم التي سُمّيت باسمها سورة كاملة في القرآن الكريم واصطفاها الله على نساء العالمين.',
        bodyEn:
          'A Muslim’s faith is incomplete without loving and honoring Prophet Isa (Jesus) as a mighty Messenger of God and venerating his righteous mother Maryam—the only woman with an entire Quranic chapter named after her.',
      },
    ],
    subObjections: [
      {
        qAr: 'كيف يجمع القرآن بين تعظيم عيسى عليه السلام وتوحيد الله الخالص؟',
        aAr: 'يعظّم القرآن سيدنا عيسى بوصفه كلمة الله وروحه ورسوله الكريم المصطفى، وينزّه الله سبحانه عن الشريك والولد ﴿إِنَّمَا الْمَسِيحُ عِيسَى ابْنُ مَرْيَمَ رَسُولُ اللَّهِ﴾، فيجمع بذلك بين تمام المحبة لعيسى وتمام التوحيد لرب العالمين.',
        qEn: 'How does the Quran unite deep honor for Jesus with strict monotheism?',
        aEn: 'The Quran elevates Jesus as a noble Messenger, Word from God, and Messiah while affirming God’s absolute Oneness beyond partners or offspring (4:171)—honoring Jesus without compromising pure monotheism.',
      },
    ],
    recommendedScholarId: 'ahmed-el-tayeb',
    recommendedScholarLabelAr: 'اقرأ عن الحوار والأخوة الإنسانية في موسوعة فضيلة الإمام الأكبر أ.د. أحمد الطيب',
    recommendedScholarLabelEn: 'Read about interfaith respect in Grand Imam Al-Tayeb’s Encyclopedia',
  },
  'prophethood-muhammad-proofs': {
    deepSections: [
      {
        headingAr: 'شهادة الخصوم وشهادة التاريخ الحضاري',
        headingEn: 'Testimony of Adversaries & Civilizational Transformation',
        bodyAr:
          'في ظرف ٢٣ عاماً فقط تحوّلت جزيرة العرب — التي كانت غارقةً في وأد البنات والثأر القبلي — إلى حضارة علم وعدل ورحمة أضاءت العالم قروناً. هذا التحوّل الأخلاقي الفريد المقترن بسيرة إنسانية شفافة نُقلت أدقّ تفاصيلها في بيته وسوقه وسلمه وحربه هو شاهدٌ تاريخيٌّ لا نظير له.',
        bodyEn:
          'Within just 23 years, a fractured tribal society plagued by infanticide and vendettas transformed into a civilization of scholarship, justice, and compassion. Paired with the most transparently documented biography in ancient history, this transformation stands as a singular historical witness.',
      },
    ],
    subObjections: [
      {
        qAr: 'كيف نتحقق من أن القرآن لم يتأثر ببيئة عصره؟',
        aAr: 'خالف القرآن أبرز تقاليد بيئته الجاهلية: حرّم وأد البنات، وألغى التفاخر بالأنساب، وأعطى المرأة حق الميراث والملكية، وقدّم تشريعاً عالمياً وبلاغةً أقرّ ألدّ خصومه كالوليد بن المغيرة بأنها «تعلو ولا يُعلى عليها».',
        qEn: 'How do we know the Quran wasn’t simply a product of 7th-century Arabia?',
        aEn: 'The Quran overturned entrenched 7th-century customs—outlawing female infanticide, abolishing tribal supremacy, granting women inheritance and property rights, and delivering a literary style even hostile poets admitted was beyond human imitation.',
      },
    ],
    hadithProof: {
      textAr: 'قال هرقل لأبي سفيان: «سألتك هل كنتم تتهمونه بالكذب قبل أن يقول ما قال فزعمت أن لا، فقد أعرف أنه لم يكن ليذر الكذب على الناس ويكذب على الله!»',
      refAr: 'صحيح البخاري: ٧',
      textEn: 'Emperor Heraclius told Abu Sufyan: “I asked whether you ever accused him of lying before his claim, and you said no; I know he would never refrain from lying about people only to lie about God.”',
      refEn: 'Sahih al-Bukhari 7',
    },
    recommendedScholarId: 'draz',
    recommendedScholarLabelAr: 'اقرأ برهان «النبأ العظيم» في موسوعة فضيلة الدكتور محمد عبد الله دراز',
    recommendedScholarLabelEn: 'Explore Al-Naba’ al-Azim in Dr. M. A. Draz’s Encyclopedia',
  },
  'quran-preservation-proof': {
    deepSections: [
      {
        headingAr: 'التواتر المزدوج: حفظ الصدور وحفظ السطور معاً',
        headingEn: 'Dual Mass Preservation: Living Memory & Written Manuscripts',
        bodyAr:
          'امتاز القرآن الكريم بآلية حفظٍ مزدوجةٍ فريدةٍ في تاريخ الأديان: التلقي الشفهي المتواتر من جيل إلى جيل عبر ملايين الحفاظ بالأسانيد المتصلة إلى النبي ﷺ، وبالتوازي معه التدوين الكتابي منذ اللحظة الأولى في حضرة النبي ﷺ ثم جمعه في عهد أبي بكر ونسخه وإرساله للأمصار في عهد عثمان رضي الله عنهما — وهو ما تؤكده المخطوطات المبكرة كمخطوطة برمنغهام وصنعاء.',
        bodyEn:
          'The Quran enjoys an unmatched dual safeguard: continuous mass oral transmission (Tawatur) memorized letter-for-letter by millions across every generation, verified alongside written manuscripts recorded in the Prophet’s lifetime and standardized under Abu Bakr and Uthman—corroborated by radiocarbon-dated early folios such as the Birmingham manuscript.',
      },
    ],
    subObjections: [
      {
        qAr: 'ما المقصود بالقراءات العشر المتواترة؟ هل تعني وجود قرآتين؟',
        aAr: 'أبداً! القراءات المتواترة ليست نصوصاً متعارضة بل أوجه نطقٍ وإعرابٍ متكاملة أنزلها الله تيسيراً على قبائل العرب وإثراءً للمعنى (مثل «مَالِكِ» و«مَلِكِ» في الفاتحة)، وكلها ثابتة بالتواتر القطعي عن النبي ﷺ ولا يتناقض فيها حكمٌ ولا عقيدة.',
        qEn: 'Do the Ten Canonical Recitations (Qira’at) mean there are different Qurans?',
        aEn: 'Not at all. The canonical Qira’at are authenticated, complementary phonetic and grammatical readings taught by the Prophet ﷺ himself—enriching meaning without a single contradiction in creed, story, or law.',
      },
    ],
    recommendedScholarId: 'draz',
    recommendedScholarLabelAr: 'تعمّق في علوم القرآن في موسوعة فضيلة الدكتور محمد عبد الله دراز',
    recommendedScholarLabelEn: 'Study Quranic preservation in Dr. Draz’s Encyclopedia',
  },
  'sunnah-isnad-rigor': {
    deepSections: [
      {
        headingAr: 'أدقّ نظام توثيق تاريخي عرفته البشرية',
        headingEn: 'The Most Rigorous Historical Verification System in Antiquity',
        bodyAr:
          'لم يكتفِ المحدثون بسماع الخبر، بل أسسوا علوم الجرح والتعديل والعلل ومصطلح الحديث، وترجموا لمئات الآلاف من الرواة (عدالتهم وضبطهم وشيوخهم ورحلاتهم)، واشترطوا للحديث الصحيح خمسة شروطٍ صارمة: اتصال السند، عدالة الرواة، تمام الضبط، وانتفاء الشذوذ، وانتفاء العلة القادحة.',
        bodyEn:
          'Hadith scholars built an unprecedented archival science—compiling biographical dictionaries of hundreds of thousands of narrators and demanding five strict criteria for authenticity: unbroken chain, moral integrity, precision of memory, absence of anomaly, and absence of hidden defects.',
      },
    ],
    subObjections: [
      {
        qAr: 'هل تأخر تدوين الحديث مائتي عام فعلاً؟',
        aAr: 'هذه مقولة غير تاريخية! فقد كُتبت صحفٌ حديثيةٌ في حياة النبي ﷺ (كصحيفة عبد الله بن عمرو «الصادقة» وصحيفة همام بن منبه عن أبي هريرة)، ثم دوّن الإمام مالك الموطأ ومعمر بن راشد الجامع في القرن الثاني المبكر، وما جاء البخاري ومسلم في القرن الثالث إلا لتصفية وتبويب ما كان مدوّناً ومحفوظاً بالفعل.',
        qEn: 'Was Hadith really unwritten for 200 years?',
        aEn: 'No—that is a historical myth. Companions recorded written scrolls during the Prophet’s lifetime (like the Sahifah of Abdullah ibn Amr and Hammam ibn Munabbih), followed by early 2nd-century compilations like Imam Malik’s Muwatta. Al-Bukhari and Muslim synthesized and rigorously authenticated an already documented corpus.',
      },
    ],
    recommendedScholarId: 'nawawi',
    recommendedScholarLabelAr: 'تصفّح شروح السنة والأربعين في موسوعة الإمام يحيى بن شرف النووي',
    recommendedScholarLabelEn: 'Explore Hadith sciences in Imam Al-Nawawi’s Encyclopedia',
  },
  'mutashabihat-creation-days': {
    deepSections: [
      {
        headingAr: 'قاعدة ردّ المتشابه إلى المحكم والجمع بين الآيات',
        headingEn: 'Harmonizing Verses Through Classical Arabic Rhetoric',
        bodyAr:
          'يُزول الإشكال فور فهم أسلوب اللغة العربية في سورة فصلت؛ فالأربعة أيام في قوله تعالى ﴿فِي أَرْبَعَةِ أَيَّامٍ سَوَاءً لِّلسَّائِلِينَ﴾ تعني «تتمة أربعة أيام» تشمل اليومين السابقين لخلق الأرض مع يومين لتقدير أقواتها، فتكون ٤ + ٢ (للسماوات) = ٦ أيام تماماً بلا أي تناقض، وهو ما قرّره ابن عباس والطبري وابن كثير والشعراوي.',
        bodyEn:
          'In classical Arabic syntax, “in four days” in Surah Fussilat (41:10) is cumulative—encompassing the first two days of Earth’s formation plus two days of preparing its sustenance (2 + 2 = 4), plus two days for the heavens = 6 days total, fully matching every other Quranic verse.',
      },
    ],
    subObjections: [
      {
        qAr: 'هل «اليوم» في خلق الكون يساوي ٢٤ ساعة أرضية؟',
        aAr: 'كلا؛ فاليوم الأرضي (٢٤ ساعة) لم يبدأ إلا بعد خلق الأرض والشمس! وإنما «اليوم» في اللغة والقرآن يُطلق على المرحلة الزمنية أو الحقبة الكونية، بدليل قوله تعالى ﴿تَعْرُجُ الْمَلَائِكَةُ وَالرُّوحُ إِلَيْهِ فِي يَوْمٍ كَانَ مِقْدَارُهُ خَمْسِينَ أَلْفَ سَنَةٍ﴾.',
        qEn: 'Is a “Day” of cosmic creation a 24-hour Earth day?',
        aEn: 'No—an Earth day could not exist before Earth and the Sun existed. In Quranic Arabic, “Yawm” denotes a cosmic epoch or phase, as shown by verses referencing days spanning thousands of years (70:4).',
      },
    ],
    recommendedScholarId: 'shaarawi',
    recommendedScholarLabelAr: 'تأمّل دقائق اللغة القرآنية في موسوعة فضيلة الإمام الشعراوي',
    recommendedScholarLabelEn: 'Explore Quranic linguistic nuance in Imam Al-Shaarawi’s Encyclopedia',
  },
  'mutashabihat-judgment-guidance': {
    deepSections: [
      {
        headingAr: 'اختلاف المواطن والأحوال في يوم القيامة',
        headingEn: 'Distinct Stages of the Day of Judgment',
        bodyAr:
          'يوم القيامة يومٌ عظيمٌ مقداره خمسون ألف سنة، وفيه مواقف ومشاهد متعددة: ففي موقفٍ لا يُسأل المجرمون عن ذنوبهم لأن سيماهم تكشفهم ولا يُقبل منهم عذر، وفي موقفٍ آخر يُسألون سؤال توبيخ وتقرير ﴿فَوَرَبِّكَ لَنَسْأَلَنَّهُمْ أَجْمَعِينَ﴾. وهذا أسلوب بليغ معروف في كل لغة عند وصف مشاهد متتابعة.',
        bodyEn:
          'The Day of Judgment spans multiple distinct stations: at one stage, the guilty are recognized immediately without interrogation for information; at another, they are questioned in formal rebuke and accountability. Recognizing the distinct stages resolves every apparent tension.',
      },
    ],
    subObjections: [
      {
        qAr: 'كيف نجمع بين إثبات الهداية لله وإثباتها للنبي ﷺ؟',
        aAr: 'هداية «الدلالة والإرشاد والبيان» ثابتة للنبي ﷺ ﴿وَإِنَّكَ لَتَهْدِي إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ﴾، أما هداية «التوفيق وخلق الإيمان في القلب» فهي لله وحده ﴿إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَن يَشَاءُ﴾.',
        qEn: 'How do we reconcile verses saying the Prophet guides with those saying he cannot guide?',
        aEn: 'The Prophet ﷺ provides guidance of clear instruction and explanation (42:52), whereas God alone grants guidance of inner acceptance in the heart (28:56).',
      },
    ],
    recommendedScholarId: 'tantawi',
    recommendedScholarLabelAr: 'اطّلع على التفسير التحليلي في موسوعة فضيلة الإمام محمد سيد طنطاوي',
    recommendedScholarLabelEn: 'Read analytical Tafsir in Grand Imam Tantawi’s Encyclopedia',
  },
  'earth-shape-takwir': {
    deepSections: [
      {
        headingAr: 'إجماع علماء الإسلام على كروية الأرض منذ أكثر من ألف عام',
        headingEn: 'Millennium-Old Islamic Scholarly Consensus on a Spherical Earth',
        bodyAr:
          'نقل أئمة الإسلام الكبار — مثل ابن حزم والرازي والإدريسي والبيروني — الإجماع العلمي على كروية الأرض، بل استنبط المفسرون من لفظ «يُكَوِّرُ» في قوله تعالى ﴿يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ﴾ دقة التعبير عن لفّ الليل والنهار على جسمٍ كرويّ، بينما آيات «بسط الأرض ومهدها» تصف مظهرها المهيّأ للمشي والسكنى أمام عين الإنسان.',
        bodyEn:
          'Classical Muslim scholars including Ibn Hazm, Fakhr al-Din al-Razi, and Al-Biruni documented consensus on Earth’s spherical shape centuries before modern spaceflight. The Quranic verb “yukawwiru” (wrapping night and day) reflects wrapping around a sphere, while verses describing Earth as “spread out” describe its habitable surface from human perspective.',
      },
    ],
    subObjections: [
      {
        qAr: 'ما معنى «والأرض بعد ذلك دحاها»؟',
        aAr: 'الدحو في لسان العرب يعني البسط والتمهيد والتهيئة للحياة بإخراج مائها ومرعاها، وجاءت الآية التالية مباشرةً لتفسرها بنفسها: ﴿أَخْرَجَ مِنْهَا مَاءَهَا وَمَرْعَاهَا﴾، ولا تعني التسطيح الهندسي بحال.',
        qEn: 'What does “He spread out the Earth (dahaha)” mean?',
        aEn: 'The very next verse explains it: “He brought forth from it its water and its pasture” (79:30–31)—referring to preparing Earth’s crust and ecosystems for life, not claiming a flat geometry.',
      },
    ],
    recommendedScholarId: 'zaghloul-el-naggar',
    recommendedScholarLabelAr: 'اكتشف الآيات الكونية في موسوعة فضيلة الدكتور زغلول النجار',
    recommendedScholarLabelEn: 'Explore cosmic signs in Prof. Dr. Zaghloul El-Naggar’s Encyclopedia',
  },
  'cosmos-expansion-embryology': {
    deepSections: [
      {
        headingAr: 'اتساع الكون ومراحل التكوين بلسانٍ بليغٍ معجز',
        headingEn: 'Cosmic Expansion & Balanced Reading of Scientific Signs',
        bodyAr:
          'يجمع قوله تعالى ﴿وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ﴾ بين الدلالة اللغوية على السعة والقدرة وبين ما كشفه الفلك الحديث من التمدّد المستمر للكون، وهو نموذجٌ رائعٌ لقراءة الآيات الكونية بوقارٍ وتوازنٍ دون تعسّف.',
        bodyEn:
          'Surah Al-Dhariyat (51:47) uses the active participle “la-musi‘un” (ever-expanding), harmonizing classical Arabic richness with modern cosmology’s discovery of an expanding universe.',
      },
    ],
    subObjections: [
      {
        qAr: 'هل يتغير معنى القرآن إذا تغيّرت نظرية علمية؟',
        aAr: 'القرآن ثابتٌ ومعصومٌ، والنظريات العلمية البشرية تتطور؛ لذلك يحرص علماء الأزهر على عدم ربط القرآن بنظريات ظنية غير ثابتة، والاكتفاء بالحقائق الكونية القطعية.',
        qEn: 'Does the Quran lose credibility if a scientific theory changes?',
        aEn: 'Never—because human theories evolve while revelation is constant. That is precisely why Al-Azhar scholars tie Quranic reflection only to established facts, never speculative hypotheses.',
      },
    ],
    recommendedScholarId: 'zaghloul-el-naggar',
    recommendedScholarLabelAr: 'توسّع في علم الأرض والكون في موسوعة فضيلة الدكتور زغلول النجار',
    recommendedScholarLabelEn: 'Read further in Prof. Dr. Zaghloul El-Naggar’s Encyclopedia',
  },
  'science-faith-harmony': {
    deepSections: [
      {
        headingAr: 'ريادة الحضارة الإسلامية في تأسيس المنهج التجريبي',
        headingEn: 'Islamic Civilization’s Pioneering Role in Experimental Science',
        bodyAr:
          'لم تشهد الحضارة الإسلامية يوماً محاكم تفتيش ضد العلماء؛ بل ازدهرت في مساجدها وجامعاتها كالأزهر والقرويين علوم البصريات والطب والجبر والفلك، وأرسى الحسن بن الهيثم منهج التجربة والملاحظة الدقيقة بدافعٍ إيمانيٍّ خالصٍ يرى في دراسة الكون عبادةً وتفكّراً.',
        bodyEn:
          'Islamic civilization never held inquisitions against scientists; universities like Al-Azhar and Al-Qarawiyyin championed optics, algebra, medicine, and astronomy, with Ibn al-Haytham pioneering experimental testing as an act of faithful contemplation.',
      },
    ],
    subObjections: [
      {
        qAr: 'هل الإيمان يضعف دافع الفضول والبحث العلمي؟',
        aAr: 'على العكس تماماً؛ فالإيمان بأن للكون خالقاً حكيماً أودع فيه قوانين منضبطة هو الذي يمنح العالم الثقة بأن الطبيعة قابلةٌ للفهم والاكتشاف الرياضي، لا فوضى عشوائية.',
        qEn: 'Does religious faith discourage scientific curiosity?',
        aEn: 'The opposite is true: believing that a Wise Creator embedded intelligible laws into nature gives scientists confidence that the cosmos is ordered and discoverable.',
      },
    ],
    recommendedScholarId: 'mustafa-mahmoud',
    recommendedScholarLabelAr: 'اقرأ حوارات العلم والإيمان في موسوعة فضيلة الدكتور مصطفى محمود',
    recommendedScholarLabelEn: 'Explore science & faith in Dr. Mustafa Mahmoud’s Encyclopedia',
  },
  'women-inheritance-justice': {
    deepSections: [
      {
        headingAr: 'عدالة التكافل المالي لا المساواة الحسابية المجردة',
        headingEn: 'Financial Equity Over Flat Arithmetic',
        bodyAr:
          'أحصى فقهاء الأزهر أكثر من ٣٠ حالةٍ في المواريث الإسلامية؛ فلا تأخذ المرأة نصف الرجل إلا في ٤ حالاتٍ فقط يلتزم فيها الرجل وحده بالمهر والنفقة الكاملة والسكن للأسرة، بينما ترث المرأة مثل الرجل تماماً أو أكثر منه أو ترث دونه في أغلب الحالات الأخرى — مع احتفاظها بذمتها المالية المستقلة بالكامل.',
        bodyEn:
          'Al-Azhar jurists note over 30 inheritance scenarios: women inherit half a male share in only 4 specific cases where men bear full financial obligations (dowry, housing, and lifetime maintenance), while in the vast majority of cases women inherit equal to, more than, or instead of male counterparts—while keeping 100% of their wealth independently.',
      },
    ],
    subObjections: [
      {
        qAr: 'ماذا عن بعض الأعراف التي تحرم البنات من الميراث؟',
        aAr: 'تلك أعرافٌ جاهليةٌ محرّمةٌ شرعاً ومجرّمةٌ قانوناً، وقد أفتى فضيلة الإمام الأكبر أ.د. أحمد الطيب ودار الإفتاء المصرية بأن حرمان المرأة من ميراثها من أكبر الكبائر والظلم الذي يأباه الإسلام.',
        qEn: 'What about cultural practices that deny daughters their inheritance?',
        aEn: 'Such customs directly violate Islamic law. Grand Imam Ahmed Al-Tayeb and Dar al-Ifta explicitly declare depriving women of their Quranic inheritance share a grave sin and injustice.',
      },
    ],
    recommendedScholarId: 'ahmed-el-tayeb',
    recommendedScholarLabelAr: 'اقرأ بيان تكريم المرأة في موسوعة فضيلة الإمام الأكبر أ.د. أحمد الطيب',
    recommendedScholarLabelEn: 'Read on women’s rights in Grand Imam Al-Tayeb’s Encyclopedia',
  },
  'honesty-character-society': {
    deepSections: [
      {
        headingAr: 'الأخلاق هي ثمرة العبادة وميزان قبولها',
        headingEn: 'Noble Character as the True Fruit of Worship',
        bodyAr:
          'ربط الإسلام كل عبادةٍ بأثرها الأخلاقي والاجتماعي: فالصلاة تنهى عن الفحشاء والمنكر، والزكاة تطهر القلب وتواسي الفقير، والصيام يربي الصدق والمراقبة؛ ولذلك لخّص النبي ﷺ غاية رسالته في قوله: «إنما بُعثت لأتمم صالح الأخلاق».',
        bodyEn:
          'Islam links every act of worship to tangible moral character: prayer guards against harm, Zakah heals poverty and greed, and fasting nurtures integrity—summarized in the Prophet’s mission: “I was sent only to perfect noble character.”',
      },
    ],
    subObjections: [
      {
        qAr: 'هل تكفي الأخلاق الطيبة وحدها دون علاقةٍ بالله؟',
        aAr: 'الأخلاق الفاضلة فطرةٌ جميلة محمودة في كل إنسان، لكن الإيمان بالله يمنحها جذراً ثابتاً ومرجعيةً لا تتبدّل بتقلّب المصالح والأهواء، ويحول الإحسان إلى عبادةٍ مثمرة في الدنيا والآخرة.',
        qEn: 'Isn’t being a good person enough without faith in God?',
        aEn: 'Good character is praiseworthy in every human, yet faith in God gives ethics an unshakeable anchor beyond shifting self-interest and elevates every act of kindness into lasting spiritual purpose.',
      },
    ],
    hadithProof: {
      textAr: 'قال ﷺ: «إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ»',
      refAr: 'مسند أحمد: ٨٩٥٢ · صححه أهل الحديث',
      textEn: '“I was sent solely to perfect noble character.”',
      refEn: 'Musnad Ahmad 8952 (Sahih)',
    },
    recommendedScholarId: 'muhammad-al-ghazali',
    recommendedScholarLabelAr: 'تعمّق في «خُلق المسلم» في موسوعة فضيلة الشيخ محمد الغزالي',
    recommendedScholarLabelEn: 'Explore Muslim character in Sheikh Muhammad al-Ghazali’s Encyclopedia',
  },
  'religious-freedom-no-compulsion': {
    deepSections: [
      {
        headingAr: 'صحيفة المدينة المنورة: أول وثيقة مواطنة وتعدّد في التاريخ',
        headingEn: 'The Constitution of Madinah: A Pioneer Charter of Pluralism',
        bodyAr:
          'فور هجرته إلى المدينة المنورة وضع النبي ﷺ «صحيفة المدينة» التي كفلت حرية الدين والأمن والتكافل لجميع سكان المدينة من المسلمين وغيرهم، فأسس مبدأ المواطنة والتعايش قبل المواثيق الدولية الحديثة بأربعة عشر قرناً.',
        bodyEn:
          'Upon arriving in Madinah, the Prophet ﷺ authored the Constitution of Madinah, guaranteeing religious freedom, civic security, and mutual solidarity among diverse communities fourteen centuries before modern human-rights charters.',
      },
    ],
    subObjections: [
      {
        qAr: 'كيف نفهم آيات القتال في سورة التوبة أو البقرة؟',
        aAr: 'كل آية قتال في القرآن نزلت في سياقٍ حربيٍّ محدد ضد من نقضوا العهود وبدأوا بالعدوان، وهي مقترنةٌ دائماً بآياتٍ بعدها مباشرةً تأمر بالكفّ عن القتال وحماية المستجير والجنوح للسلم فور جنوح الطرف الآخر إليه ﴿وَإِن جَنَحُوا لِلسَّلْمِ فَاجْنَحْ لَهَا﴾.',
        qEn: 'How should verses mentioning fighting in Surahs Al-Baqarah or Al-Tawbah be understood?',
        aEn: 'Every such verse addresses active wartime treaties violated by hostile factions and is immediately bounded by verses commanding cessation of hostilities, protection of asylum seekers (9:6), and immediate acceptance of peace (8:61).',
      },
    ],
    hadithProof: {
      textAr: 'قال ﷺ: «أَلَا مَنْ ظَلَمَ مُعَاهَداً أَوِ انْتَقَصَهُ أَوْ كَلَّفَهُ فَوْقَ طَاقَتِهِ أَوْ أَخَذَ مِنْهُ شَيْئاً بِغَيْرِ طِيبِ نَفْسٍ فَأَنَا حَجِيجُهُ يَوْمَ الْقِيَامَةِ»',
      refAr: 'سنن أبي داود: ٣٠٥٢ · إسناده صحيح',
      textEn: '“Whoever wrongs a peaceful covenanted citizen, diminishes their rights, burdens them beyond capacity, or takes anything from them unfairly—I myself will be their adversary on the Day of Judgment.”',
      refEn: 'Sunan Abi Dawud 3052 (Sahih)',
    },
    recommendedScholarId: 'shaltout',
    recommendedScholarLabelAr: 'اقرأ التأصيل الأزهري للسلام في موسوعة فضيلة الإمام محمود شلتوت',
    recommendedScholarLabelEn: 'Explore Islamic peace jurisprudence in Imam Shaltout’s Encyclopedia',
  },
  ...YAQEEN_CONTEMPORARY_DEEP_MODULES,
};

const YAQEEN_READ_KEY = 'zahed_yaqeen_read_articles_v1';
const YAQEEN_BOOKMARK_KEY = 'zahed_yaqeen_bookmarked_articles_v1';

export function loadYaqeenReadIds(): string[] {
  try {
    const raw = window.localStorage.getItem(YAQEEN_READ_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveYaqeenReadIds(ids: string[]): void {
  try {
    window.localStorage.setItem(YAQEEN_READ_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

export function loadYaqeenBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(YAQEEN_BOOKMARK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveYaqeenBookmarks(ids: string[]): void {
  try {
    window.localStorage.setItem(YAQEEN_BOOKMARK_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

export interface YaqeenGuidedTrack {
  id: string;
  articleIds: string[];
  audienceBadge: Record<AppLocale, string>;
  title: Record<AppLocale, string>;
  subtitle: Record<AppLocale, string>;
}

export const YAQEEN_GUIDED_TRACKS: YaqeenGuidedTrack[] = [
  {
    id: 'youth-foundation',
    articleIds: [
      'cosmos-causality',
      'wisdom-of-trials',
      'free-will-and-qadar',
      'prophethood-muhammad-proofs',
      'science-faith-harmony',
    ],
    audienceBadge: {
      ar: 'المسار الأول · للشباب والجامعيين',
      en: 'Track 1 · Youth & University',
      es: 'Ruta 1 · Jóvenes y Universitarios',
      fr: 'Parcours 1 · Jeunes & Étudiants',
      nl: 'Pad 1 · Jongeren & Studenten',
      de: 'Pfad 1 · Jugend & Studium',
      tr: 'Rota 1 · Gençler ve Öğrenciler',
      id: 'Jalur 1 · Pemuda & Mahasiswa',
      it: 'Percorso 1 · Giovani e Studenti',
    },
    title: {
      ar: 'مسار التأسيس الإيماني وبراهين العقل',
      en: 'Foundations of Faith & Rational Proofs',
      es: 'Fundamentos de la Fe y Pruebas Racionales',
      fr: 'Fondements de la Foi & Preuves Rationnelles',
      nl: 'Grondslagen van Geloof & Rationele Bewijzen',
      de: 'Grundlagen des Glaubens & Vernunftbeweise',
      tr: 'İman Temelleri ve Aklî Deliller Rotası',
      id: 'Fondasi Iman & Pembuktian Rasional',
      it: 'Fondamenti della Fede e Prove Razionali',
    },
    subtitle: {
      ar: 'خمس مقالات متدرّجة تجيب عن الأسئلة الكبرى: وجود الله، حكمة الابتلاء، القدر وحرية الإرادة، دلائل النبوة، وتناغم العلم والإيمان.',
      en: 'Five progressive readings addressing existence of God, wisdom of trials, Qadar & free will, proofs of Prophethood, and science-faith harmony.',
      es: 'Cinco lecturas progresivas sobre la existencia de Dios, la sabiduría de las pruebas, el Qadar y el libre albedrío, la profecía y ciencia y fe.',
      fr: 'Cinq lectures progressives sur l’existence de Dieu, l’épreuve, le libre arbitre, la prophétie et l’harmonie entre science et foi.',
      nl: 'Vijf stapsgewijze artikelen over Gods bestaan, beproevingen, vrije wil, profeetschap en wetenschap & geloof.',
      de: 'Fünf aufeinander aufbauende Beiträge zu Gottes Existenz, Prüfungen, Willensfreiheit, Prophetentum sowie Wissenschaft & Glaube.',
      tr: 'Allah’ın varlığı, imtihan hikmeti, kader-irade, nübüvvet delilleri ve bilim-iman uyumunu ele alan beş aşamalı okuma.',
      id: 'Lima bacaan bertahap membahas wujud Allah, hikmah ujian, qadar dan ikhtiar, bukti kenabian, serta harmoni sains dan iman.',
      it: 'Cinque letture progressive su esistenza di Dio, prove della vita, libero arbitrio, profezia e armonia tra scienza e fede.',
    },
  },
  {
    id: 'family-educators',
    articleIds: [
      'adam-human-dignity',
      'kaaba-full-history',
      'isa-maryam-honor',
      'women-inheritance-justice',
      'religious-freedom-no-compulsion',
      'honesty-character-society',
    ],
    audienceBadge: {
      ar: 'المسار الثاني · للأسرة والمربّين',
      en: 'Track 2 · Family & Educators',
      es: 'Ruta 2 · Familia y Educadores',
      fr: 'Parcours 2 · Famille & Éducateurs',
      nl: 'Pad 2 · Gezin & Opvoeders',
      de: 'Pfad 2 · Familie & Pädagogen',
      tr: 'Rota 2 · Aile ve Eğitimciler',
      id: 'Jalur 2 · Keluarga & Pendidik',
      it: 'Percorso 2 · Famiglia ed Educatori',
    },
    title: {
      ar: 'مسار كرامة الإنسان والأسرة والتعايش',
      en: 'Human Dignity, Family Justice & Coexistence',
      es: 'Dignidad Humana, Justicia Familiar y Convivencia',
      fr: 'Dignité Humaine, Justice Familiale & Vivre-ensemble',
      nl: 'Menselijke Waardigheid, Gezin & Samenleven',
      de: 'Menschenwürde, Familie & Friedliches Zusammenleben',
      tr: 'İnsan Onuru, Aile Adaleti ve Birlikte Yaşama',
      id: 'Martabat Manusia, Keadilan Keluarga & Harmoni',
      it: 'Dignità Umana, Giustizia Familiare e Convivenza',
    },
    subtitle: {
      ar: 'ست مقالات لبناء الوعي الأسري والرد الهادئ على قضايا الكرامة الإنسانية، وتاريخ الكعبة، وسيدنا عيسى ومريم، وعدالة الميراث، وحرية الاعتقاد.',
      en: 'Six essential readings equipping parents and mentors on human dignity, Kaaba history, Jesus & Mary, inheritance justice, freedom of belief, and civic ethics.',
      es: 'Seis lecturas esenciales sobre dignidad humana, historia de la Kaaba, Jesús y María, justicia sucesoria, libertad de creencia y ética social.',
      fr: 'Six lectures clés sur la dignité humaine, l’histoire de la Kaaba, Jésus et Marie, l’équité successorale et la liberté de conscience.',
      nl: 'Zes kernartikelen over menselijke waardigheid, de Ka’bah, Isa en Maryam, erfrecht, geloofsvrijheid en ethiek.',
      de: 'Sechs Kernbeiträge über Menschenwürde, Kaaba-Geschichte, Jesus & Maria, Erbgerechtigkeit, Glaubensfreiheit und Ethik.',
      tr: 'İnsan onuru, Kâbe tarihi, Hz. İsa ve Meryem, miras adaleti, inanç özgürlüğü ve toplum ahlakına dair altı temel makale.',
      id: 'Enam bacaan utama bagi orang tua dan pendidik tentang martabat manusia, sejarah Ka’bah, Nabi Isa & Maryam, keadilan waris, dan etika.',
      it: 'Sei letture fondamentali su dignità umana, storia della Kaaba, Gesù e Maria, equità ereditaria, libertà religiosa ed etica.',
    },
  },
  {
    id: 'advanced-proofs',
    articleIds: [
      'quran-preservation-proof',
      'sunnah-isnad-rigor',
      'mutashabihat-creation-days',
      'mutashabihat-judgment-guidance',
      'earth-shape-takwir',
      'cosmos-expansion-embryology',
    ],
    audienceBadge: {
      ar: 'المسار الثالث · للتحقيق العلمي والباحثين',
      en: 'Track 3 · Advanced Proofs & Textual Rigor',
      es: 'Ruta 3 · Pruebas Avanzadas y Rigor Textual',
      fr: 'Parcours 3 · Preuves Avancées & Sciences du Texte',
      nl: 'Pad 3 · Gevorderde Bewijzen & Tekstwetenschap',
      de: 'Pfad 3 · Vertiefte Beweise & Textwissenschaft',
      tr: 'Rota 3 · İleri İlmî Tahkik ve Deliller',
      id: 'Jalur 3 · Kajian Mendalam & Verifikasi Wahyu',
      it: 'Percorso 3 · Prove Avanzate e Rigore Testuale',
    },
    title: {
      ar: 'مسار حفظ الوحي والمتشابهات والآيات الكونية',
      en: 'Revelation Preservation, Mutashabihat & Cosmic Verses',
      es: 'Preservación de la Revelación, Mutashabihat y Signos Cósmicos',
      fr: 'Préservation de la Révélation, Mutashabihat & Versets Cosmiques',
      nl: 'Behoud van Openbaring, Mutashabihat & Kosmische Verzen',
      de: 'Bewahrung der Offenbarung, Mutaschabihat & Kosmische Verse',
      tr: 'Vahyin Korunması, Müteşabihler ve Kâinat Ayetleri',
      id: 'Penjagaan Wahyu, Ayat Mutasyabihat & Ayat Kauniyah',
      it: 'Preservazione della Rivelazione, Mutashabihat e Versetti Cosmici',
    },
    subtitle: {
      ar: 'ست مقالات تخصصية في تواتر المصحف، ومنهج الإسناد الحديثي، والجمع العلمي بين الآيات المتشابهات، وفهم الآيات الكونية بدقة.',
      en: 'Six deep-dive studies on Quranic Tawatur, Hadith Isnad methodology, reconciling seemingly contrasting verses, and balanced cosmic exegesis.',
      es: 'Seis estudios profundos sobre la transmisión del Corán, el rigor del Isnad, la armonización de aleyas y las aleyas cósmicas.',
      fr: 'Six études approfondies sur la transmission du Coran, la rigueur de l’Isnad, l’harmonisation des versets et l’exégèse cosmique.',
      nl: 'Zes diepgaande studies over Koranbehoud, Isnad-wetenschap, harmonisatie van verzen en kosmische tekenen.',
      de: 'Sechs vertiefende Studien zu Koran-Überlieferung, Isnad-Prüfung, Vers-Harmonisierung und kosmischen Zeichen.',
      tr: 'Kur’an’ın tevatürü, hadis isnad ilmi, müteşabih ayetlerin tevili ve kâinat ayetlerinin dengeli yorumuna dair altı derin inceleme.',
      id: 'Enam kajian mendalam tentang kemutawatiran Al-Qur’an, ilmu sanad hadis, penyelarasan ayat, dan tafsir ayat kauniyah.',
      it: 'Sei studi approfonditi su preservazione del Corano, metodo dell’Isnad, armonizzazione dei versetti e segni cosmici.',
    },
  },
];

export function getYaqeenUiExtras(locale: AppLocale) {
  const isAr = locale === 'ar';
  const isEs = locale === 'es';
  return {
    deepProofsLabel: isAr
      ? 'التأصيل العقلي والعلمي الموسّع'
      : isEs
      ? 'Exposición Racional y Científica Ampliada'
      : 'Extended Rational & Scientific Exposition',
    subObjectionsLabel: isAr
      ? 'أسئلة فرعية وإشكالات متداولة (س وج)'
      : isEs
      ? 'Preguntas Frecuentes y Respuestas Claras (P y R)'
      : 'Common Follow-Up Questions & Calm Refutations (Q&A)',
    hadithLabel: isAr
      ? 'شاهد من السنّة النبوية الصحيحة'
      : isEs
      ? 'Prueba Auténtica de la Sunnah Profética'
      : 'Authenticated Prophetic Hadith Proof',
    markRead: isAr ? 'تحديد كمقروء' : isEs ? 'Marcar leído' : 'Mark Read',
    markedRead: isAr ? 'تمت القراءة' : isEs ? 'Leído' : 'Read',
    bookmark: isAr ? 'حفظ' : isEs ? 'Guardar' : 'Save',
    bookmarked: isAr ? 'محفوظ' : isEs ? 'Guardado' : 'Saved',
    progressLabel: isAr
      ? 'تقدّم القراءة في الموسوعة'
      : isEs
      ? 'Progreso de lectura'
      : 'Encyclopedia Reading Progress',
    savedOnlyLabel: isAr ? 'المحفوظات فقط' : isEs ? 'Solo guardados' : 'Saved Only',
    scholarBridgeKicker: isAr
      ? 'مرجع مقترح من مكتبة كبار العلماء'
      : isEs
      ? 'Referencia sugerida de Grandes Sabios'
      : 'Recommended Reference in Grand Scholars Library',
    openScholarBtn: isAr ? 'فتح الموسوعة' : isEs ? 'Abrir enciclopedia' : 'Open Encyclopedia',
    tabChapters: isAr ? 'أبواب الموسوعة' : isEs ? 'Capítulos' : 'All Chapters',
    tabTracks: isAr
      ? 'مسارات القراءة والشهادات'
      : isEs
      ? 'Rutas Guiadas y Certificados'
      : 'Guided Tracks & Certificates',
    continueTrackBtn: isAr ? 'متابعة المقال التالي' : isEs ? 'Continuar lectura' : 'Continue Next Reading',
    startTrackBtn: isAr ? 'ابدأ المسار الآن' : isEs ? 'Iniciar ruta' : 'Start Track',
    issueCertBtn: isAr
      ? 'إصدار شهادة الإتمام (HD)'
      : isEs
      ? 'Emitir Certificado (HD)'
      : 'Issue Certificate (HD)',
    remainingToCert: (n: number) =>
      isAr
        ? `تبقّى ${n} مقالات لإصدار شهادة الإتمام`
        : isEs
        ? `Faltan ${n} artículos para obtener el certificado`
        : `${n} readings left to unlock certificate`,
    trackCompletedBanner: isAr
      ? 'مبارك! أتممت هذا المسار بالكامل — يمكنك الآن إصدار شهادتك فوراً.'
      : isEs
      ? '¡Felicidades! Completaste esta ruta — ya puedes emitir tu certificado.'
      : 'Congratulations! You completed this track — issue your HD certificate now.',
  };
}
