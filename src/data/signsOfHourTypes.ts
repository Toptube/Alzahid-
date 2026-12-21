import type { AppLocale } from '../i18n/languages';

export type SignsScholarId = 'shaarawi-signs' | 'hassan-ahdath' | 'kafi-akhira';

export type SignsStageTag =
  | 'introduction'
  | 'death-barzakh'
  | 'minor-signs'
  | 'major-signs'
  | 'resurrection'
  | 'judgment'
  | 'paradise-hell';

export interface SignsQuranRef {
  surahNumber: number;
  ayahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahTextAr: string;
  meaningAr?: string;
}

export interface SignsHadithRef {
  textAr: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
}

export interface SignsEpisode {
  id: string;
  scholarId: SignsScholarId;
  order: number;
  /** Optional sub-series grouping (e.g. Dr. Omar Abdel-Kafy: الوعد الحق / الدار الآخرة / أشراط الساعة) */
  seriesPart?: {
    id: string;
    labelAr: string;
    labelEn: string;
  };
  stage: SignsStageTag;
  titleAr: string;
  titleEn: string;
  /** Concise 1–2 line description shown in the Scholar Index */
  subtitleAr: string;
  subtitleEn: string;
  durationSec: number;
  durationLabel: string;
  /** Primary verified Archive.org direct MP3 URL */
  audioUrl: string;
  /** Verified mirror MP3 URL on Archive.org */
  fallbackAudioUrl?: string;
  /** Structured scholarly written exposition matching the actual lecture audio */
  writtenParagraphsAr: string[];
  /** Key faith & jurisprudential takeaways */
  keyPointsAr: string[];
  /** Authentic English scholarly overview for non-Arabic readers & 9-language translation */
  summaryEn: string;
  /** Verified Quranic anchor verses (jump directly to Mushaf) */
  quranRefs: SignsQuranRef[];
  /** Authentic Sahih Bukhari / Sahih Muslim / verified Sunan hadiths */
  hadiths: SignsHadithRef[];
  /** Reference provenance (book / lecture series) */
  sourceNoteAr: string;
  keywords: string[];
}

export interface SignsScholarVolume {
  id: SignsScholarId;
  order: 1 | 2 | 3;
  nameAr: string;
  nameEn: string;
  honorificAr: string;
  honorificEn: string;
  volumeTitleAr: string;
  volumeTitleEn: string;
  /** Short, direct 1–2 line summary of what this scholar covers */
  subtitleAr: string;
  subtitleEn: string;
  /** Direct, honest 2–3 line description shown inside the scholar's independent page */
  bioAr: string;
  bioEn: string;
  archiveOriginAr: string;
  accentFrom: string;
  accentTo: string;
  episodeCount: number;
  totalHoursLabelAr: string;
  totalHoursLabelEn: string;
}

/**
 * STRICT SCHOLAR ORDER:
 * 1. الإمام الشيخ محمد متولي الشعراوي (١٨ فصلاً)
 * 2. الشيخ محمد حسان (٢٩ حلقة)
 * 3. الدكتور عمر عبد الكافي (٩٥ محاضرة)
 * Total: 142 verified audio + written lectures
 */
