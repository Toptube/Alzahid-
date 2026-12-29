import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileDown,
  Heart,
  Home,
  Image as ImageIcon,
  Landmark,
  Palette,
  Scale,
  Search,
  ShieldCheck,
  Sun,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  AQIDAH_CHAPTERS,
  AQIDAH_UI_LOCALES,
  type AqidahChapter,
  type AqidahModuleId,
} from '../../data/aqidahEncyclopediaData';
import { ASMA_UL_HUSNA } from '../../data/asmaUlHusnaData';
import { NAWAWI_FORTY_EXPLAINED } from '../../data/nawawiFortyData';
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
import { AsmaUlHusnaWorkspace } from './AsmaUlHusnaWorkspace';
import { NawawiFortyWorkspace } from './NawawiFortyWorkspace';

interface AqidahEncyclopediaWorkspaceProps {
  initialChapterId?: string;
}

type AqidahViewState =
  | { kind: 'hub' }
  | { kind: 'module_list'; moduleId: AqidahModuleId }
  | { kind: 'chapter_reader'; chapter: AqidahChapter }
  | { kind: 'asma'; initialNameNumber?: number; initialTab?: 'encyclopedia' | 'pairings' | 'memorization' | 'quiz' }
  | { kind: 'nawawi'; hadithNumber?: number };

const MODULE_BRANCH_ID: Record<AqidahModuleId, string> = {
  pillars: 'aqidah-pillars',
  texts: 'aqidah-texts',
  destiny: 'aqidah-destiny',
};

const MODULE_META: Record<
  AqidahModuleId,
  { icon: React.ComponentType<{ className?: string }>; badgeTone: string }
> = {
  pillars: {
    icon: Compass,
    badgeTone:
      'bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
  },
  texts: {
    icon: BookOpenCheck,
    badgeTone:
      'bg-amber-500/12 text-amber-900 dark:text-amber-300 border-amber-500/35',
  },
  destiny: {
    icon: Heart,
    badgeTone:
      'bg-sky-500/12 text-sky-900 dark:text-sky-300 border-sky-500/30',
  },
};

function resolveAqidahView(branchId?: string): AqidahViewState {
  if (!branchId || branchId === 'all') return { kind: 'hub' };
  if (branchId === 'aqidah-asma' || branchId === 'asma') return { kind: 'asma' };
  if (branchId === 'aqidah-asma:pairings' || branchId === 'asma-pairings') {
    return { kind: 'asma', initialTab: 'pairings' };
  }
  if (branchId.startsWith('asma:') || branchId.startsWith('asma-')) {
    const rawNum = Number(branchId.replace(/^asma[:-]/, ''));
    return {
      kind: 'asma',
      initialNameNumber: Number.isFinite(rawNum) && rawNum >= 1 && rawNum <= 99 ? rawNum : undefined,
    };
  }
  if (branchId === 'nawawi' || branchId === 'nawawi-forty') return { kind: 'nawawi' };
  if (branchId.startsWith('nawawi-')) {
    const num = Number(branchId.replace('nawawi-', ''));
    return { kind: 'nawawi', hadithNumber: Number.isFinite(num) && num >= 1 ? num : undefined };
  }
  if (branchId === 'aqidah-pillars') return { kind: 'module_list', moduleId: 'pillars' };
  if (branchId === 'aqidah-texts') return { kind: 'module_list', moduleId: 'texts' };
  if (branchId === 'aqidah-destiny' || branchId === 'aqidah-questions') {
    return { kind: 'module_list', moduleId: 'destiny' };
  }
  const exactChapter = AQIDAH_CHAPTERS.find((c) => c.id === branchId);
  if (exactChapter) return { kind: 'chapter_reader', chapter: exactChapter };
  return { kind: 'hub' };
}

function buildOrderedSpeechSegments(
  chapter: AqidahChapter,
  activeLocale: string
): SpeechSegment[] {
  const segs: SpeechSegment[] = [];
  const isAr = activeLocale === 'ar';

  if (isAr) {
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `${chapter.title.ar}. ${chapter.subtitleAr}. أولاً: الدليل النقلي الأصلي من كتاب الله عز وجل.`,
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
      text: `ومن السنة النبوية الصحيحة، عن ${chapter.hadithEvidence.narratorAr}: ${chapter.hadithEvidence.arabicText}. المصدر: ${chapter.hadithEvidence.sourceAr}.`,
    });

    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `ثانياً: ${chapter.rationalProofTitleAr}. ${chapter.rationalProofParagraphsAr.join(' ')}`,
    });

    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `ثالثاً: التبسيط التحريري والأثر الإيماني في الحياة. ${chapter.editorialSummaryAr} ومن أبرز ثمرات هذا الأصل الإيماني: ${chapter.spiritualFruitsAr.join('، ')}.`,
    });
    return segs;
  }

  // Non-Arabic locales: speak explanations natively in activeLocale + Sheikh Jibril verbatim Arabic Quran recitation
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
    text: `From the authentic Sunnah, narrated by ${chapter.hadithEvidence.narratorEn}: ${chapter.hadithEvidence.translationEn}. Source: ${chapter.hadithEvidence.sourceEn}.`,
  });

  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `Second, ${chapter.rationalProofTitleEn}. ${chapter.rationalProofParagraphsEn.join(' ')}`,
  });

  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `Third, practical reflection and spiritual fruits. ${chapter.editorialSummaryEn} ${chapter.spiritualFruitsEn.join('. ')}.`,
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

