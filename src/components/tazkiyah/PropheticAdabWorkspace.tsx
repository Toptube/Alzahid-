import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Home,
  Search,
  Feather,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  PROPHETIC_ADAB_CHAPTERS,
  PROPHETIC_ADAB_GROUPS,
  PROPHETIC_ADAB_UI,
  type PropheticAdabChapter,
  type PropheticAdabGroupId,
} from '../../data/propheticAdabData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import {
  getSectionReadingProgress,
  recordReadingProgress,
} from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { PropheticAdabQuizPanel } from './PropheticAdabQuizPanel';

interface PropheticAdabWorkspaceProps {
  initialChapterId?: string;
  onBackToTazkiyah: () => void;
}

function buildAdabSpeechSegments(
  chapter: PropheticAdabChapter,
  activeLocale: string
): SpeechSegment[] {
  const isAr = activeLocale === 'ar';
  const q = chapter.quranEvidence;
  const segs: SpeechSegment[] = [];

  if (isAr) {
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `${chapter.title.ar}. ${chapter.subtitleAr}. أولاً: الشاهد القرآني. قال الله تعالى في ${q.surahNameAr}:`,
    });
    segs.push({
      kind: 'quran',
      ref: {
        surah: q.surah,
        fromAyah: q.ayah,
        toAyah: q.endAyah,
      },
    });
    for (const h of chapter.hadithEvidences) {
      segs.push({
        kind: 'tts',
        lang: 'ar',
        style: 'hadith',
        text: `ومن الهدي النبوي الصحيح، ${h.narratorAr}: ${h.arabicText} (${h.sourceAr}).`,
      });
    }
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `القاعدة النبوية الجامعة: ${chapter.goldenRuleAr}. ثانياً: الآداب النبوية العملية. ${chapter.etiquettes
        .map((e) => `${e.titleAr}. ${e.detailAr}`)
        .join(' ')} ثالثاً: الخلاصة اليومية. ${chapter.everydaySummaryAr}`,
    });
    return segs;
  }

  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `${chapter.title[activeLocale as keyof typeof chapter.title] || chapter.title.en}. ${chapter.subtitleEn}. First, the Quranic foundation from ${q.surahNameEn}:`,
  });
  segs.push({
    kind: 'quran',
    ref: {
      surah: q.surah,
      fromAyah: q.ayah,
      toAyah: q.endAyah,
    },
  });
  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `Meaning: ${q.translationEn}.`,
  });
  for (const h of chapter.hadithEvidences) {
    segs.push({
      kind: 'tts',
      lang: activeLocale,
      style: 'hadith',
      text: `${h.narratorEn}: ${h.translationEn} (${h.sourceEn}).`,
    });
  }
  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `Prophetic Golden Rule: ${chapter.goldenRuleEn}. Practical etiquettes: ${chapter.etiquettes
      .map((e) => `${e.titleEn}. ${e.detailEn}`)
      .join(' ')} Daily summary: ${chapter.everydaySummaryEn}`,
  });

  return segs;
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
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

