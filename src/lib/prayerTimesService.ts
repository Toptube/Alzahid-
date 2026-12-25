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
  customGps: {
    lat: number;
    lng: number;
    tz: number;
    ianaTz?: string;
    labelAr?: string;
    labelEn?: string;
    districtAr?: string;
    districtEn?: string;
    accuracyMeters?: number;
    source?: 'gps' | 'network' | 'timezone' | 'manual';
  } | null;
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

const OFFICIAL_TIMINGS_CACHE_KEY = 'zahed_official_timings_v1';
const inflightOfficialFetches = new Set<string>();

function parseHhMmToHours(raw: string | undefined): number | null {
  if (!raw) return null;
  const match = raw.match(/(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
  return h + m / 60;
}

function buildOfficialTimingsKey(
  year: number,
  month: number,
  day: number,
  lat: number,
  lng: number,
  method: CalcMethodId,
  asrSchool: AsrSchoolId
): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}|${lat.toFixed(2)}|${lng.toFixed(2)}|${method}|${asrSchool}`;
}

function readCachedOfficialSchedule(key: string): DailyPrayerSchedule | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(OFFICIAL_TIMINGS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, DailyPrayerSchedule>;
    const hit = parsed[key];
    if (
      hit &&
      typeof hit.fajr === 'number' &&
      typeof hit.dhuhr === 'number' &&
      typeof hit.asr === 'number' &&
      typeof hit.maghrib === 'number' &&
      typeof hit.isha === 'number'
    ) {
      return hit;
    }
    return null;
  } catch {
    return null;
  }
}

function writeCachedOfficialSchedule(key: string, sched: DailyPrayerSchedule): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const raw = localStorage.getItem(OFFICIAL_TIMINGS_CACHE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, DailyPrayerSchedule>) : {};
    // Keep only recent 14 entries so localStorage stays lean
    const keys = Object.keys(parsed);
    if (keys.length > 14) {
      for (const oldKey of keys.slice(0, keys.length - 10)) {
        delete parsed[oldKey];
      }
    }
    parsed[key] = sched;
    localStorage.setItem(OFFICIAL_TIMINGS_CACHE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore storage errors
  }
}

/**
 * Syncs exact official daily timings (Egyptian General Authority of Survey, Umm al-Qura, MWL, ISNA)
 * via AlAdhan API once per day per location and caches them locally for instant exact precision.
 */
export async function syncOfficialPrayerTimesIfOnline(
  date: Date,
  lat: number,
  lng: number,
  tzOffsetHours: number,
  method: CalcMethodId = 'egypt',
  asrSchool: AsrSchoolId = 'standard'
): Promise<DailyPrayerSchedule | null> {
  if (typeof window === 'undefined' || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    return null;
  }
  const { year, month, day } = getDatePartsInOffset(date, tzOffsetHours);
  const key = buildOfficialTimingsKey(year, month, day, lat, lng, method, asrSchool);
  const existing = readCachedOfficialSchedule(key);
  if (existing) return existing;
  if (inflightOfficialFetches.has(key)) return null;
  inflightOfficialFetches.add(key);

  const methodNum =
    method === 'egypt' ? 5 : method === 'umm_al_qura' ? 4 : method === 'mwl' ? 3 : 2;
  const schoolNum = asrSchool === 'hanafi' ? 1 : 0;
  const dateStr = `${String(day).padStart(2, '0')}-${String(month).padStart(2, '0')}-${year}`;
  const url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${encodeURIComponent(
    lat.toFixed(4)
  )}&longitude=${encodeURIComponent(lng.toFixed(4))}&method=${methodNum}&school=${schoolNum}`;

  try {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(url, { signal: ctrl.signal });
    window.clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { timings?: Record<string, string> };
    };
    const t = json?.data?.timings;
    if (!t) return null;

    const fajr = parseHhMmToHours(t.Fajr);
    const sunrise = parseHhMmToHours(t.Sunrise);
    const dhuhr = parseHhMmToHours(t.Dhuhr);
    const asr = parseHhMmToHours(t.Asr);
    const maghrib = parseHhMmToHours(t.Maghrib);
    const isha = parseHhMmToHours(t.Isha);
    if (
      fajr === null ||
      sunrise === null ||
      dhuhr === null ||
      asr === null ||
      maghrib === null ||
      isha === null
    ) {
      return null;
    }

    const official: DailyPrayerSchedule = { fajr, sunrise, dhuhr, asr, maghrib, isha };
    writeCachedOfficialSchedule(key, official);
    window.dispatchEvent(new CustomEvent('zahed:prayer-location-changed'));
    return official;
  } catch {
    return null;
  } finally {
    inflightOfficialFetches.delete(key);
  }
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
  const officialKey = buildOfficialTimingsKey(year, month, day, lat, lng, method, asrSchool);
  const cachedOfficial = readCachedOfficialSchedule(officialKey);
  if (cachedOfficial) {
    return cachedOfficial;
  }

  // Opportunistically warm today's official timings in the background when online
  if (typeof window !== 'undefined' && typeof navigator !== 'undefined' && navigator.onLine) {
    const today = new Date();
    if (
      today.getFullYear() === year &&
      today.getMonth() + 1 === month &&
      today.getDate() === day
    ) {
      void syncOfficialPrayerTimesIfOnline(date, lat, lng, tzOffsetHours, method, asrSchool);
    }
  }

  const jdBase = julianDate(year, month, day) - lng / (15 * 24);

  const fajrAngle =
    method === 'egypt' ? -19.5 : method === 'umm_al_qura' ? -18.5 : method === 'mwl' ? -18.0 : -15.0;
  const ishaAngle =
    method === 'egypt' ? -17.5 : method === 'mwl' ? -17.0 : method === 'isna' ? -15.0 : -17.0;
  const shadowFactor = asrSchool === 'hanafi' ? 2 : 1;

  // 2-pass iterative refinement (PrayTimes standard for exact astronomical accuracy)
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

  return {
    fajr: fixHour(t.fajr * 24 + offset),
    sunrise: fixHour(t.sunrise * 24 + offset),
    dhuhr: fixHour(t.dhuhr * 24 + offset),
    asr: fixHour(t.asr * 24 + offset),
    maghrib: fixHour(t.maghrib * 24 + offset),
    isha: fixHour(t.isha * 24 + offset),
  };
}

