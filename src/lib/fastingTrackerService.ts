/**
 * Al-Zahid Voluntary & Ramadan Fasting Tracker Service (100% Offline)
 * -------------------------------------------------------------------
 * Persists Sunnah fasting days (Mon/Thu, White Days, Ashura, Arafah),
 * Ramadan 30-day interactive log, 6 of Shawwal tracker, Qada (missed days) tracker,
 * and Suhoor / Iftar smart reminder preferences.
 */

import { getTodayKey } from './dailyTasksService';
import { getHijriDateInfo } from './hijriCalendarService';

export const FASTING_TRACKER_STORAGE_KEY = 'zahed_fasting_tracker_v1';

export interface FastingTrackerState {
  sunnahLoggedDates: string[]; // YYYY-MM-DD
  ramadanHijriYear: number;
  ramadanDaysCompleted: number[]; // 1..30
  shawwalDaysCompleted: number; // 0..6
  qadaOwed: number;
  qadaCompleted: number;
  suhoorAlertEnabled: boolean;
  iftarAlertEnabled: boolean;
  monThuEnabled: boolean;
  whiteDaysEnabled: boolean;
  seasonsEnabled: boolean;
  updatedAt: number;
}

export interface SunnahFastingGuide {
  id: string;
  titleAr: string;
  titleEn: string;
  scheduleAr: string;
  scheduleEn: string;
  virtueAr: string;
  virtueEn: string;
  sourceAr: string;
  sourceEn: string;
}

export interface FastingDuaItem {
  id: string;
  titleAr: string;
  titleEn: string;
  arabic: string;
  english: string;
  sourceAr: string;
  sourceEn: string;
}

