import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Film,
  Gift,
  MessageCircle,
  Send,
  Share2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDigits } from '../../lib/arabicDigits';
import {
  exportStoryPrintablePdf,
  exportStoryVideoReel,
  isStoryVideoExportSupported,
  shareOrDownloadMediaFile,
  type ExportableStoryPayload,
} from '../../lib/storyMediaExporter';
import {
  getStoryVoiceNote,
  type StoredStoryVoiceNote,
} from '../../lib/storyVoiceRecorderService';

interface StoryShareExportModalProps {
  open: boolean;
  onClose: () => void;
  payload: ExportableStoryPayload;
}

export const StoryShareExportModal: React.FC<StoryShareExportModalProps> = ({
  open,
  onClose,
  payload,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [voiceNote, setVoiceNote] = useState<StoredStoryVoiceNote | null>(null);
  const [videoBusy, setVideoBusy] = useState(false);
  const [videoPct, setVideoPct] = useState(0);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const videoSupported = isStoryVideoExportSupported();

  useEffect(() => {
    if (!open) return;
    let alive = true;
    setStatusMsg(null);
    setCopied(false);
    (async () => {
      const note = await getStoryVoiceNote(payload.id);
      if (alive) setVoiceNote(note);
    })();
    return () => {
      alive = false;
      abortRef.current?.abort();
    };
  }, [open, payload.id]);

  if (!open) return null;

  const shareText = isAr
    ? `📖 ${payload.title}\n${payload.subtitle}\n✨ من عالم براعم الزاهد — ${payload.motto}\n${payload.shareUrl}`
    : `📖 ${payload.title}\n${payload.subtitle}\n✨ Al-Zahid Buds — ${payload.motto}\n${payload.shareUrl}`;

  const encodedUrl = encodeURIComponent(payload.shareUrl);
  const encodedText = encodeURIComponent(shareText);

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: payload.title,
          text: shareText,
          url: payload.shareUrl,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    await handleCopy();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore
    }
  };

  const handleExportVideo = async () => {
    if (videoBusy) return;
    setVideoBusy(true);
    setVideoPct(2);
    setStatusMsg(null);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await exportStoryVideoReel(
        payload,
        voiceNote,
        (pct) => setVideoPct(pct),
        controller.signal
      );
      if (!res) {
        if (!controller.signal.aborted) {
          setStatusMsg(
            isAr
              ? 'المتصفح الحالي لا يدعم تصدير الفيديو المباشر — يمكنك تصدير القصة ككتاب PDF أو ملف صوتي.'
              : 'Direct video recording is not supported on this browser — try PDF or Audio export.'
          );
        }
        return;
      }

      const fileName = `al-zahid-${payload.id}.${res.ext}`;
      const outcome = await shareOrDownloadMediaFile(
        res.blob,
        fileName,
        res.mimeType,
        payload.title,
        shareText
      );
      setStatusMsg(
        outcome === 'shared'
          ? isAr
            ? 'تم تجهيز ومشاركة الفيديو بنجاح ✓'
            : 'Video prepared & shared ✓'
          : isAr
            ? 'تم حفظ الفيديو على جهازك وجاهز للمشاركة على واتساب وفيسبوك ✓'
            : 'Video saved to your device — ready to share on WhatsApp & Facebook ✓'
      );
    } finally {
      setVideoBusy(false);
      abortRef.current = null;
    }
  };

  const handleCancelVideo = () => {
    abortRef.current?.abort();
    setVideoBusy(false);
    setVideoPct(0);
  };

  const handleExportPdf = async () => {
    if (pdfBusy) return;
    setPdfBusy(true);
    setStatusMsg(null);
    try {
      const ok = await exportStoryPrintablePdf(payload);
      if (ok) {
        setStatusMsg(
          isAr
            ? 'تم فتح نافذة حفظ الكتاب كـ PDF مصوّر (اختر «حفظ بتنسيق PDF»).'
            : 'Print-to-PDF opened (choose "Save as PDF").'
        );
      }
    } finally {
      setPdfBusy(false);
    }
  };

  const handleExportAudioOnly = async () => {
    if (!voiceNote) return;
    const mime = voiceNote.mimeType || 'audio/webm';
    const ext = mime.includes('mp4') || mime.includes('aac')
      ? 'm4a'
      : mime.includes('ogg')
        ? 'ogg'
        : 'webm';
    const fileName = `al-zahid-voice-${payload.id}.${ext}`;
    const outcome = await shareOrDownloadMediaFile(
      voiceNote.blob,
      fileName,
      mime,
      `${payload.title} (${voiceNote.narratorLabel})`,
      shareText
    );
    setStatusMsg(
      outcome === 'shared'
        ? isAr
          ? 'تمت مشاركة الملف الصوتي بنجاح ✓'
          : 'Audio gift shared ✓'
        : isAr
          ? 'تم حفظ الملف الصوتي على جهازك ✓'
          : 'Audio file saved ✓'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'مشاركة وتصدير الحدوتة' : 'Share & Export Story'}
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget && !videoBusy) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-[var(--border-hairline)] bg-gradient-to-br from-[#163A2B]/25 via-transparent to-[#C9A24B]/10">
          <div className="min-w-0 space-y-0.5">
            <div className="text-[11px] font-extrabold text-[var(--zahed-gold)]">
              {isAr ? 'مشاركة وتصدير القصة — عالم الزاهد' : 'Share & Export Story — Alzahed'}
            </div>
            <h3 className="font-editorial text-lg font-extrabold text-[var(--text-primary)] truncate">
              {payload.title}
            </h3>
          </div>
          <button
            type="button"
            disabled={videoBusy}
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* 1. Offline Media Export Options (Video + PDF + Audio Only) */}
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {isAr ? '١) تصدير القصة كملف للمشاركة والحفظ:' : '1) Export Story as a Ready File:'}
            </div>

            {/* Option A: Video (Images + Text + Optional Personal Voice) */}
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--text-primary)]">
                    <Film className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                    <span>
                      {voiceNote
                        ? isAr
                          ? `فيديو كامل (${voiceNote.narratorLabel} + الصور + الكتابة)`
                          : `Full Video (${voiceNote.narratorLabel} + Art + Text)`
                        : isAr
                          ? 'فيديو مصوّر بالصور والكتابة (جاهز لحالات واتساب وريلز)'
                          : 'Illustrated Story Video (Reels & WhatsApp Status)'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    {voiceNote
                      ? isAr
                        ? `سيتم دمج تسجيلك الصوتي (${formatDigits(voiceNote.durationSec, true)} ثانية) مع مشاهد القصة والكتابة واللوجو في فيديو واحد قابل للنشر على واتساب وفيسبوك.`
                        : `Mixes your voice recording (${voiceNote.durationSec}s) with every scene, text, and logo into one shareable video.`
                      : isAr
                        ? 'ينشئ فيديو عمودي 9:16 بالصور والكتابة واللوجو. لو سجّلت بصوتك أولاً داخل القصة، هيتدمج صوتك تلقائياً جوه الفيديو!'
                        : 'Creates a vertical 9:16 video with illustrations & text. Record your voice first to include it automatically!'}
                  </p>
                </div>
              </div>

              {videoBusy ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--zahed-gold)]">
                      {isAr
                        ? `جارٍ تجهيز الفيديو... ${formatDigits(videoPct, true)}%`
                        : `Rendering video... ${videoPct}%`}
                    </span>
                    <button
                      type="button"
                      onClick={handleCancelVideo}
                      className="text-rose-400 hover:underline text-xs font-bold cursor-pointer"
                    >
                      {isAr ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--border-hairline)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2D5A27] to-[#C9A24B] transition-all duration-200"
                      style={{ width: `${videoPct}%` }}
                    />
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!videoSupported}
                  onClick={handleExportVideo}
                  className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-45 transition-opacity"
                >
                  <Film className="w-4 h-4 shrink-0" />
                  <span>
                    {voiceNote
                      ? isAr
                        ? 'تجهيز ومشاركة الفيديو بصوتك'
                        : 'Create & Share Video with Your Voice'
                      : isAr
                        ? 'تجهيز ومشاركة الفيديو المصوّر'
                        : 'Create & Share Story Video'}
                  </span>
                </button>
              )}
            </div>

            {/* Option B & C: PDF Booklet + Audio Gift Only */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={pdfBusy || videoBusy}
                onClick={handleExportPdf}
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <FileText className="w-4 h-4 text-[#2D5A27] dark:text-[var(--zahed-gold)] shrink-0" />
                <span>{isAr ? 'كتاب PDF مصوّر' : 'Printable PDF Book'}</span>
              </button>

              {voiceNote ? (
                <button
                  type="button"
                  disabled={videoBusy}
                  onClick={handleExportAudioOnly}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Gift className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                  <span>{isAr ? 'ملف صوتي فقط' : 'Audio File Only'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                  )}
                  <span>
                    {copied
                      ? isAr
                        ? 'تم نسخ القصة والرابط ✓'
                        : 'Copied ✓'
                      : isAr
                        ? 'نسخ رابط القصة'
                        : 'Copy Story Link'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {statusMsg && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              {statusMsg}
            </div>
          )}

          {/* 2. Instant Social Media Sharing (WhatsApp, Facebook, Telegram, Native Share) */}
          <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
            <div className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {isAr ? '٢) مشاركة مباشرة على منصات التواصل:' : '2) Share Directly on Social Media:'}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <a
                href={`https://wa.me/?text=${encodedText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#256D3B] hover:bg-[#1E5930] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#18538A] hover:bg-[#134270] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'فيسبوك' : 'Facebook'}</span>
              </a>

              <a
                href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#1F6A8C] hover:bg-[#195773] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'تيليجرام' : 'Telegram'}</span>
              </a>

              <button
                type="button"
                onClick={handleNativeShare}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                <span>{isAr ? 'كل التطبيقات' : 'More Apps'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
