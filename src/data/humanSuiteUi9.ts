import type { AppLocale } from '../i18n/languages';

export type HumanSuiteSlug =
  | 'family'
  | 'woman'
  | 'manhood'
  | 'youth'
  | 'human-relations';

export interface HumanSuiteUiStrings {
  backToHub: string;
  backToBranch: string;
  exploreBranch: string;
  readChapter: string;
  chaptersUnit: string;
  readMinUnit: string;
  searchPlaceholder: string;
  searchEmpty: string;
  clearSearch: string;
  listenChapter: string;
  stopAudio: string;
  reciteVerse: string;
  copySummary: string;
  copied: string;
  designCard: string;
  prevChapter: string;
  nextChapter: string;
  layerScripture: string;
  layerHadith: string;
  layerScholarly: string;
  layerHumanScience: string;
  layerScenario: string;
  scenarioSituation: string;
  scenarioWisePath: string;
  scenarioReflect: string;
  sourcesHeading: string;
  charterHeading: string;
  familyChallengeTitle: string;
  familyChallengeDesc: string;
  familyChallengeCta: string;
  pioneersHeading: string;
  pioneersSubtitle: string;
  pioneerEraLabel: string;
  pioneerImpactLabel: string;
  hubTitles: Record<
    HumanSuiteSlug,
    { kicker: string; title: string; subtitle: string }
  >;
}