export const SUNNAH_FASTING_GUIDES: SunnahFastingGuide[] = [
  {
    id: 'mon_thu',
    titleAr: 'صيام الاثنين والخميس',
    titleEn: 'Mondays & Thursdays',
    scheduleAr: 'أسبوعياً كل يوم اثنين وخميس',
    scheduleEn: 'Weekly every Monday & Thursday',
    virtueAr: 'تُعرض فيهما الأعمال على الله عز وجل، وكان النبي ﷺ يتحرى صيامهما ويقول: «أُحب أن يُعرض عملي وأنا صائم».',
    virtueEn: 'Deeds are presented to Allah on Mondays and Thursdays; the Prophet ﷺ loved for his deeds to be raised while fasting.',
    sourceAr: 'سنن الترمذي (حسن صحيح)',
    sourceEn: 'Jami at-Tirmidhi (Hasan Sahih)',
  },
  {
    id: 'white_days',
    titleAr: 'الأيام البيض (١٣، ١٤، ١٥ هجرياً)',
    titleEn: 'The Three White Days (13th, 14th, 15th)',
    scheduleAr: 'ثلاثة أيام من كل شهر هجري عند اكتمال القمر',
    scheduleEn: 'Three days each Hijri month during full moon',
    virtueAr: '«صيام ثلاثة أيام من كل شهر صيام الدهر كله»؛ لأن الحسنة بعشر أمثالها.',
    virtueEn: '"Fasting three days of every month is like fasting for a lifetime" — as every good deed is multiplied tenfold.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
  },
  {
    id: 'shawwal_six',
    titleAr: 'الست من شوال',
    titleEn: 'Six Days of Shawwal',
    scheduleAr: 'ستة أيام متفرقة أو متتابعة بعد عيد الفطر في شوال',
    scheduleEn: 'Six days (consecutive or separate) in Shawwal after Eid al-Fitr',
    virtueAr: '«من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر».',
    virtueEn: '"Whoever fasts Ramadan and follows it with six days of Shawwal, it is as if they fasted the entire year."',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
  {
    id: 'arafah',
    titleAr: 'يوم عرفة (٩ ذي الحجة)',
    titleEn: 'Day of Arafah (9th Dhul-Hijjah)',
    scheduleAr: 'التاسع من ذي الحجة لغير الحاج',
    scheduleEn: '9th of Dhul-Hijjah (for non-pilgrims)',
    virtueAr: '«صيام يوم عرفة أحتسب على الله أن يكفّر السنة التي قبله والسنة التي بعده».',
    virtueEn: '"Fasting the Day of Arafah expiates the minor sins of the previous year and the coming year."',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
  {
    id: 'ashura',
    titleAr: 'تاسوعاء وعاشوراء (٩ و١٠ المحرم)',
    titleEn: 'Tasu’a & Ashura (9th & 10th Muharram)',
    scheduleAr: 'العاشر من المحرم ويُستحب صيام التاسع معه',
    scheduleEn: '10th of Muharram (recommended together with the 9th)',
    virtueAr: '«صيام يوم عاشوراء أحتسب على الله أن يكفّر السنة التي قبله».',
    virtueEn: '"Fasting the Day of Ashura expiates the minor sins of the preceding year."',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
];

export const FASTING_DUAS: FastingDuaItem[] = [
  {
    id: 'iftar_sahih',
    titleAr: 'دعاء الإفطار الثابت عن النبي ﷺ',
    titleEn: 'Authentic Iftar Dua of the Prophet ﷺ',
    arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ',
    english: 'The thirst has gone, the veins are moistened, and the reward is assured, if Allah wills.',
    sourceAr: 'سنن أبي داود (حسن) · معتمد الأزهر الشريف',
    sourceEn: 'Sunan Abi Dawud (Hasan)',
  },
  {
    id: 'iftar_blessing',
    titleAr: 'دعاء عام عند الإفطار',
    titleEn: 'Supplication Upon Breaking Fast',
    arabic: 'اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ، اللَّهُمَّ تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    english: 'O Allah, for You I have fasted and upon Your provision I break my fast. Accept from us; You are the All-Hearing, All-Knowing.',
    sourceAr: 'من الأدعية المأثورة عند الإفطار · دار الإفتاء المصرية',
    sourceEn: 'Well-known traditional Iftar supplication',
  },
  {
    id: 'suhoor_virtue',
    titleAr: 'بركة السحور ونية الصيام',
    titleEn: 'Blessing of Suhoor',
    arabic: 'تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً — اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَأَعِنَّا عَلَى صِيَامِ يَوْمِنَا هَذَا وَقِيَامِهِ',
    english: 'Take the pre-dawn meal (Suhoor), for indeed there is blessing in Suhoor. O Allah, bless our sustenance and aid us in fasting today.',
    sourceAr: 'متفق عليه (البخاري ومسلم)',
    sourceEn: 'Sahih al-Bukhari & Sahih Muslim',
  },
  {
    id: 'qadr_dua',
    titleAr: 'دعاء العشر الأواخر وليلة القدر',
    titleEn: 'Supplication of the Last Ten Nights & Laylatul Qadr',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    english: 'O Allah, You are Pardoning and love to pardon, so pardon me.',
    sourceAr: 'سنن الترمذي وابن ماجه (صحيح)',
    sourceEn: 'Jami at-Tirmidhi & Sunan Ibn Majah (Sahih)',
  },
];

export interface TodayFastingContext {
  isFastingDay: boolean;
  reasonAr: string;
  reasonEn: string;
}

export function isForbiddenFastingDay(hijriMonth: number, hijriDay: number): boolean {
  // Eid al-Fitr (1 Shawwal) & Eid al-Adha + Days of Tashreeq (10-13 Dhul-Hijjah)
  if (hijriMonth === 10 && hijriDay === 1) return true;
  if (hijriMonth === 12 && hijriDay >= 10 && hijriDay <= 13) return true;
  return false;
}

/**
 * Determines whether today is an actual fasting day based on:
 *  - Obligatory Ramadan (Hijri month 9)
 *  - Explicitly logged fast for today
 *  - Recognized Islamic fasting seasons (6 of Shawwal, 1st Rajab, Arafah & 1-9 Dhul-Hijjah, Tasu'a & Ashura)
 *  - The Three White Days (13, 14, 15 Hijri)
 *  - User's opted-in weekly Monday & Thursday schedule
 * Never triggers on forbidden days (Eid al-Fitr, Eid al-Adha, Tashreeq) or ordinary non-fasting days.
 */
export function getTodayFastingContext(
  state: FastingTrackerState,
  now: Date = new Date()
): TodayFastingContext {
  const hijri = getHijriDateInfo(now);

  if (isForbiddenFastingDay(hijri.month, hijri.day)) {
    return { isFastingDay: false, reasonAr: '', reasonEn: '' };
  }

  // 1. Month of Ramadan (always a fasting day)
  if (hijri.month === 9) {
    return {
      isFastingDay: true,
      reasonAr: `شهر رمضان المبارك (${hijri.day} رمضان)`,
      reasonEn: `Blessed Month of Ramadan (Day ${hijri.day})`,
    };
  }

  // 2. User manually marked today as fasting
  if (isFastingTodayLogged(state)) {
    return {
      isFastingDay: true,
      reasonAr: 'صيامك المسجّل اليوم',
      reasonEn: 'Your logged fast today',
    };
  }

  // 3. Recognized Islamic fasting seasons
  if (state.seasonsEnabled) {
    if (hijri.month === 10 && hijri.day >= 2 && hijri.day <= 7) {
      return {
        isFastingDay: true,
        reasonAr: 'الست من شوال',
        reasonEn: 'Six Days of Shawwal',
      };
    }
    if (hijri.month === 12 && hijri.day === 9) {
      return {
        isFastingDay: true,
        reasonAr: 'يوم عرفة المبارك',
        reasonEn: 'Day of Arafah',
      };
    }
    if (hijri.month === 12 && hijri.day >= 1 && hijri.day <= 8) {
      return {
        isFastingDay: true,
        reasonAr: 'عشر ذي الحجة المباركة',
        reasonEn: 'First Ten Days of Dhul-Hijjah',
      };
    }
    if (hijri.month === 1 && (hijri.day === 9 || hijri.day === 10)) {
      return {
        isFastingDay: true,
        reasonAr: hijri.day === 10 ? 'يوم عاشوراء' : 'يوم تاسوعاء',
        reasonEn: hijri.day === 10 ? 'Day of Ashura' : 'Day of Tasu’a',
      };
    }
    if (hijri.month === 7 && hijri.day === 1) {
      return {
        isFastingDay: true,
        reasonAr: 'أول شهر رجب الحرام',
        reasonEn: 'First Day of Rajab',
      };
    }
  }

  // 4. Three White Days (13, 14, 15 of every Hijri month)
  if (state.whiteDaysEnabled && (hijri.day === 13 || hijri.day === 14 || hijri.day === 15)) {
    return {
      isFastingDay: true,
      reasonAr: `الأيام البيض (${hijri.day} ${hijri.monthNameAr})`,
      reasonEn: `White Days (${hijri.day} ${hijri.monthNameEn})`,
    };
  }

  // 5. User opted-in Monday & Thursday Sunnah schedule
  const dow = now.getDay(); // 1 = Monday, 4 = Thursday
  if (state.monThuEnabled && (dow === 1 || dow === 4)) {
    return {
      isFastingDay: true,
      reasonAr: dow === 1 ? 'صيام يوم الاثنين (حسب جدولك)' : 'صيام يوم الخميس (حسب جدولك)',
      reasonEn: dow === 1 ? 'Monday Sunnah Fast (Your Schedule)' : 'Thursday Sunnah Fast (Your Schedule)',
    };
  }

  return { isFastingDay: false, reasonAr: '', reasonEn: '' };
}

export function createDefaultFastingState(): FastingTrackerState {
  const hijri = getHijriDateInfo(new Date());
  return {
    sunnahLoggedDates: [],
    ramadanHijriYear: hijri.year,
    ramadanDaysCompleted: [],
    shawwalDaysCompleted: 0,
    qadaOwed: 0,
    qadaCompleted: 0,
    suhoorAlertEnabled: true,
    iftarAlertEnabled: true,
    monThuEnabled: false,
    whiteDaysEnabled: true,
    seasonsEnabled: true,
    updatedAt: Date.now(),
  };
}

export function loadFastingTrackerState(): FastingTrackerState {
  const fallback = createDefaultFastingState();
  try {
    const raw = localStorage.getItem(FASTING_TRACKER_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<FastingTrackerState>;
    return {
      sunnahLoggedDates: Array.isArray(parsed.sunnahLoggedDates)
        ? parsed.sunnahLoggedDates.filter((d): d is string => typeof d === 'string')
        : [],
      ramadanHijriYear:
        typeof parsed.ramadanHijriYear === 'number' && parsed.ramadanHijriYear > 1400
          ? parsed.ramadanHijriYear
          : fallback.ramadanHijriYear,
      ramadanDaysCompleted: Array.isArray(parsed.ramadanDaysCompleted)
        ? parsed.ramadanDaysCompleted.filter(
            (n): n is number => typeof n === 'number' && n >= 1 && n <= 30
          )
        : [],
      shawwalDaysCompleted:
        typeof parsed.shawwalDaysCompleted === 'number'
          ? Math.min(6, Math.max(0, Math.round(parsed.shawwalDaysCompleted)))
          : 0,
      qadaOwed:
        typeof parsed.qadaOwed === 'number' ? Math.max(0, Math.round(parsed.qadaOwed)) : 0,
      qadaCompleted:
        typeof parsed.qadaCompleted === 'number'
          ? Math.max(0, Math.round(parsed.qadaCompleted))
          : 0,
      suhoorAlertEnabled:
        typeof parsed.suhoorAlertEnabled === 'boolean' ? parsed.suhoorAlertEnabled : true,
      iftarAlertEnabled:
        typeof parsed.iftarAlertEnabled === 'boolean' ? parsed.iftarAlertEnabled : true,
      monThuEnabled:
        typeof parsed.monThuEnabled === 'boolean' ? parsed.monThuEnabled : false,
      whiteDaysEnabled:
        typeof parsed.whiteDaysEnabled === 'boolean' ? parsed.whiteDaysEnabled : true,
      seasonsEnabled:
        typeof parsed.seasonsEnabled === 'boolean' ? parsed.seasonsEnabled : true,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return fallback;
  }
}

export function saveFastingTrackerState(state: FastingTrackerState): void {
  const next: FastingTrackerState = { ...state, updatedAt: Date.now() };
  try {
    localStorage.setItem(FASTING_TRACKER_STORAGE_KEY, JSON.stringify(next));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:fasting-changed', { detail: next }));
    }
  } catch {
    // ignore
  }
}

export function isFastingTodayLogged(state: FastingTrackerState): boolean {
  return state.sunnahLoggedDates.includes(getTodayKey());
}

export function getTotalFastingDaysCount(state: FastingTrackerState): number {
  return (
    state.sunnahLoggedDates.length +
    state.ramadanDaysCompleted.length +
    state.shawwalDaysCompleted +
    state.qadaCompleted
  );
}
