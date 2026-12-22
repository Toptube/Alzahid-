import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  AudioLines,
  BookOpen,
  CalendarCheck,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Film,
  Filter,
  GitCompare,
  GraduationCap,
  HardDrive,
  Heart,
  Info,
  Layers,
  Moon,
  Palette,
  RotateCcw,
  Search,
  Star,
  Sun,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import { useMushafI18n } from '../data/mushafI18n';
import { toArabicIndicDigits } from '../data/quranFallback';
import {
  BORDER_OPTIONS,
  DEFAULT_CUSTOM_THEME,
  DEFAULT_MUSHAF_SETTINGS,
  MUSHAF_THEMES,
  QURAN_FONTS,
  RIWAYAT_OPTIONS,
} from '../data/themes';
import {
  filterAndSortMushafReciters,
  getReciterUiStrings,
  getUnifiedRecitersSync,
  hydrateLiveMp3QuranReciters,
  MushafReciterSchool,
  MushafReciterSort,
  subscribeReciterCatalog,
  UnifiedMushafReciter,
} from '../services/mushafReciterCatalog';
import {
  BorderStyleId,
  CustomThemeConfig,
  FontId,
  HifzMaskMode,
  LayoutStyle,
  MushafSettings,
  MushafTheme,
  OfflineConfig,
  RiwayahId,
  ScriptType,
  ThemeId,
  ViewMode,
} from '../types/mushaf';
import { OfflineManagerSection } from './OfflineManagerSection';

interface ThemeLabDrawerProps {
  open: boolean;
  initialTab?: 'appearance' | 'fonts' | 'audio' | 'offline';
  onClose: () => void;
  settings: MushafSettings;
  theme: MushafTheme;
  currentPage: number;
  offlineConfig: OfflineConfig;
  favoriteReciterIds?: string[];
  onToggleFavoriteReciter?: (reciterId: string) => void;
  onUpdate: (partial: Partial<MushafSettings>) => void;
  onToggleTahajjud?: () => void;
  onSelectReadingMode?: (mode: 'normal' | 'tajweed' | 'tahajjud') => void;
  onChangeHifzMode?: (mode: HifzMaskMode) => void;
  onUpdateOfflineConfig: (next: OfflineConfig) => void;
  onOpenHifz: () => void;
  onOpenKhatmah?: () => void;
  onOpenStudio: () => void;
  onOpenMutashabihat: () => void;
  onOpenTajweedRules: () => void;
  onOpenAbout: () => void;
}

