import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BedDouble,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Copy,
  HandHeart,
  Heart,
  Loader2,
  Moon,
  Palette,
  Plane,
  Play,
  Repeat,
  RotateCcw,
  Share2,
  Square,
  Sun,
  Sunrise,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getAdhkarListForTab,
  type AdhkarCategoryId,
  type DuaFilterMode,
  type HisnAdhkarItem,
  type PrayerSubCategoryId,
} from '../../data/dailyAdhkarData';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  loadWorshipPrefs,
  playAdhkarAudioTrack,
  playCompletionChime,
  playMisbahaBeadClack,
  saveWorshipPrefs,
  stopAdhkarAudio,
  subscribeAdhkarAudioStatus,
  triggerGentleVibration,
  type AdhkarPlaybackStatus,
  type WorshipPreferences,
} from '../../lib/worshipAudioEngine';
import {
  isWorshipItemSaved,
  toggleSavedWorshipItem,
} from '../../lib/worshipSavedStore';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';
import { TriColorHeartBadge } from './HeartPurificationStage';
import { IslamicShareCardModal } from './IslamicShareCardModal';

function toArabicDigits(input: string, isAr: boolean): string {
  const safe = String(input ?? '');
  if (!isAr) return safe;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return safe.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

interface AdhkarUiLabels {
  pageTitle: string;
  prev: string;
  next: string;
  auto: string;
  copy: string;
  share: string;
  bookmark: string;
  reset: string;
  openMisbaha: string;
  heartMode: string;
  sequentialListening: string;
  asrReminder: string;
  goEvening: string;
  target: string;
  studioBtn: string;
  duaFilters: Record<DuaFilterMode, string>;
  tabs: Record<AdhkarCategoryId, string>;
  prayers: Record<PrayerSubCategoryId, string>;
}

const ADHKAR_LOCALIZED: Record<AppLocale, AdhkarUiLabels> = {
  ar: {
    pageTitle: 'الأذكار',
    prev: 'السابق',
    next: 'التالي',
    auto: 'تلقائي',
    copy: 'نسخ',
    share: 'مشاركة',
    bookmark: 'حفظ',
    reset: 'تصفير',
    openMisbaha: 'السبحة (٣٣)',
    heartMode: 'تطهير القلب',
    sequentialListening: 'استماع متتابع',
    asrReminder: 'دخل وقت أذكار المساء بعد العصر',
    goEvening: 'المساء',
    target: 'التكرار:',
    studioBtn: 'صمّم كبطاقة أو فيديو (الاستوديو)',
    duaFilters: { all: 'الكل (قرآن أولاً)', quran: 'قرآن', sunnah: 'سنة' },
    tabs: {
      morning: 'الصباح',
      evening: 'المساء',
      sleep: 'النوم',
      wakeup: 'الاستيقاظ',
      after_prayer: 'بعد الصلاة',
      mosque: 'المسجد',
      duas: 'الأدعية',
      travel: 'السفر',
    },
    prayers: { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' },
  },
  en: {
    pageTitle: 'Adhkar',
    prev: 'Prev',
    next: 'Next',
    auto: 'Auto',
    copy: 'Copy',
    share: 'Share',
    bookmark: 'Save',
    reset: 'Reset',
    openMisbaha: 'Misbaha (33)',
    heartMode: 'Heart Purification',
    sequentialListening: 'Sequential audio',
    asrReminder: 'Evening Adhkar begins after Asr',
    goEvening: 'Evening',
    target: 'Count:',
    studioBtn: 'Design Image / Video (Studio)',
    duaFilters: { all: 'All (Quran First)', quran: 'Quran', sunnah: 'Sunnah' },
    tabs: {
      morning: 'Morning',
      evening: 'Evening',
      sleep: 'Sleep',
      wakeup: 'Wakeup',
      after_prayer: 'Post-Prayer',
      mosque: 'Mosque',
      duas: 'Duas',
      travel: 'Travel',
    },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
  },
  fr: {
    pageTitle: 'Adhkar',
    prev: 'Préc.',
    next: 'Suiv.',
    auto: 'Auto',
    copy: 'Copier',
    share: 'Partager',
    bookmark: 'Enregistrer',
    reset: 'Réinit.',
    openMisbaha: 'Chapelet (33)',
    heartMode: 'Purification',
    sequentialListening: 'Lecture continue',
    asrReminder: 'Les invocations du soir commencent après Asr',
    goEvening: 'Soir',
    target: 'Fois:',
    studioBtn: 'Créer Carte / Vidéo (Studio)',
    duaFilters: { all: 'Tous (Coran d’abord)', quran: 'Coran', sunnah: 'Sunna' },
    tabs: {
      morning: 'Matin',
      evening: 'Soir',
      sleep: 'Sommeil',
      wakeup: 'Réveil',
      after_prayer: 'Prière',
      mosque: 'Mosquée',
      duas: 'Duas',
      travel: 'Voyage',
    },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
  },
  es: {
    pageTitle: 'Adhkar',
    prev: 'Ant.',
    next: 'Sig.',
    auto: 'Auto',
    copy: 'Copiar',
    share: 'Compartir',
    bookmark: 'Guardar',
    reset: 'Reiniciar',
    openMisbaha: 'Tasbih (33)',
    heartMode: 'Purificación',
    sequentialListening: 'Lectura continua',
    asrReminder: 'El Adhkar de la tarde inicia tras Asr',
    goEvening: 'Tarde',
    target: 'Veces:',
    studioBtn: 'Crear Tarjeta / Video (Estudio)',
    duaFilters: { all: 'Todos (Corán primero)', quran: 'Corán', sunnah: 'Sunna' },
    tabs: {
      morning: 'Mañana',
      evening: 'Tarde',
      sleep: 'Dormir',
      wakeup: 'Despertar',
      after_prayer: 'Oración',
      mosque: 'Mezquita',
      duas: 'Súplicas',
      travel: 'Viaje',
    },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
  },
  de: {
    pageTitle: 'Adhkar',
    prev: 'Zurück',
    next: 'Weiter',
    auto: 'Auto',
    copy: 'Kopieren',
    share: 'Teilen',
    bookmark: 'Speichern',
    reset: 'Reset',
    openMisbaha: 'Tasbih (33)',
    heartMode: 'Herzensreinigung',
    sequentialListening: 'Fortlaufend hören',
    asrReminder: 'Abend-Adhkar beginnt nach Asr',
    goEvening: 'Abend',
    target: 'Mal:',
    studioBtn: 'Karte / Video gestalten (Studio)',
    duaFilters: { all: 'Alle (Koran zuerst)', quran: 'Koran', sunnah: 'Sunna' },
    tabs: {
      morning: 'Morgen',
      evening: 'Abend',
      sleep: 'Schlaf',
      wakeup: 'Aufwachen',
      after_prayer: 'Gebet',
      mosque: 'Moschee',
      duas: 'Bittgebete',
      travel: 'Reise',
    },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
  },
  tr: {
    pageTitle: 'Zikirler',
    prev: 'Önceki',
    next: 'Sonraki',
    auto: 'Oto',
    copy: 'Kopyala',
    share: 'Paylaş',
    bookmark: 'Kaydet',
    reset: 'Sıfırla',
    openMisbaha: 'Tesbih (33)',
    heartMode: 'Kalp Arındırma',
    sequentialListening: 'Sıralı dinleme',
    asrReminder: 'Akşam zikirleri İkindi sonrası başlar',
    goEvening: 'Akşam',
    target: 'Sayı:',
    studioBtn: 'Kart / Video Tasarla (Stüdyo)',
    duaFilters: { all: 'Tümü (Önce Kur’an)', quran: 'Kur’an', sunnah: 'Sünnet' },
    tabs: {
      morning: 'Sabah',
      evening: 'Akşam',
      sleep: 'Uyku',
      wakeup: 'Uyanma',
      after_prayer: 'Namaz',
      mosque: 'Cami',
      duas: 'Dualar',
      travel: 'Yolculuk',
    },
    prayers: { fajr: 'Sabah', dhuhr: 'Öğle', asr: 'İkindi', maghrib: 'Akşam', isha: 'Yatsı' },
  },
  id: {
    pageTitle: 'Dzikir',
    prev: 'Sblm',
    next: 'Lanjut',
    auto: 'Auto',
    copy: 'Salin',
    share: 'Bagikan',
    bookmark: 'Simpan',
    reset: 'Ulang',
    openMisbaha: 'Tasbih (33)',
    heartMode: 'Penyucian Hati',
    sequentialListening: 'Putar berurutan',
    asrReminder: 'Waktu Dzikir Petang dimulai setelah Ashar',
    goEvening: 'Petang',
    target: 'Ulang:',
    studioBtn: 'Buat Kartu / Video (Studio)',
    duaFilters: { all: 'Semua (Al-Qur’an dulu)', quran: 'Al-Qur’an', sunnah: 'Sunnah' },
    tabs: {
      morning: 'Pagi',
      evening: 'Petang',
      sleep: 'Tidur',
      wakeup: 'Bangun',
      after_prayer: 'Shalat',
      mosque: 'Masjid',
      duas: 'Doa',
      travel: 'Safar',
    },
    prayers: { fajr: 'Subuh', dhuhr: 'Dzuhur', asr: 'Ashar', maghrib: 'Maghrib', isha: 'Isya' },
  },
  it: {
    pageTitle: 'Adhkar',
    prev: 'Prec.',
    next: 'Succ.',
    auto: 'Auto',
    copy: 'Copia',
    share: 'Condividi',
    bookmark: 'Salva',
    reset: 'Reset',
    openMisbaha: 'Tasbih (33)',
    heartMode: 'Purificazione',
    sequentialListening: 'Ascolto continuo',
    asrReminder: 'Gli Adhkar serali iniziano dopo Asr',
    goEvening: 'Sera',
    target: 'Volte:',
    studioBtn: 'Crea Card / Video (Studio)',
    duaFilters: { all: 'Tutti (Corano prima)', quran: 'Corano', sunnah: 'Sunna' },
    tabs: {
      morning: 'Mattino',
      evening: 'Sera',
      sleep: 'Sonno',
      wakeup: 'Risveglio',
      after_prayer: 'Preghiera',
      mosque: 'Moschea',
      duas: 'Preghiere',
      travel: 'Viaggio',
    },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
  },
  nl: {
    pageTitle: 'Adhkar',
    prev: 'Vorige',
    next: 'Volgende',
    auto: 'Auto',
    copy: 'Kopieer',
    share: 'Delen',
    bookmark: 'Bewaar',
    reset: 'Reset',
    openMisbaha: 'Tasbih (33)',
    heartMode: 'Hartzuivering',
    sequentialListening: 'Doorlopend lezen',
    asrReminder: 'Avond-Adhkar begint na Asr',
    goEvening: 'Avond',
    target: 'Keer:',
    studioBtn: 'Maak Kaart / Video (Studio)',
    duaFilters: { all: 'Alle (Koran eerst)', quran: 'Koran', sunnah: 'Soenna' },
    tabs: {
      morning: 'Ochtend',
      evening: 'Avond',
      sleep: 'Slapen',
      wakeup: 'Ontwaken',
      after_prayer: 'Gebed',
      mosque: 'Moskee',
      duas: 'Smeekbeden',
      travel: 'Reis',
    },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
  },
};

const COMPACT_TABS: Array<{ id: AdhkarCategoryId; icon: React.FC<{ className?: string }> }> = [
  { id: 'morning', icon: Sun },
  { id: 'evening', icon: Moon },
  { id: 'sleep', icon: BedDouble },
  { id: 'wakeup', icon: Sunrise },
  { id: 'after_prayer', icon: CheckCircle2 },
  { id: 'mosque', icon: Building2 },
  { id: 'duas', icon: HandHeart },
  { id: 'travel', icon: Plane },
];

const PRAYER_SUB_IDS: PrayerSubCategoryId[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

function getDailyCountsStorageKey(): string {
  const now = new Date();
  return `zahed_hisn_counts_v2_${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function loadDailyCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(getDailyCountsStorageKey());
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveDailyCounts(counts: Record<string, number>): void {
  try {
    localStorage.setItem(getDailyCountsStorageKey(), JSON.stringify(counts));
  } catch {
    // ignore storage errors
  }
}

/**
 * Automatic multi-sheikh priority resolution (STRICTLY REAL HUMAN SHEIKHS ONLY):
 * - Quranic Duas: Muhammad Jibril -> Mishary Al-Afasy -> Al-Husary -> Al-Minshawi
 * - Sunnah / Shaarawi Duas: Imam Al-Shaarawi -> Hisn al-Muslim -> Mishary Al-Afasy -> Muhammad Jibril
 * - Adhkar: Muhammad Jibril -> Mishary Al-Afasy -> Hisn al-Muslim -> Al-Husary -> Imam Al-Shaarawi
 */
function resolveAutoRealSheikhUrls(item: HisnAdhkarItem): { urls: string[]; artistAr: string } {
  const isQuranDua = item.duaSourceKind === 'quran';
  const isSunnahDua = item.duaSourceKind === 'sunnah';

  const ordered: Array<string | undefined> = isQuranDua
    ? [
        item.audioUrls.jibril,
        item.audioUrls.afasy,
        item.audioUrls.husary,
        item.audioUrls.minshawi,
        item.audioUrls.hisn,
      ]
    : isSunnahDua
    ? [
        item.audioUrls.shaarawy,
        item.audioUrls.hisn,
        item.audioUrls.jibril,
        item.audioUrls.afasy,
      ]
    : [
        item.audioUrls.jibril,
        item.audioUrls.afasy,
        item.audioUrls.hisn,
        item.audioUrls.husary,
        item.audioUrls.minshawi,
        item.audioUrls.shaarawy,
      ];

  const unique: string[] = [];
  for (const url of ordered) {
    if (url && !unique.includes(url)) unique.push(url);
  }

  const artistAr = isSunnahDua
    ? item.audioUrls.shaarawy
      ? 'الشيخ محمد متولي الشعراوي / حصن المسلم'
      : 'حصن المسلم — صوت بشري موثّق'
    : 'الشيخ محمد جبريل / مشاري العفاسي / كبار القراء';

  return { urls: unique, artistAr };
}

export const DailyAdhkarWorkspace: React.FC = () => {
  const { locale, theme, navigate } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const labels = ADHKAR_LOCALIZED[locale] || ADHKAR_LOCALIZED.en;

  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [category, setCategory] = useState<AdhkarCategoryId>(() => {
    try {
      const requested = sessionStorage.getItem('zahed_initial_adhkar_tab') as AdhkarCategoryId | null;
      if (requested) {
        sessionStorage.removeItem('zahed_initial_adhkar_tab');
        if (COMPACT_TABS.some((t) => t.id === requested)) return requested;
      }
    } catch {
      // ignore
    }
    const h = new Date().getHours();
    if (h >= 4 && h < 13) return 'morning';
    if (h >= 15 && h < 21) return 'evening';
    if (h >= 21 || h < 4) return 'sleep';
    return 'morning';
  });
  const [prayerSub, setPrayerSub] = useState<PrayerSubCategoryId>('fajr');
  const [duaFilter, setDuaFilter] = useState<DuaFilterMode>('all');
  const [duaMenuOpen, setDuaMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [navDir, setNavDir] = useState<1 | -1>(1);
  const [tapPulse, setTapPulse] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>(() => loadDailyCounts());
  const [customRepeatMap, setCustomRepeatMap] = useState<Record<string, number>>({});
  const [fontScale, setFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('zahed_adhkar_font_scale'));
      return saved >= 0.85 && saved <= 1.45 ? saved : 1;
    } catch {
      return 1;
    }
  });
  const [audioStatus, setAudioStatus] = useState<AdhkarPlaybackStatus>('idle');
  const [continuousMode, setContinuousMode] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedTick, setSavedTick] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shareCardOpen, setShareCardOpen] = useState(false);

  useEffect(() => {
    const onPrefs = () => setPrefs(loadWorshipPrefs());
    const onSaved = () => setSavedTick((t) => t + 1);
    window.addEventListener('zahed:worship-prefs-changed', onPrefs);
    window.addEventListener('zahed:worship-saved-changed', onSaved);
    const unsubAudio = subscribeAdhkarAudioStatus(setAudioStatus);
    return () => {
      window.removeEventListener('zahed:worship-prefs-changed', onPrefs);
      window.removeEventListener('zahed:worship-saved-changed', onSaved);
      unsubAudio();
      stopAdhkarAudio();
    };
  }, []);

  const items = useMemo(
    () =>
      getAdhkarListForTab(category, {
        prayer: prayerSub,
        includeYasin: prefs.includeYasinInMorning,
        duaFilter,
      }),
    [category, prayerSub, prefs.includeYasinInMorning, duaFilter]
  );

  useEffect(() => {
    setActiveIndex(0);
    setContinuousMode(false);
    stopAdhkarAudio();
  }, [category, prayerSub, duaFilter]);

  const currentItem = items[activeIndex] || items[0];

  const getTargetCount = useCallback(
    (item: HisnAdhkarItem) => customRepeatMap[item.id] ?? item.repeatCount,
    [customRepeatMap]
  );

  const activeTarget = currentItem ? getTargetCount(currentItem) : 1;
  const activeCount = currentItem ? counts[currentItem.id] || 0 : 0;
  const isCurrentDone = activeCount >= activeTarget;
  const currentDhikrProgress = activeTarget > 0 ? Math.min(1, activeCount / activeTarget) : 0;

  const categoryCompletedCount = useMemo(() => {
    let done = 0;
    for (const item of items) {
      const t = customRepeatMap[item.id] ?? item.repeatCount;
      if ((counts[item.id] || 0) >= t) done++;
    }
    return done;
  }, [items, counts, customRepeatMap]);

  const itemsRef = useRef(items);
  itemsRef.current = items;
  const countsRef = useRef(counts);
  countsRef.current = counts;
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const continuousRef = useRef(continuousMode);
  continuousRef.current = continuousMode;
  const getTargetRef = useRef(getTargetCount);
  getTargetRef.current = getTargetCount;

  const updatePrefsPatch = (patch: Partial<WorshipPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveWorshipPrefs(next);
  };

  const adjustFont = (delta: number) => {
    setFontScale((prev) => {
      const next = Math.max(0.85, Math.min(1.45, Number((prev + delta).toFixed(2))));
      try {
        localStorage.setItem('zahed_adhkar_font_scale', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const playItemAt = useCallback((idx: number, keepContinuous: boolean) => {
    const list = itemsRef.current;
    const item = list[idx];
    if (!item) {
      setContinuousMode(false);
      stopAdhkarAudio();
      return;
    }

    setActiveIndex(idx);
    setContinuousMode(keepContinuous);
    continuousRef.current = keepContinuous;

    const { urls, artistAr } = resolveAutoRealSheikhUrls(item);

    void playAdhkarAudioTrack({
      urls,
      fallbackTextAr: '',
      title: item.title,
      artist: artistAr,
      onNextTrack: () => {
        if (idx < itemsRef.current.length - 1) {
          playItemAt(idx + 1, continuousRef.current);
        }
      },
      onPrevTrack: () => {
        if (idx > 0) {
          playItemAt(idx - 1, continuousRef.current);
        }
      },
      onEnded: () => {
        const currentCounts = countsRef.current;
        const target = getTargetRef.current(item);
        const prevVal = currentCounts[item.id] || 0;
        const nextVal = Math.min(target, prevVal + 1);
        const updated = { ...currentCounts, [item.id]: nextVal };
        countsRef.current = updated;
        setCounts(updated);
        saveDailyCounts(updated);

        if (!continuousRef.current && !prefsRef.current.adhkarAutoPlayNext) {
          return;
        }

        const audioRepeatCap = target <= 10 ? target : 1;
        if (nextVal < audioRepeatCap && continuousRef.current) {
          window.setTimeout(() => {
            if (continuousRef.current) {
              playItemAt(idx, true);
            }
          }, 420);
          return;
        }

        if (prefsRef.current.adhkarAutoPlayNext && continuousRef.current) {
          if (idx < itemsRef.current.length - 1) {
            window.setTimeout(() => {
              if (continuousRef.current) {
                playItemAt(idx + 1, true);
              }
            }, 650);
          } else {
            setContinuousMode(false);
            continuousRef.current = false;
            if (prefsRef.current.soundEnabled) playCompletionChime();
          }
        }
      },
    });
  }, []);

  useEffect(() => {
    const win = window as unknown as { __zahedAdhkarWorkspaceMounted?: boolean };
    win.__zahedAdhkarWorkspaceMounted = true;
    const onAutoStart = (e: Event) => {
      const detail = (e as CustomEvent<{ category?: AdhkarCategoryId; prayer?: PrayerSubCategoryId }>).detail;
      if (detail?.category) {
        setCategory(detail.category);
        if (detail.prayer) setPrayerSub(detail.prayer);
        window.setTimeout(() => {
          playItemAt(0, true);
        }, 350);
      }
    };
    window.addEventListener('zahed:auto-start-adhkar', onAutoStart);
    return () => {
      win.__zahedAdhkarWorkspaceMounted = false;
      window.removeEventListener('zahed:auto-start-adhkar', onAutoStart);
    };
  }, [playItemAt]);

  // Single clean Play / Stop toggle button (clicking Play starts; clicking again stops cleanly!)
  const handleTogglePlayStop = () => {
    if (audioStatus === 'playing' || audioStatus === 'loading' || audioStatus === 'paused') {
      setContinuousMode(false);
      continuousRef.current = false;
      stopAdhkarAudio();
      return;
    }
    if (currentItem && activeCount >= activeTarget) {
      const resetCounts = { ...counts, [currentItem.id]: 0 };
      setCounts(resetCounts);
      countsRef.current = resetCounts;
      saveDailyCounts(resetCounts);
    }
    playItemAt(activeIndex, prefs.adhkarAutoPlayNext);
  };

  const handleManualCountTap = () => {
    if (!currentItem) return;
    setTapPulse((p) => p + 1);
    if (activeCount >= activeTarget) {
      if (activeIndex < items.length - 1) {
        setNavDir(1);
        setActiveIndex((i) => i + 1);
      }
      return;
    }

    const nextCount = activeCount + 1;
    const updated = { ...counts, [currentItem.id]: nextCount };
    setCounts(updated);
    countsRef.current = updated;
    saveDailyCounts(updated);

    if (nextCount >= activeTarget) {
      if (prefs.soundEnabled) playCompletionChime();
      triggerGentleVibration(prefs.vibrateEnabled, [18, 40, 24]);
      if (activeIndex < items.length - 1) {
        window.setTimeout(() => {
          setNavDir(1);
          setActiveIndex((prev) =>
            prev === activeIndex ? Math.min(items.length - 1, prev + 1) : prev
          );
        }, 420);
      }
    } else {
      if (prefs.soundEnabled) playMisbahaBeadClack(1);
      triggerGentleVibration(prefs.vibrateEnabled, 12);
    }
  };

  const handleOpenHeartPurification = () => {
    stopAdhkarAudio();
    try {
      sessionStorage.setItem('zahed_tasbih_open_heart_mode', '1');
    } catch {
      // ignore
    }
    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
  };

  const handleResetActive = () => {
    if (!currentItem) return;
    const updated = { ...counts, [currentItem.id]: 0 };
    setCounts(updated);
    countsRef.current = updated;
    saveDailyCounts(updated);
  };

  const handleCopy = async () => {
    if (!currentItem) return;
    const txt = `${currentItem.title}\n\n${currentItem.arabicText}\n\n${currentItem.virtueAndSource}\n— موسوعة الزاهد الإسلامية الشاملة`;
    try {
      await navigator.clipboard.writeText(txt);
      setCopiedId(currentItem.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const handleShare = () => {
    if (!currentItem) return;
    setShareCardOpen(true);
  };

  const isSaved = useMemo(
    () => (currentItem ? isWorshipItemSaved(`hisn-${currentItem.id}`) : false),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentItem, savedTick]
  );

  const handleToggleSave = () => {
    if (!currentItem) return;
    toggleSavedWorshipItem({
      id: `hisn-${currentItem.id}`,
      category: category === 'duas' ? 'duas' : 'adhkar',
      categoryLabelAr: ADHKAR_LOCALIZED.ar.tabs[category],
      categoryLabelEn: ADHKAR_LOCALIZED.en.tabs[category],
      textAr: currentItem.arabicText,
      textEn: currentItem.textEn,
      sourceAr: currentItem.virtueAndSource,
      sourceEn: currentItem.virtueAndSourceEn,
    });
    setSavedTick((t) => t + 1);
  };

  const handleOpenInStudio = () => {
    if (!currentItem) return;
    stopAdhkarAudio();
    const { urls, artistAr } = resolveAutoRealSheikhUrls(currentItem);
    const isQuranContent =
      currentItem.duaSourceKind === 'quran' ||
      currentItem.id.includes('kursi') ||
      currentItem.id.includes('ikhlas') ||
      currentItem.id.includes('falaq') ||
      currentItem.id.includes('nas') ||
      currentItem.id.includes('baqarah') ||
      currentItem.id.includes('mulk') ||
      currentItem.id.includes('yasin');

    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? `${labels.tabs[category]} · ${currentItem.title}`
          : `${labels.tabs[category]} · ${currentItem.titleEn}`,
        mainText: currentItem.arabicText,
        source: isAr ? currentItem.virtueAndSource : currentItem.virtueAndSourceEn,
        isQuranText: isQuranContent,
        lockedContent: true,
        audioUrl: urls[0],
        fallbackAudioUrl: urls[1],
        audioLabelAr: artistAr,
        audioLabelEn: 'Verified Human Sheikh Recitation',
      },
      navigate
    );
  };

  const isAudioActive = audioStatus === 'playing' || audioStatus === 'loading';

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="adhkar"
        title={labels.pageTitle}
        fillHeight
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="w-full max-w-3xl mx-auto flex-1 min-h-0 flex flex-col gap-1.5 sm:gap-2">
          {/* 1. IMMEDIATELY BELOW HEADER: Full-Height Illuminated Dhikr/Dua Card (ZERO top blank gap, ZERO clipping!) */}
          {currentItem && (
            <div
              className={`flex-1 min-h-0 flex flex-col rounded-3xl border shadow-2xl overflow-hidden transition-all duration-300 ${
                isCurrentDone
                  ? isDark
                    ? 'bg-gradient-to-b from-[#0f4432] via-[#0c3527] to-[#08261c] border-emerald-400/75 shadow-[0_0_28px_rgba(16,185,129,0.22)]'
                    : 'bg-gradient-to-b from-[#eefaf2] via-[#e2f5e9] to-[#d6eedf] border-emerald-600/60 shadow-[0_10px_28px_rgba(16,185,129,0.14)]'
                  : isAudioActive
                  ? isDark
                    ? 'bg-gradient-to-b from-[#104233] via-[#0a2f24] to-[#07211a] border-[#f0cf7b]/85 shadow-[0_0_26px_rgba(230,194,110,0.22)]'
                    : 'bg-gradient-to-b from-[#fffef9] via-[#fbf4e1] to-[#f2e6cb] border-[#c8a24a] shadow-[0_10px_28px_rgba(200,162,74,0.22)]'
                  : isDark
                  ? 'bg-gradient-to-b from-[#0d382b] via-[#092b21] to-[#072019] border-[#e2be6c]/55'
                  : 'bg-gradient-to-b from-[#fffef9] via-[#fbf5e6] to-[#f3e9d3] border-[#a88233]/50'
              }`}
            >
              {/* Clean Card Top Row: Title + Compact Action Icons (Heart Mode/Studio/Heart/Copy/Share/Reset/A-/A+) */}
              <div
                className={`shrink-0 px-2.5 sm:px-4 py-1.5 sm:py-2 border-b flex items-center justify-between gap-1.5 ${
                  isDark ? 'border-[#cfa958]/22 bg-black/15' : 'border-[#a88233]/20 bg-[#f6ecd7]/75'
                }`}
              >
                <div className="min-w-0 flex items-center gap-1.5">
                  <span
                    className={`px-1.5 py-0.5 rounded-lg text-[10px] font-extrabold tabular-nums shrink-0 ${
                      isDark
                        ? 'bg-[#174d3b] text-[#f5dfa0] border border-[#e2be6c]/35'
                        : 'bg-[#164a38] text-[#faf3de]'
                    }`}
                  >
                    {toArabicDigits(String(activeIndex + 1), isAr)}/{toArabicDigits(String(items.length), isAr)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg text-[10px] font-extrabold tabular-nums shrink-0 ${
                      categoryCompletedCount >= items.length && items.length > 0
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : isDark
                        ? 'bg-[#0b2f24] text-[#9de6c4] border border-emerald-400/30'
                        : 'bg-emerald-700/12 text-emerald-800 border border-emerald-700/25'
                    }`}
                    title={isAr ? 'الأذكار المنجزة في هذا القسم' : 'Completed in this section'}
                  >
                    <Check className="w-2.5 h-2.5" />
                    {toArabicDigits(String(categoryCompletedCount), isAr)}
                  </span>
                  <h2 className="font-editorial text-xs sm:text-sm font-extrabold truncate">
                    {isAr ? currentItem.title : currentItem.titleEn}
                  </h2>
                  {audioStatus === 'playing' && (
                    <span
                      className="inline-flex items-end gap-[2px] h-3 shrink-0 px-1"
                      aria-hidden="true"
                    >
                      {[0, 1, 2].map((bar) => (
                        <motion.span
                          key={bar}
                          className={`w-[2.5px] rounded-full ${
                            isDark ? 'bg-[#f1cd78]' : 'bg-[#164a38]'
                          }`}
                          animate={{ height: ['35%', '100%', '45%'] }}
                          transition={{
                            duration: 0.72 + bar * 0.14,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: bar * 0.12,
                          }}
                        />
                      ))}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleOpenHeartPurification}
                    title={labels.heartMode}
                    aria-label={labels.heartMode}
                    className={`zahed-motion-surface h-7 px-1.5 sm:px-2 rounded-lg border flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      isDark
                        ? 'bg-[#174d3b]/90 border-[#e8c673]/55 text-[#fae3a0] hover:bg-[#1e5f49]'
                        : 'bg-[#fbf4e1] border-[#b78f3c]/55 text-[#143d2e] hover:bg-[#f2e4c4]'
                    }`}
                  >
                    <TriColorHeartBadge className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[10px] font-extrabold whitespace-nowrap">
                      {isAr ? 'القلب' : 'Heart'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenInStudio}
                    title={labels.studioBtn}
                    aria-label={labels.studioBtn}
                    className={`zahed-motion-surface w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                      isDark
                        ? 'bg-[#174d3b] border-[#e8c673]/55 text-[#fae3a0] hover:bg-[#1e5f49]'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de] hover:bg-[#1f5e48]'
                    }`}
                  >
                    <Palette className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustFont(-0.1)}
                    aria-label="A-"
                    className={`zahed-motion-surface w-7 h-7 rounded-lg border text-[10px] font-extrabold flex items-center justify-center cursor-pointer ${
                      isDark
                        ? 'bg-[#08241c] border-[#cfa958]/30 text-[#e8d297]'
                        : 'bg-white border-[#a88233]/30 text-[#164a38]'
                    }`}
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustFont(0.1)}
                    aria-label="A+"
                    className={`zahed-motion-surface w-7 h-7 rounded-lg border text-[10px] font-extrabold flex items-center justify-center cursor-pointer ${
                      isDark
                        ? 'bg-[#08241c] border-[#cfa958]/30 text-[#e8d297]'
                        : 'bg-white border-[#a88233]/30 text-[#164a38]'
                    }`}
                  >
                    A+
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleSave}
                    aria-label={labels.bookmark}
                    className={`zahed-motion-surface w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer ${
                      isSaved
                        ? 'bg-rose-600/90 border-rose-400 text-white'
                        : isDark
                        ? 'bg-[#08241c] border-[#cfa958]/30 text-[#e8d297]'
                        : 'bg-white border-[#a88233]/30 text-[#164a38]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={labels.copy}
                    className={`zahed-motion-surface w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer ${
                      isDark
                        ? 'bg-[#08241c] border-[#cfa958]/30 text-[#e8d297]'
                        : 'bg-white border-[#a88233]/30 text-[#164a38]'
                    }`}
                  >
                    {copiedId === currentItem.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label={labels.share}
                    className={`zahed-motion-surface w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer ${
                      isDark
                        ? 'bg-[#08241c] border-[#cfa958]/30 text-[#e8d297]'
                        : 'bg-white border-[#a88233]/30 text-[#164a38]'
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetActive}
                    aria-label={labels.reset}
                    className={`zahed-motion-surface w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer ${
                      isDark
                        ? 'bg-[#08241c] border-[#cfa958]/30 text-[#e8d297]'
                        : 'bg-white border-[#a88233]/30 text-[#164a38]'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Illuminated Golden Per-Dhikr Progress Strip (transitions to radiant emerald on 100%) */}
              <div
                className={`shrink-0 h-2 w-full overflow-hidden ${
                  isDark ? 'bg-[#061c16]' : 'bg-[#eadec5]'
                }`}
                role="progressbar"
                aria-valuenow={Math.round(currentDhikrProgress * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <motion.div
                  className="h-full rounded-full"
                  initial={false}
                  animate={{ width: `${Math.max(4, Math.min(100, currentDhikrProgress * 100))}%` }}
                  transition={{ type: 'spring', stiffness: 210, damping: 26 }}
                  style={{
                    background: isCurrentDone
                      ? 'linear-gradient(90deg, #059669, #34d399, #10b981)'
                      : 'linear-gradient(90deg, #b88b32, #f5da88, #c8a24a)',
                    boxShadow: isCurrentDone
                      ? '0 0 10px rgba(52, 211, 153, 0.55)'
                      : '0 0 10px rgba(233, 199, 112, 0.48)',
                  }}
                />
              </div>

              {/* Tap-to-Count Full-Height Dhikr Body with Smooth Directional Card Transitions */}
              <div
                onClick={handleManualCountTap}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleManualCountTap();
                  }
                }}
                className="zahed-motion-surface flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-7 py-4 sm:py-6 flex flex-col cursor-pointer select-none"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentItem.id}
                    initial={{ opacity: 0, x: (isAr ? -1 : 1) * navDir * 22 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: (isAr ? 1 : -1) * navDir * 22 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="my-auto w-full flex flex-col items-center"
                  >
                    {currentItem.repeatOptions && currentItem.repeatOptions.length > 1 && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="mb-3 flex items-center justify-center gap-1.5"
                      >
                        <span className="text-[11px] font-bold opacity-75">{labels.target}</span>
                        {currentItem.repeatOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setCustomRepeatMap((prev) => ({ ...prev, [currentItem.id]: opt }))
                            }
                            className={`zahed-motion-surface px-2 py-0.5 rounded-lg border text-xs font-extrabold tabular-nums cursor-pointer ${
                              activeTarget === opt
                                ? isDark
                                  ? 'bg-[#e6c26e] border-[#fff0be] text-[#0c2b21]'
                                  : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                                : isDark
                                ? 'bg-[#08241c] border-[#cfa958]/35 text-[#dfd5bf]'
                                : 'bg-white border-[#a88233]/35 text-[#164a38]'
                            }`}
                          >
                            {toArabicDigits(String(opt), isAr)}×
                          </button>
                        ))}
                      </div>
                    )}

                    <motion.p
                      key={`txt-${currentItem.id}-${tapPulse}`}
                      initial={tapPulse > 0 ? { scale: 0.992 } : false}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      dir="rtl"
                      style={{ fontSize: `${(1.36 * fontScale).toFixed(2)}rem`, lineHeight: 2.05 }}
                      className={`font-editorial text-center font-bold tracking-normal w-full ${
                        isDark ? 'text-[#fbf5e6]' : 'text-[#102f24]'
                      }`}
                    >
                      {currentItem.arabicText}
                    </motion.p>

                    {!isAr && currentItem.textEn && (
                      <p className="mt-3 text-center text-xs sm:text-sm opacity-85 leading-relaxed">
                        {currentItem.textEn}
                      </p>
                    )}

                    <div
                      className={`mt-4 pt-2.5 border-t text-center text-[11px] sm:text-xs leading-snug font-semibold flex items-center justify-center gap-1.5 w-full ${
                        isDark
                          ? 'border-[#cfa958]/20 text-[#e6cf93]'
                          : 'border-[#a88233]/20 text-[#235644]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0 opacity-80" />
                      <span>{isAr ? currentItem.virtueAndSource : currentItem.virtueAndSourceEn}</span>
                    </div>

                    {currentItem.isTasbihLink && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 flex flex-wrap items-center justify-center gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            stopAdhkarAudio();
                            navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
                          }}
                          className={`zahed-motion-surface px-3.5 py-1.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 shadow cursor-pointer ${
                            isDark
                              ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21]'
                              : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                          }`}
                        >
                          <CircleDot className="w-3.5 h-3.5" />
                          <span>{labels.openMisbaha}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleOpenHeartPurification}
                          className={`zahed-motion-surface px-3.5 py-1.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 shadow cursor-pointer ${
                            isDark
                              ? 'bg-[#123f30] border-[#e8c673]/60 text-[#fae6af]'
                              : 'bg-[#fbf4e1] border-[#b78f3c]/60 text-[#143d2e]'
                          }`}
                        >
                          <TriColorHeartBadge className="w-3.5 h-3.5 shrink-0" />
                          <span>{labels.heartMode}</span>
                        </button>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* 2. DIRECTLY UNDER DHIKR CARD: Clean Mushaf-Style Audio & Navigation Bar (Auto Real Sheikh — ZERO reciter dropdown!) */}
          <div
            className={`shrink-0 px-2 sm:px-3 py-1.5 rounded-2xl border flex items-center justify-between gap-1.5 shadow-md ${
              isDark
                ? 'bg-[#092a21]/95 border-[#cfa958]/42 text-[#f2ead6]'
                : 'bg-[#fffdf7]/95 border-[#a88233]/42 text-[#133d2e]'
            }`}
          >
            {/* Prev */}
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={() => {
                setNavDir(-1);
                const prev = Math.max(0, activeIndex - 1);
                if (audioStatus === 'playing') playItemAt(prev, continuousMode);
                else setActiveIndex(prev);
              }}
              aria-label={labels.prev}
              className={`zahed-motion-surface px-2.5 sm:px-3 py-1.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-35 ${
                isDark
                  ? 'bg-[#061e17] border-[#cfa958]/35 text-[#f2db9d]'
                  : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#143d2e]'
              }`}
            >
              {isAr ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
              <span>{labels.prev}</span>
            </button>

            {/* Center Unified Controls: Play/Stop Toggle (Auto Real Sheikh) | Counter Chip | Sequential Auto-Play */}
            <div className="flex items-center justify-center gap-2 min-w-0 flex-1">
              {/* Single Play / Stop Toggle */}
              <button
                type="button"
                onClick={handleTogglePlayStop}
                aria-label={isAudioActive ? 'Stop' : 'Play'}
                className={`zahed-motion-surface w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-sm ${
                  isAudioActive
                    ? 'bg-rose-600 border-rose-400 text-white'
                    : isDark
                    ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                }`}
              >
                {audioStatus === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : audioStatus === 'playing' ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </button>

              {/* Compact Interactive Counter Chip (e.g. ١ / ٧) */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={handleManualCountTap}
                className={`zahed-motion-surface px-3.5 py-1.5 rounded-xl border text-xs font-extrabold tabular-nums inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${
                  isCurrentDone
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : isDark
                    ? 'bg-[#154838] border-[#e6c26e]/60 text-[#fae6af]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                }`}
              >
                {isCurrentDone && <Check className="w-3.5 h-3.5 shrink-0" />}
                <span>
                  {toArabicDigits(String(activeCount), isAr)} / {toArabicDigits(String(activeTarget), isAr)}
                </span>
              </motion.button>

              {/* Sequential Auto-Play Toggle */}
              <button
                type="button"
                onClick={() => updatePrefsPatch({ adhkarAutoPlayNext: !prefs.adhkarAutoPlayNext })}
                title={labels.sequentialListening}
                aria-label={labels.sequentialListening}
                className={`zahed-motion-surface h-9 px-2.5 rounded-xl border flex items-center justify-center gap-1 shrink-0 cursor-pointer transition-colors ${
                  prefs.adhkarAutoPlayNext
                    ? isDark
                      ? 'bg-[#184f3d] border-[#e6c26e]/70 text-[#f7e2a4]'
                      : 'bg-[#e7dac0] border-[#a88233]/70 text-[#143d2e]'
                    : isDark
                    ? 'bg-[#061e17] border-[#cfa958]/20 text-[#9db1a7]'
                    : 'bg-white border-[#a88233]/25 text-[#5c7267]'
                }`}
              >
                <Repeat className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline text-[10px] font-extrabold whitespace-nowrap">
                  {labels.sequentialListening}
                </span>
              </button>
            </div>

            {/* Next */}
            <button
              type="button"
              disabled={activeIndex >= items.length - 1}
              onClick={() => {
                setNavDir(1);
                const next = Math.min(items.length - 1, activeIndex + 1);
                if (audioStatus === 'playing') playItemAt(next, continuousMode);
                else setActiveIndex(next);
              }}
              aria-label={labels.next}
              className={`zahed-motion-surface px-2.5 sm:px-3 py-1.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-35 ${
                isDark
                  ? 'bg-[#061e17] border-[#cfa958]/35 text-[#f2db9d]'
                  : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#143d2e]'
              }`}
            >
              <span>{labels.next}</span>
              {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* 3. AT THE BOTTOM (above the 6-icon worship bar): Compact 4x2 Paired Tabs + Prayer Sub-Row / Duas Dropdown Filter */}
          <div className="shrink-0 flex flex-col gap-1">
            {category === 'after_prayer' && (
              <div className="flex flex-col gap-1">
                {prayerSub === 'asr' && (
                  <div
                    className={`px-2.5 py-1 rounded-xl border text-[11px] font-bold flex items-center justify-between gap-2 ${
                      isDark
                        ? 'bg-[#134234]/80 border-[#e6c26e]/40 text-[#f5df9f]'
                        : 'bg-[#f6ebd3] border-[#a88233]/40 text-[#153f30]'
                    }`}
                  >
                    <span className="truncate">{labels.asrReminder}</span>
                    <button
                      type="button"
                      onClick={() => setCategory('evening')}
                      className={`px-2 py-0.5 rounded-lg font-extrabold text-[10px] shrink-0 cursor-pointer ${
                        isDark ? 'bg-[#e6c26e] text-[#0c2b21]' : 'bg-[#164a38] text-[#faf3de]'
                      }`}
                    >
                      {labels.goEvening}
                    </button>
                  </div>
                )}
                <div className="grid grid-cols-5 gap-1">
                  {PRAYER_SUB_IDS.map((pid) => {
                    const active = prayerSub === pid;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => setPrayerSub(pid)}
                        className={`py-1 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-[#1d5e48] border-[#f0cf80] text-[#fae6af]'
                              : 'bg-[#1e5b46] border-[#1e5b46] text-[#faf3de]'
                            : isDark
                            ? 'bg-[#08261e]/85 border-[#cfa958]/22 text-[#d6ceb9]'
                            : 'bg-[#fffdf7] border-[#a88233]/25 text-[#1c4a3a]'
                        }`}
                      >
                        {labels.prayers[pid]}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Duas Filter Dropdown Bar (الكل / قرآن / سنة) shown cleanly when الأدعية is active */}
            {category === 'duas' && duaMenuOpen && (
              <div className="grid grid-cols-3 gap-1">
                {(['all', 'quran', 'sunnah'] as DuaFilterMode[]).map((mode) => {
                  const active = duaFilter === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setDuaFilter(mode);
                        setDuaMenuOpen(false);
                      }}
                      className={`py-1 px-2 rounded-xl border text-[11px] font-extrabold transition-all cursor-pointer truncate ${
                        active
                          ? isDark
                            ? 'bg-[#1d5e48] border-[#f0cf80] text-[#fae6af]'
                            : 'bg-[#1e5b46] border-[#1e5b46] text-[#faf3de]'
                          : isDark
                          ? 'bg-[#08261e]/90 border-[#cfa958]/28 text-[#dfd6be]'
                          : 'bg-[#fffdf7] border-[#a88233]/28 text-[#1c4a3a]'
                      }`}
                    >
                      {labels.duaFilters[mode]}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
              {COMPACT_TABS.map((tab) => {
                const Icon = tab.icon;
                const isSelected = category === tab.id;
                const isDuasTab = tab.id === 'duas';
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (isDuasTab) {
                        if (category === 'duas') {
                          setDuaMenuOpen((v) => !v);
                        } else {
                          setCategory('duas');
                          setDuaMenuOpen(true);
                        }
                      } else {
                        setCategory(tab.id);
                        setDuaMenuOpen(false);
                      }
                    }}
                    className={`px-1.5 py-1.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center justify-center gap-1 transition-all cursor-pointer truncate ${
                      isSelected
                        ? isDark
                          ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21] shadow-md'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de] shadow-md'
                        : isDark
                        ? 'bg-[#0b3025]/85 border-[#cfa958]/28 text-[#e7dec6] hover:border-[#cfa958]/60'
                        : 'bg-[#fcf8ee]/92 border-[#a88233]/28 text-[#144333] hover:bg-[#efe4cc]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {isDuasTab && isSelected && duaFilter !== 'all'
                        ? `${labels.tabs.duas} · ${labels.duaFilters[duaFilter]}`
                        : labels.tabs[tab.id]}
                    </span>
                    {isDuasTab && (
                      <ChevronDown
                        className={`w-3 h-3 shrink-0 transition-transform ${
                          isSelected && duaMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <IslamicShareCardModal
        open={shareCardOpen}
        onClose={() => setShareCardOpen(false)}
        payload={
          currentItem
            ? {
                badge: isAr
                  ? `${labels.tabs[category]} • ${currentItem.title}`
                  : `${labels.tabs[category]} • ${currentItem.titleEn}`,
                mainText: currentItem.arabicText,
                sourceText: isAr ? currentItem.virtueAndSource : currentItem.virtueAndSourceEn,
              }
            : null
        }
      />
    </>
  );
};
