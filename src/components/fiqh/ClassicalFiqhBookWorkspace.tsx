import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Headphones,
  Library,
  Scale,
  Search,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  KITAB_AL_UMM_CHAPTERS,
  KITAB_AL_UMM_VOLUMES,
  type ClassicalFiqhChapter,
  type ClassicalFiqhVolume,
} from '../../data/kitabAlUmmData';
import {
  CLASSICAL_BOOK_UI_9,
  GHAZALI_COMPLETE_CHAPTERS,
  GHAZALI_COMPLETE_VOLUMES,
} from '../../data/ghazaliCompleteEncyclopediaData';
import { pickLoc8 } from '../../data/scholarsHelpers';
import {
  loadScholarBookmarkedChapters,
  loadScholarReadChapters,
  saveScholarBookmarkedChapters,
  saveScholarReadChapters,
} from '../../data/scholarsRegistry';
import { formatDigits } from '../../lib/arabicDigits';
import { requireSignedInForFeature } from '../../lib/guestAuthGate';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  stopOfflineSpeech,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';
import { recordReadingProgress } from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';

export type ClassicalBookId = 'kitab-al-umm' | 'ghazali-ihya-fiqh';

interface ClassicalFiqhBookWorkspaceProps {
  bookId: ClassicalBookId;
  initialItemId?: string;
}

type BookViewState =
  | { kind: 'hub' }
  | { kind: 'volume'; volume: ClassicalFiqhVolume }
  | { kind: 'chapter'; volume: ClassicalFiqhVolume; chapter: ClassicalFiqhChapter };

function resolveBookView(
  volumes: ClassicalFiqhVolume[],
  chapters: ClassicalFiqhChapter[],
  initialItemId?: string
): BookViewState {
  if (!initialItemId) return { kind: 'hub' };
  const vol = volumes.find((v) => v.id === initialItemId);
  if (vol) return { kind: 'volume', volume: vol };
  const ch = chapters.find((c) => c.id === initialItemId);
  if (ch) {
    const parentVol = volumes.find((v) => v.id === ch.volumeId) || volumes[0];
    return { kind: 'chapter', volume: parentVol, chapter: ch };
  }
  return { kind: 'hub' };
}

