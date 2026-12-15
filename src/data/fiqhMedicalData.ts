import type { FiqhDailyChapter } from './fiqhDailyEncyclopediaData';

/**
 * Contemporary Medical Fiqh & Jurisprudence of the Sick (الفقه الطبي المعاصر وفقه المريض)
 * ---------------------------------------------------------------------------------------
 * 8 deeply verified chapters grounded in the Noble Quran, Sahih Sunnah,
 * Al-Azhar Islamic Research Academy (مجمع البحوث الإسلامية), Dar al-Ifta al-Misriyyah,
 * and the International Islamic Fiqh Academy (مجمع الفقه الإسلامي الدولي).
 */
export const FIQH_MEDICAL_CHAPTERS: FiqhDailyChapter[] = [
  {
    id: 'fiqh-med-prayer-purification',
    order: 28,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'طهارة وصلاة المريض وذوي الأعذار وأحكام الجبيرة والقسطرة',
      en: 'Purification & Prayer of the Sick: Casts, Catheters & Hospital Ease',
      es: 'Purificación y Oración del Enfermo: Yesos, Catéteres y Facilidades',
      fr: 'Purification et Prière du Malade : Plâtres, Sondes et Facilités',
      nl: 'Reiniging en Gebed van de Zieke: Gips, Katheters en Verlichting',
      de: 'Reinigung & Gebet des Kranken: Gipsverbände, Katheter & Erleichterungen',
      tr: 'Hastanın Tahareti ve Namazı: Alçı, Sonda ve Hastane Kolaylıkları',
      id: 'Thaharah & Shalat Orang Sakit: Gips, Kateter & Kemudahan Rumah Sakit',
      it: 'Purificazione e Preghiera del Malato: Gessi, Cateteri e Facilitazioni',
    },
    subtitleAr:
      'رخص الشريعة السمحة للمريض: المسح على الجبيرة والضماد، صلاة صاحب القسطرة وسلس البول، والصلاة جالساً أو على السرير.',
    subtitleEn:
      'Compassionate Islamic concessions for patients: wiping over casts and dressings, praying with catheters or incontinence, and praying seated or lying down.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 286,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
        translationEn: 'Allah does not burden any soul beyond its capacity.',
      },
      {
        surah: 64,
        ayah: 16,
        surahNameAr: 'سورة التغابن',
        surahNameEn: 'Surah At-Taghabun',
        arabicText: 'فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ',
        translationEn: 'So be mindful of Allah as much as you are able.',
      },
    ],
    hadithEvidence: {
      arabicText: '«صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ»',
      translationEn: '“Pray standing; if you cannot, then sitting; and if you cannot, then lying on your side.”',
      narratorAr: 'عن عمران بن حصين رضي الله عنهما',
      narratorEn: 'Narrated by Imran ibn Husayn (RA)',
      sourceAr: 'صحيح البخاري (١١١٧)',
      sourceEn: 'Sahih al-Bukhari (1117)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'دليل المريض العملي للطهارة والصلاة بلا حرج ولا مشقة',
    rulingTitleEn: 'Practical Guide to Worship During Illness & Hospitalization',
    steps: [
      {
        titleAr: '١. المسح على الجبيرة والضمادات الطبية واللاصق الجراحي',
        titleEn: '1. Wiping Over Casts, Bandages & Surgical Dressings',
        detailAr:
          'إذا كان على عضو الوضوء أو الغسل جبيرة أو ضماد جراحي أو لاصق طبي (كانيولا) ويضرّ نزعه أو غسله بالماء، يكفي المريض أن يغسل الأعضاء السليمة ويمسح بيده المبللة فوق الجبيرة أو الضماد (ولو وُضعت على غير طهارة) وتصح صلاته بلا قضاء ولا إعادة، وإن خاف ضرر المسح تيمّم على تراب طاهر أو حجر نظيف.',
        detailEn:
          'When a cast, surgical bandage, or IV cannula cannot safely get wet, wash all healthy limbs and wipe gently over the dressing—even if placed without prior Wudu—with no need to repeat the prayer; if water causes harm altogether, perform simple Tayammum.',
      },
      {
        titleAr: '٢. أحكام صاحب القسطرة البولية أو كيس القولون وسلس البول',
        titleEn: '2. Patients with Urinary Catheters, Ostomy Bags or Incontinence',
        detailAr:
          'من يخرج منه البول أو الحدث بصفة مستمرة (كصاحب القسطرة أو السلس الدائم) يتوضأ لوقت كل صلاة بعد دخول وقتها ويصلي بهذا الوضوء الفرض وما شاء من النوافل ولا يضره ما يخرج أثناء الصلاة، ويسعُه عند المالكية ودار الإفتاء ألا ينتقض وضوءه بالحدث الدائم نفسه ما لم يحدث حدثاً آخر.',
        detailEn:
          'Patients with continuous incontinence, catheters, or ostomy bags perform Wudu once each prayer time enters (and per the Maliki school and Dar al-Ifta, continuous unavoidable discharge does not break Wudu), praying both obligatory and voluntary prayers freely.',
      },
      {
        titleAr: '٣. صلاة المريض جالساً أو على سرير المستشفى (الإيماء)',
        titleEn: '3. Praying Seated or Lying in a Hospital Bed',
        detailAr:
          'من عجز عن القيام أو شقّ عليه مشقة شديدة أو نصحه الطبيب بعدم الركوع والسجود يصلي جالساً على كرسي أو سرير ويومئ برأسه للركوع والسجود (يجعل السجود أخفض قليلاً من الركوع)، ومن لم يستطع الجلوس صلى مستلقياً على جنبه أو ظهره موجهاً نحو القبلة ما أمكنه، فإن عجز عن توجيه السرير صلى على حاله وصلاته صحيحة كاملة الأجر.',
        detailEn:
          'Anyone unable to stand or medically advised not to bend may pray seated, nodding slightly for Ruku and slightly lower for Sujud; bedridden patients pray lying on their side or back facing the Qiblah if possible, or in whatever direction their bed faces, receiving full reward.',
      },
      {
        titleAr: '٤. الجمع بين الصلاتين للمريض وعند العمليات الجراحية',
        titleEn: '4. Combining Prayers for Illness or Scheduled Surgery',
        detailAr:
          'أجاز جمهور الفقهاء ودار الإفتاء للمريض الذي يشق عليه الوضوء والصلاة لكل وقت على حدة — أو قبل الدخول لعملية جراحية طويلة بالتخدير الكلي — أن يجمع بين الظهر والعصر تقديماً أو تأخيراً، وبين المغرب والعشاء تقديماً أو تأخيراً دون قصر.',
        detailEn:
          'Scholars and Dar al-Ifta permit patients facing severe hardship—or entering lengthy surgery under general anesthesia—to combine Dhuhr with Asr and Maghrib with Isha (full length, without shortening).',
      },
    ],
    madhhabNoteAr:
      'الشريعة الإسلامية مبنية على اليسر ورفع الحرج؛ وإذا أُغمي على المريض أو خضع لتخدير كلي ثم أفاق بعد صلوات، قضاها بهدوء وتدرّج عند الاستطاعة، ومن عجز عنها بغياب العقل أياماً طويلة سقط عنه القضاء عند الجمهور رحمةً به.',
    madhhabNoteEn:
      'Islamic law removes undue hardship: patients waking from surgical anesthesia make up missed prayers calmly when able, and prolonged unconsciousness/coma waives makeup per the majority.',
    editorialSummaryAr:
      'لا تسقط الصلاة عن المسلم ما دام عقله حاضراً، لكنها تتيسّر مع كل حال طبي: بالمسح على الضماد أو التيمم، وبالصلاة جالساً أو مستلقياً، وبالجمع عند المشقة والعمليات.',
    editorialSummaryEn:
      'Prayer adapts with complete mercy to every medical condition—through wiping bandages, Tayammum, seated or bedridden prayer, and combining prayers when needed.',
    commonMistakesAr: [
      'ترك المريض الصلاة أياماً في المستشفى ظناً منه أنه لا يجوز أن يصلي بملابس المستشفى أو دون سجود على الأرض.',
      'تحميل المريض نفسه القيام والركوع رغم تحذير طبيب العظام أو العيون مما يسبب مضاعفات صحية.',
      'تأخير المريض الصلاة حتى يغتسل كاملاً مع أن التيمم على السرير كافٍ ومجزئ شرعاً.',
    ],
    commonMistakesEn: [
      'Skipping prayers during hospital stays mistakenly thinking bedridden prayer is invalid.',
      'Forcing full standing or prostration against an orthopedic or eye surgeon’s warning.',
      'Delaying prayer until a full shower is possible when Tayammum suffices.',
    ],
    summaryByLocale: {
      ar: 'المسح على الجبيرة والضمادات، صلاة صاحب القسطرة، الصلاة جالساً أو على السرير، والجمع قبل العمليات.',
      en: 'Wiping casts/bandages, catheter prayer rules, seated/bedridden Salah, and combining before surgery.',
      es: 'Limpieza sobre vendajes, oración con catéter, oración sentado o acostado y combinación antes de cirugías.',
      fr: 'Essuyage sur pansements, prière avec sonde, prière assise ou alitée et regroupement avant opération.',
      nl: 'Vegen over verband, gebed met katheter, zittend of liggend bidden en samenvoegen voor operatie.',
      de: 'Streichen über Verbände, Gebet mit Katheter, sitzendes/liegendes Gebet und Zusammenlegen vor OPs.',
      tr: 'Alçı/sargı üzerine mesh, sonda ile namaz, oturarak veya yatakta namaz ve ameliyat öncesi cem.',
      id: 'Mengusap perban/gips, shalat dengan kateter, shalat duduk/berbaring, dan jamak sebelum operasi.',
      it: 'Passaggio su bende/gessi, preghiera con catetere, preghiera seduta/sdraiata e unione prima di interventi.',
    },
    references: [
      {
        bookAr: 'فقه المريض وأحكام الطهارة والصلاة في المستشفيات — دار الإفتاء المصرية والأزهر',
        bookEn: 'Fiqh of the Patient — Dar al-Ifta al-Misriyyah & Al-Azhar',
        authorAr: 'دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى',
        authorEn: 'Dar al-Ifta & Al-Azhar Global Fatwa Center',
      },
    ],
    studioQuoteAr: '«صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ» — صحيح البخاري',
    studioQuoteEn: '“Pray standing; if you cannot, then sitting; and if you cannot, then on your side.” — Sahih al-Bukhari',
    keywords: ['صلاة المريض', 'الجبيرة', 'القسطرة', 'سلس البول', 'الصلاة على السرير', 'الجمع قبل العملية', 'patient prayer', 'casts'],
  },
  {
    id: 'fiqh-med-fasting-treatments',
    order: 29,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'فقه الصيام والمفطرات الطبية والمرض المزمن والغسيل الكلوي',
      en: 'Medical Fasting Rulings: Injections, Inhalers, Dialysis & Chronic Illness',
      es: 'Ayuno y Tratamientos Médicos: Inyecciones, Inhaladores, Diálisis y Enfermedad Crónica',
      fr: 'Jeûne et Soins Médicaux : Injections, Inhalateurs, Dialyse et Maladies Chroniques',
      nl: 'Vasten & Medische Zorg: Injecties, Inhalatoren, Dialyse en Chronische Ziekte',
      de: 'Fasten & Medizin: Injektionen, Inhalatoren, Dialyse und chronische Leiden',
      tr: 'Oruç ve Tıbbi Müdahaleler: İğne, İnhaler, Diyaliz ve Kronik Hastalıklar',
      id: 'Puasa & Tindakan Medis: Suntikan, Inhaler, Cuci Darah & Penyakit Kronis',
      it: 'Digiuno e Cure Mediche: Iniezioni, Inalatori, Dialisi e Malattie Croniche',
    },
    subtitleAr:
      'جدول طبي فقهي واضح لقرارات مجمع الفقه الإسلامي ودار الإفتاء في الحقن، الأنسولين، البخاخات، المنظار، الغسيل الكلوي، والفدية.',
    subtitleEn:
      'Clear Fiqh-medical reference on insulin, injections, eye/ear drops, asthma inhalers, endoscopy, dialysis, and chronic illness Fidyah.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 185,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
        translationEn: 'Whoever among you is ill or on a journey—then an equal number of other days. Allah intends for you ease and does not intend for you hardship.',
      },
    ],
    hadithEvidence: {
      arabicText: '«إِنَّ اللَّهَ يُحِبُّ أَنْ تُؤْتَى رُخَصُهُ كَمَا يَكْرَهُ أَنْ تُؤْتَى مَعْصِيَتُهُ»',
      translationEn: '“Indeed, Allah loves for His concessions to be accepted just as He dislikes His disobedience.”',
      narratorAr: 'عن عبد الله بن عمر رضي الله عنهما',
      narratorEn: 'Narrated by Abdullah ibn Umar (RA)',
      sourceAr: 'مسند أحمد (٥٨٦٦) وصحيح ابن حبان — صحيح',
      sourceEn: 'Musnad Ahmad (5866) & Sahih Ibn Hibban — Sahih',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'تفصيل الإجراءات الطبية المعاصرة للصائم (مجمع الفقه الإسلامي ودار الإفتاء)',
    rulingTitleEn: 'Modern Medical Procedures During Fasting',
    steps: [
      {
        titleAr: '١. إجراءات طبية لا تُفطر الصائم (بإجماع المجامع الفقهية ودار الإفتاء)',
        titleEn: '1. Procedures That Do NOT Break the Fast',
        detailAr:
          'لا يُفطر الصائم: حقن الأنسولين، الحقن العلاجية (عضل أو وريد أو تحت الجلد غير المغذية)، سحب عينات الدم للتحاليل، قطرة العين وقطرة الأذن (مع سلامة الطبلة)، الأقراص التي تُوضع تحت اللسان للذبحة الصدرية دون ابتلاع، غاز الأكسجين، المراهم واللصقات الجلدية، وخلع الأسنان وحشوها مع الاحتراز من بلع الدم أو الماء.',
        detailEn:
          'Non-breaking treatments include insulin and non-nutritive injections, blood tests, eye/ear drops (with intact eardrum), sublingual angina tablets (without swallowing), oxygen gas, skin patches/ointments, and dental care without swallowing liquids.',
      },
      {
        titleAr: '٢. إجراءات تُفطر الصائم وتوجب القضاء (أو الفدية للمريض المزمن)',
        titleEn: '2. Treatments That Break the Fast',
        detailAr:
          'يُفطر الصائم: المحاليل المغذية الوريدية (الجلوكوز والتغذية الوريدية الكاملة)، نقل الدم، الغسيل الكلوي الذي يُضاف فيه محاليل مغذية وأملاح للدم، والمنظار المعدي إذا صاحبه إدخال سوائل أو أدوية للمعدة. أما بخاخ الربو فالأكثرون على أنه لا يفطر لكونه هواءً ورذاذاً يذهب للرئتين، ومن قضى احتياطاً فحسن، ولا يُحرم المريض منه أبداً عند النوبة.',
        detailEn:
          'Nutritive IV drips (glucose/TPN), blood transfusions, and kidney dialysis adding nutritive solutions break the fast; asthma inhalers are ruled non-breaking by many contemporary scholars because mist targets the lungs, and patients must never withhold emergency inhalers.',
      },
      {
        titleAr: '٣. ضابط إفطار المريض المزمن وكبار السن وإخراج الفدية',
        titleEn: '3. Chronic Patients & Elderly Paying Fidyah',
        detailAr:
          'إذا قرر الطبيب المسلم الثقة (أو الطبيب المختص الأمين) أن الصيام يُعرّض مريض السكري أو الكلى أو القلب أو الحامل أو المرضع لضرر مؤكد أو تأخر شفاء، وجب عليه الأخذ برخصة الإفطار؛ فإن كان مرضه مؤقتاً قضى بعد الشفاء، وإن كان مزمناً لا يُرجى برؤه أخرج الفدية (إطعام مسكين عن كل يوم أو قيمته نقداً لدار الإفتاء) ولا قضاء عليه.',
        detailEn:
          'When a trustworthy specialist confirms fasting risks serious harm to a diabetic, renal, cardiac, pregnant, or nursing patient, accepting the concession is obligatory—making up days later if temporary, or paying Fidyah (feeding one person in need per day) if chronic.',
      },
    ],
    madhhabNoteAr:
      'قرّر مجمع الفقه الإسلامي الدولي (القرار ٩٣) ودار الإفتاء المصرية قاعدة طبية رحيمة: صيام المريض الذي نهاه طبيبه الثقة عن الصوم خوف الهلاك أو تلف عضو ليس ورعاً بل مخالفة لمقصد حفظ النفس، والأخذ بالرخصة طاعة مأجورة.',
    madhhabNoteEn:
      'International Islamic Fiqh Academy Resolution #93 and Dar al-Ifta affirm that fasting against trustworthy medical warning of organ harm is not piety; honoring Allah’s concession is rewarded obedience.',
    editorialSummaryAr:
      'حفظ النفس مقدم على كل مشقة؛ استشر طبيبك المختص قبل رمضان، واعلم أن معظم الفحوصات والحقن العلاجية وقطرة العين لا تُفسد صيامك.',
    editorialSummaryEn:
      'Preserving health comes first: consult your physician before Ramadan, and remember that insulin, blood tests, non-nutritive injections, and eye drops do not invalidate your fast.',
    commonMistakesAr: [
      'إصرار مريض السكري غير المنتظم أو مريض الكلى على الصيام رغم تحذير الطبيب مما يؤدي لغيبوبة أو فشل كلوي.',
      'ظن المريض أن حقنة الأنسولين أو تحليل الدم يُفطر فيترك علاجه طوال النهار.',
      'عدم إخراج الفدية عن المريض المزمن المفطر أو تأخيرها لسنوات دون عذر.',
    ],
    commonMistakesEn: [
      'Fasting with uncontrolled diabetes or renal failure despite clear medical warning.',
      'Skipping insulin or vital lab tests assuming they invalidate the fast.',
      'Neglecting Fidyah for chronic patients unable to fast.',
    ],
    summaryByLocale: {
      ar: 'قرارات المجامع الفقهية في الأنسولين والحقن والبخاخ والمنظار والغسيل الكلوي وفدية المرض المزمن.',
      en: 'Fiqh Academy rulings on insulin, injections, inhalers, endoscopy, dialysis, and chronic illness Fidyah.',
      es: 'Dictámenes sobre insulina, inyecciones, inhaladores, diálisis y Fidyah por enfermedad crónica.',
      fr: 'Avis sur insuline, injections, inhalateurs, dialyse et Fidya des maladies chroniques.',
      nl: 'Regels voor insuline, injecties, inhalatoren, dialyse en Fidyah bij chronische ziekte.',
      de: 'Urteile zu Insulin, Injektionen, Inhalatoren, Dialyse und Fidyah bei chronischer Krankheit.',
      tr: 'İnsülin, iğne, astım spreyi, diyaliz ve kronik hastalık fidyesi hakkında fıkıh hükümleri.',
      id: 'Hukum suntik insulin, inhaler, endoskopi, cuci darah, dan fidyah bagi penyakit kronis.',
      it: 'Pareri su insulina, iniezioni, inalatori, dialisi e Fidyah per malattie croniche.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ٩٣ في المفطرات المعاصرة، وفتاوى دار الإفتاء',
        bookEn: 'International Islamic Fiqh Academy Resolution #93 & Dar al-Ifta Fasting Rulings',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾ — سورة البقرة: ١٨٥',
    studioQuoteEn: '“Allah intends for you ease and does not intend for you hardship.” — Surah Al-Baqarah 2:185',
    keywords: ['المفطرات الطبية', 'الأنسولين', 'بخاخ الربو', 'الغسيل الكلوي', 'فدية المريض', 'قطرة العين', 'الحقن في رمضان', 'medical fasting', 'dialysis'],
  },
  {
    id: 'fiqh-med-treatment-medicines',
    order: 30,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'أحكام التداوي والعلاج والعمليات الجراحية والأدوية (الكحول والجيلاتين)',
      en: 'Seeking Medical Treatment, Surgical Consent & Medication Ingredients',
      es: 'Tratamiento Médico, Consentimiento Quirúrgico e Ingredientes de Medicamentos',
      fr: 'Se Soigner, Consentement Chirurgical et Composants Médicaux',
      nl: 'Medische Behandeling, Operatietoestemming en Medicijnbestanddelen',
      de: 'Heilbehandlung, Einwilligung zu Operationen und Arzneimittelstoffe',
      tr: 'Tedavi Olma, Ameliyat İzni ve İlaç İçerikleri (Alkol ve Jelatin)',
      id: 'Hukum Berobat, Persetujuan Operasi & Bahan Obat (Alkohol & Gelatin)',
      it: 'Cure Mediche, Consenso Chirurgico e Componenti dei Farmaci',
    },
    subtitleAr:
      'الأمر النبوي بالتداوي، مسؤولية الطبيب وإذن المريض، وحكم الكبسولات والأدوية المحتوية على جيلاتين أو نسبة كحول مذيبة.',
    subtitleEn:
      'Prophetic command to seek treatment, patient consent, medical liability, and rulings on gelatin capsules and alcohol solvents in medicine.',
    quranEvidences: [
      {
        surah: 5,
        ayah: 32,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText: 'وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
        translationEn: 'And whoever saves one life, it is as if they had saved all of humanity.',
      },
    ],
    hadithEvidence: {
      arabicText: '«تَدَاوَوْا عِبَادَ اللَّهِ، فَإِنَّ اللَّهَ عَزَّ وَجَلَّ لَمْ يَضَعْ دَاءً إِلَّا وَضَعَ لَهُ دَوَاءً، غَيْرَ دَاءٍ وَاحِدٍ: الْهَرَمُ»',
      translationEn: '“Seek medical treatment, O servants of Allah, for Allah has not created a disease without also creating a cure for it—except old age.”',
      narratorAr: 'عن أسامة بن شريك رضي الله عنه',
      narratorEn: 'Narrated by Usamah ibn Sharik (RA)',
      sourceAr: 'سنن أبي داود (٣٨٥٥) والترمذي (٢٠٣٨) وابن ماجه — صحيح',
      sourceEn: 'Sunan Abu Dawud (3855) & al-Tirmidhi (2038) — Sahih',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'الضوابط الشرعية للتداوي والأدوية المعاصرة',
    rulingTitleEn: 'Shariah Guidelines for Modern Medicine & Pharmaceuticals',
    steps: [
      {
        titleAr: '١. التداوي من كمال التوكل لا يُنافيه',
        titleEn: '1. Seeking Treatment Completes Tawakkul',
        detailAr:
          'أمر النبي ﷺ بالتداوي وجمع بين الدعاء والطب؛ بل يجب التداوي شرعاً إذا كان تركه يفضي إلى هلاك النفس أو تلف عضو أو نقل عدوى خطيرة للآخرين، كما في الأمراض المعدية وحالات الطوارئ.',
        detailEn:
          'The Prophet ﷺ commanded seeking medical care alongside prayer; treatment becomes obligatory whenever refusal threatens life, causes permanent organ damage, or spreads dangerous contagion.',
      },
      {
        titleAr: '٢. إذن المريض وأمانة الطبيب ومسؤوليته',
        titleEn: '2. Informed Consent & Physician Trust',
        detailAr:
          'يشترط لإجراء أي عملية جراحية أخذ «الإذن المستنير» من المريض العاقل (أو وليه للصغير وفاقد الوعي)، وبيان نسب النجاح والمخاطر بصدق، وتُسقط حالات الطوارئ المنقذة للحياة شرط الانتظار حفظاً للنفس؛ والطبيب الحاذق الملتزم بأصول المهنة لا يضمن إن وقعت مضاعفات بغير تقصير، بينما يضمن المتعدّي أو الجاهل.',
        detailEn:
          'Elective surgery requires honest informed consent from the patient or guardian, waived only in life-saving emergencies; skilled doctors following medical standards are not liable for unforeseeable complications, whereas negligence incurs full accountability.',
      },
      {
        titleAr: '٣. الأدوية المحتوية على جيلاتين أو نسبة كحول طبية',
        titleEn: '3. Pharmaceuticals Containing Gelatin or Medical Alcohol',
        detailAr:
          'الأصل التداوي بالأدوية الحلال الخالية من المحرمات؛ فإذا وُجدت نسبة يسيرة من الكحول كمادة مذيبة وحافظة في دواء لا يسكر كثيره عند تناوله بالجرعة الموصوفة، أو تحوّل الجيلاتين تحولاً كيميائياً تاماً (الاستحالة) أو دعت إليه الحاجة العلاجية لعدم وجود بديل مكافئ، فقد أجازت المنظمة الإسلامية للعلوم الطبية ودار الإفتاء المصرية التداوي به رفعاً للحرج وحفظاً للحياة.',
        detailEn:
          'Halal alternatives come first; where tiny trace alcohol acts solely as a non-intoxicating solvent/preservative, or gelatin undergoes complete chemical transformation (Istihalah), or no equally effective alternative exists, the Islamic Organization for Medical Sciences and Dar al-Ifta permit the medication to preserve health and life.',
      },
      {
        titleAr: '٤. اللقاحات والتطعيمات الوقائية',
        titleEn: '4. Preventive Vaccines & Immunization',
        detailAr:
          'أفتى مجمع البحوث الإسلامية بالأزهر ودار الإفتاء المصرية بجواز بل واستحباب أخذ التطعيمات واللقاحات الطبية المعتمدة لوقاية الأطفال والمجتمع من الأوبئة، عملاً بقاعدة «الوقاية خير من العلاج» وحفظ النفس.',
        detailEn:
          'Al-Azhar and Dar al-Ifta strongly endorse verified preventive vaccines to protect children and society from infectious diseases.',
      },
    ],
    madhhabNoteAr:
      'الجمع بين العلاج الطبي الحديث والأدعية والرقية الشرعية هو تمام الهدي النبوي؛ ولا يجوز ترك علاج طبي مؤكد اعتماداً على وصفات شعبية غير مجرّبة أو دجّالين.',
    madhhabNoteEn:
      'Combining evidence-based medicine with authentic Dua is the complete Prophetic way; never abandon proven medical care for unproven folk claims.',
    editorialSummaryAr:
      'التداوي طاعة وحفظ للأمانة، والتطعيمات وقاية مشروعة، وفي الأدوية الضرورية سعة شرعية بضابط الحاجة والاستحالة وإشراف الطبيب الثقة.',
    editorialSummaryEn:
      'Seeking qualified medical care and immunization honors the trust of life, with compassionate Shariah rulings for essential pharmaceuticals.',
    commonMistakesAr: [
      'الامتناع عن دواء منقذ للحياة بسبب وسوسة حول مادة حافظة غير مسكرة لا بديل لها.',
      'إجراء تجارب طبية أو وصفات أعشاب مجهولة على المرضى دون ترخيص طبي.',
      'رفض تطعيم الأطفال اعتماداً على شائعات غير علمية على وسائل التواصل.',
    ],
    commonMistakesEn: [
      'Refusing life-saving medication over unfounded fears of trace non-intoxicating preservatives.',
      'Relying on unlicensed herbal cures instead of qualified medical specialists.',
      'Skipping childhood immunizations due to online misinformation.',
    ],
    summaryByLocale: {
      ar: 'وجوب التداوي، الإذن الطبي، حكم الأدوية المحتوية على جيلاتين أو كحول مذيب، وحكم التطعيمات.',
      en: 'Seeking treatment, informed consent, gelatin/alcohol in medicines, and preventive vaccines.',
      es: 'Deber de tratarse, consentimiento médico, ingredientes farmacéuticos y vacunas.',
      fr: 'Devoir de se soigner, consentement médical, excipients pharmaceutiques et vaccins.',
      nl: 'Plicht tot behandeling, toestemming, medicijnbestanddelen en vaccinaties.',
      de: 'Heilbehandlung, Einwilligung, Arzneistoffe (Gelatine/Alkohol) und Impfungen.',
      tr: 'Tedavi olma, hasta onamı, ilaçlardaki alkol/jelatin hükmü ve koruyucu aşılar.',
      id: 'Hukum berobat, persetujuan medis, gelatin/alkohol dalam obat, dan vaksinasi.',
      it: 'Dovere di curarsi, consenso informato, eccipienti farmaceutici e vaccini.',
    },
    references: [
      {
        bookAr: 'توصيات المنظمة الإسلامية للعلوم الطبية وفتاوى دار الإفتاء المصرية في التداوي واللقاحات',
        bookEn: 'Islamic Organization for Medical Sciences & Dar al-Ifta Medical Fatwas',
        authorAr: 'مجمع البحوث الإسلامية بالأزهر ودار الإفتاء المصرية',
        authorEn: 'Al-Azhar Islamic Research Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '«تَدَاوَوْا عِبَادَ اللَّهِ، فَإِنَّ اللَّهَ لَمْ يَضَعْ دَاءً إِلَّا وَضَعَ لَهُ دَوَاءً» — سنن أبي داود والترمذي',
    studioQuoteEn: '“Seek medical treatment, O servants of Allah, for Allah created a cure for every disease.” — Sahih Hadith',
    keywords: ['التداوي', 'الأدوية', 'الجيلاتين', 'الكحول في الدواء', 'التطعيمات', 'اللقاحات', 'العمليات الجراحية', 'medicine', 'vaccines'],
  },
  {
    id: 'fiqh-med-organ-blood-donation',
    order: 31,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'أحكام التبرع بالدم ونقل وزراعة الأعضاء البشرية بضوابطها الشرعية',
      en: 'Blood Donation & Organ Transplantation: Strict Shariah & Ethical Safeguards',
      es: 'Donación de Sangre y Trasplante de Órganos: Garantías Éticas y Jurídicas',
      fr: 'Don du Sang et Greffe d’Organes : Garanties Éthiques et Juridiques',
      nl: 'Bloeddonatie en Orgaantransplantatie: Strenge Ethische Voorwaarden',
      de: 'Blutspende & Organtransplantation: Strenge ethische und rechtliche Regeln',
      tr: 'Kan Bağışı ve Organ Nakli: Şer’î ve Ahlaki Şartlar',
      id: 'Hukum Donor Darah & Transplantasi Organ Menurut Syariah',
      it: 'Donazione di Sangue e Trapianto di Organi: Garanzie Etiche',
    },
    subtitleAr:
      'فضل التبرع بالدم، وشروط جواز نقل الأعضاء من الحي أو بعد الوفاة الموثّقة عند الأزهر ودار الإفتاء ومجمع الفقه الدولي، وتحريم الاتجار بها.',
    subtitleEn:
      'Virtues of blood donation, strict Al-Azhar/Dar al-Ifta/Fiqh Academy safeguards for living & deceased organ donation, and total ban on organ trafficking.',
    quranEvidences: [
      {
        surah: 5,
        ayah: 32,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText: 'وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
        translationEn: 'And whoever saves one life, it is as if they had saved all of humanity.',
      },
      {
        surah: 17,
        ayah: 70,
        surahNameAr: 'سورة الإسراء',
        surahNameEn: 'Surah Al-Isra',
        arabicText: 'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ',
        translationEn: 'And We have certainly honored the children of Adam.',
      },
    ],
    hadithEvidence: {
      arabicText: '«مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ»',
      translationEn: '“Whoever relieves a believer of a hardship in this world, Allah will relieve them of a hardship on the Day of Resurrection.”',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (RA)',
      sourceAr: 'صحيح مسلم (٢٦٩٩)',
      sourceEn: 'Sahih Muslim (2699)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'الضوابط الشرعية لنقل الدم وزراعة الأعضاء البشرية',
    rulingTitleEn: 'Verified Shariah Safeguards for Blood & Organ Donation',
    steps: [
      {
        titleAr: '١. التبرع بالدم والبلازما ونخاع العظم (قُربة وصدقة عظيمة)',
        titleEn: '1. Blood, Plasma & Bone Marrow Donation (Praiseworthy Charity)',
        detailAr:
          'أجمع العلماء المعاصرون على جواز واستحباب التبرع بالدم والصفائح الدموية والنخاع لإنقاذ المصابين والمرضى، لأن الدم يتجدد تلقائياً ولا يضر بالمتبرع السليم، وهو من أعظم أبواب إحياء النفس.',
        detailEn:
          'Contemporary scholars unanimously encourage donating blood, platelets, and regenerative bone marrow to save lives, as the healthy donor’s body naturally replenishes them.',
      },
      {
        titleAr: '٢. نقل عضو متجدد أو مزدوج من حي إلى حي (كالكلية أو فص الكبد)',
        titleEn: '2. Living Donation of a Kidney or Liver Lobe',
        detailAr:
          'أجاز مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية ومجمع البحوث الإسلامية بالأزهر تبرع الحي البالغ العاقل بأحد الأعضاء المزدوجة (كإحدى الكليتين) أو جزء متجدد (كفص من الكبد) بشرط: (أ) ألا يؤدي ذلك لوفاة المتبرع أو تعطيل وظيفة أساسية لحياته، (ب) أن يكون تبرعاً محضاً برضا كامل دون بيع أو استغلال مادي، (ج) غلبة الظن الطبي بنجاح العملية للمتلقي.',
        detailEn:
          'The International Fiqh Academy, Dar al-Ifta, and Al-Azhar permit voluntary adult living donation of one kidney or a liver lobe provided: (a) it does not endanger the donor’s life or essential function, (b) it is purely charitable with zero commercial sale, and (c) medical likelihood of success is strong.',
      },
      {
        titleAr: '٣. نقل الأعضاء بعد الوفاة الموثّقة شرعاً وطبياً',
        titleEn: '3. Deceased Organ Donation Under Strict Legal & Medical Verification',
        detailAr:
          'أجازت المجامع الفقهية ودار الإفتاء المصرية نقل الأعضاء من المتوفى لإنقاذ حياة حيّ بشرط التأكد القاطع من تحقق الوفاة التامة عبر لجنة طبية متخصصة مستقلة (غير فريق الزراعة)، ووجود وصية سابقة موثّقة من المتوفى أو إذن ورثته الشرعيين، مع حفظ كرامة الجسد التامة ومنع التمثيل به، وتحريم نقل الأعضاء التناسلية الحاملة للصفات الوراثية حفظاً للأنساب.',
        detailEn:
          'Fiqh councils and Dar al-Ifta permit deceased organ donation strictly after independent medical verification of complete death, prior documented consent or family authorization, dignified surgical handling, and complete prohibition of transplanting reproductive organs to safeguard lineage.',
      },
      {
        titleAr: '٤. التحريم القطعي لبيع الأعضاء البشرية والاتجار بها',
        titleEn: '4. Absolute Prohibition of Selling or Trafficking Human Organs',
        detailAr:
          'أجمعت كل المجامع الفقهية ودار الإفتاء والأزهر على تحريم بيع الأعضاء البشرية أو السمسرة فيها تحريماً قاطعاً؛ لأن جسم الإنسان مكرّم ومملوك لله عز وجل وليس سلعةً للبيع والشراء.',
        detailEn:
          'All Islamic councils unanimously forbid buying, selling, or brokering human organs; the human body is an honored trust from Allah, never a commodity.',
      },
    ],
    madhhabNoteAr:
      'كما يُراعي الفقه الأزهري احترام قناعة من يتورع عن الوصية بأعضائه بعد الوفاة أخذاً بقول بعض العلماء المتورعين (كالشيخ الشعراوي رحمه الله في عدم ملكية الإنسان لجسده)، مع التأكيد على أن فتوى المجامع ودار الإفتاء بالجواز المنضبط بالوصية واللجان الطبية هي المعتمدة لإنقاذ الأرواح.',
    madhhabNoteEn:
      'Al-Azhar scholarship respects both the institutional consensus permitting strictly regulated altruistic donation to save lives and personal conscientious restraint.',
    editorialSummaryAr:
      'التبرع بالدم صدقة جليلة، ونقل الأعضاء لإنقاذ حياة إنسان جائز بشروط طبية وشرعية صارمة، أما بيع الأعضاء والاتجار بها فحرام بالإجماع.',
    editorialSummaryEn:
      'Blood donation is noble charity, strictly regulated altruistic organ transplantation is permitted to save lives, and commercial organ trafficking is unanimously forbidden.',
    commonMistakesAr: [
      'دفع مبالغ مالية لفقير محتاج لشراء كليته تحت مسمى «هدية» — وهو من المتاجرة المحرمة بالإنسان.',
      'التهاون في شروط التوثيق الطبي للوفاة أو نقل عضو دون وصية أو إذن الورثة.',
      'التردد في التبرع بالدم رغم سلامة الصحة وحاجة المستشفيات الماسة لإنقاذ المصابين.',
    ],
    commonMistakesEn: [
      'Paying financially desperate individuals for kidneys disguised as “gifts.”',
      'Bypassing independent medical death verification or lawful consent.',
      'Withholding safe blood donation when hospitals urgently need it to save lives.',
    ],
    summaryByLocale: {
      ar: 'فضل التبرع بالدم، ضوابط نقل وزراعة الأعضاء عند الأزهر ومجمع الفقه الدولي، وتحريم بيع الأعضاء.',
      en: 'Blood donation, Al-Azhar & Fiqh Academy safeguards for organ transplantation, and ban on organ sales.',
      es: 'Donación de sangre, garantías para trasplantes de órganos y prohibición de su venta.',
      fr: 'Don du sang, conditions strictes de greffe d’organes et interdiction du commerce d’organes.',
      nl: 'Bloeddonatie, strikte voorwaarden voor orgaantransplantatie en verbod op orgaanhandel.',
      de: 'Blutspende, strenge Regeln für Organtransplantation und Verbot des Organhandels.',
      tr: 'Kan bağışı, organ naklinin şer’î şartları ve organ ticaretinin kesin haramlığı.',
      id: 'Hukum donor darah, syarat ketat transplantasi organ, dan haramnya jual beli organ.',
      it: 'Donazione di sangue, condizioni rigorose per trapianti e divieto di commercio di organi.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ٢٦ في انتفاع الإنسان بأعضاء جسم إنسان آخر، وفتاوى دار الإفتاء',
        bookEn: 'International Islamic Fiqh Academy Resolution #26 & Dar al-Ifta Organ Donation Fatwas',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '﴿وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾ — سورة المائدة: ٣٢',
    studioQuoteEn: '“Whoever saves one life, it is as if they had saved all of humanity.” — Surah Al-Ma’idah 5:32',
    keywords: ['التبرع بالدم', 'زراعة الأعضاء', 'نقل الأعضاء', 'بيع الأعضاء', 'الكلى', 'الكبد', 'organ donation', 'blood donation'],
  },
  {
    id: 'fiqh-med-cosmetic-reconstructive',
    order: 32,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'الجراحات الترميمية والتجميلية وتقويم الأسنان والليزر والحروق',
      en: 'Reconstructive vs. Cosmetic Surgery, Orthodontics & Laser Care',
      es: 'Cirugía Reconstructiva y Estética, Ortodoncia y Láser',
      fr: 'Chirurgie Réparatrice vs Esthétique, Orthodontie et Laser',
      nl: 'Reconstructieve vs. Cosmetische Chirurgie, Orthodontie en Laser',
      de: 'Rekonstruktive vs. ästhetische Chirurgie, Kieferorthopädie & Laser',
      tr: 'Rekonstrüktif ve Estetik Cerrahi, Ortodonti ve Lazer Uygulamaları',
      id: 'Bedah Rekonstruksi vs Kosmetik, Behel Gigi & Perawatan Laser',
      it: 'Chirurgia Ricostruttiva vs Estetica, Ortodonzia e Laser',
    },
    subtitleAr:
      'الفرق الشرعي الواضح بين الجراحة التجميلية الحاجية لإزالة العيوب والحروق وتقويم الأسنان وبين التجميل التحسيني المغيّر لخلق الله.',
    subtitleEn:
      'The decisive distinction between permissible reconstructive treatment for defects/burns/braces versus prohibited vanity alteration.',
    quranEvidences: [
      {
        surah: 95,
        ayah: 4,
        surahNameAr: 'سورة التين',
        surahNameEn: 'Surah At-Tin',
        arabicText: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ',
        translationEn: 'We have certainly created the human being in the best of stature.',
      },
    ],
    hadithEvidence: {
      arabicText: 'عن عرفجة بن أسعد رضي الله عنه: «أُصِيبَ أَنْفُهُ يَوْمَ الْكُلَابِ فَاتَّخَذَ أَنْفًا مِنْ وَرِقٍ، فَأَنْتَنَ عَلَيْهِ، فَأَمَرَهُ النَّبِيُّ ﷺ فَاتَّخَذَ أَنْفًا مِنْ ذَهَبٍ»',
      translationEn: 'Arfajah ibn As’ad’s nose was severed in battle; when a silver prosthesis tarnished, the Prophet ﷺ instructed him to wear a gold prosthetic nose.',
      narratorAr: 'عن عرفجة بن أسعد رضي الله عنه',
      narratorEn: 'Narrated by Arfajah ibn As’ad (RA)',
      sourceAr: 'سنن أبي داود (٤٢٣٢) والترمذي (١٧٧٠) والنسائي — حديث حسن',
      sourceEn: 'Sunan Abu Dawud (4232) & al-Tirmidhi (1770) — Hasan',
      gradeAr: 'حسن صحيح',
      gradeEn: 'Hasan Sahih',
    },
    rulingTitleAr: 'الميزان الشرعي لعمليات التجميل والعلاج الجلدي والأسنان',
    rulingTitleEn: 'Shariah Criteria for Cosmetic, Dental & Dermatological Procedures',
    steps: [
      {
        titleAr: '١. الجراحة التجميلية الحاجية والترميمية (جائزة بالاتفاق)',
        titleEn: '1. Reconstructive & Corrective Surgery (Unanimously Permitted)',
        detailAr:
          'يجوز شرعاً كل إجراء طبي يعيد العضو إلى خلقته السوية أو يزيل عيباً خلقياً أو تشوهاً ناتجاً عن حادث أو حريق أو مرض (كالشفة الأرنبية، آثار الحروق، اعوجاج الحاجز الأنفي، إصلاح الجفن المتدلي المؤذي للرؤية، أو تكميم المعدة لعلاج السمنة المرضية المهددة للصحة بإشراف طبي).',
        detailEn:
          'Restoring normal form or removing congenital anomalies, burn scars, accident disfigurement, deviated septums, vision-obstructing eyelids, or medically prescribed bariatric surgery for severe obesity is unanimously permissible.',
      },
      {
        titleAr: '٢. تقويم الأسنان وعلاجها وتبييضها الآمن (جائز)',
        titleEn: '2. Orthodontics (Braces) & Restorative Dental Care (Permissible)',
        detailAr:
          'تقويم الأسنان المعوجة أو المتراكبة أو المتباعدة بشكل لافت، وزراعة الأسنان المفقودة، وتنظيفها وتبييضها الآمن دون برد مفرط يضر بالمينا — جائز شرعاً؛ لأنه إزالة عيب وردّ للخلقة المعتادة وليس تفليجاً محرماً.',
        detailEn:
          'Braces for misaligned teeth, implants for missing teeth, and safe cleaning/whitening without damaging healthy enamel are completely permissible restorative care.',
      },
      {
        titleAr: '٣. الجراحة التجميلية التحسينية المحضة (ممنوعة)',
        titleEn: '3. Purely Elective Vanity Alteration (Prohibited)',
        detailAr:
          'يحرم إجراء جراحات تغيير ملامح الوجه أو الجسم السليم لمجرد اتباع صيحات الموضة أو التشبه بالمشاهير أو تدليس العمر والزواج (كتغيير شكل الأنف السليم أو نفخ الشفاه المبالغ فيه أو الوشم الدائم)، لاندراجه في تغيير خلق الله وتعريض الجسد لمخاطر جراحية بلا حاجة.',
        detailEn:
          'Altering healthy natural features purely to chase beauty trends, imitate celebrities, or permanently tattooing the skin is prohibited as unjustified alteration and unnecessary medical risk.',
      },
      {
        titleAr: '٤. إزالة الشعر بالليزر وعلاج البشرة',
        titleEn: '4. Laser Hair Removal & Dermatology',
        detailAr:
          'إزالة الشعر غير المرغوب فيه بالليزر (كالوجه أو الذراعين أو الساقين) جائزة إذا كانت آمنة طبياً ولم تتضمن كشف العورة المغلظة لغير ضرورة طبية (وتتوفر أجهزة منزلية أو ذاتية تغني عن كشف العورة).',
        detailEn:
          'Medically safe laser hair removal and dermatological skin care are permissible provided modesty rules are respected and unnecessary exposure of private areas is avoided.',
      },
    ],
    madhhabNoteAr:
      'قرّر مجمع الفقه الإسلامي الدولي (القرار ١٧٣) ودار الإفتاء المصرية أن «إزالة العيب والتشوه وإعادة الخلقة لأصلها السويّ» هو الحد الفاصل بين التداوي المشروع وتغيير خلق الله الممنوع.',
    madhhabNoteEn:
      'International Islamic Fiqh Academy Resolution #173 and Dar al-Ifta draw the clear line: restoring normal health/form is lawful treatment; altering healthy features for vanity is prohibited.',
    editorialSummaryAr:
      'إصلاح العيوب الخلقية والحروق وتقويم الأسنان وعلاج السمنة المرضية كلها جائزة ومشروعة، والرضا بخلقة الله السوية وحفظ الجسد من المبالغات التجميلية زينة المؤمن.',
    editorialSummaryEn:
      'Reconstructive surgery, braces, and medical care are fully lawful, while gratitude for healthy natural features protects dignity and wellbeing.',
    commonMistakesAr: [
      'الانسياق وراء فلاتر وسائل التواصل لإجراء عمليات تغيير ملامح سليمة لا عيب فيها.',
      'التساهل في كشف العورة المغلظة في مراكز التجميل لإزالة الشعر بالليزر دون حاجة علاجية.',
      'التحرج غير المبرر من تقويم الأسنان أو علاج آثار الحروق والتشوهات الخلقية.',
    ],
    commonMistakesEn: [
      'Undergoing unnecessary cosmetic alterations pressured by social media filters.',
      'Exposing private awrah in cosmetic clinics for non-medical hair removal.',
      'Hesitating to get medically helpful braces or reconstructive burn care.',
    ],
    summaryByLocale: {
      ar: 'الفرق الشرعي بين الجراحة الترميمية الحاجية والتجميل المحض، وتقويم الأسنان، وإزالة الشعر بالليزر.',
      en: 'Reconstructive vs. purely cosmetic surgery, orthodontics, and safe laser dermatology.',
      es: 'Cirugía reconstructiva frente a estética, ortodoncia y depilación láser.',
      fr: 'Chirurgie réparatrice vs esthétique, orthodontie et épilation laser.',
      nl: 'Reconstructieve vs. cosmetische chirurgie, beugels en laserbehandeling.',
      de: 'Rekonstruktive vs. rein ästhetische Chirurgie, Zahnspangen und Laser.',
      tr: 'Tedavi amaçlı estetik ile keyfî estetik farkı, diş teli ve lazer epilasyon.',
      id: 'Perbedaan operasi rekonstruksi dan kosmetik, behel gigi, serta perawatan laser.',
      it: 'Chirurgia ricostruttiva vs estetica, ortodonzia e depilazione laser.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ١٧٣ في الجراحة التجميلية، وفتاوى دار الإفتاء',
        bookEn: 'International Fiqh Academy Resolution #173 on Plastic Surgery & Dar al-Ifta',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '﴿لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ﴾ — سورة التين: ٤',
    studioQuoteEn: '“We have certainly created humanity in the best of stature.” — Surah At-Tin 95:4',
    keywords: ['عمليات التجميل', 'الجراحة الترميمية', 'تقويم الأسنان', 'الليزر', 'تكميم المعدة', 'الحروق', 'cosmetic surgery', 'orthodontics'],
  },
  {
    id: 'fiqh-med-mental-health-psychiatry',
    order: 33,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'الطب النفسي والعلاج الدوائي والفرق بين المرض النفسي وضعف الإيمان',
      en: 'Psychiatry, Mental Health Medicine & Faith Without Stigma',
      es: 'Psiquiatría, Medicación y Salud Mental sin Estigma',
      fr: 'Psychiatrie, Médicaments et Santé Mentale sans Stigmatisation',
      nl: 'Psychiatrie, Medicatie en Mentale Gezondheid zonder Taboe',
      de: 'Psychiatrie, Medikation und seelische Gesundheit ohne Stigma',
      tr: 'Psikiyatri, İlaç Tedavisi ve Ruh Sağlığında İman-Tıp Dengesi',
      id: 'Psikiatri, Terapi Obat & Kesehatan Mental Tanpa Stigma',
      it: 'Psichiatria, Terapia Farmacologica e Salute Mentale senza Stigma',
    },
    subtitleAr:
      'التأصيل الأزهري في مشروعية زيارة الطبيب النفسي وتناول أدوية الاكتئاب والوسواس والقلق، والجمع بين الطب والسكينة الإيمانية.',
    subtitleEn:
      'Al-Azhar affirmation of seeing psychiatrists and taking prescribed medication for depression, OCD, and anxiety alongside faith and Dhikr.',
    quranEvidences: [
      {
        surah: 13,
        ayah: 28,
        surahNameAr: 'سورة الرعد',
        surahNameEn: 'Surah Ar-Ra’d',
        arabicText: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
        translationEn: 'Unquestionably, by the remembrance of Allah do hearts find tranquility.',
      },
    ],
    hadithEvidence: {
      arabicText: '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً»',
      translationEn: '“Allah has not sent down any illness except that He has also sent down its cure.”',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (RA)',
      sourceAr: 'صحيح البخاري (٥٦٧٨)',
      sourceEn: 'Sahih al-Bukhari (5678)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'رؤية الأزهر الشريف ودار الإفتاء في العلاج النفسي المعاصر',
    rulingTitleEn: 'Al-Azhar & Dar al-Ifta Guidance on Mental Health Care',
    steps: [
      {
        titleAr: '١. المرض النفسي مرض عضوي-كيميائي ونفسي وليس ضعف إيمان',
        titleEn: '1. Clinical Mental Illness Is a Medical Condition—Not Weak Faith',
        detailAr:
          'أكّد الأزهر الشريف ودار الإفتاء المصرية أن الاكتئاب الإكلينيكي، واضطراب القلق، والوسواس القهري، وثنائي القطب، أمراض حقيقية ترتبط بتوازن النواقل العصبية والضغوط الحياتية تماماً كالسكري وضغط الدم؛ فلا يجوز وصم المريض النفسي بضعف الإيمان أو لومه بقسوة.',
        detailEn:
          'Al-Azhar and Dar al-Ifta affirm that clinical depression, anxiety disorders, OCD, and bipolar disorder are genuine medical conditions linked to neurochemistry and life stress—just like diabetes or hypertension—never a moral failure or proof of weak faith.',
      },
      {
        titleAr: '٢. مشروعية زيارة الطبيب النفسي وتناول الأدوية النفسية الموصوفة',
        titleEn: '2. Seeing Psychiatrists & Taking Prescribed Medications',
        detailAr:
          'زيارة الطبيب النفسي والمعالج المختص وتناول الأدوية الموصوفة طبياً من التداوي المشروع بل الواجب عند اشتداد الأعراض أو وجود أفكار مؤذية؛ ويُحظر إيقاف الدواء النفسي فجأة دون إشراف الطبيب.',
        detailEn:
          'Consulting licensed psychiatrists and therapists and taking prescribed medications is encouraged—and vital during severe distress; never stop prescribed psychiatric medication abruptly without medical guidance.',
      },
      {
        titleAr: '٣. الوسواس القهري في الوضوء والصلاة والعقيدة (لا إثم ولا إعادة)',
        titleEn: '3. Scrupulosity & Religious OCD (No Sin, Never Repeat)',
        detailAr:
          'اتفق الفقهاء على أن المصاب بالوسواس القهري يُعرض تماماً عن شكوكه، ولا يُعيد الوضوء ولا الصلاة، ولا يؤاخذه الله بالخواطر القهرية التي ترد على ذهنه ويكرهها قلبه؛ والعلاج يجمع بين التجاهل السلوكي والمتابعة مع طبيب نفسي متخصص.',
        detailEn:
          'Jurists unanimously rule that individuals experiencing religious OCD must ignore intrusive doubts, never repeat Wudu or prayer, and feel zero guilt over unwanted intrusive thoughts—combining behavioral treatment with medical care.',
      },
      {
        titleAr: '٤. التكامل بين الطب النفسي والعبادة والرقية والتحذير من الدجالين',
        titleEn: '4. Combining Clinical Care with Faith & Rejecting Charlatans',
        detailAr:
          'الدعاء والقرآن والصحبة الصالحة والرياضة والنوم المنتظم روافد عظيمة تساند العلاج الطبي النفسي ولا تتعارض معه؛ ويحرم شرعاً اللجوء للمشعوذين والدجالين الذين يستغلون آلام المرضى النفسيين باسم السحر والمسّ.',
        detailEn:
          'Prayer, Quran, healthy sleep, and supportive companionship work hand-in-hand with clinical therapy, while turning to charlatans who exploit mental illness as “magic” is strictly forbidden.',
      },
    ],
    madhhabNoteAr:
      'الرحمة والإنصات للمصاب بالاكتئاب أو القلق ومساعدته في الوصول لطبيب نفسي ثقة من أعظم أبواب تفريج الكربات وحفظ الأرواح.',
    madhhabNoteEn:
      'Compassionately listening to someone struggling with depression and helping them access qualified care is among the noblest acts of relieving distress.',
    editorialSummaryAr:
      'العلاج النفسي طبٌّ ورحمة لا عيب فيه ولا ينتقص من إيمانك، والجمع بين الطبيب الثقة وذكر الله هو طريق العافية والسكينة.',
    editorialSummaryEn:
      'Mental health care is compassionate medicine without shame; uniting qualified clinical care with remembrance of Allah leads to lasting healing.',
    commonMistakesAr: [
      'قول البعض للمكتئب «أنت بعيد عن ربنا» مما يضاعف شعوره بالذنب واليأس.',
      'تفسير كل اكتئاب أو قلق أو فصام على أنه سحر أو مسّ والذهاب لغير الأطباء.',
      'إيقاف أدوية الاكتئاب أو الوسواس فجأة بعد أول تحسّن دون مراجعة الطبيب المعالج.',
    ],
    commonMistakesEn: [
      'Telling a depressed person “you just lack faith,” deepening despair and guilt.',
      'Blaming clinical depression or psychosis on sorcery instead of consulting a psychiatrist.',
      'Stopping psychiatric medication abruptly once initial relief appears.',
    ],
    summaryByLocale: {
      ar: 'موقف الأزهر ودار الإفتاء من الطب النفسي وأدوية الاكتئاب والوسواس القهري والتحذير من الدجالين.',
      en: 'Al-Azhar & Dar al-Ifta endorsement of psychiatry, depression/OCD treatment, and ending stigma.',
      es: 'Respaldo de Al-Azhar a la psiquiatría, tratamiento de depresión y TOC sin estigma.',
      fr: 'Soutien d’Al-Azhar à la psychiatrie et au traitement de la dépression et des TOC.',
      nl: 'Al-Azhar-steun voor psychiatrie en behandeling van depressie en dwanggedachten.',
      de: 'Al-Azhar-Zustimmung zu Psychiatrie und Behandlung von Depressionen und Zwangsstörungen.',
      tr: 'El-Ezher’in psikiyatri, depresyon ve vesvese/OKB tedavisine desteği.',
      id: 'Dukungan Al-Azhar terhadap psikiatri, pengobatan depresi, dan terapi waswas/OCD.',
      it: 'Sostegno di Al-Azhar alla psichiatria e alla cura di depressione e DOC senza stigma.',
    },
    references: [
      {
        bookAr: 'بيانات مركز الأزهر العالمي للفتوى ودار الإفتاء في الصحة النفسية ومواجهة الاكتئاب',
        bookEn: 'Al-Azhar Global Fatwa Center & Dar al-Ifta Statements on Mental Health',
        authorAr: 'مركز الأزهر العالمي للفتوى ودار الإفتاء المصرية',
        authorEn: 'Al-Azhar Fatwa Center & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً» — صحيح البخاري',
    studioQuoteEn: '“Allah has not sent down any illness without sending down its cure.” — Sahih al-Bukhari',
    keywords: ['الطب النفسي', 'الاكتئاب', 'الوسواس القهري', 'الأدوية النفسية', 'الطبيب النفسي', 'الصحة النفسية', 'psychiatry', 'mental health', 'depression', 'ocd'],
  },
  {
    id: 'fiqh-med-pregnancy-ivf-abortion',
    order: 34,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'فقه الحمل والولادة وتنظيم الأسرة وأطفال الأنابيب والإجهاض العلاجي',
      en: 'Pregnancy, Family Planning, IVF/ICSI & Therapeutic Abortion Safeguards',
      es: 'Embarazo, Planificación Familiar, FIV y Garantías del Aborto Terapéutico',
      fr: 'Grossesse, Planification Familiale, FIV et Règles sur l’Avortement Thérapeutique',
      nl: 'Zwangerschap, Gezinsplanning, IVF en Regels voor Medische Abortus',
      de: 'Schwangerschaft, Familienplanung, IVF und medizinischer Abbruch',
      tr: 'Gebelik, Aile Planlaması, Tüp Bebek (IVF) ve Tıbbi Kürtaj Sınırları',
      id: 'Fikih Kehamilan, KB, Bayi Tabung (IVF) & Aborsi Medis Darurat',
      it: 'Gravidanza, Pianificazione Familiare, FIVET e Aborto Terapeutico',
    },
    subtitleAr:
      'ضوابط تنظيم النسل المؤقت بالتراضي، شروط الحقن المجهري وأطفال الأنابيب لحفظ الأنساب، وأحكام الإجهاض العلاجي قبل وبعد ١٢٠ يوماً.',
    subtitleEn:
      'Consensual temporary family planning, strict marital lineage conditions for IVF/ICSI, and therapeutic abortion boundaries before/after 120 days.',
    quranEvidences: [
      {
        surah: 23,
        ayah: 12,
        endAyah: 14,
        surahNameAr: 'سورة المؤمنون',
        surahNameEn: 'Surah Al-Mu’minun',
        arabicText: 'ثُمَّ أَنشَأْنَاهُ خَلْقًا آخَرَ ۚ فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ',
        translationEn: 'Then We developed him into another creation; so blessed is Allah, the best of creators.',
      },
    ],
    hadithEvidence: {
      arabicText: 'عن جابر بن عبد الله رضي الله عنهما قال: «كُنَّا نَعْزِلُ وَالْقُرْآنُ يَنْزِلُ»',
      translationEn: 'Jabir ibn Abdullah (RA) reported: “We used to practice birth spacing (Azl) while the Quran was still being revealed.”',
      narratorAr: 'عن جابر بن عبد الله رضي الله عنهما',
      narratorEn: 'Narrated by Jabir ibn Abdullah (RA)',
      sourceAr: 'صحيح البخاري (٥٢٠٨) وصحيح مسلم (١٤٤٠)',
      sourceEn: 'Sahih al-Bukhari (5208) & Sahih Muslim (1440)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon',
    },
    rulingTitleAr: 'قرارات الأزهر ودار الإفتاء ومجمع الفقه في الطب الإنجابي',
    rulingTitleEn: 'Al-Azhar, Dar al-Ifta & Fiqh Academy Rulings on Reproductive Medicine',
    steps: [
      {
        titleAr: '١. تنظيم الأسرة المؤقت بالتراضي بين الزوجين (جائز)',
        titleEn: '1. Temporary Family Planning by Mutual Consent (Permissible)',
        detailAr:
          'أفتى الأزهر الشريف ودار الإفتاء ومجمع الفقه الإسلامي بجواز استخدام وسائل تنظيم الحمل المؤقتة والآمنة طبياً برضا الزوجين للمباعدة بين الولادات أو رعاية صحة الأم وتربية الأبناء، بينما يحرم التعقيم الدائم إلا لضرورة طبية قاهرة يقررها أطباء ثقات.',
        detailEn:
          'Al-Azhar, Dar al-Ifta, and the Fiqh Academy permit safe, reversible contraception by mutual spousal consent for maternal health and child-rearing, prohibiting permanent sterilization except for compelling medical necessity.',
      },
      {
        titleAr: '٢. أطفال الأنابيب والحقن المجهري (جائز بضابط حفظ النسب الصارم)',
        titleEn: '2. IVF & ICSI (Permissible Strictly Within Marriage)',
        detailAr:
          'يجوز التلقيح الصناعي وأطفال الأنابيب والحقن المجهري لعلاج العقم بشرط قاطع لا يقبل التهاون: أن تكون النطفة من الزوج والبويضة من زوجته الشرعية في حال قيام الزوجية الفعلية وتُزرع في رحم نفس الزوجة بإشراف مركز طبي مأمون يمنع اختلاط الأنساب، ويحرم بالإجماع الاستعانة بطرف ثالث (متبرع أو أم بديلة/تأجير أرحام).',
        detailEn:
          'IVF and ICSI are lawful strictly using the husband’s sperm and his lawful wife’s egg implanted into her own womb during active marriage at a trustworthy clinic; third-party donors and surrogacy are unanimously prohibited to safeguard lineage.',
      },
      {
        titleAr: '٣. ضوابط الإجهاض العلاجي (قبل ١٢٠ يوماً وبعد نفخ الروح)',
        titleEn: '3. Therapeutic Abortion Boundaries (Before & After 120 Days)',
        detailAr:
          'الأصل حرمة الإجهاض صيانةً للحياة الإنسانية. وبعد نفخ الروح (مرور ١٢٠ يوماً) يحرم الإجهاض قطعاً إلا في حالة واحدة نادرة: أن يقرر أطباء ثقات أن استمرار الحمل يُشكّل خطراً محققاً على حياة الأم (فتُقدّم حياة الأم الأصل على الجنين). أما قبل ١٢٠ يوماً فلا يُباح إلا لعذر طبي جسيم يقرره الأطباء المختصون كتشوه خلقي خطير غير قابل للعلاج يهدد الحياة.',
        detailEn:
          'Abortion is fundamentally prohibited; after ensoulment (120 days), it is forbidden except when trustworthy physicians confirm continuing pregnancy poses a definite threat to the mother’s life. Before 120 days, it is considered strictly for grave, verified medical reasons confirmed by specialist committees.',
      },
    ],
    madhhabNoteAr:
      'صيانة النسب البشري وحماية صحة الأم والجنين من المقاصد الخمسة الكبرى للشريعة الإسلامية، ولذلك جاءت قرارات المجامع الفقهية دقيقة وصارمة في قضايا الإنجاب الطبي.',
    madhhabNoteEn:
      'Preserving both human lineage and maternal/fetal health stands at the heart of Shariah’s higher objectives.',
    editorialSummaryAr:
      'تنظيم الأسرة المؤقت بالتراضي جائز، والحقن المجهري مباح بين الزوجين فقط دون أي طرف ثالث، والإجهاض محرم إلا لضرورة طبية قاهرة يقررها أطباء ثقات.',
    editorialSummaryEn:
      'Reversible consensual family planning is lawful, IVF/ICSI is strictly confined to husband and wife with zero third-party involvement, and abortion is forbidden outside grave verified medical necessity.',
    commonMistakesAr: [
      'الاستعانة بتأجير الأرحام أو تبرع البويضات — وهو محرم بالإجماع لاختلاط الأنساب.',
      'اللجوء للإجهاض بدعوى الخوف من الرزق أو ضيق العيش — والله هو الرزاق.',
      'إهمال الحامل المتابعة الطبية أو إرهاق نفسها بالصوم رغم تحذير طبيبها.',
    ],
    commonMistakesEn: [
      'Using surrogacy or donor eggs/sperm, which is unanimously prohibited.',
      'Seeking abortion out of fear of financial hardship.',
      'Neglecting prenatal care or fasting against obstetric advice.',
    ],
    summaryByLocale: {
      ar: 'أحكام تنظيم الأسرة المؤقت، ضوابط الحقن المجهري وأطفال الأنابيب، وحدود الإجهاض العلاجي.',
      en: 'Consensual family planning, strict IVF/ICSI lineage rules, and therapeutic abortion boundaries.',
      es: 'Planificación familiar, FIV estrictamente conyugal y límites del aborto terapéutico.',
      fr: 'Planification familiale, FIV strictement conjugale et limites de l’avortement thérapeutique.',
      nl: 'Gezinsplanning, strikt echtelijke IVF en grenzen voor medische abortus.',
      de: 'Familienplanung, streng eheliche IVF und Grenzen des medizinischen Abbruchs.',
      tr: 'Aile planlaması, tüp bebekte nesep şartları ve tıbbi kürtaj sınırları.',
      id: 'Hukum KB, bayi tabung (IVF) khusus suami-istri, dan batas aborsi medis.',
      it: 'Pianificazione familiare, FIVET strettamente coniugale e limiti dell’aborto terapeutico.',
    },
    references: [
      {
        bookAr: 'قرارات مجمع الفقه الإسلامي الدولي (١٦، ٣٩) وفتاوى دار الإفتاء والأزهر في الطب الإنجابي',
        bookEn: 'International Fiqh Academy Resolutions (#16, #39) & Al-Azhar/Dar al-Ifta Rulings',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '﴿فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ﴾ — سورة المؤمنون: ١٤',
    studioQuoteEn: '“So blessed is Allah, the best of creators.” — Surah Al-Mu’minun 23:14',
    keywords: ['تنظيم الأسرة', 'الحقن المجهري', 'أطفال الأنابيب', 'الإجهاض', 'الحمل والولادة', 'تأجير الأرحام', 'ivf', 'family planning', 'abortion'],
  },
  {
    id: 'fiqh-med-end-of-life-brain-death',
    order: 35,
    moduleId: 'contemporary_medical',
    title: {
      ar: 'أحكام الإنعاش القلبي وموت الدماغ ورفع الأجهزة والأدوية المسكنة',
      en: 'CPR, Brain Death, Life Support & Palliative Pain Relief',
      es: 'RCP, Muerte Cerebral, Soporte Vital y Cuidados Paliativos',
      fr: 'Réanimation, Mort Cérébrale, Assistance Vitale et Soins Palliatifs',
      nl: 'Reanimatie, Hersendood, Levensondersteuning en Palliatieve Zorg',
      de: 'Wiederbelebung, Hirntod, Lebenserhaltung und Palliativpflege',
      tr: 'Kalp Masajı, Beyin Ölümü, Yaşam Destek Cihazları ve Palyatif Bakım',
      id: 'Hukum CPR, Mati Batang Otak, Alat Bantu Hidup & Perawatan Paliatif',
      it: 'RCP, Morte Cerebrale, Supporto Vitale e Cure Palliative',
    },
    subtitleAr:
      'قرار مجمع الفقه الإسلامي الدولي والأزهر في علامات الوفاة وموت جذع الدماغ، وضوابط رفع أجهزة الإنعاش، وتحريم القتل الرحيم.',
    subtitleEn:
      'International Fiqh Academy & Al-Azhar rulings on brain death, discontinuing futile life support, compassionate palliative care, and banning euthanasia.',
    quranEvidences: [
      {
        surah: 3,
        ayah: 145,
        surahNameAr: 'سورة آل عمران',
        surahNameEn: 'Surah Al-Imran',
        arabicText: 'وَمَا كَانَ لِنَفْسٍ أَن تَمُوتَ إِلَّا بِإِذْنِ اللَّهِ كِتَابًا مُّؤَجَّلًا',
        translationEn: 'No soul can die except by permission of Allah at a decree determined.',
      },
    ],
    hadithEvidence: {
      arabicText: '«لَا يَتَمَنَّيَنَّ أَحَدُكُمُ الْمَوْتَ لِضُرٍّ نَزَلَ بِهِ، فَإِنْ كَانَ لَا بُدَّ مُتَمَنِّيًا فَلْيَقُلِ: اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي»',
      translationEn: '“None of you should wish for death due to a calamity; if one must say something, let them pray: O Allah, keep me alive so long as life is good for me, and take my soul when death is better for me.”',
      narratorAr: 'عن أنس بن مالك رضي الله عنه',
      narratorEn: 'Narrated by Anas ibn Malik (RA)',
      sourceAr: 'صحيح البخاري (٥٦٧١) وصحيح مسلم (٢٦٨٠)',
      sourceEn: 'Sahih al-Bukhari (5671) & Sahih Muslim (2680)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon',
    },
    rulingTitleAr: 'المعايير الفقهية والطبية لرعاية نهاية الحياة',
    rulingTitleEn: 'Jurisprudential & Clinical Standards for End-of-Life Care',
    steps: [
      {
        titleAr: '١. قرار مجمع الفقه الإسلامي في تحقق الوفاة وأجهزة الإنعاش',
        titleEn: '1. Clinical Verification of Death & Life-Support Machines',
        detailAr:
          'قرّر مجمع الفقه الإسلامي الدولي (القرار ١٧) أن الإنسان يُعدّ متوفى شرعاً وتترتب أحكام الوفاة إذا توقف قلبه وتنفسه توقفاً تاماً لا رجعة فيه، أو تعطل دماغه وجذع الدماغ تعطلاً تاماً لا رجعة فيه بإقرار لجنة من ثلاثة أطباء اختصاصيين مهرة؛ وعندئذٍ يجوز رفع أجهزة الإنعاش الصناعي ولو كان القلب ينبض آلياً بفعل الجهاز.',
        detailEn:
          'International Fiqh Academy Resolution #17 rules that death is confirmed either by irreversible cessation of heart and respiration or irreversible total cessation of all brain/brainstem functions certified by a committee of three specialist physicians; only then may artificial life support be withdrawn.',
      },
      {
        titleAr: '٢. التحريم القطعي لـ «القتل الرحيم» (Euthanasia)',
        titleEn: '2. Absolute Prohibition of Active Euthanasia',
        detailAr:
          'يحرم بالإجماع إعطاء المريض الميئوس من شفائه جرعةً قاتلة لإنهاء حياته (ما يُسمّى بالقتل الرحيم أو المساعدة على الانتحار)، لأن النفس ملك لله وحده ولا يجوز تعجيل إزهاقها بأي ذريعة.',
        detailEn:
          'Administering lethal medication to end a terminally ill patient’s life (active euthanasia or assisted suicide) is unanimously forbidden; life belongs solely to Allah.',
      },
      {
        titleAr: '٣. مشروعية العلاج التلطيفي والمسكنات القوية للآلام المبرّحة',
        titleEn: '3. Permissibility of Palliative Care & Strong Pain Relief',
        detailAr:
          'يجوز بل يُستحب إعطاء مرضى الأورام والآلام المبرّحة المسكنات القوية (ولو من المشتقات المورفينية بضبط طبي دقيق) بقصد تسكين الألم وحفظ كرامة المريض وراحته لا بقصد إنهاء الحياة، مع استمرار التغذية والرعاية الإنسانية والرفق والذكر وتلاوة القرآن بجواره.',
        detailEn:
          'Providing compassionate palliative care and physician-monitored strong painkillers (including prescribed opioids) to relieve severe suffering—without intent to hasten death—is fully permissible alongside nutrition, tenderness, and gentle remembrance of Allah.',
      },
    ],
    madhhabNoteAr:
      'الفرق الدقيق الذي يضبط رعاية العناية المركزة: القتل الرحيم حرام بالإجماع، بينما التوقف عن إجراءات إنعاش عبثية لا تفيد بعد تحقق الموت التام بتقرير لجنة طبية متخصصة جائز شرعاً، والرحمة بالمريض وتسكين ألمه واجب إنساني وشرعي.',
    madhhabNoteEn:
      'Active euthanasia is strictly forbidden, while discontinuing futile mechanical support after specialist-certified death is permitted, and relieving pain is a compassionate duty.',
    editorialSummaryAr:
      'حفظ كرامة المريض وتخفيف آلامه بالرعاية التلطيفية واجب رحيم، والقتل الرحيم محرم بالإجماع، وقرار رفع الأجهزة لا يكون إلا بعد تقرير لجنة طبية متخصصة بثبوت الوفاة التامة.',
    editorialSummaryEn:
      'Honoring patient dignity through palliative care is a duty, active euthanasia is strictly prohibited, and withdrawing life support requires independent specialist certification of complete death.',
    commonMistakesAr: [
      'الخلط بين «العلاج التلطيفي لتسكين الألم» (المشروع الرحيم) وبين «القتل الرحيم» (المحرم قطعاً).',
      'اتخاذ قرار رفع أجهزة العناية بقرار فردي عاطفي دون تقرير لجنة طبية متخصصة.',
      'حرمان المريض في ساعاته الأخيرة من الرفق والسكينة وتذكيره اللطيف بالله.',
    ],
    commonMistakesEn: [
      'Confusing compassionate palliative pain relief with prohibited active euthanasia.',
      'Making life-support withdrawal decisions without formal specialist medical committee verification.',
      'Neglecting emotional warmth, dignity, and gentle spiritual comfort at life’s end.',
    ],
    summaryByLocale: {
      ar: 'قرار مجمع الفقه الإسلامي في موت الدماغ ورفع الأجهزة، العلاج التلطيفي، وتحريم القتل الرحيم.',
      en: 'Brain death and life-support standards, palliative pain relief, and prohibition of euthanasia.',
      es: 'Muerte cerebral, soporte vital, cuidados paliativos y prohibición de la eutanasia.',
      fr: 'Mort cérébrale, assistance vitale, soins palliatifs et interdiction de l’euthanasie.',
      nl: 'Hersendood, levensondersteuning, palliatieve zorg en verbod op euthanasie.',
      de: 'Hirntod, Lebenserhaltung, Palliativmedizin und Verbot aktiver Sterbehilfe.',
      tr: 'Beyin ölümü, yaşam destek cihazları, palyatif bakım ve ötanazi yasağı.',
      id: 'Hukum mati batang otak, pencabutan alat bantu, perawatan paliatif, dan larangan eutanasia.',
      it: 'Morte cerebrale, supporto vitale, cure palliative e divieto di eutanasia.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ١٧ في أجهزة الإنعاش، وفتاوى دار الإفتاء في القتل الرحيم',
        bookEn: 'International Fiqh Academy Resolution #17 & Dar al-Ifta End-of-Life Fatwas',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '﴿وَمَا كَانَ لِنَفْسٍ أَن تَمُوتَ إِلَّا بِإِذْنِ اللَّهِ كِتَابًا مُّؤَجَّلًا﴾ — سورة آل عمران: ١٤٥',
    studioQuoteEn: '“No soul can die except by Allah’s permission at an appointed time.” — Surah Al-Imran 3:145',
    keywords: ['موت الدماغ', 'رفع الأجهزة', 'أجهزة الإنعاش', 'القتل الرحيم', 'العلاج التلطيفي', 'المسكنات', 'brain death', 'life support', 'palliative', 'euthanasia'],
  },
];
