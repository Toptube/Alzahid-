import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Film,
  GraduationCap,
  Layers,
  ListOrdered,
  Maximize2,
  Minimize2,
  Moon,
  Palette,
  Pause,
  Play,
  Search,
  Settings,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useMushafI18n } from '../data/mushafI18n';
import { toArabicIndicDigits } from '../data/quranFallback';
import { BorderStyleId, MushafTheme, SurahInfo } from '../types/mushaf';
import {
  GoldGradientDivider,
  IslamicTessellationOverlay,
} from './IslamicPatterns';

export type UnifiedMushafMode =
  | 'page'
  | 'verse-by-verse'
  | 'tajweed'
  | 'tahajjud'
  | 'fullscreen';

interface MushafPageFrameProps {
  borderId: BorderStyleId;
  theme: MushafTheme;
  pageNumber: number;
  surahName: string;
  centerLabelOverride?: string;
  juzName: string;
  rubName?: string;
  rubTooltip?: string;
  pureFocusMode: boolean;
  isFullScreen?: boolean;
  pageZoom?: number;
  autoScrollSpeed?: number;
  bookSpineSide?: 'right' | 'left' | 'none';
  showControlsInFrame?: boolean;
  hideFooterControls?: boolean;
  activeUnifiedMode?: 'page' | 'verse-by-verse' | 'tajweed' | 'tahajjud';
  onSelectUnifiedMode?: (mode: UnifiedMushafMode) => void;
  onOpenSearch?: () => void;
  onOpenJuz?: () => void;
  onOpenMenu?: () => void;
  onOpenStudio?: () => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
  onToggleFocus?: () => void;
  onToggleFullScreen?: () => void;
  onCycleAutoScroll?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  isAudioPlaying?: boolean;
  onQuickToggleAudio?: () => void;
  onOpenHifz?: () => void;
  children: React.ReactNode;
  compact?: boolean;
}

/**
 * 6 Distinct, Vivid Islamic Illuminated Mushaf Border Ribbon SVGs
 */
