import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Download,
  Film,
  ImagePlus,
  Loader2,
  Lock,
  Palette,
  Pause,
  Play,
  RefreshCw,
  Share2,
  SlidersHorizontal,
  Trash2,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import {
  loadSavedStudioDesigns,
  saveStudioDesignsList,
  STUDIO_FONTS,
  STUDIO_FORMATS,
  STUDIO_FRAMES,
  STUDIO_THEMES,
  VERIFIED_STUDIO_QUOTES,
  type SavedStudioDesign,
  type StudioCardConfig,
  type StudioQuoteCategory,
} from '../../data/studioPresets';
import { exportStudioCardBlob, renderStudioCardToCanvas } from '../../lib/studioCardRenderer';
import {
  exportStudioCardVideo,
  isStudioVideoExportSupported,
} from '../../lib/studioVideoExporter';
import { requireSignedInForFeature } from '../../lib/guestAuthGate';
import {
  clearLastQueuedStudioCard,
  consumePendingStudioCard,
  peekPendingStudioCard,
  type StudioCardTransferPayload,
} from '../../lib/studioBridge';
import { DailyStatusCardPanel } from './DailyStatusCardPanel';

interface StudioAttachedAudio {
  audioUrl: string;
  fallbackAudioUrl?: string;
  labelAr: string;
  labelEn: string;
  durationSec?: number;
}

type EditorTab = 'content' | 'design' | 'typography';

