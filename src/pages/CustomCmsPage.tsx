import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCms } from '../context/CmsContext';
import { CmsActionButton, CmsBlocksRenderer } from '../components/CmsBlocksRenderer';

interface CustomCmsPageProps {
  slug: string;
}

export const CustomCmsPage: React.FC<CustomCmsPageProps> = ({ slug }) => {
  const { lang, t, navigate } = useApp();
  const { getPublishedCustomPage } = useCms();
  const page = getPublishedCustomPage(slug);
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  if (!page) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-4">
        <h1 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
          {lang === 'ar' ? 'الصفحة غير متاحة أو غير منشورة بعد' : 'Page Not Available'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {lang === 'ar'
            ? 'هذه الصفحة غير متاحة حالياً أو قد تم نقلها.'
            : 'This page is currently unavailable or has been moved.'}
        </p>
        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold cursor-pointer"
        >
          {t.encyclopedia.backToHome}
        </button>
      </div>
    );
  }

  const title = lang === 'ar' ? page.titleAr : page.titleEn || page.titleAr;
  const subtitle = lang === 'ar' ? page.subtitleAr : page.subtitleEn || page.subtitleAr;
  const mission = lang === 'ar' ? page.missionAr : page.missionEn || page.missionAr;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{t.encyclopedia.backToHome}</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--text-primary)] font-medium">{title}</span>
      </div>

      <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-9 space-y-4">
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-lg font-medium text-[var(--accent-secondary)] dark:text-[var(--zahed-sand)] max-w-3xl">
            {subtitle}
          </p>
        )}
        {mission && (
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed pt-2 border-t border-[var(--border-hairline)] whitespace-pre-line">
            {mission}
          </p>
        )}
        {page.buttons && page.buttons.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {page.buttons.map((btn) => (
              <CmsActionButton key={btn.id} btn={btn} />
            ))}
          </div>
        )}
      </section>

      <CmsBlocksRenderer blocks={page.blocks || []} />
    </div>
  );
};
