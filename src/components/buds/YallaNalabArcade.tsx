import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Gamepad2,
  Heart,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type { AppLocale } from '../../i18n/languages';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';
import {
  getGameStageProgress,
  getKidsLevelInfo,
  getTotalStageStars,
  KIDS_BADGES,
  loadKidsGameProgress,
  recordKidsStageWin,
  type KidsAgeBucket,
  type KidsGameProgressState,
  type KidsGameStage,
} from '../../lib/kidsGameProgressService';
import { KidsCertificateModal } from './KidsCertificateModal';
import {
  FiqhDetectiveGamePanel,
  LetterShipGamePanel,
  LightRacerGamePanel,
  LittleMerchantGamePanel,
  MutashabihatArenaGamePanel,
  SeerahMazeGamePanel,
  TajweedGuardianGamePanel,
  WaqfBuilderGamePanel,
} from './YallaNalabNewGames';

export const KIDS_ARCADE_STORAGE_KEY = 'zahed_kids_arcade_v1';

type KidGender = 'boy' | 'girl';
type ClassicGameId = 'prayer_order' | 'daily_prayers' | 'wudu_race' | 'deeds_tree';
type NewAzharGameId =
  | 'light_racer'
  | 'tajweed_guardian'
  | 'mutashabihat_arena'
  | 'fiqh_detective'
  | 'little_merchant'
  | 'seerah_maze'
  | 'waqf_builder'
  | 'letter_ship';
type ArcadeGameId = ClassicGameId | NewAzharGameId;

interface ArcadeCatalogItem {
  id: ArcadeGameId;
  emoji: string;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  ageBucket: Exclude<KidsAgeBucket, 'all'>;
  isNew?: boolean;
  hasStages?: boolean;
}

const ARCADE_CATALOG: ArcadeCatalogItem[] = [
  {
    id: 'light_racer',
    emoji: '⚡',
    titleAr: 'سباق النور السريع',
    titleEn: 'Light Speed Racer',
    shortDescAr: 'اجمع الأذكار وتخطّ العقبات بـ ٣ مراحل',
    shortDescEn: 'Collect Dhikr orbs across 3 speeds',
    ageBucket: 'cubs',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'tajweed_guardian',
    emoji: '🛡️',
    titleAr: 'حارس التجويد',
    titleEn: 'Tajweed Guardian',
    shortDescAr: 'القلقلة والإظهار والإدغام — ٣ مراحل',
    shortDescEn: 'Master Qalqalah, Idhhar & Idgham',
    ageBucket: 'cubs',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'mutashabihat_arena',
    emoji: '📜',
    titleAr: 'ميدان المتشابهات والحفظ',
    titleEn: 'Quran Precision Arena',
    shortDescAr: 'مربوط بمحفوظاتك الفعلية من القرآن!',
    shortDescEn: 'Linked to your real Hifz Surahs!',
    ageBucket: 'youth',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'fiqh_detective',
    emoji: '🔍',
    titleAr: 'محقق الفقه الأزهري',
    titleEn: 'Al-Azhar Fiqh Detective',
    shortDescAr: 'اكتشف الأدلة وحلّ القضايا الفقهية',
    shortDescEn: 'Solve verified Fiqh cases with clues',
    ageBucket: 'youth',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'little_merchant',
    emoji: '🪙',
    titleAr: 'التاجر الصغير الأمين',
    titleEn: 'Honest Little Merchant',
    shortDescAr: 'تعلّم الأمانة والسماحة في السوق',
    shortDescEn: 'Practice honesty & fairness in trade',
    ageBucket: 'cubs',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'seerah_maze',
    emoji: '🧭',
    titleAr: 'متاهة السيرة النبوية',
    titleEn: 'Prophetic Seerah Maze',
    shortDescAr: 'رحلة مكة والهجرة والفتح — ٣ مراحل',
    shortDescEn: 'Journey from Makkah to Madinah',
    ageBucket: 'cubs',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'waqf_builder',
    emoji: '🏛️',
    titleAr: 'مدينة الوقف والحضارة',
    titleEn: 'Waqf City Builder',
    shortDescAr: 'ابنِ مسجداً ومدرسة وبيمارستاناً',
    shortDescEn: 'Build an Islamic Waqf metropolis',
    ageBucket: 'youth',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'letter_ship',
    emoji: '⛵',
    titleAr: 'سفينة الحروف والأذكار',
    titleEn: 'Adhkar & Names Voyage',
    shortDescAr: 'أبحر مع الأذكار وأسماء الله الحسنى',
    shortDescEn: 'Sail through Adhkar & 99 Names',
    ageBucket: 'buds',
    isNew: true,
    hasStages: true,
  },
  {
    id: 'prayer_order',
    emoji: '🕌',
    titleAr: 'يلا نصلي!',
    titleEn: "Let's Pray!",
    shortDescAr: 'رتّب حركات الصلاة بالصوت والصور',
    shortDescEn: 'Order the 6 illustrated prayer poses',
    ageBucket: 'buds',
  },
  {
    id: 'wudu_race',
    emoji: '💧',
    titleAr: 'سباق الوضوء',
    titleEn: 'Wudu Race',
    shortDescAr: 'رتّب خطوات الوضوء الـ ٦ الصحيحة',
    shortDescEn: 'Order the 6 Wudu steps correctly',
    ageBucket: 'buds',
  },
  {
    id: 'daily_prayers',
    emoji: '☀️',
    titleAr: 'صليت النهاردة؟',
    titleEn: 'Did You Pray?',
    shortDescAr: 'سجّل صلواتك الخمس وتحدّي الركعات',
    shortDescEn: 'Log 5 daily prayers & Rakaat quiz',
    ageBucket: 'buds',
  },
  {
    id: 'deeds_tree',
    emoji: '🌳',
    titleAr: 'شجرة الحسنات',
    titleEn: 'Good Deeds Tree',
    shortDescAr: 'اختر التصرّف الجميل وازرع ورد الشجرة',
    shortDescEn: 'Pick kind deeds & bloom your tree',
    ageBucket: 'buds',
  },
];

interface KidsArcadeState {
  childName: string;
  gender: KidGender;
  stars: number;
  soundEnabled: boolean;
  dateKey: string;
  prayersDone: string[];
  rakaatDone: string[];
  gamesWon: number;
}

function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadKidsArcadeState(defaultName: string): KidsArcadeState {
  const today = getTodayKey();
  const fallback: KidsArcadeState = {
    childName: defaultName,
    gender: 'boy',
    stars: 0,
    soundEnabled: true,
    dateKey: today,
    prayersDone: [],
    rakaatDone: [],
    gamesWon: 0,
  };
  try {
    const raw = localStorage.getItem(KIDS_ARCADE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<KidsArcadeState>;
    const sameDay = parsed.dateKey === today;
    return {
      childName: typeof parsed.childName === 'string' && parsed.childName.trim() ? parsed.childName : defaultName,
      gender: parsed.gender === 'girl' ? 'girl' : 'boy',
      stars: Number.isFinite(Number(parsed.stars)) ? Math.max(0, Number(parsed.stars)) : 0,
      soundEnabled: parsed.soundEnabled !== false,
      dateKey: today,
      prayersDone: sameDay && Array.isArray(parsed.prayersDone) ? parsed.prayersDone : [],
      rakaatDone: sameDay && Array.isArray(parsed.rakaatDone) ? parsed.rakaatDone : [],
      gamesWon: Number.isFinite(Number(parsed.gamesWon)) ? Math.max(0, Number(parsed.gamesWon)) : 0,
    };
  } catch {
    return fallback;
  }
}

/* ============================================================================
 * 1. Kid-Friendly Synthesized Audio (Applause, Fanfare, Pop, Gentle Boop)
 *    + Warm Female Voice Narration (100% Offline via Web Audio & Web Speech)
 * ============================================================================ */

let sharedAudioCtx: AudioContext | null = null;
function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playHappyPop(): void {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.17);
}

function playGentleTryAgain(): void {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.18);
  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.23);
}

function playApplauseAndFanfare(): void {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1) Sparkling xylophone victory chord (C5 -> E5 -> G5 -> C6)
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const start = now + idx * 0.08;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.16, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.48);
  });

  // 2) Warm clapping hands burst (rhythmic bandpass-filtered noise bursts)
  const bufferSize = Math.floor(ctx.sampleRate * 0.07);
  const clapBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = clapBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    const env = Math.exp(-i / (bufferSize * 0.35));
    data[i] = (Math.random() * 2 - 1) * env;
  }

  for (let c = 0; c < 11; c += 1) {
    const offset = now + 0.08 + c * 0.11 + (Math.random() * 0.03 - 0.015);
    const src = ctx.createBufferSource();
    src.buffer = clapBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100 + Math.random() * 650;
    filter.Q.value = 1.4;
    const gain = ctx.createGain();
    gain.gain.value = 0.13 * (1 - c * 0.05);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(Math.max(now, offset));
  }
}

const LOCALE_SPEECH_MAP: Record<AppLocale, string> = {
  ar: 'ar-EG',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  nl: 'nl-NL',
  de: 'de-DE',
  tr: 'tr-TR',
  id: 'id-ID',
  it: 'it-IT',
};

const FEMALE_VOICE_HINTS = [
  'hoda', 'salma', 'laila', 'amira', 'mariam', 'zahra', 'fatima', 'zeina', 'female',
  'samantha', 'victoria', 'karen', 'moira', 'tessa', 'amelie', 'anna', 'helena', 'yelda',
  'damayanti', 'alice', 'federica', 'ellen', 'claire', 'google',
];

function speakWarmVoice(text: string, locale: AppLocale, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const targetLang = LOCALE_SPEECH_MAP[locale] || 'ar-EG';
    const langPrefix = targetLang.split('-')[0].toLowerCase();
    utter.lang = targetLang;
    utter.pitch = 1.15;
    utter.rate = locale === 'ar' ? 0.94 : 0.96;

    const voices = window.speechSynthesis.getVoices();
    const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
    const femalePreferred = matching.find((v) =>
      FEMALE_VOICE_HINTS.some((hint) => v.name.toLowerCase().includes(hint))
    );
    if (femalePreferred) {
      utter.voice = femalePreferred;
    } else if (matching[0]) {
      utter.voice = matching[0];
    }
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech errors on restricted devices
  }
}

/* ============================================================================
 * 2. Full 8-Language Localization Copy
 * ============================================================================ */

interface ArcadeCopy {
  badge: string;
  headline: string;
  nameLabel: string;
  namePlaceholder: string;
  boy: string;
  girl: string;
  soundOn: string;
  soundOff: string;
  starsWord: string;
  shuffleBtn: string;
  playAgainBtn: string;
  games: Record<string, { title: string; emoji: string; shortDesc: string }>;
  prayerOrderPrompt: string;
  prayerOrderHint: (stepNum: number, stepLabel: string) => string;
  wuduOrderPrompt: string;
  dailyPrompt: string;
  didYouPrayBtn: string;
  prayedDoneBadge: string;
  rakaatQuestion: (prayerName: string) => string;
  rakaatUnit: string;
  deedsPrompt: string;
  treeTitle: string;
  treeFlowersLabel: (count: number) => string;
  memoryPrompt: string;
  memoryMoves: (moves: number) => string;
  nextCardBtn: string;
  levels: [string, string, string, string, string];
  seasons: {
    ramadan: string;
    eid: string;
    dhulHijjah: string;
    friday: string;
    normal: string;
  };
}

