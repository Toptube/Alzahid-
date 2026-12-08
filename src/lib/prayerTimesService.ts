/**
 * 100% Offline Astronomical Prayer Times & Qibla Bearing Engine
 * -------------------------------------------------------------
 * Computes accurate solar-based Prayer Times (Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha)
 * and exact Great-Circle Qibla bearing toward the Holy Kaaba (21.422487° N, 39.826206° E)
 * directly on-device with ZERO external network dependency.
 */

export type CalcMethodId = 'egypt' | 'umm_al_qura' | 'mwl';

export interface CityPreset {
  id: string;
  nameAr: string;
  nameEn: string;
  lat: number;
  lng: number;
  tzOffset: number; // Standard UTC offset in hours
  method: CalcMethodId;
}

export const PRAYER_CITIES: CityPreset[] = [
  { id: 'cairo', nameAr: 'القاهرة — مصر', nameEn: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357, tzOffset: 2, method: 'egypt' },
  { id: 'alexandria', nameAr: 'الإسكندرية — مصر', nameEn: 'Alexandria, Egypt', lat: 31.2001, lng: 29.9187, tzOffset: 2, method: 'egypt' },
  { id: 'mansoura', nameAr: 'المنصورة — مصر', nameEn: 'Mansoura, Egypt', lat: 31.0409, lng: 31.3785, tzOffset: 2, method: 'egypt' },
  { id: 'aswan', nameAr: 'أسوان — مصر', nameEn: 'Aswan, Egypt', lat: 24.0889, lng: 32.8998, tzOffset: 2, method: 'egypt' },
  { id: 'makkah', nameAr: 'مكة المكرمة — السعودية', nameEn: 'Makkah, KSA', lat: 21.4225, lng: 39.8262, tzOffset: 3, method: 'umm_al_qura' },
  { id: 'madinah', nameAr: 'المدينة المنورة — السعودية', nameEn: 'Madinah, KSA', lat: 24.4672, lng: 39.6111, tzOffset: 3, method: 'umm_al_qura' },
  { id: 'riyadh', nameAr: 'الرياض — السعودية', nameEn: 'Riyadh, KSA', lat: 24.7136, lng: 46.6753, tzOffset: 3, method: 'umm_al_qura' },
  { id: 'jeddah', nameAr: 'جدة — السعودية', nameEn: 'Jeddah, KSA', lat: 21.5433, lng: 39.1728, tzOffset: 3, method: 'umm_al_qura' },
  { id: 'dubai', nameAr: 'دبي — الإمارات', nameEn: 'Dubai, UAE', lat: 25.2048, lng: 55.2708, tzOffset: 4, method: 'umm_al_qura' },
  { id: 'doha', nameAr: 'الدوحة — قطر', nameEn: 'Doha, Qatar', lat: 25.2854, lng: 51.531, tzOffset: 3, method: 'umm_al_qura' },
  { id: 'kuwait', nameAr: 'الكويت', nameEn: 'Kuwait City', lat: 29.3759, lng: 47.9774, tzOffset: 3, method: 'umm_al_qura' },
  { id: 'amman', nameAr: 'عمّان — الأردن', nameEn: 'Amman, Jordan', lat: 31.9454, lng: 35.9284, tzOffset: 3, method: 'egypt' },
  { id: 'jerusalem', nameAr: 'القدس الشريف — فلسطين', nameEn: 'Jerusalem, Palestine', lat: 31.7683, lng: 35.2137, tzOffset: 2, method: 'egypt' },
  { id: 'damascus', nameAr: 'دمشق — سوريا', nameEn: 'Damascus, Syria', lat: 33.5138, lng: 36.2765, tzOffset: 3, method: 'egypt' },
  { id: 'baghdad', nameAr: 'بغداد — العراق', nameEn: 'Baghdad, Iraq', lat: 33.3152, lng: 44.3661, tzOffset: 3, method: 'egypt' },
  { id: 'casablanca', nameAr: 'الدار البيضاء — المغرب', nameEn: 'Casablanca, Morocco', lat: 33.5731, lng: -7.5898, tzOffset: 1, method: 'mwl' },
  { id: 'tunis', nameAr: 'تونس العاصمة', nameEn: 'Tunis, Tunisia', lat: 36.8065, lng: 10.1815, tzOffset: 1, method: 'mwl' },
  { id: 'algiers', nameAr: 'الجزائر العاصمة', nameEn: 'Algiers, Algeria', lat: 36.7538, lng: 3.0588, tzOffset: 1, method: 'mwl' },
  { id: 'istanbul', nameAr: 'إسطنبول — تركيا', nameEn: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, tzOffset: 3, method: 'mwl' },
  { id: 'london', nameAr: 'لندن — المملكة المتحدة', nameEn: 'London, UK', lat: 51.5072, lng: -0.1276, tzOffset: 0, method: 'mwl' },
];

