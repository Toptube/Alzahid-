/**
 * Al-Zahid Ramadan & Sunnah Fasting Sanctuary Engine
 * --------------------------------------------------
 * - Offline Hijri calendar detection (Umm al-Qura with automatic fallback):
 *   * All 30 days of Ramadan (Month 9)
 *   * White Days (13, 14, 15 of every Hijri month)
 *   * Monday & Thursday Sunnah fasting
 *   * Ashura (9 & 10 Muharram), Arafah (9 Dhu al-Hijjah), 6 Days of Shawwal
 *   * Manual «أنا صائم اليوم» override for any day of the year
 * - Curated Pre-Maghrib Quran Gems (10-minute & Ramadan Pre-Maghrib Golden-Age Masters)
 *   seamlessly integrated with the user's unified Rare Recitations Favorites Playlist.
 */

import {
  getRareConcertStreamUrl,
  RARE_CONCERT_TRACKS,
  type RareConcertTrack,
} from '../data/rareConcertsArchive';
import { loadAudioPlaylist } from './audioPlaylistService';

export interface HijriDateParts {
  day: number;
  month: number;
  year: number;
  monthNameAr: string;
  monthNameEn: string;
}

const HIJRI_MONTHS_AR = [
  '',
  'محرّم',
  'صفر',
  'ربيع الأول',
  'ربيع الآخر',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوّال',
  'ذو القعدة',
  'ذو الحجة',
];

const HIJRI_MONTHS_EN = [
  '',
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Ula',
  'Jumada al-Akhirah',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhu al-Qadah',
  'Dhu al-Hijjah',
];