export const HUMAN_SUITE_UI_9: Record<AppLocale, HumanSuiteUiStrings> = {
  ar: {
    backToHub: 'العودة إلى البوابة الرئيسية',
    backToBranch: 'العودة إلى فصول الباب',
    exploreBranch: 'تصفّح فصول الباب',
    readChapter: 'اقرأ الفصل كاملاً',
    chaptersUnit: 'فصول موثّقة',
    readMinUnit: 'دقائق قراءة',
    searchPlaceholder: 'ابحث في فصول ومواقف هذه الموسوعة...',
    searchEmpty: 'لم نعثر على فصل مطابق لبحثك داخل هذه الموسوعة.',
    clearSearch: 'إظهار جميع الأبواب',
    listenChapter: 'استماع كامل للفصل وتلاوة الآيات',
    stopAudio: 'إيقاف القراءة الصوتية',
    reciteVerse: 'تلاوة الآية',
    copySummary: 'نسخ الخلاصة',
    copied: 'تم النسخ',
    designCard: 'تصميم بطاقة',
    prevChapter: 'الفصل السابق',
    nextChapter: 'الفصل التالي',
    layerScripture: 'أولاً: الشاهد القرآني الكريم',
    layerHadith: 'ثانياً: الهدي النبوي الشريف',
    layerScholarly: 'ثالثاً: التأصيل الشرعي والمنهج الأزهري الوسطي',
    layerHumanScience: 'رابعاً: الرؤية التربوية والمعرفة النفسية الحديثة',
    layerScenario: 'خامساً: موقف حياتي واقعي وتأمل عملي',
    scenarioSituation: 'الموقف الواقعي',
    scenarioWisePath: 'التعامل الحكيم المتوازن',
    scenarioReflect: 'سؤال للتأمل الشخصي',
    sourcesHeading: 'المصادر والمراجع المعتمدة',
    charterHeading: 'ميثاق وضوابط هذا القسم في الزاهد',
    familyChallengeTitle: 'تحدي الأسرة القرآني الأسبوعي',
    familyChallengeDesc:
      'مساحة عائلية دافئة لقراءة سورة أسبوعية معاً وتبادل لطائفها التربوية بين الوالدين والأبناء.',
    familyChallengeCta: 'افتح تحدي الأسرة القرآني',
    pioneersHeading: 'بطاقات تعريفية: رائدات وعالمات في التاريخ الإسلامي',
    pioneersSubtitle:
      'سير موثّقة لعالمات وفقيهات ورائدات في العلم والطب والوقف والقيادة المجتمعية.',
    pioneerEraLabel: 'الحقبة والمكان',
    pioneerImpactLabel: 'الأثر العلمي والمجتمعي',
    hubTitles: {
      family: {
        kicker: 'الأسرة والحياة · بناء البيوت الآمنة على السكن والمودة والرحمة',
        title: 'موسوعة الأسرة والحياة',
        subtitle:
          'دليل شرعي وتربوي متكامل من الاختيار والزواج إلى التربية الواعية وحل الخلافات وصلة الرحم، مع رفض قاطع لكل أشكال الأذى أو الإهانة.',
      },
      woman: {
        kicker: 'مكانة المرأة في الإسلام · الكرامة والعلم والستر والحقوق وصناعة الأجيال',
        title: 'مكانة المرأة في الإسلام',
        subtitle:
          'مرجع أزهري وسطّي موثّق يبرز كيف كرّم القرآن والسنّة المرأة وجعلها أساس المجتمع وصانعة الأجيال، ويكشف حكمة الستر والحجاب وحقوقها الأصيلة ورائدات الحضارة الإسلامية.',
      },
      manhood: {
        kicker: 'الرجل والمروءة · القوة الحقيقية في المسؤولية والرحمة وضبط النفس',
        title: 'موسوعة الرجل والمروءة',
        subtitle:
          'تأصيل صادق للرجولة والمروءة وملف القوامة الموثّق بوصفها رعاية وشراكة وإنفاقاً وحسن عشرة، لا تسلطاً ولا قهراً ولا استعراض قوة.',
      },
      youth: {
        kicker: 'شباب الزاهد · صوت أخ أكبر صادق بلا وعظ جاف ولا وصاية',
        title: 'شباب الزاهد',
        subtitle:
          'مساحة قريبة تبدأ من أسئلتك الحقيقية عن الهوية ومعنى النجاح والصداقة والمشاعر والقلق والعودة إلى الله بالرجاء والسكينة.',
      },
      'human-relations': {
        kicker: 'الإنسان والعلاقات · توازن النفس وفن التواصل والحدود الصحية',
        title: 'موسوعة الإنسان والعلاقات',
        subtitle:
          'فهم المشاعر والغضب والأمان النفسي، وأدوات عملية للإنصات والاختلاف والاعتذار الناضج وبناء علاقات آمنة غير مؤذية.',
      },
    },
  },
  en: {
    backToHub: 'Back to Encyclopedia Hub',
    backToBranch: 'Back to Branch Chapters',
    exploreBranch: 'Explore Chapters',
    readChapter: 'Read Full Chapter',
    chaptersUnit: 'verified chapters',
    readMinUnit: 'min read',
    searchPlaceholder: 'Search chapters and life scenarios...',
    searchEmpty: 'No matching chapters found in this encyclopedia.',
    clearSearch: 'Show All Branches',
    listenChapter: 'Listen to Full Chapter & Recitation',
    stopAudio: 'Stop Audio',
    reciteVerse: 'Recite Verse',
    copySummary: 'Copy Summary',
    copied: 'Copied',
    designCard: 'Design Card',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    layerScripture: '1. Quranic Foundation',
    layerHadith: '2. Prophetic Guidance',
    layerScholarly: '3. Balanced Azhari & Scholarly Framework',
    layerHumanScience: '4. Educational & Modern Psychological Perspective',
    layerScenario: '5. Real-Life Scenario & Practical Reflection',
    scenarioSituation: 'Real-Life Situation',
    scenarioWisePath: 'Wise & Balanced Response',
    scenarioReflect: 'Personal Reflection Prompt',
    sourcesHeading: 'Verified Classical & Institutional Sources',
    charterHeading: 'Al-Zahid Ethics & Safety Charter',
    familyChallengeTitle: 'Weekly Quranic Family Challenge',
    familyChallengeDesc:
      'A warm family space to read a weekly Surah together and reflect on its lessons between parents and children.',
    familyChallengeCta: 'Open Family Challenge',
    pioneersHeading: 'Verified Profiles: Pioneering Women in Islamic History',
    pioneersSubtitle:
      'Documented biographies of female scholars, jurists, physicians, and founders of endowments and universities.',
    pioneerEraLabel: 'Era & Region',
    pioneerImpactLabel: 'Scholarly & Civic Legacy',
    hubTitles: {
      family: {
        kicker: 'Family & Life · Building Safe Homes of Tranquility & Mercy',
        title: 'Family & Life Encyclopedia',
        subtitle:
          'From wise partner selection and marital partnership to conscious parenting, fair conflict resolution, and kinship—with zero tolerance for abuse.',
      },
      woman: {
        kicker: 'Status of Women in Islam · Dignity, Modesty, Rights & Civilization',
        title: 'Status of Women in Islam',
        subtitle:
          'An authoritative Al-Azhar reference illuminating how Quran and Sunnah elevated women as the cornerstone of society, the wisdom of modesty and Hijab, verified rights, and pioneers.',
      },
      manhood: {
        kicker: 'Manhood & Chivalry · True Strength in Responsibility, Mercy & Restraint',
        title: 'Manhood & Chivalry Encyclopedia',
        subtitle:
          'Authentic chivalry (Muru’ah), the scholar-verified Qiwamah Dossier (stewardship and care, never domination), honest livelihood, and tender fatherhood.',
      },
      youth: {
        kicker: 'Al-Zahid Youth · Candid Older-Brother Guidance Without Lecturing',
        title: 'Al-Zahid Youth',
        subtitle:
          'Starting from your real questions about identity, purpose, friendship, mindful love, anxiety, and returning to God with hope and steadiness.',
      },
      'human-relations': {
        kicker: 'Human Nature & Relationships · Emotional Wisdom & Healthy Boundaries',
        title: 'Human Nature & Relationships',
        subtitle:
          'Understanding feelings, anger, and inner safety alongside practical tools for deep listening, mature apology, trust repair, and healthy boundaries.',
      },
    },
  },
  es: {
    backToHub: 'Volver al portal principal',
    backToBranch: 'Volver a los capítulos',
    exploreBranch: 'Explorar capítulos',
    readChapter: 'Leer capítulo completo',
    chaptersUnit: 'capítulos verificados',
    readMinUnit: 'min de lectura',
    searchPlaceholder: 'Buscar capítulos y situaciones reales...',
    searchEmpty: 'No se encontraron capítulos que coincidan con tu búsqueda.',
    clearSearch: 'Mostrar todas las ramas',
    listenChapter: 'Escuchar capítulo completo y recitación',
    stopAudio: 'Detener audio',
    reciteVerse: 'Recitar aleya',
    copySummary: 'Copiar resumen',
    copied: 'Copiado',
    designCard: 'Diseñar tarjeta',
    prevChapter: 'Capítulo anterior',
    nextChapter: 'Capítulo siguiente',
    layerScripture: '1. Fundamento coránico',
    layerHadith: '2. Guía profética auténtica',
    layerScholarly: '3. Marco académico islámico equilibrado',
    layerHumanScience: '4. Perspectiva educativa y psicológica moderna',
    layerScenario: '5. Escenario real y reflexión práctica',
    scenarioSituation: 'Situación real',
    scenarioWisePath: 'Respuesta sabia y equilibrada',
    scenarioReflect: 'Pregunta de reflexión personal',
    sourcesHeading: 'Fuentes clásicas e institucionales verificadas',
    charterHeading: 'Carta ética y de protección en Al-Zahid',
    familyChallengeTitle: 'Desafío Familiar Coránico Semanal',
    familyChallengeDesc:
      'Un espacio familiar cálido para leer juntos una sura semanal y compartir sus enseñanzas entre padres e hijos.',
    familyChallengeCta: 'Abrir Desafío Familiar',
    pioneersHeading: 'Perfiles verificados: Pioneras en la historia islámica',
    pioneersSubtitle:
      'Biografías documentadas de eruditas, juristas, médicas y fundadoras de universidades y obras benéficas.',
    pioneerEraLabel: 'Época y región',
    pioneerImpactLabel: 'Legado científico y social',
    hubTitles: {
      family: {
        kicker: 'Familia y Vida · Hogares seguros de sosiego y misericordia',
        title: 'Enciclopedia de la Familia y la Vida',
        subtitle:
          'Desde la elección consciente y la armonía conyugal hasta la crianza sabia, la resolución justa de conflictos y el cuidado familiar.',
      },
      woman: {
        kicker: 'El Estatus de la Mujer en el Islam · Dignidad, Recato, Derechos y Saber',
        title: 'El Estatus de la Mujer en el Islam',
        subtitle:
          'Referencia moderada de Al-Azhar sobre cómo el Corán y la Sunna honraron a la mujer como pilar social, la sabiduría del hiyab, derechos documentados y pioneras.',
      },
      manhood: {
        kicker: 'Hombría y Caballerosidad · Fuerza real en responsabilidad y autocontrol',
        title: 'Enciclopedia del Hombre y la Caballerosidad',
        subtitle:
          'Nobleza de carácter, el expediente verificado de Qiwamah como cuidado y nunca dominio, sustento digno y paternidad afectuosa.',
      },
      youth: {
        kicker: 'Juventud Al-Zahid · Diálogo honesto sin sermones rígidos',
        title: 'Juventud Al-Zahid',
        subtitle:
          'Partiendo de tus preguntas reales sobre identidad, propósito, amistad, amor responsable, ansiedad y regreso a Dios con esperanza.',
      },
      'human-relations': {
        kicker: 'Ser Humano y Relaciones · Inteligencia emocional y límites sanos',
        title: 'Naturaleza Humana y Relaciones',
        subtitle:
          'Comprender emociones, ira y seguridad interior junto a herramientas prácticas de escucha, disculpa madura y límites saludables.',
      },
    },
  },
  fr: {
    backToHub: 'Retour au portail principal',
    backToBranch: 'Retour aux chapitres',
    exploreBranch: 'Explorer les chapitres',
    readChapter: 'Lire le chapitre complet',
    chaptersUnit: 'chapitres vérifiés',
    readMinUnit: 'min de lecture',
    searchPlaceholder: 'Rechercher des chapitres et situations réelles...',
    searchEmpty: 'Aucun chapitre correspondant trouvé dans cette encyclopédie.',
    clearSearch: 'Afficher toutes les branches',
    listenChapter: 'Écouter le chapitre complet et la récitation',
    stopAudio: 'Arrêter l’audio',
    reciteVerse: 'Réciter le verset',
    copySummary: 'Copier le résumé',
    copied: 'Copié',
    designCard: 'Créer une carte',
    prevChapter: 'Chapitre précédent',
    nextChapter: 'Chapitre suivant',
    layerScripture: '1. Fondement coranique',
    layerHadith: '2. Guidance prophétique authentique',
    layerScholarly: '3. Cadre savant et équilibre d’Al-Azhar',
    layerHumanScience: '4. Regard éducatif et psychologique moderne',
    layerScenario: '5. Situation vécue et réflexion pratique',
    scenarioSituation: 'Situation concrète',
    scenarioWisePath: 'Réponse sage et équilibrée',
    scenarioReflect: 'Question de réflexion personnelle',
    sourcesHeading: 'Sources classiques et institutionnelles vérifiées',
    charterHeading: 'Charte éthique et de protection Al-Zahid',
    familyChallengeTitle: 'Défi Familial Coranique Hebdomadaire',
    familyChallengeDesc:
      'Un espace familial chaleureux pour lire ensemble une sourate chaque semaine et partager ses leçons.',
    familyChallengeCta: 'Ouvrir le Défi Familial',
    pioneersHeading: 'Portraits vérifiés : Pionnières de l’histoire islamique',
    pioneersSubtitle:
      'Biographies documentées de savantes, juristes, médecins et fondatrices d’universités et de fondations.',
    pioneerEraLabel: 'Époque et région',
    pioneerImpactLabel: 'Héritage scientifique et social',
    hubTitles: {
      family: {
        kicker: 'Famille & Vie · Bâtir des foyers sûrs de paix et de miséricorde',
        title: 'Encyclopédie de la Famille et de la Vie',
        subtitle:
          'Du choix réfléchi et de l’harmonie conjugale à l’éducation bienveillante, la gestion juste des conflits et les liens de parenté.',
      },
      woman: {
        kicker: 'Le Statut de la Femme en Islam · Dignité, Pudeur, Droits & Savoir',
        title: 'Le Statut de la Femme en Islam',
        subtitle:
          'Une référence modérée d’Al-Azhar montrant comment le Coran et la Sunna ont élevé la femme en pilier social, la sagesse du hijab, ses droits et ses pionnières.',
      },
      manhood: {
        kicker: 'Virilité & Chevalerie · Vraie force dans la responsabilité et la retenue',
        title: 'Encyclopédie de l’Homme et de la Chevalerie',
        subtitle:
          'Muru’ah authentique, dossier vérifié sur la Qiwamah comme soin et jamais domination, travail honnête et paternité bienveillante.',
      },
      youth: {
        kicker: 'Jeunesse Al-Zahid · Un grand frère sincère, sans leçons moralisatrices',
        title: 'Jeunesse Al-Zahid',
        subtitle:
          'À partir de vos vraies questions sur l’identité, le sens de la réussite, l’amitié, l’amour responsable, l’anxiété et le retour vers Dieu.',
      },
      'human-relations': {
        kicker: 'Nature Humaine & Relations · Sagesse émotionnelle et limites saines',
        title: 'Nature Humaine et Relations',
        subtitle:
          'Comprendre ses émotions, la colère et la sécurité intérieure avec des outils concrets d’écoute, d’excuse sincère et de limites saines.',
      },
    },
  },
  nl: {
    backToHub: 'Terug naar hoofdportaal',
    backToBranch: 'Terug naar hoofdstukken',
    exploreBranch: 'Hoofdstukken bekijken',
    readChapter: 'Lees volledig hoofdstuk',
    chaptersUnit: 'geverifieerde hoofdstukken',
    readMinUnit: 'min leestijd',
    searchPlaceholder: 'Zoek hoofdstukken en praktijksituaties...',
    searchEmpty: 'Geen overeenkomende hoofdstukken gevonden.',
    clearSearch: 'Toon alle onderdelen',
    listenChapter: 'Beluister volledig hoofdstuk & recitatie',
    stopAudio: 'Stop audio',
    reciteVerse: 'Reciteer vers',
    copySummary: 'Kopieer samenvatting',
    copied: 'Gekopieerd',
    designCard: 'Ontwerp kaart',
    prevChapter: 'Vorig hoofdstuk',
    nextChapter: 'Volgend hoofdstuk',
    layerScripture: '1. Koranische grondslag',
    layerHadith: '2. Profetische leiding',
    layerScholarly: '3. Evenwichtig islamitisch-geleerd kader',
    layerHumanScience: '4. Pedagogisch en modern psychologisch perspectief',
    layerScenario: '5. Praktijksituatie en persoonlijke reflectie',
    scenarioSituation: 'Praktijksituatie',
    scenarioWisePath: 'Wijze en evenwichtige benadering',
    scenarioReflect: 'Vraag ter zelfreflectie',
    sourcesHeading: 'Geverifieerde klassieke en academische bronnen',
    charterHeading: 'Ethisch en veiligheidshandvest van Al-Zahid',
    familyChallengeTitle: 'Wekelijkse Koran Gezinsuitdaging',
    familyChallengeDesc:
      'Een warme gezinsruimte om samen wekelijks een soera te lezen en lessen te delen.',
    familyChallengeCta: 'Open Gezinsuitdaging',
    pioneersHeading: 'Geverifieerde profielen: Pionierende vrouwen in de islamitische geschiedenis',
    pioneersSubtitle:
      'Gedocumenteerde biografieën van vrouwelijke geleerden, juristen, artsen en oprichters van universiteiten.',
    pioneerEraLabel: 'Tijdperk en regio',
    pioneerImpactLabel: 'Wetenschappelijke en maatschappelijke nalatenschap',
    hubTitles: {
      family: {
        kicker: 'Gezin & Leven · Veilige huizen bouwen op rust en barmhartigheid',
        title: 'Encyclopedie voor Gezin & Leven',
        subtitle:
          'Van bewuste partnerkeuze en huwelijksharmonie tot liefdevol opvoeden, eerlijke conflictoplossing en familiebanden.',
      },
      woman: {
        kicker: 'De Positie van de Vrouw in de Islam · Waardigheid, Kennis & Rechten',
        title: 'De Positie van de Vrouw in de Islam',
        subtitle:
          'Een gezaghebbende Al-Azhar-gids over hoe Koran en Soenna de vrouw verhieven als fundament van de samenleving, de wijsheid van de hijab en historische pioniers.',
      },
      manhood: {
        kicker: 'Mannelijkheid & Ridderlijkheid · Echte kracht in verantwoordelijkheid',
        title: 'Encyclopedie van Mannelijkheid & Muru’ah',
        subtitle:
          'Authentieke ridderlijkheid, het geverifieerde Qiwamah-dossier als zorg in plaats van overheersing, eerlijk werk en betrokken vaderschap.',
      },
      youth: {
        kicker: 'Al-Zahid Jongeren · Oprechte begeleiding zonder belerende toon',
        title: 'Al-Zahid Jongeren',
        subtitle:
          'Vanuit echte vragen over identiteit, doel, vriendschap, bewuste liefde, angst en terugkeer tot God met hoop.',
      },
      'human-relations': {
        kicker: 'Mens & Relaties · Emotionele wijsheid en gezonde grenzen',
        title: 'Menselijke Natuur & Relaties',
        subtitle:
          'Emoties, woede en innerlijke rust begrijpen met praktische handvatten voor luisteren, excuses en gezonde grenzen.',
      },
    },
  },
  de: {
    backToHub: 'Zurück zum Hauptportal',
    backToBranch: 'Zurück zu den Kapiteln',
    exploreBranch: 'Kapitel erkunden',
    readChapter: 'Ganzes Kapitel lesen',
    chaptersUnit: 'geprüfte Kapitel',
    readMinUnit: 'Min. Lesezeit',
    searchPlaceholder: 'Kapitel und Alltagssituationen durchsuchen...',
    searchEmpty: 'Keine passenden Kapitel in dieser Enzyklopädie gefunden.',
    clearSearch: 'Alle Bereiche anzeigen',
    listenChapter: 'Ganzes Kapitel & Rezitation anhören',
    stopAudio: 'Audio stoppen',
    reciteVerse: 'Vers rezitieren',
    copySummary: 'Zusammenfassung kopieren',
    copied: 'Kopiert',
    designCard: 'Karte gestalten',
    prevChapter: 'Vorheriges Kapitel',
    nextChapter: 'Nächstes Kapitel',
    layerScripture: '1. Koranische Grundlage',
    layerHadith: '2. Prophetische Wegweisung',
    layerScholarly: '3. Ausgewogener gelehrter Rahmen (Al-Azhar)',
    layerHumanScience: '4. Pädagogische & moderne psychologische Sicht',
    layerScenario: '5. Reale Alltagssituation & Reflexion',
    scenarioSituation: 'Alltagssituation',
    scenarioWisePath: 'Weise und ausgewogene Antwort',
    scenarioReflect: 'Frage zur Selbstreflexion',
    sourcesHeading: 'Geprüfte klassische und institutionelle Quellen',
    charterHeading: 'Ethik- und Schutzcharta von Al-Zahid',
    familyChallengeTitle: 'Wöchentliche Koran-Familienchallenge',
    familyChallengeDesc:
      'Ein warmer Familienraum zum gemeinsamen wöchentlichen Lesen einer Sure und gemeinsamen Austausch.',
    familyChallengeCta: 'Familienchallenge öffnen',
    pioneersHeading: 'Geprüfte Porträts: Pionierinnen der islamischen Geschichte',
    pioneersSubtitle:
      'Dokumentierte Biografien weiblicher Gelehrter, Juristinnen, Ärztinnen und Universitätsgründerinnen.',
    pioneerEraLabel: 'Epoche & Region',
    pioneerImpactLabel: 'Wissenschaftliches & gesellschaftliches Erbe',
    hubTitles: {
      family: {
        kicker: 'Familie & Leben · Sichere Häuser aus Geborgenheit und Barmherzigkeit',
        title: 'Enzyklopädie Familie & Leben',
        subtitle:
          'Von bewusster Partnerwahl und ehelicher Partnerschaft bis zu achtsamer Erziehung, fairer Konfliktlösung und Familienbanden.',
      },
      woman: {
        kicker: 'Die Stellung der Frau im Islam · Würde, Sittsamkeit, Wissen & Rechte',
        title: 'Die Stellung der Frau im Islam',
        subtitle:
          'Eine fundierte Al-Azhar-Referenz darüber, wie Koran und Sunna die Frau als Fundament der Gesellschaft ehrten, über die Weisheit des Hijab, verbriefte Rechte und Pionierinnen.',
      },
      manhood: {
        kicker: 'Männlichkeit & Ritterlichkeit · Wahre Stärke in Verantwortung',
        title: 'Enzyklopädie Mann & Muru’ah',
        subtitle:
          'Authentische Ritterlichkeit, das geprüfte Qiwamah-Dossier als Fürsorge statt Dominanz, ehrliche Arbeit und liebevolle Vaterschaft.',
      },
      youth: {
        kicker: 'Al-Zahid Jugend · Ehrlicher Dialog auf Augenhöhe ohne Belehrung',
        title: 'Al-Zahid Jugend',
        subtitle:
          'Ausgehend von echten Fragen zu Identität, Erfolg, Freundschaft, reifer Liebe, Angst und hoffnungsvoller Rückkehr zu Gott.',
      },
      'human-relations': {
        kicker: 'Mensch & Beziehungen · Emotionale Reife und gesunde Grenzen',
        title: 'Menschliche Natur & Beziehungen',
        subtitle:
          'Gefühle, Wut und innere Sicherheit verstehen – mit praktischen Wegen für Zuhören, reife Entschuldigung und gesunde Grenzen.',
      },
    },
  },
  tr: {
    backToHub: 'Ana Kapıya Dön',
    backToBranch: 'Bölüm Fasıllarına Dön',
    exploreBranch: 'Bölümleri İncele',
    readChapter: 'Bölümün Tamamını Oku',
    chaptersUnit: 'onaylı bölüm',
    readMinUnit: 'dk okuma',
    searchPlaceholder: 'Bölümler ve gerçek hayat örneklerinde ara...',
    searchEmpty: 'Bu ansiklopedide aramanızla eşleşen bölüm bulunamadı.',
    clearSearch: 'Tüm Bölümleri Göster',
    listenChapter: 'Bölümü ve Tilaveti Tam Dinle',
    stopAudio: 'Sesi Durdur',
    reciteVerse: 'Ayeti Dinle',
    copySummary: 'Özeti Kopyala',
    copied: 'Kopyalandı',
    designCard: 'Kart Tasarla',
    prevChapter: 'Önceki Bölüm',
    nextChapter: 'Sonraki Bölüm',
    layerScripture: '1. Kur’an-ı Kerim Delili',
    layerHadith: '2. Sahih Nebevi Rehberlik',
    layerScholarly: '3. Dengeli İlmî ve Ezherî Çerçeve',
    layerHumanScience: '4. Eğitimsel ve Modern Psikolojik Bakış',
    layerScenario: '5. Gerçek Hayat Senaryosu ve Tefekkür',
    scenarioSituation: 'Gerçek Durum',
    scenarioWisePath: 'Hikmetli ve Dengeli Yaklaşım',
    scenarioReflect: 'Kişisel Tefekkür Sorusu',
    sourcesHeading: 'Onaylı Klasik ve Kurumsal Kaynaklar',
    charterHeading: 'Al-Zahid Etik ve Güvenlik İlkesi',
    familyChallengeTitle: 'Haftalık Kur’an Aile Buluşması',
    familyChallengeDesc:
      'Anne-baba ve çocukların her hafta bir sureyi birlikte okuyup derslerini paylaştığı sıcak aile alanı.',
    familyChallengeCta: 'Aile Buluşmasını Aç',
    pioneersHeading: 'Belgeli Portreler: İslam Tarihinin Öncü Kadınları',
    pioneersSubtitle:
      'Âlimeler, fakihler, hekimler ile üniversite ve vakıf kurucusu öncü kadınların belgeli hayat hikâyeleri.',
    pioneerEraLabel: 'Dönem ve Bölge',
    pioneerImpactLabel: 'İlmî ve Toplumsal Miras',
    hubTitles: {
      family: {
        kicker: 'Aile ve Hayat · Huzur, Sevgi ve Merhamet Üzerine Güvenli Yuvalar',
        title: 'Aile ve Hayat Ansiklopedisi',
        subtitle:
          'Bilinçli eş seçiminden evlilik merhametine, çağdaş çocuk eğitiminden adil kriz yönetimine ve sıla-i rahime kapsamlı rehber.',
      },
      woman: {
        kicker: 'İslam’da Kadının Yeri ve Değeri · Onur, Tesettür, İlim ve Haklar',
        title: 'İslam’da Kadının Yeri ve Değeri',
        subtitle:
          'Kur’an ve Sünnet’in kadını toplumun temeli olarak nasıl yücelttiğini, tesettür ve hicabın hikmetini, şer’î haklarını ve öncü kadınları anlatan mutedil Ezher kaynağı.',
      },
      manhood: {
        kicker: 'Erkeklik ve Mürüvvet · Gerçek Güç Sorumluluk ve Öfke Kontrolündedir',
        title: 'Erkek ve Mürüvvet Ansiklopedisi',
        subtitle:
          'Gerçek mürüvvet, tahakküm değil bakım ve ortaklık olarak belgeli Kıvamet dosyası, helal kazanç ve şefkatli babalık.',
      },
      youth: {
        kicker: 'Al-Zahid Gençlik · Kuru Nasihat Değil Samimi Ağabey Rehberliği',
        title: 'Al-Zahid Gençlik',
        subtitle:
          'Kimlik, gerçek başarı, arkadaşlık, bilinçli sevgi, kaygı ve umutla Allah’a dönüş hakkındaki samimi sorularından başlayan alan.',
      },
      'human-relations': {
        kicker: 'İnsan ve İlişkiler · Duygusal Denge ve Sağlıklı Sınırlar',
        title: 'İnsan ve İlişkiler Ansiklopedisi',
        subtitle:
          'Duyguları, öfkeyi ve iç güveni anlamak; derin dinleme, olgun özür ve incitmeyen sağlıklı sınırlar kurmak için pratik rehber.',
      },
    },
  },
  id: {
    backToHub: 'Kembali ke Beranda Ensiklopedia',
    backToBranch: 'Kembali ke Daftar Bab',
    exploreBranch: 'Jelajahi Bab',
    readChapter: 'Baca Bab Lengkap',
    chaptersUnit: 'bab terverifikasi',
    readMinUnit: 'menit baca',
    searchPlaceholder: 'Cari bab dan kisah nyata...',
    searchEmpty: 'Tidak ditemukan bab yang sesuai dengan pencarian Anda.',
    clearSearch: 'Tampilkan Semua Cabang',
    listenChapter: 'Dengarkan Bab Lengkap & Tilawah',
    stopAudio: 'Hentikan Audio',
    reciteVerse: 'Putar Tilawah Ayat',
    copySummary: 'Salin Ringkasan',
    copied: 'Tersalin',
    designCard: 'Desain Kartu',
    prevChapter: 'Bab Sebelumnya',
    nextChapter: 'Bab Berikutnya',
    layerScripture: '1. Landasan Al-Qur’an',
    layerHadith: '2. Petunjuk Hadis Shahih',
    layerScholarly: '3. Kerangka Ilmiah & Moderasi Al-Azhar',
    layerHumanScience: '4. Perspektif Pendidikan & Psikologi Modern',
    layerScenario: '5. Skenario Nyata & Refleksi Praktis',
    scenarioSituation: 'Situasi Nyata',
    scenarioWisePath: 'Sikap Bijak & Seimbang',
    scenarioReflect: 'Pertanyaan Refleksi Diri',
    sourcesHeading: 'Sumber Klasik & Kelembagaan Terverifikasi',
    charterHeading: 'Piagam Etika & Perlindungan Al-Zahid',
    familyChallengeTitle: 'Tantangan Al-Qur’an Keluarga Mingguan',
    familyChallengeDesc:
      'Ruang keluarga hangat untuk membaca satu surah bersama tiap pekan dan berbagi hikmah antara orang tua dan anak.',
    familyChallengeCta: 'Buka Tantangan Keluarga',
    pioneersHeading: 'Profil Terverifikasi: Tokoh Perempuan Pelopor dalam Sejarah Islam',
    pioneersSubtitle:
      'Biografi terdokumentasi para ulama perempuan, ahli fikih, tabib, dan pendiri universitas serta wakaf.',
    pioneerEraLabel: 'Masa & Wilayah',
    pioneerImpactLabel: 'Warisan Ilmu & Sosial',
    hubTitles: {
      family: {
        kicker: 'Keluarga & Kehidupan · Membangun Rumah Aman Penuh Sakinah & Rahmah',
        title: 'Ensiklopedia Keluarga & Kehidupan',
        subtitle:
          'Dari memilih pasangan secara bijak dan kemitraan pernikahan hingga pengasuhan sadar, penyelesaian konflik adil, dan silaturahmi.',
      },
      woman: {
        kicker: 'Kedudukan Perempuan dalam Islam · Martabat, Hijab, Ilmu & Hak',
        title: 'Kedudukan Perempuan dalam Islam',
        subtitle:
          'Rujukan moderat Al-Azhar tentang bagaimana Al-Qur’an dan Sunnah memuliakan perempuan sebagai fondasi peradaban, hikmah hijab, hak syar’i, dan tokoh pelopor.',
      },
      manhood: {
        kicker: 'Laki-Laki & Muru’ah · Kekuatan Sejati dalam Tanggung Jawab & Kasih',
        title: 'Ensiklopedia Laki-Laki & Muru’ah',
        subtitle:
          'Makna muru’ah sejati, berkas Qiwamah terverifikasi sebagai amanah perawatan bukan dominasi, nafkah halal, dan keayahan penuh kasih.',
      },
      youth: {
        kicker: 'Pemuda Al-Zahid · Teman Bicara Jujur Tanpa Ceramah Kaku',
        title: 'Pemuda Al-Zahid',
        subtitle:
          'Berangkat dari pertanyaan nyata tentang jati diri, makna sukses, persahabatan, cinta dewasa, kecemasan, dan kembali kepada Allah.',
      },
      'human-relations': {
        kicker: 'Manusia & Relasi · Kematangan Emosi & Batasan Sehat',
        title: 'Ensiklopedia Manusia & Relasi',
        subtitle:
          'Memahami perasaan, amarah, dan rasa aman batin disertai panduan praktis mendengar mendalam, meminta maaf, dan batas sehat.',
      },
    },
  },
  it: {
    backToHub: 'Torna al portale principale',
    backToBranch: 'Torna ai capitoli',
    exploreBranch: 'Esplora i capitoli',
    readChapter: 'Leggi il capitolo completo',
    chaptersUnit: 'capitoli verificati',
    readMinUnit: 'min di lettura',
    searchPlaceholder: 'Cerca capitoli e situazioni reali...',
    searchEmpty: 'Nessun capitolo trovato per la tua ricerca.',
    clearSearch: 'Mostra tutte le sezioni',
    listenChapter: 'Ascolta capitolo completo e recitazione',
    stopAudio: 'Ferma audio',
    reciteVerse: 'Recita il versetto',
    copySummary: 'Copia sintesi',
    copied: 'Copiato',
    designCard: 'Crea scheda',
    prevChapter: 'Capitolo precedente',
    nextChapter: 'Capitolo successivo',
    layerScripture: '1. Fondamento coranico',
    layerHadith: '2. Guida profetica autentica',
    layerScholarly: '3. Quadro dottrinale equilibrato (Al-Azhar)',
    layerHumanScience: '4. Prospettiva educativa e psicologica moderna',
    layerScenario: '5. Scenario reale e riflessione pratica',
    scenarioSituation: 'Situazione reale',
    scenarioWisePath: 'Risposta saggia ed equilibrata',
    scenarioReflect: 'Domanda di riflessione personale',
    sourcesHeading: 'Fonti classiche e istituzionali verificate',
    charterHeading: 'Carta etica e di tutela Al-Zahid',
    familyChallengeTitle: 'Sfida Familiare Coranica Settimanale',
    familyChallengeDesc:
      'Uno spazio familiare caldo per leggere insieme una sura ogni settimana e condividerne le lezioni.',
    familyChallengeCta: 'Apri Sfida Familiare',
    pioneersHeading: 'Profili verificati: Pioniere nella storia islamica',
    pioneersSubtitle:
      'Biografie documentate di studiose, giuriste, medichesse e fondatrici di università e opere caritatevoli.',
    pioneerEraLabel: 'Epoca e regione',
    pioneerImpactLabel: 'Eredità scientifica e sociale',
    hubTitles: {
      family: {
        kicker: 'Famiglia e Vita · Case sicure di quiete e misericordia',
        title: 'Enciclopedia della Famiglia e della Vita',
        subtitle:
          'Dalla scelta consapevole e armonia coniugale alla genitorialità attenta, gestione giusta dei conflitti e legami familiari.',
      },
      woman: {
        kicker: 'Lo Status della Donna nell’Islam · Dignità, Modestia, Sapere e Diritti',
        title: 'Lo Status della Donna nell’Islam',
        subtitle:
          'Una guida moderata di Al-Azhar su come Corano e Sunna abbiano elevato la donna a pilastro sociale, la saggezza dell’hijab, i diritti documentati e le pioniere.',
      },
      manhood: {
        kicker: 'Uomo e Cavalleria · Vera forza nella responsabilità e nell’autocontrollo',
        title: 'Enciclopedia dell’Uomo e della Muru’ah',
        subtitle:
          'Cavalleria autentica, il dossier verificato sulla Qiwamah come cura e mai dominio, lavoro onesto e paternità affettuosa.',
      },
      youth: {
        kicker: 'Giovani Al-Zahid · Dialogo sincero senza prediche rigide',
        title: 'Giovani Al-Zahid',
        subtitle:
          'Partendo dalle domande reali su identità, senso del successo, amicizia, amore responsabile, ansia e ritorno a Dio con speranza.',
      },
      'human-relations': {
        kicker: 'Natura Umana e Relazioni · Saggezza emotiva e confini sani',
        title: 'Natura Umana e Relazioni',
        subtitle:
          'Comprendere emozioni, rabbia e sicurezza interiore con strumenti pratici di ascolto profondo, scuse mature e confini sani.',
      },
    },
  },
};
