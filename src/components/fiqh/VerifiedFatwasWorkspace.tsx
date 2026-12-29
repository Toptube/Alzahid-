import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Globe2,
  Landmark,
  Scale,
  Search,
  ShieldCheck,
  Compass,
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
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

interface VerifiedFatwasWorkspaceProps {
  initialCategory?: FatwaCategoryId | 'all';
  initialFatwaId?: string;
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
  exportRowLabel: string;
  exportImage: string;
  exportPdf: string;
  openStudio: string;
  noResults: string;
  resetFilters: string;
  prevFatwa: string;
  nextFatwa: string;
  prevPage: string;
  nextPage: string;
  pageLabel: string;
  showingLabel: string;
}

const FATWA_UI: Record<AppLocale, FatwaUiCopy> = {
  ar: {
    kicker: 'الإمام الأكبر أ.د. أحمد الطيب · دار الإفتاء المصرية · الأزهر · مجمع الفقه الدولي · فقه المغتربين',
    heading: 'موسوعة الفتاوى والأحكام الكبرى',
    subheading:
      'مرجع مؤسسي جامع يضم فتاوى فضيلة الإمام الأكبر أ.د. أحمد الطيب، ودار الإفتاء المصرية وكبار المفتين، ومركز الأزهر العالمي للفتوى، وقرارات مجمع الفقه الإسلامي الدولي، وضوابط فقه المغتربين والأقليات.',
    searchPlaceholder: 'ابحث في ١٠٤ فتاوى (الإمام الطيب، الميراث، الحج، الأيمان، المغتربين، الأعضاء، البنوك...)',
    fatwasCountWord: 'فتوى موثّقة',
    readFullFatwa: 'اقرأ الفتوى كاملة',
    backToFatwasList: 'الرجوع إلى موسوعة الفتاوى',
    summaryTitle: 'خلاصة الحكم الشرعي:',
    evidenceLabel: 'الدليل الشرعي: ',
    copyLabel: 'نسخ',
    copiedLabel: 'تم النسخ',
    exportRowLabel: 'حفظ وتصدير:',
    exportImage: 'كصورة',
    exportPdf: 'PDF',
    openStudio: 'الاستوديو',
    noResults: 'لا توجد فتاوى مطابقة لعبارة البحث أو التصفية الحالية.',
    resetFilters: 'عرض جميع الفتاوى',
    prevFatwa: 'الفتوى السابقة',
    nextFatwa: 'الفتوى التالية',
    prevPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    pageLabel: 'صفحة',
    showingLabel: 'عرض',
  },
  en: {
    kicker: 'Grand Imam Dr. Ahmed el-Tayeb · Dar al-Ifta · Al-Azhar · OIC Fiqh Academy · Muslims Abroad',
    heading: 'Grand Encyclopedia of Verified Fatwas & Rulings',
    subheading:
      'An authoritative multi-institutional library uniting rulings of Grand Imam Dr. Ahmed el-Tayeb, Dar al-Ifta al-Misriyyah, Al-Azhar Global Fatwa Center, the International Islamic Fiqh Academy, and Muslims Abroad councils.',
    searchPlaceholder: 'Search 104 verified fatwas (Grand Imam, Hajj, oaths, abroad, organs, inheritance, finance...)',
    fatwasCountWord: 'verified rulings',
    readFullFatwa: 'Read Full Fatwa',
    backToFatwasList: 'Back to Fatwas Encyclopedia',
    summaryTitle: 'Summary Ruling:',
    evidenceLabel: 'Scriptural Evidence: ',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    exportRowLabel: 'Export:',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    noResults: 'No verified rulings match your current filter.',
    resetFilters: 'Show All Rulings',
    prevFatwa: 'Previous Fatwa',
    nextFatwa: 'Next Fatwa',
    prevPage: 'Previous Page',
    nextPage: 'Next Page',
    pageLabel: 'Page',
    showingLabel: 'Showing',
  },
  fr: {
    kicker: 'Grand Imam Dr Ahmed el-Tayeb · Dar al-Ifta · Al-Azhar · Académie du Fiqh · Expatriés',
    heading: 'Grande Encyclopédie des Fatwas Vérifiées',
    subheading:
      'Avis juridiques officiels du Grand Imam d’Al-Azhar, Dar al-Ifta, Al-Azhar, l’Académie Internationale du Fiqh et les conseils des musulmans en Occident.',
    searchPlaceholder: 'Rechercher parmi les fatwas vérifiées...',
    fatwasCountWord: 'fatwas vérifiées',
    readFullFatwa: 'Lire la fatwa complète',
    backToFatwasList: 'Retour à l’encyclopédie',
    summaryTitle: 'Résumé de l’avis :',
    evidenceLabel: 'Preuve scripturaire : ',
    copyLabel: 'Copier',
    copiedLabel: 'Copié',
    exportRowLabel: 'Exporter :',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    noResults: 'Aucune fatwa ne correspond à votre recherche.',
    resetFilters: 'Tout afficher',
    prevFatwa: 'Précédente',
    nextFatwa: 'Suivante',
    prevPage: 'Page précédente',
    nextPage: 'Page suivante',
    pageLabel: 'Page',
    showingLabel: 'Affichage',
  },
  es: {
    kicker: 'Gran Imán Dr. Ahmed el-Tayeb · Dar al-Ifta · Al-Azhar · Academia de Fiqh · Exterior',
    heading: 'Gran Enciclopedia de Fatuas Verificadas',
    subheading:
      'Dictámenes oficiales del Gran Imán de Al-Azhar, Dar al-Ifta, Al-Azhar, la Academia Internacional de Fiqh y consejos para musulmanes en el extranjero.',
    searchPlaceholder: 'Buscar entre las fatuas verificadas...',
    fatwasCountWord: 'fatuas verificadas',
    readFullFatwa: 'Leer fatua completa',
    backToFatwasList: 'Volver a la enciclopedia',
    summaryTitle: 'Resumen del dictamen:',
    evidenceLabel: 'Evidencia escritural: ',
    copyLabel: 'Copiar',
    copiedLabel: 'Copiado',
    exportRowLabel: 'Exportar:',
    exportImage: 'Imagen',
    exportPdf: 'PDF',
    openStudio: 'Estudio',
    noResults: 'No hay resultados para este filtro.',
    resetFilters: 'Mostrar todas',
    prevFatwa: 'Anterior',
    nextFatwa: 'Siguiente',
    prevPage: 'Página anterior',
    nextPage: 'Página siguiente',
    pageLabel: 'Página',
    showingLabel: 'Mostrando',
  },
  de: {
    kicker: 'Großimam Dr. Ahmed el-Tayeb · Dar al-Ifta · Al-Azhar · Fiqh-Akademie · Ausland',
    heading: 'Große Enzyklopädie Verifizierter Fatwas',
    subheading:
      'Belegte Gutachten von Großimam Dr. Ahmed el-Tayeb, Dar al-Ifta, Al-Azhar, der Internationalen Fiqh-Akademie und Räten für Muslime im Ausland.',
    searchPlaceholder: 'Verifizierte Fatwas durchsuchen...',
    fatwasCountWord: 'verifizierte Fatwas',
    readFullFatwa: 'Vollständige Fatwa lesen',
    backToFatwasList: 'Zurück zur Übersicht',
    summaryTitle: 'Kurzfassung des Urteils:',
    evidenceLabel: 'Quellenbeleg: ',
    copyLabel: 'Kopieren',
    copiedLabel: 'Kopiert',
    exportRowLabel: 'Export:',
    exportImage: 'Bild',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    noResults: 'Keine passenden Fatwas gefunden.',
    resetFilters: 'Alle anzeigen',
    prevFatwa: 'Zurück',
    nextFatwa: 'Weiter',
    prevPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    pageLabel: 'Seite',
    showingLabel: 'Angezeigt',
  },
  tr: {
    kicker: 'Büyük İmam Dr. Ahmed et-Tayyib · Darülifta · El-Ezher · Fıkıh Akademisi · Gurbet',
    heading: 'Büyük Güvenilir Fetvalar Ansiklopedisi',
    subheading:
      'El-Ezher Şeyhi Dr. Ahmed et-Tayyib, Mısır Darülifta, El-Ezher Fetva Merkezi, Uluslararası Fıkıh Akademisi ve yurt dışı kurullarının kaynaklı fetvaları.',
    searchPlaceholder: 'Fetvalarda ara...',
    fatwasCountWord: 'kaynaklı fetva',
    readFullFatwa: 'Fetvayı Oku',
    backToFatwasList: 'Fetva Listesine Dön',
    summaryTitle: 'Hükmün Özeti:',
    evidenceLabel: 'Şer’î Delil: ',
    copyLabel: 'Kopyala',
    copiedLabel: 'Kopyalandı',
    exportRowLabel: 'Dışa Aktar:',
    exportImage: 'Görsel',
    exportPdf: 'PDF',
    openStudio: 'Stüdyo',
    noResults: 'Aramanıza uygun fetva bulunamadı.',
    resetFilters: 'Tümünü Göster',
    prevFatwa: 'Önceki',
    nextFatwa: 'Sonraki',
    prevPage: 'Önceki Sayfa',
    nextPage: 'Sonraki Sayfa',
    pageLabel: 'Sayfa',
    showingLabel: 'Gösterilen',
  },
  id: {
    kicker: 'Imam Besar Dr. Ahmed el-Tayeb · Dar al-Ifta · Al-Azhar · Akademi Fikih · Rantau',
    heading: 'Ensiklopedia Agung Fatwa Terverifikasi',
    subheading:
      'Kumpulan fatwa resmi Imam Besar Al-Azhar Dr. Ahmed el-Tayeb, Dar al-Ifta Mesir, Pusat Fatwa Al-Azhar, Akademi Fikih Internasional, dan fikih Muslim perantauan.',
    searchPlaceholder: 'Cari fatwa resmi...',
    fatwasCountWord: 'fatwa resmi',
    readFullFatwa: 'Baca Fatwa Lengkap',
    backToFatwasList: 'Kembali ke Daftar',
    summaryTitle: 'Ringkasan Hukum:',
    evidenceLabel: 'Dalil Syar’i: ',
    copyLabel: 'Salin',
    copiedLabel: 'Tersalin',
    exportRowLabel: 'Ekspor:',
    exportImage: 'Gambar',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    noResults: 'Tidak ada fatwa yang cocok.',
    resetFilters: 'Tampilkan Semua',
    prevFatwa: 'Sebelumnya',
    nextFatwa: 'Berikutnya',
    prevPage: 'Halaman Sebelumnya',
    nextPage: 'Halaman Berikutnya',
    pageLabel: 'Halaman',
    showingLabel: 'Menampilkan',
  },
  it: {
    kicker: 'Grande Imam Dr. Ahmed el-Tayeb · Dar al-Ifta · Al-Azhar · Accademia Fiqh · Estero',
    heading: 'Grande Enciclopedia delle Fatwa Verificate',
    subheading:
      'Pareri istituzionali del Grande Imam di Al-Azhar, Dar al-Ifta, Al-Azhar, l’Accademia Internazionale di Fiqh e i consigli per musulmani all’estero.',
    searchPlaceholder: 'Cerca fatwa verificate...',
    fatwasCountWord: 'fatwa verificate',
    readFullFatwa: 'Leggi fatwa completa',
    backToFatwasList: 'Torna all’elenco',
    summaryTitle: 'Sintesi del parere:',
    evidenceLabel: 'Evidenza scritturale: ',
    copyLabel: 'Copia',
    copiedLabel: 'Copiato',
    exportRowLabel: 'Esporta:',
    exportImage: 'Immagine',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    noResults: 'Nessuna fatwa trovata.',
    resetFilters: 'Mostra tutte',
    prevFatwa: 'Precedente',
    nextFatwa: 'Successiva',
    prevPage: 'Pagina precedente',
    nextPage: 'Pagina successiva',
    pageLabel: 'Pagina',
    showingLabel: 'Risultati',
  },
  nl: {
    kicker: 'Grootimam Dr. Ahmed el-Tayeb · Dar al-Ifta · Al-Azhar · Fiqh-Academie · Buitenland',
    heading: 'Grote Encyclopedie van Geverifieerde Fatwa’s',
    subheading:
      'Officiële uitspraken van Grootimam Dr. Ahmed el-Tayeb, Dar al-Ifta, Al-Azhar, de Internationale Fiqh-Academie en raden voor moslims in het buitenland.',
    searchPlaceholder: 'Zoek in geverifieerde fatwa’s...',
    fatwasCountWord: 'geverifieerde fatwa’s',
    readFullFatwa: 'Lees volledige fatwa',
    backToFatwasList: 'Terug naar lijst',
    summaryTitle: 'Samenvatting oordeel:',
    evidenceLabel: 'Bewijs: ',
    copyLabel: 'Kopiëren',
    copiedLabel: 'Gekopieerd',
    exportRowLabel: 'Exporteren:',
    exportImage: 'Afbeelding',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    noResults: 'Geen resultaten gevonden.',
    resetFilters: 'Alles tonen',
    prevFatwa: 'Vorige',
    nextFatwa: 'Volgende',
    prevPage: 'Vorige pagina',
    nextPage: 'Volgende pagina',
    pageLabel: 'Pagina',
    showingLabel: 'Weergegeven',
  },
};