const ARCADE_COPY: Record<AppLocale, ArcadeCopy> = {
  ar: {
    badge: 'عالم الألعاب الإسلامية التفاعلية',
    headline: 'يلا نلعب ونتعلّم!',
    nameLabel: 'اسم البطل / الأميرة',
    namePlaceholder: 'اكتب اسمك هنا...',
    boy: 'ولد',
    girl: 'بنت',
    soundOn: 'الصوت شغّال',
    soundOff: 'الصوت صامت',
    starsWord: 'نجمة',
    shuffleBtn: 'لخبط تاني',
    playAgainBtn: 'العب تاني',
    games: {
      prayer_order: { title: 'يلا نصلي!', emoji: '🕌', shortDesc: 'رتّب حركات الصلاة المتكعشة' },
      daily_prayers: { title: 'صليت النهاردة؟', emoji: '☀️', shortDesc: 'سجّل صلاتك وتحدّي الركعات' },
      wudu_race: { title: 'سباق الوضوء', emoji: '💧', shortDesc: 'رتّب خطوات الوضوء الصح' },
      deeds_tree: { title: 'شجرة الحسنات', emoji: '🌳', shortDesc: 'اكسب حسنات وازرع ورد الشجرة' },
      memory_match: { title: 'بطاقات الذكر', emoji: '🧩', shortDesc: 'طابق البطاقات المتشابهة' },
      short_surah: { title: 'أكمل السورة', emoji: '📖', shortDesc: 'تحدّي السور القصيرة بالصوت' },
      prophet_adventure: { title: 'مغامرة الأنبياء', emoji: '🌟', shortDesc: 'اعرف النبي من قصته الجميلة' },
    },
    prayerOrderPrompt: 'الحركات متلخبطة! اضغط على حركات الصلاة بالترتيب الصح من ١ لـ ٦:',
    prayerOrderHint: (n, label) => `الخطوة ${n}: اختر «${label}»`,
    wuduOrderPrompt: 'خطوات الوضوء متلخبطة! اضغط عليها بالترتيب الصح من ١ لـ ٦:',
    dailyPrompt: 'اختار الصلاة واسمع السؤال، وبعدين جاوب تحدّي الركعات عشان تكسب نجوم!',
    didYouPrayBtn: 'آه صليت! ✅',
    prayedDoneBadge: 'بطل! صليتها ✓',
    rakaatQuestion: (p) => `شاطر! طب عارف صلاة ${p} كم ركعة؟`,
    rakaatUnit: 'ركعات',
    deedsPrompt: 'اقرأ أو اسمع الموقف واختار التصرّف الجميل اللي بيحبّه ربنا:',
    treeTitle: 'شجرة حسناتك بتكبر مع كل نجمة!',
    treeFlowersLabel: (c) => `${c} وردة مفتّحة`,
    memoryPrompt: 'اقلب بطاقتين متشابهتين عشان تجمع كل أزواج الذكر والأخلاق:',
    memoryMoves: (m) => `عدد المحاولات: ${m}`,
    nextCardBtn: 'الموقف التالي ←',
    levels: ['برعم جميل', 'بطل الوضوء', 'نجم الصلاة', 'سفير الأخلاق', 'تاج الزاهد'],
    seasons: {
      ramadan: '🌙 رمضان كريم! كل لعبة وحسنة في رمضان بتكبر شجرة حسناتك أسرع!',
      eid: '🎉 عيد سعيد ومبارك! يلا نحتفل بالعيد ونلعب ونجمع نجوم العيد!',
      dhulHijjah: '🕋 أيام ذي الحجة المباركة! الله أكبر.. يلا نجمع حسنات كتير!',
      friday: '🌙 جمعة مباركة! ما تنساش تصلي على النبي ﷺ وتلعب معانا النهاردة!',
      normal: '🌟 أهلاً بك في عالم يلا نلعب! كل لعبة بتعلّمنا حاجة حلوة وتدينا نجوم!',
    },
  },
  en: {
    badge: 'Interactive Islamic Kids Arcade',
    headline: "Let's Play & Learn!",
    nameLabel: "Child's Name",
    namePlaceholder: 'Type name here...',
    boy: 'Boy',
    girl: 'Girl',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    starsWord: 'stars',
    shuffleBtn: 'Shuffle',
    playAgainBtn: 'Play Again',
    games: {
      prayer_order: { title: "Let's Pray!", emoji: '🕌', shortDesc: 'Order the mixed prayer poses' },
      daily_prayers: { title: 'Did You Pray?', emoji: '☀️', shortDesc: 'Check prayers & Rakaat quiz' },
      wudu_race: { title: 'Wudu Race', emoji: '💧', shortDesc: 'Order the 6 Wudu steps' },
      deeds_tree: { title: 'Good Deeds Tree', emoji: '🌳', shortDesc: 'Pick kind deeds & bloom' },
      memory_match: { title: 'Dhikr Match', emoji: '🧩', shortDesc: 'Match Islamic memory cards' },
      short_surah: { title: 'Complete Surah', emoji: '📖', shortDesc: 'Short Surahs voice challenge' },
      prophet_adventure: { title: 'Prophets Quest', emoji: '🌟', shortDesc: 'Guess the Prophet from clues' },
    },
    prayerOrderPrompt: 'The poses are mixed up! Tap the prayer steps in order from 1 to 6:',
    prayerOrderHint: (n, label) => `Step ${n}: Tap "${label}"`,
    wuduOrderPrompt: 'The Wudu steps are shuffled! Tap them in the right order from 1 to 6:',
    dailyPrompt: 'Tap a prayer to log it, hear the voice cheer, and answer the Rakaat challenge!',
    didYouPrayBtn: 'Yes, I prayed! ✅',
    prayedDoneBadge: 'Prayed! ✓',
    rakaatQuestion: (p) => `Awesome! How many Rakaat is ${p}?`,
    rakaatUnit: 'Rakaat',
    deedsPrompt: 'Listen to the story and pick the kind action that pleases Allah:',
    treeTitle: 'Your Good Deeds Tree blooms with every star!',
    treeFlowersLabel: (c) => `${c} blooming flowers`,
    memoryPrompt: 'Flip two matching cards to collect all Islamic pairs:',
    memoryMoves: (m) => `Moves: ${m}`,
    nextCardBtn: 'Next Story →',
    levels: ['Little Bud', 'Wudu Hero', 'Salah Star', 'Kindness Champ', 'Al-Zahid Crown'],
    seasons: {
      ramadan: '🌙 Ramadan Mubarak! Every good deed blooms your tree even faster!',
      eid: '🎉 Eid Mubarak! Let us celebrate Eid and collect bonus Eid stars!',
      dhulHijjah: '🕋 Blessed Days of Dhul Hijjah! Allahu Akbar — collect extra good deeds!',
      friday: '🌙 Blessed Friday! Send Salawat on the Prophet ﷺ and play with us!',
      normal: "🌟 Welcome to Let's Play! Every game teaches something joyful and earns stars!",
    },
  },
  es: {
    badge: 'Juegos Islámicos Interactivos',
    headline: '¡A jugar y aprender!',
    nameLabel: 'Nombre del niño / niña',
    namePlaceholder: 'Escribe tu nombre...',
    boy: 'Niño',
    girl: 'Niña',
    soundOn: 'Sonido activo',
    soundOff: 'Silencio',
    starsWord: 'estrellas',
    shuffleBtn: 'Mezclar',
    playAgainBtn: 'Jugar de nuevo',
    games: {
      prayer_order: { title: '¡A rezar!', emoji: '🕌', shortDesc: 'Ordena los pasos de la oración' },
      daily_prayers: { title: '¿Rezaste hoy?', emoji: '☀️', shortDesc: 'Registra oraciones y Rakaat' },
      wudu_race: { title: 'Carrera del Wudu', emoji: '💧', shortDesc: 'Ordena los 6 pasos del Wudu' },
      deeds_tree: { title: 'Árbol de Buenas Obras', emoji: '🌳', shortDesc: 'Elige buenas acciones' },
      memory_match: { title: 'Memoria de Dhikr', emoji: '🧩', shortDesc: 'Empareja cartas islámicas' },
      short_surah: { title: 'Completa la Sura', emoji: '📖', shortDesc: 'Reto de suras cortas' },
      prophet_adventure: { title: 'Aventura Profética', emoji: '🌟', shortDesc: 'Adivina el Profeta por pistas' },
    },
    prayerOrderPrompt: '¡Los pasos están mezclados! Toca las posturas de la oración en orden del 1 al 6:',
    prayerOrderHint: (n, label) => `Paso ${n}: Toca «${label}»`,
    wuduOrderPrompt: '¡Los pasos del Wudu están mezclados! Tócalos en orden del 1 al 6:',
    dailyPrompt: 'Toca una oración para registrarla, escucha el ánimo y responde cuántas Rakaat tiene:',
    didYouPrayBtn: '¡Sí, recé! ✅',
    prayedDoneBadge: '¡Hecho! ✓',
    rakaatQuestion: (p) => `¡Excelente! ¿Cuántas Rakaat tiene ${p}?`,
    rakaatUnit: 'Rakaat',
    deedsPrompt: 'Lee o escucha la historia y elige la buena acción que agrada a Allah:',
    treeTitle: '¡Tu Árbol de Buenas Obras florece con cada estrella!',
    treeFlowersLabel: (c) => `${c} flores abiertas`,
    memoryPrompt: 'Voltea dos cartas iguales para reunir todas las parejas de Dhikr y valores:',
    memoryMoves: (m) => `Intentos: ${m}`,
    nextCardBtn: 'Siguiente historia →',
    levels: ['Pequeño Brote', 'Héroe del Wudu', 'Estrella de la Oración', 'Campeón de Bondad', 'Corona Al-Zahid'],
    seasons: {
      ramadan: '🌙 ¡Ramadán Mubarak! ¡Cada buena obra hace florecer tu árbol más rápido!',
      eid: '🎉 ¡Eid Mubarak! ¡Celebremos el Eid jugando y ganando estrellas!',
      dhulHijjah: '🕋 ¡Días benditos de Dhul-Hiyyah! ¡Allahu Akbar — sumemos buenas obras!',
      friday: '🌙 ¡Viernes bendito! ¡Envía bendiciones al Profeta ﷺ y juega con nosotros!',
      normal: '🌟 ¡Bienvenido a ¡A Jugar!! ¡Cada juego enseña algo hermoso y te da estrellas!',
    },
  },
  fr: {
    badge: 'Jeux Islamiques Interactifs',
    headline: 'Jouons et Apprenons !',
    nameLabel: "Prénom de l'enfant",
    namePlaceholder: 'Écris ton prénom...',
    boy: 'Garçon',
    girl: 'Fille',
    soundOn: 'Son activé',
    soundOff: 'Muet',
    starsWord: 'étoiles',
    shuffleBtn: 'Mélanger',
    playAgainBtn: 'Rejouer',
    games: {
      prayer_order: { title: 'Prions ensemble !', emoji: '🕌', shortDesc: 'Ordonne les gestes de la prière' },
      daily_prayers: { title: 'As-tu prié ?', emoji: '☀️', shortDesc: 'Suivi & quiz des Rakaat' },
      wudu_race: { title: 'Course Wudu', emoji: '💧', shortDesc: 'Ordonne les 6 étapes' },
      deeds_tree: { title: 'Arbre des Bienfaits', emoji: '🌳', shortDesc: 'Choisis les bonnes actions' },
      memory_match: { title: 'Mémoire Dhikr', emoji: '🧩', shortDesc: 'Associe les cartes' },
      short_surah: { title: 'Complète Sourate', emoji: '📖', shortDesc: 'Défi des courtes sourates' },
      prophet_adventure: { title: 'Quête Prophètes', emoji: '🌟', shortDesc: 'Devine le Prophète' },
    },
    prayerOrderPrompt: 'Les gestes sont mélangés ! Clique dans le bon ordre de 1 à 6 :',
    prayerOrderHint: (n, label) => `Étape ${n} : Choisis « ${label} »`,
    wuduOrderPrompt: 'Les ablutions sont mélangées ! Clique dans le bon ordre de 1 à 6 :',
    dailyPrompt: 'Valide ta prière et réponds au défi des Rakaat pour gagner des étoiles !',
    didYouPrayBtn: "Oui, j'ai prié ! ✅",
    prayedDoneBadge: 'Fait ! ✓',
    rakaatQuestion: (p) => `Bravo ! Combien de Rakaat compte ${p} ?`,
    rakaatUnit: 'Rakaat',
    deedsPrompt: 'Écoute la situation et choisis la belle action :',
    treeTitle: 'Ton Arbre des Bienfaits fleurit à chaque étoile !',
    treeFlowersLabel: (c) => `${c} fleurs écloses`,
    memoryPrompt: 'Retourne deux cartes identiques pour toutes les associer :',
    memoryMoves: (m) => `Essais : ${m}`,
    nextCardBtn: 'Suivant →',
    levels: ['Petit Bourgeon', 'Héros Wudu', 'Étoile Salat', 'Champion Bonté', 'Couronne Al-Zahid'],
    seasons: {
      ramadan: '🌙 Ramadan Moubarak ! Collecte des étoiles bénies aujourd’hui !',
      eid: '🎉 Aïd Moubarak ! Jouons et célébrons ensemble !',
      dhulHijjah: '🕋 Jours bénis de Dhoul Hijja ! Accumule de belles actions !',
      friday: '🌙 Bon vendredi ! Envoie la paix sur le Prophète ﷺ !',
      normal: '🌟 Bienvenue ! Chaque jeu enseigne avec joie et offre des étoiles !',
    },
  },
  nl: {
    badge: 'Interactieve Islamitische Spellen',
    headline: 'Laten we Spelen!',
    nameLabel: 'Naam van het kind',
    namePlaceholder: 'Typ je naam...',
    boy: 'Jongen',
    girl: 'Meisje',
    soundOn: 'Geluid aan',
    soundOff: 'Uit',
    starsWord: 'sterren',
    shuffleBtn: 'Schudden',
    playAgainBtn: 'Nog een keer',
    games: {
      prayer_order: { title: 'Laten we Bidden!', emoji: '🕌', shortDesc: 'Zet gebedshoudingen goed' },
      daily_prayers: { title: 'Heb je gebeden?', emoji: '☀️', shortDesc: 'Gebed & Rakaat quiz' },
      wudu_race: { title: 'Woedoe Race', emoji: '💧', shortDesc: 'Zet 6 stappen in volgorde' },
      deeds_tree: { title: 'Goede Daden Boom', emoji: '🌳', shortDesc: 'Laat bloemen bloeien' },
      memory_match: { title: 'Dhikr Memory', emoji: '🧩', shortDesc: 'Vind gelijke kaarten' },
      short_surah: { title: 'Maak Soera af', emoji: '📖', shortDesc: 'Korte soera uitdaging' },
      prophet_adventure: { title: 'Profeten Quest', emoji: '🌟', shortDesc: 'Raad de Profeet' },
    },
    prayerOrderPrompt: 'De houdingen staan door elkaar! Tik ze in volgorde van 1 tot 6:',
    prayerOrderHint: (n, label) => `Stap ${n}: Kies "${label}"`,
    wuduOrderPrompt: 'De Woedoe-stappen staan door elkaar! Tik ze van 1 tot 6:',
    dailyPrompt: 'Vink je gebed af en beantwoord de Rakaat-vraag voor extra sterren!',
    didYouPrayBtn: 'Ja, gebeden! ✅',
    prayedDoneBadge: 'Klaar! ✓',
    rakaatQuestion: (p) => `Super! Hoeveel Rakaat heeft ${p}?`,
    rakaatUnit: 'Rakaat',
    deedsPrompt: 'Kies de liefdevolle actie waar Allah blij van wordt:',
    treeTitle: 'Jouw Goede Daden Boom groeit met elke ster!',
    treeFlowersLabel: (c) => `${c} bloemen`,
    memoryPrompt: 'Draai twee gelijke kaarten om:',
    memoryMoves: (m) => `Zetten: ${m}`,
    nextCardBtn: 'Volgende →',
    levels: ['Kleine Knop', 'Woedoe Held', 'Gebedsster', 'Liefde Kampioen', 'Al-Zahid Kroon'],
    seasons: {
      ramadan: '🌙 Ramadan Mubarak! Verzamel extra sterren vandaag!',
      eid: '🎉 Eid Mubarak! Laten we feestvieren en spelen!',
      dhulHijjah: '🕋 Gezegende dagen van Dhul Hijjah!',
      friday: '🌙 Gezegende vrijdag! Speel en leer mee!',
      normal: '🌟 Welkom! Elk spel leert iets moois en geeft sterren!',
    },
  },
  de: {
    badge: 'Interaktive Islamische Kinderspiele',
    headline: 'Lass uns Spielen!',
    nameLabel: 'Name des Kindes',
    namePlaceholder: 'Name eingeben...',
    boy: 'Junge',
    girl: 'Mädchen',
    soundOn: 'Ton an',
    soundOff: 'Stumm',
    starsWord: 'Sterne',
    shuffleBtn: 'Mischen',
    playAgainBtn: 'Nochmal',
    games: {
      prayer_order: { title: 'Lass uns Beten!', emoji: '🕌', shortDesc: 'Ordne die Gebetshaltungen' },
      daily_prayers: { title: 'Hast du gebetet?', emoji: '☀️', shortDesc: 'Gebet & Rakaat-Quiz' },
      wudu_race: { title: 'Wudu-Rennen', emoji: '💧', shortDesc: 'Ordne alle 6 Schritte' },
      deeds_tree: { title: 'Baum guter Taten', emoji: '🌳', shortDesc: 'Lass Blumen blühen' },
      memory_match: { title: 'Dhikr Memory', emoji: '🧩', shortDesc: 'Finde Kartenpaare' },
      short_surah: { title: 'Sure ergänzen', emoji: '📖', shortDesc: 'Kurze Suren meistern' },
      prophet_adventure: { title: 'Propheten-Quiz', emoji: '🌟', shortDesc: 'Erkenne den Propheten' },
    },
    prayerOrderPrompt: 'Alles ist durcheinander! Tippe die Gebetsschritte von 1 bis 6:',
    prayerOrderHint: (n, label) => `Schritt ${n}: Wähle „${label}“`,
    wuduOrderPrompt: 'Die Wudu-Schritte sind gemischt! Tippe sie von 1 bis 6:',
    dailyPrompt: 'Hake dein Gebet ab und löse die Rakaat-Frage für Sterne!',
    didYouPrayBtn: 'Ja, gebetet! ✅',
    prayedDoneBadge: 'Super! ✓',
    rakaatQuestion: (p) => `Klasse! Wie viele Rakaat hat ${p}?`,
    rakaatUnit: 'Rakaat',
    deedsPrompt: 'Wähle die gute Tat, die Allah liebt:',
    treeTitle: 'Dein Baum blüht mit jedem Stern!',
    treeFlowersLabel: (c) => `${c} Blüten`,
    memoryPrompt: 'Decke zwei gleiche Karten auf:',
    memoryMoves: (m) => `Züge: ${m}`,
    nextCardBtn: 'Weiter →',
    levels: ['Kleine Knospe', 'Wudu-Held', 'Gebetsstern', 'Herzens-Champion', 'Al-Zahid Krone'],
    seasons: {
      ramadan: '🌙 Ramadan Mubarak! Sammle heute viele gute Taten!',
      eid: '🎉 Eid Mubarak! Lass uns feiern und spielen!',
      dhulHijjah: '🕋 Gesegnete Tage von Dhul-Hidscha!',
      friday: '🌙 Gesegneter Freitag! Viel Spaß beim Spielen!',
      normal: '🌟 Willkommen! Jedes Spiel macht Freude und bringt Sterne!',
    },
  },
  tr: {
    badge: 'Etkileşimli İslami Çocuk Oyunları',
    headline: 'Haydi Oynayalım!',
    nameLabel: 'Çocuğun Adı',
    namePlaceholder: 'Adını yaz...',
    boy: 'Erkek',
    girl: 'Kız',
    soundOn: 'Ses Açık',
    soundOff: 'Sessiz',
    starsWord: 'yıldız',
    shuffleBtn: 'Karıştır',
    playAgainBtn: 'Tekrar Oyna',
    games: {
      prayer_order: { title: 'Haydi Namaz!', emoji: '🕌', shortDesc: 'Namaz hareketlerini sırala' },
      daily_prayers: { title: 'Namaz Kıldın mı?', emoji: '☀️', shortDesc: 'Namaz & rekat yarışması' },
      wudu_race: { title: 'Abdest Yarışı', emoji: '💧', shortDesc: '6 abdest adımını sırala' },
      deeds_tree: { title: 'İyilik Ağacı', emoji: '🌳', shortDesc: 'İyilik yap, çiçek açsın' },
      memory_match: { title: 'Zikir Eşleştir', emoji: '🧩', shortDesc: 'Aynı kartları bul' },
      short_surah: { title: 'Sure Tamamla', emoji: '📖', shortDesc: 'Kısa sureler yarışması' },
      prophet_adventure: { title: 'Peygamberler', emoji: '🌟', shortDesc: 'Peygamberi tahmin et' },
    },
    prayerOrderPrompt: 'Hareketler karıştı! Namaz adımlarını 1’den 6’ya doğru sırayla seç:',
    prayerOrderHint: (n, label) => `Adım ${n}: «${label}» seç`,
    wuduOrderPrompt: 'Abdest adımları karıştı! 1’den 6’ya sırayla dokun:',
    dailyPrompt: 'Kıldığın namazı işaretle ve rekat sorusunu bilip yıldız kazan!',
    didYouPrayBtn: 'Evet kıldım! ✅',
    prayedDoneBadge: 'Harika! ✓',
    rakaatQuestion: (p) => `Aferin! ${p} namazı kaç rekattır?`,
    rakaatUnit: 'Rekat',
    deedsPrompt: 'Durumu dinle ve Allah’ın sevdiği güzel davranışı seç:',
    treeTitle: 'İyilik Ağacın her yıldızla çiçek açıyor!',
    treeFlowersLabel: (c) => `${c} çiçek açtı`,
    memoryPrompt: 'Aynı iki kartı bularak tüm çiftleri tamamla:',
    memoryMoves: (m) => `Hamle: ${m}`,
    nextCardBtn: 'Sonraki →',
    levels: ['Minik Filiz', 'Abdest Kahramanı', 'Namaz Yıldızı', 'Ahlak Şampiyonu', 'Ez-Zahid Tacı'],
    seasons: {
      ramadan: '🌙 Hayırlı Ramazanlar! Her iyilikle ağacın hızla büyüsün!',
      eid: '🎉 Bayramın Mübarek Olsun! Haydi oynayıp yıldız toplayalım!',
      dhulHijjah: '🕋 Mübarek Zilhicce günleri! Haydi iyilik toplayalım!',
      friday: '🌙 Hayırlı Cumalar! Peygamberimize ﷺ salavat getirelim!',
      normal: '🌟 Hoş geldin! Her oyun güzel şeyler öğretir ve yıldız kazandırır!',
    },
  },
  id: {
    badge: 'Permainan Islami Anak Interaktif',
    headline: 'Ayo Bermain!',
    nameLabel: 'Nama Anak',
    namePlaceholder: 'Tulis namamu...',
    boy: 'Laki-laki',
    girl: 'Perempuan',
    soundOn: 'Suara Aktif',
    soundOff: 'Senyap',
    starsWord: 'bintang',
    shuffleBtn: 'Acak Lagi',
    playAgainBtn: 'Main Lagi',
    games: {
      prayer_order: { title: 'Ayo Shalat!', emoji: '🕌', shortDesc: 'Urutkan gerakan shalat' },
      daily_prayers: { title: 'Sudah Shalat?', emoji: '☀️', shortDesc: 'Cek shalat & kuis rakaat' },
      wudu_race: { title: 'Lomba Wudhu', emoji: '💧', shortDesc: 'Urutkan 6 langkah wudhu' },
      deeds_tree: { title: 'Pohon Kebaikan', emoji: '🌳', shortDesc: 'Pilih amal baik & mekar' },
      memory_match: { title: 'Kartu Dzikir', emoji: '🧩', shortDesc: 'Cocokkan kartu sama' },
      short_surah: { title: 'Lengkapi Surah', emoji: '📖', shortDesc: 'Tantangan surah pendek' },
      prophet_adventure: { title: 'Tebak Nabi', emoji: '🌟', shortDesc: 'Kenali kisah para Nabi' },
    },
    prayerOrderPrompt: 'Gerakannya teracak! Ketuk urutan gerakan shalat dari 1 sampai 6:',
    prayerOrderHint: (n, label) => `Langkah ${n}: Pilih "${label}"`,
    wuduOrderPrompt: 'Langkah wudhu teracak! Ketuk urutan yang benar dari 1 sampai 6:',
    dailyPrompt: 'Centang shalatmu hari ini dan jawab kuis rakaat untuk bintang!',
    didYouPrayBtn: 'Ya, sudah! ✅',
    prayedDoneBadge: 'Hebat! ✓',
    rakaatQuestion: (p) => `Pintar! Berapa rakaat shalat ${p}?`,
    rakaatUnit: 'Rakaat',
    deedsPrompt: 'Pilih perilaku baik yang dicintai Allah:',
    treeTitle: 'Pohon Kebaikanmu mekar bersama setiap bintang!',
    treeFlowersLabel: (c) => `${c} bunga mekar`,
    memoryPrompt: 'Buka dua kartu yang sama untuk mencocokkan semua pasangan:',
    memoryMoves: (m) => `Langkah: ${m}`,
    nextCardBtn: 'Berikutnya →',
    levels: ['Tunas Kecil', 'Pahlawan Wudhu', 'Bintang Shalat', 'Juara Akhlak', 'Mahkota Al-Zahid'],
    seasons: {
      ramadan: '🌙 Ramadan Mubarak! Kumpulkan bintang pahala hari ini!',
      eid: '🎉 Selamat Hari Raya! Ayo bermain dan kumpulkan bintang!',
      dhulHijjah: '🕋 Hari-hari mulia Dzulhijjah! Ayo kumpulkan kebaikan!',
      friday: '🌙 Jumat Berkah! Jangan lupa shalawat kepada Nabi ﷺ!',
      normal: '🌟 Selamat datang! Setiap permainan seru dan memberi bintang!',
    },
  },
  it: {
    badge: 'Giochi Islamici Interattivi',
    headline: 'Giochiamo Insieme!',
    nameLabel: 'Nome del bambino',
    namePlaceholder: 'Scrivi il nome...',
    boy: 'Maschio',
    girl: 'Femmina',
    soundOn: 'Audio attivo',
    soundOff: 'Muto',
    starsWord: 'stelle',
    shuffleBtn: 'Mescola',
    playAgainBtn: 'Gioca ancora',
    games: {
      prayer_order: { title: 'Preghiamo!', emoji: '🕌', shortDesc: 'Ordina i gesti della preghiera' },
      daily_prayers: { title: 'Hai pregato?', emoji: '☀️', shortDesc: 'Diario e quiz Rakaat' },
      wudu_race: { title: 'Gara Wudu', emoji: '💧', shortDesc: 'Ordina i 6 passi' },
      deeds_tree: { title: 'Albero del Bene', emoji: '🌳', shortDesc: 'Scegli buone azioni' },
      memory_match: { title: 'Memory Dhikr', emoji: '🧩', shortDesc: 'Abbina le carte' },
      short_surah: { title: 'Completa Sura', emoji: '📖', shortDesc: 'Sfida delle sure brevi' },
      prophet_adventure: { title: 'Indovina Profeta', emoji: '🌟', shortDesc: 'Scopri il Profeta' },
    },
    prayerOrderPrompt: 'I gesti sono mescolati! Toccali in ordine da 1 a 6:',
    prayerOrderHint: (n, label) => `Passo ${n}: Scegli «${label}»`,
    wuduOrderPrompt: 'I passi del Wudu sono mescolati! Toccali da 1 a 6:',
    dailyPrompt: 'Segna la tua preghiera e rispondi al quiz delle Rakaat per vincere stelle!',
    didYouPrayBtn: 'Sì, ho pregato! ✅',
    prayedDoneBadge: 'Bravo! ✓',
    rakaatQuestion: (p) => `Fantastico! Quante Rakaat ha ${p}?`,
    rakaatUnit: 'Rakaat',
    deedsPrompt: 'Scegli il gesto gentile che piace ad Allah:',
    treeTitle: 'Il tuo Albero del Bene fiorisce con ogni stella!',
    treeFlowersLabel: (c) => `${c} fiori sbocciati`,
    memoryPrompt: 'Gira due carte uguali per trovare tutte le coppie:',
    memoryMoves: (m) => `Mosse: ${m}`,
    nextCardBtn: 'Avanti →',
    levels: ['Piccolo Germoglio', 'Eroe Wudu', 'Stella Salat', 'Campione Bontà', 'Corona Al-Zahid'],
    seasons: {
      ramadan: '🌙 Ramadan Mubarak! Raccogli tante stelle oggi!',
      eid: '🎉 Eid Mubarak! Festeggiamo e giochiamo insieme!',
      dhulHijjah: '🕋 Giorni benedetti di Dhul Hijjah!',
      friday: '🌙 Buon venerdì! Gioca e impara con gioia!',
      normal: '🌟 Benvenuto! Ogni gioco insegna con allegria e regala stelle!',
    },
  },
};