export function getTodayLocalDateStamp(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

export function getHijriDatePartsOffline(date: Date = new Date()): HijriDateParts {
  const calendars = ['en-u-ca-islamic-umalqura', 'en-u-ca-islamic-civil', 'en-u-ca-islamic'];
  for (const cal of calendars) {
    try {
      const parts = new Intl.DateTimeFormat(cal, {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
      }).formatToParts(date);
      const day = Number(parts.find((p) => p.type === 'day')?.value);
      const month = Number(parts.find((p) => p.type === 'month')?.value);
      const year = Number(parts.find((p) => p.type === 'year')?.value);
      if (
        Number.isFinite(day) &&
        Number.isFinite(month) &&
        Number.isFinite(year) &&
        month >= 1 &&
        month <= 12
      ) {
        return {
          day,
          month,
          year,
          monthNameAr: HIJRI_MONTHS_AR[month] || '',
          monthNameEn: HIJRI_MONTHS_EN[month] || '',
        };
      }
    } catch {
      // try next calendar variant
    }
  }
  return {
    day: 1,
    month: 1,
    year: 1447,
    monthNameAr: 'محرّم',
    monthNameEn: 'Muharram',
  };
}

export interface HijriFastingStatus {
  hijri: HijriDateParts;
  isRamadan: boolean;
  isMondayOrThursday: boolean;
  isWhiteDay: boolean;
  isAshura: boolean;
  isArafah: boolean;
  isShawwalSixWindow: boolean;
  isSunnahFastingDay: boolean;
  isManualFastingToday: boolean;
  isFastingDayActive: boolean;
  isTomorrowSunnahFasting: boolean;
  tomorrowSunnahLabelAr: string;
  tomorrowSunnahLabelEn: string;
  occasionTitleAr: string;
  occasionTitleEn: string;
  virtueAr: string;
  virtueEn: string;
}

export function getHijriFastingStatus(
  date: Date = new Date(),
  manualFastingTodayDate: string | null = null
): HijriFastingStatus {
  const hijri = getHijriDatePartsOffline(date);
  const dow = date.getDay(); // 1 = Monday, 4 = Thursday
  const todayStamp = getTodayLocalDateStamp(date);

  const isRamadan = hijri.month === 9;
  const isMondayOrThursday = dow === 1 || dow === 4;
  const isWhiteDay = hijri.day >= 13 && hijri.day <= 15 && !isRamadan;
  const isAshura = hijri.month === 1 && (hijri.day === 9 || hijri.day === 10);
  const isArafah = hijri.month === 12 && hijri.day === 9;
  const isShawwalSixWindow = hijri.month === 10 && hijri.day >= 2;
  const isSunnahFastingDay = isMondayOrThursday || isWhiteDay || isAshura || isArafah;
  const isManualFastingToday = manualFastingTodayDate === todayStamp;
  const isFastingDayActive = isRamadan || isManualFastingToday;

  // Check tomorrow for gentle evening Suhoor / fasting reminder
  const tomorrow = new Date(date.getTime() + 86_400_000);
  const tomHijri = getHijriDatePartsOffline(tomorrow);
  const tomDow = tomorrow.getDay();
  let isTomorrowSunnahFasting = false;
  let tomorrowSunnahLabelAr = '';
  let tomorrowSunnahLabelEn = '';

  if (tomHijri.month === 9 && !isRamadan) {
    isTomorrowSunnahFasting = true;
    tomorrowSunnahLabelAr = 'غداً غُرّة شهر رمضان المبارك — لا تنسَ السحور ونية الصيام';
    tomorrowSunnahLabelEn = 'Tomorrow is the first day of Ramadan — prepare for Suhoor';
  } else if (tomHijri.month === 12 && tomHijri.day === 9) {
    isTomorrowSunnahFasting = true;
    tomorrowSunnahLabelAr = 'غداً يوم عرفة — صيامه يكفّر السنة الماضية والباقية';
    tomorrowSunnahLabelEn = 'Tomorrow is the Day of Arafah — a blessed fasting day';
  } else if (tomHijri.month === 1 && (tomHijri.day === 9 || tomHijri.day === 10)) {
    isTomorrowSunnahFasting = true;
    tomorrowSunnahLabelAr =
      tomHijri.day === 10
        ? 'غداً يوم عاشوراء — صيامه يكفّر السنة الماضية'
        : 'غداً تاسوعاء — سنة الصيام مع عاشوراء';
    tomorrowSunnahLabelEn = 'Tomorrow is Ashura / Tasua — recommended Sunnah fast';
  } else if (tomHijri.month !== 9 && tomHijri.day >= 13 && tomHijri.day <= 15) {
    isTomorrowSunnahFasting = true;
    tomorrowSunnahLabelAr = `غداً من الأيام البيض (${tomHijri.day} ${tomHijri.monthNameAr}) — صيامها كصيام الدهر`;
    tomorrowSunnahLabelEn = `Tomorrow is a White Day (${tomHijri.day} ${tomHijri.monthNameEn})`;
  } else if (tomDow === 1 || tomDow === 4) {
    isTomorrowSunnahFasting = true;
    tomorrowSunnahLabelAr =
      tomDow === 1
        ? 'غداً يوم الإثنين — تُرفع فيه الأعمال، فاستعد لصيام السنة والسحور'
        : 'غداً يوم الخميس — تُرفع فيه الأعمال، فاستعد لصيام السنة والسحور';
    tomorrowSunnahLabelEn =
      tomDow === 1
        ? 'Tomorrow is Monday — Sunnah fasting day'
        : 'Tomorrow is Thursday — Sunnah fasting day';
  }

  let occasionTitleAr = 'يوم مبارك — يمكنك تفعيل وضع صيام التطوع';
  let occasionTitleEn = 'Blessed Day — Enable Voluntary Fasting Mode';
  let virtueAr = '«مَن صامَ يَوماً في سَبيلِ اللهِ بَاعَدَ اللهُ وَجهَهُ عَنِ النَّارِ سَبعينَ خَريفاً» — متفق عليه';
  let virtueEn = '“Whoever fasts a single day for the sake of Allah, Allah keeps his face seventy autumns away from the Fire.”';

  if (isRamadan) {
    occasionTitleAr = `اليوم ${hijri.day} من شهر رمضان المبارك ${hijri.year} هـ`;
    occasionTitleEn = `Day ${hijri.day} of Blessed Ramadan ${hijri.year} AH`;
    virtueAr = '«مَن صامَ رَمَضانَ إيماناً واحتِساباً غُفِرَ له ما تَقَدَّمَ مِن ذَنبِه» — متفق عليه';
    virtueEn = '“Whoever fasts Ramadan out of faith and seeking reward will have his past sins forgiven.”';
  } else if (isArafah) {
    occasionTitleAr = 'اليوم يوم عرفة المبارك (٩ ذو الحجة)';
    occasionTitleEn = 'Blessed Day of Arafah (9 Dhu al-Hijjah)';
    virtueAr = '«صِيامُ يَومِ عَرَفَةَ أَحتَسِبُ على اللهِ أن يُكَفِّرَ السَّنَةَ التي قَبلَهُ والسَّنَةَ التي بَعدَهُ» — رواه مسلم';
    virtueEn = '“Fasting the Day of Arafah expiates the sins of the previous year and the coming year.”';
  } else if (isAshura) {
    occasionTitleAr = hijri.day === 10 ? 'اليوم يوم عاشوراء (١٠ محرم)' : 'اليوم تاسوعاء (٩ محرم)';
    occasionTitleEn = hijri.day === 10 ? 'Day of Ashura (10 Muharram)' : 'Day of Tasua (9 Muharram)';
    virtueAr = '«صِيامُ يَومِ عاشوراءَ أَحتَسِبُ على اللهِ أن يُكَفِّرَ السَّنَةَ التي قَبلَهُ» — رواه مسلم';
    virtueEn = '“Fasting the Day of Ashura expiates the sins of the preceding year.”';
  } else if (isWhiteDay) {
    occasionTitleAr = `الأيام البيض — ${hijri.day} ${hijri.monthNameAr} ${hijri.year} هـ`;
    occasionTitleEn = `White Days — ${hijri.day} ${hijri.monthNameEn} ${hijri.year} AH`;
    virtueAr = '«صِيامُ ثَلاثَةِ أيّامٍ مِن كُلِّ شَهرٍ صِيامُ الدَّهرِ كُلِّه» — متفق عليه';
    virtueEn = '“Fasting three days of every month is like fasting for a lifetime.”';
  } else if (isMondayOrThursday) {
    occasionTitleAr = dow === 1 ? 'صيام سُنّة يوم الإثنين' : 'صيام سُنّة يوم الخميس';
    occasionTitleEn = dow === 1 ? 'Monday Sunnah Fasting' : 'Thursday Sunnah Fasting';
    virtueAr = '«تُعرَضُ الأعمالُ يَومَ الإثنينِ والخَميسِ، فأُحِبُّ أن يُعرَضَ عَمَلي وأنا صائمٌ» — رواه الترمذي';
    virtueEn = '“Deeds are presented on Mondays and Thursdays, and I love for my deeds to be presented while I am fasting.”';
  } else if (isManualFastingToday) {
    occasionTitleAr = 'وضع الصيام مُفعَّل اليوم — تقبّل الله صيامك';
    occasionTitleEn = 'Fasting Mode Active Today — May Allah Accept Your Fast';
  }

  return {
    hijri,
    isRamadan,
    isMondayOrThursday,
    isWhiteDay,
    isAshura,
    isArafah,
    isShawwalSixWindow,
    isSunnahFastingDay,
    isManualFastingToday,
    isFastingDayActive,
    isTomorrowSunnahFasting,
    tomorrowSunnahLabelAr,
    tomorrowSunnahLabelEn,
    occasionTitleAr,
    occasionTitleEn,
    virtueAr,
    virtueEn,
  };
}

export const RAMADAN_IFTAR_DUA = {
  titleAr: 'دعاء الإفطار المأثور',
  titleEn: 'Authentic Iftar Supplication',
  textAr:
    'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ. اللَّهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ أَنْ تَغْفِرَ لِي.',
  textEn:
    'Thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
  sourceAr: 'رواه أبو داود وحسّنه الألباني — وللصائم عند فطره دعوة لا تُردّ',
  sourceEn: 'Narrated by Abu Dawud — The supplication of the fasting person at Iftar is not rejected.',
};

export const RAMADAN_SUHOOR_HADITH = {
  titleAr: 'بركة السحور',
  titleEn: 'Blessing of Suhoor',
  textAr: '«تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً» — متفق عليه',
  textEn: '“Take Suhoor, for indeed in Suhoor there is blessing.” (Bukhari & Muslim)',
};

export interface PreMaghribTrackItem {
  id: string;
  titleAr: string;
  titleEn: string;
  reciterAr: string;
  reciterEn: string;
  duration: string;
  url: string;
  isTenMinGem?: boolean;
}

/** Curated IDs prioritizing crisp 9–13 min gems + classic Egyptian Radio Ramadan Pre-Maghrib masterpieces */
const CURATED_PRE_MAGHRIB_IDS: string[] = [
  'minshawi-qalam-10min',
  'rifaat-ibrahim-rare',
  'rifaat-maidah-rare',
  'rifaat-fatiha-hajj',
  'ramadan-maghrib-rifaat-hud',
  'ramadan-maghrib-mustafa-maryam',
  'ramadan-maghrib-abdulbasit-imran',
  'ramadan-maghrib-banna-naml',
  'ramadan-maghrib-fashni-qaf',
  'ramadan-maghrib-naqshbandi-isra',
];

function rareTrackToPreMaghrib(track: RareConcertTrack): PreMaghribTrackItem {
  const mins = Number(track.duration.split(':')[0] || 30);
  return {
    id: track.id,
    titleAr: track.titleAr,
    titleEn: track.titleEn,
    reciterAr: track.masterAr,
    reciterEn: track.masterEn,
    duration: track.duration,
    url: getRareConcertStreamUrl(track),
    isTenMinGem: Number.isFinite(mins) && mins >= 8 && mins <= 15,
  };
}

export const PRE_MAGHRIB_CURATED_GEMS: PreMaghribTrackItem[] = CURATED_PRE_MAGHRIB_IDS.map((id) =>
  RARE_CONCERT_TRACKS.find((t) => t.id === id)
)
  .filter((t): t is RareConcertTrack => Boolean(t))
  .map(rareTrackToPreMaghrib);

export function getUserFavoriteRareRecitations(): PreMaghribTrackItem[] {
  return loadAudioPlaylist()
    .filter((item) => item.kind === 'rare_concert')
    .map((item) => ({
      id: item.id,
      titleAr: item.titleAr,
      titleEn: item.titleEn,
      reciterAr: item.artistAr,
      reciterEn: item.artistEn,
      duration: item.duration || '—',
      url: item.url,
    }));
}

/**
 * Picks the exact Pre-Maghrib Quran track according to the user's preference:
 * - 'auto_random': smart daily rotation across the curated Golden-Age gems
 * - 'favorites': picks from the user's starred Rare Recitations playlist (with fallback to curated gems)
 * - any explicit track ID: finds that exact Sheikh/Surah track
 */
export function pickPreMaghribTrack(mode: string = 'auto_random'): PreMaghribTrackItem {
  const pool = PRE_MAGHRIB_CURATED_GEMS;
  if (mode === 'favorites') {
    const favs = getUserFavoriteRareRecitations();
    if (favs.length > 0) {
      const idx = Math.floor(Math.random() * favs.length);
      return favs[idx];
    }
  }
  if (mode && mode !== 'auto_random' && mode !== 'favorites') {
    const exactCurated = pool.find((t) => t.id === mode);
    if (exactCurated) return exactCurated;
    const exactFav = getUserFavoriteRareRecitations().find((t) => t.id === mode);
    if (exactFav) return exactFav;
  }
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] || pool[0];
}
