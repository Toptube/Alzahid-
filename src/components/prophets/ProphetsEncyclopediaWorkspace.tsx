import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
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
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

type WorkspaceTab = 'tree' | 'ulul-azm' | 'all-prophets' | 'miracles-lessons';
type TreeHighlightFilter = 'all' | 'ulul-azm' | 'ishmael' | 'isaac' | 'roots';

interface ProphetsEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

function mapBranchToTab(branchId?: string): WorkspaceTab {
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

export const ProphetsEncyclopediaWorkspace: React.FC<ProphetsEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = PROPHETS_UI_I18N[locale] || PROPHETS_UI_I18N.ar;

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(() => mapBranchToTab(initialBranchId));
  const [selectedId, setSelectedId] = useState<string>('ibrahim');
  const [treeFilter, setTreeFilter] = useState<TreeHighlightFilter>('all');
  const [treeZoom, setTreeZoom] = useState<number>(1);
  const [eraFilter, setEraFilter] = useState<ProphetEraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const readerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialBranchId) {
      setActiveTab(mapBranchToTab(initialBranchId));
    }
  }, [initialBranchId]);

  const prophetMap = useMemo(() => {
    const map = new Map<string, ProphetEntry>();
    for (const p of QURANIC_PROPHETS) map.set(p.id, p);
    return map;
  }, []);

  const selectedProphet = prophetMap.get(selectedId) || QURANIC_PROPHETS[0];
  const selectedIndex = QURANIC_PROPHETS.findIndex((p) => p.id === selectedProphet.id);

  // Trace unbroken lineage path from selected prophet back to Adam عليه السلام
  const activeAncestorIds = useMemo(() => {
    const chain = new Set<string>();
    let curr: ProphetEntry | undefined = selectedProphet;
    let guard = 0;
    while (curr && guard < 30) {
      chain.add(curr.id);
      curr = curr.treeParentId ? prophetMap.get(curr.treeParentId) : undefined;
      guard += 1;
    }
    return chain;
  }, [selectedProphet, prophetMap]);

  const matchesTreeFilter = (p: ProphetEntry): boolean => {
    if (treeFilter === 'all') return true;
    if (treeFilter === 'ulul-azm') return p.isUlulAzm;
    if (treeFilter === 'ishmael') {
      return p.id === 'adam' || p.id === 'idris' || p.id === 'nuh' || p.id === 'ibrahim' || p.treeBranch === 'ishmael_line';
    }
    if (treeFilter === 'isaac') {
      return p.id === 'ibrahim' || p.treeBranch === 'isaac_line';
    }
    if (treeFilter === 'roots') {
      return p.treeBranch === 'roots' || p.treeBranch === 'arab_ancient' || p.treeBranch === 'levant_arabia';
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
        `${p.nameAr} ${p.titleAr} ${p.nationAr} ${p.regionAr} ${p.summaryAr} ${p.miraclesAr.join(' ')} ${p.keywords.join(' ')}`
      );
      const enHaystack = `${p.nameEn} ${p.titleEn} ${p.nationEn} ${p.regionEn} ${p.summaryEn} ${p.miraclesEn.join(' ')} ${p.keywords.join(' ')}`.toLowerCase();
      return (qNorm && arHaystack.includes(qNorm)) || (qLow && enHaystack.includes(qLow));
    });
  }, [eraFilter, searchQuery]);

  const handleSelectProphet = (id: string, scrollToReader = true) => {
    setSelectedId(id);
    if (scrollToReader) {
      window.setTimeout(() => {
        readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  };

  const handleCopyProfile = async (p: ProphetEntry) => {
    const text = isAr
      ? `${p.nameAr} ${p.honorificAr} — ${p.titleAr}\n${p.summaryAr}\n\n${p.biographyAr.join('\n')}\n\nالآية: ﴿${p.quranVerse.arabicText}﴾ (${p.quranVerse.referenceAr})\nالمصدر: ${p.classicalSourceAr}`
      : `${p.nameEn} (${p.honorificEn}) — ${p.titleEn}\n${p.summaryEn}\n\n${p.biographyEn.join('\n')}\n\nVerse: "${p.quranVerse.translationEn}" (${p.quranVerse.referenceEn})\nSource: ${p.classicalSourceEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(p.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === p.id ? null : cur)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const buildNarrationText = (p: ProphetEntry) => {
    if (isAr) {
      return `نبي الله ${p.nameAr} ${p.honorificAr}، ${p.titleAr}. ${p.summaryAr} ${p.biographyAr.join(' ')}`;
    }
    return `Prophet ${p.nameEn}, ${p.titleEn}. ${p.summaryEn} ${p.biographyEn.join(' ')}`;
  };

  const renderReaderCard = (prophet: ProphetEntry) => {
    const quranRef = getProphetQuranRef(prophet);
    const prevP = selectedIndex > 0 ? QURANIC_PROPHETS[selectedIndex - 1] : null;
    const nextP =
      selectedIndex >= 0 && selectedIndex < QURANIC_PROPHETS.length - 1
        ? QURANIC_PROPHETS[selectedIndex + 1]
        : null;

    return (
      <article
        ref={readerRef}
        className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden"
      >
        {/* TOP-MOUNTED ACTION TOOLBAR BEFORE READING TEXT */}
        <div className="px-4 sm:px-6 py-3 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <SpeakArabicButton
              id={`prophet-bio-${prophet.id}`}
              textAr={buildNarrationText(prophet)}
              speechLang={isAr ? 'ar-EG' : 'en-US'}
            />
            <SpeakArabicButton
              id={`prophet-verse-${prophet.id}`}
              textAr={prophet.quranVerse.arabicText}
              quranRef={quranRef}
            />
            <button
              type="button"
              onClick={() => void handleCopyProfile(prophet)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              {copiedId === prophet.id ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedId === prophet.id ? ui.copiedLabel : ui.copyLabel}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                queueStudioCardAndNavigate(
                  {
                    kicker: isAr
                      ? `${prophet.nameAr} ${prophet.honorificAr} · ${prophet.titleAr}`
                      : `${prophet.nameEn} · ${prophet.titleEn}`,
                    mainText: `﴿${prophet.quranVerse.arabicText}﴾`,
                    source: isAr
                      ? `${prophet.quranVerse.referenceAr} · موسوعة الأنبياء — الزاهد`
                      : `${prophet.quranVerse.referenceEn} · Prophets Encyclopedia — Al-Zahid`,
                    isQuranText: true,
                  },
                  navigate
                )
              }
              className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{ui.studioCardLabel}</span>
            </button>
            <ShareDirectLinkButton
              route={{ view: 'encyclopedia', slug: 'prophets', branchId: activeTab }}
              title={
                isAr
                  ? `نبي الله ${prophet.nameAr} ${prophet.honorificAr} — موسوعة الأنبياء بالزاهد`
                  : `Prophet ${prophet.nameEn} — Al-Zahid Prophets Encyclopedia`
              }
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!prevP}
              onClick={() => prevP && handleSelectProphet(prevP.id, false)}
              className="min-h-[36px] px-2.5 py-1 rounded-xl text-xs font-bold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40 hover:border-[var(--accent-gold)] cursor-pointer inline-flex items-center gap-1 whitespace-nowrap"
            >
              {isAr ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
              <span>{prevP ? (isAr ? prevP.nameAr : prevP.nameEn) : ui.prevProphet}</span>
            </button>
            <button
              type="button"
              disabled={!nextP}
              onClick={() => nextP && handleSelectProphet(nextP.id, false)}
              className="min-h-[36px] px-2.5 py-1 rounded-xl text-xs font-bold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40 hover:border-[var(--accent-gold)] cursor-pointer inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>{nextP ? (isAr ? nextP.nameAr : nextP.nameEn) : ui.nextProphet}</span>
              {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* EDITORIAL PROFILE HEADER */}
        <div className="p-5 sm:p-7 space-y-6">
          <div className="space-y-2 border-b border-[var(--border-subtle)] pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--text-muted)] tabular-nums">
              <span>
                {isAr
                  ? `الترتيب الزمني: ${formatDigits(prophet.order, true)} من ${formatDigits(QURANIC_PROPHETS.length, true)}`
                  : `Chronology: ${prophet.order} of ${QURANIC_PROPHETS.length}`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {ui.mentionsLabel}: {formatDigits(prophet.mentionsInQuran, isAr)}{' '}
                {isAr ? 'مرة' : 'times'}
              </span>
              {prophet.isUlulAzm && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--accent-gold-strong,var(--zahed-gold))] font-bold">
                    {ui.ululAzmBadge}
                  </span>
                </>
              )}
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
              {isAr
                ? `نبي الله ${prophet.nameAr} ${prophet.honorificAr}`
                : `Prophet ${prophet.nameEn} (${prophet.honorificEn})`}
            </h3>
            <p className="text-sm sm:text-base font-semibold text-[var(--accent-emerald)]">
              {isAr ? prophet.titleAr : prophet.titleEn}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {isAr ? prophet.summaryAr : prophet.summaryEn}
            </p>
          </div>

          {/* ARCHIVAL DEFINITION LIST (LINEAGE, NATION, REGION, SCRIPTURE) */}
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm border-b border-[var(--border-subtle)] pb-5">
            <div>
              <dt className="text-xs font-bold text-[var(--text-muted)] mb-1">{ui.lineageLabel}</dt>
              <dd className="text-[var(--text-primary)] leading-relaxed">
                {isAr ? prophet.lineageAr : prophet.lineageEn}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[var(--text-muted)] mb-1">{ui.nationLabel}</dt>
              <dd className="text-[var(--text-primary)] leading-relaxed">
                {isAr ? prophet.nationAr : prophet.nationEn}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[var(--text-muted)] mb-1">{ui.regionLabel}</dt>
              <dd className="text-[var(--text-primary)] leading-relaxed">
                {isAr ? prophet.regionAr : prophet.regionEn}
              </dd>
            </div>
            {(prophet.revealedBookAr || prophet.revealedBookEn) && (
              <div>
                <dt className="text-xs font-bold text-[var(--text-muted)] mb-1">{ui.bookLabel}</dt>
                <dd className="text-[var(--text-primary)] font-semibold leading-relaxed">
                  {isAr ? prophet.revealedBookAr : prophet.revealedBookEn}
                </dd>
              </div>
            )}
          </dl>

          {/* QURANIC VERSE FEATURE (SHEIKH MUHAMMAD JIBRIL) */}
          <div className="py-5 px-5 sm:px-6 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--accent-gold-line)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--text-muted)]">
              <span>{ui.verseHeading}</span>
              <span className="text-[var(--accent-emerald)]">
                {isAr ? prophet.quranVerse.referenceAr : prophet.quranVerse.referenceEn}
              </span>
            </div>
            <p
              dir="rtl"
              className="font-quran text-xl sm:text-2xl leading-[2.2] text-[var(--text-primary)] text-right"
            >
              ﴿{prophet.quranVerse.arabicText}﴾
            </p>
            {!isAr && (
              <p className="text-sm text-[var(--text-secondary)] italic leading-relaxed">
                “{prophet.quranVerse.translationEn}”
              </p>
            )}
          </div>

          {/* BIOGRAPHY & MISSION */}
          <div className="space-y-3 max-w-3xl">
            <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
              {ui.biographyHeading}
            </h4>
            <div className="space-y-3 text-sm sm:text-base leading-[1.9] text-[var(--text-secondary)]">
              {(isAr ? prophet.biographyAr : prophet.biographyEn).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* MIRACLES & LESSONS TWO-COLUMN SPLIT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[var(--border-subtle)]">
            <div className="space-y-2.5">
              <h4 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                {ui.miraclesHeading}
              </h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed list-disc ps-5">
                {(isAr ? prophet.miraclesAr : prophet.miraclesEn).map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                {ui.lessonsHeading}
              </h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed list-disc ps-5">
                {(isAr ? prophet.lessonsAr : prophet.lessonsEn).map((lesson, idx) => (
                  <li key={idx}>{lesson}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* CLASSICAL SOURCE CITATION */}
          <div className="pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-2">
            <span className="font-bold text-[var(--text-secondary)]">{ui.sourceLabel}:</span>
            <span>{isAr ? prophet.classicalSourceAr : prophet.classicalSourceEn}</span>
          </div>
        </div>
      </article>
    );
  };

  const renderInteractiveTree = () => {
    const svgWidth = 1040;
    const svgHeight = 1160;

    return (
      <div className="space-y-6">
        {/* TREE CONTROLS & LEGEND */}
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {ui.treeGuideTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
                {ui.treeGuideHint}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTreeZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                className="min-h-[38px] min-w-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer inline-flex items-center justify-center"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setTreeZoom(1)}
                className="min-h-[38px] px-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-bold text-[var(--text-primary)] tabular-nums cursor-pointer"
              >
                {formatDigits(Math.round(treeZoom * 100), isAr)}٪
              </button>
              <button
                type="button"
                onClick={() => setTreeZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                className="min-h-[38px] min-w-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer inline-flex items-center justify-center"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BRANCH FILTER SEGMENTED CONTROLS */}
          <div className="px-4 sm:px-5 py-3 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: isAr ? 'الشجرة الكاملة (٢٥)' : 'Full Tree (25)' },
                { id: 'ulul-azm', label: isAr ? 'أولو العزم (٥)' : 'Ulul-Azm (5)' },
                { id: 'ishmael', label: isAr ? 'الفرع الإسماعيلي ← محمد ﷺ' : 'Ishmaelite Line → Muhammad ﷺ' },
                { id: 'isaac', label: isAr ? 'الفرع الإسحاقي وبنو إسرائيل' : 'Israelite Line (Ishaq)' },
                { id: 'roots', label: isAr ? 'الأصول والعرب القدماء' : 'Roots & Ancient Arabia' },
              ] as Array<{ id: TreeHighlightFilter; label: string }>
            ).map((btn) => {
              const active = treeFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setTreeFilter(btn.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* INTERACTIVE SVG PROPHETIC LINEAGE MANUSCRIPT */}
          <div
            dir="ltr"
            className="w-full overflow-x-auto bg-[var(--zahed-petrol)]/95 p-3 sm:p-5"
          >
            <div
              className="mx-auto transition-transform duration-200 origin-top"
              style={{
                width: `${Math.round(svgWidth * treeZoom)}px`,
                minWidth: `${Math.round(740 * treeZoom)}px`,
              }}
            >
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto block select-none"
                role="img"
                aria-label={ui.treeGuideTitle}
              >
                <defs>
                  <radialGradient id="prophetsBgGlow" cx="50%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#175247" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#09241F" stopOpacity="0.98" />
                  </radialGradient>
                  <linearGradient id="goldSpineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E7C87E" />
                    <stop offset="100%" stopColor="#B88E3F" />
                  </linearGradient>
                </defs>

                {/* Archival Manuscript Frame */}
                <rect
                  x="8"
                  y="8"
                  width={svgWidth - 16}
                  height={svgHeight - 16}
                  rx="24"
                  fill="url(#prophetsBgGlow)"
                  stroke="#C5A059"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <rect
                  x="20"
                  y="20"
                  width={svgWidth - 40}
                  height={svgHeight - 40}
                  rx="18"
                  fill="none"
                  stroke="#C5A059"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />

                {/* Subtle Era / Lineage Section Labels */}
                <text
                  x="540"
                  y="32"
                  textAnchor="middle"
                  fill="#E7C87E"
                  fillOpacity="0.85"
                  fontSize="13"
                  fontWeight="700"
                >
                  {isAr ? 'أصل النبوة وبداية الخلق' : 'Origins of Prophethood'}
                </text>
                <text
                  x="165"
                  y="322"
                  textAnchor="middle"
                  fill="#B7D4CC"
                  fillOpacity="0.8"
                  fontSize="12"
                  fontWeight="700"
                >
                  {isAr ? 'أنبياء العرب القدماء' : 'Ancient Arabian Prophets'}
                </text>
                <text
                  x="880"
                  y="452"
                  textAnchor="middle"
                  fill="#F3D68A"
                  fontSize="13"
                  fontWeight="700"
                >
                  {isAr ? 'الفرع الإسماعيلي المبارك' : 'Ishmaelite Lineage'}
                </text>
                <text
                  x="880"
                  y="735"
                  textAnchor="middle"
                  fill="#E7C87E"
                  fillOpacity="0.72"
                  fontSize="12"
                  fontWeight="600"
                >
                  {isAr ? 'النسب القرشي الهاشمي الطاهر' : 'Noble Quraysh & Hashimite Lineage'}
                </text>
                <text
                  x="540"
                  y="452"
                  textAnchor="middle"
                  fill="#B7D4CC"
                  fillOpacity="0.85"
                  fontSize="12.5"
                  fontWeight="700"
                >
                  {isAr ? 'الفرع الإسحاقي وأنبياء بني إسرائيل' : 'Israelite Prophetic Lineage'}
                </text>

                {/* ORGANIC CURVED CONNECTING BRANCHES */}
                {QURANIC_PROPHETS.map((prophet) => {
                  if (!prophet.treeParentId) return null;
                  const parent = prophetMap.get(prophet.treeParentId);
                  if (!parent) return null;

                  const isOnActivePath =
                    activeAncestorIds.has(prophet.id) && activeAncestorIds.has(parent.id);
                  const isFilteredIn = matchesTreeFilter(prophet) && matchesTreeFilter(parent);
                  const isIshmaelSpine =
                    (parent.id === 'ibrahim' && prophet.id === 'ismail') ||
                    (parent.id === 'ismail' && prophet.id === 'muhammad');

                  const midY = (parent.treeY + prophet.treeY) / 2;
                  const pathD = `M ${parent.treeX} ${parent.treeY + 26} C ${parent.treeX} ${midY}, ${prophet.treeX} ${midY}, ${prophet.treeX} ${prophet.treeY - 26}`;

                  return (
                    <path
                      key={`edge-${parent.id}-${prophet.id}`}
                      d={pathD}
                      fill="none"
                      stroke={
                        isOnActivePath
                          ? '#F3D68A'
                          : isIshmaelSpine
                          ? '#D5AF63'
                          : '#78A89D'
                      }
                      strokeWidth={isOnActivePath ? 3.5 : isIshmaelSpine ? 2.6 : 1.75}
                      strokeOpacity={isFilteredIn ? (isOnActivePath ? 1 : 0.72) : 0.16}
                      strokeDasharray={
                        parent.id === 'ismail' && prophet.id === 'muhammad' ? '8 5' : undefined
                      }
                    />
                  );
                })}

                {/* INTERACTIVE PROPHET MEDALLION NODES (ALL 25 PROPHETS) */}
                {QURANIC_PROPHETS.map((prophet) => {
                  const isSelected = prophet.id === selectedProphet.id;
                  const isAncestor = activeAncestorIds.has(prophet.id);
                  const isFilteredIn = matchesTreeFilter(prophet);
                  const isGrand = prophet.isUlulAzm;
                  const nodeW = isGrand ? 136 : 114;
                  const nodeH = isGrand ? 58 : 48;

                  const fillColor = isSelected
                    ? '#E5BE67'
                    : isGrand
                    ? '#164B41'
                    : '#0E352E';

                  const strokeColor = isSelected
                    ? '#FFF7DF'
                    : isAncestor
                    ? '#F3D68A'
                    : isGrand
                    ? '#D8B263'
                    : '#4C7E73';

                  const primaryTextColor = isSelected ? '#0C241F' : '#F8F4EA';
                  const subTextColor = isSelected
                    ? '#163D35'
                    : isGrand
                    ? '#F3D68A'
                    : '#A8CEC5';

                  return (
                    <g
                      key={prophet.id}
                      transform={`translate(${prophet.treeX}, ${prophet.treeY})`}
                      onClick={() => handleSelectProphet(prophet.id, true)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectProphet(prophet.id, true);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={isAr ? `نبي الله ${prophet.nameAr}` : `Prophet ${prophet.nameEn}`}
                      className="cursor-pointer focus:outline-none"
                      style={{ opacity: isFilteredIn ? 1 : 0.28, transition: 'opacity 180ms ease' }}
                    >
                      {/* Outer selection halo */}
                      {isSelected && (
                        <rect
                          x={-nodeW / 2 - 5}
                          y={-nodeH / 2 - 5}
                          width={nodeW + 10}
                          height={nodeH + 10}
                          rx={18}
                          fill="none"
                          stroke="#F3D68A"
                          strokeWidth="2"
                          strokeOpacity="0.9"
                        />
                      )}

                      <rect
                        x={-nodeW / 2}
                        y={-nodeH / 2}
                        width={nodeW}
                        height={nodeH}
                        rx={14}
                        fill={fillColor}
                        stroke={strokeColor}
                        strokeWidth={isSelected || isGrand ? 2.2 : 1.3}
                      />

                      <text
                        x="0"
                        y={isGrand ? -4 : -2}
                        textAnchor="middle"
                        fill={primaryTextColor}
                        fontSize={isGrand ? 16 : 14.5}
                        fontWeight="800"
                      >
                        {isAr
                          ? `${formatDigits(prophet.order, true)}. ${prophet.nameAr}${prophet.id === 'muhammad' ? ' ﷺ' : ''}`
                          : `${prophet.order}. ${prophet.nameEn.split(' ')[0]}`}
                      </text>
                      <text
                        x="0"
                        y={isGrand ? 16 : 14}
                        textAnchor="middle"
                        fill={subTextColor}
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        {isGrand
                          ? isAr
                            ? 'من أولي العزم'
                            : 'Ulul-Azm'
                          : isAr
                          ? prophet.honorificAr
                          : 'Prophet'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* CLEAN UNBOXED LEGEND FOOTER */}
          <div className="px-4 sm:px-6 py-3 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-2 font-semibold">
              <span className="w-3.5 h-3.5 rounded border-2 border-[#D8B263] bg-[#164B41] inline-block" />
              {ui.legendUlulAzm}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#D5AF63] inline-block" />
              {ui.legendIshmael}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#78A89D] inline-block" />
              {ui.legendIsaac}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#E5BE67] inline-block" />
              {isAr ? `النبي المختار حالياً: ${selectedProphet.nameAr}` : `Selected: ${selectedProphet.nameEn}`}
            </span>
          </div>
        </div>

        {/* FULL SCHOLARLY READER CARD FOR SELECTED PROPHET */}
        {renderReaderCard(selectedProphet)}
      </div>
    );
  };

  const renderUlulAzm = () => (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {ui.tabUlulAzm}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {ui.ululAzmIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {ULUL_AZM_PROPHETS.map((p, i) => {
            const active = selectedProphet.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectProphet(p.id, true)}
                className={`text-start p-4 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <div className="space-y-1.5">
                  <div
                    className={`text-xs font-bold tabular-nums ${
                      active ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {isAr
                      ? `${formatDigits(i + 1, true)} · الترتيب ${formatDigits(p.order, true)}`
                      : `${i + 1} · Order #${p.order}`}
                  </div>
                  <div className="font-editorial text-lg font-bold">
                    {isAr ? `${p.nameAr} ${p.honorificAr}` : p.nameEn}
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      active ? 'text-white/85' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? p.titleAr : p.titleEn}
                  </p>
                </div>
                <div
                  className={`text-xs font-bold ${
                    active ? 'text-[var(--zahed-gold)]' : 'text-[var(--accent-emerald)]'
                  }`}
                >
                  {ui.openProfile}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {renderReaderCard(selectedProphet)}
    </div>
  );

  const renderAllProphets = () => (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[44px] ps-10 pe-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
            />
          </div>
          <div className="text-xs font-bold text-[var(--text-muted)] self-center tabular-nums whitespace-nowrap">
            {formatDigits(filteredProphets.length, isAr)} {ui.countSuffix}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PROPHET_ERAS.map((era) => {
            const active = eraFilter === era.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setEraFilter(era.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {isAr ? era.ar : era.en}
              </button>
            );
          })}
        </div>

        {filteredProphets.length === 0 ? (
          <div className="py-10 text-center text-sm text-[var(--text-muted)]">{ui.emptySearch}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredProphets.map((p) => {
              const active = selectedProphet.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectProphet(p.id, true)}
                  className={`text-start p-4 rounded-2xl border transition-colors cursor-pointer space-y-2 ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-gold)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-2 text-xs tabular-nums ${
                      active ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    <span className="font-bold">
                      {isAr ? `رقم ${formatDigits(p.order, true)}` : `#${p.order}`}
                      {p.isUlulAzm ? (isAr ? ' · أولو العزم' : ' · Ulul-Azm') : ''}
                    </span>
                    <span>
                      {isAr
                        ? `${formatDigits(p.mentionsInQuran, true)} موضعاً`
                        : `${p.mentionsInQuran} mentions`}
                    </span>
                  </div>
                  <div className="font-editorial text-lg font-bold">
                    {isAr ? `${p.nameAr} ${p.honorificAr}` : p.nameEn}
                  </div>
                  <p
                    className={`text-xs font-semibold ${
                      active ? 'text-[var(--zahed-gold)]' : 'text-[var(--accent-emerald)]'
                    }`}
                  >
                    {isAr ? p.titleAr : p.titleEn}
                  </p>
                  <p
                    className={`text-xs leading-relaxed line-clamp-2 ${
                      active ? 'text-white/85' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? p.summaryAr : p.summaryEn}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {renderReaderCard(selectedProphet)}
    </div>
  );

  const renderMiraclesAndGeography = () => (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {ui.tabMiracles}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-2xl">{ui.miraclesIntro}</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[40px] ps-10 pe-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
            />
          </div>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {filteredProphets.map((p) => (
            <div key={p.id} className="py-4 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectProphet(p.id, true);
                    }}
                    className="font-editorial text-lg font-bold text-[var(--text-primary)] hover:text-[var(--accent-emerald)] cursor-pointer text-start"
                  >
                    {isAr
                      ? `${formatDigits(p.order, true)}. ${p.nameAr} ${p.honorificAr}`
                      : `${p.order}. ${p.nameEn}`}
                  </button>
                  <span className="text-xs text-[var(--text-muted)]">·</span>
                  <span className="text-xs font-semibold text-[var(--accent-emerald)] inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {isAr ? p.regionAr : p.regionEn}
                  </span>
                </div>
                <ul className="space-y-1 text-sm text-[var(--text-secondary)] list-disc ps-5">
                  {(isAr ? p.miraclesAr : p.miraclesEn).map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <SpeakArabicButton
                  id={`prophet-miracle-verse-${p.id}`}
                  textAr={p.quranVerse.arabicText}
                  quranRef={getProphetQuranRef(p)}
                  compact
                />
                <button
                  type="button"
                  onClick={() => handleSelectProphet(p.id, true)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer whitespace-nowrap"
                >
                  {ui.openProfile}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {renderReaderCard(selectedProphet)}
    </div>
  );

  return (
    <section className="space-y-6">
      {/* HERO HEADER & TAB SWITCHER */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-2">
              <GitBranch className="w-4 h-4 shrink-0" />
              <span>{ui.kicker}</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
              {ui.heading}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
              {ui.subtitle}
            </p>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'prophets', branchId: activeTab }}
            title={isAr ? 'موسوعة الأنبياء وشجرة النبوة التفاعلية — الزاهد' : 'Prophets & Tree of Prophethood — Al-Zahid'}
            variant="onDark"
          />
        </div>

        {/* 4 MAIN WORKSPACE TABS */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'tree', label: ui.tabTree, icon: GitBranch },
              { id: 'ulul-azm', label: ui.tabUlulAzm, icon: ShieldCheck },
              { id: 'all-prophets', label: ui.tabAll, icon: ScrollText },
              { id: 'miracles-lessons', label: ui.tabMiracles, icon: Compass },
            ] as Array<{ id: WorkspaceTab; label: string; icon: React.ComponentType<{ className?: string }> }>
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/90 hover:bg-white/20'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVE VIEW CONTENT */}
      {activeTab === 'tree' && renderInteractiveTree()}
      {activeTab === 'ulul-azm' && renderUlulAzm()}
      {activeTab === 'all-prophets' && renderAllProphets()}
      {activeTab === 'miracles-lessons' && renderMiraclesAndGeography()}

      {/* QUIET FOOTER NOTE */}
      <div className="text-xs text-[var(--text-muted)] flex items-center gap-2 px-1">
        <BookOpen className="w-4 h-4 shrink-0 text-[var(--accent-emerald)]" />
        <span>
          {isAr
            ? 'المصادر المعتمدة: القرآن الكريم، صحيح البخاري ومسلم، قصص الأنبياء والبداية والنهاية للحافظ ابن كثير، وتفسير الإمام الطبري.'
            : 'Verified Sources: The Noble Quran, Sahih al-Bukhari & Muslim, Qisas al-Anbiya by Ibn Kathir, and Tafsir al-Tabari.'}
        </span>
      </div>
    </section>
  );
};
