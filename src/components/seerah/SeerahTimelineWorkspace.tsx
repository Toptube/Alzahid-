import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Crown,
  Heart,
  Home,
  MapPin,
  Palette,
  Search,
  Sun,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import {
  SEERAH_ERAS,
  SEERAH_MILESTONES,
  type SeerahEraId,
  type SeerahMilestone,
} from '../../data/seerahTimelineData';
import {
  PROPHETIC_SHAMAIL,
  SEERAH_BIOGRAPHIES,
  type BiographyProfile,
} from '../../data/seerahComprehensiveData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

export type SeerahSectionTab = 'prophet_life' | 'shamail' | 'sahabah' | 'khulafa' | 'mothers';

const TAB_LABELS_9: Record<SeerahSectionTab, Record<AppLocale, string>> = {
  prophet_life: {
    ar: '١. كتاب السيرة والغزوات',
    en: '1. Seerah & Ghazawat Book',
    es: '1. Sirah y Expediciones',
    fr: '1. Sîrah et Expéditions',
    nl: '1. Sirah & Expedities',
    de: '1. Sirah & Feldzüge',
    tr: '1. Siyer ve Gazveler',
    id: '1. Kitab Sirah & Ghazawat',
    it: '1. Sirah e Spedizioni',
  },
  shamail: {
    ar: '٢. الشمائل المحمدية للترمذي',
    en: '2. Al-Shama’il al-Muhammadiyyah',
    es: '2. Al-Shama’il al-Muhammadiyyah',
    fr: '2. Ash-Shamâ’il al-Muhammadiyyah',
    nl: '2. Ash-Shama’il al-Muhammadiyyah',
    de: '2. Asch-Schamâ’il',
    tr: '2. Şemâil-i Şerîfe',
    id: '2. Syamail Muhammadiyah',
    it: '2. Al-Shama’il al-Muhammadiyyah',
  },
  sahabah: {
    ar: '٣. الصحابة الكرام',
    en: '3. The Noble Companions',
    es: '3. Los Compañeros',
    fr: '3. Les Compagnons',
    nl: '3. De Metgezellen',
    de: '3. Die Gefährten',
    tr: '3. Sahabe-i Kirâm',
    id: '3. Para Sahabat Mulia',
    it: '3. I Nobili Compagni',
  },
  khulafa: {
    ar: '٤. الخلفاء الراشدون',
    en: '4. Rightly-Guided Caliphs',
    es: '4. Califas Bien Guiados',
    fr: '4. Califes Bien-Guidés',
    nl: '4. Rechtgeleide Kaliefen',
    de: '4. Rechtgeleitete Kalifen',
    tr: '4. Hulefâ-yi Râşidîn',
    id: '4. Khulafaur Rasyidin',
    it: '4. Califfi Ben Guidati',
  },
  mothers: {
    ar: '٥. أمهات المؤمنين',
    en: '5. Mothers of the Believers',
    es: '5. Madres de los Creyentes',
    fr: '5. Mères des Croyants',
    nl: '5. Moeders der Gelovigen',
    de: '5. Mütter der Gläubigen',
    tr: '5. Müminlerin Anneleri',
    id: '5. Ummahatul Mukminin',
    it: '5. Madri dei Credenti',
  },
};

interface SeerahTimelineWorkspaceProps {
  initialBranchId?: string;
}

