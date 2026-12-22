import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Check,
  Copy,
  HeartHandshake,
  Home,
  Palette,
  Play,
  Search,
  ShieldCheck,
  Feather,
  Users,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ENCYCLOPEDIAS } from '../../data/encyclopedias';
import type {
  HumanSuiteChapter,
  WomanPioneerProfile,
} from '../../data/familyManhoodSuiteData';
import {
  getHumanSuiteChaptersBySlug,
  WOMAN_PIONEER_PROFILES,
} from '../../data/womanYouthRelationsSuiteData';
import { HUMAN_SUITE_UI_9, type HumanSuiteSlug } from '../../data/humanSuiteUi9';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  getOfflineSpeechSnapshot,
  speakStructuredSegments,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { WomanStatusManifestoSection } from './WomanStatusManifestoSection';
import { WOMAN_STATUS_MANIFESTO_CHAPTERS } from '../../data/womanStatusManifestoData';

type WorkspaceView =
  | { kind: 'hub' }
  | { kind: 'branch'; branchId: string }
  | { kind: 'chapter'; chapter: HumanSuiteChapter };

interface HumanSocialSuiteWorkspaceProps {
  slug: HumanSuiteSlug;
  initialBranchId?: string;
}

function resolveView(
  slug: HumanSuiteSlug,
  chapters: HumanSuiteChapter[],
  validBranchIds: string[],
  branchOrChapterId?: string
): WorkspaceView {
  if (!branchOrChapterId || branchOrChapterId === 'all' || branchOrChapterId === 'hub') {
    return { kind: 'hub' };
  }
  const exactChapter = chapters.find((c) => c.id === branchOrChapterId);
  if (exactChapter) return { kind: 'chapter', chapter: exactChapter };

  if (validBranchIds.includes(branchOrChapterId)) {
    return { kind: 'branch', branchId: branchOrChapterId };
  }

  // Fallback partial match for voice/Rafiqi shortcuts
  const byBranchPrefix = chapters.find((c) => c.branchId === branchOrChapterId);
  if (byBranchPrefix) return { kind: 'branch', branchId: byBranchPrefix.branchId };

  void slug;
  return { kind: 'hub' };
}