function downloadAdabCardPng(chapter: PropheticAdabChapter, isAr: boolean): void {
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
    isAr ? 'موسوعة الزاهد · الآداب والأخلاق النبوية اليومية' : 'Al-Zahid · Prophetic Everyday Etiquette',
    540,
    118
  );

  ctx.fillStyle = '#F7F3E8';
  ctx.font = 'bold 40px "Amiri", Georgia, serif';
  const titleLines = wrapLines(ctx, isAr ? chapter.title.ar : chapter.title.en, 880);
  let y = 195;
  for (const ln of titleLines.slice(0, 2)) {
    ctx.fillText(ln, 540, y);
    y += 56;
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(88, y + 20, 904, 240);
  ctx.strokeStyle = 'rgba(217, 182, 107, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, y + 20, 904, 240);

  ctx.fillStyle = '#F2D89B';
  ctx.font = isAr ? 'bold 34px "Amiri", Georgia, serif' : 'italic 26px Georgia, serif';
  const quoteLines = wrapLines(ctx, isAr ? chapter.studioQuoteAr : chapter.studioQuoteEn, 830);
  let qy = y + 86;
  for (const ln of quoteLines.slice(0, 3)) {
    ctx.fillText(ln, 540, qy);
    qy += 52;
  }

  y += 318;
  ctx.fillStyle = '#FAF6EB';
  ctx.font = isAr ? '30px "Tajawal", sans-serif' : '24px Georgia, serif';
  const ruleLines = wrapLines(ctx, isAr ? chapter.goldenRuleAr : chapter.goldenRuleEn, 880);
  for (const ln of ruleLines.slice(0, 5)) {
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

function printAdabChapterPdf(chapter: PropheticAdabChapter, isAr: boolean): void {
  const dir = isAr ? 'rtl' : 'ltr';
  const title = isAr ? chapter.title.ar : chapter.title.en;
  const q = chapter.quranEvidence;

  const hadithsHtml = chapter.hadithEvidences
    .map(
      (h) => `
      <div class="box">
        <div><strong>${escapeHtml(isAr ? h.narratorAr : h.narratorEn)}</strong></div>
        <p>${escapeHtml(isAr ? h.arabicText : h.translationEn)}</p>
        <div class="ref">${escapeHtml(isAr ? `${h.sourceAr} · ${h.gradeAr}` : `${h.sourceEn} · ${h.gradeEn}`)}</div>
      </div>`
    )
    .join('');

  const practicesHtml = chapter.etiquettes
    .map(
      (e) => `
      <div class="box">
        <div class="title">${escapeHtml(isAr ? e.titleAr : e.titleEn)}</div>
        <p>${escapeHtml(isAr ? e.detailAr : e.detailEn)}</p>
      </div>`
    )
    .join('');

  const mistakesHtml = (isAr ? chapter.mistakesToAvoidAr : chapter.mistakesToAvoidEn)
    .map((m) => `<li>${escapeHtml(m)}</li>`)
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
    .box { background: #F7F4EC; border: 1px solid #DFD5BC; border-radius: 10px; padding: 14px 16px; margin: 10px 0; }
    .ayah { font-size: 20px; font-weight: bold; color: #0D3532; }
    .title { font-weight: bold; color: #0D3532; margin-bottom: 4px; }
    .ref { font-size: 12px; color: #8A6A2B; margin-top: 6px; font-weight: bold; }
    .footer { margin-top: 28px; font-size: 12px; color: #666; border-top: 1px solid #DDD; padding-top: 10px; text-align: center; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="sub">${escapeHtml(isAr ? chapter.subtitleAr : chapter.subtitleEn)}</div>
  <h2>${isAr ? 'أولاً: الأصل من القرآن الكريم والسنّة الصحيحة' : 'Layer 1: Quran & Sahih Sunnah'}</h2>
  <div class="box">
    <div class="ayah">﴿${escapeHtml(q.arabicText)}﴾</div>
    ${!isAr ? `<p>${escapeHtml(q.translationEn)}</p>` : ''}
    <div class="ref">${escapeHtml(isAr ? `${q.surahNameAr} — آية ${formatDigits(q.ayah, true)}` : `${q.surahNameEn} ${q.surah}:${q.ayah}`)}</div>
  </div>
  ${hadithsHtml}
  <div class="box"><strong>${isAr ? 'القاعدة النبوية الجامعة:' : 'Prophetic Golden Rule:'}</strong> ${escapeHtml(isAr ? chapter.goldenRuleAr : chapter.goldenRuleEn)}</div>
  <h2>${isAr ? 'ثانياً: الآداب النبوية العملية خطوة بخطوة' : 'Layer 2: Practical Etiquettes'}</h2>
  ${practicesHtml}
  <h2>${isAr ? 'ثالثاً: الخلاصة وتنبيهات الذوق والأدب' : 'Layer 3: Everyday Summary & Reminders'}</h2>
  <p>${escapeHtml(isAr ? chapter.everydaySummaryAr : chapter.everydaySummaryEn)}</p>
  <ul>${mistakesHtml}</ul>
  <div class="footer">${isAr ? 'موسوعة الزاهد — الآداب والأخلاق النبوية اليومية' : 'Al-Zahid — Prophetic Etiquette Encyclopedia'}</div>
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

export const PropheticAdabWorkspace: React.FC<PropheticAdabWorkspaceProps> = ({
  initialChapterId,
  onBackToTazkiyah,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = PROPHETIC_ADAB_UI[locale] || PROPHETIC_ADAB_UI.en;
  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  const [selectedGroup, setSelectedGroup] = useState<PropheticAdabGroupId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showQuiz, setShowQuiz] = useState<boolean>(initialChapterId === 'quiz');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(
    initialChapterId && initialChapterId !== 'quiz' ? initialChapterId : null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialChapterId === 'quiz') {
      setShowQuiz(true);
      setSelectedChapterId(null);
    } else if (initialChapterId) {
      setShowQuiz(false);
      setSelectedChapterId(initialChapterId);
    }
  }, [initialChapterId]);

  const activeChapter = useMemo(
    () =>
      selectedChapterId
        ? PROPHETIC_ADAB_CHAPTERS.find((c) => c.id === selectedChapterId) || null
        : null,
    [selectedChapterId]
  );

  const lastProgress = useMemo(() => getSectionReadingProgress('tazkiyah'), [activeChapter]);

  useEffect(() => {
    if (activeChapter) {
      recordReadingProgress({
        sectionId: 'tazkiyah',
        titleAr: activeChapter.title.ar,
        titleEn: activeChapter.title.en,
        subtitleAr: `موسوعة الآداب والأخلاق النبوية اليومية (باب ${formatDigits(activeChapter.order, true)} من ${formatDigits(PROPHETIC_ADAB_CHAPTERS.length, true)})`,
        subtitleEn: `Prophetic Etiquette Encyclopedia (Chapter ${activeChapter.order} of ${PROPHETIC_ADAB_CHAPTERS.length})`,
        routePath: `/encyclopedia/tazkiyah?branch=${encodeURIComponent(activeChapter.id)}`,
        itemId: activeChapter.id,
      });
    }
  }, [activeChapter]);

  const filteredChapters = useMemo(() => {
    const q = normalizeArabicText(searchQuery.trim());
    const qLow = searchQuery.trim().toLowerCase();
    return PROPHETIC_ADAB_CHAPTERS.filter((ch) => {
      if (selectedGroup !== 'all' && ch.group !== selectedGroup) return false;
      if (!q) return true;
      const hayAr = normalizeArabicText(
        `${ch.title.ar} ${ch.subtitleAr} ${ch.goldenRuleAr} ${ch.everydaySummaryAr} ${ch.keywords.join(' ')}`
      );
      const hayEn = `${ch.title[locale] || ch.title.en} ${ch.subtitleEn} ${ch.goldenRuleEn} ${ch.keywords.join(' ')}`.toLowerCase();
      return hayAr.includes(q) || hayEn.includes(qLow);
    });
  }, [selectedGroup, searchQuery, locale]);

  // =========================================================================
  // INTERACTIVE PROPHETIC ETIQUETTE QUIZ MODE (20 REAL-LIFE SCENARIOS)
  // =========================================================================
  if (showQuiz) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
              {isAr ? 'اختبار الآداب والأخلاق النبوية التفاعلي (٢٠ موقفاً)' : 'Interactive Prophetic Etiquette Quiz (20 Scenarios)'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setShowQuiz(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.backToAdabList}</span>
            </button>

            <button
              type="button"
              onClick={onBackToTazkiyah}
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
            >
              {ui.backToTazkiyah}
            </button>
          </div>
        </div>

        <PropheticAdabQuizPanel
          onOpenChapter={(chapterId) => {
            setShowQuiz(false);
            setSelectedChapterId(chapterId);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2: DEDICATED SINGLE-CHAPTER READER
  // =========================================================================
  if (activeChapter) {
    const currentIdx = PROPHETIC_ADAB_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
    const prevCh = currentIdx > 0 ? PROPHETIC_ADAB_CHAPTERS[currentIdx - 1] : null;
    const nextCh =
      currentIdx >= 0 && currentIdx < PROPHETIC_ADAB_CHAPTERS.length - 1
        ? PROPHETIC_ADAB_CHAPTERS[currentIdx + 1]
        : null;

    const speechSegments = buildAdabSpeechSegments(activeChapter, locale);
    const plainSpeechText = isAr
      ? `${activeChapter.title.ar}. ${activeChapter.subtitleAr}. ${activeChapter.goldenRuleAr}. ${activeChapter.everydaySummaryAr}`
      : `${activeChapter.title.en}. ${activeChapter.subtitleEn}. ${activeChapter.goldenRuleEn}. ${activeChapter.everydaySummaryEn}`;

    const handleCopy = async () => {
      const text = isAr
        ? [
            activeChapter.title.ar,
            activeChapter.subtitleAr,
            '',
            `﴿${activeChapter.quranEvidence.arabicText}﴾ (${activeChapter.quranEvidence.surahNameAr}: ${activeChapter.quranEvidence.ayah})`,
            '',
            ...activeChapter.hadithEvidences.map((h) => `${h.narratorAr}: ${h.arabicText} (${h.sourceAr})`),
            '',
            `القاعدة النبوية: ${activeChapter.goldenRuleAr}`,
            ...activeChapter.etiquettes.map((e) => `- ${e.titleAr}: ${e.detailAr}`),
            '',
            activeChapter.everydaySummaryAr,
            '— موسوعة الزاهد',
          ].join('\n')
        : [
            activeChapter.title.en,
            activeChapter.subtitleEn,
            '',
            `Golden Rule: ${activeChapter.goldenRuleEn}`,
            ...activeChapter.etiquettes.map((e) => `- ${e.titleEn}: ${e.detailEn}`),
            '',
            activeChapter.everydaySummaryEn,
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

    const q = activeChapter.quranEvidence;

    return (
      <div className="space-y-4">
        {/* Secondary Emerald Sub-Section Indicator Bar */}
        <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
            <button
              type="button"
              onClick={() => {
                setSelectedChapterId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 hover:underline break-words leading-snug cursor-pointer"
            >
              {ui.heading}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedChapterId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.backToAdabList}</span>
            </button>

            <button
              type="button"
              onClick={onBackToTazkiyah}
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
            >
              {ui.backToTazkiyah}
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.homeLabel}</span>
            </button>
          </div>
        </div>

        {/* Prev / Next Navigation Rail */}
        <nav className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2">
          <button
            type="button"
            disabled={!prevCh}
            onClick={() => {
              if (!prevCh) return;
              setSelectedChapterId(prevCh.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.prevChapter}</span>
          </button>

          <span className="px-2 text-xs font-bold text-[var(--text-muted)] tabular-nums">
            {formatDigits(currentIdx + 1, isAr)} / {formatDigits(PROPHETIC_ADAB_CHAPTERS.length, isAr)}
          </span>

          <button
            type="button"
            disabled={!nextCh}
            onClick={() => {
              if (!nextCh) return;
              setSelectedChapterId(nextCh.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <span>{ui.nextChapter}</span>
            <NextIcon className="w-3.5 h-3.5 shrink-0" />
          </button>
        </nav>

        {/* Full-Width Editorial Reader */}
        <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
          <EditorialActionToolbar
            speechId={`prophetic_adab_${activeChapter.id}_${locale}`}
            speechText={plainSpeechText}
            speechSegments={speechSegments}
            speechLang={locale}
            voiceStyle="scholar"
            onCopy={handleCopy}
            copied={copiedId === activeChapter.id}
            copyLabel={ui.copyLabel}
            copiedLabel={ui.copiedLabel}
            exportRowLabel={ui.exportRowLabel}
            onExportImage={() => downloadAdabCardPng(activeChapter, isAr)}
            exportImageLabel={ui.exportImage}
            onExportPdf={() => printAdabChapterPdf(activeChapter, isAr)}
            exportPdfLabel={ui.exportPdf}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr
                    ? `الآداب والأخلاق النبوية · ${activeChapter.title.ar}`
                    : `Prophetic Etiquette · ${activeChapter.title.en}`,
                  mainText: isAr ? activeChapter.studioQuoteAr : activeChapter.studioQuoteEn,
                  source: isAr
                    ? activeChapter.references[0]?.bookAr || 'موسوعة الزاهد'
                    : activeChapter.references[0]?.bookEn || 'Al-Zahid Encyclopedia',
                  isQuranText: false,
                },
                navigate
              )
            }
            openStudioLabel={ui.openStudio}
            audioHint={ui.jibrilAutoNote}
          />

          <header className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">
              {ui.heading} ·{' '}
              {isAr
                ? `الباب ${formatDigits(activeChapter.order, true)} من ${formatDigits(PROPHETIC_ADAB_CHAPTERS.length, true)}`
                : `Chapter ${activeChapter.order} of ${PROPHETIC_ADAB_CHAPTERS.length}`}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {activeChapter.title[locale] || (isAr ? activeChapter.title.ar : activeChapter.title.en)}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {isAr
                ? activeChapter.subtitleAr
                : activeChapter.summaryByLocale[locale] || activeChapter.subtitleEn}
            </p>
          </header>

          {/* LAYER 1: QURAN & SAHIH HADITHS */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {ui.layer1Title}
              </h3>
              <span className="text-xs font-bold text-[var(--accent-secondary)]">
                {ui.layer1Badge}
              </span>
            </div>

            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 space-y-3">
              <p
                dir="rtl"
                className="font-quran text-xl sm:text-2xl leading-[2.2] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]"
              >
                ﴿{q.arabicText}﴾
              </p>
              {!isAr && (
                <p className="text-sm italic text-[var(--text-secondary)] leading-relaxed">
                  “{q.translationEn}”
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {isAr
                    ? `${q.surahNameAr} — آية ${formatDigits(q.ayah, true)}${q.endAyah ? `–${formatDigits(q.endAyah, true)}` : ''}`
                    : `${q.surahNameEn} (${q.surah}:${q.ayah}${q.endAyah ? `–${q.endAyah}` : ''})`}
                </span>
                <QuranVerseTafsirButton
                  surah={q.surah}
                  ayah={q.ayah}
                  endAyah={q.endAyah}
                  surahNameAr={q.surahNameAr}
                  surahNameEn={q.surahNameEn}
                  arabicText={q.arabicText}
                  fallbackTranslationEn={q.translationEn}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {activeChapter.hadithEvidences.map((h, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2"
                >
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {isAr ? h.narratorAr : h.narratorEn}
                  </div>
                  <p className="font-editorial text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-relaxed">
                    {isAr ? h.arabicText : h.translationEn}
                  </p>
                  <div className="text-xs text-[var(--text-muted)] pt-1">
                    {isAr ? `${h.sourceAr} · ${h.gradeAr}` : `${h.sourceEn} · ${h.gradeEn}`}
                  </div>
                </div>
              ))}
            </div>

            {/* Prophetic Golden Rule */}
            <div className="rounded-2xl border border-[var(--zahed-gold)]/55 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 space-y-1.5">
              <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                <Feather className="w-4 h-4 shrink-0" />
                <span>{ui.goldenRuleLabel}</span>
              </div>
              <p className="font-editorial text-base sm:text-lg font-bold leading-relaxed">
                {isAr ? activeChapter.goldenRuleAr : activeChapter.goldenRuleEn}
              </p>
            </div>
          </section>

          {/* LAYER 2: PRACTICAL PROPHETIC ETIQUETTES STEP BY STEP */}
          <section className="space-y-4 pt-2 border-t border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {ui.layer2Title}
              </h3>
              <span className="text-xs font-bold text-[var(--accent-secondary)]">
                {ui.layer2Badge}
              </span>
            </div>

            <div className="space-y-3">
              {activeChapter.etiquettes.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 p-4 sm:p-5 space-y-1.5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {isAr ? item.titleAr : item.titleEn}
                      </h4>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {isAr ? item.detailAr : item.detailEn}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* LAYER 3: EVERYDAY SUMMARY, COMMON MISTAKES & SOURCES */}
          <section className="space-y-4 pt-2 border-t border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {ui.layer3Title}
              </h3>
              <span className="text-xs font-bold text-[var(--accent-secondary)]">
                {ui.layer3Badge}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[2] bg-[var(--bg-canvas)] rounded-2xl border border-[var(--border-hairline)] p-4 sm:p-5">
              {isAr ? activeChapter.everydaySummaryAr : activeChapter.everydaySummaryEn}
            </p>

            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/8 p-4 sm:p-5 space-y-2.5">
              <div className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-300 inline-flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{ui.mistakesHeading}</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
                {(isAr ? activeChapter.mistakesToAvoidAr : activeChapter.mistakesToAvoidEn).map(
                  (m, i) => (
                    <li key={i}>{m}</li>
                  )
                )}
              </ul>
            </div>

            <div className="pt-2 border-t border-[var(--border-hairline)] space-y-2">
              <div className="text-xs font-bold text-[var(--text-muted)] inline-flex items-center gap-1.5">
                <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)]" />
                <span>{ui.referencesHeading}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeChapter.references.map((r, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--text-secondary)]"
                  >
                    <strong className="text-[var(--text-primary)]">
                      {isAr ? r.bookAr : r.bookEn}
                    </strong>{' '}
                    — {isAr ? r.authorAr : r.authorEn}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: PROPHETIC ETIQUETTE DIRECTORY PAGE (10 CHAPTERS, 4 ARENAS)
  // =========================================================================
  return (
    <div className="space-y-4">
      {/* Secondary Emerald Indicator Bar */}
      <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
            {ui.heading}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onBackToTazkiyah}
            className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.backToTazkiyah}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer hover:border-[var(--zahed-gold)]"
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.homeLabel}</span>
          </button>
        </div>
      </div>

      <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="p-5 sm:p-7 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{ui.kicker}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
                {ui.heading}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 max-w-3xl leading-relaxed">
                {ui.subheading}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowQuiz(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
              >
                <Feather className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? 'اختبار الآداب النبوية التفاعلي (٢٠ موقفاً)'
                    : 'Interactive Etiquette Quiz (20)'}
                </span>
              </button>
              <ShareDirectLinkButton
                route={{ view: 'encyclopedia', slug: 'tazkiyah', branchId: 'prophetic-adab' }}
                title={isAr ? 'موسوعة الآداب والأخلاق النبوية اليومية — الزاهد' : 'Prophetic Etiquette Encyclopedia — Al-Zahid'}
                variant="onDark"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
            {PROPHETIC_ADAB_GROUPS.map((grp) => {
              const active = selectedGroup === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setSelectedGroup(grp.id)}
                  className={`min-h-[34px] px-3 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {grp.labels[locale] || grp.labels.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
          </div>

          {filteredChapters.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center space-y-3">
              <p className="text-sm text-[var(--text-secondary)]">{ui.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup('all');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
              >
                {ui.resetSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredChapters.map((ch) => {
                const isLastRead = lastProgress?.itemId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setSelectedChapterId(ch.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`group text-start rounded-2xl border p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      isLastRead
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/8'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[var(--accent-secondary)] tabular-nums">
                          {isAr
                            ? `الباب ${formatDigits(ch.order, true)}`
                            : `Chapter ${ch.order}`}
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
                      <span className="text-[var(--text-muted)] font-normal break-words leading-snug max-w-[60%]">
                        {isAr ? ch.quranEvidence.surahNameAr : ch.quranEvidence.surahNameEn}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <span>{ui.readFullChapter}</span>
                        <NextIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
