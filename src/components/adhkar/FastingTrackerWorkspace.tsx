import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BellOff,
  Check,
  CheckCircle2,
  Clock,
  Minus,
  Moon,
  Palette,
  Plus,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { getTodayKey } from '../../lib/dailyTasksService';
import {
  FASTING_DUAS,
  getTodayFastingContext,
  getTotalFastingDaysCount,
  isFastingTodayLogged,
  loadFastingTrackerState,
  saveFastingTrackerState,
  SUNNAH_FASTING_GUIDES,
  type FastingTrackerState,
} from '../../lib/fastingTrackerService';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';
import {
  calculatePrayerTimesOffline,
  formatPrayerHour,
  getDatePartsInOffset,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
} from '../../lib/prayerTimesService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  loadWorshipPrefs,
  playBeadTick,
  playCompletionChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

type FastingSubTab = 'sunnah' | 'ramadan' | 'qada' | 'duas';

interface FastingCopy {
  badge: string;
  title: string;
  suhoorEnds: string;
  iftarAt: string;
  logTodayBtn: string;
  loggedToday: string;
  savedToast: string;
  suhoorAlert: string;
  iftarAlert: string;
  tabSunnah: string;
  tabRamadan: string;
  tabQada: string;
  tabDuas: string;
  shawwalTitle: string;
  shawwalProgress: (done: number) => string;
  ramadanTitle: (year: number) => string;
  ramadanProgress: (done: number) => string;
  ramadanOddHint: string;
  qadaTitle: string;
  qadaOwedLabel: string;
  qadaDoneLabel: string;
  qadaRemainingLabel: string;
  qadaMarkOne: string;
  designCard: string;
  resetLabel: string;
}

