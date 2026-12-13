import React from 'react';
import { Check, Copy, FileDown, Image as ImageIcon, Palette, Volume2 } from 'lucide-react';
import type { HumanVoiceStyle, SpeechSegment } from '../../lib/offlineSpeechService';
import { SpeakArabicButton } from './SpeakArabicButton';

export interface EditorialActionToolbarProps {
  /** Unique speech session identifier for progress & playback */
  speechId: string;
  /** Plain fallback text if speechSegments are not supplied */
  speechText: string;
  /** Optional ordered speech segments (human voice + automatic Quranic recitation) */
  speechSegments?: SpeechSegment[];
  speechLang?: string;
  voiceStyle?: HumanVoiceStyle;
  /** Copy handler & copied state */
  onCopy: () => void;
  copied: boolean;
  copyLabel: string;
  copiedLabel: string;
  /** Export row handlers (strict order: Image · PDF · Studio) */
  onExportImage?: () => void;
  exportImageLabel?: string;
  onExportPdf?: () => void;
  exportPdfLabel?: string;
  onOpenStudio?: () => void;
  openStudioLabel?: string;
  /** Quiet label before the export row (e.g., "حفظ ومشاركة:" / "Export:") */
  exportRowLabel?: string;
  /** Quiet note beneath the audio row (e.g., automatic Sheikh Jibril recitation note) */
  audioHint?: string;
  /** Extra optional action button in Row 1 (e.g., Save to Favorites) */
  extraRow1Action?: React.ReactNode;
}

/**
 * Standardized 2-row Top Action Toolbar for all Al-Zahid encyclopedia readers:
 * - Always positioned at the TOP BEFORE the main reading text.
 * - Row 1: [Listen] + [Copy] side-by-side (plus optional extra quick button).
 * - Row 2 (directly beneath): [Image] · [PDF] · [Studio] cleanly aligned.
 */
export const EditorialActionToolbar: React.FC<EditorialActionToolbarProps> = ({
  speechId,
  speechText,
  speechSegments,
  speechLang,
  voiceStyle = 'scholar',
  onCopy,
  copied,
  copyLabel,
  copiedLabel,
  onExportImage,
  exportImageLabel = 'كصورة',
  onExportPdf,
  exportPdfLabel = 'PDF',
  onOpenStudio,
  openStudioLabel = 'الاستوديو',
  exportRowLabel,
  audioHint,
  extraRow1Action,
}) => {
  const hasExportRow = Boolean(onExportImage || onExportPdf || onOpenStudio);

  return (
    <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3 sm:p-4 space-y-2.5">
      {/* ROW 1: Listen + Copy right next to each other */}
      <div className="flex flex-wrap items-center gap-2">
        <SpeakArabicButton
          id={speechId}
          textAr={speechText}
          segments={speechSegments}
          speechLang={speechLang}
          voiceStyle={voiceStyle}
        />

        <button
          type="button"
          onClick={onCopy}
          className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="text-emerald-700 dark:text-emerald-400">{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>

        {extraRow1Action}
      </div>

      {/* ROW 2: Export & Download on ONE single compact horizontal line: Label + Image · PDF · Studio */}
      {hasExportRow && (
        <div className="pt-2.5 border-t border-[var(--border-hairline)] flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
          {exportRowLabel && (
            <span className="text-[11px] font-bold text-[var(--text-muted)] me-0.5 whitespace-nowrap shrink-0">
              {exportRowLabel}
            </span>
          )}

          {onExportImage && (
            <button
              type="button"
              onClick={onExportImage}
              className="min-h-[34px] px-2.5 sm:px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] sm:text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
              <span>{exportImageLabel}</span>
            </button>
          )}

          {onExportPdf && (
            <button
              type="button"
              onClick={onExportPdf}
              className="min-h-[34px] px-2.5 sm:px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] sm:text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
              <span>{exportPdfLabel}</span>
            </button>
          )}

          {onOpenStudio && (
            <button
              type="button"
              onClick={onOpenStudio}
              className="min-h-[34px] px-2.5 sm:px-3 py-1 rounded-xl border border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/12 text-[11px] sm:text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--zahed-gold)]/20 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Palette className="w-3.5 h-3.5 shrink-0" />
              <span>{openStudioLabel}</span>
            </button>
          )}
        </div>
      )}

      {audioHint && (
        <div className="flex items-start gap-2 text-[11px] text-[var(--text-muted)] leading-relaxed">
          <Volume2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0 mt-0.5" />
          <span>{audioHint}</span>
        </div>
      )}
    </div>
  );
};
