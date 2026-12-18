import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookCheck,
  CheckCircle2,
  Download,
  EyeOff,
  Flame,
  Minus,
  Play,
  Plus,
  Repeat,
  RotateCcw,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { SURAHS, toArabicIndicDigits } from '../data/quranFallback';
import {
  AudioLoopRange,
  HifzMaskMode,
  KhatmahState,
  MushafTheme,
} from '../types/mushaf';

interface HifzKhatmahModalProps {
  open: boolean;
  initialTab?: 'hifz' | 'khatmah';
  onClose: () => void;
  theme: MushafTheme;
  currentPage: number;
  currentSurahId: number;
  hifzMode: HifzMaskMode;
  onChangeHifzMode: (mode: HifzMaskMode) => void;
  ayahRepeatCount?: number;
  onChangeAyahRepeatCount?: (count: number) => void;
  echoPauseEnabled?: boolean;
  onToggleEchoPause?: (enabled: boolean) => void;
  echoPauseMode?: 'natural' | 'custom';
  onChangeEchoPauseMode?: (mode: 'natural' | 'custom') => void;
  echoExtraSec?: number;
  onChangeEchoExtraSec?: (sec: number) => void;
  echoCustomSec?: number;
  onChangeEchoCustomSec?: (sec: number) => void;
  activeReciterName?: string;
  onOpenReciters?: () => void;
  audioLoop: AudioLoopRange | null;
  onStartAudioLoop: (loop: AudioLoopRange | null) => void;
  khatmah: KhatmahState;
  onMarkCurrentPageRead: () => void;
  onChangeDailyGoal: (pages: number) => void;
  onResetKhatmah: () => void;
  onResumePage: (page: number) => void;
  onExportBackup: () => void;
  onImportBackup: (
    file: File,
  ) => Promise<{ ok: boolean; message: string }>;
  onOpenGroupKhatmah?: () => void;
}

