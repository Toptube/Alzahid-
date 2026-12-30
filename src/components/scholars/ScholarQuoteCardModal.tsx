import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Palette,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import type { AppLocale } from '../../i18n/languages';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

export interface ScholarQuoteCardPayload {
  scholarName: string;
  scholarEpithet?: string;
  quoteText: string;
  quoteTextAr?: string;
  sourceLine: string;
  isQuranText?: boolean;
}

interface ScholarQuoteCardModalProps {
  payload: ScholarQuoteCardPayload | null;
  onClose: () => void;
}

type CardTheme = 'emerald' | 'parchment';
type CardFormat = 'square' | 'portrait';

const QUOTE_MODAL_COPY: Record<
  AppLocale,
  {
    modalTitle: string;
    emeraldTheme: string;
    parchmentTheme: string;
    squareFmt: string;
    portraitFmt: string;
    downloadPng: string;
    copyText: string;
    copied: string;
    openStudio: string;
    closeBtn: string;
    kicker: string;
    footerSeal: string;
  }
> = {
  ar: {
    modalTitle: 'بطاقة اقتباس من مكتبة كبار العلماء',
    emeraldTheme: 'بترولي وذهبي',
    parchmentTheme: 'ورق تراثي',
    squareFmt: 'مربع (١:١)',
    portraitFmt: 'طولي (٤:٥)',
    downloadPng: 'تنزيل البطاقة (PNG)',
    copyText: 'نسخ الاقتباس',
    copied: 'تم النسخ ✓',
    openStudio: 'تخصيص في الاستوديو',
    closeBtn: 'إغلاق',
    kicker: 'الزاهد · مكتبة كبار العلماء',
    footerSeal: 'موثّق وفق منهج الأزهر الشريف · موسوعة المعرفة الإسلامية',
  },
  en: {
    modalTitle: 'Grand Scholars Quote Card',
    emeraldTheme: 'Emerald & Gold',
    parchmentTheme: 'Archival Ivory',
    squareFmt: 'Square (1:1)',
    portraitFmt: 'Portrait (4:5)',
    downloadPng: 'Download HD PNG',
    copyText: 'Copy Quote',
    copied: 'Copied ✓',
    openStudio: 'Customize in Studio',
    closeBtn: 'Close',
    kicker: 'AL-ZAHID · GRAND SCHOLARS LIBRARY',
    footerSeal: 'Verified per Al-Azhar Al-Sharif Methodology · Al-Zahid Encyclopedia',
  },
  es: {
    modalTitle: 'Tarjeta de Cita — Grandes Sabios',
    emeraldTheme: 'Esmeralda y Oro',
    parchmentTheme: 'Marfil Clásico',
    squareFmt: 'Cuadrada (1:1)',
    portraitFmt: 'Vertical (4:5)',
    downloadPng: 'Descargar PNG (HD)',
    copyText: 'Copiar cita',
    copied: 'Copiado ✓',
    openStudio: 'Editar en el Estudio',
    closeBtn: 'Cerrar',
    kicker: 'AL-ZAHID · BIBLIOTECA DE GRANDES SABIOS',
    footerSeal: 'Verificado según la metodología de Al-Azhar · Enciclopedia Al-Zahid',
  },
  fr: {
    modalTitle: 'Carte de Citation — Grands Savants',
    emeraldTheme: 'Émeraude & Or',
    parchmentTheme: 'Ivoire Archival',
    squareFmt: 'Carré (1:1)',
    portraitFmt: 'Portrait (4:5)',
    downloadPng: 'Télécharger PNG (HD)',
    copyText: 'Copier la citation',
    copied: 'Copié ✓',
    openStudio: 'Ouvrir le Studio',
    closeBtn: 'Fermer',
    kicker: 'AL-ZAHID · BIBLIOTHÈQUE DES GRANDS SAVANTS',
    footerSeal: 'Vérifié selon Al-Azhar Al-Sharif · Encyclopédie Al-Zahid',
  },
  nl: {
    modalTitle: 'Citaatkaart — Grote Geleerden',
    emeraldTheme: 'Smaragd & Goud',
    parchmentTheme: 'Archief Ivoor',
    squareFmt: 'Vierkant (1:1)',
    portraitFmt: 'Staand (4:5)',
    downloadPng: 'Download HD PNG',
    copyText: 'Kopieer citaat',
    copied: 'Gekopieerd ✓',
    openStudio: 'Open Studio',
    closeBtn: 'Sluiten',
    kicker: 'AL-ZAHID · BIBLIOTHEEK GROTE GELEERDEN',
    footerSeal: 'Geverifieerd volgens Al-Azhar · Al-Zahid Encyclopedie',
  },
  de: {
    modalTitle: 'Zitatkarte — Große Gelehrte',
    emeraldTheme: 'Smaragd & Gold',
    parchmentTheme: 'Archiv-Elfenbein',
    squareFmt: 'Quadrat (1:1)',
    portraitFmt: 'Hochformat (4:5)',
    downloadPng: 'HD-PNG laden',
    copyText: 'Zitat kopieren',
    copied: 'Kopiert ✓',
    openStudio: 'Im Studio öffnen',
    closeBtn: 'Schließen',
    kicker: 'AL-ZAHID · BIBLIOTHEK GROSSER GELEHRTER',
    footerSeal: 'Geprüft nach Al-Azhar-Methodik · Al-Zahid Enzyklopädie',
  },
  tr: {
    modalTitle: 'Alıntı Kartı — Büyük Âlimler',
    emeraldTheme: 'Zümrüt ve Altın',
    parchmentTheme: 'Arşiv Fildişi',
    squareFmt: 'Kare (1:1)',
    portraitFmt: 'Dikey (4:5)',
    downloadPng: 'HD PNG İndir',
    copyText: 'Alıntıyı Kopyala',
    copied: 'Kopyalandı ✓',
    openStudio: 'Stüdyoda Aç',
    closeBtn: 'Kapat',
    kicker: 'EL-ZAHİD · BÜYÜK ÂLİMLER KÜTÜPHANESİ',
    footerSeal: 'El-Ezher Metodolojisiyle Doğrulanmıştır · El-Zahid Ansiklopedisi',
  },
  id: {
    modalTitle: 'Kartu Kutipan — Ulama Besar',
    emeraldTheme: 'Zamrud & Emas',
    parchmentTheme: 'Gading Klasik',
    squareFmt: 'Persegi (1:1)',
    portraitFmt: 'Potret (4:5)',
    downloadPng: 'Unduh PNG (HD)',
    copyText: 'Salin Kutipan',
    copied: 'Tersalin ✓',
    openStudio: 'Buka di Studio',
    closeBtn: 'Tutup',
    kicker: 'AL-ZAHID · PERPUSTAKAAN ULAMA BESAR',
    footerSeal: 'Terverifikasi sesuai Metodologi Al-Azhar · Ensiklopedia Al-Zahid',
  },
  it: {
    modalTitle: 'Scheda Citazione — Grandi Studiosi',
    emeraldTheme: 'Smeraldo e Oro',
    parchmentTheme: 'Avorio Archivio',
    squareFmt: 'Quadrato (1:1)',
    portraitFmt: 'Verticale (4:5)',
    downloadPng: 'Scarica PNG (HD)',
    copyText: 'Copia citazione',
    copied: 'Copiato ✓',
    openStudio: 'Apri nello Studio',
    closeBtn: 'Chiudi',
    kicker: 'AL-ZAHID · BIBLIOTECA DEI GRANDI STUDIOSI',
    footerSeal: 'Verificato secondo Al-Azhar · Enciclopedia Al-Zahid',
  },
};

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length + 4) {
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[.,؛،:]+$/, '')}…`;
  }
  return lines;
}

export const ScholarQuoteCardModal: React.FC<ScholarQuoteCardModalProps> = ({
  payload,
  onClose,
}) => {
  const { locale, navigate } = useApp();
  const isRtl = locale === 'ar';
  const ui = QUOTE_MODAL_COPY[locale] || QUOTE_MODAL_COPY.en;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const modalOpen = Boolean(payload);
  useBodyScrollLock(modalOpen);
  useContainedScroll(modalScrollRef, modalOpen);
  const [cardTheme, setCardTheme] = useState<CardTheme>('emerald');
  const [cardFormat, setCardFormat] = useState<CardFormat>('square');
  const [copied, setCopied] = useState(false);

  const dims = useMemo(
    () => (cardFormat === 'portrait' ? { w: 1080, h: 1350 } : { w: 1080, h: 1080 }),
    [cardFormat]
  );

  useEffect(() => {
    if (!payload) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [payload, onClose]);

  useEffect(() => {
    if (!payload || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h } = dims;
    canvas.width = w;
    canvas.height = h;

    const isEmerald = cardTheme === 'emerald';
    const bgTop = isEmerald ? '#0D3839' : '#FCF9F2';
    const bgBottom = isEmerald ? '#072224' : '#F3EBDC';
    const primaryText = isEmerald ? '#FAF6EE' : '#122E30';
    const mutedText = isEmerald ? 'rgba(250, 246, 238, 0.78)' : '#4A5D5E';
    const goldColor = isEmerald ? '#D9B166' : '#9B752E';
    const goldSoft = isEmerald ? 'rgba(217, 177, 102, 0.36)' : 'rgba(155, 117, 46, 0.35)';

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, bgTop);
    grad.addColorStop(1, bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial top highlight
    const glow = ctx.createRadialGradient(w / 2, h * 0.28, 40, w / 2, h * 0.28, w * 0.58);
    glow.addColorStop(
      0,
      isEmerald ? 'rgba(217, 177, 102, 0.14)' : 'rgba(15, 61, 62, 0.06)'
    );
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Outer & inner archival gold frame
    ctx.strokeStyle = goldColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, w - 84, h - 84);

    ctx.strokeStyle = goldSoft;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(58, 58, w - 116, h - 116);

    // Subtle diamond corner ornaments
    const drawDiamond = (cx: number, cy: number, r: number) => {
      ctx.save();
      ctx.fillStyle = goldColor;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx - r, cy);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawDiamond(58, 58, 7);
    drawDiamond(w - 58, 58, 7);
    drawDiamond(58, h - 58, 7);
    drawDiamond(w - 58, h - 58, 7);

    const fontStack = isRtl
      ? '"Amiri", "Cairo", "Noto Naskh Arabic", serif'
      : '"Georgia", "Times New Roman", serif';
    const sansStack = isRtl
      ? '"Cairo", "Tajawal", sans-serif'
      : '"Inter", "Segoe UI", sans-serif';

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = isRtl ? 'rtl' : 'ltr';

    // Top Kicker
    ctx.fillStyle = goldColor;
    ctx.font = `700 24px ${sansStack}`;
    ctx.fillText(ui.kicker, w / 2, 118);

    // Top divider
    ctx.strokeStyle = goldSoft;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 140, 152);
    ctx.lineTo(w / 2 + 140, 152);
    ctx.stroke();

    // Decorative quote emblem
    ctx.fillStyle = goldColor;
    ctx.font = `700 68px ${fontStack}`;
    ctx.fillText(isRtl ? '«' : '“', w / 2, cardFormat === 'portrait' ? 236 : 210);

    // Quote text with adaptive size so text NEVER overlaps
    const quoteClean = payload.quoteText.trim();
    const len = quoteClean.length;
    const baseSize =
      len > 260 ? 32 : len > 180 ? 37 : len > 110 ? 43 : 48;
    const lineHeight = Math.round(baseSize * (isRtl ? 1.62 : 1.48));
    const maxTextWidth = w - 180;
    const maxLines = cardFormat === 'portrait' ? 11 : 8;

    ctx.fillStyle = primaryText;
    ctx.font = `700 ${baseSize}px ${fontStack}`;
    const quoteLines = wrapCanvasLines(ctx, quoteClean, maxTextWidth, maxLines);

    const quoteAreaTop = cardFormat === 'portrait' ? 286 : 254;
    const quoteAreaBottom = h - 300;
    const totalBlockH = quoteLines.length * lineHeight;
    let startY = quoteAreaTop + Math.max(0, (quoteAreaBottom - quoteAreaTop - totalBlockH) / 2) + lineHeight / 2;

    for (const line of quoteLines) {
      ctx.fillText(line, w / 2, startY);
      startY += lineHeight;
    }

    // Scholar attribution divider
    const attrTop = h - 256;
    ctx.strokeStyle = goldColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 90, attrTop);
    ctx.lineTo(w / 2 + 90, attrTop);
    ctx.stroke();
    drawDiamond(w / 2, attrTop, 5);

    // Scholar name
    ctx.fillStyle = goldColor;
    ctx.font = `700 32px ${sansStack}`;
    const nameLines = wrapCanvasLines(ctx, payload.scholarName, w - 180, 2);
    let nameY = attrTop + 48;
    for (const nLine of nameLines) {
      ctx.fillText(nLine, w / 2, nameY);
      nameY += 40;
    }

    // Source line
    ctx.fillStyle = mutedText;
    ctx.font = `600 21px ${sansStack}`;
    const srcLines = wrapCanvasLines(ctx, payload.sourceLine, w - 180, 2);
    let srcY = nameY + 10;
    for (const sLine of srcLines) {
      ctx.fillText(sLine, w / 2, srcY);
      srcY += 30;
    }

    // Bottom Al-Azhar seal bar
    ctx.fillStyle = goldSoft;
    ctx.fillRect(88, h - 108, w - 176, 1.2);
    ctx.fillStyle = mutedText;
    ctx.font = `600 19px ${sansStack}`;
    ctx.fillText(ui.footerSeal, w / 2, h - 78);
  }, [payload, dims, cardTheme, cardFormat, isRtl, ui.kicker, ui.footerSeal]);

  if (!payload) return null;

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-zahid-scholar-quote-${Date.now()}.png`;
    a.click();
  };

  const handleCopy = async () => {
    const fullText = `«${payload.quoteText}»\n— ${payload.scholarName}\n(${payload.sourceLine})`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div
      className="fixed inset-0 z-[105] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
      role="dialog"
      aria-modal="true"
      aria-label={ui.modalTitle}
    >
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="shrink-0 px-4 py-3 bg-[var(--zahed-petrol)] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
            <h3 className="text-sm font-bold break-words leading-snug">{ui.modalTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeBtn}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div ref={modalScrollRef} className="flex-1 min-h-0 overflow-y-auto zahed-scroll-contain p-4 sm:p-5 space-y-4">
          {/* Controls: Theme + Format + Audio */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCardTheme('emerald')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold border whitespace-nowrap cursor-pointer ${
                  cardTheme === 'emerald'
                    ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                {ui.emeraldTheme}
              </button>
              <button
                type="button"
                onClick={() => setCardTheme('parchment')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold border whitespace-nowrap cursor-pointer ${
                  cardTheme === 'parchment'
                    ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                {ui.parchmentTheme}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCardFormat('square')}
                className={`min-h-[34px] px-2.5 rounded-xl text-xs font-bold border whitespace-nowrap cursor-pointer ${
                  cardFormat === 'square'
                    ? 'bg-[var(--zahed-gold)]/20 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                {ui.squareFmt}
              </button>
              <button
                type="button"
                onClick={() => setCardFormat('portrait')}
                className={`min-h-[34px] px-2.5 rounded-xl text-xs font-bold border whitespace-nowrap cursor-pointer ${
                  cardFormat === 'portrait'
                    ? 'bg-[var(--zahed-gold)]/20 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                {ui.portraitFmt}
              </button>
              {payload.quoteTextAr && (
                <SpeakArabicButton
                  id={`scholar-quote-card-${payload.scholarName.slice(0, 16)}`}
                  textAr={`${payload.scholarName}. ${payload.quoteTextAr}`}
                  compact
                />
              )}
            </div>
          </div>

          {/* Crisp Canvas Preview */}
          <div className="flex justify-center bg-[var(--bg-canvas)] rounded-2xl border border-[var(--border-hairline)] p-3">
            <canvas
              ref={canvasRef}
              className="w-full max-w-[380px] max-h-[420px] object-contain rounded-xl shadow-md"
            />
          </div>

          {/* Footer Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownload}
                className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:opacity-95"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{ui.downloadPng}</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[40px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? ui.copied : ui.copyText}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                queueStudioCardAndNavigate(
                  {
                    kicker: payload.scholarName,
                    mainText: payload.quoteText,
                    source: payload.sourceLine,
                    isQuranText: Boolean(payload.isQuranText),
                  },
                  navigate
                );
              }}
              className="min-h-[40px] px-3.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Palette className="w-4 h-4 shrink-0" />
              <span>{ui.openStudio}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
