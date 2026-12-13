/**
 * Yaqeen & Answering Doubts — Contemporary Expansion, Official Doubt Dossiers & Mastery Quiz
 * -----------------------------------------------------------------------------------------
 * Strictly grounded in Al-Azhar Al-Sharif, Council of Senior Scholars, Dar al-Ifta al-Misriyyah,
 * Imam Al-Ghazali, Imam Al-Shaarawi, Dr. Muhammad Abdullah Draz, and verified Quran & Sunnah.
 */

import type { AppLocale } from '../i18n/languages';
import { loc8 } from './scholarsHelpers';
import type { YaqeenArticle } from './yaqeenEncyclopediaData';
import type { YaqeenDeepModule } from './yaqeenDeepExpansion';

export interface YaqeenQuranRef {
  surah: number;
  ayah: number;
  endAyah?: number;
}

export interface YaqeenDoubtDossierCard {
  question: string;
  fallacyOrigin: string;
  rationalProof: string;
  scripturalProof: string;
  certaintyAnchor: string;
}

export interface YaqeenQuizQuestion {
  id: string;
  categoryAr: string;
  categoryEn: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
  relatedArticleId: string;
}

/**
 * Exact Surah & Ayah references for ALL 22 Yaqeen articles so every verse renders
 * QuranVerseTafsirButton and recites verbatim via Sheikh Muhammad Jibril!
 */
export const YAQEEN_QURAN_REFS: Record<string, YaqeenQuranRef> = {
  'cosmos-causality': { surah: 52, ayah: 35, endAyah: 36 },
  'wisdom-of-trials': { surah: 67, ayah: 2 },
  'free-will-and-qadar': { surah: 18, ayah: 29 },
  'tawheed-oneness-proof': { surah: 21, ayah: 22 },
  'fitrah-morality-consciousness': { surah: 30, ayah: 30 },
  'adam-human-dignity': { surah: 2, ayah: 37 },
  'kaaba-full-history': { surah: 2, ayah: 127 },
  'isa-maryam-honor': { surah: 4, ayah: 157, endAyah: 158 },
  'prophethood-muhammad-proofs': { surah: 29, ayah: 48 },
  'quran-preservation-proof': { surah: 15, ayah: 9 },
  'quran-inimitability-unlettered': { surah: 2, ayah: 23, endAyah: 24 },
  'sunnah-isnad-rigor': { surah: 59, ayah: 7 },
  'mutashabihat-creation-days': { surah: 7, ayah: 54 },
  'mutashabihat-judgment-guidance': { surah: 55, ayah: 39 },
  'earth-shape-takwir': { surah: 39, ayah: 5 },
  'cosmos-expansion-embryology': { surah: 51, ayah: 47 },
  'science-faith-harmony': { surah: 41, ayah: 53 },
  'miracles-laws-of-nature': { surah: 36, ayah: 82 },
  'women-inheritance-justice': { surah: 4, ayah: 7 },
  'honesty-character-society': { surah: 9, ayah: 119 },
  'religious-freedom-no-compulsion': { surah: 2, ayah: 256 },
  'shariah-mercy-justice-modern': { surah: 21, ayah: 107 },
};

/**
 * 5 Additional High-Impact Contemporary Articles expanding Yaqeen from 17 to 22 verified dossiers.
 */
