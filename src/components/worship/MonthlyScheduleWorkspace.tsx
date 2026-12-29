import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Download, MapPin, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import {
  calculatePrayerTimesOffline,
  formatPrayerHour,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  type SavedPrayerLocation,
} from '../../lib/prayerTimesService';
import { HijriCalendarWorkspace } from '../adhkar/HijriCalendarWorkspace';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';

function toArabicDigits(input: string, isAr: boolean): string {
  if (!isAr) return input;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return input.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

/** Strips AM/PM / ص/م suffix for ultra-compact mobile cells while preserving full text on desktop */
function stripMeridiem(formatted: string): string {
  return formatted.replace(/\s*(ص|م|AM|PM)\s*$/i, '').trim();
}

/** Compact Arabic weekday label ("السبت" -> "سبت", "الخميس" -> "خميس") for narrow 360px screens */
function compactWeekday(label: string, isAr: boolean): string {
  if (!isAr) return label.slice(0, 3);
  return label.replace(/^ال/, '').replace(/^يوم\s+/, '');
}

interface MonthlyRow {
  dayIndex: number;
  date: Date;
  weekdayLabel: string;
  weekdayShort: string;
  hijriDay: string;
  isToday: boolean;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

export const MonthlyScheduleWorkspace: React.FC = () => {
  const { locale, theme } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [monthOffset, setMonthOffset] = useState(0);
  const [subView, setSubView] = useState<'table' | 'seasons'>('table');
  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const onLocChanged = () => setLoc(loadSavedPrayerLocation());
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    return () => window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
  }, []);

  const today = useMemo(() => new Date(), []);
  const anchorMonthDate = useMemo(() => {
    return new Date(today.getFullYear(), today.getMonth() + monthOffset, 1, 12, 0, 0);
  }, [today, monthOffset]);

  const ctxAnchor = useMemo(
    () => resolveActivePrayerContext(loc, anchorMonthDate),
    [loc, anchorMonthDate]
  );

  // Format Hijri month title + Gregorian subtitle for the selected month
  const { monthTitle, gregMonthLabel } = useMemo(() => {
    const safeLoc = isAr ? 'ar-EG' : locale;
    const midMonth = new Date(
      anchorMonthDate.getFullYear(),
      anchorMonthDate.getMonth(),
      15,
      12,
      0,
      0
    );
    let hijriMonth = '';
    let greg = '';
    try {
      hijriMonth = new Intl.DateTimeFormat(`${safeLoc}-u-ca-islamic-umalqura`, {
        month: 'long',
        year: 'numeric',
      }).format(midMonth);
    } catch {
      hijriMonth = '';
    }
    try {
      greg = new Intl.DateTimeFormat(safeLoc, {
        month: 'long',
        year: 'numeric',
      }).format(anchorMonthDate);
    } catch {
      greg = `${anchorMonthDate.getMonth() + 1}/${anchorMonthDate.getFullYear()}`;
    }
    return {
      monthTitle: hijriMonth ? `${ui.monthlyTitlePrefix} ${hijriMonth}` : greg,
      gregMonthLabel: greg,
    };
  }, [anchorMonthDate, isAr, locale, ui.monthlyTitlePrefix]);

  const rows: MonthlyRow[] = useMemo(() => {
    const year = anchorMonthDate.getFullYear();
    const month = anchorMonthDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const safeLoc = isAr ? 'ar-EG' : locale;
    const weekdayFmt = new Intl.DateTimeFormat(safeLoc, { weekday: 'long' });
    let hijriDayFmt: Intl.DateTimeFormat | null = null;
    try {
      hijriDayFmt = new Intl.DateTimeFormat(`${safeLoc}-u-ca-islamic-umalqura`, {
        day: 'numeric',
      });
    } catch {
      hijriDayFmt = null;
    }

    const out: MonthlyRow[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d, 12, 0, 0);
      const dayCtx = resolveActivePrayerContext(loc, dateObj);
      const sched = calculatePrayerTimesOffline(
        dateObj,
        dayCtx.lat,
        dayCtx.lng,
        dayCtx.tzOffset,
        dayCtx.method,
        dayCtx.asrSchool
      );
      const isToday =
        dateObj.getFullYear() === today.getFullYear() &&
        dateObj.getMonth() === today.getMonth() &&
        dateObj.getDate() === today.getDate();

      const fullWeekday = weekdayFmt.format(dateObj);
      out.push({
        dayIndex: d,
        date: dateObj,
        weekdayLabel: fullWeekday,
        weekdayShort: compactWeekday(fullWeekday, isAr),
        hijriDay: hijriDayFmt ? hijriDayFmt.format(dateObj) : String(d),
        isToday,
        fajr: toArabicDigits(formatPrayerHour(sched.fajr, isAr), isAr),
        sunrise: toArabicDigits(formatPrayerHour(sched.sunrise, isAr), isAr),
        dhuhr: toArabicDigits(formatPrayerHour(sched.dhuhr, isAr), isAr),
        asr: toArabicDigits(formatPrayerHour(sched.asr, isAr), isAr),
        maghrib: toArabicDigits(formatPrayerHour(sched.maghrib, isAr), isAr),
        isha: toArabicDigits(formatPrayerHour(sched.isha, isAr), isAr),
      });
    }
    return out;
  }, [anchorMonthDate, loc, today, isAr, locale]);

  const handleExportCsv = () => {
    const headers = [
      ui.colIndex,
      ui.colDay,
      ui.prayers6.fajr,
      ui.prayers6.sunrise,
      ui.prayers6.dhuhr,
      ui.prayers6.asr,
      ui.prayers6.maghrib,
      ui.prayers6.isha,
    ];
    const lines = [
      headers.join(','),
      ...rows.map((r) =>
        [r.dayIndex, `"${r.weekdayLabel}"`, r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha].join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-zahid-prayer-schedule-${anchorMonthDate.getFullYear()}-${String(
      anchorMonthDate.getMonth() + 1
    ).padStart(2, '0')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="monthlySchedule"
        title={monthTitle}
        subtitlePill={
          <span className="inline-flex flex-wrap items-center justify-center gap-2">
            <CalendarDays className="w-3.5 h-3.5 opacity-85" />
            <span>{gregMonthLabel}</span>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#154839] border-[#cfa958]/45 text-[#f6dfa2] hover:bg-[#1e5c4a]'
                  : 'bg-[#efe4cc] border-[#a88233]/40 text-[#143d2e] hover:bg-[#e5d5b4]'
              }`}
            >
              <MapPin className="w-3 h-3 shrink-0" />
              <span>{isAr ? ctxAnchor.cityLabelAr : ctxAnchor.cityLabelEn}</span>
            </button>
          </span>
        }
        leftExtraButton={
          <button
            type="button"
            onClick={handleExportCsv}
            title={ui.exportCsvBtn}
            aria-label={ui.exportCsvBtn}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
              isDark
                ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#144335]'
                : 'bg-[#fcf8ee]/90 border-[#a88233]/35 text-[#144333] hover:bg-[#efe4ca]'
            }`}
          >
            <Download className="w-4 h-4" />
          </button>
        }
        onOpenSettings={() => setSettingsOpen(true)}
      >
        {/* Top Controls: Month Arrows + View Toggle (Monthly Table vs Sacred Seasons) */}
        <div className="flex flex-wrap items-center justify-between gap-2 max-w-5xl mx-auto w-full">
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubView('table')}
              className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                subView === 'table'
                  ? isDark
                    ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#0b3025]/85 border-[#cfa958]/30 text-[#e7dec6] hover:border-[#cfa958]/60'
                  : 'bg-[#fcf8ee]/90 border-[#a88233]/30 text-[#144333] hover:bg-[#efe4cc]'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>{ui.timetableTabLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setSubView('seasons')}
              className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                subView === 'seasons'
                  ? isDark
                    ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#0b3025]/85 border-[#cfa958]/30 text-[#e7dec6] hover:border-[#cfa958]/60'
                  : 'bg-[#fcf8ee]/90 border-[#a88233]/30 text-[#144333] hover:bg-[#efe4cc]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{ui.seasonsTabLabel}</span>
            </button>
          </div>

          {subView === 'table' && (
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMonthOffset((m) => m - 1)}
                aria-label="Previous Month"
                className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#0b3025]/90 border-[#cfa958]/35 text-[#f0cf80] hover:bg-[#144435]'
                    : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#144333] hover:bg-[#efe4cc]'
                }`}
              >
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              {monthOffset !== 0 && (
                <button
                  type="button"
                  onClick={() => setMonthOffset(0)}
                  className={`px-2.5 py-1 rounded-xl border text-xs font-bold cursor-pointer ${
                    isDark
                      ? 'bg-[#154938] border-[#cfa958]/45 text-[#f6dfa2]'
                      : 'bg-[#efe4cc] border-[#a88233]/40 text-[#144333]'
                  }`}
                >
                  {ui.todayBadge}
                </button>
              )}
              <button
                type="button"
                onClick={() => setMonthOffset((m) => m + 1)}
                aria-label="Next Month"
                className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#0b3025]/90 border-[#cfa958]/35 text-[#f0cf80] hover:bg-[#144435]'
                    : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#144333] hover:bg-[#efe4cc]'
                }`}
              >
                {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>

        {subView === 'seasons' ? (
          <div className="max-w-5xl mx-auto w-full">
            <HijriCalendarWorkspace />
          </div>
        ) : (
          <div
            className={`max-w-5xl mx-auto w-full rounded-2xl border overflow-hidden shadow-xl ${
              isDark
                ? 'bg-[#07241d]/92 border-[#cfa958]/45'
                : 'bg-[#fffdf7]/95 border-[#a88233]/45'
            }`}
          >
            {/* Zero-overflow responsive table: fits 100% cleanly on 360px phones with zero horizontal clipping */}
            <div className="max-h-[65vh] overflow-y-auto overflow-x-hidden">
              <table className="w-full table-fixed text-center border-collapse">
                <thead className="sticky top-0 z-10">
                  <tr
                    className={`border-b text-[9.5px] sm:text-xs font-extrabold ${
                      isDark
                        ? 'bg-gradient-to-b from-[#164b3a] to-[#0f382b] border-[#dfb967]/45 text-[#f6dfa2]'
                        : 'bg-[#164a38] border-[#a88233]/45 text-[#f8e7b7]'
                    }`}
                  >
                    <th className="py-2 px-0.5 w-[7%] sm:w-[6%]">{ui.colIndex}</th>
                    <th className="py-2 px-1 w-[17%] sm:w-[19%] text-start">{ui.colDay}</th>
                    <th className="py-2 px-0.5 w-[12.6%]">{ui.prayers6.fajr}</th>
                    <th className="py-2 px-0.5 w-[12.6%]">{ui.prayers6.sunrise}</th>
                    <th className="py-2 px-0.5 w-[12.6%]">{ui.prayers6.dhuhr}</th>
                    <th className="py-2 px-0.5 w-[12.6%]">{ui.prayers6.asr}</th>
                    <th className="py-2 px-0.5 w-[12.6%]">{ui.prayers6.maghrib}</th>
                    <th className="py-2 px-0.5 w-[12.6%]">{ui.prayers6.isha}</th>
                  </tr>
                </thead>
                <tbody className="text-[10px] sm:text-xs">
                  {rows.map((row, idx) => (
                    <tr
                      key={row.dayIndex}
                      className={`border-b transition-colors ${
                        row.isToday
                          ? 'bg-gradient-to-l from-[#faecc0] via-[#e8c673] to-[#cfa144] border-[#fff1c2] text-[#0c2b21] font-extrabold'
                          : idx % 2 === 0
                          ? isDark
                            ? 'bg-[#0a2d24]/80 border-[#cfa958]/15 text-[#ece4cf]'
                            : 'bg-[#fffdf7] border-[#a88233]/15 text-[#143d2e]'
                          : isDark
                          ? 'bg-[#07231c]/85 border-[#cfa958]/15 text-[#ece4cf]'
                          : 'bg-[#f6efdf]/75 border-[#a88233]/15 text-[#143d2e]'
                      }`}
                    >
                      <td className="py-1.5 px-0.5 font-extrabold tabular-nums">
                        {toArabicDigits(String(row.dayIndex), isAr)}
                      </td>
                      <td className="py-1.5 px-1 text-start font-bold break-words leading-snug">
                        <span className="sm:hidden">{row.weekdayShort}</span>
                        <span className="hidden sm:inline">{row.weekdayLabel}</span>
                        {row.isToday && (
                          <span className="hidden sm:inline-block ms-1 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-[#0f3a2c] text-[#f7e2a4]">
                            {ui.todayBadge}
                          </span>
                        )}
                      </td>
                      <td className="py-1.5 px-0.5 tabular-nums">
                        <span className="sm:hidden">{stripMeridiem(row.fajr)}</span>
                        <span className="hidden sm:inline">{row.fajr}</span>
                      </td>
                      <td className="py-1.5 px-0.5 tabular-nums opacity-90">
                        <span className="sm:hidden">{stripMeridiem(row.sunrise)}</span>
                        <span className="hidden sm:inline">{row.sunrise}</span>
                      </td>
                      <td className="py-1.5 px-0.5 tabular-nums font-semibold">
                        <span className="sm:hidden">{stripMeridiem(row.dhuhr)}</span>
                        <span className="hidden sm:inline">{row.dhuhr}</span>
                      </td>
                      <td className="py-1.5 px-0.5 tabular-nums">
                        <span className="sm:hidden">{stripMeridiem(row.asr)}</span>
                        <span className="hidden sm:inline">{row.asr}</span>
                      </td>
                      <td className="py-1.5 px-0.5 tabular-nums font-semibold">
                        <span className="sm:hidden">{stripMeridiem(row.maghrib)}</span>
                        <span className="hidden sm:inline">{row.maghrib}</span>
                      </td>
                      <td className="py-1.5 px-0.5 tabular-nums">
                        <span className="sm:hidden">{stripMeridiem(row.isha)}</span>
                        <span className="hidden sm:inline">{row.isha}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
