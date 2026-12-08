/**
 * 100% Offline High-Precision Astronomical Prayer Times & Qibla Bearing Engine
 * ----------------------------------------------------------------------------
 * - Uses 2-pass iterative USNO/PrayTimes solar position calculations (pinpoint minute accuracy).
 * - Automatically computes real IANA timezone UTC offsets including Daylight Saving Time (DST),
 *   fixing Egypt Summer Time (UTC+3) vs Winter Time (UTC+2) and worldwide DST shifts.
 * - Supports standard calculation authorities (Egyptian Survey, Umm al-Qura, MWL, ISNA)
 *   and Asr Jurisprudence schools (Jumhur/Shafi'i shadow=1 vs Hanafi shadow=2).
 * - Computes exact Great-Circle Qibla bearing & Haversine distance to the Holy Kaaba.
 */

export type CalcMethodId = 'egypt' | 'umm_al_qura' | 'mwl' | 'isna';
export type AsrSchoolId = 'standard' | 'hanafi';

export interface CityPreset {
  id: string;
  nameAr: string;
  nameEn: string;
  lat: number;
  lng: number;
  tzOffset: number; // Fallback standard UTC offset if Intl is unavailable
  ianaTz: string;   // Exact IANA timezone for automatic DST accuracy
  method: CalcMethodId;
}

