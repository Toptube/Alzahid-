import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  GraduationCap,
  Mic,
  Minus,
  Play,
  Plus,
  Repeat,
  RotateCcw,
  Volume2,
  X,
} from 'lucide-react';
import { useMushafI18n } from '../data/mushafI18n';
import { getHifzKhatmahCopy } from '../data/hifzKhatmahI18n';
import { SURAHS, toArabicIndicDigits } from '../data/quranFallback';
import { AudioLoopRange, HifzMaskMode, MushafTheme } from '../types/mushaf';

export interface HifzModalProps {
  open: boolean;
  initialSubTab?: 'repeat' | 'live';
  onClose: () => void;
  theme: MushafTheme;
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
}

export const HifzModal: React.FC<HifzModalProps> = ({
  open,
  initialSubTab = 'repeat',
  onClose,
  theme,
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
}) => {
  const { locale, dir } = useMushafI18n();
  const isRtl = dir === 'rtl';
  const c = useMemo(() => getHifzKhatmahCopy(locale), [locale]);
  const formatNum = (n: number) => (locale === 'ar' ? toArabicIndicDigits(n) : String(n));

  const [subTab, setSubTab] = useState<'repeat' | 'live'>(
    hifzMode === 'live-recite' ? 'live' : initialSubTab
  );
  const [loopSurahId, setLoopSurahId] = useState<number>(currentSurahId);
  const [fromAyah, setFromAyah] = useState<number>(1);
  const [toAyah, setToAyah] = useState<number>(5);
  const [repeatCount, setRepeatCount] = useState<number>(3);

  useEffect(() => {
    if (open) {
      setSubTab(hifzMode === 'live-recite' ? 'live' : initialSubTab);
      setLoopSurahId(currentSurahId);
    }
  }, [open, initialSubTab, currentSurahId, hifzMode]);

  const selectedSurah = useMemo(
    () => SURAHS.find((s) => s.id === loopSurahId) || SURAHS[0],
    [loopSurahId]
  );

  if (!open) return null;

  const isLiveActive = hifzMode === 'live-recite';

  const handleApplyLoop = () => {
    const safeFrom = Math.max(1, Math.min(selectedSurah.versesCount, fromAyah));
    const safeTo = Math.max(safeFrom, Math.min(selectedSurah.versesCount, toAyah));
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
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[88dvh] flex flex-col rounded-2xl border-2 shadow-2xl overflow-hidden"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.goldAccent,
          color: theme.uiText,
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3.5 border-b"
          style={{ borderColor: theme.surfaceBorder }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: `${theme.accent}1a`,
                color: theme.accent,
              }}
            >
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold leading-tight truncate">{c.hifzTitle}</h2>
              <p className="text-[11px] opacity-70 truncate mt-0.5">{c.hifzSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={c.close}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Two Clean Top Tabs: Traditional Repetition vs Live Blank-Page Recitation */}
        <div
          className="grid grid-cols-2 gap-1.5 p-2 border-b"
          style={{
            borderColor: theme.surfaceBorder,
            backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.025)',
          }}
        >
          <button
            type="button"
            onClick={() => setSubTab('repeat')}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition"
            style={{
              backgroundColor: subTab === 'repeat' ? theme.accent : 'transparent',
              color: subTab === 'repeat' ? '#fff' : theme.uiText,
            }}
          >
            <Repeat className="w-4 h-4 shrink-0" />
            <span className="truncate">{c.tabRepeat}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('live')}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition"
            style={{
              backgroundColor: subTab === 'live' ? theme.accent : 'transparent',
              color: subTab === 'live' ? '#fff' : theme.uiText,
            }}
          >
            <Mic className="w-4 h-4 shrink-0" />
            <span className="truncate">{c.tabLiveRecite}</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {subTab === 'repeat' ? (
            <>
              {/* Active Reciter Banner */}
              <div
                className="flex items-center justify-between gap-2 p-3 rounded-xl border"
                style={{
                  borderColor: theme.surfaceBorder,
                  backgroundColor: theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Volume2 className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                  <div className="min-w-0">
                    <div className="text-[11px] opacity-65">{c.activeReciterLabel}</div>
                    <div className="text-xs sm:text-sm font-bold truncate">
                      {activeReciterName || (locale === 'ar' ? 'الحصري (المعلّم)' : 'Al-Husary (Teacher)')}
                    </div>
                  </div>
                </div>
                {onOpenReciters && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenReciters();
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold border transition hover:opacity-90 shrink-0"
                    style={{
                      borderColor: theme.goldAccent,
                      color: theme.accent,
                    }}
                  >
                    {c.changeReciter}
                  </button>
                )}
              </div>

              {/* Per-Ayah Repeat Count */}
              <div
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{ borderColor: theme.surfaceBorder }}
              >
                <div>
                  <h3 className="text-sm font-bold">{c.ayahRepeatTitle}</h3>
                  <p className="text-[11px] opacity-70 mt-0.5">{c.ayahRepeatDesc}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[1, 2, 3, 5, 7, 0].map((cnt) => {
                    const active = ayahRepeatCount === cnt;
                    const label =
                      cnt === 1
                        ? c.repeatOnce
                        : cnt === 0
                          ? c.repeatLoop
                          : `${formatNum(cnt)} ${c.timesSuffix}`;
                    return (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => onChangeAyahRepeatCount?.(cnt)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold border transition"
                        style={{
                          borderColor: active ? theme.accent : theme.surfaceBorder,
                          backgroundColor: active ? theme.accent : 'transparent',
                          color: active ? '#fff' : theme.uiText,
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Echo Pause After Reciter */}
              <div
                className="p-3.5 rounded-xl border space-y-3"
                style={{ borderColor: theme.surfaceBorder }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold">{c.echoPauseTitle}</h3>
                    <p className="text-[11px] opacity-70 mt-0.5">{c.echoPauseDesc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={echoPauseEnabled}
                    onClick={() => onToggleEchoPause?.(!echoPauseEnabled)}
                    className="w-11 h-6 rounded-full transition-colors relative shrink-0"
                    style={{
                      backgroundColor: echoPauseEnabled ? theme.accent : theme.surfaceBorder,
                    }}
                  >
                    <span
                      className="block w-5 h-5 rounded-full bg-white shadow transition-transform absolute top-0.5"
                      style={{
                        transform: echoPauseEnabled
                          ? isRtl
                            ? 'translateX(-22px)'
                            : 'translateX(22px)'
                          : isRtl
                            ? 'translateX(-2px)'
                            : 'translateX(2px)',
                      }}
                    />
                  </button>
                </div>

                {echoPauseEnabled && (
                  <div className="space-y-2.5 pt-2 border-t" style={{ borderColor: theme.surfaceBorder }}>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onChangeEchoPauseMode?.('natural')}
                        className="py-2 px-2.5 rounded-lg text-xs font-bold border transition"
                        style={{
                          borderColor: echoPauseMode === 'natural' ? theme.accent : theme.surfaceBorder,
                          backgroundColor: echoPauseMode === 'natural' ? `${theme.accent}1a` : 'transparent',
                          color: echoPauseMode === 'natural' ? theme.accent : theme.uiText,
                        }}
                      >
                        {c.echoNatural}
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeEchoPauseMode?.('custom')}
                        className="py-2 px-2.5 rounded-lg text-xs font-bold border transition"
                        style={{
                          borderColor: echoPauseMode === 'custom' ? theme.accent : theme.surfaceBorder,
                          backgroundColor: echoPauseMode === 'custom' ? `${theme.accent}1a` : 'transparent',
                          color: echoPauseMode === 'custom' ? theme.accent : theme.uiText,
                        }}
                      >
                        {c.echoFixed}
                      </button>
                    </div>

                    {echoPauseMode === 'natural' ? (
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="opacity-75">
                          + {formatNum(echoExtraSec)} {c.echoSecondsUnit}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onChangeEchoExtraSec?.(Math.max(0, echoExtraSec - 1))}
                            className="w-7 h-7 rounded-lg border flex items-center justify-center"
                            style={{ borderColor: theme.surfaceBorder }}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onChangeEchoExtraSec?.(Math.min(10, echoExtraSec + 1))}
                            className="w-7 h-7 rounded-lg border flex items-center justify-center"
                            style={{ borderColor: theme.surfaceBorder }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="opacity-75">
                          {formatNum(echoCustomSec)} {c.echoSecondsUnit}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onChangeEchoCustomSec?.(Math.max(2, echoCustomSec - 1))}
                            className="w-7 h-7 rounded-lg border flex items-center justify-center"
                            style={{ borderColor: theme.surfaceBorder }}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onChangeEchoCustomSec?.(Math.min(30, echoCustomSec + 1))}
                            className="w-7 h-7 rounded-lg border flex items-center justify-center"
                            style={{ borderColor: theme.surfaceBorder }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Verse Range Continuous Loop */}
              <div
                className="p-3.5 rounded-xl border space-y-3"
                style={{ borderColor: theme.surfaceBorder }}
              >
                <div>
                  <h3 className="text-sm font-bold">{c.rangeLoopTitle}</h3>
                  <p className="text-[11px] opacity-70 mt-0.5">{c.rangeLoopDesc}</p>
                </div>

                <select
                  value={loopSurahId}
                  onChange={(e) => {
                    const id = Number(e.target.value);
                    setLoopSurahId(id);
                    setFromAyah(1);
                    const s = SURAHS.find((x) => x.id === id);
                    setToAyah(Math.min(5, s?.versesCount || 5));
                  }}
                  className="w-full px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold bg-transparent"
                  style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
                >
                  {SURAHS.map((s) => (
                    <option
                      key={s.id}
                      value={s.id}
                      style={{ backgroundColor: theme.surfaceBg, color: theme.uiText }}
                    >
                      {formatNum(s.id)} — {locale === 'ar' ? s.nameArabic : `${s.nameSimple} (${s.nameArabic})`}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[11px] opacity-70 block mb-1">{c.rangeFromAyah}</label>
                    <input
                      type="number"
                      min={1}
                      max={selectedSurah.versesCount}
                      value={fromAyah}
                      onChange={(e) => setFromAyah(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-transparent"
                      style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] opacity-70 block mb-1">{c.rangeToAyah}</label>
                    <input
                      type="number"
                      min={fromAyah}
                      max={selectedSurah.versesCount}
                      value={toAyah}
                      onChange={(e) =>
                        setToAyah(Math.min(selectedSurah.versesCount, Math.max(fromAyah, Number(e.target.value) || fromAyah)))
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-transparent"
                      style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] opacity-70 block mb-1">{c.timesSuffix}</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={repeatCount}
                      onChange={(e) => setRepeatCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                      className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-transparent"
                      style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
                    />
                  </div>
                </div>

                {audioLoop && (
                  <div
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold"
                    style={{
                      backgroundColor: `${theme.accent}15`,
                      color: theme.accent,
                    }}
                  >
                    <span>
                      {c.rangeActiveBanner} ({audioLoop.fromVerseKey} → {audioLoop.toVerseKey})
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleApplyLoop}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white transition hover:opacity-95"
                    style={{ backgroundColor: theme.accent }}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{c.rangeStartBtn}</span>
                  </button>
                  {audioLoop && (
                    <button
                      type="button"
                      onClick={() => onStartAudioLoop(null)}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl text-xs font-bold border transition"
                      style={{ borderColor: '#dc2626', color: '#dc2626' }}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{c.rangeStopBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* Tab 2: Live Blank-Page Voice Recitation */
            <div className="space-y-4">
              <div
                className="p-4 rounded-2xl border-2 space-y-3"
                style={{
                  borderColor: isLiveActive ? '#15803d' : theme.goldAccent,
                  backgroundColor: theme.isDark
                    ? 'rgba(16,185,129,0.08)'
                    : 'rgba(16,185,129,0.05)',
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${theme.accent}1f`,
                      color: theme.accent,
                    }}
                  >
                    <Mic className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    {isLiveActive && (
                      <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{c.liveActiveBadge}</span>
                      </div>
                    )}
                    <h3 className="text-sm sm:text-base font-bold leading-snug">
                      {c.liveHeroTitle}
                    </h3>
                    <p className="text-xs opacity-80 leading-relaxed">{c.liveHeroDesc}</p>
                  </div>
                </div>

                {/* 3-Color Meaning Guide */}
                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t text-xs"
                  style={{ borderColor: theme.surfaceBorder }}
                >
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
                    <span>{c.legendGreen}</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                    <span>{c.legendYellow}</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-red-500/10 text-red-700 dark:text-red-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0" />
                    <span>{c.legendRed}</span>
                  </div>
                </div>

                <p className="text-[11px] opacity-75 leading-relaxed">{c.liveAutoStopNote}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onChangeHifzMode('live-recite');
                    onClose();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white shadow-md transition hover:opacity-95"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Mic className="w-4 h-4" />
                  <span>{isLiveActive ? c.liveReturnBtn : c.liveStartBtn}</span>
                </button>

                {isLiveActive && (
                  <button
                    type="button"
                    onClick={() => {
                      onChangeHifzMode('off');
                      onClose();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold border transition hover:bg-black/5"
                    style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
                  >
                    {c.liveExitBtn}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
