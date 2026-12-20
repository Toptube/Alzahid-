import React, { useEffect, useState } from 'react';
import { Award, Plus, Star, UserCheck, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDigits } from '../../lib/arabicDigits';
import {
  BUDS_CERT_ALBUM_EVENT,
  loadHeroCertificateAlbum,
} from '../../lib/budsCertificateAlbumService';
import { useBudsChildProfiles } from '../../lib/budsProfileService';

interface ChildProfileSwitcherBarProps {
  starsCount: number;
  onOpenAlbum: () => void;
  onOpenParentsSetup: () => void;
}

/**
 * Compact Child Profile Switcher + Hero Certificate Album Bar
 * Appears cleanly at the top of Al-Zahid Buds so families sharing one phone
 * can switch between children in 1 tap and open each child's saved certificates.
 */
export const ChildProfileSwitcherBar: React.FC<ChildProfileSwitcherBarProps> = ({
  starsCount,
  onOpenAlbum,
  onOpenParentsSetup,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const { children, activeChild, activeChildId, selectChild } = useBudsChildProfiles();
  const [albumCount, setAlbumCount] = useState<number>(() =>
    loadHeroCertificateAlbum(activeChildId).length
  );

  useEffect(() => {
    const refresh = () => setAlbumCount(loadHeroCertificateAlbum(activeChildId).length);
    refresh();
    window.addEventListener(BUDS_CERT_ALBUM_EVENT, refresh);
    return () => window.removeEventListener(BUDS_CERT_ALBUM_EVENT, refresh);
  }, [activeChildId]);

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shadow-xs">
      {/* Left / Right Zone: Child Profile Chips */}
      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
        {children.length > 0 ? (
          <>
            <span className="text-[11px] font-bold text-[var(--text-muted)] inline-flex items-center gap-1 me-1 shrink-0">
              <Users className="w-3.5 h-3.5 text-[#2D5A27] dark:text-[#F0CB75]" />
              <span>{isAr ? 'البطل الحالي:' : 'Active Hero:'}</span>
            </span>
            {children.map((child) => {
              const isSelected = activeChild?.id === child.id;
              return (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => selectChild(child.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && <UserCheck className="w-3.5 h-3.5 shrink-0" />}
                  <span>{child.name}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenParentsSetup}
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-dashed border-[var(--border-hairline)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAr ? 'إضافة طفل' : 'Add Child'}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onOpenParentsSetup}
            className="min-h-[34px] px-3 py-1 rounded-xl border border-dashed border-[#C9A24B]/60 bg-[#C9A24B]/8 text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:bg-[#C9A24B]/15"
          >
            <Plus className="w-3.5 h-3.5 text-[#9A6F1C] dark:text-[#F0CB75]" />
            <span>
              {isAr ? 'أضف أسماء أطفالك ليحفظ لكل طفل نجومه وشهاداته' : 'Add your children for personal stars & certificates'}
            </span>
          </button>
        )}
      </div>

      {/* Stars + Hero Certificate Album Button */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs font-extrabold text-[#9A6F1C] dark:text-[#F0CB75] inline-flex items-center gap-1 tabular-nums whitespace-nowrap">
          <Star className="w-4 h-4 fill-current shrink-0" />
          <span>
            {formatDigits(starsCount, isAr)} {isAr ? 'نجمة' : 'Stars'}
          </span>
        </span>

        <button
          type="button"
          onClick={onOpenAlbum}
          className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#C9A24B]/55 bg-[#2D5A27]/10 dark:bg-[#C9A24B]/15 hover:bg-[#2D5A27]/18 dark:hover:bg-[#C9A24B]/22 text-xs font-extrabold text-[#1E4420] dark:text-[#F5DFAA] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
        >
          <Award className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'ألبوم الشهادات' : 'Hero Album'}</span>
          {albumCount > 0 && (
            <span className="text-[11px] font-black opacity-85 tabular-nums">
              · {formatDigits(albumCount, isAr)}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
