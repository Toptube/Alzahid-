import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Feather,
  FileDown,
  Headphones,
  ImageDown,
  Loader2,
  Maximize2,
  Mic,
  Minimize2,
  Minus,
  Radio,
  RefreshCw,
  RotateCcw,
  Send,
  Square,
  ThumbsDown,
  ThumbsUp,
  UserCheck,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import { useChatbot } from '../context/ChatbotContext';
import { useBackgroundAudio } from '../context/BackgroundAudioContext';
import { DEFAULT_SUGGESTED_BY_ENC } from '../data/egyptianGlossary';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import {
  detectSchoolStageFromAge,
  fetchSchoolRadioQuranPassage,
  generateSchoolRadioEpisode,
  getTodaySchoolRadioDayNumber,
  SCHOOL_RADIO_TOTAL_DAYS,
  SCHOOL_STAGES,
  type SchoolStage,
} from '../data/schoolRadioBank';
import {
  downloadSchoolRadioJpg,
  downloadSchoolRadioPdf,
  formatSchoolRadioPlainText,
} from '../lib/schoolRadioExporter';
import { calculateAgeFromBirthDate } from '../lib/demographics';
import { saveLastQuranPosition } from '../lib/quranOfflineService';
import { formatZoomPercent } from '../lib/zoomPreference';
import type { ZoomStep } from '../types/zahed';
import {
  parseQuranRefFromSource,
  type QuranVerseRef,
} from '../lib/humanAdhkarAudioService';
import {
  getOfflineSpeechSnapshot,
  speakStructuredSegments,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  type OfflineSpeechSnapshot,
  type SpeechSegment,
} from '../lib/offlineSpeechService';
import {
  buildTafsirBookMenuPrompt,
  detectRequestedTafsirBook,
  fetchRafiqiTafsirText,
  isTafsirExplainIntent,
  parseInternalTafsirCommand,
  resolveTafsirTargetVerse,
  type RafiqiTafsirBookId,
} from '../lib/rafiqiTafsirReader';
import {
  answerWithAlZahidEngineDeep,
  buildUserAddressing,
  isYouthGuidanceQuestion,
  type ChatbotClarification,
  type ChatbotFindingItem,
  type ChatbotUserContext,
} from '../lib/zahedChatbotEngine';
import { openFounderLetterModal } from './home/FounderMessageModal';
import { forceRefreshAndClearAppCache } from '../lib/appUpdateManager';
import { RAFIQI_TIMING, resolveRafiqiApiUrl } from '../lib/rafiqiConfig';
import { QuranVerseTafsirButton } from './common/QuranVerseTafsirButton';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import {
  ACCESSIBLE_SILENCE_MS,
  ACCESSIBLE_VOICE_EVENT,
  HANDSFREE_PAGE_CONTROL_EVENT,
  extractExplicitSendTrigger,
  hasDirectFullReadIntent,
  loadAccessibleVoiceMode,
  resolveVoiceNavigationCommand,
  saveAccessibleVoiceMode,
  type HandsFreePageControlDetail,
  type RafiqiNumberedChoice,
} from '../lib/accessibleVoiceMode';
import {
  ensureMicStreamOnce,
  playHandsFreeCue,
  queryUnifiedPermissionsStatus,
  releaseWarmMicStream,
  requestUnifiedHandsFreePermissions,
  startVoiceBargeInMonitor,
  stopVoiceBargeInMonitor,
  type MicPermissionState,
} from '../lib/handsFreeMicManager';
import {
  buildInstantQuranTrack,
  resolveFullAdhkarSet,
  resolveFullBedtimeTale,
  resolveFullBraaemGrandpaStory,
  resolveFullContentForRoute,
  resolveFullContentFromFinding,
  resolveFullIllustratedQuranStory,
  resolveFullSchoolRadio,
  resolveLivePrayerTimesSpeech,
  type ResolvedFullContent,
} from '../lib/rafiqiFullContentResolver';
import { formatDigits } from '../lib/arabicDigits';
import { translateTextsForLocale } from '../lib/liveTranslateClient';
import { resolvePublicAssetUrl } from '../lib/publicAssetUrl';
import type { AppLocale } from '../i18n/languages';
import type { AppRoute, ChatbotUnansweredRecord, Language } from '../types/zahed';

const ASSISTANT_AVATAR_URL = resolvePublicAssetUrl('assets/aistudio/rafiqi-avatar.webp');
const HISTORY_STORAGE_KEY = 'zahed_chatbot_messages_v2';
const HISTORY_SESSION_DAY_KEY = 'zahed_chatbot_session_day_v1';
const RAFIQI_POS_KEY = 'zahed_rafiqi_pos_v1';
const RAFIQI_VOICE_KEY = 'zahed_rafiqi_voice_v1';
export const OPEN_RAFIQI_REPLY_EVENT = 'zahed:open-rafiqi-reply';
export const OPEN_RAFIQI_SCHOOL_RADIO_EVENT = 'zahed:open-rafiqi-school-radio';

function getLocalTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const NEW_DAY_PROMPT_I18N: Record<
  AppLocale,
  { question: string; yesBtn: string; noBtn: string }
> = {
  ar: {
    question: 'بدأ يومٌ جديد! هل تودّ أن تبدأ محادثة جديدة؟',
    yesBtn: 'نعم، محادثة جديدة',
    noBtn: 'لا، أكمل السابقة',
  },
  en: {
    question: 'A new day has begun! Would you like to start a new conversation?',
    yesBtn: 'Yes, start fresh',
    noBtn: 'No, keep previous',
  },
  fr: {
    question: 'Un nouveau jour commence ! Souhaitez-vous démarrer une nouvelle conversation ?',
    yesBtn: 'Oui, nouvelle discussion',
    noBtn: 'Non, continuer',
  },
  es: {
    question: '¡Ha comenzado un nuevo día! ¿Deseas iniciar una nueva conversación?',
    yesBtn: 'Sí, nueva charla',
    noBtn: 'No, continuar anterior',
  },
  de: {
    question: 'Ein neuer Tag hat begonnen! Möchtest du ein neues Gespräch starten?',
    yesBtn: 'Ja, neu starten',
    noBtn: 'Nein, fortsetzen',
  },
  tr: {
    question: 'Yeni bir gün başladı! Yeni bir sohbet başlatmak ister misiniz?',
    yesBtn: 'Evet, yeni sohbet',
    noBtn: 'Hayır, devam et',
  },
  id: {
    question: 'Hari baru telah tiba! Apakah Anda ingin memulai percakapan baru?',
    yesBtn: 'Ya, mulai baru',
    noBtn: 'Tidak, lanjutkan',
  },
  it: {
    question: 'È iniziato un nuovo giorno! Vuoi avviare una nuova conversazione?',
    yesBtn: 'Sì, nuova chat',
    noBtn: 'No, continua',
  },
  nl: {
    question: 'Een nieuwe dag is begonnen! Wil je een nieuw gesprek starten?',
    yesBtn: 'Ja, nieuw gesprek',
    noBtn: 'Nee, doorgaan',
  },
};

interface RafiqiSmartIntentPayload {
  action: 'open_surah' | 'navigate' | 'disambiguate_quran' | 'search_local';
  surahNumber: number;
  launchMode: 'read_only' | 'read_and_listen';
  slug: string;
  branchId: string;
  normalizedQuery: string;
  confirmAr: string;
  confirmEn: string;
}

const VALID_ENCYCLOPEDIA_SLUGS = new Set([
  'quran',
  'tafsir',
  'hadith',
  'aqidah',
  'fiqh',
  'yaqeen',
  'miracles',
  'signs-of-hour',
  'prophets',
  'seerah',
  'adhkar',
  'audio',
  'library',
  'human-relations',
  'manhood',
  'woman',
  'mother',
  'family',
  'ambassador',
  'youth',
  'buds',
  'studio',
  'community',
  'tazkiyah',
]);

function buildRouteFromSmartIntent(slug: string, branchId: string): AppRoute | null {
  switch (slug) {
    case 'home':
      return { view: 'home' };
    case 'radio':
      return { view: 'radio' };
    case 'zakah':
      return { view: 'zakah' };
    case 'inheritance':
      return { view: 'inheritance' };
    case 'memorization':
      return { view: 'memorization' };
    case 'group_khatmah':
      return { view: 'group_khatmah' };
    case 'family_challenge':
      return { view: 'family_challenge' };
    default:
      if (VALID_ENCYCLOPEDIA_SLUGS.has(slug)) {
        return {
          view: 'encyclopedia',
          slug,
          branchId: branchId || undefined,
        };
      }
      return null;
  }
}

async function requestRafiqiSmartIntent(
  message: string,
  locale: AppLocale,
  activeEncyclopediaId?: string
): Promise<RafiqiSmartIntentPayload | null> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), RAFIQI_TIMING.clientIntentTimeoutMs);
  try {
    const res = await fetch(resolveRafiqiApiUrl('/api/rafiqi-understand'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        locale,
        activeEncyclopediaId: activeEncyclopediaId || '',
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const data = (await res.json()) as { ok?: boolean; intent?: RafiqiSmartIntentPayload };
    return data?.ok && data.intent ? data.intent : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

interface RafiqiChatApiResult {
  replyText: string | null;
  status: 'ai' | 'offline' | 'timeout' | 'local_fallback';
}

async function requestRafiqiConversationalReply(params: {
  message: string;
  locale: AppLocale;
  userName?: string;
  activeEncyclopediaId?: string;
  history: Array<{ role: 'user' | 'assistant'; text: string }>;
  encyclopediaContext: Array<{ sectionLabel: string; reference: string; snippet: string }>;
  localFallbackDraft?: string;
}): Promise<RafiqiChatApiResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { replyText: null, status: 'offline' };
  }
  const controller = new AbortController();
  let timedOut = false;
  const timeout = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, RAFIQI_TIMING.clientChatTimeoutMs);
  try {
    const res = await fetch(resolveRafiqiApiUrl('/api/rafiqi-chat'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      signal: controller.signal,
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { replyText: null, status: 'offline' };
    }
    const data = (await res.json()) as { ok?: boolean; replyText?: string; offline?: boolean };
    if (res.ok && data?.ok && typeof data.replyText === 'string' && data.replyText.trim()) {
      return { replyText: data.replyText.trim(), status: 'ai' };
    }
    if (res.status === 503 || data?.offline) {
      return { replyText: null, status: 'offline' };
    }
    return { replyText: null, status: 'local_fallback' };
  } catch {
    return { replyText: null, status: timedOut ? 'timeout' : 'offline' };
  } finally {
    window.clearTimeout(timeout);
  }
}

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
}

interface BrowserSpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: BrowserSpeechRecognitionResult;
  };
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type BrowserSpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): BrowserSpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: BrowserSpeechRecognitionCtor;
    webkitSpeechRecognition?: BrowserSpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function getSpeechRecognitionLocale(loc: AppLocale): string {
  switch (loc) {
    case 'ar':
      return 'ar-EG';
    case 'fr':
      return 'fr-FR';
    case 'de':
      return 'de-DE';
    case 'es':
      return 'es-ES';
    case 'tr':
      return 'tr-TR';
    case 'id':
      return 'id-ID';
    case 'it':
      return 'it-IT';
    case 'nl':
      return 'nl-NL';
    default:
      return 'en-US';
  }
}

function loadRafiqiVoiceEnabled(): boolean {
  try {
    return localStorage.getItem(RAFIQI_VOICE_KEY) !== '0';
  } catch {
    return true;
  }
}

const SCHOOL_RADIO_I18N: Record<
  AppLocale,
  {
    btn: string;
    supportBtn: string;
    title: string;
    nextEpisode: string;
    selectStage: string;
    autoStage: string;
    primary: string;
    prep: string;
    secondary: string;
    copy: string;
    copied: string;
    pdf: string;
    jpg: string;
    readyIntro: (stageLabel: string) => string;
  }
> = {
  ar: {
    btn: 'الإذاعة المدرسية',
    supportBtn: 'تواصل مع الدعم',
    title: 'الإذاعة المدرسية',
    nextEpisode: 'مقترح آخر',
    selectStage: 'اختر المرحلة الدراسية:',
    autoStage: 'تم اختيار المرحلة تلقائياً حسب العمر (يمكنك التبديل):',
    primary: 'ابتدائي',
    prep: 'إعدادي',
    secondary: 'ثانوي',
    copy: 'نسخ النص',
    copied: 'تم النسخ!',
    pdf: 'تحميل PDF',
    jpg: 'صورة JPG',
    readyIntro: (st) =>
      `تفضل مقترح الإذاعة المدرسية الكاملة (${st}) للمعاينة المباشرة، مع إمكانية تبديل المرحلة أو طلب مقترح جديد أو النسخ والتحميل بصيغة PDF أو JPG:`,
  },
  en: {
    btn: 'School Radio',
    supportBtn: 'Contact Support',
    title: 'School Radio',
    nextEpisode: 'Another Idea',
    selectStage: 'Select school stage:',
    autoStage: 'Stage auto-detected by age (switch anytime):',
    primary: 'Primary',
    prep: 'Prep',
    secondary: 'Secondary',
    copy: 'Copy',
    copied: 'Copied!',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Here is a fresh, complete School Radio script ready to preview, switch school stage, request another topic, copy, or download as PDF/JPG:',
  },
  es: {
    btn: 'Radio Escolar',
    supportBtn: 'Soporte',
    title: 'Radio Escolar',
    nextEpisode: 'Otra idea',
    selectStage: 'Elige la etapa escolar:',
    autoStage: 'Etapa detectada por edad (puedes cambiarla):',
    primary: 'Primaria',
    prep: 'Secundaria I',
    secondary: 'Bachillerato',
    copy: 'Copiar',
    copied: '¡Copiado!',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Aquí tienes un programa completo de Radio Escolar listo para previsualizar, cambiar de etapa, copiar o descargar en PDF/JPG:',
  },
  fr: {
    btn: 'Radio Scolaire',
    supportBtn: 'Support',
    title: 'Radio Scolaire',
    nextEpisode: 'Autre sujet',
    selectStage: 'Choisissez le niveau scolaire :',
    autoStage: 'Niveau détecté selon l’âge (modifiable) :',
    primary: 'Primaire',
    prep: 'Collège',
    secondary: 'Lycée',
    copy: 'Copier',
    copied: 'Copié !',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Voici un programme complet de Radio Scolaire prêt à prévisualiser, adapter au niveau, copier ou télécharger en PDF/JPG :',
  },
  nl: {
    btn: 'Schoolradio',
    supportBtn: 'Ondersteuning',
    title: 'Schoolradio',
    nextEpisode: 'Ander idee',
    selectStage: 'Kies schoolniveau:',
    autoStage: 'Niveau automatisch gekozen op leeftijd:',
    primary: 'Basis',
    prep: 'Onderbouw',
    secondary: 'Bovenbouw',
    copy: 'Kopiëren',
    copied: 'Gekopieerd!',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Hier is een compleet Schoolradio-programma om te bekijken, aan te passen, te kopiëren of te downloaden als PDF/JPG:',
  },
  de: {
    btn: 'Schulradio',
    supportBtn: 'Support',
    title: 'Schulradio',
    nextEpisode: 'Neues Thema',
    selectStage: 'Schulstufe wählen:',
    autoStage: 'Stufe automatisch nach Alter gewählt:',
    primary: 'Grundschule',
    prep: 'Mittelstufe',
    secondary: 'Oberstufe',
    copy: 'Kopieren',
    copied: 'Kopiert!',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Hier ist ein vollständiges Schulradio-Programm zum Ansehen, Anpassen, Kopieren oder Herunterladen als PDF/JPG:',
  },
  tr: {
    btn: 'Okul Radyosu',
    supportBtn: 'Destek',
    title: 'Okul Radyosu',
    nextEpisode: 'Başka Konu',
    selectStage: 'Okul kademesini seçin:',
    autoStage: 'Yaşa göre otomatik seçildi (değiştirilebilir):',
    primary: 'İlkokul',
    prep: 'Ortaokul',
    secondary: 'Lise',
    copy: 'Kopyala',
    copied: 'Kopyalandı!',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Önizlemeye, kademe değiştirmeye, kopyalamaya veya PDF/JPG olarak indirmeye hazır eksiksiz Okul Radyosu programı:',
  },
  id: {
    btn: 'Radio Sekolah',
    supportBtn: 'Dukungan',
    title: 'Radio Sekolah',
    nextEpisode: 'Topik Lain',
    selectStage: 'Pilih jenjang sekolah:',
    autoStage: 'Jenjang terdeteksi otomatis sesuai usia:',
    primary: 'SD',
    prep: 'SMP',
    secondary: 'SMA',
    copy: 'Salin',
    copied: 'Tersalin!',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Berikut naskah lengkap Radio Sekolah yang siap dipratinjau, ganti jenjang, salin, atau unduh sebagai PDF/JPG:',
  },
  it: {
    btn: 'Radio Scolastica',
    supportBtn: 'Supporto',
    title: 'Radio Scolastica',
    nextEpisode: 'Altro tema',
    selectStage: 'Scegli il grado scolastico:',
    autoStage: 'Grado rilevato automaticamente per età:',
    primary: 'Primaria',
    prep: 'Medie',
    secondary: 'Superiori',
    copy: 'Copia',
    copied: 'Copiato!',
    pdf: 'PDF',
    jpg: 'JPG',
    readyIntro: () =>
      'Ecco un programma completo di Radio Scolastica pronto per anteprima, cambio livello, copia o download in PDF/JPG:',
  },
};

interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  lang: Language;
  createdAt: string;
  findings?: ChatbotFindingItem[];
  clarification?: ChatbotClarification;
  numberedChoices?: RafiqiNumberedChoice[];
  isUnanswered?: boolean;
  originalQuery?: string;
  didYouMean?: string | null;
  rating?: 'helpful' | 'not_helpful';
  sentToAdmin?: 'firestore' | 'local_pending';
  declinedAdmin?: boolean;
  schoolRadio?: { dayNumber: number; stage: SchoolStage; stageAutoDetected?: boolean };
  openFounderModal?: boolean;
  /** Optional rich full-content speech segments (Sheikh Jibril Quran verses + full narration) */
  spokenSegments?: SpeechSegment[];
  supportReplyMeta?: {
    ticketId: string;
    originalQuestion: string;
    repliedBy?: string;
  };
}

