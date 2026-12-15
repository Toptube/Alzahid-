import React, { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, Check, Copy, Palette, Search, ShieldCheck, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HADITH_HUB_UI_9 } from '../../data/quranTafsirHadithUi9';
import {
  RIYAD_SALIHIN_BOOKS,
  RIYAD_SALIHIN_HADITHS,
  type RiyadHadithItem,
} from '../../data/riyadSalihinData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  getOfflineSpeechSnapshot,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
} from '../../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

const RiyadHadithCard: React.FC<{
  item: RiyadHadithItem;
  bookLabel: string;
  isSpeaking: boolean;
  copied: boolean;
  onCopy: (item: RiyadHadithItem, localized: { title: string; narrator: string; text: string; source: string }) => void;
  onSpeak: (item: RiyadHadithItem, localizedText: string) => void;
}> = ({ item, bookLabel, isSpeaking, copied, onCopy, onSpeak }) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = HADITH_HUB_UI_9[locale] || HADITH_HUB_UI_9.en;
  const needsLiveTr = locale !== 'ar' && locale !== 'en';

  const baseFields = useMemo(
    () => [
      isAr ? item.titleAr : item.titleEn,
      isAr ? item.narratorAr : item.narratorEn,
      isAr ? item.textAr : item.textEn,
      isAr ? item.sourceAr : item.sourceEn,
      isAr ? item.gradeAr : item.gradeEn,
      isAr ? item.explanationAr : item.explanationEn,
      ...(isAr ? item.benefitsAr : item.benefitsEn),
    ],
    [isAr, item]
  );

  const tr = useLiveTranslatedBatch(baseFields, locale, !needsLiveTr);
  const title = tr[0] || baseFields[0];
  const narrator = tr[1] || baseFields[1];
  const body = tr[2] || baseFields[2];
  const source = tr[3] || baseFields[3];
  const grade = tr[4] || baseFields[4];
  const explanation = tr[5] || baseFields[5];
  const benefits = tr.slice(6);

  const speakPayload = `${title}. ${narrator}. ${body}. ${explanation}`;

  return (
    <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[var(--accent-secondary)]">
            {bookLabel} · #{formatDigits(item.numberInRiyad, isAr)}
          </div>
          <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">{title}</h3>
          <p className="text-xs text-[var(--text-muted)]">{narrator}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onSpeak(item, speakPayload)}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              isSpeaking
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isSpeaking ? ui.stop : ui.listen}</span>
          </button>
          <button
            type="button"
            onClick={() => onCopy(item, { title, narrator, text: body, source })}
            aria-label={isAr ? 'نسخ' : 'Copy'}
            className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: ui.riyadTitle,
                  mainText: isAr ? `«${body}»` : `"${body}"`,
                  source,
                  isQuranText: false,
                },
                navigate
              )
            }
            aria-label={isAr ? 'تصميم بطاقة' : 'Design Card'}
            className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
          >
            <Palette className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p
        dir={isAr ? 'rtl' : 'ltr'}
        className="font-editorial text-lg sm:text-xl leading-[2.05] text-[var(--text-primary)]"
      >
        {isAr ? `«${body}»` : `"${body}"`}
      </p>

      <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        {source} · {grade}
      </div>

      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2.5">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
          <BookOpenCheck className="w-4 h-4" />
          <span>{ui.explanationHeading}</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{explanation}</p>
        <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-primary)] pt-1">
          {benefits.map((b, i) => (
            <li key={i}>• {b}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export const RiyadSalihinWorkspace: React.FC = () => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const ui = HADITH_HUB_UI_9[locale] || HADITH_HUB_UI_9.en;

  const [selectedBookId, setSelectedBookId] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() =>
    getOfflineSpeechSnapshot()
  );

  useEffect(() => subscribeOfflineSpeech(setSpeechSnap), []);
  useEffect(() => () => stopOfflineSpeech(), []);

  const bookTitlesSource = useMemo(
    () => RIYAD_SALIHIN_BOOKS.map((b) => (isAr ? b.titleAr : b.titleEn)),
    [isAr]
  );
  const translatedBookTitles = useLiveTranslatedBatch(
    bookTitlesSource,
    locale,
    locale === 'ar' || locale === 'en'
  );

  const filteredHadiths = useMemo(() => {
    const q = normalizeArabicText(query.trim());
    const qLow = query.trim().toLowerCase();
    return RIYAD_SALIHIN_HADITHS.filter((item) => {
      if (selectedBookId !== 'all' && item.bookId !== selectedBookId) return false;
      if (!q) return true;
      return (
        normalizeArabicText(item.titleAr).includes(q) ||
        normalizeArabicText(item.textAr).includes(q) ||
        normalizeArabicText(item.explanationAr).includes(q) ||
        item.titleEn.toLowerCase().includes(qLow) ||
        item.textEn.toLowerCase().includes(qLow)
      );
    });
  }, [selectedBookId, query]);

  const handleCopy = async (
    item: RiyadHadithItem,
    loc: { title: string; narrator: string; text: string; source: string }
  ) => {
    const payload = `${loc.title}\n${loc.narrator}:\n"${loc.text}"\n(${loc.source})\n— ${ui.riyadTitle}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1800);
    } catch {
      // ignore
    }
  };

  const handleSpeak = (item: RiyadHadithItem, localizedText: string) => {
    const speechId = `riyad_${item.id}::${locale}`;
    toggleSpeakArabicOffline(speechId, localizedText, {
      lang: locale,
      voiceStyle: 'hadith',
    });
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="p-5 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-gold)]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{ui.riyadKicker}</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold">{ui.riyadTitle}</h2>
          <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 max-w-2xl leading-relaxed">
            {ui.riyadSubtitle}
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-white/60 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.searchRiyad}
            className="w-full h-11 ps-9 pe-3 rounded-xl border border-white/20 bg-[#0b232e] text-sm text-white placeholder:text-white/55"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedBookId('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              selectedBookId === 'all'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-white/10 text-white/90 hover:bg-white/20'
            }`}
          >
            {ui.allChapters}
          </button>
          {RIYAD_SALIHIN_BOOKS.map((book, idx) => (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBookId(book.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                selectedBookId === book.id
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'bg-white/10 text-white/90 hover:bg-white/20'
              }`}
            >
              {translatedBookTitles[idx] || (isAr ? book.titleAr : book.titleEn)}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        {filteredHadiths.map((item) => {
          const bookIdx = RIYAD_SALIHIN_BOOKS.findIndex((b) => b.id === item.bookId);
          const bookLabel =
            bookIdx >= 0
              ? translatedBookTitles[bookIdx] ||
                (isAr ? RIYAD_SALIHIN_BOOKS[bookIdx].titleAr : RIYAD_SALIHIN_BOOKS[bookIdx].titleEn)
              : '';
          return (
            <RiyadHadithCard
              key={item.id}
              item={item}
              bookLabel={bookLabel}
              isSpeaking={speechSnap.speakingId === `riyad_${item.id}::${locale}`}
              copied={copiedId === item.id}
              onCopy={handleCopy}
              onSpeak={handleSpeak}
            />
          );
        })}
      </div>
    </section>
  );
};
