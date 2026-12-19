import React from 'react';
import { useApp } from '../../context/AppContext';
import { OFFICIAL_LOGO_AR_SRC, OFFICIAL_LOGO_EN_SRC } from '../BrandMark';

interface ZahidLoadingLogoProps {
  labelAr?: string;
  labelEn?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Lightweight Bilingual Calligraphic Reveal Loader
 * Uses the exact static transparent Arabic/English brand logos (0 extra image weight)
 * with a smooth GPU-accelerated RTL/LTR stroke-by-stroke write-in reveal animation.
 */
export const ZahidLoadingLogo: React.FC<ZahidLoadingLogoProps> = ({
  labelAr = 'جارٍ التحميل...',
  labelEn = 'Loading...',
  compact = false,
  className = '',
}) => {
  const { locale, lang } = useApp();
  const isAr = locale === 'ar' || lang === 'ar';
  const logoSrc = isAr ? OFFICIAL_LOGO_AR_SRC : OFFICIAL_LOGO_EN_SRC;
  const imgSizeClass = compact
    ? 'h-16 sm:h-20 w-auto max-w-[190px]'
    : 'h-24 sm:h-32 w-auto max-w-[270px]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`${
        compact ? 'py-10' : 'min-h-[55vh] py-16'
      } w-full flex flex-col items-center justify-center gap-4 text-center select-none ${className}`}
    >
      <div className="relative inline-flex items-center justify-center px-3 py-2">
        {/* Soft faint calligraphic guide silhouette */}
        <img
          src={logoSrc}
          alt=""
          aria-hidden="true"
          className={`${imgSizeClass} object-contain opacity-15 grayscale-[30%] pointer-events-none`}
        />
        {/* Crisp foreground logo smoothly writing itself RTL (Arabic) or LTR (other languages) */}
        <img
          src={logoSrc}
          alt={isAr ? 'الزاهد — جارٍ التحميل' : 'Alzahed — Loading'}
          className={`${imgSizeClass} object-contain absolute inset-0 m-auto drop-shadow-[0_6px_18px_rgba(19,58,44,0.22)] ${
            isAr ? 'zahed-logo-write-rtl' : 'zahed-logo-write-ltr'
          }`}
        />
      </div>

      {/* Slim emerald-gold calligraphic ink progress line */}
      <div className="w-32 sm:w-40 h-1 rounded-full bg-[var(--zahed-petrol)]/15 dark:bg-[var(--zahed-gold)]/15 overflow-hidden relative">
        <div
          dir="ltr"
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#2D5A27] via-[#C9A24B] to-[#2D5A27] zahed-ink-sweep"
        />
      </div>

      <p className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tracking-wide opacity-85">
        {isAr ? labelAr : labelEn}
      </p>
    </div>
  );
};
