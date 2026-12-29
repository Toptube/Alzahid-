import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  HardDrive,
  Headphones,
  Leaf,
  Mic,
  Plane,
  RefreshCw,
  Star,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  isAutoCacheAudioEnabled,
  setAutoCacheAudioEnabled,
} from '../../lib/audioAutoCacheService';
import {
  clearStorageCategory,
  downloadTravelOfflinePack,
  formatStorageSize,
  getOfflineStorageBreakdown,
  getTravelModeStatus,
  getUserDataSaverPref,
  setDataSaverEnabled,
  STORAGE_UPDATED_EVENT,
  subscribeDataSaver,
  type OfflineStorageBreakdown,
  type StorageCategoryId,
  type TravelModeProgress,
  type TravelModeStatus,
} from '../../lib/dataSaverService';
import {
  getOfflineStoragePersistenceStatus,
  requestPersistentOfflineStorageOnce,
  subscribeOfflineStoragePersistence,
  type OfflineStoragePersistenceStatus,
} from '../../lib/offlineStoragePersistence';

const CATEGORY_ICONS: Record<StorageCategoryId, React.ReactNode> = {
  quran_data: <BookOpen className="w-4 h-4 shrink-0 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />,
  audio: <Headphones className="w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-400" />,
  kids_stories: <Star className="w-4 h-4 shrink-0 text-[var(--accent-secondary)]" />,
  narrator_tts: <Mic className="w-4 h-4 shrink-0 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />,
};

