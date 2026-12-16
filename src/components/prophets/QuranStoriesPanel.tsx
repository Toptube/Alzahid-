import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  ScrollText,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getQuranStoryCategory,
  QURAN_STORIES,
  QURAN_STORIES_UI_9,
  type QuranStoryCategory,
  type QuranStoryEntry,
} from '../../data/quranStoriesData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

interface QuranStoriesPanelProps {
  initialStoryId?: string | null;
}

const PAGE_SIZE = 6;

const CATEGORY_LABELS_9: Record<AppLocale, Record<QuranStoryCategory, string>> = {
  ar: {
    all: 'الكل (٢٤)',
    faith: 'الإيمان والثبات',
    wisdom: 'الحكمة والمال',
    women_family: 'المرأة والأسرة',
    nations: 'الأمم والعِبر',
  },
  en: {
    all: 'All (24)',
    faith: 'Faith & Steadfastness',
    wisdom: 'Wisdom & Wealth',
    women_family: 'Women & Family',
    nations: 'Nations & Lessons',
  },
  es: {
    all: 'Todos (24)',
    faith: 'Fe y Firmeza',
    wisdom: 'Sabiduría y Bienes',
    women_family: 'Mujer y Familia',
    nations: 'Pueblos y Lecciones',
  },
  fr: {
    all: 'Tous (24)',
    faith: 'Foi & Constance',
    wisdom: 'Sagesse & Biens',
    women_family: 'Femmes & Famille',
    nations: 'Peuples & Leçons',
  },
  nl: {
    all: 'Alle (24)',
    faith: 'Geloof & Standvastigheid',
    wisdom: 'Wijsheid & Rijkdom',
    women_family: 'Vrouw & Gezin',
    nations: 'Volkeren & Lessen',
  },
  de: {
    all: 'Alle (24)',
    faith: 'Glaube & Standhaftigkeit',
    wisdom: 'Weisheit & Besitz',
    women_family: 'Frau & Familie',
    nations: 'Völker & Lehren',
  },
  tr: {
    all: 'Tümü (24)',
    faith: 'İman ve Sebat',
    wisdom: 'Hikmet ve Mal',
    women_family: 'Kadın ve Aile',
    nations: 'Ümmetler ve İbretler',
  },
  id: {
    all: 'Semua (24)',
    faith: 'Iman & Keteguhan',
    wisdom: 'Hikmah & Harta',
    women_family: 'Wanita & Keluarga',
    nations: 'Kaum & Pelajaran',
  },
  it: {
    all: 'Tutti (24)',
    faith: 'Fede e Fermezza',
    wisdom: 'Saggezza e Beni',
    women_family: 'Donne e Famiglia',
    nations: 'Popoli e Lezioni',
  },
};

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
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

function downloadStoryCardPng(story: QuranStoryEntry, isAr: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1480;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1200, 1480);
  grad.addColorStop(0, '#0a2531');
  grad.addColorStop(1, '#103747');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 1480);

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 4;
  ctx.strokeRect(44, 44, 1112, 1392);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e8cf7a';
  ctx.font = 'bold 26px "Amiri", Georgia, serif';
  ctx.fillText(
    isAr ? 'موسوعة قصص القرآن الكريم · الزاهد' : 'Quranic Stories Encyclopedia · Al-Zahid',
    600,
    118
  );

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px "Amiri", Georgia, serif';
  const titleLines = wrapCanvasLines(ctx, isAr ? story.titleAr : story.titleEn, 980);
  let y = 200;
  for (const l of titleLines.slice(0, 2)) {
    ctx.fillText(l, 600, y);
    y += 58;
  }

  ctx.fillStyle = '#e8cf7a';
  ctx.font = 'bold 34px "Amiri", serif';
  const verseLines = wrapCanvasLines(ctx, `﴿${story.quranVerse.arabicText}﴾`, 960);
  y += 30;
  for (const l of verseLines.slice(0, 5)) {
    ctx.fillText(l, 600, y);
    y += 54;
  }

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '24px "Amiri", Georgia, serif';
  y += 14;
  ctx.fillText(isAr ? story.quranVerse.referenceAr : story.quranVerse.referenceEn, 600, y);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '29px "Amiri", Georgia, serif';
  const summaryLines = wrapCanvasLines(ctx, isAr ? story.summaryAr : story.summaryEn, 960);
  y += 66;
  for (const l of summaryLines.slice(0, 6)) {
    ctx.fillText(l, 600, y);
    y += 46;
  }

  ctx.fillStyle = '#e8cf7a';
  ctx.font = 'bold 24px "Amiri", Georgia, serif';
  ctx.fillText(isAr ? story.classicalSourceAr : story.classicalSourceEn, 600, 1375);

  const link = document.createElement('a');
  link.download = `al-zahid-quran-story-${story.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function printStoryPdfIframe(
  title: string,
  subtitle: string,
  story: QuranStoryEntry,
  paragraphs: string[],
  lessons: string[],
  sourceText: string,
  isAr: boolean
): void {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc) {
    iframe.remove();
    return;
  }

  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  doc.open();
  doc.write(`<!doctype html>
