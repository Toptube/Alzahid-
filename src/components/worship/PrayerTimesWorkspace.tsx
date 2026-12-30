import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Loader2,
  LocateFixed,
  MapPin,
  Moon,
  Plane,
  Square,
  Sun,
  Sunset,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import {
  calculatePrayerTimesOffline,
  detectUserLocationSmart,
  formatPrayerHour,
  getDatePartsInOffset,
  getNextPrayerCountdown,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  savePrayerLocation,
  type SavedPrayerLocation,
} from '../../lib/prayerTimesService';
import { getHijriFastingStatus } from '../../lib/ramadanFastingEngine';
import {
  loadWorshipPrefs,
  saveWorshipPrefs,
  startBackgroundAdhkarPlaylist,
  stopAdhanAudio,
  subscribeWorshipAudioState,
  type AdhkarReciterPref,
  type WorshipAudioUiState,
  type WorshipPreferences,
} from '../../lib/worshipAudioEngine';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';

type PrayerKey6 = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

function toArabicDigits(input: string, isAr: boolean): string {
  const safe = String(input ?? '');
  if (!isAr) return safe;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return safe.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

const TRAVEL_MODE_KEY = 'zahed_travel_mode_v1';
const HOME_COORDS_KEY = 'zahed_home_coords_v1';

interface SavedHomeCoords {
  lat: number;
  lng: number;
  labelAr: string;
  labelEn: string;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatCountdown(totalSec: number, isAr: boolean): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  const raw = hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  return toArabicDigits(raw, isAr);
}

function formatDateBanner(date: Date, locale: string): string {
  const safeLoc = locale === 'ar' ? 'ar-EG' : locale;
  let hijri = '';
  let greg = '';
  try {
    hijri = new Intl.DateTimeFormat(`${safeLoc}-u-ca-islamic-umalqura`, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    hijri = '';
  }
  try {
    greg = new Intl.DateTimeFormat(safeLoc, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    greg = date.toDateString();
  }
  return hijri ? `${hijri} - ${greg}` : greg;
}

/** Rich custom colored sky/sun/moon illustrations matching مواقيت الصلاه.jpg */
const PrayerSkyIllustration: React.FC<{ id: PrayerKey6; className?: string }> = ({
  id,
  className = 'w-5 h-5',
}) => {
  switch (id) {
    case 'dhuhr':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="6.5" fill="#F6C84C" stroke="#FFF2B8" strokeWidth="1.2" />
          <g stroke="#F8D264" strokeWidth="2" strokeLinecap="round">
            <line x1="16" y1="3.5" x2="16" y2="6.5" />
            <line x1="16" y1="25.5" x2="16" y2="28.5" />
            <line x1="3.5" y1="16" x2="6.5" y2="16" />
            <line x1="25.5" y1="16" x2="28.5" y2="16" />
            <line x1="7.2" y1="7.2" x2="9.3" y2="9.3" />
            <line x1="22.7" y1="22.7" x2="24.8" y2="24.8" />
            <line x1="24.8" y1="7.2" x2="22.7" y2="9.3" />
            <line x1="9.3" y1="22.7" x2="7.2" y2="24.8" />
          </g>
        </svg>
      );
    case 'asr':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="19.5" cy="12" r="5.5" fill="#F5C249" />
          <g stroke="#F8D36A" strokeWidth="1.6" strokeLinecap="round">
            <line x1="19.5" y1="3.5" x2="19.5" y2="5.2" />
            <line x1="26.5" y1="12" x2="28.2" y2="12" />
            <line x1="24.6" y1="6.9" x2="25.8" y2="5.7" />
            <line x1="14.4" y1="6.9" x2="13.2" y2="5.7" />
          </g>
          <path
            d="M8.5 24.5H22.2C24.4 24.5 26 22.9 26 20.8C26 18.9 24.6 17.4 22.8 17.2C22.2 14.8 20.1 13.1 17.5 13.1C14.7 13.1 12.4 15.1 12.1 17.8C9.9 18 8.2 19.8 8.2 22C8.2 23.4 8.3 24.5 8.5 24.5Z"
            fill="#F3F7F5"
            stroke="#D9E6DF"
            strokeWidth="1"
          />
        </svg>
      );
    case 'maghrib':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 21.5 A7.5 7.5 0 0 1 23.5 21.5 Z"
            fill="#F59E3F"
            stroke="#FDE08D"
            strokeWidth="1.1"
          />
          <g stroke="#F9BE63" strokeWidth="1.7" strokeLinecap="round">
            <line x1="16" y1="8.2" x2="16" y2="11" />
            <line x1="9.2" y1="11.6" x2="11" y2="13.4" />
            <line x1="22.8" y1="11.6" x2="21" y2="13.4" />
          </g>
          <line x1="4.5" y1="22.5" x2="27.5" y2="22.5" stroke="#EBC872" strokeWidth="2" strokeLinecap="round" />
          <line x1="8.5" y1="26" x2="23.5" y2="26" stroke="#D1A64D" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
        </svg>
      );
    case 'isha':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.8 19.6A8.6 8.6 0 0 1 11.4 8.2A8.8 8.8 0 1 0 23.4 20.4C22.9 20.1 22.3 19.9 21.8 19.6Z"
            fill="#F6D47A"
            stroke="#FFF1BE"
            strokeWidth="1"
          />
          <path d="M22.5 7.2L23.2 9.1L25.1 9.8L23.2 10.5L22.5 12.4L21.8 10.5L19.9 9.8L21.8 9.1Z" fill="#FFF2BE" />
          <circle cx="25.8" cy="14.6" r="1.2" fill="#F8DE94" />
        </svg>
      );
    case 'fajr':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.2 18.8A7.6 7.6 0 0 1 11 8.5A7.8 7.8 0 1 0 21.6 19.5Z"
            fill="#F4D37B"
            stroke="#FFF0BC"
            strokeWidth="0.9"
          />
          <path d="M23 8.5L23.6 10.1L25.2 10.7L23.6 11.3L23 12.9L22.4 11.3L20.8 10.7L22.4 10.1Z" fill="#FFF3C4" />
        </svg>
      );
    case 'sunrise':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 22 A7.5 7.5 0 0 1 23.5 22 Z"
            fill="#F8D25A"
            stroke="#FFF3C2"
            strokeWidth="1.1"
          />
          <g stroke="#FCE085" strokeWidth="1.8" strokeLinecap="round">
            <line x1="16" y1="6.2" x2="16" y2="10.2" />
            <line x1="8.2" y1="10.4" x2="10.8" y2="13" />
            <line x1="23.8" y1="10.4" x2="21.2" y2="13" />
            <line x1="4.8" y1="17.5" x2="7.5" y2="18.2" />
            <line x1="27.2" y1="17.5" x2="24.5" y2="18.2" />
          </g>
          <line x1="4.5" y1="23" x2="27.5" y2="23" stroke="#E8C673" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};


