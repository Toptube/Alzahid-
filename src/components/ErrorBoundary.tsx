import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Al-Zahid ErrorBoundary caught:', error, info);
  }

  handleReload = (): void => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      const isArabic = document.documentElement.lang !== 'en';
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)] p-6">
          <div className="max-w-lg w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 space-y-4 text-center">
            <h1 className="font-editorial text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {isArabic
                ? 'حدث خلل غير متوقع أثناء التشغيل'
                : 'Something went wrong'}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isArabic
                ? 'نعتذر عن هذا الانقطاع المؤقت. يمكنك إعادة تحميل الصفحة للمتابعة بأمان.'
                : 'We apologize for the interruption. Please reload the page to continue safely.'}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold cursor-pointer"
            >
              {isArabic ? 'إعادة تحميل الصفحة' : 'Reload Page'}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