export const SeerahTimelineWorkspace: React.FC<SeerahTimelineWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = WORKSPACE_LOCALES[locale].seerah;

  const resolveTab = (branch?: string): SeerahSectionTab => {
    if (branch === 'shamail') return 'shamail';
    if (branch === 'sahabah') return 'sahabah';
    if (branch === 'khulafa') return 'khulafa';
    if (branch === 'mothers') return 'mothers';
    return 'prophet_life';
  };

  const [sectionTab, setSectionTab] = useState<SeerahSectionTab>(() => resolveTab(initialBranchId));
  const [selectedEra, setSelectedEra] = useState<SeerahEraId>(() =>
    initialBranchId === 'ghazawat' ? 'madinah' : 'all'
  );
  const [activeId, setActiveId] = useState<string>(() =>
    initialBranchId === 'ghazawat' ? 'badr_battle' : SEERAH_MILESTONES[0].id
  );

  useEffect(() => {
    if (!initialBranchId) return;
    setSectionTab(resolveTab(initialBranchId));
    if (initialBranchId === 'ghazawat') {
      setSelectedEra('madinah');
      setActiveId('badr_battle');
    }
  }, [initialBranchId]);

  // Shama'il filter
  const [shamailFilter, setShamailFilter] = useState<'all' | 'physical' | 'character' | 'interactions'>('all');

  // Biographies (Sahabah, Khulafa, Mothers of the Believers) — clean in-app card drilldown with scroll lock!
  const [bioSearch, setBioSearch] = useState('');
  const [selectedBio, setSelectedBio] = useState<BiographyProfile | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useBodyScrollLock(Boolean(selectedBio));

  const visibleMilestones = useMemo(() => {
    if (selectedEra === 'all') return SEERAH_MILESTONES;
    return SEERAH_MILESTONES.filter((m) => m.era === selectedEra);
  }, [selectedEra]);

  const activeIndex = useMemo(() => {
    const idx = visibleMilestones.findIndex((m) => m.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [visibleMilestones, activeId]);

  const current: SeerahMilestone = visibleMilestones[activeIndex] || SEERAH_MILESTONES[0];

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  const handleSelectEra = (era: SeerahEraId) => {
    setSelectedEra(era);
    const nextList = era === 'all' ? SEERAH_MILESTONES : SEERAH_MILESTONES.filter((m) => m.era === era);
    if (nextList.length > 0 && !nextList.some((m) => m.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  };

  const handleStep = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(visibleMilestones.length - 1, activeIndex + delta));
    const target = visibleMilestones[nextIdx];
    if (target) setActiveId(target.id);
  };

  // Sahabah view includes Khulafa (Abu Bakr, Umar, Uthman, Ali) plus all notable Companions!
  const activeBioList = useMemo(() => {
    let base: BiographyProfile[] = [];
    if (sectionTab === 'sahabah') {
      base = SEERAH_BIOGRAPHIES.filter((b) => b.group === 'sahabah' || b.group === 'khulafa');
    } else if (sectionTab === 'khulafa') {
      base = SEERAH_BIOGRAPHIES.filter((b) => b.group === 'khulafa');
    } else if (sectionTab === 'mothers') {
      base = SEERAH_BIOGRAPHIES.filter((b) => b.group === 'mothers');
    }
    const q = normalizeArabicText(bioSearch.trim());
    const qLow = bioSearch.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (b) =>
        normalizeArabicText(b.nameAr).includes(q) ||
        normalizeArabicText(b.epithetAr).includes(q) ||
        normalizeArabicText(b.summaryAr).includes(q) ||
        b.nameEn.toLowerCase().includes(qLow) ||
        b.summaryEn.toLowerCase().includes(qLow)
    );
  }, [sectionTab, bioSearch]);

  const selectedBioIdx = selectedBio
    ? activeBioList.findIndex((b) => b.id === selectedBio.id)
    : -1;
  const prevBio = selectedBioIdx > 0 ? activeBioList[selectedBioIdx - 1] : null;
  const nextBio =
    selectedBioIdx >= 0 && selectedBioIdx < activeBioList.length - 1
      ? activeBioList[selectedBioIdx + 1]
      : null;

  const filteredShamail = useMemo(() => {
    if (shamailFilter === 'all') return PROPHETIC_SHAMAIL;
    return PROPHETIC_SHAMAIL.filter((s) => s.category === shamailFilter);
  }, [shamailFilter]);

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1800);
    } catch {
      // ignore
    }
  };

  const sectionTabs: Array<{ id: SeerahSectionTab; icon: React.ReactNode }> = [
    { id: 'prophet_life', icon: <BookOpen className="w-3.5 h-3.5 shrink-0" /> },
    { id: 'shamail', icon: <Sun className="w-3.5 h-3.5 shrink-0" /> },
    { id: 'sahabah', icon: <Users className="w-3.5 h-3.5 shrink-0" /> },
    { id: 'khulafa', icon: <Crown className="w-3.5 h-3.5 shrink-0" /> },
    { id: 'mothers', icon: <Heart className="w-3.5 h-3.5 shrink-0" /> },
  ];

  const backToGroupLabel =
    sectionTab === 'mothers'
      ? isAr
        ? 'رجوع لأمهات المؤمنين'
        : 'Back to Mothers of Believers'
      : sectionTab === 'khulafa'
        ? isAr
          ? 'رجوع للخلفاء الراشدين'
          : 'Back to Rightly-Guided Caliphs'
        : isAr
          ? 'رجوع للصحابة الكرام'
          : 'Back to Companions';

  const currentParagraphs = (isAr ? current.summaryAr : current.summaryEn).split('\n\n');

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Unified Noble Header & Ordered 5-Section Navigation */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isAr
                  ? 'موثّق من الصحيحين وسيرة ابن هشام وزاد المعاد والشمائل المحمدية للترمذي'
                  : 'Authenticated from Sahihayn, Ibn Hisham, Zad al-Ma’ad & Al-Shama’il al-Muhammadiyyah'}
              </span>
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5">
              {isAr ? 'موسوعة السيرة النبوية والغزوات والتاريخ الإسلامي' : copy.title}
            </h2>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'seerah', branchId: sectionTab }}
            title={isAr ? 'موسوعة السيرة النبوية والتاريخ — الزاهد' : 'Prophetic Seerah & History — Al-Zahid'}
            variant="onDark"
          />
        </div>

        {/* Ordered 5-Section Switcher (9-language localized, zero sparkle icons) */}
        <div className="flex flex-wrap gap-1.5">
          {sectionTabs.map((tab) => {
            const active = sectionTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSectionTab(tab.id);
                  setSelectedBio(null);
                  setBioSearch('');
                }}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/90 hover:bg-white/20'
                }`}
              >
                {tab.icon}
                <span>{TAB_LABELS_9[tab.id][locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================
          SECTION 1: UNIFIED SCHOLARLY SEERAH & GHAZAWAT BOOK (4 VOLUMES)
          One unified reading flow — no duplicate Timeline vs Ghazawat split!
          ================================================================= */}
      {sectionTab === 'prophet_life' && (
        <div className="p-4 sm:p-6 space-y-5">
          {/* 4-Volume Selector + Eastern Arabic Chapter Counter */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {SEERAH_ERAS.map((era) => {
                const active = selectedEra === era.id;
                return (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => handleSelectEra(era.id)}
                    className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isAr ? era.ar : era.en}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              {isAr
                ? `الفصل ${formatDigits(activeIndex + 1, true)} من ${formatDigits(visibleMilestones.length, true)}`
                : `Chapter ${activeIndex + 1} of ${visibleMilestones.length}`}
            </span>
          </div>

          {/* Scrollable Chronological Chapter Track */}
          <div className="flex items-stretch gap-2 overflow-x-auto pb-2">
            {visibleMilestones.map((m, idx) => {
              const isSelected = m.id === current.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveId(m.id)}
                  className={`min-w-[175px] max-w-[225px] text-start p-3 rounded-xl border transition-colors shrink-0 cursor-pointer space-y-1 ${
                    isSelected
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold tabular-nums ${
                      isSelected ? 'text-[var(--zahed-gold)]' : 'text-[var(--accent-secondary)]'
                    }`}
                  >
                    {formatDigits(idx + 1, isAr)}. {isAr ? m.yearLabelAr : m.yearLabelEn}
                  </div>
                  <div className="font-editorial text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                    {isAr ? m.titleAr : m.titleEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Reader Card — TOP-MOUNTED ACTION TOOLBAR BEFORE READING TEXT */}
          <article className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-5 sm:p-6 space-y-4">
            {/* Header */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-[var(--accent-secondary)]">
                <span className="tabular-nums">{isAr ? current.yearLabelAr : current.yearLabelEn}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{isAr ? current.locationAr : current.locationEn}</span>
                </span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {isAr ? current.titleAr : current.titleEn}
              </h3>
            </div>

            {/* TOP ACTION TOOLBAR (ALWAYS BEFORE THE READING TEXT) */}
            <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 border-y border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center gap-2">
                <SpeakArabicButton
                  id={`seerah-milestone-${current.id}-${locale}`}
                  textAr={
                    isAr
                      ? `${current.titleAr}، ${current.yearLabelAr}. ${current.summaryAr.replace(/\n+/g, ' ')}. المرتكزات التاريخية والشرعية: ${current.lessonsAr.join('، ')}`
                      : `${current.titleEn}, ${current.yearLabelEn}. ${current.summaryEn}`
                  }
                  speechLang={isAr ? 'ar' : locale}
                  voiceStyle="scholar"
                  compact
                />

                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(
                      current.id,
                      isAr
                        ? `${current.titleAr} (${current.yearLabelAr})\n${current.summaryAr}\nالمصدر: ${current.sourceAr}`
                        : `${current.titleEn} (${current.yearLabelEn})\n${current.summaryEn}\nSource: ${current.sourceEn}`
                    )
                  }
                  className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-gold)]"
                >
                  {copiedId === current.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isAr ? 'نسخ' : 'Copy'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    queueStudioCardAndNavigate(
                      {
                        kicker: isAr
                          ? `من السيرة النبوية · ${current.yearLabelAr}`
                          : `Prophetic Seerah · ${current.yearLabelEn}`,
                        mainText: isAr ? current.cardQuoteAr : current.cardQuoteEn,
                        source: isAr ? current.sourceAr : current.sourceEn,
                        isQuranText: false,
                      },
                      navigate
                    )
                  }
                  className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>{copy.designCard}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() => handleStep(-1)}
                  className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4" />
                  <span>{copy.prev}</span>
                </button>
                <button
                  type="button"
                  disabled={activeIndex >= visibleMilestones.length - 1}
                  onClick={() => handleStep(1)}
                  className="min-h-[38px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  <span>{copy.next}</span>
                  <NextIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Structured Scholarly Dossier Metadata (Forces, Tactics, Turning Points) */}
            {current.dossierFacts && current.dossierFacts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {current.dossierFacts.map((fact) => (
                  <div
                    key={fact.labelAr}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 space-y-0.5"
                  >
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                      {isAr ? fact.labelAr : fact.labelEn}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-snug">
                      {isAr ? fact.valueAr : fact.valueEn}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Deep Multi-Paragraph Scholarly Narrative */}
            <div className="space-y-3.5">
              {currentParagraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base text-[var(--text-primary)] leading-[2]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Scholarly Historical & Juristic Foundations */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2">
              <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? 'الوقائع والمرتكزات التاريخية والشرعية:'
                    : 'Historical & Juristic Foundations:'}
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
                {(isAr ? current.lessonsAr : current.lessonsEn).map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </div>

            {/* Classical Source & Bottom Convenience Pager */}
            <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span>
                  {copy.sourceLabel}:{' '}
                  <strong className="text-[var(--text-secondary)]">
                    {isAr ? current.sourceAr : current.sourceEn}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() => handleStep(-1)}
                  className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4" />
                  <span>{copy.prev}</span>
                </button>
                <button
                  type="button"
                  disabled={activeIndex >= visibleMilestones.length - 1}
                  onClick={() => handleStep(1)}
                  className="min-h-[38px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  <span>{copy.next}</span>
                  <NextIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* =================================================================
          SECTION 2: AL-SHAMA'IL AL-MUHAMMADIYYAH (IMAM AL-TIRMIDHI'S CHAPTERS)
          TOP-MOUNTED ACTION TOOLBAR BEFORE READING TEXT ON EVERY CHAPTER
          ================================================================= */}
      {sectionTab === 'shamail' && (
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {isAr
                  ? 'كتاب الشمائل المحمدية — أبواب الإمام الترمذي'
                  : 'Al-Shama’il al-Muhammadiyyah — Chapters of Imam al-Tirmidhi'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {isAr
                  ? 'مرتّب على أبواب كتاب «الشمائل المحمدية» للإمام أبي عيسى الترمذي وصحيح البخاري ومسلم.'
                  : 'Structured after Imam al-Tirmidhi’s Al-Shama’il al-Muhammadiyyah and the Two Sahihs.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all' as const, ar: `جميع الأبواب (${formatDigits(PROPHETIC_SHAMAIL.length, true)})`, en: `All (${PROPHETIC_SHAMAIL.length})` },
                { id: 'physical' as const, ar: 'صفاته الخَلْقية', en: 'Appearance' },
                { id: 'character' as const, ar: 'عبادته وزهده وأخلاقه', en: 'Worship & Character' },
                { id: 'interactions' as const, ar: 'تواضعه وعشرته', en: 'Humility & Interactions' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setShamailFilter(f.id)}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    shamailFilter === f.id
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {isAr ? f.ar : f.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredShamail.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-3.5"
              >
                {/* Header */}
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                    {isAr
                      ? `الباب ${formatDigits(idx + 1, true)}`
                      : `Chapter ${idx + 1}`}
                  </div>
                  <h4 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {isAr ? item.titleAr : item.titleEn}
                  </h4>
                </div>

                {/* TOP ACTION TOOLBAR BEFORE READING TEXT */}
                <div className="flex flex-wrap items-center gap-2 py-2.5 border-y border-[var(--border-hairline)]">
                  <SpeakArabicButton
                    id={`shamail-${item.id}-${lang}`}
                    textAr={
                      isAr
                        ? `${item.titleAr}. ${item.summaryAr}. الشاهد الموثق: ${item.evidenceAr}`
                        : `${item.titleEn}. ${item.summaryEn}`
                    }
                    speechLang={isAr ? 'ar' : 'en'}
                    voiceStyle="scholar"
                    compact
                  />

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        item.id,
                        isAr
                          ? `${item.titleAr}\n${item.summaryAr}\n${item.evidenceAr}\nالمصدر: ${item.sourceAr}`
                          : `${item.titleEn}\n${item.summaryEn}\nSource: ${item.sourceEn}`
                      )
                    }
                    className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isAr ? 'نسخ' : 'Copy'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      queueStudioCardAndNavigate(
                        {
                          kicker: isAr ? 'من الشمائل المحمدية · الزاهد' : 'Al-Shama’il al-Muhammadiyyah · Al-Zahid',
                          mainText: isAr ? item.evidenceAr : item.evidenceEn,
                          source: isAr ? item.sourceAr : item.sourceEn,
                          isQuranText: false,
                        },
                        navigate
                      )
                    }
                    className="min-h-[36px] px-3 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{copy.designCard}</span>
                  </button>
                </div>

                {/* Reading Text */}
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.95]">
                  {isAr ? item.summaryAr : item.summaryEn}
                </p>

                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {isAr ? 'الشاهد الموثّق: ' : 'Authenticated Evidence: '}
                  </strong>
                  {isAr ? item.evidenceAr : item.evidenceEn}
                </div>

                <div className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
                  <BookOpenCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                  <span>{isAr ? item.sourceAr : item.sourceEn}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================
          SECTIONS 3, 4, 5: SAHABAH, KHULAFA AL-RASHIDUN, MOTHERS OF BELIEVERS
          ================================================================= */}
      {(sectionTab === 'sahabah' || sectionTab === 'khulafa' || sectionTab === 'mothers') && (
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {sectionTab === 'sahabah'
                  ? isAr
                    ? 'سير الصحابة الكرام رضي الله عنهم'
                    : 'Biographies of the Noble Companions'
                  : sectionTab === 'khulafa'
                    ? isAr
                      ? 'الخلفاء الراشدون وعمر بن عبد العزيز'
                      : 'The Rightly-Guided Caliphs'
                    : isAr
                      ? 'سير أمهات المؤمنين رضي الله عنهن جميعاً'
                      : 'Biographies of the Mothers of the Believers'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {isAr
                  ? 'اضغط على أي بطاقة لقراءة السيرة الكاملة والاستماع إليها داخل الصفحة مع أزرار الرجوع والتالي والسابق.'
                  : 'Tap any card to open the full in-app biography with audio narration and Prev / Next navigation.'}
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={bioSearch}
                onChange={(e) => setBioSearch(e.target.value)}
                placeholder={isAr ? 'ابحث بالاسم أو اللقب...' : 'Search by name...'}
                className="w-full min-h-[38px] ps-9 pe-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {activeBioList.map((profile, idx) => (
              <button
                key={profile.id}
                type="button"
                onClick={() => setSelectedBio(profile)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-surface)] p-4 space-y-2 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                    {formatDigits(idx + 1, isAr)}. {isAr ? profile.eraAr : profile.eraEn}
                  </div>
                  <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
                    {isAr ? profile.nameAr : profile.nameEn}
                  </h4>
                  <div className="text-xs font-semibold text-[var(--zahed-gold)]">
                    {isAr ? profile.epithetAr : profile.epithetEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {isAr ? profile.summaryAr : profile.summaryEn}
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{isAr ? 'اقرأ السيرة كاملة واستمع' : 'Read & Listen'}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================
          FOCUSED IN-APP BIOGRAPHY VIEW (Scroll-Locked — TOP ACTION TOOLBAR)
          ================================================================= */}
      {selectedBio && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? selectedBio.nameAr : selectedBio.nameEn}
          className="fixed inset-0 z-[75] bg-[var(--bg-canvas)] overflow-y-auto overscroll-contain flex flex-col"
        >
          {/* Sticky Top Bar: Return to List + Index Counter + Home */}
          <div className="sticky top-0 z-10 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-3 sm:px-5 py-3">
            <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedBio(null)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <BackIcon className="w-4 h-4 shrink-0" />
                <span>{backToGroupLabel}</span>
              </button>

              <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                {formatDigits(selectedBioIdx + 1, isAr)} / {formatDigits(activeBioList.length, isAr)}
              </span>

              <button
                type="button"
                onClick={() => {
                  setSelectedBio(null);
                  navigate({ view: 'home' });
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
              >
                <Home className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'الرئيسية' : 'Home'}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
            <header className="space-y-2">
              <div className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr ? selectedBio.eraAr : selectedBio.eraEn} · {isAr ? selectedBio.epithetAr : selectedBio.epithetEn}
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug">
                {isAr ? selectedBio.nameAr : selectedBio.nameEn}
              </h3>
            </header>

            {/* TOP ACTION TOOLBAR BEFORE BIOGRAPHY TEXT */}
            <div className="flex flex-wrap items-center gap-2 py-3 border-y border-[var(--border-hairline)]">
              <SpeakArabicButton
                id={`seerah-bio-${selectedBio.id}-${lang}`}
                textAr={
                  isAr
                    ? `${selectedBio.nameAr}، ${selectedBio.epithetAr}. ${selectedBio.biographyAr}. أبرز المواقف: ${selectedBio.highlightsAr.join('، ')}. ${selectedBio.quoteOrVirtueAr}`
                    : `${selectedBio.nameEn}, ${selectedBio.epithetEn}. ${selectedBio.biographyEn}`
                }
                speechLang={isAr ? 'ar' : 'en'}
                voiceStyle="scholar"
                compact
              />

              <button
                type="button"
                onClick={() =>
                  handleCopyText(
                    selectedBio.id,
                    isAr
                      ? `${selectedBio.nameAr} (${selectedBio.epithetAr})\n${selectedBio.biographyAr}\n${selectedBio.quoteOrVirtueAr}\nالمصدر: ${selectedBio.sourceAr}`
                      : `${selectedBio.nameEn}\n${selectedBio.biographyEn}\nSource: ${selectedBio.sourceEn}`
                  )
                }
                className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === selectedBio.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isAr ? 'نسخ السيرة' : 'Copy'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  const target = selectedBio;
                  setSelectedBio(null);
                  queueStudioCardAndNavigate(
                    {
                      kicker: isAr ? `${target.nameAr} · موسوعة الزاهد` : `${target.nameEn} · Al-Zahid`,
                      mainText: isAr ? target.quoteOrVirtueAr : target.quoteOrVirtueEn,
                      source: isAr ? target.sourceAr : target.sourceEn,
                      isQuranText: false,
                    },
                    navigate
                  );
                }}
                className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>{copy.designCard}</span>
              </button>
            </div>

            <p className="text-base sm:text-lg text-[var(--text-primary)] leading-[1.95]">
              {isAr ? selectedBio.biographyAr : selectedBio.biographyEn}
            </p>

            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-2.5">
              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {isAr ? 'أبرز المواقف والمآثر:' : 'Key Highlights & Legacy:'}
              </div>
              <ul className="list-disc ps-5 space-y-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                {(isAr ? selectedBio.highlightsAr : selectedBio.highlightsEn).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-1">
              <div className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr ? 'من فضله وأثره:' : 'Distinguished Virtue / Saying:'}
              </div>
              <p className="font-editorial text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-relaxed">
                {isAr ? selectedBio.quoteOrVirtueAr : selectedBio.quoteOrVirtueEn}
              </p>
            </div>

            <div className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>{isAr ? selectedBio.sourceAr : selectedBio.sourceEn}</span>
            </div>

            {/* Prev / Next Navigation Inside Same Category */}
            <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={!prevBio}
                onClick={() => prevBio && setSelectedBio(prevBio)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                <PrevIcon className="w-4 h-4 shrink-0" />
                <span>{prevBio ? (isAr ? prevBio.nameAr : prevBio.nameEn) : isAr ? 'السابق' : 'Previous'}</span>
              </button>

              <button
                type="button"
                disabled={!nextBio}
                onClick={() => nextBio && setSelectedBio(nextBio)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                <span>{nextBio ? (isAr ? nextBio.nameAr : nextBio.nameEn) : isAr ? 'التالي' : 'Next'}</span>
                <NextIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
