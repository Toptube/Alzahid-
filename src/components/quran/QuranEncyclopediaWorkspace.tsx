import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  CalendarCheck,
  Download,
  Flame,
  GitBranch,
  GraduationCap,
  Home,
  ListOrdered,
  Radio,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QURAN_HUB_UI_9 } from '../../data/quranTafsirHadithUi9';
import { ZahidMushafExperience } from '../../mushaf/mushafModule';
import { QuranSurahIndexPanel } from './QuranSurahIndexPanel';
import { QuranThematicTree } from './QuranThematicTree';

type QuranViewMode = 'hub' | 'mushaf' | 'surah-index' | 'thematic';

interface MushafLaunchOptions {
  openHifz?: boolean;
  hifzTab?: 'hifz' | 'khatmah';
  openOffline?: boolean;
}

interface QuranEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

function resolveQuranView(branchId?: string): QuranViewMode {
  if (!branchId || branchId === 'all' || branchId === 'hub') return 'hub';
  if (
    branchId === 'mushaf' ||
    branchId === 'khatmah' ||
    branchId === 'hifz' ||
    branchId === 'quran-memorization' ||
    branchId === 'offline'
  ) {
    return 'mushaf';
  }
  if (branchId === 'surah-index' || branchId === 'quran-surahs') return 'surah-index';
  if (branchId === 'thematic' || branchId === 'quran-tadabbur') return 'thematic';
  return 'mushaf';
}

function resolveLaunchOptions(branchId?: string): MushafLaunchOptions {
  if (branchId === 'khatmah') return { openHifz: true, hifzTab: 'khatmah' };
  if (branchId === 'hifz' || branchId === 'quran-memorization') {
    return { openHifz: true, hifzTab: 'hifz' };
  }
  if (branchId === 'offline') return { openOffline: true };
  return {};
}