const PioneerProfileCard: React.FC<{
  profile: WomanPioneerProfile;
  speechSnap: OfflineSpeechSnapshot;
}> = ({ profile, speechSnap }) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const ui = HUMAN_SUITE_UI_9[locale] || HUMAN_SUITE_UI_9.en;
  const needsLiveTr = locale !== 'ar' && locale !== 'en';

  const baseFields = useMemo(
    () => [
      isAr ? profile.nameAr : profile.nameEn,
      isAr ? profile.titleAr : profile.titleEn,
      isAr ? profile.eraAr : profile.eraEn,
      isAr ? profile.summaryAr : profile.summaryEn,
      isAr ? profile.impactAr : profile.impactEn,
      isAr ? profile.sourceAr : profile.sourceEn,
    ],
    [isAr, profile]
  );

  const tr = useLiveTranslatedBatch(baseFields, locale, !needsLiveTr);
  const name = tr[0] || baseFields[0];
  const title = tr[1] || baseFields[1];
  const era = tr[2] || baseFields[2];
  const summary = tr[3] || baseFields[3];
  const impact = tr[4] || baseFields[4];
  const source = tr[5] || baseFields[5];

  const speechId = `pioneer_${profile.id}::${locale}`;
  const isSpeaking = speechSnap.speakingId === speechId;

  return (
    <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3 flex flex-col justify-between">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[var(--accent-secondary)]">{era}</div>
            <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
              {name}
            </h4>
            <p className="text-xs font-medium text-[var(--text-muted)]">{title}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              toggleSpeakArabicOffline(
                speechId,
                `${name}. ${title}. ${summary} ${impact}`,
                { lang: locale, voiceStyle: 'scholar' }
              )
            }
            aria-label={isSpeaking ? ui.stopAudio : ui.listenChapter}
            className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
              isSpeaking
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-90'
            }`}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{summary}</p>
        <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1">
          <div className="text-xs font-bold text-[var(--text-primary)]">
            {ui.pioneerImpactLabel}
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {impact}
          </p>
        </div>
      </div>

      <p className="text-[11px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-hairline)]">
        {source}
      </p>
    </article>
  );
};

const HumanChapterReader: React.FC<{
  chapter: HumanSuiteChapter;
  branchTitle: string;
  allChapters: HumanSuiteChapter[];
  speechSnap: OfflineSpeechSnapshot;
  onOpenChapter: (chap: HumanSuiteChapter) => void;
}> = ({ chapter, branchTitle, allChapters, speechSnap, onOpenChapter }) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = HUMAN_SUITE_UI_9[locale] || HUMAN_SUITE_UI_9.en;
  const needsLiveTr = locale !== 'ar' && locale !== 'en';
  const PrevArrow = isAr ? ArrowRight : ArrowLeft;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  const [copied, setCopied] = useState(false);

  const fields = useMemo(() => {
    const out: string[] = [
      isAr ? chapter.kickerAr : chapter.kickerEn,
      isAr ? chapter.titleAr : chapter.titleEn,
      isAr ? chapter.subtitleAr : chapter.subtitleEn,
      isAr ? chapter.hadith.textAr : chapter.hadith.textEn,
      isAr ? chapter.hadith.sourceAr : chapter.hadith.sourceEn,
      isAr ? chapter.hadith.gradeAr : chapter.hadith.gradeEn,
      isAr ? chapter.scenario.situationAr : chapter.scenario.situationEn,
      isAr ? chapter.scenario.wisePathAr : chapter.scenario.wisePathEn,
      isAr ? chapter.scenario.reflectQuestionAr : chapter.scenario.reflectQuestionEn,
    ];
    chapter.verses.forEach((v) => {
      out.push(isAr ? v.surahNameAr : v.surahNameEn);
      out.push(v.translationEn);
    });
    chapter.scholarlySections.forEach((s) => {
      out.push(isAr ? s.headingAr : s.headingEn);
      out.push(isAr ? s.bodyAr : s.bodyEn);
    });
    chapter.humanScienceInsights.forEach((s) => {
      out.push(isAr ? s.headingAr : s.headingEn);
      out.push(isAr ? s.bodyAr : s.bodyEn);
    });
    (isAr ? chapter.sourcesAr : chapter.sourcesEn).forEach((src) => out.push(src));
    return out;
  }, [isAr, chapter]);

  const tr = useLiveTranslatedBatch(fields, locale, !needsLiveTr);
  let idx = 0;
  const kicker = tr[idx++] || fields[0];
  const title = tr[idx++] || fields[1];
  const subtitle = tr[idx++] || fields[2];
  const hadithText = tr[idx++] || fields[3];
  const hadithSource = tr[idx++] || fields[4];
  const hadithGrade = tr[idx++] || fields[5];
  const scenarioSituation = tr[idx++] || fields[6];
  const scenarioWisePath = tr[idx++] || fields[7];
  const scenarioReflect = tr[idx++] || fields[8];

  const localizedVerses = chapter.verses.map((v) => {
    const surahLabel = tr[idx++] || (isAr ? v.surahNameAr : v.surahNameEn);
    const meaning = tr[idx++] || v.translationEn;
    return { ...v, surahLabel, meaning };
  });
  const scholarlySections = chapter.scholarlySections.map((s) => ({
    heading: tr[idx++] || (isAr ? s.headingAr : s.headingEn),
    body: tr[idx++] || (isAr ? s.bodyAr : s.bodyEn),
  }));
  const humanScienceInsights = chapter.humanScienceInsights.map((s) => ({
    heading: tr[idx++] || (isAr ? s.headingAr : s.headingEn),
    body: tr[idx++] || (isAr ? s.bodyAr : s.bodyEn),
  }));
  const sources = chapter.sourcesAr.map((_, sIdx) => {
    const raw = tr[idx++] || (isAr ? chapter.sourcesAr[sIdx] : chapter.sourcesEn[sIdx]);
    return raw;
  });

  const chapterSpeechId = `human_chap_${chapter.id}::${locale}`;
  const isSpeaking = speechSnap.speakingId === chapterSpeechId;

  const handleToggleFullChapterAudio = () => {
    if (isSpeaking) {
      stopOfflineSpeech();
      return;
    }
    const segments: SpeechSegment[] = [
      { kind: 'tts', text: `${title}. ${subtitle}`, lang: locale, style: 'scholar' },
    ];
    for (const v of localizedVerses) {
      segments.push({
        kind: 'quran',
        ref: { surah: v.surah, fromAyah: v.ayah, toAyah: v.endAyah },
      });
      if (!isAr && v.meaning) {
        segments.push({ kind: 'tts', text: v.meaning, lang: locale, style: 'scholar' });
      }
    }
    segments.push({
      kind: 'tts',
      text: `${ui.layerHadith}. ${hadithText}. ${hadithSource}.`,
      lang: locale,
      style: 'hadith',
    });
    for (const sec of scholarlySections) {
      segments.push({
        kind: 'tts',
        text: `${sec.heading}. ${sec.body}`,
        lang: locale,
        style: 'scholar',
      });
    }
    for (const sec of humanScienceInsights) {
      segments.push({
        kind: 'tts',
        text: `${sec.heading}. ${sec.body}`,
        lang: locale,
        style: 'scholar',
      });
    }
    segments.push({
      kind: 'tts',
      text: `${ui.scenarioSituation}. ${scenarioSituation}. ${ui.scenarioWisePath}. ${scenarioWisePath}. ${ui.scenarioReflect}. ${scenarioReflect}`,
      lang: locale,
      style: 'scholar',
    });
    speakStructuredSegments(chapterSpeechId, segments, { toggleIfSame: true });
  };

  const handleCopy = () => {
    const summaryText = `${title}\n\n${subtitle}\n\n${hadithText} — ${hadithSource}\n\n${scholarlySections
      .map((s) => `${s.heading}: ${s.body}`)
      .join('\n\n')}`;
    void navigator.clipboard?.writeText(summaryText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const chapterIndex = allChapters.findIndex((c) => c.id === chapter.id);
  const prevChap = chapterIndex > 0 ? allChapters[chapterIndex - 1] : null;
  const nextChap =
    chapterIndex >= 0 && chapterIndex < allChapters.length - 1
      ? allChapters[chapterIndex + 1]
      : null;

  return (
    <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-8">
      {/* Editorial Chapter Header */}
      <header className="space-y-4 pb-6 border-b border-[var(--border-hairline)]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
          <span>{branchTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{kicker}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {formatDigits(chapter.readMinutes, isAr)} {ui.readMinUnit}
          </span>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug max-w-3xl [text-wrap:balance]">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
          {subtitle}
        </p>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleToggleFullChapterAudio}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
              isSpeaking
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95'
            }`}
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            <span>{isSpeaking ? ui.stopAudio : ui.listenChapter}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>{copied ? ui.copied : ui.copySummary}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: title,
                  mainText: isAr ? `«${hadithText}»` : `"${hadithText}"`,
                  source: hadithSource,
                  isQuranText: false,
                },
                navigate
              )
            }
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Palette className="w-4 h-4" />
            <span>{ui.designCard}</span>
          </button>
        </div>
      </header>

      {/* LAYER 1: QURANIC SCRIPTURE (Strictly separated in archival Petrol sanctuary) */}
      <section className="space-y-3">
        <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
          {ui.layerScripture}
        </h3>
        <div className="space-y-3">
          {localizedVerses.map((v, vIdx) => (
            <div
              key={`${v.surah}_${v.ayah}_${vIdx}`}
              className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--zahed-gold)]">
                <span className="font-bold">
                  {v.surahLabel} · {formatDigits(v.ayah, isAr)}
                  {v.endAyah ? `–${formatDigits(v.endAyah, isAr)}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    toggleSpeakArabicOffline(
                      `human_verse_${chapter.id}_${v.surah}_${v.ayah}`,
                      v.textAr,
                      {
                        quranRef: { surah: v.surah, fromAyah: v.ayah, toAyah: v.endAyah },
                      }
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
                  <span>{ui.reciteVerse}</span>
                </button>
              </div>
              <p
                dir="rtl"
                className="font-quran text-2xl sm:text-3xl leading-[2.2] text-center text-[var(--zahed-ivory)]"
              >
                ﴿{v.textAr}﴾
              </p>
              {!isAr && v.meaning && (
                <p className="text-sm text-[var(--zahed-ivory)]/85 text-center max-w-2xl mx-auto leading-relaxed">
                  {v.meaning}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* LAYER 2: AUTHENTIC PROPHETIC GUIDANCE */}
      <section className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)]">
        <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
          {ui.layerHadith}
        </h3>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
          <p className="font-editorial text-lg sm:text-xl leading-[2] text-[var(--text-primary)]">
            {isAr ? `«${hadithText}»` : `"${hadithText}"`}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
            <span>{hadithSource}</span>
            <span aria-hidden="true">·</span>
            <span>{hadithGrade}</span>
          </div>
        </div>
      </section>

      {/* LAYER 3: BALANCED AZHARI & SCHOLARLY FRAMEWORK */}
      <section className="space-y-4 pt-2 border-t border-[var(--border-hairline)]">
        <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
          {ui.layerScholarly}
        </h3>
        <div className="space-y-5 max-w-3xl">
          {scholarlySections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-1.5">
              <h4 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {sec.heading}
              </h4>
              <p className="text-sm sm:text-base leading-[1.95] text-[var(--text-secondary)]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* LAYER 4: EDUCATIONAL & MODERN PSYCHOLOGICAL PERSPECTIVE */}
      <section className="space-y-4 pt-2 border-t border-[var(--border-hairline)]">
        <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
          {ui.layerHumanScience}
        </h3>
        <div className="space-y-4 max-w-3xl">
          {humanScienceInsights.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-1.5">
              <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                {sec.heading}
              </h4>
              <p className="text-sm sm:text-base leading-[1.95] text-[var(--text-secondary)]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* LAYER 5: REALISTIC LIFE SCENARIO & REFLECTION */}
      <section className="space-y-4 pt-2 border-t border-[var(--border-hairline)]">
        <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
          {ui.layerScenario}
        </h3>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-4 max-w-3xl">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--text-muted)]">
              {ui.scenarioSituation}
            </div>
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
              {scenarioSituation}
            </p>
          </div>
          <div className="space-y-1 pt-3 border-t border-[var(--border-hairline)]">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {ui.scenarioWisePath}
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {scenarioWisePath}
            </p>
          </div>
          <div className="space-y-1 pt-3 border-t border-[var(--border-hairline)]">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">
              {ui.scenarioReflect}
            </div>
            <p className="font-editorial text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
              {scenarioReflect}
            </p>
          </div>
        </div>
      </section>

      {/* SPECIAL WOMAN PIONEER PROFILES WHEN VIEWING PIONEERS CHAPTER */}
      {chapter.id === 'woman-pioneers-chapter' && (
        <section className="space-y-4 pt-4 border-t border-[var(--border-hairline)]">
          <div className="space-y-1">
            <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {ui.pioneersHeading}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {ui.pioneersSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WOMAN_PIONEER_PROFILES.map((p) => (
              <PioneerProfileCard key={p.id} profile={p} speechSnap={speechSnap} />
            ))}
          </div>
        </section>
      )}

      {/* VERIFIED SOURCES FOOTER */}
      <footer className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
          <BookOpenCheck className="w-4 h-4" />
          <span>{ui.sourcesHeading}</span>
        </div>
        <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-muted)]">
          {sources.map((src, sIdx) => (
            <li key={sIdx}>• {src}</li>
          ))}
        </ul>
      </footer>

      {/* PREV / NEXT CHAPTER NAVIGATION */}
      {(prevChap || nextChap) && (
        <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
          {prevChap ? (
            <button
              type="button"
              onClick={() => onOpenChapter(prevChap)}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
            >
              <PrevArrow className="w-4 h-4 shrink-0" />
              <span>{ui.prevChapter}</span>
            </button>
          ) : (
            <span />
          )}

          {nextChap && (
            <button
              type="button"
              onClick={() => onOpenChapter(nextChap)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{ui.nextChapter}</span>
              <NextArrow className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      )}
    </article>
  );
};

export const HumanSocialSuiteWorkspace: React.FC<HumanSocialSuiteWorkspaceProps> = ({
  slug,
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = HUMAN_SUITE_UI_9[locale] || HUMAN_SUITE_UI_9.en;
  const hubCopy = ui.hubTitles[slug];
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const encMeta = useMemo(
    () => ENCYCLOPEDIAS.find((e) => e.id === slug),
    [slug]
  );
  const chapters = useMemo(() => getHumanSuiteChaptersBySlug(slug), [slug]);
  const branches = useMemo(() => encMeta?.branches || [], [encMeta]);
  const validBranchIds = useMemo(() => branches.map((b) => b.id), [branches]);

  const [view, setView] = useState<WorkspaceView>(() =>
    resolveView(slug, chapters, validBranchIds, initialBranchId)
  );
  const [selectedManifestoId, setSelectedManifestoId] = useState<string | undefined>(() =>
    slug === 'woman' &&
    initialBranchId &&
    WOMAN_STATUS_MANIFESTO_CHAPTERS.some((c) => c.id === initialBranchId)
      ? initialBranchId
      : undefined
  );
  const [isManifestoOpen, setIsManifestoOpen] = useState<boolean>(() =>
    Boolean(
      slug === 'woman' &&
        initialBranchId &&
        WOMAN_STATUS_MANIFESTO_CHAPTERS.some((c) => c.id === initialBranchId)
    )
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() =>
    getOfflineSpeechSnapshot()
  );

  useEffect(() => subscribeOfflineSpeech(setSpeechSnap), []);
  useEffect(() => () => stopOfflineSpeech(), []);

  useEffect(() => {
    setView(resolveView(slug, chapters, validBranchIds, initialBranchId));
    if (
      slug === 'woman' &&
      initialBranchId &&
      WOMAN_STATUS_MANIFESTO_CHAPTERS.some((c) => c.id === initialBranchId)
    ) {
      setSelectedManifestoId(initialBranchId);
    } else {
      setSelectedManifestoId(undefined);
    }
    stopOfflineSpeech();
  }, [slug, chapters, validBranchIds, initialBranchId]);

  const needsLiveTr = locale !== 'ar' && locale !== 'en';

  // Batch-translate branch titles, summaries, focus topics, and special charter notice
  const branchTextSource = useMemo(() => {
    const out: string[] = [];
    branches.forEach((b) => {
      out.push(isAr ? b.title.ar : b.title.en);
      out.push(isAr ? b.summary.ar : b.summary.en);
      out.push((isAr ? b.focusTopics.ar : b.focusTopics.en).join(' · '));
    });
    if (encMeta?.specialNotice) {
      out.push(isAr ? encMeta.specialNotice.title.ar : encMeta.specialNotice.title.en);
      out.push(isAr ? encMeta.specialNotice.body.ar : encMeta.specialNotice.body.en);
    }
    return out;
  }, [branches, encMeta, isAr]);

  const branchTextTr = useLiveTranslatedBatch(branchTextSource, locale, !needsLiveTr);

  const chapterPreviewSource = useMemo(
    () =>
      chapters.flatMap((c) => [
        isAr ? c.kickerAr : c.kickerEn,
        isAr ? c.titleAr : c.titleEn,
        isAr ? c.subtitleAr : c.subtitleEn,
      ]),
    [chapters, isAr]
  );
  const chapterPreviewTr = useLiveTranslatedBatch(
    chapterPreviewSource,
    locale,
    !needsLiveTr
  );

  const getLocalizedBranch = (bIdx: number) => ({
    title: branchTextTr[bIdx * 3] || branchTextSource[bIdx * 3] || '',
    summary: branchTextTr[bIdx * 3 + 1] || branchTextSource[bIdx * 3 + 1] || '',
    topics: branchTextTr[bIdx * 3 + 2] || branchTextSource[bIdx * 3 + 2] || '',
  });

  const charterTitle = encMeta?.specialNotice
    ? branchTextTr[branches.length * 3] || branchTextSource[branches.length * 3]
    : '';
  const charterBody = encMeta?.specialNotice
    ? branchTextTr[branches.length * 3 + 1] || branchTextSource[branches.length * 3 + 1]
    : '';

  const openRoute = (nextBranchOrChapterId?: string) => {
    stopOfflineSpeech();
    setView(resolveView(slug, chapters, validBranchIds, nextBranchOrChapterId));
    navigate({
      view: 'encyclopedia',
      slug,
      branchId: nextBranchOrChapterId,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const normalizedQuery = normalizeArabicText(searchQuery.trim());
  const lowerQuery = searchQuery.trim().toLowerCase();
  const searchResults = useMemo(() => {
    if (!normalizedQuery && !lowerQuery) return [];
    return chapters.filter((c) => {
      const arHay = normalizeArabicText(
        `${c.titleAr} ${c.subtitleAr} ${c.kickerAr} ${c.keywords.join(' ')} ${c.scholarlySections.map((s) => s.bodyAr).join(' ')}`
      );
      const enHay = `${c.titleEn} ${c.subtitleEn} ${c.kickerEn} ${c.keywords.join(' ')}`.toLowerCase();
      return (
        (normalizedQuery.length > 0 && arHay.includes(normalizedQuery)) ||
        (lowerQuery.length > 0 && enHay.includes(lowerQuery))
      );
    });
  }, [chapters, normalizedQuery, lowerQuery]);

  const manifestoSearchResults = useMemo(() => {
    if (slug !== 'woman' || (!normalizedQuery && !lowerQuery)) return [];
    return WOMAN_STATUS_MANIFESTO_CHAPTERS.filter((ch) => {
      const arHay = normalizeArabicText(
        `${ch.titleAr} ${ch.subtitleAr} ${ch.kickerAr} ${ch.pullQuoteAr} ${ch.paragraphsAr.join(' ')} ${ch.keywords.join(' ')}`
      );
      const enHay =
        `${ch.titleEn} ${ch.subtitleEn} ${ch.kickerEn} ${ch.pullQuoteEn} ${ch.paragraphsEn.join(' ')} ${ch.keywords.join(' ')}`.toLowerCase();
      return (
        (normalizedQuery.length > 0 && arHay.includes(normalizedQuery)) ||
        (lowerQuery.length > 0 && enHay.includes(lowerQuery))
      );
    });
  }, [slug, normalizedQuery, lowerQuery]);

  // =========================================================================
  // LEVEL 1: GATEWAY HUB
  // =========================================================================
  if (view.kind === 'hub') {
    const hideHubSiblings = slug === 'woman' && isManifestoOpen;

    return (
      <div className="space-y-6">
        {/* For «مكانة المرأة في الإسلام», jump straight into content without a bulky preamble/search block */}
        {slug !== 'woman' && (
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[var(--zahed-gold)]">{hubCopy.kicker}</p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug max-w-3xl [text-wrap:balance]">
                {hubCopy.title}
              </h2>
              <p className="text-sm sm:text-base text-[var(--zahed-ivory)]/85 max-w-2xl leading-relaxed">
                {hubCopy.subtitle}
              </p>
            </div>

            {/* Search bar across all chapters in this encyclopedia */}
            <div className="relative max-w-lg pt-1">
              <Search
                className="w-4 h-4 text-[var(--zahed-ivory)]/60 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full min-h-[44px] ps-10 pe-4 py-2 rounded-xl border border-white/20 bg-white/10 text-sm text-[var(--zahed-ivory)] placeholder:text-[var(--zahed-ivory)]/60 focus:outline-none focus:border-[var(--zahed-gold)]"
              />
            </div>
          </section>
        )}

        {/* Search Results Mode */}
        {searchQuery.trim().length > 0 ? (
          <section className="space-y-3">
            {searchResults.length === 0 && manifestoSearchResults.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center space-y-3">
                <p className="text-sm text-[var(--text-secondary)]">{ui.searchEmpty}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold cursor-pointer"
                >
                  {ui.clearSearch}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {manifestoSearchResults.map((mChap) => (
                  <button
                    key={mChap.id}
                    type="button"
                    onClick={() => {
                      stopOfflineSpeech();
                      setSearchQuery('');
                      setSelectedManifestoId(mChap.id);
                      window.setTimeout(() => {
                        const el = document.getElementById('woman-manifesto-reader');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 80);
                    }}
                    className="text-start rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                        {formatDigits(mChap.indexNum, isAr)} · {isAr ? mChap.kickerAr : mChap.kickerEn}
                      </div>
                      <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                        {isAr ? mChap.titleAr : mChap.titleEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {isAr ? mChap.subtitleAr : mChap.subtitleEn}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span>{ui.readChapter}</span>
                      <ForwardArrow className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
                {searchResults.map((chap) => {
                  const cIdx = chapters.findIndex((x) => x.id === chap.id);
                  const kicker = chapterPreviewTr[cIdx * 3] || (isAr ? chap.kickerAr : chap.kickerEn);
                  const title = chapterPreviewTr[cIdx * 3 + 1] || (isAr ? chap.titleAr : chap.titleEn);
                  const subtitle =
                    chapterPreviewTr[cIdx * 3 + 2] || (isAr ? chap.subtitleAr : chap.subtitleEn);
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => openRoute(chap.id)}
                      className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                          {kicker} · {formatDigits(chap.readMinutes, isAr)} {ui.readMinUnit}
                        </div>
                        <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                          {title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          {subtitle}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        <span>{ui.readChapter}</span>
                        <ForwardArrow className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Ethics / Safety / Qiwamah Charter Banner (skipped on Woman hub to enter straight into content) */}
            {encMeta?.specialNotice && slug !== 'woman' && (
              <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {ui.charterHeading} · {charterTitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {charterBody}
                  </p>
                </div>
              </section>
            )}

            {/* Foundational 8-Chapter Treatise for «مكانة المرأة في الإسلام» */}
            {slug === 'woman' && (
              <WomanStatusManifestoSection
                speechSnap={speechSnap}
                initialChapterId={selectedManifestoId}
                onActiveChapterChange={(open) => {
                  setIsManifestoOpen(open);
                  if (!open) setSelectedManifestoId(undefined);
                }}
              />
            )}

            {/* Branch Gateway Cards */}
            {!hideHubSiblings && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {branches.map((branch, bIdx) => {
                  const loc = getLocalizedBranch(bIdx);
                  const branchChapters = chapters.filter((c) => c.branchId === branch.id);
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => openRoute(branch.id)}
                      className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 sm:p-6 transition-colors cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
                          <span className="tabular-nums">
                            {formatDigits(bIdx + 1, isAr)}. {formatDigits(branchChapters.length, isAr)}{' '}
                            {ui.chaptersUnit}
                          </span>
                          <BookOpen className="w-4 h-4 shrink-0" />
                        </div>
                        <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)] leading-snug">
                          {loc.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {loc.summary}
                        </p>
                        {loc.topics && (
                          <p className="text-xs text-[var(--text-muted)] pt-1">{loc.topics}</p>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        <span>{ui.exploreBranch}</span>
                        <ForwardArrow className="w-4 h-4" />
                      </span>
                    </button>
                  );
                })}
              </section>
            )}

            {/* Family Special Interactive Tool Link: Weekly Quranic Family Challenge */}
            {slug === 'family' && (
              <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                    <Users className="w-4 h-4" />
                    <span>{ui.familyChallengeTitle}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {ui.familyChallengeDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'family_challenge' })}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 text-xs sm:text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span>{ui.familyChallengeCta}</span>
                  <ForwardArrow className="w-4 h-4" />
                </button>
              </section>
            )}

            {/* Woman's Encyclopedia Special Highlight: Verified Pioneer Profiles */}
            {slug === 'woman' && (
              <section className="space-y-4 pt-2">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                    <Feather className="w-4 h-4" />
                    <span>{ui.pioneersHeading}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{ui.pioneersSubtitle}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {WOMAN_PIONEER_PROFILES.map((p) => (
                    <PioneerProfileCard key={p.id} profile={p} speechSnap={speechSnap} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2: BRANCH CHAPTER INDEX
  // =========================================================================
  if (view.kind === 'branch') {
    const bIdx = Math.max(
      0,
      branches.findIndex((b) => b.id === view.branchId)
    );
    const locBranch = getLocalizedBranch(bIdx);
    const branchChapters = chapters.filter((c) => c.branchId === view.branchId);

    return (
      <div className="space-y-5">
        {/* Clean Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => openRoute(undefined)}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.backToHub}</span>
          </button>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="font-bold text-[var(--text-primary)]">{locBranch.title}</span>
        </nav>

        {/* Branch Header */}
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-6 space-y-2">
          <div className="text-xs font-bold text-[var(--zahed-gold)]">
            {hubCopy.title} · {formatDigits(branchChapters.length, isAr)} {ui.chaptersUnit}
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
            {locBranch.title}
          </h2>
          <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-2xl leading-relaxed">
            {locBranch.summary}
          </p>
          {locBranch.topics && (
            <p className="text-xs text-[var(--zahed-gold)]/90 pt-1">{locBranch.topics}</p>
          )}
        </section>

        {/* Branch Chapters List */}
        <div className="space-y-4">
          {branchChapters.map((chap) => {
            const cIdx = chapters.findIndex((x) => x.id === chap.id);
            const kicker = chapterPreviewTr[cIdx * 3] || (isAr ? chap.kickerAr : chap.kickerEn);
            const title = chapterPreviewTr[cIdx * 3 + 1] || (isAr ? chap.titleAr : chap.titleEn);
            const subtitle =
              chapterPreviewTr[cIdx * 3 + 2] || (isAr ? chap.subtitleAr : chap.subtitleEn);
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => openRoute(chap.id)}
                className="w-full text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 sm:p-6 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                    {kicker} · {formatDigits(chap.readMinutes, isAr)} {ui.readMinUnit}
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)] leading-snug">
                    {title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{subtitle}</p>
                </div>
                <span className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                  <span>{ui.readChapter}</span>
                  <ForwardArrow className="w-4 h-4" />
                </span>
              </button>
            );
          })}
        </div>

        {/* If opening woman-pioneers branch directly, display the 6 pioneer cards below */}
        {slug === 'woman' && view.branchId === 'woman-pioneers' && (
          <section className="space-y-4 pt-2">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <HeartHandshake className="w-4 h-4" />
                <span>{ui.pioneersHeading}</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{ui.pioneersSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {WOMAN_PIONEER_PROFILES.map((p) => (
                <PioneerProfileCard key={p.id} profile={p} speechSnap={speechSnap} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3: DEEP CHAPTER READER
  // =========================================================================
  const chap = view.chapter;
  const parentBranchIdx = Math.max(
    0,
    branches.findIndex((b) => b.id === chap.branchId)
  );
  const parentBranchLoc = getLocalizedBranch(parentBranchIdx);

  return (
    <div className="space-y-5">
      <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        <button
          type="button"
          onClick={() => openRoute(undefined)}
          className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span>{hubCopy.title}</span>
        </button>
        <span className="text-[var(--text-muted)]">/</span>
        <button
          type="button"
          onClick={() => openRoute(chap.branchId)}
          className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{parentBranchLoc.title}</span>
        </button>
      </nav>

      <HumanChapterReader
        chapter={chap}
        branchTitle={parentBranchLoc.title}
        allChapters={chapters}
        speechSnap={speechSnap}
        onOpenChapter={(next) => openRoute(next.id)}
      />
    </div>
  );
};
