import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Check, Download, Share2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

export interface IslamicShareCardPayload {
  badge?: string;
  mainText: string;
  sourceText?: string;
  footerNote?: string;
}

export interface IslamicShareCardModalProps {
  open: boolean;
  onClose: () => void;
  payload: IslamicShareCardPayload | null;
}

type CardThemeId = 'emerald' | 'parchment' | 'midnight';

interface CardThemeConfig {
  id: CardThemeId;
  labelAr: string;
  labelEn: string;
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  patternStroke: string;
  borderOuter: string;
  borderInner: string;
  titleColor: string;
  textColor: string;
  subColor: string;
  badgeBg: string;
  swatch: string;
}

const CARD_THEMES: readonly CardThemeConfig[] = [
  {
    id: 'emerald',
    labelAr: 'زمردي ملكي',
    labelEn: 'Royal Emerald',
    bgTop: '#134938',
    bgMid: '#0A2B21',
    bgBottom: '#041611',
    patternStroke: 'rgba(218, 184, 102, 0.09)',
    borderOuter: '#DFB963',
    borderInner: 'rgba(223, 185, 99, 0.42)',
    titleColor: '#F3D687',
    textColor: '#FDF7E7',
    subColor: '#D6C49A',
    badgeBg: 'rgba(212, 175, 55, 0.16)',
    swatch: '#0F3D2E',
  },
  {
    id: 'parchment',
    labelAr: 'رقّ عتيق',
    labelEn: 'Antique Cream',
    bgTop: '#FFFDF7',
    bgMid: '#F6EEDB',
    bgBottom: '#E9DBC0',
    patternStroke: 'rgba(15, 61, 46, 0.065)',
    borderOuter: '#B28630',
    borderInner: 'rgba(178, 134, 48, 0.4)',
    titleColor: '#8B6218',
    textColor: '#0F3D2E',
    subColor: '#486054',
    badgeBg: 'rgba(15, 61, 46, 0.09)',
    swatch: '#EFE4CA',
  },
  {
    id: 'midnight',
    labelAr: 'ليل الخشوع',
    labelEn: 'Midnight',
    bgTop: '#0E2430',
    bgMid: '#07151E',
    bgBottom: '#030A0F',
    patternStroke: 'rgba(228, 194, 114, 0.08)',
    borderOuter: '#E4C272',
    borderInner: 'rgba(228, 194, 114, 0.38)',
    titleColor: '#F5DA92',
    textColor: '#F8F2E4',
    subColor: '#B8C4C8',
    badgeBg: 'rgba(228, 194, 114, 0.14)',
    swatch: '#091B26',
  },
];

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function drawRoyalCardOnCanvas(
  canvas: HTMLCanvasElement,
  payload: IslamicShareCardPayload,
  themeCfg: CardThemeConfig
): void {
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Deep radial sanctuary gradient background
  const bg = ctx.createRadialGradient(W / 2, H * 0.24, 60, W / 2, H * 0.52, H * 0.85);
  bg.addColorStop(0, themeCfg.bgTop);
  bg.addColorStop(0.55, themeCfg.bgMid);
  bg.addColorStop(1, themeCfg.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. Subtle Islamic 8-point star geometric background lattice
  ctx.save();
  ctx.strokeStyle = themeCfg.patternStroke;
  ctx.lineWidth = 1.6;
  const cell = 120;
  for (let y = 0; y < H + cell; y += cell) {
    for (let x = 0; x < W + cell; x += cell) {
      const cx = x + cell / 2;
      const cy = y + cell / 2;
      ctx.strokeRect(cx - 28, cy - 28, 56, 56);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-28, -28, 56, 56);
      ctx.restore();
    }
  }
  ctx.restore();

  // 3. Double Ornate Beveled Gold Frame
  const padOut = 48;
  const padIn = 66;
  ctx.strokeStyle = themeCfg.borderOuter;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(padOut, padOut, W - padOut * 2, H - padOut * 2, 36);
  ctx.stroke();

  ctx.strokeStyle = themeCfg.borderInner;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(padIn, padIn, W - padIn * 2, H - padIn * 2, 26);
  ctx.stroke();

  // Corner gold diamond ornaments
  const corners = [
    [padIn + 22, padIn + 22],
    [W - padIn - 22, padIn + 22],
    [padIn + 22, H - padIn - 22],
    [W - padIn - 22, H - padIn - 22],
  ];
  ctx.fillStyle = themeCfg.borderOuter;
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 11);
    ctx.lineTo(cx + 11, cy);
    ctx.lineTo(cx, cy + 11);
    ctx.lineTo(cx - 11, cy);
    ctx.closePath();
    ctx.fill();
  }

  // 4. Top Mosque Dome Silhouette Crest + Title
  ctx.save();
  ctx.translate(W / 2, 148);
  ctx.fillStyle = themeCfg.borderOuter;
  // Dome spire
  ctx.beginPath();
  ctx.moveTo(0, -48);
  ctx.lineTo(4, -34);
  ctx.lineTo(-4, -34);
  ctx.closePath();
  ctx.fill();
  // Dome curve
  ctx.beginPath();
  ctx.moveTo(-36, 0);
  ctx.quadraticCurveTo(-30, -28, 0, -34);
  ctx.quadraticCurveTo(30, -28, 36, 0);
  ctx.closePath();
  ctx.fill();
  // Twin minarets
  ctx.fillRect(-56, -24, 9, 24);
  ctx.fillRect(47, -24, 9, 24);
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';

  ctx.fillStyle = themeCfg.titleColor;
  ctx.font = '800 36px "Amiri", "Cairo", "Segoe UI", serif';
  ctx.fillText('موسوعة الزاهد الإسلامية', W / 2, 204);

  // Ornamental divider under brand
  ctx.strokeStyle = themeCfg.borderInner;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 220, 244);
  ctx.lineTo(W / 2 + 220, 244);
  ctx.stroke();

  // Optional category badge pill
  let contentTopY = 300;
  if (payload.badge) {
    ctx.font = '700 28px "Cairo", "Segoe UI", sans-serif';
    const badgeW = Math.min(W - 220, ctx.measureText(payload.badge).width + 72);
    ctx.fillStyle = themeCfg.badgeBg;
    ctx.strokeStyle = themeCfg.borderInner;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(W / 2 - badgeW / 2, 272, badgeW, 56, 28);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = themeCfg.titleColor;
    ctx.fillText(payload.badge, W / 2, 300);
    contentTopY = 365;
  }

  // 5. Auto-fitted Main Arabic Text
  const contentBottomY = payload.sourceText ? 1055 : 1140;
  const maxTextHeight = contentBottomY - contentTopY;
  const maxTextWidth = W - 210;

  let fontSize = 54;
  let lines: string[] = [];
  let lineHeight = fontSize * 1.65;

  while (fontSize >= 28) {
    ctx.font = `700 ${fontSize}px "Amiri", "Traditional Arabic", "Cairo", serif`;
    lines = wrapCanvasText(ctx, payload.mainText, maxTextWidth);
    lineHeight = fontSize * 1.68;
    if (lines.length * lineHeight <= maxTextHeight) {
      break;
    }
    fontSize -= 3;
  }

  // Center text block vertically
  const totalHeight = lines.length * lineHeight;
  let startY = contentTopY + (maxTextHeight - totalHeight) / 2 + lineHeight / 2;

  ctx.fillStyle = themeCfg.textColor;
  ctx.font = `700 ${fontSize}px "Amiri", "Traditional Arabic", "Cairo", serif`;
  for (const line of lines) {
    if (line) {
      ctx.fillText(line, W / 2, startY);
    }
    startY += lineHeight;
  }

  // 6. Reference / Virtue Footer Block
  if (payload.sourceText) {
    ctx.strokeStyle = themeCfg.borderInner;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 160, 1085);
    ctx.lineTo(W / 2 + 160, 1085);
    ctx.stroke();

    ctx.fillStyle = themeCfg.subColor;
    ctx.font = '600 26px "Cairo", "Segoe UI", sans-serif';
    const srcLines = wrapCanvasText(ctx, payload.sourceText, W - 240).slice(0, 2);
    srcLines.forEach((l, i) => {
      ctx.fillText(l, W / 2, 1124 + i * 38);
    });
  }

  // 7. Bottom Watermark Signature
  ctx.fillStyle = themeCfg.titleColor;
  ctx.font = '700 24px "Cairo", "Segoe UI", sans-serif';
  ctx.fillText(
    payload.footerNote || 'القرآن الكريم • الأذكار الصحيحة • مواقيت الصلاة • السبحة',
    W / 2,
    1244
  );
}