const FASTING_COPY: Record<AppLocale, FastingCopy> = {
  ar: {
    badge: 'متابع الصيام التطوعي ورمضان · يعمل أوفلاين',
    title: 'صيامك اليوم ومواقيت السحور والإفطار',
    suhoorEnds: 'نهاية السحور (الفجر)',
    iftarAt: 'موعد الإفطار (المغرب)',
    logTodayBtn: 'سجّل صيام اليوم ✓',
    loggedToday: 'تم تسجيل صيام اليوم ✓',
    savedToast: 'تم الحفظ ✓',
    suhoorAlert: 'تنبيه السحور (قبل الفجر بـ ٤٥ د)',
    iftarAlert: 'تنبيه الإفطار (عند أذان المغرب)',
    tabSunnah: 'صيام التطوع والسنن',
    tabRamadan: 'جدول رمضان (٣٠ يوماً)',
    tabQada: 'قضاء الأيام الفائتة',
    tabDuas: 'أدعية الإفطار والسحور',
    shawwalTitle: 'متابعة الست من شوال',
    shawwalProgress: (d) => `أتممت ${d} من ٦ أيام`,
    ramadanTitle: (y) => `جدول صيام شهر رمضان المبارك (${y} هـ)`,
    ramadanProgress: (d) => `أتممت ${d} من ٣٠ يوماً`,
    ramadanOddHint: 'الليالي الوترية من العشر الأواخر مميّزة بالذهبي لتحرّي ليلة القدر.',
    qadaTitle: 'متابعة قضاء أيام رمضان الفائتة',
    qadaOwedLabel: 'إجمالي أيام القضاء',
    qadaDoneLabel: 'أيام تم قضاؤها',
    qadaRemainingLabel: 'المتبقي للقضاء',
    qadaMarkOne: 'تم قضاء يوم اليوم ✓',
    designCard: 'صمّم بطاقة صيام',
    resetLabel: 'تصفير',
  },
  en: {
    badge: 'Voluntary & Ramadan Fasting Tracker · Offline',
    title: 'Today’s Fast, Suhoor & Iftar Times',
    suhoorEnds: 'Suhoor Ends (Fajr)',
    iftarAt: 'Iftar Time (Maghrib)',
    logTodayBtn: 'Log Today’s Fast ✓',
    loggedToday: 'Today’s Fast Logged ✓',
    savedToast: 'Saved ✓',
    suhoorAlert: 'Suhoor Alert (45m before Fajr)',
    iftarAlert: 'Iftar Alert (at Maghrib)',
    tabSunnah: 'Sunnah Fasting',
    tabRamadan: 'Ramadan 30 Days',
    tabQada: 'Missed Days (Qada)',
    tabDuas: 'Iftar & Suhoor Duas',
    shawwalTitle: 'Six Days of Shawwal Tracker',
    shawwalProgress: (d) => `${d} of 6 days completed`,
    ramadanTitle: (y) => `Ramadan Fasting Log (${y} AH)`,
    ramadanProgress: (d) => `${d} of 30 days completed`,
    ramadanOddHint: 'Odd nights of the last 10 days are highlighted in gold for Laylatul Qadr.',
    qadaTitle: 'Make-Up Fasting Days (Qada)',
    qadaOwedLabel: 'Total Missed Days',
    qadaDoneLabel: 'Days Made Up',
    qadaRemainingLabel: 'Remaining',
    qadaMarkOne: 'Log 1 Made-Up Day ✓',
    designCard: 'Design Card',
    resetLabel: 'Reset',
  },
  es: {
    badge: 'Seguidor de Ayuno Voluntario y Ramadán · Sin conexión',
    title: 'Tu Ayuno de Hoy y Horarios de Suhoor e Iftar',
    suhoorEnds: 'Fin del Suhoor (Fajr)',
    iftarAt: 'Hora del Iftar (Maghrib)',
    logTodayBtn: 'Registrar ayuno de hoy ✓',
    loggedToday: 'Ayuno de hoy registrado ✓',
    savedToast: 'Guardado ✓',
    suhoorAlert: 'Alerta Suhoor (45m antes del Fajr)',
    iftarAlert: 'Alerta Iftar (al Maghrib)',
    tabSunnah: 'Ayuno Sunnah',
    tabRamadan: 'Ramadán 30 días',
    tabQada: 'Días pendientes (Qada)',
    tabDuas: 'Súplicas de Iftar y Suhoor',
    shawwalTitle: 'Seis días de Shawwal',
    shawwalProgress: (d) => `${d} de 6 días completados`,
    ramadanTitle: (y) => `Registro de Ramadán (${y} H)`,
    ramadanProgress: (d) => `${d} de 30 días completados`,
    ramadanOddHint: 'Las noches impares de los últimos 10 días están resaltadas en dorado.',
    qadaTitle: 'Reposición de días pendientes (Qada)',
    qadaOwedLabel: 'Total pendientes',
    qadaDoneLabel: 'Días repuestos',
    qadaRemainingLabel: 'Restantes',
    qadaMarkOne: 'Registrar 1 día repuesto ✓',
    designCard: 'Diseñar tarjeta',
    resetLabel: 'Reiniciar',
  },
  fr: {
    badge: 'Suivi du Jeûne Sounna & Ramadan · Hors-ligne',
    title: 'Jeûne du Jour, Souhour & Iftar',
    suhoorEnds: 'Fin du Souhour (Fajr)',
    iftarAt: 'Heure de l’Iftar (Maghrib)',
    logTodayBtn: 'Enregistrer le jeûne ✓',
    loggedToday: 'Jeûne enregistré ✓',
    savedToast: 'Enregistré ✓',
    suhoorAlert: 'Alerte Souhour (-45 min)',
    iftarAlert: 'Alerte Iftar (Maghrib)',
    tabSunnah: 'Jeûnes Sounna',
    tabRamadan: 'Ramadan (30 jours)',
    tabQada: 'Jours à rattraper',
    tabDuas: 'Invocations',
    shawwalTitle: 'Les 6 Jours de Chawwal',
    shawwalProgress: (d) => `${d} sur 6 jours`,
    ramadanTitle: (y) => `Calendrier du Ramadan (${y} H)`,
    ramadanProgress: (d) => `${d} sur 30 jours`,
    ramadanOddHint: 'Les nuits impaires des 10 derniers jours sont marquées en or.',
    qadaTitle: 'Rattrapage des jours manqués (Qada)',
    qadaOwedLabel: 'Jours à rattraper',
    qadaDoneLabel: 'Jours rattrapés',
    qadaRemainingLabel: 'Restants',
    qadaMarkOne: 'Valider 1 jour ✓',
    designCard: 'Créer une carte',
    resetLabel: 'Réinitialiser',
  },
  nl: {
    badge: 'Vasten & Ramadan Tracker · Offline',
    title: 'Vasten Vandaag, Suhoor & Iftar',
    suhoorEnds: 'Einde Suhoor (Fajr)',
    iftarAt: 'Iftar-tijd (Maghrib)',
    logTodayBtn: 'Vasten registreren ✓',
    loggedToday: 'Vandaag geregistreerd ✓',
    savedToast: 'Opgeslagen ✓',
    suhoorAlert: 'Suhoor-melding (45m voor Fajr)',
    iftarAlert: 'Iftar-melding (bij Maghrib)',
    tabSunnah: 'Soenna Vasten',
    tabRamadan: 'Ramadan (30 dagen)',
    tabQada: 'Inhaaldagen (Qada)',
    tabDuas: 'Smeekbeden',
    shawwalTitle: 'Zes Dagen van Shawwal',
    shawwalProgress: (d) => `${d} van 6 dagen`,
    ramadanTitle: (y) => `Ramadan Vastenschema (${y} H)`,
    ramadanProgress: (d) => `${d} van 30 dagen`,
    ramadanOddHint: 'Oneven nachten van de laatste 10 dagen zijn goud gemarkeerd.',
    qadaTitle: 'Inhaaldagen bijhouden (Qada)',
    qadaOwedLabel: 'Totaal in te halen',
    qadaDoneLabel: 'Ingehaald',
    qadaRemainingLabel: 'Resterend',
    qadaMarkOne: '1 dag ingehaald ✓',
    designCard: 'Ontwerp kaart',
    resetLabel: 'Resetten',
  },
  de: {
    badge: 'Fasten- & Ramadan-Tracker · Offline',
    title: 'Heutiges Fasten, Suhoor & Iftar',
    suhoorEnds: 'Suhoor-Ende (Fadschr)',
    iftarAt: 'Iftar-Zeit (Maghrib)',
    logTodayBtn: 'Heutiges Fasten speichern ✓',
    loggedToday: 'Heute erfasst ✓',
    savedToast: 'Gespeichert ✓',
    suhoorAlert: 'Suhoor-Wecker (45 Min vorher)',
    iftarAlert: 'Iftar-Hinweis (bei Maghrib)',
    tabSunnah: 'Sunnah-Fasten',
    tabRamadan: 'Ramadan (30 Tage)',
    tabQada: 'Nachholtage (Qada)',
    tabDuas: 'Bittgebete',
    shawwalTitle: 'Sechs Tage im Schawwal',
    shawwalProgress: (d) => `${d} von 6 Tagen`,
    ramadanTitle: (y) => `Ramadan-Fastenplan (${y} H)`,
    ramadanProgress: (d) => `${d} von 30 Tagen`,
    ramadanOddHint: 'Ungerade Nächte der letzten 10 Tage sind golden markiert.',
    qadaTitle: 'Nachzuholende Fastentage (Qada)',
    qadaOwedLabel: 'Gesamt nachzuholen',
    qadaDoneLabel: 'Nachgeholt',
    qadaRemainingLabel: 'Verbleibend',
    qadaMarkOne: '1 Tag nachgeholt ✓',
    designCard: 'Karte gestalten',
    resetLabel: 'Zurücksetzen',
  },
  tr: {
    badge: 'Nafile ve Ramazan Oruç Takibi · Çevrimdışı',
    title: 'Bugünkü Oruç, Sahur ve İftar Vakitleri',
    suhoorEnds: 'İmsak / Sahur Sonu',
    iftarAt: 'İftar Vakti (Akşam)',
    logTodayBtn: 'Bugünkü Orucu Kaydet ✓',
    loggedToday: 'Bugün Kaydedildi ✓',
    savedToast: 'Kaydedildi ✓',
    suhoorAlert: 'Sahur Hatırlatıcısı (45 dk önce)',
    iftarAlert: 'İftar Hatırlatıcısı (Akşam)',
    tabSunnah: 'Sünnet Oruçlar',
    tabRamadan: 'Ramazan (30 Gün)',
    tabQada: 'Kaza Oruçları',
    tabDuas: 'İftar & Sahur Duaları',
    shawwalTitle: 'Şevval Ayı 6 Gün Orucu',
    shawwalProgress: (d) => `6 günden ${d} gün tamamlandı`,
    ramadanTitle: (y) => `Ramazan Oruç Çizelgesi (${y} H)`,
    ramadanProgress: (d) => `30 günden ${d} gün tamamlandı`,
    ramadanOddHint: 'Son 10 gecedeki tek geceler Kadir Gecesi için altın renkle işaretlidir.',
    qadaTitle: 'Kaza Orucu Takibi',
    qadaOwedLabel: 'Toplam Kaza',
    qadaDoneLabel: 'Tutulan',
    qadaRemainingLabel: 'Kalan',
    qadaMarkOne: '1 Kaza Orucu Tamamlandı ✓',
    designCard: 'Kart Tasarla',
    resetLabel: 'Sıfırla',
  },
  id: {
    badge: 'Pelacak Puasa Sunnah & Ramadan · Offline',
    title: 'Puasa Hari Ini, Sahur & Berbuka',
    suhoorEnds: 'Batas Sahur (Subuh)',
    iftarAt: 'Waktu Berbuka (Magrib)',
    logTodayBtn: 'Catat Puasa Hari Ini ✓',
    loggedToday: 'Puasa Hari Ini Tercatat ✓',
    savedToast: 'Tersimpan ✓',
    suhoorAlert: 'Pengingat Sahur (45m sebelum Subuh)',
    iftarAlert: 'Pengingat Berbuka (Saat Magrib)',
    tabSunnah: 'Puasa Sunnah',
    tabRamadan: 'Ramadan (30 Hari)',
    tabQada: 'Qadha Puasa',
    tabDuas: 'Doa Berbuka & Sahur',
    shawwalTitle: 'Puasa 6 Hari Syawal',
    shawwalProgress: (d) => `${d} dari 6 hari selesai`,
    ramadanTitle: (y) => `Jadwal Puasa Ramadan (${y} H)`,
    ramadanProgress: (d) => `${d} dari 30 hari selesai`,
    ramadanOddHint: 'Malam ganjil 10 hari terakhir ditandai emas untuk Lailatul Qadar.',
    qadaTitle: 'Pelacak Qadha Puasa Ramadan',
    qadaOwedLabel: 'Total Utang Puasa',
    qadaDoneLabel: 'Sudah Diganti',
    qadaRemainingLabel: 'Sisa Qadha',
    qadaMarkOne: 'Catat 1 Hari Qadha ✓',
    designCard: 'Desain Kartu',
    resetLabel: 'Reset',
  },
  it: {
    badge: 'Tracker Digiuno Sunnah & Ramadan · Offline',
    title: 'Digiuno di Oggi, Suhoor e Iftar',
    suhoorEnds: 'Fine Suhoor (Fajr)',
    iftarAt: 'Orario Iftar (Maghrib)',
    logTodayBtn: 'Registra digiuno ✓',
    loggedToday: 'Registrato oggi ✓',
    savedToast: 'Salvato ✓',
    suhoorAlert: 'Avviso Suhoor (45 min prima)',
    iftarAlert: 'Avviso Iftar (al Maghrib)',
    tabSunnah: 'Digiuni Sunnah',
    tabRamadan: 'Ramadan (30 giorni)',
    tabQada: 'Giorni da recuperare',
    tabDuas: 'Invocazioni',
    shawwalTitle: 'Sei Giorni di Shawwal',
    shawwalProgress: (d) => `${d} di 6 giorni`,
    ramadanTitle: (y) => `Calendario Ramadan (${y} H)`,
    ramadanProgress: (d) => `${d} di 30 giorni`,
    ramadanOddHint: 'Le notti dispari degli ultimi 10 giorni sono evidenziate in oro.',
    qadaTitle: 'Recupero giorni di Ramadan (Qada)',
    qadaOwedLabel: 'Giorni da recuperare',
    qadaDoneLabel: 'Recuperati',
    qadaRemainingLabel: 'Rimanenti',
    qadaMarkOne: 'Segna 1 giorno ✓',
    designCard: 'Crea scheda',
    resetLabel: 'Ripristina',
  },
};

