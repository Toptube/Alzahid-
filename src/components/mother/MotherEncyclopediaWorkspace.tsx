import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Heart,
  Image as ImageIcon,
  Pause,
  Play,
  ScrollText,
  Search,
  X,
} from 'lucide-react';
import {
  MOTHER_DUAS,
  MOTHER_PILLARS,
  MOTHER_STUDIES,
  MOTHER_UI,
  getMotherPillarById,
  getMotherStudiesByPillar,
  getMotherStudyById,
  type MotherDuaCategory,
  type MotherPillarId,
  type MotherStudy,
} from '../../data/motherEncyclopediaData';
import { useApp } from '../../context/AppContext';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
} from '../../lib/offlineSpeechService';
import { recordReadingProgress } from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

interface MotherEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

type MotherViewMode =
  | { kind: 'hub' }
  | { kind: 'duas' }
  | { kind: 'pillar'; pillarId: Exclude<MotherPillarId, 'mother-duas'> }
  | { kind: 'study'; study: MotherStudy };

function resolveMotherView(branchId?: string): MotherViewMode {
  if (!branchId) return { kind: 'hub' };
  if (branchId === 'mother-duas') return { kind: 'duas' };
  const pillar = getMotherPillarById(branchId);
  if (pillar && pillar.id !== 'mother-duas') {
    return { kind: 'pillar', pillarId: pillar.id };
  }
  const study = getMotherStudyById(branchId);
  if (study) return { kind: 'study', study };
  return { kind: 'hub' };
}

