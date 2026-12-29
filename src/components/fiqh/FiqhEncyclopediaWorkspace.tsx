import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Compass,
  Heart,
  Home,
  Landmark,
  Plane,
  Scale,
  Search,
  ShieldCheck,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  FIQH_DAILY_CHAPTERS,
  FIQH_UI_LOCALES,
  type FiqhDailyChapter,
  type FiqhDailyModuleId,
} from '../../data/fiqhDailyEncyclopediaData';
import { FIQH_SUNNAH_BOOKS, FIQH_VOLUMES } from '../../data/fiqhSunnahData';
import { VERIFIED_FATWAS } from '../../data/verifiedFatwasData';
import { formatDigits } from '../../lib/arabicDigits';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import {
  getSectionReadingProgress,
  recordReadingProgress,
} from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ContinueReadingBanner } from '../common/ContinueReadingBanner';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { FiqhCalculatorsWorkspace } from './FiqhCalculatorsWorkspace';
import { FiqhSunnahWorkspace } from './FiqhSunnahWorkspace';
import { TravelerFiqhGuidePanel } from './TravelerFiqhGuidePanel';
import { VerifiedFatwasWorkspace } from './VerifiedFatwasWorkspace';
import { ClassicalFiqhBookWorkspace } from './ClassicalFiqhBookWorkspace';
import { CLASSICAL_BOOK_UI_9 } from '../../data/ghazaliCompleteEncyclopediaData';

interface FiqhEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

type FiqhViewState =
  | { kind: 'hub' }
  | { kind: 'module_list'; moduleId: FiqhDailyModuleId }
  | { kind: 'chapter_reader'; chapter: FiqhDailyChapter }
  | { kind: 'fatwas'; initialCategory: 'all' | 'fasting_itikaf'; initialFatwaId?: string }
  | { kind: 'fiqh_sunnah'; initialMode: 'index' | 'quiz' }
  | { kind: 'tools'; initialTab: 'zakah' | 'inheritance' | 'hajj-umrah' }
  | { kind: 'traveler' }
  | { kind: 'kitab_al_umm'; initialItemId?: string }
  | { kind: 'ghazali_ihya_fiqh'; initialItemId?: string };

const MODULE_BRANCH_ID: Record<FiqhDailyModuleId, string> = {
  daily: 'fiqh-daily',
  janazah: 'fiqh-janazah',
  family_muamalat: 'fiqh-family',
  contemporary_finance: 'fiqh-transactions',
  contemporary_medical: 'fiqh-medical',
};

function resolveFiqhView(branchId?: string): FiqhViewState {
  if (!branchId || branchId === 'all') return { kind: 'hub' };
  if (branchId === 'fiqh-daily' || branchId === 'fiqh-worship') {
    return { kind: 'module_list', moduleId: 'daily' };
  }
  if (branchId === 'fiqh-janazah') {
    return { kind: 'module_list', moduleId: 'janazah' };
  }
  if (branchId === 'fiqh-transactions') {
    return { kind: 'module_list', moduleId: 'contemporary_finance' };
  }
  if (branchId === 'fiqh-medical') {
    return { kind: 'module_list', moduleId: 'contemporary_medical' };
  }
  if (branchId === 'fiqh-family' || branchId === 'fiqh-maqasid') {
    return { kind: 'module_list', moduleId: 'family_muamalat' };
  }
  if (branchId === 'fatwas') return { kind: 'fatwas', initialCategory: 'all' };
  if (branchId === 'fasting-itikaf') return { kind: 'fatwas', initialCategory: 'fasting_itikaf' };
  if (branchId.startsWith('fatwa-') && VERIFIED_FATWAS.some((f) => f.id === branchId)) {
    return { kind: 'fatwas', initialCategory: 'all', initialFatwaId: branchId };
  }
  if (branchId === 'fiqh-sunnah') return { kind: 'fiqh_sunnah', initialMode: 'index' };
  if (branchId === 'fiqh-quiz') return { kind: 'fiqh_sunnah', initialMode: 'quiz' };
  if (branchId === 'traveler-fiqh') return { kind: 'traveler' };
  if (branchId === 'hajj-umrah') return { kind: 'tools', initialTab: 'hajj-umrah' };
  if (branchId === 'inheritance-calc') return { kind: 'tools', initialTab: 'inheritance' };
  if (branchId === 'zakah-calc' || branchId === 'fiqh-tools') {
    return { kind: 'tools', initialTab: 'zakah' };
  }
  if (branchId === 'kitab-al-umm') {
    return { kind: 'kitab_al_umm' };
  }
  if (branchId.startsWith('umm-v')) {
    return { kind: 'kitab_al_umm', initialItemId: branchId };
  }
  if (
    branchId === 'ghazali-ihya-fiqh' ||
    branchId === 'ghazali-fiqh' ||
    branchId === 'basit-wasit-wajiz' ||
    branchId === 'ihya-ulum-al-din'
  ) {
    return { kind: 'ghazali_ihya_fiqh' };
  }
  if (branchId.startsWith('ghazali-ihya-') || branchId.startsWith('ghazali-fiqh-')) {
    return { kind: 'ghazali_ihya_fiqh', initialItemId: branchId };
  }

  const exactChapter = FIQH_DAILY_CHAPTERS.find((c) => c.id === branchId);
  if (exactChapter) return { kind: 'chapter_reader', chapter: exactChapter };
  return { kind: 'hub' };
}

