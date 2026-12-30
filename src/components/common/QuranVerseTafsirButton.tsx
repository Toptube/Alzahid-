import React, { useEffect, useRef, useState } from 'react';
import { BookOpenText, Loader2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { formatDigits } from '../../lib/arabicDigits';
import { SpeakArabicButton } from './SpeakArabicButton';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

interface QuranVerseTafsirButtonProps {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr?: string;
  surahNameEn?: string;
  arabicText?: string;
  fallbackTranslationEn?: string;
  compact?: boolean;
  className?: string;
}

interface VerseMeaningResponse {
  surah: number;
  ayah: number;
  endAyah?: number;
  locale: string;
  meaning: string;
  tafsirBrief: string;
  sourceLabel: string;
}

const CLIENT_MEANING_CACHE = new Map<string, VerseMeaningResponse>();

const TAFSIR_UI: Record<
  AppLocale,
  {
    btn: string;
    modalTitle: string;
    meaningHeading: string;
    tafsirHeading: string;
    listenVerse: string;
    listenMeaning: string;
    loading: string;
    source: string;
    close: string;
    ayahWord: string;
  }
> = {
  ar: {
    btn: 'التفسير والمعنى',
    modalTitle: 'معنى الآية وتفسيرها الميسّر',
    meaningHeading: 'المعنى الميسّر للآية',
    tafsirHeading: 'الفائدة الإيمانية والتفسير',
    listenVerse: 'تلاوة الآية الكريمة',
    listenMeaning: 'استماع للشرح بالعربية',
    loading: 'جارٍ تحميل التفسير الموثّق...',
    source: 'المصدر:',
    close: 'إغلاق',
    ayahWord: 'الآية',
  },
  en: {
    btn: 'Meaning & Tafsir',
    modalTitle: 'Verse Meaning & Concise Tafsir',
    meaningHeading: 'Verified Meaning',
    tafsirHeading: 'Concise Tafsir',
    listenVerse: 'Recite Verse',
    listenMeaning: 'Listen to Meaning',
    loading: 'Loading verified Tafsir...',
    source: 'Source:',
    close: 'Close',
    ayahWord: 'Ayah',
  },
  fr: {
    btn: 'Sens & Tafsir',
    modalTitle: 'Sens du verset & Tafsir',
    meaningHeading: 'Traduction vérifiée',
    tafsirHeading: 'Explication concise',
    listenVerse: 'Récitation',
    listenMeaning: 'Écouter le sens',
    loading: 'Chargement du Tafsir...',
    source: 'Source :',
    close: 'Fermer',
    ayahWord: 'Verset',
  },
  es: {
    btn: 'Significado y Tafsir',
    modalTitle: 'Significado y Tafsir de la aleya',
    meaningHeading: 'Significado verificado',
    tafsirHeading: 'Explicación concisa',
    listenVerse: 'Recitación',
    listenMeaning: 'Escuchar significado',
    loading: 'Cargando Tafsir...',
    source: 'Fuente:',
    close: 'Cerrar',
    ayahWord: 'Aleya',
  },
  de: {
    btn: 'Bedeutung & Tafsir',
    modalTitle: 'Versbedeutung & Tafsir',
    meaningHeading: 'Geprüfte Übersetzung',
    tafsirHeading: 'Kurze Erklärung',
    listenVerse: 'Rezitation',
    listenMeaning: 'Bedeutung anhören',
    loading: 'Tafsir wird geladen...',
    source: 'Quelle:',
    close: 'Schließen',
    ayahWord: 'Vers',
  },
  tr: {
    btn: 'Anlam ve Tefsir',
    modalTitle: 'Ayet Meali ve Kısa Tefsir',
    meaningHeading: 'Doğrulanmış Meal',
    tafsirHeading: 'Kısa Tefsir',
    listenVerse: 'Tilavet',
    listenMeaning: 'Meali Dinle',
    loading: 'Tefsir yükleniyor...',
    source: 'Kaynak:',
    close: 'Kapat',
    ayahWord: 'Ayet',
  },
  id: {
    btn: 'Makna & Tafsir',
    modalTitle: 'Makna Ayat & Tafsir Ringkas',
    meaningHeading: 'Terjemahan Terverifikasi',
    tafsirHeading: 'Tafsir Ringkas',
    listenVerse: 'Tilawah',
    listenMeaning: 'Dengarkan Makna',
    loading: 'Memuat Tafsir...',
    source: 'Sumber:',
    close: 'Tutup',
    ayahWord: 'Ayat',
  },
  it: {
    btn: 'Significato e Tafsir',
    modalTitle: 'Significato del versetto e Tafsir',
    meaningHeading: 'Traduzione verificata',
    tafsirHeading: 'Spiegazione concisa',
    listenVerse: 'Recitazione',
    listenMeaning: 'Ascolta il significato',
    loading: 'Caricamento Tafsir...',
    source: 'Fonte:',
    close: 'Chiudi',
    ayahWord: 'Versetto',
  },
  nl: {
    btn: 'Betekenis & Tafsir',
    modalTitle: 'Versbetekenis & Korte Tafsir',
    meaningHeading: 'Geverifieerde betekenis',
    tafsirHeading: 'Korte uitleg',
    listenVerse: 'Recitatie',
    listenMeaning: 'Luister naar uitleg',
    loading: 'Tafsir laden...',
    source: 'Bron:',
    close: 'Sluiten',
    ayahWord: 'Vers',
  },
};

export const QuranVerseTafsirButton: React.FC<QuranVerseTafsirButtonProps> = ({
  surah,
  ayah,
  endAyah,
  surahNameAr,
  surahNameEn,
  arabicText,
  fallbackTranslationEn,
  compact = false,
  className = '',
}) => {
  const { locale, lang } = useApp();
  const isAr = lang === 'ar';
  const ui = TAFSIR_UI[locale] || TAFSIR_UI.en;

  const [open, setOpen] = useState(false);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(modalScrollRef, open);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<VerseMeaningResponse | null>(null);

  const cacheKey = `${surah}:${ayah}-${endAyah || ayah}|${locale}`;

  useEffect(() => {
    if (!open) return;
    const hit = CLIENT_MEANING_CACHE.get(cacheKey);
    if (hit) {
      setData(hit);
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetch('/api/quran/verse-meaning', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        surah,
        ayah,
        endAyah,
        locale,
        arabicText,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { ok?: boolean; data?: VerseMeaningResponse } | null) => {
        if (cancelled) return;
        if (json?.ok && json.data) {
          CLIENT_MEANING_CACHE.set(cacheKey, json.data);
          setData(json.data);
        } else {
          setData({
            surah,
            ayah,
            endAyah,
            locale,
            meaning:
              fallbackTranslationEn ||
              (isAr
                ? 'تأمل هذه الآية الكريمة في المصحف الشريف.'
                : 'Reflect upon this noble verse in the Mushaf.'),
            tafsirBrief: '',
            sourceLabel: isAr ? 'التفسير الميسّر' : 'Verified Meaning',
          });
        }
      })
      .catch(() => {
        if (cancelled) return;
        setData({
          surah,
          ayah,
          endAyah,
          locale,
          meaning:
            fallbackTranslationEn ||
            (isAr
              ? 'تأمل هذه الآية الكريمة في المصحف الشريف.'
              : 'Reflect upon this noble verse in the Mushaf.'),
          tafsirBrief: '',
          sourceLabel: isAr ? 'التفسير الميسّر' : 'Verified Meaning',
        });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, cacheKey, surah, ayah, endAyah, locale, arabicText, fallbackTranslationEn, isAr]);

  const refLabel = isAr
    ? `${surahNameAr || `سورة ${formatDigits(surah, true)}`} · ${ui.ayahWord} ${formatDigits(ayah, true)}${
        endAyah && endAyah > ayah ? `–${formatDigits(endAyah, true)}` : ''
      }`
    : `${surahNameEn || `Surah ${surah}`} · ${surah}:${ayah}${
        endAyah && endAyah > ayah ? `-${endAyah}` : ''
      }`;

  const spokenMeaningText = data
    ? [data.meaning, data.tafsirBrief].filter(Boolean).join('. ')
    : fallbackTranslationEn || '';

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className={`inline-flex items-center gap-1.5 rounded-xl border border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/12 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--zahed-gold)]/22 font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          compact ? 'min-h-[30px] px-2.5 py-1 text-[11px]' : 'min-h-[34px] px-3 py-1 text-xs'
        } ${className}`}
      >
        <BookOpenText className="w-3.5 h-3.5 shrink-0" />
        <span>{ui.btn}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[120] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={ui.modalTitle}
          onClick={() => setOpen(false)}
        >
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            className="w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-5 sm:px-6 pt-5 pb-3 bg-[var(--bg-surface)]">
              <div className="space-y-0.5">
                <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                  {refLabel}
                </div>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                  {ui.modalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={ui.close}
                className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div ref={modalScrollRef} className="flex-1 overflow-y-auto zahed-scroll-contain p-5 sm:p-6 space-y-4">

            {/* Original Arabic Quranic Verse + Sheikh Jibril Audio */}
            {arabicText && (
              <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 space-y-3">
                <div
                  dir="rtl"
                  className="font-scripture text-xl sm:text-2xl leading-[2.05] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold"
                >
                  ﴿{arabicText}﴾
                </div>
                <div className="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-[var(--border-hairline)]">
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                    {ui.listenVerse}
                  </span>
                  <SpeakArabicButton
                    id={`tafsir_modal_verse_${surah}_${ayah}_${endAyah || ayah}`}
                    textAr={arabicText}
                    quranRef={{ surah, fromAyah: ayah, toAyah: endAyah }}
                    speechLang="ar"
                  />
                </div>
              </div>
            )}

            {/* Localized Meaning & Concise Tafsir + Audio in Active Language */}
            {loading ? (
              <div className="py-8 flex flex-col items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
                <Loader2 className="w-5 h-5 animate-spin text-[var(--zahed-gold)]" />
                <span>{ui.loading}</span>
              </div>
            ) : (
              data && (
                <div className="space-y-3.5">
                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {ui.meaningHeading}
                      </span>
                      {spokenMeaningText && (
                        <SpeakArabicButton
                          id={`tafsir_modal_meaning_${surah}_${ayah}_${locale}`}
                          textAr={spokenMeaningText}
                          speechLang={locale}
                          voiceStyle="scholar"
                        />
                      )}
                    </div>
                    <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.85]">
                      {data.meaning}
                    </p>
                  </div>

                  {data.tafsirBrief && (
                    <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-1.5">
                      <div className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                        {ui.tafsirHeading}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-[1.85]">
                        {data.tafsirBrief}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[var(--text-muted)]">
                    <span>
                      {ui.source}{' '}
                      <strong className="text-[var(--text-secondary)]">{data.sourceLabel}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
                    >
                      {ui.close}
                    </button>
                  </div>
                </div>
              )
            )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
