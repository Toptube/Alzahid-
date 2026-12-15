import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  Copy,
  Palette,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  FATWA_AUTHORITIES,
  FATWA_CATEGORIES,
  VERIFIED_FATWAS,
  type FatwaAuthorityId,
  type FatwaCategoryId,
  type VerifiedFatwaRecord,
} from '../../data/verifiedFatwasData';
import type { AppLocale } from '../../i18n/languages';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

interface VerifiedFatwasWorkspaceProps {
  initialCategory?: FatwaCategoryId | 'all';
}

interface FatwaUiCopy {
  kicker: string;
  heading: string;
  subheading: string;
  searchPlaceholder: string;
  fatwasCountWord: string;
  readFullFatwa: string;
  backToFatwasList: string;
  summaryTitle: string;
  evidenceLabel: string;
  copyLabel: string;
  copiedLabel: string;
  cardBtnLabel: string;
  noResults: string;
  resetFilters: string;
}

const FATWA_UI: Record<AppLocale, FatwaUiCopy> = {
  ar: {
    kicker: 'دار الإفتاء المصرية · مركز الأزهر · مجمع الفقه الدولي · فقه المغتربين',
    heading: 'موسوعة الفتاوى والأحكام الموثّقة',
    subheading:
      'فتاوى مؤسسية معتمدة ومبوّبة في العبادات والصيام والمعاملات المالية والفقه الطبي والأسرة وفقه المغتربين — بالدليل الشرعي والاستماع الصوتي.',
    searchPlaceholder: 'ابحث في الفتاوى (البنوك، التقسيط، الأعضاء، الطب النفسي، الصيام، المغتربين...)',
    fatwasCountWord: 'فتوى موثّقة',
    readFullFatwa: 'اقرأ الفتوى كاملة',
    backToFatwasList: 'الرجوع إلى قائمة الفتاوى',
    summaryTitle: 'خلاصة الحكم الشرعي:',
    evidenceLabel: 'الدليل الشرعي: ',
    copyLabel: 'نسخ الفتوى',
    copiedLabel: 'تم النسخ',
    cardBtnLabel: 'بطاقة فتوى',
    noResults: 'لا توجد فتاوى مطابقة لعبارة البحث أو التصفية الحالية.',
    resetFilters: 'عرض جميع الفتاوى',
  },
  en: {
    kicker: 'Dar al-Ifta · Al-Azhar Fatwa Center · International Fiqh Academy · Abroad Fiqh',
    heading: 'Verified Fatwas & Scholarly Rulings Encyclopedia',
    subheading:
      'Authenticated institutional rulings across worship, fasting, contemporary finance, medical ethics, family, and Muslims abroad—with evidence and audio.',
    searchPlaceholder: 'Search verified fatwas (banks, installments, organs, mental health, fasting...)',
    fatwasCountWord: 'verified rulings',
    readFullFatwa: 'Read Full Fatwa',
    backToFatwasList: 'Back to Fatwas List',
    summaryTitle: 'Summary Ruling:',
    evidenceLabel: 'Scriptural Evidence: ',
    copyLabel: 'Copy Fatwa',
    copiedLabel: 'Copied',
    cardBtnLabel: 'Design Card',
    noResults: 'No verified rulings match your current filter.',
    resetFilters: 'Show All Rulings',
  },
  fr: {
    kicker: 'Dar al-Ifta · Al-Azhar · Académie Internationale du Fiqh · Fiqh des Expatriés',
    heading: 'Encyclopédie des Fatwas Vérifiées',
    subheading:
      'Avis juridiques officiels sur l’adoration, le jeûne, la finance moderne, la bioéthique médicale, la famille et la vie à l’étranger.',
    searchPlaceholder: 'Rechercher une fatwa...',
    fatwasCountWord: 'fatwas vérifiées',
    readFullFatwa: 'Lire la fatwa complète',
    backToFatwasList: 'Retour à la liste',
    summaryTitle: 'Résumé de l’avis :',
    evidenceLabel: 'Preuve scripturaire : ',
    copyLabel: 'Copier',
    copiedLabel: 'Copié',
    cardBtnLabel: 'Carte Fatwa',
    noResults: 'Aucune fatwa ne correspond à votre recherche.',
    resetFilters: 'Tout afficher',
  },
  es: {
    kicker: 'Dar al-Ifta · Al-Azhar · Academia Internacional de Fiqh · Musulmanes en el Exterior',
    heading: 'Enciclopedia de Fatuas Verificadas',
    subheading:
      'Dictámenes institucionales sobre culto, ayuno, finanzas modernas, bioética médica, familia y musulmanes en el extranjero.',
    searchPlaceholder: 'Buscar fatuas verificadas...',
    fatwasCountWord: 'fatuas verificadas',
    readFullFatwa: 'Leer fatua completa',
    backToFatwasList: 'Volver a la lista',
    summaryTitle: 'Resumen del dictamen:',
    evidenceLabel: 'Evidencia escritural: ',
    copyLabel: 'Copiar',
    copiedLabel: 'Copiado',
    cardBtnLabel: 'Tarjeta',
    noResults: 'No hay resultados para este filtro.',
    resetFilters: 'Mostrar todas',
  },
  de: {
    kicker: 'Dar al-Ifta · Al-Azhar · Internationale Fiqh-Akademie · Muslime im Ausland',
    heading: 'Enzyklopädie Verifizierter Fatwas',
    subheading:
      'Belegte Gutachten zu Gottesdienst, Fasten, modernen Finanzen, Medizinethik, Familie und Leben im Ausland.',
    searchPlaceholder: 'Verifizierte Fatwas durchsuchen...',
    fatwasCountWord: 'verifizierte Fatwas',
    readFullFatwa: 'Vollständige Fatwa lesen',
    backToFatwasList: 'Zurück zur Liste',
    summaryTitle: 'Kurzfassung des Urteils:',
    evidenceLabel: 'Quellenbeleg: ',
    copyLabel: 'Kopieren',
    copiedLabel: 'Kopiert',
    cardBtnLabel: 'Karte erstellen',
    noResults: 'Keine passenden Fatwas gefunden.',
    resetFilters: 'Alle anzeigen',
  },
  tr: {
    kicker: 'Darülifta · El-Ezher · Uluslararası Fıkıh Akademisi · Gurbet Fıkhı',
    heading: 'Güvenilir Fetvalar Ansiklopedisi',
    subheading:
      'İbadet, oruç, güncel mali muamelat, tıp fıkhı, aile ve yurt dışındaki Müslümanlara dair kaynaklı fetvalar.',
    searchPlaceholder: 'Fetvalarda ara...',
    fatwasCountWord: 'kaynaklı fetva',
    readFullFatwa: 'Fetvayı Oku',
    backToFatwasList: 'Listeye Dön',
    summaryTitle: 'Hükmün Özeti:',
    evidenceLabel: 'Şer’î Delil: ',
    copyLabel: 'Kopyala',
    copiedLabel: 'Kopyalandı',
    cardBtnLabel: 'Kart Tasarla',
    noResults: 'Aramanıza uygun fetva bulunamadı.',
    resetFilters: 'Tümünü Göster',
  },
  id: {
    kicker: 'Dar al-Ifta · Al-Azhar · Akademi Fikih Internasional · Fikih Rantau',
    heading: 'Ensiklopedia Fatwa Terverifikasi',
    subheading:
      'Fatwa resmi seputar ibadah, puasa, keuangan modern, fikih medis, keluarga, dan Muslim di luar negeri.',
    searchPlaceholder: 'Cari fatwa resmi...',
    fatwasCountWord: 'fatwa resmi',
    readFullFatwa: 'Baca Fatwa Lengkap',
    backToFatwasList: 'Kembali ke Daftar',
    summaryTitle: 'Ringkasan Hukum:',
    evidenceLabel: 'Dalil Syar’i: ',
    copyLabel: 'Salin',
    copiedLabel: 'Tersalin',
    cardBtnLabel: 'Kartu Fatwa',
    noResults: 'Tidak ada fatwa yang cocok.',
    resetFilters: 'Tampilkan Semua',
  },
  it: {
    kicker: 'Dar al-Ifta · Al-Azhar · Accademia Internazionale di Fiqh · Musulmani all’Estero',
    heading: 'Enciclopedia delle Fatwa Verificate',
    subheading:
      'Pareri istituzionali verificati su culto, digiuno, finanza moderna, bioetica medica, famiglia e vita all’estero.',
    searchPlaceholder: 'Cerca fatwa verificate...',
    fatwasCountWord: 'fatwa verificate',
    readFullFatwa: 'Leggi fatwa completa',
    backToFatwasList: 'Torna all’elenco',
    summaryTitle: 'Sintesi del parere:',
    evidenceLabel: 'Evidenza scritturale: ',
    copyLabel: 'Copia',
    copiedLabel: 'Copiato',
    cardBtnLabel: 'Crea Scheda',
    noResults: 'Nessuna fatwa trovata.',
    resetFilters: 'Mostra tutte',
  },
  nl: {
    kicker: 'Dar al-Ifta · Al-Azhar · Internationale Fiqh-Academie · Moslims in het Buitenland',
    heading: 'Encyclopedie van Geverifieerde Fatwa’s',
    subheading:
      'Officiële uitspraken over aanbidding, vasten, moderne financiën, medische ethiek, gezin en leven in het buitenland.',
    searchPlaceholder: 'Zoek in geverifieerde fatwa’s...',
    fatwasCountWord: 'geverifieerde fatwa’s',
    readFullFatwa: 'Lees volledige fatwa',
    backToFatwasList: 'Terug naar lijst',
    summaryTitle: 'Samenvatting oordeel:',
    evidenceLabel: 'Bewijs: ',
    copyLabel: 'Kopiëren',
    copiedLabel: 'Gekopieerd',
    cardBtnLabel: 'Kaart maken',
    noResults: 'Geen resultaten gevonden.',
    resetFilters: 'Alles tonen',
  },
};

