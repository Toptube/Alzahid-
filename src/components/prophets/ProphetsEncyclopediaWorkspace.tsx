import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Download,
  FileBadge2,
  FileText,
  GitBranch,
  MapPin,
  Palette,
  ScrollText,
  Search,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getProphetQuranRef,
  PROPHET_ERAS,
  PROPHETS_UI_I18N,
  QURANIC_PROPHETS,
  ULUL_AZM_PROPHETS,
  type ProphetEntry,
  type ProphetEraId,
} from '../../data/prophetsEncyclopediaData';
import {
  extractChapterVerseRef,
  type ProphetIdentityRecord,
} from '../../data/prophetsDeepNarratives';
import { PROPHETS_DEEP_RECORDS } from '../../data/prophetsDeepNarrativesPart2';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import {
  downloadProphetIdentityCardPng,
  downloadSvgElementAsPng,
  getProphetIdentityRows,
  printProphetIdentityCard,
  printProphetsTreeSvg,
} from '../../lib/prophetsExportUtils';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { QURAN_STORIES_UI_9 } from '../../data/quranStoriesData';
import { QuranStoriesPanel } from './QuranStoriesPanel';

type WorkspaceTab = 'tree' | 'ulul-azm' | 'all-prophets' | 'miracles-lessons' | 'quran-stories';
type TreeHighlightFilter = 'all' | 'ulul-azm' | 'ishmael' | 'isaac' | 'roots';

interface ProphetsEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

/**
 * Real Root-Up Organic Botanical Tree Coordinates (1120 × 1320)
 * Roots & Adam عليه السلام at BOTTOM -> Trunk through Idris & Nuh ->
 * Ibrahim عليه السلام at Central Fork -> Golden Ishmaelite Bough climbing to
 * Khatam al-Nabiyyin Muhammad ﷺ at the SUMMIT CROWN + Lush Emerald Israelite Canopy!
 */
const ROOT_UP_COORDS: Record<string, { x: number; y: number }> = {
  // Roots & Main Trunk (Bottom -> Center)
  adam: { x: 560, y: 1215 },
  idris: { x: 560, y: 1105 },
  nuh: { x: 560, y: 990 },

  // Lower-Left Ancient Arab Bough
  hud: { x: 225, y: 915 },
  salih: { x: 145, y: 795 },

  // Grand Central Trunk Fork (Father of Prophets)
  ibrahim: { x: 560, y: 845 },

  // Right Golden Ishmaelite Bough -> Summit Crown
  ismail: { x: 885, y: 645 },
  muhammad: { x: 865, y: 145 },

  // Left & Side Abrahamic Boughs
  lut: { x: 315, y: 755 },
  shuayb: { x: 150, y: 645 },
  ayyub: { x: 255, y: 535 },
  'dhul-kifl': { x: 150, y: 420 },

  // Center-Left Lush Emerald Israelite Canopy (Bottom -> Top)
  ishaq: { x: 535, y: 710 },
  yaqub: { x: 520, y: 595 },
  yusuf: { x: 705, y: 505 },
  yunus: { x: 345, y: 435 },
  musa: { x: 530, y: 460 },
  harun: { x: 400, y: 355 },
  dawud: { x: 585, y: 340 },
  sulayman: { x: 715, y: 280 },
  ilyas: { x: 330, y: 240 },
  alyasa: { x: 220, y: 155 },
  zakariyya: { x: 565, y: 220 },
  yahya: { x: 445, y: 120 },
  isa: { x: 670, y: 120 },
};

function mapBranchToTab(branchId?: string): WorkspaceTab {
  if (branchId === 'quran-stories' || branchId?.startsWith('story:')) {
    return 'quran-stories';
  }
  if (branchId?.startsWith('prophet:')) {
    return 'all-prophets';
  }
  switch (branchId) {
    case 'ulul-azm':
      return 'ulul-azm';
    case 'all-prophets':
      return 'all-prophets';
    case 'miracles-lessons':
      return 'miracles-lessons';
    default:
      return 'tree';
  }
}

function buildFallbackIdentity(prophet: ProphetEntry): ProphetIdentityRecord {
  return {
    fullNameAr: `${prophet.nameAr} ${prophet.honorificAr}`,
    fullNameEn: `${prophet.nameEn} (${prophet.honorificEn})`,
    fatherAr: prophet.lineageAr,
    fatherEn: prophet.lineageEn,
    motherAr: 'من بيت النبوة الصالح (لم يُذكر اسمها في القرآن الكريم)',
    motherEn: 'From a righteous prophetic household (unnamed in the Quran)',
    tribeOrLineageAr: prophet.lineageAr,
    tribeOrLineageEn: prophet.lineageEn,
    spousesAr: 'ورد ذكر أهله في كتب السير والتاريخ',
    spousesEn: 'Mentioned in classical prophetic histories',
    childrenAr: 'ذرية صالحة مباركة',
    childrenEn: 'Righteous blessed descendants',
    birthPlaceAr: prophet.regionAr,
    birthPlaceEn: prophet.regionEn,
    lifespanOrMissionAr: prophet.nationAr,
    lifespanOrMissionEn: prophet.nationEn,
    deathPlaceAr: prophet.regionAr,
    deathPlaceEn: prophet.regionEn,
  };
}

/**
 * Builds ONE unified strictly ordered SpeechSegment[] playlist for a Prophet
 * (specially engineered for blind & low-vision listeners):
 * 1) Official Authenticated Identity Card (البطاقة التعريفية الموثّقة)
 * 2) Signature Quranic Verse recited automatically by Sheikh Muhammad Jibril
 * 3) Full Multi-Chapter Story in exact order (Egyptian male voice seamlessly
 *    pausing for Sheikh Muhammad Jibril on every embedded Quranic verse)
 * 4) Miracles & Key Spiritual Lessons
 */
