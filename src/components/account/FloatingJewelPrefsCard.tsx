import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Mic,
  Moon,
  Radio,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { ALL_STATIONS } from '../../data/radio/stations';
import {
  getUnifiedRecitersSync,
  hydrateLiveMp3QuranReciters,
  subscribeReciterCatalog,
} from '../../mushaf/services/mushafReciterCatalog';
import {
  DEFAULT_ORB_FAVORITE_RADIO_IDS,
  DEFAULT_ORB_FAVORITE_RECITER_IDS,
  loadZahidOrbPrefs,
  saveZahidOrbPrefs,
  subscribeZahidOrbPrefs,
  type ZahidOrbPrefs,
  type ZahidOrbVisibilityMode,
} from '../../lib/zahidOrbSettings';
import {
  syncNativeFavoriteRadioStations,
  syncNativeFavoriteReciters,
} from '../../lib/nativeAndroidAdhanBridge';
import { scheduleUnifiedPrefsNativeSync } from '../../lib/unifiedPrefsMap';

interface ReciterOptionItem {
  id: string;
  nameAr: string;
  nameEn: string;
  server: string;
}

const CORE_FIVE_RECITERS: ReciterOptionItem[] = [
  {
    id: 'husary',
    nameAr: 'الشيخ محمود خليل الحصري',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary',
    server: 'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/',
  },
  {
    id: 'minshawi',
    nameAr: 'الشيخ محمد صديق المنشاوي',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi',
    server: 'https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/',
  },
  {
    id: 'abdulbasit',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    nameEn: 'Sheikh Abdul Basit Abdus Samad',
    server: 'https://download.quranicaudio.com/quran/abdul_basit_murattal/',
  },
  {
    id: 'afasy',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameEn: 'Sheikh Mishary Rashid Al-Afasy',
    server: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/',
  },
  {
    id: 'sudais',
    nameAr: 'الشيخ عبد الرحمن السديس',
    nameEn: 'Sheikh Abdul Rahman Al-Sudais',
    server: 'https://download.quranicaudio.com/quran/abdurrahmaan_as-sudays/',
  },
  {
    id: 'maher',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    server: 'https://download.quranicaudio.com/quran/maher_256/',
  },
  {
    id: 'jibreel',
    nameAr: 'الشيخ محمد جبريل',
    nameEn: 'Sheikh Muhammad Jibreel',
    server: 'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/',
  },
  {
    id: 'ajmy',
    nameAr: 'الشيخ أحمد بن علي العجمي',
    nameEn: 'Sheikh Ahmad Al-Ajmy',
    server: 'https://download.quranicaudio.com/quran/ahmed_ibn_3ali_al-3ajamy/',
  },
];