export const PRAYER_CITIES: CityPreset[] = [
  { id: 'cairo', nameAr: 'القاهرة — مصر', nameEn: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357, tzOffset: 2, ianaTz: 'Africa/Cairo', method: 'egypt' },
  { id: 'giza', nameAr: 'الجيزة — مصر', nameEn: 'Giza, Egypt', lat: 30.0131, lng: 31.2089, tzOffset: 2, ianaTz: 'Africa/Cairo', method: 'egypt' },
  { id: 'alexandria', nameAr: 'الإسكندرية — مصر', nameEn: 'Alexandria, Egypt', lat: 31.2001, lng: 29.9187, tzOffset: 2, ianaTz: 'Africa/Cairo', method: 'egypt' },
  { id: 'mansoura', nameAr: 'المنصورة — مصر', nameEn: 'Mansoura, Egypt', lat: 31.0409, lng: 31.3785, tzOffset: 2, ianaTz: 'Africa/Cairo', method: 'egypt' },
  { id: 'tanta', nameAr: 'طنطا — مصر', nameEn: 'Tanta, Egypt', lat: 30.7865, lng: 31.0004, tzOffset: 2, ianaTz: 'Africa/Cairo', method: 'egypt' },
  { id: 'assiut', nameAr: 'أسيوط — مصر', nameEn: 'Assiut, Egypt', lat: 27.1809, lng: 31.1837, tzOffset: 2, ianaTz: 'Africa/Cairo', method: 'egypt' },
  { id: 'aswan', nameAr: 'أسوان — مصر', nameEn: 'Aswan, Egypt', lat: 24.0889, lng: 32.8998, tzOffset: 2, ianaTz: 'Africa/Cairo', method: 'egypt' },
  { id: 'makkah', nameAr: 'مكة المكرمة — السعودية', nameEn: 'Makkah, KSA', lat: 21.4225, lng: 39.8262, tzOffset: 3, ianaTz: 'Asia/Riyadh', method: 'umm_al_qura' },
  { id: 'madinah', nameAr: 'المدينة المنورة — السعودية', nameEn: 'Madinah, KSA', lat: 24.4672, lng: 39.6111, tzOffset: 3, ianaTz: 'Asia/Riyadh', method: 'umm_al_qura' },
  { id: 'riyadh', nameAr: 'الرياض — السعودية', nameEn: 'Riyadh, KSA', lat: 24.7136, lng: 46.6753, tzOffset: 3, ianaTz: 'Asia/Riyadh', method: 'umm_al_qura' },
  { id: 'jeddah', nameAr: 'جدة — السعودية', nameEn: 'Jeddah, KSA', lat: 21.5433, lng: 39.1728, tzOffset: 3, ianaTz: 'Asia/Riyadh', method: 'umm_al_qura' },
  { id: 'dubai', nameAr: 'دبي — الإمارات', nameEn: 'Dubai, UAE', lat: 25.2048, lng: 55.2708, tzOffset: 4, ianaTz: 'Asia/Dubai', method: 'umm_al_qura' },
  { id: 'doha', nameAr: 'الدوحة — قطر', nameEn: 'Doha, Qatar', lat: 25.2854, lng: 51.531, tzOffset: 3, ianaTz: 'Asia/Qatar', method: 'umm_al_qura' },
  { id: 'kuwait', nameAr: 'الكويت', nameEn: 'Kuwait City', lat: 29.3759, lng: 47.9774, tzOffset: 3, ianaTz: 'Asia/Kuwait', method: 'umm_al_qura' },
  { id: 'amman', nameAr: 'عمّان — الأردن', nameEn: 'Amman, Jordan', lat: 31.9454, lng: 35.9284, tzOffset: 3, ianaTz: 'Asia/Amman', method: 'egypt' },
  { id: 'jerusalem', nameAr: 'القدس الشريف — فلسطين', nameEn: 'Jerusalem, Palestine', lat: 31.7683, lng: 35.2137, tzOffset: 2, ianaTz: 'Asia/Jerusalem', method: 'egypt' },
  { id: 'damascus', nameAr: 'دمشق — سوريا', nameEn: 'Damascus, Syria', lat: 33.5138, lng: 36.2765, tzOffset: 3, ianaTz: 'Asia/Damascus', method: 'egypt' },
  { id: 'baghdad', nameAr: 'بغداد — العراق', nameEn: 'Baghdad, Iraq', lat: 33.3152, lng: 44.3661, tzOffset: 3, ianaTz: 'Asia/Baghdad', method: 'egypt' },
  { id: 'casablanca', nameAr: 'الدار البيضاء — المغرب', nameEn: 'Casablanca, Morocco', lat: 33.5731, lng: -7.5898, tzOffset: 1, ianaTz: 'Africa/Casablanca', method: 'mwl' },
  { id: 'tunis', nameAr: 'تونس العاصمة', nameEn: 'Tunis, Tunisia', lat: 36.8065, lng: 10.1815, tzOffset: 1, ianaTz: 'Africa/Tunis', method: 'mwl' },
  { id: 'algiers', nameAr: 'الجزائر العاصمة', nameEn: 'Algiers, Algeria', lat: 36.7538, lng: 3.0588, tzOffset: 1, ianaTz: 'Africa/Algiers', method: 'mwl' },
  { id: 'istanbul', nameAr: 'إسطنبول — تركيا', nameEn: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, tzOffset: 3, ianaTz: 'Europe/Istanbul', method: 'mwl' },
  { id: 'london', nameAr: 'لندن — المملكة المتحدة', nameEn: 'London, UK', lat: 51.5072, lng: -0.1276, tzOffset: 0, ianaTz: 'Europe/London', method: 'mwl' },
  { id: 'paris', nameAr: 'باريس — فرنسا', nameEn: 'Paris, France', lat: 48.8566, lng: 2.3522, tzOffset: 1, ianaTz: 'Europe/Paris', method: 'mwl' },
  { id: 'newyork', nameAr: 'نيويورك — أمريكا', nameEn: 'New York, USA', lat: 40.7128, lng: -74.006, tzOffset: -5, ianaTz: 'America/New_York', method: 'isna' },
];

export const CALC_METHODS: Array<{ id: CalcMethodId; ar: string; en: string }> = [
  { id: 'egypt', ar: 'الهيئة المصرية العامة للمساحة', en: 'Egyptian General Authority of Survey' },
  { id: 'umm_al_qura', ar: 'تقويم أم القرى (مكة المكرمة)', en: 'Umm al-Qura (Makkah)' },
  { id: 'mwl', ar: 'رابطة العالم الإسلامي', en: 'Muslim World League (MWL)' },
  { id: 'isna', ar: 'الجمعية الإسلامية لأمريكا الشمالية (ISNA)', en: 'ISNA (North America)' },
];

export interface SavedPrayerLocation {
  cityId: string;
  customGps: { lat: number; lng: number; tz: number } | null;
  methodOverride: CalcMethodId | 'auto';
  asrSchool: AsrSchoolId;
}