function buildClassicalSpeechSegments(
  chapter: ClassicalFiqhChapter,
  locale: string,
  translatedSections?: string[],
  translatedRulings?: string[]
): SpeechSegment[] {
  const segs: SpeechSegment[] = [];
  const isAr = locale === 'ar';

  if (isAr) {
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `${chapter.title.ar}. ${chapter.subtitle.ar}. أولاً: الأدلة من كتاب الله عز وجل.`,
    });
    for (const q of chapter.quranEvidence) {
      segs.push({
        kind: 'tts',
        lang: 'ar',
        style: 'scholar',
        text: `قال الله تعالى في ${q.surahNameAr}:`,
      });
      segs.push({
        kind: 'quran',
        ref: { surah: q.surah, fromAyah: q.ayah, toAyah: q.endAyah },
      });
    }
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'hadith',
      text: `ومن السنة النبوية الصحيحة: ${chapter.hadithEvidence.textAr}. المصدر: ${chapter.hadithEvidence.sourceAr}.`,
    });
    for (const sec of chapter.sections) {
      segs.push({
        kind: 'tts',
        lang: 'ar',
        style: 'scholar',
        text: `${sec.headingAr}. ${sec.bodyAr}`,
      });
    }
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `القواعد والأحكام المستخلصة: ${chapter.rulingsAr.join('، ')}.`,
    });
    return segs;
  }

  segs.push({
    kind: 'tts',
    lang: locale,
    style: 'scholar',
    text: `${chapter.title[locale as keyof typeof chapter.title] || chapter.title.en}. ${
      chapter.subtitle[locale as keyof typeof chapter.subtitle] || chapter.subtitle.en
    }.`,
  });
  for (const q of chapter.quranEvidence) {
    segs.push({
      kind: 'tts',
      lang: locale,
      style: 'scholar',
      text: `${q.surahNameEn}:`,
    });
    segs.push({
      kind: 'quran',
      ref: { surah: q.surah, fromAyah: q.ayah, toAyah: q.endAyah },
    });
    if (q.translationEn) {
      segs.push({
        kind: 'tts',
        lang: locale,
        style: 'scholar',
        text: q.translationEn,
      });
    }
  }
  segs.push({
    kind: 'tts',
    lang: locale,
    style: 'hadith',
    text: `${chapter.hadithEvidence.translationEn}. ${chapter.hadithEvidence.sourceEn}.`,
  });
  const bodyLines =
    translatedSections && translatedSections.length > 0
      ? translatedSections
      : chapter.sections.map((s) => `${s.headingEn}. ${s.bodyEn}`);
  for (const line of bodyLines) {
    segs.push({ kind: 'tts', lang: locale, style: 'scholar', text: line });
  }
  const rulingsLines =
    translatedRulings && translatedRulings.length > 0 ? translatedRulings : chapter.rulingsEn;
  segs.push({
    kind: 'tts',
    lang: locale,
    style: 'scholar',
    text: rulingsLines.join('. '),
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

function downloadClassicalCardPng(
  bookTitle: string,
  chapter: ClassicalFiqhChapter,
  isAr: boolean,
  displayTitle: string,
  displayQuote: string,
  displaySource: string
): void {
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
  ctx.font = 'bold 26px "Tajawal", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(bookTitle.slice(0, 72), 540, 118);

  ctx.fillStyle = '#F7F3E8';
  ctx.font = 'bold 40px "Amiri", Georgia, serif';
  const titleLines = wrapLines(ctx, displayTitle, 880);
  let y = 195;
  for (const ln of titleLines.slice(0, 2)) {
    ctx.fillText(ln, 540, y);
    y += 58;
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(88, y + 18, 904, 280);
  ctx.strokeStyle = 'rgba(217, 182, 107, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, y + 18, 904, 280);

  ctx.fillStyle = '#F2D89B';
  ctx.font = isAr ? 'bold 34px "Amiri", Georgia, serif' : 'italic 26px Georgia, serif';
  const quoteLines = wrapLines(ctx, displayQuote, 820);
  let qy = y + 88;
  for (const ln of quoteLines.slice(0, 4)) {
    ctx.fillText(ln, 540, qy);
    qy += 52;
  }

  y += 350;
  ctx.fillStyle = '#FAF6EB';
  ctx.font = isAr ? '28px "Tajawal", sans-serif' : '24px Georgia, serif';
  const rulingLines = wrapLines(
    ctx,
    (isAr ? chapter.rulingsAr : chapter.rulingsEn).slice(0, 2).join(' · '),
    880
  );
  for (const ln of rulingLines.slice(0, 5)) {
    ctx.fillText(ln, 540, y);
    y += 46;
  }

  ctx.fillStyle = 'rgba(247, 243, 232, 0.8)';
  ctx.font = '22px "Tajawal", sans-serif';
  ctx.fillText(displaySource.slice(0, 88), 540, 1185);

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

function escapeHtml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printClassicalChapterPdf(
  bookTitle: string,
  chapter: ClassicalFiqhChapter,
  isAr: boolean,
  displayTitle: string,
  displaySubtitle: string
): void {
  const dir = isAr ? 'rtl' : 'ltr';
  const quranHtml = chapter.quranEvidence
    .map(
      (q) => `
      <div class="box">
        <div class="ayah">﴿${escapeHtml(q.textAr)}﴾</div>
        ${!isAr ? `<p>${escapeHtml(q.translationEn)}</p>` : ''}
        <div class="ref">${escapeHtml(isAr ? `${q.surahNameAr} (${q.surah}:${q.ayah})` : `${q.surahNameEn} (${q.surah}:${q.ayah})`)}</div>
      </div>`
    )
    .join('');

  const sectionsHtml = chapter.sections
    .map(
      (s) => `
      <h2>${escapeHtml(isAr ? s.headingAr : s.headingEn)}</h2>
      <p>${escapeHtml(isAr ? s.bodyAr : s.bodyEn)}</p>`
    )
    .join('');

  const rulingsHtml = (isAr ? chapter.rulingsAr : chapter.rulingsEn)
    .map((r) => `<li>${escapeHtml(r)}</li>`)
    .join('');

  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(displayTitle)}</title>
  <style>
    body { font-family: "Amiri", "Tajawal", Georgia, serif; padding: 36px; color: #162422; line-height: 1.85; }
    .kicker { color: #8A6A2B; font-size: 13px; font-weight: bold; }
    h1 { color: #0D3532; margin: 6px 0; font-size: 26px; }
    h2 { color: #0D3532; font-size: 18px; border-bottom: 2px solid #CAA55C; padding-bottom: 4px; margin-top: 22px; }
    .sub { color: #4A5A58; margin-bottom: 16px; font-size: 14px; }
    .box { background: #F7F4EC; border: 1px solid #DFD5BC; border-radius: 10px; padding: 14px 16px; margin: 10px 0; }
    .ayah { font-size: 20px; font-weight: bold; color: #0D3532; }
    .ref { font-size: 12px; color: #8A6A2B; margin-top: 6px; font-weight: bold; }
    .footer { margin-top: 28px; font-size: 12px; color: #666; border-top: 1px solid #DDD; padding-top: 10px; text-align: center; }
  </style>
</head>
<body>
  <div class="kicker">${escapeHtml(bookTitle)}</div>
  <h1>${escapeHtml(displayTitle)}</h1>
  <div class="sub">${escapeHtml(displaySubtitle)}</div>
  ${quranHtml}
  <div class="box">
    <p><strong>${escapeHtml(isAr ? chapter.hadithEvidence.textAr : chapter.hadithEvidence.translationEn)}</strong></p>
    <div class="ref">${escapeHtml(isAr ? `${chapter.hadithEvidence.sourceAr} · ${chapter.hadithEvidence.gradeAr}` : `${chapter.hadithEvidence.sourceEn} · ${chapter.hadithEvidence.gradeEn}`)}</div>
  </div>
  ${sectionsHtml}
  <h2>${isAr ? 'القواعد والأحكام المستخلصة' : 'Key Fiqh Rules & Takeaways'}</h2>
  <ul>${rulingsHtml}</ul>
  <div class="box">
    <strong>${escapeHtml(isAr ? chapter.sourceCitationAr : chapter.sourceCitationEn)}</strong>
    <p>${escapeHtml(isAr ? chapter.azharNoteAr : chapter.azharNoteEn)}</p>
  </div>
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

export const ClassicalFiqhBookWorkspace: React.FC<ClassicalFiqhBookWorkspaceProps> = ({
  bookId,
  initialItemId,
}) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = CLASSICAL_BOOK_UI_9[locale] || CLASSICAL_BOOK_UI_9.ar;

  const isUmm = bookId === 'kitab-al-umm';
  const volumes = isUmm ? KITAB_AL_UMM_VOLUMES : GHAZALI_COMPLETE_VOLUMES;
  const chapters = isUmm ? KITAB_AL_UMM_CHAPTERS : GHAZALI_COMPLETE_CHAPTERS;
  const scholarId = isUmm ? 'imam-shafii' : 'abu-hamid-ghazali';
  const bookTitle = isUmm ? ui.bookTitleUmm : ui.bookTitleGhazali;
  const bookSub = isUmm ? ui.bookSubUmm : ui.bookSubGhazali;
  const bookBadge = isUmm ? ui.bookBadgeUmm : ui.bookBadgeGhazali;

  const [view, setView] = useState<BookViewState>(() =>
    resolveBookView(volumes, chapters, initialItemId)
  );
  const [wingFilter, setWingFilter] = useState<'all' | 'ihya' | 'fiqh-trilogy'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showArabicOriginal, setShowArabicOriginal] = useState(false);

  const [readIds, setReadIds] = useState<string[]>(() => loadScholarReadChapters());
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadScholarBookmarkedChapters()
  );

  const readSet = useMemo(() => new Set(readIds), [readIds]);
  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  // Sync external deep links into 3-level view state
  useEffect(() => {
    setView(resolveBookView(volumes, chapters, initialItemId));
    setSearchQuery('');
  }, [bookId, initialItemId, volumes, chapters]);

  // Strict Stop-On-Leave: stop speech on unmount AND whenever navigating across Hub / Volume / Chapter
  useEffect(() => {
    return () => {
      stopOfflineSpeech();
    };
  }, []);

  useEffect(() => {
    stopOfflineSpeech();
    setShowArabicOriginal(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [view]);

  // Record cloud/local reading progress when reading a chapter
  useEffect(() => {
    if (view.kind !== 'chapter') return;
    const ch = view.chapter;
    const vol = view.volume;
    recordReadingProgress({
      sectionId: 'fiqh',
      titleAr: ch.title.ar,
      titleEn: ch.title.en,
      subtitleAr: `${isUmm ? 'كتاب الأم — الشافعي' : 'إحياء علوم الدين والفقه الشافعي — الغزالي'} · ${vol.title.ar}`,
      subtitleEn: `${isUmm ? 'Kitab al-Umm — Imam al-Shafi‘i' : 'Ihya’ & Shafi‘i Fiqh — Imam al-Ghazali'} · ${vol.title.en}`,
      routePath: `/fiqh?branch=${encodeURIComponent(ch.id)}`,
      itemId: ch.id,
    });
  }, [view, isUmm]);

  const toggleRead = (chapterId: string) => {
    setReadIds((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      saveScholarReadChapters(next);
      return next;
    });
  };

  const toggleBookmark = (chapterId: string) => {
    if (!requireSignedInForFeature('bookmark')) return;
    setBookmarkedIds((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      saveScholarBookmarkedChapters(next);
      return next;
    });
  };

  const openBookHub = () => {
    setView({ kind: 'hub' });
    navigate({
      view: 'encyclopedia',
      slug: 'fiqh',
      branchId: isUmm ? 'kitab-al-umm' : 'ghazali-ihya-fiqh',
    });
  };

  const openVolume = (vol: ClassicalFiqhVolume) => {
    setView({ kind: 'volume', volume: vol });
    navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: vol.id });
  };

  const openChapter = (vol: ClassicalFiqhVolume, ch: ClassicalFiqhChapter) => {
    setView({ kind: 'chapter', volume: vol, chapter: ch });
    navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: ch.id });
  };

  // Live 9-language translation batch for active view texts (skipped for ar & en)
  const needsLiveTranslation = locale !== 'ar' && locale !== 'en';
  const batchTexts = useMemo(() => {
    if (!needsLiveTranslation) return [];
    if (view.kind === 'hub') {
      return volumes.map((v) => v.overviewEn);
    }
    if (view.kind === 'volume') {
      return [view.volume.overviewEn];
    }
    const ch = view.chapter;
    return [
      ...ch.sections.flatMap((s) => [s.headingEn, s.bodyEn]),
      ...ch.rulingsEn,
      ch.hadithEvidence.translationEn,
      ch.hadithEvidence.sourceEn,
      ch.sourceCitationEn,
      ch.azharNoteEn,
      ...ch.quranEvidence.map((q) => q.translationEn),
    ];
  }, [needsLiveTranslation, view, volumes]);

  const translatedBatch = useLiveTranslatedBatch(batchTexts, locale, !needsLiveTranslation);

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  // =========================================================================
  // LEVEL 1: DEDICATED BOOK HUB (INDEPENDENT VOLUMES GRID + WING FILTER + SEARCH)
  // =========================================================================
  if (view.kind === 'hub') {
    const visibleVolumes = volumes.filter((v) =>
      isUmm || wingFilter === 'all' ? true : v.wingId === wingFilter
    );
    const q = searchQuery.trim().toLowerCase();
    const matchingChapters = !q
      ? []
      : chapters.filter((ch) => {
          const parentVol = volumes.find((v) => v.id === ch.volumeId);
          if (!isUmm && wingFilter !== 'all' && parentVol?.wingId !== wingFilter) return false;
          const hay = [
            ch.title.ar,
            ch.title.en,
            pickLoc8(ch.title, locale),
            ch.subtitle.ar,
            ch.subtitle.en,
            ...ch.keywords,
            ...ch.rulingsAr,
            ...ch.rulingsEn,
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        });

    const completedCount = chapters.filter((c) => readSet.has(c.id)).length;

    return (
      <div className="space-y-5">
        {/* Masthead */}
        <section className="rounded-3xl bg-[var(--zahed-petrol)] text-white p-5 sm:p-7 border border-[var(--zahed-gold)]/30 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold-soft)]">
                <Scale className="w-4 h-4 shrink-0" />
                <span>{bookBadge}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug text-white">
                {bookTitle}
              </h2>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">{bookSub}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigate({ view: 'scholar', scholarId })}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white/12 hover:bg-white/20 border border-[var(--zahed-gold)]/45 text-xs font-bold text-[var(--zahed-gold-soft)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>{ui.openScholarProfile}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({ view: 'encyclopedia', slug: 'audio', branchId: 'unified-library' })
                }
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
              >
                <Headphones className="w-4 h-4 shrink-0" />
                <span>{ui.openUnifiedAudio}</span>
              </button>
            </div>
          </div>

          {/* Search & Progress Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/15">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-white/60 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full min-h-[40px] ps-9 pe-9 py-1.5 rounded-xl border border-white/20 bg-white/10 text-xs sm:text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-[var(--zahed-gold)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={ui.resetSearch}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-white/75 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs text-white/85 font-bold tabular-nums">
              <span>
                {formatDigits(volumes.length, isAr)} {ui.volumesWord} ·{' '}
                {formatDigits(chapters.length, isAr)} {ui.chaptersWord}
              </span>
              {completedCount > 0 && (
                <span className="text-[var(--zahed-gold-soft)]">
                  · {formatDigits(completedCount, isAr)} / {formatDigits(chapters.length, isAr)}{' '}
                  {ui.markedRead}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Wing Switcher for Imam al-Ghazali (Ihya vs Shafi'i Fiqh Trilogy) */}
        {!isUmm && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5">
            {(
              [
                { id: 'all', label: ui.wingAll },
                { id: 'ihya', label: ui.wingIhya },
                { id: 'fiqh-trilogy', label: ui.wingFiqh },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setWingFilter(tab.id)}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-center cursor-pointer transition-colors ${
                  wingFilter === tab.id
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Search Results Mode OR Independent Volumes Grid */}
        {q ? (
          <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
            {matchingChapters.length === 0 ? (
              <div className="py-8 text-center space-y-3">
                <p className="text-sm text-[var(--text-secondary)]">{ui.noResults}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
                >
                  {ui.resetSearch}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {matchingChapters.map((ch) => {
                  const parentVol = volumes.find((v) => v.id === ch.volumeId) || volumes[0];
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => openChapter(parentVol, ch)}
                      className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-4 transition-all cursor-pointer space-y-2"
                    >
                      <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                        {ui.volumePrefix} {formatDigits(parentVol.number, isAr)} ·{' '}
                        {pickLoc8(parentVol.title, locale)}
                      </div>
                      <h3 className="font-editorial text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                        {pickLoc8(ch.title, locale)}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] break-words leading-snug leading-relaxed">
                        {pickLoc8(ch.subtitle, locale)}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleVolumes.map((vol) => {
              const volIndex = volumes.findIndex((v) => v.id === vol.id);
              const volOverview = isAr
                ? vol.overviewAr
                : needsLiveTranslation
                  ? translatedBatch[volIndex] || vol.overviewEn
                  : vol.overviewEn;
              const volReadCount = vol.chapters.filter((c) => readSet.has(c.id)).length;
              return (
                <button
                  key={vol.id}
                  type="button"
                  onClick={() => openVolume(vol)}
                  className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        <Library className="w-4 h-4 shrink-0" />
                        <span>
                          {ui.volumePrefix} {formatDigits(vol.number, isAr)}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                        {formatDigits(vol.chapters.length, isAr)} {ui.chaptersWord}
                        {volReadCount > 0
                          ? ` · ${formatDigits(volReadCount, isAr)}✓`
                          : ''}
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                      {pickLoc8(vol.title, locale)}
                    </h3>

                    <p className="text-xs font-semibold text-[var(--accent-secondary)] leading-relaxed">
                      {pickLoc8(vol.subtitle, locale)}
                    </p>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                      {volOverview}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span>{ui.openVolume}</span>
                    <NextIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2: INDEPENDENT VOLUME PAGE (SCROLL TOP 0, ZERO SIBLING VOLUME CLUTTER)
  // =========================================================================
  if (view.kind === 'volume') {
    const vol = view.volume;
    const volOverview = isAr
      ? vol.overviewAr
      : needsLiveTranslation
        ? translatedBatch[0] || vol.overviewEn
        : vol.overviewEn;

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={openBookHub}
            className="min-h-[36px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.backToBookHub}</span>
          </button>
          <span className="text-xs font-bold text-[var(--text-muted)]">
            {bookBadge} · {ui.volumePrefix} {formatDigits(vol.number, isAr)}
          </span>
        </div>

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="text-xs font-bold text-[var(--zahed-gold)]">
              {ui.volumePrefix} {formatDigits(vol.number, isAr)} ·{' '}
              {formatDigits(vol.chapters.length, isAr)} {ui.chaptersWord}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {pickLoc8(vol.title, locale)}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[var(--accent-secondary)]">
              {pickLoc8(vol.subtitle, locale)}
            </p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
              {volOverview}
            </p>
          </div>

          <div className="space-y-3">
            {vol.chapters.map((ch, idx) => {
              const isRead = readSet.has(ch.id);
              const isSaved = bookmarkSet.has(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => openChapter(vol, ch)}
                  className="w-full group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-4 sm:p-5 transition-all cursor-pointer flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-[var(--zahed-gold)] tabular-nums">
                        {ui.chapterPrefix} {formatDigits(vol.number, isAr)}.
                        {formatDigits(idx + 1, isAr)}
                      </span>
                      <span className="text-[var(--text-muted)]">·</span>
                      <span className="text-[var(--text-muted)] break-words leading-snug">
                        {isAr ? ch.sourceCitationAr : ch.sourceCitationEn}
                      </span>
                    </div>

                    <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                      {pickLoc8(ch.title, locale)}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {pickLoc8(ch.subtitle, locale)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pt-1">
                    {isSaved && (
                      <BookmarkCheck className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                    )}
                    {isRead && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span>{ui.readChapter}</span>
                      <NextIcon className="w-4 h-4" />
                    </span>
                    <NextIcon className="w-4 h-4 sm:hidden text-[var(--text-muted)]" />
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
  // LEVEL 3: DEDICATED FULL-WIDTH CHAPTER READER (SCROLL TOP 0)
  // =========================================================================
  const vol = view.volume;
  const ch = view.chapter;
  const allIdx = chapters.findIndex((c) => c.id === ch.id);
  const prevCh = allIdx > 0 ? chapters[allIdx - 1] : null;
  const nextCh = allIdx >= 0 && allIdx < chapters.length - 1 ? chapters[allIdx + 1] : null;

  // Unpack translatedBatch cleanly for non-AR/EN locales
  let cursor = 0;
  const displaySections = ch.sections.map((s) => {
    if (isAr) return { heading: s.headingAr, body: s.bodyAr };
    if (!needsLiveTranslation) return { heading: s.headingEn, body: s.bodyEn };
    const heading = translatedBatch[cursor++] || s.headingEn;
    const body = translatedBatch[cursor++] || s.bodyEn;
    return { heading, body };
  });
  const displayRulings = ch.rulingsEn.map((r, i) => {
    if (isAr) return ch.rulingsAr[i] || r;
    if (!needsLiveTranslation) return r;
    return translatedBatch[cursor++] || r;
  });
  const displayHadithText = isAr
    ? ch.hadithEvidence.textAr
    : needsLiveTranslation
      ? translatedBatch[cursor++] || ch.hadithEvidence.translationEn
      : ch.hadithEvidence.translationEn;
  const displayHadithSource = isAr
    ? `${ch.hadithEvidence.sourceAr} · ${ch.hadithEvidence.gradeAr}`
    : needsLiveTranslation
      ? `${translatedBatch[cursor++] || ch.hadithEvidence.sourceEn} · ${ch.hadithEvidence.gradeEn}`
      : `${ch.hadithEvidence.sourceEn} · ${ch.hadithEvidence.gradeEn}`;
  const displayCitation = isAr
    ? ch.sourceCitationAr
    : needsLiveTranslation
      ? translatedBatch[cursor++] || ch.sourceCitationEn
      : ch.sourceCitationEn;
  const displayAzharNote = isAr
    ? ch.azharNoteAr
    : needsLiveTranslation
      ? translatedBatch[cursor++] || ch.azharNoteEn
      : ch.azharNoteEn;
  const displayQuranTranslations = ch.quranEvidence.map((q) => {
    if (!needsLiveTranslation) return q.translationEn;
    return translatedBatch[cursor++] || q.translationEn;
  });

  const displayTitle = pickLoc8(ch.title, locale);
  const displaySubtitle = pickLoc8(ch.subtitle, locale);

  const speechSegments = buildClassicalSpeechSegments(
    ch,
    locale,
    needsLiveTranslation ? displaySections.map((s) => `${s.heading}. ${s.body}`) : undefined,
    needsLiveTranslation ? displayRulings : undefined
  );

  const plainSpeechText = isAr
    ? `${ch.title.ar}. ${ch.subtitle.ar}. ${ch.sections.map((s) => `${s.headingAr}: ${s.bodyAr}`).join(' ')}`
    : `${displayTitle}. ${displaySubtitle}. ${displaySections.map((s) => `${s.heading}: ${s.body}`).join(' ')}`;

  const handleCopyChapter = async () => {
    const lines = [
      bookTitle,
      displayTitle,
      displaySubtitle,
      '',
      ...ch.quranEvidence.map(
        (q) =>
          `﴿${q.textAr}﴾ (${isAr ? q.surahNameAr : q.surahNameEn} ${q.surah}:${q.ayah})`
      ),
      '',
      `${displayHadithText} (${displayHadithSource})`,
      '',
      ...displaySections.flatMap((s) => [s.heading, s.body, '']),
      ...displayRulings.map((r, i) => `${i + 1}. ${r}`),
      '',
      displayCitation,
      isAr ? '— موسوعة الزاهد' : '— Al-Zahid Encyclopedia',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedId(ch.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === ch.id ? null : cur)), 1800);
    } catch {
      // ignore
    }
  };

  const handleOpenStudio = () => {
    const firstQuran = ch.quranEvidence[0];
    queueStudioCardAndNavigate(
      {
        kicker: `${bookBadge} · ${displayTitle}`,
        mainText: firstQuran ? `﴿${firstQuran.textAr}﴾` : ch.hadithEvidence.textAr,
        source: firstQuran
          ? `${isAr ? firstQuran.surahNameAr : firstQuran.surahNameEn} (${firstQuran.surah}:${firstQuran.ayah}) — ${displayCitation}`
          : `${displayHadithSource} — ${displayCitation}`,
        isQuranText: Boolean(firstQuran),
        lockedContent: true,
      },
      navigate
    );
  };

  const isRead = readSet.has(ch.id);
  const isSaved = bookmarkSet.has(ch.id);

  return (
    <div className="space-y-4">
      {/* Top 3-Level Breadcrumb Bar */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => openVolume(vol)}
            className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.backToVolume}</span>
          </button>
          <button
            type="button"
            onClick={openBookHub}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer"
          >
            {ui.backToBookHub}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!prevCh}
            onClick={() => {
              if (!prevCh) return;
              const pv = volumes.find((v) => v.id === prevCh.volumeId) || vol;
              openChapter(pv, prevCh);
            }}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{ui.prevChapter}</span>
          </button>

          <span className="px-1.5 text-xs font-bold text-[var(--text-muted)] tabular-nums">
            {formatDigits(allIdx + 1, isAr)} / {formatDigits(chapters.length, isAr)}
          </span>

          <button
            type="button"
            disabled={!nextCh}
            onClick={() => {
              if (!nextCh) return;
              const nv = volumes.find((v) => v.id === nextCh.volumeId) || vol;
              openChapter(nv, nextCh);
            }}
            className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <span className="hidden sm:inline">{ui.nextChapter}</span>
            <NextIcon className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* Dedicated Full-Width Chapter Reader */}
      <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
        {/* Top Action Toolbar (Listen · Copy · Bookmark · Read · PNG · PDF · Studio) */}
        <EditorialActionToolbar
          speechId={`classical_${bookId}_${ch.id}_${locale}`}
          speechText={plainSpeechText}
          speechSegments={speechSegments}
          speechLang={locale}
          voiceStyle="scholar"
          onCopy={handleCopyChapter}
          copied={copiedId === ch.id}
          copyLabel={ui.copyText}
          copiedLabel={ui.copied}
          exportRowLabel={ui.exportRowLabel}
          onExportImage={() =>
            downloadClassicalCardPng(
              bookTitle,
              ch,
              isAr,
              displayTitle,
              ch.quranEvidence[0]
                ? `﴿${ch.quranEvidence[0].textAr}﴾`
                : isAr
                  ? ch.hadithEvidence.textAr
                  : ch.hadithEvidence.translationEn,
              displayCitation
            )
          }
          exportImageLabel={ui.exportImage}
          onExportPdf={() =>
            printClassicalChapterPdf(bookTitle, ch, isAr, displayTitle, displaySubtitle)
          }
          exportPdfLabel={ui.exportPdf}
          onOpenStudio={handleOpenStudio}
          openStudioLabel={ui.openStudio}
          audioHint={ui.audioHint}
          extraRow1Action={
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleBookmark(ch.id)}
                className={`min-h-[36px] px-2.5 py-1 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  isSaved
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                {isSaved ? (
                  <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Bookmark className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{isSaved ? ui.bookmarkedBtn : ui.bookmarkBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleRead(ch.id)}
                className={`min-h-[36px] px-2.5 py-1 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  isRead
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-emerald-600'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isRead ? ui.markedRead : ui.markRead}</span>
              </button>
            </div>
          }
        />

        {/* Chapter Header */}
        <header className="space-y-2 border-b border-[var(--border-hairline)] pb-5">
          <div className="text-xs font-bold text-[var(--zahed-gold)]">
            {ui.volumePrefix} {formatDigits(vol.number, isAr)} · {pickLoc8(vol.title, locale)}
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
            {displayTitle}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {displaySubtitle}
          </p>
        </header>

        {/* Quranic Sanctuary Proofs */}
        {ch.quranEvidence.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{ui.quranEvidenceHeading}</span>
            </h2>
            <div className="space-y-3">
              {ch.quranEvidence.map((q, idx) => (
                <div
                  key={`${q.surah}_${q.ayah}_${idx}`}
                  className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5"
                >
                  <p
                    dir="rtl"
                    className="font-quran text-xl sm:text-2xl text-[var(--text-primary)] leading-loose text-right"
                  >
                    ﴿{q.textAr}﴾
                  </p>
                  {!isAr && (
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic leading-relaxed">
                      {displayQuranTranslations[idx] || q.translationEn}
                    </p>
                  )}
                  <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--accent-secondary)]">
                      {isAr
                        ? `${q.surahNameAr} · آية ${formatDigits(q.ayah, true)}${q.endAyah ? `–${formatDigits(q.endAyah, true)}` : ''}`
                        : `${q.surahNameEn} (${q.surah}:${q.ayah}${q.endAyah ? `–${q.endAyah}` : ''})`}
                    </span>
                    <div className="flex items-center gap-2">
                      <QuranVerseTafsirButton
                        surah={q.surah}
                        ayah={q.ayah}
                        endAyah={q.endAyah}
                        surahNameAr={q.surahNameAr}
                        surahNameEn={q.surahNameEn}
                        arabicText={q.textAr}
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
                        className="min-h-[30px] px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] cursor-pointer"
                      >
                        {ui.openInMushaf}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Sahih Hadith Proof */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5">
          <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{ui.hadithEvidenceHeading}</span>
          </div>
          <p
            dir="rtl"
            className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-loose text-right font-editorial"
          >
            {ch.hadithEvidence.textAr}
          </p>
          {!isAr && (
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic leading-relaxed">
              {displayHadithText}
            </p>
          )}
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {displayHadithSource}
          </div>
        </section>

        {/* Structured Scholarly Exposition */}
        <section className="space-y-5">
          {!isAr && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowArabicOriginal((prev) => !prev)}
                className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
              >
                {showArabicOriginal ? ui.hideArabicOriginal : ui.showArabicOriginal}
              </button>
            </div>
          )}

          {displaySections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {sec.heading}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[2]">
                {sec.body}
              </p>
            </div>
          ))}

          {!isAr && showArabicOriginal && (
            <div
              dir="rtl"
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-4 text-right"
            >
              {ch.sections.map((s, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h4 className="font-editorial text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {s.headingAr}
                  </h4>
                  <p className="text-sm text-[var(--text-primary)] leading-loose">{s.bodyAr}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Extracted Rulings */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
            {ui.rulingsHeading}
          </h3>
          <ol className="space-y-2.5">
            {displayRulings.map((item, i) => (
              <li
                key={i}
                className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed flex items-start gap-2.5"
              >
                <span className="w-5 h-5 rounded-md bg-[var(--zahed-petrol)] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {formatDigits(i + 1, isAr)}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Source & Al-Azhar Verification Footer */}
        <section className="rounded-2xl border border-emerald-700/25 bg-emerald-700/5 p-4 sm:p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{ui.sourceVerificationHeading}</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
            {displayCitation}
          </p>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {displayAzharNote}
          </p>
        </section>

        {/* Bottom Prev/Next Navigation */}
        <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={!prevCh}
            onClick={() => {
              if (!prevCh) return;
              const pv = volumes.find((v) => v.id === prevCh.volumeId) || vol;
              openChapter(pv, prevCh);
            }}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <BackIcon className="w-4 h-4 shrink-0" />
            <span>{ui.prevChapter}</span>
          </button>

          <button
            type="button"
            disabled={!nextCh}
            onClick={() => {
              if (!nextCh) return;
              const nv = volumes.find((v) => v.id === nextCh.volumeId) || vol;
              openChapter(nv, nextCh);
            }}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95"
          >
            <span>{ui.nextChapter}</span>
            <NextIcon className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </article>
    </div>
  );
};