export interface DailyPrayerSchedule {
  fajr: number; // hours in 0..24 local time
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
  const RA = Math.atan2(Math.cos(e * D2R) * Math.sin(L * D2R), Math.cos(L * D2R)) * R2D / 15;
  const decl = Math.asin(Math.sin(e * D2R) * Math.sin(L * D2R)) * R2D;
  const eqt = q / 15 - fixHour(RA);
  return { decl, eqt };
}

function hourAngleForAltitude(lat: number, decl: number, altitudeDeg: number): number {
  const cosH =
    (Math.sin(altitudeDeg * D2R) - Math.sin(lat * D2R) * Math.sin(decl * D2R)) /
    (Math.cos(lat * D2R) * Math.cos(decl * D2R));
  const clamped = Math.max(-1, Math.min(1, cosH));
  return (Math.acos(clamped) * R2D) / 15;
}

export function calculatePrayerTimesOffline(
  date: Date,
  lat: number,
  lng: number,
  tzOffsetHours: number,
  method: CalcMethodId = 'egypt'
): DailyPrayerSchedule {
  const jd = julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
  const { decl, eqt } = sunPosition(jd + 0.5);

  const dhuhr = fixHour(12 + tzOffsetHours - lng / 15 - eqt);

  const fajrAngle = method === 'egypt' ? -19.5 : method === 'umm_al_qura' ? -18.5 : -18.0;
  const ishaAngle = method === 'egypt' ? -17.5 : -17.0;

  const sunriseDiff = hourAngleForAltitude(lat, decl, -0.833);
  const fajrDiff = hourAngleForAltitude(lat, decl, fajrAngle);

  // Shafi'i / الجمهور Asr shadow factor = 1
  const asrAlt = Math.atan(1 / (1 + Math.tan(Math.abs(lat - decl) * D2R))) * R2D;
  const asrDiff = hourAngleForAltitude(lat, decl, asrAlt);

  const fajr = fixHour(dhuhr - fajrDiff);
  const sunrise = fixHour(dhuhr - sunriseDiff);
  const asr = fixHour(dhuhr + asrDiff);
  const maghrib = fixHour(dhuhr + sunriseDiff);
  const isha =
    method === 'umm_al_qura'
      ? fixHour(maghrib + 1.5)
      : fixHour(dhuhr + hourAngleForAltitude(lat, decl, ishaAngle));

  return { fajr, sunrise, dhuhr, asr, maghrib, isha };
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
  now: Date
): { key: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'; remainingMinutes: number } {
  const nowHours = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  const ordered: Array<{ key: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'; h: number }> = [
    { key: 'fajr', h: schedule.fajr },
    { key: 'dhuhr', h: schedule.dhuhr },
    { key: 'asr', h: schedule.asr },
    { key: 'maghrib', h: schedule.maghrib },
    { key: 'isha', h: schedule.isha },
  ];

  for (const p of ordered) {
    if (p.h > nowHours) {
      return { key: p.key, remainingMinutes: Math.max(1, Math.round((p.h - nowHours) * 60)) };
    }
  }

  // Next day Fajr
  const diffHours = 24 - nowHours + schedule.fajr;
  return { key: 'fajr', remainingMinutes: Math.max(1, Math.round(diffHours * 60)) };
}