/**
 * بطاقة مشاركة يومية فخمة (Royal Al-Zahid Shareable Calligraphy Card Generator)
 * Renders a crisp 1080×1350 PNG card ready for WhatsApp & mobile status sharing.
 */
export const IslamicShareCardModal: React.FC<IslamicShareCardModalProps> = ({
  open,
  onClose,
  payload,
}) => {
  const { locale, theme } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const modalVisible = open && Boolean(payload);
  useBodyScrollLock(modalVisible);
  useContainedScroll(bodyScrollRef, modalVisible);
  const [cardThemeId, setCardThemeId] = useState<CardThemeId>('emerald');
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeCardTheme =
    CARD_THEMES.find((t) => t.id === cardThemeId) || CARD_THEMES[0];

  useEffect(() => {
    if (!open || !payload || !canvasRef.current) return;
    drawRoyalCardOnCanvas(canvasRef.current, payload, activeCardTheme);
  }, [open, payload, activeCardTheme]);

  const showNotice = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2200);
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const link = document.createElement('a');
      link.download = `zahed-card-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showNotice(isAr ? 'تم حفظ البطاقة بنجاح' : 'Card saved!');
    } catch {
      // ignore
    }
  };

  const handleShareCard = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !payload) return;

    const fallbackText = `${payload.badge ? `${payload.badge}\n` : ''}${payload.mainText}${
      payload.sourceText ? `\n— ${payload.sourceText}` : ''
    }\n\nموسوعة الزاهد الإسلامية`;

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png')
      );
      if (blob && typeof navigator !== 'undefined' && navigator.share) {
        const file = new File([blob], 'zahed-islamic-card.png', { type: 'image/png' });
        const navAny = navigator as Navigator & {
          canShare?: (data: ShareData) => boolean;
        };
        if (navAny.canShare && navAny.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: isAr ? 'بطاقة من موسوعة الزاهد الإسلامية' : 'Al-Zahid Islamic Card',
            text: payload.badge || '',
          });
          return;
        }
        await navigator.share({
          title: isAr ? 'موسوعة الزاهد الإسلامية' : 'Al-Zahid Encyclopedia',
          text: fallbackText,
        });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(fallbackText);
        showNotice(isAr ? 'تم نسخ النص للمشاركة' : 'Copied for sharing!');
      }
    } catch {
      // user cancelled share
    }
  };

  return (
    <AnimatePresence>
      {open && payload && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'بطاقة مشاركة إسلامية' : 'Islamic Share Card'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[99] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        >
          <motion.div
            dir={isAr ? 'rtl' : 'ltr'}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md max-h-[92vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#08241C] border-[#D4AF37]/50 text-[#FAF2DC]'
                : 'bg-[#FAF5E8] border-[#C8A24A]/55 text-[#0F3D2E]'
            }`}
          >
            {/* Header */}
            <div
              className={`px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0 ${
                isDark
                  ? 'bg-[#0D3328] border-[#C8A24A]/25'
                  : 'bg-[#F0E6CE] border-[#C8A24A]/30'
              }`}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-editorial text-sm sm:text-base font-extrabold">
                  {isAr ? 'بطاقة مشاركة — موسوعة الزاهد' : 'Al-Zahid Shareable Card'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 rounded-xl hover:bg-black/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Theme Picker + Live High-Res Canvas Preview */}
            <div ref={bodyScrollRef} className="p-3.5 space-y-3 overflow-y-auto zahed-scroll-contain flex-1">
              <div className="flex items-center justify-center gap-2">
                {CARD_THEMES.map((t) => {
                  const active = t.id === cardThemeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCardThemeId(t.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-extrabold transition-all cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/20 ring-1 ring-[#D4AF37]'
                          : isDark
                          ? 'border-white/15 bg-white/5 opacity-80 hover:opacity-100'
                          : 'border-[#C8A24A]/35 bg-white/80 opacity-85 hover:opacity-100'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#D4AF37]/70 shrink-0"
                        style={{ backgroundColor: t.swatch }}
                      />
                      <span>{isAr ? t.labelAr : t.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              <div className="w-full max-w-[310px] mx-auto rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/45">
                <canvas
                  ref={canvasRef}
                  className="w-full h-auto block"
                  aria-label={isAr ? 'معاينة بطاقة المشاركة' : 'Share card preview'}
                />
              </div>

              {feedback && (
                <div className="text-center text-xs font-extrabold text-emerald-500 flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>{feedback}</span>
                </div>
              )}

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleShareCard}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    isDark
                      ? 'bg-[#D4AF37] border-[#F0D47E] text-[#09231B] hover:brightness-105'
                      : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF4E2] hover:brightness-110'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                  <span>{isAr ? 'مشاركة البطاقة' : 'Share Card'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    isDark
                      ? 'bg-[#124234] border-[#D4AF37]/45 text-[#F6E1A4] hover:bg-[#195443]'
                      : 'bg-[#EFE5CC] border-[#C8A24A]/55 text-[#0F3D2E] hover:bg-[#E6D7B4]'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  <span>{isAr ? 'حفظ كصورة' : 'Save Image'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
