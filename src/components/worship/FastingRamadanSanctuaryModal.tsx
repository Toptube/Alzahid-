import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CalendarDays,
  Check,
  Flame,
  Loader2,
  Moon,
  MoonStar,
  Radio,
  Square,
  Sunrise,
  Sunset,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import {
  calculatePrayerTimesOffline,
  formatPrayerHour,
  getDatePartsInOffset,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
} from '../../lib/prayerTimesService';
import {
  getHijriFastingStatus,
  getTodayLocalDateStamp,
  getUserFavoriteRareRecitations,
  pickPreMaghribTrack,
  PRE_MAGHRIB_CURATED_GEMS,
  RAMADAN_IFTAR_DUA,
  RAMADAN_SUHOOR_HADITH,
} from '../../lib/ramadanFastingEngine';
import {
  loadWorshipPrefs,
  playIftarCannonAudio,
  playImsakCannonAudio,
  playPreMaghribQuranTrack,
  saveWorshipPrefs,
  stopAdhanAudio,
  subscribeWorshipAudioState,
  type WorshipAudioUiState,
  type WorshipPreferences,
} from '../../lib/worshipAudioEngine';

function toArabicDigits(input: string, isAr: boolean): string {
  const safe = String(input ?? '');
  if (!isAr) return safe;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return safe.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

function formatHms(totalSec: number, isAr: boolean): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return toArabicDigits(`${pad(h)}:${pad(m)}:${pad(s)}`, isAr);
}

function splitClock(hoursFloat: number, isAr: boolean): { time: string; period: string } {
  const raw = toArabicDigits(formatPrayerHour(hoursFloat, isAr), isAr);
  const parts = raw.trim().split(/\s+/);
  return {
    time: parts[0] || raw,
    period: parts[1] || '',
  };
}

interface FastingRamadanSanctuaryModalProps {
  open: boolean;
  onClose: () => void;
}

