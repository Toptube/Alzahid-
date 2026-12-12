import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  Share2,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import { ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';
import { SpeakArabicButton } from '../components/common/SpeakArabicButton';
import { buildAbsoluteShareUrl } from '../lib/cleanRoutes';
import type { ContentEntryRecord, HadithGrade, RightsStatus } from '../types/zahed';

const HADITH_GRADE_BADGES: Record<
  HadithGrade,
  { ar: string; en: string; cls: string }
> = {
  sahih: {
    ar: 'صحيح',
    en: 'Sahih (Authentic)',
    cls: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200',
  },
  hasan: {
    ar: 'حسن',
    en: 'Hasan (Good)',
    cls: 'border-sky-500/40 bg-sky-500/10 text-sky-800 dark:text-sky-200',
  },
  daif: {
    ar: 'ضعيف (للعلم والبيان فقط)',
    en: 'Daif (Weak — Disclosed)',
    cls: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200',
  },
  mawdu: {
    ar: 'موضوع (تحذير علمي)',
    en: 'Mawdu (Fabricated — Warning)',
    cls: 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200',
  },
  unverified: {
    ar: 'درجة الحديث غير متحقق منها بعد',
    en: 'Grade Not Yet Verified',
    cls: 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]',
  },
};

const RIGHTS_LABELS: Record<RightsStatus, { ar: string; en: string }> = {
  owned: { ar: 'مملوك لموسوعة الزاهد', en: 'Owned by Al-Zahid' },
  licensed: { ar: 'محتوى مرخّص', en: 'Licensed Content' },
  public_domain: { ar: 'ملكية عامة موثّقة', en: 'Verified Public Domain' },
  needs_permission: { ar: 'يحتاج إذناً (غير منشور للعامة)', en: 'Needs Permission' },
};

interface EntryDetailPageProps {
  entryId: string;
}