export const FloatingJewelPrefsCard: React.FC<{ isAr: boolean }> = ({ isAr }) => {
  const [prefs, setPrefs] = useState<ZahidOrbPrefs>(() => loadZahidOrbPrefs());
  const [sectionTab, setSectionTab] = useState<'radio' | 'reciters'>('radio');
  const [searchTerm, setSearchTerm] = useState('');
  const [catalogTick, setCatalogTick] = useState(0);
  const [savedToast, setSavedToast] = useState('');

  useEffect(() => {
    const unsubPrefs = subscribeZahidOrbPrefs(setPrefs);
    const unsubCatalog = subscribeReciterCatalog(() => setCatalogTick((t) => t + 1));
    void hydrateLiveMp3QuranReciters();
    return () => {
      unsubPrefs();
      unsubCatalog();
    };
  }, []);

  const reciterCatalog = useMemo<ReciterOptionItem[]>(() => {
    void catalogTick;
    const seen = new Set<string>();
    const list: ReciterOptionItem[] = [];
    for (const c of CORE_FIVE_RECITERS) {
      seen.add(c.id);
      list.push(c);
    }
    for (const r of getUnifiedRecitersSync()) {
      if (list.length >= 42) break;
      if (seen.has(r.id) || !r.mp3QuranServer) continue;
      seen.add(r.id);
      list.push({
        id: r.id,
        nameAr: r.nameAr,
        nameEn: r.nameAr,
        server: r.mp3QuranServer,
      });
    }
    return list;
  }, [catalogTick]);

  const commitPrefs = (next: ZahidOrbPrefs, message: string) => {
    setPrefs(next);
    saveZahidOrbPrefs(next);
    setSavedToast(message);
    window.setTimeout(() => setSavedToast(''), 2200);

    // Sync immediately to outside-app native Android Floating Jewel
    const favStationsPayload = next.favoriteRadioStationIds
      .map((id) => ALL_STATIONS.find((s) => s.id === id))
      .filter((s): s is (typeof ALL_STATIONS)[number] => Boolean(s))
      .map((s) => ({ id: s.id, name: s.names.ar, url: s.url }));
    if (favStationsPayload.length > 0) {
      void syncNativeFavoriteRadioStations(favStationsPayload);
    }

    const favRecitersPayload = next.favoriteReciterIds
      .map((id) => reciterCatalog.find((r) => r.id === id))
      .filter((r): r is ReciterOptionItem => Boolean(r))
      .map((r) => ({ id: r.id, name: r.nameAr, server: r.server }));
    if (favRecitersPayload.length > 0) {
      void syncNativeFavoriteReciters(favRecitersPayload);
    }

    scheduleUnifiedPrefsNativeSync(
      {
        mushafNightMode: next.mushafThemeMode === 'night',
        orbVisibilityMode: next.visibilityMode,
      },
      120
    );
  };

  const toggleStation = (stationId: string) => {
    const exists = prefs.favoriteRadioStationIds.includes(stationId);
    let nextIds: string[];
    if (exists) {
      if (prefs.favoriteRadioStationIds.length <= 1) return;
      nextIds = prefs.favoriteRadioStationIds.filter((id) => id !== stationId);
    } else {
      nextIds = [stationId, ...prefs.favoriteRadioStationIds].slice(0, 14);
    }
    commitPrefs(
      { ...prefs, favoriteRadioStationIds: nextIds },
      isAr ? 'تم تحديث القنوات المفضلة للجوهرة.' : 'Favorite radio channels updated.'
    );
  };

  const toggleReciter = (reciterId: string) => {
    const exists = prefs.favoriteReciterIds.includes(reciterId);
    let nextIds: string[];
    if (exists) {
      if (prefs.favoriteReciterIds.length <= 1) return;
      nextIds = prefs.favoriteReciterIds.filter((id) => id !== reciterId);
    } else {
      nextIds = [reciterId, ...prefs.favoriteReciterIds].slice(0, 12);
    }
    commitPrefs(
      { ...prefs, favoriteReciterIds: nextIds },
      isAr ? 'تم تحديث أصوات المقرئين المفضلين للجوهرة.' : 'Preferred reciters updated.'
    );
  };

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredStations = useMemo(() => {
    const favSet = new Set(prefs.favoriteRadioStationIds);
    const sorted = [...ALL_STATIONS].sort((a, b) => {
      const aFav = favSet.has(a.id) ? 0 : 1;
      const bFav = favSet.has(b.id) ? 0 : 1;
      return aFav - bFav;
    });
    if (!normalizedQuery) return sorted.slice(0, 36);
    return sorted
      .filter(
        (s) =>
          s.names.ar.toLowerCase().includes(normalizedQuery) ||
          s.names.en.toLowerCase().includes(normalizedQuery)
      )
      .slice(0, 36);
  }, [prefs.favoriteRadioStationIds, normalizedQuery]);

  const filteredReciters = useMemo(() => {
    const favSet = new Set(prefs.favoriteReciterIds);
    const sorted = [...reciterCatalog].sort((a, b) => {
      const aFav = favSet.has(a.id) ? 0 : 1;
      const bFav = favSet.has(b.id) ? 0 : 1;
      return aFav - bFav;
    });
    if (!normalizedQuery) return sorted;
    return sorted.filter(
      (r) =>
        r.nameAr.toLowerCase().includes(normalizedQuery) ||
        r.nameEn.toLowerCase().includes(normalizedQuery)
    );
  }, [reciterCatalog, prefs.favoriteReciterIds, normalizedQuery]);

  return (
    <div className="lg:col-span-12 rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-700/15 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {isAr ? 'تخصيص جوهرة الزاهد العائمة' : 'Floating Jewel Preferences'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'اختر قنوات الراديو المفضلة وأصوات المقرئين التي تظهر أولاً في جوهرة الزاهد (داخل التطبيق وخارجه) مع الحفاظ على القرّاء الخمسة كافتراضي.'
                : 'Customize your favorite radio stations and preferred reciters for the Floating Jewel (in-app and outside-app overlay).'}
            </p>
          </div>
        </div>

        {/* Floating Mushaf Default Day/Night Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              commitPrefs(
                {
                  ...prefs,
                  mushafThemeMode: prefs.mushafThemeMode === 'night' ? 'day' : 'night',
                },
                isAr
                  ? prefs.mushafThemeMode === 'night'
                    ? 'تم ضبط المصحف العائم على الوضع النهاري.'
                    : 'تم ضبط المصحف العائم على الوضع الليلي.'
                  : 'Floating Mushaf theme updated.'
              )
            }
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {prefs.mushafThemeMode === 'night' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isAr ? 'المصحف العائم: ليلي' : 'Floating Mushaf: Night'}</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>{isAr ? 'المصحف العائم: نهاري' : 'Floating Mushaf: Day'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {savedToast && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300"
        >
          {savedToast}
        </div>
      )}

      {/* Visibility Mode: Always / In-App Only / Outside Only */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5">
        <div className="text-xs font-extrabold text-[var(--text-primary)]">
          {isAr ? 'مكان ظهور الجوهرة' : 'Jewel Visibility'}
        </div>
        <div
          role="radiogroup"
          aria-label={isAr ? 'مكان ظهور الجوهرة' : 'Jewel Visibility'}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2"
        >
          {(
            [
              {
                id: 'always' as ZahidOrbVisibilityMode,
                labelAr: 'دايماً',
                labelEn: 'Always',
                descAr: 'تظهر داخل التطبيق وفوق التطبيقات الأخرى.',
                descEn: 'Shows inside the app and over other apps.',
              },
              {
                id: 'in_app_only' as ZahidOrbVisibilityMode,
                labelAr: 'جوه التطبيق بس',
                labelEn: 'In-App Only',
                descAr: 'تظهر داخل الزاهد فقط وتختفي خارج التطبيق.',
                descEn: 'Shows inside Al-Zahid only, hidden outside.',
              },
              {
                id: 'background_only' as ZahidOrbVisibilityMode,
                labelAr: 'برّه بس',
                labelEn: 'Outside Only',
                descAr: 'تظهر فوق التطبيقات الأخرى وتختفي داخل التطبيق.',
                descEn: 'Shows over other apps only, hidden in-app.',
              },
            ] as const
          ).map((opt) => {
            const selected = prefs.visibilityMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  commitPrefs(
                    { ...prefs, visibilityMode: opt.id },
                    isAr
                      ? `تم ضبط ظهور الجوهرة على: ${opt.labelAr}.`
                      : `Jewel visibility set to: ${opt.labelEn}.`
                  )
                }
                className={`rounded-xl border p-3 text-start space-y-1 cursor-pointer transition-colors ${
                  selected
                    ? 'border-[var(--accent-gold)] bg-emerald-600/12 dark:bg-emerald-500/15 text-[var(--text-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">
                    {isAr ? opt.labelAr : opt.labelEn}
                  </span>
                  {selected && (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </div>
                <p className="text-[11px] leading-snug text-[var(--text-secondary)]">
                  {isAr ? opt.descAr : opt.descEn}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs: Favorite Radio Channels vs Preferred Reciters */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSectionTab('radio');
              setSearchTerm('');
            }}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              sectionTab === 'radio'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? `قنوات الراديو المفضلة (${prefs.favoriteRadioStationIds.length})`
                : `Favorite Radio Channels (${prefs.favoriteRadioStationIds.length})`}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSectionTab('reciters');
              setSearchTerm('');
            }}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              sectionTab === 'reciters'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? `أصوات المقرئين المفضلين (${prefs.favoriteReciterIds.length})`
                : `Preferred Reciters (${prefs.favoriteReciterIds.length})`}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            commitPrefs(
              sectionTab === 'radio'
                ? { ...prefs, favoriteRadioStationIds: DEFAULT_ORB_FAVORITE_RADIO_IDS }
                : { ...prefs, favoriteReciterIds: DEFAULT_ORB_FAVORITE_RECITER_IDS },
              isAr ? 'تمت استعادة الإعدادات الافتراضية.' : 'Restored default selection.'
            )
          }
          className="min-h-[34px] px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-[11px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{isAr ? 'استعادة الافتراضي' : 'Reset Defaults'}</span>
        </button>
      </div>

      {/* Search Box */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={
            sectionTab === 'radio'
              ? isAr
                ? 'ابحث عن إذاعة أو قناة قرآنية...'
                : 'Search radio channels...'
              : isAr
                ? 'ابحث عن اسم القارئ...'
                : 'Search reciters...'
          }
          className="w-full min-h-[40px] ps-9 pe-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
      </div>

      {/* Multi-Select Grid */}
      {sectionTab === 'radio' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[240px] overflow-y-auto pe-1">
          {filteredStations.map((st) => {
            const active = prefs.favoriteRadioStationIds.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => toggleStation(st.id)}
                className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold text-start flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  active
                    ? 'border-emerald-600 bg-emerald-600/12 text-[var(--text-primary)] dark:border-emerald-400 dark:bg-emerald-500/15'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="break-words leading-snug flex items-center gap-1.5 min-w-0">
                  <Star
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-[var(--text-muted)]'
                    }`}
                  />
                  <span className="break-words leading-snug">{isAr ? st.names.ar : st.names.en}</span>
                </span>
                {active && (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[240px] overflow-y-auto pe-1">
          {filteredReciters.map((rec) => {
            const active = prefs.favoriteReciterIds.includes(rec.id);
            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => toggleReciter(rec.id)}
                className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold text-start flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  active
                    ? 'border-emerald-600 bg-emerald-600/12 text-[var(--text-primary)] dark:border-emerald-400 dark:bg-emerald-500/15'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="break-words leading-snug flex items-center gap-1.5 min-w-0">
                  <Star
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-[var(--text-muted)]'
                    }`}
                  />
                  <span className="break-words leading-snug">{isAr ? rec.nameAr : rec.nameEn}</span>
                </span>
                {active && (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
