import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  CheckCircle2,
  Download,
  HardDrive,
  Headphones,
  Layers,
  Loader2,
  RefreshCw,
  ScrollText,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import {
  clearOfflineQuranCache,
  downloadQuranOfflineBundle,
  estimateBundleBytes,
  formatCompactBytes,
  inspectQuranOfflineAudioBucket,
  loadOfflineStats,
  loadQuranScriptPref,
  OFFLINE_RECITERS,
  QURAN_SCRIPT_OPTIONS,
  refreshOfflineAudioCount,
  saveQuranScriptPref,
  type OfflineCacheStats,
  type OfflineDownloadProgress,
  type OfflineTafsirChoice,
  type QuranOfflineAudioBucketSnapshot,
  type QuranScriptId,
} from '../../lib/quranOfflineService';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

interface QuranOfflineDownloadModalProps {
  lang: 'ar' | 'en';
  initialSurah?: number;
  initialReciterId?: string;
  onClose: () => void;
  onOpenQuran?: () => void;
}

const TAFSIR_CHOICES: Array<{ id: OfflineTafsirChoice; ar: string; en: string }> = [
  { id: 'muyassar', ar: 'التفسير الميسّر (خفيف وسريع)', en: 'Al-Muyassar (Lightweight)' },
  { id: 'jalalayn', ar: 'تفسير الجلالين (خفيف)', en: 'Tafsir Al-Jalalayn' },
  { id: 'waseet', ar: 'التفسير الوسيط — الشيخ طنطاوي', en: 'Al-Wasit (Sheikh Tantawy)' },
  { id: 'saadi', ar: 'تفسير السعدي', en: 'Tafsir Al-Saadi' },
  { id: 'ibn_kathir', ar: 'تفسير ابن كثير', en: 'Tafsir Ibn Kathir' },
  { id: 'qurtubi', ar: 'تفسير القرطبي', en: 'Tafsir Al-Qurtubi' },
  { id: 'shaarawy', ar: 'خواطر الشيخ الشعراوي (مكتوباً)', en: 'Sheikh Al-Shaarawy (Written)' },
  { id: 'none', ar: 'بدون تفسير (نص المصحف فقط)', en: 'No Tafsir (Script only)' },
];