const LOCATION_STORAGE_KEY = 'zahed_prayer_location_v2';
const LEGACY_CITY_KEY = 'zahed_prayer_city_v1';

export function loadSavedPrayerLocation(): SavedPrayerLocation {
  try {
    const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedPrayerLocation>;
      return {
        cityId: parsed.cityId || 'cairo',
        customGps: parsed.customGps || null,
        methodOverride: parsed.methodOverride || 'auto',
        asrSchool: parsed.asrSchool || 'standard',
      };
    }
    const legacyCity = localStorage.getItem(LEGACY_CITY_KEY);
    if (legacyCity) {
      return { cityId: legacyCity, customGps: null, methodOverride: 'auto', asrSchool: 'standard' };
    }
  } catch {
    // ignore
  }
  return { cityId: 'cairo', customGps: null, methodOverride: 'auto', asrSchool: 'standard' };
}

export function savePrayerLocation(loc: SavedPrayerLocation): void {
  try {
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(loc));
    localStorage.setItem(LEGACY_CITY_KEY, loc.cityId);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:prayer-location-changed', { detail: loc }));
    }
  } catch {
    // ignore
  }
}

export interface DailyPrayerSchedule {
  fajr: number; // hours in 0..24 local city time
  sunrise: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
}

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

function fixAngle(a: number): number {
  const res = a - 360 * Math.floor(a / 360);
  return res < 0 ? res + 360 : res;
}

function fixHour(h: number): number {
  const res = h - 24 * Math.floor(h / 24);
  return res < 0 ? res + 24 : res;
}

/**
 * Dynamically computes the exact UTC offset (in hours) for an IANA timezone on a given date,
 * accurately capturing Daylight Saving Time (e.g., Egypt UTC+3 summer vs UTC+2 winter).
 */
export function getDynamicTzOffsetHours(date: Date, ianaTz: string, fallbackOffset: number): number {
  try {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone: ianaTz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    });
    const parts = dtf.formatToParts(date);
    const get = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);
    const asUtc = Date.UTC(
      get('year'),
      get('month') - 1,
      get('day'),
      get('hour'),
      get('minute'),
      get('second')
    );
    const diffHours = (asUtc - date.getTime()) / (1000 * 60 * 60);
    // Round to nearest 15 minutes (0.25h) to avoid sub-second drift
    const rounded = Math.round(diffHours * 4) / 4;
    if (Number.isFinite(rounded) && Math.abs(rounded) <= 14) {
      return rounded;
    }
  } catch {
    // fallback if environment lacks full ICU timezone data
  }
  return fallbackOffset;
}

/**
 * Returns the exact local date (Y, M, D) and fractional hours (0..24) in the target UTC offset.
 */
export function getDatePartsInOffset(
  now: Date,
  tzOffsetHours: number
): { year: number; month: number; day: number; hoursFloat: number } {
  const shiftedMs = now.getTime() + tzOffsetHours * 3600 * 1000;
  const shifted = new Date(shiftedMs);
  const hoursFloat =
    shifted.getUTCHours() + shifted.getUTCMinutes() / 60 + shifted.getUTCSeconds() / 3600;
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hoursFloat,
  };
}

function julianDate(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
}

function sunPosition(jd: number): { decl: number; eqt: number } {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * Math.sin(g * D2R) + 0.02 * Math.sin(2 * g * D2R));
  const e = 23.439 - 0.00000036 * D;
  const RA = (Math.atan2(Math.cos(e * D2R) * Math.sin(L * D2R), Math.cos(L * D2R)) * R2D) / 15;
  const decl = Math.asin(Math.sin(e * D2R) * Math.sin(L * D2R)) * R2D;
  let eqt = q / 15 - fixHour(RA);
  // Normalize Equation of Time cleanly into [-12, +12] hours (prevents March equinox wrap glitch)
  if (eqt > 12) eqt -= 24;
  if (eqt < -12) eqt += 24;
  return { decl, eqt };
}

function midDay(jdBase: number, dayFraction: number): number {
  const { eqt } = sunPosition(jdBase + dayFraction);
  return fixHour(12 - eqt);
}