export const VerifiedFatwasWorkspace: React.FC<VerifiedFatwasWorkspaceProps> = ({
  initialCategory = 'all',
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = FATWA_UI[locale] || FATWA_UI.en;
  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  const [authority, setAuthority] = useState<FatwaAuthorityId | 'all'>('all');
  const [category, setCategory] = useState<FatwaCategoryId | 'all'>(initialCategory);
  const [query, setQuery] = useState('');
  const [selectedFatwaId, setSelectedFatwaId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = useMemo(() => {
    const q = normalizeArabicText(query.trim());
    const qLow = query.trim().toLowerCase();
    return VERIFIED_FATWAS.filter((item) => {
      if (authority !== 'all' && item.authority !== authority) return false;
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        normalizeArabicText(item.questionAr).includes(q) ||
        normalizeArabicText(item.rulingSummaryAr).includes(q) ||
        normalizeArabicText(item.detailsAr).includes(q) ||
        item.questionEn.toLowerCase().includes(qLow) ||
        item.rulingSummaryEn.toLowerCase().includes(qLow) ||
        item.detailsEn.toLowerCase().includes(qLow)
      );
    });
  }, [authority, category, query]);

  const activeFatwa = useMemo(
    () => (selectedFatwaId ? VERIFIED_FATWAS.find((f) => f.id === selectedFatwaId) || null : null),
    [selectedFatwaId]
  );

  const handleCopy = async (item: VerifiedFatwaRecord) => {
    const text = isAr
      ? `السؤال: ${item.questionAr}\nالحكم الشرعي: ${item.rulingSummaryAr}\nالتفصيل: ${item.detailsAr}\nالدليل: ${item.evidenceAr}\nالمصدر: ${item.sourceRefAr}`
      : `Question: ${item.questionEn}\nRuling: ${item.rulingSummaryEn}\nDetails: ${item.detailsEn}\nEvidence: ${item.evidenceEn}\nSource: ${item.sourceRefEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      // ignore
    }
  };

  // Dedicated single-fatwa reader page (clean, zero clutter)
  if (activeFatwa) {
    const authMeta = FATWA_AUTHORITIES.find((a) => a.id === activeFatwa.authority);
    const catMeta = FATWA_CATEGORIES.find((c) => c.id === activeFatwa.category);
    const activeIdx = items.findIndex((x) => x.id === activeFatwa.id);
    const prevFatwa = activeIdx > 0 ? items[activeIdx - 1] : null;
    const nextFatwa = activeIdx >= 0 && activeIdx < items.length - 1 ? items[activeIdx + 1] : null;

    return (
      <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedFatwaId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5" />
              <span>{ui.backToFatwasList}</span>
            </button>

            <span className="text-xs font-bold text-[var(--zahed-gold)]">
              {isAr ? `${authMeta?.ar} · ${catMeta?.ar}` : `${authMeta?.en} · ${catMeta?.en}`}
            </span>
          </div>

          <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
            {isAr ? activeFatwa.questionAr : activeFatwa.questionEn}
          </h2>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <SpeakArabicButton
              id={`verified-fatwa-reader-${activeFatwa.id}-${locale}`}
              textAr={
                isAr
                  ? `السؤال: ${activeFatwa.questionAr}. خلاصة الحكم: ${activeFatwa.rulingSummaryAr}. التفصيل: ${activeFatwa.detailsAr}. الدليل: ${activeFatwa.evidenceAr}`
                  : `Question: ${activeFatwa.questionEn}. Summary: ${activeFatwa.rulingSummaryEn}. Details: ${activeFatwa.detailsEn}`
              }
              speechLang={locale}
              voiceStyle="scholar"
              compact
            />

            <button
              type="button"
              onClick={() => handleCopy(activeFatwa)}
              className="min-h-[36px] px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedId === activeFatwa.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{ui.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{ui.copyLabel}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                queueStudioCardAndNavigate(
                  {
                    kicker: isAr
                      ? `فتوى موثّقة · ${authMeta?.ar || 'الأزهر ودار الإفتاء'}`
                      : 'Verified Fatwa · Al-Zahid',
                    mainText: isAr
                      ? `${activeFatwa.questionAr}\n\n${activeFatwa.rulingSummaryAr}`
                      : `${activeFatwa.questionEn}\n\n${activeFatwa.rulingSummaryEn}`,
                    source: isAr ? activeFatwa.sourceRefAr : activeFatwa.sourceRefEn,
                    isQuranText: false,
                  },
                  navigate
                )
              }
              className="min-h-[36px] px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{ui.cardBtnLabel}</span>
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-1.5">
            <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {ui.summaryTitle}
            </div>
            <p className="text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-relaxed">
              {isAr ? activeFatwa.rulingSummaryAr : activeFatwa.rulingSummaryEn}
            </p>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[2]">
            {isAr ? activeFatwa.detailsAr : activeFatwa.detailsEn}
          </p>

          <div className="text-sm text-[var(--text-primary)] bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-2xl p-4 leading-relaxed">
            <strong className="text-[var(--accent-secondary)]">{ui.evidenceLabel}</strong>
            {isAr ? activeFatwa.evidenceAr : activeFatwa.evidenceEn}
          </div>

          <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>{isAr ? activeFatwa.sourceRefAr : activeFatwa.sourceRefEn}</span>
            </span>

            <div className="flex items-center gap-2">
              {prevFatwa && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFatwaId(prevFatwa.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer hover:border-[var(--zahed-gold)]"
                >
                  <BackIcon className="w-3.5 h-3.5" />
                  <span>{isAr ? 'الفتوى السابقة' : 'Previous'}</span>
                </button>
              )}
              {nextFatwa && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFatwaId(nextFatwa.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[36px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isAr ? 'الفتوى التالية' : 'Next'}</span>
                  <NextIcon className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{ui.kicker}</span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold">
              {ui.heading} ({formatDigits(VERIFIED_FATWAS.length, isAr)} {ui.fatwasCountWord})
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 max-w-2xl leading-relaxed">
              {ui.subheading}
            </p>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' }}
            title={isAr ? 'موسوعة الفتاوى والأحكام الموثّقة — الزاهد' : 'Verified Fatwas — Al-Zahid'}
            variant="onDark"
          />
        </div>

        {/* Authority Filter */}
        <div className="flex flex-wrap gap-1.5">
          {FATWA_AUTHORITIES.map((authItem) => {
            const active = authority === authItem.id;
            const count =
              authItem.id === 'all'
                ? VERIFIED_FATWAS.length
                : VERIFIED_FATWAS.filter((f) => f.authority === authItem.id).length;
            return (
              <button
                key={authItem.id}
                type="button"
                onClick={() => setAuthority(authItem.id)}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                {isAr ? authItem.ar : authItem.en} ({formatDigits(count, isAr)})
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
          {FATWA_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            const count =
              cat.id === 'all'
                ? VERIFIED_FATWAS.length
                : VERIFIED_FATWAS.filter((f) => f.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[var(--zahed-midnight)]'
                    : 'bg-black/20 text-white/80 hover:bg-black/35'
                }`}
              >
                {isAr ? cat.ar : cat.en} ({formatDigits(count, isAr)})
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
          />
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center space-y-3">
            <p className="text-sm text-[var(--text-secondary)]">{ui.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setAuthority('all');
                setCategory('all');
                setQuery('');
              }}
              className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
            >
              {ui.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => {
              const authMeta = FATWA_AUTHORITIES.find((a) => a.id === item.authority);
              const catMeta = FATWA_CATEGORIES.find((c) => c.id === item.category);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedFatwaId(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-5 transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-[var(--accent-secondary)] flex flex-wrap items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 shrink-0" />
                      <span>{isAr ? authMeta?.ar : authMeta?.en}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isAr ? catMeta?.ar : catMeta?.en}</span>
                    </div>

                    <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                      {isAr ? item.questionAr : item.questionEn}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {isAr ? item.rulingSummaryAr : item.rulingSummaryEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span className="text-[var(--text-muted)] font-normal truncate max-w-[65%]">
                      {isAr ? item.sourceRefAr : item.sourceRefEn}
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <span>{ui.readFullFatwa}</span>
                      <NextIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
