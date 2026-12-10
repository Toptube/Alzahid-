/**
 * Full 8-Language Localization Helper for Al-Zahid Buds Illustrated Stories
 * Supports: ar, en, fr, nl, de, tr, id, it
 */

import type { AppLocale } from '../i18n/languages';
import type { ProphetStoryItem } from './budsProphetStories';

export interface LocalizedProphetStory {
  title: string;
  subtitle: string;
  paragraphs: string[];
  moral: string;
  quranRef: string;
  parentTip: string;
  quiz: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    praise: string;
  }>;
}

type ExtraLocale = Exclude<AppLocale, 'ar' | 'en'>;

const EXTRA_STORY_TRANSLATIONS: Record<string, Partial<Record<ExtraLocale, LocalizedProphetStory>>> = {
  nuh_ark: {
    es: {
      title: 'El Profeta Nuh y el Arca de la Salvación',
      subtitle: 'Una historia de paciencia, trabajo honesto y confianza en Allah',
      paragraphs: [
        'El Profeta Nuh (la paz sea con él) invitó a su pueblo con dulzura y paciencia a adorar solo a Allah durante largos años.',
        'Allah le ordenó construir una gran arca de madera. Nuh obedeció con cuidado y serenidad, incluso cuando algunos se burlaban de él.',
        'Cuando subieron las aguas, los creyentes y parejas de animales subieron a salvo. Allah protegió el arca hasta que reposó en paz sobre el monte Yudi.',
      ],
      moral: 'La paciencia, el buen trabajo y la obediencia a Allah siempre traen seguridad y paz.',
      quranRef: 'Sura Hud (11:37–48) y Sura Nuh',
      parentTip: 'Pregunta a tu hijo: ¿cómo podemos ser pacientes como el Profeta Nuh al aprender algo nuevo?',
      quiz: [
        {
          question: '¿Qué le ordenó Allah construir al Profeta Nuh?',
          options: ['Una gran arca de madera', 'Un castillo de arena', 'Un puente de hierro'],
          correctIndex: 0,
          praise: '¡Bravo! El Profeta Nuh construyó el arca con esmero y obediencia.',
        },
        {
          question: '¿Qué hermosa cualidad aprendemos del Profeta Nuh?',
          options: ['La ira', 'La hermosa paciencia y la confianza en Allah', 'Rendirse rápido'],
          correctIndex: 1,
          praise: '¡Maravilloso! La paciencia y la confianza en Allah llevan al éxito.',
        },
      ],
    },
    fr: {
      title: 'Le Prophète Nouh et l’Arche du Salut',
      subtitle: 'Une histoire de patience, de travail sérieux et de confiance en Allah',
      paragraphs: [
        'Le Prophète Nouh (paix sur lui) invita son peuple avec douceur et patience à adorer Allah Seul pendant de longues années.',
        'Allah lui ordonna de construire une solide arche en bois. Nouh obéit avec soin et calme, même lorsque certains se moquaient de lui.',
        'Lorsque les eaux montèrent, les croyants et des couples d’animaux montèrent en sécurité. Allah protégea l’arche jusqu’à ce qu’elle se pose en paix sur le mont Joudi.',
      ],
      moral: 'La patience, le travail bien fait et l’obéissance à Allah apportent toujours la sécurité et la paix.',
      quranRef: 'Sourate Houd (11:37–48) & Sourate Nouh',
      parentTip: 'Demandez à votre enfant : comment pouvons-nous être patients comme Nouh lorsqu’on apprend quelque chose de nouveau ?',
      quiz: [
        {
          question: 'Qu’est-ce qu’Allah a ordonné au Prophète Nouh de construire ?',
          options: ['Une grande arche en bois', 'Un château de sable', 'Un pont en fer'],
          correctIndex: 0,
          praise: 'Bravo ! Le Prophète Nouh a construit l’arche avec soin et obéissance.',
        },
        {
          question: 'Quelle belle qualité apprenons-nous du Prophète Nouh ?',
          options: ['La colère', 'La belle patience et la confiance en Allah', 'Abandonner vite'],
          correctIndex: 1,
          praise: 'Magnifique ! La patience et la confiance en Allah mènent au succès.',
        },
      ],
    },
    nl: {
      title: 'Profeet Noeh en de Ark van Veiligheid',
      subtitle: 'Een verhaal over geduld, goed werk en vertrouwen op Allah',
      paragraphs: [
        'Profeet Noeh (vrede zij met hem) riep zijn volk jarenlang vol zachtheid en geduld op om alleen Allah te aanbidden.',
        'Allah beval hem een stevige houten ark te bouwen. Noeh gehoorzaamde nauwkeurig en bleef rustig, ook toen mensen hem uitlachten.',
        'Toen het water steeg, gingen de gelovigen en paren dieren veilig aan boord. Allah beschermde de ark tot hij veilig rustte op de berg Djoedi.',
      ],
      moral: 'Geduld, oprecht werk en gehoorzaamheid aan Allah brengen altijd veiligheid en rust.',
      quranRef: 'Soera Hoed (11:37–48) & Soera Noeh',
      parentTip: 'Vraag je kind: hoe kunnen wij geduldig zijn zoals Profeet Noeh wanneer we iets nieuws leren?',
      quiz: [
        {
          question: 'Wat moest Profeet Noeh bouwen in opdracht van Allah?',
          options: ['Een grote houten ark', 'Een zandkasteel', 'Een ijzeren brug'],
          correctIndex: 0,
          praise: 'Goed gedaan! Profeet Noeh bouwde de ark met zorg en gehoorzaamheid.',
        },
        {
          question: 'Welke mooie eigenschap leren we van Profeet Noeh?',
          options: ['Boosheid', 'Mooi geduld en vertrouwen op Allah', 'Snel opgeven'],
          correctIndex: 1,
          praise: 'Geweldig! Geduld en vertrouwen op Allah brengen succes.',
        },
      ],
    },
    de: {
      title: 'Prophet Nuh und die Arche der Rettung',
      subtitle: 'Eine Geschichte über Geduld, Fleiß und Gottvertrauen',
      paragraphs: [
        'Prophet Nuh (Friede sei mit ihm) lud sein Volk viele Jahre lang voller Güte und Geduld dazu ein, allein Allah zu dienen.',
        'Allah befahl ihm, eine stabile hölzerne Arche zu bauen. Nuh gehorchte sorgfältig und blieb gelassen, selbst als andere über ihn lachten.',
        'Als die Flut kam, gingen die Gläubigen und Tierpaare sicher an Bord. Allah schützte die Arche, bis sie sicher auf dem Berg Dschudi landete.',
      ],
      moral: 'Geduld, sorgfältige Arbeit und Gehorsam gegenüber Allah bringen immer Sicherheit und Frieden.',
      quranRef: 'Sure Hud (11:37–48) & Sure Nuh',
      parentTip: 'Frag dein Kind: Wie können wir so geduldig wie Prophet Nuh sein, wenn wir etwas Neues lernen?',
      quiz: [
        {
          question: 'Was sollte Prophet Nuh im Auftrag Allahs bauen?',
          options: ['Eine große hölzerne Arche', 'Eine Sandburg', 'Eine Eisenbrücke'],
          correctIndex: 0,
          praise: 'Super gemacht! Prophet Nuh baute die Arche voller Sorgfalt.',
        },
        {
          question: 'Welche wunderbare Eigenschaft lernen wir von Prophet Nuh?',
          options: ['Wut und Eile', 'Schöne Geduld und Vertrauen auf Allah', 'Schnell aufgeben'],
          correctIndex: 1,
          praise: 'Wunderbar! Geduld und Gottvertrauen führen zum Erfolg.',
        },
      ],
    },
    tr: {
      title: 'Hz. Nûh ve Kurtuluş Gemisi',
      subtitle: 'Sabır, güzel çalışma ve Allah’a güven hikayesi',
      paragraphs: [
        'Hz. Nûh (aleyhisselam) uzun yıllar boyunca kavmini sevgi ve sabırla yalnızca Allah’a kulluğa davet etti.',
        'Allah ona sağlam bir ahşap gemi yapmasını emretti. Hz. Nûh kendisiyle alay edenlere kızmadan özenle çalıştı.',
        'Sular yükseldiğinde inananlar ve hayvan çiftleri gemiye bindi. Allah gemiyi korudu ve Cûdî Dağı’na güvenle ulaştırdı.',
      ],
      moral: 'Sabır, işini güzel yapmak ve Allah’a itaat her zaman güven ve huzur getirir.',
      quranRef: 'Hûd Suresi (11:37–48) & Nûh Suresi',
      parentTip: 'Çocuğunuza sorun: Yeni bir şey öğrenirken Hz. Nûh gibi nasıl sabırlı olabiliriz?',
      quiz: [
        {
          question: 'Allah, Hz. Nûh’a ne yapmasını emretti?',
          options: ['Büyük bir ahşap gemi', 'Kumdan bir kale', 'Demir bir köprü'],
          correctIndex: 0,
          praise: 'Aferin kahraman! Hz. Nûh gemiyi özenle ve itaatle yaptı.',
        },
        {
          question: 'Hz. Nûh’un hikayesinden hangi güzel özelliği öğreniyoruz?',
          options: ['Öfkelenmek', 'Güzel sabır ve Allah’a güvenmek', 'Çabuk vazgeçmek'],
          correctIndex: 1,
          praise: 'Harika! Sabır ve Allah’a güven her başarının anahtarıdır.',
        },
      ],
    },
    id: {
      title: 'Nabi Nuh dan Bahtera Keselamatan',
      subtitle: 'Kisah tentang kesabaran, kerja baik, dan tawakal kepada Allah',
      paragraphs: [
        'Nabi Nuh (alaihissalam) mengajak kaumnya dengan lembut dan sabar untuk menyembah Allah semata selama bertahun-tahun.',
        'Allah memerintahkannya membuat bahtera kayu yang kuat. Nabi Nuh taat dan bekerja dengan tekun meski ada yang mengejeknya.',
        'Saat banjir besar datang, orang beriman dan pasangan hewan naik dengan aman. Allah menjaga bahtera hingga berlabuh di Bukit Judi.',
      ],
      moral: 'Kesabaran, kerja sungguh-sungguh, dan ketaatan kepada Allah selalu membawa keselamatan.',
      quranRef: 'QS. Hud (11:37–48) & QS. Nuh',
      parentTip: 'Tanyakan pada anak: bagaimana kita bisa sabar seperti Nabi Nuh saat belajar hal baru?',
      quiz: [
        {
          question: 'Apa yang Allah perintahkan kepada Nabi Nuh untuk dibuat?',
          options: ['Bahtera kayu yang besar', 'Istana pasir', 'Jembatan besi'],
          correctIndex: 0,
          praise: 'Hebat! Nabi Nuh membangun bahtera dengan tekun dan taat.',
        },
        {
          question: 'Sifat mulia apa yang kita pelajari dari Nabi Nuh?',
          options: ['Cepat marah', 'Sabar indah dan percaya kepada Allah', 'Cepat menyerah'],
          correctIndex: 1,
          praise: 'Luar biasa! Sabar dan tawakal adalah kunci keberhasilan.',
        },
      ],
    },
    it: {
      title: 'Il Profeta Nuh e l’Arca della Salvezza',
      subtitle: 'Una storia di pazienza, impegno e fiducia in Allah',
      paragraphs: [
        'Il Profeta Nuh (pace su di lui) invitò il suo popolo con gentilezza e pazienza ad adorare solo Allah per moltissimi anni.',
        'Allah gli ordinò di costruire una robusta arca di legno. Nuh obbedì con cura e serenità anche quando veniva deriso.',
        'Quando arrivò il diluvio, i credenti e le coppie di animali salirono al sicuro. Allah protesse l’arca fino al monte Judi.',
      ],
      moral: 'La pazienza, il lavoro ben fatto e l’obbedienza ad Allah portano sempre pace e salvezza.',
      quranRef: 'Sura Hud (11:37–48) & Sura Nuh',
      parentTip: 'Chiedi al tuo bambino: come possiamo essere pazienti come Nuh quando impariamo qualcosa di nuovo?',
      quiz: [
        {
          question: 'Cosa ordinò Allah al Profeta Nuh di costruire?',
          options: ['Una grande arca di legno', 'Un castello di sabbia', 'Un ponte di ferro'],
          correctIndex: 0,
          praise: 'Bravissimo! Il Profeta Nuh costruì l’arca con cura e obbedienza.',
        },
        {
          question: 'Quale splendida qualità impariamo dal Profeta Nuh?',
          options: ['Arrabbiarsi', 'Bella pazienza e fiducia in Allah', 'Arrendersi subito'],
          correctIndex: 1,
          praise: 'Fantastico! Pazienza e fiducia in Allah guidano al successo.',
        },
      ],
    },
  },
  sulaiman_hoopoe: {
    fr: {
      title: 'Le Prophète Souleymane, la Huppe et la Fourmi Sage',
      subtitle: 'La bonté envers les petites créatures et la gratitude envers Allah',
      paragraphs: [
        'Allah accorda au Prophète Souleymane (paix sur lui) un grand royaume et la compréhension du langage des oiseaux et des animaux, tout en restant humble et reconnaissant.',
        'Dans la vallée des fourmis, il entendit une petite fourmi prévenir ses sœurs. Il sourit avec tendresse, les protégea et remercia Allah.',
        'À travers l’histoire de la huppe, nous apprenons aussi l’honnêteté et l’importance de vérifier les nouvelles.',
      ],
      moral: 'La vraie force, c’est d’être doux même envers une petite fourmi et de remercier Allah.',
      quranRef: 'Sourate An-Naml (27:15–28)',
      parentTip: 'Parlez de la bienveillance envers les animaux et dites Alhamdulillah ensemble.',
      quiz: [
        {
          question: 'Comment Souleymane réagit-il en entendant la petite fourmi ?',
          options: ['Il sourit, eut pitié et remercia Allah', 'Il l’ignora', 'Il se fâcha'],
          correctIndex: 0,
          praise: 'Excellent ! La miséricorde envers toute créature est une grande valeur.',
        },
        {
          question: 'Quel oiseau intelligent apporta une nouvelle importante ?',
          options: ['Le pingouin', 'La huppe', 'L’autruche'],
          correctIndex: 1,
          praise: 'Bravo ! C’était la huppe.',
        },
      ],
    },
    nl: {
      title: 'Profeet Soelaiman, de Hop en de Wijze Mier',
      subtitle: 'Vriendelijkheid voor kleine schepselen en dankbaarheid aan Allah',
      paragraphs: [
        'Allah schonk Profeet Soelaiman (vrede zij met hem) een groot koninkrijk en begrip van vogels en dieren, maar hij bleef nederig en dankbaar.',
        'In de Mierenvallei hoorde hij een kleine mier haar zusters waarschuwen. Hij glimlachte vol barmhartigheid, hield zijn leger tegen en dankte Allah.',
        'En via het verhaal van de Hop leren we eerlijkheid en nieuws controleren.',
      ],
      moral: 'Echte kracht betekent barmhartig zijn voor zelfs een kleine mier en Allah danken.',
      quranRef: 'Soera An-Naml (27:15–28)',
      parentTip: 'Praat over goed zorgen voor dieren en zeg samen Alhamdulillah.',
      quiz: [
        {
          question: 'Hoe reageerde Profeet Soelaiman op de kleine mier?',
          options: ['Hij glimlachte, toonde barmhartigheid en dankte Allah', 'Hij negeerde haar', 'Hij werd boos'],
          correctIndex: 0,
          praise: 'Uitstekend! Barmhartigheid voor alle schepselen is prachtig.',
        },
        {
          question: 'Welke slimme vogel bracht belangrijk nieuws?',
          options: ['Pinguïn', 'De Hop', 'Struisvogel'],
          correctIndex: 1,
          praise: 'Knap! Het was de Hop.',
        },
      ],
    },
    de: {
      title: 'Prophet Sulaiman, der Wiedehopf und die weise Ameise',
      subtitle: 'Barmherzigkeit mit kleinen Geschöpfen und Dankbarkeit gegenüber Allah',
      paragraphs: [
        'Allah schenkte Prophet Sulaiman (Friede sei mit ihm) ein großes Königreich und das Verständnis der Sprache der Tiere, doch er blieb bescheiden und dankbar.',
        'Im Tal der Ameisen hörte er eine kleine Ameise ihre Schwestern warnen. Er lächelte warmherzig, schützte sie und dankte Allah.',
        'Durch den Wiedehopf lernen wir zudem Ehrlichkeit und Nachrichten genau zu prüfen.',
      ],
      moral: 'Wahre Stärke bedeutet, selbst eine kleine Ameise zu schützen und Allah zu danken.',
      quranRef: 'Sure An-Naml (27:15–28)',
      parentTip: 'Sprecht über Tierliebe und sagt gemeinsam Alhamdulillah.',
      quiz: [
        {
          question: 'Wie reagierte Prophet Sulaiman auf die kleine Ameise?',
          options: ['Er lächelte, zeigte Barmherzigkeit und dankte Allah', 'Er ignorierte sie', 'Er wurde wütend'],
          correctIndex: 0,
          praise: 'Ausgezeichnet! Mitgefühl mit allen Geschöpfen ist ein schöner Wert.',
        },
        {
          question: 'Welcher kluge Vogel brachte eine wichtige Nachricht?',
          options: ['Pinguin', 'Der Wiedehopf', 'Strauß'],
          correctIndex: 1,
          praise: 'Richtig! Es war der Wiedehopf.',
        },
      ],
    },
    tr: {
      title: 'Hz. Süleyman, Hüdhüd ve Bilge Karınca',
      subtitle: 'Küçük canlılara merhamet ve Allah’a şükür',
      paragraphs: [
        'Allah, Hz. Süleyman’a (aleyhisselam) büyük bir mülk ve kuşların dilini anlama nimeti verdi; o ise hep mütevazı ve şükreden bir kul oldu.',
        'Karınca vadisinden geçerken küçük bir karıncanın uyarısını duydu; tebessüm etti, ordusunu durdurdu ve Allah’a şükretti.',
        'Hüdhüd kuşu hikayesinden ise dürüstlüğü ve haberleri doğrulamayı öğreniyoruz.',
      ],
      moral: 'Gerçek güç, küçücük bir karıncaya bile merhamet etmek ve nimetlere şükretmektir.',
      quranRef: 'Neml Suresi (27:15–28)',
      parentTip: 'Hayvanlara merhamet hakkında konuşun ve birlikte Elhamdülillah deyin.',
      quiz: [
        {
          question: 'Hz. Süleyman küçük karıncayı duyunca ne yaptı?',
          options: ['Tebessüm etti, merhamet gösterdi ve şükretti', 'Umursamadı', 'Kızdı'],
          correctIndex: 0,
          praise: 'Harika! Tüm canlılara merhamet güzel bir İslam ahlakıdır.',
        },
        {
          question: 'Hz. Süleyman’a önemli haber getiren kuş hangisiydi?',
          options: ['Penguen', 'Hüdhüd', 'Devekuşu'],
          correctIndex: 1,
          praise: 'Çok akıllıca! Hüdhüd kuşu.',
        },
      ],
    },
    id: {
      title: 'Nabi Sulaiman, Burung Hudhud, dan Semut Bijak',
      subtitle: 'Kasih sayang pada makhluk kecil dan syukur kepada Allah',
      paragraphs: [
        'Allah memberi Nabi Sulaiman (alaihissalam) kerajaan besar dan kemampuan memahami bahasa burung dan hewan, namun ia tetap rendah hati dan bersyukur.',
        'Di Lembah Semut, ia mendengar seekor semut kecil memperingatkan teman-temannya. Ia tersenyum penuh kasih sayang dan bersyukur kepada Allah.',
        'Dari kisah burung Hudhud, kita belajar kejujuran dan memeriksa kebenaran berita.',
      ],
      moral: 'Kekuatan sejati adalah menyayangi makhluk sekecil semut dan selalu bersyukur kepada Allah.',
      quranRef: 'QS. An-Naml (27:15–28)',
      parentTip: 'Ajak anak berdiskusi tentang menyayangi hewan dan bersama-sama mengucapkan Alhamdulillah.',
      quiz: [
        {
          question: 'Bagaimana sikap Nabi Sulaiman saat mendengar semut kecil?',
          options: ['Tersenyum, menyayangi mereka, dan bersyukur', 'Mengabaikannya', 'Marah'],
          correctIndex: 0,
          praise: 'Hebat! Kasih sayang kepada semua makhluk adalah akhlak mulia.',
        },
        {
          question: 'Burung cerdas apa yang membawa berita penting kepada Nabi Sulaiman?',
          options: ['Penguin', 'Burung Hudhud', 'Burung Unta'],
          correctIndex: 1,
          praise: 'Tepat sekali! Burung Hudhud.',
        },
      ],
    },
    it: {
      title: 'Il Profeta Sulaiman, l’Upupa e la Formica Saggia',
      subtitle: 'Gentilezza verso le piccole creature e gratitudine ad Allah',
      paragraphs: [
        'Allah donò al Profeta Sulaiman (pace su di lui) un grande regno e il dono di comprendere gli uccelli e gli animali, ma rimase sempre umile e grato.',
        'Nella Valle delle Formiche udì una piccola formica avvisare le compagne: sorrise con misericordia, fermò l’esercito e ringraziò Allah.',
        'Dall’upupa impariamo inoltre l’onestà e a verificare sempre le notizie.',
      ],
      moral: 'La vera forza è avere misericordia anche di una piccola formica e ringraziare Allah.',
      quranRef: 'Sura An-Naml (27:15–28)',
      parentTip: 'Parla con tuo figlio del rispetto per gli animali e dite insieme Alhamdulillah.',
      quiz: [
        {
          question: 'Come reagì il Profeta Sulaiman sentendo la piccola formica?',
          options: ['Sorrise, mostrò misericordia e ringraziò Allah', 'La ignorò', 'Si arrabbiò'],
          correctIndex: 0,
          praise: 'Ottimo! La misericordia verso ogni creatura è un grande valore.',
        },
        {
          question: 'Quale uccello portò una notizia importante a Sulaiman?',
          options: ['Pinguino', 'L’Upupa', 'Struzzo'],
          correctIndex: 1,
          praise: 'Bravissimo! Era l’Upupa.',
        },
      ],
    },
  },
  ibrahim_stars: {
    fr: {
      title: 'Le Prophète Ibrahim et la Contemplation des Étoiles',
      subtitle: 'Utiliser son intelligence pour connaître le Créateur de l’univers',
      paragraphs: [
        'Dès son jeune âge, le Prophète Ibrahim (paix sur lui) aimait réfléchir. En observant le ciel nocturne, il vit l’étoile, la lune puis le soleil disparaître tour à tour.',
        'Avec douceur et sagesse, il montra à son peuple que les astres changent et disparaissent, tandis qu’Allah est le Créateur Éternel qui ne disparaît jamais.',
        'Ibrahim était aussi très généreux et construisit la Sainte Kaaba avec son fils Ismaïl.',
      ],
      moral: 'Contempler la beauté du ciel et de la nature guide nos cœurs vers l’amour d’Allah.',
      quranRef: 'Sourate Al-An’am (6:75–79) & Al-Baqarah (2:127)',
      parentTip: 'Observez le ciel étoilé avec votre enfant et réfléchissez ensemble à la création d’Allah.',
      quiz: [
        {
          question: 'Pourquoi Ibrahim a-t-il expliqué que les étoiles et le soleil ne sont pas des dieux ?',
          options: ['Parce qu’ils sont petits', 'Parce qu’ils disparaissent, alors qu’Allah est Éternel', 'Parce qu’ils sont loin'],
          correctIndex: 1,
          praise: 'Bravo ! Allah Seul est le Créateur Éternel.',
        },
        {
          question: 'Quelle maison sacrée Ibrahim a-t-il construite avec Ismaïl ?',
          options: ['La Sainte Kaaba', 'Une forteresse', 'Un phare'],
          correctIndex: 0,
          praise: 'Super ! La Sainte Kaaba est la Qibla des musulmans.',
        },
      ],
    },
    nl: {
      title: 'Profeet Ibrahim en het Overpeinzen van de Sterren',
      subtitle: 'Je nieuwsgierige verstand gebruiken om de Schepper te kennen',
      paragraphs: [
        'Van jongs af aan dacht Profeet Ibrahim (vrede zij met hem) graag diep na. Hij zag een ster, de maan en de zon opkomen en weer ondergaan.',
        'Met zachte wijsheid liet hij zien dat schepselen veranderen en verdwijnen, terwijl Allah de Eeuwige Schepper is.',
        'Samen met zijn zoon Ismail bouwde hij ook de Heilige Kaaba.',
      ],
      moral: 'Kijken naar de schoonheid van de sterren en natuur brengt ons hart dichter bij Allah.',
      quranRef: 'Soera Al-An’am (6:75–79) & Al-Baqarah (2:127)',
      parentTip: 'Kijk vanavond samen naar de sterrenhemel en praat over Allahs wonderlijke schepping.',
      quiz: [
        {
          question: 'Waarom zei Profeet Ibrahim dat sterren en zon geen goden zijn?',
          options: ['Omdat ze klein zijn', 'Omdat ze ondergaan, terwijl Allah Eeuwig is', 'Omdat ze ver zijn'],
          correctIndex: 1,
          praise: 'Knap bedacht! Alleen Allah is de Eeuwige Schepper.',
        },
        {
          question: 'Welk heilig huis bouwde Ibrahim samen met Ismail?',
          options: ['De Heilige Kaaba', 'Een bergfort', 'Een vuurtoren'],
          correctIndex: 0,
          praise: 'Geweldig! De Heilige Kaaba is onze Qibla.',
        },
      ],
    },
    de: {
      title: 'Prophet Ibrahim und das Betrachten der Sterne',
      subtitle: 'Mit wachem Verstand den Schöpfer des Universums erkennen',
      paragraphs: [
        'Schon als Kind dachte Prophet Ibrahim (Friede sei mit ihm) tief nach. Er sah Stern, Mond und Sonne aufgehen und wieder verschwinden.',
        'Voller Weisheit zeigte er seinem Volk, dass Himmelskörper vergänglich sind, während Allah der Ewige Schöpfer ist.',
        'Gemeinsam mit seinem Sohn Ismail errichtete er zudem die Heilige Kaaba.',
      ],
      moral: 'Die Schönheit von Himmel und Natur führt unsere Herzen zur Liebe zu Allah.',
      quranRef: 'Sure Al-An’am (6:75–79) & Al-Baqara (2:127)',
      parentTip: 'Schaut abends gemeinsam in den Sternenhimmel und staunt über Allahs Schöpfung.',
      quiz: [
        {
          question: 'Warum erklärte Ibrahim, dass Sterne und Sonne keine Götter sind?',
          options: ['Weil sie klein sind', 'Weil sie untergehen, während Allah ewig ist', 'Weil sie fern sind'],
          correctIndex: 1,
          praise: 'Klug gedacht! Allein Allah ist der Ewige Schöpfer.',
        },
        {
          question: 'Welches heilige Haus baute Ibrahim mit seinem Sohn Ismail?',
          options: ['Die Heilige Kaaba', 'Eine Bergfestung', 'Einen Leuchtturm'],
          correctIndex: 0,
          praise: 'Super! Die Heilige Kaaba ist die Gebetsrichtung der Muslime.',
        },
      ],
    },
    tr: {
      title: 'Hz. İbrahim ve Yıldızları Tefekkür',
      subtitle: 'Güzel aklımızla kâinatın Yaratıcısını tanımak',
      paragraphs: [
        'Hz. İbrahim (aleyhisselam) küçüklüğünden beri düşünmeyi severdi. Gece gökyüzünde yıldızın, ayın ve güneşin batıp kaybolduğunu gözlemledi.',
        'Hikmetle kavmine, batıp değişen varlıkların ilah olamayacağını, sadece ebedî olan Allah’ın Yaratıcı olduğunu anlattı.',
        'Ayrıca oğlu Hz. İsmail ile birlikte Kâbe-i Muazzama’yı inşa etti.',
      ],
      moral: 'Gökyüzünün ve tabiatın güzelliğini tefekkür etmek kalplerimizi Allah sevgisine götürür.',
      quranRef: 'En’âm Suresi (6:75–79) & Bakara (2:127)',
      parentTip: 'Çocuğunuzla gece yıldızlara bakıp Allah’ın kusursuz düzeni üzerine sohbet edin.',
      quiz: [
        {
          question: 'Hz. İbrahim neden yıldız, ay ve güneşin ilah olmadığını söyledi?',
          options: ['Küçük oldukları için', 'Batıp değiştikleri için, Allah ise ebedîdir', 'Uzak oldukları için'],
          correctIndex: 1,
          praise: 'Harika düşünce! Yalnızca Allah ebedî Yaratıcıdır.',
        },
        {
          question: 'Hz. İbrahim oğlu İsmail ile hangi mübarek evi inşa etti?',
          options: ['Kâbe-i Muazzama', 'Bir dağ kalesi', 'Bir deniz feneri'],
          correctIndex: 0,
          praise: 'Mükemmel! Kâbe tüm Müslümanların kıblesidir.',
        },
      ],
    },
    id: {
      title: 'Nabi Ibrahim dan Merenungi Bintang-Bintang',
      subtitle: 'Menggunakan akal cerdas untuk mengenal Pencipta alam semesta',
      paragraphs: [
        'Sejak kecil, Nabi Ibrahim (alaihissalam) gemar berpikir. Ia melihat bintang, bulan, dan matahari terbit lalu tenggelam.',
        'Dengan lembut dan bijak, ia menjelaskan bahwa semua makhluk berubah dan menghilang, sedangkan Allah Maha Kekal.',
        'Nabi Ibrahim juga membangun Ka’bah yang mulia bersama putranya Nabi Ismail.',
      ],
      moral: 'Merenungi keindahan langit dan alam membimbing hati kita mencintai Allah.',
      quranRef: 'QS. Al-An’am (6:75–79) & Al-Baqarah (2:127)',
      parentTip: 'Ajak anak melihat langit malam dan merenungi keteraturan ciptaan Allah.',
      quiz: [
        {
          question: 'Mengapa Nabi Ibrahim menjelaskan bintang dan matahari bukan Tuhan?',
          options: ['Karena kecil', 'Karena mereka tenggelam, sedangkan Allah Maha Kekal', 'Karena jauh'],
          correctIndex: 1,
          praise: 'Cerdas! Hanya Allah Sang Pencipta Yang Maha Kekal.',
        },
        {
          question: 'Rumah suci apa yang dibangun Nabi Ibrahim bersama Ismail?',
          options: ['Ka’bah yang Mulia', 'Benteng gunung', 'Mercusuar'],
          correctIndex: 0,
          praise: 'Hebat! Ka’bah adalah kiblat kaum Muslimin di seluruh dunia.',
        },
      ],
    },
    it: {
      title: 'Il Profeta Ibrahim e la Contemplazione delle Stelle',
      subtitle: 'Usare la mente curiosa per conoscere il Creatore dell’universo',
      paragraphs: [
        'Fin da piccolo, il Profeta Ibrahim (pace su di lui) amava riflettere. Osservò stella, luna e sole splendere e poi tramontare.',
        'Con dolce saggezza mostrò che gli astri tramontano e mutano, mentre Allah è il Creatore Eterno.',
        'Insieme al figlio Ismail costruì inoltre la Sacra Kaaba.',
      ],
      moral: 'Ammirare la bellezza del cielo e della natura guida il cuore ad amare Allah.',
      quranRef: 'Sura Al-An’am (6:75–79) & Al-Baqara (2:127)',
      parentTip: 'Guardate insieme le stelle stasera e riflettete sulla creazione di Allah.',
      quiz: [
        {
          question: 'Perché Ibrahim spiegò che stelle, luna e sole non sono divinità?',
          options: ['Perché sono piccoli', 'Perché tramontano, mentre Allah è Eterno', 'Perché sono lontani'],
          correctIndex: 1,
          praise: 'Bravissimo! Solo Allah è il Creatore Eterno.',
        },
        {
          question: 'Quale casa sacra costruì Ibrahim con suo figlio Ismail?',
          options: ['La Sacra Kaaba', 'Una fortezza', 'Un faro'],
          correctIndex: 0,
          praise: 'Fantastico! La Sacra Kaaba è la Qibla di tutti i musulmani.',
        },
      ],
    },
  },
  yunus_sea: {
    fr: {
      title: 'Le Prophète Younous et l’Invocation dans la Mer',
      subtitle: 'Revenir vers Allah avec une invocation sincère dans les moments difficiles',
      paragraphs: [
        'Le Prophète Younous (paix sur lui) partit en mer avant la permission d’Allah. Une tempête éclata et une grande baleine l’avala sans lui faire de mal.',
        'Dans les profondeurs sombres, il ne perdit jamais espoir et invoqua Allah sincèrement : « Point de divinité à part Toi ! Gloire à Toi ! J’ai été du nombre des injustes. »',
        'Allah exauça sa prière, le ramena sain et sauf sur le rivage et fit pousser un arbre de courge pour l’abriter.',
      ],
      moral: 'Ne perds jamais espoir : une invocation sincère ouvre toujours les portes du secours.',
      quranRef: 'Sourate Al-Anbiya (21:87–88) & As-Saffat (37:139–148)',
      parentTip: 'Apprenez ensemble la courte invocation de Younous pour les moments d’inquiétude.',
      quiz: [
        {
          question: 'Qu’a fait le Prophète Younous dans le ventre de la baleine ?',
          options: ['Il a perdu espoir', 'Il a glorifié Allah et fait une invocation sincère', 'Il a dormi'],
          correctIndex: 1,
          praise: 'Bravo ! L’invocation sincère a apporté le secours d’Allah.',
        },
        {
          question: 'Quelle plante Allah fit-Il pousser pour abriter Younous ?',
          options: ['Un plant de courge (Yaqtin)', 'Un cactus', 'Un palmier sec'],
          correctIndex: 0,
          praise: 'Super réponse ! La plante de courge protectrice.',
        },
      ],
    },
    nl: {
      title: 'Profeet Yoenoes en het Gebed om Verlichting op Zee',
      subtitle: 'Je met oprechte dua tot Allah wenden in moeilijke momenten',
      paragraphs: [
        'Profeet Yoenoes (vrede zij met hem) ging op zee, waar een storm opstak en een grote walvis hem op bevel van Allah ongedeerd opslokte.',
        'In de duisternis verloor hij de hoop niet en riep Allah oprecht aan met de bekende smeekbede van tasbih en berouw.',
        'Allah verhoorde hem direct, bracht hem veilig aan land en liet een schaduwrijke kalebasplant voor hem groeien.',
      ],
      moral: 'Geef nooit de hoop op — oprechte dua brengt altijd verlichting.',
      quranRef: 'Soera Al-Anbiya (21:87–88) & As-Saffat (37:139–148)',
      parentTip: 'Leer samen de korte dua van Profeet Yoenoes voor momenten van spanning.',
      quiz: [
        {
          question: 'Wat deed Profeet Yoenoes in de buik van de walvis?',
          options: ['Hij gaf de hoop op', 'Hij prees Allah en deed oprechte dua', 'Hij sliep alleen'],
          correctIndex: 1,
          praise: 'Goed gedaan! Oprecht gebed bracht redding van Allah.',
        },
        {
          question: 'Welke plant liet Allah groeien om Yoenoes schaduw te geven?',
          options: ['Een kalebasplant (Yaqtin)', 'Een cactus', 'Een droge palm'],
          correctIndex: 0,
          praise: 'Geweldig antwoord!',
        },
      ],
    },
    de: {
      title: 'Prophet Yunus und das Bittgebet im Meer',
      subtitle: 'Sich in schweren Momenten voller Hoffnung an Allah wenden',
      paragraphs: [
        'Prophet Yunus (Friede sei mit ihm) fuhr aufs Meer, ein Sturm zog auf und ein großer Wal verschluckte ihn auf Befehl Allahs unversehrt.',
        'In der Tiefe verlor er niemals die Hoffnung und rief Allah mit aufrichtiger Lobpreisung und Reue an.',
        'Allah erhörte ihn, brachte ihn sicher ans Ufer und ließ eine schattenspendende Kürbispflanze wachsen.',
      ],
      moral: 'Gib niemals die Hoffnung auf — aufrichtiges Bittgebet öffnet die Tore der Rettung.',
      quranRef: 'Sure Al-Anbiya (21:87–88) & As-Saffat (37:139–148)',
      parentTip: 'Übt gemeinsam das kurze Bittgebet von Prophet Yunus für schwierige Momente.',
      quiz: [
        {
          question: 'Was tat Prophet Yunus im Bauch des Wals?',
          options: ['Er gab auf', 'Er pries Allah und sprach ein aufrichtiges Bittgebet', 'Er schlief nur'],
          correctIndex: 1,
          praise: 'Bravo! Aufrichtiges Bittgebet brachte Allahs Hilfe.',
        },
        {
          question: 'Welche Pflanze ließ Allah am Ufer für Yunus wachsen?',
          options: ['Eine Kürbispflanze (Yaqtin)', 'Einen Kaktus', 'Eine trockene Palme'],
          correctIndex: 0,
          praise: 'Tolle Antwort!',
        },
      ],
    },
    tr: {
      title: 'Hz. Yûnus ve Denizdeki Kurtuluş Duası',
      subtitle: 'Zor anlarda samimi dua ile Allah’a yönelmek',
      paragraphs: [
        'Hz. Yûnus (aleyhisselam) denizde fırtınaya yakalandı ve Allah’ın izniyle büyük bir balık onu zarar vermeden yuttu.',
        'Karanlıklar içinde hiç ümitsizliğe kapılmadı; Allah’ı tesbih ederek samimiyetle dua etti.',
        'Allah duasını kabul etti, onu güvenle sahile çıkardı ve gölgelenmesi için kabak ağacı bitirdi.',
      ],
      moral: 'Durum ne kadar zor olursa olsun asla umudunu kaybetme; samimi dua ferahlık kapılarını açar.',
      quranRef: 'Enbiyâ Suresi (21:87–88) & Sâffât (37:139–148)',
      parentTip: 'Çocuğunuza kaygılandığında okuması için Hz. Yûnus’un kısa duasını öğretin.',
      quiz: [
        {
          question: 'Hz. Yûnus balığın karnındayken ne yaptı?',
          options: ['Ümidini kaybetti', 'Allah’ı tesbih edip samimi dua etti', 'Sadece uyudu'],
          correctIndex: 1,
          praise: 'Aferin! Samimi dua ve tesbih kurtuluşu getirdi.',
        },
        {
          question: 'Allah sahilde Hz. Yûnus için hangi bitkiyi bitirdi?',
          options: ['Kabak ağacı (Yaktin)', 'Dikenli kaktüs', 'Kuru hurma'],
          correctIndex: 0,
          praise: 'Harika cevap!',
        },
      ],
    },
    id: {
      title: 'Nabi Yunus dan Doa Pertolongan di Lautan',
      subtitle: 'Berdoa tulus kepada Allah saat menghadapi kesulitan',
      paragraphs: [
        'Nabi Yunus (alaihissalam) berlayar lalu terjadi badai, dan seekor ikan besar menelannya dengan selamat atas perintah Allah.',
        'Dalam gelapnya lautan, ia tak pernah putus asa dan berdoa tulus memohon ampun kepada Allah.',
        'Allah mengabulkan doanya, menyelamatkannya ke pantai, dan menumbuhkan pohon labu yang teduh untuknya.',
      ],
      moral: 'Jangan pernah putus asa — doa yang tulus selalu membuka jalan pertolongan Allah.',
      quranRef: 'QS. Al-Anbiya (21:87–88) & Ash-Shaffat (37:139–148)',
      parentTip: 'Ajarkan anak menghafal doa pendek Nabi Yunus untuk dibaca saat cemas.',
      quiz: [
        {
          question: 'Apa yang dilakukan Nabi Yunus di dalam perut ikan?',
          options: ['Putus asa', 'Bertasbih dan berdoa tulus kepada Allah', 'Tidur saja'],
          correctIndex: 1,
          praise: 'Hebat! Dzikir dan doa tulus mendatangkan pertolongan Allah.',
        },
        {
          question: 'Tanaman apa yang Allah tumbuhkan untuk menaungi Nabi Yunus?',
          options: ['Pohon labu (Yaqtin)', 'Kaktus berduri', 'Kurma kering'],
          correctIndex: 0,
          praise: 'Jawaban yang sangat tepat!',
        },
      ],
    },
    it: {
      title: 'Il Profeta Yunus e la Preghiera nel Mare',
      subtitle: 'Rivolgersi ad Allah con fiducia nei momenti difficili',
      paragraphs: [
        'Il Profeta Yunus (pace su di lui) affrontò una tempesta in mare e una grande balena lo inghiottì senza fargli alcun male per ordine di Allah.',
        'Nel buio non perse mai la speranza e invocò Allah con sincero pentimento e lode.',
        'Allah esaudì la sua preghiera, lo riportò sano e salvo a riva e fece crescere una pianta di zucca per dargli ombra.',
      ],
      moral: 'Non perdere mai la speranza: la preghiera sincera apre sempre le porte del sollievo.',
      quranRef: 'Sura Al-Anbiya (21:87–88) & As-Saffat (37:139–148)',
      parentTip: 'Imparate insieme la breve invocazione del Profeta Yunus per i momenti di preoccupazione.',
      quiz: [
        {
          question: 'Cosa fece il Profeta Yunus nel ventre della balena?',
          options: ['Perse la speranza', 'Lodò Allah e pregò sinceramente', 'Dormì soltanto'],
          correctIndex: 1,
          praise: 'Bravo! La preghiera sincera portò il soccorso di Allah.',
        },
        {
          question: 'Quale pianta fece crescere Allah per fare ombra a Yunus?',
          options: ['Una pianta di zucca (Yaqtin)', 'Un cactus', 'Una palma secca'],
          correctIndex: 0,
          praise: 'Ottima risposta!',
        },
      ],
    },
  },
  yusuf_forgiveness: {
    fr: {
      title: 'Le Prophète Youssouf — Honnêteté et Pardon',
      subtitle: 'Comment l’intégrité et le pardon forment un dirigeant sage',
      paragraphs: [
        'Le Prophète Youssouf (paix sur lui) traversa de dures épreuves dès son enfance, mais garda toujours son honnêteté et sa noblesse.',
        'Grâce à sa sagesse et à sa planification, Allah lui confia les réserves d’Égypte et il sauva tout un peuple de sept années de famine.',
        'Lorsque ses frères revinrent remplis de regrets, il choisit le pardon plutôt que la vengeance.',
      ],
      moral: 'La piété, la patience et le pardon quand on est fort sont la vraie noblesse.',
      quranRef: 'Sourate Youssouf (Chapitre 12)',
      parentTip: 'Discutez avec votre enfant de l’importance de bien planifier et de savoir pardonner.',
      quiz: [
        {
          question: 'Comment Youssouf accueillit-il ses frères en Égypte ?',
          options: ['Il les punit durement', 'Il leur pardonna et pria pour eux', 'Il les chassa'],
          correctIndex: 1,
          praise: 'Bravo ! Pardonner lorsqu’on a le pouvoir est un grand courage.',
        },
        {
          question: 'Comment Youssouf sauva-t-il l’Égypte de la famine ?',
          options: ['Par une planification sage et le stockage du blé', 'En gaspillant', 'Sans plan'],
          correctIndex: 0,
          praise: 'Parfait ! L’intégrité et la prévoyance sauvent des nations.',
        },
      ],
    },
    nl: {
      title: 'Profeet Yoesoef — Eerlijkheid en Vergeving',
      subtitle: 'Hoe betrouwbaarheid en vergeving een wijze leider vormen',
      paragraphs: [
        'Profeet Yoesoef (vrede zij met hem) doorstond zware beproevingen, maar bleef altijd eerlijk, waardig en vriendelijk.',
        'Door zijn wijsheid en goede planning redde hij heel Egypte van zeven jaar hongersnood.',
        'Toen zijn broers vol spijt voor hem stonden, koos hij voor barmhartigheid en vergeving.',
      ],
      moral: 'Eerlijkheid, geduld en vergeven wanneer je sterk bent zijn ware moed.',
      quranRef: 'Soera Yoesoef (Hoofdstuk 12)',
      parentTip: 'Bespreek samen hoe Yoesoef slim vooruitplande én zijn broers vergaf.',
      quiz: [
        {
          question: 'Hoe behandelde Profeet Yoesoef zijn broers in Egypte?',
          options: ['Hij strafte hen hard', 'Hij vergaf hen en bad om vergeving', 'Hij stuurde hen weg'],
          correctIndex: 1,
          praise: 'Goed gedaan! Vergeven vanuit kracht is ware edelmoedigheid.',
        },
        {
          question: 'Hoe redde Yoesoef Egypte van de droogte?',
          options: ['Met wijze planning en graanopslag', 'Door verspilling', 'Zonder plan'],
          correctIndex: 0,
          praise: 'Precies! Eerlijkheid en slim plannen redden gemeenschappen.',
        },
      ],
    },
    de: {
      title: 'Prophet Yusuf — Ehrlichkeit und Vergebung',
      subtitle: 'Wie Integrität und Verzeihen wahre Größe zeigen',
      paragraphs: [
        'Prophet Yusuf (Friede sei mit ihm) erlebte schwere Prüfungen, bewahrte jedoch stets seine Ehrlichkeit und Güte.',
        'Durch seine Weisheit und kluge Planung rettete er Ägypten vor sieben Jahren Hungersnot.',
        'Als seine Brüder reumütig zu ihm kamen, wählte er Vergebung statt Rache.',
      ],
      moral: 'Gottesbewusstsein, Geduld und Vergeben in einer Position der Stärke sind wahrer Mut.',
      quranRef: 'Sure Yusuf (Kapitel 12)',
      parentTip: 'Sprecht darüber, wie Yusuf kluge Planung mit der Vergebung seiner Brüder verband.',
      quiz: [
        {
          question: 'Wie begegnete Prophet Yusuf seinen Brüdern in Ägypten?',
          options: ['Er bestrafte sie hart', 'Er vergab ihnen und betete für sie', 'Er schickte sie fort'],
          correctIndex: 1,
          praise: 'Super! Zu vergeben, wenn man stark ist, ist wahrer Adel.',
        },
        {
          question: 'Wie rettete Yusuf Ägypten vor der Hungersnot?',
          options: ['Durch kluge Planung und Getreidevorräte', 'Durch Verschwendung', 'Ohne Plan'],
          correctIndex: 0,
          praise: 'Genau richtig! Kluge Planung rettet ganze Gesellschaften.',
        },
      ],
    },
    tr: {
      title: 'Hz. Yûsuf — Doğruluk, Emanet ve Affetmek',
      subtitle: 'Dürüstlük ve affediciliğin bilge bir lideri nasıl şekillendirdiği',
      paragraphs: [
        'Hz. Yûsuf (aleyhisselam) çocukluğundan itibaren zor sınavlardan geçti ama dürüstlüğünden ve güzel ahlakından hiç vazgeçmedi.',
        'Hikmeti ve planlı çalışması sayesinde Mısır’ı yedi yıllık kıtlıktan kurtardı.',
        'Kardeşleri pişman olup karşısına çıktığında intikam yerine onları affetmeyi seçti.',
      ],
      moral: 'Takva, sabır ve güçlü iken affedebilmek en büyük cesarettir.',
      quranRef: 'Yûsuf Suresi (12. Sure)',
      parentTip: 'Hz. Yûsuf’un geleceği planlaması ve kardeşlerini affetmesi üzerine sohbet edin.',
      quiz: [
        {
          question: 'Hz. Yûsuf Mısır’da kardeşlerine nasıl davrandı?',
          options: ['Sertçe cezalandırdı', 'Onları affetti ve bağışlanmaları için dua etti', 'Uzaklaştırdı'],
          correctIndex: 1,
          praise: 'Aferin! Güçlü iken affetmek peygamber ahlakıdır.',
        },
        {
          question: 'Hz. Yûsuf Mısır’ı kıtlıktan nasıl kurtardı?',
          options: ['Hikmetli planlama ve buğdayı koruyarak', 'İsraf ederek', 'Plansızca'],
          correctIndex: 0,
          praise: 'Harika! Emanet ve planlama toplumları kurtarır.',
        },
      ],
    },
    id: {
      title: 'Nabi Yusuf — Kejujuran, Amanah, dan Memaafkan',
      subtitle: 'Bagaimana amanah dan sikap pemaaf membentuk pemimpin bijak',
      paragraphs: [
        'Nabi Yusuf (alaihissalam) melewati ujian berat sejak kecil, namun tetap menjaga kejujuran dan akhlak mulia.',
        'Dengan kecerdasan dan perencanaan matang, ia menyelamatkan Mesir dari tujuh tahun masa paceklik.',
        'Saat saudara-saudaranya datang menyesal, ia memilih memaafkan dengan lapang dada.',
      ],
      moral: 'Takwa, sabar, dan memaafkan saat mampu membalas adalah keberanian sejati.',
      quranRef: 'QS. Yusuf (Surah ke-12)',
      parentTip: 'Diskusikan bersama anak tentang perencanaan masa depan dan indahnya memaafkan.',
      quiz: [
        {
          question: 'Bagaimana sikap Nabi Yusuf kepada saudara-saudaranya di Mesir?',
          options: ['Menghukum mereka keras', 'Memaafkan dan mendoakan ampunan', 'Mengusir mereka'],
          correctIndex: 1,
          praise: 'Hebat! Memaafkan saat berkuasa adalah kemuliaan sejati.',
        },
        {
          question: 'Bagaimana Nabi Yusuf menyelamatkan Mesir dari kelaparan?',
          options: ['Perencanaan bijak dan menyimpan gandum', 'Memboroskan makanan', 'Tanpa rencana'],
          correctIndex: 0,
          praise: 'Tepat sekali! Amanah dan rencana matang menyelamatkan banyak orang.',
        },
      ],
    },
    it: {
      title: 'Il Profeta Yusuf — Onestà e Perdono',
      subtitle: 'Come integrità e perdono formano una guida saggia',
      paragraphs: [
        'Il Profeta Yusuf (pace su di lui) superò prove difficili fin da ragazzo senza mai rinunciare alla sua onestà e gentilezza.',
        'Grazie alla sua saggezza e pianificazione salvò l’Egitto da sette anni di carestia.',
        'Quando i suoi fratelli tornarono pentiti, scelse il perdono al posto della vendetta.',
      ],
      moral: 'Pazienza, rettitudine e perdonare quando si è forti sono vero coraggio.',
      quranRef: 'Sura Yusuf (Capitolo 12)',
      parentTip: 'Parla con tuo figlio di come Yusuf unì pianificazione saggia e perdono.',
      quiz: [
        {
          question: 'Come trattò il Profeta Yusuf i suoi fratelli in Egitto?',
          options: ['Li punì duramente', 'Li perdonò e pregò per loro', 'Li mandò via'],
          correctIndex: 1,
          praise: 'Bravo! Perdonare da una posizione di forza è vera nobiltà.',
        },
        {
          question: 'Come salvò l’Egitto dalla carestia?',
          options: ['Con saggia pianificazione e scorte di grano', 'Sprecando cibo', 'Senza un piano'],
          correctIndex: 0,
          praise: 'Esatto! Integrità e lungimiranza salvano le comunità.',
        },
      ],
    },
  },
  musa_trust: {
    fr: {
      title: 'Le Prophète Moussa et la Confiance Inébranlable en Allah',
      subtitle: 'Courage dans la vérité et certitude qu’Allah est avec nous',
      paragraphs: [
        'Allah protégea le Prophète Moussa (paix sur lui) dès bébé sur le Nil, et il grandit fort, honnête et prêt à aider les autres.',
        'En l’envoyant vers Pharaon avec son frère Haroun, Allah leur demanda de parler avec douceur et politesse.',
        'Devant la mer, Moussa affirma avec certitude : « Non ! Mon Seigneur est avec moi et Il va me guider. » Et Allah ouvrit un chemin dans la mer.',
      ],
      moral: 'Sois courageux pour la vérité avec douceur, toujours sûr qu’Allah est avec toi.',
      quranRef: 'Sourate Ash-Shu’ara (26:61–63) & Ta-Ha (20:43–44)',
      parentTip: 'Parlez de la sérénité que donne la pensée « Allah est avec moi » face aux défis.',
      quiz: [
        {
          question: 'Qu’a dit Moussa face à la mer avec l’armée de Pharaon derrière lui ?',
          options: ['Mon Seigneur est avec moi et Il va me guider', 'Il n’y a aucun espoir', 'Faisons demi-tour'],
          correctIndex: 0,
          praise: 'Super ! C’est la vraie confiance en Allah.',
        },
        {
          question: 'Comment Allah a-t-Il demandé à Moussa et Haroun de parler à Pharaon ?',
          options: ['En criant', 'Avec des paroles douces et polies', 'En se moquant'],
          correctIndex: 1,
          praise: 'Bravo ! La douceur et la politesse sont de grandes qualités.',
        },
      ],
    },
    nl: {
      title: 'Profeet Moesa en Onwankelbaar Vertrouwen in Allah',
      subtitle: 'Moed voor de waarheid en zekerheid dat Allah met ons is',
      paragraphs: [
        'Allah beschermde Profeet Moesa (vrede zij met hem) al als baby op de Nijl, en hij groeide op tot een sterke en behulpzame man.',
        'Toen hij met zijn broer Haroen naar de Farao ging, beval Allah hen om zacht en beleefd te spreken.',
        'Voor de zee zei Moesa vol vertrouwen: “Nee! Mijn Heer is met mij, Hij zal mij leiden.” En Allah spleet de zee.',
      ],
      moral: 'Wees moedig voor de waarheid met zachte woorden, altijd zeker dat Allah met je is.',
      quranRef: 'Soera Asj-Sjoe’ara (26:61–63) & Ta-Ha (20:43–44)',
      parentTip: 'Praat samen over hoe de gedachte “Allah is met mij” rust en moed geeft.',
      quiz: [
        {
          question: 'Wat zei Profeet Moesa toen hij voor de zee stond?',
          options: ['Nee! Mijn Heer is met mij, Hij zal mij leiden', 'Er is geen hoop', 'We gaan terug'],
          correctIndex: 0,
          praise: 'Geweldig! Dat is echt vertrouwen op Allah.',
        },
        {
          question: 'Hoe moesten Moesa en Haroen met de Farao spreken?',
          options: ['Schreeuwend', 'Met zachte en beleefde woorden', 'Spottend'],
          correctIndex: 1,
          praise: 'Goed gedaan! Zachtheid en goede manieren horen bij het geloof.',
        },
      ],
    },
    de: {
      title: 'Prophet Musa und unerschütterliches Gottvertrauen',
      subtitle: 'Mut für die Wahrheit und Gewissheit, dass Allah bei uns ist',
      paragraphs: [
        'Allah beschützte Prophet Musa (Friede sei mit ihm) schon als Baby auf dem Nil, und er wuchs stark, ehrlich und hilfsbereit auf.',
        'Als er mit seinem Bruder Harun zu Pharao geschickt wurde, trug Allah ihnen auf, sanft und höflich zu sprechen.',
        'Am Meer sprach Musa voller Gewissheit: „Nein! Mein Herr ist mit mir, Er wird mich rechtleiten.“ Und Allah teilte das Meer.',
      ],
      moral: 'Sei mutig für die Wahrheit mit sanften Worten und gewiss, dass Allah bei dir ist.',
      quranRef: 'Sure Asch-Schu’ara (26:61–63) & Ta-Ha (20:43–44)',
      parentTip: 'Sprecht darüber, wie der Gedanke „Allah ist mit mir“ ruhigen Mut schenkt.',
      quiz: [
        {
          question: 'Was sagte Prophet Musa angesichts des Meeres?',
          options: ['Nein! Mein Herr ist mit mir, Er wird mich leiten', 'Es gibt keine Hoffnung', 'Wir kehren um'],
          correctIndex: 0,
          praise: 'Super! Das ist echtes Gottvertrauen.',
        },
        {
          question: 'Wie sollten Musa und Harun mit Pharao sprechen?',
          options: ['Mit Geschrei', 'Mit sanften, höflichen Worten', 'Mit Spott'],
          correctIndex: 1,
          praise: 'Gut gemacht! Sanfte Worte zeigen wahre Stärke.',
        },
      ],
    },
    tr: {
      title: 'Hz. Mûsâ ve Sarsılmaz Tevekkül',
      subtitle: 'Hak yolunda cesaret ve Allah’ın bizimle olduğu inancı',
      paragraphs: [
        'Allah, Hz. Mûsâ’yı (aleyhisselam) bebekken Nil nehrinde korudu; güçlü, güvenilir ve yardımsever olarak yetiştirdi.',
        'Kardeşi Hârûn ile Firavun’a gönderildiğinde Allah onlara yumuşak ve edepli söz söylemelerini emretti.',
        'Denizin önünde tam bir güvenle “Asla! Rabbim benimledir, bana yol gösterecektir” dedi ve Allah denizi yardı.',
      ],
      moral: 'Hakkı güzel edeple savunacak kadar cesur ol ve Allah’ın seninle olduğuna daima güven.',
      quranRef: 'Şuarâ Suresi (26:61–63) & Tâhâ (20:43–44)',
      parentTip: 'Çocuğunuzla “Rabbim benimledir” ayetinin verdiği güven üzerine konuşun.',
      quiz: [
        {
          question: 'Hz. Mûsâ denizin önünde ne dedi?',
          options: ['Asla! Rabbim benimledir, bana yol gösterecektir', 'Umut yok', 'Geri dönelim'],
          correctIndex: 0,
          praise: 'Mükemmel! İşte gerçek tevekkül budur.',
        },
        {
          question: 'Allah, Mûsâ ve Hârûn’a Firavun ile nasıl konuşmalarını emretti?',
          options: ['Bağırarak', 'Yumuşak ve edepli sözle', 'Alay ederek'],
          correctIndex: 1,
          praise: 'Aferin! Güzel söz ve edep Müslümanın süsüdür.',
        },
      ],
    },
    id: {
      title: 'Nabi Musa dan Keyakinan Teguh kepada Allah',
      subtitle: 'Berani membela kebenaran dan yakin Allah selalu bersama kita',
      paragraphs: [
        'Allah menjaga Nabi Musa (alaihissalam) sejak bayi di Sungai Nil hingga tumbuh kuat, amanah, dan suka menolong.',
        'Saat diutus bersama saudaranya Harun kepada Fir’aun, Allah memerintahkan mereka berbicara dengan kata-kata lembut dan santun.',
        'Di tepi laut, Nabi Musa berkata yakin: “Sekali-kali tidak! Sesungguhnya Tuhanku bersamaku, Dia akan memberi petunjuk.” Lalu Allah membelah laut.',
      ],
      moral: 'Beranilah dalam kebenaran dengan tutur kata lembut, serta yakin Allah selalu bersamamu.',
      quranRef: 'QS. Asy-Syu’ara (26:61–63) & Thaha (20:43–44)',
      parentTip: 'Ceritakan bagaimana mengingat “Allah bersamaku” menumbuhkan keberanian yang tenang.',
      quiz: [
        {
          question: 'Apa yang dikatakan Nabi Musa saat menghadapi lautan?',
          options: ['Sesungguhnya Tuhanku bersamaku, Dia akan memberi petunjuk', 'Tidak ada harapan', 'Mari kembali'],
          correctIndex: 0,
          praise: 'Hebat! Itulah keyakinan sejati kepada Allah.',
        },
        {
          question: 'Bagaimana Allah memerintahkan Musa dan Harun berbicara kepada Fir’aun?',
          options: ['Dengan berteriak', 'Dengan kata-kata lembut dan santun', 'Dengan mengejek'],
          correctIndex: 1,
          praise: 'Luar biasa! Tutur kata lembut mencerminkan iman yang indah.',
        },
      ],
    },
    it: {
      title: 'Il Profeta Musa e la Fiducia Incrollabile in Allah',
      subtitle: 'Coraggio nella verità e certezza che Allah è sempre con noi',
      paragraphs: [
        'Allah protesse il Profeta Musa (pace su di lui) fin da neonato sul Nilo, facendolo crescere forte, onesto e pronto ad aiutare.',
        'Quando fu inviato al Faraone con il fratello Harun, Allah ordinò loro di parlare con parole gentili e cortesi.',
        'Davanti al mare dichiarò con certezza: «No! Il mio Signore è con me e mi guiderà.» E Allah aprì le acque del mare.',
      ],
      moral: 'Sii coraggioso nella verità con modi gentili, sempre certo che Allah è con te.',
      quranRef: 'Sura Ash-Shu’ara (26:61–63) & Ta-Ha (20:43–44)',
      parentTip: 'Parlate di come ricordare “Allah è con me” doni calma e coraggio nelle sfide.',
      quiz: [
        {
          question: 'Cosa disse il Profeta Musa davanti al mare?',
          options: ['No! Il mio Signore è con me e mi guiderà', 'Non c’è speranza', 'Torniamo indietro'],
          correctIndex: 0,
          praise: 'Fantastico! Questa è vera fiducia in Allah.',
        },
        {
          question: 'Come ordinò Allah a Musa e Harun di parlare al Faraone?',
          options: ['Urlando', 'Con parole gentili e cortesi', 'Deridendolo'],
          correctIndex: 1,
          praise: 'Bravissimo! Parole gentili e buone maniere riflettono la vera fede.',
        },
      ],
    },
  },
};

export function getLocalizedProphetStory(
  story: ProphetStoryItem,
  locale: AppLocale
): LocalizedProphetStory {
  if (locale === 'ar') {
    return {
      title: story.titleAr,
      subtitle: story.subtitleAr,
      paragraphs: story.paragraphsAr,
      moral: story.moralAr,
      quranRef: story.quranRefAr,
      parentTip: story.parentTipAr,
      quiz: story.quiz.map((q) => ({
        question: q.questionAr,
        options: q.optionsAr,
        correctIndex: q.correctIndex,
        praise: q.praiseAr,
      })),
    };
  }
  const translated = locale !== 'en' ? EXTRA_STORY_TRANSLATIONS[story.id]?.[locale] : undefined;
  if (translated) {
    return translated;
  }
  return {
    title: story.titleEn,
    subtitle: story.subtitleEn,
    paragraphs: story.paragraphsEn,
    moral: story.moralEn,
    quranRef: story.quranRefEn,
    parentTip: story.parentTipEn,
    quiz: story.quiz.map((q) => ({
      question: q.questionEn,
      options: q.optionsEn,
      correctIndex: q.correctIndex,
      praise: q.praiseEn,
    })),
  };
}