function sunAngleTime(
  jdBase: number,
  lat: number,
  altitudeDeg: number,
  dayFraction: number,
  direction: 'ccw' | 'cw'
): number {
  const { decl } = sunPosition(jdBase + dayFraction);
  const noon = midDay(jdBase, dayFraction);
  const cosH =
    (Math.sin(altitudeDeg * D2R) - Math.sin(lat * D2R) * Math.sin(decl * D2R)) /
    (Math.cos(lat * D2R) * Math.cos(decl * D2R));
  const clamped = Math.max(-1, Math.min(1, cosH));
  const t = (Math.acos(clamped) * R2D) / 15;
  return noon + (direction === 'ccw' ? -t : t);
}

function asrTime(jdBase: number, lat: number, shadowFactor: number, dayFraction: number): number {
  const { decl } = sunPosition(jdBase + dayFraction);
  const alt = Math.atan(1 / (shadowFactor + Math.tan(Math.abs(lat - decl) * D2R))) * R2D;
  return sunAngleTime(jdBase, lat, alt, dayFraction, 'cw');
}

export function calculatePrayerTimesOffline(
  date: Date,
  lat: number,
  lng: number,
  tzOffsetHours: number,
  method: CalcMethodId = 'egypt',
  asrSchool: AsrSchoolId = 'standard'
): DailyPrayerSchedule {
  const { year, month, day } = getDatePartsInOffset(date, tzOffsetHours);
  const jdBase = julianDate(year, month, day) - lng / (15 * 24);

  const fajrAngle =
    method === 'egypt' ? -19.5 : method === 'umm_al_qura' ? -18.5 : method === 'mwl' ? -18.0 : -15.0;
  const ishaAngle =
    method === 'egypt' ? -17.5 : method === 'mwl' ? -17.0 : method === 'isna' ? -15.0 : -17.0;
  const shadowFactor = asrSchool === 'hanafi' ? 2 : 1;

  // 2-pass iterative refinement (PrayTimes standard for < 1 minute astronomical accuracy)
  let t = {
    fajr: 5 / 24,
    sunrise: 6 / 24,
    dhuhr: 12 / 24,
    asr: 13 / 24,
    maghrib: 18 / 24,
    isha: 18 / 24,
  };

  for (let pass = 0; pass < 2; pass++) {
    const fajr = sunAngleTime(jdBase, lat, fajrAngle, t.fajr, 'ccw');
    const sunrise = sunAngleTime(jdBase, lat, -0.8333, t.sunrise, 'ccw');
    const dhuhr = midDay(jdBase, t.dhuhr);
    const asr = asrTime(jdBase, lat, shadowFactor, t.asr);
    const maghrib = sunAngleTime(jdBase, lat, -0.8333, t.maghrib, 'cw');
    const isha =
      method === 'umm_al_qura'
        ? maghrib + 1.5
        : sunAngleTime(jdBase, lat, ishaAngle, t.isha, 'cw');

    t = {
      fajr: fajr / 24,
      sunrise: sunrise / 24,
      dhuhr: dhuhr / 24,
      asr: asr / 24,
      maghrib: maghrib / 24,
      isha: isha / 24,
    };
  }

  const offset = tzOffsetHours - lng / 15;
  // Standard Dhuhr precaution (+1 min after zenith per Egyptian & Umm al-Qura calendars)
  const dhuhrAdjust = 1 / 60;

  return {
    fajr: fixHour(t.fajr * 24 + offset),
    sunrise: fixHour(t.sunrise * 24 + offset),
    dhuhr: fixHour(t.dhuhr * 24 + offset + dhuhrAdjust),
    asr: fixHour(t.asr * 24 + offset),
    maghrib: fixHour(t.maghrib * 24 + offset),
    isha: fixHour(t.isha * 24 + offset),
  };
}

