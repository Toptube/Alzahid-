import { loc8 } from './scholarsHelpers';
import type { ClassicalFiqhVolume } from './kitabAlUmmVols1_4';

export const GHAZALI_IHYA_VOLS_1_4: ClassicalFiqhVolume[] = [
  {
    id: 'ghazali-ihya-q1-ibadat',
    number: 1,
    wingId: 'ihya',
    title: loc8(
      'المجلد الأول (إحياء علوم الدين): ربع العبادات الكامل',
      'Volume 1 (Ihya’): Complete Quarter of Acts of Worship',
      'Tome 1 (Ihyâ’) : Le Quart Complet des Actes d’Adoration',
      'Deel 1 (Ihya’): Het Volledige Kwartier van Aanbidding',
      'Band 1 (Ihya’): Das vollständige Viertel der Gottesdienste',
      '1. Cilt (İhyâ): İbadetler Bölümü (Rub‘u’l-İbâdât)',
      'Jilid 1 (Ihya’): Seperempat Ibadah Lengkap (Rub‘ al-Ibadat)',
      'Volume 1 (Ihya’): Il Quarto Completo degli Atti di Culto'
    ),
    subtitle: loc8(
      'كتاب العلم، قواعد العقائد، أسرار الطهارة والصلاة والزكاة والصيام والحج وتلاوة القرآن والأوراد',
      'Book of Knowledge, Creed, Inner Secrets of Purification, Prayer, Zakah, Fasting, Hajj & Quran',
      'Livre de la Science, credo, secrets de la prière, Zakât, jeûne, Hajj et récitation du Coran',
      'Kennis, geloofsleer, geheimen van gebed, zakah, vasten, hadj en Koranrecitatie',
      'Buch des Wissens, Glaubenslehre, Geheimnisse von Gebet, Zakah, Fasten, Hadsch und Koran',
      'İlim kitabı, akaid, namaz, zekât, oruç, hac, Kur’an tilaveti ve evrâdın esrarı',
      'Kitab Ilmu, akidah, rahasia thaharah, shalat, zakat, puasa, haji, dan tilawah Al-Qur’an',
      'Libro della Scienza, credo, segreti di preghiera, Zakah, digiuno, Hajj e Corano'
    ),
    overviewAr:
      'يُحيي حجة الإسلام أبو حامد الغزالي في «ربع العبادات» روح الشعائر الإسلامية العشرة — بدءاً بكتاب العلم وآدابه وقواعد العقائد، مروراً بأسرار الطهارة والصلاة والزكاة والصيام والحج، وصولاً إلى آداب تلاوة القرآن والأذكار وترتيب الأوراد — مُنقّحاً بتخريج الحافظ العراقي والأحاديث الصحيحة المعتمدة في الأزهر الشريف.',
    overviewEn:
      'In the Quarter of Worship of Ihya’ Ulum al-Din, Imam al-Ghazali revitalizes the inner soul of all ten foundational books of devotion—from sacred knowledge and sound creed to the inner dimensions of purification, Salah, Zakah, fasting, Hajj, Quran recitation, and daily remembrance—strictly verified with authenticated proofs per Al-Hafiz al-Iraqi and Al-Azhar standards.',
    chapters: [
      {
        id: 'ghazali-ihya-q1-c1-ilm-aqidah',
        volumeId: 'ghazali-ihya-q1-ibadat',
        order: 1,
        readMinutes: 7,
        title: loc8(
          'كتاب العلم وآداب العالِم والمتعلم وقواعد العقائد السنية',
          'Book of Sacred Knowledge, Ethics of Teaching & Sunni Creed',
          'Livre de la Science, éthique de l’enseignement et credo sunnite',
          'Boek van Kennis, ethiek van leraar en leerling en soennitische geloofsleer',
          'Buch des Wissens, Ethik des Lehrens und sunnitische Glaubenslehre',
          'İlim Kitabı, Âlim-Talebe Adabı ve Ehl-i Sünnet Akaidi',
          'Kitab Ilmu, Adab Guru-Murid, dan Kaidah Akidah Ahlussunnah',
          'Libro della Scienza, etica dell’insegnamento e credo sunnita'
        ),
        subtitle: loc8(
          'التفريق بين علم فرض العين وفرض الكفاية، وآفات علماء السوء، ووظائف المتعلم العشر',
          'Individual vs. communal knowledge, integrity of scholars, and ten duties of the seeker',
          'Savoir individuel vs communautaire, intégrité savante et dix devoirs de l’étudiant',
          'Individuele vs. gemeenschappelijke kennis en tien plichten van de student',
          'Individuelles vs. gemeinschaftliches Wissen und zehn Pflichten des Lernenden',
          'Farz-ı ayn ve farz-ı kifâye ilimler, ilim ahlakı ve talebenin on vazifesi',
          'Ilmu fardhu ain dan fardhu kifayah, adab ulama, dan sepuluh tugas penuntut ilmu',
          'Sapere individuale vs comunitario, integrità dello studioso e dieci doveri dello studente'
        ),
        quranEvidence: [
          {
            surah: 58,
            ayah: 11,
            surahNameAr: 'سورة المجادلة',
            surahNameEn: 'Surah Al-Mujadilah',
            textAr: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ',
            translationEn:
              'Allah will raise those who have believed among you and those who were given knowledge by degrees. And Allah is Acquainted with what you do.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن معاوية بن أبي سفيان رضي الله عنهما قال: سمعت النبي ﷺ يقول:',
          narratorEn: 'Narrated Mu‘awiyah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ.»',
          translationEn: '“Whomever Allah intends good for, He grants him deep understanding of the religion.”',
          sourceAr: 'صحيح البخاري (٧١) وصحيح مسلم (١٠٣٧)',
          sourceEn: 'Sahih al-Bukhari (71) & Sahih Muslim (1037)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: خريطة العلوم النافعة بين فرض العين وفرض الكفاية',
            headingEn: 'First: Mapping Beneficial Knowledge — Individual & Communal Duties',
            bodyAr:
              'يفتتح الإمام الغزالي «إحياء علوم الدين» بكتاب العلم ليُعيد تصحيح البوصلة الحضارية للأمة؛ فيُقرّر أن العلم فرضُ عينٍ على كل مسلم في ما يحتاجه لصحة عقيدته وعبادته ومعاملته الحلال وتزكية قلبه، وأن سائر العلوم الدنيوية النافعة كالطب والهندسة والحساب والزراعة والصناعة «فروضُ كفاية» يأثم المجتمع إذا خلا منها، فجمع الغزالي بين شرف العلم الشرعي وكرامة العلوم الكونية النافعة للبشرية.\n\nويحذّر بشدة من «علم الجدال والمباهاة» الذي يُطلب به الجاه والمراء لا وجه الله ولا نفع الخلق، ويجعل «خشية الله والعمل والتواضع» علامة العالم الصادق.',
            bodyEn:
              'Imam al-Ghazali opens Ihya’ Ulum al-Din with the Book of Knowledge to recalibrate the Muslim intellect: individual obligation (Fard ‘Ayn) covers sound belief, valid worship, ethical livelihood, and heart purification, while beneficial worldly sciences—medicine, engineering, mathematics, agriculture, and crafts—are communal obligations (Fard Kifayah) whose neglect is a collective failure.\n\nHe warns sharply against turning knowledge into ego-driven debate or status-seeking, marking humility, reverence for Allah, and lived action as the true signs of scholarship.',
          },
          {
            headingAr: 'ثانياً: وظائف المتعلم وآداب المعلم ورحمته بطلابه',
            headingEn: 'Second: Ten Duties of the Student & Compassion of the Teacher',
            bodyAr:
              'يرسم الغزالي ميثاقاً تربوياً خالداً في علاقة المعلم بالمتعلم؛ فأول وظائف المتعلم تطهير النفس من سوء الخلق والإخلاص والتدرّج المنظّم في الطلب وعدم الاستكبار على الاستفادة، وأول وظائف المعلم الشفقة على المتعلمين وإجراؤهم مجرى بنيه، والنصح لهم بالرفق واللين لا بالتعنيف، ومخاطبة كل طالب على قدر عقله، وأن يكون عمله مطابقاً لقوله فيُعلّم بحاله قبل مقاله.',
            bodyEn:
              'Al-Ghazali outlines a timeless educational charter: learners begin with sincerity, moral refinement, and disciplined progression without arrogance, while teachers show parental compassion, gentle guidance suited to each student’s capacity, and lived integrity matching words with deeds.',
          },
        ],
        rulingsAr: [
          'طلب العلم النافع فريضةٌ: فرض عينٍ في العقيدة والعبادة والأخلاق، وفرض كفاية في الطب والهندسة وسائر علوم العمران.',
          'ثمرة العلم الحقيقي هي الخشية والعمل والرحمة بالخلق لا الجدال والمراء.',
          'الرفق بالمتعلم ومخاطبته على قدر فهمه والقدوة الصالحة أركان التعليم الناجح عند الغزالي.',
        ],
        rulingsEn: [
          'Beneficial knowledge spans both personal religious duty and communal civilizational sciences like medicine and engineering.',
          'True scholarship yields humility, practice, and service—never egoistic quarreling.',
          'Compassion, graded instruction, and personal example are the pillars of authentic teaching.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام أبو حامد الغزالي (ربع العبادات: كتاب العلم وكتاب قواعد العقائد)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Quarter of Worship: Books of Knowledge & Creed)',
        azharNoteAr: 'مُحرّر وفق تخريج الحافظ العراقي ومنهج الأزهر الشريف في الجمع بين علوم الدين والدنيا.',
        azharNoteEn: 'Curated with Al-Hafiz al-Iraqi’s Hadith verification and Al-Azhar’s balanced epistemology.',
        keywords: ['إحياء علوم الدين', 'كتاب العلم', 'فرض الكفاية', 'آداب المتعلم', 'الغزالي', 'العقيدة'],
      },
      {
        id: 'ghazali-ihya-q1-c2-taharah-salah',
        volumeId: 'ghazali-ihya-q1-ibadat',
        order: 2,
        readMinutes: 7,
        title: loc8(
          'أسرار الطهارة وأسرار الصلاة ومفاتيح الخشوع الستة',
          'Inner Secrets of Purification & Prayer: Six Keys to Khushu‘',
          'Secrets de la purification et de la prière : les six clés du recueillement',
          'Innerlijke geheimen van reiniging en gebed: zes sleutels tot khushu‘',
          'Innere Geheimnisse von Reinheit und Gebet: sechs Schlüssel zur Andacht',
          'Tahâret ve Namazın Esrarı ile Huşûun Altı Anahtarı',
          'Rahasia Thaharah dan Shalat serta Enam Kunci Khusyuk',
          'Segreti interiori della purificazione e della preghiera: sei chiavi del Khushu‘'
        ),
        subtitle: loc8(
          'مراتب الطهارة الأربع، وحضور القلب والتفهّم والتعظيم والهيبة والرجاء والحياء في الصلاة',
          'Four levels of purity, and presence, comprehension, awe, reverence, hope, and modesty in Salah',
          'Quatre degrés de pureté et les six états du cœur durant la prière',
          'Vier niveaus van zuiverheid en zes innerlijke staten in het gebed',
          'Vier Stufen der Reinheit und sechs innere Zustände im Gebet',
          'Tahâretin dört mertebesi ve namazda altı kalbî hâl',
          'Empat tingkatan thaharah dan enam keadaan hati dalam shalat',
          'Quattro livelli di purezza e sei stati interiori nella preghiera'
        ),
        quranEvidence: [
          {
            surah: 23,
            ayah: 1,
            endAyah: 2,
            surahNameAr: 'سورة المؤمنون',
            surahNameEn: 'Surah Al-Mu’minun',
            textAr: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ',
            translationEn: 'Certainly the believers have succeeded: those who are humbly attentive in their prayers.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ.»',
          translationEn:
            '“The closest a servant comes to his Lord is while prostrating, so increase in supplication therein.”',
          sourceAr: 'صحيح مسلم (٤٨٢)',
          sourceEn: 'Sahih Muslim (482)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: مراتب الطهارة الأربع من الجوارح إلى السريرة',
            headingEn: 'First: Four Ascending Tiers of Purification',
            bodyAr:
              'يرتقي الإمام الغزالي بفهم الطهارة من مجرد غسل الأعضاء إلى أربع مراتب متكاملة: طهارة الظاهر من الأحداث والخبائث، وطهارة الجوارح من الذنوب والآثام، وطهارة القلب من الأخلاق المذمومة كالحسد والكبر والحقد، وطهارة السرّ بإخلاص التوجه لله وحده؛ فكلما غسل المسلم وجهه ويديه في الوضوء استحضر تطهير قلبه من كل ما يُكدر صفاءه مع الله.',
            bodyEn:
              'Imam al-Ghazali elevates purification into four ascending dimensions: cleansing the body from outward impurity, guarding the limbs from sin, purifying the heart from envy and arrogance, and dedicating one’s innermost consciousness sincerely to Allah—turning every Wudu into a spiritual renewal.',
          },
          {
            headingAr: 'ثانياً: مفاتيح الخشوع الستة ومعاني أركان الصلاة',
            headingEn: 'Second: Six Keys to Khushu‘ & Living Meaning of Prayer Movements',
            bodyAr:
              'يُحلّل الغزالي سرّ حياة الصلاة في ستة معانٍ قلبية: حضور القلب بجمع الهمّة على الله، والتفهّم لما يقرؤه من الفاتحة والأذكار، والتعظيم لجلال الله، والهيبة، والرجاء في رحمته، والحياء من التقصير. ويعلّم المصلّي كيف يقرأ كل حركة: فاستقبال القبلة إقبالُ القلب على الله، وتكبيرة الإحرام إلقاءُ الدنيا وراء الظهر، والركوع تواضعٌ وانكسار، والسجود ذروةُ القرب والمناجاة.',
            bodyEn:
              'Al-Ghazali distills living prayer into six inner keys: presence of heart, comprehension of recited words, veneration, awe, hope in divine mercy, and humble modesty. Facing the Qiblah aligns the heart, the opening Takbir leaves worldly noise behind, bowing embodies humility, and prostration marks the summit of nearness.',
          },
        ],
        rulingsAr: [
          'صحة الصلاة الفقهية بأركانها الظاهرة، وروحها وثوابها التام بحضور القلب والخشوع.',
          'علاج شرود الذهن في الصلاة يبدأ بتفريغ القلب قبل الأذان والتأني في قراءة الفاتحة.',
          'الجمع بين فقه الظاهر وأسرار الباطن هو جوهر مشروع «إحياء علوم الدين».',
        ],
        rulingsEn: [
          'Outward pillars validate prayer legally while Khushu‘ grants its spiritual vitality and fullness.',
          'Overcoming distraction starts before prayer through calm preparation and unhurried reflection on Al-Fatihah.',
          'Uniting outward Fiqh with inward devotion is the heartbeat of Ihya’ Ulum al-Din.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع العبادات: كتاب أسرار الطهارة وكتاب أسرار الصلاة)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Secrets of Purification & Prayer)',
        azharNoteAr: 'مقرون بالأحاديث الصحيحة المعتمدة دون أي روايات ضعيفة.',
        azharNoteEn: 'Strictly paired with authenticated Quran and Sahih Hadith proofs.',
        keywords: ['أسرار الصلاة', 'الخشوع', 'مراتب الطهارة', 'حضور القلب', 'إحياء علوم الدين', 'الغزالي'],
      },
      {
        id: 'ghazali-ihya-q1-c3-zakah-sawm-quran',
        volumeId: 'ghazali-ihya-q1-ibadat',
        order: 3,
        readMinutes: 7,
        title: loc8(
          'أسرار الزكاة والصيام والحج وآداب تلاوة القرآن وترتيب الأوراد',
          'Secrets of Zakah, Fasting, Hajj, Quran Recitation & Daily Litanies',
          'Secrets de la Zakât, du jeûne, du Hajj, de la lecture du Coran et des litanies',
          'Geheimen van zakah, vasten, hadj, Koranrecitatie en dagelijkse litanieën',
          'Geheimnisse von Zakah, Fasten, Hadsch, Koranrezitation und Tagesordnungen',
          'Zekât, Oruç, Hac, Kur’an Tilaveti ve Evrâd Tertibinin Esrarı',
          'Rahasia Zakat, Puasa, Haji, Adab Tilawah Al-Qur’an, dan Penataan Wirid',
          'Segreti di Zakah, digiuno, Hajj, recitazione del Corano e litanie quotidiane'
        ),
        subtitle: loc8(
          'أدب العطاء بلا منّ، ومراتب الصوم الثلاث، وتدبر القرآن، وهندسة الوقت بالأوراد',
          'Dignified giving without arrogance, three tiers of fasting, Tadabbur, and daily rhythm',
          'Don sans ostentation, trois degrés du jeûne, méditation coranique et rythme quotidien',
          'Geven zonder trots, drie graden van vasten, Koranreflectie en dagritme',
          'Geben ohne Hochmut, drei Stufen des Fastens, Koranreflexion und Tagesrhythmus',
          'Başa kakmadan infak, orucun üç derecesi, Kur’an tedebbürü ve vakit disiplini',
          'Adab memberi tanpa mengungkit, tiga tingkatan puasa, tadabbur, dan disiplin wirid',
          'Donare con umiltà, tre gradi del digiuno, riflessione sul Corano e ritmo quotidiano'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 264,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُبْطِلُوا صَدَقَاتِكُم بِالْمَنِّ وَالْأَذَىٰ',
            translationEn:
              'O you who believe, do not invalidate your charities with reminders of your generosity or injury.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ، فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ.»',
          translationEn:
            '“Whoever does not give up false speech and acting upon it, Allah has no need for him to give up his food and drink.”',
          sourceAr: 'صحيح البخاري (١٩٠٣)',
          sourceEn: 'Sahih al-Bukhari (1903)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: أدب الإحسان في الزكاة ومراتب الصيام وأسرار الحج',
            headingEn: 'First: Dignity in Charity, Three Levels of Fasting & Spirit of Hajj',
            bodyAr:
              'يعرض الغزالي من أدق آداب الزكاة والصدقة أن يراها المعطي منّةً من الفقير عليه — لأنه يقبض حق الله ويطهّر به ماله — فيُعطيها بستْرٍ وابتسامٍ وتواضع بلا منّ ولا أذى. وفي الصيام يقسّمه إلى ثلاث درجات: صوم العموم (كفّ البطن والفرج)، وصوم الخصوص (كفّ السمع والبصر واللسان واليد عن كل أذى ومعصية)، وصوم خصوص الخصوص (صوم القلب عن الهمم الدنية والشواغل عن الله).\n\nوفي الحج يجعل الإحرام والمواقيت وعرفة والطواف رحلةَ تجرّدٍ من الكبر والفوارق وتذكراً ليوم اللقاء الأكبر.',
            bodyEn:
              'Al-Ghazali teaches the giver to view the recipient with gratitude—as the means by which one’s wealth is purified—giving quietly with warmth and zero condescension. He divides fasting into three levels: general fasting (abstaining from food and drink), special fasting (guarding eyes, ears, tongue, and limbs from harm), and elite fasting (guarding the heart from base preoccupations).\n\nIn Hajj, Ihram, Arafah, and Tawaf dissolve worldly ego and social rank into humble equality before Allah.',
          },
          {
            headingAr: 'ثانياً: آداب تلاوة القرآن وهندسة اليوم بترتيب الأوراد',
            headingEn: 'Second: Living Recitation of the Quran & Structuring the Day',
            bodyAr:
              'يُنبّه الغزالي في «آداب تلاوة القرآن» إلى أن الترتيل والتدبّر والتخصيص — بأن يشعر القارئ أن كل خطابٍ في القرآن موجّهٌ إليه شخصياً — هو مفتاح الانتفاع بالوحي. ثم يختم ربع العبادات بكتاب «ترتيب الأوراد» ليُعلّم المسلم تنظيم يومه وليلته بين الفجر والعمل والذكر والعلم وقيام الليل، لأن العمر رأس مالٍ لا يُعوّض.',
            bodyEn:
              'In the Etiquette of Quran Recitation, al-Ghazali stresses measured reflection and personalization—hearing every verse as addressed directly to oneself. He closes the Quarter of Worship with Organizing Daily Litanies (Awrad), guiding believers to harmonize prayer, work, study, remembrance, and rest across the day.',
          },
        ],
        rulingsAr: [
          'إسرار الصدقة وصيانة كرامة الفقير من أعظم شروط بركة الزكاة وقبولها.',
          'حفظ اللسان والسمع والبصر عن الغيبة والأذى هو روح الصيام المقصود لتحقيق التقوى.',
          'تنظيم اليوم بوردٍ ثابتٍ من القرآن والذكر والعمل النافع يثمر الطمأنينة والبركة في العمر.',
        ],
        rulingsEn: [
          'Discreet giving that protects the recipient’s dignity preserves the full reward of charity.',
          'Guarding the tongue, eyes, and conduct fulfills the spiritual goal of fasting: Taqwa.',
          'A steady daily rhythm of Quran, Dhikr, and productive work brings serenity and Barakah.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع العبادات: الزكاة، الصيام، الحج، تلاوة القرآن، الأوراد)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Zakah, Fasting, Hajj, Quran & Daily Litanies)',
        azharNoteAr: 'مُنقّح على منهج الأزهر في التربية الروحية المتوازنة.',
        azharNoteEn: 'Aligned with Al-Azhar’s balanced spiritual education.',
        keywords: ['أسرار الزكاة', 'مراتب الصيام', 'أسرار الحج', 'آداب تلاوة القرآن', 'الأوراد', 'إحياء علوم الدين', 'الغزالي'],
      },
    ],
  },
  {
    id: 'ghazali-ihya-q2-adat',
    number: 2,
    wingId: 'ihya',
    title: loc8(
      'المجلد الثاني (إحياء علوم الدين): ربع العادات الكامل',
      'Volume 2 (Ihya’): Complete Quarter of Daily Customs & Social Ethics',
      'Tome 2 (Ihyâ’) : Le Quart Complet des Coutumes et de l’Éthique Sociale',
      'Deel 2 (Ihya’): Het Volledige Kwartier van Gewoonten & Sociale Ethiek',
      'Band 2 (Ihya’): Das vollständige Viertel der Lebensgewohnheiten & Sozialethik',
      '2. Cilt (İhyâ): Âdetler ve Sosyal Ahlak Bölümü (Rub‘u’l-Âdât)',
      'Jilid 2 (Ihya’): Seperempat Adat & Etika Sosial Lengkap (Rub‘ al-Adat)',
      'Volume 2 (Ihya’): Il Quarto Completo dei Costumi e dell’Etica Sociale'
    ),
    subtitle: loc8(
      'آداب الأكل والنكاح والكسب الحلال، الحلال والحرام، الصحبة والأخوة، والأخلاق النبوية',
      'Etiquette of dining, marriage, ethical earning, lawful vs. unlawful, friendship, and Prophetic character',
      'Éthique de la table, du mariage, du gain licite, de la fraternité et du caractère prophétique',
      'Etiquette van eten, huwelijk, eerlijk inkomen, vriendschap en profetisch karakter',
      'Etikette von Essen, Ehe, redlichem Erwerb, Freundschaft und prophetischem Charakter',
      'Yeme, evlilik, helal kazanç, helal-haram, dostluk ve peygamber ahlakı adabı',
      'Adab makan, nikah, usaha halal, halal-haram, persahabatan, dan akhlak kenabian',
      'Etichetta del cibo, matrimonio, guadagno lecito, amicizia e carattere profetico'
    ),
    overviewAr:
      'يُحوّل الإمام الغزالي في «ربع العادات» شؤون الحياة اليومية العادية — الطعام والزواج والتجارة والصداقة والجوار والسفر والأمر بالمعروف — إلى عباداتٍ راقية تنبض بالعدل والرفق والإحسان، ويختم الربع بكتاب «آداب المعيشة وأخلاق النبوة».',
    overviewEn:
      'In the Quarter of Customs, Imam al-Ghazali transforms everyday life—eating, marriage, commerce, friendship, neighborliness, travel, and civic responsibility—into dignified worship anchored in fairness and gentleness, culminating in the Book of Prophetic Character.',
    chapters: [
      {
        id: 'ghazali-ihya-q2-c1-akl-nikah',
        volumeId: 'ghazali-ihya-q2-adat',
        order: 4,
        readMinutes: 6,
        title: loc8(
          'آداب الأكل والضيافة وآداب النكاح وبناء الأسرة السعيدة',
          'Etiquette of Dining, Hospitality & Building a Merciful Marriage',
          'Éthique de la table, de l’hospitalité et du mariage bienveillant',
          'Etiquette van maaltijden, gastvrijheid en een barmhartig huwelijk',
          'Tisch- und Gastfreundschaftsethik sowie barmherzige Eheführung',
          'Yemek, Misafirperverlik ve Huzurlu Aile Kurma Adabı',
          'Adab Makan, Menjamu Tamu, dan Membangun Pernikahan Sakinah',
          'Etichetta della tavola, ospitalità e matrimonio misericordioso'
        ),
        subtitle: loc8(
          'القناعة والشكر وإكرام الضيف، ومعايير اختيار الزوجين، وحسن العشرة وتأديب النفس',
          'Gratitude and hospitality, spouse selection, kind companionship, and patient forbearance',
          'Gratitude, hospitalité, choix du conjoint et patience conjugale',
          'Dankbaarheid, gastvrijheid, partnerkeuze en geduldige omgang',
          'Dankbarkeit, Gastfreundschaft, Partnerwahl und geduldiger Umgang',
          'Şükür, ikram, eş seçimi ve aile içi sabır ile nezaket',
          'Syukur, memuliakan tamu, memilih pasangan, dan kelembutan rumah tangga',
          'Gratitudine, ospitalità, scelta del coniuge e gentilezza familiare'
        ),
        quranEvidence: [
          {
            surah: 30,
            ayah: 21,
            surahNameAr: 'سورة الروم',
            surahNameEn: 'Surah Ar-Rum',
            textAr: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
            translationEn:
              'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عائشة رضي الله عنها أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated ‘A’ishah (may Allah be pleased with her) that the Prophet ﷺ said:',
          textAr: '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي.»',
          translationEn: '“The best of you is the one who is best to his family, and I am the best of you to my family.”',
          sourceAr: 'سنن الترمذي (٣٨٩٥) وابن ماجه (١٩٧٧) — حديث صحيح',
          sourceEn: 'Sunan al-Tirmidhi (3895) & Ibn Majah (1977) — Sahih',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: آداب الطعام والضيافة والشكر على النعمة',
            headingEn: 'First: Dining Etiquette, Moderation & Warm Hospitality',
            bodyAr:
              'يُبيّن الإمام الغزالي أن الطعام للمؤمن وسيلةٌ للتقوّي على الطاعة والعمل لا غايةٌ للتخمة والإسراف؛ فيُعلّم آداب التسمية والشكر والاجتماع على المائدة وعدم عيب الطعام، وإكرام الضيف من غير تكلّفٍ يُثقل المضيف ولا بخلٍ يُضيع حق الضيافة.',
            bodyEn:
              'Al-Ghazali teaches that food nourishes strength for worship and service rather than excess: beginning with Allah’s name, sharing meals together, never criticizing food, and welcoming guests warmly without pretentious burden.',
          },
          {
            headingAr: 'ثانياً: فقه المودة وحسن العشرة في «كتاب آداب النكاح»',
            headingEn: 'Second: Kindness & Patience in the Book of Marriage Etiquette',
            bodyAr:
              'يُسطّر الإمام الغزالي قاعدةً ذهبيةً في العشرة الزوجية لا تُنسى: «اعلم أنه ليس حُسنُ الخلق معها كفَّ الأذى عنها فحسب، بل احتمالُ الأذى منها والحلمُ عند طيشها وغضبها، اقتداءً برسول الله ﷺ». ويُوصي بالملاطفة والمداعبة المباحة والاعتدال في الغيرة والإنفاق بسخاءٍ بلا إسراف، وبالمقابل يوصي الزوجة بالإحسان والشكر وحفظ البيت لتقوم الأسرة على السكينة والمودة.',
            bodyEn:
              'Al-Ghazali writes a golden principle of marital character: “Good character toward one’s wife is not merely refraining from harming her, but patiently bearing moments of friction with forbearance and warmth, following the Messenger of Allah ﷺ.” He counsels playfulness, balanced care, generous provision, and mutual gratitude so the home becomes a sanctuary of peace.',
          },
        ],
        rulingsAr: [
          'حسن العشرة الزوجية يشمل كفّ الأذى، والرفق، واحتمال الهفوات، وتطييب الخاطر.',
          'الاعتدال في الطعام وإكرام الضيف دون إسراف من صميم الهدي النبوي.',
          'تقديم الدين والخلق والأمانة عند اختيار شريك الحياة أساسٌ لاستقرار الأسرة.',
        ],
        rulingsEn: [
          'Noble marital conduct pairs refraining from harm with forbearance, warmth, and emotional care.',
          'Moderation in dining and unpretentious hospitality embody Prophetic etiquette.',
          'Prioritizing faith, character, and trustworthiness secures lasting family peace.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع العادات: كتاب آداب الأكل وكتاب آداب النكاح)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Dining & Marriage Etiquette)',
        azharNoteAr: 'من أرقى النصوص التربوية المعتمدة في تأهيل المقبلين على الزواج بالأزهر الشريف.',
        azharNoteEn: 'Cherished text in Al-Azhar pre-marital and family guidance programs.',
        keywords: ['آداب النكاح', 'حسن العشرة', 'آداب الأكل', 'الضيافة', 'الأسرة', 'إحياء علوم الدين', 'الغزالي'],
      },
      {
        id: 'ghazali-ihya-q2-c2-kasb-halal',
        volumeId: 'ghazali-ihya-q2-adat',
        order: 5,
        readMinutes: 7,
        title: loc8(
          'آداب الكسب والمعاش وكتاب الحلال والحرام والورع في السوق',
          'Ethics of Earning a Living & The Book of Lawful and Unlawful',
          'Éthique du gain licite et Livre du Licite et de l’Illicite',
          'Ethiek van eerlijk werk en het Boek van Halal en Haram',
          'Ethik des redlichen Erwerbs und Buch des Erlaubten und Verbotenen',
          'Helal Kazanç Adabı, Helal-Haram Kitabı ve Ticarette İhsan',
          'Adab Mencari Nafkah serta Kitab Halal dan Haram dalam Muamalah',
          'Etica del lavoro lecito e Libro del Lecito e dell’Illecito'
        ),
        subtitle: loc8(
          'مراتب الكسب الثلاث (الصحة والعدل والإحسان)، السماحة في البيع، وتجنّب الشبهات',
          'Three tiers of commerce (validity, justice, Ihsan), leniency in trade, and avoiding doubt',
          'Trois niveaux du commerce (validité, justice, Ihsân) et évitement des zones grises',
          'Drie niveaus van handel (geldigheid, rechtvaardigheid, ihsan) en vermijden van twijfel',
          'Drei Stufen des Handels (Gültigkeit, Gerechtigkeit, Ihsan) und Meiden von Zweifelhaftem',
          'Ticarette üç mertebe (sıhhat, adalet, ihsan), kolaylık ve şüphelerden sakınma',
          'Tiga tingkat muamalah (sah, adil, ihsan), kelapangan berdagang, dan wara’',
          'Tre livelli del commercio (validità, giustizia, Ihsan) ed evitare il dubbio'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 168,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'يَا أَيُّهَا النَّاسُ كُلُوا مِمَّا فِي الْأَرْضِ حَلَالًا طَيِّبًا',
            translationEn: 'O mankind, eat from whatever is on earth that is lawful and wholesome.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن جابر بن عبد الله رضي الله عنهما أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Jabir ibn Abdullah (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى.»',
          translationEn:
            '“May Allah have mercy on a person who is generous and easygoing when selling, when buying, and when asking for repayment.”',
          sourceAr: 'صحيح البخاري (٢٠٧٦)',
          sourceEn: 'Sahih al-Bukhari (2076)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: الإحسان في السوق فوق مجرد الصحة القانونية',
            headingEn: 'First: Rising from Legal Validity to Ethical Excellence (Ihsan)',
            bodyAr:
              'يُبدع الإمام الغزالي في «كتاب آداب الكسب» حين يرتقي بأخلاقيات العمل والتجارة إلى ثلاث مراتب: «الصحة الفقهية» باستيفاء شروط العقد، ثم «العدل» بمنع الغش والاحتكار وتطفيف الميزان وإخفاء العيوب والمدح الكاذب للسلعة، ثم الذروة العليا وهي «الإحسان في المعاملة»؛ بأن يتساهل التاجر مع الفقير والمضطر، ويُقيل النادم إذا أراد ردّ السلعة، ويُنظر المعسر عند سداد الدين، ولا يستغل جهل المشتري بالسعر.',
            bodyEn:
              'In the Book of Earning, al-Ghazali elevates business ethics across three levels: legal validity of contracts, strict justice (zero fraud, hoarding, false advertising, or hidden defects), and finally moral excellence (Ihsan)—treating the poor generously, accepting polite returns from regretful buyers, granting extensions to struggling debtors, and never exploiting an uninformed customer.',
          },
          {
            headingAr: 'ثانياً: ميزان الحلال والحرام والورع المنضبط بلا وسوسة',
            headingEn: 'Second: Balanced Scrupulousness (Wara‘) Without Obsessive Anxiety',
            bodyAr:
              'يُبيّن الغزالي في «كتاب الحلال والحرام» أن الأصل في الأشياء الطاهرة الحلّ، وأن الورع الحقيقي يكون بتحرّي الكسب الطيب واجتناب الرشوة والربا وأكل المال العام، مع التحذير الشديد من «الورع الفاسد والوسوسة» التي تشق على النفس وتسيء الظن بالناس دون برهان؛ لأن دين الله يسرٌ وقصدٌ وعدل.',
            bodyEn:
              'In the Book of Lawful and Unlawful, al-Ghazali underscores that lawful livelihood is the norm and true scrupulousness means avoiding bribery, usury, and embezzlement—while firmly warning against neurotic scrupulosity (Waswasah) that breeds unfounded suspicion and needless hardship.',
          },
        ],
        rulingsAr: [
          'السعي في طلب الرزق الحلال لإعفاف النفس والأسرة ونفع الناس عبادةٌ عظيمة.',
          'يحرم الاحتكار والغش وإخفاء عيوب السلعة والرشوة وأكل أموال الناس بالباطل.',
          'الإحسان في البيع والشراء وإنظار المعسر سببٌ لنزول الرحمة والبركة في الرزق.',
        ],
        rulingsEn: [
          'Earning an honest livelihood to support one’s family and serve society is noble worship.',
          'Monopoly hoarding, fraud, hidden defects, and bribery are strictly prohibited.',
          'Leniency in trade and patience with struggling debtors invite divine mercy and Barakah.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع العادات: آداب الكسب والحلال والحرام)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Earning & Lawful/Unlawful)',
        azharNoteAr: 'مرجع تربوي وأخلاقي جامع لضوابط الاقتصاد والسوق النظيف.',
        azharNoteEn: 'Comprehensive moral charter for ethical commerce and clean markets.',
        keywords: ['آداب الكسب', 'الحلال والحرام', 'السماحة في البيع', 'الإحسان', 'الورع', 'إحياء علوم الدين', 'الغزالي'],
      },
      {
        id: 'ghazali-ihya-q2-c3-ukhuwwah-nubuwwah',
        volumeId: 'ghazali-ihya-q2-adat',
        order: 6,
        readMinutes: 7,
        title: loc8(
          'آداب الأخوّة والصحبة والجوار والأمر بالمعروف بالرفق وأخلاق النبوة',
          'Brotherhood, Neighborliness, Gentle Counsel & Prophetic Character',
          'Fraternité, bon voisinage, conseil bienveillant et caractère prophétique',
          'Broederschap, goed nabuurschap, zachte raadgeving en profetisch karakter',
          'Brüderlichkeit, gute Nachbarschaft, sanfte Ermahnung und prophetischer Charakter',
          'Kardeşlik, Komşuluk, Rıfk ile İyiliği Emretme ve Nübüvvet Ahlakı',
          'Adab Persaudaraan, Bertetangga, Amar Makruf Santun, dan Akhlak Nabi ﷺ',
          'Fratellanza, buon vicinato, consiglio gentile e carattere profetico'
        ),
        subtitle: loc8(
          'حقوق الصديق الثمانية، حفظ الجار وصلة الرحم، وشروط النصيحة بالحكمة لا التشهير',
          'Eight rights of friendship, honoring neighbors, and wisdom-led counsel without shaming',
          'Huit droits de l’amitié, respect des voisins et conseil discret sans humiliation',
          'Acht rechten van vriendschap, burenrecht en wijze raad zonder beschaming',
          'Acht Rechte der Freundschaft, Nachbarrecht und weiser Rat ohne Bloßstellung',
          'Dostluğun sekiz hakkı, komşuluk ve kırmadan hikmetle nasihat',
          'Delapan hak sahabat, memuliakan tetangga, dan nasihat bijak tanpa mempermalukan',
          'Otto diritti dell’amicizia, rispetto dei vicini e consiglio saggio senza umiliazione'
        ),
        quranEvidence: [
          {
            surah: 68,
            ayah: 4,
            surahNameAr: 'سورة القلم',
            surahNameEn: 'Surah Al-Qalam',
            textAr: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
            translationEn: 'And indeed, you are of a great moral character.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عائشة رضي الله عنها أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated ‘A’ishah (may Allah be pleased with her) that the Prophet ﷺ said:',
          textAr: '«إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ.»',
          translationEn:
            '“Gentleness is not placed in anything except that it adorns it, and it is not removed from anything except that it disfigures it.”',
          sourceAr: 'صحيح مسلم (٢٥٩٤)',
          sourceEn: 'Sahih Muslim (2594)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: حقوق الصحبة الثمانية وعمارة المجتمع بالمحبة',
            headingEn: 'First: Eight Rights of Brotherhood & Civic Harmony',
            bodyAr:
              'يُحصي الإمام الغزالي ثمانية حقوقٍ راقية للأخوّة والصحبة: المواساة بالمال والنفس، والإعانة قبل السؤال، وكفّ اللسان عن العيب والغيبة والجدال العقيم، والنطق بما يُسرّ الصديق ويدلّه على الخير، والعفو عن الزلات، والدعاء له بظهر الغيب حياً وميتاً، والوفاء والإخلاص لأهله بعده، وترك التكلّف والتثقيل عليه.\n\nكما يُفصّل حقوق الجار المسلم وغير المسلم، وحق الوالدين والأرحام، وكفّ الأذى وإفشاء السلام بوصفها أعمدة تماسك المجتمع.',
            bodyEn:
              'Al-Ghazali enumerates eight elevated rights of friendship: mutual support, proactive help before being asked, guarding the tongue from backbiting and petty argument, encouraging words, forgiving lapses, praying for one’s friend in absence, loyalty to their family, and ease without burden.\n\nHe likewise honors neighbors of all faiths, kinship ties, and greeting all with peace as pillars of social cohesion.',
          },
          {
            headingAr: 'ثانياً: ضوابط النصيحة بالرفق وأخلاق النبوة',
            headingEn: 'Second: Gentle Counsel & Living the Character of the Prophet ﷺ',
            bodyAr:
              'يُرسّخ الغزالي في «الأمر بالمعروف والنهي عن المنكر» أن النصيحة لا تصحّ إلا بالعلم والورع والرفق والستر؛ فيمنع التطفّل والتجسّس والتشهير بالناس، ويجعل التغيير باليد من اختصاص أولي الأمر والقانون لا الأفراد منعاً للفتنة، ثم يختم الربع بصورةٍ مشرقة لهدي النبي ﷺ في التواضع والرحمة والكرم والابتسام والوفاء، ليكون الأسوة العملية لكل مسلم في حياته اليومية.',
            bodyEn:
              'In Enjoining Good, al-Ghazali insists that advice requires knowledge, gentleness, and privacy—forbidding spying, public shaming, or vigilante enforcement (which belongs solely to lawful authorities). He closes the quarter with a luminous portrait of the Prophet’s ﷺ humility, mercy, warmth, and fidelity as our living daily exemplar.',
          },
        ],
        rulingsAr: [
          'النصيحة الصادقة تكون في السرّ بالرفق والحكمة، وليس بالتشهير ولا التجسّس ولا التعنيف.',
          'إكرام الجار وكفّ الأذى عنه واجبٌ أخلاقي وشرعي يشمل المسلم وغير المسلم.',
          'الاقتداء بأخلاق النبي ﷺ في الرحمة والصدق والتواضع هو المعيار الحقيقي للتديّن.',
        ],
        rulingsEn: [
          'Sincere counsel is offered privately with gentleness and wisdom—never through spying or public shaming.',
          'Honoring and refraining from harming neighbors applies universally to Muslim and non-Muslim neighbors alike.',
          'Embodying the Prophet’s ﷺ mercy, honesty, and humility is the true measure of religious devotion.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع العادات: الصحبة، الأمر بالمعروف، وأخلاق النبوة)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Brotherhood, Counsel & Prophetic Ethics)',
        azharNoteAr: 'يؤصّل الأخلاق الاجتماعية ومنهج الدعوة بالحكمة والموعظة الحسنة في الأزهر الشريف.',
        azharNoteEn: 'Grounds social ethics and wisdom-led outreach per Al-Azhar standards.',
        keywords: ['الأخوة', 'الصحبة', 'الجار', 'الرفق', 'أخلاق النبوة', 'إحياء علوم الدين', 'الغزالي'],
      },
    ],
  },
  {
    id: 'ghazali-ihya-q3-muhlikat',
    number: 3,
    wingId: 'ihya',
    title: loc8(
      'المجلد الثالث (إحياء علوم الدين): ربع المهلكات الكامل',
      'Volume 3 (Ihya’): Complete Quarter of Destructive Vices of the Heart',
      'Tome 3 (Ihyâ’) : Le Quart Complet des Vices Destructeurs du Cœur',
      'Deel 3 (Ihya’): Het Volledige Kwartier van Hartziekten (Muhlikat)',
      'Band 3 (Ihya’): Das vollständige Viertel der Herzenskrankheiten (Muhlikat)',
      '3. Cilt (İhyâ): Kalbi Helak Eden Afetler (Rub‘u’l-Mühlikât)',
      'Jilid 3 (Ihya’): Seperempat Penyakit Hati Lengkap (Rub‘ al-Muhlikat)',
      'Volume 3 (Ihya’): Il Quarto Completo dei Vizi Distruttivi del Cuore'
    ),
    subtitle: loc8(
      'عجائب القلب ورياضة النفس، آفات اللسان، الغضب والحقد والحسد، البخل والرياء والكبر والغرور',
      'Wonders of the heart, discipline of the self, sins of the tongue, anger, envy, greed, pride & delusion',
      'Merveilles du cœur, discipline de l’âme, fautes de la langue, colère, envie, orgueil et illusion',
      'Wonderen van het hart, zelfdiscipline, zonden van de tong, woede, jaloezie, hoogmoed en zelfbedrog',
      'Wunder des Herzens, Selbstdisziplin, Zungensünden, Zorn, Neid, Hochmut und Selbsttäuschung',
      'Kalbin acaiplikleri, nefis terbiyesi, dil afetleri, öfke, haset, riya, kibir ve gurur',
      'Keajaiban hati, riyadhah jiwa, bahaya lisan, marah, hasad, riya, sombong, dan ghurur',
      'Meraviglie del cuore, disciplina dell’anima, peccati della lingua, ira, invidia e orgoglio'
    ),
    overviewAr:
      'يتجلّى الإمام الغزالي في «ربع المهلكات» بوصفه أعظم طبيبٍ نفسيٍّ وروحيٍّ في التراث الإسلامي؛ فيُشرّح بنية القلب الإنساني ورياضة النفس وتهذيب الأخلاق، ثم يضع علاجاً علمياً وعملياً لآفات اللسان، والغضب والحقد والحسد، وحب الدنيا والبخل، والرياء والكبر والعجب والغرور.',
    overviewEn:
      'In the Quarter of Destructive Vices, Imam al-Ghazali shines as the foremost physician of the human psyche and soul: mapping the inner dynamics of the heart, demonstrating how character can be transformed, and providing cognitive and behavioral cures for sins of the tongue, anger, malice, envy, greed, ostentation, arrogance, and self-delusion.',
    chapters: [
      {
        id: 'ghazali-ihya-q3-c1-qalb-riyadah',
        volumeId: 'ghazali-ihya-q3-muhlikat',
        order: 7,
        readMinutes: 7,
        title: loc8(
          'شرح عجائب القلب ورياضة النفس وإمكانية تهذيب الأخلاق',
          'Wonders of the Heart, Training the Self & Transforming Character',
          'Merveilles du cœur, discipline de l’âme et transformation du caractère',
          'Wonderen van het hart, training van de ziel en karaktervorming',
          'Wunder des Herzens, Schulung der Seele und Formbarkeit des Charakters',
          'Kalbin Acâiplikleri, Nefis Terbiyesi ve Ahlakın Değişebilirliği',
          'Keajaiban Hati, Riyadhah Jiwa, dan Pembentukan Akhlak Mulia',
          'Meraviglie del cuore, disciplina dell’anima e trasformazione del carattere'
        ),
        subtitle: loc8(
          'لماذا الأخلاق قابلة للتغيير بالعادة والمجاهدة، وميزان الاعتدال بين الإفراط والتفريط',
          'Why character is transformable via habit and training, and the golden mean of virtues',
          'Pourquoi le caractère peut se transformer par l’habitude et le juste milieu',
          'Waarom karakter veranderbaar is door gewoonte en het gulden midden',
          'Warum Charakter durch Gewohnheit formbar ist und die goldene Mitte der Tugend',
          'Ahlakın alışkanlık ve mücahedeyle değişmesi ve itidal ölçüsü',
          'Mengapa akhlak dapat dibentuk lewat kebiasaan serta keseimbangan sifat',
          'Perché il carattere può trasformarsi con l’abitudine e il giusto mezzo'
        ),
        quranEvidence: [
          {
            surah: 91,
            ayah: 9,
            endAyah: 10,
            surahNameAr: 'سورة الشمس',
            surahNameEn: 'Surah Ash-Shams',
            textAr: 'قَدْ أَفْلَحَ مَن زَكَّاهَا ۝ وَقَدْ خَابَ مَن دَسَّاهَا',
            translationEn: 'He has succeeded who purifies it, and he has failed who instills it with corruption.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن النعمان بن بشير رضي الله عنهما أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated al-Nu‘man ibn Bashir (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلَا وَهِيَ الْقَلْبُ.»',
          translationEn:
            '“Verily, in the body there is a morsel of flesh: if it is sound, the entire body is sound; and if it is corrupt, the entire body is corrupt—truly, it is the heart.”',
          sourceAr: 'صحيح البخاري (٥٢) وصحيح مسلم (١٥٩٩)',
          sourceEn: 'Sahih al-Bukhari (52) & Sahih Muslim (1599)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: النفس قابلة للإصلاح — رد الغزالي على اليأس من تغيير الطبع',
            headingEn: 'First: Refuting Fatalism — Character Can Be Cultivated',
            bodyAr:
              'يردّ الإمام الغزالي على من ييأس ويقول «هذا طبعي ولا أستطيع تغييره» بحجةٍ عقلية وشرعية باهرة: لو كانت الأخلاق لا تقبل التغيير لبطلت الوصايا والمواعظ والتربية والأنبياء؛ ونحن نرى الطير الجارح يُدرّب فيألف، والمهر الجامح يُروّض فيلين، فكيف بالعقل الإنساني المكرّم؟!\n\nويُبيّن أن طريق التغيير هو «التطبّع والتكرار التدريجي» — فمن أراد الحلم تدرّب على كظم الغيظ حتى يصير الحلم سجيةً، ومن أراد الكرم تدرّب على العطاء المنتظم حتى تطمئن به نفسه، وهو ما يوافقه تماماً علم النفس السلوكي الحديث في بناء العادات.',
            bodyEn:
              'Imam al-Ghazali refutes fatalism (“that is just my temperament”): if character could not change, revelation, education, and moral counsel would be meaningless. Even wild falcons and horses respond to patient training—how much more the honored human mind!\n\nTransformation happens through deliberate, repeated practice: cultivating patience by consciously restraining anger until calm becomes second nature, and generosity by regular giving—anticipating modern behavioral psychology on habit formation by nine centuries.',
          },
          {
            headingAr: 'ثانياً: فضيلة الاعتدال في الشهوة والغضب لا القمع ولا الإطلاق',
            headingEn: 'Second: Virtuous Balance Over Repression or Indulgence',
            bodyAr:
              'يُرسّخ الغزالي منهجاً وسطياً متزناً: ليس المطلوب قتل الغضب أو الشهوة لأن بهما بقاء الإنسان ودفاعه عن الحق والنسل، بل المطلوب تهذيبهما تحت سلطان العقل والشرع؛ فتتحول قوة الغضب المهذّبة إلى «شجاعة ونخوة وحماية للضعيف»، وتتحول الشهوة المهذّبة إلى «عفةٍ وزواجٍ كريم وقناعة».',
            bodyEn:
              'Al-Ghazali rejects extreme repression: the goal is not erasing natural drives—which preserve life and family—but disciplining them under reason and Sharia so anger refines into noble courage and desire refines into chastity and wholesome marriage.',
          },
        ],
        rulingsAr: [
          'صلاح القلب أصلٌ لصلاح الجوارح والسلوك، وتزكيته عمليةٌ مستمرة قابلةٌ للنجاح بالتدرج.',
          'بناء الخلق الحسن يتم بالمعرفة والتمرّن العملي المنتظم والصحبة الصالحة.',
          'الوسطية الإسلامية تهذّب القوى النفسية وتوجّهها للخير دون كبتٍ مُمرض ولا انفلاتٍ مفسد.',
        ],
        rulingsEn: [
          'Soundness of the heart drives righteous conduct, and character grows steadily through practice.',
          'Lasting virtues are built via self-awareness, consistent habits, and upright companionship.',
          'Islamic moderation refines human drives toward virtue rather than unhealthy repression or excess.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع المهلكات: شرح عجائب القلب ورياضة النفس)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Wonders of the Heart & Disciplining the Soul)',
        azharNoteAr: 'حجر الأساس في علم النفس التربوي والأخلاقي الإسلامي.',
        azharNoteEn: 'Foundational classic of Islamic ethical and educational psychology.',
        keywords: ['عجائب القلب', 'رياضة النفس', 'تهذيب الأخلاق', 'تغيير العادات', 'إحياء علوم الدين', 'الغزالي'],
      },
      {
        id: 'ghazali-ihya-q3-c2-lisan-ghadab-hasad',
        volumeId: 'ghazali-ihya-q3-muhlikat',
        order: 8,
        readMinutes: 7,
        title: loc8(
          'آفات اللسان العشرون وعلاج الغضب والحقد والحسد',
          'Twenty Perils of the Tongue & Curing Anger, Grudges & Envy',
          'Vingt fautes de la langue et remèdes contre la colère, la rancune et l’envie',
          'Twintig gevaren van de tong en genezing van woede, wrok en afgunst',
          'Zwanzig Gefahren der Zunge und Heilung von Zorn, Groll und Neid',
          'Dilin Yirmi Afeti ile Öfke, Kin ve Haset Tedavisi',
          'Dua Puluh Bahaya Lisan serta Terapi Marah, Dendam, dan Hasad',
          'Venti pericoli della lingua e rimedi per ira, rancore e invidia'
        ),
        subtitle: loc8(
          'حماية الأعراض من الغيبة والنميمة والتنمر، والخطوات العملية لكظم الغيظ وإطفاء الحسد',
          'Protecting honor from gossip and bullying, and practical steps to calm anger and heal envy',
          'Protéger l’honneur de la médisance et guérir la colère et l’envie',
          'Bescherming tegen roddel en praktische stappen tegen woede en jaloezie',
          'Schutz vor übler Nachrede sowie praktische Wege gegen Zorn und Neid',
          'Gıybet ve nemîmeden korunma, öfkeyi yenme ve hasedi söndürme yolları',
          'Menjaga kehormatan dari ghibah dan langkah praktis meredam amarah serta hasad',
          'Tutela dalla maldicenza e passi pratici per placare ira e invidia'
        ),
        quranEvidence: [
          {
            surah: 49,
            ayah: 12,
            surahNameAr: 'سورة الحجرات',
            surahNameEn: 'Surah Al-Hujurat',
            textAr: 'وَلَا تَجَسَّسُوا وَلَا يَغْتَب بَّعْضُكُم بَعْضًا ۚ أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ',
            translationEn:
              'And do not spy or backbite each other. Would one of you like to eat the flesh of his brother when dead? You would detest it.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن رجلاً قال للنبي ﷺ: أوصني، قال:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that a man asked the Prophet ﷺ for counsel:',
          textAr: '«لَا تَغْضَبْ» فَرَدَّدَ مِرَارًا، قَالَ: «لَا تَغْضَبْ.»',
          translationEn: '“Do not become angry.” He repeated his request several times, and the Prophet ﷺ replied: “Do not become angry.”',
          sourceAr: 'صحيح البخاري (٦١١٦)',
          sourceEn: 'Sahih al-Bukhari (6116)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: تشريح آفات اللسان وحمايته في الواقع والفضاء الرقمي',
            headingEn: 'First: Guarding Speech in Daily Life & Digital Spaces',
            bodyAr:
              'يُحصي الإمام الغزالي عشرين آفةً خطيرةً للسان تبدأ بفضول الكلام والخصومة والمراء والفحش واللعن والسخرية وإفشاء السرّ والوعد الكاذب والغيبة والنميمة وذي الوجهين؛ ويُنبّه إلى أن القلم (والكتابة في عصرنا على المنصات) أحد اللسانين؛ فالمؤمن يزن كلمته قبل نطقها أو نشرها بميزان النفع والصدق والستر.',
            bodyEn:
              'Imam al-Ghazali maps twenty perils of the tongue—idle talk, quarreling, vulgarity, mockery, betraying confidences, backbiting, tale-bearing, and two-faced speech—observing that the pen (and today, digital writing) is the second tongue, calling believers to weigh every word by truth, benefit, and mercy.',
          },
          {
            headingAr: 'ثانياً: الوصفة النبوية والغزالية لعلاج الغضب والحسد',
            headingEn: 'Second: Cognitive & Behavioral Remedies for Anger and Envy',
            bodyAr:
              'يُقدّم الغزالي علاجاً مزدوجاً للغضب: علميّ (تذكّر عاقبة الندم وأن الله أقدر عليك منك على من أغضبك) وعمليّ نبويّ (الاستعاذة بالله، وتغيير الهيئة بالجلوس أو الاضطجاع، والسكوت الفوري، والوضوء بالماء البارد). أما الحسد فيُعالجه بمخالفة هواه: أن يعلم الحاسد أن حسده يضرّ نفسه أولاً ولا يغيّر قسمة الله، ثم يُلزم نفسه بالدعاء للمحسود بالبركة ومقابلته بالسلام والود حتى يصفو القلب.',
            bodyEn:
              'Al-Ghazali pairs cognitive insight with Prophetic actions to defuse anger: remembering future regret and Allah’s mercy, seeking refuge in Allah, pausing silently, changing posture (sitting down), and cooling off with Wudu. Envy is cured by recognizing that it burns the envious heart first while changing nothing of Allah’s decree—then actively praying for the other person’s blessing until bitterness dissolves.',
          },
        ],
        rulingsAr: [
          'صون اللسان والقلم عن الغيبة والنميمة والسخرية وإفشاء الأسرار واجبٌ شرعي عظيم.',
          'علاج نوبة الغضب الفوري: الاستعاذة، الصمت، تغيير الجلسة، والوضوء، وتأجيل القرار حتى الهدوء.',
          'دواء الحسد العملي هو الرضا بقسمة الله والدعاء للآخرين بالخير والبركة.',
        ],
        rulingsEn: [
          'Guarding both spoken and written words from gossip, mockery, and betrayal of trust is mandatory.',
          'Immediate remedies for anger: seeking refuge in Allah, silence, sitting down, Wudu, and delaying decisions.',
          'The antidote to envy is contentment with Allah’s wisdom and sincerely praying for others’ good.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع المهلكات: آفات اللسان، ذم الغضب والحقد والحسد)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Perils of the Tongue & Curing Anger/Envy)',
        azharNoteAr: 'متوافق مع هدي الصحيحين في حفظ الأعراض وسلامة الصدر.',
        azharNoteEn: 'Directly grounded in Sahih al-Bukhari and Muslim.',
        keywords: ['آفات اللسان', 'الغيبة', 'علاج الغضب', 'الحسد', 'سلامة الصدر', 'إحياء علوم الدين', 'الغزالي'],
      },
      {
        id: 'ghazali-ihya-q3-c3-riya-kibr-ghurur',
        volumeId: 'ghazali-ihya-q3-muhlikat',
        order: 9,
        readMinutes: 7,
        title: loc8(
          'ذم البخل والرياء والكِبر والعُجب والغرور وطرق التحرّر منها',
          'Overcoming Greed, Ostentation (Riya’), Arrogance & Self-Delusion',
          'Vaincre l’avarice, l’ostentation (Riyâ’), l’orgueil et l’illusion de soi',
          'Hebzucht, uiterlijk vertoon (riya’), hoogmoed en zelfbedrog overwinnen',
          'Geiz, Augendienerei (Riya’), Hochmut und Selbsttäuschung überwinden',
          'Cimrilik, Riya, Kibir, Ucub ve Gururdan Kurtulma Yolları',
          'Mengatasi Kikir, Riya, Sombong, Ujub, dan Ghurur',
          'Superare avidità, ostentazione (Riya’), orgoglio e autoinganno'
        ),
        subtitle: loc8(
          'خفايا الرياء الدقيق، والفرق بين عزّة النفس والكِبر المذموم، ومزالق الغرور الديني',
          'Subtle forms of Riya’, dignity vs. arrogance, and traps of spiritual self-delusion',
          'Riyâ’ subtil, dignité vs orgueil et pièges de l’auto-illusion spirituelle',
          'Subtiele riya’, waardigheid vs. hoogmoed en valkuilen van zelfbedrog',
          'Subtile Riya’, Würde vs. Hochmut und Fallen religiöser Selbsttäuschung',
          'Gizli riya, izzet ile kibir arasındaki fark ve dinî gurur tuzakları',
          'Riya halus, beda harga diri dan sombong, serta jebakan ghurur',
          'Riya’ sottile, dignità vs orgoglio e trappole dell’autoinganno'
        ),
        quranEvidence: [
          {
            surah: 18,
            ayah: 110,
            surahNameAr: 'سورة الكهف',
            surahNameEn: 'Surah Al-Kahf',
            textAr: 'فَمَن كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا',
            translationEn:
              'So whoever hopes for the meeting with his Lord—let him do righteous work and not associate in the worship of his Lord anyone.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن مسعود رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abdullah ibn Mas‘ud (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«لَا يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ... الْكِبْرُ بَطَرُ الْحَقِّ وَغَمْطُ النَّاسِ.»',
          translationEn:
            '“No one with an atom’s weight of arrogance in his heart will enter Paradise… Arrogance is rejecting the truth and looking down on people.”',
          sourceAr: 'صحيح مسلم (٩١)',
          sourceEn: 'Sahih Muslim (91)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: كشف خفايا الرياء وتحرير القلب من أسر تصفيق الناس',
            headingEn: 'First: Exposing Subtle Riya’ & Freedom from Approval-Seeking',
            bodyAr:
              'يُحلّل الإمام الغزالي مرض «الرياء» ببصيرةٍ نافذة: فهو استرقاقٌ للقلب يجعل الإنسان أسيراً لنظرة الناس ومدحهم وذمّهم. ويُبيّن أن علاجه ليس بترك العمل الصالح خوفاً من الرياء (فترك العمل لأجل الناس رياءٌ أيضاً!)، بل بالمداومة على العمل مع مجاهدة النية وإخفاء النوافل والصدقات ما أمكن، وتذكّر أن المخلوق لا يملك لك نفعاً ولا ضراً عند الله.',
            bodyEn:
              'Al-Ghazali diagnoses ostentation (Riya’) as psychological captivity to human applause. Crucially, the cure is never abandoning good deeds out of fear of showing off—rather, one persists in good works while purifying intention, keeping voluntary charity and devotion private, and remembering that only Allah’s acceptance lasts.',
          },
          {
            headingAr: 'ثانياً: علاج الكِبر والعُجب والتحذير من «الغرور الديني»',
            headingEn: 'Second: Healing Arrogance & Exposing Religious Self-Delusion',
            bodyAr:
              'يُفرّق الغزالي بين الكرامة والنظافة وحسن الهيئة المشروعة وبين «الكِبر» الذي هو ردّ الحق واحتقار الناس. ثم يختم ربع المهلكات بكتابٍ فريد هو «ذم الغرور» يفضح فيه انخداع بعض المتدينين أو العلماء أو الأغنياء بظاهر أعمالهم مع غفلتهم عن حقوق الناس وإخلاص القلوب؛ ليبقى المؤمن متواضعاً دائماً، راجياً رحمة ربه لا متكئاً على عُجبه بعمله.',
            bodyEn:
              'Al-Ghazali distinguishes dignified self-respect and neat appearance from arrogance (rejecting truth and scorning others). Closing with the Book of Delusion (Ghurur), he warns against spiritual complacency—where scholars, devotees, or benefactors rely on outward appearances while neglecting sincerity and people’s rights—keeping the believer grounded in humble reliance on Allah’s mercy.',
          },
        ],
        rulingsAr: [
          'لا يُترك العمل الصالح خشية الرياء، بل يُفعل وتُجاهد النفس على إخلاصه لله وحده.',
          'علاج الكِبر هو قبول الحق ممن قاله، وتواضع الخدمة، وتذكّر ضعف الإنسان وافتقاره لربه.',
          'المال نعمةٌ محمودةٌ حين يُكسب حلالاً ويُؤدّى حقه، وإنما المذموم البخل واستعباد القلب للمال.',
        ],
        rulingsEn: [
          'Never abandon good deeds out of fear of Riya’; continue doing good while purifying intention.',
          'Arrogance is healed by accepting truth from anyone, humble service, and remembering dependence on Allah.',
          'Lawful wealth used generously is a blessing; only greed and enslavement to wealth are condemned.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع المهلكات: ذم البخل والجاه والرياء والكبر والغرور)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books on Greed, Ostentation, Pride & Delusion)',
        azharNoteAr: 'من أعمق أبواب التربية الأخلاقية والوقاية من العجب والغلو.',
        azharNoteEn: 'Deep ethical safeguard against spiritual vanity and conceit.',
        keywords: ['الرياء', 'الكبر', 'العجب', 'الغرور', 'الإخلاص', 'التواضع', 'إحياء علوم الدين', 'الغزالي'],
      },
    ],
  },
  {
    id: 'ghazali-ihya-q4-munjiyat',
    number: 4,
    wingId: 'ihya',
    title: loc8(
      'المجلد الرابع (إحياء علوم الدين): ربع المنجيات الكامل',
      'Volume 4 (Ihya’): Complete Quarter of Saving Virtues',
      'Tome 4 (Ihyâ’) : Le Quart Complet des Vertus Salvatrices',
      'Deel 4 (Ihya’): Het Volledige Kwartier van Reddende Deugden',
      'Band 4 (Ihya’): Das vollständige Viertel der rettenden Tugenden',
      '4. Cilt (İhyâ): Kurtuluşa Erdiren Faziletler (Rub‘u’l-Müncîyât)',
      'Jilid 4 (Ihya’): Seperempat Amal Penyelamat Lengkap (Rub‘ al-Munjiyat)',
      'Volume 4 (Ihya’): Il Quarto Completo delle Virtù Salvatrici'
    ),
    subtitle: loc8(
      'التوبة، الصبر والشكر، الخوف والرجاء، التوكل، المحبة والأنس والرضا، الإخلاص والمراقبة وذكر الموت',
      'Repentance, patience & gratitude, awe & hope, trust, love of Allah, sincerity, mindfulness & eternity',
      'Repentir, patience et gratitude, confiance, amour de Dieu, sincérité et vigilance',
      'Berouw, geduld en dankbaarheid, vertrouwen, liefde voor Allah, oprechtheid en waakzaamheid',
      'Reue, Geduld und Dankbarkeit, Gottvertrauen, Liebe zu Allah, Aufrichtigkeit und Achtsamkeit',
      'Tövbe, sabır-şükür, korku-ümit, tevekkül, muhabbet-rıza, ihlas ve murakabe',
      'Taubat, sabar-syukur, khauf-raja’, tawakal, mahabbah-ridha, ikhlas, dan muraqabah',
      'Pentimento, pazienza e gratitudine, fiducia, amore per Allah, sincerità e vigilanza'
    ),
    overviewAr:
      'يُتوّج «ربع المنجيات» موسوعة «إحياء علوم الدين» ببناء مقامات الإيمان العشر التي تملأ القلب سكينةً وقوةً وأملاً: التوبة النصوح، الصبر والشكر، توازن الخوف والرجاء، الفقر والزهد المتزن، التوحيد والتوكل مع الأخذ بالأسباب، المحبة والشوق والأنس والرضا، النية والإخلاص والصدق، المراقبة والمحاسبة، التفكّر في خلق الله، وذكر الموت والاستعداد للآخرة بأملٍ وعمل.',
    overviewEn:
      'The Quarter of Saving Virtues crowns Ihya’ Ulum al-Din with ten uplifting spiritual stations: sincere repentance, patience and gratitude, balanced awe and hope, dignified detachment, active trust in Allah (Tawakkul), love and contentment, sincerity and truthfulness, mindful self-accounting, reflection on creation, and purposeful awareness of eternity.',
    chapters: [
      {
        id: 'ghazali-ihya-q4-c1-tawbah-sabr-shukr',
        volumeId: 'ghazali-ihya-q4-munjiyat',
        order: 10,
        readMinutes: 7,
        title: loc8(
          'التوبة النصوح والصبر والشكر وتوازن الخوف والرجاء',
          'Sincere Repentance, Patience, Gratitude & Balance of Awe and Hope',
          'Repentir sincère, patience, gratitude et équilibre entre crainte et espoir',
          'Oprecht berouw, geduld, dankbaarheid en balans tussen ontzag en hoop',
          'Aufrichtige Reue, Geduld, Dankbarkeit und Gleichgewicht von Ehrfurcht und Hoffnung',
          'Nasuh Tövbe, Sabır-Şükür ve Havf-Recâ Dengesi',
          'Taubat Nasuha, Sabar-Syukur, serta Keseimbangan Khauf dan Raja’',
          'Pentimento sincero, pazienza, gratitudine ed equilibrio tra timore e speranza'
        ),
        subtitle: loc8(
          'أركان التوبة وردّ المظالم، وكيف يصير الشكر مضاعفاً للنعم، والرجاء الصادق دون قنوط',
          'Pillars of repentance and restitution, gratitude multiplying blessings, and active hope',
          'Piliers du repentir, gratitude qui accroît les bienfaits et espérance active',
          'Pilaren van berouw, dankbaarheid en actieve hoop zonder wanhoop',
          'Säulen der Reue, Dankbarkeit und tätige Hoffnung ohne Verzweiflung',
          'Tövbenin rükünleri, nimeti artıran şükür ve ümitsizlikten koruyan recâ',
          'Rukun taubat dan mengembalikan hak, syukur penambah nikmat, dan harapan tulus',
          'Pilastri del pentimento, gratitudine e speranza attiva senza disperazione'
        ),
        quranEvidence: [
          {
            surah: 39,
            ayah: 53,
            surahNameAr: 'سورة الزمر',
            surahNameEn: 'Surah Az-Zumar',
            textAr: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ',
            translationEn:
              'Say, “O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.”',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن صهيب الرومي رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Suhayb (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ... إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ.»',
          translationEn:
            '“How wondrous is the affair of the believer, for all his affairs are good: if ease befalls him, he is grateful and that is good for him; and if hardship strikes him, he is patient and that is good for him.”',
          sourceAr: 'صحيح مسلم (٢٩٩٩)',
          sourceEn: 'Sahih Muslim (2999)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: التوبة باب الرجاء الدائم وبناء الحياة الجديدة',
            headingEn: 'First: Repentance as Perpetual Renewal & Restoring Rights',
            bodyAr:
              'يُقيم الإمام الغزالي «كتاب التوبة» على ثلاثية «العلم والحال والعمل»: علمٌ بضرر الذنب، وحالُ ندمٍ صادقٍ في القلب، وعملٌ بالإقلاع والعزم على عدم العودة وردّ حقوق العباد ومظالمهم. ويؤكّد أن باب التوبة لا يُغلق أبداً ما دام في العمر نفَس، وأن الله يفرح بتوبة عبده ويمحو بها ما قبلها، فلا مكان لليأس ولا القنوط في قلب المؤمن.',
            bodyEn:
              'Imam al-Ghazali structures repentance on three pillars: awareness of harm, sincere remorse of heart, and concrete action—ceasing the wrong, resolving not to return, and restoring any violated rights of others. The door of mercy remains wide open throughout life, leaving zero place for despair.',
          },
          {
            headingAr: 'ثانياً: الصبر والشكر وتوازن الخوف والرجاء',
            headingEn: 'Second: Patience, Gratitude & Winged Balance of Awe and Hope',
            bodyAr:
              'يُبيّن الغزالي أن الإيمان نصفان: نصفٌ صبرٌ (على الطاعة، وعن المعصية، وعلى أقدار الله)، ونصفٌ شكرٌ (بالمعرفة بالقلب، والثناء باللسان، واستعمال النعمة فيما يُرضي الله بالجوارح). أما الخوف والرجاء فيُشبّههما بجناحي الطائر لا يطير بأحدهما دون الآخر: فالخوف المحمود يمنع التهاون والظلم، والرجاء الصادق يُثمر النشاط والمحبة وحسن الظن بالله، مع تغليب الرجاء عند الضعف والمرض وختام العمر.',
            bodyEn:
              'Al-Ghazali explains that faith rests on two halves: patience (in obedience, in restraint, and amid trials) and gratitude (recognizing the Benefactor in heart, praising with the tongue, and using every blessing ethically). Awe and hope are the two wings of the soul—awe guards against negligence while hope energizes action and loving trust, with hope prevailing in moments of frailty and illness.',
          },
        ],
        rulingsAr: [
          'التوبة النصوح تشمل الإقلاع والندم والعزم وردّ حقوق الناس إذا تعلّقت بها.',
          'الشكر الكامل يتحقق بالقلب واللسان وتوجيه النعمة في الخير ونفع الخلق.',
          'توازن الخوف والرجاء يحفظ المؤمن من الأمن المغرور ومن اليأس القانط معاً.',
        ],
        rulingsEn: [
          'Complete repentance requires remorse, ceasing the sin, firm resolve, and restoring others’ rights.',
          'True gratitude aligns heart, speech, and using blessings for good.',
          'Balanced awe and hope guard against both complacency and despair.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع المنجيات: التوبة، الصبر والشكر، الخوف والرجاء)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Repentance, Patience/Gratitude & Awe/Hope)',
        azharNoteAr: 'من أبلغ أبواب التزكية القرآنية والنبوية في بث الأمل والسكينة.',
        azharNoteEn: 'Premier spiritual therapy fostering hope, resilience, and inner peace.',
        keywords: ['التوبة', 'الصبر', 'الشكر', 'الخوف والرجاء', 'حسن الظن بالله', 'إحياء علوم الدين', 'الغزالي'],
      },
      {
        id: 'ghazali-ihya-q4-c2-tawakkul-ikhlas',
        volumeId: 'ghazali-ihya-q4-munjiyat',
        order: 11,
        readMinutes: 7,
        title: loc8(
          'التوكل الفاعل مع الأخذ بالأسباب، والزهد المتزن، والنية والإخلاص والصدق',
          'Active Tawakkul with Causes, Balanced Detachment, Intention & Sincerity',
          'Confiance active en Dieu avec les causes, détachement équilibré et sincérité',
          'Actief vertrouwen (tawakkul) met inzet, nuchtere onthechting en oprechtheid',
          'Aktives Gottvertrauen mit Mitteln, maßvolle Genügsamkeit und Aufrichtigkeit',
          'Sebeplere Sarılan Tevekkül, Dengeli Zühd, Niyet, İhlas ve Sıdk',
          'Tawakal Aktif Berbasis Ikhtiar, Zuhud Seimbang, Niat, Ikhlas, dan Jujur',
          'Fiducia attiva in Allah con i mezzi, distacco equilibrato e sincerità'
        ),
        subtitle: loc8(
          'إبطال التواكل والكسل في «كتاب التوحيد والتوكل»، وتحويل العادات إلى عبادات بالنية الصالحة',
          'Refuting passivity in the Book of Tawakkul, and sanctifying daily life via pure intention',
          'Réfutation de la passivité dans le Tawakkul et sanctification du quotidien par l’intention',
          'Weerlegging van passiviteit bij tawakkul en verheffing van werk door zuivere intentie',
          'Widerlegung von Passivität im Tawakkul und Heiligung des Alltags durch gute Absicht',
          'Tembelliği reddeden tevekkül anlayışı ve halis niyetle hayatı ibadete çevirme',
          'Membantah sikap pasif dalam tawakal dan mengubah aktivitas menjadi ibadah dengan niat',
          'Confutazione della passività nel Tawakkul e santificazione del quotidiano tramite l’intenzione'
        ),
        quranEvidence: [
          {
            surah: 65,
            ayah: 3,
            surahNameAr: 'سورة الطلاق',
            surahNameEn: 'Surah At-Talaq',
            textAr: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا',
            translationEn:
              'And whoever relies upon Allah—then He is sufficient for him. Indeed, Allah will accomplish His purpose. Allah has already set for everything a decreed measure.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عمر بن الخطاب رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated ‘Umar ibn al-Khattab (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.»',
          translationEn: '“Actions are judged only by intentions, and every person shall have only what he intended.”',
          sourceAr: 'صحيح البخاري (١) وصحيح مسلم (١٩٠٧)',
          sourceEn: 'Sahih al-Bukhari (1) & Sahih Muslim (1907)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: التوكل الحقيقي يجمع بين إتقان الأسباب وطمأنينة القلب',
            headingEn: 'First: True Tawakkul Unites Diligent Action with Inner Serenity',
            bodyAr:
              'يُصحّح الإمام الغزالي في «كتاب التوحيد والتوكل» الفهم المغلوط الذي يخلط بين التوكل والتواكل؛ فيؤكّد أن ترك الأخذ بالأسباب — كالعلاج والعمل وحفظ المال والتخطيط — ليس من التوكل بل هو جهلٌ ومخالفةٌ لسنّة الله وسيرة نبيه ﷺ الذي لبس الدرع واستأجر الدليل في الهجرة.\n\nإنما التوكل الحق هو أن يعمل الإنسان بالأسباب بأعلى إتقان، ثم يعلّق قلبه بمسبّب الأسباب سبحانه لا بالأسباب وحدها، فيجمع بين همّة السعي وسكينة التسليم. وكذلك «الزهد» عند الغزالي ليس ترك المال الحلال، بل ألا يملك المال قلبك فيُشغلك عن الحق أو يفسد أخلاقك.',
            bodyEn:
              'Imam al-Ghazali vigorously corrects the confusion between trust in Allah (Tawakkul) and laziness: neglecting medical care, livelihood, planning, or precaution is ignorance contrary to the Sunnah of the Prophet ﷺ, who wore armor and hired a guide during the Hijrah.\n\nTrue Tawakkul works diligently through lawful means while anchoring the heart’s serenity in Allah alone. Likewise, balanced detachment (Zuhd) means holding wealth in one’s hand to serve good—never letting it enslave one’s heart.',
          },
          {
            headingAr: 'ثانياً: النية الصالحة تُحوّل الحياة كلها إلى عبادة',
            headingEn: 'Second: Pure Intention Sanctifies Ordinary Daily Life',
            bodyAr:
              'يُبرز الغزالي في «كتاب النية والإخلاص والصدق» سراً عظيماً من أسرار الشريعة: أن الأعمال المباحة — كالعمل والرياضة والنوم وإطعام الأسرة والترويح الحلال — تتحوّل بالنية الصالحة إلى عباداتٍ يُؤجر عليها الإنسان كل ساعة، ويشرح كيف يزداد ثواب العمل الواحد بتعدّد النيات الطيبة فيه.',
            bodyEn:
              'In the Book of Intention and Sincerity, al-Ghazali unveils a transformative secret: ordinary lawful acts—working, exercising, resting, feeding one’s family, wholesome recreation—become rewarded worship through upright intention, multiplying spiritual reward across the entire day.',
          },
        ],
        rulingsAr: [
          'التوكل الشرعي يوجب الأخذ بالأسباب العلمية والعملية مع اعتماد القلب على الله وحده.',
          'الزهد الصحيح هو تحرّر القلب من استعباد الدنيا مع السعي في عمارة الأرض بالخير.',
          'تجديد النية الصالحة يحوّل العمل المهني والأسري إلى عبادةٍ مثمرةٍ مستمرة.',
        ],
        rulingsEn: [
          'Authentic Tawakkul pairs disciplined effort and planning with complete inner reliance on Allah.',
          'True Zuhd frees the heart from materialism while actively building good in the world.',
          'Renewing good intention transforms professional and family responsibilities into continuous worship.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع المنجيات: الزهد، التوحيد والتوكل، والنية والإخلاص)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Detachment, Tawakkul & Sincerity)',
        azharNoteAr: 'يؤصّل الإيجابية وإتقان العمل ورفض التواكل على منهج الأزهر.',
        azharNoteEn: 'Champions active excellence and rejects passivity per Al-Azhar teaching.',
        keywords: ['التوكل', 'الأخذ بالأسباب', 'الزهد', 'النية', 'الإخلاص', 'الصدق', 'إحياء علوم الدين', 'الغزالي'],
      },
      {
        id: 'ghazali-ihya-q4-c3-mahabbah-muraqabah-tafakkur',
        volumeId: 'ghazali-ihya-q4-munjiyat',
        order: 12,
        readMinutes: 7,
        title: loc8(
          'المحبة والشوق والأنس والرضا، والمراقبة والمحاسبة والتفكر وذكر الموت',
          'Love of Allah, Contentment, Mindfulness, Reflection & Eternity',
          'Amour de Dieu, sérénité, vigilance intérieure, méditation et au-delà',
          'Liefde voor Allah, tevredenheid, waakzaamheid, reflectie en eeuwigheid',
          'Liebe zu Allah, Zufriedenheit, Achtsamkeit, Kontemplation und Ewigkeit',
          'Muhabbet, Rıza, Murakabe, Muhasebe, Tefekkür ve Ölümü Hatırlama',
          'Mahabbah, Ridha, Muraqabah, Muhasabah, Tafakur, dan Mengingat Akhirat',
          'Amore per Allah, appagamento, vigilanza, riflessione ed eternità'
        ),
        subtitle: loc8(
          'ذروة الإيمان في محبة الله وطاعته، ومنهج المحاسبة اليومية، والتفكر في آيات الكون',
          'Summit of faith in loving Allah, daily self-reflection, and contemplating the cosmos',
          'Sommet de la foi dans l’amour divin, examen quotidien et contemplation cosmique',
          'Hoogtepunt van geloof in liefde voor Allah, dagelijkse zelfreflectie en kosmische bezinning',
          'Gipfel des Glaubens in Gottesliebe, tägliche Selbstprüfung und Kontemplation der Schöpfung',
          'İmanın zirvesi olarak muhabbet, günlük muhasebe ve kâinat tefekkürü',
          'Puncak iman dalam cinta Allah, muhasabah harian, dan tafakur alam semesta',
          'Vertice della fede nell’amore divino, esame quotidiano e contemplazione del creato'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 165,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِّلَّهِ',
            translationEn: 'And those who believe are stronger in love for Allah.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أنس بن مالك رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Anas ibn Malik (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«ثَلَاثٌ مَنْ كُنَّ فِيهِ وَجَدَ حَلَاوَةَ الْإِيمَانِ: أَنْ يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ الْمَرْءَ لَا يُحِبُّهُ إِلَّا لِلَّهِ...»',
          translationEn:
            '“Whoever possesses three qualities tastes the sweetness of faith: that Allah and His Messenger are dearer to him than anything else, and that he loves another person solely for the sake of Allah…”',
          sourceAr: 'صحيح البخاري (١٦) وصحيح مسلم (٤٣)',
          sourceEn: 'Sahih al-Bukhari (16) & Sahih Muslim (43)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: محبة الله والرضا بقدره وحلاوة الأنس به',
            headingEn: 'First: Loving Allah, Contentment & the Sweetness of Nearness',
            bodyAr:
              'يُعدّ «كتاب المحبة والشوق والأنس والرضا» تاجَ «إحياء علوم الدين»؛ فيه يشرح الغزالي أن محبة الله ليست شعاراً عاطفياً بل هي معرفةُ كماله وجماله وإنعامه، وعلامتها الصادقة اتباعُ هدي رسوله ﷺ والرحمة بخلقه والرضا بأقداره؛ لقوله تعالى ﴿قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ﴾.\n\nويُبيّن أن الرضا لا يمنع الدعاء برفع البلاء ولا الأخذ بالدواء، بل يمنع السخط واليأس ويُورث القلب طمأنينةً عميقةً بأن أقدار الله كلها رحمةٌ وحكمة.',
            bodyEn:
              'The Book of Love, Longing, Intimacy, and Contentment is the jewel of Ihya’ Ulum al-Din. Al-Ghazali explains that love of Allah flows from knowing His perfection and ceaseless generosity, verified through following the Prophet ﷺ and showing mercy to creation (Surah Aal-‘Imran 3:31).\n\nContentment (Rida) never forbids praying for relief or seeking medical treatment; rather, it heals bitterness and anchors the heart in quiet confidence in Allah’s wisdom.',
          },
          {
            headingAr: 'ثانياً: المراقبة والمحاسبة والتفكر في الكون والعمل للآخرة',
            headingEn: 'Second: Mindful Self-Accounting, Cosmic Reflection & Living Purposefully',
            bodyAr:
              'يضع الغزالي في «المراقبة والمحاسبة» منهجاً عملياً يومياً يسبق أدوات تطوير الذات الحديثة: مشارطة النفس صباحاً على الخير، ومراقبة الله أثناء اليوم، ومحاسبة النفس بهدوء قبل النوم لتعزيز الحسنات وتدارك الزلات. ثم يدعو في «كتاب التفكّر» إلى التأمل في بديع خلق السماوات والأرض والإنسان ليزداد الإيمان يقيناً، ويختم بـ«ذكر الموت» لا لنشر الكآبة بل لإيقاظ الهمّة وإصلاح المظالم واستثمار الحياة فيما يبقى أثره.',
            bodyEn:
              'In Mindfulness and Self-Accounting, al-Ghazali outlines a daily personal discipline: setting morning commitments, staying conscious of Allah’s presence through the day, and conducting a calm evening review. In the Book of Reflection, contemplating the wonders of creation deepens certainty, and remembering eternity awakens purposeful living, repairing relationships, and leaving a lasting legacy of good.',
          },
        ],
        rulingsAr: [
          'علامة صدق محبة الله اتباع سنّة نبيه ﷺ في الأخلاق والرحمة والعدل.',
          'المحاسبة اليومية الهادئة قبل النوم تصقل السلوك وتحفظ الوقت من الضياع.',
          'التفكّر في خلق الله عبادةٌ قلبيةٌ راقيةٌ، وذكر الآخرة يُثمر المسارعة في الخيرات لا الكآبة.',
        ],
        rulingsEn: [
          'Authentic love of Allah is proven by embodying the Prophet’s ﷺ mercy, ethics, and justice.',
          'Calm evening self-accounting refines character and protects time from waste.',
          'Reflecting on creation strengthens faith, and remembering eternity inspires purposeful good deeds.',
        ],
        sourceCitationAr: 'إحياء علوم الدين — الإمام الغزالي (ربع المنجيات: المحبة، المراقبة، التفكر، وذكر الموت)',
        sourceCitationEn: 'Ihya’ Ulum al-Din — Imam al-Ghazali (Books of Love, Mindfulness, Reflection & Eternity)',
        azharNoteAr: 'مُنقّح بالكتاب والسنّة الصحيحة وفق منهج التزكية السنية بالأزهر الشريف.',
        azharNoteEn: 'Strictly grounded in Quran and Sahih Sunnah per Al-Azhar spiritual methodology.',
        keywords: ['المحبة', 'الرضا', 'المراقبة', 'المحاسبة', 'التفكر', 'ذكر الموت', 'إحياء علوم الدين', 'الغزالي'],
      },
    ],
  },
];
