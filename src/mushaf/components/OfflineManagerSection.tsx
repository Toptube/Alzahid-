import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Download,
  HardDrive,
  Layers,
  Palette,
  Sliders,
  Smartphone,
  Trash2,
  Volume2,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { JUZ_LIST, SURAHS, toArabicIndicDigits } from '../data/quranFallback';
import { MUSHAF_THEMES, RECITERS } from '../data/themes';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import {
  clearOfflineCache,
  getOfflineStats,
  OfflineStats,
} from '../services/offlineStorage';
import {
  downloadPagesBatch,
  downloadSurahAyahRange,
  OfflineBatchProgress,
} from '../services/quranApi';
import {
  AudioQualityMode,
  DownloadScope,
  MushafTheme,
  OfflineConfig,
  OfflineMode,
  ThemeId,
} from '../types/mushaf';

interface OfflineManagerSectionProps {
  theme: MushafTheme;
  currentPage: number;
  offlineConfig: OfflineConfig;
  onUpdateOfflineConfig: (next: OfflineConfig) => void;
  onOpenHifz: () => void;
}

type AccordionPanelId = 'surah' | 'juz' | 'full' | 'quality' | 'storage' | 'themes';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} ك.ب`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} م.ب`;
}

export const OfflineManagerSection: React.FC<OfflineManagerSectionProps> = ({
  theme,
  currentPage,
  offlineConfig,
  onUpdateOfflineConfig,
  onOpenHifz,
}) => {
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Strict single-open accordion: opening any section automatically collapses the previous one
  const [openPanel, setOpenPanel] = useState<AccordionPanelId | null>('surah');

  const togglePanel = (id: AccordionPanelId) => {
    setOpenPanel((prev) => (prev === id ? null : id));
  };

  const [stats, setStats] = useState<OfflineStats>({
    pagesCount: 0,
    audioCount: 0,
    tafsirCount: 0,
    pageBytes: 0,
    audioBytes: 0,
    totalBytes: 0,
    downloadedPageNumbers: [],
  });
  const currentPageSurah =
    SURAHS.find((s) => currentPage >= s.startPage && currentPage <= s.endPage) ||
    SURAHS[0];
  const [selectedJuz, setSelectedJuz] = useState<number>(30);
  const [selectedSurahId, setSelectedSurahId] = useState<number>(currentPageSurah.id);
  const [surahDownloadFull, setSurahDownloadFull] = useState<boolean>(true);
  const [surahFromAyah, setSurahFromAyah] = useState<number>(1);
  const [surahToAyah, setSurahToAyah] = useState<number>(currentPageSurah.versesCount);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState<OfflineBatchProgress | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const selectedSurah =
    SURAHS.find((s) => s.id === selectedSurahId) || SURAHS[0];

  const handleSelectSurah = (nextId: number) => {
    const target = SURAHS.find((s) => s.id === nextId) || SURAHS[0];
    setSelectedSurahId(target.id);
    setSurahFromAyah(1);
    setSurahToAyah(target.versesCount);
  };

  const refreshStats = () => {
    getOfflineStats().then(setStats).catch(() => {});
  };

  useEffect(() => {
    refreshStats();
  }, []);

  const updateCfg = (partial: Partial<OfflineConfig>) => {
    const next = { ...offlineConfig, ...partial };
    onUpdateOfflineConfig(next);
  };

  const toggleThemeEnabled = (id: ThemeId) => {
    const exists = offlineConfig.enabledThemeIds.includes(id);
    if (exists && offlineConfig.enabledThemeIds.length <= 1) return;
    const next = exists
      ? offlineConfig.enabledThemeIds.filter((t) => t !== id)
      : [...offlineConfig.enabledThemeIds, id];
    updateCfg({ enabledThemeIds: next });
  };

  const startDownloadRange = async (pageNumbers: number[], title: string) => {
    if (downloading) return;
    setStatusMessage(null);
    const controller = new AbortController();
    abortRef.current = controller;
    setDownloading(true);
    try {
      const result = await downloadPagesBatch(
        pageNumbers,
        {
          scope: offlineConfig.downloadScope,
          reciterId: offlineConfig.selectedReciterId,
          audioQuality: offlineConfig.audioQuality,
        },
        (p) => setProgress(p),
        controller.signal,
      );
      refreshStats();
      setStatusMessage(
        result.cancelled
          ? 'تم إيقاف التحميل، وحُفظ ما تم تنزيله.'
          : `تم حفظ ${title} بنجاح للعمل دون إنترنت.`,
      );
    } catch {
      setStatusMessage('تعذر إكمال التحميل؛ تأكد من الاتصال بالشبكة.');
    } finally {
      setDownloading(false);
      abortRef.current = null;
    }
  };

  const handleDownloadCurrentSurah = () => {
    const surah =
      SURAHS.find((s) => currentPage >= s.startPage && currentPage <= s.endPage) ||
      SURAHS[0];
    const pages: number[] = [];
    for (let p = surah.startPage; p <= surah.endPage; p++) pages.push(p);
    startDownloadRange(pages, `سورة ${surah.nameArabic}`);
  };

  const handleDownloadJuz = (juzNum: number) => {
    const idx = JUZ_LIST.findIndex((j) => j.juzNumber === juzNum);
    if (idx < 0) return;
    const start = JUZ_LIST[idx].startPage;
    const end =
      idx + 1 < JUZ_LIST.length ? JUZ_LIST[idx + 1].startPage - 1 : 604;
    const pages: number[] = [];
    for (let p = start; p <= Math.max(start, end); p++) pages.push(p);
    startDownloadRange(pages, JUZ_LIST[idx].nameAr);
  };

  const handleDownloadFullText = () => {
    const pages = Array.from({ length: 604 }, (_, i) => i + 1);
    startDownloadRange(pages, 'المصحف الشريف كاملاً');
  };

  const handleDownloadSelectedSurah = async () => {
    if (downloading) return;
    const fromAyah = surahDownloadFull
      ? 1
      : Math.max(1, Math.min(selectedSurah.versesCount, surahFromAyah || 1));
    const toAyah = surahDownloadFull
      ? selectedSurah.versesCount
      : Math.max(fromAyah, Math.min(selectedSurah.versesCount, surahToAyah || fromAyah));

    setStatusMessage(null);
    const controller = new AbortController();
    abortRef.current = controller;
    setDownloading(true);
    try {
      const result = await downloadSurahAyahRange(
        selectedSurah.id,
        fromAyah,
        toAyah,
        {
          scope: offlineConfig.downloadScope,
          reciterId: offlineConfig.selectedReciterId,
          audioQuality: offlineConfig.audioQuality,
        },
        (p) => setProgress(p),
        controller.signal,
      );
      refreshStats();
      const label = surahDownloadFull
        ? `سورة ${selectedSurah.nameArabic} كاملة`
        : `سورة ${selectedSurah.nameArabic} (من آية ${toArabicIndicDigits(fromAyah)} إلى ${toArabicIndicDigits(toAyah)})`;
      setStatusMessage(
        result.cancelled
          ? 'تم إيقاف التحميل، وحُفظ ما تم تنزيله.'
          : `تم حفظ ${label} بنجاح للعمل دون إنترنت.`,
      );
    } catch {
      setStatusMessage('تعذر إكمال التحميل؛ تأكد من الاتصال بالشبكة.');
    } finally {
      setDownloading(false);
      abortRef.current = null;
    }
  };

  const selectedModeKey: 'text-only' | 'compact-audio' | 'full-audio' =
    offlineConfig.downloadScope === 'pages-only'
      ? 'text-only'
      : offlineConfig.audioQuality === 'standard'
        ? 'full-audio'
        : 'compact-audio';

  const qualitySummaryLabel =
    selectedModeKey === 'text-only'
      ? 'نص وتفسير فقط'
      : selectedModeKey === 'full-audio'
        ? 'صوت أصلي كامل'
        : 'صوت مضغوط موفّر';

  const renderAccordionHeader = (
    id: AccordionPanelId,
    title: string,
    badge: string,
    Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>,
  ) => {
    const isOpen = openPanel === id;
    return (
      <button
        type="button"
        onClick={() => togglePanel(id)}
        aria-expanded={isOpen}
        className="w-full min-h-[46px] px-3 py-2.5 flex items-center justify-between gap-2 text-right cursor-pointer transition-colors"
        style={{
          backgroundColor: isOpen ? theme.ayahHighlight : theme.pageBg,
          color: theme.uiText,
        }}
      >
        <span className="flex items-center gap-2 min-w-0">
          <Icon className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
          <span className="text-xs font-bold truncate">{title}</span>
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span
            className="text-[10px] font-semibold tabular-nums"
            style={{ color: theme.mutedText }}
          >
            {badge}
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            style={{ color: theme.accent }}
          />
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-2.5">
      {/* Compact Status + Quick Hifz + Install Bar */}
      <section
        className="p-3 rounded-xl border space-y-2"
        style={{ backgroundColor: theme.pageBg, borderColor: theme.surfaceBorder }}
      >
        <div className="flex items-center justify-between text-xs gap-2">
          <span className="font-bold flex items-center gap-1.5" style={{ color: theme.accent }}>
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span>{isOnline ? 'متصل بالإنترنت' : 'وضع أوفلاين'}</span>
          </span>
          <button
            type="button"
            onClick={onOpenHifz}
            className="px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.goldAccent,
              color: theme.accent,
            }}
          >
            التحفيظ والتسميع
          </button>
        </div>

        {!isInstalled && (isInstallable || isIOS) && (
          <button
            type="button"
            onClick={() => {
              if (isInstallable) install();
              else if (isIOS) setShowIOSGuide((s) => !s);
            }}
            className="w-full py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            style={{ backgroundColor: theme.accent, color: theme.pageBg }}
          >
            <Smartphone className="w-4 h-4" />
            <span>تثبيت مصحف الزاهد كتطبيق أوفلاين</span>
          </button>
        )}

        {showIOSGuide && (
          <div
            className="p-2.5 rounded-lg border text-[11px] leading-5"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.goldAccent }}
          >
            لتثبيت التطبيق على الآيفون: اضغط زر <strong>المشاركة</strong> في سفاري ثم اختر{' '}
            <strong>إضافة إلى الشاشة الرئيسية</strong>.
          </div>
        )}
      </section>

      {/* Active Download Progress & Status (Always visible when active) */}
      {downloading && progress && (
        <div
          className="p-2.5 rounded-xl border space-y-1.5 text-[11px]"
          style={{ backgroundColor: theme.surfaceBg, borderColor: theme.goldAccent }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-bold">{progress.currentLabel}</span>
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
              className="p-0.5 rounded border cursor-pointer shrink-0"
              title="إيقاف مؤقت"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div
            className="w-full h-1.5 rounded-full overflow-hidden"
            style={{ backgroundColor: theme.surfaceBorder }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.round(
                  (progress.completedPages / Math.max(1, progress.totalPages)) * 100,
                )}%`,
                backgroundColor: theme.accent,
              }}
            />
          </div>
        </div>
      )}

      {statusMessage && (
        <div
          className="px-3 py-2 rounded-xl border text-[11px] font-bold"
          style={{
            backgroundColor: theme.ayahHighlight,
            borderColor: theme.accent,
            color: theme.accent,
          }}
        >
          {statusMessage}
        </div>
      )}

      {/* =================================================================== */}
      {/* SINGLE-OPEN ACCORDION (Opening any panel collapses the previous one) */}
      {/* =================================================================== */}

      {/* 1. Download Specific Surah or Ayah Range */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: openPanel === 'surah' ? theme.accent : theme.surfaceBorder }}
      >
        {renderAccordionHeader(
          'surah',
          'تحميل سورة أو مقطع آيات',
          selectedSurah.nameArabic,
          BookOpen,
        )}
        {openPanel === 'surah' && (
          <div
            className="p-3 border-t space-y-2.5"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.surfaceBorder }}
          >
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadCurrentSurah}
              className="w-full py-2 px-3 rounded-lg border text-xs font-bold cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.accent,
                color: theme.accent,
              }}
            >
              تحميل السورة الحالية ({currentPageSurah.nameArabic})
            </button>

            <select
              value={selectedSurah.id}
              onChange={(e) => handleSelectSurah(Number(e.target.value))}
              aria-label="اختيار السورة للتحميل"
              className="w-full px-2.5 py-2 rounded-lg border text-xs font-bold"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.surfaceBorder,
                color: theme.uiText,
              }}
            >
              {SURAHS.map((s) => (
                <option key={s.id} value={s.id}>
                  {toArabicIndicDigits(s.id)}. سورة {s.nameArabic} ({toArabicIndicDigits(s.versesCount)} آية)
                </option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setSurahDownloadFull(true)}
                className="py-1.5 px-2 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors"
                style={{
                  backgroundColor: surahDownloadFull ? theme.ayahHighlight : theme.pageBg,
                  borderColor: surahDownloadFull ? theme.accent : theme.surfaceBorder,
                  color: surahDownloadFull ? theme.accent : theme.mutedText,
                }}
              >
                السورة كاملة
              </button>
              <button
                type="button"
                onClick={() => setSurahDownloadFull(false)}
                className="py-1.5 px-2 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors"
                style={{
                  backgroundColor: !surahDownloadFull ? theme.ayahHighlight : theme.pageBg,
                  borderColor: !surahDownloadFull ? theme.accent : theme.surfaceBorder,
                  color: !surahDownloadFull ? theme.accent : theme.mutedText,
                }}
              >
                من آية إلى آية
              </button>
            </div>

            {!surahDownloadFull && (
              <div className="grid grid-cols-2 gap-1.5">
                <label className="block space-y-1">
                  <span className="text-[10px] font-semibold block" style={{ color: theme.mutedText }}>
                    من آية
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={selectedSurah.versesCount}
                    value={surahFromAyah}
                    onChange={(e) => {
                      const val = Math.max(
                        1,
                        Math.min(selectedSurah.versesCount, Number(e.target.value) || 1),
                      );
                      setSurahFromAyah(val);
                      if (val > surahToAyah) setSurahToAyah(val);
                    }}
                    className="w-full px-2 py-1.5 rounded-lg border text-xs text-center font-bold tabular-nums"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.surfaceBorder,
                      color: theme.uiText,
                    }}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] font-semibold block" style={{ color: theme.mutedText }}>
                    إلى آية
                  </span>
                  <input
                    type="number"
                    min={surahFromAyah}
                    max={selectedSurah.versesCount}
                    value={surahToAyah}
                    onChange={(e) => {
                      const val = Math.max(
                        surahFromAyah,
                        Math.min(
                          selectedSurah.versesCount,
                          Number(e.target.value) || surahFromAyah,
                        ),
                      );
                      setSurahToAyah(val);
                    }}
                    className="w-full px-2 py-1.5 rounded-lg border text-xs text-center font-bold tabular-nums"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.surfaceBorder,
                      color: theme.uiText,
                    }}
                  />
                </label>
              </div>
            )}

            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadSelectedSurah}
              className="w-full py-2 px-3 rounded-lg text-xs font-bold cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: theme.accent, color: theme.pageBg }}
            >
              {surahDownloadFull
                ? `تحميل سورة ${selectedSurah.nameArabic} كاملة`
                : `تحميل سورة ${selectedSurah.nameArabic} (آية ${toArabicIndicDigits(surahFromAyah)} – ${toArabicIndicDigits(surahToAyah)})`}
            </button>
          </div>
        )}
      </div>

      {/* 2. Download Specific Juz */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: openPanel === 'juz' ? theme.accent : theme.surfaceBorder }}
      >
        {renderAccordionHeader(
          'juz',
          'تحميل جزء محدد',
          `الجزء ${toArabicIndicDigits(selectedJuz)}`,
          Layers,
        )}
        {openPanel === 'juz' && (
          <div
            className="p-3 border-t space-y-2.5"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.surfaceBorder }}
          >
            <select
              value={selectedJuz}
              onChange={(e) => setSelectedJuz(Number(e.target.value))}
              aria-label="اختيار الجزء للتحميل"
              className="w-full px-2.5 py-2 rounded-lg border text-xs font-bold"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.surfaceBorder,
                color: theme.uiText,
              }}
            >
              {JUZ_LIST.map((j) => (
                <option key={j.juzNumber} value={j.juzNumber}>
                  {j.nameAr}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={downloading}
              onClick={() => handleDownloadJuz(selectedJuz)}
              className="w-full py-2 px-3 rounded-lg text-xs font-bold cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: theme.accent, color: theme.pageBg }}
            >
              تحميل الجزء المحدد أوفلاين
            </button>
          </div>
        )}
      </div>

      {/* 3. Download Full Mushaf */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: openPanel === 'full' ? theme.accent : theme.surfaceBorder }}
      >
        {renderAccordionHeader(
          'full',
          'تحميل المصحف كاملاً',
          '٦٠٤ صفحات',
          Download,
        )}
        {openPanel === 'full' && (
          <div
            className="p-3 border-t space-y-2.5"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.surfaceBorder }}
          >
            <p className="text-[11px] leading-relaxed" style={{ color: theme.mutedText }}>
              يحفظ جميع صفحات المصحف الشريف (٦٠٤ صفحات) وفق جودة التحميل المختارة للعمل دون إنترنت.
            </p>
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadFullText}
              className="w-full py-2.5 px-3 rounded-lg text-xs font-bold cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: theme.accent, color: theme.pageBg }}
            >
              بدء تحميل المصحف الشريف كاملاً
            </button>
          </div>
        )}
      </div>

      {/* 4. Audio Quality & Storage Mode */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: openPanel === 'quality' ? theme.accent : theme.surfaceBorder }}
      >
        {renderAccordionHeader(
          'quality',
          'جودة الصوت ونظام الحفظ',
          qualitySummaryLabel,
          Sliders,
        )}
        {openPanel === 'quality' && (
          <div
            className="p-3 border-t space-y-3"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.surfaceBorder }}
          >
            <div className="space-y-1.5">
              <div
                className="text-[11px] font-bold flex items-center gap-1"
                style={{ color: theme.accent }}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>جودة التحميل:</span>
              </div>
              {(
                [
                  {
                    key: 'text-only',
                    title: 'نص المصحف والتفاسير فقط (بدون صوت)',
                    desc: 'حجم خفيف جداً (~٥ م.ب لكامل المصحف)',
                    patch: { downloadScope: 'pages-only' as DownloadScope },
                  },
                  {
                    key: 'compact-audio',
                    title: 'المصحف + صوت مضغوط (حجم موفّر)',
                    desc: 'تلاوة نقية مضغوطة (٦٤ ك/ث) · توفّر ٦٠٪ من المساحة',
                    patch: {
                      downloadScope: 'pages-and-audio' as DownloadScope,
                      audioQuality: 'compact' as AudioQualityMode,
                    },
                  },
                  {
                    key: 'full-audio',
                    title: 'المصحف + صوت أصلي كامل (أعلى جودة)',
                    desc: 'أعلى جودة صوتية كاملة بدون ضغط (١٢٨ ك/ث)',
                    patch: {
                      downloadScope: 'pages-and-audio' as DownloadScope,
                      audioQuality: 'standard' as AudioQualityMode,
                    },
                  },
                ] as const
              ).map((opt) => {
                const active = selectedModeKey === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => updateCfg(opt.patch)}
                    className="w-full text-right p-2 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: active ? theme.ayahHighlight : theme.pageBg,
                      borderColor: active ? theme.accent : theme.surfaceBorder,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold" style={{ color: theme.uiText }}>
                        {opt.title}
                      </div>
                      <div className="text-[10px] mt-0.5" style={{ color: theme.mutedText }}>
                        {opt.desc}
                      </div>
                    </div>
                    {active && <Check className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />}
                  </button>
                );
              })}
            </div>

            {offlineConfig.downloadScope === 'pages-and-audio' && (
              <select
                value={offlineConfig.selectedReciterId}
                onChange={(e) => updateCfg({ selectedReciterId: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                  color: theme.uiText,
                }}
              >
                {RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    القارئ للتحميل: {r.nameAr}
                  </option>
                ))}
              </select>
            )}

            <div className="space-y-1.5 pt-1 border-t" style={{ borderColor: theme.surfaceBorder }}>
              <div className="text-[11px] font-bold" style={{ color: theme.accent }}>
                نظام الحفظ التلقائي:
              </div>
              {(
                [
                  {
                    id: 'online-only',
                    title: 'أونلاين فقط (توفير المساحة)',
                    desc: 'لا يحفظ أي صفحة أو صوت بالهاتف',
                  },
                  {
                    id: 'auto-played',
                    title: 'حفظ تلقائي لكل ما يُقرأ ويُسمع',
                    desc: 'أي صفحة أو آية تشغلها تُحفظ تلقائياً',
                  },
                  {
                    id: 'full-offline',
                    title: 'الوضع الكامل أوفلاين',
                    desc: 'حفظ كامل ودائم للعمل دون إنترنت',
                  },
                ] as { id: OfflineMode; title: string; desc: string }[]
              ).map((m) => {
                const active = offlineConfig.mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => updateCfg({ mode: m.id })}
                    className="w-full text-right p-2 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: active ? theme.ayahHighlight : theme.pageBg,
                      borderColor: active ? theme.accent : theme.surfaceBorder,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold">{m.title}</div>
                      <div className="text-[10px]" style={{ color: theme.mutedText }}>
                        {m.desc}
                      </div>
                    </div>
                    {active && <Check className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 5. Saved Storage Management */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: openPanel === 'storage' ? theme.accent : theme.surfaceBorder }}
      >
        {renderAccordionHeader(
          'storage',
          'إدارة المساحة المحفوظة',
          formatBytes(stats.totalBytes),
          HardDrive,
        )}
        {openPanel === 'storage' && (
          <div
            className="p-3 border-t space-y-2.5"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.surfaceBorder }}
          >
            <div className="grid grid-cols-2 gap-1.5 text-[11px] tabular-nums">
              <div
                className="px-2.5 py-2 rounded-lg border flex items-center justify-between"
                style={{ backgroundColor: theme.pageBg, borderColor: theme.surfaceBorder }}
              >
                <span style={{ color: theme.mutedText }}>الصفحات</span>
                <strong style={{ color: theme.uiText }}>
                  {toArabicIndicDigits(stats.pagesCount)} / ٦٠٤
                </strong>
              </div>
              <div
                className="px-2.5 py-2 rounded-lg border flex items-center justify-between"
                style={{ backgroundColor: theme.pageBg, borderColor: theme.surfaceBorder }}
              >
                <span style={{ color: theme.mutedText }}>الصوتيات</span>
                <strong style={{ color: theme.uiText }}>
                  {toArabicIndicDigits(stats.audioCount)} آية
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={async () => {
                  await clearOfflineCache('audio');
                  refreshStats();
                  setStatusMessage('تم مسح الصوتيات المحفوظة.');
                }}
                className="py-2 px-2 rounded-lg border text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                  color: theme.mutedText,
                }}
              >
                <Trash2 className="w-3 h-3" />
                <span>مسح الصوتيات</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  await clearOfflineCache('all');
                  refreshStats();
                  setStatusMessage('تم مسح جميع الملفات المحفوظة.');
                }}
                className="py-2 px-2 rounded-lg border text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                  color: theme.secondaryAccent,
                }}
              >
                <Trash2 className="w-3 h-3" />
                <span>تفريغ المساحة</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 6. Pinned Themes */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: openPanel === 'themes' ? theme.accent : theme.surfaceBorder }}
      >
        {renderAccordionHeader(
          'themes',
          'السمات المفعّلة أوفلاين',
          `${toArabicIndicDigits(offlineConfig.enabledThemeIds.length)} / ${toArabicIndicDigits(Object.keys(MUSHAF_THEMES).length)}`,
          Palette,
        )}
        {openPanel === 'themes' && (
          <div
            className="p-3 border-t space-y-2"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.surfaceBorder }}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  updateCfg({ enabledThemeIds: Object.keys(MUSHAF_THEMES) as ThemeId[] })
                }
                className="text-[11px] font-bold underline cursor-pointer"
                style={{ color: theme.accent }}
              >
                تفعيل كل السمات
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.values(MUSHAF_THEMES).map((t) => {
                const enabled = offlineConfig.enabledThemeIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleThemeEnabled(t.id)}
                    className="px-2 py-1 rounded-lg border text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: enabled ? theme.ayahHighlight : theme.pageBg,
                      borderColor: enabled ? theme.accent : theme.surfaceBorder,
                      color: enabled ? theme.uiText : theme.mutedText,
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border shrink-0"
                      style={{ backgroundColor: t.bannerBg, borderColor: t.goldAccent }}
                    />
                    <span>{t.nameAr.split('(')[0].trim()}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