function buildProphetUnifiedSegments(
  prophet: ProphetEntry,
  isAr: boolean,
  locale: string
): SpeechSegment[] {
  const deep = PROPHETS_DEEP_RECORDS[prophet.id];
  const identity = deep?.identity || buildFallbackIdentity(prophet);
  const identityRows = getProphetIdentityRows(prophet, identity, isAr);
  const segments: SpeechSegment[] = [];
  const ttsLang = isAr ? 'ar' : locale;

  // 1) Title + Full Official Identity Card (read first, clearly and naturally)
  const cardNarration = isAr
    ? `البطاقة التعريفية الموثقة للنبي ${prophet.nameAr} ${prophet.honorificAr}، ${prophet.titleAr}. ` +
      identityRows.map((r) => `${r.label}: ${r.value}.`).join(' ')
    : `Authenticated Identity Card of Prophet ${prophet.nameEn}, ${prophet.titleEn}. ` +
      identityRows.map((r) => `${r.label}: ${r.value}.`).join(' ');
  segments.push({ kind: 'tts', text: cardNarration, lang: ttsLang, style: 'scholar' });

  // 2) Signature Quranic Verse — Sheikh Muhammad Jibril recites right after the card!
  const mainRef = getProphetQuranRef(prophet);
  segments.push({
    kind: 'tts',
    text: isAr
      ? `ومن آيات القرآن الكريم في شأنه، قال الله تعالى في ${prophet.quranVerse.referenceAr}:`
      : `From the Holy Quran, ${prophet.quranVerse.referenceEn}:`,
    lang: ttsLang,
    style: 'scholar',
  });
  segments.push({ kind: 'quran', ref: mainRef });

  // 3) Full Story Chapters in exact chronological order
  if (deep && deep.chapters.length > 0) {
    segments.push({
      kind: 'tts',
      text: isAr
        ? `السيرة والقصة الكاملة لـ ${prophet.nameAr} ${prophet.honorificAr}.`
        : `The complete verified story of Prophet ${prophet.nameEn}.`,
      lang: ttsLang,
      style: 'scholar',
    });

    for (const ch of deep.chapters) {
      const chText = isAr
        ? `${ch.headingAr}. ${ch.paragraphsAr.join(' ')}`
        : `${ch.headingEn}. ${ch.paragraphsEn.join(' ')}`;
      segments.push({ kind: 'tts', text: chText, lang: ttsLang, style: 'scholar' });

      const chRef = extractChapterVerseRef(ch.verse);
      if (chRef) {
        segments.push({ kind: 'quran', ref: chRef });
      }
    }
  } else {
    const bioText = isAr
      ? `${prophet.summaryAr} ${prophet.biographyAr.join(' ')}`
      : `${prophet.summaryEn} ${prophet.biographyEn.join(' ')}`;
    segments.push({ kind: 'tts', text: bioText, lang: ttsLang, style: 'scholar' });
  }

  // 4) Verified Miracles & Spiritual Lessons
  const closingText = isAr
    ? `ومن أبرز معجزاته وآياته: ${prophet.miraclesAr.join('، ')}. ومن أعظم الدروس المستفادة من سيرته: ${prophet.lessonsAr.join('، ')}.`
    : `Key miracles: ${prophet.miraclesEn.join('. ')}. Key lessons: ${prophet.lessonsEn.join('. ')}.`;
  segments.push({ kind: 'tts', text: closingText, lang: ttsLang, style: 'scholar' });

  return segments;
}

