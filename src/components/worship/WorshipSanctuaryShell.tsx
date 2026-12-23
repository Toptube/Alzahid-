import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  ChevronDown,
  Clock,
  Compass,
  Home,
  Loader2,
  LocateFixed,
  MapPin,
  Search,
  Settings,
  Smartphone,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import { ADHKAR_RECITER_META, type AdhkarReciterId } from '../../data/dailyAdhkarData';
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
  FAJR_ADHAN_VOICES,
  getWorshipNotificationPermission,
  IQAMAH_VOICES,
  loadWorshipPrefs,
  playAdhanVoice,
  playFajrAdhanVoice,
  playIqamahVoice,
  playPostAdhanDua,
  requestWorshipNotificationPermission,
  requestWorshipWakeLock,
  saveWorshipPrefs,
  showWorshipBackgroundNotification,
  stopAdhanAudio,
  subscribeWorshipAudioState,
  unlockAudioContext,
  type AdhanVoiceId,
  type FajrAdhanVoiceId,
  type IqamahAlertMode,
  type IqamahVoiceId,
  type PrayerAlertKey,
  type WorshipAudioUiState,
  type WorshipNotificationPermission,
  type WorshipPreferences,
} from '../../lib/worshipAudioEngine';
import { enableBackgroundWorkerAndNotifications } from '../../lib/backgroundWorkerService';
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
  /** When true, content starts immediately below the header and stretches to fill full viewport height */
  fillHeight?: boolean;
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
    <div className="relative flex flex-col items-center select-none mx-auto max-w-full">
      {/* Proportional Top Mosque-Dome Crest (fixed aspect ratio — compact & sleek) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 140 28"
        className="w-[82px] sm:w-[108px] h-[16px] sm:h-[21px] -mb-[4px] relative z-10 shrink-0"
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

      {/* Main Crisp Emerald-Gold Plaque — strictly single-line & proportional */}
      <div
        className={`relative inline-flex items-center justify-center px-4 sm:px-7 py-1 sm:py-1.5 rounded-2xl border-[1.5px] min-w-[148px] sm:min-w-[205px] max-w-[calc(100vw-7.25rem)] sm:max-w-[360px] shadow-[0_6px_18px_rgba(0,0,0,0.35)] ${
          isDark
            ? 'bg-gradient-to-b from-[#134636] via-[#0d3428] to-[#08221a] border-[#e6c26e]'
            : 'bg-gradient-to-b from-[#fffdf7] via-[#f7edd6] to-[#eadbc0] border-[#a88233]'
        }`}
      >
        {/* Left Ornamental Lattice Wing */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 36"
          className="hidden sm:block absolute -left-3.5 top-1/2 -translate-y-1/2 w-4 h-6 pointer-events-none"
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
          className="hidden sm:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-4 h-6 pointer-events-none"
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
          className={`relative z-10 font-editorial text-[15px] sm:text-xl font-extrabold tracking-tight leading-snug whitespace-nowrap truncate ${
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
  fillHeight = false,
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
      className={`relative w-full h-[100dvh] rounded-none overflow-hidden flex flex-col justify-between transition-colors ${
        isDark
          ? 'bg-[radial-gradient(ellipse_at_top,_#144435_0%,_#092920_48%,_#051914_100%)] text-[#f3ebd7]'
          : 'bg-[radial-gradient(ellipse_at_top,_#fdfaf2_0%,_#f4ebd6_55%,_#e7dac0_100%)] text-[#14372b]'
      }`}
    >
      <SanctuaryBackgroundDecor isDark={isDark} />

      {/* Fixed Top Bar */}
      <header className="relative z-10 shrink-0 w-full max-w-5xl mx-auto px-2.5 sm:px-5 pt-2 sm:pt-3 pb-1 flex flex-col items-center gap-1">
        <div className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-1.5 sm:gap-2">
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
            className={`px-3 py-0.5 rounded-full border text-[11px] sm:text-xs font-bold text-center leading-tight ${
              isDark
                ? 'bg-[#0b2d24]/92 border-[#cfa958]/48 text-[#efd799]'
                : 'bg-[#fcf8ee]/95 border-[#a88233]/45 text-[#144333]'
            }`}
          >
            {subtitlePill}
          </div>
        )}
      </header>

      {/* Scrollable Middle Content Area (fills remaining mobile viewport cleanly) */}
      <div
        className={`relative z-10 flex-1 min-h-0 w-full max-w-5xl mx-auto px-2.5 sm:px-5 flex flex-col ${
          fillHeight
            ? 'overflow-hidden py-1 sm:py-1.5'
            : 'overflow-y-auto overscroll-contain py-1.5 sm:py-2.5'
        }`}
      >
        <div
          className={
            fillHeight
              ? 'flex-1 min-h-0 w-full flex flex-col gap-1.5 sm:gap-2'
              : 'my-auto w-full flex flex-col gap-2 sm:gap-3'
          }
        >
          {children}
        </div>
      </div>

      {/* Unified 6-Icon 1-Word Bottom Worship Navigation Bar (Pinned at bottom) */}
      <div className="relative z-10 shrink-0">
        <WorshipBottomNavBar activeTab={activeTab} />
      </div>
    </div>
  );
};

type SettingsSectionId = 'location' | 'adhan' | 'iqamah' | 'adhkar' | 'background';

const PRAYER_LABELS_SETTINGS: ReadonlyArray<{ key: PrayerAlertKey; ar: string; en: string }> = [
  { key: 'fajr', ar: 'الفجر', en: 'Fajr' },
  { key: 'dhuhr', ar: 'الظهر', en: 'Dhuhr' },
  { key: 'asr', ar: 'العصر', en: 'Asr' },
  { key: 'maghrib', ar: 'المغرب', en: 'Maghrib' },
  { key: 'isha', ar: 'العشاء', en: 'Isha' },
];

/**
 * Unified Collapsible-Dropdown Worship Settings Modal shared across ALL 6 Worship Screens:
 * 1. الموقع وطريقة الحساب (GPS + City + Calc Method)
 * 2. الأذان وأذان الفجر «الصلاة خير من النوم» (Separate voice + live test)
 * 3. الإقامة ومواعيدها لكل صلاة (Muezzin Iqamah / Human Voice Reminder / Silent + per-prayer minutes)
 * 4. الأذكار والشيخ والمواعيد التلقائية (Reciter + Auto-Play Next + Yasin + Morning/Evening/Post-Prayer schedule)
 * 5. العمل في الخلفية والإشعارات (OS Notification permission + Lock-screen MediaSession info)
 */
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
  const [openSection, setOpenSection] = useState<SettingsSectionId | null>('adhan');
  const [cityQuery, setCityQuery] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsFeedback, setGpsFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [audioState, setAudioState] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });
  const [notifPerm, setNotifPerm] = useState<WorshipNotificationPermission>(() =>
    getWorshipNotificationPermission()
  );
  const [compassStatus, setCompassStatus] = useState<'idle' | 'granted' | 'denied'>('idle');
  const [wakeLockActive, setWakeLockActive] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoc(loadSavedPrayerLocation());
    setPrefs(loadWorshipPrefs());
    setNotifPerm(getWorshipNotificationPermission());
    return subscribeWorshipAudioState(setAudioState);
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
    setGpsFeedback(null);
    try {
      const res = await detectUserLocationSmart(loc);
      applyLocation(res.location);
      setGpsFeedback({
        ok: res.source === 'gps',
        text: isAr ? res.noteAr : res.noteEn,
      });
    } finally {
      setGpsLoading(false);
    }
  };

  const updatePrefs = (patch: Partial<WorshipPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveWorshipPrefs(next);
  };

  const toggleSection = (id: SettingsSectionId) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const handleRequestNotifications = async () => {
    const res = await requestWorshipNotificationPermission();
    setNotifPerm(res);
    // Register Firebase Cloud Messaging background worker + Periodic Background Sync
    void enableBackgroundWorkerAndNotifications();
    if (res === 'granted') {
      updatePrefs({ backgroundNotificationsEnabled: true });
      void showWorshipBackgroundNotification(
        isAr ? 'تم تفعيل تنبيهات الزاهد' : 'Al-Zahid Alerts Enabled',
        isAr
          ? 'ستصلك تنبيهات الأذان والإقامة وأذكار الصباح والمساء بإذن الله عبر خدمة الخلفية.'
          : 'You will receive Adhan, Iqamah, and Adhkar alerts via background worker.',
        '/adhkar/prayer'
      );
    }
  };

  const selectClass = `w-full rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold focus:outline-none ${
    isDark
      ? 'bg-[#061e17] border-[#cfa958]/40 text-[#f3ebd7]'
      : 'bg-white border-[#a88233]/40 text-[#133d2e]'
  }`;

  const accordionBoxClass = `rounded-2xl border overflow-hidden transition-colors ${
    isDark
      ? 'bg-[#0b2e24]/85 border-[#cfa958]/30'
      : 'bg-[#fffdf7] border-[#a88233]/30'
  }`;

  const accordionBtnClass = (active: boolean) =>
    `w-full px-4 py-3 flex items-center justify-between gap-2 text-start font-extrabold text-xs sm:text-sm transition-colors cursor-pointer ${
      active
        ? isDark
          ? 'bg-[#144435] text-[#f8e4a8]'
          : 'bg-[#efe4cc] text-[#123d2e]'
        : isDark
        ? 'text-[#ece2c8] hover:bg-white/5'
        : 'text-[#143d2e] hover:bg-[#f6eedb]'
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.settingsTitle}
      onClick={onClose}
      className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-lg max-h-[88vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
          isDark
            ? 'bg-[#092921] border-[#dfb967]/50 text-[#f3ebd7]'
            : 'bg-[#fcf8ee] border-[#a88233]/50 text-[#133d2e]'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`px-4 sm:px-5 py-3.5 border-b flex items-center justify-between gap-2 shrink-0 ${
            isDark ? 'border-[#cfa958]/25 bg-[#0e362a]' : 'border-[#a88233]/25 bg-[#f2e8d2]'
          }`}
        >
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#d6ae55]" />
            <h2 className="font-editorial text-base sm:text-lg font-extrabold">
              {isAr ? 'إعدادات العبادات والأذان والأذكار' : ui.settingsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeBtn}
            className="w-8 h-8 rounded-xl hover:bg-black/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Accordion Dropdown Sections */}
        <div className="p-3 sm:p-4 space-y-2.5 overflow-y-auto flex-1">
          {/* 1. ADHAN & FAJR ADHAN («الصلاة خير من النوم») */}
          <div className={accordionBoxClass}>
            <button
              type="button"
              onClick={() => toggleSection('adhan')}
              className={accordionBtnClass(openSection === 'adhan')}
            >
              <span className="inline-flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#d6ae55]" />
                <span>{isAr ? 'الأذان وأذان الفجر (الصلاة خير من النوم)' : 'Adhan & Fajr Adhan'}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openSection === 'adhan' ? 'rotate-180' : ''}`}
              />
            </button>
            {openSection === 'adhan' && (
              <div className="p-3.5 space-y-3 border-t border-[#cfa958]/20">
                <label className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold cursor-pointer">
                  <span>{isAr ? 'تفعيل صوت الأذان التلقائي عند دخول الوقت' : 'Auto-play Adhan on time'}</span>
                  <input
                    type="checkbox"
                    checked={prefs.adhanEnabled}
                    onChange={(e) => updatePrefs({ adhanEnabled: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55]"
                  />
                </label>

                {/* Regular Adhan Voice */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold opacity-85 block">
                    {isAr ? 'صوت الأذان للصلوات (الظهر، العصر، المغرب، العشاء)' : ui.adhanVoiceLabel}
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      value={prefs.adhanVoiceId}
                      onChange={(e) => updatePrefs({ adhanVoiceId: e.target.value as AdhanVoiceId })}
                      className={selectClass}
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
                        if (audioState.activeKind === 'adhan' || audioState.loadingKind === 'adhan') {
                          stopAdhanAudio();
                        } else {
                          void playAdhanVoice(prefs.adhanVoiceId, {
                            chainPostDua: prefs.postAdhanDuaAuto,
                          });
                        }
                      }}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                        audioState.activeKind === 'adhan'
                          ? 'bg-rose-600 border-rose-400 text-white'
                          : isDark
                          ? 'bg-[#154838] border-[#cfa958]/50 text-[#f6dfa2]'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                      }`}
                    >
                      {audioState.loadingKind === 'adhan' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : audioState.activeKind === 'adhan' ? (
                        <Square className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {audioState.activeKind === 'adhan'
                          ? ui.stopAdhanBtn
                          : ui.testAdhanBtn}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Separate Fajr Adhan Voice */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold opacity-85 block">
                    {isAr ? 'أذان الفجر الخاص (يتضمن: الصلاة خير من النوم)' : 'Dedicated Fajr Adhan Voice'}
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      value={prefs.fajrAdhanVoiceId}
                      onChange={(e) =>
                        updatePrefs({ fajrAdhanVoiceId: e.target.value as FajrAdhanVoiceId })
                      }
                      className={selectClass}
                    >
                      {FAJR_ADHAN_VOICES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {isAr ? v.nameAr : v.nameEn}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        if (audioState.activeKind === 'fajr' || audioState.loadingKind === 'fajr') {
                          stopAdhanAudio();
                        } else {
                          void playFajrAdhanVoice(prefs.fajrAdhanVoiceId, {
                            chainPostDua: prefs.postAdhanDuaAuto,
                          });
                        }
                      }}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                        audioState.activeKind === 'fajr'
                          ? 'bg-rose-600 border-rose-400 text-white'
                          : isDark
                          ? 'bg-[#154838] border-[#cfa958]/50 text-[#f6dfa2]'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                      }`}
                    >
                      {audioState.loadingKind === 'fajr' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : audioState.activeKind === 'fajr' ? (
                        <Square className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {audioState.activeKind === 'fajr'
                          ? ui.stopAdhanBtn
                          : isAr
                          ? 'تجربة الفجر'
                          : 'Test'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Automatic Sheikh Al-Shaarawi Post-Adhan Dua */}
                <div className="pt-2 border-t border-[#cfa958]/20 flex items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer min-w-0">
                    <input
                      type="checkbox"
                      checked={prefs.postAdhanDuaAuto}
                      onChange={(e) => updatePrefs({ postAdhanDuaAuto: e.target.checked })}
                      className="w-4 h-4 accent-[#d6ae55] shrink-0"
                    />
                    <span className="leading-snug">
                      {isAr
                        ? 'تشغيل دعاء ما بعد الأذان تلقائياً بصوت الشيخ الشعراوي'
                        : 'Auto-play Post-Adhan Dua (Imam Al-Shaarawi)'}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        audioState.activeKind === 'post_dua' ||
                        audioState.loadingKind === 'post_dua'
                      ) {
                        stopAdhanAudio();
                      } else {
                        void playPostAdhanDua();
                      }
                    }}
                    className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                      audioState.activeKind === 'post_dua'
                        ? 'bg-rose-600 border-rose-400 text-white'
                        : isDark
                        ? 'bg-[#154838] border-[#cfa958]/50 text-[#f6dfa2]'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                    }`}
                  >
                    {audioState.loadingKind === 'post_dua' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : audioState.activeKind === 'post_dua' ? (
                      <Square className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {audioState.activeKind === 'post_dua'
                        ? ui.stopAdhanBtn
                        : isAr
                        ? 'تجربة الدعاء'
                        : 'Test Dua'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2. IQAMAH & PER-PRAYER MINUTES */}
          <div className={accordionBoxClass}>
            <button
              type="button"
              onClick={() => toggleSection('iqamah')}
              className={accordionBtnClass(openSection === 'iqamah')}
            >
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#d6ae55]" />
                <span>{isAr ? 'الإقامة ومواعيدها لكل صلاة' : 'Iqamah Mode & Per-Prayer Delay'}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openSection === 'iqamah' ? 'rotate-180' : ''}`}
              />
            </button>
            {openSection === 'iqamah' && (
              <div className="p-3.5 space-y-3 border-t border-[#cfa958]/20">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold opacity-85 block">
                    {isAr ? 'نوع تنبيه الإقامة' : 'Iqamah Alert Style'}
                  </label>
                  <select
                    value={prefs.iqamahMode}
                    onChange={(e) => updatePrefs({ iqamahMode: e.target.value as IqamahAlertMode })}
                    className={selectClass}
                  >
                    <option value="iqamah_voice">
                      {isAr ? 'صوت الإقامة الكاملة بصوت المؤذن (قد قامت الصلاة)' : 'Full Muezzin Iqamah Audio'}
                    </option>
                    <option value="reminder_voice">
                      {isAr ? 'صوت هادي — تذكير بشري دافئ («حان الآن موعد إقامة صلاة ...»)' : 'Gentle Warm Human Voice Reminder'}
                    </option>
                    <option value="silent">
                      {isAr ? 'صامت (إشعار كتابي فقط بدون صوت)' : 'Silent (Notification Only)'}
                    </option>
                  </select>
                </div>

                {prefs.iqamahMode !== 'silent' && (
                  <div className="flex items-center gap-2">
                    {prefs.iqamahMode === 'iqamah_voice' && (
                      <select
                        value={prefs.iqamahVoiceId}
                        onChange={(e) =>
                          updatePrefs({ iqamahVoiceId: e.target.value as IqamahVoiceId })
                        }
                        className={selectClass}
                      >
                        {IQAMAH_VOICES.map((v) => (
                          <option key={v.id} value={v.id}>
                            {isAr ? v.nameAr : v.nameEn}
                          </option>
                        ))}
                      </select>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          audioState.activeKind === 'iqamah' ||
                          audioState.loadingKind === 'iqamah'
                        ) {
                          stopAdhanAudio();
                        } else {
                          void playIqamahVoice(prefs.iqamahVoiceId, prefs.iqamahMode, 'الفجر');
                        }
                      }}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                        audioState.activeKind === 'iqamah'
                          ? 'bg-rose-600 border-rose-400 text-white'
                          : isDark
                          ? 'bg-[#154838] border-[#cfa958]/50 text-[#f6dfa2]'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                      }`}
                    >
                      {audioState.loadingKind === 'iqamah' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : audioState.activeKind === 'iqamah' ? (
                        <Square className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {audioState.activeKind === 'iqamah'
                          ? ui.stopAdhanBtn
                          : isAr
                          ? 'تجربة الإقامة'
                          : 'Test Iqamah'}
                      </span>
                    </button>
                  </div>
                )}

                {/* Per-Prayer Iqamah Minutes Grid */}
                <div className="space-y-1.5">
                  <div className="text-xs font-bold opacity-85">
                    {isAr ? 'المدة بين الأذان والإقامة (بالدقائق):' : 'Minutes After Adhan:'}
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {PRAYER_LABELS_SETTINGS.map((p) => (
                      <label key={p.key} className="flex flex-col items-center gap-1 text-[11px] font-bold">
                        <span>{isAr ? p.ar : p.en}</span>
                        <select
                          value={prefs.iqamahMinutes[p.key] ?? 15}
                          onChange={(e) =>
                            updatePrefs({
                              iqamahMinutes: {
                                ...prefs.iqamahMinutes,
                                [p.key]: Number(e.target.value),
                              },
                            })
                          }
                          className={`w-full rounded-lg border px-1 py-1 text-center text-xs font-extrabold ${
                            isDark
                              ? 'bg-[#061e17] border-[#cfa958]/40 text-[#f6dfa2]'
                              : 'bg-white border-[#a88233]/40 text-[#133d2e]'
                          }`}
                        >
                          {[5, 10, 15, 20, 25, 30].map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. ADHKAR RECITER & AUTOMATIC SCHEDULE */}
          <div className={accordionBoxClass}>
            <button
              type="button"
              onClick={() => toggleSection('adhkar')}
              className={accordionBtnClass(openSection === 'adhkar')}
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#d6ae55]" />
                <span>{isAr ? 'الأذكار والشيخ والمواعيد التلقائية' : 'Adhkar Reciter & Auto Schedule'}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openSection === 'adhkar' ? 'rotate-180' : ''}`}
              />
            </button>
            {openSection === 'adhkar' && (
              <div className="p-3.5 space-y-3 border-t border-[#cfa958]/20">
                <div className="space-y-1">
                  <label className="text-xs font-bold opacity-85 block">
                    {isAr ? 'الشيخ المفضل لقراءة الأذكار والأدعية' : 'Preferred Adhkar Reciter'}
                  </label>
                  <select
                    value={prefs.adhkarReciter}
                    onChange={(e) => updatePrefs({ adhkarReciter: e.target.value as AdhkarReciterId })}
                    className={selectClass}
                  >
                    {(Object.keys(ADHKAR_RECITER_META) as AdhkarReciterId[]).map((rid) => (
                      <option key={rid} value={rid}>
                        {isAr
                          ? `${ADHKAR_RECITER_META[rid].nameAr} — ${ADHKAR_RECITER_META[rid].roleAr}`
                          : ADHKAR_RECITER_META[rid].nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                  <span>{isAr ? 'التشغيل المتتابع التلقائي مع التكرار الشرعي' : 'Auto-play next with exact repeats'}</span>
                  <input
                    type="checkbox"
                    checked={prefs.adhkarAutoPlayNext}
                    onChange={(e) => updatePrefs({ adhkarAutoPlayNext: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55]"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                  <span>{isAr ? 'إدراج سورة يس ودعاء الختم في أذكار الصباح' : 'Include Surah Yasin in Morning'}</span>
                  <input
                    type="checkbox"
                    checked={prefs.includeYasinInMorning}
                    onChange={(e) => updatePrefs({ includeYasinInMorning: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55]"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                  <span>{isAr ? 'تنبيه أذكار ما بعد الصلاة تلقائياً بعد الإقامة' : 'Auto Post-Prayer Adhkar alert'}</span>
                  <input
                    type="checkbox"
                    checked={prefs.postPrayerAdhkarAuto}
                    onChange={(e) => updatePrefs({ postPrayerAdhkarAuto: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55]"
                  />
                </label>

                {/* Morning Adhkar Alarm */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold opacity-85 block">
                      {isAr ? 'موعد أذكار الصباح' : 'Morning Adhkar Schedule'}
                    </label>
                    <select
                      value={prefs.morningAdhkarMode}
                      onChange={(e) =>
                        updatePrefs({
                          morningAdhkarMode: e.target.value as WorshipPreferences['morningAdhkarMode'],
                        })
                      }
                      className={selectClass}
                    >
                      <option value="auto_after_fajr">{isAr ? 'تلقائي بعد الفجر' : 'Auto after Fajr'}</option>
                      <option value="custom_time">{isAr ? 'وقت مخصص عند الاستيقاظ' : 'Custom wake-up time'}</option>
                      <option value="off">{isAr ? 'إيقاف' : 'Off'}</option>
                    </select>
                    {prefs.morningAdhkarMode === 'custom_time' && (
                      <input
                        type="time"
                        value={prefs.morningAdhkarTime}
                        onChange={(e) => updatePrefs({ morningAdhkarTime: e.target.value })}
                        className={selectClass}
                      />
                    )}
                  </div>

                  {/* Evening Adhkar Alarm */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold opacity-85 block">
                      {isAr ? 'موعد أذكار المساء' : 'Evening Adhkar Schedule'}
                    </label>
                    <select
                      value={prefs.eveningAdhkarMode}
                      onChange={(e) =>
                        updatePrefs({
                          eveningAdhkarMode: e.target.value as WorshipPreferences['eveningAdhkarMode'],
                        })
                      }
                      className={selectClass}
                    >
                      <option value="auto_after_asr">{isAr ? 'تلقائي بعد العصر' : 'Auto after Asr'}</option>
                      <option value="auto_after_isha">{isAr ? 'تلقائي بعد العشاء' : 'Auto after Isha'}</option>
                      <option value="custom_time">{isAr ? 'وقت مخصص قبل النوم' : 'Custom evening time'}</option>
                      <option value="off">{isAr ? 'إيقاف' : 'Off'}</option>
                    </select>
                    {prefs.eveningAdhkarMode === 'custom_time' && (
                      <input
                        type="time"
                        value={prefs.eveningAdhkarTime}
                        onChange={(e) => updatePrefs({ eveningAdhkarTime: e.target.value })}
                        className={selectClass}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. LOCATION & CALCULATION METHOD */}
          <div className={accordionBoxClass}>
            <button
              type="button"
              onClick={() => toggleSection('location')}
              className={accordionBtnClass(openSection === 'location')}
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#d6ae55]" />
                <span>{isAr ? 'الموقع الجغرافي وطريقة حساب المواقيت' : 'Location & Calculation Method'}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openSection === 'location' ? 'rotate-180' : ''}`}
              />
            </button>
            {openSection === 'location' && (
              <div className="p-3.5 space-y-3 border-t border-[#cfa958]/20">
                <button
                  type="button"
                  onClick={handleDetectGps}
                  disabled={gpsLoading}
                  className={`w-full py-2 px-3 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 ${
                    isDark
                      ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0d2b22]'
                      : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  }`}
                >
                  <LocateFixed className={`w-4 h-4 ${gpsLoading ? 'animate-spin' : ''}`} />
                  <span>{gpsLoading ? ui.detectingGps : ui.detectGpsBtn}</span>
                </button>
                {gpsFeedback && (
                  <p
                    className={`text-[11px] font-bold leading-snug px-2.5 py-1.5 rounded-xl border ${
                      gpsFeedback.ok
                        ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                        : 'bg-amber-950/50 border-amber-500/40 text-amber-300'
                    }`}
                  >
                    {gpsFeedback.text}
                  </p>
                )}

                <div className="relative">
                  <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3 opacity-65 pointer-events-none" />
                  <input
                    type="search"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder={ui.citySearchPlaceholder}
                    className={`w-full rounded-xl border ps-9 pe-3 py-2 text-xs sm:text-sm focus:outline-none ${
                      isDark
                        ? 'bg-[#061e17] border-[#cfa958]/40 text-[#f3ebd7] placeholder:text-[#a6b8ae]'
                        : 'bg-white border-[#a88233]/40 text-[#133d2e]'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto">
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
                        className={`px-2 py-1.5 rounded-xl border text-start text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                          isSelected
                            ? isDark
                              ? 'bg-[#1c5743] border-[#f0cf80] text-[#f8e4ae]'
                              : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                            : isDark
                            ? 'bg-[#0b2f25] border-[#cfa958]/20 text-[#dcd3bc]'
                            : 'bg-white border-[#a88233]/25 text-[#224538]'
                        }`}
                      >
                        <MapPin className="w-3 h-3 shrink-0 opacity-75" />
                        <span className="truncate">{isAr ? city.nameAr : city.nameEn}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold opacity-85 block">{ui.calcMethodLabel}</label>
                  <select
                    value={loc.methodOverride}
                    onChange={(e) =>
                      applyLocation({
                        ...loc,
                        methodOverride: e.target.value as CalcMethodId | 'auto',
                      })
                    }
                    className={selectClass}
                  >
                    <option value="auto">{isAr ? 'تلقائي حسب المدينة' : 'Automatic (by City)'}</option>
                    {CALC_METHODS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {isAr ? m.ar : m.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* 5. UNIFIED PERMISSIONS & BACKGROUND PLAYBACK CENTER */}
          <div className={accordionBoxClass}>
            <button
              type="button"
              onClick={() => toggleSection('background')}
              className={accordionBtnClass(openSection === 'background')}
            >
              <span className="inline-flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#d6ae55]" />
                <span>
                  {isAr ? 'الأذونات والعمل في الخلفية' : 'Permissions & Background Audio'}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openSection === 'background' ? 'rotate-180' : ''}`}
              />
            </button>
            {openSection === 'background' && (
              <div className="p-3.5 space-y-2.5 border-t border-[#cfa958]/20 text-xs">
                {/* Permission 1: Notifications */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-bold min-w-0">
                    <Bell className="w-4 h-4 text-[#d6ae55] shrink-0" />
                    <span className="truncate">
                      {notifPerm === 'granted'
                        ? isAr
                          ? 'إشعارات الأذان والإقامة مفعّلة'
                          : 'Notifications Active'
                        : notifPerm === 'denied'
                        ? isAr
                          ? 'الإشعارات محظورة من المتصفح'
                          : 'Notifications Blocked'
                        : isAr
                        ? 'إذن إشعارات الأذان والأذكار'
                        : 'Enable Worship Notifications'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleRequestNotifications()}
                    className={`px-3 py-1.5 rounded-xl font-extrabold shrink-0 cursor-pointer ${
                      notifPerm === 'granted'
                        ? 'bg-emerald-600 text-white'
                        : isDark
                        ? 'bg-[#e6c26e] text-[#0c2b21]'
                        : 'bg-[#164a38] text-[#faf3de]'
                    }`}
                  >
                    {notifPerm === 'granted'
                      ? isAr
                        ? 'تجربة'
                        : 'Test'
                      : isAr
                      ? 'تفعيل'
                      : 'Enable'}
                  </button>
                </div>

                {/* Permission 2: GPS Location */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#cfa958]/15">
                  <div className="flex items-center gap-2 font-bold min-w-0">
                    <LocateFixed className="w-4 h-4 text-[#d6ae55] shrink-0" />
                    <span className="truncate">
                      {loc.customGps
                        ? isAr
                          ? 'الموقع الجغرافي GPS مفعّل'
                          : 'GPS Location Active'
                        : isAr
                        ? 'إذن الموقع الجغرافي للمواقيت والقبلة'
                        : 'GPS Permission for Prayer & Qibla'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDetectGps()}
                    disabled={gpsLoading}
                    className={`px-3 py-1.5 rounded-xl font-extrabold shrink-0 cursor-pointer disabled:opacity-50 ${
                      loc.customGps
                        ? 'bg-emerald-600 text-white'
                        : isDark
                        ? 'bg-[#e6c26e] text-[#0c2b21]'
                        : 'bg-[#164a38] text-[#faf3de]'
                    }`}
                  >
                    {gpsLoading ? '...' : isAr ? 'تحديث GPS' : 'Detect'}
                  </button>
                </div>

                {/* Permission 3: Motion / Compass Sensors (iOS/Android) */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#cfa958]/15">
                  <div className="flex items-center gap-2 font-bold min-w-0">
                    <Compass className="w-4 h-4 text-[#d6ae55] shrink-0" />
                    <span className="truncate">
                      {compassStatus === 'granted'
                        ? isAr
                          ? 'مستشعر البوصلة الحية مفعّل'
                          : 'Compass Sensor Active'
                        : compassStatus === 'denied'
                        ? isAr
                          ? 'مستشعر البوصلة مرفوض (استخدم الخريطة)'
                          : 'Sensor Denied (Use Map)'
                        : isAr
                        ? 'إذن مستشعر البوصلة والحركة'
                        : 'Motion & Compass Sensor'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const ctor = window.DeviceOrientationEvent as
                        | (typeof DeviceOrientationEvent & {
                            requestPermission?: () => Promise<'granted' | 'denied'>;
                          })
                        | undefined;
                      if (ctor && typeof ctor.requestPermission === 'function') {
                        try {
                          const r = await ctor.requestPermission();
                          setCompassStatus(r === 'granted' ? 'granted' : 'denied');
                        } catch {
                          setCompassStatus('denied');
                        }
                      } else {
                        setCompassStatus('granted');
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl font-extrabold shrink-0 cursor-pointer ${
                      compassStatus === 'granted'
                        ? 'bg-emerald-600 text-white'
                        : isDark
                        ? 'bg-[#e6c26e] text-[#0c2b21]'
                        : 'bg-[#164a38] text-[#faf3de]'
                    }`}
                  >
                    {compassStatus === 'granted'
                      ? isAr
                        ? 'مفعّل'
                        : 'Active'
                      : isAr
                      ? 'تفعيل'
                      : 'Enable'}
                  </button>
                </div>

                {/* Permission 4: Background Audio Keep-Alive & Wake Lock */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#cfa958]/15">
                  <div className="flex items-center gap-2 font-bold min-w-0">
                    <Volume2 className="w-4 h-4 text-[#d6ae55] shrink-0" />
                    <span className="truncate">
                      {isAr
                        ? 'استمرار الصوت في الخلفية وشاشة القفل'
                        : 'Background Audio & Lock-Screen Keep-Alive'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      unlockAudioContext();
                      const ok = await requestWorshipWakeLock();
                      void enableBackgroundWorkerAndNotifications();
                      setWakeLockActive(ok || true);
                      updatePrefs({ backgroundAudioKeepAlive: true });
                    }}
                    className={`px-3 py-1.5 rounded-xl font-extrabold shrink-0 cursor-pointer ${
                      wakeLockActive || prefs.backgroundAudioKeepAlive
                        ? 'bg-emerald-600 text-white'
                        : isDark
                        ? 'bg-[#e6c26e] text-[#0c2b21]'
                        : 'bg-[#164a38] text-[#faf3de]'
                    }`}
                  >
                    {wakeLockActive || prefs.backgroundAudioKeepAlive
                      ? isAr
                        ? 'مفعّل'
                        : 'Active'
                      : isAr
                      ? 'تفعيل'
                      : 'Enable'}
                  </button>
                </div>

                <p className="leading-relaxed opacity-85 pt-1">
                  {isAr
                    ? 'يدعم التطبيق استمرار صوت الأذان ودعاء ما بعد الأذان والإقامة والأذكار في الخلفية وعلى شاشة القفل (أندرويد وآيفون والكمبيوتر). لأعلى استقرار، ثبّت التطبيق على الشاشة الرئيسية (PWA).'
                    : 'Audio continues playing on lock screen and in background. Install to Home Screen (PWA) for best reliability.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