function loadSavedMessages(): ChatMessageItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ChatMessageItem[]).slice(-30) : [];
  } catch {
    return [];
  }
}

/**
 * Inline Interactive School Radio Preview & Export Card inside Rafiqi
 */
const SchoolRadioPreviewCard: React.FC<{
  initialDay: number;
  initialStage: SchoolStage;
  stageAutoDetected?: boolean;
  locale: AppLocale;
  onUpdateMessageState: (dayNumber: number, stage: SchoolStage) => void;
}> = ({ initialDay, initialStage, stageAutoDetected, locale, onUpdateMessageState }) => {
  const [dayNumber, setDayNumber] = useState<number>(initialDay);
  const [stage, setStage] = useState<SchoolStage>(initialStage);
  const [copied, setCopied] = useState(false);
  const srCopy = SCHOOL_RADIO_I18N[locale] || SCHOOL_RADIO_I18N.ar;

  const baseEpisode = useMemo(
    () => generateSchoolRadioEpisode(dayNumber, stage),
    [dayNumber, stage]
  );

  const [fullQuranPassage, setFullQuranPassage] = useState<string | null>(null);
  const [loadingPassage, setLoadingPassage] = useState(false);

  useEffect(() => {
    let active = true;
    setFullQuranPassage(null);
    setLoadingPassage(true);
    fetchSchoolRadioQuranPassage(baseEpisode.quranPassage)
      .then((text) => {
        if (active && text) setFullQuranPassage(text);
      })
      .finally(() => {
        if (active) setLoadingPassage(false);
      });
    return () => {
      active = false;
    };
  }, [baseEpisode.quranPassage.surahNumber, baseEpisode.quranPassage.fromAyah, baseEpisode.quranPassage.toAyah]);

  const episode = useMemo(
    () => (fullQuranPassage ? { ...baseEpisode, quranAyahAr: fullQuranPassage } : baseEpisode),
    [baseEpisode, fullQuranPassage]
  );

  const handleStageChange = (nextStage: SchoolStage) => {
    setStage(nextStage);
    onUpdateMessageState(dayNumber, nextStage);
  };

  const handleNextEpisode = () => {
    const nextDay = (dayNumber % SCHOOL_RADIO_TOTAL_DAYS) + 1;
    setDayNumber(nextDay);
    onUpdateMessageState(nextDay, stage);
  };

  const handleCopyText = async () => {
    const plain = formatSchoolRadioPlainText(episode);
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = plain;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <div className="w-full max-w-[98%] rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      {/* Header Banner */}
      <div className="px-3.5 py-2.5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] text-[var(--zahed-gold)] font-bold">
            🎙️ {srCopy.title}
          </p>
          <h4 className="font-editorial text-sm font-bold leading-snug break-words">
            {episode.themeTitleAr}
          </h4>
        </div>
        <button
          type="button"
          onClick={handleNextEpisode}
          title={srCopy.nextEpisode}
          className="h-7 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          <span>{srCopy.nextEpisode}</span>
        </button>
      </div>

      {/* Stage Selector */}
      <div className="px-3 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 space-y-1.5">
        <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
          <span>{stageAutoDetected ? srCopy.autoStage : srCopy.selectStage}</span>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {SCHOOL_STAGES.map((st) => {
            const active = stage === st.id;
            const stLabel =
              st.id === 'primary'
                ? srCopy.primary
                : st.id === 'preparatory'
                  ? srCopy.prep
                  : srCopy.secondary;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => handleStageChange(st.id)}
                className={`py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer text-center ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {st.emoji} {stLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full Script Preview */}
      <div dir="rtl" className="p-3.5 space-y-2.5 max-h-72 overflow-y-auto text-xs leading-relaxed text-[var(--text-primary)]">
        <div className="rounded-xl bg-[var(--bg-canvas)] p-2.5 border border-[var(--border-hairline)]">
          <p className="text-[11px] font-bold text-[var(--accent-secondary)] mb-1">🌟 المقدمة:</p>
          <p className="whitespace-pre-line">{episode.introAr}</p>
        </div>

        <div className="rounded-xl bg-[var(--bg-canvas)] p-2.5 border border-[var(--accent-gold-line)]">
          <p className="text-[11px] font-bold text-[var(--accent-secondary)] mb-1">
            📖 القرآن الكريم ({episode.quranRefAr}):
          </p>
          <p className="font-scripture text-base leading-[2.05] whitespace-pre-line">
            {episode.quranAyahAr}
          </p>
          {loadingPassage && !fullQuranPassage && (
            <p className="mt-1 text-[10px] text-[var(--text-muted)]">
              جارٍ تحميل التلاوة الكاملة بالرسم العثماني…
            </p>
          )}
        </div>

        <div className="rounded-xl bg-[var(--bg-canvas)] p-2.5 border border-[var(--border-hairline)]">
          <p className="text-[11px] font-bold text-[var(--accent-secondary)] mb-1">
            📜 الحديث الشريف ({episode.hadithRefAr}):
          </p>
          <p>{episode.hadithAr}</p>
        </div>

        <div className="grid grid-cols-1 gap-2">
          <div className="rounded-xl bg-[var(--bg-canvas)] p-2.5 border border-[var(--border-hairline)]">
            <p className="text-[11px] font-bold text-[var(--accent-secondary)] mb-0.5">💡 حكمة اليوم:</p>
            <p>{episode.wisdomAr}</p>
          </div>
          <div className="rounded-xl bg-[var(--bg-canvas)] p-2.5 border border-[var(--border-hairline)]">
            <p className="text-[11px] font-bold text-[var(--accent-secondary)] mb-0.5">🔎 هل تعلم؟</p>
            <p>{episode.didYouKnowAr}</p>
          </div>
        </div>

        <div className="rounded-xl bg-[var(--bg-canvas)] p-2.5 border border-[var(--border-hairline)]">
          <p className="text-[11px] font-bold text-[var(--accent-secondary)] mb-0.5">🎵 أنشودة الصباح:</p>
          <p className="whitespace-pre-line font-semibold">{episode.nasheedAr}</p>
        </div>

        <div className="rounded-xl bg-[var(--bg-canvas)] p-2.5 border border-[var(--border-hairline)]">
          <p className="text-[11px] font-bold text-[var(--accent-secondary)] mb-0.5">🌙 الخاتمة:</p>
          <p className="whitespace-pre-line">{episode.closingAr}</p>
        </div>
      </div>

      {/* Export Action Strip (Copy Text · PDF · JPG) */}
      <div className="px-3 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={handleCopyText}
          className="flex-1 min-w-[88px] h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? srCopy.copied : srCopy.copy}</span>
        </button>

        <button
          type="button"
          onClick={() => downloadSchoolRadioPdf(episode)}
          className="flex-1 min-w-[88px] h-8 px-2.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          <FileDown className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
          <span>{srCopy.pdf}</span>
        </button>

        <button
          type="button"
          onClick={() => downloadSchoolRadioJpg(episode)}
          className="flex-1 min-w-[88px] h-8 px-2.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          <ImageDown className="w-3.5 h-3.5" />
          <span>{srCopy.jpg}</span>
        </button>
      </div>
    </div>
  );
};

export const ZahedChatbotWidget: React.FC = () => {
  const {
    lang,
    locale,
    uiStrings,
    route,
    navigate,
    goBack,
    goForward,
    setLocale,
    setTheme,
    zoomStep,
    setZoomStep,
    bookmarks,
  } = useApp();
  const { user, profile, role } = useAuth();
  const { publishedEntries } = useContent();
  const {
    settings,
    myUnreadReplies,
    unreadSupportReplyCount,
    submitUnansweredQuestion,
    submitAnswerFeedback,
    markSupportReplyRead,
  } = useChatbot();
  const {
    track: bgTrack,
    isPlaying: bgPlaying,
    isLoading: bgLoading,
    startTrack,
    togglePlayPause,
    playNextSurah,
    playPrevSurah,
    stopAndClose,
  } = useBackgroundAudio();

  const isAr = lang === 'ar';

  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessageItem[]>(() => loadSavedMessages());
  const [isThinking, setIsThinking] = useState(false);
  const [sendingToAdminId, setSendingToAdminId] = useState<string | null>(null);

  // Direct Support Composer inside Rafiqi («🎧 تواصل مع الدعم»)
  const [supportFormOpen, setSupportFormOpen] = useState(false);
  const [supportDraft, setSupportDraft] = useState('');
  const [supportSending, setSupportSending] = useState(false);
  const [supportSentNotice, setSupportSentNotice] = useState<'firestore' | 'local_pending' | null>(null);

  // Prevent background page scrolling whenever Rafiqi chat is open
  useBodyScrollLock(isOpen);

  // Official Human Voice (auto-ON by default, icon-only speaker toggle in header)
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => loadRafiqiVoiceEnabled());
  const [accessibleVoiceMode, setAccessibleVoiceMode] = useState<boolean>(() =>
    loadAccessibleVoiceMode()
  );
  const [micPermState, setMicPermState] = useState<MicPermissionState>('unknown');
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() => getOfflineSpeechSnapshot());
  const voiceEnabledRef = useRef(voiceEnabled);
  const accessibleVoiceModeRef = useRef(accessibleVoiceMode);
  const isOpenRef = useRef(isOpen);
  const isThinkingRef = useRef(isThinking);
  const messagesRef = useRef(messages);
  const [newDayPromptOpen, setNewDayPromptOpen] = useState(false);

  // Conversational follow-up memory so "أيوه / اقرأ لي هنا / افتحه / اللي بعده" & Tafsir book switches execute immediately!
  const handsFreeContextRef = useRef<{
    lastFindings: ChatbotFindingItem[];
    findingCursor: number;
    lastRoute: AppRoute | null;
    routeCursor: number;
    lastFullContent: ResolvedFullContent | null;
    pendingTafsirVerse?: { surahNumber: number; ayahNumber: number } | null;
  }>({
    lastFindings: [],
    findingCursor: 0,
    lastRoute: null,
    routeCursor: 0,
    lastFullContent: null,
    pendingTafsirVerse: null,
  });

  // 100% Free Live Web Speech Dictation (icon-only mic in composer + Accessible 3s auto-send)
  const [isDictating, setIsDictating] = useState(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const dictationPrefixRef = useRef<string>('');
  const dictationFinalRef = useRef<string>('');
  const latestDictatedTextRef = useRef<string>('');
  const silenceTimerRef = useRef<number | null>(null);
  const prevSpeakingIdRef = useRef<string | null>(null);
  const suppressAutoRelistenRef = useRef<boolean>(false);
  const autoRestartCountRef = useRef<number>(0);
  const handleSendMessageRef = useRef<(overrideText?: string) => Promise<void>>(async () => {});
  const startLiveDictationRef = useRef<() => void>(() => {});

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    voiceEnabledRef.current = voiceEnabled;
  }, [voiceEnabled]);

  useEffect(() => {
    accessibleVoiceModeRef.current = accessibleVoiceMode;
  }, [accessibleVoiceMode]);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    isThinkingRef.current = isThinking;
  }, [isThinking]);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    const onAccessibleChange = (e: Event) => {
      const custom = e as CustomEvent<{ enabled?: boolean }>;
      if (typeof custom.detail?.enabled === 'boolean') {
        setAccessibleVoiceMode(custom.detail.enabled);
        if (custom.detail.enabled) {
          setVoiceEnabled(true);
          try {
            localStorage.setItem(RAFIQI_VOICE_KEY, '1');
          } catch {
            // ignore
          }
        }
      }
    };
    window.addEventListener(ACCESSIBLE_VOICE_EVENT, onAccessibleChange);
    return () => window.removeEventListener(ACCESSIBLE_VOICE_EVENT, onAccessibleChange);
  }, []);

  useEffect(() => {
    return subscribeOfflineSpeech(setSpeechSnap);
  }, []);

  // Auto-grow multi-line composer up to ~3 lines (104px)
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 104)}px`;
  }, [input, isOpen]);

  const clearSilenceTimer = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
  }, []);

  const stopLiveDictation = useCallback(() => {
    clearSilenceTimer();
    const rec = recognitionRef.current;
    if (rec) {
      recognitionRef.current = null;
      try {
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        rec.stop();
      } catch {
        // ignore
      }
    }
    setIsDictating(false);
  }, [clearSilenceTimer]);

  useEffect(() => {
    return () => {
      stopLiveDictation();
    };
  }, [stopLiveDictation]);

  // Lock Rafiqi frame to visualViewport on mobile so opening/closing the keyboard
  // NEVER pushes the header bar off-screen; only the inner messages feed resizes!
  const [mobileViewportBox, setMobileViewportBox] = useState<{
    top: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') {
      setMobileViewportBox(null);
      return;
    }

    const syncViewport = () => {
      if (window.innerWidth >= 640) {
        setMobileViewportBox(null);
        return;
      }
      const vv = window.visualViewport;
      const top = vv ? Math.max(6, Math.round(vv.offsetTop + 6)) : 8;
      const height = vv
        ? Math.max(240, Math.round(vv.height - 12))
        : Math.max(240, window.innerHeight - 16);
      setMobileViewportBox({ top, height });
    };

    syncViewport();
    const vv = window.visualViewport;
    window.addEventListener('resize', syncViewport);
    vv?.addEventListener('resize', syncViewport);
    vv?.addEventListener('scroll', syncViewport);

    return () => {
      window.removeEventListener('resize', syncViewport);
      vv?.removeEventListener('resize', syncViewport);
      vv?.removeEventListener('scroll', syncViewport);
    };
  }, [isOpen]);

  const speakRafiqiMessage = useCallback(
    (msg: ChatMessageItem, toggleIfSame = false) => {
      const speakId = `rafiqi_${msg.id}`;
      if (!toggleIfSame && getOfflineSpeechSnapshot().speakingId === speakId) {
        return;
      }

      // True 9-language voice: honor active locale for all non-Quran narration (never Arabic when user chose EN/DE/ES/FR/TR/ID/IT/NL)
      const replyLang = locale !== 'ar' ? locale : msg.lang || locale;
      const replyIsAr = replyLang === 'ar';

      // If this message carries pre-resolved rich full-content segments (Full Story / Hadith / Adhkar / Prayer Times),
      // play them directly with zero truncation!
      if (msg.spokenSegments && msg.spokenSegments.length > 0) {
        const fullSegs: SpeechSegment[] = [...msg.spokenSegments];
        if (accessibleVoiceModeRef.current) {
          fullSegs.push({
            kind: 'tts',
            text: replyIsAr
              ? 'انتهيت. تحب نكمل اللي بعده، ولا نفتح الصفحة، ولا عندك طلب تاني؟'
              : 'All done. Would you like the next one, to open the page, or something else?',
            lang: replyLang,
            style: 'dua',
          });
        }
        speakStructuredSegments(speakId, fullSegs, {
          startFromBeginning: true,
          toggleIfSame,
        });
        return;
      }

      const segments: SpeechSegment[] = [];

      const hasQuranFinding = Boolean(msg.findings?.some((f) => f.kind === 'quran'));
      let introText = msg.text
        .replace(/https?:\/\/\S+/g, '')
        .replace(/[🎧✨🌙📖]/g, '')
        .trim();

      if (hasQuranFinding) {
        // Avoid TTS speaking bracketed Quranic text — Sheikh Muhammad Jibril recites it below
        introText = introText.replace(/﴿[^﴾]+﴾/g, '').replace(/\s+/g, ' ').trim();
      }

      if (introText) {
        segments.push({
          kind: 'tts',
          text: introText,
          lang: replyLang,
          style: 'dua',
        });
      }

      // Narrate EVERY source/finding sequentially (1st, 2nd, 3rd...) so nothing is skipped!
      const findings = msg.findings || [];
      const ordinalsAr = [
        'المصدر الأول',
        'المصدر الثاني',
        'المصدر الثالث',
        'المصدر الرابع',
        'المصدر الخامس',
      ];

      findings.slice(0, 5).forEach((item, idx) => {
        const ordLabel = replyIsAr
          ? ordinalsAr[idx] || `المصدر رقم ${idx + 1}`
          : `Source ${idx + 1}`;
        const headerLine = replyIsAr
          ? `${ordLabel}، من ${item.sectionLabel}، ${item.reference}.`
          : `${ordLabel}, from ${item.sectionLabel}, ${item.reference}.`;

        let qRef: QuranVerseRef | undefined;
        if (item.kind === 'quran') {
          if (item.surahNumber && item.ayahNumber) {
            qRef = { surah: item.surahNumber, fromAyah: item.ayahNumber };
          } else if (item.reference) {
            qRef = parseQuranRefFromSource(item.reference) || undefined;
          }
        }

        segments.push({
          kind: 'tts',
          text: headerLine,
          lang: replyLang,
          style: 'dua',
        });

        if (qRef) {
          // Real Sheikh Muhammad Jibril (#1) -> Mishary Alafasy (#2) recitation!
          segments.push({ kind: 'quran', ref: qRef });
          if (!replyIsAr && item.translatedSnippet) {
            segments.push({
              kind: 'tts',
              text: item.translatedSnippet.slice(0, 360),
              lang: replyLang,
              style: 'dua',
            });
          }
        } else {
          const cleanSnippet = (
            !replyIsAr && item.translatedSnippet ? item.translatedSnippet : item.snippet
          )
            .replace(/https?:\/\/\S+/g, '')
            .replace(/[🎧✨🌙📖]/g, '')
            .trim()
            .slice(0, 420);
          if (cleanSnippet && !introText.includes(cleanSnippet.slice(0, 32))) {
            segments.push({
              kind: 'tts',
              text: cleanSnippet,
              lang: replyLang,
              style: 'dua',
            });
          }
        }
      });

      if (findings.length > 0) {
        const multiPromptAr =
          findings.length === 1
            ? 'تحب أقرألك المصدر ده بالكامل هنا، ولا أفتحلك الصفحة، ولا تقصد حاجة تانية؟'
            : findings.length === 2
              ? 'عندي لك مصدرين. تحب أقرألك الأول ولا الثاني بالكامل هنا، ولا أفتحلك الصفحة، ولا مش ده اللي تقصده وأشوفلك غيره؟'
              : `عندي لك ${formatDigits(Math.min(findings.length, 5), true)} مصادر. تحب أقرألك الأول ولا الثاني ولا الثالث بالكامل هنا، ولا مش ده اللي تقصده وأدورلك على حاجة تانية؟`;
        const multiPromptEn =
          findings.length === 1
            ? 'Would you like me to read this source in full here, open the page, or look for something else?'
            : `I found ${Math.min(findings.length, 5)} sources. Say first, second, or third to hear it in full, or say not this one for another.`;

        segments.push({
          kind: 'tts',
          text: accessibleVoiceModeRef.current
            ? replyIsAr
              ? multiPromptAr
              : multiPromptEn
            : replyIsAr
              ? 'ويمكنك الضغط على اقرأ هنا للاستماع للنص الكامل، أو عرض المصدر.'
              : 'Tap Read here for the full text, or Open Source.',
          lang: replyLang,
          style: 'dua',
        });
      }

      if (msg.numberedChoices && msg.numberedChoices.length > 0) {
        const spokenChoices = msg.numberedChoices
          .map((c) =>
            replyIsAr
              ? `رقم ${formatDigits(c.number, true)}: ${c.labelAr}`
              : `Number ${c.number}: ${c.labelEn}`
          )
          .join('، ');
        segments.push({
          kind: 'tts',
          text: replyIsAr
            ? `${spokenChoices}. فقط قل الرقم المطلوب أو اضغط عليه.`
            : `${spokenChoices}. Just say or tap the number you want.`,
          lang: replyLang,
          style: 'dua',
        });
      }

      if (msg.clarification?.prompt) {
        const clarOptions = msg.clarification.options
          .slice(0, 4)
          .map((opt, idx) =>
            replyIsAr ? `رقم ${formatDigits(idx + 1, true)}: ${opt.label}` : `Number ${idx + 1}: ${opt.label}`
          )
          .join('، ');
        segments.push({
          kind: 'tts',
          text: clarOptions ? `${msg.clarification.prompt} ${clarOptions}` : msg.clarification.prompt,
          lang: replyLang,
          style: 'dua',
        });
      }

      if (segments.length === 0) return;

      speakStructuredSegments(speakId, segments, {
        startFromBeginning: true,
        toggleIfSame,
      });
    },
    [lang, locale]
  );

  const handleToggleRafiqiVoice = useCallback(() => {
    const next = !voiceEnabledRef.current;
    voiceEnabledRef.current = next;
    setVoiceEnabled(next);
    try {
      localStorage.setItem(RAFIQI_VOICE_KEY, next ? '1' : '0');
    } catch {
      // ignore
    }
    if (!next) {
      stopOfflineSpeech();
    }
  }, []);

  // Query existing permission status silently on mount / open (no prompt!)
  useEffect(() => {
    void queryUnifiedPermissionsStatus().then((st) => {
      setMicPermState(st.mic);
    });
  }, [isOpen]);

  // Keep warm echo-cancelled mic stream alive once Hands-Free Mode is active
  useEffect(() => {
    if (!accessibleVoiceMode) {
      stopVoiceBargeInMonitor();
      return;
    }
    if (isOpen && micPermState === 'granted') {
      void ensureMicStreamOnce();
    }
  }, [accessibleVoiceMode, isOpen, micPermState]);

  // True Voice Barge-In: while Rafiqi is speaking in Hands-Free Mode, speaking naturally
  // immediately interrupts Rafiqi and opens listening without touching the screen!
  useEffect(() => {
    const isRafiqiSpeaking = Boolean(speechSnap.speakingId?.startsWith('rafiqi_'));
    if (isOpen && accessibleVoiceMode && isRafiqiSpeaking && !isDictating) {
      startVoiceBargeInMonitor(() => {
        if (!isOpenRef.current || !accessibleVoiceModeRef.current) return;
        startLiveDictationRef.current();
      });
      return () => {
        stopVoiceBargeInMonitor();
      };
    }
    stopVoiceBargeInMonitor();
  }, [isOpen, accessibleVoiceMode, speechSnap.speakingId, isDictating]);

  // Clean up warm stream only on component unmount
  useEffect(() => {
    return () => {
      releaseWarmMicStream();
    };
  }, []);

  const startLiveDictation = useCallback(
    async (preserveExistingInput = false) => {
      setMicNotice(null);
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setMicNotice(
          isAr
            ? 'الإملاء الصوتي المباشر يتطلب متصفح Chrome أو Edge أو Safari.'
            : 'Live voice typing requires Chrome, Edge, or Safari.'
        );
        return;
      }

      // Silence Rafiqi immediately so user can interrupt mid-speech anytime!
      stopVoiceBargeInMonitor();
      suppressAutoRelistenRef.current = true;
      stopOfflineSpeech();
      clearSilenceTimer();

      // Persistent warm echo-cancelled mic stream is strictly for Hands-Free Mode ONLY
      if (accessibleVoiceModeRef.current) {
        const micRes = await ensureMicStreamOnce();
        if (!micRes.ok) {
          if (micRes.error === 'denied') {
            setMicPermState('denied');
            setMicNotice(
              isAr
                ? 'تم رفض إذن الميكروفون. اسمح به مرة واحدة من إعدادات المتصفح ليعمل رفيقي بدون لمس.'
                : 'Microphone permission was denied. Please allow it once in your browser settings.'
            );
            return;
          }
        } else {
          setMicPermState('granted');
        }
      }

      try {
        if (recognitionRef.current) {
          try {
            recognitionRef.current.abort();
          } catch {
            // ignore
          }
          recognitionRef.current = null;
        }

        const rec = new Ctor();
        rec.lang = getSpeechRecognitionLocale(locale);
        rec.continuous = true;
        rec.interimResults = true;

        dictationPrefixRef.current = preserveExistingInput ? input.trim() : '';
        dictationFinalRef.current = '';
        latestDictatedTextRef.current = dictationPrefixRef.current;

        rec.onresult = (ev: BrowserSpeechRecognitionEvent) => {
          autoRestartCountRef.current = 0;
          let interim = '';
          for (let i = ev.resultIndex; i < ev.results.length; i += 1) {
            const res = ev.results[i];
            const text = res?.[0]?.transcript || '';
            if (res.isFinal) {
              dictationFinalRef.current = `${dictationFinalRef.current} ${text}`.trim();
            } else {
              interim = `${interim} ${text}`.trim();
            }
          }
          const combined = [
            dictationPrefixRef.current,
            dictationFinalRef.current,
            interim,
          ]
            .filter(Boolean)
            .join(' ')
            .replace(/\s+/g, ' ');
          latestDictatedTextRef.current = combined;
          setInput(combined);

          if (accessibleVoiceModeRef.current && combined.trim()) {
            const { triggered, cleaned } = extractExplicitSendTrigger(combined);
            if (triggered && cleaned) {
              playHandsFreeCue('sent');
              stopLiveDictation();
              setInput('');
              void handleSendMessageRef.current(cleaned);
              return;
            }
            // Minimum 3 full seconds (3000ms) of silence before auto-sending so user can breathe comfortably
            clearSilenceTimer();
            silenceTimerRef.current = window.setTimeout(() => {
              const readyText = latestDictatedTextRef.current.trim();
              if (!readyText || isThinkingRef.current) return;
              playHandsFreeCue('sent');
              stopLiveDictation();
              setInput('');
              void handleSendMessageRef.current(readyText);
            }, ACCESSIBLE_SILENCE_MS);
          }
        };

        rec.onerror = (ev) => {
          if (ev?.error === 'not-allowed' || ev?.error === 'service-not-allowed') {
            setMicPermState('denied');
            setMicNotice(
              isAr
                ? 'يرجى السماح بإذن الميكروفون مرة واحدة من المتصفح للوضع الصوتي الميسّر.'
                : 'Please allow microphone permission once in your browser.'
            );
            stopLiveDictation();
            return;
          }
          // Ignore benign 'no-speech' / 'aborted' errors in Hands-Free Mode so user isn't annoyed
          if (ev?.error !== 'no-speech' && ev?.error !== 'aborted') {
            stopLiveDictation();
          }
        };

        rec.onend = () => {
          clearSilenceTimer();
          recognitionRef.current = null;
          setIsDictating(false);

          // If user dictated text right before browser closed SpeechRecognition, auto-send cleanly!
          const pendingText = latestDictatedTextRef.current.trim();
          if (accessibleVoiceModeRef.current && pendingText && !isThinkingRef.current) {
            latestDictatedTextRef.current = '';
            setInput('');
            playHandsFreeCue('sent');
            void handleSendMessageRef.current(pendingText);
            return;
          }

          // Graceful auto-recovery in Hands-Free Mode if browser timed out silently
          if (
            accessibleVoiceModeRef.current &&
            isOpenRef.current &&
            !isThinkingRef.current &&
            !getOfflineSpeechSnapshot().speakingId &&
            !suppressAutoRelistenRef.current &&
            autoRestartCountRef.current < 3
          ) {
            autoRestartCountRef.current += 1;
            window.setTimeout(() => {
              if (
                accessibleVoiceModeRef.current &&
                isOpenRef.current &&
                !isThinkingRef.current &&
                !recognitionRef.current &&
                !getOfflineSpeechSnapshot().speakingId
              ) {
                startLiveDictationRef.current();
              }
            }, 420);
          }
        };

        recognitionRef.current = rec;
        rec.start();
        setIsDictating(true);
        if (accessibleVoiceModeRef.current) {
          playHandsFreeCue('listen');
        }
      } catch {
        stopLiveDictation();
        setMicNotice(
          isAr
            ? 'تعذّر بدء الإملاء الصوتي حالياً.'
            : 'Could not start voice typing right now.'
        );
      }
    },
    [clearSilenceTimer, input, isAr, locale, micPermState, stopLiveDictation]
  );

  useEffect(() => {
    startLiveDictationRef.current = () => {
      void startLiveDictation(false);
    };
  }, [startLiveDictation]);

  const handleToggleLiveDictation = useCallback(() => {
    if (isDictating) {
      suppressAutoRelistenRef.current = true;
      stopLiveDictation();
      inputRef.current?.focus();
      return;
    }
    void startLiveDictation(!accessibleVoiceModeRef.current);
  }, [isDictating, startLiveDictation, stopLiveDictation]);

  const handleGrantUnifiedPermissionsOnce = useCallback(async () => {
    setMicNotice(null);
    const status = await requestUnifiedHandsFreePermissions(true);
    setMicPermState(status.mic);
    if (status.mic === 'granted') {
      playHandsFreeCue('listen');
      if (accessibleVoiceModeRef.current && isOpenRef.current && !isDictating) {
        startLiveDictationRef.current();
      }
    } else if (status.mic === 'denied') {
      setMicNotice(
        isAr
          ? 'تم رفض إذن الميكروفون من المتصفح — يمكنك تفعيله من أيقونة القفل أعلى العنوان.'
          : 'Microphone permission was denied — enable it from the browser address bar lock icon.'
      );
    }
  }, [isAr, isDictating]);

  const handleToggleAccessibleVoice = useCallback(async () => {
    const next = !accessibleVoiceModeRef.current;
    accessibleVoiceModeRef.current = next;
    setAccessibleVoiceMode(next);
    saveAccessibleVoiceMode(next);
    if (next) {
      voiceEnabledRef.current = true;
      setVoiceEnabled(true);
      try {
        localStorage.setItem(RAFIQI_VOICE_KEY, '1');
      } catch {
        // ignore
      }
      // Request one-time unified permissions (Mic + Notifications) right on activation!
      const status = await requestUnifiedHandsFreePermissions(true);
      setMicPermState(status.mic);
      autoRestartCountRef.current = 0;
      suppressAutoRelistenRef.current = false;
      speakStructuredSegments(
        `rafiqi_accessible_intro_${Date.now()}`,
        [
          {
            kind: 'tts',
            text: isAr
              ? 'تم تفعيل الوضع الصوتي الحر في رفيقي وحفظ إذن الميكروفون. تكلّم بحرية تامة، وتقدر تقاطعني بصوتك في أي لحظة. قل لي شغّل سورة كذا، أو اقرأ أذكار الصباح، أو مواقيت الصلاة، أو احكي لي حكاية، أو اسأل عن أي حديث وهقرأهولك بالكامل فوراً.'
              : 'Hands-free voice mode is now active with persistent microphone access. Speak naturally and interrupt me by voice anytime. Ask me to play any Surah, read morning Adhkar, prayer times, stories, or any Hadith in full.',
            lang: locale,
            style: 'dua',
          },
        ],
        { startFromBeginning: true }
      );
    } else {
      suppressAutoRelistenRef.current = true;
      stopLiveDictation();
      releaseWarmMicStream();
    }
  }, [isAr, locale, stopLiveDictation]);

  // Auto-relisten after Rafiqi finishes speaking while Accessible Voice Mode is ON
  useEffect(() => {
    const prevId = prevSpeakingIdRef.current;
    const currId = speechSnap.speakingId;
    prevSpeakingIdRef.current = currId;

    if (
      prevId?.startsWith('rafiqi_') &&
      !currId &&
      isOpenRef.current &&
      accessibleVoiceModeRef.current &&
      !isThinkingRef.current &&
      !isDictating
    ) {
      if (suppressAutoRelistenRef.current) {
        suppressAutoRelistenRef.current = false;
        return;
      }
      const t = window.setTimeout(() => {
        if (
          isOpenRef.current &&
          accessibleVoiceModeRef.current &&
          !isThinkingRef.current &&
          !recognitionRef.current &&
          !bgPlaying
        ) {
          autoRestartCountRef.current = 0;
          startLiveDictationRef.current();
        }
      }, 480);
      return () => window.clearTimeout(t);
    }
  }, [speechSnap.speakingId, isDictating, bgPlaying]);

  // Allow Spacebar (outside inputs) to interrupt Rafiqi & start listening immediately in Accessible Voice Mode
  useEffect(() => {
    if (!isOpen || !accessibleVoiceMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'BUTTON') return;
      e.preventDefault();
      startLiveDictationRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, accessibleVoiceMode]);

  // Free drag-and-drop position for the floating Rafiqi avatar (saved offline)
  const [avatarPos, setAvatarPos] = useState<{ x: number; y: number } | null>(() => {
    try {
      const raw = localStorage.getItem(RAFIQI_POS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { x?: number; y?: number };
      if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
        return { x: parsed.x, y: parsed.y };
      }
      return null;
    } catch {
      return null;
    }
  });
  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);
  const [isDraggingAvatar, setIsDraggingAvatar] = useState(false);

  const clampAvatarPos = useCallback((x: number, y: number) => {
    if (typeof window === 'undefined') return { x, y };
    const size = window.innerWidth < 640 ? 72 : 98;
    const minX = 8;
    const minY = 70;
    const maxX = Math.max(minX, window.innerWidth - size - 8);
    const maxY = Math.max(minY, window.innerHeight - size - 12);
    return {
      x: Math.min(maxX, Math.max(minX, x)),
      y: Math.min(maxY, Math.max(minY, y)),
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      setAvatarPos((prev) => (prev ? clampAvatarPos(prev.x, prev.y) : prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [clampAvatarPos]);

  const handleAvatarPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: rect.left,
      origY: rect.top,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleAvatarPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startClientX;
    const dy = e.clientY - d.startClientY;
    if (!d.moved && Math.hypot(dx, dy) > 6) {
      d.moved = true;
      setIsDraggingAvatar(true);
    }
    if (d.moved) {
      const next = clampAvatarPos(d.origX + dx, d.origY + dy);
      setAvatarPos(next);
    }
  };

  const handleAvatarPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (d.moved) {
      setIsDraggingAvatar(false);
      const finalPos = clampAvatarPos(
        d.origX + (e.clientX - d.startClientX),
        d.origY + (e.clientY - d.startClientY)
      );
      setAvatarPos(finalPos);
      try {
        localStorage.setItem(RAFIQI_POS_KEY, JSON.stringify(finalPos));
      } catch {
        // ignore
      }
    } else {
      setIsOpen(true);
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  };

  // Inject an unread support reply into Rafiqi's chat stream & mark read immediately
  const deliverSupportReplyInChat = useCallback(
    (record: ChatbotUnansweredRecord) => {
      if (!record.adminReply) return;
      const msgId = `support_reply_${record.id}`;
      const formatted = isAr
        ? `تم التواصل مع الدعم الفني — وهذه إجابة الدعم عليك:\n\n${record.adminReply}`
        : `Support has replied to your question:\n\n${record.adminReply}`;
      const replyMsg: ChatMessageItem = {
        id: msgId,
        role: 'assistant',
        text: formatted,
        lang: record.lang || lang,
        createdAt: record.repliedAt || new Date().toISOString(),
        supportReplyMeta: {
          ticketId: record.id,
          originalQuestion: record.questionText,
          repliedBy: record.repliedBy,
        },
      };
      let added = false;
      setMessages((prev) => {
        if (prev.some((m) => m.id === msgId)) return prev;
        added = true;
        return [...prev, replyMsg];
      });
      if (added && voiceEnabledRef.current) {
        speakRafiqiMessage(replyMsg);
      }
      void markSupportReplyRead(record.id);
    },
    [isAr, lang, markSupportReplyRead, speakRafiqiMessage]
  );

  // Listen for Notification Bell click on a Support Reply -> open Rafiqi & deliver immediately
  useEffect(() => {
    const onOpenReply = (e: Event) => {
      const custom = e as CustomEvent<{ record?: ChatbotUnansweredRecord }>;
      setIsOpen(true);
      if (custom.detail?.record) {
        deliverSupportReplyInChat(custom.detail.record);
      }
      setTimeout(() => listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 120);
    };
    window.addEventListener(OPEN_RAFIQI_REPLY_EVENT, onOpenReply);
    return () => window.removeEventListener(OPEN_RAFIQI_REPLY_EVENT, onOpenReply);
  }, [deliverSupportReplyInChat]);

  // Whenever user opens Rafiqi while there are unread support replies, deliver them right away and mark read!
  useEffect(() => {
    if (!isOpen || myUnreadReplies.length === 0) return;
    for (const rec of myUnreadReplies) {
      deliverSupportReplyInChat(rec);
    }
  }, [isOpen, myUnreadReplies, deliverSupportReplyInChat]);

  useEffect(() => {
    const handleOpenEvent = (ev: Event) => {
      const prompt = (ev as CustomEvent<{ prompt?: string }>).detail?.prompt;
      setIsOpen(true);
      if (prompt && typeof prompt === 'string' && prompt.trim()) {
        const cleanPrompt = prompt.trim();
        window.setTimeout(() => {
          void handleSendMessageRef.current(cleanPrompt);
        }, 120);
      } else {
        window.setTimeout(() => inputRef.current?.focus(), 120);
      }
    };
    window.addEventListener('zahed:open-assistant', handleOpenEvent);
    window.addEventListener('zahed:open-rafiqi', handleOpenEvent);

    // Consume any prompt or open trigger fired before Rafiqi lazy-mounted
    const win = window as unknown as {
      __zahedPendingRafiqiPrompt?: string;
      __zahedAutoOpenRafiqi?: boolean;
    };
    if (win.__zahedPendingRafiqiPrompt) {
      const pendingPrompt = win.__zahedPendingRafiqiPrompt;
      delete win.__zahedPendingRafiqiPrompt;
      delete win.__zahedAutoOpenRafiqi;
      setIsOpen(true);
      window.setTimeout(() => {
        void handleSendMessageRef.current(pendingPrompt);
      }, 180);
    } else if (win.__zahedAutoOpenRafiqi) {
      delete win.__zahedAutoOpenRafiqi;
      setIsOpen(true);
      window.setTimeout(() => inputRef.current?.focus(), 140);
    }

    return () => {
      window.removeEventListener('zahed:open-assistant', handleOpenEvent);
      window.removeEventListener('zahed:open-rafiqi', handleOpenEvent);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // ignore
    }
  }, [messages]);

  // Detect new calendar day when an existing chat session is still open -> ask user if they want a fresh chat
  useEffect(() => {
    if (!isOpen || messages.length === 0) {
      if (messages.length === 0) setNewDayPromptOpen(false);
      return;
    }
    const today = getLocalTodayIso();
    let storedDay = '';
    try {
      storedDay = localStorage.getItem(HISTORY_SESSION_DAY_KEY) || '';
    } catch {
      storedDay = '';
    }
    if (!storedDay) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg?.createdAt && typeof lastMsg.createdAt === 'string') {
        storedDay = lastMsg.createdAt.slice(0, 10);
      }
    }
    if (storedDay && storedDay !== today) {
      setNewDayPromptOpen(true);
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isThinking, isOpen]);

  const activeEncyclopediaId = useMemo(() => {
    if (route.view === 'encyclopedia') return route.slug;
    if (route.view === 'search') return 'global-search';
    return undefined;
  }, [route]);

  const pageContextKey = useMemo(() => {
    if (route.view === 'encyclopedia') return `encyclopedia:${route.slug}`;
    if (route.view === 'entry') return `entry:${route.id}`;
    return route.view;
  }, [route]);

  const suggestedQuestions = useMemo(() => {
    const key = activeEncyclopediaId || 'home';
    const custom = settings.suggestedByEncyclopedia?.[key];
    const fallback = DEFAULT_SUGGESTED_BY_ENC[key] || DEFAULT_SUGGESTED_BY_ENC.home;
    const pool = custom?.[lang]?.length ? custom[lang] : fallback[lang];
    return pool.slice(0, 3);
  }, [activeEncyclopediaId, settings.suggestedByEncyclopedia, lang]);

  const effectiveUserName = profile?.displayName || user?.displayName || '';

  const userContext = useMemo<ChatbotUserContext>(
    () => ({
      isSignedIn: Boolean(user),
      displayName: effectiveUserName || undefined,
      email: profile?.email || user?.email || undefined,
      gender: profile?.gender,
      age: calculateAgeFromBirthDate(profile?.birthDate),
      role: user ? role : 'guest',
      country: profile?.country,
      bio: profile?.bio,
      bookmarksCount: bookmarks.length,
    }),
    [user, effectiveUserName, profile, role, bookmarks.length]
  );

  const welcomeMessage = useMemo(() => {
    const addr = buildUserAddressing(userContext);
    return addr.firstName
      ? uiStrings.rafiqiWelcomeNamed(addr.firstName)
      : uiStrings.rafiqiWelcomeGuest;
  }, [uiStrings, userContext]);

  const handleSendMessage = useCallback(
    async (overrideText?: string) => {
      const raw = (overrideText ?? input).trim();
      if (!raw || isThinking) return;

      stopLiveDictation();
      setMicNotice(null);
      suppressAutoRelistenRef.current = false;

      const queueQuranLaunchMode = (
        launchMode: 'read_only' | 'read_and_listen',
        surahNumber?: number
      ) => {
        try {
          let targetSurah = surahNumber;
          let targetAyah = 1;
          if (!targetSurah) {
            const savedRaw = localStorage.getItem('zahed_quran_last_position_v1');
            if (savedRaw) {
              const saved = JSON.parse(savedRaw) as { surahNumber?: number; ayahNumber?: number };
              if (saved.surahNumber) targetSurah = saved.surahNumber;
              if (saved.ayahNumber) targetAyah = saved.ayahNumber;
            }
          }
          sessionStorage.setItem(
            'zahed_quran_jump_target',
            JSON.stringify({
              surah: targetSurah || 1,
              ayah: targetAyah || 1,
              launchMode,
            })
          );
        } catch {
          // ignore storage errors
        }
      };

      // Interactive Multi-Book Tafsir & Voice Reading (Works in ALL 9 Languages, Voice & Text!)
      const runRafiqiTafsirFetch = async (
        surahNumber: number,
        ayahNumber: number,
        bookId: RafiqiTafsirBookId,
        appendUserBubbleText: string | null,
      ) => {
        if (!overrideText) setInput('');
        if (appendUserBubbleText) {
          const uMsg: ChatMessageItem = {
            id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            role: 'user',
            text: appendUserBubbleText,
            lang,
            createdAt: new Date().toISOString(),
          };
          setMessages((prev) => [...prev, uMsg]);
        }
        setIsThinking(true);
        handsFreeContextRef.current.pendingTafsirVerse = { surahNumber, ayahNumber };
        try {
          const res = await fetchRafiqiTafsirText(
            surahNumber,
            ayahNumber,
            bookId,
            locale,
          );
          const tafsirSegs: SpeechSegment[] = [
            {
              kind: 'quran',
              ref: {
                surah: res.surahNumber,
                fromAyah: res.ayahNumber,
                toAyah: res.ayahNumber,
              },
            },
            {
              kind: 'tts',
              text: res.spokenText,
              lang: locale,
              style: 'scholar',
            },
          ];
          const assistantMsg: ChatMessageItem = {
            id: `a_${Date.now() + 1}`,
            role: 'assistant',
            text: res.displayText,
            lang,
            createdAt: new Date().toISOString(),
            spokenSegments: tafsirSegs,
            numberedChoices: res.followUpChoices,
          };
          setMessages((prev) => [...prev, assistantMsg]);
          if (voiceEnabledRef.current || accessibleVoiceModeRef.current) {
            speakRafiqiMessage(assistantMsg);
          }
        } catch {
          const errMsg: ChatMessageItem = {
            id: `a_${Date.now() + 1}`,
            role: 'assistant',
            text: isAr
              ? 'تعذر تحميل التفسير حالياً، يرجى المحاولة مرة أخرى.'
              : 'Could not load the Tafsir right now. Please try again.',
            lang,
            createdAt: new Date().toISOString(),
          };
          setMessages((prev) => [...prev, errMsg]);
        } finally {
          setIsThinking(false);
        }
      };

      // 1) Internal Tafsir Choice Selection (from tapping or speaking a choice number)
      const internalTafsir = parseInternalTafsirCommand(raw);
      if (internalTafsir) {
        await runRafiqiTafsirFetch(
          internalTafsir.surahNumber,
          internalTafsir.ayahNumber,
          internalTafsir.bookId,
          null,
        );
        return;
      }

      // 2) Follow-Up Book Switch (user already asked about a verse and now names a Tafsir book)
      const pendingVerse = handsFreeContextRef.current.pendingTafsirVerse;
      const directBookPick = detectRequestedTafsirBook(raw);
      if (pendingVerse && directBookPick && !resolveTafsirTargetVerse(raw)?.fromActiveMushaf) {
        // If user mentioned a different verse, resolve it; otherwise keep pendingVerse
        const maybeNewVerse = resolveTafsirTargetVerse(raw);
        const target =
          maybeNewVerse && !maybeNewVerse.fromActiveMushaf
            ? maybeNewVerse
            : pendingVerse;
        await runRafiqiTafsirFetch(
          target.surahNumber,
          target.ayahNumber,
          directBookPick,
          raw,
        );
        return;
      }
      if (pendingVerse && directBookPick) {
        await runRafiqiTafsirFetch(
          pendingVerse.surahNumber,
          pendingVerse.ayahNumber,
          directBookPick,
          raw,
        );
        return;
      }

      // 3) New Tafsir Explanation Request ("فسر لي آية الكرسي", "فسر لي الآية دي", "explain 2:255")
      if (isTafsirExplainIntent(raw)) {
        const target = resolveTafsirTargetVerse(raw);
        if (target) {
          handsFreeContextRef.current.pendingTafsirVerse = {
            surahNumber: target.surahNumber,
            ayahNumber: target.ayahNumber,
          };
          if (directBookPick) {
            await runRafiqiTafsirFetch(
              target.surahNumber,
              target.ayahNumber,
              directBookPick,
              raw,
            );
            return;
          }
          if (!overrideText) setInput('');
          const uMsg: ChatMessageItem = {
            id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            role: 'user',
            text: raw,
            lang,
            createdAt: new Date().toISOString(),
          };
          const menu = buildTafsirBookMenuPrompt(
            target.surahNumber,
            target.ayahNumber,
            locale,
          );
          const menuMsg: ChatMessageItem = {
            id: `a_${Date.now() + 1}`,
            role: 'assistant',
            text: menu.text,
            lang,
            createdAt: new Date().toISOString(),
            numberedChoices: menu.numberedChoices,
            spokenSegments: [
              {
                kind: 'tts',
                text: menu.spokenIntro,
                lang: locale,
                style: 'dua',
              },
            ],
          };
          setMessages((prev) => [...prev, uMsg, menuMsg]);
          if (voiceEnabledRef.current || accessibleVoiceModeRef.current) {
            speakRafiqiMessage(menuMsg);
          }
          return;
        }
      }

      // Full-App Natural Intent & Voice Navigation Commands
      // Conversational hands-free controls (source picking/rejection, follow-ups, page flips)
      // are strictly enabled ONLY when Hands-Free Mode (`accessibleVoiceMode`) is ON!
      const voiceCmd = resolveVoiceNavigationCommand(raw, {
        handsFreeActive: accessibleVoiceModeRef.current,
      });
      if (voiceCmd) {
        if (voiceCmd.kind === 'stop_speaking') {
          if (!overrideText) setInput('');
          suppressAutoRelistenRef.current = true;
          stopOfflineSpeech();
          return;
        }

        // Numbered Choice Selection ("1", "١", "واحد", "الأول", "رقم ٢", etc.)
        if (voiceCmd.kind === 'select_choice') {
          const lastAssistant = [...messagesRef.current]
            .reverse()
            .find(
              (m) =>
                m.role === 'assistant' &&
                ((m.numberedChoices && m.numberedChoices.length > 0) ||
                  (m.clarification && m.clarification.options.length > 0) ||
                  (m.findings && m.findings.length > 0))
            );

          if (lastAssistant?.numberedChoices?.length) {
            const picked = lastAssistant.numberedChoices.find((c) => c.number === voiceCmd.number);
            if (picked) {
              if (!overrideText) setInput('');
              const uMsg: ChatMessageItem = {
                id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                role: 'user',
                text: raw,
                lang,
                createdAt: new Date().toISOString(),
              };
              if (picked.query) {
                setMessages((prev) => [...prev, uMsg]);
                void handleSendMessageRef.current(picked.query);
                return;
              }
              if (picked.launchMode) {
                queueQuranLaunchMode(picked.launchMode, picked.surahNumber);
              }
              const confirmMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: isAr ? picked.confirmAr : picked.confirmEn,
                lang,
                createdAt: new Date().toISOString(),
              };
              setMessages((prev) => [...prev, uMsg, confirmMsg]);
              if (picked.route) navigate(picked.route);
              if (voiceEnabledRef.current) speakRafiqiMessage(confirmMsg);
              if (!accessibleVoiceModeRef.current && window.innerWidth < 768) {
                window.setTimeout(() => setIsOpen(false), 650);
              }
              return;
            }
          }

          if (lastAssistant?.clarification?.options?.length) {
            const opt = lastAssistant.clarification.options[voiceCmd.number - 1];
            if (opt) {
              if (!overrideText) setInput('');
              void handleSendMessageRef.current(opt.query);
              return;
            }
          }

          if (lastAssistant?.findings?.length) {
            const target = lastAssistant.findings[voiceCmd.number - 1];
            if (target) {
              if (!overrideText) setInput('');
              const uMsg: ChatMessageItem = {
                id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                role: 'user',
                text: raw,
                lang,
                createdAt: new Date().toISOString(),
              };
              const confirmMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: isAr
                  ? `حاضر، فتحتلك المصدر رقم ${formatDigits(voiceCmd.number, true)}: ${target.reference}`
                  : `Opening source #${voiceCmd.number}: ${target.reference}`,
                lang,
                createdAt: new Date().toISOString(),
              };
              setMessages((prev) => [...prev, uMsg, confirmMsg]);
              if (target.route) navigate(target.route);
              if (voiceEnabledRef.current) speakRafiqiMessage(confirmMsg);
              return;
            }
          }
          // If no active numbered list exists, fall through to normal search cleanly
        } else {
          if (!overrideText) setInput('');
          const cmdUserMsg: ChatMessageItem = {
            id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            role: 'user',
            text: raw,
            lang,
            createdAt: new Date().toISOString(),
          };

          // Exact Surah + Ayah / Ayah Range Recitation ("سورة البقرة من آية ١ لآية ٥", "سورة يس آية ٣٦")
          if (voiceCmd.kind === 'recite_ayah_range') {
            stopOfflineSpeech();
            const isSingle = voiceCmd.fromAyah === voiceCmd.toAyah;
            const rangeLabelAr = isSingle
              ? `${voiceCmd.surahNameAr} — الآية ${formatDigits(voiceCmd.fromAyah, true)}`
              : `${voiceCmd.surahNameAr} — من الآية ${formatDigits(voiceCmd.fromAyah, true)} إلى الآية ${formatDigits(voiceCmd.toAyah, true)}`;
            const rangeLabelEn = isSingle
              ? `${voiceCmd.surahNameEn} — Ayah ${voiceCmd.fromAyah}`
              : `${voiceCmd.surahNameEn} — Ayahs ${voiceCmd.fromAyah} to ${voiceCmd.toAyah}`;

            try {
              sessionStorage.setItem(
                'zahed_quran_jump_target',
                JSON.stringify({
                  surah: voiceCmd.surahNumber,
                  ayah: voiceCmd.fromAyah,
                  launchMode: 'read_and_listen',
                })
              );
            } catch {
              // ignore storage errors
            }
            const detail: HandsFreePageControlDetail = {
              action: 'goto_ayah',
              surahNumber: voiceCmd.surahNumber,
              fromAyah: voiceCmd.fromAyah,
              toAyah: voiceCmd.toAyah,
            };
            window.dispatchEvent(new CustomEvent(HANDSFREE_PAGE_CONTROL_EVENT, { detail }));

            const segs: SpeechSegment[] = [
              {
                kind: 'tts',
                text: isAr
                  ? `حاضر، تلاوة ${rangeLabelAr} بصوت الشيخ محمد جبريل.`
                  : `Reciting ${rangeLabelEn}.`,
                lang: locale,
                style: 'dua',
              },
              {
                kind: 'quran',
                ref: {
                  surah: voiceCmd.surahNumber,
                  fromAyah: voiceCmd.fromAyah,
                  toAyah: voiceCmd.toAyah,
                },
              },
            ];

            handsFreeContextRef.current.lastRoute = {
              view: 'encyclopedia',
              slug: 'quran',
              branchId: 'mushaf',
            };
            const ayahMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr
                ? `📖 ${rangeLabelAr}\nجارٍ التلاوة الآن وفتح الموضع في المصحف الشريف.`
                : `📖 ${rangeLabelEn}\nReciting now and opening in the Holy Mushaf.`,
              lang,
              createdAt: new Date().toISOString(),
              spokenSegments: segs,
            };
            setMessages((prev) => [...prev, cmdUserMsg, ayahMsg]);
            navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
            if (voiceEnabledRef.current) speakRafiqiMessage(ayahMsg);
            return;
          }

          // Live Page Flipping in Hands-Free Mode ("اقلب لي الصفحة", "الصفحة اللي قبلها")
          if (voiceCmd.kind === 'page_flip') {
            const detail: HandsFreePageControlDetail = {
              action: voiceCmd.direction === 'next' ? 'next_page' : 'prev_page',
            };
            window.dispatchEvent(new CustomEvent(HANDSFREE_PAGE_CONTROL_EVENT, { detail }));
            const flipMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text:
                voiceCmd.direction === 'next'
                  ? isAr
                    ? 'حاضر، قلبتلك للصفحة التالية.'
                    : 'Flipped to the next page.'
                  : isAr
                    ? 'حاضر، رجعتلك للصفحة السابقة.'
                    : 'Went back to the previous page.',
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, flipMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(flipMsg);
            return;
          }

          // Pick Specific Source by Ordinal ("لا هات لي الأولاني / التاني / التالت / افتح التاني")
          if (voiceCmd.kind === 'pick_finding_by_index') {
            const ctx = handsFreeContextRef.current;
            const target = ctx.lastFindings[voiceCmd.index];
            if (target) {
              ctx.findingCursor = voiceCmd.index;
              if (voiceCmd.openPage) {
                const openMsg: ChatMessageItem = {
                  id: `a_${Date.now() + 1}`,
                  role: 'assistant',
                  text: isAr
                    ? `حاضر، فتحتلك المصدر رقم ${formatDigits(voiceCmd.index + 1, true)}: ${target.reference}`
                    : `Opening source #${voiceCmd.index + 1}: ${target.reference}`,
                  lang,
                  createdAt: new Date().toISOString(),
                };
                setMessages((prev) => [...prev, cmdUserMsg, openMsg]);
                if (target.route) navigate(target.route);
                if (voiceEnabledRef.current) speakRafiqiMessage(openMsg);
                return;
              }
              const resolved = resolveFullContentFromFinding(target, locale);
              ctx.lastFullContent = resolved;
              ctx.lastRoute = resolved.route || target.route || null;
              const fullMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: resolved.displayText,
                lang,
                createdAt: new Date().toISOString(),
                spokenSegments: resolved.segments,
              };
              setMessages((prev) => [...prev, cmdUserMsg, fullMsg]);
              if (voiceEnabledRef.current) speakRafiqiMessage(fullMsg);
              return;
            }
            const noneMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr
                ? `عدد المصادر المتاحة حالياً هو ${formatDigits(ctx.lastFindings.length, true)} فقط. قل لي اسم الموضوع أو الآية اللي تقصدها وهجيبهالك فوراً.`
                : `Only ${ctx.lastFindings.length} sources are available right now. Tell me what you'd like to search for next.`,
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, noneMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(noneMsg);
            return;
          }

          // Reject Current Source / Ask for Another / Correct Intent ("لا مش هو ده شوف غيره", "لا أنا أقصد ...")
          if (voiceCmd.kind === 'reject_finding_show_other') {
            if (voiceCmd.refinedHint) {
              setMessages((prev) => [...prev, cmdUserMsg]);
              void handleSendMessageRef.current(voiceCmd.refinedHint);
              return;
            }
            const ctx = handsFreeContextRef.current;
            if (ctx.lastFindings.length > ctx.findingCursor + 1) {
              ctx.findingCursor += 1;
              const nextFinding = ctx.lastFindings[ctx.findingCursor];
              const resolved = resolveFullContentFromFinding(nextFinding, locale);
              ctx.lastFullContent = resolved;
              ctx.lastRoute = resolved.route || nextFinding.route || null;
              const altMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: isAr
                  ? `حاضر، جبتلك المصدر رقم ${formatDigits(ctx.findingCursor + 1, true)} بداله:\n\n${resolved.displayText}`
                  : `Sure, here is source #${ctx.findingCursor + 1} instead:\n\n${resolved.displayText}`,
                lang,
                createdAt: new Date().toISOString(),
                spokenSegments: [
                  {
                    kind: 'tts',
                    text: isAr
                      ? `حاضر، خلينا نشوف المصدر رقم ${formatDigits(ctx.findingCursor + 1, true)} بداله.`
                      : `Sure, let us check source number ${ctx.findingCursor + 1} instead.`,
                    lang: locale,
                    style: 'dua',
                  },
                  ...resolved.segments,
                ],
              };
              setMessages((prev) => [...prev, cmdUserMsg, altMsg]);
              if (voiceEnabledRef.current) speakRafiqiMessage(altMsg);
              return;
            }
            const askRefineMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr
                ? 'حاضر، دي كانت كل المصادر اللي ظهرت في البحث ده. قل لي كلمة تانية أو اسم السورة أو الآية اللي تقصدها وهجيبهالك فوراً!'
                : 'Those were all the matches from that search. Tell me another keyword, Surah, or Ayah and I will fetch it right away!',
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, askRefineMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(askRefineMsg);
            return;
          }

          // Instant Zero-Touch Quran Playback ("شغّل لي المصحف / شغّل القرآن")
          if (voiceCmd.kind === 'play_quran_audio') {
            stopOfflineSpeech();
            const built = buildInstantQuranTrack(voiceCmd.surahNumber, voiceCmd.reciter);
            queueQuranLaunchMode('read_and_listen', built.track.surahNumber);
            startTrack(built.track);
            const confirmMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr
                ? `🎧 تم تشغيل ${built.surahNameAr} بصوت ${built.track.reciterNameAr} الآن مباشرة.`
                : `🎧 Now playing ${built.surahNameEn} recited by ${built.track.reciterNameEn}.`,
              lang,
              createdAt: new Date().toISOString(),
            };
            handsFreeContextRef.current.lastRoute = {
              view: 'encyclopedia',
              slug: 'quran',
              branchId: 'mushaf',
            };
            setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
            navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
            return;
          }

          // Hands-Free Quran Audio Transport Controls (Pause / Resume / Next / Prev / Stop)
          if (voiceCmd.kind === 'control_quran_audio') {
            if (voiceCmd.control === 'pause') {
              if (bgPlaying) togglePlayPause();
            } else if (voiceCmd.control === 'resume') {
              if (bgTrack) {
                if (!bgPlaying) togglePlayPause();
              } else {
                const built = buildInstantQuranTrack();
                startTrack(built.track);
              }
            } else if (voiceCmd.control === 'next_surah') {
              playNextSurah();
            } else if (voiceCmd.control === 'prev_surah') {
              playPrevSurah();
            } else if (voiceCmd.control === 'stop') {
              stopAndClose();
            }
            const confirmMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr ? voiceCmd.confirmAr : voiceCmd.confirmEn,
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
            if (
              voiceEnabledRef.current &&
              (voiceCmd.control === 'pause' || voiceCmd.control === 'stop')
            ) {
              speakRafiqiMessage(confirmMsg);
            }
            return;
          }

          // Live Offline Prayer Times & Countdown Reading
          if (voiceCmd.kind === 'read_prayer_times') {
            const resolved = resolveLivePrayerTimesSpeech(locale);
            handsFreeContextRef.current.lastFullContent = resolved;
            handsFreeContextRef.current.lastRoute = resolved.route || {
              view: 'encyclopedia',
              slug: 'adhkar',
            };
            const prayerMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: resolved.displayText,
              lang,
              createdAt: new Date().toISOString(),
              spokenSegments: resolved.segments,
            };
            setMessages((prev) => [...prev, cmdUserMsg, prayerMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(prayerMsg);
            return;
          }

          // Immediate Full Adhkar Reading (Morning / Evening / Sleep / After Prayer)
          if (voiceCmd.kind === 'read_adhkar_now') {
            const resolved = resolveFullAdhkarSet(voiceCmd.setKind, locale);
            handsFreeContextRef.current.lastFullContent = resolved;
            handsFreeContextRef.current.lastRoute = resolved.route || {
              view: 'encyclopedia',
              slug: 'adhkar',
            };
            const adhkarMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: resolved.displayText,
              lang,
              createdAt: new Date().toISOString(),
              spokenSegments: resolved.segments,
            };
            setMessages((prev) => [...prev, cmdUserMsg, adhkarMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(adhkarMsg);
            return;
          }

          // Complete Hands-Free Mushaf Al-Zahid & Active Page Controls
          if (voiceCmd.kind === 'mushaf_control') {
            const isReadCurrent = voiceCmd.detail.action === 'read_current';
            const alreadyOnMushaf =
              route.view === 'encyclopedia' && route.slug === 'quran';
            const alreadyOnBuds =
              route.view === 'encyclopedia' && route.slug === 'buds';

            if (isReadCurrent && alreadyOnBuds) {
              // Trigger active Baraem Al-Zahid storybook page narration directly without leaving the story!
              window.dispatchEvent(
                new CustomEvent(HANDSFREE_PAGE_CONTROL_EVENT, {
                  detail: voiceCmd.detail,
                })
              );
            } else {
              if (!alreadyOnMushaf) {
                handsFreeContextRef.current.lastRoute = {
                  view: 'encyclopedia',
                  slug: 'quran',
                  branchId: 'mushaf',
                };
                navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
              }
              window.dispatchEvent(
                new CustomEvent(HANDSFREE_PAGE_CONTROL_EVENT, {
                  detail: voiceCmd.detail,
                })
              );
              if (!alreadyOnMushaf) {
                window.setTimeout(() => {
                  window.dispatchEvent(
                    new CustomEvent(HANDSFREE_PAGE_CONTROL_EVENT, {
                      detail: voiceCmd.detail,
                    })
                  );
                }, 480);
              }
            }

            const ctrlMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr ? voiceCmd.confirmAr : voiceCmd.confirmEn,
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, ctrlMsg]);
            if (voiceEnabledRef.current && !isReadCurrent) {
              speakRafiqiMessage(ctrlMsg);
            }
            return;
          }

          // Immediate Full Story Reading (Grandpa Hussam Baraem Al-Zahid, World of Tales, or Illustrated Quran Story)
          if (voiceCmd.kind === 'read_story_now') {
            const cursor = handsFreeContextRef.current.routeCursor;
            const resolved =
              voiceCmd.storyType === 'grandpa-stories'
                ? resolveFullBraaemGrandpaStory(voiceCmd.storyId ?? cursor, locale)
                : voiceCmd.storyType === 'quran-stories'
                  ? resolveFullIllustratedQuranStory(cursor, locale)
                  : resolveFullBedtimeTale(cursor, locale);
            if (resolved) {
              handsFreeContextRef.current.lastFullContent = resolved;
              handsFreeContextRef.current.lastRoute = resolved.route || null;
              handsFreeContextRef.current.routeCursor = cursor + 1;
              if (voiceCmd.storyType === 'grandpa-stories' && resolved.route) {
                navigate(resolved.route);
              }
              const storyMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: resolved.displayText,
                lang,
                createdAt: new Date().toISOString(),
                spokenSegments: resolved.segments,
              };
              setMessages((prev) => [...prev, cmdUserMsg, storyMsg]);
              if (voiceEnabledRef.current) speakRafiqiMessage(storyMsg);
              return;
            }
          }

          // Immediate Full School Radio Episode Reading
          if (voiceCmd.kind === 'read_school_radio') {
            const resolved = resolveFullSchoolRadio(locale, 'primary');
            handsFreeContextRef.current.lastFullContent = resolved;
            handsFreeContextRef.current.lastRoute = resolved.route || {
              view: 'encyclopedia',
              slug: 'buds',
              branchId: 'school-radio',
            };
            const radioMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: resolved.displayText,
              lang,
              createdAt: new Date().toISOString(),
              spokenSegments: resolved.segments,
            };
            setMessages((prev) => [...prev, cmdUserMsg, radioMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(radioMsg);
            return;
          }

          // Hands-Free Complete App Controls (Back / Forward / Scroll / Modals / Refresh / Theme / Font / Locale)
          if (voiceCmd.kind === 'app_control') {
            let confirmTextOverride: string | null = null;
            if (voiceCmd.control === 'go_back') {
              goBack();
            } else if (voiceCmd.control === 'go_forward') {
              goForward();
            } else if (voiceCmd.control === 'scroll_down') {
              window.scrollBy({ top: Math.round(window.innerHeight * 0.65), behavior: 'smooth' });
            } else if (voiceCmd.control === 'scroll_up') {
              window.scrollBy({ top: -Math.round(window.innerHeight * 0.65), behavior: 'smooth' });
            } else if (voiceCmd.control === 'scroll_top') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (voiceCmd.control === 'open_prayer_popup') {
              navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' });
            } else if (voiceCmd.control === 'close_prayer_popup') {
              window.dispatchEvent(new CustomEvent('zahed:close-active-modal'));
            } else if (voiceCmd.control === 'open_founder_letter') {
              openFounderLetterModal();
            } else if (voiceCmd.control === 'close_founder_letter') {
              window.dispatchEvent(new CustomEvent('zahed:close-founder-letter'));
            } else if (voiceCmd.control === 'close_active_modal') {
              window.dispatchEvent(new CustomEvent('zahed:close-active-modal'));
            } else if (voiceCmd.control === 'refresh_app') {
              window.setTimeout(() => {
                void forceRefreshAndClearAppCache();
              }, 850);
            } else if (voiceCmd.control === 'dark_mode') {
              setTheme('dark');
            } else if (voiceCmd.control === 'light_mode') {
              setTheme('light');
            } else if (voiceCmd.control === 'bigger_font') {
              const nextStep = Math.min(6, zoomStep + 1) as ZoomStep;
              setZoomStep(nextStep);
              const pct = formatZoomPercent(nextStep, isAr);
              confirmTextOverride = isAr
                ? `تم تكبير النص إلى ${pct}`
                : `Text zoom increased to ${pct}`;
            } else if (voiceCmd.control === 'smaller_font') {
              const prevStep = Math.max(0, zoomStep - 1) as ZoomStep;
              setZoomStep(prevStep);
              const pct = formatZoomPercent(prevStep, isAr);
              confirmTextOverride = isAr
                ? `تم تصغير النص إلى ${pct}`
                : `Text zoom decreased to ${pct}`;
            } else if (voiceCmd.control === 'switch_locale' && voiceCmd.targetLocale) {
              setLocale(voiceCmd.targetLocale);
            }
            const confirmMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: confirmTextOverride ?? (isAr ? voiceCmd.confirmAr : voiceCmd.confirmEn),
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(confirmMsg);
            return;
          }

          // Conversational Follow-Up: "أيوه / ماشي / اقرأ لي هنا / yes read it here"
          if (voiceCmd.kind === 'follow_up_read_here') {
            const ctx = handsFreeContextRef.current;
            let resolved: ResolvedFullContent | null = null;

            // Priority 1: Read the FULL content of the current finding from the last search reply
            if (ctx.lastFindings.length > 0) {
              const target =
                ctx.lastFindings[ctx.findingCursor] || ctx.lastFindings[0];
              if (target) {
                resolved = resolveFullContentFromFinding(target, locale);
                ctx.lastFullContent = resolved;
              }
            }
            // Priority 2: Read full content from the last navigated route or currently open page!
            if (!resolved) {
              const routeToRead = ctx.lastRoute || route;
              resolved = resolveFullContentForRoute(routeToRead, locale, ctx.routeCursor);
              if (resolved) {
                ctx.lastFullContent = resolved;
                ctx.routeCursor += 1;
              }
            }

            if (resolved) {
              const fullMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: resolved.displayText,
                lang,
                createdAt: new Date().toISOString(),
                spokenSegments: resolved.segments,
              };
              setMessages((prev) => [...prev, cmdUserMsg, fullMsg]);
              if (voiceEnabledRef.current) speakRafiqiMessage(fullMsg);
              return;
            }

            const promptMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr
                ? 'من عيوني! قل لي تحب أقرألك إيه دلوقتي — سورة من القرآن، ولا حديث شريف، ولا أذكار الصباح، ولا حكاية؟'
                : 'Gladly! What would you like me to read right now — a Surah, a Hadith, Adhkar, or a story?',
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, promptMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(promptMsg);
            return;
          }

          // Conversational Follow-Up: "افتحه / افتح الصفحة / ورّيني / open it"
          if (voiceCmd.kind === 'follow_up_open_page') {
            const ctx = handsFreeContextRef.current;
            const findingTarget =
              ctx.lastFindings[ctx.findingCursor] || ctx.lastFindings[0];
            const targetRoute =
              findingTarget?.route || ctx.lastFullContent?.route || ctx.lastRoute;

            if (targetRoute) {
              const label =
                findingTarget?.reference ||
                ctx.lastFullContent?.title ||
                (isAr ? 'الصفحة المطلوبة' : 'the requested page');
              const confirmMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: isAr
                  ? `حاضر، فتحتلك ${label} الآن مباشرة.`
                  : `Opening ${label} now.`,
                lang,
                createdAt: new Date().toISOString(),
              };
              setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
              navigate(targetRoute);
              if (voiceEnabledRef.current) speakRafiqiMessage(confirmMsg);
              return;
            }
          }

          // Conversational Follow-Up: "اللي بعده / التالي / حكاية تانية / next"
          if (voiceCmd.kind === 'follow_up_next') {
            const ctx = handsFreeContextRef.current;
            let resolved: ResolvedFullContent | null = null;

            if (ctx.lastFindings.length > ctx.findingCursor + 1) {
              ctx.findingCursor += 1;
              resolved = resolveFullContentFromFinding(
                ctx.lastFindings[ctx.findingCursor],
                locale
              );
            } else if (ctx.lastFullContent?.nextRoute) {
              resolved = resolveFullContentForRoute(
                ctx.lastFullContent.nextRoute,
                locale,
                ctx.routeCursor
              );
              ctx.lastRoute = ctx.lastFullContent.nextRoute;
            } else {
              ctx.routeCursor += 1;
              resolved = resolveFullContentForRoute(
                ctx.lastRoute || route,
                locale,
                ctx.routeCursor
              );
            }

            if (resolved) {
              ctx.lastFullContent = resolved;
              const nextMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: resolved.displayText,
                lang,
                createdAt: new Date().toISOString(),
                spokenSegments: resolved.segments,
              };
              setMessages((prev) => [...prev, cmdUserMsg, nextMsg]);
              if (voiceEnabledRef.current) speakRafiqiMessage(nextMsg);
              return;
            }
          }

          if (voiceCmd.kind === 'close_rafiqi') {
            suppressAutoRelistenRef.current = true;
            const byeMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr ? voiceCmd.confirmAr : voiceCmd.confirmEn,
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, byeMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(byeMsg);
            window.setTimeout(() => setIsOpen(false), 1200);
            return;
          }

          if (voiceCmd.kind === 'disambiguate') {
            const disMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr ? voiceCmd.promptAr : voiceCmd.promptEn,
              lang,
              createdAt: new Date().toISOString(),
              numberedChoices: voiceCmd.choices,
            };
            setMessages((prev) => [...prev, cmdUserMsg, disMsg]);
            if (voiceEnabledRef.current) speakRafiqiMessage(disMsg);
            return;
          }

          if (voiceCmd.kind === 'open_surah') {
            queueQuranLaunchMode(voiceCmd.launchMode, voiceCmd.surahNumber);
            handsFreeContextRef.current.lastRoute = {
              view: 'encyclopedia',
              slug: 'quran',
              branchId: 'mushaf',
            };

            if (voiceCmd.autoPlayAudio) {
              stopOfflineSpeech();
              const built = buildInstantQuranTrack(voiceCmd.surahNumber);
              startTrack(built.track);
              const confirmMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: isAr ? voiceCmd.confirmAr : voiceCmd.confirmEn,
                lang,
                createdAt: new Date().toISOString(),
              };
              setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
              navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
              return;
            }

            const confirmMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: isAr ? voiceCmd.confirmAr : voiceCmd.confirmEn,
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
            navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
            if (voiceEnabledRef.current) speakRafiqiMessage(confirmMsg);
            if (!accessibleVoiceModeRef.current && window.innerWidth < 768) {
              window.setTimeout(() => setIsOpen(false), 650);
            }
            return;
          }

          if (voiceCmd.kind === 'open_finding') {
            const lastWithFindings = [...messagesRef.current]
              .reverse()
              .find((m) => m.role === 'assistant' && m.findings && m.findings.length > 0);
            const target = lastWithFindings?.findings?.[voiceCmd.index];
            if (target) {
              const confirmMsg: ChatMessageItem = {
                id: `a_${Date.now() + 1}`,
                role: 'assistant',
                text: isAr
                  ? `${voiceCmd.confirmAr} (${target.reference})`
                  : `${voiceCmd.confirmEn} (${target.reference})`,
                lang,
                createdAt: new Date().toISOString(),
              };
              setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
              if (voiceEnabledRef.current) speakRafiqiMessage(confirmMsg);
              if (target.route) navigate(target.route);
              return;
            }
          }

          if (voiceCmd.kind === 'navigate') {
            if (voiceCmd.launchMode) {
              queueQuranLaunchMode(voiceCmd.launchMode);
            }
            handsFreeContextRef.current = {
              lastFindings: [],
              findingCursor: 0,
              lastRoute: voiceCmd.route,
              routeCursor: 0,
              lastFullContent: null,
            };
            const confirmMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: accessibleVoiceModeRef.current
                ? isAr
                  ? `${voiceCmd.confirmAr} تحب أقرألك منه هنا دلوقتي، ولا نروح لقسم تاني؟`
                  : `${voiceCmd.confirmEn} Would you like me to read from here right now, or visit another section?`
                : isAr
                  ? voiceCmd.confirmAr
                  : voiceCmd.confirmEn,
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, cmdUserMsg, confirmMsg]);
            navigate(voiceCmd.route);
            if (voiceEnabledRef.current) speakRafiqiMessage(confirmMsg);
            if (!accessibleVoiceModeRef.current && window.innerWidth < 768) {
              window.setTimeout(() => setIsOpen(false), 650);
            }
            return;
          }
        }
      }

      const userMsg: ChatMessageItem = {
        id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'user',
        text: raw,
        lang,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg]);
      if (!overrideText) setInput('');
      setIsThinking(true);

      const quickPause = new Promise<void>((resolve) => setTimeout(resolve, 260));

      try {
        const isLifeGuidance = isYouthGuidanceQuestion(raw);
        const smartIntent = isLifeGuidance
          ? null
          : await requestRafiqiSmartIntent(raw, locale, activeEncyclopediaId);

        if (
          smartIntent?.action === 'open_surah' &&
          smartIntent.surahNumber >= 1 &&
          smartIntent.surahNumber <= 114
        ) {
          queueQuranLaunchMode(smartIntent.launchMode, smartIntent.surahNumber);
          handsFreeContextRef.current.lastRoute = {
            view: 'encyclopedia',
            slug: 'quran',
            branchId: 'mushaf',
          };
          if (smartIntent.launchMode === 'read_and_listen') {
            stopOfflineSpeech();
            const built = buildInstantQuranTrack(smartIntent.surahNumber);
            startTrack(built.track);
          }
          const confirmMsg: ChatMessageItem = {
            id: `a_${Date.now() + 1}`,
            role: 'assistant',
            text: isAr
              ? smartIntent.confirmAr ||
                `حاضر، فتحتلك السورة في المصحف الشريف حالاً.`
              : smartIntent.confirmEn || `Opening the Surah in the Holy Mushaf now.`,
            lang,
            createdAt: new Date().toISOString(),
          };
          setMessages((prev) => [...prev, confirmMsg]);
          navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
          if (
            smartIntent.launchMode !== 'read_and_listen' &&
            voiceEnabledRef.current &&
            isOpenRef.current
          ) {
            speakRafiqiMessage(confirmMsg);
          }
          if (!accessibleVoiceModeRef.current && window.innerWidth < 768) {
            window.setTimeout(() => setIsOpen(false), 650);
          }
          return;
        }

        if (smartIntent?.action === 'disambiguate_quran') {
          const choices: RafiqiNumberedChoice[] = [
            {
              number: 1,
              labelAr: 'قراءة المصحف الصافية (تصفّح الصفحات وعلامة الورد)',
              labelEn: 'Pure Mushaf Reading (page browse & bookmark)',
              route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
              launchMode: 'read_only',
              confirmAr: 'حاضر، فتحتلك المصحف في وضع القراءة الصافية.',
              confirmEn: 'Opening the Mushaf in pure reading mode.',
            },
            {
              number: 2,
              labelAr: 'القراءة والاستماع (التلاوة مع التفسير والآيات)',
              labelEn: 'Read & Listen (recitation with Tafsir)',
              route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
              launchMode: 'read_and_listen',
              confirmAr: 'حاضر، فتحتلك المصحف في وضع القراءة والاستماع.',
              confirmEn: 'Opening the Mushaf in read & listen mode.',
            },
            {
              number: 3,
              labelAr: 'راديو القرآن الكريم (البث المباشر)',
              labelEn: 'Live Quran Radio',
              route: { view: 'radio' },
              confirmAr: 'حاضر، فتحتلك إذاعة القرآن الكريم المباشرة.',
              confirmEn: 'Opening Live Quran Radio.',
            },
          ];
          const disMsg: ChatMessageItem = {
            id: `a_${Date.now() + 1}`,
            role: 'assistant',
            text: isAr
              ? 'تحب تفتح القرآن إزاي؟ اختار بالرقم أو اضغط:\n١- قراءة المصحف الصافية\n٢- القراءة والاستماع\n٣- راديو القرآن المباشر'
              : 'How would you like to open the Quran? Say or tap a number:\n1- Pure Mushaf Reading\n2- Read & Listen\n3- Live Quran Radio',
            lang,
            createdAt: new Date().toISOString(),
            numberedChoices: choices,
          };
          setMessages((prev) => [...prev, disMsg]);
          if (voiceEnabledRef.current && isOpenRef.current) {
            speakRafiqiMessage(disMsg);
          }
          return;
        }

        if (smartIntent?.action === 'navigate' && smartIntent.slug) {
          const targetRoute = buildRouteFromSmartIntent(smartIntent.slug, smartIntent.branchId);
          if (targetRoute) {
            if (smartIntent.slug === 'quran' && smartIntent.branchId === 'mushaf') {
              queueQuranLaunchMode(smartIntent.launchMode);
            }
            handsFreeContextRef.current = {
              lastFindings: [],
              findingCursor: 0,
              lastRoute: targetRoute,
              routeCursor: 0,
              lastFullContent: null,
            };
            const confirmMsg: ChatMessageItem = {
              id: `a_${Date.now() + 1}`,
              role: 'assistant',
              text: accessibleVoiceModeRef.current
                ? isAr
                  ? `${smartIntent.confirmAr || 'حاضر، فتحتلك القسم المطلوب حالاً.'} تحب أقرألك منه هنا دلوقتي، ولا نروح لقسم تاني؟`
                  : `${smartIntent.confirmEn || 'Opening the requested section now.'} Would you like me to read from here right now, or visit another section?`
                : isAr
                  ? smartIntent.confirmAr || 'حاضر، فتحتلك القسم المطلوب حالاً.'
                  : smartIntent.confirmEn || 'Opening the requested section now.',
              lang,
              createdAt: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, confirmMsg]);
            navigate(targetRoute);
            if (voiceEnabledRef.current && isOpenRef.current) {
              speakRafiqiMessage(confirmMsg);
            }
            if (!accessibleVoiceModeRef.current && window.innerWidth < 768) {
              window.setTimeout(() => setIsOpen(false), 650);
            }
            return;
          }
        }

        const primaryQuery =
          smartIntent?.action === 'search_local' && smartIntent.normalizedQuery
            ? smartIntent.normalizedQuery
            : raw;

        const [firstReply] = await Promise.all([
          answerWithAlZahidEngineDeep({
            userMessage: primaryQuery,
            uiLang: lang,
            uiLocale: locale,
            publishedEntries,
            glossary: settings.glossary,
            activeEncyclopediaId,
            userContext,
          }),
          quickPause,
        ]);

        // If dialect normalization missed a literal phrase that exists in the user's raw query, seamlessly check raw too.
        let engineReply = firstReply;
        if (
          primaryQuery !== raw &&
          (firstReply.isUnanswered || (firstReply.findings?.length ?? 0) === 0)
        ) {
          const fallbackReply = await answerWithAlZahidEngineDeep({
            userMessage: raw,
            uiLang: lang,
            uiLocale: locale,
            publishedEntries,
            glossary: settings.glossary,
            activeEncyclopediaId,
            userContext,
          });
          if (
            !fallbackReply.isUnanswered ||
            (fallbackReply.findings?.length ?? 0) > (firstReply.findings?.length ?? 0)
          ) {
            engineReply = fallbackReply;
          }
        }

        // Stamp today's session day as active when the user sends a message
        try {
          localStorage.setItem(HISTORY_SESSION_DAY_KEY, getLocalTodayIso());
        } catch {
          // ignore
        }
        setNewDayPromptOpen(false);

        // Detect user correction / feedback turns (e.g. "الإجابة خاطئة", "غلط", "مش ده قصدي")
        // so Rafiqi uses conversation history cleanly instead of passing unrelated local fallback cards.
        const isCorrectionTurn =
          /^\s*(الاجاب[ةه]\s*(خاطئ[ةه]|غلط|مش\s*صح|غير\s*صحيح[ةه])|اجاب[ةه]\s*(خاطئ[ةه]|غلط)|غلط|خط[أا]|مش\s*ده\s*(قصدي|اللي\s*س[أا]لت)|لا\s*ده\s*غلط|wrong\s*answer|incorrect|that'?s\s*wrong)\b/i.test(
            raw.trim()
          );

        // 3-Tier Conversational Synthesis (Tier 1: Gemini Free -> Tier 2: Taygos Gateway -> Tier 3: Local Al-Zahid Engine)
        // Strictly grounded in Al-Zahid Encyclopedia findings + conversation continuity; skips special modal/radio/full-read turns.
        let aiSynthesizedReply: string | null = null;
        let aiReplyStatus: RafiqiChatApiResult['status'] = 'local_fallback';
        const shouldUseConversationalAi =
          !engineReply.schoolRadioRequest &&
          !engineReply.openFounderModal &&
          !hasDirectFullReadIntent(raw);

        if (shouldUseConversationalAi) {
          const priorHistory = messagesRef.current
            .slice(-10)
            .filter((m) => m.role === 'user' || m.role === 'assistant')
            .map((m) => ({
              role: m.role as 'user' | 'assistant',
              text: m.text.slice(0, 900),
            }));

          const encyclopediaContext = isCorrectionTurn
            ? []
            : (engineReply.findings || []).slice(0, 8).map((f) => ({
                sectionLabel: f.sectionLabel || '',
                reference: f.reference || '',
                snippet: f.snippet || f.translatedSnippet || '',
              }));

          const aiResult = await requestRafiqiConversationalReply({
            message: raw,
            locale,
            userName: effectiveUserName || '',
            activeEncyclopediaId: activeEncyclopediaId || 'home',
            history: priorHistory,
            encyclopediaContext,
            localFallbackDraft: isCorrectionTurn ? '' : engineReply.text || '',
          });
          aiSynthesizedReply = aiResult.replyText;
          aiReplyStatus = aiResult.status;
        }

        // True 9-language reply guarantee: when user chose es/fr/nl/de/tr/id/it,
        // live-translate Rafiqi's findings and fallback intro so both screen text AND male voice match 100%.
        const localFallbackNote =
          shouldUseConversationalAi && !aiSynthesizedReply
            ? locale === 'ar'
              ? aiReplyStatus === 'timeout'
                ? '— تمت الإجابة من مكتبة الزاهد المحلية لانتهاء مهلة الاتصال.'
                : aiReplyStatus === 'offline'
                  ? '— تمت الإجابة من مكتبة الزاهد المحلية (بدون اتصال بالخادم).'
                  : '— تمت الإجابة من مكتبة الزاهد المحلية.'
              : aiReplyStatus === 'timeout'
                ? '— Answered from the local Al-Zahid library (connection timed out).'
                : aiReplyStatus === 'offline'
                  ? '— Answered from the local Al-Zahid library (offline mode).'
                  : '— Answered from the local Al-Zahid library.'
            : '';
        let localizedReplyText = aiSynthesizedReply || engineReply.text;
        let localizedNote = localFallbackNote;
        let localizedFindings = isCorrectionTurn && aiSynthesizedReply ? [] : engineReply.findings;
        let localizedClarification = isCorrectionTurn && aiSynthesizedReply ? undefined : engineReply.clarification;
        if (locale !== 'ar' && locale !== 'en') {
          try {
            const batch: string[] = [
              aiSynthesizedReply ? '' : engineReply.text || '',
              localFallbackNote,
            ];
            const findingList = engineReply.findings || [];
            for (const f of findingList) {
              batch.push(f.sectionLabel || '');
              batch.push(f.reference || '');
              batch.push(f.kind === 'quran' ? f.translatedSnippet || '' : f.translatedSnippet || f.snippet || '');
            }
            const clarOpts = engineReply.clarification?.options || [];
            if (engineReply.clarification) {
              batch.push(engineReply.clarification.prompt || '');
              for (const o of clarOpts) {
                batch.push(o.label || '');
              }
            }
            const translated = await translateTextsForLocale(batch, locale);
            let cursor = 0;
            const translatedIntro = translated[cursor++];
            const translatedNote = translated[cursor++];
            if (!aiSynthesizedReply) {
              localizedReplyText = translatedIntro || engineReply.text;
              if (localFallbackNote) {
                localizedNote = translatedNote || localFallbackNote;
              }
            }
            if (findingList.length > 0) {
              localizedFindings = findingList.map((f) => {
                const sec = translated[cursor++] || f.sectionLabel;
                const ref = translated[cursor++] || f.reference;
                const body = translated[cursor++] || (f.translatedSnippet || f.snippet);
                return {
                  ...f,
                  sectionLabel: sec,
                  reference: ref,
                  ...(f.kind === 'quran'
                    ? { translatedSnippet: body || f.translatedSnippet }
                    : { snippet: body || f.snippet, translatedSnippet: body || f.translatedSnippet }),
                };
              });
            }
            if (engineReply.clarification) {
              const p = translated[cursor++] || engineReply.clarification.prompt;
              const opts = clarOpts.map((o) => ({
                ...o,
                label: translated[cursor++] || o.label,
              }));
              localizedClarification = {
                ...engineReply.clarification,
                prompt: p,
                options: opts,
              };
            }
          } catch {
            // Keep original engineReply gracefully if offline
          }
        }
        if (localizedNote) {
          localizedReplyText = `${localizedReplyText}\n\n${localizedNote}`;
        }

        // Remember latest findings so saying "أيوه / اقرأ لي هنا / افتحه / اللي بعده" acts immediately!
        if (localizedFindings && localizedFindings.length > 0) {
          handsFreeContextRef.current = {
            lastFindings: localizedFindings,
            findingCursor: 0,
            lastRoute: localizedFindings[0].route || null,
            routeCursor: 0,
            lastFullContent: null,
          };
        }

        // If user asked directly to read/hear a Hadith or Story ("الحديث الفلاني بيقول إيه؟", "اقرأ لي حديث..."),
        // immediately resolve & read the FULL piece aloud without stopping at a short teaser!
        let directFullSpokenSegments: SpeechSegment[] | undefined;
        let finalReplyText = localizedReplyText;
        if (
          localizedFindings &&
          localizedFindings.length > 0 &&
          hasDirectFullReadIntent(raw)
        ) {
          const autoResolved = resolveFullContentFromFinding(localizedFindings[0], locale);
          handsFreeContextRef.current.lastFullContent = autoResolved;
          directFullSpokenSegments = autoResolved.segments;
          if (autoResolved.displayText.length > finalReplyText.length) {
            finalReplyText = autoResolved.displayText;
          }
        }

        const replyHasArabicScript = /[\u0600-\u06FF]/.test(finalReplyText);
        const assistantMsg: ChatMessageItem = {
          id: `a_${Date.now() + 1}_${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          text: finalReplyText,
          lang: aiSynthesizedReply
            ? replyHasArabicScript
              ? 'ar'
              : 'en'
            : engineReply.replyLang,
          createdAt: new Date().toISOString(),
          findings: localizedFindings,
          clarification: aiSynthesizedReply ? undefined : localizedClarification,
          isUnanswered: aiSynthesizedReply ? false : engineReply.isUnanswered,
          originalQuery: raw,
          didYouMean: aiSynthesizedReply ? undefined : engineReply.didYouMean,
          schoolRadio: engineReply.schoolRadioRequest,
          openFounderModal: engineReply.openFounderModal,
          spokenSegments: directFullSpokenSegments,
        };

        setMessages((prev) => [...prev, assistantMsg]);
        if (voiceEnabledRef.current && isOpenRef.current) {
          speakRafiqiMessage(assistantMsg);
        }
      } catch (err) {
        console.warn(
          '[Rafiqi] Recovered from unexpected submit error:',
          err instanceof Error ? err.message : 'unknown'
        );
        const recoveryMsg: ChatMessageItem = {
          id: `a_err_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          text: isAr
            ? 'عذراً، حدث خطأ غير متوقّع أثناء تجهيز الإجابة. يرجى إعادة إرسال سؤالك مرة أخرى وسأجيبك فوراً بإذن الله.'
            : 'Sorry, an unexpected error occurred while preparing the answer. Please send your question again.',
          lang,
          createdAt: new Date().toISOString(),
          isUnanswered: true,
          originalQuery: raw,
        };
        setMessages((prev) => [...prev, recoveryMsg]);
      } finally {
        setIsThinking(false);
      }
    },
    [
      input,
      isAr,
      isThinking,
      lang,
      locale,
      route,
      navigate,
      goBack,
      goForward,
      setTheme,
      setLocale,
      zoomStep,
      setZoomStep,
      bgTrack,
      bgPlaying,
      startTrack,
      togglePlayPause,
      playNextSurah,
      playPrevSurah,
      stopAndClose,
      publishedEntries,
      settings.glossary,
      activeEncyclopediaId,
      userContext,
      stopLiveDictation,
      speakRafiqiMessage,
    ]
  );

  useEffect(() => {
    handleSendMessageRef.current = handleSendMessage;
  }, [handleSendMessage]);

  const srUi = SCHOOL_RADIO_I18N[locale] || SCHOOL_RADIO_I18N.ar;

  const handleQuickSchoolRadio = useCallback(() => {
    const detected = detectSchoolStageFromAge(userContext.age);
    const stage: SchoolStage = detected || 'primary';
    const dayNumber = getTodaySchoolRadioDayNumber();
    const stageLabel =
      stage === 'primary'
        ? 'المرحلة الابتدائية'
        : stage === 'preparatory'
          ? 'المرحلة الإعدادية'
          : 'المرحلة الثانوية';

    setSupportFormOpen(false);
    const srMsg: ChatMessageItem = {
      id: `a_sr_${Date.now()}`,
      role: 'assistant',
      text: srUi.readyIntro(stageLabel),
      lang,
      createdAt: new Date().toISOString(),
      schoolRadio: { dayNumber, stage, stageAutoDetected: Boolean(detected) },
    };
    setMessages((prev) => [...prev, srMsg]);
    if (voiceEnabledRef.current && isOpenRef.current) {
      speakRafiqiMessage(srMsg);
    }
  }, [userContext.age, srUi, lang, speakRafiqiMessage]);

  // Listen for direct School Radio open from Sidebar (Buds submenu) or Guided Tour
  useEffect(() => {
    const onOpenSchoolRadio = () => {
      setIsOpen(true);
      handleQuickSchoolRadio();
      setTimeout(() => listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 120);
    };
    window.addEventListener(OPEN_RAFIQI_SCHOOL_RADIO_EVENT, onOpenSchoolRadio);
    return () => window.removeEventListener(OPEN_RAFIQI_SCHOOL_RADIO_EVENT, onOpenSchoolRadio);
  }, [handleQuickSchoolRadio]);

  const handleSubmitDirectSupport = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = supportDraft.trim();
    if (!text || supportSending) return;
    setSupportSending(true);
    try {
      const res = await submitUnansweredQuestion({
        questionText: text,
        lang,
        pageContext: `direct_support:${pageContextKey}`,
        guestName: effectiveUserName || undefined,
      });
      setSupportDraft('');
      setSupportSentNotice(res.savedTo);
      setMessages((prev) => [
        ...prev,
        {
          id: `u_sup_${Date.now()}`,
          role: 'user',
          text: isAr ? `🎧 رسالة مباشرة للدعم الفني:\n${text}` : `🎧 Direct Support Message:\n${text}`,
          lang,
          createdAt: new Date().toISOString(),
        },
        {
          id: `a_sup_${Date.now() + 1}`,
          role: 'assistant',
          text:
            res.savedTo === 'firestore'
              ? isAr
                ? 'تم إرسال رسالتك مباشرةً إلى فريق الدعم الفني بنجاح ✓ — وبمجرد الرد عليك سيصلك إشعار فوري هنا وفي جرس الإشعارات بالأعلى.'
                : 'Your message has been sent directly to Support ✓ — you will receive an instant notification here and in the top notification bell once answered.'
              : isAr
                ? 'تم حفظ رسالتك للدعم الفني محلياً — سجّل دخولك بحسابك الموثّق لإرسالها فوراً واستقبال الرد.'
                : 'Saved locally — sign in with your verified account to send it immediately and receive a reply.',
          lang,
          createdAt: new Date().toISOString(),
        },
      ]);
      window.setTimeout(() => {
        setSupportFormOpen(false);
        setSupportSentNotice(null);
      }, 1500);
    } finally {
      setSupportSending(false);
    }
  };

  const handleResetChat = () => {
    setMessages([]);
    setNewDayPromptOpen(false);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
      localStorage.setItem(HISTORY_SESSION_DAY_KEY, getLocalTodayIso());
    } catch {
      // ignore
    }
  };

  const handleKeepPreviousChat = () => {
    setNewDayPromptOpen(false);
    try {
      localStorage.setItem(HISTORY_SESSION_DAY_KEY, getLocalTodayIso());
    } catch {
      // ignore
    }
  };

  const handleOpenFindingSource = (item: ChatbotFindingItem) => {
    if (item.kind === 'quran' && item.surahNumber && item.ayahNumber) {
      const sMeta = QURAN_SURAHS.find((s) => s.number === item.surahNumber);
      if (sMeta) {
        saveLastQuranPosition({
          surahNumber: sMeta.number,
          surahNameAr: sMeta.nameAr,
          surahNameEn: sMeta.nameEn,
          ayahIndex: Math.max(0, item.ayahNumber - 1),
          ayahNumber: item.ayahNumber,
          updatedAt: Date.now(),
        });
      }
    }
    if (item.route) {
      navigate(item.route);
      if (window.innerWidth < 768) {
        setIsOpen(false);
      }
    }
  };

  const handleNavigateRoute = (targetRoute: AppRoute) => {
    navigate(targetRoute);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const handleRateAnswer = async (
    msgId: string,
    queryText: string,
    rating: 'helpful' | 'not_helpful',
    matchedCount: number
  ) => {
    setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, rating } : m)));
    await submitAnswerFeedback({
      queryText,
      rating,
      matchedCount,
      pageContext: pageContextKey,
    });
  };

  const handleAskAdmin = async (msgId: string, questionText: string, msgLang: Language) => {
    setSendingToAdminId(msgId);
    try {
      const res = await submitUnansweredQuestion({
        questionText,
        lang: msgLang,
        pageContext: pageContextKey,
        guestName: effectiveUserName || undefined,
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, sentToAdmin: res.savedTo } : m))
      );
    } finally {
      setSendingToAdminId(null);
    }
  };

  const handleDeclineAdmin = (msgId: string) => {
    setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, declinedAdmin: true } : m)));
  };

  const handleReadFindingFullHere = useCallback(
    (item: ChatbotFindingItem) => {
      const resolved = resolveFullContentFromFinding(item, locale);
      handsFreeContextRef.current.lastFullContent = resolved;
      handsFreeContextRef.current.lastRoute = resolved.route || item.route || null;
      const fullMsg: ChatMessageItem = {
        id: `a_full_${Date.now()}`,
        role: 'assistant',
        text: resolved.displayText,
        lang,
        createdAt: new Date().toISOString(),
        spokenSegments: resolved.segments,
      };
      setMessages((prev) => [...prev, fullMsg]);
      speakRafiqiMessage(fullMsg);
    },
    [lang, locale, speakRafiqiMessage]
  );

  const [mushafFullscreenOpen, setMushafFullscreenOpen] = useState<boolean>(() =>
    typeof document !== 'undefined' && document.body.dataset.mushafOpen === 'true'
  );

  useEffect(() => {
    const onMushafVisibility = (evt: Event) => {
      const open = Boolean((evt as CustomEvent<{ open?: boolean }>).detail?.open);
      setMushafFullscreenOpen(open);
    };
    window.addEventListener('zahed:mushaf-visibility', onMushafVisibility);
    return () => {
      window.removeEventListener('zahed:mushaf-visibility', onMushafVisibility);
    };
  }, []);

  const isMushafRoute =
    mushafFullscreenOpen ||
    (route.view === 'encyclopedia' &&
      route.slug === 'quran' &&
      route.branchId === 'mushaf');

  const isAudioRoute =
    route.view === 'encyclopedia' && (route.slug === 'quran' || route.slug === 'audio');
  const bgBarVisible = Boolean(bgTrack && (bgPlaying || bgLoading || isAudioRoute));

  const OpenArrow = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      aria-hidden={isMushafRoute || undefined}
      className={`${isMushafRoute ? 'hidden' : 'fixed'} end-3 sm:bottom-5 sm:end-5 z-40 flex flex-col items-end transition-all duration-200 ${
        bgBarVisible ? 'bottom-28' : 'bottom-3'
      }`}
    >
      {isOpen && (
        <section
          role="dialog"
          aria-label={isAr ? 'رفيقي' : 'Rafiqi'}
          style={
            mobileViewportBox
              ? {
                  position: 'fixed',
                  top: `${mobileViewportBox.top}px`,
                  height: `${mobileViewportBox.height}px`,
                  left: '8px',
                  right: '8px',
                  zIndex: 60,
                }
              : undefined
          }
          className={`flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden ${
            mobileViewportBox
              ? 'w-auto'
              : `mb-2 transition-all duration-200 ${
                  isMaximized
                    ? 'w-[min(780px,calc(100vw-1.5rem))] h-[min(86dvh,780px)]'
                    : 'w-[min(430px,calc(100vw-1.5rem))] h-[min(620px,calc(100dvh-5.5rem))]'
                }`
          }`}
        >
          {/* Clean Compact Header */}
          <header className="px-4 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={ASSISTANT_AVATAR_URL}
                alt={isAr ? 'رفيقي' : 'Rafiqi'}
                className="h-9 w-auto object-contain shrink-0 select-none pointer-events-none"
              />
              <h2 className="font-editorial text-base font-bold leading-tight break-words leading-snug">
                {isAr ? 'رفيقي' : 'Rafiqi'}
              </h2>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {/* Optional Hands-Free Accessible Voice Companion Toggle (For Visually Impaired & Blind Users) */}
              <button
                type="button"
                onClick={handleToggleAccessibleVoice}
                title={
                  accessibleVoiceMode
                    ? isAr
                      ? 'إيقاف الوضع الصوتي الميسّر'
                      : 'Disable Hands-Free Accessible Voice Mode'
                    : isAr
                      ? 'تفعيل الوضع الصوتي الميسّر (لضعاف البصر والمكفوفين)'
                      : 'Enable Hands-Free Accessible Voice Mode'
                }
                aria-label={
                  isAr
                    ? 'الوضع الصوتي الميسّر لضعاف البصر والمكفوفين'
                    : 'Hands-Free Accessible Voice Mode'
                }
                aria-pressed={accessibleVoiceMode}
                className={`w-8 h-8 inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                  accessibleVoiceMode
                    ? 'bg-emerald-500 text-white shadow-sm ring-1 ring-white/50'
                    : 'text-[var(--zahed-ivory)]/75 hover:bg-white/10 hover:text-[var(--zahed-gold)]'
                }`}
              >
                <AudioLines className={`w-4 h-4 ${accessibleVoiceMode ? 'animate-pulse' : ''}`} />
              </button>

              {/* Icon-Only Official Human Voice Toggle (Auto-ON by default) */}
              <button
                type="button"
                onClick={handleToggleRafiqiVoice}
                title={
                  voiceEnabled
                    ? isAr
                      ? 'إيقاف القراءة الصوتية التلقائية'
                      : 'Mute automatic voice'
                    : isAr
                      ? 'تشغيل القراءة الصوتية التلقائية'
                      : 'Enable automatic voice'
                }
                aria-label={
                  voiceEnabled
                    ? isAr
                      ? 'إيقاف الصوت'
                      : 'Mute voice'
                    : isAr
                      ? 'تشغيل الصوت'
                      : 'Unmute voice'
                }
                aria-pressed={voiceEnabled}
                className={`w-8 h-8 inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                  voiceEnabled
                    ? 'bg-white/15 text-[var(--zahed-gold)] hover:bg-white/20'
                    : 'text-[var(--zahed-ivory)]/55 hover:bg-white/10 hover:text-[var(--zahed-ivory)]'
                }`}
              >
                {voiceEnabled ? (
                  <Volume2
                    className={`w-4 h-4 ${
                      speechSnap.speakingId?.startsWith('rafiqi_') ? 'animate-pulse' : ''
                    }`}
                  />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    stopOfflineSpeech();
                    handleResetChat();
                  }}
                  title={isAr ? 'محادثة جديدة' : 'New Chat'}
                  aria-label={isAr ? 'محادثة جديدة' : 'New Chat'}
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsMaximized((prev) => !prev)}
                aria-label={isMaximized ? (isAr ? 'تصغير' : 'Restore') : isAr ? 'تكبير' : 'Maximize'}
                className="hidden sm:inline-flex w-8 h-8 items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
              >
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  stopOfflineSpeech();
                  stopLiveDictation();
                  setIsOpen(false);
                }}
                aria-label={isAr ? 'تصغير' : 'Minimize'}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  stopOfflineSpeech();
                  stopLiveDictation();
                  setIsMaximized(false);
                  setIsOpen(false);
                }}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Accessible Hands-Free Voice Companion Status Strip (With One-Time Permission & Voice Barge-In) */}
          {accessibleVoiceMode && (
            <div
              role="status"
              aria-live="polite"
              className="px-3.5 py-2 border-b border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-between gap-2 shrink-0"
            >
              <div className="min-w-0 text-[11px] font-bold text-emerald-900 dark:text-emerald-200 leading-snug">
                {micPermState !== 'granted'
                  ? isAr
                    ? '🎙️ امنح إذن الميكروفون مرة واحدة ليعمل رفيقي بالصوت الحر بدون لمس'
                    : '🎙️ Grant microphone access once for zero-touch voice control'
                  : isDictating
                    ? isAr
                      ? '🎙️ أستمع إليك الآن… تكلّم بحرية (إرسال تلقائي بعد ٣ ثوانٍ)'
                      : '🎙️ Listening… Auto-sends after 3s silence'
                    : speechSnap.speakingId?.startsWith('rafiqi_')
                      ? isAr
                        ? '🔊 أتحدّث الآن… تكلّم بصوتك في أي لحظة لمقاطعتي فوراً'
                        : '🔊 Speaking… Just talk anytime to interrupt me immediately'
                      : isAr
                        ? 'الوضع الصوتي الحر جاهز · قل «شغّل سورة / أذكار الصباح / مواقيت الصلاة / اقرأ لي هنا»'
                        : 'Hands-Free Ready · Say "Play Surah / Morning Adhkar / Prayer Times / Read here"'}
              </div>
              {micPermState !== 'granted' ? (
                <button
                  type="button"
                  onClick={() => void handleGrantUnifiedPermissionsOnce()}
                  className="min-h-[34px] px-2.5 rounded-lg bg-emerald-700 text-white text-[11px] font-bold shrink-0 cursor-pointer hover:bg-emerald-800"
                >
                  {isAr ? 'تفعيل الإذن مرة واحدة' : 'Allow Once'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleToggleLiveDictation}
                  className="min-h-[34px] px-2.5 rounded-lg bg-emerald-700 text-white text-[11px] font-bold shrink-0 cursor-pointer hover:bg-emerald-800"
                >
                  {isDictating
                    ? isAr
                      ? 'إيقاف'
                      : 'Stop'
                    : isAr
                      ? 'تحدّث / قاطع'
                      : 'Speak'}
                </button>
              )}
            </div>
          )}

          {/* Compact Quick-Action Bar: School Radio + Direct Support */}
          <div className="px-3 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)]/80 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleQuickSchoolRadio}
              className="flex-1 h-8 px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Radio className="w-3.5 h-3.5 shrink-0" />
              <span className="break-words leading-snug">{srUi.btn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSupportFormOpen((prev) => !prev);
                setSupportSentNotice(null);
              }}
              className={`flex-1 h-8 px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                supportFormOpen
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[var(--text-primary)]'
              }`}
            >
              <Headphones className="w-3.5 h-3.5 shrink-0" />
              <span className="break-words leading-snug">{srUi.supportBtn}</span>
            </button>
          </div>

          {/* Inline Direct Support Composer */}
          {supportFormOpen && (
            <form
              onSubmit={handleSubmitDirectSupport}
              className="px-3.5 py-3 border-b border-[var(--accent-gold-line)] bg-[var(--bg-surface)] space-y-2 shrink-0"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? 'اكتب سؤالك أو ملاحظتك مباشرةً لفريق الدعم الفني'
                      : 'Send a direct message to Support'}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => setSupportFormOpen(false)}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                value={supportDraft}
                onChange={(e) => setSupportDraft(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتب رسالتك هنا وسنرد عليك في إشعارات رفيقي والجرس...'
                    : 'Write your message here; our team will notify you once replied...'
                }
                className="w-full p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)] resize-none"
              />
              <div className="flex items-center justify-between gap-2">
                {supportSentNotice ? (
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    {isAr ? 'تم الإرسال بنجاح ✓' : 'Sent ✓'}
                  </span>
                ) : (
                  <span className="text-[10px] text-[var(--text-muted)]">
                    {isAr ? 'يصل مباشرةً للإدارة العليا' : 'Delivered directly to Support'}
                  </span>
                )}
                <button
                  type="submit"
                  disabled={!supportDraft.trim() || supportSending}
                  className="h-8 px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {supportSending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{isAr ? 'إرسال للدعم' : 'Send to Support'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4 bg-[var(--bg-canvas)]/60">
            {/* Concise 1-line Welcome */}
            <div className="rounded-2xl rounded-ts-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
              <p>{welcomeMessage}</p>
            </div>

            {/* New-Day Conversation Continuity Prompt (Yes = Fresh Chat / No = Keep Previous) */}
            {newDayPromptOpen && messages.length > 0 && (
              <div className="rounded-2xl border border-[var(--zahed-gold)]/60 bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/12 px-3.5 py-3 space-y-2.5">
                <p className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-relaxed">
                  {(NEW_DAY_PROMPT_I18N[locale] || NEW_DAY_PROMPT_I18N.ar).question}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetChat}
                    className="h-8 px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    {(NEW_DAY_PROMPT_I18N[locale] || NEW_DAY_PROMPT_I18N.ar).yesBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleKeepPreviousChat}
                    className="h-8 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer transition-colors"
                  >
                    {(NEW_DAY_PROMPT_I18N[locale] || NEW_DAY_PROMPT_I18N.ar).noBtn}
                  </button>
                </div>
              </div>
            )}

            {/* Quick Starting Suggestions (only when empty) */}
            {messages.length === 0 && (
              <div className="flex flex-col gap-1.5">
                {suggestedQuestions.map((q, qIdx) => (
                  <button
                    key={`${q}-${qIdx}`}
                    type="button"
                    onClick={() => handleSendMessage(q)}
                    className="w-full text-start px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-xs sm:text-sm text-[var(--text-primary)] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span>{q}</span>
                    <OpenArrow className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {/* Conversation History */}
            {messages.map((msg, msgIdx) => {
              const isUserMsg = msg.role === 'user';
              return (
                <div
                  key={`${msg.id}-${msgIdx}`}
                  className={`flex flex-col gap-2 ${isUserMsg ? 'items-end' : 'items-start'}`}
                >
                  {/* Support Reply Highlight Header */}
                  {msg.supportReplyMeta && (
                    <div className="w-full max-w-[95%] rounded-2xl border-2 border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/35 p-3.5 space-y-2 shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        <Headphones className="w-4 h-4 shrink-0" />
                        <span>
                          {isAr
                            ? 'تم التواصل مع الدعم الفني — وهذه إجابة الدعم عليك:'
                            : 'Support Team Reply:'}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] border-s-2 border-[var(--accent-gold)] ps-2">
                        {isAr ? `سؤالك: «${msg.supportReplyMeta.originalQuestion}»` : `Your question: "${msg.supportReplyMeta.originalQuestion}"`}
                      </p>
                      <p className="text-sm leading-relaxed text-[var(--text-primary)] whitespace-pre-line font-medium">
                        {msg.text.replace(/^تم التواصل مع الدعم الفني — وهذه إجابة الدعم عليك:\n\n/, '').replace(/^Support has replied to your question:\n\n/, '')}
                      </p>
                      {msg.supportReplyMeta.repliedBy && (
                        <p className="text-[10px] text-[var(--text-muted)]">
                          — {msg.supportReplyMeta.repliedBy}
                        </p>
                      )}
                    </div>
                  )}

                  {!msg.supportReplyMeta && (
                    <div
                      className={`max-w-[92%] flex items-end gap-1.5 ${
                        isUserMsg ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                          isUserMsg
                            ? 'rounded-te-sm bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                            : 'rounded-ts-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                        }`}
                      >
                        {msg.text}
                      </div>
                      {!isUserMsg && (
                        <button
                          type="button"
                          onClick={() => speakRafiqiMessage(msg, true)}
                          aria-label={
                            speechSnap.speakingId === `rafiqi_${msg.id}`
                              ? isAr
                                ? 'إيقاف الصوت'
                                : 'Stop audio'
                              : isAr
                                ? 'استماع'
                                : 'Listen'
                          }
                          className={`w-7 h-7 shrink-0 inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                            speechSnap.speakingId === `rafiqi_${msg.id}`
                              ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-gold)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] hover:border-[var(--accent-gold-line)]'
                          }`}
                        >
                          {speechSnap.speakingId === `rafiqi_${msg.id}` && speechSnap.loading ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : speechSnap.speakingId === `rafiqi_${msg.id}` ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Interactive School Radio Preview + Copy/PDF/JPG */}
                  {!isUserMsg && msg.schoolRadio && (
                    <SchoolRadioPreviewCard
                      initialDay={msg.schoolRadio.dayNumber}
                      initialStage={msg.schoolRadio.stage}
                      stageAutoDetected={msg.schoolRadio.stageAutoDetected}
                      locale={locale}
                      onUpdateMessageState={(nextDay, nextStage) => {
                        setMessages((prev) =>
                          prev.map((m) =>
                            m.id === msg.id
                              ? {
                                  ...m,
                                  schoolRadio: {
                                    dayNumber: nextDay,
                                    stage: nextStage,
                                    stageAutoDetected: false,
                                  },
                                }
                              : m
                          )
                        );
                      }}
                    />
                  )}

                  {/* Open Founder Letter Full-Screen Button */}
                  {!isUserMsg && msg.openFounderModal && (
                    <button
                      type="button"
                      onClick={() => openFounderLetterModal()}
                      className="h-9 px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Feather className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
                      <span>{isAr ? 'اقرأ رسالة المؤسس كاملة' : 'Open Founder’s Full Letter'}</span>
                    </button>
                  )}

                  {/* Direct Findings with Small Inline «عرض المصدر» Button Beside Each */}
                  {!isUserMsg && msg.findings && msg.findings.length > 0 && (
                    <div className="w-full max-w-[95%] space-y-2">
                      {msg.findings.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0 flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent-secondary)]">
                              <BookOpen className="w-3.5 h-3.5 shrink-0" />
                              <span className="break-words leading-snug">
                                {item.sectionLabel} · {item.reference}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleReadFindingFullHere(item)}
                                className="h-7 px-2 rounded-lg border border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 hover:border-emerald-600 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1 shrink-0 cursor-pointer"
                              >
                                <Volume2 className="w-3 h-3" />
                                <span>{isAr ? 'اقرأ هنا' : 'Read here'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenFindingSource(item)}
                                className="h-7 px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                              >
                                <span>{uiStrings.rafiqiOpenSource}</span>
                                <ExternalLink className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <p
                            dir={item.kind === 'quran' ? 'rtl' : undefined}
                            className={
                              item.kind === 'quran'
                                ? 'font-scripture text-lg text-[var(--text-primary)] leading-[1.95] text-start'
                                : 'text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed'
                            }
                          >
                            {item.snippet}
                          </p>

                          {item.translatedSnippet && (
                            <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1">
                              <p
                                dir="ltr"
                                className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                              >
                                {item.translatedSnippet}
                              </p>
                              {item.translatorLabel && (
                                <p className="text-[10px] font-semibold text-[var(--accent-secondary)]">
                                  {item.translatorLabel}
                                </p>
                              )}
                            </div>
                          )}

                          {(() => {
                            if (item.kind !== 'quran') return null;
                            const qRef =
                              item.surahNumber && item.ayahNumber
                                ? { surah: item.surahNumber, fromAyah: item.ayahNumber }
                                : parseQuranRefFromSource(item.reference);
                            if (!qRef) return null;
                            return (
                              <div className="pt-1.5 flex items-center justify-end">
                                <QuranVerseTafsirButton
                                  surah={qRef.surah}
                                  ayah={qRef.fromAyah}
                                  endAyah={qRef.toAyah}
                                  arabicText={item.snippet}
                                  fallbackTranslationEn={item.translatedSnippet}
                                  compact
                                />
                              </div>
                            );
                          })()}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Numbered Interactive Choices (١ / ٢ / ٣ — Speak or Tap!) */}
                  {!isUserMsg && msg.numberedChoices && msg.numberedChoices.length > 0 && (
                    <div className="w-full max-w-[95%] space-y-1.5 pt-0.5">
                      {msg.numberedChoices.map((choice) => (
                        <button
                          key={choice.number}
                          type="button"
                          onClick={() => handleSendMessage(String(choice.number))}
                          className="w-full text-start px-3 py-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] hover:bg-[var(--zahed-petrol)] hover:text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold text-[var(--text-primary)] transition-colors flex items-center gap-2.5 cursor-pointer group"
                        >
                          <span className="w-6 h-6 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums">
                            {formatDigits(choice.number, isAr)}
                          </span>
                          <span className="flex-1 leading-snug">
                            {isAr ? choice.labelAr : choice.labelEn}
                          </span>
                          <OpenArrow className="w-3.5 h-3.5 text-[var(--accent-secondary)] group-hover:text-[var(--zahed-gold)] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Brief Clarifying Question + Numbered Clickable Chips */}
                  {!isUserMsg && msg.clarification && (
                    <div className="w-full max-w-[95%] space-y-1.5 pt-0.5">
                      <p className="text-xs font-semibold text-[var(--text-secondary)]">
                        {msg.clarification.prompt}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.clarification.options.map((opt, idx) => (
                          <button
                            key={`${opt.query}-${idx}`}
                            type="button"
                            onClick={() => handleSendMessage(opt.query)}
                            className="min-h-[34px] px-3 py-1 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] hover:bg-[var(--zahed-petrol)] hover:text-[var(--zahed-ivory)] text-xs font-semibold text-[var(--text-primary)] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <span className="w-5 h-5 rounded-md bg-[var(--zahed-gold)]/25 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums">
                              {formatDigits(idx + 1, isAr)}
                            </span>
                            <span>{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Did You Mean */}
                  {!isUserMsg && msg.didYouMean && (
                    <button
                      type="button"
                      onClick={() => handleSendMessage(msg.didYouMean!)}
                      className="px-3 py-1.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--accent-primary)] hover:border-[var(--zahed-gold)] cursor-pointer"
                    >
                      {isAr ? `هل تقصد: ${msg.didYouMean}؟` : `Did you mean: ${msg.didYouMean}?`}
                    </button>
                  )}

                  {/* Explicit Escalation Confirmation for Unknown Questions */}
                  {!isUserMsg && msg.isUnanswered && msg.originalQuery && (
                    <div className="w-full max-w-[94%]">
                      {!msg.sentToAdmin && !msg.declinedAdmin ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={sendingToAdminId === msg.id}
                            onClick={() => handleAskAdmin(msg.id, msg.originalQuery!, msg.lang)}
                            className="h-9 px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-sm"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>
                              {sendingToAdminId === msg.id
                                ? isAr
                                  ? 'جارٍ الإرسال للدعم...'
                                  : 'Sending...'
                                : isAr
                                  ? 'نعم، أرسل للدعم ✓'
                                  : 'Yes, Send to Support ✓'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeclineAdmin(msg.id)}
                            className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                          >
                            {isAr ? 'لا، شكراً' : 'No, thanks'}
                          </button>
                        </div>
                      ) : msg.declinedAdmin ? (
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {isAr
                            ? 'حسناً، لم يُرسل السؤال — يمكنك سؤالي عن أي موضوع آخر في أي وقت.'
                            : 'Okay, not sent — feel free to ask me anything else anytime.'}
                        </p>
                      ) : (
                        <div className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--status-approved)] space-y-1">
                          <div className="flex items-center gap-1.5 font-semibold">
                            <Check className="w-4 h-4 shrink-0" />
                            <span>
                              {msg.sentToAdmin === 'firestore'
                                ? isAr
                                  ? 'وصل سؤالك للدعم الفني ✓ وسيصلك إشعار فوري هنا وفي الجرس فور الرد عليك.'
                                  : 'Sent to Support ✓ You will be notified immediately once answered.'
                                : isAr
                                  ? 'تم الحفظ مؤقتاً — سجّل دخولك لإرساله واستقبال الرد.'
                                  : 'Saved locally — sign in to send & receive the reply.'}
                            </span>
                          </div>
                          {msg.sentToAdmin === 'local_pending' && (
                            <button
                              type="button"
                              onClick={() => handleNavigateRoute({ view: 'account' })}
                              className="text-xs font-bold text-[var(--accent-primary)] underline cursor-pointer"
                            >
                              {isAr ? 'تسجيل الدخول' : 'Sign in'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Quiet Feedback */}
                  {!isUserMsg && msg.originalQuery && msg.findings && msg.findings.length > 0 && (
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] px-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleRateAnswer(
                            msg.id,
                            msg.originalQuery!,
                            'helpful',
                            msg.findings?.length || 0
                          )
                        }
                        aria-label={isAr ? 'مفيدة' : 'Helpful'}
                        className={`px-2 py-1 rounded-md border inline-flex items-center gap-1 cursor-pointer ${
                          msg.rating === 'helpful'
                            ? 'border-[var(--status-approved)] text-[var(--status-approved)] font-semibold'
                            : 'border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>{isAr ? 'مفيدة' : 'Helpful'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleRateAnswer(
                            msg.id,
                            msg.originalQuery!,
                            'not_helpful',
                            msg.findings?.length || 0
                          )
                        }
                        aria-label={isAr ? 'غير مفيدة' : 'Not helpful'}
                        className={`px-2 py-1 rounded-md border inline-flex items-center gap-1 cursor-pointer ${
                          msg.rating === 'not_helpful'
                            ? 'border-[var(--status-alert)] text-[var(--status-alert)] font-semibold'
                            : 'border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <ThumbsDown className="w-3 h-3" />
                        <span>{isAr ? 'لا' : 'No'}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {isThinking && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-ts-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--text-secondary)] inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--zahed-gold)] shrink-0" />
                  <span>{isAr ? 'جارٍ البحث...' : 'Searching...'}</span>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Auto-Growing 2-Line Composer with Icon-Only Live Voice Mic & Send */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-2.5 sm:p-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] shrink-0 space-y-1.5"
          >
            {micNotice && (
              <p className="text-[11px] text-amber-700 dark:text-amber-400 px-1">
                {micNotice}
              </p>
            )}
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                disabled={isThinking}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder={uiStrings.rafiqiInputPlaceholder}
                className="flex-1 min-w-0 min-h-[44px] max-h-[104px] px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)] disabled:opacity-60 resize-none overflow-y-auto"
              />
              <button
                type="button"
                disabled={isThinking}
                onClick={handleToggleLiveDictation}
                aria-label={
                  isDictating
                    ? isAr
                      ? 'إيقاف الإملاء الصوتي'
                      : 'Stop voice typing'
                    : isAr
                      ? 'الكتابة بالصوت'
                      : 'Voice typing'
                }
                aria-pressed={isDictating}
                className={`w-11 h-11 inline-flex items-center justify-center rounded-xl border transition-all shrink-0 cursor-pointer disabled:opacity-45 ${
                  isDictating
                    ? 'border-red-500 bg-red-600 text-white shadow-md shadow-red-500/30 animate-pulse'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                {isDictating ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                aria-label={isAr ? 'إرسال' : 'Send'}
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] disabled:opacity-45 shrink-0 cursor-pointer"
              >
                {isThinking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Floating Transparent Draggable Avatar Trigger + Glowing Unread Support Reply Badge */}
      {!isOpen && (
        <button
          type="button"
          data-no-global-tick
          onPointerDown={handleAvatarPointerDown}
          onPointerMove={handleAvatarPointerMove}
          onPointerUp={handleAvatarPointerUp}
          onPointerCancel={() => {
            dragRef.current = null;
            setIsDraggingAvatar(false);
          }}
          style={
            avatarPos
              ? {
                  position: 'fixed',
                  left: `${avatarPos.x}px`,
                  top: `${avatarPos.y}px`,
                  right: 'auto',
                  bottom: 'auto',
                  touchAction: 'none',
                  zIndex: 60,
                }
              : { touchAction: 'none' }
          }
          aria-label={
            unreadSupportReplyCount > 0
              ? isAr
                ? `رفيقي — لديك ${unreadSupportReplyCount} رد جديد من الدعم الفني`
                : `Rafiqi — ${unreadSupportReplyCount} new Support reply`
              : isAr
                ? 'رفيقي — اسحب للتحريك أو اضغط للفتح'
                : 'Rafiqi — Drag to move or tap to open'
          }
          title={
            unreadSupportReplyCount > 0
              ? isAr
                ? 'لديك رد جديد من الدعم الفني! اضغط لقراءته'
                : 'You have a new Support reply! Tap to read'
              : isAr
                ? 'اسحب رفيقي لأي مكان أو اضغط للتحدث'
                : 'Drag Rafiqi anywhere or click to chat'
          }
          className={`relative zahed-floating-avatar group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zahed-gold)] ${
            isDraggingAvatar ? 'cursor-grabbing scale-105 opacity-95' : 'cursor-grab'
          }`}
        >
          <img
            src={ASSISTANT_AVATAR_URL}
            alt={isAr ? 'رفيقي' : 'Rafiqi'}
            draggable={false}
            className="h-12 sm:h-14 w-auto object-contain select-none pointer-events-none opacity-90 group-hover:opacity-100 transition-all duration-200 group-hover:scale-105 drop-shadow-md"
          />
          {unreadSupportReplyCount > 0 && (
            <span
              className="absolute -top-1 end-0 min-w-[22px] h-[22px] px-1.5 rounded-full bg-red-600 text-white text-[11px] font-extrabold leading-none inline-flex items-center justify-center shadow-lg ring-2 ring-white dark:ring-slate-900 animate-bounce tabular-nums"
              aria-live="polite"
            >
              {unreadSupportReplyCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
};
