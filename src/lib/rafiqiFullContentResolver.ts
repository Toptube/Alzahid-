/**
 * Al-Zahid Rafiqi Full-Content & Live Audio Resolver
 * --------------------------------------------------
 * Turns ANY search finding, encyclopedia route, story, hadith, adhkar set,
 * school radio episode, or live prayer-times request into COMPLETE structured
 * spoken segments (real Sheikh Muhammad Jibril recitation for every Quran verse
 * + dignified human narration for all Arabic/multilingual text) AND complete
 * chat display text.
 *
 * Also builds verified `BackgroundQuranTrack` objects for instant zero-touch
 * full Surah playback through `BackgroundAudioContext`.
 */

import type { AppLocale } from '../i18n/languages';
import type { AppRoute } from '../types/zahed';
import type { SpeechSegment } from './offlineSpeechService';
import type { ChatbotFindingItem } from './zahedChatbotEngine';
import type { BackgroundQuranTrack } from '../context/BackgroundAudioContext';
import { parseQuranRefFromSource } from './humanAdhkarAudioService';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { loadLastQuranPosition } from './quranOfflineService';
import { BEDTIME_TALES } from '../data/budsBedtimeTalesData';
import { BRAAEM_GRANDPA_STORIES } from '../data/braaemAlZahidStories';
import { KIDS_ILLUSTRATED_QURAN_STORIES } from '../data/budsQuranIllustratedStories';
import { NAWAWI_FORTY_EXPLAINED } from '../data/nawawiFortyData';
import { AUTHENTIC_HADITH_QUDSI } from '../data/hadithQudsiData';
import { RIYAD_SALIHIN_HADITHS } from '../data/riyadSalihinData';
import { COMPREHENSIVE_VERIFIED_DUAS } from '../data/comprehensiveDuasData';
import { SHAARAWI_DUAS } from '../data/shaarawiDuasData';
import { QURAN_ENGINEERING_TREATISES } from '../data/quranEngineeringData';
import {
  ALL_SIGNS_EPISODES,
  SIGNS_MYTHS_ENTRIES,
  SIGNS_TIMELINE_NODES,
  getSignsScholarById,
} from '../data/signsOfHourData';
import { SCHOLARS_ENCYCLOPEDIAS, getScholarAllChapters } from '../data/scholarsRegistry';
import { FIQH_SUNNAH_BOOKS } from '../data/fiqhSunnahData';
import { AQIDAH_CHAPTERS } from '../data/aqidahEncyclopediaData';
import { TAZKIYAH_DOSSIERS } from '../data/tazkiyahEncyclopediaData';
import {
  PROPHETIC_SHAMAIL,
  PROPHETIC_GHAZAWAT,
  SEERAH_BIOGRAPHIES,
} from '../data/seerahComprehensiveData';
import { QURANIC_PROPHETS } from '../data/prophetsEncyclopediaData';
import {
  generateSchoolRadioEpisode,
  getTodaySchoolRadioDayNumber,
  type SchoolStage,
} from '../data/schoolRadioBank';
import {
  calculatePrayerTimesOffline,
  formatPrayerHour,
  getNextPrayerCountdown,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
} from './prayerTimesService';
import hisnAzkarRaw from '../data/radio/hisnAzkarTexts.json';

export interface ResolvedFullContent {
  title: string;
  displayText: string;
  segments: SpeechSegment[];
  route?: AppRoute;
  nextRoute?: AppRoute;
  nextTitle?: string;
}

interface HisnCategoryEntry {
  arTitle: string;
  enTitle: string;
  items: Array<{ ar: string; count?: number; en?: string }>;
}

const HISN_AZKAR_DATA = hisnAzkarRaw as Record<string, HisnCategoryEntry>;

function normalizeMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanReadableText(text: string): string {
  return text
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\(\(|\)\)/g, '')
    .replace(/[🎧✨🌙📖🌟💛⭐🛡️]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitLongNarration(
  text: string,
  lang: string,
  style: 'dua' | 'hadith' | 'scholar' | 'kids' = 'scholar',
  maxChars = 480
): SpeechSegment[] {
  const cleaned = cleanReadableText(text);
  if (!cleaned) return [];
  const sentences = cleaned
    .split(/(?<=[.!؟!\n])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';
  for (const s of sentences) {
    if (current && current.length + s.length + 1 > maxChars) {
      chunks.push(current.trim());
      current = s;
    } else {
      current = current ? `${current} ${s}` : s;
    }
  }
  if (current.trim()) chunks.push(current.trim());

  if (chunks.length === 0) {
    return [{ kind: 'tts', text: cleaned.slice(0, maxChars), lang, style }];
  }
  return chunks.map((chunk) => ({
    kind: 'tts',
    text: chunk,
    lang,
    style,
  }));
}

/**
 * Builds a verified instant-playback `BackgroundQuranTrack` for any Surah (1..114),
 * or falls back to the user's last saved Surah (or Al-Fatihah if none saved).
 */
export function buildInstantQuranTrack(
  requestedSurahNumber?: number | null,
  preferredReciter: 'husary' | 'jibreel' | 'alafasy' | 'abdulbasit' = 'husary'
): { track: BackgroundQuranTrack; surahNameAr: string; surahNameEn: string } {
  const saved = loadLastQuranPosition();
  const resolvedNum =
    typeof requestedSurahNumber === 'number' &&
    requestedSurahNumber >= 1 &&
    requestedSurahNumber <= 114
      ? requestedSurahNumber
      : saved?.surahNumber && saved.surahNumber >= 1 && saved.surahNumber <= 114
        ? saved.surahNumber
        : 1;

  const meta = QURAN_SURAHS.find((s) => s.number === resolvedNum) || QURAN_SURAHS[0];

  const reciters = {
    husary: {
      nameAr: 'الشيخ محمود خليل الحصري (مرتّل)',
      nameEn: 'Sheikh Mahmoud Khalil Al-Husary',
      servers: [
        'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/',
        'https://cdn.mp3quran.net/audio/mahmoud-husary/r1',
      ],
    },
    jibreel: {
      nameAr: 'الشيخ محمد جبريل',
      nameEn: 'Sheikh Muhammad Jibreel',
      servers: [
        'https://download.quranicaudio.com/quran/muhammad_jibreel/complete/',
        'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1',
      ],
    },
    alafasy: {
      nameAr: 'الشيخ مشاري راشد العفاسي',
      nameEn: 'Sheikh Mishary Rashid Alafasy',
      servers: [
        'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/',
        'https://cdn.mp3quran.net/audio/mishary-alafasy/r1',
      ],
    },
    abdulbasit: {
      nameAr: 'الشيخ عبد الباسط عبد الصمد (مرتّل)',
      nameEn: 'Sheikh Abdul Basit Abdus Samad',
      servers: [
        'https://download.quranicaudio.com/quran/abdul_baset/',
        'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3',
      ],
    },
  };

  const chosen = reciters[preferredReciter] || reciters.husary;
  return {
    track: {
      surahNumber: meta.number,
      reciterNameAr: chosen.nameAr,
      reciterNameEn: chosen.nameEn,
      baseServers: chosen.servers,
    },
    surahNameAr: meta.nameAr,
    surahNameEn: meta.nameEn,
  };
}

/**
 * Resolves live offline-calculated Prayer Times + countdown to the next prayer.
 */
export function resolveLivePrayerTimesSpeech(locale: AppLocale): ResolvedFullContent {
  const isAr = locale === 'ar';
  const now = new Date();
  const savedLoc = loadSavedPrayerLocation();
  const ctx = resolveActivePrayerContext(savedLoc, now);
  const schedule = calculatePrayerTimesOffline(
    now,
    ctx.lat,
    ctx.lng,
    ctx.tzOffset,
    ctx.method,
    ctx.asrSchool
  );
  const next = getNextPrayerCountdown(schedule, now, ctx.tzOffset);

  const prayerLabelsAr: Record<typeof next.key, string> = {
    fajr: 'الفجر',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',
  };
  const prayerLabelsEn: Record<typeof next.key, string> = {
    fajr: 'Fajr',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha',
  };

  const hoursLeft = Math.floor(next.remainingMinutes / 60);
  const minsLeft = next.remainingMinutes % 60;

  const countdownAr =
    hoursLeft > 0
      ? `الصلاة القادمة هي صلاة ${prayerLabelsAr[next.key]}، ومتبقي عليها ${hoursLeft} ساعة و${minsLeft} دقيقة.`
      : `الصلاة القادمة هي صلاة ${prayerLabelsAr[next.key]}، ومتبقي عليها ${minsLeft} دقيقة.`;

  const countdownEn =
    hoursLeft > 0
      ? `The next prayer is ${prayerLabelsEn[next.key]}, in ${hoursLeft} hours and ${minsLeft} minutes.`
      : `The next prayer is ${prayerLabelsEn[next.key]}, in ${minsLeft} minutes.`;

  const linesAr = [
    `مواقيت الصلاة اليوم في ${ctx.cityLabelAr}:`,
    countdownAr,
    `• الفجر: ${formatPrayerHour(schedule.fajr, true)}`,
    `• الظهر: ${formatPrayerHour(schedule.dhuhr, true)}`,
    `• العصر: ${formatPrayerHour(schedule.asr, true)}`,
    `• المغرب: ${formatPrayerHour(schedule.maghrib, true)}`,
    `• العشاء: ${formatPrayerHour(schedule.isha, true)}`,
  ];

  const linesEn = [
    `Today's prayer times for ${ctx.cityLabelEn}:`,
    countdownEn,
    `• Fajr: ${formatPrayerHour(schedule.fajr, false)}`,
    `• Dhuhr: ${formatPrayerHour(schedule.dhuhr, false)}`,
    `• Asr: ${formatPrayerHour(schedule.asr, false)}`,
    `• Maghrib: ${formatPrayerHour(schedule.maghrib, false)}`,
    `• Isha: ${formatPrayerHour(schedule.isha, false)}`,
  ];

  const spokenAr = `مواقيت الصلاة اليوم في ${ctx.cityLabelAr}. ${countdownAr} الفجر الساعة ${formatPrayerHour(
    schedule.fajr,
    true
  )}، والظهر ${formatPrayerHour(schedule.dhuhr, true)}، والعصر ${formatPrayerHour(
    schedule.asr,
    true
  )}، والمغرب ${formatPrayerHour(schedule.maghrib, true)}، والعشاء ${formatPrayerHour(
    schedule.isha,
    true
  )}.`;

  const spokenEn = `Today's prayer times for ${ctx.cityLabelEn}. ${countdownEn} Fajr is at ${formatPrayerHour(
    schedule.fajr,
    false
  )}, Dhuhr at ${formatPrayerHour(schedule.dhuhr, false)}, Asr at ${formatPrayerHour(
    schedule.asr,
    false
  )}, Maghrib at ${formatPrayerHour(schedule.maghrib, false)}, and Isha at ${formatPrayerHour(
    schedule.isha,
    false
  )}.`;

  return {
    title: isAr ? `مواقيت الصلاة — ${ctx.cityLabelAr}` : `Prayer Times — ${ctx.cityLabelEn}`,
    displayText: (isAr ? linesAr : linesEn).join('\n'),
    segments: [
      {
        kind: 'tts',
        text: isAr ? spokenAr : spokenEn,
        lang: locale,
        style: 'dua',
      },
    ],
    route: { view: 'encyclopedia', slug: 'adhkar' },
  };
}

/**
 * Resolves full Morning, Evening, Sleep, or After-Prayer Adhkar directly from
 * authentic Hisn al-Muslim data — reciting Quranic verses with Sheikh Muhammad Jibril!
 */
export function resolveFullAdhkarSet(
  setKind: 'morning' | 'evening' | 'sleep' | 'after_prayer',
  locale: AppLocale
): ResolvedFullContent {
  const isAr = locale === 'ar';
  const fileKey =
    setKind === 'sleep'
      ? 'ar_7esn_AlMoslem_by_Doors_029.mp3'
      : setKind === 'after_prayer'
        ? 'ar_7esn_AlMoslem_by_Doors_025.mp3'
        : 'ar_7esn_AlMoslem_by_Doors_028.mp3';

  const entry =
    HISN_AZKAR_DATA[fileKey] ||
    Object.values(HISN_AZKAR_DATA).find((v) =>
      setKind === 'sleep'
        ? v.arTitle.includes('النوم')
        : setKind === 'after_prayer'
          ? v.arTitle.includes('بعد السلام')
          : v.arTitle.includes('الصباح')
    );

  const headingAr =
    setKind === 'morning'
      ? 'أذكار الصباح الموثّقة'
      : setKind === 'evening'
        ? 'أذكار المساء الموثّقة'
        : setKind === 'sleep'
          ? 'أذكار النوم الموثّقة'
          : 'أذكار بعد السلام من الصلاة';

  const headingEn =
    setKind === 'morning'
      ? 'Authentic Morning Adhkar'
      : setKind === 'evening'
        ? 'Authentic Evening Adhkar'
        : setKind === 'sleep'
          ? 'Authentic Bedtime Adhkar'
          : 'Authentic Adhkar After Prayer';

  const segments: SpeechSegment[] = [
    {
      kind: 'tts',
      text: isAr ? `نبدأ معاً ${headingAr}.` : `Let us begin the ${headingEn}.`,
      lang: locale,
      style: 'dua',
    },
  ];

  // For Morning/Evening/Sleep, open with real Sheikh Muhammad Jibril recitation of Ayat al-Kursi & Al-Ikhlas/Al-Falaq/An-Nas
  if (setKind === 'morning' || setKind === 'evening' || setKind === 'sleep') {
    segments.push({
      kind: 'tts',
      text: isAr ? 'أولاً: آية الكرسي.' : 'First: Ayat al-Kursi.',
      lang: locale,
      style: 'dua',
    });
    segments.push({ kind: 'quran', ref: { surah: 2, fromAyah: 255, toAyah: 255 } });
    segments.push({
      kind: 'tts',
      text: isAr
        ? 'ثم المعوّذات: سورة الإخلاص والفلق والناس.'
        : 'Next, the three protective Surahs: Al-Ikhlas, Al-Falaq, and An-Nas.',
      lang: locale,
      style: 'dua',
    });
    segments.push({ kind: 'quran', ref: { surah: 112, fromAyah: 1, toAyah: 4 } });
    segments.push({ kind: 'quran', ref: { surah: 113, fromAyah: 1, toAyah: 5 } });
    segments.push({ kind: 'quran', ref: { surah: 114, fromAyah: 1, toAyah: 6 } });
  }

  const displayLines: string[] = [isAr ? `✨ ${headingAr}` : `✨ ${headingEn}`];

  const items = (entry?.items || []).slice(0, 12);
  items.forEach((item, idx) => {
    // Skip raw text duplicates of Ayat al-Kursi / Qul Surahs since Sheikh Jibril just recited them cleanly
    if (
      (setKind === 'morning' || setKind === 'evening' || setKind === 'sleep') &&
      idx < 2 &&
      (item.ar.includes('الحي القيوم') || item.ar.includes('قُلْ هُوَ اللَّهُ أَحَدٌ'))
    ) {
      return;
    }
    const rawAr = cleanReadableText(
      setKind === 'evening'
        ? item.ar
            .replace(/أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ/g, 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ')
            .replace(/اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا/g, 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا')
            .replace(/\[.*?\]/g, '')
        : item.ar.replace(/\[.*?\]/g, '')
    );
    const rawEn = cleanReadableText(item.en || '');
    const countLabel =
      item.count && item.count > 1
        ? isAr
          ? ` (${item.count} مرات)`
          : ` (${item.count} times)`
        : '';

    const chosenText = isAr ? rawAr : rawEn || rawAr;
    if (!chosenText) return;

    displayLines.push(`\n${displayLines.length}. ${chosenText}${countLabel}`);
    segments.push({
      kind: 'tts',
      text: `${chosenText}${countLabel}`,
      lang: locale,
      style: 'dua',
    });
  });

  return {
    title: isAr ? headingAr : headingEn,
    displayText: displayLines.join('\n'),
    segments,
    route: { view: 'encyclopedia', slug: 'adhkar' },
  };
}

/**
 * Resolves a full 5-page Bedtime Tale (عالم الحكايات) by ID or index.
 */
export function resolveFullBedtimeTale(
  taleIdOrIndex: string | number,
  locale: AppLocale
): ResolvedFullContent | null {
  const isAr = locale === 'ar';
  const idx =
    typeof taleIdOrIndex === 'number'
      ? Math.max(0, Math.min(BEDTIME_TALES.length - 1, taleIdOrIndex))
      : BEDTIME_TALES.findIndex((t) => t.id === taleIdOrIndex);
  const tale = idx >= 0 ? BEDTIME_TALES[idx] : BEDTIME_TALES[0];
  if (!tale) return null;

  const title = tale.title[locale] || (isAr ? tale.title.ar : tale.title.en);
  const nextTale = BEDTIME_TALES[(idx + 1) % BEDTIME_TALES.length];

  const segments: SpeechSegment[] = [
    {
      kind: 'tts',
      text: isAr ? `حكاية اليوم: ${title}.` : `Today's story: ${title}.`,
      lang: locale,
      style: 'kids',
    },
  ];

  const displayParts: string[] = [`📖 ${title}`];

  tale.chapters.forEach((ch, pageIdx) => {
    const chTitle = isAr ? ch.chapterTitleAr : ch.chapterTitleEn;
    const chBody = isAr ? ch.textAr : ch.textEn;
    displayParts.push(`\n— ${chTitle} (${pageIdx + 1}/${tale.chapters.length})\n${chBody}`);
    segments.push(...splitLongNarration(`${chTitle}. ${chBody}`, locale, 'kids', 460));
  });

  const spark = isAr ? tale.heartSparkAr : tale.heartSparkEn;
  const question = isAr ? tale.grandpaQuestionAr : tale.grandpaQuestionEn;
  if (spark) {
    displayParts.push(`\n💡 ${spark}`);
    segments.push({ kind: 'tts', text: spark, lang: locale, style: 'kids' });
  }
  if (question) {
    displayParts.push(`\n✨ ${question}`);
    segments.push({ kind: 'tts', text: question, lang: locale, style: 'kids' });
  }

  return {
    title,
    displayText: displayParts.join('\n'),
    segments,
    route: { view: 'encyclopedia', slug: 'buds', branchId: `bedtime:${tale.id}` },
    nextRoute: nextTale
      ? { view: 'encyclopedia', slug: 'buds', branchId: `bedtime:${nextTale.id}` }
      : undefined,
    nextTitle: nextTale
      ? nextTale.title[locale] || (isAr ? nextTale.title.ar : nextTale.title.en)
      : undefined,
  };
}

/**
 * Resolves one of Grandpa Hussam Al-Zahid's illustrated Braaem Al-Zahid stories
 * (1. Namoula & Toto, 2. Bee Asoula, 3. Brave Hudhud) in full for Rafiqi read-aloud!
 */
export function resolveFullBraaemGrandpaStory(
  storyIdOrIndex: string | number,
  locale: AppLocale
): ResolvedFullContent | null {
  const isAr = locale === 'ar';
  const idx =
    typeof storyIdOrIndex === 'number'
      ? Math.max(0, Math.min(BRAAEM_GRANDPA_STORIES.length - 1, storyIdOrIndex))
      : BRAAEM_GRANDPA_STORIES.findIndex((s) => s.id === storyIdOrIndex);
  const story = idx >= 0 ? BRAAEM_GRANDPA_STORIES[idx] : BRAAEM_GRANDPA_STORIES[0];
  if (!story) return null;

  const title = story.title[locale] || (isAr ? story.title.ar : story.title.en);
  const nextBraaem = story.nextStoryId
    ? BRAAEM_GRANDPA_STORIES.find((s) => s.id === story.nextStoryId)
    : undefined;
  const nextBedtime =
    !nextBraaem && story.nextStoryId
      ? BEDTIME_TALES.find((t) => t.id === story.nextStoryId)
      : undefined;
  const nextTarget = nextBraaem || nextBedtime;

  const segments: SpeechSegment[] = [
    {
      kind: 'tts',
      text: isAr
        ? `براعم الزاهد، ${title}، من مجموعة عالم الحيوان في القرآن، مع جدو حسام الزاهد.`
        : `Al-Zahid Buds, ${title}, from the Animals in the Quran series with Grandpa Hussam Al-Zahid.`,
      lang: locale,
      style: 'kids',
    },
  ];

  const displayParts: string[] = [
    `📖 ${title} — ${isAr ? story.seriesAr : story.seriesEn}`,
  ];

  story.pages.forEach((pg, pageIdx) => {
    if (pg.kind === 'story') {
      const pageLines = pg.lines.map((ln) =>
        isAr
          ? ln.prefixAr
            ? `${ln.prefixAr} ${ln.textAr}`
            : ln.textAr
          : ln.prefixEn
            ? `${ln.prefixEn} ${ln.textEn}`
            : ln.textEn
      );
      const joined = pageLines.join('\n');
      displayParts.push(`\n— ${isAr ? `صفحة ${pageIdx + 1}` : `Page ${pageIdx + 1}`}\n${joined}`);
      segments.push(...splitLongNarration(pageLines.join('. '), locale, 'kids', 460));
    } else {
      const actHeading = isAr ? pg.activityHeadingAr : pg.activityHeadingEn;
      const prompts = isAr ? pg.activityPromptsAr || [] : pg.activityPromptsEn || [];
      const drawing = isAr ? pg.drawingMissionAr : pg.drawingMissionEn;
      displayParts.push(
        `\n🎨 ${actHeading}\n${prompts.map((p) => `• ${p}`).join('\n')}${drawing ? `\n• ${drawing}` : ''}`
      );
      segments.push(
        ...splitLongNarration(
          `${actHeading}. ${prompts.join('. ')}. ${drawing || ''}`,
          locale,
          'kids',
          460
        )
      );
    }
  });

  // Recite the story's linked Quranic verse with Sheikh Muhammad Jibril
  segments.push({
    kind: 'tts',
    text: isAr
      ? `ونسمع معاً الآية الكريمة من ${story.surahNameAr}:`
      : `And let us listen to the verse from ${story.surahNameEn}:`,
    lang: locale,
    style: 'kids',
  });
  segments.push({ kind: 'quran', ref: { surah: story.surah, fromAyah: story.ayah, toAyah: story.ayah } });

  return {
    title,
    displayText: displayParts.join('\n'),
    segments,
    route: { view: 'encyclopedia', slug: 'buds', branchId: `bedtime:${story.id}` },
    nextRoute: nextTarget
      ? { view: 'encyclopedia', slug: 'buds', branchId: `bedtime:${nextTarget.id}` }
      : undefined,
    nextTitle: nextTarget
      ? nextTarget.title[locale] || (isAr ? nextTarget.title.ar : nextTarget.title.en)
      : undefined,
  };
}

/**
 * Resolves a full 3-page Illustrated Quran Story (قصص القرآن المصوّرة) with real Sheikh Jibril recitation!
 */
export function resolveFullIllustratedQuranStory(
  storyIdOrIndex: string | number,
  locale: AppLocale
): ResolvedFullContent | null {
  const isAr = locale === 'ar';
  const idx =
    typeof storyIdOrIndex === 'number'
      ? Math.max(0, Math.min(KIDS_ILLUSTRATED_QURAN_STORIES.length - 1, storyIdOrIndex))
      : KIDS_ILLUSTRATED_QURAN_STORIES.findIndex((s) => s.id === storyIdOrIndex);
  const story = idx >= 0 ? KIDS_ILLUSTRATED_QURAN_STORIES[idx] : KIDS_ILLUSTRATED_QURAN_STORIES[0];
  if (!story) return null;

  const title = story.title[locale] || (isAr ? story.title.ar : story.title.en);
  const nextStory = KIDS_ILLUSTRATED_QURAN_STORIES[(idx + 1) % KIDS_ILLUSTRATED_QURAN_STORIES.length];

  const segments: SpeechSegment[] = [
    {
      kind: 'tts',
      text: isAr
        ? `قصة من القرآن الكريم: ${title}. نسمع الآية الكريمة أولاً من سورة ${story.surahNameAr}.`
        : `A story from the Holy Quran: ${title}. First, let us listen to the verse from Surah ${story.surahNameEn}.`,
      lang: locale,
      style: 'kids',
    },
    { kind: 'quran', ref: { surah: story.surah, fromAyah: story.ayah, toAyah: story.ayah } },
  ];

  const displayParts: string[] = [
    `📖 ${title}`,
    `﴿${story.verseAr}﴾ — ${isAr ? story.surahNameAr : story.surahNameEn}`,
  ];

  story.spreads.forEach((sp, i) => {
    const heading = isAr ? sp.headingAr : sp.headingEn;
    const text = isAr ? sp.textAr : sp.textEn;
    displayParts.push(`\n— ${heading} (${i + 1}/${story.spreads.length})\n${text}`);
    segments.push(...splitLongNarration(`${heading}. ${text}`, locale, 'kids', 460));
  });

  const moral = isAr ? story.moralAr : story.moralEn;
  if (moral) {
    displayParts.push(`\n💡 ${moral}`);
    segments.push({ kind: 'tts', text: moral, lang: locale, style: 'kids' });
  }

  return {
    title,
    displayText: displayParts.join('\n'),
    segments,
    route: { view: 'encyclopedia', slug: 'buds', branchId: `quran-stories:${story.id}` },
    nextRoute: nextStory
      ? { view: 'encyclopedia', slug: 'buds', branchId: `quran-stories:${nextStory.id}` }
      : undefined,
    nextTitle: nextStory
      ? nextStory.title[locale] || (isAr ? nextStory.title.ar : nextStory.title.en)
      : undefined,
  };
}

/**
 * Resolves a complete School Radio episode aloud.
 */
export function resolveFullSchoolRadio(
  locale: AppLocale,
  stage: SchoolStage = 'primary'
): ResolvedFullContent {
  const isAr = locale === 'ar';
  const day = getTodaySchoolRadioDayNumber();
  const ep = generateSchoolRadioEpisode(day, stage);

  const title = isAr
    ? `إذاعة اليوم: ${ep.themeTitleAr}`
    : `Today's School Radio: ${ep.themeTitleAr}`;
  const segments: SpeechSegment[] = [
    {
      kind: 'tts',
      text: `${ep.introAr} أولاً فقرة القرآن الكريم، من ${ep.quranRefAr}.`,
      lang: 'ar',
      style: 'kids',
    },
    {
      kind: 'quran',
      ref: {
        surah: ep.quranPassage.surahNumber,
        fromAyah: ep.quranPassage.fromAyah,
        toAyah: ep.quranPassage.toAyah,
      },
    },
    ...splitLongNarration(
      `ثانياً فقرة الحديث الشريف: ${ep.hadithAr} (${ep.hadithRefAr}). ثالثاً الحكمة: ${ep.wisdomAr}. رابعاً هل تعلم: ${ep.didYouKnowAr}. ${ep.closingAr}`,
      'ar',
      'kids'
    ),
  ];

  const displayText = `🎙️ ${title}\n\n• المقدمة: ${ep.introAr}\n• القرآن: ﴿${ep.quranAyahAr}﴾ (${ep.quranRefAr})\n• الحديث: ${ep.hadithAr} — ${ep.hadithRefAr}\n• الحكمة: ${ep.wisdomAr}\n• هل تعلم: ${ep.didYouKnowAr}\n• الخاتمة: ${ep.closingAr}`;

  return {
    title,
    displayText,
    segments,
    route: { view: 'encyclopedia', slug: 'buds', branchId: 'school-radio' },
  };
}

/**
 * Resolves a FULL piece of content from a `ChatbotFindingItem` (so clicking or
 * saying "اقرأ لي هنا" / "أيوه" reads the ENTIRE authentic Hadith, Story, Dua,
 * Scholar Chapter, Fiqh, Aqidah, Seerah, Tazkiyah, Prophet, or Quran Verse —
 * NOT a truncated 250-char teaser!).
 */
export function resolveFullContentFromFinding(
  finding: ChatbotFindingItem,
  locale: AppLocale
): ResolvedFullContent {
  const isAr = locale === 'ar';
  const route = finding.route;
  const hay = normalizeMatch(`${finding.id} ${finding.reference} ${finding.snippet}`);

  // 1. Grandpa Hussam's Official Stories & World of Tales (Buds)
  if (route.view === 'encyclopedia' && route.slug === 'buds') {
    if (route.branchId?.startsWith('grandpa-stories:')) {
      const gsId = route.branchId.replace('grandpa-stories:', '');
      const resolved = resolveFullBraaemGrandpaStory(gsId, locale);
      if (resolved) return resolved;
    }
    if (route.branchId === 'grandpa-stories') {
      const resolved = resolveFullBraaemGrandpaStory(0, locale);
      if (resolved) return resolved;
    }
    const matchedGrandpa = BRAAEM_GRANDPA_STORIES.find(
      (s) =>
        hay.includes(normalizeMatch(s.title.ar)) ||
        hay.includes(normalizeMatch(s.title.en)) ||
        finding.id.includes(s.id)
    );
    if (matchedGrandpa) {
      const resolved = resolveFullBraaemGrandpaStory(matchedGrandpa.id, locale);
      if (resolved) return resolved;
    }
    if (route.branchId?.startsWith('bedtime:')) {
      const taleId = route.branchId.replace('bedtime:', '');
      if (BRAAEM_GRANDPA_STORIES.some((s) => s.id === taleId)) {
        const resolved = resolveFullBraaemGrandpaStory(taleId, locale);
        if (resolved) return resolved;
      }
      const resolved = resolveFullBedtimeTale(taleId, locale);
      if (resolved) return resolved;
    }
    if (route.branchId?.startsWith('quran-stories:')) {
      const storyId = route.branchId.replace('quran-stories:', '');
      const resolved = resolveFullIllustratedQuranStory(storyId, locale);
      if (resolved) return resolved;
    }
    // Try matching by title inside Bedtime Tales or Illustrated Quran Stories
    const matchedTale = BEDTIME_TALES.find(
      (t) =>
        hay.includes(normalizeMatch(t.title.ar)) ||
        hay.includes(normalizeMatch(t.title.en)) ||
        finding.id.includes(t.id)
    );
    if (matchedTale) {
      const resolved = resolveFullBedtimeTale(matchedTale.id, locale);
      if (resolved) return resolved;
    }
    const matchedIllust = KIDS_ILLUSTRATED_QURAN_STORIES.find(
      (s) =>
        hay.includes(normalizeMatch(s.title.ar)) ||
        hay.includes(normalizeMatch(s.title.en)) ||
        finding.id.includes(s.id)
    );
    if (matchedIllust) {
      const resolved = resolveFullIllustratedQuranStory(matchedIllust.id, locale);
      if (resolved) return resolved;
    }
  }

  // 2. Quran verse finding -> Real Sheikh Muhammad Jibril recitation + translation
  if (finding.kind === 'quran') {
    const qRef =
      finding.surahNumber && finding.ayahNumber
        ? { surah: finding.surahNumber, fromAyah: finding.ayahNumber, toAyah: finding.ayahNumber }
        : parseQuranRefFromSource(finding.reference);

    const segments: SpeechSegment[] = [
      {
        kind: 'tts',
        text: isAr ? `تلاوة ${finding.reference}.` : `Recitation of ${finding.reference}.`,
        lang: locale,
        style: 'dua',
      },
    ];
    if (qRef) {
      segments.push({ kind: 'quran', ref: qRef });
    } else {
      segments.push(...splitLongNarration(finding.snippet, locale, 'dua'));
    }
    if (!isAr && finding.translatedSnippet) {
      segments.push(...splitLongNarration(finding.translatedSnippet, locale, 'scholar'));
    }

    return {
      title: finding.reference,
      displayText:
        !isAr && finding.translatedSnippet
          ? `📖 ${finding.reference}\n\n${finding.snippet}\n\n${finding.translatedSnippet}`
          : `📖 ${finding.reference}\n\n${finding.snippet}`,
      segments,
      route,
    };
  }

  // 3. Hadith Qudsi match
  const matchedQudsi = AUTHENTIC_HADITH_QUDSI.find(
    (h) =>
      finding.id.includes(h.id) ||
      hay.includes(normalizeMatch(h.titleAr)) ||
      (h.textAr.length > 24 && hay.includes(normalizeMatch(h.textAr.slice(0, 36))))
  );
  if (matchedQudsi) {
    const title = isAr ? matchedQudsi.titleAr : matchedQudsi.titleEn;
    const text = isAr ? matchedQudsi.textAr : matchedQudsi.textEn;
    const insight = isAr ? matchedQudsi.insightAr : matchedQudsi.insightEn;
    const source = isAr
      ? `${matchedQudsi.narratorAr} — ${matchedQudsi.sourceAr} (${matchedQudsi.gradeAr})`
      : `${matchedQudsi.narratorEn} — ${matchedQudsi.sourceEn} (${matchedQudsi.gradeEn})`;

    return {
      title,
      displayText: `📜 ${title}\n\n«${text}»\n\n• ${source}\n\n• ${isAr ? 'الشرح والفائدة:' : 'Explanation:'} ${insight}`,
      segments: splitLongNarration(
        isAr
          ? `حديث قدسي: ${title}. ${matchedQudsi.narratorAr}. ${text}. رواه ${matchedQudsi.sourceAr}. الشرح والفائدة: ${insight}`
          : `Hadith Qudsi: ${title}. ${text}. Source: ${matchedQudsi.sourceEn}. Explanation: ${insight}`,
        locale,
        'hadith'
      ),
      route,
    };
  }

  // 4. Forty Nawawi match
  const matchedNawawi = NAWAWI_FORTY_EXPLAINED.find(
    (h) =>
      finding.id.includes(`nawawi_${h.number}`) ||
      hay.includes(normalizeMatch(h.titleAr)) ||
      (h.textAr.length > 24 && hay.includes(normalizeMatch(h.textAr.slice(0, 34))))
  );
  if (matchedNawawi) {
    const title = isAr ? matchedNawawi.titleAr : matchedNawawi.titleEn;
    const text = isAr ? matchedNawawi.textAr : matchedNawawi.textEn;
    const exp = isAr ? matchedNawawi.explanationAr : matchedNawawi.explanationEn;

    return {
      title,
      displayText: `📜 ${title}\n\n«${text}»\n\n• ${matchedNawawi.narratorAr} — ${matchedNawawi.sourceAr}\n\n• ${isAr ? 'الشرح:' : 'Explanation:'} ${exp}`,
      segments: splitLongNarration(
        isAr
          ? `من الأربعين النووية: ${title}. ${matchedNawawi.narratorAr}. ${text}. ${matchedNawawi.sourceAr}. الشرح: ${exp}`
          : `From Imam An-Nawawi's Forty Hadith: ${title}. ${text}. Explanation: ${exp}`,
        locale,
        'hadith'
      ),
      route,
    };
  }

  // 5. Riyad as-Salihin match
  const matchedRiyad = RIYAD_SALIHIN_HADITHS.find(
    (h) =>
      finding.id.includes(h.id) ||
      hay.includes(normalizeMatch(h.titleAr)) ||
      (h.textAr.length > 24 && hay.includes(normalizeMatch(h.textAr.slice(0, 34))))
  );
  if (matchedRiyad) {
    const title = isAr ? matchedRiyad.titleAr : matchedRiyad.titleEn;
    const text = isAr ? matchedRiyad.textAr : matchedRiyad.textEn;
    const exp = isAr ? matchedRiyad.explanationAr : matchedRiyad.explanationEn;
    const benefits = (isAr ? matchedRiyad.benefitsAr : matchedRiyad.benefitsEn).join(' · ');

    return {
      title,
      displayText: `📜 ${title}\n\n«${text}»\n\n• ${isAr ? matchedRiyad.sourceAr : matchedRiyad.sourceEn}\n\n• ${isAr ? 'الشرح:' : 'Explanation:'} ${exp}${benefits ? `\n\n• ${isAr ? 'الفوائد:' : 'Benefits:'} ${benefits}` : ''}`,
      segments: splitLongNarration(
        isAr
          ? `من رياض الصالحين: ${title}. ${text}. الشرح: ${exp}${benefits ? `. ومن فوائد الحديث: ${benefits}` : ''}`
          : `From Riyad as-Salihin: ${title}. ${text}. Explanation: ${exp}`,
        locale,
        'hadith'
      ),
      route,
    };
  }

  // 6. Comprehensive Duas match
  const matchedDua = COMPREHENSIVE_VERIFIED_DUAS.find(
    (d) =>
      finding.id.includes(d.id) ||
      hay.includes(normalizeMatch(d.titleAr)) ||
      (d.textAr.length > 22 && hay.includes(normalizeMatch(d.textAr.slice(0, 32))))
  );
  if (matchedDua) {
    const title = isAr ? matchedDua.titleAr : matchedDua.titleEn;
    const text = isAr ? matchedDua.textAr : matchedDua.textEn;
    const note = isAr ? matchedDua.noteAr : matchedDua.noteEn;
    const segments: SpeechSegment[] = [
      { kind: 'tts', text: title, lang: locale, style: 'dua' },
    ];
    if (matchedDua.quranRef) {
      segments.push({ kind: 'quran', ref: matchedDua.quranRef });
    } else {
      segments.push(...splitLongNarration(text, locale, 'dua'));
    }
    if (note) segments.push(...splitLongNarration(note, locale, 'dua'));

    return {
      title,
      displayText: `🤲 ${title}\n\n${text}\n\n• ${isAr ? matchedDua.sourceAr : matchedDua.sourceEn}${note ? `\n• ${note}` : ''}`,
      segments,
      route,
    };
  }

  // 6b. Sheikh Al-Shaarawi Supplications match
  const matchedShaarawi = SHAARAWI_DUAS.find(
    (sd) =>
      finding.id.includes(sd.id) ||
      hay.includes(normalizeMatch(sd.titleAr)) ||
      (sd.textAr.length > 22 && hay.includes(normalizeMatch(sd.textAr.slice(0, 32))))
  );
  if (matchedShaarawi) {
    const title = isAr ? matchedShaarawi.titleAr : matchedShaarawi.titleEn;
    const text = isAr ? matchedShaarawi.textAr : matchedShaarawi.textEn;
    const ctx = isAr ? matchedShaarawi.contextAr : matchedShaarawi.contextEn;
    return {
      title,
      displayText: `🤲 ${title}\n\n${matchedShaarawi.textAr}${!isAr ? `\n\n${matchedShaarawi.textEn}` : ''}\n\n• ${isAr ? 'فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله' : 'Imam Muhammad Metwalli Al-Shaarawi'}\n• ${ctx}`,
      segments: [
        { kind: 'tts', text: title, lang: locale, style: 'dua' },
        ...splitLongNarration(text, locale, 'dua'),
      ],
      route,
    };
  }

  // 6c. Quran Architecture & Precision (هندسة وإحكام القرآن الكريم) match
  const matchedEngineering = QURAN_ENGINEERING_TREATISES.find(
    (tr) =>
      finding.id.includes(tr.id) ||
      hay.includes(normalizeMatch(tr.titleAr)) ||
      hay.includes(normalizeMatch(tr.bookProvenance.bookTitleAr))
  );
  if (matchedEngineering) {
    const title = isAr ? matchedEngineering.titleAr : matchedEngineering.titleEn;
    const book = isAr
      ? `${matchedEngineering.bookProvenance.bookTitleAr} — ${matchedEngineering.bookProvenance.authorAr}`
      : `${matchedEngineering.bookProvenance.bookTitleEn} — ${matchedEngineering.bookProvenance.authorEn}`;
    const summary = isAr
      ? matchedEngineering.executiveSummaryAr
      : matchedEngineering.executiveSummaryEn;
    const laws = (
      isAr ? matchedEngineering.establishedLawsAr : matchedEngineering.establishedLawsEn
    )
      .map((l) => `• ${l}`)
      .join('\n');
    return {
      title,
      displayText: `📘 ${title}\n(${book})\n\n${summary}\n\n${laws}`,
      segments: [
        { kind: 'tts', text: `${title}. ${book}.`, lang: locale, style: 'scholar' },
        ...splitLongNarration(summary, locale, 'scholar'),
      ],
      route,
    };
  }

  // 6d. Major & Minor Signs of the Hour (علامات يوم القيامة الكبرى والصغرى) match
  const matchedSignEp = ALL_SIGNS_EPISODES.find(
    (ep) =>
      finding.id.includes(ep.id) ||
      hay.includes(normalizeMatch(ep.titleAr)) ||
      (ep.titleEn.length > 10 && hay.includes(normalizeMatch(ep.titleEn)))
  );
  if (matchedSignEp) {
    const scholar = getSignsScholarById(matchedSignEp.scholarId);
    const title = isAr ? matchedSignEp.titleAr : matchedSignEp.titleEn;
    const body = isAr ? matchedSignEp.writtenParagraphsAr.join('\n\n') : matchedSignEp.summaryEn;
    const scholarLabel = isAr ? scholar?.nameAr || '' : scholar?.nameEn || '';
    const qVerse = matchedSignEp.quranRefs[0];
    return {
      title,
      displayText: `⏳ ${title}\n(${scholarLabel} — ${isAr ? matchedSignEp.sourceNoteAr : matchedSignEp.seriesPart?.labelEn || ''})\n\n${body}${qVerse ? `\n\n﴿${qVerse.ayahTextAr}﴾ [${qVerse.surahNameAr}: ${qVerse.ayahNumber}]` : ''}`,
      segments: [
        { kind: 'tts', text: `${title}. ${scholarLabel}.`, lang: locale, style: 'scholar' },
        ...splitLongNarration(body, locale, 'scholar'),
      ],
      route,
    };
  }

  const matchedTimelineNode = SIGNS_TIMELINE_NODES.find(
    (n) => finding.id.includes(n.id) || hay.includes(normalizeMatch(n.titleAr))
  );
  if (matchedTimelineNode) {
    const title = isAr ? matchedTimelineNode.titleAr : matchedTimelineNode.titleEn;
    const body = isAr
      ? matchedTimelineNode.detailedExplanationAr.join('\n\n')
      : matchedTimelineNode.detailedExplanationEn;
    return {
      title,
      displayText: `${title}\n\n${body}\n\n${matchedTimelineNode.hadithRef.textAr}\n— ${isAr ? matchedTimelineNode.hadithRef.sourceAr : matchedTimelineNode.hadithRef.sourceEn}`,
      segments: [
        { kind: 'tts', text: title, lang: locale, style: 'scholar' },
        ...splitLongNarration(body, locale, 'scholar'),
      ],
      route,
    };
  }

  const matchedMyth = SIGNS_MYTHS_ENTRIES.find(
    (m) => finding.id.includes(m.id) || hay.includes(normalizeMatch(m.claimAr))
  );
  if (matchedMyth) {
    const title = isAr ? matchedMyth.claimAr : matchedMyth.claimEn;
    const verdict = isAr ? matchedMyth.verdictLabelAr : matchedMyth.verdictLabelEn;
    const body = isAr
      ? `${matchedMyth.scholarRulingAr}\n\n${matchedMyth.truthAr.join('\n\n')}`
      : `${matchedMyth.scholarRulingEn}\n\n${matchedMyth.truthEn}`;
    return {
      title,
      displayText: `${title}\n(${verdict})\n\n${body}\n\n${matchedMyth.authenticProofAr}\n— ${matchedMyth.authenticSourceAr}`,
      segments: [
        { kind: 'tts', text: `${title}. ${verdict}.`, lang: locale, style: 'scholar' },
        ...splitLongNarration(body, locale, 'scholar'),
      ],
      route,
    };
  }

  // 7. Scholar Encyclopedia chapter match (includes Imam al-Ghazali's Ihya Ulum al-Din & all 18 scholars)
  if (route.view === 'scholar') {
    const scholar = SCHOLARS_ENCYCLOPEDIAS.find((s) => s.id === route.scholarId);
    if (scholar) {
      const chapters = getScholarAllChapters(scholar);
      const matched =
        chapters.find((c) => c.chapter.id === route.chapterId) ||
        chapters.find((c) => hay.includes(normalizeMatch(c.chapter.title.ar))) ||
        chapters[0];
      if (matched) {
        const ch = matched.chapter;
        const chTitle = ch.title[locale] || (isAr ? ch.title.ar : ch.title.en);
        const body = isAr ? ch.bodyAr : ch.bodyEn;
        const rulings = (isAr ? ch.keyRulingsAr : ch.keyRulingsEn).join('\n• ');
        const scholarName = scholar.name[locale] || (isAr ? scholar.name.ar : scholar.name.en);

        return {
          title: `${scholarName} — ${chTitle}`,
          displayText: `📚 ${scholarName} — ${chTitle}\n\n${body}${rulings ? `\n\n• ${rulings}` : ''}`,
          segments: splitLongNarration(
            `${scholarName}. ${chTitle}. ${body}`,
            locale,
            'scholar'
          ),
          route,
        };
      }
    }
  }

  // 8. Fiqh al-Sunnah chapter match
  if (route.view === 'encyclopedia' && route.slug === 'fiqh') {
    for (const book of FIQH_SUNNAH_BOOKS) {
      const ch = book.chapters.find(
        (c) =>
          finding.id.includes(c.id) ||
          hay.includes(normalizeMatch(c.titleAr)) ||
          hay.includes(normalizeMatch(c.titleEn))
      );
      if (ch) {
        const title = isAr ? ch.titleAr : ch.titleEn;
        const summary = isAr ? ch.summaryAr : ch.summaryEn;
        const rulings = (isAr ? ch.rulingsAr : ch.rulingsEn).join('\n• ');
        const tip = isAr ? ch.practicalTipAr : ch.practicalTipEn;
        return {
          title,
          displayText: `⚖️ ${title}\n\n${summary}\n\n• ${rulings}${tip ? `\n\n💡 ${tip}` : ''}`,
          segments: splitLongNarration(
            `${title}. ${summary}. ${(isAr ? ch.rulingsAr : ch.rulingsEn).join('. ')} ${tip}`,
            locale,
            'scholar'
          ),
          route,
        };
      }
    }
  }

  // 9. Aqidah chapter match
  if (route.view === 'encyclopedia' && route.slug === 'aqidah') {
    const ch = AQIDAH_CHAPTERS.find(
      (c) =>
        finding.id.includes(c.id) ||
        hay.includes(normalizeMatch(c.title.ar)) ||
        hay.includes(normalizeMatch(c.subtitleAr))
    );
    if (ch) {
      const title = ch.title[locale] || (isAr ? ch.title.ar : ch.title.en);
      const body = (isAr ? ch.rationalProofParagraphsAr : ch.rationalProofParagraphsEn).join('\n\n');
      const summary = isAr ? ch.editorialSummaryAr : ch.editorialSummaryEn;
      return {
        title,
        displayText: `✨ ${title}\n\n${summary}\n\n${body}`,
        segments: splitLongNarration(`${title}. ${summary}. ${body}`, locale, 'scholar'),
        route,
      };
    }
  }

  // 10. Tazkiyah dossier match
  if (route.view === 'encyclopedia' && route.slug === 'tazkiyah') {
    const dossier = TAZKIYAH_DOSSIERS.find(
      (d) => finding.id.includes(d.id) || hay.includes(normalizeMatch(d.titleAr))
    );
    if (dossier) {
      const title = isAr ? dossier.titleAr : dossier.titleEn;
      const secText = dossier.sections
        .map((s) => `${isAr ? s.headingAr : s.headingEn}: ${isAr ? s.bodyAr : s.bodyEn}`)
        .join('\n\n');
      return {
        title,
        displayText: `🌿 ${title}\n\n${isAr ? dossier.summaryAr : dossier.summaryEn}\n\n${secText}`,
        segments: splitLongNarration(
          `${title}. ${isAr ? dossier.summaryAr : dossier.summaryEn}. ${secText}`,
          locale,
          'scholar'
        ),
        route,
      };
    }
  }

  // 11. Prophets match
  if (route.view === 'encyclopedia' && route.slug === 'prophets') {
    const prophet = QURANIC_PROPHETS.find(
      (p) =>
        finding.id.includes(p.id) ||
        hay.includes(normalizeMatch(p.nameAr)) ||
        hay.includes(normalizeMatch(p.nameEn))
    );
    if (prophet) {
      const title = isAr ? `${prophet.nameAr} ${prophet.honorificAr}` : `${prophet.nameEn} ${prophet.honorificEn}`;
      const bio = (isAr ? prophet.biographyAr : prophet.biographyEn).join('\n\n');
      const lessons = (isAr ? prophet.lessonsAr : prophet.lessonsEn).join('\n• ');
      return {
        title,
        displayText: `🌟 ${title}\n\n${isAr ? prophet.summaryAr : prophet.summaryEn}\n\n${bio}${lessons ? `\n\n• ${lessons}` : ''}`,
        segments: splitLongNarration(`${title}. ${isAr ? prophet.summaryAr : prophet.summaryEn}. ${bio}`, locale, 'scholar'),
        route,
      };
    }
  }

  // 12. Seerah (Shamail / Ghazawat / Biographies)
  if (route.view === 'encyclopedia' && route.slug === 'seerah') {
    const shamail = PROPHETIC_SHAMAIL.find((s) => hay.includes(normalizeMatch(s.titleAr)));
    if (shamail) {
      const title = isAr ? shamail.titleAr : shamail.titleEn;
      const body = isAr ? shamail.summaryAr : shamail.summaryEn;
      return {
        title,
        displayText: `🌙 ${title}\n\n${body}`,
        segments: splitLongNarration(`${title}. ${body}`, locale, 'scholar'),
        route,
      };
    }
    const ghazwah = PROPHETIC_GHAZAWAT.find((g) => hay.includes(normalizeMatch(g.nameAr)));
    if (ghazwah) {
      const title = isAr ? ghazwah.nameAr : ghazwah.nameEn;
      const body = isAr ? ghazwah.summaryAr : ghazwah.summaryEn;
      return {
        title,
        displayText: `🌙 ${title}\n\n${body}`,
        segments: splitLongNarration(`${title}. ${body}`, locale, 'scholar'),
        route,
      };
    }
    const bio = SEERAH_BIOGRAPHIES.find((b) => hay.includes(normalizeMatch(b.nameAr)));
    if (bio) {
      const title = isAr ? bio.nameAr : bio.nameEn;
      const body = isAr ? bio.summaryAr : bio.summaryEn;
      return {
        title,
        displayText: `🌙 ${title}\n\n${body}`,
        segments: splitLongNarration(`${title}. ${body}`, locale, 'scholar'),
        route,
      };
    }
  }

  // Graceful fallback: read the full finding snippet cleanly
  const fullBody = !isAr && finding.translatedSnippet ? finding.translatedSnippet : finding.snippet;
  return {
    title: finding.reference || finding.sectionLabel,
    displayText: `📖 ${finding.sectionLabel} · ${finding.reference}\n\n${fullBody}`,
    segments: splitLongNarration(
      `${finding.sectionLabel}. ${finding.reference}. ${fullBody}`,
      locale,
      'scholar'
    ),
    route,
  };
}

/**
 * Resolves a rich introductory reading directly from an `AppRoute` when the user
 * navigated to a section and then says "أيوه اقرأ لي هنا" / "yes read here"!
 */
export function resolveFullContentForRoute(
  route: AppRoute,
  locale: AppLocale,
  cursorIndex = 0
): ResolvedFullContent | null {
  const isAr = locale === 'ar';

  if (route.view === 'encyclopedia' && route.slug === 'buds' && route.branchId === 'school-radio') {
    return resolveFullSchoolRadio(locale, 'primary');
  }

  if (route.view === 'scholar') {
    const scholar = SCHOLARS_ENCYCLOPEDIAS.find((s) => s.id === route.scholarId);
    if (scholar) {
      const chapters = getScholarAllChapters(scholar);
      const picked =
        chapters.find((c) => c.chapter.id === route.chapterId) ||
        chapters[cursorIndex % Math.max(1, chapters.length)];
      if (picked) {
        const ch = picked.chapter;
        const scholarName = scholar.name[locale] || (isAr ? scholar.name.ar : scholar.name.en);
        const chTitle = ch.title[locale] || (isAr ? ch.title.ar : ch.title.en);
        const body = isAr ? ch.bodyAr : ch.bodyEn;
        return {
          title: `${scholarName} — ${chTitle}`,
          displayText: `📚 ${scholarName} — ${chTitle}\n\n${body}`,
          segments: splitLongNarration(`${scholarName}. ${chTitle}. ${body}`, locale, 'scholar'),
          route,
        };
      }
    }
  }

  if (route.view === 'encyclopedia') {
    if (route.slug === 'buds') {
      if (route.branchId?.startsWith('grandpa-stories:')) {
        return resolveFullBraaemGrandpaStory(route.branchId.replace('grandpa-stories:', ''), locale);
      }
      if (route.branchId === 'grandpa-stories') {
        return resolveFullBraaemGrandpaStory(cursorIndex, locale);
      }
      if (route.branchId?.startsWith('bedtime:')) {
        const taleId = route.branchId.replace('bedtime:', '');
        if (BRAAEM_GRANDPA_STORIES.some((s) => s.id === taleId)) {
          return resolveFullBraaemGrandpaStory(taleId, locale);
        }
        return resolveFullBedtimeTale(taleId, locale);
      }
      if (route.branchId?.startsWith('quran-stories:')) {
        return resolveFullIllustratedQuranStory(
          route.branchId.replace('quran-stories:', ''),
          locale
        );
      }
      if (route.branchId === 'quran-stories') {
        return resolveFullIllustratedQuranStory(cursorIndex, locale);
      }
      // Default for Buds: read Grandpa Hussam's official stories first!
      return resolveFullBraaemGrandpaStory(cursorIndex, locale);
    }

    if (route.slug === 'adhkar') {
      const hour = new Date().getHours();
      const autoSet = hour >= 15 && hour < 21 ? 'evening' : hour >= 21 || hour < 4 ? 'sleep' : 'morning';
      return resolveFullAdhkarSet(autoSet, locale);
    }

    if (route.slug === 'hadith') {
      if (route.branchId === 'qudsi') {
        const h = AUTHENTIC_HADITH_QUDSI[cursorIndex % AUTHENTIC_HADITH_QUDSI.length];
        if (h) {
          const title = isAr ? h.titleAr : h.titleEn;
          const text = isAr ? h.textAr : h.textEn;
          const insight = isAr ? h.insightAr : h.insightEn;
          return {
            title,
            displayText: `📜 ${title}\n\n«${text}»\n\n• ${isAr ? h.sourceAr : h.sourceEn}\n• ${insight}`,
            segments: splitLongNarration(
              isAr ? `حديث قدسي: ${title}. ${text}. الشرح: ${insight}` : `Hadith Qudsi: ${title}. ${text}. ${insight}`,
              locale,
              'hadith'
            ),
            route,
          };
        }
      }
      if (route.branchId === 'nawawi') {
        const h = NAWAWI_FORTY_EXPLAINED[cursorIndex % NAWAWI_FORTY_EXPLAINED.length];
        if (h) {
          const title = isAr ? h.titleAr : h.titleEn;
          const text = isAr ? h.textAr : h.textEn;
          const exp = isAr ? h.explanationAr : h.explanationEn;
          return {
            title,
            displayText: `📜 ${title}\n\n«${text}»\n\n• ${h.sourceAr}\n• ${exp}`,
            segments: splitLongNarration(
              isAr ? `من الأربعين النووية: ${title}. ${text}. الشرح: ${exp}` : `${title}. ${text}. ${exp}`,
              locale,
              'hadith'
            ),
            route,
          };
        }
      }
      const h = RIYAD_SALIHIN_HADITHS[cursorIndex % RIYAD_SALIHIN_HADITHS.length];
      if (h) {
        const title = isAr ? h.titleAr : h.titleEn;
        const text = isAr ? h.textAr : h.textEn;
        const exp = isAr ? h.explanationAr : h.explanationEn;
        return {
          title,
          displayText: `📜 ${title}\n\n«${text}»\n\n• ${isAr ? h.sourceAr : h.sourceEn}\n• ${exp}`,
          segments: splitLongNarration(
            isAr ? `من رياض الصالحين: ${title}. ${text}. الشرح: ${exp}` : `${title}. ${text}. ${exp}`,
            locale,
            'hadith'
          ),
          route,
        };
      }
    }

    if (route.slug === 'prophets') {
      const p = QURANIC_PROPHETS[cursorIndex % QURANIC_PROPHETS.length];
      if (p) {
        const title = isAr ? `${p.nameAr} ${p.honorificAr}` : `${p.nameEn} ${p.honorificEn}`;
        const bio = (isAr ? p.biographyAr : p.biographyEn).join('\n\n');
        return {
          title,
          displayText: `🌟 ${title}\n\n${isAr ? p.summaryAr : p.summaryEn}\n\n${bio}`,
          segments: splitLongNarration(`${title}. ${isAr ? p.summaryAr : p.summaryEn}. ${bio}`, locale, 'scholar'),
          route,
        };
      }
    }

    if (route.slug === 'aqidah') {
      const ch = AQIDAH_CHAPTERS[cursorIndex % AQIDAH_CHAPTERS.length];
      if (ch) {
        const title = ch.title[locale] || (isAr ? ch.title.ar : ch.title.en);
        const body = (isAr ? ch.rationalProofParagraphsAr : ch.rationalProofParagraphsEn).join('\n\n');
        return {
          title,
          displayText: `✨ ${title}\n\n${isAr ? ch.editorialSummaryAr : ch.editorialSummaryEn}\n\n${body}`,
          segments: splitLongNarration(
            `${title}. ${isAr ? ch.editorialSummaryAr : ch.editorialSummaryEn}. ${body}`,
            locale,
            'scholar'
          ),
          route,
        };
      }
    }

    if (route.slug === 'tazkiyah') {
      const d = TAZKIYAH_DOSSIERS[cursorIndex % TAZKIYAH_DOSSIERS.length];
      if (d) {
        const title = isAr ? d.titleAr : d.titleEn;
        const secText = d.sections
          .map((s) => `${isAr ? s.headingAr : s.headingEn}: ${isAr ? s.bodyAr : s.bodyEn}`)
          .join('\n\n');
        return {
          title,
          displayText: `🌿 ${title}\n\n${isAr ? d.summaryAr : d.summaryEn}\n\n${secText}`,
          segments: splitLongNarration(
            `${title}. ${isAr ? d.summaryAr : d.summaryEn}. ${secText}`,
            locale,
            'scholar'
          ),
          route,
        };
      }
    }

    if (route.slug === 'fiqh') {
      const allCh = FIQH_SUNNAH_BOOKS.flatMap((b) => b.chapters);
      const ch = allCh[cursorIndex % Math.max(1, allCh.length)];
      if (ch) {
        const title = isAr ? ch.titleAr : ch.titleEn;
        const summary = isAr ? ch.summaryAr : ch.summaryEn;
        const rulings = (isAr ? ch.rulingsAr : ch.rulingsEn).join('\n• ');
        return {
          title,
          displayText: `⚖️ ${title}\n\n${summary}\n\n• ${rulings}`,
          segments: splitLongNarration(`${title}. ${summary}. ${rulings}`, locale, 'scholar'),
          route,
        };
      }
    }
  }

  return null;
}