export function resolveActivePrayerContext(
  loc: SavedPrayerLocation,
  date: Date
): {
  lat: number;
  lng: number;
  tzOffset: number;
  method: CalcMethodId;
  asrSchool: AsrSchoolId;
  cityLabelAr: string;
  cityLabelEn: string;
} {
  if (loc.customGps) {
    const liveTz = -date.getTimezoneOffset() / 60;
    return {
      lat: loc.customGps.lat,
      lng: loc.customGps.lng,
      tzOffset: Number.isFinite(liveTz) ? liveTz : loc.customGps.tz,
      method: loc.methodOverride === 'auto' ? 'egypt' : loc.methodOverride,
      asrSchool: loc.asrSchool,
      cityLabelAr: `موقعي الحالي (${loc.customGps.lat.toFixed(2)}°، ${loc.customGps.lng.toFixed(2)}°)`,
      cityLabelEn: `My GPS (${loc.customGps.lat.toFixed(2)}°, ${loc.customGps.lng.toFixed(2)}°)`,
    };
  }

  const city = PRAYER_CITIES.find((c) => c.id === loc.cityId) || PRAYER_CITIES[0];
  const tzOffset = getDynamicTzOffsetHours(date, city.ianaTz, city.tzOffset);
  return {
    lat: city.lat,
    lng: city.lng,
    tzOffset,
    method: loc.methodOverride === 'auto' ? city.method : loc.methodOverride,
    asrSchool: loc.asrSchool,
    cityLabelAr: city.nameAr,
    cityLabelEn: city.nameEn,
  };
}

export function formatPrayerHour(hoursFloat: number, isAr: boolean): string {
  const totalMinutes = Math.round(fixHour(hoursFloat) * 60) % (24 * 60);
  const h24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = h24 >= 12 ? (isAr ? 'م' : 'PM') : isAr ? 'ص' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const padM = String(mins).padStart(2, '0');
  return `${h12}:${padM} ${period}`;
}

export function calculateQiblaBearing(lat: number, lng: number): {
  bearingDeg: number;
  distanceKm: number;
  directionAr: string;
  directionEn: string;
} {
  const KAABA_LAT = 21.422487;
  const KAABA_LNG = 39.826206;

  const phi1 = lat * D2R;
  const phi2 = KAABA_LAT * D2R;
  const dLambda = (KAABA_LNG - lng) * D2R;

  const y = Math.sin(dLambda);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(dLambda);
  const bearingDeg = Math.round(fixAngle(Math.atan2(y, x) * R2D));

  // Haversine distance to Makkah in km
  const dPhi = (KAABA_LAT - lat) * D2R;
  const a =
    Math.sin(dPhi / 2) * Math.sin(dPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLambda / 2) * Math.sin(dLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = Math.round(6371 * c);

  const dirsAr = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
  const dirsEn = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const sector = Math.round(bearingDeg / 45) % 8;

  return {
    bearingDeg,
    distanceKm,
    directionAr: dirsAr[sector],
    directionEn: dirsEn[sector],
  };
}

export function getNextPrayerCountdown(
  schedule: DailyPrayerSchedule,
  now: Date,
  tzOffsetHours?: number
): {
  key: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  remainingMinutes: number;
  remainingSeconds: number;
} {
  const effectiveTz =
    typeof tzOffsetHours === 'number' ? tzOffsetHours : -now.getTimezoneOffset() / 60;
  const { hoursFloat: nowHours } = getDatePartsInOffset(now, effectiveTz);

  const ordered: Array<{ key: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'; h: number }> = [
    { key: 'fajr', h: schedule.fajr },
    { key: 'dhuhr', h: schedule.dhuhr },
    { key: 'asr', h: schedule.asr },
    { key: 'maghrib', h: schedule.maghrib },
    { key: 'isha', h: schedule.isha },
  ];

  for (const p of ordered) {
    if (p.h > nowHours) {
      const diffSec = Math.max(1, Math.round((p.h - nowHours) * 3600));
      return {
        key: p.key,
        remainingMinutes: Math.max(1, Math.ceil(diffSec / 60)),
        remainingSeconds: diffSec,
      };
    }
  }

  // Next day Fajr
  const diffSec = Math.max(1, Math.round((24 - nowHours + schedule.fajr) * 3600));
  return {
    key: 'fajr',
    remainingMinutes: Math.max(1, Math.ceil(diffSec / 60)),
    remainingSeconds: diffSec,
  };
}
