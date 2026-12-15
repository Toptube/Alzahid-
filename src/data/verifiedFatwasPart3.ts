import type { VerifiedFatwaRecord } from './verifiedFatwasData';

/**
 * Part 3 of the Verified Fatwas Encyclopedia (38 authentic institutional Fatwas):
 * - 14 Resolutions of the International Islamic Fiqh Academy (OIC – Jeddah)
 * - 14 Verified Fatwas on Muslims Abroad & Minority Fiqh (ECFR, AMJA, Al-Azhar)
 * - 10 Verified Fatwas of the Council of Senior Scholars & Classical Authorities
 */
export const VERIFIED_FATWAS_PART_3: VerifiedFatwaRecord[] = [
  // =========================================================================
  // D. INTERNATIONAL ISLAMIC FIQH ACADEMY (OIC – JEDDAH) — 14 RESOLUTIONS
  // =========================================================================
  {
    id: 'fatwa-67-iifa-electronic-contracts',
    authority: 'international_academy',
    category: 'transactions',
    questionAr: 'ما حكم العقود الإلكترونية والتوقيع الرقمي والبيع عبر الإنترنت والهاتف؟',
    questionEn: 'What is the ruling on electronic contracts, digital signatures, and online commerce?',
    rulingSummaryAr:
      'العقود المبرمة عبر الإنترنت والوسائل الإلكترونية والهاتف صحيحة وملزمة شرعاً متى استوفت أركان العقد من إيجاب وقبول ووضوح المبيع والثمن وخلوها من الغش.',
    rulingSummaryEn:
      'Contracts concluded via the internet, digital signatures, or phone are fully valid and binding when offer, acceptance, clear terms, and transparency are satisfied.',
    detailsAr:
      'أقرّ مجمع الفقه الإسلامي الدولي (القرار رقم ٥٢) صحة إجراء العقود بوسائل الاتصال الحديثة؛ فإذا تم الإيجاب والقبول عبر المواقع أو الرسائل الإلكترونية أو الضغط على زر تأكيد الشراء مع بيان المواصفات والسعر انعقد البيع ولزم الطرفين، مع ثبوت خيار العيب والوصف للمشتري.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 52) affirmed the validity of electronic contracts; digital confirmation with transparent pricing and specifications creates a binding sale with full consumer defect-return rights.',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾ (المائدة: ١).',
    evidenceEn: 'Quran (5:1): O you who believe, fulfill your contracts.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (منظمة التعاون الإسلامي – جدة) — قرار رقم ٥٢',
    sourceRefEn: 'International Islamic Fiqh Academy (OIC – Jeddah) — Resolution No. 52',
  },
  {
    id: 'fatwa-68-iifa-intellectual-property',
    authority: 'international_academy',
    category: 'transactions',
    questionAr: 'ما حكم حقوق الملكية الفكرية وبرامج الحاسوب والكتب الرقمية وتحريم القرصنة؟',
    questionEn: 'What is the ruling on intellectual property rights, software copyrights, and digital piracy?',
    rulingSummaryAr:
      'حقوق التأليف والاختراع والبرمجيات والعلامات التجارية حقوق مالية مصونة شرعاً لا يجوز الاعتداء عليها أو قرصنتها أو بيع نسخ مقلّدة منها بغير إذن أصحابها.',
    rulingSummaryEn:
      'Copyrights, patents, software licenses, and trademarks are legally protected wealth in Islam; pirating, cracking, or reselling them without permission is prohibited.',
    detailsAr:
      'قرر مجمع الفقه الإسلامي الدولي (القرار رقم ٤٣) أن الاسم التجاري وحق التأليف والابتكار والبرمجة حقوق مالية معتبرة شرعاً لأصحابها حق التصرف فيها، ويحرم الاعتداء عليها بالنسخ التجاري أو القرصنة لأن ذلك أكلٌ لجهد الناس وأموالهم بالباطل.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 43) ruled that trademarks, authorship, software, and inventions hold recognized financial value and unauthorized piracy violates Islamic property rights.',
    evidenceAr: 'قوله ﷺ: «لَا يَحِلُّ مَالُ امْرِئٍ مُسْلِمٍ إِلَّا بِطِيبِ نَفْسٍ مِنْهُ» (رواه أحمد والدارقطني وصححه الألباني).',
    evidenceEn: 'Prophetic Hadith: Another person’s property is unlawful except with their willing consent.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٤٣ في الحقوق المعنوية',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 43 on Intellectual Property',
  },
  {
    id: 'fatwa-69-iifa-islamic-sukuk',
    authority: 'international_academy',
    category: 'transactions',
    questionAr: 'ما حكم الاستثمار في الصكوك الإسلامية الشرعية والفرق بينها وبين السندات التقليدية؟',
    questionEn: 'What is the ruling on Islamic Sukuk compared to conventional interest-bearing bonds?',
    rulingSummaryAr:
      'الصكوك الإسلامية القائمة على تمويل أصول حقيقية ومشاركة في الربح والخسارة أو الإجارة والمرابحة جائزة شرعاً، بخلاف السندات التقليدية القائمة على الإقراض بفائدة ربوية.',
    rulingSummaryEn:
      'Shariah-compliant Sukuk backed by real assets, leasing, or profit-and-loss sharing are permissible, unlike conventional interest-bearing debt bonds.',
    detailsAr:
      'أجاز مجمع الفقه الإسلامي الدولي (القرار رقم ٣٠) سندات المقارضة والصكوك الاستثمارية المنضبطة شرعاً التي تمثل حصصاً شائعة في ملكية أعيان أو منافع أو مشاريع حقيقية، بحيث يتحقق العائد من النشاط الاقتصادي الفعلي لا من مجرد قرض بفائدة مضمونة.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 30) approved Shariah-compliant Sukuk representing proportional ownership in tangible assets or real ventures where returns flow from genuine economic activity.',
    evidenceAr: 'قوله تعالى: ﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾ (البقرة: ٢٧٥).',
    evidenceEn: 'Quran (2:275): Allah permitted trade and prohibited usury.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٣٠ وقرار ١٧٨ حول الصكوك',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolutions No. 30 & 178 on Sukuk',
  },
  {
    id: 'fatwa-70-iifa-zakah-stocks-shares',
    authority: 'international_academy',
    category: 'fasting_itikaf',
    questionAr: 'كيف تُحسب زكاة الأسهم في البورصة والاستثمار طويل الأجل مقابل المضاربة؟',
    questionEn: 'How is Zakah calculated on stock market shares (long-term investing vs active trading)?',
    rulingSummaryAr:
      'من يشتري الأسهم للمضاربة والبيع والشراء يُزكّي قيمتها السوقية الكاملة (٢.٥٪) كل عام، ومن يقتنيها للاستثمار طويل الأجل يُزكّي نصيب السهم من الموجودات الزكوية للشركة أو يُخرج الزكاة من أرباحها إذا كانت الشركة لا تُزكّي.',
    rulingSummaryEn:
      'Active stock traders pay 2.5% on total annual market value, whereas long-term investors pay Zakah on the company’s zakatable asset portion per share (or on net dividend returns if the firm does not pay Zakah).',
    detailsAr:
      'فصّل مجمع الفقه الإسلامي الدولي (القرار رقم ٢٨) زكاة الأسهم المباحة: فإذا كانت الشركة تُخرج الزكاة نيابةً عن المساهمين كفتهم؛ وإلا فمن كان مضارباً (متاجراً بالأسهم) زكّى كامل قيمتها السوقية كعروض التجارة بنسبة ٢.٥٪، ومن كان مستثمراً للأرباح فقط زكّى نصيبه من الأصول النقدية والبضائع دون الآلات والمباني الثابتة.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 28) distinguished active trading shares (2.5% on full market value like trade inventory) from long-term investment shares (Zakah on proportional liquid/trade assets excluding fixed machinery and buildings).',
    evidenceAr: 'قوله تعالى: ﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾ (التوبة: ١٠٣).',
    evidenceEn: 'Quran (9:103): Take from their wealth a charity by which you purify and elevate them.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٢٨ بشأن زكاة الأسهم',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 28 on Zakah of Shares',
  },
  {
    id: 'fatwa-71-iifa-zakah-rented-real-estate',
    authority: 'international_academy',
    category: 'fasting_itikaf',
    questionAr: 'هل تجب الزكاة على قيمة الشقة المؤجّرة أم على الإيجار المدّخر منها فقط؟',
    questionEn: 'Is Zakah due on the property value of a rented apartment or only on the saved rental income?',
    rulingSummaryAr:
      'لا زكاة في أصل العقار المؤجّر ولا في بيت السكن الشخصي، وإنما تجب الزكاة (٢.٥٪) على صافي الإيجار المدّخر منه إذا بلغ النصاب وحال عليه الحول مع سائر أموال المالك.',
    rulingSummaryEn:
      'No Zakah is due on the value of a personal home or leased real estate; 2.5% Zakah applies only to net saved rental income combined with other savings once reaching Nisab for one lunar year.',
    detailsAr:
      'قرر مجمع الفقه الإسلامي الدولي (القرار رقم ٢) أن العقارات والأراضي المؤجّرة ليست عروض تجارة فلا زكاة في قيمتها الرأسمالية، بل تُزكّى غلتها (الإيجار الصافي بعد المصاريف والضرائب) بنسبة ٢.٥٪ عند بلوغ النصاب ومرور الحول، أما العقارات المشتراة بنية البيع والربح فتُزكّى بقيمتها السوقية كعروض تجارة.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 2) ruled that leased buildings are income-producing assets rather than trade inventory: Zakah applies only to net saved rents (2.5% after one lunar year), whereas properties bought for resale are zakatable at market value.',
    evidenceAr: 'قوله ﷺ: «لَيْسَ عَلَى الْمُسْلِمِ فِي عَبْدِهِ وَلَا فَرَسِهِ صَدَقَةٌ» (متفق عليه)، وقيس عليه أصول القنية والتأجير.',
    evidenceEn: 'Agreed Upon: Personal-use assets are exempt from Zakah, applied by scholars to residential and leased capital assets.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٢ في زكاة العقارات المؤجرة',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 2 on Rental Property Zakah',
  },
  {
    id: 'fatwa-72-iifa-takaful-insurance',
    authority: 'international_academy',
    category: 'transactions',
    questionAr: 'ما حكم التأمين التعاوني والتكافلي مقارنةً بالتأمين التجاري؟',
    questionEn: 'What is the ruling on Cooperative (Takaful) insurance versus commercial insurance?',
    rulingSummaryAr:
      'التأمين التعاوني التكافلي القائم على التبرع والتكافل وتقاسم المخاطر جائز ومستحب شرعاً، كما يجوز الاشتراك في التأمين الإلزامي كالتأمين الصحي والسيارات عند الحاجة ورفع الضرر.',
    rulingSummaryEn:
      'Cooperative Takaful insurance built on mutual solidarity is permissible and commendable, and mandatory commercial insurance (health, auto) is permitted when required by law or genuine need.',
    detailsAr:
      'أقرّ مجمع الفقه الإسلامي الدولي (القرار رقم ٩) مشروعية التأمين التعاوني التكافلي الذي يتعاون فيه المشتركون على جبر الأضرار دون استغلال، وبيّن العلماء جواز التأمين الطبي وتأمين المركبات الإلزامي عند الحاجة أو إلزام القانون درءاً للمفاسد المترتبة على تركه.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 9) endorsed cooperative Takaful insurance built on mutual aid, while scholars permit legally required auto or medical coverage to prevent severe hardship.',
    evidenceAr: 'قوله تعالى: ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ﴾ (المائدة: ٢)، وحديث الأشعريين في المواساة والتكافل (متفق عليه).',
    evidenceEn: 'Quran (5:2) & Agreed Upon Hadith praising the Ash’ari tribe’s mutual financial solidarity.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٩ حول التأمين التعاوني',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 9 on Cooperative Insurance',
  },
  {
    id: 'fatwa-73-iifa-stem-cells-research',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما حكم استخدام الخلايا الجذعية في علاج الأمراض المستعصية والأبحاث الطبية؟',
    questionEn: 'What is the ruling on using stem cells for medical therapy and scientific research?',
    rulingSummaryAr:
      'يجوز الحصول على الخلايا الجذعية من المصادر المباحة (كالحبل السري والمشيمة والبالغين بإذنهم) واستخدامها في العلاج والبحث العلمي، ويحرم استنبات أجنة بشرية خصيصاً لتدميرها أو الاستنساخ البشري.',
    rulingSummaryEn:
      'Obtaining stem cells from lawful sources (umbilical cord, placenta, or consenting adults) for treatment and research is permissible; creating human embryos solely for destruction or human cloning is forbidden.',
    detailsAr:
      'أجاز المجمع الفقهي الإسلامي الاستفادة من الخلايا الجذعية المستخلصة من دم الحبل السري أو المشيمة أو الأنسجة البالغة أو الأجنة المجهضة تلقائياً دون تعمد، لعلاج أمراض الدم والأعصاب والأعضاء التالفة؛ مع تحريم الاستنساخ البشري والعبث بالكرامة الإنسانية.',
    detailsEn:
      'Islamic Fiqh Academies approve therapeutic stem cell use from umbilical cords, placentas, consenting adult donors, or natural miscarriages to treat severe diseases, while strictly prohibiting human cloning.',
    evidenceAr: 'قوله تعالى: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ (الإسراء: ٧٠)، وقوله ﷺ: «تَدَاوَوْا عِبَادَ اللَّهِ».',
    evidenceEn: 'Quran (17:70) on human dignity & Prophetic command to seek medical cures.',
    sourceRefAr: 'قرارات المجمع الفقهي الإسلامي الدولي — النوازل الطبية والخلايا الجذعية',
    sourceRefEn: 'International Islamic Fiqh Academy — Bioethics Resolution on Stem Cells',
  },
  {
    id: 'fatwa-74-iifa-genetic-testing-premarital',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما حكم الفحص الطبي والجيني قبل الزواج والعمل بالبصمة الوراثية (DNA)؟',
    questionEn: 'What is the ruling on premarital genetic screening and DNA testing?',
    rulingSummaryAr:
      'الفحص الطبي والجيني قبل الزواج مباح ومستحب للوقاية من الأمراض الوراثية، كما يُعتدّ بالبصمة الوراثية في الكوارث والمفقودين والمنازعات الجنائية بضوابطها، ولا تُقدّم على «الفراش الشرعي» الثابت في النسب.',
    rulingSummaryEn:
      'Premarital medical and genetic screening is permissible and encouraged to prevent hereditary disease; DNA is a valid forensic tool in disasters and missing-person cases, without overriding established lawful marital lineage.',
    detailsAr:
      'أجاز مجمع الفقه الإسلامي الدولي الفحص الطبي السابق للزواج للحفاظ على صحة الذرية مع صيانة خصوصية المعلومات، وأقرّ حجية البصمة الوراثية (DNA) في التعرف على الجثث والمفقودين وحالات التبديل في المستشفيات، مع تأكيد قاعدة «الولد للفراش» وعدم جواز التشكيك العشوائي في الأنساب.',
    detailsEn:
      'The International Fiqh Academy endorses confidential premarital health checks and recognizes DNA evidence for identifying disaster victims or hospital mix-ups while protecting established family lineage.',
    evidenceAr: 'قوله ﷺ: «الْوَلَدُ لِلْفِرَاشِ» (متفق عليه)، وقاعدة درء المفاسد وحفظ النسل والصحة.',
    evidenceEn: 'Agreed Upon Hadith establishing marital lineage alongside the Shariah objective of protecting health and offspring.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي — قرارات الوراثة والبصمة الوراثية والفحص قبل الزواج',
    sourceRefEn: 'International Islamic Fiqh Academy — Resolutions on Genetics & Premarital Screening',
  },
  {
    id: 'fatwa-75-iifa-medical-confidentiality',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما حكم إفشاء الطبيب لأسرار المريض، ومتى يجوز كشف السر الطبي؟',
    questionEn: 'What is the ruling on medical confidentiality, and when may a doctor disclose patient information?',
    rulingSummaryAr:
      'حفظ أسرار المريض واجب شرعي وأمانة مهنية يحرم إفشاؤها، ولا يُستثنى من ذلك إلا عند وجود ضرر متعدٍّ بالغ كالأمراض المعدية الخطيرة أو حماية نفس بريئة أو أمر القضاء العادل.',
    rulingSummaryEn:
      'Patient confidentiality is a binding religious and ethical trust; disclosure is prohibited except to prevent serious harm to others (such as contagious epidemics), protect an innocent life, or comply with a just court order.',
    detailsAr:
      'قرر مجمع الفقه الإسلامي الدولي (القرار رقم ٧٩) أن سر المريض أمانة في عنق الطبيب وفريق التمريض يحرم التحدث به أو نشره؛ ويُستثنى بقدر الحاجة فقط ما يدفع خطراً محققاً عن الزوج أو المجتمع كالأوبئة المعدية أو الجرائم ضد الأطفال.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 79) ruled that patient secrets are sacred trusts; limited disclosure is permitted strictly as necessary to stop severe contagious disease or protect vulnerable victims.',
    evidenceAr: 'قوله تعالى: ﴿إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا﴾ (النساء: ٥٨)، وقوله ﷺ: «الْمَجَالِسُ بِالْأَمَانَةِ».',
    evidenceEn: 'Quran (4:58): Render trusts to whom they are due, and the Hadith: Private consultations are held in trust.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٧٩ بشأن السر في المهن الطبية',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 79 on Medical Confidentiality',
  },
  {
    id: 'fatwa-76-iifa-medical-malpractice-liability',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما حكم ضمان الطبيب عند حدوث خطأ طبي أو مضاعفات أثناء العلاج؟',
    questionEn: 'When is a physician morally and legally liable for medical complications or malpractice?',
    rulingSummaryAr:
      'الطبيب الحاذق المؤهل الذي التزم بالأصول العلمية وبإذن المريض لا يضمن المضاعفات الخارجة عن إرادته؛ أما الجاهل بالمهنة أو المقصر أو المتعدي فيضمن الضرر ويُحاسب.',
    rulingSummaryEn:
      'A qualified physician following proper medical protocols with informed consent is not liable for unforeseen complications; an unqualified, negligent, or reckless practitioner is fully liable.',
    detailsAr:
      'أقرّ مجمع الفقه الإسلامي الدولي (القرار رقم ١٤٢) قاعدة العدالة الطبية: حماية الطبيب المخلص المؤهل من المساءلة عند بذل الوسع العلمي واتباع الأصول الطبية؛ ومحاسبة من يمارس الطب بغير ترخيص أو يهمل إهمالاً جسيماً يضر بالمريض.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 142) balances protecting diligent licensed doctors from unavoidable risks while holding unlicensed or grossly negligent practitioners accountable.',
    evidenceAr: 'قوله ﷺ: «مَنْ تَطَبَّبَ وَلَمْ يُعْلَمْ مِنْهُ طِبٌّ قَبْلَ ذَلِكَ فَهُوَ ضَامِنٌ» (رواه أبو داود والنسائي وحسّنه العلماء).',
    evidenceEn: 'Sunan Abi Dawud & An-Nasa’i: Whoever practices medicine without prior recognized qualification is liable for any harm caused.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ١٤٢ في ضمان الطبيب',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 142 on Physician Liability',
  },
  {
    id: 'fatwa-77-iifa-deepfakes-ai-forgery',
    authority: 'international_academy',
    category: 'contemporary',
    questionAr: 'ما حكم استخدام الذكاء الاصطناعي في التزييف العميق (Deepfake) وتقليد أصوات وصور الناس؟',
    questionEn: 'What is the ruling on using AI deepfakes to forge people’s voices, photos, or statements?',
    rulingSummaryAr:
      'استخدام الذكاء الاصطناعي لتزوير صور الناس أو تقليد أصواتهم بغير إذنهم أو تلفيق مقاطع كاذبة حرام شرعاً وبهتان عظيم وانتهاك صارخ للأعراض والحقوق.',
    rulingSummaryEn:
      'Creating unauthorized AI deepfakes, voice clones, or fabricated videos of others is strictly forbidden—combining slander, forgery, and grave violation of dignity and privacy.',
    detailsAr:
      'تؤكد قرارات المجامع الفقهية المعاصرة أن الذكاء الاصطناعي وسيلة مباحة في الخير والبحث العلمي والطب والترجمة، لكنه يصبح محرماً غليظ التحريم عند توظيفه في الغش والابتزاز والتشهير وتلفيق الأقوال للعلماء أو الأبرياء.',
    detailsEn:
      'Contemporary Fiqh academies distinguish beneficial AI uses (medicine, education, translation) from strictly forbidden deepfakes, extortion, identity fraud, and attributing false speech to innocent people.',
    evidenceAr: 'قوله تعالى: ﴿وَالَّذِينَ يُؤْذُونَ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ بِغَيْرِ مَا اكْتَسَبُوا فَقَدِ احْتَمَلُوا بُهْتَانًا وَإِثْمًا مُّبِينًا﴾ (الأحزاب: ٥٨).',
    evidenceEn: 'Quran (33:58): Those who harm believing men and women undeservedly bear the guilt of slander and manifest sin.',
    sourceRefAr: 'قرارات مجمع الفقه الإسلامي الدولي ومجمع البحوث الإسلامية — أخلاقيات الذكاء الاصطناعي',
    sourceRefEn: 'International Islamic Fiqh Academy & Al-Azhar — AI Ethics Guidelines',
  },
  {
    id: 'fatwa-78-iifa-earnest-money-urbun',
    authority: 'international_academy',
    category: 'transactions',
    questionAr: 'ما حكم «العربون» في البيع والإجارة وحجز العقارات والخدمات؟',
    questionEn: 'What is the ruling on earnest money deposits (Urbun) in sales, rentals, and bookings?',
    rulingSummaryAr:
      'يجوز بيع العربون إذا حُدّدت مدة زمنية للانتظار؛ فإن أتمّ المشتري الصفقة احتُسب العربون من الثمن، وإن تراجع عنها جاز للبائع تملّكه تعويضاً عن حبس السلعة، مع استحباب السماحة والإقالة عند العذر.',
    rulingSummaryEn:
      'Earnest money (Urbun) is permissible when a clear time limit is specified: it counts toward the price upon completion, or compensates the seller if the buyer withdraws—while kindness and refunding upon genuine hardship are encouraged.',
    detailsAr:
      'أجاز مجمع الفقه الإسلامي الدولي (القرار رقم ٧٢) بيع العربون في العقود التجارية والعقارية والخدمات بشرط تقييد فترة الانتظار بزمن محدد، مع الإشادة بخلق السماحة وإقالة النادم متى لم يلحق البائع ضرر فعلي.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 72) validated time-bound earnest deposits in commercial and real estate bookings, while commending sellers who graciously return deposits when no real loss occurred.',
    evidenceAr: 'قوله ﷺ: «الْمُسْلِمُونَ عَلَى شُرُوطِهِمْ» (أبو داود والترمذي)، و«مَنْ أَقَالَ مُسْلِمًا أَقَالَ اللَّهُ عَثْرَتَهُ» (أبو داود).',
    evidenceEn: 'Prophetic Hadiths: Muslims abide by their lawful conditions, and whoever graciously releases a regretful buyer will be forgiven by Allah.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٧٢ في بيع العربون',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 72 on Earnest Money',
  },
  {
    id: 'fatwa-79-iifa-currency-exchange-spot',
    authority: 'international_academy',
    category: 'transactions',
    questionAr: 'ما ضابط تحويل العملات الأجنبية عبر البنوك وشركات الصرافة والتطبيقات المصرفية؟',
    questionEn: 'What are the Islamic rules for foreign currency exchange via banks, exchanges, and transfer apps?',
    rulingSummaryAr:
      'يجوز صرف وتحويل العملات عبر البنوك وشركات الصرافة والتطبيقات المعتمدة بالسعر الفوري، ويُعدّ القيد المصرفي الإلكتروني قبضاً حكمياً صحيحاً.',
    rulingSummaryEn:
      'Exchanging and transferring currencies through licensed banks, exchanges, and apps at the spot rate is permissible; electronic bank ledger entries count as valid constructive possession (Qabd Hukmi).',
    detailsAr:
      'أقرّ مجمع الفقه الإسلامي الدولي (القرار رقم ٥٣) أن القبض الحكمي يتحقق بالقيد المصرفي الفوري في حساب العميل أو إصدار شيك مصدّق أو إيصال تحويل فوري، مما يصحّح التحويلات البنكية الدولية بين العملات المختلفة بسعر يومها دون حرج.',
    detailsEn:
      'The International Islamic Fiqh Academy (Res. 53) recognized electronic bank transfers and immediate account entries as valid constructive possession, making standard international remittances fully halal.',
    evidenceAr: 'قوله ﷺ: «فَإِذَا اخْتَلَفَتْ هَذِهِ الْأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ» (صحيح مسلم: ١٥٨٧).',
    evidenceEn: 'Sahih Muslim (1587): When currencies differ, exchange at any agreed spot rate hand-to-hand (or via constructive bank settlement).',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (جدة) — قرار رقم ٥٣ حول القبض الحكمي والتحويلات',
    sourceRefEn: 'International Islamic Fiqh Academy (Jeddah) — Resolution No. 53 on Constructive Possession',
  },
  {
    id: 'fatwa-80-iifa-zakah-on-debts',
    authority: 'international_academy',
    category: 'fasting_itikaf',
    questionAr: 'هل تجب الزكاة على الديون التي لي عند الناس، وهل أخصم الديون التي عليّ من الزكاة؟',
    questionEn: 'Is Zakah due on money owed to me, and do I deduct my own debts before paying Zakah?',
    rulingSummaryAr:
      'الدين المرجو السداد عند مليء يُزكّى عند قبضه (أو كل عام)، والدين الميؤوس منه لا يُزكّى إلا إذا قُبض لعام واحد فقط؛ أما الديون المستحقة عليك خلال العام الحالي فتُخصم من وعاء الزكاة.',
    rulingSummaryEn:
      'Strong collectible receivables are zakatable, whereas doubtful debts are paid for one year only if ever recovered; your own debts due within the current year are deducted from zakatable wealth.',
    detailsAr:
      'أوضحت قرارات المجمع الفقهي الدولي ودار الإفتاء أن الأقساط المؤجلة لسنوات طويلة (كأقساط شقة على عشر سنوات) لا تُسقط الزكاة بالكامل، بل يُخصم منها قسط السنة الحالية فقط؛ أما الديون الحالة المستحقة فوراً فتُطرح من المال المدّخر قبل حساب ٢.٥٪.',
    detailsEn:
      'Fiqh academy resolutions clarify that for multi-year installment loans (such as a 10-year home plan), only the current year’s due installments—not the entire decade’s balance—are deducted from annual zakatable cash.',
    evidenceAr: 'أثر عثمان بن عفان رضي الله عنه: «هذا شهر زكاتكم فمن كان عليه دين فليؤدّ دينه ثم ليزكّ بقية ماله» (موطأ مالك).',
    evidenceEn: 'Report of Uthman ibn Affan (Al-Muwatta): Pay due debts first, then pay Zakah on the remaining wealth.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي — قرارات زكاة الديون والأقساط المؤجلة',
    sourceRefEn: 'International Islamic Fiqh Academy — Resolutions on Zakah of Debts',
  },

  // =========================================================================
  // E. MUSLIMS ABROAD & MINORITY FIQH COUNCILS (ECFR, AMJA, AL-AZHAR) — 14 FATWAS
  // =========================================================================
  {
    id: 'fatwa-81-abroad-home-mortgage',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما حكم شراء منزل السكن الأول بالتمويل العقاري للمغتربين في أوروبا وأمريكا؟',
    questionEn: 'What is the ruling on buying a primary family residence via mortgage for Muslims living in Europe and North America?',
    rulingSummaryAr:
      'الأصل اللجوء للتمويل الإسلامي المتاح (المرابحة أو المشاركة المتناقصة)؛ فإن لم يتوفر بديل إسلامي حقيقي واشتدت الحاجة لسكن الأسرة وتربية الأبناء، رخص المجلس الأوروبي للإفتاء بشراء بيت السكن الأول بشروط الحاجة المعتبرة، مع احترام قول المانعين.',
    rulingSummaryEn:
      'Islamic home finance (Murabaha or Diminishing Musharakah) must always be prioritized first; where no genuine Shariah alternative exists and family housing need is pressing, the European Council for Fatwa & Research issued a bounded concession for a primary residence only, while respecting stricter views.',
    detailsAr:
      'قرّر المجلس الأوروبي للإفتاء والبحوث (قرار ٢/٤) ومجمع فقهاء الشريعة بأمريكا (AMJA) أن على المسلم بالخارج أن يبحث أولاً عن البدائل الإسلامية الموثّقة؛ فإن تعذرت فعلياً ووجد مشقة بالغة في الإيجار وتشتيت الأسرة جاز عند المجلس الأوروبي التملك لبيت السكن الخاص الوحيد دون استثمار أو مضاربة، ومن تورّع وصبر على الإيجار فله أجر الورع.',
    detailsEn:
      'ECFR (Res. 2/4) and AMJA instruct Muslims abroad to choose verified Islamic financing first; where truly unavailable and renting causes genuine hardship for family stability, ECFR permitted financing a single primary residence (never investment properties), while those who abstain out of caution are rewarded.',
    evidenceAr: 'قاعدة: «الحاجة تنزل منزلة الضرورة عامة كانت أو خاصة» (السيوطي، الأشباه والنظائر)، مع الالتزام بالأصل عند وجود البديل.',
    evidenceEn: 'Classical Fiqh maxim: Pressing collective or individual need may be treated like necessity when no lawful alternative exists.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث (قرار ٢/٤) وضوابط مجمع فقهاء الشريعة بأمريكا (AMJA)',
    sourceRefEn: 'European Council for Fatwa & Research (Res. 2/4) & AMJA Guidelines',
  },
  {
    id: 'fatwa-82-abroad-friday-prayer-work-school',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ماذا يفعل المسلم المغترب إذا تعارض وقت صلاة الجمعة مع ساعات العمل أو المحاضرات بالخارج؟',
    questionEn: 'What should a Muslim abroad do if Jumu’ah prayer conflicts with mandatory work shifts or university exams?',
    rulingSummaryAr:
      'صلاة الجمعة فرض عين يجب السعي لترتيب استراحة الغداء أو تبديل الوردية لأدائها؛ فإن عجز المسلم تماماً عن الخروج لعذر قهري (كاختبار نهائي أو خطر فقدان مصدر رزقه) صلاها ظهراً أربع ركعات ولا حرج عليه.',
    rulingSummaryEn:
      'Jumu’ah is an obligation and Muslims should request lunch-break adjustments or shift swaps; if genuinely unable due to a compelling constraint (such as a non-reschedulable exam or job loss), one prays four Rak’ahs of Dhuhr without sin.',
    detailsAr:
      'أوضح المجلس الأوروبي للإفتاء ومجمع فقهاء الشريعة بأمريكا أن معظم القوانين الغربية تكفل التسهيل الديني عند الطلب بأدب وحسن تواصل مع جهة العمل أو الجامعة (كتعويض الساعة بعد الدوام)، ويجوز للطلاب والموظفين إقامة جمعة في مصلى الجامعة أو العمل متى توفر العدد؛ ومن مُنع قهراً صلاها ظهراً.',
    detailsEn:
      'ECFR and AMJA advise requesting respectful workplace or university accommodations (making up the hour afterward) or holding Jumu’ah in campus prayer spaces; if strictly denied, praying Dhuhr fulfills the duty.',
    evidenceAr: 'قوله تعالى: ﴿فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ﴾ (التغابن: ١٦)، و﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ (البقرة: ٢٨٦).',
    evidenceEn: 'Quran (64:16 & 2:286): Be mindful of Allah as much as you are able; Allah never burdens a soul beyond its capacity.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث ومجمع فقهاء الشريعة بأمريكا (AMJA)',
    sourceRefEn: 'European Council for Fatwa & Research (ECFR) & AMJA',
  },
  {
    id: 'fatwa-83-abroad-gelatin-food-additives',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما حكم الجيلاتين ومضافات الطعام (E-numbers) والجبن المحتوي على الإنفحة في الدول الغربية؟',
    questionEn: 'What is the ruling on gelatin, E-number food additives, and cheese rennet in Western countries?',
    rulingSummaryAr:
      'الجيلاتين النباتي أو المستخلص من السمك أو الحيوان المذكّى حلال؛ أما الجيلاتين الخنزيري فيُجتنب احتياطاً، والخل والجبن المصنوع بإنفحة ميكروبية أو نباتية أو إنفحة العجل حلال عند الجمهور والمجامع الفقهية.',
    rulingSummaryEn:
      'Plant, fish, and halal-bovine gelatin are halal; porcine gelatin should be avoided out of caution. Vinegar and cheeses made with microbial, vegetarian, or calf rennet are halal according to major councils.',
    detailsAr:
      'قرّر المجلس الأوروبي للإفتاء ودار الإفتاء والمنظمة الإسلامية للعلوم الطبية أن الجبن المصنوع بإنفحة غير الخنزير حلال بلا خلاف معتبر، وأن المضافات ذات الأصل النباتي أو الكيميائي (أغلب رموز E) حلال؛ أما الجيلاتين الخنزيري فالأحوط والأورع تركه لتوفر البدائل النباتية والسمكية والحلال اليوم، بينما أجازه بعض الفقهاء بقاعدة «الاستحالة الكاملة».',
    detailsEn:
      'ECFR and the Islamic Organization for Medical Sciences confirm that cheeses with microbial/plant/calf rennet and synthetic/plant additives are halal; avoiding pork-derived gelatin is the safest practice given abundant halal/vegetarian alternatives today.',
    evidenceAr: 'قوله تعالى: ﴿قُل لَّا أَجِدُ فِي مَا أُوحِيَ إِلَيَّ مُحَرَّمًا عَلَىٰ طَاعِمٍ يَطْعَمُهُ إِلَّا أَن يَكُونَ مَيْتَةً أَوْ دَمًا مَّسْفُوحًا أَوْ لَحْمَ خِنزِيرٍ﴾ (الأنعام: ١٤٥).',
    evidenceEn: 'Quran (6:145) on clear dietary boundaries and the principle of avoiding doubtful ingredients when clear alternatives abound.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث والمنظمة الإسلامية للعلوم الطبية',
    sourceRefEn: 'European Council for Fatwa & Research & Islamic Organization for Medical Sciences',
  },
  {
    id: 'fatwa-84-abroad-vinegar-vanilla-alcohol-traces',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما حكم وجود نسب ضئيلة غير مُسكرة من الإيثانول في الخل أو الفانيليا أو العصائر والمخبوزات؟',
    questionEn: 'What is the ruling on tiny non-intoxicating trace amounts of ethanol in vinegar, vanilla extract, or baked goods?',
    rulingSummaryAr:
      'الخل الذي تحول تماماً عن الخمرية حلال بالإجماع، وكذلك نسب الإيثانول الضئيلة التي تنشأ طبيعياً بالتخمر في الخبز والعصائر أو تذوب كمذيب غير مُسكر نهائياً ولا تؤثر في الطعم أو العقل معفو عنها عند المجامع الفقهية.',
    rulingSummaryEn:
      'Vinegar that has completely transformed from alcohol is unanimously halal, and minute natural or solvent traces of ethanol in bread, juices, or flavorings that cannot intoxicate in any quantity are pardoned by contemporary Fiqh councils.',
    detailsAr:
      'بيّن مجمع الفقه الإسلامي الدولي والمجلس الأوروبي للإفتاء أن علة التحريم هي الإسكار؛ فما استحال تماماً إلى خل (مثل خل التفاح وخل العنب) فهو حلال طاهر، وكذلك النسب المجهرية التي تتطاير في الخبز أو تُستخدم لحل النكهات دون أي أثر مُسكر، بخلاف الطبخ بالخمر أو شرب مشروبات كحولية قليلة فحرام قطعاً.',
    detailsEn:
      'Fiqh academies clarify that complete transformation into vinegar is halal, and trace non-intoxicating naturally occurring or dissolved food-solvent ethanol is excused—whereas cooking with actual wine or consuming alcoholic beverages in any amount remains strictly forbidden.',
    evidenceAr: 'قوله ﷺ: «نِعْمَ الْإِدَامُ الْخَلُّ» (صحيح مسلم: ٢٠٥٢)، وقاعدة الاستحالة ورفع الحرج.',
    evidenceEn: 'Sahih Muslim (2052): "What an excellent condiment vinegar is," alongside the juristic principle of chemical transformation.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي والمجلس الأوروبي للإفتاء والبحوث',
    sourceRefEn: 'International Islamic Fiqh Academy & European Council for Fatwa & Research',
  },
  {
    id: 'fatwa-85-abroad-working-supermarket-restaurant',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما حكم العمل في المتاجر الكبرى أو المطاعم أو شركات التوصيل في الخارج التي تبيع ضمن سلعها بعض المحرمات؟',
    questionEn: 'What is the ruling on working in Western supermarkets, restaurants, or delivery apps that include some prohibited items?',
    rulingSummaryAr:
      'يجب تجنب العمل المباشر في تقديم الخمر أو الخنزير كالنادل في حانة؛ أما العمل في متجر عام غالب سلعه مباحة أو التوصيل العام مع السعي لتجنب طلبات الخمر وطلب الإعفاء من مناولتها فمرخّص فيه عند الحاجة حتى يجد بديلاً أصفى.',
    rulingSummaryEn:
      'Directly serving alcohol or working in bars is prohibited; working in general supermarkets or delivery platforms whose main business is lawful—while opting out of alcohol orders or requesting non-alcohol tasks—is permitted when needed while seeking cleaner work.',
    detailsAr:
      'فرّق المجلس الأوروبي للإفتاء ومجمع فقهاء الشريعة بأمريكا بين العمل المحض في المحرم (كالبارات ومصانع الخمر) فلا يجوز، وبين العمل في مؤسسات خدمية عامة يغلب عليها المباح (كالسوبرماركت أو الشحن أو البرمجة) فيطلب المسلم إعفاءه من قسم الكحول أو يغلق خيار توصيل الخمور، ويسعى لرزق أطيب ما أمكن.',
    detailsEn:
      'ECFR and AMJA distinguish prohibited venues (bars, liquor stores) from general supermarkets or delivery services where Muslims should request exemption from alcohol handling or disable alcohol deliveries while seeking fully clean employment.',
    evidenceAr: 'قوله تعالى: ﴿وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا * وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ﴾ (الطلاق: ٢-٣).',
    evidenceEn: 'Quran (65:2–3): Whoever is mindful of Allah, He will make a way out for them and provide from where they never expected.',
    sourceRefAr: 'مجمع فقهاء الشريعة بأمريكا (AMJA) والمجلس الأوروبي للإفتاء والبحوث',
    sourceRefEn: 'Assembly of Muslim Jurists of America (AMJA) & ECFR',
  },
  {
    id: 'fatwa-86-abroad-polar-extreme-prayer-times',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'كيف يصلي المسلمون ويصومون في الدول الشمالية (إسكندنافيا وشمال أوروبا وكندا) حين ينعدم الشفق أو يطول النهار جداً؟',
    questionEn: 'How should Muslims pray and fast in northern latitudes (Scandinavia, Northern Europe, Canada) when twilight does not disappear or days are extremely long?',
    rulingSummaryAr:
      'إذا انعدمت علامة العشاء أو الفجر يُقدّر لها بالدرجات الفلكية المعتمدة أو بأقرب بلد معتدل أو بالجمع بين المغرب والعشاء عند المشقة؛ وفي الصيام إن بلغ النهار حداً شاقاً لا يُطاق جاز التقدير بأقرب بلد معتدل أو بمكة المكرمة عند عدد من المجامع.',
    rulingSummaryEn:
      'When astronomical twilight disappears, Isha and Fajr are estimated via recognized astronomical angles or the nearest moderate latitude (and combining Maghrib/Isha is allowed when needed); for extreme 20–23 hour summer fasts, councils allow estimating by the nearest moderate latitude or Makkah.',
    detailsAr:
      'بيّن المجلس الأوروبي للإفتاء ودار الإفتاء المصرية ومجمع الفقه الإسلامي أن الله لم يجعل في الدين حرجاً؛ ففي مناطق خطوط العرض العليا (فوق ٤٨°–٦٦° شمالاً) يُعمل بضوابط التقدير الفلكي الموحد للمساجد المحلية، وفي الصيام الشاق جداً يُرخص لمن أرهقه طول النهار الشديد بالإفطار والقضاء في الشتاء أو اتباع فتوى التقدير المعتمدة بمساجد بلده.',
    detailsEn:
      'ECFR, Dar al-Ifta, and Fiqh councils affirm that above high latitudes (48°–66°N), Muslims follow local mosque unified astronomical schedules, may combine Maghrib and Isha during summer nights, and those facing severe hardship may rely on moderation concessions or make up fasts in winter.',
    evidenceAr: 'حديث الدجال حين سأل الصحابة عن يوم كسنة: كيف نصلي فيه؟ قال ﷺ: «اقْدُرُوا لَهُ قَدْرَهُ» (صحيح مسلم: ٢٩٣٧).',
    evidenceEn: 'Sahih Muslim (2937): When asked how to pray during an abnormally long day, the Prophet ﷺ said, "Estimate its measure."',
    sourceRefAr: 'المجلس الأوروبي للإفتاء ودار الإفتاء المصرية — فقه المواقيت بالمناطق الشمالية',
    sourceRefEn: 'European Council for Fatwa & Research & Dar al-Ifta — High-Latitude Prayer & Fasting',
  },
  {
    id: 'fatwa-87-abroad-greeting-neighbors-holidays',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما حكم تهنئة الزملاء والجيران غير المسلمين في أعيادهم ومناسباتهم الاجتماعية بالخارج؟',
    questionEn: 'What is the ruling on greeting non-Muslim neighbors and coworkers politely on their social occasions and holidays abroad?',
    rulingSummaryAr:
      'تجوز التهنئة والمجاملة اللفظية اللطيفة غير المتضمنة إقراراً لعقيدة مخالفة للإسلام (مثل: أطيب التمنيات لك ولأسرتك بالخير والسلام)، وذلك من البرّ وحسن الجوار والتعايش الكريم، وهو قول الأزهر ودار الإفتاء والمجلس الأوروبي.',
    rulingSummaryEn:
      'Polite, warm greetings that do not endorse non-Islamic theological doctrines (such as wishing health, peace, and well-being for them and their family) are permissible as good neighborliness, endorsed by Al-Azhar, Dar al-Ifta, and ECFR.',
    detailsAr:
      'أوضح الأزهر الشريف ودار الإفتاء والمجلس الأوروبي للإفتاء أن المسلم مأمور بحسن الخلق وردّ التحية بأحسن منها وتبادل الهدايا المباحة مع جيرانه وزملائه المسالمين، مع ثبات المسلم على عقيدة التوحيد دون مشاركة في طقوس عبادة لغير الله.',
    detailsEn:
      'Al-Azhar, Dar al-Ifta, and ECFR confirm that reciprocating courteous wishes and exchanging lawful gifts with peaceful neighbors reflects noble Islamic character while preserving pure monotheistic faith.',
    evidenceAr: 'قوله تعالى: ﴿لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ... أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾ (الممتحنة: ٨)، و﴿وَقُولُوا لِلنَّاسِ حُسْنًا﴾ (البقرة: ٨٣).',
    evidenceEn: 'Quran (60:8 & 2:83): Show kindness and justice, and speak kindly to all people.',
    sourceRefAr: 'الأزهر الشريف ودار الإفتاء المصرية والمجلس الأوروبي للإفتاء والبحوث',
    sourceRefEn: 'Al-Azhar, Dar al-Ifta & European Council for Fatwa & Research',
  },
  {
    id: 'fatwa-88-abroad-taxes-vs-zakah',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'هل تُغني الضرائب التي يدفعها المسلم في الدول الغربية عن إخراج الزكاة الشرعية؟',
    questionEn: 'Do income and government taxes paid in Western countries substitute for obligatory Zakah?',
    rulingSummaryAr:
      'لا، الضرائب الحكومية لا تُجزئ عن فريضة الزكاة لأن الزكاة عبادة مالية ذات مصارف ثمانية محددة بنص القرآن، وإنما تُخصم الضرائب المستحقة من الدخل ثم تُحسب الزكاة على صافي المال المدّخر.',
    rulingSummaryEn:
      'No, government taxes do not replace Zakah because Zakah is an act of worship with eight Quran-mandated recipients; however, taxes already paid or due are deducted first so Zakah is paid only on net remaining savings.',
    detailsAr:
      'أجمعت المجامع الفقهية والمجلس الأوروبي ومجمع فقهاء الشريعة بأمريكا أن الضريبة التزام مدني مقابل الخدمات العامة، أما الزكاة فركن من أركان الإسلام يُؤدى بنية العبادة للمستحقين الثمانية، ويجوز للمغترب إرسال زكاته لفقراء وطنه الأصلي أو توزيعها على المحتاجين في بلد إقامته.',
    detailsEn:
      'All major Fiqh councils agree that civil taxes fund public infrastructure whereas Zakah is a pillar of Islam; Muslims abroad calculate 2.5% on net post-tax savings and may distribute it locally or to impoverished relatives and communities back home.',
    evidenceAr: 'قوله تعالى: ﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ... فَرِيضَةً مِّنَ اللَّهِ﴾ (التوبة: ٦٠).',
    evidenceEn: 'Quran (9:60): Zakah is specifically designated by Allah for its eight categories.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي ومجمع فقهاء الشريعة بأمريكا (AMJA)',
    sourceRefEn: 'International Islamic Fiqh Academy & AMJA',
  },
  {
    id: 'fatwa-89-abroad-islamic-will-burial',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما حكم كتابة «وصية شرعية قانونية» للمسلم المقيم في الغرب، وما حكم دفنه هناك؟',
    questionEn: 'Should a Muslim living in the West write a Shariah-compliant legal will, and is burial in Western Muslim cemeteries permissible?',
    rulingSummaryAr:
      'كتابة وصية قانونية موثّقة توافق الميراث الشرعي وتعيّن وصياً مسلماً على الأبناء القُصّر وتؤكد التغسيل والدفن الإسلامي تُعدّ من آكد الواجبات على المقيم في الغرب، ودفن المسلم في مقابر المسلمين هناك جائز ومستحب لسرعة الدفن.',
    rulingSummaryEn:
      'Drafting a legally valid Islamic will ensuring Shariah inheritance, Muslim guardianship for minor children, and Islamic burial (no cremation) is strongly obligatory in the West; burial in local Muslim cemetery sections is valid and preferred for promptness.',
    detailsAr:
      'يحثّ مجمع فقهاء الشريعة بأمريكا والمجلس الأوروبي كل مسلم مقيم في غير بلاد المسلمين على توثيق وصية قانونية تحفظ حقه في التغسيل والتكفين والدفن بمقبرة المسلمين وتمنع حرق الجثة وتضبط توزيع التركة ورعاية الأولاد، ودفن الميت في مقابر المسلمين ببلد وفاته أولى من تأخير الدفن أياماً لنقل الجثمان إلا لمصلحة راجحة.',
    detailsEn:
      'AMJA and ECFR urge every Muslim living in non-Muslim countries to execute a legal Islamic will preventing cremation, specifying Muslim guardianship for minors, and organizing estate shares, while recommending prompt burial in local Muslim cemeteries.',
    evidenceAr: 'قوله ﷺ: «مَا حَقُّ امْرِئٍ مُسْلِمٍ لَهُ شَيْءٌ يُوصِي فِيهِ يَبِيتُ لَيْلَتَيْنِ إِلَّا وَوَصِيَّتُهُ مَكْتُوبَةٌ عِنْدَهُ» (متفق عليه).',
    evidenceEn: 'Agreed Upon (Al-Bukhari & Muslim): A Muslim with something to bequeath should not pass two nights without a written will.',
    sourceRefAr: 'مجمع فقهاء الشريعة بأمريكا (AMJA) والمجلس الأوروبي للإفتاء والبحوث',
    sourceRefEn: 'Assembly of Muslim Jurists of America (AMJA) & ECFR',
  },
  {
    id: 'fatwa-90-abroad-civil-marriage-registration',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'هل يكفي الزواج المدني في الخارج عن العقد الشرعي، وهل يُشترط توثيق العقد الشرعي مدنياً؟',
    questionEn: 'Does a Western civil marriage alone suffice as an Islamic Nikah, and should an Islamic Nikah be legally registered?',
    rulingSummaryAr:
      'العقد الشرعي (بإيجاب وقبول وولي وشاهدين ومهر) ضروري لصحة الزواج، ويُعدّ توثيقه رسمياً ومدنياً في بلد الإقامة واجباً لحماية حقوق الزوجة والأبناء ومنع الضياع القانوني.',
    rulingSummaryEn:
      'Fulfilling the Islamic Nikah conditions (offer, acceptance, guardian, two witnesses, and Mahr) is essential, and registering the marriage civilly in the country of residence is obligatory to safeguard spousal and children’s legal rights.',
    detailsAr:
      'أكد المجلس الأوروبي ومجمع فقهاء الشريعة بأمريكا أن الجمع بين العقد الشرعي في المركز الإسلامي وبين التسجيل المدني الرسمي يجمع بين بركة الشرع وحماية القانون، وحذرا بشدة من «الزواج السري» غير المسجل لما يترتب عليه من ضياع حقوق الزوجة والأطفال في الإقامة والميراث والنفقة.',
    detailsEn:
      'ECFR and AMJA affirm that combining an Islamic Nikah with official civil registration protects both faith and legal rights, strongly warning against unregistered secret marriages that leave wives and children vulnerable.',
    evidenceAr: 'قوله تعالى: ﴿وَأَخَذْنَ مِنكُم مِّيثَاقًا غَلِيظًا﴾ (النساء: ٢١).',
    evidenceEn: 'Quran (4:21): Marriage is a solemn, binding covenant whose rights must be protected.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث ومجمع فقهاء الشريعة بأمريكا (AMJA)',
    sourceRefEn: 'European Council for Fatwa & Research & AMJA',
  },
  {
    id: 'fatwa-91-abroad-interest-disposal-bank',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ماذا يفعل المسلم المغترب إذا أضاف البنك التقليدي بالخارج فوائد ربوية تلقائياً على حسابه؟',
    questionEn: 'What should a Muslim abroad do if a local bank automatically deposits interest into their checking or escrow account?',
    rulingSummaryAr:
      'يختار المسلم الحساب الجاري الخالي من الفوائد؛ فإن أُضيفت فوائد اضطرارياً دون طلبه لم يتركها للبنك بل يسحبها ويتخلص منها في وجوه الخير والفقراء والمصالح العامة بنية التخلص لا بنية الصدقة.',
    rulingSummaryEn:
      'Muslims should choose zero-interest checking accounts; if unsolicited interest is credited by law or bank policy, withdraw it and donate it to the needy or public charities intending disposal rather than personal charity.',
    detailsAr:
      'أفتى مجمع الفقه الإسلامي والمجلس الأوروبي ومجمع فقهاء الشريعة بأمريكا بأن فتح حساب جارٍ بلا فائدة لحفظ المال واستلام الراتب جائز عند عدم توفر بنك إسلامي؛ وإذا نزلت فائدة إجبارية (كودائع الإيجار القانونية) يُصرف قدرها للفقراء أو مشاريع النفع العام تطهيراً للمال.',
    detailsEn:
      'Fiqh councils permit non-interest checking accounts where Islamic banks are unavailable; any unavoidable statutory interest (such as tenant deposit interest) should be given away to impoverished families or public welfare to purify one’s funds.',
    evidenceAr: 'قوله تعالى: ﴿وَإِن تُبْتُمْ فَلَكُمْ رُءُوسُ أَمْوَالِكُمْ لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ﴾ (البقرة: ٢٧٩).',
    evidenceEn: 'Quran (2:279): You are entitled to your principal capital alone.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث ومجمع فقهاء الشريعة بأمريكا',
    sourceRefEn: 'European Council for Fatwa & Research & AMJA',
  },
  {
    id: 'fatwa-92-abroad-civic-integration-law',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما واجب المسلم المغترب تجاه قوانين البلد الذي يعيش فيه والغش في الإعانات الاجتماعية؟',
    questionEn: 'What is a Muslim’s religious duty regarding obeying local laws and avoiding welfare or tax fraud abroad?',
    rulingSummaryAr:
      'الالتزام بقوانين البلد المضيف (ما لم تأمر بمعصية) واجب شرعي بمقتضى عقد الأمان والتأشيرة والمواطنة، ويحرم تماماً التحايل على الإعانات الاجتماعية أو الغش في الضرائب أو إتلاف الممتلكات العامة.',
    rulingSummaryEn:
      'Obeying the laws of one’s country of residence (whenever not requiring sin) is a binding Islamic covenant; defrauding welfare systems, evading lawful taxes, or harming public property is strictly forbidden.',
    detailsAr:
      'شدّد الأزهر الشريف والمجلس الأوروبي ومجمع فقهاء الشريعة بأمريكا على أن تأشيرة الدخول والإقامة والجنسية تُعدّ في الفقه الإسلامي «عقد أمان وعهد» يجب الوفاء به؛ وأن المسلم سفيرٌ لدينه بأمانته وإتقانه وصدقه واحترامه للقانون، وأن الغش في الإعانات أكلٌ للسحت وتشويه لصورة الإسلام.',
    detailsEn:
      'Al-Azhar, ECFR, and AMJA emphasize that visas, residency, and citizenship represent a sacred covenant of trust; Muslims serve as ambassadors of Islam through integrity, excellence, and strict avoidance of benefit or tax fraud.',
    evidenceAr: 'قوله تعالى: ﴿وَأَوْفُوا بِالْعَهْدِ ۖ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا﴾ (الإسراء: ٣٤)، وقوله ﷺ: «مَنْ غَشَّ فَلَيْسَ مِنِّي» (صحيح مسلم: ١٠٢).',
    evidenceEn: 'Quran (17:34): Honor every covenant, and Sahih Muslim (102): Whoever deceives is not of us.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث والأزهر الشريف — أخلاقيات المواطنة بالخارج',
    sourceRefEn: 'European Council for Fatwa & Research & Al-Azhar — Civic Integrity Abroad',
  },
  {
    id: 'fatwa-93-abroad-charity-non-muslim-needy',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'هل يجوز للمسلم تقديم الصدقة التطوعية وإطعام الفقراء لغير المسلمين في بلد إقامته؟',
    questionEn: 'Is it permissible to give voluntary charity (Sadaqah) and food aid to needy non-Muslims?',
    rulingSummaryAr:
      'نعم، يجوز بل يُؤجر المسلم أجراً عظيماً على التصدق التطوعي وإطعام الجائع وإغاثة المنكوبين من غير المسلمين، ففي كل كبد رطبة أجر.',
    rulingSummaryEn:
      'Yes, giving voluntary charity, food, and humanitarian relief to non-Muslims in need is completely permissible and richly rewarded by Allah.',
    detailsAr:
      'اتفق الفقهاء على مشروعية واستحباب الصدقة التطوعية وإغاثة المحتاجين والمنكوبين من جميع البشر دون تمييز، مستدلين بآية سورة الإنسان وإذن النبي ﷺ لأسماء بنت أبي بكر بصلة أمها غير المسلمة، أما الزكاة المفروضة فتُصرف في مصارفها الشرعية المعروفة.',
    detailsEn:
      'Scholars unanimously affirm and encourage voluntary charity and humanitarian relief for all people in need regardless of faith, while keeping obligatory Zakah directed to its established categories.',
    evidenceAr: 'قوله تعالى: ﴿وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا﴾ (الإنسان: ٨)، وقوله ﷺ: «فِي كُلِّ ذَاتِ كَبِدٍ رَطْبَةٍ أَجْرٌ» (متفق عليه).',
    evidenceEn: 'Quran (76:8) & Agreed Upon Hadith: There is reward in showing compassion to every living being.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث ودار الإفتاء المصرية',
    sourceRefEn: 'European Council for Fatwa & Research & Dar al-Ifta',
  },
  {
    id: 'fatwa-94-abroad-raising-children-identity',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما المنهج الشرعي الصحيح في تربية الأبناء على الهوية الإسلامية مع الاندماج الإيجابي في الغرب؟',
    questionEn: 'What is the balanced Islamic approach to preserving children’s faith while integrating positively in Western societies?',
    rulingSummaryAr:
      'الجمع المتوازن بين ترسيخ العقيدة والقرآن والأخلاق بالحب والحوار، وبين الاندماج الإيجابي النافع في التعليم والمجتمع دون انغلاق سلبي أو ذوبان يفقد الهوية.',
    rulingSummaryEn:
      'Combining loving faith education (Quran, prayer, character, and open dialogue) with positive civic and academic participation—avoiding both fearful isolation and loss of Islamic identity.',
    detailsAr:
      'يوصي المجلس الأوروبي للإفتاء والأزهر الأسر المسلمة بالخارج ببناء بيوت دافئة مليئة بالرحمة والقدوة الحسنة، وربط الأبناء بمدارس نهاية الأسبوع القرآنية والصحبة الصالحة، وتعليمهم الثقة بدينهم والتفوق العلمي وخدمة مجتمعاتهم بأخلاق الإسلام.',
    detailsEn:
      'ECFR and Al-Azhar advise Muslim families abroad to nurture warm, dialogue-rich homes, connect youth with positive mosque communities and Quran learning, and encourage academic excellence and community service.',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا﴾ (التحريم: ٦)، وقوله ﷺ: «كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ» (متفق عليه).',
    evidenceEn: 'Quran (66:6) & Agreed Upon Hadith: Each of you is a shepherd and responsible for those in your care.',
    sourceRefAr: 'المجلس الأوروبي للإفتاء والبحوث ومركز الأزهر العالمي للفتوى',
    sourceRefEn: 'European Council for Fatwa & Research & Al-Azhar Global Fatwa Center',
  },

  // =========================================================================
  // F. COUNCIL OF SENIOR SCHOLARS & CLASSICAL AUTHORITIES — 10 FATWAS
  // (Imam Shaltout, Sheikh Gad al-Haq, Sheikh Sayyid Sabiq, Islamic Research Academy)
  // =========================================================================
  {
    id: 'fatwa-95-scholars-zakah-relatives',
    authority: 'grand_scholars',
    category: 'fasting_itikaf',
    questionAr: 'هل يجوز إعطاء الزكاة للأقارب الفقراء (الأخ، الأخت، العم، الخالة)؟',
    questionEn: 'Is it permissible to give Zakah to impoverished relatives such as siblings, aunts, or uncles?',
    rulingSummaryAr:
      'نعم، إعطاء الزكاة للأقارب الفقراء الذين لا تجب نفقتهم عليك (كالأخ والأخت والعم والخال وابن العم) جائز بل أفضل وفيه أجران: أجر الزكاة وأجر صلة الرحم؛ أما الأصول والفروع (الوالدان والأبناء) فلا تُعطى لهم الزكاة لوجوب نفقتهم.',
    rulingSummaryEn:
      'Yes, giving Zakah to needy relatives whose maintenance is not obligatory on you (siblings, aunts, uncles, cousins) is not only valid but earns double reward (Zakah + kinship); parents and children cannot receive one’s Zakah as supporting them is a separate duty.',
    detailsAr:
      'اتفق كبار علماء الأزهر ومؤلف «فقه السنّة» على أن الأقارب الفقراء أولى الناس بالزكاة ما لم يكونوا من الأصول (الوالدين والأجداد) أو الفروع (الأولاد وأولادهم) أو الزوجة، كما يجوز للمرأة الغنية إعطاء زكاتها لزوجها الفقير عند الشافعية وأبي يوسف وغيرهم.',
    detailsEn:
      'Senior Al-Azhar scholars and Fiqh al-Sunnah affirm prioritizing needy extended relatives for Zakah for its doubled spiritual reward, while supporting needy parents, children, and one’s wife comes from regular maintenance funds.',
    evidenceAr: 'قوله ﷺ: «الصَّدَقَةُ عَلَى الْمِسْكِينِ صَدَقَةٌ، وَهِيَ عَلَى ذِي الرَّحِمِ ثِنْتَانِ: صَدَقَةٌ وَصِلَةٌ» (رواه الترمذي والنسائي وصححه ابن خزيمة).',
    evidenceEn: 'At-Tirmidhi & An-Nasa’i: Charity to the needy is one reward, and to a needy relative is two—charity and upholding kinship.',
    sourceRefAr: 'فتاوى الإمام محمود شلتوت وفقه السنّة للشيخ السيد سابق',
    sourceRefEn: 'Fatwas of Imam Mahmoud Shaltout & Fiqh al-Sunnah by Sheikh Sayyid Sabiq',
  },
  {
    id: 'fatwa-96-scholars-zakah-debtors-gharimin',
    authority: 'grand_scholars',
    category: 'fasting_itikaf',
    questionAr: 'هل يجوز سداد ديون الغارمين والغارمات وفكّ كرب المعسرين من أموال الزكاة؟',
    questionEn: 'Is it permissible to pay off debts of struggling debtors (Gharimin) using Zakah funds?',
    rulingSummaryAr:
      'نعم، «الغارمون» مصرف صريح من مصارف الزكاة الثمانية في القرآن الكريم؛ فيجوز سداد دين المعسر في حاجة مباحة (كالعلاج وتجهيز البنات والنفقة) بل هو من أعظم أبواب تفريج الكربات.',
    rulingSummaryEn:
      'Yes, debt-burdened individuals (al-Gharimin) are an explicit Quranic category of Zakah; relieving lawful debts incurred for medical care, housing, or basic family needs is among the greatest acts of mercy.',
    detailsAr:
      'بيّن كبار العلماء ومجمع البحوث الإسلامية أن سداد دين الغارم مباشرة للدائن (أو تسليمه له لسداد دينه) من أفضل مصارف الزكاة، شريطة ألا يكون الدين قد أُخذ في معصية أو إسراف متعمد لم يتب منه صاحبه.',
    detailsEn:
      'Senior scholars confirm that paying off a struggling debtor’s lawful obligations—either directly to the creditor or through the debtor—directly fulfills the Quranic category of al-Gharimin.',
    evidenceAr: 'قوله تعالى: ﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ... وَالْغَارِمِينَ﴾ (التوبة: ٦٠)، وقوله ﷺ: «مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ» (صحيح مسلم).',
    evidenceEn: 'Quran (9:60) & Sahih Muslim: Whoever relieves a believer’s distress, Allah will relieve their distress on the Day of Resurrection.',
    sourceRefAr: 'مجمع البحوث الإسلامية بالأزهر الشريف وفقه السنّة',
    sourceRefEn: 'Al-Azhar Islamic Research Academy & Fiqh al-Sunnah',
  },
  {
    id: 'fatwa-97-scholars-udhiyah-sharing-cattle',
    authority: 'grand_scholars',
    category: 'hajj_umrah',
    questionAr: 'ما ضوابط الاشتراك في الأضحية (البقرة والجاموس والإبل) وتقسيم لحمها؟',
    questionEn: 'What are the rules for sharing a cow or camel for Udhiyah (Qurbani) and dividing the meat?',
    rulingSummaryAr:
      'تجزئ الشاة عن الرجل وأهل بيته، ويجوز اشتراك حتى سبعة أشخاص في البقرة أو الجاموسة أو البعير ولو اختلفت نواياهم (أضحية وعقيقة ولحم) عند الشافعية؛ ويُستحب تقسيم اللحم أثلاثاً: للبيت والأقارب والفقراء.',
    rulingSummaryEn:
      'One sheep suffices for a person and household; up to seven people may share a cow, buffalo, or camel (even with different lawful intentions like Udhiyah and Aqiqah per Shafi’i jurisprudence), and dividing meat into thirds—home, relatives, and the needy—is recommended.',
    detailsAr:
      'أوضح الشيخ السيد سابق وعلماء الأزهر أن السن المعتبر في الأضحية هو ما بلغت فيه الحيوانات النضج الشرعي (أو وفرة اللحم في العجول المسمنة عند دار الإفتاء والأزهر)، وأن تكون سالمة من العيوب الظاهرة كالعرج والمرض البيّن، ولا يُعطى الجزار أجرته من لحم الأضحية بل يُعطى أجره كاملاً ويمكن إهداؤه من اللحم زيادة.',
    detailsEn:
      'Al-Azhar scholars and Fiqh al-Sunnah note the animal must be healthy and free of major defects; the butcher’s fee is paid separately in cash (never as part of the meat), though he may receive meat as an extra gift.',
    evidenceAr: 'عن جابر رضي الله عنه: «نحرنا مع رسول الله ﷺ عام الحديبية البدنة عن سبعة والبقرة عن سبعة» (صحيح مسلم: ١٣١٨).',
    evidenceEn: 'Sahih Muslim (1318): We sacrificed with the Prophet ﷺ a camel for seven and a cow for seven.',
    sourceRefAr: 'فقه السنّة للشيخ السيد سابق وفتاوى هيئة كبار العلماء بالأزهر',
    sourceRefEn: 'Fiqh al-Sunnah (Sheikh Sayyid Sabiq) & Al-Azhar Senior Scholars',
  },
  {
    id: 'fatwa-98-scholars-praying-behind-imam-madhhab',
    authority: 'grand_scholars',
    category: 'worship',
    questionAr: 'هل تصح صلاة المسلم خلف إمام على مذهب فقهي آخر (كالقنوت في الفجر أو رفع اليدين)؟',
    questionEn: 'Is prayer valid behind an Imam who follows a different Sunni legal school (e.g., Qunut at Fajr or raising hands)?',
    rulingSummaryAr:
      'نعم، تصح الصلاة خلف كل إمام مسلم من أهل القبلة بإجماع الأئمة الأربعة؛ واختلاف الفروع الفقهية لا يبطل الصلاة ولا يفرّق صفوف المصلين.',
    rulingSummaryEn:
      'Yes, praying behind any Muslim Imam following another recognized school is completely valid by consensus of the four Imams; minor juristic differences never invalidate prayer or divide the congregation.',
    detailsAr:
      'أكّد الإمام الأكبر محمود شلتوت والشيخ محمد الغزالي وهيئة كبار العلماء أن الصحابة والتابعين والأئمة الأربعة كانوا يصلّون خلف بعضهم رغم اختلافهم في البسملة والقنوت ورفع اليدين؛ فالإمام الشافعي صلى الفجر بجانب ضريح أبي حنيفة فلم يقنت أدباً واحتراماً، ويجب الحذر من إثارة الجدل داخل المساجد.',
    detailsEn:
      'Imam Shaltout and Senior Scholars recall that the Companions and the Four Imams prayed united behind one another despite minor differences in Qunut or Basmalah, urging Muslims to safeguard mosque unity.',
    evidenceAr: 'قوله ﷺ: «إِنَّمَا جُعِلَ الْإِمَامُ لِيُؤْتَمَّ بِهِ» (متفق عليه).',
    evidenceEn: 'Agreed Upon: The Imam is appointed to be followed in unity.',
    sourceRefAr: 'فتاوى الإمام الأكبر محمود شلتوت — أدب الخلاف ووحدة الصف',
    sourceRefEn: 'Fatwas of Grand Imam Mahmoud Shaltout — Etiquette of Difference & Unity',
  },
  {
    id: 'fatwa-99-scholars-sujud-tilawah-ruling',
    authority: 'grand_scholars',
    category: 'worship',
    questionAr: 'ما حكم سجدة التلاوة عند قراءة آيات السجدة في القرآن؟ وماذا يُقال فيها؟',
    questionEn: 'What is the ruling on the prostration of recitation (Sujud al-Tilawah) and what is said during it?',
    rulingSummaryAr:
      'سجدة التلاوة سنة مؤكدة عند جمهور الفقهاء (المالكية والشافعية والحنابلة) لا يأثم تاركها، ويُسنّ أن يسجد سجدة واحدة ويقول: «سَجَدَ وَجْهِي لِلَّذِي خَلَقَهُ وَصَوَّرَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ، فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ».',
    rulingSummaryEn:
      'Sujud al-Tilawah is a confirmed Sunnah per the majority (no sin if omitted); one makes a single prostration saying the Prophetic supplication glorifying Allah for creating one’s face, hearing, and sight.',
    detailsAr:
      'أوضح الإمام النووي وعلماء الأزهر أن في القرآن الكريم أربع عشرة (أو خمس عشرة عند بعضهم) موضعاً للسجود، وتُشرع السجدة للقارئ والمستمع المصغي، ويُستحب فيها الطهارة واستقبال القبلة؛ ومن كان في وسيلة مواصلات أو لم يتمكن من السجود جاز له الإيماء أو الاكتفاء بقول «سبحان الله والحمد لله ولا إله إلا الله والله أكبر».',
    detailsEn:
      'Imam al-Nawawi and Al-Azhar scholars note that while Wudu and facing Qiblah are recommended, if one is commuting or unable to prostrate, omitting it or saying words of glorification carries no sin.',
    evidenceAr: 'حديث عائشة رضي الله عنها في دعاء سجود التلاوة (رواه أبو داود والترمذي وصححه)، وحديث عمر رضي الله عنه: «إن الله لم يفرض علينا السجود إلا أن نشاء» (صحيح البخاري: ١٠٧٧).',
    evidenceEn: 'Sahih al-Bukhari (1077): Umar affirmed Allah did not make recitation prostration obligatory unless we choose to perform it.',
    sourceRefAr: 'التبيان في آداب حملة القرآن للإمام النووي وفقه السنّة',
    sourceRefEn: 'Imam al-Nawawi’s Al-Tibyan & Fiqh al-Sunnah',
  },
  {
    id: 'fatwa-100-scholars-repentance-rights-of-people',
    authority: 'grand_scholars',
    category: 'contemporary',
    questionAr: 'كيف يتوب من ظلم أحداً في ماله أو عرضه أو اغتابه؟',
    questionEn: 'How does one sincerely repent after wronging someone financially, slandering them, or backbiting?',
    rulingSummaryAr:
      'التوبة فيما بين العبد وربه بالإقلاع والندم والعزم؛ أما حقوق الناس المالية فتُردّ لأصحابها (ولو بطريقة غير مباشرة)، وأما الغيبة فإن كان إخبار المغتاب يسبب فتنة كفى الاستغفار له والدعاء وذكره بالخير في المجالس.',
    rulingSummaryEn:
      'Repentance for sins against Allah requires remorse and stopping; financial wrongs must be repaid (even anonymously), whereas for backbiting—if telling the person would cause hurt or strife—praying for them and praising them publicly suffices.',
    detailsAr:
      'قرّر الإمام النووي وكبار علماء الأزهر أن الحقوق المالية لا تسقط إلا بالأداء أو السماح من صاحبها (فإن مات رُدّت لورثته، وإن جُهل مكانه تماماً تُصدّق بها عنه بنية ضمانها له إن ظهر)، بينما الغيبة تُعالج بالاستغفار للمغتاب والثناء عليه بالصدق في المواضع التي ذُكر فيها بسوء دون إيغار صدره.',
    detailsEn:
      'Imam al-Nawawi and Al-Azhar scholars clarify that financial wrongs must be restored to the owner (or heirs, or given to charity on their behalf if impossible to locate), while backbiting is healed through heartfelt prayer and speaking well of the person without reopening wounds.',
    evidenceAr: 'قوله ﷺ: «مَنْ كَانَتْ لَهُ مَظْلَمَةٌ لِأَخِيهِ مِنْ عِرْضِهِ أَوْ شَيْءٍ فَلْيَتَحَلَّلْهُ مِنْهُ الْيَوْمَ» (صحيح البخاري: ٢٤٤٩).',
    evidenceEn: 'Sahih al-Bukhari (2449): Whoever has wronged a fellow human in honor or wealth should seek resolution today.',
    sourceRefAr: 'رياض الصالحين للإمام النووي وفتاوى هيئة كبار العلماء بالأزهر',
    sourceRefEn: 'Imam al-Nawawi’s Riyad as-Salihin & Al-Azhar Senior Scholars',
  },
  {
    id: 'fatwa-101-scholars-istikhara-prayer-signs',
    authority: 'grand_scholars',
    category: 'worship',
    questionAr: 'كيف تُصلى صلاة الاستخارة، وهل يُشترط رؤية منام بعدها؟',
    questionEn: 'How is Salat al-Istikharah performed, and is seeing a dream required afterward?',
    rulingSummaryAr:
      'تُصلى ركعتان من غير الفريضة ثم يُقرأ دعاء الاستخارة النبوي في أي أمر مباح متردد فيه؛ ولا يُشترط رؤية منام، بل علامتها تيسير الله للأمر وشرح الصدر أو صرفه عنك بلطفه، مع أهمية استشارة أهل الخبرة.',
    rulingSummaryEn:
      'Pray two voluntary Rak’ahs and recite the Prophetic Istikharah supplication for any lawful decision; no dream is required—its fruit is Allah facilitating what is good or gently turning away harm, alongside consulting wise advisors.',
    detailsAr:
      'بيّن كبار العلماء أن النبي ﷺ كان يعلّم أصحابه الاستخارة كما يعلّمهم السورة من القرآن، وأن العبد يجمع بين «الاستشارة» لأهل الخبرة والأمانة وبين «الاستخارة» لربه، ثم يمضي فيما تيسّر مطمئناً لتدبير الله دون انتظار رؤيا منامية.',
    detailsEn:
      'Senior scholars emphasize pairing Shura (consulting experienced, trustworthy people) with Istikharah (seeking Allah’s guidance), then proceeding calmly with whatever path opens smoothly without waiting for dreams.',
    evidenceAr: 'حديث جابر بن عبد الله رضي الله عنهما: «كان رسول الله ﷺ يعلّمنا الاستخارة في الأمور كلها كما يعلّمنا السورة من القرآن» (صحيح البخاري: ١١٦٢).',
    evidenceEn: 'Sahih al-Bukhari (1162): Jabir reported the Prophet ﷺ taught Istikharah for all affairs just as he taught a Surah of the Quran.',
    sourceRefAr: 'فقه السنّة للشيخ السيد سابق وفتاوى علماء الأزهر',
    sourceRefEn: 'Fiqh al-Sunnah (Sheikh Sayyid Sabiq) & Al-Azhar Scholars',
  },
  {
    id: 'fatwa-102-scholars-horoscopes-fortune-telling',
    authority: 'grand_scholars',
    category: 'contemporary',
    questionAr: 'ما حكم قراءة الأبراج الفلكية والتنجيم وتصديق العرّافين وقارئي الفنجان؟',
    questionEn: 'What is the ruling on reading zodiac horoscopes, astrology, and believing fortune-tellers?',
    rulingSummaryAr:
      'ادّعاء علم الغيب وقراءة الأبراج وتصديق العرّافين محرم شرعاً ومن كبائر الإثم التي تقدح في كمال التوحيد؛ فلا يعلم الغيب إلا الله وحده.',
    rulingSummaryEn:
      'Claiming knowledge of the unseen, following astrology/horoscopes, and believing fortune-tellers are strictly forbidden sins undermining pure monotheism; only Allah knows the unseen.',
    detailsAr:
      'أوضح كبار علماء الأزهر أن علم الفلك العلمي (حساب المواقيت والأهلّة والكسوف ومسارات الكواكب) علمٌ نافع ممدوح؛ أما التنجيم وربط حظوظ الناس ومستقبلهم بحركة النجوم والأبراج وقراءة الكف والفنجان فخرافة باطلة ونهى عنها الإسلام صراحةً لحفظ العقول والقلوب من الوهم والدجل.',
    detailsEn:
      'Senior Al-Azhar scholars distinguish empirical astronomy (calculating prayer times, lunar months, and eclipses—praised science) from horoscopes and fortune-telling, which Islam strictly forbids to protect reason and pure faith.',
    evidenceAr: 'قوله تعالى: ﴿قُل لَّا يَعْلَمُ مَن فِي السَّمَاوَاتِ وَالْأَرْضِ الْغَيْبَ إِلَّا اللَّهُ﴾ (النمل: ٦٥)، وحديث: «مَنْ أَتَى عَرَّافًا فَسَأَلَهُ عَنْ شَيْءٍ لَمْ تُقْبَلْ لَهُ صَلَاةٌ أَرْبَعِينَ لَيْلَةً» (صحيح مسلم: ٢٢٣٠).',
    evidenceEn: 'Quran (27:65): None in the heavens or earth knows the unseen except Allah, and Sahih Muslim (2230).',
    sourceRefAr: 'فتاوى هيئة كبار العلماء بالأزهر ومجمع البحوث الإسلامية',
    sourceRefEn: 'Al-Azhar Council of Senior Scholars & Islamic Research Academy',
  },
  {
    id: 'fatwa-103-scholars-bribery-wasta',
    authority: 'grand_scholars',
    category: 'transactions',
    questionAr: 'ما حكم الرشوة والمحسوبية (الواسطة) في التوظيف والمعاملات الحكومية؟',
    questionEn: 'What is the ruling on bribery and unfair favoritism (Wasta) in hiring and public services?',
    rulingSummaryAr:
      'الرشوة حرام وملعون فاعلها وآخذها والوسيط فيها، والواسطة التي تُقدّم غير الكفء وتظلم المستحق حرام شرعاً وخيانة للأمانة؛ أما الشفاعة الحسنة للتعريف بكفء يستحق العمل دون ظلم أحد فمباحة.',
    rulingSummaryEn:
      'Bribery is strictly forbidden and cursed for giver, taker, and broker; unfair favoritism that promotes an unqualified person over deserving candidates is a betrayal of trust, whereas recommending a genuinely qualified candidate without harming others is permissible.',
    detailsAr:
      'فرّق كبار العلماء بين «الشفاعة الحسنة» التي تدل على شخص أمين كفء دون تعدٍّ على حق أحد ففيها أجر، وبين «الواسطة الظالمة» التي تُقصي الأكفأ فتُفسد المجتمع وتُعدّ غشاً وخيانة للأمانة العامة، كما أكدوا حرمة الرشوة بجميع مسمياتها (إكرامية غير مشروعة أو هدية لموظف عام).',
    detailsEn:
      'Senior scholars distinguish lawful good recommendation (introducing a qualified person fairly) from corrupt favoritism that deprives more qualified applicants, and confirm bribery remains strictly forbidden even if disguised as a “gift”.',
    evidenceAr: 'قوله تعالى: ﴿مَّن يَشْفَعْ شَفَاعَةً حَسَنَةً يَكُن لَّهُ نَصِيبٌ مِّنْهَا﴾ (النساء: ٨٥)، وحديث: «لَعَنَ رَسُولُ اللَّهِ ﷺ الرَّاشِيَ وَالْمُرْتَشِيَ» (رواه أبو داود والترمذي وصححه).',
    evidenceEn: 'Quran (4:85) & Sahih Hadith (Abu Dawud & At-Tirmidhi): The Prophet ﷺ cursed the giver and receiver of bribes.',
    sourceRefAr: 'فتاوى الإمام جاد الحق وهيئة كبار العلماء بالأزهر الشريف',
    sourceRefEn: 'Fatwas of Imam Gad al-Haq & Al-Azhar Council of Senior Scholars',
  },
  {
    id: 'fatwa-104-scholars-oath-in-anger-kaffarah',
    authority: 'grand_scholars',
    category: 'oaths_vows',
    questionAr: 'ما حكم من حلف بالله ألا يكلّم قريبه أو ألا يفعل خيراً ثم ندم وأراد الصلح؟',
    questionEn: 'What should someone do if they swore by Allah never to speak to a relative or never to do a good deed, and now regret it?',
    rulingSummaryAr:
      'يجب عليه الرجوع فوراً إلى الخير وصلة الرحم، ويحنث في يمينه ويُخرج كفارة اليمين (إطعام عشرة مساكين أو قيمتها نقداً)؛ فلا يصح أن تكون اليمين بالله حاجزاً عن البر والصلح.',
    rulingSummaryEn:
      'They must immediately reconcile and do what is good, breaking that regrettable oath and paying the oath expiation (feeding ten needy persons or its cash value); an oath by Allah must never block righteousness or family reconciliation.',
    detailsAr:
      'بيّن كبار العلماء ودار الإفتاء أن الله نهى أن يجعل المسلم اسمه سبحانه عُرضة لأيمانه ليمتنع عن البر والتقوى والإصلاح بين الناس، ومن حلف على قطيعة رحم أو ترك معروف فالواجب كسر اليمين وفعل الخير وتكفير اليمين.',
    detailsEn:
      'Senior scholars emphasize that the Quran forbids using Allah’s Name as an excuse to avoid goodness or family reconciliation: break the oath, restore family ties, and offer the Kaffarah.',
    evidenceAr: 'قوله تعالى: ﴿وَلَا تَجْعَلُوا اللَّهَ عُرْضَةً لِّأَيْمَانِكُمْ أَن تَبَرُّوا وَتَتَّقُوا وَتُصْلِحُوا بَيْنَ النَّاسِ﴾ (البقرة: ٢٢٤)، وقوله ﷺ: «مَنْ حَلَفَ عَلَى يَمِينٍ فَرَأَى غَيْرَهَا خَيْرًا مِنْهَا فَلْيَأْتِ الَّذِي هُوَ خَيْرٌ وَلْيُكَفِّرْ عَنْ يَمِينِهِ» (صحيح مسلم: ١٦٥٠).',
    evidenceEn: 'Quran (2:224) & Sahih Muslim (1650): Whoever swears an oath and sees something better should do what is better and expiate the oath.',
    sourceRefAr: 'فتاوى الإمام محمود شلتوت وفقه السنّة — باب الأيمان وصلة الرحم',
    sourceRefEn: 'Fatwas of Imam Mahmoud Shaltout & Fiqh al-Sunnah — Oaths & Reconciliation',
  },
];
