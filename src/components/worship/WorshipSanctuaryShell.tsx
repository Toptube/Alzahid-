import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BellRing,
  BookOpen,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  Clock,
  Home,
  Loader2,
  Moon,
  MoonStar,
  Settings,
  ShieldCheck,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import { ADHKAR_RECITER_META, type AdhkarReciterId } from '../../data/dailyAdhkarData';
import { openPermissionsSetupWizard } from '../WorshipOnboardingModal';
import {
  ADHAN_VOICES,
  FAJR_ADHAN_VOICES,
  IQAMAH_VOICES,
  loadWorshipPrefs,
  playAdhanVoice,
  playFajrAdhanVoice,
  playIqamahVoice,
  playPostAdhanDua,
  saveWorshipPrefs,
  startBackgroundAdhkarPlaylist,
  stopAdhanAudio,
  subscribeWorshipAudioState,
  unlockWorshipBackgroundAudio,
  type AdhanVoiceId,
  type FajrAdhanVoiceId,
  type IqamahAlertMode,
  type IqamahVoiceId,
  type PrayerAlertKey,
  type WorshipAudioUiState,
  type WorshipPreferences,
} from '../../lib/worshipAudioEngine';
import { WorshipBottomNavBar, type WorshipNavTab } from './WorshipBottomNavBar';
import { DailyAchievementModal } from './DailyAchievementModal';
import { PreSleepSanctuaryModal } from './PreSleepSanctuaryModal';
import { FastingRamadanSanctuaryModal } from './FastingRamadanSanctuaryModal';
import { getHijriFastingStatus } from '../../lib/ramadanFastingEngine';
import { loadSavedPrayerLocation } from '../../lib/prayerTimesService';
import {
  download30DayPrayerCalendarIcs,
  getPrayerPushSubscriptionStatus,
  sendSelfTestWebPush,
  subscribeDeviceToPrayerWebPush,
} from '../../lib/offlinePrayerScheduleSync';
import { requestFcmPermissionAndSyncToken } from '../../lib/fcmNotificationService';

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

export type SanctuarySkyAtmosphere = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

const SKY_ATMOSPHERE_OVERLAY: Record<
  SanctuarySkyAtmosphere,
  { dark: string; light: string }
> = {
  fajr: {
    dark: 'bg-[radial-gradient(ellipse_at_top,_rgba(58,82,142,0.44)_0%,_rgba(186,128,94,0.16)_38%,_transparent_74%)]',
    light:
      'bg-[radial-gradient(ellipse_at_top,_rgba(186,204,242,0.44)_0%,_rgba(246,214,186,0.28)_42%,_transparent_76%)]',
  },
  dhuhr: {
    dark: 'bg-[radial-gradient(ellipse_at_top,_rgba(32,134,104,0.34)_0%,_rgba(220,186,104,0.15)_40%,_transparent_74%)]',
    light:
      'bg-[radial-gradient(ellipse_at_top,_rgba(255,245,204,0.62)_0%,_rgba(202,235,222,0.26)_46%,_transparent_78%)]',
  },
  asr: {
    dark: 'bg-[radial-gradient(ellipse_at_top,_rgba(202,146,58,0.30)_0%,_rgba(26,92,70,0.22)_46%,_transparent_76%)]',
    light:
      'bg-[radial-gradient(ellipse_at_top,_rgba(246,214,148,0.50)_0%,_rgba(232,196,136,0.22)_45%,_transparent_78%)]',
  },
  maghrib: {
    dark: 'bg-[radial-gradient(ellipse_at_top,_rgba(198,104,68,0.36)_0%,_rgba(92,58,110,0.26)_42%,_transparent_76%)]',
    light:
      'bg-[radial-gradient(ellipse_at_top,_rgba(246,190,152,0.46)_0%,_rgba(212,182,218,0.26)_44%,_transparent_78%)]',
  },
  isha: {
    dark: 'bg-[radial-gradient(ellipse_at_top,_rgba(22,52,98,0.48)_0%,_rgba(10,36,44,0.26)_48%,_transparent_78%)]',
    light:
      'bg-[radial-gradient(ellipse_at_top,_rgba(174,192,222,0.38)_0%,_rgba(212,220,232,0.22)_45%,_transparent_78%)]',
  },
};

