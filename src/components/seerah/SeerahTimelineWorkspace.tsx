import React, { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Palette,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  SEERAH_ERAS,
  SEERAH_MILESTONES,
  type SeerahEraId,
  type SeerahMilestone,
} from '../../data/seerahTimelineData';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

export const SeerahTimelineWorkspace: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [selectedEra, setSelectedEra] = useState<SeerahEraId>('all');
  const [activeId, setActiveId] = useState<string>(SEERAH_MILESTONES[0].id);

  const visibleMilestones = useMemo(() => {
    if (selectedEra === 'all') return SEERAH_MILESTONES;
    return SEERAH_MILESTONES.filter((m) => m.era === selectedEra);
  }, [selectedEra]);

  const activeIndex = useMemo(() => {
    const idx = visibleMilestones.findIndex((m) => m.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [visibleMilestones, activeId]);

  const current: SeerahMilestone = visibleMilestones[activeIndex] || SEERAH_MILESTONES[0];

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const handleSelectEra = (era: SeerahEraId) => {
    setSelectedEra(era);
    const nextList = era === 'all' ? SEERAH_MILESTONES : SEERAH_MILESTONES.filter((m) => m.era === era);
    if (nextList.length > 0 && !nextList.some((m) => m.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  };

  const handleStep = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(visibleMilestones.length - 1, activeIndex + delta));
    const target = visibleMilestones[nextIdx];
    if (target) setActiveId(target.id);
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Header Banner */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'السيرة النبوية بالترتيب الزمني الموثّق'
                  : 'Verified Chronological Prophetic Seerah'}
              </span>
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5">
              {isAr ? 'الخط الزمني التفاعلي للسيرة النبوية الشريفة' : 'Interactive Prophetic Seerah Timeline'}
            </h2>
          </div>

          <span className="text-xs font-bold text-[var(--zahed-gold)] tabular-nums">
            {isAr
              ? `المحطة ${activeIndex + 1} من ${visibleMilestones.length}`
              : `Milestone ${activeIndex + 1} of ${visibleMilestones.length}`}
          </span>
        </div>

        {/* Era Filter Row */}
        <div className="flex flex-wrap gap-1.5">
          {SEERAH_ERAS.map((era) => {
            const active = selectedEra === era.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => handleSelectEra(era.id)}
                className={`h-9 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                {isAr ? era.ar : era.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Timeline Strip + Active Milestone Card */}
      <div className="p-4 sm:p-6 space-y-5">
        {/* Scrollable Chronological Milestone Track */}
        <div className="flex items-stretch gap-2 overflow-x-auto pb-2">
          {visibleMilestones.map((m, idx) => {
            const isSelected = m.id === current.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveId(m.id)}
                className={`min-w-[165px] max-w-[205px] text-start p-3 rounded-xl border transition-colors shrink-0 cursor-pointer space-y-1 ${
                  isSelected
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <div
                  className={`text-[11px] font-bold tabular-nums ${
                    isSelected ? 'text-[var(--zahed-gold)]' : 'text-[var(--accent-secondary)]'
                  }`}
                >
                  {idx + 1}. {isAr ? m.yearLabelAr : m.yearLabelEn}
                </div>
                <div className="font-editorial text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                  {isAr ? m.titleAr : m.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Detailed Stage */}
        <article className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-[var(--accent-secondary)]">
                <span className="tabular-nums">{isAr ? current.yearLabelAr : current.yearLabelEn}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{isAr ? current.locationAr : current.locationEn}</span>
                </span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {isAr ? current.titleAr : current.titleEn}
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                queueStudioCardAndNavigate(
                  {
                    kicker: isAr
                      ? `من السيرة النبوية · ${current.yearLabelAr}`
                      : `Prophetic Seerah · ${current.yearLabelEn}`,
                    mainText: isAr ? current.cardQuoteAr : current.cardQuoteEn,
                    source: isAr ? current.sourceAr : current.sourceEn,
                    isQuranText: false,
                  },
                  navigate
                )
              }
              className="h-9 px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{isAr ? 'صمّم كبطاقة' : 'Design Card'}</span>
            </button>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.95]">
            {isAr ? current.summaryAr : current.summaryEn}
          </p>

          {/* Practical Lessons */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAr ? 'دروس وعِبَر لحياتنا اليوم:' : 'Practical Lessons for Today:'}</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
              {(isAr ? current.lessonsAr : current.lessonsEn).map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </div>

          {/* Source & Prev/Next Milestone Navigation */}
          <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>
                {isAr ? 'المصدر الموثّق:' : 'Verified Source:'}{' '}
                <strong className="text-[var(--text-secondary)]">
                  {isAr ? current.sourceAr : current.sourceEn}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={() => handleStep(-1)}
                className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <PrevIcon className="w-4 h-4" />
                <span>{isAr ? 'المحطة السابقة' : 'Previous'}</span>
              </button>
              <button
                type="button"
                disabled={activeIndex >= visibleMilestones.length - 1}
                onClick={() => handleStep(1)}
                className="h-9 px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <span>{isAr ? 'المحطة التالية' : 'Next'}</span>
                <NextIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
