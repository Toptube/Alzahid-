import React, { useMemo, useState } from 'react';
import { BookOpenCheck, Check, Copy, Palette, Search, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  AUTHENTIC_HADITH_QUDSI,
  HADITH_QUDSI_THEMES,
  type HadithQudsiItem,
  type HadithQudsiThemeId,
} from '../../data/hadithQudsiData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

export const HadithQudsiWorkspace: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [theme, setTheme] = useState<HadithQudsiThemeId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = useMemo(() => {
    const q = normalizeArabicText(query.trim());
    const qLow = query.trim().toLowerCase();
    return AUTHENTIC_HADITH_QUDSI.filter((item) => {
      if (theme !== 'all' && item.theme !== theme) return false;
      if (!q) return true;
      return (
        normalizeArabicText(item.titleAr).includes(q) ||
        normalizeArabicText(item.textAr).includes(q) ||
        normalizeArabicText(item.insightAr).includes(q) ||
        item.titleEn.toLowerCase().includes(qLow) ||
        item.textEn.toLowerCase().includes(qLow)
      );
    });
  }, [theme, query]);

  const handleCopy = async (item: HadithQudsiItem) => {
    const text = isAr
      ? `${item.titleAr}\n${item.narratorAr}:\n${item.textAr}\n(${item.sourceAr} — ${item.gradeAr})`
      : `${item.titleEn}\n${item.narratorEn}:\n${item.textEn}\n(${item.sourceEn} — ${item.gradeEn})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Noble Header honoring the Divine Word */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? 'كلام الله عز وجل المروي على لسان رسوله ﷺ · من صحيح البخاري ومسلم'
                  : 'Authentic Sacred Narrations (Hadith Qudsi) · Verified from Al-Bukhari & Muslim'}
              </span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold">
              {isAr ? 'موسوعة الأحاديث القدسية الصحيحة' : 'Authentic Hadith Qudsi Collection'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 max-w-2xl leading-relaxed">
              {isAr
                ? 'أحاديث قدسية صحيحة مخرّجة بدقة من صحيح البخاري وصحيح مسلم والسنن المعتمدة، مع الفوائد الإيمانية والقراءة البشرية.'
                : 'Strictly verified Hadith Qudsi from Sahih al-Bukhari and Sahih Muslim, accompanied by concise reflections and human narration.'}
            </p>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'hadith', branchId: 'qudsi' }}
            title={isAr ? 'موسوعة الأحاديث القدسية الصحيحة — الزاهد' : 'Authentic Hadith Qudsi — Al-Zahid'}
            variant="onDark"
          />
        </div>

        {/* Theme Filter Controls */}
        <div className="flex flex-wrap gap-1.5">
          {HADITH_QUDSI_THEMES.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                {isAr ? t.ar : t.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Cards */}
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
            placeholder={
              isAr ? 'ابحث في الأحاديث القدسية الصحيحة...' : 'Search verified Hadith Qudsi...'
            }
            className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-3.5 hover:border-[var(--accent-gold)] transition-colors"
            >
              <div className="space-y-3 border-b border-[var(--border-hairline)] pb-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {isAr
                      ? `الحديث القدسي ${formatDigits(item.number, true)} · ${item.gradeAr}`
                      : `Hadith Qudsi #${item.number} · ${item.gradeEn}`}
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <div className="text-xs text-[var(--text-muted)]">
                    {isAr ? item.narratorAr : item.narratorEn}
                  </div>
                </div>

                {/* Top Action Toolbar (Before Reading Text) */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <SpeakArabicButton
                    id={`hadith-qudsi-${item.id}-${lang}`}
                    textAr={
                      isAr
                        ? `${item.titleAr}. ${item.narratorAr}. ${item.textAr}. الفائدة الإيمانية: ${item.insightAr}`
                        : `${item.titleEn}. ${item.narratorEn}. ${item.textEn}. Reflection: ${item.insightEn}`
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
                    {copiedId === item.id ? (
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
                          kicker: isAr ? 'من الأحاديث القدسية الصحيحة · الزاهد' : 'Authentic Hadith Qudsi · Al-Zahid',
                          mainText: isAr ? item.textAr : item.textEn,
                          source: isAr ? item.sourceAr : item.sourceEn,
                          isQuranText: false,
                        },
                        navigate
                      )
                    }
                    className="min-h-[36px] px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{isAr ? 'بطاقة دعوية' : 'Design Card'}</span>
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
                  {isAr ? 'الفائدة الإيمانية: ' : 'Reflection: '}
                </strong>
                {isAr ? item.insightAr : item.insightEn}
              </div>

              <div className="pt-1 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)] font-medium">
                  <BookOpenCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                  <span>{isAr ? item.sourceAr : item.sourceEn}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
