import React, { useMemo, useState } from 'react';
import { BookOpenCheck, Check, Copy, HeartHandshake, Palette, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  COMPREHENSIVE_VERIFIED_DUAS,
  DUA_VOLUMES,
  type DuaVolumeId,
  type VerifiedDuaEntry,
} from '../../data/comprehensiveDuasData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

export const ComprehensiveDuasWorkspace: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [volume, setVolume] = useState<DuaVolumeId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const volumeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: COMPREHENSIVE_VERIFIED_DUAS.length };
    for (const item of COMPREHENSIVE_VERIFIED_DUAS) {
      counts[item.volume] = (counts[item.volume] || 0) + 1;
    }
    return counts;
  }, []);

  const items = useMemo(() => {
    const q = normalizeArabicText(query.trim());
    const qLow = query.trim().toLowerCase();
    return COMPREHENSIVE_VERIFIED_DUAS.filter((item) => {
      if (volume !== 'all' && item.volume !== volume) return false;
      if (!q) return true;
      return (
        normalizeArabicText(item.titleAr).includes(q) ||
        normalizeArabicText(item.textAr).includes(q) ||
        normalizeArabicText(item.noteAr).includes(q) ||
        normalizeArabicText(item.sourceAr).includes(q) ||
        item.titleEn.toLowerCase().includes(qLow) ||
        item.textEn.toLowerCase().includes(qLow)
      );
    });
  }, [volume, query]);

  const handleCopy = async (item: VerifiedDuaEntry) => {
    const text = isAr
      ? `${item.titleAr}\n${item.textAr}\n(${item.sourceAr})`
      : `${item.titleEn}\n${item.textEn}\n(${item.sourceEn})`;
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
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `${formatDigits(COMPREHENSIVE_VERIFIED_DUAS.length, true)} دعاءً موثّقاً في ${formatDigits(DUA_VOLUMES.length - 1, true)} مجلدات · القرآن الكريم والسنة الصحيحة والمأثور`
                  : `${COMPREHENSIVE_VERIFIED_DUAS.length} Verified Duas in ${DUA_VOLUMES.length - 1} Volumes · Quran & Sahih Sunnah`}
              </span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold">
              {isAr ? 'موسوعة ومجلدات الدعاء المستجاب' : 'Comprehensive Authentic Duas'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 max-w-2xl leading-relaxed">
              {isAr
                ? 'أدعية القرآن الكريم (منها أواخر البقرة وأدعية الأنبياء)، وجوامع الدعاء النبوي، وأدعية أبنائنا الطلبة والفهم والحفظ، وختم القرآن وسورة يس والاستخارة وتفريج الكرب — الآيات بصوت الشيخ محمد جبريل والأدعية بالصوت المصري الأصيل.'
                : 'Quranic supplications, Prophetic Jawami, prayers for students and exams, Khatm al-Quran, Surah Yasin, Istikharah, and distress relief — Quranic verses recited by Sheikh Muhammad Jibril.'}
            </p>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'adhkar', branchId: 'duas' }}
            title={isAr ? 'مجلدات الدعاء المستجاب — الزاهد' : 'Authentic Duas — Al-Zahid'}
            variant="onDark"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DUA_VOLUMES.map((v) => {
            const active = volume === v.id;
            const count = volumeCounts[v.id] || 0;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setVolume(v.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                <span>{isAr ? v.ar : v.en}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? 'text-[var(--zahed-midnight)]/80' : 'text-[var(--zahed-gold)]'
                  }`}
                >
                  ({formatDigits(count, isAr)})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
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
                  ? 'ابحث عن دعاء (أواخر البقرة، الطلبة، الامتحان، ختم القرآن، يس، الكرب، الرزق، الشفاء...)'
                  : 'Search authentic duas (Quran, Students, Khatm, Yasin, Distress, Healing...)'
              }
              className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
          </div>
          <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums shrink-0">
            {isAr
              ? `المعروض: ${formatDigits(items.length, true)} دعاء`
              : `Showing ${items.length} duas`}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-3.5 hover:border-[var(--accent-gold)] transition-colors"
            >
              <div className="space-y-3 border-b border-[var(--border-hairline)] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                    {formatDigits(idx + 1, isAr)}.
                  </span>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                </div>

                {/* Top Action Toolbar (Before Reading Text) */}
                <div className="flex flex-wrap items-center gap-2">
                  <SpeakArabicButton
                    id={`comprehensive-dua-${item.id}-${lang}`}
                    textAr={isAr ? item.textAr : item.textEn}
                    speechLang={isAr ? 'ar' : 'en'}
                    quranRef={item.quranRef}
                    voiceStyle="dua"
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
                          kicker: isAr ? 'من جوامع الدعاء المستجاب · الزاهد' : 'Authentic Dua · Al-Zahid',
                          mainText: isAr ? item.textAr : item.textEn,
                          source: isAr ? item.sourceAr : item.sourceEn,
                          isQuranText: Boolean(item.quranRef),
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

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {isAr ? item.noteAr : item.noteEn}
              </p>

              <div className="pt-2 border-t border-[var(--border-hairline)] text-xs">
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
