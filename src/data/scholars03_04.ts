import type { ScholarEncyclopedia } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

export const SCHOLARS_03_04: ScholarEncyclopedia[] = [
  // 03. SHEIKH MUHAMMAD AL-GHAZALI
  {
    id: 'muhammad-ghazali',
    order: 3,
    monogramAr: 'غ',
    monogramLatin: 'MG',
    name: loc8(
      'الشيخ محمد الغزالي',
      'Sheikh Muhammad Al-Ghazali',
      'Cheikh Muhammad Al-Ghazali',
      'Sheikh Muhammad Al-Ghazali',
      'Scheich Muhammad Al-Ghazali',
      'Şeyh Muhammed el-Gazâlî',
      'Syekh Muhammad Al-Ghazali',
      'Sceicco Muhammad Al-Ghazali'
    ),
    shortName: loc8(
      'الشيخ محمد الغزالي',
      'Sh. Muhammad Al-Ghazali',
      'Ch. M. Al-Ghazali',
      'Sh. M. Al-Ghazali',
      'Sch. M. Al-Ghazali',
      'Muhammed el-Gazâlî',
      'Syekh M. Al-Ghazali',
      'Sh. M. Al-Ghazali'
    ),
    epithet: loc8(
      'عالم الأزهر وأديب الدعوة ومجدّد الفكر والأخلاق',
      'Al-Azhar Scholar · Master of Ethics, Seerah & Renewal',
      'Savant d’Al-Azhar · Maître d’éthique et de Sîra',
      'Al-Azhar Geleerde · Meester in ethiek en Siera',
      'Al-Azhar-Gelehrter · Meister für Ethik und Sira',
      'El-Ezher Âlimi · Ahlak ve Siyer Müceddidi',
      'Ulama Al-Azhar · Pakar Akhlak & Sirah',
      'Sapiente di Al-Azhar · Maestro di etica e Sira'
    ),
    eraAr: '١٣٣٥ – ١٤١٦ هـ · ١٩١٧ – ١٩٩٦ م',
    eraEn: '1917 – 1996 CE · 1335 – 1416 AH',
    primaryCategory: 'tazkiyah',
    categories: ['tazkiyah', 'hadith-seerah', 'tafsir', 'aqidah'],
    azharAccreditation: loc8(
      'تخرّج في كلية أصول الدين بالأزهر الشريف ونال درجة العالمية، وعمل وكيلاً لوزارة الأوقاف وعضواً بمجمع البحوث الإسلامية بالأزهر.',
      'Graduate of Al-Azhar’s Faculty of Usul al-Din (Alimiyyah degree), former Undersecretary of Awqaf, and member of Al-Azhar’s Islamic Research Academy.',
      'Diplômé d’Usul al-Din à Al-Azhar et membre de l’Académie des Recherches Islamiques.',
      'Afgestudeerd aan Al-Azhar (Usul al-Din) en lid van de Academie voor Islamitisch Onderzoek.',
      'Absolvent der Fakultät für Usul al-Din an der Al-Azhar und Mitglied der Forschungsakademie.',
      'El-Ezher Usûlüddîn Fakültesi mezunu ve İslam Araştırmaları Akademisi üyesi.',
      'Lulusan Fakultas Ushuluddin Al-Azhar dan anggota Akademi Riset Islam Al-Azhar.',
      'Laureato in Usul al-Din ad Al-Azhar e membro dell’Accademia di Ricerche Islamiche.'
    ),
    fatwaAlignmentNote: loc8(
      'مؤلفاته في الأخلاق وفقه السيرة والتفسير الموضوعي مراجَعة ومنسجمة مع منهج الأزهر الوسطي في ربط العبادة بحسن الخلق.',
      'His works on character, Seerah, and thematic Tafsir reflect mainstream Al-Azhar moderation linking devotion directly to noble ethics.',
      'Ses œuvres reflètent la modération d’Al-Azhar reliant adoration et éthique.',
      'Zijn werken weerspiegelen de Al-Azhar-lijn waarin aanbidding en ethiek samengaan.',
      'Seine Werke verbinden Frömmigkeit und Ethik im Geist der Al-Azhar-Mäßigung.',
      'Eserleri ibadeti güzel ahlakla buluşturan mutedil El-Ezher çizgisini yansıtır.',
      'Karyanya mencerminkan manhaj wasathiyah Al-Azhar yang memadukan ibadah dan akhlak.',
      'Le sue opere uniscono culto ed etica secondo la linea moderata di Al-Azhar.'
    ),
    biography: loc8(
      'أحد أبرز علماء الأزهر وأدباء الإسلام في القرن العشرين؛ قدّم أكثر من تسعين كتاباً جمعت بين قوة البيان وعمق الفقه المقاصدي، أبرزها «خلق المسلم» و«جدد حياتك» و«فقه السيرة» و«التفسير الموضوعي لسور القرآن».',
      'One of the foremost 20th-century Al-Azhar scholars and authors, writing over ninety classics blending eloquent Arabic prose with purposive jurisprudence—including Muslim’s Character, Renew Your Life, Fiqh al-Seerah, and Thematic Commentary on the Quran.',
      'Grand savant d’Al-Azhar du XXe siècle, auteur de plus de 90 ouvrages dont L’Éthique du Musulman et Renouvelle ta vie.',
      'Vooraanstaand 20e-eeuws Al-Azhar-geleerde en auteur van ruim 90 werken over karakter en Siera.',
      'Prägender Al-Azhar-Gelehrter des 20. Jahrhunderts, Autor von über 90 Werken über Ethik und Sira.',
      '20. yüzyılın önde gelen El-Ezher âlimlerinden; 90’dan fazla eserin müellifi.',
      'Ulama besar Al-Azhar abad ke-20, penulis lebih dari 90 kitab tentang akhlak, sirah, dan tafsir tematik.',
      'Tra i più celebri sapienti di Al-Azhar del XX secolo, autore di oltre 90 opere.'
    ),
    signatureQuoteAr: '«العبادات ليست طقوساً غامضة؛ إنها تمارين أخلاقية يومية لتطهير القلب واستقامة السلوك.»',
    signatureQuoteEn: '“Acts of worship are not hollow rituals; they are daily moral disciplines to purify the heart and straighten conduct.”',
    landmarkWorksAr: [
      'خُلق المسلم',
      'جدّد حياتك',
      'فقه السيرة النبوية',
      'نحو تفسير موضوعي لسور القرآن الكريم',
    ],
    landmarkWorksEn: [
      'Muslim’s Character (Khuluq al-Muslim)',
      'Renew Your Life (Jaddid Hayatak)',
      'Jurisprudence of the Prophetic Biography (Fiqh al-Seerah)',
      'A Thematic Commentary on the Quran',
    ],
    volumes: [
      {
        id: 'mg-v1',
        number: 1,
        classification: 'tazkiyah',
        title: loc8(
          'المجلد الأول: خُلق المسلم وجدّد حياتك',
          'Volume 1: Muslim’s Character & Renew Your Life',
          'Volume 1 : L’Éthique du Musulman et Renouvelle ta vie',
          'Deel 1: Karakter van de moslim & Vernieuw je leven',
          'Band 1: Der Charakter des Muslims & Erneuere dein Leben',
          '1. Cilt: Müslümanın Ahlakı ve Hayatını Yenile',
          'Jilid 1: Akhlak Seorang Muslim & Perbarui Hidupmu',
          'Volume 1: Il carattere del musulmano e Rinnova la tua vita'
        ),
        subtitle: loc8(
          'الصدق والأمانة وسلامة الصدر من القلق والضغينة',
          'Truthfulness, trustworthiness, and freeing the heart from anxiety and malice',
          'Véracité, loyauté et apaisement du cœur',
          'Eerlijkheid, betrouwbaarheid en innerlijke rust',
          'Wahrhaftigkeit, Treue und Befreiung von Sorge und Groll',
          'Doğruluk, emanet ve kalbi kin ile kaygıdan arındırmak',
          'Kejujuran, amanah, dan membersihkan hati dari cemas serta dendam',
          'Veridicità, lealtà e serenità del cuore'
        ),
        chapters: [
          {
            id: 'mg-v1-c1',
            category: 'tazkiyah',
            title: loc8(
              'الصدق والأمانة: عمود الإسلام الأخلاقي وبناء الثقة',
              'Truthfulness & Trustworthiness: The Moral Pillar of Society',
              'Véracité et loyauté : pilier moral de la société',
              'Waarachtigheid en betrouwbaarheid als pijler van vertrouwen',
              'Wahrhaftigkeit und Treue als Fundament der Gesellschaft',
              'Doğruluk ve Emanet: Toplumsal Güvenin Temeli',
              'Kejujuran dan Amanah: Pilar Akhlak & Kepercayaan',
              'Veridicità e lealtà: pilastro morale della società'
            ),
            summary: loc8(
              'ربط الصلاة والصيام باستقامة اللسان وأمانة العمل والكلمة.',
              'Linking prayer and fasting directly to honest speech and faithful public duty.',
              'Relier prière et jeûne à la droiture de la parole et du travail.',
              'Gebed en vasten verbinden met eerlijke spraak en betrouwbaar werk.',
              'Gebet und Fasten mit ehrlicher Rede und verlässlicher Arbeit verbinden.',
              'Namaz ve orucu dil doğruluğu ve iş emanetiyle birleştirmek.',
              'Menghubungkan ibadah dengan kejujuran lisan dan amanah kerja.',
              'Collegare preghiera e digiuno a parole oneste e lealtà nel lavoro.'
            ),
            bodyAr:
              'يقرّر الشيخ محمد الغزالي في «خلق المسلم» أن الإسلام يبني الإنسان الصادق أولاً؛ فالصلاة التي لا تنهى عن الفحشاء والمنكر، والصيام الذي لا يُهذّب اللسان عن الكذب، عباداتٌ تحتاج إلى استعادة روحها.\n\nوالأمانة تشمل حفظ الودائع، وأمانة الوظيفة العامة، وأمانة الكلمة والمشورة، وأمانة تربية الأبناء، وبقدر ما تسود الأمانة ينهض المجتمع وتأمن القلوب.',
            bodyEn:
              'In Muslim’s Character, Sheikh Muhammad Al-Ghazali stresses that Islam builds an honest conscience first: prayer that fails to restrain wrongdoing or fasting that leaves the tongue indulging in lies has lost its transforming soul.\n\nTrustworthiness extends beyond financial deposits to public duty, honest counsel, honoring time, and raising children faithfully.',
            keyRulingsAr: [
              'الصدق في القول والعمل أساس الإيمان، ويحرم الغش مع المسلم وغير المسلم.',
              'الأمانة تشمل المال والكلمة والوظيفة وحفظ أسرار الناس.',
            ],
            keyRulingsEn: [
              'Truthfulness is foundational; deceit is forbidden in dealings with all people.',
              'Trustworthiness covers wealth, speech, public responsibility, and confidentiality.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ»',
              translationEn: '“Hold fast to truthfulness, for truthfulness leads to righteousness, and righteousness leads to Paradise.”',
              sourceAr: 'متفق عليه: البخاري (٦٠٩٤) ومسلم (٢٦٠٧) — حديث صحيح',
              sourceEn: 'Sahih al-Bukhari (6094) & Sahih Muslim (2607) — Sahih',
            },
            sourceCitationAr: 'كتاب «خلق المسلم» للشيخ محمد الغزالي.',
            sourceCitationEn: 'Khuluq al-Muslim by Sheikh Muhammad Al-Ghazali.',
            azharVerificationNoteAr: 'من أمهات كتب الأخلاق الإسلامية المعتمدة في الثقافة الأزهرية.',
            azharVerificationNoteEn: 'A celebrated cornerstone of Al-Azhar ethical literature.',
            keywords: ['خلق المسلم', 'الصدق', 'الأمانة', 'محمد الغزالي', 'honesty'],
          },
          {
            id: 'mg-v1-c2',
            category: 'tazkiyah',
            title: loc8(
              'جدّد حياتك: التغلب على القلق والضغينة بالصفح والتفاؤل',
              'Renew Your Life: Overcoming Anxiety & Grudges with Hope',
              'Renouvelle ta vie : vaincre anxiété et rancune par le pardon',
              'Vernieuw je leven: angst en wrok overwinnen met vergeving',
              'Erneuere dein Leben: Sorge und Groll durch Vergebung überwinden',
              'Hayatını Yenile: Kaygı ve Kinden Kurtulup Umutla Yaşamak',
              'Perbarui Hidupmu: Mengatasi Cemas & Dendam dengan Pemaafan',
              'Rinnova la tua vita: superare ansia e rancore con il perdono'
            ),
            summary: loc8(
              'عيش اليوم الحاضر بعملٍ مثمر وقلبٍ أبيض صافٍ خالٍ من الحقد.',
              'Living today with purposeful action and a pure, forgiving heart.',
              'Vivre au présent avec un cœur clair et sans rancune.',
              'Vandaag leven met een schoon en vergevingsgezind hart.',
              'Den heutigen Tag sinnvoll und mit reinem, vergebendem Herzen leben.',
              'Bugünü verimli değerlendirmek ve kalbi kinden arındırmak.',
              'Menjalani hari ini dengan produktif dan hati bersih dari dendam.',
              'Vivere il presente con cuore limpido e libero dal rancore.'
            ),
            bodyAr:
              'يعالج الشيخ محمد الغزالي في «جدّد حياتك» علل القلق المعاصر بميزان القرآن والسنّة، فيدعو الإنسان أن يعيش في حدود يومه بعملٍ متقن دون أن يترك ندم الماضي أو أوهام المستقبل تسرق منه الحاضر.\n\nويحذّر من سمّ الضغينة والحقد؛ فالعفو صيانةٌ لقلبك من الاحتراق الداخلي ومفتاحٌ للسكينة الدائمة.',
            bodyEn:
              'In Renew Your Life, Sheikh Al-Ghazali heals modern anxiety through Quranic wisdom, advising believers to live productively within today without letting past regret or imagined worry steal peace.\n\nForgiveness shields the heart from inner erosion and opens lasting serenity.',
            keyRulingsAr: [
              'سلامة الصدر من الغل والحسد من أعظم أسباب طمأنينة الدنيا ورفعة الآخرة.',
              'العمل الجادّ مع حسن الظن بالله يبدّد القلق والتشاؤم.',
            ],
            keyRulingsEn: [
              'A heart free from malice brings inner peace and high rank in the Hereafter.',
              'Steady effort paired with hope in God dispels chronic worry.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ﴾',
              translationEn: '“Those who restrain anger and who pardon the people—and Allah loves the doers of good.”',
              sourceAr: 'سورة آل عمران: ١٣٤',
              sourceEn: 'Surah Al-Imran 3:134',
            },
            sourceCitationAr: 'كتاب «جدّد حياتك» للشيخ محمد الغزالي.',
            sourceCitationEn: 'Jaddid Hayatak by Sheikh Muhammad Al-Ghazali.',
            azharVerificationNoteAr: 'متوافق مع الإرشاد النفسي والأخلاقي الإسلامي المعتمد.',
            azharVerificationNoteEn: 'Aligned with authentic Islamic spiritual ethics.',
            keywords: ['جدد حياتك', 'القلق', 'العفو', 'التسامح', 'forgiveness'],
          },
        ],
      },
      {
        id: 'mg-v2',
        number: 2,
        classification: 'hadith-seerah',
        title: loc8(
          'المجلد الثاني: فقه السيرة النبوية — دروس الرحمة والقيادة',
          'Volume 2: Fiqh al-Seerah — Mercy & Wise Leadership',
          'Volume 2 : Fiqh de la Sîra — Miséricorde et sagesse',
          'Deel 2: Fiqh van de Siera — Barmhartigheid en leiderschap',
          'Band 2: Fiqh der Sira — Barmherzigkeit und Führung',
          '2. Cilt: Fıkhu’s-Sîre — Merhamet ve Önderlik Dersleri',
          'Jilid 2: Fiqhus Sirah — Pelajaran Rahmat & Kepemimpinan',
          'Volume 2: Fiqh della Sira — Misericordia e guida'
        ),
        subtitle: loc8(
          'المؤاخاة في المدينة، ووثيقة التعايش، والعفو النبوي يوم فتح مكة',
          'Brotherhood in Madinah, civic justice, and clemency at the Opening of Makkah',
          'Fraternité à Médine, justice civique et pardon à La Mecque',
          'Broederschap in Medina, rechtvaardigheid en vergeving in Mekka',
          'Geschwisterlichkeit in Medina und Großmut bei der Einnahme Mekkas',
          'Medine’de kardeşlik, adalet ve Mekke fethindeki büyük af',
          'Ukhuwah di Madinah, Piagam Madinah, dan ampunan Fathu Makkah',
          'Fratellanza a Medina, giustizia civica e clemenza alla Mecca'
        ),
        chapters: [
          {
            id: 'mg-v2-c1',
            category: 'hadith-seerah',
            title: loc8(
              'المؤاخاة في المدينة وبناء المجتمع المتكافل على العدل',
              'Brotherhood in Madinah: Building a Compassionate Society',
              'La fraternité à Médine : bâtir une société solidaire',
              'Broederschap in Medina: bouwen aan een rechtvaardige samenleving',
              'Geschwisterlichkeit in Medina: Aufbau einer gerechten Gesellschaft',
              'Medine’de Kardeşlik ve Adalet Temelli Toplum İnşası',
              'Persaudaraan di Madinah: Membangun Masyarakat Adil',
              'La fratellanza a Medina: costruire una società giusta'
            ),
            summary: loc8(
              'المسجد والمؤاخاة وصحيفة المدينة ركائز العمران والتعايش الكريم.',
              'The Mosque, brotherhood, and the Charter of Madinah as foundations of civic peace.',
              'La mosquée, la fraternité et la Charte de Médine comme socles civiques.',
              'De moskee, broederschap en het Handvest van Medina als fundament.',
              'Moschee, Geschwisterlichkeit und Verfassung von Medina als gesellschaftliche Basis.',
              'Mescid, kardeşlik ve Medine Vesikası ile medeniyet inşası.',
              'Masjid, ukhuwah, dan Piagam Madinah sebagai fondasi peradaban.',
              'Moschea, fratellanza e Carta di Medina come pilastri civili.'
            ),
            bodyAr:
              'يستخلص الشيخ الغزالي في «فقه السيرة» أعظم الدروس من أول خطوات النبي ﷺ في المدينة: بناء المسجد مركزاً للعلم والشورى، ثم المؤاخاة بين المهاجرين والأنصار لتذويب العصبيات، ثم كتابة «صحيفة المدينة» التي أرست العدل والتعاون وحفظ الحقوق.',
            bodyEn:
              'In Fiqh al-Seerah, Sheikh Al-Ghazali highlights the Prophet’s ﷺ opening steps in Madinah: building the Mosque as a house of learning, forging brotherhood to dissolve tribalism, and establishing the Charter of Madinah guaranteeing justice and civic solidarity.',
            keyRulingsAr: [
              'المؤاخاة والتكافل وحفظ حقوق الجار والوفاء بالعهود أركان ثابتة في المجتمع المسلم.',
              'الرحمة والرفق هما الأصل في الدعوة وفي التعامل مع جميع الناس.',
            ],
            keyRulingsEn: [
              'Solidarity, honoring neighbors, and keeping covenants are core pillars of Islamic civic life.',
              'Gentleness and fairness govern calling to good and interacting with everyone.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾',
              translationEn: '“And We have not sent you, [O Muhammad], except as a mercy to the worlds.”',
              sourceAr: 'سورة الأنبياء: ١٠٧',
              sourceEn: 'Surah Al-Anbiya 21:107',
            },
            sourceCitationAr: 'كتاب «فقه السيرة» للشيخ محمد الغزالي.',
            sourceCitationEn: 'Fiqh al-Seerah by Sheikh Muhammad Al-Ghazali.',
            azharVerificationNoteAr: 'مرجع تربوي وتاريخي مشهور ومعتمد في دراسة السيرة بالأزهر.',
            azharVerificationNoteEn: 'Respected educational Seerah reference in Al-Azhar circles.',
            keywords: ['فقه السيرة', 'المؤاخاة', 'المدينة', 'seerah'],
          },
          {
            id: 'mg-v2-c2',
            category: 'hadith-seerah',
            title: loc8(
              'فتح مكة والعفو عند المقدرة: قمة النبل النبوي',
              'The Opening of Makkah & Forgiveness from Strength',
              'L’ouverture de La Mecque et le pardon en position de force',
              'De bevrijding van Mekka en vergeving vanuit kracht',
              'Die Einnahme Mekkas und Vergebung aus Stärke',
              'Mekke’nin Fethi ve Güçlüyken Affetmenin Zirvesi',
              'Fathu Makkah dan Kemuliaan Memaafkan Saat Berkuasa',
              'La conquista della Mecca e il perdono dalla forza'
            ),
            summary: loc8(
              'كيف قابل النبي ﷺ سنوات الأذى بقوله الخالد: «اذهبوا فأنتم الطلقاء».',
              'Answering years of hostility with enduring clemency: “Go, for you are free.”',
              'Répondre à des années d’hostilité par un pardon historique.',
              'Jaren van vervolging beantwoorden met edelmoedige vergeving.',
              'Jahrelange Feindschaft mit historischer Großmut beantworten.',
              'Yıllarca süren eziyete “Gidiniz, serbestsiniz” affıyla karşılık vermek.',
              'Membalas penindasan bertahun-tahun dengan ampunan agung.',
              'Rispondere ad anni di ostilità con clemenza storica.'
            ),
            bodyAr:
              'يصف الشيخ الغزالي دخول النبي ﷺ مكة فاتحاً مطأطئاً رأسه تواضعاً لله لا يختال ولا ينتقم، ثم مخاطبته من أخرجوه وآذوا أصحابه بقوله: «لا تثريب عليكم اليوم، اذهبوا فأنتم الطلقاء»؛ ليعلم كل إنسان أن أعظم الشجاعة هي العفو عند المقدرة.',
            bodyEn:
              'Sheikh Al-Ghazali depicts the Prophet ﷺ entering Makkah with head bowed in humility before God and addressing former persecutors with the words of Yusuf: “No blame upon you today; go, for you are free”—teaching that highest courage is mercy in victory.',
            keyRulingsAr: [
              'أعظم الشجاعة هي العفو عند المقدرة والتواضع لله عند التمكين.',
              'القلوب تُفتح بالرحمة والعدل لا بالقسوة والانتقام.',
            ],
            keyRulingsEn: [
              'Highest courage is forgiving when able to retaliate and staying humble in success.',
              'Hearts are won through mercy and justice, never harshness.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ۚ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ﴾',
              translationEn: '“Repel [evil] by that which is better.”',
              sourceAr: 'سورة فصلت: ٣٤',
              sourceEn: 'Surah Fussilat 41:34',
            },
            sourceCitationAr: 'كتاب «فقه السيرة» للشيخ محمد الغزالي — باب فتح مكة.',
            sourceCitationEn: 'Fiqh al-Seerah — Opening of Makkah.',
            azharVerificationNoteAr: 'متفق عليه في كتب السيرة الصحيحة ومنهج الأزهر التربوي.',
            azharVerificationNoteEn: 'Established across authentic Seerah references.',
            keywords: ['فتح مكة', 'العفو', 'التواضع', 'makkah'],
          },
        ],
      },
      {
        id: 'mg-v3',
        number: 3,
        classification: 'tafsir',
        title: loc8(
          'المجلد الثالث: التفسير الموضوعي والسنّة في ضوء المقاصد',
          'Volume 3: Thematic Tafsir & Sunnah in Light of Objectives',
          'Volume 3 : Tafsîr thématique et Sunna à la lumière des finalités',
          'Deel 3: Thematische Tafsier en de Soenna in context',
          'Band 3: Thematischer Tafsir und Sunna im Licht der Ziele',
          '3. Cilt: Konulu Tefsir ve Makâsıd Işığında Sünnet',
          'Jilid 3: Tafsir Tematik & Memahami Sunnah Secara Utuh',
          'Volume 3: Tafsir tematico e Sunna alla luce delle finalità'
        ),
        subtitle: loc8(
          'المحاور الخمسة للقرآن ووحدة السورة والجمع بين الإسناد وفقه المتن',
          'Five Quranic axes, Surah unity, and uniting Isnad rigor with juristic comprehension',
          'Les cinq axes du Coran et l’harmonie entre texte et finalités',
          'De vijf thema’s van de Koran en samenhang tussen tekst en doel',
          'Die fünf Leitachsen des Korans und methodische Sunna-Deutung',
          'Kur’an’ın beş ana mihveri ve sened-metin bütünlüğü',
          'Lima poros utama Al-Qur’an dan keterpaduan sanad dengan fikih matan',
          'I cinque assi coranici e l’armonia tra testo e finalità'
        ),
        chapters: [
          {
            id: 'mg-v3-c1',
            category: 'tafsir',
            title: loc8(
              'المحاور الخمسة للقرآن الكريم ووحدة الموضوع في كل سورة',
              'The Five Axes of the Quran & Thematic Unity of Every Surah',
              'Les cinq axes du Coran et l’unité de chaque sourate',
              'De vijf thema’s van de Koran en eenheid van elke soera',
              'Die fünf Leitachsen des Korans und Einheit jeder Sure',
              'Kur’an’ın Beş Ana Mihveri ve Sure Bütünlüğü',
              'Lima Poros Utama Al-Qur’an dan Kesatuan Tema Surah',
              'I cinque assi del Corano e l’unità di ogni sura'
            ),
            summary: loc8(
              'فهم السورة بوصفها وحدةً متماسكة تجمع التوحيد والكون والقصص والآخرة والتشريع.',
              'Reading every Surah as a coherent whole uniting creed, cosmos, stories, Hereafter, and ethics.',
              'Lire chaque sourate comme un tout cohérent autour de cinq grands axes.',
              'Elke soera lezen als een samenhangend geheel rond vijf kernthema’s.',
              'Jede Sure als stimmiges Ganzes entlang der fünf Leitachsen erschließen.',
              'Her sureyi Tevhid, Kâinat, Kıssalar, Ahiret ve Ahlak ekseninde kavramak.',
              'Memahami setiap surah sebagai kesatuan utuh dalam lima poros utama.',
              'Leggere ogni sura come unità coerente attorno a cinque assi.'
            ),
            bodyAr:
              'يرى الشيخ محمد الغزالي أن النظر إلى السورة بوصفها وحدةً متماسكة ذات محورٍ جامعٍ يربط مطلعها بخاتمتها يحمي القارئ من اقتطاع آيةٍ عن سياقها. وقد جمع مضامين القرآن في خمسة محاور: الله الواحد، والكون، والقصص القرآني، والبعث والجزاء، والتربية والتشريع.',
            bodyEn:
              'Sheikh Al-Ghazali shows that reading each Surah as an integrated architectural whole prevents taking verses out of context, synthesizing the Quran around five axes: the One God, the cosmos, prophetic stories, the Hereafter, and ethics with law.',
            keyRulingsAr: [
              'فهم الآية داخل سياق سورتها يمنع التفسير المبتور.',
              'التدبّر الموضوعي يكمّل التفسير بالمأثور ويكشف تناسق الوحي.',
            ],
            keyRulingsEn: [
              'Reading verses in their Surah context prevents fragmented misreadings.',
              'Thematic reflection complements classical verse-by-verse Tafsir.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿كِتَابٌ أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ مِن لَّدُنْ حَكِيمٍ خَبِيرٍ﴾',
              translationEn: '“A Book whose verses are perfected and then presented in detail from [one who is] Wise and Acquainted.”',
              sourceAr: 'سورة هود: ١',
              sourceEn: 'Surah Hud 11:1',
            },
            sourceCitationAr: 'كتاب «المحاور الخمسة للقرآن الكريم» و«نحو تفسير موضوعي» — الشيخ محمد الغزالي.',
            sourceCitationEn: 'The Five Axes of the Quran — Sheikh Muhammad Al-Ghazali.',
            azharVerificationNoteAr: 'معتمد في دراسات التفسير الموضوعي بكلية أصول الدين بالأزهر.',
            azharVerificationNoteEn: 'Taught in thematic Tafsir courses at Al-Azhar.',
            keywords: ['التفسير الموضوعي', 'المحاور الخمسة', 'وحدة السورة', 'tafsir'],
          },
          {
            id: 'mg-v3-c2',
            category: 'aqidah',
            title: loc8(
              'فهم السنّة النبوية بين صحة الإسناد ومقاصد الشريعة',
              'Understanding the Sunnah: Isnad Rigor & Shariah Objectives',
              'Comprendre la Sunna entre rigueur de l’Isnad et finalités',
              'De Soenna begrijpen met Isnad-precisie en doelstellingen',
              'Die Sunna verstehen durch Überlieferungsprüfung und Ziele',
              'Sahih Sened ve Makâsıd Bütünlüğünde Sünneti Anlamak',
              'Memahami Sunnah melalui Kesahihan Sanad dan Maqashid',
              'Comprendere la Sunna tra rigore dell’Isnad e finalità'
            ),
            summary: loc8(
              'الجمع المنهجي بين علم المحدثين وفقه الفقهاء وفق أصول الأزهر الشريف.',
              'Uniting Hadith authentication with juristic comprehension in Al-Azhar methodology.',
              'Allier rigueur des traditionnistes et compréhension des juristes.',
              'Hadith-verificatie verbinden met juridisch inzicht van geleerden.',
              'Hadith-Prüfung mit juristischem Gesamtverständnis vereinen.',
              'Muhaddislerin titizliği ile fakihlerin kavrayışını birleştirmek.',
              'Memadukan ketelitian ahli hadis dan keluasan pemahaman ahli fikih.',
              'Unire il rigore dei tradizionisti con la visione dei giuristi.'
            ),
            bodyAr:
              'يدعو الشيخ الغزالي إلى الجمع بين علم المحدثين وفقه الفقهاء؛ فالحديث الصحيح لا يعارض القرآن الكريم ولا العدل، وإنما يقع الإشكال عند قراءة نصٍ جزئي بمعزل عن بقية الروايات وأسباب الورود. وتقرّر أصول الأزهر أن السنّة الصحيحة المصدر الثاني المبيّن للقرآن.',
            bodyEn:
              'Sheikh Al-Ghazali advocates uniting Hadith authentication with juristic synthesis: authentic Sunnah never contradicts the Quran or justice; confusion arises only from isolating a single narration from related texts and context.',
            keyRulingsAr: [
              'السنّة الصحيحة وحيٌ مبيّن للقرآن الكريم، ولا يُردّ الحديث الثابت بالهوى.',
              'فهم الحديث يتطلب جمع الروايات ومعرفة سبب الورود ومقاصد الشريعة.',
            ],
            keyRulingsEn: [
              'Authentic Sunnah clarifies the Quran and is honored through rigorous verification.',
              'Sound understanding gathers related narrations, context, and legal objectives.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَأَنزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ﴾',
              translationEn: '“And We revealed to you the message that you may make clear to the people what was sent down to them.”',
              sourceAr: 'سورة النحل: ٤٤',
              sourceEn: 'Surah An-Nahl 16:44',
            },
            sourceCitationAr: 'مؤلفات الشيخ محمد الغزالي مضبوطةً بأصول مجمع البحوث الإسلامية بالأزهر.',
            sourceCitationEn: 'Selected works of Sheikh Muhammad Al-Ghazali reviewed with Al-Azhar Usul.',
            azharVerificationNoteAr: 'مضبوط بقواعد علم الحديث وأصول الفقه المعتمدة في الأزهر الشريف.',
            azharVerificationNoteEn: 'Anchored in classical Hadith science and Al-Azhar Usul al-Fiqh.',
            keywords: ['السنة', 'فقه الحديث', 'مقاصد الشريعة', 'sunnah'],
          },
        ],
      },
    ],
  },

  // 04. SHEIKH SAYYID SABIQ
  {
    id: 'sayyid-sabiq',
    order: 4,
    monogramAr: 'س',
    monogramLatin: 'SS',
    name: loc8(
      'الشيخ السيد سابق',
      'Sheikh Sayyid Sabiq',
      'Cheikh Sayyid Sabiq',
      'Sheikh Sayyid Sabiq',
      'Scheich Sayyid Sabiq',
      'Şeyh Seyyid Sâbık',
      'Syekh Sayyid Sabiq',
      'Sceicco Sayyid Sabiq'
    ),
    shortName: loc8(
      'الشيخ السيد سابق',
      'Sh. Sayyid Sabiq',
      'Ch. Sayyid Sabiq',
      'Sh. Sayyid Sabiq',
      'Sch. Sayyid Sabiq',
      'Seyyid Sâbık',
      'Syekh Sayyid Sabiq',
      'Sh. Sayyid Sabiq'
    ),
    epithet: loc8(
      'عالم الأزهر ومؤلف موسوعة «فقه السنّة»',
      'Al-Azhar Jurist · Author of “Fiqh al-Sunnah”',
      'Juriste d’Al-Azhar · Auteur de « Fiqh as-Sunna »',
      'Al-Azhar Rechtsgeleerde · Auteur van “Fiqh as-Soenna”',
      'Al-Azhar-Rechtsgelehrter · Autor von „Fiqh as-Sunna“',
      'El-Ezher Fakihi · “Fıkhu’s-Sünne” Müellifi',
      'Ulama Fikih Al-Azhar · Penulis “Fiqhus Sunnah”',
      'Giurista di Al-Azhar · Autore di “Fiqh as-Sunna”'
    ),
    eraAr: '١٣٣٣ – ١٤٢٠ هـ · ١٩١٥ – ٢٠٠٠ م',
    eraEn: '1915 – 2000 CE · 1333 – 1420 AH',
    primaryCategory: 'fiqh',
    categories: ['fiqh', 'aqidah'],
    azharAccreditation: loc8(
      'تخرّج في كلية الشريعة بالأزهر الشريف وعمل وكيلاً لإدارة الثقافة بوزارة الأوقاف وأستاذاً للفقه المقارن، وموسوعته «فقه السنّة» من أوسع كتب الفقه الميسّر اعتماداً.',
      'Graduate of Al-Azhar’s Faculty of Shariah and professor of comparative jurisprudence; author of the globally respected “Fiqh al-Sunnah”.',
      'Diplômé de la faculté de Charia d’Al-Azhar et auteur de « Fiqh as-Sunna ».',
      'Afgestudeerd aan de Faculteit Shariah van Al-Azhar; auteur van “Fiqh as-Soenna”.',
      'Absolvent der Scharia-Fakultät der Al-Azhar; Autor von „Fiqh as-Sunna“.',
      'El-Ezher Şeriat Fakültesi mezunu; “Fıkhu’s-Sünne” müellifi.',
      'Lulusan Fakultas Syariah Al-Azhar; penulis ensiklopedia populer “Fiqhus Sunnah”.',
      'Laureato in Shariah ad Al-Azhar; autore del celebre “Fiqh as-Sunna”.'
    ),
    fatwaAlignmentNote: loc8(
      'تُعرض أحكام «فقه السنّة» مع بيان الاتفاق والخلاف المعتبر بين المذاهب الأربعة ومراعاة المعتمد بدار الإفتاء المصرية.',
      'Rulings from Fiqh al-Sunnah are presented alongside four-madhhab consensus and Dar al-Ifta al-Misriyyah guidance.',
      'Les avis de Fiqh as-Sunna sont exposés avec les quatre écoles reconnues.',
      'Uitspraken uit Fiqh as-Soenna met respect voor de vier erkende rechtsscholen.',
      'Lehren aus Fiqh as-Sunna im Einklang mit den vier anerkannten Rechtsschulen.',
      'Fıkhu’s-Sünne hükümleri dört mezhep ve El-Ezher yaklaşımıyla birlikte sunulur.',
      'Hukum Fiqhus Sunnah disajikan lengkap dengan pandangan empat mazhab muktabar.',
      'Norme del Fiqh as-Sunna esposte in armonia con le quattro scuole giuridiche.'
    ),
    biography: loc8(
      'عالمٌ أزهريٌّ فقيهٌ كرّس حياته لتقريب الفقه الإسلامي للناس بلغةٍ واضحةٍ مبنيةٍ على الدليل من الكتاب والسنّة في موسوعته الخالدة «فقه السنّة» (٣ مجلدات شاملة) وكتابه «العقائد الإسلامية».',
      'An Al-Azhar jurist who dedicated his life to presenting clear, evidence-based Islamic law in his landmark three-volume “Fiqh al-Sunnah” and “Islamic Creed”.',
      'Juriste d’Al-Azhar ayant rendu le Fiqh accessible sur la base du Coran et de la Sunna.',
      'Al-Azhar-geleerde die de islamitische rechtsleer helder maakte vanuit Koran en Soenna.',
      'Al-Azhar-Jurist, der das islamische Recht klar anhand von Koran und Sunna erschloss.',
      'Fıkhı Kur’an ve Sünnet delilleriyle sade biçimde sunan büyük El-Ezher fakihi.',
      'Ulama fikih Al-Azhar yang memudahkan umat mempelajari fikih berdasarkan dalil sahih.',
      'Giurista di Al-Azhar che ha reso il Fiqh limpido e fondato sulle fonti.'
    ),
    signatureQuoteAr: '«الفقه الميسّر القائم على الدليل من الكتاب والسنّة يجمع القلوب ويرفع الحرج عن الناس.»',
    signatureQuoteEn: '“Accessible jurisprudence anchored in Quran and authentic Sunnah unites hearts and removes undue hardship.”',
    landmarkWorksAr: [
      'فقه السنّة (٣ مجلدات: العبادات، الأسرة، المعاملات)',
      'العقائد الإسلامية',
      'عناصر القوة في الإسلام',
    ],
    landmarkWorksEn: [
      'Fiqh al-Sunnah (3 Volumes: Worship, Family, Transactions)',
      'Islamic Creed (Al-Aqaid al-Islamiyyah)',
      'Elements of Strength in Islam',
    ],
    volumes: [
      {
        id: 'ss-v1',
        number: 1,
        classification: 'fiqh',
        title: loc8(
          'المجلد الأول: فقه العبادات (الطهارة، الصلاة، الزكاة، الصيام، الحج)',
          'Volume 1: Jurisprudence of Worship',
          'Volume 1 : Jurisprudence des adorations',
          'Deel 1: Fiqh van de aanbidding',
          'Band 1: Rechtslehre der Gottesdienste',
          '1. Cilt: İbadetler Fıkhı',
          'Jilid 1: Fikih Ibadah Lengkap',
          'Volume 1: Giurisprudenza del culto'
        ),
        subtitle: loc8(
          'خلاصة أحكام العبادات الخمس بأدلتها الصحيحة ورخص التيسير',
          'Purification, prayer, Zakah, fasting, and Hajj with authentic proofs and concessions',
          'Purification, prière, Zakat, jeûne et pèlerinage avec preuves',
          'Reinheid, gebed, zakaat, vasten en bedevaart met bewijzen',
          'Reinheit, Gebet, Zakah, Fasten und Pilgerfahrt mit Belegen',
          'Taharet, namaz, zekât, oruç ve hac hükümlerinin özeti',
          'Thaharah, salat, zakat, puasa, dan haji beserta dalil sahih',
          'Purificazione, preghiera, Zakat, digiuno e pellegrinaggio'
        ),
        chapters: [
          {
            id: 'ss-v1-c1',
            category: 'fiqh',
            title: loc8(
              'الطهارة والصلاة: الأركان والخشوع ورخص المريض والمسافر',
              'Purification & Prayer: Pillars, Serenity & Concessions',
              'Purification et prière : piliers et facilités',
              'Reinheid en gebed: pijlers en verlichtingen',
              'Reinheit und Gebet: Säulen und Erleichterungen',
              'Taharet ve Namaz: Rükünler ve Kolaylaştırmalar',
              'Thaharah dan Salat: Rukun serta Keringanan Syariat',
              'Purificazione e preghiera: pilastri e facilitazioni'
            ),
            summary: loc8(
              'أحكام الوضوء والتيمم والخشوع في الصلاة والجمع والقصر.',
              'Wudu, Tayammum, presence of heart in Salah, and travel/illness concessions.',
              'Ablutions, prière recueillie et facilités de voyage ou maladie.',
              'Woedoe, gebed met rust en verlichtingen bij reis of ziekte.',
              'Waschung, Gebetsruhe und Erleichterungen bei Reise oder Krankheit.',
              'Abdest, teyemmüm, huşû ve yolcu-hasta kolaylıkları.',
              'Wudu, tayamum, kekhusyukan salat, serta jamak dan qasar.',
              'Abluzioni, raccoglimento e facilitazioni per viaggio o malattia.'
            ),
            bodyAr:
              'يقرّر الشيخ السيد سابق أن الأصل في المياه الطهارة ولا ينجس الماء إلا بتغيّر لونه أو طعمه أو ريحه بنجاسة، ويفصّل الوضوء والمسح على الجوربين والتيمم عند العجز. وفي الصلاة يجمع بين صحة الأركان والخشوع ورخص المريض والمسافر.',
            bodyEn:
              'Sheikh Sayyid Sabiq explains that water remains pure unless altered by impurity, outlines Wudu, wiping over socks, and Tayammum, and pairs valid prayer pillars with calm humility and concessions for the ill and travelers.',
            keyRulingsAr: [
              'المشقة تجلب التيسير: يصح التيمم عند العجز عن الماء، ويصلي المريض حسب استطاعته.',
              'الطمأنينة في الركوع والسجود ركنٌ أساسي لصحة الصلاة.',
            ],
            keyRulingsEn: [
              'Hardship brings ease: Tayammum applies when water cannot be used safely.',
              'Calm stillness in bowing and prostration is essential for valid prayer.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿مَا يُرِيدُ اللَّهُ لِيَجْعَلَ عَلَيْكُم مِّنْ حَرَجٍ وَلَٰكِن يُرِيدُ لِيُطَهِّرَكُمْ﴾',
              translationEn: '“Allah does not intend to make difficulty for you, but He intends to purify you.”',
              sourceAr: 'سورة المائدة: ٦',
              sourceEn: 'Surah Al-Ma’idah 5:6',
            },
            sourceCitationAr: 'موسوعة «فقه السنّة» — المجلد الأول (الطهارة والصلاة).',
            sourceCitationEn: 'Fiqh al-Sunnah — Vol. 1 (Purification & Prayer).',
            azharVerificationNoteAr: 'متفق عليه في المذاهب الأربعة ومعتمد لدى الأزهر الشريف.',
            azharVerificationNoteEn: 'Agreed across mainstream schools and Al-Azhar.',
            keywords: ['فقه السنة', 'السيد سابق', 'الطهارة', 'الصلاة', 'salah'],
          },
          {
            id: 'ss-v1-c2',
            category: 'fiqh',
            title: loc8(
              'الزكاة والصيام والحج: التكافل وتزكية المال والنفس',
              'Zakah, Fasting & Hajj: Solidarity & Purification',
              'Zakat, jeûne et Hajj : solidarité et purification',
              'Zakaat, vasten en Hadj: solidariteit en zuivering',
              'Zakah, Fasten und Hadsch: Solidarität und Läuterung',
              'Zekât, Oruç ve Hac: Dayanışma ve Arınma',
              'Zakat, Puasa & Haji: Solidaritas & Penyucian Jiwa',
              'Zakat, digiuno e Hajj: solidarietà e purificazione'
            ),
            summary: loc8(
              'نصاب الزكاة ومصارفها الثمانية ورخص الصيام ومقاصد الحج المبرور.',
              'Zakah thresholds, eight categories, fasting concessions, and Hajj ethics.',
              'Seuils de la Zakat, facilités du jeûne et esprit du Hajj.',
              'Zakaat-drempels, vastenregels en de kern van de Hadj.',
              'Zakah-Grenzen, Fastenregeln und Geist des Hadsch.',
              'Zekât nisabı, oruç kolaylıkları ve makbul haccın ruhu.',
              'Nisab zakat, keringanan puasa, serta hikmah haji mabrur.',
              'Soglie della Zakat, facilitazioni del digiuno e spirito del Hajj.'
            ),
            bodyAr:
              'الزكاة حقٌّ للفقير ببلوغ النصاب (٨٥ جرام ذهب خالص) وحولان الحول بنسبة ٢.٥٪ وتُصرف في مصارفها الثمانية، ويجوز إخراج قيمة زكاة الفطر مالاً وفق المعتمد بدار الإفتاء المصرية. وللمريض والمسافر رخصة الفطر مع القضاء أو الفدية للعاجز عجزاً دائماً.',
            bodyEn:
              'Zakah is 2.5% on net savings above the 85g gold threshold held one lunar year, distributed across eight Quranic categories. Dar al-Ifta permits monetary Zakat al-Fitr for needy welfare. Fasting grants concessions to travelers and the ill.',
            keyRulingsAr: [
              'نصاب زكاة المال يعادل ٨٥ جراماً من الذهب الخالص، والواجب ٢.٥٪ بعد حولان الحول.',
              'يجوز إخراج قيمة زكاة الفطر نقداً عند الحنفية وهو المعتمد بدار الإفتاء المصرية.',
            ],
            keyRulingsEn: [
              'Zakah is 2.5% above the 85g pure gold Nisab after one lunar year.',
              'Monetary Zakat al-Fitr is valid in Hanafi jurisprudence and adopted by Dar al-Ifta.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾',
              translationEn: '“Take from their wealth a charity by which you purify them.”',
              sourceAr: 'سورة التوبة: ١٠٣',
              sourceEn: 'Surah At-Tawbah 9:103',
            },
            sourceCitationAr: 'موسوعة «فقه السنّة» — المجلد الأول (الزكاة والصيام والحج).',
            sourceCitationEn: 'Fiqh al-Sunnah — Vol. 1 (Zakah, Fasting, Hajj).',
            azharVerificationNoteAr: 'متوافق مع فتاوى دار الإفتاء المصرية ومجمع البحوث الإسلامية.',
            azharVerificationNoteEn: 'Aligned with Dar al-Ifta al-Misriyyah and Al-Azhar rulings.',
            keywords: ['الزكاة', 'الصيام', 'الحج', 'زكاة الفطر', 'zakah'],
          },
        ],
      },
      {
        id: 'ss-v2',
        number: 2,
        classification: 'fiqh',
        title: loc8(
          'المجلد الثاني: فقه الأسرة والمواريث',
          'Volume 2: Family Law & Inheritance',
          'Volume 2 : Droit de la famille et successions',
          'Deel 2: Familierecht en erfrecht',
          'Band 2: Familien- und Erbrecht',
          '2. Cilt: Aile Hukuku ve Miras',
          'Jilid 2: Fikih Keluarga & Hukum Waris',
          'Volume 2: Diritto di famiglia e successioni'
        ),
        subtitle: loc8(
          'الزواج والميثاق الغليظ، وحفظ حقوق المرأة، وعدالة المواريث والوصية',
          'Marriage covenant, protecting women’s rights, and inheritance justice',
          'Mariage, protection des droits et justice successorale',
          'Huwelijk, bescherming van rechten en eerlijk erfrecht',
          'Ehebund, Schutz familiärer Rechte und gerechtes Erbrecht',
          'Evlilik hukuku, kadın hakları ve miras adaleti',
          'Akad nikah, perlindungan hak perempuan, serta keadilan waris',
          'Patto matrimoniale, tutela dei diritti e giustizia ereditaria'
        ),
        chapters: [
          {
            id: 'ss-v2-c1',
            category: 'fiqh',
            title: loc8(
              'الزواج والنفقة وحفظ استقرار الأسرة وتوثيق الحقوق',
              'Marriage, Maintenance & Safeguarding Family Stability',
              'Mariage, entretien et stabilité familiale',
              'Huwelijk, onderhoud en gezinsstabiliteit',
              'Ehe, Versorgung und Schutz der Familie',
              'Evlilik, Nafaka ve Ailenin Korunması',
              'Pernikahan, Nafkah & Menjaga Ketahanan Keluarga',
              'Matrimonio, mantenimento e stabilità familiare'
            ),
            summary: loc8(
              'توثيق العقود، والمهر حقٌّ خالصٌ للزوجة، والإصلاح قبل الطلاق.',
              'Documenting contracts, protecting Mahr, and calm reconciliation.',
              'Enregistrement des contrats, dot protégée et médiation familiale.',
              'Registratie van contracten, bruidschat en verzoening.',
              'Beurkundung, Schutz der Morgengabe und Schlichtung.',
              'Nikâh tescili, mehir hakkı ve aile içi uzlaşma.',
              'Pencatatan nikah, hak mahar istri, dan musyawarah keluarga.',
              'Registrazione degli atti, tutela della dote e riconciliazione.'
            ),
            bodyAr:
              'يوضّح الشيخ السيد سابق ضرورة توثيق عقد الزواج لحفظ الحقوق، وأن المهر حقٌّ خالصٌ للزوجة، والنفقة واجبة بالمعروف. وعند الخلاف يُقدَّم الإصلاح والتحكيم الهادئ، والطلاق بلفظ الثلاث في مجلسٍ واحدٍ يقع طلقةً واحدة رجعية على المعمول به في فتاوى الأزهر وقانون الأحوال الشخصية المصري، مع وجوب مراجعة دار الإفتاء في كل واقعة خاصة.',
            bodyEn:
              'Sheikh Sayyid Sabiq emphasizes official registration of marriage, the wife’s full ownership of Mahr, and fair maintenance. Calm reconciliation precedes divorce, and triple divorce in one sitting counts as one revocable divorce under Al-Azhar-derived Egyptian law, with individual cases referred directly to Dar al-Ifta.',
            keyRulingsAr: [
              'توثيق الزواج والطلاق واجبٌ لحفظ الحقوق والأنساب وفق مقاصد الشريعة.',
              'وقائع الطلاق الخاصة تُعرض مباشرة على دار الإفتاء أو لجان الفتوى بالأزهر.',
            ],
            keyRulingsEn: [
              'Registering marriage and divorce safeguards family rights.',
              'Specific divorce cases must be reviewed directly by qualified muftis.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾',
              translationEn: '“And live with them in kindness.”',
              sourceAr: 'سورة النساء: ١٩',
              sourceEn: 'Surah An-Nisa 4:19',
            },
            sourceCitationAr: 'موسوعة «فقه السنّة» — المجلد الثاني.',
            sourceCitationEn: 'Fiqh al-Sunnah — Vol. 2.',
            azharVerificationNoteAr: 'متوافق مع لجان الفتوى بالأزهر الشريف ودار الإفتاء المصرية.',
            azharVerificationNoteEn: 'Aligned with Al-Azhar Fatwa Council and Dar al-Ifta.',
            keywords: ['الزواج', 'الطلاق', 'النفقة', 'marriage'],
          },
          {
            id: 'ss-v2-c2',
            category: 'fiqh',
            title: loc8(
              'المواريث والوصية وحرمة حرمان النساء من التركة',
              'Inheritance, Wills & Prohibition of Depriving Women',
              'Successions, testaments et protection de la part des femmes',
              'Erfrecht, testamenten en bescherming van vrouwenrechten',
              'Erbrecht, Testamente und Schutz des Frauenanteils',
              'Miras, Vasiyet ve Kadınların Miras Hakkının Korunması',
              'Waris, Wasiat & Larangan Merampas Hak Waris Perempuan',
              'Successioni, testamenti e tutela della quota femminile'
            ),
            summary: loc8(
              'ترتيب حقوق التركة (التجهيز، الديون، الوصية بالثلث، ثم الميراث بالعدل).',
              'Estate order: funeral, debts, optional one-third bequest, then Quranic shares.',
              'Ordre successoral : obsèques, dettes, tiers testamentaire puis parts coraniques.',
              'Volgorde nalatenschap: uitvaart, schulden, testament tot een derde, erfdelen.',
              'Reihenfolge: Bestattung, Schulden, Drittel-Testament, dann Erbteile.',
              'Terike sırası: techiz, borçlar, üçte bir vasiyet ve adil miras paylaşımı.',
              'Urutan harta waris: pemakaman, utang, wasiat sepertiga, lalu pembagian sah.',
              'Ordine ereditario: esequie, debiti, terzo testamentario e quote coraniche.'
            ),
            bodyAr:
              'تُرتّب حقوق التركة: تجهيز المتوفى بالمعروف، ثم سداد ديونه، ثم الوصية في حدود الثلث لغير وارث، ثم توزيع الباقي بالعدل القرآني. ويُحرَّم قطعاً حرمان النساء أو الإناث من ميراثهن الشرعي.',
            bodyEn:
              'Estates settle modest funeral costs first, debts second, valid bequests up to one-third third, and Quranic shares last. Depriving women of their lawful share is strictly forbidden.',
            keyRulingsAr: [
              'سداد الديون مقدّم على الوصية وتوزيع الميراث بالإجماع.',
              'حرمان المرأة من ميراثها الشرعي ظلمٌ محرّمٌ قطعاً.',
            ],
            keyRulingsEn: [
              'Debt repayment precedes optional wills and inheritance distribution.',
              'Depriving women of lawful inheritance is strictly forbidden.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ﴾',
              translationEn: '“For men is a share of what parents and close relatives leave, and for women is a share.”',
              sourceAr: 'سورة النساء: ٧',
              sourceEn: 'Surah An-Nisa 4:7',
            },
            sourceCitationAr: 'موسوعة «فقه السنّة» — المجلد الثالث (المواريث).',
            sourceCitationEn: 'Fiqh al-Sunnah — Vol. 3 (Inheritance).',
            azharVerificationNoteAr: 'متفق عليه بالأزهر الشريف ودار الإفتاء المصرية.',
            azharVerificationNoteEn: 'Confirmed by Al-Azhar and Dar al-Ifta.',
            keywords: ['الميراث', 'الوصية', 'ميراث المرأة', 'inheritance'],
          },
        ],
      },
      {
        id: 'ss-v3',
        number: 3,
        classification: 'fiqh',
        title: loc8(
          'المجلد الثالث: المعاملات المالية والعقائد الإسلامية',
          'Volume 3: Financial Ethics & Islamic Creed',
          'Volume 3 : Transactions financières et croyance islamique',
          'Deel 3: Financiële ethiek en geloofsleer',
          'Band 3: Finanzethik und Glaubenslehre',
          '3. Cilt: Muamelat ve İslam Akaidi',
          'Jilid 3: Muamalah Keuangan & Akidah Islam',
          'Volume 3: Etica finanziaria e credo islamico'
        ),
        subtitle: loc8(
          'البيوع الحلال، وحرمة الغش والاحتكار، وتيسير أركان الإيمان الستة',
          'Honest trade, forbidding fraud, and clear presentation of the six pillars of faith',
          'Commerce licite, interdiction de la fraude et six piliers de la foi',
          'Eerlijke handel, verbod op bedrog en zes geloofspijlers',
          'Redlicher Handel, Verbot von Betrug und die sechs Glaubenssäulen',
          'Helal ticaret, aldatma yasağı ve altı iman esası',
          'Jual beli halal, larangan penipuan, dan enam rukun iman',
          'Commercio onesto, divieto di frode e sei pilastri della fede'
        ),
        chapters: [
          {
            id: 'ss-v3-c1',
            category: 'fiqh',
            title: loc8(
              'البيوع والديون والوفاء بالعقود وحرمة الغش والاحتكار',
              'Trade, Debts & Contracts: Forbidding Fraud',
              'Commerce, dettes et contrats : interdiction de la fraude',
              'Handel, schulden en contracten: verbod op bedrog',
              'Handel, Schulden und Verträge: Verbot von Betrug',
              'Alışveriş, Borçlar ve Sözleşmelere Vefa',
              'Jual Beli, Utang & Akad: Larangan Penipuan',
              'Commercio, debiti e contratti: divieto di frode'
            ),
            summary: loc8(
              'الأصل في المعاملات الإباحة مع الصدق والكتابة والسماحة وإنظار المعسر.',
              'Transactions are lawful when built on consent, transparency, written agreements, and mercy.',
              'Les échanges sont licites lorsqu’ils reposent sur consentement et transparence.',
              'Handel is geoorloofd op basis van eerlijkheid, schriftelijke afspraken en mildheid.',
              'Handel ist erlaubt bei Einvernehmen, Klarheit, schriftlichen Verträgen und Milde.',
              'Ticarette rıza, şeffaflık, yazışma ve darda kalana kolaylık esasları.',
              'Prinsip muamalah: saling rida, transparan, tertulis, dan lapang hati.',
              'Scambi leciti fondati su consenso, chiarezza, atti scritti e clemenza.'
            ),
            bodyAr:
              'القاعدة الجامعة: «الأصل في المعاملات الإباحة إلا ما دلّ الدليل على تحريمه كالظلم والغرر والغش والاحتكار». ويأمر الإسلام ببيان العيب، وتوثيق الديون بالكتابة، والوفاء بالمواعيد، والسماحة في البيع والشراء.',
            bodyEn:
              'Transactions are fundamentally permissible unless involving injustice, fraud, deceptive uncertainty, or hoarding. Islam commands disclosing defects, writing down debts, honoring promises, and practicing generosity.',
            keyRulingsAr: [
              'كتابة العقود والديون سُنّة قرآنية تمنع الخصومة وتصون الأخوّة.',
              'الغش والاحتكار محرّمان شرعاً بالإجماع.',
            ],
            keyRulingsEn: [
              'Documenting debts and contracts prevents disputes and preserves trust.',
              'Fraud and exploitative hoarding are forbidden by scholarly consensus.',
            ],
            proof: {
              type: 'hadith',
              textAr: '«رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى»',
              translationEn: '“May Allah have mercy on a person who is generous when selling, buying, and collecting dues.”',
              sourceAr: 'رواه البخاري (٢٠٧٦) — حديث صحيح',
              sourceEn: 'Sahih al-Bukhari (2076) — Sahih',
            },
            sourceCitationAr: 'موسوعة «فقه السنّة» — المجلد الثالث (البيوع).',
            sourceCitationEn: 'Fiqh al-Sunnah — Vol. 3 (Sales).',
            azharVerificationNoteAr: 'متفق عليه عند الأئمة الأربعة ومعتمد بدار الإفتاء المصرية.',
            azharVerificationNoteEn: 'Agreed across all four schools and Dar al-Ifta.',
            keywords: ['المعاملات', 'البيع', 'الدين', 'finance'],
          },
          {
            id: 'ss-v3-c2',
            category: 'aqidah',
            title: loc8(
              'العقائد الإسلامية الصافية: التوحيد وأركان الإيمان الستة',
              'Clear Islamic Creed: Monotheism & the Six Pillars of Faith',
              'Croyance islamique limpide : unicité et six piliers',
              'Zuivere geloofsleer: eenheid en zes pijlers',
              'Klare Glaubenslehre: Einheit Gottes und sechs Säulen',
              'Sade İslam Akaidi: Tevhid ve Altı İman Esası',
              'Akidah Islam yang Jernih: Tauhid & Enam Rukun Iman',
              'Credo islamico limpido: unicità divina e sei pilastri'
            ),
            summary: loc8(
              'تقديم أركان الإيمان بلغةٍ فطرية مطمئنة تحرّر العقل من الخرافة.',
              'Presenting the six articles of faith clearly, freeing the mind from superstition.',
              'Les six piliers de la foi présentés avec clarté et sérénité.',
              'De zes geloofspijlers helder uitgelegd zonder bijgeloof.',
              'Die sechs Glaubenssäulen klar und frei von Aberglauben dargelegt.',
              'Hurafelerden uzak, fıtrî ve berrak altı iman esası.',
              'Penjelasan enam rukun iman yang jernih dan membebaskan dari takhayul.',
              'I sei pilastri della fede esposti con chiarezza e serenità.'
            ),
            bodyAr:
              'يقدّم الشيخ السيد سابق في «العقائد الإسلامية» أركان الإيمان الستة بعبارة صافية تخاطب العقل والفطرة وتُورث القلب سكينةً، وتُحرّر الإنسان من الخرافة والخوف من غير الله.',
            bodyEn:
              'In Al-Aqaid al-Islamiyyah, Sheikh Sayyid Sabiq presents the six articles of faith cleanly, liberating the heart from superstition and anchoring dignity in pure monotheism.',
            keyRulingsAr: [
              'العقيدة تقوم على التوحيد الخالص والتنزيه التام لله تعالى.',
              'ثمرة العقيدة طهارة القلب، ونبذ الخرافة، والإحسان للخلق.',
            ],
            keyRulingsEn: [
              'Islamic creed centers on pure monotheism and divine transcendence.',
              'True faith bears fruit in rejecting superstition and serving humanity.',
            ],
            proof: {
              type: 'quran',
              textAr: '﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ﴾',
              translationEn: '“The Messenger has believed in what was revealed to him from his Lord, and so have the believers.”',
              sourceAr: 'سورة البقرة: ٢٨٥',
              sourceEn: 'Surah Al-Baqarah 2:285',
            },
            sourceCitationAr: 'كتاب «العقائد الإسلامية» للشيخ السيد سابق.',
            sourceCitationEn: 'Al-Aqaid al-Islamiyyah by Sheikh Sayyid Sabiq.',
            azharVerificationNoteAr: 'متوافق مع عقيدة أهل السنّة والجماعة بالأزهر الشريف.',
            azharVerificationNoteEn: 'Aligned with mainstream Sunni Al-Azhar creed.',
            keywords: ['العقائد الإسلامية', 'التوحيد', 'أركان الإيمان', 'aqidah'],
          },
        ],
      },
    ],
  },
];
