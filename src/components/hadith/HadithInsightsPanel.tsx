import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Palette,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  CURATED_AUTHENTIC_HADITHS,
  getHadithOfTheDay,
  HADITH_TOPICS,
  type CuratedHadithItem,
  type HadithTopicId,
} from '../../data/hadithCuratedData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

export const HadithInsightsPanel: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const dailyHadith = useMemo(() => getHadithOfTheDay(), []);
  const [dailyDetailsOpen, setDailyDetailsOpen] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState<HadithTopicId>('all');
  const [topicQuery, setTopicQuery] = useState('');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredHadiths = useMemo(() => {
    const q = normalizeArabicText(topicQuery);
    return CURATED_AUTHENTIC_HADITHS.filter((h) => {
      if (selectedTopic !== 'all' && h.topic !== selectedTopic) return false;
      if (!q) return true;
      const haystack = normalizeArabicText(
        `${h.titleAr} ${h.titleEn} ${h.textAr} ${h.textEn} ${h.sourceAr} ${h.keywords.join(' ')} ${h.vocabulary
          .map((v) => `${v.wordAr} ${v.meaningAr}`)
          .join(' ')}`
      );
      return haystack.includes(q);
    });
  }, [selectedTopic, topicQuery]);

  const handleCopy = async (item: CuratedHadithItem) => {
    const payload = isAr
      ? `«${item.textAr}»\n— ${item.narratorAr}\n(${item.sourceAr})\nمن موسوعة الزاهد`
      : `"${item.textEn}"\n— ${item.narratorEn} (${item.sourceEn})\nAl-Zahid Encyclopedia`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleShare = async (item: CuratedHadithItem) => {
    const text = isAr
      ? `«${item.textAr}» — ${item.sourceAr}`
      : `"${item.textEn}" — ${item.sourceEn}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: isAr ? item.titleAr : item.titleEn, text });
        return;
      } catch {
        // fallback to copy
      }
    }
    void handleCopy(item);
  };

  const handleDesignCard = (item: CuratedHadithItem) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'حديث اليوم — من هدي النبوة' : 'Hadith of the Day — Authentic Sunnah',
        mainText: isAr ? `«${item.textAr}»` : `"${item.textEn}"`,
        source: isAr ? `${item.sourceAr} · ${item.gradeAr}` : `${item.sourceEn} · ${item.gradeEn}`,
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. HADITH OF THE DAY FEATURED CARD */}
      <section className="rounded-2xl border border-[var(--zahed-gold)]/55 bg-gradient-to-br from-[var(--zahed-petrol)] to-[#0a232e] text-[var(--zahed-ivory)] p-5 sm:p-6 space-y-4 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold)]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'حديث اليوم الموثّق' : 'Verified Hadith of the Day'}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isAr ? dailyHadith.gradeAr : dailyHadith.gradeEn}</span>
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-white/75 font-medium">
            {isAr ? dailyHadith.narratorAr : dailyHadith.narratorEn}
          </p>
          <p
            dir="rtl"
            className="font-scripture text-2xl sm:text-[27px] leading-[2.1] text-[var(--zahed-ivory)]"
          >
            «{dailyHadith.textAr}»
          </p>
          {!isAr && (
            <p dir="ltr" className="text-sm sm:text-base text-white/90 leading-relaxed pt-1">
              “{dailyHadith.textEn}”
            </p>
          )}
          <p className="text-xs text-[var(--zahed-gold)] font-semibold pt-1">
            {isAr ? dailyHadith.sourceAr : dailyHadith.sourceEn}
          </p>
        </div>

        {/* Collapsible Gharib Vocabulary & Practical Lessons */}
        <div className="rounded-xl bg-black/25 border border-white/15 overflow-hidden">
          <button
            type="button"
            onClick={() => setDailyDetailsOpen((v) => !v)}
            className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-bold text-[var(--zahed-gold)] cursor-pointer hover:bg-white/5"
          >
            <span>
              {isAr ? 'شرح غريب الألفاظ والفوائد المستنبطة' : 'Vocabulary Explanation & Key Lessons'}
            </span>
            {dailyDetailsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {dailyDetailsOpen && (
            <div className="px-3.5 pb-3.5 pt-1 space-y-3 border-t border-white/10 text-xs sm:text-sm">
              {dailyHadith.vocabulary.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-white/70">
                    {isAr ? 'معاني الكلمات:' : 'Key Terms:'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {dailyHadith.vocabulary.map((v, i) => (
                      <div key={i} className="rounded-lg bg-white/10 px-3 py-2 text-xs leading-relaxed">
                        <strong className="text-[var(--zahed-gold)]">
                          {isAr ? v.wordAr : `${v.wordAr} (${v.wordEn})`}:{' '}
                        </strong>
                        <span className="text-white/90">{isAr ? v.meaningAr : v.meaningEn}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <div className="text-[11px] font-bold text-white/70">
                  {isAr ? 'ما يُستفاد من الحديث:' : 'Practical Takeaways:'}
                </div>
                <ul className="space-y-1 text-xs text-white/90 leading-relaxed list-disc list-inside">
                  {(isAr ? dailyHadith.lessonsAr : dailyHadith.lessonsEn).map((l, idx) => (
                    <li key={idx}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleDesignCard(dailyHadith)}
            className="h-9 px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" />
            <span>{isAr ? 'صمّم كبطاقة' : 'Design as Card'}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopy(dailyHadith)}
            className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedId === dailyHadith.id ? (
              <Check className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedId === dailyHadith.id ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleShare(dailyHadith)}
            className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'مشاركة' : 'Share'}</span>
          </button>
        </div>
      </section>

      {/* 2. TOPICAL AUTHENTIC HADITH BROWSER & GHARIB EXPLAINER */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[var(--accent-secondary)]" />
              <span>{isAr ? 'مختارات السنة النبوية حسب الموضوع' : 'Topical Authentic Hadiths'}</span>
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              {isAr
                ? 'أحاديث صحيحة مخرّجة مع شرح مبسّط لغريب الألفاظ وفوائد عملية.'
                : 'Verified Sahih narrations with simplified vocabulary notes and lessons.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value as HadithTopicId)}
              aria-label={isAr ? 'تصفية حسب الموضوع' : 'Filter by Topic'}
              className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
            >
              {HADITH_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {isAr ? t.labelAr : t.labelEn}
                </option>
              ))}
            </select>

            <div className="relative sm:w-56">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder={isAr ? 'ابحث بموضوع أو كلمة غريبة...' : 'Search topic or term...'}
                className="w-full h-10 ps-8 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)]"
              />
            </div>
          </div>
        </div>

        {filteredHadiths.length === 0 ? (
          <p className="text-center text-xs text-[var(--text-muted)] py-8">
            {isAr ? 'لا توجد أحاديث مطابقة لهذا البحث.' : 'No narrations match this search.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredHadiths.map((item) => {
              const isOpen = expandedCardId === item.id;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold text-[var(--accent-secondary)]">
                        {isAr ? item.titleAr : item.titleEn}
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                        {isAr ? item.gradeAr : item.gradeEn}
                      </span>
                    </div>

                    <p
                      dir="rtl"
                      className="font-scripture text-lg sm:text-xl text-[var(--text-primary)] leading-[2]"
                    >
                      «{item.textAr}»
                    </p>
                    {!isAr && (
                      <p dir="ltr" className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        “{item.textEn}”
                      </p>
                    )}

                    <p className="text-[11px] text-[var(--text-muted)]">
                      {isAr ? `${item.narratorAr} · ${item.sourceAr}` : `${item.narratorEn} · ${item.sourceEn}`}
                    </p>
                  </div>

                  {isOpen && (
                    <div className="pt-2.5 border-t border-[var(--border-hairline)] space-y-2 text-xs">
                      {item.vocabulary.map((v, i) => (
                        <div key={i} className="rounded-lg bg-[var(--bg-surface)] px-2.5 py-1.5 leading-relaxed">
                          <strong className="text-[var(--accent-secondary)]">
                            {isAr ? v.wordAr : `${v.wordAr} (${v.wordEn})`}:{' '}
                          </strong>
                          <span className="text-[var(--text-primary)]">
                            {isAr ? v.meaningAr : v.meaningEn}
                          </span>
                        </div>
                      ))}
                      <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1">
                        {(isAr ? item.lessonsAr : item.lessonsEn).map((l, idx) => (
                          <li key={idx}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(isOpen ? null : item.id)}
                      className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>
                        {isOpen
                          ? isAr
                            ? 'إخفاء الشرح'
                            : 'Hide Notes'
                          : isAr
                            ? 'شرح الغريب والفوائد'
                            : 'Words & Lessons'}
                      </span>
                      {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleCopy(item)}
                        title={isAr ? 'نسخ' : 'Copy'}
                        className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] inline-flex items-center justify-center cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDesignCard(item)}
                        className="h-8 px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                        <span>{isAr ? 'بطاقة' : 'Card'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