export const HifzKhatmahModal: React.FC<HifzKhatmahModalProps> = ({
  open,
  initialTab = 'hifz',
  onClose,
  theme,
  currentPage,
  currentSurahId,
  hifzMode,
  onChangeHifzMode,
  ayahRepeatCount = 1,
  onChangeAyahRepeatCount,
  echoPauseEnabled = false,
  onToggleEchoPause,
  echoPauseMode = 'natural',
  onChangeEchoPauseMode,
  echoExtraSec = 0,
  onChangeEchoExtraSec,
  echoCustomSec = 5,
  onChangeEchoCustomSec,
  activeReciterName,
  onOpenReciters,
  audioLoop,
  onStartAudioLoop,
  khatmah,
  onMarkCurrentPageRead,
  onChangeDailyGoal,
  onResetKhatmah,
  onResumePage,
  onExportBackup,
  onImportBackup,
  onOpenGroupKhatmah,
}) => {
  const [tab, setTab] = useState<'hifz' | 'khatmah'>(initialTab);
  const [loopSurahId, setLoopSurahId] = useState<number>(currentSurahId);
  const [fromAyah, setFromAyah] = useState<number>(1);
  const [toAyah, setToAyah] = useState<number>(5);
  const [repeatCount, setRepeatCount] = useState<number>(3);
  const [backupNotice, setBackupNotice] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setLoopSurahId(currentSurahId);
    }
  }, [open, initialTab, currentSurahId]);

  const selectedSurah = useMemo(
    () => SURAHS.find((s) => s.id === loopSurahId) || SURAHS[0],
    [loopSurahId],
  );

  if (!open) return null;

  const progressPercent = Math.min(
    100,
    Math.round((khatmah.pagesRead.length / 604) * 100),
  );
  const dailyPercent = Math.min(
    100,
    Math.round(
      (khatmah.pagesReadToday / Math.max(1, khatmah.dailyGoalPages)) * 100,
    ),
  );
  const isCurrentPageMarked = khatmah.pagesRead.includes(currentPage);

  const handleApplyLoop = () => {
    const safeFrom = Math.max(1, Math.min(selectedSurah.versesCount, fromAyah));
    const safeTo = Math.max(
      safeFrom,
      Math.min(selectedSurah.versesCount, toAyah),
    );
    onStartAudioLoop({
      fromVerseKey: `${selectedSurah.id}:${safeFrom}`,
      toVerseKey: `${selectedSurah.id}:${safeTo}`,
      repeatCount,
      ayahRepeatCount,
      echoPauseEnabled,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[86dvh] flex flex-col rounded-2xl border-2 shadow-2xl overflow-hidden"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.goldAccent,
          color: theme.uiText,
        }}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0"
          style={{ borderColor: theme.surfaceBorder, backgroundColor: theme.pageBg }}
        >
          <h2 className="text-sm sm:text-base font-bold" style={{ color: theme.accent }}>
            التحفيظ والورد اليومي
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer"
            style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2-Tab Switcher */}
        <div
          className="px-4 py-2 border-b grid grid-cols-2 gap-2 shrink-0"
          style={{ borderColor: theme.surfaceBorder, backgroundColor: theme.pageBg }}
        >
          <button
            type="button"
            onClick={() => setTab('hifz')}
            className="py-1.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer border"
            style={{
              backgroundColor: tab === 'hifz' ? theme.accent : theme.surfaceBg,
              color: tab === 'hifz' ? theme.pageBg : theme.uiText,
              borderColor: tab === 'hifz' ? theme.accent : theme.surfaceBorder,
            }}
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>وضع التحفيظ والتكرار</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('khatmah')}
            className="py-1.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer border"
            style={{
              backgroundColor: tab === 'khatmah' ? theme.accent : theme.surfaceBg,
              color: tab === 'khatmah' ? theme.pageBg : theme.uiText,
              borderColor: tab === 'khatmah' ? theme.accent : theme.surfaceBorder,
            }}
          >
            <Award className="w-3.5 h-3.5" />
            <span>الختمة والورد اليومي</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {tab === 'hifz' ? (
            <>
              {/* Active Memorization Reciter Banner (defaults to Al-Husary Al-Muallim) */}
              {activeReciterName && (
                <section
                  className="p-3 rounded-xl border flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: theme.pageBg,
                    borderColor: theme.goldAccent,
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold" style={{ color: theme.mutedText }}>
                      قارئ التحفيظ الحالي (تلقائي للمصحف المعلم)
                    </div>
                    <div className="text-xs font-bold truncate mt-0.5" style={{ color: theme.accent }}>
                      {activeReciterName}
                    </div>
                  </div>
                  {onOpenReciters && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenReciters();
                      }}
                      className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold shrink-0 cursor-pointer"
                      style={{
                        backgroundColor: theme.surfaceBg,
                        borderColor: theme.surfaceBorder,
                        color: theme.accent,
                      }}
                    >
                      تغيير القارئ
                    </button>
                  )}
                </section>
              )}

              {/* Per-Ayah Repeat & Echo Pause Section */}
              <section
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold flex items-center gap-1.5"
                    style={{ color: theme.accent }}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>عدد تكرار كل آية (يُطبّق فوراً)</span>
                  </span>
                  <span className="text-[11px] font-bold tabular-nums" style={{ color: theme.goldAccent }}>
                    {ayahRepeatCount === 0 ? 'مفتوح ∞' : `${toArabicIndicDigits(ayahRepeatCount)}×`}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {[
                    { val: 1, label: '1x' },
                    { val: 2, label: '2x' },
                    { val: 3, label: '3x' },
                    { val: 4, label: '4x' },
                    { val: 5, label: '5x' },
                    { val: 7, label: '7x' },
                    { val: 0, label: '∞' },
                  ].map((opt) => {
                    const active = ayahRepeatCount === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => onChangeAyahRepeatCount?.(opt.val)}
                        className="py-2 rounded-lg border text-xs font-bold tabular-nums cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active ? theme.accent : theme.surfaceBg,
                          color: active ? theme.pageBg : theme.uiText,
                          borderColor: active ? theme.accent : theme.surfaceBorder,
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={echoPauseEnabled}
                    onChange={(e) => onToggleEchoPause?.(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-emerald-700 cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-relaxed" style={{ color: theme.uiText }}>
                    <strong className="block" style={{ color: theme.accent }}>
                      الفاصل الزمني للترديد خلف القارئ
                    </strong>
                    <span style={{ color: theme.mutedText }}>
                      بعد كل آية يتوقف الصوت لترددها بصوتك قبل التكرار أو الانتقال للآية التالية.
                    </span>
                  </span>
                </label>

                {echoPauseEnabled && (
                  <div
                    className="mt-2 p-2.5 rounded-xl border space-y-2.5"
                    style={{
                      backgroundColor: theme.surfaceBg,
                      borderColor: theme.surfaceBorder,
                    }}
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => onChangeEchoPauseMode?.('natural')}
                        className="py-1.5 px-2 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors"
                        style={{
                          backgroundColor:
                            echoPauseMode === 'natural' ? theme.accent : theme.pageBg,
                          color:
                            echoPauseMode === 'natural' ? theme.pageBg : theme.uiText,
                          borderColor:
                            echoPauseMode === 'natural'
                              ? theme.accent
                              : theme.surfaceBorder,
                        }}
                      >
                        فاصل طبيعي (زمن الآية)
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeEchoPauseMode?.('custom')}
                        className="py-1.5 px-2 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors"
                        style={{
                          backgroundColor:
                            echoPauseMode === 'custom' ? theme.accent : theme.pageBg,
                          color:
                            echoPauseMode === 'custom' ? theme.pageBg : theme.uiText,
                          borderColor:
                            echoPauseMode === 'custom'
                              ? theme.accent
                              : theme.surfaceBorder,
                        }}
                      >
                        مدة ثابتة بالثواني
                      </button>
                    </div>

                    {echoPauseMode === 'natural' ? (
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[11px] font-semibold" style={{ color: theme.uiText }}>
                          تعديل ثوانٍ إضافية:
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeEchoExtraSec?.(Math.max(-3, echoExtraSec - 1))
                            }
                            aria-label="إنقاص ثانية"
                            className="w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer active:scale-95"
                            style={{
                              backgroundColor: theme.pageBg,
                              borderColor: theme.surfaceBorder,
                              color: theme.accent,
                            }}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span
                            className="min-w-[74px] text-center text-xs font-bold tabular-nums"
                            style={{ color: theme.accent }}
                          >
                            {echoExtraSec === 0
                              ? 'طبيعي (٠ ث)'
                              : echoExtraSec > 0
                                ? `+${toArabicIndicDigits(echoExtraSec)} ث`
                                : `-${toArabicIndicDigits(Math.abs(echoExtraSec))} ث`}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeEchoExtraSec?.(Math.min(15, echoExtraSec + 1))
                            }
                            aria-label="زيادة ثانية"
                            className="w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer active:scale-95"
                            style={{
                              backgroundColor: theme.pageBg,
                              borderColor: theme.surfaceBorder,
                              color: theme.accent,
                            }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[11px] font-semibold" style={{ color: theme.uiText }}>
                          مدة التوقف بعد كل آية:
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeEchoCustomSec?.(Math.max(2, echoCustomSec - 1))
                            }
                            aria-label="إنقاص ثانية"
                            className="w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer active:scale-95"
                            style={{
                              backgroundColor: theme.pageBg,
                              borderColor: theme.surfaceBorder,
                              color: theme.accent,
                            }}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span
                            className="min-w-[74px] text-center text-xs font-bold tabular-nums"
                            style={{ color: theme.accent }}
                          >
                            {toArabicIndicDigits(echoCustomSec)} ثوانٍ
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeEchoCustomSec?.(Math.min(30, echoCustomSec + 1))
                            }
                            aria-label="زيادة ثانية"
                            className="w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer active:scale-95"
                            style={{
                              backgroundColor: theme.pageBg,
                              borderColor: theme.surfaceBorder,
                              color: theme.accent,
                            }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* Word Masking Section */}
              <section
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <div className="text-xs font-bold" style={{ color: theme.accent }}>
                  اختبار الحفظ (إخفاء الكلمات للتسميع)
                </div>
                <p className="text-[11px]" style={{ color: theme.mutedText }}>
                  اضغط على أي آية مخفية داخل المصحف لإظهارها ومراجعة حفظك.
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'off', label: 'عرض كامل' },
                      { id: 'hide-ending', label: 'إخفاء الأواخر' },
                      { id: 'hide-all', label: 'إخفاء كلي' },
                    ] as { id: HifzMaskMode; label: string }[]
                  ).map((item) => {
                    const active = hifzMode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onChangeHifzMode(item.id)}
                        className="py-2 px-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active ? theme.accent : theme.surfaceBg,
                          color: active ? theme.pageBg : theme.uiText,
                          borderColor: active
                            ? theme.accent
                            : theme.surfaceBorder,
                        }}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Audio Loop Range Section */}
              <section
                className="p-3.5 rounded-xl border space-y-3"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold flex items-center gap-1.5"
                    style={{ color: theme.accent }}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>تكرار مقطع للحفظ الصوتي</span>
                  </span>
                  {audioLoop && (
                    <button
                      type="button"
                      onClick={() => onStartAudioLoop(null)}
                      className="text-[11px] font-bold underline cursor-pointer"
                      style={{ color: theme.secondaryAccent }}
                    >
                      إيقاف التكرار
                    </button>
                  )}
                </div>

                <div className="space-y-2 text-xs">
                  <label className="block">
                    <span className="block mb-1 font-semibold">السورة</span>
                    <select
                      value={loopSurahId}
                      onChange={(e) => {
                        const id = Number(e.target.value);
                        const s = SURAHS.find((x) => x.id === id);
                        setLoopSurahId(id);
                        setFromAyah(1);
                        setToAyah(Math.min(5, s?.versesCount || 5));
                      }}
                      className="w-full px-3 py-2 rounded-xl border font-bold"
                      style={{
                        backgroundColor: theme.surfaceBg,
                        borderColor: theme.surfaceBorder,
                        color: theme.uiText,
                      }}
                    >
                      {SURAHS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {toArabicIndicDigits(s.id)}. سورة {s.nameArabic} (
                          {toArabicIndicDigits(s.versesCount)} آية)
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <label>
                      <span className="block mb-1 font-semibold">من آية</span>
                      <input
                        type="number"
                        min={1}
                        max={selectedSurah.versesCount}
                        value={fromAyah}
                        onChange={(e) => setFromAyah(Number(e.target.value) || 1)}
                        className="w-full px-3 py-1.5 rounded-xl border text-center tabular-nums font-bold"
                        style={{
                          backgroundColor: theme.surfaceBg,
                          borderColor: theme.surfaceBorder,
                          color: theme.uiText,
                        }}
                      />
                    </label>
                    <label>
                      <span className="block mb-1 font-semibold">إلى آية</span>
                      <input
                        type="number"
                        min={fromAyah}
                        max={selectedSurah.versesCount}
                        value={toAyah}
                        onChange={(e) => setToAyah(Number(e.target.value) || fromAyah)}
                        className="w-full px-3 py-1.5 rounded-xl border text-center tabular-nums font-bold"
                        style={{
                          backgroundColor: theme.surfaceBg,
                          borderColor: theme.surfaceBorder,
                          color: theme.uiText,
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <span className="block mb-1 font-semibold">عدد مرات تكرار المقطع كاملاً</span>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[
                        { val: 1, label: '١×' },
                        { val: 2, label: '٢×' },
                        { val: 3, label: '٣×' },
                        { val: 5, label: '٥×' },
                        { val: 0, label: 'مفتوح ∞' },
                      ].map((opt) => {
                        const active = repeatCount === opt.val;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setRepeatCount(opt.val)}
                            className="py-1.5 rounded-lg border text-xs font-bold cursor-pointer"
                            style={{
                              backgroundColor: active
                                ? theme.accent
                                : theme.surfaceBg,
                              color: active ? theme.pageBg : theme.uiText,
                              borderColor: active
                                ? theme.accent
                                : theme.surfaceBorder,
                            }}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleApplyLoop}
                  className="w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  style={{ backgroundColor: theme.accent, color: theme.pageBg }}
                >
                  <Play className="w-4 h-4" />
                  <span>بدء التلاوة المكررة للمقطع</span>
                </button>
              </section>
            </>
          ) : (
            <>
              {/* Overall Khatmah Progress */}
              <section
                className="p-3.5 rounded-xl border space-y-3"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold" style={{ color: theme.accent }}>
                    تقدم الختمة الكلي
                  </span>
                  <span className="text-xs font-bold tabular-nums" style={{ color: theme.goldAccent }}>
                    {toArabicIndicDigits(khatmah.pagesRead.length)} / ٦٠٤ صفحة ({toArabicIndicDigits(progressPercent)}٪)
                  </span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: theme.surfaceBorder }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: theme.accent,
                    }}
                  />
                </div>

                {/* Daily Wird Progress */}
                <div
                  className="pt-2 border-t space-y-2"
                  style={{ borderColor: theme.surfaceBorder }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" style={{ color: theme.goldAccent }} />
                      <span>ورد اليوم</span>
                    </span>
                    <span className="tabular-nums font-bold">
                      {toArabicIndicDigits(khatmah.pagesReadToday)} /{' '}
                      {toArabicIndicDigits(khatmah.dailyGoalPages)} صفحة
                      {khatmah.streakDays > 0 &&
                        ` · ${toArabicIndicDigits(khatmah.streakDays)} يوم متواصل`}
                    </span>
                  </div>
                  <div
                    className="w-full h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: theme.surfaceBorder }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${dailyPercent}%`,
                        backgroundColor: theme.goldAccent,
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onMarkCurrentPageRead}
                    disabled={isCurrentPageMarked}
                    className="flex-1 py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    style={{ backgroundColor: theme.accent, color: theme.pageBg }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {isCurrentPageMarked
                        ? `صفحة ${toArabicIndicDigits(currentPage)} مسجّلة`
                        : `تسجيل قراءة صفحة ${toArabicIndicDigits(currentPage)}`}
                    </span>
                  </button>

                  {khatmah.lastPage > 1 && khatmah.lastPage !== currentPage && (
                    <button
                      type="button"
                      onClick={() => {
                        onResumePage(khatmah.lastPage);
                        onClose();
                      }}
                      className="py-2 px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: theme.surfaceBg,
                        borderColor: theme.goldAccent,
                        color: theme.accent,
                      }}
                    >
                      <BookCheck className="w-3.5 h-3.5" />
                      <span>متابعة ص {toArabicIndicDigits(khatmah.lastPage)}</span>
                    </button>
                  )}
                </div>
              </section>

              {/* Daily Goal Selector & Reset */}
              <section
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <div className="text-xs font-bold" style={{ color: theme.accent }}>
                  هدف الورد اليومي
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { pages: 4, label: '٤ ص' },
                    { pages: 10, label: '١٠ ص' },
                    { pages: 20, label: 'جزء (٢٠)' },
                    { pages: 40, label: 'جزآن (٤٠)' },
                  ].map((g) => {
                    const active = khatmah.dailyGoalPages === g.pages;
                    return (
                      <button
                        key={g.pages}
                        type="button"
                        onClick={() => onChangeDailyGoal(g.pages)}
                        className="py-1.5 rounded-xl border text-[11px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: active ? theme.accent : theme.surfaceBg,
                          color: active ? theme.pageBg : theme.uiText,
                          borderColor: active ? theme.accent : theme.surfaceBorder,
                        }}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onResetKhatmah}
                  className="w-full py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                  style={{
                    borderColor: theme.surfaceBorder,
                    color: theme.mutedText,
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>بدء خَتْمة جديدة (تصفير العداد)</span>
                </button>
              </section>

              {onOpenGroupKhatmah && (
                <section
                  className="p-3.5 rounded-xl border flex items-center justify-between gap-3"
                  style={{
                    backgroundColor: theme.pageBg,
                    borderColor: theme.goldAccent,
                  }}
                >
                  <div className="min-w-0">
                    <div
                      className="text-xs font-bold flex items-center gap-1.5"
                      style={{ color: theme.accent }}
                    >
                      <Users className="w-3.5 h-3.5 shrink-0" />
                      <span>الختمة الجماعية مع الأهل والأصدقاء</span>
                    </div>
                    <p className="text-[11px] mt-0.5" style={{ color: theme.mutedText }}>
                      أنشئ ختمة مشتركة ووزّع الأجزاء لمتابعة الإنجاز معاً.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenGroupKhatmah();
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer"
                    style={{ backgroundColor: theme.accent, color: theme.pageBg }}
                  >
                    افتح الختمة الجماعية
                  </button>
                </section>
              )}

              {/* JSON Backup & Restore (Khatmah + Bookmarks + Settings) */}
              <section
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                <div className="text-xs font-bold" style={{ color: theme.accent }}>
                  حفظ واستعادة بياناتك (نسخة احتياطية)
                </div>
                <p className="text-[11px]" style={{ color: theme.mutedText }}>
                  احفظ تقدم الختمة والعلامات المرجعية وإعداداتك في ملف لاسترجاعها
                  في أي وقت أو جهاز آخر.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onExportBackup();
                      setBackupNotice({
                        ok: true,
                        message: 'تم تنزيل ملف النسخة الاحتياطية بنجاح.',
                      });
                    }}
                    className="py-2 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: theme.surfaceBg,
                      borderColor: theme.goldAccent,
                      color: theme.accent,
                    }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>تصدير ملف</span>
                  </button>
                  <label
                    className="py-2 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: theme.surfaceBg,
                      borderColor: theme.surfaceBorder,
                      color: theme.uiText,
                    }}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>استعادة من ملف</span>
                    <input
                      type="file"
                      accept=".json,application/json"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        const result = await onImportBackup(file);
                        setBackupNotice(result);
                      }}
                    />
                  </label>
                </div>
                {backupNotice && (
                  <div
                    className="text-[11px] font-bold px-2.5 py-1.5 rounded-lg border"
                    style={{
                      borderColor: backupNotice.ok
                        ? theme.accent
                        : '#DC2626',
                      color: backupNotice.ok ? theme.accent : '#DC2626',
                      backgroundColor: theme.surfaceBg,
                    }}
                  >
                    {backupNotice.message}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
