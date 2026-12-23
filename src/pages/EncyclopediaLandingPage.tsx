import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { RouteChunkBoundary, lazyWithRetry } from '../lib/lazyWithRetry';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Info,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useCms } from '../context/CmsContext';
import { useContent } from '../context/ContentContext';
import { ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { scoreDocumentAgainstQuery } from '../lib/arabicSearch';
import type { HadithGrade } from '../types/zahed';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';
import { CmsBlocksRenderer } from '../components/CmsBlocksRenderer';
import { ShareDirectLinkButton } from '../components/common/ShareDirectLinkButton';
import { ZahidLoadingLogo } from '../components/common/ZahidLoadingLogo';

const QuranEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/quran/QuranEncyclopediaWorkspace').then((m) => ({ default: m.QuranEncyclopediaWorkspace }))
);
const TafsirEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/tafsir/TafsirEncyclopediaWorkspace').then((m) => ({ default: m.TafsirEncyclopediaWorkspace }))
);
const HadithEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/hadith/HadithEncyclopediaWorkspace').then((m) => ({ default: m.HadithEncyclopediaWorkspace }))
);
const AdhkarEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/adhkar/AdhkarEncyclopediaWorkspace').then((m) => ({ default: m.AdhkarEncyclopediaWorkspace }))
);
const AlZahidStudioWorkspace = lazyWithRetry(() =>
  import('../components/studio/AlZahidStudioWorkspace').then((m) => ({ default: m.AlZahidStudioWorkspace }))
);
const AlZahidCommunityWorkspace = lazyWithRetry(() =>
  import('../components/community/AlZahidCommunityWorkspace').then((m) => ({ default: m.AlZahidCommunityWorkspace }))
);
const IbtihalatTawashihStudio = lazyWithRetry(() =>
  import('../components/audio/IbtihalatTawashihStudio').then((m) => ({ default: m.IbtihalatTawashihStudio }))
);
const RareConcertsWorkspace = lazyWithRetry(() =>
  import('../components/audio/RareConcertsWorkspace').then((m) => ({ default: m.RareConcertsWorkspace }))
);
const UnifiedAudioLibraryWorkspace = lazyWithRetry(() =>
  import('../components/audio/UnifiedAudioLibraryWorkspace').then((m) => ({
    default: m.UnifiedAudioLibraryWorkspace,
  }))
);
const FiqhEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/fiqh/FiqhEncyclopediaWorkspace').then((m) => ({ default: m.FiqhEncyclopediaWorkspace }))
);
const ProphetsEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/prophets/ProphetsEncyclopediaWorkspace').then((m) => ({ default: m.ProphetsEncyclopediaWorkspace }))
);
const SeerahTimelineWorkspace = lazyWithRetry(() =>
  import('../components/seerah/SeerahTimelineWorkspace').then((m) => ({ default: m.SeerahTimelineWorkspace }))
);
const AlZahidBudsWorkspace = lazyWithRetry(() =>
  import('../components/buds/AlZahidBudsWorkspace').then((m) => ({ default: m.AlZahidBudsWorkspace }))
);
const TazkiyahTracksWorkspace = lazyWithRetry(() =>
  import('../components/tazkiyah/TazkiyahTracksWorkspace').then((m) => ({ default: m.TazkiyahTracksWorkspace }))
);
const AqidahEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/aqidah/AqidahEncyclopediaWorkspace').then((m) => ({ default: m.AqidahEncyclopediaWorkspace }))
);
const YaqeenProofsWorkspace = lazyWithRetry(() =>
  import('../components/yaqeen/YaqeenProofsWorkspace').then((m) => ({ default: m.YaqeenProofsWorkspace }))
);
const MiraclesEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/miracles/MiraclesEncyclopediaWorkspace').then((m) => ({ default: m.MiraclesEncyclopediaWorkspace }))
);
const SignsOfTheHourWorkspace = lazyWithRetry(() =>
  import('../components/signs/SignsOfTheHourWorkspace').then((m) => ({ default: m.SignsOfTheHourWorkspace }))
);
const MotherEncyclopediaWorkspace = lazyWithRetry(() =>
  import('../components/mother/MotherEncyclopediaWorkspace').then((m) => ({
    default: m.MotherEncyclopediaWorkspace,
  }))
);
const ScholarsDirectoryWorkspace = lazyWithRetry(() =>
  import('../components/scholars/ScholarsDirectoryWorkspace').then((m) => ({ default: m.ScholarsDirectoryWorkspace }))
);
const HumanSocialSuiteWorkspace = lazyWithRetry(() =>
  import('../components/human/HumanSocialSuiteWorkspace').then((m) => ({ default: m.HumanSocialSuiteWorkspace }))
);
const MyLibraryPage = lazyWithRetry(() =>
  import('./MyLibraryPage').then((m) => ({ default: m.MyLibraryPage }))
);
const SearchPage = lazyWithRetry(() =>
  import('./SearchPage').then((m) => ({ default: m.SearchPage }))
);