interface WorshipSanctuaryShellProps {
  activeTab: WorshipNavTab;
  title: string;
  subtitlePill?: React.ReactNode;
  leftExtraButton?: React.ReactNode;
  onOpenSettings?: () => void;
  /** When true, content starts immediately below the header and stretches to fill full viewport height */
  fillHeight?: boolean;
  /** Optional dynamic time-of-day atmospheric sky lighting tint matching the live prayer period */
  skyAtmosphere?: SanctuarySkyAtmosphere;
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
        className={`relative inline-flex items-center justify-center px-3.5 sm:px-7 py-1 sm:py-1.5 rounded-2xl border-[1.5px] min-w-[132px] sm:min-w-[205px] max-w-[calc(100vw-10.5rem)] sm:max-w-[340px] shadow-[0_6px_18px_rgba(0,0,0,0.35)] ${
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
  skyAtmosphere,
  children,
}) => {
  const { theme, navigate, locale } = useApp();
  const isDark = theme === 'dark';
  const isAr = locale === 'ar';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;
  const homeLabel = HOME_ARIA[locale] || HOME_ARIA.en;

  const [achievementOpen, setAchievementOpen] = useState(false);
  const [preSleepOpen, setPreSleepOpen] = useState(false);
  const [fastingOpen, setFastingOpen] = useState(false);
  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [clockTick, setClockTick] = useState(() => Date.now());
  const [dismissedReminderId, setDismissedReminderId] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem('zahed_dismissed_blessed_reminder');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onPrefsChanged = () => setPrefs(loadWorshipPrefs());
    const onOpenRamadan = () => setFastingOpen(true);
    window.addEventListener('zahed:worship-prefs-changed', onPrefsChanged);
    window.addEventListener('zahed:open-ramadan-sanctuary', onOpenRamadan);
    const intervalId = window.setInterval(() => setClockTick(Date.now()), 60_000);
    return () => {
      window.removeEventListener('zahed:worship-prefs-changed', onPrefsChanged);
      window.removeEventListener('zahed:open-ramadan-sanctuary', onOpenRamadan);
      window.clearInterval(intervalId);
    };
  }, []);

  const fastingStatus = useMemo(
    () => getHijriFastingStatus(new Date(clockTick), prefs.manualFastingTodayDate),
    [clockTick, prefs.manualFastingTodayDate]
  );

  const activeBlessedReminder = useMemo(() => {
    const now = new Date(clockTick);
    const day = now.getDay(); // 5 = Friday
    const totalMinutes = now.getHours() * 60 + now.getMinutes();

    if (day === 5 && totalMinutes >= 6 * 60 && totalMinutes < 15 * 60 + 30 && prefs.fridayKahfReminder) {
      return {
        id: 'friday-kahf',
        text: isAr
          ? 'نور ما بين الجمعتين — لا تنسَ قراءة سورة الكهف اليوم'
          : 'Light between two Fridays — read Surah Al-Kahf today',
        cta: isAr ? 'اقرأ الكهف' : 'Read Al-Kahf',
        action: () => {
          try {
            localStorage.setItem('zahid_mushaf_page_v1', '293');
          } catch {
            // ignore
          }
          navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
        },
      };
    }

    if (day === 5 && totalMinutes >= 15 * 60 + 30 && totalMinutes <= 19 * 60 && prefs.fridayResponseHourReminder) {
      return {
        id: 'friday-response',
        text: isAr
          ? 'ساعة الاستجابة قبل مغرب الجمعة — اغتنمها بالدعاء'
          : 'Hour of Acceptance before Friday Maghrib — make dua now',
        cta: isAr ? 'الأدعية' : 'Duas',
        action: () => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' }),
      };
    }

    if (
      activeTab !== 'adhkar' &&
      totalMinutes >= 4 * 60 + 30 &&
      totalMinutes <= 9 * 60 &&
      prefs.smartMorningAdhkarReminder
    ) {
      return {
        id: 'smart-morning',
        text: isAr
          ? 'وقت أذكار الصباح — حصّن يومك بذكر الله'
          : 'Morning Adhkar time — fortify your day with remembrance',
        cta: isAr ? 'الأذكار' : 'Adhkar',
        action: () => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' }),
      };
    }

    if (
      activeTab !== 'adhkar' &&
      totalMinutes >= 15 * 60 + 30 &&
      totalMinutes <= 19 * 60 + 30 &&
      prefs.smartEveningAdhkarReminder
    ) {
      return {
        id: 'smart-evening',
        text: isAr
          ? 'وقت أذكار المساء — طمئن قلبك بذكر الله'
          : 'Evening Adhkar time — soothe your heart with remembrance',
        cta: isAr ? 'الأذكار' : 'Adhkar',
        action: () => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' }),
      };
    }

    if (
      prefs.sunnahFastingRemindersEnabled &&
      fastingStatus.isTomorrowSunnahFasting &&
      totalMinutes >= 19 * 60 &&
      totalMinutes <= 23 * 60 + 55
    ) {
      return {
        id: 'sunnah-fasting-eve',
        text: isAr ? fastingStatus.tomorrowSunnahLabelAr : fastingStatus.tomorrowSunnahLabelEn,
        cta: isAr ? 'محراب الصيام' : 'Fasting',
        action: () => setFastingOpen(true),
      };
    }

    return null;
  }, [
    clockTick,
    activeTab,
    isAr,
    navigate,
    prefs.fridayKahfReminder,
    prefs.fridayResponseHourReminder,
    prefs.smartMorningAdhkarReminder,
    prefs.smartEveningAdhkarReminder,
    prefs.sunnahFastingRemindersEnabled,
    fastingStatus.isTomorrowSunnahFasting,
    fastingStatus.tomorrowSunnahLabelAr,
    fastingStatus.tomorrowSunnahLabelEn,
  ]);

  // Trigger a calm browser Notification once per day per active blessed-time reminder
  useEffect(() => {
    if (!activeBlessedReminder) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const now = new Date();
    const dateStamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const notifKey = `zahed_blessed_notif_${dateStamp}_${activeBlessedReminder.id}`;
    try {
      if (localStorage.getItem(notifKey)) return;
      localStorage.setItem(notifKey, '1');
      new Notification(isAr ? 'موسوعة الزاهد الإسلامية' : 'Al-Zahid Encyclopedia', {
        body: activeBlessedReminder.text,
        tag: notifKey,
      });
    } catch {
      // ignore notification errors in restricted contexts
    }
  }, [activeBlessedReminder, isAr]);

  const dismissBlessedReminder = (id: string) => {
    setDismissedReminderId(id);
    try {
      sessionStorage.setItem('zahed_dismissed_blessed_reminder', id);
    } catch {
      // ignore
    }
  };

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
      {skyAtmosphere && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
            isDark
              ? SKY_ATMOSPHERE_OVERLAY[skyAtmosphere].dark
              : SKY_ATMOSPHERE_OVERLAY[skyAtmosphere].light
          }`}
        />
      )}
      <SanctuaryBackgroundDecor isDark={isDark} />

      {/* Fixed Top Bar */}
      <header className="relative z-10 shrink-0 w-full max-w-5xl mx-auto px-2.5 sm:px-5 pt-2 sm:pt-3 pb-1 flex flex-col items-center gap-1">
        <div className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-1 sm:gap-2">
          {/* Start Side: Home + Daily Achievement */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              aria-label={homeLabel}
              title={homeLabel}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${btnSurface}`}
            >
              <Home className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setAchievementOpen(true)}
              aria-label={isAr ? 'إنجازي اليومي' : 'Daily Achievement'}
              title={isAr ? 'إنجازي اليومي' : 'Daily Achievement'}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${btnSurface}`}
            >
              <Award className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#d6ae55]" />
            </button>
          </div>

          {/* Center Proportional Mosque Dome Plaque */}
          <div className="min-w-0 flex justify-center">
            <OrnateSanctuaryCartouche title={title} isDark={isDark} />
          </div>

          {/* End Side: Ramadan/Fasting Crescent + Pre-Sleep Sanctuary + Optional Extra + Settings Gear */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setFastingOpen(true)}
              aria-label={isAr ? 'محراب رمضان وصيام السنة' : 'Ramadan & Fasting Sanctuary'}
              title={isAr ? 'محراب رمضان وصيام السنة' : 'Ramadan & Fasting Sanctuary'}
              className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                fastingStatus.isFastingDayActive
                  ? 'bg-[#D4AF37]/25 border-[#F3D485]/70 text-[#F8E2A0] hover:bg-[#D4AF37]/35'
                  : btnSurface
              }`}
            >
              <Moon className="w-4 h-4 sm:w-[17px] sm:h-[17px] text-[#d6ae55]" />
              {fastingStatus.isFastingDayActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -end-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#08241c]"
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => setPreSleepOpen(true)}
              aria-label={isAr ? 'الخشوع قبل النوم' : 'Pre-Sleep Sanctuary'}
              title={isAr ? 'الخشوع قبل النوم' : 'Pre-Sleep Sanctuary'}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${btnSurface}`}
            >
              <MoonStar className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            {leftExtraButton}
            {onOpenSettings ? (
              <button
                type="button"
                onClick={onOpenSettings}
                aria-label={ui.settingsTitle}
                title={ui.settingsTitle}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${btnSurface}`}
              >
                <Settings className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>
            ) : (
              <span className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true" />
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

        {/* Smart Blessed-Times Live Reminder Strip */}
        {activeBlessedReminder && dismissedReminderId !== activeBlessedReminder.id && (
          <div
            className={`w-full mt-0.5 px-2.5 sm:px-3.5 py-1.5 rounded-2xl border flex items-center justify-between gap-2 text-[11px] sm:text-xs font-bold shadow-sm ${
              isDark
                ? 'bg-[#0d382b]/95 border-[#dfb967]/45 text-[#f7e2a8]'
                : 'bg-[#fbf4e1]/95 border-[#b88f3b]/45 text-[#123d2e]'
            }`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <BellRing className="w-3.5 h-3.5 text-[#d6ae55] shrink-0" />
              <span className="truncate">{activeBlessedReminder.text}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={activeBlessedReminder.action}
                className={`px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#d6ae55] text-[#09231b] hover:bg-[#e5c16c]'
                    : 'bg-[#0f3d2e] text-[#faf1d6] hover:bg-[#17513e]'
                }`}
              >
                {activeBlessedReminder.cta}
              </button>
              <button
                type="button"
                onClick={() => dismissBlessedReminder(activeBlessedReminder.id)}
                aria-label={ui.closeBtn}
                className="w-6 h-6 rounded-lg flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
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

      <DailyAchievementModal
        open={achievementOpen}
        onClose={() => setAchievementOpen(false)}
        onOpenPreSleep={() => {
          setAchievementOpen(false);
          setPreSleepOpen(true);
        }}
      />
      <PreSleepSanctuaryModal
        open={preSleepOpen}
        onClose={() => setPreSleepOpen(false)}
      />
      <FastingRamadanSanctuaryModal
        open={fastingOpen}
        onClose={() => setFastingOpen(false)}
      />
    </div>
  );
};

type SettingsSectionId = 'adhan' | 'iqamah' | 'adhkar' | 'blessed';

const PRAYER_LABELS_SETTINGS: ReadonlyArray<{ key: PrayerAlertKey; ar: string; en: string }> = [
  { key: 'fajr', ar: 'الفجر', en: 'Fajr' },
  { key: 'dhuhr', ar: 'الظهر', en: 'Dhuhr' },
  { key: 'asr', ar: 'العصر', en: 'Asr' },
  { key: 'maghrib', ar: 'المغرب', en: 'Maghrib' },
  { key: 'isha', ar: 'العشاء', en: 'Isha' },
];

/**
 * Clean Collapsible Worship Settings Modal shared across all Worship Screens:
 * 1. الأذان وأذان الفجر «الصلاة خير من النوم»
 * 2. الإقامة ومواعيدها لكل صلاة
 * 3. الأذكار والشيخ والمواعيد التلقائية
 * (All permissions, GPS, Compass, City & Calculation Method live exclusively in the unified App Permissions Center)
 */
export const WorshipCitySettingsModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const { locale, theme, navigate } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [openSection, setOpenSection] = useState<SettingsSectionId | null>('adhan');
  const [audioState, setAudioState] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });
  const [pushSubscribed, setPushSubscribed] = useState(false);
  const [pushSupported, setPushSupported] = useState(true);
  const [pushBusy, setPushBusy] = useState(false);
  const [pushNotice, setPushNotice] = useState<string | null>(null);
  const [icsNotice, setIcsNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setPrefs(loadWorshipPrefs());
    let active = true;
    void getPrayerPushSubscriptionStatus().then((st) => {
      if (!active) return;
      setPushSupported(st.supported);
      setPushSubscribed(st.subscribed);
    });
    const unsubAudio = subscribeWorshipAudioState(setAudioState);
    return () => {
      active = false;
      unsubAudio();
    };
  }, [open]);

  const handleEnableBackgroundPush = async () => {
    if (pushBusy) return;
    setPushBusy(true);
    setPushNotice(null);
    try {
      const loc = loadSavedPrayerLocation();
      const [res, fcmRes] = await Promise.all([
        subscribeDeviceToPrayerWebPush(loc, prefs, isAr),
        requestFcmPermissionAndSyncToken(locale).catch(() => null),
      ]);
      const fcmSyncedNote =
        fcmRes?.reason === 'synced_to_cloud'
          ? isAr
            ? ' + تم ربط Firebase FCM السحابي'
            : ' + Firebase FCM synced'
          : '';
      if (res.ok) {
        setPushSubscribed(true);
        setPushNotice(
          isAr
            ? `تم التفعيل ومزامنة ${res.scheduledCount} صلاة للـ ٣٠ يوماً القادمة${fcmSyncedNote}`
            : `Enabled & synced ${res.scheduledCount} prayers for the next 30 days${fcmSyncedNote}`
        );
      } else if (fcmRes?.ok) {
        setPushSubscribed(true);
        setPushNotice(
          isAr
            ? `تم تفعيل إشعارات Firebase على جهازك${fcmSyncedNote}`
            : `Firebase notifications enabled on your device${fcmSyncedNote}`
        );
      } else if (res.reason === 'permission_denied') {
        setPushNotice(
          isAr
            ? 'يرجى السماح بالإشعارات من إعدادات المتصفح أولاً'
            : 'Please allow Notifications in browser settings first'
        );
      } else if (res.reason === 'unsupported') {
        setPushSupported(false);
        setPushNotice(
          isAr
            ? 'المتصفح الحالي لا يدعم Web Push — استخدم تصدير التقويم أدناه'
            : 'Web Push is unsupported here — use the 30-day Calendar export below'
        );
      } else {
        setPushNotice(
          isAr
            ? 'تم حفظ جدول الـ ٣٠ يوماً محلياً — أعد المحاولة عند توفر الإنترنت لتفعيل الدفع الفوري'
            : '30-day schedule cached locally — retry when online to finish Push sync'
        );
      }
    } finally {
      setPushBusy(false);
    }
  };

  const handleSendTestExternalPush = async () => {
    if (pushBusy) return;
    setPushBusy(true);
    setPushNotice(null);
    try {
      const testRes = await sendSelfTestWebPush(locale);
      if (testRes.ok) {
        setPushSubscribed(true);
        setPushNotice(
          isAr
            ? 'تم إرسال إشعار خارجي تجريبي لجهازك الآن ✓'
            : 'External test push notification sent to your device ✓'
        );
      } else if (testRes.reason === 'rate_limited') {
        setPushNotice(
          isAr ? 'انتظر بضع ثوانٍ ثم أعد المحاولة.' : 'Please wait a few seconds before trying again.'
        );
      } else if (testRes.reason === 'permission_denied') {
        setPushNotice(
          isAr
            ? 'يرجى السماح بالإشعارات من إعدادات المتصفح أولاً'
            : 'Please allow Notifications in browser settings first'
        );
      } else {
        setPushNotice(
          isAr
            ? 'تعذّر الإرسال التجريبي — تأكد من فتح التطبيق في المتصفح الرئيسي أو تثبيته على الشاشة الرئيسية'
            : 'Could not send test push — open the app directly in your browser or install as PWA'
        );
      }
    } finally {
      setPushBusy(false);
    }
  };

  const handleExport30DayCalendar = () => {
    const loc = loadSavedPrayerLocation();
    const count = download30DayPrayerCalendarIcs(loc, prefs, isAr);
    setIcsNotice(
      isAr
        ? `تم تنزيل ملف التقويم (${count} تنبيه لـ ٣٠ يوماً) — افتحه لإضافته لمنبّه الهاتف بدون إنترنت`
        : `Downloaded calendar file (${count} alerts for 30 days) — open to add offline OS alarms`
    );
  };

  if (!open) return null;

  const updatePrefs = (patch: Partial<WorshipPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveWorshipPrefs(next);
  };

  const toggleSection = (id: SettingsSectionId) => {
    setOpenSection((prev) => (prev === id ? null : id));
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

                {/* Closed-App Background Notifications (30-Day Web Push + Offline OS Calendar .ics) */}
                <div
                  className={`pt-2.5 mt-1 border-t border-[#cfa958]/25 rounded-2xl p-2.5 space-y-2 ${
                    isDark ? 'bg-[#072119]/85' : 'bg-[#f6eedb]/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                      <BellRing className="w-3.5 h-3.5 text-[#d6ae55] shrink-0" />
                      <span>
                        {isAr
                          ? 'إشعارات الخلفية وإغلاق التطبيق (٣٠ يوماً)'
                          : 'Closed-App Background Alerts (30 Days)'}
                      </span>
                    </span>
                    {pushSubscribed && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-400 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        {isAr ? 'مفعّل' : 'Active'}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] leading-relaxed opacity-80">
                    {isAr
                      ? 'فعّل الدفع الفوري لوصول إشعارات الأذان أثناء إغلاق التطبيق مع الإنترنت، أو صدّر ٣٠ يوماً لتقويم الهاتف لتنبيه مضمون ١٠٠٪ حتى بدون إنترنت.'
                      : 'Enable Web Push for closed-app alerts while online, or export 30 days to your phone Calendar for 100% guaranteed offline alarms.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={pushBusy || !pushSupported}
                      onClick={() => void handleEnableBackgroundPush()}
                      className={`px-2.5 py-2 rounded-xl border text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-55 ${
                        pushSubscribed
                          ? isDark
                            ? 'bg-emerald-900/55 border-emerald-400/50 text-emerald-200 hover:bg-emerald-800/60'
                            : 'bg-emerald-100 border-emerald-600/40 text-emerald-900 hover:bg-emerald-200'
                          : isDark
                          ? 'bg-[#154838] border-[#d6ae55]/60 text-[#fae5a7] hover:bg-[#1c5c48]'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de] hover:bg-[#1e5e48]'
                      }`}
                    >
                      {pushBusy ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                      ) : (
                        <BellRing className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>
                        {pushSubscribed
                          ? isAr
                            ? 'تحديث مزامنة الإشعارات'
                            : 'Refresh 30-Day Push'
                          : isAr
                          ? 'تفعيل إشعارات الخلفية'
                          : 'Enable Background Push'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExport30DayCalendar}
                      className={`px-2.5 py-2 rounded-xl border text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isDark
                          ? 'bg-[#0e3529] border-[#cfa958]/45 text-[#efd89b] hover:bg-[#154838]'
                          : 'bg-white border-[#a88233]/45 text-[#143d2e] hover:bg-[#efe4cc]'
                      }`}
                    >
                      <CalendarPlus className="w-3.5 h-3.5 shrink-0 text-[#d6ae55]" />
                      <span>
                        {isAr ? 'تصدير ٣٠ يوماً لتقويم الهاتف' : 'Export 30-Day Calendar (.ics)'}
                      </span>
                    </button>
                  </div>
                  {pushSupported && (
                    <button
                      type="button"
                      disabled={pushBusy}
                      onClick={() => void handleSendTestExternalPush()}
                      className={`w-full px-2.5 py-2 rounded-xl border text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-55 ${
                        isDark
                          ? 'bg-[#0b2a20] border-[#cfa958]/35 text-[#f3d485] hover:bg-[#123d30]'
                          : 'bg-[#fbf5e6] border-[#a88233]/35 text-[#143d2e] hover:bg-[#efe4cc]'
                      }`}
                    >
                      <BellRing className="w-3.5 h-3.5 shrink-0 text-[#d6ae55]" />
                      <span>
                        {isAr
                          ? 'تجربة إرسال إشعار خارجي لجهازي الآن'
                          : 'Send Live Test Push to My Device'}
                      </span>
                    </button>
                  )}
                  {pushNotice && (
                    <div className="text-[11px] font-bold text-emerald-500 dark:text-emerald-300 leading-snug">
                      {pushNotice}
                    </div>
                  )}
                  {icsNotice && (
                    <div className="text-[11px] font-bold text-[#9c711f] dark:text-[#f3d485] leading-snug">
                      {icsNotice}
                    </div>
                  )}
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

                {/* Instant Test for Automatic Background Morning / Evening Adhkar */}
                <div className="pt-2 border-t border-[#cfa958]/20 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        audioState.activeKind === 'adhkar_bg' ||
                        audioState.loadingKind === 'adhkar_bg'
                      ) {
                        stopAdhanAudio();
                      } else {
                        unlockWorshipBackgroundAudio();
                        void startBackgroundAdhkarPlaylist('morning');
                      }
                    }}
                    className={`flex-1 py-2 px-2.5 rounded-xl border text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      audioState.activeKind === 'adhkar_bg'
                        ? 'bg-rose-600 border-rose-400 text-white'
                        : isDark
                        ? 'bg-[#154838] border-[#cfa958]/50 text-[#f6dfa2]'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                    }`}
                  >
                    {audioState.loadingKind === 'adhkar_bg' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : audioState.activeKind === 'adhkar_bg' ? (
                      <Square className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {audioState.activeKind === 'adhkar_bg'
                        ? isAr
                          ? 'إيقاف أذكار الخلفية'
                          : 'Stop Background Adhkar'
                        : isAr
                        ? 'تجربة أذكار الصباح في الخلفية'
                        : 'Test Morning in Background'}
                    </span>
                  </button>
                  {audioState.activeKind !== 'adhkar_bg' && (
                    <button
                      type="button"
                      onClick={() => {
                        unlockWorshipBackgroundAudio();
                        void startBackgroundAdhkarPlaylist('evening');
                      }}
                      className={`flex-1 py-2 px-2.5 rounded-xl border text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        isDark
                          ? 'bg-[#154838] border-[#cfa958]/50 text-[#f6dfa2]'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>
                        {isAr ? 'تجربة أذكار المساء في الخلفية' : 'Test Evening in Background'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 4. SMART BLESSED-TIMES REMINDERS (Morning/Evening Adhkar, Friday Al-Kahf & Response Hour) */}
          <div className={accordionBoxClass}>
            <button
              type="button"
              onClick={() => toggleSection('blessed')}
              className={accordionBtnClass(openSection === 'blessed')}
            >
              <span className="inline-flex items-center gap-2">
                <BellRing className="w-4 h-4 text-[#d6ae55]" />
                <span>
                  {isAr ? 'التنبيهات الذكية لأوقات الفضل والجمعة' : 'Smart Blessed-Times & Friday Reminders'}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openSection === 'blessed' ? 'rotate-180' : ''}`}
              />
            </button>
            {openSection === 'blessed' && (
              <div className="p-3.5 space-y-3 border-t border-[#cfa958]/20">
                <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                  <span>
                    {isAr
                      ? 'تنبيه أذكار الصباح الذكي (بعد الفجر وحتى الضحى)'
                      : 'Smart Morning Adhkar reminder (Fajr to Duha)'}
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs.smartMorningAdhkarReminder}
                    onChange={(e) => updatePrefs({ smartMorningAdhkarReminder: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55] shrink-0"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                  <span>
                    {isAr
                      ? 'تنبيه أذكار المساء الذكي (بعد العصر وحتى المغرب)'
                      : 'Smart Evening Adhkar reminder (Asr to Maghrib)'}
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs.smartEveningAdhkarReminder}
                    onChange={(e) => updatePrefs({ smartEveningAdhkarReminder: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55] shrink-0"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                  <span>
                    {isAr
                      ? 'تذكير قراءة سورة الكهف كل يوم جمعة'
                      : 'Friday Surah Al-Kahf weekly reminder'}
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs.fridayKahfReminder}
                    onChange={(e) => updatePrefs({ fridayKahfReminder: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55] shrink-0"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                  <span>
                    {isAr
                      ? 'تنبيه ساعة الاستجابة يوم الجمعة قبل المغرب'
                      : 'Friday Hour of Acceptance reminder before Maghrib'}
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs.fridayResponseHourReminder}
                    onChange={(e) => updatePrefs({ fridayResponseHourReminder: e.target.checked })}
                    className="w-4 h-4 accent-[#d6ae55] shrink-0"
                  />
                </label>

                <div className="pt-2 border-t border-[#cfa958]/20">
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        localStorage.setItem('zahid_mushaf_page_v1', '293');
                      } catch {
                        // ignore
                      }
                      onClose();
                      navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
                    }}
                    className={`w-full py-2.5 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-[#154838] border-[#cfa958]/50 text-[#f8e4a8] hover:bg-[#1b5a46]'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de] hover:bg-[#1e5f48]'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-[#e7c46b]" />
                    <span>
                      {isAr ? 'قراءة سورة الكهف الآن (صفحة ٢٩٣)' : 'Read Surah Al-Kahf Now (Page 293)'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Compact 1-Line Redirect to Unified App Permissions Center (Location, GPS, Compass, Calculation & Background) */}
          <button
            type="button"
            onClick={() => {
              onClose();
              window.setTimeout(() => openPermissionsSetupWizard(), 60);
            }}
            className={`w-full px-3.5 py-3 rounded-2xl border flex items-center justify-between gap-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              isDark
                ? 'border-[#cfa958]/40 bg-[#0d352a] text-[#f6dfa2] hover:bg-[#144739]'
                : 'border-[#a88233]/40 bg-[#f6ebd3] text-[#133d2e] hover:bg-[#eee0c0]'
            }`}
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-[#d6ae55] shrink-0" />
              <span className="truncate">
                {isAr
                  ? 'الموقع الجغرافي، طريقة الحساب، والأذونات والخلفية'
                  : 'Location, Calculation Method & App Permissions'}
              </span>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#d6ae55] text-[#0c2b21] text-[11px] font-extrabold shrink-0">
              {isAr ? 'الأذونات' : 'Permissions'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

