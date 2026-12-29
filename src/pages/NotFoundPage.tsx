import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Home,
  Library,
  Scale,
  Search,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppRoute } from '../types/zahed';

interface NotFoundPageProps {
  attemptedPath: string;
}

interface SmartSuggestion {
  labelAr: string;
  labelEn: string;
  route: AppRoute;
  pathHint: string;
}

function getSmartSuggestion(attemptedPath: string): SmartSuggestion | null {
  const normalized = (attemptedPath || '').toLowerCase();
  if (/tasbih|misbaha|dhikr|adhkar|سبح|ذكر/.test(normalized)) {
    return {
      labelAr: 'السبحة الإلكترونية وتطهير القلب والأذكار اليومية',
      labelEn: 'Digital Misbaha & Daily Adhkar',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' },
      pathHint: '/adhkar/tasbih',
    };
  }
  if (/mawarith|inherit|mirath|ميراث|مواريث/.test(normalized)) {
    return {
      labelAr: 'حاسبة المواريث الشرعية',
      labelEn: 'Islamic Inheritance Calculator',
      route: { view: 'inheritance' },
      pathHint: '/inheritance',
    };
  }
  if (/zaka|زكا/.test(normalized)) {
    return {
      labelAr: 'حاسبة الزكاة الشرعية',
      labelEn: 'Zakah Calculator',
      route: { view: 'zakah' },
      pathHint: '/zakah',
    };
  }
  if (/fiqh|فقه/.test(normalized)) {
    return {
      labelAr: 'موسوعة فقه السنّة الكاملة',
      labelEn: 'Encyclopedia of Fiqh al-Sunnah',
      route: { view: 'encyclopedia', slug: 'fiqh' },
      pathHint: '/fiqh',
    };
  }
  if (/quran|mushaf|قرآن|مصحف/.test(normalized)) {
    return {
      labelAr: 'المصحف الشريف وعلوم القرآن',
      labelEn: 'The Noble Mushaf & Quran Sciences',
      route: { view: 'encyclopedia', slug: 'quran' },
      pathHint: '/quran',
    };
  }
  if (/scholar|library|علماء|مكتب/.test(normalized)) {
    return {
      labelAr: 'مكتبة كبار العلماء',
      labelEn: 'Grand Scholars Library',
      route: { view: 'encyclopedia', slug: 'library' },
      pathHint: '/library',
    };
  }
  if (/radio|audio|إذاع|راديو/.test(normalized)) {
    return {
      labelAr: 'إذاعة القرآن الكريم والتلاوات',
      labelEn: 'Quran Radio & Recitations',
      route: { view: 'radio' },
      pathHint: '/radio',
    };
  }
  return null;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ attemptedPath }) => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const suggestion = getSmartSuggestion(attemptedPath);

  const quickSections: Array<{
    titleAr: string;
    titleEn: string;
    route: AppRoute;
    icon: React.ReactNode;
  }> = [
    {
      titleAr: 'المصحف الشريف',
      titleEn: 'Noble Mushaf',
      route: { view: 'encyclopedia', slug: 'quran' },
      icon: <BookOpen className="w-4 h-4 shrink-0" />,
    },
    {
      titleAr: 'موسوعة فقه السنة',
      titleEn: 'Fiqh al-Sunnah',
      route: { view: 'encyclopedia', slug: 'fiqh' },
      icon: <Scale className="w-4 h-4 shrink-0" />,
    },
    {
      titleAr: 'مكتبة كبار العلماء',
      titleEn: 'Grand Scholars Library',
      route: { view: 'encyclopedia', slug: 'library' },
      icon: <Library className="w-4 h-4 shrink-0" />,
    },
    {
      titleAr: 'السبحة والأذكار والمواقيت',
      titleEn: 'Tasbih, Adhkar & Prayers',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' },
      icon: <Compass className="w-4 h-4 shrink-0" />,
    },
    {
      titleAr: 'حاسبة المواريث الشرعية',
      titleEn: 'Inheritance Calculator',
      route: { view: 'inheritance' },
      icon: <Scale className="w-4 h-4 shrink-0" />,
    },
    {
      titleAr: 'البحث الشامل في الزاهد',
      titleEn: 'Global Search',
      route: { view: 'search' },
      icon: <Search className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <section
      aria-labelledby="not-found-heading"
      className="max-w-2xl mx-auto my-6 sm:my-10 rounded-3xl border border-[#C8A24A]/60 bg-[#F7F2E4] text-[#1F3A2E] dark:border-[var(--accent-gold-line)] dark:bg-[var(--bg-surface)] dark:text-[var(--text-primary)] p-6 sm:p-8 shadow-sm space-y-6 text-center"
    >
      <div className="space-y-2.5">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-[#C8A24A]/65 bg-[#EFE7D3] dark:bg-[var(--bg-canvas)] text-[#7A5208] dark:text-[var(--zahed-gold)] font-mono text-sm font-extrabold tracking-widest">
          404
        </div>
        <h1
          id="not-found-heading"
          className="font-editorial text-2xl sm:text-3xl font-extrabold text-[#1F3A2E] dark:text-[var(--text-primary)]"
        >
          {isAr ? 'الصفحة غير موجودة' : 'Page Not Found'}
        </h1>
        <p className="text-sm sm:text-base text-[#354E43] dark:text-[var(--text-secondary)] leading-relaxed max-w-lg mx-auto">
          {isAr
            ? 'الرابط الذي طلبته غير متوفر في موسوعة الزاهد، أو ربما تغيّر مساره.'
            : 'The page address you requested does not exist in Al-Zahid Encyclopedia, or its path may have changed.'}
        </p>
        {attemptedPath && (
          <div className="inline-block max-w-full overflow-hidden text-ellipsis px-3 py-1 rounded-lg border border-[#1F3A2E]/20 dark:border-[var(--border-hairline)] bg-white/75 dark:bg-[var(--bg-canvas)] text-xs font-mono text-[#1F3A2E] dark:text-[var(--text-secondary)]" dir="ltr">
            {attemptedPath}
          </div>
        )}
      </div>

      {suggestion && (
        <div className="rounded-2xl border border-emerald-700/30 bg-emerald-50/80 dark:border-emerald-400/30 dark:bg-emerald-950/30 p-4 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 dark:text-emerald-300">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'هل تقصد هذه الصفحة؟' : 'Did you mean this page?'}</span>
          </div>
          <div>
            <button
              type="button"
              onClick={() => navigate(suggestion.route)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#1F3A2E] text-[#F7F2E4] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
            >
              <span>{isAr ? suggestion.labelAr : suggestion.labelEn}</span>
              <span className="opacity-75 font-mono text-[11px]" dir="ltr">
                ({suggestion.pathHint})
              </span>
              <DirArrow className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1F3A2E] text-[#F7F2E4] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'العودة إلى الصفحة الرئيسية' : 'Return to Home'}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate({ view: 'search' })}
          className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#1F3A2E]/25 bg-white/85 text-[#1F3A2E] dark:border-[var(--border-hairline)] dark:bg-[var(--bg-canvas)] dark:text-[var(--text-primary)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:border-[#7A5208] dark:hover:border-[var(--zahed-gold)] transition-colors"
        >
          <Search className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'البحث في الموسوعة' : 'Search Encyclopedia'}</span>
        </button>
      </div>

      <div className="pt-4 border-t border-[#1F3A2E]/15 dark:border-[var(--border-hairline)] space-y-3 text-start">
        <p className="text-xs font-bold text-[#354E43] dark:text-[var(--text-muted)] text-center">
          {isAr ? 'أقسام رئيسية في موسوعة الزاهد' : 'Popular Sections in Al-Zahid'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {quickSections.map((sec) => (
            <button
              key={sec.titleEn}
              type="button"
              onClick={() => navigate(sec.route)}
              className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#C8A24A]/45 bg-[#EFE7D3]/80 hover:bg-[#E5D9BD] text-[#1F3A2E] dark:border-[var(--border-hairline)] dark:bg-[var(--bg-canvas)] dark:hover:border-[var(--zahed-gold)] dark:text-[var(--text-primary)] text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <span className="text-[#7A5208] dark:text-[var(--zahed-gold)]">{sec.icon}</span>
                <span className="break-words leading-snug">{isAr ? sec.titleAr : sec.titleEn}</span>
              </span>
              <DirArrow className="w-3.5 h-3.5 shrink-0 opacity-75" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