export const YAQEEN_CONTEMPORARY_ARTICLES: YaqeenArticle[] = [
  {
    id: 'tawheed-oneness-proof',
    chapterId: 'origin-cosmos',
    order: 4,
    title: loc8(
      'برهان التوحيد وبطلان التعدّد: لماذا يستحيل عقلاً وجود أكثر من إله للكون؟',
      'The Rational Proof of Divine Oneness (Tawheed): Why Polytheism Is Logically Impossible',
      'La preuve rationnelle de l’Unicité divine (Tawhîd) : pourquoi plusieurs dieux sont impossibles',
      'Het rationele bewijs van Gods Eenheid (Tawhied)',
      'Der rationale Beweis für Gottes Einheit (Tauhid)',
      'Tevhidin Aklî Delili: Kâinatta Birden Fazla İlah Neden İmkânsızdır?',
      'Dalil Rasional Tauhid: Mengapa Mustahil Ada Lebih dari Satu Tuhan?',
      'La prova razionale dell’Unicità di Dio (Tawhid)'
    ),
    question: loc8(
      'حتى لو سلّم العقل بوجود خالق لهذا الكون، فما البرهان العقلي على أن الخالق واحدٌ أحد لا شريك له، وليس عدة آلهة يتقاسمون التدبير؟',
      'Even if reason confirms a Creator of the cosmos, what logically proves that the Creator is strictly One rather than multiple deities sharing power?',
      'Même si la raison admet un Créateur, qu’est-ce qui prouve qu’Il est absolument Unique ?',
      'Zelfs als een Schepper logisch is, wat bewijst dat Hij strikt Eén is?',
      'Selbst wenn die Vernunft einen Schöpfer erkennt, was beweist Seine absolute Einheit?',
      'Akıl bir Yaratıcıyı kabul etse bile O’nun tek ve ortaksız olduğunun aklî delili nedir?',
      'Jika akal mengakui adanya Pencipta, apa bukti rasional bahwa Pencipta itu Maha Esa?',
      'Anche ammettendo un Creatore, cosa dimostra razionalmente che sia assolutamente Unico?'
    ),
    doubtOrigin: loc8(
      'ينشأ هذا التساؤل من قياس الخالق المطلق على الملوك البشر المحدودين الذين يحتاجون إلى شركاء ومعاونين، أو من الغفلة عن أن الإله الحق يجب أن يكون مطلق القدرة والإرادة.',
      'This question stems from projecting limited human rulers—who rely on partners or assistants—onto the Absolute Creator, overlooking that true divinity entails unlimited will and power.',
      'Cette question projette les limites humaines sur le Créateur absolu.',
      'Deze vraag projecteert menselijke beperkingen op de Absolute Schepper.',
      'Diese Frage überträgt menschliche Begrenztheit auf den absoluten Schöpfer.',
      'Bu soru, yardımcılara muhtaç sınırlı insan yöneticileri mutlak Yaratıcıya kıyaslamaktan doğar.',
      'Pertanyaan ini muncul karena menganalogikan Sang Pencipta Mutlak dengan penguasa manusia yang terbatas.',
      'Questa domanda nasce dal proiettare limiti umani sul Creatore assoluto.'
    ),
    dialogueAnswer: loc8(
      'قدّم القرآن الكريم أعظم برهان عقلي موجز على التوحيد وسماه علماء الكلام «دليل التمانع»: ﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾. وتقريره العقلي المحكم: لو افترضنا إلهين مطلقي القدرة، فإما أن تتعارض إرادتاهما في شيء واحد (يريد أحدهما تحريك جسم والآخر تسكينه)، فإن نَفَذت إرادة أحدهما دون الآخر كان المغلوب عاجزاً والعاجز لا يكون إلهاً! وإن لم تنفذ إرادة أي منهما كانا معاً عاجزين!\n\nوإن قيل: يتفقان دائماً؛ فإن كان اتفاقهما واجباً قهرياً فهما مقهوران لنظام فوقهما، وإن كان جائزاً فاحتمال الاختلاف قائمٌ في ذات الإلهية، ثم إن استقلال كل واحد منهما بالقدرة يغني عن الآخر فتصبح الألوهية الثانية لغواً لا أثر له.\n\nثم يشهد الواقع العلمي الحديث بوحدة القوانين الكونية من أصغر ذرة إلى أبعد مجرة؛ فالقانون الفيزيائي واحد، والوحدة البنائية للمادة والضوء والجاذبية واحدة، مما يدل بوضوح على أن صانع الكون ومدبّره واحدٌ أحد جل جلاله.',
      'The Noble Quran presents the classic rational proof of Oneness known as the Proof of Mutual Prevention (Dalil al-Tamanu‘): “Had there been gods besides Allah in the heavens and the earth, both would have been ruined” (21:22). If two all-powerful deities existed and willed opposite outcomes for the same object, either one prevails (proving the other is impotent, hence not God) or neither prevails (proving both are impotent).\n\nIf someone claims they always agree, either agreement is forced upon them by a higher law (contradicting sovereignty) or contingent—leaving divinity fragile and redundant. Furthermore, modern physics reveals one unified tapestry of laws governing subatomic particles and distant galaxies alike, pointing unmistakably to One Sovereign Designer.',
      'Le Coran expose la preuve de l’empêchement mutuel (21:22) : deux volontés absolues s’annuleraient ou prouveraient l’impuissance de l’une. L’unité des lois physiques de l’atome aux galaxies confirme l’Unicité du Créateur.',
      'De Koran geeft het bewijs van wederzijdse verhindering (21:22): twee almachtige willen zouden botsen of elkaars almacht opheffen. De eenheid van natuurwetten bevestigt één Schepper.',
      'Der Koran nennt den Beweis der gegenseitigen Verhinderung (21:22): Zwei allmächtige Willen würden sich aufheben. Die Einheit der Naturgesetze bezeugt den Einen Schöpfer.',
      'Kur’an’daki temânu delili (Enbiyâ 22) iki mutlak iradenin çelişeceğini ispatlar. Atomdan galaksilere uzanan tek kanun birliği, Yaratıcının tek olduğunu gösterir.',
      'Al-Qur’an menyajikan dalil tamanu’ (QS. 21:22): dua kehendak mutlak pasti saling meniadakan. Kesatuan hukum alam dari atom hingga galaksi membuktikan Pencipta Yang Maha Esa.',
      'Il Corano espone la prova dell’impedimento reciproco (21:22): due volontà assolute si annullerebbero. L’unità delle leggi cosmiche attesta l’Unico Creatore.'
    ),
    quranVerseAr: '﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا ۚ فَسُبْحَانَ اللَّهِ رَبِّ الْعَرْشِ عَمَّا يَصِفُونَ﴾',
    quranRef: loc8('سورة الأنبياء: ٢٢', 'Surah Al-Anbiya 21:22', 'Sourate Al-Anbiyâ 21:22', 'Soera Al-Anbiya 21:22', 'Sure Al-Anbiya 21:22', 'Enbiyâ Suresi 21:22', 'QS. Al-Anbiya 21:22', 'Sura Al-Anbiya 21:22'),
    quranMeaning: loc8(
      'لو كان في السماوات والأرض آلهةٌ غير الله لاختل نظامهما وفسد أمرهما بالتدافع، فتنزّه الله رب العرش العظيم عن الشريك.',
      'Had there been any gods besides Allah in the heavens and earth, both would have fallen into ruin; Glory be to Allah, Lord of the Throne, far above what they ascribe.',
      'S’il y avait d’autres divinités qu’Allah dans les cieux et la terre, ils auraient été détruits.',
      'Waren er naast Allah andere goden in hemel en aarde, dan zouden beide ten onder zijn gegaan.',
      'Gäbe es neben Allah andere Götter in Himmel und Erde, so wären beide zugrunde gegangen.',
      'Eğer göklerde ve yerde Allah’tan başka ilahlar olsaydı, ikisinin de düzeni bozulurdu.',
      'Sekiranya ada di langit dan di bumi tuhan-tuhan selain Allah, tentulah keduanya binasa.',
      'Se vi fossero nei cieli e sulla terra altre divinità oltre Allah, entrambi andrebbero in rovina.'
    ),
    scholarlyInsight: loc8(
      'شرح الإمام التفتازاني والإمام الغزالي والإمام الشعراوي أن التوحيد ليس مجرد عدد، بل هو تحرير الإنسان من عبودية كل مخلوق وتوجيه القلب نحو كمال واحد مطلق يجمع العدل والرحمة والعلم والقدرة.',
      'Imam Al-Ghazali and Imam Al-Shaarawi highlight that Tawheed is not merely numerical—it liberates the human soul from servitude to every finite power, anchoring the heart in One Perfect Source of justice, mercy, and wisdom.',
      'Le Tawhîd libère l’âme humaine de toute servitude envers les créatures.',
      'Tawhied bevrijdt het menselijke hart van elke onderwerping aan het geschapene.',
      'Tauhid befreit das menschliche Herz von jeder Abhängigkeit von Geschöpfen.',
      'Tevhid yalnızca sayısal birlik değil, insanı kula kulluktan kurtaran mutlak özgürlüktür.',
      'Tauhid membebaskan jiwa manusia dari penghambaan kepada makhluk menuju Sang Pencipta Yang Sempurna.',
      'Il Tawhid libera il cuore umano da ogni dipendenza dalle creature.'
    ),
    takeaway: loc8(
      'وحدة القوانين في الكون واستحالة تعدد الإرادات المطلقة برهانان قاطعان على أن للكون رباً واحداً لا شريك له.',
      'The unity of cosmic laws and the impossibility of rival absolute wills prove conclusively that the universe has One Sovereign Lord.',
      'L’unité des lois cosmiques prouve un Seul Seigneur souverain.',
      'De eenheid van natuurwetten bewijst Eén Soevereine Heer.',
      'Die Einheit der Naturgesetze bezeugt den Einen Souveränen Herrn.',
      'Kâinattaki kanun birliği ve mutlak iradenin bölünmezliği tek bir Rabbin kesin delilidir.',
      'Kesatuan hukum alam membuktikan bahwa alam semesta hanya memiliki Satu Tuhan Yang Maha Esa.',
      'L’unità delle leggi cosmiche attesta l’Unico Signore sovrano.'
    ),
    sourceAttribution: loc8(
      'الإمام أبو حامد الغزالي (الاقتصاد في الاعتقاد) · سعد الدين التفتازاني · الأزهر الشريف',
      'Imam Al-Ghazali · Al-Taftazani · Al-Azhar Al-Sharif',
      'Imam Al-Ghazali · Al-Azhar Al-Sharif',
      'Imam Al-Ghazali · Al-Azhar Al-Sharif',
      'Imam Al-Ghazali · Al-Azhar Al-Sharif',
      'İmam Gazâlî · Teftâzânî · El-Ezher',
      'Imam Al-Ghazali · Al-Azhar Al-Sharif',
      'Imam Al-Ghazali · Al-Azhar Al-Sharif'
    ),
    keywordsAr: ['التوحيد', 'دليل التمانع', 'تعدد الالهة', 'لو كان فيهما الهة', 'وحدانية الله', 'وجود الله'],
    keywordsEn: ['tawheed', 'oneness of god', 'polytheism', 'monotheism proof', 'why one god'],
  },
  {
    id: 'fitrah-morality-consciousness',
    chapterId: 'origin-cosmos',
    order: 5,
    title: loc8(
      'برهان الفطرة والوعي والأخلاق الموضوعية: لماذا يعجز الإلحاد المادي عن تفسير الضمير؟',
      'Fitrah, Consciousness & Objective Morality: Why Materialism Cannot Explain Conscience',
      'Fitrah, conscience et morale objective : les limites du matérialisme',
      'Fitrah, bewustzijn en objectieve moraal: grenzen van materialisme',
      'Fitra, Bewusstsein und objektive Moral: Warum Materialismus scheitert',
      'Fıtrat, Bilinç ve Ahlak Delili: Materyalizm Vicdanı Neden Açıklayamaz?',
      'Dalil Fitrah, Kesadaran & Moral Objektif: Mengapa Materialisme Gagal Menjelaskan Nurani?',
      'Fitrah, coscienza e morale oggettiva: i limiti del materialismo'
    ),
    question: loc8(
      'إذا كان الإنسان في التصور المادي الإلحادي مجرد ذرات وتفاعلات كيميائية عمياء، فمن أين جاء الوعي والعقل والحسّ الأخلاقي الثابت بأن الظلم قبيح والعدل حسن؟',
      'If materialism views humans as blind chemical reactions, how can it account for self-awareness, rational truth, and objective moral values like justice and compassion?',
      'Si l’homme n’était que matière aveugle, d’où viendraient la conscience et la morale objective ?',
      'Als de mens enkel materie was, waar komen bewustzijn en objectieve moraal dan vandaan?',
      'Wenn der Mensch nur blinde Materie wäre, woher kämen Bewusstsein und objektive Moral?',
      'İnsan sadece kör madde ve kimyasal tepkimelerse bilinç, akıl ve evrensel ahlak nereden gelir?',
      'Jika manusia sekadar reaksi kimia buta, dari mana datangnya kesadaran dan nilai moral objektif?',
      'Se l’uomo fosse solo materia cieca, da dove nascerebbero coscienza e morale oggettiva?'
    ),
    doubtOrigin: loc8(
      'تنشأ الشبهة من اختزال الوجود كله في «المادة المقاسة مختبرياً» وتجاهل أن العقل الذي يبني المختبر، والوعي الذي يدرك المعنى، والضمير الذي يرفض الظلم، ليست أشياء تُوزن بالميزان المادي.',
      'This fallacy arises from scientistic reductionism—reducing all reality to lab-measurable matter while ignoring that the very mind, awareness, and conscience making science possible are non-material.',
      'Le réductionnisme matérialiste ignore que la raison et la conscience dépassent la simple matière.',
      'Materialistisch reductionisme negeert dat rede en geweten niet tot dode materie te herleiden zijn.',
      'Materialistischer Reduktionismus übersieht, dass Vernunft und Gewissen nicht rein materiell sind.',
      'Materyalist indirgemecilik, bilimi mümkün kılan aklı ve vicdanı görmezden gelir.',
      'Reduksionisme materialistis mengabaikan fakta bahwa akal, kesadaran, dan nurani melampaui materi.',
      'Il riduzionismo materialista ignora che ragione e coscienza trascendono la materia.'
    ),
    dialogueAnswer: loc8(
      'يتوقف الفلاسفة والعلماء المعاصرون أمام ثلاث حقائق يومية بديهية يعجز التفسير المادي الصرف عن تبريرها:\n\nأولاً: «الوعي الذاتي»؛ فالمادة الصمّاء كالحجر والذرة لا تشعر ولا تدرك ولا تحب ولا تفكر، ومهما جمعتَ من ذرات غير واعية فلن ينبثق منها وعيٌ ذاتي يفهم معنى الحقيقة والجمال إلا بنفخة وخلقٍ خاص من العليم الخبير.\n\nثانياً: «الأخلاق الموضوعية»؛ فكل إنسان سويّ الفطرة يدرك يقيناً أن تعذيب البريء شرٌّ حقيقي لا مجرد «رأي شخصي» أو «عادة تطورية». ولو لم يكن للكون إلهٌ حكيمٌ عادلٌ جعل للخير قيمةً موضوعيةً ثابتة، لما كان هناك فرق أخلاقي حقيقي بين المُحسن والظالم في عالم تحكمه البقاء للأقوى!\n\nثالثاً: «موثوقية العقل نفسه»؛ فإن كان العقل مجرد نتاج صدفة عمياء للبقاء البيولوجي لا للوصول إلى الحقيقة، فلماذا نثق بأحكام العقل الإلحادي نفسه؟ وهكذا تشهد الفطرة والوعي والضمير بأننا مخلوقون لخالق عليمٍ حكيمٍ زرع فينا بوصلة الحق والعدل.',
      'Three undeniable daily realities defeat pure materialism:\n\nFirst, Consciousness: blind atoms neither experience love nor grasp meaning; assembling unconscious particles cannot logically conjure self-aware reason without a Knowing Creator.\n\nSecond, Objective Morality: every healthy conscience recognizes that torturing an innocent child is genuinely evil—not merely an evolutionary preference. Without a Just Creator anchoring moral truth, “survival of the fittest” dissolves any objective duty to protect the weak.\n\nThird, Trustworthiness of Reason: if human intellect arose solely from blind survival pressures rather than truth-seeking design, materialism undermines confidence in its own arguments. Fitrah, consciousness, and conscience all converge on an All-Knowing, Just Creator.',
      'La conscience, la morale objective et la fiabilité même de la raison dépassent la matière aveugle et témoignent d’un Créateur Sage et Juste.',
      'Bewustzijn, objectieve moraal en het vertrouwen in de rede zelf wijzen onmiskenbaar naar een Wijze Schepper.',
      'Bewusstsein, objektive Moral und die Verlässlichkeit der Vernunft weisen klar auf einen Weisen Schöpfer hin.',
      'Bilinç, evrensel ahlak ve aklın güvenilirliği kör maddeyle açıklanamaz; Alîm ve Hakîm bir Yaratıcıya işaret eder.',
      'Kesadaran, moral objektif, dan keandalan akal tidak mungkin lahir dari materi buta, melainkan bukti Pencipta Yang Maha Bijaksana.',
      'Coscienza, morale oggettiva e affidabilità della ragione superano la materia cieca e attestano un Creatore Saggio.'
    ),
    quranVerseAr: '﴿فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا ۚ فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا ۚ لَا تَبْدِيلَ لِخَلْقِ اللَّهِ﴾',
    quranRef: loc8('سورة الروم: ٣٠', 'Surah Ar-Rum 30:30', 'Sourate Ar-Rûm 30:30', 'Soera Ar-Roem 30:30', 'Sure Ar-Rum 30:30', 'Rûm Suresi 30:30', 'QS. Ar-Rum 30:30', 'Sura Ar-Rum 30:30'),
    quranMeaning: loc8(
      'استقم على الدين القويم الموافق لفطرة الله السوية التي خلق الناس عليها من معرفة الحق والخير والعدل.',
      'Set your face steadfastly toward the upright religion—the innate nature (Fitrah) upon which Allah has created humanity.',
      'Dirige ton visage vers la religion droite, la nature originelle (Fitrah) selon laquelle Allah a créé les humains.',
      'Richt u oprecht op de ware godsdienst, de oorspronkelijke aanleg (Fitrah) waarmee Allah de mens schiep.',
      'Richte dein Gesicht aufrichtig auf die rechte Religion, die natürliche Veranlagung (Fitra) des Menschen.',
      'Yüzünü hanîf olarak dine, Allah’ın insanları üzerine yarattığı fıtrata çevir.',
      'Hadapkanlah wajahmu dengan lurus kepada agama Allah; itulah fitrah Allah yang telah menciptakan manusia menurut fitrah itu.',
      'Volgi il tuo volto con rettitudine alla religione, la natura originaria (Fitrah) in cui Allah ha creato l’umanità.'
    ),
    scholarlyInsight: loc8(
      'أوضح الدكتور محمد عبد الله دراز في «الدين» و«دستور الأخلاق في القرآن» أن الإلزام الأخلاقي الداخلي والضمير الحي أعظم شاهد داخلي في النفس الإنسانية على وجود مشرّع أعلى عليم بالسرائر.',
      'Dr. Muhammad Abdullah Draz demonstrated in “The Moral World of the Quran” that inner moral obligation and living conscience constitute the deepest internal witness to a Supreme, All-Knowing Moral Lawgiver.',
      'Le Dr Muhammad Abdullah Draz montre que la conscience morale intérieure témoigne d’un Législateur Suprême.',
      'Dr. Muhammad Abdullah Draz toont aan dat het innerlijk geweten getuigt van een Allerhoogste Wetgever.',
      'Dr. Muhammad Abdullah Draz zeigt, dass das innere Gewissen auf einen höchsten Gesetzgeber verweist.',
      'Dr. Muhammed Abdullah Dıraz, vicdan ve ahlakî sorumluluğun Yüce Yaratıcıya en derin iç delil olduğunu ortaya koyar.',
      'Dr. Muhammad Abdullah Draz menjelaskan bahwa nurani moral manusia adalah saksi terdalam atas keberadaan Sang Pencipta.',
      'Il Dr. Muhammad Abdullah Draz dimostra che la coscienza morale attesta un Supremo Legislatore.'
    ),
    takeaway: loc8(
      'الوعي والضمير والأخلاق الموضوعية حقائق لا تصنعها الذرات الصماء، بل هي بصمة الفطرة الإلهية في كل إنسان.',
      'Consciousness, conscience, and objective morality cannot emerge from blind atoms—they are the Creator’s imprint in every human soul.',
      'La conscience et la morale objective sont l’empreinte du Créateur dans l’âme humaine.',
      'Bewustzijn en moraal zijn de goddelijke stempel in elke menselijke ziel.',
      'Bewusstsein und objektive Moral sind die göttliche Prägung in jeder Seele.',
      'Bilinç ve evrensel ahlak kör atomların ürünü değil, fıtratın ilahi mührüdür.',
      'Kesadaran dan moral objektif bukan produk atom buta, melainkan jejak fitrah dari Sang Pencipta.',
      'Coscienza e morale oggettiva sono l’impronta divina nell’anima umana.'
    ),
    sourceAttribution: loc8(
      'د. محمد عبد الله دراز (الدين ودستور الأخلاق) · الإمام الأكبر عبد الحليم محمود · الأزهر الشريف',
      'Dr. Muhammad Abdullah Draz · Grand Imam Abdel-Halim Mahmoud · Al-Azhar',
      'Dr Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammed Abdullah Dıraz · El-Ezher',
      'Dr. Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammad Abdullah Draz · Al-Azhar'
    ),
    keywordsAr: ['الفطرة', 'الاخلاق', 'الوعي', 'الضمير', 'الالحاد المادي', 'المادية', 'الخير والشر'],
    keywordsEn: ['fitrah', 'consciousness', 'objective morality', 'materialism', 'conscience', 'atheism'],
  },
  {
    id: 'quran-inimitability-unlettered',
    chapterId: 'quran-sunnah',
    order: 3,
    title: loc8(
      'الإعجاز البياني والتاريخي للقرآن والتحدي المفتوح: لماذا استحال أن يكون من تأليف بشر؟',
      'The Linguistic & Historical Inimitability (I‘jaz) of the Quran: Why Human Authorship Is Impossible',
      'L’inimitabilité (I‘jâz) linguistique et historique du Coran',
      'De onnavolgbaarheid (I’jaz) van de Koran',
      'Die Unnachahmlichkeit (I‘dschaz) des Korans',
      'Kur’an’ın Beyânî ve Tarihî İ‘câzı: Neden İnsan Sözü Olamaz?',
      'Kemukjizatan Bahasa & Sejarah Al-Qur’an (I’jaz): Mustahil Karya Manusia',
      'L’inimitabilità (I‘jaz) linguistica e storica del Corano'
    ),
    question: loc8(
      'يزعم بعض المشككين أن القرآن الكريم من تأليف النبي محمد ﷺ أو مقتبس من ثقافة عصره؛ فما البرهان القاطع على أنه وحيٌ إلهيٌّ معجز لا يقدر عليه بشر؟',
      'Some skeptics claim the Quran was authored by Prophet Muhammad ﷺ or borrowed from his environment. What proves conclusively that it is miraculous divine revelation?',
      'Certains prétendent que le Coran serait une œuvre humaine. Qu’est-ce qui prouve son origine divine ?',
      'Sommigen beweren dat de Koran door mensen geschreven is. Wat bewijst zijn goddelijke oorsprong?',
      'Manche behaupten, der Koran sei Menschenwerk. Was beweist seinen göttlichen Ursprung?',
      'Kur’an’ın insan sözü veya çevre kültürden alıntı olmadığına dair kesin deliller nelerdir?',
      'Sebagian pihak mengklaim Al-Qur’an adalah karya manusia. Apa bukti tegas bahwa ia wahyu ilahi?',
      'Alcuni sostengono che il Corano sia opera umana. Cosa dimostra la sua origine divina?'
    ),
    doubtOrigin: loc8(
      'ينشأ هذا الزعم من الجهل بتاريخ العرب الفصحاء الذين عجزوا عن معارضة أقصر سورة منه رغم شدة عداوتهم، ومن إغفال الفارق الهائل بين أسلوب الحديث النبوي وأسلوب القرآن الكريم.',
      'This claim ignores both the inability of Arabia’s supreme poets—despite fierce hostility—to match even three verses, and the unmistakable stylistic gulf between the Prophet’s own recorded speech (Hadith) and the Quran.',
      'Cette allégation ignore l’incapacité des plus grands poètes arabes à relever le défi coranique.',
      'Deze bewering negeert het falen van de grootste Arabische dichters om het koranische uitdaging te beantwoorden.',
      'Diese Behauptung übersieht das Scheitern der größten arabischen Dichter an der koranischen Herausforderung.',
      'Bu iddia, en büyük Arap ediplerinin tek bir surenin benzerini getiremeyişini ve hadis-Kur’an üslup farkını göz ardı eder.',
      'Klaim ini mengabaikan ketidakmampuan para pujangga Arab menandingi satu surah pun serta perbedaan tajam gaya bahasa Al-Qur’an dan hadis.',
      'Questa tesi ignora l’incapacità dei sommi poeti arabi di eguagliare anche una sola sura.'
    ),
    dialogueAnswer: loc8(
      'تتضافر أربعة براهين قاطعة على استحالة كون القرآن الكريم من تأليف بشر:\n\n١- «التحدي التاريخي المفتوح»: تحدّى القرآن أبلغ أمة عرفتها اللغة العربية — قريشاً وفرسان البيان الذين تعلّق قصائدهم على الكعبة — أن يأتوا بسورة واحدة من مثله (وأقصر سورة ثلاث آيات كسورة الكوثر)، ولو قدروا على ذلك لأبطلوا الدعوة بأيسر جهد بدل الحروب والتضحيات، فعجزوا تماماً وشهد خصومه كالوليد بن المغيرة بأن له لحلاوة وعليه لطلاوة وما هو بقول بشر!\n\n٢- «التمايز الأسلوبي التام عن كلام النبي ﷺ»: بين أيدينا آلاف الأحاديث الصحيحة المنقولة عن النبي ﷺ، ومع فصاحتها البالغة فإن أي قارئ للعربية يميز فوراً بنية القرآن ونظمه الفريد الذي ليس بشعر ولا نثر مألوف، واستحال في تاريخ الأدب أن يمتلك إنسان واحد أسلوبين متباينين طوال ٢٣ عاماً دون تداخل!\n\n٣- «الاستقلال المعرفي عن بيئة القرن السابع»: صحّح القرآن أخطاء تاريخية شائعة في عصره؛ فميّز بدقة بين لقب «الملك» في عهد يوسف عليه السلام و«فرعون» في عهد موسى عليه السلام (وهو ما لم تكشفه علوم المصريات إلا بعد فك حجر رشيد بقرون!).\n\n٤- «الآيات التي تُعاتب النبي ﷺ وتؤخر الإجابة»: ففي القرآن عتابٌ لطيف للنبي ﷺ كسورة «عبس»، وانتظارٌ مؤلم للوحي شهراً كاملاً في حادثة الإفك؛ ولو كان المؤلف هو النبي ﷺ لما انتظر شهراً في أشد محنة عائلية!',
      'Four independent lines of evidence rule out human authorship:\n\n1. The Unmet Literary Challenge: Arabia’s master poets, fiercely motivated to refute Islam, were challenged to produce even a single short chapter like Al-Kawthar (three verses). Rather than doing so, they resorted to costly conflict—and adversaries like Al-Walid ibn al-Mughirah privately confessed it could not be human speech.\n\n2. Total Stylistic Distinction from Hadith: Thousands of authentic statements by Prophet Muhammad ﷺ are preserved alongside the Quran; Arabic linguists universally recognize two completely distinct literary architectures sustained cleanly across 23 years.\n\n3. Historical Precision Unknown in the 7th Century: The Quran accurately calls Egypt’s ruler “King” (Malik) in Yusuf’s era and “Pharaoh” (Fir‘awn) in Musa’s era—a historical distinction only rediscovered centuries later after deciphering Egyptian hieroglyphs.\n\n4. Self-Correcting Verses & Delayed Revelation: Verses like Surah ‘Abasa gently instruct the Prophet ﷺ, and during the painful slander against Lady Aishah he waited an entire month for revelation—inconceivable if he were composing verses himself.',
      'Le défi littéraire jamais relevé, la différence radicale entre le style du Coran et des Hadiths, la précision historique (Roi vs Pharaon) et l’attente de la révélation prouvent son origine divine.',
      'De onbeantwoorde literaire uitdaging, het stijlverschil met Hadith, historische precisie en openbaringsmomenten bewijzen goddelijke oorsprong.',
      'Die unerfüllte literarische Herausforderung, der Stilunterschied zu den Hadithen und historische Präzision beweisen den göttlichen Ursprung.',
      'Meydan okumanın karşılıksız kalması, hadis-Kur’an üslup farkı, Mısır tarihindeki Kral-Firavun ayrımı ve vahiy bekleme süreçleri Kur’an’ın vahiy olduğunu ispatlar.',
      'Tantangan sastra yang tak tertandingi, perbedaan gaya dengan hadis, ketepatan sejarah Raja vs Firaun, dan penantian wahyu membuktikan Al-Qur’an adalah wahyu Allah.',
      'La sfida letteraria irrisolta, la differenza stilistica dagli Hadith e la precisione storica attestano l’origine divina.'
    ),
    quranVerseAr: '﴿وَإِن كُنتُمْ فِي رَيْبٍ مِّمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ وَادْعُوا شُهَدَاءَكُم مِّن دُونِ اللَّهِ إِن كُنتُمْ صَادِقِينَ﴾',
    quranRef: loc8('سورة البقرة: ٢٣–٢٤', 'Surah Al-Baqarah 2:23–24', 'Sourate Al-Baqara 2:23–24', 'Soera Al-Baqarah 2:23–24', 'Sure Al-Baqara 2:23–24', 'Bakara Suresi 2:23–24', 'QS. Al-Baqarah 2:23–24', 'Sura Al-Baqarah 2:23–24'),
    quranMeaning: loc8(
      'إن كنتم في شك من أن القرآن وحي من الله، فهاتوا سورة واحدة تماثله في نظمه وهدايته، واستعينوا بمن شئتم، ولن تستطيعوا ذلك أبداً.',
      'If you are in doubt about what We have revealed to Our servant, then produce a single chapter like it and call your witnesses besides Allah, if you are truthful.',
      'Si vous doutez de ce que Nous avons révélé à Notre serviteur, produisez une seule sourate semblable.',
      'Als u twijfelt aan wat Wij hebben geopenbaard, breng dan één enkele soera eraan gelijk voort.',
      'Wenn ihr im Zweifel seid über das, was Wir herabgesandt haben, dann bringt eine einzige Sure gleicher Art hervor.',
      'Kulumuza indirdiğimizden şüphe ediyorsanız, benzeri bir tek sure getirin.',
      'Jika kamu ragu tentang apa yang Kami turunkan kepada hamba Kami, buatlah satu surah saja yang semisal dengannya.',
      'Se dubitate di ciò che abbiamo rivelato al Nostro servo, producete una sola sura simile.'
    ),
    scholarlyInsight: loc8(
      'أثبت الإمام الباقلاني والجرجاني والرافعي ود. محمد عبد الله دراز في «النبأ العظيم» أن النظم القرآني يجمع بين دقة المعنى وعذوبة الإيقاع وعمق التأثير النفسي على نحو ينقطع دونه طوق البشر.',
      'Al-Baqillani, Al-Jurjani, and Dr. Muhammad Abdullah Draz (in “The Eternal Message”) showed how Quranic composition fuses precision, cadence, and spiritual impact beyond human capacity.',
      'Al-Jurjani et Dr Draz démontrent l’architecture inimitable du Coran.',
      'Al-Jurjani en Dr. Draz tonen de onnavolgbare structuur van de Koran aan.',
      'Al-Dschurdschani und Dr. Draz belegen die unnachahmliche Struktur des Korans.',
      'Bâkıllânî, Cürcânî ve Dr. Dıraz, Kur’an nazmının insan gücünü aşan benzersiz yapısını ortaya koymuştur.',
      'Al-Jurjani dan Dr. Draz membuktikan susunan bahasa Al-Qur’an melampaui kemampuan manusia.',
      'Al-Jurjani e Dr. Draz dimostrano l’architettura inimitabile del Corano.'
    ),
    takeaway: loc8(
      'التحدي الذي عجز عنه فصحاء العرب، والتمايز التام عن الحديث النبوي، والدقة التاريخية المعجزة، تقطع بأن القرآن كلام الله.',
      'An unmet literary challenge, clear separation from Hadith, and stunning historical precision confirm the Quran as the Word of God.',
      'Le défi littéraire, la précision historique et le style unique confirment que le Coran est Parole de Dieu.',
      'De literaire uitdaging, historische precisie en unieke stijl bevestigen de Koran als Gods Woord.',
      'Literarische Herausforderung, historische Präzision und einzigartiger Stil bestätigen den Koran als Gottes Wort.',
      'Karşılıksız meydan okuma, hadisten üslup ayrımı ve tarihî doğruluk Kur’an’ın Allah kelamı olduğunu kesinleştirir.',
      'Tantangan sastra, perbedaan gaya dari hadis, dan ketepatan sejarah menegaskan Al-Qur’an adalah Kalam Allah.',
      'Sfida letteraria, precisione storica e stile unico confermano il Corano come Parola di Dio.'
    ),
    sourceAttribution: loc8(
      'د. محمد عبد الله دراز (النبأ العظيم) · الإمام عبد القاهر الجرجاني · الأزهر الشريف',
      'Dr. Muhammad Abdullah Draz (Al-Naba al-Azim) · Al-Jurjani · Al-Azhar',
      'Dr Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammed Abdullah Dıraz · Cürcânî · El-Ezher',
      'Dr. Muhammad Abdullah Draz · Al-Azhar',
      'Dr. Muhammad Abdullah Draz · Al-Azhar'
    ),
    keywordsAr: ['اعجاز القران', 'النبي الامي', 'تأليف القران', 'سورة من مثله', 'النبأ العظيم', 'الملك وفرعون'],
    keywordsEn: ['quran inimitability', 'ijaz', 'unlettered prophet', 'challenge of the quran', 'did muhammad write quran'],
  },
  {
    id: 'miracles-laws-of-nature',
    chapterId: 'cosmic-verses',
    order: 4,
    title: loc8(
      'المعجزات النبوية وقوانين الطبيعة: هل تخالف المعجزة العقل أم تُثبت سلطان واضع القانون؟',
      'Prophetic Miracles & Laws of Nature: Do Miracles Violate Reason or Confirm the Lawgiver?',
      'Miracles prophétiques et lois de la nature : contradiction ou souveraineté divine ?',
      'Profetische wonderen en natuurwetten: strijdig met de rede of teken van de Schepper?',
      'Prophetische Wunder und Naturgesetze: Widerspruch oder Beweis für den Gesetzgeber?',
      'Mucizeler ve Tabiat Kanunları: Mucize Akla Aykırı mıdır?',
      'Mukjizat Para Nabi & Hukum Alam: Bertentangan dengan Akal atau Bukti Kuasa Pencipta?',
      'Miracoli profetici e leggi della natura: contraddizione o sovranità del Creatore?'
    ),
    question: loc8(
      'يقول البعض: إن المعجزات مثل انشقاق البحر أو نجاة إبراهيم من النار تخالف قوانين الفيزياء، فكيف يصدقها الإنسان العلمي المعاصر؟',
      'Some ask: If miracles like the parting of the sea or Ibrahim’s safety in the fire break physical laws, how can a scientifically minded person accept them?',
      'Comment un esprit scientifique peut-il accepter des miracles qui dépassent les lois physiques habituelles ?',
      'Hoe kan iemand met een wetenschappelijke blik wonderen aanvaarden die natuurwetten doorbreken?',
      'Wie kann ein wissenschaftlich denkender Mensch Wunder akzeptieren, die Naturgesetze durchbrechen?',
      'Tabiat kanunlarını aşan mucizeleri modern bilimsel akıl nasıl kabul edebilir?',
      'Bagaimana pikiran ilmiah modern dapat menerima mukjizat yang melampaui hukum fisika biasa?',
      'Come può una mente scientifica accettare miracoli che superano le leggi fisiche?'
    ),
    doubtOrigin: loc8(
      'تقع الشبهة في الخلط بين «المستحيل العقلي» (كاجتماع النقيضين أو وجود مربع دائري) و«المستحيل العادي» (مخالفة العادة المألوفة في الطبيعة)؛ فالقانون الطبيعي وصفٌ لسنة الله المعتادة، وليس قيداً يكبّل الله!',
      'The confusion equates “logical impossibility” (like a square circle) with “customary rarity.” Natural laws describe how God habitually governs the universe—they are His design, not handcuffs binding Him.',
      'On confond l’impossible logique avec l’exception à la règle physique habituelle voulue par le Créateur.',
      'Men verwart logische onmogelijkheid met een uitzondering op de gebruikelijke natuurwet.',
      'Man verwechselt logische Unmöglichkeit mit einer Ausnahme von gewöhnlichen Naturgesetzen.',
      'Yanılgı, aklî imkânsızlık ile âdetullah olan fizik kanunlarına istisna getirmeyi karıştırmaktır.',
      'Kesalahan terletak pada menyamakan kemustahilan logika dengan pengecualian atas kebiasaan hukum alam.',
      'Si confonde l’impossibilità logica con un’eccezione alle leggi naturali abituali.'
    ),
    dialogueAnswer: loc8(
      'يفرّق علماء أصول الدين تفريقاً فلسفياً دقيقاً يحسم هذه القضية تماماً:\n\n١- «المعجزة لا تخالف العقل أبداً»: فالعقل يمنع المستحيل الذاتي كأن يكون الشيء موجوداً ومعدوماً معاً، وهذا لا تأتي به معجزة قط. أما النار فليست تحرق بذاتها جبراً على الله، وإنما تحرق بقدرة الله وإذنه الذي أودع فيها خاصية الإحراق؛ فإذا شاء واضع القانون أن يوقف الخاصية لحظةً لتأييد رسوله إبراهيم عليه السلام ﴿يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ﴾ فهذا كمالُ سلطانِ الصانع على صنعته!\n\n٢- «تشبيه المبرمج والنظام»: إذا كتب مهندس برمجيات برنامجاً دقيقاً يعمل بقواعد صارمة ملايين المرات، ثم أراد في لحظة استثنائية أن يفعّل أمراً خاصاً بصلاحية المالك؛ هل يُقال إنه خالف العقل أم إنه أثبت أنه صانع النظام؟ ولله المثل الأعلى.\n\n٣- «حكمة ندرة المعجزات»: جعل الله الأصل في الكون انتظام الأسباب ليبني الإنسان العلم والطب والعمران، وجعل المعجزة استثناءً نادراً على يد نبي صادق لتكون توقيعاً إلهياً يشهد بصدقه.',
      'Classical Sunni theology resolves this cleanly:\n\n1. Miracles Never Contradict Logic: Reason rejects logical contradictions (like existing and not existing simultaneously), and no miracle violates logic. Fire burns because Allah continually sustains that property; when the Author of physics briefly suspends it to protect Prophet Ibrahim (21:69), He exercises sovereignty over His own creation.\n\n2. The Systems Architect Analogy: When a software architect writes rules running millions of times consistently, then invokes an authorized override once, it doesn’t break logic—it proves who owns the system.\n\n3. Why Miracles Are Rare: Allah established stable natural laws so humanity can build science, medicine, and civilization, while reserving rare miracles for true prophets as an unmistakable divine signature.',
      'Un miracle ne contredit jamais la logique : celui qui a institué les lois physiques peut souverainement y introduire une exception pour authentifier un prophète.',
      'Een wonder is nooit onlogisch: de Schepper van de natuurwetten kan soeverein een uitzondering maken om een profeet te bevestigen.',
      'Ein Wunder widerspricht nie der Logik: Der Urheber der Naturgesetze kann souverän eine Ausnahme bewirken.',
      'Mucize akla aykırı değildir; tabiat kanunlarını koyan Yaratıcı, elçisini teyit etmek için kendi kanununda istisna yaratabilir.',
      'Mukjizat tidak menyalahi akal: Pembuat hukum alam berkuasa penuh mengecualikan kebiasaan alam untuk membuktikan kebenaran rasul-Nya.',
      'Un miracolo non viola la logica: l’Autore delle leggi naturali può sovranamente sospenderle per confermare un profeta.'
    ),
    quranVerseAr: '﴿إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ﴾',
    quranRef: loc8('سورة يس: ٨٢', 'Surah Ya-Sin 36:82', 'Sourate Yâ-Sîn 36:82', 'Soera Ja-Sien 36:82', 'Sure Ya-Sin 36:82', 'Yâsîn Suresi 36:82', 'QS. Yasin 36:82', 'Sura Ya-Sin 36:82'),
    quranMeaning: loc8(
      'إذا أراد الله سبحانه أمراً فإن قدرته المطلقة تنفذه فوراً من غير أن تعجزه الأسباب المألوفة.',
      'His command, when He intends anything, is simply to say to it, “Be,” and it is.',
      'Quand Il veut une chose, Son commandement consiste à dire : « Sois », et elle est.',
      'Wanneer Hij iets wil, is Zijn bevel slechts: “Wees”, en het is.',
      'Sein Befehl, wenn Er etwas will, ist nur, dass Er dazu spricht: „Sei!“, und es ist.',
      'O bir şeyin olmasını dilediğinde, ona yalnızca “Ol!” der ve o hemen oluverir.',
      'Sesungguhnya urusan-Nya apabila Dia menghendaki sesuatu hanyalah berkata kepadanya: “Jadilah!” maka terjadilah ia.',
      'Quando Egli vuole una cosa, il Suo ordine è soltanto dirle: “Sii”, ed essa è.'
    ),
    scholarlyInsight: loc8(
      'أوضح الإمام الغزالي في «تهافت الفلاسفة» أن الاقتران بين السبب والمسبّب عادةٌ إلهية مطردة وليست ضرورة عقلية تقهر الخالق، وبذلك يلتقي العلم التجريبي بالإيمان بالمعجزة في وئام تام.',
      'Imam Al-Ghazali established that physical cause-and-effect is Allah’s consistent custom rather than an independent force constraining Him—reconciling rigorous empirical science with prophetic miracles.',
      'L’imam Al-Ghazali montre que les lois naturelles sont la coutume régulière de Dieu, non une contrainte sur Lui.',
      'Imam Al-Ghazali toont dat natuurwetten Gods vaste gewoonte zijn en geen beperking voor Hem vormen.',
      'Imam Al-Ghazali erklärt, dass Naturgesetze Gottes beständige Ordnung sind, keine Fessel für Ihn.',
      'İmam Gazâlî, sebep-sonuç ilişkisinin ilahi bir âdet olduğunu, Yaratıcıyı sınırlandırmadığını ispatlamıştır.',
      'Imam Al-Ghazali menegaskan bahwa hukum sebab-akibat adalah sunnatullah yang tidak membelenggu kuasa Pencipta.',
      'L’Imam Al-Ghazali chiarisce che le leggi naturali sono la consuetudine divina, non un limite per Dio.'
    ),
    takeaway: loc8(
      'القانون الطبيعي صنعة الله، والمعجزة شهادةٌ نادرة تثبت أن واضع القانون فوق القانون وليس أسيراً له.',
      'Natural law is Allah’s design, and a miracle is His rare signature proving the Lawgiver stands above the law.',
      'La loi naturelle est l’œuvre de Dieu ; le miracle prouve que le Législateur domine Sa loi.',
      'Natuurwet is Gods ontwerp; een wonder bewijst dat de Wetgever boven de wet staat.',
      'Naturgesetze sind Gottes Ordnung; ein Wunder beweist, dass der Gesetzgeber über dem Gesetz steht.',
      'Tabiat kanunu Allah’ın eseridir; mucize, kanunu koyanın kanuna mahkûm olmadığını gösterir.',
      'Hukum alam adalah ciptaan Allah; mukjizat membuktikan Pembuat hukum berada di atas hukum-Nya.',
      'La legge naturale è opera di Dio; il miracolo attesta che il Legislatore è sopra la legge.'
    ),
    sourceAttribution: loc8(
      'الإمام أبو حامد الغزالي · الإمام الشعراوي (المعجزة) · الأزهر الشريف',
      'Imam Al-Ghazali · Imam Al-Shaarawi · Al-Azhar Al-Sharif',
      'Imam Al-Ghazali · Al-Azhar',
      'Imam Al-Ghazali · Al-Azhar',
      'Imam Al-Ghazali · Al-Azhar',
      'İmam Gazâlî · İmam Şa‘râvî · El-Ezher',
      'Imam Al-Ghazali · Al-Azhar',
      'Imam Al-Ghazali · Al-Azhar'
    ),
    keywordsAr: ['المعجزات', 'قوانين الطبيعة', 'الفيزياء', 'المستحيل العقلي', 'انشقاق البحر', 'نار ابراهيم'],
    keywordsEn: ['miracles', 'laws of nature', 'physics and miracles', 'supernatural', 'science and miracles'],
  },
  {
    id: 'shariah-mercy-justice-modern',
    chapterId: 'ethics-society',
    order: 4,
    title: loc8(
      'مقاصد الشريعة والعدل والرحمة: ردّ الشبهات حول قسوة التشريع الإسلامي والتشدد',
      'Maqasid al-Shariah (Mercy & Justice): Answering Misconceptions About Islamic Law',
      'Finalités de la Charia (Maqâsid) : miséricorde, justice et réponse aux stéréotypes',
      'Maqasid al-Shariah: barmhartigheid en rechtvaardigheid in de islamitische wetgeving',
      'Maqasid asch-Scharia: Barmherzigkeit und Gerechtigkeit im islamischen Recht',
      'Şeriatın Maksatları (Makâsıd): Rahmet, Adalet ve Katılık İddiasına Cevap',
      'Maqashid Syariah: Rahmat, Keadilan & Jawaban atas Tuduhan Kekerasan',
      'Maqasid della Sharia: misericordia, giustizia e risposta agli stereotipi'
    ),
    question: loc8(
      'يُصوّر البعض الشريعة الإسلامية بأنها منظومة عقوبات قاسية أو قيود متشددة ضد الحرية؛ فما حقيقة مقاصد الشريعة ومنهجها في العدل والرحمة؟',
      'Some portray Islamic law (Shariah) as harsh penalties or rigid restrictions. What are the true higher objectives (Maqasid) of Shariah regarding mercy, justice, and human dignity?',
      'Certains réduisent la Charia à des sanctions sévères. Quels sont en réalité ses grands objectifs de justice et de miséricorde ?',
      'Sommigen herleiden de Sharia tot strenge straffen. Wat zijn de ware doelen (Maqasid) van barmhartigheid en rechtvaardigheid?',
      'Manche reduzieren die Scharia auf strenge Strafen. Was sind ihre wahren Ziele von Barmherzigkeit und Gerechtigkeit?',
      'Bazıları Şeriatı yalnızca sert cezalar olarak sunuyor; İslam hukukunun rahmet ve adalet temelli maksatları nelerdir?',
      'Sebagian pihak menggambarkan Syariah secara keliru sebagai hukum yang keras. Apa hakikat Maqashid Syariah dalam rahmat dan keadilan?',
      'Alcuni riducono la Sharia a pene severe. Quali sono in realtà i suoi obiettivi di misericordia e giustizia?'
    ),
    doubtOrigin: loc8(
      'تنشأ الشبهة من اجتزاء أحكام العقوبات الرادعة خارج سياقها القضائي الصارم، وتجاهل أن أكثر من ٩٥٪ من الشريعة عبادات وأخلاق ومعاملات وتكافل وحماية للأسرة والفقراء وحقوق الإنسان.',
      'This misconception isolates deterrent penal rulings from their stringent judicial safeguards, ignoring that over 95% of Shariah consists of worship, ethics, family care, social welfare, and human rights.',
      'Ce malentendu isole quelques sanctions rares en ignorant que plus de 95 % de la Charia porte sur l’éthique, la famille et la solidarité.',
      'Dit misverstand isoleert zeldzame straffen en negeert dat ruim 95% van de Sharia gaat over ethiek, gezin en zorg.',
      'Dieses Missverständnis isoliert seltene Strafen und ignoriert, dass über 95 % der Scharia Ethik, Familie und Fürsorge betreffen.',
      'Bu yanılgı, hukukun %95’inden fazlasını oluşturan merhamet, ahlak ve sosyal adaleti görmezden gelip istisnai cezaları bağlamından koparmaktır.',
      'Kesalahpahaman ini memisahkan hukum pidana dari syarat peradilannya yang sangat ketat dan mengabaikan lebih dari 95% syariah yang berisi rahmat, akhlak, dan keadilan sosial.',
      'Questo equivoco isola rare sanzioni ignorando che oltre il 95% della Sharia riguarda etica, famiglia e solidarietà.'
    ),
    dialogueAnswer: loc8(
      'أجمع أئمة الأصول كالإمام الشاطبي والإمام العز بن عبد السلام والإمام ابن القيم على أن الشريعة الإسلامية «عدلٌ كلها، ورحمةٌ كلها، ومصالحُ كلها، وحكمةٌ كلها»، وأنها جاءت لحفظ «الضرورات الخمس» لكل إنسان: حفظ الدين، وحفظ النفس، وحفظ العقل، وحفظ النسل والأسرة، وحفظ المال.\n\n١- «الأصل في الشريعة اليسر ورفع الحرج»: ﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾؛ ولذلك شُرعت الرخص للمريض والمسافر والمضطر، وقُررت قاعدة «المشقة تجلب التيسير».\n\n٢- «درء العقوبات بالشبهات»: حتى في الجانب الجنائي، أرست الشريعة أرقى ضمانة قضائية في التاريخ البشري: «ادرؤوا الحدود بالشبهات»؛ فلا تُقام عقوبة إلا بعد قضاء عادل وشروط إثبات بالغة التشدد، ومعالجة أسباب الفقر والحاجة أولاً (كما أوقف عمر بن الخطاب حد السرقة عام المجاعة!).\n\n٣- «التمييز بين الشريعة وتصرفات المتطرفين»: لا يُحكم على الطب بأخطاء منتحلي الطب، ولا على الشريعة بتجاوزات الغلاة؛ فالشريعة تحرم قتل البريء والغدر والاعتداء وتوجب البر والقسط مع الناس جميعاً.',
      'Great jurists like Al-Shatibi, Al-‘Izz ibn Abd al-Salam, and Ibn al-Qayyim affirmed unanimously that Shariah is “entirely justice, entirely mercy, entirely wisdom, and entirely public welfare,” built to protect five universal human essentials: Faith, Life, Intellect, Family, and Property.\n\n1. Ease Over Hardship: “Allah intends ease for you and does not intend hardship” (2:185)—leading to concessions for the ill, travelers, and those in need.\n\n2. Judicial Safeguards & Compassion: Prophetic justice established “ward off penalties wherever the slightest doubt exists,” requiring impartial courts, strict proof, and social justice first (just as Caliph Umar suspended theft penalties during famine).\n\n3. Never Judge Law by Extremists: Just as medicine is not judged by impostors, Shariah forbids harming innocents or coercion and commands fairness and kindness toward all humanity.',
      'Al-Shatibi et les grands juristes résument la Charia par la préservation de 5 biens universels : foi, vie, raison, famille et biens, fondée sur la facilité et l’équité.',
      'De Maqasid beschermen vijf universele waarden: geloof, leven, verstand, gezin en bezit, met barmhartigheid en rechtvaardigheid als kern.',
      'Die Maqasid schützen fünf universelle Güter: Glaube, Leben, Vernunft, Familie und Eigentum—gegründet auf Barmherzigkeit.',
      'Şâtıbî’nin belirlediği Makâsıd beş temel değeri korur: din, can, akıl, nesil ve mal; esası kolaylık, adalet ve merhamettir.',
      'Maqashid Syariah melindungi lima hal pokok: agama, jiwa, akal, keturunan, dan harta—berlandaskan kemudahan, keadilan, dan rahmat.',
      'I Maqasid tutelano cinque beni universali: fede, vita, intelletto, famiglia e proprietà, su basi di misericordia e giustizia.'
    ),
    quranVerseAr: '﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾',
    quranRef: loc8('سورة الأنبياء: ١٠٧', 'Surah Al-Anbiya 21:107', 'Sourate Al-Anbiyâ 21:107', 'Soera Al-Anbiya 21:107', 'Sure Al-Anbiya 21:107', 'Enbiyâ Suresi 21:107', 'QS. Al-Anbiya 21:107', 'Sura Al-Anbiya 21:107'),
    quranMeaning: loc8(
      'لم نبعثك يا محمد بهذه الرسالة والشريعة إلا رحمةً شاملةً للناس والعالمين كافة.',
      'And We have not sent you [O Muhammad] except as a mercy to all the worlds.',
      'Et Nous ne t’avons envoyé qu’en miséricorde pour l’univers.',
      'En Wij hebben u slechts gezonden als een barmhartigheid voor alle werelden.',
      'Und Wir haben dich nur als Barmherzigkeit für alle Welten gesandt.',
      'Seni ancak âlemlere rahmet olarak gönderdik.',
      'Dan tidaklah Kami mengutus engkau (Muhammad) melainkan sebagai rahmat bagi seluruh alam.',
      'Non ti abbiamo inviato se non come misericordia per tutti i mondi.'
    ),
    scholarlyInsight: loc8(
      'قرّر الإمام الشاطبي في «الموافقات» والإمام الأكبر أحمد الطيب أن كل فهم يُفضي إلى الظلم أو القسوة أو التطرف فهو فهمٌ خاطئ منحرف عن مقصود الشريعة التي مدارها الرحمة وجلب المصالح.',
      'Imam Al-Shatibi and Grand Imam Ahmed Al-Tayeb emphasize that any interpretation producing cruelty or injustice contradicts the very essence of Shariah, whose purpose is mercy and human flourishing.',
      'Toute lecture produisant injustice ou dureté trahit l’esprit même de la Charia.',
      'Elke interpretatie die tot hardheid of onrecht leidt, is in strijd met de geest van de Sharia.',
      'Jede Auslegung, die zu Härte oder Unrecht führt, widerspricht dem Geist der Scharia.',
      'Zulme ve katılığa yol açan her yorum, rahmet temelli Şeriatın ruhuna aykırıdır.',
      'Setiap pemahaman yang melahirkan kekejaman bertentangan dengan ruh Maqashid Syariah yang penuh rahmat.',
      'Ogni lettura che genera durezza o ingiustizia tradisce lo spirito della Sharia.'
    ),
    takeaway: loc8(
      'الشريعة الإسلامية رحمة وعدل وحفظ للضرورات الخمس، وشتان بين سماحة التشريع وتجاوزات الغلاة.',
      'Islamic Shariah is built on mercy, justice, and safeguarding human essentials—worlds apart from extremist distortions.',
      'La Charia vise miséricorde, justice et protection de la dignité humaine.',
      'De Sharia staat voor barmhartigheid, rechtvaardigheid en menselijke waardigheid.',
      'Die Scharia steht für Barmherzigkeit, Gerechtigkeit und Menschenwürde.',
      'İslam şeriatı rahmet, adalet ve beş temel hakkın korunmasıdır; aşırılıktan tamamen uzaktır.',
      'Syariah Islam adalah rahmat, keadilan, dan perlindungan martabat manusia—jauh dari ekstremisme.',
      'La Sharia è misericordia, giustizia e tutela della dignità umana.'
    ),
    sourceAttribution: loc8(
      'الإمام الشاطبي (الموافقات) · دار الإفتاء المصرية · الأزهر الشريف',
      'Imam Al-Shatibi (Al-Muwafaqat) · Dar al-Ifta al-Misriyyah · Al-Azhar',
      'Imam Al-Shatibi · Dar al-Ifta · Al-Azhar',
      'Imam Al-Shatibi · Dar al-Ifta · Al-Azhar',
      'Imam Al-Shatibi · Dar al-Ifta · Al-Azhar',
      'İmam Şâtıbî · Mısır Fetva Kurumu · El-Ezher',
      'Imam Asy-Syathibi · Dar al-Ifta · Al-Azhar',
      'Imam Al-Shatibi · Dar al-Ifta · Al-Azhar'
    ),
    keywordsAr: ['الشريعة', 'مقاصد الشريعة', 'الحدود', 'الرحمة', 'العدل', 'التشدد', 'الضرورات الخمس'],
    keywordsEn: ['shariah', 'maqasid', 'islamic law', 'mercy in islam', 'hudud', 'justice'],
  },
];