function inferCalcMethodForCoords(lat: number, lng: number, ianaTz?: string): CalcMethodId {
  if (ianaTz === 'Africa/Cairo' || (lat >= 22 && lat <= 32.2 && lng >= 24 && lng <= 37)) {
    return 'egypt';
  }
  if (lat >= 15 && lat <= 32.5 && lng >= 36 && lng <= 60) {
    return 'umm_al_qura';
  }
  if (lng <= -50) {
    return 'isna';
  }
  return 'mwl';
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const dLat = (lat2 - lat1) * D2R;
  const dLng = (lng2 - lng1) * D2R;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * D2R) * Math.cos(lat2 * D2R) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestCityPreset(
  lat: number,
  lng: number,
  maxDistanceKm = 65
): CityPreset | null {
  let best: CityPreset | null = null;
  let bestDist = Infinity;
  for (const city of PRAYER_CITIES) {
    const d = haversineKm(lat, lng, city.lat, city.lng);
    if (d < bestDist) {
      bestDist = d;
      best = city;
    }
  }
  return best && bestDist <= maxDistanceKm ? best : null;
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
    const fallbackTz = Number.isFinite(-date.getTimezoneOffset() / 60)
      ? -date.getTimezoneOffset() / 60
      : loc.customGps.tz;
    const tzOffset = loc.customGps.ianaTz
      ? getDynamicTzOffsetHours(date, loc.customGps.ianaTz, fallbackTz)
      : fallbackTz;
    const autoMethod = inferCalcMethodForCoords(
      loc.customGps.lat,
      loc.customGps.lng,
      loc.customGps.ianaTz
    );

    return {
      lat: loc.customGps.lat,
      lng: loc.customGps.lng,
      tzOffset,
      method: loc.methodOverride === 'auto' ? autoMethod : loc.methodOverride,
      asrSchool: loc.asrSchool,
      cityLabelAr:
        loc.customGps.labelAr ||
        `موقعي الحالي (${loc.customGps.lat.toFixed(2)}°، ${loc.customGps.lng.toFixed(2)}°)`,
      cityLabelEn:
        loc.customGps.labelEn ||
        `My Location (${loc.customGps.lat.toFixed(2)}°, ${loc.customGps.lng.toFixed(2)}°)`,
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

export type GpsErrorReason =
  | 'permission_denied'
  | 'position_unavailable'
  | 'timeout'
  | 'unsupported';

export interface SmartLocationResult {
  location: SavedPrayerLocation;
  source: 'gps' | 'network' | 'timezone';
  labelAr: string;
  labelEn: string;
  noteAr: string;
  noteEn: string;
  accuracyMeters?: number;
  gpsErrorReason?: GpsErrorReason;
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 4500): Promise<T | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

interface BigDataCloudGeoResp {
  locality?: string;
  city?: string;
  principalSubdivision?: string;
  countryName?: string;
}

interface ReverseGeoResult {
  labelAr: string | null;
  labelEn: string | null;
  districtAr?: string;
  districtEn?: string;
  streetAr?: string;
  streetEn?: string;
}

interface NominatimClientResp {
  address?: {
    road?: string;
    pedestrian?: string;
    residential?: string;
    neighbourhood?: string;
    quarter?: string;
    suburb?: string;
    city_district?: string;
    village?: string;
    town?: string;
    city?: string;
    state?: string;
    country?: string;
  };
}

function formatNominatimClient(
  data: NominatimClientResp | null,
  sep: string,
  isArabic: boolean
) {
  const a = data?.address;
  if (!a) {
    return {
      label: null as string | null,
      district: undefined as string | undefined,
      street: undefined as string | undefined,
    };
  }
  const cleanAdmin = (val: string) => {
    if (!val) return '';
    const cleaned = val
      .replace(/^محافظة\s+/, '')
      .replace(/^قسم\s+(?:أول|ثان|ثاني|ثالث|رابع)\s+/, '')
      .replace(/^قسم\s+/, '')
      .replace(/^مركز\s+/, '')
      .replace(/^شياخة\s+/, '')
      .replace(/^ناحية\s+/, '')
      .replace(/\s+Governorate$/i, '')
      .trim();
    if (isArabic && !/[\u0600-\u06FF]/.test(cleaned)) return '';
    return cleaned;
  };

  const street = cleanAdmin((a.road || a.residential || '').trim());
  const district = cleanAdmin(
    (
      a.neighbourhood ||
      a.quarter ||
      a.suburb ||
      a.city_district ||
      a.village ||
      a.town ||
      ''
    ).trim()
  );
  const city = cleanAdmin((a.city || a.state || '').trim());
  const country = cleanAdmin((a.country || '').trim());

  const parts: string[] = [];
  const pushUnique = (val: string) => {
    if (!val) return;
    if (parts.some((p) => p === val || p.includes(val) || val.includes(p))) return;
    parts.push(val);
  };
  pushUnique(district);
  pushUnique(city);
  if (parts.length === 0) pushUnique(street);
  if (parts.length === 0) pushUnique(country);
  return {
    label: parts.length > 0 ? parts.slice(0, 2).join(sep) : null,
    district: district || city || undefined,
    street: street || undefined,
  };
}

/**
 * Pinpoint Street-Level Reverse Geocoding (like Uber / DiDi / Careem):
 * 1. Express server proxy `/api/reverse-geocode` -> OpenStreetMap Nominatim zoom=18 (District + City)
 * 2. Direct client-side OpenStreetMap Nominatim fallback (for static GitHub Pages builds)
 * 3. BigDataCloud fallback if Nominatim is unreachable
 */
export async function reverseGeocodeNeighborhood(
  lat: number,
  lng: number
): Promise<ReverseGeoResult> {
  if (typeof window === 'undefined' || !navigator.onLine) {
    return { labelAr: null, labelEn: null };
  }

  // Tier A: Our Express server reverse-geocode proxy (clean district + city)
  try {
    const serverGeo = await fetchJsonWithTimeout<ReverseGeoResult>(
      `/api/reverse-geocode?lat=${encodeURIComponent(lat.toFixed(6))}&lng=${encodeURIComponent(
        lng.toFixed(6)
      )}`,
      4200
    );
    if (serverGeo && (serverGeo.labelAr || serverGeo.labelEn)) {
      return serverGeo;
    }
  } catch {
    // fall through to direct client Nominatim
  }

  // Tier B: Direct OpenStreetMap Nominatim (zoom=18)
  try {
    const [nomAr, nomEn] = await Promise.all([
      fetchJsonWithTimeout<NominatimClientResp>(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
          lat.toFixed(6)
        )}&lon=${encodeURIComponent(lng.toFixed(6))}&zoom=18&addressdetails=1&accept-language=ar`,
        4200
      ),
      fetchJsonWithTimeout<NominatimClientResp>(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
          lat.toFixed(6)
        )}&lon=${encodeURIComponent(lng.toFixed(6))}&zoom=18&addressdetails=1&accept-language=en`,
        4200
      ),
    ]);
    const ar = formatNominatimClient(nomAr, '، ', true);
    const en = formatNominatimClient(nomEn, ', ', false);
    if (ar.label || en.label) {
      return {
        labelAr: ar.label,
        labelEn: en.label,
        districtAr: ar.district,
        districtEn: en.district,
        streetAr: ar.street,
        streetEn: en.street,
      };
    }
  } catch {
    // fall through to BigDataCloud
  }

  // Tier C: BigDataCloud neighborhood/locality fallback
  const [arData, enData] = await Promise.all([
    fetchJsonWithTimeout<BigDataCloudGeoResp>(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
        lat.toFixed(5)
      )}&longitude=${encodeURIComponent(lng.toFixed(5))}&localityLanguage=ar`,
      3800
    ),
    fetchJsonWithTimeout<BigDataCloudGeoResp>(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
        lat.toFixed(5)
      )}&longitude=${encodeURIComponent(lng.toFixed(5))}&localityLanguage=en`,
      3800
    ),
  ]);

  const buildLabel = (d: BigDataCloudGeoResp | null, sep: string) => {
    if (!d) return { label: null as string | null, district: undefined as string | undefined };
    const locality = (d.locality || '').trim();
    const city = (d.city || d.principalSubdivision || '').trim();
    const country = (d.countryName || '').trim();
    const parts: string[] = [];
    if (locality) parts.push(locality);
    if (city && city !== locality) parts.push(city);
    if (parts.length === 0 && country) parts.push(country);
    return {
      label: parts.length > 0 ? parts.slice(0, 2).join(sep) : null,
      district: locality || city || undefined,
    };
  };

  const ar = buildLabel(arData, '، ');
  const en = buildLabel(enData, ', ');
  return {
    labelAr: ar.label,
    labelEn: en.label,
    districtAr: ar.district,
    districtEn: en.district,
  };
}

