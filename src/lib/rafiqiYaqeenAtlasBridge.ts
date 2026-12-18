import type { AppLocale } from '../i18n/languages';
import type { Language } from '../types/zahed';
import type {
  ChatbotClarification,
  ChatbotEngineReply,
  ChatbotFindingItem,
} from './zahedChatbotEngine';
import {
  detectQueryLanguage,
  runLocalRafeeqyTurn,
} from '../yaqeen-atlas/utils/rafeeqyEngine';
import type {
  AzharChatTurnResponse,
  CategoryId,
  LanguageCode,
} from '../yaqeen-atlas/types/encyclopedia';

export interface YaqeenAtlasRafiqiParams {
  userMessage: string;
  uiLang: Language;
  uiLocale: AppLocale;
  activeEncyclopediaId?: string;
  /** When true, allows returning clarification or live Azhar encyclopedia fallback even for broad queries */
  allowBroadFallback?: boolean;
}

const VALID_AXIS_IDS = new Set<string>([
  'existential',
  'youth_faith',
  'science',
  'quran',
  'sunnah',
  'seerah',
  'women',
  'governance',
  'contemporary',
]);

function mapLocaleToAtlasLang(locale: AppLocale): LanguageCode {
  switch (locale) {
    case 'ar':
    case 'en':
    case 'fr':
    case 'de':
    case 'nl':
    case 'tr':
    case 'id':
    case 'es':
      return locale;
    default:
      return 'en';
  }
}

