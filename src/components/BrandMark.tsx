import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useCms } from '../context/CmsContext';

export const OFFICIAL_LOGO_AR_SRC = '/assets/brand/logo-ar.webp';
export const OFFICIAL_LOGO_EN_SRC = '/assets/brand/logo-en.webp';
export const OFFICIAL_LOADER_AR_SRC = '/assets/brand/loader-ar.webp';
export const OFFICIAL_LOADER_EN_SRC = '/assets/brand/loader-en.webp';
export const OFFICIAL_LOGO_SRC = OFFICIAL_LOGO_AR_SRC;

const LEGACY_DELETED_LOGO_FRAGMENTS = ['9c871539.png', 'alzahed_Arabic_logo', 'alzahed_English_logo'];

function isCustomNonLegacyLogo(url: string | undefined): boolean {
  if (!url || !url.trim()) return false;
  const clean = url.trim();
  if (clean === OFFICIAL_LOGO_AR_SRC || clean === OFFICIAL_LOGO_EN_SRC) return false;
  return !LEGACY_DELETED_LOGO_FRAGMENTS.some((frag) => clean.includes(frag));
}

interface BrandMarkProps {
  variant?: 'icon' | 'full';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'icon',
  size = 'md',
  className = '',
}) => {
  const { locale, lang } = useApp();
  const { settings, resolvedLogoUrl } = useCms();

  const isAr = locale === 'ar' || lang === 'ar';
  const defaultLocalizedLogo = isAr ? OFFICIAL_LOGO_AR_SRC : OFFICIAL_LOGO_EN_SRC;

  // Respect custom admin override ONLY if it isn't one of the retired legacy assets
  const customOverride = isCustomNonLegacyLogo(resolvedLogoUrl)
    ? resolvedLogoUrl!.trim()
    : isCustomNonLegacyLogo(settings.theme.logoUrl)
      ? settings.theme.logoUrl!.trim()
      : null;

  const logoSrc = customOverride || defaultLocalizedLogo;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [logoSrc]);

  const altText = isAr
    ? 'الزاهد — موسوعة المعرفة الإسلامية'
    : 'Alzahed — The Islamic Knowledge Encyclopedia';

  if (variant === 'full') {
    const sizeClasses =
      size === 'hero'
        ? 'h-32 sm:h-40 md:h-44 w-auto max-w-[300px]'
        : size === 'lg'
          ? 'h-24 sm:h-28 w-auto max-w-[230px]'
          : 'h-16 sm:h-20 w-auto max-w-[180px]';

    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        {!imgError ? (
          <img
            src={logoSrc}
            alt={altText}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`${sizeClasses} object-contain select-none drop-shadow-[0_2px_6px_rgba(19,58,44,0.18)]`}
          />
        ) : (
          <span className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            {isAr ? 'الزاهد' : 'Alzahed'}
          </span>
        )}
      </div>
    );
  }

  // Compact Header / Sidebar / Footer Transparent Calligraphy Wordmark (adapts cleanly to AR & EN aspect ratios)
  const heightClass =
    size === 'sm'
      ? isAr
        ? 'h-8 sm:h-9'
        : 'h-7 sm:h-8'
      : size === 'lg'
        ? isAr
          ? 'h-12 sm:h-14'
          : 'h-11 sm:h-12'
        : isAr
          ? 'h-10 sm:h-11'
          : 'h-9 sm:h-10';

  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${className}`}>
      {!imgError ? (
        <img
          src={logoSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${heightClass} w-auto max-w-[138px] object-contain select-none drop-shadow-[0_1px_3px_rgba(19,58,44,0.16)]`}
        />
      ) : (
        <span className="font-editorial text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
          {isAr ? 'الزاهد' : 'Alzahed'}
        </span>
      )}
    </span>
  );
};
