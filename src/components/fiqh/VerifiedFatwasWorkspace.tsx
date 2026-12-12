import React, { useMemo, useState } from 'react';
import { BookOpenCheck, Check, Copy, Palette, Scale, Search, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  FATWA_AUTHORITIES,
  FATWA_CATEGORIES,
  VERIFIED_FATWAS,
  type FatwaAuthorityId,
  type FatwaCategoryId,
  type VerifiedFatwaRecord,
} from '../../data/verifiedFatwasData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

interface VerifiedFatwasWorkspaceProps {
  initialCategory?: FatwaCategoryId | 'all';
}

export const VerifiedFatwasWorkspace: React.FC<VerifiedFatwasWorkspaceProps> = ({
  initialCategory = 'all',
}) => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [authority, setAuthority] = useState<FatwaAuthorityId | 'all'>('all');
  const [category, setCategory] = useState<FatwaCategoryId | 'all'>(initialCategory);
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = useMemo(() => {
    const q = normalizeArabicText(query.trim());
    const qLow = query.trim().toLowerCase();
    return VERIFIED_FATWAS.filter((item) => {
      if (authority !== 'all' && item.authority !== authority) return false;
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        normalizeArabicText(item.questionAr).includes(q) ||
        normalizeArabicText(item.rulingSummaryAr).includes(q) ||
        normalizeArabicText(item.detailsAr).includes(q) ||
        item.questionEn.toLowerCase().includes(qLow) ||
        item.rulingSummaryEn.toLowerCase().includes(qLow)
      );
    });
  }, [authority, category, query]);

  const handleCopy = async (item: VerifiedFatwaRecord) => {
    const text = isAr
      ? `السؤال: ${item.questionAr}\nالحكم الشرعي: ${item.rulingSummaryAr}\nالتفصيل: ${item.detailsAr}\nالدليل: ${item.evidenceAr}\nالمصدر: ${item.sourceRefAr}`
      : `Question: ${item.questionEn}\nRuling: ${item.rulingSummaryEn}\nDetails: ${item.detailsEn}\nEvidence: ${item.evidenceEn}\nSource: ${item.sourceRefEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? 'دار الإفتاء المصرية · مركز الأزهر العالمي للفتوى · كبار العلماء'
                  : 'Dar al-Ifta · Al-Azhar Global Fatwa Center · Grand Scholars'}
              </span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold">
              {isAr ? 'باب الفتاوى والأحكام وفقه الصيام والاعتكاف' : 'Verified Fatwas, Rulings & Fasting Guide'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 max-w-2xl leading-relaxed">
              {isAr
                ? 'فتاوى معتمدة ومبوّبة في العبادات والصيام والاعتكاف والمعاملات والأسرة والنوازل المعاصرة، مع الدليل الشرعي وإمكانية الاستماع والمشاركة.'
                : 'Authenticated rulings across worship, fasting, finance, family, and contemporary ethics with scriptural evidence and full narration.'}
            </p>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' }}
            title={isAr ? 'باب الفتاوى والأحكام الموثّقة — الزاهد' : 'Verified Fatwas & Rulings — Al-Zahid'}
            variant="onDark"
          />
        </div>

        {/* Authority Filter */}
        <div className="flex flex-wrap gap-1.5">
          {FATWA_AUTHORITIES.map((authItem) => {
            const active = authority === authItem.id;
            return (
              <button
                key={authItem.id}
                type="button"
                onClick={() => setAuthority(authItem.id)}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                {isAr ? authItem.ar : authItem.en}
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/10">
          {FATWA_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[var(--zahed-midnight)]'
                    : 'bg-black/20 text-white/80 hover:bg-black/35'
                }`}
              >
                {isAr ? cat.ar : cat.en}
              </button>
            );
          })}
        </div>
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
            placeholder={
              isAr
                ? 'ابحث في الفتاوى (المسح على الشراب، الصيام، الاعتكاف، البنوك، بر الوالدين...)'
                : 'Search verified fatwas...'
            }
            className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => {
            const authMeta = FATWA_AUTHORITIES.find((a) => a.id === item.authority);
            const catMeta = FATWA_CATEGORIES.find((c) => c.id === item.category);
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-3.5 hover:border-[var(--accent-gold)] transition-colors"
              >
                <div className="space-y-3 border-b border-[var(--border-hairline)] pb-3">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-[var(--accent-secondary)] flex flex-wrap items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 shrink-0" />
                      <span>{isAr ? authMeta?.ar : authMeta?.en}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isAr ? catMeta?.ar : catMeta?.en}</span>
                    </div>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
                      {isAr ? item.questionAr : item.questionEn}
                    </h3>
                  </div>

                  {/* Top Action Toolbar (Before Reading Text) */}
                  <div className="flex flex-wrap items-center gap-2">
                    <SpeakArabicButton
                      id={`verified-fatwa-${item.id}-${lang}`}
                      textAr={
                        isAr
                          ? `السؤال: ${item.questionAr}. خلاصة الحكم: ${item.rulingSummaryAr}. التفصيل: ${item.detailsAr}. الدليل: ${item.evidenceAr}`
                          : `Question: ${item.questionEn}. Summary: ${item.rulingSummaryEn}. Details: ${item.detailsEn}`
                      }
                      speechLang={isAr ? 'ar' : 'en'}
                      voiceStyle="scholar"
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
                          <span>{isAr ? 'نسخ الفتوى' : 'Copy'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        queueStudioCardAndNavigate(
                          {
                            kicker: isAr ? `فتوى موثّقة · ${authMeta?.ar || 'الأزهر ودار الإفتاء'}` : 'Verified Fatwa · Al-Zahid',
                            mainText: isAr
                              ? `${item.questionAr}\n\n${item.rulingSummaryAr}`
                              : `${item.questionEn}\n\n${item.rulingSummaryEn}`,
                            source: isAr ? item.sourceRefAr : item.sourceRefEn,
                            isQuranText: false,
                          },
                          navigate
                        )
                      }
                      className="min-h-[36px] px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Palette className="w-3.5 h-3.5" />
                      <span>{isAr ? 'بطاقة فتوى' : 'Design Card'}</span>
                    </button>
                  </div>
                </div>

                {/* Concise Verdict Box */}
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3.5 space-y-1">
                  <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {isAr ? 'خلاصة الحكم الشرعي:' : 'Summary Ruling:'}
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
                    {isAr ? item.rulingSummaryAr : item.rulingSummaryEn}
                  </p>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-[1.9]">
                  {isAr ? item.detailsAr : item.detailsEn}
                </p>

                <div className="text-xs sm:text-sm text-[var(--text-primary)] bg-[var(--bg-surface)]/80 border border-[var(--border-hairline)] rounded-xl p-3">
                  <strong className="text-[var(--accent-secondary)]">
                    {isAr ? 'الدليل الشرعي: ' : 'Scriptural Evidence: '}
                  </strong>
                  {isAr ? item.evidenceAr : item.evidenceEn}
                </div>

                <div className="pt-2 border-t border-[var(--border-hairline)] text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)] font-medium">
                    <BookOpenCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                    <span>{isAr ? item.sourceRefAr : item.sourceRefEn}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