export const ProphetsEncyclopediaWorkspace: React.FC<ProphetsEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = PROPHETS_UI_I18N[locale] || PROPHETS_UI_I18N.ar;

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(() => mapBranchToTab(initialBranchId));
  /** When non-null, renders the dedicated standalone Prophet Page cleanly at the top! */
  const [openedProphetId, setOpenedProphetId] = useState<string | null>(() =>
    initialBranchId?.startsWith('prophet:') ? initialBranchId.slice('prophet:'.length) : null
  );
  const [hoveredTreeId, setHoveredTreeId] = useState<string>('muhammad');
  const [treeFilter, setTreeFilter] = useState<TreeHighlightFilter>('all');
  const [treeZoom, setTreeZoom] = useState<number>(1);
  const [eraFilter, setEraFilter] = useState<ProphetEraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportingTreePng, setExportingTreePng] = useState(false);
  const [exportingCardPng, setExportingCardPng] = useState(false);

  const workspaceTopRef = useRef<HTMLElement | null>(null);
  const treeSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (initialBranchId) {
      setActiveTab(mapBranchToTab(initialBranchId));
      if (initialBranchId.startsWith('prophet:')) {
        setOpenedProphetId(initialBranchId.slice('prophet:'.length));
      } else {
        setOpenedProphetId(null);
      }
    }
  }, [initialBranchId]);

  const prophetMap = useMemo(() => {
    const map = new Map<string, ProphetEntry>();
    for (const p of QURANIC_PROPHETS) map.set(p.id, p);
    return map;
  }, []);

  const openedProphet = openedProphetId ? prophetMap.get(openedProphetId) || null : null;
  const openedIndex = openedProphet
    ? QURANIC_PROPHETS.findIndex((p) => p.id === openedProphet.id)
    : -1;

  // Trace unbroken lineage path down to Adam عليه السلام for the hovered node in the tree
  const activeAncestorIds = useMemo(() => {
    const chain = new Set<string>();
    let curr: ProphetEntry | undefined = prophetMap.get(hoveredTreeId);
    let guard = 0;
    while (curr && guard < 30) {
      chain.add(curr.id);
      curr = curr.treeParentId ? prophetMap.get(curr.treeParentId) : undefined;
      guard += 1;
    }
    return chain;
  }, [hoveredTreeId, prophetMap]);

  const matchesTreeFilter = (p: ProphetEntry): boolean => {
    if (treeFilter === 'all') return true;
    if (treeFilter === 'ulul-azm') return p.isUlulAzm;
    if (treeFilter === 'ishmael') {
      return (
        p.id === 'adam' ||
        p.id === 'idris' ||
        p.id === 'nuh' ||
        p.id === 'ibrahim' ||
        p.treeBranch === 'ishmael_line'
      );
    }
    if (treeFilter === 'isaac') {
      return p.id === 'ibrahim' || p.treeBranch === 'isaac_line';
    }
    if (treeFilter === 'roots') {
      return (
        p.treeBranch === 'roots' ||
        p.treeBranch === 'arab_ancient' ||
        p.treeBranch === 'levant_arabia'
      );
    }
    return true;
  };

  const filteredProphets = useMemo(() => {
    const qNorm = normalizeArabicText(searchQuery.trim());
    const qLow = searchQuery.trim().toLowerCase();
    return QURANIC_PROPHETS.filter((p) => {
      if (eraFilter !== 'all' && p.era !== eraFilter) return false;
      if (!qNorm && !qLow) return true;
      const arHaystack = normalizeArabicText(
        `${p.nameAr} ${p.titleAr} ${p.lineageAr} ${p.nationAr} ${p.regionAr} ${p.summaryAr} ${p.keywords.join(' ')}`
      );
      const enHaystack = `${p.nameEn} ${p.titleEn} ${p.nationEn} ${p.regionEn} ${p.summaryEn}`.toLowerCase();
      return (qNorm && arHaystack.includes(qNorm)) || (qLow && enHaystack.includes(qLow));
    });
  }, [eraFilter, searchQuery]);

  const openProphetProfile = (id: string) => {
    setOpenedProphetId(id);
    setHoveredTreeId(id);
    window.requestAnimationFrame(() => {
      workspaceTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const closeProphetProfile = () => {
    setOpenedProphetId(null);
    window.requestAnimationFrame(() => {
      workspaceTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  const handleSendProphetCardToStudio = (p: ProphetEntry) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? `${p.nameAr} ${p.honorificAr} · ${p.titleAr}`
          : `${p.nameEn} (${p.honorificEn}) · ${p.titleEn}`,
        mainText: isAr
          ? `﴿${p.quranVerse.arabicText}﴾\n\n${p.summaryAr}`
          : `“${p.quranVerse.translationEn}”\n\n${p.summaryEn}`,
        source: isAr
          ? `${p.quranVerse.referenceAr} · ${p.classicalSourceAr}`
          : `${p.quranVerse.referenceEn} · ${p.classicalSourceEn}`,
        isQuranText: true,
        lockedContent: true,
      },
      navigate
    );
  };

  const handleSendTreeToStudio = () => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? 'شجرة النبوة الشريفة · ٢٥ نبياً ورسولاً في القرآن الكريم'
          : 'The Prophetic Tree · 25 Quranic Prophets',
        mainText: isAr
          ? '﴿تِلْكَ الرُّسُلُ فَضَّلْنَا بَعْضَهُمْ عَلَىٰ بَعْضٍ ۘ مِّنْهُم مَّن كَلَّمَ اللَّهُ ۖ وَرَفَعَ بَعْضَهُمْ دَرَجَاتٍ﴾\n\nمن أبي البشر آدم عليه السلام في الجذور، مروراً بنوح وإبراهيم وموسى وعيسى، حتى خاتم النبيين محمد ﷺ.'
          : '“Those messengers — some of them We caused to exceed others.” From Adam in the roots through Nuh, Ibrahim, Musa & Isa to the Seal of Prophets Muhammad ﷺ.',
        source: isAr
          ? 'سورة البقرة · الآية ٢٥٣ · موسوعة الزاهد للأنبياء والرسل'
          : 'Surah Al-Baqarah · Ayah 253 · Al-Zahid Prophets Encyclopedia',
        isQuranText: true,
        lockedContent: true,
      },
      navigate
    );
  };

  const handleDownloadTreePng = async () => {
    if (!treeSvgRef.current || exportingTreePng) return;
    setExportingTreePng(true);
    await downloadSvgElementAsPng(
      treeSvgRef.current,
      'alzahid-prophets-tree-hd.png',
      1680,
      1980
    );
    setExportingTreePng(false);
  };

  const handlePrintTreePdf = () => {
    if (!treeSvgRef.current) return;
    printProphetsTreeSvg(treeSvgRef.current, isAr);
  };

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  // =========================================================================
  // STANDALONE DEDICATED FULL-PAGE PROPHET PROFILE VIEW (ZERO SCROLL CONFUSION)
  // =========================================================================
  if (openedProphet) {
    const deep = PROPHETS_DEEP_RECORDS[openedProphet.id];
    const identity = deep?.identity || buildFallbackIdentity(openedProphet);
    const identityRows = getProphetIdentityRows(openedProphet, identity, isAr);
    const chapters = deep?.chapters || [];
    const unifiedSegments = buildProphetUnifiedSegments(openedProphet, isAr, locale);

    const prevProphet = openedIndex > 0 ? QURANIC_PROPHETS[openedIndex - 1] : null;
    const nextProphet =
      openedIndex >= 0 && openedIndex < QURANIC_PROPHETS.length - 1
        ? QURANIC_PROPHETS[openedIndex + 1]
        : null;

    const backLabel =
      activeTab === 'tree'
        ? isAr
          ? 'رجوع إلى شجرة النبوة'
          : 'Back to Prophetic Tree'
        : activeTab === 'ulul-azm'
          ? isAr
            ? 'رجوع إلى أولي العزم'
            : 'Back to Ulul-Azm'
          : activeTab === 'miracles-lessons'
            ? isAr
              ? 'رجوع إلى المعجزات'
              : 'Back to Miracles'
            : isAr
              ? 'رجوع إلى قائمة الأنبياء الـ ٢٥'
              : 'Back to All 25 Prophets';

    const fullCopyText = isAr
      ? `${openedProphet.nameAr} ${openedProphet.honorificAr} (${openedProphet.titleAr})\n` +
        identityRows.map((r) => `• ${r.label}: ${r.value}`).join('\n') +
        `\n\n` +
        (chapters.length > 0
          ? chapters.map((c) => `${c.headingAr}\n${c.paragraphsAr.join('\n')}`).join('\n\n')
          : openedProphet.biographyAr.join('\n\n')) +
        `\n\n﴿${openedProphet.quranVerse.arabicText}﴾ (${openedProphet.quranVerse.referenceAr})\nالمصادر: ${openedProphet.classicalSourceAr}`
      : `${openedProphet.nameEn} (${openedProphet.titleEn})\n` +
        identityRows.map((r) => `• ${r.label}: ${r.value}`).join('\n') +
        `\n\n${openedProphet.biographyEn.join('\n\n')}\nSource: ${openedProphet.classicalSourceEn}`;

    return (
      <section
        ref={workspaceTopRef}
        className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden"
      >
        {/* Sticky Standalone Page Navigation Bar */}
        <div className="sticky top-0 z-20 border-b border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeProphetProfile}
              className="min-h-[40px] px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer hover:brightness-105 transition"
            >
              <BackIcon className="w-4 h-4 shrink-0" />
              <span>{backLabel}</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[var(--zahed-gold)] tabular-nums px-2">
                {formatDigits(openedProphet.order, isAr)} / {formatDigits(QURANIC_PROPHETS.length, isAr)}
              </span>

              <button
                type="button"
                disabled={!prevProphet}
                onClick={() => prevProphet && openProphetProfile(prevProphet.id)}
                className="min-h-[38px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer"
                title={prevProphet ? (isAr ? prevProphet.nameAr : prevProphet.nameEn) : undefined}
              >
                <PrevIcon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">
                  {prevProphet ? (isAr ? prevProphet.nameAr : prevProphet.nameEn) : ui.prevProphet}
                </span>
              </button>

              <button
                type="button"
                disabled={!nextProphet}
                onClick={() => nextProphet && openProphetProfile(nextProphet.id)}
                className="min-h-[38px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer"
                title={nextProphet ? (isAr ? nextProphet.nameAr : nextProphet.nameEn) : undefined}
              >
                <span className="hidden sm:inline">
                  {nextProphet ? (isAr ? nextProphet.nameAr : nextProphet.nameEn) : ui.nextProphet}
                </span>
                <NextIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Standalone Profile Body */}
        <div className="p-4 sm:p-7 space-y-6">
          {/* Noble Title Header */}
          <header className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[var(--accent-secondary)]">
              <span className="tabular-nums">
                {isAr
                  ? `النبي رقم ${formatDigits(openedProphet.order, true)} من ٢٥ نبياً في القرآن الكريم`
                  : `Prophet #${openedProphet.order} of 25 in the Holy Quran`}
              </span>
              {openedProphet.isUlulAzm && (
                <>
                  <span>·</span>
                  <span className="text-[var(--zahed-gold)]">{ui.ululAzmBadge}</span>
                </>
              )}
            </div>

            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug">
              {isAr
                ? `${openedProphet.nameAr} ${openedProphet.honorificAr}`
                : `${openedProphet.nameEn} (${openedProphet.honorificEn})`}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[var(--text-secondary)]">
              {isAr ? openedProphet.titleAr : openedProphet.titleEn}
            </p>
          </header>

          {/* TOP UNIFIED ACTION TOOLBAR — ONE SINGLE PLAY BUTTON (Identity Card -> Verse -> Full Story) */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 py-3 border-y border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center gap-2">
              <SpeakArabicButton
                id={`prophet-unified-story-${openedProphet.id}-${locale}`}
                textAr={isAr ? openedProphet.summaryAr : openedProphet.summaryEn}
                segments={unifiedSegments}
                speechLang={isAr ? 'ar' : locale}
                voiceStyle="scholar"
              />

              <button
                type="button"
                onClick={() => handleCopyText(`full-${openedProphet.id}`, fullCopyText)}
                className="min-h-[40px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-gold)]"
              >
                {copiedId === `full-${openedProphet.id}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{ui.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{ui.copyLabel}</span>
                  </>
                )}
              </button>

              <ShareDirectLinkButton
                route={{
                  view: 'encyclopedia',
                  slug: 'prophets',
                  branchId: `prophet:${openedProphet.id}`,
                }}
                title={
                  isAr
                    ? `قصة وبطاقة ${openedProphet.nameAr} ${openedProphet.honorificAr} — موسوعة الزاهد`
                    : `${openedProphet.nameEn} Biography & Identity Card — Al-Zahid`
                }
                compact
              />
            </div>

            <div className="text-[11px] font-semibold text-[var(--text-muted)]">
              {isAr
                ? 'استماع متسلسل موحّد: البطاقة التعريفية ثم الآيات بصوت الشيخ محمد جبريل ثم القصة كاملة'
                : 'Unified ordered audio: Identity Card, Sheikh Muhammad Jibril for verses, then full biography'}
            </div>
          </div>

          {/* MUSEUM-GRADE ARCHIVAL PROPHET IDENTITY CARD («البطاقة التعريفية الموثّقة للنبي») */}
          <div className="rounded-2xl border-2 border-[var(--zahed-gold)]/90 bg-gradient-to-b from-[#FBF6E9] via-[#F7F1E2] to-[#F3E9D4] dark:from-[#0E1E21] dark:via-[#0B171A] dark:to-[#091316] p-1.5 shadow-sm">
            <div className="rounded-[13px] border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/95 overflow-hidden">
              {/* Archival Crest Header + Sleek 3-Button Export Strip (كصورة · PDF · الاستوديو) */}
              <div className="px-4 sm:px-6 py-4 bg-gradient-to-l from-[#0C2F33] via-[#0F3D42] to-[#0A272B] text-[var(--zahed-ivory)] border-b-2 border-[var(--zahed-gold)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl border border-[var(--zahed-gold)]/70 bg-[var(--zahed-gold)]/15 flex items-center justify-center shrink-0">
                      <FileBadge2 className="w-5 h-5 text-[var(--zahed-gold)]" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] sm:text-[11px] font-bold tracking-wide text-[var(--zahed-gold)] uppercase">
                        {isAr
                          ? `بطاقة تعريفية موثّقة · النبي رقم ${formatDigits(openedProphet.order, true)}`
                          : `Authenticated Dossier · Prophet #${openedProphet.order}`}
                      </div>
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-white leading-snug">
                        {isAr
                          ? `${openedProphet.nameAr} ${openedProphet.honorificAr}`
                          : `${openedProphet.nameEn} (${openedProphet.honorificEn})`}
                      </h3>
                    </div>
                  </div>

                  {/* Sleek Compact 3-Button Bar in Exact Order: كصورة · PDF · الاستوديو */}
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-black/20 p-1 border border-white/10">
                    <button
                      type="button"
                      disabled={exportingCardPng}
                      onClick={async () => {
                        setExportingCardPng(true);
                        await downloadProphetIdentityCardPng(openedProphet, identity, isAr);
                        setExportingCardPng(false);
                      }}
                      className="min-h-[34px] px-2.5 sm:px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:brightness-105 transition disabled:opacity-60"
                      title={isAr ? 'تحميل البطاقة كصورة عالية الدقة' : 'Download HD PNG Image'}
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {exportingCardPng
                          ? isAr
                            ? 'جارٍ...'
                            : '...'
                          : isAr
                            ? 'كصورة'
                            : 'Image'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => printProphetIdentityCard(openedProphet, identity, isAr)}
                      className="min-h-[34px] px-2.5 sm:px-3 rounded-lg bg-white/12 hover:bg-white/22 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                      title={isAr ? 'حفظ أو طباعة البطاقة بصيغة PDF' : 'Save or Print PDF'}
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span>PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSendProphetCardToStudio(openedProphet)}
                      className="min-h-[34px] px-2.5 sm:px-3 rounded-lg border border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/12 hover:bg-[var(--zahed-gold)]/24 text-[var(--zahed-gold)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                      title={isAr ? 'تصميم ومشاركة في استوديو الزاهد' : 'Design in Al-Zahid Studio'}
                    >
                      <Palette className="w-3.5 h-3.5 shrink-0" />
                      <span>{isAr ? 'الاستوديو' : 'Studio'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Archival Structured Dossier Grid */}
              <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {identityRows.map((row) => (
                  <div
                    key={row.label}
                    className={`rounded-xl border border-[var(--accent-gold-line)]/75 bg-[var(--bg-surface)] px-3.5 py-3 flex flex-col gap-1 border-s-[3px] border-s-[var(--zahed-gold)] ${
                      row.wide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                      {row.label}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SIGNATURE QURANIC VERSE (Clean Manuscript Frame — NO duplicate play button!) */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/90 p-5 space-y-2.5 text-center">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">
              {ui.verseHeading} · {isAr ? openedProphet.quranVerse.referenceAr : openedProphet.quranVerse.referenceEn}
            </div>
            <p className="font-quran text-xl sm:text-2xl leading-[2.2] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              ﴿{openedProphet.quranVerse.arabicText}﴾
            </p>
            {!isAr && (
              <p className="text-xs sm:text-sm italic text-[var(--text-secondary)]">
                “{openedProphet.quranVerse.translationEn}”
              </p>
            )}
          </div>

          {/* FULL MULTI-CHAPTER VERIFIED STORY */}
          <div className="space-y-5">
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-2">
              <BookOpen className="w-5 h-5 shrink-0" />
              <span>
                {isAr
                  ? `السيرة والقصة الكاملة لـ ${openedProphet.nameAr} ${openedProphet.honorificAr}`
                  : `Complete Verified Story of ${openedProphet.nameEn}`}
              </span>
            </h3>

            {chapters.length > 0 ? (
              <div className="space-y-5">
                {chapters.map((chapter, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-4 sm:p-6 space-y-3.5"
                  >
                    <h4 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug">
                      {isAr ? chapter.headingAr : chapter.headingEn}
                    </h4>

                    <div className="space-y-3">
                      {(isAr ? chapter.paragraphsAr : chapter.paragraphsEn).map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-base text-[var(--text-primary)] leading-[2.05]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>

                    {chapter.verse && (
                      <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-4 py-3.5 text-center space-y-1.5">
                        <p className="font-quran text-lg sm:text-xl leading-[2.1] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                          ﴿{chapter.verse.arabicText}﴾
                        </p>
                        <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                          {isAr ? chapter.verse.referenceAr : chapter.verse.referenceEn}
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {(isAr ? openedProphet.biographyAr : openedProphet.biographyEn).map((para, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-[var(--text-primary)] leading-[2.05]">
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* VERIFIED MIRACLES & SPIRITUAL LESSONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/65 p-4 sm:p-5 space-y-2.5">
              <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {ui.miraclesHeading}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
                {(isAr ? openedProphet.miraclesAr : openedProphet.miraclesEn).map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/65 p-4 sm:p-5 space-y-2.5">
              <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {ui.lessonsHeading}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
                {(isAr ? openedProphet.lessonsAr : openedProphet.lessonsEn).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* CLASSICAL SOURCES & BOTTOM NAVIGATION */}
          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>
                {ui.sourceLabel}:{' '}
                <strong className="text-[var(--text-secondary)]">
                  {isAr ? openedProphet.classicalSourceAr : openedProphet.classicalSourceEn}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeProphetProfile}
                className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-gold)]"
              >
                <BackIcon className="w-3.5 h-3.5" />
                <span>{backLabel}</span>
              </button>

              {nextProphet && (
                <button
                  type="button"
                  onClick={() => openProphetProfile(nextProphet.id)}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isAr ? `التالي: ${nextProphet.nameAr}` : `Next: ${nextProphet.nameEn}`}</span>
                  <NextIcon className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // MAIN ENCYCLOPEDIA DIRECTORY (ORGANIC ROOT-UP TREE + 3 BROWSE TABS)
  // =========================================================================
  return (
    <section
      ref={workspaceTopRef}
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden"
    >
      {/* Editorial Deep Petrol Header + 4-Tab Bar */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-3xl">
            <p className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.kicker}</span>
            </p>
            <h2 className="font-editorial text-xl sm:text-3xl font-bold leading-snug">
              {ui.heading}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {ui.subtitle}
            </p>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'prophets', branchId: activeTab }}
            title={isAr ? 'موسوعة الأنبياء والرسل وشجرة النبوة — الزاهد' : 'Prophets & Messengers Encyclopedia — Al-Zahid'}
            variant="onDark"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'tree' as WorkspaceTab, label: ui.tabTree, icon: <GitBranch className="w-3.5 h-3.5" /> },
            { id: 'ulul-azm' as WorkspaceTab, label: ui.tabUlulAzm, icon: <ShieldCheck className="w-3.5 h-3.5" /> },
            { id: 'all-prophets' as WorkspaceTab, label: ui.tabAll, icon: <ScrollText className="w-3.5 h-3.5" /> },
            { id: 'miracles-lessons' as WorkspaceTab, label: ui.tabMiracles, icon: <Compass className="w-3.5 h-3.5" /> },
            {
              id: 'quran-stories' as WorkspaceTab,
              label: (QURAN_STORIES_UI_9[locale] || QURAN_STORIES_UI_9.en).tabLabel,
              icon: <BookOpen className="w-3.5 h-3.5" />,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/90 hover:bg-white/20'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================
          TAB 1: REAL ORGANIC ROOT-UP BOTANICAL TREE + EXPORT & SHARE TOOLS
          ================================================================= */}
      {activeTab === 'tree' && (
        <div className="p-4 sm:p-6 space-y-4">
          {/* Tree Export, Print, Share & Studio Action Strip (TOP!) */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--border-hairline)]">
            <div>
              <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {isAr
                  ? 'شجرة النبوة الشريفة — من جذور آدم عليه السلام حتى قمة خاتم النبيين محمد ﷺ'
                  : 'The Organic Prophetic Tree — Ascending from Adam to the Final Seal Muhammad ﷺ'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {isAr
                  ? 'اضغط على أي نبي في الشجرة لفتح صفحته المستقلة الكاملة وبطاقته التعريفية الموثّقة وقصته المسموعة.'
                  : 'Tap any Prophet on the tree to open their dedicated standalone page, printable identity card & audio story.'}
              </p>
            </div>

            {/* Sleek Compact 3-Button Export Strip in Exact Order: كصورة · PDF · الاستوديو */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1">
              <button
                type="button"
                disabled={exportingTreePng}
                onClick={handleDownloadTreePng}
                className="min-h-[34px] px-2.5 sm:px-3 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:brightness-105 transition disabled:opacity-60"
                title={isAr ? 'تحميل شجرة النبوة كصورة عالية الدقة' : 'Download HD PNG Image'}
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {exportingTreePng
                    ? isAr
                      ? 'جارٍ...'
                      : '...'
                    : isAr
                      ? 'كصورة'
                      : 'Image'}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePrintTreePdf}
                className="min-h-[34px] px-2.5 sm:px-3 rounded-lg bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition"
                title={isAr ? 'حفظ أو طباعة شجرة النبوة بصيغة PDF' : 'Save or Print PDF'}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>PDF</span>
              </button>

              <button
                type="button"
                onClick={handleSendTreeToStudio}
                className="min-h-[34px] px-2.5 sm:px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:brightness-105 transition"
                title={isAr ? 'تصميم بطاقة شجرة النبوة في الاستوديو' : 'Design in Al-Zahid Studio'}
              >
                <Palette className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'الاستوديو' : 'Studio'}</span>
              </button>
            </div>
          </div>

          {/* Branch Filters & Crisp Vector Zoom Controls (50% – 200%) */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all' as TreeHighlightFilter, label: isAr ? 'الشجرة كاملة (٢٥)' : 'Full Tree (25)' },
                { id: 'ulul-azm' as TreeHighlightFilter, label: ui.legendUlulAzm },
                { id: 'ishmael' as TreeHighlightFilter, label: ui.legendIshmael },
                { id: 'isaac' as TreeHighlightFilter, label: ui.legendIsaac },
                { id: 'roots' as TreeHighlightFilter, label: ui.legendRoots },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTreeFilter(f.id)}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    treeFilter === f.id
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1">
              <button
                type="button"
                disabled={treeZoom <= 0.5}
                onClick={() => setTreeZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                className="min-h-[32px] min-w-[32px] rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer disabled:opacity-35"
                aria-label={isAr ? 'تصغير الشجرة حتى ٥٠٪' : 'Zoom out to 50%'}
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setTreeZoom(1)}
                className="min-h-[32px] px-2 rounded-lg text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--bg-surface)] tabular-nums min-w-[48px] text-center cursor-pointer"
                title={isAr ? 'إعادة الضبط إلى ١٠٠٪' : 'Reset zoom to 100%'}
              >
                {formatDigits(Math.round(treeZoom * 100), isAr)}%
              </button>
              <button
                type="button"
                disabled={treeZoom >= 2}
                onClick={() => setTreeZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                className="min-h-[32px] min-w-[32px] rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer disabled:opacity-35"
                aria-label={isAr ? 'تكبير الشجرة حتى ٢٠٠٪' : 'Zoom in up to 200%'}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* REAL ORGANIC ROOT-UP BOTANICAL TREE CANVAS (Crisp Vector SVG 50%–200%) */}
          <div className="rounded-2xl border-2 border-[var(--accent-gold-line)] bg-[#F7F1E2] dark:bg-[#0D1A1C] overflow-x-auto">
            <div
              className="mx-auto transition-[width,min-width] duration-200"
              style={{
                width: `${Math.round(100 * treeZoom)}%`,
                minWidth: `${Math.round(640 * treeZoom)}px`,
              }}
            >
              <svg
                ref={treeSvgRef}
                viewBox="0 0 1120 1320"
                className="w-full h-auto block select-none"
                role="img"
                aria-label={
                  isAr
                    ? 'شجرة الأنبياء والرسل الكرام من جذور آدم عليه السلام إلى خاتم النبيين محمد ﷺ'
                    : 'Organic Root-Up Genealogy Tree of the 25 Quranic Prophets'
                }
              >
                <defs>
                  <linearGradient id="skyParchment" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FDF8EC" />
                    <stop offset="65%" stopColor="#F5ECD8" />
                    <stop offset="100%" stopColor="#EADBC0" />
                  </linearGradient>

                  <radialGradient id="crownHalo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E4B949" stopOpacity="0.42" />
                    <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                  </radialGradient>

                  <linearGradient id="woodTrunk" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#5C3A21" />
                    <stop offset="45%" stopColor="#855633" />
                    <stop offset="100%" stopColor="#4F311B" />
                  </linearGradient>

                  <linearGradient id="goldBough" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#8F6722" />
                    <stop offset="50%" stopColor="#C99D3F" />
                    <stop offset="100%" stopColor="#E4BC59" />
                  </linearGradient>

                  <linearGradient id="canopyDark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1B6653" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0E3D34" stopOpacity="0.14" />
                  </linearGradient>

                  <linearGradient id="canopyMid" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2A7B64" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#134D40" stopOpacity="0.11" />
                  </linearGradient>

                  <linearGradient id="earthMound" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6D4B2F" />
                    <stop offset="100%" stopColor="#3F2918" />
                  </linearGradient>
                </defs>

                {/* Archival Sky & Parchment Canvas */}
                <rect x="0" y="0" width="1120" height="1320" fill="url(#skyParchment)" />
                <rect
                  x="16"
                  y="16"
                  width="1088"
                  height="1288"
                  rx="22"
                  fill="none"
                  stroke="#B8924A"
                  strokeWidth="2"
                  opacity="0.55"
                />

                {/* Top Archival Title Plaque */}
                <g>
                  <text
                    x="560"
                    y="52"
                    textAnchor="middle"
                    fill="#0B3B3C"
                    fontSize="24"
                    fontWeight="800"
                  >
                    {isAr
                      ? 'شجرة النبوة الشريفة — من جذور آدم عليه السلام إلى خاتم النبيين ﷺ'
                      : 'The Prophetic Tree — From Adam in the Roots to Muhammad ﷺ'}
                  </text>
                  <text
                    x="560"
                    y="76"
                    textAnchor="middle"
                    fill="#8A6421"
                    fontSize="13"
                    fontWeight="700"
                  >
                    {isAr
                      ? '٢٥ نبياً ورسولاً مذكوراً في القرآن الكريم · موسوعة الزاهد'
                      : '25 Prophets & Messengers Named in the Holy Quran · Al-Zahid'}
                  </text>
                </g>

                {/* Multi-Layered Organic Botanical Foliage Canopies */}
                <g aria-hidden="true">
                  {/* Main Left & Center Emerald Foliage Crown */}
                  <ellipse cx="485" cy="340" rx="355" ry="265" fill="url(#canopyDark)" />
                  <ellipse cx="330" cy="430" rx="235" ry="210" fill="url(#canopyMid)" />
                  <ellipse cx="560" cy="240" rx="275" ry="165" fill="url(#canopyMid)" />
                  <ellipse cx="220" cy="675" rx="165" ry="150" fill="url(#canopyDark)" />
                  <ellipse cx="220" cy="855" rx="145" ry="110" fill="url(#canopyMid)" />

                  {/* Right Golden-Emerald Ishmaelite Canopy & Summit Sunburst */}
                  <ellipse cx="870" cy="410" rx="190" ry="270" fill="url(#canopyDark)" />
                  <circle cx="865" cy="145" r="108" fill="url(#crownHalo)" />
                  <circle
                    cx="865"
                    cy="145"
                    r="82"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1.4"
                    strokeDasharray="5 5"
                    opacity="0.6"
                  />

                  {/* Subtle Botanical Leaf Accents across the canopy */}
                  {[
                    { cx: 140, cy: 330, rot: -25 },
                    { cx: 280, cy: 130, rot: 18 },
                    { cx: 400, cy: 205, rot: -15 },
                    { cx: 615, cy: 175, rot: 22 },
                    { cx: 760, cy: 360, rot: 35 },
                    { cx: 990, cy: 260, rot: -20 },
                    { cx: 970, cy: 520, rot: 28 },
                    { cx: 120, cy: 560, rot: -32 },
                    { cx: 425, cy: 530, rot: 12 },
                    { cx: 685, cy: 405, rot: -18 },
                  ].map((leaf, idx) => (
                    <g
                      key={idx}
                      transform={`translate(${leaf.cx} ${leaf.cy}) rotate(${leaf.rot})`}
                      opacity="0.34"
                    >
                      <path
                        d="M 0,-18 C 12,-10 12,10 0,18 C -12,10 -12,-10 0,-18 Z"
                        fill="#1D6856"
                      />
                      <line x1="0" y1="-15" x2="0" y2="15" stroke="#D4AF37" strokeWidth="1" />
                    </g>
                  ))}
                </g>

                {/* Illustrated Earth Mound & Organic Roots at the Bottom */}
                <g aria-hidden="true">
                  <path
                    d="M 160,1292 Q 360,1225 560,1228 Q 760,1225 960,1292 L 960,1304 L 160,1304 Z"
                    fill="url(#earthMound)"
                    opacity="0.88"
                  />
                  {/* Spreading Tree Roots */}
                  <path
                    d="M 520,1225 C 470,1252 400,1268 320,1282"
                    fill="none"
                    stroke="#5C3A21"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 540,1232 C 495,1266 445,1284 395,1296"
                    fill="none"
                    stroke="#6F4729"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 600,1225 C 655,1252 725,1268 805,1282"
                    fill="none"
                    stroke="#5C3A21"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 580,1232 C 625,1266 680,1284 730,1296"
                    fill="none"
                    stroke="#6F4729"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Main Gnarled Wooden Trunk rising from Adam -> Idris -> Nuh -> Ibrahim */}
                  <path
                    d="M 518,1238 C 526,1150 532,1065 535,990 C 538,935 536,890 526,845 L 594,845 C 584,890 582,935 585,990 C 588,1065 594,1150 602,1238 Z"
                    fill="url(#woodTrunk)"
                    opacity="0.88"
                  />
                  {/* Subtle bark texture highlights */}
                  <path
                    d="M 548,1205 C 552,1120 550,1035 554,930"
                    fill="none"
                    stroke="#A6754B"
                    strokeWidth="2.5"
                    opacity="0.45"
                  />
                  <path
                    d="M 572,1185 C 568,1095 574,1010 568,900"
                    fill="none"
                    stroke="#3C2312"
                    strokeWidth="2"
                    opacity="0.4"
                  />

                  {/* Major Wooden Boughs branching organically from Nuh & Ibrahim */}
                  {/* Ancient Arab bough (Nuh -> Hud -> Salih) */}
                  <path
                    d="M 538,988 C 420,972 300,955 225,915 C 180,885 160,840 145,795"
                    fill="none"
                    stroke="#6E472A"
                    strokeWidth="11"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  {/* Golden Ishmaelite Grand Bough (Ibrahim -> Ismail -> Muhammad ﷺ) */}
                  <path
                    d="M 582,842 C 725,805 845,745 885,645 C 930,520 925,315 865,155"
                    fill="none"
                    stroke="url(#goldBough)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    opacity="0.82"
                  />
                  {/* Israelite Central Canopy Bough (Ibrahim -> Ishaq -> Yaqub -> Musa -> Dawud -> Zakariyya) */}
                  <path
                    d="M 552,842 C 540,765 528,675 522,595 C 516,520 526,465 552,360 C 570,295 570,245 565,215"
                    fill="none"
                    stroke="#5F3E24"
                    strokeWidth="12"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                </g>

                {/* Branch Heritage Labels */}
                <g fontSize="12" fontWeight="800">
                  <rect x="435" y="1254" width="250" height="26" rx="13" fill="#2A1B10" opacity="0.85" />
                  <text x="560" y="1272" textAnchor="middle" fill="#E8C97A">
                    {isAr ? 'جذور البشرية وبداية النبوة (آدم ← نوح)' : 'Roots of Humanity (Adam → Nuh)'}
                  </text>

                  <rect x="756" y="388" width="236" height="40" rx="12" fill="#0B3B3C" opacity="0.9" />
                  <text x="874" y="405" textAnchor="middle" fill="#E8C97A" fontSize="11.5">
                    {isAr ? 'فرع إسماعيل والنسب القرشي الشريف' : 'Ishmaelite & Noble Quraysh Line'}
                  </text>
                  <text x="874" y="421" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
                    {isAr ? 'عدنان ← قريش ← بنو هاشم ← خاتم النبيين ﷺ' : 'Adnan → Quraysh → Banu Hashim → Muhammad ﷺ'}
                  </text>

                  <rect x="385" y="628" width="122" height="24" rx="10" fill="#124A3E" opacity="0.88" />
                  <text x="446" y="644" textAnchor="middle" fill="#E5F4EF" fontSize="11">
                    {isAr ? 'فرع أنبياء بني إسرائيل' : 'Israelite Canopy'}
                  </text>

                  <rect x="82" y="950" width="178" height="24" rx="10" fill="#6D4B2F" opacity="0.9" />
                  <text x="171" y="966" textAnchor="middle" fill="#FFF7E6" fontSize="11">
                    {isAr ? 'أنبياء العرب البائدة (عاد وثمود)' : 'Ancient Arabia (Ad & Thamud)'}
                  </text>
                </g>

                {/* Dynamic Lineage Connector Curves (Bottom -> Top) */}
                {QURANIC_PROPHETS.map((p) => {
                  if (!p.treeParentId) return null;
                  const parent = prophetMap.get(p.treeParentId);
                  if (!parent) return null;
                  const pPos = ROOT_UP_COORDS[p.id];
                  const parPos = ROOT_UP_COORDS[parent.id];
                  if (!pPos || !parPos) return null;

                  const isOnActivePath =
                    activeAncestorIds.has(p.id) && activeAncestorIds.has(parent.id);
                  const isIshmaelLine = p.treeBranch === 'ishmael_line';
                  const dimmed = !matchesTreeFilter(p) && !isOnActivePath;

                  const midY = (parPos.y + pPos.y) / 2;
                  const curveD =
                    p.id === 'muhammad'
                      ? `M ${parPos.x} ${parPos.y} C ${parPos.x + 48} ${parPos.y - 180}, ${pPos.x + 58} ${pPos.y + 180}, ${pPos.x} ${pPos.y}`
                      : `M ${parPos.x} ${parPos.y} C ${parPos.x} ${midY}, ${pPos.x} ${midY}, ${pPos.x} ${pPos.y}`;

                  return (
                    <path
                      key={`edge-${parent.id}-${p.id}`}
                      d={curveD}
                      fill="none"
                      stroke={
                        isOnActivePath
                          ? '#D4AF37'
                          : isIshmaelLine
                            ? '#C89B3C'
                            : '#1C5B4D'
                      }
                      strokeWidth={isOnActivePath ? 4.5 : isIshmaelLine ? 3.2 : 2.3}
                      strokeDasharray={p.id === 'muhammad' ? '9 5' : undefined}
                      opacity={dimmed ? 0.16 : isOnActivePath ? 1 : 0.72}
                    />
                  );
                })}

                {/* Interactive Botanical Prophet Medallions */}
                {QURANIC_PROPHETS.map((p) => {
                  const pos = ROOT_UP_COORDS[p.id];
                  if (!pos) return null;
                  const isHovered = p.id === hoveredTreeId;
                  const isOnChain = activeAncestorIds.has(p.id);
                  const dimmed = !matchesTreeFilter(p) && !isHovered;
                  const isSeal = p.id === 'muhammad';
                  const isIbrahim = p.id === 'ibrahim';
                  const isAdam = p.id === 'adam';

                  const nodeW = isSeal ? 174 : isIbrahim || isAdam ? 148 : 130;
                  const nodeH = isSeal ? 62 : 48;
                  const rx = nodeW / 2;
                  const ry = nodeH / 2;

                  const fillColor = isSeal
                    ? '#082E30'
                    : isHovered
                      ? '#0B3B3C'
                      : p.isUlulAzm
                        ? '#114A46'
                        : p.treeBranch === 'ishmael_line'
                          ? '#664815'
                          : '#FFFDF7';

                  const strokeColor = isSeal
                    ? '#E8C254'
                    : isHovered || isOnChain || p.isUlulAzm
                      ? '#D4AF37'
                      : '#2D6C5B';

                  const textColor =
                    isSeal || isHovered || p.isUlulAzm || p.treeBranch === 'ishmael_line'
                      ? '#FFFDF7'
                      : '#0F2E2F';

                  const subTextColor =
                    isSeal || isHovered || p.isUlulAzm || p.treeBranch === 'ishmael_line'
                      ? '#E8C97A'
                      : '#6A5628';

                  return (
                    <g
                      key={p.id}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      onClick={() => openProphetProfile(p.id)}
                      onMouseEnter={() => setHoveredTreeId(p.id)}
                      onFocus={() => setHoveredTreeId(p.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openProphetProfile(p.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={isAr ? `${p.nameAr} ${p.honorificAr}` : p.nameEn}
                      style={{ cursor: 'pointer', opacity: dimmed ? 0.25 : 1 }}
                    >
                      {/* Outer highlight ring for hovered / Seal / Ulul-Azm */}
                      {(isHovered || isSeal) && (
                        <rect
                          x={-rx - 6}
                          y={-ry - 6}
                          width={nodeW + 12}
                          height={nodeH + 12}
                          rx={isSeal ? 34 : 26}
                          fill="none"
                          stroke="#D4AF37"
                          strokeWidth={isSeal ? 2.6 : 2}
                          opacity="0.9"
                        />
                      )}

                      <rect
                        x={-rx}
                        y={-ry}
                        width={nodeW}
                        height={nodeH}
                        rx={isSeal ? 30 : 22}
                        fill={fillColor}
                        stroke={strokeColor}
                        strokeWidth={p.isUlulAzm || isHovered ? 2.4 : 1.5}
                      />

                      {/* Chronological Order Seal */}
                      <circle
                        cx={isAr ? rx - 15 : -rx + 15}
                        cy={-ry + 4}
                        r="11.5"
                        fill={p.isUlulAzm ? '#D4AF37' : '#0B3B3C'}
                        stroke="#FFFDF7"
                        strokeWidth="1.5"
                      />
                      <text
                        x={isAr ? rx - 15 : -rx + 15}
                        y={-ry + 8}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="800"
                        fill={p.isUlulAzm ? '#081D1F' : '#FFFDF7'}
                      >
                        {formatDigits(p.order, isAr)}
                      </text>

                      {/* Prophet Name */}
                      <text
                        x="0"
                        y={isSeal ? -4 : -2}
                        textAnchor="middle"
                        fontSize={isSeal ? 17 : 13.5}
                        fontWeight="800"
                        fill={textColor}
                      >
                        {isAr ? p.nameAr : p.nameEn}
                      </text>

                      {/* Subtitle / Honorific */}
                      <text
                        x="0"
                        y={isSeal ? 17 : 14}
                        textAnchor="middle"
                        fontSize={isSeal ? 11 : 9.5}
                        fontWeight="700"
                        fill={subTextColor}
                      >
                        {isSeal
                          ? isAr
                            ? 'خاتم النبيين ﷺ'
                            : 'Seal of Prophets ﷺ'
                          : p.isUlulAzm
                            ? isAr
                              ? 'من أولي العزم'
                              : 'Ulul-Azm'
                            : isAr
                              ? p.honorificAr
                              : p.honorificEn}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          TAB 2: ULUL-AZM (THE FIVE GREATEST MESSENGERS OF FIRM RESOLVE)
          ================================================================= */}
      {activeTab === 'ulul-azm' && (
        <div className="p-4 sm:p-6 space-y-5">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 space-y-1.5">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {ui.tabUlulAzm}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {ui.ululAzmIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ULUL_AZM_PROPHETS.map((p, idx) => (
              <article
                key={p.id}
                className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-[var(--accent-secondary)] tabular-nums">
                      {formatDigits(idx + 1, isAr)} / {formatDigits(5, isAr)}
                    </span>
                    <span className="text-[var(--zahed-gold)]">{ui.ululAzmBadge}</span>
                  </div>

                  <div>
                    <h4 className="font-editorial text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                      {isAr ? `${p.nameAr} ${p.honorificAr}` : `${p.nameEn} (${p.honorificEn})`}
                    </h4>
                    <p className="text-xs font-bold text-[var(--accent-secondary)] mt-0.5">
                      {isAr ? p.titleAr : p.titleEn}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isAr ? p.summaryAr : p.summaryEn}
                  </p>

                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)] space-y-1">
                    <div>
                      <strong className="text-[var(--text-primary)]">{ui.regionLabel}:</strong>{' '}
                      {isAr ? p.regionAr : p.regionEn}
                    </div>
                    <div>
                      <strong className="text-[var(--text-primary)]">{ui.mentionsLabel}:</strong>{' '}
                      <span className="tabular-nums">
                        {formatDigits(p.mentionsInQuran, isAr)} {ui.countSuffix}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => openProphetProfile(p.id)}
                    className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{isAr ? 'افتح القصة الكاملة والبطاقة' : 'Open Full Story & Card'}</span>
                    <NextIcon className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSendProphetCardToStudio(p)}
                    className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                    aria-label={ui.studioCardLabel}
                  >
                    <Palette className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================
          TAB 3: ALL 25 PROPHETS CHRONOLOGICALLY WITH SEARCH & ERA FILTER
          ================================================================= */}
      {activeTab === 'all-prophets' && (
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full min-h-[40px] ps-9 pe-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PROPHET_ERAS.map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setEraFilter(era.id)}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                    eraFilter === era.id
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {isAr ? era.ar : era.en}
                </button>
              ))}
            </div>
          </div>

          {filteredProphets.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-8 text-center text-sm text-[var(--text-secondary)]">
              {ui.emptySearch}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredProphets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openProphetProfile(p.id)}
                  className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-surface)] p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-[var(--accent-secondary)] tabular-nums">
                        {formatDigits(p.order, isAr)}. {isAr ? p.regionAr : p.regionEn}
                      </span>
                      {p.isUlulAzm && (
                        <span className="text-[var(--zahed-gold)]">{ui.ululAzmBadge}</span>
                      )}
                    </div>
                    <h4 className="font-editorial text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                      {isAr ? `${p.nameAr} ${p.honorificAr}` : `${p.nameEn} (${p.honorificEn})`}
                    </h4>
                    <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                      {isAr ? p.titleAr : p.titleEn}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                      {isAr ? p.summaryAr : p.summaryEn}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span className="tabular-nums">
                      {ui.mentionsLabel}: {formatDigits(p.mentionsInQuran, isAr)} {ui.countSuffix}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span>{isAr ? 'افتح الصفحة' : 'Open Page'}</span>
                      <NextIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =================================================================
          TAB 4: MIRACLES, NATIONS & REGIONS — ONE UNIFIED PLAY BUTTON PER ROW
          ================================================================= */}
      {activeTab === 'miracles-lessons' && (
        <div className="p-4 sm:p-6 space-y-4">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 space-y-1">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {ui.tabMiracles}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {ui.miraclesIntro}
            </p>
          </div>

          <div className="space-y-3.5">
            {QURANIC_PROPHETS.map((p) => {
              const rowSegments: SpeechSegment[] = [
                {
                  kind: 'tts',
                  text: isAr
                    ? `${p.nameAr} ${p.honorificAr}، بُعث إلى ${p.nationAr} في ${p.regionAr}. أبرز معجزاته: ${p.miraclesAr.join('، ')}.`
                    : `${p.nameEn}, sent to ${p.nationEn} in ${p.regionEn}. Miracles: ${p.miraclesEn.join('. ')}.`,
                  lang: isAr ? 'ar' : locale,
                  style: 'scholar',
                },
                { kind: 'quran', ref: getProphetQuranRef(p) },
              ];

              return (
                <article
                  key={p.id}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                        <span className="tabular-nums">{formatDigits(p.order, isAr)}.</span>
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{isAr ? `${p.nationAr} · ${p.regionAr}` : `${p.nationEn} · ${p.regionEn}`}</span>
                      </div>
                      <h4 className="font-editorial text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] mt-0.5">
                        {isAr ? `${p.nameAr} ${p.honorificAr}` : `${p.nameEn} (${p.honorificEn})`}
                      </h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <SpeakArabicButton
                        id={`prophet-miracle-unified-${p.id}-${locale}`}
                        textAr={isAr ? p.miraclesAr.join('، ') : p.miraclesEn.join('. ')}
                        segments={rowSegments}
                        speechLang={isAr ? 'ar' : locale}
                        voiceStyle="scholar"
                        compact
                      />
                      <button
                        type="button"
                        onClick={() => openProphetProfile(p.id)}
                        className="min-h-[34px] px-3 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{isAr ? 'افتح القصة الكاملة' : 'Full Story'}</span>
                        <NextIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <ul className="list-disc ps-5 space-y-1 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    {(isAr ? p.miraclesAr : p.miraclesEn).map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'quran-stories' && (
        <div className="p-4 sm:p-6">
          <QuranStoriesPanel
            initialStoryId={
              initialBranchId?.startsWith('story:')
                ? initialBranchId.slice('story:'.length)
                : null
            }
          />
        </div>
      )}
    </section>
  );
};
