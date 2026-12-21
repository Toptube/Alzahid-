import type { QuranEngineeringTreatise } from './quranEngineeringData';

export const QURAN_ENGINEERING_TREATISES_PART2: QuranEngineeringTreatise[] = [
  // =========================================================================
  // TREATISE 4: AL-KHATIB AL-ISKAFI & IBN AL-ZUBAYR — AL-MUTASHABIH AL-LAFZI
  // =========================================================================
  {
    id: 'treatise-iskafi-mutashabih',
    order: 4,
    volumeLabelAr: 'المجلد المرجعي الرابع · علم المتشابه اللفظي',
    volumeLabelEn: 'Reference Monograph IV · Parallel Verse Variations (Mutashabih al-Lafzi)',
    titleAr: 'المتشابه اللفظي وهندسة الفروق الدقيقة بين الآيات والقصص المتناظرة',
    titleEn: 'Al-Mutashabih al-Lafzi: Precision Variations Across Parallel Verses & Narratives',
    subtitleAr:
      'دراسة مؤصّلة من كتابَي «درة التنزيل وغرة التأويل» للخطيب الإسكافي (ت ٤٢٠ هـ) و«ملاك التأويل» لابن الزبير الغرناطي (ت ٧٠٨ هـ) في درجات الفوز وإفراد السمع وهندسة مشاهد قصة موسى',
    subtitleEn:
      'Grounded in al-Khatib al-Iskafi’s Durrat at-Tanzil and Ibn al-Zubayr’s Malak at-Ta’wil—examining tiers of triumph, singular hearing vs. plural sights, and tailored scenes of Musa’s story',
    bookProvenance: {
      bookTitleAr: 'درة التنزيل وغرة التأويل · وملاك التأويل القاطع بذوي الإلحاد والتعطيل',
      bookTitleEn: 'Durrat at-Tanzil wa Ghurrat at-Ta’wil & Malak at-Ta’wil',
      authorAr: 'الإمام أبو عبد الله الخطيب الإسكافي (ت ٤٢٠ هـ) · والإمام ابن الزبير الغرناطي (ت ٧٠٨ هـ)',
      authorEn: 'Imam al-Khatib al-Iskafi (d. 420 AH) & Imam Ibn al-Zubayr al-Gharnati (d. 708 AH)',
      eraAr: 'القرنان الخامس والثامن الهجريان (أصول توجيه المتشابه اللفظي)',
      eraEn: '5th & 8th Centuries AH (Classical School of Verbal Parallels)',
      disciplineAr: 'علم المتشابه اللفظي وتوجيه الفروق السياقية في القرآن الكريم',
      disciplineEn: 'Science of Quranic Verbal Parallels & Contextual Differentiation',
      editionRefAr: 'درة التنزيل — تحقيق د. محمد مصطفى آيدين (جامعة أم القرى)؛ ملاك التأويل — تحقيق د. سعيد الفلاح (دار الغرب الإسلامي، مجلدان)',
      editionRefEn: 'Durrat at-Tanzil (Umm al-Qura critical edition) & Malak at-Ta’wil (2 vols., Dar al-Gharb al-Islami)',
      bookMethodologyAr:
        'يستقصي الإسكافي وابن الزبير الغرناطي الآيات المتقاربة التي تتكرر في سورتين أو أكثر مع اختلاف في كلمة أو حرف أو تقديم، فيبرهنان بالاستقراء النصي الدقيق أن كل تغيّر يسير يطابق بدقة سياق السورة التي ورد فيها ومقصدها الأعلى.',
      bookMethodologyEn:
        'Al-Iskafi and Ibn al-Zubayr compare parallel Quranic passages differing by a single word, letter, or phrase, proving how every variation aligns strictly with its host Surah’s context.',
    },
    executiveSummaryAr:
      'من أعظم أبواب الإحكام القرآني التي يلمسها الحافظ والقارئ المدقّق باب «المتشابه اللفظي»: إذ تمرّ بك آيتان متشابهتان في سورتين، فتجد في إحداهما «الفوز المبين» وفي الثانية «الفوز الكبير» وفي الثالثة «الفوز العظيم»، أو تجد قصة موسى عليه السلام تُروى في طه بزاوية، وفي القصص بزاوية أخرى، وفي الشعراء بزاوية ثالثة! وقد أثبت الخطيب الإسكافي في «درة التنزيل» وابن الزبير في «ملاك التأويل» أن وراء كل تفاوت لفظي قانوناً سياقياً محكماً لا يعرف التكرار الآلي ولا العبث.',
    executiveSummaryEn:
      'Why do parallel Quranic verses shift from "clear triumph" to "great triumph" to "supreme triumph," or tailor Prophet Musa’s narrative differently in every Surah? Al-Iskafi and Ibn al-Zubayr prove that zero mechanical repetition exists in the Quran.',
    chapters: [
      {
        id: 'iskafi-ch1-method',
        order: 1,
        titleAr: 'المبحث الأول: منهج الإسكافي وابن الزبير في نفي التكرار العبثي عن القرآن',
        titleEn: 'Section 1: The Rule Against Mechanical Repetition in Durrat at-Tanzil',
        paragraphsAr: [
          'يقرّر الخطيب الإسكافي في مقدمة «درة التنزيل» وابن الزبير الغرناطي في «ملاك التأويل» قاعدةً أصوليةً كبرى: إن ما يظنّه غير المتأمل «تكراراً» في القرآن الكريم هو في حقيقته «إعادة مقصودة بتصرف محكم»؛ فكل موضع يأتي بزيادة معنى أو تخصيص زاوية لم ترد في الموضع الآخر، وتخضع كل مفردة فيه لقانونين متلازمين: مراعاة «السياق القريب» (الآيات السابقة واللاحقة مباشرة) ومراعاة «المقصد الكلي للسورة».',
          'وقد جعل الله هذا التفاوت الدقيق من أعظم علامات الإعجاز؛ لأن المؤلف البشري حين يعيد صياغة فكرة أو قصة بعد سنوات إما أن يكرّرها حرفياً بملل، أو يغيّرها بلا ضابط موضوعي؛ أما القرآن فكل تغيير فيه محسوبٌ بميزان دقيق.',
        ],
        paragraphsEn: [
          'Both al-Iskafi and Ibn al-Zubayr establish a governing law: apparent repetition in the Quran is always purposeful reframing governed simultaneously by immediate surrounding verses and the Surah’s overarching theme.',
        ],
      },
      {
        id: 'iskafi-ch2-fawz-tiers',
        order: 2,
        titleAr: 'المبحث الثاني: الميزان الهندسي لدرجات الفوز الثلاث (المبين · الكبير · العظيم)',
        titleEn: 'Section 2: Exact Calibration of the Three Tiers of Triumph (Mubin, Kabir, Azim)',
        paragraphsAr: [
          'من أروع الاكتشافات الاستقرائية في دقة التعبير القرآني تدرّج أوصاف «الفوز» في الآخرة وفق قدر النعيم المذكور في الآية نفسها — بثلاث مراتب تصاعدية لا تضطرب في المصحف:\n١) المرتبة الأولى — «الفوز المبين» (الأنعام: ١٦): وردت عند مجرد صرف العذاب والنجاة من النار دون ذكر تفاصيل الجنة ﴿مَّن يُصْرَفْ عَنْهُ يَوْمَئِذٍ فَقَدْ رَحِمَهُ ۚ وَذَٰلِكَ الْفَوْزُ الْمُبِينُ﴾.\n٢) المرتبة الثانية — «الفوز الكبير» (البروج: ١١): وردت عند الارتقاء من مجرد النجاة إلى دخول جنات تجري من تحتها الأنهار ﴿لَهُمْ جَنَّاتٌ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ ۚ ذَٰلِكَ الْفَوْزُ الْكَبِيرُ﴾ (ولم يُذكر الخلود ولا الرضوان هنا).\n٣) المرتبة الثالثة — «الفوز العظيم» (التوبة: ٧٢، ٨٩، وغيرها): جاءت في الذروة العليا عند اجتماع الجنات + الخلود الأبدي + المساكن الطيبة + التاج الأعظم ﴿وَرِضْوَانٌ مِّنَ اللَّهِ أَكْبَرُ ۚ ذَٰلِكَ هُوَ الْفَوْزُ الْعَظِيمُ﴾ مع ضمير الفصل «هو» للتأكيد والحصر!',
          'تأمّل هذا الميزان الدقيق: كلما زاد العطاء في الآية ارتقى وصف الفوز درجةً هندسيةً مطابقةً (مبين ← كبير ← عظيم) بلا أي خلل.',
        ],
        paragraphsEn: [
          'The Quran calibrates eternal triumph in three exact ascending tiers matching the reward named in each verse: deliverance from punishment alone is "Al-Fawz al-Mubin" (6:16); entering gardens with rivers beneath is "Al-Fawz al-Kabir" (85:11); and eternal gardens plus goodly dwellings plus Allah’s supreme pleasure ("Ridwanun min Allahi akbar") rises to "Al-Fawz al-Azim" (9:72).',
        ],
        comparison: {
          headingAr: 'المقارنة الموثّقة بين درجات الفوز في الأنعام والبروج والتوبة',
          headingEn: 'Verified Escalation: Clear Triumph (6:16) → Great Triumph (85:11) → Supreme Triumph (9:72)',
          left: {
            surahNumber: 6,
            ayahNumber: 16,
            referenceAr: 'سورة الأنعام · الآية ١٦ (المرتبة ١: النجاة)',
            referenceEn: 'Surah Al-An’am 6:16 (Tier 1: Deliverance)',
            arabicText: 'مَّن يُصْرَفْ عَنْهُ يَوْمَئِذٍ فَقَدْ رَحِمَهُ ۚ وَذَٰلِكَ الْفَوْزُ الْمُبِينُ',
            translationEn:
              'He from whom it is averted that Day—He has granted him mercy. And that is the clear attainment.',
            focusPhrasesAr: ['يُصْرَفْ عَنْهُ', 'الْفَوْزُ الْمُبِينُ'],
            scholarlyAnalysisAr:
              'المذكور هنا هو صرف العذاب فقط، فناسبه وصف «الفوز المبين» أي الظاهر البيّن.',
            scholarlyAnalysisEn: 'Mentions deliverance from punishment alone → "Al-Fawz al-Mubin."',
          },
          right: {
            surahNumber: 9,
            ayahNumber: 72,
            referenceAr: 'سورة التوبة · الآية ٧٢ (المرتبة ٣: الذروة)',
            referenceEn: 'Surah At-Tawbah 9:72 (Tier 3: Pinnacle)',
            arabicText:
              'وَعَدَ اللَّهُ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا وَمَسَاكِنَ طَيِّبَةً فِي جَنَّاتِ عَدْنٍ ۚ وَرِضْوَانٌ مِّنَ اللَّهِ أَكْبَرُ ۚ ذَٰلِكَ هُوَ الْفَوْزُ الْعَظِيمُ',
            translationEn:
              'Allah has promised the believing men and women gardens beneath which rivers flow, wherein they abide eternally, and pleasant dwellings in gardens of perpetual residence; but approval from Allah is greater. It is that which is the great attainment.',
            focusPhrasesAr: ['خَالِدِينَ فِيهَا', 'وَرِضْوَانٌ مِّنَ اللَّهِ أَكْبَرُ', 'هُوَ الْفَوْزُ الْعَظِيمُ'],
            scholarlyAnalysisAr:
              'اجتمعت الجنات والخلود والمساكن الطيبة ورضوان الله الأكبر، فجاءت الذروة «ذلك هو الفوز العظيم» بضمير الفصل «هو».',
            scholarlyAnalysisEn: 'Eternity + dwellings + Divine Pleasure → "Huwa al-Fawz al-Azim."',
          },
          ruleAr:
            'قاعدة التناسب بين الوصف والموصوف: لا تتساوى الأوصاف في القرآن اعتباطاً؛ كل مرتبة من النعيم يُخصَّص لها وصفها الدقيق في السياق.',
          ruleEn:
            'Every tier of description scales with mathematical fidelity to the blessing enumerated in the verse.',
        },
        verses: [
          {
            surahNumber: 85,
            ayahNumber: 11,
            referenceAr: 'سورة البروج · الآية ١١ (المرتبة ٢: دخول الجنات)',
            referenceEn: 'Surah Al-Buruj 85:11 (Tier 2: Gardens)',
            arabicText:
              'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَهُمْ جَنَّاتٌ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ ۚ ذَٰلِكَ الْفَوْزُ الْكَبِيرُ',
            translationEn:
              'Indeed, those who have believed and done righteous deeds will have gardens beneath which rivers flow. That is the great attainment.',
            focusPhrasesAr: ['جَنَّاتٌ تَجْرِي', 'الْفَوْزُ الْكَبِيرُ'],
            scholarlyAnalysisAr:
              'المرتبة الوسطى بين صرف العذاب وبين ذكر الخلود والرضوان الأكبر؛ فجاء الوصف «الفوز الكبير».',
            scholarlyAnalysisEn: 'Middle tier naming gardens without detailing eternity or Ridwan → "Al-Fawz al-Kabir."',
          },
        ],
      },
      {
        id: 'iskafi-ch3-hearing-sight',
        order: 3,
        titleAr: 'المبحث الثالث: قاعدة إفراد «السمع» وتقديمه مطّرداً على جمع «الأبصار» و«الأفئدة»',
        titleEn: 'Section 3: Singular "Hearing" Consistently Preceding Plural "Sights" & "Hearts"',
        paragraphsAr: [
          'في استقراء مدهش يطّرد في القرآن كله (النحل: ٧٨، السجدة: ٩، المؤمنون: ٧٨، الملك: ٢٣، الأحقاف: ٢٦، الإسراء: ٣٦)، نجد قاعدتين ثابتتين لا تنخرمان عند ذكر نشأة الحواس والإدراك:\n١) تقديم «السمع» دائماً على «البصر»، وتقديمهما معاً على «الفؤاد».\n٢) إفراد لفظ «السمع» دائماً مع جمع «الأبصار» و«الأفئدة»!',
          'وقد علّل علماء اللغة والتفسير (كالرازي وابن عاشور وأبي السعود) هذا الإحكام الثنائي بعلل دقيقة: فالسمع في الأصل مصدر يقع على القليل والكثير ولا يختار صاحبه جهةً واحدة ليسمع منها بل يحيط به الصوت من كل الجهات، وهو أول حاسة تعمل في الجنين داخل الرحم ويظل يقظاً حتى في النوم؛ بينما «الأبصار» تتعدد بتعدد المرئيات وتتجه إلى زاوية محددة وتعمل بعد الولادة؛ و«الأفئدة» تتفاوت في درجات العقل والإدراك وهي الثمرة النهائية لما ينقله السمع والبصر.',
        ],
        paragraphsEn: [
          'Across every verse enumerating the faculties of perception (16:78, 32:9, 23:78, 67:23, 46:26, 17:36), two laws hold without exception: Hearing always precedes Sight (and both precede the Heart/Intellect), and Hearing stays grammatically singular (as-Sam’) while Sight and Heart appear in the plural (al-Absar, al-Af’idah)—harmonizing Arabic morphology with fetal neurodevelopment.',
        ],
        verses: [
          {
            surahNumber: 16,
            ayahNumber: 78,
            referenceAr: 'سورة النحل · الآية ٧٨',
            referenceEn: 'Surah An-Nahl 16:78',
            arabicText:
              'وَاللَّهُ أَخْرَجَكُم مِّن بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ لَعَلَّكُمْ تَشْكُرُونَ',
            translationEn:
              'And Allah has extracted you from the wombs of your mothers not knowing a thing, and He made for you hearing and vision and hearts that perhaps you would be grateful.',
            focusPhrasesAr: ['السَّمْعَ', 'وَالْأَبْصَارَ', 'وَالْأَفْئِدَةَ'],
            scholarlyAnalysisAr:
              'توافق تام بين التدرج اللغوي (إفراد السمع وجمع الأبصار والأفئدة) والتدرج التكويني لنضج حاسة السمع في الجنين قبل البصر ثم الإدراك العقلي.',
            scholarlyAnalysisEn:
              'Exact alignment of grammatical number and sequence with human sensory maturation.',
          },
        ],
      },
      {
        id: 'iskafi-ch4-musa-scenes',
        order: 4,
        titleAr: 'المبحث الرابع: هندسة توزيع المشاهد في القصة الواحدة (قصة موسى عليه السلام نموذجاً)',
        titleEn: 'Section 4: Architectural Scene Distribution Across Surahs (Prophet Musa’s Story)',
        paragraphsAr: [
          'قد يتساءل القارئ: لماذا تكرّرت قصة سيدنا موسى عليه السلام في أكثر من ثلاثين سورة؟ يجيب علماء المتشابه والمناسبات (كابن الزبير والبقاعي ودراز) ببيان هندسة التوزيع القصصي: لم تتكرر القصة قط بنسخة واحدة، بل تُصمّم كل سورة «مشاهد خاصة» وتبرز «زاوية درامية» تطابق غرضها الأوحد:',
          '• في سورة «طه» (الآيات ٩–٢٤): المقصد هو التسلية والتأنيس للنبي ﷺ ﴿مَا أَنزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَىٰ﴾؛ لذلك يبدأ المشهد بمناجاة دافئة في الوادي المقدس وسؤال رقيق ﴿وَمَا تِلْكَ بِيَمِينِكَ يَا مُوسَىٰ﴾ يبسط فيه الله لموسى ليطمئن قلبه قبل التكليف!\n• في سورة «الشعراء» (الآيات ١٠–٦٨): المقصد هو الحجاج القوي مع المكذبين؛ فتدخل القصة فوراً في المواجهة الفكرية المباشرة مع فرعون ﴿قَالَ فِرْعَوْنُ وَمَا رَبُّ الْعَالَمِينَ﴾ دون التوقف عند طفولة موسى!\n• في سورة «القصص» (الآيات ٧–٢٨): المقصد هو إظهار رعاية الله الخفية للمستضعفين؛ فتفرد السورة مساحتها الكاملة لطفولة موسى والتابوت وأمّه وأخته وخروجه إلى مدين وزواجه هناك!\n• في سورة «غافر» (الآيات ٢٣–٤٥): المقصد هو كشف بطلان جدال الكفار وإقامة الحجة عليهم؛ فتتفرد السورة بمشهد «مؤمن آل فرعون» وهو يدافع عن موسى بمنطق عقلي مذهل داخل قصر فرعون نفسه!',
        ],
        paragraphsEn: [
          'Rather than repeating Prophet Musa’s biography identically, every Surah extracts a bespoke theatrical angle serving its own thesis: Ta-Ha (20:17) emphasizes tender divine reassurance before mission; Ash-Shu’ara (26:23) dives straight into ideological confrontation with Pharaoh; Al-Qasas focuses on hidden providence from infancy to Madyan; and Ghafir (40:28) uniquely spotlights the Believing Man of Pharaoh’s court debating tyranny from within.',
        ],
        verses: [
          {
            surahNumber: 20,
            ayahNumber: 17,
            referenceAr: 'سورة طه · الآية ١٧ (زاوية التأنيس والتكليف)',
            referenceEn: 'Surah Ta-Ha 20:17 (Reassurance & Mission)',
            arabicText: 'وَمَا تِلْكَ بِيَمِينِكَ يَا مُوسَىٰ',
            translationEn: 'And what is that in your right hand, O Moses?',
            focusPhrasesAr: ['وَمَا تِلْكَ بِيَمِينِكَ يَا مُوسَىٰ'],
            scholarlyAnalysisAr:
              'سؤال استئناسٍ لطيف يناسب افتتاح سورة طه بالتخفيف عن قلب النبي ﷺ ﴿ما أنزلنا عليك القرآن لتشقى﴾.',
            scholarlyAnalysisEn: 'Gentle reassuring question matching Ta-Ha’s opening theme of solace.',
          },
          {
            surahNumber: 26,
            ayahNumber: 23,
            referenceAr: 'سورة الشعراء · الآية ٢٣ (زاوية المحاججة)',
            referenceEn: 'Surah Ash-Shu’ara 26:23 (Direct Debate)',
            arabicText: 'قَالَ فِرْعَوْنُ وَمَا رَبُّ الْعَالَمِينَ',
            translationEn: 'Said Pharaoh, "And what is the Lord of the worlds?"',
            focusPhrasesAr: ['وَمَا رَبُّ الْعَالَمِينَ'],
            scholarlyAnalysisAr:
              'تدخل سورة الشعراء مباشرة إلى صلب المواجهة الفكرية مع الطغيان والبرهان على الربوبية.',
            scholarlyAnalysisEn: 'Launches straight into intellectual confrontation with Pharaoh.',
          },
          {
            surahNumber: 40,
            ayahNumber: 28,
            referenceAr: 'سورة غافر · الآية ٢٨ (زاوية مؤمن آل فرعون)',
            referenceEn: 'Surah Ghafir 40:28 (Voice of Reason Inside the Palace)',
            arabicText:
              'وَقَالَ رَجُلٌ مُّؤْمِنٌ مِّنْ آلِ فِرْعَوْنَ يَكْتُمُ إِيمَانَهُ أَتَقْتُلُونَ رَجُلًا أَن يَقُولَ رَبِّيَ اللَّهُ',
            translationEn:
              'And a believing man from the family of Pharaoh who concealed his faith said, "Do you kill a man merely because he says, ‘My Lord is Allah’?"',
            focusPhrasesAr: ['أَتَقْتُلُونَ رَجُلًا أَن يَقُولَ رَبِّيَ اللَّهُ'],
            scholarlyAnalysisAr:
              'تنفرد سورة غافر بهذا المشهد العقلي الفريد لخدمة محورها في دحض الجدال في آيات الله.',
            scholarlyAnalysisEn: 'Unique to Ghafir, serving its core theme of exposing false disputation.',
          },
        ],
      },
    ],
    establishedLawsAr: [
      'القانون الأول (انتفاء التكرار الآلي): لا يوجد تكرار عبثي في القرآن؛ كل موضع متشابه يختلف لعلّة سياقية ومقصدية دقيقة.',
      'القانون الثاني (المعايرة اللفظية): تتدرج الأوصاف القرآنية (كالفوز المبين والكبير والعظيم) بحسب حجم المذكور في الآية نفسها.',
      'القانون الثالث (الاطّراد المحكم): إفراد «السمع» وتقديمه على جمع «الأبصار» و«الأفئدة» قانون مطّرد بلا استثناء في مواضع نشأة الحواس.',
      'القانون الرابع (تفصيل المشهد على قدر السورة): القصة الواحدة تُنتقى مشاهدها وألفاظها لتخدم الغرض الأوحد للسورة المستضيفة.',
    ],
    establishedLawsEn: [
      'Law 1 (Zero Mechanical Repetition): Parallel passages vary deliberately to serve immediate and Surah-wide goals.',
      'Law 2 (Exact Lexical Calibration): Adjectives scale strictly to the content enumerated in each verse.',
      'Law 3 (Consistent Patterning): Singular Hearing preceding plural Sights and Hearts holds across all creation-of-senses passages.',
      'Law 4 (Bespoke Narrative Framing): Recurring stories spotlight unique scenes tailored to each host Surah.',
    ],
    azharGuardrailAr:
      'توجيه المتشابه اللفظي علمٌ منضبط يقوم على استقراء مواضع المصحف ومراجعة كلام أئمة التوجيه كالإسكافي وابن الزبير والكرماني والسامرائي، دون تكلّف ما لا يحتمله اللسان العربي.',
    azharGuardrailEn:
      'Interpreting verbal parallels requires full Mushaf induction and grounding in classical masters like al-Iskafi and Ibn al-Zubayr.',
    bibliographyAr: [
      'الإمام الخطيب الإسكافي (ت ٤٢٠ هـ)، درة التنزيل وغرة التأويل في بيان الآيات المتشابهات.',
      'الإمام ابن الزبير الغرناطي (ت ٧٠٨ هـ)، ملاك التأويل في توجيه المتشابه اللفظي من آي التنزيل.',
      'الإمام برهان الدين الكرماني (ت ٥٠٥ هـ)، أسرار التكرار في القرآن (البرهان في توجيه متشابه القرآن).',
    ],
    bibliographyEn: [
      'Imam al-Khatib al-Iskafi, Durrat at-Tanzil wa Ghurrat at-Ta’wil.',
      'Imam Ibn al-Zubayr al-Gharnati, Malak at-Ta’wil.',
      'Imam al-Kirmani, Asrar at-Tikrar fi al-Quran.',
    ],
    keywords: [
      'درة التنزيل',
      'الخطيب الإسكافي',
      'ملاك التأويل',
      'ابن الزبير الغرناطي',
      'المتشابه اللفظي',
      'الفوز المبين',
      'الفوز الكبير',
      'الفوز العظيم',
      'السمع والأبصار',
      'قصة موسى',
    ],
  },

  // =========================================================================
  // TREATISE 5: ABU HILAL AL-ASKARI, AL-RAGHIB & AL-SAMARRAI — LEXICAL PRECISION
  // =========================================================================
  {
    id: 'treatise-askari-raghib-furuq',
    order: 5,
    volumeLabelAr: 'المجلد المرجعي الخامس · الفروق اللغوية ودقة المفردة القرآنية',
    volumeLabelEn: 'Reference Monograph V · Lexical Precision & Semantic Distinctions',
    titleAr: 'الفروق اللغوية المحكمة في القرآن الكريم (انتفاء الترادف المجاني)',
    titleEn: 'Quranic Lexical Precision: Why No Two Seeming Synonyms Are Interchangeable',
    subtitleAr:
      'مبحث شامل موثّق من «الفروق اللغوية» لأبي هلال العسكري، و«المفردات في غريب القرآن» للراغب الأصفهاني، و«التعبير القرآني» للدكتور فاضل السامرائي — مع الأمانة العلمية في ذكر الاستثناءات السياقية',
    subtitleEn:
      'Synthesized from Abu Hilal al-Askari’s Al-Furuq al-Lughawiyyah, al-Raghib al-Isfahani’s Al-Mufradat, and Dr. Fadel al-Samarrai’s At-Ta’bir al-Qur’ani—including honest scholarly analysis of contextual exceptions',
    bookProvenance: {
      bookTitleAr: 'الفروق اللغوية · المفردات في غريب القرآن · التعبير القرآني',
      bookTitleEn: 'Al-Furuq al-Lughawiyyah · Al-Mufradat fi Gharib al-Quran · At-Ta’bir al-Qur’ani',
      authorAr: 'أبو هلال العسكري (ت ٣٩٥ هـ) · الراغب الأصفهاني (ت ٥٠٢ هـ) · أ.د. فاضل صالح السامرائي',
      authorEn: 'Abu Hilal al-Askari (d. 395 AH) · al-Raghib al-Isfahani (d. 502 AH) · Prof. Fadel al-Samarrai',
      eraAr: 'من القرن الرابع الهجري إلى الدرس البياني المعاصر',
      eraEn: '4th Century AH Classical Lexicography through Contemporary Rhetoric',
      disciplineAr: 'علم الفروق اللغوية وفقه المفردة القرآنية',
      disciplineEn: 'Arabic Semantic Differentiation & Quranic Lexicography',
      editionRefAr: 'الفروق اللغوية — دار العلم والثقافة بالقاهرة؛ المفردات — تحقيق صفوان عدنان داوودي (دار القلم)؛ التعبير القرآني — دار عمار',
      editionRefEn: 'Al-Furuq (Cairo critical ed.); Al-Mufradat (ed. S. Dawudi, Dar al-Qalam); At-Ta’bir al-Qur’ani',
      bookMethodologyAr:
        'يقرّر أبو هلال العسكري في «الفروق اللغوية» والراغب في «المفردات» أن لكل جذر لغوي معنىً أصلياً دقيقاً وظلالاً دلاليةً تميّزه عن قريبه؛ فإذا استعمل القرآن كلمة بدل أخرى لم يكن ذلك ترادفاً مجانياً بل اختياراً هندسياً مقصوداً، مع وجوب الأمانة العلمية في رصد كل الاستثناءات وبيان سرّها.',
      bookMethodologyEn:
        'Establishes that every Arabic root carries distinct semantic shading—making Quranic word choice laser-precise while maintaining full scholarly honesty about every single contextual exception.',
    },
    executiveSummaryAr:
      'من أظهر وجوه الإحكام القرآني أن الكلمات التي يظنها الناس «مترادفةً» في الكلام اليومي — مثل السنة والعام، الغيث والمطر، الريح والرياح، الصدر والقلب والفؤاد، الرؤيا والأحلام، العباد والعبيد — تتمايز في القرآن الكريم تمايزاً دقيقاً محكماً كشفته أمهات كتب الفروق اللغوية والمفردات. وفي هذا المجلد نعرض أبرز القوانين اللفظية الموثّقة بشواهدها القرآنية الكاملة، مع الالتزام الصارم بالأمانة العلمية في ذكر الاستثناءات السياقية حتى لا يُقال في كتاب الله إلا الحق المحقق.',
    executiveSummaryEn:
      'Words treated as loose synonyms in everyday speech—Sanah/Am, Ghayth/Matar, Rih/Riyah, Sadr/Qalb/Fuad, Ru’ya/Ahlam, Ibad/Abid—function with surgical precision in the Quran, documented here alongside every single contextual exception.',
    chapters: [
      {
        id: 'furuq-ch1-sanah-am',
        order: 1,
        titleAr: 'المبحث الأول: الفرق المحكم بين «السَّنَة» و«العَام» في القرآن الكريم',
        titleEn: 'Section 1: Exact Distinction Between "Sanah" (Hardship Year) & "Am" (Relief Year)',
        paragraphsAr: [
          'أثبت الراغب الأصفهاني في «المفردات» وأبو هلال العسكري في «الفروق» أن «السَّنَة» في الاستعمال القرآني تُستعمل غالباً عند إرادة الشدة والجدب والمكابدة وحساب المدد الطويلة الشاقة (ولذا سميت الأرض المجدبة «سَنَة»)، بينما يُستعمل «العَام» عند إرادة الرخاء والغوث والخصب والنعمة أو استثناء فترة من الشدة.',
          'وتبلغ هذه الهندسة اللفظية ذروتها في آيتين مشهورتين لا يمكن معهما إنكار القصد الدقيق: الأولى في قصة نوح عليه السلام (العنكبوت: ١٤) ﴿فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا﴾؛ فقد عبّر عن مدة الدعوة الشاقة بـ«سنة» وعن المدة المستثناة بـ«عام»! والثانية في رؤيا ملك مصر في سورة يوسف (٤٧–٤٩)، حيث سمّى سنوات العمل الشاق والجدب السبع «سنين»، فلما جاءت سنة الفرج والغيث والرخاء بدّل اللفظ فوراً إلى «عام»: ﴿ثُمَّ يَأْتِي مِن بَعْدِ ذَٰلِكَ عَامٌ فِيهِ يُغَاثُ النَّاسُ وَفِيهِ يَعْصِرُونَ﴾!',
        ],
        paragraphsEn: [
          'Al-Raghib and al-Askari document how "Sanah" consistently evokes hardship, drought, or arduous toil, whereas "Am" signals ease, fertility, and relief—vividly demonstrated in Prophet Nuh’s 950 years (29:14) and Surah Yusuf’s shift from seven "Sinin" of labor/drought (12:47–48) to the single "Am" of rain and harvest relief (12:49).',
        ],
        comparison: {
          headingAr: 'برهان التمايز المحكم بين «السنة» و«العام» في العنكبوت ويوسف',
          headingEn: 'Verified Contrast: "Sanah" vs. "Am" in Al-Ankabut & Yusuf',
          left: {
            surahNumber: 29,
            ayahNumber: 14,
            referenceAr: 'سورة العنكبوت · الآية ١٤',
            referenceEn: 'Surah Al-Ankabut 29:14',
            arabicText:
              'وَلَقَدْ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا فَأَخَذَهُمُ الطُّوفَانُ وَهُمْ ظَالِمُونَ',
            translationEn:
              'And We certainly sent Noah to his people, and he remained among them a thousand years (Sanah) minus fifty years (Am), and the flood seized them while they were wrongdoers.',
            focusPhrasesAr: ['أَلْفَ سَنَةٍ', 'خَمْسِينَ عَامًا'],
            scholarlyAnalysisAr:
              'الجمع بين اللفظين في جملة واحدة يقطع بانتفاء الترادف المجاني: السنوات الطوال من المكابدة وُصفت بـ«سنة»، والمستثنى المرفوع من العناء بـ«عام».',
            scholarlyAnalysisEn:
              'Using both words in the very same clause proves deliberate semantic differentiation.',
          },
          right: {
            surahNumber: 12,
            ayahNumber: 49,
            referenceAr: 'سورة يوسف · الآية ٤٩ (بعد ٤٧–٤٨)',
            referenceEn: 'Surah Yusuf 12:49 (Following 12:47–48)',
            arabicText: 'ثُمَّ يَأْتِي مِن بَعْدِ ذَٰلِكَ عَامٌ فِيهِ يُغَاثُ النَّاسُ وَفِيهِ يَعْصِرُونَ',
            translationEn:
              'Then will come after that a year (Am) in which the people will be given rain and in which they will press [olives and grapes].',
            focusPhrasesAr: ['عَامٌ فِيهِ يُغَاثُ النَّاسُ'],
            scholarlyAnalysisAr:
              'بعد ذكر «سبع سنين دأباً» و«سبع شداد» في الآيتين ٤٧–٤٨، انقلب اللفظ فور مجيء الغيث والرخاء إلى «عام».',
            scholarlyAnalysisEn:
              'Immediately after calling the arduous/famine years "Sinin" (12:47–48), the verse switches to "Am" for the year of rain and abundance.',
          },
          ruleAr:
            'قاعدة العسكري والراغب في السنة والعام: تُؤثَر «السنة» للمشقة والجدب، ويُؤثَر «العام» للغوث والخصب والرخاء.',
          ruleEn:
            'Lexical Rule: Sanah emphasizes arduous hardship; Am highlights relief, rain, and abundance.',
        },
      },
      {
        id: 'furuq-ch2-ghayth-matar',
        order: 2,
        titleAr: 'المبحث الثاني: الفرق بين «الغَيْث» و«المَطَر» (مع الأمانة العلمية في استثناء سورة النساء)',
        titleEn: 'Section 2: "Ghayth" (Merciful Rain) vs. "Matar" (With the Exact Contextual Note on 4:102)',
        paragraphsAr: [
          'أحصى علماء البيان استعمال لفظَي «الغيث» و«المطر» في القرآن الكريم فوجدوا قاعدةً غالبةً واضحة: «الغيث» (المشتق من الإغاثة والإنقاذ) لا يرد في المصحف كله إلا في سياق الرحمة والخير وإحياء الأرض بعد القنوط، كما في الشورى (٢٨) ولقمان (٣٤) والحديد (٢٠). أما «المطر» ومشتقاته (أمطرنا، ممطرنا) فيأتي في أغلب مواضعه في سياق العذاب أو العقوبة أو إنذار المكذبين (مثل الأعراف: ٨٤، الفرقان: ٤٠، الأحقاف: ٢٤).',
          'وهنا تقتضي الأمانة العلمية الصارمة (التي حذّر العلماء من التفريط فيها) ذكر الموضع الوحيد الذي ورد فيه لفظ «المطر» في غير سياق العذاب، وهو آية صلاة الخوف في سورة النساء (١٠٢): ﴿وَلَا جُنَاحَ عَلَيْكُمْ إِن كَانَ بِكُمْ أَذًى مِّن مَّطَرٍ﴾! وتأمّل روعة الإحكام حتى في هذا الاستثناء الوحيد: فلم يأتِ المطر هنا في مقام الامتنان بالرحمة بل في مقام «الأذى والمشقة» التي تبلّ السلاح وتعيق المقاتل؛ فصحّت القاعدة الدقيقة: الغيث للرحمة الخالصة أبداً، والمطر للعذاب أو الأذى والمشقة!',
        ],
        paragraphsEn: [
          '"Ghayth" (from rescue/relief) appears exclusively in contexts of pure mercy and revival (e.g., 42:28), whereas "Matar" dominates contexts of punishment (e.g., 7:84). Crucially, scholarly honesty requires citing the single non-punishment occurrence in An-Nisa 4:102—"if there is harm/hardship upon you from rain (Matar)"—where even the sole exception pairs Matar explicitly with physical hardship ("adha"), confirming the precision of the rule.',
        ],
        comparison: {
          headingAr: 'المقارنة الموثّقة بين «الغيث» (الشورى ٢٨) و«المطر» (الأعراف ٨٤) مع استثناء النساء ١٠٢',
          headingEn: 'Ghayth (42:28) vs. Matar (7:84), Plus the Honest Exception Note (4:102)',
          left: {
            surahNumber: 42,
            ayahNumber: 28,
            referenceAr: 'سورة الشورى · الآية ٢٨ (الغيث للرحمة)',
            referenceEn: 'Surah Ash-Shura 42:28 (Ghayth = Mercy)',
            arabicText:
              'وَهُوَ الَّذِي يُنَزِّلُ الْغَيْثَ مِن بَعْدِ مَا قَنَطُوا وَيَنشُرُ رَحْمَتَهُ ۚ وَهُوَ الْوَلِيُّ الْحَمِيدُ',
            translationEn:
              'And it is He who sends down the rain (Ghayth) after they had despaired and spreads His mercy.',
            focusPhrasesAr: ['الْغَيْثَ', 'وَيَنشُرُ رَحْمَتَهُ'],
            scholarlyAnalysisAr:
              'اقترن الغيث بنشر الرحمة وإزالة القنوط؛ وهكذا في كل مواضعه بالقرآن دون استثناء.',
            scholarlyAnalysisEn: 'Ghayth always pairs with relief and divine mercy without exception.',
          },
          right: {
            surahNumber: 7,
            ayahNumber: 84,
            referenceAr: 'سورة الأعراف · الآية ٨٤ (المطر للعذاب)',
            referenceEn: 'Surah Al-A’raf 7:84 (Matar = Retribution)',
            arabicText: 'وَأَمْطَرْنَا عَلَيْهِم مَّطَرًا ۖ فَانظُرْ كَيْفَ كَانَ عَاقِبَةُ الْمُجْرِمِينَ',
            translationEn:
              'And We rained upon them a rain [of stones]. Then see how was the end of the criminals.',
            focusPhrasesAr: ['وَأَمْطَرْنَا عَلَيْهِم مَّطَرًا'],
            scholarlyAnalysisAr:
              'جاء «المطر» في سياق عقوبة قوم لوط؛ وفي الموضع الفقهي الوحيد بالنساء ١٠٢ جاء مقترناً بلفظ «أذىً من مطر».',
            scholarlyAnalysisEn: 'Matar signals retribution here; even its lone legal mention (4:102) specifies "harm from rain."',
          },
          ruleAr:
            'قاعدة الأمانة في الفروق: لا نخفي الاستثناءات، بل نبيّنها فتزيد الإحكام وضوحاً: فالنساء ١٠٢ ربطت «المطر» بالأذى لا بالرحمة المحضة.',
          ruleEn:
            'Honest Scholarly Rule: Examining An-Nisa 4:102 ("harm from Matar") actually sharpens the semantic distinction rather than weakening it.',
        },
        verses: [
          {
            surahNumber: 4,
            ayahNumber: 102,
            referenceAr: 'سورة النساء · الآية ١٠٢ (الموضع الفقهي المستثنى)',
            referenceEn: 'Surah An-Nisa 4:102 (Contextual Nuance)',
            arabicText:
              'وَلَا جُنَاحَ عَلَيْكُمْ إِن كَانَ بِكُمْ أَذًى مِّن مَّطَرٍ أَوْ كُنتُم مَّرْضَىٰ أَن تَضَعُوا أَسْلِحَتَكُمْ',
            translationEn:
              'And there is no blame upon you if you are troubled by rain or are ill for putting down your arms...',
            focusPhrasesAr: ['أَذًى مِّن مَّطَرٍ'],
            scholarlyAnalysisAr:
              'حتى في غير العذاب، اختار القرآن لفظ «مطر» حين كان السياق سياق «أذى» ومشقة لا سياق إغاثة وغيث!',
            scholarlyAnalysisEn:
              'Even outside punishment, Matar is specifically selected because the verse speaks of trouble/hardship ("adha").',
          },
        ],
      },
      {
        id: 'furuq-ch3-rih-riyah',
        order: 3,
        titleAr: 'المبحث الثالث: «الرِّيَاح» بالجمع للرحمة و«الرِّيح» بالإفراد للعذاب (وسرّ استثناء سورة يونس ٢٢)',
        titleEn: 'Section 3: Plural "Riyah" (Mercy) vs. Singular "Rih" (Destruction) & Yunus 10:22',
        paragraphsAr: [
          'أورد ابن أبي حاتم والسيوطي في «الإتقان» والراغب في «المفردات» أثراً وقاعدةً بيانيةً بديعة: أن «الرياح» بصيغة الجمع تأتي في القرآن للرحمة والبشارة وتلقيح السحب وسوق الغيث (الحجر: ٢٢، الأعراف: ٥٧، الفرقان: ٤٨، الروم: ٤٦)، لأن رياح الرحمة تتعدد جهاتها وتتلطف وتلتقي فتسوق السحاب؛ بينما «الريح» بصيغة الإفراد تأتي في سياق العذاب والهلاك والشدة (الذاريات: ٤١، الحاقة: ٦، القمر: ١٩، فصلت: ١٦)، لأنها تهبّ من جهة واحدة متسلّطة مدمّرة.',
          'وقد ورد استثناء واحد بديع في سورة يونس (٢٢) ذكره العلماء وبيّنوا سرّه البلاغي الفائق: ﴿وَجَرَيْنَ بِهِم بِرِيحٍ طَيِّبَةٍ وَفَرِحُوا بِهَا جَاءَتْهَا رِيحٌ عَاصِفٌ﴾! فلماذا أفردت «بريح طيبة» مع أنها خير؟ لعلتين محكمتين: الأولى أن السفينة الشراعية إنما تجري بريح واحدة متجهة في اتجاه سيرها لا برياح متعارضة، والثانية المقابلة والمشاكلة مع قوله عقبها مباشرة «جاءتها ريح عاصف»، فتقيدت الأولى بوصف «طيبة» لتتميّز!',
        ],
        paragraphsEn: [
          'Plural "Riyah" denotes gentle, multi-directional winds of mercy and cloud-fertilization (15:22), whereas singular "Rih" denotes focused, destructive gales of punishment (51:41). In the lone exception—Yunus 10:22 ("by a good wind [Rih tayyibah]")—the singular is both nautically exact (a sailing ship needs one steady directional wind, not conflicting winds) and rhetorically paired with the immediately following "stormy wind" (Rih asif).',
        ],
        comparison: {
          headingAr: 'المقارنة الموثّقة بين «الرياح» بالجمع (الحجر ٢٢) و«الريح» بالإفراد (الذاريات ٤١)',
          headingEn: 'Plural Riyah (15:22) vs. Singular Rih (51:41)',
          left: {
            surahNumber: 15,
            ayahNumber: 22,
            referenceAr: 'سورة الحجر · الآية ٢٢ (جمع للرحمة واللقاح)',
            referenceEn: 'Surah Al-Hijr 15:22 (Plural = Blessing)',
            arabicText: 'وَأَرْسَلْنَا الرِّيَاحَ لَوَاقِحَ فَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً فَأَسْقَيْنَاكُمُوهُ',
            translationEn:
              'And We have sent the fertilizing winds (Riyah) and sent down water from the sky and given you drink from it.',
            focusPhrasesAr: ['الرِّيَاحَ لَوَاقِحَ'],
            scholarlyAnalysisAr:
              'الرياح المتعددة المتعاونة تسوق السحب وتلقحها وتنقل حبوب اللقاح برحمة وتوازن.',
            scholarlyAnalysisEn: 'Plural winds cooperate harmoniously in rain formation and pollination.',
          },
          right: {
            surahNumber: 51,
            ayahNumber: 41,
            referenceAr: 'سورة الذاريات · الآية ٤١ (إفراد للهلاك)',
            referenceEn: 'Surah Adh-Dhariyat 51:41 (Singular = Destruction)',
            arabicText: 'وَفِي عَادٍ إِذْ أَرْسَلْنَا عَلَيْهِمُ الرِّيحَ الْعَقِيمَ',
            translationEn: 'And in Aad [was a sign], when We sent against them the barren wind (Rih).',
            focusPhrasesAr: ['الرِّيحَ الْعَقِيمَ'],
            scholarlyAnalysisAr:
              'الريح العقيم المفردة: تيار واحد مدمر لا يحمل مطراً ولا خيراً ولا يذر شيئاً أتى عليه إلا جعله كالرميم.',
            scholarlyAnalysisEn: 'Singular barren gale carrying destruction without rain or fertility.',
          },
          ruleAr:
            'قاعدة السيوطي والسامرائي في الريح والرياح: الجمع للرحمة والتلقيح، والإفراد للشدة والعذاب، واستثناء «بريح طيبة» في يونس ٢٢ مقصود لصورة السفينة الشراعية والمقابلة الفورية.',
          ruleEn:
            'Plural Riyah signals mercy; singular Rih signals calamity—with Yunus 10:22 uniquely fitting sailing physics and immediate antithesis.',
        },
      },
      {
        id: 'furuq-ch4-inner-and-ibad',
        order: 4,
        titleAr: 'المبحث الرابع: هندسة ألفاظ النفس والعبودية (الصدر والقلب والفؤاد · الرؤيا والأحلام · العباد والعبيد)',
        titleEn: 'Section 4: Inner Faculties (Sadr/Qalb/Fuad), Dreams (Ru’ya/Ahlam) & Servants (Ibad/Abid)',
        paragraphsAr: [
          'يكشف الراغب الأصفهاني في «المفردات» ود. فاضل السامرائي في «التعبير القرآني» عن طبقات لغوية فائقة الدقة في وصف باطن الإنسان:\n١) الصدر والقلب والفؤاد: «الصدر» هو الوعاء الظاهر الواسع الذي تدخله الوساوس والضيق والانشراح (الناس: ٥ ﴿يُوَسْوِسُ فِي صُدُورِ النَّاسِ﴾)؛ و«القلب» هو الجوهر الداخلي المستقر داخل الصدر وموطن الإيمان والعقل والتقلب (الحج: ٤٦ ﴿تَعْمَى الْقُلُوبُ الَّتِي فِي الصُّدُورِ﴾)؛ و«الفؤاد» مشتق من «فَأَدَ اللحمَ» أي شواه وأوقده، فيُستعمل عند اشتداد الانفعال والتوقد والألم العاطفي، وتأمّل جمعهما في آية واحدة بقصة أم موسى (القصص: ١٠): ﴿وَأَصْبَحَ فُؤَادُ أُمِّ مُوسَىٰ فَارِغًا ۖ إِن كَادَتْ لَتُبْدِي بِهِ لَوْلَا أَن رَّبَطْنَا عَلَىٰ قَلْبِهَا﴾! فعند اشتداد الروع والتوقد قال «فؤاد»، وعند السكينة والربط والثبات قال «قلبها»!',
          '٢) الرؤيا والأحلام: «الرؤيا» في القرآن دائماً صادقة محقّقة (رؤيا يوسف، رؤيا الملك، رؤيا إبراهيم، رؤيا النبي ﷺ بالفتح)، بينما «الأحلام» تأتي في مقام التخليط والوهم (يوسف: ٤٤ ﴿قَالُوا أَضْغَاثُ أَحْلَامٍ﴾)؛ فتأمل كيف سمّى الملك ما رآه «رؤياي» فأراد الملأ تشتيتها وتهوينها فبدّلوا اللفظ إلى «أضغاث أحلام»!',
          '٣) العباد والعبيد: «العباد» تُستعمل في سياق الرحمة والتشريف والطاعة والعموم (الفرقان: ٦٣ ﴿وَعِبَادُ الرَّحْمَٰنِ﴾، الزمر: ٥٣ ﴿يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا﴾)، أما «العبيد» فلم ترد في المصحف كله إلا في خمسة مواضع محصورة تماماً (آل عمران: ١٨٢، الأنفال: ٥١، الحج: ١٠، فصلت: ٤٦، ق: ٢٩) وكلها في سياق واحد فقط هو نفي الظلم المطلق عن الله ﴿وَمَا رَبُّكَ بِظَلَّامٍ لِّلْعَبِيدِ﴾ — أي حتى مع أقصى معاني المملوكية والقهر، لا يظلم الله مثقال ذرة!',
        ],
        paragraphsEn: [
          'The Quran distinguishes three nested inner layers: Sadr (outer chest receiving whispers, 114:5), Qalb (inner heart of faith and steadiness, 22:46), and Fuad (ardent, blazing emotional core)—seen side by side in Al-Qasas 28:10 where Moses’ mother’s overwhelmed "Fuad" becomes empty until Allah steadies her "Qalb." Likewise, "Ru’ya" marks true visions while "Ahlam" marks muddled dreams (12:43–44), and "Abid" appears strictly five times in the entire Quran—solely to negate Divine injustice (e.g., 3:182).',
        ],
        verses: [
          {
            surahNumber: 28,
            ayahNumber: 10,
            referenceAr: 'سورة القصص · الآية ١٠ (الجمع بين الفؤاد والقلب في آية واحدة)',
            referenceEn: 'Surah Al-Qasas 28:10 (Fuad vs. Qalb in One Verse)',
            arabicText:
              'وَأَصْبَحَ فُؤَادُ أُمِّ مُوسَىٰ فَارِغًا ۖ إِن كَادَتْ لَتُبْدِي بِهِ لَوْلَا أَن رَّبَطْنَا عَلَىٰ قَلْبِهَا لِتَكُونَ مِنَ الْمُؤْمِنِينَ',
            translationEn:
              'And the heart (Fuad) of Moses’ mother became empty. She was about to disclose [the matter] had We not bound fast her heart (Qalb) that she would be of the believers.',
            focusPhrasesAr: ['فُؤَادُ أُمِّ مُوسَىٰ', 'رَّبَطْنَا عَلَىٰ قَلْبِهَا'],
            scholarlyAnalysisAr:
              'أبلغ شاهد على انتفاء الترادف: «فؤادها» حال الاشتعال والروع والذهول، و«قلبها» حال الربط والسكينة والثبات.',
            scholarlyAnalysisEn:
              'Pinpoints the emotional fire of Fuad versus the anchored calm of Qalb in a single breath.',
          },
          {
            surahNumber: 12,
            ayahNumber: 43,
            referenceAr: 'سورة يوسف · الآيتان ٤٣–٤٤ (الرؤيا مقابل الأحلام)',
            referenceEn: 'Surah Yusuf 12:43-44 (True Ru’ya vs. Muddled Ahlam)',
            arabicText:
              'يَا أَيُّهَا الْمَلَأُ أَفْتُونِي فِي رُؤْيَايَ إِن كُنتُمْ لِلرُّؤْيَا تَعْبُرُونَ ۝ قَالُوا أَضْغَاثُ أَحْلَامٍ وَمَا نَحْنُ بِتَأْوِيلِ الْأَحْلَامِ بِعَالِمِينَ',
            translationEn:
              '"O eminent ones, explain to me my vision (Ru’ya) if you should interpret visions." They said, "[It is but] a mixture of false dreams (Ahlam)..."',
            focusPhrasesAr: ['فِي رُؤْيَايَ', 'أَضْغَاثُ أَحْلَامٍ'],
            scholarlyAnalysisAr:
              'الملك استشعر صدقها فسماها «رؤياي»، والملأ عجزوا عن تعبيرها فصرفوها إلى «أضغاث أحلام».',
            scholarlyAnalysisEn: 'The king senses truth ("Ru’ya"); his baffled courtiers dismiss it as "Ahlam."',
          },
          {
            surahNumber: 3,
            ayahNumber: 182,
            referenceAr: 'سورة آل عمران · الآية ١٨٢ (أحد المواضع الخمسة المحصورة لـ«العبيد»)',
            referenceEn: 'Surah Al-Imran 3:182 (One of Exactly 5 Uses of "Abid")',
            arabicText: 'ذَٰلِكَ بِمَا قَدَّمَتْ أَيْدِيكُمْ وَأَنَّ اللَّهَ لَيْسَ بِظَلَّامٍ لِّلْعَبِيدِ',
            translationEn: 'That is for what your hands have put forth and because Allah is not ever unjust to [His] servants.',
            focusPhrasesAr: ['لَيْسَ بِظَلَّامٍ لِّلْعَبِيدِ'],
            scholarlyAnalysisAr:
              'لم ترد «العبيد» في المصحف إلا في ٥ آيات كلها في نفي الظلم المطلق، بينما «العباد» للتشريف والرحمة (الفرقان ٦٣، الزمر ٥٣).',
            scholarlyAnalysisEn: 'Every one of the 5 occurrences of "Abid" exclusively affirms Allah’s absolute justice.',
          },
        ],
      },
    ],
    establishedLawsAr: [
      'القانون الأول (انتفاء الترادف المجاني): لكل جذر لغوي في القرآن ظله الدلالي الفريد؛ فلا تُستبدل كلمة بأختها دون تغيّر دقيق في المعنى.',
      'القانون الثاني (الاستقراء الكامل والأمانة العلمية): لا تُطلَق قاعدة لفظية قبل تتبّع جميع مواضعها في المصحف وبيان أي استثناء سياقي كالنساء ١٠٢ ويونس ٢٢.',
      'القانون الثالث (التمييز النفسي في الآية الواحدة): اجتماع «الفؤاد» و«القلب» في القصص ١٠، و«السنة» و«العام» في العنكبوت ١٤ يقطع بالقصد الدلالي المحكم.',
      'القانون الرابع (مطابقة الصيغة الصرفية للمعنى): إفراد «الريح» للعذاب وجمع «الرياح» للرحمة يعكس طبيعة الظاهرة نفسها.',
    ],
    establishedLawsEn: [
      'Law 1 (Zero Casual Synonymy): Every root preserves its exact semantic nuance.',
      'Law 2 (Full-Corpus Honesty): Always verify every occurrence and explain contextual exceptions transparently.',
      'Law 3 (Intra-Verse Proof): Pairing related words in one verse (e.g., Fuad & Qalb in 28:10) proves deliberate distinction.',
      'Law 4 (Morphology Matches Reality): Grammatical number (singular vs. plural) mirrors the physical and emotional reality.',
    ],
    azharGuardrailAr:
      'التمييز بين الفروق اللغوية في القرآن يقوم على المعاجم الأصيلة (كالمفردات للراغب والفروق للعسكري) مع الاستقراء الأمين لكل المواضع وعدم التعميم المتسرّع الذي يُغفل الاستثناءات السياقية.',
    azharGuardrailEn:
      'Lexical precision analysis must rely on classical Arabic lexicons and exhaustive Mushaf verification without over-generalizing past exceptions.',
    bibliographyAr: [
      'الإمام أبو هلال العسكري (ت ٣٩٥ هـ)، الفروق اللغوية.',
      'الإمام الراغب الأصفهاني (ت ٥٠٢ هـ)، المفردات في غريب القرآن.',
      'أ.د. فاضل صالح السامرائي، التعبير القرآني، ولمسات بيانية في نصوص من التنزيل.',
      'الإمام جلال الدين السيوطي، الإتقان في علوم القرآن (نوع في الألفاظ والوجوه والنظائر).',
    ],
    bibliographyEn: [
      'Abu Hilal al-Askari, Al-Furuq al-Lughawiyyah.',
      'Al-Raghib al-Isfahani, Al-Mufradat fi Gharib al-Quran.',
      'Prof. Fadel al-Samarrai, At-Ta’bir al-Qur’ani & Lamasat Bayaniyyah.',
      'Imam as-Suyuti, Al-Itqan fi Ulum al-Quran.',
    ],
    keywords: [
      'الفروق اللغوية',
      'أبو هلال العسكري',
      'الراغب الأصفهاني',
      'المفردات',
      'فاضل السامرائي',
      'السنة والعام',
      'الغيث والمطر',
      'الريح والرياح',
      'الفؤاد والقلب',
      'العباد والعبيد',
    ],
  },

  // =========================================================================
  // TREATISE 6: IBN JINNI, AL-ZARKASHI & AL-BAQILLANI — PHONETICS, FAWASIL & NARRATIVE
  // =========================================================================
  {
    id: 'treatise-ibnjinni-zarkashi-phonetics',
    order: 6,
    volumeLabelAr: 'المجلد المرجعي السادس · الإحكام الصوتي والفواصل والبناء القصصي',
    volumeLabelEn: 'Reference Monograph VI · Phonetics, Clause Endings & Narrative Symmetry',
    titleAr: 'هندسة الحرف والإيقاع الصوتي والفواصل وبناء القصة القرآنية',
    titleEn: 'Phonetic Architecture, Verse-Ending Divine Names & Narrative Symmetry',
    subtitleAr:
      'دراسة مرجعية من «الخصائص» للإمام ابن جني، و«البرهان في علوم القرآن» للإمام الزركشي، و«إعجاز القرآن» للقاضي الباقلاني — مع المخطط التفاعلي لهندسة سورة يوسف',
    subtitleEn:
      'Grounded in Ibn Jinni’s Al-Khasa’is, al-Zarkashi’s Al-Burhan fi Ulum al-Quran, and al-Baqillani’s I’jaz al-Quran—with an interactive symmetry map of Surah Yusuf',
    bookProvenance: {
      bookTitleAr: 'الخصائص (٣ مجلدات) · البرهان في علوم القرآن (٤ مجلدات) · إعجاز القرآن',
      bookTitleEn: 'Al-Khasa’is (3 Vols.) · Al-Burhan fi Ulum al-Quran (4 Vols.) · I’jaz al-Quran',
      authorAr: 'الإمام ابن جني (ت ٣٩٢ هـ) · الإمام بدر الدين الزركشي (ت ٧٩٤ هـ) · القاضي الباقلاني (ت ٤٠٣ هـ)',
      authorEn: 'Imam Ibn Jinni (d. 392 AH) · Imam al-Zarkashi (d. 794 AH) · Qadi al-Baqillani (d. 403 AH)',
      eraAr: 'من القرن الرابع إلى القرن الثامن الهجري (أصول فقه الصوتيات وعلوم القرآن)',
      eraEn: '4th – 8th Centuries AH (Classical Phonology & Quranic Sciences)',
      disciplineAr: 'علم الصوتيات الدلالية وفواصل الآيات وهندسة القصص القرآني',
      disciplineEn: 'Acoustic Semantics, Fawasil (Verse Closings) & Narrative Architecture',
      editionRefAr: 'الخصائص — تحقيق محمد علي النجار (الهيئة المصرية العامة للكتاب)؛ البرهان في علوم القرآن — تحقيق محمد أبو الفضل إبراهيم (دار إحياء الكتب العربية)',
      editionRefEn: 'Al-Khasa’is (ed. M. A. al-Najjar, Cairo); Al-Burhan (ed. M. Abu al-Fadl Ibrahim, Cairo)',
      bookMethodologyAr:
        'يكشف ابن جني في باب «إمساس الألفاظ أشباه المعاني» من «الخصائص» كيف يطابق ثِقَل الحرف أو خفّته ثقل الحدث الموصوف؛ ويدرس الزركشي في «البرهان» هندسة الفواصل القرآنية وختام الآيات بأسماء الله الحسنى وتصميم القصص الكبرى كسورة يوسف.',
      bookMethodologyEn:
        'Explores how Arabic phonetic weight mirrors physical action (Ibn Jinni), how closing Divine Names serve as legal and theological anchors (al-Zarkashi), and how full narratives like Surah Yusuf follow mirror architecture.',
    },
    executiveSummaryAr:
      'لا يتوقف إحكام القرآن عند مستوى السورة أو الجملة أو الكلمة، بل يغوص حتى مستوى «الحرف الواحد» و«جرس الصوت» و«خاتمة الآية (الفاصلة)» و«المعمار الكامل للقصة». ففي هذا المجلد نجمع القواعد المؤسّسة في «الخصائص» لابن جني و«البرهان» للزركشي: من معجزة الحرف الواحد في «اسطاعوا / استطاعوا»، إلى التصوير السمعي الحركي في سورة العاديات، إلى قانون الأسماء الحسنى في ختام آيات الأحكام، إلى الهندسة الحلقية الباهرة لسورة يوسف.',
    executiveSummaryEn:
      'Quranic engineering reaches down to single letters, acoustic soundscapes, verse-closing Divine Names, and complete narrative symmetry—demonstrated through Al-Kahf 18:97, Al-Adiyat 100:1–6, Al-Ma’idah 5:38–39, and Surah Yusuf.',
    chapters: [
      {
        id: 'phonetics-ch1-single-letter',
        order: 1,
        titleAr: 'المبحث الأول: قانون «إمساس الألفاظ أشباه المعاني» ومعجزة الحرف الواحد (الكهف: ٩٧)',
        titleEn: 'Section 1: Ibn Jinni’s Law of Phonetic Weight & the Single Letter in Al-Kahf 18:97',
        paragraphsAr: [
          'وضع الإمام ابن جني في كتابه الفريد «الخصائص» قاعدةً صوتيةً عبقريةً سماها «إمساس الألفاظ أشباه المعاني»: أي أن بنية الكلمة الصوتية وثقل حروفها أو خفّتها تحاكي طبيعة الحدث المادي الذي تعبّر عنه. وأشهر برهان قرآني على هذه القاعدة هو قوله تعالى في وصف عجز يأجوج ومأجوج أمام سدّ ذي القرنين الحديدي النحاسي المصهور (الكهف: ٩٧): ﴿فَمَا اسْطَاعُوا أَن يَظْهَرُوهُ وَمَا اسْتَطَاعُوا لَهُ نَقْبًا﴾.',
          'تأمّل الفرق الدقيق بين الفعلين في جملة واحدة: في المحاولة الأولى (تسلّق السدّ والظهور فوقه — وهو فعل أخفّ وأقل مشقة من حفر جدار معدني مصهور) حُذفت التاء فجاء الفعل أخفّ نطقاً: ﴿فَمَا اسْطَاعُوا﴾! وفي المحاولة الثانية (نقب السدّ وخرق جدار الحديد والنحاس — وهو فعل أشدّ مشقة وعسراً وثقلاً) أُثبتت التاء الزائدة ليطابق ثِقَل النطق وطول الزمان الصوتي شدة مشقة النقب: ﴿وَمَا اسْتَطَاعُوا لَهُ نَقْبًا﴾! إنها هندسةٌ تبلغ مستوى الحرف المفرد.',
        ],
        paragraphsEn: [
          'In Al-Khasa’is, Ibn Jinni showed how phonetic weight mirrors physical effort. In Al-Kahf 18:97, attempting to climb over Dhul-Qarnayn’s barrier (lighter effort) uses the lighter contracted verb "ma-sta’u," whereas attempting to bore through molten iron and copper (far heavier effort) restores the extra "ta" in "ma-stata’u"—lengthening the syllable to echo the immense strain.',
        ],
        verses: [
          {
            surahNumber: 18,
            ayahNumber: 97,
            referenceAr: 'سورة الكهف · الآية ٩٧',
            referenceEn: 'Surah Al-Kahf 18:97',
            arabicText: 'فَمَا اسْطَاعُوا أَن يَظْهَرُوهُ وَمَا اسْتَطَاعُوا لَهُ نَقْبًا',
            translationEn:
              'So they were unable to pass over it, nor were they able to dig through it.',
            focusPhrasesAr: ['اسْطَاعُوا', 'اسْتَطَاعُوا'],
            scholarlyAnalysisAr:
              'زيادة التاء في «استطاعوا» (زيادة المبنى تدل على زيادة المعنى والمشقة) عند نقب الجدار الحديدي، وحذفها في «اسطاعوا» عند التسلّق الأخفّ.',
            scholarlyAnalysisEn:
              'Restoring the letter "ta" physically lengthens the verb to match the grueling effort of boring through iron.',
          },
        ],
      },
      {
        id: 'phonetics-ch2-adiyat-acoustics',
        order: 2,
        titleAr: 'المبحث الثاني: التصوير الصوتي الحركي في سورة العاديات (الإيقاع يرسم المشهد)',
        titleEn: 'Section 2: Acoustic Sound-Painting in Surah Al-Adiyat (100:1–6)',
        paragraphsAr: [
          'يحلّل القاضي الباقلاني في «إعجاز القرآن» وسيد قطب والزركشي الإيقاع الصوتي المذهل في فواتح السور القصيرة المكية، وأبرزها سورة العاديات (١–٦): فالآيات الخمس الأولى لا تكتفي بذكر الخيل في الغارة بالمعنى الذهني، بل تنقل أذن السامع مباشرة إلى قلب المعركة بجرس حروفها المتلاحقة!',
          'تأمّل التدرج الصوتي والحركي عبر الآيات الخمس: «ضَبْحًا» (صوت أنفاس الخيل المتلاحقة عند العدو بقلقلة الباء وهمس الحاء)، ثم «قَدْحًا» (انقداح الشرار من اصطكاك الحوافر بالصخر بقلقلة الدال)، ثم «صُبْحًا» (الإغارة المباغتة مع الفجر)، ثم «نَقْعًا» (إثارة الغبار بوقع القاف والعين)، ثم «جَمْعًا» (اختراق الصفوف بقوة)، ثم بعد هذا الزخم العنيف يتوقف الإيقاع فجأة ليُطلق الحقيقة النفسية الصادمة في الآية السادسة: ﴿إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ﴾ — فالخيل الوفيّة تُلقي بنفسها في النار طاعةً لصاحبها الذي أطعمها، بينما الإنسان يكفر بنعمة ربه الذي خلقه ورزقه!',
        ],
        paragraphsEn: [
          'Surah Al-Adiyat 100:1–5 uses staccato plosives and rhythmic panting cadences (dabha, qadha, subha, naq’a, jam’a) to let the ear literally hear galloping breath, hoof sparks on stone, and surging dust—before halting abruptly in verse 6 to confront human ingratitude ("Indeed mankind, to his Lord, is ungrateful"), contrasting a loyal warhorse with a forgetful human.',
        ],
        verses: [
          {
            surahNumber: 100,
            ayahNumber: 1,
            referenceAr: 'سورة العاديات · الآيات ١–٦',
            referenceEn: 'Surah Al-Adiyat 100:1-6',
            arabicText:
              'وَالْعَادِيَاتِ ضَبْحًا ۝ فَالْمُورِيَاتِ قَدْحًا ۝ فَالْمُغِيرَاتِ صُبْحًا ۝ فَأَثَرْنَ بِهِ نَقْعًا ۝ فَوَسَطْنَ بِهِ جَمْعًا ۝ إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ',
            translationEn:
              'By the racers, panting, and the producers of sparks [when] striking, and the chargers at dawn, stirring up thereby dust, arriving thereby in the center collectively—indeed mankind, to his Lord, is ungrateful.',
            focusPhrasesAr: ['ضَبْحًا', 'قَدْحًا', 'صُبْحًا', 'نَقْعًا', 'جَمْعًا', 'لَكَنُودٌ'],
            scholarlyAnalysisAr:
              'تطابق الجرس الصوتي مع الحركة الحسية المتصاعدة ليهيّئ النفس للصدمة الأخلاقية في جواب القسم (الآية ٦).',
            scholarlyAnalysisEn:
              'Rising phonetic percussion builds tension before delivering the stark moral diagnosis in verse 6.',
          },
        ],
      },
      {
        id: 'phonetics-ch3-fawasil',
        order: 3,
        titleAr: 'المبحث الثالث: هندسة الفواصل وختام الآيات بأسماء الله الحسنى عند الزركشي',
        titleEn: 'Section 3: Al-Zarkashi’s Science of Verse-Ending Divine Names (Fawasil)',
        paragraphsAr: [
          'أفرد الإمام بدر الدين الزركشي في موسوعته «البرهان في علوم القرآن» نوعاً جليلاً لعلم «فواصل الآيات»، وأثبت أن ختام الآية القرآنية باسمين من أسماء الله الحسنى ليس أبداً «حشواً» لتسوية القافية، بل هو التعليل التشريعي والتربوي الدقيق لمضمون الآية نفسها!',
          'وقد روى علماء البلاغة القصة الشهيرة التي تؤكد حسّ العربي الأصيل بهذه الهندسة: حين قرأ قارئ آية حد السرقة في سورة المائدة (٣٨) فأخطأ وختمها بـ«غفور رحيم» بدل «عزيز حكيم»، فاعترض أعرابي لم يكن يحفظ الآية قائلاً: «إن كان هذا كلام الله فلا يقول هكذا! عزّ فحكم فقطع، ولو غفر ورحم لما قطع»! ثم انظر إلى الآية التي تليها مباشرة (المائدة: ٣٩) حين ذُكرت التوبة والإصلاح بعد الذنب؛ ففيها بالضبط جاء الختام بـ ﴿إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ﴾! وكذلك في آية لغو الأيمان (البقرة: ٢٢٥) جاء الختام بـ ﴿وَاللَّهُ غَفُورٌ حَلِيمٌ﴾ لأن اللغو لا يستوجب عقوبة عاجلة بل مغفرةً وحلماً وأناةً.',
        ],
        paragraphsEn: [
          'In Al-Burhan, Imam al-Zarkashi demonstrates that verse-ending pairs of Divine Names are never decorative rhymes—they are the exact theological rationale of the ruling. Al-Ma’idah 5:38 (theft penalty) closes with "Aziz Hakim" (Mighty in deterrence, Wise in justice), while the very next verse (5:39, repentance) immediately shifts to "Ghafur Rahim" (Forgiving, Merciful). Likewise, Al-Baqarah 2:225 (unintentional oaths) closes with "Ghafur Halim" (Forgiving, Forbearing).',
        ],
        comparison: {
          headingAr: 'دقة الفواصل التشريعية في آيتين متجاورتين: المائدة ٣٨ ↔ المائدة ٣٩',
          headingEn: 'Adjacent Legislative Precision: Al-Ma’idah 5:38 vs. 5:39',
          left: {
            surahNumber: 5,
            ayahNumber: 38,
            referenceAr: 'سورة المائدة · الآية ٣٨ (سياق الردع والتشريع)',
            referenceEn: 'Surah Al-Ma’idah 5:38 (Deterrence & Justice)',
            arabicText:
              'وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا جَزَاءً بِمَا كَسَبَا نَكَالًا مِّنَ اللَّهِ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ',
            translationEn:
              '[As for] the thief, the male and the female, amputate their hands in recompense for what they committed as a deterrent from Allah. And Allah is Exalted in Might and Wise.',
            focusPhrasesAr: ['عَزِيزٌ حَكِيمٌ'],
            scholarlyAnalysisAr:
              'العزة للقدرة والردع، والحكمة لوضع العقوبة في موضعها العادل؛ فجاءت الفاصلة مطابقة تماماً لمضمون الحدّ.',
            scholarlyAnalysisEn: 'Might (Aziz) and Wisdom (Hakim) anchor deterrent justice.',
          },
          right: {
            surahNumber: 5,
            ayahNumber: 39,
            referenceAr: 'سورة المائدة · الآية ٣٩ (سياق التوبة والإصلاح)',
            referenceEn: 'Surah Al-Ma’idah 5:39 (Repentance & Reform)',
            arabicText:
              'فَمَن تَابَ مِن بَعْدِ ظُلْمِهِ وَأَصْلَحَ فَإِنَّ اللَّهَ يَتُوبُ عَلَيْهِ ۗ إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ',
            translationEn:
              'But whoever repents after his wrongdoing and reforms, indeed, Allah will turn to him in forgiveness. Indeed, Allah is Forgiving and Merciful.',
            focusPhrasesAr: ['غَفُورٌ رَّحِيمٌ'],
            scholarlyAnalysisAr:
              'في الآية التالية مباشرةً حين فتح الله باب التوبة والإصلاح، تحوّلت الفاصلة فوراً إلى «غفور رحيم»!',
            scholarlyAnalysisEn: 'The instant the verse opens the door of repentance, the closing Names shift to Forgiving & Merciful.',
          },
          ruleAr:
            'قاعدة الفواصل عند الزركشي: كل فاصلة قرآنية هي «علة الحكم» وخلاصة المعنى في الآية، وليست سجعاً صوتياً مجرداً.',
          ruleEn:
            'Al-Zarkashi’s Fawasil Law: Closing Divine Names articulate the exact theological basis of the verse.',
        },
        verses: [
          {
            surahNumber: 2,
            ayahNumber: 225,
            referenceAr: 'سورة البقرة · الآية ٢٢٥ (مناسبة «غفور حليم» للغو الأيمان)',
            referenceEn: 'Surah Al-Baqarah 2:225 (Forbearance Toward Unintentional Oaths)',
            arabicText:
              'لَّا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي أَيْمَانِكُمْ وَلَٰكِن يُؤَاخِذُكُم بِمَا كَسَبَتْ قُلُوبُكُمْ ۗ وَاللَّهُ غَفُورٌ حَلِيمٌ',
            translationEn:
              'Allah does not impose blame upon you for what is unintentional in your oaths, but He imposes blame upon you for what your hearts have earned. And Allah is Forgiving and Forbearing.',
            focusPhrasesAr: ['غَفُورٌ حَلِيمٌ'],
            scholarlyAnalysisAr:
              'خُتمت بـ«حليم» لأن الحلم هو عدم المعاجلة بالعقوبة وتجاوز الهفوات التي لم يقصدها القلب.',
            scholarlyAnalysisEn: 'Closes with "Halim" (Forbearing) to match leniency toward unintentional slips of the tongue.',
          },
        ],
      },
      {
        id: 'phonetics-ch4-yusuf-architecture',
        order: 4,
        titleAr: 'المبحث الرابع: الهندسة القصصية الحلقية في سورة يوسف (الرؤى الثلاث والقمصان الثلاثة)',
        titleEn: 'Section 4: Mirror Narrative Architecture of Surah Yusuf (Three Dreams & Three Shirts)',
        paragraphsAr: [
          'وصف الله قصة يوسف عليه السلام في مطلع السورة بأنها ﴿أَحْسَنَ الْقَصَصِ﴾ (يوسف: ٣)؛ ولم يأتِ هذا الوصف من سمو العبرة الأخلاقية وحدها، بل من الهندسة الدرامية الحلقية الفذة التي تنتظم بها السورة كاملة (١١١ آية) من المطلع إلى الخاتمة دون أي انقطاع.',
          'تأمّل المعمار المتناظر للسورة حول «ثلاث رؤى» و«ثلاثة قمصان»: تبدأ السورة برؤيا يوسف الصبي (١٢:٤) ولا تتحقق إلا في الخاتمة (١٢:١٠٠)؛ وبين الطرفين تتناظر المراحل في مرآة عكسية بديعة: قميص الدم الكاذب الذي أحزن يعقوب وأفقده البصر (١٢:١٨) يقابله قميص البشارة الذي أُلقِي على وجه يعقوب فارتدّ بصيراً (١٢:٩٣–٩٦)؛ وبينهما قميص البراءة المقدود من دبر (١٢:٢٧) الذي أعلن طهارة يوسف؛ وفي القلب تماماً يقف مشهد الثبات في السجن وتأويل رؤيا الملك ليصعد يوسف من غيابة البئر والسجن إلى خزائن الأرض!',
        ],
        paragraphsEn: [
          'Surah Yusuf (111 verses) is engineered in a breathtaking narrative mirror: Yusuf’s childhood dream (12:4) locks directly onto its fulfillment at the end (12:100), while three shirts chart the entire emotional arc—the false bloodstained shirt that blinded Ya’qub with grief (12:18), the torn-from-behind shirt proving Yusuf’s innocence (12:27), and the glad-tidings shirt restoring Ya’qub’s sight (12:93–96).',
        ],
        ringDiagram: {
          titleAr: 'المخطط الحلقي لهندسة سورة يوسف (الآيات ١–١١١)',
          titleEn: 'Chiastic Narrative Blueprint of Surah Yusuf (12:1–111)',
          subtitleAr: 'تناظر تام بين مطلع القصة وخاتمتها عبر الرؤى الثلاث والقمصان الثلاثة',
          subtitleEn: 'Full narrative symmetry uniting opening and closing through three dreams and three shirts',
          surahNumber: 12,
          ayahNumber: 100,
          referenceAr: 'سورة يوسف · الآيات ٤، ١٨، ٢٧، ٤٣، ٩٣، ١٠٠',
          referenceEn: 'Surah Yusuf 12:4, 18, 27, 43, 93, 100',
          layers: [
            {
              code: 'أ ↔ أ′',
              topLabelAr: 'الآية ٤: رؤيا الكواكب الأحد عشر والشمس والقمر',
              topLabelEn: '12:4 — Yusuf’s Childhood Dream',
              topSnippetAr: 'إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ',
              bottomLabelAr: 'الآية ١٠٠: تحقق الرؤيا بالتمام وسجود الإخوة والأبوين',
              bottomLabelEn: '12:100 — Exact Fulfillment of the Dream',
              bottomSnippetAr: 'يَا أَبَتِ هَٰذَا تَأْوِيلُ رُؤْيَايَ مِن قَبْلُ قَدْ جَعَلَهَا رَبِّي حَقًّا',
              linkNoteAr: 'تبدأ السورة ببشارة الرؤيا وتُختم بتحققها حرفياً ليتعلم المؤمن أن وعد الله حق ولو طال البلاء.',
              linkNoteEn: 'Opening vision locks onto closing fulfillment across 96 verses.',
            },
            {
              code: 'ب ↔ ب′',
              topLabelAr: 'الآية ١٨: قميص الدم الكاذب والحزن وفقد البصر',
              topLabelEn: '12:18 — First Shirt: False Blood & Grief',
              topSnippetAr: 'وَجَاءُوا عَلَىٰ قَمِيصِهِ بِدَمٍ كَذِبٍ ۚ قَالَ بَلْ سَوَّلَتْ لَكُمْ أَنفُسُكُمْ أَمْرًا',
              bottomLabelAr: 'الآيات ٩٣–٩٦: قميص البشارة وعودة البصر ليعقوب',
              bottomLabelEn: '12:93–96 — Third Shirt: Glad Tidings & Restored Sight',
              bottomSnippetAr: 'اذْهَبُوا بِقَمِيصِي هَٰذَا فَأَلْقُوهُ عَلَىٰ وَجْهِ أَبِي يَأْتِ بَصِيرًا',
              linkNoteAr: 'القميص الذي كان أداة الكذب والفراق في المطلع يصبح أداة البشارة والشفاء واللقاء في الخاتمة!',
              linkNoteEn: 'The very motif of the shirt transforms from heartbreak and blindness into healing and reunion.',
            },
            {
              code: 'ج ↔ ج′',
              topLabelAr: 'الآية ٢٧: قميص البراءة المقدود من دبر',
              topLabelEn: '12:27 — Second Shirt: Torn From Behind (Innocence)',
              topSnippetAr: 'وَإِن كَانَ قَمِيصُهُ قُدَّ مِن دُبُرٍ فَكَذَبَتْ وَهُوَ مِنَ الصَّادِقِينَ',
              bottomLabelAr: 'الآية ٥١: شهادة امرأة العزيز العلنية بالبراءة التامة',
              bottomLabelEn: '12:51 — Public Royal Vindication of Innocence',
              bottomSnippetAr: 'الْآنَ حَصْحَصَ الْحَقُّ أَنَا رَاوَدتُّهُ عَن نَّفْسِهِ وَإِنَّهُ لَمِنَ الصَّادِقِينَ',
              linkNoteAr: 'براءة القميص الخاصة في البيت تقابلها البراءة العلنية أمام الملك قبل استلام خزائن مصر.',
              linkNoteEn: 'Private proof of innocence mirrors public vindication before the King.',
            },
          ],
          centerNode: {
            code: 'المحور الأوسط (٤٣–٥٥)',
            labelAr: 'تعبير رؤيا الملك والتحول من السجن إلى التمكين',
            labelEn: 'Central Pivot (12:43–55): Interpreting the King’s Dream & Rise to Authority',
            snippetAr: 'قَالَ اجْعَلْنِي عَلَىٰ خَزَائِنِ الْأَرْضِ ۖ إِنِّي حَفِيظٌ عَلِيمٌ',
            noteAr:
              'نقطة التحول الكبرى في قلب السورة: بالعلم والأمانة والتوحيد ينقلب مسار القصة من الضيق والابتلاء إلى الإنقاذ العام والتمكين.',
            noteEn:
              'The exact turning point where integrity and wisdom transform imprisonment into leadership and salvation.',
          },
        },
      },
    ],
    establishedLawsAr: [
      'القانون الأول (ابن جني): زيادة المبنى الصوتي تطابق زيادة المعنى والمشقة (اسطاعوا / استطاعوا في الكهف ٩٧).',
      'القانون الثاني (الإيقاع التصويري): الأصوات والحروف في السور القرآنية ترسم المشهد الحسي لتهيئة القلب للحقيقة الإيمانية (العاديات ١–٦).',
      'القانون الثالث (الزركشي في الفواصل): ختام الآيات بأسماء الله الحسنى هو التعليل الدقيق لمضمون الآية لا مجرد قافية.',
      'القانون الرابع (التناظر القصصي): القصص القرآنية الكبرى كسورة يوسف مبنية بتناظر محكم يشدّ بدايتها إلى نهايتها عبر رموز متقابلة.',
    ],
    establishedLawsEn: [
      'Law 1 (Phonetic Weight): Added letters mirror greater physical or semantic intensity (18:97).',
      'Law 2 (Acoustic Painting): Phonemes reproduce sensory action to prepare the listener for the moral truth (100:1–6).',
      'Law 3 (Meaningful Fawasil): Closing Divine Names function as theological justifications for each verse.',
      'Law 4 (Narrative Mirrors): Extended Quranic stories like Surah Yusuf employ deliberate chiastic motifs.',
    ],
    azharGuardrailAr:
      'الجمع بين التذوق الصوتي المنضبط عند ابن جني والباقلاني وبين الفقه التفسيري للفواصل عند الزركشي يحفظ دراسة الجمال القرآني من الشطح الذوقي غير المؤسّس على اللغة.',
    azharGuardrailEn:
      'Grounding phonetic and narrative beauty in Ibn Jinni, al-Baqillani, and al-Zarkashi keeps aesthetic appreciation anchored in authentic Arabic linguistics.',
    bibliographyAr: [
      'الإمام أبو الفتح عثمان بن جني (ت ٣٩٢ هـ)، الخصائص (باب إمساس الألفاظ أشباه المعاني).',
      'الإمام بدر الدين الزركشي (ت ٧٩٤ هـ)، البرهان في علوم القرآن (النوع الرابع في الفواصل ورؤوس الآي).',
      'القاضي أبو بكر الباقلاني (ت ٤٠٣ هـ)، إعجاز القرآن.',
      'الإمام ابن عاشور، التحرير والتنوير (تفسير سورة يوسف والكهف ٩٧ والمائدة ٣٨–٣٩ والعاديات).',
    ],
    bibliographyEn: [
      'Imam Ibn Jinni, Al-Khasa’is (Chapter on phonetic resemblance to meaning).',
      'Imam al-Zarkashi, Al-Burhan fi Ulum al-Quran (Section on Fawasil).',
      'Qadi al-Baqillani, I’jaz al-Quran.',
      'Imam Ibn Ashur, At-Tahrir wat-Tanwir.',
    ],
    keywords: [
      'الخصائص',
      'ابن جني',
      'البرهان في علوم القرآن',
      'الزركشي',
      'الباقلاني',
      'اسطاعوا واستطاعوا',
      'سورة العاديات',
      'الفواصل',
      'سورة يوسف',
      'القمصان الثلاثة',
    ],
  },

  // =========================================================================
  // TREATISE 7: IMAM AS-SUYUTI & AL-AZHAR — VERIFICATION RULES & ANTI-NUMEROLOGY
  // =========================================================================
  {
    id: 'treatise-suyuti-azhar-rules',
    order: 7,
    volumeLabelAr: 'المجلد المرجعي السابع · ضوابط التحقق والميزان الأزهري في الأرقام',
    volumeLabelEn: 'Reference Monograph VII · Al-Azhar Verification Laws & Guardrails Against Numerology',
    titleAr: 'قوانين التحقق العلمي والحقائق البنائية القطعية والميزان الأزهري في الأرقام',
    titleEn: 'Verified Mushaf Structure, Five Scholarly Laws & Al-Azhar’s Guard Against Numerology',
    subtitleAr:
      'تأصيل منهجي من «الإتقان في علوم القرآن» للإمام السيوطي، و«مناهل العرفان» للشيخ الزرقاني الأزهري، وقرارات مجمع البحوث الإسلامية بالأزهر الشريف في التمييز بين الإحكام الثابت والتكلّف العددي',
    subtitleEn:
      'From Imam as-Suyuti’s Al-Itqan, Sheikh al-Zarqani’s Manahil al-Irfan (Al-Azhar), and Al-Azhar Islamic Research Academy guidelines separating verifiable structure from contrived numerology',
    bookProvenance: {
      bookTitleAr: 'الإتقان في علوم القرآن · ومناهل العرفان في علوم القرآن · وضوابط مجمع البحوث الإسلامية بالأزهر',
      bookTitleEn: 'Al-Itqan fi Ulum al-Quran · Manahil al-Irfan · Al-Azhar Islamic Research Academy Standards',
      authorAr: 'الإمام السيوطي (ت ٩١١ هـ) · الشيخ محمد عبد العظيم الزرقاني الأزهري (ت ١٣٦٧ هـ) · مجمع البحوث الإسلامية بالأزهر الشريف',
      authorEn: 'Imam as-Suyuti (d. 911 AH) · Sheikh M. Abd al-Azim al-Zarqani (Al-Azhar) · Al-Azhar Islamic Research Academy',
      eraAr: 'من القرن التاسع الهجري إلى المنهج الأزهري المؤسسي المعاصر',
      eraEn: 'Classical Quranic Sciences through Contemporary Al-Azhar Standards',
      disciplineAr: 'أصول علوم القرآن وضوابط البحث في الإعجاز والإحكام',
      disciplineEn: 'Methodology of Quranic Sciences & Verification Ethics',
      editionRefAr: 'الإتقان — تحقيق مركز الدراسات القرآنية بمجمع الملك فهد؛ مناهل العرفان — مطبعة عيسى البابي الحلبي بالأزهر الشريف',
      editionRefEn: 'Al-Itqan (King Fahd Complex critical ed.); Manahil al-Irfan (Al-Azhar standard textbook)',
      bookMethodologyAr:
        'يضع هذا المجلد «الدستور المنهجي» الذي يحكم دراسة هندسة وإحكام القرآن كلها: ما الذي يُقبل باعتباره حقيقةً قطعيةً ثابتةً في المصحف الشريف، وما القوانين الخمسة لاختبار أي لطيفة، ولماذا يرفض الأزهر الشريف والمجامع العلمية التكلّف في حسابات الأرقام وحساب الجُمّل والتنبؤات الزمنية.',
      bookMethodologyEn:
        'Establishes the methodological constitution governing all study of Quranic precision: indisputable structural facts of the Mushaf, five strict verification rules, and Al-Azhar’s clear rejection of speculative numerology and Abjad predictions.',
    },
    executiveSummaryAr:
      'لأن كتاب الله أعظم من أن يُعبَث به بالظنون أو يُقحَم في حسابات انتقائية متكلّفة تفتح باب الشبهات، كان لا بدّ أن يُختم هذا القسم بمجلد الضوابط والموازين العلمية المستمدة من «الإتقان في علوم القرآن» و«مناهل العرفان» وقرارات الأزهر الشريف؛ ليعرف القارئ الفارق القاطع بين «الهندسة الحقيقية الثابتة» و«الادعاءات الرقمية المردودة»، ويملك خمسة قوانين واضحة يزن بها كل ما يقرأه أو يسمعه.',
    executiveSummaryEn:
      'To protect scripture from speculative stunts and selective arithmetic, this concluding monograph codifies the five verification laws, indisputable Mushaf facts, and Al-Azhar’s authoritative critique of forced numerology and Gematria.',
    chapters: [
      {
        id: 'rules-ch1-five-laws',
        order: 1,
        titleAr: 'المبحث الأول: القوانين الخمسة المنهجية للتحقق من أي مبحث في إحكام القرآن',
        titleEn: 'Section 1: The Five Verification Laws for Any Claim of Quranic Precision',
        paragraphsAr: [
          'وضع علماء علوم القرآن ومجمع البحوث الإسلامية بالأزهر الشريف ضوابط صارمة لا يُقبل أي قول في إحكام القرآن أو إعجازه إلا باجتماعها كلها:\n١) صحة النص ومطابقة رسم المصحف العثماني: ألا يُحكَم على آية إلا بنصّها التام الموثّق برقم السورة والآية في المصحف الشريف.\n٢) موافقة لسان العرب وقواعد النحو والبلاغة: فلا يُحمَّل اللفظ معنىً غريباً تأباه اللغة العربية التي نزل بها القرآن.\n٣) تمام الاستقراء والأمانة العلمية: أن يستقرئ الباحث جميع المواضع في المصحف دون انتقاء ما يوافق فكرته وإخفاء الاستثناءات أو تعديل طريقة العدّ لتوافق الرقم المطلوب!\n٤) موافقة مقاصد الشريعة وأقوال أئمة التفسير: فلا يخالف إجماعاً ولا يزعم معنىً باطنياً يبطل ظاهر الهداية.\n٥) سلامة المقصد وعدم ادعاء الغيب: ألا يُستخدم النص القرآني للتنبؤ بتواريخ مستقبلية أو زوال دول أو قيام الساعة، لأن الغيب استأثر الله به وحده.',
        ],
        paragraphsEn: [
          'Mainstream Al-Azhar and Quranic sciences scholarship requires five strict conditions before accepting any structural or linguistic claim: (1) exact Uthmani Mushaf text & citation, (2) fidelity to authentic Arabic grammar and lexicography, (3) exhaustive corpus verification with zero cherry-picking, (4) harmony with established exegesis and objectives of revelation, and (5) zero claims of future geopolitical or apocalyptic predictions.',
        ],
      },
      {
        id: 'rules-ch2-objective-mushaf',
        order: 2,
        titleAr: 'المبحث الثاني: الحقائق البنائية القطعية الثابتة في المصحف الشريف (من «الإتقان» للسيوطي)',
        titleEn: 'Section 2: Indisputable Structural Facts of the Mushaf (From As-Suyuti’s Al-Itqan)',
        paragraphsAr: [
          'يُثبت الإمام السيوطي في «الإتقان في علوم القرآن» وعلماء عدّ الآي حقائق بنائية قطعية يشهد بها كل مصحف بين أيدي المسلمين دون أي تكلّف أو اختلاف:\n• توازن السور والبسملات (١١٤ سورة ↔ ١١٤ بسملة): غابت البسملة في مطلع سورة التوبة (السورة التاسعة)، وعُوّضت ببسملة ثانية صريحة داخل نص سورة النمل في رسالة سليمان عليه السلام (النمل: ٣٠)، فاستقرّ عدد البسملات في المصحف كله ١١٤ بسملة على عدد السور بالتمام!\n• هندسة الحروف المقطعة في فواتح ٢٩ سورة: استعملت فواتح السور بالضبط ١٤ حرفاً من أصل ٢٨ حرفاً في الهجاء العربي (نصفها تماماً: «نص حكيم قاطع له سر»)، والأعجب الذي حقّقه الزمخشري وابن عاشور أنها أخذت نصف كل صفة صوتية في العربية بالتمام: نصف الحروف المهموسة، ونصف المجهورة، ونصف الشديدة، ونصف الرخوة، ونصف المطبقة، ونصف المنفتحة، ونصف حروف القلقلة!\n• التوازن التشريعي والمكي والمدني: ٨٦ سورة مكية تؤسس أصول العقيدة والأخلاق والتذكير بالآخرة، و٢٨ سورة مدنية تبني الدولة والتشريع والأسرة والمعاملات، مع ١٥ موضع سجدة تلاوة، وتقسيمه إلى ٣٠ جزءاً و٦٠ حزباً لتيسير التلاوة والختم الشهري.',
        ],
        paragraphsEn: [
          'As-Suyuti’s Al-Itqan records indisputable structural facts visible in every Mushaf: 114 Surahs balanced by exactly 114 Basmalas (absent at At-Tawbah, doubled inside An-Naml 27:30); 29 Surahs opening with Disjointed Letters using exactly 14 of the 28 Arabic letters—precisely half of every classical phonetic category (voiced, voiceless, plosive, fricative, emphatic, non-emphatic, as noted by al-Zamakhshari and Ibn Ashur); and the complementary balance of 86 Makki and 28 Madani Surahs.',
        ],
        verses: [
          {
            surahNumber: 27,
            ayahNumber: 30,
            referenceAr: 'سورة النمل · الآية ٣٠ (البسملة التي تُتمّ الـ ١١٤ بسملة)',
            referenceEn: 'Surah An-Naml 27:30 (Completing Exactly 114 Basmalas)',
            arabicText: 'إِنَّهُ مِن سُلَيْمَانَ وَإِنَّهُ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
            translationEn:
              'Indeed, it is from Solomon, and indeed, it is: "In the name of Allah, the Entirely Merciful, the Especially Merciful."',
            focusPhrasesAr: ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'],
            scholarlyAnalysisAr:
              'حقيقة بنائية قطعية لا تكلّف فيها: بسملتان في سورة النمل مقابل غيابها في مطلع التوبة ليبقى المجموع ١١٤ بسملة بعدد سور القرآن الـ ١١٤.',
            scholarlyAnalysisEn:
              'Objective Mushaf fact: An-Naml’s second Basmala balances At-Tawbah’s omission so the total remains 114.',
          },
        ],
      },
      {
        id: 'rules-ch3-why-azhar-rejects-numerology',
        order: 3,
        titleAr: 'المبحث الثالث: لماذا يرفض الأزهر الشريف والمحققون «التكلّف العددي وحساب الجُمّل»؟',
        titleEn: 'Section 3: Why Al-Azhar & Classical Scholars Reject Forced Numerology & Abjad Predictions',
        paragraphsAr: [
          'صدر عن كبار علماء الأزهر الشريف ومجمع البحوث الإسلامية وباحثي الدراسات القرآنية المعاصرين (كالشيخ الزرقاني ود. فهد الرومي ود. مساعد الطيار) تحذيرٌ علمي واضح من موجات «التكلّف الرقمي» و«حساب الجُمّل» لثلاث علل علمية قاطعة:\nأولاً — اختلاف قواعد العدّ والرسم: فإحصاء الكلمات والحروف يتغيّر تغيّراً كبيراً حسب اعتبار الرسم العثماني أو الإملائي، وحسب عدّ «واو العطف» كلمةً أم لا، وحسب عدّ الحروف المقطعة والبسملات واختلاف القراءات المتواترة؛ ولذلك كثيراً ما يضطر أصحاب «المعجزات العددية» المتكلّفة إلى تعديل قواعد العدّ من بحث لآخر لتنجح معادلتهم، وهذا يفسد المنهج العلمي من أساسه!\nثانياً — تعريض قدسية القرآن للشبهات: حين ينشر أحدهم «نبوءة زمنية» بزوال دولة أو حدث عالمي بحساب حروف القرآن (حساب الجُمّل — وهو تقليد لم يأتِ به كتاب ولا سنة)، ثم يمر التاريخ ولا يقع شيء، يرتدّ ذلك ضرراً وشبهةً لدى غير المختصين.\nثالثاً — الانصراف عن الغاية العظمى للقرآن: فالقرآن كتاب هداية وتدبر وعمل وإصلاح للقلوب والأمم، كما قال الله تعالى في سورة ص (٢٩) والإسراء (٩)، وإعجازه الراسخ قائم في هدايته ونظمه وبيانه وتشريعه وصدقه الكوني والتاريخي.',
        ],
        paragraphsEn: [
          'Al-Azhar scholars and Quranic sciences specialists reject forced numerology and Abjad letter-value predictions on three decisive grounds: (1) word/letter counts shift depending on orthographic vs. Uthmani script, conjunction counting, and Qira’at—leading enthusiasts to change rules mid-calculation; (2) failed numerical "predictions" expose scripture to avoidable skepticism; and (3) it distracts believers from the Quran’s supreme purpose of guidance, reflection, and moral transformation (38:29, 17:9).',
        ],
        verses: [
          {
            surahNumber: 38,
            ayahNumber: 29,
            referenceAr: 'سورة ص · الآية ٢٩',
            referenceEn: 'Surah Sad 38:29',
            arabicText:
              'كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ',
            translationEn:
              'This is a blessed Book which We have revealed to you, that they might reflect upon its verses and that those of understanding would be reminded.',
            focusPhrasesAr: ['لِّيَدَّبَّرُوا آيَاتِهِ', 'أُولُو الْأَلْبَابِ'],
            scholarlyAnalysisAr:
              'المقصد الأعلى من إنزال القرآن هو التدبر الواعي والعمل والاتعاظ، وهو ما يثمره علم النظم والبيان والمناسبات.',
            scholarlyAnalysisEn:
              'The purpose of revelation is living reflection and wisdom, not speculative arithmetic.',
          },
          {
            surahNumber: 17,
            ayahNumber: 9,
            referenceAr: 'سورة الإسراء · الآية ٩',
            referenceEn: 'Surah Al-Isra 17:9',
            arabicText:
              'إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ وَيُبَشِّرُ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا كَبِيرًا',
            translationEn:
              'Indeed, this Quran guides to that which is most suitable and gives good tidings to the believers who do righteous deeds that they will have a great reward.',
            focusPhrasesAr: ['يَهْدِي لِلَّتِي هِيَ أَقْوَمُ'],
            scholarlyAnalysisAr:
              'الهداية إلى «التي هي أقوم» في العقيدة والأخلاق والتشريع والبيان هي الإعجاز الأعظم الذي لا يتبدل بتغير العصور.',
            scholarlyAnalysisEn:
              'Guiding humanity to what is most upright remains the Quran’s enduring, unshakable miracle.',
          },
        ],
      },
      {
        id: 'rules-ch4-master-reading-map',
        order: 4,
        titleAr: 'المبحث الرابع: خريطة أمهات الكتب والمجلدات المرجعية في هندسة وإحكام القرآن',
        titleEn: 'Section 4: Master Reference Library of Classical & Azhari Works on Quranic Precision',
        paragraphsAr: [
          'حرصاً على أن يكون كل مبحث في هذا القسم مشدوداً إلى كتاب ومجلد ومؤلف معلوم، نضع بين يدي الباحث والقارئ خريطة أمهات الكتب السبعة الكبرى التي قامت عليها هذه المجلدات المرجعية بالترتيب المنهجي للتدرّج في الطلب:\n١) «النبأ العظيم» للشيخ محمد عبد الله دراز (الأزهر) — المدخل الأجمل للوحدة العضوية للسورة وبناء سورة البقرة.\n٢) «دلائل الإعجاز» للإمام عبد القاهر الجرجاني — حجر الأساس في نظرية النظم ومعاني النحو.\n٣) «درة التنزيل وغرة التأويل» للخطيب الإسكافي و«ملاك التأويل» لابن الزبير الغرناطي — المرجعان العمدتان في أسرار المتشابه اللفظي.\n٤) «الفروق اللغوية» لأبي هلال العسكري و«المفردات» للراغب الأصفهاني و«التعبير القرآني» للسامرائي — في دقة المفردة وانتفاء الترادف المجاني.\n٥) «الخصائص» لابن جني و«البرهان» للزركشي و«إعجاز القرآن» للباقلاني — في الصوتيات والفواصل والبيان.\n٦) «نظم الدرر في تناسب الآيات والسور» للإمام البقاعي و«مراصد المطالع» للسيوطي — أوسع موسوعة في علم المناسبات.\n٧) «الإتقان في علوم القرآن» للسيوطي و«مناهل العرفان» للزرقاني وضوابط مجمع البحوث الإسلامية بالأزهر — دستور علوم القرآن وضوابط التحقق.',
        ],
        paragraphsEn: [
          'Every treatise in this section draws directly upon seven foundational pillars of Islamic scholarship: Draz (An-Naba al-Azim), al-Jurjani (Dala’il al-I’jaz), al-Iskafi & Ibn al-Zubayr (Durrat at-Tanzil / Malak at-Ta’wil), al-Askari, al-Raghib & al-Samarrai (Al-Furuq / Al-Mufradat / At-Ta’bir), Ibn Jinni, al-Zarkashi & al-Baqillani (Al-Khasa’is / Al-Burhan / I’jaz), al-Biqa’i & as-Suyuti (Nazm ad-Durar / Marasid al-Matali’), and as-Suyuti, al-Zarqani & Al-Azhar’s Islamic Research Academy.',
        ],
      },
    ],
    establishedLawsAr: [
      'القانون الأول: لا تُقبل لطيفة قرآنية إلا بنصّ موثّق في المصحف وسلامة لسان عربي واستقراء أمين كامل.',
      'القانون الثاني: نفرّق بوضوح بين الحقائق البنائية القطعية (١١٤ سورة و١١٤ بسملة، ١٤ حرفاً في فواتح ٢٩ سورة) وبين الحسابات المتكلّفة.',
      'القانون الثالث: حساب الجُمّل والتنبؤات الزمنية المستقبلية بالقرآن مرفوض شرعاً وعلمياً عند الأزهر الشريف وجمهور العلماء.',
      'القانون الرابع: الغاية العليا من دراسة إحكام القرآن هي زيادة اليقين والتدبر والعمل بكتاب الله ﴿ليدّبروا آياته﴾.',
    ],
    establishedLawsEn: [
      'Law 1: Every claim requires exact Mushaf text, sound Arabic grammar, and exhaustive verification.',
      'Law 2: Distinguish objective Mushaf facts (114 Basmalas, 14 disjointed letters) from contrived arithmetic.',
      'Law 3: Abjad letter-counting and future date predictions are rejected by Al-Azhar and mainstream scholarship.',
      'Law 4: The ultimate goal of studying Quranic architecture is deeper certainty, Tadabbur, and lived righteousness.',
    ],
    azharGuardrailAr:
      'هذا المجلد يمثّل الميثاق العلمي لموسوعة «الزاهد» في كل ما يتعلق بالإعجاز والإحكام القرآني: كل قاعدة مسندة إلى كتاب ومجلد وعالم معروف، وكل آية موثّقة ومفتوحة للتحقق المباشر في المصحف.',
    azharGuardrailEn:
      'This monograph stands as Al-Zahid’s scholarly charter: every principle is anchored to named books and authorities, and every verse opens directly in the Mushaf.',
    bibliographyAr: [
      'الإمام جلال الدين السيوطي (ت ٩١١ هـ)، الإتقان في علوم القرآن.',
      'الشيخ محمد عبد العظيم الزرقاني (الأزهر الشريف)، مناهل العرفان في علوم القرآن.',
      'قرارات وضوابط مجمع البحوث الإسلامية بالأزهر الشريف في التفسير والإعجاز العلمي والعددي.',
      'أ.د. فهد بن عبد الرحمن الرومي، اتجاهات التفسير في القرن الرابع عشر، وضوابط الإعجاز العددي.',
    ],
    bibliographyEn: [
      'Imam Jalal al-Din as-Suyuti, Al-Itqan fi Ulum al-Quran.',
      'Sheikh M. Abd al-Azim al-Zarqani (Al-Azhar), Manahil al-Irfan.',
      'Al-Azhar Islamic Research Academy Guidelines on Scientific & Numerical Claims.',
      'Prof. Fahd al-Rumi, Standards for Evaluating Numerical Claims in Quranic Studies.',
    ],
    keywords: [
      'الإتقان في علوم القرآن',
      'السيوطي',
      'مناهل العرفان',
      'الزرقاني',
      'مجمع البحوث الإسلامية',
      'الأزهر الشريف',
      'ضوابط الإعجاز الرقمي',
      'الحروف المقطعة',
      '114 بسملة',
      'سورة النمل 30',
    ],
  },
];