function buildTazheebRibbonSvg(
  borderId: BorderStyleId,
  accent: string,
  gold: string,
  secondary: string,
  pageBg: string,
): string {
  if (borderId === 'ottoman-floral') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'>
      <rect width='48' height='48' fill='#103E52'/>
      <rect x='2' y='2' width='44' height='44' fill='none' stroke='${gold}' stroke-width='1.4'/>
      <path d='M24 4 C29 14 34 14 44 24 C34 34 29 34 24 44 C19 34 14 34 4 24 C14 14 19 14 24 4 Z' fill='#8C2332' fill-opacity='0.88' stroke='${gold}' stroke-width='1.3'/>
      <circle cx='24' cy='24' r='6.5' fill='#1A6D7E' stroke='${gold}' stroke-width='1.2'/>
      <circle cx='24' cy='24' r='2.5' fill='#F9E7A8'/>
      <circle cx='8' cy='8' r='2.4' fill='${gold}'/>
      <circle cx='40' cy='8' r='2.4' fill='${gold}'/>
      <circle cx='8' cy='40' r='2.4' fill='${gold}'/>
      <circle cx='40' cy='40' r='2.4' fill='${gold}'/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  if (borderId === 'andalusian-vine') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='46' height='46' viewBox='0 0 46 46'>
      <rect width='46' height='46' fill='${accent}' fill-opacity='0.24'/>
      <path d='M0 23 Q11.5 6 23 23 T46 23' fill='none' stroke='${gold}' stroke-width='2.2'/>
      <path d='M23 0 Q6 11.5 23 23 T23 46' fill='none' stroke='${accent}' stroke-width='2'/>
      <path d='M12 12 Q23 18 34 12 Q28 23 34 34 Q23 28 12 34 Q18 23 12 12 Z' fill='${secondary}' fill-opacity='0.48' stroke='${gold}' stroke-width='1.2'/>
      <circle cx='23' cy='23' r='4.5' fill='${gold}'/>
      <circle cx='23' cy='23' r='2' fill='${pageBg}'/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  if (borderId === 'islamic-girih') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='42' height='42' viewBox='0 0 42 42'>
      <rect width='42' height='42' fill='#142D4C'/>
      <rect x='11' y='11' width='20' height='20' fill='${gold}' fill-opacity='0.78' stroke='#F9ECC2' stroke-width='1'/>
      <rect x='11' y='11' width='20' height='20' fill='#1E4E6E' stroke='${gold}' stroke-width='1.3' transform='rotate(45 21 21)'/>
      <circle cx='21' cy='21' r='4.2' fill='${accent}' stroke='#F9ECC2' stroke-width='1'/>
      <circle cx='5' cy='5' r='2' fill='${gold}'/>
      <circle cx='37' cy='5' r='2' fill='${gold}'/>
      <circle cx='5' cy='37' r='2' fill='${gold}'/>
      <circle cx='37' cy='37' r='2' fill='${gold}'/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  if (borderId === 'mamluk-geometric') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'>
      <rect width='44' height='44' fill='#3B2A15'/>
      <path d='M0 11 H44 M0 33 H44 M11 0 V44 M33 0 V44' stroke='${gold}' stroke-width='1.8' stroke-opacity='0.72'/>
      <polygon points='22,5 32,12 39,22 32,32 22,39 12,32 5,22 12,12' fill='#6A4A23' stroke='#E9C46A' stroke-width='1.5'/>
      <polygon points='22,12 28,22 22,32 16,22' fill='${accent}' stroke='#E9C46A' stroke-width='1'/>
      <circle cx='22' cy='22' r='2.8' fill='#FDF2D0'/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  if (borderId === 'mihrab-nabawi') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'>
      <rect width='48' height='48' fill='#0D452D'/>
      <path d='M4 44 V22 Q24 2 44 22 V44' fill='#156241' stroke='${gold}' stroke-width='1.8'/>
      <path d='M12 44 V26 Q24 12 36 26 V44' fill='none' stroke='#F3DF98' stroke-width='1.2'/>
      <circle cx='24' cy='24' r='3.5' fill='${gold}'/>
      <circle cx='6' cy='6' r='2' fill='${gold}'/>
      <circle cx='42' cy='6' r='2' fill='${gold}'/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  if (borderId === 'maghribi-knot') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'>
      <rect width='44' height='44' fill='#163E7A'/>
      <rect x='3' y='3' width='38' height='38' fill='none' stroke='${gold}' stroke-width='1.6'/>
      <rect x='11' y='11' width='22' height='22' fill='#1F529B' stroke='#F7DF9C' stroke-width='1.3' transform='rotate(45 22 22)'/>
      <rect x='14' y='14' width='16' height='16' fill='#C57B1C' fill-opacity='0.82' stroke='#FAF0CA' stroke-width='1.1'/>
      <circle cx='22' cy='22' r='3' fill='#FAF0CA'/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  if (borderId === 'emerald-madinah-filigree') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'>
      <rect width='44' height='44' fill='#1B7A50'/>
      <rect x='1.2' y='1.2' width='41.6' height='41.6' fill='none' stroke='#0D442B' stroke-width='1.5'/>
      <path d='M0 22 Q11 6 22 22 T44 22' fill='none' stroke='#A7E3C3' stroke-opacity='0.82' stroke-width='1.3'/>
      <path d='M22 0 Q6 11 22 22 T22 44' fill='none' stroke='#A7E3C3' stroke-opacity='0.82' stroke-width='1.3'/>
      <path d='M22 5 C26 13 31 18 39 22 C31 26 26 31 22 39 C18 31 13 26 5 22 C13 18 18 13 22 5 Z' fill='#115336' stroke='#CBEFD9' stroke-width='1.1'/>
      <path d='M12 12 C17 15 27 15 32 12 C29 17 29 27 32 32 C27 29 17 29 12 32 C15 27 15 17 12 12 Z' fill='#289665' fill-opacity='0.78' stroke='#0B3B25' stroke-width='0.9'/>
      <circle cx='22' cy='22' r='4.2' fill='#E8F5EE' stroke='#0D442B' stroke-width='1'/>
      <circle cx='22' cy='22' r='1.8' fill='#1B7A50'/>
      <circle cx='6' cy='6' r='2' fill='#CBEFD9' stroke='#0D442B' stroke-width='0.7'/>
      <circle cx='38' cy='6' r='2' fill='#CBEFD9' stroke='#0D442B' stroke-width='0.7'/>
      <circle cx='6' cy='38' r='2' fill='#CBEFD9' stroke='#0D442B' stroke-width='0.7'/>
      <circle cx='38' cy='38' r='2' fill='#CBEFD9' stroke='#0D442B' stroke-width='0.7'/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  // royal-madinah default: refined authentic Madinah Mushaf double-filigree paper border
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'>
    <rect width='36' height='36' fill='${accent}' fill-opacity='0.10'/>
    <rect x='1.5' y='1.5' width='33' height='33' fill='none' stroke='${gold}' stroke-opacity='0.52' stroke-width='0.9'/>
    <path d='M18 4 L22 14 L32 18 L22 22 L18 32 L14 22 L4 18 L14 14 Z' fill='${secondary}' fill-opacity='0.18' stroke='${gold}' stroke-opacity='0.62' stroke-width='0.9'/>
    <circle cx='18' cy='18' r='3.6' fill='${pageBg}' fill-opacity='0.88' stroke='${gold}' stroke-opacity='0.75' stroke-width='0.9'/>
    <circle cx='18' cy='18' r='1.3' fill='${gold}' fill-opacity='0.85'/>
    <circle cx='6' cy='6' r='1.2' fill='${gold}' fill-opacity='0.65'/>
    <circle cx='30' cy='6' r='1.2' fill='${gold}' fill-opacity='0.65'/>
    <circle cx='6' cy='30' r='1.2' fill='${gold}' fill-opacity='0.65'/>
    <circle cx='30' cy='30' r='1.2' fill='${gold}' fill-opacity='0.65'/>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function CornerMedallion({
  borderId,
  gold,
  accent,
  position,
}: {
  borderId: BorderStyleId;
  gold: string;
  accent: string;
  position: 'tr' | 'tl' | 'br' | 'bl';
}) {
  if (borderId === 'minimal-focus') return null;

  const posClasses =
    position === 'tr'
      ? 'top-0.5 right-0.5'
      : position === 'tl'
        ? 'top-0.5 left-0.5 -scale-x-100'
        : position === 'br'
          ? 'bottom-0.5 right-0.5 -scale-y-100'
          : 'bottom-0.5 left-0.5 -scale-x-100 -scale-y-100';

  if (borderId === 'emerald-madinah-filigree') {
    return (
      <svg
        viewBox="0 0 36 36"
        className={`pointer-events-none absolute w-4 h-4 sm:w-5 sm:h-5 z-20 ${posClasses}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 2 H24 Q14 14 2 24 Z"
          fill="#1B7A50"
          fillOpacity="0.88"
          stroke="#0D442B"
          strokeWidth="1.4"
        />
        <path
          d="M5 5 H15 Q10 10 5 15 Z"
          fill="#CBEFD9"
          fillOpacity="0.85"
        />
        <circle cx="8" cy="8" r="2" fill="#135739" />
      </svg>
    );
  }

  if (borderId === 'mihrab-nabawi') {
    return (
      <svg
        viewBox="0 0 36 36"
        className={`pointer-events-none absolute w-4 h-4 sm:w-5 sm:h-5 z-20 ${posClasses}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 2 H24 Q13 13 2 24 Z"
          fill="#115E3C"
          fillOpacity="0.72"
          stroke={gold}
          strokeWidth="1.4"
        />
        <circle cx="8" cy="8" r="2.2" fill="#F9E7A8" />
      </svg>
    );
  }

  if (borderId === 'maghribi-knot') {
    return (
      <svg
        viewBox="0 0 36 36"
        className={`pointer-events-none absolute w-4 h-4 sm:w-5 sm:h-5 z-20 ${posClasses}`}
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="16" height="16" fill="#163E7A" fillOpacity="0.75" stroke={gold} strokeWidth="1.4" />
        <rect x="6" y="6" width="8" height="8" fill="#C57B1C" stroke="#FAF0CA" strokeWidth="1" />
      </svg>
    );
  }

  if (borderId === 'ottoman-floral') {
    return (
      <svg
        viewBox="0 0 36 36"
        className={`pointer-events-none absolute w-4 h-4 sm:w-5 sm:h-5 z-20 ${posClasses}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 2 H24 C17 10 10 17 2 24 Z"
          fill="#8C2332"
          fillOpacity="0.75"
          stroke={gold}
          strokeWidth="1.4"
        />
        <circle cx="8.5" cy="8.5" r="2.4" fill="#F9E7A8" />
      </svg>
    );
  }

  if (borderId === 'islamic-girih' || borderId === 'mamluk-geometric') {
    return (
      <svg
        viewBox="0 0 36 36"
        className={`pointer-events-none absolute w-4 h-4 sm:w-5 sm:h-5 z-20 ${posClasses}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 2 H22 L15 9 L9 15 L2 22 Z"
          fill={gold}
          fillOpacity="0.68"
          stroke={accent}
          strokeWidth="1.3"
        />
        <rect x="4.5" y="4.5" width="5" height="5" fill={accent} stroke="#FAF0CA" strokeWidth="0.9" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      className={`pointer-events-none absolute w-4 h-4 sm:w-5 sm:h-5 z-20 ${posClasses}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 3 H20 Q12 12 3 20 Z"
        fill={accent}
        fillOpacity="0.22"
        stroke={gold}
        strokeWidth="1.4"
      />
      <path d="M5.5 5.5 H14 M5.5 5.5 V14" stroke={gold} strokeWidth="1" strokeOpacity="0.85" />
      <circle cx="7.5" cy="7.5" r="1.9" fill={gold} />
    </svg>
  );
}

function PointedCartouche({
  label,
  theme,
  onClick,
}: {
  label: string;
  theme: MushafTheme;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative inline-flex items-center justify-center px-2.5 sm:px-4 py-0.5 rounded-full border text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.02] truncate max-w-[140px] sm:max-w-none"
      style={{
        backgroundColor: theme.pageBg,
        borderColor: theme.goldAccent,
        color: theme.inkColor,
        boxShadow: `0 2px 6px ${theme.goldAccent}2E, inset 0 0 0 1px ${theme.accent}33`,
        fontFamily: 'var(--font-quran-amiri)',
      }}
    >
      <span
        className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ml-1 shrink-0"
        style={{ backgroundColor: theme.goldAccent }}
      />
      <span className="truncate">{label}</span>
      <span
        className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full mr-1 shrink-0"
        style={{ backgroundColor: theme.goldAccent }}
      />
    </button>
  );
}

export const MushafPageFrame: React.FC<MushafPageFrameProps> = ({
  borderId,
  theme,
  pageNumber,
  surahName,
  centerLabelOverride,
  juzName,
  rubName,
  rubTooltip,
  pureFocusMode,
  isFullScreen = false,
  pageZoom = 1,
  autoScrollSpeed = 0,
  bookSpineSide = 'none',
  showControlsInFrame = true,
  hideFooterControls = false,
  activeUnifiedMode = 'page',
  onSelectUnifiedMode,
  onOpenSearch,
  onOpenJuz,
  onOpenMenu,
  onOpenStudio,
  onPrevPage,
  onNextPage,
  onToggleFocus,
  onToggleFullScreen,
  onCycleAutoScroll,
  onZoomIn,
  onZoomOut,
  isAudioPlaying = false,
  onQuickToggleAudio,
  onOpenHifz,
  children,
  compact = false,
}) => {
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const modeMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!modeMenuOpen) return;
    const handleOutside = (ev: MouseEvent) => {
      if (modeMenuRef.current && !modeMenuRef.current.contains(ev.target as Node)) {
        setModeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [modeMenuOpen]);

  const isGlass = theme.surfaceStyle === 'glass';
  const isParchment = theme.surfaceStyle === 'parchment';
  const isMihrabArch = theme.surfaceStyle === 'mihrab-arch';
  const isMinimal = borderId === 'minimal-focus';
  const isFatihahOpening = pageNumber === 1 && !isMinimal;

  const ribbonBg = isMinimal
    ? 'none'
    : buildTazheebRibbonSvg(
        borderId,
        theme.accent,
        theme.goldAccent,
        theme.secondaryAccent,
        theme.pageBg,
      );

  const spineGradient =
    bookSpineSide === 'right'
      ? 'linear-gradient(to right, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.08) 18px, transparent 54px)'
      : bookSpineSide === 'left'
        ? 'linear-gradient(to left, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.08) 18px, transparent 54px)'
        : 'none';

  // Inner paper frame ring varies per borderId so every ornamental border transforms the frame look
  const innerRingColor =
    borderId === 'emerald-madinah-filigree'
      ? '#135739'
      : borderId === 'ottoman-floral'
        ? '#8C2332'
        : borderId === 'islamic-girih'
          ? '#1A4B73'
          : borderId === 'mamluk-geometric'
            ? '#6A4A23'
            : borderId === 'mihrab-nabawi'
              ? '#115E3C'
              : borderId === 'maghribi-knot'
                ? '#163E7A'
                : theme.accent;

  const innerFrameRadius =
    borderId === 'emerald-madinah-filigree' ||
    borderId === 'islamic-girih' ||
    borderId === 'mamluk-geometric' ||
    borderId === 'maghribi-knot'
      ? 'rounded-sm'
      : borderId === 'ottoman-floral' || borderId === 'andalusian-vine'
        ? 'rounded-2xl'
        : borderId === 'mihrab-nabawi'
          ? 'rounded-t-[26px] rounded-b-lg'
          : 'rounded-lg';

  const { isAr, t, formatNum } = useMushafI18n();

  return (
    <div
      className={`relative w-full max-w-full h-full flex flex-col overflow-hidden rounded-xl transition-all duration-300 select-text ${
        isGlass ? 'backdrop-blur-xl' : ''
      }`}
      style={{
        backgroundColor: theme.pageBg,
        color: theme.inkColor,
        border: `2px solid ${theme.goldAccent}`,
        boxShadow: isGlass
          ? '0 22px 60px -15px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.1)'
          : theme.isDark
            ? '0 22px 54px -15px rgba(0,0,0,0.72)'
            : '0 16px 44px -14px rgba(38, 48, 22, 0.22)',
        backgroundImage: ribbonBg,
        backgroundRepeat: 'repeat',
        padding: isMinimal
          ? compact
            ? '8px'
            : '10px'
          : compact
            ? '11px'
            : 'clamp(11px, 1.8vw, 18px)',
      }}
    >
      {/* Realistic Spine Crease Shadow */}
      {bookSpineSide !== 'none' && (
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{ backgroundImage: spineGradient }}
        />
      )}

      {/* Top Ornamental Bar Embedded Directly in Frame: Juz | Centered Surah | Rub' */}
      {showControlsInFrame && (
        <div className="relative z-10 shrink-0 grid grid-cols-[1fr_auto_1fr] items-center gap-1 pb-1.5 px-0.5">
          {/* Start side: Compact Search + Juz Pill */}
          <div className="flex items-center justify-start gap-1 min-w-0">
            {!pureFocusMode && onOpenSearch && (
              <button
                type="button"
                data-tour-id="mushaf-search-btn"
                onClick={onOpenSearch}
                title={t.frameSearchTip}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <Search className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onOpenJuz || onOpenSearch}
              title={juzName}
              className="inline-flex items-center px-1.5 sm:px-2.5 py-0.5 rounded-full border text-[10px] sm:text-[11px] font-bold truncate cursor-pointer transition-transform hover:scale-[1.02] max-w-[78px] sm:max-w-[140px]"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.goldAccent,
                color: theme.inkColor,
                fontFamily: 'var(--font-quran-amiri)',
              }}
            >
              <span className="truncate">{juzName}</span>
            </button>
          </div>

          {/* Center: Prominent Centered Surah Name Cartouche (or Page indicator on Surah-opening pages to avoid duplicating the SurahBanner) */}
          <div className="flex items-center justify-center min-w-0">
            <PointedCartouche
              label={centerLabelOverride || `${t.surahPrefix} ${surahName}`}
              theme={theme}
              onClick={onOpenSearch}
            />
          </div>

          {/* End side: Compact Rub' (Quarter) Pill + Expand/Restore Fullscreen + Settings Gear */}
          <div className="flex items-center justify-end gap-1 min-w-0">
            {rubName && (
              <button
                type="button"
                onClick={onOpenJuz || onOpenSearch}
                title={rubTooltip || rubName}
                className="inline-flex items-center px-1.5 sm:px-2.5 py-0.5 rounded-full border text-[10px] sm:text-[11px] font-bold truncate cursor-pointer transition-transform hover:scale-[1.02] max-w-[72px] sm:max-w-[130px]"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                  fontFamily: 'var(--font-quran-amiri)',
                }}
              >
                <span className="truncate">{rubName}</span>
              </button>
            )}
            {/* Unified Reading Modes Menu (صفحة مصحف · آية بآية · تجويد · تهجّد · ملء الشاشة) */}
            {!pureFocusMode && onSelectUnifiedMode ? (
              <div ref={modeMenuRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setModeMenuOpen((o) => !o)}
                  title={isAr ? 'أوضاع القراءة والعرض' : 'Reading Modes'}
                  aria-label={isAr ? 'أوضاع القراءة والعرض' : 'Reading Modes'}
                  aria-expanded={modeMenuOpen}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105"
                  style={{
                    backgroundColor:
                      modeMenuOpen || isFullScreen ? theme.accent : theme.pageBg,
                    borderColor: theme.goldAccent,
                    color:
                      modeMenuOpen || isFullScreen ? theme.pageBg : theme.accent,
                  }}
                >
                  <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>

                {modeMenuOpen && (
                  <div
                    dir={isAr ? 'rtl' : 'ltr'}
                    className={`absolute top-full mt-1.5 ${isAr ? 'left-0' : 'right-0'} z-50 w-48 rounded-xl border-2 shadow-xl overflow-hidden py-1`}
                    style={{
                      backgroundColor: theme.surfaceBg,
                      borderColor: theme.goldAccent,
                      color: theme.uiText,
                    }}
                  >
                    <div
                      className="px-3 py-1 text-[10px] font-bold border-b"
                      style={{
                        borderColor: theme.surfaceBorder,
                        color: theme.mutedText,
                      }}
                    >
                      {isAr ? 'أوضاع القراءة والعرض' : 'Reading Modes'}
                    </div>
                    {(
                      [
                        {
                          id: 'page' as const,
                          label: isAr ? 'صفحة مصحف' : 'Mushaf Page',
                          icon: BookOpen,
                          active: activeUnifiedMode === 'page',
                        },
                        {
                          id: 'verse-by-verse' as const,
                          label: isAr ? 'آية بآية' : 'Verse by Verse',
                          icon: ListOrdered,
                          active: activeUnifiedMode === 'verse-by-verse',
                        },
                        {
                          id: 'tajweed' as const,
                          label: isAr ? 'مصحف التجويد' : 'Tajweed Colors',
                          icon: Palette,
                          active: activeUnifiedMode === 'tajweed',
                        },
                        {
                          id: 'tahajjud' as const,
                          label: isAr ? 'وضع التهجّد' : 'Tahajjud Night',
                          icon: Moon,
                          active: activeUnifiedMode === 'tahajjud',
                        },
                        {
                          id: 'fullscreen' as const,
                          label: isFullScreen
                            ? isAr
                              ? 'إنهاء ملء الشاشة'
                              : 'Exit Full Screen'
                            : isAr
                              ? 'ملء الشاشة'
                              : 'Full Screen',
                          icon: isFullScreen ? Minimize2 : Maximize2,
                          active: Boolean(isFullScreen),
                        },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectUnifiedMode(item.id);
                            setModeMenuOpen(false);
                          }}
                          className="w-full px-3 py-2 text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                          style={{
                            backgroundColor: item.active
                              ? `${theme.accent}18`
                              : 'transparent',
                            color: item.active ? theme.accent : theme.uiText,
                          }}
                        >
                          <span className="inline-flex items-center gap-2 truncate">
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{item.label}</span>
                          </span>
                          {item.active && (
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              onToggleFullScreen && (
                <button
                  type="button"
                  onClick={onToggleFullScreen}
                  title={
                    isFullScreen
                      ? isAr
                        ? 'تصغير والعودة للعرض الطبيعي'
                        : 'Restore normal view'
                      : isAr
                        ? 'تكبير الصفحة (ملء الشاشة)'
                        : 'Expand page to full screen'
                  }
                  aria-label={
                    isFullScreen
                      ? isAr
                        ? 'تصغير والعودة للعرض الطبيعي'
                        : 'Restore normal view'
                      : isAr
                        ? 'تكبير الصفحة (ملء الشاشة)'
                        : 'Expand page to full screen'
                  }
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105"
                  style={{
                    backgroundColor: isFullScreen ? theme.accent : theme.pageBg,
                    borderColor: theme.goldAccent,
                    color: isFullScreen ? theme.pageBg : theme.accent,
                  }}
                >
                  {isFullScreen ? (
                    <Minimize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  ) : (
                    <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  )}
                </button>
              )
            )}
            {!pureFocusMode && onOpenMenu && (
              <button
                type="button"
                data-tour-id="mushaf-menu-btn"
                onClick={onOpenMenu}
                title={t.frameMenuTip}
                aria-label={t.frameMenuTip}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <Settings className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Non-scrolling Ornamental Border Shell containing Pinned Corners + Scrollable Text Area */}
      <div
        className={`relative z-10 flex-1 min-h-0 w-full max-w-full flex flex-col overflow-hidden ${innerFrameRadius}`}
        style={{
          backgroundColor: theme.pageBg,
          border: `2px solid ${innerRingColor}`,
          boxShadow: `inset 0 0 0 2px ${theme.pageBg}, inset 0 0 0 4px ${theme.goldAccent}`,
        }}
      >
        <CornerMedallion
          borderId={borderId}
          gold={theme.goldAccent}
          accent={innerRingColor}
          position="tr"
        />
        <CornerMedallion
          borderId={borderId}
          gold={theme.goldAccent}
          accent={innerRingColor}
          position="tl"
        />
        <CornerMedallion
          borderId={borderId}
          gold={theme.goldAccent}
          accent={innerRingColor}
          position="br"
        />
        <CornerMedallion
          borderId={borderId}
          gold={theme.goldAccent}
          accent={innerRingColor}
          position="bl"
        />

        {!isMinimal && (
          <IslamicTessellationOverlay
            accent={innerRingColor}
            gold={theme.goldAccent}
            variant={
              borderId === 'andalusian-vine'
                ? 'andalusian-vine'
                : borderId === 'islamic-girih'
                  ? 'lapis-lattice'
                  : theme.patternVariant
            }
            opacity={isGlass ? 0.032 : isParchment ? 0.022 : 0.015}
          />
        )}

        {/* Architectural Mihrab Arch Crest when using Rawda / Mihrab Theme */}
        {isMihrabArch && !isMinimal && (
          <div className="relative z-10 shrink-0 flex justify-center pt-1 pb-0.5 pointer-events-none">
            <svg viewBox="0 0 280 28" className="w-48 sm:w-64 h-5 sm:h-6" fill="none" aria-hidden="true">
              <path
                d="M10 26 C55 26 95 6 140 2 C185 6 225 26 270 26"
                stroke={theme.goldAccent}
                strokeWidth="1.8"
                fill={theme.accent}
                fillOpacity="0.14"
              />
              <circle cx="140" cy="14" r="4" fill={theme.goldAccent} />
            </svg>
          </div>
        )}

        <div
          data-mushaf-scroll="true"
          className="relative z-10 flex-1 min-h-0 w-full max-w-full overflow-y-auto overflow-x-hidden"
          style={{
            padding: compact
              ? '14px 16px'
              : 'clamp(16px, 2.4vw, 28px) clamp(18px, 3vw, 32px)',
          }}
        >
          {/* Special Illuminated Opening Medallion Frame for Al-Fatihah */}
          {isFatihahOpening ? (
            <div
              className="relative z-10 rounded-2xl border-2 px-3 py-3 sm:px-6 sm:py-5 my-0.5 min-h-full flex flex-col justify-center"
              style={{
                borderColor: theme.goldAccent,
                backgroundColor: theme.pageInnerBg,
                boxShadow: `inset 0 0 0 3px ${theme.pageBg}, inset 0 0 0 5px ${innerRingColor}77`,
              }}
            >
              <div className="flex flex-col items-center mb-2">
                <svg
                  viewBox="0 0 240 44"
                  className="w-36 sm:w-52 h-8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 38 C50 38 78 12 120 4 C162 12 190 38 230 38 Z"
                    fill={innerRingColor}
                    fillOpacity="0.18"
                    stroke={theme.goldAccent}
                    strokeWidth="1.8"
                  />
                  <rect
                    x="111"
                    y="12"
                    width="18"
                    height="18"
                    rx="1.5"
                    fill={theme.goldAccent}
                    fillOpacity="0.28"
                    stroke={theme.goldAccent}
                    strokeWidth="1.5"
                  />
                  <rect
                    x="111"
                    y="12"
                    width="18"
                    height="18"
                    rx="1.5"
                    fill={theme.goldAccent}
                    fillOpacity="0.28"
                    stroke={theme.goldAccent}
                    strokeWidth="1.5"
                    transform="rotate(45 120 21)"
                  />
                  <circle cx="120" cy="21" r="4" fill={theme.goldAccent} />
                </svg>
              </div>

              <div className="relative z-10 w-full max-w-full overflow-hidden">
                {children}
              </div>

              <div className="flex justify-center mt-2">
                <svg
                  viewBox="0 0 180 34"
                  className="w-32 sm:w-44 h-6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 4 C48 4 70 24 90 30 C110 24 132 4 168 4"
                    stroke={theme.goldAccent}
                    strokeWidth="1.6"
                    fill={innerRingColor}
                    fillOpacity="0.15"
                  />
                  <circle cx="90" cy="18" r="4.5" fill={theme.goldAccent} />
                </svg>
              </div>
            </div>
          ) : (
            <div className="relative z-10 w-full max-w-full">{children}</div>
          )}
        </div>
      </div>

      {/* Bottom Ornamental Bar Embedded in Frame (hidden while audio player bar is active) */}
      {showControlsInFrame && !hideFooterControls && (
        <div className="relative z-10 shrink-0 pt-1.5 px-0.5 flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            {onPrevPage && (
              <button
                type="button"
                onClick={onPrevPage}
                disabled={pageNumber <= 1}
                title={t.audioPrevPage}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center disabled:opacity-35 cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onToggleFocus && (
              <button
                type="button"
                data-tour-id="mushaf-focus-btn"
                onClick={onToggleFocus}
                title={t.frameFocusTip}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                {pureFocusMode ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </button>
            )}
            {!pureFocusMode && onCycleAutoScroll && (
              <button
                type="button"
                data-tour-id="mushaf-autoscroll-btn"
                onClick={onCycleAutoScroll}
                title={t.frameAutoScrollTip}
                className="h-7 sm:h-8 px-2 rounded-full border flex items-center justify-center gap-0.5 text-[10px] font-bold tabular-nums cursor-pointer"
                style={{
                  backgroundColor: autoScrollSpeed > 0 ? theme.accent : theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: autoScrollSpeed > 0 ? theme.pageBg : theme.accent,
                }}
              >
                <ArrowDown className="w-3 h-3" />
                {autoScrollSpeed > 0 && <span>{formatNum(autoScrollSpeed)}×</span>}
              </button>
            )}
            {!pureFocusMode && onOpenStudio && (
              <button
                type="button"
                data-tour-id="mushaf-studio-btn"
                onClick={onOpenStudio}
                title={t.frameStudioTip}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <Film className="w-3.5 h-3.5" />
              </button>
            )}
            {!pureFocusMode && onOpenHifz && (
              <button
                type="button"
                onClick={onOpenHifz}
                title={isAr ? 'التحفيظ والتسميع' : 'Memorization'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <GraduationCap className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0">
            {onQuickToggleAudio && (
              <button
                type="button"
                onClick={onQuickToggleAudio}
                title={
                  isAudioPlaying
                    ? isAr
                      ? 'إيقاف التلاوة مؤقتاً'
                      : 'Pause Recitation'
                    : isAr
                      ? 'تشغيل التلاوة الصوتية'
                      : 'Play Quran Recitation'
                }
                aria-label={
                  isAudioPlaying
                    ? isAr
                      ? 'إيقاف التلاوة مؤقتاً'
                      : 'Pause Recitation'
                    : isAr
                      ? 'تشغيل التلاوة الصوتية'
                      : 'Play Quran Recitation'
                }
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 flex items-center justify-center shadow-sm cursor-pointer transition-transform hover:scale-105 shrink-0"
                style={{
                  backgroundColor: theme.accent,
                  borderColor: theme.goldAccent,
                  color: theme.pageBg,
                  boxShadow: `0 2px 8px ${theme.goldAccent}40`,
                }}
              >
                {isAudioPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onOpenSearch}
              title={t.indexTabPages}
              className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[11px] sm:text-xs font-bold tabular-nums cursor-pointer shrink-0"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.goldAccent,
                color: theme.accent,
                boxShadow: `0 2px 6px ${theme.goldAccent}2E`,
              }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{formatNum(pageNumber)}</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            {!pureFocusMode && onZoomOut && onZoomIn && (
              <div
                className="inline-flex items-center rounded-full border px-1 py-0.5 text-[10px] sm:text-[11px] font-semibold tabular-nums"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <button
                  type="button"
                  onClick={onZoomOut}
                  title={t.frameZoomOutTip}
                  className="p-0.5 sm:p-1 cursor-pointer"
                >
                  <ZoomOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
                <span className="px-0.5">
                  {formatNum(Math.round(pageZoom * 100))}
                  {isAr ? '٪' : '%'}
                </span>
                <button
                  type="button"
                  onClick={onZoomIn}
                  title={t.frameZoomInTip}
                  className="p-0.5 sm:p-1 cursor-pointer"
                >
                  <ZoomIn className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            )}

            {onNextPage && (
              <button
                type="button"
                onClick={onNextPage}
                disabled={pageNumber >= 604}
                title={t.audioNextPage}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center disabled:opacity-35 cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const SurahBanner: React.FC<{
  surah: SurahInfo;
  theme: MushafTheme;
  showBismillah?: boolean;
  fontFamily: string;
}> = ({ surah, theme, showBismillah = true, fontFamily }) => {
  return (
    <div className="my-2 first:mt-0 w-full max-w-full overflow-hidden">
      <div
        className="relative overflow-hidden rounded-xl border-2 px-4 py-1.5 flex items-center justify-between gap-3"
        style={{
          backgroundColor: theme.bannerBg,
          borderColor: theme.bannerBorder,
          boxShadow: `0 3px 10px ${theme.goldAccent}2E`,
        }}
      >
        {/* Authentic 8-pointed Islamic Rub-el-Hizb Medallion Ornament */}
        <svg
          viewBox="0 0 40 40"
          className="w-6 h-6 sm:w-7 sm:h-7 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="9.5"
            y="9.5"
            width="21"
            height="21"
            rx="2"
            stroke={theme.goldAccent}
            strokeWidth="1.5"
            fill={theme.goldAccent}
            fillOpacity="0.16"
          />
          <rect
            x="9.5"
            y="9.5"
            width="21"
            height="21"
            rx="2"
            stroke={theme.goldAccent}
            strokeWidth="1.5"
            fill={theme.goldAccent}
            fillOpacity="0.16"
            transform="rotate(45 20 20)"
          />
          <circle
            cx="20"
            cy="20"
            r="6.2"
            stroke={theme.goldAccent}
            strokeWidth="1.2"
            fill={theme.bannerBg}
          />
          <circle cx="20" cy="20" r="2.6" fill={theme.goldAccent} />
        </svg>

        <div className="text-center flex-1 min-w-0">
          <div
            className="text-lg sm:text-2xl font-bold leading-snug truncate"
            style={{ fontFamily, color: '#FAF4E4' }}
          >
            سُورَةُ {surah.nameArabic}
          </div>
        </div>

        {/* Authentic 8-pointed Islamic Rub-el-Hizb Medallion Ornament */}
        <svg
          viewBox="0 0 40 40"
          className="w-6 h-6 sm:w-7 sm:h-7 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="9.5"
            y="9.5"
            width="21"
            height="21"
            rx="2"
            stroke={theme.goldAccent}
            strokeWidth="1.5"
            fill={theme.goldAccent}
            fillOpacity="0.16"
          />
          <rect
            x="9.5"
            y="9.5"
            width="21"
            height="21"
            rx="2"
            stroke={theme.goldAccent}
            strokeWidth="1.5"
            fill={theme.goldAccent}
            fillOpacity="0.16"
            transform="rotate(45 20 20)"
          />
          <circle
            cx="20"
            cy="20"
            r="6.2"
            stroke={theme.goldAccent}
            strokeWidth="1.2"
            fill={theme.bannerBg}
          />
          <circle cx="20" cy="20" r="2.6" fill={theme.goldAccent} />
        </svg>
      </div>

      {showBismillah && surah.bismillahPre && (
        <div className="pt-1.5 pb-1">
          <div
            className="text-center text-lg sm:text-2xl quran-text-render"
            style={{ fontFamily, color: theme.inkColor }}
          >
            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
          </div>
          <GoldGradientDivider
            gold={theme.goldAccent}
            accent={theme.accent}
            withStar={false}
          />
        </div>
      )}
    </div>
  );
};

export const AyahRosette: React.FC<{
  verseNumber: number;
  theme: MushafTheme;
  isActive?: boolean;
}> = ({ verseNumber, theme, isActive = false }) => {
  const digits = toArabicIndicDigits(verseNumber);
  const svgFontSize =
    verseNumber >= 100 ? 11.8 : verseNumber >= 10 ? 14.2 : 16.4;

  return (
    <span
      className="relative inline-flex items-center justify-center w-[1.42em] h-[1.42em] shrink-0 mx-[0.14em] align-middle select-none transition-transform duration-200"
      style={{
        transform: isActive ? 'scale(1.06)' : 'scale(1)',
      }}
      title={`الآية ${digits}`}
    >
      <svg
        viewBox="0 0 40 40"
        className="w-full h-full pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        {/* Classic Madinah 8-lobed Quranic Ayah medallion */}
        <path
          d="M20 2.5 L23.8 7.5 L30.2 6.8 L31.2 13.2 L36.8 16.8 L33.5 22.5 L36.2 28.8 L29.8 30.8 L26.2 36.6 L20 33.8 L13.8 36.6 L10.2 30.8 L3.8 28.8 L6.5 22.5 L3.2 16.8 L8.8 13.2 L9.8 6.8 L16.2 7.5 Z"
          fill={isActive ? theme.accent : theme.pageInnerBg}
          stroke={theme.goldAccent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle
          cx="20"
          cy="20"
          r="12.6"
          fill={isActive ? theme.accent : theme.pageBg}
          stroke={isActive ? '#FAF0CA' : theme.goldAccent}
          strokeWidth="1.15"
        />
        <text
          x="20"
          y="20"
          textAnchor="middle"
          dominantBaseline="central"
          dy="0.04em"
          fill={isActive ? '#FAF4E4' : theme.inkColor}
          fontSize={svgFontSize}
          fontWeight="700"
          style={{
            fontFamily:
              "'Noto Naskh Arabic', 'Cairo', 'Geeza Pro', system-ui, sans-serif",
            WebkitTextStrokeWidth: '0px',
          }}
        >
          {digits}
        </text>
      </svg>
    </span>
  );
};

const SajdahIconSvg: React.FC<{
  theme: MushafTheme;
  className?: string;
}> = ({ theme, className = 'w-full h-full' }) => {
  const strokeColor = theme.isDark ? '#FBBF24' : '#B45309';
  const fillColor = theme.isDark ? 'rgba(251,191,36,0.18)' : 'rgba(180,83,9,0.14)';
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M6.5 26.5 V14.5 Q16 3.5 25.5 14.5 V26.5 Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M11 26.5 V17 Q16 11 21 17 V26.5"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="18.5" r="2.2" fill={strokeColor} />
      <path
        d="M4 26.5 H28"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

const MutashabihIconSvg: React.FC<{
  theme: MushafTheme;
  className?: string;
}> = ({ theme, className = 'w-full h-full' }) => {
  const mainColor = theme.isDark ? '#2DD4BF' : '#0F766E';
  const softFill = theme.isDark ? 'rgba(45,212,191,0.16)' : 'rgba(15,118,110,0.13)';
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <circle
        cx="16"
        cy="16"
        r="14"
        fill={softFill}
        stroke={mainColor}
        strokeWidth="1.8"
      />
      {/* Twin matching Quranic leaves (المتشابهات) */}
      <rect
        x="8.5"
        y="9.5"
        width="9.5"
        height="12"
        rx="2"
        fill={theme.pageBg}
        stroke={mainColor}
        strokeWidth="1.8"
      />
      <rect
        x="14"
        y="11"
        width="9.5"
        height="12"
        rx="2"
        fill={theme.pageBg}
        stroke={mainColor}
        strokeWidth="1.8"
      />
      <path
        d="M16.5 15 H21 M16.5 18.5 H20"
        stroke={mainColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const SajdahMarkGlyph: React.FC<{
  theme: MushafTheme;
  onClick?: (e: React.MouseEvent) => void;
}> = ({ theme, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    title="موضع سجدة التلاوة (اضغط للتفصيل)"
    className="inline-flex items-center justify-center w-[1.12em] h-[1.12em] align-middle cursor-pointer transition-transform hover:scale-110 shrink-0"
  >
    <SajdahIconSvg theme={theme} />
  </button>
);

export const MutashabihMarkGlyph: React.FC<{
  theme: MushafTheme;
  onClick?: (e: React.MouseEvent) => void;
}> = ({ theme, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    title="علامة متشابهات الحفاظ (اضغط للمقارنة)"
    className="inline-flex items-center justify-center w-[0.86em] h-[0.86em] align-middle cursor-pointer opacity-90 hover:opacity-100 transition-transform hover:scale-110 shrink-0"
  >
    <MutashabihIconSvg theme={theme} />
  </button>
);

export const TajweedLegendBar: React.FC<{
  theme: MushafTheme;
  showTajweedColors?: boolean;
  onOpenRules?: (tab: 'tajweed' | 'waqf' | 'sajdah') => void;
  onOpenMutashabihat?: () => void;
}> = ({ theme, showTajweedColors = true, onOpenRules, onOpenMutashabihat }) => {
  const { isAr, dir, t } = useMushafI18n();
  const rules = isAr
    ? [
        { label: 'غنة وإخفاء', color: theme.isDark ? '#4ADE80' : '#15803D' },
        { label: 'قلقلة', color: theme.isDark ? '#38BDF8' : '#0369A1' },
        { label: 'مد لازم / واجب', color: theme.isDark ? '#F87171' : '#B91C1C' },
        { label: 'إدغام بغنة', color: theme.isDark ? '#C084FC' : '#7E22CE' },
        { label: 'تفخيم / صلة', color: theme.isDark ? '#FBBF24' : '#B45309' },
      ]
    : [
        { label: 'Ghunnah / Ikhfa', color: theme.isDark ? '#4ADE80' : '#15803D' },
        { label: 'Qalqalah', color: theme.isDark ? '#38BDF8' : '#0369A1' },
        { label: 'Madd', color: theme.isDark ? '#F87171' : '#B91C1C' },
        { label: 'Idgham', color: theme.isDark ? '#C084FC' : '#7E22CE' },
        { label: 'Iqlab / Silah', color: theme.isDark ? '#FBBF24' : '#B45309' },
      ];

  return (
    <div
      dir={dir}
      className="mt-2 pt-2 border-t space-y-2 text-[11px] sm:text-xs"
      style={{ borderColor: theme.surfaceBorder, color: theme.mutedText }}
    >
      {showTajweedColors && (
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10px] sm:text-[11px]">
          <span className="font-bold" style={{ color: theme.accent }}>
            {t.tajweedTabRules}:
          </span>
          {rules.map((r) => (
            <span key={r.label} className="inline-flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-sm inline-block shrink-0"
                style={{ backgroundColor: r.color }}
              />
              <span>{r.label}</span>
            </span>
          ))}
        </div>
      )}

      {/* Centered, Legible Single Horizontal Row: سجدة | المتشابهات | أحكام التلاوة */}
      <div className="grid grid-cols-3 items-stretch gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => onOpenRules?.('sajdah')}
          className="px-2 py-1.5 rounded-lg border inline-flex items-center justify-center gap-1.5 font-bold whitespace-nowrap text-center cursor-pointer transition-opacity hover:opacity-85"
          style={{
            backgroundColor: theme.surfaceBg,
            borderColor: theme.surfaceBorder,
            color: theme.uiText,
          }}
        >
          <SajdahIconSvg theme={theme} className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
          <span>{isAr ? 'سجدة' : 'Sajdah'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (onOpenMutashabihat) onOpenMutashabihat();
            else onOpenRules?.('sajdah');
          }}
          className="px-2 py-1.5 rounded-lg border inline-flex items-center justify-center gap-1.5 font-bold whitespace-nowrap text-center cursor-pointer transition-opacity hover:opacity-85"
          style={{
            backgroundColor: theme.surfaceBg,
            borderColor: theme.surfaceBorder,
            color: theme.uiText,
          }}
        >
          <MutashabihIconSvg
            theme={theme}
            className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0"
          />
          <span>{isAr ? 'المتشابهات' : 'Similar'}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenRules?.('tajweed')}
          className="px-2 py-1.5 rounded-lg border inline-flex items-center justify-center font-bold whitespace-nowrap text-center cursor-pointer transition-opacity hover:opacity-90"
          style={{
            backgroundColor: theme.surfaceBg,
            borderColor: theme.goldAccent,
            color: theme.accent,
          }}
        >
          <span>{isAr ? 'أحكام التلاوة' : 'Tajweed'}</span>
        </button>
      </div>
    </div>
  );
};

