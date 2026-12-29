import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Heart,
  Home,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  PATH_TO_ALLAH_GROUPS,
  PATH_TO_ALLAH_STATIONS,
  PATH_TO_ALLAH_UI_9,
  type PathStationGroupId,
  type PathToAllahStation,
} from '../../data/pathToAllahData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { recordReadingProgress } from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';

const COMPLETED_KEY = 'zahed_path_to_allah_read_v1';
const PAGE_SIZE = 6;

function loadCompletedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveCompletedIds(ids: string[]): void {
  try {
    window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

function buildStationSpeechSegments(
  station: PathToAllahStation,
  activeLocale: string
): SpeechSegment[] {
  const isAr = activeLocale === 'ar';
  const q = station.quranEvidence;
  const h = station.hadithEvidence;

  if (isAr) {
    return [
      {
        kind: 'tts',
        lang: 'ar',
        style: 'scholar',
        text: `المنزلة ${station.number}: ${station.title.ar}. ${station.subtitleAr}. القاعدة الذهبية: ${station.goldenRuleAr}. أولاً: الشاهد القرآني من ${q.surahNameAr}:`,
      },
      {
        kind: 'quran',
        ref: {
          surah: q.surah,
          fromAyah: q.ayah,
          toAyah: q.endAyah,
        },
      },
      {
        kind: 'tts',
        lang: 'ar',
        style: 'hadith',
        text: `ومن الهدي النبوي الصحيح عن ${h.narratorAr}: ${h.arabicText} (${h.sourceAr}).`,
      },
      {
        kind: 'tts',
        lang: 'ar',
        style: 'scholar',
        text: `${station.deepExpositionAr} خطوات السير العملية: ${station.practicalPillars
          .map((p) => `${p.titleAr}. ${p.detailAr}`)
          .join(' ')} التمرين القلبي اليومي: ${station.dailyHeartExerciseAr}. الدعاء المأثور: ${station.propheticDuaAr}.`,
      },
    ];
  }

  return [
    {
      kind: 'tts',
      lang: activeLocale,
      style: 'scholar',
      text: `Station ${station.number}: ${station.title[activeLocale as keyof typeof station.title] || station.title.en}. ${station.subtitleEn}. Golden Principle: ${station.goldenRuleEn}. Quranic evidence from ${q.surahNameEn}:`,
    },
    {
      kind: 'quran',
      ref: {
        surah: q.surah,
        fromAyah: q.ayah,
        toAyah: q.endAyah,
      },
    },
    {
      kind: 'tts',
      lang: activeLocale,
      style: 'scholar',
      text: `Meaning: ${q.translationEn}. Prophetic Hadith (${h.sourceEn}): ${h.translationEn}. ${station.deepExpositionEn} Daily Heart Exercise: ${station.dailyHeartExerciseEn}. Supplication: ${station.propheticDuaEn}.`,
    },
  ];
}

function wrapCanvasLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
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

function downloadPathCardPng(station: PathToAllahStation, isAr: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, '#0C2D2B');
  grad.addColorStop(0.55, '#123D3A');
  grad.addColorStop(1, '#071B19');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = 'rgba(202, 165, 92, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 996, 1266);

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 28px "Tajawal", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد · الطريق إلى الله وحبّ الله' : 'Al-Zahid · Path to Allah & Love of Allah',
    540,
    118
  );

  ctx.fillStyle = '#F7F3E8';
  ctx.font = 'bold 40px "Amiri", Georgia, serif';
  const titleLines = wrapCanvasLines(ctx, isAr ? station.title.ar : station.title.en, 880);
  let y = 195;
  for (const ln of titleLines.slice(0, 2)) {
    ctx.fillText(ln, 540, y);
    y += 58;
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(88, y + 20, 904, 240);
  ctx.strokeStyle = 'rgba(217, 182, 107, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, y + 20, 904, 240);

  ctx.fillStyle = '#F2D89B';
  ctx.font = isAr ? 'bold 34px "Amiri", Georgia, serif' : 'italic 26px Georgia, serif';
  const verseText = isAr
    ? `﴿${station.quranEvidence.verseTextAr}﴾`
    : station.quranEvidence.translationEn;
  const verseLines = wrapCanvasLines(ctx, verseText, 830);
  let qy = y + 88;
  for (const ln of verseLines.slice(0, 3)) {
    ctx.fillText(ln, 540, qy);
    qy += 52;
  }

  y += 320;
  ctx.fillStyle = '#FAF6EB';
  ctx.font = isAr ? '30px "Tajawal", sans-serif' : '24px Georgia, serif';
  const ruleLines = wrapCanvasLines(ctx, isAr ? station.goldenRuleAr : station.goldenRuleEn, 880);
  for (const ln of ruleLines.slice(0, 4)) {
    ctx.fillText(ln, 540, y);
    y += 48;
  }

  y += 32;
  ctx.fillStyle = '#E6D6B0';
  ctx.font = isAr ? '26px "Amiri", Georgia, serif' : 'italic 22px Georgia, serif';
  const duaLines = wrapCanvasLines(ctx, isAr ? station.propheticDuaAr : station.propheticDuaEn, 860);
  for (const ln of duaLines.slice(0, 3)) {
    ctx.fillText(ln, 540, y);
    y += 44;
  }

  ctx.fillStyle = 'rgba(247, 243, 232, 0.78)';
  ctx.font = '22px "Tajawal", sans-serif';
  ctx.fillText(
    isAr ? station.sourceBooksAr.slice(0, 72) : station.sourceBooksEn.slice(0, 72),
    540,
    1185
  );

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 26px "Tajawal", sans-serif';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد — المعرفة الإسلامية الموثّقة' : 'Al-Zahid — Verified Islamic Knowledge',
    540,
    1255
  );

  const link = document.createElement('a');
  link.download = `al-zahid-path-${station.id}.png`;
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

function printPathStationPdf(station: PathToAllahStation, isAr: boolean): void {
  const dir = isAr ? 'rtl' : 'ltr';
  const title = isAr ? station.title.ar : station.title.en;
  const q = station.quranEvidence;
  const h = station.hadithEvidence;

  const pillarsHtml = station.practicalPillars
    .map(
      (p) => `
      <div class="box">
        <div class="title">${escapeHtml(isAr ? p.titleAr : p.titleEn)}</div>
        <p>${escapeHtml(isAr ? p.detailAr : p.detailEn)}</p>
      </div>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: Georgia, "Amiri", "Tajawal", serif; color: #1c1917; padding: 36px; line-height: 1.85; max-width: 780px; margin: 0 auto; }
  h1 { font-size: 24px; color: #0f3834; margin-bottom: 6px; }
  .meta { font-size: 13px; color: #57534e; margin-bottom: 20px; border-bottom: 1px solid #d6d3d1; padding-bottom: 12px; }
  .box { border: 1px solid #d6d3d1; border-radius: 10px; padding: 14px 18px; margin-bottom: 14px; background: #fafaf9; }
  .title { font-weight: bold; color: #0f3834; margin-bottom: 4px; }
  .verse { font-size: 20px; color: #0f3834; text-align: center; }
  .ref { font-size: 12px; color: #78716c; margin-top: 6px; }
</style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="meta">${escapeHtml(isAr ? station.sourceBooksAr : station.sourceBooksEn)}</div>
  <div class="box">
    <div class="verse">﴿${escapeHtml(q.verseTextAr)}﴾</div>
    ${isAr ? '' : `<p>${escapeHtml(q.translationEn)}</p>`}
    <div class="ref">${escapeHtml(isAr ? `${q.surahNameAr} (${q.ayah})` : `${q.surahNameEn} (${q.surah}:${q.ayah})`)}</div>
  </div>
  <div class="box">
    <div class="title">${isAr ? 'القاعدة الذهبية' : 'Golden Principle'}</div>
    <p>${escapeHtml(isAr ? station.goldenRuleAr : station.goldenRuleEn)}</p>
  </div>
  <div class="box">
    <div class="title">${isAr ? 'الهدي النبوي الصحيح' : 'Authenticated Hadith'}</div>
    <p>${escapeHtml(isAr ? h.arabicText : h.translationEn)}</p>
    <div class="ref">${escapeHtml(isAr ? `${h.sourceAr} · ${h.gradeAr}` : `${h.sourceEn} · ${h.gradeEn}`)}</div>
  </div>
  <p>${escapeHtml(isAr ? station.deepExpositionAr : station.deepExpositionEn).replace(/\n/g, '<br/>')}</p>
  ${pillarsHtml}
  <div class="box">
    <div class="title">${isAr ? 'التمرين القلبي اليومي' : 'Daily Heart Exercise'}</div>
    <p>${escapeHtml(isAr ? station.dailyHeartExerciseAr : station.dailyHeartExerciseEn)}</p>
  </div>
  <div class="box">
    <div class="title">${isAr ? 'الدعاء المأثور' : 'Authenticated Supplication'}</div>
    <p>${escapeHtml(isAr ? station.propheticDuaAr : station.propheticDuaEn)}</p>
  </div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow?.document;
  if (doc) {
    doc.open();
    doc.write(html);
    doc.close();
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => iframe.remove(), 1200);
    }, 180);
  } else {
    iframe.remove();
  }
}

interface PathToAllahWorkspaceProps {
  initialStationId?: string;
  onBackToTazkiyah: () => void;
}

export const PathToAllahWorkspace: React.FC<PathToAllahWorkspaceProps> = ({
  initialStationId,
  onBackToTazkiyah,
}) => {
  const { locale, navigate } = useApp();
  const isAr = locale === 'ar';
  const ui = PATH_TO_ALLAH_UI_9[locale] || PATH_TO_ALLAH_UI_9.en;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const [selectedId, setSelectedId] = useState<string | null>(initialStationId || null);
  const [groupFilter, setGroupFilter] = useState<PathStationGroupId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompletedIds());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialStationId) {
      const normalized = initialStationId.replace(/^path-allah:/, '');
      const found = PATH_TO_ALLAH_STATIONS.find((s) => s.id === normalized);
      if (found) {
        setSelectedId(found.id);
      }
    }
  }, [initialStationId]);

  useEffect(() => {
    setPage(1);
  }, [groupFilter, searchQuery]);

  const selectedStation = useMemo(
    () => (selectedId ? PATH_TO_ALLAH_STATIONS.find((s) => s.id === selectedId) || null : null),
    [selectedId]
  );

  useEffect(() => {
    if (!selectedStation) return;
    recordReadingProgress({
      sectionId: 'tazkiyah',
      titleAr: selectedStation.title.ar,
      titleEn: selectedStation.title.en,
      subtitleAr: 'موسوعة الطريق إلى الله وحبّ الله',
      subtitleEn: 'Path to Allah & Love of Allah Encyclopedia',
      routePath: `/encyclopedia/tazkiyah?branch=path-allah:${selectedStation.id}`,
      itemId: `path-allah:${selectedStation.id}`,
    });
  }, [selectedStation]);

  const filteredStations = useMemo(() => {
    const qNorm = normalizeArabicText(searchQuery);
    const qLow = searchQuery.trim().toLowerCase();
    return PATH_TO_ALLAH_STATIONS.filter((st) => {
      if (groupFilter !== 'all' && st.groupId !== groupFilter) return false;
      if (!qLow) return true;
      const hayAr = normalizeArabicText(
        `${st.title.ar} ${st.subtitleAr} ${st.goldenRuleAr} ${st.deepExpositionAr} ${st.sourceBooksAr} ${st.keywords.join(' ')}`
      );
      const hayEn = `${st.title[locale] || ''} ${st.title.en} ${st.subtitleEn} ${st.goldenRuleEn} ${st.deepExpositionEn} ${st.sourceBooksEn}`.toLowerCase();
      return (qNorm.length > 0 && hayAr.includes(qNorm)) || hayEn.includes(qLow);
    });
  }, [groupFilter, searchQuery, locale]);

  const totalPages = Math.max(1, Math.ceil(filteredStations.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filteredStations.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredStations, safePage]
  );

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveCompletedIds(next);
      return next;
    });
  };

  // =========================================================================
  // LEVEL 2: FULL STATION EDITORIAL READER
  // =========================================================================
  if (selectedStation) {
    const idx = PATH_TO_ALLAH_STATIONS.findIndex((s) => s.id === selectedStation.id);
    const prevStation = idx > 0 ? PATH_TO_ALLAH_STATIONS[idx - 1] : null;
    const nextStation =
      idx >= 0 && idx < PATH_TO_ALLAH_STATIONS.length - 1
        ? PATH_TO_ALLAH_STATIONS[idx + 1]
        : null;
    const isCompleted = completedIds.includes(selectedStation.id);
    const q = selectedStation.quranEvidence;
    const h = selectedStation.hadithEvidence;
    const speechSegments = buildStationSpeechSegments(selectedStation, locale);
    const copyPayload = isAr
      ? `${selectedStation.title.ar}\n\n﴿${q.verseTextAr}﴾ (${q.surahNameAr}: ${q.ayah})\n\n${selectedStation.goldenRuleAr}\n\n${selectedStation.deepExpositionAr}\n\nالدعاء المأثور: ${selectedStation.propheticDuaAr}`
      : `${selectedStation.title[locale] || selectedStation.title.en}\n\n"${q.translationEn}" (${q.surahNameEn} ${q.surah}:${q.ayah})\n\n${selectedStation.goldenRuleEn}\n\n${selectedStation.deepExpositionEn}\n\nSupplication: ${selectedStation.propheticDuaEn}`;

    return (
      <div className="space-y-6" dir={isAr ? 'rtl' : 'ltr'}>
        {/* Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <BackArrow className="w-4 h-4" />
              <span>{ui.backToList}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs font-semibold text-[var(--text-secondary)] transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{ui.homeLabel}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <ShareDirectLinkButton
              route={{
                view: 'encyclopedia',
                slug: 'tazkiyah',
                branchId: `path-allah:${selectedStation.id}`,
              }}
              title={selectedStation.title[locale] || selectedStation.title.ar}
              compact
            />
            <button
              type="button"
              onClick={() => toggleCompleted(selectedStation.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-700 text-white'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? ui.completedWord : ui.markCompleted}</span>
            </button>
          </div>
        </div>

        {/* Station Editorial Header */}
        <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6">
          <header className="space-y-3 border-b border-[var(--border-hairline)] pb-5">
            <div className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
              {formatDigits(selectedStation.number, isAr)} / {formatDigits(PATH_TO_ALLAH_STATIONS.length, isAr)}
              <span className="mx-2">·</span>
              <span>{isAr ? selectedStation.sourceBooksAr : selectedStation.sourceBooksEn}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug text-balance">
              {selectedStation.title[locale] || (isAr ? selectedStation.title.ar : selectedStation.title.en)}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {isAr ? selectedStation.subtitleAr : selectedStation.subtitleEn}
            </p>
          </header>

          {/* Unified Audio, Copy, HD Card PNG, PDF & Studio Bar */}
          <EditorialActionToolbar
            speechId={`path-allah:${selectedStation.id}`}
            speechText={copyPayload}
            speechSegments={speechSegments}
            speechLang={locale}
            onCopy={() => {
              if (typeof navigator !== 'undefined' && navigator.clipboard) {
                navigator.clipboard.writeText(copyPayload).catch(() => {});
              }
              setCopiedId(selectedStation.id);
              setTimeout(() => setCopiedId((cur) => (cur === selectedStation.id ? null : cur)), 2000);
            }}
            copied={copiedId === selectedStation.id}
            copyLabel={isAr ? 'نسخ' : 'Copy'}
            copiedLabel={isAr ? 'تم النسخ' : 'Copied'}
            audioHint={ui.audioHint}
            onExportImage={() => downloadPathCardPng(selectedStation, isAr)}
            exportImageLabel={ui.exportImage}
            onExportPdf={() => printPathStationPdf(selectedStation, isAr)}
            exportPdfLabel={ui.exportPdf}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr ? 'موسوعة الطريق إلى الله وحبّ الله' : 'Path to Allah & Love of Allah',
                  mainText: isAr
                    ? `${selectedStation.title.ar}\n«${selectedStation.goldenRuleAr}»\n${selectedStation.propheticDuaAr}`
                    : `${selectedStation.title[locale] || selectedStation.title.en}\n"${selectedStation.goldenRuleEn}"`,
                  source: isAr ? selectedStation.sourceBooksAr : selectedStation.sourceBooksEn,
                },
                navigate
              )
            }
            openStudioLabel={isAr ? 'الاستوديو' : 'Studio'}
          />

          {/* Golden Principle */}
          <section className="rounded-2xl border border-[var(--zahed-gold)]/35 bg-[var(--zahed-gold)]/8 p-5 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">
              {ui.goldenRuleLabel}
            </div>
            <p className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-relaxed">
              {isAr ? selectedStation.goldenRuleAr : selectedStation.goldenRuleEn}
            </p>
          </section>

          {/* Verified Quranic Proof + Interactive Tafsir Button */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--accent-secondary)]">
                {ui.quranLabel}
              </span>
              <span className="text-xs text-[var(--text-muted)] tabular-nums">
                {isAr
                  ? `${q.surahNameAr} · آية ${formatDigits(q.ayah, true)}${q.endAyah ? `–${formatDigits(q.endAyah, true)}` : ''}`
                  : `${q.surahNameEn} · ${q.surah}:${q.ayah}${q.endAyah ? `–${q.endAyah}` : ''}`}
              </span>
            </div>
            <p
              dir="rtl"
              className="font-quran text-2xl sm:text-3xl leading-loose text-[var(--text-primary)] text-center py-2"
            >
              ﴿{q.verseTextAr}﴾
            </p>
            {!isAr && (
              <p className="text-sm italic text-[var(--text-secondary)] text-center">
                {q.translationEn}
              </p>
            )}
            <div className="pt-2 flex justify-center">
              <QuranVerseTafsirButton
                surah={q.surah}
                ayah={q.ayah}
                endAyah={q.endAyah}
                surahNameAr={q.surahNameAr}
                surahNameEn={q.surahNameEn}
                arabicText={q.verseTextAr}
                fallbackTranslationEn={q.translationEn}
              />
            </div>
          </section>

          {/* Authenticated Prophetic Hadith */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-emerald-800 dark:text-emerald-300">
                {ui.hadithLabel}
              </span>
              <span className="text-[var(--text-muted)]">
                {isAr ? `${h.sourceAr} · ${h.gradeAr}` : `${h.sourceEn} · ${h.gradeEn}`}
              </span>
            </div>
            <p className="font-editorial text-base sm:text-lg text-[var(--text-primary)] leading-loose">
              {isAr ? h.arabicText : h.translationEn}
            </p>
            {isAr && (
              <p className="text-xs text-[var(--text-muted)]">
                الراوي: {h.narratorAr}
              </p>
            )}
          </section>

          {/* In-Depth Exposition */}
          <section className="space-y-3 max-w-3xl">
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {ui.expositionLabel}
            </h2>
            {(isAr ? selectedStation.deepExpositionAr : selectedStation.deepExpositionEn)
              .split('\n\n')
              .map((para, i) => (
                <p
                  key={i}
                  className="text-base text-[var(--text-secondary)] leading-loose"
                >
                  {para}
                </p>
              ))}
          </section>

          {/* Practical Pillars */}
          <section className="space-y-3.5 pt-2 border-t border-[var(--border-hairline)]">
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {ui.pillarsLabel}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedStation.practicalPillars.map((pillar, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-1.5"
                >
                  <h3 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                    {isAr ? pillar.titleAr : pillar.titleEn}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isAr ? pillar.detailAr : pillar.detailEn}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Daily Heart Exercise & Supplication */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-hairline)]">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                {ui.exerciseLabel}
              </div>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                {isAr ? selectedStation.dailyHeartExerciseAr : selectedStation.dailyHeartExerciseEn}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
              <div className="text-xs font-bold text-[var(--accent-secondary)]">
                {ui.duaLabel}
              </div>
              <p className="font-editorial text-base sm:text-lg text-[var(--text-primary)] leading-loose">
                {isAr ? selectedStation.propheticDuaAr : selectedStation.propheticDuaEn}
              </p>
            </div>
          </section>

          {/* Al-Azhar Guardrail & Scholar / 99 Names Bridges */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[var(--text-muted)]">
                {ui.guardrailLabel}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {isAr ? selectedStation.guardrailNoteAr : selectedStation.guardrailNoteEn}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() =>
                  navigate({
                    view: 'scholar',
                    scholarId: selectedStation.scholarBridge.scholarId,
                    volumeId: selectedStation.scholarBridge.volumeId,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {isAr
                    ? selectedStation.scholarBridge.labelAr
                    : selectedStation.scholarBridge.labelEn}
                </span>
              </button>

              {selectedStation.relatedNameNumber && (
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      view: 'encyclopedia',
                      slug: 'aqidah',
                      branchId: `asma:${selectedStation.relatedNameNumber}`,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <Sun className="w-4 h-4 text-[var(--accent-secondary)]" />
                  <span>{ui.openAsmaBtn}</span>
                </button>
              )}
            </div>
          </section>

          {/* Previous / Next Station */}
          <nav className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
            {prevStation ? (
              <button
                type="button"
                onClick={() => setSelectedId(prevStation.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                <BackArrow className="w-4 h-4" />
                <span className="break-words leading-snug max-w-[220px] sm:max-w-xs">
                  {ui.prevStation}: {prevStation.title[locale] || prevStation.title.ar}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextStation && (
              <button
                type="button"
                onClick={() => setSelectedId(nextStation.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold hover:opacity-95 cursor-pointer"
              >
                <span className="break-words leading-snug max-w-[220px] sm:max-w-xs">
                  {ui.nextStation}: {nextStation.title[locale] || nextStation.title.ar}
                </span>
                <ForwardArrow className="w-4 h-4" />
              </button>
            )}
          </nav>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: STATIONS INDEX (PAGINATED, FILTERABLE, 9 LANGUAGES)
  // =========================================================================
  const completedCount = completedIds.filter((id) =>
    PATH_TO_ALLAH_STATIONS.some((s) => s.id === id)
  ).length;

  return (
    <div className="space-y-6" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Top Return Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToTazkiyah}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>{ui.backToTazkiyah}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.homeLabel}</span>
          </button>
        </div>

        <ShareDirectLinkButton
          route={{ view: 'encyclopedia', slug: 'tazkiyah', branchId: 'path-to-allah' }}
          title={ui.title}
          compact
        />
      </div>

      {/* Editorial Hero */}
      <section className="rounded-3xl bg-[var(--zahed-petrol)] text-white p-6 sm:p-8 border border-[var(--zahed-gold)]/25 space-y-4">
        <div className="text-xs font-semibold text-[var(--zahed-gold-soft)]">
          {ui.kicker}
        </div>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug text-balance">
          {ui.title}
        </h1>
        <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-3xl">
          {ui.subtitle}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/15 text-xs text-white/80 tabular-nums">
          <span>{ui.stationsCount}</span>
          <span aria-hidden="true">·</span>
          <span>
            {formatDigits(completedCount, isAr)} / {formatDigits(PATH_TO_ALLAH_STATIONS.length, isAr)}{' '}
            {ui.completedWord}
          </span>
        </div>
      </section>

      {/* Search & Group Filter Controls */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setGroupFilter('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              groupFilter === 'all'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            {ui.allGroups}
          </button>
          {PATH_TO_ALLAH_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                groupFilter === g.id
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              {g.label[locale] || g.label.en}
            </button>
          ))}
        </div>
      </section>

      {/* Stations Grid */}
      {pageItems.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {ui.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pageItems.map((station) => {
            const done = completedIds.includes(station.id);
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => setSelectedId(station.id)}
                className="group text-start rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] tabular-nums">
                    <span>
                      {formatDigits(station.number, isAr)} ·{' '}
                      {isAr ? station.quranEvidence.surahNameAr : station.quranEvidence.surahNameEn}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {ui.completedWord}
                      </span>
                    )}
                  </div>
                  <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                    {station.title[locale] || (isAr ? station.title.ar : station.title.en)}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {isAr ? station.subtitleAr : station.subtitleEn}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] break-words leading-snug pt-1 border-t border-[var(--border-hairline)]">
                    {isAr ? station.sourceBooksAr : station.sourceBooksEn}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                  <BookOpenCheck className="w-4 h-4" />
                  <span>{ui.readStation}</span>
                  <ForwardArrow className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Clean Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={`min-w-[40px] h-10 px-3 rounded-xl text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                safePage === p
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              {ui.pageLabel} {formatDigits(p, isAr)}
            </button>
          ))}
        </div>
      )}

      {/* Quick Classical Library Companion Strip */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
          <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
          <span>{ui.sourceBooksLabel}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate({ view: 'scholar', scholarId: 'ibn-qayyim' })}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{isAr ? 'مدارج السالكين وطريق الهجرتين والداء والدواء (ابن القيّم)' : 'Madarij, Tariq al-Hijratayn & Al-Da’ wa al-Dawa’'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              navigate({
                view: 'scholar',
                scholarId: 'abu-hamid-ghazali',
                volumeId: 'ghazali-hujjat-v7-ihya-munjiyat',
              })
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{isAr ? 'إحياء علوم الدين (الأرباع الأربعة وكتاب المحبّة)' : 'Ihya’ Ulum al-Din (4 Quarters & Book of Love)'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'aqidah', branchId: 'aqidah-asma' })}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
          >
            <Sun className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{isAr ? 'موسوعة أسماء الله الحسنى الـ ٩٩' : '99 Beautiful Names of Allah'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
