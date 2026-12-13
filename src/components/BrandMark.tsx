import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useCms } from '../context/CmsContext';

export const OFFICIAL_LOGO_SRC =
  '/assets/aistudio/____________________________________9c871539.png';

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
  const { lang } = useApp();
  const { settings, resolvedLogoUrl } = useCms();
  const logoSrc = resolvedLogoUrl?.trim() || settings.theme.logoUrl?.trim() || OFFICIAL_LOGO_SRC;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [logoSrc]);

  const altText =
    lang === 'ar'
      ? 'الشعار الرسمي لمنصة الزاهد — موسوعة المعرفة الإسلامية'
      : 'Official emblem of Al-Zahid — The Islamic Knowledge Encyclopedia';

  if (variant === 'full') {
    const sizeClasses =
      size === 'hero'
        ? 'w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72'
        : size === 'lg'
          ? 'w-40 h-40'
          : 'w-28 h-28';

    return (
      <div
        className={`relative rounded-[2rem] p-1.5 border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-sm ${sizeClasses} ${className}`}
      >
        {!imgError ? (
          <img
            src={logoSrc}
            alt={altText}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain rounded-[1.65rem]"
          />
        ) : (
          <div className="w-full h-full rounded-[1.65rem] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex flex-col items-center justify-center p-4 text-center">
            <span className="font-editorial text-3xl font-bold text-[var(--zahed-gold)]">
              {lang === 'ar' ? 'الزاهد' : 'Al-Zahid'}
            </span>
            <span className="text-xs mt-1 opacity-85">
              {lang === 'ar' ? 'موسوعة المعرفة الإسلامية' : 'Islamic Knowledge Encyclopedia'}
            </span>
          </div>
        )}
      </div>
    );
  }

  // Derived Icon Variant: preserves the exact official portrait & golden medallion in compact sizes
  const iconDims =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full p-[2px] border border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] overflow-hidden ${iconDims} ${className}`}
    >
      {!imgError ? (
        <img
          src={logoSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full rounded-full object-cover object-[50%_18%] scale-[1.22]"
        />
      ) : (
        <span className="font-editorial text-sm font-bold text-[var(--zahed-gold)]">
          {lang === 'ar' ? 'ز' : 'Z'}
        </span>
      )}
    </span>
  );
};
