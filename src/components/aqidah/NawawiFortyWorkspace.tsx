import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  Copy,
  Palette,
  Search,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NAWAWI_FORTY_EXPLAINED, type NawawiFortyItem } from '../../data/nawawiFortyData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { recordReadingProgress } from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';

interface NawawiFortyWorkspaceProps {
  initialHadithNumber?: number;
}

function downloadNawawiCardPng(item: NawawiFortyItem, isAr: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, '#0D2F2D');
  grad.addColorStop(0.55, '#123F3C');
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
    isAr
      ? `الأربعون النووية · الحديث ${formatDigits(item.number, true)}`
      : `Al-Nawawi’s Forty Hadith · #${item.number}`,
    540,
    118
  );

  ctx.fillStyle = '#F7F3E8';
  ctx.font = 'bold 46px "Amiri", Georgia, serif';
  ctx.fillText(isAr ? item.titleAr : item.titleEn, 540, 200);

  const body = isAr ? item.textAr : item.textEn;
  const words = body.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  ctx.font = isAr ? '34px "Amiri", Georgia, serif' : '28px Georgia, serif';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 880 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  let y = 300;
  ctx.fillStyle = '#FAF6EB';
  for (const ln of lines.slice(0, 15)) {
    ctx.fillText(ln, 540, y);
    y += 52;
  }

  ctx.fillStyle = 'rgba(247, 243, 232, 0.78)';
  ctx.font = '24px "Tajawal", sans-serif';
  ctx.fillText(item.sourceAr, 540, 1185);
  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 26px "Tajawal", sans-serif';
  ctx.fillText(isAr ? 'موسوعة الزاهد — المعرفة الإسلامية الموثّقة' : 'Al-Zahid Encyclopedia', 540, 1255);

  const link = document.createElement('a');
  link.download = `al-zahid-nawawi-${item.number}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function printNawawiHadithPdf(item: NawawiFortyItem, isAr: boolean): void {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${isAr ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <title>${esc(isAr ? item.titleAr : item.titleEn)}</title>
  <style>
    body { font-family: "Amiri", "Tajawal", Georgia, serif; padding: 36px; color: #162422; line-height: 1.9; }
    h1 { color: #0D3532; margin: 0 0 8px; font-size: 26px; }
    .meta { color: #8A6A2B; font-size: 14px; font-weight: bold; margin-bottom: 18px; }
    .box { background: #F7F4EC; border: 1px solid #DFD5BC; border-radius: 12px; padding: 18px; margin: 14px 0; font-size: 18px; }
    .footer { margin-top: 26px; font-size: 12px; color: #666; border-top: 1px solid #DDD; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="meta">${esc(isAr ? `الأربعون النووية · الحديث رقم ${formatDigits(item.number, true)} · ${item.narratorAr}` : `Al-Nawawi’s Forty · Hadith #${item.number}`)}</div>
  <h1>${esc(isAr ? item.titleAr : item.titleEn)}</h1>
  <div class="box">${esc(isAr ? item.textAr : item.textEn)}</div>
  <div class="box"><strong>${isAr ? 'الشرح الميسّر:' : 'Commentary:'}</strong> ${esc(isAr ? item.explanationAr : item.explanationEn)}</div>
  <div class="footer">${esc(item.sourceAr)} · ${isAr ? 'موسوعة الزاهد' : 'Al-Zahid Encyclopedia'}</div>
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