/* ============================================================================
 * 3. Custom Illustrated SVG Praying Kid Poses & Wudu Steps
 * ============================================================================ */

interface PrayerStepDef {
  order: number;
  id: 'takbir' | 'qiyam' | 'ruku' | 'itidal' | 'sujud' | 'tashahhud';
  ar: string;
  en: string;
  dhikrAr: string;
  dhikrEn: string;
}

const PRAYER_STEPS: PrayerStepDef[] = [
  { order: 1, id: 'takbir', ar: 'تكبيرة الإحرام', en: 'Takbir (Allahu Akbar)', dhikrAr: 'اللهُ أكبر', dhikrEn: 'Allahu Akbar' },
  { order: 2, id: 'qiyam', ar: 'قراءة الفاتحة', en: 'Standing & Al-Fatihah', dhikrAr: 'الحمدُ لله رب العالمين', dhikrEn: 'Al-Fatihah' },
  { order: 3, id: 'ruku', ar: 'الركوع', en: 'Bowing (Ruku)', dhikrAr: 'سبحان ربي العظيم', dhikrEn: 'Subhana Rabbiyal-Azim' },
  { order: 4, id: 'itidal', ar: 'الاعتدال من الركوع', en: 'Rising Upright', dhikrAr: 'سمع الله لمن حمده', dhikrEn: 'Sami’Allahu liman hamidah' },
  { order: 5, id: 'sujud', ar: 'السجود', en: 'Prostration (Sujud)', dhikrAr: 'سبحان ربي الأعلى', dhikrEn: 'Subhana Rabbiyal-A’la' },
  { order: 6, id: 'tashahhud', ar: 'التشهد والسلام', en: 'Sitting & Salam', dhikrAr: 'السلام عليكم ورحمة الله', dhikrEn: 'Assalamu Alaykum' },
];