<html dir="${isAr ? 'rtl' : 'ltr'}" lang="${isAr ? 'ar' : 'en'}">
<head>
<meta charset="utf-8" />
<title>${esc(title)}</title>
<style>
  body { font-family: Georgia, "Amiri", serif; color: #0f172a; padding: 36px; line-height: 1.9; max-width: 820px; margin: 0 auto; }
  h1 { color: #0e3444; font-size: 26px; margin-bottom: 6px; }
  .sub { color: #475569; font-size: 14px; margin-bottom: 20px; }
  .verse { border: 1px solid #d4af37; background: #fbf8ef; padding: 18px; border-radius: 10px; text-align: center; font-size: 22px; margin: 18px 0; }
  .ref { font-size: 13px; color: #8c6a15; margin-top: 8px; }
  p { font-size: 15px; margin-bottom: 12px; }
  h2 { font-size: 18px; color: #0e3444; margin-top: 22px; }
  ul { padding-inline-start: 20px; }
  li { margin-bottom: 6px; font-size: 14px; }
  .src { margin-top: 22px; padding-top: 12px; border-top: 1px solid #cbd5e1; font-size: 12px; color: #64748b; }
</style>
</head>
<body>
  <h1>${esc(title)}</h1>
  <div class="sub">${esc(subtitle)}</div>
  <div class="verse" dir="rtl">﴿${esc(story.quranVerse.arabicText)}﴾<div class="ref">${esc(isAr ? story.quranVerse.referenceAr : story.quranVerse.referenceEn)}</div></div>
  ${paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
  <h2>${isAr ? 'أعظم الدروس والعبر التربوية' : 'Key Spiritual & Life Lessons'}</h2>
  <ul>${lessons.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
  <div class="src">${esc(sourceText)}</div>
</body>
</html>`);
  doc.close();

  setTimeout(() => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => iframe.remove(), 1200);
  }, 250);
}

export const QuranStoriesPanel: React.FC<QuranStoriesPanelProps> = ({ initialStoryId }) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = QURAN_STORIES_UI_9[locale] || QURAN_STORIES_UI_9.en;
  const catLabels = CATEGORY_LABELS_9[locale] || CATEGORY_LABELS_9.en;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const [openedStoryId, setOpenedStoryId] = useState<string | null>(initialStoryId || null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<QuranStoryCategory>('all');
  const [page, setPage] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialStoryId) {
      setOpenedStoryId(initialStoryId);
    }
  }, [initialStoryId]);

  useEffect(() => {
    setPage(1);
  }, [search, category]);

  const openedStory = useMemo(
    () => (openedStoryId ? QURAN_STORIES.find((s) => s.id === openedStoryId) || null : null),
    [openedStoryId]
  );

  const filteredStories = useMemo(() => {
    const q = normalizeArabicText(search);
    return QURAN_STORIES.filter((s) => {
      if (category !== 'all' && getQuranStoryCategory(s.id) !== category) return false;
      if (!q) return true;
      const hay = normalizeArabicText(
        [s.titleAr, s.titleEn, s.subtitleAr, s.subtitleEn, s.summaryAr, s.summaryEn, ...s.keywords].join(' ')
      );
      return hay.includes(q);
    });
  }, [search, category]);

  const totalPages = Math.max(1, Math.ceil(filteredStories.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStories = useMemo(
    () => filteredStories.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredStories, safePage]
  );

  // Translate visible page titles/subtitles for non-ar/en locales
  const dirBatchSource = useMemo(() => {
    if (locale === 'ar' || locale === 'en' || openedStory) return [];
    const arr: string[] = [];
    for (const s of pageStories) {
      arr.push(s.titleEn, s.subtitleEn, s.surahRefEn);
    }
    return arr;
  }, [locale, pageStories, openedStory]);
  const dirTranslated = useLiveTranslatedBatch(
    dirBatchSource,
    locale,
    locale === 'ar' || locale === 'en' || Boolean(openedStory)
  );

  // Translate opened story full content for non-ar/en locales
  const readerBatchSource = useMemo(() => {
    if (!openedStory || locale === 'ar' || locale === 'en') return [];
    return [
      openedStory.titleEn,
      openedStory.subtitleEn,
      openedStory.surahRefEn,
      openedStory.quranVerse.translationEn,
      openedStory.summaryEn,
      openedStory.classicalSourceEn,
      ...openedStory.narrativeParagraphsEn,
      ...openedStory.lessonsEn,
    ];
  }, [openedStory, locale]);
  const readerTranslated = useLiveTranslatedBatch(
    readerBatchSource,
    locale,
    !openedStory || locale === 'ar' || locale === 'en'
  );

  const openStory = (story: QuranStoryEntry) => {
    setOpenedStoryId(story.id);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (openedStory) {
    const pCount = openedStory.narrativeParagraphsEn.length;
    const title = isAr
      ? openedStory.titleAr
      : locale === 'en'
        ? openedStory.titleEn
        : readerTranslated[0] || openedStory.titleEn;
    const subtitle = isAr
      ? openedStory.subtitleAr
      : locale === 'en'
        ? openedStory.subtitleEn
        : readerTranslated[1] || openedStory.subtitleEn;
    const surahRef = isAr
      ? openedStory.surahRefAr
      : locale === 'en'
        ? openedStory.surahRefEn
        : readerTranslated[2] || openedStory.surahRefEn;
    const verseTranslation =
      locale === 'en'
        ? openedStory.quranVerse.translationEn
        : readerTranslated[3] || openedStory.quranVerse.translationEn;
    const summary = isAr
      ? openedStory.summaryAr
      : locale === 'en'
        ? openedStory.summaryEn
        : readerTranslated[4] || openedStory.summaryEn;
    const sourceText = isAr
      ? openedStory.classicalSourceAr
      : locale === 'en'
        ? openedStory.classicalSourceEn
        : readerTranslated[5] || openedStory.classicalSourceEn;
    const paragraphs = isAr
      ? openedStory.narrativeParagraphsAr
      : locale === 'en'
        ? openedStory.narrativeParagraphsEn
        : openedStory.narrativeParagraphsEn.map((p, i) => readerTranslated[6 + i] || p);
    const lessons = isAr
      ? openedStory.lessonsAr
      : locale === 'en'
        ? openedStory.lessonsEn
        : openedStory.lessonsEn.map((l, i) => readerTranslated[6 + pCount + i] || l);

    const speechSegments: SpeechSegment[] = [
      { kind: 'tts', text: `${title}. ${summary}`, lang: locale, style: 'scholar' },
      { kind: 'quran', ref: { surah: openedStory.surahNumber, fromAyah: openedStory.ayahNumber } },
      {
        kind: 'tts',
        text: `${paragraphs.join(' ')} ${ui.keyLessons}: ${lessons.join('. ')}`,
        lang: locale,
        style: 'scholar',
      },
    ];

    const copyPayload = `${title}\n\n﴿${openedStory.quranVerse.arabicText}﴾ (${isAr ? openedStory.quranVerse.referenceAr : openedStory.quranVerse.referenceEn})\n\n${summary}\n\n${paragraphs.join('\n\n')}\n\n${ui.keyLessons}:\n- ${lessons.join('\n- ')}`;

    const currentIdx = QURAN_STORIES.findIndex((s) => s.id === openedStory.id);
    const prevStory = currentIdx > 0 ? QURAN_STORIES[currentIdx - 1] : null;
    const nextStory =
      currentIdx >= 0 && currentIdx < QURAN_STORIES.length - 1
        ? QURAN_STORIES[currentIdx + 1]
        : null;

    return (
      <article className="space-y-5">
        {/* Top Navigation Bar */}
        <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setOpenedStoryId(null)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>{ui.backToStories}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <ShareDirectLinkButton
              route={{ view: 'encyclopedia', slug: 'prophets', branchId: `story:${openedStory.id}` }}
              title={isAr ? openedStory.titleAr : openedStory.titleEn}
              variant="surface"
              compact
            />
            <button
              type="button"
              onClick={() => {
                try {
                  sessionStorage.setItem(
                    'zahed_quran_jump_target',
                    JSON.stringify({
                      surah: openedStory.surahNumber,
                      ayah: openedStory.ayahNumber || 1,
                      launchMode: 'read_only',
                    })
                  );
                } catch {
                  // ignore storage errors
                }
                navigate({
                  view: 'encyclopedia',
                  slug: 'quran',
                  branchId: 'mushaf',
                });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>{ui.openInMushaf}</span>
            </button>
          </div>
        </div>

        {/* Hero Card */}
        <header className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--zahed-gold)] tabular-nums">
            <span>
              {formatDigits(openedStory.order, isAr)} / {formatDigits(QURAN_STORIES.length, isAr)} ·{' '}
              {surahRef}
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug text-balance">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--zahed-ivory)]/85 leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        </header>

        {/* Standardized 2-row Audio, Copy, HD PNG, PDF & Studio Bar */}
        <EditorialActionToolbar
          speechId={`quran_story_${openedStory.id}_${locale}`}
          speechText={copyPayload}
          speechSegments={speechSegments}
          speechLang={locale}
          onCopy={() => {
            if (typeof navigator !== 'undefined' && navigator.clipboard) {
              navigator.clipboard.writeText(copyPayload).catch(() => {});
            }
            setCopiedId(openedStory.id);
            setTimeout(() => setCopiedId((cur) => (cur === openedStory.id ? null : cur)), 2000);
          }}
          copied={copiedId === openedStory.id}
          copyLabel={isAr ? 'نسخ القصة' : 'Copy Story'}
          copiedLabel={isAr ? 'تم النسخ' : 'Copied'}
          audioHint={
            isAr
              ? 'يقرأ النص بالصوت التوضيحي ويتلو الآية القرآنية تلقائياً بصوت الشيخ محمد جبريل'
              : 'Reads narrative aloud and recites the Quranic verse automatically by Sheikh Muhammad Jibril'
          }
          onExportImage={() => downloadStoryCardPng(openedStory, isAr)}
          exportImageLabel={isAr ? 'بطاقة صورة HD' : 'HD Card PNG'}
          onExportPdf={() =>
            printStoryPdfIframe(title, subtitle, openedStory, paragraphs, lessons, sourceText, isAr)
          }
          exportPdfLabel={isAr ? 'حفظ PDF' : 'Save PDF'}
          onOpenStudio={() =>
            queueStudioCardAndNavigate(
              {
                kicker: isAr ? openedStory.titleAr : openedStory.titleEn,
                mainText: isAr
                  ? openedStory.quranVerse.arabicText
                  : openedStory.quranVerse.translationEn,
                source: isAr
                  ? openedStory.quranVerse.referenceAr
                  : openedStory.quranVerse.referenceEn,
                isQuranText: isAr,
                lockedContent: true,
              },
              navigate
            )
          }
          openStudioLabel={ui.studioCard}
        />

        {/* Quranic Verse Block + Interactive Tafsir Button */}
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-3 text-center">
          <p className="text-xs font-bold text-[var(--accent-secondary)]">
            {isAr ? openedStory.quranVerse.referenceAr : openedStory.quranVerse.referenceEn}
          </p>
          <p
            dir="rtl"
            className="font-quran text-2xl sm:text-3xl leading-[2.2] text-[var(--text-primary)]"
          >
            ﴿{openedStory.quranVerse.arabicText}﴾
          </p>
          {!isAr && (
            <p className="text-sm text-[var(--text-secondary)] italic max-w-2xl mx-auto">
              {verseTranslation}
            </p>
          )}
          <div className="pt-2 flex justify-center">
            <QuranVerseTafsirButton
              surah={openedStory.surahNumber}
              ayah={openedStory.ayahNumber}
              surahNameAr={openedStory.surahRefAr.split('·')[0].trim()}
              surahNameEn={openedStory.surahRefEn.split(' ')[0]}
              arabicText={openedStory.quranVerse.arabicText}
              fallbackTranslationEn={openedStory.quranVerse.translationEn}
            />
          </div>
        </section>

        {/* Full Story Narrative */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
          <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-[1.95] rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4">
            {summary}
          </p>

          <div className="space-y-4">
            {paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[var(--text-secondary)] leading-[2.0]"
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Key Lessons & Classical Source */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {ui.keyLessons}
          </h3>
          <ul className="space-y-2.5">
            {lessons.map((lesson, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
              >
                <span className="font-bold text-[var(--zahed-gold)] mt-0.5 tabular-nums">
                  {formatDigits(idx + 1, isAr)}.
                </span>
                <span>{lesson}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
            <span>
              <strong className="text-[var(--text-primary)]">{ui.verifiedSource}:</strong>{' '}
              {sourceText}
            </span>
          </div>
        </section>

        {/* Previous / Next Story Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevStory ? (
            <button
              type="button"
              onClick={() => openStory(prevStory)}
              className="text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-4 cursor-pointer"
            >
              <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                {isAr ? 'القصة السابقة' : 'Previous Story'}
              </span>
              <span className="font-editorial text-sm font-bold text-[var(--text-primary)]">
                {isAr ? prevStory.titleAr : prevStory.titleEn}
              </span>
            </button>
          ) : (
            <div />
          )}
          {nextStory && (
            <button
              type="button"
              onClick={() => openStory(nextStory)}
              className="text-end rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-4 cursor-pointer"
            >
              <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                {isAr ? 'القصة التالية' : 'Next Story'}
              </span>
              <span className="font-editorial text-sm font-bold text-[var(--text-primary)]">
                {isAr ? nextStory.titleAr : nextStory.titleEn}
              </span>
            </button>
          )}
        </div>
      </article>
    );
  }

  const CATEGORIES: QuranStoryCategory[] = ['all', 'faith', 'wisdom', 'women_family', 'nations'];

  // Directory View of All 24 Stories with Filters + Pagination + Kids Illustrated/Cinema Bridge
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold)]">
          <ScrollText className="w-4 h-4" />
          <span>{ui.badge}</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug text-balance">
          {ui.heading}
        </h2>
        <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-3xl leading-relaxed">
          {ui.subheading}
        </p>

        <div className="pt-1 relative max-w-xl">
          <Search className="w-4 h-4 text-[var(--zahed-gold)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[42px] ps-10 pe-4 py-2 rounded-xl border border-white/20 bg-[#0b232e] text-white placeholder:text-white/55 text-sm"
          />
        </div>

        {/* Thematic Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'bg-white/10 text-white/90 hover:bg-white/20'
              }`}
            >
              {catLabels[cat]}
            </button>
          ))}
        </div>
      </section>

      {/* Direct Bridge to Kids Illustrated Quran Stories & Ramadan Animated Cinema */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[var(--accent-secondary)]">
            {isAr
              ? 'براعم الزاهد · ركن الأطفال والعائلة'
              : 'Al-Zahid Buds · Kids & Family Edition'}
          </div>
          <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
            {isAr
              ? 'هل تبحث عن قصص القرآن المصوّرة وسينما رمضان الكرتونية للأطفال؟'
              : 'Looking for Illustrated Quran Picture-Books & Ramadan Animated Episodes for Kids?'}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {isAr
              ? '١٢ قصة مصوّرة بالصفحات التفاعلية + ٢٢ حلقة كرتون رمضانية كاملة مترجمة بالتسع لغات داخل المتصفح.'
              : '12 interactive picture-book stories + 22 full Ramadan animated episodes with written scripts & 9-language translations inline.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'buds', branchId: 'quran-stories' })}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ImageIcon className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'قصص القرآن المصوّرة' : 'Illustrated Stories'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'buds', branchId: 'quran-cinema' })}
            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Film className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
            <span>{isAr ? 'حلقات الزمن الجميل' : 'Ramadan Classics'}</span>
          </button>
        </div>
      </section>

      {/* Paginated 6-per-page Story Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pageStories.map((story, idx) => {
          const title = isAr
            ? story.titleAr
            : locale === 'en'
              ? story.titleEn
              : dirTranslated[idx * 3] || story.titleEn;
          const subtitle = isAr
            ? story.subtitleAr
            : locale === 'en'
              ? story.subtitleEn
              : dirTranslated[idx * 3 + 1] || story.subtitleEn;
          const surahRef = isAr
            ? story.surahRefAr
            : locale === 'en'
              ? story.surahRefEn
              : dirTranslated[idx * 3 + 2] || story.surahRefEn;

          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(story)}
              className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                  <span>
                    {formatDigits(story.order, isAr)}. {surahRef}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                <span>{ui.readStory}</span>
                <ForwardArrow className="w-4 h-4 shrink-0" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <nav
          aria-label={isAr ? 'ترقيم صفحات قصص القرآن' : 'Quran stories pagination'}
          className="flex items-center justify-between gap-2 pt-2"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
          >
            {isAr ? <ChevronRight className="w-4 h-4 shrink-0" /> : <ChevronLeft className="w-4 h-4 shrink-0" />}
            <span>{isAr ? 'السابق' : 'Prev'}</span>
          </button>

          <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums whitespace-nowrap">
            {formatDigits(safePage, isAr)} / {formatDigits(totalPages, isAr)}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{isAr ? 'التالي' : 'Next'}</span>
            {isAr ? <ChevronLeft className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
          </button>
        </nav>
      )}
    </div>
  );
};