export const YAQEEN_CONTEMPORARY_DEEP_MODULES: Record<string, YaqeenDeepModule> = {
  'tawheed-oneness-proof': {
    deepSections: [
      {
        headingAr: '١. دليل التمانع العقلي بأسلوب مبسط',
        headingEn: '1. The Proof of Mutual Prevention Simplified',
        bodyAr:
          'الألوهية تعني كمال القدرة واستقلال الإرادة؛ وإذا وُجد إلهان فرضيّاً فلا بد عقلاً من إمكان اختلافهما. فلو أراد أحدهما حياة إنسان وأراد الآخر موته في اللحظة نفسها، لاستحال تنفيذ الإرادتين معاً، ولثبت عجز أحدهما أو كليهما، والعاجز لا يستحق الألوهية.',
        bodyEn:
          'Divinity requires absolute sovereignty. If two hypothetical deities willed contradictory outcomes for the same event, both wills could not simultaneously prevail—exposing impotence in at least one, disproving dual divinity.',
      },
      {
        headingAr: '٢. شهادة الفيزياء الحديثة بوحدة القوانين',
        headingEn: '2. Modern Physics & Unified Cosmic Laws',
        bodyAr:
          'الثوابت الفيزيائية وقوانين الجاذبية والضوء والكيمياء في أبعد مجرة رصدها تلسكوب جيمس ويب هي عين القوانين التي تعمل على كوكب الأرض؛ وهذا التناغم الشامل يقطع بأن الكون مملكة واحدة لملك واحد.',
        bodyEn:
          'The same physical constants and laws of gravity and light operate both on Earth and in the most distant galaxies observed—reflecting one cohesive kingdom under One Sovereign Creator.',
      },
    ],
    subObjections: [
      {
        qAr: 'ألا يمكن أن تتوزع الآلهة الاختصاصات — إله للسماء وإله للأرض؟',
        aAr: 'توزيع الاختصاص يعني أن كل واحد منهما عاجز خارج حدود اختصاصه ومحتاج لغيره في تمام تدبير الكون، بينما الأرض والسماء مترابطتان فيزيائياً بالكامل (الجاذبية والشمس والمناخ)، فلو اختص كل منهما بجزء لفسد الترابط ولثبت نقص كل منهما!',
        qEn: 'Couldn’t separate deities divide domains—one over heaven, another over earth?',
        aEn: 'Dividing jurisdiction implies limitation and mutual dependency; yet heaven and earth are physically interwoven by gravity, sunlight, and universal constants, making partitioned sovereignty incoherent.',
      },
    ],
    hadithProof: {
      textAr: '«أصدق كلمة قالها الشاعر كلمة لبيد: ألا كل شيء ما خلا الله باطل»',
      refAr: 'صحيح البخاري (٣٨٤١) وصحيح مسلم (٢٢٥٦)',
      textEn: '“The truest poetic line ever spoken is that of Labid: Surely everything besides Allah is transient.”',
      refEn: 'Sahih al-Bukhari (3841) & Sahih Muslim (2256)',
    },
    recommendedScholarId: 'shaarawi',
    recommendedScholarLabelAr: 'الإمام محمد متولي الشعراوي — براهين التوحيد والفطرة',
    recommendedScholarLabelEn: 'Imam Al-Shaarawi — Proofs of Tawheed & Fitrah',
  },
  'fitrah-morality-consciousness': {
    deepSections: [
      {
        headingAr: '١. معضلة الوعي الصعبة (The Hard Problem of Consciousness)',
        headingEn: '1. The Hard Problem of Consciousness',
        bodyAr:
          'يعترف كبار فلاسفة العقل المعاصرين بأن وصف الإشارات العصبية في الدماغ لا يفسر أبداً كيف ولماذا نشعر بـ«الذات» والرحمة والألم والجمال؛ فالوعي حقيقة غير مادية تشهد بوجود روح ونفخة ربانية.',
        bodyEn:
          'Contemporary philosophers of mind acknowledge that mapping neurons never explains subjective inner awareness, love, or meaning—pointing beyond blind physicalism.',
      },
      {
        headingAr: '٢. لماذا ينهار الأساس الأخلاقي في المادية الصرفة؟',
        headingEn: '2. Why Pure Materialism Erodes Objective Morality',
        bodyAr:
          'في عالم مادي بلا إله ولا حساب، لا يوجد معيار موضوعي يُلزم القوي برحمة الضعيف؛ أما الإيمان بالله العدل الرحيم فيجعل الكرامة الإنسانية حقاً مقدساً ثابتاً لا يتغير بتغير الأهواء.',
        bodyEn:
          'Without a Just Creator, moral duties shrink to personal preference or social power; faith in Allah grounds human dignity as an inviolable universal truth.',
      },
    ],
    subObjections: [
      {
        qAr: 'ألا يوجد غير متدينين يتحلون بأخلاق حسنة؟',
        aAr: 'بلى بالتأكيد! والقرآن يفسّر ذلك بوضوح: لأن الله فطر كل إنسان على محبة الخير والعدل. الفرق هو في «التفسير والتأسيس»: المؤمن لديه تفسير منطقي متماسك لمصدر هذه القيمة الأخلاقية ووجوبها، بينما الفلسفة المادية تعجز عن تأسيسها نظرياً!',
        qEn: 'Aren’t many non-religious people morally upright?',
        aEn: 'Yes—because Allah embedded Fitrah (moral conscience) in every human! The debate is not whether people can act kindly, but whether blind materialism can logically ground objective moral duty.',
      },
    ],
    hadithProof: {
      textAr: '«كل مولود يولد على الفطرة»',
      refAr: 'صحيح البخاري (١٣٨٥) وصحيح مسلم (٢٦٥٨)',
      textEn: '“Every child is born upon Fitrah (natural inclination toward truth and goodness).”',
      refEn: 'Sahih al-Bukhari (1385) & Sahih Muslim (2658)',
    },
    recommendedScholarId: 'abu-hamid-ghazali',
    recommendedScholarLabelAr: 'الإمام أبو حامد الغزالي — حقيقة النفس والعقل واليقين',
    recommendedScholarLabelEn: 'Imam Al-Ghazali — Soul, Intellect & Certainty',
  },
  'quran-inimitability-unlettered': {
    deepSections: [
      {
        headingAr: '١. شهادة الفارق الدقيق بين «الملك» و«فرعون»',
        headingEn: '1. The Historical Distinction Between “King” and “Pharaoh”',
        bodyAr:
          'في قصة يوسف عليه السلام (عصر الهكسوس قبل الأسرة الثامنة عشرة) لم يستخدم القرآن لقب «فرعون» ولو مرة واحدة بل قال «الملك»، بينما في قصة موسى عليه السلام (عصر الدولة الحديثة) استخدم لقب «فرعون»؛ ولم يكن أحد في القرن السابع الميلادي يعرف هذا التفريق الذي أثبتته الحفريات بعد أكثر من ألف عام!',
        bodyEn:
          'In Prophet Yusuf’s story the Quran consistently titles Egypt’s ruler “King” (Malik), whereas in Prophet Musa’s later era it uses “Pharaoh” (Fir‘awn)—matching modern Egyptology unknown in 7th-century Arabia.',
      },
      {
        headingAr: '٢. التوازن العجيب عبر ٢٣ عاماً من النزول المفرق',
        headingEn: '2. Seamless Cohesion Across 23 Years of Live Revelation',
        bodyAr:
          'نزل القرآن منجّماً في مواقف متباينة من السلم والحرب والشدة والرخاء، ولم يُمحَ منه حرف ليُعاد تحريره، ومع ذلك خرج بناءً محكماً متماسكاً لا تناقض فيه ولا تفاوت في قوة البيان.',
        bodyEn:
          'Revealed orally over 23 years across hardship and triumph without drafts or revisions, the Quran remains utterly coherent in doctrine, rhythm, and eloquence.',
      },
    ],
    subObjections: [
      {
        qAr: 'لماذا لا تكون بلاغة القرآن مجرد عبقرية أدبية نادرة؟',
        aAr: 'العبقرية الأدبية تمرّ بمراحل تدريب وتصحيح، وتظهر بوضوح في كلام صاحبها اليومي؛ بينما النبي ﷺ لم يقل بيت شعر قط، ولم يعرف الكتابة، وبقي أسلوبه في الحديث النبوي مغايراً تماماً لأسلوب القرآن من أول يوم إلى آخر يوم!',
        qEn: 'Why couldn’t the Quran simply be rare literary genius?',
        aEn: 'Literary genius develops through drafts and shows in the author’s everyday speech; Prophet Muhammad ﷺ never practiced poetry, was unlettered, and his preserved Hadith style remained wholly distinct from Quranic style across 23 years.',
      },
    ],
    recommendedScholarId: 'shaarawi',
    recommendedScholarLabelAr: 'الإمام الشعراوي — معجزة القرآن الكريم وتدبر بيانه',
    recommendedScholarLabelEn: 'Imam Al-Shaarawi — Miracle & Eloquence of the Quran',
  },
  'miracles-laws-of-nature': {
    deepSections: [
      {
        headingAr: '١. الفرق الجوهري بين العقل والعادة',
        headingEn: '1. Reason vs. Customary Habit',
        bodyAr:
          'المعجزة خرقٌ للعادة لا للعقل؛ فالقانون العلمي يرصد ما يحدث عادةً حين لا يتدخل فاعل خارجي. أما إذا أراد خالق الكون إظهار آية لصدق نبي فهذا ممكنٌ عقلاً ولا يصادم أصول العلم التجريبي.',
        bodyEn:
          'Scientific laws describe regularities within a closed system; an authorized act by the Creator outside the system never violates logical principles.',
      },
    ],
    subObjections: [
      {
        qAr: 'لماذا لم تعد المعجزات الحسية تتكرر اليوم؟',
        aAr: 'لأن الرسالة الخاتمة جاءت بمعجزة خالدة عقلية وعلمية وبيانية باقية لكل جيل حتى قيام الساعة، وهي «القرآن الكريم»، بخلاف المعجزات الحسية المؤقتة التي كانت خاصة بمن شهدها.',
        qEn: 'Why don’t physical prophetic miracles keep happening today?',
        aEn: 'Because the final message brought a permanent, accessible intellectual and spiritual miracle for every era—the Noble Quran—unlike localized sensory signs witnessed by one generation.',
      },
    ],
    recommendedScholarId: 'abu-hamid-ghazali',
    recommendedScholarLabelAr: 'الإمام الغزالي — السببية والمعجزة بين العقل والشرع',
    recommendedScholarLabelEn: 'Imam Al-Ghazali — Causality & Miracles',
  },
  'shariah-mercy-justice-modern': {
    deepSections: [
      {
        headingAr: '١. الكليات الخمس التي تحمي كرامة كل إنسان',
        headingEn: '1. The Five Universal Protections',
        bodyAr:
          'حدّد فقهاء الأصول خمسة مقاصد كبرى تحرس المجتمع: حفظ الدين وحرية التدين، وحفظ النفس من الاعتداء، وحفظ العقل من المخدرات والتغييب، وحفظ الأسرة والنسل، وحفظ المال والعدالة الاقتصادية.',
        bodyEn:
          'Classical legal theory codifies five universal protections: Faith, Life, Intellect, Family, and Property—serving the dignity of every citizen.',
      },
      {
        headingAr: '٢. الرحمة والعدل مع المسلم وغير المسلم',
        headingEn: '2. Justice & Kindness Toward All People',
        bodyAr:
          'أرسى القرآن قاعدة التعامل الإنساني العام: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾، فجمع بين البرّ (الإحسان الفائض) والقسط (العدل الكامل).',
        bodyEn:
          'Quran 60:8 commands both Birr (active kindness) and Qist (scrupulous justice) toward all peaceful people regardless of faith.',
      },
    ],
    subObjections: [
      {
        qAr: 'كيف نوفق بين العقوبات الرادعة والرحمة؟',
        aAr: 'الرحمة الحقيقية تشمل حماية الضحية والمجتمع البريء أيضاً! ومع ذلك أحاطت الشريعة العقوبات الكبرى بشروط إثبات شبه مستحيلة وقاعدة «ادرؤوا الحدود بالشبهات» ليكون الردع للوقاية لا للانتقام.',
        qEn: 'How do deterrent penalties reconcile with mercy?',
        aEn: 'True mercy protects innocent victims and society too—yet Islamic jurisprudence surrounds severe penalties with extraordinarily strict evidentiary barriers and “suspend penalties upon any doubt” so deterrence prevents harm rather than seeking cruelty.',
      },
    ],
    hadithProof: {
      textAr: '«الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ»',
      refAr: 'سنن الترمذي (١٩٢٤) وسنن أبي داود (٤٩٤١) — صحيح',
      textEn: '“The merciful are shown mercy by the Most Merciful. Show mercy to those on earth, and the One above the heavens will show mercy to you.”',
      refEn: 'Jami at-Tirmidhi (1924) & Sunan Abi Dawud (4941)',
    },
    recommendedScholarId: 'ahmed-el-tayeb',
    recommendedScholarLabelAr: 'الإمام الأكبر أحمد الطيب — مقاصد الشريعة والرحمة الإنسانية',
    recommendedScholarLabelEn: 'Grand Imam Ahmed Al-Tayeb — Mercy & Higher Objectives of Shariah',
  },
};