const PrayerPoseIllustration: React.FC<{ pose: PrayerStepDef['id']; gender: KidGender }> = ({ pose, gender }) => {
  const robe = gender === 'girl' ? '#c87d98' : '#1b5e63';
  const headCover = gender === 'girl' ? '#e7b5c7' : '#d8b56c';
  const skin = '#f5cfa8';
  const mat = '#c9a24b';

  return (
    <svg viewBox="0 0 120 100" className="w-20 h-16 mx-auto" aria-hidden="true">
      {/* Prayer Rug */}
      <rect x="14" y="84" width="92" height="10" rx="5" fill={mat} opacity="0.9" />
      <rect x="20" y="87" width="80" height="4" rx="2" fill="#0f3d42" opacity="0.35" />

      {pose === 'takbir' && (
        <g>
          {/* Standing body */}
          <rect x="49" y="38" width="22" height="36" rx="10" fill={robe} />
          {/* Feet */}
          <rect x="50" y="74" width="8" height="11" rx="3" fill="#2c3e50" />
          <rect x="62" y="74" width="8" height="11" rx="3" fill="#2c3e50" />
          {/* Raised arms (Takbir) */}
          <path d="M49 44 Q33 42 34 26" stroke={robe} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M71 44 Q87 42 86 26" stroke={robe} strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="34" cy="24" r="4.5" fill={skin} />
          <circle cx="86" cy="24" r="4.5" fill={skin} />
          {/* Head */}
          <circle cx="60" cy="24" r="12" fill={skin} />
          {gender === 'girl' ? (
            <path d="M47 26 Q47 10 60 10 Q73 10 73 26 Q73 36 69 39 L51 39 Q47 36 47 26 Z" fill={headCover} opacity="0.95" />
          ) : (
            <path d="M49 20 Q60 10 71 20 Z" fill={headCover} />
          )}
          <circle cx="60" cy="25" r="8.5" fill={skin} />
          <circle cx="57" cy="24" r="1.4" fill="#1f2937" />
          <circle cx="63" cy="24" r="1.4" fill="#1f2937" />
          <path d="M57 29 Q60 32 63 29" stroke="#9c5a40" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )}

      {pose === 'qiyam' && (
        <g>
          <rect x="49" y="38" width="22" height="36" rx="10" fill={robe} />
          <rect x="50" y="74" width="8" height="11" rx="3" fill="#2c3e50" />
          <rect x="62" y="74" width="8" height="11" rx="3" fill="#2c3e50" />
          {/* Folded arms on chest */}
          <path d="M49 45 Q42 54 58 53" stroke={robe} strokeWidth="6.5" strokeLinecap="round" fill="none" />
          <path d="M71 45 Q78 54 62 53" stroke={robe} strokeWidth="6.5" strokeLinecap="round" fill="none" />
          <circle cx="60" cy="53" r="4.5" fill={skin} />
          <circle cx="60" cy="24" r="12" fill={skin} />
          {gender === 'girl' ? (
            <path d="M47 26 Q47 10 60 10 Q73 10 73 26 Q73 36 69 39 L51 39 Q47 36 47 26 Z" fill={headCover} />
          ) : (
            <path d="M49 20 Q60 10 71 20 Z" fill={headCover} />
          )}
          <circle cx="60" cy="25" r="8.5" fill={skin} />
          <circle cx="57" cy="24" r="1.4" fill="#1f2937" />
          <circle cx="63" cy="24" r="1.4" fill="#1f2937" />
          <path d="M57 29 Q60 31.5 63 29" stroke="#9c5a40" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )}

      {pose === 'ruku' && (
        <g>
          {/* Legs vertical */}
          <rect x="68" y="50" width="12" height="34" rx="5" fill={robe} />
          {/* Back horizontal bowing */}
          <rect x="38" y="38" width="42" height="17" rx="8" fill={robe} />
          {/* Arms reaching down to knees */}
          <path d="M48 50 L68 65" stroke={robe} strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="69" cy="65" r="4" fill={skin} />
          {/* Head forward */}
          <circle cx="32" cy="46" r="11" fill={skin} />
          {gender === 'girl' ? (
            <path d="M22 40 Q32 31 42 41 L42 54 Q30 57 22 49 Z" fill={headCover} />
          ) : (
            <path d="M24 39 Q32 32 40 40 Z" fill={headCover} />
          )}
          <circle cx="30" cy="47" r="7.5" fill={skin} />
          <circle cx="27" cy="47" r="1.3" fill="#1f2937" />
        </g>
      )}

      {pose === 'itidal' && (
        <g>
          {/* Standing upright, arms at sides, glowing halo rays */}
          <line x1="60" y1="3" x2="60" y2="9" stroke="#d8b56c" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="42" y1="9" x2="46" y2="13" stroke="#d8b56c" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="78" y1="9" x2="74" y2="13" stroke="#d8b56c" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="49" y="38" width="22" height="36" rx="10" fill={robe} />
          <rect x="50" y="74" width="8" height="11" rx="3" fill="#2c3e50" />
          <rect x="62" y="74" width="8" height="11" rx="3" fill="#2c3e50" />
          <path d="M48 44 L43 66" stroke={robe} strokeWidth="6" strokeLinecap="round" />
          <path d="M72 44 L77 66" stroke={robe} strokeWidth="6" strokeLinecap="round" />
          <circle cx="60" cy="24" r="12" fill={skin} />
          {gender === 'girl' ? (
            <path d="M47 26 Q47 10 60 10 Q73 10 73 26 Q73 36 69 39 L51 39 Q47 36 47 26 Z" fill={headCover} />
          ) : (
            <path d="M49 20 Q60 10 71 20 Z" fill={headCover} />
          )}
          <circle cx="60" cy="25" r="8.5" fill={skin} />
          <circle cx="57" cy="24" r="1.4" fill="#1f2937" />
          <circle cx="63" cy="24" r="1.4" fill="#1f2937" />
          <path d="M56 28.5 Q60 32 64 28.5" stroke="#9c5a40" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )}

      {pose === 'sujud' && (
        <g>
          {/* Prostrating silhouette */}
          <path d="M84 82 L68 58 Q56 50 42 66 L36 78 L84 82 Z" fill={robe} />
          {/* Hands on mat */}
          <circle cx="34" cy="80" r="4.5" fill={skin} />
          {/* Head touching rug */}
          <circle cx="30" cy="72" r="10.5" fill={skin} />
          {gender === 'girl' ? (
            <path d="M23 64 Q34 58 41 69 L37 80 Q28 79 23 70 Z" fill={headCover} />
          ) : (
            <path d="M24 64 Q33 59 40 68 Z" fill={headCover} />
          )}
        </g>
      )}

      {pose === 'tashahhud' && (
        <g>
          {/* Sitting legs */}
          <ellipse cx="60" cy="79" rx="22" ry="7" fill={robe} />
          {/* Torso */}
          <rect x="48" y="45" width="24" height="32" rx="10" fill={robe} />
          {/* Right hand raised gently for Tashahhud / Salam sparkle */}
          <path d="M49 54 Q40 66 49 71" stroke={robe} strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M71 54 Q80 65 70 70" stroke={robe} strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="49" cy="71" r="4" fill={skin} />
          <circle cx="70" cy="70" r="4" fill={skin} />
          {/* Head */}
          <circle cx="60" cy="31" r="12" fill={skin} />
          {gender === 'girl' ? (
            <path d="M47 33 Q47 17 60 17 Q73 17 73 33 Q73 43 69 46 L51 46 Q47 43 47 33 Z" fill={headCover} />
          ) : (
            <path d="M49 27 Q60 17 71 27 Z" fill={headCover} />
          )}
          <circle cx="60" cy="32" r="8.5" fill={skin} />
          <circle cx="57" cy="31" r="1.4" fill="#1f2937" />
          <circle cx="63" cy="31" r="1.4" fill="#1f2937" />
          <path d="M56 35.5 Q60 39 64 35.5" stroke="#9c5a40" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Peace sparkle */}
          <text x="86" y="34" fontSize="14">🌙 </text>
        </g>
      )}
    </svg>
  );
};