/** 6-petal geometry matching مواقيت الصلاه.jpg */
const DIAL_SLOTS: Array<{
  key: PrayerKey6;
  x: number;
  y: number;
  startAngle: number;
  endAngle: number;
}> = [
  { key: 'dhuhr', x: 250, y: 80, startAngle: -30, endAngle: 30 },
  { key: 'asr', x: 396, y: 166, startAngle: 30, endAngle: 90 },
  { key: 'maghrib', x: 396, y: 334, startAngle: 90, endAngle: 150 },
  { key: 'isha', x: 250, y: 420, startAngle: 150, endAngle: 210 },
  { key: 'fajr', x: 104, y: 334, startAngle: 210, endAngle: 270 },
  { key: 'sunrise', x: 104, y: 166, startAngle: 270, endAngle: 330 },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDegFromTop: number) {
  const rad = ((angleDegFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeAnnularSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const p1 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p2 = polarToCartesian(cx, cy, rOuter, endDeg);
  const p3 = polarToCartesian(cx, cy, rInner, endDeg);
  const p4 = polarToCartesian(cx, cy, rInner, startDeg);
  const largeArc = endDeg - startDeg <= 180 ? 0 : 1;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const PrayerTimesWorkspace: React.FC = () => {
  const { locale, theme, navigate } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [now, setNow] = useState<Date>(() => new Date());
  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [travelMode, setTravelMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(TRAVEL_MODE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [homeCoords, setHomeCoords] = useState<SavedHomeCoords | null>(() => {
    try {
      const raw = localStorage.getItem(HOME_COORDS_KEY);
      return raw ? (JSON.parse(raw) as SavedHomeCoords) : null;
    } catch {
      return null;
    }
  });

  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [audioState, setAudioState] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });
  const [activeQuickAdhkar, setActiveQuickAdhkar] = useState<'morning' | 'evening' | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    const onLocChanged = () => setLoc(loadSavedPrayerLocation());
    const onPrefsChanged = () => setPrefs(loadWorshipPrefs());
    const unsubAudio = subscribeWorshipAudioState((st) => {
      setAudioState(st);
      if (st.activeKind !== 'adhkar_bg' && st.loadingKind !== 'adhkar_bg') {
        setActiveQuickAdhkar(null);
      }
    });
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    window.addEventListener('zahed:worship-prefs-changed', onPrefsChanged);
    return () => {
      window.clearInterval(timer);
      unsubAudio();
      window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
      window.removeEventListener('zahed:worship-prefs-changed', onPrefsChanged);
    };
  }, []);

  const ctx = useMemo(() => resolveActivePrayerContext(loc, now), [loc, now]);

  // Seed home city coordinates once so moving > 80 km triggers smart travel detection
  useEffect(() => {
    if (homeCoords) return;
    const seeded: SavedHomeCoords = {
      lat: ctx.lat,
      lng: ctx.lng,
      labelAr: ctx.cityLabelAr,
      labelEn: ctx.cityLabelEn,
    };
    setHomeCoords(seeded);
    try {
      localStorage.setItem(HOME_COORDS_KEY, JSON.stringify(seeded));
    } catch {
      // ignore
    }
  }, [homeCoords, ctx.lat, ctx.lng, ctx.cityLabelAr, ctx.cityLabelEn]);

  const toggleTravelMode = (nextVal?: boolean) => {
    setTravelMode((prev) => {
      const resolved = typeof nextVal === 'boolean' ? nextVal : !prev;
      try {
        localStorage.setItem(TRAVEL_MODE_KEY, resolved ? '1' : '0');
      } catch {
        // ignore
      }
      return resolved;
    });
  };

  const updateHomeCityToCurrent = () => {
    const nextHome: SavedHomeCoords = {
      lat: ctx.lat,
      lng: ctx.lng,
      labelAr: ctx.cityLabelAr,
      labelEn: ctx.cityLabelEn,
    };
    setHomeCoords(nextHome);
    try {
      localStorage.setItem(HOME_COORDS_KEY, JSON.stringify(nextHome));
    } catch {
      // ignore
    }
    toggleTravelMode(false);
  };

  const travelDistanceKm = useMemo(() => {
    if (!homeCoords) return 0;
    return Math.round(haversineKm(homeCoords.lat, homeCoords.lng, ctx.lat, ctx.lng));
  }, [homeCoords, ctx.lat, ctx.lng]);

  const autoDetectedTravel = travelDistanceKm >= 80;
  const schedule = useMemo(
    () =>
      calculatePrayerTimesOffline(
        now,
        ctx.lat,
        ctx.lng,
        ctx.tzOffset,
        ctx.method,
        ctx.asrSchool
      ),
    [now, ctx]
  );

  const nextPrayer = useMemo(
    () => getNextPrayerCountdown(schedule, now, ctx.tzOffset),
    [schedule, now, ctx.tzOffset]
  );

  const { hoursFloat: nowHours } = useMemo(
    () => getDatePartsInOffset(now, ctx.tzOffset),
    [now, ctx.tzOffset]
  );

  const liveClockParts = useMemo(() => {
    const formatted = toArabicDigits(formatPrayerHour(nowHours, isAr), isAr).trim();
    const spaceIdx = formatted.indexOf(' ');
    const timePart = spaceIdx === -1 ? formatted : formatted.slice(0, spaceIdx);
    const period = spaceIdx === -1 ? '' : formatted.slice(spaceIdx + 1).trim();
    const colonIdx = timePart.indexOf(':');
    if (colonIdx === -1) return { hh: timePart, mm: '', period };
    return {
      hh: timePart.slice(0, colonIdx),
      mm: timePart.slice(colonIdx + 1),
      period,
    };
  }, [nowHours, isAr]);
  const liveColonVisible = now.getSeconds() % 2 === 0;

  const fastingStatus = useMemo(
    () => getHijriFastingStatus(now, prefs.manualFastingTodayDate),
    [now, prefs.manualFastingTodayDate]
  );

  const isMorningWindow = nowHours >= schedule.fajr - 0.5 && nowHours < schedule.dhuhr + 1.5;

  const skyAtmosphere = useMemo<'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'>(() => {
    if (nowHours >= schedule.fajr && nowHours < schedule.sunrise + 0.75) return 'fajr';
    if (nowHours >= schedule.sunrise + 0.75 && nowHours < schedule.asr) return 'dhuhr';
    if (nowHours >= schedule.asr && nowHours < schedule.maghrib - 0.35) return 'asr';
    if (nowHours >= schedule.maghrib - 0.35 && nowHours < schedule.isha) return 'maghrib';
    return 'isha';
  }, [nowHours, schedule.fajr, schedule.sunrise, schedule.asr, schedule.maghrib, schedule.isha]);

  const handleToggleQuickAdhkar = (category: 'morning' | 'evening') => {
    if (
      activeQuickAdhkar === category &&
      (audioState.activeKind === 'adhkar_bg' || audioState.loadingKind === 'adhkar_bg')
    ) {
      stopAdhanAudio();
      setActiveQuickAdhkar(null);
      return;
    }
    setActiveQuickAdhkar(category);
    void startBackgroundAdhkarPlaylist(category);
  };

  const handleSelectQuickReciter = (reciter: AdhkarReciterPref) => {
    const next = { ...prefs, adhkarReciter: reciter };
    setPrefs(next);
    saveWorshipPrefs(next);
    if (activeQuickAdhkar && audioState.activeKind === 'adhkar_bg') {
      void startBackgroundAdhkarPlaylist(activeQuickAdhkar);
    }
  };

  // Live elapsed ratio (0..1) between previous prayer and upcoming next prayer for the circular countdown arc
  const nextPrayerArcProgress = useMemo(() => {
    const orderedTimes = [
      { key: 'fajr' as const, t: schedule.fajr },
      { key: 'sunrise' as const, t: schedule.sunrise },
      { key: 'dhuhr' as const, t: schedule.dhuhr },
      { key: 'asr' as const, t: schedule.asr },
      { key: 'maghrib' as const, t: schedule.maghrib },
      { key: 'isha' as const, t: schedule.isha },
    ];
    const nextIdx = orderedTimes.findIndex((p) => p.key === nextPrayer.key);
    if (nextIdx < 0) return 0;
    const prevIdx = (nextIdx - 1 + orderedTimes.length) % orderedTimes.length;
    const prevTime = orderedTimes[prevIdx].t;
    const nextTime = orderedTimes[nextIdx].t;
    let spanHours = nextTime - prevTime;
    if (spanHours <= 0) spanHours += 24;
    const totalSpanSec = Math.max(60, spanHours * 3600);
    const elapsedSec = Math.max(0, totalSpanSec - nextPrayer.remainingSeconds);
    return Math.min(1, Math.max(0.04, elapsedSec / totalSpanSec));
  }, [schedule, nextPrayer.key, nextPrayer.remainingSeconds]);

  const dateBanner = useMemo(() => formatDateBanner(now, locale), [now, locale]);

  // Exact 2-column × 3-row pairs matching مواقيت الصلاه.jpg (Fajr|Sunrise, Dhuhr|Asr, Maghrib|Isha)
  const cardRows: Array<{ key: PrayerKey6; time: number }> = [
    { key: 'fajr', time: schedule.fajr },
    { key: 'sunrise', time: schedule.sunrise },
    { key: 'dhuhr', time: schedule.dhuhr },
    { key: 'asr', time: schedule.asr },
    { key: 'maghrib', time: schedule.maghrib },
    { key: 'isha', time: schedule.isha },
  ];

  const [gpsDetecting, setGpsDetecting] = useState(false);
  const [openSection, setOpenSection] = useState<'prayers' | 'adhkar' | 'travel' | null>(null);

  const handleQuickGps = async () => {
    if (gpsDetecting) return;
    setGpsDetecting(true);
    try {
      const res = await detectUserLocationSmart(loc);
      setLoc(res.location);
      savePrayerLocation(res.location);
      window.dispatchEvent(new Event('zahed:prayer-location-changed'));
    } finally {
      setGpsDetecting(false);
    }
  };

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="prayerTimes"
        title={ui.prayerTimesTitle}
        skyAtmosphere={skyAtmosphere}
        subtitlePill={
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Calendar className="w-3 h-3 shrink-0 opacity-85" />
              <span>{dateBanner}</span>
              <span aria-hidden="true" className="opacity-45">•</span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums border ${
                  isDark
                    ? 'bg-[#D4AF37]/20 border-[#F3D485]/60 text-[#FFE8A3]'
                    : 'bg-[#0F3D2E] border-[#C8A24A]/65 text-[#FCE8AE]'
                }`}
              >
                <Clock className="w-2.5 h-2.5 shrink-0 opacity-90" />
                <span dir="ltr" className="inline-flex items-center">
                  <span>{liveClockParts.hh}</span>
                  <span
                    aria-hidden="true"
                    className={`mx-[1px] transition-opacity duration-300 ${
                      liveColonVisible ? 'opacity-100' : 'opacity-35'
                    }`}
                  >
                    :
                  </span>
                  <span>{liveClockParts.mm}</span>
                </span>
                {liveClockParts.period && (
                  <span className="text-[10px] font-extrabold opacity-95">
                    {liveClockParts.period}
                  </span>
                )}
              </span>
            </span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('zahed:open-permissions-setup'))}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer max-w-[230px] sm:max-w-[320px] ${
                isDark
                  ? 'bg-[#154839] border-[#cfa958]/45 text-[#f6dfa2] hover:bg-[#1e5c4a]'
                  : 'bg-[#efe4cc] border-[#a88233]/40 text-[#143d2e] hover:bg-[#e5d5b4]'
              }`}
              title={isAr ? ctx.cityLabelAr : ctx.cityLabelEn}
            >
              <MapPin className="w-2.5 h-2.5 shrink-0" />
              <span>{isAr ? ctx.cityLabelAr : ctx.cityLabelEn}</span>
              {loc.customGps?.weakAccuracyMeters && loc.customGps.weakAccuracyMeters > 100 ? (
                <span className="text-amber-400 text-[9px] font-extrabold shrink-0">
                  {isAr
                    ? `دقة الموقع ضعيفة (±${toArabicDigits(String(loc.customGps.weakAccuracyMeters), true)}م)`
                    : `Weak GPS (±${loc.customGps.weakAccuracyMeters}m)`}
                </span>
              ) : (
                loc.customGps?.source === 'gps' &&
                loc.customGps.accuracyMeters && (
                  <span className="opacity-75 text-[9px] shrink-0">
                    ±{toArabicDigits(String(loc.customGps.accuracyMeters), isAr)}
                    {isAr ? 'م' : 'm'}
                  </span>
                )
              )}
            </button>
            <button
              type="button"
              onClick={() => void handleQuickGps()}
              disabled={gpsDetecting}
              title={isAr ? 'تحديد عنواني الدقيق الآن (GPS)' : 'Detect Exact Street GPS'}
              aria-label={isAr ? 'تحديد عنواني الدقيق الآن' : 'Detect Exact GPS'}
              className={`inline-flex items-center justify-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer disabled:opacity-60 ${
                isDark
                  ? 'bg-[#1b5643] border-[#e7c46e]/55 text-[#fae5a7] hover:bg-[#246b54]'
                  : 'bg-[#164a38] border-[#164a38] text-[#faf3de] hover:bg-[#1e5e48]'
              }`}
            >
              <LocateFixed className={`w-2.5 h-2.5 shrink-0 ${gpsDetecting ? 'animate-spin' : ''}`} />
              <span>{gpsDetecting ? (isAr ? 'جاري التحديد...' : 'Locating...') : 'GPS'}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleTravelMode()}
              title={isAr ? 'وضع السفر والقصر والجمع' : 'Travel Mode (Qasr & Jam)'}
              className={`inline-flex items-center justify-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border transition-colors cursor-pointer ${
                travelMode
                  ? 'bg-[#D4AF37] border-[#FFF1BE] text-[#0A271E] shadow-sm'
                  : isDark
                  ? 'bg-[#0e362a] border-[#cfa958]/40 text-[#efd89b] hover:bg-[#15493a]'
                  : 'bg-[#f4e9cf] border-[#a88233]/40 text-[#143d2e] hover:bg-[#e8d7b2]'
              }`}
            >
              <Plane className="w-2.5 h-2.5 shrink-0" />
              <span>{isAr ? (travelMode ? 'على سفر' : 'وضع السفر') : travelMode ? 'Traveling' : 'Travel'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('zahed:open-ramadan-sanctuary'))}
              title={isAr ? 'محراب رمضان وصيام السنة والمدفع' : 'Ramadan & Fasting Sanctuary'}
              className={`inline-flex items-center justify-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border transition-colors cursor-pointer ${
                fastingStatus.isFastingDayActive
                  ? 'bg-[#D4AF37] border-[#FFF1BE] text-[#0A271E] shadow-sm'
                  : isDark
                  ? 'bg-[#0e362a] border-[#cfa958]/40 text-[#efd89b] hover:bg-[#15493a]'
                  : 'bg-[#f4e9cf] border-[#a88233]/40 text-[#143d2e] hover:bg-[#e8d7b2]'
              }`}
            >
              <Moon className="w-2.5 h-2.5 shrink-0" />
              <span>
                {isAr
                  ? fastingStatus.isRamadan
                    ? `رمضان ${toArabicDigits(String(fastingStatus.hijri.day), true)}`
                    : fastingStatus.isManualFastingToday
                    ? 'صائم اليوم'
                    : 'الصيام ورمضان'
                  : fastingStatus.isRamadan
                  ? `Ramadan ${fastingStatus.hijri.day}`
                  : 'Fasting'}
              </span>
            </button>
          </span>
        }
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="flex flex-col items-center gap-2 sm:gap-3 max-w-md sm:max-w-2xl mx-auto w-full">
          {/* Smart 80km Auto-Detected Travel Prompt */}
          {!travelMode && autoDetectedTravel && (
            <div
              className={`w-full rounded-2xl border px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold ${
                isDark
                  ? 'bg-[#103b2e]/95 border-[#D4AF37]/50 text-[#f8e4a8]'
                  : 'bg-[#fbf4e1] border-[#b88f3b]/50 text-[#123d2e]'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Plane className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="leading-snug">
                  {isAr
                    ? `تبتعد ~${toArabicDigits(String(travelDistanceKm), true)} كم عن مدينتك المعتادة — هل أنت على سفر؟`
                    : `You are ~${travelDistanceKm} km from your usual city — enable Travel Mode?`}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleTravelMode(true)}
                  className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-[#09231B] text-[11px] font-extrabold cursor-pointer"
                >
                  {isAr ? 'تفعيل السفر' : 'Enable'}
                </button>
                <button
                  type="button"
                  onClick={updateHomeCityToCurrent}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                    isDark ? 'border-white/20 text-[#dcd4be]' : 'border-[#a88233]/35 text-[#375346]'
                  }`}
                >
                  {isAr ? 'أنا مقيم هنا' : 'Home City'}
                </button>
              </div>
            </div>
          )}

          {/* Enlarged 6-Segment Islamic Radial Prayer Dial with Live Circular Countdown Arc */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="relative w-full max-w-[330px] sm:max-w-[420px] aspect-square mx-auto select-none"
          >
            <svg
              viewBox="0 0 500 500"
              className="pointer-events-none w-full h-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.42)]"
            >
              <defs>
                <radialGradient id="dial-outer-dark" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#1e614c" />
                  <stop offset="62%" stopColor="#0f3c2f" />
                  <stop offset="100%" stopColor="#07211a" />
                </radialGradient>
                <radialGradient id="dial-outer-light" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#fcf7ea" />
                  <stop offset="68%" stopColor="#eee2c7" />
                  <stop offset="100%" stopColor="#dfd0ae" />
                </radialGradient>
                <radialGradient id="dial-active-sector" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor={isDark ? '#2a7d60' : '#d8b464'} />
                  <stop offset="100%" stopColor={isDark ? '#154c3b' : '#b78b37'} />
                </radialGradient>
                <radialGradient id="dial-center-ivory" cx="50%" cy="42%" r="58%">
                  <stop offset="0%" stopColor="#fffef9" />
                  <stop offset="72%" stopColor="#f8f0dc" />
                  <stop offset="100%" stopColor="#e8d8b5" />
                </radialGradient>
                <linearGradient id="dial-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fae8ad" />
                  <stop offset="45%" stopColor="#cea24b" />
                  <stop offset="100%" stopColor="#f4d689" />
                </linearGradient>
                <pattern id="dial-rim-lattice" width="14" height="14" patternUnits="userSpaceOnUse">
                  <path
                    d="M7 1 L13 7 L7 13 L1 7 Z"
                    fill="none"
                    stroke={isDark ? 'rgba(245,216,138,0.32)' : 'rgba(154,114,35,0.24)'}
                    strokeWidth="0.85"
                  />
                </pattern>
              </defs>

              {/* Outer Gold Rim + Arabesque Lattice Halo */}
              <circle
                cx="250"
                cy="250"
                r="245"
                fill={isDark ? 'url(#dial-outer-dark)' : 'url(#dial-outer-light)'}
                stroke="url(#dial-gold-stroke)"
                strokeWidth="3.8"
              />
              <circle
                cx="250"
                cy="250"
                r="240"
                fill="url(#dial-rim-lattice)"
                stroke="rgba(244,214,137,0.35)"
                strokeWidth="1"
              />
              <circle
                cx="250"
                cy="250"
                r="228"
                fill={isDark ? '#0a2b22' : '#f5ebd6'}
                stroke="url(#dial-gold-stroke)"
                strokeWidth="1.8"
              />

              {/* 6 Prayer Sectors (Read-only automatic display — NO manual click checkmarks) */}
              {DIAL_SLOTS.map((slot) => {
                const isNext = nextPrayer.key === slot.key;
                const d = describeAnnularSector(250, 250, 118, 227, slot.startAngle, slot.endAngle);
                return (
                  <path
                    key={slot.key}
                    d={d}
                    fill={
                      isNext
                        ? 'url(#dial-active-sector)'
                        : isDark
                        ? 'rgba(11, 47, 37, 0.8)'
                        : 'rgba(255, 251, 240, 0.88)'
                    }
                    stroke="url(#dial-gold-stroke)"
                    strokeWidth={isNext ? '2.5' : '1.4'}
                  />
                );
              })}

              {/* 6 Ornamental Gold Lattice Rosettes on sector seams */}
              {[-30, 30, 90, 150, 210, 270].map((ang) => {
                const p = polarToCartesian(250, 250, 226, ang);
                return (
                  <g key={ang} transform={`translate(${p.x}, ${p.y})`}>
                    <circle
                      r="9"
                      fill={isDark ? '#0c3227' : '#f4ead3'}
                      stroke="url(#dial-gold-stroke)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="-3.4"
                      y="-3.4"
                      width="6.8"
                      height="6.8"
                      transform="rotate(45)"
                      fill="#ecc974"
                    />
                  </g>
                );
              })}

              {/* Luminous Ivory Center Medallion + Live Circular Countdown Progress Ring */}
              <circle
                cx="250"
                cy="250"
                r="116"
                fill="url(#dial-center-ivory)"
                stroke="url(#dial-gold-stroke)"
                strokeWidth="4.2"
              />
              <circle
                cx="250"
                cy="250"
                r="107"
                fill="none"
                stroke="rgba(182, 138, 52, 0.28)"
                strokeWidth="4.5"
              />
              {/* Animated Live Emerald-to-Gold Countdown Progress Ring */}
              <motion.circle
                cx="250"
                cy="250"
                r="107"
                fill="none"
                stroke="#0F5C43"
                strokeWidth="4.8"
                strokeLinecap="round"
                transform="rotate(-90 250 250)"
                initial={false}
                animate={{ pathLength: nextPrayerArcProgress }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ filter: 'drop-shadow(0 0 4px rgba(16,185,129,0.45))' }}
              />
              {/* Subtle Gold Leading Bead on the Live Arc */}
              {(() => {
                const tip = polarToCartesian(250, 250, 107, nextPrayerArcProgress * 360);
                return (
                  <circle
                    cx={tip.x}
                    cy={tip.y}
                    r="4.5"
                    fill="#D4AF37"
                    stroke="#FFF9E6"
                    strokeWidth="1.6"
                  />
                );
              })()}
            </svg>

            {/* Positioned Sector Labels & Colored Sky Icons (Pure automatic display) */}
            {DIAL_SLOTS.map((slot) => {
              const isNext = nextPrayer.key === slot.key;
              const leftPct = (slot.x / 500) * 100;
              const topPct = (slot.y / 500) * 100;
              const timeStr = toArabicDigits(formatPrayerHour(schedule[slot.key], isAr), isAr);
              return (
                <div
                  key={slot.key}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center leading-tight pointer-events-none"
                >
                  <PrayerSkyIllustration id={slot.key} className="w-5 h-5 sm:w-6 sm:h-6 mb-0.5" />
                  <span
                    className={`text-[11px] sm:text-xs font-extrabold whitespace-nowrap ${
                      isNext
                        ? isDark
                          ? 'text-[#fff7df]'
                          : 'text-[#ffffff]'
                        : isDark
                        ? 'text-[#f3ebd7]'
                        : 'text-[#143d2e]'
                    }`}
                  >
                    {ui.prayers6[slot.key]}
                  </span>
                  <span
                    className={`text-[10px] sm:text-[11px] font-bold tabular-nums whitespace-nowrap ${
                      isNext
                        ? isDark
                          ? 'text-[#f8e3a1]'
                          : 'text-[#fef5d8]'
                        : isDark
                        ? 'text-[#cfdfda]'
                        : 'text-[#31594a]'
                    }`}
                  >
                    {timeStr}
                  </span>
                </div>
              );
            })}

            {/* Center Medallion Live Countdown */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[43%] text-center flex flex-col items-center justify-center gap-0.5 px-1">
                <span className="text-[9px] sm:text-[11px] font-bold text-[#2b5848] whitespace-nowrap">
                  — {ui.nextPrayerLabel} —
                </span>
                <span className="font-editorial text-xl sm:text-3xl font-extrabold text-[#113f30] leading-none">
                  {ui.prayers6[nextPrayer.key]}
                </span>
                <span className="text-xs sm:text-base font-extrabold text-[#1a4b3b] tabular-nums">
                  {toArabicDigits(formatPrayerHour(schedule[nextPrayer.key], isAr), isAr)}
                </span>
                <div className="mt-0.5 inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#134234] border border-[#d4af5e]/75 text-[#f8e4a8] text-[9px] sm:text-[11px] font-extrabold tabular-nums">
                  <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="whitespace-nowrap">
                    {ui.remainingLabel}: {formatCountdown(nextPrayer.remainingSeconds, isAr)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Collapsible Details Box (Starts Closed; 1 Open at a Time) */}
          <div
            className={`w-full rounded-2xl border overflow-hidden transition-colors ${
              isDark
                ? 'bg-[#09261E]/90 border-[#C8A24A]/35 text-[#F4ECD8]'
                : 'bg-[#FAF6EC]/95 border-[#C8A24A]/45 text-[#123D2E]'
            }`}
          >
            <div
              className={`divide-y ${
                isDark ? 'divide-[#C8A24A]/18' : 'divide-[#C8A24A]/20'
              }`}
            >
              {/* 1. Six Prayer Times Grid */}
              <div>
                <button
                  type="button"
                  aria-expanded={openSection === 'prayers'}
                  onClick={() =>
                    setOpenSection((prev) => (prev === 'prayers' ? null : 'prayers'))
                  }
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-[13px] font-extrabold cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Clock className="w-4 h-4 text-[#C8A24A] shrink-0" />
                    <span className="truncate">
                      {isAr ? 'مواقيت الصلوات الست' : 'Six Daily Prayer Times'}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold opacity-75 tabular-nums">
                      {ui.prayers6[nextPrayer.key]} ·{' '}
                      {toArabicDigits(formatPrayerHour(schedule[nextPrayer.key], isAr), isAr)}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C8A24A] transition-transform duration-200 ${
                        openSection === 'prayers' ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {openSection === 'prayers' && (
                  <div className="px-3 pb-3 pt-1">
                    <div className="w-full grid grid-cols-2 gap-1.5 sm:gap-2.5">
                      {cardRows.map((row) => {
                        const isNext = nextPrayer.key === row.key;
                        const isPassed = row.key !== 'sunrise' && row.time < nowHours && !isNext;
                        const timeStr = toArabicDigits(formatPrayerHour(row.time, isAr), isAr);

                        return (
                          <div
                            key={row.key}
                            className={`relative rounded-xl border px-2.5 sm:px-3.5 py-2 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-2.5 transition-shadow ${
                              isNext
                                ? 'bg-gradient-to-l from-[#fffaf0] via-[#f6e8c2] to-[#ebd292] border-[#fae8ad] text-[#113d2e] shadow-[0_6px_20px_rgba(232,198,115,0.34)]'
                                : isDark
                                ? 'bg-[#071F18] border-[#C8A24A]/30 text-[#f3ebd7]'
                                : 'bg-white/90 border-[#C8A24A]/35 text-[#143d2e]'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1">
                              <div className="relative shrink-0">
                                <PrayerSkyIllustration id={row.key} className="w-6 h-6 sm:w-7 sm:h-7" />
                                {isPassed && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute -bottom-0.5 -end-1 w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow"
                                  >
                                    <Check className="w-2.5 h-2.5 stroke-[3.2]" />
                                  </span>
                                )}
                              </div>

                              <div className="min-w-0 flex-1 leading-tight">
                                <div className="flex items-baseline gap-1 sm:gap-1.5 flex-nowrap whitespace-nowrap">
                                  <span className="font-editorial text-xs sm:text-base font-extrabold break-words leading-snug">
                                    {ui.prayers6[row.key]}
                                  </span>
                                  <span className="text-xs sm:text-sm font-extrabold tabular-nums shrink-0">
                                    {timeStr}
                                  </span>
                                  {travelMode && (row.key === 'dhuhr' || row.key === 'asr' || row.key === 'isha') && (
                                    <span className="px-1.5 py-0.2 rounded-md bg-[#D4AF37]/25 border border-[#D4AF37]/60 text-[9px] font-extrabold text-[#D4AF37] shrink-0">
                                      {isAr ? 'قصر ٢' : '2 R'}
                                    </span>
                                  )}
                                </div>
                                {isNext && (
                                  <span className="block text-[9px] sm:text-[11px] font-extrabold text-[#2a5c47] leading-tight">
                                    {ui.currentSlotLabel}
                                  </span>
                                )}
                                {isPassed && (
                                  <span
                                    className={`block text-[9px] sm:text-[11px] font-bold leading-tight ${
                                      isDark ? 'text-emerald-300/90' : 'text-emerald-700'
                                    }`}
                                  >
                                    {ui.prayedLabel}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Continuous Morning / Evening Adhkar Audio Bar */}
              <div>
                <button
                  type="button"
                  aria-expanded={openSection === 'adhkar'}
                  onClick={() =>
                    setOpenSection((prev) => (prev === 'adhkar' ? null : 'adhkar'))
                  }
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-[13px] font-extrabold cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Volume2 className="w-4 h-4 text-[#C8A24A] shrink-0" />
                    <span className="truncate">
                      {isAr ? 'أذكار الصباح والمساء الصوتية' : 'Morning & Evening Audio Adhkar'}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold opacity-75">
                      {audioState.activeKind === 'adhkar_bg'
                        ? isAr
                          ? 'قيد التشغيل'
                          : 'Playing'
                        : (prefs.adhkarReciter || 'afasy') === 'jibril'
                        ? isAr
                          ? 'جبريل'
                          : 'Jibril'
                        : (prefs.adhkarReciter || 'afasy') === 'shaarawy'
                        ? isAr
                          ? 'الشعراوي'
                          : 'Al-Shaarawi'
                        : isAr
                        ? 'العفاسي'
                        : 'Al-Afasy'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C8A24A] transition-transform duration-200 ${
                        openSection === 'adhkar' ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {openSection === 'adhkar' && (
                  <div className="px-3.5 pb-3.5 pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {(
                        [
                          {
                            id: 'morning' as const,
                            labelAr: 'أذكار الصباح',
                            labelEn: 'Morning Adhkar',
                            Icon: Sun,
                            recommended: isMorningWindow,
                          },
                          {
                            id: 'evening' as const,
                            labelAr: 'أذكار المساء',
                            labelEn: 'Evening Adhkar',
                            Icon: Sunset,
                            recommended: !isMorningWindow,
                          },
                        ] as const
                      ).map((item) => {
                        const isThisPlaying =
                          activeQuickAdhkar === item.id && audioState.activeKind === 'adhkar_bg';
                        const isThisLoading =
                          activeQuickAdhkar === item.id && audioState.loadingKind === 'adhkar_bg';
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleToggleQuickAdhkar(item.id)}
                            className={`px-2.5 py-1.5 rounded-xl border text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                              isThisPlaying
                                ? 'bg-rose-600 border-rose-400 text-white shadow-sm'
                                : item.recommended
                                ? isDark
                                  ? 'bg-[#D4AF37] border-[#FFF1BE] text-[#09241C] hover:brightness-105'
                                  : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF2DC] hover:brightness-110'
                                : isDark
                                ? 'bg-[#124234] border-[#CFA958]/40 text-[#F6E1A4] hover:bg-[#195443]'
                                : 'bg-[#F3E8CE] border-[#B28A37]/40 text-[#123D2E] hover:bg-[#E9D9B5]'
                            }`}
                          >
                            {isThisLoading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                            ) : isThisPlaying ? (
                              <Square className="w-3 h-3 fill-current shrink-0" />
                            ) : (
                              <item.Icon className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span>
                              {isThisPlaying
                                ? isAr
                                  ? 'إيقاف'
                                  : 'Stop'
                                : isAr
                                ? item.labelAr
                                : item.labelEn}
                            </span>
                            {!isThisPlaying && !isThisLoading && (
                              <Volume2 className="w-3 h-3 opacity-80 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Inline Sheikh Quick Switcher */}
                    <div className="flex items-center gap-1 flex-wrap">
                      {(
                        [
                          { id: 'afasy' as const, ar: 'العفاسي', en: 'Al-Afasy' },
                          { id: 'jibril' as const, ar: 'جبريل', en: 'Jibril' },
                          { id: 'shaarawy' as const, ar: 'الشعراوي', en: 'Al-Shaarawi' },
                        ] as const
                      ).map((rec) => {
                        const selected = (prefs.adhkarReciter || 'afasy') === rec.id;
                        return (
                          <button
                            key={rec.id}
                            type="button"
                            onClick={() => handleSelectQuickReciter(rec.id)}
                            className={`px-2 py-1 rounded-lg border text-[10.5px] font-extrabold transition-colors cursor-pointer ${
                              selected
                                ? isDark
                                  ? 'bg-[#D4AF37]/25 border-[#F3D485]/65 text-[#FFE8A3]'
                                  : 'bg-[#EFE0B9] border-[#B28A37]/60 text-[#0F3D2E]'
                                : isDark
                                ? 'bg-white/5 border-white/12 text-[#CFDCD6] hover:bg-white/10'
                                : 'bg-white/75 border-[#C8A24A]/28 text-[#36594B] hover:bg-white'
                            }`}
                          >
                            {isAr ? rec.ar : rec.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Travel Mode (Qasr & Jam') */}
              <div>
                <button
                  type="button"
                  aria-expanded={openSection === 'travel'}
                  onClick={() =>
                    setOpenSection((prev) => (prev === 'travel' ? null : 'travel'))
                  }
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-[13px] font-extrabold cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Plane className="w-4 h-4 text-[#C8A24A] shrink-0" />
                    <span className="truncate">
                      {isAr ? 'وضع السفر (القصر والجمع)' : 'Travel Mode (Qasr & Jam’)'}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[11px] font-bold ${
                        travelMode ? 'text-[#D4AF37]' : 'opacity-75'
                      }`}
                    >
                      {travelMode
                        ? isAr
                          ? 'مفعّل'
                          : 'Active'
                        : isAr
                        ? 'متوقف'
                        : 'Off'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C8A24A] transition-transform duration-200 ${
                        openSection === 'travel' ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {openSection === 'travel' && (
                  <div className="px-3.5 pb-3.5 pt-1 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[11px] opacity-85 font-semibold leading-snug">
                        {isAr
                          ? 'تُقصر الرباعية ركعتين، ويجوز الجمع بين (الظهر والعصر) وبين (المغرب والعشاء)'
                          : 'Shorten 4-rakaat prayers to 2; combining Dhuhr+Asr & Maghrib+Isha is permitted'}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleTravelMode(!travelMode)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold shrink-0 cursor-pointer ${
                          travelMode
                            ? isDark
                              ? 'border-[#D4AF37]/40 bg-white/5 text-[#f6dfa2] hover:bg-white/10'
                              : 'border-[#a88233]/40 bg-white/80 text-[#0F3D2E] hover:bg-white'
                            : 'bg-[#D4AF37] border-[#FFF0BF] text-[#09231B]'
                        }`}
                      >
                        {travelMode
                          ? isAr
                            ? 'إنهاء السفر'
                            : 'End'
                          : isAr
                          ? 'تفعيل السفر'
                          : 'Enable'}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-extrabold">
                      {[
                        { ar: 'الفجر: ٢', en: 'Fajr: 2', qasr: false },
                        { ar: 'الظهر: ٢ قصراً', en: 'Dhuhr: 2 (Qasr)', qasr: true },
                        { ar: 'العصر: ٢ قصراً', en: 'Asr: 2 (Qasr)', qasr: true },
                        { ar: 'المغرب: ٣', en: 'Maghrib: 3', qasr: false },
                        { ar: 'العشاء: ٢ قصراً', en: 'Isha: 2 (Qasr)', qasr: true },
                      ].map((r) => (
                        <span
                          key={r.en}
                          className={`px-2 py-0.5 rounded-full border ${
                            r.qasr
                              ? isDark
                                ? 'bg-[#D4AF37]/20 border-[#D4AF37]/55 text-[#FCE7A2]'
                                : 'bg-[#EFE0B9] border-[#B88C32]/55 text-[#0F3D2E]'
                              : isDark
                              ? 'bg-white/5 border-white/15 text-[#d7e2dc]'
                              : 'bg-white/80 border-[#C8A24A]/30 text-[#294B3E]'
                          }`}
                        >
                          {isAr ? r.ar : r.en}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          try {
                            sessionStorage.setItem('zahed_initial_adhkar_tab', 'travel');
                          } catch {
                            // ignore
                          }
                          navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
                        }}
                        className={`flex-1 py-1.5 px-2.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          isDark
                            ? 'bg-[#D4AF37] border-[#FFF0BF] text-[#09231B] hover:brightness-105'
                            : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF3DF] hover:brightness-110'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{isAr ? 'أذكار السفر' : 'Travel Adhkar'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'qibla' })}
                        className={`flex-1 py-1.5 px-2.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          isDark
                            ? 'bg-[#0E362A] border-[#D4AF37]/45 text-[#F6E1A4] hover:bg-[#154A3A]'
                            : 'bg-[#EFE5CC] border-[#C8A24A]/55 text-[#0F3D2E] hover:bg-[#E4D5B2]'
                        }`}
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>{isAr ? 'القبلة الحية' : 'Live Qibla'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
