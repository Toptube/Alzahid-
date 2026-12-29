import React from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  Clock,
  Compass,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import type { AppRoute } from '../../types/zahed';

export type WorshipNavTab =
  | 'prayerTimes'
  | 'tasbih'
  | 'adhkar'
  | 'monthlySchedule'
  | 'qibla'
  | 'saved';

export const WORSHIP_SCREEN_ORDER: ReadonlyArray<{
  id: WorshipNavTab;
  route: AppRoute;
}> = [
  { id: 'prayerTimes', route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' } },
  { id: 'tasbih', route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' } },
  { id: 'adhkar', route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' } },
  { id: 'monthlySchedule', route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'monthly-schedule' } },
  { id: 'qibla', route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'qibla' } },
  { id: 'saved', route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'saved-worship' } },
];

export function getAdjacentWorshipRoute(
  activeTab: WorshipNavTab,
  delta: -1 | 1
): { id: WorshipNavTab; route: AppRoute } {
  const idx = WORSHIP_SCREEN_ORDER.findIndex((item) => item.id === activeTab);
  const safeIdx = idx === -1 ? 0 : idx;
  const nextIdx = (safeIdx + delta + WORSHIP_SCREEN_ORDER.length) % WORSHIP_SCREEN_ORDER.length;
  return WORSHIP_SCREEN_ORDER[nextIdx];
}

/** Crisp 1-word bottom navigation labels across all 9 supported languages (NO Home button) */
export const WORSHIP_ONE_WORD_LABELS: Record<AppLocale, Record<WorshipNavTab, string>> = {
  ar: {
    prayerTimes: 'المواقيت',
    tasbih: 'السبحة',
    adhkar: 'الأذكار',
    monthlySchedule: 'الشهر',
    qibla: 'القبلة',
    saved: 'المحفوظات',
  },
  en: {
    prayerTimes: 'Prayers',
    tasbih: 'Tasbih',
    adhkar: 'Adhkar',
    monthlySchedule: 'Month',
    qibla: 'Qibla',
    saved: 'Saved',
  },
  fr: {
    prayerTimes: 'Prières',
    tasbih: 'Tasbih',
    adhkar: 'Adhkar',
    monthlySchedule: 'Mois',
    qibla: 'Qibla',
    saved: 'Favoris',
  },
  es: {
    prayerTimes: 'Horarios',
    tasbih: 'Tasbih',
    adhkar: 'Adhkar',
    monthlySchedule: 'Mes',
    qibla: 'Qibla',
    saved: 'Guardados',
  },
  de: {
    prayerTimes: 'Zeiten',
    tasbih: 'Tasbih',
    adhkar: 'Adhkar',
    monthlySchedule: 'Monat',
    qibla: 'Qibla',
    saved: 'Merkliste',
  },
  tr: {
    prayerTimes: 'Vakitler',
    tasbih: 'Tesbih',
    adhkar: 'Zikir',
    monthlySchedule: 'Ay',
    qibla: 'Kıble',
    saved: 'Kayıtlı',
  },
  id: {
    prayerTimes: 'Jadwal',
    tasbih: 'Tasbih',
    adhkar: 'Dzikir',
    monthlySchedule: 'Bulan',
    qibla: 'Kiblat',
    saved: 'Tersimpan',
  },
  it: {
    prayerTimes: 'Preghiere',
    tasbih: 'Tasbih',
    adhkar: 'Adhkar',
    monthlySchedule: 'Mese',
    qibla: 'Qibla',
    saved: 'Salvati',
  },
  nl: {
    prayerTimes: 'Tijden',
    tasbih: 'Tasbih',
    adhkar: 'Adhkar',
    monthlySchedule: 'Maand',
    qibla: 'Qibla',
    saved: 'Bewaard',
  },
};

interface WorshipBottomNavBarProps {
  activeTab: WorshipNavTab;
  className?: string;
}

/** Custom lightweight Misbaha bead-ring icon matching the Al-Zahid mockup */
function MisbahaNavIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="4.2" r="1.4" />
      <circle cx="16.4" cy="5.8" r="1.35" />
      <circle cx="18.8" cy="10" r="1.35" />
      <circle cx="17.8" cy="14.7" r="1.35" />
      <circle cx="14.3" cy="18" r="1.35" />
      <circle cx="9.7" cy="18" r="1.35" />
      <circle cx="6.2" cy="14.7" r="1.35" />
      <circle cx="5.2" cy="10" r="1.35" />
      <circle cx="7.6" cy="5.8" r="1.35" />
      <path d="M12 18.2v3.3" />
      <path d="M10.8 21.3l1.2 1 1.2-1" />
    </svg>
  );
}