interface WuduStepDef {
  order: number;
  id: string;
  emoji: string;
  ar: string;
  en: string;
}

const WUDU_STEPS: WuduStepDef[] = [
  { order: 1, id: 'niyyah', emoji: '💛', ar: 'النية وبسم الله', en: 'Intention & Bismillah' },
  { order: 2, id: 'hands_mouth', emoji: '🤲', ar: 'غسل الكفين والمضمضة والاستنشاق', en: 'Hands, Mouth & Nose' },
  { order: 3, id: 'face', emoji: '😊', ar: 'غسل الوجه ٣ مرات', en: 'Wash Face (3×)' },
  { order: 4, id: 'arms', emoji: '💪', ar: 'غسل اليدين للمرفقين', en: 'Wash Arms to Elbows' },
  { order: 5, id: 'head', emoji: '💧', ar: 'مسح الرأس والأذنين', en: 'Wipe Head & Ears' },
  { order: 6, id: 'feet', emoji: '🦶', ar: 'غسل الرجلين للكعبين', en: 'Wash Feet to Ankles' },
];

interface DailyPrayerDef {
  id: string;
  emoji: string;
  ar: string;
  en: string;
  rakaat: number;
  options: number[];
}

const DAILY_PRAYERS: DailyPrayerDef[] = [
  { id: 'fajr', emoji: '🌅', ar: 'الفجر', en: 'Fajr', rakaat: 2, options: [2, 3, 4] },
  { id: 'dhuhr', emoji: '☀️', ar: 'الظهر', en: 'Dhuhr', rakaat: 4, options: [2, 3, 4] },
  { id: 'asr', emoji: '🌤️', ar: 'العصر', en: 'Asr', rakaat: 4, options: [2, 3, 4] },
  { id: 'maghrib', emoji: '🌇', ar: 'المغرب', en: 'Maghrib', rakaat: 3, options: [2, 3, 4] },
  { id: 'isha', emoji: '🌙', ar: 'العشاء', en: 'Isha', rakaat: 4, options: [2, 3, 4] },
];

interface GoodDeedScenario {
  id: string;
  emoji: string;
  season?: 'ramadan';
  questionAr: string;
  questionEn: string;
  goodAr: string;
  goodEn: string;
  wrongAr: string;
  wrongEn: string;
  praiseAr: string;
  praiseEn: string;
}

const GOOD_DEED_SCENARIOS: GoodDeedScenario[] = [
  {
    id: 'bismillah',
    emoji: '🍲',
    questionAr: 'ماما حضّرت الأكل اللذيذ وهنبدأ ناكل، نعمل إيه الأول؟',
    questionEn: 'Mom prepared yummy food and it is time to eat. What do we say first?',
    goodAr: 'نقول «بسم الله» وناكل باليمين',
    goodEn: 'Say "Bismillah" and eat with the right hand',
    wrongAr: 'ناكل بسرعة من غير ما نقول حاجة',
    wrongEn: 'Eat quickly without saying anything',
    praiseAr: 'شاطر جداً! النبي ﷺ علّمنا نقول بسم الله وناكل بيميننا!',
    praiseEn: 'Awesome! The Prophet ﷺ taught us to say Bismillah!',
  },
  {
    id: 'share_toy',
    emoji: '🧸',
    questionAr: 'أخوك الصغير أو صاحبك عايز يلعب بلعبتك الجميلة، تعمل إيه؟',
    questionEn: 'Your little sibling or friend wants to play with your toy. What do you do?',
    goodAr: 'أشاركه اللعب بابتسامة حلوة',
    goodEn: 'Share the toy with a warm smile',
    wrongAr: 'أخبّي اللعبة وأقوله لأ',
    wrongEn: 'Hide the toy and say no',
    praiseAr: 'قلب أبيض وجميل! المشاركة بتجيب حب ربنا وحب الناس!',
    praiseEn: 'What a generous heart! Sharing brings Allah’s love!',
  },
  {
    id: 'help_parents',
    emoji: '💛',
    questionAr: 'بابا أو ماما تعبانين وطلبوا منك تجيب كوباية ميّه، تعمل إيه؟',
    questionEn: 'Mom or Dad is tired and asks you for a glass of water. What do you do?',
    goodAr: 'أقوم بسرعة بفرحة وأقول حاضر',
    goodEn: 'Jump up happily and say "Of course!"',
    wrongAr: 'أقول بعدين أنا مشغول بلعب',
    wrongEn: 'Say "later, I am busy playing"',
    praiseAr: 'أحلى برّ بالوالدين! رضا ربنا في رضا الوالدين!',
    praiseEn: 'Beautiful kindness to parents! Allah loves that so much!',
  },
  {
    id: 'sneeze',
    emoji: '🤧',
    questionAr: 'عطست فجأة وأنت قاعد مع أصحابك، إيه الذكر الجميل اللي بنقوله؟',
    questionEn: 'You just sneezed! What lovely Dhikr do we say right away?',
    goodAr: 'أقول «الحمد لله»',
    goodEn: 'Say "Alhamdulillah"',
    wrongAr: 'أسكت وما أقولش حاجة',
    wrongEn: 'Stay silent and say nothing',
    praiseAr: 'ممتاز! واللي يسمعك يقولك يرحمك الله!',
    praiseEn: 'Wonderful! And your friends say YarhamukAllah!',
  },
  {
    id: 'cat_kindness',
    emoji: '🐱',
    questionAr: 'شفت قطة صغيرة عطشانة قدام البيت في يوم حرّ، تعمل إيه؟',
    questionEn: 'You see a thirsty little kitten outside on a hot day. What do you do?',
    goodAr: 'أحطلها طبق ميّه نضيفة برحمة',
    goodEn: 'Give her a bowl of fresh water kindly',
    wrongAr: 'أخوّفها وأجري وراها',
    wrongEn: 'Scare her away',
    praiseAr: 'رحمة عظيمة! في كل كبد رطبة أجر وحسنات كتير!',
    praiseEn: 'So merciful! Kindness to animals earns huge rewards!',
  },
  {
    id: 'ramadan_iftar',
    emoji: '🌙',
    season: 'ramadan',
    questionAr: 'المغرب قرب يأذّن في رمضان أو في يوم صيام، إيه أجمل حاجة نعملها؟',
    questionEn: 'Sunset is near for Iftar! What is the sweetest thing to do?',
    goodAr: 'أساعد في تجهيز السفرة وأدعي ربنا',
    goodEn: 'Help set the table and make a sweet Dua',
    wrongAr: 'أقعد أشتكي إني جعان وبس',
    wrongEn: 'Just sit and complain',
    praiseAr: 'يا سلام عليك! دعوة الصائم عند فطره مستجابة!',
    praiseEn: 'MashAllah! Helping at Iftar and making Dua is so blessed!',
  },
];

interface MemoryPairDef {
  pairId: string;
  emoji: string;
  ar: string;
  en: string;
}