export const SIGNS_SCHOLAR_VOLUMES: SignsScholarVolume[] = [
  {
    id: 'shaarawi-signs',
    order: 1,
    nameAr: 'الإمام الشيخ محمد متولي الشعراوي',
    nameEn: 'Imam Muhammad Metwalli Al-Shaarawi',
    honorificAr: 'إمام الدعاة — رحمه الله',
    honorificEn: 'Imam of Preachers — May Allah have mercy on him',
    volumeTitleAr: 'خواطر الإمام في علامات الساعة ويوم القيامة',
    volumeTitleEn: 'Reflections on the Signs of the Hour & Judgment Day',
    subtitleAr:
      '١٨ فصلاً صوتياً ونصياً من خواطره الموثّقة في تفسير آيات الساعة، والبرزخ، والدخان، والدابة، ويأجوج ومأجوج، والبعث، والجنة والنار.',
    subtitleEn:
      '18 verified audio & written chapters from his Quranic reflections on the Hour, Barzakh, the Smoke, the Beast, Gog & Magog, Resurrection, Paradise, and Hellfire.',
    bioAr:
      'تجمع هذه الصفحة ١٨ فصلاً مختاراً من خواطر الإمام الشعراوي رحمه الله حول آيات أشراط الساعة وأهوال القيامة، حيث يرتبط كل فصل بتسجيله الصوتي الكامل للآيات نفسها مع الشرح الكتابي والفوائد والشواهد.',
    bioEn:
      'This dedicated library brings together 18 verified chapters of Imam Al-Shaarawi’s Quranic reflections on the Signs of the Hour and the Hereafter, each paired directly with his original audio recording and structured written exposition.',
    archiveOriginAr: 'أرشيف خواطر الإمام الشعراوي الكامل — صوت ونص مطابق للآيات',
    accentFrom: '#115E59',
    accentTo: '#0F3D3E',
    episodeCount: 18,
    totalHoursLabelAr: '١٢ ساعة صوتية',
    totalHoursLabelEn: '12 Audio Hours',
  },
  {
    id: 'hassan-ahdath',
    order: 2,
    nameAr: 'الشيخ محمد حسان',
    nameEn: 'Sheikh Muhammad Hassan',
    honorificAr: 'فضيلة الشيخ الداعية',
    honorificEn: 'Islamic Scholar & Preacher',
    volumeTitleAr: 'سلسلة «أحداث النهاية» الكاملة',
    volumeTitleEn: 'Complete "Events of the End" (Ahdath Al-Nihaya) Series',
    subtitleAr:
      '٢٩ حلقة كاملة مرتّبة من الموت والقبر، مروراً بالعلامات الصغرى والكبرى العشر، حتى النفخ في الصور والميزان والصراط والجنة والنار.',
    subtitleEn:
      'All 29 chronological episodes from death and the grave through every Minor and Major Sign to the Trumpet, Scales, Sirat, Paradise, and Hellfire.',
    bioAr:
      'هنا سلسلة «أحداث النهاية» كاملةً في ٢٩ حلقة صوتية ونصية متسلسلة للشيخ محمد حسان، تبدأ بالموت وعذاب القبر، وتفصّل العلامات الصغرى والكبرى العشر بالدليل من القرآن والصحيحين، وتختم بالجنة والنار.',
    bioEn:
      'Here is the complete 29-episode "Ahdath Al-Nihaya" series by Sheikh Muhammad Hassan in chronological order, grounded in the Quran and authentic Hadith from Bukhari and Muslim.',
    archiveOriginAr: 'أرشيف سلسلة أحداث النهاية الكاملة (٢٩ حلقة صوت ونص)',
    accentFrom: '#7C2D12',
    accentTo: '#431407',
    episodeCount: 29,
    totalHoursLabelAr: '٢٨ ساعة صوتية',
    totalHoursLabelEn: '28 Audio Hours',
  },
  {
    id: 'kafi-akhira',
    order: 3,
    nameAr: 'الدكتور عمر عبد الكافي',
    nameEn: 'Dr. Omar Abdel-Kafy',
    honorificAr: 'فضيلة الداعية والمفكر الإسلامي',
    honorificEn: 'Islamic Thinker & Preacher',
    volumeTitleAr: 'الموسوعة الكاملة: «الوعد الحق» و«الدار الآخرة» و«أشراط الساعة»',
    volumeTitleEn: 'Complete Library: "The True Promise", "The Hereafter" & "Signs of the Hour"',
    subtitleAr:
      '٩٥ محاضرة صوتية ونصية كاملة: «الوعد الحق» (٤٠ حلقة) + «الدار الآخرة» (٣٢ درساً مطوّلاً) + «أشراط الساعة ولقاءات اليوم الآخر» (٢٣ محاضرة).',
    subtitleEn:
      '95 complete audio & written lectures: Al-Waad Al-Haq (40 episodes) + Al-Dar Al-Akhira (32 lessons) + Signs of the Hour & Hereafter Lectures (23 recordings).',
    bioAr:
      'تضم هذه الصفحة ٩٥ محاضرة صوتية ونصية كاملة للدكتور عمر عبد الكافي، موزّعة بين ثلاث سلاسل متكاملة: الوعد الحق (٤٠ حلقة)، والدار الآخرة (٣٢ درساً)، وأشراط الساعة ولقاءات اليوم الآخر (٢٣ محاضرة)، كل محاضرة بعنوانها الحقيقي المطابق للصوت وشرحها المكتوب.',
    bioEn:
      'This dedicated library holds 95 complete audio and written lectures by Dr. Omar Abdel-Kafy across three collections: Al-Waad Al-Haq (40 episodes), Al-Dar Al-Akhira (32 extended lessons), and Signs of the Hour & Hereafter Lectures (23 recordings).',
    archiveOriginAr: 'الأرشيف الصوتي الكامل — ٩٥ محاضرة مطابقة للصوت والنص',
    accentFrom: '#1E3A5F',
    accentTo: '#0F172A',
    episodeCount: 95,
    totalHoursLabelAr: '١١٥ ساعة صوتية',
    totalHoursLabelEn: '115 Audio Hours',
  },
];

