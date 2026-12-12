import React, { useMemo, useState } from 'react';
import { BookOpenCheck, Check, Copy, Palette, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NAWAWI_FORTY_EXPLAINED, type NawawiFortyItem } from '../../data/nawawiFortyData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

export const NawawiFortyWorkspace: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [query, setQuery] = useState('');
  const [copiedNum, setCopiedNum] = useState<number | null>(null);

  const items = useMemo(() => {
    const q = normalizeArabicText(query.trim());
    const qLow = query.trim().toLowerCase();
    if (!q) return NAWAWI_FORTY_EXPLAINED;
    return NAWAWI_FORTY_EXPLAINED.filter(
      (item) =>
        normalizeArabicText(item.titleAr).includes(q) ||
        normalizeArabicText(item.textAr).includes(q) ||
        normalizeArabicText(item.explanationAr).includes(q) ||
        item.titleEn.toLowerCase().includes(qLow) ||
        String(item.number) === query.trim()
    );
  }, [query]);

  const handleCopy = async (item: NawawiFortyItem) => {
    const text = isAr
      ? `الحديث ${item.number} من الأربعين النووية — ${item.titleAr}\n${item.narratorAr}: ${item.textAr}\nالشرح: ${item.explanationAr}\n(${item.sourceAr})`
      : `Hadith #${item.number} (Al-Nawawi’s Forty) — ${item.titleEn}\n${item.textEn}\nExplanation: ${item.explanationEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNum(item.number);
      window.setTimeout(() => setCopiedNum((c) => (c === item.number ? null : c)), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[var(--zahed-gold)]">
            {isAr ? 'الإمام يحيى بن شرف النووي رحمه الله · العقيدة والزهد' : 'Imam Yahya ibn Sharaf an-Nawawi · Faith & Spirituality'}
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold">
            {isAr ? 'الأربعون النووية مشروحة' : 'Al-Nawawi’s Forty Hadith Explained'}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 max-w-2xl leading-relaxed">
            {isAr
              ? 'جوامع الكلم وأصول الإسلام الكبرى التي جمعها الإمام النووي رحمه الله مع الشرح الميسّر والتخريج الصحيح والقراءة البشرية.'
              : 'The foundational Prophetic teachings compiled by Imam an-Nawawi with clear commentary, authentic citations, and human audio narration.'}
          </p>
        </div>

        <ShareDirectLinkButton
          route={{ view: 'encyclopedia', slug: 'aqidah', branchId: 'nawawi' }}
          title={isAr ? 'الأربعون النووية مشروحة — الزاهد' : 'Al-Nawawi’s Forty Hadith — Al-Zahid'}
          variant="onDark"
        />
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'ابحث في الأربعين النووية...' : 'Search Al-Nawawi’s Forty Hadith...'}
            className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-3.5 hover:border-[var(--accent-gold)] transition-colors"
            >
              <div className="space-y-3 border-b border-[var(--border-hairline)] pb-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                    {isAr ? `الحديث رقم ${formatDigits(item.number, true)} · ${item.narratorAr}` : `Hadith #${item.number}`}
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                </div>

                {/* Top Action Toolbar (Before Reading Text) */}
                <div className="flex flex-wrap items-center gap-2">
                  <SpeakArabicButton
                    id={`nawawi-40-${item.number}-${lang}`}
                    textAr={
                      isAr
                        ? `الحديث رقم ${item.number}: ${item.titleAr}. ${item.narratorAr}. ${item.textAr}. الشرح الميسر: ${item.explanationAr}`
                        : `Hadith ${item.number}: ${item.titleEn}. ${item.textEn}. Commentary: ${item.explanationEn}`
                    }
                    speechLang={isAr ? 'ar' : 'en'}
                    voiceStyle="hadith"
                    compact
                  />

                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="min-h-[36px] px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-gold)]"
                  >
                    {copiedNum === item.number ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isAr ? 'نسخ' : 'Copy'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      queueStudioCardAndNavigate(
                        {
                          kicker: isAr ? `الأربعون النووية (حديث ${formatDigits(item.number, true)}) · الزاهد` : `Al-Nawawi’s Forty (#${item.number}) · Al-Zahid`,
                          mainText: isAr ? item.textAr : item.textEn,
                          source: item.sourceAr,
                          isQuranText: false,
                        },
                        navigate
                      )
                    }
                    className="min-h-[36px] px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{isAr ? 'بطاقة حديث' : 'Design Card'}</span>
                  </button>
                </div>
              </div>

              <p
                dir={isAr ? 'rtl' : 'ltr'}
                className={
                  isAr
                    ? 'font-scripture text-xl sm:text-2xl leading-[2.05] text-[var(--text-primary)]'
                    : 'text-base sm:text-lg leading-relaxed text-[var(--text-primary)]'
                }
              >
                {isAr ? item.textAr : item.textEn}
              </p>

              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {isAr ? 'الشرح الميسّر: ' : 'Commentary: '}
                </strong>
                {isAr ? item.explanationAr : item.explanationEn}
              </div>

              <div className="pt-1 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <BookOpenCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                  <span>{item.sourceAr}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