const PAGE_SIZE = 12;

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function downloadFatwaCardPng(item: VerifiedFatwaRecord, isAr: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, '#0D2F2D');
  grad.addColorStop(0.55, '#13423E');
  grad.addColorStop(1, '#081D1B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = 'rgba(202, 165, 92, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 996, 1266);

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 28px "Tajawal", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد · الفتاوى والأحكام الموثّقة' : 'Al-Zahid · Verified Fatwas Encyclopedia',
    540,
    118
  );

  ctx.fillStyle = '#F7F3E8';
  ctx.font = 'bold 38px "Amiri", Georgia, serif';
  const qLines = wrapLines(ctx, isAr ? item.questionAr : item.questionEn, 880);
  let y = 195;
  for (const ln of qLines.slice(0, 3)) {
    ctx.fillText(ln, 540, y);
    y += 54;
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(88, y + 18, 904, 300);
  ctx.strokeStyle = 'rgba(217, 182, 107, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, y + 18, 904, 300);

  ctx.fillStyle = '#F2D89B';
  ctx.font = isAr ? 'bold 32px "Amiri", Georgia, serif' : '26px Georgia, serif';
  const sumLines = wrapLines(ctx, isAr ? item.rulingSummaryAr : item.rulingSummaryEn, 830);
  let sy = y + 82;
  for (const ln of sumLines.slice(0, 5)) {
    ctx.fillText(ln, 540, sy);
    sy += 48;
  }

  y += 370;
  ctx.fillStyle = '#FAF6EB';
  ctx.font = isAr ? '26px "Tajawal", sans-serif' : '22px Georgia, serif';
  const evLines = wrapLines(ctx, isAr ? item.evidenceAr : item.evidenceEn, 860);
  for (const ln of evLines.slice(0, 4)) {
    ctx.fillText(ln, 540, y);
    y += 44;
  }

  ctx.fillStyle = 'rgba(247, 243, 232, 0.8)';
  ctx.font = '24px "Tajawal", sans-serif';
  ctx.fillText(isAr ? item.sourceRefAr : item.sourceRefEn, 540, 1185);

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 26px "Tajawal", sans-serif';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد — المعرفة الإسلامية الموثّقة' : 'Al-Zahid — Verified Islamic Knowledge',
    540,
    1255
  );

  const link = document.createElement('a');
  link.download = `al-zahid-${item.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printFatwaPdf(item: VerifiedFatwaRecord, isAr: boolean): void {
  const dir = isAr ? 'rtl' : 'ltr';
  const title = isAr ? item.questionAr : item.questionEn;
  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: "Amiri", "Tajawal", Georgia, serif; padding: 36px; color: #162422; line-height: 1.9; }
    h1 { color: #0D3532; margin: 0 0 12px; font-size: 24px; }
    .box { background: #F7F4EC; border: 1px solid #DFD5BC; border-radius: 10px; padding: 16px; margin: 14px 0; }
    .lbl { font-weight: bold; color: #8A6A2B; font-size: 14px; margin-bottom: 6px; }
    .footer { margin-top: 28px; font-size: 12px; color: #666; border-top: 1px solid #DDD; padding-top: 10px; text-align: center; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="box">
    <div class="lbl">${isAr ? 'خلاصة الحكم الشرعي' : 'Summary Ruling'}</div>
    <div><strong>${escapeHtml(isAr ? item.rulingSummaryAr : item.rulingSummaryEn)}</strong></div>
  </div>
  <p>${escapeHtml(isAr ? item.detailsAr : item.detailsEn)}</p>
  <div class="box">
    <div class="lbl">${isAr ? 'الدليل الشرعي' : 'Scriptural Evidence'}</div>
    <div>${escapeHtml(isAr ? item.evidenceAr : item.evidenceEn)}</div>
  </div>
  <div class="footer">${escapeHtml(isAr ? item.sourceRefAr : item.sourceRefEn)} — ${isAr ? 'موسوعة الزاهد' : 'Al-Zahid Encyclopedia'}</div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  window.setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1500);
    }
  }, 250);
}

export const VerifiedFatwasWorkspace: React.FC<VerifiedFatwasWorkspaceProps> = ({
  initialCategory = 'all',
  initialFatwaId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = FATWA_UI[locale] || FATWA_UI.en;
  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  const [authority, setAuthority] = useState<FatwaAuthorityId | 'all'>('all');
  const [category, setCategory] = useState<FatwaCategoryId | 'all'>(initialCategory);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedFatwaId, setSelectedFatwaId] = useState<string | null>(initialFatwaId || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialFatwaId) {
      setSelectedFatwaId(initialFatwaId);
    }
  }, [initialFatwaId]);

  useEffect(() => {
    setPage(1);
  }, [authority, category, query]);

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
        normalizeArabicText(item.sourceRefAr).includes(q) ||
        item.questionEn.toLowerCase().includes(qLow) ||
        item.rulingSummaryEn.toLowerCase().includes(qLow) ||
        item.detailsEn.toLowerCase().includes(qLow) ||
        item.sourceRefEn.toLowerCase().includes(qLow)
      );
    });
  }, [authority, category, query]);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return items.slice(start, start + PAGE_SIZE);
  }, [items, safePage]);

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

  // =========================================================================
  // LEVEL 2: DEDICATED SINGLE-FATWA READER PAGE (CLEAN FOCUS, FULL TOOLBAR)
  // =========================================================================
  if (activeFatwa) {
    const authMeta = FATWA_AUTHORITIES.find((a) => a.id === activeFatwa.authority);
    const catMeta = FATWA_CATEGORIES.find((c) => c.id === activeFatwa.category);
    const activeIdx = items.findIndex((x) => x.id === activeFatwa.id);
    const prevFatwa = activeIdx > 0 ? items[activeIdx - 1] : null;
    const nextFatwa = activeIdx >= 0 && activeIdx < items.length - 1 ? items[activeIdx + 1] : null;

    const speechText = isAr
      ? `السؤال: ${activeFatwa.questionAr}. خلاصة الحكم الشرعي: ${activeFatwa.rulingSummaryAr}. التفصيل: ${activeFatwa.detailsAr}. الدليل الشرعي: ${activeFatwa.evidenceAr}. المصدر: ${activeFatwa.sourceRefAr}.`
      : `Question: ${activeFatwa.questionEn}. Summary ruling: ${activeFatwa.rulingSummaryEn}. Details: ${activeFatwa.detailsEn}. Evidence: ${activeFatwa.evidenceEn}. Source: ${activeFatwa.sourceRefEn}.`;

    return (
      <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-3">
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
              {authMeta?.labels[locale] || authMeta?.en} · {catMeta?.labels[locale] || catMeta?.en}
            </span>
          </div>

          <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
            {isAr ? activeFatwa.questionAr : activeFatwa.questionEn}
          </h2>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <EditorialActionToolbar
            speechId={`verified-fatwa-reader-${activeFatwa.id}-${locale}`}
            speechText={speechText}
            speechLang={locale}
            voiceStyle="scholar"
            onCopy={() => handleCopy(activeFatwa)}
            copied={copiedId === activeFatwa.id}
            copyLabel={ui.copyLabel}
            copiedLabel={ui.copiedLabel}
            exportRowLabel={ui.exportRowLabel}
            onExportImage={() => downloadFatwaCardPng(activeFatwa, isAr)}
            exportImageLabel={ui.exportImage}
            onExportPdf={() => printFatwaPdf(activeFatwa, isAr)}
            exportPdfLabel={ui.exportPdf}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr
                    ? `فتوى موثّقة · ${authMeta?.ar || 'موسوعة الزاهد'}`
                    : `Verified Fatwa · ${authMeta?.en || 'Al-Zahid'}`,
                  mainText: isAr
                    ? `${activeFatwa.questionAr}\n\n${activeFatwa.rulingSummaryAr}`
                    : `${activeFatwa.questionEn}\n\n${activeFatwa.rulingSummaryEn}`,
                  source: isAr ? activeFatwa.sourceRefAr : activeFatwa.sourceRefEn,
                  isQuranText: false,
                },
                navigate
              )
            }
            openStudioLabel={ui.openStudio}
          />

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
                  <span>{ui.prevFatwa}</span>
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
                  <span>{ui.nextFatwa}</span>
                  <NextIcon className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // LEVEL 1: MULTI-ENCYCLOPEDIA DIRECTORY WITH AUTHORITY CARDS & PAGINATION
  // =========================================================================
  return (
    <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{ui.kicker}</span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold">
              {ui.heading} ({formatDigits(VERIFIED_FATWAS.length, isAr)} {ui.fatwasCountWord})
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 max-w-3xl leading-relaxed">
              {ui.subheading}
            </p>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' }}
            title={isAr ? 'موسوعة الفتاوى والأحكام الكبرى — الزاهد' : 'Grand Verified Fatwas — Al-Zahid'}
            variant="onDark"
          />
        </div>

        {/* Institutional Encyclopedias Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
          {FATWA_AUTHORITIES.map((authItem) => {
            const active = authority === authItem.id;
            const count =
              authItem.id === 'all'
                ? VERIFIED_FATWAS.length
                : VERIFIED_FATWAS.filter((f) => f.authority === authItem.id).length;
            const IconComp =
              authItem.id === 'grand_imam_tayeb'
                ? Compass
                : authItem.id === 'abroad_minorities'
                  ? Globe2
                  : authItem.id === 'international_academy'
                    ? Landmark
                    : ShieldCheck;

            return (
              <button
                key={authItem.id}
                type="button"
                onClick={() => setAuthority(authItem.id)}
                className={`text-start rounded-xl px-3 py-2.5 transition-all cursor-pointer border ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] border-[var(--zahed-gold)]'
                    : 'bg-white/10 text-white border-white/10 hover:bg-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold leading-snug">
                    <IconComp className="w-3.5 h-3.5 shrink-0" />
                    <span>{authItem.labels[locale] || authItem.en}</span>
                  </span>
                  <span
                    className={`text-[11px] font-bold tabular-nums shrink-0 ${
                      active ? 'text-[var(--zahed-midnight)]/80' : 'text-[var(--zahed-gold)]'
                    }`}
                  >
                    {formatDigits(count, isAr)}
                  </span>
                </div>
                <p
                  className={`text-[11px] mt-1 break-words leading-snug ${
                    active ? 'text-[var(--zahed-midnight)]/80' : 'text-white/70'
                  }`}
                >
                  {isAr ? authItem.subtitleAr : authItem.subtitleEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* 9 Subject Category Filter Bar */}
        <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-white/10">
          {FATWA_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            const count =
              cat.id === 'all'
                ? VERIFIED_FATWAS.filter((f) => authority === 'all' || f.authority === authority).length
                : VERIFIED_FATWAS.filter(
                    (f) =>
                      f.category === cat.id &&
                      (authority === 'all' || f.authority === authority)
                  ).length;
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
                {cat.labels[locale] || cat.en} ({formatDigits(count, isAr)})
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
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

          <div className="text-xs font-bold text-[var(--text-muted)] tabular-nums whitespace-nowrap">
            {ui.showingLabel} {formatDigits(items.length, isAr)} {ui.fatwasCountWord}
          </div>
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
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pageItems.map((item) => {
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
                        <span>{authMeta?.labels[locale] || authMeta?.en}</span>
                        <span aria-hidden="true">·</span>
                        <span>{catMeta?.labels[locale] || catMeta?.en}</span>
                      </div>

                      <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                        {isAr ? item.questionAr : item.questionEn}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                        {isAr ? item.rulingSummaryAr : item.rulingSummaryEn}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span className="text-[var(--text-muted)] font-normal break-words leading-snug max-w-[65%]">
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

            {totalPages > 1 && (
              <nav className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
                >
                  <BackIcon className="w-3.5 h-3.5" />
                  <span>{ui.prevPage}</span>
                </button>

                <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums">
                  {ui.pageLabel} {formatDigits(safePage, isAr)} / {formatDigits(totalPages, isAr)}
                </span>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span>{ui.nextPage}</span>
                  <NextIcon className="w-3.5 h-3.5" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
};
