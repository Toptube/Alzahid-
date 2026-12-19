import React, { Component, ErrorInfo, ReactNode, lazy, ComponentType } from 'react';
import { RefreshCw, WifiOff, Home } from 'lucide-react';

/**
 * Resilient React.lazy wrapper that:
 * 1. Retries dynamic ES module imports automatically on transient network blips.
 * 2. Never crashes the whole app if a chunk fails to load offline or on weak internet —
 *    instead returns a safe inline fallback or retries cleanly.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  options?: {
    retries?: number;
    retryDelayMs?: number;
    silentFallback?: boolean;
    label?: string;
  }
): React.LazyExoticComponent<T> {
  const maxRetries = options?.retries ?? 2;
  const retryDelayMs = options?.retryDelayMs ?? 700;
  const silentFallback = options?.silentFallback ?? false;

  return lazy(async () => {
    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await factory();
      } catch (err) {
        lastError = err;
        // If completely offline, don't waste time retrying immediately
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          break;
        }
        if (attempt < maxRetries) {
          await new Promise((resolve) => setTimeout(resolve, retryDelayMs * (attempt + 1)));
        }
      }
    }

    // For optional floating widgets (e.g. chatbot), degrade gracefully without breaking the shell
    if (silentFallback) {
      console.warn(`[Al-Zahid] Deferred optional widget (${options?.label || 'widget'}) due to network/chunk issue:`, lastError);
      const EmptyFallback = (() => null) as unknown as T;
      return { default: EmptyFallback };
    }

    // For primary views/workspaces, render an inline offline-friendly recovery card instead of crashing LayoutShell
    console.warn(`[Al-Zahid] Chunk load fallback (${options?.label || 'section'}):`, lastError);
    const OfflineChunkCard = (() => {
      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      return (
        <div
          dir="rtl"
          className="mx-auto my-10 max-w-md rounded-2xl border border-emerald-900/15 bg-white/90 p-6 text-center shadow-sm dark:border-white/10 dark:bg-slate-900/90"
        >
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <WifiOff className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {isOffline ? 'هذا القسم يحتاج اتصالاً بالإنترنت لأول مرة' : 'تعذّر تحميل هذا القسم مؤقتاً'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {isOffline
              ? 'بمجرد فتح هذا القسم مرة واحدة مع توفر الإنترنت، سيتم حفظه تلقائياً على جهازك ليعمل بدون إنترنت بعد ذلك.'
              : 'ضعف مؤقت في الاتصال منع تحميل جزء من الصفحة. يمكنك المحاولة مجدداً بدون فقدان ما فتحته.'}
          </p>
          <div className="mt-5 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && navigator.onLine) {
                  window.location.reload();
                }
              }}
              disabled={isOffline}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              إعادة المحاولة
            </button>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.hash = '#/';
                  window.dispatchEvent(new HashChangeEvent('hashchange'));
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Home className="h-3.5 w-3.5" />
              الرئيسية
            </button>
          </div>
        </div>
      );
    }) as unknown as T;

    return { default: OfflineChunkCard };
  });
}

interface SilentWidgetBoundaryProps {
  children: ReactNode;
  widgetName?: string;
}

interface SilentWidgetBoundaryState {
  hasError: boolean;
}

/**
 * Isolates optional widgets (like the floating chatbot) so any runtime or lazy-load error
 * never bubbles up to the root ErrorBoundary and never disrupts the main app shell.
 */
export class SilentWidgetBoundary extends Component<SilentWidgetBoundaryProps, SilentWidgetBoundaryState> {
  public state: SilentWidgetBoundaryState = { hasError: false };
  private onlineHandler: (() => void) | null = null;

  public static getDerivedStateFromError(): SilentWidgetBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn(`[Al-Zahid] Isolated widget error (${this.props.widgetName || 'widget'}):`, error, info.componentStack);
  }

  public componentDidMount() {
    if (typeof window !== 'undefined') {
      this.onlineHandler = () => {
        if (this.state.hasError) {
          this.setState({ hasError: false });
        }
      };
      window.addEventListener('online', this.onlineHandler);
    }
  }

  public componentWillUnmount() {
    if (typeof window !== 'undefined' && this.onlineHandler) {
      window.removeEventListener('online', this.onlineHandler);
    }
  }

  public render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

interface RouteChunkBoundaryProps {
  children: ReactNode;
  resetKey?: string;
}

interface RouteChunkBoundaryState {
  hasError: boolean;
}

/**
 * Local error boundary for route/workspace views so an error inside one section
 * keeps the header, navigation, and audio player alive and lets the user switch sections.
 */
export class RouteChunkBoundary extends Component<RouteChunkBoundaryProps, RouteChunkBoundaryState> {
  public state: RouteChunkBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): RouteChunkBoundaryState {
    return { hasError: true };
  }

  public componentDidUpdate(prevProps: RouteChunkBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('[Al-Zahid] Section boundary caught error:', error, info.componentStack);
  }

  public render() {
    if (this.state.hasError) {
      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      return (
        <div
          dir="rtl"
          className="mx-auto my-10 max-w-md rounded-2xl border border-emerald-900/15 bg-white/95 p-6 text-center shadow-sm dark:border-white/10 dark:bg-slate-900/95"
        >
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <WifiOff className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {isOffline ? 'هذه الصفحة غير محفوظة للعمل بدون إنترنت بعد' : 'حدث عارض مؤقت أثناء فتح هذه الصفحة'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {isOffline
              ? 'يمكنك تصفح الصفحات والقصص والسور المحفوظة مسبقاً بحرية، وسيتم حفظ هذه الصفحة تلقائياً عند فتحها مع الاتصال.'
              : 'بقية أقسام التطبيق تعمل بشكل طبيعي — جرّب إعادة فتح القسم أو العودة للرئيسية.'}
          </p>
          <div className="mt-5 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              إعادة المحاولة
            </button>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                if (typeof window !== 'undefined') {
                  window.location.hash = '#/';
                  window.dispatchEvent(new HashChangeEvent('hashchange'));
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Home className="h-3.5 w-3.5" />
              الرئيسية
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