function buildFiqhSpeechSegments(
  chapter: FiqhDailyChapter,
  activeLocale: string
): SpeechSegment[] {
  const segs: SpeechSegment[] = [];
  const isAr = activeLocale === 'ar';

  if (isAr) {
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `${chapter.title.ar}. ${chapter.subtitleAr}. أولاً: الدليل الشرعي من كتاب الله عز وجل.`,
    });

    for (const q of chapter.quranEvidences) {
      segs.push({
        kind: 'tts',
        lang: 'ar',
        style: 'scholar',
        text: `قال الله تعالى في ${q.surahNameAr}:`,
      });
      segs.push({
        kind: 'quran',
        ref: {
          surah: q.surah,
          fromAyah: q.ayah,
          toAyah: q.endAyah,
        },
      });
    }

    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'hadith',
      text: `ومن السنة النبوية الصحيحة، ${chapter.hadithEvidence.narratorAr}: ${chapter.hadithEvidence.arabicText}. المصدر: ${chapter.hadithEvidence.sourceAr}.`,
    });

    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `ثانياً: ${chapter.rulingTitleAr}. ${chapter.steps
        .map((s) => `${s.titleAr}. ${s.detailAr}`)
        .join(' ')} ${chapter.madhhabNoteAr}`,
    });

    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `ثالثاً: الخلاصة العملية. ${chapter.editorialSummaryAr} وتنبيهات مهمة: ${chapter.commonMistakesAr.join('، ')}.`,
    });
    return segs;
  }

  // Non-Arabic locales: speak explanations natively in activeLocale; Quran verses recited verbatim in Arabic by Sheikh Jibril + translated meaning
  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `${chapter.title.en}. ${chapter.subtitleEn}. First, the scriptural evidence from the Holy Quran.`,
  });

  for (const q of chapter.quranEvidences) {
    segs.push({
      kind: 'tts',
      lang: activeLocale,
      style: 'scholar',
      text: `Allah says in ${q.surahNameEn}:`,
    });
    segs.push({
      kind: 'quran',
      ref: {
        surah: q.surah,
        fromAyah: q.ayah,
        toAyah: q.endAyah,
      },
    });
    if (q.translationEn) {
      segs.push({
        kind: 'tts',
        lang: activeLocale,
        style: 'scholar',
        text: `Meaning: ${q.translationEn}`,
      });
    }
  }

  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'hadith',
    text: `From the authentic Sunnah, ${chapter.hadithEvidence.narratorEn}: ${chapter.hadithEvidence.translationEn}. Source: ${chapter.hadithEvidence.sourceEn}.`,
  });

  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `Second, ${chapter.rulingTitleEn}. ${chapter.steps
      .map((s) => `${s.titleEn}. ${s.detailEn}`)
      .join(' ')} ${chapter.madhhabNoteEn}`,
  });

  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `Third, practical summary. ${chapter.editorialSummaryEn} Key reminders: ${chapter.commonMistakesEn.join('. ')}.`,
  });

  return segs;
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function downloadFiqhCardPng(chapter: FiqhDailyChapter, isAr: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, '#0D2F2D');
  grad.addColorStop(0.55, '#13423E');
  grad.addColorStop(1, '#081D1B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = 'rgba(202, 165, 92, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 996, 1266);

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 28px "Tajawal", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد · الفقه والشريعة' : 'Al-Zahid · Fiqh & Shariah',
    540,
    118
  );

  ctx.fillStyle = '#F7F3E8';
  ctx.font = 'bold 42px "Amiri", Georgia, serif';
  const titleLines = wrapCanvasLines(ctx, isAr ? chapter.title.ar : chapter.title.en, 880);
  let y = 195;
  for (const ln of titleLines.slice(0, 2)) {
    ctx.fillText(ln, 540, y);
    y += 58;
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(88, y + 18, 904, 240);
  ctx.strokeStyle = 'rgba(217, 182, 107, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, y + 18, 904, 240);

  ctx.fillStyle = '#F2D89B';
  ctx.font = isAr ? 'bold 34px "Amiri", Georgia, serif' : 'italic 27px Georgia, serif';
  const quoteLines = wrapCanvasLines(
    ctx,
    isAr ? chapter.studioQuoteAr : chapter.studioQuoteEn,
    830
  );
  let qy = y + 84;
  for (const ln of quoteLines.slice(0, 3)) {
    ctx.fillText(ln, 540, qy);
    qy += 52;
  }

  y += 310;
  ctx.fillStyle = '#FAF6EB';
  ctx.font = isAr ? '30px "Tajawal", sans-serif' : '25px Georgia, serif';
  const summaryLines = wrapCanvasLines(
    ctx,
    isAr ? chapter.editorialSummaryAr : chapter.editorialSummaryEn,
    880
  );
  for (const ln of summaryLines.slice(0, 6)) {
    ctx.fillText(ln, 540, y);
    y += 48;
  }

  const ref = chapter.references[0];
  if (ref) {
    ctx.fillStyle = 'rgba(247, 243, 232, 0.78)';
    ctx.font = '24px "Tajawal", sans-serif';
    ctx.fillText(
      isAr ? `${ref.bookAr} — ${ref.authorAr}` : `${ref.bookEn} — ${ref.authorEn}`,
      540,
      1185
    );
  }

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 26px "Tajawal", sans-serif';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد — المعرفة الإسلامية الموثّقة' : 'Al-Zahid — Verified Islamic Knowledge',
    540,
    1255
  );

  const link = document.createElement('a');
  link.download = `al-zahid-${chapter.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printFiqhChapterPdf(chapter: FiqhDailyChapter, isAr: boolean): void {
  const dir = isAr ? 'rtl' : 'ltr';
  const title = isAr ? chapter.title.ar : chapter.title.en;
  const quranHtml = chapter.quranEvidences
    .map(
      (q) => `
      <div class="verse-box">
        <div class="ayah">﴿${escapeHtml(q.arabicText)}﴾</div>
        ${!isAr ? `<div class="tr">${escapeHtml(q.translationEn)}</div>` : ''}
        <div class="ref">${escapeHtml(isAr ? `${q.surahNameAr} — آية ${formatDigits(q.ayah, true)}` : `${q.surahNameEn} ${q.surah}:${q.ayah}`)}</div>
      </div>`
    )
    .join('');

  const stepsHtml = chapter.steps
    .map(
      (s) => `
      <div class="step-box">
        <div class="step-title">${escapeHtml(isAr ? s.titleAr : s.titleEn)}</div>
        <p>${escapeHtml(isAr ? s.detailAr : s.detailEn)}</p>
      </div>`
    )
    .join('');

  const mistakesHtml = (isAr ? chapter.commonMistakesAr : chapter.commonMistakesEn)
    .map((m) => `<li>${escapeHtml(m)}</li>`)
    .join('');

  const refsHtml = chapter.references
    .map(
      (r) =>
        `<li><strong>${escapeHtml(isAr ? r.bookAr : r.bookEn)}</strong> — ${escapeHtml(isAr ? r.authorAr : r.authorEn)}</li>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: "Amiri", "Tajawal", Georgia, serif; padding: 36px; color: #162422; line-height: 1.85; }
    h1 { color: #0D3532; margin: 0 0 6px; font-size: 26px; }
    h2 { color: #0D3532; font-size: 18px; border-bottom: 2px solid #CAA55C; padding-bottom: 4px; margin-top: 22px; }
    .sub { color: #4A5A58; margin-bottom: 16px; font-size: 14px; }
    .verse-box, .step-box, .note-box { background: #F7F4EC; border: 1px solid #DFD5BC; border-radius: 10px; padding: 14px 16px; margin: 10px 0; }
    .ayah { font-size: 20px; font-weight: bold; color: #0D3532; }
    .step-title { font-weight: bold; color: #0D3532; margin-bottom: 4px; }
    .ref { font-size: 12px; color: #8A6A2B; margin-top: 6px; font-weight: bold; }
    .footer { margin-top: 28px; font-size: 12px; color: #666; border-top: 1px solid #DDD; padding-top: 10px; text-align: center; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="sub">${escapeHtml(isAr ? chapter.subtitleAr : chapter.subtitleEn)}</div>
  <h2>${isAr ? 'أولاً: الدليل الشرعي الأصلي' : 'Layer 1: Primary Scriptural Evidence'}</h2>
  ${quranHtml}
  <div class="note-box">
    <div><strong>${escapeHtml(isAr ? chapter.hadithEvidence.narratorAr : chapter.hadithEvidence.narratorEn)}</strong></div>
    <p>${escapeHtml(isAr ? chapter.hadithEvidence.arabicText : chapter.hadithEvidence.translationEn)}</p>
    <div class="ref">${escapeHtml(isAr ? `${chapter.hadithEvidence.sourceAr} · ${chapter.hadithEvidence.gradeAr}` : `${chapter.hadithEvidence.sourceEn} · ${chapter.hadithEvidence.gradeEn}`)}</div>
  </div>
  <h2>${escapeHtml(isAr ? chapter.rulingTitleAr : chapter.rulingTitleEn)}</h2>
  ${stepsHtml}
  <div class="note-box"><strong>${isAr ? 'سعة الفقه وأدب الخلاف:' : 'Four-Madhhab Note:'}</strong> ${escapeHtml(isAr ? chapter.madhhabNoteAr : chapter.madhhabNoteEn)}</div>
  <h2>${isAr ? 'ثالثاً: الخلاصة العملية وتنبيهات مهمة' : 'Layer 3: Practical Summary & Reminders'}</h2>
  <p>${escapeHtml(isAr ? chapter.editorialSummaryAr : chapter.editorialSummaryEn)}</p>
  <ul>${mistakesHtml}</ul>
  <h2>${isAr ? 'المراجع الفقهية المعتمدة' : 'Verified References'}</h2>
  <ul>${refsHtml}</ul>
  <div class="footer">${isAr ? 'موسوعة الزاهد — المعرفة الإسلامية الموثّقة' : 'Al-Zahid — Verified Islamic Knowledge Encyclopedia'}</div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  window.setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1500);
    }
  }, 250);
}

export const FiqhEncyclopediaWorkspace: React.FC<FiqhEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = FIQH_UI_LOCALES[locale] || FIQH_UI_LOCALES.ar;

  const view = useMemo(() => resolveFiqhView(initialBranchId), [initialBranchId]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const lastFiqhProgress = useMemo(() => getSectionReadingProgress('fiqh'), [view]);
  const [hubSearchQuery, setHubSearchQuery] = useState('');
  const [sunnahTargetChapterId, setSunnahTargetChapterId] = useState<string | undefined>(undefined);

  const fiqhSunnahTotalChapters = useMemo(
    () => FIQH_SUNNAH_BOOKS.reduce((sum, b) => sum + b.chapters.length, 0),
    []
  );

  const unifiedHubSearchHits = useMemo(() => {
    const q = hubSearchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      id: string;
      badgeAr: string;
      badgeEn: string;
      titleAr: string;
      titleEn: string;
      summaryAr: string;
      summaryEn: string;
      onOpen: () => void;
    }> = [];

    // 1. Fiqh al-Sunnah chapters
    for (const book of FIQH_SUNNAH_BOOKS) {
      for (const ch of book.chapters) {
        const hay = [
          book.titleAr,
          book.titleEn,
          ch.titleAr,
          ch.titleEn,
          ch.summaryAr,
          ch.summaryEn,
          ...ch.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) {
          results.push({
            id: `sunnah-${ch.id}`,
            badgeAr: `فقه السنة · ${book.titleAr}`,
            badgeEn: `Fiqh al-Sunnah · ${book.titleEn}`,
            titleAr: ch.titleAr,
            titleEn: ch.titleEn,
            summaryAr: ch.summaryAr,
            summaryEn: ch.summaryEn,
            onOpen: () => {
              setSunnahTargetChapterId(ch.id);
              navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' });
            },
          });
        }
        if (results.length >= 6) break;
      }
      if (results.length >= 6) break;
    }

    // 2. Daily Muslim Fiqh chapters
    for (const ch of FIQH_DAILY_CHAPTERS) {
      const hay = [
        ch.title.ar,
        ch.title.en,
        ch.subtitleAr,
        ch.subtitleEn,
        ch.editorialSummaryAr,
        ...ch.keywords,
      ]
        .join(' ')
        .toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `daily-${ch.id}`,
          badgeAr: 'فقه المسلم المعاصر',
          badgeEn: 'Daily Muslim Fiqh',
          titleAr: ch.title.ar,
          titleEn: ch.title.en,
          summaryAr: ch.subtitleAr,
          summaryEn: ch.subtitleEn,
          onOpen: () => navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: ch.id }),
        });
      }
      if (results.length >= 10) break;
    }

    // 3. Verified Fatwas
    for (const f of VERIFIED_FATWAS) {
      const hay = [f.questionAr, f.questionEn, f.rulingSummaryAr, f.rulingSummaryEn]
        .join(' ')
        .toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `fatwa-${f.id}`,
          badgeAr: 'فتاوى موثّقة',
          badgeEn: 'Verified Fatwas',
          titleAr: f.questionAr,
          titleEn: f.questionEn,
          summaryAr: f.rulingSummaryAr,
          summaryEn: f.rulingSummaryEn,
          onOpen: () =>
            navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'verified-fatwas' }),
        });
      }
      if (results.length >= 14) break;
    }

    return results;
  }, [hubSearchQuery, navigate]);

  // Smooth scroll to top whenever moving between Hub, Module List, or Dedicated Topic Reader
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setSearchQuery('');
  }, [initialBranchId]);

  // Automatically record cloud-synced reading checkpoint whenever user enters a chapter or tool
  useEffect(() => {
    if (view.kind === 'chapter_reader') {
      const ch = view.chapter;
      const modChapters = FIQH_DAILY_CHAPTERS.filter((c) => c.moduleId === ch.moduleId);
      const pos = Math.max(1, modChapters.findIndex((c) => c.id === ch.id) + 1);
      const modTitleAr =
        ch.moduleId === 'daily'
          ? 'فقه المسلم في يومه وليلته'
          : ch.moduleId === 'janazah'
            ? 'فقه الجنائز وأحكام الموتى'
            : ch.moduleId === 'contemporary_finance'
              ? 'فقه المعاملات المالية المعاصرة'
              : ch.moduleId === 'contemporary_medical'
                ? 'الفقه الطبي المعاصر وفقه المريض'
                : 'فقه الأسرة والمعاملات';
      const modTitleEn =
        ch.moduleId === 'daily'
          ? 'Daily Muslim Fiqh'
          : ch.moduleId === 'janazah'
            ? 'Funeral Fiqh'
            : ch.moduleId === 'contemporary_finance'
              ? 'Contemporary Financial Fiqh'
              : ch.moduleId === 'contemporary_medical'
                ? 'Contemporary Medical Fiqh'
                : 'Family & Halal Trade';

      recordReadingProgress({
        sectionId: 'fiqh',
        titleAr: ch.title.ar,
        titleEn: ch.title.en,
        subtitleAr: `الفقه والشريعة · ${modTitleAr} (باب ${formatDigits(pos, true)} من ${formatDigits(modChapters.length, true)})`,
        subtitleEn: `Fiqh & Shariah · ${modTitleEn} (Chapter ${pos} of ${modChapters.length})`,
        routePath: `/fiqh?branch=${encodeURIComponent(ch.id)}`,
        itemId: ch.id,
      });
    } else if (view.kind === 'fatwas') {
      recordReadingProgress({
        sectionId: 'fiqh',
        titleAr: 'الفتاوى والأحكام الموثّقة (دار الإفتاء والأزهر)',
        titleEn: 'Verified Fatwas (Dar al-Ifta & Al-Azhar)',
        subtitleAr: 'الفقه والفتاوى والشريعة',
        subtitleEn: 'Fiqh & Shariah',
        routePath: '/fiqh?branch=fatwas',
        itemId: 'fatwas',
      });
    } else if (view.kind === 'fiqh_sunnah') {
      recordReadingProgress({
        sectionId: 'fiqh',
        titleAr: 'موسوعة فقه السنّة الكاملة',
        titleEn: 'Complete Fiqh al-Sunnah Encyclopedia',
        subtitleAr: 'الفقه والفتاوى والشريعة',
        subtitleEn: 'Fiqh & Shariah',
        routePath: '/fiqh?branch=fiqh-sunnah',
        itemId: 'fiqh-sunnah',
      });
    } else if (view.kind === 'traveler') {
      recordReadingProgress({
        sectionId: 'fiqh',
        titleAr: 'دليل فقه المسافر والمغترب',
        titleEn: 'Traveler & Abroad Fiqh Guide',
        subtitleAr: 'الفقه والفتاوى والشريعة',
        subtitleEn: 'Fiqh & Shariah',
        routePath: '/fiqh?branch=traveler-fiqh',
        itemId: 'traveler-fiqh',
      });
    }
  }, [view]);

  const moduleCounts = useMemo(
    () => ({
      daily: FIQH_DAILY_CHAPTERS.filter((c) => c.moduleId === 'daily').length,
      janazah: FIQH_DAILY_CHAPTERS.filter((c) => c.moduleId === 'janazah').length,
      family_muamalat: FIQH_DAILY_CHAPTERS.filter((c) => c.moduleId === 'family_muamalat').length,
      contemporary_finance: FIQH_DAILY_CHAPTERS.filter((c) => c.moduleId === 'contemporary_finance').length,
      contemporary_medical: FIQH_DAILY_CHAPTERS.filter((c) => c.moduleId === 'contemporary_medical').length,
    }),
    []
  );

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  const goToFiqhHub = () => navigate({ view: 'encyclopedia', slug: 'fiqh' });
  const goToModule = (modId: FiqhDailyModuleId) =>
    navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: MODULE_BRANCH_ID[modId] });

  const renderStandaloneBackBar = (currentLabel: string) => (
    <div className="space-y-2.5">
      {/* Secondary Emerald Sub-Section Indicator Bar directly beneath the main Encyclopedia Bar */}
      <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
            {currentLabel}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={goToFiqhHub}
            className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.backToHub}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer hover:border-[var(--zahed-gold)]"
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.homeBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );

  // =========================================================================
  // LEVEL 1: CLEAN FIQH & DAILY MUSLIM HUB (6 FOCUSED CARDS, ZERO CLUTTER)
  // =========================================================================
  if (view.kind === 'hub') {
    const hubSections = [
      {
        id: 'daily',
        title: ui.moduleDailyTitle,
        desc: ui.moduleDailyDesc,
        meta: `${formatDigits(moduleCounts.daily, isAr)} ${ui.chaptersWord}`,
        icon: Sun,
        onClick: () => goToModule('daily'),
      },
      {
        id: 'janazah',
        title: ui.moduleJanazahTitle,
        desc: ui.moduleJanazahDesc,
        meta: `${formatDigits(moduleCounts.janazah, isAr)} ${ui.chaptersWord}`,
        icon: Heart,
        onClick: () => goToModule('janazah'),
      },
      {
        id: 'contemporary_finance',
        title: ui.moduleFinanceTitle,
        desc: ui.moduleFinanceDesc,
        meta: `${formatDigits(moduleCounts.contemporary_finance, isAr)} ${ui.chaptersWord}`,
        icon: Landmark,
        onClick: () => goToModule('contemporary_finance'),
      },
      {
        id: 'contemporary_medical',
        title: ui.moduleMedicalTitle,
        desc: ui.moduleMedicalDesc,
        meta: `${formatDigits(moduleCounts.contemporary_medical, isAr)} ${ui.chaptersWord}`,
        icon: Stethoscope,
        onClick: () => goToModule('contemporary_medical'),
      },
      {
        id: 'family_muamalat',
        title: ui.moduleFamilyTitle,
        desc: ui.moduleFamilyDesc,
        meta: `${formatDigits(moduleCounts.family_muamalat, isAr)} ${ui.chaptersWord}`,
        icon: Scale,
        onClick: () => goToModule('family_muamalat'),
      },
      {
        id: 'fatwas',
        title: ui.moduleFatwasTitle,
        desc: ui.moduleFatwasDesc,
        meta: isAr
          ? `${formatDigits(VERIFIED_FATWAS.length, true)} فتوى موثّقة`
          : `${VERIFIED_FATWAS.length} verified Fatwas`,
        icon: ShieldCheck,
        onClick: () => navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' }),
      },
      {
        id: 'fiqh_sunnah',
        title: ui.moduleSunnahTitle,
        desc: ui.moduleSunnahDesc,
        meta: isAr
          ? `${formatDigits(FIQH_VOLUMES.length, true)} مجلدات · ${formatDigits(FIQH_SUNNAH_BOOKS.length, true)} كتاباً · ${formatDigits(fiqhSunnahTotalChapters, true)} باباً`
          : `${FIQH_VOLUMES.length} Volumes · ${FIQH_SUNNAH_BOOKS.length} Books · ${fiqhSunnahTotalChapters} Chapters`,
        icon: BookOpenCheck,
        onClick: () => {
          setSunnahTargetChapterId(undefined);
          navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' });
        },
      },
      {
        id: 'kitab_al_umm',
        title: (CLASSICAL_BOOK_UI_9[locale] || CLASSICAL_BOOK_UI_9.ar).bookTitleUmm,
        desc: (CLASSICAL_BOOK_UI_9[locale] || CLASSICAL_BOOK_UI_9.ar).bookSubUmm,
        meta: isAr ? '٨ مجلدات · ٢٤ باباً موثّقاً' : '8 Volumes · 24 Chapters',
        icon: BookOpen,
        onClick: () => navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'kitab-al-umm' }),
      },
      {
        id: 'ghazali_ihya_fiqh',
        title: (CLASSICAL_BOOK_UI_9[locale] || CLASSICAL_BOOK_UI_9.ar).bookTitleGhazali,
        desc: (CLASSICAL_BOOK_UI_9[locale] || CLASSICAL_BOOK_UI_9.ar).bookSubGhazali,
        meta: isAr ? '٨ مجلدات · ٢٤ باباً موثّقاً' : '8 Volumes · 24 Chapters',
        icon: Compass,
        onClick: () =>
          navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'ghazali-ihya-fiqh' }),
      },
      {
        id: 'tools',
        title: ui.moduleToolsTitle,
        desc: ui.moduleToolsDesc,
        meta: isAr ? 'الزكاة · المواريث · الحج · المسافر' : 'Zakah · Estate · Hajj · Travel',
        icon: Calculator,
        onClick: () => navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-tools' }),
      },
    ];

    return (
      <div className="space-y-5">
        <ContinueReadingBanner sectionId="fiqh" />

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <h2 className="font-editorial text-[24px] sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-[1.45]">
                {ui.hubHeading}
              </h2>
              <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
                {ui.hubSubheading}
              </p>
            </div>

            {/* Unified Live Search directly on main /fiqh Hub */}
            <div className="relative w-full lg:w-96 shrink-0">
              <Search
                className="w-4 h-4 text-[var(--text-secondary)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={hubSearchQuery}
                onChange={(e) => setHubSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث في فقه السنة والأحكام اليومية والفتاوى الموثّقة...'
                    : 'Search Fiqh al-Sunnah, daily rulings & verified fatwas...'
                }
                className="w-full min-h-[44px] ps-10 pe-3.5 py-2 rounded-xl border border-[#C8A24A]/55 bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 focus:outline-none focus:border-[var(--zahed-gold)]"
              />
            </div>
          </div>

          {/* Instant Unified /fiqh Hub Search Results */}
          {hubSearchQuery.trim().length > 0 && (
            <div className="rounded-2xl border border-[#C8A24A]/45 bg-[var(--bg-canvas)]/80 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
                  {isAr
                    ? `نتائج البحث الشامل في الفقه (${formatDigits(unifiedHubSearchHits.length, true)})`
                    : `Fiqh Search Results (${unifiedHubSearchHits.length})`}
                </span>
                <button
                  type="button"
                  onClick={() => setHubSearchQuery('')}
                  className="text-[13px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                >
                  {isAr ? 'مسح البحث' : 'Clear'}
                </button>
              </div>
              {unifiedHubSearchHits.length === 0 ? (
                <p className="text-sm text-[var(--text-secondary)] py-2">
                  {isAr
                    ? 'لا توجد نتائج مطابقة لعبارة البحث في الفقه والفتاوى.'
                    : 'No matching Fiqh rulings or fatwas found.'}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {unifiedHubSearchHits.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={hit.onOpen}
                      className="text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-3.5 transition-colors cursor-pointer space-y-1"
                    >
                      <div className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A] break-words leading-snug">
                        {isAr ? hit.badgeAr : hit.badgeEn}
                      </div>
                      <div className="font-editorial text-[15px] font-bold text-[var(--text-primary)] leading-snug">
                        {isAr ? hit.titleAr : hit.titleEn}
                      </div>
                      <p className="text-[13px] text-[var(--text-secondary)] break-words leading-snug">
                        {isAr ? hit.summaryAr : hit.summaryEn}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {hubSections.map((sec) => {
              const IconComp = sec.icon;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={sec.onClick}
                  className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </span>
                      <span className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A] tabular-nums">
                        {sec.meta}
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors leading-snug">
                      {sec.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {sec.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span>{ui.openSection}</span>
                    <NextIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quiet Scholarly Integrity & Fatwa Boundary Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  {ui.methodologyTitle}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {ui.methodologyDesc}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/12 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  {ui.fatwaDisclaimerTitle}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {ui.fatwaDisclaimerDesc}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STANDALONE SUB-SECTIONS (FATWAS / FIQH AL-SUNNAH / TOOLS / TRAVELER)
  // =========================================================================
  if (view.kind === 'fatwas') {
    return (
      <div className="space-y-4">
        {renderStandaloneBackBar(ui.moduleFatwasTitle)}
        <VerifiedFatwasWorkspace
          initialCategory={view.initialCategory}
          initialFatwaId={view.initialFatwaId}
        />
      </div>
    );
  }

  if (view.kind === 'fiqh_sunnah') {
    return (
      <FiqhSunnahWorkspace
        initialMode={view.initialMode}
        initialChapterId={sunnahTargetChapterId}
        onBackToHub={goToFiqhHub}
        onGoHome={() => navigate({ view: 'home' })}
      />
    );
  }

  if (view.kind === 'traveler') {
    return (
      <div className="space-y-4">
        {renderStandaloneBackBar(ui.openTravelerGuide)}
        <TravelerFiqhGuidePanel />
      </div>
    );
  }

  if (view.kind === 'kitab_al_umm') {
    const cUi = CLASSICAL_BOOK_UI_9[locale] || CLASSICAL_BOOK_UI_9.ar;
    return (
      <div className="space-y-4">
        {renderStandaloneBackBar(cUi.bookBadgeUmm)}
        <ClassicalFiqhBookWorkspace bookId="kitab-al-umm" initialItemId={view.initialItemId} />
      </div>
    );
  }

  if (view.kind === 'ghazali_ihya_fiqh') {
    const cUi = CLASSICAL_BOOK_UI_9[locale] || CLASSICAL_BOOK_UI_9.ar;
    return (
      <div className="space-y-4">
        {renderStandaloneBackBar(cUi.bookBadgeGhazali)}
        <ClassicalFiqhBookWorkspace
          bookId="ghazali-ihya-fiqh"
          initialItemId={view.initialItemId}
        />
      </div>
    );
  }

  if (view.kind === 'tools') {
    return (
      <div className="space-y-4">
        {renderStandaloneBackBar(ui.moduleToolsTitle)}

        {/* Quick Clean Selector for Traveler Guide right above Calculators & Hajj */}
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-sm font-bold text-[var(--text-primary)]">
              {isAr ? 'هل تبحث عن دليل فقه المسافر والمغترب؟' : 'Looking for the Traveler & Abroad Fiqh Guide?'}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              {isAr
                ? 'أحكام القصر والجمع والصلاة في الطائرة واتجاه القبلة في السفر والغربة.'
                : 'Shortening and combining prayers, praying on flights, and practical guidance abroad.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'traveler-fiqh' })}
            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plane className="w-3.5 h-3.5" />
            <span>{ui.openTravelerGuide}</span>
          </button>
        </div>

        <FiqhCalculatorsWorkspace initialTab={view.initialTab} />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2: DEDICATED MODULE TOPIC LIST PAGE (SCROLL TOP 0, ZERO SIBLING TABS)
  // =========================================================================
  if (view.kind === 'module_list') {
    const modId = view.moduleId;
    const modChapters = FIQH_DAILY_CHAPTERS.filter((c) => c.moduleId === modId);
    const modTitle =
      modId === 'daily'
        ? ui.moduleDailyTitle
        : modId === 'janazah'
          ? ui.moduleJanazahTitle
          : modId === 'contemporary_finance'
            ? ui.moduleFinanceTitle
            : modId === 'contemporary_medical'
              ? ui.moduleMedicalTitle
              : ui.moduleFamilyTitle;
    const modDesc =
      modId === 'daily'
        ? ui.moduleDailyDesc
        : modId === 'janazah'
          ? ui.moduleJanazahDesc
          : modId === 'contemporary_finance'
            ? ui.moduleFinanceDesc
            : modId === 'contemporary_medical'
              ? ui.moduleMedicalDesc
              : ui.moduleFamilyDesc;

    const q = searchQuery.trim().toLowerCase();
    const filtered = !q
      ? modChapters
      : modChapters.filter((ch) => {
          const hay = [
            ch.title.ar,
            ch.title.en,
            ch.title[locale] || '',
            ch.subtitleAr,
            ch.subtitleEn,
            ch.editorialSummaryAr,
            ...ch.keywords,
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        });

    return (
      <div className="space-y-4">
        {renderStandaloneBackBar(modTitle)}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                {formatDigits(modChapters.length, isAr)} {ui.chaptersWord}
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                {modTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {modDesc}
              </p>
            </div>

            <div className="relative w-full sm:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full min-h-[40px] ps-9 pe-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center space-y-3">
              <p className="text-sm text-[var(--text-secondary)]">{ui.noResults}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
              >
                {ui.resetSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((ch, idx) => {
                const isLastRead = lastFiqhProgress?.itemId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() =>
                      navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: ch.id })
                    }
                    className={`group text-start rounded-2xl border p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      isLastRead
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/8'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[var(--accent-secondary)] tabular-nums">
                          {isAr
                            ? `الباب ${formatDigits(idx + 1, true)}`
                            : `Chapter ${idx + 1}`}
                        </span>
                        {isLastRead && (
                          <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                            · {ui.lastReadBadge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                        {ch.title[locale] || (isAr ? ch.title.ar : ch.title.en)}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                        {isAr ? ch.subtitleAr : ch.summaryByLocale[locale] || ch.subtitleEn}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span className="text-[var(--text-muted)] font-normal break-words leading-snug max-w-[65%]">
                        {isAr ? ch.quranEvidences[0]?.surahNameAr : ch.quranEvidences[0]?.surahNameEn}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <span>{isAr ? 'اقرأ الشرح الكامل' : 'Read Full Guide'}</span>
                        <NextIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3: DEDICATED SINGLE-CHAPTER READER (FULL FOCUS, TOP ACTION TOOLBAR)
  // =========================================================================
  const activeChapter = view.chapter;
  const parentModChapters = FIQH_DAILY_CHAPTERS.filter(
    (c) => c.moduleId === activeChapter.moduleId
  );
  const currentIdx = parentModChapters.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = currentIdx > 0 ? parentModChapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < parentModChapters.length - 1
      ? parentModChapters[currentIdx + 1]
      : null;

  const parentModuleTitle =
    activeChapter.moduleId === 'daily'
      ? ui.moduleDailyTitle
      : activeChapter.moduleId === 'janazah'
        ? ui.moduleJanazahTitle
        : activeChapter.moduleId === 'contemporary_finance'
          ? ui.moduleFinanceTitle
          : activeChapter.moduleId === 'contemporary_medical'
            ? ui.moduleMedicalTitle
            : ui.moduleFamilyTitle;

  const speechSegments = buildFiqhSpeechSegments(activeChapter, locale);
  const fullPlainSpeechText = isAr
    ? `${activeChapter.title.ar}. ${activeChapter.subtitleAr}. ${activeChapter.steps
        .map((s) => `${s.titleAr}: ${s.detailAr}`)
        .join(' ')} ${activeChapter.editorialSummaryAr}`
    : `${activeChapter.title.en}. ${activeChapter.subtitleEn}. ${activeChapter.steps
        .map((s) => `${s.titleEn}: ${s.detailEn}`)
        .join(' ')} ${activeChapter.editorialSummaryEn}`;

  const handleCopyChapter = async () => {
    const text = isAr
      ? [
          activeChapter.title.ar,
          activeChapter.subtitleAr,
          '',
          ...activeChapter.quranEvidences.map((q) => `﴿${q.arabicText}﴾ (${q.surahNameAr}: ${q.ayah})`),
          '',
          `${activeChapter.hadithEvidence.narratorAr}: ${activeChapter.hadithEvidence.arabicText} (${activeChapter.hadithEvidence.sourceAr})`,
          '',
          activeChapter.rulingTitleAr,
          ...activeChapter.steps.map((s) => `- ${s.titleAr}: ${s.detailAr}`),
          '',
          activeChapter.editorialSummaryAr,
          '— موسوعة الزاهد',
        ].join('\n')
      : [
          activeChapter.title.en,
          activeChapter.subtitleEn,
          '',
          ...activeChapter.steps.map((s) => `- ${s.titleEn}: ${s.detailEn}`),
          '',
          activeChapter.editorialSummaryEn,
          '— Al-Zahid Encyclopedia',
        ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(activeChapter.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === activeChapter.id ? null : cur)), 1800);
    } catch {
      // ignore
    }
  };

  const handleOpenInStudio = () => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? `الفقه والشريعة · ${activeChapter.title.ar}`
          : `Fiqh & Shariah · ${activeChapter.title.en}`,
        mainText: isAr ? activeChapter.studioQuoteAr : activeChapter.studioQuoteEn,
        source: isAr
          ? `${activeChapter.references[0]?.bookAr || 'موسوعة الزاهد'}`
          : `${activeChapter.references[0]?.bookEn || 'Al-Zahid Encyclopedia'}`,
        isQuranText: activeChapter.studioQuoteAr.includes('﴿'),
        lockedContent: true,
      },
      navigate
    );
  };

  return (
    <div className="space-y-4">
      {/* Secondary Emerald Sub-Section Bar + Navigation Rail */}
      <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
          <button
            type="button"
            onClick={() => goToModule(activeChapter.moduleId)}
            className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 hover:underline break-words leading-snug cursor-pointer"
          >
            {parentModuleTitle}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => goToModule(activeChapter.moduleId)}
            className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.backToList}</span>
          </button>

          <button
            type="button"
            onClick={goToFiqhHub}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
          >
            {ui.backToHub}
          </button>

          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.homeBtn}</span>
          </button>
        </div>
      </div>

      {/* Compact Prev/Next Bar */}
      <nav className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2">
        <button
          type="button"
          disabled={!prevChapter}
          onClick={() =>
            prevChapter &&
            navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: prevChapter.id })
          }
          className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
        >
          <BackIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{ui.prevChapter}</span>
        </button>

        <span className="px-2 text-xs font-bold text-[var(--text-muted)] tabular-nums">
          {formatDigits(currentIdx + 1, isAr)} / {formatDigits(parentModChapters.length, isAr)}
        </span>

        <button
          type="button"
          disabled={!nextChapter}
          onClick={() =>
            nextChapter &&
            navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: nextChapter.id })
          }
          className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
        >
          <span>{ui.nextChapter}</span>
          <NextIcon className="w-3.5 h-3.5 shrink-0" />
        </button>
      </nav>

      {/* Dedicated Focused Editorial Topic Reader (max-w-700px · 18px / 1.8 · 24px / 1.55 title) */}
      <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
        <div className="max-w-[700px] mx-auto space-y-6">
        {/* TOP ACTION TOOLBAR — STANDARD 2-ROW LAYOUT (ROW 1: LISTEN + COPY, ROW 2: SINGLE-LINE IMAGE · PDF · STUDIO) */}
        <EditorialActionToolbar
          speechId={`fiqh_chapter_${activeChapter.id}_${locale}`}
          speechText={fullPlainSpeechText}
          speechSegments={speechSegments}
          speechLang={locale}
          voiceStyle="scholar"
          onCopy={handleCopyChapter}
          copied={copiedId === activeChapter.id}
          copyLabel={ui.copyText}
          copiedLabel={ui.copied}
          exportRowLabel={ui.exportRowLabel}
          onExportImage={() => downloadFiqhCardPng(activeChapter, isAr)}
          exportImageLabel={ui.exportImage}
          onExportPdf={() => printFiqhChapterPdf(activeChapter, isAr)}
          exportPdfLabel={ui.exportPdf}
          onOpenStudio={handleOpenInStudio}
          openStudioLabel={ui.openStudio}
          audioHint={ui.jibrilAutoNote}
        />

        {/* Chapter Title & Subtitle */}
        <header className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <div className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
            {parentModuleTitle} ·{' '}
            {isAr
              ? `الباب ${formatDigits(currentIdx + 1, true)} من ${formatDigits(parentModChapters.length, true)}`
              : `Chapter ${currentIdx + 1} of ${parentModChapters.length}`}
          </div>
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-[1.55]">
            {activeChapter.title[locale] ||
              (isAr ? activeChapter.title.ar : activeChapter.title.en)}
          </h2>
          <p className="text-[18px] text-[var(--text-secondary)] leading-[1.8]">
            {isAr
              ? activeChapter.subtitleAr
              : activeChapter.summaryByLocale[locale] || activeChapter.subtitleEn}
          </p>
        </header>

        {/* LAYER 1: PRIMARY SCRIPTURAL EVIDENCE (QURAN + SAHIH SUNNAH VERBATIM) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-2">
              <BookOpen className="w-5 h-5 shrink-0" />
              <span>{ui.layer1Title}</span>
            </h3>
            <span className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
              {ui.layer1Badge}
            </span>
          </div>

          <div className="space-y-3">
            {activeChapter.quranEvidences.map((q, qIdx) => (
              <div
                key={`${q.surah}_${q.ayah}_${qIdx}`}
                className="rounded-2xl border border-[#C8A24A]/55 bg-[#FBF6E8] dark:bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5"
              >
                <div
                  dir="rtl"
                  className="font-scripture text-[21px] sm:text-2xl leading-[2.1] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold"
                >
                  ﴿{q.arabicText}﴾
                </div>
                {!isAr && (
                  <p className="text-[18px] text-[var(--text-secondary)] italic leading-[1.8]">
                    “{q.translationEn}”
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[13px]">
                  <span className="font-bold text-[#7A5208] dark:text-[#F0D27A] tabular-nums">
                    {isAr
                      ? `${q.surahNameAr} · الآية ${formatDigits(q.ayah, true)}${
                          q.endAyah ? `–${formatDigits(q.endAyah, true)}` : ''
                        }`
                      : `${q.surahNameEn} ${q.surah}:${q.ayah}${
                          q.endAyah ? `-${q.endAyah}` : ''
                        }`}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <QuranVerseTafsirButton
                      surah={q.surah}
                      ayah={q.ayah}
                      endAyah={q.endAyah}
                      surahNameAr={q.surahNameAr}
                      surahNameEn={q.surahNameEn}
                      arabicText={q.arabicText}
                      fallbackTranslationEn={q.translationEn}
                      compact
                    />
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          sessionStorage.setItem(
                            'zahed_quran_jump_target',
                            JSON.stringify({
                              surah: q.surah,
                              ayah: q.ayah,
                              launchMode: 'read_only',
                            })
                          );
                        } catch {
                          // ignore
                        }
                        navigate({ view: 'encyclopedia', slug: 'quran' });
                      }}
                      className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                    >
                      {ui.openInMushaf}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
              <span className="font-bold text-emerald-900 dark:text-emerald-300">
                {isAr
                  ? `من السنّة النبوية الصحيحة — ${activeChapter.hadithEvidence.narratorAr}`
                  : `Sahih Sunnah — ${activeChapter.hadithEvidence.narratorEn}`}
              </span>
              <span className="font-bold text-emerald-800 dark:text-emerald-300">
                {isAr
                  ? activeChapter.hadithEvidence.gradeAr
                  : activeChapter.hadithEvidence.gradeEn}
              </span>
            </div>
            <p
              dir={isAr ? 'rtl' : 'ltr'}
              className={
                isAr
                  ? 'font-editorial text-[18px] leading-[1.85] text-[var(--text-primary)]'
                  : 'text-[18px] leading-[1.8] text-[var(--text-primary)]'
              }
            >
              {isAr
                ? activeChapter.hadithEvidence.arabicText
                : activeChapter.hadithEvidence.translationEn}
            </p>
            <div className="text-[13px] font-semibold text-[var(--text-secondary)]">
              {isAr
                ? `التخريج والمصدر: ${activeChapter.hadithEvidence.sourceAr}`
                : `Citation: ${activeChapter.hadithEvidence.sourceEn}`}
            </div>
          </div>
        </section>

        {/* LAYER 2: STEP-BY-STEP FIQH & FOUR MADHHAB CONTEXT */}
        <section className="space-y-4 pt-3 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#7A5208] dark:text-[#F0D27A] shrink-0" />
              <span>
                {isAr ? activeChapter.rulingTitleAr : activeChapter.rulingTitleEn}
              </span>
            </h3>
            <span className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
              {ui.layer2Badge}
            </span>
          </div>

          <div className="space-y-3">
            {activeChapter.steps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2"
              >
                <h4 className="font-editorial text-[19px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-[1.55]">
                  {isAr ? step.titleAr : step.titleEn}
                </h4>
                <p className="text-[18px] text-[var(--text-primary)] leading-[1.8]">
                  {isAr ? step.detailAr : step.detailEn}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#C8A24A]/55 bg-[#FBF6E8] dark:bg-[var(--bg-canvas)]/70 p-4 space-y-1.5">
            <div className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A] flex items-center gap-1.5">
              <Compass className="w-4 h-4 shrink-0" />
              <span>{ui.madhhabLabel}</span>
            </div>
            <p className="text-[18px] text-[var(--text-primary)] leading-[1.8]">
              {isAr ? activeChapter.madhhabNoteAr : activeChapter.madhhabNoteEn}
            </p>
          </div>
        </section>

        {/* LAYER 3: PRACTICAL APPLICATION & COMMON MISTAKES */}
        <section className="space-y-3.5 pt-3 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>{ui.layer3Title}</span>
            </h3>
            <span className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
              {ui.layer3Badge}
            </span>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-4">
            <p className="text-[18px] text-[var(--text-primary)] leading-[1.8]">
              {isAr ? activeChapter.editorialSummaryAr : activeChapter.editorialSummaryEn}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)]">
              <div className="text-[13px] font-bold text-[#7A5208] dark:text-amber-300">
                {ui.mistakesHeading}
              </div>
              <ul className="space-y-2.5">
                {(isAr ? activeChapter.commonMistakesAr : activeChapter.commonMistakesEn).map(
                  (m, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[18px] text-[var(--text-primary)] leading-[1.8]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#7A5208] dark:text-amber-400 shrink-0 mt-1.5" />
                      <span>{m}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Optional Direct Tool Bridge (Zakah / Inheritance / Hajj / Traveler) */}
            {activeChapter.linkedTool && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (activeChapter.linkedTool === 'zakah') {
                      navigate({ view: 'zakah' });
                    } else if (activeChapter.linkedTool === 'inheritance') {
                      navigate({ view: 'inheritance' });
                    } else if (activeChapter.linkedTool === 'hajj-umrah') {
                      navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'hajj-umrah' });
                    } else {
                      navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'traveler-fiqh' });
                    }
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[14px] font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  <span>
                    {activeChapter.linkedTool === 'zakah'
                      ? ui.openZakahCalc
                      : activeChapter.linkedTool === 'inheritance'
                        ? ui.openInheritanceCalc
                        : activeChapter.linkedTool === 'hajj-umrah'
                          ? ui.openHajjGuide
                          : ui.openTravelerGuide}
                  </span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Verified References */}
        <footer className="pt-3 border-t border-[var(--border-hairline)] space-y-2.5">
          <div className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
            {ui.referencesHeading}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeChapter.references.map((ref, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-3.5 py-2.5 text-[13px] space-y-0.5"
              >
                <div className="font-bold text-[var(--text-primary)]">
                  {isAr ? ref.bookAr : ref.bookEn}
                </div>
                <div className="text-[var(--text-secondary)]">
                  {isAr ? ref.authorAr : ref.authorEn}
                </div>
              </div>
            ))}
          </div>
        </footer>
        </div>
      </article>
    </div>
  );
};
