import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  LocateFixed,
  MapPin,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import { useLiveCompass } from '../../hooks/useLiveCompass';
import {
  calculateQiblaBearing,
  calculateSunAzimuth,
  detectUserLocationSmart,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  savePrayerLocation,
  type SavedPrayerLocation,
} from '../../lib/prayerTimesService';
import {
  playQiblaAlignedChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';

function toArabicDigits(input: string, isAr: boolean): string {
  if (!isAr) return input;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return input.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

function normalizeAngle(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestDelta(a: number, b: number): number {
  return ((a - b + 540) % 360) - 180;
}

export const QiblaCompassWorkspace: React.FC = () => {
  const { locale, theme } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  // ONLY two real scientific modes: Magnetic Earth Sensor OR Live Solar Azimuth (NO fake manual mode!)
  const [mode, setMode] = useState<'sensor' | 'sun'>('sensor');
  const [gpsBusy, setGpsBusy] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());

  const alignedChimePlayedRef = useRef(false);
  const liveCompass = useLiveCompass(mode === 'sensor');

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    const onLocChanged = () => setLoc(loadSavedPrayerLocation());
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
    };
  }, []);

  const ctx = useMemo(() => resolveActivePrayerContext(loc, now), [loc, now]);
  const qibla = useMemo(() => calculateQiblaBearing(ctx.lat, ctx.lng), [ctx.lat, ctx.lng]);
  const sunInfo = useMemo(
    () => calculateSunAzimuth(now, ctx.lat, ctx.lng),
    [now, ctx.lat, ctx.lng]
  );

  // Real physical heading: live magnetometer when available, or live sun azimuth in Sun mode
  const effectiveHeading = useMemo(() => {
    if (mode === 'sun') {
      return sunInfo.azimuthDeg;
    }
    if (liveCompass.heading !== null) {
      return liveCompass.heading;
    }
    // When sensor hasn't emitted yet (e.g. desktop without magnetometer), keep North up (0°)
    // so the golden Kaaba arrow shows the exact true-north Qibla bearing accurately.
    return 0;
  }, [mode, liveCompass.heading, sunInfo.azimuthDeg]);

  const qiblaPointerDeg = normalizeAngle(qibla.bearingDeg - effectiveHeading);
  const angularError = Math.abs(shortestDelta(effectiveHeading, qibla.bearingDeg));
  const hasLiveSensor = mode === 'sensor' && liveCompass.heading !== null;
  const isAligned = mode === 'sun' ? true : hasLiveSensor ? angularError <= 7 : false;

  useEffect(() => {
    if (isAligned && !alignedChimePlayedRef.current) {
      alignedChimePlayedRef.current = true;
      playQiblaAlignedChime();
      triggerGentleVibration(true, 25);
    } else if (!isAligned) {
      alignedChimePlayedRef.current = false;
    }
  }, [isAligned]);

  const handleQuickGps = async () => {
    setGpsBusy(true);
    try {
      const res = await detectUserLocationSmart(loc);
      setLoc(res.location);
      savePrayerLocation(res.location);
    } finally {
      setGpsBusy(false);
    }
  };

  const handleRecalibrate = async () => {
    unlockAudioContext();
    if (mode === 'sensor') {
      const st = await liveCompass.requestCompassPermission();
      if (st === 'iframe_blocked' || st === 'unsupported' || st === 'denied') {
        // Automatically switch to astronomical Sun mode if browser/device blocks magnetometer
        setMode('sun');
        setNow(new Date());
      }
    } else {
      setNow(new Date());
    }
  };

  const dialRotation = -effectiveHeading;
  const bearingDisplay = toArabicDigits(`${qibla.bearingDeg}°`, isAr);
  const distanceDisplay = toArabicDigits(qibla.distanceKm.toLocaleString('en-US'), isAr);

  const magneticLabel = isAr ? 'البوصلة المغناطيسية' : ui.sensorModeLabel;
  const sunGuidanceAr =
    'وجّه أعلى الهاتف نحو قرص الشمس مباشرةً؛ فيشير سهم الكعبة الذهبي بدقة إلى اتجاه القبلة.';
  const sunGuidanceEn =
    'Point the top of your device directly toward the real sun; the golden Kaaba arrow points straight to Qibla.';

  const statusText =
    mode === 'sun'
      ? isAr
        ? 'توجيه فلكي بالشمس · دقيق'
        : 'Astronomical Sun Alignment'
      : hasLiveSensor
      ? isAligned
        ? `${ui.accurateDirectionLabel} · ${ui.calibratedLabel}`
        : isAr
        ? 'أدِر الهاتف أفقياً نحو سهم الكعبة'
        : 'Rotate device flat toward the Kaaba arrow'
      : isAr
      ? `اتجاه الكعبة ${bearingDisplay} من الشمال الحقيقي`
      : `Kaaba is ${bearingDisplay} from True North`;

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="qibla"
        title={ui.qiblaTitle}
        subtitlePill={ui.qiblaSubtitle}
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="max-w-md sm:max-w-xl mx-auto w-full flex flex-col items-center gap-2 sm:gap-3">
          {/* Split Two-Tone Location & Bearing Pill matching القبله.jpg (ALWAYS side-by-side) */}
          <div className="w-full rounded-full border border-[#cfa958]/60 overflow-hidden grid grid-cols-2 shadow-md">
            {/* Start half: Warm Ivory Location */}
            <div className="bg-gradient-to-l from-[#fffdf6] to-[#f4e8cd] text-[#113d2e] px-2.5 sm:px-3.5 py-1.5 flex items-center justify-between gap-1.5 min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-[#144333] shrink-0" />
                <div className="min-w-0 leading-tight">
                  <div className="text-[9px] sm:text-[10px] font-bold text-[#355c4d] truncate">
                    {ui.yourLocationLabel}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="text-[11px] sm:text-xs font-extrabold truncate hover:underline cursor-pointer block max-w-full"
                  >
                    {isAr ? ctx.cityLabelAr : ctx.cityLabelEn}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleQuickGps()}
                disabled={gpsBusy}
                aria-label={ui.detectGpsBtn}
                title={ui.detectGpsBtn}
                className="w-6 h-6 rounded-full bg-[#164a38] text-[#f8e4a8] flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
              >
                <LocateFixed className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* End half: Deep Emerald Bearing */}
            <div className="bg-[#0b3126] text-[#f6dfa2] px-2.5 sm:px-3.5 py-1.5 flex items-center justify-between gap-1.5 min-w-0">
              <div className="min-w-0 leading-tight">
                <div className="text-[9px] sm:text-[10px] font-bold text-[#cfe0d9] truncate">
                  {ui.qiblaLabel}
                </div>
                <div className="text-[11px] sm:text-xs font-extrabold truncate tabular-nums">
                  {bearingDisplay} {isAr ? qibla.directionAr : qibla.directionEn}
                </div>
              </div>
              <Compass className="w-4 h-4 text-[#f0cf80] shrink-0" />
            </div>
          </div>

          {/* ONLY 2 Scientific Mode Buttons: Earth Magnetometer OR Live Sun Position */}
          <div className="inline-flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setMode('sensor')}
              className={`px-3 py-1 rounded-full border text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                mode === 'sensor'
                  ? isDark
                    ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#0a2d23]/85 border-[#cfa958]/35 text-[#e7dec6] hover:border-[#f0cf80]/70'
                  : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#143d2e]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{magneticLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('sun');
                setNow(new Date());
              }}
              className={`px-3 py-1 rounded-full border text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                mode === 'sun'
                  ? isDark
                    ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#0a2d23]/85 border-[#cfa958]/35 text-[#e7dec6] hover:border-[#f0cf80]/70'
                  : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#143d2e]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>{ui.sunModeLabel}</span>
            </button>
          </div>

          {/* Compact 16-Point Metallic Gold Qibla Compass Rose (fits in 1 mobile screen!) */}
          <div className="relative w-full max-w-[238px] sm:max-w-[310px] aspect-square mx-auto select-none">
            <svg viewBox="0 0 420 420" className="w-full h-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]">
              <defs>
                <radialGradient id="qibla-face-dark" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#1c5c48" />
                  <stop offset="68%" stopColor="#0d352a" />
                  <stop offset="100%" stopColor="#071e17" />
                </radialGradient>
                <radialGradient id="qibla-face-light" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#fffdf6" />
                  <stop offset="70%" stopColor="#f1e5ca" />
                  <stop offset="100%" stopColor="#dfcea7" />
                </radialGradient>
                <linearGradient id="qibla-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fae7ac" />
                  <stop offset="50%" stopColor="#c99b3f" />
                  <stop offset="100%" stopColor="#f2d282" />
                </linearGradient>
                <radialGradient id="qibla-center-gold" cx="50%" cy="42%" r="55%">
                  <stop offset="0%" stopColor="#fff9e6" />
                  <stop offset="70%" stopColor="#eed28c" />
                  <stop offset="100%" stopColor="#c49539" />
                </radialGradient>
              </defs>

              {/* Outer Bezel */}
              <circle
                cx="210"
                cy="210"
                r="202"
                fill={isDark ? 'url(#qibla-face-dark)' : 'url(#qibla-face-light)'}
                stroke="url(#qibla-gold-rim)"
                strokeWidth="5.5"
              />
              <circle
                cx="210"
                cy="210"
                r="188"
                fill="none"
                stroke={isDark ? 'rgba(232,198,115,0.48)' : 'rgba(148,108,35,0.4)'}
                strokeWidth="1.3"
              />

              {/* Rotating Compass Rose driven ONLY by real magnetometer or real Sun azimuth */}
              <g
                transform={`rotate(${dialRotation.toFixed(2)} 210 210)`}
                style={{ transition: 'transform 220ms ease-out' }}
              >
                {Array.from({ length: 72 }).map((_, i) => {
                  const deg = i * 5;
                  const major = deg % 30 === 0;
                  const r1 = major ? 172 : 180;
                  const r2 = 187;
                  const rad = ((deg - 90) * Math.PI) / 180;
                  return (
                    <line
                      key={deg}
                      x1={210 + r1 * Math.cos(rad)}
                      y1={210 + r1 * Math.sin(rad)}
                      x2={210 + r2 * Math.cos(rad)}
                      y2={210 + r2 * Math.sin(rad)}
                      stroke={major ? '#e8c673' : isDark ? 'rgba(232,198,115,0.4)' : 'rgba(130,96,30,0.4)'}
                      strokeWidth={major ? '2.2' : '1'}
                    />
                  );
                })}

                {/* 16-Point Decorative Star */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <polygon
                    key={i}
                    points="210,72 221,210 210,348 199,210"
                    fill={i % 2 === 0 ? 'rgba(232,198,115,0.26)' : 'rgba(232,198,115,0.1)'}
                    stroke="rgba(232,198,115,0.4)"
                    strokeWidth="0.85"
                    transform={`rotate(${i * 22.5} 210 210)`}
                  />
                ))}

                {/* Cardinal Labels */}
                <text x="210" y="54" textAnchor="middle" fill="#f7de93" fontSize="16" fontWeight="800">
                  {ui.cardinals.N}
                </text>
                <text
                  x="362"
                  y="216"
                  textAnchor="middle"
                  fill={isDark ? '#f0e6cc' : '#164a38'}
                  fontSize="15"
                  fontWeight="800"
                >
                  {ui.cardinals.E}
                </text>
                <text
                  x="210"
                  y="378"
                  textAnchor="middle"
                  fill={isDark ? '#f0e6cc' : '#164a38'}
                  fontSize="15"
                  fontWeight="800"
                >
                  {ui.cardinals.S}
                </text>
                <text
                  x="58"
                  y="216"
                  textAnchor="middle"
                  fill={isDark ? '#f0e6cc' : '#164a38'}
                  fontSize="15"
                  fontWeight="800"
                >
                  {ui.cardinals.W}
                </text>

                {/* Live Sun Disc Marker in Sun Mode */}
                {mode === 'sun' && (
                  <g transform={`rotate(${sunInfo.azimuthDeg} 210 210)`}>
                    <circle cx="210" cy="40" r="11" fill="#fbbf24" stroke="#fff7d6" strokeWidth="2.2" />
                  </g>
                )}
              </g>

              {/* Qibla Gold Arrow + Illustrated Holy Kaaba Cube */}
              <g
                transform={`rotate(${qiblaPointerDeg.toFixed(2)} 210 210)`}
                style={{ transition: 'transform 220ms ease-out' }}
              >
                <polygon
                  points="210,32 226,144 210,128 194,144"
                  fill="url(#qibla-gold-rim)"
                  stroke="#fff5d1"
                  strokeWidth="1.2"
                />
                <g transform="translate(194, 44)">
                  <rect
                    x="2"
                    y="2"
                    width="28"
                    height="28"
                    rx="4"
                    fill="#141414"
                    stroke="#f3d485"
                    strokeWidth="2.2"
                  />
                  <rect x="3" y="9" width="26" height="4.5" fill="#e8c266" />
                  <rect x="13" y="16" width="6" height="12" rx="1" fill="#d9ad4c" />
                </g>
              </g>

              {/* Center Gold Medallion */}
              <circle
                cx="210"
                cy="210"
                r="62"
                fill="url(#qibla-center-gold)"
                stroke="#fff6d6"
                strokeWidth="3"
              />
              <circle
                cx="210"
                cy="210"
                r="54"
                fill="none"
                stroke="rgba(16, 61, 46, 0.35)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="210" y="208" textAnchor="middle" fill="#0d3125" fontSize="29" fontWeight="900">
                {bearingDisplay}
              </text>
              <text x="210" y="228" textAnchor="middle" fill="#194a39" fontSize="11" fontWeight="800">
                {ui.towardKaabaLabel}
              </text>
            </svg>
          </div>

          {/* Compact Live Alignment Status Pill */}
          <div
            className={`px-3 py-1 rounded-full border text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors ${
              isAligned
                ? 'bg-emerald-600/95 border-emerald-300 text-white'
                : isDark
                ? 'bg-[#0b3126]/90 border-[#cfa958]/45 text-[#f0cf80]'
                : 'bg-[#fcf8ee] border-[#a88233]/45 text-[#144333]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{statusText}</span>
          </div>

          {/* Compact Bottom Luminous Ivory Distance & Recalibrate Card matching القبله.jpg */}
          <div
            className={`w-full rounded-2xl border-2 px-4 py-2.5 sm:py-3.5 text-center space-y-1.5 shadow-lg ${
              isDark
                ? 'bg-gradient-to-b from-[#fffdf6] to-[#efe2c2] border-[#dfb967] text-[#113d2e]'
                : 'bg-gradient-to-b from-[#ffffff] to-[#f4ead1] border-[#b48931] text-[#113d2e]'
            }`}
          >
            <div className="font-editorial text-base sm:text-xl font-extrabold text-[#10382a] tabular-nums">
              {ui.distanceToKaabaLabel}: {distanceDisplay} {ui.kmUnit}
            </div>
            <p className="text-[11px] sm:text-xs text-[#355a4c] leading-snug">
              {mode === 'sun' ? (isAr ? sunGuidanceAr : sunGuidanceEn) : ui.compassTip}
            </p>
            <button
              type="button"
              onClick={() => void handleRecalibrate()}
              className="mt-0.5 px-5 py-1.5 rounded-full bg-gradient-to-b from-[#eed186] to-[#be9238] border border-[#9d721f] text-[#0e3024] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow hover:brightness-105 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{ui.recalibrateBtn}</span>
            </button>
          </div>
        </div>
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