export const FastingTrackerWorkspace: React.FC = () => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = FASTING_COPY[locale] || FASTING_COPY.ar;

  const [state, setState] = useState<FastingTrackerState>(() => loadFastingTrackerState());
  const [subTab, setSubTab] = useState<FastingSubTab>('sunnah');
  const [savedFlag, setSavedFlag] = useState<string | null>(null);
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  useEffect(() => {
    const onExternal = () => setState(loadFastingTrackerState());
    window.addEventListener('zahed:fasting-changed', onExternal);
    window.addEventListener('storage', onExternal);
    const timer = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => {
      window.removeEventListener('zahed:fasting-changed', onExternal);
      window.removeEventListener('storage', onExternal);
      window.clearInterval(timer);
    };
  }, []);

  const hijri = useMemo(() => getHijriDateInfo(nowTick), [nowTick]);
  const todayFastingCtx = useMemo(
    () => getTodayFastingContext(state, nowTick),
    [state, nowTick]
  );

  // Live Fajr & Maghrib from offline astronomy engine — only shown as Suhoor/Iftar on actual fasting days
  const fastingTimes = useMemo(() => {
    const loc = loadSavedPrayerLocation();
    const ctx = resolveActivePrayerContext(loc, nowTick);
    const schedule = calculatePrayerTimesOffline(
      nowTick,
      ctx.lat,
      ctx.lng,
      ctx.tzOffset,
      ctx.method,
      ctx.asrSchool
    );
    const { hoursFloat: nowHours } = getDatePartsInOffset(nowTick, ctx.tzOffset);
    const isDaytimeFast = nowHours >= schedule.fajr && nowHours < schedule.maghrib;
    const targetHours = isDaytimeFast ? schedule.maghrib : schedule.fajr;
    let diffHours = targetHours - nowHours;
    if (diffHours < 0) diffHours += 24;
    const remH = Math.floor(diffHours);
    const remM = Math.floor((diffHours - remH) * 60);

    return {
      cityLabel: isAr ? ctx.cityLabelAr : ctx.cityLabelEn,
      fajrFormatted: formatPrayerHour(schedule.fajr, isAr),
      maghribFormatted: formatPrayerHour(schedule.maghrib, isAr),
      isDaytimeFast,
      countdownLabel: todayFastingCtx.isFastingDay
        ? isAr
          ? `${isDaytimeFast ? 'متبقي على الإفطار' : 'متبقي على الفجر'}: ${remH} س ${remM} د`
          : `${isDaytimeFast ? 'Until Iftar' : 'Until Fajr'}: ${remH}h ${remM}m`
        : isAr
          ? 'اليوم يوم عادي (لا يوجد تنبيه إفطار)'
          : 'Regular day (no Iftar alert)',
    };
  }, [nowTick, isAr, todayFastingCtx.isFastingDay]);

  const commitState = (updater: (prev: FastingTrackerState) => FastingTrackerState, toastTag?: string) => {
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    setState((prev) => {
      const next = updater(prev);
      saveFastingTrackerState(next);
      return next;
    });
    if (prefs.soundEnabled) playBeadTick('tap');
    triggerGentleVibration(prefs.vibrateEnabled, 16);
    if (toastTag) {
      setSavedFlag(toastTag);
      window.setTimeout(() => setSavedFlag((c) => (c === toastTag ? null : c)), 1600);
    }
  };

  const todayLogged = isFastingTodayLogged(state);
  const totalLogged = getTotalFastingDaysCount(state);
  const qadaRemaining = Math.max(0, state.qadaOwed - state.qadaCompleted);

  const toggleTodayFast = () => {
    const today = getTodayKey();
    const prefs = loadWorshipPrefs();
    commitState((prev) => {
      const exists = prev.sunnahLoggedDates.includes(today);
      const nextDates = exists
        ? prev.sunnahLoggedDates.filter((d) => d !== today)
        : [...prev.sunnahLoggedDates, today];
      if (!exists && prefs.soundEnabled) playCompletionChime();
      return { ...prev, sunnahLoggedDates: nextDates };
    }, 'today');
  };

  const toggleRamadanDay = (day: number) => {
    commitState((prev) => {
      const exists = prev.ramadanDaysCompleted.includes(day);
      const nextDays = exists
        ? prev.ramadanDaysCompleted.filter((d) => d !== day)
        : [...prev.ramadanDaysCompleted, day].sort((a, b) => a - b);
      return { ...prev, ramadanDaysCompleted: nextDays };
    }, `ramadan_${day}`);
  };

  const handleDesignFastingCard = (kickerAr: string, kickerEn: string, textAr: string, textEn: string, srcAr: string, srcEn: string) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? kickerAr : kickerEn,
        mainText: isAr ? textAr : textEn,
        source: isAr ? srcAr : srcEn,
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <div className="space-y-5">
      {/* Live Suhoor & Iftar Hero Banner */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-gold)]">
              <Moon className="w-3.5 h-3.5" />
              <span>{copy.badge}</span>
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
              {copy.title}
            </h3>
            <p className="text-xs text-[var(--zahed-ivory)]/80 tabular-nums">
              {isAr ? hijri.formattedAr : hijri.formattedEn} · {fastingTimes.cityLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTodayFast}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-all ${
              savedFlag === 'today'
                ? 'bg-emerald-600 text-white shadow-md'
                : todayLogged
                  ? 'bg-emerald-600/90 text-white'
                  : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95'
            }`}
          >
            {savedFlag === 'today' ? (
              <>
                <Check className="w-4 h-4" />
                <span>{copy.savedToast}</span>
              </>
            ) : todayLogged ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{copy.loggedToday}</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                <span>{copy.logTodayBtn}</span>
              </>
            )}
          </button>
        </div>

        {/* Live Fajr / Maghrib Timing Strip (adapts labels to actual fasting days vs ordinary days) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-black/25 border border-white/10 p-3 space-y-0.5">
            <div className="text-[11px] text-white/75 inline-flex items-center gap-1">
              <Moon className="w-3 h-3 text-[var(--zahed-gold)]" />
              <span>
                {todayFastingCtx.isFastingDay
                  ? copy.suhoorEnds
                  : isAr
                    ? 'أذان الفجر'
                    : 'Fajr Prayer'}
              </span>
            </div>
            <div className="font-editorial text-lg font-bold tabular-nums text-[var(--zahed-gold)]">
              {fastingTimes.fajrFormatted}
            </div>
          </div>

          <div className="rounded-xl bg-black/25 border border-white/10 p-3 space-y-0.5">
            <div className="text-[11px] text-white/75 inline-flex items-center gap-1">
              <Sun className="w-3 h-3 text-[var(--zahed-gold)]" />
              <span>
                {todayFastingCtx.isFastingDay
                  ? copy.iftarAt
                  : isAr
                    ? 'أذان المغرب'
                    : 'Maghrib Prayer'}
              </span>
            </div>
            <div className="font-editorial text-lg font-bold tabular-nums text-[var(--zahed-gold)]">
              {fastingTimes.maghribFormatted}
            </div>
          </div>

          <div className="rounded-xl bg-black/25 border border-white/10 p-3 space-y-0.5">
            <div className="text-[11px] text-white/75 inline-flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-300" />
              <span>
                {todayFastingCtx.isFastingDay
                  ? isAr
                    ? todayFastingCtx.reasonAr
                    : todayFastingCtx.reasonEn
                  : isAr
                    ? `إجمالي صيامك المسجّل: ${totalLogged}`
                    : `Total logged: ${totalLogged}`}
              </span>
            </div>
            <div className="text-xs sm:text-sm font-bold tabular-nums text-white">
              {fastingTimes.countdownLabel}
            </div>
          </div>
        </div>

        {/* User Fasting Schedule & Smart Alert Toggles (only fire on actual fasting days) */}
        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                commitState((p) => ({ ...p, monThuEnabled: !p.monThuEnabled }), 'mon_thu')
              }
              className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                state.monThuEnabled
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                  : 'border-white/20 bg-transparent text-white/75'
              }`}
            >
              {state.monThuEnabled ? <Check className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isAr ? 'أصوم الاثنين والخميس' : 'I Fast Mon & Thu'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                commitState(
                  (p) => ({
                    ...p,
                    seasonsEnabled: !p.seasonsEnabled,
                    whiteDaysEnabled: !p.seasonsEnabled,
                  }),
                  'seasons'
                )
              }
              className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                state.seasonsEnabled || state.whiteDaysEnabled
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                  : 'border-white/20 bg-transparent text-white/75'
              }`}
            >
              {state.seasonsEnabled || state.whiteDaysEnabled ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
              <span>
                {isAr
                  ? 'المواسم والأيام البيض (رمضان، شوال، رجب، عرفة)'
                  : 'Seasons & White Days (Ramadan, Shawwal, Rajab, Arafah)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                commitState((p) => ({ ...p, suhoorAlertEnabled: !p.suhoorAlertEnabled }), 'suhoor')
              }
              className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                state.suhoorAlertEnabled
                  ? 'border-[var(--zahed-gold)] bg-white/15 text-[var(--zahed-gold)]'
                  : 'border-white/20 bg-transparent text-white/70'
              }`}
            >
              {state.suhoorAlertEnabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
              <span>{copy.suhoorAlert}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                commitState((p) => ({ ...p, iftarAlertEnabled: !p.iftarAlertEnabled }), 'iftar')
              }
              className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                state.iftarAlertEnabled
                  ? 'border-[var(--zahed-gold)] bg-white/15 text-[var(--zahed-gold)]'
                  : 'border-white/20 bg-transparent text-white/70'
              }`}
            >
              {state.iftarAlertEnabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
              <span>{copy.iftarAlert}</span>
            </button>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed">
            {isAr
              ? 'تنبيهات السحور (قبل الفجر) والإفطار (عند أذان المغرب) تعمل فقط في أيام الصيام الفعلية (رمضان، الست من شوال، أول رجب، الأيام البيض، عرفة وعاشوراء، أو الاثنين والخميس عند تفعيلها) ولا تظهر في الأيام العادية.'
              : 'Suhoor and Maghrib Iftar alerts only trigger on actual fasting days (Ramadan, Shawwal 6, 1st Rajab, White Days, Arafah/Ashura, or Mon/Thu when opted in) — never on ordinary days.'}
          </p>
        </div>

        {/* 4-Mode Segmented Control */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-black/25">
          {[
            { id: 'sunnah' as FastingSubTab, label: copy.tabSunnah },
            { id: 'ramadan' as FastingSubTab, label: copy.tabRamadan },
            { id: 'qada' as FastingSubTab, label: copy.tabQada },
            { id: 'duas' as FastingSubTab, label: copy.tabDuas },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer break-words leading-snug ${
                subTab === tab.id
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-TAB 1: SUNNAH FASTING & 6 OF SHAWWAL */}
      {subTab === 'sunnah' && (
        <div className="space-y-4">
          {/* Interactive 6 Days of Shawwal Tracker */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {copy.shawwalTitle}
                </h4>
                <p className="text-xs text-[var(--text-muted)] tabular-nums">
                  {copy.shawwalProgress(state.shawwalDaysCompleted)}
                </p>
              </div>
              {state.shawwalDaysCompleted > 0 && (
                <button
                  type="button"
                  onClick={() => commitState((p) => ({ ...p, shawwalDaysCompleted: 0 }))}
                  className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.resetLabel}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-6 gap-2">
              {[1, 2, 3, 4, 5, 6].map((dayNum) => {
                const done = state.shawwalDaysCompleted >= dayNum;
                return (
                  <button
                    key={dayNum}
                    type="button"
                    onClick={() =>
                      commitState((p) => ({
                        ...p,
                        shawwalDaysCompleted: p.shawwalDaysCompleted === dayNum ? dayNum - 1 : dayNum,
                      }))
                    }
                    className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold tabular-nums flex items-center justify-center cursor-pointer transition-all ${
                      done
                        ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" /> : dayNum}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Verified Sunnah Fasting Guides */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SUNNAH_FASTING_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 space-y-2.5"
              >
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {isAr ? guide.scheduleAr : guide.scheduleEn}
                  </div>
                  <h4 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                    {isAr ? guide.titleAr : guide.titleEn}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {isAr ? guide.virtueAr : guide.virtueEn}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {isAr ? guide.sourceAr : guide.sourceEn}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleDesignFastingCard(
                        guide.titleAr,
                        guide.titleEn,
                        guide.virtueAr,
                        guide.virtueEn,
                        guide.sourceAr,
                        guide.sourceEn
                      )
                    }
                    className="min-h-[34px] px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{copy.designCard}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: RAMADAN 30-DAY INTERACTIVE GRID */}
      {subTab === 'ramadan' && (
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                {copy.ramadanTitle(state.ramadanHijriYear)}
              </h4>
              <p className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                {copy.ramadanProgress(state.ramadanDaysCompleted.length)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleDesignFastingCard(
                    `إنجازي في صيام رمضان ${state.ramadanHijriYear} هـ`,
                    `My Ramadan ${state.ramadanHijriYear} AH Fasting Progress`,
                    `أتممت بحمد الله صيام ${state.ramadanDaysCompleted.length} يوماً من شهر رمضان المبارك — اللهم تقبّل منّا الصيام والقيام وصالح الأعمال.`,
                    `By Allah’s grace, I have completed ${state.ramadanDaysCompleted.length} of 30 days of Ramadan fasting. May Allah accept our fasting and prayers.`,
                    'متابع الصيام · موسوعة الزاهد الإسلامية',
                    'Fasting Tracker · Al-Zahid Encyclopedia'
                  )
                }
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>{copy.designCard}</span>
              </button>
              {state.ramadanDaysCompleted.length > 0 && (
                <button
                  type="button"
                  onClick={() => commitState((p) => ({ ...p, ramadanDaysCompleted: [] }))}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.resetLabel}</span>
                </button>
              )}
            </div>
          </div>

          <div className="h-2 rounded-full bg-[var(--border-hairline)] overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all"
              style={{ width: `${Math.round((state.ramadanDaysCompleted.length / 30) * 100)}%` }}
            />
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2">
            {Array.from({ length: 30 }, (_, idx) => idx + 1).map((day) => {
              const done = state.ramadanDaysCompleted.includes(day);
              const isOddLastTen = day >= 21 && day % 2 === 1;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleRamadanDay(day)}
                  className={`min-h-[46px] rounded-xl border text-xs sm:text-sm font-bold tabular-nums flex flex-col items-center justify-center cursor-pointer transition-all ${
                    done
                      ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                      : isOddLastTen
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--text-primary)] hover:bg-[var(--zahed-gold)]/25'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : <span>{day}</span>}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[var(--text-muted)]">{copy.ramadanOddHint}</p>
        </div>
      )}

      {/* SUB-TAB 3: QADA (MISSED DAYS TRACKER) */}
      {subTab === 'qada' && (
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-5 space-y-5">
          <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {copy.qadaTitle}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2">
              <div className="text-xs font-semibold text-[var(--text-muted)]">{copy.qadaOwedLabel}</div>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-label="Decrease"
                  onClick={() =>
                    commitState((p) => ({
                      ...p,
                      qadaOwed: Math.max(0, p.qadaOwed - 1),
                      qadaCompleted: Math.min(p.qadaCompleted, Math.max(0, p.qadaOwed - 1)),
                    }))
                  }
                  className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] inline-flex items-center justify-center cursor-pointer hover:border-[var(--accent-gold)]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-editorial text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                  {state.qadaOwed}
                </span>
                <button
                  type="button"
                  aria-label="Increase"
                  onClick={() => commitState((p) => ({ ...p, qadaOwed: p.qadaOwed + 1 }))}
                  className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] inline-flex items-center justify-center cursor-pointer hover:border-[var(--accent-gold)]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4 space-y-1">
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                {copy.qadaDoneLabel}
              </div>
              <div className="font-editorial text-3xl font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                {state.qadaCompleted}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 space-y-1">
              <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                {copy.qadaRemainingLabel}
              </div>
              <div className="font-editorial text-3xl font-bold tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {qadaRemaining}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={qadaRemaining <= 0}
              onClick={() =>
                commitState(
                  (p) => ({
                    ...p,
                    qadaCompleted: Math.min(p.qadaOwed, p.qadaCompleted + 1),
                  }),
                  'qada'
                )
              }
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center gap-2 disabled:opacity-45 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{savedFlag === 'qada' ? copy.savedToast : copy.qadaMarkOne}</span>
            </button>

            {state.qadaCompleted > 0 && (
              <button
                type="button"
                onClick={() =>
                  commitState((p) => ({ ...p, qadaCompleted: Math.max(0, p.qadaCompleted - 1) }))
                }
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
              >
                {isAr ? 'تراجع يوم واحد' : 'Undo 1 day'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: AUTHENTIC IFTAR & SUHOOR DUAS (WITH OFFLINE VOICE) */}
      {subTab === 'duas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {FASTING_DUAS.map((dua) => (
            <article
              key={dua.id}
              className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-editorial text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {isAr ? dua.titleAr : dua.titleEn}
                </h4>
                <div className="flex items-center gap-1.5">
                  <SpeakArabicButton id={`fasting_dua_${dua.id}`} textAr={dua.arabic} />
                  <button
                    type="button"
                    onClick={() =>
                      handleDesignFastingCard(
                        dua.titleAr,
                        dua.titleEn,
                        dua.arabic,
                        dua.english,
                        dua.sourceAr,
                        dua.sourceEn
                      )
                    }
                    className="min-h-[38px] px-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{copy.designCard}</span>
                  </button>
                </div>
              </div>

              <p className="font-editorial text-lg text-[var(--text-primary)] leading-relaxed" dir="rtl">
                {dua.arabic}
              </p>
              {!isAr && (
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {dua.english}
                </p>
              )}
              <p className="text-[11px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-hairline)]">
                {isAr ? dua.sourceAr : dua.sourceEn}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