export const SIGNS_STAGE_LABELS: Record<SignsStageTag, { ar: string; en: string }> = {
  introduction: { ar: 'المقدمة والمنهج', en: 'Introduction & Method' },
  'death-barzakh': { ar: 'الموت والقبر والبرزخ', en: 'Death, Grave & Barzakh' },
  'minor-signs': { ar: 'العلامات الصغرى', en: 'Minor Signs' },
  'major-signs': { ar: 'العلامات الكبرى العشر', en: 'Ten Major Signs' },
  resurrection: { ar: 'النفخ في الصور والبعث', en: 'Trumpet & Resurrection' },
  judgment: { ar: 'الحشر والميزان والصراط', en: 'Gathering, Scales & Sirat' },
  'paradise-hell': { ar: 'الجنة والنار', en: 'Paradise & Hellfire' },
};

/**
 * Returns same-origin /api/stream-proxy URLs first for fast 206 streaming + CORS-clean Studio export,
 * followed by direct Archive.org URLs as backup candidates.
 */
export function buildSignsAudioCandidates(ep: Pick<SignsEpisode, 'audioUrl' | 'fallbackAudioUrl'>): string[] {
  const raw: string[] = [];
  if (ep.audioUrl) raw.push(ep.audioUrl);
  if (ep.fallbackAudioUrl && ep.fallbackAudioUrl !== ep.audioUrl) {
    raw.push(ep.fallbackAudioUrl);
  }
  const out: string[] = [];
  for (const url of raw) {
    out.push(`/api/stream-proxy?url=${encodeURIComponent(url)}`);
  }
  for (const url of raw) {
    out.push(url);
  }
  return out;
}

export function formatSignsDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds || 0));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export interface SignsUiStrings {
  pageTitle: string;
  pageSubtitle: string;
  searchPlaceholder: string;
  allStages: string;
  playAudio: string;
  pauseAudio: string;
  playTranslatedVoice: string;
  listenScholarArabic: string;
  loadingAudio: string;
  copyText: string;
  copied: string;
  studioCard: string;
  studioVideo: string;
  openInMushaf: string;
  openLecture: string;
  backToEncyclopedia: string;
  backToScholarIndex: string;
  writtenContentTitle: string;
  keyPointsTitle: string;
  quranProofsTitle: string;
  hadithProofsTitle: string;
  nextEpisode: string;
  prevEpisode: string;
  episodesUnit: string;
  nowPlaying: string;
  noResults: string;
  seriesPartAll: string;
  audioError: string;
  scholarsSectionTitle: string;
  interactiveToolsTitle: string;
  timelineTitle: string;
  timelineSubtitle: string;
  mythsTitle: string;
  mythsSubtitle: string;
  indexHeading: string;
  enterScholar: string;
  openTool: string;
}

