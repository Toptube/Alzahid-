import React, { useEffect, useMemo, useState } from 'react';
import {
  Home,
  LocateFixed,
  MapPin,
  Search,
  Settings,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import {
  CALC_METHODS,
  detectUserLocationSmart,
  loadSavedPrayerLocation,
  PRAYER_CITIES,
  savePrayerLocation,
  type CalcMethodId,
  type SavedPrayerLocation,
} from '../../lib/prayerTimesService';
import {
  ADHAN_VOICES,
  loadWorshipPrefs,
  playAdhanVoice,
  saveWorshipPrefs,
  stopAdhanAudio,
  subscribeAdhanPlaying,
  type AdhanVoiceId,
  type WorshipPreferences,
} from '../../lib/worshipAudioEngine';
import { WorshipBottomNavBar, type WorshipNavTab } from './WorshipBottomNavBar';

const HOME_ARIA: Record<AppLocale, string> = {
  ar: 'الرئيسية',
  en: 'Home',
  fr: 'Accueil',
  es: 'Inicio',
  de: 'Start',
  tr: 'Ana Sayfa',
  id: 'Beranda',
  it: 'Home',
  nl: 'Home',
};

interface WorshipSanctuaryShellProps {
  activeTab: WorshipNavTab;
  title: string;
  subtitlePill?: React.ReactNode;
  leftExtraButton?: React.ReactNode;
  onOpenSettings?: () => void;
  children: React.ReactNode;
}

/**
 * Exact, crisp, non-distorted Islamic Arched Mosque Plaque matching all 6 user mockups:
 * - Crisp fixed-proportion top mosque-dome finial (never stretched!)
 * - Clean emerald-gold beveled cartouche frame with delicate diamond lattice end-wings
 * - Single-row compact height so every worship screen fits comfortably on one mobile screen
 */
export const OrnateSanctuaryCartouche: React.FC<{
  title: string;
  isDark: boolean;
}> = ({ title, isDark }) => {
  return (
    <div className="relative flex flex-col items-center select-none mx-auto">
      {/* Proportional Top Mosque-Dome Crest (fixed aspect ratio — NEVER distorted) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 140 28"
        className="w-[106px] sm:w-[126px] h-[21px] sm:h-[25px] -mb-[5px] relative z-10 shrink-0"
      >
        {/* Arch silhouette behind mosque */}
        <path
          d="M 10 28 C 28 24, 48 16, 70 3 C 92 16, 112 24, 130 28 Z"
          fill={isDark ? '#0e372b' : '#faf3e2'}
          stroke={isDark ? '#e6c26e' : '#a88233'}
          strokeWidth="1.6"
        />
        {/* Golden Mosque Dome + Twin Minarets */}
        <g fill={isDark ? '#f2d382' : '#9c711f'}>
          <path d="M70 7 L71 11 H69 Z" />
          <path d="M70 11 C64.5 14 60 17.5 59 24 H81 C80 17.5 75.5 14 70 11 Z" />
          <path d="M53.5 15 L54.8 18.5 H55.6 V24 H51.4 V18.5 H52.2 Z" opacity="0.9" />
          <path d="M86.5 15 L87.8 18.5 H88.6 V24 H84.4 V18.5 H85.2 Z" opacity="0.9" />
        </g>
      </svg>

      {/* Main Crisp Emerald-Gold Plaque with Geometric Diamond End-Wings */}
      <div
        className={`relative inline-flex items-center justify-center px-6 sm:px-9 py-1.5 sm:py-2 rounded-2xl border-[1.5px] min-w-[178px] sm:min-w-[235px] max-w-[260px] sm:max-w-[330px] shadow-[0_6px_18px_rgba(0,0,0,0.35)] ${
          isDark
            ? 'bg-gradient-to-b from-[#134636] via-[#0d3428] to-[#08221a] border-[#e6c26e]'
            : 'bg-gradient-to-b from-[#fffdf7] via-[#f7edd6] to-[#eadbc0] border-[#a88233]'
        }`}
      >
        {/* Left Ornamental Lattice Wing */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 36"
          className="hidden sm:block absolute -left-3.5 top-1/2 -translate-y-1/2 w-5 h-7 pointer-events-none"
        >
          <path
            d="M22 2 L4 18 L22 34"
            fill={isDark ? '#0c3025' : '#f5ebd3'}
            stroke={isDark ? '#e6c26e' : '#a88233'}
            strokeWidth="1.5"
          />
          <circle cx="14" cy="18" r="2.2" fill={isDark ? '#f2d382' : '#9c711f'} />
        </svg>

        {/* Right Ornamental Lattice Wing */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 36"
          className="hidden sm:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-5 h-7 pointer-events-none"
        >
          <path
            d="M2 2 L20 18 L2 34"
            fill={isDark ? '#0c3025' : '#f5ebd3'}
            stroke={isDark ? '#e6c26e' : '#a88233'}
            strokeWidth="1.5"
          />
          <circle cx="10" cy="18" r="2.2" fill={isDark ? '#f2d382' : '#9c711f'} />
        </svg>

        {/* Inner Subtle Gold Hairline Border */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-[3px] rounded-xl border ${
            isDark ? 'border-[#f3d485]/28' : 'border-[#a88233]/28'
          }`}
        />

        <h1
          className={`relative z-10 font-editorial text-lg sm:text-2xl font-extrabold tracking-tight leading-tight whitespace-nowrap truncate ${
            isDark ? 'text-[#f8e4a8]' : 'text-[#123d2e]'
          }`}
        >
          {title}
        </h1>
      </div>
    </div>
  );
};

/** Subtle Islamic 8-point star arabesque + twilight crescent & mosque silhouette */
export const SanctuaryBackgroundDecor: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const stroke = isDark ? 'rgba(218, 185, 107, 0.08)' : 'rgba(22, 74, 57, 0.055)';
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
      >
        <defs>
          <pattern id="zahed-sanctuary-pattern" width="88" height="88" patternUnits="userSpaceOnUse">
            <g fill="none" stroke={stroke} strokeWidth="0.85">
              <rect x="18" y="18" width="52" height="52" />
              <rect x="18" y="18" width="52" height="52" transform="rotate(45 44 44)" />
              <circle cx="44" cy="44" r="14" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#zahed-sanctuary-pattern)" />
      </svg>

      {/* Subtle golden crescent moon glow on top-end + mosque dome silhouette on top-start */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 200"
        className="pointer-events-none absolute top-0 inset-x-0 w-full h-36 sm:h-44 opacity-40"
        preserveAspectRatio="xMidYMin slice"
      >
        <path
          d="M710 42 A24 24 0 1 0 736 74 A18 18 0 1 1 710 42 Z"
          fill={isDark ? '#f3d789' : '#c99f44'}
          opacity={isDark ? '0.68' : '0.35'}
        />
        <g fill={isDark ? '#0e3c2f' : '#d5c6a3'} opacity={isDark ? '0.85' : '0.45'}>
          <path d="M55 200 V105 L62 78 L69 105 V200 Z" />
          <path d="M88 200 V142 C88 110 150 110 150 142 V200 Z" />
          <path d="M163 200 V125 L168 100 L173 125 V200 Z" />
        </g>
      </svg>
    </>
  );
};

export const WorshipSanctuaryShell: React.FC<WorshipSanctuaryShellProps> = ({
  activeTab,
  title,
  subtitlePill,
  leftExtraButton,
  onOpenSettings,
  children,
}) => {
  const { theme, navigate, locale } = useApp();
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;
  const homeLabel = HOME_ARIA[locale] || HOME_ARIA.en;

  const btnSurface = isDark
    ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#144335]'
    : 'bg-[#fcf8ee]/92 border-[#a88233]/35 text-[#144333] hover:bg-[#efe4ca]';

  return (
    <div
      className={`relative w-full min-h-[calc(100dvh-4.25rem)] sm:min-h-[calc(100vh-5rem)] rounded-2xl sm:rounded-3xl overflow-hidden border flex flex-col justify-between transition-colors ${
        isDark
          ? 'bg-[radial-gradient(ellipse_at_top,_#144435_0%,_#092920_48%,_#051914_100%)] border-[#cfa958]/32 text-[#f3ebd7]'
          : 'bg-[radial-gradient(ellipse_at_top,_#fdfaf2_0%,_#f4ebd6_55%,_#e7dac0_100%)] border-[#a88233]/35 text-[#14372b]'
      }`}
    >
      <SanctuaryBackgroundDecor isDark={isDark} />

      <div className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-2.5 sm:px-5 pt-2 sm:pt-3 pb-2.5 sm:pb-4 flex flex-col gap-2 sm:gap-3">
        {/* Exact Single-Row Mockup Top Bar: Home (start) | Mosque Dome Cartouche (center) | Settings (end) */}
        <header className="flex flex-col items-center gap-1.5">
          <div className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-2">
            {/* Start Side: Compact Home Icon */}
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              aria-label={homeLabel}
              title={homeLabel}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${btnSurface}`}
            >
              <Home className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>

            {/* Center Proportional Mosque Dome Plaque */}
            <div className="min-w-0 flex justify-center">
              <OrnateSanctuaryCartouche title={title} isDark={isDark} />
            </div>

            {/* End Side: Optional Extra + Settings Gear */}
            <div className="flex items-center gap-1.5 shrink-0">
              {leftExtraButton}
              {onOpenSettings ? (
                <button
                  type="button"
                  onClick={onOpenSettings}
                  aria-label={ui.settingsTitle}
                  title={ui.settingsTitle}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${btnSurface}`}
                >
                  <Settings className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                </button>
              ) : (
                <span className="w-9 h-9 shrink-0" aria-hidden="true" />
              )}
            </div>
          </div>

          {subtitlePill && (
            <div
              className={`px-3 py-1 rounded-full border text-[11px] sm:text-xs font-bold text-center leading-tight ${
                isDark
                  ? 'bg-[#0b2d24]/92 border-[#cfa958]/48 text-[#efd799]'
                  : 'bg-[#fcf8ee]/95 border-[#a88233]/45 text-[#144333]'
              }`}
            >
              {subtitlePill}
            </div>
          )}
        </header>

        {/* Main Screen Content */}
        <div className="flex-1 flex flex-col justify-center gap-2 sm:gap-3">{children}</div>
      </div>

      {/* Unified 6-Icon 1-Word Bottom Worship Navigation Bar (NO Home icon) */}
      <div className="relative z-10">
        <WorshipBottomNavBar activeTab={activeTab} />
      </div>
    </div>
  );
};

/** Emerald-Gold Sanctuary Modal for City Search, GPS, Calculation Method & Adhan Voice */
export const WorshipCitySettingsModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const { locale, theme } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [cityQuery, setCityQuery] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [adhanPlaying, setAdhanPlaying] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoc(loadSavedPrayerLocation());
    setPrefs(loadWorshipPrefs());
    return subscribeAdhanPlaying(setAdhanPlaying);
  }, [open]);

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return PRAYER_CITIES.slice(0, 18);
    return PRAYER_CITIES.filter(
      (c) =>
        c.nameAr.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    ).slice(0, 24);
  }, [cityQuery]);

  if (!open) return null;

  const applyLocation = (next: SavedPrayerLocation) => {
    setLoc(next);
    savePrayerLocation(next);
  };

  const handleDetectGps = async () => {
    setGpsLoading(true);
    try {
      const res = await detectUserLocationSmart(loc);
      applyLocation(res.location);
    } finally {
      setGpsLoading(false);
    }
  };

  const updatePrefs = (patch: Partial<WorshipPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveWorshipPrefs(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.settingsTitle}
      onClick={onClose}
      className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl border shadow-2xl ${
          isDark
            ? 'bg-[#092921] border-[#dfb967]/50 text-[#f3ebd7]'
            : 'bg-[#fcf8ee] border-[#a88233]/50 text-[#133d2e]'
        }`}
      >
        <div
          className={`px-5 py-4 border-b flex items-center justify-between gap-2 ${
            isDark ? 'border-[#cfa958]/25 bg-[#0e362a]' : 'border-[#a88233]/25 bg-[#f2e8d2]'
          }`}
        >
          <h2 className="font-editorial text-lg font-bold">{ui.settingsTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeBtn}
            className="w-8 h-8 rounded-xl hover:bg-black/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <button
            type="button"
            onClick={handleDetectGps}
            disabled={gpsLoading}
            className={`w-full py-2.5 px-4 rounded-xl border font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 ${
              isDark
                ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0d2b22]'
                : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
            }`}
          >
            <LocateFixed className="w-4 h-4" />
            <span>{gpsLoading ? ui.detectingGps : ui.detectGpsBtn}</span>
          </button>

          <div className="space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 opacity-65 pointer-events-none" />
              <input
                type="search"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder={ui.citySearchPlaceholder}
                className={`w-full rounded-xl border ps-10 pe-3.5 py-2.5 text-sm focus:outline-none ${
                  isDark
                    ? 'bg-[#061e17] border-[#cfa958]/40 text-[#f3ebd7] placeholder:text-[#a6b8ae] focus:border-[#f0cf80]'
                    : 'bg-white border-[#a88233]/40 text-[#133d2e] focus:border-[#164a38]'
                }`}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-44 overflow-y-auto pr-0.5">
              {filteredCities.map((city) => {
                const isSelected = !loc.customGps && loc.cityId === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() =>
                      applyLocation({
                        ...loc,
                        cityId: city.id,
                        customGps: null,
                        methodOverride: 'auto',
                      })
                    }
                    className={`px-2.5 py-2 rounded-xl border text-start text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? isDark
                          ? 'bg-[#1c5743] border-[#f0cf80] text-[#f8e4ae]'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                        : isDark
                        ? 'bg-[#0b2f25] border-[#cfa958]/20 text-[#dcd3bc] hover:border-[#cfa958]/50'
                        : 'bg-white border-[#a88233]/25 text-[#224538] hover:bg-[#f2e8d2]'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0 opacity-75" />
                    <span className="truncate">{isAr ? city.nameAr : city.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold opacity-85 block">{ui.calcMethodLabel}</label>
            <select
              value={loc.methodOverride}
              onChange={(e) =>
                applyLocation({ ...loc, methodOverride: e.target.value as CalcMethodId | 'auto' })
              }
              className={`w-full rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                isDark
                  ? 'bg-[#061e17] border-[#cfa958]/40 text-[#f3ebd7]'
                  : 'bg-white border-[#a88233]/40 text-[#133d2e]'
              }`}
            >
              <option value="auto">{isAr ? 'تلقائي حسب المدينة' : 'Automatic (by City)'}</option>
              {CALC_METHODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {isAr ? m.ar : m.en}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold opacity-85 block">{ui.adhanVoiceLabel}</label>
            <div className="flex items-center gap-2">
              <select
                value={prefs.adhanVoiceId}
                onChange={(e) => updatePrefs({ adhanVoiceId: e.target.value as AdhanVoiceId })}
                className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                  isDark
                    ? 'bg-[#061e17] border-[#cfa958]/40 text-[#f3ebd7]'
                    : 'bg-white border-[#a88233]/40 text-[#133d2e]'
                }`}
              >
                {ADHAN_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {isAr ? v.nameAr : v.nameEn}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (adhanPlaying) stopAdhanAudio();
                  else void playAdhanVoice(prefs.adhanVoiceId);
                }}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  adhanPlaying
                    ? 'bg-rose-600 border-rose-400 text-white'
                    : isDark
                    ? 'bg-[#154838] border-[#cfa958]/50 text-[#f6dfa2]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                }`}
              >
                {adhanPlaying ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{adhanPlaying ? ui.stopAdhanBtn : ui.testAdhanBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
