import React from 'react';
import { useApp } from '../../context/AppContext';
import { OFFICIAL_LOADER_AR_SRC, OFFICIAL_LOADER_EN_SRC } from '../BrandMark';

interface ZahidLoadingLogoProps {
  labelAr?: string;
  labelEn?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Animated Peacock-Quill Calligraphy Loading Emblem
 * Automatically renders the Arabic animated logo when locale === 'ar'
 * and the English animated logo for all other languages.
 */
export const ZahidLoadingLogo: React.FC<ZahidLoadingLogoProps> = ({
  labelAr = 'جارٍ التحميل...',
  labelEn = 'Loading...',
  compact = false,
  className = '',
}) => {
  const { locale, lang } = useApp();
  const isAr = locale === 'ar' || lang === 'ar';
  const loaderSrc = isAr ? OFFICIAL_LOADER_AR_SRC : OFFICIAL_LOADER_EN_SRC;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`${
        compact ? 'py-10' : 'min-h-[55vh] py-16'
      } w-full flex flex-col items-center justify-center gap-3 text-center select-none ${className}`}
    >
      <img
        src={loaderSrc}
        alt={isAr ? 'الزاهد — جارٍ التحميل' : 'Alzahed — Loading'}
        width={compact ? 170 : 240}
        height={compact ? 170 : 240}
        className={`${
          compact ? 'w-36 h-36 sm:w-44 sm:h-44' : 'w-52 h-52 sm:w-64 sm:h-64'
        } object-contain drop-shadow-[0_6px_18px_rgba(19,58,44,0.16)]`}
      />
      <p className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tracking-wide opacity-85">
        {isAr ? labelAr : labelEn}
      </p>
    </div>
  );
};