/**
 * Generates the standardized 5-part Official Doubt & Answer Dossier Card
 * (بطاقة الشبهة والجواب الحاسم) for ANY Yaqeen article in the active locale.
 */
export function getYaqeenDoubtCard(
  article: YaqeenArticle,
  locale: AppLocale
): YaqeenDoubtDossierCard {
  const loc = locale in article.title ? locale : 'en';
  const rawDialogue = article.dialogueAnswer[loc] || article.dialogueAnswer.en;
  const firstParagraph = rawDialogue.split('\n\n')[0] || rawDialogue;
  const conciseRational =
    firstParagraph.length > 320 ? `${firstParagraph.slice(0, 317).trim()}...` : firstParagraph;

  return {
    question: article.question[loc] || article.question.en,
    fallacyOrigin: article.doubtOrigin[loc] || article.doubtOrigin.en,
    rationalProof: conciseRational,
    scripturalProof: `${article.quranVerseAr} — ${article.quranRef[loc] || article.quranRef.en}`,
    certaintyAnchor: article.takeaway[loc] || article.takeaway.en,
  };
}

/**
 * 12-Question Interactive Yaqeen Mastery & Calm Dialogue Quiz
 */
export const YAQEEN_MASTERY_QUIZ: YaqeenQuizQuestion[] = [
  {
    id: 'q-causality',
    categoryAr: 'براهين وجود الله',
    categoryEn: 'Existence of God',
    questionAr: 'ما المبدأ العقلي الذي تقرره آية ﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ﴾ في سورة الطور؟',
    questionEn: 'What logical principle is established by Surah At-Tur (52:35): “Were they created by nothing, or were they the creators of themselves?”',
    optionsAr: [
      'استحالة نشوء الحادث من العدم المحض أو خلقه لنفسه، ووجوب وجود خالق أزلي واجب الوجود',
      'أن القوانين الفيزيائية تخلق المادة من العدم تلقائياً',
      'أن الكون أزلي لا بداية له ولا نهاية',
    ],
    optionsEn: [
      'Nothing contingent can arise from absolute nothingness or create itself—necessitating an Eternal Creator',
      'Physical equations spontaneously generate matter out of nothing',
      'The physical universe has no beginning in time',
    ],
    correctIndex: 0,
    explanationAr:
      'الآية تحصر الاحتمالات العقلية بدقة: إما الخلق من عدم محض (مستحيل)، أو خلق الشيء لنفسه (مستحيل)، فلا يبقى إلا وجود خالق أزلي حكيم.',
    explanationEn:
      'The verse eliminates the two logical absurdities—arising from absolute nothingness or self-creation—leaving an Eternal Wise Creator as the sole rational conclusion.',
    relatedArticleId: 'cosmos-causality',
  },
  {
    id: 'q-tawheed',
    categoryAr: 'برهان التوحيد',
    categoryEn: 'Divine Oneness',
    questionAr: 'ما اسم البرهان العقلي المستنبط من قوله تعالى ﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾؟',
    questionEn: 'What is the classical name of the proof drawn from Surah Al-Anbiya (21:22): “Had there been gods besides Allah, both heavens and earth would have been ruined”?',
    optionsAr: [
      'دليل التمانع (استحالة اجتماع إرادتين مطلقتين متعارضتين)',
      'دليل الصدفة الكونية',
      'دليل العادة والتكرار',
    ],
    optionsEn: [
      'The Proof of Mutual Prevention (Dalil al-Tamanu‘)',
      'The Cosmic Coincidence Hypothesis',
      'The Argument from Habit',
    ],
    correctIndex: 0,
    explanationAr:
      'دليل التمانع يثبت أن افتراض إلهين مطلقي القدرة يؤدي عقلاً إلى التناقض والعجز؛ كما تشهد وحدة القوانين الكونية بوحدانية الخالق.',
    explanationEn:
      'Dalil al-Tamanu‘ proves that rival absolute wills lead to contradiction and impotence, while unified cosmic laws point to One Creator.',
    relatedArticleId: 'tawheed-oneness-proof',
  },
  {
    id: 'q-qadar',
    categoryAr: 'القدر وحرية الإرادة',
    categoryEn: 'Qadar & Free Will',
    questionAr: 'ما أصل المغالطة في قول البعض: «بما أن الله يعلم مسبقاً أفعالي فأنا مجبور عليها»؟',
    questionEn: 'What is the logical flaw in claiming “Because God knows my choices beforehand, I am forced to make them”?',
    optionsAr: [
      'الخلط بين «العلم الكاشف» و«الجبر القاهر»؛ فالعلم يصف اختيارك الحر ولا يُجبرك عليه',
      'الاعتقاد بأن الإنسان لا يملك أي عقل أو تفكير',
      'إنكار وجود اللوح المحفوظ',
    ],
    optionsEn: [
      'Confusing descriptive foreknowledge with coercion—knowing a free choice never forces it',
      'Denying that humans have intellect',
      'Assuming time applies to the Creator',
    ],
    correctIndex: 0,
    explanationAr:
      'علم الله الأزلي صفة كشف وإحاطة لا إكراه؛ كالمعلم الخبير الذي يعلم مسبقاً نجاح المجتهد دون أن يجبره على الاجتهاد.',
    explanationEn:
      'Divine foreknowledge illuminates without forcing—just as a teacher predicting an exam outcome does not compel the student’s effort.',
    relatedArticleId: 'free-will-and-qadar',
  },
  {
    id: 'q-evil',
    categoryAr: 'مشكلة الشر والابتلاء',
    categoryEn: 'Wisdom of Trials',
    questionAr: 'كيف يُجيب التصور الإسلامي على تساؤل: «لماذا يوجد ألم وابتلاء في الدنيا مع رحمة الله»؟',
    questionEn: 'How does the Islamic worldview answer the question of suffering and trials alongside God’s mercy?',
    optionsAr: [
      'الدنيا دار امتحان مؤقتة تبرز فيها حرية الإرادة والرحمة والعدل، والجزاء الكامل والعوض الأبدي في الآخرة',
      'الألم يعني أن الله لا يتدخل في شؤون الكون',
      'الابتلاء عقوبة دائمة لكل من يُبتلى',
    ],
    optionsEn: [
      'This life is a temporary arena of moral freedom and growth, followed by eternal justice and compensation in the Hereafter',
      'Suffering implies God does not govern the universe',
      'Every trial is strictly a punishment',
    ],
    correctIndex: 0,
    explanationAr:
      'بدون الإيمان بالآخرة يبدو الألم بلا معنى، أما في الرؤية الإسلامية فالدنيا معبر ابتلاء تتجلى فيه الشجاعة والتكافل والصبر، ويوفي الله الصابرين أجرهم بغير حساب.',
    explanationEn:
      'Viewed alongside the eternal Hereafter, temporary trials cultivate compassion, courage, and moral choice while every hardship is justly compensated.',
    relatedArticleId: 'wisdom-of-trials',
  },
  {
    id: 'q-fitrah',
    categoryAr: 'الفطرة والأخلاق',
    categoryEn: 'Fitrah & Morality',
    questionAr: 'لماذا يعجز الإلحاد المادي الصرف عن تفسير «الأخلاق الموضوعية» مثل قبح الظلم وحسن العدل؟',
    questionEn: 'Why does strict materialism fail to ground objective moral values like justice and compassion?',
    optionsAr: [
      'لأن الذرات الصماء والبقاء للأقوى لا تؤسس التزاماً أخلاقياً موضوعياً يعلو على القوة والهوى',
      'لأن الماديين لا يدرسون الفيزياء',
      'لأن الأخلاق تتغير كل يوم بلا استثناء',
    ],
    optionsEn: [
      'Blind atoms and “survival of the fittest” cannot generate binding moral duties that protect the vulnerable',
      'Because materialists reject empirical science',
      'Because humans have no emotions',
    ],
    correctIndex: 0,
    explanationAr:
      'الضمير الحي وإدراك أن الظلم قبيح في ذاته شاهد داخلي فطري على وجود خالق حكيم عادل أودع فينا الفطرة.',
    explanationEn:
      'Living conscience and objective moral duties point directly to a Wise, Just Creator who implanted Fitrah in humanity.',
    relatedArticleId: 'fitrah-morality-consciousness',
  },
  {
    id: 'q-quran-ijaz',
    categoryAr: 'إعجاز القرآن الكريم',
    categoryEn: 'Quranic Inimitability',
    questionAr: 'ما الدلالة التاريخية الدقيقة التي ميّز بها القرآن بين قصة يوسف عليه السلام وقصة موسى عليه السلام؟',
    questionEn: 'What striking historical precision does the Quran maintain between Prophet Yusuf’s era and Prophet Musa’s era in Egypt?',
    optionsAr: [
      'استخدم لقب «الملك» في عهد يوسف، ولقب «فرعون» في عهد موسى، وهو ما أكدته علوم المصريات بعد قرون',
      'استخدم لقب «فرعون» في القصتين معاً',
      'لم يذكر أي لقب لحكام مصر',
    ],
    optionsEn: [
      'It calls Egypt’s ruler “King” (Malik) in Yusuf’s era and “Pharaoh” (Fir‘awn) in Musa’s era—matching modern Egyptology',
      'It calls both rulers “Pharaoh”',
      'It omits royal titles entirely',
    ],
    correctIndex: 0,
    explanationAr:
      'لم يكن أحد في القرن السابع الميلادي يعرف هذا التفريق التاريخي الدقيق حتى فُكّت رموز الهيروغليفية بعد أكثر من ألف عام!',
    explanationEn:
      'This historical distinction was unknown in 7th-century Arabia and only verified over a millennium later after deciphering hieroglyphs.',
    relatedArticleId: 'quran-inimitability-unlettered',
  },
  {
    id: 'q-quran-preservation',
    categoryAr: 'حفظ القرآن الكريم',
    categoryEn: 'Quran Preservation',
    questionAr: 'كيف حُفظ القرآن الكريم عبر أكثر من ١٤٠٠ عام دون تحريف؟',
    questionEn: 'How has the Noble Quran been preserved without alteration for over 1,400 years?',
    optionsAr: [
      'بالجمع المزدوج بين «التواتر الشفهي» في صدور ملايين الحفاظ و«التوثيق الكتابي» منذ عهد النبي ﷺ والمصحف العثماني',
      'بالاعتماد على مخطوطة واحدة مخفية فقط',
      'بنقله بالمعنى دون الحروف',
    ],
    optionsEn: [
      'Through dual mass oral transmission (Tawatur) across millions of memorizers paired with continuous written manuscripts from the Prophet’s ﷺ era',
      'Through a single hidden manuscript',
      'By paraphrasing meanings without keeping exact wording',
    ],
    correctIndex: 0,
    explanationAr:
      'تلاقي الحفظ الصدري المتواتر مع الكتابة المبكرة والمخطوطات القديمة كـ«مخطوطة برمنغهام» جعل حفظ القرآن ظاهرة فريدة في تاريخ البشرية.',
    explanationEn:
      'The dual lock of mass oral memorization and early written manuscripts like the Birmingham folio makes Quranic preservation unmatched in history.',
    relatedArticleId: 'quran-preservation-proof',
  },
  {
    id: 'q-sunnah',
    categoryAr: 'توثيق السنة النبوية',
    categoryEn: 'Sunnah Authentication',
    questionAr: 'كيف يردّ العلم التاريخي على شبهة أن «الحديث النبوي لم يُكتب إلا بعد مائتي عام»؟',
    questionEn: 'How does historical scholarship refute the claim that Hadith was not written until 200 years after the Prophet ﷺ?',
    optionsAr: [
      'ثبت وجود صحف مكتوبة في حياة النبي ﷺ كصحيفة عبد الله بن عمرو وصحيفة همام بن منبه، مع منهج علم الإسناد والجرح والتعديل',
      'لم تكن الكتابة معروفة عند العرب أصلاً',
      'اعتمدت السنة على الروايات المجهولة',
    ],
    optionsEn: [
      'Written collections existed in the Prophet’s ﷺ lifetime (like Sahifah of Abdullah ibn Amr & Hammam ibn Munabbih), reinforced by strict Isnad verification',
      'Writing did not exist in Arabia',
      'Scholars accepted anonymous reports',
    ],
    correctIndex: 0,
    explanationAr:
      'التدوين المبكر بدأ في زمن الصحابة، ثم جاءت دواوين القرن الثالث كالبخاري ومسلم لفرز الصحيح بأدق منهج توثيق نقدي عرفته البشرية.',
    explanationEn:
      'Early written Sahifahs existed among the Companions, and later masters like Al-Bukhari codified the rigorous Isnad verification method.',
    relatedArticleId: 'sunnah-isnad-rigor',
  },
  {
    id: 'q-miracles',
    categoryAr: 'المعجزات والعلم',
    categoryEn: 'Miracles & Science',
    questionAr: 'ما القاعدة الفلسفية التي تحسم شبهة تعارض «المعجزات» مع «قوانين الطبيعة»؟',
    questionEn: 'What principle resolves the perceived conflict between Prophetic miracles and laws of nature?',
    optionsAr: [
      'المعجزة خرقٌ للعادة المألوفة بإذن واضع القانون، وليست مخالفةً للمستحيل العقلي',
      'المعجزة تثبت أن قوانين الطبيعة غير موجودة أصلاً',
      'لا يمكن للعلم والإيمان أن يلتقيا أبداً',
    ],
    optionsEn: [
      'A miracle is an authorized exception to natural custom by the Lawgiver, never a logical contradiction',
      'Miracles mean natural laws do not exist',
      'Science and faith are permanently incompatible',
    ],
    correctIndex: 0,
    explanationAr:
      'كما يملك مهندس النظام تعديل قاعدة في برنامجه، فإن خالق القوانين الطبيعية يملك تفعيل استثناء نادر لتأييد نبي صادق.',
    explanationEn:
      'Just as a system architect can authorize a rare override without breaking logic, the Creator of natural laws can authorize a miracle.',
    relatedArticleId: 'miracles-laws-of-nature',
  },
  {
    id: 'q-earth',
    categoryAr: 'الآيات الكونية',
    categoryEn: 'Cosmic Verses',
    questionAr: 'كيف فهم كبار علماء الإسلام عبر القرون معنى «التكوير» في قوله تعالى ﴿يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ﴾؟',
    questionEn: 'How did classical Islamic scholars understand the Quranic term “Yukawwir” (wrapping night over day) in Surah Az-Zumar (39:5)?',
    optionsAr: [
      'أجمع أئمة كابن حزم وابن تيمية والفخر الرازي على كروية الأرض وأن اللف والتتابع ينسجم معها تماماً',
      'أنكر جميع علماء الإسلام كروية الأرض',
      'لم يتناول المفسرون هذه الآية قط',
    ],
    optionsEn: [
      'Classical scholars like Ibn Hazm, Ibn Taymiyyah & Al-Razi affirmed Earth’s sphericity and saw the verse in full harmony with it',
      'Classical scholars unanimously rejected a spherical Earth',
      'No classical exegete commented on the verse',
    ],
    correctIndex: 0,
    explanationAr:
      'وثّق أئمة الإسلام قبل قرون إجماع أهل العلم على كروية الأرض، وبينوا أن وصف «بساطاً» و«مهاداً» وصفٌ لتيسير سكنى الإنسان عليها.',
    explanationEn:
      'Classical Islamic scholarship documented consensus on Earth’s sphericity centuries before modern astronomy.',
    relatedArticleId: 'earth-shape-takwir',
  },
  {
    id: 'q-women',
    categoryAr: 'المرأة والعدل في الإسلام',
    categoryEn: 'Women & Justice',
    questionAr: 'لماذا ليس صحيحاً القول بأن «المرأة ترث دائماً نصف الرجل في الإسلام»؟',
    questionEn: 'Why is it inaccurate to claim that “women always inherit half of men in Islam”?',
    optionsAr: [
      'لأن نظام الميراث مبني على العبء المالي والقرابة؛ ففي حالات كثيرة ترث المرأة مثل الرجل أو أكثر منه أو ترث ولا يرث نظيرها',
      'لأن الميراث يوزع بالقرعة',
      'لأن الإسلام لم يحدد أنصبة للورثة',
    ],
    optionsEn: [
      'Islamic inheritance reflects financial obligations and kinship; in many cases a woman inherits equally, more than, or instead of a male counterpart',
      'Because shares are distributed randomly',
      'Because the Quran left inheritance undefined',
    ],
    correctIndex: 0,
    explanationAr:
      'المعيار في الفقه الإسلامي هو التكافل المالي (النفقة والمهر على الرجل) ودرجة القرابة لا الجنس، وفي عشرات الحالات تتساوى المرأة أو تزيد.',
    explanationEn:
      'Shares follow financial responsibility (where men bear full household maintenance) and kinship degree—not gender superiority.',
    relatedArticleId: 'women-inheritance-justice',
  },
  {
    id: 'q-shariah',
    categoryAr: 'مقاصد الشريعة والرحمة',
    categoryEn: 'Maqasid & Mercy',
    questionAr: 'ما الضرورات الخمس الكبرى التي أجمع علماء الأصول على أن الشريعة الإسلامية جاءت لحفظها؟',
    questionEn: 'What are the five universal human essentials safeguarded by Maqasid al-Shariah?',
    optionsAr: [
      'حفظ الدين، والنفس، والعقل، والنسل (الأسرة)، والمال',
      'حفظ العقوبات وحدها دون غيرها',
      'حفظ العادات القبلية القديمة',
    ],
    optionsEn: [
      'Protection of Faith, Life, Intellect, Family/Lineage, and Property',
      'Penal punishments exclusively',
      'Ancient tribal customs',
    ],
    correctIndex: 0,
    explanationAr:
      'قرر الإمام الشاطبي وابن القيم أن الشريعة عدل كلها ورحمة كلها ومصالح كلها، وجاءت لحراسة كرامة الإنسان والضرورات الخمس.',
    explanationEn:
      'Al-Shatibi and Ibn al-Qayyim affirmed that Shariah exists wholly for mercy, justice, and protecting these five universal essentials.',
    relatedArticleId: 'shariah-mercy-justice-modern',
  },
];