const WorkspaceLoadingFallback: React.FC = () => (
  <ZahidLoadingLogo
    compact
    labelAr="جارٍ فتح الموسوعة..."
    labelEn="Opening encyclopedia..."
  />
);

const HADITH_GRADE_LABELS: Record<HadithGrade, { ar: string; en: string }> = {
  sahih: { ar: 'صحيح', en: 'Sahih' },
  hasan: { ar: 'حسن', en: 'Hasan' },
  daif: { ar: 'ضعيف', en: 'Weak' },
  mawdu: { ar: 'موضوع', en: 'Fabricated' },
  unverified: { ar: 'قيد التحقق', en: 'Unverified' },
};

const ARABIC_SCRIPT_RE = /[\u0600-\u06FF]/;

function localizeSourceLabel(sourceName: string, lang: 'ar' | 'en'): string {
  if (lang === 'ar') return sourceName;
  if (!ARABIC_SCRIPT_RE.test(sourceName)) return sourceName;
  return 'Al-Zahid Verified Scholarly Reference';
}

interface EncyclopediaLandingPageProps {
  slug: string;
  initialBranchId?: string;
}

export const EncyclopediaLandingPage: React.FC<EncyclopediaLandingPageProps> = ({
  slug,
  initialBranchId,
}) => {
  const { lang, locale, uiStrings, t, navigate, isBookmarked, toggleBookmark } = useApp();
  const { isSuperAdmin } = useAuth();
  const { getPublishedEncyclopediaPage } = useCms();
  const { publishedEntries } = useContent();

  const isAr = lang === 'ar';
  const [selectedBranchId, setSelectedBranchId] = useState<string>(initialBranchId || 'all');
  const [entrySearch, setEntrySearch] = useState('');
  const [showOverviewDrawer, setShowOverviewDrawer] = useState(false);
  const [selectedAgeTrackId, setSelectedAgeTrackId] = useState<string | null>(null);
  const effectiveSlug =
    slug === 'scholars' ? 'library' : slug === 'quran-engineering' ? 'miracles' : slug;
  const effectiveInitialBranchId =
    slug === 'quran-engineering' ? initialBranchId || 'miracles-quran-engineering' : initialBranchId;
  const [audioSubTab, setAudioSubTab] = useState<'unified-library' | 'rare-concerts' | 'ibtihalat'>(
    'unified-library'
  );
  const [hubResetKey, setHubResetKey] = useState(0);
  const [justSavedEnc, setJustSavedEnc] = useState(false);

  const encyclopedia = ENCYCLOPEDIA_MAP[effectiveSlug];
  const cmsOverride = encyclopedia ? getPublishedEncyclopediaPage(encyclopedia.id) : undefined;

  useEffect(() => {
    setSelectedBranchId(initialBranchId || 'all');
    setEntrySearch('');
    setShowOverviewDrawer(false);
    if (effectiveSlug === 'audio') {
      if (
        initialBranchId === 'ibtihalat' ||
        initialBranchId === 'audio-tawashih' ||
        initialBranchId?.startsWith('munshid:')
      ) {
        setAudioSubTab('ibtihalat');
      } else if (
        initialBranchId === 'rare-concerts' ||
        initialBranchId === 'audio-rare' ||
        initialBranchId?.startsWith('rare:')
      ) {
        setAudioSubTab('rare-concerts');
      } else {
        setAudioSubTab('unified-library');
      }
    }
    if (encyclopedia?.ageTracks && encyclopedia.ageTracks.length > 0) {
      setSelectedAgeTrackId(encyclopedia.ageTracks[0].id);
    } else {
      setSelectedAgeTrackId(null);
    }
  }, [effectiveSlug, initialBranchId, encyclopedia]);

  const allEncEntries = useMemo(() => {
    if (!encyclopedia) return [];
    return publishedEntries.filter((e) => e.encyclopediaId === encyclopedia.id);
  }, [encyclopedia, publishedEntries]);

  const encyclopediaEntries = useMemo(() => {
    let list = allEncEntries;
    if (selectedBranchId !== 'all') {
      const branchOnly = list.filter((e) => e.branchId === selectedBranchId);
      if (branchOnly.length > 0) {
        list = branchOnly;
      }
    }
    if (!entrySearch.trim()) return list;
    return list
      .map((entry) => ({
        entry,
        hit: scoreDocumentAgainstQuery(entrySearch, {
          title: `${entry.titleAr} ${entry.titleEn || ''}`,
          subtitle: `${entry.summaryAr || ''} ${entry.surahNameAr || ''} ${entry.hadithNarrator || ''}`,
          body: `${entry.bodyAr} ${entry.bodyEn || ''}`,
          tags: entry.tags,
          source: `${entry.sourceName} ${entry.sourceAuthor || ''}`,
        }),
      }))
      .filter((x) => x.hit !== null)
      .sort((a, b) => (b.hit?.score || 0) - (a.hit?.score || 0))
      .map((x) => x.entry);
  }, [allEncEntries, selectedBranchId, entrySearch]);

  // Delegate interactive personal tools directly
  if (slug === 'my-library') {
    return (
      <Suspense fallback={<WorkspaceLoadingFallback />}>
        <MyLibraryPage />
      </Suspense>
    );
  }
  if (slug === 'global-search') {
    return (
      <Suspense fallback={<WorkspaceLoadingFallback />}>
        <SearchPage initialQuery="" />
      </Suspense>
    );
  }

  // All 6 linked daily worship screens (Prayer Times, Tasbih, Adhkar, Monthly Schedule, Qibla, Saved)
  // open as standalone full-viewport mobile screens — ZERO outer navbar, breadcrumbs, header strips,
  // or related encyclopedias above or below.
  const activeWorshipBranch = selectedBranchId !== 'all' ? selectedBranchId : initialBranchId;
  const STANDALONE_WORSHIP_BRANCHES = new Set([
    'prayer',
    'prayer-times',
    'tasbih',
    'adhkar-daily',
    'adhkar-heart',
    'monthly-schedule',
    'hijri',
    'hijri-calendar',
    'fasting',
    'qibla',
    'saved-worship',
    'saved',
  ]);
  if (effectiveSlug === 'adhkar' && activeWorshipBranch && STANDALONE_WORSHIP_BRANCHES.has(activeWorshipBranch)) {
    return (
      <div className="fixed inset-0 z-50 w-screen h-[100dvh] overflow-hidden bg-[var(--bg-canvas)]">
        <RouteChunkBoundary resetKey={`worship-${activeWorshipBranch}`}>
          <Suspense fallback={<WorkspaceLoadingFallback />}>
            <AdhkarEncyclopediaWorkspace initialBranchId={activeWorshipBranch} />
          </Suspense>
        </RouteChunkBoundary>
      </div>
    );
  }

  if (!encyclopedia) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-4">
        <h1 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
          {isAr ? 'الموسوعة غير موجودة' : 'Encyclopedia Not Found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-sm font-semibold cursor-pointer"
        >
          {t.encyclopedia.backToHome}
        </button>
      </div>
    );
  }

  const savedEnc = isBookmarked(encyclopedia.id);
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const activeBranch =
    selectedBranchId !== 'all'
      ? encyclopedia.branches.find((b) => b.id === selectedBranchId)
      : undefined;

  const relatedEncyclopedias = encyclopedia.relatedIds
    .map((id) => ENCYCLOPEDIA_MAP[id])
    .filter(Boolean);

  const selectedAgeTrack = encyclopedia.ageTracks?.find((a) => a.id === selectedAgeTrackId);

  const handleResetToSectionHub = () => {
    setSelectedBranchId('all');
    setEntrySearch('');
    setShowOverviewDrawer(false);
    if (effectiveSlug === 'audio') setAudioSubTab('rare-concerts');
    setHubResetKey((k) => k + 1);
    navigate({ view: 'encyclopedia', slug: effectiveSlug });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Interactive Emerald Header Strip: Clicking the section icon/title returns to THIS encyclopedia's own main Hub */}
      <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            aria-label={t.encyclopedia.backToHome}
            title={t.encyclopedia.backToHome}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleResetToSectionHub}
            title={
              isAr
                ? `الرجوع إلى القائمة الرئيسية لقسم ${cmsOverride?.titleAr || encyclopedia.title.ar}`
                : `Return to ${encyclopedia.title.en} main hub`
            }
            className="flex items-center gap-2 min-w-0 rounded-lg px-1.5 py-0.5 -my-0.5 hover:bg-white/12 active:bg-white/18 transition-colors cursor-pointer text-start"
          >
            <span className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/30 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
              <EncyclopediaIcon iconKey={encyclopedia.iconKey} className="w-3.5 h-3.5" />
            </span>
            <h1 className="font-editorial text-sm sm:text-base font-bold text-[var(--zahed-ivory)] leading-tight truncate">
              {isAr
                ? cmsOverride?.titleAr || encyclopedia.title.ar
                : uiStrings.encyclopediaTitles[encyclopedia.id] ||
                  cmsOverride?.titleEn ||
                  encyclopedia.title.en}
            </h1>
          </button>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {isSuperAdmin && (
            <button
              type="button"
              onClick={() => navigate({ view: 'admin', tab: 'entries' })}
              title={isAr ? 'إضافة مادة جديدة' : 'Add New Entry'}
              className="h-8 px-2 sm:px-2.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-[11px] font-bold whitespace-nowrap cursor-pointer"
            >
              <span className="sm:hidden">{isAr ? '+ مادة' : '+ Add'}</span>
              <span className="hidden sm:inline">{isAr ? '+ إضافة مادة' : '+ Add Entry'}</span>
            </button>
          )}
          <ShareDirectLinkButton
            route={{
              view: 'encyclopedia',
              slug: effectiveSlug,
              branchId:
                effectiveSlug === 'audio'
                  ? audioSubTab === 'rare-concerts'
                    ? undefined
                    : audioSubTab
                  : selectedBranchId !== 'all'
                    ? selectedBranchId
                    : undefined,
            }}
            title={
              isAr
                ? `${activeBranch ? `${activeBranch.title.ar} — ` : ''}${cmsOverride?.titleAr || encyclopedia.title.ar} — الزاهد`
                : `${activeBranch ? `${activeBranch.title.en} — ` : ''}${uiStrings.encyclopediaTitles[encyclopedia.id] || encyclopedia.title.en} — Al-Zahid`
            }
            description={encyclopedia.subtitle[lang]}
            compact
            variant="onDark"
          />
          <button
            type="button"
            onClick={() => {
              const willBeSaved = !savedEnc;
              toggleBookmark(encyclopedia.id);
              if (willBeSaved) {
                setJustSavedEnc(true);
                setTimeout(() => setJustSavedEnc(false), 2000);
              }
            }}
            aria-label={savedEnc ? t.encyclopedia.savedInLibrary : t.encyclopedia.saveEncyclopedia}
            title={savedEnc ? t.encyclopedia.savedInLibrary : t.encyclopedia.saveEncyclopedia}
            className={`w-8 h-8 rounded-lg border inline-flex items-center justify-center shrink-0 cursor-pointer transition-all duration-200 ${
              justSavedEnc
                ? 'border-emerald-400 bg-emerald-600 text-white scale-105 shadow-md'
                : savedEnc
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'border-white/20 bg-white/10 text-[var(--zahed-ivory)] hover:bg-white/20'
            }`}
          >
            {savedEnc ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
          </button>
        </div>
      </section>

      {/* =====================================================================
          1. LIVE INTERACTIVE CORE WORKSPACES (IMMEDIATELY ABOVE THE FOLD!)
          ===================================================================== */}
      <RouteChunkBoundary resetKey={`${effectiveSlug}_${hubResetKey}`}>
      <Suspense fallback={<WorkspaceLoadingFallback />}>
      {effectiveSlug === 'quran' && (
        <QuranEncyclopediaWorkspace
          key={`quran_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}

      {slug === 'tafsir' && (
        <TafsirEncyclopediaWorkspace
          key={`tafsir_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}

      {slug === 'audio' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 gap-1.5">
            <button
              type="button"
              onClick={() => setAudioSubTab('unified-library')}
              className={`min-h-[46px] min-w-0 px-3 py-2.5 rounded-lg text-sm sm:text-base font-bold text-center leading-tight cursor-pointer transition-colors ${
                audioSubTab === 'unified-library'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'المكتبة الصوتية الموحّدة'
                : locale === 'es'
                  ? 'Biblioteca de Audio'
                  : locale === 'fr'
                    ? 'Bibliothèque Audio'
                    : locale === 'nl'
                      ? 'Audiobibliotheek'
                      : locale === 'de'
                        ? 'Audiobibliothek'
                        : locale === 'tr'
                          ? 'Birleşik Sesli Kütüphane'
                          : locale === 'id'
                            ? 'Perpustakaan Audio'
                            : locale === 'it'
                              ? 'Biblioteca Audio'
                              : 'Unified Audio Library'}
            </button>
            <button
              type="button"
              onClick={() => setAudioSubTab('rare-concerts')}
              className={`min-h-[46px] min-w-0 px-3 py-2.5 rounded-lg text-sm sm:text-base font-bold text-center leading-tight cursor-pointer transition-colors ${
                audioSubTab === 'rare-concerts'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'التلاوات النادرة'
                : locale === 'es'
                  ? 'Recitaciones Raras'
                  : locale === 'fr'
                    ? 'Récitations Rares'
                    : locale === 'nl'
                      ? 'Zeldzame Recitaties'
                      : locale === 'de'
                        ? 'Seltene Rezitationen'
                        : locale === 'tr'
                          ? 'Nadir Tilavetler'
                          : locale === 'id'
                            ? 'Tilawah Langka'
                            : locale === 'it'
                              ? 'Recitazioni Rare'
                              : 'Rare Recitations'}
            </button>
            <button
              type="button"
              onClick={() => setAudioSubTab('ibtihalat')}
              className={`min-h-[46px] min-w-0 px-3 py-2.5 rounded-lg text-sm sm:text-base font-bold text-center leading-tight cursor-pointer transition-colors ${
                audioSubTab === 'ibtihalat'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'التواشيح والابتهالات'
                : locale === 'es'
                  ? 'Ibtihalat y Tawashih'
                  : locale === 'fr'
                    ? 'Ibtihalat & Tawashih'
                    : locale === 'nl'
                      ? 'Ibtihalat & Tawashih'
                      : locale === 'de'
                        ? 'Ibtihalat & Tawashih'
                        : locale === 'tr'
                          ? 'İbtihal ve Tevşih'
                          : locale === 'id'
                            ? 'Ibtihal & Tawasyih'
                            : locale === 'it'
                              ? 'Ibtihalat e Tawashih'
                              : 'Ibtihalat & Tawashih'}
            </button>
          </div>

          {audioSubTab === 'unified-library' ? (
            <UnifiedAudioLibraryWorkspace />
          ) : audioSubTab === 'rare-concerts' ? (
            <RareConcertsWorkspace
              initialMasterId={
                initialBranchId?.startsWith('rare:')
                  ? (initialBranchId.slice('rare:'.length) as any)
                  : undefined
              }
            />
          ) : (
            <IbtihalatTawashihStudio
              initialMunshidId={
                initialBranchId?.startsWith('munshid:')
                  ? (initialBranchId.slice('munshid:'.length) as any)
                  : undefined
              }
            />
          )}
        </div>
      )}

      {slug === 'fiqh' && (
        <FiqhEncyclopediaWorkspace
          key={`fiqh_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}

      {slug === 'yaqeen' && (
        <YaqeenProofsWorkspace key={`yaqeen_${hubResetKey}`} initialBranchId={initialBranchId} />
      )}
      {effectiveSlug === 'miracles' && (
        <MiraclesEncyclopediaWorkspace
          key={`miracles_${hubResetKey}`}
          initialBranchId={effectiveInitialBranchId}
        />
      )}
      {slug === 'signs-of-hour' && (
        <SignsOfTheHourWorkspace
          key={`signs_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}
      {slug === 'mother' && (
        <MotherEncyclopediaWorkspace
          key={`mother_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}
      {slug === 'hadith' && (
        <HadithEncyclopediaWorkspace
          key={`hadith_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}
      {slug === 'adhkar' && (
        <AdhkarEncyclopediaWorkspace
          key={`adhkar_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}
      {slug === 'aqidah' && (
        <AqidahEncyclopediaWorkspace
          key={`aqidah_${hubResetKey}`}
          initialChapterId={initialBranchId}
        />
      )}
      {slug === 'prophets' && (
        <ProphetsEncyclopediaWorkspace
          key={`prophets_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}
      {slug === 'seerah' && (
        <SeerahTimelineWorkspace key={`seerah_${hubResetKey}`} initialBranchId={initialBranchId} />
      )}
      {slug === 'tazkiyah' && (
        <TazkiyahTracksWorkspace
          key={`tazkiyah_${hubResetKey}`}
          initialBranchId={initialBranchId}
        />
      )}
      {slug === 'buds' && (
        <AlZahidBudsWorkspace
          key={`buds_${hubResetKey}`}
          initialBranchId={initialBranchId}
          initialTab={
            initialBranchId?.startsWith('grandpa-stories')
              ? 'bedtime'
              : initialBranchId === 'yalla-nalab'
                ? 'play'
                : initialBranchId?.startsWith('academy')
                  ? 'academy'
                  : initialBranchId?.startsWith('bedtime')
                    ? 'bedtime'
                    : initialBranchId?.startsWith('quran-stories')
                      ? 'quran-stories'
                      : initialBranchId?.startsWith('quran-cinema')
                        ? 'quran-cinema'
                        : initialBranchId === 'videos'
                          ? 'videos'
                          : initialBranchId === 'stories' || initialBranchId === 'buds-stories'
                            ? 'stories'
                            : 'bedtime'
          }
        />
      )}
      {slug === 'studio' && <AlZahidStudioWorkspace key={`studio_${hubResetKey}`} />}
      {slug === 'community' && (
        <AlZahidCommunityWorkspace
          key={`community_${hubResetKey}`}
          initialTab={initialBranchId === 'circles' ? 'circles' : undefined}
        />
      )}
      {effectiveSlug === 'library' && (
        <ScholarsDirectoryWorkspace
          key={`library_${hubResetKey}`}
          initialMode={initialBranchId === 'compare' ? 'compare' : 'directory'}
        />
      )}
      {(slug === 'family' ||
        slug === 'woman' ||
        slug === 'manhood' ||
        slug === 'youth' ||
        slug === 'human-relations') && (
        <HumanSocialSuiteWorkspace
          key={`${slug}_${hubResetKey}`}
          slug={slug}
          initialBranchId={initialBranchId}
        />
      )}
      </Suspense>
      </RouteChunkBoundary>

      {/* =====================================================================
          2. INTERACTIVE BRANCH BAR + DIRECT PUBLISHED ENTRIES
          (Hidden on self-contained 3-level drill-down workspaces)
          ===================================================================== */}
      {effectiveSlug !== 'quran' &&
        slug !== 'tafsir' &&
        slug !== 'hadith' &&
        slug !== 'aqidah' &&
        slug !== 'fiqh' &&
        slug !== 'adhkar' &&
        slug !== 'seerah' &&
        slug !== 'yaqeen' &&
        effectiveSlug !== 'miracles' &&
        slug !== 'signs-of-hour' &&
        slug !== 'mother' &&
        slug !== 'tazkiyah' &&
        slug !== 'family' &&
        slug !== 'woman' &&
        slug !== 'manhood' &&
        slug !== 'youth' &&
        slug !== 'human-relations' && (
      <section className="pt-2 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <BookOpenCheck className="w-5 h-5 text-[var(--accent-secondary)]" />
              <span>
                {activeBranch
                  ? activeBranch.title[lang]
                  : isAr
                    ? 'المواد والمراجع الموثّقة للقراءة المباشرة'
                    : 'Verified Reference Articles & Guides'}
              </span>
            </h2>
            {activeBranch && (
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {activeBranch.summary[lang]}
              </p>
            )}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={entrySearch}
              onChange={(e) => setEntrySearch(e.target.value)}
              placeholder={isAr ? 'ابحث داخل هذه الموسوعة...' : 'Search inside this section...'}
              className="w-full min-h-[38px] ps-9 pe-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        {/* Clickable Branch Filter Bar */}
        {encyclopedia.branches.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pb-3 border-b border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setSelectedBranchId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                selectedBranchId === 'all'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isSuperAdmin
                ? isAr
                  ? `الكل (${allEncEntries.length})`
                  : `All (${allEncEntries.length})`
                : isAr
                  ? 'الكل'
                  : 'All'}
            </button>

            {encyclopedia.branches.map((branch) => {
              const active = selectedBranchId === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => {
                    setSelectedBranchId(branch.id);
                    if (effectiveSlug === 'audio') {
                      if (branch.id === 'ibtihalat' || branch.id === 'audio-tawashih') {
                        setAudioSubTab('ibtihalat');
                      } else {
                        setAudioSubTab('rare-concerts');
                      }
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {branch.title[lang]}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Branch Topics Preview (when a branch is picked) */}
        {activeBranch && (
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/60 p-4 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">
              {isAr ? 'محاور هذا القسم:' : 'Core Topics in This Section:'}
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
              {activeBranch.focusTopics[lang].join(' · ')}
            </p>
            {activeBranch.editorialNote && (
              <p className="text-xs text-[var(--text-secondary)] pt-1 border-t border-[var(--border-hairline)]">
                {activeBranch.editorialNote[lang]}
              </p>
            )}
          </div>
        )}

        {/* Direct Readable Entries Cards */}
        {encyclopediaEntries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {encyclopediaEntries.map((entry) => {
              const displayTitle = isAr
                ? entry.titleAr
                : entry.titleEn || entry.titleAr;
              const displaySummary = isAr
                ? entry.summaryAr || entry.bodyAr
                : entry.summaryEn || entry.bodyEn || entry.summaryAr || entry.bodyAr;
              const displaySource = localizeSourceLabel(entry.sourceName, lang);

              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => navigate({ view: 'entry', id: entry.id })}
                  className="text-start p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors space-y-3 cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--accent-secondary)]">
                        {t.layers[entry.knowledgeLayer]?.title}
                      </span>
                      {entry.hadithGrade && (
                        <span>· {HADITH_GRADE_LABELS[entry.hadithGrade][lang]}</span>
                      )}
                    </div>

                    <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {displayTitle}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
                      {displaySummary}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[var(--text-muted)] truncate">
                      {isAr ? 'المصدر:' : 'Source:'}{' '}
                      <strong className="text-[var(--text-secondary)]">{displaySource}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0">
                      <span>{isAr ? 'اقرأ المادة كاملة' : 'Read Full Article'}</span>
                      <ForwardArrow className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 text-center space-y-2">
            <p className="text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'لا توجد مواد مطابقة لعبارة البحث هنا.'
                : 'No published entries match this search filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setEntrySearch('');
                setSelectedBranchId('all');
              }}
              className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
            >
              {isAr ? 'عرض جميع مواد الموسوعة' : 'Show All Entries'}
            </button>
          </div>
        )}
      </section>
      )}

      {/* Custom CMS Blocks (if published by Admin) */}
      {cmsOverride && cmsOverride.blocks.length > 0 && (
        <CmsBlocksRenderer blocks={cmsOverride.blocks} />
      )}

      {/* Interactive Age Tracks for Al-Zahid Buds (Open Canvas — Zero Box-in-Box) */}
      {encyclopedia.ageTracks && encyclopedia.ageTracks.length > 0 && (
        <section className="pt-6 border-t border-[var(--border-hairline)] space-y-5">
          <div className="space-y-1">
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {t.encyclopedia.ageTracksTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {t.encyclopedia.ageTracksSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {encyclopedia.ageTracks.map((track) => {
              const active = track.id === selectedAgeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedAgeTrackId(track.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-center text-xs sm:text-sm font-semibold cursor-pointer ${
                    active
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
                >
                  {track.range[lang]}
                </button>
              );
            })}
          </div>

          {selectedAgeTrack && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
              <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                {selectedAgeTrack.range[lang]} · {selectedAgeTrack.approach[lang]}
              </div>
              <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                {selectedAgeTrack.title[lang]}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {selectedAgeTrack.description[lang]}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const branchMap: Record<string, string> = {
                      'buds-3-5': 'bedtime',
                      'buds-6-8': 'quran-stories',
                      'buds-9-10': 'academy',
                      'buds-11-12': 'yalla-nalab',
                    };
                    navigate({
                      view: 'encyclopedia',
                      slug: 'buds',
                      branchId: branchMap[selectedAgeTrack.id] || 'bedtime',
                    });
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                >
                  <span>
                    {selectedAgeTrack.id === 'buds-3-5'
                      ? isAr
                        ? 'ابدأ بعالم الحواديت المصوّرة'
                        : 'Start with World of Tales'
                      : selectedAgeTrack.id === 'buds-6-8'
                        ? isAr
                          ? 'افتح قصص القرآن المصوّرة'
                          : 'Open Illustrated Quran'
                        : selectedAgeTrack.id === 'buds-9-10'
                          ? isAr
                            ? 'افتح قواعد ديني والمهام'
                            : 'Open Faith & Missions'
                          : isAr
                            ? 'افتح تحدّيات يلا نلعب'
                            : 'Open Let’s Play Challenges'}
                  </span>
                  <ForwardArrow className="w-3.5 h-3.5" />
                </button>
                {selectedAgeTrack.id === 'buds-11-12' && (
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'encyclopedia', slug: 'youth' })}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                  >
                    <span>
                      {isAr ? 'لعمر ١٣+ سنة: شباب الزاهد' : 'Ages 13+: Al-Zahid Youth'}
                    </span>
                    <ForwardArrow className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Collapsible Quiet "About this Encyclopedia" Drawer (No Longer Clutters the Top!) */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowOverviewDrawer((v) => !v)}
          aria-expanded={showOverviewDrawer}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-start cursor-pointer hover:bg-[var(--bg-canvas)]/50"
        >
          <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <Info className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span>
              {isAr
                ? `عن ${encyclopedia.shortTitle.ar} ومنهجها العلمي`
                : `About ${encyclopedia.shortTitle.en} & Methodology`}
            </span>
          </span>
          {showOverviewDrawer ? (
            <ChevronUp className="w-4 h-4 text-[var(--text-muted)]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
          )}
        </button>

        {showOverviewDrawer && (
          <div className="px-5 pb-5 pt-2 border-t border-[var(--border-hairline)] space-y-4">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {encyclopedia.mission[lang]}
            </p>
            {encyclopedia.specialNotice &&
              (isSuperAdmin || encyclopedia.specialNotice.type !== 'licensing') && (
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {encyclopedia.specialNotice.title[lang]}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {encyclopedia.specialNotice.body[lang]}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Related Encyclopedias Navigation */}
      {relatedEncyclopedias.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {t.encyclopedia.relatedHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {relatedEncyclopedias.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => navigate({ view: 'encyclopedia', slug: rel.id })}
                className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer space-y-1.5"
              >
                <div className="flex items-center gap-2 text-xs text-[var(--accent-secondary)]">
                  <EncyclopediaIcon iconKey={rel.iconKey} className="w-4 h-4" />
                  <span>{t.groups[rel.group].title}</span>
                </div>
                <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                  {rel.title[lang]}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
