import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Download,
  Loader2,
  RefreshCw,
  Share2,
  Smartphone,
  Feather,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';
import {
  STUDIO_THEMES,
  VERIFIED_STUDIO_QUOTES,
  type StudioCardConfig,
  type StudioThemeId,
} from '../../data/studioPresets';
import { getHadithOfTheDay } from '../../data/hadithCuratedData';
import { FIQH_SUNNAH_BOOKS } from '../../data/fiqhSunnahData';
import { exportStudioCardBlob, renderStudioCardToCanvas } from '../../lib/studioCardRenderer';

type DailyStatusTab = 'ayah' | 'hadith' | 'fiqh';

const QUICK_THEMES: StudioThemeId[] = ['petrol_gold', 'parchment_royal', 'midnight_haram'];

function getDayOfYearIndex(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export const DailyStatusCardPanel: React.FC = () => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;

  const [tab, setTab] = useState<DailyStatusTab>('ayah');
  const [themeId, setThemeId] = useState<StudioThemeId>('petrol_gold');
  const [offset, setOffset] = useState<number>(0);
  const [busyAction, setBusyAction] = useState<'download' | 'share' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const quranQuotes = useMemo(
    () => VERIFIED_STUDIO_QUOTES.filter((q) => q.category === 'quran'),
    []
  );

  const fiqhTips = useMemo(
    () =>
      FIQH_SUNNAH_BOOKS.flatMap((book) =>
        book.chapters.map((chapter) => ({
          bookTitleAr: book.titleAr,
          bookTitleEn: book.titleEn,
          titleAr: chapter.titleAr,
          titleEn: chapter.titleEn,
          summaryAr: chapter.summaryAr,
          summaryEn: chapter.summaryEn,
        }))
      ),
    []
  );

  const cardConfig = useMemo<StudioCardConfig>(() => {
    const dayIdx = getDayOfYearIndex(new Date()) + offset;

    if (tab === 'ayah') {
      const q = quranQuotes[dayIdx % quranQuotes.length] || VERIFIED_STUDIO_QUOTES[0];
      return {
        kicker: isAr ? 'آية اليوم · الزاهد' : `${nf.statusAyahTab} · Al-Zahid`,
        mainText: isAr ? q.textAr : q.textEn,
        source: isAr ? q.sourceAr : q.sourceEn,
        isQuranText: isAr,
        formatId: 'story',
        themeId,
        fontId: isAr ? 'scheherazade' : 'plex',
        frameId: 'geometric',
        fontSize: 48,
        align: 'center',
        showBrandFooter: true,
        showPattern: true,
        customBgScrim: 58,
      };
    }

    if (tab === 'hadith') {
      const shiftedDate = new Date(Date.now() + offset * 86400000);
      const h = getHadithOfTheDay(shiftedDate);
      return {
        kicker: isAr ? 'حديث اليوم · الزاهد' : `${nf.statusHadithTab} · Al-Zahid`,
        mainText: isAr ? `«${h.textAr}»` : `"${h.textEn}"`,
        source: isAr ? h.sourceAr : h.sourceEn,
        isQuranText: false,
        formatId: 'story',
        themeId,
        fontId: isAr ? 'amiri' : 'plex',
        frameId: 'mihrab',
        fontSize: 44,
        align: 'center',
        showBrandFooter: true,
        showPattern: true,
        customBgScrim: 58,
      };
    }

    const tip = fiqhTips[dayIdx % fiqhTips.length];
    return {
      kicker: isAr
        ? `فائدة من فقه السنّة · ${tip.bookTitleAr}`
        : `${nf.statusFiqhTab} · ${tip.bookTitleEn}`,
      mainText: isAr ? tip.summaryAr : tip.summaryEn,
      source: isAr
        ? `الشيخ السيد سابق — ${tip.titleAr}`
        : `Sheikh Sayyid Sabiq — ${tip.titleEn}`,
      isQuranText: false,
      formatId: 'story',
      themeId,
      fontId: isAr ? 'amiri' : 'plex',
      frameId: 'double',
      fontSize: 40,
      align: 'center',
      showBrandFooter: true,
      showPattern: true,
      customBgScrim: 58,
    };
  }, [tab, themeId, offset, isAr, quranQuotes, fiqhTips, nf]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const render = async () => {
      if ('fonts' in document) {
        try {
          await document.fonts.ready;
        } catch {
          // ignore
        }
      }
      if (!cancelled && canvasRef.current) {
        renderStudioCardToCanvas(canvasRef.current, cardConfig, null);
      }
    };
    render();
    return () => {
      cancelled = true;
    };
  }, [cardConfig]);

  const flashMsg = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback((cur) => (cur === msg ? null : cur)), 3000);
  };

  const handleDownload = async () => {
    setBusyAction('download');
    try {
      const blob = await exportStudioCardBlob(cardConfig, null);
      if (!blob) throw new Error('no-blob');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `al-zahid-whatsapp-status-9x16-${tab}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      flashMsg(isAr ? 'تم تنزيل حالة واتساب 9:16 بجودة HD ✓' : 'Downloaded 9:16 HD Status ✓');
    } catch {
      flashMsg(isAr ? 'تعذّر التنزيل الآن.' : 'Could not download right now.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleShare = async () => {
    setBusyAction('share');
    try {
      const blob = await exportStudioCardBlob(cardConfig, null);
      if (!blob) throw new Error('no-blob');
      const file = new File([blob], `al-zahid-status-${tab}.png`, { type: 'image/png' });
      const text = `${cardConfig.mainText}\n— ${cardConfig.source}`;

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: nf.statusCardTitle,
          text,
        });
        flashMsg(isAr ? 'تمت المشاركة بنجاح ✓' : 'Shared successfully ✓');
      } else {
        await handleDownload();
      }
    } catch {
      // user cancelled share sheet
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--zahed-gold)]">
            <Smartphone className="w-3.5 h-3.5 shrink-0" />
            <span>9:16 HD · 1080×1920</span>
          </div>
          <h3 className="font-editorial text-lg sm:text-xl font-bold flex items-center gap-2">
            <Feather className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
            <span>{nf.statusCardTitle}</span>
          </h3>
          <p className="text-xs text-[var(--zahed-ivory)]/80">{nf.statusCardSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setOffset((v) => v + 1)}
          className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{isAr ? 'بطاقة أخرى' : 'Next Quote'}</span>
        </button>
      </div>

      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Live 9:16 Vertical Phone Preview */}
        <div className="md:col-span-5 flex justify-center">
          <div className="w-full max-w-[235px] rounded-2xl overflow-hidden border-2 border-[var(--accent-gold-line)] shadow-lg bg-[var(--zahed-midnight)]">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block"
              aria-label={nf.statusCardTitle}
            />
          </div>
        </div>

        {/* Crisp Controls + Instant Share / Download */}
        <div className="md:col-span-7 space-y-4">
          {/* Content Source 3-Tab Switcher (Zero Truncation) */}
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-1">
            {(
              [
                { id: 'ayah', label: nf.statusAyahTab },
                { id: 'hadith', label: nf.statusHadithTab },
                { id: 'fiqh', label: nf.statusFiqhTab },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`min-h-[40px] px-2 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  tab === item.id
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* 3 Calm Theme Swatches */}
          <div className="flex flex-wrap items-center gap-2">
            {QUICK_THEMES.map((tid) => {
              const tMeta = STUDIO_THEMES.find((t) => t.id === tid);
              if (!tMeta) return null;
              const active = themeId === tid;
              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => setThemeId(tid)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                    active
                      ? 'border-[var(--zahed-gold)] bg-[var(--accent-gold-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                    style={{ background: tMeta.bgStart }}
                  />
                  <span>{isAr ? tMeta.nameAr : tMeta.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Primary Action Buttons: Share + Download PNG */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handleShare}
              className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer disabled:opacity-60"
            >
              {busyAction === 'share' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
              <span>{nf.statusShareBtn}</span>
            </button>

            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handleDownload}
              className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer disabled:opacity-60"
            >
              {busyAction === 'download' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{nf.statusDownloadBtn}</span>
            </button>
          </div>

          {feedback && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