export const EntryDetailPage: React.FC<EntryDetailPageProps> = ({ entryId }) => {
  const { lang, t, navigate } = useApp();
  const { isStaff } = useAuth();
  const { getEntryById, publishedEntries } = useContent();

  const isAr = lang === 'ar';
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [entry, setEntry] = useState<ContentEntryRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCitation, setCopiedCitation] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getEntryById(entryId).then((rec) => {
      if (!active) return;
      setEntry(rec);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [entryId, getEntryById]);

  const encyclopedia = entry ? ENCYCLOPEDIA_MAP[entry.encyclopediaId] : undefined;
  const branch = encyclopedia?.branches.find((b) => b.id === entry?.branchId);

  const permalink = useMemo(
    () => buildAbsoluteShareUrl({ view: 'entry', id: entryId }),
    [entryId]
  );

  const relatedEntries = useMemo(() => {
    if (!entry) return [];
    return publishedEntries
      .filter((e) => e.encyclopediaId === entry.encyclopediaId && e.id !== entry.id)
      .slice(0, 4);
  }, [entry, publishedEntries]);

  const handleShare = async () => {
    const shareTitle = entry
      ? `${isAr ? entry.titleAr : entry.titleEn || entry.titleAr} — ${isAr ? 'موسوعة الزاهد' : 'Al-Zahid'}`
      : 'Al-Zahid';

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: entry?.summaryAr || entry?.sourceName || '',
          url: permalink,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(permalink);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleCopyCitation = async () => {
    if (!entry) return;
    const parts = [
      isAr ? entry.titleAr : entry.titleEn || entry.titleAr,
      `${isAr ? 'المصدر' : 'Source'}: ${entry.sourceName}`,
      entry.sourceAuthor ? `${isAr ? 'المؤلف' : 'Author'}: ${entry.sourceAuthor}` : '',
      entry.sourceEdition ? `${isAr ? 'الطبعة' : 'Edition'}: ${entry.sourceEdition}` : '',
      entry.sourcePage ? `${isAr ? 'الصفحة' : 'Page'}: ${entry.sourcePage}` : '',
      entry.hadithGrade
        ? `${isAr ? 'الدرجة' : 'Grade'}: ${HADITH_GRADE_BADGES[entry.hadithGrade][lang]}${entry.hadithGrader ? ` (${entry.hadithGrader})` : ''}`
        : '',
      `${isAr ? 'موسوعة الزاهد' : 'Al-Zahid Encyclopedia'} — ${permalink}`,
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(parts.join(' | '));
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 2500);
    } catch {
      // ignore
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center text-sm text-[var(--text-secondary)]">
        {isAr ? 'جاري تحميل العنصر الموسوعي الموثّق...' : 'Loading verified encyclopedia entry...'}
      </div>
    );
  }

  if (!entry) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center space-y-4">
        <h1 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
          {isAr ? 'العنصر غير متاح حالياً' : 'Entry Not Available'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {isAr
            ? 'قد يكون هذا العنصر قيد المراجعة العلمية أو لم يُنشر للزوار بعد.'
            : 'This entry may still be undergoing scholarly review or has not been published yet.'}
        </p>
        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-sm font-semibold cursor-pointer"
        >
          {t.encyclopedia.backToHome}
        </button>
      </div>
    );
  }

  const isScripture = entry.knowledgeLayer === 'scripture';

  return (
    <div className="max-w-4xl mx-auto space-y-7">
      {/* Staff Draft Notice if not published */}
      {entry.status !== 'published' && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            {isAr
              ? `معاينة خاصة بالمشرفين: حالة هذا العنصر حالياً «${entry.status}» ولا يظهر للزوار العامين.`
              : `Staff Preview Only: This entry is currently "${entry.status}" and is hidden from public visitors.`}
          </span>
        </div>
      )}

      {/* Breadcrumb & Share Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{t.encyclopedia.backToHome}</span>
          </button>
          {encyclopedia && (
            <>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => navigate({ view: 'encyclopedia', slug: encyclopedia.id })}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
              >
                {encyclopedia.shortTitle[lang]}
              </button>
            </>
          )}
          {branch && (
            <>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--text-primary)] font-medium">{branch.title[lang]}</span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SpeakArabicButton
            id={`entry-detail-${entry.id}-${lang}`}
            textAr={
              isAr
                ? `${entry.titleAr}. ${entry.bodyAr}`
                : `${entry.titleEn || entry.titleAr}. ${entry.bodyEn || entry.summaryEn || entry.bodyAr}`
            }
            speechLang={isAr ? 'ar' : 'en'}
            quranRef={
              entry.surahNumber && entry.ayahNumber
                ? {
                    surah: entry.surahNumber,
                    fromAyah: entry.ayahNumber,
                    toAyah: entry.ayahEndNumber,
                  }
                : undefined
            }
            voiceStyle="scholar"
          />
          <button
            type="button"
            onClick={handleCopyCitation}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedCitation ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>
              {copiedCitation
                ? isAr
                  ? 'تم نسخ التوثيق'
                  : 'Citation Copied'
                : isAr
                  ? 'نسخ التوثيق العلمي'
                  : 'Copy Citation'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>
              {copiedLink
                ? isAr
                  ? 'تم نسخ الرابط الدائم'
                  : 'Link Copied'
                : isAr
                  ? 'مشاركة الرابط'
                  : 'Share Link'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Scholarly Article Surface */}
      <article className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-9 space-y-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          {encyclopedia && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-secondary)]">
              <EncyclopediaIcon iconKey={encyclopedia.iconKey} className="w-4 h-4" />
              <span>{encyclopedia.title[lang]}</span>
            </span>
          )}
          <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
          <span className="px-2.5 py-0.5 rounded-md border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold">
            {t.layers[entry.knowledgeLayer]?.title || entry.knowledgeLayer}
          </span>
          {entry.surahNumber && (
            <span className="px-2.5 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] tabular-nums">
              {isAr
                ? `سورة ${entry.surahNameAr || entry.surahNumber} · آية ${entry.ayahNumber}${entry.ayahEndNumber ? `–${entry.ayahEndNumber}` : ''}`
                : `Surah ${entry.surahNumber} · Ayah ${entry.ayahNumber}${entry.ayahEndNumber ? `–${entry.ayahEndNumber}` : ''}`}
              {entry.juzNumber ? ` · ${isAr ? `الجزء ${entry.juzNumber}` : `Juz ${entry.juzNumber}`}` : ''}
            </span>
          )}
        </div>

        <header className="space-y-2 border-b border-[var(--border-hairline)] pb-5">
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
            {isAr ? entry.titleAr : entry.titleEn || entry.titleAr}
          </h1>
        </header>

        {/* Strict Single-Language Body: Pure Arabic in Arabic Mode, Pure English in English Mode */}
        {isAr ? (
          <section
            dir="rtl"
            className={`rounded-2xl border p-5 sm:p-7 space-y-3 ${
              isScripture
                ? 'border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60'
            }`}
          >
            {isScripture && (
              <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                النص الشرعي الموثّق
              </div>
            )}
            <div
              className={`whitespace-pre-wrap text-[var(--text-primary)] ${
                isScripture
                  ? 'font-scripture text-2xl sm:text-[1.75rem]'
                  : 'text-base sm:text-lg leading-loose'
              }`}
            >
              {entry.bodyAr}
            </div>
          </section>
        ) : (
          <div className="space-y-4">
            {isScripture && (
              <section
                dir="rtl"
                className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 sm:p-7 space-y-2"
              >
                <div className="text-xs font-semibold text-[var(--accent-secondary)]" dir="ltr">
                  Verified Original Arabic Scripture
                </div>
                <div className="whitespace-pre-wrap font-scripture text-2xl sm:text-[1.75rem] text-[var(--text-primary)]">
                  {entry.bodyAr}
                </div>
              </section>
            )}

            <section
              dir="ltr"
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-5 sm:p-7 space-y-2"
            >
              {isScripture && (
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  Verified English Translation of Meaning
                </div>
              )}
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap">
                {entry.bodyEn || entry.summaryEn || entry.bodyAr}
              </p>
            </section>
          </div>
        )}

        {/* Specialized Hadith Grading Card */}
        {(entry.hadithGrade || entry.hadithNarrator || entry.hadithBook) && (
          <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)]/60 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)]" />
                <span>{isAr ? 'التخريج والحكم الحديثي' : 'Hadith Authentication Record'}</span>
              </div>
              {entry.hadithGrade && (
                <span
                  className={`px-3 py-1 rounded-lg border text-xs font-bold ${HADITH_GRADE_BADGES[entry.hadithGrade].cls}`}
                >
                  {HADITH_GRADE_BADGES[entry.hadithGrade][lang]}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
              {entry.hadithNarrator && (
                <div>
                  <strong className="text-[var(--text-primary)]">{isAr ? 'الراوي: ' : 'Narrator: '}</strong>
                  {entry.hadithNarrator}
                </div>
              )}
              {entry.hadithBook && (
                <div>
                  <strong className="text-[var(--text-primary)]">{isAr ? 'الكتاب والباب: ' : 'Book/Chapter: '}</strong>
                  {entry.hadithBook}
                </div>
              )}
              {entry.hadithNumber && (
                <div>
                  <strong className="text-[var(--text-primary)]">{isAr ? 'رقم الحديث: ' : 'Number: '}</strong>
                  <span className="tabular-nums">{entry.hadithNumber}</span>
                </div>
              )}
              {entry.hadithGrader && (
                <div>
                  <strong className="text-[var(--text-primary)]">{isAr ? 'من حكم عليه: ' : 'Grading Authority: '}</strong>
                  {entry.hadithGrader}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Tags (Strict Language Purity: hide Arabic-only tags in English mode) */}
        {entry.tags && entry.tags.length > 0 && (() => {
          const filteredTags = isAr
            ? entry.tags
            : entry.tags.filter((tg) => !/[\u0600-\u06FF]/.test(tg));
          if (filteredTags.length === 0) return null;
          return (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Tag className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              {filteredTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => navigate({ view: 'search', query: tag })}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--text-secondary)] hover:border-[var(--accent-gold)] cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          );
        })()}
      </article>

      {/* Mandatory Source Provenance Card (Rights & Approval Metadata visible to Staff/Super Admin only) */}
      <section
        className={`rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 grid grid-cols-1 ${
          isStaff ? 'md:grid-cols-2' : ''
        } gap-6`}
      >
        <div className="space-y-2.5 text-xs sm:text-sm">
          <h2 className="font-editorial text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-2">
            <BookOpenCheck className="w-4 h-4" />
            <span>{isAr ? 'بطاقة المصدر الموثّق' : 'Verified Source Card'}</span>
          </h2>
          <div className="space-y-1.5 text-[var(--text-secondary)]">
            <div>
              <strong className="text-[var(--text-primary)]">{isAr ? 'المصدر: ' : 'Source: '}</strong>
              {!isAr && /[\u0600-\u06FF]/.test(entry.sourceName)
                ? 'Al-Zahid Verified Scholarly Reference'
                : entry.sourceName}
            </div>
            {entry.commentatorName && (isAr || !/[\u0600-\u06FF]/.test(entry.commentatorName)) && (
              <div>
                <strong className="text-[var(--text-primary)]">{isAr ? 'المفسر / الشارح: ' : 'Commentator: '}</strong>
                {entry.commentatorName}
              </div>
            )}
            {entry.sourceAuthor && (isAr || !/[\u0600-\u06FF]/.test(entry.sourceAuthor)) && (
              <div>
                <strong className="text-[var(--text-primary)]">{isAr ? 'المؤلف: ' : 'Author: '}</strong>
                {entry.sourceAuthor}
              </div>
            )}
            {entry.madhhabOrSchool && (isAr || !/[\u0600-\u06FF]/.test(entry.madhhabOrSchool)) && (
              <div>
                <strong className="text-[var(--text-primary)]">{isAr ? 'المذهب / المدرسة: ' : 'School: '}</strong>
                {entry.madhhabOrSchool}
              </div>
            )}
            {entry.sourceEdition && (isAr || !/[\u0600-\u06FF]/.test(entry.sourceEdition)) && (
              <div>
                <strong className="text-[var(--text-primary)]">{isAr ? 'الطبعة / المحقق: ' : 'Edition: '}</strong>
                {entry.sourceEdition}
              </div>
            )}
            {entry.sourcePage && (
              <div>
                <strong className="text-[var(--text-primary)]">{isAr ? 'الجزء والصفحة: ' : 'Page: '}</strong>
                {entry.sourcePage}
              </div>
            )}
          </div>
        </div>

        {isStaff && (
          <div className="space-y-2.5 text-xs sm:text-sm md:border-s md:border-[var(--border-hairline)] md:ps-6">
            <h2 className="font-editorial text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'الاعتماد العلمي وحقوق النشر (خاص بالإدارة)' : 'Scholarly Verification & Rights (Staff)'}</span>
            </h2>
            <div className="space-y-1.5 text-[var(--text-secondary)]">
              <div>
                <strong className="text-[var(--text-primary)]">{isAr ? 'حالة الحقوق: ' : 'Rights: '}</strong>
                {RIGHTS_LABELS[entry.rightsStatus][lang]}
              </div>
              {entry.reviewerName && (
                <div>
                  <strong className="text-[var(--text-primary)]">{isAr ? 'المراجع المعتمد: ' : 'Approved By: '}</strong>
                  {entry.reviewerName}
                </div>
              )}
              {entry.approvedAt && (
                <div>
                  <strong className="text-[var(--text-primary)]">{isAr ? 'تاريخ الاعتماد: ' : 'Approval Date: '}</strong>
                  <span dir="ltr">{entry.approvedAt.slice(0, 10)}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Related Entries in the same Encyclopedia */}
      {relatedEntries.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {isAr ? 'عناصر موثّقة أخرى في نفس الموسوعة' : 'More Verified Entries in This Encyclopedia'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {relatedEntries.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => navigate({ view: 'entry', id: rel.id })}
                className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors space-y-1.5 cursor-pointer"
              >
                <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                  {isAr ? rel.titleAr : rel.titleEn || rel.titleAr}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {!isAr && /[\u0600-\u06FF]/.test(rel.sourceName)
                    ? 'Al-Zahid Verified Reference'
                    : rel.sourceName}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
