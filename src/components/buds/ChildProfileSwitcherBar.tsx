import React, { useEffect, useState } from 'react';
import { Award, Plus, UserCheck, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { formatDigits } from '../../lib/arabicDigits';
import {
  BUDS_CERT_ALBUM_EVENT,
  loadHeroCertificateAlbum,
} from '../../lib/budsCertificateAlbumService';
import { useBudsChildProfiles } from '../../lib/budsProfileService';

interface ChildProfileSwitcherBarProps {
  starsCount?: number;
  onOpenAlbum: () => void;
  onOpenParentsSetup: () => void;
}

const SWITCHER_COPY: Record<
  AppLocale,
  { activeHero: string; addChild: string; addChildrenCta: string; heroAlbum: string }
> = {
  ar: {
    activeHero: 'البطل:',
    addChild: 'إضافة طفل',
    addChildrenCta: 'أضف أسماء أطفالك',
    heroAlbum: 'ألبوم الشهادات',
  },
  en: {
    activeHero: 'Hero:',
    addChild: 'Add Child',
    addChildrenCta: 'Add children names',
    heroAlbum: 'Hero Album',
  },
  es: {
    activeHero: 'Héroe:',
    addChild: 'Añadir niño',
    addChildrenCta: 'Añade nombres de tus hijos',
    heroAlbum: 'Álbum',
  },
  fr: {
    activeHero: 'Héros :',
    addChild: 'Ajouter',
    addChildrenCta: 'Ajouter vos enfants',
    heroAlbum: 'Album',
  },
  nl: {
    activeHero: 'Held:',
    addChild: 'Kind +',
    addChildrenCta: 'Voeg namen van kinderen toe',
    heroAlbum: 'Album',
  },
  de: {
    activeHero: 'Held:',
    addChild: 'Kind +',
    addChildrenCta: 'Kindernamen hinzufügen',
    heroAlbum: 'Album',
  },
  tr: {
    activeHero: 'Kahraman:',
    addChild: 'Çocuk Ekle',
    addChildrenCta: 'Çocuklarınızın adını ekleyin',
    heroAlbum: 'Albüm',
  },
  id: {
    activeHero: 'Pahlawan:',
    addChild: 'Tambah Anak',
    addChildrenCta: 'Tambahkan nama anak',
    heroAlbum: 'Album',
  },
  it: {
    activeHero: 'Eroe:',
    addChild: 'Aggiungi',
    addChildrenCta: 'Aggiungi i nomi dei figli',
    heroAlbum: 'Album',
  },
};

/**
 * Clean flat (borderless) Child Profile Switcher + Hero Certificate Album Bar.
 * Zero nested boxes, zero horizontal overflow on 360px mobile screens.
 */
export const ChildProfileSwitcherBar: React.FC<ChildProfileSwitcherBarProps> = ({
  onOpenAlbum,
  onOpenParentsSetup,
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const t = SWITCHER_COPY[locale] || SWITCHER_COPY.en;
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
    <div className="pb-2.5 border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 min-w-0">
      {/* Child Profile Chips */}
      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
        {children.length > 0 ? (
          <>
            <span className="text-[11px] font-bold text-[var(--text-muted)] inline-flex items-center gap-1 shrink-0">
              <Users className="w-3.5 h-3.5 text-[#2D5A27] dark:text-[#F0CB75]" />
              <span>{t.activeHero}</span>
            </span>
            {children.map((child) => {
              const isSelected = activeChild?.id === child.id;
              return (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => selectChild(child.id)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && <UserCheck className="w-3.5 h-3.5 shrink-0" />}
                  <span className="break-words leading-snug max-w-[110px]">{child.name}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenParentsSetup}
              className="min-h-[32px] px-2 py-1 rounded-lg border border-dashed border-[var(--border-hairline)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span>{t.addChild}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onOpenParentsSetup}
            className="min-h-[32px] px-2.5 py-1 rounded-lg border border-dashed border-[#C9A24B]/60 bg-[#C9A24B]/8 text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 text-start cursor-pointer hover:bg-[#C9A24B]/15"
          >
            <Plus className="w-3.5 h-3.5 text-[#9A6F1C] dark:text-[#F0CB75] shrink-0" />
            <span>{t.addChildrenCta}</span>
          </button>
        )}
      </div>

      {/* Hero Certificate Album Button */}
      <button
        type="button"
        onClick={onOpenAlbum}
        className="min-h-[32px] px-2.5 py-1 rounded-lg border border-[#C9A24B]/55 bg-[#2D5A27]/10 dark:bg-[#C9A24B]/15 hover:bg-[#2D5A27]/18 dark:hover:bg-[#C9A24B]/22 text-xs font-extrabold text-[#1E4420] dark:text-[#F5DFAA] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors shrink-0"
      >
        <Award className="w-3.5 h-3.5 shrink-0" />
        <span>{t.heroAlbum}</span>
        {albumCount > 0 && (
          <span className="text-[11px] font-black opacity-85 tabular-nums">
            · {formatDigits(albumCount, isAr)}
          </span>
        )}
      </button>
    </div>
  );
};