export const SIGNS_UI: Record<AppLocale, SignsUiStrings> = {
  ar: {
    pageTitle: 'علامات يوم القيامة',
    pageSubtitle:
      '١٤٢ محاضرة صوتية لثلاثة من كبار العلماء مع التفريغ الصوتي المتزامن، والخريطة الزمنية التفاعلية، وموسوعة «صحيح أم شائعة؟».',
    searchPlaceholder: 'ابحث في ١٤٢ محاضرة والعلامات والشائعات (الدجال، يأجوج ومأجوج، الصراط، الميزان، القبر...)',
    allStages: 'جميع المراحل',
    playAudio: 'تشغيل',
    pauseAudio: 'إيقاف مؤقت',
    playTranslatedVoice: 'قراءة صوتية بلغة التطبيق',
    listenScholarArabic: 'تشغيل',
    loadingAudio: 'جاري تحميل الصوت...',
    copyText: 'نسخ النص',
    copied: 'تم النسخ',
    studioCard: 'بطاقة في الاستوديو',
    studioVideo: 'فيديو بالصوت في الاستوديو',
    openInMushaf: 'فتح في المصحف',
    openLecture: 'فتح المحاضرة',
    backToEncyclopedia: 'العودة إلى علامات يوم القيامة',
    backToScholarIndex: 'العودة إلى فهرس',
    writtenContentTitle: 'محاور وشرح الدرس',
    keyPointsTitle: 'أهم الفوائد الإيمانية والعلمية',
    quranProofsTitle: 'الشواهد القرآنية',
    hadithProofsTitle: 'الأحاديث النبوية الصحيحة',
    nextEpisode: 'المحاضرة التالية',
    prevEpisode: 'المحاضرة السابقة',
    episodesUnit: 'محاضرة',
    nowPlaying: 'يعمل الآن',
    noResults: 'لا توجد نتائج مطابقة لبحثك.',
    seriesPartAll: 'الكل',
    audioError: 'تعذر تشغيل الصوت مؤقتاً، حاول مجدداً.',
    scholarsSectionTitle: 'مكتبات العلماء الثلاثة',
    interactiveToolsTitle: 'أدوات تفاعلية موثّقة',
    timelineTitle: 'الخريطة الزمنية البصرية التفاعلية لعلامات يوم القيامة',
    timelineSubtitle:
      'تتبّع العلامات الصغرى مرتّبة زمنياً (ما وقع وانقضى، وما ظهر ويستمر، وما لم يقع بعد) وصولاً إلى العلامات الكبرى العشر مع ربط كل علامة بالمحاضرات والأدلة.',
    mythsTitle: 'موسوعة «صحيح أم شائعة؟» في علامات الساعة',
    mythsSubtitle:
      'تحقيق علمي يميّز بين الثابت في القرآن والصحيحين وبين الأحاديث الضعيفة والموضوعة والإسرائيليات المنتشرة حول آخر الزمان.',
    indexHeading: 'فهرس المحاضرات',
    enterScholar: 'دخول المكتبة',
    openTool: 'فتح القسم',
  },
  en: {
    pageTitle: 'Signs of the Hour',
    pageSubtitle:
      '142 audio lectures by three renowned scholars with synchronized transcripts, plus the Interactive Visual Timeline and "Authentic or Myth?" reference.',
    searchPlaceholder: 'Search 142 lectures, timeline signs & myths (Dajjal, Gog & Magog, Sirat, Scales...)',
    allStages: 'All Stages',
    playAudio: 'Play',
    pauseAudio: 'Pause',
    playTranslatedVoice: 'Listen in English',
    listenScholarArabic: 'Play',
    loadingAudio: 'Loading audio...',
    copyText: 'Copy Text',
    copied: 'Copied',
    studioCard: 'Studio Image Card',
    studioVideo: 'Studio Video with Voice',
    openInMushaf: 'Open in Mushaf',
    openLecture: 'Open Lecture',
    backToEncyclopedia: 'Back to Signs of the Hour',
    backToScholarIndex: 'Back to',
    writtenContentTitle: 'Lecture Outline & Study Notes',
    keyPointsTitle: 'Key Faith Takeaways',
    quranProofsTitle: 'Quranic Evidences',
    hadithProofsTitle: 'Authentic Sahih Hadiths',
    nextEpisode: 'Next Lecture',
    prevEpisode: 'Previous Lecture',
    episodesUnit: 'lectures',
    nowPlaying: 'Now Playing',
    noResults: 'No matching results found.',
    seriesPartAll: 'All',
    audioError: 'Audio stream temporarily unavailable. Please retry.',
    scholarsSectionTitle: 'Three Scholar Libraries',
    interactiveToolsTitle: 'Interactive Verified Modules',
    timelineTitle: 'Interactive Visual Timeline of the Signs of the Hour',
    timelineSubtitle:
      'Explore Minor Signs across three eras (fulfilled, ongoing, upcoming) followed by the Ten Major Signs, linked directly to proofs and lectures.',
    mythsTitle: '"Authentic or Myth?" in the Signs of the Hour',
    mythsSubtitle:
      'Verified scholarly fact-checking separating Quran & Sahih Hadith from fabricated reports, Isra’iliyyat, and end-times rumors.',
    indexHeading: 'Lectures Index',
    enterScholar: 'Open Library',
    openTool: 'Open Section',
  },
  fr: {
    pageTitle: 'Encyclopédie des Signes Majeurs et Mineurs de l’Heure',
    pageSubtitle:
      '142 conférences audio et écrites par trois grands savants, avec la Frise Chronologique Interactive et « Authentique ou Mythe ? ».',
    searchPlaceholder: 'Rechercher parmi 142 conférences, signes et mythes (Dajjal, Gog et Magog, Sirat...)',
    allStages: 'Toutes les étapes',
    playAudio: 'Lire',
    pauseAudio: 'Pause',
    playTranslatedVoice: 'Écouter en français',
    listenScholarArabic: 'Voix originale du savant',
    loadingAudio: 'Chargement audio...',
    copyText: 'Copier le texte',
    copied: 'Copié',
    studioCard: 'Carte Studio',
    studioVideo: 'Vidéo Studio avec Voix',
    openInMushaf: 'Ouvrir dans le Moushaf',
    openLecture: 'Ouvrir la conférence',
    backToEncyclopedia: 'Retour à l’encyclopédie des Signes de l’Heure',
    backToScholarIndex: 'Retour à l’index de',
    writtenContentTitle: 'Exposé écrit et axes du cours',
    keyPointsTitle: 'Enseignements essentiels',
    quranProofsTitle: 'Preuves coraniques',
    hadithProofsTitle: 'Hadiths authentiques',
    nextEpisode: 'Conférence suivante',
    prevEpisode: 'Conférence précédente',
    episodesUnit: 'conférences',
    nowPlaying: 'Lecture en cours',
    noResults: 'Aucun résultat trouvé.',
    seriesPartAll: 'Tout',
    audioError: 'Flux audio temporairement indisponible.',
    scholarsSectionTitle: 'Bibliothèques des 3 Savants',
    interactiveToolsTitle: 'Modules Interactifs Vérifiés',
    timelineTitle: 'Frise Chronologique Interactive des Signes de l’Heure',
    timelineSubtitle:
      'Parcourez les signes mineurs (passés, en cours, à venir) puis les dix signes majeurs reliés aux preuves et conférences.',
    mythsTitle: '« Authentique ou Rumeur ? » sur la Fin des Temps',
    mythsSubtitle:
      'Vérification rigoureuse distinguant les textes authentiques des récits faibles, inventés et rumeurs répandues.',
    indexHeading: 'Index des conférences',
    enterScholar: 'Ouvrir la bibliothèque',
    openTool: 'Ouvrir la section',
  },
  es: {
    pageTitle: 'Enciclopedia de las Señales Mayores y Menores de la Hora',
    pageSubtitle:
      '142 conferencias de audio y texto de tres grandes eruditos, con Línea de Tiempo Interactiva y «¿Auténtico o Mito?».',
    searchPlaceholder: 'Buscar en 142 conferencias, señales y mitos (Dayyal, Gog y Magog, Sirat...)',
    allStages: 'Todas las etapas',
    playAudio: 'Reproducir',
    pauseAudio: 'Pausar',
    playTranslatedVoice: 'Escuchar en español',
    listenScholarArabic: 'Voz original del erudito',
    loadingAudio: 'Cargando audio...',
    copyText: 'Copiar texto',
    copied: 'Copiado',
    studioCard: 'Tarjeta en Estudio',
    studioVideo: 'Video en Estudio con Voz',
    openInMushaf: 'Abrir en el Mushaf',
    openLecture: 'Abrir conferencia',
    backToEncyclopedia: 'Volver a la Enciclopedia de las Señales de la Hora',
    backToScholarIndex: 'Volver al índice de',
    writtenContentTitle: 'Exposición escrita y ejes del tema',
    keyPointsTitle: 'Lecciones clave de fe',
    quranProofsTitle: 'Evidencias coránicas',
    hadithProofsTitle: 'Hadices auténticos',
    nextEpisode: 'Siguiente conferencia',
    prevEpisode: 'Conferencia anterior',
    episodesUnit: 'conferencias',
    nowPlaying: 'Reproduciendo',
    noResults: 'No se encontraron resultados.',
    seriesPartAll: 'Todo',
    audioError: 'Audio temporalmente no disponible.',
    scholarsSectionTitle: 'Bibliotecas de los 3 Eruditos',
    interactiveToolsTitle: 'Módulos Interactivos Verificados',
    timelineTitle: 'Línea de Tiempo Visual Interactiva de las Señales',
    timelineSubtitle:
      'Recorre cronológicamente las señales menores y las diez señales mayores conectadas con pruebas y conferencias.',
    mythsTitle: '«¿Auténtico o Rumor?» en las Señales de la Hora',
    mythsSubtitle:
      'Verificación rigurosa que separa las pruebas auténticas de hadices inventados, mitos y rumores modernos.',
    indexHeading: 'Índice de conferencias',
    enterScholar: 'Entrar a la biblioteca',
    openTool: 'Abrir sección',
  },
  de: {
    pageTitle: 'Enzyklopädie der Großen & Kleinen Zeichen der Stunde',
    pageSubtitle:
      '142 geprüfte Audio- & Textvorträge von drei Gelehrten sowie interaktive Zeitleiste und „Authentisch oder Mythos?“.',
    searchPlaceholder: '142 Vorträge, Zeichen & Mythen durchsuchen (Daddschal, Gog & Magog, Sirat...)',
    allStages: 'Alle Phasen',
    playAudio: 'Abspielen',
    pauseAudio: 'Pause',
    playTranslatedVoice: 'Auf Deutsch anhören',
    listenScholarArabic: 'Originalstimme des Gelehrten',
    loadingAudio: 'Audio wird geladen...',
    copyText: 'Text kopieren',
    copied: 'Kopiert',
    studioCard: 'Studio-Bildkarte',
    studioVideo: 'Studio-Video mit Stimme',
    openInMushaf: 'Im Mushaf öffnen',
    openLecture: 'Vortrag öffnen',
    backToEncyclopedia: 'Zurück zur Enzyklopädie der Zeichen der Stunde',
    backToScholarIndex: 'Zurück zum Index von',
    writtenContentTitle: 'Schriftliche Erläuterung & Schwerpunkte',
    keyPointsTitle: 'Wesentliche Glaubenslehren',
    quranProofsTitle: 'Koranische Belege',
    hadithProofsTitle: 'Authentische Hadithe',
    nextEpisode: 'Nächster Vortrag',
    prevEpisode: 'Vorheriger Vortrag',
    episodesUnit: 'Vorträge',
    nowPlaying: 'Wird abgespielt',
    noResults: 'Keine passenden Ergebnisse gefunden.',
    seriesPartAll: 'Alle',
    audioError: 'Audiostream vorübergehend nicht verfügbar.',
    scholarsSectionTitle: 'Bibliotheken der 3 Gelehrten',
    interactiveToolsTitle: 'Interaktive Fachmodule',
    timelineTitle: 'Interaktive Visuelle Zeitleiste der Zeichen',
    timelineSubtitle:
      'Verfolgen Sie die kleinen Zeichen in drei Epochen sowie die zehn großen Zeichen direkt verknüpft mit Belegen und Vorträgen.',
    mythsTitle: '„Authentisch oder Gerücht?“ zu den Zeichen der Stunde',
    mythsSubtitle:
      'Wissenschaftliche Prüfung zur Trennung authentischer Überlieferungen von erfundenen Berichten und Endzeit-Gerüchten.',
    indexHeading: 'Vortragsverzeichnis',
    enterScholar: 'Bibliothek öffnen',
    openTool: 'Bereich öffnen',
  },
  nl: {
    pageTitle: 'Encyclopedie van de Grote & Kleine Tekenen van het Uur',
    pageSubtitle:
      '142 geverifieerde audio- & tekstlezingen van drie geleerden, plus Interactieve Tijdlijn en “Authentiek of Mythe?”.',
    searchPlaceholder: 'Zoek in 142 lezingen, tekenen & mythes (Dajjal, Gog & Magog, Sirat...)',
    allStages: 'Alle fasen',
    playAudio: 'Afspelen',
    pauseAudio: 'Pauzeren',
    playTranslatedVoice: 'Beluister in het Nederlands',
    listenScholarArabic: 'Originele stem van de geleerde',
    loadingAudio: 'Audio laden...',
    copyText: 'Tekst kopiëren',
    copied: 'Gekopieerd',
    studioCard: 'Studio-kaart',
    studioVideo: 'Studio-video met stem',
    openInMushaf: 'Open in Moeshaf',
    openLecture: 'Lezing openen',
    backToEncyclopedia: 'Terug naar de Encyclopedie van de Tekenen',
    backToScholarIndex: 'Terug naar index van',
    writtenContentTitle: 'Geschreven uitleg & kernthema’s',
    keyPointsTitle: 'Belangrijkste geloofslessen',
    quranProofsTitle: 'Koranische bewijzen',
    hadithProofsTitle: 'Authentieke Hadiths',
    nextEpisode: 'Volgende lezing',
    prevEpisode: 'Vorige lezing',
    episodesUnit: 'lezingen',
    nowPlaying: 'Speelt nu af',
    noResults: 'Geen resultaten gevonden.',
    seriesPartAll: 'Alles',
    audioError: 'Audiostream tijdelijk niet beschikbaar.',
    scholarsSectionTitle: 'Bibliotheken van 3 Geleerden',
    interactiveToolsTitle: 'Interactieve Geverifieerde Modules',
    timelineTitle: 'Interactieve Visuele Tijdlijn van de Tekenen',
    timelineSubtitle:
      'Volg de kleine tekenen in drie tijdperken en de tien grote tekenen, rechtstreeks gekoppeld aan bewijzen en lezingen.',
    mythsTitle: '“Authentiek of Gerucht?” over de Tekenen',
    mythsSubtitle:
      'Betrouwbare verificatie die authentieke bewijzen scheidt van zwakke overleveringen en moderne geruchten.',
    indexHeading: 'Lezingenoverzicht',
    enterScholar: 'Bibliotheek openen',
    openTool: 'Sectie openen',
  },
  tr: {
    pageTitle: 'Kıyametin Büyük ve Küçük Alametleri Ansiklopedisi',
    pageSubtitle:
      'Üç büyük âlimden 142 sesli ve yazılı ders, İnteraktif Zaman Çizelgesi ve «Sahih mi, Söylenti mi?» arşivi.',
    searchPlaceholder: '142 ders, alamet ve söylenti içinde ara (Deccal, Ye’cüc Me’cüc, Sırat...)',
    allStages: 'Tüm Aşamalar',
    playAudio: 'Oynat',
    pauseAudio: 'Duraklat',
    playTranslatedVoice: 'Türkçe Sesli Dinle',
    listenScholarArabic: 'Âlimin Orijinal Sesi',
    loadingAudio: 'Ses yükleniyor...',
    copyText: 'Metni Kopyala',
    copied: 'Kopyalandı',
    studioCard: 'Stüdyo Kartı',
    studioVideo: 'Sesli Stüdyo Videosu',
    openInMushaf: 'Mushaf’ta Aç',
    openLecture: 'Dersi Aç',
    backToEncyclopedia: 'Kıyamet Alametleri Ansiklopedisine Dön',
    backToScholarIndex: 'Dizine Dön:',
    writtenContentTitle: 'Yazılı Açıklama ve Ders Başlıkları',
    keyPointsTitle: 'Temel İmanî Çıkarımlar',
    quranProofsTitle: 'Kur’an Delilleri',
    hadithProofsTitle: 'Sahih Hadisler',
    nextEpisode: 'Sonraki Ders',
    prevEpisode: 'Önceki Ders',
    episodesUnit: 'ders',
    nowPlaying: 'Şimdi Çalıyor',
    noResults: 'Eşleşen sonuç bulunamadı.',
    seriesPartAll: 'Tümü',
    audioError: 'Ses akışı geçici olarak kullanılamıyor.',
    scholarsSectionTitle: '3 Âlimin Kütüphanesi',
    interactiveToolsTitle: 'İnteraktif Doğrulanmış Bölümler',
    timelineTitle: 'Kıyamet Alametleri İnteraktif Zaman Çizelgesi',
    timelineSubtitle:
      'Küçük alametleri üç dönem halinde ve ardından on büyük alameti delilleri ve ilgili derslerle birlikte inceleyin.',
    mythsTitle: 'Kıyamet Alametlerinde «Sahih mi, Söylenti mi?»',
    mythsSubtitle:
      'Kur’an ve Sahih Hadislerde sabit olan hakikatleri uydurma rivayetler ve yaygın söylentilerden ayıran ilmî rehber.',
    indexHeading: 'Ders Dizini',
    enterScholar: 'Kütüphaneye Gir',
    openTool: 'Bölümü Aç',
  },
  id: {
    pageTitle: 'Ensiklopedia Tanda-Tanda Besar & Kecil Hari Kiamat',
    pageSubtitle:
      '142 kajian audio & teks dari tiga ulama besar, dilengkapi Peta Waktu Interaktif dan referensi “Shahih atau Mitos?”.',
    searchPlaceholder: 'Cari 142 kajian, tanda kiamat & mitos (Dajjal, Ya’juj Ma’juj, Shirath...)',
    allStages: 'Semua Tahap',
    playAudio: 'Putar',
    pauseAudio: 'Jeda',
    playTranslatedVoice: 'Dengarkan dalam Bahasa Indonesia',
    listenScholarArabic: 'Suara Asli Ulama',
    loadingAudio: 'Memuat audio...',
    copyText: 'Salin Teks',
    copied: 'Disalin',
    studioCard: 'Kartu Studio',
    studioVideo: 'Video Studio Bersuara',
    openInMushaf: 'Buka di Mushaf',
    openLecture: 'Buka Kajian',
    backToEncyclopedia: 'Kembali ke Ensiklopedia Tanda Kiamat',
    backToScholarIndex: 'Kembali ke Daftar',
    writtenContentTitle: 'Uraian Tertulis & Pokok Kajian',
    keyPointsTitle: 'Pelajaran Iman Utama',
    quranProofsTitle: 'Dalil Al-Qur’an',
    hadithProofsTitle: 'Hadis Shahih',
    nextEpisode: 'Kajian Berikutnya',
    prevEpisode: 'Kajian Sebelumnya',
    episodesUnit: 'kajian',
    nowPlaying: 'Sedang Diputar',
    noResults: 'Tidak ada hasil yang cocok.',
    seriesPartAll: 'Semua',
    audioError: 'Aliran audio sementara tidak tersedia.',
    scholarsSectionTitle: 'Perpustakaan 3 Ulama Besar',
    interactiveToolsTitle: 'Modul Interaktif Terverifikasi',
    timelineTitle: 'Peta Waktu Visual Interaktif Tanda Hari Kiamat',
    timelineSubtitle:
      'Telusuri tanda kecil dalam tiga fase serta sepuluh tanda besar yang terhubung langsung ke dalil dan kajian.',
    mythsTitle: 'Ensiklopedia “Shahih atau Rumor?” Tanda Kiamat',
    mythsSubtitle:
      'Verifikasi ilmiah yang memisahkan dalil shahih dari hadis palsu, kisah israiliyat, dan rumor akhir zaman.',
    indexHeading: 'Daftar Kajian',
    enterScholar: 'Masuk Perpustakaan',
    openTool: 'Buka Bagian',
  },
  it: {
    pageTitle: 'Enciclopedia dei Segni Maggiori e Minori dell’Ora',
    pageSubtitle:
      '142 lezioni audio e testo di tre grandi studiosi, con Linea Temporale Interattiva e «Autentico o Mito?».',
    searchPlaceholder: 'Cerca tra 142 lezioni, segni e miti (Dajjal, Gog e Magog, Sirat...)',
    allStages: 'Tutte le fasi',
    playAudio: 'Riproduci',
    pauseAudio: 'Pausa',
    playTranslatedVoice: 'Ascolta in italiano',
    listenScholarArabic: 'Voce originale dello studioso',
    loadingAudio: 'Caricamento audio...',
    copyText: 'Copia testo',
    copied: 'Copiato',
    studioCard: 'Scheda Studio',
    studioVideo: 'Video Studio con Voce',
    openInMushaf: 'Apri nel Mushaf',
    openLecture: 'Apri lezione',
    backToEncyclopedia: 'Torna all’Enciclopedia dei Segni dell’Ora',
    backToScholarIndex: 'Torna all’indice di',
    writtenContentTitle: 'Esposizione scritta e temi',
    keyPointsTitle: 'Insegnamenti chiave di fede',
    quranProofsTitle: 'Prove coraniche',
    hadithProofsTitle: 'Hadith autentici',
    nextEpisode: 'Lezione successiva',
    prevEpisode: 'Lezione precedente',
    episodesUnit: 'lezioni',
    nowPlaying: 'In riproduzione',
    noResults: 'Nessun risultato trovato.',
    seriesPartAll: 'Tutto',
    audioError: 'Flusso audio temporaneamente non disponibile.',
    scholarsSectionTitle: 'Biblioteche dei 3 Studiosi',
    interactiveToolsTitle: 'Moduli Interattivi Verificati',
    timelineTitle: 'Linea Temporale Visiva Interattiva dei Segni',
    timelineSubtitle:
      'Esplora i segni minori in tre epoche e i dieci segni maggiori collegati direttamente alle prove e alle lezioni.',
    mythsTitle: '«Autentico o Diceria?» sui Segni dell’Ora',
    mythsSubtitle:
      'Verifica rigorosa che distingue le prove autentiche dai racconti deboli, inventati e dalle dicerie moderne.',
    indexHeading: 'Indice delle lezioni',
    enterScholar: 'Apri biblioteca',
    openTool: 'Apri sezione',
  },
};
