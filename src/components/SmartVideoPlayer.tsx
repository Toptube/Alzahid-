import React, { useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, Play, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface ParsedVideo {
  provider: 'youtube' | 'youtube_shorts' | 'vimeo' | 'direct' | 'unknown';
  embedUrl: string;
  isVertical: boolean;
}

/**
 * Automatically parses YouTube standard links, YouTube Shorts, youtu.be,
 * Vimeo links, and direct MP4/WebM files into an in-page embed configuration.
 */
export function parseVideoUrl(rawUrl: string): ParsedVideo {
  const cleaned = rawUrl.trim();
  if (!cleaned) {
    return { provider: 'unknown', embedUrl: '', isVertical: false };
  }

  try {
    const url = new URL(cleaned);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return { provider: 'unknown', embedUrl: '', isVertical: false };
    }
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    // YouTube Shorts
    if ((host === 'youtube.com' || host === 'm.youtube.com') && url.pathname.startsWith('/shorts/')) {
      const id = url.pathname.split('/')[2]?.split('?')[0];
      if (id) {
        return {
          provider: 'youtube_shorts',
          embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`,
          isVertical: true,
        };
      }
    }

    // YouTube standard watch?v=... or /embed/...
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v) {
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v)}?rel=0&modestbranding=1`,
          isVertical: false,
        };
      }
      if (url.pathname.startsWith('/embed/')) {
        const id = url.pathname.split('/')[2];
        if (id) {
          return {
            provider: 'youtube',
            embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`,
            isVertical: false,
          };
        }
      }
    }

    // youtu.be short link
    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (id) {
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`,
          isVertical: false,
        };
      }
    }

    // Vimeo
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const match = /\/(\d+)/.exec(url.pathname);
      if (match?.[1]) {
        return {
          provider: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${match[1]}`,
          isVertical: false,
        };
      }
    }

    // Direct HTML5 video
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url.pathname)) {
      return {
        provider: 'direct',
        embedUrl: cleaned,
        isVertical: false,
      };
    }
  } catch {
    return { provider: 'unknown', embedUrl: '', isVertical: false };
  }

  return { provider: 'unknown', embedUrl: '', isVertical: false };
}

interface SmartVideoPlayerProps {
  url: string;
  title?: string;
  caption?: string;
}

export const SmartVideoPlayer: React.FC<SmartVideoPlayerProps> = ({
  url,
  title,
  caption,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const parsed = useMemo(() => parseVideoUrl(url), [url]);

  const [sizeMode, setSizeMode] = useState<'compact' | 'normal' | 'large'>('normal');
  const [closed, setClosed] = useState(false);
  const [theaterOpen, setTheaterOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  if (!parsed.embedUrl) {
    return (
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-xs text-[var(--text-muted)]">
        {isAr
          ? 'رابط الفيديو غير مدعوم أو فارغ. الصق رابط يوتيوب عادي أو Shorts أو Vimeo أو ملف MP4.'
          : 'Video URL is empty or unsupported. Paste a YouTube, YouTube Shorts, Vimeo, or direct MP4 URL.'}
      </div>
    );
  }

  if (closed) {
    return (
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-[var(--text-secondary)] break-words leading-snug">
          {title || (isAr ? 'تم إغلاق مشغّل الفيديو' : 'Video player closed')}
        </span>
        <button
          type="button"
          onClick={() => setClosed(false)}
          className="min-h-[34px] px-3 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{isAr ? 'إعادة فتح الفيديو' : 'Reopen Video'}</span>
        </button>
      </div>
    );
  }

  const handleZoomIn = () => {
    setSizeMode((prev) => (prev === 'compact' ? 'normal' : 'large'));
  };

  const handleZoomOut = () => {
    setSizeMode((prev) => (prev === 'large' ? 'normal' : 'compact'));
  };

  const handleFullscreen = async () => {
    if (containerRef.current && document.fullscreenEnabled) {
      try {
        if (!document.fullscreenElement) {
          await containerRef.current.requestFullscreen();
          return;
        }
        await document.exitFullscreen();
        return;
      } catch {
        // Fall through to theater modal
      }
    }
    setTheaterOpen(true);
  };

  const widthClass = parsed.isVertical
    ? sizeMode === 'compact'
      ? 'max-w-[260px]'
      : sizeMode === 'normal'
        ? 'max-w-[340px]'
        : 'max-w-[440px]'
    : sizeMode === 'compact'
      ? 'max-w-md'
      : sizeMode === 'normal'
        ? 'max-w-2xl'
        : 'max-w-full';

  const renderEmbed = (fullHeight = false) =>
    parsed.provider === 'direct' ? (
      <video
        src={parsed.embedUrl}
        controls
        className={`w-full ${fullHeight ? 'h-[78vh]' : parsed.isVertical ? 'aspect-[9/16]' : 'aspect-video'} bg-black`}
      />
    ) : (
      <iframe
        src={parsed.embedUrl}
        title={title || 'Al-Zahid Embedded Video'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className={`w-full ${fullHeight ? 'h-[78vh]' : parsed.isVertical ? 'aspect-[9/16]' : 'aspect-video'} border-0 bg-black`}
      />
    );

  return (
    <>
      <div
        ref={containerRef}
        className={`mx-auto w-full ${widthClass} transition-all duration-200 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden`}
      >
        {/* Video Control Bar: Zoom Out, Zoom In, Fullscreen, Close */}
        <div className="px-3.5 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)]/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-semibold text-[var(--accent-secondary)] shrink-0">
              {parsed.provider === 'youtube_shorts'
                ? 'YouTube Shorts'
                : parsed.provider === 'youtube'
                  ? 'YouTube'
                  : parsed.provider === 'vimeo'
                    ? 'Vimeo'
                    : isAr
                      ? 'فيديو مضمّن'
                      : 'Embedded Video'}
            </span>
            {title && (
              <span className="text-xs font-medium text-[var(--text-primary)] break-words leading-snug">
                · {title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={sizeMode === 'compact'}
              title={isAr ? 'تصغير المشغّل' : 'Zoom out'}
              aria-label={isAr ? 'تصغير المشغّل' : 'Zoom out'}
              className="min-w-[30px] min-h-[30px] inline-flex items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] disabled:opacity-35 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={sizeMode === 'large'}
              title={isAr ? 'تكبير المشغّل' : 'Zoom in'}
              aria-label={isAr ? 'تكبير المشغّل' : 'Zoom in'}
              className="min-w-[30px] min-h-[30px] inline-flex items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] disabled:opacity-35 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              title={isAr ? 'ملء الشاشة' : 'Fullscreen'}
              aria-label={isAr ? 'ملء الشاشة' : 'Fullscreen'}
              className="min-w-[30px] min-h-[30px] inline-flex items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setClosed(true)}
              title={isAr ? 'إغلاق الفيديو' : 'Close video'}
              aria-label={isAr ? 'إغلاق الفيديو' : 'Close video'}
              className="min-w-[30px] min-h-[30px] inline-flex items-center justify-center rounded-md text-[var(--status-alert)] hover:bg-[var(--bg-canvas)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="w-full bg-black">{renderEmbed(false)}</div>

        {caption && (
          <p className="px-4 py-2.5 text-xs text-[var(--text-secondary)] border-t border-[var(--border-hairline)]">
            {caption}
          </p>
        )}
      </div>

      {/* Theater Fullscreen Fallback Modal */}
      {theaterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-5xl rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-midnight)] overflow-hidden">
            <div className="px-4 py-2.5 flex items-center justify-between text-[var(--zahed-ivory)] border-b border-white/10">
              <span className="text-sm font-semibold break-words leading-snug">
                {title || (isAr ? 'عرض بملء الشاشة' : 'Fullscreen View')}
              </span>
              <button
                type="button"
                onClick={() => setTheaterOpen(false)}
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
            {renderEmbed(true)}
          </div>
        </div>
      )}
    </>
  );
};
