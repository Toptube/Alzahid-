import type { AgeGroup, Gender, Language } from '../types/zahed';

export interface CountryOption {
  code: string;
  ar: string;
  en: string;
}

export const COUNTRY_OPTIONS: CountryOption[] = [
  { code: 'EG', ar: 'مصر', en: 'Egypt' },
  { code: 'SA', ar: 'السعودية', en: 'Saudi Arabia' },
  { code: 'AE', ar: 'الإمارات', en: 'United Arab Emirates' },
  { code: 'KW', ar: 'الكويت', en: 'Kuwait' },
  { code: 'QA', ar: 'قطر', en: 'Qatar' },
  { code: 'BH', ar: 'البحرين', en: 'Bahrain' },
  { code: 'OM', ar: 'عُمان', en: 'Oman' },
  { code: 'JO', ar: 'الأردن', en: 'Jordan' },
  { code: 'PS', ar: 'فلسطين', en: 'Palestine' },
  { code: 'LB', ar: 'لبنان', en: 'Lebanon' },
  { code: 'SY', ar: 'سوريا', en: 'Syria' },
  { code: 'IQ', ar: 'العراق', en: 'Iraq' },
  { code: 'YE', ar: 'اليمن', en: 'Yemen' },
  { code: 'SD', ar: 'السودان', en: 'Sudan' },
  { code: 'LY', ar: 'ليبيا', en: 'Libya' },
  { code: 'TN', ar: 'تونس', en: 'Tunisia' },
  { code: 'DZ', ar: 'الجزائر', en: 'Algeria' },
  { code: 'MA', ar: 'المغرب', en: 'Morocco' },
  { code: 'MR', ar: 'موريتانيا', en: 'Mauritania' },
  { code: 'TR', ar: 'تركيا', en: 'Turkey' },
  { code: 'MY', ar: 'ماليزيا', en: 'Malaysia' },
  { code: 'ID', ar: 'إندونيسيا', en: 'Indonesia' },
  { code: 'GB', ar: 'المملكة المتحدة', en: 'United Kingdom' },
  { code: 'US', ar: 'الولايات المتحدة', en: 'United States' },
  { code: 'CA', ar: 'كندا', en: 'Canada' },
  { code: 'DE', ar: 'ألمانيا', en: 'Germany' },
  { code: 'FR', ar: 'فرنسا', en: 'France' },
  { code: 'AU', ar: 'أستراليا', en: 'Australia' },
  { code: 'OTHER', ar: 'دولة أخرى', en: 'Other Country' },
];

export function calculateAgeFromBirthDate(birthDate?: string): number | null {
  if (!birthDate) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (year < 1900 || year > new Date().getFullYear()) return null;

  const dob = new Date(year, month, day);
  if (Number.isNaN(dob.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  if (age < 0 || age > 125) return null;
  return age;
}

export function getAgeGroupFromBirthDate(birthDate?: string): AgeGroup {
  const age = calculateAgeFromBirthDate(birthDate);
  if (age === null) return 'unknown';
  if (age < 18) return 'under_18';
  if (age <= 24) return '18_24';
  if (age <= 34) return '25_34';
  if (age <= 44) return '35_44';
  if (age <= 59) return '45_59';
  return '60_plus';
}

export function getAgeGroupLabel(group: AgeGroup, lang: Language): string {
  const map: Record<AgeGroup, { ar: string; en: string }> = {
    under_18: { ar: 'أقل من ١٨ سنة', en: 'Under 18' },
    '18_24': { ar: '١٨ – ٢٤ سنة', en: '18 – 24' },
    '25_34': { ar: '٢٥ – ٣٤ سنة', en: '25 – 34' },
    '35_44': { ar: '٣٥ – ٤٤ سنة', en: '35 – 44' },
    '45_59': { ar: '٤٥ – ٥٩ سنة', en: '45 – 59' },
    '60_plus': { ar: '٦٠ سنة فأكثر', en: '60+' },
    unknown: { ar: 'غير محدد', en: 'Unspecified' },
  };
  return map[group][lang];
}

export function getGenderLabel(gender: Gender | 'unknown' | undefined, lang: Language): string {
  const map: Record<Gender | 'unknown', { ar: string; en: string }> = {
    male: { ar: 'ذكر', en: 'Male' },
    female: { ar: 'أنثى', en: 'Female' },
    prefer_not_to_say: { ar: 'أفضل عدم التحديد', en: 'Prefer not to say' },
    unknown: { ar: 'غير محدد', en: 'Unspecified' },
  };
  return map[gender || 'unknown'][lang];
}

export function getCountryLabel(codeOrName: string | undefined, lang: Language): string {
  if (!codeOrName) return lang === 'ar' ? 'غير محدد' : 'Unspecified';
  const match = COUNTRY_OPTIONS.find(
    (c) => c.code === codeOrName || c.ar === codeOrName || c.en === codeOrName
  );
  if (match) return match[lang];
  return codeOrName;
}

export function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

export function guessCountryFromTimezone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Cairo')) return 'EG';
    if (tz.includes('Riyadh')) return 'SA';
    if (tz.includes('Dubai')) return 'AE';
    if (tz.includes('Kuwait')) return 'KW';
    if (tz.includes('Qatar')) return 'QA';
    if (tz.includes('Amman')) return 'JO';
    if (tz.includes('Casablanca')) return 'MA';
    if (tz.includes('Algiers')) return 'DZ';
    if (tz.includes('Tunis')) return 'TN';
    if (tz.includes('Baghdad')) return 'IQ';
    if (tz.includes('Istanbul')) return 'TR';
    if (tz.includes('London')) return 'GB';
    if (tz.includes('America/')) return 'US';
    return 'OTHER';
  } catch {
    return 'OTHER';
  }
}
