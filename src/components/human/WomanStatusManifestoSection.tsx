import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Check,
  Copy,
  Heart,
  Palette,
  Play,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  WOMAN_MANIFESTO_UI_9,
  WOMAN_STATUS_MANIFESTO_CHAPTERS,
  type WomanManifestoChapter,
} from '../../data/womanStatusManifestoData';
import { formatDigits } from '../../lib/arabicDigits';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  speakStructuredSegments,
  stopOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

interface WomanStatusManifestoSectionProps {
  speechSnap: OfflineSpeechSnapshot;
  initialChapterId?: string;
  onActiveChapterChange?: (isOpen: boolean) => void;
}

const ManifestoChapterView: React.FC<{
  chapter: WomanManifestoChapter;
  chapterIndex: number;
  totalChapters: number;
  speechSnap: OfflineSpeechSnapshot;
  onSelectIndex: (idx: number) => void;
  onBackToHub: () => void;
}> = ({ chapter, chapterIndex, totalChapters, speechSnap, onSelectIndex, onBackToHub }) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = WOMAN_MANIFESTO_UI_9[locale] || WOMAN_MANIFESTO_UI_9.en;
  const needsLiveTr = locale !== 'ar' && locale !== 'en';
  const PrevArrow = isAr ? ArrowRight : ArrowLeft;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [copied, setCopied] = useState(false);

  const fields = useMemo(() => {
    const out: string[] = [
      isAr ? chapter.kickerAr : chapter.kickerEn,
      isAr ? chapter.titleAr : chapter.titleEn,
      isAr ? chapter.subtitleAr : chapter.subtitleEn,
      isAr ? chapter.pullQuoteAr : chapter.pullQuoteEn,
    ];
    (isAr ? chapter.paragraphsAr : chapter.paragraphsEn).forEach((p) => out.push(p));
    chapter.verses.forEach((v) => {
      out.push(isAr ? v.surahNameAr : v.surahNameEn);
      out.push(v.translationEn);
    });
    chapter.hadiths.forEach((h) => {
      out.push(isAr ? h.textAr : h.textEn);
      out.push(isAr ? h.sourceAr : h.sourceEn);
      out.push(isAr ? h.gradeAr : h.gradeEn);
    });
    (isAr ? chapter.pillarsAr : chapter.pillarsEn).forEach((p) => out.push(p));
    (isAr ? chapter.sourcesAr : chapter.sourcesEn).forEach((s) => out.push(s));
    return out;
  }, [chapter, isAr]);

  const tr = useLiveTranslatedBatch(fields, locale, !needsLiveTr);
  let idx = 0;
  const kicker = tr[idx++] || fields[0];
  const title = tr[idx++] || fields[1];
  const subtitle = tr[idx++] || fields[2];
  const pullQuote = tr[idx++] || fields[3];
  const paragraphs = (isAr ? chapter.paragraphsAr : chapter.paragraphsEn).map(
    (raw) => tr[idx++] || raw
  );
  const verses = chapter.verses.map((v) => ({
    ...v,
    surahLabel: tr[idx++] || (isAr ? v.surahNameAr : v.surahNameEn),
    meaning: tr[idx++] || v.translationEn,
  }));
  const hadiths = chapter.hadiths.map((h) => ({
    text: tr[idx++] || (isAr ? h.textAr : h.textEn),
    source: tr[idx++] || (isAr ? h.sourceAr : h.sourceEn),
    grade: tr[idx++] || (isAr ? h.gradeAr : h.gradeEn),
  }));
  const pillars = (isAr ? chapter.pillarsAr : chapter.pillarsEn).map(
    (raw) => tr[idx++] || raw
  );
  const sources = (isAr ? chapter.sourcesAr : chapter.sourcesEn).map(
    (raw) => tr[idx++] || raw
  );

  const speechId = `woman_manifesto_${chapter.id}::${locale}`;
  const isSpeaking = speechSnap.speakingId === speechId;

  const handleToggleAudio = () => {
    if (isSpeaking) {
      stopOfflineSpeech();
      return;
    }
    const segments: SpeechSegment[] = [
      { kind: 'tts', text: `${title}. ${subtitle}`, lang: locale, style: 'scholar' },
    ];
    for (const p of paragraphs) {
      segments.push({ kind: 'tts', text: p, lang: locale, style: 'scholar' });
    }
    for (const v of verses) {
      segments.push({
        kind: 'quran',
        ref: { surah: v.surah, fromAyah: v.ayah, toAyah: v.endAyah },
      });
      if (!isAr && v.meaning) {
        segments.push({ kind: 'tts', text: v.meaning, lang: locale, style: 'scholar' });
      }
    }
    for (const h of hadiths) {
      segments.push({
        kind: 'tts',
        text: `${h.text}. ${h.source}`,
        lang: locale,
        style: 'hadith',
      });
    }
    speakStructuredSegments(speechId, segments, { toggleIfSame: true });
  };

  const handleCopy = () => {
    const content = [
      title,
      subtitle,
      '',
      ...paragraphs,
      '',
      ...verses.map((v) => `﴿${v.textAr}﴾ (${v.surahLabel}: ${v.ayah})`),
      ...hadiths.map((h) => `«${h.text}» — ${h.source}`),
    ].join('\n');
    void navigator.clipboard?.writeText(content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="space-y-6">
      {/* Independent Page Top Return Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
        <button
          type="button"
          onClick={onBackToHub}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <BackArrow className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'العودة إلى فهرس مكانة المرأة' : 'Back to Chapters Index'}</span>
        </button>

        <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums">
          {chapterIndex === 0
            ? isAr
              ? 'المقدمة التأسيسية'
              : 'Introduction'
            : `${isAr ? 'الفصل' : 'Chapter'} ${formatDigits(chapterIndex + 1, isAr)} / ${formatDigits(totalChapters, isAr)}`}
        </span>
      </div>

      {/* Dedicated Full-Width Isolated Reading Surface */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-8">
        <header className="space-y-4 pb-6 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tabular-nums font-bold">{formatDigits(chapter.indexNum, isAr)}</span>
              <span aria-hidden="true">/</span>
              <span>{kicker}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {formatDigits(chapter.readMinutes, isAr)} {ui.readMinUnit}
              </span>
            </div>
          </div>

          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug max-w-3xl [text-wrap:balance]">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleToggleAudio}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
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
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? ui.copied : ui.copyChapter}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                queueStudioCardAndNavigate(
                  {
                    kicker: title,
                    mainText: pullQuote,
                    source: isAr ? 'مكانة المرأة في الإسلام · موسوعة الزاهد' : 'Status of Women in Islam · Al-Zahid',
                    isQuranText: false,
                  },
                  navigate
                )
              }
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Palette className="w-4 h-4" />
              <span>{ui.designCard}</span>
            </button>
          </div>
        </header>

        <blockquote className="py-5 px-2 sm:px-6 border-y border-[var(--border-hairline)] text-center max-w-3xl mx-auto">
          <p className="font-editorial text-lg sm:text-xl leading-[1.95] text-[var(--text-primary)] font-semibold">
            {pullQuote}
          </p>
        </blockquote>

        <div className="space-y-5 max-w-3xl">
          {paragraphs.map((para, pIdx) => (
            <p
              key={pIdx}
              className="text-[15px] sm:text-base leading-[2.05] text-[var(--text-primary)]/90"
            >
              {para}
            </p>
          ))}
        </div>

        {verses.length > 0 && (
          <section className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
            <h4 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
              {ui.quranEvidence}
            </h4>
            <div className="space-y-3">
              {verses.map((v, vIdx) => (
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
                          `woman_manifesto_verse_${chapter.id}_${v.surah}_${v.ayah}`,
                          v.textAr,
                          { quranRef: { surah: v.surah, fromAyah: v.ayah, toAyah: v.endAyah } }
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
        )}

        {hadiths.length > 0 && (
          <section className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
            <h4 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
              {ui.sunnahEvidence}
            </h4>
            <div className="space-y-3">
              {hadiths.map((h, hIdx) => (
                <div
                  key={hIdx}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2"
                >
                  <p className="font-editorial text-lg sm:text-xl leading-[2] text-[var(--text-primary)]">
                    {isAr ? `«${h.text}»` : `“${h.text}”`}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                    <span>{h.source}</span>
                    <span aria-hidden="true">·</span>
                    <span>{h.grade}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-3 pt-4 border-t border-[var(--border-hairline)] max-w-3xl">
          <h4 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
            {ui.keyPrinciples}
          </h4>
          <ul className="space-y-2">
            {pillars.map((item, pIdx) => (
              <li
                key={pIdx}
                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed"
              >
                <span className="text-[var(--accent-secondary)] font-bold tabular-nums shrink-0 mt-0.5">
                  {formatDigits(pIdx + 1, isAr)}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <BookOpenCheck className="w-4 h-4" />
            <span>{ui.verifiedSources}</span>
          </div>
          <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-muted)]">
            {sources.map((src, sIdx) => (
              <li key={sIdx}>• {src}</li>
            ))}
          </ul>
        </footer>

        <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
          {chapterIndex > 0 ? (
            <button
              type="button"
              onClick={() => {
                stopOfflineSpeech();
                onSelectIndex(chapterIndex - 1);
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
            >
              <PrevArrow className="w-4 h-4 shrink-0" />
              <span>{ui.prevChapter}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackToHub}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
            >
              <BackArrow className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'العودة إلى الفهرس' : 'Back to Index'}</span>
            </button>
          )}

          {chapterIndex < totalChapters - 1 && (
            <button
              type="button"
              onClick={() => {
                stopOfflineSpeech();
                onSelectIndex(chapterIndex + 1);
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{ui.nextChapter}</span>
              <NextArrow className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export const WomanStatusManifestoSection: React.FC<WomanStatusManifestoSectionProps> = ({
  speechSnap,
  initialChapterId,
  onActiveChapterChange,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = WOMAN_MANIFESTO_UI_9[locale] || WOMAN_MANIFESTO_UI_9.en;
  const needsLiveTr = locale !== 'ar' && locale !== 'en';
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  // Strict isolated page state: null = Hub Index, number = Dedicated Full-Width Page at scroll top 0
  const [activeChapterIdx, setActiveChapterIdx] = useState<number | null>(() => {
    if (!initialChapterId) return null;
    const found = WOMAN_STATUS_MANIFESTO_CHAPTERS.findIndex((c) => c.id === initialChapterId);
    return found >= 0 ? found : null;
  });

  useEffect(() => {
    if (!initialChapterId) {
      setActiveChapterIdx(null);
      return;
    }
    const found = WOMAN_STATUS_MANIFESTO_CHAPTERS.findIndex((c) => c.id === initialChapterId);
    if (found >= 0) {
      setActiveChapterIdx(found);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [initialChapterId]);

  useEffect(() => {
    onActiveChapterChange?.(activeChapterIdx !== null);
  }, [activeChapterIdx, onActiveChapterChange]);

  useEffect(() => () => stopOfflineSpeech(), []);

  const chapterMetaSource = useMemo(
    () =>
      WOMAN_STATUS_MANIFESTO_CHAPTERS.flatMap((c) => [
        isAr ? c.kickerAr : c.kickerEn,
        isAr ? c.titleAr : c.titleEn,
        isAr ? c.subtitleAr : c.subtitleEn,
      ]),
    [isAr]
  );
  const chapterMetaTr = useLiveTranslatedBatch(chapterMetaSource, locale, !needsLiveTr);

  const handleOpenChapter = (idx: number) => {
    stopOfflineSpeech();
    setActiveChapterIdx(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHub = () => {
    stopOfflineSpeech();
    setActiveChapterIdx(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // ISOLATED FULL-WIDTH CHAPTER PAGE (Scroll Top 0, zero hub clutter below)
  // =========================================================================
  if (activeChapterIdx !== null) {
    const activeChapter =
      WOMAN_STATUS_MANIFESTO_CHAPTERS[activeChapterIdx] || WOMAN_STATUS_MANIFESTO_CHAPTERS[0];
    return (
      <ManifestoChapterView
        chapter={activeChapter}
        chapterIndex={activeChapterIdx}
        totalChapters={WOMAN_STATUS_MANIFESTO_CHAPTERS.length}
        speechSnap={speechSnap}
        onSelectIndex={handleOpenChapter}
        onBackToHub={handleBackToHub}
      />
    );
  }

  // =========================================================================
  // HUB INDEX VIEW: Inviting Introduction Card + Remaining 7 Chapters Grid
  // =========================================================================
  const introChapter = WOMAN_STATUS_MANIFESTO_CHAPTERS[0];
  const introTitle = chapterMetaTr[1] || chapterMetaSource[1];
  const introSubtitle = chapterMetaTr[2] || chapterMetaSource[2];
  const restChapters = WOMAN_STATUS_MANIFESTO_CHAPTERS.slice(1);

  return (
    <div className="space-y-6">
      {/* Featured First Card: Inviting Introduction («مقدمة تمهيدية») opening in its own isolated page */}
      {introChapter && (
        <button
          type="button"
          onClick={() => handleOpenChapter(0)}
          className="w-full text-start rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 transition-all hover:opacity-[0.98] cursor-pointer space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? 'المقدمة التأسيسية · ابدأ القراءة من هنا'
                  : 'Foundational Introduction · Start Here'}
              </span>
            </span>
            <span className="tabular-nums text-[var(--zahed-ivory)]/75">
              {formatDigits(introChapter.readMinutes, isAr)} {ui.readMinUnit}
            </span>
          </div>

          <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug max-w-3xl [text-wrap:balance]">
            {isAr ? `مقدمة: ${introTitle}` : `Introduction: ${introTitle}`}
          </h2>

          <p className="text-sm sm:text-base text-[var(--zahed-ivory)]/85 leading-relaxed max-w-3xl">
            {introSubtitle}
          </p>

          <div className="pt-1 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--zahed-gold)]">
            <span>{isAr ? 'اقرأ المقدمة في صفحة مستقلة' : 'Read Introduction'}</span>
            <ForwardArrow className="w-4 h-4" />
          </div>
        </button>
      )}

      {/* Clean Cards Grid for Chapters 2–8 (each opens an isolated page at scroll top 0) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {isAr ? 'أبواب الرسالة التأسيسية في مكانة المرأة' : ui.chapterIndexLabel}
          </h3>
          <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
            {ui.chaptersCountLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {restChapters.map((chap, offsetIdx) => {
            const cIdx = offsetIdx + 1;
            const kicker = chapterMetaTr[cIdx * 3] || chapterMetaSource[cIdx * 3];
            const title = chapterMetaTr[cIdx * 3 + 1] || chapterMetaSource[cIdx * 3 + 1];
            const subtitle = chapterMetaTr[cIdx * 3 + 2] || chapterMetaSource[cIdx * 3 + 2];
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => handleOpenChapter(cIdx)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
                    <span>
                      {formatDigits(chap.indexNum, isAr)} · {kicker}
                    </span>
                    <span className="tabular-nums text-[var(--text-muted)]">
                      {formatDigits(chap.readMinutes, isAr)} {ui.readMinUnit}
                    </span>
                  </div>
                  <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{isAr ? 'افتح الفصل كاملاً' : 'Open Chapter'}</span>
                  <ForwardArrow className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Companion Bridge Card -> «مكانة الأم وبرّ الوالدين» */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <Heart className="w-4 h-4 shrink-0" />
            <span>{ui.motherBridgeKicker}</span>
          </div>
          <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {ui.motherBridgeTitle}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {ui.motherBridgeDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            stopOfflineSpeech();
            navigate({ view: 'encyclopedia', slug: 'mother' });
          }}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 text-xs sm:text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
        >
          <span>{ui.motherBridgeCta}</span>
          <ForwardArrow className="w-4 h-4" />
        </button>
      </section>

      {/* Section Divider Heading before Specialized Branches */}
      <div className="pt-2 space-y-1">
        <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
          {ui.deepChaptersHeading}
        </h3>
        <p className="text-sm text-[var(--text-secondary)]">{ui.deepChaptersSubtitle}</p>
      </div>
    </div>
  );
};
