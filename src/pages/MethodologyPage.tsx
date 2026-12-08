import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { KnowledgeLayerId, ReviewStatus } from '../types/zahed';
import { BrandMark } from '../components/BrandMark';

type MethodologyTab = 'layers' | 'review' | 'ethics' | 'design';

const LAYER_IDS: KnowledgeLayerId[] = [
  'scripture',
  'tafsir_commentary',
  'fiqh_opinion',
  'editorial_summary',
  'human_sciences',
];

const REVIEW_STATES: ReviewStatus[] = [
  'draft',
  'in_review',
  'approved',
  'needs_update',
  'suspended',
];

const BRAND_SWATCHES = [
  { hex: '#123B46', bgClass: 'bg-[#123B46]', ar: 'الأزرق البترولي العميق', en: 'Deep Petrol Blue', roleAr: 'اللون الأساسي للثقة', roleEn: 'Primary trust anchor' },
  { hex: '#102A3A', bgClass: 'bg-[#102A3A]', ar: 'الأزرق الليلي', en: 'Midnight Blue', roleAr: 'خلفية الوضع الليلي', roleEn: 'Night mode canvas' },
  { hex: '#68734B', bgClass: 'bg-[#68734B]', ar: 'الأخضر الزيتوني', en: 'Olive Green', roleAr: 'اللون الثانوي للاتزان', roleEn: 'Secondary balance' },
  { hex: '#87906A', bgClass: 'bg-[#87906A]', ar: 'الزيتوني الناعم', en: 'Soft Olive', roleAr: 'تفاصيل الوضع الليلي', roleEn: 'Night secondary detail' },
  { hex: '#D8C6A5', bgClass: 'bg-[#D8C6A5]', ar: 'البيج الرملي', en: 'Sand Beige', roleAr: 'الأسطح الهادئة والفواصل', roleEn: 'Warm neutral surface' },
  { hex: '#F4EFE4', bgClass: 'bg-[#F4EFE4]', ar: 'العاجي الدافئ', en: 'Warm Ivory', roleAr: 'خلفية الوضع النهاري ونص الليلي', roleEn: 'Day canvas & night ink' },
  { hex: '#C6A15B', bgClass: 'bg-[#C6A15B]', ar: 'الذهبي الهادئ', en: 'Muted Gold', roleAr: 'إبراز محدود ومنضبط', roleEn: 'Restrained accent' },
  { hex: '#202B2B', bgClass: 'bg-[#202B2B]', ar: 'الحبر الداكن', en: 'Dark Ink Text', roleAr: 'نصوص الوضع النهاري', roleEn: 'Day primary typography' },
];

interface MethodologyPageProps {
  initialTab?: MethodologyTab;
}

export const MethodologyPage: React.FC<MethodologyPageProps> = ({
  initialTab = 'layers',
}) => {
  const { lang, t, theme, toggleTheme, toggleLang } = useApp();
  const [activeTab, setActiveTab] = useState<MethodologyTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const tabs: { id: MethodologyTab; label: string }[] = [
    { id: 'layers', label: t.methodology.tabs.layers },
    { id: 'review', label: t.methodology.tabs.review },
    { id: 'ethics', label: t.methodology.tabs.ethics },
    { id: 'design', label: t.methodology.tabs.design },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-9 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
          <ShieldCheck className="w-4 h-4" />
          <span>{t.brand.tagline}</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
          {t.methodology.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
          {t.methodology.subtitle}
        </p>

        {/* Interactive Tab Selector */}
        <div
          role="tablist"
          aria-label={t.methodology.title}
          className="pt-3 flex flex-wrap items-center gap-1.5"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: FIVE KNOWLEDGE LAYERS */}
      {activeTab === 'layers' && (
        <section className="space-y-5">
          <div className="space-y-2">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {t.methodology.layersHeading}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
              {t.methodology.layersIntro}
            </p>
          </div>

          <div className="space-y-3">
            {LAYER_IDS.map((layerId) => (
              <div
                key={layerId}
                className="p-5 sm:p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-1.5"
              >
                <h3 className="font-editorial text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {t.layers[layerId].title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {t.layers[layerId].desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: SCHOLARLY REVIEW, ROLES & COPYRIGHT */}
      {activeTab === 'review' && (
        <section className="space-y-8">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {t.methodology.reviewHeading}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-3xl">
                {t.methodology.reviewIntro}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {REVIEW_STATES.map((status, idx) => (
                <div
                  key={status}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1"
                >
                  <div className="text-xs text-[var(--text-muted)] tabular-nums">
                    0{idx + 1}
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {t.reviewStates[status]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {t.methodology.reviewRolesHeading}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.methodology.reviewRoles.map((item) => (
                <div
                  key={item.role}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-1.5"
                >
                  <h4 className="font-bold text-sm sm:text-base text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {item.role}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)]/70 p-6 space-y-2">
            <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {t.methodology.copyrightHeading}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {t.methodology.copyrightBody}
            </p>
          </div>
        </section>
      )}

      {/* TAB 3: ETHICS & HUMAN VOICE */}
      {activeTab === 'ethics' && (
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {t.methodology.ethicsHeading}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
              {t.methodology.ethicsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.methodology.ethicsCards.map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
              >
                <h3 className="font-editorial text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {card.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: DESIGN SYSTEM & OFFICIAL IDENTITY REFERENCE */}
      {activeTab === 'design' && (
        <section className="space-y-8">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8">
            <BrandMark variant="full" size="lg" />
            <div className="space-y-4 text-center md:text-start">
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {t.methodology.designHeading}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {t.methodology.designIntro}
              </p>

              {/* Derived Icon Sizes Verification */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                <div className="flex items-center gap-2.5">
                  <BrandMark variant="icon" size="sm" />
                  <BrandMark variant="icon" size="md" />
                  <BrandMark variant="icon" size="lg" />
                </div>
                <span className="text-xs text-[var(--text-muted)]">
                  {lang === 'ar'
                    ? 'الأيقونة المصغّرة المشتقة من الشعار الرسمي بوضوح في المقاسات الصغيرة'
                    : 'Compact App Icon derived directly from the official emblem'}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  {theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
                </button>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold cursor-pointer"
                >
                  {t.nav.switchToOtherLang}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {t.methodology.designSwatchesTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {BRAND_SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden"
                >
                  <div
                    className={`h-16 w-full border-b border-[var(--border-hairline)] ${swatch.bgClass}`}
                  />
                  <div className="p-3.5 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--text-primary)]">
                        {lang === 'ar' ? swatch.ar : swatch.en}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                        {swatch.hex}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {lang === 'ar' ? swatch.roleAr : swatch.roleEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              {t.methodology.designModesNote}
            </p>
          </div>
        </section>
      )}
    </div>
  );
};
