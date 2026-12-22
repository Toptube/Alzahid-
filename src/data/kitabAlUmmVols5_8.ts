import { loc8 } from './scholarsHelpers';
import type { ClassicalFiqhVolume } from './kitabAlUmmVols1_4';

export const KITAB_AL_UMM_VOLS_5_8: ClassicalFiqhVolume[] = [
  {
    id: 'umm-v5-nikah-usrah',
    number: 5,
    title: loc8(
      'المجلد الخامس: كتاب النكاح والأسرة والأحوال الشخصية',
      'Volume 5: Book of Marriage, Family & Personal Status',
      'Tome 5 : Livre du Mariage, de la Famille et du Statut Personnel',
      'Deel 5: Boek van Huwelijk, Gezin en Personenrecht',
      'Band 5: Buch der Ehe, Familie und des Personenstands',
      '5. Cilt: Nikâh, Aile ve Şahsın Hukuku Kitabı',
      'Jilid 5: Kitab Nikah, Keluarga, dan Hukum Perdata Islam',
      'Volume 5: Libro del Matrimonio, della Famiglia e dello Stato Personale'
    ),
    subtitle: loc8(
      'أركان النكاح والولي والصداق وحسن العشرة، الطلاق والخلع والعدة، والنفقات والحضانة',
      'Pillars of marriage, guardian, dower, kindness, divorce, Khul‘, ‘Iddah, maintenance, and custody',
      'Piliers du mariage, tuteur, dot, divorce, Khul‘, ‘Idda, entretien et garde des enfants',
      'Huwelijkspilaren, voogd, bruidsgift, scheiding, khul‘, ‘iddah, onderhoud en voogdij',
      'Ehesäulen, Vormund, Morgengabe, Scheidung, Khul‘, ‘Iddah, Unterhalt und Sorgerecht',
      'Nikâhın rükünleri, veli, mehir, talak, muhâlaa, iddet, nafaka ve hidâne',
      'Rukun nikah, wali, mahar, talak, khuluk, iddah, nafkah, dan hadhanah',
      'Pilastri del matrimonio, tutore, dote, divorzio, Khul‘, ‘Iddah, mantenimento e custodia'
    ),
    overviewAr:
      'يؤسّس المجلد الخامس من «كتاب الأم» منظومة الأسرة المسلمة على المودة والرحمة والعدل؛ فيضبط أركان عقد النكاح والولاية والشهود والصداق، ويفصّل أحكام حسن العشرة، ثم يعرض فقه الطلاق والخلع والرجعة والعدة، وحقوق النفقة والرضاع وحضانة الأطفال حفظاً لكرامة المرأة والأسرة.',
    overviewEn:
      'Volume 5 of Kitab al-Umm builds Muslim family law upon affection, mercy, and justice: detailing the pillars of marriage, guardianship, witnesses, and dower, affirming kind companionship, and regulating divorce, Khul‘, reconciliation, ‘Iddah, financial maintenance, nursing, and child custody.',
    chapters: [
      {
        id: 'umm-v5-c1-nikah-sadaq',
        volumeId: 'umm-v5-nikah-usrah',
        order: 13,
        readMinutes: 7,
        title: loc8(
          'أركان النكاح واشتراط الولي والشهود والصداق وحسن العشرة',
          'Pillars of Marriage, Guardianship, Witnesses, Dower & Kind Companionship',
          'Piliers du mariage, tuteur, témoins, dot et bon traitement conjugal',
          'Pilaren van het huwelijk, voogd, getuigen, bruidsgift en goede omgang',
          'Säulen der Ehe, Vormund, Zeugen, Morgengabe und gütiger Umgang',
          'Nikâhın Rükünleri, Veli, Şahitler, Mehir ve İyi Geçim',
          'Rukun Nikah, Syarat Wali dan Saksi, Mahar, serta Mu‘asyarah bil Ma‘ruf',
          'Pilastri del matrimonio, tutore, testimoni, dote e gentilezza coniugale'
        ),
        subtitle: loc8(
          'رضا المرأة الأصيل، وولاية الحماية لا الإجبار، وإشهار النكاح بالشاهدين، وتيسير الصداق',
          'Woman’s genuine consent, protective guardianship, two witnesses, and modest dower',
          'Consentement libre de la femme, tutelle protectrice, deux témoins et dot modérée',
          'Vrije instemming van de vrouw, beschermende voogdij, twee getuigen en bruidsgift',
          'Freie Einwilligung der Frau, schützende Vormundschaft, zwei Zeugen und Morgengabe',
          'Kadının rızası, koruyucu velayet, iki şahit ve mehirde kolaylık',
          'Persetujuan perempuan, perwalian pelindung, dua saksi, dan kemudahan mahar',
          'Consenso della donna, tutela protettiva, due testimoni e dote equa'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 19,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ ۚ فَإِن كَرِهْتُمُوهُنَّ فَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَيَجْعَلَ اللَّهُ فِيهِ خَيْرًا كَثِيرًا',
            translationEn:
              'And live with them in kindness. For if you dislike them—perhaps you dislike a thing and Allah makes therein much good.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي موسى الأشعري رضي الله عنه أن النبي ﷺ قال:',
          narratorEn: 'Narrated Abu Musa al-Ash‘ari (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«لَا نِكَاحَ إِلَّا بِوَلِيٍّ.»',
          translationEn: '“There is no marriage except with a guardian.”',
          sourceAr: 'سنن أبي داود (٢٠٨٥) والترمذي (١١٠١) — حديث صحيح',
          sourceEn: 'Sunan Abi Dawud (2085) & al-Tirmidhi (1101) — Sahih',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: ميثاق النكاح وأركانه الخمسة في «الأم»',
            headingEn: 'First: The Marriage Covenant & Its Five Shafi‘i Pillars',
            bodyAr:
              'يُسمّي القرآن النكاح «ميثاقاً غليظاً»، ويضبط الإمام الشافعي أركانه الخمسة لضمان العلانية وحماية حقوق الزوجة: الزوجان الخاليان من الموانع، والولي (الذي يمثل سند العائلة وحماية المرأة من الاستغلال لا التسلّط عليها)، وشاهدا عدل، والصيغة الصريحة بالإنكاح أو التزويج.\n\nويشدّد الشافعي على حرمة العضل (منع الولي مولّيته من الزواج بالكفء الصالح)؛ فإذا عضلها الولي انتقلت الولاية فوراً إلى القاضي المسلم لينصفها، كما يؤكّد أن رضا المرأة ومشورتها حقٌّ أصيل، ويستحبّ تيسير الصداق تأسياً بالهدي النبوي: «خير الصداق أيسره»، مع كون المهر ملكاً خالصاً للزوجة وحدها.',
            bodyEn:
              'Recognizing marriage as a “solemn covenant” (Surah An-Nisa’ 4:21), Imam al-Shafi‘i establishes five pillars ensuring publicity and protection: eligible spouses, the family guardian (serving as a shield of family care, never coercion), two upright witnesses, and clear offer and acceptance.\n\nHe strictly forbids guardianship abuse (‘Adl—blocking a woman from marrying a compatible suitor), ruling that authority transfers to the judge to protect her choice. The dower (Mahr) is the wife’s exclusive property, and modesty in Mahr is encouraged.',
          },
          {
            headingAr: 'ثانياً: حسن العشرة وحفظ كرامة الزوجين',
            headingEn: 'Second: Kind Companionship & Mutual Dignity',
            bodyAr:
              'يُخصّص الإمام الشافعي أبواباً وافية للعدل وحسن المعاشرة في «كتاب الأم»؛ فيؤكّد أن القوامة مسؤولية نفقةٍ ورعايةٍ وكفّ للأذى، ويُقرّر أن للزوجة حقّ المعاشرة بالمعروف والسكنى اللائقة، وأن للزوجين عند الشقاق طريق الإصلاح عبر «الحكمين» (حكمٌ من أهله وحكمٌ من أهلها) لقوله تعالى ﴿إِن يُرِيدَا إِصْلَاحًا يُوَفِّقِ اللَّهُ بَيْنَهُمَا﴾.',
            bodyEn:
              'Imam al-Shafi‘i devotes careful chapters to equitable companionship: Qiwamah entails provision, care, and refraining from harm. When marital discord arises, Sharia prescribes family mediation through two fair arbiters—one from her family and one from his—seeking reconciliation before separation.',
          },
        ],
        rulingsAr: [
          'أركان النكاح عند الشافعي خمسة: الزوج، الزوجة، الولي، شاهدا عدل، والصيغة، والمهر حقٌ خالصٌ للزوجة.',
          'لا يجوز للولي إكراه المرأة على من لا ترتضيه ولا منعها من الكفء الصالح (العضل).',
          'إشهار النكاح بالشهود والوليمة يحمي النسب وكرامة المرأة، ولا يصح الزواج السري الفاقد للشهود والولي.',
          'المعاشرة بالمعروف وكفّ الأذى واجبٌ شرعي على الزوجين.',
        ],
        rulingsEn: [
          'Shafi‘i pillars of marriage: groom, bride, guardian, two upright witnesses, and explicit offer/acceptance; Mahr belongs solely to the wife.',
          'A guardian may neither coerce a woman nor unjustifiably block her marriage to a suitable match.',
          'Publicity through witnesses protects dignity and lineage; secret unwitnessed unions are invalid.',
          'Kindness, respect, and refraining from harm are binding obligations upon both spouses.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الخامس: كتاب النكاح والصداق وعشرة النساء)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 5: Marriage, Dower & Companionship)',
        azharNoteAr: 'مرجع أصيل في فقه الأسرة بالأزهر ووحدة لمّ الشمل ودار الإفتاء المصرية.',
        azharNoteEn: 'Core reference in Al-Azhar family Fiqh and reconciliation counseling.',
        keywords: ['النكاح', 'الزواج', 'الولي', 'الصداق', 'المهر', 'حسن العشرة', 'الأسرة', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v5-c2-talaq-khul',
        volumeId: 'umm-v5-nikah-usrah',
        order: 14,
        readMinutes: 7,
        title: loc8(
          'فقه الطلاق والخلع والرجعة والعدة وحماية استقرار الأسرة',
          'Divorce, Khul‘, Reconciliation & Waiting Period (‘Iddah)',
          'Divorce, Khul‘, reprise conjugale et délai de viduité (‘Idda)',
          'Echtscheiding, khul‘, verzoening en wachttijd (‘iddah)',
          'Scheidung, Khul‘, Versöhnung und Wartezeit (‘Iddah)',
          'Talak, Muhâlaa (Hul‘), Ric‘at, İddet ve Aile İstikrarı',
          'Fikih Talak, Khuluk, Rujuk, Iddah, dan Menjaga Keutuhan Keluarga',
          'Divorzio, Khul‘, riconciliazione e periodo di attesa (‘Iddah)'
        ),
        subtitle: loc8(
          'ضبط الطلاق السنّي والرجعة، وحق المرأة في الخلع عند تعذّر العشرة، وحكمة العدة والمتعة',
          'Sunnah divorce and reconciliation, wife’s right to Khul‘, wisdom of ‘Iddah and Mut‘ah gift',
          'Divorce conforme à la Sunna, droit au Khul‘, sagesse de la ‘Idda et don de consolation',
          'Soenna-scheiding, recht op khul‘, wijsheid van ‘iddah en troostgeschenk',
          'Sunna-Scheidung, Recht auf Khul‘, Weisheit der ‘Iddah und Ausgleichsgabe',
          'Sünnî talak, kadının hul‘ hakkı, iddet ve müt‘a hikmeti',
          'Talak sunni, hak khuluk bagi istri, hikmah iddah dan mut‘ah',
          'Divorzio secondo la Sunna, diritto al Khul‘, saggezza della ‘Iddah e dono Mut‘ah'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 229,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ',
            translationEn:
              'Divorce is twice; then either keep her in an acceptable manner or release her with good treatment.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن ابن عباس رضي الله عنهما في قصة امرأة ثابت بن قيس حين طلبت الخلع فقال النبي ﷺ لثابت:',
          narratorEn: 'Narrated Ibn ‘Abbas (may Allah be pleased with them) when the wife of Thabit ibn Qays requested Khul‘:',
          textAr: '«اقْبَلِ الْحَدِيقَةَ وَطَلِّقْهَا تَطْلِيقَةً.»',
          translationEn: '“Accept back the garden and divorce her once.”',
          sourceAr: 'صحيح البخاري (٥٢٧٣)',
          sourceEn: 'Sahih al-Bukhari (5273)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: الطلاق السنّي والرجعة وحكمة العدة',
            headingEn: 'First: Sunnah Divorce, Reconciliation & the Wisdom of ‘Iddah',
            bodyAr:
              'يضبط الإمام الشافعي الطلاق ليكون علاجاً أخيراً عند استحالة العشرة لا سلاحاً للغضب؛ فالطلاق السنّي هو أن يُطلّق طلقةً واحدةً في طهرٍ لم يمسها فيه، وتبقى المعتدة من الطلاق الرجعي في بيت الزوجية طوال العدة (ثلاثة قروء أي أطهار عند الشافعي، أو وضع الحمل للحامل، أو ثلاثة أشهر لمن لا تحيض) ولها كامل النفقة والسكنى، لعلّ القلوب تهدأ وتعود المودة بالرجعة؛ لقوله تعالى: ﴿لَا تَدْرِي لَعَلَّ اللَّهَ يُحْدِثُ بَعْدَ ذَٰلِكَ أَمْرًا﴾.\n\nويُبرز الشافعي استحباب بل وجوب «المتعة» للمطلّقة التي لم تكن الفرقة بسببها، تطييباً لخاطرها ووفاءً لسنوات العشرة؛ عملاً بقوله تعالى ﴿وَلِلْمُطَلَّقَاتِ مَتَاعٌ بِالْمَعْرُوفِ حَقًّا عَلَى الْمُتَّقِينَ﴾.',
            bodyEn:
              'Imam al-Shafi‘i frames divorce strictly as a last resort rather than an impulsive threat. Sunnah divorce is a single pronouncement during a period of purity without intimacy; during the revocable waiting period (‘Iddah—three menstrual purity cycles, childbirth, or three months), the wife remains in the marital home with full maintenance so tempers cool and reconciliation may flourish.\n\nNotably, Imam al-Shafi‘i affirms the consolation gift (Mut‘ah) as an obligation for a divorced woman not at fault, honoring Surah al-Baqarah (2:241) and preserving dignity.',
          },
          {
            headingAr: 'ثانياً: الخلع وإنصاف الزوجة عند الشقاق والضرر',
            headingEn: 'Second: Khul‘ & Protecting the Wife from Harm',
            bodyAr:
              'يؤصّل الإمام الشافعي حق «الخلع» استناداً إلى سورة البقرة (٢٢٩) وحديث امرأة ثابت بن قيس في صحيح البخاري؛ فتفتدي المرأة نفسها بردّ الصداق أو ما يتفقان عليه بالمعروف إذا كرهت المقام وخشيت ألا تقيم حدود الله، دون إضرارٍ بها أو عضلٍ لتأخذ حقها.\n\nكما يُبيّن أنه إذا وقع ضررٌ أو غيابٌ أو إعسارٌ بالنفقة فللقاضي التفريق دفعاً للضرر، وأما عدة المتوفّى عنها زوجها فأربعة أشهر وعشر ليالٍ وفاءً لميثاق الزوجية.',
            bodyEn:
              'Grounding Khul‘ in Surah al-Baqarah (2:229) and Sahih al-Bukhari, Imam al-Shafi‘i upholds a wife’s right to release herself from an untenable marriage by returning her dower without intimidation or extortion.\n\nJudicial separation is also established for severe harm or failure to maintain, while a widow’s ‘Iddah is four months and ten days in dignified fidelity.',
          },
        ],
        rulingsAr: [
          'الطلاق الرجعي تبقى فيه الزوجة في بيتها مع كامل النفقة والسكنى تيسيراً للمراجعة والصلح.',
          'تجب «المتعة» عند الشافعي للمطلّقة بغير سببٍ منها تطييباً لخاطرها وجبراً لكسرها.',
          'الخلع حقٌّ مشروعٌ للزوجة عند تعذّر العشرة بردّ الصداق دون ظلمٍ أو مضارة.',
          'تُرجع مسائل الطلاق الشفوي والغضب الشديد دائماً إلى دار الإفتاء والأزهر للتحقيق المباشر مع الزوجين.',
        ],
        rulingsEn: [
          'During revocable ‘Iddah, the wife retains full housing and maintenance to facilitate reconciliation.',
          'Imam al-Shafi‘i obligates the consolation gift (Mut‘ah) for a wife divorced without fault.',
          'Khul‘ is a verified right enabling a wife to exit an untenable marriage fairly.',
          'Sensitive personal divorce cases should always be reviewed directly with Al-Azhar / Dar al-Ifta scholars.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الخامس: أبواب الخلع والطلاق والرجعة والعدد)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 5: Khul‘, Divorce, Reconciliation & ‘Iddah)',
        azharNoteAr: 'تؤصّل به دار الإفتاء المصرية قانون المتعة والخلع وحماية حقوق المطلّقة.',
        azharNoteEn: 'Core basis for Egyptian Dar al-Ifta rulings on Mut‘ah, Khul‘, and divorced women’s rights.',
        keywords: ['الطلاق', 'الخلع', 'العدة', 'المتعة', 'الرجعة', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v5-c3-nafaqat-hadanah',
        volumeId: 'umm-v5-nikah-usrah',
        order: 15,
        readMinutes: 6,
        title: loc8(
          'النفقات والرضاع والحضانة ورعاية مصلحة الأولاد',
          'Maintenance, Nursing & Child Custody in Kitab al-Umm',
          'Entretien financier, allaitement et garde des enfants (Hadâna)',
          'Onderhoudsplicht, borstvoeding en voogdij over kinderen',
          'Unterhalt, Stillzeit und Sorgerecht in Kitab al-Umm',
          'Nafaka, Süt Emzirme, Hidâne ve Çocukların Korunması',
          'Nafkah, Penyusuan, Hadhanah, dan Perlindungan Anak',
          'Mantenimento, allattamento e custodia dei figli'
        ),
        subtitle: loc8(
          'نفقة الزوجة والأولاد والوالدين، وأولوية الأم في الحضانة ومصلحة الطفل العليا',
          'Spousal, child, and parental maintenance, mother’s custody priority, and child welfare',
          'Entretien de l’épouse, des enfants et parents ; priorité de la mère pour la garde',
          'Onderhoud van gezin en ouders, voorrang van de moeder en belang van het kind',
          'Unterhalt für Familie und Eltern, Vorrang der Mutter und Kindeswohl',
          'Eş, çocuk ve anne-baba nafakası ile annenin hidâne önceliği',
          'Nafkah keluarga dan orang tua serta prioritas ibu dalam hadhanah',
          'Mantenimento familiare e priorità della madre nella custodia dei figli'
        ),
        quranEvidence: [
          {
            surah: 65,
            ayah: 7,
            surahNameAr: 'سورة الطلاق',
            surahNameEn: 'Surah At-Talaq',
            textAr: 'لِيُنفِقْ ذُو سَعَةٍ مِّن سَعَتِهِ ۖ وَمَن قُدِرَ عَلَيْهِ رِزْقُهُ فَلْيُنفِقْ مِمَّا آتَاهُ اللَّهُ ۚ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا مَا آتَاهَا',
            translationEn:
              'Let a man of wealth spend from his wealth, and he whose provision is restricted—let him spend from what Allah has given him. Allah does not charge a soul except according to what He has given it.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن عمرو رضي الله عنهما أن امرأة قالت: يا رسول الله إن ابني هذا كان بطني له وعاءً وثديي له سقاءً وحجري له حواءً وإن أباه طلقني وأراد أن ينتزعه مني، فقال ﷺ:',
          narratorEn: 'Narrated Abdullah ibn ‘Amr (may Allah be pleased with them) that the Prophet ﷺ told a divorced mother:',
          textAr: '«أَنْتِ أَحَقُّ بِهِ مَا لَمْ تَنْكِحِي.»',
          translationEn: '“You have more right to him so long as you do not remarry.”',
          sourceAr: 'سنن أبي داود (٢٢٧٦) — حديث حسن صحيح',
          sourceEn: 'Sunan Abi Dawud (2276) — Hasan Sahih',
          gradeAr: 'حديث حسن صحيح',
          gradeEn: 'Hasan Sahih',
        },
        sections: [
          {
            headingAr: 'أولاً: منظومة النفقات العادلة للزوجة والأولاد والوالدين',
            headingEn: 'First: Fair Maintenance for Wife, Children & Parents',
            bodyAr:
              'يضبط الإمام الشافعي في «كتاب النفقات» حق الزوجة في الطعام والكسوة والسكنى اللائقة بحسب يُسر الزوج أو توسطه أو إعساره، ويجعل نفقة الزوجة دَيناً ثابتاً في الذمة لا يسقط بمضي الزمن إن قصّر فيه الزوج؛ صيانةً لكرامتها ومالها الخاص الذي لا تُجبر على الإنفاق منه.\n\nكما يُوجب نفقة الأولاد الصغار والمحتاجين على الأب، ونفقة الوالدين والأجداد المعسرين على الابن الموسر براً وإحساناً وتكافلاً أسرياً متبادلاً.',
            bodyEn:
              'In the Book of Maintenance, Imam al-Shafi‘i calibrates a wife’s right to food, clothing, and suitable housing according to the husband’s means, ruling that unpaid spousal maintenance remains an enforceable debt—while a wife’s personal wealth remains entirely hers.\n\nHe likewise obligates fathers to support their children and financially able children to support needy parents and grandparents.',
          },
          {
            headingAr: 'ثانياً: الحضانة وتقديم مصلحة الطفل الفضلى',
            headingEn: 'Second: Child Custody & the Child’s Best Interest',
            bodyAr:
              'يُقرّر الإمام الشافعي أن الأم هي أحقّ الناس بحضانة الطفل الصغير لأنها أرحم به وأصبر على رعايته، وتستحق أجرة الرضاع والسكنى أو النفقة عليه من أبيه، وإذا بلغ الطفل سن التمييز (نحو السابعة) خُيّر عند الشافعي بين أبيه وأمه ما داما أهلين للرعاية والأمانة، مع مراعاة عدم الإضرار بالطفل وحقّ كلٍّ من الوالدين في الرؤية والصلة والتربية المشتركة.',
            bodyEn:
              'Imam al-Shafi‘i affirms the mother’s priority in early childhood custody as the most compassionate caregiver, with financial support borne by the father. At the age of discernment (around seven), the Shafi‘i school allows the child to express a preference between qualified parents while safeguarding both parents’ visitation and the child’s psychological well-being.',
          },
        ],
        rulingsAr: [
          'نفقة الزوجة واجبةٌ على الزوج بحسب يساره، وتبقى ديناً في ذمته إذا امتنع عنها بغير حق.',
          'الذمة المالية للزوجة مستقلةٌ تماماً، ولا تُجبر على الإنفاق من مالها الخاص.',
          'الأم أحقّ بحضانة الصغير، وتجب نفقة الطفل ومسكنه على أبيه.',
          'مصلحة الطفل الفضلى وحقه في برّ والديه ورؤيتهما حاكمةٌ في كل أحكام الحضانة.',
        ],
        rulingsEn: [
          'Spousal maintenance scales with the husband’s financial capacity and remains a legal right if withheld.',
          'A wife enjoys full independent financial ownership.',
          'Mothers hold primary custody of young children while fathers bear financial support.',
          'The child’s welfare and ongoing bond with both parents govern custody ethics.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الخامس: كتاب النفقات والرضاع والحضانة)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 5: Maintenance, Nursing & Custody)',
        azharNoteAr: 'متوافق مع أحكام الأحوال الشخصية وحماية الأسرة بالأزهر الشريف.',
        azharNoteEn: 'Aligned with Al-Azhar family protection principles.',
        keywords: ['النفقة', 'الحضانة', 'الرضاع', 'مصلحة الطفل', 'حقوق الزوجة', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
  {
    id: 'umm-v6-jinayat-ayman-atimah',
    number: 6,
    title: loc8(
      'المجلد السادس: الجنايات والحدود والأيمان والأطعمة',
      'Volume 6: Sanctity of Life, Oaths, Vows & Dietary Law',
      'Tome 6 : Préservation de la vie, serments, vœux et alimentation',
      'Deel 6: Heiligheid van het leven, eden, geloften en voedingsrecht',
      'Band 6: Schutz des Lebens, Eide, Gelübde und Speiserecht',
      '6. Cilt: Cinayetler, Yeminler, Adaklar ve Helal Gıdalar Kitabı',
      'Jilid 6: Kitab Jinayat, Sumpah, Nazar, dan Makanan Halal',
      'Volume 6: Sacralità della vita, giuramenti, voti e norme alimentari'
    ),
    subtitle: loc8(
      'صيانة الدماء والديات والقصاص القضائي، الأيمان والكفارات والنذور، والذبائح والأضاحي',
      'Sanctity of life and judicial justice, oaths, expiations, vows, slaughter, and Udhiyah',
      'Préservation de la vie, justice judiciaire, serments, expiations et sacrifices',
      'Bescherming van het leven, rechtspraak, eden, boetedoening en offerdieren',
      'Schutz des Lebens, Gerichtsbarkeit, Eide, Sühne und Schlacht-/Opferregeln',
      'Can güvenliği ve yargı adaleti, yemin-kefaret-adak ile kurban hükümleri',
      'Penjagaan jiwa, peradilan adil, sumpah, kafarat, nazar, serta sembelihan dan kurban',
      'Tutela della vita, giustizia giudiziaria, giuramenti, espiazioni e sacrifici'
    ),
    overviewAr:
      'يعرض المجلد السادس من «كتاب الأم» تعظيم الشريعة لحرمة الدماء والأرواح عبر القضاء العادل وحثّها على العفو والدية، ثم يضبط أحكام الأيمان والكفارات والنذور، وأحكام الأطعمة والذبائح والأضاحي والعقيقة والرفق بالحيوان.',
    overviewEn:
      'Volume 6 highlights Sharia’s supreme sanctity of human life through institutional justice, compensation, and mercy, followed by oaths, expiations, vows, lawful foods, humane slaughter, Eid sacrifice (Udhiyah), and ‘Aqiqah.',
    chapters: [
      {
        id: 'umm-v6-c1-jinayat-diyat',
        volumeId: 'umm-v6-jinayat-ayman-atimah',
        order: 16,
        readMinutes: 7,
        title: loc8(
          'صيانة الدماء والأرواح: القضاء العادل والديات ودرء الحدود بالشبهات',
          'Sanctity of Life: Judicial Justice, Compensation & Averting Penalties by Doubt',
          'Sacralité de la vie : justice judiciaire, indemnisation et doute favorable',
          'Heiligheid van het leven: rechtspraak, schadevergoeding en twijfelregel',
          'Unantastbarkeit des Lebens: Gerichtsbarkeit, Sühnegeld und Zweifelsgrundsatz',
          'Can Güvenliği: Yargı Adaleti, Diyet ve Şüpheyle Cezanın Düşmesi',
          'Penjagaan Jiwa: Peradilan Adil, Diyat, dan Gugurnya Hukuman karena Syubhat',
          'Sacralità della vita: giustizia giudiziaria, risarcimento e principio del dubbio'
        ),
        subtitle: loc8(
          'اختصاص القضاء وحده بالتنفيذ، والتفريق بين العمد والخطأ، والترغيب في العفو والإصلاح',
          'Exclusive judicial authority, distinguishing intent from accident, and encouraging pardon',
          'Autorité judiciaire exclusive, intention vs erreur et encouragement au pardon',
          'Exclusieve rechterlijke bevoegdheid, opzet versus ongeluk en vergeving',
          'Ausschließliche Gerichtshoheit, Vorsatz vs. Fahrlässigkeit und Vergebung',
          'Yalnızca devlet yargısı yetkisi, kasıt-hata ayrımı ve affa teşvik',
          'Otoritas peradilan negara, beda sengaja dan kelalaian, serta anjuran memaafkan',
          'Autorità giudiziaria esclusiva, dolo vs colpa e incoraggiamento al perdono'
        ),
        quranEvidence: [
          {
            surah: 5,
            ayah: 32,
            surahNameAr: 'سورة المائدة',
            surahNameEn: 'Surah Al-Ma’idah',
            textAr: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
            translationEn:
              'Whoever kills a soul unless for a soul or for corruption in the land—it is as if he had slain mankind entirely; and whoever saves one—it is as if he had saved mankind entirely.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن مسعود رضي الله عنه أن النبي ﷺ قال:',
          narratorEn: 'Narrated Abdullah ibn Mas‘ud (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«أَوَّلُ مَا يُقْضَى بَيْنَ النَّاسِ يَوْمَ الْقِيَامَةِ فِي الدِّمَاءِ.»',
          translationEn: '“The very first matter judged between people on the Day of Resurrection will be bloodshed.”',
          sourceAr: 'صحيح البخاري (٦٥٣٣) وصحيح مسلم (١٦٧٨)',
          sourceEn: 'Sahih al-Bukhari (6533) & Sahih Muslim (1678)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: حرمة النفس ومنع الثأر الفردي والقصاص القضائي',
            headingEn: 'First: Inviolability of Life & Prohibition of Vigilantism',
            bodyAr:
              'يُقيم الإمام الشافعي باب الجنايات في «الأم» على أعظم مقاصد الشريعة وهو حفظ النفس البشرية؛ فيُقرّر حرمة الدماء تحريماً قاطعاً، ويؤكّد أن استيفاء العقوبات والحدود والقصاص من اختصاص ولي الأمر والقضاء العام وحدهما، ولا يجوز للأفراد أو الجماعات إقامتها بأنفسهم لأن ذلك يُفضي إلى الفوضى والثأر وإهدار الأرواح.\n\nويُفصّل الشافعي التفريق الدقيق بين القتل العمد وشبه العمد والخطأ، ويُوجب في الخطأ الدية المخففة والكفارة (تحرير رقبة أو صيام شهرين متتابعين)، ويحثّ أولياء الدم في العمد على العفو أو أخذ الدية لقوله تعالى: ﴿فَمَنْ عُفِيَ لَهُ مِنْ أَخِيهِ شَيْءٌ فَاتِّبَاعٌ بِالْمَعْرُوفِ﴾.',
            bodyEn:
              'Imam al-Shafi‘i builds criminal jurisprudence upon preserving human life. He firmly restricts legal enforcement to legitimate courts and state authorities—categorically forbidding vigilantism or private retaliation, which breeds chaos.\n\nHe carefully distinguishes intentional, quasi-intentional, and accidental harm, prescribing compensation and expiation for accidents while warmly encouraging pardon and reconciliation in line with Surah al-Baqarah (2:178).',
          },
          {
            headingAr: 'ثانياً: قاعدة درء الحدود بالشبهات والستر والتوبة',
            headingEn: 'Second: Averting Penalties by Doubt, Privacy & Repentance',
            bodyAr:
              'يُقرّر الإمام الشافعي أن العقوبات الشرعية وُضعت للردع وصيانة المجتمع لا للتشفي، ولذلك تُدرأ بالشبهات ويُشترط فيها أعلى درجات الثبوت القضائي، ويُندب الستر والتوبة فيما بين العبد وربه؛ مستدلاً بهدي النبي ﷺ حين أعرض عن المقرّ مراراً ودعاه إلى الستر والتوبة، مما يرسّخ مبدأ «الأصل براءة الذمة» في العدالة الإسلامية.',
            bodyEn:
              'Imam al-Shafi‘i underscores that penalties exist to deter harm rather than to avenge, so any reasonable doubt suspends strict punishment. Privacy and sincere repentance between a person and Allah are encouraged, cementing the presumption of innocence.',
          },
        ],
        rulingsAr: [
          'النفس الإنسانية معصومةٌ، وإقامة العقوبات من اختصاص القضاء والدولة وحدها لا الأفراد أبداً.',
          'القاعدة القضائية المستقرة هي درء الحدود بالشبهات والأصل براءة المتهم حتى تثبت البينة القاطعة.',
          'القتل الخطأ (كحوادث السير بغير عمد) يوجب الدية والكفارة صيام شهرين متتابعين عند العجز عن العتق.',
          'العفو والإصلاح عند المقدرة من أعظم القربات التي رغب فيها القرآن الكريم.',
        ],
        rulingsEn: [
          'Human life is inviolable; legal enforcement belongs solely to lawful courts, never individuals.',
          'Reasonable doubt averts strict penalties, anchored in the presumption of innocence.',
          'Accidental homicide requires lawful compensation and expiation (fasting two consecutive months).',
          'Merciful pardon and reconciliation are deeply praised in the Quran.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد السادس: كتاب الجنايات والديات والحدود)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 6: Criminal Justice, Compensation & Penalties)',
        azharNoteAr: 'يؤكّد منهج الأزهر القاطع في منع استباحة الدماء واختصاص مؤسسات القضاء وحدها.',
        azharNoteEn: 'Affirms Al-Azhar’s firm stance upholding human sanctity and lawful courts.',
        keywords: ['الجنايات', 'الديات', 'حفظ النفس', 'درء الحدود بالشبهات', 'القضاء', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v6-c2-ayman-nudhur',
        volumeId: 'umm-v6-jinayat-ayman-atimah',
        order: 17,
        readMinutes: 6,
        title: loc8(
          'الأيمان والكفارات والنذور وضوابط الوفاء بها في «الأم»',
          'Oaths, Expiations & Vows in Kitab al-Umm',
          'Serments, expiations et vœux dans Kitâb al-Umm',
          'Eden, boetedoening en geloften in Kitab al-Umm',
          'Eide, Sühneleistungen und Gelübde in Kitab al-Umm',
          'Yeminler, Kefaretler ve Adak Hükümleri',
          'Sumpah, Kafarat, dan Hukum Nazar dalam Kitab Al-Umm',
          'Giuramenti, espiazioni e voti in Kitab al-Umm'
        ),
        subtitle: loc8(
          'أنواع اليمين، ترتيب كفارة اليمين القرآنية، ونذر الطاعة مقابل نذر المعصية',
          'Types of oaths, Quranic expiation order, and pious vows vs. unlawful vows',
          'Types de serments, ordre d’expiation coranique et vœux licites vs illicites',
          'Soorten eden, koranische boetedoening en geldige versus ongeldige geloften',
          'Arten von Eiden, Sühneordnung und gültige vs. unzulässige Gelübde',
          'Yemin türleri, Kur’an’daki kefaret sırası ve itaat/masiyet adağı',
          'Jenis sumpah, urutan kafarat Al-Qur’an, serta nazar ketaatan dan maksiat',
          'Tipi di giuramento, ordine di espiazione e voti leciti vs illeciti'
        ),
        quranEvidence: [
          {
            surah: 5,
            ayah: 89,
            surahNameAr: 'سورة المائدة',
            surahNameEn: 'Surah Al-Ma’idah',
            textAr: 'لَا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي أَيْمَانِكُمْ وَلَٰكِن يُؤَاخِذُكُم بِمَا عَقَّدتُّمُ الْأَيْمَانَ ۖ فَكَفَّارَتُهُ إِطْعَامُ عَشَرَةِ مَسَاكِينَ مِنْ أَوْسَطِ مَا تُطْعِمُونَ أَهْلِيكُمْ أَوْ كِسْوَتُهُمْ أَوْ تَحْرِيرُ رَقَبَةٍ ۖ فَمَن لَّمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ',
            translationEn:
              'Allah will not impose blame upon you for unintentional oaths, but He will hold you accountable for oaths you solemnly swore. Its expiation is feeding ten needy people from the average of that which you feed your families, or clothing them, or freeing a slave; whoever cannot find the means—then fasting three days.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عائشة رضي الله عنها أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated ‘A’ishah (may Allah be pleased with her) that the Prophet ﷺ said:',
          textAr: '«مَنْ نَذَرَ أَنْ يُطِيعَ اللَّهَ فَلْيُطِعْهُ، وَمَنْ نَذَرَ أَنْ يَعْصِيَهُ فَلَا يَعْصِهِ.»',
          translationEn:
            '“Whoever vows to obey Allah, let him obey Him; and whoever vows to disobey Him, let him not disobey Him.”',
          sourceAr: 'صحيح البخاري (٦٦٩٦)',
          sourceEn: 'Sahih al-Bukhari (6696)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: يمين اللغو واليمين المنعقدة وكفارتها',
            headingEn: 'First: Unintentional vs. Binding Oaths & Expiation',
            bodyAr:
              'يُميّز الإمام الشافعي بين «يمين اللغو» التي تجري على اللسان بغير قصد العقد (كقول الإنسان: لا والله وبلى والله في سياق الحديث المعتاد) فلا إثم فيها ولا كفارة، وبين «اليمين المنعقدة» بالله أو بصفةٍ من صفاته على أمرٍ مستقبل؛ فإن حنث فيها أو رأى غيرها خيراً منها فليأتِ الذي هو خير وليكفّر عن يمينه.\n\nويضبط كفارة اليمين على التخيير أولاً بين إطعام عشرة مساكين أو كسوتهم (أو العتق)، ولا يُنتقل إلى صيام ثلاثة أيام إلا عند العجز المالي عن الإطعام والكسوة، ولا يشترط الشافعي تتابع الأيام الثلاثة في الصيام تيسيراً.',
            bodyEn:
              'Imam al-Shafi‘i distinguishes unintentional conversational oaths (Laghw), which incur no expiation, from deliberate binding oaths by Allah’s Name. If one breaks a binding oath—or sees a better course of action—one chooses what is better and offers expiation.\n\nExpiation begins with a choice between feeding ten needy people or clothing them; fasting three days applies only when financially unable to feed or clothe them, and in the Shafi‘i view the three days need not be consecutive.',
          },
          {
            headingAr: 'ثانياً: فقه النذور والوفاء بنذر القربة فقط',
            headingEn: 'Second: Vows & Fulfilling Pious Commitments Only',
            bodyAr:
              'يُنبّه الشافعي إلى أن النذر لا يُقدّم قدراً ولا يؤخّره، فلا ينبغي الإكثار من النذر المعلّق؛ ولكن من نذر طاعةً وقربةً لله (كصلاةٍ أو صيامٍ أو صدقة) وجب عليه الوفاء بها، أما من نذر معصيةً أو قطيعة رحمٍ فيحرم عليه الوفاء بها، ولا يصح الحلف بغير الله تعالى.',
            bodyEn:
              'Imam al-Shafi‘i notes that conditional vows do not alter divine decree, yet once someone vows a lawful act of worship or charity, fulfilling it becomes obligatory. Vowing anything sinful or severing family ties is void and forbidden to fulfill.',
          },
        ],
        rulingsAr: [
          'لا تنعقد اليمين إلا باسم الله أو صفةٍ من صفاته، ويمين اللغو التي تجري بلا قصد لا كفارة فيها.',
          'كفارة اليمين: إطعام عشرة مساكين أو كسوتهم، فإن عجز مالياً صام ثلاثة أيام.',
          'من حلف على يمين ورأى غيرها خيراً منها فليأتِ الخير وليكفّر عن يمينه.',
          'يجب الوفاء بنذر الطاعة، ويحرم الوفاء بنذر المعصية أو قطيعة الرحم.',
        ],
        rulingsEn: [
          'Valid oaths are sworn only by Allah’s Name or attributes; accidental verbal oaths require no expiation.',
          'Expiation is feeding or clothing ten needy people; fasting three days is only for those financially unable.',
          'If breaking an oath serves a greater good, choose the better act and offer expiation.',
          'Vows of obedience must be fulfilled; vows of sin or harming relatives are forbidden.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد السادس والسابع: كتاب الأيمان والنذور)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vols. 6–7: Book of Oaths & Vows)',
        azharNoteAr: 'متوافق مع فتاوى دار الإفتاء المصرية والأزهر الشريف في الأيمان والنذور.',
        azharNoteEn: 'Consistent with Egyptian Dar al-Ifta and Al-Azhar rulings on oaths and vows.',
        keywords: ['الأيمان', 'كفارة اليمين', 'النذر', 'يمين اللغو', 'إطعام عشرة مساكين', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v6-c3-atimah-udhiyah',
        volumeId: 'umm-v6-jinayat-ayman-atimah',
        order: 18,
        readMinutes: 6,
        title: loc8(
          'الأطعمة والذبائح والأضاحي والعقيقة والرفق بالحيوان',
          'Lawful Foods, Humane Slaughter, Udhiyah & ‘Aqiqah',
          'Aliments licites, abattage bienveillant, sacrifice (Udhiya) et ‘Aqîqa',
          'Halal voedsel, diervriendelijk slachten, offerfeest en ‘aqiqah',
          'Erlaubte Speisen, schonendes Schlachten, Opfertier und ‘Aqiqah',
          'Helal Gıdalar, Kesim, Kurban, Akîka ve Hayvanlara Merhamet',
          'Makanan Halal, Penyembelihan, Kurban, Aqiqah, dan Kasih Sayang Hewan',
          'Cibi leciti, macellazione compassionevole, sacrificio e ‘Aqiqah'
        ),
        subtitle: loc8(
          'ضابط الطيّبات والخبائث، الإحسان في الذبح، وأحكام الأضحية والعقيقة وتوزيعها',
          'Pure vs. harmful foods, excellence in slaughter, and Udhiyah & ‘Aqiqah distribution',
          'Aliments purs vs nocifs, bienveillance à l’abattage, Udhiya et ‘Aqîqa',
          'Zuiver voedsel, zorgvuldigheid bij slachten, udhiyah en ‘aqiqah',
          'Reine vs. schädliche Speisen, Güte beim Schlachten, Udhiyah und ‘Aqiqah',
          'Tayyibât ölçüsü, kesimde ihsan, kurban ve akîka paylaşımı',
          'Kriteria halal-thayyib, ihsan menyembelih, kurban, dan aqiqah',
          'Cibi puri vs nocivi, compassione nella macellazione, Udhiyah e ‘Aqiqah'
        ),
        quranEvidence: [
          {
            surah: 22,
            ayah: 37,
            surahNameAr: 'سورة الحج',
            surahNameEn: 'Surah Al-Hajj',
            textAr: 'لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ',
            translationEn:
              'Neither their meat nor their blood reaches Allah; rather, it is piety from you that reaches Him.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن شداد بن أوس رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Shaddad ibn Aws (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ، فَإِذَا قَتَلْتُمْ فَأَحْسِنُوا الْقِتْلَةَ، وَإِذَا ذَبَحْتُمْ فَأَحْسِنُوا الذَّبْحَ، وَلْيُحِدَّ أَحَدُكُمْ شَفْرَتَهُ فَلْيُرِحْ ذَبِيحَتَهُ.»',
          translationEn:
            '“Verily Allah has prescribed excellence in all things: when you slaughter, do so with mercy—sharpen your blade and spare the animal suffering.”',
          sourceAr: 'صحيح مسلم (١٩٥٥)',
          sourceEn: 'Sahih Muslim (1955)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: الأصل الحلّ في الطيبات وآداب الإحسان بالذبيحة',
            headingEn: 'First: Permissibility of Pure Foods & Compassion in Slaughter',
            bodyAr:
              'يؤصّل الإمام الشافعي أن الأصل في الأطعمة الحلّ والإباحة في كل طيبٍ نافع، ولا يُحرّم إلا ما نصّ الشرع على خبثه أو ضرره كالميتة والدم المسفوح ولحم الخنزير وكل ذي نابٍ من السباع ومخلبٍ من الطير، ويبيح جميع حيوانات البحر استناداً إلى قوله تعالى ﴿أُحِلَّ لَكُمْ صَيْدُ الْبَحْرِ وَطَعَامُهُ﴾.\n\nويشدّد في الذكاة الشرعية على الإحسان والرفق بالحيوان: بالتسمية، وإحداد الشفرة، وعدم ذبح البهيمة أمام أخرى، وسقيها واللطف بها، امتثالاً لأمر النبي ﷺ بالإحسان في كل شيء.',
            bodyEn:
              'Imam al-Shafi‘i affirms that all wholesome foods are lawful unless explicitly prohibited for harm or impurity (carrion, poured blood, pork, predatory beasts and birds of prey), while affirming the full permissibility of seafood (Surah al-Ma’idah 5:96).\n\nIn slaughter, he emphasizes Prophetic compassion: invoking Allah’s name, sharpening the blade, sparing animals distress, and never slaughtering one animal in sight of another.',
          },
          {
            headingAr: 'ثانياً: الأضحية والعقيقة وتكافل الأعياد',
            headingEn: 'Second: Eid Sacrifice (Udhiyah) & Newborn ‘Aqiqah',
            bodyAr:
              'يُقرّر الإمام الشافعي أن الأضحية سنّةٌ مؤكدةٌ في حق القادر الموسر، ويبدأ وقتها بعد صلاة عيد الأضحى حتى غروب شمس آخر أيام التشريق (اليوم الثالث عشر من ذي الحجة)، ويُشترط سلامتها من العيوب الأربعة البينة، ويُستحب الأكل منها والإهداء والتصدق على الفقراء مع وجوب التصدق بشيءٍ منها نيّئاً في المعتمد الشافعي.\n\nوكذلك يُسنّ للمولود «العقيقة» يوم السابع من ولادته (شاتان عن الغلام وشاةٌ عن الجارية أو شاةٌ عن كلٍّ منهما للتيسير) شكراً لله على نعمة الولد، مع تسميته اسماً حسناً والتصدق على المحتاجين.',
            bodyEn:
              'Imam al-Shafi‘i classifies Udhiyah as a deeply emphasized Sunnah for the financially able from after Eid al-Adha prayer until sunset of the 13th of Dhul-Hijjah, free of major defects, with meat eaten, gifted, and shared generously with the poor.\n\nLikewise, ‘Aqiqah is a cherished Sunnah on the seventh day after a child’s birth in gratitude to Allah, accompanied by choosing a noble name and feeding the needy.',
          },
        ],
        rulingsAr: [
          'الأصل في الأطعمة الطيبة الحلّ، وجميع صيد البحر وطعامه حلالٌ في المذهب الشافعي.',
          'الأضحية سنّةٌ مؤكدةٌ يمتد وقتها إلى غروب شمس ثالث أيام التشريق (١٣ ذي الحجة).',
          'تُجزئ البدنة أو البقرة عن سبعة مشتركين في الأضحية والهدي.',
          'العقيقة سنّةٌ مؤكدةٌ يوم السابع من ولادة المولود شكراً لله وإدخالاً للسرور على الأهل والفقراء.',
        ],
        rulingsEn: [
          'Wholesome foods and all seafood are lawful in the Shafi‘i school.',
          'Udhiyah is an emphasized Sunnah extending until sunset on the 13th of Dhul-Hijjah.',
          'One cow or camel suffices for up to seven participants.',
          '‘Aqiqah is a recommended thanksgiving celebration on the seventh day after birth.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الثاني والسادس: الضحايا والذبائح والأطعمة)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vols. 2 & 6: Sacrifice, Slaughter & Foods)',
        azharNoteAr: 'مرجع أصيل في فقه الأضحية والعقيقة والذبائح بدار الإفتاء المصرية والأزهر.',
        azharNoteEn: 'Core reference for Egyptian Dar al-Ifta and Al-Azhar rulings on Udhiyah and ‘Aqiqah.',
        keywords: ['الأضحية', 'العقيقة', 'الأطعمة', 'الذبائح', 'الرفق بالحيوان', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
  {
    id: 'umm-v7-qada-shahadat-siyar',
    number: 7,
    title: loc8(
      'المجلد السابع: القضاء والشهادات والسير والأمان',
      'Volume 7: Judiciary, Testimony & Ethics of Treaties',
      'Tome 7 : Justice, Témoignages et Éthique des Traités',
      'Deel 7: Rechtspraak, Getuigenis en Verdragsethiek',
      'Band 7: Gerichtswesen, Zeugnis und Vertragsethik',
      '7. Cilt: Yargı, Şahitlik ve Devletler Hukuku (Siyer) Kitabı',
      'Jilid 7: Kitab Peradilan, Kesaksian, dan Hukum Perjanjian',
      'Volume 7: Giudiziario, Testimonianza ed Etica dei Trattati'
    ),
    subtitle: loc8(
      'آداب القاضي وموازين العدل، الشهادات والبينات والإقرار، والمعاهدات وحماية المدنيين',
      'Judicial ethics and impartiality, evidence and testimony, and treaties & civilian protection',
      'Déontologie du juge, preuves, témoignages, traités et protection des civils',
      'Rechterlijke ethiek, bewijsvoering, getuigenis, verdragen en bescherming van burgers',
      'Richterethik, Beweisrecht, Zeugnis, Verträge und Schutz von Zivilisten',
      'Hâkim adabı, beyyine ve şahitlik, antlaşmalar ve sivillerin korunması',
      'Adab hakim, pembuktian dan kesaksian, perjanjian, serta perlindungan sipil',
      'Etica del giudice, prove, testimonianze, trattati e tutela dei civili'
    ),
    overviewAr:
      'يُبرز المجلد السابع من «كتاب الأم» العبقرية القضائية والحقوقية للإمام الشافعي: استقلال القضاء وآداب القاضي والمساواة التامة بين الخصوم، ونظرية الإثبات بالشهادات والبينات واليمين، ثم أحكام السير والوفاء بالعهود والأمان وحماية غير المقاتلين وأخلاق المعاهدات الدولية.',
    overviewEn:
      'Volume 7 showcases Imam al-Shafi‘i’s judicial and international legal genius: judicial impartiality and ethics, the law of evidence, testimony, and oaths, and the Book of Siyar upholding treaties, safe-conduct, and strict protection of non-combatants.',
    chapters: [
      {
        id: 'umm-v7-c1-adab-qadi',
        volumeId: 'umm-v7-qada-shahadat-siyar',
        order: 19,
        readMinutes: 7,
        title: loc8(
          'آداب القاضي وموازين العدل والمساواة بين الخصوم',
          'Judicial Ethics, Impartiality & Equal Standing of Litigants',
          'Déontologie du juge, impartialité et égalité des parties',
          'Rechterlijke ethiek, onpartijdigheid en gelijkheid van partijen',
          'Richterethik, Unparteilichkeit und Gleichheit vor Gericht',
          'Hâkim Adabı, Tarafsızlık ve Taraflar Arasında Eşitlik',
          'Adab Hakim, Keadilan, dan Kesetaraan Para Pihak di Pengadilan',
          'Etica giudiziaria, imparzialità e parità tra le parti'
        ),
        subtitle: loc8(
          'منع القضاء في حال الغضب، وتحريم الهدايا والرشوة، والمساواة في المجلس والإنصات',
          'No ruling in anger, banning gifts and bribes, and equal seating and listening',
          'Ne pas juger en colère, interdiction des pots-de-vin et écoute égale',
          'Niet vonnissen in woede, verbod op omkoping en gelijk gehoor',
          'Kein Urteil im Zorn, Verbot von Bestechung und gleiches Gehör',
          'Öfkeliyken hüküm yasağı, rüşvet yasağı ve duruşmada eşitlik',
          'Larangan memutus saat marah, haramnya suap, dan kesetaraan persidangan',
          'Divieto di giudicare in collera, bando della corruzione e ascolto paritario'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 58,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ أَن تَحْكُمُوا بِالْعَدْلِ',
            translationEn:
              'Indeed, Allah commands you to render trusts to whom they are due and when you judge between people to judge with justice.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي بكرة رضي الله عنه قال: سمعت رسول الله ﷺ يقول:',
          narratorEn: 'Narrated Abu Bakrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«لَا يَقْضِيَنَّ حَكَمٌ بَيْنَ اثْنَيْنِ وَهُوَ غَضْبَانُ.»',
          translationEn: '“Let no judge pass judgment between two people while he is angry.”',
          sourceAr: 'صحيح البخاري (٧١٥٨) وصحيح مسلم (١٧١٧)',
          sourceEn: 'Sahih al-Bukhari (7158) & Sahih Muslim (1717)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: استقلال القاضي ونزاهة مجلس القضاء في «الأم»',
            headingEn: 'First: Judicial Independence & Integrity in Kitab al-Umm',
            bodyAr:
              'يضع الإمام الشافعي دستوراً رفيعاً لأخلاقيات القضاء يسبق به القوانين الحديثة بقرون؛ فيُوجب على القاضي أن يُسوّي بين الخصمين في مجلسهما ونظره إليهما وإقباله عليهما وإنصاته لحجتهما، سواء أكان الخصم أميراً أم فقيراً أم مسلماً أم غير مسلم.\n\nويُحرّم على القاضي قبول الهدايا من المتقاضين أو ممن لم يكن يُهاديه قبل الولاية لأنها ذريعةٌ للرشوة والمحاباة، ويكره بل يمنع أن يقضي في حال الغضب أو الجوع المفرط أو الهمّ الشديد أو النعاس؛ لأن صفاء الذهن شرطٌ لإصابة الحق والعدل.',
            bodyEn:
              'Imam al-Shafi‘i articulates a lofty code of judicial ethics centuries ahead of modern statutes: a judge must treat both litigants identically in seating, gaze, demeanor, and listening—regardless of rank, wealth, or religion.\n\nJudges are strictly barred from accepting gifts from litigants or new acquaintances, and barred from issuing rulings while angry, exhausted, hungry, or distressed, because clarity of mind is essential to justice.',
          },
          {
            headingAr: 'ثانياً: حصر الحكم في الظاهر واستشارة أهل العلم',
            headingEn: 'Second: Judging by Objective Evidence & Consulting Scholars',
            bodyAr:
              'يؤكّد الشافعي أن القاضي يحكم بالبينات والظاهر لا بالظن أو الهوى، وينبه الخصوم بحديث أم سلمة في الصحيحين أن حكم القاضي لا يُحلّ حراماً في الباطن لمن غشّ أو زوّر حجته، ويستحبّ للقاضي أن يشاور الفقهاء والأمناء في النوازل المعقّدة قبل الفصل ليجمع بين الورع وإتقان العدالة.',
            bodyEn:
              'Al-Shafi‘i emphasizes that judges rule strictly by verified evidence, reminding litigants that a favorable verdict obtained through deceit never makes unlawful wealth lawful before Allah. Consulting upright jurists in complex disputes is strongly recommended.',
          },
        ],
        rulingsAr: [
          'المساواة الكاملة بين الخصوم في المجلس والإنصات واجبةٌ على القاضي أياً كانت مكانتهم.',
          'يحرم على القاضي قبول الرشوة أو هدايا المتخاصمين صيانةً لنزاهة الحكم.',
          'لا يجوز للقاضي إصدار الحكم حال الغضب أو التشويش الذهني الشديد.',
          'حكم القاضي يُنهي الخصومة الظاهرة ولا يُحلّ للظالم ما يعلم أنه ليس بحقه عند الله.',
        ],
        rulingsEn: [
          'Full equality in seating, demeanor, and hearing is mandatory for all litigants.',
          'Bribes and gifts from litigants are strictly forbidden to preserve impartiality.',
          'Judges must not rule while angry or mentally impaired by fatigue.',
          'A court verdict settles outward disputes but never legitimizes fraud before Allah.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد السادس والسابع: كتاب أدب القاضي والأقضية)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vols. 6–7: Judicial Ethics & Adjudication)',
        azharNoteAr: 'من روائع التراث القضائي الإسلامي الذي يدرّس في كليات الشريعة والقانون بالأزهر.',
        azharNoteEn: 'Cornerstone of Islamic judicial ethics taught at Al-Azhar Faculties of Sharia and Law.',
        keywords: ['القضاء', 'أدب القاضي', 'العدل', 'المساواة', 'الرشوة', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v7-c2-shahadat-bayyinat',
        volumeId: 'umm-v7-qada-shahadat-siyar',
        order: 20,
        readMinutes: 6,
        title: loc8(
          'الشهادات والبينات واليمين والإقرار وحفظ الحقوق',
          'Testimony, Burden of Proof, Oaths & Admissions',
          'Témoignages, charge de la preuve, serments et aveux',
          'Getuigenis, bewijslast, eden en bekentenissen',
          'Zeugnis, Beweislast, Eide und Geständnisse',
          'Şahitlik, Beyyine, Yemin ve İkrar Hükümleri',
          'Kesaksian, Pembuktian, Sumpah, dan Pengakuan (Iqrar)',
          'Testimonianza, onere della prova, giuramenti e confessioni'
        ),
        subtitle: loc8(
          'قاعدة «البينة على المدّعي واليمين على من أنكر»، وعدالة الشهود، وحرمة شهادة الزور',
          'Burden of proof on claimant, uprightness of witnesses, and banning false testimony',
          'Preuve à charge du demandeur, intégrité des témoins et interdiction du faux témoignage',
          'Bewijslast bij eiser, betrouwbaarheid van getuigen en verbod op meineed',
          'Beweislast beim Kläger, Rechtschaffenheit der Zeugen und Verbot der Falschaussage',
          'İspat yükü, şahidin adaleti ve yalan şahitlik yasağı',
          'Beban pembuktian, keadilan saksi, dan haramnya kesaksian palsu',
          'Onere della prova, integrità dei testimoni e divieto di falsa testimonianza'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 135,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَىٰ أَنفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ',
            translationEn:
              'O you who believe, be persistently standing firm in justice, witnesses for Allah, even if it be against yourselves or parents and relatives.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن ابن عباس رضي الله عنهما أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Ibn ‘Abbas (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«لَوْ يُعْطَى النَّاسُ بِدَعْوَاهُمْ لَادَّعَى نَاسٌ دِمَاءَ رِجَالٍ وَأَمْوَالَهُمْ، وَلَكِنَّ الْيَمِينَ عَلَى الْمُدَّعَى عَلَيْهِ.»',
          translationEn:
            '“Were people granted simply by their claims, some would claim the lives and wealth of others; rather, the oath rests upon the defendant (and proof upon the claimant).”',
          sourceAr: 'صحيح البخاري (٤٥٥٢) وصحيح مسلم (١٧١١)',
          sourceEn: 'Sahih al-Bukhari (4552) & Sahih Muslim (1711)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: قواعد الإثبات القضائي والشاهد واليمين',
            headingEn: 'First: Evidentiary Standards & Witness Plus Oath',
            bodyAr:
              'يؤسّس الإمام الشافعي نظام الإثبات على القاعدة النبوية الذهبية: «البينة على من ادّعى واليمين على من أنكر»، ويُثبت في المعاملات المالية جواز القضاء بـ«شاهد واحد ويمين المدّعي» استناداً إلى قضاء النبي ﷺ الثابت في صحيح مسلم؛ تيسيراً لحفظ أموال الناس وحقوقهم من الضياع.\n\nويشترط في الشاهد العدالة والمروءة وانتفاء التهمة (فلا تُقبل شهادة من يجرّ لنفسه نفعاً أو بينه وبين المشهود عليه عداوةٌ دنيويةٌ مفسدة)، كما يُثبت قبول شهادة النساء منفرداتٍ فيما يختصّ بالولادة والرضاع والعيوب التي لا يطلع عليها إلا النساء.',
            bodyEn:
              'Imam al-Shafi‘i builds evidentiary law on the Prophetic rule: proof lies on the claimant and the oath on the respondent. In financial disputes, citing Sahih Muslim, he upholds ruling by one upright witness paired with the claimant’s oath to safeguard legitimate property rights.\n\nWitnesses must be trustworthy and free from personal conflict of interest, while women’s independent testimony is accepted in matters uniquely within their observation such as childbirth and nursing.',
          },
          {
            headingAr: 'ثانياً: حجية الإقرار الحرّ وتحريم شهادة الزور',
            headingEn: 'Second: Voluntary Admission & Prohibition of Perjury',
            bodyAr:
              'يُقرّر الشافعي أن «الإقرار» حجةٌ قاصرةٌ على المقرّ وحده إذا صدر منه طوعاً عن عقلٍ واختيار، أما الإقرار المنتزع بالإكراه فباطلٌ لا أثر له في القضاء. ويُحذّر أشد التحذير من شهادة الزور وكتم الشهادة التي تُضيع الحقوق وتُعين الظالم على ظلمه.',
            bodyEn:
              'A voluntary admission (Iqrar) binds only the person making it when given freely and rationally; any confession extracted under coercion is completely void. Perjury and concealing truth are condemned as grave sins undermining justice.',
          },
        ],
        rulingsAr: [
          'البينة على المدّعي واليمين على المنكر، ويُقضى في الحقوق المالية بشاهدٍ عدلٍ مع يمين المدعي عند الشافعي.',
          'لا يصحّ الإقرار المنتزع بالإكراه أو التهديد مطلقاً.',
          'تُردّ الشهادة بوجود تهمةٍ أو مصلحةٍ شخصيةٍ أو عداوةٍ دنيويةٍ ظاهرة.',
          'أداء الشهادة بالحق واجبٌ لحفظ حقوق الناس، وشهادة الزور من أكبر الكبائر.',
        ],
        rulingsEn: [
          'The claimant bears the burden of proof; financial claims may be proven by one upright witness plus oath.',
          'Coerced confessions are legally void.',
          'Testimony tainted by personal interest or hostility is rejected.',
          'Truthful testimony protects rights; perjury is a grave sin.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد السابع: كتاب الشهادات والدعاوى والإقرار)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 7: Testimony, Claims & Admissions)',
        azharNoteAr: 'أصلٌ معتمد في نظريات الإثبات القضائي في الشريعة الإسلامية.',
        azharNoteEn: 'Standard authority in Islamic law of evidence and procedure.',
        keywords: ['الشهادات', 'البينات', 'الإقرار', 'شهادة الزور', 'اليمين', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v7-c3-siyar-aman',
        volumeId: 'umm-v7-qada-shahadat-siyar',
        order: 21,
        readMinutes: 7,
        title: loc8(
          'كتاب السير: المعاهدات والأمان وحماية المدنيين وأخلاق العهود',
          'Book of Siyar: Treaties, Safe-Conduct & Protection of Civilians',
          'Livre du Siyar : traités, sauf-conduit et protection des civils',
          'Boek van Siyar: verdragen, vrijgeleide en bescherming van burgers',
          'Buch des Siyar: Verträge, freies Geleit und Schutz der Zivilisten',
          'Siyer Kitabı: Antlaşmalar, Emân ve Sivillerin Korunması',
          'Kitab Siyar: Perjanjian Damai, Jaminan Keamanan, dan Perlindungan Sipil',
          'Libro del Siyar: trattati, salvacondotto e protezione dei civili'
        ),
        subtitle: loc8(
          'الوفاء المطلق بالمعاهدات والمواثيق، تحريم قتل غير المقاتلين، ومبدأ المواطنة وحسن الجوار',
          'Absolute fidelity to treaties, banning harm to non-combatants, and peaceful coexistence',
          'Fidélité absolue aux traités, interdiction de nuire aux civils et coexistence',
          'Trouw aan verdragen, verbod op geweld tegen burgers en vreedzaam samenleven',
          'Vertragstreue, Verbot von Gewalt gegen Zivilisten und friedliches Zusammenleben',
          'Antlaşmalara tam vefa, sivillere dokunulmazlık ve barış içinde bir arada yaşama',
          'Ketaatan pada perjanjian, larangan melukai sipil, dan hidup berdampingan damai',
          'Fedeltà ai trattati, divieto di colpire i civili e convivenza pacifica'
        ),
        quranEvidence: [
          {
            surah: 60,
            ayah: 8,
            surahNameAr: 'سورة الممتحنة',
            surahNameEn: 'Surah Al-Mumtahanah',
            textAr: 'لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
            translationEn:
              'Allah does not forbid you from those who do not fight you because of religion and do not expel you from your homes—from being righteous toward them and acting justly toward them. Indeed, Allah loves those who act justly.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن عمر رضي الله عنهما قال:',
          narratorEn: 'Narrated Abdullah ibn ‘Umar (may Allah be pleased with them):',
          textAr: '«وُجِدَتِ امْرَأَةٌ مَقْتُولَةً فِي بَعْضِ مَغَازِي رَسُولِ اللَّهِ ﷺ، فَنَهَى رَسُولُ اللَّهِ ﷺ عَنْ قَتْلِ النِّسَاءِ وَالصِّبْيَانِ.»',
          translationEn:
            '“A woman was found slain in one of the battles of the Messenger of Allah ﷺ, so the Messenger of Allah ﷺ forbade the killing of women and children.”',
          sourceAr: 'صحيح البخاري (٣٠١٥) وصحيح مسلم (١٧٤٤)',
          sourceEn: 'Sahih al-Bukhari (3015) & Sahih Muslim (1744)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: الوفاء بالعهود والمواثيق وتحريم الغدر مطلقاً',
            headingEn: 'First: Binding Fidelity to Treaties & Banning Treachery',
            bodyAr:
              'يُرسّخ الإمام الشافعي في «كتاب السير» من «الأم» قواعد القانون الدولي الإنساني في الإسلام قبل المواثيق الحديثة بأكثر من ألف عام؛ فيؤكّد أن الوفاء بالعهود والهدنة والأمان واجبٌ شرعي قطعي لا يجوز نقضه بالغدر أبداً؛ لقوله تعالى ﴿وَأَوْفُوا بِالْعَهْدِ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا﴾.\n\nويُبيّن أن المسلم إذا دخل بلداً بأمانٍ (كتأشيرة الدخول والإقامة المعاصرة) وجب عليه احترام أمن أهلها وأموالهم وأعراضهم، ولا يحلّ له غشّهم ولا خيانتهم أبداً؛ لأن عهد الأمان أمانةٌ في عنق المسلم يُسأل عنها أمام الله تعالى.',
            bodyEn:
              'In the Book of Siyar, Imam al-Shafi‘i codifies Islamic international humanitarian law over a millennium before modern conventions: honoring treaties, truces, and safe-conduct is an inviolable religious duty (Surah al-Isra’ 17:34).\n\nWhen a Muslim enters any land under an agreement of safe-conduct—equivalent to a modern visa or residence permit—respecting the safety, property, and dignity of its residents is strictly binding, with treachery or fraud wholly forbidden.',
          },
          {
            headingAr: 'ثانياً: حماية المدنيين والبيئة وحسن معاملة غير المسلمين',
            headingEn: 'Second: Civilian Protection & Kindness Toward Peaceful Neighbors',
            bodyAr:
              'يُحرّم الشافعي تحريماً قاطعاً قتل النساء والأطفال والشيوخ والرهبان وأهل الصوامع وكل من لا يشارك في القتال، وينهى عن التمثيل وتدمير العمران وحرق الشجر المثمر بغير ضرورةٍ قاهرة، ويؤكّد حفظ أموال ودماء ومعابد غير المسلمين المسالمين وبرّهم والإقساط إليهم عملاً بآية الممتحنة.',
            bodyEn:
              'Imam al-Shafi‘i categorically forbids harming women, children, the elderly, clergy, and all non-combatants, prohibits mutilation and gratuitous environmental destruction, and affirms full protection of the lives, property, and houses of worship of peaceful non-Muslim citizens.',
          },
        ],
        rulingsAr: [
          'الوفاء بالمعاهدات والمواثيق الدولية وعقود الأمان والتأشيرات واجبٌ شرعي ويحرم الغدر مطلقاً.',
          'يحرم الاعتداء على المدنيين والنساء والأطفال والشيوخ والرهبان وكل غير مقاتل في كل حال.',
          'البرّ والعدل وحسن الجوار مع غير المسلمين المسالمين أصلٌ قرآني راسخ في منهج الأزهر.',
          'قرار السلم والحرب من اختصاص الدولة والقيادة الشرعية وحدها لا الأفراد ولا الجماعات.',
        ],
        rulingsEn: [
          'Honoring treaties, international charters, and visas is strictly binding; treachery is forbidden.',
          'Harming civilians, women, children, the elderly, or clergy is strictly prohibited.',
          'Kindness, justice, and good neighborliness toward peaceful non-Muslims are Quranic principles.',
          'Decisions of peace and defense belong exclusively to legitimate state authorities.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الرابع والسابع: كتاب السير والأمان والهدنة)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vols. 4 & 7: International Ethics, Treaties & Safe-Conduct)',
        azharNoteAr: 'يؤصّل وثيقة الأزهر في المواطنة والتعايش السلمي والأخوة الإنسانية.',
        azharNoteEn: 'Grounds Al-Azhar’s charters on citizenship, peaceful coexistence, and human fraternity.',
        keywords: ['السير', 'المعاهدات', 'الأمان', 'حماية المدنيين', 'المواطنة', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
  {
    id: 'umm-v8-usul-risalah',
    number: 8,
    title: loc8(
      'المجلد الثامن: الأصول وجماع العلم و«الرسالة» وآداب الخلاف',
      'Volume 8: Legal Theory (Al-Risalah), Sunnah Authority & Ethics of Disagreement',
      'Tome 8 : Fondements du droit (Al-Risâla), autorité de la Sunna et éthique du désaccord',
      'Deel 8: Rechtstheorie (Al-Risalah), gezag van de Soenna en ethiek van meningsverschil',
      'Band 8: Rechtstheorie (Al-Risalah), Sunna-Autorität und Ethik der Meinungsverschiedenheit',
      '8. Cilt: Fıkıh Usulü (er-Risâle), Sünnetin Hücciyeti ve İhtilaf Adabı',
      'Jilid 8: Ushul Fikih (Ar-Risalah), Hujjah Sunnah, dan Adab Ikhtilaf',
      'Volume 8: Teoria del diritto (Al-Risalah), autorità della Sunna ed etica del disaccordo'
    ),
    subtitle: loc8(
      'تأسيس علم أصول الفقه في «الرسالة»، «جماع العلم» و«اختلاف الحديث»، والقديم والجديد',
      'Founding Usul al-Fiqh in Al-Risalah, Jima‘ al-‘Ilm, Ikhtilaf al-Hadith, and Old vs. New Views',
      'Fondation d’Usûl al-Fiqh, autorité du Hadith et méthode de l’Ancien et du Nouveau',
      'Grondlegging van Usul al-Fiqh, gezag van Hadith en Oude vs. Nieuwe meningen',
      'Begründung der Usul al-Fiqh, Hadith-Autorität sowie Alte und Neue Lehrmeinung',
      'er-Risâle ile usul ilminin kuruluşu, hadislerin telifi ve Kadîm-Cedîd yöntemi',
      'Peletakan Ushul Fikih dalam Ar-Risalah, Qaul Qadim-Jadid, dan adab perbedaan pendapat',
      'Fondazione di Usul al-Fiqh, autorità degli Hadith e metodo Vecchio vs Nuovo'
    ),
    overviewAr:
      'يختتم المجلد الثامن «كتاب الأم» بأعظم عطاء منهجي في تاريخ التشريع الإسلامي: «الرسالة» التي أسّس بها الإمام الشافعي علم أصول الفقه، وكتاب «جماع العلم» و«اختلاف الحديث» في حجية السنّة والجمع بين النصوص، ثم منهجه العبقري في المراجعة العلمية بين «القول القديم» بالعراق و«القول الجديد» بمصر وأدبه الرفيع مع مخالفيه.',
    overviewEn:
      'Volume 8 crowns Kitab al-Umm with Imam al-Shafi‘i’s unmatched methodological legacy: Al-Risalah (which founded the science of Usul al-Fiqh), Jima‘ al-‘Ilm and Ikhtilaf al-Hadith on Sunnah authority and harmonizing reports, and his intellectual humility in revising his Baghdad views (Qadim) into his Egyptian synthesis (Jadid) alongside dignified ethics of juristic disagreement.',
    chapters: [
      {
        id: 'umm-v8-c1-risalah-usul',
        volumeId: 'umm-v8-usul-risalah',
        order: 22,
        readMinutes: 8,
        title: loc8(
          '«الرسالة» وتأسيس علم أصول الفقه: الكتاب والسنّة والإجماع والقياس',
          'Al-Risalah & Founding Usul al-Fiqh: Quran, Sunnah, Consensus & Analogy',
          'Al-Risâla et la fondation d’Usûl al-Fiqh : Coran, Sunna, consensus et analogie',
          'Al-Risalah en de grondlegging van Usul al-Fiqh: Koran, Soenna, consensus en analogie',
          'Al-Risalah und die Gründung der Usul al-Fiqh: Koran, Sunna, Konsens und Analogie',
          'er-Risâle ve Fıkıh Usulünün Kuruluşu: Kitap, Sünnet, İcmâ ve Kıyas',
          'Ar-Risalah dan Peletakan Ushul Fikih: Al-Qur’an, Sunnah, Ijmak, dan Qiyas',
          'Al-Risalah e la fondazione di Usul al-Fiqh: Corano, Sunna, consenso e analogia'
        ),
        subtitle: loc8(
          'نظرية «البيان» اللغوي والشرعي، وضبط الاجتهاد بالقياس المنضبط بدل الهوى',
          'Theory of scriptural clarity (Bayan) and disciplined Qiyas over arbitrary opinion',
          'Théorie de la clarté scripturaire (Bayân) et analogie rigoureuse contre l’arbitraire',
          'Theorie van schriftuurlijke helderheid en gedisciplineerde analogie',
          'Theorie sprachlicher Klarheit (Bayan) und regelgeleitete Analogie',
          'Beyân nazariyesi ve hevâ yerine disiplinli kıyas ile içtihat',
          'Teori Bayan dan disiplin ijtihad melalui qiyas yang terukur',
          'Teoria della chiarezza scritturale (Bayan) e analogia disciplinata'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 59,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ ۖ فَإِن تَنَازَعْتُمْ فِي شَيْءٍ فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ إِن كُنتُمْ تُؤْمِنُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ',
            translationEn:
              'O you who believe, obey Allah and obey the Messenger and those in authority among you. And if you disagree over anything, refer it to Allah and the Messenger.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عمرو بن العاص رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated ‘Amr ibn al-‘As (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ.»',
          translationEn:
            '“When a judge exercises disciplined reasoning and arrives at the right ruling, he receives two rewards; and if he strives and errs, he receives one reward.”',
          sourceAr: 'صحيح البخاري (٧٣٥٢) وصحيح مسلم (١٧١٦)',
          sourceEn: 'Sahih al-Bukhari (7352) & Sahih Muslim (1716)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: كيف أسّس الإمام الشافعي أول علم منهجي لأصول الفقه',
            headingEn: 'First: How Al-Shafi‘i Founded the First System of Legal Theory',
            bodyAr:
              'صنّف الإمام الشافعي كتابه الخالد «الرسالة» بطلب من الإمام عبد الرحمن بن مهدي، فكان أول مؤلفٍ مستقل يضع القواعد العلمية المنضبطة لفهم الوحي واستنباط الأحكام — حتى قال الإمام أحمد بن حنبل: «ما أحدٌ مسّ محبرةً ولا قلماً إلا وللشافعي في عنقه منّة».\n\nيُبيّن الشافعي أن مراتب الاستدلال أربع: كتاب الله تعالى، ثم سنّة رسوله ﷺ الصحيحة المبيّنة للكتاب، ثم إجماع علماء الأمة، ثم القياس المنضبط على أصلٍ ثابتٍ بعلةٍ جامعةٍ؛ فحفظ بذلك الشريعة من فوضى الآراء الشخصية بغير دليل ومن الجمود الحرفي العاجز عن مواكبة النوازل.',
            bodyEn:
              'Written at the request of the great Hadith master ‘Abd al-Rahman ibn Mahdi, Al-Risalah became the first independent work codifying Usul al-Fiqh—prompting Imam Ahmad ibn Hanbal to remark that every scholar holding a pen owes a debt to al-Shafi‘i.\n\nHe structured derivation into four disciplined pillars: the Quran, the authentic Sunnah explaining it, scholarly Consensus (Ijma‘), and disciplined Analogy (Qiyas)—protecting Islamic law both from arbitrary personal whim and from rigid literalism unable to address new realities.',
          },
          {
            headingAr: 'ثانياً: اللسان العربي ومفتاح فهم القرآن والناسخ والمنسوخ',
            headingEn: 'Second: Mastering Arabic & Rules of General, Specific & Context',
            bodyAr:
              'يُرسّخ الشافعي أن فهم القرآن لا يستقيم إلا بإتقان اللسان العربي وأساليبه في العام والخاص، والمطلق والمقيّد، والمجمل والمبيّن، والناسخ والمنسوخ، وأن الاجتهاد ليس هوىً بل هو «طلب الحق بالدليل» كمن يجتهد في تحري جهة القبلة بالعلامات الصحيحة، وهو ما يُحكم منهج الفتوى المعاصر في الأزهر الشريف.',
            bodyEn:
              'Imam al-Shafi‘i insists that interpreting revelation requires mastery of Arabic nuance—general vs. specific, unqualified vs. qualified, and contextual rulings. Ijtihad, he explains, is never guesswork; it is evidence-guided inquiry akin to finding the Qiblah through verified signs.',
          },
        ],
        rulingsAr: [
          'أصول الاستدلال الأربعة عند الإمام الشافعي: القرآن، والسنّة الصحيحة، والإجماع، والقياس المنضبط.',
          'العلم باللغة العربية وأساليبها شرطٌ أساس لفهم الوحي والاجتهاد الشرعي.',
          'الاجتهاد المؤهّل المأجور يكون من أهل الاختصاص والعلم بالدليل، لا بالقول بغير علم.',
          '«الرسالة» هي المفتاح التأسيسي لفهم «كتاب الأم» وسائر علوم الفقه المقارن.',
        ],
        rulingsEn: [
          'Al-Shafi‘i’s four pillars of derivation are Quran, authentic Sunnah, Consensus, and disciplined Qiyas.',
          'Mastery of Arabic linguistics is indispensable for sound scriptural interpretation.',
          'Qualified Ijtihad requires scholarly training and evidence, never untrained speculation.',
          'Al-Risalah serves as the methodological key to Kitab al-Umm and comparative Fiqh.',
        ],
        sourceCitationAr: 'الرسالة وكتاب الأم — الإمام محمد بن إدريس الشافعي (أبواب البيان والأصول)',
        sourceCitationEn: 'Al-Risalah & Kitab al-Umm — Imam al-Shafi‘i (Foundations of Legal Theory)',
        azharNoteAr: 'حجر الزاوية في دراسة علم أصول الفقه بالأزهر الشريف منذ قرون.',
        azharNoteEn: 'Cornerstone of Usul al-Fiqh taught at Al-Azhar for centuries.',
        keywords: ['الرسالة', 'أصول الفقه', 'الإجماع', 'القياس', 'البيان', 'الاجتهاد', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v8-c2-jima-ikhtilaf-hadith',
        volumeId: 'umm-v8-usul-risalah',
        order: 23,
        readMinutes: 7,
        title: loc8(
          '«جماع العلم» و«اختلاف الحديث»: حجية السنّة ومنهج الجمع بين النصوص',
          'Jima‘ al-‘Ilm & Ikhtilaf al-Hadith: Sunnah Authority & Harmonizing Texts',
          'Jima‘ al-‘Ilm et Ikhtilâf al-Hadîth : autorité de la Sunna et harmonisation',
          'Jima‘ al-‘Ilm en Ikhtilaf al-Hadith: gezag van de Soenna en harmonisatie',
          'Jima‘ al-‘Ilm und Ikhtilaf al-Hadith: Sunna-Autorität und Textharmonisierung',
          'Cimâu’l-İlm ve İhtilâfü’l-Hadîs: Sünnetin Hücciyeti ve Hadisleri Telif',
          'Jima‘ al-‘Ilm dan Ikhtilaf al-Hadits: Hujjah Sunnah dan Rekonsiliasi Dalil',
          'Jima‘ al-‘Ilm e Ikhtilaf al-Hadith: autorità della Sunna e armonizzazione'
        ),
        subtitle: loc8(
          'لقب «ناصر الحديث»، وتثبيت حجية خبر الواحد الصحيح، وقواعد التوفيق بين الأحاديث',
          'The title “Defender of Hadith,” authority of authentic reports, and reconciling narratives',
          'Titre de « Défenseur du Hadith », autorité des récits authentiques et conciliation',
          'Titel “Verdediger van Hadith”, gezag van authentieke overleveringen en verzoening',
          'Titel „Verteidiger des Hadith“, Geltung authentischer Berichte und Harmonisierung',
          '“Nâsıru’l-Hadîs” unvanı, sahih haber-i vâhidin hücciyeti ve telif usulü',
          'Gelar Nashirul Hadits, kehujjahan hadits ahad sahih, dan metode kompromi dalil',
          'Titolo di “Difensore degli Hadith”, autorità dei racconti autentici e conciliazione'
        ),
        quranEvidence: [
          {
            surah: 16,
            ayah: 44,
            surahNameAr: 'سورة النحل',
            surahNameEn: 'Surah An-Nahl',
            textAr: 'وَأَنزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ وَلَعَلَّهُمْ يَتَفَكَّرُونَ',
            translationEn:
              'And We revealed to you the Message that you may make clear to the people what was sent down to them and that they might give thought.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن المقدام بن معدي كرب رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated al-Miqdam ibn Ma‘dikarib (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«أَلَا إِنِّي أُوتِيتُ الْكِتَابَ وَمِثْلَهُ مَعَهُ.»',
          translationEn: '“Verily, I have been given the Book and its like (the Sunnah) alongside it.”',
          sourceAr: 'سنن أبي داود (٤٦٠٤) ومسند أحمد — حديث صحيح',
          sourceEn: 'Sunan Abi Dawud (4604) & Musnad Ahmad — Sahih',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: دفاع الإمام الشافعي العلمي عن حجية السنّة النبوية',
            headingEn: 'First: Al-Shafi‘i’s Rigorous Defense of the Prophetic Sunnah',
            bodyAr:
              'لُقّب الإمام الشافعي بـ«ناصر الحديث» لأنه أفرد في «كتاب الأم» مصنفاً حوارياً فذّاً هو «جماع العلم»، ردّ فيه بأدلةٍ قرآنيةٍ وعقليةٍ قاطعة على من زعم الاكتفاء بالقرآن دون السنّة؛ فأثبت أن الله قرن طاعة الرسول ﷺ بطاعته، وقرن «الحكمة» بالكتاب في سبع آيات، وأن تفاصيل الصلاة والزكاة والحج ومقاديرها لم تُعرف إلا ببيان النبي ﷺ العملي والقولي.\n\nكما أرسى شروط قبول خبر الواحد الصحيح: أن يرويه الثقة الضابط العدل عن مثله بسندٍ متصلٍ إلى رسول الله ﷺ من غير شذوذٍ ولا علّةٍ قادحة.',
            bodyEn:
              'Earning the title “Defender of Hadith” (Nasir al-Hadith), Imam al-Shafi‘i authored Jima‘ al-‘Ilm inside Kitab al-Umm—a masterly dialogue refuting any rejection of the Sunnah. He proved that the Quran repeatedly pairs obedience to the Prophet ﷺ with obedience to Allah, pairs “Wisdom” (Hikmah) with the Book, and leaves the practical details of prayer, Zakah, and Hajj to Prophetic exposition.\n\nHe also codified the strict authenticity criteria for Hadith: an unbroken chain of upright, accurate narrators free from hidden defects or contradiction.',
          },
          {
            headingAr: 'ثانياً: منهج الجمع والتوفيق في «اختلاف الحديث»',
            headingEn: 'Second: Harmonizing Seemingly Different Reports in Ikhtilaf al-Hadith',
            bodyAr:
              'يضع الإمام الشافعي في «اختلاف الحديث» قاعدةً ذهبيةً في التعامل مع النصوص التي يظن غير المتخصص تعارضها: لا يُسارع إلى ردّ حديثٍ صحيح أو دعوى النسخ ما أمكن «الجمع والتوفيق» بين الحديثين بحمل كلٍّ منهما على حاله أو سياقه؛ فإن تعذّر الجمع نُظر في التاريخ لمعرفة الناسخ والمنسوخ، وإلا فالترجيح بقوة الإسناد وموافقة أصول الكتاب.\n\nوقد أنقذ هذا المنهج الأمة من اضطراب الفهم السطحي وأرسى علم «مختلف الحديث» إلى يومنا هذا.',
            bodyEn:
              'In Ikhtilaf al-Hadith, Imam al-Shafi‘i formulates a golden rule for apparently differing Sahih reports: never rush to discard an authentic Hadith or claim abrogation whenever harmonious reconciliation by context is possible. Only when reconciliation is impossible does a scholar check chronological sequence or weigh stronger chains and Quranic alignment.',
          },
        ],
        rulingsAr: [
          'السنّة النبوية الصحيحة وحيٌ مبيّن للقرآن الكريم، ولا يستقيم فهم العبادات والمعاملات دونها.',
          'خبر الواحد الصحيح المتصل بثقاتٍ ضابطين حجةٌ شرعيةٌ واجبة العمل.',
          'القاعدة الأولى عند توهم اختلاف الأحاديث الصحيحة هي الجمع والتوفيق قبل النسخ أو الترجيح.',
          'مقولة الإمام الشافعي المشهورة: «إذا صحّ الحديث فهو مذهبي» معيارٌ رفيعٌ في اتباع الدليل لا التعصب.',
        ],
        rulingsEn: [
          'Authentic Sunnah is the indispensable exposition of the Quran for worship and law.',
          'A solitary report with an unbroken chain of upright, accurate narrators is legally authoritative.',
          'Harmonizing authentic reports by context always precedes claims of abrogation.',
          'Al-Shafi‘i’s maxim “When a Hadith is authentic, that is my school” enshrines fidelity to evidence over partisanship.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد السابع والثامن: جماع العلم واختلاف الحديث)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vols. 7–8: Jima‘ al-‘Ilm & Ikhtilaf al-Hadith)',
        azharNoteAr: 'مرجع أساسي في الرد على شبهات إنكار السنّة وتدريس علوم الحديث بالأزهر.',
        azharNoteEn: 'Key Al-Azhar reference defending Sunnah authenticity and Hadith sciences.',
        keywords: ['جماع العلم', 'اختلاف الحديث', 'حجية السنة', 'ناصر الحديث', 'خبر الواحد', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v8-c3-qadim-jadid-adab-khilaf',
        volumeId: 'umm-v8-usul-risalah',
        order: 24,
        readMinutes: 7,
        title: loc8(
          'منهج «القديم والجديد» في مصر وآداب الخلاف الفقهي عند الإمام الشافعي',
          'Old vs. New Jurisprudence in Egypt & Ethics of Disagreement',
          'Méthode de l’Ancien et du Nouveau en Égypte et éthique du désaccord',
          'Oude vs. Nieuwe leer in Egypte en ethiek van meningsverschil',
          'Alte und Neue Lehrmeinung in Ägypten und Ethik des Meinungsstreits',
          'Mısır’da Kadîm-Cedîd Yöntemi ve İmam Şâfiî’nin İhtilaf Adabı',
          'Qaul Qadim-Jadid di Mesir dan Adab Ikhtilaf Imam Asy-Syafi‘i',
          'Metodo Vecchio e Nuovo in Egitto ed etica del disaccordo'
        ),
        subtitle: loc8(
          'شجاعة المراجعة العلمية حين نزل مصر، وكلمته الخالدة «رأيي صواب يحتمل الخطأ»',
          'Intellectual courage revising his Fiqh in Egypt, and his immortal humility in debate',
          'Courage de la révision scientifique en Égypte et humilité dans le débat',
          'Intellectuele moed bij herziening in Egypte en nederigheid in debat',
          'Wissenschaftlicher Mut zur Revision in Ägypten und Bescheidenheit im Diskurs',
          'Mısır’da ilmî yenilenme cesareti ve “Görüşüm doğrudur ama hata ihtimali taşır” ilkesi',
          'Keberanian revisi ilmiah di Mesir dan teladan kerendahan hati dalam berdiskusi',
          'Coraggio della revisione scientifica in Egitto e umiltà nel dibattito'
        ),
        quranEvidence: [
          {
            surah: 49,
            ayah: 10,
            surahNameAr: 'سورة الحجرات',
            surahNameEn: 'Surah Al-Hujurat',
            textAr: 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُرْحَمُونَ',
            translationEn:
              'The believers are but brothers, so make settlement between your brothers. And fear Allah that you may receive mercy.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن النعمان بن بشير رضي الله عنهما أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated al-Nu‘man ibn Bashir (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ، إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى.»',
          translationEn:
            '“The parable of the believers in their affection, mercy, and compassion for one another is that of a single body: when one limb aches, the entire body responds with sleeplessness and fever.”',
          sourceAr: 'صحيح البخاري (٦٠١١) وصحيح مسلم (٢٥٨٦)',
          sourceEn: 'Sahih al-Bukhari (6011) & Sahih Muslim (2586)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: مدرسة «القديم والجديد» ومرونة الفقه بتغيّر البيئة والدليل',
            headingEn: 'First: Qawl Qadim & Qawl Jadid — Living Vitality of Fiqh',
            bodyAr:
              'يُقدّم الإمام الشافعي أروع درسٍ في الأمانة العلمية؛ فبعد أن ألّف مذهبه «القديم» في العراق، نزل مصر عام ١٩٩هـ فأملى على تلاميذه — وعلى رأسهم الربيع بن سليمان المرادي وإسماعيل المزني والبويطي — موسوعة «كتاب الأم» التي تمثّل مذهبه «الجديد»، راجع فيها كثيراً من اجتهاداته السابقة لما اتسع اطلاعه على أحاديث أخرى وأعرافٍ وبيئةٍ حضاريةٍ جديدة في مصر.\n\nوقد علّم بذلك الأجيال أن الفقيه الحق لا يجمُد على قوله كبراً، بل يدور مع الدليل ومقاصد الشريعة والمصلحة المعتبرة، وأن الفقه الإسلامي حيٌّ متجدد يراعي تغيّر الزمان والمكان في الفروع الاجتهادية.',
            bodyEn:
              'Imam al-Shafi‘i left a luminous lesson in intellectual courage: after formulating his earlier Iraqi school (al-Qadim), he settled in Egypt in 199 AH and dictated Kitab al-Umm—his settled “New School” (al-Jadid)—revising numerous earlier rulings as new Hadith evidence and Egyptian social customs broadened his horizon.\n\nHe taught generations that a true jurist never clings to a prior view out of ego, but follows sound evidence and lawful public welfare, showing Islamic Fiqh to be vibrant and responsive across changing contexts.',
          },
          {
            headingAr: 'ثانياً: قمة أدب الحوار — «رأيي صواب يحتمل الخطأ»',
            headingEn: 'Second: Summit of Scholarly Humility in Debate',
            bodyAr:
              'يُجسّد الإمام الشافعي أسمى أخلاق العلماء في الحوار والاختلاف؛ فقد كان يناقش شيخه الإمام مالكاً ومدرسة الإمام أبي حنيفة بأعظم التوقير والمحبة، حتى قال كلمته الخالدة التي يتخذها الأزهر الشريف نبراساً للوسطية: «رأيي صوابٌ يحتمل الخطأ، ورأي غيري خطأٌ يحتمل الصواب»، وقال في مناظرته ليونس الصدفي: «يا أبا موسى، ألا يستقيم أن نكون إخواناً وإن لم نتفق في مسألة؟!».\n\nكما أُثر عنه قوله في إخلاص المناظرة: «ما ناظرتُ أحداً إلا وتمنّيتُ أن يُظهر الله الحق على لسانه»، فكان «كتاب الأم» مدرسةً في الفقه ومدرسةً في الأخلاق والرحمة معاً.',
            bodyEn:
              'Imam al-Shafi‘i embodied the highest ethics of disagreement. Debating his teacher Imam Malik and the school of Imam Abu Hanifah with profound reverence, he coined the immortal maxim cherished at Al-Azhar: “My view is right with the possibility of error, and another’s view is mistaken with the possibility of being right.”\n\nTo his fellow scholar Yunus al-Sadafi he asked gently: “Can we not remain brothers even when we disagree on a legal question?”—making Kitab al-Umm a school of both jurisprudence and noble character.',
          },
        ],
        rulingsAr: [
          'مراجعة الاجتهاد عند ظهور دليلٍ أقوى أو تغيّر العرف والمصلحة علامةُ رسوخٍ وأمانةٍ علمية.',
          'الاختلاف في فروع الفقه الاجتهادية رحمةٌ وسعةٌ لا يُفسد أخوّة المسلمين ولا يوجب التبديع.',
          'أدب العالم في الحوار أن ينشد الحق لا الانتصار للنفس: «ما ناظرتُ أحداً إلا تمنيت أن يُظهر الله الحق على لسانه».',
          'رحل الإمام الشافعي في مصر عام ٢٠٤هـ وترك للأمة «الأم» و«الرسالة» و«مسنده» منارةً خالدةً للعلم.',
        ],
        rulingsEn: [
          'Revising legal reasoning in light of stronger evidence or changed customs reflects scholarly integrity.',
          'Differences in secondary juristic rulings are a mercy and never justify hostility or sectarianism.',
          'True scholarly debate seeks truth, never ego triumph.',
          'Imam al-Shafi‘i passed away in Egypt in 204 AH, leaving Kitab al-Umm and Al-Risalah as enduring beacons.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (أبواب اختلاف مالك والشافعي واختلاف العراقيين ومناقب الشافعي للبيهقي)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Comparative Chapters & Manaqib al-Shafi‘i by al-Bayhaqi)',
        azharNoteAr: 'الدستور الأخلاقي للتعددية المذهبية والوسطية في الأزهر الشريف.',
        azharNoteEn: 'Moral charter of juristic pluralism and moderation at Al-Azhar Al-Sharif.',
        keywords: ['القديم والجديد', 'آداب الخلاف', 'رأيي صواب يحتمل الخطأ', 'مصر', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
];
