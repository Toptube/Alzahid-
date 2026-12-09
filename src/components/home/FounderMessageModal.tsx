import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Feather, Globe, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCALE_MAP, SUPPORTED_LOCALES, type AppLocale } from '../../i18n/languages';

const FOUNDER_LETTER_SESSION_KEY = 'zahed_founder_letter_seen_v1';
export const OPEN_FOUNDER_LETTER_EVENT = 'zahed:open-founder-letter';

export function openFounderLetterModal(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_FOUNDER_LETTER_EVENT));
  }
}

interface FounderLetterContent {
  headerTitle: string;
  headerSubtitle: string;
  quote: string;
  introParagraph: string;
  parentsHeading: string;
  parentsBody: string;
  manhoodHeading: string;
  manhoodBody: string;
  youthHeading: string;
  youthBody: string;
  childrenHeading: string;
  childrenBody: string;
  willHeading: string;
  willBody: string;
  closingLove: string;
  signatureMain: string;
  signatureBracket: string;
  enterBtn: string;
  closeLabel: string;
  switchLangLabel: string;
}

const FOUNDER_LETTER_I18N: Record<AppLocale, FounderLetterContent> = {
  ar: {
    headerTitle: 'رسالة حسام الزاهد',
    headerSubtitle: 'إلى كل إخوتي وأخواتي وأهلي وأحبائي وأبنائي وأحفادي',
    quote: '«الزهد ليس فراغ اليد من الدنيا… ولكن فراغ القلب منها.»',
    introParagraph:
      'لم تُنشأ موسوعة الزاهد لتكون مجرد نصوصٍ تُقرأ أو شعائر تُؤدّى بلا روح؛ بل بُنيت لتحمل رسالة إنسانية شاملة تصنع مجتمعاً متكاملاً يقوم على المحبة والمؤاخاة والتسامح، والقلب الأبيض الصافي الذي لا يحمل ضغينة ولا كراهية، والصدق الذي لا يعرف الكذب ولا الخداع. فالمسلم الحقيقي سفيرٌ لدينه بأخلاقه وأمانته قبل كلامه، و«المؤمن للمؤمن كالبنيان المرصوص يشدّ بعضه بعضاً».',
    parentsHeading: 'إلى كل أبٍ وأم',
    parentsBody:
      'تذكّر دائماً أنك على امتداد عمرك تبني لنفسك تمثالاً من ذهب في عيون أولادك وأحفادك؛ فاحفظ هذه الصورة المشرّفة التي تليق بك حياً وميتاً، وتنزّه عن النزوات والشهوات، وكن قدوةً يفخرون بذكراها.',
    manhoodHeading: 'الرجل رجلٌ لأهل بيته لا عليهم',
    manhoodBody:
      'الفارس الحقيقي لا يُقاس بقسوته أو علوّ صوته، بل بأخلاقه وشهامته ورحمته، حتى يتمنّى أهل بيته بقاءه بينهم ويأنسون بوجوده ولا يفرّون منه. ولنا في رسول الله ﷺ أعظم قدوة حين كان أحفاده يرتحلون ظهره وهو ساجد في الصلاة، فلا يرفع رأسه حتى ينزلوا برفقٍ وحنان.',
    youthHeading: 'إلى شبابنا',
    youthBody:
      'أنتم الذخيرة الحقيقية لهذه الأمة، والركيزة الأهم التي يُبنى عليها المستقبل؛ فاجعلوا عقولكم منفتحة بالعلم وقلوبكم عامرة باليقين والصدق والعمل الصالح.',
    childrenHeading: 'إلى أطفالنا — براعم المستقبل',
    childrenBody:
      'أنتم الغرس الطيب الذي سيكبر غداً ليحمل الراية بالخير والتوفيق والرحمة، ويضيء الدنيا بخلقه وعلمه.',
    willHeading: 'وصيتي الصادقة لكل أفراد العائلة',
    willBody:
      'لا أرجو من أحدٍ مدحاً ولا كلماتٍ رنّانة؛ كل ما أرجوه من كل أفراد العائلة — من إخوتي وأخواتي وأهلي وأحبائي وأبنائي وأحفادي — أن يذكروني حياً وميتاً بدعوةٍ صادقةٍ بظهر الغيب، وأن يتذكّروا دائماً أن هناك إنساناً أحبّهم بقلبه وروحه في كل أوقاته وحالاته.',
    closingLove: 'أحبّكم في الله',
    signatureMain: 'حسام بسيوني',
    signatureBracket: '(حسام الزاهد)',
    enterBtn: 'الانتقال إلى الموسوعة',
    closeLabel: 'إغلاق الرسالة',
    switchLangLabel: 'تغيير اللغة',
  },
  en: {
    headerTitle: 'A Letter from Hossam Al-Zahid',
    headerSubtitle: 'To all my brothers, sisters, family, loved ones, children, and grandchildren',
    quote: '“True detachment (Zuhd) is not that your hand is empty of the world—it is that your heart is free from being owned by it.”',
    introParagraph:
      'Al-Zahid Encyclopedia was not built to be mere texts to browse or rituals performed without soul; it was created to carry a complete human message that nurtures a united society founded on love, brotherhood, forgiveness, a pure white heart free of resentment, and truthfulness free of deception. A true Muslim is an ambassador of their faith through character and integrity before words, for “the believer to another believer is like a single solid structure supporting one another.”',
    parentsHeading: 'To Every Father & Mother',
    parentsBody:
      'Always remember that across your lifetime you are sculpting a statue of gold in the eyes of your children and grandchildren. Guard that honorable image worthy of you in life and after your passing, rise above fleeting whims and desires, and be a role model whose memory fills them with pride.',
    manhoodHeading: 'A True Man Stands FOR His Household, Never Against Them',
    manhoodBody:
      'True chivalry is never measured by harshness or a raised voice, but by noble character, mercy, and honor—so that your family longs for your presence and finds peace beside you rather than fleeing from it. Our finest example is the Messenger of Allah ﷺ, whose grandchildren would climb onto his back during prostration, and he would gently prolong his prostration until they stepped down on their own.',
    youthHeading: 'To Our Youth',
    youthBody:
      'You are the true treasure of this nation and the strongest cornerstone of tomorrow. Keep your minds open to beneficial knowledge and your hearts anchored in certainty, honesty, and purposeful good deeds.',
    childrenHeading: 'To Our Children — The Buds of Tomorrow',
    childrenBody:
      'You are the pure seeds who will grow to carry the banner with grace, mercy, and guidance, illuminating the world with your character and learning.',
    willHeading: 'My Sincere Wish to Every Member of the Family',
    willBody:
      'I seek neither praise nor grand words from anyone. All I ask from every member of my family—my brothers, sisters, loved ones, children, and grandchildren—is to remember me in life and after my passing with a sincere prayer in my absence, and to always remember that there was someone who loved them with all his heart and soul at every moment and in every season.',
    closingLove: 'I love you all for the sake of Allah',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '(Hossam Al-Zahid)',
    enterBtn: 'Enter the Encyclopedia',
    closeLabel: 'Close Letter',
    switchLangLabel: 'Language',
  },
  fr: {
    headerTitle: 'Message de Hossam Al-Zahid',
    headerSubtitle: 'À mes frères, sœurs, proches, enfants et petits-enfants',
    quote: '« Le véritable renoncement (Zouhd) n’est pas d’avoir les mains vides de ce monde, mais d’en avoir le cœur libre. »',
    introParagraph:
      'L’encyclopédie Al-Zahid n’a pas été conçue comme de simples textes à lire, mais pour porter un message humain complet : bâtir une société unie fondée sur l’amour, la fraternité, le pardon, un cœur pur sans rancune et une sincérité sans mensonge. Le croyant est l’ambassadeur de sa foi par sa noblesse morale, et « les croyants sont entre eux comme un édifice solide dont les pierres se soutiennent mutuellement ».',
    parentsHeading: 'À chaque père et chaque mère',
    parentsBody:
      'Souviens-toi toujours que tout au long de ta vie tu sculptes une statue d’or dans le regard de tes enfants et petits-enfants. Préserve cette image honorable, élève-toi au-dessus des passions passagères et sois un modèle dont ils seront fiers de ton vivant et après toi.',
    manhoodHeading: 'L’homme véritable est un soutien pour sa famille, jamais un fardeau sur elle',
    manhoodBody:
      'La vraie chevalerie ne se mesure ni à la dureté ni au ton élevé, mais à la bonté, la dignité et la miséricorde—afin que ta famille aime ta présence et s’y sente en paix. Notre plus bel exemple est le Prophète ﷺ qui prolongeait sa prosternation avec tendresse lorsque ses petits-enfants montaient sur son dos.',
    youthHeading: 'À notre jeunesse',
    youthBody:
      'Vous êtes le véritable trésor de l’avenir. Gardez l’esprit ouvert à la science utile et le cœur rempli de certitude, d’honnêteté et d’œuvres bienfaisantes.',
    childrenHeading: 'À nos enfants — Les bourgeons de demain',
    childrenBody:
      'Vous êtes la belle semence qui grandira demain pour porter le flambeau du bien, de la miséricorde et du savoir.',
    willHeading: 'Mon vœu sincère à toute la famille',
    willBody:
      'Je n’attends ni éloges ni grands discours ; tout ce que j’espère de mes frères, sœurs, proches, enfants et petits-enfants, c’est qu’ils se souviennent de moi de mon vivant et après ma mort par une invocation sincère en mon absence, en sachant qu’un être les a aimés de tout son cœur et de toute son âme en tout temps.',
    closingLove: 'Je vous aime en Allah',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '(Hossam Al-Zahid)',
    enterBtn: 'Accéder à l’Encyclopédie',
    closeLabel: 'Fermer',
    switchLangLabel: 'Langue',
  },
  nl: {
    headerTitle: 'Een Brief van Hossam Al-Zahid',
    headerSubtitle: 'Aan al mijn broers, zussen, familie, geliefden, kinderen en kleinkinderen',
    quote: '“Ware onthechting (Zoehd) is niet dat je hand leeg is van de wereld, maar dat je hart er vrij van is.”',
    introParagraph:
      'De Al-Zahid Encyclopedie is niet enkel gebouwd voor teksten of rituelen, maar voor een volledige menselijke boodschap: een samenleving gebouwd op liefde, broederschap, vergeving, een zuiver hart zonder wrok en oprechte eerlijkheid. Een moslim is een ambassadeur van zijn geloof door zijn karakter, en “de gelovige is voor de andere gelovige als een stevig bouwwerk dat elkaar ondersteunt.”',
    parentsHeading: 'Aan iedere vader en moeder',
    parentsBody:
      'Onthoud altijd dat je gedurende je leven een gouden standbeeld vormt in de ogen van je kinderen en kleinkinderen. Bewaar dat eervolle beeld tijdens je leven en daarna, blijf ver boven vluchtige begeerten en wees een voorbeeld waarop zij trots kunnen zijn.',
    manhoodHeading: 'Een echte man is er VOOR zijn gezin, nooit tegen hen',
    manhoodBody:
      'Ware ridderlijkheid zit niet in hardheid of een luide stem, maar in nobel karakter, barmhartigheid en zorgzaamheid—zodat je gezin verlangt naar je aanwezigheid en rust vindt bij jou. Ons grootste voorbeeld is de Profeet ﷺ, die tijdens zijn neerknieling geduldig wachtte wanneer zijn kleinkinderen op zijn rug klommen.',
    youthHeading: 'Aan onze jeugd',
    youthBody:
      'Jullie zijn de ware schat en het fundament van de toekomst. Open jullie verstand voor kennis en vul jullie harten met zekerheid, waarheidsliefde en goede daden.',
    childrenHeading: 'Aan onze kinderen — De knoppen van morgen',
    childrenBody:
      'Jullie zijn het goede zaad dat morgen zal opgroeien om de fakkel van goedheid, kennis en barmhartigheid te dragen.',
    willHeading: 'Mijn oprechte wens aan de hele familie',
    willBody:
      'Ik vraag geen lof of grote woorden; het enige wat ik vraag aan mijn broers, zussen, geliefden, kinderen en kleinkinderen is om mij tijdens mijn leven en na mijn overlijden te gedenken met een oprechte smeekbede in afwezigheid, en altijd te onthouden dat er iemand was die in elke situatie met hart en ziel van hen hield.',
    closingLove: 'Ik houd van jullie omwille van Allah',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '(Hossam Al-Zahid)',
    enterBtn: 'Naar de Encyclopedie',
    closeLabel: 'Sluiten',
    switchLangLabel: 'Taal',
  },
  de: {
    headerTitle: 'Ein Brief von Hossam Al-Zahid',
    headerSubtitle: 'An alle meine Brüder, Schwestern, Familie, Kinder und Enkelkinder',
    quote: '„Wahre Genügsamkeit (Zuhd) bedeutet nicht, dass die Hand leer von der Welt ist, sondern dass das Herz frei von ihr ist.“',
    introParagraph:
      'Die Al-Zahid-Enzyklopädie entstand nicht nur als Sammlung von Texten, sondern als menschliche Botschaft für eine Gesellschaft, die auf Liebe, Geschwisterlichkeit, Vergebung, einem reinen Herzen ohne Groll und aufrichtiger Ehrlichkeit beruht. Ein Muslim ist durch seinen Charakter ein Botschafter seines Glaubens, denn „ein Gläubiger ist für den anderen wie ein festes Bauwerk, dessen Teile einander stützen.“',
    parentsHeading: 'An jeden Vater und jede Mutter',
    parentsBody:
      'Denke stets daran, dass du im Laufe deines Lebens in den Augen deiner Kinder und Enkel eine Statue aus Gold erschaffst. Bewahre dieses ehrenvolle Bild zu Lebzeiten und darüber hinaus, erhebe dich über vergängliche Gelüste und bleibe ein Vorbild, an das sie voller Stolz denken.',
    manhoodHeading: 'Ein wahrer Mann ist FÜR seine Familie da, niemals gegen sie',
    manhoodBody:
      'Wahre Ritterlichkeit zeigt sich nicht durch Härte oder laute Worte, sondern durch Güte, Würde und Barmherzigkeit—sodass deine Familie deine Nähe liebt und bei dir Geborgenheit findet. Unser schönstes Vorbild ist der Prophet ﷺ, der in der Niederwerfung liebevoll verweilte, wenn seine Enkel auf seinen Rücken stiegen.',
    youthHeading: 'An unsere Jugend',
    youthBody:
      'Ihr seid der wahre Schatz und das Fundament der Zukunft. Öffnet euren Geist für nützliches Wissen und füllt eure Herzen mit Gewissheit, Ehrlichkeit und guten Taten.',
    childrenHeading: 'An unsere Kinder — Die Knospen von morgen',
    childrenBody:
      'Ihr seid die gute Saat, die morgen heranwächst, um das Banner der Güte, Barmherzigkeit und Weisheit zu tragen.',
    willHeading: 'Mein aufrichtiger Wunsch an die ganze Familie',
    willBody:
      'Ich erwarte weder Lob noch große Worte; alles, worum ich meine Brüder, Schwestern, Angehörigen, Kinder und Enkel bitte, ist ein aufrichtiges Bittgebet in meiner Abwesenheit—zu meinen Lebzeiten und danach—und die Erinnerung daran, dass jemand sie zu jeder Zeit von ganzem Herzen und ganzer Seele geliebt hat.',
    closingLove: 'Ich liebe euch um Allahs willen',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '(Hossam Al-Zahid)',
    enterBtn: 'Zur Enzyklopädie',
    closeLabel: 'Schließen',
    switchLangLabel: 'Sprache',
  },
  tr: {
    headerTitle: 'Hossam Al-Zahid’den Mektup',
    headerSubtitle: 'Tüm kardeşlerime, aileme, sevdiklerime, evlatlarıma ve torunlarıma',
    quote: '“Gerçek zühd, elin dünyadan boş olması değil; kalbin dünyadan azade olmasıdır.”',
    introParagraph:
      'Al-Zahid Ansiklopedisi yalnızca okunacak metinler için değil; sevgi, kardeşlik, hoşgörü, kin tutmayan temiz bir kalp ve yalansız doğruluk üzerine kurulu bütünleşik bir toplum inşa etmek için hazırlandı. Gerçek Müslüman sözünden önce güzel ahlakıyla dininin elçisidir ve “Mümin mümine karşı parçaları birbirini kenetleyen bir bina gibidir.”',
    parentsHeading: 'Her Anne ve Babaya',
    parentsBody:
      'Ömrün boyunca evlatlarının ve torunlarının gözünde kendin için altından bir heykel inşa ettiğini hiç unutma. Hem hayattayken hem vefatından sonra sana yakışan bu onurlu hatırayı koru, geçici heveslerden uzak dur ve gururla anılacak bir örnek ol.',
    manhoodHeading: 'Erkek, Ailesi İçin Erkektir; Ailesine Karşı Değil',
    manhoodBody:
      'Gerçek yiğitlik sertlik veya yüksek sesle değil; güzel ahlak, merhamet ve vefayla ölçülür. Öyle ol ki ev halkı yanında kalmanı arzulasın, varlığınla huzur bulsun. En güzel örneğimiz, secdedeyken torunları sırtına çıktığında onlar inene kadar şefkatle bekleyen Peygamberimizdir ﷺ.',
    youthHeading: 'Gençlerimize',
    youthBody:
      'Sizler bu ümmetin gerçek hazinesi ve yarının en sağlam temel taşlarısınız. Zihinlerinizi ilme açık, kalplerinizi yakîn, doğruluk ve salih amelle diri tutun.',
    childrenHeading: 'Çocuklarımıza — Yarının Filizlerine',
    childrenBody:
      'Sizler yarın büyüyüp hayır, rahmet ve ilim bayrağını taşıyacak temiz fidansınız.',
    willHeading: 'Tüm Aile Fertlerine Samimi Vasiyetim',
    willBody:
      'Kimseden övgü veya süslü sözler beklemiyorum; kardeşlerimden, sevdiklerimden, evlatlarımdan ve torunlarımdan tek dileğim, hayattayken de vefatımdan sonra da gıyabımda samimi bir dua ile beni anmaları ve her hâl ve vakitte kendilerini canıgönülden seven bir insanın var olduğunu hiç unutmamalarıdır.',
    closingLove: 'Sizi Allah için seviyorum',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '(Hossam Al-Zahid)',
    enterBtn: 'Ansiklopediye Geç',
    closeLabel: 'Kapat',
    switchLangLabel: 'Dil',
  },
  id: {
    headerTitle: 'Pesan dari Hossam Al-Zahid',
    headerSubtitle: 'Untuk seluruh saudara, saudari, keluarga, anak-anak, dan cucu-cucuku',
    quote: '“Zuhud bukanlah kosongnya tangan dari dunia, melainkan bebasnya hati dari diperbudak dunia.”',
    introParagraph:
      'Ensiklopedia Al-Zahid tidak dibangun sekadar menjadi bacaan biasa, melainkan membawa pesan kemanusiaan yang utuh untuk membangun masyarakat penuh kasih sayang, persaudaraan, pemaafan, hati yang bersih tanpa dendam, dan kejujuran tanpa dusta. Seorang muslim adalah duta agamanya melalui akhlak mulia sebelum kata-kata, dan “seorang mukmin bagi mukmin lainnya bagaikan satu bangunan yang saling menguatkan.”',
    parentsHeading: 'Untuk Setiap Ayah dan Ibu',
    parentsBody:
      'Ingatlah selalu bahwa sepanjang hidupmu engkau sedang memahat patung emas di mata anak-anak dan cucu-cucumu. Jagalah citra terhormat itu saat hidup maupun setelah tiada, jauhilah hawa nafsu sesaat, dan jadilah teladan yang mereka banggakan.',
    manhoodHeading: 'Lelaki Sejati Hadir UNTUK Keluarganya, Bukan Menindas Mereka',
    manhoodBody:
      'Kesatria sejati tidak diukur dari kekerasan atau suara keras, melainkan dari akhlak, kasih sayang, dan kehormatan—hingga keluarganya selalu merindukan kehadiranmu dan merasa tenteram di sisimu. Teladan teragung kita adalah Rasulullah ﷺ yang tetap bersujud dengan penuh kasih saat cucu-cucunya naik ke punggung beliau hingga mereka turun sendiri.',
    youthHeading: 'Untuk Pemuda-Pemudi Kita',
    youthBody:
      'Kalian adalah aset sejati dan pilar utama masa depan. Bukalah pikiran dengan ilmu yang bermanfaat dan penuhi hati dengan keyakinan, kejujuran, serta amal kebaikan.',
    childrenHeading: 'Untuk Anak-Anak Kita — Tunas Masa Depan',
    childrenBody:
      'Kalian adalah benih mulia yang kelak tumbuh membawa panji kebaikan, rahmat, dan ilmu yang menerangi dunia.',
    willHeading: 'Wasiat Tulusku untuk Seluruh Keluarga',
    willBody:
      'Aku tidak mengharapkan pujian atau kata-kata indah dari siapa pun; yang kuharapkan dari seluruh keluarga—saudara, saudari, orang-orang terkasih, anak-anak, dan cucu-cucuku—hanyalah doa yang tulus di belakangku saat aku masih hidup maupun setelah tiada, dan selalu ingat bahwa ada seseorang yang mencintai mereka sepenuh hati dan jiwa di setiap waktu.',
    closingLove: 'Aku mencintai kalian karena Allah',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '(Hossam Al-Zahid)',
    enterBtn: 'Masuk ke Ensiklopedia',
    closeLabel: 'Tutup',
    switchLangLabel: 'Bahasa',
  },
  it: {
    headerTitle: 'Lettera di Hossam Al-Zahid',
    headerSubtitle: 'A tutti i miei fratelli, sorelle, familiari, figli e nipoti',
    quote: '«Il vero distacco (Zuhd) non è avere le mani vuote dal mondo, ma avere il cuore libero da esso.»',
    introParagraph:
      'L’Enciclopedia Al-Zahid non è nata solo per raccogliere testi, ma per portare un messaggio umano completo: costruire una società fondata su amore, fratellanza, perdono, un cuore puro senza rancore e sincerità senza inganno. Il vero musulmano è ambasciatore della propria fede con il carattere prima che con le parole, perché «il credente per un altro credente è come un edificio solido le cui parti si sostengono a vicenda».',
    parentsHeading: 'A ogni padre e ogni madre',
    parentsBody:
      'Ricorda sempre che lungo la tua vita stai scolpendo una statua d’oro negli occhi dei tuoi figli e nipoti. Custodisci questa immagine onorevole in vita e dopo di te, elevati al di sopra dei capricci passeggeri e sii un esempio di cui andare fieri.',
    manhoodHeading: 'Un vero uomo sta PER la sua famiglia, mai contro di essa',
    manhoodBody:
      'La vera nobiltà non si misura con la durezza o la voce alta, ma con la bontà, la lealtà e la misericordia—affinché la tua famiglia desideri la tua presenza e vi trovi pace. Il nostro esempio più alto è il Profeta ﷺ, che attendeva con dolcezza in prosternazione quando i suoi nipoti salivano sulla sua schiena.',
    youthHeading: 'Ai nostri giovani',
    youthBody:
      'Siete il vero tesoro e il pilastro del futuro. Tenete la mente aperta alla conoscenza e il cuore saldo nella certezza, nell’onestà e nelle opere buone.',
    childrenHeading: 'Ai nostri bambini — I germogli del domani',
    childrenBody:
      'Siete il buon seme che crescerà domani per portare la bandiera del bene, della misericordia e della sapienza.',
    willHeading: 'Il mio sincero desiderio per tutta la famiglia',
    willBody:
      'Non cerco elogi né grandi parole; tutto ciò che chiedo ai miei fratelli, sorelle, cari, figli e nipoti è di ricordarmi, in vita e dopo la mia scomparsa, con una preghiera sincera in mia assenza, sapendo sempre che c’è stata una persona che li ha amati con tutto il cuore e l’anima in ogni momento.',
    closingLove: 'Vi amo per amore di Allah',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '(Hossam Al-Zahid)',
    enterBtn: 'Entra nell’Enciclopedia',
    closeLabel: 'Chiudi',
    switchLangLabel: 'Lingua',
  },
};