export const AutoCacheAudioSettingCard: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [dataSaver, setDataSaver] = useState<boolean>(() => getUserDataSaverPref());
  const [autoCache, setAutoCache] = useState<boolean>(() => isAutoCacheAudioEnabled());
  const [breakdown, setBreakdown] = useState<OfflineStorageBreakdown | null>(null);
  const [loadingStats, setLoadingStats] = useState<boolean>(true);
  const [clearingId, setClearingId] = useState<StorageCategoryId | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [travelStatus, setTravelStatus] = useState<TravelModeStatus | null>(null);
  const [travelProgress, setTravelProgress] = useState<TravelModeProgress | null>(null);
  const [travelDownloading, setTravelDownloading] = useState(false);
  const [persistStatus, setPersistStatus] = useState<OfflineStoragePersistenceStatus>(() =>
    getOfflineStoragePersistenceStatus()
  );
  const travelAbortRef = useRef<AbortController | null>(null);

  const refreshBreakdown = useCallback(async () => {
    setLoadingStats(true);
    try {
      const [data, tStatus] = await Promise.all([
        getOfflineStorageBreakdown(),
        getTravelModeStatus(),
      ]);
      setBreakdown(data);
      setTravelStatus(tStatus);
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    void refreshBreakdown();
    void requestPersistentOfflineStorageOnce().then((st) => setPersistStatus(st));
    const unsubPersist = subscribeOfflineStoragePersistence((st) => setPersistStatus(st));
    const unsubSaver = subscribeDataSaver((enabled) => setDataSaver(enabled));
    const onStorageChange = () => void refreshBreakdown();
    window.addEventListener(STORAGE_UPDATED_EVENT, onStorageChange);
    window.addEventListener('zahed-quran-offline-updated', onStorageChange);
    return () => {
      unsubPersist();
      unsubSaver();
      window.removeEventListener(STORAGE_UPDATED_EVENT, onStorageChange);
      window.removeEventListener('zahed-quran-offline-updated', onStorageChange);
      travelAbortRef.current?.abort();
    };
  }, [refreshBreakdown]);

  const handleDownloadTravelPack = async () => {
    if (travelDownloading) return;
    const ctrl = new AbortController();
    travelAbortRef.current = ctrl;
    setTravelDownloading(true);
    try {
      const status = await downloadTravelOfflinePack((p) => setTravelProgress(p), ctrl.signal);
      setTravelStatus(status);
      await refreshBreakdown();
    } finally {
      setTravelDownloading(false);
      travelAbortRef.current = null;
    }
  };

  const handleToggleDataSaver = () => {
    const next = !dataSaver;
    setDataSaver(next);
    setDataSaverEnabled(next);
  };

  const handleToggleAutoCache = () => {
    const next = !autoCache;
    setAutoCache(next);
    setAutoCacheAudioEnabled(next);
  };

  const handleClearCategory = async (categoryId: StorageCategoryId, label: string) => {
    setClearingId(categoryId);
    try {
      await clearStorageCategory(categoryId);
      await refreshBreakdown();
      setNotice(
        isAr
          ? `تم تفريغ مساحة «${label}» بنجاح دون المساس بباقي الأقسام.`
          : `Cleared "${label}" offline storage without touching other sections.`
      );
      window.setTimeout(() => setNotice(null), 3500);
    } finally {
      setClearingId(null);
    }
  };

  const totalSizeLabel = breakdown ? formatStorageSize(breakdown.totalBytes, isAr) : isAr ? '…' : '...';

  return (
    <section
      id="zahed-offline-storage-manager"
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 flex items-center justify-center shrink-0">
            <HardDrive className="w-4 h-4 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-tight">
              {isAr ? 'توفير الباقة وإدارة المساحة الأوفلاين' : 'Data Saver & Offline Storage'}
            </h3>
            <p className="text-[11px] sm:text-xs text-[var(--text-muted)]">
              {isAr
                ? 'تحكّم في استهلاك الإنترنت والمساحة المحفوظة على جهازك لكل قسم على حدة'
                : 'Control mobile data usage and manage cached offline sections independently'}
            </p>
            <p className="text-[11px] font-semibold mt-1 text-[var(--text-secondary)]">
              {isAr ? 'التخزين الأوفلاين: ' : 'Offline Storage: '}
              <span
                className={
                  persistStatus === 'persisted'
                    ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                    : 'text-amber-800 dark:text-amber-300 font-bold'
                }
              >
                {persistStatus === 'persisted'
                  ? isAr
                    ? 'مثبّت'
                    : 'Persistent'
                  : persistStatus === 'checking'
                    ? isAr
                      ? 'جارٍ التحقق...'
                      : 'Checking...'
                    : isAr
                      ? 'غير مثبّت'
                      : 'Not persistent'}
              </span>
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
            {isAr ? `الإجمالي: ${totalSizeLabel}` : `Total: ${totalSizeLabel}`}
          </span>
          <button
            type="button"
            onClick={() => void refreshBreakdown()}
            disabled={loadingStats}
            aria-label={isAr ? 'تحديث المساحة' : 'Refresh storage'}
            title={isAr ? 'تحديث المساحة' : 'Refresh storage'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingStats ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* 1. Data Saver Mode Switch */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3.5 flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--text-primary)]">
            <Leaf className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{isAr ? 'وضع توفير باقة الإنترنت' : 'Mobile Data Saver Mode'}</span>
            {dataSaver && (
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-700/12 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                {isAr ? 'مُفعّل' : 'ON'}
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed">
            {isAr
              ? 'يمنع التحميل التلقائي في الخلفية عند استخدام باقة الموبايل، ويحافظ على استهلاكك بدون التأثير على الملفات المحفوظة مسبقاً.'
              : 'Pauses silent background audio & voice prefetching on cellular data while keeping all previously saved offline items ready.'}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={dataSaver}
          onClick={handleToggleDataSaver}
          className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
            dataSaver ? 'bg-[#1d6b5b]' : 'bg-[var(--border-strong)]/40'
          }`}
        >
          <span
            className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${
              dataSaver ? 'start-6' : 'start-1'
            }`}
          />
        </button>
      </div>

      {/* 2. Auto-Save Audio on Listen Switch */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3.5 flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--text-primary)]">
            {autoCache ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            ) : (
              <WifiOff className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            )}
            <span>
              {isAr ? 'الحفظ التلقائي للصوتيات عند الاستماع' : 'Auto-Save Audio While Listening'}
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed">
            {autoCache
              ? isAr
                ? 'كل تلاوة أو ابتهال تسمعه يُحفظ تلقائياً لتشغّله لاحقاً أوفلاين دون استهلاك إنترنت مرة أخرى.'
                : 'Every recitation or supplication you listen to is saved locally for zero-data offline replay.'
              : isAr
                ? 'استماع أونلاين فقط بدون حفظ نسخ إضافية لتوفير مساحة الهاتف.'
                : 'Stream online only without keeping local copies on low-storage devices.'}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={autoCache}
          onClick={handleToggleAutoCache}
          className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
            autoCache ? 'bg-[#1d6b5b]' : 'bg-[var(--border-strong)]/40'
          }`}
        >
          <span
            className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${
              autoCache ? 'start-6' : 'start-1'
            }`}
          />
        </button>
      </div>

      {/* 2B. 1-Tap Travel & Flight Offline Mode Pack (~3.5 MB) */}
      <div className="rounded-xl border border-[var(--accent-gold-line)] bg-emerald-700/6 dark:bg-emerald-500/10 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div className="space-y-1 min-w-0 flex-1">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <Plane className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'وضع السفر والطيران (أوفلاين بضغطة واحدة)' : 'Travel & Flight Offline Mode'}</span>
            </div>
            <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed">
              {isAr
                ? 'يحفظ لك أذكار الصباح والمساء + جزء عمّ كاملاً بالتفسير الميسّر + جميع حواديت الأطفال المصوّرة (~٣.٥ م.ب فقط) لتعمل على الطائرة أو في السفر بلا إنترنت.'
                : 'Bundles Morning/Evening Adhkar + Juz Amma with Tafsir + all illustrated Buds stories (~3.5 MB) for airplane and offline travel.'}
            </p>
          </div>

          {travelStatus?.isFullyReady && !travelDownloading ? (
            <span className="px-3 py-1.5 rounded-xl bg-emerald-700/15 border border-emerald-700/35 text-emerald-900 dark:text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 shrink-0">
              <CheckCircle2 className="w-4 h-4" />
              <span>{isAr ? 'جاهز للسفر أوفلاين ✓' : 'Flight Ready ✓'}</span>
            </span>
          ) : travelDownloading ? (
            <button
              type="button"
              onClick={() => travelAbortRef.current?.abort()}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{isAr ? 'إيقاف' : 'Cancel'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleDownloadTravelPack()}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer hover:opacity-90"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isAr ? 'تجهيز وضع السفر (~٣.٥ م.ب)' : 'Prepare Travel Pack (~3.5 MB)'}</span>
            </button>
          )}
        </div>

        {(travelDownloading || (travelProgress && !travelProgress.done)) && travelProgress && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-secondary)]">
              <span className="truncate">{isAr ? travelProgress.stageAr : travelProgress.stageEn}</span>
              <span className="tabular-nums shrink-0">{travelProgress.percent}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden border border-[var(--border-hairline)]">
              <div
                className="h-full bg-[#1d6b5b] dark:bg-[var(--zahed-gold)] transition-all duration-300"
                style={{ width: `${Math.max(4, travelProgress.percent)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Selective Offline Storage Manager (4 clean categories) */}
      {breakdown?.supported && (
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-primary)]">
              {isAr ? 'تفصيل المساحة المحفوظة أوفلاين حسب القسم' : 'Offline Storage by Section'}
            </span>
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
              {isAr ? `${breakdown.totalCount} ملف محفوظ` : `${breakdown.totalCount} saved files`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {breakdown.categories.map((cat) => {
              const label = isAr ? cat.labelAr : cat.labelEn;
              const sizeStr = formatStorageSize(cat.bytes, isAr);
              const isClearing = clearingId === cat.id;
              const isEmpty = cat.count === 0;

              return (
                <div
                  key={cat.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 flex items-center justify-between gap-2.5"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-0.5">{CATEGORY_ICONS[cat.id]}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                        {label}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] tabular-nums mt-0.5">
                        {isEmpty
                          ? isAr
                            ? 'لا توجد ملفات محفوظة'
                            : 'No cached files'
                          : isAr
                            ? `${sizeStr} · ${cat.count} ملف`
                            : `${sizeStr} · ${cat.count} files`}
                      </div>
                    </div>
                  </div>

                  {!isEmpty && (
                    <button
                      type="button"
                      disabled={isClearing}
                      onClick={() => void handleClearCategory(cat.id, label)}
                      className="min-h-[32px] px-2.5 rounded-lg border border-[var(--border-hairline)] hover:border-amber-700/50 bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-amber-800 dark:hover:text-amber-300 inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50 transition-colors"
                      title={isAr ? `حذف ملفات ${label}` : `Clear ${label}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{isClearing ? (isAr ? '...' : '...') : isAr ? 'حذف' : 'Clear'}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {notice && (
        <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2">
          {notice}
        </p>
      )}
    </section>
  );
};