function downloadAqidahCardPng(chapter: AqidahChapter, isAr: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, '#0D2F2D');
  grad.addColorStop(0.55, '#123F3C');
  grad.addColorStop(1, '#081D1B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = 'rgba(201, 162, 74, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, 996, 1266);
  ctx.strokeStyle = 'rgba(201, 162, 74, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 58, 964, 1234);

  ctx.textAlign = 'center';
  ctx.direction = isAr ? 'rtl' : 'ltr';

  ctx.fillStyle = '#E6C77A';
  ctx.font = 'bold 30px "Amiri", "Cairo", serif';
  ctx.fillText(
    isAr
      ? 'موسوعة الزاهد · العقيدة الوسطية الأزهرية'
      : 'Al-Zahid · Al-Azhar Balanced Creed',
    540,
    130
  );

  ctx.strokeStyle = 'rgba(230, 199, 122, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(320, 158);
  ctx.lineTo(760, 158);
  ctx.stroke();

  ctx.fillStyle = '#FBF7EE';
  ctx.font = 'bold 46px "Amiri", "Cairo", serif';
  const titleLines = wrapCanvasLines(
    ctx,
    isAr ? chapter.title.ar : chapter.title.en,
    880
  ).slice(0, 3);
  let y = 230;
  for (const line of titleLines) {
    ctx.fillText(line, 540, y);
    y += 66;
  }

  const firstQuran = chapter.quranEvidences[0];
  if (firstQuran) {
    y += 18;
    ctx.fillStyle = 'rgba(251, 247, 238, 0.08)';
    ctx.fillRect(96, y - 40, 888, 220);
    ctx.strokeStyle = 'rgba(201, 162, 74, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(96, y - 40, 888, 220);

    ctx.fillStyle = '#E6C77A';
    ctx.font = 'bold 38px "Amiri", serif';
    const qLines = wrapCanvasLines(
      ctx,
      isAr ? `﴿${firstQuran.arabicText}﴾` : `"${firstQuran.translationEn}"`,
      820
    ).slice(0, 3);
    let qy = y + 26;
    for (const ql of qLines) {
      ctx.fillText(ql, 540, qy);
      qy += 52;
    }
    ctx.fillStyle = 'rgba(251, 247, 238, 0.78)';
    ctx.font = '600 24px "Cairo", sans-serif';
    ctx.fillText(
      isAr
        ? `${firstQuran.surahNameAr} · الآية ${formatDigits(firstQuran.ayah, true)}${
            firstQuran.endAyah ? `–${formatDigits(firstQuran.endAyah, true)}` : ''
          }`
        : `${firstQuran.surahNameEn} ${firstQuran.surah}:${firstQuran.ayah}${
            firstQuran.endAyah ? `-${firstQuran.endAyah}` : ''
          }`,
      540,
      y + 158
    );
    y += 235;
  }

  ctx.fillStyle = '#FBF7EE';
  ctx.font = '600 34px "Amiri", "Cairo", serif';
  const quoteLines = wrapCanvasLines(
    ctx,
    isAr ? chapter.studioQuoteAr : chapter.studioQuoteEn,
    860
  ).slice(0, 6);
  y += 42;
  for (const line of quoteLines) {
    ctx.fillText(line, 540, y);
    y += 56;
  }

  const primaryRef = chapter.references[0];
  ctx.fillStyle = '#E6C77A';
  ctx.font = 'bold 24px "Cairo", sans-serif';
  if (primaryRef) {
    ctx.fillText(
      isAr
        ? `المصدر: ${primaryRef.bookAr} — ${primaryRef.authorAr}`
        : `Source: ${primaryRef.bookEn} — ${primaryRef.authorEn}`,
      540,
      1185
    );
  }

  ctx.fillStyle = 'rgba(251, 247, 238, 0.72)';
  ctx.font = '600 22px "Cairo", sans-serif';
  ctx.fillText(
    isAr ? 'الزاهد · موسوعة المعرفة الإسلامية الموثّقة' : 'Al-Zahid · Verified Islamic Encyclopedia',
    540,
    1245
  );

  const link = document.createElement('a');
  link.download = `alzahid-aqidah-${chapter.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printAqidahChapterPdf(chapter: AqidahChapter, isAr: boolean): void {
  const quranHtml = chapter.quranEvidences
    .map(
      (q) => `
      <div class="verse-box">
        <div class="verse-ar">﴿${escapeHtml(q.arabicText)}﴾</div>
        <div class="verse-ref">${escapeHtml(
          isAr
            ? `${q.surahNameAr} — الآية ${formatDigits(q.ayah, true)}${
                q.endAyah ? ` إلى ${formatDigits(q.endAyah, true)}` : ''
              }`
            : `${q.surahNameEn} ${q.surah}:${q.ayah}${q.endAyah ? `-${q.endAyah}` : ''}`
        )}</div>
        ${!isAr ? `<div class="verse-en">${escapeHtml(q.translationEn)}</div>` : ''}
      </div>`
    )
    .join('');

  const rationalHtml = (isAr ? chapter.rationalProofParagraphsAr : chapter.rationalProofParagraphsEn)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  const fruitsHtml = (isAr ? chapter.spiritualFruitsAr : chapter.spiritualFruitsEn)
    .map((f) => `<li>${escapeHtml(f)}</li>`)
    .join('');

  const refsHtml = chapter.references
    .map(
      (r) =>
        `<li><strong>${escapeHtml(isAr ? r.bookAr : r.bookEn)}</strong> — ${escapeHtml(
          isAr ? r.authorAr : r.authorEn
        )} (${escapeHtml(isAr ? r.eraAr : r.eraEn)})</li>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${isAr ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(isAr ? chapter.title.ar : chapter.title.en)} — الزاهد</title>
  <style>
    @page { size: A4; margin: 18mm; }
    body { font-family: "Amiri", "Cairo", Georgia, serif; color: #162221; line-height: 1.8; font-size: 14px; }
    .header { border-bottom: 2px solid #C9A24A; padding-bottom: 12px; margin-bottom: 18px; }
    .kicker { color: #8A6A22; font-weight: 700; font-size: 12px; margin-bottom: 4px; }
    h1 { margin: 0 0 6px; font-size: 22px; color: #0F3A37; }
    .sub { color: #4A5A59; margin: 0; font-size: 13px; }
    h2 { font-size: 16px; color: #0F3A37; border-inline-start: 4px solid #C9A24A; padding-inline-start: 10px; margin: 18px 0 10px; }
    .verse-box { background: #F8F4EA; border: 1px solid #E3D4AE; border-radius: 8px; padding: 12px 14px; margin-bottom: 10px; }
    .verse-ar { font-size: 18px; color: #0D2F2D; font-weight: 700; line-height: 2; }
    .verse-ref { font-size: 12px; color: #8A6A22; margin-top: 4px; font-weight: 700; }
    .verse-en { font-size: 13px; color: #3A4B49; margin-top: 6px; }
    .hadith-box { background: #F3F8F7; border: 1px solid #C8DDD9; border-radius: 8px; padding: 12px 14px; margin-top: 10px; }
    .layer-box { background: #FFFFFF; border: 1px solid #DDD6C5; border-radius: 8px; padding: 12px 14px; margin-bottom: 12px; }
    ul { margin: 6px 0; padding-inline-start: 20px; }
    li { margin-bottom: 5px; }
    .footer { margin-top: 22px; border-top: 1px solid #DDD6C5; padding-top: 10px; font-size: 11px; color: #5C6B69; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <div class="kicker">${isAr ? 'موسوعة الزاهد · العقيدة الوسطية على منهج الأزهر الشريف' : 'Al-Zahid · Al-Azhar Balanced Creed Encyclopedia'}</div>
    <h1>${escapeHtml(isAr ? chapter.title.ar : chapter.title.en)}</h1>
    <p class="sub">${escapeHtml(isAr ? chapter.subtitleAr : chapter.subtitleEn)}</p>
  </div>
  <h2>${isAr ? 'أولاً: الدليل النقلي الأصلي (القرآن الكريم والسنة الصحيحة)' : 'Layer 1: Authentic Scriptural Evidence (Quran & Sahih Sunnah)'}</h2>
  ${quranHtml}
  <div class="hadith-box">
    <div><strong>${escapeHtml(isAr ? chapter.hadithEvidence.narratorAr : chapter.hadithEvidence.narratorEn)}</strong></div>
    <p>${escapeHtml(isAr ? chapter.hadithEvidence.arabicText : chapter.hadithEvidence.translationEn)}</p>
    <div class="verse-ref">${escapeHtml(isAr ? `${chapter.hadithEvidence.sourceAr} · ${chapter.hadithEvidence.gradeAr}` : `${chapter.hadithEvidence.sourceEn} · ${chapter.hadithEvidence.gradeEn}`)}</div>
  </div>
  <h2>${isAr ? `ثانياً: ${chapter.rationalProofTitleAr}` : `Layer 2: ${chapter.rationalProofTitleEn}`}</h2>
  <div class="layer-box">${rationalHtml}</div>
  <h2>${isAr ? 'ثالثاً: التبسيط التحريري والأثر الإيماني' : 'Layer 3: Editorial Simplification & Spiritual Fruits'}</h2>
  <div class="layer-box">
    <p>${escapeHtml(isAr ? chapter.editorialSummaryAr : chapter.editorialSummaryEn)}</p>
    <ul>${fruitsHtml}</ul>
  </div>
  <h2>${isAr ? 'المراجع المعتمدة في هذا الباب' : 'Verified Scholarly References'}</h2>
  <ul>${refsHtml}</ul>
  <div class="footer">${isAr ? 'موسوعة الزاهد — المعرفة الإسلامية الموثّقة' : 'Al-Zahid — Verified Islamic Knowledge Encyclopedia'}</div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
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

export const AqidahEncyclopediaWorkspace: React.FC<AqidahEncyclopediaWorkspaceProps> = ({
  initialChapterId,
}) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = AQIDAH_UI_LOCALES[locale] || AQIDAH_UI_LOCALES.ar;

  const view = useMemo(() => resolveAqidahView(initialChapterId), [initialChapterId]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const lastAqidahProgress = useMemo(() => getSectionReadingProgress('aqidah'), [view]);

  // Smooth scroll to top whenever moving between Hub, Module List, and Dedicated Topic Reader
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setSearchQuery('');
  }, [initialChapterId]);

  // Automatically record reading progress whenever user opens a dedicated chapter or sub-module
  useEffect(() => {
    if (view.kind === 'chapter_reader') {
      const ch = view.chapter;
      const modChapters = AQIDAH_CHAPTERS.filter((c) => c.moduleId === ch.moduleId);
      const pos = Math.max(1, modChapters.findIndex((c) => c.id === ch.id) + 1);
      const modTitleAr =
        ch.moduleId === 'pillars'
          ? 'أركان الإيمان الستة الكاملة'
          : ch.moduleId === 'texts'
            ? 'متون العقيدة الوسطية الأزهرية'
            : 'القدر والابتلاء والأنس بالله';
      const modTitleEn =
        ch.moduleId === 'pillars'
          ? 'Six Pillars of Iman'
          : ch.moduleId === 'texts'
            ? 'Al-Azhar Creed Texts'
            : 'Destiny, Trials & Nearness';

      recordReadingProgress({
        sectionId: 'aqidah',
        titleAr: ch.title.ar,
        titleEn: ch.title.en,
        subtitleAr: `العقيدة وعلوم الدين · ${modTitleAr} (باب ${formatDigits(pos, true)} من ${formatDigits(modChapters.length, true)})`,
        subtitleEn: `Creed & Sciences · ${modTitleEn} (Chapter ${pos} of ${modChapters.length})`,
        routePath: `/aqidah?branch=${encodeURIComponent(ch.id)}`,
        itemId: ch.id,
      });
    } else if (view.kind === 'asma') {
      recordReadingProgress({
        sectionId: 'aqidah',
        titleAr: 'أسماء الله الحسنى الـ ٩٩',
        titleEn: 'The 99 Beautiful Names of Allah',
        subtitleAr: 'العقيدة وعلوم الدين · تأملات موثّقة في أسماء الله وصفاته',
        subtitleEn: 'Creed & Sciences · Grounded study of the 99 Beautiful Names',
        routePath: '/aqidah?branch=aqidah-asma',
        itemId: 'aqidah-asma',
      });
    }
  }, [view]);

  const counts = useMemo(
    () => ({
      pillars: AQIDAH_CHAPTERS.filter((c) => c.moduleId === 'pillars').length,
      texts: AQIDAH_CHAPTERS.filter((c) => c.moduleId === 'texts').length,
      destiny: AQIDAH_CHAPTERS.filter((c) => c.moduleId === 'destiny').length,
      asma: ASMA_UL_HUSNA.length,
      nawawi: NAWAWI_FORTY_EXPLAINED.length,
    }),
    []
  );

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const PrevIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  const getModuleTitle = (modId: AqidahModuleId) =>
    modId === 'pillars'
      ? ui.modulePillars
      : modId === 'texts'
        ? ui.moduleTexts
        : ui.moduleDestiny;

  // =========================================================================
  // LEVEL 1: CLEAN SECTION HUB — 5 STANDALONE SUB-SECTIONS (NO CLUTTER!)
  // =========================================================================
  if (view.kind === 'hub') {
    const hubSections = [
      {
        id: 'aqidah-pillars',
        icon: Compass,
        title: ui.modulePillars,
        descAr:
          'الإيمان بالله، والملائكة، والكتب السماوية، والرسل الكرام، واليوم الآخر، والقدر خيره وشره — كاملة غير مختصرة.',
        descEn:
          'Complete deep exposition of all Six Pillars of Iman with Quranic verses, Sahih Sunnah, and rational proofs.',
        countLabel: isAr
          ? `${formatDigits(counts.pillars, true)} أبواب كاملة`
          : `${counts.pillars} complete chapters`,
        tone: 'from-emerald-950/10 to-transparent border-emerald-600/25',
      },
      {
        id: 'aqidah-texts',
        icon: BookOpenCheck,
        title: ui.moduleTexts,
        descAr:
          'العقيدة الطحاوية، جوهرة التوحيد وحاشية الباجوري، قواعد العقائد للغزالي، عقيدة المسلم، ومنهج الأزهر الوسطي.',
        descEn:
          'Al-Tahawiyyah, Jawharat al-Tawhid & Al-Bajuri, Imam al-Ghazali, Shaltout, and Al-Azhar balanced methodology.',
        countLabel: isAr
          ? `${formatDigits(counts.texts, true)} متون ومراجع`
          : `${counts.texts} foundational texts`,
        tone: 'from-amber-900/10 to-transparent border-amber-600/25',
      },
      {
        id: 'aqidah-destiny',
        icon: Heart,
        title: ui.moduleDestiny,
        descAr:
          'حكمة الابتلاء، والتوفيق بين القدر وحرية الاختيار، والمحبة والأنس بالله، وضوابط الوسطية ورفض التكفير.',
        descEn:
          'Wisdom of trials, harmony of Qadar and human free will, intimacy with Allah, and firm rejection of extremism.',
        countLabel: isAr
          ? `${formatDigits(counts.destiny, true)} أبواب معمّقة`
          : `${counts.destiny} deep studies`,
        tone: 'from-sky-900/10 to-transparent border-sky-600/25',
      },
      {
        id: 'aqidah-asma',
        icon: Sun,
        title: isAr ? 'أسماء الله الحسنى الـ ٩٩' : 'The 99 Beautiful Names of Allah',
        descAr:
          'تأملات موثّقة في أسماء الله وصفاته بالمعاني والأدعية المأثورة والآيات القرآنية وبطاقات الاستوديو.',
        descEn:
          'Grounded contemplations of Allah’s 99 Names with authentic meanings, Quranic references, and personal duas.',
        countLabel: isAr
          ? `${formatDigits(counts.asma, true)} اسماً حسنى`
          : `${counts.asma} Names`,
        tone: 'from-yellow-900/10 to-transparent border-[var(--accent-gold-line)]',
      },
      {
        id: 'nawawi',
        icon: Landmark,
        title: isAr ? 'الأربعون النووية مشروحة' : 'Al-Nawawi’s Forty Hadith Explained',
        descAr:
          'جوامع الكلم وأصول الدين التي جمعها الإمام يحيى بن شرف النووي رحمه الله مشروحة وموثّقة بالصوت البشري.',
        descEn:
          'Complete explained collection of Imam an-Nawawi’s foundational Prophetic traditions with verified grading and audio.',
        countLabel: isAr
          ? `${formatDigits(counts.nawawi, true)} حديثاً مشروحاً`
          : `${counts.nawawi} explained hadiths`,
        tone: 'from-teal-900/10 to-transparent border-teal-600/25',
      },
    ];

    return (
      <div className="space-y-6">
        {/* Resume Where You Left Off inside Aqidah */}
        <ContinueReadingBanner sectionId="aqidah" />

        {/* Clean Hub Header */}
        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--zahed-gold)]/45 bg-[var(--zahed-gold)]/10 text-[11px] sm:text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.badge}</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {ui.heading}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-4xl">
              {ui.subheading}
            </p>
          </div>

          {/* Clean 5-Section Cards Grid — Tapping any card opens ONLY its standalone page */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {hubSections.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() =>
                    navigate({
                      view: 'encyclopedia',
                      slug: 'aqidah',
                      branchId: sec.id,
                    })
                  }
                  className={`group text-start rounded-2xl border bg-gradient-to-br ${sec.tone} bg-[var(--bg-canvas)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--zahed-gold)] hover:shadow-md transition-all cursor-pointer`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[11px] font-bold text-[var(--text-secondary)] tabular-nums">
                        {sec.countLabel}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                        {isAr ? `القسم ${formatDigits(idx + 1, true)}` : `Section ${idx + 1}`}
                      </div>
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors leading-snug">
                        {sec.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {isAr ? sec.descAr : sec.descEn}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span>{isAr ? 'افتح القسم مستقلاً' : 'Open Section'}</span>
                    <NextIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* 3-Layer Methodology Charter */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 flex flex-col sm:flex-row sm:items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
              <Scale className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                {ui.methodologyBannerTitle}
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {ui.methodologyBannerDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Quiet Link to Grand Scholars Library */}
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-sm font-bold text-[var(--text-primary)]">
              {ui.scholarsBannerTitle}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{ui.scholarsBannerDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'library' })}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Landmark className="w-4 h-4" />
            <span>{ui.openScholarsLibrary}</span>
          </button>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STANDALONE VIEW: 99 BEAUTIFUL NAMES OF ALLAH (NO SIBLING TABS!)
  // =========================================================================
  if (view.kind === 'asma') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
              {isAr ? 'أسماء الله الحسنى الـ ٩٩' : 'The 99 Beautiful Names of Allah'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'aqidah' })}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'العقيدة وعلوم الدين' : 'Creed Hub'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'الرئيسية' : 'Home'}</span>
            </button>
          </div>
        </div>

        <AsmaUlHusnaWorkspace
          initialNameNumber={view.initialNameNumber}
          initialTab={view.initialTab}
        />
      </div>
    );
  }

  // =========================================================================
  // STANDALONE VIEW: AL-NAWAWI FORTY HADITH (NO SIBLING TABS!)
  // =========================================================================
  if (view.kind === 'nawawi') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
              {isAr ? 'الأربعون النووية مشروحة' : 'Al-Nawawi’s Forty Hadith'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'aqidah' })}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'العقيدة وعلوم الدين' : 'Creed Hub'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'الرئيسية' : 'Home'}</span>
            </button>
          </div>
        </div>

        <NawawiFortyWorkspace initialHadithNumber={view.hadithNumber} />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2: DEDICATED MODULE TOPIC LIST (ONLY THIS MODULE'S TOPICS!)
  // =========================================================================
  if (view.kind === 'module_list') {
    const modId = view.moduleId;
    const modMeta = MODULE_META[modId];
    const ModIcon = modMeta.icon;
    const modTitle = getModuleTitle(modId);
    const modChapters = AQIDAH_CHAPTERS.filter((c) => c.moduleId === modId);
    const q = searchQuery.trim().toLowerCase();
    const visibleChapters = q
      ? modChapters.filter((ch) => {
          const hay = [
            ch.title.ar,
            ch.title.en,
            ch.title[locale] || '',
            ch.subtitleAr,
            ch.subtitleEn,
            ...ch.keywords,
            ...ch.references.map((r) => `${r.bookAr} ${r.authorAr}`),
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        })
      : modChapters;

    return (
      <div className="space-y-4">
        {/* Secondary Emerald Sub-Section Bar */}
        <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
              {modTitle}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'aqidah' })}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'العقيدة وعلوم الدين' : 'Creed Hub'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'الرئيسية' : 'Home'}</span>
            </button>
          </div>
        </div>

        {/* Focused Section Header + Search */}
        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${modMeta.badgeTone}`}
              >
                <ModIcon className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? `${formatDigits(modChapters.length, true)} أبواب موثّقة`
                    : `${modChapters.length} Verified Chapters`}
                </span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                {modTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {isAr
                  ? 'اضغط على أي موضوع ليُفتح لك في صفحته المستقلة كاملةً بالقراءة الصوتية والأدلة الموثّقة.'
                  : 'Select any topic to open its dedicated full-focus study page with verified evidences and audio.'}
              </p>
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full min-h-[42px] ps-9 pe-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          {/* Clean Topic Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleChapters.map((ch, idx) => {
              const isLastRead = lastAqidahProgress?.itemId === ch.id;
              const primaryRef = ch.references[0];
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() =>
                    navigate({
                      view: 'encyclopedia',
                      slug: 'aqidah',
                      branchId: ch.id,
                    })
                  }
                  className={`group text-start rounded-2xl border p-5 flex flex-col justify-between gap-3.5 transition-all cursor-pointer ${
                    isLastRead
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/10'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                        {isAr ? `الباب ${formatDigits(idx + 1, true)}` : `Chapter ${idx + 1}`}
                      </span>
                      {isLastRead && (
                        <span className="px-2 py-0.5 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-[10px] font-bold">
                          {isAr ? 'آخر باب قرأته' : 'Last read'}
                        </span>
                      )}
                    </div>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                      {ch.title[locale] || (isAr ? ch.title.ar : ch.title.en)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                      {isAr ? ch.subtitleAr : ch.summaryByLocale[locale] || ch.subtitleEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[var(--text-muted)] break-words leading-snug">
                      {primaryRef
                        ? isAr
                          ? primaryRef.bookAr
                          : primaryRef.bookEn
                        : ''}
                    </span>
                    <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 shrink-0">
                      <span>{isAr ? 'افتح الشرح كاملاً' : 'Open Study'}</span>
                      <NextIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3: DEDICATED FULL-FOCUS TOPIC READER PAGE (ZERO SCROLLING DOWN!)
  // =========================================================================
  const activeChapter = view.chapter;
  const parentModuleChapters = AQIDAH_CHAPTERS.filter(
    (c) => c.moduleId === activeChapter.moduleId
  );
  const activeIndex = Math.max(
    0,
    parentModuleChapters.findIndex((c) => c.id === activeChapter.id)
  );
  const prevChapter = activeIndex > 0 ? parentModuleChapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex < parentModuleChapters.length - 1
      ? parentModuleChapters[activeIndex + 1]
      : null;

  const speechSegments = buildOrderedSpeechSegments(activeChapter, locale);
  const fullPlainSpeechText = isAr
    ? [
        activeChapter.title.ar,
        activeChapter.subtitleAr,
        ...activeChapter.quranEvidences.map((q) => q.arabicText),
        activeChapter.hadithEvidence.arabicText,
        ...activeChapter.rationalProofParagraphsAr,
        activeChapter.editorialSummaryAr,
      ].join('\n\n')
    : [
        activeChapter.title.en,
        activeChapter.subtitleEn,
        activeChapter.hadithEvidence.translationEn,
        ...activeChapter.rationalProofParagraphsEn,
        activeChapter.editorialSummaryEn,
      ].join('\n\n');

  const handleCopyChapter = async () => {
    const lines = [
      isAr ? activeChapter.title.ar : activeChapter.title[locale] || activeChapter.title.en,
      isAr ? activeChapter.subtitleAr : activeChapter.subtitleEn,
      '',
      ...activeChapter.quranEvidences.map((q) =>
        isAr
          ? `﴿${q.arabicText}﴾ (${q.surahNameAr}: ${formatDigits(q.ayah, true)}${
              q.endAyah ? `–${formatDigits(q.endAyah, true)}` : ''
            })`
          : `"${q.translationEn}" (${q.surahNameEn} ${q.surah}:${q.ayah})`
      ),
      '',
      isAr
        ? `${activeChapter.hadithEvidence.narratorAr}: ${activeChapter.hadithEvidence.arabicText} (${activeChapter.hadithEvidence.sourceAr})`
        : `${activeChapter.hadithEvidence.narratorEn}: ${activeChapter.hadithEvidence.translationEn} (${activeChapter.hadithEvidence.sourceEn})`,
      '',
      ...(isAr
        ? activeChapter.rationalProofParagraphsAr
        : activeChapter.rationalProofParagraphsEn),
      '',
      isAr ? activeChapter.editorialSummaryAr : activeChapter.editorialSummaryEn,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedId(activeChapter.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleOpenInStudio = () => {
    const primaryRef = activeChapter.references[0];
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? `العقيدة الوسطية · ${activeChapter.title.ar}`
          : `Al-Azhar Creed · ${activeChapter.title[locale] || activeChapter.title.en}`,
        mainText: isAr ? activeChapter.studioQuoteAr : activeChapter.studioQuoteEn,
        source: isAr
          ? `${primaryRef.bookAr} — ${primaryRef.authorAr}`
          : `${primaryRef.bookEn} — ${primaryRef.authorEn}`,
        isQuranText: false,
        lockedContent: true,
      },
      navigate
    );
  };

  const modMeta = MODULE_META[activeChapter.moduleId];
  const ModIcon = modMeta.icon;
  const parentModuleTitle = getModuleTitle(activeChapter.moduleId);
  const parentBranchId = MODULE_BRANCH_ID[activeChapter.moduleId];

  return (
    <div className="space-y-4">
      {/* Secondary Emerald Sub-Section Indicator Bar */}
      <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
          <button
            type="button"
            onClick={() =>
              navigate({
                view: 'encyclopedia',
                slug: 'aqidah',
                branchId: parentBranchId,
              })
            }
            className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 hover:underline break-words leading-snug cursor-pointer"
          >
            {parentModuleTitle}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              navigate({
                view: 'encyclopedia',
                slug: 'aqidah',
                branchId: parentBranchId,
              })
            }
            className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'قائمة القسم' : 'Section List'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'aqidah' })}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
          >
            {isAr ? 'العقيدة وعلوم الدين' : 'Creed Hub'}
          </button>

          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'الرئيسية' : 'Home'}</span>
          </button>
        </div>
      </div>

      {/* Compact Prev / Next Chapter Switcher */}
      <nav className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2">
        <button
          type="button"
          disabled={!prevChapter}
          onClick={() =>
            prevChapter &&
            navigate({ view: 'encyclopedia', slug: 'aqidah', branchId: prevChapter.id })
          }
          className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
        >
          <PrevIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{ui.prevChapter}</span>
        </button>

        <span className="px-2 text-xs font-bold text-[var(--text-muted)] tabular-nums">
          {formatDigits(activeIndex + 1, isAr)} / {formatDigits(parentModuleChapters.length, isAr)}
        </span>

        <button
          type="button"
          disabled={!nextChapter}
          onClick={() =>
            nextChapter &&
            navigate({ view: 'encyclopedia', slug: 'aqidah', branchId: nextChapter.id })
          }
          className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
        >
          <span>{ui.nextChapter}</span>
          <NextIcon className="w-3.5 h-3.5 shrink-0" />
        </button>
      </nav>

      {/* Dedicated Full-Width Topic Article */}
      <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
        {/* TOP ACTION TOOLBAR — STANDARD 2-ROW LAYOUT (ROW 1: LISTEN + COPY, ROW 2: SINGLE-LINE IMAGE · PDF · STUDIO) */}
        <EditorialActionToolbar
          speechId={`aqidah_chapter_${activeChapter.id}_${locale}`}
          speechText={fullPlainSpeechText}
          speechSegments={speechSegments}
          speechLang={locale}
          voiceStyle="scholar"
          onCopy={handleCopyChapter}
          copied={copiedId === activeChapter.id}
          copyLabel={ui.copyText}
          copiedLabel={ui.copied}
          exportRowLabel={isAr ? 'حفظ وتصدير:' : 'Export:'}
          onExportImage={() => downloadAqidahCardPng(activeChapter, isAr)}
          exportImageLabel={ui.exportImage}
          onExportPdf={() => printAqidahChapterPdf(activeChapter, isAr)}
          exportPdfLabel={ui.exportPdf}
          onOpenStudio={handleOpenInStudio}
          openStudioLabel={ui.openStudio}
          audioHint={ui.jibrilAutoNote}
        />

        {/* Chapter Title & Subtitle */}
        <header className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold ${modMeta.badgeTone}`}
            >
              <ModIcon className="w-3.5 h-3.5" />
              <span>{parentModuleTitle}</span>
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
            {activeChapter.title[locale] ||
              (isAr ? activeChapter.title.ar : activeChapter.title.en)}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {isAr
              ? activeChapter.subtitleAr
              : activeChapter.summaryByLocale[locale] || activeChapter.subtitleEn}
          </p>
        </header>

        {/* LAYER 1: AUTHENTIC SCRIPTURAL EVIDENCE (QURAN + SAHIH SUNNAH VERBATIM) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-2">
              <BookOpen className="w-5 h-5 shrink-0" />
              <span>{ui.layer1Title}</span>
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30">
              {ui.layer1Badge}
            </span>
          </div>

          <div className="space-y-3">
            {activeChapter.quranEvidences.map((q, qIdx) => (
              <div
                key={`${q.surah}_${q.ayah}_${qIdx}`}
                className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5"
              >
                <div
                  dir="rtl"
                  className="font-scripture text-xl sm:text-2xl leading-[2.1] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold"
                >
                  ﴿{q.arabicText}﴾
                </div>
                {!isAr && (
                  <p className="text-sm text-[var(--text-secondary)] italic leading-relaxed">
                    “{q.translationEn}”
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <span className="font-bold text-[var(--accent-secondary)] tabular-nums">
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
                      {isAr ? 'افتح في المصحف الشريف' : 'Open in Mushaf'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-emerald-900 dark:text-emerald-300">
                {isAr
                  ? `من السنة النبوية الصحيحة — ${activeChapter.hadithEvidence.narratorAr}`
                  : `Sahih Sunnah — ${activeChapter.hadithEvidence.narratorEn}`}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-600/15 text-emerald-900 dark:text-emerald-200 font-bold text-[11px]">
                {isAr
                  ? activeChapter.hadithEvidence.gradeAr
                  : activeChapter.hadithEvidence.gradeEn}
              </span>
            </div>
            <p
              dir={isAr ? 'rtl' : 'ltr'}
              className={
                isAr
                  ? 'font-editorial text-base sm:text-lg leading-[2] text-[var(--text-primary)]'
                  : 'text-sm sm:text-base leading-relaxed text-[var(--text-primary)]'
              }
            >
              {isAr
                ? activeChapter.hadithEvidence.arabicText
                : activeChapter.hadithEvidence.translationEn}
            </p>
            <div className="text-xs font-semibold text-[var(--text-muted)]">
              {isAr
                ? `التخريج والمصدر: ${activeChapter.hadithEvidence.sourceAr}`
                : `Citation: ${activeChapter.hadithEvidence.sourceEn}`}
            </div>
          </div>
        </section>

        {/* LAYER 2: RATIONAL & AL-AZHAR SCHOLARLY PROOF */}
        <section className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
              <span>
                {isAr
                  ? activeChapter.rationalProofTitleAr
                  : activeChapter.rationalProofTitleEn}
              </span>
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/12 text-amber-900 dark:text-amber-300 border border-amber-500/35">
              {ui.layer2Badge}
            </span>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3.5">
            {(isAr
              ? activeChapter.rationalProofParagraphsAr
              : activeChapter.rationalProofParagraphsEn
            ).map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.95]"
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* LAYER 3: EDITORIAL SIMPLIFICATION & SPIRITUAL FRUITS */}
        <section className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Heart className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>{ui.layer3Title}</span>
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/12 text-sky-900 dark:text-sky-300 border border-sky-500/30">
              {ui.layer3Badge}
            </span>
          </div>

          <div className="rounded-2xl border border-sky-500/25 bg-sky-50/40 dark:bg-sky-950/15 p-4 sm:p-5 space-y-4">
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.9]">
              {isAr ? activeChapter.editorialSummaryAr : activeChapter.editorialSummaryEn}
            </p>

            <div className="space-y-2">
              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {ui.fruitsHeading}
              </div>
              <ul className="space-y-2">
                {(isAr
                  ? activeChapter.spiritualFruitsAr
                  : activeChapter.spiritualFruitsEn
                ).map((fruit, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-primary)] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                    <span>{fruit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* VERIFIED SCHOLARLY REFERENCES */}
        <section className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
          <h3 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Landmark className="w-4 h-4 text-[var(--zahed-gold)]" />
            <span>{ui.referencesHeading}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeChapter.references.map((ref, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-0.5"
              >
                <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  {isAr ? ref.bookAr : ref.bookEn}
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  {isAr ? ref.authorAr : ref.authorEn} ·{' '}
                  <span className="text-[var(--text-muted)]">
                    {isAr ? ref.eraAr : ref.eraEn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Prev / Next Chapter Navigation */}
        <footer className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={!prevChapter}
            onClick={() =>
              prevChapter &&
              navigate({ view: 'encyclopedia', slug: 'aqidah', branchId: prevChapter.id })
            }
            className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <PrevIcon className="w-4 h-4" />
            <span>
              {prevChapter
                ? isAr
                  ? prevChapter.title.ar
                  : prevChapter.title[locale] || prevChapter.title.en
                : ui.prevChapter}
            </span>
          </button>

          <button
            type="button"
            disabled={!nextChapter}
            onClick={() =>
              nextChapter &&
              navigate({ view: 'encyclopedia', slug: 'aqidah', branchId: nextChapter.id })
            }
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>
              {nextChapter
                ? isAr
                  ? nextChapter.title.ar
                  : nextChapter.title[locale] || nextChapter.title.en
                : ui.nextChapter}
            </span>
            <NextIcon className="w-4 h-4" />
          </button>
        </footer>
      </article>
    </div>
  );
};