const MEMORY_PAIRS: MemoryPairDef[] = [
  { pairId: 'salah', emoji: '🕌', ar: 'الصلاة', en: 'Salah' },
  { pairId: 'quran', emoji: '📖', ar: 'القرآن', en: 'Quran' },
  { pairId: 'dua', emoji: '🤲', ar: 'الدعاء', en: 'Dua' },
  { pairId: 'parents', emoji: '💛', ar: 'برّ الوالدين', en: 'Parents' },
  { pairId: 'ramadan', emoji: '🌙', ar: 'رمضان', en: 'Ramadan' },
  { pairId: 'truth', emoji: '⭐', ar: 'الصدق', en: 'Honesty' },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it's not already in exact sorted order when possible
  if (arr.length > 2 && arr.every((x, idx) => x === items[idx])) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

/* ============================================================================
 * 4. Good Deeds Blooming Tree SVG
 * ============================================================================ */

const GoodDeedsTreeSVG: React.FC<{ flowers: number }> = ({ flowers }) => {
  const spots = [
    { cx: 110, cy: 52, fill: '#f59e0b' },
    { cx: 78, cy: 74, fill: '#ec4899' },
    { cx: 142, cy: 76, fill: '#38bdf8' },
    { cx: 95, cy: 96, fill: '#facc15' },
    { cx: 128, cy: 98, fill: '#fb7185' },
    { cx: 66, cy: 102, fill: '#a78bfa' },
    { cx: 154, cy: 104, fill: '#34d399' },
    { cx: 110, cy: 76, fill: '#fde047' },
    { cx: 84, cy: 56, fill: '#f472b6' },
    { cx: 136, cy: 56, fill: '#fbbf24' },
    { cx: 110, cy: 112, fill: '#60a5fa' },
    { cx: 92, cy: 38, fill: '#f97316' },
  ];
  const visibleCount = Math.min(spots.length, Math.max(1, flowers));

  return (
    <svg viewBox="0 0 220 185" className="w-full max-w-[240px] mx-auto" aria-hidden="true">
      {/* Ground */}
      <ellipse cx="110" cy="172" rx="88" ry="11" fill="#10b981" opacity="0.22" />
      {/* Trunk */}
      <path d="M100 170 Q103 135 101 112 L119 112 Q117 135 121 170 Z" fill="#8b5a2b" />
      {/* Branches */}
      <path d="M106 122 Q86 112 76 102" stroke="#8b5a2b" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M114 122 Q134 112 146 102" stroke="#8b5a2b" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Lush Canopy */}
      <circle cx="110" cy="76" r="46" fill="#059669" />
      <circle cx="76" cy="92" r="32" fill="#10b981" />
      <circle cx="144" cy="92" r="32" fill="#10b981" />
      <circle cx="110" cy="52" r="30" fill="#34d399" opacity="0.85" />
      {/* Blooming Flowers */}
      {spots.slice(0, visibleCount).map((s, idx) => (
        <g key={idx}>
          <circle cx={s.cx} cy={s.cy} r="7.5" fill={s.fill} />
          <circle cx={s.cx} cy={s.cy} r="3" fill="#ffffff" />
        </g>
      ))}
    </svg>
  );
};

/* ============================================================================
 * 5. Main Interactive Kids Arcade Component («يلا نلعب»)
 * ============================================================================ */

interface YallaNalabArcadeProps {
  onStarsChange?: (arcadeStars: number) => void;
}

export const YallaNalabArcade: React.FC<YallaNalabArcadeProps> = ({ onStarsChange }) => {
  const { lang, locale, navigate } = useApp();
  const { profile, user } = useAuth();
  const isAr = lang === 'ar';
  const copy = ARCADE_COPY[locale] || ARCADE_COPY.en;

  const defaultName = useMemo(() => {
    const first = (profile?.displayName || user?.displayName || '').trim().split(/\s+/)[0];
    return first || (isAr ? 'يا بطل' : 'Hero');
  }, [profile?.displayName, user?.displayName, isAr]);

  const [state, setState] = useState<KidsArcadeState>(() => loadKidsArcadeState(defaultName));
  const [kidsProgress, setKidsProgress] = useState<KidsGameProgressState>(() => loadKidsGameProgress());
  const [activeGame, setActiveGame] = useState<ArcadeGameId | null>(null);
  const [ageFilter, setAgeFilter] = useState<KidsAgeBucket>('all');
  const [showBadgesWall, setShowBadgesWall] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [celebrationBanner, setCelebrationBanner] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const confettiTimerRef = useRef<number | null>(null);

  // Live Hijri Season Awareness
  const hijriSeasonText = useMemo(() => {
    const info = getHijriDateInfo(new Date());
    if (info.month === 9) return copy.seasons.ramadan;
    if ((info.month === 10 && info.day <= 4) || (info.month === 12 && info.day >= 10 && info.day <= 13)) {
      return copy.seasons.eid;
    }
    if (info.month === 12 && info.day <= 9) return copy.seasons.dhulHijjah;
    if (new Date().getDay() === 5) return copy.seasons.friday;
    return copy.seasons.normal;
  }, [copy.seasons]);

  // Persist state offline
  useEffect(() => {
    try {
      localStorage.setItem(KIDS_ARCADE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
    onStarsChange?.(state.stars);
  }, [state, onStarsChange]);

  useEffect(() => {
    return () => {
      if (confettiTimerRef.current) window.clearTimeout(confettiTimerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const displayName = state.childName.trim() || (isAr ? (state.gender === 'girl' ? 'أميرة' : 'بطل') : 'Hero');

  const buildPraisePhrase = useCallback(
    (customContextAr?: string, customContextEn?: string): string => {
      if (isAr) {
        if (state.gender === 'girl') {
          return customContextAr
            ? `برافو يا ${displayName} يا شطورة! ${customContextAr} أنتِ عسل وقمر!`
            : `برافو يا ${displayName} يا شطورة! أنتِ عسل وقمر أوي!`;
        }
        return customContextAr
          ? `برافو يا ${displayName} يا بطل! ${customContextAr} أنت عسل وشاطر!`
          : `برافو يا ${displayName} يا بطل! أنت عسل وشاطر أوي!`;
      }
      const title = state.gender === 'girl' ? 'superstar' : 'champion';
      return customContextEn
        ? `Bravo ${displayName}, you ${title}! ${customContextEn}`
        : `Bravo ${displayName}, you amazing ${title}! You did it!`;
    },
    [displayName, isAr, state.gender]
  );

  const triggerCelebration = useCallback(
    (message: string, addStars: number, countWin = false, classicGameId?: string) => {
      let finalMessage = message;
      if (countWin && classicGameId) {
        const res = recordKidsStageWin({
          gameId: classicGameId,
          stage: 1,
          stars: 3,
          xpEarned: addStars * 8,
          coinsEarned: addStars * 5,
        });
        setKidsProgress(res.nextState);
        if (res.leveledUp) {
          finalMessage = isAr
            ? `${message} 🎉 ارتقيت للمستوى ${res.newLevel.level}: ${res.newLevel.titleAr}!`
            : `${message} 🎉 Level Up to Lv.${res.newLevel.level}: ${res.newLevel.titleEn}!`;
        }
      }

      setCelebrationBanner(finalMessage);
      setShowConfetti(true);
      if (confettiTimerRef.current) window.clearTimeout(confettiTimerRef.current);
      confettiTimerRef.current = window.setTimeout(() => setShowConfetti(false), 3200);

      if (state.soundEnabled) {
        playApplauseAndFanfare();
        window.setTimeout(() => speakWarmVoice(finalMessage, locale, true), 260);
      }
      setState((prev) => ({
        ...prev,
        stars: prev.stars + addStars,
        gamesWon: prev.gamesWon + (countWin ? 1 : 0),
      }));
    },
    [isAr, locale, state.soundEnabled]
  );

  const handleNewGameStageWin = useCallback(
    (params: {
      gameId: string;
      stage: KidsGameStage;
      stars: 1 | 2 | 3;
      xpEarned: number;
      coinsEarned?: number;
      message: string;
    }) => {
      const res = recordKidsStageWin({
        gameId: params.gameId,
        stage: params.stage,
        stars: params.stars,
        xpEarned: params.xpEarned,
        coinsEarned: params.coinsEarned,
      });
      setKidsProgress(res.nextState);

      const extras: string[] = [];
      if (res.unlockedNextStage) {
        extras.push(
          isAr
            ? `🔓 فتحت المرحلة ${res.unlockedNextStage}!`
            : `🔓 Unlocked Stage ${res.unlockedNextStage}!`
        );
      }
      if (res.leveledUp) {
        extras.push(
          isAr
            ? `⬆️ مستوى جديد: ${res.newLevel.emoji} ${res.newLevel.titleAr}!`
            : `⬆️ Level Up: ${res.newLevel.emoji} ${res.newLevel.titleEn}!`
        );
      }
      if (res.newlyUnlockedBadges.length > 0) {
        const b = res.newlyUnlockedBadges[0];
        extras.push(isAr ? `🏅 وسام جديد: ${b.emoji} ${b.titleAr}!` : `🏅 New Badge: ${b.emoji} ${b.titleEn}!`);
      }

      const fullMsg = extras.length > 0 ? `${params.message} ${extras.join(' ')}` : params.message;
      triggerCelebration(fullMsg, params.stars * 2, true);
    },
    [isAr, triggerCelebration]
  );

  /* ------------------ Game 1: Prayer Order («يلا نصلي!») ------------------ */
  const [shuffledPrayer, setShuffledPrayer] = useState<PrayerStepDef[]>(() => shuffleArray(PRAYER_STEPS));
  const [prayerProgress, setPrayerProgress] = useState<number>(0); // 0..6 completed
  const [wrongPrayerId, setWrongPrayerId] = useState<string | null>(null);

  const resetPrayerGame = () => {
    setShuffledPrayer(shuffleArray(PRAYER_STEPS));
    setPrayerProgress(0);
    setWrongPrayerId(null);
    setCelebrationBanner(null);
  };

  const handleTapPrayerPose = (step: PrayerStepDef) => {
    const expectedOrder = prayerProgress + 1;
    if (step.order === expectedOrder) {
      const nextProgress = expectedOrder;
      setPrayerProgress(nextProgress);
      setWrongPrayerId(null);
      if (nextProgress === PRAYER_STEPS.length) {
        triggerCelebration(
          buildPraisePhrase('رتّبت الصلاة كلها صح 100%!', 'You ordered all 6 prayer poses perfectly!'),
          5,
          true,
          'prayer_order'
        );
      } else if (state.soundEnabled) {
        playHappyPop();
        speakWarmVoice(isAr ? step.ar : step.en, locale, true);
      }
    } else {
      setWrongPrayerId(step.id);
      if (state.soundEnabled) {
        playGentleTryAgain();
        const needed = PRAYER_STEPS[prayerProgress];
        const hint = isAr
          ? `قربت يا ${displayName}! اختار ${needed.ar}`
          : `Almost, ${displayName}! Look for ${needed.en}`;
        speakWarmVoice(hint, locale, true);
      }
      window.setTimeout(() => setWrongPrayerId(null), 650);
    }
  };

  /* ------------------ Game 2: Daily Prayers + Rakaat Quiz ------------------ */
  const [activeRakaatPrayerId, setActiveRakaatPrayerId] = useState<string | null>(null);
  const [wrongRakaatNum, setWrongRakaatNum] = useState<number | null>(null);

  const handleAskPrayerVoice = (prayer: DailyPrayerDef) => {
    const q = isAr
      ? `صليت ${prayer.ar} النهاردة يا ${displayName}؟`
      : `Did you pray ${prayer.en} today, ${displayName}?`;
    speakWarmVoice(q, locale, state.soundEnabled);
  };

  const handleConfirmPrayed = (prayer: DailyPrayerDef) => {
    const alreadyLogged = state.prayersDone.includes(prayer.id);
    if (!alreadyLogged) {
      setState((prev) => ({
        ...prev,
        prayersDone: [...prev.prayersDone, prayer.id],
        stars: prev.stars + 2,
      }));
    }
    setActiveRakaatPrayerId(prayer.id);
    setWrongRakaatNum(null);
    if (state.soundEnabled) {
      playHappyPop();
      const followUp = isAr
        ? `${state.gender === 'girl' ? 'شطورة يا' : 'شاطر يا'} ${displayName}! طب ${copy.rakaatQuestion(prayer.ar)}`
        : `Awesome ${displayName}! ${copy.rakaatQuestion(prayer.en)}`;
      speakWarmVoice(followUp, locale, true);
    }
  };

  const handlePickRakaat = (prayer: DailyPrayerDef, picked: number) => {
    if (picked === prayer.rakaat) {
      const alreadyQuiz = state.rakaatDone.includes(prayer.id);
      if (!alreadyQuiz) {
        setState((prev) => ({
          ...prev,
          rakaatDone: [...prev.rakaatDone, prayer.id],
        }));
      }
      setActiveRakaatPrayerId(null);
      triggerCelebration(
        buildPraisePhrase(
          `فعلاً صلاة ${prayer.ar} ${prayer.rakaat} ركعات!`,
          `Yes! ${prayer.en} has ${prayer.rakaat} Rakaat!`
        ),
        alreadyQuiz ? 1 : 3,
        !alreadyQuiz
      );
    } else {
      setWrongRakaatNum(picked);
      if (state.soundEnabled) {
        playGentleTryAgain();
        speakWarmVoice(
          isAr ? `فكّر تاني يا ${displayName}، هتلاقيها!` : `Try another number, ${displayName}!`,
          locale,
          true
        );
      }
      window.setTimeout(() => setWrongRakaatNum(null), 650);
    }
  };

  /* ------------------ Game 3: Wudu Race («سباق الوضوء») ------------------ */
  const [shuffledWudu, setShuffledWudu] = useState<WuduStepDef[]>(() => shuffleArray(WUDU_STEPS));
  const [wuduProgress, setWuduProgress] = useState<number>(0);
  const [wrongWuduId, setWrongWuduId] = useState<string | null>(null);

  const resetWuduGame = () => {
    setShuffledWudu(shuffleArray(WUDU_STEPS));
    setWuduProgress(0);
    setWrongWuduId(null);
    setCelebrationBanner(null);
  };

  const handleTapWuduStep = (step: WuduStepDef) => {
    const expected = wuduProgress + 1;
    if (step.order === expected) {
      setWuduProgress(expected);
      setWrongWuduId(null);
      if (expected === WUDU_STEPS.length) {
        triggerCelebration(
          buildPraisePhrase('وضوؤك صح ١٠٠٪ ونضيف وجميل!', 'You completed all 6 Wudu steps in order!'),
          5,
          true,
          'wudu_race'
        );
      } else if (state.soundEnabled) {
        playHappyPop();
        speakWarmVoice(isAr ? step.ar : step.en, locale, true);
      }
    } else {
      setWrongWuduId(step.id);
      if (state.soundEnabled) {
        playGentleTryAgain();
        const needed = WUDU_STEPS[wuduProgress];
        speakWarmVoice(isAr ? `اختار ${needed.ar}` : `Tap ${needed.en}`, locale, true);
      }
      window.setTimeout(() => setWrongWuduId(null), 650);
    }
  };

  /* ------------------ Game 4: Good Deeds Tree («شجرة الحسنات») ------------------ */
  const [deedIdx, setDeedIdx] = useState<number>(0);
  const [deedAnswered, setDeedAnswered] = useState<'good' | 'wrong' | null>(null);
  const [goodFirstOrder, setGoodFirstOrder] = useState<boolean>(true);
  const activeDeed = GOOD_DEED_SCENARIOS[deedIdx % GOOD_DEED_SCENARIOS.length];

  const handleAnswerDeed = (isGoodChoice: boolean) => {
    if (isGoodChoice) {
      setDeedAnswered('good');
      triggerCelebration(
        buildPraisePhrase(activeDeed.praiseAr, activeDeed.praiseEn),
        2,
        false
      );
    } else {
      setDeedAnswered('wrong');
      if (state.soundEnabled) {
        playGentleTryAgain();
        speakWarmVoice(
          isAr ? `لا يا ${displayName}، جرّب التصرّف الجميل التاني!` : `Oops ${displayName}, try the kinder choice!`,
          locale,
          true
        );
      }
    }
  };

  const handleNextDeed = () => {
    setDeedIdx((i) => (i + 1) % GOOD_DEED_SCENARIOS.length);
    setDeedAnswered(null);
    setGoodFirstOrder(Math.random() > 0.5);
    setCelebrationBanner(null);
  };

  /* ------------------ Game 5: Memory Match («بطاقات الذكر») ------------------ */
  interface MemoryCard {
    uid: string;
    pairId: string;
    emoji: string;
    ar: string;
    en: string;
  }

  const buildDeck = useCallback((): MemoryCard[] => {
    const raw: MemoryCard[] = [];
    MEMORY_PAIRS.forEach((p) => {
      raw.push({ uid: `${p.pairId}-a`, ...p });
      raw.push({ uid: `${p.pairId}-b`, ...p });
    });
    return shuffleArray(raw);
  }, []);

  const [deck, setDeck] = useState<MemoryCard[]>(() => buildDeck());
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [memoryMoves, setMemoryMoves] = useState<number>(0);
  const [memoryLocked, setMemoryLocked] = useState<boolean>(false);

  const resetMemoryGame = () => {
    setDeck(buildDeck());
    setFlippedUids([]);
    setMatchedPairs([]);
    setMemoryMoves(0);
    setMemoryLocked(false);
    setCelebrationBanner(null);
  };

  const handleFlipCard = (card: MemoryCard) => {
    if (memoryLocked || flippedUids.includes(card.uid) || matchedPairs.includes(card.pairId)) return;
    if (state.soundEnabled) playHappyPop();
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === card.pairId) {
        const nextMatched = [...matchedPairs, card.pairId];
        setMatchedPairs(nextMatched);
        setFlippedUids([]);
        if (nextMatched.length === MEMORY_PAIRS.length) {
          triggerCelebration(
            buildPraisePhrase('ذاكرتك قوية أوي! لقيت كل بطاقات الذكر!', 'Amazing memory! You matched every pair!'),
            4,
            true
          );
        } else if (state.soundEnabled) {
          speakWarmVoice(isAr ? card.ar : card.en, locale, true);
        }
      } else {
        setMemoryLocked(true);
        window.setTimeout(() => {
          setFlippedUids([]);
          setMemoryLocked(false);
        }, 720);
      }
    }
  };

  // Unified 10-Level XP Calculation
  const levelInfo = useMemo(() => getKidsLevelInfo(kidsProgress.xp + state.stars * 6), [kidsProgress.xp, state.stars]);
  const currentLevelName = isAr ? levelInfo.titleAr : levelInfo.titleEn;
  const totalStageStars = useMemo(() => getTotalStageStars(kidsProgress), [kidsProgress]);
  const treeFlowerCount = Math.min(12, Math.max(1, Math.floor(state.stars / 2) + 1));

  const filteredCatalog = useMemo(() => {
    if (ageFilter === 'all') return ARCADE_CATALOG;
    return ARCADE_CATALOG.filter((g) => g.ageBucket === ageFilter);
  }, [ageFilter]);

  const activeCatalogItem = useMemo(
    () => ARCADE_CATALOG.find((g) => g.id === activeGame) || null,
    [activeGame]
  );

  return (
    <div className="space-y-4">
      {/* Live Seasonal Celebration + Kid Profile + 10-Level XP & Achievements Strip */}
      <div className="rounded-2xl border border-[var(--zahed-gold)]/45 bg-gradient-to-br from-[var(--zahed-petrol)] to-[#0d353b] text-white p-4 sm:p-5 space-y-4 relative overflow-hidden">
        {/* Animated Confetti Overlay on Win */}
        {showConfetti && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
            {['🌟', '🎉', '🌙 ', '💛', '🎊', '⭐', '🌸', '🕌'].map((icon, idx) => (
              <span
                key={idx}
                className="absolute text-2xl animate-bounce"
                style={{
                  top: `${8 + (idx % 3) * 24}%`,
                  left: `${6 + idx * 12}%`,
                  animationDelay: `${idx * 90}ms`,
                }}
              >
                {icon}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 relative z-20">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-gold)]">
              <Gamepad2 className="w-4 h-4" />
              <span>{copy.badge}</span>
            </span>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
              {copy.headline}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Level + Stars + Coins */}
            <div className="min-h-[38px] px-3 rounded-xl bg-white/12 border border-[var(--zahed-gold)]/60 text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-2 tabular-nums">
              <span>{levelInfo.emoji}</span>
              <span>
                {isAr ? `مستوى ${levelInfo.level} · ${currentLevelName}` : `Lv.${levelInfo.level} · ${currentLevelName}`}
              </span>
              <span className="opacity-50">|</span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" />
                {state.stars + totalStageStars}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Coins className="w-3.5 h-3.5" />
                {kidsProgress.coins}
              </span>
            </div>

            {/* Achievements / Badges Wall Button */}
            <button
              type="button"
              onClick={() => setShowBadgesWall((v) => !v)}
              className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                showBadgesWall
                  ? 'bg-amber-400 text-[var(--zahed-midnight)]'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
              }`}
            >
              <Trophy className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `إنجازاتي (${kidsProgress.unlockedBadges.length}/${KIDS_BADGES.length})`
                  : `Badges (${kidsProgress.unlockedBadges.length}/${KIDS_BADGES.length})`}
              </span>
            </button>

            {/* HD Kids Achievement Certificate Button */}
            <button
              type="button"
              onClick={() => setShowCertificate(true)}
              className="min-h-[38px] px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'شهادتي (HD)' : 'My Certificate'}</span>
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
              aria-label={state.soundEnabled ? copy.soundOn : copy.soundOff}
              className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                state.soundEnabled
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'bg-white/15 text-white/80'
              }`}
            >
              {state.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{state.soundEnabled ? copy.soundOn : copy.soundOff}</span>
            </button>
          </div>
        </div>

        {/* XP Level Progress Bar */}
        <div className="space-y-1.5 relative z-20">
          <div className="flex items-center justify-between text-[11px] font-bold text-white/85 tabular-nums">
            <span>
              {isAr
                ? `نقاط الخبرة: ${levelInfo.currentXp} XP`
                : `Experience: ${levelInfo.currentXp} XP`}
            </span>
            <span>
              {levelInfo.level < 10
                ? isAr
                  ? `المستوى التالي عند ${levelInfo.nextLevelXp} XP (${levelInfo.progressPercent}%)`
                  : `Next level at ${levelInfo.nextLevelXp} XP (${levelInfo.progressPercent}%)`
                : isAr
                  ? '👑 وصلت لأعلى مستوى: تاج الزاهد!'
                  : '👑 Max Level Reached!'}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--zahed-gold)] to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.max(6, levelInfo.progressPercent)}%` }}
            />
          </div>
        </div>

        {/* Hijri Season Greeting Bar */}
        <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white/95 leading-relaxed relative z-20">
          {hijriSeasonText}
        </div>

        {/* Child Personalization Bar (Name + Boy/Girl) */}
        <div className="flex flex-wrap items-center gap-2.5 relative z-20">
          <div className="flex-1 min-w-[180px]">
            <label className="sr-only" htmlFor="zahed-kid-name-input">
              {copy.nameLabel}
            </label>
            <input
              id="zahed-kid-name-input"
              type="text"
              value={state.childName}
              onChange={(e) => setState((prev) => ({ ...prev, childName: e.target.value.slice(0, 24) }))}
              placeholder={copy.namePlaceholder}
              className="w-full min-h-[40px] px-3.5 rounded-xl bg-white/15 border border-white/25 text-sm font-bold text-white placeholder:text-white/60 focus:outline-none focus:border-[var(--zahed-gold)]"
            />
          </div>

          <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15">
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, gender: 'boy' }))}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                state.gender === 'boy'
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:bg-white/10'
              }`}
            >
              👦 {copy.boy}
            </button>
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, gender: 'girl' }))}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                state.gender === 'girl'
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:bg-white/10'
              }`}
            >
              👧 {copy.girl}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Child Achievements & Badges Wall */}
      {showBadgesWall && (
        <div className="rounded-2xl border border-[var(--zahed-gold)]/50 bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                {isAr ? `لوحة إنجازات وأوسمة ${displayName}` : `${displayName}'s Achievements & Badges`}
              </h4>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {kidsProgress.unlockedBadges.length} / {KIDS_BADGES.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {KIDS_BADGES.map((badge) => {
              const earned = kidsProgress.unlockedBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl border p-3 text-center space-y-1 transition-all ${
                    earned
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/12'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 opacity-55 grayscale'
                  }`}
                >
                  <div className="text-2xl leading-none">{badge.emoji}</div>
                  <div className="text-xs font-bold text-[var(--text-primary)] leading-snug">
                    {isAr ? badge.titleAr : badge.titleEn}
                  </div>
                  <div className="text-[10px] text-[var(--text-secondary)] leading-snug">
                    {isAr ? badge.descAr : badge.descEn}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 12-Game Interactive Hub OR Focused Game Page Bar */}
      {activeGame === null ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
              {isAr
                ? 'اختر مغامرتك التعليمية (١٢ لعبة تفاعلية بالمستويات والمراحل)'
                : 'Choose Your Learning Adventure (12 Multi-Stage Games)'}
            </h4>

            {/* Age-Tier Filter */}
            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-1">
              {(
                [
                  { id: 'all', ar: 'الكل (١٢)', en: 'All (12)' },
                  { id: 'buds', ar: 'براعم ٤–٧', en: 'Ages 4–7' },
                  { id: 'cubs', ar: 'أشبال ٨–١١', en: 'Ages 8–11' },
                  { id: 'youth', ar: 'فتيان ١٢–١٥', en: 'Ages 12–15' },
                ] as Array<{ id: KidsAgeBucket; ar: string; en: string }>
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAgeFilter(tab.id)}
                  className={`min-h-[32px] px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    ageFilter === tab.id
                      ? 'bg-[var(--zahed-petrol)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isAr ? tab.ar : tab.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredCatalog.map((item) => {
              const progress = getGameStageProgress(kidsProgress, item.id);
              const earnedStars = Object.values(progress.bestStarsByStage).reduce((s, n) => s + (n || 0), 0);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveGame(item.id);
                    setCelebrationBanner(null);
                  }}
                  className="relative p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] hover:shadow-md hover:-translate-y-0.5 text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-2"
                >
                  {item.isNew && (
                    <span className="absolute top-2.5 inset-inline-end-2.5 px-1.5 py-0.5 rounded-md bg-[var(--zahed-gold)]/20 text-[10px] font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-0.5">
                      <Sparkles className="w-2.5 h-2.5" />
                      {isAr ? 'مراحل' : '3 Stages'}
                    </span>
                  )}
                  <span className="text-3xl leading-none mt-1" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <div className="space-y-1">
                    <span className="block font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                      {isAr ? item.titleAr : item.titleEn}
                    </span>
                    <span className="block text-[11px] text-[var(--text-secondary)] leading-snug">
                      {isAr ? item.shortDescAr : item.shortDescEn}
                    </span>
                  </div>
                  <div className="w-full pt-1.5 border-t border-[var(--border-hairline)]/60 flex items-center justify-between text-[11px] font-bold">
                    <span className="text-[var(--text-secondary)]">
                      {item.hasStages
                        ? isAr
                          ? `مرحلة ${progress.unlockedStage}/٣`
                          : `Stage ${progress.unlockedStage}/3`
                        : progress.completions > 0
                          ? isAr
                            ? `فوز ×${progress.completions}`
                            : `Won ×${progress.completions}`
                          : isAr
                            ? 'ابدأ اللعب'
                            : 'Play'}
                    </span>
                    <span className="text-amber-500 tabular-nums">
                      ★ {earnedStars}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
          <button
            type="button"
            onClick={() => {
              setActiveGame(null);
              setCelebrationBanner(null);
            }}
            className="min-h-[36px] px-3 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {isAr ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
            <span>{isAr ? 'كل الألعاب (١٢)' : 'All 12 Games'}</span>
          </button>

          {activeCatalogItem && (
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
              <span>{activeCatalogItem.emoji}</span>
              <span>{isAr ? activeCatalogItem.titleAr : activeCatalogItem.titleEn}</span>
            </div>
          )}
        </div>
      )}

      {/* Joyful Celebration Banner */}
      {celebrationBanner && (
        <div
          role="status"
          className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-500/12 px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Trophy className="w-6 h-6 text-amber-500 shrink-0" />
            <p className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
              {celebrationBanner}
            </p>
          </div>
          <button
            type="button"
            onClick={() => speakWarmVoice(celebrationBanner, locale, true)}
            aria-label={copy.soundOn}
            className="w-9 h-9 rounded-xl bg-emerald-600 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ====================================================================
       * GAME 1: 🕌 يلا نصلي! (Shuffled Animated Prayer Poses Puzzle)
       * ==================================================================== */}
      {activeGame === 'prayer_order' && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[var(--text-primary)]">
              {copy.prayerOrderPrompt}
            </p>
            <button
              type="button"
              onClick={resetPrayerGame}
              className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{copy.shuffleBtn}</span>
            </button>
          </div>

          {/* Step-by-Step Numbered Prayer Progress Rail */}
          <div className="grid grid-cols-6 gap-1.5">
            {PRAYER_STEPS.map((s) => {
              const done = prayerProgress >= s.order;
              const isNext = prayerProgress + 1 === s.order;
              return (
                <div
                  key={s.id}
                  className={`rounded-xl py-2 px-1 text-center border text-xs font-bold transition-all ${
                    done
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : isNext
                        ? 'bg-[var(--zahed-gold)]/20 text-[var(--text-primary)] border-[var(--zahed-gold)] ring-2 ring-[var(--zahed-gold)]/30'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)]'
                  }`}
                >
                  {done ? '✓' : s.order}
                </div>
              );
            })}
          </div>

          {/* Next Step Friendly Cue */}
          {prayerProgress < PRAYER_STEPS.length && (
            <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--zahed-gold)]/12 border border-[var(--zahed-gold)]/35 px-3.5 py-2">
              <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                {copy.prayerOrderHint(
                  prayerProgress + 1,
                  isAr ? PRAYER_STEPS[prayerProgress].ar : PRAYER_STEPS[prayerProgress].en
                )}
              </span>
              <button
                type="button"
                onClick={() =>
                  speakWarmVoice(
                    isAr
                      ? `الخطوة رقم ${prayerProgress + 1}: ${PRAYER_STEPS[prayerProgress].ar}`
                      : `Step ${prayerProgress + 1}: ${PRAYER_STEPS[prayerProgress].en}`,
                    locale,
                    true
                  )
                }
                aria-label={copy.soundOn}
                className="w-8 h-8 rounded-lg bg-[var(--zahed-petrol)] text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Shuffled Illustrated Pose Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {shuffledPrayer.map((step) => {
              const placed = prayerProgress >= step.order;
              const isWrong = wrongPrayerId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={placed}
                  onClick={() => handleTapPrayerPose(step)}
                  className={`p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-1.5 ${
                    placed
                      ? 'border-emerald-500 bg-emerald-500/12 opacity-80 cursor-default'
                      : isWrong
                        ? 'border-rose-500 bg-rose-500/15 scale-95 cursor-pointer'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] hover:-translate-y-0.5 cursor-pointer'
                  }`}
                >
                  <div className="w-full flex items-center justify-between text-[11px] font-bold">
                    <span
                      className={`px-2 py-0.5 rounded-lg ${
                        placed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-muted)]'
                      }`}
                    >
                      {placed ? `#${step.order} ✓` : '?'}
                    </span>
                    <span className="text-[var(--accent-secondary)]">
                      {isAr ? step.dhikrAr : step.dhikrEn}
                    </span>
                  </div>
                  <PrayerPoseIllustration pose={step.id} gender={state.gender} />
                  <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
                    {isAr ? step.ar : step.en}
                  </span>
                </button>
              );
            })}
          </div>

          {prayerProgress === PRAYER_STEPS.length && (
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={resetPrayerGame}
                className="min-h-[42px] px-5 rounded-xl bg-[var(--zahed-petrol)] text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <Star className="w-4 h-4 text-[var(--zahed-gold)]" />
                <span>{copy.playAgainBtn}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
       * GAME 2: ☀️ صليت النهاردة؟ + تحدّي الركعات بالصوت
       * ==================================================================== */}
      {activeGame === 'daily_prayers' && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
          <p className="text-sm font-bold text-[var(--text-primary)]">{copy.dailyPrompt}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DAILY_PRAYERS.map((prayer) => {
              const prayed = state.prayersDone.includes(prayer.id);
              const quizPassed = state.rakaatDone.includes(prayer.id);
              const isAskingRakaat = activeRakaatPrayerId === prayer.id;

              return (
                <div
                  key={prayer.id}
                  className={`rounded-2xl border-2 p-4 space-y-3 transition-all ${
                    prayed && quizPassed
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : isAskingRakaat
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/10'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl" aria-hidden="true">
                        {prayer.emoji}
                      </span>
                      <div>
                        <h4 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                          {isAr ? `صلاة ${prayer.ar}` : `${prayer.en} Prayer`}
                        </h4>
                        {quizPassed && (
                          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            {prayer.rakaat} {copy.rakaatUnit} ★
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAskPrayerVoice(prayer)}
                      aria-label={copy.soundOn}
                      className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)]/10 text-[var(--zahed-petrol)] dark:bg-white/10 dark:text-[var(--zahed-gold)] inline-flex items-center justify-center cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {!isAskingRakaat ? (
                    <button
                      type="button"
                      onClick={() => handleConfirmPrayed(prayer)}
                      className={`w-full min-h-[40px] px-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                        prayed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[var(--zahed-petrol)] text-white hover:opacity-95'
                      }`}
                    >
                      {prayed ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{copy.prayedDoneBadge}</span>
                        </>
                      ) : (
                        <span>{copy.didYouPrayBtn}</span>
                      )}
                    </button>
                  ) : (
                    <div className="space-y-2 pt-1">
                      <p className="text-xs font-bold text-[var(--text-primary)]">
                        {copy.rakaatQuestion(isAr ? prayer.ar : prayer.en)}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {prayer.options.map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => handlePickRakaat(prayer, num)}
                            className={`min-h-[44px] rounded-xl border-2 text-base font-extrabold tabular-nums transition-all cursor-pointer ${
                              wrongRakaatNum === num
                                ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                : 'border-[var(--zahed-gold)]/50 bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--zahed-gold)] hover:text-[var(--zahed-midnight)]'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ====================================================================
       * GAME 3: 💧 سباق الوضوء الصحيح
       * ==================================================================== */}
      {activeGame === 'wudu_race' && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[var(--text-primary)]">{copy.wuduOrderPrompt}</p>
            <button
              type="button"
              onClick={resetWuduGame}
              className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{copy.shuffleBtn}</span>
            </button>
          </div>

          <div className="grid grid-cols-6 gap-1.5">
            {WUDU_STEPS.map((s) => {
              const done = wuduProgress >= s.order;
              return (
                <div
                  key={s.id}
                  className={`rounded-xl py-2 text-center border text-xs font-bold ${
                    done
                      ? 'bg-sky-600 text-white border-sky-500'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)]'
                  }`}
                >
                  {done ? '💧' : s.order}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {shuffledWudu.map((step) => {
              const done = wuduProgress >= step.order;
              const isWrong = wrongWuduId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={done}
                  onClick={() => handleTapWuduStep(step)}
                  className={`p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-2 ${
                    done
                      ? 'border-sky-500 bg-sky-500/12 opacity-80 cursor-default'
                      : isWrong
                        ? 'border-rose-500 bg-rose-500/15 scale-95 cursor-pointer'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-sky-500 cursor-pointer'
                  }`}
                >
                  <span className="text-3xl" aria-hidden="true">
                    {step.emoji}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
                    {isAr ? step.ar : step.en}
                  </span>
                  {done && (
                    <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                      #{step.order} ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {wuduProgress === WUDU_STEPS.length && (
            <div className="text-center">
              <button
                type="button"
                onClick={resetWuduGame}
                className="min-h-[42px] px-5 rounded-xl bg-sky-600 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <Star className="w-4 h-4" />
                <span>{copy.playAgainBtn}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
       * GAME 4: 🌳 صائد الحسنات وشجرة الحسنات
       * ==================================================================== */}
      {activeGame === 'deeds_tree' && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Blooming Good Deeds Tree Visual */}
          <div className="lg:col-span-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-4 text-center space-y-2">
            <GoodDeedsTreeSVG flowers={treeFlowerCount} />
            <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
              {copy.treeTitle}
            </p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>{copy.treeFlowersLabel(treeFlowerCount)}</span>
            </span>
          </div>

          {/* Interactive Story Scenario */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold text-[var(--accent-secondary)]">{copy.deedsPrompt}</p>

            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--zahed-gold)]/45 p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="text-3xl shrink-0" aria-hidden="true">
                    {activeDeed.emoji}
                  </span>
                  <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-relaxed">
                    {isAr ? activeDeed.questionAr : activeDeed.questionEn}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakWarmVoice(isAr ? activeDeed.questionAr : activeDeed.questionEn, locale, true)
                  }
                  aria-label={copy.soundOn}
                  className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)] text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {(goodFirstOrder ? [true, false] : [false, true]).map((isGood) => {
                  const label = isGood
                    ? isAr
                      ? activeDeed.goodAr
                      : activeDeed.goodEn
                    : isAr
                      ? activeDeed.wrongAr
                      : activeDeed.wrongEn;
                  const pickedGood = deedAnswered === 'good' && isGood;
                  const pickedWrong = deedAnswered === 'wrong' && !isGood;

                  return (
                    <button
                      key={String(isGood)}
                      type="button"
                      onClick={() => handleAnswerDeed(isGood)}
                      className={`min-h-[46px] px-4 py-2.5 rounded-xl border-2 text-start text-sm font-bold transition-all cursor-pointer ${
                        pickedGood
                          ? 'border-emerald-500 bg-emerald-600 text-white'
                          : pickedWrong
                            ? 'border-rose-500 bg-rose-500/15 text-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {deedAnswered === 'good' && (
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextDeed}
                    className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    {copy.nextCardBtn}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
       * GAMES 5–12: Multi-Stage Al-Azhar Interactive Games (Bra3m-alzahed- 2.0)
       * ==================================================================== */}
      {activeGame === 'light_racer' && (
        <LightRacerGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'light_racer')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {activeGame === 'tajweed_guardian' && (
        <TajweedGuardianGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'tajweed_guardian')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {activeGame === 'mutashabihat_arena' && (
        <MutashabihatArenaGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'mutashabihat_arena')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {activeGame === 'fiqh_detective' && (
        <FiqhDetectiveGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'fiqh_detective')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {activeGame === 'little_merchant' && (
        <LittleMerchantGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'little_merchant')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {activeGame === 'seerah_maze' && (
        <SeerahMazeGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'seerah_maze')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {activeGame === 'waqf_builder' && (
        <WaqfBuilderGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'waqf_builder')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {activeGame === 'letter_ship' && (
        <LetterShipGamePanel
          isAr={isAr}
          childName={displayName}
          stageProgress={getGameStageProgress(kidsProgress, 'letter_ship')}
          onStageWin={handleNewGameStageWin}
          onGentleTryAgain={() => { if (state.soundEnabled) playGentleTryAgain(); }}
          onPositivePop={() => { if (state.soundEnabled) playHappyPop(); }}
          onSpeak={(text) => speakWarmVoice(text, locale, state.soundEnabled)}
          onNavigateEncyclopedia={navigate}
        />
      )}

      {/* Printable & Shareable HD Hero Certificate Modal */}
      <KidsCertificateModal
        open={showCertificate}
        onClose={() => setShowCertificate(false)}
        childName={state.childName || defaultName}
        gender={state.gender}
        stars={state.stars + totalStageStars}
        levelLabel={currentLevelName}
        gamesWon={state.gamesWon + kidsProgress.totalWins}
      />
    </div>
  );
};