function trimClean(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trim()}…`;
}

/**
 * High-signal intent detector: recognizes doubts, apologetics, atheism/philosophy,
 * youth faith struggles, comparative religion, contemporary science doubts,
 * Visual Debates Academy scholars, and Al-Azhar Encyclopedia titles so central «رفيقي»
 * routes them directly to the full Yaqeen-Alzahed scholarly brain without interfering
 * with Quran/Fiqh/Hadith/Radio/Calculators queries.
 */
const YAQEEN_PRIORITY_REGEX =
  /(شبه[هة]|شبهات|رد علي|الرد علي|الالحاد|ملحد|ملاحده|لاادري|اللاادريه|الربوبي[هة]|لاديني|معضل[هة] الشر|خلق الشر|من خلق الله|مين خلق ربنا|مسير ام مخير|مسير ولا مخير|مجبور ولا مخير|ابديه العذاب|تعدد الاديان|اشمعني الاسلام|اله الفجوات|العدمي[هة]|حجر ثقيل|اخلاق بدون|داروين|التطور|اصله قرد|الفراغ الكمي|لورانس كراوس|هوكينج|الضبط الدقيق|الاكوان المتعدده|فرضيه المحاكاه|ما بعد الانسانيه|كريسبر|الاستنساخ|الكائنات الفضائيه|حرق المصاحف|قصه الغرانيق|الايات الشيطانيه|القرانيون|القرانيين|البخاري 200|حديث الذباب|الدبانه|ابوال الابل|بول الابل|ناقصات عقل|سحر النبي|قتل الوزغ|السيده عائشه|عائشه 9|عائشة تسع|حد السيف|انتشر بالسيف|بني قريظه|كعب بن الاشرف|الفارقليط|تثنيه 18|البشارات بمحمد|الصلب والفداء|الخطيئه الاصليه|التثليث|اقانيم|موريس بوكاي|اظهار الحق|الكتاب المقدس كلام الله|هل المسيح هو الله|نص الولد|تورث نص|شهاده المراه|واضربوهن|ضرب الزوجه|القوامه|حد الرده|قتل المرتد|الرق والعبيد|ملك اليمين|سبايا|الجزيه|العلمانيه|الفتور|بصلي ومش حاسس|قلبي ميت|وسواس قهري|وساوس الكفر|افكار وحشه غصب|تاخر الدعاء|ربنا مبيستجيبش|بتوب وارجع|الانتكاس|مقاطع التشكيك|تيك توك.*شبه|احمد ديدات|ديدات|ذاكر نايك|نايك|ممدوح الفولي|محمد شاهين|هيثم طلعت|اياد قنيبي|بيان الاسلام|موسوعه بيان|الازهر.*شبه|قواعد الحوار الهادي|حوار هادئ|معجم.*اليقين|خريطه اليقين|موسوعات الازهر|الكتب الازهريه|كتب الازهر|المائه سؤال|100 سؤال|اختبار اليقين|ترسيخ اليقين|مسارات اليقين|عبد الله رشدي|منقذ السقار|السقار|سامي عامري|ابو شهبه|الخضر حسين|الزرقاني|المطعني|عماد الشربيني|هدايه الحيارى|اغاثه اللهفان|صيد الخاطر|مناظرات|اكاديميه المناظرات|atheis|agnostic|deis|problem of evil|who created god|free will|predestination|eternal hell|omnipotence paradox|god of the gaps|morality without god|darwin|evolution|fine tuning|quantum vacuum|simulation hypothesis|transhumanism|satanic verses|quran alone|hadith 200|fly hadith|camel urine|aisha age|banu qurayza|spread by sword|paraclete|trinity|crucifixion|atonement|maurice bucaille|deedat|zakir naik|wife beating|apostasy|slavery in islam|concubine|religious ocd|waswas|spiritual slump|al-azhar encyclopedia|yaqeen)/i;

function normalizeForPriorityCheck(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isYaqeenPriorityQuery(
  userMessage: string,
  activeEncyclopediaId?: string
): boolean {
  const norm = normalizeForPriorityCheck(userMessage);
  if (norm.length < 3) return false;
  // Never hijack pure Quran-only or Hadith-only requests
  if (/(في القران فقط|من القران فقط|في السنه فقط|من السنه فقط|quran only|hadith only)/i.test(norm)) {
    return false;
  }
  if (YAQEEN_PRIORITY_REGEX.test(norm)) {
    return true;
  }
  // Inside Yaqeen encyclopedia, let Yaqeen Atlas evaluate questions first
  if (activeEncyclopediaId === 'yaqeen' && norm.length >= 4) {
    return true;
  }
  return false;
}

function inferBranchIdFromQuestionId(questionId: string): string {
  if (!questionId) return 'atlas-axes';
  if (questionId.startsWith('glossary-')) return 'methodology';
  if (questionId.startsWith('case-')) return 'methodology';
  if (questionId.startsWith('dialogue-')) return 'immunity:dialogue';
  if (questionId.startsWith('path-')) return 'methodology';
  if (questionId.startsWith('quiz-')) return 'immunity';
  if (questionId.startsWith('ep-') || questionId.startsWith('academy-')) {
    return `episode:${questionId.replace(/^(ep-|academy-)/, '')}`;
  }
  if (questionId.startsWith('book-')) {
    return `book:${questionId.replace(/^book-/, '')}:0`;
  }
  if (questionId.startsWith('enc-')) {
    // Format from rafeeqyEngine: enc-<bookId>-<pageNumber>
    const m = questionId.match(/^enc-(.+)-(\d+)$/);
    if (m) {
      const pageIdx = Math.max(0, Number(m[2]) - 1);
      return `book:${m[1]}:${pageIdx}`;
    }
    return 'encyclopedias';
  }
  // Standard 100 Q&As format: existential-01, youth-01, science-01, quran-01, sunnah-01, seerah-01, women-01, governance-01, contemporary-01
  const prefix = questionId.split('-')[0];
  const axisId: CategoryId | null =
    prefix === 'youth'
      ? 'youth_faith'
      : VALID_AXIS_IDS.has(prefix)
        ? (prefix as CategoryId)
        : null;
  if (axisId) {
    return `question:${questionId}@${axisId}`;
  }
  return 'all-questions';
}

function buildFindingsFromAtlasTurn(
  turn: AzharChatTurnResponse,
  isAr: boolean
): ChatbotFindingItem[] {
  const findings: ChatbotFindingItem[] = [];
  const entry = turn.structured_entry;

  // 1. Primary scholarly answer card deep-linked straight into the unified Yaqeen workspace
  if (turn.include_structured_entry && entry && entry.formal_question) {
    const branchId = inferBranchIdFromQuestionId(entry.question_id);
    const isEncOnly = entry.question_id.startsWith('enc-');

    if (!isEncOnly) {
      const summaryParts: string[] = [];
      if (entry.tldr_summary) {
        summaryParts.push(entry.tldr_summary);
      }
      if (
        entry.logical_and_historical_response &&
        entry.logical_and_historical_response !== entry.tldr_summary
      ) {
        summaryParts.push(trimClean(entry.logical_and_historical_response, 280));
      }
      const scriptural = entry.scriptural_evidence?.[0]?.text;
      if (scriptural) {
        summaryParts.push(
          `${isAr ? 'الشاهد الشرعي:' : 'Scriptural proof:'} ${trimClean(scriptural, 180)}`
        );
      }

      findings.push({
        id: `yaqeen-atlas:${entry.question_id}`,
        kind: 'entry',
        sectionLabel: isAr
          ? `اليقين والبراهين · ${entry.category}`
          : `Certainty & Proofs · ${entry.category}`,
        reference: entry.formal_question,
        snippet: summaryParts.join('\n\n'),
        route: {
          view: 'encyclopedia',
          slug: 'yaqeen',
          branchId,
        },
      });
    }
  }

  // 2. Live Al-Azhar Encyclopedia / Full Book hits deep-linked to the exact page in BookReaderView
  if (turn.encyclopedia_hits && turn.encyclopedia_hits.length > 0) {
    for (const hit of turn.encyclopedia_hits.slice(0, 2)) {
      const pageIdx = Math.max(0, (hit.pageNumber || 1) - 1);
      findings.push({
        id: `yaqeen-book:${hit.bookId}:${hit.pageNumber}`,
        kind: 'encyclopedia',
        sectionLabel: isAr
          ? `موسوعة أزهرية · ${hit.bookTitle}`
          : `Al-Azhar Library · ${hit.bookTitle}`,
        reference: `${hit.title} (${isAr ? 'ص' : 'p.'} ${hit.pageNumber})`,
        snippet: trimClean(hit.snippet, 260),
        route: {
          view: 'encyclopedia',
          slug: 'yaqeen',
          branchId: `book:${hit.bookId}:${pageIdx}`,
        },
      });
    }
  }

  // 3. Related Visual Debate Academy episodes deep-linked straight into the In-App Media Theater
  if (turn.academy_links && turn.academy_links.length > 0) {
    for (const ep of turn.academy_links.slice(0, 2)) {
      findings.push({
        id: `yaqeen-episode:${ep.id}`,
        kind: 'encyclopedia',
        sectionLabel: isAr
          ? `أكاديمية المناظرات · ${ep.durationLabel}`
          : `Visual Debates Academy · ${ep.durationLabel}`,
        reference: ep.title,
        snippet: ep.subtitle,
        route: {
          view: 'encyclopedia',
          slug: 'yaqeen',
          branchId: `episode:${ep.id}`,
        },
      });
    }
  }

  return findings;
}

/**
 * Queries the full Yaqeen-Alzahed scholarly brain (100 Q&As across 9 languages,
 * colloquial aliases, glossary, youth cases, calm dialogue guides, visual debates,
 * and live Al-Azhar books) and translates the result into Al-Zahid's unified
 * ChatbotEngineReply format with direct deep-links.
 */
export async function queryYaqeenAtlasForRafiqi(
  params: YaqeenAtlasRafiqiParams
): Promise<{
  reply: ChatbotEngineReply;
  isCuratedEntry: boolean;
  findings: ChatbotFindingItem[];
} | null> {
  const { userMessage, uiLocale, allowBroadFallback = false } = params;
  const fallbackAtlasLang = mapLocaleToAtlasLang(uiLocale);
  const detectedAtlasLang = detectQueryLanguage(userMessage, fallbackAtlasLang);
  const replyLocale: AppLocale =
    detectedAtlasLang === 'ar'
      ? 'ar'
      : detectedAtlasLang === 'ur'
        ? uiLocale === 'ar'
          ? 'ar'
          : 'en'
        : (detectedAtlasLang as AppLocale);
  const replyLang: Language = replyLocale === 'ar' ? 'ar' : 'en';
  const isAr = replyLang === 'ar';

  let turn: AzharChatTurnResponse;
  try {
    turn = await runLocalRafeeqyTurn(userMessage, [], detectedAtlasLang);
  } catch {
    return null;
  }

  // Handle clarification when query touched multiple Yaqeen entries (only if broad fallback / active Yaqeen)
  if (turn.reply_mode === 'clarify') {
    const hasSpecificClarification =
      allowBroadFallback &&
      turn.clarifying_questions.length > 0 &&
      // Exclude generic "no match" fallback which always starts with default existential-01
      !/لم أجد تطابقاً دقيقاً|No exact vetted Al-Azhar entry|Aucune fiche|Kein geprüfter|Er is geen exacte|Sorunuzla doğrudan|Belum ditemukan|No se encontró/i.test(
        turn.conversational_reply
      );

    if (!hasSpecificClarification) {
      return null;
    }

    const clarification: ChatbotClarification = {
      prompt: turn.conversational_reply,
      options: turn.clarifying_questions.slice(0, 4).map((q) => ({
        label: q,
        query: q,
      })),
    };

    return {
      isCuratedEntry: false,
      findings: [],
      reply: {
        replyLang,
        replyLocale,
        text: turn.conversational_reply,
        clarification,
        findings: [],
        sources: [],
        isUnanswered: false,
        expandedTerms: [],
        fatwaDisclaimer: false,
        distressSupportNote: false,
      },
    };
  }

  if (turn.reply_mode !== 'scholarly_answer' && turn.reply_mode !== 'follow_up') {
    return null;
  }

  const entry = turn.structured_entry;
  const isEncOnlyFallback = Boolean(entry?.question_id?.startsWith('enc-'));

  // If this was only a generic live-book hit and caller did NOT allow broad fallback, skip
  if (isEncOnlyFallback && !allowBroadFallback) {
    return null;
  }

  const findings = buildFindingsFromAtlasTurn(turn, isAr);
  if (findings.length === 0) {
    return null;
  }

  const leadTitle = entry?.formal_question || '';
  const leadSummary = entry?.tldr_summary || '';
  const introText = isEncOnlyFallback
    ? isAr
      ? `وجدت لك ردوداً ودراسات موثّقة مباشرة داخل الموسوعات الأزهرية الكاملة في «اليقين والبراهين»:`
      : `I found documented studies directly inside Al-Azhar’s full encyclopedias in Certainty & Proofs:`
    : isAr
      ? `خلاصة الرد الموثّق حول «${leadTitle}»:\n${leadSummary}`
      : `Verified summary on "${leadTitle}":\n${leadSummary}`;

  const followups = (turn.suggested_followups || [])
    .filter((f) => Boolean(f && f.trim().length > 3))
    .slice(0, 3);

  const clarification: ChatbotClarification | undefined =
    followups.length > 0
      ? {
          prompt: isAr ? 'موضوعات متصلة يمكنك استكشافها:' : 'Related topics you can explore:',
          options: followups.map((q) => ({ label: q, query: q })),
        }
      : undefined;

  return {
    isCuratedEntry: !isEncOnlyFallback,
    findings,
    reply: {
      replyLang,
      replyLocale,
      text: introText,
      findings,
      clarification,
      sources: [],
      isUnanswered: false,
      expandedTerms: entry?.tags || [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    },
  };
}