export const ThemeLabDrawer: React.FC<ThemeLabDrawerProps> = ({
  open,
  initialTab = 'appearance',
  onClose,
  settings,
  theme,
  currentPage,
  offlineConfig,
  favoriteReciterIds = [],
  onToggleFavoriteReciter,
  onUpdate,
  onToggleTahajjud,
  onSelectReadingMode,
  onUpdateOfflineConfig,
  onOpenHifz,
  onOpenKhatmah,
  onOpenStudio,
  onOpenMutashabihat,
  onOpenTajweedRules,
  onOpenAbout,
}) => {
  const { locale, dir, formatNum } = useMushafI18n();
  const isArabicLocale = locale === 'ar';
  const recUi = useMemo(() => getReciterUiStrings(locale), [locale]);
  const [tab, setTab] = useState<'appearance' | 'fonts' | 'audio' | 'offline'>(
    initialTab,
  );
  const [themeFilter, setThemeFilter] = useState<'all' | 'light' | 'dark'>('all');
  const [allReciters, setAllReciters] = useState<UnifiedMushafReciter[]>(() =>
    getUnifiedRecitersSync(),
  );
  const [reciterSearch, setReciterSearch] = useState<string>('');
  const [selectedSchools, setSelectedSchools] = useState<MushafReciterSchool[]>([]);
  const [recitationStyle, setRecitationStyle] = useState<
    'all' | 'murattal' | 'mujawwad' | 'muallim'
  >('all');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [reciterSort, setReciterSort] = useState<MushafReciterSort>('era_asc');
  const [schoolDropdownOpen, setSchoolDropdownOpen] = useState<boolean>(false);
  const schoolDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    if (!schoolDropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        schoolDropdownRef.current &&
        !schoolDropdownRef.current.contains(e.target as Node)
      ) {
        setSchoolDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [schoolDropdownOpen]);

  useEffect(() => {
    if (!open || tab !== 'audio') return;
    setAllReciters(getUnifiedRecitersSync());
    const unsub = subscribeReciterCatalog(() => {
      setAllReciters(getUnifiedRecitersSync());
    });
    hydrateLiveMp3QuranReciters().then((updated) => {
      setAllReciters(updated);
    });
    return unsub;
  }, [open, tab]);

  const favoriteSet = useMemo(
    () => new Set(favoriteReciterIds),
    [favoriteReciterIds],
  );

  const hasOtherSchoolsSelected =
    selectedSchools.includes('gulf') || selectedSchools.includes('levant_maghreb');

  const activeSchoolFilterCount =
    (selectedSchools.includes('egyptian') ? 1 : 0) +
    (selectedSchools.includes('saudi') ? 1 : 0) +
    (hasOtherSchoolsSelected ? 1 : 0);

  const filteredReciters = useMemo(
    () =>
      filterAndSortMushafReciters(allReciters, {
        query: reciterSearch,
        selectedSchools,
        recitationStyle,
        favoritesOnly,
        favoriteIds: favoriteReciterIds,
        sort: reciterSort,
      }),
    [
      allReciters,
      reciterSearch,
      selectedSchools,
      recitationStyle,
      favoritesOnly,
      favoriteReciterIds,
      reciterSort,
    ],
  );

  const toggleSchoolFilter = (school: 'egyptian' | 'saudi' | 'other') => {
    setSelectedSchools((prev) => {
      if (school === 'other') {
        const active = prev.includes('gulf') || prev.includes('levant_maghreb');
        if (active) {
          return prev.filter((s) => s !== 'gulf' && s !== 'levant_maghreb');
        }
        return Array.from(new Set([...prev, 'gulf', 'levant_maghreb']));
      }
      return prev.includes(school)
        ? prev.filter((s) => s !== school)
        : [...prev, school];
    });
  };

  if (!open) return null;

  const enabledThemeIds = offlineConfig.enabledThemeIds;
  const allThemes = Object.values(MUSHAF_THEMES).filter((t) => {
    const isEnabled =
      enabledThemeIds.includes(t.id) || t.id === settings.themeId;
    if (!isEnabled) return false;
    if (themeFilter === 'light') return !t.isDark;
    if (themeFilter === 'dark') return t.isDark;
    return true;
  });

  const handleViewModeChange = (mode: ViewMode) => {
    if (mode === '2d-study') {
      onUpdate({ viewMode: mode, layoutStyle: 'study' });
    } else if (settings.layoutStyle === 'study') {
      onUpdate({ viewMode: mode, layoutStyle: 'flowing' });
    } else {
      onUpdate({ viewMode: mode });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] h-full flex flex-col border-r shadow-2xl overflow-hidden"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.surfaceBorder,
          color: theme.uiText,
        }}
      >
        {/* Clean Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0"
          style={{ borderColor: theme.surfaceBorder }}
        >
          <div className="min-w-0">
            <h2
              className="text-sm sm:text-base font-bold truncate"
              style={{ color: theme.accent }}
            >
              إعدادات مصحف الزاهد
            </h2>
            <p
              className="text-[11px] truncate"
              style={{ color: theme.mutedText }}
            >
              تخصيص المظهر والخطوط والتلاوة
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onUpdate({
                  tahajjudMode: false,
                  themeId: theme.isDark
                    ? 'royal-zahid-olive'
                    : 'night-zayti-amber',
                })
              }
              title={theme.isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="p-2 rounded-full border cursor-pointer"
              style={{ borderColor: theme.surfaceBorder, color: theme.accent }}
            >
              {theme.isDark ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onUpdate(DEFAULT_MUSHAF_SETTINGS)}
              title="استعادة الافتراضي"
              className="p-2 rounded-full border cursor-pointer"
              style={{
                borderColor: theme.surfaceBorder,
                color: theme.mutedText,
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="p-2 rounded-full border cursor-pointer"
              style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Clean 4-Tab Switcher (Concise Labels - Zero Truncation) */}
        <div
          className="px-3 py-2 border-b grid grid-cols-4 gap-1 shrink-0"
          style={{
            borderColor: theme.surfaceBorder,
            backgroundColor: theme.pageBg,
          }}
        >
          {(
            [
              { id: 'appearance', label: 'المظهر', icon: Palette },
              { id: 'fonts', label: 'الخطوط', icon: Type },
              { id: 'audio', label: 'القراء', icon: Volume2 },
              { id: 'offline', label: 'أوفلاين', icon: HardDrive },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="py-1.5 px-1.5 rounded-xl text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? theme.accent : 'transparent',
                  color: active ? theme.pageBg : theme.mutedText,
                }}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {tab === 'appearance' && (
            <>
              {/* View / 3D Modes (3 clean modes, no 2D side-by-side spread) */}
              <section>
                <h3
                  className="text-xs font-bold mb-2 flex items-center gap-1.5"
                  style={{ color: theme.accent }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>طريقة عرض المصحف</span>
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      {
                        id: '2d-single',
                        label: 'صفحة واحدة',
                        desc: 'تملأ الشاشة',
                      },
                      {
                        id: '3d-flip',
                        label: 'مصحف 3D',
                        desc: 'تقليب ثلاثي',
                      },
                      {
                        id: '2d-study',
                        label: 'آية بآية',
                        desc: 'مع التفسير',
                      },
                    ] as { id: ViewMode; label: string; desc: string }[]
                  ).map((m) => {
                    const active = settings.viewMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleViewModeChange(m.id)}
                        className="text-center px-2 py-2.5 rounded-xl border transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? theme.ayahHighlight
                            : theme.pageBg,
                          borderColor: active
                            ? theme.accent
                            : theme.surfaceBorder,
                        }}
                      >
                        <div
                          className="text-[11px] sm:text-xs font-bold truncate"
                          style={{
                            color: active ? theme.accent : theme.uiText,
                          }}
                        >
                          {m.label}
                        </div>
                        <div
                          className="text-[10px] mt-0.5 truncate"
                          style={{ color: theme.mutedText }}
                        >
                          {m.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Mutually Exclusive Reading Modes (Normal vs Tajweed Colored vs Tahajjud) */}
              <section>
                <div className="flex items-center justify-between mb-2">
                  <h3
                    className="text-xs font-bold flex items-center gap-1.5"
                    style={{ color: theme.accent }}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>أوضاع القراءة</span>
                  </h3>
                  <span className="text-[10px]" style={{ color: theme.mutedText }}>
                    وضع واحد في كل مرة
                  </span>
                </div>
                <div className="space-y-2">
                  {(
                    [
                      {
                        id: 'normal' as const,
                        title: 'الوضع العادي (المصحف المضيء)',
                        desc: 'رسم عثماني صافٍ بألوان السمة المختارة',
                        active: !settings.tahajjudMode && settings.scriptType !== 'tajweed',
                        icon: <Sun className="w-3.5 h-3.5 shrink-0" style={{ color: theme.goldAccent }} />,
                      },
                      {
                        id: 'tajweed' as const,
                        title: 'مصحف التجويد الملون',
                        desc: 'تلوين أحكام التجويد (غنة، إخفاء، قلقلة، مدود) بوضوح',
                        active: !settings.tahajjudMode && settings.scriptType === 'tajweed',
                        icon: (
                          <span className="inline-flex items-center gap-0.5 shrink-0">
                            <span className="w-2 h-2 rounded-full bg-[#15803D]" />
                            <span className="w-2 h-2 rounded-full bg-[#B91C1C]" />
                            <span className="w-2 h-2 rounded-full bg-[#0369A1]" />
                          </span>
                        ),
                      },
                      {
                        id: 'tahajjud' as const,
                        title: 'مصحف التهجد (قيام الليل)',
                        desc: 'خط كبير عريض، إضاءة ليلية هادئة، وإبقاء الشاشة مضاءة',
                        active: Boolean(settings.tahajjudMode),
                        icon: <Moon className="w-3.5 h-3.5 shrink-0" style={{ color: theme.goldAccent }} />,
                      },
                    ]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (onSelectReadingMode) {
                          onSelectReadingMode(item.id);
                        } else if (item.id === 'tahajjud') {
                          if (!settings.tahajjudMode) onToggleTahajjud?.();
                        } else if (item.id === 'tajweed') {
                          onUpdate({ tahajjudMode: false, scriptType: 'tajweed' });
                        } else {
                          onUpdate({ tahajjudMode: false, scriptType: 'uthmani' });
                        }
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: item.active
                          ? theme.ayahHighlight
                          : theme.pageBg,
                        borderColor: item.active
                          ? theme.accent
                          : theme.surfaceBorder,
                      }}
                    >
                      <div className="text-right min-w-0">
                        <div
                          className="text-xs font-bold flex items-center gap-1.5"
                          style={{
                            color: item.active ? theme.accent : theme.uiText,
                          }}
                        >
                          {item.icon}
                          <span>{item.title}</span>
                        </div>
                        <p
                          className="text-[10px] mt-0.5"
                          style={{ color: theme.mutedText }}
                        >
                          {item.desc}
                        </p>
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold shrink-0"
                        style={{
                          backgroundColor: item.active
                            ? theme.accent
                            : theme.surfaceBg,
                          color: item.active ? theme.pageBg : theme.mutedText,
                        }}
                      >
                        {item.active ? 'نشط' : 'اختيار'}
                      </span>
                    </button>
                  ))}

                  {/* Unified Memorization (Hifz) Mode — opens dedicated HifzModal */}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenHifz();
                    }}
                    className="w-full px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 cursor-pointer transition-colors"
                    style={{
                      backgroundColor:
                        settings.hifzMode !== 'off'
                          ? theme.ayahHighlight
                          : theme.pageBg,
                      borderColor:
                        settings.hifzMode !== 'off'
                          ? theme.goldAccent
                          : theme.surfaceBorder,
                    }}
                  >
                    <div className="text-right min-w-0">
                      <div
                        className="text-xs font-bold flex items-center gap-1.5"
                        style={{
                          color:
                            settings.hifzMode !== 'off'
                              ? theme.accent
                              : theme.uiText,
                        }}
                      >
                        <GraduationCap
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: theme.goldAccent }}
                        />
                        <span>التحفيظ والتسميع الصوتي الحي</span>
                      </div>
                      <p
                        className="text-[10px] mt-0.5"
                        style={{ color: theme.mutedText }}
                      >
                        تسميع صوتي حي على صفحة فاضية، تصحيح التشكيل، والتكرار الصوتي
                      </p>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-lg text-[10px] font-bold shrink-0"
                      style={{
                        backgroundColor:
                          settings.hifzMode !== 'off'
                            ? theme.accent
                            : theme.surfaceBg,
                        color:
                          settings.hifzMode !== 'off'
                            ? theme.pageBg
                            : theme.accent,
                      }}
                    >
                      {settings.hifzMode !== 'off' ? 'نشط · فتح' : 'فتح'}
                    </span>
                  </button>
                </div>
              </section>

              {/* Quick Launch Cards: Dedicated Khatmah Modal + Verse Studio + Mutashabihat */}
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onOpenKhatmah) {
                      onOpenKhatmah();
                    }
                  }}
                  className="w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs font-bold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: theme.ayahHighlight,
                    borderColor: theme.goldAccent,
                    color: theme.accent,
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <CalendarCheck className="w-4 h-4 shrink-0" style={{ color: theme.goldAccent }} />
                    <span>ختمة القرآن (فردية وجماعية)</span>
                  </span>
                  <span className="text-[10px] opacity-80">فتح</span>
                </button>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenStudio();
                    }}
                    className="p-2 rounded-xl border flex items-center justify-center gap-1.5 text-[11px] font-bold cursor-pointer"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.goldAccent,
                      color: theme.accent,
                    }}
                  >
                    <Film className="w-3.5 h-3.5 shrink-0" />
                    <span>استوديو الزاهد</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenMutashabihat();
                    }}
                    className="p-2 rounded-xl border flex items-center justify-center gap-1.5 text-[11px] font-bold cursor-pointer"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.surfaceBorder,
                      color: theme.uiText,
                    }}
                  >
                    <GitCompare className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
                    <span>المتشابهات</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTajweedRules();
                  }}
                  className="w-full p-2 rounded-xl border flex items-center justify-center gap-1.5 text-[11px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: theme.pageBg,
                    borderColor: theme.surfaceBorder,
                    color: theme.accent,
                  }}
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>أحكام التلاوة والتجويد وعلامات الوقف والسجدات</span>
                </button>
              </div>

              {/* Architectural Themes (Filtered by Enabled Themes + Light/Dark) */}
              <section>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3
                    className="text-xs font-bold flex items-center gap-1.5"
                    style={{ color: theme.accent }}
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>السمات الكاملة</span>
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] font-bold">
                    {(
                      [
                        { id: 'all', label: 'الكل' },
                        { id: 'light', label: 'نهاري' },
                        { id: 'dark', label: 'ليلي' },
                      ] as const
                    ).map((f) => {
                      const active = themeFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setThemeFilter(f.id)}
                          className="px-2 py-0.5 rounded-lg border cursor-pointer transition-colors"
                          style={{
                            backgroundColor: active ? theme.accent : theme.pageBg,
                            color: active ? theme.pageBg : theme.mutedText,
                            borderColor: active ? theme.accent : theme.surfaceBorder,
                          }}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="space-y-2">
                  {allThemes.map((t) => {
                    const selected = settings.themeId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          onUpdate({
                            tahajjudMode: false,
                            themeId: t.id as ThemeId,
                            borderId: t.defaultBorderId,
                            ...(t.id === 'tajweed-crisp-white'
                              ? { scriptType: 'tajweed' as ScriptType }
                              : {}),
                          })
                        }
                        className="w-full text-right p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5"
                        style={{
                          backgroundColor: t.isDark ? '#10222A' : t.pageBg,
                          color: t.inkColor,
                          borderColor: selected ? t.goldAccent : t.surfaceBorder,
                          boxShadow: selected
                            ? `0 0 0 2px ${t.accent}`
                            : 'none',
                        }}
                      >
                        <div
                          className="w-9 h-12 rounded-lg border-2 flex flex-col items-center justify-center shrink-0"
                          style={{
                            backgroundColor: t.pageInnerBg,
                            borderColor: t.goldAccent,
                          }}
                        >
                          <div
                            className="w-5 h-1.5 rounded-sm mb-1"
                            style={{ backgroundColor: t.bannerBg }}
                          />
                          <div
                            className="w-5 h-0.5 mb-0.5 opacity-60"
                            style={{ backgroundColor: t.inkColor }}
                          />
                          <div
                            className="w-4 h-0.5 opacity-60"
                            style={{ backgroundColor: t.inkColor }}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold truncate">
                              {t.nameAr}
                            </span>
                            {selected && (
                              <Check
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: t.accent }}
                              />
                            )}
                          </div>
                          <p className="text-[11px] opacity-80 mt-0.5 line-clamp-1">
                            {t.subtitleAr}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Custom User Theme Live Designer */}
                {settings.themeId === 'custom-user-theme' && (
                  <div
                    className="mt-3 p-3 rounded-xl border-2 space-y-2.5"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.goldAccent,
                    }}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold flex items-center gap-1.5" style={{ color: theme.accent }}>
                        <Palette className="w-3.5 h-3.5" />
                        <span>صمّم ألوان ثيمك الخاص</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdate({ customTheme: DEFAULT_CUSTOM_THEME })}
                        className="text-[10px] underline cursor-pointer"
                        style={{ color: theme.mutedText }}
                      >
                        استعادة
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      {(
                        [
                          { key: 'canvasBg', label: 'الخلفية المحيطة' },
                          { key: 'pageBg', label: 'لون الصحيفة' },
                          { key: 'inkColor', label: 'لون الآيات' },
                          { key: 'accent', label: 'اللون الرئيسي' },
                          { key: 'goldAccent', label: 'لون التذهيب' },
                        ] as { key: keyof CustomThemeConfig; label: string }[]
                      ).map((field) => (
                        <label
                          key={field.key}
                          className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border cursor-pointer"
                          style={{
                            backgroundColor: theme.surfaceBg,
                            borderColor: theme.surfaceBorder,
                          }}
                        >
                          <span className="truncate font-semibold">{field.label}</span>
                          <input
                            type="color"
                            value={String(settings.customTheme[field.key])}
                            onChange={(e) =>
                              onUpdate({
                                customTheme: {
                                  ...settings.customTheme,
                                  [field.key]: e.target.value,
                                },
                              })
                            }
                            className="w-6 h-5 rounded cursor-pointer border-0 bg-transparent p-0"
                          />
                        </label>
                      ))}

                      <button
                        type="button"
                        onClick={() =>
                          onUpdate({
                            customTheme: {
                              ...settings.customTheme,
                              isDark: !settings.customTheme.isDark,
                              canvasBg: !settings.customTheme.isDark ? '#0B0E0C' : '#ECE5D5',
                              pageBg: !settings.customTheme.isDark ? '#121814' : '#FFFDF6',
                              inkColor: !settings.customTheme.isDark ? '#F6F2E7' : '#13160E',
                            },
                          })
                        }
                        className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg border font-bold cursor-pointer"
                        style={{
                          backgroundColor: settings.customTheme.isDark
                            ? theme.accent
                            : theme.surfaceBg,
                          color: settings.customTheme.isDark ? theme.pageBg : theme.uiText,
                          borderColor: theme.surfaceBorder,
                        }}
                      >
                        {settings.customTheme.isDark ? (
                          <Moon className="w-3.5 h-3.5" />
                        ) : (
                          <Sun className="w-3.5 h-3.5" />
                        )}
                        <span>{settings.customTheme.isDark ? 'وضع ليلي' : 'وضع نهاري'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </section>

              {/* Ornamental Frame Selector */}
              <section>
                <h3
                  className="text-xs font-bold mb-2 flex items-center gap-1.5"
                  style={{ color: theme.accent }}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    زخرفة الإطار المحيط ({toArabicIndicDigits(BORDER_OPTIONS.length)} زخارف)
                  </span>
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {BORDER_OPTIONS.map((b) => {
                    const selected = settings.borderId === b.id;
                    const swatchBg =
                      b.id === 'mihrab-nabawi'
                        ? 'linear-gradient(135deg, #0D452D 0%, #156241 55%, #DFBA58 100%)'
                        : b.id === 'maghribi-knot'
                          ? 'linear-gradient(135deg, #163E7A 0%, #1F529B 55%, #C57B1C 100%)'
                          : b.id === 'ottoman-floral'
                            ? 'linear-gradient(135deg, #103E52 0%, #8C2332 50%, #C59B38 100%)'
                            : b.id === 'islamic-girih'
                              ? 'linear-gradient(135deg, #142D4C 0%, #1E4E6E 50%, #C9A74E 100%)'
                              : b.id === 'mamluk-geometric'
                                ? 'linear-gradient(135deg, #3B2A15 0%, #6A4A23 50%, #E9C46A 100%)'
                                : b.id === 'andalusian-vine'
                                  ? `linear-gradient(135deg, ${theme.accent} 0%, ${theme.secondaryAccent} 50%, ${theme.goldAccent} 100%)`
                                  : b.id === 'minimal-focus'
                                    ? theme.pageBg
                                    : `linear-gradient(135deg, ${theme.accent} 0%, ${theme.goldAccent} 55%, ${theme.secondaryAccent} 100%)`;

                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() =>
                          onUpdate({ borderId: b.id as BorderStyleId })
                        }
                        className="w-full text-right px-3 py-2 rounded-xl border transition-colors cursor-pointer flex items-center gap-2.5"
                        style={{
                          backgroundColor: selected
                            ? theme.ayahHighlight
                            : theme.pageBg,
                          borderColor: selected
                            ? theme.accent
                            : theme.surfaceBorder,
                        }}
                      >
                        <span
                          className="w-7 h-7 rounded-lg border shrink-0"
                          style={{
                            background: swatchBg,
                            borderColor: theme.goldAccent,
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold truncate">
                              {b.nameAr}
                            </span>
                            {selected && (
                              <Check
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: theme.accent }}
                              />
                            )}
                          </div>
                          <p
                            className="text-[10px] mt-0.5 truncate"
                            style={{ color: theme.mutedText }}
                          >
                            {b.originNote}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {tab === 'fonts' && (
            <>
              {/* Riwayat Switcher */}
              <section>
                <h3
                  className="text-xs font-bold mb-2"
                  style={{ color: theme.accent }}
                >
                  الرواية والقراءة القرآنية
                </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {RIWAYAT_OPTIONS.map((r) => {
                    const active = settings.riwayah === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => onUpdate({ riwayah: r.id as RiwayahId })}
                        className="text-right px-2.5 py-2 rounded-xl border transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? theme.accent : theme.pageBg,
                          color: active ? theme.pageBg : theme.uiText,
                          borderColor: active ? theme.accent : theme.surfaceBorder,
                        }}
                      >
                        <div className="text-xs font-bold truncate">{r.nameAr}</div>
                        <div
                          className="text-[10px] opacity-80 truncate"
                          style={{ color: active ? theme.pageBg : theme.mutedText }}
                        >
                          {r.descAr}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Quran Script Type */}
              <section>
                <h3
                  className="text-xs font-bold mb-2"
                  style={{ color: theme.accent }}
                >
                  نوع الرسم القرآني
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'uthmani', label: 'العثماني' },
                      { id: 'tajweed', label: 'التجويد الملون' },
                      { id: 'imlaei', label: 'الإملائي' },
                    ] as { id: ScriptType; label: string }[]
                  ).map((s) => {
                    const active = settings.scriptType === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          if (s.id === 'tajweed' && onSelectReadingMode) {
                            onSelectReadingMode('tajweed');
                          } else {
                            onUpdate({
                              scriptType: s.id,
                              ...(s.id === 'tajweed' ? { tahajjudMode: false } : {}),
                            });
                          }
                        }}
                        className="px-2.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active ? theme.accent : theme.pageBg,
                          color: active ? theme.pageBg : theme.uiText,
                          borderColor: active
                            ? theme.accent
                            : theme.surfaceBorder,
                        }}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Auto-Scroll Speed Selector */}
              <section>
                <h3
                  className="text-xs font-bold mb-2 flex items-center gap-1.5"
                  style={{ color: theme.accent }}
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>التمرير التلقائي السلس أثناء القراءة</span>
                </h3>
                <div className="grid grid-cols-5 gap-1">
                  {[
                    { speed: 0, label: 'إيقاف' },
                    { speed: 1, label: '١× هادئ' },
                    { speed: 2, label: '٢× مريح' },
                    { speed: 3, label: '٣× متوسط' },
                    { speed: 4, label: '٤× سريع' },
                  ].map((opt) => {
                    const active = (settings.autoScrollSpeed || 0) === opt.speed;
                    return (
                      <button
                        key={opt.speed}
                        type="button"
                        onClick={() => onUpdate({ autoScrollSpeed: opt.speed })}
                        className="py-1.5 px-1 rounded-xl border text-[10px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: active ? theme.accent : theme.pageBg,
                          color: active ? theme.pageBg : theme.uiText,
                          borderColor: active ? theme.accent : theme.surfaceBorder,
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Line Layout */}
              {settings.viewMode !== '2d-study' && (
                <section>
                  <h3
                    className="text-xs font-bold mb-2"
                    style={{ color: theme.accent }}
                  >
                    توزيع الأسطر
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'flowing', label: 'تدفّق متزن' },
                        { id: 'lines', label: 'أسطر المدينة' },
                      ] as { id: LayoutStyle; label: string }[]
                    ).map((l) => {
                      const active = settings.layoutStyle === l.id;
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => onUpdate({ layoutStyle: l.id })}
                          className="px-2.5 py-2 rounded-xl border text-xs font-bold cursor-pointer"
                          style={{
                            backgroundColor: active ? theme.accent : theme.pageBg,
                            color: active ? theme.pageBg : theme.uiText,
                            borderColor: active
                              ? theme.accent
                              : theme.surfaceBorder,
                          }}
                        >
                          {l.label}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Sliders */}
              <section
                className="p-3 rounded-xl border space-y-2.5"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>تكبير الصفحة</span>
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: theme.accent }}
                    >
                      {Math.round(settings.pageZoom * 100)}٪
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.75}
                    max={1.75}
                    step={0.05}
                    value={settings.pageZoom}
                    onChange={(e) =>
                      onUpdate({ pageZoom: Number(e.target.value) })
                    }
                    className="w-full accent-[#3B5226] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>حجم الخط</span>
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: theme.accent }}
                    >
                      {settings.fontSize} px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={40}
                    step={1}
                    value={settings.fontSize}
                    onChange={(e) =>
                      onUpdate({ fontSize: Number(e.target.value) })
                    }
                    className="w-full accent-[#3B5226] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span>سُمك الخط (تعريض الحروف)</span>
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: theme.accent }}
                    >
                      {settings.fontWeight >= 750
                        ? 'عريض جداً'
                        : settings.fontWeight >= 600
                          ? 'سميك'
                          : settings.fontWeight >= 500
                            ? 'متوسط'
                            : 'عادي'}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 mb-2">
                    {[
                      { label: 'عادي', value: 400 },
                      { label: 'متوسط', value: 500 },
                      { label: 'سميك', value: 650 },
                      { label: 'عريض', value: 800 },
                    ].map((preset) => {
                      const active = Math.abs((settings.fontWeight || 500) - preset.value) <= 40;
                      return (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => onUpdate({ fontWeight: preset.value })}
                          className="py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors"
                          style={{
                            backgroundColor: active ? theme.accent : theme.surfaceBg,
                            color: active ? theme.pageBg : theme.uiText,
                            borderColor: active ? theme.accent : theme.surfaceBorder,
                          }}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={800}
                    step={50}
                    value={settings.fontWeight || 500}
                    onChange={(e) =>
                      onUpdate({ fontWeight: Number(e.target.value) })
                    }
                    className="w-full accent-[#3B5226] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>تباعد الأسطر</span>
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: theme.accent }}
                    >
                      {settings.lineHeight.toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1.6}
                    max={2.5}
                    step={0.05}
                    value={settings.lineHeight}
                    onChange={(e) =>
                      onUpdate({ lineHeight: Number(e.target.value) })
                    }
                    className="w-full accent-[#3B5226] cursor-pointer"
                  />
                </div>
              </section>

              {/* Authentic Arabic Quran Fonts */}
              <section>
                <h3
                  className="text-xs font-bold mb-2"
                  style={{ color: theme.accent }}
                >
                  الخطوط القرآنية ({toArabicIndicDigits(QURAN_FONTS.length)} خطوط)
                </h3>
                <div className="space-y-2">
                  {QURAN_FONTS.map((f) => {
                    const selected = settings.fontId === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() =>
                          onUpdate({
                            fontId: f.id as FontId,
                            lineHeight: f.lineHeightMultiplier,
                          })
                        }
                        className="w-full text-right px-3 py-2 rounded-xl border transition-colors cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? theme.ayahHighlight
                            : theme.pageBg,
                          borderColor: selected
                            ? theme.accent
                            : theme.surfaceBorder,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold truncate">
                            {f.nameAr}
                          </span>
                          <span
                            className="text-[10px] shrink-0"
                            style={{ color: theme.mutedText }}
                          >
                            {f.styleTag}
                          </span>
                        </div>
                        <div
                          className="mt-1 text-base quran-text-render truncate"
                          style={{ fontFamily: f.fontFamily }}
                        >
                          {f.sampleText}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {tab === 'audio' && (
            <div dir={dir} className="space-y-4">
              {/* Reciters Directory: Search + Compact Multi-Select School Dropdown + Clean 3-Option Sort + Favorites */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className="text-xs font-bold tabular-nums"
                    style={{ color: theme.accent }}
                  >
                    {recUi.listTitle} ({formatNum(filteredReciters.length)}{' '}
                    {recUi.ofWord} {formatNum(allReciters.length)}{' '}
                    {recUi.recitersWord})
                  </h3>

                  {favoriteReciterIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setFavoritesOnly((v) => !v)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: favoritesOnly
                          ? theme.accent
                          : theme.pageBg,
                        borderColor: favoritesOnly
                          ? theme.accent
                          : theme.goldAccent,
                        color: favoritesOnly ? theme.pageBg : theme.accent,
                      }}
                    >
                      <Star
                        className="w-3 h-3"
                        fill={favoritesOnly ? 'currentColor' : theme.goldAccent}
                      />
                      <span>
                        {recUi.favoritesOnly} ({formatNum(favoriteReciterIds.length)})
                      </span>
                    </button>
                  )}
                </div>

                {/* Search Input */}
                <div className="relative">
                  <Search
                    className={`w-3.5 h-3.5 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                      dir === 'rtl' ? 'right-3' : 'left-3'
                    }`}
                    style={{ color: theme.mutedText }}
                  />
                  <input
                    type="text"
                    value={reciterSearch}
                    onChange={(e) => setReciterSearch(e.target.value)}
                    placeholder={recUi.searchPlaceholder}
                    className={`w-full h-10 rounded-xl border text-xs font-medium ${
                      dir === 'rtl' ? 'pr-9 pl-8' : 'pl-9 pr-8'
                    }`}
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.surfaceBorder,
                      color: theme.uiText,
                    }}
                  />
                  {reciterSearch && (
                    <button
                      type="button"
                      onClick={() => setReciterSearch('')}
                      aria-label={recUi.clearSearch}
                      className={`absolute top-1/2 -translate-y-1/2 p-1 rounded-full cursor-pointer ${
                        dir === 'rtl' ? 'left-2.5' : 'right-2.5'
                      }`}
                      style={{ color: theme.mutedText }}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Compact Single-Row Controls: Multi-Select School Dropdown + Clean 3-Option Sort */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Collapsible Multi-Select School Dropdown */}
                  <div ref={schoolDropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setSchoolDropdownOpen((v) => !v)}
                      aria-expanded={schoolDropdownOpen}
                      className="w-full h-10 px-2.5 rounded-xl border text-[11px] font-bold flex items-center justify-between gap-1.5 cursor-pointer transition-colors"
                      style={{
                        backgroundColor:
                          activeSchoolFilterCount > 0 || schoolDropdownOpen
                            ? theme.ayahHighlight
                            : theme.pageBg,
                        borderColor:
                          activeSchoolFilterCount > 0 || schoolDropdownOpen
                            ? theme.accent
                            : theme.surfaceBorder,
                        color: theme.uiText,
                      }}
                    >
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Filter
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: theme.accent }}
                        />
                        <span className="truncate">
                          {recUi.filterBySchool}
                          {activeSchoolFilterCount > 0
                            ? ` · ${formatNum(activeSchoolFilterCount)}`
                            : ''}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                          schoolDropdownOpen ? 'rotate-180' : ''
                        }`}
                        style={{ color: theme.mutedText }}
                      />
                    </button>

                    {schoolDropdownOpen && (
                      <div
                        className="absolute top-[calc(100%+6px)] inset-x-0 min-w-[230px] z-30 rounded-xl border p-2 shadow-xl space-y-1"
                        style={{
                          backgroundColor: theme.surfaceBg,
                          borderColor: theme.goldAccent,
                          color: theme.uiText,
                        }}
                      >
                        <div
                          className="flex items-center justify-between px-1.5 pb-1.5 mb-1 border-b"
                          style={{ borderColor: theme.surfaceBorder }}
                        >
                          <span
                            className="text-[11px] font-bold"
                            style={{ color: theme.accent }}
                          >
                            {recUi.filterBySchool}
                          </span>
                          {activeSchoolFilterCount > 0 && (
                            <button
                              type="button"
                              onClick={() => setSelectedSchools([])}
                              className="text-[11px] font-bold underline cursor-pointer"
                              style={{ color: theme.secondaryAccent }}
                            >
                              {recUi.clearFilters}
                            </button>
                          )}
                        </div>

                        {[
                          {
                            key: 'egyptian' as const,
                            label: isArabicLocale ? 'المدرسة المصرية' : recUi.schoolEgyptian,
                            checked: selectedSchools.includes('egyptian'),
                          },
                          {
                            key: 'saudi' as const,
                            label: isArabicLocale ? 'المدرسة السعودية / الحرمين' : recUi.schoolSaudi,
                            checked: selectedSchools.includes('saudi'),
                          },
                          {
                            key: 'other' as const,
                            label: isArabicLocale ? 'المدارس الأخرى (الخليج والشام والمغرب)' : recUi.schoolWorld,
                            checked: hasOtherSchoolsSelected,
                          },
                        ].map((item) => (
                          <label
                            key={item.key}
                            className="flex items-center gap-2.5 min-h-[38px] px-2 py-1.5 rounded-lg cursor-pointer text-xs font-semibold transition-colors"
                            style={{
                              backgroundColor: item.checked
                                ? theme.ayahHighlight
                                : 'transparent',
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={item.checked}
                              onChange={() => toggleSchoolFilter(item.key)}
                              className="w-4 h-4 accent-[#3B5226] shrink-0"
                            />
                            <span className="truncate">{item.label}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Clean Chronological Sort Selector (Oldest <-> Newest) */}
                  <select
                    aria-label={recUi.sortLabel}
                    value={reciterSort === 'school_era_asc' ? 'era_asc' : reciterSort}
                    onChange={(e) =>
                      setReciterSort(e.target.value as MushafReciterSort)
                    }
                    className="w-full h-10 px-2.5 rounded-xl border text-[11px] font-bold cursor-pointer truncate"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.surfaceBorder,
                      color: theme.uiText,
                    }}
                  >
                    <option value="era_asc">{recUi.sortOldestFirst}</option>
                    <option value="era_desc">{recUi.sortNewestFirst}</option>
                    <option value="alpha_asc">{recUi.sortAlphabetical}</option>
                  </select>
                </div>

                {/* Recitation Style Filter: All · Murattal · Mujawwad · Muallim */}
                <div className="grid grid-cols-4 gap-1">
                  {(
                    [
                      { id: 'all', label: isArabicLocale ? 'الكل' : 'All' },
                      { id: 'murattal', label: isArabicLocale ? 'مرتّل' : 'Murattal' },
                      { id: 'mujawwad', label: isArabicLocale ? 'مجوّد' : 'Mujawwad' },
                      { id: 'muallim', label: isArabicLocale ? 'معلّم' : 'Muallim' },
                    ] as const
                  ).map((st) => {
                    const active = recitationStyle === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setRecitationStyle(st.id)}
                        className="h-9 px-2 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active ? theme.accent : theme.pageBg,
                          borderColor: active ? theme.accent : theme.surfaceBorder,
                          color: active ? theme.pageBg : theme.uiText,
                        }}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>

                {/* Filtered Reciters List with Favorite Star Checkbox on Every Row */}
                <div className="space-y-1.5 max-h-[370px] overflow-y-auto pl-0.5">
                  {filteredReciters.length === 0 ? (
                    <div
                      className="p-4 rounded-xl border text-center text-xs"
                      style={{
                        backgroundColor: theme.pageBg,
                        borderColor: theme.surfaceBorder,
                        color: theme.mutedText,
                      }}
                    >
                      {recUi.noMatchingReciters}
                    </div>
                  ) : (
                    filteredReciters.map((r) => {
                      const active = settings.reciterId === r.id;
                      const isFav = favoriteSet.has(r.id);
                      return (
                        <div
                          key={r.id}
                          className="w-full min-h-[48px] rounded-xl border flex items-center gap-1.5 transition-colors"
                          style={{
                            backgroundColor: active
                              ? theme.ayahHighlight
                              : theme.pageBg,
                            borderColor: active
                              ? theme.accent
                              : theme.surfaceBorder,
                          }}
                        >
                          {onToggleFavoriteReciter && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavoriteReciter(r.id);
                              }}
                              aria-label={
                                isFav
                                  ? recUi.favoriteTooltipRemove
                                  : recUi.favoriteTooltipAdd
                              }
                              title={
                                isFav
                                  ? recUi.favoriteTooltipRemove
                                  : recUi.favoriteTooltipAdd
                              }
                              className="min-w-[40px] min-h-[44px] flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95"
                              style={{
                                color: isFav ? theme.goldAccent : theme.mutedText,
                              }}
                            >
                              <Star
                                className="w-4 h-4"
                                fill={isFav ? 'currentColor' : 'none'}
                              />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onUpdate({ reciterId: r.id })}
                            className={`flex-1 min-w-0 min-h-[44px] py-2 flex items-center justify-between gap-2 cursor-pointer ${
                              dir === 'rtl' ? 'pl-3 text-right' : 'pr-3 text-left'
                            } ${onToggleFavoriteReciter ? '' : 'px-3'}`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">
                                {r.nameAr}
                              </div>
                              <div
                                className="text-[10px] truncate"
                                style={{ color: theme.mutedText }}
                              >
                                {r.styleAr} ·{' '}
                                {r.playbackMode === 'ayah'
                                  ? recUi.ayahByAyahTag
                                  : recUi.fullSurahTag}
                              </div>
                            </div>
                            {active && (
                              <Check
                                className="w-4 h-4 shrink-0"
                                style={{ color: theme.accent }}
                              />
                            )}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>

              {/* Playback Speed */}
              <section>
                <h3
                  className="text-xs font-bold mb-2"
                  style={{ color: theme.accent }}
                >
                  {recUi.recitationSpeed}
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {[0.75, 1, 1.25, 1.5].map((rate) => {
                    const active = settings.playbackRate === rate;
                    return (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => onUpdate({ playbackRate: rate })}
                        className="py-1.5 rounded-xl border text-xs font-bold tabular-nums cursor-pointer"
                        style={{
                          backgroundColor: active ? theme.accent : theme.pageBg,
                          color: active ? theme.pageBg : theme.uiText,
                          borderColor: active
                            ? theme.accent
                            : theme.surfaceBorder,
                        }}
                      >
                        {rate}x
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Preferences Toggles */}
              <section
                className="p-3 rounded-xl border space-y-2.5 text-xs"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="inline-flex items-center gap-2">
                    <Volume2 className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                    <span>{recUi.pageFlipSound}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.pageFlipSound}
                    onChange={(e) =>
                      onUpdate({ pageFlipSound: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#3B5226]"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="inline-flex items-center gap-2">
                    <Type className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                    <span>{recUi.wordHoverPreview}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.showWordMeaningsOnHover}
                    onChange={(e) =>
                      onUpdate({ showWordMeaningsOnHover: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#3B5226]"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="inline-flex items-center gap-2">
                    <AudioLines className="w-3.5 h-3.5" style={{ color: theme.goldAccent }} />
                    <span>{recUi.wordSyncLabel}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.wordSyncEnabled}
                    onChange={(e) =>
                      onUpdate({ wordSyncEnabled: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#3B5226]"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="inline-flex items-center gap-2">
                    <GitCompare className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                    <span>عرض شارة متشابهات الحفاظ</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.showMutashabihat}
                    onChange={(e) =>
                      onUpdate({ showMutashabihat: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#3B5226]"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="inline-flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                    <span>وضع الخشوع</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.pureFocusMode}
                    onChange={(e) =>
                      onUpdate({ pureFocusMode: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#3B5226]"
                  />
                </label>
              </section>

              {/* About / Sadaqah Jariyah Dedication Trigger */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAbout();
                }}
                className="w-full p-3 rounded-xl border flex items-center justify-between text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: theme.bannerBg,
                  borderColor: theme.goldAccent,
                  color: '#FAF4E4',
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <Heart className="w-3.5 h-3.5" style={{ color: theme.goldAccent }} />
                  <span>عن مصحف الزاهد والإهداء</span>
                </span>
                <Info className="w-3.5 h-3.5 opacity-80" />
              </button>
            </div>
          )}

          {tab === 'offline' && (
            <OfflineManagerSection
              theme={theme}
              currentPage={currentPage}
              offlineConfig={offlineConfig}
              onUpdateOfflineConfig={onUpdateOfflineConfig}
              onOpenHifz={() => {
                onClose();
                onOpenHifz();
              }}
            />
          )}
        </div>

        {/* Sticky Bottom Save & Close Button */}
        <div
          className="px-4 py-3 border-t shrink-0"
          style={{
            borderColor: theme.surfaceBorder,
            backgroundColor: theme.pageBg,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-opacity hover:opacity-95"
            style={{
              backgroundColor: theme.accent,
              color: theme.pageBg,
            }}
          >
            <Check className="w-4 h-4" />
            <span>حفظ التغيير والعودة للمصحف</span>
          </button>
        </div>
      </div>
    </div>
  );
};
