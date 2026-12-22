import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Check, Clock, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import {
  calculatePrayerTimesOffline,
  formatPrayerHour,
  getDatePartsInOffset,
  getNextPrayerCountdown,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  type SavedPrayerLocation,
} from '../../lib/prayerTimesService';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';

type PrayerKey6 = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

function toArabicDigits(input: string, isAr: boolean): string {
  if (!isAr) return input;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return input.replace(/\d/g, (d) => map[Number(d)] ?? d);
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

const MosqueBarIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 3C9.6 5.4 7.8 7.5 7.5 11H16.5C16.2 7.5 14.4 5.4 12 3Z" />
    <path d="M4 9.5L4.8 7L5.6 9.5V20H4V9.5Z" />
    <path d="M18.4 9.5L19.2 7L20 9.5V20H18.4V9.5Z" />
    <path d="M6.8 12H17.2V20H14V16.2C14 15 13.1 14 12 14C10.9 14 10 15 10 16.2V20H6.8V12Z" />
  </svg>
);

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
  const { locale, theme } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [now, setNow] = useState<Date>(() => new Date());
  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    const onLocChanged = () => setLoc(loadSavedPrayerLocation());
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
    };
  }, []);

  const ctx = useMemo(() => resolveActivePrayerContext(loc, now), [loc, now]);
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

  const currentClockFormatted = useMemo(
    () => toArabicDigits(formatPrayerHour(nowHours, isAr), isAr),
    [nowHours, isAr]
  );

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

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="prayerTimes"
        title={ui.prayerTimesTitle}
        subtitlePill={
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
            <Calendar className="w-3 h-3 shrink-0 opacity-85" />
            <span>{dateBanner}</span>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#154839] border-[#cfa958]/45 text-[#f6dfa2] hover:bg-[#1e5c4a]'
                  : 'bg-[#efe4cc] border-[#a88233]/40 text-[#143d2e] hover:bg-[#e5d5b4]'
              }`}
            >
              <MapPin className="w-2.5 h-2.5 shrink-0" />
              <span>{isAr ? ctx.cityLabelAr : ctx.cityLabelEn}</span>
            </button>
          </span>
        }
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="flex flex-col items-center gap-2 sm:gap-3 max-w-md sm:max-w-2xl mx-auto w-full">
          {/* Compact 6-Segment Islamic Radial Prayer Dial (fits cleanly in 1 mobile viewport) */}
          <div className="relative w-full max-w-[272px] sm:max-w-[355px] aspect-square mx-auto select-none">
            <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.42)]">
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

              {/* Luminous Ivory Center Medallion */}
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
                stroke="rgba(182, 138, 52, 0.55)"
                strokeWidth="1.3"
                strokeDasharray="5 3"
              />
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
          </div>

          {/* Compact Ornamental Horizontal Status Bar: Next Prayer | Gold Star | Current Time */}
          <div
            className={`w-full rounded-xl border px-3 py-1.5 sm:py-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2 ${
              isDark
                ? 'bg-gradient-to-r from-[#0a2c22]/95 via-[#103d30]/95 to-[#0a2c22]/95 border-[#dfb967]/50'
                : 'bg-gradient-to-r from-[#faf3e2] via-[#fffdf7] to-[#faf3e2] border-[#a88233]/48'
            }`}
          >
            <div className="flex items-center justify-start gap-2 min-w-0">
              <MosqueBarIcon
                className={`w-5 h-5 shrink-0 ${isDark ? 'text-[#f3d485]' : 'text-[#144333]'}`}
              />
              <div className="text-start leading-tight min-w-0">
                <div className="text-[10px] font-bold opacity-75 whitespace-nowrap">
                  {ui.nextPrayerLabel}
                </div>
                <div
                  className={`font-editorial text-sm sm:text-base font-extrabold truncate ${
                    isDark ? 'text-[#f8e4a8]' : 'text-[#123d2e]'
                  }`}
                >
                  {ui.prayers6[nextPrayer.key]}
                </div>
              </div>
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className={`w-6 h-6 shrink-0 ${isDark ? 'text-[#ebd084]' : 'text-[#9d7220]'}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="8" y="8" width="20" height="20" />
              <rect x="8" y="8" width="20" height="20" transform="rotate(45 18 18)" />
              <circle cx="18" cy="18" r="4" fill="currentColor" />
            </svg>

            <div className="flex items-center justify-end gap-2 min-w-0">
              <div className="text-end leading-tight min-w-0">
                <div className="text-[10px] font-bold opacity-75 whitespace-nowrap">
                  {ui.currentTimeLabel}
                </div>
                <div
                  className={`text-sm sm:text-base font-extrabold tabular-nums whitespace-nowrap ${
                    isDark ? 'text-[#f8e4a8]' : 'text-[#123d2e]'
                  }`}
                >
                  {currentClockFormatted}
                </div>
              </div>
              <Clock
                className={`w-5 h-5 shrink-0 ${isDark ? 'text-[#f3d485]' : 'text-[#144333]'}`}
              />
            </div>
          </div>

          {/* Exact 2-Column × 3-Row Compact Prayer Cards ALWAYS Side-by-Side (EVEN ON MOBILE!) */}
          <div className="w-full grid grid-cols-2 gap-1.5 sm:gap-2.5">
            {cardRows.map((row) => {
              const isNext = nextPrayer.key === row.key;
              // Automatic status strictly from live clock (NO manual clicking/checking)
              const isPassed = row.key !== 'sunrise' && row.time < nowHours && !isNext;
              const timeStr = toArabicDigits(formatPrayerHour(row.time, isAr), isAr);

              return (
                <div
                  key={row.key}
                  className={`relative rounded-xl border px-2.5 sm:px-3.5 py-2 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-2.5 ${
                    isNext
                      ? 'bg-gradient-to-l from-[#fffaf0] via-[#f6e8c2] to-[#ebd292] border-[#fae8ad] text-[#113d2e] shadow-[0_4px_16px_rgba(232,198,115,0.3)]'
                      : isDark
                      ? 'bg-[#0b3126]/92 border-[#cfa958]/38 text-[#f3ebd7]'
                      : 'bg-[#fcf8ee]/96 border-[#a88233]/38 text-[#143d2e]'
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
                        <span className="font-editorial text-xs sm:text-base font-extrabold truncate">
                          {ui.prayers6[row.key]}
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold tabular-nums shrink-0">
                          {timeStr}
                        </span>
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
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