export const NawawiFortyWorkspace: React.FC<NawawiFortyWorkspaceProps> = ({
  initialHadithNumber,
}) => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [query, setQuery] = useState('');
  const [selectedNum, setSelectedNum] = useState<number | null>(
    initialHadithNumber ?? null
  );
  const [copiedNum, setCopiedNum] = useState<number | null>(null);

  useEffect(() => {
    setSelectedNum(initialHadithNumber ?? null);
  }, [initialHadithNumber]);

  const items = useMemo(() => {
    const q = normalizeArabicText(query.trim());
    const qLow = query.trim().toLowerCase();
    if (!q) return NAWAWI_FORTY_EXPLAINED;
    return NAWAWI_FORTY_EXPLAINED.filter(
      (item) =>
        normalizeArabicText(item.titleAr).includes(q) ||
        normalizeArabicText(item.textAr).includes(q) ||
        normalizeArabicText(item.explanationAr).includes(q) ||
        item.titleEn.toLowerCase().includes(qLow) ||
        String(item.number) === query.trim()
    );
  }, [query]);

  const selectedItem = useMemo(
    () =>
      selectedNum !== null
        ? NAWAWI_FORTY_EXPLAINED.find((h) => h.number === selectedNum) || null
        : null,
    [selectedNum]
  );

  // Scroll to top & record cloud reading progress whenever a dedicated Hadith opens
  useEffect(() => {
    if (!selectedItem) return;
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    recordReadingProgress({
      sectionId: 'aqidah',
      titleAr: `الأربعون النووية (${formatDigits(selectedItem.number, true)}): ${selectedItem.titleAr}`,
      titleEn: `Al-Nawawi’s 40 (#${selectedItem.number}): ${selectedItem.titleEn}`,
      subtitleAr: `العقيدة وعلوم الدين · ${selectedItem.narratorAr}`,
      subtitleEn: `Creed & Sciences · Al-Nawawi’s Forty Hadith`,
      routePath: `/aqidah?branch=nawawi-${selectedItem.number}`,
      itemId: `nawawi-${selectedItem.number}`,
    });
  }, [selectedItem]);

  const openHadith = (num: number) => {
    setSelectedNum(num);
    navigate({ view: 'encyclopedia', slug: 'aqidah', branchId: `nawawi-${num}` });
  };

  const backToList = () => {
    setSelectedNum(null);
    navigate({ view: 'encyclopedia', slug: 'aqidah', branchId: 'nawawi' });
  };

  const handleCopy = async (item: NawawiFortyItem) => {
    const text = isAr
      ? `الحديث ${formatDigits(item.number, true)} من الأربعين النووية — ${item.titleAr}\n${item.narratorAr}: ${item.textAr}\nالشرح: ${item.explanationAr}\n(${item.sourceAr})`
      : `Hadith #${item.number} (Al-Nawawi’s Forty) — ${item.titleEn}\n${item.textEn}\nExplanation: ${item.explanationEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNum(item.number);
      window.setTimeout(() => setCopiedNum((c) => (c === item.number ? null : c)), 1800);
    } catch {
      // ignore
    }
  };

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const PrevIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  // =========================================================================
  // DEDICATED FULL-FOCUS SINGLE HADITH READER PAGE
  // =========================================================================
  if (selectedItem) {
    const idx = NAWAWI_FORTY_EXPLAINED.findIndex((h) => h.number === selectedItem.number);
    const prevHadith = idx > 0 ? NAWAWI_FORTY_EXPLAINED[idx - 1] : null;
    const nextHadith =
      idx >= 0 && idx < NAWAWI_FORTY_EXPLAINED.length - 1
        ? NAWAWI_FORTY_EXPLAINED[idx + 1]
        : null;

    return (
      <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5 shadow-xs">
        {/* Top Back to List + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={backToList}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
          >
            <BackIcon className="w-4 h-4" />
            <span>{isAr ? 'الرجوع لقائمة الأربعين النووية' : 'Back to 40 Hadith List'}</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!prevHadith}
              onClick={() => prevHadith && openHadith(prevHadith.number)}
              className="min-h-[36px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
            >
              <PrevIcon className="w-3.5 h-3.5" />
              <span>{isAr ? 'السابق' : 'Prev'}</span>
            </button>
            <span className="px-2 text-xs font-bold text-[var(--text-muted)] tabular-nums">
              {formatDigits(selectedItem.number, isAr)} /{' '}
              {formatDigits(NAWAWI_FORTY_EXPLAINED.length, isAr)}
            </span>
            <button
              type="button"
              disabled={!nextHadith}
              onClick={() => nextHadith && openHadith(nextHadith.number)}
              className="min-h-[36px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
            >
              <span>{isAr ? 'التالي' : 'Next'}</span>
              <NextIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* TOP ACTION TOOLBAR — STANDARD 2-ROW LAYOUT (ROW 1: LISTEN + COPY, ROW 2: IMAGE · PDF · STUDIO) */}
        <EditorialActionToolbar
          speechId={`nawawi-40-${selectedItem.number}-${lang}`}
          speechText={
            isAr
              ? `الحديث رقم ${selectedItem.number}: ${selectedItem.titleAr}. ${selectedItem.narratorAr}. ${selectedItem.textAr}. الشرح الميسر: ${selectedItem.explanationAr}`
              : `Hadith ${selectedItem.number}: ${selectedItem.titleEn}. ${selectedItem.textEn}. Commentary: ${selectedItem.explanationEn}`
          }
          speechLang={isAr ? 'ar' : 'en'}
          voiceStyle="hadith"
          onCopy={() => handleCopy(selectedItem)}
          copied={copiedNum === selectedItem.number}
          copyLabel={isAr ? 'نسخ' : 'Copy'}
          copiedLabel={isAr ? 'تم النسخ' : 'Copied'}
          exportRowLabel={isAr ? 'حفظ وتصدير:' : 'Export:'}
          onExportImage={() => downloadNawawiCardPng(selectedItem, isAr)}
          exportImageLabel={isAr ? 'كصورة' : 'Image'}
          onExportPdf={() => printNawawiHadithPdf(selectedItem, isAr)}
          exportPdfLabel="PDF"
          onOpenStudio={() =>
            queueStudioCardAndNavigate(
              {
                kicker: isAr
                  ? `الأربعون النووية (حديث ${formatDigits(selectedItem.number, true)}) · الزاهد`
                  : `Al-Nawawi’s Forty (#${selectedItem.number}) · Al-Zahid`,
                mainText: isAr ? selectedItem.textAr : selectedItem.textEn,
                source: selectedItem.sourceAr,
                isQuranText: false,
                lockedContent: true,
              },
              navigate
            )
          }
          openStudioLabel={isAr ? 'الاستوديو' : 'Studio'}
        />

        {/* Hadith Heading */}
        <header className="space-y-1">
          <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
            {isAr
              ? `الحديث رقم ${formatDigits(selectedItem.number, true)} · ${selectedItem.narratorAr}`
              : `Hadith #${selectedItem.number}`}
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            {isAr ? selectedItem.titleAr : selectedItem.titleEn}
          </h2>
        </header>

        {/* Verbatim Hadith Text */}
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-6">
          <p
            dir={isAr ? 'rtl' : 'ltr'}
            className={
              isAr
                ? 'font-scripture text-xl sm:text-2xl leading-[2.1] text-[var(--text-primary)]'
                : 'text-base sm:text-lg leading-relaxed text-[var(--text-primary)]'
            }
          >
            {isAr ? selectedItem.textAr : selectedItem.textEn}
          </p>
        </div>

        {/* Explained Commentary */}
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 text-sm sm:text-base text-[var(--text-primary)] leading-[1.9]">
          <strong className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            {isAr ? 'الشرح الميسّر: ' : 'Commentary: '}
          </strong>
          {isAr ? selectedItem.explanationAr : selectedItem.explanationEn}
        </div>

        <div className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
          <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
          <span>{selectedItem.sourceAr}</span>
        </div>
      </section>
    );
  }

  // =========================================================================
  // CLEAN TOPIC LIST VIEW (Tapping any Hadith opens its standalone page)
  // =========================================================================
  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[var(--zahed-gold)]">
            {isAr
              ? 'الإمام يحيى بن شرف النووي رحمه الله · العقيدة والزهد'
              : 'Imam Yahya ibn Sharaf an-Nawawi · Faith & Spirituality'}
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold">
            {isAr ? 'الأربعون النووية مشروحة' : 'Al-Nawawi’s Forty Hadith Explained'}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 max-w-2xl leading-relaxed">
            {isAr
              ? 'اضغط على أي حديث ليُفتح في صفحته المستقلة كاملةً بالنص والشرح الميسّر والتخريج والقراءة الصوتية.'
              : 'Select any Hadith to open its dedicated full-focus page with commentary, grading, and human voice narration.'}
          </p>
        </div>

        <ShareDirectLinkButton
          route={{ view: 'encyclopedia', slug: 'aqidah', branchId: 'nawawi' }}
          title={
            isAr
              ? 'الأربعون النووية مشروحة — الزاهد'
              : 'Al-Nawawi’s Forty Hadith — Al-Zahid'
          }
          variant="onDark"
        />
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
            placeholder={
              isAr ? 'ابحث في الأربعين النووية...' : 'Search Al-Nawawi’s Forty Hadith...'
            }
            className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {items.map((item) => (
            <button
              key={item.number}
              type="button"
              onClick={() => openHadith(item.number)}
              className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-2.5 hover:border-[var(--accent-gold)] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                  {isAr
                    ? `الحديث رقم ${formatDigits(item.number, true)} · ${item.narratorAr}`
                    : `Hadith #${item.number}`}
                </div>
                <h3 className="font-editorial text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] break-words leading-snug leading-relaxed">
                  {isAr ? item.textAr : item.textEn}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                <span className="text-[var(--text-muted)] font-normal break-words leading-snug max-w-[65%]">
                  {item.sourceAr}
                </span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  <span>{isAr ? 'اقرأ الشرح' : 'Read'}</span>
                  <NextIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