export const FounderMessageModal: React.FC = () => {
  const { locale, setLocale } = useApp();
  const [open, setOpen] = useState<boolean>(false);
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);

  const isAr = locale === 'ar';
  const copy = FOUNDER_LETTER_I18N[locale] || FOUNDER_LETTER_I18N.en;
  const activeLocaleDef = LOCALE_MAP[locale];
  const EnterArrow = isAr ? ArrowLeft : ArrowRight;

  // Auto-open on first visit in a fresh browser session (works for shared links worldwide!)
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(FOUNDER_LETTER_SESSION_KEY);
      if (!seen) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  // Allow reopening at any time via the subtle "رسالتي لكم" button next to "مرحباً بك في عالم الزاهد"
  useEffect(() => {
    const handleOpen = () => {
      setLangMenuOpen(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_FOUNDER_LETTER_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_FOUNDER_LETTER_EVENT, handleOpen);
  }, []);

  // Lock background scroll & support Escape key while modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    setLangMenuOpen(false);
    try {
      sessionStorage.setItem(FOUNDER_LETTER_SESSION_KEY, '1');
    } catch {
      // ignore
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="founder-letter-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-5 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        dir={activeLocaleDef.dir}
        className="relative w-full max-w-2xl max-h-[92vh] rounded-2xl border-2 border-[var(--zahed-gold)]/70 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Top Refined Emerald Header with Icon-Only Language Picker & Close Button */}
        <div className="px-3.5 py-2.5 sm:px-5 sm:py-3 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-b border-[var(--zahed-gold)]/40 flex items-start justify-between gap-2 shrink-0">
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            <span className="w-7 h-7 sm:w-8 sm:h-8 mt-0.5 rounded-lg bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/45 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
              <Feather className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="founder-letter-title"
                className="font-editorial text-sm sm:text-base font-bold text-[var(--zahed-ivory)] leading-tight"
              >
                {copy.headerTitle}
              </h2>
              <p className="text-[10.5px] sm:text-xs text-[var(--zahed-gold)]/95 leading-snug mt-0.5">
                {copy.headerSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Compact Icon-Only 8-Language Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label={`${copy.switchLangLabel}: ${activeLocaleDef.nativeName}`}
                title={`${copy.switchLangLabel}: ${activeLocaleDef.nativeName}`}
                aria-expanded={langMenuOpen}
                className="w-8 h-8 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <Globe className="w-4 h-4 text-[var(--zahed-gold)]" />
              </button>

              {langMenuOpen && (
                <div className="absolute end-0 mt-1.5 w-44 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xl py-1 z-30">
                  {SUPPORTED_LOCALES.map((loc) => {
                    const active = loc.code === locale;
                    return (
                      <button
                        key={loc.code}
                        type="button"
                        onClick={() => {
                          setLocale(loc.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          active
                            ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                            : 'hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span>{loc.flag}</span>
                          <span>{loc.nativeName}</span>
                        </span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label={copy.closeLabel}
              title={copy.closeLabel}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Archival Letter Body — Light, Delicate & Quick to Read */}
        <div className="flex-1 overflow-y-auto px-3.5 py-3.5 sm:px-6 sm:py-4 space-y-3">
          {/* Compact 1–2 Line Wisdom Pull Quote */}
          <div className="py-2 px-3 rounded-xl border-y border-[var(--zahed-gold)]/50 bg-[var(--zahed-gold)]/8 text-center">
            <p className="font-editorial text-[13px] sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug">
              {copy.quote}
            </p>
          </div>

          {/* Core Vision Intro */}
          <p className="text-xs sm:text-[13.5px] text-[var(--text-primary)] leading-relaxed">
            {copy.introParagraph}
          </p>

          <hr className="border-[var(--border-hairline)]" />

          {/* 1. FIRST: To Every Father & Mother + Manhood/Chivalry */}
          <div className="space-y-2.5">
            <div className="space-y-1">
              <h3 className="font-editorial text-sm sm:text-[15px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {copy.parentsHeading}
              </h3>
              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {copy.parentsBody}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3 space-y-1">
              <h4 className="font-editorial text-[13px] sm:text-sm font-bold text-[var(--text-primary)]">
                {copy.manhoodHeading}
              </h4>
              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {copy.manhoodBody}
              </p>
            </div>
          </div>

          {/* 2. SECOND: To Our Youth */}
          <div className="space-y-1">
            <h3 className="font-editorial text-sm sm:text-[15px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {copy.youthHeading}
            </h3>
            <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
              {copy.youthBody}
            </p>
          </div>

          {/* 3. THIRD: To Our Children — Buds of Tomorrow */}
          <div className="space-y-1">
            <h3 className="font-editorial text-sm sm:text-[15px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {copy.childrenHeading}
            </h3>
            <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
              {copy.childrenBody}
            </p>
          </div>

          {/* 4. FOURTH: Sincere Will to Every Member of the Family */}
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-gold)]/10 p-3 sm:p-3.5 space-y-1">
            <h3 className="font-editorial text-sm sm:text-[15px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {copy.willHeading}
            </h3>
            <p className="text-xs sm:text-[13.5px] text-[var(--text-primary)] leading-relaxed">
              {copy.willBody}
            </p>
          </div>

          {/* Closing Love & Handwritten Calligraphic Signature */}
          <div className="pt-1 pb-0.5 text-center space-y-1">
            <p className="font-editorial text-sm sm:text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {copy.closingLove}
            </p>
            <div className="inline-flex flex-col items-center">
              <span
                className={`${
                  isAr
                    ? 'font-signature-ar text-2xl sm:text-3xl'
                    : 'font-signature-latin text-2xl sm:text-3xl'
                } text-[var(--text-primary)] leading-snug`}
              >
                {copy.signatureMain}
              </span>
              <span
                className={`${
                  isAr
                    ? 'font-signature-ar text-sm sm:text-base'
                    : 'font-signature-latin text-base sm:text-lg'
                } text-[var(--accent-secondary)] dark:text-[var(--zahed-gold)]`}
              >
                {copy.signatureBracket}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Action Footer: Enter the Encyclopedia */}
        <div className="px-3.5 py-2.5 sm:px-6 sm:py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 flex items-center justify-center shrink-0">
          <button
            type="button"
            onClick={handleClose}
            className="w-full sm:w-auto min-w-[200px] min-h-[40px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] hover:bg-[var(--zahed-petrol-hover)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
          >
            <span>{copy.enterBtn}</span>
            <EnterArrow className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