export const QuranOfflineDownloadModal: React.FC<QuranOfflineDownloadModalProps> = ({
  lang,
  initialSurah = 1,
  initialReciterId = 'ar.husary',
  onClose,
  onOpenQuran,
}) => {
  const isAr = lang === 'ar';
  const abortRef = useRef<AbortController | null>(null);

  const [scriptId, setScriptId] = useState<QuranScriptId>(() => loadQuranScriptPref());
  const [tafsirId, setTafsirId] = useState<OfflineTafsirChoice>('muyassar');
  const [fromSurah, setFromSurah] = useState<number>(initialSurah);
  const [toSurah, setToSurah] = useState<number>(initialSurah);
  // Single dropdown for audio: 'none' = text & tafsir only (lightest), or a reciter id
  const [audioReciterChoice, setAudioReciterChoice] = useState<string>('none');

  const [stats, setStats] = useState<OfflineCacheStats>(() => loadOfflineStats());
  const [audioBucket, setAudioBucket] = useState<QuranOfflineAudioBucketSnapshot | null>(null);
  const [verifyingSaved, setVerifyingSaved] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [progress, setProgress] = useState<OfflineDownloadProgress | null>(null);

  const handleVerifySavedAudio = async () => {
    setVerifyingSaved(true);
    try {
      const [updatedStats, bucketSnapshot] = await Promise.all([
        refreshOfflineAudioCount(),
        inspectQuranOfflineAudioBucket(),
      ]);
      setStats(updatedStats);
      setAudioBucket(bucketSnapshot);
    } finally {
      setVerifyingSaved(false);
    }
  };

  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(true);
  useContainedScroll(bodyScrollRef, true);

  useEffect(() => {
    void handleVerifySavedAudio();
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const includeAudio = audioReciterChoice !== 'none';
  const effectiveReciterId = includeAudio ? audioReciterChoice : initialReciterId;

  const estimatedBytes = useMemo(
    () =>
      estimateBundleBytes({
        scriptId,
        tafsirId,
        fromSurah,
        toSurah: Math.max(fromSurah, toSurah),
        includeAudio,
        reciterId: effectiveReciterId,
      }),
    [scriptId, tafsirId, fromSurah, toSurah, includeAudio, effectiveReciterId]
  );

  const handleStartDownload = async () => {
    if (downloading) return;
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setDownloading(true);
    setProgress({
      percent: 2,
      completedUnits: 0,
      totalUnits: 1,
      bytesDownloaded: 0,
      stageLabelAr: 'جارٍ تجهيز حزمة التحميل الخفيفة',
      stageLabelEn: 'Preparing lightweight offline package',
      done: false,
    });

    const finalStats = await downloadQuranOfflineBundle(
      {
        scriptId,
        tafsirId,
        fromSurah,
        toSurah: Math.max(fromSurah, toSurah),
        includeAudio,
        reciterId: effectiveReciterId,
      },
      (p) => setProgress(p),
      ctrl.signal
    );

    setStats(finalStats);
    const bucketSnapshot = await inspectQuranOfflineAudioBucket();
    setAudioBucket(bucketSnapshot);
    setDownloading(false);
    abortRef.current = null;
  };

  const handleCancelDownload = () => {
    abortRef.current?.abort();
  };

  const handleClearAll = async () => {
    if (downloading) return;
    const empty = await clearOfflineQuranCache();
    setStats(empty);
    setAudioBucket({ bucketName: 'zahed-quran-audio-v1', fileCount: 0, approxBytes: 0 });
    setProgress(null);
    window.dispatchEvent(new CustomEvent('zahed-quran-offline-updated'));
  };

  const currentSurahMeta =
    QURAN_SURAHS.find((s) => s.number === initialSurah) || QURAN_SURAHS[0];

  const isFullSelected = fromSurah === 1 && toSurah === 114;
  const isJuzAmmaSelected = fromSurah === 78 && toSurah === 114;
  const isCurrentSelected = fromSurah === initialSurah && toSurah === initialSurah;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'التحميل أوفلاين للقرآن الكريم' : 'Offline Quran Downloads'}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#06131c]/80 backdrop-blur-xs p-0 sm:p-4"
    >
      <div className="w-full h-[100dvh] sm:h-auto sm:max-h-[90dvh] sm:max-w-lg bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-none sm:rounded-3xl border border-[var(--accent-gold-line)] shadow-2xl flex flex-col overflow-hidden">
        {/* Clean Compact Header */}
        <header className="px-4 sm:px-5 py-3.5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/45 flex items-center justify-center shrink-0">
              <Download className="w-4 h-4 text-[var(--zahed-gold)]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-editorial text-base sm:text-lg font-bold leading-snug break-words">
                {isAr ? 'التحميل أوفلاين' : 'Offline Downloads'}
              </h2>
              <p className="text-[11px] text-[var(--zahed-ivory)]/80 leading-snug break-words">
                {isAr
                  ? 'اختر النطاق والرسم والتفسير والصوت بسهولة'
                  : 'Choose range, script, Tafsir & reciter'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (downloading) abortRef.current?.abort();
              onClose();
            }}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Simple, Calm 4-Dropdown Configuration Body */}
        <div ref={bodyScrollRef} className="flex-1 overflow-y-auto zahed-scroll-contain p-4 sm:p-5 space-y-4">
          {/* Device Offline Status Strip */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="inline-flex items-center gap-2 text-[var(--text-primary)] font-semibold min-w-0">
              <WifiOff className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span className="tabular-nums break-words">
                {isAr
                  ? `المحفوظ: ${stats.surahs.length} سورة · ${stats.audioCount} مقطع`
                  : `Saved: ${stats.surahs.length} Surahs · ${stats.audioCount} clips`}
              </span>
            </div>
            {(stats.surahs.length > 0 || stats.audioCount > 0) && !downloading && (
              <button
                type="button"
                onClick={handleClearAll}
                className="text-[11px] text-[var(--text-muted)] hover:text-[var(--status-alert)] inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'تفريغ' : 'Clear'}</span>
              </button>
            )}
          </div>

          {/* 1. From Surah -> To Surah Dropdowns + Quiet Small Quick-Pick Icons */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[var(--text-primary)] block">
                  {isAr ? 'من سورة' : 'From Surah'}
                </label>
                <select
                  value={fromSurah}
                  disabled={downloading}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setFromSurah(val);
                    if (toSurah < val) setToSurah(val);
                    setProgress(null);
                  }}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]"
                >
                  {QURAN_SURAHS.map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.number}. {isAr ? s.nameAr : s.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[var(--text-primary)] block">
                  {isAr ? 'إلى سورة' : 'To Surah'}
                </label>
                <select
                  value={toSurah}
                  disabled={downloading}
                  onChange={(e) => {
                    setToSurah(Number(e.target.value));
                    setProgress(null);
                  }}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]"
                >
                  {QURAN_SURAHS.filter((s) => s.number >= fromSurah).map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.number}. {isAr ? s.nameAr : s.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Small Quiet Shortcut Buttons Directly Underneath */}
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <button
                type="button"
                disabled={downloading}
                onClick={() => {
                  setFromSurah(1);
                  setToSurah(114);
                  setProgress(null);
                }}
                className={`h-8 px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  isFullSelected
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'المصحف كاملاً' : 'Full Quran'}</span>
              </button>

              <button
                type="button"
                disabled={downloading}
                onClick={() => {
                  setFromSurah(78);
                  setToSurah(114);
                  setProgress(null);
                }}
                className={`h-8 px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  isJuzAmmaSelected
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'جزء عمّ' : 'Juz Amma'}</span>
              </button>

              <button
                type="button"
                disabled={downloading}
                onClick={() => {
                  setFromSurah(initialSurah);
                  setToSurah(initialSurah);
                  setProgress(null);
                }}
                className={`h-8 px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  isCurrentSelected
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                <ScrollText className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isAr ? `سورة ${currentSurahMeta.nameAr}` : currentSurahMeta.nameEn}
                </span>
              </button>
            </div>
          </div>

          {/* 2. Quran Script Style Dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[var(--text-primary)] block">
              {isAr ? 'نوع الرسم القرآني وشكل الخط' : 'Quran Script Style'}
            </label>
            <select
              value={scriptId}
              disabled={downloading}
              onChange={(e) => {
                const next = e.target.value as QuranScriptId;
                setScriptId(next);
                saveQuranScriptPref(next);
                setProgress(null);
                window.dispatchEvent(new CustomEvent('zahed-quran-offline-updated'));
              }}
              className="w-full h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]"
            >
              {QURAN_SCRIPT_OPTIONS.map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {isAr ? `${sc.nameAr} — ${sc.descAr}` : `${sc.nameEn} — ${sc.descEn}`}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Tafsir Book Dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[var(--text-primary)] block">
              {isAr ? 'التفسير أوفلاين' : 'Offline Tafsir'}
            </label>
            <select
              value={tafsirId}
              disabled={downloading}
              onChange={(e) => {
                setTafsirId(e.target.value as OfflineTafsirChoice);
                setProgress(null);
              }}
              className="w-full h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]"
            >
              {TAFSIR_CHOICES.map((t) => (
                <option key={t.id} value={t.id}>
                  {isAr ? t.ar : t.en}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Reciter Audio Dropdown (None or Any Verified 64kbps Reciter) */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
              <Headphones className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>{isAr ? 'صوت القارئ أوفلاين (حجم خفيف)' : 'Offline Reciter Audio (Lightweight)'}</span>
            </label>
            <select
              value={audioReciterChoice}
              disabled={downloading}
              onChange={(e) => {
                setAudioReciterChoice(e.target.value);
                setProgress(null);
              }}
              className="w-full h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]"
            >
              <option value="none">
                {isAr
                  ? 'بدون صوت (نص المصحف والتفسير فقط — أخف حجم)'
                  : 'No Audio (Script & Tafsir only — Lightest)'}
              </option>
              {OFFLINE_RECITERS.map((r) => (
                <option key={r.id} value={r.id}>
                  {isAr ? r.nameAr : r.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Live Download Progress Panel */}
          {progress && (
            <div
              className={`rounded-2xl border p-3.5 space-y-2 ${
                progress.done
                  ? 'border-emerald-500/45 bg-emerald-500/10'
                  : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  {progress.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : downloading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-secondary)] shrink-0" />
                  ) : null}
                  <span className="break-words leading-snug">
                    {isAr ? progress.stageLabelAr : progress.stageLabelEn}
                  </span>
                </span>
                <span className="tabular-nums shrink-0 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {progress.percent}%
                </span>
              </div>

              <div className="h-2 rounded-full bg-[var(--border-hairline)] overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    progress.done ? 'bg-emerald-600' : 'bg-[var(--zahed-gold)]'
                  }`}
                  style={{ width: `${progress.percent}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] tabular-nums">
                <span>
                  {isAr
                    ? `تم الحفظ: ${formatCompactBytes(progress.bytesDownloaded, true)}`
                    : `Saved: ${formatCompactBytes(progress.bytesDownloaded, false)}`}
                </span>
                <span>
                  {progress.completedUnits} / {progress.totalUnits}
                </span>
              </div>

              {progress.done && onOpenQuran && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuran();
                  }}
                  className="w-full h-10 mt-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isAr ? 'افتح المصحف الآن أوفلاين' : 'Open Offline Mushaf Now'}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Clean Bottom Footer: Real Saved Audio Bucket Counter + Verify + Live Size + Download Button */}
        <footer className="px-4 sm:px-5 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2.5 shrink-0">
          {/* Real counter directly from caches ('zahed-quran-audio-v1') + Verify Saved button */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] sm:text-xs">
            <div className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] min-w-0">
              <Headphones className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span className="break-words leading-snug">
                {isAr ? 'الصوت المحفوظ فعلياً: ' : 'Saved audio files: '}
                <strong className="text-[var(--text-primary)] tabular-nums">
                  {audioBucket
                    ? isAr
                      ? `${audioBucket.fileCount.toLocaleString('ar-EG')} ملف (${formatCompactBytes(audioBucket.approxBytes, true)})`
                      : `${audioBucket.fileCount.toLocaleString('en-US')} files (${formatCompactBytes(audioBucket.approxBytes, false)})`
                    : isAr
                      ? 'جارٍ الفحص'
                      : 'Checking'}
                </strong>
              </span>
            </div>
            <button
              type="button"
              disabled={verifyingSaved || downloading}
              onClick={() => void handleVerifySavedAudio()}
              className="h-7 px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 hover:opacity-90 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <RefreshCw className={`w-3 h-3 ${verifyingSaved ? 'animate-spin' : ''}`} />
              <span>{isAr ? 'تحقق من المحفوظ' : 'Verify Saved'}</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <HardDrive className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>
                {isAr ? 'الحجم: ' : 'Size: '}
                <strong className="text-[var(--text-primary)] tabular-nums">
                  {formatCompactBytes(estimatedBytes, isAr)}
                </strong>
              </span>
            </div>

            {downloading ? (
              <button
                type="button"
                onClick={handleCancelDownload}
                className="h-11 px-4 rounded-xl border border-[var(--status-alert)] text-[var(--status-alert)] text-xs sm:text-sm font-bold cursor-pointer shrink-0"
              >
                {isAr ? 'إيقاف' : 'Stop'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStartDownload}
                className="h-11 px-5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 hover:opacity-95 cursor-pointer shadow-xs shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تحميل أوفلاين' : 'Download Offline'}</span>
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
};