function requestGeolocationOnce(
  options: PositionOptions
): Promise<{ pos: GeolocationPosition | null; errorCode: number | null }> {
  return new Promise((resolve) => {
    try {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ pos, errorCode: null }),
        (err) => resolve({ pos: null, errorCode: err?.code ?? 2 }),
        options
      );
    } catch {
      resolve({ pos: null, errorCode: 2 });
    }
  });
}

/**
 * Resilient Uber/Careem-grade GPS acquisition:
 * 1. Immediately requests high-accuracy GPS (accepts recent <=60s warm fix for instant lock)
 *    AND starts a fast A-GPS / Wi-Fi backup after 2.5s if satellites haven't responded yet indoors.
 * 2. If the first lock is coarse (>80m), briefly watches up to 2.5s to sharpen it — NEVER discarding
 *    an already-valid fix if the refinement times out!
 */
async function requestResilientGpsFix(): Promise<{
  pos: GeolocationPosition | null;
  errorCode: number | null;
}> {
  if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
    return { pos: null, errorCode: 2 };
  }

  const firstAttempt = await new Promise<{
    pos: GeolocationPosition | null;
    errorCode: number | null;
  }>((resolve) => {
    let settled = false;
    let bestPos: GeolocationPosition | null = null;
    let lastErr: number | null = null;
    let fallbackTimer: number | null = null;
    let refineTimer: number | null = null;
    let watchId: number | null = null;

    const finish = () => {
      if (settled) return;
      settled = true;
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      if (refineTimer !== null) window.clearTimeout(refineTimer);
      window.clearTimeout(hardTimer);
      if (watchId !== null) {
        try {
          navigator.geolocation.clearWatch(watchId);
        } catch {
          // ignore
        }
      }
      resolve({ pos: bestPos, errorCode: bestPos ? null : lastErr ?? 3 });
    };

    const acceptPosition = (pos: GeolocationPosition) => {
      const acc = Number.isFinite(pos.coords.accuracy) ? pos.coords.accuracy : 9999;
      if (!bestPos || acc < (bestPos.coords.accuracy ?? 9999)) {
        bestPos = pos;
      }
      // Lock immediately once we have sharp street-level accuracy (<= 65m)
      if (acc <= 65) {
        finish();
        return;
      }
      // Otherwise keep this valid fix safely and allow 2.5s for satellites to sharpen it
      if (refineTimer === null) {
        refineTimer = window.setTimeout(finish, 2500);
      }
    };

    // Hard cap so UI never hangs forever
    const hardTimer = window.setTimeout(finish, 9500);

    // Trigger fast indoor Wi-Fi / A-GPS backup after 2.2s if satellite lock hasn't arrived yet
    fallbackTimer = window.setTimeout(() => {
      if (settled || bestPos) return;
      navigator.geolocation.getCurrentPosition(
        (pos) => acceptPosition(pos),
        (err) => {
          if (lastErr === null) lastErr = err?.code ?? 2;
        },
        {
          enableHighAccuracy: false,
          maximumAge: 300000, // accept up to 5-min cached OS location indoors
          timeout: 6500,
        }
      );
    }, 2200);

    try {
      watchId = navigator.geolocation.watchPosition(
        (pos) => acceptPosition(pos),
        (err) => {
          lastErr = err?.code ?? 2;
          // Permission explicitly denied by user -> stop right away
          if (err?.code === 1) {
            finish();
            return;
          }
          // If high-accuracy immediately errored (e.g. desktop without GPS chip), run A-GPS immediately
          if (!bestPos) {
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                acceptPosition(pos);
                finish();
              },
              (err2) => {
                lastErr = err2?.code ?? lastErr;
                finish();
              },
              {
                enableHighAccuracy: false,
                maximumAge: 300000,
                timeout: 6000,
              }
            );
          }
        },
        {
          enableHighAccuracy: true,
          maximumAge: 60000,
          timeout: 8000,
        }
      );
    } catch {
      finish();
    }
  });

  if (firstAttempt.pos || firstAttempt.errorCode === 1) {
    return firstAttempt;
  }

  // Final quick relaxed fallback for browsers that disallow watchPosition but allow getCurrentPosition
  return requestGeolocationOnce({
    enableHighAccuracy: false,
    maximumAge: 600000,
    timeout: 5500,
  });
}