export const QuranEncyclopediaWorkspace: React.FC<QuranEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = QURAN_HUB_UI_9[locale] || QURAN_HUB_UI_9.en;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [viewMode, setViewMode] = useState<QuranViewMode>(() => resolveQuranView(initialBranchId));
  const [mushafLaunch, setMushafLaunch] = useState<MushafLaunchOptions>(() =>
    resolveLaunchOptions(initialBranchId)
  );
  const [jumpTarget, setJumpTarget] = useState<{
    surah: number;
    ayah: number;
    launchMode?: 'read_only' | 'read_and_listen';
  } | null>(null);
  const [pageJump, setPageJump] = useState<number | undefined>(undefined);

  useEffect(() => {
    let resolved = resolveQuranView(initialBranchId);
    setMushafLaunch(resolveLaunchOptions(initialBranchId));
    try {
      const rawJump = sessionStorage.getItem('zahed_quran_jump_target');
      if (rawJump) {
        const parsed = JSON.parse(rawJump) as {
          surah?: number;
          ayah?: number;
          launchMode?: 'read_only' | 'read_and_listen';
        };
        if (parsed && typeof parsed.surah === 'number' && parsed.surah >= 1 && parsed.surah <= 114) {
          resolved = 'mushaf';
          setJumpTarget({
            surah: parsed.surah,
            ayah: typeof parsed.ayah === 'number' && parsed.ayah >= 1 ? parsed.ayah : 1,
            launchMode: parsed.launchMode || 'read_only',
          });
        }
        sessionStorage.removeItem('zahed_quran_jump_target');
      }
    } catch {
      // ignore
    }
    setViewMode(resolved);
  }, [initialBranchId]);

  const openBranch = (
    next: QuranViewMode,
    launch?: MushafLaunchOptions,
    preserveJump = false
  ) => {
    if (!preserveJump) {
      setJumpTarget(null);
      setPageJump(undefined);
    }
    setMushafLaunch(launch || {});
    setViewMode(next);
    const nextBranchId =
      next === 'hub'
        ? undefined
        : next === 'mushaf' && launch?.openOffline
          ? 'offline'
          : next === 'mushaf' && launch?.openHifz
            ? launch.hifzTab === 'khatmah'
              ? 'khatmah'
              : 'hifz'
            : next;
    navigate({
      view: 'encyclopedia',
      slug: 'quran',
      branchId: nextBranchId,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openMushafAt = (
    surah: number,
    ayah: number,
    launchMode?: 'read_only' | 'read_and_listen'
  ) => {
    setPageJump(undefined);
    setJumpTarget({ surah, ayah, launchMode: launchMode || 'read_only' });
    openBranch('mushaf', undefined, true);
  };

  const openMushafAtPage = (pageNumber: number) => {
    setJumpTarget(null);
    setPageJump(pageNumber);
    openBranch('mushaf', undefined, true);
  };

  const activeBreadcrumbLabel =
    viewMode === 'mushaf'
      ? ui.mushafTitle
      : viewMode === 'surah-index'
        ? ui.indexTitle
        : ui.thematicTitle;

  const savedReadingSnapshot = useMemo(() => {
    try {
      const storedPage = Number(localStorage.getItem('zahid_mushaf_page_v1')) || 1;
      const clampedPage = storedPage >= 1 && storedPage <= 604 ? storedPage : 1;
      const rawKhatmah = localStorage.getItem('zahid_mushaf_khatmah_v1');
      let pagesReadToday = 0;
      let dailyGoalPages = 20;
      let totalRead = 0;
      let streakDays = 0;
      if (rawKhatmah) {
        const parsed = JSON.parse(rawKhatmah) as {
          todayDate?: string;
          pagesReadToday?: number;
          dailyGoalPages?: number;
          pagesRead?: number[];
          streakDays?: number;
        };
        const todayStr = new Date().toISOString().slice(0, 10);
        pagesReadToday = parsed.todayDate === todayStr ? Number(parsed.pagesReadToday) || 0 : 0;
        dailyGoalPages = Math.max(1, Number(parsed.dailyGoalPages) || 20);
        totalRead = Array.isArray(parsed.pagesRead) ? parsed.pagesRead.length : 0;
        streakDays = Number(parsed.streakDays) || 0;
      }
      return {
        lastPage: clampedPage,
        pagesReadToday,
        dailyGoalPages,
        totalRead,
        streakDays,
        dailyPct: Math.min(100, Math.round((pagesReadToday / dailyGoalPages) * 100)),
      };
    } catch {
      return {
        lastPage: 1,
        pagesReadToday: 0,
        dailyGoalPages: 20,
        totalRead: 0,
        streakDays: 0,
        dailyPct: 0,
      };
    }
    // Re-read whenever user returns to the hub from the Mushaf
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode]);

  const toArDigits = (val: number) =>
    isAr
      ? String(val).replace(/\d/g, (d) => ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'][Number(d)] ?? d)
      : String(val);

  if (viewMode === 'hub') {
    const gatewayCards = [
      {
        id: 'mushaf',
        icon: BookOpen,
        title: ui.mushafTitle,
        desc: ui.mushafDesc,
        cta: ui.mushafCta,
        onClick: () => openBranch('mushaf'),
        featured: true,
      },
      {
        id: 'surah-index',
        icon: ListOrdered,
        title: ui.indexTitle,
        desc: ui.indexDesc,
        cta: ui.indexCta,
        onClick: () => openBranch('surah-index'),
      },
      {
        id: 'thematic',
        icon: GitBranch,
        title: ui.thematicTitle,
        desc: ui.thematicDesc,
        cta: ui.thematicCta,
        onClick: () => openBranch('thematic'),
      },
      {
        id: 'memorization',
        icon: GraduationCap,
        title: ui.hifzTitle,
        desc: ui.hifzDesc,
        cta: ui.hifzCta,
        onClick: () => openBranch('mushaf', { openHifz: true, hifzTab: 'hifz' }),
      },
      {
        id: 'khatmah',
        icon: CalendarCheck,
        title: ui.khatmahTitle,
        desc: ui.khatmahDesc,
        cta: ui.khatmahCta,
        onClick: () => openBranch('mushaf', { openHifz: true, hifzTab: 'khatmah' }),
      },
      {
        id: 'group_khatmah',
        icon: Users,
        title: ui.groupKhatmahTitle,
        desc: ui.groupKhatmahDesc,
        cta: ui.groupKhatmahCta,
        onClick: () => navigate({ view: 'group_khatmah' }),
      },
      {
        id: 'radio',
        icon: Radio,
        title: ui.radioTitle,
        desc: ui.radioDesc,
        cta: ui.radioCta,
        onClick: () => navigate({ view: 'radio' }),
      },
      {
        id: 'offline',
        icon: Download,
        title: ui.offlineTitle,
        desc: ui.offlineDesc,
        cta: ui.offlineCta,
        onClick: () => openBranch('mushaf', { openOffline: true }),
      },
    ];

    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-2.5">
          <p className="text-xs font-bold text-[var(--zahed-gold)]">{ui.kicker}</p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
            {ui.title}
          </h2>
          <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-2xl leading-relaxed">
            {ui.subtitle}
          </p>
        </section>

        {/* Auto-Saved Reading Position + Daily Wird Progress Strip */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
        >
          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                <BookmarkCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? `آخر موضع محفوظ: صفحة ${toArDigits(savedReadingSnapshot.lastPage)} من ٦٠٤`
                    : `Last saved position: Page ${savedReadingSnapshot.lastPage} of 604`}
                </span>
              </span>
              {savedReadingSnapshot.streakDays > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-bold tabular-nums">
                  <Flame className="w-3 h-3 shrink-0" />
                  <span>
                    {isAr
                      ? `${toArDigits(savedReadingSnapshot.streakDays)} يوم متتالي`
                      : `${savedReadingSnapshot.streakDays}d streak`}
                  </span>
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-secondary)]">
                <span>
                  {isAr ? 'الورد اليومي للقراءة' : 'Daily Reading Wird'}
                </span>
                <span className="tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {isAr
                    ? `${toArDigits(savedReadingSnapshot.pagesReadToday)} / ${toArDigits(savedReadingSnapshot.dailyGoalPages)} صفحة`
                    : `${savedReadingSnapshot.pagesReadToday} / ${savedReadingSnapshot.dailyGoalPages} pages`}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--border-hairline)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${savedReadingSnapshot.dailyPct}%` }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{
                    background:
                      savedReadingSnapshot.dailyPct >= 100
                        ? 'linear-gradient(90deg, #10b981, #34d399)'
                        : 'linear-gradient(90deg, #0f3d2e, #c8a24a)',
                  }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openMushafAtPage(savedReadingSnapshot.lastPage)}
            className="zahed-motion-surface shrink-0 px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border border-[var(--zahed-gold)]/70 text-xs font-extrabold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer shadow-sm"
          >
            <BookOpen className="w-4 h-4 shrink-0 text-[var(--zahed-gold)]" />
            <span>{isAr ? 'متابعة القراءة' : 'Continue Reading'}</span>
            <ForwardArrow className="w-3.5 h-3.5 shrink-0" />
          </button>
        </motion.section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gatewayCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={card.onClick}
                className={`text-start rounded-2xl border p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                  card.featured
                    ? 'border-[var(--zahed-gold)] bg-[var(--bg-surface)] hover:border-[var(--zahed-petrol)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{ui.homeLabel}</span>
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{card.cta}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (viewMode === 'mushaf') {
    return (
      <div className="fixed inset-0 z-50 w-screen h-[100dvh] overflow-hidden">
        <ZahidMushafExperience
          initialPage={pageJump}
          initialSurah={jumpTarget?.surah}
          initialAyah={jumpTarget?.ayah}
          initialLaunchMode={jumpTarget?.launchMode}
          initialOpenHifz={Boolean(mushafLaunch.openHifz)}
          initialHifzTab={mushafLaunch.hifzTab || 'hifz'}
          initialOpenOffline={Boolean(mushafLaunch.openOffline)}
          onOpenGroupKhatmah={() => navigate({ view: 'group_khatmah' })}
          onBack={() => openBranch('hub')}
          backLabel={ui.backGateway}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <nav
        aria-label={ui.homeLabel}
        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
          <button
            type="button"
            onClick={() => openBranch('hub')}
            className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.homeLabel}</span>
          </button>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="font-semibold text-[var(--text-primary)] break-words leading-snug">
            {activeBreadcrumbLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => openBranch('hub')}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{ui.backGateway}</span>
        </button>
      </nav>

      {viewMode === 'surah-index' && (
        <QuranSurahIndexPanel
          onSelectSurah={(surah) => openMushafAt(surah, 1)}
          onSelectPage={(page) => openMushafAtPage(page)}
        />
      )}

      {viewMode === 'thematic' && (
        <QuranThematicTree onJumpToMushaf={(surah, ayah) => openMushafAt(surah, ayah)} />
      )}
    </div>
  );
};