export const MotherEncyclopediaWorkspace: React.FC<MotherEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { locale, navigate } = useApp();
  const isAr = locale === 'ar';
  const ui = MOTHER_UI[locale] || MOTHER_UI.en;

  const viewMode = useMemo(() => resolveMotherView(initialBranchId), [initialBranchId]);

  const [hubQuery, setHubQuery] = useState('');
  const [duaCategory, setDuaCategory] = useState<MotherDuaCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Sync voice reading state & ALWAYS stop audio when switching levels or unmounting
  useEffect(() => {
    const unsub = subscribeOfflineSpeech((snap) => {
      setSpeakingId(snap.speakingId || null);
    });
    return () => {
      unsub();
      stopOfflineSpeech();
    };
  }, []);

  const viewKey =
    viewMode.kind === 'study'
      ? `study:${viewMode.study.id}`
      : viewMode.kind === 'pillar'
        ? `pillar:${viewMode.pillarId}`
        : viewMode.kind;

  useEffect(() => {
    stopOfflineSpeech();
  }, [viewKey, locale]);

  // Record reading progress when visiting a study
  useEffect(() => {
    if (viewMode.kind !== 'study') return;
    const st = viewMode.study;
    const pillar = getMotherPillarById(st.pillarId);
    recordReadingProgress({
      sectionId: 'mother',
      itemId: st.id,
      titleAr: st.titleAr,
      titleEn: st.titleEn,
      subtitleAr: pillar?.titleAr || 'مكانة الأم وبرّ الوالدين',
      subtitleEn: pillar?.titleEn || 'Status of Mothers & Filial Piety',
      routePath: `/encyclopedia/mother/${st.id}`,
    });
  }, [viewMode.kind === 'study' ? viewMode.study.id : null]);

  // 9-language batch translation for non-AR/EN locales
  const needsLiveTr = locale !== 'ar' && locale !== 'en';
  const translationPairs = useMemo(() => {
    const items: Array<{ key: string; en: string }> = [];
    if (viewMode.kind === 'hub') {
      for (const p of MOTHER_PILLARS) {
        items.push({ key: `p-t:${p.id}`, en: p.titleEn });
        items.push({ key: `p-s:${p.id}`, en: p.subtitleEn });
        items.push({ key: `p-d:${p.id}`, en: p.descriptionEn });
        items.push({ key: `p-b:${p.id}`, en: p.badgeLabelEn });
      }
      if (hubQuery.trim()) {
        for (const s of MOTHER_STUDIES) {
          items.push({ key: `s-t:${s.id}`, en: s.titleEn });
          items.push({ key: `s-s:${s.id}`, en: s.subtitleEn });
        }
      }
    } else if (viewMode.kind === 'pillar') {
      const p = getMotherPillarById(viewMode.pillarId);
      if (p) {
        items.push({ key: `p-t:${p.id}`, en: p.titleEn });
        items.push({ key: `p-s:${p.id}`, en: p.subtitleEn });
        items.push({ key: `p-d:${p.id}`, en: p.descriptionEn });
        items.push({ key: `p-b:${p.id}`, en: p.badgeLabelEn });
      }
      for (const s of getMotherStudiesByPillar(viewMode.pillarId)) {
        items.push({ key: `s-t:${s.id}`, en: s.titleEn });
        items.push({ key: `s-s:${s.id}`, en: s.subtitleEn });
      }
    } else if (viewMode.kind === 'duas') {
      const p = getMotherPillarById('mother-duas');
      if (p) {
        items.push({ key: `p-t:${p.id}`, en: p.titleEn });
        items.push({ key: `p-d:${p.id}`, en: p.descriptionEn });
      }
      for (const d of MOTHER_DUAS) {
        items.push({ key: `d-t:${d.id}`, en: d.titleEn });
        items.push({ key: `d-tx:${d.id}`, en: d.textEn });
        items.push({ key: `d-r:${d.id}`, en: d.referenceEn });
      }
    } else if (viewMode.kind === 'study') {
      const st = viewMode.study;
      const p = getMotherPillarById(st.pillarId);
      if (p) items.push({ key: `p-t:${p.id}`, en: p.titleEn });
      items.push({ key: `s-t:${st.id}`, en: st.titleEn });
      items.push({ key: `s-s:${st.id}`, en: st.subtitleEn });
      items.push({ key: `s-src:${st.id}`, en: st.sourceNoteEn });
      st.quranEvidence.forEach((q, idx) => {
        items.push({ key: `q:${st.id}:${idx}`, en: q.meaningEn });
      });
      st.hadithEvidence.forEach((h, idx) => {
        items.push({ key: `h:${st.id}:${idx}`, en: h.translationEn });
      });
      st.sections.forEach((sec, idx) => {
        items.push({ key: `sec-h:${st.id}:${idx}`, en: sec.headingEn });
        items.push({ key: `sec-b:${st.id}:${idx}`, en: sec.bodyEn });
      });
      st.practicalTakeawaysEn.forEach((tk, idx) => {
        items.push({ key: `tk:${st.id}:${idx}`, en: tk });
      });
    }
    return items;
  }, [viewMode, hubQuery]);

  const batchEnTexts = useMemo(() => translationPairs.map((i) => i.en), [translationPairs]);
  const batchTranslated = useLiveTranslatedBatch(batchEnTexts, locale, !needsLiveTr);

  const trMap = useMemo(() => {
    const map = new Map<string, string>();
    translationPairs.forEach((item, idx) => {
      map.set(item.key, batchTranslated[idx] || item.en);
    });
    return map;
  }, [translationPairs, batchTranslated]);

  const tr = useCallback(
    (key: string, fallbackEn: string) => trMap.get(key) || fallbackEn,
    [trMap]
  );

  // Clean separated navigation helpers inside slug='mother'
  const goToHub = useCallback(() => {
    stopOfflineSpeech();
    navigate({ view: 'encyclopedia', slug: 'mother' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  const goToPillar = useCallback(
    (pillarId: MotherPillarId) => {
      stopOfflineSpeech();
      navigate({ view: 'encyclopedia', slug: 'mother', branchId: pillarId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const goToStudy = useCallback(
    (studyId: string) => {
      stopOfflineSpeech();
      navigate({ view: 'encyclopedia', slug: 'mother', branchId: studyId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const openInMushaf = useCallback(
    (surah: number, ayah: number) => {
      try {
        sessionStorage.setItem(
          'zahed_quran_jump_target',
          JSON.stringify({ surah, ayah, launchMode: 'read_only' })
        );
      } catch {
        // ignore
      }
      navigate({ view: 'encyclopedia', slug: 'quran' });
    },
    [navigate]
  );

  const copyContent = useCallback(async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  }, []);

  const toggleListen = useCallback(
    (id: string, text: string, voiceStyle: 'scholar' | 'dua' = 'scholar') => {
      if (speakingId === id) {
        stopOfflineSpeech();
        return;
      }
      toggleSpeakArabicOffline(id, text, {
        lang: locale,
        voiceStyle,
        startFromBeginning: true,
      });
    },
    [locale, speakingId]
  );

  // Hub search across studies and duas
  const hubSearchResults = useMemo(() => {
    const q = hubQuery.trim().toLowerCase();
    if (!q) return null;
    const matchedStudies = MOTHER_STUDIES.filter(
      (s) =>
        s.titleAr.toLowerCase().includes(q) ||
        s.titleEn.toLowerCase().includes(q) ||
        s.subtitleAr.toLowerCase().includes(q) ||
        s.keywords.some((k) => k.toLowerCase().includes(q)) ||
        s.sections.some((sec) => sec.bodyAr.toLowerCase().includes(q))
    );
    const matchedDuas = MOTHER_DUAS.filter(
      (d) =>
        d.titleAr.toLowerCase().includes(q) ||
        d.titleEn.toLowerCase().includes(q) ||
        d.textAr.toLowerCase().includes(q) ||
        d.textEn.toLowerCase().includes(q)
    );
    return { matchedStudies, matchedDuas };
  }, [hubQuery]);

  // ==================== LEVEL 3: DEDICATED STUDY READING VIEW ====================
  if (viewMode.kind === 'study') {
    const st = viewMode.study;
    const pillar = getMotherPillarById(st.pillarId)!;
    const pillarStudies = getMotherStudiesByPillar(st.pillarId);
    const currentIdx = pillarStudies.findIndex((item) => item.id === st.id);
    const prevStudy = currentIdx > 0 ? pillarStudies[currentIdx - 1] : null;
    const nextStudy = currentIdx >= 0 && currentIdx < pillarStudies.length - 1 ? pillarStudies[currentIdx + 1] : null;

    const studyTitle = isAr ? st.titleAr : tr(`s-t:${st.id}`, st.titleEn);
    const studySubtitle = isAr ? st.subtitleAr : tr(`s-s:${st.id}`, st.subtitleEn);
    const pillarTitle = isAr ? pillar.titleAr : tr(`p-t:${pillar.id}`, pillar.titleEn);
    const ttsKey = `mother-study:${st.id}`;
    const isSpeaking = speakingId === ttsKey;

    const fullReadableText = [
      studyTitle,
      studySubtitle,
      ...st.sections.map((sec, idx) =>
        isAr
          ? `${sec.headingAr}. ${sec.bodyAr}`
          : `${tr(`sec-h:${st.id}:${idx}`, sec.headingEn)}. ${tr(`sec-b:${st.id}:${idx}`, sec.bodyEn)}`
      ),
    ].join('\n\n');

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Clean Back Bar */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goToPillar(pillar.id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{pillarTitle}</span>
          </button>

          {/* Compact Side-by-Side Icon Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleListen(ttsKey, fullReadableText, 'scholar')}
              title={isSpeaking ? ui.stopListening : ui.listenAloud}
              aria-label={isSpeaking ? ui.stopListening : ui.listenAloud}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'
              }`}
            >
              {isSpeaking ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => void copyContent(st.id, fullReadableText)}
              title={ui.copyText}
              aria-label={ui.copyText}
              className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center justify-center transition-colors cursor-pointer"
            >
              {copiedId === st.id ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                queueStudioCardAndNavigate(
                  {
                    kicker: isAr ? `مكانة الأم وبرّ الوالدين · ${pillar.titleAr}` : `Status of Mothers & Filial Piety`,
                    mainText: `${studyTitle}\n\n${
                      st.hadithEvidence[0]?.textAr || st.quranEvidence[0]?.verseAr || studySubtitle
                    }`,
                    source: isAr ? st.sourceNoteAr : st.sourceNoteEn,
                  },
                  navigate
                )
              }
              title={ui.sendToStudio}
              aria-label={ui.sendToStudio}
              className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Editorial Article */}
        <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 space-y-8">
          <header className="space-y-3 pb-6 border-b border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <span>{pillarTitle}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {st.readMinutes} {ui.readMinUnit}
              </span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
              {studyTitle}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {studySubtitle}
            </p>
          </header>

          {/* Verified Quranic Verses */}
          {st.quranEvidence.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>{ui.quranSection}</span>
              </h2>
              <div className="space-y-3">
                {st.quranEvidence.map((q, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-5 space-y-2.5"
                  >
                    <p
                      className="font-quran text-lg sm:text-xl leading-[2.1] text-[var(--text-primary)]"
                      dir="rtl"
                    >
                      {q.verseAr}
                    </p>
                    {!isAr && (
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed italic">
                        {tr(`q:${st.id}:${idx}`, q.meaningEn)}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-muted)]">
                      <span>{q.surahAr}</span>
                      <button
                        type="button"
                        onClick={() => openInMushaf(q.surahNumber, q.ayahNumber)}
                        className="font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                      >
                        {ui.openInMushaf}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Authenticated Prophetic Sunnah */}
          {st.hadithEvidence.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-2">
                <ScrollText className="w-4 h-4" />
                <span>{ui.hadithSection}</span>
              </h2>
              <div className="space-y-3">
                {st.hadithEvidence.map((h, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 space-y-2.5"
                  >
                    <p
                      className="text-base sm:text-lg leading-[1.95] font-medium text-[var(--text-primary)]"
                      dir="rtl"
                    >
                      {h.textAr}
                    </p>
                    {!isAr && (
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {tr(`h:${st.id}:${idx}`, h.translationEn)}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span>{h.sourceAr}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {h.gradeAr}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Structured Scholarly Exposition */}
          <div className="space-y-7 max-w-3xl">
            {st.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2.5">
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {isAr ? sec.headingAr : tr(`sec-h:${st.id}:${idx}`, sec.headingEn)}
                </h2>
                <p className="text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.95]">
                  {isAr ? sec.bodyAr : tr(`sec-b:${st.id}:${idx}`, sec.bodyEn)}
                </p>
              </section>
            ))}
          </div>

          {/* Practical Takeaways */}
          <section className="pt-6 border-t border-[var(--border-subtle)] space-y-3">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              {ui.takeawaysSection}
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)]">
              {(isAr ? st.practicalTakeawaysAr : st.practicalTakeawaysEn).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="text-[var(--accent-primary)] font-bold mt-0.5">—</span>
                  <span>{isAr ? item : tr(`tk:${st.id}:${idx}`, item)}</span>
                </li>
              ))}
            </ul>
          </section>

          <p className="pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
            {isAr ? st.sourceNoteAr : tr(`s-src:${st.id}`, st.sourceNoteEn)}
          </p>
        </article>

        {/* Bottom Prev / Next Study Navigation inside THIS Pillar */}
        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevStudy ? (
            <button
              type="button"
              onClick={() => goToStudy(prevStudy.id)}
              className="text-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-4 transition-colors cursor-pointer"
            >
              <span className="text-xs font-medium text-[var(--text-muted)] flex items-center gap-1.5">
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <span>{ui.prevStudy}</span>
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                {isAr ? prevStudy.titleAr : prevStudy.titleEn}
              </p>
            </button>
          ) : (
            <div />
          )}

          {nextStudy && (
            <button
              type="button"
              onClick={() => goToStudy(nextStudy.id)}
              className="text-start sm:text-end rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-4 transition-colors cursor-pointer"
            >
              <span className="text-xs font-medium text-[var(--text-muted)] flex items-center sm:justify-end gap-1.5">
                <span>{ui.nextStudy}</span>
                {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                {isAr ? nextStudy.titleAr : nextStudy.titleEn}
              </p>
            </button>
          )}
        </nav>
      </div>
    );
  }

  // ==================== LEVEL 2B: DEDICATED DUAS FOR THE MOTHER ====================
  if (viewMode.kind === 'duas') {
    const pillar = getMotherPillarById('mother-duas')!;
    const filteredDuas = MOTHER_DUAS.filter(
      (d) => duaCategory === 'all' || d.category === duaCategory
    );

    const categoryTabs: Array<{ id: MotherDuaCategory; label: string }> = [
      { id: 'all', label: ui.allDuas },
      { id: 'living', label: ui.livingDuas },
      { id: 'healing', label: ui.healingDuas },
      { id: 'deceased', label: ui.deceasedDuas },
    ];

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div>
          <button
            type="button"
            onClick={goToHub}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{ui.backToHub}</span>
          </button>
        </div>

        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            {MOTHER_DUAS.length} {ui.duasUnit}
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {isAr ? pillar.titleAr : tr(`p-t:${pillar.id}`, pillar.titleEn)}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {isAr ? pillar.descriptionAr : tr(`p-d:${pillar.id}`, pillar.descriptionEn)}
          </p>

          {/* Filter Tabs */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            {categoryTabs.map((tab) => {
              const active = duaCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDuaCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDuas.map((dua) => {
            const title = isAr ? dua.titleAr : tr(`d-t:${dua.id}`, dua.titleEn);
            const body = isAr ? dua.textAr : tr(`d-tx:${dua.id}`, dua.textEn);
            const refText = isAr ? dua.referenceAr : tr(`d-r:${dua.id}`, dua.referenceEn);
            const ttsKey = `mother-dua:${dua.id}`;
            const isSpeaking = speakingId === ttsKey;

            return (
              <article
                key={dua.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => toggleListen(ttsKey, `${title}. ${body}`, 'dua')}
                      title={isSpeaking ? ui.stopListening : ui.listenAloud}
                      aria-label={isSpeaking ? ui.stopListening : ui.listenAloud}
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white'
                      }`}
                    >
                      {isSpeaking ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                  </div>

                  <p className="text-base sm:text-[17px] leading-[2] text-[var(--text-primary)]">
                    {body}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <span className="text-xs text-[var(--text-muted)] break-words leading-snug">{refText}</span>

                  {/* Compact Side-by-Side Icon Row */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => void copyContent(dua.id, `${title}\n${body}\n— ${refText}`)}
                      title={ui.copyText}
                      aria-label={ui.copyText}
                      className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {copiedId === dua.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        queueStudioCardAndNavigate(
                          {
                            kicker: isAr ? 'مكانة الأم وبرّ الوالدين · دعاء للأم' : 'Status of Mothers & Filial Piety · Dua',
                            mainText: body,
                            source: refText,
                          },
                          navigate
                        )
                      }
                      title={ui.sendToStudio}
                      aria-label={ui.sendToStudio}
                      className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== LEVEL 2A: DEDICATED PILLAR INDEX ====================
  if (viewMode.kind === 'pillar') {
    const pillar = getMotherPillarById(viewMode.pillarId)!;
    const studies = getMotherStudiesByPillar(viewMode.pillarId);

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div>
          <button
            type="button"
            onClick={goToHub}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{ui.backToHub}</span>
          </button>
        </div>

        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <span>{isAr ? pillar.badgeLabelAr : tr(`p-b:${pillar.id}`, pillar.badgeLabelEn)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {studies.length} {ui.studiesUnit}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {isAr ? pillar.titleAr : tr(`p-t:${pillar.id}`, pillar.titleEn)}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {isAr ? pillar.descriptionAr : tr(`p-d:${pillar.id}`, pillar.descriptionEn)}
          </p>
        </header>

        <section className="space-y-3">
          {studies.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => goToStudy(st.id)}
              className="w-full text-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors group cursor-pointer"
            >
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono font-semibold tabular-nums">
                    {String(st.order).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {st.readMinutes} {ui.readMinUnit}
                  </span>
                </div>
                <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                  {isAr ? st.titleAr : tr(`s-t:${st.id}`, st.titleEn)}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                  {isAr ? st.subtitleAr : tr(`s-s:${st.id}`, st.subtitleEn)}
                </p>
              </div>
              <span className="text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0">
                {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </span>
            </button>
          ))}
        </section>
      </div>
    );
  }

  // ==================== LEVEL 1: MAIN HUB OF «مكانة الأم وبرّ الوالدين» ====================
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopOfflineSpeech();
              navigate({ view: 'encyclopedia', slug: 'woman' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
          >
            {isAr ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
            <span>
              {isAr
                ? 'من رحاب: مكانة المرأة في الإسلام'
                : 'Companion to: Status of Women in Islam'}
            </span>
          </button>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
            <Heart className="w-6 h-6" />
          </div>
          <div className="min-w-0 space-y-1.5">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {isAr
                ? `${MOTHER_PILLARS.length} محاور مستقلة · ${MOTHER_STUDIES.length} دراسة موثّقة · ${MOTHER_DUAS.length} دعاءً جامعاً`
                : `${MOTHER_PILLARS.length} Independent Pillars · ${MOTHER_STUDIES.length} Verified Studies · ${MOTHER_DUAS.length} Supplications`}
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
              {ui.pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {ui.pageSubtitle}
            </p>
          </div>
        </div>

        {/* Clean Hub Search Input */}
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5" />
          <input
            type="text"
            value={hubQuery}
            onChange={(e) => setHubQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full ps-10 pe-10 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
          />
          {hubQuery && (
            <button
              type="button"
              onClick={() => setHubQuery('')}
              className="absolute top-1/2 -translate-y-1/2 end-3 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Live Search Results OR 6 Independent Pillars Grid */}
      {hubSearchResults ? (
        <section className="space-y-4">
          {hubSearchResults.matchedStudies.length === 0 &&
          hubSearchResults.matchedDuas.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
              {ui.noResults}
            </div>
          ) : (
            <div className="space-y-3">
              {hubSearchResults.matchedStudies.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => goToStudy(st.id)}
                  className="w-full text-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {isAr ? st.titleAr : tr(`s-t:${st.id}`, st.titleEn)}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)] break-words leading-snug">
                      {isAr ? st.subtitleAr : tr(`s-s:${st.id}`, st.subtitleEn)}
                    </p>
                  </div>
                  {isAr ? (
                    <ChevronLeft className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>
              ))}

              {hubSearchResults.matchedDuas.map((dua) => (
                <button
                  key={dua.id}
                  type="button"
                  onClick={() => goToPillar('mother-duas')}
                  className="w-full text-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {isAr ? dua.titleAr : dua.titleEn}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)] break-words leading-snug">
                      {isAr ? dua.textAr : dua.textEn}
                    </p>
                  </div>
                  {isAr ? (
                    <ChevronLeft className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="space-y-4">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {ui.pillarsHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOTHER_PILLARS.map((pillar) => {
              const count =
                pillar.id === 'mother-duas'
                  ? MOTHER_DUAS.length
                  : getMotherStudiesByPillar(pillar.id).length;
              const unit = pillar.id === 'mother-duas' ? ui.duasUnit : ui.studiesUnit;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => goToPillar(pillar.id)}
                  className="text-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-6 flex flex-col justify-between gap-4 transition-colors group cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span>
                        {isAr ? pillar.badgeLabelAr : tr(`p-b:${pillar.id}`, pillar.badgeLabelEn)}
                      </span>
                      <span className="tabular-nums font-medium">
                        {count} {unit}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                      {isAr ? pillar.titleAr : tr(`p-t:${pillar.id}`, pillar.titleEn)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isAr ? pillar.descriptionAr : tr(`p-d:${pillar.id}`, pillar.descriptionEn)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold text-[var(--accent-primary)]">
                    <span>{ui.openPillar}</span>
                    {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