export const FastingRamadanSanctuaryModal: React.FC<FastingRamadanSanctuaryModalProps> = ({
  open,
  onClose,
}) => {
  const { locale, theme, navigate } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';

  const [now, setNow] = useState<Date>(() => new Date());
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(bodyScrollRef, open);
  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [audioState, setAudioState] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });
  const [activeCannonKind, setActiveCannonKind] = useState<'iftar' | 'imsak' | null>(null);
  const [favoriteCount, setFavoriteCount] = useState<number>(
    () => getUserFavoriteRareRecitations().length
  );

  useEffect(() => {
    if (!open) return;
    setPrefs(loadWorshipPrefs());
    setFavoriteCount(getUserFavoriteRareRecitations().length);
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    const unsub = subscribeWorshipAudioState((state) => {
      setAudioState(state);
      if (state.activeKind !== 'ramadan_cannon' && state.loadingKind !== 'ramadan_cannon') {
        setActiveCannonKind(null);
      }
    });
    const onPlaylist = () => setFavoriteCount(getUserFavoriteRareRecitations().length);
    window.addEventListener('zahed:playlist-updated', onPlaylist);
    return () => {
      window.clearInterval(timer);
      unsub();
      window.removeEventListener('zahed:playlist-updated', onPlaylist);
    };
  }, [open]);

  const updatePrefs = (patch: Partial<WorshipPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveWorshipPrefs(next);
  };

  const loc = useMemo(() => loadSavedPrayerLocation(), [open]);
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

  const { hoursFloat: nowHours } = useMemo(
    () => getDatePartsInOffset(now, ctx.tzOffset),
    [now, ctx.tzOffset]
  );

  const fastingStatus = useMemo(
    () => getHijriFastingStatus(now, prefs.manualFastingTodayDate),
    [now, prefs.manualFastingTodayDate]
  );

  // Fasting daytime progress (Fajr -> Maghrib) OR Night Suhoor countdown (Maghrib -> next Fajr)
  const countdownInfo = useMemo(() => {
    const fajr = schedule.fajr;
    const maghrib = schedule.maghrib;
    const imsak = Math.max(0, fajr - 10 / 60);
    const suhoor = Math.max(0, fajr - 45 / 60);
    const isDaytimeFasting = nowHours >= fajr && nowHours < maghrib;

    if (isDaytimeFasting) {
      const totalDaySec = Math.max(60, (maghrib - fajr) * 3600);
      const remainSec = Math.max(0, (maghrib - nowHours) * 3600);
      const progress = Math.min(1, Math.max(0.03, (totalDaySec - remainSec) / totalDaySec));
      return {
        phase: 'day' as const,
        labelAr: 'متبقي على أذان المغرب والإفطار',
        labelEn: 'Time Until Maghrib & Iftar',
        remainSec,
        progress,
        fajr,
        imsak,
        suhoor,
        maghrib,
      };
    }

    const nightSpan = 24 - maghrib + fajr;
    const elapsedNight = nowHours >= maghrib ? nowHours - maghrib : 24 - maghrib + nowHours;
    const remainSec = Math.max(0, (nightSpan - elapsedNight) * 3600);
    const progress = Math.min(1, Math.max(0.03, elapsedNight / Math.max(1, nightSpan)));
    return {
      phase: 'night' as const,
      labelAr: 'متبقي على الإمساك وأذان الفجر',
      labelEn: 'Time Until Imsak & Fajr',
      remainSec,
      progress,
      fajr,
      imsak,
      suhoor,
      maghrib,
    };
  }, [schedule, nowHours]);

  const todayStamp = getTodayLocalDateStamp(now);
  const toggleManualFastToday = () => {
    if (fastingStatus.isRamadan) return;
    updatePrefs({
      manualFastingTodayDate: fastingStatus.isManualFastingToday ? null : todayStamp,
    });
  };

  const handlePreviewPreMaghrib = () => {
    if (audioState.activeKind === 'pre_maghrib_quran' || audioState.loadingKind === 'pre_maghrib_quran') {
      stopAdhanAudio();
      return;
    }
    const picked = pickPreMaghribTrack(prefs.ramadanPreMaghribMode);
    void playPreMaghribQuranTrack(picked);
  };

  const handlePreviewIftarCannon = () => {
    if (
      activeCannonKind === 'iftar' &&
      (audioState.activeKind === 'ramadan_cannon' || audioState.loadingKind === 'ramadan_cannon')
    ) {
      stopAdhanAudio();
      setActiveCannonKind(null);
      return;
    }
    setActiveCannonKind('iftar');
    void playIftarCannonAudio();
  };

  const handlePreviewImsakCannon = () => {
    if (
      activeCannonKind === 'imsak' &&
      (audioState.activeKind === 'ramadan_cannon' || audioState.loadingKind === 'ramadan_cannon')
    ) {
      stopAdhanAudio();
      setActiveCannonKind(null);
      return;
    }
    setActiveCannonKind('imsak');
    void playImsakCannonAudio();
  };

  const suhoorClock = splitClock(countdownInfo.suhoor, isAr);
  const imsakClock = splitClock(countdownInfo.imsak, isAr);
  const maghribClock = splitClock(countdownInfo.maghrib, isAr);

  const selectClass = `w-full rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold focus:outline-none ${
    isDark
      ? 'bg-[#061e17] border-[#cfa958]/40 text-[#f3ebd7]'
      : 'bg-white border-[#a88233]/40 text-[#133d2e]'
  }`;

  const ringRadius = 46;
  const ringCirc = 2 * Math.PI * ringRadius;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'محراب رمضان والصيام' : 'Ramadan & Fasting Sanctuary'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[98] bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg max-h-[90dvh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#08241C] border-[#DFB967]/55 text-[#F6EFE0]'
                : 'bg-[#FCF8EE] border-[#B28A37]/55 text-[#113A2C]'
            }`}
          >
            {/* Royal Ramadan Crescent Header */}
            <div
              className={`px-4 sm:px-5 py-3.5 border-b flex items-center justify-between gap-2 shrink-0 ${
                isDark
                  ? 'bg-gradient-to-l from-[#124536] via-[#0D3529] to-[#08251C] border-[#D4AF37]/30'
                  : 'bg-gradient-to-l from-[#F6E9CB] via-[#FBF3DF] to-[#F3E5C2] border-[#B28A37]/30'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/55 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Moon className="w-4.5 h-4.5 fill-current" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-editorial text-base sm:text-lg font-extrabold leading-tight break-words leading-snug">
                    {isAr ? 'محراب رمضان وصيام السنة' : 'Ramadan & Sunnah Fasting Sanctuary'}
                  </h2>
                  <p className="text-[11px] font-bold opacity-80 break-words leading-snug">
                    {isAr
                      ? `${toArabicDigits(String(fastingStatus.hijri.day), true)} ${fastingStatus.hijri.monthNameAr} ${toArabicDigits(String(fastingStatus.hijri.year), true)} هـ · ${ctx.cityLabelAr}`
                      : `${fastingStatus.hijri.day} ${fastingStatus.hijri.monthNameEn} ${fastingStatus.hijri.year} AH · ${ctx.cityLabelEn}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 rounded-xl hover:bg-black/10 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Sanctuary Content */}
            <div ref={bodyScrollRef} className="p-3.5 sm:p-4 space-y-3 overflow-y-auto zahed-scroll-contain flex-1">
              {/* 1. Live Fasting Countdown Hero + Circular Ring + Suhoor/Imsak/Iftar Strip */}
              <div
                className={`rounded-2xl border p-3.5 sm:p-4 space-y-3 relative overflow-hidden ${
                  isDark
                    ? 'bg-gradient-to-br from-[#124536] via-[#0C3327] to-[#072019] border-[#D4AF37]/45 text-[#FAF2DC]'
                    : 'bg-gradient-to-br from-[#0F3D2E] via-[#134A38] to-[#0A2C21] border-[#C8A24A]/65 text-[#FAF2DC]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  {/* Left/Start Info */}
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#F3D485]/45 text-[#FFE7A3] text-[10.5px] font-extrabold">
                      <Moon className="w-3 h-3 shrink-0" />
                      <span className="break-words leading-snug">
                        {isAr ? fastingStatus.occasionTitleAr : fastingStatus.occasionTitleEn}
                      </span>
                    </div>

                    <div className="text-[11px] font-bold text-[#DCEBE4]/85">
                      {isAr ? countdownInfo.labelAr : countdownInfo.labelEn}
                    </div>

                    <div
                      dir="ltr"
                      className="font-editorial text-2xl sm:text-3xl font-extrabold tracking-tight text-[#FFE8A3] tabular-nums inline-block"
                    >
                      {formatHms(countdownInfo.remainSec, isAr)}
                    </div>

                    {/* One-Tap Active Fasting Mode Toggle */}
                    <div className="pt-0.5">
                      <button
                        type="button"
                        onClick={toggleManualFastToday}
                        disabled={fastingStatus.isRamadan}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-[11px] font-extrabold transition-all cursor-pointer disabled:cursor-default ${
                          fastingStatus.isFastingDayActive
                            ? 'bg-[#D4AF37] border-[#FFF1BE] text-[#09241C] shadow-sm'
                            : 'bg-white/10 border-white/25 text-[#FAF2DC] hover:bg-white/15'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>
                          {fastingStatus.isRamadan
                            ? isAr
                              ? 'وضع رمضان مفعّل تلقائياً طوال الشهر الكريم'
                              : 'Ramadan Mode Auto-Active All Month'
                            : fastingStatus.isManualFastingToday
                            ? isAr
                              ? 'أنا صائم اليوم ✓ (تفعيل المدفع وقرآن المغرب)'
                              : 'Fasting Today ✓ (Cannon & Pre-Maghrib ON)'
                            : isAr
                            ? 'فعّل «أنا صائم اليوم» (تطوّع / سُنّة)'
                            : 'Activate “I am Fasting Today”'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Animated Circular Fasting Progress Arc */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
                      <circle
                        cx="55"
                        cy="55"
                        r={ringRadius}
                        fill="none"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="6"
                      />
                      <motion.circle
                        cx="55"
                        cy="55"
                        r={ringRadius}
                        fill="none"
                        stroke="#F2D078"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={ringCirc}
                        initial={false}
                        animate={{ strokeDashoffset: ringCirc * (1 - countdownInfo.progress) }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      {countdownInfo.phase === 'day' ? (
                        <Sunset className="w-5 h-5 text-[#F6C85C] mb-0.5" />
                      ) : (
                        <Sunrise className="w-5 h-5 text-[#F6C85C] mb-0.5" />
                      )}
                      <span className="text-xs font-extrabold text-[#FFE9A6] tabular-nums">
                        {toArabicDigits(`${Math.round(countdownInfo.progress * 100)}%`, isAr)}
                      </span>
                      <span className="text-[9px] font-bold text-[#DCEBE4]/80">
                        {countdownInfo.phase === 'day'
                          ? isAr
                            ? 'إلى الإفطار'
                            : 'To Iftar'
                          : isAr
                          ? 'إلى الفجر'
                          : 'To Fajr'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Exact Suhoor, Imsak & Iftar Clock Strip */}
                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/12">
                  {[
                    {
                      labelAr: 'السحور',
                      labelEn: 'Suhoor',
                      clock: suhoorClock,
                    },
                    {
                      labelAr: 'الإمساك',
                      labelEn: 'Imsak',
                      clock: imsakClock,
                    },
                    {
                      labelAr: 'الإفطار (المغرب)',
                      labelEn: 'Iftar (Maghrib)',
                      clock: maghribClock,
                      highlight: true,
                    },
                  ].map((item) => (
                    <div
                      key={item.labelEn}
                      className={`rounded-xl px-2 py-1.5 text-center border ${
                        item.highlight
                          ? 'bg-[#D4AF37]/20 border-[#F3D485]/55'
                          : 'bg-white/6 border-white/12'
                      }`}
                    >
                      <div className="text-[10px] font-bold text-[#E6F1EC]/85">
                        {isAr ? item.labelAr : item.labelEn}
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold text-[#FFE8A3] inline-flex items-center justify-center gap-1 tabular-nums">
                        <span dir="ltr">{item.clock.time}</span>
                        <span>{item.clock.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Auto 10-Minute Pre-Maghrib Golden-Age Quran */}
              <div
                className={`rounded-2xl border p-3.5 space-y-2.5 ${
                  isDark
                    ? 'bg-[#0C3126]/85 border-[#CFA958]/35'
                    : 'bg-[#FFFDF7] border-[#B28A37]/35'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <Radio className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold leading-tight">
                        {isAr
                          ? 'قرآن ما قبل المغرب بـ ١٠ دقائق (تلقائي)'
                          : 'Auto 10-Min Pre-Maghrib Quran'}
                      </div>
                      <p className="text-[11px] opacity-80 leading-snug mt-0.5">
                        {isAr
                          ? 'يعمل تلقائياً قبل أذان المغرب بـ ١٠ دقائق في رمضان وأيام الصيام بتلاوات الزمن الجميل الخاشعة'
                          : 'Automatically plays a serene Golden-Age recitation 10 minutes before Maghrib on Ramadan & fasting days'}
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.ramadanPreMaghribEnabled}
                    onChange={(e) => updatePrefs({ ramadanPreMaghribEnabled: e.target.checked })}
                    className="w-4 h-4 accent-[#D4AF37] shrink-0 mt-0.5 cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <select
                    value={prefs.ramadanPreMaghribMode}
                    onChange={(e) => updatePrefs({ ramadanPreMaghribMode: e.target.value })}
                    className={selectClass}
                  >
                    <option value="auto_random">
                      {isAr
                        ? 'تلقائي عشوائي من درر قرآن المغرب والزمن الجميل'
                        : 'Auto Random from Golden-Age Pre-Maghrib Gems'}
                    </option>
                    <option value="favorites">
                      {isAr
                        ? `من قائمة مفضّلتي للتلاوات النادرة (${toArabicDigits(String(favoriteCount), true)} تلاوة)`
                        : `From My Starred Rare Recitations (${favoriteCount})`}
                    </option>
                    {PRE_MAGHRIB_CURATED_GEMS.map((gem) => (
                      <option key={gem.id} value={gem.id}>
                        {isAr
                          ? `${gem.reciterAr} — ${gem.titleAr} (${gem.duration})`
                          : `${gem.reciterEn} — ${gem.titleEn} (${gem.duration})`}
                      </option>
                    ))}
                  </select>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePreviewPreMaghrib}
                      className={`flex-1 py-2 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        audioState.activeKind === 'pre_maghrib_quran'
                          ? 'bg-rose-600 border-rose-400 text-white'
                          : isDark
                          ? 'bg-[#D4AF37] border-[#FFF1BE] text-[#09241C] hover:brightness-105'
                          : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF2DC] hover:brightness-110'
                      }`}
                    >
                      {audioState.loadingKind === 'pre_maghrib_quran' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : audioState.activeKind === 'pre_maghrib_quran' ? (
                        <Square className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {audioState.activeKind === 'pre_maghrib_quran'
                          ? isAr
                            ? 'إيقاف التلاوة'
                            : 'Stop Recitation'
                          : isAr
                          ? 'استمع الآن لقرآن ما قبل المغرب'
                          : 'Listen Now (Pre-Maghrib)'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'rare-concerts' });
                      }}
                      className={`py-2 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        isDark
                          ? 'bg-[#124234] border-[#CFA958]/45 text-[#F6E1A4] hover:bg-[#195443]'
                          : 'bg-[#F3E7CC] border-[#B28A37]/45 text-[#113A2C] hover:bg-[#E9D8B3]'
                      }`}
                    >
                      <MoonStar className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                      <span>{isAr ? 'نوادر رمضان' : 'Rare Gems'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 3. Authentic Egyptian Iftar Cannon & Suhoor/Imsak Alerts */}
              <div
                className={`rounded-2xl border p-3.5 space-y-2.5 ${
                  isDark
                    ? 'bg-[#0C3126]/85 border-[#CFA958]/35'
                    : 'bg-[#FFFDF7] border-[#B28A37]/35'
                }`}
              >
                <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
                  <Flame className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>
                    {isAr
                      ? 'مدفع الإفطار والإمساك وتنبيهات السحور (تراث القاهرة)'
                      : 'Iftar & Imsak Cannon + Suhoor Alerts'}
                  </span>
                </div>

                {/* Iftar Cannon Row */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer min-w-0">
                    <input
                      type="checkbox"
                      checked={prefs.ramadanIftarCannonEnabled}
                      onChange={(e) => updatePrefs({ ramadanIftarCannonEnabled: e.target.checked })}
                      className="w-4 h-4 accent-[#D4AF37] shrink-0"
                    />
                    <span className="leading-snug">
                      {isAr
                        ? '«مدفع الإفطار.. اضرب!» قبل أذان المغرب مباشرة'
                        : 'Authentic Cairo Iftar Cannon right at Maghrib'}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={handlePreviewIftarCannon}
                    className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                      activeCannonKind === 'iftar' && audioState.activeKind === 'ramadan_cannon'
                        ? 'bg-rose-600 border-rose-400 text-white'
                        : isDark
                        ? 'bg-[#154838] border-[#CFA958]/50 text-[#F6DFA2]'
                        : 'bg-[#164A38] border-[#164A38] text-[#FAF3DE]'
                    }`}
                  >
                    {activeCannonKind === 'iftar' && audioState.loadingKind === 'ramadan_cannon' ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : activeCannonKind === 'iftar' && audioState.activeKind === 'ramadan_cannon' ? (
                      <Square className="w-3 h-3" />
                    ) : (
                      <Volume2 className="w-3 h-3" />
                    )}
                    <span>{isAr ? 'تجربة المدفع' : 'Test'}</span>
                  </button>
                </div>

                {/* Suhoor + Imsak Cannon Row */}
                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#CFA958]/20">
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer min-w-0">
                    <input
                      type="checkbox"
                      checked={prefs.ramadanSuhoorImsakEnabled}
                      onChange={(e) => updatePrefs({ ramadanSuhoorImsakEnabled: e.target.checked })}
                      className="w-4 h-4 accent-[#D4AF37] shrink-0"
                    />
                    <span className="leading-snug">
                      {isAr
                        ? 'تنبيه السحور (٤٥ د قبل الفجر) + مدفع الإمساك (١٠ د قبل الفجر)'
                        : 'Suhoor Alert (45m before Fajr) + Imsak Cannon (10m)'}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={handlePreviewImsakCannon}
                    className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                      activeCannonKind === 'imsak' && audioState.activeKind === 'ramadan_cannon'
                        ? 'bg-rose-600 border-rose-400 text-white'
                        : isDark
                        ? 'bg-[#154838] border-[#CFA958]/50 text-[#F6DFA2]'
                        : 'bg-[#164A38] border-[#164A38] text-[#FAF3DE]'
                    }`}
                  >
                    {activeCannonKind === 'imsak' && audioState.loadingKind === 'ramadan_cannon' ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : activeCannonKind === 'imsak' && audioState.activeKind === 'ramadan_cannon' ? (
                      <Square className="w-3 h-3" />
                    ) : (
                      <Volume2 className="w-3 h-3" />
                    )}
                    <span>{isAr ? 'الإمساك' : 'Imsak'}</span>
                  </button>
                </div>

                {/* Sunnah Fasting Reminders Toggle */}
                <label className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#CFA958]/20 text-xs font-bold cursor-pointer">
                  <span className="inline-flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>
                      {isAr
                        ? 'التذكير بأيام صيام السُنّة (الإثنين والخميس والأيام البيض وعرفة وعاشوراء)'
                        : 'Sunnah Fasting Reminders (Mon/Thu, White Days, Arafah, Ashura)'}
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs.sunnahFastingRemindersEnabled}
                    onChange={(e) =>
                      updatePrefs({ sunnahFastingRemindersEnabled: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#D4AF37] shrink-0"
                  />
                </label>
              </div>

              {/* 4. Sunnah Fasting Calendar Badges + Iftar Dua & Suhoor Blessing */}
              <div
                className={`rounded-2xl border p-3.5 space-y-2.5 ${
                  isDark
                    ? 'bg-[#0C3126]/85 border-[#CFA958]/35'
                    : 'bg-[#FFFDF7] border-[#B28A37]/35'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-extrabold">
                  <CalendarDays className="w-4 h-4 text-[#D4AF37]" />
                  <span>{isAr ? 'أيام الصيام الفاضلة' : 'Virtuous Fasting Days'}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[10.5px] font-extrabold">
                  {[
                    { ar: 'شهر رمضان المبارك', en: 'Ramadan (30 Days)', active: fastingStatus.isRamadan },
                    { ar: 'الإثنين والخميس', en: 'Mon & Thu', active: fastingStatus.isMondayOrThursday },
                    { ar: 'الأيام البيض (١٣-١٤-١٥)', en: 'White Days (13-15)', active: fastingStatus.isWhiteDay },
                    { ar: 'يوم عرفة', en: 'Arafah', active: fastingStatus.isArafah },
                    { ar: 'عاشوراء', en: 'Ashura', active: fastingStatus.isAshura },
                  ].map((pill) => (
                    <span
                      key={pill.en}
                      className={`px-2.5 py-0.5 rounded-full border ${
                        pill.active
                          ? 'bg-[#D4AF37] border-[#FFF1BE] text-[#09241C]'
                          : isDark
                          ? 'bg-white/5 border-white/15 text-[#DCE6E0]/85'
                          : 'bg-[#F5EBD4] border-[#C8A24A]/35 text-[#214B3C]'
                      }`}
                    >
                      {isAr ? pill.ar : pill.en}
                    </span>
                  ))}
                </div>

                {/* Authentic Iftar Dua */}
                <div
                  className={`rounded-xl border p-3 space-y-1 ${
                    isDark
                      ? 'bg-[#07211A] border-[#D4AF37]/30'
                      : 'bg-[#F8F1E1] border-[#C8A24A]/35'
                  }`}
                >
                  <div className="text-[11px] font-extrabold text-[#D4AF37]">
                    {isAr ? RAMADAN_IFTAR_DUA.titleAr : RAMADAN_IFTAR_DUA.titleEn}
                  </div>
                  <p className="font-editorial text-sm sm:text-[15px] font-bold leading-relaxed">
                    {isAr ? RAMADAN_IFTAR_DUA.textAr : RAMADAN_IFTAR_DUA.textEn}
                  </p>
                  <div className="text-[10.5px] opacity-75 font-semibold">
                    {isAr ? RAMADAN_IFTAR_DUA.sourceAr : RAMADAN_IFTAR_DUA.sourceEn}
                  </div>
                </div>

                {/* Virtue / Suhoor Hadith */}
                <div className="text-[11px] font-bold opacity-85 leading-relaxed">
                  {isAr ? fastingStatus.virtueAr : fastingStatus.virtueEn}
                  {' · '}
                  {isAr ? RAMADAN_SUHOOR_HADITH.textAr : RAMADAN_SUHOOR_HADITH.textEn}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
