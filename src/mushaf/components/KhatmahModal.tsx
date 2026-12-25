import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookCheck,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Download,
  Flame,
  RotateCcw,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useMushafI18n } from '../data/mushafI18n';
import { getHifzKhatmahCopy } from '../data/hifzKhatmahI18n';
import { toArabicIndicDigits } from '../data/quranFallback';
import { KhatmahState, MushafTheme } from '../types/mushaf';

export type KhatmahSubTab = 'wird' | 'personal' | 'group';

export interface KhatmahModalProps {
  open: boolean;
  initialSubTab?: KhatmahSubTab;
  onClose: () => void;
  theme: MushafTheme;
  currentPage: number;
  khatmah: KhatmahState;
  onMarkCurrentPageRead: () => void;
  onChangeDailyGoal: (pages: number) => void;
  onResetKhatmah: () => void;
  onResumePage: (page: number) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<{ ok: boolean; message: string }>;
  onOpenGroupKhatmah?: () => void;
}

export const KhatmahModal: React.FC<KhatmahModalProps> = ({
  open,
  initialSubTab = 'wird',
  onClose,
  theme,
  currentPage,
  khatmah,
  onMarkCurrentPageRead,
  onChangeDailyGoal,
  onResetKhatmah,
  onResumePage,
  onExportBackup,
  onImportBackup,
  onOpenGroupKhatmah,
}) => {
  const { locale, dir } = useMushafI18n();
  const isRtl = dir === 'rtl';
  const c = useMemo(() => getHifzKhatmahCopy(locale), [locale]);
  const formatNum = (n: number) => (locale === 'ar' ? toArabicIndicDigits(n) : String(n));

  const [subTab, setSubTab] = useState<KhatmahSubTab>(initialSubTab);
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupNotice, setBackupNotice] = useState<{ ok: boolean; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setSubTab(initialSubTab);
      setConfirmReset(false);
      setBackupNotice(null);
    }
  }, [open, initialSubTab]);

  if (!open) return null;

  const totalRead = khatmah.pagesRead.length;
  const remaining = Math.max(0, 604 - totalRead);
  const progressPercent = Math.min(100, Math.round((totalRead / 604) * 100));
  const dailyGoal = Math.max(1, khatmah.dailyGoalPages);
  const dailyPercent = Math.min(100, Math.round((khatmah.pagesReadToday / dailyGoal) * 100));
  const daysLeft = Math.ceil(remaining / dailyGoal);
  const isCurrentPageMarked = khatmah.pagesRead.includes(currentPage);
  const lastReadPage =
    khatmah.pagesRead.length > 0 ? Math.max(...khatmah.pagesRead) : currentPage;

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
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold leading-tight truncate">{c.khatmahTitle}</h2>
              <p className="text-[11px] opacity-70 truncate mt-0.5">{c.khatmahSubtitle}</p>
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

        {/* Three Clean Top Tabs: Daily Wird | Personal Khatmah | Group Khatmah */}
        <div
          className="grid grid-cols-3 gap-1 p-1.5 sm:p-2 border-b"
          style={{
            borderColor: theme.surfaceBorder,
            backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.025)',
          }}
        >
          <button
            type="button"
            onClick={() => setSubTab('wird')}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1 rounded-xl text-[10px] sm:text-xs font-bold leading-tight text-center transition"
            style={{
              backgroundColor: subTab === 'wird' ? theme.accent : 'transparent',
              color: subTab === 'wird' ? '#fff' : theme.uiText,
            }}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">{c.dailyWird}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('personal')}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1 rounded-xl text-[10px] sm:text-xs font-bold leading-tight text-center transition"
            style={{
              backgroundColor: subTab === 'personal' ? theme.accent : 'transparent',
              color: subTab === 'personal' ? '#fff' : theme.uiText,
            }}
          >
            <BookCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">{c.tabPersonalKhatmah}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('group')}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1 rounded-xl text-[10px] sm:text-xs font-bold leading-tight text-center transition"
            style={{
              backgroundColor: subTab === 'group' ? theme.accent : 'transparent',
              color: subTab === 'group' ? '#fff' : theme.uiText,
            }}
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">{c.tabGroupKhatmah}</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {subTab === 'wird' ? (
            /* Tab 1: Daily Wird */
            <>
              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{
                  borderColor: theme.goldAccent,
                  backgroundColor: theme.isDark
                    ? 'rgba(212,175,55,0.07)'
                    : 'rgba(212,175,55,0.05)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <BookOpen className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                    <span className="text-sm font-bold truncate">{c.dailyWird}</span>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg border shrink-0"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span>
                      {formatNum(khatmah.streakDays)} {c.streakDays}
                    </span>
                  </span>
                </div>

                <div className="flex items-baseline justify-between text-xs font-bold">
                  <span className="opacity-80">
                    {formatNum(khatmah.pagesReadToday)} / {formatNum(dailyGoal)} {c.pagesPerDay}
                  </span>
                  <span className="text-sm" style={{ color: theme.accent }}>
                    {formatNum(dailyPercent)}%
                  </span>
                </div>

                <div
                  className="h-2.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: theme.surfaceBorder }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${dailyPercent}%`, backgroundColor: '#16a34a' }}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onMarkCurrentPageRead}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold text-white transition hover:opacity-95"
                    style={{
                      backgroundColor: isCurrentPageMarked ? '#15803d' : theme.accent,
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {isCurrentPageMarked ? c.currentPageAlreadyDone : c.markCurrentPageDone} (
                      {formatNum(currentPage)})
                    </span>
                  </button>

                  {lastReadPage !== currentPage && (
                    <button
                      type="button"
                      onClick={() => {
                        onResumePage(lastReadPage);
                        onClose();
                      }}
                      className="px-3 py-2.5 rounded-xl text-xs font-bold border transition hover:bg-black/5"
                      style={{ borderColor: theme.goldAccent, color: theme.accent }}
                    >
                      {c.resumeLastPage} ({formatNum(lastReadPage)})
                    </button>
                  )}
                </div>
              </div>

              {/* Daily Goal Selector */}
              <div
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{ borderColor: theme.surfaceBorder }}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{c.dailyGoalTitle}</span>
                  <span className="opacity-70">
                    {formatNum(daysLeft)} {c.daysLeft}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[2, 4, 10, 20, 30].map((goal) => {
                    const active = dailyGoal === goal;
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => onChangeDailyGoal(goal)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold border transition"
                        style={{
                          borderColor: active ? theme.accent : theme.surfaceBorder,
                          backgroundColor: active ? theme.accent : 'transparent',
                          color: active ? '#fff' : theme.uiText,
                        }}
                      >
                        {formatNum(goal)} {c.pagesPerDay}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : subTab === 'personal' ? (
            /* Tab 2: Personal Khatmah Plan */
            <>
              {/* Overall Progress Card */}
              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{
                  borderColor: theme.surfaceBorder,
                  backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                }}
              >
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>
                    {formatNum(totalRead)} / {formatNum(604)} {c.completedPages}
                  </span>
                  <span style={{ color: theme.accent }}>{formatNum(progressPercent)}%</span>
                </div>
                <div
                  className="h-2.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: theme.surfaceBorder }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${progressPercent}%`, backgroundColor: theme.accent }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div
                    className="p-2 rounded-xl border"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <div className="text-sm font-bold">{formatNum(remaining)}</div>
                    <div className="text-[10px] opacity-70">{c.remainingPages}</div>
                  </div>
                  <div
                    className="p-2 rounded-xl border"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <div className="text-sm font-bold">{formatNum(daysLeft)}</div>
                    <div className="text-[10px] opacity-70">{c.daysLeft}</div>
                  </div>
                  <div
                    className="p-2 rounded-xl border"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <div className="text-sm font-bold inline-flex items-center justify-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-amber-500" />
                      {formatNum(khatmah.streakDays)}
                    </div>
                    <div className="text-[10px] opacity-70">{c.streakDays}</div>
                  </div>
                </div>

                {lastReadPage !== currentPage && (
                  <button
                    type="button"
                    onClick={() => {
                      onResumePage(lastReadPage);
                      onClose();
                    }}
                    className="w-full px-3 py-2 rounded-xl text-xs font-bold border transition hover:bg-black/5"
                    style={{ borderColor: theme.goldAccent, color: theme.accent }}
                  >
                    {c.resumeLastPage} ({formatNum(lastReadPage)})
                  </button>
                )}
              </div>

              {/* Backup & Reset */}
              <div
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{ borderColor: theme.surfaceBorder }}
              >
                <div className="text-xs font-bold">{c.backupTitle}</div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onExportBackup();
                      setBackupNotice({ ok: true, message: c.backupSuccess });
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold border transition hover:bg-black/5"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{c.backupExport}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold border transition hover:bg-black/5"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{c.backupImport}</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const res = await onImportBackup(f);
                      setBackupNotice(res);
                      e.target.value = '';
                    }}
                  />
                </div>

                {backupNotice && (
                  <p
                    className="text-[11px] font-semibold"
                    style={{ color: backupNotice.ok ? '#15803d' : '#dc2626' }}
                  >
                    {backupNotice.message}
                  </p>
                )}

                <div
                  className="pt-2 border-t flex items-center justify-end"
                  style={{ borderColor: theme.surfaceBorder }}
                >
                  {confirmReset ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-red-600 font-semibold">
                        {c.resetConfirm}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onResetKhatmah();
                          setConfirmReset(false);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold"
                      >
                        ✓
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-2.5 py-1 rounded-lg border text-[11px] font-bold"
                        style={{ borderColor: theme.surfaceBorder }}
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold opacity-70 hover:opacity-100 hover:text-red-600 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{c.resetPlan}</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* Tab 3: Group Khatmah */
            <div className="space-y-4">
              <div
                className="p-4 rounded-2xl border-2 space-y-3"
                style={{
                  borderColor: theme.goldAccent,
                  backgroundColor: theme.isDark
                    ? 'rgba(212,175,55,0.08)'
                    : 'rgba(212,175,55,0.06)',
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${theme.accent}1a`,
                      color: theme.accent,
                    }}
                  >
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold leading-snug">
                      {c.groupHeroTitle}
                    </h3>
                    <p className="text-xs opacity-80 leading-relaxed">{c.groupHeroDesc}</p>
                  </div>
                </div>

                <ul
                  className="space-y-2 pt-2 border-t text-xs"
                  style={{ borderColor: theme.surfaceBorder }}
                >
                  {[c.groupBullet1, c.groupBullet2, c.groupBullet3].map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: theme.accent }}
                      />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {onOpenGroupKhatmah && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenGroupKhatmah();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white shadow-md transition hover:opacity-95"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Users className="w-4 h-4" />
                  <span>{c.groupOpenBtn}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
