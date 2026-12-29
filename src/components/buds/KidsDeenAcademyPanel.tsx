import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  HeartHandshake,
  Palette,
  RotateCcw,
  Search,
  ShieldCheck,
  Star,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  BUDS_ACADEMY_UI_9,
  KIDS_HADITH_MISSIONS,
  KIDS_HERO_MANNERS,
  KIDS_HERO_MEDALS,
  KIDS_IMAN_PILLARS,
  KIDS_ISLAM_PILLARS,
  KIDS_PRAYER_STEPS,
  KIDS_WUDU_STEPS,
  type KidsMedalId,
} from '../../data/budsDeenAcademyData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { BudsHeroCertificateModal } from './BudsHeroCertificateModal';

const STEPS_STORAGE_KEY = 'zahed_kids_academy_steps_v1';
const MISSIONS_STORAGE_KEY = 'zahed_kids_hadith_missions_v1';
const PAGE_SIZE = 6;

export type BudsAcademySectionId = 'foundations' | 'missions' | 'manners';
type FoundationSubTab = 'islam' | 'iman' | 'wudu' | 'prayer';

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveStringArray(key: string, list: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

interface KidsDeenAcademyPanelProps {
  initialSection?: BudsAcademySectionId;
  onEarnStars?: (delta: number) => void;
  onOpenAdabQuiz?: () => void;
}

export const KidsDeenAcademyPanel: React.FC<KidsDeenAcademyPanelProps> = ({
  initialSection = 'foundations',
  onEarnStars,
  onOpenAdabQuiz,
}) => {
  const { locale } = useApp();
  const isAr = locale === 'ar';
  const ui = BUDS_ACADEMY_UI_9[locale] ?? BUDS_ACADEMY_UI_9.ar;

  const [section, setSection] = useState<BudsAcademySectionId>(initialSection);
  const [foundationTab, setFoundationTab] = useState<FoundationSubTab>('islam');
  const [selectedMedal, setSelectedMedal] = useState<KidsMedalId | 'all'>('all');
  const [missionQuery, setMissionQuery] = useState('');
  const [missionPage, setMissionPage] = useState(1);
  const [mannersPage, setMannersPage] = useState(1);
  const [certModalOpen, setCertModalOpen] = useState(false);

  const [doneSteps, setDoneSteps] = useState<string[]>(() => loadStringArray(STEPS_STORAGE_KEY));
  const [doneMissions, setDoneMissions] = useState<string[]>(() =>
    loadStringArray(MISSIONS_STORAGE_KEY)
  );

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  const needsLiveTranslation = locale !== 'ar' && locale !== 'en';

  // Filtered missions
  const filteredMissions = useMemo(() => {
    const q = normalizeArabicText(missionQuery.trim());
    return KIDS_HADITH_MISSIONS.filter((m) => {
      if (selectedMedal !== 'all' && m.medalId !== selectedMedal) return false;
      if (!q) return true;
      const hay = normalizeArabicText(
        `${m.arabicText} ${m.englishText} ${m.simpleMeaningAr} ${m.simpleMeaningEn} ${m.dailyMissionAr} ${m.dailyMissionEn} ${m.keywords.join(' ')}`
      );
      return hay.includes(q);
    });
  }, [selectedMedal, missionQuery]);

  const totalMissionPages = Math.max(1, Math.ceil(filteredMissions.length / PAGE_SIZE));
  const safeMissionPage = Math.min(missionPage, totalMissionPages);
  const visibleMissions = useMemo(() => {
    const start = (safeMissionPage - 1) * PAGE_SIZE;
    return filteredMissions.slice(start, start + PAGE_SIZE);
  }, [filteredMissions, safeMissionPage]);

  const totalMannersPages = Math.max(1, Math.ceil(KIDS_HERO_MANNERS.length / PAGE_SIZE));
  const safeMannersPage = Math.min(mannersPage, totalMannersPages);
  const visibleManners = useMemo(() => {
    const start = (safeMannersPage - 1) * PAGE_SIZE;
    return KIDS_HERO_MANNERS.slice(start, start + PAGE_SIZE);
  }, [safeMannersPage]);

  // Live translation batch for non-ar/en locales (only visible items to stay snappy)
  const textsToTranslate = useMemo(() => {
    if (!needsLiveTranslation) return [];
    const out: string[] = [];
    if (section === 'foundations') {
      if (foundationTab === 'islam' || foundationTab === 'iman') {
        const list = foundationTab === 'islam' ? KIDS_ISLAM_PILLARS : KIDS_IMAN_PILLARS;
        for (const p of list) {
          out.push(p.meaningEn, p.dailyPracticeEn, p.verseEn);
        }
      } else {
        const steps = foundationTab === 'wudu' ? KIDS_WUDU_STEPS : KIDS_PRAYER_STEPS;
        for (const s of steps) {
          out.push(s.actionEn);
          if (s.dhikrEn) out.push(s.dhikrEn);
          if (s.countHintEn) out.push(s.countHintEn);
        }
      }
    } else if (section === 'missions') {
      for (const m of KIDS_HERO_MEDALS) out.push(m.subtitleEn);
      for (const h of visibleMissions) {
        out.push(h.englishText, h.simpleMeaningEn, h.dailyMissionEn, h.sourceEn);
      }
    } else {
      for (const card of visibleManners) {
        out.push(card.goldenRuleEn, card.evidenceEn, ...card.stepsEn);
      }
    }
    return out;
  }, [needsLiveTranslation, section, foundationTab, visibleMissions, visibleManners]);

  const translatedArr = useLiveTranslatedBatch(textsToTranslate, locale, !needsLiveTranslation);
  const translatedMap = useMemo(() => {
    const map = new Map<string, string>();
    textsToTranslate.forEach((orig, idx) => {
      const tr = translatedArr[idx];
      if (tr) map.set(orig, tr);
    });
    return map;
  }, [textsToTranslate, translatedArr]);
  const trEn = (enText: string): string => {
    if (!needsLiveTranslation) return enText;
    return translatedMap.get(enText) || enText;
  };

  // Medal progress calculation
  const medalCounts = useMemo(() => {
    const counts: Record<KidsMedalId, number> = {
      honest: 0,
      parents: 0,
      kind_speech: 0,
      mercy: 0,
      generous: 0,
      clean_order: 0,
    };
    const doneSet = new Set(doneMissions);
    for (const m of KIDS_HADITH_MISSIONS) {
      if (doneSet.has(m.id)) counts[m.medalId] += 1;
    }
    return counts;
  }, [doneMissions]);

  const unlockedMedalsCount = useMemo(
    () => KIDS_HERO_MEDALS.filter((m) => medalCounts[m.id] >= m.requiredCount).length,
    [medalCounts]
  );

  const toggleWorshipStep = (stepId: string) => {
    if (doneSteps.includes(stepId)) return;
    const next = [...doneSteps, stepId];
    setDoneSteps(next);
    saveStringArray(STEPS_STORAGE_KEY, next);
    onEarnStars?.(1);
    const prefs = loadWorshipPrefs();
    if (prefs.soundEnabled) playCompletionChime();
  };

  const resetWorshipSteps = (kind: 'wudu' | 'prayer') => {
    const ids = new Set((kind === 'wudu' ? KIDS_WUDU_STEPS : KIDS_PRAYER_STEPS).map((s) => s.id));
    const next = doneSteps.filter((id) => !ids.has(id));
    setDoneSteps(next);
    saveStringArray(STEPS_STORAGE_KEY, next);
  };

  const toggleHadithMission = (missionId: string) => {
    if (doneMissions.includes(missionId)) return;
    const next = [...doneMissions, missionId];
    setDoneMissions(next);
    saveStringArray(MISSIONS_STORAGE_KEY, next);
    onEarnStars?.(2);
    const prefs = loadWorshipPrefs();
    if (prefs.soundEnabled) playCompletionChime();
  };

  const openHeroCertificate = () => {
    setCertModalOpen(true);
  };

  const activePillars = foundationTab === 'islam' ? KIDS_ISLAM_PILLARS : KIDS_IMAN_PILLARS;
  const activeSteps = foundationTab === 'wudu' ? KIDS_WUDU_STEPS : KIDS_PRAYER_STEPS;
  const activeStepsDoneCount = activeSteps.filter((s) => doneSteps.includes(s.id)).length;

  return (
    <div className="space-y-6" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Hero Banner */}
      <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#0f2922] via-[#13352c] to-[#1a3e33] p-5 sm:p-6 text-white shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-amber-300">{ui.kicker}</p>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-white">
              {ui.heading}
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              {ui.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-amber-200/95 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-300" />
                {isAr
                  ? `${formatDigits(unlockedMedalsCount, true)} / ٦ أوسمة مفتوحة`
                  : `${unlockedMedalsCount} / 6 Medals Unlocked`}
              </span>
              <span className="opacity-40">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-300" />
                {isAr
                  ? `${formatDigits(doneMissions.length, true)} / ٢٥ مهمة حديث`
                  : `${doneMissions.length} / 25 Hadith Missions`}
              </span>
              <span className="opacity-40">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-emerald-300" />
                {isAr
                  ? `${formatDigits(doneSteps.length, true)} / ١٧ خطوة وضوء وصلاة`
                  : `${doneSteps.length} / 17 Wudu & Prayer Steps`}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openHeroCertificate}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0f2922] font-bold text-xs sm:text-sm px-4 py-2.5 transition-colors cursor-pointer"
            >
              <Palette className="w-4 h-4" />
              <span>{ui.certificateBtn}</span>
            </button>
            <ShareDirectLinkButton
              route={{ view: 'encyclopedia', slug: 'buds', branchId: `academy:${section}` }}
              title={ui.heading}
              variant="onDark"
              compact
            />
          </div>
        </div>
      </div>

      {/* Main 3 Sub-Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {(
          [
            { id: 'foundations', label: ui.tabFoundations, icon: Compass },
            { id: 'missions', label: ui.tabHadithMissions, icon: Award },
            { id: 'manners', label: ui.tabHeroManners, icon: HeartHandshake },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-all cursor-pointer ${
                active
                  ? 'border-emerald-600 bg-emerald-700 text-white shadow-sm'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] hover:border-emerald-500/50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="break-words leading-snug">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: FOUNDATIONS (Pillars + Wudu + Prayer) */}
      {section === 'foundations' && (
        <div className="space-y-5">
          {/* 4-way sub-switcher */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {(
              [
                { id: 'islam', label: ui.islamPillarsTitle, icon: ShieldCheck },
                { id: 'iman', label: ui.imanPillarsTitle, icon: Sun },
                { id: 'wudu', label: ui.wuduGuideTitle, icon: Droplets },
                { id: 'prayer', label: ui.prayerGuideTitle, icon: Sun },
              ] as const
            ).map((sub) => {
              const Icon = sub.icon;
              const active = foundationTab === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setFoundationTab(sub.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="break-words leading-snug">{sub.label}</span>
                </button>
              );
            })}
          </div>

          {/* Pillars of Islam & Iman */}
          {(foundationTab === 'islam' || foundationTab === 'iman') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePillars.map((pillar) => {
                const titleText = pillar.title[locale] ?? pillar.title.ar;
                const meaningText = isAr ? pillar.meaningAr : trEn(pillar.meaningEn);
                const practiceText = isAr ? pillar.dailyPracticeAr : trEn(pillar.dailyPracticeEn);
                const verseTranslation = trEn(pillar.verseEn);

                const segments: SpeechSegment[] = [
                  {
                    kind: 'tts',
                    text: `${titleText}. ${meaningText}`,
                    lang: isAr ? 'ar-EG' : locale,
                    style: 'kids',
                  },
                  {
                    kind: 'quran',
                    ref: { surah: pillar.surah, fromAyah: pillar.ayah },
                  },
                  {
                    kind: 'tts',
                    text: `${ui.practiceLabel} ${practiceText}`,
                    lang: isAr ? 'ar-EG' : locale,
                    style: 'kids',
                  },
                ];

                return (
                  <article
                    key={pillar.id}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                            {formatDigits(pillar.order, isAr)}
                          </span>
                          <h3 className="text-lg font-bold text-[var(--color-text-primary)] leading-snug">
                            {titleText}
                          </h3>
                        </div>
                        <SpeakArabicButton
                          id={`pillar-${pillar.id}`}
                          textAr={`${pillar.title.ar}. ${pillar.meaningAr}. ${pillar.dailyPracticeAr}`}
                          segments={segments}
                          speechLang={isAr ? 'ar-EG' : locale}
                          voiceStyle="kids"
                          compact
                        />
                      </div>

                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {meaningText}
                      </p>

                      {/* Quranic Verse Block */}
                      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 space-y-2">
                        <p
                          className="font-quran text-lg sm:text-xl leading-loose text-emerald-900 dark:text-emerald-200"
                          dir="rtl"
                        >
                          ﴿{pillar.verseAr}﴾
                        </p>
                        {!isAr && (
                          <p className="text-xs text-[var(--color-text-secondary)] italic">
                            “{verseTranslation}”
                          </p>
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                            {isAr
                              ? `سورة ${pillar.surahNameAr} · الآية ${formatDigits(pillar.ayah, true)}`
                              : `Surah ${pillar.surahNameEn} · Ayah ${pillar.ayah}`}
                          </span>
                          <QuranVerseTafsirButton
                            surah={pillar.surah}
                            ayah={pillar.ayah}
                            surahNameAr={pillar.surahNameAr}
                            surahNameEn={pillar.surahNameEn}
                            arabicText={pillar.verseAr}
                            fallbackTranslationEn={pillar.verseEn}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Daily Practice Box */}
                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-xs sm:text-sm text-[var(--color-text-primary)]">
                      <span className="font-bold text-amber-700 dark:text-amber-300">
                        {ui.practiceLabel}{' '}
                      </span>
                      <span>{practiceText}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Wudu & Prayer Step-by-Step Interactive Guide */}
          {(foundationTab === 'wudu' || foundationTab === 'prayer') && (
            <div className="space-y-4">
              {/* Progress Bar */}
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[var(--color-text-primary)] tabular-nums">
                    <span>
                      {foundationTab === 'wudu' ? ui.wuduGuideTitle : ui.prayerGuideTitle}
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-300">
                      {formatDigits(activeStepsDoneCount, isAr)} /{' '}
                      {formatDigits(activeSteps.length, isAr)}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-lg bg-[var(--color-border)] overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{
                        width: `${Math.round((activeStepsDoneCount / activeSteps.length) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                {activeStepsDoneCount > 0 && (
                  <button
                    type="button"
                    onClick={() => resetWorshipSteps(foundationTab)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{ui.resetSteps}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeSteps.map((step) => {
                  const isDone = doneSteps.includes(step.id);
                  const stepTitle = step.title[locale] ?? step.title.ar;
                  const actionText = isAr ? step.actionAr : trEn(step.actionEn);
                  const dhikrText = step.dhikrAr
                    ? isAr
                      ? step.dhikrAr
                      : trEn(step.dhikrEn || step.dhikrAr)
                    : '';
                  const countText = step.countHintAr
                    ? isAr
                      ? step.countHintAr
                      : trEn(step.countHintEn || step.countHintAr)
                    : '';

                  return (
                    <article
                      key={step.id}
                      className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                        isDone
                          ? 'border-emerald-500/45 bg-emerald-500/5'
                          : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                                isDone
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                              }`}
                            >
                              {formatDigits(step.order, isAr)}
                            </span>
                            <h3 className="text-base font-bold text-[var(--color-text-primary)] leading-snug">
                              {stepTitle}
                            </h3>
                          </div>
                          <SpeakArabicButton
                            id={`step-${step.id}`}
                            textAr={`${step.title.ar}. ${step.actionAr}${step.dhikrAr ? `. ${step.dhikrAr}` : ''}`}
                            speechLang={isAr ? 'ar-EG' : locale}
                            voiceStyle="kids"
                            compact
                          />
                        </div>

                        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                          {actionText}
                        </p>

                        {step.dhikrAr && (
                          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 space-y-1">
                            <p
                              className="text-sm font-bold text-emerald-900 dark:text-emerald-200 leading-relaxed"
                              dir="rtl"
                            >
                              «{step.dhikrAr}»
                            </p>
                            {!isAr && dhikrText && (
                              <p className="text-xs text-[var(--color-text-secondary)]">
                                {dhikrText}
                              </p>
                            )}
                          </div>
                        )}

                        {countText && (
                          <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                            {countText}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleWorshipStep(step.id)}
                        disabled={isDone}
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors ${
                          isDone
                            ? 'bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 cursor-default'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{isDone ? ui.completedStep : ui.markStepDone}</span>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: 25 SHORT HADITH MISSIONS + 6 HERO MEDALS */}
      {section === 'missions' && (
        <div className="space-y-5">
          {/* Medals Showcase Shelf */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-base font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>{ui.medalsTitle}</span>
              </h3>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                {formatDigits(unlockedMedalsCount, isAr)} / {formatDigits(KIDS_HERO_MEDALS.length, isAr)}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {KIDS_HERO_MEDALS.map((medal) => {
                const count = medalCounts[medal.id];
                const unlocked = count >= medal.requiredCount;
                const selected = selectedMedal === medal.id;
                return (
                  <button
                    key={medal.id}
                    type="button"
                    onClick={() => {
                      setSelectedMedal(selected ? 'all' : medal.id);
                      setMissionPage(1);
                    }}
                    className={`rounded-xl border p-3 text-start transition-all cursor-pointer space-y-1.5 ${
                      selected
                        ? 'border-emerald-600 ring-2 ring-emerald-500/25 bg-emerald-500/10'
                        : unlocked
                          ? 'border-amber-400/60 bg-amber-500/10'
                          : 'border-[var(--color-border)] bg-[var(--color-background)]/40 hover:border-amber-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <Award
                        className={`w-5 h-5 ${unlocked ? 'text-amber-500' : 'text-[var(--color-text-secondary)] opacity-60'}`}
                      />
                      <span className="text-xs font-bold tabular-nums text-[var(--color-text-secondary)]">
                        {formatDigits(Math.min(count, medal.requiredCount), isAr)}/
                        {formatDigits(medal.requiredCount, isAr)}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[var(--color-text-primary)] leading-snug">
                      {medal.title[locale] ?? medal.title.ar}
                    </p>
                    <p className="text-[11px] text-[var(--color-text-secondary)] break-words leading-snug">
                      {unlocked
                        ? ui.medalUnlocked
                        : isAr
                          ? medal.subtitleAr
                          : trEn(medal.subtitleEn)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Bar + Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedMedal('all');
                  setMissionPage(1);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                  selectedMedal === 'all'
                    ? 'border-emerald-600 bg-emerald-700 text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
                }`}
              >
                {ui.allMissions}
              </button>
              {KIDS_HERO_MEDALS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setSelectedMedal(m.id);
                    setMissionPage(1);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                    selectedMedal === m.id
                      ? 'border-emerald-600 bg-emerald-700 text-white'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
                  }`}
                >
                  {m.title[locale] ?? m.title.ar}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[var(--color-text-secondary)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={missionQuery}
                onChange={(e) => {
                  setMissionQuery(e.target.value);
                  setMissionPage(1);
                }}
                placeholder={ui.searchPlaceholder}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] ps-9 pe-3 py-2 text-xs sm:text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Paginated Hadith Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleMissions.map((mission) => {
              const isDone = doneMissions.includes(mission.id);
              const medalObj = KIDS_HERO_MEDALS.find((m) => m.id === mission.medalId);
              const medalName = medalObj ? (medalObj.title[locale] ?? medalObj.title.ar) : '';
              const meaningText = isAr ? mission.simpleMeaningAr : trEn(mission.simpleMeaningEn);
              const dailyMissionText = isAr
                ? mission.dailyMissionAr
                : trEn(mission.dailyMissionEn);
              const englishHadith = trEn(mission.englishText);
              const sourceText = isAr ? mission.sourceAr : trEn(mission.sourceEn);

              return (
                <article
                  key={mission.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                    isDone
                      ? 'border-emerald-500/45 bg-emerald-500/5'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-secondary)] tabular-nums">
                        <span className="font-bold text-emerald-700 dark:text-emerald-300">
                          #{formatDigits(mission.order, isAr)}
                        </span>
                        <span className="opacity-40">·</span>
                        <span className="font-semibold text-amber-700 dark:text-amber-300">
                          {medalName}
                        </span>
                        <span className="opacity-40">·</span>
                        <span>{sourceText}</span>
                      </div>
                      <SpeakArabicButton
                        id={`mission-${mission.id}`}
                        textAr={`قال رسول الله صلى الله عليه وسلم: ${mission.arabicText}. ${mission.simpleMeaningAr}. ${mission.dailyMissionAr}`}
                        speechLang={isAr ? 'ar-EG' : locale}
                        voiceStyle="kids"
                        compact
                      />
                    </div>

                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 space-y-1.5">
                      <p
                        className="text-base sm:text-lg font-bold leading-relaxed text-[var(--color-text-primary)]"
                        dir="rtl"
                      >
                        «{mission.arabicText}»
                      </p>
                      {!isAr && (
                        <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] italic">
                          “{englishHadith}”
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {meaningText}
                    </p>

                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs sm:text-sm text-[var(--color-text-primary)]">
                      <span className="font-bold text-amber-700 dark:text-amber-300">
                        {ui.missionLabel}{' '}
                      </span>
                      <span>{dailyMissionText}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleHadithMission(mission.id)}
                    disabled={isDone}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors ${
                      isDone
                        ? 'bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 cursor-default'
                        : 'bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isDone ? ui.missionDoneLabel : ui.completeMissionBtn}</span>
                  </button>
                </article>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalMissionPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2 tabular-nums">
              <button
                type="button"
                onClick={() => setMissionPage((p) => Math.max(1, p - 1))}
                disabled={safeMissionPage <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <span>{isAr ? 'السابق' : 'Prev'}</span>
              </button>
              <span className="text-xs font-bold text-[var(--color-text-secondary)]">
                {ui.pageLabel} {formatDigits(safeMissionPage, isAr)} /{' '}
                {formatDigits(totalMissionPages, isAr)}
              </span>
              <button
                type="button"
                onClick={() => setMissionPage((p) => Math.min(totalMissionPages, p + 1))}
                disabled={safeMissionPage >= totalMissionPages}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                <span>{isAr ? 'التالي' : 'Next'}</span>
                {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: 12 LITTLE HERO MANNERS CARDS + PROPHETIC ADAB QUIZ CTA */}
      {section === 'manners' && (
        <div className="space-y-5">
          {/* Interactive Prophetic Etiquette Quiz Invitation Banner */}
          {onOpenAdabQuiz && (
            <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-800 to-teal-800 p-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-300 shrink-0" />
                  <span>{ui.adabQuizInviteTitle}</span>
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  {ui.adabQuizInviteDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenAdabQuiz}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0f2922] font-bold text-sm px-5 py-3 transition-colors cursor-pointer shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>{ui.openAdabQuizBtn}</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleManners.map((card) => {
              const titleText = card.title[locale] ?? card.title.ar;
              const ruleText = isAr ? card.goldenRuleAr : trEn(card.goldenRuleEn);
              const evidenceText = isAr ? card.evidenceAr : trEn(card.evidenceEn);
              const stepsList = isAr ? card.stepsAr : card.stepsEn.map(trEn);

              return (
                <article
                  key={card.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                        {formatDigits(card.order, isAr)}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[var(--color-text-primary)] leading-snug">
                        {titleText}
                      </h3>
                    </div>
                    <SpeakArabicButton
                      id={`manner-${card.id}`}
                      textAr={`${card.title.ar}. ${card.goldenRuleAr}. ${card.stepsAr.join('. ')}`}
                      speechLang={isAr ? 'ar-EG' : locale}
                      voiceStyle="kids"
                      compact
                    />
                  </div>

                  <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300 leading-relaxed">
                    {ruleText}
                  </p>

                  <ol className="space-y-1.5 text-sm text-[var(--color-text-secondary)]">
                    {stepsList.map((st, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="rounded-xl bg-[var(--color-background)]/60 border border-[var(--color-border)] px-3.5 py-2.5 text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    {evidenceText}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalMannersPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2 tabular-nums">
              <button
                type="button"
                onClick={() => setMannersPage((p) => Math.max(1, p - 1))}
                disabled={safeMannersPage <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <span>{isAr ? 'السابق' : 'Prev'}</span>
              </button>
              <span className="text-xs font-bold text-[var(--color-text-secondary)]">
                {ui.pageLabel} {formatDigits(safeMannersPage, isAr)} /{' '}
                {formatDigits(totalMannersPages, isAr)}
              </span>
              <button
                type="button"
                onClick={() => setMannersPage((p) => Math.min(totalMannersPages, p + 1))}
                disabled={safeMannersPage >= totalMannersPages}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                <span>{isAr ? 'التالي' : 'Next'}</span>
                {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      )}

      <BudsHeroCertificateModal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        storyTitle={isAr ? 'أكاديمية قواعد ديني — براعم الزاهد' : 'Al-Zahid Buds Deen Academy'}
        storyMoral={
          isAr
            ? `أتمّ ${formatDigits(doneMissions.length, true)} مهمة نبوية وتدرّب على ${formatDigits(doneSteps.length, true)} خطوة في الوضوء والصلاة، وحصد ${formatDigits(unlockedMedalsCount, true)} أوسمة ذهبية.`
            : `Completed ${doneMissions.length} Prophetic Missions, practiced ${doneSteps.length} Wudu & Prayer steps, and unlocked ${unlockedMedalsCount} Golden Medals.`
        }
        starsCount={doneSteps.length + doneMissions.length * 2}
        initialMode="designer"
      />
    </div>
  );
};