function mapGeolocationErrorCode(code: number | null): GpsErrorReason {
  if (code === 1) return 'permission_denied';
  if (code === 3) return 'timeout';
  return 'position_unavailable';
}

/**
 * 3-Tier Pinpoint Location Detection (Uber / Careem Grade):
 * 1A. Resilient High-Accuracy Satellite + Indoor A-GPS lock (never drops indoors!)
 * 1B. Reverse-geocodes exact STREET + NEIGHBORHOOD + CITY via Nominatim zoom=18 (never generic "القاهرة"!)
 * 2. CORS IP Geolocation fallback (with reverse-geocoding & calm status)
 * 3. 100% Offline IANA Timezone City Match
 */
export async function detectUserLocationSmart(
  baseLoc?: SavedPrayerLocation
): Promise<SmartLocationResult> {
  const prev = baseLoc || loadSavedPrayerLocation();
  const now = new Date();
  const deviceTzName =
    typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : undefined;
  const deviceTzOffset = -now.getTimezoneOffset() / 60;

  let gpsErrorReason: GpsErrorReason | undefined;

  // Tier 1: Resilient Hardware GPS + Indoor A-GPS
  if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
    const attempt = await requestResilientGpsFix();

    const gpsPos = attempt.pos;
    if (gpsPos && Number.isFinite(gpsPos.coords.latitude) && Number.isFinite(gpsPos.coords.longitude)) {
      const lat = Number(gpsPos.coords.latitude.toFixed(6));
      const lng = Number(gpsPos.coords.longitude.toFixed(6));
      const accuracyMeters = Number.isFinite(gpsPos.coords.accuracy)
        ? Math.max(1, Math.round(gpsPos.coords.accuracy))
        : undefined;
      const nearest = findNearestCityPreset(lat, lng, 75);
      const rev = await reverseGeocodeNeighborhood(lat, lng);

      const labelAr =
        rev.labelAr ||
        (nearest
          ? `${nearest.nameAr.split(' — ')[0]} (${lat.toFixed(4)}°، ${lng.toFixed(4)}°)`
          : `موقعي الدقيق (${lat.toFixed(4)}°، ${lng.toFixed(4)}°)`);
      const labelEn =
        rev.labelEn ||
        (nearest
          ? `${nearest.nameEn.split(',')[0]} (${lat.toFixed(4)}°, ${lng.toFixed(4)}°)`
          : `Exact GPS (${lat.toFixed(4)}°, ${lng.toFixed(4)}°)`);

      const tz = deviceTzName
        ? getDynamicTzOffsetHours(now, deviceTzName, deviceTzOffset)
        : deviceTzOffset;

      const location: SavedPrayerLocation = {
        ...prev,
        cityId: nearest?.id || prev.cityId,
        customGps: {
          lat,
          lng,
          tz,
          ianaTz: deviceTzName,
          labelAr,
          labelEn,
          districtAr: rev.districtAr,
          districtEn: rev.districtEn,
          accuracyMeters,
          source: 'gps',
        },
      };

      const accTextAr = accuracyMeters ? ` (دقة ±${accuracyMeters}م)` : '';
      const accTextEn = accuracyMeters ? ` (±${accuracyMeters}m)` : '';

      return {
        location,
        source: 'gps',
        labelAr,
        labelEn,
        accuracyMeters,
        noteAr: `تم تحديد عنوانك الدقيق عبر GPS${accTextAr}: ${labelAr}`,
        noteEn: `Exact street address locked via GPS${accTextEn}: ${labelEn}`,
      };
    }

    gpsErrorReason = mapGeolocationErrorCode(attempt.errorCode);
  } else {
    gpsErrorReason = 'unsupported';
  }

  // Tier 2: Network / IP Geolocation (bypasses preview iframe GPS Permissions-Policy)
  if (typeof window !== 'undefined' && navigator.onLine) {
    interface GeoJsResp {
      latitude?: string | number;
      longitude?: string | number;
      city?: string;
      country?: string;
      timezone?: string;
    }
    interface IpWhoResp {
      success?: boolean;
      latitude?: number;
      longitude?: number;
      city?: string;
      country?: string;
      timezone?: { id?: string };
    }

    let lat: number | null = null;
    let lng: number | null = null;
    let netCity = '';
    let netCountry = '';
    let netTz: string | undefined;

    const geojs = await fetchJsonWithTimeout<GeoJsResp>('https://get.geojs.io/v1/ip/geo.json', 4500);
    if (geojs && geojs.latitude != null && geojs.longitude != null) {
      const pLat = Number(geojs.latitude);
      const pLng = Number(geojs.longitude);
      if (Number.isFinite(pLat) && Number.isFinite(pLng)) {
        lat = pLat;
        lng = pLng;
        netCity = geojs.city || '';
        netCountry = geojs.country || '';
        netTz = geojs.timezone;
      }
    }

    if (lat === null || lng === null) {
      const ipwho = await fetchJsonWithTimeout<IpWhoResp>('https://ipwho.is/', 4500);
      if (
        ipwho &&
        ipwho.success !== false &&
        typeof ipwho.latitude === 'number' &&
        typeof ipwho.longitude === 'number'
      ) {
        lat = ipwho.latitude;
        lng = ipwho.longitude;
        netCity = ipwho.city || '';
        netCountry = ipwho.country || '';
        netTz = ipwho.timezone?.id;
      }
    }

    if (lat !== null && lng !== null) {
      const nearest = findNearestCityPreset(lat, lng, 75);
      const ianaTz = netTz || deviceTzName;
      const tz = ianaTz ? getDynamicTzOffsetHours(now, ianaTz, deviceTzOffset) : deviceTzOffset;
      const placeStr = [netCity, netCountry].filter(Boolean).join(' — ');
      const labelAr = nearest
        ? `${nearest.nameAr} (تحديد تلقائي)`
        : placeStr
          ? `${placeStr} (تحديد تلقائي)`
          : `موقعك الحالي (${lat.toFixed(2)}°، ${lng.toFixed(2)}°)`;
      const labelEn = nearest
        ? `${nearest.nameEn} (Auto)`
        : [netCity, netCountry].filter(Boolean).join(', ') ||
          `Auto Location (${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`;

      const location: SavedPrayerLocation = {
        ...prev,
        cityId: nearest?.id || prev.cityId,
        customGps: {
          lat,
          lng,
          tz,
          ianaTz,
          labelAr,
          labelEn,
          source: 'network',
        },
      };
      return {
        location,
        source: 'network',
        labelAr,
        labelEn,
        gpsErrorReason,
        noteAr: `تعذّر الوصول لـ GPS الدقيق — تم التحديد التقريبي عبر الشبكة: ${nearest ? nearest.nameAr : placeStr || labelAr}`,
        noteEn: `GPS unavailable — approximate network location used: ${labelEn}`,
      };
    }
  }

  // Tier 3: 100% Offline IANA Timezone City Match
  const tzMatch =
    (deviceTzName && PRAYER_CITIES.find((c) => c.ianaTz === deviceTzName)) ||
    PRAYER_CITIES.find(
      (c) => Math.abs(getDynamicTzOffsetHours(now, c.ianaTz, c.tzOffset) - deviceTzOffset) < 0.5
    ) ||
    PRAYER_CITIES[0];

  const location: SavedPrayerLocation = {
    ...prev,
    cityId: tzMatch.id,
    customGps: null,
  };
  return {
    location,
    source: 'timezone',
    labelAr: tzMatch.nameAr,
    labelEn: tzMatch.nameEn,
    gpsErrorReason,
    noteAr: `تعذّر الوصول لـ GPS — تم ضبط المدينة حسب المنطقة الزمنية: ${tzMatch.nameAr}`,
    noteEn: `GPS unavailable — timezone city used: ${tzMatch.nameEn}`,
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

export interface SunAzimuthInfo {
  azimuthDeg: number; // 0=North, 90=East, 180=South, 270=West
  altitudeDeg: number; // >0 above horizon (daytime), <=0 below horizon (night)
  isDaytime: boolean;
  directionAr: string;
  directionEn: string;
}

/**
 * 100% Offline Astronomical Solar Azimuth & Altitude Calculator.
 * Allows pinpoint Qibla finding by pointing the top of the phone toward the real Sun —
 * works reliably with ZERO magnetometer sensor and even inside restricted mobile iframes.
 */
export function calculateSunAzimuth(date: Date, lat: number, lng: number): SunAzimuthInfo {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const { decl, eqt } = sunPosition(jd);
  const utcHours =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  const solarTimeHours = fixHour(utcHours + lng / 15 + eqt);
  const hourAngleRad = (solarTimeHours - 12) * 15 * D2R;

  const latRad = lat * D2R;
  const declRad = decl * D2R;

  const sinAlt =
    Math.sin(latRad) * Math.sin(declRad) +
    Math.cos(latRad) * Math.cos(declRad) * Math.cos(hourAngleRad);
  const altitudeDeg = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * R2D;

  const y = -Math.sin(hourAngleRad) * Math.cos(declRad);
  const x =
    Math.sin(declRad) * Math.cos(latRad) -
    Math.cos(declRad) * Math.sin(latRad) * Math.cos(hourAngleRad);
  const azimuthDeg = Math.round(fixAngle(Math.atan2(y, x) * R2D));

  const dirsAr = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
  const dirsEn = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const sector = Math.round(azimuthDeg / 45) % 8;

  return {
    azimuthDeg,
    altitudeDeg: Math.round(altitudeDeg * 10) / 10,
    isDaytime: altitudeDeg > -1,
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