function renderTabIcon(id: WorshipNavTab, cls: string): React.ReactNode {
  switch (id) {
    case 'prayerTimes':
      return <Clock className={cls} />;
    case 'tasbih':
      return <MisbahaNavIcon className={cls} />;
    case 'adhkar':
      return <BookOpen className={cls} />;
    case 'monthlySchedule':
      return <CalendarDays className={cls} />;
    case 'qibla':
      return <Compass className={cls} />;
    case 'saved':
      return <Bookmark className={cls} />;
  }
}

export const WorshipBottomNavBar: React.FC<WorshipBottomNavBarProps & { variant?: 'bottom' | 'desktopTop' }> = ({
  activeTab,
  className = '',
  variant = 'bottom',
}) => {
  const { locale, navigate, theme } = useApp();
  const labels = WORSHIP_ONE_WORD_LABELS[locale] || WORSHIP_ONE_WORD_LABELS.en;
  const isDark = theme === 'dark';

  if (variant === 'desktopTop') {
    return (
      <nav
        aria-label={locale === 'ar' ? 'أقسام العبادات اليومية' : 'Daily Worship Tabs'}
        className={`hidden lg:grid w-full grid-cols-6 gap-1.5 pt-1 ${className}`}
      >
        {WORSHIP_SCREEN_ORDER.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <button
              key={`top_${item.id}`}
              type="button"
              onClick={() => navigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border inline-flex items-center justify-center gap-1.5 text-xs font-bold transition-colors cursor-pointer select-none ${
                isActive
                  ? isDark
                    ? 'border-[#d8b464]/70 bg-[#144335] text-[#f8e4a8]'
                    : 'border-[#1c5e46]/45 bg-[#1c5e46] text-[#faf7f0]'
                  : isDark
                    ? 'border-[#c9a85c]/25 bg-[#08241c]/80 text-[#dfd2b0] hover:border-[#d8b464]/60 hover:text-[#f8e4a8]'
                    : 'border-[#9e7a2b]/28 bg-[#faf5e7]/90 text-[#1F3A2E] hover:border-[#7A5208]'
              }`}
            >
              {renderTabIcon(item.id, 'w-4 h-4 shrink-0')}
              <span className="break-words leading-snug">{labels[item.id]}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label={locale === 'ar' ? 'شريط العبادات اليومية' : 'Daily Worship Navigation'}
      className={`lg:hidden w-full border-t pb-[env(safe-area-inset-bottom)] transition-colors ${
        isDark
          ? 'bg-[#07211a]/96 border-[#c9a85c]/30 text-[#d7c79e]'
          : 'bg-[#f4eddc]/96 border-[#9e7a2b]/28 text-[#3b4e43]'
      } backdrop-blur-md ${className}`}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-6 items-stretch">
        {WORSHIP_SCREEN_ORDER.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 sm:py-2 px-0.5 transition-all cursor-pointer select-none focus:outline-none ${
                isActive
                  ? isDark
                    ? 'bg-gradient-to-b from-[#d8b464]/30 via-[#c49c48]/14 to-transparent text-[#f8e4a8]'
                    : 'bg-gradient-to-b from-[#1a523f]/16 via-[#1a523f]/6 to-transparent text-[#134232]'
                  : isDark
                  ? 'hover:bg-white/5 text-[#cfc19c]/85 hover:text-[#f5dfa0]'
                  : 'hover:bg-[#1a523f]/5 text-[#495c51] hover:text-[#134232]'
              }`}
            >
              {/* Top golden/emerald indicator line for active item */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-1.5 sm:inset-x-4 h-[2.5px] rounded-full ${
                    isDark
                      ? 'bg-gradient-to-r from-transparent via-[#f3d485] to-transparent shadow-[0_0_10px_rgba(243,212,133,0.8)]'
                      : 'bg-gradient-to-r from-transparent via-[#1c5e46] to-transparent'
                  }`}
                />
              )}
              {renderTabIcon(
                item.id,
                `w-[18px] h-[18px] sm:w-5 sm:h-5 transition-transform ${
                  isActive ? 'scale-105' : ''
                }`
              )}
              <span className="text-[11px] font-bold leading-tight text-center whitespace-nowrap">
                {labels[item.id]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