function toArabicIndicDigits(n: number): string {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

const DEFAULT_CONFIG: StudioCardConfig = {
  kicker: VERIFIED_STUDIO_QUOTES[0].kickerAr,
  mainText: VERIFIED_STUDIO_QUOTES[0].textAr,
  source: VERIFIED_STUDIO_QUOTES[0].sourceAr,
  isQuranText: true,
  formatId: 'square',
  themeId: 'petrol_gold',
  fontId: 'amiri',
  frameId: 'geometric',
  fontSize: 48,
  align: 'center',
  showBrandFooter: true,
  showPattern: true,
  customBgScrim: 58,
};

export const AlZahidStudioWorkspace: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const initialPending = useMemo(() => peekPendingStudioCard(), []);
  const [hasIncomingCard, setHasIncomingCard] = useState<boolean>(() => Boolean(initialPending));

  const [config, setConfig] = useState<StudioCardConfig>(() => {
    const base: StudioCardConfig = isAr
      ? DEFAULT_CONFIG
      : {
          ...DEFAULT_CONFIG,
          kicker: VERIFIED_STUDIO_QUOTES[0].kickerEn,
          mainText: VERIFIED_STUDIO_QUOTES[0].textEn,
          source: VERIFIED_STUDIO_QUOTES[0].sourceEn,
          isQuranText: false,
          fontId: 'plex',
        };
    if (initialPending && initialPending.mainText) {
      return {
        ...base,
        kicker: initialPending.kicker || base.kicker,
        mainText: initialPending.mainText,
        source: initialPending.source || base.source,
        isQuranText: Boolean(initialPending.isQuranText),
        fontId: initialPending.isQuranText ? 'scheherazade' : base.fontId,
      };
    }
    return base;
  });
  const [activeTab, setActiveTab] = useState<EditorTab>(() =>
    initialPending ? 'design' : 'content'
  );
  const [quoteCategory, setQuoteCategory] = useState<StudioQuoteCategory>('quran');
  const [isContentLocked, setIsContentLocked] = useState<boolean>(() => {
    if (!initialPending) return true;
    return (
      initialPending.lockedContent !== false &&
      (Boolean(initialPending.lockedContent) ||
        Boolean(initialPending.isQuranText) ||
        /قرآن|سورة|حديث|البخاري|مسلم|نبي|رسول|الأنبياء|السيرة|Quran|Hadith|Prophet/i.test(
          `${initialPending.kicker} ${initialPending.source}`
        ))
    );
  });

  // Live Quran Ayah Importer (114 Surahs)
  const [pickSurah, setPickSurah] = useState<number>(2);
  const [pickAyah, setPickAyah] = useState<number>(255);
  const [fetchingAyah, setFetchingAyah] = useState<boolean>(false);
  const [ayahFetchMsg, setAyahFetchMsg] = useState<string | null>(null);

  // Custom Uploaded Background Photo
  const [customBgUrl, setCustomBgUrl] = useState<string | null>(null);
  const [customBgImg, setCustomBgImg] = useState<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Saved Designs in LocalStorage
  const [savedDesigns, setSavedDesigns] = useState<SavedStudioDesign[]>(() =>
    loadSavedStudioDesigns()
  );

  // Attached Authentic Audio Track (e.g. Sheikh Al-Shaarawi's real voice) for Studio Video export
  const [attachedAudio, setAttachedAudio] = useState<StudioAttachedAudio | null>(() =>
    initialPending?.audioUrl
      ? {
          audioUrl: initialPending.audioUrl,
          fallbackAudioUrl: initialPending.fallbackAudioUrl,
          labelAr: initialPending.audioLabelAr || 'تسجيل صوتي موثّق',
          labelEn: initialPending.audioLabelEn || 'Verified Audio Track',
          durationSec: initialPending.audioDurationSec,
        }
      : null
  );
  const [videoClipCap, setVideoClipCap] = useState<'full' | '30s'>('full');
  const [exportingVideo, setExportingVideo] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [previewPlayingAudio, setPreviewPlayingAudio] = useState<boolean>(false);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const videoAbortRef = useRef<AbortController | null>(null);

  // Export & Feedback States
  const [exporting, setExporting] = useState<boolean>(false);
  const [sharing, setSharing] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeFormat = useMemo(
    () => STUDIO_FORMATS.find((f) => f.id === config.formatId) || STUDIO_FORMATS[0],
    [config.formatId]
  );

  const selectedSurahMeta = useMemo(
    () => QURAN_SURAHS.find((s) => s.number === pickSurah) || QURAN_SURAHS[0],
    [pickSurah]
  );

  const filteredQuotes = useMemo(
    () => VERIFIED_STUDIO_QUOTES.filter((q) => q.category === quoteCategory),
    [quoteCategory]
  );

  const showToast = (msg: string) => {
    setActionFeedback(msg);
    window.setTimeout(() => {
      setActionFeedback((cur) => (cur === msg ? null : cur));
    }, 3200);
  };

  // Auto-load incoming verse, Hadith, Dhikr, or Community achievement sent via "صمّم كبطاقة"
  useEffect(() => {
    const applyPayload = (payload: StudioCardTransferPayload) => {
      setConfig((prev) => ({
        ...prev,
        kicker: payload.kicker || prev.kicker,
        mainText: payload.mainText,
        source: payload.source || prev.source,
        isQuranText: Boolean(payload.isQuranText),
        fontId: payload.isQuranText ? 'scheherazade' : prev.fontId,
        formatId: payload.preferVideoMode ? 'story' : prev.formatId,
      }));
      if (payload.audioUrl) {
        setAttachedAudio({
          audioUrl: payload.audioUrl,
          fallbackAudioUrl: payload.fallbackAudioUrl,
          labelAr: payload.audioLabelAr || 'تسجيل صوتي موثّق',
          labelEn: payload.audioLabelEn || 'Verified Audio Track',
          durationSec: payload.audioDurationSec,
        });
        setVideoClipCap((payload.audioDurationSec || 0) > 120 ? '30s' : 'full');
      } else {
        setAttachedAudio(null);
      }
      // Automatically lock text whenever Quran, Hadith, or explicitly verified Prophet/Seerah content arrives
      const shouldLock =
        payload.lockedContent !== false &&
        (Boolean(payload.lockedContent) ||
          Boolean(payload.isQuranText) ||
          /قرآن|سورة|حديث|البخاري|مسلم|نبي|رسول|الأنبياء|السيرة|الشعراوي|Quran|Hadith|Prophet|Shaarawi/i.test(
            `${payload.kicker} ${payload.source}`
          ));
      setIsContentLocked(shouldLock);
      setHasIncomingCard(true);
      setActiveTab('design');
      showToast(
        isAr
          ? payload.audioUrl
            ? 'تم تجهيز الدعاء والصوت الأصلي في الاستوديو — صدّره كصورة HD أو فيديو بالصوت ✓'
            : shouldLock
              ? 'تم تجهيز النص الموثّق في الاستوديو (محمي من التعديل) — اختر التصميم وحمّل بطاقتك ✓'
              : 'تم تجهيز النص المطلوب في الاستوديو — اختر السمة والمقاس وحمّل بطاقتك ✓'
          : payload.audioUrl
            ? 'Supplication & original voice loaded in Studio — export as HD Image or Audio Video ✓'
            : shouldLock
              ? 'Verified text loaded (protected from editing) — choose your design & download ✓'
              : 'Your selected text is loaded in Studio — pick a theme & download ✓'
      );
    };

    const pending = consumePendingStudioCard();
    if (pending) {
      applyPayload(pending);
      window.setTimeout(() => clearLastQueuedStudioCard(), 1500);
    }

    const onTransfer = (ev: Event) => {
      const detail = (ev as CustomEvent<StudioCardTransferPayload>).detail;
      if (detail && detail.mainText) {
        consumePendingStudioCard();
        applyPayload(detail);
        window.setTimeout(() => clearLastQueuedStudioCard(), 1500);
      }
    };
    window.addEventListener('zahed:studio-load-card', onTransfer);
    return () => window.removeEventListener('zahed:studio-load-card', onTransfer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAr]);

  // Load custom uploaded background image into HTMLImageElement
  useEffect(() => {
    if (!customBgUrl) {
      setCustomBgImg(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setCustomBgImg(img);
    img.onerror = () => setCustomBgImg(null);
    img.src = customBgUrl;
  }, [customBgUrl]);

  // Live Canvas Rendering (updates on every setting change & once fonts finish loading)
  useEffect(() => {
    const draw = () => {
      if (previewCanvasRef.current) {
        renderStudioCardToCanvas(previewCanvasRef.current, config, customBgImg);
      }
    };
    draw();
    let active = true;
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (active) draw();
      });
    }
    return () => {
      active = false;
    };
  }, [config, customBgImg]);

  // Clean up preview audio & video export abort controller on unmount
  useEffect(() => {
    return () => {
      videoAbortRef.current?.abort();
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
        previewAudioRef.current.removeAttribute('src');
        previewAudioRef.current.load();
      }
    };
  }, []);

  const stopPreviewAudio = () => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
    }
    setPreviewPlayingAudio(false);
  };

  const handleTogglePreviewAudio = async () => {
    if (!attachedAudio) return;
    if (previewPlayingAudio && previewAudioRef.current) {
      previewAudioRef.current.pause();
      setPreviewPlayingAudio(false);
      return;
    }
    if (!previewAudioRef.current) {
      previewAudioRef.current = new Audio();
    }
    const audio = previewAudioRef.current;
    const targetSrc = `/api/stream-proxy?url=${encodeURIComponent(attachedAudio.audioUrl)}`;
    if (audio.src !== window.location.origin + targetSrc) {
      audio.src = targetSrc;
      audio.onended = () => setPreviewPlayingAudio(false);
      audio.onerror = () => {
        if (attachedAudio.fallbackAudioUrl && !audio.src.includes(encodeURIComponent(attachedAudio.fallbackAudioUrl))) {
          audio.src = `/api/stream-proxy?url=${encodeURIComponent(attachedAudio.fallbackAudioUrl)}`;
          void audio.play().catch(() => setPreviewPlayingAudio(false));
        } else {
          setPreviewPlayingAudio(false);
        }
      };
    }
    try {
      await audio.play();
      setPreviewPlayingAudio(true);
    } catch {
      setPreviewPlayingAudio(false);
    }
  };

  const handleExportVideo = async () => {
    if (!attachedAudio) return;
    if (!requireSignedInForFeature('studio')) return;
    if (!isStudioVideoExportSupported()) {
      showToast(
        isAr
          ? 'تصدير الفيديو غير مدعوم في هذا المتصفح — يمكنك تنزيل الصورة HD.'
          : 'Video export is not supported in this browser — you can download HD PNG.'
      );
      return;
    }
    stopPreviewAudio();
    const ac = new AbortController();
    videoAbortRef.current = ac;
    setExportingVideo(true);
    setVideoProgress(5);
    try {
      const result = await exportStudioCardVideo({
        config,
        customBgImage: customBgImg,
        audioUrl: attachedAudio.audioUrl,
        fallbackAudioUrl: attachedAudio.fallbackAudioUrl,
        maxDurationSec: videoClipCap === '30s' ? 30 : 120,
        onProgress: (pct) => setVideoProgress(pct),
        signal: ac.signal,
      });
      const url = URL.createObjectURL(result.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `al-zahid-video-${config.formatId}-${Date.now()}.${result.ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(
        isAr
          ? `تم تنزيل الفيديو بالصوت بنجاح (${result.ext.toUpperCase()}) ✓`
          : `Audio video downloaded successfully (${result.ext.toUpperCase()}) ✓`
      );
    } catch (err) {
      if ((err as Error)?.message !== 'aborted') {
        showToast(
          isAr
            ? 'تعذّر تصدير الفيديو حالياً — تأكد من الاتصال وحاول مجدداً.'
            : 'Could not export video right now — please check connection and retry.'
        );
      }
    } finally {
      setExportingVideo(false);
      setVideoProgress(0);
      videoAbortRef.current = null;
    }
  };

  const handleCancelVideoExport = () => {
    videoAbortRef.current?.abort();
    setExportingVideo(false);
    setVideoProgress(0);
  };

  const handleFetchVerifiedAyah = async () => {
    const maxAyahs = selectedSurahMeta.ayahCount;
    const safeAyah = Math.max(1, Math.min(maxAyahs, pickAyah));
    setPickAyah(safeAyah);
    setFetchingAyah(true);
    setAyahFetchMsg(null);

    try {
      const edition = isAr ? 'quran-uthmani' : 'en.sahih';
      const res = await fetch(
        `https://api.alquran.cloud/v1/ayah/${pickSurah}:${safeAyah}/${edition}`
      );
      if (!res.ok) throw new Error('network');
      const json = await res.json();
      const text = String(json?.data?.text || '').trim();
      if (!text) throw new Error('empty');

      setIsContentLocked(true);
      setConfig((prev) => ({
        ...prev,
        kicker: isAr ? 'من كتاب الله الكريم' : 'From the Holy Quran',
        mainText: text,
        source: isAr
          ? `سورة ${selectedSurahMeta.nameAr} — الآية ${toArabicIndicDigits(safeAyah)}`
          : `Surah ${selectedSurahMeta.nameEn} — Verse ${safeAyah}`,
        isQuranText: isAr,
        fontId: isAr ? 'scheherazade' : prev.fontId,
      }));
      setAyahFetchMsg(
        isAr
          ? `تم إدراج الآية ${toArabicIndicDigits(safeAyah)} من سورة ${selectedSurahMeta.nameAr} بنجاح ✓`
          : `Inserted Surah ${selectedSurahMeta.nameEn} Ayah ${safeAyah} ✓`
      );
    } catch {
      setAyahFetchMsg(
        isAr
          ? 'تعذّر جلب الآية حالياً — تأكد من الاتصال أو اختر من النصوص الموثّقة الجاهزة بالأسفل.'
          : 'Could not fetch verse right now — check connection or choose a verified preset below.'
      );
    } finally {
      setFetchingAyah(false);
    }
  };

  const handleUploadBg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customBgUrl) {
      URL.revokeObjectURL(customBgUrl);
    }
    const objUrl = URL.createObjectURL(file);
    setCustomBgUrl(objUrl);
    e.target.value = '';
    showToast(isAr ? 'تم تطبيق صورتك كخلفية للبطاقة ✓' : 'Custom background applied ✓');
  };

  const handleClearCustomBg = () => {
    if (customBgUrl) {
      URL.revokeObjectURL(customBgUrl);
    }
    setCustomBgUrl(null);
    setCustomBgImg(null);
  };

  const handleDownloadPng = async () => {
    if (!requireSignedInForFeature('studio')) return;
    setExporting(true);
    try {
      const blob = await exportStudioCardBlob(config, customBgImg);
      if (!blob) throw new Error('blob');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `al-zahid-card-${config.formatId}-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast(
        isAr
          ? `تم تنزيل البطاقة بجودة عالية (${activeFormat.width}×${activeFormat.height}) ✓`
          : `Downloaded HD PNG (${activeFormat.width}×${activeFormat.height}) ✓`
      );
    } catch {
      showToast(isAr ? 'تعذّر تصدير الصورة الآن.' : 'Could not export image.');
    } finally {
      setExporting(false);
    }
  };

  const handleShareCard = async () => {
    if (!requireSignedInForFeature('studio')) return;
    setSharing(true);
    try {
      const blob = await exportStudioCardBlob(config, customBgImg);
      if (!blob) throw new Error('blob');
      const file = new File([blob], `al-zahid-card.png`, { type: 'image/png' });
      const shareText = `${config.isQuranText ? `﴿ ${config.mainText} ﴾` : config.mainText}\n— ${config.source}\n(موسوعة الزاهد)`;

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: isAr ? 'بطاقة من استوديو الزاهد' : 'Al-Zahid Studio Card',
          text: shareText,
          files: [file],
        });
        showToast(isAr ? 'تمت المشاركة بنجاح ✓' : 'Shared successfully ✓');
      } else {
        // Fallback: download PNG + copy formatted text
        await handleDownloadPng();
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(shareText).catch(() => {});
        }
      }
    } catch {
      // user cancelled native share sheet — ignore silently
    } finally {
      setSharing(false);
    }
  };

  const handleCopyQuote = async () => {
    const formatted = `${config.isQuranText ? `﴿ ${config.mainText} ﴾` : config.mainText}\n— ${config.source}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSaveDesign = () => {
    const cleanTitle =
      config.source.trim() ||
      config.mainText.trim().slice(0, 32) ||
      (isAr ? 'تصميم محفوظ' : 'Saved Design');
    const newDesign: SavedStudioDesign = {
      id: `studio_${Date.now()}`,
      title: cleanTitle,
      savedAt: Date.now(),
      config: { ...config },
    };
    const next = [newDesign, ...savedDesigns].slice(0, 24);
    setSavedDesigns(next);
    saveStudioDesignsList(next);
    showToast(isAr ? 'تم حفظ التصميم في معرضك المحلي ✓' : 'Design saved to your studio gallery ✓');
  };

  const handleDeleteSavedDesign = (id: string) => {
    const next = savedDesigns.filter((d) => d.id !== id);
    setSavedDesigns(next);
    saveStudioDesignsList(next);
  };

  const handleInspireRandom = () => {
    const randQuote =
      VERIFIED_STUDIO_QUOTES[Math.floor(Math.random() * VERIFIED_STUDIO_QUOTES.length)];
    const randTheme = STUDIO_THEMES[Math.floor(Math.random() * STUDIO_THEMES.length)];
    const randFrame = STUDIO_FRAMES[Math.floor(Math.random() * STUDIO_FRAMES.length)];
    handleClearCustomBg();
    setConfig((prev) => ({
      ...prev,
      kicker: isAr ? randQuote.kickerAr : randQuote.kickerEn,
      mainText: isAr ? randQuote.textAr : randQuote.textEn,
      source: isAr ? randQuote.sourceAr : randQuote.sourceEn,
      isQuranText: Boolean(randQuote.isQuran && isAr),
      themeId: randTheme.id,
      frameId: randFrame.id,
    }));
  };

  return (
    <div className="space-y-6">
      {/* When arriving from an encyclopedia quote/verse/saying, show the exact Studio Designer FIRST so the requested card appears immediately on top! */}
      {!hasIncomingCard && <DailyStatusCardPanel />}

      <section
        aria-label={isAr ? 'استوديو الزاهد لتصميم البطاقات المعرفية' : 'Al-Zahid Knowledge Card Studio'}
        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden"
      >
      {/* Clean Studio Header Bar */}
      <div className="px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {isAr ? 'استوديو الزاهد — مصمّم البطاقات الموثّقة' : 'Al-Zahid Studio — Verified Card Designer'}
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5 tabular-nums">
            {isAr
              ? `تصدير فوري بدقة عالية (${activeFormat.width}×${activeFormat.height}) · ${activeFormat.labelAr} (${activeFormat.ratioLabel}) · يعمل أوفلاين`
              : `HD PNG Export (${activeFormat.width}×${activeFormat.height}) · ${activeFormat.labelEn} (${activeFormat.ratioLabel}) · Offline Ready`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleInspireRandom}
          className="h-9 px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
          <span>{isAr ? 'اقتراح تصميم موثّق' : 'Inspire Design'}</span>
        </button>
      </div>

      {/* Main 2-Column Studio Grid: Live HD Preview Stage + Tabbed Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-[var(--border-hairline)]">
        {/* LEFT/START COLUMN (7 cols): Live Canvas Stage + Primary Export Dock */}
        <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-5 bg-[var(--bg-canvas)]/40">
          <div className="flex items-center justify-center min-h-[300px] sm:min-h-[420px]">
            <div
              className="relative w-full flex items-center justify-center"
              style={{
                maxWidth:
                  config.formatId === 'story'
                    ? '320px'
                    : config.formatId === 'portrait'
                      ? '410px'
                      : config.formatId === 'landscape'
                        ? '640px'
                        : '480px',
              }}
            >
              <canvas
                ref={previewCanvasRef}
                aria-label={isAr ? 'معاينة حية للبطاقة المعرفية' : 'Live Islamic card preview'}
                className="w-full h-auto rounded-xl shadow-xl border border-[var(--border-hairline)] block"
              />
            </div>
          </div>

          {/* Primary Export & Share Action Bar */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
            {attachedAudio && (
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => void handleTogglePreviewAudio()}
                      aria-label={previewPlayingAudio ? 'Pause' : 'Play'}
                      className="w-8 h-8 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90"
                    >
                      {previewPlayingAudio ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 ms-0.5" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1">
                        <Volume2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{isAr ? 'الصوت المرفق للفيديو' : 'Attached Video Audio'}</span>
                      </div>
                      <div className="text-xs font-bold text-[var(--text-primary)] break-words leading-snug">
                        {isAr ? attachedAudio.labelAr : attachedAudio.labelEn}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={exportingVideo}
                      onClick={() => setVideoClipCap('30s')}
                      className={`h-7 px-2.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                        videoClipCap === '30s'
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {isAr ? 'حالة ٣٠ ثانية' : '30s Status'}
                    </button>
                    <button
                      type="button"
                      disabled={exportingVideo}
                      onClick={() => setVideoClipCap('full')}
                      className={`h-7 px-2.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                        videoClipCap === 'full'
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {isAr ? 'الدعاء كامل' : 'Full Audio'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopPreviewAudio();
                        setAttachedAudio(null);
                      }}
                      title={isAr ? 'إزالة الصوت' : 'Remove audio'}
                      className="h-7 w-7 rounded-lg border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {exportingVideo ? (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--zahed-gold)] transition-all duration-200"
                        style={{ width: `${videoProgress}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold tabular-nums text-[var(--text-primary)]">
                      {videoProgress}%
                    </span>
                    <button
                      type="button"
                      onClick={handleCancelVideoExport}
                      className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      {isAr ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleExportVideo()}
                    className="w-full h-11 px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    <Film className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'تنزيل فيديو بالصوت الأصلي (MP4 / WebM)'
                        : 'Download Video with Authentic Voice'}
                    </span>
                  </button>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                disabled={exporting || exportingVideo}
                onClick={handleDownloadPng}
                className="col-span-2 sm:col-span-2 h-11 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 disabled:opacity-60 transition-opacity"
              >
                {exporting ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                ) : (
                  <Download className="w-4 h-4 shrink-0" />
                )}
                <span>{isAr ? 'تنزيل الصورة HD' : 'Download HD PNG'}</span>
              </button>

              <button
                type="button"
                disabled={sharing || exportingVideo}
                onClick={handleShareCard}
                className="h-11 px-3 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-subtle)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Share2 className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span>{isAr ? 'مشاركة' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={handleSaveDesign}
                className="h-11 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Bookmark className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span>{isAr ? 'حفظ' : 'Save'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
              <button
                type="button"
                onClick={handleCopyQuote}
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-semibold cursor-pointer"
              >
                {copiedText ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{isAr ? 'تم نسخ النص والمصدر ✓' : 'Text & source copied ✓'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isAr ? 'نسخ النص مع المصدر' : 'Copy text with source'}</span>
                  </>
                )}
              </button>

              {actionFeedback && (
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {actionFeedback}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT/END COLUMN (5 cols): Clean Tabbed Studio Controls */}
        <div className="lg:col-span-5 flex flex-col">
          {/* Segmented Control Tabs */}
          <div className="p-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setActiveTab('content')}
                className={`min-h-[40px] min-w-0 px-1.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1 leading-tight text-center cursor-pointer transition-colors ${
                  activeTab === 'content'
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'النص' : 'Text'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('design')}
                className={`min-h-[40px] min-w-0 px-1.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1 leading-tight text-center cursor-pointer transition-colors ${
                  activeTab === 'design'
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Palette className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'التصميم' : 'Design'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('typography')}
                className={`min-h-[40px] min-w-0 px-1.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1 leading-tight text-center cursor-pointer transition-colors ${
                  activeTab === 'typography'
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Type className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'الخط والحفظ' : 'Type'}</span>
              </button>
            </div>
          </div>

          {/* Tab Panel Body */}
          <div className="p-4 sm:p-5 space-y-5 lg:overflow-y-auto lg:max-h-[680px]">
            {/* ==================== TAB 1: CONTENT ==================== */}
            {activeTab === 'content' && (
              <>
                {/* Live Quran Ayah Picker (All 114 Surahs) */}
                <div className="space-y-2.5 pb-4 border-b border-[var(--border-hairline)]">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {isAr ? 'استيراد أي آية موثّقة من المصحف مباشرة' : 'Import Any Verified Quran Ayah'}
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <select
                      value={pickSurah}
                      onChange={(e) => {
                        setPickSurah(Number(e.target.value));
                        setPickAyah(1);
                      }}
                      aria-label={isAr ? 'اختر السورة' : 'Select Surah'}
                      className="col-span-6 h-10 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {QURAN_SURAHS.map((s) => (
                        <option key={s.number} value={s.number}>
                          {s.number}. {isAr ? s.nameAr : s.nameEn}
                        </option>
                      ))}
                    </select>

                    <input
                      type="number"
                      min={1}
                      max={selectedSurahMeta.ayahCount}
                      value={pickAyah}
                      onChange={(e) => setPickAyah(Math.max(1, Number(e.target.value) || 1))}
                      aria-label={isAr ? 'رقم الآية' : 'Ayah number'}
                      className="col-span-3 h-10 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-center text-[var(--text-primary)] tabular-nums"
                    />

                    <button
                      type="button"
                      disabled={fetchingAyah}
                      onClick={handleFetchVerifiedAyah}
                      className="col-span-3 h-10 px-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center cursor-pointer disabled:opacity-60"
                    >
                      {fetchingAyah ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : isAr ? (
                        'إدراج'
                      ) : (
                        'Insert'
                      )}
                    </button>
                  </div>
                  {ayahFetchMsg && (
                    <p className="text-[11px] font-semibold text-[var(--accent-secondary)]">
                      {ayahFetchMsg}
                    </p>
                  )}
                </div>

                {/* Verified Ready Library (Quran / Hadith / Adhkar) */}
                <div className="space-y-2.5 pb-4 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {isAr ? 'مختارات موثّقة جاهزة (أوفلاين)' : 'Verified Offline Presets'}
                    </span>
                    <div className="flex items-center gap-1">
                      {(
                        [
                          { id: 'quran', ar: 'قرآن', en: 'Quran' },
                          { id: 'hadith', ar: 'أحاديث', en: 'Hadith' },
                          { id: 'adhkar', ar: 'أذكار', en: 'Adhkar' },
                        ] as const
                      ).map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setQuoteCategory(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            quoteCategory === cat.id
                              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]'
                          }`}
                        >
                          {isAr ? cat.ar : cat.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="max-h-40 overflow-y-auto space-y-1.5 pe-1">
                    {filteredQuotes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setIsContentLocked(item.category === 'quran' || item.category === 'hadith');
                          setConfig((prev) => ({
                            ...prev,
                            kicker: isAr ? item.kickerAr : item.kickerEn,
                            mainText: isAr ? item.textAr : item.textEn,
                            source: isAr ? item.sourceAr : item.sourceEn,
                            isQuranText: Boolean(item.isQuran && isAr),
                          }));
                        }}
                        className="w-full text-start p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] transition-colors cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-[var(--text-primary)] break-words leading-snug leading-relaxed">
                          {isAr ? item.textAr : item.textEn}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-1">
                          {isAr ? item.sourceAr : item.sourceEn}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Text Fields */}
                <div className="space-y-3">
                  {isContentLocked && (
                    <div className="p-3 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-elevated)] text-xs text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 font-bold text-[var(--text-primary)]">
                        <Lock className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
                        <span>
                          {isAr
                            ? 'النص القرآني / النبوي الموثّق محمي من التعديل حفاظاً على الأمانة العلمية؛ يمكنك تعديل التصميم والألوان والخطوط فقط.'
                            : 'Verified sacred/prophetic text is locked to preserve authenticity; customize layout, colors, and fonts freely.'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsContentLocked(false);
                          setConfig((p) => ({
                            ...p,
                            kicker: isAr ? 'خاطرة إيمانية' : 'Personal Reflection',
                            mainText: '',
                            source: '',
                            isQuranText: false,
                          }));
                        }}
                        className="text-[11px] font-bold text-[var(--accent-emerald)] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {isAr ? 'كتابة خاطرة شخصية جديدة' : 'Write a new personal note'}
                      </button>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {isAr ? 'العنوان العلوي (اختياري)' : 'Top Header Label (Optional)'}
                    </label>
                    <input
                      type="text"
                      readOnly={isContentLocked}
                      value={config.kicker}
                      onChange={(e) => {
                        if (isContentLocked) return;
                        setConfig((p) => ({ ...p, kicker: e.target.value }));
                      }}
                      placeholder={isAr ? 'مثال: آية وتدبّر · حديث شريف' : 'e.g., Quranic Reflection'}
                      className={`w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] ${
                        isContentLocked ? 'bg-[var(--bg-elevated)] opacity-85 cursor-not-allowed' : 'bg-[var(--bg-canvas)]'
                      }`}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label className="text-xs font-bold text-[var(--text-secondary)]">
                        {isAr ? 'النص الرئيسي للبطاقة' : 'Main Card Text'}
                      </label>
                      {!isContentLocked && (
                        <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={config.isQuranText}
                            onChange={(e) =>
                              setConfig((p) => ({ ...p, isQuranText: e.target.checked }))
                            }
                            className="accent-[var(--zahed-gold)]"
                          />
                          <span>{isAr ? 'أقواس قرآنية ﴿ ﴾' : 'Quranic Brackets'}</span>
                        </label>
                      )}
                    </div>
                    <textarea
                      rows={4}
                      readOnly={isContentLocked}
                      value={config.mainText}
                      onChange={(e) => {
                        if (isContentLocked) return;
                        setConfig((p) => ({ ...p, mainText: e.target.value }));
                      }}
                      className={`w-full p-3 rounded-xl border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] leading-relaxed resize-y ${
                        isContentLocked ? 'bg-[var(--bg-elevated)] opacity-85 cursor-not-allowed' : 'bg-[var(--bg-canvas)]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {isAr ? 'المصدر أو التوثيق' : 'Verified Source / Citation'}
                    </label>
                    <input
                      type="text"
                      readOnly={isContentLocked}
                      value={config.source}
                      onChange={(e) => {
                        if (isContentLocked) return;
                        setConfig((p) => ({ ...p, source: e.target.value }));
                      }}
                      placeholder={isAr ? 'مثال: سورة الرعد — الآية ٢٨' : 'e.g., Surah Ar-Ra’d — 28'}
                      className={`w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] ${
                        isContentLocked ? 'bg-[var(--bg-elevated)] opacity-85 cursor-not-allowed' : 'bg-[var(--bg-canvas)]'
                      }`}
                    />
                  </div>
                </div>
              </>
            )}

            {/* ==================== TAB 2: DESIGN & SIZE ==================== */}
            {activeTab === 'design' && (
              <>
                {/* Aspect Ratio / Export Size */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {isAr ? 'مقاس البطاقة (جودة HD)' : 'Card Format (HD)'}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {STUDIO_FORMATS.map((fmt) => {
                      const active = config.formatId === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => setConfig((p) => ({ ...p, formatId: fmt.id }))}
                          className={`text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold">
                            <span>{isAr ? fmt.labelAr : fmt.labelEn}</span>
                            <span
                              className={`tabular-nums ${
                                active ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                              }`}
                            >
                              {fmt.ratioLabel}
                            </span>
                          </div>
                          <div
                            className={`text-[11px] mt-1 leading-snug ${
                              active ? 'text-white/80' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {isAr ? fmt.useAr : fmt.useEn}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Curated Visual Themes */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {isAr ? 'السمة اللونية (٧ لوحات تراثية)' : 'Color Theme (7 Curatorial Palettes)'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {STUDIO_THEMES.map((th) => {
                      const active = !customBgImg && config.themeId === th.id;
                      return (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => {
                            handleClearCustomBg();
                            setConfig((p) => ({ ...p, themeId: th.id }));
                          }}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-start cursor-pointer transition-colors ${
                            active
                              ? 'border-[var(--zahed-gold)] bg-[var(--bg-surface-subtle)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)]'
                          }`}
                        >
                          <span
                            className="w-7 h-7 rounded-lg shrink-0 border border-black/15"
                            style={{
                              background: `linear-gradient(135deg, ${th.bgStart}, ${th.bgEnd})`,
                              boxShadow: `inset 0 0 0 2px ${th.accentColor}`,
                            }}
                          />
                          <span className="text-xs font-bold text-[var(--text-primary)] leading-snug">
                            {isAr ? th.nameAr : th.nameEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Background Image Upload */}
                <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {isAr ? 'أو استخدم صورة من جهازك كخلفية' : 'Or Upload Custom Background Photo'}
                    </span>
                    {customBgUrl && (
                      <button
                        type="button"
                        onClick={handleClearCustomBg}
                        className="text-xs font-semibold text-[var(--status-alert)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إزالة الصورة' : 'Remove'}</span>
                      </button>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUploadBg}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-10 px-3 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4 text-[var(--accent-secondary)]" />
                    <span>
                      {customBgUrl
                        ? isAr
                          ? 'تغيير صورة الخلفية'
                          : 'Change Background Photo'
                        : isAr
                          ? 'اختيار صورة من هاتفك أو جهازك'
                          : 'Choose Photo from Device'}
                    </span>
                  </button>

                  {customBgUrl && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-secondary)]">
                        <span>{isAr ? 'تعتيم الخلفية لوضوح الخط' : 'Backdrop Contrast Scrim'}</span>
                        <span className="tabular-nums">{config.customBgScrim}%</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={85}
                        value={config.customBgScrim}
                        onChange={(e) =>
                          setConfig((p) => ({ ...p, customBgScrim: Number(e.target.value) }))
                        }
                        className="w-full accent-[var(--zahed-gold)] cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                {/* Decorative Frame & Pattern Toggles */}
                <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {isAr ? 'نمط الإطار والزخرفة' : 'Frame & Ornament Style'}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {STUDIO_FRAMES.map((fr) => {
                      const active = config.frameId === fr.id;
                      return (
                        <button
                          key={fr.id}
                          type="button"
                          onClick={() => setConfig((p) => ({ ...p, frameId: fr.id }))}
                          className={`h-9 px-3 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                            active
                              ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                          }`}
                        >
                          {isAr ? fr.nameAr : fr.nameEn}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.showPattern}
                        onChange={(e) =>
                          setConfig((p) => ({ ...p, showPattern: e.target.checked }))
                        }
                        className="accent-[var(--zahed-gold)]"
                      />
                      <span>{isAr ? 'زخرفة هندسية هادئة' : 'Subtle Geometric Lattice'}</span>
                    </label>

                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.showBrandFooter}
                        onChange={(e) =>
                          setConfig((p) => ({ ...p, showBrandFooter: e.target.checked }))
                        }
                        className="accent-[var(--zahed-gold)]"
                      />
                      <span>{isAr ? 'توقيع موسوعة الزاهد' : 'Al-Zahid Signature'}</span>
                    </label>
                  </div>
                </div>
              </>
            )}

            {/* ==================== TAB 3: TYPOGRAPHY & SAVED ==================== */}
            {activeTab === 'typography' && (
              <>
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {isAr ? 'نوع الخط العربي' : 'Calligraphic Font'}
                  </div>
                  <div className="space-y-1.5">
                    {STUDIO_FONTS.map((f) => {
                      const active = config.fontId === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setConfig((p) => ({ ...p, fontId: f.id }))}
                          className={`w-full text-start px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                          }`}
                        >
                          <span className="text-xs font-bold">{isAr ? f.nameAr : f.nameEn}</span>
                          <span
                            className="text-base"
                            style={{ fontFamily: f.fontFamily }}
                          >
                            {isAr ? 'بسم الله' : 'Aa'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Font Size + Alignment */}
                <div className="space-y-3 pt-3 border-t border-[var(--border-hairline)]">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                        <span>{isAr ? 'حجم الخط' : 'Font Size'}</span>
                      </span>
                      <span className="tabular-nums text-[var(--accent-secondary)]">
                        {config.fontSize}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={28}
                      max={68}
                      value={config.fontSize}
                      onChange={(e) =>
                        setConfig((p) => ({ ...p, fontSize: Number(e.target.value) }))
                      }
                      aria-label={isAr ? 'حجم الخط' : 'Font size'}
                      className="w-full accent-[var(--zahed-gold)] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-[var(--text-primary)]">
                      {isAr ? 'محاذاة النص' : 'Text Alignment'}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'right', icon: AlignRight, ar: 'يمين', en: 'Right' },
                          { id: 'center', icon: AlignCenter, ar: 'وسط', en: 'Center' },
                          { id: 'left', icon: AlignLeft, ar: 'يسار', en: 'Left' },
                        ] as const
                      ).map((al) => {
                        const Icon = al.icon;
                        const active = config.align === al.id;
                        return (
                          <button
                            key={al.id}
                            type="button"
                            onClick={() => setConfig((p) => ({ ...p, align: al.id }))}
                            className={`h-9 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                              active
                                ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span>{isAr ? al.ar : al.en}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Saved Designs Gallery */}
                <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {isAr
                        ? `تصاميمي المحفوظة (${savedDesigns.length})`
                        : `Saved Studio Designs (${savedDesigns.length})`}
                    </span>
                  </div>

                  {savedDesigns.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)] py-3">
                      {isAr
                        ? 'لم تحفظ أي تصميم بعد. اضغط زر «حفظ» أسفل البطاقة للاحتفاظ بتصميمك هنا.'
                        : 'No saved designs yet. Click “Save” below the canvas to keep your cards here.'}
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto pe-1">
                      {savedDesigns.map((item) => (
                        <div
                          key={item.id}
                          className="p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex items-center justify-between gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              handleClearCustomBg();
                              setConfig(item.config);
                              showToast(isAr ? 'تم فتح التصميم المحفوظ ✓' : 'Loaded saved design ✓');
                            }}
                            className="flex-1 text-start min-w-0 cursor-pointer"
                          >
                            <div className="text-xs font-bold text-[var(--text-primary)] break-words leading-snug">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)] break-words leading-snug">
                              {item.config.mainText}
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSavedDesign(item.id)}
                            aria-label={isAr ? 'حذف التصميم' : 'Delete design'}
                            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--status-alert)] cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};
